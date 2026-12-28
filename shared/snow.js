(() => {
  if (window.ssaitSnowInstalled) return;
  window.ssaitSnowInstalled = true;
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const layers = new Map();
  // The OLED messenger opts into winter explicitly. Other SSAIT pages keep
  // their seasonal background without needing a messenger preference.
  const enabled = () => {
    const wall = document.documentElement.dataset.wall;
    return !wall || wall === 'winter';
  };
  let particle;
  const topLayer = typeof HTMLElement.prototype.showPopover === 'function';
  const flakes = Array.from({length: Math.min(56, Math.max(28, Math.round(innerWidth / 28)))}, () => ({
    x: Math.random(), y: Math.random(), size: 3 + Math.random() * 5,
    opacity: .3 + Math.random() * .45, duration: 18000 + Math.random() * 16000,
    phase: Math.random() * Math.PI * 2, drift: 8 + Math.random() * 20,
  }));
  let raf = null, lastTime, lastDraw = -Infinity, queued = false, lastSurface = '';

  function sprite() {
    if (particle) return particle;
    const canvas = document.createElement('canvas');
    canvas.width = canvas.height = 64;
    const ctx = canvas.getContext('2d');
    const glow=ctx.createRadialGradient(32,32,5,32,32,30);
    glow.addColorStop(0,'rgba(255,255,255,.7)');
    glow.addColorStop(.48,'rgba(255,255,255,.28)');
    glow.addColorStop(1,'rgba(255,255,255,0)');
    ctx.fillStyle=glow;ctx.beginPath();ctx.arc(32,32,30,0,Math.PI*2);ctx.fill();
    ctx.shadowColor='rgba(20,35,55,.2)';ctx.shadowBlur=3;
    ctx.fillStyle='#ffffff';ctx.beginPath();ctx.arc(32,32,13,0,Math.PI*2);ctx.fill();
    particle=canvas;return canvas;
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
    const image=sprite();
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
        ctx.save();ctx.globalAlpha=flake.opacity;ctx.translate(x,y);
        ctx.drawImage(image,-flake.size/2,-flake.size/2,flake.size,flake.size);ctx.restore();
      }
    }
  }
  function tick(time) {
    raf=null;
    if(document.hidden || motion.matches || !enabled()){lastTime=undefined;return;}
    const elapsed=lastTime===undefined?0:Math.min(64,Math.max(0,time-lastTime));lastTime=time;
    for(const flake of flakes)flake.y=(flake.y+elapsed/flake.duration)%1;
    // Canvas pixels invalidate the layer independently of DOM/button activity,
    // including Safari's top-layer compositor. Limit drawing to 30 fps.
    if(time-lastDraw>=1000/30){render();lastDraw=time;}
    raf=requestAnimationFrame(tick);
  }
  function wake() {
    if(document.hidden || motion.matches || !enabled()) {
      if(raf!==null)cancelAnimationFrame(raf);
      raf=null;lastTime=undefined;
      if(!document.hidden && enabled())render();
    } else if(raf===null) {lastTime=undefined;lastDraw=-Infinity;raf=requestAnimationFrame(tick);}
  }
  function sync() {
    queued=false;
    if(!enabled()) {
      for (const {layer} of layers.values()) layer.remove();
      layers.clear();
      lastSurface='';
      wake();
      return;
    }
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
    new MutationObserver(schedule).observe(document.documentElement,{attributes:true,attributeFilter:['data-mode','data-wall']});
    document.addEventListener('visibilitychange',wake);
    document.addEventListener('toggle',event=>{if(event.target.tagName==='DIALOG'){lastSurface='';schedule();}},true);
    for(const event of ['resize','pageshow','focus'])window.addEventListener(event,schedule);
    window.visualViewport?.addEventListener('resize',schedule);
    motion.addEventListener?.('change',()=>{lastTime=undefined;schedule();});
    sync();
  }
  if(document.body)start();else document.addEventListener('DOMContentLoaded',start,{once:true});
})();
