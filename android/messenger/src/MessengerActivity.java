package ru.ssait.messenger;

import android.app.*;
import android.content.*;
import android.graphics.*;
import android.graphics.drawable.*;
import android.net.Uri;
import android.os.*;
import android.text.InputType;
import android.text.TextUtils;
import android.view.*;
import android.widget.*;
import java.util.*;
import org.json.*;

public final class MessengerActivity extends MediaScreen {
    private CallPanel call;
    private JSONArray activeCalls=new JSONArray();
    private AlertDialog ringing;
    private String lastRing="";
    private JSONObject requestedRoom,requestedCall;
    private boolean requestedVideo;

    private void connect(JSONObject target,JSONObject incoming,boolean video) {
        if(call!=null || target==null || !started || session.isEmpty())return;
        ArrayList<String> permissions=new ArrayList<>();
        if(checkSelfPermission(android.Manifest.permission.RECORD_AUDIO)!=android.content.pm.PackageManager.PERMISSION_GRANTED)
            permissions.add(android.Manifest.permission.RECORD_AUDIO);
        if(video && checkSelfPermission(android.Manifest.permission.CAMERA)!=android.content.pm.PackageManager.PERMISSION_GRANTED)
            permissions.add(android.Manifest.permission.CAMERA);
        if(Build.VERSION.SDK_INT>=33 && !prefs.getBoolean("askedCallNotifications",false) &&
                checkSelfPermission(android.Manifest.permission.POST_NOTIFICATIONS)!=android.content.pm.PackageManager.PERMISSION_GRANTED) {
            prefs.edit().putBoolean("askedCallNotifications",true).apply();
            permissions.add(android.Manifest.permission.POST_NOTIFICATIONS);
        }
        if(!permissions.isEmpty()) {
            requestedRoom=target;requestedCall=incoming;requestedVideo=video;
            requestPermissions(permissions.toArray(new String[0]),102);return;
        }
        call=new CallPanel(this,target,incoming,video);
        call.start();
    }
    @Override public void onRequestPermissionsResult(int code,String[] permissions,int[] grants) {
        super.onRequestPermissionsResult(code,permissions,grants);
        if(code==103) {
            if(call!=null)call.permissionsResult();
            return;
        }
        if(code!=102 || requestedRoom==null)return;
        JSONObject target=requestedRoom;
        requestedRoom=null;
        if(grants.length==0)return;
        for(int i=0;i<grants.length;i++) if(grants[i]!=android.content.pm.PackageManager.PERMISSION_GRANTED &&
                !android.Manifest.permission.POST_NOTIFICATIONS.equals(permissions[i])) {
            toast("Для звонка нужен доступ к выбранным устройствам");return;
        }
        connect(target,requestedCall,requestedVideo);
    }
    void callClosed() {call=null;if(started && !isFinishing())refresh();}
    private JSONObject active(long id) {
        for(int i=0;i<activeCalls.length();i++) {
            JSONObject item=activeCalls.optJSONObject(i);
            if(item.optLong("room")==id)return item;
        }
        return null;
    }
    private void dial(JSONObject target) {
        if(target==null || call!=null)return;
        JSONObject existing=active(target.optLong("id"));
        show(new AlertDialog.Builder(this).setTitle(str(target,"name"))
            .setMessage("При прямом соединении участники звонка могут узнать ваш IP-адрес.")
            .setNeutralButton("Отмена",null)
            .setPositiveButton("Аудио",(d,w)->connect(target,existing,false))
            .setNegativeButton("Видео",(d,w)->connect(target,existing,true)).create());
    }
    private void incoming(JSONArray calls) {
        activeCalls=calls;
        boolean visible=false;
        for(int i=0;i<calls.length();i++) {
            JSONObject item=calls.optJSONObject(i);
            String key=str(item,"id");
            if(item.optLong("host")==me || !item.isNull("answered") || item.isNull("nick"))continue;
            if(key.equals(lastRing)){ visible=true;continue; }
            JSONObject target=findRoom(item.optLong("room"));
            if(call!=null || !started || target==null || requestedRoom!=null)continue;
            lastRing=key;visible=true;
            if(ringing!=null)ringing.dismiss();
            boolean video=flag(item,"video");
            AlertDialog.Builder dialog=new AlertDialog.Builder(this)
                .setTitle((video?"Видеозвонок":"Аудиозвонок")+" · "+str(item,"caller"))
                .setMessage("При прямом соединении собеседник может узнать ваш IP-адрес.")
                .setPositiveButton("Ответить",(d,w)->connect(target,item,video))
                .setNegativeButton("Отклонить",(d,w)->action("decline",data("room",target.optLong("id"),
                    "client",UUID.randomUUID().toString(),"call",key),r->refresh()));
            if(video)dialog.setNeutralButton("Без видео",(d,w)->connect(target,item,false));
            ringing=show(dialog.create());
        }
        if(!visible && ringing!=null){ringing.dismiss();ringing=null;}
    }
    private int filter;
    private boolean started,syncing,refreshAgain;
    private String signature="",headerKey="",draftNonce,attemptText;
    private long attemptReply,typingAt;
    private LinearLayout list,strip,filters,composerBar;
    private TextView quote,pinned;
    private EditText search,composer;
    private ImageView send;
    private JSONArray messages=new JSONArray();
    private final Map<Long,String> drafts=new HashMap<>();
    private final Map<Long,View> rows=new HashMap<>();
    private final Runnable tick=new Runnable() {
        public void run() {
            if(!started) return;
            if(screen!=AUTH && !syncing) refresh();
            timer.postDelayed(this,screen==THREAD?2600:6000);
        }
    };
    @Override public void onCreate(Bundle b) {
        super.onCreate(b);
        if(session.isEmpty()) auth(false); else home(CHATS);
    }
    @Override protected void onStart() { super.onStart(); started=true;timer.post(tick); }
    @Override protected void onStop() { started=false;timer.removeCallbacks(tick);super.onStop(); }
    @Override protected void onDestroy() { if(call!=null)call.finish("");super.onDestroy(); }
    @Override protected void onNewIntent(Intent intent) {
        super.onNewIntent(intent);
        setIntent(intent);
        if(call==null && started && profile!=null)openLink();
    }
    @Override public void onBackPressed() {
        if(screen==THREAD || screen==SETTINGS || screen==CONTACTS || screen==JOURNAL) home(CHATS);
        else if(screen==CHATS && search.length()>0) search.setText("");
        else super.onBackPressed();
    }
    @Override void accessLost() {
        dismissDialogs();clearMedia();
        if(call!=null)call.finish("");
        pictures.reset(session);
        drafts.remove(room);composer=null;
        rooms=new JSONArray();stories=new JSONArray();
        home(CHATS);toast("Доступ к чату закрыт");
    }
    @Override void resetChat() {
        requestedRoom=null;activeCalls=new JSONArray();lastRing="";if(call!=null)call.finish("");
        clearMedia();drafts.clear();rows.clear();messages=new JSONArray();filter=0;
        syncing=false;refreshAgain=false;replyId=0;composer=null;draftNonce=null;attemptText=null;
    }
    @Override void layout(String heading) {
        signature="";headerKey="";rows.clear();messages=new JSONArray();
        root=column();root.setFocusableInTouchMode(true);root.setBackgroundColor(0x65081222);
        if(screen!=AUTH)root.addView(new FestiveDecor(this),box(-1,dp(40)));
        header=row();inset(header,12,8);
        if(screen==AUTH) {
            ImageView logo=new ImageView(this);logo.setImageResource(R.drawable.app_icon);
            header.addView(logo,box(dp(36),dp(36)));
        }
        TextView name=title(heading,screen==AUTH?23:27);
        inset(name,9,6);header.addView(name,flex(-2));
        root.addView(header);
        status=label("",14);status.setAccessibilityLiveRegion(1);
        inset(status,16,6);root.addView(status);message("");
        scroll=new ScrollView(this);content=column();inset(content,13,9);
        scroll.addView(content);
        if(screen==THREAD) {
            
            
            pinned=label("",14);pinned.setTextColor(tint());pinned.setMaxLines(2);pinned.setEllipsize(TextUtils.TruncateAt.END);
            inset(pinned,15,9);pinned.setBackgroundColor(0xff303441);pinned.setVisibility(View.GONE);
            root.addView(pinned);
        }
        root.addView(scroll,new LinearLayout.LayoutParams(-1,0,1));
        FrameLayout winter=new FrameLayout(this);
        ImageView scene=new ImageView(this);
        scene.setScaleType(ImageView.ScaleType.CENTER_CROP);
        scene.setImageResource(R.drawable.winter);
        winter.addView(scene,new FrameLayout.LayoutParams(-1,-1));
        winter.addView(root,new FrameLayout.LayoutParams(-1,-1));
        winter.addView(new SnowLayer(this),new FrameLayout.LayoutParams(-1,-1));
        setContentView(winter);
        protect(screen!=AUTH && privateMode());
    }
    @Override void home(int tab) {
        if(room!=0 && composer!=null) {
            if(composer.length()==0) drafts.remove(room);
            else drafts.put(room,composer.getText().toString());
        }
        room=0;selected=null;replyId=0;composer=null;screen=tab;
        layout(tab==CHATS?"Чаты":tab==CONTACTS?"Контакты":tab==JOURNAL?"Звонки":"Настройки");
        if(tab==CHATS || tab==CONTACTS) {
            ImageView create=tool(header,R.drawable.ic_square_pen,"Новый чат",this::create);
            create.setBackground(rounded(accent(),15));create.setColorFilter(Color.WHITE);
            strip=row();
            HorizontalScrollView bar=new HorizontalScrollView(this);
            bar.setHorizontalScrollBarEnabled(false);bar.addView(strip);
            content.addView(bar,spaced(-1,-2,10));
            search=field(content,"Поиск",InputType.TYPE_CLASS_TEXT);
            search.setCompoundDrawablesWithIntrinsicBounds(R.drawable.ic_search,0,0,0);
            search.setCompoundDrawablePadding(dp(9));
            if(tab==CHATS) {
                HorizontalScrollView chips=new HorizontalScrollView(this);
                chips.setHorizontalScrollBarEnabled(false);filters=row();chips.addView(filters);
                content.addView(chips,spaced(-1,-2,10));
                setFilters();
            }
        }
        list=column();content.addView(list);
        if(tab==CHATS) {
            renderStories();renderList();
            watch(search,this::renderList);
        } else if(tab==CONTACTS) {
            renderStories();
            action("contacts",data(),r->{
                if(screen!=CONTACTS)return;
                JSONArray people=r.getJSONArray("contacts");
                watch(search,()->people(people));people(people);
            });
        } else if(tab==JOURNAL) {
            action("journal",data(),r->{
                if(screen!=JOURNAL)return;
                JSONArray calls=r.getJSONArray("list");
                if(calls.length()==0) list.addView(sub("Здесь появится история звонков"));
                for(int i=0;i<calls.length();i++) {
                    JSONObject call=calls.getJSONObject(i);
                    long id=call.optLong("room");
                    String label=call.isNull("answered")?"Без ответа":call.optLong("host")==me?"Исходящий":"Входящий";
                    JSONObject target=findRoom(id);
                    LinearLayout entry=person(target==null?call:target,label+" · "+date(call.optLong("started")),()->thread(id,str(call,"name")));
                    if(target!=null)tool(entry,R.drawable.ic_phone,"Перезвонить",()->dial(target));
                    list.addView(entry);
                }
            });
        } else settings();
        LinearLayout nav=row();inset(nav,4,5);nav.setBackgroundColor(0xcd0c1930);
        nav(nav,CHATS,R.drawable.ic_message_circle,"Чаты");
        nav(nav,CONTACTS,R.drawable.ic_users_round,"Контакты");
        nav(nav,JOURNAL,R.drawable.ic_phone,"Звонки");
        nav(nav,SETTINGS,R.drawable.ic_settings,"Настройки");
        root.addView(nav);
        refresh();
    }
    private void nav(LinearLayout nav,int tab,int drawable,String label) {
        LinearLayout item=column();item.setGravity(Gravity.CENTER);inset(item,0,6);
        boolean active=screen==tab;
        if(active) item.setBackground(rounded(0x66164d51,20));
        int color=active?tint():MUTED;
        item.addView(icon(drawable,color,0),spaced(dp(22),dp(22),4));
        TextView text=title(label,11);text.setTextColor(color);item.addView(text);
        item.setSelected(active);item.setOnClickListener(v->{if(screen!=tab)home(tab);});
        nav.addView(item,flex(dp(58)));
    }
    private void setFilters() {
        filters.removeAllViews();
        String[] names={"Все","Новые","Личные","Группы","Каналы","Архив"};
        for(int i=0;i<names.length;i++) {
            int index=i;
            TextView t=label(names[i],14);inset(t,15,9);t.setGravity(Gravity.CENTER);
            t.setBackground(rounded(filter==i?TEXT:INPUT,20));t.setTextColor(filter==i?PANEL:MUTED);
            LinearLayout.LayoutParams lp=box(-2,dp(38));lp.rightMargin=dp(6);
            t.setOnClickListener(v->{filter=index;setFilters();renderList();});
            filters.addView(t,lp);
        }
    }
    private void renderStories() {
        strip.removeAllViews();
        LinearLayout add=column();add.setGravity(Gravity.CENTER);
        ImageView plus=icon(R.drawable.ic_plus,tint(),14);plus.setBackground(rounded(0xff49405e,28));
        add.addView(plus,spaced(dp(54),dp(54),6));add.addView(label("История",12));
        add.setOnClickListener(v->composeStory(null));strip.addView(add,box(dp(76),-2));
        Set<Long> shown=new HashSet<>();
        for(int i=0;i<stories.length();i++) {
            JSONObject item=stories.optJSONObject(i);
            long owner=item.optLong("owner");
            if(!shown.add(owner)) continue;
            LinearLayout cell=column();cell.setGravity(Gravity.CENTER);
            cell.addView(portrait(item,owner,54),spaced(dp(54),dp(54),6));
            TextView name=title(owner==me?"Моя":str(item,"name"),12);
            name.setMaxWidth(dp(68));cell.addView(name);
            cell.setOnClickListener(v->story(owner));strip.addView(cell,box(dp(76),-2));
        }
    }
    private View portrait(JSONObject p,long owner,int size) {
        boolean has=false,fresh=false;
        if(owner>0) for(int i=0;i<stories.length();i++) {
            JSONObject story=stories.optJSONObject(i);
            if(story.optLong("owner")==owner) {has=true;fresh|=!flag(story,"seen");}
        }
        if(!has) return avatar(p,size);
        FrameLayout ring=new FrameLayout(this);
        GradientDrawable line=rounded(0,size/3);line.setStroke(dp(2),fresh?tint():0xff777487);
        ring.setBackground(line);inset(ring,4,4);
        ring.addView(avatar(p,size-8),new FrameLayout.LayoutParams(-1,-1));
        ring.setOnClickListener(v->story(owner));return ring;
    }
    private boolean matches(JSONObject item) {
        String q=search.getText().toString().trim().toLowerCase(Locale.ROOT);
        return (str(item,"name")+" @"+str(item,"nick")+" "+str(item,"preview")).toLowerCase(Locale.ROOT).contains(q);
    }
    private void people(JSONArray people) {
        list.removeAllViews();
        for(int i=0;i<people.length();i++) {
            JSONObject p=people.optJSONObject(i);
            if(matches(p)) list.addView(person(p,presence(p),()->openDirect(str(p,"nick"))));
        }
        if(list.getChildCount()==0) list.addView(sub(search.length()==0?"Можно добавить контакт из личного чата":"Никого не найдено"));
    }
    private LinearLayout person(JSONObject p,String subtitle,Runnable open) {
        LinearLayout entry=row();inset(entry,5,10);
        long owner=p.has("person")?p.optLong("person"):p.has("kind")?0:p.optLong("id");
        entry.addView(portrait(p,owner,54),box(dp(54),dp(54)));
        LinearLayout details=column();inset(details,12,0);
        details.addView(username(p,17));
        TextView preview=sub(subtitle);
        preview.setSingleLine(true);preview.setEllipsize(TextUtils.TruncateAt.END);
        if(!str(p,"typing").isEmpty()) preview.setTextColor(tint());
        details.addView(preview);entry.addView(details,flex(-2));
        entry.setOnClickListener(v->open.run());entry.setFocusable(true);
        return entry;
    }
    private void renderList() {
        if(screen!=CHATS)return;
        list.removeAllViews();
        strip.setVisibility(search.length()==0?View.VISIBLE:View.GONE);
        for(int i=0;i<rooms.length();i++) {
            JSONObject item=rooms.optJSONObject(i);
            String kind=str(item,"kind");
            int unread=item.optInt("unread");
            if(!matches(item) || flag(item,"archived")!=(filter==5) || filter==1 && unread==0 ||
                    filter==2 && !kind.equals("direct") || filter==3 && !kind.equals("group") ||
                    filter==4 && !kind.equals("channel"))continue;
            long id=item.optLong("id");
            String preview=str(item,"preview");
            if(!preview.isEmpty() && item.optLong("sender")==me) preview="Вы: "+preview;
            if(preview.isEmpty())preview=kind.equals("direct")?presence(item):str(item,"about");
            if(drafts.containsKey(id))preview="Черновик · "+drafts.get(id);
            if(!str(item,"typing").isEmpty()) preview=str(item,"typing")+" печатает…";
            LinearLayout entry=person(item,preview,()->thread(id,str(item,"name")));
            LinearLayout meta=column();meta.setGravity(Gravity.END);
            TextView time=sub(date(item.optLong("created")));time.setTextSize(12);meta.addView(time);
            if(unread>0) {
                TextView count=title(unread>99?"99+":String.valueOf(unread),12);inset(count,8,4);
                count.setBackground(rounded(flag(item,"muted")?INPUT:accent(),14));meta.addView(count);
            } else if(flag(item,"favorite"))meta.addView(icon(R.drawable.ic_bookmark,MUTED,1),box(dp(16),dp(16)));
            entry.addView(meta);list.addView(entry);
        }
        if(list.getChildCount()==0 && profile!=null) {
            TextView empty=sub(search.length()>0?"Ничего не найдено":filter==0?"Пока нет чатов":"Здесь пока пусто");
            empty.setGravity(Gravity.CENTER);inset(empty,10,26);list.addView(empty);
            if(filter==0)button(list,"Начать общение",this::create);
        }
    }
    private void create() {
        String[] options={"Личный чат","Новая группа","Новый канал","Избранное","По приглашению"};
        show(new AlertDialog.Builder(this).setTitle("Начать общение").setItems(options,(d,i)->{
            if(i==3) {action("saved",data(),r->thread(r.getLong("id"),"Избранное"));return;}
            LinearLayout form=column();
            EditText name=field(form,i==0?"@ник":i==4?"Ссылка или код":"Название",InputType.TYPE_CLASS_TEXT);
            AlertDialog dialog=sheet(options[i],form);
            button(form,i==0?"Написать":i==4?"Проверить":"Создать",()->{
                String value=name.getText().toString().trim();
                if(value.isEmpty()) return;
                dialog.dismiss();
                if(i==0) openDirect(value);
                else if(i==4) invite(value.contains("#join=")?value.substring(value.indexOf("#join=")+6):value);
                else action("create",data("kind",i==1?"group":"channel","title",value),r->thread(r.getLong("id"),value));
            });
            show(dialog);
        }).create());
    }
    @Override void openDirect(String nick) {
        action("direct",data("nick",nick),r->thread(r.getLong("id"),nick));
    }
    private void invite(String token) {
        action("previewInvite",data("invite",token),r->{
            String name=r.getString("title");
            if(flag(r,"joined")) {thread(r.getLong("id"),name);return;}
            confirm("Присоединиться к «"+name+"»?",flag(r,"approval")?"Подать заявку":"Присоединиться",
                ()->action("join",data("invite",token),joined->{
                    if(joined.optBoolean("requested"))toast("Заявка отправлена");
                    else thread(joined.getLong("id"),name);
                }));
        });
    }
    private void openLink() {
        Uri uri=getIntent().getData();
        if(uri==null || !"https".equals(uri.getScheme()) || !"ssait.ru".equals(uri.getHost()) ||
                !"/chat/".equals(uri.getPath()) || uri.getFragment()==null) return;
        getIntent().setData(null);
        String value=uri.getFragment();
        if(value.matches("join=[0-9a-f]{20}")) invite(value.substring(5));
        else if(value.matches("room=[0-9]{1,16}")) {
            JSONObject target=findRoom(Long.parseLong(value.substring(5)));
            if(target!=null) thread(target.optLong("id"),str(target,"name"));
        } else if(value.matches("u=[a-zA-Z][a-zA-Z0-9_]{2,23}"))
            confirm("Открыть чат с @"+value.substring(2)+"?","Открыть",()->openDirect(value.substring(2)));
    }
    private void thread(long id,String title) {
        screen=THREAD;room=id;selected=findRoom(id);
        if(selected==null) selected=data("name",title,"id",id);
        replyId=0;draftNonce=null;typingAt=0;
        layout(title);threadHeader();
        quote=label("",14);quote.setTextColor(tint());inset(quote,14,10);quote.setVisibility(View.GONE);
        quote.setMaxLines(2);quote.setEllipsize(TextUtils.TruncateAt.END);
        quote.setOnClickListener(v->clearReply());root.addView(quote);
        composerBar=row();inset(composerBar,3,7);
        tool(composerBar,R.drawable.ic_paperclip,"Прикрепить",this::attachments);
        LinearLayout text=row();text.setBackground(rounded(INPUT,23));
        composer=new EditText(this);composer.setHint("Сообщение");
        composer.setTextSize(16);composer.setTextColor(TEXT);composer.setHintTextColor(MUTED);
        composer.setBackground(null);inset(composer,13,10);composer.setMaxLines(5);
        composer.setInputType(InputType.TYPE_CLASS_TEXT|InputType.TYPE_TEXT_FLAG_MULTI_LINE|InputType.TYPE_TEXT_FLAG_CAP_SENTENCES);
        composer.setImeOptions(android.view.inputmethod.EditorInfo.IME_FLAG_NO_PERSONALIZED_LEARNING);
        composer.setText(drafts.get(id));composer.setSelection(composer.length());
        text.addView(composer,flex(-2));
        tool(text,R.drawable.ic_smile,"Стикеры",this::stickers);
        LinearLayout.LayoutParams center=flex(-2);center.rightMargin=dp(6);
        composerBar.addView(text,center);
        send=tool(composerBar,R.drawable.ic_send,"Отправить",this::sendMessage);
        send.setBackground(rounded(accent(),22));send.setColorFilter(Color.WHITE);
        updateComposer();
        watch(composer,()->{
            updateComposer();
            if(composer.length()>0 && !flag(profile,"ghost") && SystemClock.elapsedRealtime()-typingAt>4000) {
                typingAt=SystemClock.elapsedRealtime();
                action("typing",data("room",id,"value",true),r->{});
            }
        });
        root.addView(composerBar);
        scroll.addOnLayoutChangeListener((v,l,t,r,b,ol,ot,or,ob)->{
            if(b<ob && v.getScrollY()+ob-ot>=content.getHeight()-dp(48)) bottom();
        });
        refresh();
    }
    private void updateComposer() {
        boolean empty=composer.getText().toString().trim().isEmpty();
        send.setImageResource(empty?R.drawable.ic_mic:R.drawable.ic_send);
        send.setContentDescription(empty?"Записать голосовое":"Отправить");
        boolean writable=!flag(selected,"blocked") && (!"channel".equals(str(selected,"kind")) ||
                flag(selected,"owns") || flag(selected,"admin") && (selected.optInt("rights")&16)!=0);
        composerBar.setVisibility(writable?View.VISIBLE:View.GONE);
    }
    private void threadHeader() {
        String kind=str(selected,"kind");
        String state=kind.equals("group") || kind.equals("channel")?"Участников · "+selected.optInt("count"):presence(selected);
        if(!str(selected,"typing").isEmpty())state=str(selected,"typing")+" печатает…";
        String key=display(selected)+str(selected,"avatar")+state+str(selected,"shape")+str(selected,"badge");
        if(key.equals(headerKey))return;
        headerKey=key;
        header.removeAllViews();inset(header,4,6);
        tool(header,R.drawable.ic_arrow_left,"Назад",()->home(CHATS));
        View image=portrait(selected,selected.optLong("person"),43);
        if(!image.hasOnClickListeners())image.setOnClickListener(v->roomInfo());
        header.addView(image,box(dp(43),dp(43)));
        LinearLayout info=column();inset(info,10,0);
        info.addView(username(selected,17));
        if(!state.isEmpty()) {TextView sub=sub(state);sub.setSingleLine(true);sub.setTextSize(12);info.addView(sub);}
        info.setOnClickListener(v->roomInfo());
        header.addView(info,flex(-2));
        if(kind.equals("direct") || kind.equals("group"))tool(header,R.drawable.ic_phone,"Позвонить",()->dial(selected));
        tool(header,R.drawable.ic_ellipsis_vertical,"О чате",this::roomInfo);
    }
    private void roomInfo() {
        JSONObject r=selected;long id=room;
        LinearLayout form=column();AlertDialog dialog=sheet(str(r,"name"),form);
        FrameLayout photo=avatar(r,84);
        LinearLayout.LayoutParams lp=spaced(dp(84),dp(84),12);lp.gravity=Gravity.CENTER;
        if(!str(r,"avatar").isEmpty()) photo.setOnClickListener(v->previewPhoto(data("action","photo","file",str(r,"avatar"))));
        form.addView(photo,lp);
        if("direct".equals(str(r,"kind"))) {
            form.addView(sub("@"+str(r,"nick")+"   "+str(r,"bio")),spaced(-1,-2,14));
            button(form,flag(r,"contact")?"Удалить из контактов":"Добавить в контакты",()->{
                dialog.dismiss();action("contact",data("nick",str(r,"nick"),"value",!flag(r,"contact")),out->refresh());
            });
            button(form,flag(r,"blocked")?"Разблокировать":"Заблокировать",()->{
                dialog.dismiss();confirm("Изменить блокировку контакта?","Подтвердить",()->
                    action("block",data("room",id,"value",!flag(r,"blocked")),out->refresh()));
            });
        }
        if(group()) {
            if(!str(r,"about").isEmpty())form.addView(sub(str(r,"about")),spaced(-1,-2,14));
            if(flag(r,"owns") || flag(r,"admin") && (r.optInt("rights")&1)!=0)
                button(form,"Сменить аватар",()->{dialog.dismiss();pick(GROUP_PHOTO);});
            if(!str(r,"invite").isEmpty()) button(form,"Поделиться приглашением",()->
                startActivity(Intent.createChooser(new Intent(Intent.ACTION_SEND).setType("text/plain")
                    .putExtra(Intent.EXTRA_TEXT,"https://ssait.ru/chat/#join="+str(r,"invite")),"Пригласить")));
            button(form,"Участники · "+r.optInt("count"),()->{dialog.dismiss();members(r);});
            if(flag(r,"owns")) button(form,flag(r,"antispam")?"Выключить антиспам":"Включить антиспам",()->{
                dialog.dismiss();action("antispam",data("room",id,"value",!flag(r,"antispam")),out->refresh());
            });
        }
        button(form,"Фото и файлы",()->{dialog.dismiss();gallery(id);});
        button(form,flag(r,"favorite")?"Открепить чат":"Закрепить чат",()->{
            dialog.dismiss();action("preferences",data("room",id,"key","favorite","value",!flag(r,"favorite")),out->refresh());
        });
        button(form,flag(r,"archived")?"Вернуть из архива":"В архив",()->{
            dialog.dismiss();action("preferences",data("room",id,"key","archived","value",!flag(r,"archived")),out->home(CHATS));
        });
        show(dialog);
    }
    private void gallery(long id) {
        action("mediaList",data("room",id),out->{
            if(id!=room)return;
            LinearLayout form=column();
            JSONArray items=out.getJSONArray("items");
            if(items.length()==0)form.addView(sub("Вложений пока нет"));
            for(int i=0;i<items.length();i++) {
                JSONObject m=items.getJSONObject(i);
                attachment(form,m,dp(232));form.addView(sub(date(m.optLong("created"))),spaced(-1,-2,14));
            }
            show(sheet("Фото и файлы",form));
        });
    }
    private void members(JSONObject r) {
        long id=r.optLong("id");
        action("members",data("room",id),out->{
            if(room!=id)return;
            LinearLayout form=column();AlertDialog dialog=sheet("Участники",form);
            JSONArray people=out.getJSONArray("people");
            for(int i=0;i<people.length();i++) {
                JSONObject p=people.getJSONObject(i);
                String role=flag(p,"owns")?"Владелец":flag(p,"admin")?"Администратор":"@"+str(p,"nick");
                form.addView(person(p,role,()->{
                    if(me==p.optLong("id")) return;
                    dialog.dismiss();
                    if(!flag(r,"owns")) {openDirect(str(p,"nick"));return;}
                    String[] options={"Написать","Права администратора","Удалить из чата"};
                    show(new AlertDialog.Builder(this).setTitle(display(p)).setItems(options,(d,index)->{
                        if(index==0) openDirect(str(p,"nick"));
                        if(index==1) rights(r,p);
                        if(index==2) confirm("Удалить участника из чата?","Удалить",()->action("moderate",
                            data("room",id,"person",p.optLong("id"),"mode","kick"),result->refresh()));
                    }).create());
                }));
            }
            show(dialog);
        });
    }
    private void rights(JSONObject r,JSONObject p) {
        String[] permissions={"Оформление","Участники","Удаление сообщений","Закрепление","Публикации"};
        boolean[] chosen=new boolean[permissions.length];
        for(int i=0;i<chosen.length;i++) chosen[i]=flag(p,"admin") && (p.optInt("rights") & (1<<i))!=0;
        show(new AlertDialog.Builder(this).setTitle("Права · "+str(p,"name"))
            .setMultiChoiceItems(permissions,chosen,(d,i,on)->chosen[i]=on)
            .setNegativeButton("Отмена",null).setPositiveButton("Сохранить",(d,w)->{
                int rights=0;
                for(int i=0;i<chosen.length;i++)if(chosen[i])rights|=1<<i;
                action("moderate",data("room",r.optLong("id"),"person",p.optLong("id"),"mode","admin",
                    "value",rights!=0,"rights",rights),out->members(r));
            }).create());
    }
    private boolean group() { return "group".equals(str(selected,"kind")) || "channel".equals(str(selected,"kind")); }
    private void sendMessage() {
        String text=composer.getText().toString();
        if(text.trim().isEmpty()) {record();return;}
        if(!text.equals(attemptText) || draftNonce==null || attemptReply!=replyId) {
            attemptText=text;draftNonce=UUID.randomUUID().toString();attemptReply=replyId;
        }
        EditText input=composer;ImageView submit=send;
        long reply=replyId,destination=room;
        submit.setEnabled(false);
        request("send",data("room",destination,"text",text,"nonce",draftNonce,"reply",reply==0?null:reply),r->{
            if(text.equals(drafts.get(destination)))drafts.remove(destination);
            if(composer==input) {
                if(input.getText().toString().equals(text))input.setText("");
                if(replyId==reply)clearReply();
                draftNonce=null;bottom();
            }
            refresh();
        },()->submit.setEnabled(true));
    }
    @Override void sendSticker(int number) {
        long id=room;
        action("send",data("room",room,"sticker",number,"nonce",UUID.randomUUID().toString(),
            "reply",replyId==0?null:replyId),r->{
            if(id==room)clearReply();
            if(r.optBoolean("silenced")) toast("Антиспам · отправка приостановлена на 2 минуты");
            refresh();
        });
    }
    @Override void clearReply() {
        replyId=0;if(quote!=null)quote.setVisibility(View.GONE);
    }
    private void bottom() {
        ScrollView target=scroll;
        target.post(()->{if(target==scroll)target.fullScroll(View.FOCUS_DOWN);});
    }
    private void toMessage(long id) {
        View row=rows.get(id);
        if(row==null){toast("Загрузите более ранние сообщения");return;}
        scroll.smoothScrollTo(0,Math.max(0,row.getTop()-dp(48)));
        row.setAlpha(.4f);row.animate().alpha(1).setDuration(450).start();
    }
    private void removeMessage(String action,long id,long destination) {
        LinearLayout target=root;
        View row=rows.get(id);
        View bubble=row instanceof ViewGroup ? ((ViewGroup)row).getChildAt(((ViewGroup)row).getChildCount()-1) : null;
        FestiveDecor.Removal snapshot=bubble==null?null:new FestiveDecor.Removal(bubble,target);
        action(action,data("room",destination,"id",id),result->{
            if(room==destination && root==target) {
                if(snapshot!=null)snapshot.animate();
                JSONArray remaining=new JSONArray();
                for(int i=0;i<messages.length();i++) {
                    JSONObject message=messages.optJSONObject(i);
                    if(message.optLong("id")!=id)remaining.put(message);
                }
                messages=remaining;signature="";drawThread(false);
            }
            refresh();
        });
    }
    private void options(JSONObject m) {
        long id=m.optLong("id"),destination=room;
        LinearLayout form=column();
        AlertDialog dialog=sheet(str(m,"name"),form);
        LinearLayout reactions=row();
        for(String emoji:new String[]{"❤️","👍","🔥","😂","👏","😢"}) {
            TextView t=label(emoji,22);t.setGravity(Gravity.CENTER);
            t.setOnClickListener(v->{dialog.dismiss();action("react",data("room",destination,"id",id,"value",emoji),r->refresh());});
            reactions.addView(t,flex(dp(48)));
        }
        form.addView(reactions,spaced(-1,-2,12));
        if(composerBar.getVisibility()==View.VISIBLE)button(form,"Ответить",()->{
            dialog.dismiss();replyId=id;
            String body=str(m,"body");
            quote.setText("×   "+str(m,"name")+"  ·  "+(body.isEmpty()?m.isNull("sticker")?"Вложение":"Стикер":body));
            quote.setVisibility(View.VISIBLE);composer.requestFocus();
            getSystemService(android.view.inputmethod.InputMethodManager.class).showSoftInput(composer,0);
        });
        if(!str(m,"body").isEmpty()) button(form,"Скопировать",()->{
            getSystemService(ClipboardManager.class).setPrimaryClip(ClipData.newPlainText("ssait",str(m,"body")));dialog.dismiss();
        });
        if(m.optLong("sender")==me && m.isNull("poll") && m.isNull("sticker") && m.isNull("forwarded"))
            button(form,"Изменить",()->{
                dialog.dismiss();LinearLayout edit=column();
                EditText value=field(edit,"Сообщение",InputType.TYPE_CLASS_TEXT|InputType.TYPE_TEXT_FLAG_MULTI_LINE);
                value.setText(str(m,"body"));AlertDialog panel=sheet("Изменить сообщение",edit);
                button(edit,"Сохранить",()->action("edit",data("room",destination,"id",id,"text",value.getText().toString()),r->{panel.dismiss();refresh();}));
                show(panel);
            });
        if(!group() || flag(selected,"owns") || flag(selected,"admin") && (selected.optInt("rights")&8)!=0) {
            boolean pinned=selected.optLong("pin")==id;
            button(form,pinned?"Открепить":"Закрепить",()->{dialog.dismiss();action("pin",data("room",destination,"id",pinned?null:id),r->refresh());});
        }
        button(form,"Скрыть у меня",()->{dialog.dismiss();confirm("Скрыть это сообщение?","Скрыть",()->
            removeMessage("hide",id,destination));});
        if(m.optLong("sender")==me || flag(selected,"owns") && group() || flag(selected,"admin") && (selected.optInt("rights")&4)!=0)
            button(form,"Удалить у всех",()->{dialog.dismiss();confirm("Удалить сообщение у всех?","Удалить",()->
                removeMessage("delete",id,destination));}).setTextColor(0xffffb1ae);
        show(dialog);
    }
    private void comments(long post) {
        long destination=room;
        action("channelComments",data("room",destination,"post",post),out->{
            if(room!=destination)return;
            LinearLayout form=column();AlertDialog dialog=sheet("Комментарии",form);
            JSONArray items=out.getJSONArray("comments");
            for(int i=items.length()-1;i>=0;i--) {
                JSONObject comment=items.getJSONObject(i);
                LinearLayout entry=row();
                entry.addView(avatar(comment,32),box(dp(32),dp(32)));
                LinearLayout details=column();inset(details,9,7);
                details.addView(username(comment,14));details.addView(label(str(comment,"body"),15));
                entry.addView(details,flex(-2));form.addView(entry);
            }
            EditText input=field(form,"Комментарий",InputType.TYPE_CLASS_TEXT);
            Button send=button(form,"Отправить",()->{});
            send.setOnClickListener(v->{
                if(input.length()==0) return;
                send.setEnabled(false);
                request("commentAdd",data("room",destination,"post",post,"body",input.getText().toString()),
                    r->{if(dialog.isShowing()){dialog.dismiss();comments(post);}refresh();},()->send.setEnabled(true));
            });
            show(dialog);
        });
    }
    private void poll(LinearLayout bubble,JSONObject m,int width) {
        JSONArray choices=m.optJSONArray("poll"),votes=m.optJSONArray("votes");
        if(choices==null || votes==null)return;
        for(int i=0;i<choices.length();i++) {
            int index=i;
            int count=0;boolean chosen=false;
            for(int j=0;j<votes.length();j++) {
                JSONObject v=votes.optJSONObject(j);
                if(v.optInt("choice")==i) { count=v.optInt("n");chosen=flag(v,"mine"); }
            }
            Button opt=button(bubble,(chosen?"✓  ":"")+choices.optString(i)+" · "+count,
                ()->action("vote",data("room",room,"id",m.optLong("id"),"choice",index),r->refresh()));
            opt.setLayoutParams(spaced(width,-2,4));opt.setEnabled(!flag(m,"closed"));
        }
    }
    private View messageRow(JSONObject m) {
        int max=Math.min(dp(440),(int)(getResources().getDisplayMetrics().widthPixels*.68));
        boolean mine=m.optLong("sender")==me;
        boolean author=group() && !mine;
        long id=m.optLong("id");
        LinearLayout row=row();row.setGravity(Gravity.BOTTOM|(mine?Gravity.END:Gravity.START));
        if(author) {
            View photo=portrait(m,m.optLong("sender"),34);
            if(!photo.hasOnClickListeners() && !m.isNull("avatar"))photo.setOnClickListener(v->previewPhoto(data("action","photo","file",str(m,"avatar"))));
            LinearLayout.LayoutParams lp=box(dp(34),dp(34));lp.rightMargin=dp(6);
            row.addView(photo,lp);
        }
        LinearLayout bubble=column();
        boolean sticker=!m.isNull("sticker");
        inset(bubble,sticker?4:12,sticker?3:8);
        if(!sticker)bubble.setBackground(rounded(mine?bubble():PANEL,21));
        if(author) {
            TextView name=username(m,14);name.setMaxWidth(max);
            if(!flag(m,"rewardGreen"))name.setTextColor(tint());
            bubble.addView(name,spaced(-2,-2,4));
        }
        if(!str(m,"forwarded").isEmpty())bubble.addView(sub("От "+str(m,"forwarded")));
        if(!m.isNull("reply")) {
            TextView reply=label(m.isNull("quote")?"Сообщение удалено":str(m,"quoteName")+"\n"+str(m,"quote"),14);
            reply.setTextColor(tint());reply.setBackground(rounded(0x36ffffff,10));inset(reply,9,6);
            reply.setMaxWidth(max);reply.setMaxLines(3);reply.setEllipsize(TextUtils.TruncateAt.END);
            reply.setOnClickListener(v->toMessage(m.optLong("reply")));bubble.addView(reply,spaced(-2,-2,6));
        }
        attachment(bubble,m,max);
        String body=str(m,"body");
        if(!body.isEmpty()) {
            TextView message=label(body,17);message.setMaxWidth(max);
            message.setOnLongClickListener(v->{options(m);return true;});
            bubble.addView(message);
        }
        poll(bubble,m,max);
        if("channel".equals(str(selected,"kind"))) {
            TextView comments=sub("Комментарии · "+m.optInt("comments"));
            comments.setTextColor(tint());inset(comments,4,9);
            comments.setOnClickListener(v->comments(id));bubble.addView(comments);
        }
        JSONArray reacts=m.optJSONArray("reacts");
        if(reacts!=null && reacts.length()>0) {
            LinearLayout line=row();
            for(int i=0;i<reacts.length();i++) {
                JSONObject react=reacts.optJSONObject(i);
                String emoji=str(react,"value");
                boolean active=flag(react,"mine");
                TextView pill=label(emoji+" "+react.optInt("n"),13);
                pill.setBackground(rounded(active?accent():INPUT,12));inset(pill,7,5);
                pill.setOnClickListener(v->action("react",data("room",room,"id",id,"value",active?"":emoji),r->refresh()));
                line.addView(pill);
            }
            HorizontalScrollView bar=new HorizontalScrollView(this);bar.addView(line);bar.setHorizontalScrollBarEnabled(false);
            bubble.addView(bar,box(reacts.length()*dp(52)>max?max:-2,-2));
        }
        String time=(m.isNull("edited")?"":"изм. ")+clock(m.optLong("created"));
        if(mine && "direct".equals(str(selected,"kind")))time+=selected.optLong("peerSeen")>=id?"  ✓✓":"  ✓";
        TextView meta=sub(time+"   ···");meta.setTextSize(12);meta.setTextColor(mine?0xffded0ff:MUTED);
        meta.setGravity(Gravity.END);meta.setOnClickListener(v->options(m));bubble.addView(meta,box(-1,-2));
        bubble.setOnLongClickListener(v->{options(m);return true;});
        row.addView(bubble,box(-2,-2));rows.put(id,row);
        return row;
    }
    private boolean hasOlder;
    private long firstRecent;
    private void drawThread(boolean prepend) {
        int oldHeight=content.getHeight(),oldScroll=scroll.getScrollY();
        boolean follow=!prepend && (rows.isEmpty() || oldHeight-oldScroll-scroll.getHeight()<dp(80));
        content.removeAllViews();rows.clear();
        if(hasOlder && messages.length()>0) {
            long id=room,first=messages.optJSONObject(0).optLong("id");
            Button more=button(content,"Ранние сообщения",()->{});
            more.setOnClickListener(v->{
                more.setEnabled(false);
                request("history",data("room",id,"before",first),r->{
                    if(id!=room || !more.isAttachedToWindow())return;
                    JSONArray history=r.getJSONArray("chat");
                    hasOlder=history.length()==50;
                    for(int i=0;i<messages.length();i++)history.put(messages.opt(i));
                    messages=history;drawThread(true);
                },()->more.setEnabled(true));
            });
        }
        String lastDay="";
        for(int i=0;i<messages.length();i++) {
            JSONObject item=messages.optJSONObject(i);
            long created=item.optLong("created");
            if(item.optLong("expires")>0 && item.optLong("expires")<=System.currentTimeMillis())continue;
            String day=android.text.format.DateUtils.isToday(created)?"Сегодня":date(created);
            if(!lastDay.equals(day)) {
                TextView date=label(day,12);date.setTextColor(MUTED);date.setBackground(rounded(0xaa21232b,15));inset(date,12,5);
                LinearLayout.LayoutParams gap=spaced(-2,-2,9);gap.gravity=Gravity.CENTER;gap.topMargin=dp(5);
                content.addView(date,gap);lastDay=day;
            }
            content.addView(messageRow(item),spaced(-1,-2,6));
        }
        if(messages.length()==0) {
            TextView empty=sub("Сообщений пока нет");empty.setGravity(Gravity.CENTER);content.addView(empty);
        }
        if(follow)bottom();
        else if(prepend) {
            ScrollView target=scroll;
            target.post(()->{if(target==scroll)scroll.scrollTo(0,oldScroll+content.getHeight()-oldHeight);});
        }
    }
    @Override void redraw() { signature="";headerKey="";refresh(); }
    @Override void refresh() {
        if(screen==AUTH)return;
        if(syncing) {refreshAgain=true;return;}
        syncing=true;
        long id=room;
        LinearLayout target=content;
        JSONObject fields=id==0?data("online",started):data("room",id,"online",started,"seen",started);
        request("sync",fields,r->{
            if(room!=id || content!=target) {refresh();return;}
            message("");
            profile=r.getJSONObject("user");me=profile.getLong("id");
            rooms=r.getJSONArray("rooms");stories=r.getJSONArray("stories");
            if(started) {
                MessageJob.baseline(prefs,me,rooms);
                MessageJob.schedule(this);
                if(Build.VERSION.SDK_INT>=33 && !prefs.getBoolean("askedMessageNotifications",false) &&
                    checkSelfPermission(android.Manifest.permission.POST_NOTIFICATIONS)!=android.content.pm.PackageManager.PERMISSION_GRANTED) {
                    prefs.edit().putBoolean("askedMessageNotifications",true).apply();
                    requestPermissions(new String[]{android.Manifest.permission.POST_NOTIFICATIONS},104);
                }
            }
            incoming(r.getJSONArray("active"));
            protect(privateMode());
            if(!prefs.getBoolean(accountKey("migrated"),false)) {
                if(prefs.contains(accountKey("phone"))) SessionStore.get(prefs,accountKey("phone"));
                prefs.edit().putBoolean(accountKey("migrated"),true).apply();
            }
            if(screen==CHATS) {
                String next=rooms.toString()+stories;
                if(!signature.equals(next)) {signature=next;renderStories();renderList();}
                if(getIntent().getData()!=null)openLink();
                else if(!prefs.getBoolean(accountKey("setup"),false)) setupProfile();
            } else if(screen==SETTINGS) {
                String next=profile.toString();
                if(!signature.equals(next)) { signature=next;content.removeAllViews();settings(); }
            } else if(screen==CONTACTS) {
                if(!signature.equals(stories.toString())) { signature=stories.toString();renderStories(); }
            } else if(screen==THREAD) {
                JSONObject roomData=findRoom(id);
                if(roomData!=null)selected=roomData;
                threadHeader();updateComposer();
                JSONObject pin=r.optJSONObject("pin");
                pinned.setVisibility(pin==null?View.GONE:View.VISIBLE);
                if(pin!=null) {
                    pinned.setText("Закреплено   ·   "+str(pin,"preview"));
                    pinned.setOnClickListener(v->toMessage(pin.optLong("id")));
                }
                JSONArray recent=r.getJSONArray("chat");
                String next=recent.toString()+"#"+selected.optLong("peerSeen");
                if(signature.equals(next))return;
                signature=next;
                if(messages.length()>50 && recent.length()==50 && recent.optJSONObject(0).optLong("id")>=firstRecent) {
                    long newStart=recent.optJSONObject(0).optLong("id");
                    JSONArray all=new JSONArray();
                    for(int i=0;i<messages.length();i++) {
                        JSONObject item=messages.optJSONObject(i);
                        if(item.optLong("id")<newStart)all.put(item);
                    }
                    for(int i=0;i<recent.length();i++)all.put(recent.opt(i));
                    messages=all;
                } else { messages=recent;hasOlder=recent.length()==50; }
                firstRecent=recent.length()==0?0:recent.optJSONObject(0).optLong("id");
                drawThread(false);
            }
        },()->{
            syncing=false;
            if(refreshAgain) { refreshAgain=false;timer.post(this::refresh); }
        });
    }
}
