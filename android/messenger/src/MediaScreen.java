package ru.ssait.messenger;

import android.Manifest;
import android.app.*;
import android.content.*;
import android.content.pm.PackageManager;
import android.database.Cursor;
import android.graphics.Color;
import android.media.MediaRecorder;
import android.net.Uri;
import android.os.*;
import android.provider.OpenableColumns;
import android.text.InputType;
import android.view.*;
import android.widget.*;
import java.io.*;
import java.util.UUID;
import org.json.*;

abstract class MediaScreen extends AccountScreen {
    private long pickerRoom;
    private String pickerSession;
    private JSONObject saveSource;
    private MediaRecorder recorder;
    private File recording;
    private Dialog recordingDialog;
    private long recordStart;
    private final Runnable timeout=()->{
        if(recorder==null)return;
        try { recorder.pause(); }
        catch(RuntimeException failure) { stopRecording(false);return; }
        toast("Прошло 5 минут. Запись приостановлена. Отправьте её или отмените.");
    };
    private boolean sending;
    long replyId;
    abstract void clearReply();
    abstract void redraw();
    abstract void sendSticker(int number);
    abstract void openDirect(String nick);
    @Override protected void onStop() {
        stopRecording(false);
        super.onStop();
    }
    void clearMedia() {
        stopRecording(false);
        pickerSession=null; saveSource=null; sending=false;
    }
    @Override void pick(int purpose) {
        if(sending) {toast("Дождитесь окончания отправки");return;}
        pickerRoom=room;pickerSession=session;
        String mime=purpose==VIDEO?"video/*":purpose==FILE?"*/*":"image/*";
        Intent intent=new Intent(Intent.ACTION_OPEN_DOCUMENT).setType(mime).addCategory(Intent.CATEGORY_OPENABLE);
        try {startActivityForResult(intent,purpose);}
        catch(ActivityNotFoundException e) {toast("Нет приложения для выбора файлов");}
    }
    private void save(JSONObject fields,String name) {
        saveSource=fields;pickerRoom=room;pickerSession=session;
        Intent intent=new Intent(Intent.ACTION_CREATE_DOCUMENT).setType("application/octet-stream")
            .addCategory(Intent.CATEGORY_OPENABLE).putExtra(Intent.EXTRA_TITLE,name);
        try {startActivityForResult(intent,SAVE);}
        catch(ActivityNotFoundException e) {toast("Не удалось выбрать место для файла");}
    }
    @Override protected void onActivityResult(int requestCode,int resultCode,Intent result) {
        super.onActivityResult(requestCode,resultCode,result);
        if(resultCode!=RESULT_OK || result==null || !session.equals(pickerSession) || pickerRoom!=room) return;
        pickerSession=null;
        Uri uri=result.getData();
        if(uri==null || !"content".equals(uri.getScheme())) return;
        if(requestCode==SAVE && saveSource!=null) {
            JSONObject source=saveSource;saveSource=null;
            execute(transfers,token->{
                try(OutputStream output=getContentResolver().openOutputStream(uri,"wt")) {
                    if(output==null) throw new IOException();
                    api.download(source,token,output);
                }
                return data();
            },r->toast("Сохранено"),()->{},false);
        } else if(requestCode==STORY) composeStory(uri);
        else if(requestCode==AVATAR || requestCode==GROUP_PHOTO) upload(uri,requestCode,"",null);
        else if(requestCode==PHOTO || requestCode==VIDEO || requestCode==FILE || requestCode==CUSTOM) {
            LinearLayout form=column();
            if(requestCode==PHOTO || requestCode==CUSTOM) {
                ImageView preview=new ImageView(this);
                preview.setScaleType(ImageView.ScaleType.FIT_CENTER);
                form.addView(preview,spaced(-1,dp(210),12));
                transfers.execute(()->{
                    try {
                        byte[] bytes=Pictures.prepare(this,uri,true,false);
                        android.graphics.Bitmap image=android.graphics.BitmapFactory.decodeByteArray(bytes,0,bytes.length);
                        runOnUiThread(()->{if(preview.isAttachedToWindow()) preview.setImageBitmap(image);});
                    } catch(Exception ignored) {}
                });
            }
            EditText caption=requestCode==CUSTOM?null:field(form,"Подпись",InputType.TYPE_CLASS_TEXT);
            AlertDialog dialog=sheet(requestCode==CUSTOM?"Фотостикер":"Отправить в «"+str(selected,"name")+"»",form);
            button(form,"Отправить",()->{dialog.dismiss();upload(uri,requestCode,caption==null?"":caption.getText().toString(),null);});
            button(form,"Отмена",dialog::dismiss);show(dialog);
        }
    }
    void attachments() {
        show(new AlertDialog.Builder(this).setTitle("Прикрепить").setItems(
            new String[]{"Фото","Видео","Документ","Фотостикер"},(d,i)->pick(new int[]{PHOTO,VIDEO,FILE,CUSTOM}[i])).create());
    }
    private String fileName(Uri uri) {
        try(Cursor c=getContentResolver().query(uri,new String[]{OpenableColumns.DISPLAY_NAME},null,null,null)) {
            if(c!=null && c.moveToFirst() && c.getString(0)!=null) return c.getString(0);
        } catch(Exception ignored) {}
        return "Документ";
    }
    private void upload(Uri uri,int type,String caption,String audience) {
        if(sending) return;
        long destination=room, reply=replyId;
        String nonce=UUID.randomUUID().toString();
        boolean profileImage=type==AVATAR || type==GROUP_PHOTO;
        boolean story=type==STORY;
        sending=true;toast("Отправка…");
        execute(transfers,token->{
            byte[] bytes;
            String mime,name,kind;
            if(type==FILE || type==VIDEO) {
                bytes=ChatApi.read(getContentResolver().openInputStream(uri),ChatApi.MAX_FILE);
                name=fileName(uri);mime=getContentResolver().getType(uri);
                if(type==VIDEO && !("video/mp4".equals(mime) || "video/webm".equals(mime) || "video/quicktime".equals(mime)))
                    throw new ChatApi.Error(415,"Выберите MP4, MOV или WebM либо отправьте как документ");
                if(type==FILE) mime="application/octet-stream";
                kind=type==FILE?"file":"video";
            } else {
                bytes=Pictures.prepare(this,uri,profileImage || type==CUSTOM,profileImage);
                mime="image/jpeg";name="ssait.jpg";kind="photo";
            }
            String route=story?"storyMedia":type==AVATAR?"avatar":type==GROUP_PHOTO?"roomAvatar":"upload";
            JSONObject attrs=data("kind",kind,"room",story || type==AVATAR?null:destination);
            String file=api.request(route,attrs,token,bytes,mime,name).getString("file");
            if(profileImage) return data();
            if(story) return api.request("postStory",data("file",file,"caption",caption,"audience",audience),token);
            return api.request("send",data("room",destination,"file",file,"text",caption,"nonce",nonce,
                        "sticker",type==CUSTOM?"photo":null,"reply",reply==0?null:reply),token);
        },result->{
            if(room==destination && replyId==reply && !profileImage && !story) clearReply();
            if(profileImage) toast("Аватар обновлён");
            redraw();
        },()->sending=false,false);
    }

