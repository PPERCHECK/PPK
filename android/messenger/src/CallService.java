package ru.ssait.messenger;

import android.app.*;
import android.content.*;
import android.content.pm.ServiceInfo;
import android.os.*;
import java.lang.ref.WeakReference;

// Keep an active microphone session alive while the user switches apps or locks the screen.
public final class CallService extends Service {
    private static WeakReference<CallPanel> current=new WeakReference<>(null);
    private static final String STOP="ru.ssait.messenger.STOP_CALL";
    static void start(MessengerActivity app,CallPanel call,String name,boolean video) {
        current=new WeakReference<>(call);
        app.startForegroundService(new Intent(app,CallService.class).putExtra("name",name).putExtra("video",video));
    }
    static void finish(MessengerActivity app,CallPanel call) {
        if(current.get()!=call)return;
        current.clear();
        app.stopService(new Intent(app,CallService.class));
    }
    @Override public int onStartCommand(Intent intent,int flags,int startId) {
        CallPanel call=current.get();
        if(call==null || intent==null) { stopSelf();return START_NOT_STICKY; }
        if(STOP.equals(intent.getAction())) { call.finish("");return START_NOT_STICKY; }
        NotificationManager notifications=getSystemService(NotificationManager.class);
        String channel="active_calls";
        notifications.createNotificationChannel(new NotificationChannel(channel,"Активные звонки",NotificationManager.IMPORTANCE_LOW));
        PendingIntent open=PendingIntent.getActivity(this,0,new Intent(this,MessengerActivity.class)
            .addFlags(Intent.FLAG_ACTIVITY_SINGLE_TOP|Intent.FLAG_ACTIVITY_CLEAR_TOP),PendingIntent.FLAG_IMMUTABLE|PendingIntent.FLAG_UPDATE_CURRENT);
        PendingIntent stop=PendingIntent.getService(this,0,new Intent(this,CallService.class).setAction(STOP),PendingIntent.FLAG_IMMUTABLE);
        Notification notification=new Notification.Builder(this,channel)
            .setSmallIcon(R.drawable.ic_phone).setContentTitle("Звонок ssait")
            .setContentText(intent.getStringExtra("name")).setContentIntent(open)
            .setCategory(Notification.CATEGORY_CALL).setOngoing(true).setOnlyAlertOnce(true)
            .setVisibility(Notification.VISIBILITY_PRIVATE)
            .addAction(new Notification.Action.Builder(null,"Завершить",stop).build()).build();
        int type=ServiceInfo.FOREGROUND_SERVICE_TYPE_MICROPHONE;
        if(intent.getBooleanExtra("video",false))type|=ServiceInfo.FOREGROUND_SERVICE_TYPE_CAMERA;
        try {
            if(Build.VERSION.SDK_INT>=30) startForeground(21,notification,type);
            else startForeground(21,notification);
        } catch(SecurityException unavailable) {
            call.finish("Android ограничил доступ к микрофону или камере");
            stopSelf();
        }
        return START_NOT_STICKY;
    }
    @Override public void onTaskRemoved(Intent rootIntent) {
        CallPanel call=current.get();
        if(call!=null)call.finish("");
        stopSelf();
    }
    @Override public void onDestroy() {
        CallPanel call=current.get();
        current.clear();
        if(call!=null)call.finish("");
        super.onDestroy();
    }
    @Override public IBinder onBind(Intent intent) { return null; }
}
