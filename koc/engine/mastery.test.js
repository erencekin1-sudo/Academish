'use strict';
const assert = require('assert');
const M = require('./mastery.js');

assert.strictEqual(M.WINDOW, 10);
assert.strictEqual(M.USTA_ORAN, 0.8);
assert.strictEqual(M.ZAYIF_ORAN, 0.5);
assert.strictEqual(M.MIN_DENEME, 5);

function fill(oks) {
  let s = M.blankState();
  oks.forEach((ok) => { s = M.record(s, { ok }); });
  return s;
}

// boş durum
assert.deepStrictEqual(M.blankState(), { son: [] });
assert.strictEqual(M.ustalik(M.blankState()), 'yeni');
// 4 kayıt -> yeni
assert.strictEqual(M.ustalik(fill([true, true, true, true])), 'yeni');
// 5 doğru -> usta
assert.strictEqual(M.ustalik(fill([true, true, true, true, true])), 'usta');
// 10 kayıttan 4 doğru -> zayif, 6 doğru -> orta
assert.strictEqual(M.ustalik(fill([1, 1, 1, 1, 0, 0, 0, 0, 0, 0].map(Boolean))), 'zayif');
assert.strictEqual(M.ustalik(fill([1, 1, 1, 1, 1, 1, 0, 0, 0, 0].map(Boolean))), 'orta');
// sınırlar: tam 0.8 -> usta, tam 0.5 -> orta
assert.strictEqual(M.ustalik(fill([1, 1, 1, 1, 1, 1, 1, 1, 0, 0].map(Boolean))), 'usta');
assert.strictEqual(M.ustalik(fill([1, 1, 1, 1, 1, 0, 0, 0, 0, 0].map(Boolean))), 'orta');

// pencere
const uzun = fill(new Array(12).fill(true));
assert.strictEqual(uzun.son.length, 10);
// en eski düşer
let w = M.blankState();
for (let i = 0; i < 12; i++) w = M.record(w, { ok: true, yanilgiId: 'id' + i });
assert.strictEqual(w.son[0].yanilgiId, 'id2');
assert.strictEqual(w.son[9].yanilgiId, 'id11');

// değişmezlik
const s0 = M.record(M.blankState(), { ok: false, yanilgiId: 'x' });
const snap = JSON.stringify(s0);
const s1 = M.record(s0, { ok: true });
assert.strictEqual(JSON.stringify(s0), snap);
assert.notStrictEqual(s1, s0);
assert.notStrictEqual(s1.son, s0.son);
assert.strictEqual(s0.son.length, 1);
assert.strictEqual(s1.son.length, 2);

// coercion
const c = M.record(M.blankState(), { ok: 1 });
assert.deepStrictEqual(c.son[0], { ok: true, yanilgiId: null });
const c2 = M.record(M.blankState(), { ok: 0, yanilgiId: undefined });
assert.deepStrictEqual(c2.son[0], { ok: false, yanilgiId: null });
assert.deepStrictEqual(JSON.parse(JSON.stringify(c2)), c2);

// yanilgiSayisi
let y = M.blankState();
y = M.record(y, { ok: false, yanilgiId: 'a' });
y = M.record(y, { ok: false, yanilgiId: 'b' });
y = M.record(y, { ok: false, yanilgiId: 'a' });
y = M.record(y, { ok: true });
assert.strictEqual(M.yanilgiSayisi(y, 'a'), 2);
assert.strictEqual(M.yanilgiSayisi(y, 'b'), 1);
assert.strictEqual(M.yanilgiSayisi(y, 'zzz'), 0);
assert.strictEqual(M.yanilgiSayisi(null, 'a'), 0);

// sonUcDogru
assert.strictEqual(M.sonUcDogru(fill([false, true, true, true])), true);
assert.strictEqual(M.sonUcDogru(fill([true, true, false, true])), false);
assert.strictEqual(M.sonUcDogru(fill([true, true])), false);
assert.strictEqual(M.sonUcDogru(M.blankState()), false);

// normalize
assert.deepStrictEqual(M.normalize(null), M.blankState());
assert.deepStrictEqual(M.normalize(undefined), M.blankState());
assert.deepStrictEqual(M.normalize([]), M.blankState());
assert.deepStrictEqual(M.normalize({ son: 'x' }), M.blankState());
assert.deepStrictEqual(M.normalize({}), M.blankState());
assert.deepStrictEqual(M.normalize({ son: [null, 3, 'a', [], { ok: 1 }] }), { son: [{ ok: true, yanilgiId: null }] });
const big = { son: [] };
for (let i = 0; i < 15; i++) big.son.push({ ok: true, yanilgiId: 'k' + i });
const nb = M.normalize(big);
assert.strictEqual(nb.son.length, 10);
assert.strictEqual(nb.son[0].yanilgiId, 'k5');

// bozuk durum hiç patlamaz
assert.strictEqual(M.ustalik(null), 'yeni');
assert.strictEqual(M.sonUcDogru({ son: 5 }), false);
assert.strictEqual(M.record(null, { ok: true }).son.length, 1);

console.log('mastery.test.js tamam');