    void stickers() {
        LinearLayout form=column();
        AlertDialog dialog=sheet("Стикеры",form);
        for(int i=0;i<STICKERS.length;i+=4) {
            LinearLayout line=row();
            for(int j=0;j<4;j++) {
                int index=i+j;
                ImageView sticker=new ImageView(this);sticker.setImageResource(STICKERS[index]);
                sticker.setContentDescription("Стикер "+(index+1));inset(sticker,4,4);
                sticker.setOnClickListener(v->{dialog.dismiss();sendSticker(index+1);});
                line.addView(sticker,flex(dp(76)));
            }
            form.addView(line);
        }
        button(form,"Сделать из фото",()->{dialog.dismiss();pick(CUSTOM);});
        show(dialog);
    }

    @Override void previewPhoto(JSONObject source) {
        Dialog dialog=new Dialog(this,android.R.style.Theme_Material_NoActionBar_Fullscreen);
        LinearLayout base=column();base.setBackgroundColor(Color.BLACK);
        LinearLayout controls=row();controls.setGravity(Gravity.END);
        tool(controls,R.drawable.ic_download,"Сохранить фото",()->save(source,"ssait-photo"));
        tool(controls,R.drawable.ic_x,"Закрыть",dialog::dismiss);
        base.addView(controls);
        Pictures.Preview image=pictures.photo(source,1600,false);
        Pictures.enableZoom(image);
        FrameLayout viewport=new FrameLayout(this);
        viewport.addView(image,new FrameLayout.LayoutParams(-1,-1));
        base.addView(viewport,new LinearLayout.LayoutParams(-1,0,1));
        dialog.setContentView(base);show(dialog);
    }
    void attachment(LinearLayout bubble,JSONObject m,int maxWidth) {
        int sticker=m.optInt("sticker");
        if(sticker>=1 && sticker<=STICKERS.length) {
            ImageView image=new ImageView(this);image.setImageResource(STICKERS[sticker-1]);
            image.setContentDescription("Стикер");
            bubble.addView(image,box(dp(148),dp(148)));return;
        }
        if(m.isNull("file")) return;
        String kind=str(m,"kind");
        JSONObject source=data("action","download","room",room,"id",m.optLong("id"));
        int width=Math.min(maxWidth,dp(256));
        if(kind.equals("photo")) {
            boolean custom="photo".equals(str(m,"sticker"));
            Pictures.Preview image=pictures.photo(source,custom?384:704,false);
            image.setBackground(rounded(custom?0:0x20000000,16));image.setClipToOutline(true);
            image.open=()->previewPhoto(source);
            int size=custom?dp(148):width;
            bubble.addView(image,spaced(size,custom?size:size*4/5,4));
        } else if(kind.equals("file")) {
            Button file=button(bubble,"↓  "+str(m,"filename"),()->save(source,str(m,"filename")));
            file.setMaxWidth(width);
        } else {
            boolean audio=kind.equals("voice") || kind.equals("audio");
            String title=audio?kind.equals("voice")?"Голосовое":"Аудио":kind.equals("round")?"Видеосообщение":"Видео";
            Button play=button(bubble,"▶  "+title+timeLabel(m.optInt("duration")),()->playFile(source,title,audio));
            play.setLayoutParams(box(width,dp(48)));
        }
    }
    private String timeLabel(int duration) {
        return duration==0?"":String.format(java.util.Locale.ROOT,"  %d:%02d",duration/60,duration%60);
    }
    private void playFile(JSONObject source,String title,boolean audio) {
        LinearLayout form=column();
        TextView loading=sub("Загрузка…");form.addView(loading);
        AlertDialog dialog=sheet(title,form);show(dialog);
        if(!audio) expandViewer(dialog);
        String account=session;
        transfers.execute(()->{
            File file=null;
            try {
                file=File.createTempFile("player-",".media",getCacheDir());
                try(FileOutputStream output=new FileOutputStream(file)) { api.download(source,account,output); }
                File media=file;
                runOnUiThread(()->{
                    if(!dialog.isShowing() || !session.equals(account)) { media.delete();return; }
                    form.removeAllViews();
                    VideoView player=new VideoView(this);
                    form.addView(player,box(-1,audio?dp(64):Math.max(dp(160),getResources().getDisplayMetrics().heightPixels-dp(110))));
                    MediaController controls=new MediaController(this);
                    player.setMediaController(controls);
                    player.setOnPreparedListener(mp->{player.start();controls.show(audio?0:3000);});
                    player.setOnErrorListener((mp,what,extra)->{toast("Формат недоступен на устройстве");dialog.dismiss();return true;});
                    dialog.setOnDismissListener(d->{controls.hide();player.stopPlayback();media.delete();untrack(dialog);});
                    player.setVideoPath(media.getPath());
                });
            } catch(Exception e) {
                if(file!=null)file.delete();
                runOnUiThread(()->loading.setText("Не удалось загрузить запись"));
            }
        });
    }

