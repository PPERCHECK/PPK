import {build} from '../../../sites/ssait-chat/node_modules/esbuild/lib/main.js';
import {readFileSync,writeFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {fileURLToPath} from 'node:url';
const local=name=>fileURLToPath(new URL(name,import.meta.url));
const result=await build({
  entryPoints:[local('phone.js')],
  target:'chrome95',bundle:true,format:'iife',minify:true,write:false,legalComments:'inline',
  plugins:[{name:'native-call-transport',setup(build){
    build.onResolve({filter:/^\.\/ui\.js$/},args=>{
      if(/\/(calls|relay)\.js$/.test(args.importer))return {path:local('transport.js')};
    });
  }}],
});
const js=result.outputFiles[0].text.replaceAll('</script','<\\/script');
const hash=createHash('sha256').update(js).digest('base64');
const css=readFileSync(local('../../../chat/style.css'),'utf8').replace(/@font-face\s*\{[^}]*\}/g,'');
const html=`<!doctype html><html lang="ru"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="theme-color" content="#191921">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'sha256-${hash}'; base-uri 'none'; form-action 'none'; style-src 'unsafe-inline'; img-src data:; media-src blob:; worker-src 'none'; connect-src 'none'">
<style>${css}
body {background:#191921; font-family:sans-serif}
#call {width:100vw;height:100vh;max-height:100vh;border:0;border-radius:0;margin:0}
#shrink,#expand,#screen {display:none}
</style></head>
<body><dialog id="modal"></dialog><dialog id="call"></dialog><button id="callBar" hidden></button><div id="toast" hidden></div>
<script>${js}</script></body></html>`;
writeFileSync(process.argv[2],html);
