// Static cosmetic-only stylesheet; no page content, cookies, credentials, or IPC are read.
(() => {
  'use strict';
  if (window !== window.top) return;
  const key = Symbol.for('ssait.saitok.cosmetic.v1');
  window[key]?.stop();
  // Without a reliable same-document navigation signal, do not style anything.
  if (!window.navigation?.addEventListener) return;
  const safeRoute = () => {
    const {protocol, hostname, port, pathname} = window.location;
    return protocol === 'https:' && !port &&
      (hostname === 'www.tiktok.com' || hostname === 'tiktok.com') &&
      (/^\/(?:foryou|following|explore)\/?$/.test(pathname) ||
       /^\/@[a-zA-Z0-9._]{1,24}(?:\/video\/\d+)?\/?$/.test(pathname));
  };
  const style = document.createElement('style');
  // Apply ONLY when the site's own top-level theme explicitly says dark.
  // Never hide/reorder controls or change dialog/form/input typography.
  style.textContent = `
:where(html[data-theme="dark"],html.dark,html:has(>body[data-theme="dark"])),
:where(html[data-theme="dark"],html.dark,html:has(>body[data-theme="dark"])) body,
:where(html[data-theme="dark"],html.dark,html:has(>body[data-theme="dark"])) :where(main,[role="main"],[data-e2e="user-page"]) {
  background-color:#000 !important;
}
:where(html[data-theme="dark"],html.dark,html:has(>body[data-theme="dark"])) :where(main,[role="main"],[data-e2e="user-page"])
  :where(h1,h2,h3,h4,p,[data-e2e="user-title"],[data-e2e="user-subtitle"],[data-e2e="browse-video-desc"]):not(:where(form,form *,[role="dialog"],[role="dialog"] *,input,button,button *,[role="button"],[role="button"] *,[contenteditable],[contenteditable] *)) {
  font-weight:400 !important;
}
`;
  const remove = () => style.remove();
  const sync = () => {
    if (safeRoute() && document.head) {
      if (!style.isConnected) document.head.append(style);
    } else remove();
  };
  // Remove before route change, then reapply only on allowed public routes.
  window.navigation.addEventListener('navigate', remove);
  window.navigation.addEventListener('currententrychange', sync);
  window.addEventListener('popstate', sync);
  window.addEventListener('hashchange', sync);
  window.addEventListener('pageshow', sync);
  window[key] = {stop() {
    remove();
    window.navigation.removeEventListener('navigate', remove);
    window.navigation.removeEventListener('currententrychange', sync);
    window.removeEventListener('popstate', sync);
    window.removeEventListener('hashchange', sync);
    window.removeEventListener('pageshow', sync);
    delete window[key];
  }};
  sync();
})();
