'use strict';
const assert = require('assert');
const R = require('../engine/rational.js');
const G = require('../engine/generate.js');
const T = require('./tam-sayi-toplama.js');

assert.strictEqual(T.id, 'tam-sayi-toplama');
assert.ok(T.ipuclari.length >= 2);
assert.ok(T.yanilgilar['isaret-hatasi'] && T.yanilgilar['topla-yerine-cikar']);

// Bağımsız ifade ayrıştırıcı ("-25-16", "48+22-15") -> tam sayı toplamı
function bagimsizHesapla(ifade) {
  const m = ifade.match(/[+-]?\d+/g);
  assert.ok(m && m.length >= 2, 'ifade ayrıştırılamadı: ' + ifade);
  assert.strictEqual(m.join(''), ifade, 'ifade tam eşleşmeli: ' + ifade);
  return m.reduce((s, tok) => s + Number(tok), 0);
}

let gorulenYanit = { sifir: 0, isaretHatasi: 0, toplaYerineCikar: 0 };
for (let zorluk = 1; zorluk <= 3; zorluk++) {
  for (let seed = 1; seed <= 500; seed++) {
    const s = G.generate('tam-sayi-toplama', seed, zorluk);
    const beklenen = bagimsizHesapla(s.soruLatex);
    assert.strictEqual(s.cevap.d, 1n, 'payda her zaman 1');
    assert.strictEqual(Number(s.cevap.n), beklenen, `cevap yanlış z${zorluk} s${seed}: ${s.soruLatex}`);
    if (beklenen === 0) gorulenYanit.sifir++;

    assert.ok(Array.isArray(s.adimlar) && s.adimlar.length > 0);
    const sonAdim = s.adimlar[s.adimlar.length - 1];
    assert.strictEqual(sonAdim, 'Sonuç: $' + s.soruLatex + ' = ' + beklenen + '$');
    assert.ok(!s.soruLatex.startsWith('+'), 'baştaki + yazılmaz: ' + s.soruLatex);

    // Aynı tohum deterministik aynı soruyu üretir
    const tekrar = G.generate('tam-sayi-toplama', seed, zorluk);
    assert.strictEqual(tekrar.soruLatex, s.soruLatex);
    assert.ok(R.eq(tekrar.cevap, s.cevap));

    // Doğru cevap -> null
    assert.strictEqual(s.yanilgiAyirt(s.cevap), null);

    // İşaret hatası adayı
    const tersCevap = R.make(BigInt(-beklenen), 1n);
    if (beklenen !== 0) {
      assert.strictEqual(s.yanilgiAyirt(tersCevap), 'isaret-hatasi');
      gorulenYanit.isaretHatasi++;
    } else {
      assert.strictEqual(s.yanilgiAyirt(tersCevap), null);
    }

    // Aynı işaretli 2 terimde toplama yerine çıkarma adayı
    const parcalar = s.anahtar.split(',').map(Number);
    if (parcalar.length === 2 && ((parcalar[0] > 0 && parcalar[1] > 0) || (parcalar[0] < 0 && parcalar[1] < 0))) {
      const fark = Math.abs(Math.abs(parcalar[0]) - Math.abs(parcalar[1]));
      const yanlis = R.make(BigInt(parcalar[0] < 0 ? -fark : fark), 1n);
      assert.strictEqual(s.yanilgiAyirt(yanlis), 'topla-yerine-cikar');
      gorulenYanit.toplaYerineCikar++;
    }

    assert.strictEqual(s.yanilgiAyirt(R.make(987654n, 1n)), null);
  }
}

assert.ok(gorulenYanit.isaretHatasi > 1000);
assert.ok(gorulenYanit.toplaYerineCikar > 100);
assert.ok(gorulenYanit.sifir > 0, 'sıfır sonucu da üretilebilmeli');

// Geçersiz zorluk fırlatır
for (const kotu of [0, 4, '2', 2.5, null, undefined]) {
  assert.throws(() => G.generate('tam-sayi-toplama', 1, kotu), /Geçersiz zorluk/);
}

console.log('tam-sayi-toplama.test.js geçti');
