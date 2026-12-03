const CACHE_NAME = "boutique-shell-v2";
self.addEventListener("install", (event) => { event.waitUntil((async () => { const cache = await caches.open(CACHE_NAME); await cache.addAll(["/", "/manifest.webmanifest", "/pwa-icon.svg", "/pwa-icon-192.png", "/pwa-icon-512.png"]); await self.skipWaiting(); })()); });
self.addEventListener("activate", (event) => { event.waitUntil((async () => { const keys = await caches.keys(); await Promise.all(keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))); await self.clients.claim(); })()); });
self.addEventListener("fetch", (event) => { const request = event.request; const url = new URL(request.url); if (request.method !== "GET" || url.origin !== self.location.origin || url.pathname.startsWith("/api/") || url.pathname.startsWith("/auth/")) return; if (request.mode === "navigate") { event.respondWith((async () => { try { const response = await fetch(request); const cache = await caches.open(CACHE_NAME); cache.put("/", response.clone()); return response; } catch { return (await caches.match(request)) || (await caches.match("/")); } })()); return; } if (url.pathname.startsWith("/assets/")) { event.respondWith((async () => { const cached = await caches.match(request); if (cached) return cached; const response = await fetch(request); if (response.ok) (await caches.open(CACHE_NAME)).put(request, response.clone()); return response; })()); } });

self.addEventListener("push", (event) => {
  let payload = {};
  try { payload = event.data ? event.data.json() : {}; } catch { payload = { body: event.data?.text() || "" }; }
  const title = payload.title || "Boutique de Sabores";
  event.waitUntil((async () => {
    const clients = await self.clients.matchAll({ type: "window", includeUncontrolled: true });
    if (clients.some((client) => client.visibilityState === "visible")) return;
    await self.registration.showNotification(title, {
      body: payload.body || "Tenés una novedad en nuestra tienda.",
      icon: "/pwa-icon-192.png",
      badge: "/pwa-icon-192.png",
      data: { url: payload.url || "/" },
      tag: "boutique-store-notification",
      renotify: true,
    });
  })());
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  const requested = event.notification.data?.url || "/";
  const path = typeof requested === "string" && requested.startsWith("/") && !requested.startsWith("//") ? requested : "/";
  const target = new URL(path, self.location.origin).href;
  event.waitUntil((async () => {
    const clients = await self.clients.matchAll({ type: "window", includeUncontrolled: true });
    for (const client of clients) {
      if (client.url.startsWith(self.location.origin) && "focus" in client) {
        await client.navigate(target);
        return client.focus();
      }
    }
    return self.clients.openWindow(target);
  })());
});
