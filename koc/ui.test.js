'use strict';
const assert = require('assert');
const G = require('./engine/generate.js');
const M = require('./engine/mastery.js');
const U = require('./ui.js');

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const BOS = { ustalik: {}, aktif: null, sayac: 0, konu: null };
const GECERSIZ = 'Cevabı sayı ya da kesir olarak yaz (ör. 3/4 veya 0,75)';

function json(k) { assert.doesNotThrow(() => JSON.stringify(k)); return JSON.parse(JSON.stringify(k)); }
function soru(k) { return G.generate(k.aktif.sablon, k.aktif.tohum, k.aktif.zorluk); }
// Bağımsız hesap: anahtar "a/b+c/d" -> [pay, payda] (sadeleşmemiş)
function bagimsiz(anahtar) {
  const [x, y] = anahtar.split('+').map((t) => t.split('/').map(Number));
  return { pay: x[0] * y[1] + y[0] * x[1], payda: x[1] * y[1] };
}
const dogruMetin = (k) => { const r = bagimsiz(soru(k).anahtar); return r.pay + '/' + r.payda; };
const yanlisMetin = (k) => { const r = bagimsiz(soru(k).anahtar); return (r.pay + r.payda) + '/' + r.payda; };

// --- normalize ---
for (const kotu of [null, undefined, [], 5, 'x', true, { ustalik: 5 }, { ustalik: [], aktif: 7, sayac: 'a' }]) {
  assert.deepStrictEqual(U.normalize(kotu), BOS, 'normalize ' + JSON.stringify(kotu));
}
const gar = U.normalize({
  ustalik: { 'kesir-toplama': { son: [] }, 's:a': 'xx', 's:b': [1], 's:c': { son: [{ ok: true }, 3, null] }, 'k:x': { son: [] }, 'z:y': { son: [] }, __proto__: null },
  aktif: { sablon: 'kesir-toplama', tohum: 'x', zorluk: 9, yanlis: -1, anlamadim: 'a', mesaj: { tur: 5, metin: {} }, cozuldu: 'evet', sonAnahtar: 4 },
  sayac: -3
});
assert.strictEqual(gar.aktif, null, 'bozuk aktif atılır');
assert.strictEqual(gar.sayac, 0);
assert.deepStrictEqual(Object.keys(gar.ustalik).sort(), ['k:x', 's:c'], 'yalnız s:/k: önekli ve geçerli değerler');
assert.deepStrictEqual(gar.ustalik['s:c'].son, [{ ok: true, yanilgiId: null }]);
assert.strictEqual(U.normalize({ aktif: { sablon: 'yok', tohum: 1, zorluk: 1, yanlis: 0, anlamadim: 0, mesaj: null, cozuldu: false, sonAnahtar: '' } }).aktif, null);
const yari = U.normalize({ aktif: { sablon: 'kesir-toplama', tohum: 5, zorluk: 2, yanlis: 1.5, anlamadim: -2, mesaj: { tur: 'uydurma', metin: 'x' }, cozuldu: 1, sonAnahtar: null }, sayac: 4.5 });
assert.deepStrictEqual(yari.aktif, { sablon: 'kesir-toplama', tohum: 5, zorluk: 2, yanlis: 0, anlamadim: 0, mesaj: null, cozuldu: false, yardimli: false, sonAnahtar: '' });
assert.strictEqual(yari.sayac, 0);
assert.ok(!Object.prototype.hasOwnProperty.call(U.normalize({ ustalik: JSON.parse('{"__proto__":{"son":[]}}') }).ustalik, '__proto__'));

// --- basla ---
let k = U.act(BOS, 'basla', { sablon: 'kesir-toplama' });
assert.strictEqual(k.sayac, 1);
assert.strictEqual(k.aktif.sablon, 'kesir-toplama');
assert.strictEqual(k.aktif.zorluk, 1);
assert.strictEqual(k.aktif.yanlis, 0);
assert.strictEqual(k.aktif.mesaj, null);
assert.strictEqual(k.aktif.cozuldu, false);
assert.strictEqual(k.aktif.sonAnahtar, soru(k).anahtar);
assert.deepStrictEqual(U.normalize(json(k)), k, 'normalize idempotent / JSON gidiş-dönüş');
assert.deepStrictEqual(U.act(k, 'basla', { sablon: 'kesir-toplama' }).aktif.tohum, U.act(k, 'basla', { sablon: 'kesir-toplama' }).aktif.tohum, 'deterministik');
// bilinmeyen şablon
const ayni = U.act(BOS, 'basla', { sablon: 'yok-boyle' });
assert.deepStrictEqual(ayni, BOS);
assert.deepStrictEqual(U.act(BOS, 'basla', {}), BOS);
assert.deepStrictEqual(U.act(BOS, 'basla', null), BOS);
assert.deepStrictEqual(U.act(BOS, 'bilinmeyen-eylem', {}), BOS);
// ustalığa göre başlangıç zorluğu
const usta = { son: Array.from({ length: 10 }, () => ({ ok: true, yanilgiId: null })) };
assert.strictEqual(M.ustalik(usta), 'usta');
assert.strictEqual(U.act({ ustalik: { 's:kesir-toplama': usta }, aktif: null, sayac: 0 }, 'basla', { sablon: 'kesir-toplama' }).aktif.zorluk, 3, 'usta en üst seviyeden başlar');
const orta = { son: [1, 1, 1, 1, 1, 1, 0, 0, 0, 0].map((o) => ({ ok: !!o, yanilgiId: null })) };
assert.strictEqual(M.ustalik(orta), 'orta');
assert.strictEqual(U.act({ ustalik: { 's:kesir-toplama': orta }, aktif: null, sayac: 0 }, 'basla', { sablon: 'kesir-toplama' }).aktif.zorluk, 2);
const zayif = { son: Array.from({ length: 10 }, () => ({ ok: false, yanilgiId: null })) };
assert.strictEqual(U.act({ ustalik: { 's:kesir-toplama': zayif }, aktif: null, sayac: 0 }, 'basla', { sablon: 'kesir-toplama' }).aktif.zorluk, 1);

