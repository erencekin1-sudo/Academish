'use strict';
const assert = require('assert');
const R = require('../engine/rational.js');
const G = require('../engine/generate.js');
const T = require('./kesir-toplama.js');

assert.strictEqual(T.id, 'kesir-toplama');
assert.strictEqual(T.ipuclari.length, 2);
assert.ok(T.yanilgilar['payda-toplandi'] && T.yanilgilar['payda-esitlenmedi']);

function terimler(anahtar) {
  return anahtar.split('+').map((t) => {
    const [p, q] = t.split('/');
    return { p: Number(p), q: Number(q) };
  });
}

let say = { 'payda-toplandi': 0, 'payda-esitlenmedi': 0 };
for (let zorluk = 1; zorluk <= 3; zorluk++) {
  for (let seed = 1; seed <= 500; seed++) {
    const s = G.generate('kesir-toplama', seed, zorluk);
    const tt = terimler(s.anahtar);
    assert.strictEqual(tt.length, 2);
    const beklenen = tt[0].p / tt[0].q + tt[1].p / tt[1].q;
    assert.ok(Math.abs(Number(s.cevap.n) / Number(s.cevap.d) - beklenen) < 1e-9, `cevap yanlış z${zorluk} s${seed}`);
    assert.ok(s.adimlar.length > 0);
    assert.ok(s.adimlar[s.adimlar.length - 1].includes(R.toLatex(s.cevap)), 'son adım cevabı içermeli');
    for (const x of [s.anahtar, s.soruLatex].concat(s.adimlar)) assert.strictEqual(typeof x, 'string');
    if (zorluk === 3) assert.ok(tt.some((t) => t.p < 0), 'negatif terim');

    assert.strictEqual(s.yanilgiAyirt(s.cevap), null);
    const [x, y] = tt;
    const toplandi = R.make(BigInt(x.p + y.p), BigInt(x.q + y.q));
    const esitlenmedi = R.make(BigInt(x.p + y.p), BigInt(x.q));
    assert.ok(!R.eq(toplandi, s.cevap), 'payda-toplandi doğruyla çakışıyor');
    assert.strictEqual(s.yanilgiAyirt(toplandi), 'payda-toplandi');
    say['payda-toplandi']++;
    if (x.q !== y.q) {
      assert.ok(!R.eq(esitlenmedi, s.cevap), 'payda-esitlenmedi doğruyla çakışıyor');
      assert.strictEqual(s.yanilgiAyirt(esitlenmedi), 'payda-esitlenmedi');
      say['payda-esitlenmedi']++;
    } else {
      assert.strictEqual(zorluk, 1);
      assert.strictEqual(s.yanilgiAyirt(esitlenmedi), null);
    }
    assert.strictEqual(s.yanilgiAyirt(R.make(987654n, 1n)), null);
  }
}
assert.ok(say['payda-esitlenmedi'] > 500);
console.log('kesir-toplama.test.js geçti');
