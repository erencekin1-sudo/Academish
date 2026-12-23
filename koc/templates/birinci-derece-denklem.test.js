'use strict';
require('./birinci-derece-denklem.js');
const { sina } = require('../tools/sablon-sinama.js');

// Yerine koyma: denklemi JS ifadesine çevirip -50..50 arasındaki tek kökü arar
sina('birinci-derece-denklem', (m) => {
  const [sol, sag] = m.match(/\$(.*?)\$/)[1].split('=').map((t) => new Function('x', 'return ' + t.replace(/(\d)(x|\()/g, '$1*$2')));
  const kok = [];
  for (let x = -50; x <= 50; x++) if (sol(x) === sag(x)) kok.push(x);
  if (kok.length !== 1) throw new Error('tek kök bekleniyor: ' + m);
  return kok[0];
});
