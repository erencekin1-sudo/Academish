'use strict';
require('./uslu-islem.js');
const { sina, sayilar } = require('../tools/sablon-sinama.js');

// Tam BigInt değer hesaplanır, sonra taban kaç kez bölünüyor diye sayılır
sina('uslu-islem', (m, z) => {
  const s = sayilar(m.replace(/\{x\}.*/, '')).map(BigInt);
  let pay = 1n, payda = 1n;
  const carp = (t, u) => { if (u < 0n) payda *= t ** -u; else pay *= t ** u; };
  const taban = s[s.length - 1];
  if (z === 2) { carp(s[0] ** s[1], s[2]); carp(s[3], -s[4]); } else { carp(s[0], s[1]); carp(s[2], s[3]); }
  let x = 0;
  while (pay % taban === 0n) { pay /= taban; x++; }
  while (payda % taban === 0n) { payda /= taban; x--; }
  if (pay !== payda) throw new Error('taban kuvveti değil: ' + m);
  return x;
});
