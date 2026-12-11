'use strict';
const assert = require('assert');
const Rng = require('./rng.js');

const a = Rng.create(42), b = Rng.create(42), c = Rng.create(43);
const sa = [], sb = [], sc = [];
for (let i = 0; i < 20; i++) { sa.push(a.int(1, 100)); sb.push(b.int(1, 100)); sc.push(c.int(1, 100)); }
assert.deepStrictEqual(sa, sb);
assert(sa.some((v, i) => v !== sc[i]));

const r = Rng.create(7);
assert.strictEqual(r.int(3, 3), 3);
const seen = new Set();
for (let i = 0; i < 10000; i++) {
  const v = r.int(1, 6);
  assert(Number.isInteger(v) && v >= 1 && v <= 6);
  seen.add(v);
}
assert.strictEqual(seen.size, 6);
for (let i = 0; i < 1000; i++) { const x = r.next(); assert(x >= 0 && x < 1); }

const input = [1, 2, 3, 4];
const sh = r.shuffle(input);
assert.deepStrictEqual(input, [1, 2, 3, 4]);
assert.notStrictEqual(sh, input);
assert.deepStrictEqual(sh.slice().sort(), [1, 2, 3, 4]);

assert.strictEqual(r.pick([]), undefined);
assert([5, 6, 7].includes(r.pick([5, 6, 7])));
console.log('rng.test.js tamam');