    void record() {
        if(sending || recorder!=null || room==0) return;
        if(checkSelfPermission(Manifest.permission.RECORD_AUDIO)!=PackageManager.PERMISSION_GRANTED) {
            requestPermissions(new String[]{Manifest.permission.RECORD_AUDIO},101);return;
        }
        try {
            recording=File.createTempFile("voice-",".m4a",getCacheDir());
            recorder=new MediaRecorder();
            recorder.setAudioSource(MediaRecorder.AudioSource.MIC);
            recorder.setOutputFormat(MediaRecorder.OutputFormat.MPEG_4);
            recorder.setAudioEncoder(MediaRecorder.AudioEncoder.AAC);
            recorder.setAudioEncodingBitRate(96000);
            recorder.setAudioSamplingRate(44100);
            recorder.setOutputFile(recording.getPath());
            recorder.prepare();recorder.start();
            recordStart=SystemClock.elapsedRealtime();
            LinearLayout form=column();
            Chronometer counter=new Chronometer(this);counter.setTextSize(32);counter.setGravity(Gravity.CENTER);
            counter.setBase(recordStart); counter.start();form.addView(counter,spaced(-1,-2,18));
            button(form,"Отправить",()->stopRecording(true));
            button(form,"Отменить",()->stopRecording(false));
            recordingDialog=sheet("Запись голосового",form);
            recordingDialog.setOnCancelListener(d->stopRecording(false));show(recordingDialog);
            timer.postDelayed(timeout,300000);
        } catch(Exception e) { stopRecording(false);toast("Микрофон недоступен"); }
    }
    @Override public void onRequestPermissionsResult(int code,String[] permissions,int[] grants) {
        super.onRequestPermissionsResult(code,permissions,grants);
        if(code==101 && grants.length>0 && grants[0]==PackageManager.PERMISSION_GRANTED && screen==THREAD) record();
    }
    private void stopRecording(boolean send) {
        if(recorder==null)return;
        timer.removeCallbacks(timeout);
        File file=recording;recording=null;
        long duration=Math.min(300000,SystemClock.elapsedRealtime()-recordStart);
        try { recorder.stop(); }
        catch(RuntimeException e) { send=false; }
        recorder.release();recorder=null;
        if(recordingDialog!=null) {recordingDialog.dismiss();recordingDialog=null;}
        if(!send || duration<450) {
            if(send) toast("Слишком короткая запись");
            file.delete();return;
        }
        long destination=room,reply=replyId;
        sending=true;
        execute(transfers,token->{
            try {
                byte[] audio=ChatApi.read(new FileInputStream(file),ChatApi.MAX_FILE);
                JSONObject out=api.request("upload",data("room",destination,"kind","voice","duration",Math.round(duration/1000f)),
                    token,audio,"audio/mp4","voice.m4a");
                return api.request("send",data("room",destination,"file",out.getString("file"),"nonce",UUID.randomUUID().toString(),
                    "reply",reply==0?null:reply),token);
            } finally { file.delete(); }
        },r->{if(room==destination && replyId==reply) clearReply();refresh();},()->sending=false,false);
    }

