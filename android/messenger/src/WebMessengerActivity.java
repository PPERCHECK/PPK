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
    private static final String VERSION="1.9.9";
    private WebView web;
    private FrameLayout stage;
    private View video;
    private View offline;
    private android.graphics.Typeface interfaceFont;
    private void reportInstalledUpdate(){
        if(!prefs.getBoolean("updatedBuildNotice",false))return;
        prefs.edit().remove("updatedBuildNotice").apply();
        Toast.makeText(this,"SSAIT обновился до "+VERSION,Toast.LENGTH_LONG).show();
    }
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
    private BundledSite bundled;
    private TextView bootStatus;
    private LinearLayout bootActions;
    private long loadStarted;
    private int pageGeneration;
    private String webComponent="";
    private boolean oldWebView;
    private final Runnable loadWatchdog=()->{
        if(!destroyed&&offline!=null){
            if(bootStatus!=null)bootStatus.setText("Интерфейс не ответил. Откройте встроенную версию или включите режим совместимости.");
            if(bootActions!=null)bootActions.setVisibility(View.VISIBLE);
        }
    };
    private final Runnable checkReady=new Runnable(){public void run(){
        if(destroyed||web==null||offline==null)return;
        final int generation=pageGeneration;
        web.evaluateJavascript("!!document.querySelector('#root .authPage,#root .app,#root > .empty,#maintenanceScreen,#startupRecovery:not([hidden])')",value->{
            if(destroyed||generation!=pageGeneration)return;
            if(SystemClock.uptimeMillis()-loadStarted>18000){
                if(bootStatus!=null)bootStatus.setText("Интерфейс не ответил. Откройте встроенную версию или включите режим совместимости.");
                if(bootActions!=null)bootActions.setVisibility(View.VISIBLE);
            }
            if("true".equals(value)){
                web.postVisualStateCallback(generation,new WebView.VisualStateCallback(){@Override public void onComplete(long id){
                    if(destroyed||generation!=pageGeneration)return;
                    if(offline!=null)stage.removeView(offline);offline=null;reportInstalledUpdate();
                }});
                timer.postDelayed(this,1500);return;
            }
            timer.postDelayed(this,800);
        });
    }};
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
        try {interfaceFont=android.graphics.Typeface.createFromAsset(getAssets(),"golos.ttf");}
        catch(RuntimeException missing) {interfaceFont=android.graphics.Typeface.DEFAULT;}
        getWindow().setStatusBarColor(0xff000000);
        getWindow().setNavigationBarColor(0xff000000);
        getWindow().setSoftInputMode(WindowManager.LayoutParams.SOFT_INPUT_ADJUST_RESIZE);
        stage=new FrameLayout(this);
        setContentView(stage);
        showBoot("Открываем SSAIT…",false);
        try{web=new WebView(this);}catch(RuntimeException missing){showBoot("Android WebView недоступен. Обновите компонент отображения.",true);return;}
        try{android.content.pm.PackageInfo provider=WebView.getCurrentWebViewPackage();if(provider!=null){webComponent=provider.versionName==null?"":provider.versionName;int major=Integer.parseInt(webComponent.split("\\.")[0]);oldWebView=major<100&&(provider.packageName.equals("com.android.webview")||provider.packageName.equals("com.google.android.webview")||provider.packageName.equals("com.android.chrome"));}}catch(Exception ignored){}
        web.setBackgroundColor(0xff000000);
        if(prefs.getBoolean("softwareRendering",false))web.setLayerType(View.LAYER_TYPE_SOFTWARE,null);
        bundled=new BundledSite(this,prefs.getBoolean("preferRemoteInterface",false));
        int build=37;
        int previous=prefs.getInt("bundledInterfaceBuild",0);
        boolean updated=previous>0;
        try {
            android.content.pm.PackageInfo installed=getPackageManager().getPackageInfo(getPackageName(),0);
            build=installed.versionCode;
            updated|=installed.lastUpdateTime>installed.firstInstallTime;
        }catch(PackageManager.NameNotFoundException ignored){}
        if(previous<build){
            prefs.edit().putBoolean("updatedBuildNotice",updated).putInt("bundledInterfaceBuild",build)
                .putBoolean("preferRemoteInterface",false).putBoolean("pendingInterfaceUpdate",false)
                .putString("webFingerprint",bundled.fingerprint()).apply();
            bundled.setRemote(false);
            releaseChecked=System.currentTimeMillis();
        }
        WebSettings settings=web.getSettings();
        settings.setJavaScriptEnabled(true);
        settings.setDomStorageEnabled(true);
        settings.setUseWideViewPort(true);
        settings.setLoadWithOverviewMode(true);
        settings.setAllowFileAccess(false);
        settings.setAllowContentAccess(true);
        settings.setMixedContentMode(WebSettings.MIXED_CONTENT_NEVER_ALLOW);
        settings.setMediaPlaybackRequiresUserGesture(false);
        settings.setUserAgentString(settings.getUserAgentString()+" SSAITApp/"+VERSION+" SSAITNotice/2");
        CookieManager.getInstance().setAcceptCookie(true);
        web.setWebViewClient(new WebViewClient(){
            @Override public WebResourceResponse shouldInterceptRequest(WebView view,WebResourceRequest request){return bundled.intercept(request);}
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
                if(request.isForMainFrame() && request.hasGesture() && trusted(view.getUrl()) && "ssait-app://fast-notices".equals(url)){
                    boolean turnOn=!prefs.getBoolean("fastNotices",false);
                    if(turnOn&&!getSystemService(NotificationManager.class).areNotificationsEnabled()){
                        notificationPermission();return true;
                    }
                    prefs.edit().putBoolean("fastNotices",turnOn).apply();
                    if(turnOn)startNotices();else stopService(new Intent(WebMessengerActivity.this,NoticeService.class));
                    reportNotificationState();return true;
                }
                if(request.isForMainFrame() && request.hasGesture() && trusted(view.getUrl()) && "ssait-app://notice-test".equals(url)){
                    NotificationManager manager=getSystemService(NotificationManager.class);
                    if(!manager.areNotificationsEnabled()){ notificationPermission();return true; }
                    manager.createNotificationChannel(new NotificationChannel("messages","Сообщения",NotificationManager.IMPORTANCE_DEFAULT));
                    if(manager.getNotificationChannel("messages").getImportance()==NotificationManager.IMPORTANCE_NONE){
                        notificationPermission();return true;
                    }
                    try {
                        startForegroundService(new Intent(WebMessengerActivity.this,NoticeTest.class));
                        Toast.makeText(WebMessengerActivity.this,"Сверните приложение на 10 секунд",Toast.LENGTH_SHORT).show();
                    } catch(RuntimeException denied){
                        Toast.makeText(WebMessengerActivity.this,"Android не разрешил фоновую проверку",Toast.LENGTH_LONG).show();
                    }
                    return true;
                }
                if(url.startsWith("https://") || url.startsWith("mailto:") || url.startsWith("tel:"))
                    try{startActivity(new Intent(Intent.ACTION_VIEW,Uri.parse(url)));}catch(Exception ignored){}
                return true;
            }
            @Override public void onPageStarted(WebView view,String url,android.graphics.Bitmap icon) {
                pageGeneration++;loadStarted=SystemClock.uptimeMillis();showBoot("Открываем SSAIT…",false);
                timer.removeCallbacks(checkReady);timer.postDelayed(checkReady,250);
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
                reportNotificationState();
                installDownloads();
                web.evaluateJavascript("if(navigator.serviceWorker){navigator.serviceWorker.getRegistrations().then(function(rs){rs.forEach(function(r){if(r.scope.indexOf('https://ssait.ru/chat/')===0)r.unregister()})}).catch(function(){})}",null);
                timer.removeCallbacks(checkReady);timer.post(checkReady);
            }
            @Override public void onReceivedError(WebView view,WebResourceRequest request,WebResourceError error) {
                if(request.isForMainFrame())showOffline();
            }
            @Override public void onReceivedHttpError(WebView view,WebResourceRequest request,WebResourceResponse response){if(request.isForMainFrame()&&response.getStatusCode()>=400)showOffline();}
            @Override public boolean onRenderProcessGone(WebView view,RenderProcessGoneDetail detail){
                timer.removeCallbacks(checkReady);if(video!=null)hideVideo();stage.removeView(view);view.destroy();web=null;
                prefs.edit().putBoolean("softwareRendering",true).apply();showBoot("Компонент отображения остановился. Перезапустите интерфейс.",true);return true;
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
        stage.addView(web,0,new FrameLayout.LayoutParams(-1,-1));
        String url=getIntent().getDataString();
        web.loadUrl(trusted(url)?url:HOME+"?app=android&build="+build);
        MessageJob.schedule(this);
    }
    private void refreshInterface(boolean ask) {
        if(web==null || !trusted(web.getUrl()))return;
        web.evaluateJavascript("!!(document.querySelector('#endCall')||document.querySelector('#inlineRecording:not([hidden])')||document.querySelector('#write')?.value||document.querySelector('dialog[open]')||Array.from(document.querySelectorAll('.auth input')).some(input=>input.value!==input.defaultValue || input.checked!==input.defaultChecked))",busy->{
            if(destroyed)return;
            if("true".equals(busy)) {
                if(ask)new AlertDialog.Builder(this).setTitle("Обновить интерфейс?")
                    .setMessage("Есть несохранённые данные или активный звонок. Обновить интерфейс сейчас?")
                    .setNegativeButton("Позже",null).setPositiveButton("Обновить",(d,w)->reloadInterface()).show();
                else Toast.makeText(this,"Доступно обновление. Откройте настройки → Обновить интерфейс.",Toast.LENGTH_LONG).show();
            } else reloadInterface();
        });
    }
    private void reloadInterface(){if(web==null){recreate();return;}if(!destroyed){prefs.edit().putBoolean("pendingInterfaceUpdate",false).apply();bundled.setRemote(prefs.getBoolean("preferRemoteInterface",false));web.clearCache(true);web.reload();}}
    private void checkWebRelease(){
        if(System.currentTimeMillis()-releaseChecked<60000)return;
        releaseChecked=System.currentTimeMillis();
        new Thread(()->{
            java.net.HttpURLConnection conn=null;
            try{
                conn=(java.net.HttpURLConnection)new java.net.URL("https://ssait.ru/store/releases.json?t="+(System.currentTimeMillis()/60000)).openConnection();
                conn.setRequestProperty("Cache-Control","no-cache");
                conn.setConnectTimeout(6000);conn.setReadTimeout(6000);conn.setUseCaches(false);conn.setInstanceFollowRedirects(false);
                if(conn.getResponseCode()!=200)return;
                ByteArrayOutputStream bytes=new ByteArrayOutputStream();
                try(InputStream in=conn.getInputStream()){byte[] buffer=new byte[2048];int n;while((n=in.read(buffer))!=-1){if(bytes.size()+n>16000)return;bytes.write(buffer,0,n);}}
                String fingerprint=new JSONObject(bytes.toString("UTF-8")).optString("web");
                if(!fingerprint.matches("[a-f0-9]{64}")||fingerprint.matches("0{64}"))return;
                String old=prefs.getString("webFingerprint","");
                prefs.edit().putString("webFingerprint",fingerprint).putBoolean("pendingInterfaceUpdate",!old.isEmpty()&&!old.equals(fingerprint)||prefs.getBoolean("pendingInterfaceUpdate",false)).apply();
                if(!old.isEmpty()&&!old.equals(fingerprint)){prefs.edit().putBoolean("preferRemoteInterface",true).apply();runOnUiThread(()->{if(started&&!destroyed)refreshInterface(false);});}
            }catch(Exception ignored){}finally{if(conn!=null)conn.disconnect();}
        },"ssait-interface-updates").start();
    }
    private Button bootButton(String label,Runnable action){Button b=new Button(this);b.setText(label);b.setTypeface(interfaceFont);b.setAllCaps(false);b.setTextColor(Color.WHITE);b.setBackgroundTintList(android.content.res.ColorStateList.valueOf(0xff263c54));b.setOnClickListener(v->action.run());return b;}
    private void showBoot(String message,boolean failed) {
        if(oldWebView&&!failed){message="В Android устаревший WebView. Обновите компонент отображения, чтобы открыть SSAIT.";failed=true;}
        if(offline!=null)stage.removeView(offline);
        LinearLayout panel=new LinearLayout(this);
        panel.setOrientation(LinearLayout.VERTICAL);panel.setGravity(Gravity.CENTER);
        panel.setPadding(32,32,32,32);panel.setBackgroundColor(0xff000000);
        ImageView mark=new ImageView(this);
        mark.setImageResource(failed?R.drawable.app_icon:R.drawable.cookie);
        int size=Math.round(92*getResources().getDisplayMetrics().density);
        panel.addView(mark,new LinearLayout.LayoutParams(size,size));
        if(!failed && android.animation.ValueAnimator.areAnimatorsEnabled()){
            android.view.animation.AnimationSet motion=new android.view.animation.AnimationSet(true);
            android.view.animation.RotateAnimation tilt=new android.view.animation.RotateAnimation(-9f,10f,1,.5f,1,.5f);
            android.view.animation.TranslateAnimation jump=new android.view.animation.TranslateAnimation(1,0f,1,0f,1,-.08f,1,.04f);
            for(android.view.animation.Animation part:new android.view.animation.Animation[]{tilt,jump}){
                part.setRepeatMode(android.view.animation.Animation.REVERSE);
                part.setRepeatCount(android.view.animation.Animation.INFINITE);
                part.setDuration(650);motion.addAnimation(part);
            }
            mark.startAnimation(motion);
        }
        bootStatus=new TextView(this);bootStatus.setTypeface(interfaceFont);
        bootStatus.setTextColor(0xffdeebf8);bootStatus.setTextSize(16);bootStatus.setGravity(Gravity.CENTER);
        bootStatus.setPadding(0,size/4,0,size/6);bootStatus.setText(message);panel.addView(bootStatus);
        if(failed){
            TextView version=new TextView(this);version.setTypeface(interfaceFont);
            version.setText("SSAIT "+VERSION+(webComponent.isEmpty()?"":" · WebView "+webComponent));
            version.setTextSize(13);version.setTextColor(0xffa4a4ab);version.setGravity(Gravity.CENTER);
            version.setPadding(0,15,0,20);panel.addView(version);
        }
        bootActions=new LinearLayout(this);bootActions.setOrientation(LinearLayout.VERTICAL);bootActions.setVisibility(failed?View.VISIBLE:View.GONE);
        bootActions.addView(bootButton("Открыть встроенный интерфейс",()->{prefs.edit().putBoolean("preferRemoteInterface",false).apply();if(bundled!=null)bundled.setRemote(false);reloadInterface();}));
        bootActions.addView(bootButton("Режим совместимости",()->{prefs.edit().putBoolean("softwareRendering",true).putBoolean("preferRemoteInterface",false).apply();if(web!=null)web.setLayerType(View.LAYER_TYPE_SOFTWARE,null);if(bundled!=null)bundled.setRemote(false);reloadInterface();}));
        bootActions.addView(bootButton("Обновить Android WebView",()->{try{startActivity(new Intent(Intent.ACTION_VIEW,Uri.parse("market://details?id=com.google.android.webview")));}catch(Exception e){try{startActivity(new Intent(Intent.ACTION_VIEW,Uri.parse("https://play.google.com/store/apps/details?id=com.google.android.webview")));}catch(Exception ignored){}}}));
        panel.addView(bootActions);
        offline=panel;stage.addView(panel,new FrameLayout.LayoutParams(-1,-1));
        timer.removeCallbacks(loadWatchdog);if(!failed)timer.postDelayed(loadWatchdog,18000);
    }
    private void showOffline(){showBoot("Не удалось загрузить страницу. Откройте встроенный интерфейс. Для связи с сервером проверьте интернет или попробуйте VPN.",true);}
    private void startNotices(){
        if(!started || !prefs.getBoolean("fastNotices",false) || SessionStore.read(prefs).isEmpty())return;
        try {startForegroundService(new Intent(this,NoticeService.class));}
        catch(RuntimeException denied) {
            prefs.edit().putBoolean("fastNotices",false).apply();
            Toast.makeText(this,"Android не разрешил фоновую доставку",Toast.LENGTH_LONG).show();
        }
    }
    private void reportNotificationState() {
        if (web==null || destroyed || !trusted(web.getUrl())) return;
        NotificationManager manager = getSystemService(NotificationManager.class);
        NotificationChannel messages = manager.getNotificationChannel("messages");
        boolean enabled = manager.areNotificationsEnabled() &&
                (messages == null || messages.getImportance()!=NotificationManager.IMPORTANCE_NONE);
        web.evaluateJavascript("window.ssaitMessageNotifications="+enabled+
                ";window.ssaitFastNotices="+prefs.getBoolean("fastNotices",false)+";window.dispatchEvent(new Event('ssait-notifications'))",null);
    }
    @Override protected void onResume() {
        super.onResume();
        reportNotificationState();
    }
    private void notificationPermission() {
        if(Build.VERSION.SDK_INT>=33 && checkSelfPermission(Manifest.permission.POST_NOTIFICATIONS)!=PackageManager.PERMISSION_GRANTED
                && !prefs.getBoolean("askedMessageNotifications",false)) {
            prefs.edit().putBoolean("askedMessageNotifications",true).apply();
            requestPermissions(new String[]{Manifest.permission.POST_NOTIFICATIONS},204);
            return;
        }
        try {
            NotificationManager manager=getSystemService(NotificationManager.class);
            NotificationChannel channel=manager.getNotificationChannel("messages");
            if(manager.areNotificationsEnabled() && channel!=null && channel.getImportance()==NotificationManager.IMPORTANCE_NONE)
                startActivity(new Intent(Settings.ACTION_CHANNEL_NOTIFICATION_SETTINGS)
                        .putExtra(Settings.EXTRA_APP_PACKAGE,getPackageName()).putExtra(Settings.EXTRA_CHANNEL_ID,"messages"));
            else startActivity(new Intent(Settings.ACTION_APP_NOTIFICATION_SETTINGS).putExtra(Settings.EXTRA_APP_PACKAGE,getPackageName()));
        } catch (ActivityNotFoundException missing) {
            startActivity(new Intent(Settings.ACTION_APPLICATION_DETAILS_SETTINGS,Uri.parse("package:"+getPackageName())));
        }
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
    @Override public void onRequestPermissionsResult(int code,String[] permissions,int[] results){
        super.onRequestPermissionsResult(code,permissions,results);
        if(code==203)grantMedia();
        if(code==204){reportNotificationState();startNotices();}
    }
    private void installDownloads() {
        web.evaluateJavascript("if(!window.ssaitDownloads){window.ssaitDownloads=true;document.addEventListener('click',function(e){const a=e.target.closest('a[download]');if(!a||!a.href.startsWith('blob:'))return;e.preventDefault();fetch(a.href).then(r=>r.blob()).then(b=>{const f=new FileReader();f.onload=()=>prompt('ssait-download:'+JSON.stringify({name:a.download,type:b.type,data:f.result}), '');f.readAsDataURL(b)}).catch(()=>{})},true)}",null);
    }
    private void syncSession() {
        if(web==null||!trusted(web.getUrl()))return;
        web.evaluateJavascript("JSON.stringify({token:localStorage.getItem('ssait.chat.session'),notices:window.ssaitNoticeState,call:!!document.querySelector('#endCall'),color:document.querySelector('meta[name=theme-color]')?.content})",value->{
            if(destroyed)return;
            try {
                Object parsed=new JSONTokener(value).nextValue();
                if(!(parsed instanceof String))return;
                JSONObject state=new JSONObject((String)parsed);
                try{
                    int color=Color.parseColor(state.optString("color","#000000"));getWindow().setStatusBarColor(color);getWindow().setNavigationBarColor(color);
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
                if(!token.equals(SessionStore.read(prefs))) {
                    MessageJob.onSignOut(this);
                    SessionStore.save(prefs,token);
                    if(token.isEmpty())stopService(new Intent(this,NoticeService.class));else startNotices();
                }
                if (!token.isEmpty()) MessageJob.reconcile(this,prefs,state.optJSONObject("notices"),started);
                if(started && !token.isEmpty() && Build.VERSION.SDK_INT>=33 && !prefs.getBoolean("askedMessageNotifications",false) && checkSelfPermission(Manifest.permission.POST_NOTIFICATIONS)!=PackageManager.PERMISSION_GRANTED) {
                    prefs.edit().putBoolean("askedMessageNotifications",true).apply();
                    requestPermissions(new String[]{Manifest.permission.POST_NOTIFICATIONS},204);
                }
            }catch(Exception ignored){}
        });
    }
    void endWebCall(){runOnUiThread(()->{if(web!=null && trusted(web.getUrl()))web.evaluateJavascript("document.querySelector('#endCall')?.click()",null);});}
    private void hideVideo(){if(video==null)return;stage.removeView(video);video=null;web.setVisibility(View.VISIBLE);getWindow().clearFlags(WindowManager.LayoutParams.FLAG_FULLSCREEN);videoCallback.onCustomViewHidden();videoCallback=null;}
    @Override protected void onStart(){super.onStart();started=true;NoticeService.visible=true;startNotices();if(web!=null)web.onResume();timer.post(saveSession);if(prefs.getBoolean("pendingInterfaceUpdate",false))refreshInterface(false);checkWebRelease();}
    @Override protected void onStop(){started=false;NoticeService.visible=false;timer.removeCallbacks(saveSession);syncSession();super.onStop();}
    @Override protected void onSaveInstanceState(Bundle state){if(web!=null)web.saveState(state);super.onSaveInstanceState(state);}
    @Override protected void onNewIntent(Intent intent){super.onNewIntent(intent);setIntent(intent);String url=intent.getDataString();if(trusted(url)){if(web!=null)web.loadUrl(url);else recreate();}}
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
