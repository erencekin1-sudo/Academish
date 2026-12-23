'use strict';
require('./ebob-ekok.js');
const { sina, sayilar } = require('../tools/sablon-sinama.js');

// Kaba kuvvet: ortak bölen/katı tek tek dener; kare sorusunda kenarı büyükten küçüğe dener
sina('ebob-ekok', (m, z) => {
  const [a, b] = sayilar(m);
  if (z === 2) { let n = a; while (n % b) n += a; return n; }
  let g = Math.min(a, b); while (a % g || b % g) g--;
  return z === 1 ? g : (a * b) / (g * g);
});
