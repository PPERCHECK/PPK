import {read,save,action} from './common.js'

export function start(id,host,signal){
 if(id==='tower'||id==='flood')return play(id,host,signal)
 const frame=document.createElement('iframe')
 frame.title=document.querySelector('.editor-title h1').textContent
 frame.allowFullscreen=true
 if(document.fullscreenEnabled&&frame.requestFullscreen){
   const buttons=document.querySelector('.editor-title .row')
   buttons.insertAdjacentHTML('afterbegin',action('playFull','На весь экран','Maximize2'))
   buttons.querySelector('#playFull').onclick=()=>frame.requestFullscreen().then(()=>frame.focus()).catch(()=>frame.focus())
 }
 frame.className='playFrame'
 frame.onload=()=>{
   const doc=frame.contentDocument
   if(!doc)return
   if(id==='ncs'){frame.focus();return}
   const css=doc.createElement('style')
   css.textContent=`@font-face{font-family:Onest;src:url(/studio/font/onest-cy.woff2);unicode-range:U+0400-04FF}
    @font-face{font-family:Onest;src:url(/studio/font/onest-la.woff2);unicode-range:U+0000-00FF}
    :root{--lime:#ff8047!important;--mono:Onest,Arial,sans-serif!important}
    .load,.loading{background:#121213!important;color:#fff!important}
    .gamebar,.hotbar,.help,.center-tip,.controls,.touch-actions button,.touch-pad button{font:500 14px Onest,Arial,sans-serif!important;text-transform:none!important;letter-spacing:normal!important;border-radius:16px!important;background:#19191deb!important;color:#fafafa!important}
    .title small,.map-label{display:none!important}
    .slot.selected,#save,.mobile-e{background:#ff632d!important;color:#110d0b!important;border-radius:12px!important;border:none!important}
    .topbar,.back,.memory-back,.back-link,.shift-next,.shift-footer,.section-kicker,.run-kicker,a[href="../"],a[href="../games/"]{display:none!important}
    body,button,input,select,h1,h2,.gamebar,.mission,.prompt{font-family:Onest,Arial,sans-serif!important;letter-spacing:normal!important}
    .gamebar,.race-aside,.run-info,.memory-controls,.shift-controls,.mission,.prompt{border-radius:18px!important;background:#1e1e20!important;color:#fff!important;border:none!important;box-shadow:none!important}
    .memory-hero h1 em,.game-title,.race-tag,.memory-intro em{color:#ff632d!important;font-style:normal}
    #memory-new,.race-aside button,.run-info button{background:#ff632d!important;color:#17100d!important;border:none!important;border-radius:20px!important}
    ${['memory','puzzle','runner'].includes(id)?'body{background:var(--paper)!important;color:var(--text)!important} h1,h2,.memory-intro p{color:var(--text)!important}body:before{display:none!important}':''}`
   doc.head.append(css)
   function theme(){
     const dark=document.documentElement.dataset.theme==='dark'
     doc.documentElement.style.setProperty('--paper',dark?'#151515':'#fff')
     doc.documentElement.style.setProperty('--text',dark?'#fafafa':'#191a1c')
   }
   theme()
   const observer=new MutationObserver(theme)
   observer.observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']})
   signal.addEventListener('abort',()=>observer.disconnect(),{once:true})
   frame.focus()
 }
 frame.src='/'+id+'/'
 host.replaceChildren(frame)
}
function play(id,host,signal){
 const tower=id==='tower'
 host.innerHTML='<section class="mini"><div class="arenaInfo"><strong></strong><span></span></div><canvas width="840" height="840"></canvas><div class="swatches"></div><p role="status"></p><button class="btn primary">Заново</button></section>'
 const canvas=host.querySelector('canvas'),ctx=canvas.getContext('2d'),info=host.querySelector('strong'),best=host.querySelector('span'),msg=host.querySelector('p')
 ctx.scale(2,2)
 const key='ssait-'+id
 let record=read(key,0),playing,frame
 function score(n){
   info.textContent=tower?'Этажи · '+n:'Ходы · '+n+' / 22'
   best.textContent='Рекорд · '+(record||'—')
 }
 function finish(n,won){
   playing=false
   if(won&&(!record||(tower?n>record:n<record))){record=n;save(key,n)}
   score(n)
   msg.textContent=tower?'Башня построена! Этажей: '+n:won?'Поле залито за '+n+' ходов!':'Ходы закончились'
 }
 const colors=['#ff6633','#508bff','#ffca50','#49cfad','#b185ff']
 let grid,count,blocks,x,dx,last
 function draw(){
   ctx.clearRect(0,0,420,420)
   if(!tower){
     grid.forEach((v,i)=>{
       ctx.fillStyle=colors[v];ctx.beginPath();ctx.roundRect(i%10*42+1,Math.floor(i/10)*42+1,40,40,7);ctx.fill()
     })
     ctx.fillStyle='#111';ctx.beginPath();ctx.arc(21,21,5,0,Math.PI*2);ctx.fill()
     return
   }
   function block(b,y,i){
     ctx.fillStyle=colors[i%5];ctx.fillRect(b.x,y,b.w,23)
     ctx.fillStyle='#0003';ctx.fillRect(b.x,y+17,b.w,6)
     ctx.fillStyle='#fff5';ctx.fillRect(b.x,y,b.w,3)
   }
   blocks.slice(-14).reverse().forEach((b,i)=>block(b,396-Math.min(13,count)*24+i*24,count-i))
   if(playing)block({x,w:blocks.at(-1).w},372-Math.min(count,13)*24,count+1)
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
 function pour(v){
   if(!playing||grid[0]===v)return
   const from=grid[0],queue=[0]
   while(queue.length){
     const i=queue.pop()
     if(grid[i]!==from)continue
     grid[i]=v
     queue.push(i-10,i+10)
     if(i%10)queue.push(i-1)
     if(i%10<9)queue.push(i+1)
   }
   draw();score(++count)
   if(grid.every(c=>c===v))finish(count,true)
   else if(count===22)finish(count,false)
 }
 function reset(){
   cancelAnimationFrame(frame);playing=true;count=0;score(0)
   msg.textContent=tower?'Коснитесь поля или нажмите пробел':'Меняйте цвет от точки слева вверху, захватывая соседние клетки.'
   if(tower){
     blocks=[{x:120,w:180}];x=0;dx=.14;last=performance.now();frame=requestAnimationFrame(tick)
   }else{grid=Array.from({length:100},()=>Math.floor(Math.random()*5));draw()}
 }
 if(tower){
   canvas.onpointerdown=drop
   window.addEventListener('keydown',e=>{
     if(e.code==='Space'&&!e.repeat&&!e.target.closest('button,input,a')){e.preventDefault();drop()}
   },{signal})
 }else colors.forEach((color,i)=>{
   const b=document.createElement('button')
   b.style.background=color;b.ariaLabel=['Оранжевый','Синий','Жёлтый','Зелёный','Фиолетовый'][i]
   b.onclick=()=>pour(i);host.querySelector('.swatches').append(b)
 })
 host.querySelector('.primary').onclick=e=>{e.currentTarget.blur();reset()}
 signal.addEventListener('abort',()=>cancelAnimationFrame(frame))
 reset()
}
