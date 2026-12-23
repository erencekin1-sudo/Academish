/* Şablon: Eşitsizlikte sınır tam sayı — kendini AGS_KOC_GENERATE'e kaydeder. */
(function (root) {
  'use strict';
  const node = typeof module !== 'undefined';
  const R = node ? require('../engine/rational.js') : root.AGS_KOC_RATIONAL;
  const G = node ? require('../engine/generate.js') : root.AGS_KOC_GENERATE;
  const k = (n, d) => R.make(BigInt(n), BigInt(d === undefined ? 1 : d));
  const isr = (n) => (n < 0 ? '-' : '+') + Math.abs(n); // önünde işaretiyle
  const xli = (n) => (n === 1 ? '' : n === -1 ? '-' : n) + 'x';

  function ek(rng, z) {
    const a = rng.int(2, 9), b = rng.int(-20, 20), x0 = rng.int(-8, 10);
    if (!b) return null;
    const c = a * x0 + b + (rng.int(0, 1) ? rng.int(1, a - 1) : 0); // yarısında sınır tam sayı
    const enBuyuk = (pay, dahil) => (dahil ? Math.floor(pay / a) : Math.ceil(pay / a) - 1); // x < pay/a veya x <= pay/a
    if (z < 3) {
      const dahil = z === 2, im = dahil ? '\\le' : '<', cevap = enBuyuk(c - b, dahil), hatalar = { 'isaret-degistirmeme': k(enBuyuk(c + b, dahil)) };
      if ((c - b) % a === 0) hatalar['sinir-hatasi'] = k(enBuyuk(c - b, !dahil));
      return {
        anahtar: `${z} ${a} ${b} ${c}`, soruMetin: `$${xli(a)}${isr(b)}${im} ${c}$ eşitsizliğini sağlayan en büyük $x$ tam sayısı kaçtır?`, cevap: k(cevap),
        adimlar: [`Sayıyı karşıya geçirelim: $${xli(a)}${im} ${c - b}$.`, `Pozitif sayıya bölünce yön değişmez: $x${im} ${R.toLatex(k(c - b, a))}$.`, `Bu koşulu sağlayan en büyük tam sayı: $${cevap}$`],
        hatalar
      };
    }
    const cevap = Math.floor((b - c) / a) + 1;
    return {
      anahtar: `3 ${a} ${b} ${c}`, soruMetin: `$${xli(-a)}${isr(b)}<${c}$ eşitsizliğini sağlayan en küçük $x$ tam sayısı kaçtır?`, cevap: k(cevap),
      adimlar: [`Sayıyı karşıya geçirelim: $${xli(-a)}<${c - b}$.`, `$${-a}$ ile bölünce yön değişir: $x>${R.toLatex(k(b - c, a))}$.`, `Bu koşulu sağlayan en küçük tam sayı: $${cevap}$`],
      hatalar: Object.assign({ 'yon-cevirmeme': k(enBuyuk(b - c, false)) }, (b - c) % a === 0 ? { 'sinir-hatasi': k((b - c) / a) } : {})
    };
  }

  const template = {
    id: 'esitsizlik-tam-sayi',
    ad: 'Eşitsizlikte sınır tam sayı',
    zorlukAraligi: [1, 3],
    girdiOrnek: '5',
    ozet: 'Eşitsizlik denklem gibi çözülür; negatif sayıya bölünce yön değişir. Sınır, eşitlik varsa çözüme girer.',
    ipuclari: [
      'Önce $x$’i yalnız bırak; negatif sayıya bölersen eşitsizliğin yönünü çevir.',
      'Sınırı bulunca işarete bak: $<$ ve $>$ sınırı dışarıda bırakır, $\\le$ ve $\\ge$ içeri alır.'
    ],
    yanilgilar: {
      'sinir-hatasi': {
        ad: 'Sınır değer yanlış alındı',
        hatirlatma: '$<$ işaretinde sınır çözüme girmez, $\\le$ işaretinde girer.'
      },
      'isaret-degistirmeme': {
        ad: 'Karşıya geçen sayının işareti değiştirilmedi',
        hatirlatma: 'Eşitsizlikte de karşıya geçen sayının işareti değişir.'
      },
      'yon-cevirmeme': {
        ad: 'Negatif sayıya bölünce yön çevrilmedi',
        hatirlatma: 'İki taraf negatif sayıyla çarpılır ya da bölünürse eşitsizliğin yönü değişir.'
      }
    },
    uret: (rng, zorluk) => G.taslaktan(rng, zorluk, ek)
  };

  G.register(template);
  if (node) module.exports = template;
})(typeof window !== 'undefined' ? window : globalThis);
