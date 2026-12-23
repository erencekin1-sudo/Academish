'use strict';
require('./mutlak-deger.js');
const { sina, sayilar } = require('../tools/sablon-sinama.js');

// z1: Math.abs; z2: tam sayı taraması; z3: paydası a olan kesirlerde (x = p/a) tarama
sina('mutlak-deger', (m, z) => {
  const ifade = m.match(/\$(.*?)\$/)[1].replace(/(\d)x/, '$1*x').replace(/\|(.*?)\|/g, 'Math.abs($1)');
  if (z === 1) return new Function('return ' + ifade)();
  const [sol, sag] = ifade.split('=');
  const f = new Function('x', 'return ' + sol), a = z === 3 ? sayilar(m)[0] : 1, pay = [];
  for (let p = -200; p <= 200; p++) if (Math.abs(f(p / a) - Number(sag)) < 1e-9) pay.push(p);
  if (pay.length !== 2) throw new Error('iki çözüm bekleniyor: ' + m);
  return z === 2 ? pay[0] * pay[1] : { n: pay[0] + pay[1], d: a };
});
