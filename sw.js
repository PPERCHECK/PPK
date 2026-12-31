// GitHub Pages replaces this version with the commit hash before each deployment.
const CACHE = 'ssait-shell-v11';
const scope = self.registration.scope;
const url = (path) => new URL(path, scope).href;
const required = [
  './',
  'games/',
  'tools/',
  'search/',
  'search/search.css?v=3',
  'search/search.mjs?v=3',
  'search/index-data.mjs?v=3',
  'search/icons.mjs?v=3',
  'studio/icons.js?v=20001',
  'offline.js',
  'studio/ui.css?v=20004',
  'studio/main.js?v=20003',
  'studio/edit.css',
  'studio/catalog.js?v=20001','studio/arcade.js?v=20003','studio/extras.js?v=20001', ...['tower','flood','units','percent','json','dates'].map(k=>'studio/img/'+k+'.svg'),
  ...[
    'main',
    'catalog',
    'icons',
    'common',
    'desk',
    'images',
    'music',
    'personal',
    'pixel',
    'train', 'arcade', 'extras',
    'lib/qr',
  ].map((name) => 'studio/' + name + '.js'),
];
const optional = [
  'studio/game-shell.css?v=20004','studio/game-shell.js?v=20003',
  'memory/','memory/memory.css?v=20001','memory/memory.js?v=20001','portal.css',
  'puzzle/','puzzle/puzzle.css','puzzle/puzzle.js','runner/','runner/runner.css','runner/runner.js',
  'drift/','drift/drift.css','drift/drift.js','gta/',
  'crafting/','crafting/craft.css','crafting/start.mjs?v=20003','crafting/compatible.mjs?v=20003','crafting/world.mjs?v=20003','crafting/textures.mjs?v=20003','crafting/craft.js?v=20003',
  'game/','game/game.css','game/game.js','game/bootstrap.js?v=20003','game/compat.css?v=20003','game/compat.js?v=20003','vendor/three.module.js','vendor/three.core.js',
  'ncs/','ncs/boot.js?v=20003','ncs/compat.css?v=20003','ncs/compat-tracks.js?v=20003','ncs/compat.js?v=20003',
  'ncs/radio.css','ncs/style.css','ncs/ncs.css','ncs/interface.css?v=261214b','ncs/circuit.css','ncs/tour.css?v=261214b','ncs/telemetry.css?v=261214b',
  'shared/public-suite.css','shared/public-suite.js','studio/ui.css','chat/shader-sky.webp',
  'focus/','focus/focus.js','notepad/','notepad/notepad.js',
  'draw/','draw/draw.js','sound-garden/','sound-garden/sound-garden.js','notes/',
  'shared/snow.js?v=5',
  'chat/object-chat-orange.webp','chat/object-plane.webp','chat/object-heart.webp',
  'favicon.svg',
  'manifest.webmanifest',
  'studio/font/onest-cy.woff2',
  'studio/font/onest-la.woff2',
  ...[
    'camera',
    'beats',
    'pdf',
    'qr',
    'palette',
    'tape',
    'text',
    'timer',
    'collage',
    'notes',
    'pixel',
    'phones',
    'keys',
    'racer',
    'city',
    'neon',
    'cube',
    'wheel',
    'bolt',
    'signal',
    'flower',
  ].map((name) => 'studio/img/' + name + '.webp'),
];
const shell = new Set([...required, ...optional].map(url));

function usable(response, path) {
  if (!response?.ok || response.status === 206) return false;
  const type = response.headers.get('content-type') || '';
  if (path.endsWith('.css')) return type.startsWith('text/css');
  if (path.endsWith('.js')) return type.includes('javascript');
  if (path.endsWith('/')) return type.startsWith('text/html');
  return true;
}

self.addEventListener('install', (event) => {
  event.waitUntil(
    (async () => {
      const cache = await caches.open(CACHE);
      async function prefetch(path) {
        const request = new Request(url(path), { cache: 'reload' });
        const response = await fetch(request);
        if (!usable(response, path)) throw Error('Missing resource: ' + path);
        await cache.put(request, response);
      }
      // Never mix two versions of the editors. A failed upgrade leaves the old worker active.
      await Promise.all(required.map(prefetch));
      await Promise.allSettled(optional.map(prefetch));
      await self.skipWaiting();
    })()
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      const current = await caches.open(CACHE);
      for (const key of await caches.keys()) {
        if (!key.startsWith('ssait-shell-') || key === CACHE) continue;
        // Preserve formerly cached games and other pages without downloading them on the new home page.
        const old = await caches.open(key);
        for (const request of await old.keys()) {
          const path = new URL(request.url);
          path.search = '';
          path.pathname = path.pathname.replace(/\/index\.html$/, '/');
          if (!path.href.startsWith(scope) || shell.has(path.href) || path.href.startsWith(url('studio/')))
            continue;
          if (await current.match(request)) continue;
          const response = await old.match(request);
          if (usable(response, path.pathname)) await current.put(request, response).catch(() => {});
        }
        await caches.delete(key);
      }
      await self.clients.claim();
    })()
  );
});

async function handle(request) {
  const cache = await caches.open(CACHE).catch(() => null);
  if (!cache) return fetch(request);
  const target = new URL(request.url),
    path = target.pathname;
  const nav = request.mode === 'navigate';
  const cached = await cache.match(request, { ignoreSearch: nav });
  if (
    cached &&
    ((shell.has(request.url) && !nav) ||
      (!['script', 'style', 'document'].includes(request.destination) && !nav))
  )
    return cached;
  try {
    const response = await fetch(request, {
      cache: nav || ['style', 'script'].includes(request.destination) ? 'no-cache' : 'default',
    });
    if (!usable(response, path)) return cached || response;
    if (!response.redirected && !target.search && !['audio', 'video'].includes(request.destination)) {
      await cache.put(request, response.clone()).catch(() => {});
    }
    return response;
  } catch {
    if (cached) return cached;
    if (nav) {
      target.search = '';
      target.pathname = target.pathname.replace(/\/index\.html$/, '/').replace(/([^/])$/, '$1/');
      const page = await cache.match(target.href);
      if (page) return page;
      return new Response(
        '<!doctype html><html lang="ru"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>ssait</title><body style="font:18px system-ui;padding:8vw"><h1>Нет подключения</h1><p>Чтобы открыть эту страницу впервые, нужен интернет.</p><a href="' +
          scope +
          '">К инструментам</a></body></html>',
        { headers: { 'Content-Type': 'text/html;charset=utf-8' } }
      );
    }
    return Response.error();
  }
}
self.addEventListener('fetch', (event) => {
  const r = event.request;
  if (r.method !== 'GET' || !r.url.startsWith(scope) || r.headers.has('range')) return;
  const path = new URL(r.url).pathname;
  // The Store's public button texture is the sole shared image from the chat directory.
  if (path === '/chat/shader-sky.webp') { event.respondWith(handle(r)); return; }
  // The messenger owns its own versioned cache. Admin pages are always online.
  if (/^\/(?:chat|apanel)(?:\/|$)/.test(path)) return;
  if (path.startsWith('/store/') && (path.endsWith('.apk') || path.endsWith('/releases.json'))) {
    event.respondWith(fetch(r, { cache: 'no-store' }));
    return;
  }
  event.respondWith(handle(r));
});
