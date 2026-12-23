'use strict';
require('./oran-oranti.js');
const { sina, sayilar } = require('../tools/sablon-sinama.js');

// Tek tek deneme: orantıyı / sabit çarpımı / paylaşımı sağlayan tam sayıyı arar
sina('oran-oranti', (m, z) => {
  const s = sayilar(m);
  if (z === 3) {
    const [T, ...p] = s;
    for (let t = 1; t <= T; t++) if (p.reduce((q, v) => q + v * t, 0) === T) return Math.max(...p) * t;
  } else for (let x = 1; x <= 1000; x++) if (z === 1 ? s[0] / s[1] === s[2] / x || s[0] * x === s[1] * s[2] : s[0] * s[1] === s[2] * x) return x;
  throw new Error('çözüm yok: ' + m);
});
