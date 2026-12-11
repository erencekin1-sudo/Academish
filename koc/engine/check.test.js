'use strict';
const assert = require('assert');
const R = require('./rational.js');
const { checkAnswer } = require('./check.js');

const half = R.make(1n, 2n);
for (const s of ['1/2', '2/4', '0,5', '0.5', ' 0.5 ']) {
  const r = checkAnswer(s, half);
  assert.strictEqual(r.gecerli, true, s);
  assert.strictEqual(r.dogru, true, s);
}
const w = checkAnswer('1/3', half);
assert.strictEqual(w.gecerli, true);
assert.strictEqual(w.dogru, false);
assert(R.eq(w.girilen, R.make(1n, 3n)));
for (const s of ['1/0', '', 'abc', '1/2/3']) {
  assert.deepStrictEqual(checkAnswer(s, half), { gecerli: false, dogru: false, girilen: null }, s);
}
assert.strictEqual(checkAnswer('−1/2', R.make(-1n, 2n)).dogru, true);
console.log('check.test.js: tamam');
