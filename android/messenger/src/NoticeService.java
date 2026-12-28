package ru.ssait.messenger;

import android.app.*;
import android.content.*;
import android.os.IBinder;

// User-started, visible delivery for installations without a cloud push provider.
// Stop is always available on the status notification and in chat settings.
public final class NoticeService extends Service {
    static volatile boolean visible;
    private volatile Thread task;
    @Override public IBinder onBind(Intent intent){return null;}
    @Override public int onStartCommand(Intent intent,int flags,int id){
        SharedPreferences prefs=getSharedPreferences("account",MODE_PRIVATE);
        if(intent!=null && "stop".equals(intent.getAction()))prefs.edit().putBoolean("fastNotices",false).apply();
        NotificationManager manager=getSystemService(NotificationManager.class);
        if(!prefs.getBoolean("fastNotices",false) || !manager.areNotificationsEnabled() || SessionStore.read(prefs).isEmpty()){
            stopSelf();return START_NOT_STICKY;
        }
        manager.createNotificationChannel(new NotificationChannel("delivery","Фоновая доставка",NotificationManager.IMPORTANCE_LOW));
        PendingIntent stop=PendingIntent.getService(this,0,new Intent(this,NoticeService.class).setAction("stop"),PendingIntent.FLAG_IMMUTABLE);
        PendingIntent open=PendingIntent.getActivity(this,0,new Intent(this,WebMessengerActivity.class),PendingIntent.FLAG_IMMUTABLE);
        startForeground(174,new Notification.Builder(this,"delivery").setSmallIcon(R.drawable.ic_message_circle)
            .setContentTitle("SSAIT").setContentText("Фоновая доставка сообщений и звонков")
            .setContentIntent(open).setOngoing(true).setOnlyAlertOnce(true)
            .addAction(new Notification.Action.Builder((android.graphics.drawable.Icon)null,"Остановить",stop).build()).build());
        if(task==null){
            task=new Thread(()->{
                ChatApi api=new ChatApi();
                long wait=8000;
                while(current()){
                    if(!visible){
                        if(!manager.areNotificationsEnabled() || SessionStore.read(prefs).isEmpty())break;
                        try{
                            MessageJob.check(this,api,()->current()&&!visible);
                            wait=8000;
                        }catch(ChatApi.Error failure){
                            if(failure.status==401)break;
                            wait=Math.min(wait*2,120000);
                        }catch(Exception unavailable){wait=Math.min(wait*2,120000);}
                    }
                    try{Thread.sleep(visible?2500:wait);}catch(InterruptedException stopped){break;}
                }
                if(current())stopSelf();
            },"ssait-notices");
            task.start();
        }
        return START_NOT_STICKY;
    }
    private boolean current(){return task==Thread.currentThread()&&!Thread.currentThread().isInterrupted();}
    @Override public void onDestroy(){
        Thread worker=task;task=null;
        if(worker!=null)worker.interrupt();
        stopForeground(STOP_FOREGROUND_REMOVE);
        super.onDestroy();
    }
}
