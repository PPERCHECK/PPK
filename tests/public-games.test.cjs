/* CHROMIUM_PATH=/path/to/chromium node --test tests/public-games.test.cjs
   Tests use the catalogue's real links and public game DOM, not a mock game. */
const test=require('node:test');
const assert=require('node:assert/strict');
const {chromium}=require('playwright');
const {createServer}=require('node:http');
const {readFile}=require('node:fs/promises');
const {resolve,extname}=require('node:path');
const root=resolve(__dirname,'..');
const MIME={'.html':'text/html','.js':'text/javascript','.mjs':'text/javascript','.css':'text/css','.json':'application/json','.webmanifest':'application/manifest+json','.png':'image/png','.svg':'image/svg+xml','.webp':'image/webp','.woff2':'font/woff2','.ttf':'font/ttf','.jpg':'image/jpeg','.ogg':'audio/ogg'};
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
 browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||'/usr/bin/chromium',headless:true,args:['--no-sandbox','--disable-webgl']});
});
test.after(async()=>{await browser?.close();await new Promise(r=>server?.close(r));});
async function open(id, mobile=false){
 const page=await browser.newPage({viewport:mobile?{width:390,height:844}:{width:1366,height:936},isMobile:mobile,hasTouch:mobile,serviceWorkers:'block'});
 const errors=[];page.on('pageerror',e=>errors.push(e.message));page.setDefaultTimeout(7500);
 await page.goto(url+'/games/');await page.locator('.card a[href="/games/#'+id+'"]').click();await page.locator('.editor-title h1').waitFor();
 let host=page;
 if(!['tower','order','typing'].includes(id)){
  await page.locator('.playFrame').waitFor();
  await page.waitForFunction(id=>document.querySelector('.playFrame')?.contentDocument?.documentElement?.dataset.game===id,id);
  host=page.frames().find(f=>new URL(f.url()).pathname==='/'+id+'/');assert.ok(host);
 }
 return {page,host,errors}
}
async function holdTouch(page,locator,ms){
 const rect=await locator.boundingBox(),cdp=await page.context().newCDPSession(page);
 await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:rect.x+rect.width/2,y:rect.y+rect.height/2,id:1}]});
 await new Promise(r=>setTimeout(r,ms));
 await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
 await cdp.detach();
}
async function close({page,host,errors}){
 // Frame scroll height may exceed viewport; it must not need horizontal scrolling.
 assert.equal(await host.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);
 assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);
 assert.deepEqual(errors,[]);
 await page.close();
}
for(const mobile of [false,true]){
 const label=mobile?'mobile':'desktop';
 test(label+' catalogue icons and fallback',async()=>{
   const page=await browser.newPage({viewport:mobile?{width:390,height:844}:{width:1366,height:936},hasTouch:mobile,isMobile:mobile,serviceWorkers:'block'});
   await page.goto(url+'/games/');await page.locator('.card').first().waitFor();
   assert.equal(await page.locator('.card').count(),11);
   await page.locator('.card img').evaluateAll(imgs=>imgs.forEach(img=>img.loading='eager'));
   await page.waitForFunction(()=>[...document.querySelectorAll('.card .object')].every(o=>o.querySelector('svg path')||o.querySelector('img')?.naturalWidth>0));
   assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);
   await page.close();
 });
 test(label+' tools catalogue: named fallback icons for all 18 tools',async()=>{
   const page=await browser.newPage({viewport:mobile?{width:390,height:844}:{width:1366,height:936},hasTouch:mobile,isMobile:mobile,serviceWorkers:'block'});
   await page.route('**/studio/img/**',r=>r.abort());
   await page.goto(url+'/tools/');await page.locator('.card').first().waitFor();
   await page.locator('.card img').evaluateAll(imgs=>imgs.forEach(img=>img.loading='eager'));
   await page.waitForFunction(()=>document.querySelectorAll('.card .object svg').length===18);
   assert.ok(await page.locator('.card .object svg').evaluateAll(s=>s.every(el=>el.children.length>0)));
   await page.close();
 });
 test(label+' NCS without WebGL: track list and full assisted trial',async()=>{
   const state=await open('ncs',mobile),{host,page}=state;
   await host.locator('#ncs2-track').waitFor();
   assert.equal(await host.locator('#ncs2-track option').count(),12);
   await host.locator('#ncs2-race').selectOption('trial');await host.locator('#ncs2-start').click();
   if(mobile)await holdTouch(page,host.locator('[data-drive=gas]'),18000);
   else{await page.keyboard.down('w');await host.waitForFunction(()=>document.querySelector('#ncs2-message').textContent.startsWith('Финиш!'),{}, {timeout:30000});await page.keyboard.up('w');}
   assert.match(await host.locator('#ncs2-message').innerText(),/Финиш!/);
   await close(state)
 });
 test(label+' Beblox without WebGL: approach car, drive, exit',async()=>{
   const state=await open('game',mobile),{host,page}=state;
   await host.locator('#bb2-view').waitFor();
   if(mobile)await holdTouch(page,host.locator('[data-move=right]'),500);
   else {await host.locator('#bb2-view').click();await page.keyboard.down('d');await new Promise(r=>setTimeout(r,500));await page.keyboard.up('d');}
   await host.locator('#bb2-interact').click();assert.match(await host.locator('#bb2-mode').innerText(),/За рулём/);
   if(mobile)await holdTouch(page,host.locator('[data-move=up]'),1300);
   else {await page.keyboard.down('w');await new Promise(r=>setTimeout(r,1300));await page.keyboard.up('w');}
   assert.ok(parseInt(await host.locator('#bb2-speed').innerText(),10)>0);
   await host.locator('#bb2-interact').click();assert.match(await host.locator('#bb2-mode').innerText(),/Пешком/);
   await close(state)
 });
 test(label+' memory: play complete round, size and reset',async()=>{
  const state=await open('memory',mobile),{host}=state;
  await host.locator('.memory-card').first().waitFor();
  const deck=await host.locator('.memory-card').evaluateAll(cards=>cards.map(c=>c.dataset.symbol)),unique=[...new Set(deck)];assert.equal(deck.length,16);
  for(const symbol of unique){const pair=host.locator('.memory-card[data-symbol="'+symbol+'"]');await pair.nth(0).click();await pair.nth(1).click();}
  assert.equal(await host.locator('#memory-pairs').innerText(),'8 / 8');assert.ok(await host.locator('#memory-win').isVisible());
  assert.equal(JSON.parse(await host.evaluate(()=>localStorage.getItem('ssait-memory-best-v1')))['4'].moves,8);
  await host.locator('#memory-again').click();assert.equal(await host.locator('#memory-moves').innerText(),'0');
  await host.locator('#memory-size').selectOption('6');assert.equal(await host.locator('.memory-card').count(),24);
  await close(state)
 });
 test(label+' Signal Shift: rotate, connect, next level',async()=>{
  const state=await open('puzzle',mobile),{host}=state;
  await host.locator('.circuit-tile.active').first().waitFor();
  const cells=host.locator('.circuit-tile.active');assert.equal(await cells.count(),6);
  for(let i=0;i<6;i++)for(let turn=0;turn<3;turn++)await cells.nth(i).click();
  assert.ok(await host.locator('#next-button').isVisible());
  await host.locator('#next-button').click();assert.equal(await host.locator('#level-label').innerText(),'02');
  await close(state)
 });
 test(label+' Crafting Box: build, persist, mine, move',async()=>{
  const state=await open('crafting',mobile),{host,page}=state;
  await host.locator('#craft-map').waitFor();
  assert.match(await host.locator('body').innerText(),/Совместимый режим/);
  const old=await host.locator('#craft-coords').innerText();
  await host.getByRole('button',{name:'Камень'}).click();await host.locator('#craft-place').click();
  assert.match(await host.locator('#craft-status').innerText(),/Камень/);
  const data=await host.evaluate(()=>JSON.parse(localStorage.getItem('crafting-box-edits')));
  assert.equal(data.placed[0].type,2);assert.equal(data.placed[0].x,0);
  assert.notEqual(await host.locator('#craft-coords').innerText(),old);
  await page.reload();await page.waitForFunction(()=>document.querySelector('iframe')?.contentDocument?.querySelector('#craft-map'));
  const restored=page.frames().find(f=>new URL(f.url()).pathname==='/crafting/');
  assert.match(await restored.locator('#craft-coords').innerText(),/Камень/);
  await restored.locator('#craft-mine').click();
  assert.equal(await restored.locator('#craft-coords').innerText(),old);
  await restored.getByRole('button',{name:'Вправо'}).click();assert.match(await restored.locator('#craft-coords').innerText(),/1, 0/);
  await close({...state,host:restored})
 });
 test(label+' Night Runner: begin, score, pause and resume',async()=>{
  const state=await open('runner',mobile),{host}=state;
  await host.locator('#start-button').click();
  await host.waitForFunction(()=>Number(document.querySelector('#score').textContent)>0);
  if(mobile)await host.locator('#jump-button').click();else await host.locator('#game-canvas').click();
  await host.locator('#pause-button').click();assert.ok(await host.locator('#overlay').isVisible());
  await host.locator('#start-button').click();assert.ok(await host.locator('#overlay.hidden').count());
  await close(state)
 });
 test(label+' Drift Box: accelerate, time and reset',async()=>{
  const state=await open('drift',mobile),{host,page}=state;
  await host.locator('#track').waitFor();
  if(mobile){const gas=host.locator('.mobile-wheel button[data-key=up]');await holdTouch(page,gas,250);await host.waitForFunction(()=>Number(document.querySelector('#speed').textContent)>0);}
  else {await host.locator('#track').click();await page.keyboard.down('w');await host.waitForFunction(()=>Number(document.querySelector('#speed').textContent)>0);await page.keyboard.up('w');}
  assert.notEqual(await host.locator('#time').innerText(),'00:00.000');
  await host.locator('#reset').click();assert.equal(await host.locator('#lap').innerText(),'0 / 3');
  await close(state)
 });
 test(label+' NEON CITY: start, steer and interact',async()=>{
  const state=await open('gta',mobile),{host,page}=state;
  await host.locator('#start').click();assert.equal(await host.locator('#intro.hide').count(),1);
  if(mobile){const up=host.locator('[data-city-key=w]');assert.ok(await up.isVisible());await holdTouch(page,up,220);await host.locator('#city-interact').click();}
  else{await host.locator('#game').click();await page.keyboard.down('w');await new Promise(r=>setTimeout(r,220));await page.keyboard.up('w');await page.keyboard.press('e');}
  await host.locator('#toast.on').waitFor();assert.ok((await host.locator('#toast').innerText()).length>0);
  await close(state)
 });
 test(label+' tower: drop block and restart',async()=>{
  const state=await open('tower',mobile),{host}=state;
  const canvas=host.locator('.tower-game canvas');await canvas.waitFor();await new Promise(r=>setTimeout(r,820));await canvas.click();
  const status=await host.locator('.tower-game p').innerText();assert.ok(status.length>0);
  await host.locator('.tower-game button.primary').click();assert.match(await host.locator('.tower-game strong').innerText(),/0/);
  await close(state)
 });
 test(label+' order: complete sequence and see score',async()=>{
  const state=await open('order',mobile),{host}=state;
  for(let i=1;i<=16;i++)await host.getByRole('button',{name:String(i),exact:true}).click();
  assert.match(await host.locator('.order-game output').innerText(),/Рекорд/);
  await host.locator('.order-game button.primary').click();assert.match(await host.locator('.order-game output').innerText(),/Начните/);
  await close(state)
 });
 test(label+' typing: enter text, completion and restart',async()=>{
  const state=await open('typing',mobile),{host}=state;
  const sample=await host.locator('#lesson').innerText();assert.ok(sample.length>50);
  await host.locator('#typing').fill(sample.slice(0,8));await new Promise(r=>setTimeout(r,1050));await host.locator('#typing').fill(sample);
  assert.equal(await host.locator('#typing').getAttribute('readonly'),'');
  assert.match(await host.locator('#result').innerText(),/зн\/мин/);
  await host.locator('#restart').click();assert.equal(await host.locator('#typing').inputValue(),'');
  await close(state)
 });
}
