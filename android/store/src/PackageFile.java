package ru.ssait.store;

import android.content.ContentProvider;
import android.content.ContentValues;
import android.content.Context;
import android.content.pm.PackageInfo;
import android.content.pm.PackageManager;
import android.content.pm.Signature;
import android.database.Cursor;
import android.database.MatrixCursor;
import android.net.Uri;
import android.os.Build;
import android.os.ParcelFileDescriptor;
import android.provider.OpenableColumns;
import java.io.*;
import java.net.HttpURLConnection;
import java.net.URL;
import java.security.MessageDigest;
import java.util.ArrayList;
import java.util.Arrays;

public final class PackageFile extends ContentProvider {
    static final String MIME="application/vnd.android.package-archive";
    private static final String AUTHORITY="ru.ssait.store.packages";
    private static final long LIMIT=100L*1024*1024;
    interface Progress { void update(int percent); }

    static File file(Context context, Release release) {
        return new File(context.getCacheDir(), release.hash+".apk");
    }

    static Uri uri(Release release) {
        return new Uri.Builder().scheme("content").authority(AUTHORITY).appendPath(release.hash+".apk").build();
    }

    private static Signature[] certificates(PackageInfo info) {
        if (Build.VERSION.SDK_INT>=28)
            return info.signingInfo==null ? null : info.signingInfo.getApkContentsSigners();
        return info.signatures;
    }

    // Only the two packages from this store, signed by the same publisher, can reach Android's installer.
    private static void verify(Context context, File apk, Release release) throws Exception {
        MessageDigest digest=MessageDigest.getInstance("SHA-256");
        try (FileInputStream input=new FileInputStream(apk)) {
            byte[] buffer=new byte[32768];
            for(int n;(n=input.read(buffer))!=-1;) digest.update(buffer,0,n);
        }
        StringBuilder hash=new StringBuilder();
        for (byte b:digest.digest()) hash.append(Character.forDigit((b & 255)>>>4,16)).append(Character.forDigit(b & 15,16));
        if(!release.hash.contentEquals(hash)) throw new SecurityException();
        int flags=Build.VERSION.SDK_INT>=28 ? PackageManager.GET_SIGNING_CERTIFICATES : PackageManager.GET_SIGNATURES;
        PackageManager pm=context.getPackageManager();
        PackageInfo candidate=pm.getPackageArchiveInfo(apk.getPath(),flags);
        Signature[] publisher=certificates(pm.getPackageInfo(context.getPackageName(),flags));
        if (candidate==null || !release.packageName.equals(candidate.packageName)
                || Release.codeOf(candidate)!=release.code || !release.version.equals(candidate.versionName)
                || release.code<=Release.installed(context,release.packageName)
                || publisher==null || publisher.length==0 || !Arrays.equals(publisher,certificates(candidate)))
            throw new SecurityException();
    }

    static void prepare(Context context,Release release,Progress progress) throws Exception {
        File target=file(context,release);
        if (target.exists()) {
            try { verify(context,target,release); }
            catch(Exception e) { target.delete(); throw e; }
            return;
        }
        File part=File.createTempFile("download-", ".apk", context.getCacheDir());
        HttpURLConnection conn=(HttpURLConnection)new URL(release.url()).openConnection();
        conn.setConnectTimeout(10000);
        conn.setReadTimeout(30000);
        conn.setInstanceFollowRedirects(false);
        conn.setUseCaches(false);
        try {
            boolean local=release.included(context);
            if(!local && (conn.getResponseCode()!=200 || conn.getContentLengthLong()>LIMIT)) throw new IOException();
            long size=local?0:conn.getContentLengthLong(), total=0;
            try(InputStream input=local?context.getResources().openRawResource(R.raw.messenger_apk):conn.getInputStream();FileOutputStream output=new FileOutputStream(part)) {
                byte[] buf=new byte[32768];
                int last=-1;
                for(int n;(n=input.read(buf))!=-1;) {
                    total+=n;
                    if(total>LIMIT || Thread.currentThread().isInterrupted()) throw new IOException();
                    output.write(buf,0,n);
                    int percent=size>0?(int)(total*100/size):0;
                    if (last!=percent) { last=percent; progress.update(percent); }
                }
            }
            verify(context,part,release);
            if(!part.renameTo(target)) throw new IOException();
        } finally { conn.disconnect(); part.delete(); }
    }

    @Override public boolean onCreate() { return true; }
    private File resolve(Uri uri) {
        if(!AUTHORITY.equals(uri.getAuthority()) || uri.getPath()==null || !uri.getPath().matches("/[0-9a-f]{64}[.]apk"))
            throw new SecurityException();
        return new File(getContext().getCacheDir(),uri.getLastPathSegment());
    }
    @Override public ParcelFileDescriptor openFile(Uri uri,String mode) throws FileNotFoundException {
        if(!"r".equals(mode)) throw new SecurityException();
        return ParcelFileDescriptor.open(resolve(uri),ParcelFileDescriptor.MODE_READ_ONLY);
    }
    @Override public String getType(Uri uri) { resolve(uri); return MIME; }
    @Override public Cursor query(Uri uri,String[] projection,String selection,String[] args,String sort) {
        File apk=resolve(uri);
        if(projection==null) projection=new String[]{OpenableColumns.DISPLAY_NAME,OpenableColumns.SIZE};
        ArrayList<String> names=new ArrayList<>();
        ArrayList<Object> row=new ArrayList<>();
        for(String col:projection) {
            if(OpenableColumns.SIZE.equals(col)) { names.add(col);row.add(apk.length()); }
            if(OpenableColumns.DISPLAY_NAME.equals(col)) { names.add(col);row.add("ssait.apk"); }
        }
        MatrixCursor results=new MatrixCursor(names.toArray(new String[0]));
        results.addRow(row.toArray());
        return results;
    }
    @Override public int delete(Uri uri,String selection,String[] args) { throw new UnsupportedOperationException(); }
    @Override public int update(Uri uri,ContentValues values,String selection,String[] args) { throw new UnsupportedOperationException(); }
    @Override public Uri insert(Uri uri,ContentValues values) { throw new UnsupportedOperationException(); }
}
