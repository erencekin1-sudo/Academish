'use strict';
const assert = require('assert');
require('./templates/tam-sayi-toplama.js');
const M = require('./engine/mastery.js');
const T = require('./topic.js');

function konu(id, ek) {
  return Object.assign({
    id, ad: 'Konu ' + id, onkosullar: [], ozet: 'Özet ' + id + ' $1+1=2$.',
    anlatim: [
      { baslik: 'A', metin: 'Birinci adım.', ornek: '$1+2=3$' },
      { baslik: 'B', metin: 'İkinci adım.' },
      { baslik: 'C', metin: 'Üçüncü adım.' }
    ],
    calisilmisOrnekler: [
      { soru: '$1+1$', adimlar: ['bir artı bir', 'ikidir'], cevap: '$2$' },
      { soru: '$2+2$', adimlar: ['iki artı iki'], cevap: '$4$' }
    ],
    ipuclari: ['İpucu bir', 'İpucu iki'],
    yanilgilar: [
      { id: 'y1', ad: 'Y1', neden: 'n', hatirlatma: 'Hatırlatma y1.' },
      { id: 'y2', ad: 'Y2', neden: 'n', hatirlatma: 'Hatırlatma y2.' }
    ]
  }, ek);
}
const SORU = (n) => ({
  soru: 'Soru ' + n + '?',
  secenekler: [{ metin: 'doğru' }, { metin: 'yanlış1', yanilgi: 'y1' }, { metin: 'yanlış2', yanilgi: 'y2' }, { metin: 'yanlış3' }],
  dogru: 0,
  cozum: ['Çözüm satırı 1 ' + n, 'Çözüm satırı 2']
});
const A = konu('a', { sorular: [SORU(1), SORU(2), SORU(3)] });
const B = konu('b', { soruTipleri: [{ sablon: 'tam-sayi-toplama', zorluk: [1, 3] }] });
const C = konu('c', { sorular: [SORU(1), SORU(2)], soruTipleri: [{ sablon: 'tam-sayi-toplama', zorluk: [1, 3] }] });
const P = konu('p', { onkosullar: ['a'], sorular: [SORU(1)] });
const Z = konu('z', { onkosullar: ['yok'], sorular: [SORU(1)] });
const BOSK = konu('e', { calisilmisOrnekler: [], sorular: [] });
const A2 = Object.assign({}, A, { id: 'a2' });
const Q = konu('q', { onkosullar: ['a', 'p'], soruTipleri: [{ sablon: 'tam-sayi-toplama', zorluk: [1, 3] }] });
const TEK = konu('tek', { soruTipleri: [{ sablon: 'tam-sayi-toplama', zorluk: [1, 1] }] });
const IKI = konu('iki', { soruTipleri: [{ sablon: 'iki-anahtar', zorluk: [1, 1] }] });
require('./engine/generate.js').register({
  id: 'iki-anahtar', ad: 'İki anahtar', zorlukAraligi: [1, 1],
  uret(rng) { const a = rng.int(0, 1); return { anahtar: 'k' + a, adimlar: ['adım ' + a] }; }
});
const KONULAR = [A, B, C, P, Z, BOSK, A2, Q, TEK, IKI];
const BOS = { ustalik: {}, aktif: null, sayac: 0 };

const json = (x) => { assert.doesNotThrow(() => JSON.stringify(x)); return JSON.parse(JSON.stringify(x)); };
const act = (k, e, v) => json(T.act(k, e, v, KONULAR));
const eq = (a, b, m) => assert.deepStrictEqual(a, b, m);
const dogruPoz = (k) => k.konu.soru.siralama.indexOf(KONULAR.find((x) => x.id === k.konu.id).sorular[k.konu.soru.index].dogru);
const yanlisPoz = (k, orijinal) => k.konu.soru.siralama.indexOf(orijinal);

