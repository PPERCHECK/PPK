/* Run: CHROMIUM_PATH=/path/to/chromium node --test tests/public-suite.test.cjs */
const test=require('node:test');
const assert=require('node:assert/strict');
const {chromium}=require('playwright');
const {createServer}=require('node:http');
const {readFile}=require('node:fs/promises');
const {resolve,extname}=require('node:path');
const root=resolve(__dirname,'..');
const MIME={'.html':'text/html','.js':'text/javascript','.mjs':'text/javascript','.css':'text/css','.json':'application/json','.webmanifest':'application/manifest+json','.png':'image/png','.svg':'image/svg+xml','.webp':'image/webp','.woff2':'font/woff2'};
let browser,server,url;
test.before(async()=>{
 server=createServer(async(req,res)=>{
  try{let path=new URL(req.url,'http://localhost').pathname;if(path.endsWith('/'))path+='index.html';const file=resolve(root,'.'+path);
   if(!file.startsWith(root+'/')){res.statusCode=404;return res.end();}
   res.setHeader('content-type',MIME[extname(file)]||'application/octet-stream');res.end(await readFile(file));
  }catch{res.statusCode=404;res.end();}
 });
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
 url='http://127.0.0.1:'+server.address().port;
 browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||'/usr/bin/chromium',headless:true,args:['--no-sandbox']});
});
test.after(async()=>{await browser?.close();await new Promise(r=>server?.close(r));});
const paths=['focus','notepad','draw','sound-garden','notes','id'];
for(const width of [1366,390,320])test('standalone services load and fit '+width+'px',async()=>{
 const page=await browser.newPage({viewport:{width,height:900},isMobile:width<500,hasTouch:width<500,serviceWorkers:'block'});
 const errors=[],bad=[];
 page.on('pageerror',e=>errors.push(e.message));page.on('response',r=>{if(r.url().startsWith(url)&&r.status()>=400)bad.push(r.url()+' '+r.status())});
 for(const path of paths){
  await page.goto(url+'/'+path+'/');
  await page.evaluate(()=>document.fonts.ready);
  assert.equal(await page.locator('header .brand').getAttribute('href'),'/');
  assert.equal(await page.locator('header nav a svg').count(),5);
  assert.equal(await page.locator('h1').count(),1);
  assert.ok(await page.locator('h1').isVisible(),path+' title');
  assert.ok(await page.evaluate(()=>!Array.from(document.images).some(im=>!im.complete||!im.naturalWidth)),path+' images');
  assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false,path+' overflow');
  assert.match(await page.locator('body').evaluate(el=>getComputedStyle(el).fontFamily),/Onest/,path+' font');
  if(width===390) {
   await page.locator('.suite-theme').click();
   assert.equal(await page.locator('html').getAttribute('data-theme'),'light',path+' light');
   await page.reload();
   assert.equal(await page.locator('html').getAttribute('data-theme'),'light',path+' theme persisted');
   await page.locator('.suite-theme').click();
  }
 }
 assert.deepEqual(errors,[]);assert.deepEqual(bad,[]);await page.close();
});
test('existing standalone tool data, controls, navigation, and APK links remain available',async()=>{
 const page=await browser.newPage({viewport:{width:1366,height:900},serviceWorkers:'block'});
 await page.goto(url+'/focus/');
 await page.locator('[data-minutes="5"]').click();
 assert.equal(await page.locator('#timer').innerText(),'05:00');
 await page.locator('#focus-task').fill('Работа');
 await page.locator('#timer-toggle').click();
 assert.equal(await page.locator('#timer-toggle').innerText(),'Пауза');
 await page.reload();
 assert.equal(await page.locator('#focus-task').inputValue(),'Работа');
 assert.equal(await page.locator('#timer-toggle').innerText(),'Пауза');
 await page.locator('#timer-reset').click();
 assert.equal(await page.locator('#timer').innerText(),'05:00');
 await page.goto(url+'/notepad/');
 await page.locator('#new-note').click();
 await page.locator('#note-title').fill('Тест');
 await page.locator('#note-body').fill('Сохранить локально');
 await page.reload();
 assert.equal(await page.locator('#note-title').inputValue(),'Тест');
 assert.equal(await page.locator('#note-body').inputValue(),'Сохранить локально');
 await page.goto(url+'/draw/');
 await page.locator('[data-preset="star"]').click();
 assert.ok(await page.locator('#undo').isEnabled());
 const canvas=await page.locator('#pixel-canvas').evaluate(el=>el.toDataURL());
 await page.waitForFunction(()=>document.querySelector('#save-state').textContent==='сохранён на устройстве');
 await page.reload();
 assert.equal(await page.locator('#pixel-canvas').evaluate(el=>el.toDataURL()),canvas);
 await page.goto(url+'/sound-garden/');
 await page.locator('[data-preset="cabin"]').click();
 assert.ok(await page.locator('[data-preset="cabin"]').evaluate(el=>el.classList.contains('active')));
 await page.locator('#sound-toggle').click();
 await page.waitForFunction(()=>document.querySelector('#sound-toggle').getAttribute('aria-pressed')==='true');
 await page.locator('#sound-toggle').click();
 await page.waitForFunction(()=>document.querySelector('#sound-toggle').getAttribute('aria-pressed')==='false');
 await page.goto(url+'/id/');
 assert.ok(await page.locator('form').isVisible());
 assert.equal(await page.locator('input[name=password]').getAttribute('type'),'password');
 await page.goto(url+'/store/');
 assert.ok(await page.locator('a[download="ssait-store.apk"]').isVisible());
 assert.ok(await page.locator('a[download="ssait-messenger.apk"]').isVisible());
 assert.ok(await page.locator('.display img').count()===3);
 await page.locator('header .brand').click();await page.waitForURL(url+'/chat/');
 await page.close();
});
test('standalone tools remain available offline after SSAIT shell is installed',async()=>{
 const context=await browser.newContext({viewport:{width:390,height:900}});
 const page=await context.newPage();
 await page.goto(url+'/');
 await page.waitForFunction(()=>!!navigator.serviceWorker.controller);
 await context.setOffline(true);
 for(const path of ['focus','notepad','draw','sound-garden','notes']){
   await page.goto(url+'/'+path+'/');
   assert.ok(await page.locator('.suite-title').isVisible(),path+' offline title');
   assert.match(await page.locator('body').evaluate(el=>getComputedStyle(el).fontFamily),/Onest/);
   assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);
 }
 await page.goto(url+'/focus/');
 await page.locator('[data-minutes="5"]').click();
 assert.equal(await page.locator('#timer').innerText(),'05:00');
 await context.close();
});

test('original Store presentation and app downloads remain intact on phone and desktop',async()=>{
 for(const width of [1366,390,320]){
  const page=await browser.newPage({viewport:{width,height:900},isMobile:width<500,hasTouch:width<500,serviceWorkers:'block'});
  await page.goto(url+'/store/');
  assert.ok(await page.locator('main.market .display img').count()===3);
  assert.ok(await page.locator('a[download="ssait-store.apk"]').isVisible());
  assert.ok(await page.locator('a[download="ssait-messenger.apk"]').isVisible());
  assert.ok(await page.evaluate(()=>!Array.from(document.images).some(im=>!im.complete||!im.naturalWidth)));
  assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);
  await page.close();
 }
});
