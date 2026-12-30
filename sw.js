/* SGTVX24 PWA service worker — v3.1.1.1 */
const CACHE_NAME = "sgtvx24-shell-v3.1.1.1";
const BASE = "/SGTVX24/";
const SHELL = [
  BASE,
  BASE + "index.html",
  BASE + "news.html",\n  BASE + "vision.html",\n  BASE + "vision-en.html",\n  BASE + "vision-am.html",\n  BASE + "vision-ar.html",
  BASE + "offline.html",
  BASE + "assets/style.css",
  BASE + "assets/site.js",
  BASE + "assets/home-search.js",
  BASE + "assets/pwa.js",
  BASE + "assets/logo.svg",
  BASE + "manifest.webmanifest"
];

self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(SHELL))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys().then(keys => Promise.all(
      keys.filter(key => key.startsWith("sgtvx24-") && key !== CACHE_NAME)
        .map(key => caches.delete(key))
    )).then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", event => {
  const request = event.request;
  const url = new URL(request.url);

  if (request.method !== "GET" ||
      url.origin !== self.location.origin ||
      !url.pathname.startsWith(BASE)) return;

  if (request.mode === "navigate") {
    event.respondWith(
      fetch(request).then(response => {
        if (response.ok) {
          const copy = response.clone();
          event.waitUntil(
            caches.open(CACHE_NAME).then(cache => cache.put(request, copy))
          );
        }
        return response;
      }).catch(async () => {
        return (await caches.match(BASE + "offline.html")) ||
          new Response("Internet connection required to use SGTVX24.", {
            status: 503,
            headers: { "Content-Type": "text/plain; charset=utf-8" }
          });
      })
    );
    return;
  }

  /* Static files: return the cached copy immediately and refresh it in the background. */
  event.respondWith(
    caches.open(CACHE_NAME).then(async cache => {
      const cached = await cache.match(request);
      const refresh = fetch(request).then(response => {
        if (response.ok) cache.put(request, response.clone());
        return response;
      }).catch(() => cached);

      return cached || refresh;
    })
  );
});
