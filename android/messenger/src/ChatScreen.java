package ru.ssait.messenger;

import android.app.*;
import android.content.SharedPreferences;
import android.graphics.*;
import android.graphics.drawable.GradientDrawable;
import android.os.*;
import android.text.TextUtils;
import android.text.TextWatcher;
import android.view.*;
import android.widget.*;
import java.util.*;
import java.util.concurrent.*;
import java.nio.charset.StandardCharsets;
import org.json.*;

abstract class ChatScreen extends Activity {
    static final int PANEL=0xda14223a, INPUT=0xd2233049, MUTED=0xffb3b8c8, TEXT=0xfffaf8ff, LILAC=0xffd1baff;
    static final int[] STICKERS={R.drawable.face1,R.drawable.face2,R.drawable.face3,R.drawable.face4,
        R.drawable.face5,R.drawable.face6,R.drawable.face7,R.drawable.face8,R.drawable.face9,R.drawable.face10,
        R.drawable.face11,R.drawable.face12};
    final Handler timer=new Handler(Looper.getMainLooper());
    final ExecutorService worker=Executors.newSingleThreadExecutor();
    final ExecutorService transfers=Executors.newSingleThreadExecutor();
    final ChatApi api=new ChatApi();
    final Pictures pictures=new Pictures(this,api);
    SharedPreferences prefs;
    LinearLayout root,content,header;
    ScrollView scroll;
    TextView status;
    String session="";
    long me,room;
    JSONObject profile,selected;
    JSONArray rooms=new JSONArray(),stories=new JSONArray();
    private JSONObject badges=new JSONObject();
    private final Set<Dialog> dialogs=new HashSet<>();
    private boolean privateScreen;
    private final Set<Dialog> secureDialogs=new HashSet<>();
    private int generation;

