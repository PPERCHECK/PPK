const test=require('node:test');
const assert=require('node:assert/strict');
const {chromium}=require('playwright');
const {createServer}=require('node:http');
const {readFile}=require('node:fs/promises');
const {resolve,extname}=require('node:path');
const root=resolve(__dirname,'..');
const MIME={'.html':'text/html','.mjs':'text/javascript','.js':'text/javascript','.css':'text/css','.svg':'image/svg+xml','.webp':'image/webp','.woff2':'font/woff2'};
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
async function pageFixture(viewport={width:1366,height:900},view='manual'){
 const page=await browser.newPage({viewport});const requests=[],errors=[];
 page.on('pageerror',e=>errors.push(e.message));
 // A mock official embed ONLY: neither real videos nor music are requested.
 await page.route('https://www.tiktok.com/**',r=>{
  requests.push(r.request().url());
  const u=new URL(r.request().url());
  if(u.pathname==='/embed.js')return r.fulfill({contentType:'text/javascript',body:'const q=document.querySelector(".tiktok-embed");const f=document.createElement("iframe");f.src="https://www.tiktok.com/embed/@"+q.dataset.uniqueId;f.title="Mock official profile";q.append(f);'});
  if(u.pathname.startsWith('/embed/@'))return r.fulfill({contentType:'text/html',body:'<!doctype html><h1>Mock creator recent posts — no media</h1>'});
  return r.fulfill({contentType:'text/html',body:'<!doctype html><meta charset="utf-8"><h1>Mock player — no media</h1><script>window.parent.postMessage({"x-tiktok-player":true,type:"onPlayerReady"},"'+url+'")</script>'});
 });
 await page.route('**/*',r=>r.request().url().startsWith(url)?r.continue():r.request().url().startsWith('https://www.tiktok.com/')?r.fallback():r.abort());
 await page.goto(url+'/ssa-it/');
 await page.waitForFunction(()=>document.getElementById('creator-grid').children.length===3);
 if(view==='manual')await page.locator('[data-view=manual]').click();
 return {page,requests,errors};
}
test('strict URL validation and normalized local storage',async()=>{
 const {parsePost,embedUrl,normalizeState,reminderDue,addUnique}=await import('../ssa-it/core.mjs');
 assert.equal(parsePost(A).url,'https://www.tiktok.com/@demo_one/video/1234567890123456789');
 assert.equal(parsePost(B).type,'photo');
 for(const bad of ['http://www.tiktok.com/@demo/video/123456789012','https://evil.example/@a/video/123456789012','https://www.tiktok.com.evil.example/@a/video/123456789012','https://www.tiktok.com@evil.example/@a/video/123456789012','https://user@www.tiktok.com/@a/video/123456789012','https://www.tiktok.com:8443/@a/video/123456789012','javascript:alert(1)','https://vm.tiktok.com/abc','https://www.tiktok.com/login','https://www.tiktok.com/@abc/video/123','https://www.tiktok.com/@a/video/123456789012/more'])assert.equal(parsePost(bad),null,bad);
 const u=new URL(embedUrl(parsePost(A)));assert.equal(u.origin,'https://www.tiktok.com');assert.equal(u.pathname,'/player/v1/1234567890123456789');assert.equal(u.searchParams.get('autoplay'),'0');
 const st=normalizeState({settings:{theme:'bad',accent:'url(evil)'},queue:[parsePost(A),parsePost(A),{id:'xx',handle:'x',type:'video'}]});
 assert.equal(st.settings.theme,'system');assert.equal(st.settings.accent,'#ff5218');assert.equal(st.queue.length,1);
 assert.equal(addUnique(st.queue,parsePost(B)).length,2);
 const d=new Date(2026,1,1,20,0);assert.equal(reminderDue({reminder:true,reminderTime:'19:00',reminderDay:''},d),'2026-02-01');
 assert.equal(reminderDue({reminder:true,reminderTime:'19:00',reminderDay:'2026-02-01'},d),false);
});
test('desktop: no unsolicited embeds, queue, single official iframe, favorite/history and clear',async()=>{
 const {page,requests,errors}=await pageFixture();
 assert.equal(await page.locator('iframe').count(),0);assert.deepEqual(requests,[]);
 await page.locator('#post-url').fill('https://evil.example/@x/video/1234567890123');
 await page.locator('#post-form button[type=submit]').click();assert.ok(await page.locator('#input-error').isVisible());assert.equal(await page.locator('iframe').count(),0);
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
 await page.locator('#post-url').fill(A);await page.locator('#post-form button[type=submit]').click();
 assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);
 assert.deepEqual(errors,[]);await page.close();
});
test('desktop visual and untrusted postMessage rejected',async()=>{
 const {page,errors}=await pageFixture();
 await page.screenshot({path:'/tmp/ssa-it-desktop.png'});
 await page.locator('#post-url').fill(A);await page.locator('#post-form button[type=submit]').click();
 await page.waitForFunction(()=>document.getElementById('player-status').textContent.includes('готов'));
 const before=await page.locator('#player-status').innerText();
 await page.evaluate(()=>window.dispatchEvent(new MessageEvent('message',{origin:'https://evil.example',source:window,data:{'x-tiktok-player':true,type:'onPlayerError'}})));
 assert.equal(await page.locator('#player-status').innerText(),before);
 await page.screenshot({path:'/tmp/ssa-it-viewer.png'});
 assert.deepEqual(errors,[]);await page.close();
});

