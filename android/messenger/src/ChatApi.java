package ru.ssait.messenger;

import java.io.*;
import java.net.*;
import java.nio.charset.StandardCharsets;
import java.util.UUID;
import org.json.JSONObject;

final class ChatApi {
    static final int MAX_FILE=20*1024*1024;
    private static final String[] HOSTS={
        "https://ssait-chat.neighborlybush64.chatgpt.site/api",
        "https://api.ssait.ru/api"
    };
    private volatile String selected;
    private int preferred;
    static final class Error extends IOException {
        private static final long serialVersionUID=1L;
        final int status;
        Error(int code,String message) { super(message); status=code; }
    }

    private HttpURLConnection open(String endpoint,boolean probe) throws IOException {
        HttpURLConnection conn=(HttpURLConnection)new URL(endpoint).openConnection();
        conn.setInstanceFollowRedirects(false);
        conn.setUseCaches(false);
        conn.setConnectTimeout(probe?3500:9000);
        conn.setReadTimeout(probe?3500:30000);
        conn.setRequestMethod("POST");
        conn.setRequestProperty("Cache-Control","no-store");
        conn.setDoOutput(true);
        return conn;
    }
    static void copy(InputStream input,OutputStream output,int max) throws IOException {
        byte[] chunk=new byte[16384];
        int total=0;
        for(int n;(n=input.read(chunk))!=-1;) {
            if(Thread.currentThread().isInterrupted()) throw new InterruptedIOException();
            total+=n;
            if(total>max) throw new IOException("Слишком большой файл");
            output.write(chunk,0,n);
        }
    }
    static byte[] read(InputStream raw,int max) throws IOException {
        if(raw==null) throw new IOException();
        try(InputStream input=raw; ByteArrayOutputStream bytes=new ByteArrayOutputStream()) {
            copy(input,bytes,max);
            return bytes.toByteArray();
        }
    }
    private static void write(HttpURLConnection conn,String contentType,String prefix,byte[] content,String suffix) throws IOException {
        byte[] start=prefix.getBytes(StandardCharsets.UTF_8);
        byte[] end=suffix.getBytes(StandardCharsets.UTF_8);
        conn.setRequestProperty("Content-Type",contentType);
        conn.setFixedLengthStreamingMode(start.length+(content==null?0:content.length)+end.length);
        try(OutputStream output=conn.getOutputStream()) {
            output.write(start);
            if(content!=null) output.write(content);
            output.write(end);
        }
    }
    // Only the anonymous availability request can be repeated across the two site hosts.
    private synchronized String route() throws IOException {
        if(selected!=null) return selected;
        for(int i=0;i<HOSTS.length;i++) {
            int index=(preferred+i)%HOSTS.length;
            HttpURLConnection probe=null;
            try {
                probe=open(HOSTS[index],true);
                write(probe,"application/json","{\"action\":\"sync\"}",null,"");
                if(probe.getResponseCode()!=200) continue;
                JSONObject reply=new JSONObject(new String(read(probe.getInputStream(),16384),StandardCharsets.UTF_8));
                if(reply.optBoolean("login")) {
                    preferred=index;
                    selected=HOSTS[index];
                    return selected;
                }
            } catch(Exception ignored) {}
            finally { if(probe!=null) probe.disconnect(); }
        }
        throw new IOException("Нет соединения");
    }
    private synchronized void reset(String host) {
        if(host.equals(selected)) {
            selected=null;
            preferred=(preferred+1)%HOSTS.length;
        }
    }
    private void post(JSONObject fields,String session,byte[] upload,String mime,String name,OutputStream output,boolean binary) throws Exception {
        String endpoint=route();
        HttpURLConnection conn=open(endpoint,false);
        try {
            if(!session.isEmpty()) fields.put("session",session);
            if(upload==null) write(conn,"application/json",fields.toString(),null,"");
            else {
                if(upload.length==0 || upload.length>MAX_FILE) throw new Error(413,"Допустимый размер файла — до 20 МБ");
                String boundary="ssait-"+UUID.randomUUID();
                String prefix="--"+boundary+"\r\nContent-Disposition: form-data; name=\"fields\"\r\n\r\n"+fields+
                    "\r\n--"+boundary+"\r\nContent-Disposition: form-data; name=\"file\"; filename=\""+
                    name.replaceAll("[^\\p{L}\\p{N}_. -]","_")+"\"\r\nContent-Type: "+mime+"\r\n\r\n";
                write(conn,"multipart/form-data; boundary="+boundary,prefix,upload,"\r\n--"+boundary+"--\r\n");
            }
            int code=conn.getResponseCode();
            if(code!=200) {
                String message="Сервер отклонил запрос";
                if(code>=500) reset(endpoint);
                try { message=new JSONObject(new String(read(conn.getErrorStream(),32000),StandardCharsets.UTF_8)).optString("error",message); }
                catch(Exception ignored) {}
                throw new Error(code,message);
            }
            try(InputStream input=conn.getInputStream()) {
                copy(input,output,binary?MAX_FILE:4000000);
            }
        } catch(Error e) { throw e; }
        catch(IOException e) { reset(endpoint); throw e; }
        finally { conn.disconnect(); }
    }
    JSONObject request(String action,JSONObject fields,String session) throws Exception {
        return request(action,fields,session,null,null,null);
    }
    JSONObject request(String action,JSONObject fields,String session,byte[] bytes,String mime,String name) throws Exception {
        ByteArrayOutputStream output=new ByteArrayOutputStream();
        post(fields.put("action",action),session,bytes,mime,name,output,false);
        return new JSONObject(output.toString("UTF-8"));
    }
    void download(JSONObject fields,String session,OutputStream output) throws Exception {
        post(new JSONObject(fields.toString()),session,null,null,null,output,true);
    }
}
