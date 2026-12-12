'use strict';
const assert = require('assert');
const M = require('./math.js');

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

// parts
assert.deepStrictEqual(M.parts('a $x$ b'), [
  { tur: 'metin', v: 'a ' },
  { tur: 'matematik', v: 'x' },
  { tur: 'metin', v: ' b' }
]);
assert.deepStrictEqual(M.parts('a'), [{ tur: 'metin', v: 'a' }]);
assert.deepStrictEqual(M.parts(''), []);
assert.deepStrictEqual(M.parts('$x$ ve $y$'), [
  { tur: 'matematik', v: 'x' },
  { tur: 'metin', v: ' ve ' },
  { tur: 'matematik', v: 'y' }
]);
assert.deepStrictEqual(M.parts('$x$$y$'), [
  { tur: 'matematik', v: 'x' },
  { tur: 'matematik', v: 'y' }
]);
assert.strictEqual(M.parts('a $x'), null);
assert.strictEqual(M.parts('$x$ ve $y'), null);
assert.strictEqual(M.parts('$$'), null);
assert.strictEqual(M.parts('a $$ b'), null);
assert.strictEqual(M.parts('a $   $ b'), null);

// rich (KaTeX yokken ham LaTeX ve metin HTML-kaçışlı gelir)
const r = M.rich('<b> $\\frac{1}{2}$', esc);
assert.ok(r.includes('&lt;b&gt;'), 'metin kaçışlanır');
assert.ok(!r.includes('<b>'), 'ham <b> etiketi kalmaz');
assert.ok(r.includes('\\frac{1}{2}'));

const r2 = M.rich('<i> $1<2$ ve $3>1$ </i>');
assert.ok(!r2.includes('<i>') && r2.includes('&lt;i&gt;'));
assert.ok(r2.includes('1&lt;2') && r2.includes('3&gt;1'));

// Dengesiz $ exception atmaz, kaçışlanmış döner
assert.doesNotThrow(() => M.rich('<b> $x', esc));
assert.strictEqual(M.rich('<b> $x', esc), '&lt;b&gt; $x');
assert.strictEqual(M.rich('<b> $$ <c>', esc), '&lt;b&gt; $$ &lt;c&gt;');

// Özel kaçışlayıcı verilebilir veya atlanabilir
assert.strictEqual(M.rich('a & b'), 'a &amp; b');
assert.strictEqual(M.rich('a', null), 'a');

console.log('math.test.js geçti');
