'use strict';
const assert = require('assert');
const M = require('./math.js');

assert.deepStrictEqual(M.parts('a $x$ b'), [
  { tur: 'metin', v: 'a ' }, { tur: 'matematik', v: 'x' }, { tur: 'metin', v: ' b' },
]);
assert.deepStrictEqual(M.parts('a'), [{ tur: 'metin', v: 'a' }]);
assert.deepStrictEqual(M.parts('$x$'), [{ tur: 'matematik', v: 'x' }]);
assert.deepStrictEqual(M.parts(''), []);
assert.strictEqual(M.parts('a $x'), null);
assert.strictEqual(M.parts('$$'), null);
assert.strictEqual(M.parts('a $ $ b'), null);
assert.strictEqual(M.parts(5), null);
assert.strictEqual(M.parts(undefined), null);

const out = M.rich('<b> $\\frac{1}{2}$', M.esc);
assert(out.includes('&lt;b&gt;') && !out.includes('<b>'));
assert.doesNotThrow(() => M.rich('a $x'));
assert(!M.rich('<i> $', M.esc).includes('<i>'));
assert.strictEqual(M.rich(null), '');
assert(!M.rich('<u> $x$', 'degil-fonksiyon').includes('<u>'));

console.log('math.test.js geçti');
