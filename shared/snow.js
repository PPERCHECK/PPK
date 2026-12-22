(() => {
  if (window.ssaitSnowInstalled) return;
  window.ssaitSnowInstalled = true;
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const layers = new Map(), sprites = new Map();
  const topLayer = typeof HTMLElement.prototype.showPopover === 'function';
  const flakes = Array.from({length: Math.min(42, Math.max(22, Math.round(innerWidth / 32)))}, () => ({
    x: Math.random(), y: Math.random(), size: 9 + Math.random() * 10,
    opacity: .35 + Math.random() * .4, duration: 11000 + Math.random() * 9000,
    phase: Math.random() * Math.PI * 2, drift: 12 + Math.random() * 24,
  }));
  let raf = null, lastTime, lastDraw = -Infinity, queued = false, lastSurface = '';

  function sprite(color) {
    if (sprites.has(color)) return sprites.get(color);
    const canvas = document.createElement('canvas');
    canvas.width = canvas.height = 64;
    const ctx = canvas.getContext('2d');
    ctx.translate(32,32); ctx.strokeStyle = color; ctx.lineWidth = 2.8;
    ctx.lineCap = 'round';
    for (let i=0;i<6;i++) {
      ctx.save();ctx.rotate(i*Math.PI/3);ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(0,-26);
      for (const y of [-12,-20]) {ctx.moveTo(-6,y-5);ctx.lineTo(0,y);ctx.lineTo(6,y-5);}
      ctx.stroke();ctx.restore();
    }
    sprites.set(color,canvas);return canvas;
  }
  function createLayer(surface) {
    const layer = document.createElement('div');
    layer.className = 'ssait-snow';layer.setAttribute('aria-hidden','true');
    if (surface === document.body) layer.id='ssait-snow';
    Object.assign(layer.style, {
      position:'fixed',inset:'0',margin:'0',padding:'0',border:'0',
      width:'100%',height:'100dvh',maxWidth:'none',maxHeight:'none',
      zIndex:'2147483647',pointerEvents:'none',overflow:'hidden',
      background:'transparent',boxShadow:'none',
    });
    if(topLayer)layer.setAttribute('popover','manual');
    const canvas=document.createElement('canvas');
    Object.assign(canvas.style,{display:'block',width:'100%',height:'100%',pointerEvents:'none'});
    layer.append(canvas);surface.append(layer);
    const item={layer,canvas,ctx:canvas.getContext('2d'),width:0,height:0,ratio:0};
    layers.set(surface,item);return item;
  }
  function render() {
    const light=document.documentElement.dataset.mode==='light' ||
      (!document.documentElement.dataset.mode && !matchMedia('(prefers-color-scheme: dark)').matches);
    const image=sprite(light?'#597d9d':'#eff9ff');
    const width=Math.max(1,innerWidth),height=Math.max(1,innerHeight);
    const ratio=Math.min(window.devicePixelRatio || 1,1.5);
    for(const item of layers.values()) {
      const {canvas,ctx}=item;
      if(item.width!==width || item.height!==height || item.ratio!==ratio) {
        canvas.width=Math.round(width*ratio);canvas.height=Math.round(height*ratio);
        ctx.setTransform(ratio,0,0,ratio,0,0);
        Object.assign(item,{width,height,ratio});
      }
      ctx.clearRect(0,0,width,height);
      for(const flake of flakes) {
        const x=flake.x*width+Math.sin(flake.y*Math.PI*2+flake.phase)*flake.drift;
        const y=flake.y*(height+48)-24;
        ctx.save();ctx.globalAlpha=flake.opacity;ctx.translate(x,y);ctx.rotate(flake.phase+flake.y*1.6);
        ctx.drawImage(image,-flake.size/2,-flake.size/2,flake.size,flake.size);ctx.restore();
      }
    }
  }
  function tick(time) {
    raf=null;
    if(document.hidden || motion.matches){lastTime=undefined;return;}
    const elapsed=lastTime===undefined?0:Math.min(64,Math.max(0,time-lastTime));lastTime=time;
    for(const flake of flakes)flake.y=(flake.y+elapsed/flake.duration)%1;
    // Canvas pixels invalidate the layer independently of DOM/button activity,
    // including Safari's top-layer compositor. Limit drawing to 30 fps.
    if(time-lastDraw>=1000/30){render();lastDraw=time;}
    raf=requestAnimationFrame(tick);
  }
  function wake() {
    if(document.hidden || motion.matches) {
      if(raf!==null)cancelAnimationFrame(raf);
      raf=null;lastTime=undefined;
      if(!document.hidden)render();
    } else if(raf===null) {lastTime=undefined;lastDraw=-Infinity;raf=requestAnimationFrame(tick);}
  }
  function sync() {
    queued=false;
    const dialogs=[...document.querySelectorAll('dialog[open]')];
    const wanted=topLayer?[document.body]:[document.body,...dialogs];
    for(const [surface,item] of layers)if(!wanted.includes(surface)||!item.layer.isConnected){item.layer.remove();layers.delete(surface);}
    const current=dialogs.map(dialog=>dialog.id).join('|');
    for(const surface of wanted) {
      const item=layers.get(surface)||createLayer(surface);
      if(topLayer && (!item.layer.matches(':popover-open') || current!==lastSurface)) {
        if(item.layer.matches(':popover-open'))item.layer.hidePopover();
        item.layer.showPopover();
      }
    }
    lastSurface=current;render();wake();
  }
  function schedule(){if(!queued){queued=true;requestAnimationFrame(sync);}}
  function start() {
    new MutationObserver(records=>{
      if(records.some(record=>record.type==='attributes' ||
        [...record.removedNodes].some(node=>node.nodeType===1&&(node.classList.contains('ssait-snow')||node.querySelector?.('.ssait-snow'))) ||
        [...record.addedNodes].some(node=>node.nodeType===1&&(node.matches('dialog')||node.querySelector?.('dialog'))))){lastSurface='';schedule();}
    }).observe(document.body,{subtree:true,childList:true,attributes:true,attributeFilter:['open']});
    new MutationObserver(schedule).observe(document.documentElement,{attributes:true,attributeFilter:['data-mode']});
    document.addEventListener('visibilitychange',wake);
    document.addEventListener('toggle',event=>{if(event.target.tagName==='DIALOG'){lastSurface='';schedule();}},true);
    for(const event of ['resize','pageshow','focus'])window.addEventListener(event,schedule);
    window.visualViewport?.addEventListener('resize',schedule);
    motion.addEventListener?.('change',()=>{lastTime=undefined;schedule();});
    sync();
  }
  if(document.body)start();else document.addEventListener('DOMContentLoaded',start,{once:true});
})();
