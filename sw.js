const CACHE = 'academish-v49';
const GORSEL = 'academish-gorsel'; // soru görselleri; sürüm değişince silinmez (app.js aynı adla indirir)
const ASSETS = [
  '/',
  '/index.html',
  '/styles.css',
  '/manifest.json',
  '/icons/logo.svg',
  '/icons/icon-192.png',
  '/icons/icon-512.png',
  '/icons/icon-maskable-512.png',
  '/icons/apple-touch-icon.png',
  '/fonts/caveat-latin-ext.woff2',
  '/fonts/caveat-latin.woff2',
  '/fonts/jetbrains-mono-latin-ext.woff2',
  '/fonts/jetbrains-mono-latin.woff2',
  '/fonts/newsreader-latin-ext.woff2',
  '/fonts/newsreader-latin.woff2',
  '/fonts/schibsted-grotesk-latin-ext.woff2',
  '/fonts/schibsted-grotesk-latin.woff2',
  '/app.js',
  '/kagit.js',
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
  '/quiz/sb-ek/sb-eot-t1-s12.png',
  '/quiz/sb-ek/sb-eot-t1-s4.png',
  '/quiz/sb-ek/sb-eot-t1-s8.png',
  '/quiz/sb-ek/sb-eot-t2-s2.png',
  '/quiz/sb-ek/sb-eot-t2-s5.png',
  '/koc/engine/rational.js',
  '/koc/engine/rng.js',
  '/koc/engine/check.js',
  '/koc/engine/generate.js',
  '/koc/engine/mastery.js',
  '/koc/engine/coach.js',
  '/koc/templates/kesir-toplama.js',
  '/koc/templates/tam-sayi-toplama.js',
  '/koc/templates/ebob-ekok.js',
  '/koc/templates/rasyonel-islem.js',
  '/koc/templates/birinci-derece-denklem.js',
  '/koc/templates/esitsizlik-tam-sayi.js',
  '/koc/templates/mutlak-deger.js',
  '/koc/templates/uslu-islem.js',
  '/koc/templates/koklu-islem.js',
  '/koc/templates/ozdeslik.js',
  '/koc/templates/oran-oranti.js',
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
    Promise.all(keys.filter(k => k !== CACHE && k !== GORSEL).map(k => caches.delete(k)))
  ));
  self.clients.claim();
});

// Önce önbellek, arkada tazeleme: sayfa ağı beklemez. Tazeleme koşullu istektir; dosya değişmediyse sunucu 304 döner, gövde ne iner ne yeniden yazılır.
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== self.location.origin) return;
  const yol = new URL(e.request.url).pathname;
  e.respondWith(caches.open(yol.startsWith('/quiz/') && !ASSETS.includes(yol) ? GORSEL : CACHE).then(async c => {
    const hit = await c.match(e.request);
    const etag = hit && hit.headers.get('etag'), tarih = hit && hit.headers.get('last-modified');
    const kosul = etag ? { 'If-None-Match': etag } : tarih ? { 'If-Modified-Since': tarih } : null;
    const net = (kosul ? fetch(e.request.url, { headers: kosul }) : fetch(e.request)).then(async res => {
      if (res.status === 200) await c.put(e.request, res.clone()).catch(() => {}); // depolama doluysa yanıt yine de döner
      return res;
    });
    if (hit) { e.waitUntil(net.catch(() => {})); return hit; }
    return net.catch(async () => (e.request.mode === 'navigate' && await c.match('/index.html')) || Response.error());
  }));
});