test('Сайток naming and public creator feed: no request until consent, safe wrapper, persistence, no profile scraping',async()=>{
 const {parseCreator,normalizeState}=await import('../ssa-it/core.mjs');
 for(const [input,handle] of [['@TikTok','tiktok'],['https://www.tiktok.com/@CreatorPortal?lang=ru','creatorportal'],['test.user','test.user']])assert.equal(parseCreator(input),handle);
 for(const input of ['https://evil.example/@a','https://www.tiktok.com.evil.example/@a','https://user@www.tiktok.com/@a','https://www.tiktok.com/@a/video/123456789012','javascript:alert(1)','@<img>'])assert.equal(parseCreator(input),null,input);
 assert.deepEqual(normalizeState({creators:[]}).creators,[]);
 const {page,requests,errors}=await pageFixture({width:360,height:800},'feed');
 assert.match(await page.title(),/Сайток/);
 await page.screenshot({path:"/tmp/saitok-feed-mobile.png"});
 assert.equal(await page.locator('.creator-card').count(),3);assert.equal(await page.locator('.creator-frame').count(),0);assert.deepEqual(requests,[]);assert.equal(await page.locator('.intro').count(),0);
 assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);
 await page.locator('#creator-input').fill('https://www.tiktok.com.evil.example/@a');await page.locator('#creator-form button').click();
 assert.ok(await page.locator('#creator-error').isVisible());
 await page.locator('#creator-input').fill('@test_public');await page.locator('#creator-form button').click();
 assert.equal(await page.locator('.creator-card').count(),4);assert.deepEqual(requests,[]);
 await page.locator('#feed-enable').click();assert.equal(await page.locator('.creator-frame').count(),4);
 const first=page.locator('.creator-card').first();
 await first.scrollIntoViewIfNeeded();
 await first.locator('iframe[src="https://www.tiktok.com/embed/@tiktok"]').waitFor();
 const provider=first.locator('iframe[src="https://www.tiktok.com/embed/@tiktok"]');
 assert.ok((await provider.getAttribute('sandbox')).includes('allow-same-origin'));
 // TikTok retains its own origin but never gains SSAIT origin/storage access.
 assert.equal(await provider.evaluate(el=>el.contentDocument),null);
 assert.ok(requests.some(r=>r.endsWith('/embed.js')));
 assert.ok(requests.some(r=>r.includes('/embed/@tiktok')));
 await first.locator('.creator-status p').filter({hasText:'Вставка TikTok открыта'}).waitFor();
 const retained=await provider.evaluate(el=>{window._retainedCreator=el;return true;});
 assert.equal(retained,true);
 await page.locator('#creator-input').fill('@second_public');await page.locator('#creator-form button').click();
 assert.equal(await provider.evaluate(el=>window._retainedCreator===el),true);
 await page.locator('[aria-label="Удалить @second_public из Сайтока"]').click();
 await page.locator('[data-view=manual]').click();assert.equal(await page.locator('.creator-frame').count(),0);assert.equal(await page.locator('#manual').isVisible(),true);
 await page.locator('[data-view=feed]').click();assert.equal(await page.locator('.creator-frame').count(),4);
 await page.locator('#feed-disable').click();assert.equal(await page.locator('.creator-frame').count(),0);
 await page.reload();await page.waitForFunction(()=>document.querySelectorAll('.creator-card').length===4);
 assert.equal(await page.locator('.creator-frame').count(),0);
 await page.locator('[aria-label="Удалить @test_public из Сайтока"]').click();assert.equal(await page.locator('.creator-card').count(),3);
 assert.deepEqual(errors,[]);await page.close();
});
test('direct creator wrapper cannot run third-party scripts outside sandbox',async()=>{
 const {page,requests}=await pageFixture({width:360,height:800},'feed');
 await page.goto(url+'/ssa-it/creator-frame.html#tiktok');
 await page.waitForFunction(()=>document.getElementById('status').textContent.includes('Открой профиль'));
 assert.deepEqual(requests,[]);await page.close();
});
test('Сайток is discoverable in public search catalog with SVG icon',async()=>{
 const {searchIndex}=await import('../search/index-data.mjs');const {resultIcon}=await import('../search/icons.mjs');
 for(const q of ['Сайток','saitok','tiktok']){const result=searchIndex(q);assert.ok(result.some(x=>x.id==='saitok'),q);}
 const post=searchIndex('Сайток')[0];assert.equal(post.url,'/ssa-it/');assert.match(resultIcon(post),/<svg/);
});