    @Override protected void onCreate(Bundle b) {
        super.onCreate(b);
        prefs=getSharedPreferences("account",MODE_PRIVATE);
        session=SessionStore.read(prefs);
        pictures.reset(session);
        java.io.File[] files=getCacheDir().listFiles();
        if(files!=null)for(java.io.File file:files) {
            if(file.getName().matches("(photo|preview|voice|player)-[0-9]+[.](tmp|m4a|media)") &&
                    file.lastModified()<System.currentTimeMillis()-3600000)file.delete();
        }
        try {
            badges=new JSONObject(new String(ChatApi.read(getResources().openRawResource(R.raw.badges),30000),StandardCharsets.UTF_8));
        } catch(Exception ignored) {}
        getWindow().setStatusBarColor(PANEL);
        getWindow().setNavigationBarColor(PANEL);
        if(Build.VERSION.SDK_INT>=33) setRecentsScreenshotEnabled(false);
    }
    void protect(boolean value) {
        if(privateScreen==value)return;
        privateScreen=value;
        int flag=WindowManager.LayoutParams.FLAG_SECURE;
        getWindow().setFlags(value?flag:0,flag);
        for(Dialog d:dialogs) if(!secureDialogs.contains(d)) d.getWindow().setFlags(value?flag:0,flag);
    }
    <T extends Dialog> T show(T dialog) {
        if((dialog.getWindow().getAttributes().flags & WindowManager.LayoutParams.FLAG_SECURE)!=0)secureDialogs.add(dialog);
        if(privateScreen) dialog.getWindow().addFlags(WindowManager.LayoutParams.FLAG_SECURE);
        dialogs.add(dialog);
        dialog.setOnDismissListener(d->untrack(dialog));
        dialog.show();
        FrameLayout surface=dialog.getWindow().findViewById(android.R.id.content);
        if(surface!=null)surface.addView(new SnowLayer(this),new FrameLayout.LayoutParams(-1,-1));
        return dialog;
    }
    void untrack(Dialog dialog) { dialogs.remove(dialog);secureDialogs.remove(dialog); }
    void dismissDialogs() {
        for(Dialog d:new ArrayList<>(dialogs)) d.dismiss();
        dialogs.clear();secureDialogs.clear();
    }
    @Override protected void onDestroy() {
        dismissDialogs(); pictures.close(); worker.shutdownNow(); transfers.shutdownNow();
        timer.removeCallbacksAndMessages(null); super.onDestroy();
    }
    abstract void logout();
    abstract void accessLost();
    abstract void refresh();
    void changeSession(String token) {
        generation++;
        session=token; pictures.reset(token);
        profile=null; selected=null; rooms=new JSONArray();stories=new JSONArray(); me=room=0;
        dismissDialogs();
    }
    int dp(int size) { return Math.round(size*getResources().getDisplayMetrics().density); }
    int accent() { return !prefs.contains("violet")?0xff127968:prefs.getBoolean("violet",true)?0xff8356d4:0xffe95324; }
    int tint() { return !prefs.contains("violet")?0xff75e4c9:prefs.getBoolean("violet",true)?LILAC:0xffffb293; }
    int bubble() { return !prefs.contains("violet")?0xdd12594f:prefs.getBoolean("violet",true)?0xff55466d:0xff693821; }
    LinearLayout.LayoutParams box(int w,int h) { return new LinearLayout.LayoutParams(w,h); }
    LinearLayout.LayoutParams flex(int height) { return new LinearLayout.LayoutParams(0,height,1); }
    LinearLayout.LayoutParams spaced(int width,int height,int gap) {
        LinearLayout.LayoutParams lp=box(width,height);lp.bottomMargin=dp(gap);return lp;
    }
    void inset(View view,int x,int y) { view.setPadding(dp(x),dp(y),dp(x),dp(y)); }
    LinearLayout column() { LinearLayout view=new LinearLayout(this);view.setOrientation(LinearLayout.VERTICAL);return view; }
    LinearLayout row() { LinearLayout view=new LinearLayout(this);view.setGravity(Gravity.CENTER_VERTICAL);return view; }
    GradientDrawable rounded(int fill,int radius) {
        GradientDrawable bg=new GradientDrawable();bg.setColor(fill);bg.setCornerRadius(dp(radius));return bg;
    }
    TextView label(String t,int size) {
        TextView v=new TextView(this);v.setText(t);v.setTextSize(size);v.setTextColor(TEXT);v.setIncludeFontPadding(false);return v;
    }
    TextView title(String t,int size) {
        TextView v=label(t,size);v.setTypeface(Typeface.DEFAULT_BOLD);v.setSingleLine(true);v.setEllipsize(TextUtils.TruncateAt.END);return v;
    }
    TextView sub(String t) {
        TextView v=label(t,14);v.setTextColor(MUTED);v.setPadding(0,dp(4),0,dp(2));return v;
    }
    Button button(LinearLayout parent,String text,Runnable click) {
        Button b=new Button(this);b.setAllCaps(false);b.setText(text);b.setTextSize(15);
        b.setMinWidth(0);b.setMinimumWidth(0);b.setTextColor(TEXT);inset(b,14,6);
        b.setBackground(rounded(INPUT,18));b.setStateListAnimator(null);
        b.setOnClickListener(v->click.run());parent.addView(b,spaced(-1,-2,7));return b;
    }
    ImageView icon(int resource,int color,int padding) {
        ImageView v=new ImageView(this);v.setImageResource(resource);v.setColorFilter(color);inset(v,padding,padding);return v;
    }
    ImageView tool(LinearLayout parent,int drawable,String title,Runnable run) {
        ImageView v=icon(drawable,MUTED,10);
        v.setContentDescription(title);v.setOnClickListener(b->run.run());
        parent.addView(v,box(dp(44),dp(44)));return v;
    }
    EditText field(LinearLayout parent,String hint,int type) {
        EditText e=new EditText(this);e.setSingleLine(true);e.setInputType(type);e.setHint(hint);
        e.setTextSize(16);e.setTextColor(TEXT);e.setHintTextColor(MUTED);e.setBackground(rounded(INPUT,16));
        inset(e,16,12);parent.addView(e,spaced(-1,-2,10));return e;
    }
    void watch(EditText field,Runnable onChange) {
        field.addTextChangedListener(new TextWatcher(){
            public void beforeTextChanged(CharSequence s,int start,int count,int after){}
            public void onTextChanged(CharSequence s,int start,int count,int after){}
            public void afterTextChanged(android.text.Editable s){ onChange.run(); }
        });
    }
    AlertDialog sheet(String heading,LinearLayout form) {
        ScrollView scroll=new ScrollView(this);
        inset(form,18,14);scroll.addView(form);
        return new AlertDialog.Builder(this).setTitle(heading).setView(scroll).create();
    }
    void toast(String message) { Toast.makeText(this,message,Toast.LENGTH_SHORT).show(); }
    void message(String text) {
        status.setVisibility(text.isEmpty()?View.GONE:View.VISIBLE);
        status.setText(text);
    }
    void confirm(String question,String action,Runnable run) {
        show(new AlertDialog.Builder(this).setTitle(question).setNegativeButton("Отмена",null)
                .setPositiveButton(action,(d,i)->run.run()).create());
    }
    String date(long time) {
        if(time==0) return "";
        return android.text.format.DateUtils.isToday(time)?clock(time):
            new java.text.SimpleDateFormat("d MMM",new Locale("ru")).format(new Date(time));
    }
    String clock(long time) { return android.text.format.DateFormat.getTimeFormat(this).format(new Date(time)); }
    String presence(JSONObject p) {
        if(p==null) return "";
        long at=p.optLong("presence");
        if(at==0) return p.isNull("nick")?"":p.isNull("presence")?"Время посещения скрыто":"Время посещения ещё не записано";
        if(System.currentTimeMillis()-at<78000) return "В сети";
        return "Последний визит: "+(android.text.format.DateUtils.isToday(at)?"сегодня":date(at))+" в "+clock(at);
    }
    static String str(JSONObject p,String key) { return p==null || p.isNull(key)?"":p.optString(key); }
    static boolean flag(JSONObject p,String key) { return p!=null && (p.optInt(key)!=0 || p.optBoolean(key)); }
    static JSONObject data(Object... pairs) {
        JSONObject out=new JSONObject();
        try { for(int i=0;i<pairs.length;i+=2) out.put((String)pairs[i],pairs[i+1]); }
        catch(JSONException e) { throw new IllegalArgumentException(e); }
        return out;
    }
    JSONObject findRoom(long id) {
        for(int i=0;i<rooms.length();i++) if(rooms.optJSONObject(i).optLong("id")==id) return rooms.optJSONObject(i);
        return null;
    }
    String display(JSONObject p) {
        String name=str(p,"name");
        if(badges.has("reward")) name+=badges.optJSONObject("reward").optString(str(p,"rewardBadge"),"");
        if(badges.has("staff")) name+=badges.optJSONObject("staff").optString(str(p,"staffBadge"),"");
        return name;
    }
    TextView username(JSONObject item,int size) {
        TextView name=title(display(item),size);
        if(flag(item,"rewardGreen")) name.setTextColor(0xff70ecad);
        else if(item.optInt("referrals")>=10) name.setTextColor(0xffffd76b);
        String mark=str(item,"verification");
        if(mark.equals("blue")||mark.equals("gold")) {
            android.graphics.drawable.Drawable badge=getDrawable(R.drawable.ic_check).mutate();
            badge.setTint(mark.equals("gold")?0xffffca59:0xff6abbff);
            badge.setBounds(0,0,dp(18),dp(18));name.setCompoundDrawables(null,null,badge,null);
        }
        return name;
    }
    FrameLayout avatar(JSONObject item,int size) {
        FrameLayout box=new FrameLayout(this);
        String name=str(item,"name"),kind=str(item,"kind"),shape=str(item,"shape");
        String color=str(item,"tint");
        int bg=color.matches("#[A-Fa-f0-9]{6}")?Color.parseColor(color):0xff554769;
        int symbol=kind.equals("group")?R.drawable.ic_users_round:kind.equals("channel")?R.drawable.ic_megaphone:
            kind.equals("saved")?R.drawable.ic_bookmark:0;
        GradientDrawable background=rounded(symbol==0?bg:kind.equals("saved")?0xffffebac:0xffcedfff,
            shape.equals("round")?size/2:shape.equals("square")?size/7:size/3);
        if(shape.equals("petal")) {
            float large=dp(size/2),small=dp(size/6);
            background.setCornerRadii(new float[]{large,large,small,small,large,large,small,small});
        }
        box.setBackground(background);box.setClipToOutline(true);
        if(symbol!=0 && str(item,"badge").isEmpty())
            box.addView(icon(symbol,kind.equals("saved")?0xff84451a:0xff234e94,size/4),new FrameLayout.LayoutParams(-1,-1));
        else {
            String initial=name.isEmpty()?"•":name.substring(0,name.offsetByCodePoints(0,1)).toUpperCase(Locale.ROOT);
            TextView letter=title(str(item,"badge").isEmpty()?initial:str(item,"badge"),size*2/5);
            letter.setGravity(Gravity.CENTER);
            if(Color.luminance(bg)>.48f) letter.setTextColor(0xff1d2131);
            box.addView(letter,new FrameLayout.LayoutParams(-1,-1));
        }
        if(!str(item,"avatar").isEmpty())
            box.addView(pictures.photo(data("action","photo","file",str(item,"avatar")),size>70?256:160,true),
                    new FrameLayout.LayoutParams(-1,-1));
        box.setContentDescription(name);
        return box;
    }
    interface Result { void accept(JSONObject data) throws Exception; }
    interface Operation { JSONObject run(String token) throws Exception; }
    void request(String action,JSONObject fields,Result callback,Runnable done) {
        execute(worker,token->api.request(action,fields,token),callback,done,action.equals("sync"));
    }
    void action(String name,JSONObject fields,Result callback) { request(name,fields,callback,()->{}); }
    void execute(ExecutorService executor,Operation operation,Result callback,Runnable done,boolean silent) {
        String account=session;
        int epoch=generation;
        long requestRoom=room;
        executor.execute(()->{
            JSONObject response=null;Exception failure=null;
            try { response=operation.run(account); }
            catch(Exception e) { failure=e; }
            JSONObject output=response;Exception error=failure;
            runOnUiThread(()->{
                if(isDestroyed() || epoch!=generation) return;
                done.run();
                if(error!=null) {
                    if(error instanceof ChatApi.Error && ((ChatApi.Error)error).status==401 && error.getMessage().startsWith("Сеанс")) {
                        logout();return;
                    }
                    if(silent && error instanceof ChatApi.Error && ((ChatApi.Error)error).status==403
                            && requestRoom!=0 && requestRoom==room) {
                        accessLost();return;
                    }
                    String problem=error instanceof ChatApi.Error?error.getMessage():"Не удалось загрузить данные. Повторите попытку.";
                    if(silent) message(problem); else toast(problem);
                    return;
                }
                if(output.optBoolean("login")) { logout();return; }
                try { callback.accept(output); }
                catch(Exception e) { toast("Не удалось открыть ответ сервера"); }
            });
        });
    }
}
