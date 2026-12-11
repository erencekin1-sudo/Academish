'use strict';
const assert = require('assert');
const R = require('../engine/rational.js');
const G = require('../engine/generate.js');
const T = require('./tam-sayi-toplama.js');

assert.strictEqual(T.id, 'tam-sayi-toplama');
assert.strictEqual(T.ad, 'Tam sayılarda toplama ve çıkarma');
assert.deepStrictEqual(T.zorlukAraligi, [1, 3]);
assert.strictEqual(T.ipuclari.length, 2);
assert.ok(T.ozet && T.yanilgilar['isaret-hatasi'] && T.yanilgilar['topla-yerine-cikar']);
for (const y of Object.values(T.yanilgilar)) assert.ok(y.ad && y.hatirlatma);
assert.strictEqual(G.get('tam-sayi-toplama'), T);
assert.ok(G.list().some((t) => t.id === 'tam-sayi-toplama'));

// Bağımsız ayrıştırıcı: "-25-16" -> [-25, -16]
function ayristir(s) {
  const m = s.match(/[+-]?\d+/g);
  assert.strictEqual(m.join(''), s, 'biçim bozuk: ' + s);
  assert.ok(!/^\+/.test(s) && !/\s|\(|\)/.test(s));
  return m.map(Number);
}

const say = { 'isaret-hatasi': 0, 'topla-yerine-cikar': 0 };
let sifir = 0, isaretDegisen = 0;
for (let zorluk = 1; zorluk <= 3; zorluk++) {
  for (let seed = 1; seed <= 500; seed++) {
    const s = G.generate('tam-sayi-toplama', seed, zorluk);
    const t = ayristir(s.soruLatex);
    assert.strictEqual(s.anahtar, t.join(','));
    assert.ok(t.every((x) => x !== 0 && Math.abs(x) <= 99));
    const beklenen = t.reduce((a, b) => a + b, 0);
    assert.strictEqual(R.toString(s.cevap), String(beklenen), `cevap yanlış z${zorluk} s${seed}`);
    assert.ok(s.adimlar.length > 0 && s.adimlar.every((x) => typeof x === 'string'));
    assert.ok(s.adimlar[s.adimlar.length - 1].includes(String(beklenen)), 'son adım cevabı içermeli');
    if (beklenen === 0) sifir++;
    if (t.length === 3 && (t[0] + t[1] < 0) !== (beklenen < 0) && beklenen !== 0 && t[0] + t[1] !== 0) isaretDegisen++;

    let ayniIsaret = false;
    if (zorluk === 1) {
      assert.strictEqual(t.length, 2);
      assert.ok(t.every((x) => Math.abs(x) <= 50));
      ayniIsaret = Math.sign(t[0]) === Math.sign(t[1]);
      if (!ayniIsaret) assert.ok(t[0] > 0 && t[1] < 0 && t[0] > -t[1], 'pozitif fark olmalı');
    } else if (zorluk === 2) {
      assert.strictEqual(t.length, 2);
      assert.ok(Math.sign(t[0]) !== Math.sign(t[1]));
      assert.ok(Math.abs(t[0]) !== Math.abs(t[1]));
      assert.ok(t.every((x) => Math.abs(x) >= 10));
    } else {
      assert.strictEqual(t.length, 3);
      assert.ok(t.some((x) => x > 0) && t.some((x) => x < 0), 'karışık işaret');
    }

    assert.strictEqual(s.yanilgiAyirt(s.cevap), null);
    if (beklenen !== 0) {
      assert.strictEqual(s.yanilgiAyirt(R.make(BigInt(-beklenen), 1n)), 'isaret-hatasi');
      say['isaret-hatasi']++;
    } else {
      assert.strictEqual(s.yanilgiAyirt(R.make(0n, 1n)), null);
    }
    if (ayniIsaret) {
      const buyuk = Math.abs(t[0]) >= Math.abs(t[1]) ? t[0] : t[1];
      const aday = Math.sign(buyuk) * Math.abs(Math.abs(t[0]) - Math.abs(t[1]));
      assert.notStrictEqual(aday, beklenen);
      assert.strictEqual(s.yanilgiAyirt(R.make(BigInt(aday), 1n)), 'topla-yerine-cikar');
      say['topla-yerine-cikar']++;
    }
    assert.strictEqual(s.yanilgiAyirt(R.make(987654n, 1n)), null);
    assert.strictEqual(s.yanilgiAyirt(R.make(1n, 2n)), null);

    const s2 = G.generate('tam-sayi-toplama', seed, zorluk);
    assert.strictEqual(s2.soruLatex, s.soruLatex);
    assert.deepStrictEqual(s2.adimlar, s.adimlar);
  }
}
assert.ok(say['isaret-hatasi'] > 100 && say['topla-yerine-cikar'] > 50, JSON.stringify(say));
assert.ok(sifir > 0, 'sıfır sonuç hiç çıkmadı');
assert.ok(isaretDegisen > 0, 'ara sonucun işaret değiştirdiği soru çıkmadı');

for (const z of [0, 4, '2', 2.5, NaN, undefined]) {
  assert.throws(() => G.generate('tam-sayi-toplama', 1, z), `zorluk ${String(z)} fırlatmalı`);
  assert.throws(() => T.uret({ int: () => 1 }, z), /Geçersiz zorluk/);
}
assert.strictEqual(T.girdiOrnek, '-7', 'yer tutucu örneği tam sayı');
// Öğrencinin gördüğü metinlerde yalın "büyük olan"/"küçük olan" yok (işaretli sayılarda "daha büyük sayı" gibi okunur).
{
  const belirsiz = (m) => /(büyük|küçük) olan/i.test(String(m).replace(/mutlak değeri (büyük|küçük) olan/gi, ''));
  assert.ok(!belirsiz('a mutlak değeri büyük olanın b') && belirsiz('büyük olanın işareti'), 'denetçi kendisi');
  const metinler = [T.ozet].concat(T.ipuclari, Object.values(T.yanilgilar).map((y) => y.ad + ' ' + y.hatirlatma));
  for (const m of metinler) assert.ok(!belirsiz(m), 'belirsiz ifade: ' + m);
  for (let zorluk = 1; zorluk <= 3; zorluk++) {
    for (let seed = 1; seed <= 300; seed++) {
      const s = G.generate('tam-sayi-toplama', seed, zorluk);
      for (const m of s.adimlar.concat([s.soruLatex])) assert.ok(!belirsiz(m), 'belirsiz adım: ' + m);
    }
  }
}
console.log('tam-sayi-toplama.test.js geçti');
