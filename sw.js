// Jaguh Kosa Kata — service worker
// Tukar nombor versi setiap kali anda kemas kini index.html, data.json atau gambar.
const CACHE_NAME = 'jaguh-kosa-kata-v11.8.2';

// Laluan relatif (./) supaya berfungsi di GitHub Pages / Vercel, sama ada di akar domain atau dalam folder repo.
// Fail teras: wajib berjaya disimpan.
const CORE = [
  './',
  './index.html',
  './data.json',
  './manifest.json'
];

// v11.7.0 (#34): semua ikon, avatar, maskot & gambar tempat disimpan sejak kali pertama buka,
// supaya ikon tidak hilang bila tiada internet. Jika tambah gambar baharu, tambah juga di sini.
// (Bunyi tidak disimpan: pelayar memuatkan audio secara berperingkat, jadi ia tidak dilalui cache ini.)
const IMAGES = [
  './Images/Icons/back.png',
  './Images/Icons/bell.png',
  './Images/Icons/bintang.png',
  './Images/Icons/bookmark-fav.png',
  './Images/Icons/bulb.png',
  './Images/Icons/chart.png',
  './Images/Icons/crown.png',
  './Images/Icons/cup.png',
  './Images/Icons/fav-folder.png',
  './Images/Icons/file-text.png',
  './Images/Icons/fire.png',
  './Images/Icons/flash.png',
  './Images/Icons/forward.png',
  './Images/Icons/ghost.png',
  './Images/Icons/hadiah.png',
  './Images/Icons/heart.png',
  './Images/Icons/home.png',
  './Images/Icons/key.png',
  './Images/Icons/koin.png',
  './Images/Icons/location.png',
  './Images/Icons/lock-black.png',
  './Images/Icons/lock.png',
  './Images/Icons/magic.png',
  './Images/Icons/mail.png',
  './Images/Icons/medal.png',
  './Images/Icons/music.png',
  './Images/Icons/pause.png',
  './Images/Icons/play.png',
  './Images/Icons/rocket.png',
  './Images/Icons/sheild.png',
  './Images/Icons/tetapan.png',
  './Images/Icons/thumb-up.png',
  './Images/Icons/tick.png',
  './Images/Icons/trash.png',
  './Images/Icons/trofi.png',
  './Images/Icons/video.png',
  './Images/Icons/zoom.png',
  './Images/Tempat/restoran.jpg',
  './Images/Tempat/rumah.jpg',
  './Images/boy.png',
  './Images/girl.png',
  './Images/kakak.png',
  './Images/kancil.png',
  './Images/maskot-pahlawan.png',
  './Images/misteri.png',
  './Images/oyen.png'
];

self.addEventListener('install', event => {
  self.skipWaiting(); // terus guna versi baharu
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache =>
      cache.addAll(CORE).then(() =>
        // Gambar disimpan satu per satu: jika satu gagal, yang lain tetap disimpan.
        Promise.all(IMAGES.map(u => cache.add(u).catch(() => {})))
      )
    )
  );
});

// Padam cache lama supaya data lama tidak dipaparkan lagi.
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

  // 2. Abaikan permintaan bukan GET dan fail video/audio berperingkat.
  if (req.method !== 'GET' || req.headers.has('range') || url.pathname.endsWith('.mp4')) return;

  // 3. Fail app sendiri: cuba rangkaian dahulu (supaya kemas kini terus kelihatan),
  //    guna cache jika tiada internet.
  //    Disimpan tanpa ?query (cth. data.json?v=123, index.html?ujian=3) supaya cache tidak membesar
  //    dan versi terakhir tetap dijumpai bila offline.
  const key = url.origin + url.pathname;
  event.respondWith(
    fetch(req)
      .then(response => {
        if (response.ok) {
          const copy = response.clone();
          caches.open(CACHE_NAME).then(cache => cache.put(key, copy));
        }
        return response;
      })
      .catch(() => caches.match(key).then(r => r || caches.match(req, { ignoreSearch: true })))
  );
});
