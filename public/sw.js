const CACHE_NAME = 'reo-liberia-v3';
const CORE_ASSETS = [
  './',
  './index.html',
  './images/logo.jpeg',
  './images/og-banner.jpg',
  './manifest.webmanifest',
];
const OFFLINE_STUDY_PACKS = [
  './resources/REO-LIBERIA-WASSCE-WAEC-Revision-Pack.pdf',
  './resources/REO-LIBERIA-CRITISAP-Critical-Thinking-Guide.pdf',
  './resources/REO-LIBERIA-ME-DQA-Checklist-Package.pdf',
  './resources/REO-LIBERIA-PIB-Starter-Workbook.pdf',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(async (cache) => {
      await cache.addAll(CORE_ASSETS).catch(() => undefined);
      // Cache study PDFs individually so a single failure never blocks SW installation
      await Promise.allSettled(
        OFFLINE_STUDY_PACKS.map((asset) => cache.add(asset).catch(() => undefined))
      );
    })
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key)))
      )
  );
  self.clients.claim();
});

self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'CLEAR_CACHE') {
    event.waitUntil(
      caches.keys().then((keys) => Promise.all(keys.map((key) => caches.delete(key))))
    );
  }
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;

  // Never cache version.json or sw.js so live updates are detected immediately
  if (url.pathname.endsWith('/version.json') || url.pathname.endsWith('/sw.js')) {
    event.respondWith(fetch(event.request, { cache: 'no-store' }));
    return;
  }

  // Cache-first with background refresh for images and study PDFs to save mobile data
  const isStaticMedia =
    url.pathname.startsWith('/images/') ||
    url.pathname.startsWith('/resources/') ||
    url.pathname.endsWith('.pdf');

  if (isStaticMedia) {
    event.respondWith(
      caches.match(event.request).then((cached) => {
        const networkFetch = fetch(event.request)
          .then((response) => {
            if (response && response.status === 200) {
              const clone = response.clone();
              caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
            }
            return response;
          })
          .catch(() => cached);
        return cached || networkFetch;
      })
    );
    return;
  }

  // Network-first for HTML/JS/CSS with offline fallback to cache
  event.respondWith(
    fetch(event.request, { cache: event.request.mode === 'navigate' ? 'no-store' : 'default' })
      .then((response) => {
        if (response && response.status === 200) {
          const clone = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
        }
        return response;
      })
      .catch(() => caches.match(event.request).then((cached) => cached || caches.match('./index.html')))
  );
});
