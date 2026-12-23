const CACHE_NAME = "developex-v10";
const CORE_ASSETS = [
  "/",
  "/index.html",
  "/css/style.css",
  "/css/superset.css",
  "/css/sviluppo-x-casa.css",
  "/css/sviluppo-x2.css",
  "/css/running.css",
  "/css/running-leaderboard.css",
  "/js/script.js",
  "/js/account.js",
  "/js/registered-users.js",
  "/js/running.js",
  "/js/running-leaderboard.js",
  "/sviluppo-x-casa.html",
  "/js/sviluppo-x-casa.js",
  "/sviluppo-x2.html",
  "/js/sviluppo-x2.js",
  "/privacy.html",
  "/running.html",
  "/running-manifest.json",
  "/manifest.json",
  "/images/icon-192.png",
  "/images/icon-512.png"
];

self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.addAll(CORE_ASSETS)));
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET") return;

  const url = new URL(request.url);
  // Non intercettare mai richieste esterne, Supabase API o tile mappe
  if (url.origin !== self.location.origin) return;

  // Per le pagine HTML: network-first così gli aggiornamenti arrivano subito
  if (request.mode === "navigate") {
    event.respondWith(
      fetch(request)
        .then((response) => {
          if (response.ok) {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
          }
          return response;
        })
        .catch(() => caches.match(request).then((cached) => cached || caches.match("/index.html")))
    );
    return;
  }

  // Per asset statici locali: stale-while-revalidate
  event.respondWith(
    caches.match(request).then((cached) => {
      const network = fetch(request)
        .then((response) => {
          if (response.ok) {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
          }
          return response;
        })
        .catch(() => cached);

      return cached || network;
    })
  );
});
