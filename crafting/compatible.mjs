import { names,colors,key,createWorld,applyEdits,saveWorld } from './world.mjs?v=20003';
export function startCompatible(){
  const original=createWorld(),blocks=applyEdits(new Map(original));
  document.body.innerHTML=[
    '<main class="ss-fallback craft-compatible">',
    '<header class="craft-compact-header"><a class="ss-back" href="/games/">← Игры</a><div><h1>Crafting Box</h1><p>Совместимый режим · вид сверху</p></div><button class="ss-button" id="craft-save">Сохранить</button></header>',
    '<section class="craft-play" aria-label="Строительство на острове">',
    '<div class="craft-field"><canvas id="craft-map" width="1000" height="700" aria-label="Остров и выбранная клетка" tabindex="0"></canvas><div class="craft-coords" id="craft-coords" aria-live="polite"></div></div>',
    '<aside class="craft-tools"><div class="craft-hint"><h2>Строй свой остров</h2><p>Выбери участок на карте. Добывай верхний блок или строй на нём новый слой. Стрелки или WASD перемещают выбор.</p></div>',
    '<div class="craft-blocks" id="craft-blocks" role="group" aria-label="Выбор блока"></div>',
    '<div class="craft-actions"><button class="ss-primary" id="craft-place">Поставить</button><button id="craft-mine">Добыть</button></div>',
    '<div class="craft-nav" role="group" aria-label="Перемещение по острову"><button data-move="0,-1" aria-label="Вверх">↑</button><button data-move="-1,0" aria-label="Влево">←</button><button data-move="0,1" aria-label="Вниз">↓</button><button data-move="1,0" aria-label="Вправо">→</button></div>',
    '<div id="craft-status" role="status">Изменения сохраняются в этом браузере.</div>',
    '<details><summary>Управление</summary><p>1–5 — материал, пробел — поставить, E — добыть. Щёлкни или коснись клетки для выбора. Мир совместим с 3D-версией и сохраняется между режимами.</p></details></aside></section></main>'
  ].join('');
  const $=s=>document.querySelector(s),canvas=$('#craft-map'),ctx=canvas.getContext('2d');
  if(!ctx){$('#craft-status').textContent='Браузер не поддерживает Canvas. Попробуй обновить его.';return}
  let col=0,row=0,selected=0,unit=38,w=0,h=0,hitTiles=[];
  const max=16,min=-16,visible=9;
  function top(x,z){
    let result=null;
    for(const block of blocks.values())if(block.x===x&&block.z===z&&(!result||block.y>result.y))result=block;
    return result;
  }
  function palette(){
    const area=$('#craft-blocks');area.replaceChildren();
    names.forEach((name,i)=>{
      const b=document.createElement('button');b.type='button';b.setAttribute('aria-pressed',String(i===selected));b.title=name+' ('+(i+1)+')';
      const swatch=document.createElement('span');swatch.className='craft-swatch';swatch.style.background=colors[i];
      b.append(swatch,document.createTextNode(name));b.onclick=()=>{selected=i;palette();draw();};area.append(b);
    });
  }
  function status(text){$('#craft-status').textContent=text}
  function persist(){return saveWorld(original,blocks)}
  function move(dx,dz){col=Math.max(min,Math.min(max,col+dx));row=Math.max(min,Math.min(max,row+dz));draw();}
  function place(){
    const block=top(col,row),next=block?block.y+1:-2;
    if(next>18){status('Достигнута максимальная высота.');return}
    blocks.set(key(col,next,row),{x:col,y:next,z:row,type:selected});
    status(persist()?'Поставлен блок: '+names[selected]:'Блок поставлен. Не удалось сохранить мир.');
    draw();
  }
  function mine(){
    const block=top(col,row);
    if(!block){status('На этом участке больше нет блоков.');return}
    blocks.delete(key(block.x,block.y,block.z));
    status(persist()?'Добыт блок: '+names[block.type]:'Блок добыт. Не удалось сохранить мир.');draw();
  }
  function shade(hex,f){let n=parseInt(hex.slice(1),16);return 'rgb('+[n>>16,(n>>8)&255,n&255].map(v=>Math.round(v*f)).join(',')+')'}
  function polygon(points,fill,stroke){
    ctx.beginPath();points.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.closePath();
    if(fill){ctx.fillStyle=fill;ctx.fill()}if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=1;ctx.stroke()}
  }
  function resize(){
    const r=canvas.getBoundingClientRect();w=Math.max(1,r.width);h=Math.max(1,r.height);
    const dpr=Math.min(devicePixelRatio||1,2);canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);ctx.setTransform(dpr,0,0,dpr,0,0);
    unit=Math.max(15,Math.min(52,w/11,h/8.5));draw();
  }
  function draw(){
    if(!w||!h)return;
    const bg=document.documentElement.dataset.theme==='light'?'#dce7e2':'#172925';
    ctx.fillStyle=bg;ctx.fillRect(0,0,w,h);hitTiles=[];
    const ox=w/2,oy=h*.44,half=unit/2,quarter=unit/4,step=unit*.24;
    const view=new Map();
    for(const b of blocks.values()){
      if(Math.abs(b.x-col)>visible||Math.abs(b.z-row)>visible)continue;
      const k=b.x+','+b.z,arr=view.get(k)||[];arr.push(b);view.set(k,arr);
    }
    const cells=[];
    for(let x=Math.max(min,col-visible);x<=Math.min(max,col+visible);x++)
      for(let z=Math.max(min,row-visible);z<=Math.min(max,row+visible);z++)cells.push([x,z]);
    cells.sort((a,b)=>a[0]+a[1]-b[0]-b[1]||a[0]-b[0]);
    for(const [x,z] of cells){
      const arr=(view.get(x+','+z)||[]).sort((a,b)=>a.y-b.y);
      const px=ox+((x-col)-(z-row))*half,base=oy+((x-col)+(z-row))*quarter;
      if(px<-unit*2||px>w+unit*2||base<-unit*2||base>h+unit*4)continue;
      const tilePoints=y=>[[px,y-quarter],[px+half,y],[px,y+quarter],[px-half,y]];
      let topY=base+step*2;
      if(!arr.length)polygon(tilePoints(topY),'#33584e','#233b35');
      for(const b of arr){
        let by=base-b.y*step;topY=by;
        const p=tilePoints(by),color=colors[b.type];
        polygon([p[1],p[2],[p[2][0],p[2][1]+step],[p[1][0],p[1][1]+step]],shade(color,.62),'#0002');
        polygon([p[3],p[2],[p[2][0],p[2][1]+step],[p[3][0],p[3][1]+step]],shade(color,.81),'#0002');
        polygon(p,color,'#0002');
      }
      if(x===col&&z===row){polygon(tilePoints(topY),'#ff632d48','#ff8a55');ctx.strokeStyle='#ff632d';ctx.lineWidth=3;ctx.beginPath();const p=tilePoints(topY);p.forEach(([a,b],i)=>i?ctx.lineTo(a,b):ctx.moveTo(a,b));ctx.closePath();ctx.stroke()}
      hitTiles.push({x,z,px,y:topY,half,quarter});
    }
    const b=top(col,row);
    $('#craft-coords').textContent=(b?names[b.type]+' · высота '+b.y:'Пустая клетка')+' · '+col+', '+row;
  }
  canvas.addEventListener('pointerdown',e=>{
    const rect=canvas.getBoundingClientRect(),x=e.clientX-rect.left,y=e.clientY-rect.top;
    const tile=[...hitTiles].reverse().find(t=>Math.abs(x-t.px)/t.half+Math.abs(y-t.y)/t.quarter<=1.05);
    if(tile){col=tile.x;row=tile.z;draw();}canvas.focus();
  });
  document.querySelectorAll('[data-move]').forEach(b=>b.onclick=()=>move(...b.dataset.move.split(',').map(Number)));
  $('#craft-place').onclick=place;$('#craft-mine').onclick=mine;$('#craft-save').onclick=()=>status(persist()?'Мир сохранён.':'Не удалось сохранить мир.');
  document.addEventListener('keydown',e=>{
    if(e.target.matches('button,select,summary,input,textarea'))return;
    const k=e.key.toLowerCase(),moves={w:[0,-1],arrowup:[0,-1],a:[-1,0],arrowleft:[-1,0],s:[0,1],arrowdown:[0,1],d:[1,0],arrowright:[1,0]};
    if(moves[k]){e.preventDefault();move(...moves[k]);}
    else if(k===' '){e.preventDefault();place();}
    else if(k==='e'){e.preventDefault();mine();}
    else if(/^[1-5]$/.test(k)){selected=Number(k)-1;palette();}
  });
  addEventListener('resize',resize);new ResizeObserver(resize).observe(canvas);palette();resize();
}
