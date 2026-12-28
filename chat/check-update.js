(() => {
  if (/SSAITApp\//.test(navigator.userAgent)) return;
  const version = html => Number(html.match(/client\.js\?v=(\d+)/)?.[1]);
  const current = version(document.querySelector('script[src*="client.js"]')?.src || '');
  if (!current) return;
  let last = 0;
  async function check() {
    if (document.hidden || !navigator.onLine || Date.now()-last < 30000) return;
    last = Date.now();
    try {
      const url = new URL('./index.html', location.href);
      url.searchParams.set('check', last);
      const response = await fetch(url, {cache:'no-store'});
      if (!response.ok) return;
      const next = version(await response.text());
      if (!(next > current) || document.querySelector('#updateChat')) return;
      const banner = document.createElement('div');
      banner.id = 'updateChat';
      banner.style.cssText = 'position:fixed;top:calc(env(safe-area-inset-top) + 10px);left:50%;transform:translateX(-50%);z-index:99999;background:#19191d;color:white;border-radius:9px;border:1px solid #47454e;padding:4px 12px;display:flex;gap:12px;white-space:nowrap;max-width:95vw';
      const open = document.createElement('button'), later = document.createElement('button');
      open.textContent = 'Обновить SSAIT';
      later.textContent = 'Позже';
      for(const button of [open,later]) button.style.cssText='color:inherit;min-height:44px;background:transparent;border:none';
      open.onclick = () => {
        const target = new URL(location.href);
        target.pathname = url.pathname;
        target.searchParams.set('build', next);
        location.replace(target);
      };
      later.onclick = () => {banner.remove(); last = Date.now()+1800000};
      banner.append(open,later);
      document.body.append(banner);
    } catch {}
  }
  window.addEventListener('pageshow',check);
  window.addEventListener('online',check);
  document.addEventListener('visibilitychange',check);
  navigator.serviceWorker?.addEventListener('controllerchange',()=>{last=0;check()});
})();