// --- geçersiz cevap ---
for (const girdi of ['', 'abc', '1/0', '   ', null, undefined, 5]) {
  const g = U.act(k, 'cevapla', { girdi });
  assert.deepStrictEqual(Object.assign({}, g, { aktif: Object.assign({}, g.aktif, { mesaj: null }) }), k, 'geçersiz girdi durumu değiştirmez: ' + String(girdi));
  assert.strictEqual(g.aktif.mesaj.metin, GECERSIZ);
}
assert.deepStrictEqual(U.act(k, 'cevapla', undefined).aktif.mesaj.metin, GECERSIZ);
assert.deepStrictEqual(U.act(BOS, 'cevapla', { girdi: '1/2' }), BOS, 'aktif yokken no-op');

// --- yanlış merdiveni ---
const girdiK = Object.freeze(k);
let y = U.act(girdiK, 'cevapla', { girdi: yanlisMetin(k) });
assert.strictEqual(girdiK.aktif.yanlis, 0, 'girdi değişmez');
assert.strictEqual(y.aktif.yanlis, 1);
assert.strictEqual(y.aktif.mesaj.tur, 'ipucu1');
assert.strictEqual(y.aktif.cozuldu, false);
assert.strictEqual(y.ustalik['s:kesir-toplama'].son.length, 1);
assert.strictEqual(y.ustalik['s:kesir-toplama'].son[0].ok, false);
assert.ok(y.aktif.mesaj.metin.includes(G.get('kesir-toplama').ipuclari[0]));
json(y);
y = U.act(y, 'cevapla', { girdi: '999/1' });
assert.strictEqual(y.aktif.mesaj.tur, 'ipucu2');
assert.ok(y.aktif.mesaj.metin.includes(G.get('kesir-toplama').ipuclari[1]));
y = U.act(y, 'cevapla', { girdi: '999/1' });
assert.strictEqual(y.aktif.mesaj.tur, 'adim');
assert.ok(y.aktif.mesaj.metin.includes(soru(y).adimlar[0]));
y = U.act(y, 'cevapla', { girdi: '999/1' });
assert.strictEqual(y.aktif.mesaj.tur, 'yeniSoru', 'çözüm gösterildikten sonra cevaplar sayılmaz');
assert.strictEqual(y.aktif.yanlis, 3);
assert.strictEqual(y.ustalik['s:kesir-toplama'].son.length, 3);
assert.strictEqual(y.aktif.cozuldu, false);

// yanılgı kaydı + hatırlatma: payda toplama 2 kez -> yanilgiHatirlatma
let yy = U.act(k, 'cevapla', { girdi: yanlisMetin(k) });
assert.strictEqual(yy.ustalik['s:kesir-toplama'].son[0].yanilgiId, null, 'rastgele yanlış (cevap+1) yanılgı değil olabilir');
const sq = soru(k); const r0 = bagimsiz(sq.anahtar);
const [pa, pb] = sq.anahtar.split('+').map((t) => t.split('/').map(Number));
const toplandi = (pa[0] + pb[0]) + '/' + (pa[1] + pb[1]);
let yh = U.act(k, 'cevapla', { girdi: toplandi });
assert.strictEqual(yh.ustalik['s:kesir-toplama'].son[0].yanilgiId, 'payda-toplandi');
assert.strictEqual(yh.aktif.mesaj.tur, 'ipucu1');
yh = U.act(yh, 'cevapla', { girdi: toplandi });
assert.strictEqual(yh.aktif.mesaj.tur, 'yanilgiHatirlatma');
assert.ok(yh.aktif.mesaj.metin.includes(G.get('kesir-toplama').yanilgilar['payda-toplandi'].hatirlatma));
assert.ok(r0.payda > 0);

// --- anlamadım merdiveni ---
let a = U.act(k, 'anlamadim', {});
assert.strictEqual(a.aktif.anlamadim, 1);
assert.strictEqual(a.aktif.mesaj.tur, 'adim');
assert.strictEqual(a.aktif.cozuldu, false);
a = U.act(a, 'anlamadim', {});
assert.strictEqual(a.aktif.mesaj.tur, 'ozet');
a = U.act(a, 'anlamadim', {});
assert.strictEqual(a.aktif.mesaj.tur, 'ozet');
assert.strictEqual(a.ustalik['s:kesir-toplama'], undefined, 'anlamadım ustalığı değiştirmez');
assert.deepStrictEqual(U.act(BOS, 'anlamadim', {}), BOS);