// --- export / sabitler ---
eq(T.EYLEMLER.length, 10);
assert.ok(Object.isFrozen(T.EYLEMLER));
let h = 7; for (const c of 'abc') h = (h * 31 + c.charCodeAt(0)) % 1000003;
eq(T.tohumUret('abc', 3), (h + 3 * 7919) % 1000003 + 1);

// --- konuAc / konuBasla / onkosulEksik ---
let k = act(BOS, 'konuAc', { id: 'a' });
eq(k.konu, { id: 'a', evre: 'giris', adim: 0, ornek: 0, anlamadim: 0, mesaj: null, soru: null, son: null });
eq(k.ustalik, {}); eq(k.sayac, 0);
eq(act(BOS, 'konuAc', { id: 'yok' }), BOS);
eq(act(BOS, 'konuAc', null).konu, undefined);
eq(T.onkosulEksik(BOS, A, KONULAR), []);
eq(T.onkosulEksik(BOS, P, KONULAR).map((x) => x.id), ['a']);
eq(T.onkosulEksik(BOS, Z, KONULAR), [], 'bilinmeyen önkoşul atlanır');
const usta = { son: [1, 2, 3, 4, 5].map(() => ({ ok: true, yanilgiId: null })) };
eq(T.onkosulEksik({ ustalik: { 'k:a': usta } }, P, KONULAR), []);
k = act(BOS, 'konuAc', { id: 'p' });
eq(k.konu.evre, 'giris');
k = act(BOS, 'konuBasla', { id: 'p' });
eq(k.konu.evre, 'anlatim'); eq(k.konu.mesaj, null);
k = act({ ustalik: {}, aktif: { x: 1 }, sayac: 4 }, 'konuAc', { id: 'a' });
eq(k.aktif, null); eq(k.sayac, 4);
k = act(act(BOS, 'konuAc', { id: 'a' }), 'konuAc', { id: 'b' });
eq(k.konu.id, 'b');

// --- anlatim ---
k = act(BOS, 'konuBasla', { id: 'a' });
eq(act(k, 'anlatimGit', { yon: -1 }).konu.adim, 0);
k = act(k, 'anlatimGit', { yon: 1 }); eq(k.konu.adim, 1);
k = act(k, 'anlatimGit', { yon: 1 }); k = act(k, 'anlatimGit', { yon: 1 }); eq(k.konu.adim, 2);
eq(act(k, 'anlatimGit', { yon: 1 }), k);
eq(act(k, 'anlatimGit', { yon: 2 }), k);
eq(act(k, 'anlatimGit', {}), k);
eq(act(k, 'anlatimGit', undefined), k);
let o = act(k, 'ornekGoster');
eq(o.konu.mesaj, { tur: 'ornek', metin: '$1+1$\nbir artı bir\nikidir\n$2$' });
o = act(o, 'ornekGoster');
eq(o.konu.mesaj.metin, '$2+2$\niki artı iki\n$4$');
o = act(o, 'ornekGoster');
eq(o.konu.mesaj.metin.split('\n')[0], '$1+1$', 'örnekler döner');
eq(act(act(o, 'anlatimGit', { yon: -1 }), 'ozetGoster').konu.mesaj, { tur: 'ozet', metin: A.ozet });
eq(act(o, 'anlatimGit', { yon: -1 }).konu.mesaj, null);
// örnek yoksa adımın örneği
k = act(BOS, 'konuBasla', { id: 'e' });
eq(act(k, 'ornekGoster').konu.mesaj.metin, '$1+2=3$');
// evre kapıları
const gir = act(BOS, 'konuAc', { id: 'a' });
for (const e of ['anlatimGit', 'ornekGoster', 'ozetGoster', 'sec', 'sonraki', 'konuAnlamadim']) {
  eq(act(gir, e, { yon: 1, index: 0 }), gir, e + ' girişte geçersiz');
}
eq(act(BOS, 'sec', { index: 0 }), BOS);
eq(act(BOS, 'bilinmeyen', {}), BOS);

