(() => {
  // web/notice-data.js
  function noticeData(scope, { type, room, time, sender, senderNick, chat, messageId, recipient }) {
    const clean = (s, n) => typeof s === "string" ? s.replace(/[\u0000-\u001f\u202a-\u202e\u2066-\u2069]/g, " ").trim().slice(0, n) : "";
    const nick = clean(senderNick, 24);
    const author = clean(sender, 80) || nick && "@" + nick;
    const group = clean(chat, 48);
    const body = type === "test" ? "\u041F\u0440\u043E\u0432\u0435\u0440\u043A\u0430 \u0443\u0432\u0435\u0434\u043E\u043C\u043B\u0435\u043D\u0438\u0439" : type === "call" ? "\u0412\u0445\u043E\u0434\u044F\u0449\u0438\u0439 \u0437\u0432\u043E\u043D\u043E\u043A" : group ? "\u0421\u043E\u043E\u0431\u0449\u0435\u043D\u0438\u0435 \u0432 \xAB" + group + "\xBB" : "\u041D\u043E\u0432\u043E\u0435 \u0441\u043E\u043E\u0431\u0449\u0435\u043D\u0438\u0435";
    return [type === "test" ? "ssait" : author || "ssait", {
      body,
      tag: type === "test" ? "ssait-test" : "ssait-" + type + "-" + room,
      icon: new URL("notification.png", scope).href,
      badge: new URL("notification-badge.png", scope).href,
      data: { type, room, messageId, recipient },
      ...Number.isSafeInteger(time) ? { timestamp: time } : {}
    }];
  }
  function canDismiss(notice, recipient, rows) {
    const d = notice.data || {};
    if (d.recipient && d.recipient !== recipient) return false;
    if (d.type ? d.type !== "message" : notice.tag !== "ssait-message-" + d.room) return false;
    const row = rows.get(d.room);
    if (!row) return false;
    return Number.isSafeInteger(d.messageId) ? d.messageId <= row[1] : row[2] === true;
  }
  async function dismissRead(reg, recipient, rows) {
    if (!reg.getNotifications) return;
    const notices2 = await reg.getNotifications();
    const byRoom = new Map(rows.map((row) => [row[0], row]));
    for (const n of notices2) if (canDismiss(n, recipient, byRoom)) n.close();
  }

  // web/sw.js
  var CACHE = "ssait-chat-v77";
  var shell = [
    "./",
    "./install.html",
    "./check-update.js?v=3",
    "./audio.js?v=22",
    "./incoming-ring.mp3",
    "./style.css?v=77",
    "./client.js?v=77",
    "../shared/snow.js?v=6",
    ...["chat", "chat-violet", "chat-orange", "plane", "heart", "at", "burst"].map((key) => "./object-" + key + ".webp"),
    "./holiday.svg",
    "./cookie.svg",
    "./shader-sky.webp",
    "./install.js?v=199",
    "./install.css?v=199",
    "./shader-violet.webp",
    "./shader-orange.webp",
    "./favicon.svg",
    ...Array.from({ length: 4 }, (_, i) => "./reaction-" + i + ".webp"),
    "./icon.svg",
    "./192.png",
    "./notification.png",
    "./notification-badge.png",
    "./512.png",
    "./maskable.png",
    "./pwa-install.js?v=22",
    "./manifest.webmanifest",
    "./golos-cy.woff2",
    "./golos-la.woff2",
    "./wall.svg",
    ...Array.from({ length: 12 }, (_, i) => "./face" + (i + 1) + ".webp")
  ];
  var optional = ["./reaction.woff2", "./pack-biscuit.json", "./pack-blobfox.json", "./pack-bunhd.json", "./pack-helen.json"];
  var allowed = new Set(
    shell.concat(optional).map((p) => new URL(p, self.registration.scope).href)
  );
  self.addEventListener(
    "install",
    (e) => e.waitUntil(
      (async () => {
        const cache = await caches.open(CACHE).catch(() => null);
        if (!cache) return self.skipWaiting();
        await Promise.allSettled(
          shell.map(
            (p) => cache.add(
              new Request(new URL(p, self.registration.scope), {
                cache: "reload",
                signal: AbortSignal.timeout?.(6e3)
              })
            )
          )
        );
        await self.skipWaiting();
      })()
    )
  );
  self.addEventListener(
    "activate",
    (e) => e.waitUntil(
      (async () => {
        for (const key of await caches.keys().catch(() => []))
          if (key.startsWith("ssait-chat-") && key !== CACHE)
            await caches.delete(key);
        await self.clients.claim();
      })()
    )
  );
  self.addEventListener("fetch", (e) => {
    const req = e.request;
    const inside = req.url.startsWith(self.registration.scope);
    if (req.method !== "GET" || !inside && !allowed.has(req.url))
      return;
    const page = inside && req.mode === "navigate";
    if (!page && !allowed.has(req.url)) return;
    e.respondWith(
      (async () => {
        const cache = await caches.open(CACHE).catch(() => null);
        if (!cache) return fetch(req);
        if (!page) {
          const hit = await cache.match(req);
          if (hit) return hit;
        }
        try {
          const res = await fetch(req, { cache: page ? "no-store" : "no-cache" });
          if (res.ok && optional.some((p) => new URL(p, self.registration.scope).href === req.url)) {
            try {
              await cache.put(req, res.clone());
            } catch {
            }
          }
          if (!page || res.ok) return res;
        } catch {
        }
        return await cache.match(page ? new URL(req.url).pathname.endsWith("/install.html") ? "./install.html" : "./" : req) || Response.error();
      })()
    );
  });
  var notices = Promise.resolve();
  function enqueue(event, callback) {
    const task = notices.then(callback);
    notices = task.catch(() => {
    });
    event.waitUntil(task);
  }
  var cursors = /* @__PURE__ */ new Map();
  async function loadCursors(account) {
    if (cursors.has(account)) return cursors.get(account);
    let rows = [];
    const key = new URL("./.notice-read/" + account, self.registration.scope).href;
    let cache;
    try {
      cache = await caches.open("ssait-notice-cursors-v1");
      const saved = await cache.match(key);
      if (saved) rows = await saved.json();
    } catch {
    }
    const record = { cache, key, ids: new Map(rows) };
    cursors.set(account, record);
    return record;
  }
  self.addEventListener("message", (e) => {
    const { kind, recipient, rooms } = e.data || {};
    if (kind !== "ssait:read" || !Number.isSafeInteger(recipient) || !Array.isArray(rooms) || !e.source?.url?.startsWith(self.registration.scope)) return;
    enqueue(e, async () => {
      const rows = rooms.filter((r) => Array.isArray(r) && Number.isSafeInteger(r[0]) && Number.isSafeInteger(r[1]) && r[1] >= 0);
      const { cache, key, ids } = await loadCursors(recipient);
      let dirty = false;
      for (const [room, seen] of rows) {
        if (seen <= (ids.get(room) || 0)) continue;
        ids.delete(room);
        ids.set(room, seen);
        dirty = true;
      }
      while (ids.size > 1e3) ids.delete(ids.keys().next().value);
      if (dirty && cache?.put) {
        try {
          await cache.put(key, new Response(JSON.stringify([...ids])));
        } catch {
        }
      }
      await dismissRead(self.registration, recipient, rows);
    });
  });
  self.addEventListener("push", (e) => {
    if (!e.data) return;
    enqueue(e, async () => {
      const data = e.data.json();
      const { type, room, time, recipient, messageId } = data;
      if (!["message", "call", "test"].includes(type) || type !== "test" && !Number.isSafeInteger(room) || type === "call" && Date.now() - time > 45e3) return;
      if (type === "message" && Number.isSafeInteger(recipient) && Number.isSafeInteger(messageId)) {
        const { ids } = await loadCursors(recipient);
        if ((ids.get(room) || 0) >= messageId) return;
        let current;
        try {
          current = await self.registration.getNotifications?.({ tag: "ssait-message-" + room });
        } catch {
        }
        if (current?.some((n) => n.data?.recipient === recipient && n.data?.messageId >= messageId)) return;
      }
      await self.registration.showNotification(...noticeData(self.registration.scope, data));
    });
  });
  self.addEventListener(
    "notificationclick",
    (e) => e.waitUntil(
      (async () => {
        e.notification.close();
        const room = e.notification.data?.room;
        const list = await self.clients.matchAll({ type: "window" });
        for (const client of list)
          if (client.url.startsWith(self.registration.scope)) {
            client.postMessage({ room });
            return client.focus();
          }
        return self.clients.openWindow(
          new URL(Number.isSafeInteger(room) ? "#room=" + room : "./", self.registration.scope).href
        );
      })()
    )
  );
})();
