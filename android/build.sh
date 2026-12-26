#!/usr/bin/env bash
set -euo pipefail

root=$(cd "$(dirname "$0")" && pwd)
toolchain=${SSAIT_ANDROID_TOOLS:?Set SSAIT_ANDROID_TOOLS to the toolchain directory}
out=${SSAIT_ANDROID_OUTPUT:-"$root/../store"}
buildtools="$toolchain/android-15"
platform="$toolchain/android-35/android.jar"
signing=${SSAIT_ANDROID_SIGNING:-"$root/.signing"}
mkdir -p "$out" "$signing"
chmod 700 "$signing"
umask 077

if [[ ! -f "$signing/ssait.p12" ]]; then
    [[ -f "$signing/password" ]] || openssl rand -hex 32 > "$signing/password"
    SSAIT_SIGN_PASSWORD=$(cat "$signing/password") keytool -genkeypair -storetype PKCS12 \
      -keystore "$signing/ssait.p12" -storepass:env SSAIT_SIGN_PASSWORD \
      -alias ssait -keyalg RSA -keysize 3072 -validity 10000 -dname 'CN=ssait Android' -noprompt
fi

for app in messenger store; do
    work=$(mktemp -d "$toolchain/build.$app.XXXXXXXX")
    mkdir -p "$work/gen" "$work/classes" "$work/dex" "$work/assets"
    if [[ -d "$root/$app/assets" ]]; then cp -R "$root/$app/assets/." "$work/assets/"; fi
    cp -R "$root/$app/res" "$work/res"
    resources="$work/res"
    mkdir -p "$resources/raw"
    if [[ "$app" == messenger ]]; then
        node "$root/messenger/rtc/build.mjs" "$resources/raw/call_engine.html"
        python3 - "$root/../chat" "$root/../shared/snow.js" "$work/assets" <<'PYTHON'
from pathlib import Path
import sys,shutil,hashlib,json
site=Path(sys.argv[1]);assets=Path(sys.argv[3]);shutil.copytree(site,assets/'site')
(assets/'site-shared').mkdir();shutil.copyfile(sys.argv[2],assets/'site-shared/snow.js')
web=hashlib.sha256()
for name in ['index.html','client.js','style.css','sw.js']:web.update((site/name).read_bytes())
(assets/'native-ui.json').write_text(json.dumps({'web':web.hexdigest()}))
PYTHON
    else
        cp "$out/ssait-messenger.apk" "$resources/raw/messenger_apk.bin"
        python3 - "$root/messenger/AndroidManifest.xml" "$out/ssait-messenger.apk" "$resources/raw/catalog.json" <<'PYTHON'
import hashlib, json, sys, xml.etree.ElementTree as ET
from pathlib import Path
manifest = ET.parse(sys.argv[1]).getroot()
attr = '{http://schemas.android.com/apk/res/android}'
release = dict(versionCode=int(manifest.get(attr+'versionCode')), versionName=manifest.get(attr+'versionName'),
               sha256=hashlib.sha256(Path(sys.argv[2]).read_bytes()).hexdigest(), web='0'*64)
Path(sys.argv[3]).write_text(json.dumps(release))
PYTHON
    fi
    "$buildtools/aapt2" compile --dir "$resources" -o "$work/resources.zip"
    "$buildtools/aapt2" link -I "$platform" --manifest "$root/$app/AndroidManifest.xml" \
      --java "$work/gen" -A "$work/assets" -o "$work/unsigned.apk" "$work/resources.zip"
    classpath=""
    jars=()
    mapfile -d '' -t sources < <(find "$root/$app/src" "$work/gen" -name '*.java' -print0)
    java -jar "$toolchain/ecj.jar" -source 8 -target 8 -proc:none \
      -bootclasspath "$platform:$buildtools/core-lambda-stubs.jar" -classpath "$classpath" -d "$work/classes" "${sources[@]}"
    (cd "$work/classes" && zip -q -r "$work/classes.jar" .)
    "$buildtools/d8" --min-api 26 --lib "$platform" --output "$work/dex" "$work/classes.jar" "${jars[@]}"
    (cd "$work/dex" && zip -q -0 "$work/unsigned.apk" classes*.dex)
    "$buildtools/zipalign" -f 4 "$work/unsigned.apk" "$work/aligned.apk"
    SSAIT_SIGN_PASSWORD=$(cat "$signing/password") "$buildtools/apksigner" sign \
      --ks "$signing/ssait.p12" --ks-key-alias ssait --ks-pass env:SSAIT_SIGN_PASSWORD \
      --v4-signing-enabled false --out "$out/ssait-$app.apk" "$work/aligned.apk"
    "$buildtools/apksigner" verify --verbose "$out/ssait-$app.apk"
    rm -rf "$work"
done
