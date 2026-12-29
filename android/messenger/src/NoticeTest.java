package ru.ssait.messenger;

import android.app.*;
import android.content.*;
import android.os.*;
import org.json.JSONObject;

// Explicit, one-shot test. It uses the same authenticated feed and notification
// channel as MessageJob, independent of the WebView and Activity lifecycle.
public final class NoticeTest extends Service {
    private final Handler timer=new Handler(Looper.getMainLooper());
    private volatile String result="Сервер не ответил за 10 секунд";
    private Thread probe;
    @Override public IBinder onBind(Intent intent){return null;}
    @Override public int onStartCommand(Intent intent,int flags,int id){
        if(probe!=null)return START_NOT_STICKY;
        NotificationManager manager=getSystemService(NotificationManager.class);
        manager.createNotificationChannel(new NotificationChannel("delivery","Фоновая доставка",NotificationManager.IMPORTANCE_LOW));
        startForeground(732,new Notification.Builder(this,"delivery").setSmallIcon(R.drawable.ic_message_circle)
            .setContentTitle("SSAIT").setContentText("Проверяем связь с сервером…").setOngoing(true).build());
        SharedPreferences account=getSharedPreferences("account",MODE_PRIVATE);
        String session=SessionStore.read(account);
        timer.postDelayed(()->{
            try{
                if(manager.areNotificationsEnabled() && session.equals(SessionStore.read(account))){
                    PendingIntent open=PendingIntent.getActivity(this,731,new Intent(this,WebMessengerActivity.class),
                        PendingIntent.FLAG_IMMUTABLE|PendingIntent.FLAG_UPDATE_CURRENT);
                    manager.notify(731,new Notification.Builder(this,"messages").setSmallIcon(R.drawable.ic_message_circle)
                        .setContentTitle("SSAIT · Проверка уведомлений").setContentText(result)
                        .setStyle(new Notification.BigTextStyle().bigText(result))
                        .setContentIntent(open).setAutoCancel(true).build());
                }
            }finally{stopForeground(STOP_FOREGROUND_REMOVE);stopSelf();}
        },10000);
        probe=new Thread(()->{
            if(session.isEmpty()){result="Войдите в аккаунт и повторите тест";return;}
            try{
                JSONObject response=new ChatApi().request("notificationFeed",new JSONObject(),session);
                response.getJSONArray("rooms");
                response.getJSONObject("user").getLong("id");
                result=account.getBoolean("fastNotices",false)?"Сервер отвечает. Быстрая доставка включена.":
                    "Сервер отвечает. Для частых проверок включите быструю доставку.";
            }catch(ChatApi.Error error){
                result=error.status==401?"Войдите в аккаунт заново":"Ошибка сервера "+error.status;
            }catch(Exception error){result="Показ работает, но нет связи с сервером";}
        },"ssait-test");
        probe.start();
        return START_NOT_STICKY;
    }
    @Override public void onDestroy(){
        timer.removeCallbacksAndMessages(null);
        if(probe!=null)probe.interrupt();
        super.onDestroy();
    }
}