// --- doğru cevap (sadeleşmemiş kesir, ondalık) ---
let d = U.act(k, 'cevapla', { girdi: dogruMetin(k) });
assert.strictEqual(d.aktif.cozuldu, true);
assert.strictEqual(d.ustalik['s:kesir-toplama'].son.length, 1);
assert.strictEqual(d.ustalik['s:kesir-toplama'].son[0].ok, true);
assert.strictEqual(d.aktif.mesaj.tur, 'yeniSoru');
json(d);
assert.deepStrictEqual(U.act(d, 'cevapla', { girdi: yanlisMetin(k) }), d, 'çözülmüşte cevapla no-op');
// ondalık: bulana dek tohum dene
let ond = null;
for (let s = 0; s < 400 && !ond; s++) {
  const kk = U.act(Object.assign({}, BOS, { sayac: s }), 'basla', { sablon: 'kesir-toplama' });
  const r = bagimsiz(soru(kk).anahtar);
  if ((r.pay * 1000) % r.payda === 0 && (r.pay * 1000) / r.payda % 1000 !== 0) {
    ond = { kk, t: String((r.pay * 1000) / r.payda / 1000).replace('.', ',') };
  }
}
assert.ok(ond && ond.t.includes(','), 'ondalık örnek bulunmalı');
assert.strictEqual(U.act(ond.kk, 'cevapla', { girdi: ond.t }).aktif.cozuldu, true);

// zorluk artırma: art arda 3 doğru
let z = U.act(BOS, 'basla', { sablon: 'kesir-toplama' });
let sonMesajlar = [];
for (let i = 0; i < 3; i++) {
  z = U.act(z, 'cevapla', { girdi: dogruMetin(z) });
  sonMesajlar.push(z.aktif.mesaj.tur);
  if (i < 2) z = U.act(z, 'yeniSoru', {});
}
assert.deepStrictEqual(sonMesajlar, ['yeniSoru', 'yeniSoru', 'zorlukArttir']);
assert.strictEqual(z.aktif.zorluk, 1, 'çözülen sorunun zorluğu hemen değişmez');
z = U.act(z, 'yeniSoru', {});
assert.strictEqual(z.aktif.zorluk, 2);
assert.strictEqual(z.aktif.cozuldu, false);
// zorluk üst sınırı aşılmaz
let zm = U.act(BOS, 'basla', { sablon: 'kesir-toplama' });
for (let i = 0; i < 40; i++) {
  zm = U.act(zm, 'cevapla', { girdi: dogruMetin(zm) });
  assert.ok(zm.aktif.zorluk <= 3);
  zm = U.act(zm, 'yeniSoru', {});
  assert.ok(zm.aktif.zorluk <= 3);
}
// konuTamam: usta olunca
let ut = { ustalik: { 's:kesir-toplama': { son: Array.from({ length: 9 }, () => ({ ok: true, yanilgiId: null })) } }, aktif: null, sayac: 0 };
ut = U.act(ut, 'basla', { sablon: 'kesir-toplama' });
ut = U.act(ut, 'cevapla', { girdi: dogruMetin(ut) });
assert.strictEqual(ut.aktif.mesaj.tur, 'konuTamam');
assert.ok(ut.aktif.mesaj.metin.length > 0);

// --- yeni soru ---
let n = U.act(BOS, 'basla', { sablon: 'kesir-toplama' });
n = U.act(n, 'cevapla', { girdi: yanlisMetin(n) });
const eskiAnahtar = n.aktif.sonAnahtar;
const m = U.act(n, 'yeniSoru', {});
assert.strictEqual(m.sayac, n.sayac + 1);
assert.strictEqual(m.aktif.yanlis, 0);
assert.strictEqual(m.aktif.anlamadim, 0);
assert.strictEqual(m.aktif.mesaj, null);
assert.strictEqual(m.aktif.cozuldu, false);
assert.notStrictEqual(m.aktif.sonAnahtar, eskiAnahtar);
assert.strictEqual(m.ustalik['s:kesir-toplama'].son.length, 1, 'mastery korunur');
assert.deepStrictEqual(U.act(BOS, 'yeniSoru', {}), BOS);
let tekrar = U.act(BOS, 'basla', { sablon: 'kesir-toplama' });
for (let i = 0; i < 30; i++) {
  const onceki = tekrar.aktif.sonAnahtar;
  tekrar = U.act(tekrar, 'yeniSoru', {});
  assert.notStrictEqual(tekrar.aktif.sonAnahtar, onceki, 'art arda aynı soru ' + i);
  assert.strictEqual(tekrar.aktif.sonAnahtar, soru(tekrar).anahtar, 'yeniden üretim aynı soru');
}

// --- bitir ---
const b = U.act(n, 'bitir', {});
assert.strictEqual(b.aktif, null);
assert.deepStrictEqual(b.ustalik, n.ustalik);
assert.strictEqual(b.sayac, n.sayac);

