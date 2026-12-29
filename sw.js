// 改动任何文件后，把版本号加 1
const CACHE = "lenormand-v1";
const FILES = [
  "./",
  "index.html",
  "manifest.webmanifest",
  "css/style.css",
  "assets/cards/01.webp",
  "assets/cards/02.webp",
  "assets/cards/03.webp",
  "assets/cards/04.webp",
  "assets/cards/05.webp",
  "assets/cards/06.webp",
  "assets/cards/07.webp",
  "assets/cards/08.webp",
  "assets/cards/09.webp",
  "assets/cards/10.webp",
  "assets/cards/11.webp",
  "assets/cards/12.webp",
  "assets/cards/13.webp",
  "assets/cards/14.webp",
  "assets/cards/15.webp",
  "assets/cards/16.webp",
  "assets/cards/17.webp",
  "assets/cards/18.webp",
  "assets/cards/19.webp",
  "assets/cards/20.webp",
  "assets/cards/21.webp",
  "assets/cards/22.webp",
  "assets/cards/23.webp",
  "assets/cards/24.webp",
  "assets/cards/25.webp",
  "assets/cards/26.webp",
  "assets/cards/27.webp",
  "assets/cards/28.webp",
  "assets/cards/29.webp",
  "assets/cards/30.webp",
  "assets/cards/31.webp",
  "assets/cards/32.webp",
  "assets/cards/33.webp",
  "assets/cards/34.webp",
  "assets/cards/35.webp",
  "assets/cards/36.webp",
  "assets/cards/back.webp",
  "assets/shuffle.webp",
  "icons/apple-touch-icon.png",
  "icons/icon-192.png",
  "icons/icon-512.png",
  "icons/maskable-512.png",
  "js/app.js",
  "js/card-art.js",
  "js/card-images.js",
  "js/deep-reading.js",
  "js/grand-tableau.js",
  "js/pwa.js",
  "js/settings-fix.js"
];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE)
    .then(c => c.addAll(FILES.map(f => new Request(f, { cache: "reload" }))))
    .then(() => self.skipWaiting()));
});

self.addEventListener("activate", e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k.startsWith("lenormand-") && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

// 联网时取最新版本，离线时用缓存
self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET" || new URL(req.url).origin !== location.origin) return;
  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    try {
      const res = await fetch(req);
      if (res.ok) cache.put(req, res.clone());
      return res;
    } catch (err) {
      const hit = await cache.match(req, { ignoreSearch: true });
      if (hit) return hit;
      throw err;
    }
  })());
});