// --- yalnız sorular[] ---
k = act(BOS, 'konuBasla', { id: 'a' });
k = act(k, 'alistirma');
eq(k.konu.evre, 'soru'); eq(k.sayac, 1); eq(k.aktif, null);
let s = k.konu.soru;
eq([s.no, s.elenen, s.yanlis, s.anlamadim, s.cozuldu, s.yardimli], [1, [], 0, 0, false, false]);
eq(s.siralama.slice().sort(), [0, 1, 2, 3]);
eq(k.konu.son, s.index);
eq(act(k, 'alistirma'), k, 'soruda alistirma geçersiz');
// determinizm
eq(act(act(BOS, 'konuBasla', { id: 'a' }), 'alistirma'), k);
// doğru
const ustKopya = JSON.stringify(k.ustalik);
let d = act(k, 'sec', { index: dogruPoz(k) });
eq(d.konu.soru.cozuldu, true);
eq(M.ustalik(d.ustalik['k:a']), 'yeni');
eq(d.ustalik['k:a'].son, [{ ok: true, yanilgiId: null }]);
eq(d.konu.mesaj.tur, 'yeniSoru');
assert.ok(d.konu.mesaj.metin.startsWith('Doğru!') && d.konu.mesaj.metin.includes('Çözüm satırı 2'));
eq(act(d, 'sec', { index: 0 }), d, 'çözüldükten sonra sec değişmez');
// yanlış merdiveni (y1, y2, nötr, ...)
const poz = (kk, orj) => yanlisPoz(kk, orj);
let w = act(k, 'sec', { index: poz(k, 1) });
eq(w.konu.mesaj, { tur: 'ipucu1', metin: 'Tam olmadı, ama yaklaşıyorsun. İpucu: İpucu bir' });
eq(w.konu.soru.elenen, [poz(k, 1)]); eq(w.konu.soru.yanlis, 1);
eq(w.ustalik['k:a'].son, [{ ok: false, yanilgiId: 'y1' }]);
eq(act(w, 'sec', { index: poz(k, 1) }), w, 'elenen şık değişmez');
w = act(w, 'sec', { index: poz(k, 2) });
eq(w.konu.mesaj.tur, 'ipucu2'); assert.ok(w.konu.mesaj.metin.includes('İpucu iki'));
w = act(w, 'sec', { index: poz(k, 3) });
eq(w.konu.mesaj.tur, 'adim'); eq(w.konu.soru.yardimli, true);
assert.ok(w.konu.mesaj.metin.includes('Çözüm satırı 1') && w.konu.mesaj.metin.includes('Çözüm satırı 2'));
// yardımlı: doğru şık ustalığı değiştirmez
const once = JSON.stringify(w.ustalik);
let wd = act(w, 'sec', { index: dogruPoz(w) });
eq(JSON.stringify(wd.ustalik), once);
eq(wd.konu.soru.cozuldu, true);
eq(wd.konu.mesaj, { tur: 'yeniSoru', metin: 'Çözümü gördün; şimdi aynı mantıkla yeni bir soruya geçelim.' });
// yanılgı tekrarı: aynı yanılgı iki kez (farklı sorularda) => yanilgiHatirlatma
let r = act(BOS, 'konuBasla', { id: 'a' });
r = act(r, 'alistirma');
r = act(r, 'sec', { index: poz(r, 1) });
r = act(r, 'sonraki');
r = act(r, 'sec', { index: poz(r, 1) });
eq(r.konu.mesaj.tur, 'yanilgiHatirlatma');
assert.ok(r.konu.mesaj.metin.startsWith('Hatırlatma y1.') && r.konu.mesaj.metin.includes('tekrar dene'));
// 4. yanlış => ozet: yardimli zaten 3'te; önce üç yanlış (şıklar 4 tane, 3 yanlış var) => ozet başka yoldan
// sonraki: çözülmemiş soruyu atlar, mastery'ye yazmaz
let sk = act(BOS, 'konuBasla', { id: 'a' });
sk = act(sk, 'alistirma');
const sk2 = act(sk, 'sonraki');
eq(sk2.ustalik, {}); eq(sk2.sayac, 2);
assert.notStrictEqual(sk2.konu.soru.index, sk.konu.soru.index, 'son tekrarlanmaz');
eq(sk2.konu.soru.no, 2);
// son kaçınma: 30 ardışık soruda aynı ardışık yok
let ard = act(BOS, 'konuBasla', { id: 'a' }); ard = act(ard, 'alistirma');
for (let i = 0; i < 30; i++) {
  const n = act(ard, 'sonraki');
  assert.notStrictEqual(n.konu.soru.index, ard.konu.soru.index);
  ard = n;
}
// tek soru olduğunda son kaçınılamaz ama çalışır
let tek = act(BOS, 'konuBasla', { id: 'p' }); tek = act(tek, 'alistirma'); tek = act(tek, 'sonraki');
eq(tek.konu.soru.index, 0);

