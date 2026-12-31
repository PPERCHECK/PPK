/* Run: CHROMIUM_PATH=/path/to/chromium node --test tests/search.test.cjs */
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
test('public search indexes current catalog, matches title, alias, multiword and typo',async()=>{
 const {index,searchIndex}=await import('../search/index-data.mjs');
 assert.ok(index.length>=36);
 assert.equal(new Set(index.map(x=>x.url)).size,index.length);
 assert.ok(index.every(x=>x.url.startsWith('/')&&!x.url.startsWith('//')&&!/apanel|room=|session/i.test(x.url)));
 assert.equal(searchIndex('фото в PDF')[0].id,'pdf');
 assert.equal(searchIndex('Мессенджер')[0].id,'messenger');
 assert.equal(searchIndex('фотаредактор')[0].id,'photo');
 assert.equal(searchIndex('кьюар')[0].id,'qr');
 assert.equal(searchIndex('Python')[0].id,'assistant');
 assert.ok(searchIndex('игра','Игры').every(x=>x.category==='Игры'));
 assert.deepEqual(searchIndex('дфылватавы'),[]);
 assert.ok(searchIndex('')[0].id==='messenger');
});
test('desktop from actual home navigation, filtering, share hash, clear, valid deep link',async()=>{
 const page=await browser.newPage({viewport:{width:1366,height:936},serviceWorkers:'block'});
 const errors=[],external=[];page.on('pageerror',e=>errors.push(e.message));page.on('request',r=>{if(!r.url().startsWith(url))external.push(r.url())});
 await page.goto(url+'/');
 await page.locator('#site-search').click();
 await page.waitForURL('**/search/');
 assert.ok(await page.locator('#results-grid .card').count()>=36);
 await page.locator('#query').fill('фото в PDF');
 assert.equal(await page.locator('#results-grid .card').first().getAttribute('href'),'/tools/#pdf');
 const saved=page.url();assert.match(saved,/#q=/);assert.equal(new URL(saved).search,'');
 await page.locator('button[data-category="Игры"]').click();
 assert.ok(await page.locator('#empty').isVisible());
 await page.locator('#reset').click();
 await page.locator('button[data-query="QR-код"]').click();
 assert.equal(await page.locator('#results-grid .card').first().getAttribute('href'),'/tools/#qr');
 await page.locator('#results-grid .card').first().click();
 await page.waitForURL('**/tools/#qr');
 await page.locator('#workspace').waitFor();
 assert.equal(await page.locator('#workspace').isVisible(),true);
 assert.match(await page.locator('#workspace').innerText(),/QR/);
 await page.goto(saved);
 assert.equal(await page.locator('#query').inputValue(),'фото в PDF');
 assert.deepEqual(errors,[]);assert.deepEqual(external,[]);
 await page.close();
});
test('phone layout, theme and safe text in URL fragment',async()=>{
 const page=await browser.newPage({viewport:{width:320,height:780},isMobile:true,hasTouch:true,serviceWorkers:'block'});
 await page.goto(url+'/search/#q=ssait+mini');
 assert.equal(await page.locator('#query').inputValue(),'ssait mini');
 assert.equal(await page.locator('#results-grid .card').first().getAttribute('href'),'/chat/#ai');
 assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);
 await page.locator('#theme').click();
 assert.equal(await page.locator('html').getAttribute('data-theme'),'light');
 await page.reload();assert.equal(await page.locator('html').getAttribute('data-theme'),'light');
 await page.locator('#query').fill('<img src=x onerror=alert(1)>');
 assert.ok(await page.locator('#empty').isVisible());
 assert.equal(await page.locator('img[src=x]').count(),0);
 await page.locator('#clear').click();
 assert.equal(await page.locator('#query').inputValue(),'');
 await page.locator('button[data-category="Игры"]').click();
 assert.ok(await page.locator('#results-grid .card').count()>=10);
 assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);
 await page.close();
});
test('bilingual intent, slang, keyboard layout, typo and unknown query',async()=>{
 const {index,searchDetailed,searchIndex}=await import('../search/index-data.mjs');
 for(const q of ['игрулечки','поиграть','games','play a game','igry','bujhs']){
   const got=searchIndex(q);assert.ok(got.length>=11,q);assert.equal(got[0].id,'game-catalog',q);
 }
 for(const q of ['racing','races','гонки','гоночки','game racing']){
   assert.equal(searchIndex(q)[0].id,'ncs',q);assert.ok(searchIndex(q).some(x=>x.id==='drift'),q);
 }
 for(const [q,id] of [['картинка','photo'],['photo editor','photo'],['как сделать скидку','percent'],['qr code','qr'],['json editor','json'],['messenger','messenger'],['notes','notes'],['фотаредактор','photo'],['memory','memory'],['audio editor','audio']]) assert.equal(searchIndex(q)[0]?.id,id,q);
 assert.equal(searchDetailed('bujhs').correction,'игоры');
 assert.deepEqual(searchIndex('zzqwjk'),[]);
 assert.ok(searchIndex('игрулечки','Игры').every(x=>x.category==='Игры'));
 assert.ok(index.length>=37);
});
test('all public records have visible SVG icons and valid base pages; actual result layout on phone',async()=>{
 const page=await browser.newPage({viewport:{width:360,height:800},isMobile:true,hasTouch:true,serviceWorkers:'block'});
 const errors=[];const outside=[];page.on('pageerror',e=>errors.push(e.message));page.on('request',r=>{if(!r.url().startsWith(url))outside.push(r.url())});
 await page.goto(url+'/search/');
 const links=await page.locator('#results-grid .card').evaluateAll(nodes=>nodes.map(a=>({href:a.getAttribute('href'),shape:!!a.querySelector('.card-icon svg path,.card-icon svg rect,.card-icon svg circle,.card-icon svg line,.card-icon svg polyline'),visible:a.querySelector('.card-icon').getBoundingClientRect().width>0})));
 assert.ok(links.length>=37);
 assert.ok(links.every(x=>x.shape&&x.visible),JSON.stringify(links.filter(x=>!x.shape||!x.visible)));
 for(const {href} of links){assert.equal((await fetch(url+href)).status,200,href);}
 await page.locator('#query').fill('игрулечки');
 assert.equal(await page.locator('#results-grid a').first().getAttribute('href'),'/games/');
 assert.equal(await page.locator('body').evaluate(el=>el.classList.contains('has-query')),true);
 assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);
 await page.locator('#query').fill('bujhs');assert.ok(await page.locator('#correction').isVisible());
 await page.locator('#query').fill('расшлвывл');assert.ok(await page.locator('#empty').isVisible());
 assert.deepEqual(errors,[]);assert.deepEqual(outside,[]);
 await page.close();
});
