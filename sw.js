const CACHE = 'academish-v42';
const ASSETS = [
  '/',
  '/index.html',
  '/styles.css',
  '/manifest.json',
  '/app.js',
  '/data.js',
  '/plan.js',
  '/srs.js',
  '/quiz-data.js',
  '/quiz-dilbilgisi.js',
  '/quiz-ags.js',
  '/quiz-mat.js',
  '/koc/koc-data.js',
  '/koc/math.js',
  '/koc/topic.js',
  '/koc/topic-view.js',
  '/koc/ui.js',
  '/koc/eb-ui.js',
  '/koc/eb-migrate.js',
  '/koc/koc-eb-data.js',
  '/koc/engine/rational.js',
  '/koc/engine/rng.js',
  '/koc/engine/check.js',
  '/koc/engine/generate.js',
  '/koc/engine/mastery.js',
  '/koc/engine/coach.js',
  '/koc/templates/kesir-toplama.js',
  '/koc/templates/tam-sayi-toplama.js',
  '/koc/vendor/katex/katex.min.js',
  '/koc/vendor/katex/katex.min.css',
  '/koc/vendor/katex/fonts/KaTeX_AMS-Regular.woff2',
  '/koc/vendor/katex/fonts/KaTeX_Caligraphic-Bold.woff2',
  '/koc/vendor/katex/fonts/KaTeX_Caligraphic-Regular.woff2',
  '/koc/vendor/katex/fonts/KaTeX_Fraktur-Bold.woff2',
  '/koc/vendor/katex/fonts/KaTeX_Fraktur-Regular.woff2',
  '/koc/vendor/katex/fonts/KaTeX_Main-Bold.woff2',
  '/koc/vendor/katex/fonts/KaTeX_Main-BoldItalic.woff2',
  '/koc/vendor/katex/fonts/KaTeX_Main-Italic.woff2',
  '/koc/vendor/katex/fonts/KaTeX_Main-Regular.woff2',
  '/koc/vendor/katex/fonts/KaTeX_Math-BoldItalic.woff2',
  '/koc/vendor/katex/fonts/KaTeX_Math-Italic.woff2',
  '/koc/vendor/katex/fonts/KaTeX_SansSerif-Bold.woff2',
  '/koc/vendor/katex/fonts/KaTeX_SansSerif-Italic.woff2',
  '/koc/vendor/katex/fonts/KaTeX_SansSerif-Regular.woff2',
  '/koc/vendor/katex/fonts/KaTeX_Script-Regular.woff2',
  '/koc/vendor/katex/fonts/KaTeX_Size1-Regular.woff2',
  '/koc/vendor/katex/fonts/KaTeX_Size2-Regular.woff2',
  '/koc/vendor/katex/fonts/KaTeX_Size3-Regular.woff2',
  '/koc/vendor/katex/fonts/KaTeX_Size4-Regular.woff2',
  '/koc/vendor/katex/fonts/KaTeX_Typewriter-Regular.woff2',
];

self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CACHE).then(c =>
      Promise.all(ASSETS.map(u => c.add(new Request(u, { cache: 'reload' }))))
    )
  );
  self.skipWaiting();
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys =>
    Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))
  ));
  self.clients.claim();
});

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== self.location.origin) return;
  e.respondWith(
    fetch(e.request)
      .then(res => {
        if (res && res.ok) {
          const copy = res.clone();
          caches.open(CACHE).then(c => c.put(e.request, copy));
        }
        return res;
      })
      .catch(() => caches.match(e.request).then(r => r || (e.request.mode === 'navigate' ? caches.match('/index.html') : undefined)))
  );
});
