const test=require('node:test');
const assert=require('node:assert/strict');
const {chromium}=require('playwright');
const {createServer}=require('node:http');
const {readFile}=require('node:fs/promises');
const {resolve,extname}=require('node:path');
const root=resolve(__dirname,'..');
const MIME={'.html':'text/html','.mjs':'text/javascript','.css':'text/css','.svg':'image/svg+xml','.webp':'image/webp','.woff2':'font/woff2'};
let browser,server,url;
const A='https://www.tiktok.com/@demo_one/video/1234567890123456789?unused=1';
const B='https://www.tiktok.com/@demo_two/photo/2234567890123456789';
test.before(async()=>{
 server=createServer(async(req,res)=>{try{
  let path=new URL(req.url,'http://localhost').pathname;if(path.endsWith('/'))path+='index.html';
  const file=resolve(root,'.'+path);if(!file.startsWith(root+'/'))throw Error();
  res.setHeader('content-type',MIME[extname(file)]||'application/octet-stream');res.end(await readFile(file));
 }catch{res.statusCode=404;res.end();}});
 await new Promise(r=>server.listen(0,'127.0.0.1',r));url='http://127.0.0.1:'+server.address().port;
 browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||'/tmp/chromium',headless:true,args:['--no-sandbox']});
});
test.after(async()=>{await browser?.close();await new Promise(r=>server?.close(r));});
async function pageFixture(viewport={width:1366,height:900}){
 const page=await browser.newPage({viewport,serviceWorkers:'block'});const requests=[],errors=[];
 page.on('pageerror',e=>errors.push(e.message));
 // A mock official embed ONLY: neither real videos nor music are requested.
 await page.route('https://www.tiktok.com/**',r=>{
  requests.push(r.request().url());
  return r.fulfill({contentType:'text/html',body:'<!doctype html><meta charset="utf-8"><h1>Mock player — no media</h1><script>window.parent.postMessage({"x-tiktok-player":true,type:"onPlayerReady"},"'+url+'")</script>'});
 });
 await page.route('**/*',r=>r.request().url().startsWith(url)?r.continue():r.request().url().startsWith('https://www.tiktok.com/')?r.fallback():r.abort());
 await page.goto(url+'/ssa-it/');
 await page.waitForFunction(()=>document.getElementById('item-count').textContent==='0');
 return {page,requests,errors};
}
test('strict URL validation and normalized local storage',async()=>{
 const {parsePost,embedUrl,normalizeState,reminderDue,addUnique}=await import('../ssa-it/core.mjs');
 assert.equal(parsePost(A).url,'https://www.tiktok.com/@demo_one/video/1234567890123456789');
 assert.equal(parsePost(B).type,'photo');
 for(const bad of ['http://www.tiktok.com/@demo/video/123456789012','https://evil.example/@a/video/123456789012','https://www.tiktok.com.evil.example/@a/video/123456789012','https://www.tiktok.com@evil.example/@a/video/123456789012','https://user@www.tiktok.com/@a/video/123456789012','https://www.tiktok.com:8443/@a/video/123456789012','javascript:alert(1)','https://vm.tiktok.com/abc','https://www.tiktok.com/login','https://www.tiktok.com/@abc/video/123','https://www.tiktok.com/@a/video/123456789012/more'])assert.equal(parsePost(bad),null,bad);
 const u=new URL(embedUrl(parsePost(A)));assert.equal(u.origin,'https://www.tiktok.com');assert.equal(u.pathname,'/player/v1/1234567890123456789');assert.equal(u.searchParams.get('autoplay'),'0');
 const st=normalizeState({settings:{theme:'bad',accent:'url(evil)'},queue:[parsePost(A),parsePost(A),{id:'xx',handle:'x',type:'video'}]});
 assert.equal(st.settings.theme,'sky');assert.equal(st.settings.accent,'#ff5218');assert.equal(st.queue.length,1);
 assert.equal(addUnique(st.queue,parsePost(B)).length,2);
 const d=new Date(2026,1,1,20,0);assert.equal(reminderDue({reminder:true,reminderTime:'19:00',reminderDay:''},d),'2026-02-01');
 assert.equal(reminderDue({reminder:true,reminderTime:'19:00',reminderDay:'2026-02-01'},d),false);
});
test('desktop: no unsolicited embeds, queue, single official iframe, favorite/history and clear',async()=>{
 const {page,requests,errors}=await pageFixture();
 assert.equal(await page.locator('iframe').count(),0);assert.deepEqual(requests,[]);
 await page.locator('#post-url').fill('https://evil.example/@x/video/1234567890123');
 await page.locator('button[type=submit]').click();assert.ok(await page.locator('#input-error').isVisible());assert.equal(await page.locator('iframe').count(),0);
 await page.locator('#post-url').fill(A);await page.locator('#add-queue').click();
 await page.locator('#post-url').fill(B);await page.locator('#add-queue').click();
 assert.equal(await page.locator('.item').count(),2);assert.deepEqual(requests,[]);
 await page.locator('.item-play').first().click();await page.locator('#tiktok-player').waitFor();
 assert.equal(new URL(await page.locator('#tiktok-player').getAttribute('src')).pathname,'/player/v1/1234567890123456789');
 await page.waitForFunction(()=>document.getElementById('player-status').textContent.includes('готов'));
 await page.locator('#favorite').click();assert.equal(await page.locator('#favorite').getAttribute('aria-pressed'),'true');
 await page.locator('#next').click();assert.equal(await page.locator('iframe').count(),1);
 assert.equal(new URL(await page.locator('iframe').getAttribute('src')).pathname,'/player/v1/2234567890123456789');
 await page.locator('#previous').click();assert.equal(new URL(await page.locator('iframe').getAttribute('src')).pathname,'/player/v1/1234567890123456789');
 await page.locator('#close-player').click();assert.equal(await page.locator('iframe').count(),0);
 await page.locator('[data-tab=history]').click();assert.equal(await page.locator('.item').count(),2);
 await page.locator('[data-tab=favorites]').click();assert.equal(await page.locator('.item').count(),1);
 await page.reload();assert.equal(await page.locator('iframe').count(),0);assert.equal(await page.locator('.item').count(),2);
 await page.locator('[data-tab=favorites]').click();assert.equal(await page.locator('.item').count(),1);
 await page.locator('.item-remove').click();assert.equal(await page.locator('.item').count(),0);
 assert.ok(requests.every(r=>new URL(r).origin==='https://www.tiktok.com'&&new URL(r).pathname.startsWith('/player/v1/')));
 assert.deepEqual(errors,[]);await page.close();
});
test('mobile: presentation, native links, local reminder, settings persistent and no overflow',async()=>{
 const {page,requests,errors}=await pageFixture({width:360,height:800});
 await page.screenshot({path:'/tmp/ssa-it-mobile.png'});
 assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);
 assert.equal(await page.locator('a').filter({hasText:'Регистрация'}).getAttribute('href'),'https://www.tiktok.com/signup');
 assert.equal(await page.locator('a').filter({hasText:'Вход'}).getAttribute('href'),'https://www.tiktok.com/login');
 await page.locator('#settings-open').click();assert.ok(await page.locator('#settings').isVisible());
 assert.ok((await page.locator('#settings').innerText()).includes('Сделано полностью на дизайне SSA IT'));
 await page.locator('#theme').selectOption('amoled');await page.locator('#mode').selectOption('focus');
 assert.equal(await page.locator('html').getAttribute('data-theme'),'amoled');
 assert.equal(await page.locator('html').getAttribute('data-mode'),'focus');
 await page.locator('#reminder').check();await page.locator('#reminder-time').fill('00:00');await page.locator('#reminder-time').dispatchEvent('change');
 await page.locator('#settings-done').click();assert.ok(await page.locator('#reminder-banner').isVisible());
 await page.locator('#reminder-dismiss').click();assert.equal(await page.locator('#reminder-banner').isVisible(),false);
 await page.reload();assert.equal(await page.locator('html').getAttribute('data-theme'),'amoled');
 assert.ok(await page.locator('#reminder-banner').isHidden());assert.equal(await page.locator('iframe').count(),0);assert.deepEqual(requests,[]);
 await page.locator('#post-url').fill(A);await page.locator('button[type=submit]').click();
 assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);
 assert.deepEqual(errors,[]);await page.close();
});
test('desktop visual and untrusted postMessage rejected',async()=>{
 const {page,errors}=await pageFixture();
 await page.screenshot({path:'/tmp/ssa-it-desktop.png'});
 await page.locator('#post-url').fill(A);await page.locator('button[type=submit]').click();
 await page.waitForFunction(()=>document.getElementById('player-status').textContent.includes('готов'));
 const before=await page.locator('#player-status').innerText();
 await page.evaluate(()=>window.dispatchEvent(new MessageEvent('message',{origin:'https://evil.example',source:window,data:{'x-tiktok-player':true,type:'onPlayerError'}})));
 assert.equal(await page.locator('#player-status').innerText(),before);
 await page.screenshot({path:'/tmp/ssa-it-viewer.png'});
 assert.deepEqual(errors,[]);await page.close();
});
