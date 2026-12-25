package ru.ssait.messenger;

import android.Manifest;
import android.app.Dialog;
import android.content.pm.PackageManager;
import android.media.AudioManager;
import android.net.Uri;
import android.util.Base64;
import android.view.*;
import android.webkit.*;
import android.widget.LinearLayout;
import java.io.*;
import java.nio.charset.StandardCharsets;
import java.util.concurrent.*;
import org.json.*;
import static ru.ssait.messenger.ChatScreen.data;
import static ru.ssait.messenger.ChatScreen.str;

// Android supplies WebRTC. The renderer only receives call messages over a private message port.
// Authentication and all HTTP requests remain in the native client.
final class CallPanel {
    private static final String ORIGIN="https://rtc.ssait.invalid";
    private final MessengerActivity app;
    private final JSONObject room,incoming;
    private final long roomId;
    private final boolean video;
    private final String token;
    private final ExecutorService queue=Executors.newFixedThreadPool(3);
    private final AudioManager audio;
    private final int oldMode;
    private final boolean oldSpeaker;
    private PermissionRequest pendingPermission;
    private WebMessagePort port;
    private String callId,client;
    private WebView engine;
    private Dialog panel;
    private boolean closed,connected,sentEnd;
    private final Runnable timeout=()->{if(!connected)finish("Модуль звонков недоступен. Обновите Android System WebView.");};

