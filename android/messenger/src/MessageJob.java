package ru.ssait.messenger;

import android.app.*;
import android.app.job.*;
import android.content.*;
import android.net.Uri;
import org.json.*;

public final class MessageJob extends JobService {
    private static final String CHANNEL="messages";
    private static final int JOB=4203;
    private volatile Thread task;

    static void schedule(Context context) {
        JobScheduler scheduler=context.getSystemService(JobScheduler.class);
        JobInfo prior=scheduler.getPendingJob(JOB);
        if(prior==null || !prior.isPersisted())
            scheduler.schedule(new JobInfo.Builder(JOB,new ComponentName(context,MessageJob.class))
                .setRequiredNetworkType(JobInfo.NETWORK_TYPE_ANY).setPeriodic(15*60*1000L).setPersisted(true).build());
    }
    static void onSignOut(Context context) {
        NotificationManager manager=context.getSystemService(NotificationManager.class);
        for (android.service.notification.StatusBarNotification n:manager.getActiveNotifications()) {
            if (n.getTag()!=null && (n.getTag().startsWith("chat.") || n.getTag().startsWith("ring.")))
                manager.cancel(n.getTag(),n.getId());
        }
    }

    // Only the trusted activity's WebView can supply this snapshot. No Java
    // object is exposed to web content, and no notification for a call is touched.
    static synchronized void reconcile(Context context,SharedPreferences prefs,JSONObject snapshot,boolean visible) {
        if(snapshot==null)return;
        long me=snapshot.optLong("recipient");
        JSONArray rows=snapshot.optJSONArray("rooms");
        if(me<=0 || rows==null)return;
        NotificationManager manager=context.getSystemService(NotificationManager.class);

        SharedPreferences.Editor changes=prefs.edit();
        java.util.Map<String,JSONArray> cursors=new java.util.HashMap<>();
        for(int i=0;i<rows.length();i++){
            JSONArray row=rows.optJSONArray(i);
            if(row==null || row.length()<4 || row.optLong(0)<=0)continue;
            String tag="chat."+me+"."+row.optLong(0);
            cursors.put(tag,row);
            if(visible && row.optLong(3)>prefs.getLong("after."+tag,0))changes.putLong("after."+tag,row.optLong(3));
            long seen=row.optLong(1);
            if(seen>prefs.getLong("read."+tag,0))changes.putLong("read."+tag,seen);
        }

        changes.apply();
        for(android.service.notification.StatusBarNotification n:manager.getActiveNotifications()){
            JSONArray row=cursors.get(n.getTag());
            if(row==null || n.getId()!=1)continue;
            long id=n.getNotification().extras.getLong("ssait.message",0);
            if(id>0 ? id<=row.optLong(1) : row.optBoolean(2))manager.cancel(n.getTag(),1);
        }
    }
    static synchronized void baseline(SharedPreferences prefs,long me,JSONArray rooms) {

        SharedPreferences.Editor edit=prefs.edit();
        for(int i=0;i<rooms.length();i++){
            JSONObject room=rooms.optJSONObject(i);
            String key="after.chat."+me+"."+room.optLong("id");
            if(room.optLong("lastId")>prefs.getLong(key,0))edit.putLong(key,room.optLong("lastId"));
        }
        edit.apply();
    }
    @Override public boolean onStartJob(JobParameters params) {
        Thread worker=new Thread(()->{
            boolean retry=false;
            try { check(this,new ChatApi(),()->task==Thread.currentThread()); } catch(Exception failure) { retry=true; }
            if(task==Thread.currentThread())jobFinished(params,retry);
        });
        task=worker;worker.start();return true;
    }
    @Override public boolean onStopJob(JobParameters params) {
        Thread worker=task;task=null;if(worker!=null)worker.interrupt();return true;
    }
    interface Current { boolean valid(); }
    static void check(Context context,ChatApi api,Current current) throws Exception {
        SharedPreferences prefs=context.getSharedPreferences("account",MODE_PRIVATE);
        String session=SessionStore.read(prefs);
        NotificationManager manager=context.getSystemService(NotificationManager.class);
        if(session.isEmpty() || !manager.areNotificationsEnabled())return;
        JSONObject out=api.request("notificationFeed",new JSONObject(),session);
        if(!session.equals(SessionStore.read(prefs)) || !current.valid())return;
        JSONObject user=out.optJSONObject("user");
        if(user==null)return;
        long me=user.getLong("id");
        JSONArray rooms=out.getJSONArray("rooms");
        JSONArray rows=new JSONArray();
        for(int i=0;i<rooms.length();i++){
            JSONObject r=rooms.getJSONObject(i);
            rows.put(new JSONArray().put(r.getLong("id")).put(Math.max(r.optLong("seen"),r.optLong("cleared")))
                .put(r.optInt("unread")==0).put(r.optLong("lastId")));
        }
        reconcile(context,prefs,new JSONObject().put("recipient",me).put("rooms",rows),false);
        manager.createNotificationChannel(new NotificationChannel(CHANNEL,"Сообщения",NotificationManager.IMPORTANCE_DEFAULT));
        for(int i=0;i<rooms.length();i++){
            JSONObject r=rooms.getJSONObject(i);
            if(r.optInt("unread")==0)continue;
            long room=r.getLong("id");
            String tag="chat."+me+"."+room;
            String sender=r.isNull("senderName")?"SSAIT":r.optString("senderName");
            boolean group="group".equals(r.optString("kind"))||"channel".equals(r.optString("kind"));
            String label=group?"Сообщение в «"+r.optString("name")+"»":"Новое сообщение";
            long id=r.optLong("lastId");
            android.os.Bundle extras=new android.os.Bundle();
            extras.putLong("ssait.message",id);
            synchronized(MessageJob.class) {
                if(!session.equals(SessionStore.read(prefs)) || !current.valid())return;
                if(id<=prefs.getLong("read."+tag,0) || id<=prefs.getLong("after."+tag,prefs.getLong("noticeAfter."+me,0)))continue;
                manager.notify(tag,1,new Notification.Builder(context,CHANNEL)
                    .setSmallIcon(R.drawable.ic_message_circle).setContentTitle(sender)
                    .setCategory(Notification.CATEGORY_MESSAGE).setColor(0xff56bfff)
                    .setVisibility(Notification.VISIBILITY_PRIVATE).setExtras(extras)
                    .setContentText(label).setContentIntent(tap(context,room)).setAutoCancel(true).build());
            }
        }
        if(!current.valid() || !session.equals(SessionStore.read(prefs)))return;
        if(current.valid() && session.equals(SessionStore.read(prefs)))baseline(prefs,me,rooms);
        JSONArray calls=out.optJSONArray("calls");
        if(calls==null)return;
        String prefix="ring."+me+".";
        java.util.Set<String> ringing=new java.util.HashSet<>();
        for(int i=0;i<calls.length();i++){
            JSONObject call=calls.getJSONObject(i);
            String tag=prefix+call.getString("id");
            ringing.add(tag);
            synchronized(MessageJob.class){
                if(!current.valid() || !session.equals(SessionStore.read(prefs)))return;
                if(prefs.getLong("lastRinging."+me,0)>=call.getLong("started"))continue;
                manager.createNotificationChannel(new NotificationChannel("ringing","Входящие звонки",NotificationManager.IMPORTANCE_HIGH));
                manager.notify(tag,2,new Notification.Builder(context,"ringing")
                    .setSmallIcon(R.drawable.ic_message_circle).setContentTitle(call.optString("name","SSAIT"))
                    .setVisibility(Notification.VISIBILITY_PRIVATE).setCategory(Notification.CATEGORY_CALL)
                    .setContentText("Входящий звонок").setContentIntent(tap(context,call.getLong("room")))
                    .setTimeoutAfter(Math.max(1000,45000-(out.getLong("now")-call.getLong("started")))).setAutoCancel(true).build());
                prefs.edit().putLong("lastRinging."+me,call.getLong("started")).apply();
            }
        }
        for(android.service.notification.StatusBarNotification n:manager.getActiveNotifications())
            if(n.getId()==2 && n.getTag()!=null && n.getTag().startsWith(prefix) && !ringing.contains(n.getTag()))manager.cancel(n.getTag(),2);
    }
    private static PendingIntent tap(Context context,long room){
        Intent open=new Intent(context,WebMessengerActivity.class).setAction(Intent.ACTION_VIEW)
            .setData(Uri.parse("https://ssait.ru/chat/#room="+room));
        return PendingIntent.getActivity(context,0,open,PendingIntent.FLAG_IMMUTABLE|PendingIntent.FLAG_UPDATE_CURRENT);
    }
}