// --- act girdiyi değiştirmez + JSON her adımda ---
const kopya = JSON.stringify(k);
for (const [e, v] of [['cevapla', { girdi: '1/2' }], ['cevapla', { girdi: 'abc' }], ['anlamadim', {}], ['yeniSoru', {}], ['bitir', {}], ['basla', { sablon: 'kesir-toplama' }]]) {
  U.act(k, e, v);
  assert.strictEqual(JSON.stringify(k), kopya, e + ' girdiyi değiştirdi');
}
// JSON gidiş-dönüşü sonrası ekran çalışır
let rt = U.act(BOS, 'basla', { sablon: 'kesir-toplama' });
rt = U.normalize(json(rt));
rt = U.act(rt, 'cevapla', { girdi: yanlisMetin(rt) });
rt = U.normalize(json(rt));
assert.strictEqual(rt.aktif.yanlis, 1);
assert.ok(U.view(rt, esc).includes('koc-girdi'));
rt = U.act(rt, 'cevapla', { girdi: dogruMetin(rt) });
rt = U.normalize(json(rt));
assert.strictEqual(rt.aktif.cozuldu, true);


// --- yardımlı soru: çözüm gösterildikten sonra verilen cevap sayılmaz ---
{
  const kayit = (x) => JSON.stringify(x.ustalik);
  let h = U.act(BOS, 'basla', { sablon: 'kesir-toplama' });
  for (let i = 0; i < 6; i++) {
    h = U.act(h, 'anlamadim', {});
    assert.strictEqual(h.aktif.yardimli, true);
    const once = kayit(h);
    h = U.act(h, 'cevapla', { girdi: dogruMetin(h) });
    assert.strictEqual(kayit(h), once, 'ustalık değişmedi');
    assert.strictEqual(h.aktif.mesaj.tur, 'yeniSoru');
    assert.ok(h.aktif.mesaj.metin.startsWith('Çözümü gördün'));
    assert.strictEqual(h.aktif.cozuldu, false);
    const v = U.view(h, esc);
    assert.ok(v.includes('data-koc="yeniSoru"') && v.includes('Yeni soru'));
    assert.deepStrictEqual(U.normalize(json(h)), h);
    h = U.act(h, 'yeniSoru', {});
    assert.strictEqual(h.aktif.zorluk, 1);
    assert.strictEqual(h.aktif.yardimli, false);
  }
  assert.strictEqual(h.ustalik['s:kesir-toplama'], undefined);
  // 3 yanlıştan sonra (adim) da aynı
  let w = U.act(BOS, 'basla', { sablon: 'kesir-toplama' });
  for (let i = 0; i < 3; i++) w = U.act(w, 'cevapla', { girdi: '999/1' });
  assert.strictEqual(w.aktif.mesaj.tur, 'adim');
  assert.strictEqual(w.aktif.yardimli, true);
  const once = kayit(w);
  w = U.act(w, 'cevapla', { girdi: dogruMetin(w) });
  assert.strictEqual(kayit(w), once);
  assert.strictEqual(w.aktif.mesaj.tur, 'yeniSoru');
  // geçersiz girdi hâlâ doğrulanır
  assert.strictEqual(U.act(w, 'cevapla', { girdi: 'abc' }).aktif.mesaj.metin, GECERSIZ);
}

// --- Başka soru (atlama) ustalığı değiştirmez ---
{
  let b2 = U.act(BOS, 'basla', { sablon: 'kesir-toplama' });
  b2 = U.act(b2, 'cevapla', { girdi: yanlisMetin(b2) });
  const once = JSON.stringify(b2.ustalik);
  const atla = U.act(b2, 'yeniSoru', {});
  assert.strictEqual(JSON.stringify(atla.ustalik), once);
  assert.strictEqual(atla.aktif.zorluk, b2.aktif.zorluk);
  assert.strictEqual(atla.aktif.cozuldu, false);
}

// --- ustalık: seviye yükselir, tebrik yalnız en üst seviyede ---
{
  let r = U.act(BOS, 'basla', { sablon: 'kesir-toplama' });
  const turler = [];
  const seviyeler = [];
  for (let i = 0; i < 14; i++) {
    seviyeler.push(r.aktif.zorluk);
    r = U.act(r, 'cevapla', { girdi: dogruMetin(r) });
    turler.push(r.aktif.mesaj.tur);
    if (r.aktif.zorluk < 3) assert.notStrictEqual(r.aktif.mesaj.tur, 'konuTamam', 'üst seviyeden önce tebrik yok');
    r = U.act(r, 'yeniSoru', {});
  }
  assert.ok(seviyeler.includes(2) && seviyeler.includes(3), 'seviye 2 ve 3 görülmeli: ' + seviyeler);
  assert.ok(Math.max.apply(null, seviyeler) === 3 && seviyeler.indexOf(2) < seviyeler.indexOf(3));
  assert.strictEqual(turler[turler.length - 1], 'konuTamam');
  assert.ok(turler.includes('zorlukArttir'));
  // usta ama seviye 1: mesaj tebrik değil, sonraki seviye yükselir
  let q = { ustalik: { 's:kesir-toplama': { son: Array.from({ length: 9 }, () => ({ ok: true, yanilgiId: null })) } }, aktif: null, sayac: 0 };
  q = U.act(q, 'basla', { sablon: 'kesir-toplama' });
  q = { ustalik: q.ustalik, sayac: q.sayac, aktif: Object.assign({}, q.aktif, { zorluk: 1, tohum: G.generate('kesir-toplama', 5, 1).tohum }) };
  q = U.act(q, 'cevapla', { girdi: dogruMetin(q) });
  assert.strictEqual(q.aktif.mesaj.tur, 'zorlukArttir');
  assert.ok(q.aktif.mesaj.metin.includes('ustalıkla'));
  assert.strictEqual(U.act(q, 'yeniSoru', {}).aktif.zorluk, 2);
}

