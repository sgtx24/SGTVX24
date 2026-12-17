const CACHE_NAME = "sgtvx24-shell-v1";
const BASE = "/SGTVX24/";
const SHELL = [
  BASE,
  BASE + "index.html",
  BASE + "news.html",
  BASE + "assets/style.css",
  BASE + "assets/site.js",
  BASE + "assets/logo.svg",
  BASE + "manifest.webmanifest",
  BASE + "offline.html"
];

self.addEventListener("install", event => {
  event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(SHELL)));
  self.skipWaiting();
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
  if (request.method !== "GET" || url.origin !== self.location.origin ||
      !url.pathname.startsWith(BASE)) return;

  if (request.mode === "navigate") {
    event.respondWith(fetch(request).then(response => {
      if (response.ok) {
        const copy = response.clone();
        caches.open(CACHE_NAME).then(cache => cache.put(request, copy));
      }
      return response;
    }).catch(async () => {
      // Do not open cached app pages without an internet connection.
      return (await caches.match(BASE + "offline.html")) ||
             new Response("Internet connection required to use SGTVX24.", {
               status: 503,
               headers: { "Content-Type": "text/plain; charset=utf-8" }
             });
    }));
    return;
  }

  event.respondWith(
    caches.match(request).then(cached => cached || fetch(request).then(response => {
      if (response.ok) {
        const copy = response.clone();
        caches.open(CACHE_NAME).then(cache => cache.put(request, copy));
      }
      return response;
    }))
  );
});