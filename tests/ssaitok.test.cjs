const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs/promises');
const path=require('node:path');
const {chromium}=require('playwright');
// Original locally generated black silent VP9 fixture, never a TikTok asset.
const silent = 'data:video/webm;base64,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';
const root=path.resolve(__dirname,'../ssaitok');
const uriPath=path.join(root,'bookmarklet.url.txt');
const fixture=`<!doctype html><html data-theme="dark"><head><meta charset="utf-8"><style>
html,body{margin:0;background:#171717;color:#eee;height:100%}main{background:#181818;min-height:100vh}
#feed{height:570px;width:min(580px,100%);overflow-y:scroll;scroll-snap-type:y mandatory}
article{height:570px;scroll-snap-align:start;display:grid;place-items:center}
video{width:280px;height:370px;background:black}#hidden{display:none}
#nav{position:fixed;bottom:2px;left:2px;font-size:12px}
h1,p{font-weight:700}form p{font-weight:700}
</style></head><body><main><h1>Original silent fixture</h1><div id="feed"><article><video id="first" preload="auto" muted src="${silent}"></video></article><article><video id="second" preload="auto" muted src="${silent}"></video></article></div><video id="hidden" preload="none" muted src="${silent}"></video><form><p id="formtext">Official form untouched</p><input id="officialForm" value="untouched"></form><div id="nav"><a href="/foryou">Official home</a><a href="/following">Official following</a></div></main></body></html>`;
function browser(){return chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,headless:true,args:['--no-sandbox','--disable-dev-shm-usage','--autoplay-policy=no-user-gesture-required']});}
async function routing(page){
 const requested=[];
 const mime={'.html':'text/html','.js':'text/javascript','.css':'text/css','.txt':'text/plain','.woff2':'font/woff2'};
 await page.route('**/*',async r=>{
  const u=new URL(r.request().url());requested.push(u.origin+u.pathname);
  if(u.hostname==='www.tiktok.com'||u.hostname==='www.tiktok.com.evil.example'){
   return r.fulfill({contentType:'text/html',body:fixture});
  }
  if(u.hostname==='ssait.ru'&&u.pathname.startsWith('/ssaitok/')){
   const file=path.resolve(root,'.'+u.pathname.slice('/ssaitok'.length).replace(/^\/$/,'/index.html'));
   if(!file.startsWith(root+path.sep))return r.abort();
   try{return r.fulfill({contentType:mime[path.extname(file)]||'application/octet-stream',body:await fs.readFile(file)});}catch{return r.abort();}
  }
  if(u.hostname==='ssait.ru'&&u.pathname.startsWith('/studio/font/'))return r.abort();
  return r.abort();
 });
 return requested;
}
async function invoke(page,uri){
 await page.evaluate(uri=>{
   let a=document.getElementById('run-bm');
   if(!a){a=document.createElement('a');a.id='run-bm';a.textContent='Run test saved bookmark';a.style.position='fixed';a.style.bottom='2px';a.style.right='2px';a.style.zIndex='2147483647';document.body.append(a);}
   a.href=uri;
 },uri);
 await page.locator('#run-bm').click();
}
const toolbar=p=>p.locator('[data-ssaitok-toolbar]');
const btn=(p,a)=>toolbar(p).locator('[data-action='+a+']');
const value=(p,prop)=>p.locator('#first').evaluate((v,prop)=>v[prop],prop);
const wait=(p,fn,args)=>p.waitForFunction(fn,args);
test('launcher exposes the real exact self-contained bookmark and copy/drag guidance',async()=>{
 const b=await browser();
 try{
  const c=await b.newContext({locale:'ru-RU',permissions:['clipboard-read','clipboard-write']});const p=await c.newPage();await routing(p);
  await p.goto('https://ssait.ru/ssaitok/');
  const uri=(await fs.readFile(uriPath,'utf8')).trim();
  assert.ok(uri.startsWith('javascript:'));assert.ok(uri.length<100000);
  assert.equal(await p.locator('#install').getAttribute('href'),uri);
  assert.equal(await p.locator('#install').getAttribute('draggable'),'true');
  await p.locator('#install').click();assert.equal(await toolbar(p).count(),0);
  assert.match(await p.locator('#install-help').textContent(),/Перетащи/);
  await p.locator('#copy').click();await p.waitForFunction(()=>document.querySelector('#install-help').textContent.includes('скопирован'));
  assert.equal(await p.evaluate(()=>navigator.clipboard.readText()),uri);
  assert.equal(await p.getByRole('link',{name:'Открыть TikTok'}).getAttribute('href'),'https://www.tiktok.com/');
  for(const width of [320,390,850,1040]){
    await p.setViewportSize({width,height:820});
    assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'launcher overflow at '+width);
  }
  const src=await fs.readFile(path.join(root,'bookmarklet.js'),'utf8');
  assert.doesNotMatch(src,/\b(?:fetch|XMLHttpRequest|WebSocket|localStorage|sessionStorage|document\.cookie)\s*\(/);
 }finally{await b.close()}
});
test('exact bookmarklet executes on intercepted official top-level fixture and restores page',async()=>{
 const b=await browser();
 try{
  const p=await b.newPage({viewport:{width:1040,height:820},locale:'ru-RU'});const requests=await routing(p);
  const errors=[];p.on('pageerror',e=>errors.push(e.message));p.on('dialog',d=>d.dismiss());
  const uri=(await fs.readFile(uriPath,'utf8')).trim();
  await p.goto('https://www.tiktok.com/foryou');
  await p.locator('#first').evaluate(v=>v.load());
  await wait(p,()=>document.querySelector('#first').readyState>=2);
  const before=await p.evaluate(()=>getComputedStyle(document.body).backgroundColor);
  await invoke(p,uri);await toolbar(p).waitFor();
  assert.equal(await p.evaluate(()=>getComputedStyle(document.body).backgroundColor),'rgb(16, 25, 16)');
  assert.equal(await p.locator('h1').evaluate(e=>getComputedStyle(e).fontWeight),'400');
  assert.equal(await p.locator('#formtext').evaluate(e=>getComputedStyle(e).fontWeight),'700');
  assert.equal(await p.locator('#officialForm').inputValue(),'untouched');
  assert.equal(await btn(p,'play').isEnabled(),true);
  await btn(p,'play').click();await wait(p,()=>!document.querySelector('#first').paused);
  await btn(p,'play').click();await wait(p,()=>document.querySelector('#first').paused);
  assert.equal(await value(p,'muted'),true);await btn(p,'volume').click();assert.equal(await value(p,'muted'),false);
  assert.equal(await p.locator('#hidden').evaluate(v=>v.muted),true);
  await btn(p,'settings').click();assert.equal(await toolbar(p).locator('.settings').isVisible(),true);
  await toolbar(p).locator('.slider').fill('40');assert.ok(Math.abs((await value(p,'volume'))-.4)<.001);
  await toolbar(p).locator('.appearance').uncheck();assert.equal(await p.evaluate(()=>getComputedStyle(document.body).backgroundColor),before);
  await toolbar(p).locator('.appearance').check();assert.equal(await p.evaluate(()=>getComputedStyle(document.body).backgroundColor),'rgb(16, 25, 16)');
  const pipSupported=await p.evaluate(()=>Boolean(document.pictureInPictureEnabled&&typeof document.querySelector('#first').requestPictureInPicture==='function'));
  assert.equal(await btn(p,'pip').isEnabled(),pipSupported);
  await p.keyboard.press('Escape');assert.equal(await toolbar(p).locator('.settings').isVisible(),false);
  await btn(p,'next').click();await wait(p,()=>document.querySelector('#feed').scrollTop>500);
  await btn(p,'prev').click();await wait(p,()=>document.querySelector('#feed').scrollTop<10);
  await p.keyboard.press('Control+k');assert.equal(await toolbar(p).locator('.palette').isVisible(),true);
  await p.keyboard.press('Escape');assert.equal(await toolbar(p).locator('.palette').isVisible(),false);
  await btn(p,'collapse').click();assert.equal(await toolbar(p).locator('.bar').isVisible(),false);
  await btn(p,'expand').click();assert.equal(await toolbar(p).locator('.bar').isVisible(),true);
  for(const width of [390,470,800,1040]){
    await p.setViewportSize({width,height:820});
    const box=await toolbar(p).locator('.bar').boundingBox();
    assert.ok(box.x>=0&&box.x+box.width<=width,'toolbar overflow '+width);
  }
  await invoke(p,uri);await toolbar(p).waitFor({state:'detached'});
  assert.equal(await p.evaluate(()=>getComputedStyle(document.body).backgroundColor),before);
  assert.equal(await p.locator('h1').evaluate(e=>getComputedStyle(e).fontWeight),'700');
  await invoke(p,uri);await toolbar(p).waitFor();
  await p.evaluate(()=>history.pushState({},'','/login'));
  await toolbar(p).waitFor({state:'detached'});
  assert.equal(await p.locator('#officialForm').inputValue(),'untouched');
  assert.ok(requests.every(x=>x.startsWith('https://www.tiktok.com/')),'unexpected network request '+requests.join(','));
  assert.deepEqual(errors,[]);
 }finally{await b.close()}
});
test('input flows use only official search and profile routes; auth and lookalike domains rejected',async()=>{
 const b=await browser();
 try{
  const p=await b.newPage({viewport:{width:1040,height:820}});await routing(p);let dialogs=[];p.on('dialog',d=>{dialogs.push(d.message());d.dismiss()});
  const uri=(await fs.readFile(uriPath,'utf8')).trim();
  await p.goto('https://www.tiktok.com/foryou');await invoke(p,uri);await toolbar(p).waitFor();
  await btn(p,'search').click();await toolbar(p).locator('input[type=search]').fill('@sait_demo');
  await Promise.all([p.waitForURL('https://www.tiktok.com/@sait_demo'),toolbar(p).locator('form button[type=submit]').click()]);
  assert.equal(await toolbar(p).count(),0);await invoke(p,uri);await toolbar(p).waitFor();
  await btn(p,'search').click();await toolbar(p).locator('input[type=search]').fill('игры & cats');
  await Promise.all([p.waitForURL(u=>u.pathname==='/search'),toolbar(p).locator('form button[type=submit]').click()]);
  assert.equal(new URL(p.url()).searchParams.get('q'),'игры & cats');
  await invoke(p,uri);await toolbar(p).waitFor();
  await Promise.all([p.waitForURL('https://www.tiktok.com/login'),btn(p,'profile').click()]);
  assert.equal(await toolbar(p).count(),0);await Promise.all([p.waitForEvent('dialog'),invoke(p,uri)]);assert.equal(await toolbar(p).count(),0);
  assert.match(dialogs.at(-1),/зарегистрируйтесь/);assert.equal(await p.locator('#officialForm').inputValue(),'untouched');
  await p.goto('https://www.tiktok.com.evil.example/foryou');await p.evaluate(()=>{window.fakeCallbackRan=false;window[Symbol.for('ssaitok.browser.v1')]={dispose(){window.fakeCallbackRan=true}}});await Promise.all([p.waitForEvent('dialog'),invoke(p,uri)]);assert.equal(await toolbar(p).count(),0);
  assert.match(dialogs.at(-1),/официальный сайт/);assert.equal(await p.evaluate(()=>window.fakeCallbackRan),false);
 }finally{await b.close()}
});
test('registration goes only to official TikTok, and restrictive CSS policy leaves no broken toolbar',async()=>{
 const b=await browser();
 try{
  const p=await b.newPage({viewport:{width:1040,height:820}});await routing(p);p.on('dialog',d=>d.dismiss());
  const uri=(await fs.readFile(uriPath,'utf8')).trim();
  await p.goto('https://www.tiktok.com/foryou');await invoke(p,uri);await toolbar(p).waitFor();
  await btn(p,'search').click();
  await Promise.all([p.waitForURL('https://www.tiktok.com/signup'),toolbar(p).locator('[data-go="/signup"]').click()]);
  assert.equal(await toolbar(p).count(),0);
  assert.equal(await p.locator('#officialForm').inputValue(),'untouched');
  const restricted=await b.newPage();
  restricted.on('dialog',d=>d.dismiss());
  await restricted.route('**/*',r=>r.fulfill({contentType:'text/html',headers:{'Content-Security-Policy':"default-src 'none'; script-src 'unsafe-inline'; style-src 'none'; media-src data:"},body:fixture}));
  await restricted.goto('https://www.tiktok.com/foryou');
  await invoke(restricted,uri);
  await restricted.waitForTimeout(100);
  assert.equal(await toolbar(restricted).count(),0);
  assert.equal(await restricted.locator('#officialForm').inputValue(),'untouched');
 }finally{await b.close()}
});
test('old entry redirects to launcher; preserved creators retain CSS, core and settings',async()=>{
 const b=await browser();
 try{
  const p=await b.newPage({viewport:{width:1040,height:820}});
  const visited=[], errors=[];
  p.on('pageerror',e=>errors.push(e.message));
  await p.route('**/*',async r=>{
    const u=new URL(r.request().url());if(u.hostname!=='ssait.ru')return r.abort();
    const prefix=u.pathname.startsWith('/ssa-it/')?'ssa-it':u.pathname.startsWith('/ssaitok/')?'ssaitok':null;
    if(!prefix)return r.abort();
    const local=path.resolve(__dirname,'..',prefix,'.'+u.pathname.slice(prefix.length+1).replace(/^\/$/,'/index.html'));
    const ext=path.extname(local),type=({'.html':'text/html','.js':'text/javascript','.mjs':'text/javascript','.css':'text/css','.txt':'text/plain'})[ext];
    if(!type)return r.abort();
    try{const body=await fs.readFile(local);visited.push(u.pathname);return r.fulfill({contentType:type,body});}catch{return r.abort();}
  });
  await p.goto('https://ssait.ru/ssa-it/');
  await p.waitForURL('https://ssait.ru/ssaitok/');
  assert.equal(await p.locator('#install').getAttribute('href'),(await fs.readFile(uriPath,'utf8')).trim());
  await p.getByRole('link',{name:'Старый каталог публичных авторов'}).click();await p.waitForURL('https://ssait.ru/ssa-it/creators.html');
  await p.locator('#settings-open').click();
  assert.equal(await p.locator('#settings').evaluate(el=>el.open),true);
  assert.ok(visited.includes('/ssa-it/app.mjs'));assert.ok(visited.includes('/ssa-it/core.mjs'));assert.ok(visited.includes('/ssa-it/style.css'));
  await p.locator('#settings-close').click();
  assert.equal(await p.locator('#settings').evaluate(el=>el.open),false);
  assert.deepEqual(errors,[]);
 }finally{await b.close()}
});
