/* Shared game visual context (only public game pages). */
(() => {
  const root = document.documentElement;
  let embedded = window.self !== window.top || new URLSearchParams(location.search).get('embed') === '1';
  root.dataset.embedded = String(embedded);
  root.dataset.wall = 'plain';
  const refresh = () => {
    try {
      root.dataset.theme = (localStorage.getItem('ssait-theme') === 'light') ? 'light' : 'dark';
    } catch { root.dataset.theme = 'dark'; }
  };
  refresh();
  window.addEventListener('storage', e => { if (!e.key || e.key === 'ssait-theme') refresh(); });
})();
