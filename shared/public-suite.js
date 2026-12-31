/* Common theme for the standalone SSAIT services; all data stays local. */
(() => {
  const root = document.documentElement;
  const getTheme = () => {
    try { return localStorage.getItem('ssait-theme') === 'light' ? 'light' : 'dark'; }
    catch { return 'dark'; }
  };
  root.dataset.theme = getTheme();
  const sun = '<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42m0-14.14-1.42 1.42m-11.3 11.3-1.42 1.42"/>';
  const moon = '<path d="M20.9 13A9 9 0 0 1 11 3.1a9 9 0 1 0 9.9 9.9Z"/>';
  function apply(theme) {
    root.dataset.theme = theme;
    const dark = theme === 'dark';
    const button = document.querySelector('.suite-theme');
    if (button) {
      button.querySelector('svg').innerHTML = dark ? sun : moon;
      button.title = dark ? 'Светлая тема' : 'Тёмная тема';
      button.setAttribute('aria-label', button.title);
    }
    const meta = document.querySelector('meta[name=theme-color]');
    if (meta) meta.content = dark ? '#151515' : '#ffffff';
  }
  document.addEventListener('DOMContentLoaded', () => {
    apply(getTheme());
    document.querySelector('.suite-theme')?.addEventListener('click', () => {
      const theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
      try { localStorage.setItem('ssait-theme', theme); } catch {}
      apply(theme);
    });
  });
  window.addEventListener('storage', (event) => {
    if (event.key === 'ssait-theme') apply(getTheme());
  });
})();
