package ru.ssait.store;

import android.content.Context;
import android.content.SharedPreferences;
import android.content.pm.PackageInfo;
import android.content.pm.PackageManager;
import android.os.Build;
import org.json.JSONException;
import org.json.JSONObject;
import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.net.HttpURLConnection;
import java.net.URL;
import java.nio.charset.StandardCharsets;

final class Release {
    static final String PACKAGE = "ru.ssait.messenger";
    static final String STORE = "ru.ssait.store";
    static final String BASE = "https://ssait.ru/store/";
    final int code;
    final String version, hash, web, packageName;
    final Release store;

    private Release(JSONObject item, String pkg) throws JSONException {
        packageName = pkg;
        code = item.getInt("versionCode");
        version = item.getString("versionName");
        hash = item.getString("sha256");
        web = item.optString("web","");
        if (code < 1 || !version.matches("[0-9]{1,5}([.][0-9]{1,5}){1,3}")
                || !hash.matches("[a-f0-9]{64}") || (!web.isEmpty() && !web.matches("[a-f0-9]{64}")))
            throw new JSONException("Invalid release metadata");
        store = PACKAGE.equals(pkg) && item.has("store") ? new Release(item.getJSONObject("store"), STORE) : null;
    }

    boolean isStore() { return STORE.equals(packageName); }
    String url() { return BASE + (isStore() ? "ssait-store" : "ssait-messenger") + ".apk?v=" + hash; }

    static SharedPreferences prefs(Context context) {
        return context.getSharedPreferences("store", Context.MODE_PRIVATE);
    }

    private static String read(InputStream input) throws IOException {
        ByteArrayOutputStream bytes = new ByteArrayOutputStream();
        byte[] chunk = new byte[2048];
        for (int n; (n = input.read(chunk)) != -1;) {
            if (bytes.size() + n > 16000) throw new IOException("Catalog too large");
            bytes.write(chunk, 0, n);
        }
        return new String(bytes.toByteArray(), StandardCharsets.UTF_8);
    }

    static Release cached(Context context) {
        Release saved = null;
        try { saved = new Release(new JSONObject(prefs(context).getString("release","")),PACKAGE); }
        catch (JSONException ignored) {}
        Release bundled=bundled(context);
        return saved!=null && (bundled==null || saved.code>=bundled.code) ? saved : bundled;
    }

    static Release bundled(Context context) {
        try (InputStream input=context.getResources().openRawResource(R.raw.catalog)) {
            return new Release(new JSONObject(read(input)),PACKAGE);
        } catch (Exception unavailable) { return null; }
    }

    boolean included(Context context) {
        Release bundled=bundled(context);
        return !isStore() && bundled!=null && hash.equals(bundled.hash);
    }

    static synchronized Release fetch(Context context) throws IOException, JSONException {
        HttpURLConnection conn = (HttpURLConnection) new URL(BASE+"releases.json?t="+(System.currentTimeMillis()/60000)).openConnection();
        conn.setRequestProperty("Cache-Control","no-cache");
        conn.setConnectTimeout(6000);
        conn.setReadTimeout(6000);
        conn.setUseCaches(false);
        conn.setInstanceFollowRedirects(false);
        try {
            if (conn.getResponseCode() != 200) throw new IOException("Catalog unavailable");
            try (InputStream input = conn.getInputStream()) {
                String json = read(input);
                Release release = new Release(new JSONObject(json),PACKAGE);
                Release old = cached(context);
                if (old != null && (release.code<old.code ||
                        old.store!=null && (release.store==null || release.store.code<old.store.code)))
                    throw new IOException("Stale catalog");
                prefs(context).edit().putString("release", json).apply();
                return release;
            }
        } finally { conn.disconnect(); }
    }

    static long codeOf(PackageInfo app) {
        return Build.VERSION.SDK_INT >= 28 ? app.getLongVersionCode() : app.versionCode;
    }

    static PackageInfo installedApp(Context context, String pkg) {
        try { return context.getPackageManager().getPackageInfo(pkg, 0); }
        catch (PackageManager.NameNotFoundException error) { return null; }
    }

    static long installed(Context context, String pkg) {
        PackageInfo info=installedApp(context,pkg);
        return info==null?0:codeOf(info);
    }
}
