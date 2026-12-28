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
        if(scheduler.getPendingJob(JOB)==null)
            scheduler.schedule(new JobInfo.Builder(JOB,new ComponentName(context,MessageJob.class))
                .setRequiredNetworkType(JobInfo.NETWORK_TYPE_ANY).setPeriodic(15*60*1000L).build());
    }
    static void onSignOut(Context context) {
        NotificationManager manager=context.getSystemService(NotificationManager.class);
        for (android.service.notification.StatusBarNotification n:manager.getActiveNotifications()) {
            if (n.getTag()!=null && n.getTag().startsWith("chat.") && n.getId()==1)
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
        long latest=prefs.getLong("noticeAfter."+me,0);
        SharedPreferences.Editor changes=prefs.edit();
        java.util.Map<String,JSONArray> cursors=new java.util.HashMap<>();
        for(int i=0;i<rows.length();i++){
            JSONArray row=rows.optJSONArray(i);
            if(row==null || row.length()<4 || row.optLong(0)<=0)continue;
            String tag="chat."+me+"."+row.optLong(0);
            cursors.put(tag,row);
            if(visible)latest=Math.max(latest,row.optLong(3));
            long seen=row.optLong(1);
            if(seen>prefs.getLong("read."+tag,0))changes.putLong("read."+tag,seen);
        }
        if(visible)changes.putLong("noticeAfter."+me,latest);
        changes.apply();
        for(android.service.notification.StatusBarNotification n:manager.getActiveNotifications()){
            JSONArray row=cursors.get(n.getTag());
            if(row==null || n.getId()!=1)continue;
            long id=n.getNotification().extras.getLong("ssait.message",0);
            if(id>0 ? id<=row.optLong(1) : row.optBoolean(2))manager.cancel(n.getTag(),1);
        }
    }
    static synchronized void baseline(SharedPreferences prefs,long me,JSONArray rooms) {
        long latest=prefs.getLong("noticeAfter."+me,0);
        for(int i=0;i<rooms.length();i++) latest=Math.max(latest,rooms.optJSONObject(i).optLong("lastId"));
        prefs.edit().putLong("noticeAfter."+me,latest).apply();
    }
    @Override public boolean onStartJob(JobParameters params) {
        Thread worker=new Thread(()->{
            boolean retry=false;
            try { check(); } catch(Exception failure) { retry=true; }
            if(task==Thread.currentThread())jobFinished(params,retry);
        });
        task=worker;worker.start();return true;
    }
    @Override public boolean onStopJob(JobParameters params) {
        Thread worker=task;task=null;if(worker!=null)worker.interrupt();return true;
    }
    private void check() throws Exception {
        SharedPreferences prefs=getSharedPreferences("account",MODE_PRIVATE);
        String session=SessionStore.read(prefs);
        NotificationManager manager=getSystemService(NotificationManager.class);
        if(session.isEmpty() || !manager.areNotificationsEnabled())return;
        JSONObject out=new ChatApi().request("sync",new JSONObject().put("online",false),session);
        if(!session.equals(SessionStore.read(prefs)) || task!=Thread.currentThread())return;
        JSONObject user=out.optJSONObject("user");
        if(user==null)return;
        long me=user.getLong("id"), after=prefs.getLong("noticeAfter."+me,Long.MAX_VALUE);
        JSONArray rooms=out.getJSONArray("rooms");
        JSONArray rows=new JSONArray();
        for(int i=0;i<rooms.length();i++){
            JSONObject r=rooms.getJSONObject(i);
            rows.put(new JSONArray().put(r.getLong("id")).put(Math.max(r.optLong("seen"),r.optLong("cleared")))
                .put(r.optInt("unread")==0).put(r.optLong("lastId")));
        }
        reconcile(this,prefs,new JSONObject().put("recipient",me).put("rooms",rows),false);
        manager.createNotificationChannel(new NotificationChannel(CHANNEL,"Сообщения",NotificationManager.IMPORTANCE_DEFAULT));
        for(int i=0;i<rooms.length();i++){
            JSONObject r=rooms.getJSONObject(i);
            String mode=r.optString("notifyMode");
            if(r.optLong("lastId")<=after || r.optLong("sender")==me || r.optInt("unread")==0 ||
                ChatScreen.flag(r,"muted") || ChatScreen.flag(r,"archived") || mode.equals("none") ||
                r.optLong("notifyUntil")>System.currentTimeMillis())continue;
            if(mode.equals("mentions") && !ChatScreen.flag(r,"replyToMe") &&
                !r.optString("preview").toLowerCase(java.util.Locale.ROOT).contains("@"+user.optString("nick")))continue;
            long room=r.getLong("id");
            Intent open=new Intent(this,WebMessengerActivity.class).setAction(Intent.ACTION_VIEW)
                .setData(Uri.parse("https://ssait.ru/chat/#room="+room));
            PendingIntent tap=PendingIntent.getActivity(this,0,open,PendingIntent.FLAG_IMMUTABLE|PendingIntent.FLAG_UPDATE_CURRENT);
            String tag="chat."+me+"."+room;
            String sender=r.isNull("senderName")?r.optString("name","ssait"):r.optString("senderName");
            boolean group="group".equals(r.optString("kind"))||"channel".equals(r.optString("kind"));
            String label=group?"Сообщение в «"+r.optString("name")+"»":"Новое сообщение";
            long id=r.optLong("lastId");
            android.os.Bundle extras=new android.os.Bundle();
            extras.putLong("ssait.message",id);
            synchronized(MessageJob.class) {
                if(!session.equals(SessionStore.read(prefs)) || task!=Thread.currentThread())return;
                if(id<=prefs.getLong("read."+tag,0) || id<=prefs.getLong("noticeAfter."+me,0))continue;
                manager.notify(tag,1,new Notification.Builder(this,CHANNEL)
                    .setSmallIcon(R.drawable.ic_message_circle).setContentTitle(sender)
                    .setCategory(Notification.CATEGORY_MESSAGE).setColor(0xff8664eb)
                    .setVisibility(Notification.VISIBILITY_PRIVATE).setExtras(extras)
                    .setContentText(label).setContentIntent(tap).setAutoCancel(true).build());
            }
        }
        baseline(prefs,me,rooms);
    }
}
