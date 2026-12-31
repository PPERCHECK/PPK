/* Run: CHROMIUM_PATH=/path/to/chromium node --test tests/local-arcades.test.cjs */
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
async function openAccount(viewport,theme,mobile=false,offline=false){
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
  if(action==='gameHub'){
   if(offline)return route.fulfill({status:503,headers,contentType:'application/json',body:JSON.stringify({error:'Тестовая недоступность игр'})});
   return route.fulfill({status:200,headers,contentType:'application/json',body:JSON.stringify({user:{...user,xp:100,streak:1,coins:7,theme:'sky'},stats:{matches:4,wins:2},active:[],solo:[],rules:{},limits:{daily:20,opponent:3}})});
  }
  if(action==='gameStart'||action==='gameSync'||action==='gameMove'){
   const game={id:'mock-courier',kind:'courier',status:'active',owner:user.id,peer:null,duel:false,contest:true,people:[user],moves:payload.moves||[],seed:13,revision:payload.moves?.length||0,completed:false,version:1};
   return route.fulfill({status:200,headers,contentType:'application/json',body:JSON.stringify(game)});
  }
  if(action==='profile'){user={...user,...payload};delete user.session;delete user.action;await new Promise(r=>setTimeout(r,200));}
  if(action==='avatar')user={...user,avatar:payload.remove?null:'mock-avatar'};
  if(action==='profileCover')user={...user,cover:payload.remove?null:'mock-cover',coverKind:'photo'};
  const res=action==='sync'?(payload.session?{user,rooms:[],active:[],stories:[],chat:[],now:Date.now(),announcement:null}:{login:true}):action==='contacts'?{contacts:[],blocked:[]}:action==='callHistory'?{calls:[]}:{ok:true};
  return route.fulfill({status:200,headers,contentType:'application/json',body:JSON.stringify(res)});
 });
 await page.goto(url+'/chat/');
 await page.locator('#quickProfile').waitFor({state:'attached'}).catch(async e=>{console.log('startup',await page.locator('#root').innerText(),errors,actions);throw e;});
 // Desktop avatar shortcut; mobile settings profile button.
 await page.locator('#openGames').click();
 await page.locator('#play-local-breakout').waitFor();
 return {page,errors,actions};
}
async function openLocal(page,kind){await page.locator('#play-local-'+kind).click();await page.locator('#gameArena .localArcade').waitFor();}
async function back(page){await page.locator('#gameBack').click();await page.locator('#play-local-breakout').waitFor();}
test('desktop game center: 23 cards, filters and all three local games with persistent records',async()=>{
 const {page,errors,actions}=await openAccount({width:1280,height:800},'dark');
 assert.equal(await page.locator('.gameGrid .gameCard').count(),23);
 assert.equal(await page.locator('.gameBalance b').innerText(),'7');
 await page.locator('#filter-friends').click();assert.equal(await page.locator('.gameCard-local:visible').count(),0);
 await page.locator('#filter-all').click();assert.equal(await page.locator('.gameCard-local:visible').count(),3);
 await openLocal(page,'breakout');await page.locator('[data-local-start]').click();
 await page.waitForFunction(()=>Number(document.querySelector('[data-local-score]').textContent)>0);
 await page.locator('[data-local-start]').click();assert.match(await page.locator('.localGameOverlay').innerText(),/Пауза/);
 const breakoutBest=Number(await page.locator('[data-local-best]').innerText());assert.ok(breakoutBest>0);
 await back(page);await openLocal(page,'breakout');assert.equal(Number(await page.locator('[data-local-best]').innerText()),breakoutBest);await back(page);
 await openLocal(page,'jumper');await page.locator('[data-local-start]').click();await page.keyboard.press('ArrowRight');await page.waitForTimeout(500);
 assert.ok(await page.locator('#gameArena canvas').isVisible());await page.locator('[data-local-start]').click();assert.match(await page.locator('.localGameOverlay').innerText(),/Пауза/);await back(page);
 await openLocal(page,'match3');await page.locator('[data-local-hint]').click();
 const hinted=await page.locator('.localGemGrid .hint').evaluateAll(nodes=>nodes.map(x=>x.dataset.gem));assert.equal(hinted.length,2);
 await page.locator('[data-gem="'+hinted[0]+'"]').click();await page.locator('[data-gem="'+hinted[1]+'"]').click();
 await page.waitForFunction(()=>Number(document.querySelector('[data-local-score]').textContent)>0&&document.querySelector('[data-local-moves]').textContent==='24');
 await page.waitForFunction(()=>!document.querySelector('[data-local-hint]').disabled);const matchBest=Number(await page.locator('[data-local-best]').innerText());
 assert.ok(matchBest>0);await back(page);await openLocal(page,'match3');assert.equal(Number(await page.locator('[data-local-best]').innerText()),matchBest);
 assert.equal(actions.filter(x=>['gameStart','gameMove','gameSync'].includes(x.action)).length,0);
 assert.deepEqual(errors,[]);await page.close();
});
test('mobile game center: local controls, match grid, and offline catalog fallback',async()=>{
 const {page,errors,actions}=await openAccount({width:390,height:844},'dark',true,true);
 assert.match(await page.locator('#gamesBody').innerText(),/Сервер игр недоступен/);
 assert.equal(await page.locator('.gameCard-local').count(),3);
 await openLocal(page,'breakout');const field=await page.locator('#gameArena canvas').boundingBox();assert.ok(field.x>=0&&field.x+field.width<=390);
 await page.locator('[data-local-start]').tap();await page.locator('[data-dir="1"]').tap();await page.waitForTimeout(200);
 await page.locator('[data-local-start]').tap();assert.match(await page.locator('.localGameOverlay').innerText(),/Пауза/);await back(page);
 await openLocal(page,'match3');assert.equal(await page.locator('[data-gem]').count(),64);
 assert.ok(await page.locator('.localGemGrid').evaluate(el=>el.scrollWidth<=el.clientWidth));
 await page.locator('[data-local-hint]').tap();const hinted=await page.locator('.localGemGrid .hint').evaluateAll(nodes=>nodes.map(x=>x.dataset.gem));
 await page.locator('[data-gem="'+hinted[0]+'"]').tap();await page.locator('[data-gem="'+hinted[1]+'"]').tap();
 await page.waitForFunction(()=>Number(document.querySelector('[data-local-score]').textContent)>0);
 assert.equal(actions.filter(x=>['gameStart','gameMove','gameSync'].includes(x.action)).length,0);
 assert.deepEqual(errors,[]);await page.close();
});
test('existing Orbital Courier gives preparation time without recording a move',async()=>{
 const {page,errors,actions}=await openAccount({width:1100,height:800},'dark');
 await page.locator('#play-courier').click();if(await page.locator('#soloPlay').count())await page.locator('#soloPlay').click();
 await page.locator('#courierGame').waitFor();const hint=await page.locator('.trialHint').innerText();assert.match(hint,/Астероид:/);
 if(hint.includes('центральная'))await page.locator('.courierKeys [data-dir="3"]').click();
 await page.locator('#gameRun').click();await page.waitForTimeout(900);
 assert.match(await page.locator('#gameRun').innerText(),/Старт через/);assert.match(await page.locator('.trialLine small').innerText(),/0 \/ 20/);
 assert.equal(actions.filter(x=>x.action==='gameMove').length,0);
 await page.waitForFunction(()=>document.querySelector('.trialLine b')?.textContent.includes('Доставлено · 1'),{},{timeout:6500});
 await page.locator('#gameRun').click();await page.waitForTimeout(150);
 assert.ok(actions.some(x=>x.action==='gameMove'&&x.moves.length>=1));
 assert.deepEqual(errors,[]);await page.close();
});
