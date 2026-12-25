package ru.ssait.messenger;

import android.content.ContentResolver;
import android.content.Context;
import android.graphics.*;
import android.media.ExifInterface;
import android.net.Uri;
import android.os.Handler;
import android.os.Looper;
import android.util.LruCache;
import android.view.*;
import android.widget.*;
import java.io.*;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.concurrent.*;
import org.json.JSONObject;

final class Pictures {
    private final Context context;
    private final ChatApi api;
    private final Handler ui=new Handler(Looper.getMainLooper());
    private final ExecutorService pool=Executors.newFixedThreadPool(2);
    private final HashMap<String,ArrayList<Preview>> loading=new HashMap<>();
    private final LruCache<String,Bitmap> cache=new LruCache<String,Bitmap>(
            (int)Math.min(Runtime.getRuntime().maxMemory()/7,24*1024*1024)) {
        @Override protected int sizeOf(String key,Bitmap image) { return image.getAllocationByteCount(); }
    };
    private String session="";
    private int generation;

    Pictures(Context app,ChatApi api) { this.context=app;this.api=api; }
    void reset(String account) {
        generation++;
        session=account;
        loading.clear();
        cache.evictAll();
    }
    void close() { reset("");pool.shutdownNow(); }

    // Decode close to the requested display size. The full compressed file never sits in the bitmap cache.
    static Bitmap decode(File file,int edge) throws IOException {
        BitmapFactory.Options opts=new BitmapFactory.Options();
        opts.inJustDecodeBounds=true;
        BitmapFactory.decodeFile(file.getPath(),opts);
        if(opts.outWidth<=0 || opts.outHeight<=0) throw new IOException("Формат фото недоступен");
        opts.inJustDecodeBounds=false;
        opts.inSampleSize=1;
        while(Math.max(opts.outWidth,opts.outHeight)/opts.inSampleSize>edge*1.35)
            opts.inSampleSize*=2;
        Bitmap original=BitmapFactory.decodeFile(file.getPath(),opts);
        if(original==null) throw new IOException("Не удалось прочитать фото");
        int orientation=1;
        try {
            orientation=new ExifInterface(file.getPath()).getAttributeInt(ExifInterface.TAG_ORIENTATION,1);
        } catch(IOException ignored) {}
        Matrix transform=new Matrix();
        switch(orientation) {
            case 2: transform.setScale(-1,1); break;
            case 3: transform.setRotate(180); break;
            case 4: transform.setScale(1,-1); break;
            case 5: transform.setRotate(90);transform.postScale(-1,1);break;
            case 6: transform.setRotate(90); break;
            case 7: transform.setRotate(-90);transform.postScale(-1,1);break;
            case 8: transform.setRotate(-90);break;
            default: return original;
        }
        Bitmap result=Bitmap.createBitmap(original,0,0,original.getWidth(),original.getHeight(),transform,true);
        if(original!=result) original.recycle();
        return result;
    }

    static byte[] prepare(Context context,Uri uri,boolean small,boolean square) throws IOException {
        ContentResolver resolver=context.getContentResolver();
        File file=File.createTempFile("photo-", ".tmp",context.getCacheDir());
        try {
            try(InputStream input=resolver.openInputStream(uri); FileOutputStream output=new FileOutputStream(file)) {
                if(input==null) throw new IOException();
                ChatApi.copy(input,output,ChatApi.MAX_FILE);
            }
            Bitmap image=decode(file,small?640:2048);
            if(square) {
                int side=Math.min(image.getWidth(),image.getHeight());
                image=Bitmap.createBitmap(image,(image.getWidth()-side)/2,(image.getHeight()-side)/2,side,side);
            }
            int edge=small?512:1920;
            float scale=Math.min(1f,(float)edge/Math.max(image.getWidth(),image.getHeight()));
            if(scale<1) image=Bitmap.createScaledBitmap(image,Math.max(1,Math.round(image.getWidth()*scale)),
                    Math.max(1,Math.round(image.getHeight()*scale)),true);
            ByteArrayOutputStream bytes=new ByteArrayOutputStream();
            if(!image.compress(Bitmap.CompressFormat.JPEG,90,bytes)) throw new IOException();
            image.recycle();
            return bytes.toByteArray();
        } finally { file.delete(); }
    }

