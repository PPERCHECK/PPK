const CACHE = 'ssait-chat-v66b';
const shell = [
  './',
  './install.html',
  './check-update.js?v=1',
  './audio.js?v=22',
  './style.css?v=66',
  './client.js?v=66',
  '../shared/snow.js?v=5',
  './winter.webp',
  './LIQUID-GLASS-LICENSE.txt',
  './favicon.svg',
  ...Array.from({ length: 4 }, (_, i) => './reaction-' + i + '.webp'),
  './icon.svg',
  './192.png',
  './notification.png',
  './notification-badge.png',
  './512.png',
  './maskable.png',
  './pwa-install.js?v=22',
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
      await Promise.allSettled(
        shell.map(
          (p) => cache.add(
            new Request(new URL(p, self.registration.scope), {
              cache: 'reload',
              signal: AbortSignal.timeout?.(6000),
            }),
          ),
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
  const inside = req.url.startsWith(self.registration.scope);
  if (req.method !== 'GET' || (!inside && !allowed.has(req.url)))
    return;
  const page = inside && req.mode === 'navigate';
  if (!page && !allowed.has(req.url)) return;
  e.respondWith(
    (async () => {
      const cache = await caches.open(CACHE);
      if (!page) {
        const hit = await cache.match(req);
        if (hit) return hit;
      }
      try {
        const res = await fetch(req, { cache: page ? 'no-store' : 'no-cache' });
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
      const { room, type, time, sender, senderNick, chat } = e.data.json();
      if (
        (type !== 'test' && !Number.isSafeInteger(room)) ||
        (type === 'call' && Date.now() - time > 45000)
      )
        return;
      const author = typeof sender === 'string' && sender.trim() ? sender.trim().slice(0,80) :
        typeof senderNick === 'string' && senderNick.trim() ? '@' + senderNick.trim().slice(0,24) : '';
      const body = type === 'test' ? 'Тестовое уведомление ssait' :
        type === 'call' ? (author ? author + ' звонит' : 'Входящий звонок') :
        author ? author + ': новое сообщение' + (typeof chat==='string' && chat.trim()?' · '+chat.trim().slice(0,48):'') : 'Новое сообщение';
      await self.registration.showNotification(type==='test'?'ssait':author || 'ssait', {
        body,
        tag: type === 'test' ? 'ssait-test' : 'ssait-' + type + '-' + room,
        icon: new URL('notification.png', self.registration.scope).href,
        badge: new URL('notification-badge.png', self.registration.scope).href,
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
        new URL(Number.isSafeInteger(room) ? '#room=' + room : './', self.registration.scope).href,
      );
    })(),
  ),
);
