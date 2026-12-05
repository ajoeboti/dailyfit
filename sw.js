const CACHE_NAME = 'dailyfit-cache-v11';
const CORE_ASSETS = [
  './',
  './index.html',
  './privacy.html',
  './i18n.js',
  './assets/styles.css',
  './manifest.json',
  './assets/icons/icon.svg',
  './assets/icons/icon-192.png',
  './assets/icons/icon-512.png',
  './assets/icons/icon-maskable-512.png',
  './assets/icons/og-card.png',
  './assets/img/chin-tuck.webp',
  './assets/img/chin-tuck-compare.jpg',
  './assets/img/scapular-squeeze.webp',
  './assets/img/scapular-compare.jpg',
  './assets/img/isometrics.webp',
  './assets/img/isometrics-compare.jpg',
  './assets/img/wall-angels.webp',
  './assets/img/wall-angels-compare.jpg',
  './assets/img/prone-t.webp',
  './assets/img/prone-t-compare.jpg',
  './assets/img/upper-trap-stretch.webp',
  './assets/img/upper-trap-stretch-compare.jpg',
  './assets/img/band-row.webp',
  './assets/img/band-row-compare.jpg'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(CORE_ASSETS))
      .then(() => self.skipWaiting())
      .catch(() => {})
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  // Network-first for HTML navigation so fresh updates load immediately when online
  if (req.mode === 'navigate' || url.pathname.endsWith('/') || url.pathname.endsWith('/index.html')) {
    event.respondWith(
      fetch(req)
        .then((res) => {
          if (res && res.ok) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(req, copy)).catch(() => {});
          }
          return res;
        })
        .catch(() => caches.match(req).then((hit) => hit || caches.match('./index.html')))
    );
    return;
  }

  // Cache-first for local static assets (images, icons, manifest)
  event.respondWith(
    caches.match(req).then((cached) => {
      if (cached) return cached;
      return fetch(req).then((res) => {
        if (res && res.ok) {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(req, copy)).catch(() => {});
        }
        return res;
      });
    })
  );
});
