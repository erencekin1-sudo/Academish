'use strict';
require('./esitsizlik-tam-sayi.js');
const { sina } = require('../tools/sablon-sinama.js');

// Kaba kuvvet: -100..100 arasındaki tam sayıları eşitsizlikte dener
sina('esitsizlik-tam-sayi', (m) => {
  const f = new Function('x', 'return ' + m.match(/\$(.*?)\$/)[1].replace('\\le', '<=').replace(/(\d)x/, '$1*x'));
  const c = [];
  for (let x = -100; x <= 100; x++) if (f(x)) c.push(x);
  return m.includes('en büyük') ? Math.max(...c) : Math.min(...c);
});
