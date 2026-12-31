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
