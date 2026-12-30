package ru.ssait.messenger;

import android.content.Context;
import android.net.Uri;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import java.io.*;
import java.util.*;
import org.json.JSONObject;

/** Serves the shipped client under its normal HTTPS origin, without file:// access. */
final class BundledSite {
    private final Context context;
    private volatile boolean remote;
    BundledSite(Context context,boolean remote){this.context=context;this.remote=remote;}
    void setRemote(boolean value){remote=value;}
    String fingerprint(){
        try(InputStream in=context.getAssets().open("native-ui.json")){
            ByteArrayOutputStream out=new ByteArrayOutputStream();byte[] b=new byte[1024];int n;
            while((n=in.read(b))!=-1)out.write(b,0,n);
            return new JSONObject(out.toString("UTF-8")).optString("web","");
        }catch(Exception e){return "";}
    }
    WebResourceResponse intercept(WebResourceRequest request){
        if(remote||!"GET".equals(request.getMethod()))return null;
        Uri uri=request.getUrl();
        if(!"https".equals(uri.getScheme())||!"ssait.ru".equals(uri.getHost())||(uri.getPort()!=-1&&uri.getPort()!=443))return null;
        String path=uri.getPath(),asset;
        if("/shared/snow.js".equals(path))asset="site-shared/snow.js";
        else if("/chat/".equals(path)||"/chat/index.html".equals(path))asset="site/index.html";
        else if(path!=null&&path.startsWith("/chat/")&&!path.contains("..")&&path.substring(6).matches("[A-Za-z0-9][A-Za-z0-9._-]*"))asset="site/"+path.substring(6);
        else return null;
        try{
            InputStream input=context.getAssets().open(asset);
            String mime=asset.endsWith(".html")?"text/html":asset.endsWith(".js")?"application/javascript":asset.endsWith(".css")?"text/css":asset.endsWith(".svg")?"image/svg+xml":asset.endsWith(".woff2")?"font/woff2":asset.endsWith(".mp3")?"audio/mpeg":asset.endsWith(".webp")?"image/webp":asset.endsWith(".png")?"image/png":asset.endsWith(".webmanifest")?"application/manifest+json":asset.endsWith(".json")?"application/json":"text/plain";
            Map<String,String> headers=new HashMap<>();headers.put("Cache-Control","no-store");headers.put("X-Content-Type-Options","nosniff");
            return new WebResourceResponse(mime,mime.startsWith("text/")||mime.contains("javascript")||mime.contains("json")||mime.contains("svg")?"UTF-8":null,200,"OK",headers,input);
        }catch(IOException missing){return null;}
    }
}
