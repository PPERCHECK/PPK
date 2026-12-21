(() => {
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  let layer;
  let animations = [];

  function syncMotion() {
    if (motion.matches) {
      for (const animation of animations) animation.cancel();
      animations = [];
      layer?.remove();
      layer = null;
      return;
    }

    if (!layer) {
      layer = document.createElement('div');
      layer.id = 'ssait-snow';
      layer.setAttribute('aria-hidden', 'true');
      Object.assign(layer.style, {
        position: 'fixed', inset: '0', zIndex: '2147483647',
        pointerEvents: 'none', overflow: 'hidden', contain: 'strict',
      });

      const count = Math.min(40, Math.max(14, Math.round(innerWidth / 39)));
      const symbols = ['❄', '❅', '❆'];
      for (let i = 0; i < count; i++) {
        const flake = document.createElement('span');
        const size = 8 + Math.random() * 12;
        const drift = (Math.random() - .5) * 112;
        const turn = 40 + Math.random() * 120;
        const duration = 8500 + Math.random() * 9500;
        flake.textContent = symbols[i % symbols.length];
        Object.assign(flake.style, {
          position: 'absolute', top: '-26px', left: (i + Math.random()) / count * 100 + '%',
          color: '#f7fbff', fontSize: size + 'px', lineHeight: '1',
          opacity: .46 + Math.random() * .43,
          textShadow: '0 1px 3px #29466c80',
        });
        layer.append(flake);
        animations.push(flake.animate([
          {transform: 'translate3d(0, 0, 0) rotate(0deg)'},
          {transform: `translate3d(${drift * .65}px, 26vh, 0) rotate(${turn * .3}deg)`},
          {transform: `translate3d(${drift * .2}px, 55vh, 0) rotate(${turn * .54}deg)`},
          {transform: `translate3d(${drift}px, 82vh, 0) rotate(${turn * .8}deg)`},
          {transform: `translate3d(${drift * .8}px, calc(100vh + 36px), 0) rotate(${turn}deg)`},
        ], {duration, delay: -Math.random() * duration, iterations: Infinity}));
      }
      document.body.append(layer);
    }

    for (const animation of animations) {
      if (document.hidden) animation.pause();
      else animation.play();
    }
  }

  if (!Element.prototype.animate) return;
  function syncSurface() {
    if (!layer) return;
    const dialogs = [...document.querySelectorAll('dialog[open]')];
    const surface = dialogs.at(-1) || document.body;
    if (layer.parentNode !== surface) surface.append(layer);
  }
  syncMotion();
  new MutationObserver(syncSurface).observe(document.body,{subtree:true,attributes:true,attributeFilter:['open'],childList:true});
  document.addEventListener('visibilitychange', syncMotion);
  motion.addEventListener?.('change', syncMotion);
})();
