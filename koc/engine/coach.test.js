'use strict';
const assert = require('assert');
const C = require('./coach.js');

function ctx(over) {
  return Object.assign({
    olay: 'dogru', yanlisSayisi: 0, anlamadimSayisi: 0, ustalik: 'orta',
    yanilgiTekrar: 0, onkosulVar: false, sonUcDogru: false, zorluk: 1, zorlukMax: 3
  }, over);
}
function move(over) {
  const m = C.nextMove(ctx(over));
  assert.ok(C.MOVES.indexOf(m) !== -1, 'bilinmeyen hamle: ' + m);
  return m;
}

assert.deepStrictEqual(C.MOVES.slice().sort(), [
  'adim', 'ipucu1', 'ipucu2', 'konuTamam', 'onkosulaDon', 'ozet',
  'yanilgiHatirlatma', 'yeniSoru', 'zorlukArttir'
]);
assert.ok(Object.isFrozen(C.MOVES));

// yanlis
[[1, 'ipucu1'], [2, 'ipucu2'], [3, 'adim'], [4, 'ozet'], [7, 'ozet']].forEach((p) => {
  assert.strictEqual(move({ olay: 'yanlis', yanlisSayisi: p[0] }), p[1]);
});
assert.strictEqual(move({ olay: 'yanlis', yanlisSayisi: 3, yanilgiTekrar: 1 }), 'adim');
assert.strictEqual(move({ olay: 'yanlis', yanlisSayisi: 3, yanilgiTekrar: 2 }), 'yanilgiHatirlatma');
assert.strictEqual(move({ olay: 'yanlis', yanlisSayisi: 1, yanilgiTekrar: 2 }), 'yanilgiHatirlatma');
assert.strictEqual(move({ olay: 'yanlis', yanlisSayisi: 5, yanilgiTekrar: 9 }), 'yanilgiHatirlatma');
assert.strictEqual(move({ olay: 'yanlis', yanlisSayisi: 1, yanilgiTekrar: undefined }), 'ipucu1');

// anlamadim
assert.strictEqual(move({ olay: 'anlamadim', anlamadimSayisi: 1 }), 'adim');
assert.strictEqual(move({ olay: 'anlamadim', anlamadimSayisi: 2, onkosulVar: true }), 'ozet');
assert.strictEqual(move({ olay: 'anlamadim', anlamadimSayisi: 3, onkosulVar: true }), 'onkosulaDon');
assert.strictEqual(move({ olay: 'anlamadim', anlamadimSayisi: 3, onkosulVar: false }), 'ozet');
assert.strictEqual(move({ olay: 'anlamadim', anlamadimSayisi: 5, onkosulVar: true }), 'onkosulaDon');
assert.strictEqual(move({ olay: 'anlamadim', anlamadimSayisi: 5, onkosulVar: false }), 'ozet');

// dogru
assert.strictEqual(move({ olay: 'dogru', ustalik: 'usta' }), 'konuTamam');
assert.strictEqual(move({ olay: 'dogru', ustalik: 'usta', sonUcDogru: true }), 'konuTamam');
assert.strictEqual(move({ olay: 'dogru', sonUcDogru: true, zorluk: 1, zorlukMax: 3 }), 'zorlukArttir');
assert.strictEqual(move({ olay: 'dogru', sonUcDogru: true, zorluk: 3, zorlukMax: 3 }), 'yeniSoru');
assert.strictEqual(move({ olay: 'dogru', sonUcDogru: false, zorluk: 1, zorlukMax: 3 }), 'yeniSoru');
assert.strictEqual(move({ olay: 'dogru', ustalik: 'yeni' }), 'yeniSoru');

// girdi değişmez
const c = ctx({ olay: 'yanlis', yanlisSayisi: 2, yanilgiTekrar: 2 });
const snap = JSON.stringify(c);
C.nextMove(c);
assert.strictEqual(JSON.stringify(c), snap);
assert.ok(!Object.isFrozen(c));
C.nextMove(Object.freeze(ctx({ olay: 'dogru' })));

// hatalar
assert.throws(() => C.nextMove(ctx({ olay: 'selam' })), /selam/);
assert.throws(() => C.nextMove(ctx({ olay: undefined })), Error);
[undefined, null, 5, 'x'].forEach((v) => assert.throws(() => C.nextMove(v), Error));
[0, -1, NaN, '2', undefined].forEach((v) => {
  assert.throws(() => C.nextMove(ctx({ olay: 'yanlis', yanlisSayisi: v })), Error);
  assert.throws(() => C.nextMove(ctx({ olay: 'anlamadim', anlamadimSayisi: v })), Error);
});

console.log('coach.test.js tamam');
