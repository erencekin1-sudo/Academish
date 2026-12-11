/* Tam sayılı (BigInt) kesir aritmetiği — DOM yok, Node testinden de yüklenir. */
(function (root) {
  'use strict';

  const abs = (x) => (x < 0n ? -x : x);
  function gcd(a, b) {
    a = abs(a); b = abs(b);
    while (b) { const t = a % b; a = b; b = t; }
    return a;
  }
  function lcm(a, b) {
    if (a === 0n || b === 0n) return 0n;
    return abs(a * b) / gcd(a, b);
  }
  function make(n, d = 1n) {
    if (d === 0n) throw new Error('Payda sıfır olamaz');
    if (d < 0n) { n = -n; d = -d; }
    const g = gcd(n, d) || 1n;
    return { n: n / g, d: d / g };
  }
  const add = (a, b) => make(a.n * b.d + b.n * a.d, a.d * b.d);
  const sub = (a, b) => make(a.n * b.d - b.n * a.d, a.d * b.d);
  const mul = (a, b) => make(a.n * b.n, a.d * b.d);
  function div(a, b) {
    if (b.n === 0n) throw new Error('Sıfıra bölme');
    return make(a.n * b.d, a.d * b.n);
  }
  const eq = (a, b) => a.n === b.n && a.d === b.d;
  function cmp(a, b) {
    const l = a.n * b.d, r = b.n * a.d;
    return l < r ? -1 : l > r ? 1 : 0;
  }
  const toString = (r) => (r.d === 1n ? String(r.n) : r.n + '/' + r.d);
  function toLatex(r) {
    if (r.d === 1n) return String(r.n);
    return (r.n < 0n ? '-' : '') + '\\frac{' + abs(r.n) + '}{' + r.d + '}';
  }
  function parse(s) {
    if (typeof s !== 'string') return null;
    s = s.trim().replace(/−/g, '-');
    let m = /^([+-]?)(\d+)\/(\d+)$/.exec(s);
    if (m) {
      const d = BigInt(m[3]);
      if (d === 0n) return null;
      return make(m[1] === '-' ? -BigInt(m[2]) : BigInt(m[2]), d);
    }
    m = /^([+-]?)(\d+)(?:[.,](\d+))?$/.exec(s);
    if (!m) return null;
    const frac = m[3] || '';
    const n = BigInt(m[2] + frac);
    return make(m[1] === '-' ? -n : n, 10n ** BigInt(frac.length));
  }

  const api = { make, add, sub, mul, div, eq, cmp, toString, toLatex, parse, gcd, lcm };
  root.AGS_KOC_RATIONAL = api;
  if (typeof module !== 'undefined') module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