    final class Preview extends ImageView {
        final JSONObject fields;
        final int edge;
        final String key;
        boolean requested;
        boolean failed;
        Runnable open;
        Preview(JSONObject request,int size,boolean crop) {
            super(context);
            fields=request;
            edge=size;
            key=fields.toString()+"#"+size;
            setScaleType(crop?ScaleType.CENTER_CROP:ScaleType.FIT_CENTER);
            setContentDescription(crop?"Аватар":"Фотография");
            if(!crop) {
                setOnClickListener(v->{
                    if(failed) { failed=false;requested=false;setImageDrawable(null);invalidate(); }
                    else if(open!=null) open.run();
                });
            }
        }
        @Override protected void onDraw(Canvas canvas) {
            if(!requested && !pool.isShutdown()) {
                requested=true;
                Bitmap cached=cache.get(key);
                if(cached!=null) setImageBitmap(cached);
                else load(this);
            }
            super.onDraw(canvas);
        }
        void show(Bitmap result) {
            if(result!=null) { setImageBitmap(result);return; }
            failed=true;
            if(edge>256) {
                setImageResource(R.drawable.ic_refresh_cw);
                setScaleType(ScaleType.CENTER);
                setContentDescription("Загрузить фото ещё раз");
            }
        }
    }

    private void load(Preview view) {
        ArrayList<Preview> list=loading.get(view.key);
        if(list!=null) { list.add(view);return; }
        list=new ArrayList<>(); list.add(view);
        loading.put(view.key,list);
        final String token=session;
        final int epoch=generation;
        pool.execute(()->{
            Bitmap result=null;
            File file=null;
            try {
                file=File.createTempFile("preview-", ".tmp",context.getCacheDir());
                try(FileOutputStream output=new FileOutputStream(file)) {
                    api.download(view.fields,token,output);
                }
                result=decode(file,view.edge);
            } catch(Exception ignored) {}
            finally { if(file!=null) file.delete(); }
            Bitmap bitmap=result;
            ui.post(()->{
                if(epoch!=generation) return;
                if(bitmap!=null) cache.put(view.key,bitmap);
                ArrayList<Preview> listeners=loading.remove(view.key);
                if(listeners!=null) for(Preview target:listeners) target.show(bitmap);
            });
        });
    }

    Preview photo(JSONObject request,int size,boolean crop) { return new Preview(request,size,crop); }

    static void enableZoom(ImageView image) {
        ScaleGestureDetector scale=new ScaleGestureDetector(image.getContext(),new ScaleGestureDetector.SimpleOnScaleGestureListener(){
            @Override public boolean onScale(ScaleGestureDetector d) {
                float value=Math.max(1,Math.min(5,image.getScaleX()*d.getScaleFactor()));
                image.setScaleX(value); image.setScaleY(value);
                if(value==1) { image.setTranslationX(0); image.setTranslationY(0); }
                return true;
            }
        });
        GestureDetector gesture=new GestureDetector(image.getContext(),new GestureDetector.SimpleOnGestureListener() {
            @Override public boolean onDown(android.view.MotionEvent e) { return true; }
            @Override public boolean onSingleTapConfirmed(MotionEvent e) { return image.performClick(); }
            @Override public boolean onDoubleTap(MotionEvent e) {
                float factor=image.getScaleX()>1?1:2.5f;
                image.setScaleX(factor); image.setScaleY(factor); image.setTranslationX(0); image.setTranslationY(0);
                return true;
            }
        });
        image.setOnTouchListener(new View.OnTouchListener(){
            float x,y;
            public boolean onTouch(View v,MotionEvent event) {
                scale.onTouchEvent(event); gesture.onTouchEvent(event);
                if(event.getActionMasked()==MotionEvent.ACTION_MOVE && event.getPointerCount()==1 && v.getScaleX()>1) {
                    float limitX=v.getWidth()*(v.getScaleX()-1)/2;
                    float limitY=v.getHeight()*(v.getScaleY()-1)/2;
                    v.setTranslationX(Math.max(-limitX,Math.min(limitX,v.getTranslationX()+event.getRawX()-x)));
                    v.setTranslationY(Math.max(-limitY,Math.min(limitY,v.getTranslationY()+event.getRawY()-y)));
                }
                x=event.getRawX(); y=event.getRawY();
                return true;
            }
        });
    }
}