// doğru şık konumu 200 farklı sayac boyunca her konumda
const konumlar = new Set();
for (let i = 0; i < 200; i++) {
  const t = act({ ustalik: {}, aktif: null, sayac: i }, 'konuBasla', { id: 'a' });
  const q = act(t, 'alistirma');
  konumlar.add(dogruPoz(q));
}
eq([...konumlar].sort(), [0, 1, 2, 3]);

// ustalık: 5 doğru => konuTamam
let u = act(BOS, 'konuBasla', { id: 'a' }); u = act(u, 'alistirma');
let sonMesaj;
for (let i = 0; i < 5; i++) {
  u = act(u, 'sec', { index: dogruPoz(u) });
  sonMesaj = u.konu.mesaj;
  if (i < 4) u = act(u, 'sonraki');
}
eq(M.ustalik(u.ustalik['k:a']), 'usta');
eq(sonMesaj.tur, 'konuTamam');
assert.ok(sonMesaj.metin.includes('Konu a'));

{
  let q = act(BOS, 'konuBasla', { id: 'c' });
  const cq = (x) => (x.konu.soru ? x : act(x, 'sonraki'));
  q = act(q, 'alistirma'); q = cq(q);
  q = act(q, 'sonraki'); q = cq(q);
  for (let g = 0; g < 10 && !q.konu.soru; g++) q = act(q, 'sonraki');
  assert.ok(q.konu.soru, 'çoktan seçmeli soruya ulaşıldı');
  const aynilar = JSON.parse(JSON.stringify(q));
  aynilar.konu.soru.yanlis = 3; aynilar.konu.soru.yardimli = false;
  const kc = KONULAR.find((x) => x.id === 'c').sorular[aynilar.konu.soru.index];
  const yp = aynilar.konu.soru.siralama.findIndex((v) => v === 3);
  const sonuc = act(aynilar, 'sec', { index: yp });
  eq(sonuc.konu.mesaj, { tur: 'ozet', metin: 'Konuyu kısaca toparlayalım: ' + KONULAR.find((x) => x.id === 'c').ozet });
  assert.ok(kc);
}

