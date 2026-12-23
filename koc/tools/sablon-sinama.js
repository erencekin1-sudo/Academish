'use strict';
/* Şablon testlerinin ortak denetimi: 3 zorluk × 300 tohum. bagimsiz(metin, zorluk) yalnız ekrandaki soru metnini okur ve
 * cevabı şablondan farklı bir yolla (kaba kuvvet / yerine koyma) hesaplar; { n, d } ya da tam sayı döndürür. */
const assert = require('assert');
const G = require('../engine/generate.js');
const R = require('../engine/rational.js');
const MATH = require('../math.js');
const katex = require('../vendor/katex/katex.min.js');

const kesir = (v) => (typeof v === 'number' ? (assert(Number.isInteger(v), 'tam sayı bekleniyor: ' + v), R.make(BigInt(v))) : R.make(BigInt(v.n), BigInt(v.d)));
const sayilar = (m) => (m.match(/-?\d+/g) || []).map(Number);

function sina(id, bagimsiz) {
  const T = G.get(id);
  assert.strictEqual(T.ipuclari.length, 2);
  const gorulen = new Set();
  for (let z = 1; z <= 3; z++) for (let tohum = 1; tohum <= 300; tohum++) {
    const s = G.generate(id, tohum, z), yer = `${id} z${z} t${tohum}: ${s.soruMetin}`;
    assert(R.eq(s.cevap, kesir(bagimsiz(s.soruMetin, z))), 'cevap yanlış — ' + yer + ' => ' + R.toString(s.cevap));
    assert.deepStrictEqual(R.parse(R.toString(s.cevap)), s.cevap, 'cevap yazılabilir olmalı');
    assert(s.adimlar[s.adimlar.length - 1].includes(R.toLatex(s.cevap)), 'son adım cevabı içermeli — ' + yer);
    [s.soruMetin, ...s.adimlar].forEach((m) => {
      const p = MATH.parts(m);
      assert(p && !/undefined|NaN|\+-|--/.test(m), 'bozuk metin — ' + m);
      p.filter((x) => x.tur === 'matematik').forEach((x) => katex.renderToString(x.v, { throwOnError: true }));
    });
    assert.strictEqual(s.yanilgiAyirt(s.cevap), null);
    assert.strictEqual(s.yanilgiAyirt(R.make(987654321n)), null);
    const degerler = Object.entries(s.hatalar);
    assert(degerler.length, 'yanılgı yok — ' + yer);
    assert.strictEqual(new Set(degerler.map(([, v]) => R.toString(v))).size, degerler.length, 'yanılgılar çakışıyor — ' + yer);
    degerler.forEach(([y, v]) => {
      assert(T.yanilgilar[y], 'tanımsız yanılgı ' + y);
      assert(!R.eq(v, s.cevap), 'yanılgı doğruyla çakışıyor — ' + yer);
      assert.strictEqual(s.yanilgiAyirt(v), y);
      gorulen.add(y);
    });
  }
  assert.deepStrictEqual([...gorulen].sort(), Object.keys(T.yanilgilar).sort(), 'her yanılgı en az bir soruda görülmeli');
  console.log(id + '.test.js geçti');
}

module.exports = { sina, sayilar };
