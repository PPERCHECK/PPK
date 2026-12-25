package ru.ssait.messenger;

import android.app.*;
import android.content.Intent;
import android.graphics.*;
import android.text.InputType;
import android.view.*;
import android.widget.*;
import org.json.*;

abstract class AccountScreen extends ChatScreen {
    static final int PASSWORD=InputType.TYPE_CLASS_TEXT|InputType.TYPE_TEXT_VARIATION_PASSWORD;
    static final int AVATAR=21, GROUP_PHOTO=22, PHOTO=23, STORY=24, FILE=25, VIDEO=26, CUSTOM=27, SAVE=28;
    abstract void pick(int purpose);
    abstract void home(int tab);
    abstract void layout(String heading);
    abstract void resetChat();
    abstract void redraw();
    abstract void previewPhoto(JSONObject request);
    static final int AUTH=0, CHATS=1, THREAD=2, CONTACTS=3, JOURNAL=4, SETTINGS=5;
    int screen;
    String accountKey(String key) { return key+"."+me; }
    @Override void logout() {
        resetChat(); changeSession("");SessionStore.clear(prefs);
        auth(false);
    }
    void auth(boolean signup) {
        screen=AUTH; room=0;
        layout("ssait");
        if(!signup) {
            ImageView art=new ImageView(this);
            art.setImageResource(R.drawable.welcome_scene);
            art.setScaleType(ImageView.ScaleType.FIT_CENTER);
            content.addView(art,spaced(-1,dp(170),14));
        }
        inset(content,22,18);
        content.addView(title(signup?"Регистрация":"Сообщения",30),spaced(-1,-2,18));
        EditText name=signup?field(content,"Имя",InputType.TYPE_CLASS_TEXT):null;
        EditText nick=field(content,"Ник",InputType.TYPE_CLASS_TEXT|InputType.TYPE_TEXT_FLAG_NO_SUGGESTIONS);
        nick.setAutofillHints(View.AUTOFILL_HINT_USERNAME);
        EditText password=field(content,signup?"Пароль от 10 символов":"Пароль",PASSWORD);
        password.setAutofillHints(View.AUTOFILL_HINT_PASSWORD);
        password.setSaveEnabled(false);
        EditText otp=signup?null:field(content,"Код 2FA, если включён",InputType.TYPE_CLASS_NUMBER);
        if(otp!=null) otp.setSaveEnabled(false);
        Button submit=button(content,signup?"Создать аккаунт":"Войти",()->{});
        submit.setBackground(rounded(accent(),22));
        Button switchMode=button(content,signup?"Уже есть аккаунт":"Зарегистрироваться",()->auth(!signup));
        submit.setOnClickListener(v->{
            if(nick.length()==0 || password.length()==0) { message("Введите ник и пароль");return; }
            submit.setEnabled(false);switchMode.setEnabled(false);
            JSONObject fields=data("nick",nick.getText().toString().trim(),"password",password.getText().toString(),
                    "name",name==null?null:name.getText().toString().trim(),"otp",otp==null?null:otp.getText().toString());
            request(signup?"signup":"login",fields,r->{
                String value=r.getString("session");
                try { SessionStore.save(prefs,value); }
                catch(Exception e) { SessionStore.clear(prefs);toast("Android не сохранил вход. Сеанс доступен до закрытия приложения."); }
                password.setText("");
                changeSession(value);
                home(CHATS);
            },()->{ submit.setEnabled(true);switchMode.setEnabled(true); });
        });
    }
    void settings() {
        if(profile==null) return;
        LinearLayout banner=column();banner.setGravity(Gravity.CENTER_HORIZONTAL);
        inset(banner,16,19);
        int color=0xff514570;
        if(str(profile,"tint").matches("#[a-fA-F0-9]{6}")) color=Color.parseColor(str(profile,"tint"));
        android.graphics.drawable.GradientDrawable cover=new android.graphics.drawable.GradientDrawable(
            android.graphics.drawable.GradientDrawable.Orientation.TL_BR,new int[]{color,0xff443a5e,0xff302e42});
        cover.setCornerRadius(dp(26));banner.setBackground(cover);
        FrameLayout photo=avatar(profile,88);
        photo.setOnClickListener(v->{
            if(str(profile,"avatar").isEmpty()) pick(AVATAR);
            else previewPhoto(data("action","photo","file",str(profile,"avatar")));
        });
        banner.addView(photo,spaced(dp(88),dp(88),12));
        banner.addView(username(profile,23));
        banner.addView(sub("@"+profile.optString("nick")));
        if(!str(profile,"bio").isEmpty()) banner.addView(label(str(profile,"bio"),15));
        content.addView(banner,spaced(-1,-2,14));
        button(content,"Сменить фото",()->pick(AVATAR));
        button(content,"Профиль и оформление",this::setupProfile);
        button(content,"Устройства и защита входа",this::devices);
        Switch secure=new Switch(this);
        secure.setText("Скрывать чат на снимках экрана");
        secure.setChecked(privateMode());
        secure.setOnCheckedChangeListener((b,on)->{
            prefs.edit().putBoolean(accountKey("secure"),on).apply();
            protect(on);
        });
        content.addView(secure,spaced(-1,dp(50),2));
        content.addView(sub("Время посещения видно собеседникам"),spaced(-1,-2,8));
        Switch ghost=new Switch(this);
        ghost.setText("Режим призрака");
        ghost.setChecked(flag(profile,"ghost"));
        ghost.setOnCheckedChangeListener((b,on)->{
            ghost.setEnabled(false);
            request("ghost",data("value",on),r->{},()->{ghost.setEnabled(true);redraw();});
        });
        content.addView(ghost,spaced(-1,dp(50),8));
        button(content,"Поделиться ssait",()->startActivity(Intent.createChooser(new Intent(Intent.ACTION_SEND)
            .setType("text/plain").putExtra(Intent.EXTRA_TEXT,"https://ssait.ru/store/"),"Поделиться ssait")));
        button(content,"Выйти",()->confirm("Выйти из аккаунта на этом устройстве?","Выйти",()->{
            String token=session;
            worker.execute(()->{try {api.request("logout",data(),token);} catch(Exception ignored){}});
            logout();
        })).setTextColor(0xffffb1ae);
    }
    boolean privateMode() { return prefs.getBoolean(accountKey("secure"),false); }
    void setupProfile() {
        if(profile==null) return;
        JSONObject user=profile;
        String setup=accountKey("setup"),phoneKey=accountKey("phone");
        LinearLayout form=column();
        FrameLayout portrait=avatar(user,72);
        LinearLayout.LayoutParams center=spaced(dp(72),dp(72),12);center.gravity=Gravity.CENTER;
        form.addView(portrait,center);
        EditText name=field(form,"Имя",InputType.TYPE_CLASS_TEXT);name.setText(str(user,"name"));
        EditText bio=field(form,"О себе",InputType.TYPE_CLASS_TEXT);bio.setText(str(user,"bio"));
        EditText phone=field(form,"Телефон (необязательно)",InputType.TYPE_CLASS_PHONE);
        phone.setText(SessionStore.get(prefs,phoneKey));
        form.addView(sub("Номер сохраняется на этом устройстве"),spaced(-1,-2,10));
        Switch violet=new Switch(this);violet.setText("Сиреневое оформление");
        violet.setChecked(prefs.getBoolean("violet",true));form.addView(violet,spaced(-1,dp(48),8));
        String[] forms={"round","squircle","square","petal"};
        String[] colors={"#865bd5","#f26434","#478de8","#20816f","#a54e87","#815e51"};
        String[] chosen={str(user,"shape"),str(user,"tint")};
        LinearLayout shades=row();
        for(String color:colors) {
            TextView swatch=title(color.equalsIgnoreCase(chosen[1])?"✓":"",18);
            swatch.setGravity(Gravity.CENTER); swatch.setBackground(rounded(Color.parseColor(color),20));
            swatch.setOnClickListener(v->{
                chosen[1]=color;
                for(int i=0;i<shades.getChildCount();i++) ((TextView)shades.getChildAt(i)).setText("");
                swatch.setText("✓");
            });
            LinearLayout.LayoutParams lp=flex(dp(38));lp.setMargins(dp(3),0,dp(3),0);
            shades.addView(swatch,lp);
        }
        form.addView(shades,spaced(-1,-2,12));
        String[] labels={"Круг","Скруглённая","Квадрат","Лепесток"};
        Button shape=button(form,"Форма аватарки",()->{});
        shape.setOnClickListener(v->show(new AlertDialog.Builder(this).setTitle("Форма аватарки")
            .setItems(labels,(d,i)->{chosen[0]=forms[i];shape.setText(labels[i]);}).create()));
        AlertDialog dialog=sheet("Профиль и оформление",form);
        Button save=button(form,"Сохранить",()->{});
        save.setBackground(rounded(accent(),22));
        save.setOnClickListener(v->{
            String display=name.getText().toString().trim(), about=bio.getText().toString().trim();
            String number=phone.getText().toString().trim().replaceAll("[ ()-]","");
            if(display.isEmpty()||display.length()>36){name.setError("Введите имя до 36 символов.");return;}
            if(about.length()>160){bio.setError("До 160 символов.");return;}
            if(!number.isEmpty()&&!number.matches("[+]79[0-9]{9}")){phone.setError("Введите 11 цифр, начиная с +7 9");return;}
            save.setEnabled(false);
            request("profile",data("nick",user.optString("nick"),"name",display,"bio",about,
                    "shape",chosen[0].isEmpty()?null:chosen[0],"tint",chosen[1].isEmpty()?null:chosen[1]),r->{
                try { SessionStore.put(prefs,phoneKey,number); }
                catch(Exception e) { toast("Номер не удалось сохранить"); }
                prefs.edit().putBoolean("violet",violet.isChecked()).apply();
                dialog.dismiss();home(screen==SETTINGS?SETTINGS:CHATS);
            },()->save.setEnabled(true));
        });
        button(form,"Закрыть",dialog::dismiss);
        show(dialog);
        prefs.edit().putBoolean(setup,true).apply();
    }
    private void devices() {
        action("devices",data(),result->{
            LinearLayout form=column();
            AlertDialog dialog=sheet("Устройства и защита",form);
            if(result.optBoolean("password")) {
                button(form,"Сменить пароль",()->{dialog.dismiss();sessionSecurity(false,result.optBoolean("totp"));});
                button(form,"Резервный ключ",()->{dialog.dismiss();sessionSecurity(true,result.optBoolean("totp"));});
                if(result.optBoolean("totp")) form.addView(sub("Двухэтапная защита включена"),spaced(-1,-2,16));
                else button(form,"Включить вход по коду 2FA",()->{dialog.dismiss();configureTotp();});
            }
            JSONArray list=result.getJSONArray("devices");
            for(int i=0;i<list.length();i++) {
                JSONObject device=list.getJSONObject(i);
                boolean current=flag(device,"current");
                form.addView(title(current?"Это устройство":str(device,"device"),16));
                form.addView(sub("Вход · "+java.text.DateFormat.getDateTimeInstance().format(new java.util.Date(device.getLong("created")))),
                        spaced(-1,-2,12));
                if(!current) button(form,"Завершить сеанс",()->confirm("Завершить этот сеанс?","Завершить",()->
                        action("revoke",data("device",str(device,"id")),r->{dialog.dismiss();devices();})));
            }
            if(list.length()>1) button(form,"Выйти на других устройствах",()->confirm("Оставить только этот сеанс?","Завершить остальные",
                    ()->action("revoke",data("all",true),r->{dialog.dismiss();devices();})));
            show(dialog);
        });
    }
    private void sessionSecurity(boolean backup,boolean totp) {
        LinearLayout form=column();
        form.addView(sub(backup?"Новый ключ заменит предыдущий. Сохраните его отдельно.":"Другие сеансы аккаунта будут завершены."));
        EditText next=backup?null:field(form,"Новый пароль",PASSWORD);
        EditText repeat=backup?null:field(form,"Подтвердите пароль",PASSWORD);
        EditText otp=totp?field(form,"Код 2FA",InputType.TYPE_CLASS_NUMBER):null;
        if(next!=null){next.setSaveEnabled(false);repeat.setSaveEnabled(false);}
        AlertDialog dialog=sheet(backup?"Резервный ключ":"Сменить пароль",form);
        dialog.getWindow().addFlags(WindowManager.LayoutParams.FLAG_SECURE);
        Button save=button(form,backup?"Создать ключ":"Сохранить",()->{});
        save.setOnClickListener(v->{
            if(!backup && (next.length()<10 || next.length()>128 || !next.getText().toString().equals(repeat.getText().toString()))) {
                next.setError("Введите одинаковые пароли от 10 до 128 символов");return;
            }
            JSONObject fields=data();
            try {
                if(!backup){fields.put("newPassword",next.getText().toString());fields.put("confirmPassword",repeat.getText().toString());}
                if(otp!=null)fields.put("otp",otp.getText().toString());
            }catch(JSONException invalid){return;}
            save.setEnabled(false);
            request(backup?"backup":"password",fields,out->{
                if(!dialog.isShowing())return;
                if(backup){
                    form.removeAllViews();
                    TextView key=label(out.getString("key"),18);key.setTextIsSelectable(true);
                    form.addView(sub("Сохраните ключ. Он показывается один раз."));form.addView(key);
                    button(form,"Закрыть",dialog::dismiss);
                } else {dialog.dismiss();toast("Пароль изменён");}
            },()->save.setEnabled(true));
        });
        show(dialog);
    }
    private void configureTotp() {
        LinearLayout form=column();
        EditText password=field(form,"Текущий пароль",PASSWORD);password.setSaveEnabled(false);
        AlertDialog dialog=sheet("Двухэтапная защита",form);
        Button next=button(form,"Продолжить",()->{});
        next.setOnClickListener(v->{
            next.setEnabled(false);
            request("setup2fa",data("password",password.getText().toString()),r->{
                if(!dialog.isShowing())return;
                password.setText("");form.removeAllViews();
                form.addView(sub("Введите этот ключ в приложение для одноразовых кодов. Затем введите код из приложения здесь."),spaced(-1,-2,12));
                TextView secret=label(r.getString("secret"),17);secret.setTypeface(Typeface.MONOSPACE);
                form.addView(secret,spaced(-1,-2,16));
                EditText code=field(form,"6 цифр",InputType.TYPE_CLASS_NUMBER);code.setSaveEnabled(false);
                button(form,"Включить защиту",()->{
                    if(!code.getText().toString().matches("[0-9]{6}")) {code.setError("Введите 6 цифр");return;}
                    action("enable2fa",data("otp",code.getText().toString()),out->{ dialog.dismiss();toast("Защита включена. Другие сеансы завершены."); });
                });
            },()->next.setEnabled(true));
        });
        dialog.getWindow().addFlags(WindowManager.LayoutParams.FLAG_SECURE);
        show(dialog);
    }
}