// --- konuAnlamadim: soruda ---
let an = act(BOS, 'konuBasla', { id: 'a' }); an = act(an, 'alistirma');
an = act(an, 'konuAnlamadim');
eq(an.konu.mesaj.tur, 'adim'); eq(an.konu.soru.yardimli, true); eq(an.konu.soru.anlamadim, 1);
assert.ok(an.konu.mesaj.metin.includes('Çözüm satırı 1'));
an = act(an, 'konuAnlamadim'); eq(an.konu.mesaj, { tur: 'ozet', metin: 'Konuyu kısaca toparlayalım: ' + A.ozet });
an = act(an, 'konuAnlamadim'); eq(an.konu.mesaj.tur, 'ozet', 'ön koşulsuz 3 => ozet');
// anlatımda
let al = act(BOS, 'konuBasla', { id: 'p' });
al = act(al, 'konuAnlamadim'); eq(al.konu.mesaj.tur, 'adim'); eq(al.konu.anlamadim, 1);
assert.ok(al.konu.mesaj.metin.includes('$1+1$'));
al = act(al, 'konuAnlamadim'); eq(al.konu.mesaj.tur, 'ozet');
al = act(al, 'konuAnlamadim');
eq(al.konu.id, 'a'); eq(al.konu.evre, 'giris');
eq(al.konu.mesaj, { tur: 'onkosulaDon', metin: 'Önce şu konuya göz atalım: Konu a' });
// bilinmeyen önkoşul => ozet
let zz = act(BOS, 'konuBasla', { id: 'z' });
for (let i = 0; i < 3; i++) zz = act(zz, 'konuAnlamadim');
eq(zz.konu.id, 'z'); eq(zz.konu.mesaj.tur, 'ozet');
// konuBasla anlamadım sayacını sıfırlar
al = act(al, 'konuBasla', { id: 'p' }); eq(al.konu.anlamadim, 0);

// --- yalnız soruTipleri[] ---
let t = act(BOS, 'konuBasla', { id: 'b' }); t = act(t, 'alistirma');
eq(t.konu.soru, null); eq(t.sayac, 1);
eq(t.aktif.konu, 'b'); eq(t.aktif.sablon, 'tam-sayi-toplama'); eq(t.aktif.zorluk, 1);
eq([t.aktif.yanlis, t.aktif.anlamadim, t.aktif.cozuldu, t.aktif.yardimli, t.aktif.mesaj], [0, 0, false, false, null]);
assert.ok(Number.isInteger(t.aktif.tohum) && typeof t.aktif.sonAnahtar === 'string');
const ana = t.aktif.sonAnahtar;
let t2 = act(t, 'sonraki');
eq(t2.sayac, 2); eq(t2.ustalik, {});
assert.notStrictEqual(t2.aktif.sonAnahtar, ana, 'aynı anahtar arka arkaya gelmez');
// zorluk ustalığa göre: k:b usta => max, orta => 2
const hist = (oks) => ({ son: oks.map((ok) => ({ ok, yanilgiId: null })) });
let zu = act({ ustalik: { 'k:b': hist([1, 1, 1, 1, 1].map(Boolean)) }, aktif: null, sayac: 0 }, 'konuBasla', { id: 'b' });
eq(act(zu, 'alistirma').aktif.zorluk, 3);
zu = act({ ustalik: { 'k:b': hist([true, false, true, false, true]) }, aktif: null, sayac: 0 }, 'konuBasla', { id: 'b' });
eq(act(zu, 'alistirma').aktif.zorluk, 2);
zu = act({ ustalik: { 'k:b': hist([false, false, false, false, true]) }, aktif: null, sayac: 0 }, 'konuBasla', { id: 'b' });
eq(act(zu, 'alistirma').aktif.zorluk, 1);
// şablonlu soruda anlamadım: aktif.yardimli
let ta = act(t, 'konuAnlamadim');
eq(ta.konu.mesaj.tur, 'adim'); eq(ta.aktif.yardimli, true);

// --- dönüşümlü (c): sayac çift => çoktan seçmeli, tek => şablonlu ---
let c = act(BOS, 'konuBasla', { id: 'c' });
c = act(c, 'alistirma'); // no=1 şablonlu
assert.ok(c.aktif && c.konu.soru === null);
c = act(c, 'sonraki'); // no=2 çoktan seçmeli
assert.ok(c.aktif === null && c.konu.soru && c.konu.soru.no === 2);
c = act(c, 'sonraki'); // no=3 şablonlu
assert.ok(c.aktif && c.konu.soru === null && c.sayac === 3);
// şablonsuz/soru-sız konu
eq(act(act(BOS, 'konuBasla', { id: 'e' }), 'alistirma').konu.evre, 'anlatim');

