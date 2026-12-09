const CACHE = 'academish-v2';
const ASSETS = [
  '/',
  '/index.html',
  '/manifest.json',
  '/app.js',
  '/data.js',
  '/plan.js',
  '/srs.js',
  '/quiz-data.js',
  '/quiz-dilbilgisi.js',
  '/quiz-mat.js',
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)));
  self.skipWaiting();
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys =>
    Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))
  ));
  self.clients.claim();
});

self.addEventListener('fetch', e => {
  e.respondWith(
    caches.match(e.request).then(r => r || fetch(e.request))
  );
});