// --- view ---
const v0 = U.view(BOS, esc);
assert.ok(v0.includes('Matematik Koçu'));
assert.ok(v0.includes('Henüz kitaptan konu eklenmedi.'));
assert.ok(v0.includes('data-koc="basla"') && v0.includes('data-sablon="kesir-toplama"') && v0.includes('Kesir toplama'));
assert.ok(v0.includes('yeni'));
assert.ok(!v0.includes('koc-girdi'));
const v1 = U.view(k, esc);
for (const s of ['id="koc-girdi"', 'data-koc="cevapla"', 'data-koc="anlamadim"', 'data-koc="bitir"']) assert.ok(v1.includes(s), s);
assert.ok(v1.includes('Başka soru') && v1.includes('data-koc="yeniSoru"'));
const v2 = U.view(d, esc);
assert.ok(v2.includes('data-koc="yeniSoru"'));
assert.ok(!v2.includes('data-koc="cevapla"'));
assert.ok(v2.includes(esc(soru(d).adimlar[0].slice(0, 20))), 'çözüm adımları gösterilir');
// XSS
const kot = JSON.parse(JSON.stringify(k));
kot.aktif.sonAnahtar = '<script>alert(1)</script>';
kot.aktif.mesaj = { tur: 'ipucu1', metin: '<script>alert(2)</script> <img src=x onerror=alert(3)>' };
const vx = U.view(kot, esc);
assert.ok(!/<script/i.test(vx) && !/<img/i.test(vx), 'ham etiket yok');
assert.ok(vx.includes('&lt;script&gt;'));
const kot2 = JSON.parse(JSON.stringify(d));
kot2.aktif.mesaj = { tur: 'adim', metin: '<b onclick=x>\\frac{1}{2}</b>\n<script>1</script>' };
assert.ok(!/<script|<b /i.test(U.view(kot2, esc)));
// bozuk durum view'i çökertmez
assert.doesNotThrow(() => U.view(null, esc));
assert.doesNotThrow(() => U.view({ aktif: { sablon: 'yok' } }, esc));

// negatif paylı kesirler de matematik olarak işaretlenmeli (KaTeX yerine <m> işaretleyicisi)
{
  const MATH = require('./math.js');
  const orijinal = MATH.html;
  MATH.html = (l) => '<m>' + esc(l) + '</m>';
  try {
    let negatif = 0;
    for (let s = 1; s <= 150; s++) {
      const base = { ustalik: {}, sayac: s, aktif: { sablon: 'kesir-toplama', tohum: s, zorluk: 3, yanlis: 0, anlamadim: 0, mesaj: null, cozuldu: true, yardimli: false, sonAnahtar: '' } };
      const cozum = U.view(base, esc);
      const adim = U.view(U.act(Object.assign({}, base, { aktif: Object.assign({}, base.aktif, { cozuldu: false }) }), 'anlamadim', {}), esc);
      for (const h of [cozum, adim]) {
        const disari = h.replace(/<m>.*?<\/m>/g, '');
        assert.ok(!disari.includes('frac'), 'KaTeX dışında ham \\frac kaldı, tohum ' + s);
        if (/<m>\\frac\{-\d+\}/.test(h)) negatif++;
      }
    }
    assert.ok(negatif > 0, 'negatif paylı satır örneği bulunmalı');
  } finally { MATH.html = orijinal; }
}

