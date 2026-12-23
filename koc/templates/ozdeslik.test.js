'use strict';
require('./ozdeslik.js');
const { sina } = require('../tools/sablon-sinama.js');

// Koşulu sağlayan x, y tam sayılarını arar ve istenen ifadeyi doğrudan hesaplar
sina('ozdeslik', (m, z) => {
  const [a, b] = [...m.matchAll(/=(-?\d+)\$/g)].map((x) => Number(x[1]));
  for (let x = -40; x <= 40; x++) for (let y = -40; y <= 40; y++) {
    if (z === 1 ? x + y === a && x - y === b : (z === 2 ? x + y : x - y) === a && x * y === b) return z === 1 ? x * x - y * y : x * x + y * y;
  }
  throw new Error('çözüm yok: ' + m);
});