test('creator bootstrap validates vendor URL, rejects wrong handle, and never leaves pending forever',async()=>{
 const {safeCreatorEmbedUrl}=await import('../ssa-it/core.mjs');
 assert.equal(safeCreatorEmbedUrl('https://www.tiktok.com/embed/@tiktok?unused=1','tiktok'),'https://www.tiktok.com/embed/@tiktok');
 for(const bad of ['https://evil.example/embed/@tiktok','http://www.tiktok.com/embed/@tiktok','https://www.tiktok.com/embed/@wrong','https://user@www.tiktok.com/embed/@tiktok','https://www.tiktok.com/foryou'])assert.equal(safeCreatorEmbedUrl(bad,'tiktok'),null,bad);
 const {page,requests,errors}=await pageFixture({width:360,height:800},'feed');
 await page.route('https://www.tiktok.com/embed.js',r=>r.fulfill({contentType:'text/javascript',body:'/* intentionally stalled official widget */'}));
 await page.clock.install();
 await page.locator('#feed-enable').click();
 const first=page.locator('.creator-card').first();
 await first.scrollIntoViewIfNeeded();await first.locator('.creator-bootstrap').waitFor();
 assert.equal((await first.locator('.creator-bootstrap').getAttribute('sandbox')).includes('allow-same-origin'),false);
 await page.clock.fastForward(14000);
 await first.locator('.creator-status p').filter({hasText:/не ответил|не подтвердил/}).waitFor();
 assert.ok(await first.locator('.creator-retry').isVisible());
 await page.unroute('https://www.tiktok.com/embed.js');
 await first.locator('.creator-retry').click();
 await first.locator('iframe[src="https://www.tiktok.com/embed/@tiktok"]').waitFor();
 assert.ok(requests.some(r=>r.includes('/embed/@tiktok')));
 assert.deepEqual(errors,[]);await page.close();
});
