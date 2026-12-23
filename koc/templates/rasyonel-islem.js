/* Şablon: Rasyonel sayılarda işlemler — kendini AGS_KOC_GENERATE'e kaydeder. */
(function (root) {
  'use strict';
  const node = typeof module !== 'undefined';
  const R = node ? require('../engine/rational.js') : root.AGS_KOC_RATIONAL;
  const G = node ? require('../engine/generate.js') : root.AGS_KOC_GENERATE;
  const k = (n, d) => R.make(BigInt(n), BigInt(d === undefined ? 1 : d));

  function ek(rng, z) {
    const s = Array.from({ length: 6 }, () => rng.int(1, 9));
    const [a, b, c, d, e, f] = s;
    if (a === b || c === d || e === f || b === 1 || d === 1 || f === 1) return null;
    const x = k(a, b), y = k(c, d), w = k(e, f), kes = (p, q) => `\\frac{${p}}{${q}}`;
    if (z < 3) {
      const cevap = z === 1 ? R.mul(x, y) : R.div(x, y), ters = z === 1 ? R.div(x, y) : R.mul(x, y);
      const im = z === 1 ? '\\cdot' : ':';
      return {
        anahtar: s.slice(0, 4).join(' ') + im, soruMetin: `$${kes(a, b)}${im}${kes(c, d)}$ işleminin sonucu kaçtır?`, cevap,
        adimlar: (z === 1 ? [`Paylar ve paydalar kendi arasında çarpılır: $${kes(a * c, b * d)}$.`]
          : [`İkinci kesir ters çevrilip çarpılır: $${kes(a, b)}\\cdot${kes(d, c)}$.`, `Çarpım: $${kes(a * d, b * c)}$.`])
          .concat(`Sonuç (sade hâli): $${R.toLatex(cevap)}$`),
        hatalar: { [z === 1 ? 'capraz-carpildi' : 'ters-cevirmeme']: ters }
      };
    }
    const carpim = R.mul(y, w), cevap = R.add(x, carpim);
    return {
      anahtar: s.join(' '), soruMetin: `$${kes(a, b)}+${kes(c, d)}\\cdot${kes(e, f)}$ işleminin sonucu kaçtır?`, cevap,
      adimlar: [`Önce çarpma: $${kes(c, d)}\\cdot${kes(e, f)}=${R.toLatex(carpim)}$.`, `Sonra toplama: $${kes(a, b)}+${R.toLatex(carpim)}$.`, `Sonuç (sade hâli): $${R.toLatex(cevap)}$`],
      hatalar: { 'islem-sirasi': R.mul(R.add(x, y), w) }
    };
  }

  const template = {
    id: 'rasyonel-islem',
    ad: 'Rasyonel sayılarda işlemler',
    zorlukAraligi: [1, 3],
    girdiOrnek: '3/4',
    ozet: 'Çarpmada paylar ve paydalar kendi arasında çarpılır; bölmede ikinci kesir ters çevrilip çarpılır. Çarpma ve bölme, toplamadan önce yapılır.',
    ipuclari: [
      'İşlemleri sırala: önce çarpma ve bölme, sonra toplama.',
      'Bölmede yalnız ikinci kesri (böleni) ters çevir, sonra pay ile payı, payda ile paydayı çarp.'
    ],
    yanilgilar: {
      'capraz-carpildi': {
        ad: 'Çarpmada içler dışlar çarpımı yapıldı',
        hatirlatma: 'İçler dışlar çarpımı iki kesrin eşitliğinde kullanılır. Kesir çarpmada pay ile pay, payda ile payda çarpılır.'
      },
      'ters-cevirmeme': {
        ad: 'Bölmede ikinci kesir ters çevrilmedi',
        hatirlatma: 'Kesre bölmek, tersiyle çarpmaktır: ikinci kesrin payı ile paydası yer değiştirir.'
      },
      'islem-sirasi': {
        ad: 'Toplama çarpmadan önce yapıldı',
        hatirlatma: 'Parantez yoksa önce çarpma yapılır, sonuç sonra toplanır.'
      }
    },
    uret: (rng, zorluk) => G.taslaktan(rng, zorluk, ek)
  };

  G.register(template);
  if (node) module.exports = template;
})(typeof window !== 'undefined' ? window : globalThis);
