/* Local-only SSAIT Games. These games never call gameStart/gameMove or award Coins. */
const W=480,H=560,PADDLE_Y=516,BALL_R=8;
const clamp=(n,min,max)=>Math.max(min,Math.min(max,n));
const palette=['#65c7ff','#aa90ff','#ff7ba7','#ffbd62','#67e3bc'];
const info={
  breakout:{title:'Неоновые блоки',guide:'Двигай платформу мышью, пальцем или стрелками. Разбей все блоки, не потеряв шар. Каждая новая волна немного сложнее.'},
  jumper:{title:'Облачный прыжок',guide:'Герой прыгает сам. Веди его влево и вправо к следующему облаку, собирай звёзды и поднимайся выше.'},
  match3:{title:'Цветовой взрыв',guide:'Выбери две соседние фишки, чтобы поменять их местами. Собирай линии из трёх и более одинаковых символов. У тебя 25 ходов.'}
};
const readRecord=(user,kind)=>{try{const n=Number(localStorage.getItem('ssait.localArcades.v1.'+user+'.'+kind));return Number.isSafeInteger(n)&&n>=0?n:0;}catch{return 0;}};
const writeRecord=(user,kind,value)=>{try{localStorage.setItem('ssait.localArcades.v1.'+user+'.'+kind,String(value));}catch{}};
const recordKeeper=(user,kind)=>{let best=readRecord(user,kind);return {get best(){return best;},update(n){n=Math.floor(n);if(Number.isFinite(n)&&n>best){best=n;writeRecord(user,kind,best);}return best;}};};
function brickWave(level){
 const bricks=[],cols=7,rows=Math.min(6,4+Math.floor((level-1)/2)),gap=6,bw=(W-40-(cols-1)*gap)/cols;
 for(let row=0;row<rows;row++)for(let col=0;col<cols;col++){
   const hp=level>=3&&(row+col+level)%5===0?2:1;
   bricks.push({x:20+col*(bw+gap),y:62+row*27,w:bw,h:21,hp,max:hp,color:palette[row%palette.length]});
 }
 return bricks;
}
export function createBreakout(){
 return {kind:'breakout',phase:'ready',score:0,level:1,lives:3,paddle:240,paddleWidth:104,ball:{x:240,y:PADDLE_Y-BALL_R-1,vx:170,vy:-330},bricks:brickWave(1),notice:'Готов к запуску',particles:[]};
}
function readyBall(s){
 const speed=Math.min(520,360+(s.level-1)*25);s.paddleWidth=Math.max(76,104-(s.level-1)*4);
 s.ball={x:s.paddle,y:PADDLE_Y-BALL_R-1,vx:speed*.48,vy:-speed*.877};s.phase='ready';
}
export function stepBreakout(s,dt,axis=0,target=null){
 if(!['ready','playing'].includes(s.phase))return;
 dt=clamp(dt,0,.05);
 const half=s.paddleWidth/2;
 if(axis)s.paddle=clamp(s.paddle+axis*470*dt,half+8,W-half-8);
 else if(target!==null)s.paddle=clamp(s.paddle+clamp(target-s.paddle,-850*dt,850*dt),half+8,W-half-8);
 if(s.phase==='ready'){s.ball.x=s.paddle;return;}
 const b=s.ball,oldX=b.x,oldY=b.y;b.x+=b.vx*dt;b.y+=b.vy*dt;
 if(b.x<BALL_R){b.x=BALL_R;b.vx=Math.abs(b.vx);}else if(b.x>W-BALL_R){b.x=W-BALL_R;b.vx=-Math.abs(b.vx);}
 if(b.y<BALL_R){b.y=BALL_R;b.vy=Math.abs(b.vy);}
 if(b.vy>0&&oldY+BALL_R<=PADDLE_Y+1&&b.y+BALL_R>=PADDLE_Y&&Math.abs(b.x-s.paddle)<=half+BALL_R){
   const f=clamp((b.x-s.paddle)/half,-.93,.93),speed=Math.min(620,Math.hypot(b.vx,b.vy)+4);
   b.y=PADDLE_Y-BALL_R-1;b.vx=speed*f*.88;b.vy=-Math.sqrt(speed*speed-b.vx*b.vx);
   if(Math.abs(b.vx)<45)b.vx=(f<0?-1:1)*45;
 }
 for(const brick of s.bricks){
   if(brick.hp<=0||b.x+BALL_R<brick.x||b.x-BALL_R>brick.x+brick.w||b.y+BALL_R<brick.y||b.y-BALL_R>brick.y+brick.h)continue;
   if(oldY+BALL_R<=brick.y||oldY-BALL_R>=brick.y+brick.h){b.vy=-b.vy;b.y=oldY;}
   else if(oldX+BALL_R<=brick.x||oldX-BALL_R>=brick.x+brick.w){b.vx=-b.vx;b.x=oldX;}
   else {b.vy=-b.vy;b.y=oldY;}
   brick.hp--;s.score+=brick.hp?5:10;s.notice=brick.hp?'Трещина в блоке':'+10';
   for(let i=0;i<6;i++)s.particles.push({x:brick.x+brick.w/2,y:brick.y+brick.h/2,vx:(Math.random()-.5)*140,vy:(Math.random()-.5)*110,life:.45,color:brick.color});
   break;
 }
 s.particles=s.particles.filter(p=>p.life>0);for(const p of s.particles){p.x+=p.vx*dt;p.y+=p.vy*dt;p.life-=dt;}
 if(s.bricks.every(b=>b.hp<=0)){s.level++;s.score+=50;s.bricks=brickWave(s.level);s.notice='Новая волна! +50';readyBall(s);return;}
 if(b.y>H+BALL_R){s.lives--;if(s.lives<=0){s.phase='over';s.notice='Все мячи потеряны';}else{s.notice='Ещё '+s.lives+' мяча';readyBall(s);}}
}
const JH=610,JGRAVITY=990,JUMP_SPEED=625;
function nextPlatform(prev,height,rng){
 const width=Math.max(76,135-Math.floor(height/280)*4);
 const gap=85+Math.min(40,height/85)+rng()*15;
 const x=clamp(prev.x+(rng()-.5)*215,12,W-width-12);
 return {x,y:prev.y-gap,w:width,star:rng()<.57};
}
export function createJumper(rng=Math.random){
 const platforms=[{x:168,y:548,w:144,star:false}];
 while(platforms.at(-1).y>-60)platforms.push(nextPlatform(platforms.at(-1),0,rng));
 return {kind:'jumper',phase:'ready',score:0,climb:0,stars:0,player:{x:240,y:530,vx:0,vy:-JUMP_SPEED},platforms,notice:'Готов к прыжку',particles:[],rng};
}
export function stepJumper(s,dt,axis=0,target=null){
 if(s.phase!=='playing')return;dt=clamp(dt,0,.05);
 const p=s.player,oldY=p.y,R=17;
 const desired=axis?axis*280:target===null?0:clamp((target-p.x)*6,-310,310);
 p.vx+=(desired-p.vx)*Math.min(1,dt*11);p.x=clamp(p.x+p.vx*dt,R,W-R);
 p.vy+=JGRAVITY*dt;p.y+=p.vy*dt;
 if(p.vy>0)for(const cloud of s.platforms){
   if(oldY+R<=cloud.y+1&&p.y+R>=cloud.y&&p.x+R*.7>=cloud.x&&p.x-R*.7<=cloud.x+cloud.w){
     p.y=cloud.y-R;p.vy=-JUMP_SPEED;s.notice='Прыжок!';break;
   }
 }
 for(const cloud of s.platforms){if(cloud.star&&Math.hypot(p.x-(cloud.x+cloud.w/2),p.y-(cloud.y-27))<R+13){
   cloud.star=false;s.stars++;s.notice='Звезда +25';for(let i=0;i<8;i++)s.particles.push({x:cloud.x+cloud.w/2,y:cloud.y-27,vx:(s.rng()-.5)*150,vy:(s.rng()-.5)*150,life:.5,color:'#ffdb75'});
 }}
 if(p.y<215){const shift=215-p.y;p.y=215;s.climb+=shift;for(const cloud of s.platforms)cloud.y+=shift;for(const p of s.particles)p.y+=shift;}
 s.platforms=s.platforms.filter(x=>x.y<JH+75);
 while(s.platforms.length&&s.platforms.at(-1).y>-65)s.platforms.push(nextPlatform(s.platforms.at(-1),s.climb,s.rng));
 s.score=Math.floor(s.climb/10)+s.stars*25;
 s.particles=s.particles.filter(p=>p.life>0);for(const p of s.particles){p.x+=p.vx*dt;p.y+=p.vy*dt;p.life-=dt;}
 if(p.y>JH+55){s.phase='over';s.notice='Облако осталось высоко — попробуй ещё раз!';}
}
function rounded(ctx,x,y,w,h,r=8){
 r=Math.min(r,w/2,h/2);ctx.beginPath();ctx.moveTo(x+r,y);ctx.lineTo(x+w-r,y);ctx.quadraticCurveTo(x+w,y,x+w,y+r);ctx.lineTo(x+w,y+h-r);ctx.quadraticCurveTo(x+w,y+h,x+w-r,y+h);ctx.lineTo(x+r,y+h);ctx.quadraticCurveTo(x,y+h,x,y+h-r);ctx.lineTo(x,y+r);ctx.quadraticCurveTo(x,y,x+r,y);ctx.closePath();
}
function star(ctx,x,y,r,color='#ffdc78'){
 ctx.save();ctx.translate(x,y);ctx.fillStyle=color;ctx.beginPath();for(let i=0;i<10;i++){const a=i*Math.PI/5-Math.PI/2,d=i%2?r*.43:r;ctx.lineTo(Math.cos(a)*d,Math.sin(a)*d);}ctx.closePath();ctx.fill();ctx.restore();
}
function particles(ctx,s){for(const p of s.particles){ctx.globalAlpha=clamp(p.life*2,0,1);ctx.fillStyle=p.color;ctx.fillRect(p.x,p.y,3,3);}ctx.globalAlpha=1;}
function drawBreakout(ctx,s){
 const bg=ctx.createLinearGradient(0,0,W,H);bg.addColorStop(0,'#101c3c');bg.addColorStop(.6,'#12162e');bg.addColorStop(1,'#080c1a');ctx.fillStyle=bg;ctx.fillRect(0,0,W,H);
 ctx.strokeStyle='#7fa5f31a';ctx.lineWidth=1;for(let x=0;x<W;x+=32){ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x,H);ctx.stroke();}for(let y=0;y<H;y+=32){ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(W,y);ctx.stroke();}
 ctx.fillStyle='#9eadde55';for(let i=0;i<40;i++)ctx.fillRect(i*83%W,i*139%H,1+i%2,1+i%2);
 for(const b of s.bricks){if(b.hp<=0)continue;ctx.shadowColor=b.color;ctx.shadowBlur=10;rounded(ctx,b.x,b.y,b.w,b.h,6);ctx.fillStyle=b.color;ctx.fill();ctx.shadowBlur=0;ctx.fillStyle='#ffffff45';rounded(ctx,b.x+3,b.y+3,b.w-6,5,3);ctx.fill();if(b.hp>1){ctx.fillStyle='#263650';ctx.fillText('2',b.x+b.w/2-3,b.y+15);}}
 ctx.fillStyle='#182a49';rounded(ctx,10,PADDLE_Y-1,W-20,13,6);ctx.fill();ctx.shadowColor='#65d8ff';ctx.shadowBlur=16;rounded(ctx,s.paddle-s.paddleWidth/2,PADDLE_Y,s.paddleWidth,13,7);ctx.fillStyle='#83e2ff';ctx.fill();ctx.shadowBlur=0;
 ctx.fillStyle='#fff';ctx.shadowColor='#a7f8ff';ctx.shadowBlur=14;ctx.beginPath();ctx.arc(s.ball.x,s.ball.y,BALL_R,0,Math.PI*2);ctx.fill();ctx.shadowBlur=0;particles(ctx,s);
 ctx.fillStyle='#bdcef6';ctx.font='14px system-ui';ctx.textAlign='left';ctx.fillText('ВОЛНА '+s.level,22,32);ctx.textAlign='right';ctx.fillText('● '.repeat(s.lives).trim(),W-22,32);ctx.textAlign='left';
}
function drawJumper(ctx,s){
 const bg=ctx.createLinearGradient(0,0,0,JH);bg.addColorStop(0,'#142d61');bg.addColorStop(.45,'#294c8d');bg.addColorStop(1,'#10204a');ctx.fillStyle=bg;ctx.fillRect(0,0,W,JH);
 for(let i=0;i<28;i++){const y=(i*83+s.climb*.16)%JH,x=i*113%W;ctx.fillStyle=i%4?'#aaceff65':'#f9e6a8bb';ctx.beginPath();ctx.arc(x,y,i%4?1.5:2.8,0,Math.PI*2);ctx.fill();}
 ctx.fillStyle='#9ec9ff15';ctx.beginPath();ctx.moveTo(0,JH);for(let x=-20;x<=W+40;x+=70)ctx.lineTo(x,JH-75-(x*17%90));ctx.lineTo(W,JH);ctx.fill();
 for(const cloud of s.platforms){
   ctx.shadowColor='#9ee0ff';ctx.shadowBlur=10;ctx.fillStyle='#c1edff';rounded(ctx,cloud.x,cloud.y,cloud.w,17,8);ctx.fill();ctx.shadowBlur=0;
   ctx.fillStyle='#e8faff';for(let i=0;i<3;i++){ctx.beginPath();ctx.ellipse(cloud.x+cloud.w*(.2+i*.3),cloud.y+1,cloud.w*.15,9,0,0,Math.PI*2);ctx.fill();}
   if(cloud.star)star(ctx,cloud.x+cloud.w/2,cloud.y-27,12);
 }
 const p=s.player;ctx.save();ctx.translate(p.x,p.y);ctx.rotate(clamp(p.vx/1100,-.24,.24));ctx.shadowColor='#ffde8a';ctx.shadowBlur=10;
 ctx.fillStyle='#ffcb73';rounded(ctx,-17,-17,34,32,12);ctx.fill();ctx.shadowBlur=0;ctx.fillStyle='#385179';rounded(ctx,-11,-11,22,17,7);ctx.fill();
 ctx.fillStyle='#c6f7ff';ctx.fillRect(-6,-6,3,5);ctx.fillRect(4,-6,3,5);ctx.fillStyle='#e8f3ff';rounded(ctx,-17,12,12,7,3);ctx.fill();rounded(ctx,5,12,12,7,3);ctx.fill();ctx.restore();
 particles(ctx,s);
 ctx.font='14px system-ui';ctx.fillStyle='#d5e7ff';ctx.fillText('ВЫСОТА '+Math.floor(s.climb/10),20,26);ctx.textAlign='right';ctx.fillText('★ '+s.stars,W-20,26);ctx.textAlign='left';
}
function mountCanvas(container,kind,user){
 const conf=info[kind],record=recordKeeper(user,kind),isBreak=kind==='breakout';
 container.innerHTML='<section class="localArcade"><p class="localGameTag">На устройстве · без рейтинга и Coins</p><div class="localGameStats"><div><small>Очки</small><b data-local-score>0</b></div><div><small>Рекорд</small><b data-local-best>0</b></div><div><small data-local-extra-label></small><b data-local-extra></b></div></div><div class="localCanvasBox"><canvas width="480" height="'+(isBreak?H:JH)+'" aria-label="'+conf.title+'"></canvas><div class="localGameOverlay"><strong></strong><small></small></div></div><div class="localGameControls"><button type="button" class="localDirection" data-dir="-1" aria-label="Влево">←</button><button type="button" class="gamePrimary" data-local-start>Начать</button><button type="button" class="localDirection" data-dir="1" aria-label="Вправо">→</button></div><button type="button" class="gameSoft localRestart" data-local-restart>Заново</button><p class="localGameGuide">'+conf.guide+'</p><p class="localGameStatus" role="status"></p></section>';
 const $=s=>container.querySelector(s),canvas=$('canvas'),ctx=canvas.getContext('2d'),start=$('[data-local-start]'),overlay=$('.localGameOverlay');
 let state=isBreak?createBreakout():createJumper(),disposed=false,raf=0,last=0,target=null,drag=null,keys=new Set(),dirty=true;
 const buttons=new Map();
 function update(){
   const label=$('[data-local-extra-label]');label.textContent=isBreak?'Мячи':'Звёзды';
   const vals=[['[data-local-score]',state.score],['[data-local-best]',record.update(state.score)],['[data-local-extra]',isBreak?state.lives:state.stars]];
   for(const [selector,value] of vals)if($(selector).textContent!==String(value))$(selector).textContent=value;
   const phase=state.phase;start.textContent=phase==='playing'?'Пауза':phase==='paused'?'Продолжить':phase==='over'?'Ещё раз':isBreak&&state.lives<3?'Запустить мяч':'Начать';
   overlay.hidden=phase==='playing';if(!overlay.hidden){overlay.querySelector('strong').textContent=phase==='over'?'Игра завершена':phase==='paused'?'Пауза':state.notice;overlay.querySelector('small').textContent=phase==='over'?'Очки: '+state.score+' · Рекорд: '+record.best:phase==='paused'?'Нажми «Продолжить»':'Управляй стрелками или пальцем';}
   const status=$('.localGameStatus');if(status.textContent!==state.notice)status.textContent=state.notice;
 }
 function draw(){(isBreak?drawBreakout:drawJumper)(ctx,state);update();}
 function restart(){state=isBreak?createBreakout():createJumper();last=0;dirty=true;target=null;keys.clear();buttons.clear();draw();}
 function toggle(){
   if(state.phase==='over'){restart();state.phase='playing';state.notice='Новая попытка';}
   else if(state.phase==='playing'){state.phase='paused';state.notice='Пауза';}
   else {state.phase='playing';state.notice='Игра началась';}
   last=0;dirty=true;draw();
 }
 function tick(now){
   if(disposed)return;const dt=last?Math.min(.045,(now-last)/1000):0;last=now;
   const axis=clamp((keys.has('right')?1:0)-(keys.has('left')?1:0)+[...buttons.values()].reduce((a,b)=>a+b,0),-1,1);
   if(state.phase==='playing'||isBreak&&state.phase==='ready'&&(axis||target!==null)){
     let remaining=dt;while(remaining>0){const step=Math.min(1/120,remaining);(isBreak?stepBreakout:stepJumper)(state,step,axis,target);remaining-=step;}dirty=true;
   }
   if(dirty){draw();dirty=false;}raf=requestAnimationFrame(tick);
 }
 function keyDown(e){
   if(e.altKey||e.ctrlKey||e.metaKey||['INPUT','TEXTAREA','SELECT'].includes(e.target?.tagName))return;
   const key=e.key.toLowerCase();if(['arrowleft','a','ф'].includes(key)){e.preventDefault();keys.add('left');target=null;}
   else if(['arrowright','d','в'].includes(key)){e.preventDefault();keys.add('right');target=null;}
   else if(key===' '&&e.target?.tagName!=='BUTTON'){e.preventDefault();if(!e.repeat)toggle();}
 }
 function keyUp(e){const key=e.key.toLowerCase();if(['arrowleft','a','ф'].includes(key))keys.delete('left');if(['arrowright','d','в'].includes(key))keys.delete('right');}
 function blur(){keys.clear();buttons.clear();if(state.phase==='playing'){state.phase='paused';state.notice='Пауза';dirty=true;draw();}}
 function visibility(){if(document.hidden)blur();}
 function steer(e){const r=canvas.getBoundingClientRect();target=clamp((e.clientX-r.left)/r.width*W,0,W);}
 canvas.onpointerdown=e=>{if(!e.isPrimary)return;drag=e.pointerId;canvas.setPointerCapture?.(e.pointerId);steer(e);};
 canvas.onpointermove=e=>{if(e.pointerType==='mouse'&&isBreak||drag===e.pointerId)steer(e);};
 function release(e){if(drag===e.pointerId){drag=null;if(!isBreak)target=null;}}
 canvas.onpointerup=release;canvas.onpointercancel=release;canvas.onlostpointercapture=release;
 for(const button of container.querySelectorAll('[data-dir]')){
   button.onpointerdown=e=>{e.preventDefault();button.setPointerCapture?.(e.pointerId);buttons.set(e.pointerId,Number(button.dataset.dir));target=null;};
   const end=e=>buttons.delete(e.pointerId);button.onpointerup=end;button.onpointercancel=end;button.onlostpointercapture=end;
   button.onclick=e=>{if(e.detail===0){const value=Number(button.dataset.dir);if(isBreak)state.paddle=clamp(state.paddle+value*35,50,W-50);else target=clamp(state.player.x+value*70,0,W);dirty=true;}};
 }
 start.onclick=toggle;$('[data-local-restart]').onclick=restart;
 document.addEventListener('keydown',keyDown);document.addEventListener('keyup',keyUp);document.addEventListener('visibilitychange',visibility);window.addEventListener('blur',blur);
 draw();raf=requestAnimationFrame(tick);
 return ()=>{disposed=true;cancelAnimationFrame(raf);document.removeEventListener('keydown',keyDown);document.removeEventListener('keyup',keyUp);document.removeEventListener('visibilitychange',visibility);window.removeEventListener('blur',blur);};
}

