// Online-only service worker: tiada cache, tiada mod offline.
// Radio ialah strim langsung — mesti ada internet. SW ini hanya memenuhi
// syarat pemasangan PWA (Chrome/Edge) tanpa menyimpan app shell atau strim.

const OLD_CACHES = ['radio-malaysia-v2-info', 'radio-malaysia-v2-tiada-info'];

self.addEventListener('install', () => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.map((key) => caches.delete(key))))
      .catch(() => {})
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  // Terus ke rangkaian; jangan respondWith(cache) langsung.
  event.respondWith(fetch(event.request));
});
