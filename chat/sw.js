self.addEventListener("install", (e) => e.waitUntil(self.skipWaiting()));
self.addEventListener("activate", (e) => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", (e) => {
  const r = e.request;
  if (r.mode === "navigate" && new URL(r.url).pathname === "/chat/")
    e.respondWith(
      fetch(r).catch(
        () =>
          new Response(
            '<meta charset="utf-8"><meta name="viewport" content="width=device-width"><body style="font:18px system-ui;padding:9vw"><h1>Нет сети</h1><a href="/chat/">Подключиться снова</a>',
            { headers: { "content-type": "text/html;charset=utf-8" } },
          ),
      ),
    );
});