const N=8,GEMS=[['●','голубой','#53c8ff'],['◆','фиолетовый','#af8dff'],['▲','жёлтый','#ffcf64'],['♥','розовый','#ff799f'],['■','зелёный','#6be5b0'],['✦','оранжевый','#ff9e61']];
const adjacent=(a,b)=>Math.abs(a%N-b%N)+Math.abs(Math.floor(a/N)-Math.floor(b/N))===1;
export function findMatches(board){
 const out=new Set();
 for(let row=0;row<N;row++)for(let col=0;col<N;){
   const i=row*N+col,value=board[i];let end=col+1;while(end<N&&board[row*N+end]===value)end++;
   if(value!=null&&end-col>=3)for(let k=col;k<end;k++)out.add(row*N+k);col=end;
 }
 for(let col=0;col<N;col++)for(let row=0;row<N;){
   const value=board[row*N+col];let end=row+1;while(end<N&&board[end*N+col]===value)end++;
   if(value!=null&&end-row>=3)for(let k=row;k<end;k++)out.add(k*N+col);row=end;
 }
 return out;
}
export function findMove(board){
 for(let a=0;a<board.length;a++)for(const b of [a%N<N-1?a+1:-1,a<N*(N-1)?a+N:-1]){
   if(b<0||board[a]===board[b])continue;const copy=board.slice();[copy[a],copy[b]]=[copy[b],copy[a]];
   if(findMatches(copy).size)return [a,b];
 }
 return null;
}
export function createMatchBoard(rng=Math.random){
 for(let attempt=0;attempt<80;attempt++){
   const board=[];
   for(let i=0;i<N*N;i++){
     const allowed=GEMS.map((_,n)=>n).filter(n=>!(i%N>=2&&board[i-1]===n&&board[i-2]===n)&&!(i>=2*N&&board[i-N]===n&&board[i-2*N]===n));
     board.push(allowed[Math.floor(rng()*allowed.length)]);
   }
   if(findMove(board))return board;
 }
 // Guaranteed small pattern (A B A / B A B) embedded in an alternating grid.
 const board=Array.from({length:64},(_,i)=>(i%N+Math.floor(i/N))%6);board[0]=0;board[1]=1;board[2]=0;board[9]=0;return board;
}
export function collapseBoard(board,matches,rng=Math.random){
 const out=board.slice();for(const index of matches)out[index]=null;
 for(let col=0;col<N;col++){
   let put=N-1;for(let row=N-1;row>=0;row--){const v=out[row*N+col];if(v!=null)out[put--*N+col]=v;}
   while(put>=0)out[put--*N+col]=Math.floor(rng()*GEMS.length);
 }
 return out;
}
function mountMatch(container,user){
 const record=recordKeeper(user,'match3');
 container.innerHTML='<section class="localArcade localMatch"><p class="localGameTag">На устройстве · без рейтинга и Coins</p><div class="localGameStats"><div><small>Очки</small><b data-local-score>0</b></div><div><small>Рекорд</small><b data-local-best>0</b></div><div><small>Ходы</small><b data-local-moves>25</b></div></div><div class="localMatchGoal"><span>Цель: 800 очков</span><div><i></i></div></div><div class="localGemGrid" role="group" aria-label="Поле три в ряд"></div><div class="localMatchControls"><button type="button" class="gameSoft" data-local-hint>Подсказка</button><button type="button" class="gamePrimary" data-local-restart>Заново</button></div><p class="localGameStatus" role="status">Выбери две соседние фишки</p><p class="localGameGuide">'+info.match3.guide+'</p></section>';
 const $=s=>container.querySelector(s),grid=$('.localGemGrid');let board=createMatchBoard(),score=0,moves=25,selected=-1,highlight=[],locked=false,disposed=false,timer=0,matched=new Set(),gesture=null;
 for(let i=0;i<64;i++){const b=document.createElement('button');b.type='button';b.dataset.gem=i;grid.append(b);}
 function status(text){$('.localGameStatus').textContent=text;}
 function render(){
   $('[data-local-score]').textContent=score;$('[data-local-best]').textContent=record.update(score);$('[data-local-moves]').textContent=moves;
   $('.localMatchGoal i').style.width=Math.min(100,score/800*100)+'%';$('[data-local-hint]').disabled=locked||moves===0;
   for(let i=0;i<board.length;i++){const btn=grid.children[i],[symbol,label,color]=GEMS[board[i]];btn.textContent=symbol;btn.style.setProperty('--gem',color);btn.setAttribute('aria-label','Строка '+(Math.floor(i/8)+1)+', столбец '+(i%8+1)+', '+label);btn.setAttribute('aria-pressed',String(selected===i));btn.classList.toggle('picked',selected===i);btn.classList.toggle('hint',highlight.includes(i));btn.classList.toggle('matched',matched.has(i));btn.disabled=locked||moves===0;}
 }
 function resolve(chain=1){
   if(disposed)return;matched=findMatches(board);
   if(matched.size&&chain<=18){locked=true;const gain=matched.size*10*chain;score+=gain;status('+'+gain+(chain>1?' · каскад ×'+chain:''));render();
     timer=setTimeout(()=>{if(disposed)return;board=collapseBoard(board,matched);matched=new Set();render();resolve(chain+1);},180);return;}
   if(matched.size){board=createMatchBoard();matched=new Set();}
   locked=false;if(moves===0)status(score>=800?'Цель выполнена! Итог: '+score+'.':'Ходы закончились. Итог: '+score+'.');
   else if(!findMove(board)){board=createMatchBoard();status('Нет ходов — поле обновлено.');}
   else status(score>=800?'Цель выполнена! Набери ещё больше.':'Следующий ход');render();
 }
 function choose(index){
   if(locked||moves===0||disposed)return;highlight=[];
   if(selected<0){selected=index;render();return;}
   if(selected===index){selected=-1;render();return;}
   if(!adjacent(selected,index)){selected=index;render();return;}
   const a=selected,b=index;selected=-1;[board[a],board[b]]=[board[b],board[a]];
   if(!findMatches(board).size){[board[a],board[b]]=[board[b],board[a]];status('Так линия не собирается. Попробуй другую пару.');render();return;}
   moves--;resolve();
 }
 grid.onclick=e=>{const cell=e.target.closest('[data-gem]');if(cell&&!gesture?.swiped)choose(Number(cell.dataset.gem));};
 grid.onpointerdown=e=>{const cell=e.target.closest('[data-gem]');if(cell&&e.isPrimary)gesture={index:Number(cell.dataset.gem),x:e.clientX,y:e.clientY,swiped:false};};
 grid.onpointerup=e=>{if(!gesture||!e.isPrimary)return;const dx=e.clientX-gesture.x,dy=e.clientY-gesture.y;if(Math.max(Math.abs(dx),Math.abs(dy))>24&&!locked&&moves>0){
   const a=gesture.index,b=Math.abs(dx)>Math.abs(dy)?a+(dx>0?1:-1):a+(dy>0?8:-8);
   if(b>=0&&b<64&&adjacent(a,b)){gesture.swiped=true;selected=a;choose(b);}
 }setTimeout(()=>{gesture=null;},0);};
 grid.onpointercancel=()=>{gesture=null;};
 $('[data-local-hint]').onclick=()=>{if(locked||!moves)return;highlight=findMove(board)||[];selected=-1;status('Поменяй местами две подсвеченные фишки.');render();};
 $('[data-local-restart]').onclick=()=>{clearTimeout(timer);board=createMatchBoard();score=0;moves=25;selected=-1;highlight=[];locked=false;matched=new Set();status('Выбери две соседние фишки');render();};
 render();return ()=>{disposed=true;clearTimeout(timer);grid.onclick=grid.onpointerdown=grid.onpointerup=grid.onpointercancel=null;};
}
export function mountLocalGame({container,kind,userId}){
 if(!container||!Object.hasOwn(info,kind))throw Error('Игра не найдена.');
 return kind==='match3'?mountMatch(container,userId):mountCanvas(container,kind,userId);
}
