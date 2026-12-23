/* Şablon: Özdeşlikle hesaplama — kendini AGS_KOC_GENERATE'e kaydeder. */
(function (root) {
  'use strict';
  const node = typeof module !== 'undefined';
  const R = node ? require('../engine/rational.js') : root.AGS_KOC_RATIONAL;
  const G = node ? require('../engine/generate.js') : root.AGS_KOC_GENERATE;
  const k = (n, d) => R.make(BigInt(n), BigInt(d === undefined ? 1 : d));

  function ek(rng, z) {
    const x = rng.int(-9, 12), y = rng.int(-9, 12), s = x + y, d = x - y, p = x * y, c = x * x + y * y;
    if (!x || !y || !s || d <= 0) return null;
    if (z === 1) return {
      anahtar: `1 ${s} ${d}`, soruMetin: `$x+y=${s}$ ve $x-y=${d}$ ise $x^2-y^2$ kaçtır?`, cevap: k(s * d),
      adimlar: ['$x^2-y^2=(x-y)(x+y)$.', `$${d}\\cdot(${s})=${s * d}$`], hatalar: { 'fark-kare': k(s * s - d * d) }
    };
    const t = z === 2 ? s : d, im = z === 2 ? '+' : '-', ters = z === 2 ? '-' : '+';
    return {
      anahtar: `${z} ${t} ${p}`, soruMetin: `$x${im}y=${t}$ ve $x\\cdot y=${p}$ ise $x^2+y^2$ kaçtır?`, cevap: k(c),
      adimlar: [`$(x${im}y)^2=x^2${im}2xy+y^2$ olduğundan $x^2+y^2=(x${im}y)^2${ters}2xy$.`, `$${t * t}${ters}2\\cdot(${p})=${c}$`],
      hatalar: { 'capraz-terim': k(t * t), 'isaret-hatasi': k(z === 2 ? t * t + 2 * p : t * t - 2 * p) }
    };
  }

  const template = {
    id: 'ozdeslik',
    ad: 'Özdeşlikle hesaplama',
    zorlukAraligi: [1, 3],
    girdiOrnek: '13',
    ozet: '$x^2-y^2=(x-y)(x+y)$, $x^2+y^2=(x+y)^2-2xy$ ve $x^2+y^2=(x-y)^2+2xy$.',
    ipuclari: [
      'İstenen ifadeyi, verilenlerin karesi ya da çarpımı cinsinden yaz.',
      '$(x+y)^2=x^2+2xy+y^2$: kareyi açınca ortadaki $2xy$ terimini unutma.'
    ],
    yanilgilar: {
      'fark-kare': {
        ad: 'Kareler farkı yerine sayıların kareleri çıkarıldı',
        hatirlatma: '$x^2-y^2$ için $x+y$ ile $x-y$ çarpılır; bu iki sayının kareleri çıkarılmaz.'
      },
      'capraz-terim': {
        ad: 'Ortadaki $2xy$ terimi unutuldu',
        hatirlatma: '$(x+y)^2$ ile $x^2+y^2$ aynı değildir; aralarında $2xy$ fark vardır.'
      },
      'isaret-hatasi': {
        ad: '$2xy$ teriminin işareti ters alındı',
        hatirlatma: '$(x+y)^2$’den $2xy$ çıkarılır, $(x-y)^2$’ye $2xy$ eklenir.'
      }
    },
    uret: (rng, zorluk) => G.taslaktan(rng, zorluk, ek)
  };

  G.register(template);
  if (node) module.exports = template;
})(typeof window !== 'undefined' ? window : globalThis);
