'use strict';
const assert = require('assert');
const G = require('./generate.js');
require('../templates/kesir-toplama.js');

const a = G.generate('kesir-toplama', 42, 2);
const b = G.generate('kesir-toplama', 42, 2);
assert.strictEqual(a.anahtar, b.anahtar);
assert.strictEqual(a.soruLatex, b.soruLatex);
assert.strictEqual(a.sablonId, 'kesir-toplama');
assert.strictEqual(a.tohum, 42);
assert.strictEqual(a.zorluk, 2);

// dışlama: önceki sorunun anahtarı tekrar çıkmaz
for (let s = 1; s <= 200; s++) {
  const onceki = G.generate('kesir-toplama', s, 1);
  const yeni = G.generate('kesir-toplama', s, 1, onceki.anahtar);
  assert.notStrictEqual(yeni.anahtar, onceki.anahtar, 'tohum ' + s);
}

assert.throws(() => G.generate('yok-boyle-sablon', 1, 1), Error);
assert.ok(G.list().some((t) => t.id === 'kesir-toplama'));
const t = G.list().find((x) => x.id === 'kesir-toplama');
assert.deepStrictEqual(t.zorlukAraligi, [1, 3]);

for (const kotu of ['2', 2.5, NaN, 0, 4, undefined]) {
  assert.throws(() => G.generate('kesir-toplama', 1, kotu), Error, 'zorluk ' + String(kotu));
}
for (const iyi of [1, 2, 3]) assert.doesNotThrow(() => G.generate('kesir-toplama', 1, iyi));

const sb = G.get('kesir-toplama');
assert.ok(sb && typeof sb.ozet === 'string' && sb.ipuclari.length === 2 && sb.yanilgilar['payda-toplandi']);
assert.strictEqual(G.get('yok-boyle-sablon'), null);

console.log('generate.test.js geçti');
