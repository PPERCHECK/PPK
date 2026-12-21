(() => {
  if (window.ssaitSnowInstalled) return;
  window.ssaitSnowInstalled = true;
  if (!Element.prototype.animate) return;
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const layers = new Map();
  const topLayer = typeof HTMLElement.prototype.showPopover === 'function';
  let lastSurface;
  let queued = false;

  function createLayer(surface) {
    const layer = document.createElement('div');
    layer.setAttribute('aria-hidden', 'true');
    layer.className = 'ssait-snow';
    if (surface === document.body) layer.id = 'ssait-snow';
    Object.assign(layer.style, {
      position: 'fixed', inset: '0', margin: '0', padding: '0', border: '0',
      width: '100%', height: '100dvh', maxWidth: 'none', maxHeight: 'none',
      zIndex: '2147483647', pointerEvents: 'none', overflow: 'hidden',
      background: 'transparent', boxShadow: 'none', contain: 'strict',
    });
    if (topLayer) layer.setAttribute('popover', 'manual');
    surface.append(layer);
    const animations = [];
    const count = Math.min(42, Math.max(22, Math.round(innerWidth / 32)));
    for (let i = 0; i < count; i++) {
      const flake = document.createElement('span');
      flake.textContent = ['❄', '❅', '❆'][i % 3];
      Object.assign(flake.style, {
        position: 'absolute', top: '-24px', left: (i + Math.random()) / count * 100 + '%',
        fontSize: 9 + Math.random() * 10 + 'px', lineHeight: '1',
        opacity: .35 + Math.random() * .4,
        textShadow: '0 1px 3px #29466c50',
      });
      layer.append(flake);
      if (!motion.matches) {
        const drift = (Math.random() - .5) * 70;
        const duration = 11000 + Math.random() * 9000;
        animations.push(flake.animate([
          { transform: 'translate3d(0,0,0) rotate(0deg)' },
          { transform: 'translate3d(' + drift + 'px,calc(100dvh + 48px),0) rotate(110deg)' },
        ], { duration, delay: -Math.random() * duration, iterations: Infinity }));
      } else flake.style.top = (i + .5) / count * 100 + '%';
    }
    const item = { layer, animations };
    layers.set(surface, item);
    return item;
  }
  function sync() {
    queued = false;
    const dialogs = [...document.querySelectorAll('dialog[open]')];
    const wanted = topLayer ? [document.body] : [document.body, ...dialogs];
    for (const [surface, item] of layers) {
      if (!wanted.includes(surface) || !item.layer.isConnected) {
        item.animations.forEach(animation => animation.cancel());
        item.layer.remove(); layers.delete(surface);
      }
    }
    const light = document.documentElement.dataset.mode === 'light' ||
      (!document.documentElement.dataset.mode && !matchMedia('(prefers-color-scheme: dark)').matches);
    for (const surface of wanted) {
      const item = layers.get(surface) || createLayer(surface);
      item.layer.style.color = light ? '#597d9d' : '#eff9ff';
      for (const animation of item.animations) document.hidden ? animation.pause() : animation.play();
      if (topLayer) {
        // Reopening promotes this noninteractive overlay above a newly opened modal.
        const current = dialogs.map(dialog => dialog.id).join('|');
        if (!item.layer.matches(':popover-open') || current !== lastSurface) {
          if (item.layer.matches(':popover-open')) item.layer.hidePopover();
          item.layer.showPopover();
        }
        lastSurface = current;
      }
    }
  }
  function schedule() {
    if (queued) return;
    queued = true;
    requestAnimationFrame(sync);
  }
  function reset() {
    for (const item of layers.values()) { item.animations.forEach(a => a.cancel()); item.layer.remove(); }
    layers.clear(); schedule();
  }
  new MutationObserver(records => {
    if (records.some(record => record.type === 'attributes' || [...record.removedNodes].some(node => node.nodeType === 1 && (node.classList.contains('ssait-snow') || node.querySelector?.('.ssait-snow'))) || [...record.addedNodes].some(node => node.nodeType === 1 && (node.matches('dialog') || node.querySelector?.('dialog'))))) schedule();
  }).observe(document.body, {subtree: true, childList: true, attributes: true, attributeFilter: ['open']});
  new MutationObserver(schedule).observe(document.documentElement, {attributes: true, attributeFilter: ['data-mode']});
  document.addEventListener('visibilitychange', schedule);
  document.addEventListener('toggle', event => { if (event.target.tagName === 'DIALOG') {lastSurface=null;schedule();} }, true);
  window.addEventListener('resize', schedule);
  motion.addEventListener?.('change', reset);
  sync();
})();
