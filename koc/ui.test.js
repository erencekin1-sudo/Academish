'use strict';
const assert = require('assert');
const G = require('./engine/generate.js');
const M = require('./engine/mastery.js');
const U = require('./ui.js');

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const BOS = { ustalik: {}, aktif: null, sayac: 0 };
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
  ustalik: { 'kesir-toplama': 'xx', a: [1], b: { son: [{ ok: true }, 3, null] }, __proto__: null },
  aktif: { sablon: 'kesir-toplama', tohum: 'x', zorluk: 9, yanlis: -1, anlamadim: 'a', mesaj: { tur: 5, metin: {} }, cozuldu: 'evet', sonAnahtar: 4 },
  sayac: -3
});
assert.strictEqual(gar.aktif, null, 'bozuk aktif atılır');
assert.strictEqual(gar.sayac, 0);
assert.deepStrictEqual(gar.ustalik['kesir-toplama'], { son: [] });
assert.deepStrictEqual(gar.ustalik.b.son, [{ ok: true, yanilgiId: null }]);
assert.strictEqual(U.normalize({ aktif: { sablon: 'yok', tohum: 1, zorluk: 1, yanlis: 0, anlamadim: 0, mesaj: null, cozuldu: false, sonAnahtar: '' } }).aktif, null);
const yari = U.normalize({ aktif: { sablon: 'kesir-toplama', tohum: 5, zorluk: 2, yanlis: 1.5, anlamadim: -2, mesaj: { tur: 'uydurma', metin: 'x' }, cozuldu: 1, sonAnahtar: null }, sayac: 4.5 });
assert.deepStrictEqual(yari.aktif, { sablon: 'kesir-toplama', tohum: 5, zorluk: 2, yanlis: 0, anlamadim: 0, mesaj: null, cozuldu: false, sonAnahtar: '' });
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
assert.strictEqual(U.act({ ustalik: { 'kesir-toplama': usta }, aktif: null, sayac: 0 }, 'basla', { sablon: 'kesir-toplama' }).aktif.zorluk, 2);
const zayif = { son: Array.from({ length: 10 }, () => ({ ok: false, yanilgiId: null })) };
assert.strictEqual(U.act({ ustalik: { 'kesir-toplama': zayif }, aktif: null, sayac: 0 }, 'basla', { sablon: 'kesir-toplama' }).aktif.zorluk, 1);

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
assert.strictEqual(y.ustalik['kesir-toplama'].son.length, 1);
assert.strictEqual(y.ustalik['kesir-toplama'].son[0].ok, false);
assert.ok(y.aktif.mesaj.metin.includes(G.get('kesir-toplama').ipuclari[0]));
json(y);
y = U.act(y, 'cevapla', { girdi: '999/1' });
assert.strictEqual(y.aktif.mesaj.tur, 'ipucu2');
assert.ok(y.aktif.mesaj.metin.includes(G.get('kesir-toplama').ipuclari[1]));
y = U.act(y, 'cevapla', { girdi: '999/1' });
assert.strictEqual(y.aktif.mesaj.tur, 'adim');
assert.ok(y.aktif.mesaj.metin.includes(soru(y).adimlar[0]));
y = U.act(y, 'cevapla', { girdi: '999/1' });
assert.strictEqual(y.aktif.mesaj.tur, 'ozet');
assert.ok(y.aktif.mesaj.metin.includes(G.get('kesir-toplama').ozet));
assert.strictEqual(y.aktif.yanlis, 4);
assert.strictEqual(y.aktif.cozuldu, false);

// yanılgı kaydı + hatırlatma: payda toplama 2 kez -> yanilgiHatirlatma
let yy = U.act(k, 'cevapla', { girdi: yanlisMetin(k) });
assert.strictEqual(yy.ustalik['kesir-toplama'].son[0].yanilgiId, null, 'rastgele yanlış (cevap+1) yanılgı değil olabilir');
const sq = soru(k); const r0 = bagimsiz(sq.anahtar);
const [pa, pb] = sq.anahtar.split('+').map((t) => t.split('/').map(Number));
const toplandi = (pa[0] + pb[0]) + '/' + (pa[1] + pb[1]);
let yh = U.act(k, 'cevapla', { girdi: toplandi });
assert.strictEqual(yh.ustalik['kesir-toplama'].son[0].yanilgiId, 'payda-toplandi');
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
assert.strictEqual(a.ustalik['kesir-toplama'], undefined, 'anlamadım ustalığı değiştirmez');
assert.deepStrictEqual(U.act(BOS, 'anlamadim', {}), BOS);

// --- doğru cevap (sadeleşmemiş kesir, ondalık) ---
let d = U.act(k, 'cevapla', { girdi: dogruMetin(k) });
assert.strictEqual(d.aktif.cozuldu, true);
assert.strictEqual(d.ustalik['kesir-toplama'].son.length, 1);
assert.strictEqual(d.ustalik['kesir-toplama'].son[0].ok, true);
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
let ut = { ustalik: { 'kesir-toplama': { son: Array.from({ length: 9 }, () => ({ ok: true, yanilgiId: null })) } }, aktif: null, sayac: 0 };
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
assert.strictEqual(m.ustalik['kesir-toplama'].son.length, 1, 'mastery korunur');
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

// --- view ---
const v0 = U.view(BOS, esc);
assert.ok(v0.includes('Matematik Koçu'));
assert.ok(v0.includes('Henüz kitaptan konu eklenmedi.'));
assert.ok(v0.includes('data-koc="basla"') && v0.includes('data-sablon="kesir-toplama"') && v0.includes('Kesir toplama'));
assert.ok(v0.includes('yeni'));
assert.ok(!v0.includes('koc-girdi'));
const v1 = U.view(k, esc);
for (const s of ['id="koc-girdi"', 'data-koc="cevapla"', 'data-koc="anlamadim"', 'data-koc="bitir"']) assert.ok(v1.includes(s), s);
assert.ok(!v1.includes('data-koc="yeniSoru"'));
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
      const base = { ustalik: {}, sayac: s, aktif: { sablon: 'kesir-toplama', tohum: s, zorluk: 3, yanlis: 0, anlamadim: 0, mesaj: null, cozuldu: true, sonAnahtar: '' } };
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

console.log('ui.test.js tamam');