// --- konuKapat ---
let kp = act(c, 'konuKapat');
eq(kp.konu, null); eq(kp.aktif, null); eq(kp.sayac, c.sayac); eq(kp.ustalik, c.ustalik);

// --- normalizeKonu ---
const nk = (x, id) => T.normalizeKonu(x, KONULAR, id);
for (const kotu of [null, undefined, [], 5, 'x', true, {}, { id: 'yok', evre: 'giris' }, { id: 'a', evre: 'x' }, { id: 'a' }]) {
  eq(nk(kotu), null, JSON.stringify(kotu));
}
const temel = { id: 'a', evre: 'anlatim', adim: 0, ornek: 0, anlamadim: 0, mesaj: null, soru: null, son: null };
eq(nk(temel), temel);
eq(nk(Object.assign({}, temel, { adim: -5 })).adim, 0);
eq(nk(Object.assign({}, temel, { adim: 99 })).adim, 2);
eq(nk(Object.assign({}, temel, { adim: 'x' })).adim, 0);
eq(nk(Object.assign({}, temel, { ornek: 5 })).ornek, 1);
eq(nk(Object.assign({}, temel, { ornek: -2, anlamadim: -1, ekstra: 1 })), temel);
eq(nk(Object.assign({}, temel, { mesaj: { tur: 'ornek', metin: 'x' } })).mesaj, { tur: 'ornek', metin: 'x' });
eq(nk(Object.assign({}, temel, { mesaj: { tur: 'ipucu1', metin: 3 } })).mesaj, null);
eq(nk(Object.assign({}, temel, { mesaj: { tur: 'saçma', metin: 'x' } })).mesaj, null);
eq(nk(Object.assign({}, temel, { son: 9 })).son, null);
eq(nk(Object.assign({}, temel, { son: 2 })).son, 2);
const gs = { index: 0, no: 1, siralama: [2, 0, 3, 1], elenen: [1], yanlis: 1, anlamadim: 0, cozuldu: false, yardimli: false };
const sq = (x) => Object.assign({}, temel, { evre: 'soru', soru: x });
eq(nk(sq(gs)).soru, gs);
for (const kotu of [
  { siralama: [0, 0, 1, 2] }, { siralama: [0, 1, 2] }, { siralama: [0, 1, 2, 4] }, { siralama: 'x' },
  { elenen: [1, 1] }, { elenen: [4] }, { elenen: [-1] }, { elenen: 'x' }, { index: 7 }, { index: -1 },
  { no: -1 }, { yanlis: 1.5 }, { anlamadim: 'a' }, { cozuldu: 'evet' }, { yardimli: 1 }
]) {
  const x = nk(sq(Object.assign({}, gs, kotu)), 'a');
  eq(x.soru, null, JSON.stringify(kotu));
  eq(x.evre, 'soru', 'aktifKonuId eşleşirse evre korunur');
  eq(nk(sq(Object.assign({}, gs, kotu))).evre, 'anlatim', 'aktifKonuId yoksa anlatim');
}
eq(nk(sq(null), 'a').evre, 'soru');
eq(nk(sq(null), 'b').evre, 'anlatim');
eq(nk(sq(null)).evre, 'anlatim');
eq(nk(Object.assign({}, temel, { soru: gs })).soru, null, 'soru yalnız soru evresinde');

// --- act: bozuk girdi, dondurulmuş girdi, JSON ---
function dondur(x) { if (x && typeof x === 'object') { Object.values(x).forEach(dondur); Object.freeze(x); } return x; }
const hamleler = [['konuAc', { id: 'a' }], ['konuBasla', { id: 'a' }], ['anlatimGit', { yon: 1 }], ['ornekGoster'], ['ozetGoster'],
  ['alistirma'], ['sec', { index: 0 }], ['sec', { index: 1 }], ['konuAnlamadim'], ['sonraki'], ['konuKapat']];
