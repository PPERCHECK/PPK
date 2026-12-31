(() => {
  'use strict';
  const tracks = window.NCS_COMPAT_TRACKS;
  if (!Array.isArray(tracks) || tracks.length !== 12) throw new Error('Не найдены трассы совместимого режима.');
  const cars = [
    { name: 'Vela GT', color: '#ff632d', speed: 122, accel: 63, turn: 2.25 },
    { name: 'Kestrel R', color: '#efb947', speed: 113, accel: 76, turn: 2.7 },
    { name: 'Nox RS', color: '#3eb7b6', speed: 137, accel: 56, turn: 1.95 },
    { name: 'Orion S', color: '#7d91ff', speed: 128, accel: 65, turn: 2.4 },
  ];
  const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
  const wrap = (x, n) => ((x % n) + n) % n;
  const angleDiff = (a, b) => wrap(a - b + Math.PI, 2 * Math.PI) - Math.PI;
  const root = document.createElement('main');
  root.className = 'ss-fallback ncs2';
  root.innerHTML = `
    <header class="ncs2-head"><a href="../games/" class="ncs2-back">‹ Игры</a><div><h1>NCS</h1><p>Совместимый режим · 2D</p></div><button type="button" id="ncs2-pause" disabled>Пауза</button></header>
    <div class="ncs2-toolbar">
      <label>Трасса<select id="ncs2-track" aria-label="Трасса"></select></label>
      <label>Машина<select id="ncs2-car" aria-label="Машина"></select></label>
      <label>Заезд<select id="ncs2-race" aria-label="Тип заезда"><option value="race">3 круга · ИИ</option><option value="trial">1 круг · соло</option></select></label>
      <label class="ncs2-assist"><input type="checkbox" id="ncs2-assist" checked> Помощь рулём</label>
      <button type="button" id="ncs2-start">На старт</button>
    </div>
    <section class="ncs2-stats" aria-label="Результаты заезда">
      <div><small>Позиция</small><strong id="ncs2-rank">—</strong></div>
      <div><small>Круг</small><strong id="ncs2-lap">1 / 3</strong></div>
      <div><small>Время</small><strong id="ncs2-time">00:00.0</strong></div>
      <div><small>Скорость</small><strong id="ncs2-speed">0 <small>км/ч</small></strong></div>
      <div><small>Рекорд</small><strong id="ncs2-best">—</strong></div>
    </section>
    <div class="ncs2-field">
      <canvas id="ncs2-view" role="img" aria-label="Гоночная трасса с видом сверху"></canvas>
      <canvas id="ncs2-map" width="170" height="130" aria-label="Мини-карта трассы"></canvas>
      <div id="ncs2-message" role="status">Выбери трассу и нажми «На старт».</div>
    </div>
    <div class="ncs2-controls" aria-label="Управление машиной"><div>
      <button type="button" data-drive="left" aria-label="Поворот налево">←</button><button type="button" data-drive="right" aria-label="Поворот направо">→</button>
    </div><span>WASD / стрелки · пробел — тормоз</span><div>
      <button type="button" data-drive="brake" aria-label="Тормоз">Тормоз</button><button type="button" data-drive="gas" class="ss-primary" aria-label="Газ">Газ</button>
    </div></div>`;
  document.body.append(root);
  document.body.classList.add('ncs-compatible');
  root.querySelector('.ncs2-back').hidden = window.self !== window.top || new URLSearchParams(location.search).get('embed') === '1';
  const $ = id => document.getElementById('ncs2-' + id);
  const trackSelect = $('track'), carSelect = $('car'), modeSelect = $('race'), assist = $('assist');
  for (const [i, t] of tracks.entries()) trackSelect.add(new Option(t[0], String(i)));
  for (const [i, c] of cars.entries()) carSelect.add(new Option(c.name, String(i)));
  const canvas = $('view'), ctx = canvas.getContext('2d'), map = $('map'), mctx = map.getContext('2d');
  if (!ctx || !mctx) { $('message').textContent = 'Для игры нужен Canvas 2D. Проверь настройки браузера.'; $('start').disabled = true; return; }
  let w = 1, h = 1, dpr = 1, route, car, samples, length, bounds, player, ai, desiredLaps, mode = 'ready', time = 0, progress = 0, previousS = 0, countdown = 0, countBeep = 0, record = Infinity, raf = 0;
  let lastFrame = 0;
  const inputs = new Set(), pointers = new Map(), keys = new Map([
    ['ArrowLeft','left'], ['a','left'], ['ф','left'], ['ArrowRight','right'], ['d','right'], ['в','right'],
    ['ArrowUp','gas'], ['w','gas'], ['ц','gas'], ['ArrowDown','brake'], ['s','brake'], ['ы','brake'], [' ','brake'],
  ]);
  const timeStr = secs => String(Math.floor(secs/60)).padStart(2,'0') + ':' + (secs%60).toFixed(1).padStart(4,'0');
  function smooth(points) {
    const out = [];
    for (let i=0; i<points.length; i++) {
      const a=points[wrap(i-1,points.length)], b=points[i], c=points[(i+1)%points.length], d=points[(i+2)%points.length];
      const steps=Math.max(6,Math.ceil(Math.hypot(c[0]-b[0],c[1]-b[1])/3));
      for(let j=0;j<steps;j++) {
        const t=j/steps, t2=t*t, t3=t2*t;
        const axis=k=>.5*((2*b[k])+(-a[k]+c[k])*t+(2*a[k]-5*b[k]+4*c[k]-d[k])*t2+(-a[k]+3*b[k]-3*c[k]+d[k])*t3);
        out.push({x:axis(0),y:axis(1),s:0});
      }
    }
    length=0;
    for(let i=0;i<out.length;i++){
      const p=out[i],q=out[(i+1)%out.length];p.s=length;p.seg=Math.hypot(q.x-p.x,q.y-p.y);p.angle=Math.atan2(q.y-p.y,q.x-p.x);length+=p.seg;
    }
    return out;
  }
  function at(s, lane=0) {
    s=wrap(s,length);
    let lo=0, hi=samples.length-1;
    while(lo<hi){const mid=Math.ceil((lo+hi)/2);if(samples[mid].s<=s)lo=mid;else hi=mid-1;}
    const p=samples[lo],q=samples[(lo+1)%samples.length], t=clamp((s-p.s)/(p.seg||1),0,1);
    return {x:p.x+(q.x-p.x)*t-Math.sin(p.angle)*lane,y:p.y+(q.y-p.y)*t+Math.cos(p.angle)*lane,angle:p.angle};
  }
  function nearest(x,y) {
    let best=null, dist2=Infinity;
    for(let i=0;i<samples.length;i++){
      const p=samples[i],q=samples[(i+1)%samples.length],vx=q.x-p.x,vy=q.y-p.y;
      const t=clamp(((x-p.x)*vx+(y-p.y)*vy)/(p.seg*p.seg||1),0,1);
      const px=p.x+t*vx,py=p.y+t*vy,d=(x-px)**2+(y-py)**2;
      if(d<dist2){dist2=d;best={x:px,y:py,s:p.s+p.seg*t,angle:p.angle};}
    }
    best.dist=Math.sqrt(dist2);return best;
  }
  function readBest() {
    try {const n=Number(localStorage.getItem('ssait-ncs-2d-v1-'+trackSelect.value+'-'+desiredLaps));return n>0?n:Infinity;} catch { return Infinity; }
  }
  function configure() {
    route=tracks[Number(trackSelect.value)]; car=cars[Number(carSelect.value)]; samples=smooth(route[2]);
    bounds={minX:Math.min(...samples.map(p=>p.x)),maxX:Math.max(...samples.map(p=>p.x)),minY:Math.min(...samples.map(p=>p.y)),maxY:Math.max(...samples.map(p=>p.y))};
    player={...at(0),speed:0,velocityAngle:at(0).angle}; progress=0;previousS=0;
    desiredLaps=modeSelect.value==='race'?3:1; ai=desiredLaps===3?[
      {progress:-17,speed:91,lane:-11,color:'#69c7ff'}, {progress:-31,speed:84,lane:9,color:'#edce63'}, {progress:-45,speed:78,lane:0,color:'#c390ff'}
    ]:[];
    record=readBest(); time=0; mode='ready'; $('pause').disabled=true; $('pause').textContent='Пауза'; $('start').textContent='На старт';
    $('message').textContent='Выбери трассу и нажми «На старт».';
    for (const input of [trackSelect,carSelect,modeSelect]) input.disabled=false;
    updateHud();
  }
  function start() {
    configure(); $('start').blur(); mode='count'; countdown=2.8; countBeep=3; $('pause').disabled=true; $('start').textContent='Заново';
    for(const input of [trackSelect,carSelect,modeSelect])input.disabled=true;
  }
  function pause() {
    if(mode==='racing'){mode='paused';$('pause').textContent='Продолжить';$('message').textContent='Заезд на паузе';clearInputs();}
    else if(mode==='paused'){mode='racing';$('pause').textContent='Пауза';$('message').textContent='';lastFrame=performance.now();}
  }
  function finish() {
    mode='finish'; $('pause').disabled=true; $('pause').textContent='Пауза'; $('start').textContent='Ещё заезд';
    for(const input of [trackSelect,carSelect,modeSelect])input.disabled=false;
    const better=time < record;
    if(better){record=time;try{localStorage.setItem('ssait-ncs-2d-v1-'+trackSelect.value+'-'+desiredLaps,String(record));}catch{}}
    $('message').textContent='Финиш! '+timeStr(time)+(better?' · Новый рекорд':'')+(ai.length?' · Место '+rank()+' из 4':'');
    clearInputs();
  }
  function rank(){return 1+ai.filter(o=>o.progress>progress).length;}
  function updateHud() {
    $('rank').textContent=ai.length?rank()+' / 4':'—';
    $('lap').textContent=Math.min(desiredLaps,Math.max(1,Math.floor(progress/length)+1))+' / '+desiredLaps;
    $('time').textContent=timeStr(time);
    $('speed').firstChild.textContent=String(Math.round(Math.abs(player.speed)*2.3))+' ';
    $('best').textContent=isFinite(record)?timeStr(record):'—';
  }
  function down(key){return inputs.has(key)||[...pointers.values()].includes(key);}
  function clearInputs(){inputs.clear();pointers.clear();root.querySelectorAll('[data-drive]').forEach(b=>b.classList.remove('held'));}
  function update(dt) {
    if(mode==='count'){
      countdown-=dt; countBeep=Math.max(1,Math.ceil(countdown));$('message').textContent=countBeep>0?String(countBeep):'Старт!';
      if(countdown<=0){mode='racing';$('pause').disabled=false;$('message').textContent='';}
      return;
    }
    if(mode!=='racing')return;
    time+=dt;
    const road=nearest(player.x,player.y), offroad=road.dist>20;
    const throttle=down('gas'), brake=down('brake'), turn=(down('right')?1:0)-(down('left')?1:0);
    if(throttle)player.speed+=car.accel*dt;
    else if(brake)player.speed-=94*dt;
    else player.speed*=Math.exp(-1.6*dt);
    if(offroad)player.speed*=Math.exp(-3.2*dt);
    player.speed=clamp(player.speed,-26,offroad?48:car.speed);
    let steering=turn*car.turn*(0.6+Math.min(Math.abs(player.speed)/40,.4));
    if(assist.checked && Math.abs(turn)===0 && player.speed>0) {
      const target=at(road.s+15+Math.abs(player.speed)*.26);
      const desired=Math.atan2(target.y-player.y,target.x-player.x);
      steering=clamp(angleDiff(desired,player.angle)*3.3,-4.2,4.2);
    }
    if(Math.abs(player.speed)>1)player.angle=wrap(player.angle+steering*dt*(player.speed<0?-1:1),Math.PI*2);
    player.velocityAngle+=angleDiff(player.angle,player.velocityAngle)*Math.min(1,dt*11);
    player.x=clamp(player.x+Math.cos(player.velocityAngle)*player.speed*dt,bounds.minX-55,bounds.maxX+55);
    player.y=clamp(player.y+Math.sin(player.velocityAngle)*player.speed*dt,bounds.minY-55,bounds.maxY+55);
    const next=nearest(player.x,player.y), delta=wrap(next.s-previousS+length/2,length)-length/2;
    // Keep progress continuous; crossing a nearby road or cutting a corner can't skip a lap.
    if(next.dist<27 && Math.abs(delta)<Math.max(8,Math.abs(player.speed)*dt*2.8))progress=Math.max(0,progress+delta);
    previousS=next.s;
    for(const [i,o] of ai.entries()){
      o.progress=Math.min(length*desiredLaps,o.progress+(o.speed+4*Math.sin(time*.6+i))*dt);
      const p=at(o.progress,o.lane);
      if(Math.hypot(p.x-player.x,p.y-player.y)<9 && player.speed>o.speed)player.speed=Math.max(o.speed*.76,player.speed-95*dt);
    }
    $('message').textContent=next.dist>24?'За пределами трассы — вернись на дорогу':'';
    if(progress>=length*desiredLaps-1)finish();
    updateHud();
  }
  function path(context){
    context.beginPath();
    for(let i=0;i<samples.length;i++){const p=samples[i];if(i===0)context.moveTo(p.x,p.y);else context.lineTo(p.x,p.y);}
    context.closePath();
  }
  function drawRacer(context,p,color,isPlayer=false){
    context.save();context.translate(p.x,p.y);context.rotate(p.angle);
    context.fillStyle='#0a0c12a0';context.fillRect(-6,-4,14,9);
    context.fillStyle='#14171d';for(const dx of [-5,3])for(const dy of [-5,3])context.fillRect(dx,dy,4,2);
    context.fillStyle=color;context.fillRect(-7,-3.9,14,7.8);
    context.fillStyle='#b8e4ed';context.fillRect(-1,-3,4,6);
    context.fillStyle='#27343c';context.fillRect(-4,-2.8,2.7,5.6);
    context.fillStyle='#fff4c2';context.fillRect(6,-3.5,1.3,1.6);context.fillRect(6,1.9,1.3,1.6);
    context.fillStyle='#f8696a';context.fillRect(-7,-3.5,1.4,1.6);context.fillRect(-7,1.9,1.4,1.6);
    if(isPlayer){
      context.fillStyle='#fff';context.beginPath();context.moveTo(12,0);context.lineTo(9,-2.5);context.lineTo(9,2.5);context.fill();
      context.strokeStyle='white';context.lineWidth=.85;context.strokeRect(-7,-3.9,14,7.8);
    }
    context.restore();
  }
  function draw(){
    ctx.setTransform(dpr,0,0,dpr,0,0);ctx.fillStyle=route[1];ctx.fillRect(0,0,w,h);
    const zoom=w<540?1.38:Math.max(1.45,Math.min(2.2,w/430));
    ctx.save();ctx.translate(w*.5,h*.62);ctx.scale(zoom,zoom);ctx.rotate(-player.angle-Math.PI/2);ctx.translate(-player.x,-player.y);
    // Faint terrain grid and procedural roadside scenery add motion cues without textures.
    const rad=Math.max(w,h)/zoom+100;
    ctx.strokeStyle='#ffffff0b';ctx.lineWidth=1;
    for(let x=Math.floor((player.x-rad)/40)*40;x<player.x+rad;x+=40){ctx.beginPath();ctx.moveTo(x,player.y-rad);ctx.lineTo(x,player.y+rad);ctx.stroke();}
    for(let y=Math.floor((player.y-rad)/40)*40;y<player.y+rad;y+=40){ctx.beginPath();ctx.moveTo(player.x-rad,y);ctx.lineTo(player.x+rad,y);ctx.stroke();}
    for(let i=0;i<samples.length;i+=13){const p=samples[i];for(const side of [-1,1]){
      const x=p.x-Math.sin(p.angle)*(32+7*Math.sin(i))*side,y=p.y+Math.cos(p.angle)*(32+7*Math.sin(i))*side;
      // Do not put props on neighboring stretches of track.
      if(Math.hypot(x-player.x,y-player.y)>rad)continue;
      ctx.fillStyle=route[0].includes('Орбита')?'#342f58':'#24302e8c';
      ctx.beginPath();ctx.arc(x+1.5,y+1.5,5+(i%3),0,Math.PI*2);ctx.fill();
      ctx.fillStyle='#def1cc38';ctx.beginPath();ctx.arc(x,y,3.8+(i%3),0,Math.PI*2);ctx.fill();
    }}
    ctx.lineJoin='round';ctx.lineCap='round';
    path(ctx);ctx.strokeStyle='#171d25a0';ctx.lineWidth=50;ctx.stroke();
    ctx.strokeStyle='#e2dcca';ctx.lineWidth=43;ctx.stroke();ctx.strokeStyle='#333840';ctx.lineWidth=38;ctx.stroke();
    ctx.strokeStyle='#d5dadf70';ctx.lineWidth=.9;ctx.setLineDash([6,7]);ctx.stroke();ctx.setLineDash([]);
    for(let s=0;s<length;s+=30){
      const p=at(s);ctx.save();ctx.translate(p.x,p.y);ctx.rotate(p.angle);
      ctx.fillStyle='#ff7046';ctx.fillRect(-3,-21,6,2.3);ctx.fillRect(-3,18.7,6,2.3);ctx.restore();
    }
    const finishLine=at(0);ctx.save();ctx.translate(finishLine.x,finishLine.y);ctx.rotate(finishLine.angle);
    for(let i=0;i<8;i++)for(let j=0;j<2;j++){ctx.fillStyle=(i+j)%2?'#111':'#fff';ctx.fillRect(j*2.35-2.35,i*4.5-18,2.35,4.5);}ctx.restore();
    for(const o of ai)drawRacer(ctx,at(o.progress,o.lane),o.color);
    drawRacer(ctx,player,car.color,true);ctx.restore();
    drawMap();
  }
  function drawMap(){
    const mw=map.width,mh=map.height,scale=Math.min((mw-20)/(bounds.maxX-bounds.minX),(mh-20)/(bounds.maxY-bounds.minY));
    const offX=(mw-(bounds.maxX-bounds.minX)*scale)/2-bounds.minX*scale, offY=(mh-(bounds.maxY-bounds.minY)*scale)/2-bounds.minY*scale;
    mctx.setTransform(1,0,0,1,0,0);mctx.clearRect(0,0,mw,mh);mctx.fillStyle='#121722e8';mctx.fillRect(0,0,mw,mh);
    mctx.save();mctx.translate(offX,offY);mctx.scale(scale,scale);path(mctx);mctx.strokeStyle='#a8aeb6';mctx.lineWidth=3/scale;mctx.stroke();mctx.restore();
    const dot=(p,c,r)=>{mctx.fillStyle=c;mctx.beginPath();mctx.arc(p.x*scale+offX,p.y*scale+offY,r,0,Math.PI*2);mctx.fill();};
    for(const o of ai)dot(at(o.progress,o.lane),o.color,2.1);
    dot(at(0),'#ffffff',2.2);dot(player,car.color,3.7);
  }
  function resize(){
    const box=canvas.getBoundingClientRect();w=Math.max(1,box.width);h=Math.max(1,box.height);
    dpr=Math.min(2,window.devicePixelRatio||1);canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);
  }
  function frame(now){
    const dt=clamp((now-lastFrame)/1000,0,.05);lastFrame=now;update(dt);draw();raf=requestAnimationFrame(frame);
  }
  for(const select of [trackSelect,carSelect,modeSelect])select.addEventListener('change',configure);
  $('start').addEventListener('click',start);$('pause').addEventListener('click',pause);
  addEventListener('keydown',e=>{
    if(e.target instanceof HTMLInputElement||e.target instanceof HTMLSelectElement||e.target instanceof HTMLTextAreaElement)return;
    const key=e.key.length===1?e.key.toLowerCase():e.key,k=keys.get(key);
    if(k){e.preventDefault();inputs.add(k);}
    else if(key==='Escape'&&!e.repeat)pause();
    else if((key==='r'||key==='к')&&!e.repeat)start();
  });
  addEventListener('keyup',e=>{const key=e.key.length===1?e.key.toLowerCase():e.key;const k=keys.get(key);if(k)inputs.delete(k);});
  for(const b of root.querySelectorAll('[data-drive]')){
    b.addEventListener('pointerdown',e=>{e.preventDefault();b.setPointerCapture(e.pointerId);pointers.set(e.pointerId,b.dataset.drive);b.classList.add('held');});
    function stop(e){pointers.delete(e.pointerId);if(![...pointers.values()].includes(b.dataset.drive))b.classList.remove('held');}
    for(const name of ['pointerup','pointercancel','lostpointercapture'])b.addEventListener(name,stop);
  }
  addEventListener('blur',clearInputs);
  document.addEventListener('visibilitychange',()=>{if(document.hidden){clearInputs();if(mode==='racing')pause();}});
  if(typeof ResizeObserver==='function')new ResizeObserver(resize).observe(canvas);
  addEventListener('resize',resize);
  configure();resize();lastFrame=performance.now();raf=requestAnimationFrame(frame);
  addEventListener('pagehide',()=>cancelAnimationFrame(raf),{once:true});
})();
