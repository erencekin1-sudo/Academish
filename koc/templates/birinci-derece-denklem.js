/* Şablon: Birinci dereceden denklem — kendini AGS_KOC_GENERATE'e kaydeder. */
(function (root) {
  'use strict';
  const node = typeof module !== 'undefined';
  const R = node ? require('../engine/rational.js') : root.AGS_KOC_RATIONAL;
  const G = node ? require('../engine/generate.js') : root.AGS_KOC_GENERATE;
  const k = (n, d) => R.make(BigInt(n), BigInt(d === undefined ? 1 : d));
  const isr = (n) => (n < 0 ? '-' : '+') + Math.abs(n); // önünde işaretiyle
  const xli = (n) => (n === 1 ? '' : n === -1 ? '-' : n) + 'x';

  function ek(rng, z) {
    const x = rng.int(-9, 9), a = rng.int(2, 9), b = rng.int(-12, 12), c = rng.int(-6, 6);
    if (!x || !b || !c || a === c || a === -c) return null;
    const sol = z === 3 ? a * (x + b) : a * x + b, son = `$x=${x}$ (denklemde yerine yazınca iki taraf eşit olur).`;
    if (z === 1) return {
      anahtar: `${a} ${b} ${sol}`, soruMetin: `$${xli(a)}${isr(b)}=${sol}$ denkleminde $x$ kaçtır?`, cevap: k(x),
      adimlar: [`Sayıyı karşıya geçirelim: $${xli(a)}=${sol}${isr(-b)}=${sol - b}$.`, `İki tarafı $${a}$ sayısına bölelim: ${son}`],
      hatalar: { 'isaret-degistirmeme': k(sol + b, a) }
    };
    const d = sol - c * x, duz = z === 3 ? a * b : b, fark = a - c;
    if (!d) return null;
    return {
      anahtar: `${z} ${a} ${b} ${c} ${d}`, cevap: k(x),
      soruMetin: `$${z === 3 ? `${a}(x${isr(b)})` : xli(a) + isr(b)}=${xli(c)}${isr(d)}$ denkleminde $x$ kaçtır?`,
      adimlar: (z === 3 ? [`Parantezi açalım: $${xli(a)}${isr(duz)}=${xli(c)}${isr(d)}$.`] : [])
        .concat(`$x$’leri sola, sayıları sağa toplayalım: $${xli(fark)}=${d - duz}$.`, `$x$’in katsayısına bölelim: ${son}`),
      hatalar: z === 3 ? { 'eksik-dagitma': k(d - b, fark), 'x-isaret': k(d - duz, a + c) }
        : { 'isaret-degistirmeme': k(d + b, fark), 'x-isaret': k(d - b, a + c) }
    };
  }

  const template = {
    id: 'birinci-derece-denklem',
    ad: 'Birinci dereceden denklem',
    zorlukAraligi: [1, 3],
    girdiOrnek: '-3',
    ozet: 'Bilinmeyenli terimler bir tarafta, sayılar diğer tarafta toplanır; karşıya geçen terimin işareti değişir.',
    ipuclari: [
      'Parantez varsa önce dağıt; sonra $x$’li terimleri bir tarafa, sayıları diğer tarafa topla.',
      'Karşıya geçen her terimin işareti değişir. En son $x$’in katsayısına böl ve bulduğun değeri denklemde dene.'
    ],
    yanilgilar: {
      'isaret-degistirmeme': {
        ad: 'Karşıya geçen sayının işareti değiştirilmedi',
        hatirlatma: 'Toplanan sayı karşıya çıkarılarak, çıkarılan sayı toplanarak geçer.'
      },
      'x-isaret': {
        ad: 'Karşıya geçen $x$’li terimin işareti değiştirilmedi',
        hatirlatma: '$x$’li terimler de sayılar gibidir: karşıya geçince işaret değiştirir.'
      },
      'eksik-dagitma': {
        ad: 'Çarpan parantezdeki ikinci terime dağıtılmadı',
        hatirlatma: 'Parantezin önündeki sayı içerideki her terimle çarpılır: $a(x+b)=ax+ab$.'
      }
    },
    uret: (rng, zorluk) => G.taslaktan(rng, zorluk, ek)
  };

  G.register(template);
  if (node) module.exports = template;
})(typeof window !== 'undefined' ? window : globalThis);
