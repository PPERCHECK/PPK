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
    static void baseline(SharedPreferences prefs,long me,JSONArray rooms) {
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
            manager.notify("chat."+me+"."+room,1,new Notification.Builder(this,CHANNEL)
                .setSmallIcon(R.drawable.app_icon).setContentTitle(r.optString("senderName",r.optString("name")))
                .setContentText("Новое сообщение").setContentIntent(tap).setAutoCancel(true).build());
        }
        baseline(prefs,me,rooms);
    }
}
