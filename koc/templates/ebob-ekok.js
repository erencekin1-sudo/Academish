/* Şablon: EBOB ve EKOK — kendini AGS_KOC_GENERATE'e kaydeder. */
(function (root) {
  'use strict';
  const node = typeof module !== 'undefined';
  const R = node ? require('../engine/rational.js') : root.AGS_KOC_RATIONAL;
  const G = node ? require('../engine/generate.js') : root.AGS_KOC_GENERATE;
  const k = (n, d) => R.make(BigInt(n), BigInt(d === undefined ? 1 : d));
  const ebob = (a, b) => (b ? ebob(b, a % b) : a);

  function ek(rng, z) {
    const g = rng.int(2, 12), p = rng.int(2, 9), q = rng.int(2, 9);
    if (p === q || ebob(p, q) !== 1) return null;
    const a = g * p, b = g * q, ekok = g * p * q;
    const ayir = `$${a}=${g}\\cdot${p}$ ve $${b}=${g}\\cdot${q}$; $${p}$ ile $${q}$ aralarında asaldır, yani EBOB $${g}$ olur.`;
    if (z === 1) return {
      anahtar: `ebob ${a} ${b}`, soruMetin: `$${a}$ ve $${b}$ sayılarının EBOB’u kaçtır?`, cevap: k(g),
      adimlar: [ayir, `Sonuç: $${g}$`], hatalar: { 'ebob-ekok-karisti': k(ekok) }
    };
    if (z === 2) return {
      anahtar: `ekok ${a} ${b}`, soruMetin: `$${a}$ ve $${b}$ sayılarının EKOK’u kaçtır?`, cevap: k(ekok),
      adimlar: [ayir, `EKOK $=${g}\\cdot${p}\\cdot${q}$.`, `Sonuç: $${ekok}$`],
      hatalar: { 'ebob-ekok-karisti': k(g), 'carpim-alindi': k(a * b) }
    };
    return {
      anahtar: `kare ${a} ${b}`, cevap: k(p * q),
      soruMetin: `Kenarları $${a}$ cm ve $${b}$ cm olan dikdörtgen karton, hiç artmayacak şekilde eş karelere ayrılıyor. En az kaç kare elde edilir?`,
      adimlar: ['Kare sayısı en az olsun diye kare en büyük seçilir; kenarı iki uzunluğu da bölen en büyük sayı, yani EBOB’dur.', ayir, `Bir kenarda $${p}$, diğerinde $${q}$ kare vardır: $${p}\\cdot${q}$.`, `Sonuç: $${p * q}$`],
      hatalar: { 'kenar-verildi': k(g), 'ebob-ekok-karisti': k(ekok) }
    };
  }

  const template = {
    id: 'ebob-ekok',
    ad: 'EBOB ve EKOK',
    zorlukAraligi: [1, 3],
    girdiOrnek: '12',
    ozet: 'EBOB ortak asal çarpanların küçük kuvvetleriyle, EKOK bütün asal çarpanların büyük kuvvetleriyle bulunur.',
    ipuclari: [
      'İki sayıyı asal çarpanlarına ayır; ortak olanları ve olmayanları ayrı ayrı gör.',
      'EBOB: yalnız ortak asalların küçük üslüleri. EKOK: bütün asalların büyük üslüleri. Kare parçanın kenarı iki uzunluğu da bölmelidir.'
    ],
    yanilgilar: {
      'ebob-ekok-karisti': {
        ad: 'EBOB ile EKOK karıştırıldı',
        hatirlatma: 'EBOB iki sayıyı da böler, bu yüzden küçük sayıdan büyük olamaz. EKOK iki sayının da katıdır, büyük sayıdan küçük olamaz.'
      },
      'carpim-alindi': {
        ad: 'EKOK yerine çarpım alındı',
        hatirlatma: 'İki sayının çarpımı ortak kattır ama en küçüğü olmayabilir: ortak bölenleri varsa EKOK, çarpımın EBOB’a bölümüdür.'
      },
      'kenar-verildi': {
        ad: 'Parça sayısı yerine kenar uzunluğu verildi',
        hatirlatma: 'EBOB karenin kenarıdır. Parça sayısı için her kenarda kaç kare olduğunu bulup çarp.'
      }
    },
    uret: (rng, zorluk) => G.taslaktan(rng, zorluk, ek)
  };

  G.register(template);
  if (node) module.exports = template;
})(typeof window !== 'undefined' ? window : globalThis);
