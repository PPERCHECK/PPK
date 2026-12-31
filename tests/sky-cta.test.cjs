/* CHROMIUM_PATH=/path/to/chromium node --test tests/sky-cta.test.cjs */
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
 browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||'/usr/bin/chromium',headless:true,args:['--no-sandbox','--disable-webgl']});
});
test.after(async()=>{await browser?.close();await new Promise(r=>server?.close(r));});
async function assertSky(locator) {
 await locator.waitFor({state:'attached'});
 const c=await locator.evaluate(el=>({bg:getComputedStyle(el).backgroundImage,ink:getComputedStyle(el).color}));
 assert.match(c.bg,/shader-sky\.webp/);
 assert.equal(c.ink,'rgb(7, 20, 30)');
}
const publicPages=[['/','#start-chat'],['/','#install-link'],['/tools/#photo','#workspace .btn.primary'],['/focus/','#timer-toggle'],['/notepad/','#new-note'],['/draw/','#export'],['/sound-garden/','#sound-toggle'],['/id/','form .btn.primary'],['/search/','.submit']];
for(const [width,theme] of [[1366,'dark'],[390,'light'],[320,'dark']])test('Store texture on public CTAs '+width+' '+theme,async()=>{
 const page=await browser.newPage({viewport:{width,height:900},isMobile:width<500,hasTouch:width<500,serviceWorkers:'block'});
 await page.addInitScript(theme=>localStorage.setItem('ssait-theme',theme),theme);
 for(const [path,selector] of publicPages){
  await page.goto(url+path);
  await assertSky(page.locator(selector).first());
  assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false,path+' overflow');
 }
 await page.goto(url+'/store/');
 await page.locator('.market .primary').waitFor();
 await assertSky(page.locator('.market .primary').first());
 await page.close();
});
for(const width of [1366,390])test('public game CTA skins without changing gameplay board '+width,async()=>{
 const page=await browser.newPage({viewport:{width,height:936},isMobile:width<500,hasTouch:width<500,serviceWorkers:'block'});
 for(const [path,selector] of [['/memory/','#memory-new'],['/runner/','#start-button'],['/gta/','#start'],['/crafting/','#craft-place'],['/ncs/','#ncs2-start'],['/game/','#bb2-interact']]){
  await page.goto(url+path);
  await assertSky(page.locator(selector));
  assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false,path+' overflow');
  if(await page.locator('canvas').count()) assert.equal(await page.locator('canvas').first().evaluate(el=>getComputedStyle(el).backgroundImage.includes('shader-sky.webp')),false,path+' game field');
 }
 await page.close();
});
test('shared public CTA texture is cached for offline tools',async()=>{
 const context=await browser.newContext();
 const page=await context.newPage();await page.goto(url+'/');
 await page.waitForFunction(()=>!!navigator.serviceWorker.controller);
 await context.setOffline(true);
 await page.goto(url+'/focus/');
 const result=await page.evaluate(async()=> {
  const img = await fetch('/chat/shader-sky.webp');
  return {ok:img.ok,type:img.headers.get('content-type'),size:(await img.arrayBuffer()).byteLength};
 });
 assert.ok(result.ok&&result.type.includes('image/webp')&&result.size>1000);
 await assertSky(page.locator('#timer-toggle'));
 await context.close();
});

test('messenger welcome primary CTA matches Store only for Sky colorway',async()=>{
 for(const accent of ['sky','orange']){
  const page=await browser.newPage({viewport:{width:1366,height:936},serviceWorkers:'block'});
  page.setDefaultTimeout(7500);const errors=[],requests=[];page.on('pageerror', e=>errors.push(e.message));page.on('requestfailed',r=>requests.push([r.url(),r.failure()?.errorText]));
  await page.addInitScript(accent=>{localStorage.setItem('ssait.chat.session','mock-gradient-session');localStorage.setItem('ssait.msg.accent',JSON.stringify(accent));},accent);
  await page.route('https://**/*',async route=>{
   const req=route.request(),target=new URL(req.url());
   if(!['api.ssait.ru','ssait-chat.neighborlybush64.chatgpt.site'].includes(target.hostname))return route.abort();
   const headers={'access-control-allow-origin':'*','access-control-allow-methods':'POST, OPTIONS','access-control-allow-headers':'content-type'};
   if(req.method()==='OPTIONS')return route.fulfill({status:204,headers});
   let payload;try{payload=JSON.parse(req.postData()||'{}')}catch{};let action=payload?.action;requests.push([target.hostname,action,!!payload?.session]);
   const user={id:501,name:'Тестовый SSAIT',nick:'gradient_test',bio:'',mood:'',tint:'#67bdff',shape:'round',motif:'frost',avatar:null,cover:null,phone:'+15550100101',phoneContacts:false,referrals:0};
   const res=action==='sync'?(payload.session?{user,rooms:[],active:[],stories:[],chat:[],now:Date.now(),announcement:null}:{login:true}):action==='contacts'?{contacts:[],blocked:[]}:action==='callHistory'?{calls:[]}:{ok:true};
   return route.fulfill({status:200,headers,contentType:'application/json',body:JSON.stringify(res)});
  });
  await page.goto(url+'/chat/');
  await page.locator('#start').waitFor({state:'attached'}).catch(async e=>{console.log('chat root',await page.locator('#root').innerText());console.log('accent',await page.locator('html').getAttribute('data-accent'),'errors',errors,'requests',requests);throw e;});
  assert.equal(await page.locator('html').getAttribute('data-accent'),accent);
  if(accent==='sky') await assertSky(page.locator('#start')); else assert.doesNotMatch(await page.locator('#start').evaluate(el=>getComputedStyle(el).backgroundImage),/shader-sky/);
  await page.close();
 }
});