// --- konu entegrasyonu ---
{
  const SC = '<script>alert(1)</script>';
  const sorular = [1, 2, 3].map((n) => ({
    soru: 'Soru ' + n + ' $\\frac{1}{2}$?',
    secenekler: [{ metin: 'doğru' }, { metin: 'yanlış1 ' + SC, yanilgi: 'y1' }, { metin: 'yanlış2' }, { metin: 'yanlış3' }],
    dogru: 0, cozum: ['Çözüm 1', 'Çözüm 2']
  }));
  const taban = (id, ek) => Object.assign({
    id, ad: 'Konu ' + id, onkosullar: [], ozet: 'Özet ' + id,
    anlatim: [{ baslik: 'Bir', metin: 'Birinci' }, { baslik: 'İki', metin: 'İkinci' }],
    calisilmisOrnekler: [], ipuclari: ['i1', 'i2'],
    yanilgilar: [{ id: 'y1', ad: 'Y1', neden: 'n', hatirlatma: 'Hatırlatma.' }]
  }, ek);
  const KA = taban('ka', { sorular });
  const KT = taban('kt', { soruTipleri: [{ sablon: 'tam-sayi-toplama', zorluk: [1, 3] }] });
  const KP = taban('kp', { onkosullar: ['ka'], soruTipleri: [{ sablon: 'tam-sayi-toplama', zorluk: [1, 3] }] });
  const KONULAR = [KA, KT, KP];
  const verisiz = globalThis.AGS_KOC_DATA;
  globalThis.AGS_KOC_DATA = { konular: KONULAR };
  const J = (x) => JSON.parse(JSON.stringify(x));
  const ac = (k, e, v) => U.normalize(J(U.act(J(k), e, v)));
  const cevapMetin = (k) => String(soru(k).cevap.n);
  const yanlisTpl = (k) => String(soru(k).cevap.n + 1n);
  const gor = (k) => { const h = U.view(J(k), esc); assert.ok(!/<script/i.test(h), 'ham <script yok'); return h; };

  // normalize: bozuk / artık olmayan konu
  for (const kotu of [5, 'x', [], { id: 'yok', evre: 'anlatim' }, { id: 'ka', evre: 'uydurma' }, { id: 7, evre: 'giris' }]) {
    const n = U.normalize({ ustalik: {}, aktif: null, sayac: 0, konu: kotu });
    assert.strictEqual(n.konu, null, JSON.stringify(kotu));
    assert.ok(gor(n).includes('data-koc="konuAc" data-konu="ka"'), 'konu listesi görünür');
  }
  assert.strictEqual(U.normalize(BOS).konu, null);

  // liste görünümü: not yerine liste; alıştırma bölümü korunur
  const liste = gor(BOS);
  assert.ok(!liste.includes('Henüz kitaptan konu eklenmedi.'));
  assert.ok(liste.includes('Konu ka') && liste.includes('Önce: Konu ka') && liste.includes('data-koc="basla"'));
  assert.ok(liste.indexOf('data-koc="konuAc"') < liste.indexOf('data-koc="basla"'), 'liste Alıştırma üstünde');

  // aktif.konu tutarlılığı
  const tplAktif = (konuId) => ({ sablon: 'tam-sayi-toplama', tohum: 5, zorluk: 1, yanlis: 0, anlamadim: 0, mesaj: null, cozuldu: false, yardimli: false, sonAnahtar: '', konu: konuId });
  const soruK = (id) => ({ id, evre: 'soru', adim: 0, ornek: 0, anlamadim: 0, mesaj: null, soru: null, son: null });
  assert.strictEqual(U.normalize({ ustalik: {}, sayac: 1, aktif: tplAktif('olmayan'), konu: null }).aktif, null, 'olmayan konu id');
  assert.strictEqual(U.normalize({ ustalik: {}, sayac: 1, aktif: tplAktif(5), konu: null }).aktif, null, 'string olmayan');
  assert.strictEqual(U.normalize({ ustalik: {}, sayac: 1, aktif: tplAktif('kt'), konu: null }).aktif, null, 'konu null iken aktif.konu düşer');
  assert.strictEqual(U.normalize({ ustalik: {}, sayac: 1, aktif: tplAktif('kt'), konu: soruK('ka') }).aktif, null, 'farklı konu id');
  const tutarli = U.normalize({ ustalik: {}, sayac: 1, aktif: tplAktif('kt'), konu: soruK('kt') });
  assert.strictEqual(tutarli.aktif.konu, 'kt');
  assert.strictEqual(tutarli.konu.evre, 'soru');

  // tam akış: konuAc -> konuBasla -> alistirma -> sec / sonraki
  let c = ac(BOS, 'konuAc', { id: 'ka' });
  assert.strictEqual(c.konu.evre, 'giris');
  assert.ok(gor(c).includes('data-koc="konuBasla"'));
  c = ac(c, 'konuBasla', { id: 'ka' });
  assert.strictEqual(c.konu.evre, 'anlatim');
  assert.ok(gor(c).includes('Adım 1/2'));
  c = ac(c, 'anlatimGit', { yon: 1 });
  assert.strictEqual(c.konu.adim, 1);
  assert.ok(gor(c).includes('data-koc="alistirma"'));
  c = ac(c, 'alistirma', {});
  assert.strictEqual(c.konu.evre, 'soru');
  assert.ok(c.konu.soru, 'sadece çoktan seçmeli konu');
  assert.ok(gor(c).includes('data-koc="sec"'));
  for (let i = 0; i < 4; i++) {
    c = ac(c, 'sec', { index: c.konu.soru.siralama.indexOf(1) });
    assert.ok(gor(c).includes('disabled'));
    c = ac(c, 'sec', { index: c.konu.soru.siralama.indexOf(0) });
    assert.strictEqual(c.konu.soru.cozuldu, true);
    assert.ok(gor(c).includes('Sonraki soru'));
    c = ac(c, 'sonraki', {});
  }
  assert.ok(Object.keys(c.ustalik).every((x) => x.startsWith('k:')), 'konu içi yalnız k: anahtarı');
  assert.ok(c.ustalik['k:ka'] && c.ustalik['k:ka'].son.length > 0);
  c = ac(c, 'konuKapat', {});
  assert.strictEqual(c.konu, null);
  assert.ok(gor(c).includes('data-koc="konuAc"'));

  // şablonlu konu içi soru: k: anahtarı, s: değil
  let t = ac(BOS, 'konuBasla', { id: 'kt' });
  t = ac(t, 'alistirma', {});
  assert.ok(t.aktif && t.aktif.konu === 'kt' && t.konu.soru === null);
  let h = gor(t);
  for (const s of ['id="koc-girdi"', 'data-koc="cevapla"', 'data-koc="konuAnlamadim"', 'data-koc="sonraki"', 'data-koc="konuKapat"']) assert.ok(h.includes(s), s);
  assert.ok(h.includes('Başka soru') && h.includes('Bitir') && !h.includes('data-koc="yeniSoru"') && !h.includes('data-koc="bitir"'));
  t = ac(t, 'cevapla', { girdi: yanlisTpl(t) });
  assert.ok(t.ustalik['k:kt'] && !t.ustalik['s:tam-sayi-toplama'], 'yanlış k: altına yazılır');
  assert.strictEqual(t.aktif.yanlis, 1);
  assert.strictEqual(t.aktif.konu, 'kt');
  assert.strictEqual(t.konu.id, 'kt');
  t = ac(t, 'cevapla', { girdi: cevapMetin(t) });
  assert.strictEqual(t.aktif.cozuldu, true);
  assert.deepStrictEqual(Object.keys(t.ustalik), ['k:kt']);
  h = gor(t);
  assert.ok(h.includes('Sonraki soru') && h.includes('data-koc="konuKapat"') && !h.includes('data-koc="cevapla"') && h.includes('koc-cozum'));
  t = ac(t, 'sonraki', {});
  assert.strictEqual(t.aktif.cozuldu, false);
  assert.strictEqual(t.aktif.konu, 'kt');
  const gz = ac(t, 'cevapla', { girdi: 'abc' });
  assert.strictEqual(gz.aktif.konu, 'kt');
  assert.strictEqual(gz.aktif.mesaj.metin, GECERSIZ);
  // Anlamadım topic.js tarafından işlenir; mesaj tek kutuda
  const an = ac(t, 'konuAnlamadim', {});
  assert.ok(an.konu.mesaj, 'konu mesajı yazıldı');
  assert.strictEqual(an.aktif.mesaj, null, 'eski kart mesajı temizlenir');
  gor(an);
  // ön koşula dönüş aktif'i temizler (kp -> ka)
  let p = ac(BOS, 'konuBasla', { id: 'kp' });
  p = ac(p, 'alistirma', {});
  for (let i = 0; i < 6 && p.konu && p.konu.id === 'kp'; i++) p = ac(p, 'konuAnlamadim', {});
  assert.strictEqual(p.konu.id, 'ka', 'ön koşula dönüldü');
  assert.strictEqual(p.aktif, null);
  gor(p);
  // konuTamam mesajı konunun adını kullanır
  {
    let u = ac({ ustalik: { 'k:kt': { son: Array.from({ length: 10 }, () => ({ ok: true, yanilgiId: null })) } }, aktif: null, sayac: 0, konu: null }, 'konuBasla', { id: 'kt' });
    u = ac(u, 'alistirma', {});
    assert.strictEqual(u.aktif.zorluk, 3, 'usta konu en üst zorluktan başlar');
    u = ac(u, 'cevapla', { girdi: cevapMetin(u) });
    assert.ok(u.aktif.mesaj.metin.includes('Konu kt'), u.aktif.mesaj.metin);
  }

  // konu dışı alıştırma hâlâ s: yazar ve konu null kalır
  let s = ac(BOS, 'basla', { sablon: 'kesir-toplama' });
  assert.strictEqual(s.konu, null);
  assert.ok(!('konu' in s.aktif));
  s = ac(s, 'cevapla', { girdi: dogruMetin(s) });
  assert.deepStrictEqual(Object.keys(s.ustalik), ['s:kesir-toplama']);
  // basla konuyu kapatır; diğer eylemler konuyu korur
  const kb = ac(BOS, 'konuAc', { id: 'ka' });
  assert.strictEqual(ac(kb, 'basla', { sablon: 'kesir-toplama' }).konu, null);
  for (const e of ['cevapla', 'anlamadim', 'yeniSoru', 'bitir', 'bilinmeyen']) {
    assert.deepStrictEqual(ac(kb, e, {}).konu, kb.konu, e);
  }
  assert.deepStrictEqual(ac(BOS, 'konuAc', { id: 'yok' }), BOS);
  // konu içi aktif varken eski eylemler no-op; bitir aktif'i kapatır, konuyu korur
  assert.ok(t.aktif && t.aktif.konu === 'kt');
  assert.deepStrictEqual(ac(t, 'anlamadim', {}), t, 'eski anlamadim no-op');
  assert.deepStrictEqual(ac(t, 'yeniSoru', {}), t, 'eski yeniSoru no-op');
  {
    const r = ac(t, 'bitir', {});
    assert.strictEqual(r.aktif, null);
    assert.strictEqual(r.konu.id, 'kt');
    assert.deepStrictEqual(r.ustalik, t.ustalik);
  }
  // başlıkta konu adı: yalnız konu modunda
  assert.ok(gor(t).includes('Konu kt · '), 'konu modunda başlık');
  assert.ok(!gor(s).includes(' · '), 'konu dışında başlık değişmez');
  // konu adı şablon adıyla aynıysa başlık tekrarlanmaz
  {
    const tAd = G.get('tam-sayi-toplama').ad;
    const once = globalThis.AGS_KOC_DATA;
    globalThis.AGS_KOC_DATA = { konular: KONULAR.map((k) => (k.id === 'kt' ? Object.assign({}, k, { ad: tAd }) : k)) };
    const h = gor(t);
    assert.ok(!h.includes(' · ') && h.includes('<h3>' + esc(tAd) + ' <small>'), 'aynı ad: yalnız şablon adı');
    globalThis.AGS_KOC_DATA = once;
    assert.ok(gor(t).includes('<h3>Konu kt · ' + esc(tAd) + ' <small>'), 'farklı ad: konu · şablon');
  }
  // yer tutucu şablondan gelir; yoksa nötr
  {
    const yt = (h) => (/id="koc-girdi" placeholder="([^"]*)"/.exec(h) || [])[1];
    assert.strictEqual(yt(gor(t)), 'Cevabın (ör. -7)', 'tam sayı şablonu');
    assert.strictEqual(yt(gor(ac(BOS, 'basla', { sablon: 'kesir-toplama' }))), 'Cevabın (ör. 3/4)', 'kesir şablonu');
    const T2 = G.get('tam-sayi-toplama');
    const eski = T2.girdiOrnek;
    try {
      delete T2.girdiOrnek;
      assert.strictEqual(yt(gor(t)), 'Cevabın', 'girdiOrnek yoksa nötr');
      T2.girdiOrnek = '"><script>x</script>';
      assert.strictEqual(yt(gor(t)), 'Cevabın (ör. &quot;&gt;&lt;script&gt;x&lt;/script&gt;)', 'yer tutucu kaçışlı');
    } finally { T2.girdiOrnek = eski; }
  }
  // konu içi şablon sorusunda yanılgı hatırlatması: konuda aynı id varsa konunun metni, yoksa şablonunki
  {
    const ters = (k) => String(-soru(k).cevap.n);
    const ikiKez = (k) => { let x = ac(k, 'cevapla', { girdi: ters(k) }); x = ac(x, 'cevapla', { girdi: ters(x) }); return x; };
    const tY = G.get('tam-sayi-toplama').yanilgilar['isaret-hatasi'].hatirlatma;
    const sablonlu = ikiKez(t);
    assert.ok(soru(t).cevap.n !== 0n);
    assert.strictEqual(sablonlu.aktif.mesaj.tur, 'yanilgiHatirlatma');
    assert.ok(sablonlu.aktif.mesaj.metin.includes(tY), 'konuda yoksa şablon hatırlatması');
    const once = globalThis.AGS_KOC_DATA;
    globalThis.AGS_KOC_DATA = { konular: KONULAR.map((k) => (k.id === 'kt' ? Object.assign({}, k, {
      yanilgilar: k.yanilgilar.concat([{ id: 'isaret-hatasi', ad: 'İ', neden: 'n', hatirlatma: 'KONU-HATIRLATMA $-3+5=2$ ' + SC }])
    }) : k)) };
    const konulu = ikiKez(t);
    assert.strictEqual(konulu.aktif.mesaj.tur, 'yanilgiHatirlatma');
    assert.ok(konulu.aktif.mesaj.metin.startsWith('KONU-HATIRLATMA') && !konulu.aktif.mesaj.metin.includes(tY), 'konu hatırlatması öne geçer');
    const h = gor(konulu);
    assert.ok(h.includes('KONU-HATIRLATMA') && !h.includes('$-3+5=2$') && h.includes('-3+5=2'), '$…$ ham dolar olmadan yazılır');
    assert.ok(h.includes('&lt;script&gt;'), 'hatırlatma kaçışlı');
    globalThis.AGS_KOC_DATA = once;
  }
  // eski konu mesajı kart mesajıyla yan yana gösterilmez (gecersiz ve yardimli yolları)
  {
    const eski = (x) => { const y = J(x); y.konu.mesaj = { tur: 'ozet', metin: 'ESKI-MESAJ' }; return y; };
    const g = ac(eski(t), 'cevapla', { girdi: 'abc' });
    assert.strictEqual(g.konu.mesaj, null);
    assert.ok(!gor(g).includes('ESKI-MESAJ') && (gor(g).match(/class="koc-mesaj"/g) || []).length === 1);
    const yh = eski(t); yh.aktif.yardimli = true;
    const g2 = ac(yh, 'cevapla', { girdi: cevapMetin(yh) });
    assert.strictEqual(g2.konu.mesaj, null);
    assert.ok(g2.aktif.mesaj.metin.includes('Çözümü gördün'));
    assert.ok(!gor(g2).includes('ESKI-MESAJ') && (gor(g2).match(/class="koc-mesaj"/g) || []).length === 1);
  }
  // konu verisi yokken konu eylemleri etkisiz
  globalThis.AGS_KOC_DATA = { konular: [] };
  assert.deepStrictEqual(ac(BOS, 'konuAc', { id: 'ka' }), BOS);
  assert.ok(U.view(BOS, esc).includes('Henüz kitaptan konu eklenmedi.'));
  globalThis.AGS_KOC_DATA = verisiz;
}

console.log('ui.test.js tamam');

