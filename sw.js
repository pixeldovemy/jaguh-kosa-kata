// Jaguh Kosa Kata — service worker
// Tukar nombor versi setiap kali anda kemas kini index.html atau data.json.
const CACHE_NAME = 'jaguh-kosa-kata-v11';

// Laluan relatif (./) supaya berfungsi di GitHub Pages, sama ada di akar domain atau dalam folder repo.
const urlsToCache = [
  './',
  './index.html',
  './data.json'
];

self.addEventListener('install', event => {
  self.skipWaiting(); // terus guna versi baharu
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(urlsToCache))
  );
});

// Padam cache lama (v10 dan sebelumnya) supaya data.json lama tidak dipaparkan lagi.
self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(
        keys.filter(key => key !== CACHE_NAME).map(key => caches.delete(key))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  const req = event.request;
  const url = new URL(req.url);

  // 1. Jangan sentuh video atau apa-apa dari domain lain (contohnya R2).
  //    Pelayar akan ambil terus dari R2 — tiada cache, tiada gangguan.
  if (url.origin !== self.location.origin) return;

  // 2. Abaikan permintaan bukan GET dan fail video (jika masih ada yang tempatan).
  if (req.method !== 'GET' || req.headers.has('range') || url.pathname.endsWith('.mp4')) return;

  // 3. Fail app sendiri: cuba rangkaian dahulu (supaya kemas kini terus kelihatan),
  //    guna cache jika tiada internet.
  event.respondWith(
    fetch(req)
      .then(response => {
        if (response.ok) {
          const copy = response.clone();
          caches.open(CACHE_NAME).then(cache => cache.put(req, copy));
        }
        return response;
      })
      .catch(() => caches.match(req))
  );
});
