const CACHE = 'ssait-chat-v12';
const shell = [
  './',
  './install.html',
  './audio.js?v=12',
  './style.css?v=12',
  './client.js?v=12',
  './favicon.svg',
  './icon.svg',
  './192.png',
  './512.png',
  './manifest.webmanifest',
  './onest-cy.woff2',
  './onest-la.woff2',
  './scene.webp',
  './chat.webp',
  './wall.svg',
  ...Array.from({ length: 12 }, (_, i) => './face' + (i + 1) + '.webp'),
];
const allowed = new Set(
  shell.map((p) => new URL(p, self.registration.scope).href),
);
self.addEventListener('install', (e) =>
  e.waitUntil(
    (async () => {
      const cache = await caches.open(CACHE);
      await cache.addAll(
        shell.map(
          (p) =>
            new Request(new URL(p, self.registration.scope), {
              cache: 'reload',
            }),
        ),
      );
      await self.skipWaiting();
    })(),
  ),
);
self.addEventListener('activate', (e) =>
  e.waitUntil(
    (async () => {
      for (const key of await caches.keys())
        if (key.startsWith('ssait-chat-') && key !== CACHE)
          await caches.delete(key);
      await self.clients.claim();
    })(),
  ),
);
self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET' || !req.url.startsWith(self.registration.scope))
    return;
  const page = req.mode === 'navigate';
  if (!page && !allowed.has(req.url)) return;
  e.respondWith(
    (async () => {
      const cache = await caches.open(CACHE);
      if (!page) {
        const hit = await cache.match(req);
        if (hit) return hit;
      }
      try {
        const res = await fetch(req, { cache: 'no-cache' });
        if (!page || res.ok) return res;
      } catch {}
      return (await cache.match(page ? (new URL(req.url).pathname.endsWith('/install.html') ? './install.html' : './') : req)) || Response.error();
    })(),
  );
});
self.addEventListener('push', (e) =>
  e.waitUntil(
    (async () => {
      if (!e.data) return;
      const { room, type, time } = e.data.json();
      if (
        !Number.isSafeInteger(room) ||
        (type === 'call' && Date.now() - time > 45000)
      )
        return;
      const views = await self.clients.matchAll({ type: 'window' });
      if (views.some((x) => x.visibilityState === 'visible')) return;
      await self.registration.showNotification('ssait', {
        body: type === 'call' ? 'Входящий звонок' : 'Новое сообщение',
        tag: 'ssait-' + room,
        icon: './192.png',
        badge: './192.png',
        data: { room },
      });
    })(),
  ),
);
self.addEventListener('notificationclick', (e) =>
  e.waitUntil(
    (async () => {
      e.notification.close();
      const room = e.notification.data?.room;
      const list = await self.clients.matchAll({ type: 'window' });
      for (const client of list)
        if (client.url.startsWith(self.registration.scope)) {
          client.postMessage({ room });
          return client.focus();
        }
      return self.clients.openWindow(
        new URL('#room=' + room, self.registration.scope),
      );
    })(),
  ),
);
