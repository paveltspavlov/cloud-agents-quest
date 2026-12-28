/* Cloud Quest service worker — caches the app shell for offline use. */
const CACHE = "cloud-quest-v6";
const ASSETS = [
  "./",
  "./index.html",
  "./css/styles.css",
  "./js/meta.js",
  "./js/encounters-cloud.js",
  "./js/encounters-ai.js",
  "./js/encounters-az900.js",
  "./js/encounters-ai901.js",
  "./js/encounters-adk.js",
  "./js/encounters-awsagents.js",
  "./js/encounters-azagents.js",
  "./js/concepts.js",
  "./js/lessons.js",
  "./js/storage.js",
  "./js/app.js",
  "./manifest.json",
  "./icons/favicon.svg",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./fonts/cinzel-400.woff2",
  "./fonts/cinzel-700.woff2",
  "./fonts/atkinson-400.woff2",
  "./fonts/atkinson-700.woff2",
  "./fonts/atkinson-400-italic.woff2"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE).then((cache) => cache.addAll(ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return;
  event.respondWith(
    caches.match(req).then((cached) => {
      if (cached) return cached;
      return fetch(req).then((res) => {
        if (res.ok && /\.(html|css|js|woff2|svg|png|json|webmanifest)$/.test(url.pathname)) {
          const copy = res.clone();
          caches.open(CACHE).then((cache) => cache.put(req, copy));
        }
        return res;
      }).catch(() => caches.match("./index.html"));
    })
  );
});
