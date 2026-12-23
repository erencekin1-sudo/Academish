'use strict';
require('./koklu-islem.js');
const { sina, sayilar } = require('../tools/sablon-sinama.js');

// Kareleri karşılaştırır (z1, z3) ya da ondalık değerden tam sayıya döner (z2)
sina('koklu-islem', (m, z) => {
  const s = sayilar(m);
  const x = z === 1 ? Math.sqrt(s[0] / s[1])
    : z === 3 ? Math.sqrt(s[0] * s[1])
      : (s[0] * Math.sqrt(s[1]) + s[2] * Math.sqrt(s[3])) / Math.sqrt(s[4]);
  if (Math.abs(x - Math.round(x)) > 1e-9) throw new Error('tam sayı değil: ' + m);
  return Math.round(x);
});