    void composeStory(Uri photo) {
        LinearLayout form=column();
        EditText caption=field(form,"Текст истории",InputType.TYPE_CLASS_TEXT);
        Spinner audience=new Spinner(this);
        audience.setAdapter(new ArrayAdapter<String>(this,android.R.layout.simple_spinner_dropdown_item,
                new String[]{"Взаимные контакты","Контакты и собеседники","Только я"}));
        form.addView(audience,spaced(-1,dp(48),10));
        AlertDialog dialog=sheet(photo==null?"Новая история":"История с фото",form);
        if(photo==null)button(form,"Выбрать фото",()->{dialog.dismiss();pick(STORY);});
        button(form,"Опубликовать на 24 часа",()->{
            String privacy=new String[]{"mutual","conversations","private"}[audience.getSelectedItemPosition()];
            String value=caption.getText().toString().trim();
            if(value.length()>360 || photo==null && value.isEmpty()) {caption.setError("Введите от 1 до 360 символов");return;}
            dialog.dismiss();
            if(photo!=null)upload(photo,STORY,value,privacy);
            else action("postStory",data("caption",value,"audience",privacy),r->redraw());
        });
        show(dialog);
    }
    private void expandViewer(Dialog dialog) {
        Window window=dialog.getWindow();
        window.addFlags(WindowManager.LayoutParams.FLAG_FULLSCREEN);
        window.setLayout(-1,-1);
    }
    void story(long owner) {
        java.util.ArrayList<JSONObject> items=new java.util.ArrayList<>();
        int first=0;
        for(int i=stories.length()-1;i>=0;i--) {
            JSONObject s=stories.optJSONObject(i);
            if(s.optLong("owner")==owner) {
                if(flag(s,"seen") && first==items.size()) first++;
                items.add(s);
            }
        }
        if(items.isEmpty()) return;
        openStory(items,first==items.size()?0:first);
    }
    private void openStory(java.util.List<JSONObject> items,int index) {
        JSONObject item=items.get(index);
        long id=item.optLong("id");
        LinearLayout form=column();
        AlertDialog dialog=sheet(str(item,"name")+"  ·  "+(index+1)+"/"+items.size(),form);
        form.addView(sub("Загрузка…"));show(dialog);expandViewer(dialog);
        action("story",data("id",id),r->{
            if(!dialog.isShowing())return;
            form.removeAllViews();item.put("seen",1);
            JSONObject source=data("action","storyFile","id",id);
            if("photo".equals(str(r,"kind"))) {
                Pictures.Preview image=pictures.photo(source,800,false);image.open=()->previewPhoto(source);
                form.addView(image,spaced(-1,Math.max(dp(160),getResources().getDisplayMetrics().heightPixels-dp(270)),10));
            } else if("video".equals(str(r,"kind"))) button(form,"▶  Смотреть видео",()->playFile(source,"История",false));
            if(!str(r,"caption").isEmpty()) form.addView(label(str(r,"caption"),19),spaced(-1,-2,16));
            if(item.optLong("owner")==me) {
                form.addView(sub("Просмотров · "+r.getJSONArray("viewers").length()+"   ♥ "+r.optInt("total")),spaced(-1,-2,12));
                button(form,"Удалить историю",()->confirm("Удалить историю?","Удалить",()->
                        action("deleteStory",data("id",id),out->{dialog.dismiss();redraw();})));
            } else {
                Button like=button(form,(flag(r,"liked")?"♥ ":"♡ ")+r.optInt("total"),()->{});
                like.setOnClickListener(v->{
                    like.setEnabled(false);
                    request("likeStory",data("id",id,"value",!flag(r,"liked")),out->{
                        r.put("liked",out.optInt("liked"));
                        like.setText((flag(out,"liked")?"♥ ":"♡ ")+out.optInt("total"));
                    },()->like.setEnabled(true));
                });
                button(form,"Написать",()->{dialog.dismiss();openDirect(str(item,"nick"));});
            }
            LinearLayout line=row();
            if(index>0) button(line,"Назад",()->{dialog.dismiss();openStory(items,index-1);}).setLayoutParams(flex(dp(46)));
            button(line,index+1<items.size()?"Дальше":"Закрыть",()->{
                dialog.dismiss();if(index+1<items.size())openStory(items,index+1);
            }).setLayoutParams(flex(dp(46)));
            form.addView(line);
        });
    }
}
