package ru.ssait.messenger;

import android.app.*;
import android.content.*;
import android.content.pm.ServiceInfo;
import android.os.*;
import java.lang.ref.WeakReference;

public final class WebCallService extends Service {
    static WeakReference<WebMessengerActivity> owner=new WeakReference<>(null);
    @Override public int onStartCommand(Intent intent,int flags,int id) {
        WebMessengerActivity activity=owner.get();
        if(activity==null){stopSelf();return START_NOT_STICKY;}
        if(intent!=null && "end".equals(intent.getAction())){activity.endWebCall();stopSelf();return START_NOT_STICKY;}
        NotificationManager manager=getSystemService(NotificationManager.class);
        manager.createNotificationChannel(new NotificationChannel("web_calls","Активные звонки",NotificationManager.IMPORTANCE_LOW));
        PendingIntent open=PendingIntent.getActivity(this,0,new Intent(this,WebMessengerActivity.class).addFlags(Intent.FLAG_ACTIVITY_SINGLE_TOP),PendingIntent.FLAG_IMMUTABLE|PendingIntent.FLAG_UPDATE_CURRENT);
        PendingIntent end=PendingIntent.getService(this,0,new Intent(this,WebCallService.class).setAction("end"),PendingIntent.FLAG_IMMUTABLE);
        Notification notice=new Notification.Builder(this,"web_calls").setSmallIcon(R.drawable.ic_phone)
            .setContentTitle("Звонок SSAIT").setContentText("Микрофон активен").setContentIntent(open).setOngoing(true)
            .addAction(new Notification.Action.Builder(null,"Завершить",end).build()).build();
        int types=ServiceInfo.FOREGROUND_SERVICE_TYPE_MICROPHONE;
        if(checkSelfPermission(android.Manifest.permission.CAMERA)==android.content.pm.PackageManager.PERMISSION_GRANTED)types|=ServiceInfo.FOREGROUND_SERVICE_TYPE_CAMERA;
        try{if(Build.VERSION.SDK_INT>=30)startForeground(23,notice,types);else startForeground(23,notice);}
        catch(RuntimeException denied){activity.endWebCall();stopSelf();}
        return START_NOT_STICKY;
    }
    @Override public void onTaskRemoved(Intent intent){WebMessengerActivity activity=owner.get();if(activity!=null)activity.endWebCall();stopSelf();}
    @Override public IBinder onBind(Intent intent){return null;}
}
