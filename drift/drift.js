const canvas=document.querySelector('#track'),ctx=canvas.getContext('2d');
const keys=new Set(),storage='ssait-drift-best';
let width=0,height=0,dpr=1,carX=0,carY=0,heading=0,vx=0,vy=0;
let started=false,finished=false,lap=0,lapStart=0,raceStart=0,nextCheckpoint=2,best=Number(localStorage.getItem(storage))||0,drifting=0;

function resize(){const r=canvas.getBoundingClientRect();dpr=Math.min(devicePixelRatio||1,2);canvas.width=Math.round(r.width*dpr);canvas.height=Math.round(r.height*dpr);width=r.width;height=r.height;ctx.setTransform(dpr,0,0,dpr,0,0);if(!started&&!finished)placeCar()}
function radii(){return {x:Math.min(width*.31,height*.33),y:Math.min(height*.34,width*.43)}}
function placeCar(){const c={x:width*.5,y:height*.51},r=radii(),a=Math.PI*.91;carX=c.x+Math.cos(a)*r.x;carY=c.y+Math.sin(a)*r.y;heading=a+Math.PI/2;vx=0;vy=0}
function fmt(ms){if(!ms||!isFinite(ms))return'--:--.---';const m=Math.floor(ms/60000),s=Math.floor(ms%60000/1000),f=Math.floor(ms%1000);return String(m).padStart(2,'0')+':'+String(s).padStart(2,'0')+'.'+String(f).padStart(3,'0')}
function reset(){started=false;finished=false;lap=0;nextCheckpoint=2;lapStart=raceStart=0;drifting=0;placeCar();document.querySelector('#lap').textContent='0 / 3';document.querySelector('#time').textContent='00:00.000';document.querySelector('#countdown').textContent='Нажми W или ↑, чтобы начать';document.querySelector('#countdown').style.display='block'}
document.querySelector('#best').textContent=fmt(best);document.querySelector('#reset').addEventListener('click',reset);
addEventListener('resize',resize);
addEventListener('keydown',e=>{const k=e.key.toLowerCase();keys.add(k);if(['arrowup','arrowdown','arrowleft','arrowright',' '].includes(k))e.preventDefault()});
addEventListener('keyup',e=>keys.delete(e.key.toLowerCase()));
addEventListener('blur',()=>keys.clear());
document.querySelectorAll('.mobile-wheel button').forEach(b=>{const k=b.dataset.key;b.addEventListener('pointerdown',e=>{e.preventDefault();keys.add(k)});for(const name of ['pointerup','pointerleave','pointercancel'])b.addEventListener(name,()=>keys.delete(k))});
function update(dt,now){
 const gas=keys.has('w')||keys.has('arrowup')||keys.has('up'),brake=keys.has('s')||keys.has('arrowdown')||keys.has('down');
 const steer=(keys.has('d')||keys.has('arrowright')||keys.has('right')?1:0)-(keys.has('a')||keys.has('arrowleft')||keys.has('left')?1:0),nitro=keys.has('shift');
 if(gas&&!started&&!finished){started=true;raceStart=lapStart=now;document.querySelector('#countdown').style.display='none'}
 if(finished)return;
 const fx=Math.cos(heading),fy=Math.sin(heading),forward=vx*fx+vy*fy,side=-vx*fy+vy*fx;
 let speed=forward;
 speed+=gas?dt*(nitro?150:105):0;
 if(brake)speed-=Math.sign(speed||1)*dt*155;
 if(!gas&&!brake)speed*=Math.pow(.985,dt*60);
 speed=Math.max(-55,Math.min(speed,nitro?300:235));
 heading+=steer*Math.max(.22,Math.min(1.35,Math.abs(speed)/100))*dt*(speed<0?-1:1);
 const grip=nitro?.92:.78,lateral=side*Math.pow(grip,dt*60);
 vx=Math.cos(heading)*speed-Math.sin(heading)*lateral;
 vy=Math.sin(heading)*speed+Math.cos(heading)*lateral;
 carX+=vx*dt;carY+=vy*dt;
 const c={x:width*.5,y:height*.51},r=radii(),radius=Math.hypot((carX-c.x)/r.x,(carY-c.y)/r.y);
 const onTrack=radius>.68&&radius<1.27;
 if(!onTrack){vx*=Math.pow(.91,dt*60);vy*=Math.pow(.91,dt*60)}
 drifting=steer&&Math.abs(side)>35&&Math.abs(speed)>75?Math.min(1,drifting+dt*2):Math.max(0,drifting-dt);
 const angle=(Math.atan2((carY-c.y)/r.y,(carX-c.x)/r.x)+Math.PI*2)%(Math.PI*2),sector=Math.floor(angle/(Math.PI/2));
 if(started&&onTrack&&speed>35&&sector===nextCheckpoint){nextCheckpoint=(nextCheckpoint+1)%4;if(nextCheckpoint===2){lap++;lapStart=now;document.querySelector('#lap').textContent=Math.min(lap,3)+' / 3';if(lap>=3){finished=true;const total=now-raceStart;if(!best||total<best){best=total;localStorage.setItem(storage,String(best));document.querySelector('#best').textContent=fmt(best)}document.querySelector('#countdown').textContent='ФИНИШ · '+fmt(total);document.querySelector('#countdown').style.display='block'}}}
 const shown=Math.round(Math.abs(speed)*.48);document.querySelector('#speed').textContent=String(shown).padStart(3,'0');document.querySelector('#gear').textContent=nitro&&gas?'N':speed<0?'R':'D';
 if(started)document.querySelector('#time').textContent=fmt(now-raceStart);
}
function texture(base,variance){
 const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d'),im=g.createImageData(64,64);
 for(let y=0;y<64;y++)for(let x=0;x<64;x++){
  const n=Math.sin(x*12.9898+y*78.233)*43758.5453,noise=((n-Math.floor(n))-.5)*variance,i=(y*64+x)*4;
  im.data[i]=base[0]+noise;im.data[i+1]=base[1]+noise;im.data[i+2]=base[2]+noise;im.data[i+3]=255;
 }g.putImageData(im,0,0);return ctx.createPattern(c,'repeat');
}
const asphalt=texture([65,67,70],17),grass=texture([84,115,78],20);
let trails=[],lastTrail=0;
function paint(now){
 requestAnimationFrame(paint);const dt=Math.min((now-(paint.last||now))/1000,.04);paint.last=now;update(dt,now);ctx.clearRect(0,0,width,height);
 const cx=width*.5,cy=height*.51,r=radii();if(r.x<45||r.y<45)return;
 ctx.fillStyle=grass;ctx.fillRect(0,0,width,height);
 // Small trees and bushes around the course, not inside the race surface.
 for(let i=0;i<36;i++){const a=i*2.399,x=cx+Math.cos(a)*(r.x+80+(i%4)*19),y=cy+Math.sin(a)*(r.y+75+(i%4)*17);ctx.fillStyle='#324a3450';ctx.beginPath();ctx.ellipse(x+5,y+5,9,6,0,0,Math.PI*2);ctx.fill();ctx.fillStyle=i%2?'#477040':'#385f3d';ctx.beginPath();ctx.arc(x,y,7+i%4,0,Math.PI*2);ctx.fill();ctx.fillStyle='#75946b';ctx.beginPath();ctx.arc(x-2,y-2,3,0,Math.PI*2);ctx.fill()}
 ctx.beginPath();ctx.ellipse(cx,cy,r.x+38,r.y+38,0,0,Math.PI*2);ctx.ellipse(cx,cy,r.x-42,r.y-42,0,0,Math.PI*2,true);ctx.fillStyle=asphalt;ctx.fill('evenodd');ctx.lineWidth=2;ctx.strokeStyle='#e2e4df';ctx.stroke();
 // Alternating concrete kerbs, track centre marks and chequered start line.
 for(let i=0;i<94;i++){const a=i*Math.PI*2/94;const aa=a+Math.PI*2/94*.94;ctx.strokeStyle=i%2?'#e7e5df':'#cc513c';ctx.lineWidth=7;ctx.beginPath();ctx.ellipse(cx,cy,r.x+36,r.y+36,0,a,aa);ctx.stroke();ctx.beginPath();ctx.ellipse(cx,cy,r.x-39,r.y-39,0,a,aa);ctx.stroke()}
 ctx.setLineDash([12,15]);ctx.lineWidth=2;ctx.strokeStyle='#d9dfd0a6';ctx.beginPath();ctx.ellipse(cx,cy,r.x-2,r.y-2,0,0,Math.PI*2);ctx.stroke();ctx.setLineDash([]);
 const sx=cx+Math.cos(Math.PI*.91)*r.x,sy=cy+Math.sin(Math.PI*.91)*r.y;ctx.save();ctx.translate(sx,sy);ctx.rotate(Math.PI*.91+Math.PI/2);for(let i=0;i<10;i++)for(let j=0;j<2;j++){ctx.fillStyle=(i+j)%2?'#f1f0de':'#2f302c';ctx.fillRect(-6+j*6,-30+i*6,6,6)}ctx.restore();
 for(let i=0;i<4;i++){const a=i*Math.PI/2;ctx.save();ctx.shadowColor=i===nextCheckpoint?'#ffbf6f':'transparent';ctx.shadowBlur=i===nextCheckpoint?12:0;ctx.fillStyle=i===nextCheckpoint?'#ffb369':'#ebd3a0';ctx.beginPath();ctx.arc(cx+Math.cos(a)*r.x,cy+Math.sin(a)*r.y,5,0,Math.PI*2);ctx.fill();ctx.restore()}
 if(drifting>.1&&now-lastTrail>60){trails.push({x:carX,y:carY,a:heading,t:now});lastTrail=now}trails=trails.filter(t=>now-t.t<1000).slice(-32);
 for(const t of trails){ctx.save();ctx.translate(t.x,t.y);ctx.rotate(t.a+Math.PI/2);ctx.globalAlpha=(1-(now-t.t)/1000)*.35;ctx.fillStyle='#171718';ctx.fillRect(-10,6,3,14);ctx.fillRect(8,6,3,14);ctx.restore()}
 // Car top view: tyres, body, glass, running lights and brake lights.
 ctx.save();ctx.translate(carX,carY);ctx.rotate(heading+Math.PI/2);
 ctx.fillStyle='#0004';ctx.beginPath();ctx.roundRect(-15,-19,30,40,9);ctx.fill();
 ctx.fillStyle='#161719';for(const x of [-12,8])for(const y of [-12,9]){ctx.beginPath();ctx.roundRect(x,y,5,9,2);ctx.fill()}
 ctx.fillStyle=drifting?'#ff9b50':'#ff632d';ctx.beginPath();ctx.roundRect(-10,-19,20,38,7);ctx.fill();
 ctx.fillStyle='#262b32';ctx.beginPath();ctx.roundRect(-7,-8,14,9,4);ctx.fill();ctx.fillStyle='#35404a';ctx.beginPath();ctx.roundRect(-7,6,14,6,3);ctx.fill();ctx.fillStyle='#ffe2c2';ctx.fillRect(-2,-18,4,36);
 ctx.save();ctx.shadowColor='#f9edc9';ctx.shadowBlur=10;ctx.fillStyle='#fff0c8';ctx.fillRect(-8,-16,5,3);ctx.fillRect(3,-16,5,3);ctx.shadowColor='#ff4d32';ctx.fillStyle='#ff4026';ctx.fillRect(-8,15,5,3);ctx.fillRect(3,15,5,3);ctx.restore();ctx.restore();
}
resize();requestAnimationFrame(paint);
