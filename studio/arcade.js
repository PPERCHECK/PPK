import {read,save,action} from './common.js'

export function start(id,host,signal){
 if(id==='order')return order(host)
 if(id==='tower')return play(id,host,signal)
 const frame=document.createElement('iframe')
 frame.title=document.querySelector('.editor-title h1').textContent
 frame.allowFullscreen=true
 if(document.fullscreenEnabled&&frame.requestFullscreen){
   const buttons=document.querySelector('.editor-title .row')
   buttons.insertAdjacentHTML('afterbegin',action('playFull','На весь экран','Maximize2'))
   buttons.querySelector('#playFull').onclick=()=>frame.requestFullscreen().then(()=>frame.focus()).catch(()=>frame.focus())
 }
 frame.className='playFrame'
 frame.onload=()=>{if(!signal.aborted)frame.focus()}
 frame.src='/'+id+'/'
 host.replaceChildren(frame)
}
function play(id,host,signal){

 host.innerHTML='<section class="mini tower-game"><div class="arenaInfo"><strong></strong><span></span></div><canvas width="840" height="840" aria-label="Башня из блоков. Нажмите, чтобы опустить блок." tabindex="0"></canvas><div class="swatches"></div><p role="status"></p><button class="btn primary">Заново</button></section>'
 const canvas=host.querySelector('canvas'),ctx=canvas.getContext('2d'),info=host.querySelector('strong'),best=host.querySelector('span'),msg=host.querySelector('p')
 ctx.scale(2,2)
 const key='ssait-'+id
 let record=read(key,0),playing,frame
 function score(n){
   info.textContent='Этажи · '+n
   best.textContent='Рекорд · '+(record||'—')
 }
 function finish(n,won){
   playing=false
   if(won&&(!record||n>record)){record=n;save(key,n)}
   score(n)
   msg.textContent='Игра окончена. Этажей: '+n
 }
 const colors=['#ff632d','#508bff','#ffca50','#49cfad','#b185ff']
 let count,blocks,x,dx,last
 function draw(){
   ctx.clearRect(0,0,420,420)
   const light=document.documentElement.dataset.theme==='light'
   ctx.fillStyle=light?'#e1e1df':'#29292b'
   for(let y=18;y<420;y+=28)for(let x=14;x<420;x+=28)ctx.fillRect(x,y,1.3,1.3)
   ctx.fillStyle=light?'#c9c9c7':'#4a4b4d';ctx.beginPath();ctx.roundRect(32,407,356,6,3);ctx.fill()
   function block(b,y,i,moving=false){
     const color=colors[i%colors.length]
     ctx.save();ctx.shadowColor=moving?color+'77':'#0003';ctx.shadowBlur=moving?12:5;ctx.shadowOffsetY=3
     ctx.fillStyle=color;ctx.beginPath();ctx.roundRect(b.x,y,b.w,23,Math.min(4,b.w/4));ctx.fill();ctx.restore()
     ctx.fillStyle='#0002';ctx.fillRect(b.x+1,y+17,Math.max(0,b.w-2),5)
     ctx.fillStyle='#fff5';ctx.fillRect(b.x+1,y+1,Math.max(0,b.w-2),3)
   }
   blocks.slice(-14).reverse().forEach((b,i)=>block(b,396-Math.min(13,count)*24+i*24,count-i))
   if(playing)block({x,w:blocks.at(-1).w},372-Math.min(count,13)*24,count+1,true)
 }
 function tick(t){
   x+=dx*Math.min(40,t-last);last=t
   const max=420-blocks.at(-1).w
   if(x<0||x>max){dx=-dx;x=Math.max(0,Math.min(x,max))}
   draw()
   if(playing)frame=requestAnimationFrame(tick)
 }
 function drop(){
   if(!playing)return
   const top=blocks.at(-1),delta=Math.abs(x-top.x)
   if(delta>=top.w){finish(count,true);draw();return}
   const exact=delta<6
   blocks.push(exact?top:{x:Math.max(top.x,x),w:top.w-delta})
   msg.textContent=exact?'Точно!':'Коснитесь поля или нажмите пробел'
   score(++count);x=0;dx=Math.min(.48,.14+count*.012);draw()
 }
 function reset(){
   cancelAnimationFrame(frame);playing=true;count=0;score(0)
   msg.textContent='Коснитесь поля или нажмите пробел'
   {
     blocks=[{x:120,w:180}];x=0;dx=.14;last=performance.now();frame=requestAnimationFrame(tick)
   }
 }
 {
   canvas.onpointerdown=drop
   window.addEventListener('keydown',e=>{
     if(e.code==='Space'&&!e.repeat&&!e.target.closest('button,input,a')){e.preventDefault();drop()}
   },{signal})
 }
 host.querySelector('.primary').onclick=e=>{e.currentTarget.blur();reset()}
 signal.addEventListener('abort',()=>cancelAnimationFrame(frame))
 reset()
}
function order(host){
 const cells=Array.from({length:16},(_,i)=>i+1)
 for(let i=15;i;i--){const j=Math.floor(Math.random()*(i+1));[cells[i],cells[j]]=[cells[j],cells[i]]}
 host.innerHTML='<section class="mini order-game"><strong>Нажмите числа от 1 до 16 по порядку</strong><div class="numbers">'+cells.map(n=>'<button>'+n+'</button>').join('')+'</div><output>Начните с 1</output><button class="btn primary">Заново</button></section>'
 let next=1,time
 const status=host.querySelector('output')
 host.querySelector('.primary').onclick=()=>order(host)
 for(const b of host.querySelectorAll('.numbers button'))b.onclick=()=>{
   if(+b.textContent!==next){status.textContent='Найдите '+next;return}
   if(next===1)time=performance.now()
   b.disabled=true
   if(++next===17){
     const ms=Math.round(performance.now()-time),best=Math.min(ms,read('order-best',Infinity))
     save('order-best',best);status.textContent='Время: '+ms/1000+' с · Рекорд: '+best/1000+' с'
   }else status.textContent='Следующее число: '+next
 }
}
