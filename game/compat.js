(() => {
  'use strict';
  const root=document.createElement('main');root.className='ss-fallback beblox2';
  root.innerHTML=`
    <header class="beblox2-head"><a href="../games/" class="beblox2-back">‹ Игры</a><div><h1>Beblox</h1><p>Совместимый режим · 2D</p></div><button id="bb2-sound" type="button" aria-pressed="false">Звук выключен</button></header>
    <div class="beblox2-dashboard">
      <section><small>Миссия · сигналы</small><strong id="bb2-mission">Собери сигналы: 0 / 3</strong><progress id="bb2-progress" value="0" max="3"></progress></section>
      <section><small>Режим</small><strong id="bb2-mode">Пешком</strong><span id="bb2-speed">0 км/ч</span></section>
      <section><small>Навигация</small><strong id="bb2-goal">Ближайший сигнал</strong><span id="bb2-distance"></span></section>
      <button id="bb2-reset" type="button">Заново</button>
    </div>
    <div class="beblox2-field">
      <canvas id="bb2-view" role="img" aria-label="Городская карта с видом сверху"></canvas>
      <canvas id="bb2-map" width="160" height="160" aria-label="Мини-карта города"></canvas>
      <div id="bb2-prompt" role="status">Подойди к машине или светящемуся сигналу.</div>
      <div id="bb2-toast" role="status" hidden></div>
    </div>
    <div class="beblox2-controls" aria-label="Управление">
      <div class="beblox2-dpad">
        <button data-move="up" type="button" aria-label="Вперёд">↑</button>
        <button data-move="left" type="button" aria-label="Влево">←</button>
        <button data-move="down" type="button" aria-label="Назад">↓</button>
        <button data-move="right" type="button" aria-label="Вправо">→</button>
      </div>
      <p>WASD / стрелки — движение · Shift — бег · E — взаимодействие</p>
      <div><button data-move="boost" type="button" aria-label="Ускориться">Бег / газ</button><button id="bb2-interact" type="button" aria-label="Взаимодействовать">E · Действие</button></div>
    </div>`;
  document.body.append(root);document.body.classList.add('beblox-compatible');
  root.querySelector('.beblox2-back').hidden=window.self!==window.top||new URLSearchParams(location.search).get('embed')==='1';
  const $=id=>document.getElementById('bb2-'+id);
  const canvas=$('view'),ctx=canvas.getContext('2d'),map=$('map'),mc=map.getContext('2d');
  if(!ctx||!mc){$('prompt').textContent='Для игры нужен Canvas 2D.';return;}
  const clamp=(n,a,b)=>Math.max(a,Math.min(b,n)), hypot=Math.hypot;
  const storeKey='ssait-beblox-signals-v1';
  let found=new Set();
  try{const saved=JSON.parse(localStorage.getItem(storeKey)||'[]');if(Array.isArray(saved))found=new Set(saved.filter(i=>Number.isInteger(i)&&i>=0&&i<3));}catch{}
  const roads=[-116,-58,0,58,116];
  const buildings=[],parks=[],trees=[];
  const palette=['#a69b90','#c0b5a4','#7d9a95','#ad856f','#c2b9a2','#78897f'];
  let seed=127;
  const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
  for(let ix=-2;ix<2;ix++)for(let iy=-2;iy<2;iy++){
    const cx=(ix+.5)*58,cy=(iy+.5)*58;
    for(const sx of [-1,1])for(const sy of [-1,1]){
      const x=cx+sx*(14.2+rand()*2),y=cy+sy*(14.2+rand()*2),w=11+rand()*6,h=10+rand()*7;
      buildings.push({x,y,w,h,color:palette[Math.floor(rand()*palette.length)]});
    }
    parks.push({x:cx,y:cy});
  }
  for(const r of roads)for(let p=-145;p<=145;p+=16){if(roads.some(other=>Math.abs(p-other)<12))continue;
    trees.push({x:p,y:r-9},{x:r+9,y:p});}
  const signals=[{x:0,y:-58},{x:58,y:0},{x:0,y:58}];
  const player={x:-24,y:0,angle:0},car={x:-14,y:0,angle:0,velocity:0};
  const traffic=[
    {axis:'x',lane:-58,offset:-3,position:-108,dir:1,speed:14,color:'#679d9c'},
    {axis:'x',lane:58,offset:3,position:72,dir:-1,speed:10,color:'#d4b578'},
    {axis:'y',lane:58,offset:-3,position:-94,dir:-1,speed:12,color:'#7091b4'},
    {axis:'y',lane:-58,offset:3,position:92,dir:1,speed:16,color:'#ce856e'}
  ];
  let driving=false, w=1,h=1,dpr=1,time=0,last=0,raf=0,toastTimer,resetTimer,confirmReset=false,sound=false,audio;
  let camX=player.x,camY=player.y;
  const inputs=new Set(),pointers=new Map();
  const keyMap=new Map([
    ['ArrowUp','up'],['w','up'],['ц','up'],['ArrowDown','down'],['s','down'],['ы','down'],['ArrowLeft','left'],['a','left'],['ф','left'],['ArrowRight','right'],['d','right'],['в','right'],['Shift','boost']
  ]);
  const active=()=>driving?car:player;
  const distance=(a,b)=>hypot(a.x-b.x,a.y-b.y);
  const down=k=>inputs.has(k)||[...pointers.values()].includes(k);
  function permitted(x,y,r=1.5){
    return x>=-154 && x<=154 && y>=-154 && y<=154 && !buildings.some(b=>Math.abs(x-b.x)<b.w/2+r&&Math.abs(y-b.y)<b.h/2+r);
  }
  function move(actor,dx,dy,r){
    if(permitted(actor.x+dx,actor.y,r))actor.x+=dx;
    if(permitted(actor.x,actor.y+dy,r))actor.y+=dy;
  }
  function nearbySignal(radius=6){return signals.findIndex((s,i)=>!found.has(i)&&distance(active(),s)<radius);}
  function toast(message){$('toast').hidden=false;$('toast').textContent=message;clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('toast').hidden=true,2600);}
  function tone(frequency=620){
    if(!sound)return;try{
      audio||=new (window.AudioContext||window.webkitAudioContext)();
      if(audio.state==='suspended')audio.resume().catch(()=>{});
      const osc=audio.createOscillator(),gain=audio.createGain();osc.type='sine';osc.frequency.value=frequency;
      gain.gain.setValueAtTime(.055,audio.currentTime);gain.gain.exponentialRampToValueAtTime(.001,audio.currentTime+.17);osc.connect(gain);gain.connect(audio.destination);osc.start();osc.stop(audio.currentTime+.17);
    }catch{}
  }
  function save(){try{localStorage.setItem(storeKey,JSON.stringify([...found]));}catch{}}
  function interact(){
    const near=nearbySignal();
    if(near>=0){found.add(near);save();tone(found.size===3?880:660);toast(found.size===3?'Миссия выполнена! Все три сигнала найдены.':'Сигнал найден · '+found.size+' / 3');updateHud();return;}
    if(driving){
      const offset=4;const options=[car.angle+Math.PI/2,car.angle-Math.PI/2,car.angle+Math.PI,0];
      const exit=options.map(a=>({x:car.x+Math.cos(a)*offset,y:car.y+Math.sin(a)*offset})).find(p=>permitted(p.x,p.y));
      if(!exit){toast('Здесь тесно, остановись на свободном месте.');return;}
      driving=false;Object.assign(player,exit);player.angle=car.angle;car.velocity=0;toast('Ты вышел из машины.');tone(330);
    }else if(distance(player,car)<6){driving=true;car.velocity=0;toast('Машина заведена. Хорошей дороги!');tone(220);}
    else toast('Подойди ближе к машине или светящемуся сигналу.');
    updateHud();
  }
  function updateHud(){
    $('mission').textContent=found.size===3?'Миссия завершена!':'Собери сигналы: '+found.size+' / 3';
    $('progress').value=found.size;$('mode').textContent=driving?'За рулём':'Пешком';
    $('speed').textContent=driving?Math.round(Math.abs(car.velocity)*3.2)+' км/ч':'Исследуй город';
    const remaining=signals.filter((_,i)=>!found.has(i)).sort((a,b)=>distance(active(),a)-distance(active(),b));
    if(remaining.length){const target=remaining[0], dx=target.x-active().x,dy=target.y-active().y;
      const direction=['→','↘','↓','↙','←','↖','↑','↗'][((Math.round(Math.atan2(dy,dx)/(Math.PI/4))%8)+8)%8];
      $('goal').textContent=direction+' Ближайший сигнал';$('distance').textContent=Math.round(distance(active(),target))+' м';
    }else{$('goal').textContent='Свободный мир';$('distance').textContent='Можно гулять и кататься';}
    $('prompt').textContent=nearbySignal()>=0?'E · Собрать сигнал':driving?'E · Выйти из машины':distance(player,car)<6?'E · Сесть в машину':'';
  }
  function update(dt){
    time+=dt;
    for(const t of traffic){t.position+=t.dir*t.speed*dt;if(t.position>155)t.position=-155;if(t.position<-155)t.position=155;}
    const v=(down('up')?1:0)-(down('down')?1:0),s=(down('right')?1:0)-(down('left')?1:0);
    if(driving){
      if(v)car.velocity+=v*dt*(down('boost')?36:24);
      else car.velocity*=Math.exp(-2.2*dt);
      car.velocity=clamp(car.velocity,-12,down('boost')?41:32);
      if(Math.abs(car.velocity)>.6)car.angle+=s*dt*2.7*(car.velocity<0?-1:1)*clamp(Math.abs(car.velocity)/5,.3,1);
      const dx=Math.cos(car.angle)*car.velocity*dt,dy=Math.sin(car.angle)*car.velocity*dt,oldX=car.x,oldY=car.y;
      move(car,dx,dy,2.4);if(hypot(car.x-oldX,car.y-oldY)<hypot(dx,dy)*.4)car.velocity*=.25;
      // Slow down when passing ambient traffic; cars never trap the player.
      for(const t of traffic){const p=trafficPosition(t);if(distance(p,car)<4)car.velocity*=.9;}
    }else if(v||s){
      const norm=hypot(v,s),vel=down('boost')?23:14;move(player,s/norm*vel*dt,-v/norm*vel*dt,1);
      player.angle=Math.atan2(-v,s);
    }
    camX+=(active().x-camX)*Math.min(1,dt*7);camY+=(active().y-camY)*Math.min(1,dt*7);
    updateHud();
  }
  function trafficPosition(t){
    return t.axis==='x'?{x:t.position,y:t.lane+t.offset,angle:t.dir>0?0:Math.PI}:{x:t.lane+t.offset,y:t.position,angle:t.dir>0?Math.PI/2:-Math.PI/2};
  }
  function drawCar(context,p,color){
    context.save();context.translate(p.x,p.y);context.rotate(p.angle);
    context.fillStyle='#11151c88';context.fillRect(-2.6,-1.3,5.6,3);
    context.fillStyle='#15171b';for(const dx of [-1.6,1])for(const dy of [-1.2,.7])context.fillRect(dx,dy,.7,.5);
    context.fillStyle=color;context.fillRect(-2.4,-1.05,4.8,2.1);
    context.fillStyle='#b9dbe0';context.fillRect(-.9,-.85,1.9,1.7);
    context.fillStyle='#32434a';context.fillRect(-1.6,-.8,.7,1.6);context.fillStyle='#fff0b0';context.fillRect(2,-.8,.45,.5);context.fillRect(2,.3,.45,.5);
    context.restore();
  }
  function drawPlayer(context){
    context.save();context.translate(player.x,player.y);context.rotate(player.angle);
    context.fillStyle='#11172299';context.beginPath();context.ellipse(.5,.4,1.4,.95,0,0,Math.PI*2);context.fill();
    context.fillStyle='#2d84a9';context.fillRect(-.95,-.74,1.9,1.48);
    context.fillStyle='#e2bba0';context.beginPath();context.arc(.55,0,.62,0,Math.PI*2);context.fill();
    context.strokeStyle='white';context.lineWidth=.2;context.strokeRect(-.95,-.74,1.9,1.48);context.restore();
  }
  function drawCity(context, detailed){
    context.fillStyle='#748779';context.fillRect(-168,-168,336,336);
    context.fillStyle='#859482';for(const p of parks){context.fillRect(p.x-20,p.y-20,40,40);}
    context.fillStyle='#b9b8a5';for(const r of roads){context.fillRect(-160,r-9,320,18);context.fillRect(r-9,-160,18,320);}
    context.fillStyle='#414b51';for(const r of roads){context.fillRect(-160,r-6.5,320,13);context.fillRect(r-6.5,-160,13,320);}
    if(detailed){
      context.lineWidth=.25;context.strokeStyle='#dfd8b7';context.setLineDash([2.4,2.4]);
      for(const r of roads){context.beginPath();context.moveTo(-160,r);context.lineTo(160,r);context.moveTo(r,-160);context.lineTo(r,160);context.stroke();}
      context.setLineDash([]);context.fillStyle='#f0eee3';
      for(const x of roads)for(const y of roads)for(let i=-5;i<=5;i+=2){context.fillRect(x+i,y-8.5,1.1,2.1);context.fillRect(x+i,y+6.6,1.1,2.1);}
      // District detail: shops, roofs, trees and small road crossings.
      for(const t of trees){
        context.fillStyle='#293e3666';context.beginPath();context.arc(t.x+.8,t.y+.8,2.7,0,Math.PI*2);context.fill();
        context.fillStyle='#4b7161';context.beginPath();context.arc(t.x,t.y,2.2,0,Math.PI*2);context.fill();
        context.fillStyle='#7fa78c';context.beginPath();context.arc(t.x-.65,t.y-.65,1.1,0,Math.PI*2);context.fill();
      }
    }
    for(const b of buildings){
      if(detailed){context.fillStyle='#26352d55';context.fillRect(b.x-b.w*.5+1.6,b.y-b.h*.5+1.6,b.w,b.h);}
      context.fillStyle=b.color;context.fillRect(b.x-b.w*.5,b.y-b.h*.5,b.w,b.h);
      if(detailed){
        context.strokeStyle='#2e3b3b';context.lineWidth=.25;context.strokeRect(b.x-b.w*.5,b.y-b.h*.5,b.w,b.h);
        context.fillStyle='#e2dcca';context.fillRect(b.x-b.w*.5+.7,b.y-b.h*.5+.7,b.w-1.4,.7);
        context.fillStyle='#637978';context.fillRect(b.x-b.w*.25,b.y-b.h*.22,b.w*.5,b.h*.44);
        context.fillStyle='#a1b0a7';context.fillRect(b.x-b.w*.25+.25,b.y-b.h*.22+.25,b.w*.5-.5,b.h*.44-.5);
        for(let i=-b.w*.5+1.5;i<b.w*.5-1;i+=2){context.fillStyle='#456268';context.fillRect(b.x+i,b.y+b.h*.5-.85,1.2,.65);}
      }
    }
  }
  function drawSignal(context,p){
    const glow=2.3+Math.sin(time*3)*.65;
    context.save();context.translate(p.x,p.y);
    context.fillStyle='#ffdc8050';context.beginPath();context.arc(0,0,glow+1,0,Math.PI*2);context.fill();
    context.strokeStyle='#ffefb0';context.lineWidth=.35;context.beginPath();context.arc(0,0,glow,0,Math.PI*2);context.stroke();
    context.rotate(time*.7);context.fillStyle='#ffcc54';context.fillRect(-1.3,-1.3,2.6,2.6);
    context.strokeStyle='#fff9cc';context.strokeRect(-1.3,-1.3,2.6,2.6);context.restore();
  }
  function draw(){
    ctx.setTransform(dpr,0,0,dpr,0,0);ctx.fillStyle='#5e756b';ctx.fillRect(0,0,w,h);
    const zoom=w<540?3.5:Math.max(3.2,Math.min(5,w/166));
    ctx.save();ctx.translate(w/2,h/2);ctx.scale(zoom,zoom);ctx.translate(-camX,-camY);
    drawCity(ctx,true);
    signals.forEach((s,i)=>{if(!found.has(i))drawSignal(ctx,s);});
    for(const t of traffic)drawCar(ctx,trafficPosition(t),t.color);
    drawCar(ctx,car,'#ff8159');if(!driving)drawPlayer(ctx);
    const p=active();ctx.strokeStyle='#fefefe';ctx.lineWidth=.28;ctx.beginPath();ctx.arc(p.x,p.y,driving?3.6:2.1,0,Math.PI*2);ctx.stroke();ctx.restore();
    // Mini-map covers the whole area, showing all uncollected signals and the car.
    const ms=map.width/336;
    mc.setTransform(ms,0,0,ms,map.width/2,map.height/2);drawCity(mc,false);
    const dot=(p,c,r)=>{mc.fillStyle=c;mc.beginPath();mc.arc(p.x,p.y,r,0,Math.PI*2);mc.fill();};
    signals.forEach((s,i)=>{if(!found.has(i))dot(s,'#ffda67',5.5);});dot(car,'#ff632d',4);dot(active(),'#fff',3.4);
  }
  function resize(){const rect=canvas.getBoundingClientRect();w=Math.max(1,rect.width);h=Math.max(1,rect.height);dpr=Math.min(2,window.devicePixelRatio||1);canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);}
  function frame(now){const dt=clamp((now-last)/1000,0,.05);last=now;update(dt);draw();raf=requestAnimationFrame(frame);}
  function clear(){inputs.clear();pointers.clear();root.querySelectorAll('[data-move]').forEach(b=>b.classList.remove('held'));}
  function reset(){
    if(!confirmReset){confirmReset=true;$('reset').textContent='Подтвердить';toast('Нажми «Подтвердить», чтобы начать миссию заново.');clearTimeout(resetTimer);resetTimer=setTimeout(()=>{confirmReset=false;$('reset').textContent='Заново';},4000);return;}
    confirmReset=false;clearTimeout(resetTimer);$('reset').textContent='Заново';
    found=new Set();save();Object.assign(player,{x:-24,y:0,angle:0});Object.assign(car,{x:-14,y:0,angle:0,velocity:0});driving=false;camX=player.x;camY=player.y;
    toast('Новый старт. Найди три сигнала в городе.');updateHud();
  }
  $('reset').addEventListener('click',reset);
  $('sound').addEventListener('click',()=>{sound=!sound;$('sound').textContent=sound?'Звук включён':'Звук выключен';$('sound').setAttribute('aria-pressed',String(sound));tone();});
  $('interact').addEventListener('click',interact);
  addEventListener('keydown',e=>{
    if(e.target instanceof HTMLInputElement||e.target instanceof HTMLSelectElement||e.target instanceof HTMLTextAreaElement)return;
    const k=e.key.length===1?e.key.toLowerCase():e.key,m=keyMap.get(k);
    if(m){e.preventDefault();inputs.add(m);}
    else if((k==='e'||k==='у')&&!e.repeat){e.preventDefault();interact();}
  });
  addEventListener('keyup',e=>{const k=e.key.length===1?e.key.toLowerCase():e.key;const m=keyMap.get(k);if(m)inputs.delete(m);});
  for(const b of root.querySelectorAll('[data-move]')){
    b.addEventListener('pointerdown',e=>{e.preventDefault();b.setPointerCapture(e.pointerId);pointers.set(e.pointerId,b.dataset.move);b.classList.add('held');});
    function stop(e){pointers.delete(e.pointerId);if(![...pointers.values()].includes(b.dataset.move))b.classList.remove('held');}
    for(const name of ['pointerup','pointercancel','lostpointercapture'])b.addEventListener(name,stop);
  }
  addEventListener('blur',clear);document.addEventListener('visibilitychange',()=>{if(document.hidden)clear();});
  if(typeof ResizeObserver==='function')new ResizeObserver(resize).observe(canvas);
  addEventListener('resize',resize);
  updateHud();resize();last=performance.now();raf=requestAnimationFrame(frame);
  addEventListener('pagehide',()=>cancelAnimationFrame(raf),{once:true});
  if(found.size===3)toast('Миссия уже пройдена. Исследуй город или начни заново.');
  else toast('Найди три светящихся сигнала. Взаимодействуй клавишей E.');
})();