    CallPanel(MessengerActivity app,JSONObject room,JSONObject incoming,boolean video) {
        this.app=app;this.room=room;roomId=room.optLong("id");this.incoming=incoming;this.video=video;
        token=app.session;
        audio=app.getSystemService(AudioManager.class);oldMode=audio.getMode();
        oldSpeaker=audio.isSpeakerphoneOn();
    }
    void start() {
        try {
            panel=new Dialog(app,android.R.style.Theme_Material_NoActionBar);
            panel.getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON|WindowManager.LayoutParams.FLAG_SECURE);
            panel.setOnCancelListener(d->finish(""));
            engine=new WebView(app);
            WebSettings settings=engine.getSettings();
            settings.setAllowFileAccess(false);settings.setAllowContentAccess(false);
            settings.setBlockNetworkLoads(true);settings.setDomStorageEnabled(false);
            settings.setJavaScriptCanOpenWindowsAutomatically(false);
            settings.setMixedContentMode(WebSettings.MIXED_CONTENT_NEVER_ALLOW);
            settings.setMediaPlaybackRequiresUserGesture(false);
            settings.setJavaScriptEnabled(true);
            engine.setBackgroundColor(0xff191921);
            engine.setWebViewClient(new WebViewClient() {
                @Override public boolean shouldOverrideUrlLoading(WebView w,WebResourceRequest request){return true;}
                @Override public WebResourceResponse shouldInterceptRequest(WebView w,WebResourceRequest request) {
                    return new WebResourceResponse("text/plain","utf-8",new ByteArrayInputStream(new byte[0]));
                }
                @Override public boolean onRenderProcessGone(WebView view,RenderProcessGoneDetail detail) {
                    finish("Модуль звонка закрылся");return true;
                }
                @Override public void onPageFinished(WebView view,String url) {
                    if(closed || port!=null || !(ORIGIN+"/").equals(url))return;
                    WebMessagePort[] ports=view.createWebMessageChannel();
                    port=ports[0];
                    port.setWebMessageCallback(new WebMessagePort.WebMessageCallback(){
                        @Override public void onMessage(WebMessagePort channel,WebMessage message) {
                            receive(message.getData());
                        }
                    });
                    JSONObject details=data("id",roomId,"name",str(room,"name"),"kind",str(room,"kind"),
                            "avatar",str(room,"avatar"),"nick",str(room,"nick"));
                    JSONObject args=data("me",app.me,"room",details,"video",video,"active",incoming);
                    view.postWebMessage(new WebMessage(args.toString(),new WebMessagePort[]{ports[1]}),Uri.parse(ORIGIN));
                }
            });
            engine.setWebChromeClient(new WebChromeClient(){
                @Override public void onPermissionRequest(PermissionRequest request) {
                    app.runOnUiThread(()->requestMediaPermission(request));
                }
                @Override public void onPermissionRequestCanceled(PermissionRequest request) {
                    if(pendingPermission==request) pendingPermission=null;
                }
            });
            LinearLayout body=app.column();
            body.addView(engine,new LinearLayout.LayoutParams(-1,0,1));
            LinearLayout controls=app.row();
            android.widget.Button speaker=app.button(controls,"",()->{});
            speaker.setLayoutParams(app.flex(app.dp(48)));
            speaker.setOnClickListener(v->{
                audio.setSpeakerphoneOn(!audio.isSpeakerphoneOn());
                speaker.setText(audio.isSpeakerphoneOn()?"Динамик включён":"Включить динамик");
            });
            android.widget.Button end=app.button(controls,"Завершить",()->finish(""));
            end.setLayoutParams(app.flex(app.dp(48)));
            end.setTextColor(0xffffb1ae);
            body.addView(controls);
            panel.setContentView(body);panel.show();
            audio.setMode(AudioManager.MODE_IN_COMMUNICATION);
            audio.setSpeakerphoneOn(video);
            speaker.setText(audio.isSpeakerphoneOn()?"Динамик включён":"Включить динамик");
            CallService.start(app,this,str(room,"name"),video);
            app.timer.postDelayed(timeout,20000);
            queue.execute(()->{
                try {
                    byte[] source=ChatApi.read(app.getResources().openRawResource(R.raw.call_engine),3000000);
                    String html=new String(source,StandardCharsets.UTF_8);
                    app.runOnUiThread(()->{
                        if(!closed)engine.loadDataWithBaseURL(ORIGIN+"/",html,"text/html","UTF-8",null);
                    });
                } catch(Exception e) {app.runOnUiThread(()->finish("Не удалось открыть звонок"));}
            });
        } catch(RuntimeException | LinkageError error) {finish("Обновите Android System WebView для звонков");}
    }
    private boolean trusted(PermissionRequest request) {
        return !closed && panel.isShowing() &&
                ORIGIN.equals(request.getOrigin().toString().replaceFirst("/$",""));
    }
    private String androidPermission(String resource) {
        if(PermissionRequest.RESOURCE_AUDIO_CAPTURE.equals(resource)) return Manifest.permission.RECORD_AUDIO;
        if(PermissionRequest.RESOURCE_VIDEO_CAPTURE.equals(resource)) return Manifest.permission.CAMERA;
        return null;
    }
    private void requestMediaPermission(PermissionRequest request) {
        if(!trusted(request) || pendingPermission!=null) {request.deny();return;}
        java.util.ArrayList<String> missing=new java.util.ArrayList<>();
        for(String resource:request.getResources()) {
            String permission=androidPermission(resource);
            if(permission==null) {request.deny();return;}
            if(app.checkSelfPermission(permission)!=PackageManager.PERMISSION_GRANTED && !missing.contains(permission))
                missing.add(permission);
        }
        if(missing.isEmpty()) {grantMedia(request);return;}
        pendingPermission=request;
        app.requestPermissions(missing.toArray(new String[0]),103);
    }
    void permissionsResult() {
        PermissionRequest request=pendingPermission;
        pendingPermission=null;
        if(request==null)return;
        if(!trusted(request)) {request.deny();return;}
        for(String resource:request.getResources()) {
            String permission=androidPermission(resource);
            if(permission==null || app.checkSelfPermission(permission)!=PackageManager.PERMISSION_GRANTED) {
                request.deny();return;
            }
        }
        grantMedia(request);
    }
    private void grantMedia(PermissionRequest request) {
        for(String resource:request.getResources()) {
            if(PermissionRequest.RESOURCE_VIDEO_CAPTURE.equals(resource)) {
                CallService.start(app,this,str(room,"name"),true);
                break;
            }
        }
        request.grant(request.getResources());
    }
    private void receive(String raw) {
        if(closed || raw==null || raw.length()>200000) return;
        try {
            JSONObject request=new JSONObject(raw);
            if(request.optBoolean("done")) {finish(str(request,"message"));return;}
            int id=request.getInt("id");
            String action=request.getString("action");
            JSONObject fields=request.getJSONObject("fields");
            boolean avatar="photo".equals(action);
            boolean opening="callStart".equals(action) || "callJoin".equals(action);
            if(!avatar) {
                if(fields.getLong("room")!=roomId) return;
                if(opening) {
                    if(client!=null || !action.equals(incoming==null?"callStart":"callJoin"))return;
                    if(incoming!=null && !str(incoming,"id").equals(str(fields,"call"))) return;
                    client=fields.getString("client");
                } else {
                    if(!action.matches("signal|callSync|exchange|hangup|decline") || callId==null ||
                            !callId.equals(str(fields,"call")) || !str(fields,"client").equals(client))return;
                    if("hangup".equals(action))sentEnd=true;
                }
            }
            if(opening)connected=true;
            queue.execute(()->{
                JSONObject answer;
                try {
                    JSONObject reply;
                    if(avatar) {
                        ByteArrayOutputStream bytes=new ByteArrayOutputStream();
                        app.api.download(data("action","photo","file",fields.getString("file")),token,bytes);
                        reply=data("url","data:image/jpeg;base64,"+Base64.encodeToString(bytes.toByteArray(),Base64.NO_WRAP));
                    } else {
                        reply=app.api.request(action,fields,token);
                        reply.remove("livekit");
                    }
                    answer=data("id",id,"result",reply);
                } catch(Exception e) {
                    answer=data("id",id,"status",e instanceof ChatApi.Error?((ChatApi.Error)e).status:503,
                        "error",e instanceof ChatApi.Error?e.getMessage():"Звонок недоступен");
                }
                JSONObject response=answer;
                app.runOnUiThread(()->{
                    if(opening && response.has("result")) {
                        callId=response.optJSONObject("result").optString("id");
                        if(closed)hangup();
                    }
                    if(!closed)port.postMessage(new WebMessage(response.toString()));
                });
            });
        } catch(JSONException e) { finish("Ошибка подключения к звонку"); }
    }
    private void hangup() {
        if(sentEnd || callId==null)return;
        sentEnd=true;
        new Thread(()->{
            try {app.api.request("hangup",data("room",roomId,"call",callId,"client",client),token);}
            catch(Exception ignored) {}
        },"ssait-hangup").start();
    }
    void finish(String reason) {
        if(closed) return;
        closed=true;
        CallService.finish(app,this);
        if(pendingPermission!=null) {pendingPermission.deny();pendingPermission=null;}
        app.timer.removeCallbacks(timeout);
        hangup();
        queue.shutdown();
        if(port!=null)port.close();
        if(panel!=null)panel.dismiss();
        if(engine!=null) {
            if(engine.getParent() instanceof ViewGroup)((ViewGroup)engine.getParent()).removeView(engine);
            engine.destroy();
        }
        try { audio.setSpeakerphoneOn(oldSpeaker);audio.setMode(oldMode); } catch(RuntimeException ignored) {}
        if(!reason.isEmpty())app.toast(reason);
        app.callClosed();
    }
}