let g = BOS;
for (let i = 0; i < 60; i++) {
  const [e, v] = hamleler[(i * 7 + (i >> 2)) % hamleler.length];
  const girdi = dondur(JSON.parse(JSON.stringify(g)));
  const snap = JSON.stringify(girdi);
  const sonuc = T.act(girdi, e, v, KONULAR);
  eq(JSON.stringify(girdi), snap, 'girdi değişmedi');
  assert.notStrictEqual(sonuc, girdi);
  g = json(sonuc);
}
for (const kotu of [null, undefined, 5, 'x', [], {}, { id: 3 }, { index: 'x' }, { yon: 'a' }, { __proto__: null }]) {
  for (const e of T.EYLEMLER.concat(['x', null, 5, undefined, {}])) {
    for (const durum of [BOS, c, w, al, { ustalik: 5, sayac: 'x', konu: 7 }, { konu: { id: 'a', evre: 'soru', soru: { index: 'x' } } }]) {
      assert.doesNotThrow(() => T.act(durum, e, kotu, KONULAR));
      assert.doesNotThrow(() => T.act(durum, e, kotu, kotu));
    }
  }
}
// diğer alanlar korunur
eq(act({ ustalik: {}, aktif: null, sayac: 2, ekstra: 'x' }, 'konuAc', { id: 'a' }).ekstra, 'x');

// ===== düzeltme turu: ek kapsam =====
const hist2 = (oks) => ({ son: oks.map((ok) => ({ ok, yanilgiId: null })) });
const ilk = (id, ust) => act({ ustalik: ust || {}, aktif: null, sayac: 0 }, 'konuBasla', { id });

// onkosulEksik sınırı: orta eksik değil, zayıf eksik
eq(T.onkosulEksik({ ustalik: { 'k:a': hist2([true, true, true, false, false]) } }, P, KONULAR), [], 'orta eksik sayılmaz');
eq(T.onkosulEksik({ ustalik: { 'k:a': hist2([true, false, false, false, false]) } }, P, KONULAR).map((x) => x.id), ['a'], 'zayıf eksik');

// yardımlı iken yanlış şık ustalığa yazılmaz
{
  let y = act(ilk('a'), 'alistirma');
  y = act(y, 'konuAnlamadim');
  eq(y.konu.soru.yardimli, true);
  const onceki = JSON.stringify(y.ustalik);
  y = act(y, 'sec', { index: poz(y, 1) });
  eq(JSON.stringify(y.ustalik), onceki, 'yardımlıyken yanlış yazılmaz');
  eq(y.konu.soru.yanlis, 1);
  eq(y.konu.soru.elenen, [poz(y, 1)]);
}

// yanilgiHatirlatma doğru girdiyi seçer (y2)
{
  let y = act(ilk('a'), 'alistirma');
  y = act(y, 'sec', { index: poz(y, 2) });
  y = act(y, 'sonraki');
  y = act(y, 'sec', { index: poz(y, 2) });
  eq(y.konu.mesaj.tur, 'yanilgiHatirlatma');
  assert.ok(y.konu.mesaj.metin.startsWith('Hatırlatma y2.'), y.konu.mesaj.metin);
  assert.ok(!y.konu.mesaj.metin.includes('y1'));
}

// yeni soru açılınca önceki mesaj temizlenir
{
  let y = act(ilk('a'), 'alistirma');
  y = act(y, 'sec', { index: poz(y, 1) });
  assert.ok(y.konu.mesaj);
  eq(act(y, 'sonraki').konu.mesaj, null, 'ipucundan sonra');
  y = act(y, 'sec', { index: dogruPoz(y) });
  assert.ok(y.konu.mesaj);
  eq(act(y, 'sonraki').konu.mesaj, null, 'doğrudan sonra');
  let sb = act(ilk('b'), 'alistirma');
  sb = act(sb, 'konuAnlamadim');
  assert.ok(sb.konu.mesaj);
  eq(act(sb, 'sonraki').konu.mesaj, null, 'şablonlu soruda');
  const arada = JSON.parse(JSON.stringify(act(ilk('a'), 'ornekGoster')));
  arada.konu.evre = 'anlatim';
  assert.ok(arada.konu.mesaj);
  eq(act(arada, 'alistirma').konu.mesaj, null, 'alıştırmaya geçişte');
}

