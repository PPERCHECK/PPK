package ru.ssait.messenger;

import android.Manifest;
import android.app.*;
import android.content.*;
import android.content.pm.PackageManager;
import android.graphics.Color;
import android.net.Uri;
import android.os.*;
import android.provider.Settings;
import android.view.*;
import android.webkit.*;
import android.widget.*;
import java.io.*;
import org.json.*;

public final class WebMessengerActivity extends Activity {
    private static final String HOME="https://ssait.ru/chat/";
    private static final String VERSION="1.7.0";
    private WebView web;
    private FrameLayout stage;
    private View video;
    private View offline;
    private WebChromeClient.CustomViewCallback videoCallback;
    private android.content.SharedPreferences prefs;
    private ValueCallback<Uri[]> chooser;
    private PermissionRequest mediaPermission;
    private byte[] download;
    private final Handler timer=new Handler(Looper.getMainLooper());
    private boolean started;
    private boolean callService;
    private long releaseChecked;
    private boolean destroyed;
    private final Runnable saveSession=new Runnable(){public void run(){
        syncSession();if(started)timer.postDelayed(this,2500);
    }};
    private boolean trusted(String url) {
        if(url==null)return false;
        Uri uri=Uri.parse(url);
        return "https".equals(uri.getScheme()) && "ssait.ru".equals(uri.getHost()) &&
            (uri.getPort()==-1 || uri.getPort()==443) && uri.getPath()!=null && uri.getPath().startsWith("/chat/");
    }
    @Override public void onCreate(Bundle state) {
        super.onCreate(state);
        prefs=getSharedPreferences("account",MODE_PRIVATE);
        getWindow().setStatusBarColor(0xff081323);
        getWindow().setNavigationBarColor(0xff081323);
        getWindow().setSoftInputMode(WindowManager.LayoutParams.SOFT_INPUT_ADJUST_RESIZE);
        stage=new FrameLayout(this);
        web=new WebView(this);
        web.setBackgroundColor(0xff081323);
        WebSettings settings=web.getSettings();
        settings.setJavaScriptEnabled(true);
        settings.setDomStorageEnabled(true);
        settings.setUseWideViewPort(true);
        settings.setLoadWithOverviewMode(true);
        settings.setAllowFileAccess(false);
        settings.setAllowContentAccess(true);
        settings.setMixedContentMode(WebSettings.MIXED_CONTENT_NEVER_ALLOW);
        settings.setMediaPlaybackRequiresUserGesture(false);
        settings.setUserAgentString(settings.getUserAgentString()+" SSAITApp/"+VERSION);
        CookieManager.getInstance().setAcceptCookie(true);
        web.setWebViewClient(new WebViewClient(){
            @Override public boolean shouldOverrideUrlLoading(WebView view,WebResourceRequest request) {
                String url=request.getUrl().toString();
                if(trusted(url))return false;
                if("about:blank".equals(url))return false;
                if(request.isForMainFrame() && trusted(view.getUrl()) && "ssait-app://refresh".equals(url)){
                    refreshInterface(true);return true;
                }
                if(request.isForMainFrame() && trusted(view.getUrl()) && "ssait-app://notifications".equals(url)){
                    notificationPermission();return true;
                }
                if(url.startsWith("https://") || url.startsWith("mailto:") || url.startsWith("tel:"))
                    try{startActivity(new Intent(Intent.ACTION_VIEW,Uri.parse(url)));}catch(Exception ignored){}
                return true;
            }
            @Override public void onPageStarted(WebView view,String url,android.graphics.Bitmap icon) {
                if(offline!=null){stage.removeView(offline);offline=null;}
            }
            @Override public void onPageFinished(WebView view,String url) {
                if(!trusted(url))return;
                if(!prefs.getBoolean("webSessionMigrated",false)) {
                    prefs.edit().putBoolean("webSessionMigrated",true).apply();
                    String token=SessionStore.read(prefs);
                    if(!token.isEmpty()) web.evaluateJavascript("if(!localStorage.getItem('ssait.chat.session')){localStorage.setItem('ssait.chat.session',"+JSONObject.quote(token)+");location.reload();}",null);
                }
                syncSession();
                web.evaluateJavascript("window.ssaitApp=Object.freeze({version:"+JSONObject.quote(VERSION)+",refresh:function(){location.href='ssait-app://refresh'}})",null);
                installDownloads();
            }
            @Override public void onReceivedError(WebView view,WebResourceRequest request,WebResourceError error) {
                if(request.isForMainFrame())showOffline();
            }
            @Override public void onReceivedSslError(WebView v,android.webkit.SslErrorHandler h,android.net.http.SslError e){h.cancel();}
        });
        web.setWebChromeClient(new WebChromeClient(){
            @Override public boolean onShowFileChooser(WebView view,ValueCallback<Uri[]> callback,FileChooserParams params) {
                if(chooser!=null)chooser.onReceiveValue(null);
                chooser=callback;
                try{startActivityForResult(params.createIntent(),201);}
                catch(Exception unavailable){chooser.onReceiveValue(null);chooser=null;}
                return true;
            }
            @Override public void onPermissionRequest(PermissionRequest request) {
                runOnUiThread(()->requestMedia(request));
            }
            @Override public void onPermissionRequestCanceled(PermissionRequest request){if(mediaPermission==request)mediaPermission=null;}
            @Override public void onShowCustomView(View view,CustomViewCallback callback) {
                if(video!=null){callback.onCustomViewHidden();return;}
                video=view;videoCallback=callback;
                stage.addView(video,new FrameLayout.LayoutParams(-1,-1));
                web.setVisibility(View.GONE);
                getWindow().addFlags(WindowManager.LayoutParams.FLAG_FULLSCREEN);
            }
            @Override public void onHideCustomView(){hideVideo();}
            @Override public boolean onJsPrompt(WebView view,String url,String message,String value,JsPromptResult result) {
                if(!trusted(url)||!message.startsWith("ssait-download:"))return false;
                result.cancel();
                try{
                    JSONObject item=new JSONObject(message.substring(15));
                    String encoded=item.getString("data");
                    if(encoded.length()>28000000)throw new IOException();
                    download=android.util.Base64.decode(encoded.substring(encoded.indexOf(',')+1),android.util.Base64.DEFAULT);
                    Intent save=new Intent(Intent.ACTION_CREATE_DOCUMENT).addCategory(Intent.CATEGORY_OPENABLE)
                        .setType(item.optString("type","application/octet-stream")).putExtra(Intent.EXTRA_TITLE,item.optString("name","ssait-file"));
                    startActivityForResult(save,202);
                }catch(Exception failure){download=null;Toast.makeText(WebMessengerActivity.this,"Файл не удалось сохранить",Toast.LENGTH_SHORT).show();}
                return true;
            }
        });
        stage.addView(web,new FrameLayout.LayoutParams(-1,-1));
        setContentView(stage);
        String url=getIntent().getDataString();
        if(state==null || web.restoreState(state)==null)web.loadUrl(trusted(url)?url:HOME+"?app=android&build=17");
        MessageJob.schedule(this);
    }
    private void refreshInterface(boolean ask) {
        if(web==null || !trusted(web.getUrl()))return;
        web.evaluateJavascript("!!(document.querySelector('#endCall')||document.querySelector('#inlineRecording:not([hidden])')||document.querySelector('#write')?.value||document.querySelector('dialog[open]'))",busy->{
            if(destroyed)return;
            if("true".equals(busy)) {
                if(ask)new AlertDialog.Builder(this).setTitle("Обновить интерфейс?")
                    .setMessage("Открыто окно, черновик или звонок. Обновить страницу сейчас?")
                    .setNegativeButton("Позже",null).setPositiveButton("Обновить",(d,w)->reloadInterface()).show();
                else Toast.makeText(this,"Доступно обновление. Откройте настройки → Обновить интерфейс.",Toast.LENGTH_LONG).show();
            } else reloadInterface();
        });
    }
    private void reloadInterface(){if(web!=null&&!destroyed){prefs.edit().putBoolean("pendingInterfaceUpdate",false).apply();web.clearCache(true);web.reload();}}
    private void checkWebRelease(){
        if(System.currentTimeMillis()-releaseChecked<60000)return;
        releaseChecked=System.currentTimeMillis();
        new Thread(()->{
            java.net.HttpURLConnection conn=null;
            try{
                conn=(java.net.HttpURLConnection)new java.net.URL("https://ssait.ru/store/releases.json").openConnection();
                conn.setConnectTimeout(6000);conn.setReadTimeout(6000);conn.setUseCaches(false);conn.setInstanceFollowRedirects(false);
                if(conn.getResponseCode()!=200)return;
                ByteArrayOutputStream bytes=new ByteArrayOutputStream();
                try(InputStream in=conn.getInputStream()){byte[] buffer=new byte[2048];int n;while((n=in.read(buffer))!=-1){if(bytes.size()+n>16000)return;bytes.write(buffer,0,n);}}
                String fingerprint=new JSONObject(bytes.toString("UTF-8")).optString("web");
                if(!fingerprint.matches("[a-f0-9]{64}")||fingerprint.matches("0{64}"))return;
                String old=prefs.getString("webFingerprint","");
                prefs.edit().putString("webFingerprint",fingerprint).putBoolean("pendingInterfaceUpdate",!old.isEmpty()&&!old.equals(fingerprint)||prefs.getBoolean("pendingInterfaceUpdate",false)).apply();
                if(!old.isEmpty()&&!old.equals(fingerprint))runOnUiThread(()->{if(started&&!destroyed)refreshInterface(false);});
            }catch(Exception ignored){}finally{if(conn!=null)conn.disconnect();}
        },"ssait-interface-updates").start();
    }
    private void showOffline() {
        if(offline!=null)stage.removeView(offline);
        LinearLayout panel=new LinearLayout(this);
        panel.setOrientation(LinearLayout.VERTICAL);panel.setGravity(Gravity.CENTER);
        panel.setPadding(32,32,32,32);panel.setBackgroundColor(0xff081323);
        TextView text=new TextView(this);text.setTextColor(Color.WHITE);text.setTextSize(18);
        text.setGravity(Gravity.CENTER);text.setText("Нет связи с SSAIT. Проверьте интернет или попробуйте включить VPN.");
        panel.addView(text);
        Button retry=new Button(this);retry.setText("Попробовать снова");
        retry.setOnClickListener(v->web.loadUrl(HOME+"?app=android&build=17"));panel.addView(retry);
        offline=panel;stage.addView(panel,new FrameLayout.LayoutParams(-1,-1));
    }
    private void notificationPermission() {
        if(Build.VERSION.SDK_INT>=33 && checkSelfPermission(Manifest.permission.POST_NOTIFICATIONS)!=PackageManager.PERMISSION_GRANTED)
            requestPermissions(new String[]{Manifest.permission.POST_NOTIFICATIONS},204);
        else startActivity(new Intent(Settings.ACTION_APP_NOTIFICATION_SETTINGS).putExtra(Settings.EXTRA_APP_PACKAGE,getPackageName()));
    }
    private void requestMedia(PermissionRequest request) {
        if(!trusted(request.getOrigin().buildUpon().path("/chat/").build().toString())){request.deny();return;}
        if(mediaPermission!=null)mediaPermission.deny();
        mediaPermission=request;
        java.util.ArrayList<String> missing=new java.util.ArrayList<>();
        for(String resource:request.getResources()) {
            String permission=PermissionRequest.RESOURCE_AUDIO_CAPTURE.equals(resource)?Manifest.permission.RECORD_AUDIO:
                PermissionRequest.RESOURCE_VIDEO_CAPTURE.equals(resource)?Manifest.permission.CAMERA:null;
            if(permission!=null && checkSelfPermission(permission)!=PackageManager.PERMISSION_GRANTED)missing.add(permission);
        }
        if(missing.isEmpty())grantMedia();else requestPermissions(missing.toArray(new String[0]),203);
    }
    private void grantMedia() {
        PermissionRequest request=mediaPermission;mediaPermission=null;if(request==null)return;
        java.util.ArrayList<String> granted=new java.util.ArrayList<>();
        for(String resource:request.getResources()) {
            if(PermissionRequest.RESOURCE_AUDIO_CAPTURE.equals(resource) && checkSelfPermission(Manifest.permission.RECORD_AUDIO)==PackageManager.PERMISSION_GRANTED)granted.add(resource);
            if(PermissionRequest.RESOURCE_VIDEO_CAPTURE.equals(resource) && checkSelfPermission(Manifest.permission.CAMERA)==PackageManager.PERMISSION_GRANTED)granted.add(resource);
        }
        if(granted.isEmpty())request.deny();else request.grant(granted.toArray(new String[0]));
    }
    @Override public void onRequestPermissionsResult(int code,String[] permissions,int[] results){super.onRequestPermissionsResult(code,permissions,results);if(code==203)grantMedia();}
    private void installDownloads() {
        web.evaluateJavascript("if(!window.ssaitDownloads){window.ssaitDownloads=true;document.addEventListener('click',function(e){const a=e.target.closest('a[download]');if(!a||!a.href.startsWith('blob:'))return;e.preventDefault();fetch(a.href).then(r=>r.blob()).then(b=>{const f=new FileReader();f.onload=()=>prompt('ssait-download:'+JSON.stringify({name:a.download,type:b.type,data:f.result}), '');f.readAsDataURL(b)}).catch(()=>{})},true)}",null);
    }
    private void syncSession() {
        if(web==null||!trusted(web.getUrl()))return;
        web.evaluateJavascript("JSON.stringify({token:localStorage.getItem('ssait.chat.session'),call:!!document.querySelector('#endCall'),color:document.querySelector('meta[name=theme-color]')?.content})",value->{
            if(destroyed)return;
            try {
                Object parsed=new JSONTokener(value).nextValue();
                if(!(parsed instanceof String))return;
                JSONObject state=new JSONObject((String)parsed);
                try{
                    int color=Color.parseColor(state.optString("color","#081323"));getWindow().setStatusBarColor(color);getWindow().setNavigationBarColor(color);
                    int flags=getWindow().getDecorView().getSystemUiVisibility();
                    boolean light=(Color.red(color)*299+Color.green(color)*587+Color.blue(color)*114)>155000;
                    int mask=View.SYSTEM_UI_FLAG_LIGHT_STATUS_BAR|View.SYSTEM_UI_FLAG_LIGHT_NAVIGATION_BAR;
                    getWindow().getDecorView().setSystemUiVisibility(light?flags|mask:flags&~mask);
                }catch(Exception ignored){}
                String token=state.isNull("token")?"":state.optString("token");
                boolean active=state.optBoolean("call") && checkSelfPermission(Manifest.permission.RECORD_AUDIO)==PackageManager.PERMISSION_GRANTED;
                if(active!=callService){
                    callService=active;
                    if(active){WebCallService.owner=new java.lang.ref.WeakReference<>(this);startForegroundService(new Intent(this,WebCallService.class));}
                    else stopService(new Intent(this,WebCallService.class));
                }
                if(!token.equals(SessionStore.read(prefs)))SessionStore.save(prefs,token);
                if(started && !token.isEmpty() && Build.VERSION.SDK_INT>=33 && !prefs.getBoolean("askedMessageNotifications",false) && checkSelfPermission(Manifest.permission.POST_NOTIFICATIONS)!=PackageManager.PERMISSION_GRANTED) {
                    prefs.edit().putBoolean("askedMessageNotifications",true).apply();
                    requestPermissions(new String[]{Manifest.permission.POST_NOTIFICATIONS},204);
                }
            }catch(Exception ignored){}
        });
    }
    void endWebCall(){runOnUiThread(()->{if(web!=null && trusted(web.getUrl()))web.evaluateJavascript("document.querySelector('#endCall')?.click()",null);});}
    private void hideVideo(){if(video==null)return;stage.removeView(video);video=null;web.setVisibility(View.VISIBLE);getWindow().clearFlags(WindowManager.LayoutParams.FLAG_FULLSCREEN);videoCallback.onCustomViewHidden();videoCallback=null;}
    @Override protected void onStart(){super.onStart();started=true;if(web!=null)web.onResume();timer.post(saveSession);if(prefs.getBoolean("pendingInterfaceUpdate",false))refreshInterface(false);checkWebRelease();}
    @Override protected void onStop(){started=false;timer.removeCallbacks(saveSession);syncSession();super.onStop();}
    @Override protected void onSaveInstanceState(Bundle state){web.saveState(state);super.onSaveInstanceState(state);}
    @Override protected void onNewIntent(Intent intent){super.onNewIntent(intent);setIntent(intent);String url=intent.getDataString();if(trusted(url))web.loadUrl(url);}
    @Override protected void onActivityResult(int request,int result,Intent intent) {
        super.onActivityResult(request,result,intent);
        if(request==201 && chooser!=null){chooser.onReceiveValue(WebChromeClient.FileChooserParams.parseResult(result,intent));chooser=null;}
        if(request==202){byte[] bytes=download;download=null;if(result==RESULT_OK && intent!=null && bytes!=null){Uri uri=intent.getData();new Thread(()->{try(OutputStream out=getContentResolver().openOutputStream(uri)){out.write(bytes);}catch(Exception ignored){}}).start();}}
    }
    @Override public void onBackPressed(){
        if(video!=null){hideVideo();return;}
        if(web==null){super.onBackPressed();return;}
        web.evaluateJavascript("(()=>{const d=document.querySelector('dialog[open]');if(d){d.dispatchEvent(new Event('cancel',{cancelable:true}));if(d.open)d.close();return true}const p=document.querySelector('#picker:not([hidden])');if(p){p.hidden=true;return true}return false})()",handled->{
            if(destroyed||"true".equals(handled))return;
            if(web.canGoBack())web.goBack();else WebMessengerActivity.super.onBackPressed();
        });
    }
    @Override protected void onDestroy(){destroyed=true;timer.removeCallbacksAndMessages(null);if(chooser!=null)chooser.onReceiveValue(null);if(mediaPermission!=null)mediaPermission.deny();if(web!=null){stopService(new Intent(this,WebCallService.class));stage.removeAllViews();web.destroy();web=null;}super.onDestroy();}
}
