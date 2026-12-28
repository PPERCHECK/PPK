package ru.ssait.store;

import android.Manifest;
import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.app.job.JobInfo;
import android.app.job.JobParameters;
import android.app.job.JobScheduler;
import android.app.job.JobService;
import android.content.ComponentName;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.content.pm.PackageManager;
import android.os.Build;
import java.util.concurrent.TimeUnit;

public final class ReleaseJob extends JobService {
    private static final int JOB = 100;
    private static final String CHANNEL = "releases";
    private volatile Thread task;

    static void schedule(Context context) {
        JobScheduler scheduler = context.getSystemService(JobScheduler.class);
        if (scheduler.getPendingJob(JOB) != null) return;
        scheduler.schedule(new JobInfo.Builder(JOB, new ComponentName(context,ReleaseJob.class))
            .setRequiredNetworkType(JobInfo.NETWORK_TYPE_ANY)
            .setPeriodic(TimeUnit.MINUTES.toMillis(30))
            .setPersisted(true)
            .build());
    }

    static void dismissInstalled(Context context,Release release) {
        long app=Release.installed(context,Release.PACKAGE);
        if((app==0 || app>=release.code) && (release.store==null || Release.installed(context,Release.STORE)>=release.store.code))
            context.getSystemService(NotificationManager.class).cancel(1);
    }

    static synchronized void report(Context context, Release release) {
        SharedPreferences prefs = Release.prefs(context);
        long installed = Release.installed(context,Release.PACKAGE);
        boolean apkUpdate = installed>0 && release.code>installed && prefs.getInt("notifiedCode",0)<release.code;
        boolean storeUpdate = release.store!=null && release.store.code>Release.installed(context,Release.STORE)
                && prefs.getInt("notifiedStore",0)<release.store.code;
        if (!apkUpdate && !storeUpdate) { dismissInstalled(context,release); return; }
        if (Build.VERSION.SDK_INT >= 33 && context.checkSelfPermission(Manifest.permission.POST_NOTIFICATIONS)
                != PackageManager.PERMISSION_GRANTED) return;
        NotificationManager manager = context.getSystemService(NotificationManager.class);
        if (!manager.areNotificationsEnabled()) return;
        manager.createNotificationChannel(new NotificationChannel(CHANNEL,"Обновления ssait",NotificationManager.IMPORTANCE_DEFAULT));
        PendingIntent open = PendingIntent.getActivity(context,0,new Intent(context,StoreActivity.class)
            .putExtra("updates",true),PendingIntent.FLAG_IMMUTABLE | PendingIntent.FLAG_UPDATE_CURRENT);
        if (manager.getNotificationChannel(CHANNEL).getImportance()==NotificationManager.IMPORTANCE_NONE) return;
        manager.notify(1,new Notification.Builder(context,CHANNEL)
            .setSmallIcon(R.drawable.ic_download).setContentTitle("Обновление ssait")
            .setContentText(apkUpdate && storeUpdate ? "Обновите мессенджер и ssaitStore" : apkUpdate ? "Доступен мессенджер "+release.version : "Доступен ssaitStore "+release.store.version)
            .setContentIntent(open).setAutoCancel(true).build());
        SharedPreferences.Editor editor=prefs.edit();
        if (apkUpdate) editor.putInt("notifiedCode",release.code);
        if (storeUpdate) editor.putInt("notifiedStore",release.store.code);
        editor.apply();
    }

    @Override public boolean onStartJob(JobParameters args) {
        task = new Thread(() -> {
            boolean retry = false;
            try {
                Release release = Release.fetch(this);
                if (!Thread.currentThread().isInterrupted()) report(this,release);
            } catch (Exception error) {
                retry = true;
            }
            if (!Thread.currentThread().isInterrupted()) jobFinished(args,retry);
        },"ssait-release-check");
        task.start();
        return true;
    }

    @Override public boolean onStopJob(JobParameters args) {
        Thread current = task;
        if (current != null) current.interrupt();
        return true;
    }
}
