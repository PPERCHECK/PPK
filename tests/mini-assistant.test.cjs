/* Run: CHROMIUM_PATH=/path/to/chromium node --test tests/mini-assistant.test.cjs */
const test=require('node:test');
const assert=require('node:assert/strict');
const {chromium}=require('playwright');
const {createServer}=require('node:http');
const {readFile}=require('node:fs/promises');
const {resolve,extname}=require('node:path');
const root=resolve(__dirname,'..');
const MIME={'.html':'text/html','.js':'text/javascript','.mjs':'text/javascript','.css':'text/css','.json':'application/json','.webmanifest':'application/manifest+json','.png':'image/png','.svg':'image/svg+xml','.webp':'image/webp','.woff2':'font/woff2'};
const photo=Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+a0uUAAAAASUVORK5CYII=','base64');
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
async function openAccount(viewport,theme,mobile=false,extended=false){
 const page=await browser.newPage({viewport,serviceWorkers:'block',isMobile:mobile,hasTouch:mobile});
 page.setDefaultTimeout(7500);const errors=[],actions=[];page.on('pageerror',e=>errors.push(e.message));
 let user={id:501,name:'Тестовый SSAIT',nick:'profile_test',bio:'Тестовое описание',mood:'',tint:'#67bdff',shape:'round',motif:'frost',avatar:null,cover:null,phone:'+15550100101',phoneContacts:false,referrals:0};
 await page.addInitScript(theme=>{localStorage.setItem('ssait.chat.session','mock-profile-session');localStorage.setItem('ssait.msg.theme',JSON.stringify(theme));},theme);
 await page.route('https://**/*',async route=>{
  const req=route.request(),target=new URL(req.url());
  if(!['api.ssait.ru','ssait-chat.neighborlybush64.chatgpt.site'].includes(target.hostname))return route.abort();
  const headers={'access-control-allow-origin':'*','access-control-allow-methods':'POST, OPTIONS','access-control-allow-headers':'content-type'};
  if(req.method()==='OPTIONS')return route.fulfill({status:204,headers});
  const raw=req.postData()||'';let payload;
  try{payload=JSON.parse(raw);}catch{const fields=raw.match(/name="fields"\r?\n\r?\n([^\r\n]+)/);if(fields)payload=JSON.parse(fields[1]);}
  const action=payload?.action;actions.push(payload||{action:'unknown'});
  if(action==='photo')return route.fulfill({status:200,headers,contentType:'image/png',body:photo});
  if(action==='assistantStatus')return route.fulfill({status:200,headers,contentType:'application/json',body:JSON.stringify({extended})});
  if(action==='assistantReply')return route.fulfill({status:200,headers,contentType:'application/json',body:JSON.stringify({answer:'Тестовый серверный ответ: '+payload.text,model:extended?'Тестовая модель':'SSAIT Mini'})});
  if(action==='profile'){user={...user,...payload};delete user.session;delete user.action;await new Promise(r=>setTimeout(r,200));}
  if(action==='avatar')user={...user,avatar:payload.remove?null:'mock-avatar'};
  if(action==='profileCover')user={...user,cover:payload.remove?null:'mock-cover',coverKind:'photo'};
  const res=action==='sync'?(payload.session?{user,rooms:[],active:[],stories:[],chat:[],now:Date.now(),announcement:null}:{login:true}):action==='contacts'?{contacts:[],blocked:[]}:action==='callHistory'?{calls:[]}:{ok:true};
  return route.fulfill({status:200,headers,contentType:'application/json',body:JSON.stringify(res)});
 });
 await page.goto(url+'/chat/');
 await page.locator('#quickProfile').waitFor({state:'attached'}).catch(async e=>{console.log('startup',await page.locator('#root').innerText(),errors,actions);throw e;});
 // Desktop avatar shortcut; mobile settings profile button.
 await page.locator('#openAssistant').click();
 await page.locator('#aiChat').waitFor();
 return {page,errors,actions};
}
async function ask(page,text){
 const input=page.locator('#askSsait textarea');
 await input.fill(text);await page.locator('#askSsait [type=submit]').click();
 await page.locator('#aiHistory article').last().locator('.miniSource,.miniError').waitFor();
 return page.locator('#aiHistory article').last();
}
test('real chat entry: Mini local tools, context, code rendering, privacy and fallback',async()=>{
 const {page,errors,actions}=await openAccount({width:1280,height:800},'dark',false);
 await page.locator('#miniStatus').waitFor();
 let result=await ask(page,'Сколько будет 2+2?');assert.match(await result.innerText(),/2\+2 = 4/);
 assert.match(await result.locator('.miniSource').innerText(),/Локальный/);
 result=await ask(page,'умножь на 5');assert.match(await result.innerText(),/20/);
 result=await ask(page,'Напиши калькулятор на Python');assert.match(await result.locator('code').innerText(),/def calculate/);
 result=await ask(page,'добавь степень');assert.match(await result.locator('code').innerText(),/a \*\* b/);
 result=await ask(page,'а на JS?');assert.match(await result.locator('code').innerText(),/function calculate/);
 assert.equal(await result.getByRole('button',{name:'Скопировать код'}).count(),1);
 result=await ask(page,'Как поменять фон в одном чате?');assert.match(await result.innerText(),/Оформление чата/);
 result=await ask(page,'а для всех чатов?');assert.match(await result.innerText(),/Весь мессенджер/);
 result=await ask(page,'Исправь текст: превет как дила');assert.match(await result.innerText(),/Привет, как дела\?/);
 result=await ask(page,'Проверь код Python:\ndef hello()\nprint("hi")');assert.match(await result.innerText(),/двоеточие/);
 const joke=await (await ask(page,'Расскажи шутку')).locator('.aiReply').innerText();
 const second=await (await ask(page,'ещё')).locator('.aiReply').innerText();assert.notEqual(joke,second);
 result=await ask(page,'Что такое API?');assert.match(await result.innerText(),/интерфейс/);
 assert.equal(actions.filter(x=>x.action==='assistantReply').length,0);
 await page.locator('#miniMode').selectOption('local');
 result=await ask(page,'Какая погода сегодня в Москве?');assert.match(await result.innerText(),/нет проверенного ответа/);
 assert.equal(actions.filter(x=>x.action==='assistantReply').length,0);
 await page.locator('#miniMode').selectOption('auto');
 result=await ask(page,'Объясни специальную теорию относительности подробнее');assert.match(await result.innerText(),/Тестовый серверный ответ/);assert.match(await result.locator('.miniSource').innerText(),/Сервер SSAIT/);assert.ok(await result.locator('.miniNotice').isVisible());
 result=await ask(page,'Расскажи ещё подробности');assert.match(await result.innerText(),/Тестовый серверный ответ/);
 const requests=actions.filter(x=>x.action==='assistantReply');assert.equal(requests.length,2);
 assert.deepEqual(requests[0].context,[]);assert.equal(requests[1].context.length,1);
 assert.equal(requests[1].context[0].text,'Объясни специальную теорию относительности подробнее');
 await page.locator('#aiClear').click();assert.equal(await page.locator('#aiHistory article').count(),0);
 await page.locator('#aiBack').click();assert.equal(await page.locator('#aiChat').count(),0);assert.equal(await page.locator('#root').evaluate(el=>el.inert),false);
 assert.deepEqual(errors,[]);await page.close();
});
test('mobile Mini uses real declared server label and displays long code within viewport',async()=>{
 const {page,errors,actions}=await openAccount({width:390,height:844},'dark',true,true);
 await page.locator('#miniStatus').filter({hasText:'расширенный'}).waitFor();
 let result=await ask(page,'Напиши калькулятор на Python');assert.ok(await result.locator('code').isVisible());
 assert.equal(await page.locator('#aiChat').evaluate(el=>el.scrollWidth>el.clientWidth),false);
 assert.equal(await page.locator('#askSsait').isVisible(),true);
 await page.locator('#miniMode').selectOption('server');
 result=await ask(page,'Ответь на вопрос');assert.match(await result.locator('.miniSource').innerText(),/Тестовая модель/);assert.equal(await result.locator('.miniNotice').count(),0);
 assert.equal(actions.filter(x=>x.action==='assistantReply').length,1);assert.deepEqual(errors,[]);await page.close();
});