// zorluk sınırı: min+1 > max ise max'a kenetlenir (soru açılır)
for (const h of [[true, false, true, false, true], [true, true, true, true, true], [false, false, false, false, false]]) {
  const y = act(ilk('tek', { 'k:tek': hist2(h) }), 'alistirma');
  assert.ok(y.aktif, 'soru açıldı ' + h.join());
  eq(y.aktif.zorluk, 1);
  assert.ok(act(y, 'sonraki').aktif, 'sonraki de açılır');
}

// dislaAnahtar: arka arkaya aynı anahtar gelmez (yalnız iki anahtarlı şablon)
{
  let y = act(ilk('iki'), 'alistirma');
  for (let i = 0; i < 40; i++) {
    const n = act(y, 'sonraki');
    assert.notStrictEqual(n.aktif.sonAnahtar, y.aktif.sonAnahtar, 'adım ' + i);
    y = n;
  }
}

// şablonlu soru tohumu: ilk üretimde tam olarak tohumUret(konu:sablon, no)
eq(act(ilk('b'), 'alistirma').aktif.tohum, T.tohumUret('b:tam-sayi-toplama', 1));
eq(act(act(ilk('b'), 'alistirma'), 'sonraki').aktif.tohum >= 0, true);

// çoktan seçmeli tohum konu kimliğine bağlıdır
{
  let farkli = false;
  for (let i = 0; i < 40 && !farkli; i++) {
    const st = { ustalik: {}, aktif: null, sayac: i };
    const x = act(act(st, 'konuBasla', { id: 'a' }), 'alistirma').konu.soru;
    const z = act(act(st, 'konuBasla', { id: 'a2' }), 'alistirma').konu.soru;
    if (x.index !== z.index || JSON.stringify(x.siralama) !== JSON.stringify(z.siralama)) farkli = true;
  }
  assert.ok(farkli, 'farklı konu kimliği farklı tohum verir');
}

// onkosulaDon: ilk ön koşul açılır, aktif temizlenir
{
  let y = act(ilk('q'), 'alistirma');
  assert.ok(y.aktif);
  y = act(y, 'konuAnlamadim'); y = act(y, 'konuAnlamadim');
  assert.ok(y.aktif);
  y = act(y, 'konuAnlamadim');
  eq(y.konu.id, 'a'); eq(y.konu.evre, 'giris'); eq(y.aktif, null);
  eq(y.konu.mesaj.tur, 'onkosulaDon');
}

// anlamadım sayacı: şablonlu soruda aktif.anlamadim sayılır, konu.anlamadim değil
{
  let y = act(ilk('b'), 'konuAnlamadim'); // anlatımda 1
  eq(y.konu.anlamadim, 1);
  y = act(y, 'alistirma');
  eq(y.aktif.anlamadim, 0);
  y = act(y, 'konuAnlamadim');
  eq(y.konu.mesaj.tur, 'adim'); eq(y.aktif.yardimli, true); eq(y.aktif.anlamadim, 1); eq(y.konu.anlamadim, 1);
  y = act(y, 'konuAnlamadim');
  eq(y.konu.mesaj.tur, 'ozet'); eq(y.aktif.anlamadim, 2);
  y = act(y, 'sonraki');
  eq(y.aktif.anlamadim, 0, 'yeni soru kendi sayacıyla başlar');
  eq(act(y, 'konuAnlamadim').konu.mesaj.tur, 'adim');
}

console.log('topic.test.js geçti');
