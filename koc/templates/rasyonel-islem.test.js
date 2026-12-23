'use strict';
require('./rasyonel-islem.js');
const { sina, sayilar } = require('../tools/sablon-sinama.js');

// Ondalık hesapla karşılaştırma yerine ortak payda üzerinden tam sayı hesabı
sina('rasyonel-islem', (m, z) => {
  const [a, b, c, d, e, f] = sayilar(m);
  if (z === 1) return { n: a * c, d: b * d };
  if (z === 2) return { n: a * d, d: b * c };
  return { n: a * d * f + c * e * b, d: b * d * f };
});
