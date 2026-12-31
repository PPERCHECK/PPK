/* Run: CHROMIUM_PATH=/path/to/chromium node --test tests/profile-fullscreen.test.cjs */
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
async function openAccount(viewport,theme,mobile=false){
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
  if(action==='profile'){user={...user,...payload};delete user.session;delete user.action;await new Promise(r=>setTimeout(r,200));}
  if(action==='avatar')user={...user,avatar:payload.remove?null:'mock-avatar'};
  if(action==='profileCover')user={...user,cover:payload.remove?null:'mock-cover',coverKind:'photo'};
  const res=action==='sync'?(payload.session?{user,rooms:[],active:[],stories:[],chat:[],now:Date.now(),announcement:null}:{login:true}):action==='contacts'?{contacts:[],blocked:[]}:action==='callHistory'?{calls:[]}:{ok:true};
  return route.fulfill({status:200,headers,contentType:'application/json',body:JSON.stringify(res)});
 });
 await page.goto(url+'/chat/');
 await page.locator('#quickProfile').waitFor({state:'attached'}).catch(async e=>{console.log('startup',await page.locator('#root').innerText(),errors,actions);throw e;});
 // Desktop avatar shortcut; mobile settings profile button.
 await page.locator('#nav-settings').click();await page.locator('#profile').click();
 await page.locator('#modal.profileEditorFull[open]').waitFor();
 return {page,errors,actions};
}
const rect=locator=>locator.boundingBox();
for(const [title,viewport,theme,mobile] of [['desktop',{width:1280,height:800},'dark',false],['mobile',{width:390,height:844},'light',true],['mobile landscape',{width:844,height:390},'dark',true]]){
 test('fullscreen own profile: '+title,async()=>{
  const {page,errors,actions}=await openAccount(viewport,theme,mobile);
  const dialog=page.locator('#modal'),body=dialog.locator('.sheetBody'),save=dialog.locator('#saveProfile'),close=dialog.locator('#close');
  assert.equal(await dialog.locator('h2').innerText(),'Мой профиль');
  const box=await rect(dialog),actual=await page.evaluate(()=>({w:innerWidth,h:innerHeight}));
  assert.equal(Math.round(box.x),0);assert.equal(Math.round(box.y),0);assert.equal(Math.round(box.width),actual.w);assert.equal(Math.round(box.height),actual.h);
  assert.equal(await page.locator('html').getAttribute('data-mode'),theme);
  const top1=await rect(close),bottom1=await rect(save);
  assert.ok(top1.y>=0&&top1.y+top1.height<=actual.h);assert.ok(bottom1.y>=0&&bottom1.y+bottom1.height<=actual.h);
  assert.ok(await body.evaluate(el=>el.scrollHeight>el.clientHeight));
  await body.evaluate(el=>el.scrollTop=el.scrollHeight);
  assert.ok(await body.evaluate(el=>el.scrollTop>0));
  const top2=await rect(close),bottom2=await rect(save);
  assert.deepEqual(top1,top2);assert.deepEqual(bottom1,bottom2);
  assert.equal(await save.evaluate(el=>el.form.id),'personal');
  await close.click();await dialog.waitFor({state:'hidden'});
  await page.locator('#profile').click();
  await dialog.locator('[name=name]').fill('Обновлённый профиль');
  await save.click();assert.equal(await save.isDisabled(),true);
  await dialog.waitFor({state:'hidden'});
  assert.equal(actions.find(x=>x.action==='profile').name,'Обновлённый профиль');
  await page.locator('#profile').click();
  assert.equal(await dialog.locator('[name=name]').inputValue(),'Обновлённый профиль');
  if(title==='desktop'){
   const chooserPromise=page.waitForEvent('filechooser');await dialog.locator('#uploadAvatar').click();const chooser=await chooserPromise;
   await chooser.setFiles({name:'avatar.png',mimeType:'image/png',buffer:photo});await page.waitForTimeout(500);
   assert.ok(actions.some(x=>x.action==='avatar'));assert.ok(await dialog.locator('#clearAvatar').isVisible());
   await dialog.locator('#clearAvatar').click();await page.waitForTimeout(200);assert.ok(actions.some(x=>x.action==='avatar'&&x.remove));
  }
  await dialog.locator('#profilePhone').click();await dialog.locator('#phoneNumberForm').waitFor();
  assert.equal(await dialog.evaluate(el=>el.classList.contains('profileEditorFull')),false);
  assert.equal(await dialog.locator('.profileEditorFooter').count(),0);
  assert.ok((await rect(dialog)).height<actual.h);
  assert.deepEqual(errors,[]);
  await page.close();
 });
}
