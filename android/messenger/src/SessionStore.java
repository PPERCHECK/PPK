package ru.ssait.messenger;

import android.content.SharedPreferences;
import android.security.keystore.KeyGenParameterSpec;
import android.security.keystore.KeyProperties;
import android.util.Base64;
import java.security.KeyStore;
import java.nio.charset.StandardCharsets;
import javax.crypto.Cipher;
import javax.crypto.KeyGenerator;
import javax.crypto.SecretKey;
import javax.crypto.spec.GCMParameterSpec;

final class SessionStore {
    private static final String ALIAS="ssait.account.v1";

    private static SecretKey key() throws Exception {
        KeyStore store=KeyStore.getInstance("AndroidKeyStore");
        store.load(null);
        if(store.containsAlias(ALIAS)) return (SecretKey)store.getKey(ALIAS,null);
        KeyGenerator generator=KeyGenerator.getInstance("AES","AndroidKeyStore");
        generator.init(new KeyGenParameterSpec.Builder(ALIAS,
            KeyProperties.PURPOSE_ENCRYPT | KeyProperties.PURPOSE_DECRYPT)
            .setBlockModes(KeyProperties.BLOCK_MODE_GCM)
            .setEncryptionPaddings(KeyProperties.ENCRYPTION_PADDING_NONE).build());
        return generator.generateKey();
    }
    static void clear(SharedPreferences prefs) {
        prefs.edit().remove("session").remove("sessionBlob").remove("sessionIV").apply();
    }
    static void save(SharedPreferences prefs,String session) throws Exception {
        put(prefs,"session",session);
    }
    static void put(SharedPreferences prefs,String name,String value) throws Exception {
        if(value.isEmpty()){
            prefs.edit().remove(name).remove(name+"IV").remove(name+"Blob").apply();
            return;
        }
        Cipher cipher=Cipher.getInstance("AES/GCM/NoPadding");
        cipher.init(Cipher.ENCRYPT_MODE,key());
        if(!name.equals("session")) cipher.updateAAD(name.getBytes(StandardCharsets.UTF_8));
        byte[] encrypted=cipher.doFinal(value.getBytes(StandardCharsets.UTF_8));
        prefs.edit().remove(name).putString(name+"Blob",Base64.encodeToString(encrypted,Base64.NO_WRAP))
            .putString(name+"IV",Base64.encodeToString(cipher.getIV(),Base64.NO_WRAP)).apply();
    }
    static String read(SharedPreferences prefs) { return get(prefs,"session"); }
    static String get(SharedPreferences prefs,String name) {
        try {
            String legacy=prefs.getString(name,"");
            if(!legacy.isEmpty()) { put(prefs,name,legacy); return legacy; }
            if(!prefs.contains(name+"Blob")) return "";
            Cipher cipher=Cipher.getInstance("AES/GCM/NoPadding");
            cipher.init(Cipher.DECRYPT_MODE,key(),new GCMParameterSpec(128,
                Base64.decode(prefs.getString(name+"IV",""),Base64.NO_WRAP)));
            if(!name.equals("session")) cipher.updateAAD(name.getBytes(StandardCharsets.UTF_8));
            return new String(cipher.doFinal(Base64.decode(prefs.getString(name+"Blob",""),Base64.NO_WRAP)),StandardCharsets.UTF_8);
        } catch(Exception unavailable) {
            if(name.equals("session")) clear(prefs);
            return "";
        }
    }
}
