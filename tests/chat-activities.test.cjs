/* Run: node --test tests/chat-activities.test.cjs (requires Playwright + Chromium). */
const test=require('node:test');
const assert=require('node:assert/strict');
const {chromium}=require('playwright');
const {createServer}=require('node:http');
const {readFile}=require('node:fs/promises');
const {join,resolve,extname}=require('node:path');
const root=resolve(__dirname,'..');
const MIME={'.html':'text/html','.js':'text/javascript','.mjs':'text/javascript','.css':'text/css','.json':'application/json','.webmanifest':'application/manifest+json','.png':'image/png','.svg':'image/svg+xml','.webp':'image/webp','.woff2':'font/woff2'};
let browser,server,url;
test.before(async()=>{
 server=createServer(async(req,res)=>{
  try{
   let path=new URL(req.url,'http://localhost').pathname;
   if(path==='/fixture'){res.setHeader('content-type','text/html');return res.end('<!doctype html><meta charset="UTF-8"><link rel="stylesheet" href="/chat/style.css"><div id="a" class="callLayout"><div class="callFoot"></div></div><div id="b" class="callLayout"><div class="callFoot"></div></div>');}
   if(path.endsWith('/'))path+='index.html';
   const file=resolve(root,'.'+path);
   if(!file.startsWith(root+'/')){res.statusCode=404;return res.end();}
   res.setHeader('content-type',MIME[extname(file)]||'application/octet-stream');
   res.end(await readFile(file));
  }catch{res.statusCode=404;res.end();}
 });
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
 url='http://127.0.0.1:'+server.address().port;
 browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||'/usr/bin/chromium',headless:true,args:['--no-sandbox','--autoplay-policy=no-user-gesture-required']});
});
test.after(async()=>{await browser?.close();await new Promise(r=>server?.close(r));});
test('existing chat entry renders login or safe network state without module errors',async()=>{
 const page=await browser.newPage({serviceWorkers:'block'});
 const errors=[];page.on('pageerror',e=>errors.push(e.message));
 await page.route('https://**/*',route=>route.abort());
 await page.goto(url+'/chat/');
 await page.waitForTimeout(1000);
 assert.equal(await page.locator('#root').count(),1);
 assert.ok(await page.locator('#root').innerText());
 assert.deepEqual(errors,[]);
 await page.close();
});
test('board strokes, clear and synced watch video across two clients',async()=>{
 const page=await browser.newPage({viewport:{width:390,height:844}});
 await page.goto(url+'/fixture');
 await page.evaluate(async()=>{
  const {mountCallActivities}=await import('/chat/call-activities.mjs');
  const rooms=new Map(),events={DataReceived:'data',ParticipantConnected:'join',ParticipantDisconnected:'leave'};
  class MockRoom{
   constructor(identity){this.identity=identity;this.handlers=new Map();this.remoteParticipants=new Map();rooms.set(identity,this);
    this.localParticipant={identity,publishData:async(data,options)=>{
     for(const [id,room] of rooms)if(id!==identity&&(!options.destinationIdentities||options.destinationIdentities.includes(id))){
      queueMicrotask(()=>room.emit('data',data,{identity},0,options.topic));
     }
    }};
   }
   on(event,handler){if(!this.handlers.has(event))this.handlers.set(event,new Set());this.handlers.get(event).add(handler);}
   off(event,handler){this.handlers.get(event)?.delete(handler);}
   emit(event,...args){for(const h of this.handlers.get(event)||[])h(...args);}
  }
  const a=new MockRoom('a'),b=new MockRoom('b');
  a.remoteParticipants.set('b',{identity:'b'});b.remoteParticipants.set('a',{identity:'a'});
  const mediaCanvas=document.createElement('canvas');mediaCanvas.width=64;mediaCanvas.height=64;
  const mediaCtx=mediaCanvas.getContext('2d');const stream=mediaCanvas.captureStream(10);
  const rec=new MediaRecorder(stream,{mimeType:'video/webm'}),chunks=[];
  rec.ondataavailable=e=>chunks.push(e.data);
  const blobPromise=new Promise(r=>rec.onstop=()=>r(new Blob(chunks,{type:'video/webm'})));
  rec.start();let frame=0;const animation=setInterval(()=>{mediaCtx.fillStyle=frame++%2?'red':'blue';mediaCtx.fillRect(0,0,64,64);},100);
  await new Promise(r=>setTimeout(r,1600));clearInterval(animation);rec.stop();const blob=await blobPromise;stream.getTracks().forEach(x=>x.stop());
  window.fetches={a:0,b:0};
  const options=id=>({room:rooms.get(id),events,container:document.querySelector('#'+id+' .callFoot'),chatId:15,listVideos:async()=>[{id:123,kind:'video',filename:'Тестовое видео',size:blob.size}],fetchVideo:async()=>{window.fetches[id]++;return blob;}});
  window.activities={a:mountCallActivities(options('a')),b:mountCallActivities(options('b'))};
 });
 await page.getByRole('button',{name:'Доска',exact:true}).first().click();
 await page.locator('#b').getByRole('button',{name:'Доска',exact:true}).click();
 await page.evaluate(()=>{const canvas=document.querySelector('#a canvas');canvas.setPointerCapture=()=>{};const r=canvas.getBoundingClientRect();const point=(type,x,y)=>canvas.dispatchEvent(new PointerEvent(type,{bubbles:true,isPrimary:true,pointerId:1,button:0,clientX:r.left+r.width*x,clientY:r.top+r.height*y}));point('pointerdown',.2,.3);point('pointermove',.5,.3);point('pointerup',.5,.3);});
 await page.waitForTimeout(100);
 const pixels=await page.evaluate(()=>['#a canvas','#b canvas'].map(q=>Array.from(document.querySelector(q).getContext('2d').getImageData(350,225,1,1).data)));
 assert.deepEqual(pixels[0],pixels[1]);assert.notDeepEqual(pixels[1],[242,244,249,255]);
 page.once('dialog',d=>d.accept());await page.locator('#a').getByRole('button',{name:'Очистить всем'}).click();await page.waitForTimeout(100);
 assert.deepEqual(await page.locator('#b canvas').evaluate(c=>Array.from(c.getContext('2d').getImageData(350,225,1,1).data)),[242,244,249,255]);
 await page.locator('#a').getByRole('button',{name:'Смотреть вместе'}).click();
 await page.locator('#a').getByRole('button',{name:'Начать просмотр'}).click();
 await page.waitForTimeout(100);assert.equal(await page.evaluate(()=>fetches.b),0);
 await page.locator('#b').getByRole('button',{name:'Смотреть вместе •'}).click();
 await page.locator('#b').getByRole('button',{name:'Присоединиться'}).click();
 await page.waitForTimeout(100);
 await page.locator('#a video').evaluate(v=>v.play());
 await page.waitForTimeout(250);
 assert.equal(await page.locator('#b video').evaluate(v=>v.paused),false);
 await page.locator('#a video').evaluate(v=>v.pause());await page.waitForTimeout(100);
 assert.equal(await page.locator('#b video').evaluate(v=>v.paused),true);
 await page.locator('#a').getByRole('button',{name:'Завершить просмотр'}).click();
 await page.waitForTimeout(100);
 assert.equal(await page.locator('#b video').evaluate(v=>v.hasAttribute('src')),false);
 await page.evaluate(()=>Object.values(activities).forEach(x=>x.dispose()));
 assert.equal(await page.locator('.callActivities').count(),0);
 await page.close();
});
test('voice transcription passes decoded audio track to local speech API and never requests mic',async()=>{
 const page=await browser.newPage();await page.goto(url+'/fixture');
 await page.evaluate(async()=>{
  document.querySelector('#a').innerHTML='<select id="voiceTranscriptLanguage"></select><p id="voiceTranscriptStatus"></p><textarea id="voiceTranscriptText"></textarea><button id="voiceTranscriptStart">Начать</button><button id="voiceTranscriptInstall">Пакет</button><button id="voiceTranscriptCancel">Стоп</button><button id="voiceTranscriptCopy">Копировать</button>';
  window.micCalls=0;navigator.mediaDevices.getUserMedia=()=>{window.micCalls++;throw Error('mic used');};
  class Speech{
   static async available(opts){if(!opts.processLocally)throw Error('cloud recognition');return 'available';}
   constructor(){this.processLocally=false;}
   start(track){if(!this.processLocally||track.kind!=='audio'||track.readyState!=='live')throw Error('track not supplied');window.trackPassed=true;this.onstart();setTimeout(()=>{if(this.onresult){const results=[Object.assign([{transcript:'Привет, SSAIT!'}],{isFinal:true})];this.onresult({results});this.onend();}},100);}
   abort(){} stop(){this.onend?.();}
  }
  window.SpeechRecognition=Speech;
  const sampleRate=8000,duration=.5,len=sampleRate*duration;const data=new ArrayBuffer(44+len*2),view=new DataView(data);
  const ascii=(offset,s)=>[...s].forEach((ch,i)=>view.setUint8(offset+i,ch.charCodeAt(0)));
  ascii(0,'RIFF');view.setUint32(4,data.byteLength-8,true);ascii(8,'WAVEfmt ');view.setUint32(16,16,true);view.setUint16(20,1,true);view.setUint16(22,1,true);view.setUint32(24,sampleRate,true);view.setUint32(28,sampleRate*2,true);view.setUint16(32,2,true);view.setUint16(34,16,true);ascii(36,'data');view.setUint32(40,len*2,true);
  const {mountVoiceTranscript}=await import('/chat/voice-transcript.mjs');
  window.disposeTranscript=mountVoiceTranscript({container:document.querySelector('#a'),fetchAudio:async()=>new Blob([data],{type:'audio/wav'})});
 });
 await page.getByRole('button',{name:'Начать'}).click();
 await page.waitForTimeout(400);
 assert.equal(await page.locator('#voiceTranscriptText').inputValue(),'Привет, SSAIT!');
 assert.equal(await page.evaluate(()=>trackPassed),true);
 assert.equal(await page.evaluate(()=>micCalls),0);
 await page.evaluate(()=>disposeTranscript());await page.close();
});
