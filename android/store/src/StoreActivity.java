package ru.ssait.store;

import android.Manifest;
import android.app.Activity;
import android.app.AlertDialog;
import android.app.NotificationManager;
import android.content.Intent;
import android.content.pm.PackageInfo;
import android.content.pm.PackageManager;
import android.graphics.Color;
import android.graphics.Typeface;
import android.graphics.drawable.GradientDrawable;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.provider.Settings;
import android.text.Editable;
import android.text.TextWatcher;
import android.view.Gravity;
import android.view.View;
import android.view.inputmethod.InputMethodManager;
import android.widget.*;
import java.util.Locale;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;

public final class StoreActivity extends Activity {
    private static final int PANEL=0xff162337, BG=0xff091220, TEXT=0xfff3f7ff, DIM=0xffa5b8d2;
    private static final int ICE=0xffaeE3ff, INK=0xff10263f, MID=0xff243751, LILAC=0xffd5c2ff;
    private final ExecutorService work=Executors.newSingleThreadExecutor();
    private LinearLayout contents, tabs, bottom;
    private EditText search;
    private TextView status, progress;
    private Release release, downloading, pending;
    private int tab, percent;
    private boolean loading, downloads, resumed;
    private String error;
    private int dp(int size) { return Math.round(size*getResources().getDisplayMetrics().density); }
    private LinearLayout.LayoutParams box(int w,int h) { return new LinearLayout.LayoutParams(w,h); }
    private LinearLayout.LayoutParams flex(int h) { return new LinearLayout.LayoutParams(0,h,1); }
    private LinearLayout column() { LinearLayout view=new LinearLayout(this); view.setOrientation(LinearLayout.VERTICAL); return view; }
    private LinearLayout row() { LinearLayout view=new LinearLayout(this); view.setGravity(Gravity.CENTER_VERTICAL); return view; }
    private GradientDrawable round(int fill,int radius) {
        GradientDrawable bg=new GradientDrawable(); bg.setColor(fill); bg.setCornerRadius(dp(radius)); return bg;
    }
    private TextView text(String value,int size,int color,boolean bold) {
        TextView view=new TextView(this);
        view.setText(value);
        view.setTextSize(size);
        view.setTextColor(color);
        view.setIncludeFontPadding(false);
        if (bold) view.setTypeface(Typeface.create("sans-serif-medium",Typeface.NORMAL));
        return view;
    }
    private ImageView image(int drawable,int color,int padding) {
        ImageView v=new ImageView(this);
        v.setImageResource(drawable);
        if(color!=0) v.setColorFilter(color);
        v.setPadding(dp(padding),dp(padding),dp(padding),dp(padding));
        return v;
    }
    private void tool(LinearLayout parent,int drawable,String label,Runnable click) {
        ImageView v=image(drawable,TEXT,12);
        v.setBackground(round(0xff2a405b,23));
        v.setContentDescription(label);
        v.setOnClickListener(b->click.run());
        LinearLayout.LayoutParams lp=box(dp(46),dp(46));
        lp.leftMargin=dp(6);
        parent.addView(v,lp);
    }
    private TextView pill(String title,boolean active) {
        TextView b=text(title,14,active?INK:TEXT,true);
        b.setGravity(Gravity.CENTER);
        b.setBackground(round(active?ICE:Color.TRANSPARENT,24));
        b.setPadding(dp(6),0,dp(6),0);
        b.setMaxLines(1);
        b.setAutoSizeTextTypeUniformWithConfiguration(10,14,1,android.util.TypedValue.COMPLEX_UNIT_SP);
        return b;
    }
    @Override public void onCreate(Bundle bundle) {
        super.onCreate(bundle);
        getWindow().setStatusBarColor(0xff192e49);
        getWindow().setNavigationBarColor(BG);
        release=Release.cached(this);
        tab=getIntent().getBooleanExtra("updates",false)?2:0;
        LinearLayout shell=column();
        shell.setBackground(new GradientDrawable(GradientDrawable.Orientation.TOP_BOTTOM,
                new int[]{0xff192e49,0xff0d192a,BG,BG}));
        shell.setPadding(dp(16),dp(15),dp(16),dp(14));
        LinearLayout header=row();
        header.addView(image(R.drawable.store_logo,0,0),box(dp(40),dp(40)));
        TextView heading=text("ssaitStore",25,TEXT,true);
        heading.setPadding(dp(9),0,0,0);
        heading.setTypeface(Typeface.DEFAULT_BOLD);
        heading.setSingleLine(true);
        heading.setAutoSizeTextTypeUniformWithConfiguration(15,26,1,android.util.TypedValue.COMPLEX_UNIT_SP);
        header.addView(heading,flex(dp(40)));
        tool(header,R.drawable.ic_search,"Поиск",this::toggleSearch);
        tool(header,R.drawable.ic_settings,"Настройки магазина",this::settings);
        shell.addView(header);
        search=new EditText(this);
        search.setHint("Название приложения");
        search.setSingleLine(true);
        search.setTextColor(TEXT); search.setHintTextColor(DIM); search.setTextSize(16);
        search.setBackground(round(MID,18));
        search.setPadding(dp(16),0,dp(16),0);
        search.setVisibility(View.GONE);
        search.addTextChangedListener(new TextWatcher(){
            public void beforeTextChanged(CharSequence s,int start,int count,int after){}
            public void onTextChanged(CharSequence s,int start,int count,int after){}
            public void afterTextChanged(Editable s){ renderCards(); }
        });
        LinearLayout.LayoutParams searchParams=box(-1,dp(48));
        searchParams.topMargin=dp(14);
        shell.addView(search,searchParams);
        tabs=row();
        GradientDrawable strip=round(0xff101e32,25);
        strip.setStroke(dp(1),0xff435b77);
        tabs.setBackground(strip);
        tabs.setPadding(dp(4),dp(4),dp(4),dp(4));
        LinearLayout.LayoutParams tabsParams=box(-1,dp(50));
        tabsParams.topMargin=dp(20);
        shell.addView(tabs,tabsParams);
        status=text("",13,DIM,false);
        status.setAccessibilityLiveRegion(View.ACCESSIBILITY_LIVE_REGION_POLITE);
        status.setPadding(dp(4),dp(12),dp(4),0);
        shell.addView(status);
        ScrollView scroll=new ScrollView(this);
        contents=column();
        contents.setPadding(0,dp(16),0,dp(12));
        scroll.addView(contents);
        shell.addView(scroll,new LinearLayout.LayoutParams(-1,0,1));
        bottom=row();
        bottom.setBackground(round(PANEL,34));
        bottom.setPadding(dp(6),dp(6),dp(6),dp(6));
        LinearLayout.LayoutParams bottomParams=box(Math.min(dp(330),getResources().getDisplayMetrics().widthPixels-dp(32)),dp(62));
        bottomParams.gravity=Gravity.CENTER_HORIZONTAL;
        shell.addView(bottom,bottomParams);
        setContentView(shell);
        try { ReleaseJob.schedule(this); }
        catch (RuntimeException unavailable) { toast("Фоновая проверка недоступна"); }
        if(Build.VERSION.SDK_INT>=33 && !Release.prefs(this).getBoolean("askedNotifications",false) && checkSelfPermission(Manifest.permission.POST_NOTIFICATIONS)!=PackageManager.PERMISSION_GRANTED) notificationSettings();
    }
    @Override protected void onResume() {
        super.onResume(); resumed=true;
        if(!loading) release=Release.cached(this);
        render();
        refresh();
        if(pending!=null) {
            Release selected=pending;
            pending=null;
            if(getPackageManager().canRequestPackageInstalls()) prepare(selected);
        }
    }
    @Override protected void onPause() { resumed=false; super.onPause(); }
    @Override protected void onDestroy() { work.shutdownNow(); super.onDestroy(); }
    @Override public void onBackPressed() {
        if(search.getVisibility()==View.VISIBLE) toggleSearch();
        else if(downloads || tab!=0) { downloads=false;tab=0;render(); }
        else super.onBackPressed();
    }
    private void toggleSearch() {
        boolean open=search.getVisibility()!=View.VISIBLE;
        search.setVisibility(open?View.VISIBLE:View.GONE);
        InputMethodManager keyboard=getSystemService(InputMethodManager.class);
        if(open) {
            search.requestFocus();
            keyboard.showSoftInput(search,InputMethodManager.SHOW_IMPLICIT);
        } else {
            search.setText("");
            keyboard.hideSoftInputFromWindow(search.getWindowToken(),0);
        }
    }
    private void toast(String message) { Toast.makeText(this,message,Toast.LENGTH_SHORT).show(); }
    private void settings() {
        boolean enabled=getSystemService(NotificationManager.class).areNotificationsEnabled();
        String[] items={enabled?"Уведомления · включены":"Разрешить уведомления","Проверить обновления","Как проверяются APK"};
        new AlertDialog.Builder(this).setTitle("Настройки ssaitStore").setItems(items,(d,i)->{
            if(i==0) notificationSettings();
            if(i==1) refresh();
            if(i==2) new AlertDialog.Builder(this).setTitle("Проверка APK")
                .setMessage("Перед установкой магазин проверяет подпись издателя ssait, имя приложения, номер версии и контрольную сумму файла.")
                .setPositiveButton("Закрыть",null).show();
        }).show();
    }
    private void refresh() {
        if(loading || downloading!=null) return;
        loading=true; error=null; render();
        work.execute(()->{
            Release latest=null;
            try { latest=Release.fetch(this); ReleaseJob.report(this,latest); }
            catch(Exception ignored) {}
            Release result=latest;
            runOnUiThread(()->{
                if(isDestroyed()) return;
                loading=false;
                if(result==null) error="Не удалось обновить каталог. Доступны сохранённые версии.";
                else release=result;
                render();
            });
        });
    }
    private void render() {
        tabs.removeAllViews();
        tabs.setVisibility(downloads?View.GONE:View.VISIBLE);
        String[] labels={"Все","Установлено","Обновления"};
        for(int i=0;i<3;i++) {
            final int choice=i;
            TextView item=pill(labels[i],i==tab);
            item.setSelected(i==tab);
            item.setOnClickListener(v->{tab=choice;render();if(choice==2)refresh();});
            tabs.addView(item,new LinearLayout.LayoutParams(0,-1,i==0?.62f:1f));
        }
        bottom.removeAllViews();
        nav("Магазин",R.drawable.ic_shopping_bag,false);
        nav("Загрузки",R.drawable.ic_arrow_down_to_line,true);
        status.setVisibility(loading || error!=null?View.VISIBLE:View.GONE);
        status.setText(loading?"Обновляем каталог…":error);
        renderCards();
    }
    private void nav(String label,int icon,boolean files) {
        boolean selected=downloads==files;
        LinearLayout item=row();
        item.setGravity(Gravity.CENTER);
        int color=selected?INK:DIM;
        item.addView(image(icon,color,0),box(dp(20),dp(20)));
        TextView value=text(label,14,color,true);
        value.setPadding(dp(7),0,0,0);
        item.addView(value);
        item.setBackground(round(selected?ICE:Color.TRANSPARENT,26));
        item.setSelected(selected);
        item.setOnClickListener(v->{downloads=files;render();});
        bottom.addView(item,flex(-1));
    }
    private void renderCards() {
        if(contents==null) return;
        contents.removeAllViews();
        progress=null;
        card(false,release);
        card(true,release==null?null:release.store);
        if(contents.getChildCount()==0) {
            String title=search.length()>0?"Ничего не найдено":downloads?"Загрузок пока нет":
                    loading?"Проверяем версии…":error!=null?"Не удалось проверить версии":"Обновлений нет";
            TextView empty=text(title,19,TEXT,true);
            empty.setGravity(Gravity.CENTER);
            empty.setPadding(0,dp(46),0,dp(26));
            contents.addView(empty);
        }
        LinearLayout check=row();
        check.setGravity(Gravity.CENTER);
        check.addView(image(R.drawable.ic_refresh_cw,ICE,0),box(dp(18),dp(18)));
        TextView label=text("Проверить обновления",15,ICE,true);
        label.setPadding(dp(9),0,0,0);
        check.addView(label);
        check.setOnClickListener(v->refresh());
        check.setAlpha(loading || downloading!=null?.45f:1);
        contents.addView(check,box(-1,dp(48)));
    }
    private void card(boolean store, Release item) {
        String pkg=store?Release.STORE:Release.PACKAGE;
        String name=store?"ssaitStore":"Мессенджер";
        String q=search.getText().toString().trim().toLowerCase(Locale.ROOT);
        if(!("ssait "+name+(store?" магазин":" messenger чаты")).toLowerCase(Locale.ROOT).contains(q))return;
        PackageInfo installed=Release.installedApp(this,pkg);
        long current=installed==null?0:Release.codeOf(installed);
        boolean update=item!=null && item.code>current;
        boolean busy=item!=null && downloading!=null && downloading.hash.equals(item.hash);
        boolean ready=item!=null && PackageFile.file(this,item).isFile();
        boolean included=item!=null && item.included(this);
        if(downloads ? !busy && !ready : tab==1 && installed==null || tab==2 && (installed==null || !update)) return;
        LinearLayout card=column();
        card.setBackground(round(PANEL,28)); card.setPadding(dp(17),dp(18),dp(17),dp(16));
        LinearLayout identity=row();
        ImageView icon=image(store?R.drawable.store_logo:R.drawable.messenger_icon,0,0);
        identity.addView(icon,box(dp(68),dp(68)));
        LinearLayout info=column();
        info.setPadding(dp(15),0,0,0);
        TextView heading=text(name,21,TEXT,true);
        heading.setTypeface(Typeface.DEFAULT_BOLD);
        info.addView(heading);
        TextView publisher=text("ssait",14,DIM,false);
        publisher.setPadding(0,dp(4),0,0);
        info.addView(publisher);
        String version=update?item.version:installed==null?"":installed.versionName;
        TextView details=text(version,13,store?LILAC:ICE,true);
        details.setBackground(round(0xff23354c,12));
        details.setPadding(dp(9),dp(5),dp(9),dp(5));
        LinearLayout.LayoutParams versionParams=box(-2,-2); versionParams.topMargin=dp(7);
        info.addView(details,versionParams);
        identity.addView(info,flex(-2));
        card.addView(identity);
        TextView description=text(store?"Каталог приложений ssait и уведомления о новых версиях.":"Чаты, группы, истории, фото и голосовые сообщения.",15,0xffc7d6e8,false);
        description.setLineSpacing(dp(2),1);
        description.setPadding(0,dp(13),0,dp(16));
        card.addView(description);
        LinearLayout actions=row();
        String title=busy?progressText():update?(ready || included?"Установить":installed==null?"Скачать":"Обновить"):
                store?"Настройки":installed==null?"Нет связи":"Открыть";
        TextView action=pill(title,true);
        if(busy) progress=action;
        action.setEnabled(!busy && (!update || downloading==null) && (installed!=null || item!=null));
        if(!action.isEnabled()) action.setAlpha(.65f);
        action.setOnClickListener(v->{
            if(update) prepare(item);
            else if(store) settings();
            else openMessenger();
        });
        actions.addView(action,flex(dp(45)));
        if(installed!=null && update && !store) {
            TextView open=pill("Открыть",false);
            open.setOnClickListener(v->openMessenger());actions.addView(open,flex(dp(45)));
        }
        if(downloads && ready && !busy) {
            TextView remove=pill("Удалить APK",false);
            remove.setOnClickListener(v->{if(!PackageFile.file(this,item).delete())toast("Не удалось удалить файл");render();});
            actions.addView(remove,flex(dp(45)));
        }
        card.addView(actions);
        LinearLayout.LayoutParams lp=box(-1,-2); lp.bottomMargin=dp(14);
        contents.addView(card,lp);
    }
    private String progressText() { return percent<0?"Проверка APK…":"Загрузка · "+percent+"%"; }
    private void prepare(Release item) {
        if(downloading!=null) return;
        boolean install=PackageFile.file(this,item).isFile() || item.included(this);
        if(install && !getPackageManager().canRequestPackageInstalls()) {
            pending=item;
            try { startActivity(new Intent(Settings.ACTION_MANAGE_UNKNOWN_APP_SOURCES,Uri.parse("package:"+getPackageName()))); }
            catch(RuntimeException e) { pending=null;toast("Установка ограничена настройками Android"); }
            return;
        }
        downloading=item; error=null; percent=install?-1:0; render();
        work.execute(()->{
            String failure=null;
            try {
                PackageFile.prepare(this,item,n->runOnUiThread(()->{
                    percent=n;
                    if(progress!=null) progress.setText(progressText());
                }));
            } catch(SecurityException e) { failure="Проверка APK не пройдена. Установка отменена."; }
            catch(Exception e) { failure="Загрузка не удалась. Проверьте подключение и повторите."; }
            String problem=failure;
            runOnUiThread(()->{
                if(isDestroyed()) return;
                downloading=null;
                error=problem;
                render();
                if(problem!=null || !resumed) return;
                if(!install) { toast("Файл проверен. Нажмите «Установить»."); return; }
                try {
                    startActivity(new Intent(Intent.ACTION_VIEW).setDataAndType(PackageFile.uri(item),PackageFile.MIME)
                        .addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION));
                } catch(RuntimeException e) { toast("Не удалось открыть установщик Android"); }
            });
        });
    }
    private void openMessenger() {
        Intent open=getPackageManager().getLaunchIntentForPackage(Release.PACKAGE);
        if(open==null || getPackageManager().checkSignatures(Release.PACKAGE,getPackageName())!=PackageManager.SIGNATURE_MATCH) {
            toast("Подпись приложения не подтверждена");return;
        }
        startActivity(open);
    }
    private void notificationSettings() {
        if(Build.VERSION.SDK_INT>=33 && checkSelfPermission(Manifest.permission.POST_NOTIFICATIONS)
                !=PackageManager.PERMISSION_GRANTED && !Release.prefs(this).getBoolean("askedNotifications",false)) {
            Release.prefs(this).edit().putBoolean("askedNotifications",true).apply();
            requestPermissions(new String[]{Manifest.permission.POST_NOTIFICATIONS},1);
            return;
        }
        try { startActivity(new Intent(Settings.ACTION_APP_NOTIFICATION_SETTINGS).putExtra(Settings.EXTRA_APP_PACKAGE,getPackageName())); }
        catch(RuntimeException unavailable) { toast("Откройте настройки уведомлений Android"); }
    }
}
