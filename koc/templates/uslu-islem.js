/* Şablon: Üslü sayılarda işlemler — kendini AGS_KOC_GENERATE'e kaydeder. */
(function (root) {
  'use strict';
  const node = typeof module !== 'undefined';
  const R = node ? require('../engine/rational.js') : root.AGS_KOC_RATIONAL;
  const G = node ? require('../engine/generate.js') : root.AGS_KOC_GENERATE;
  const k = (n, d) => R.make(BigInt(n), BigInt(d === undefined ? 1 : d));

  function ek(rng, z) {
    const t = rng.pick([2, 3, 5, 7]), m = rng.int(2, 9), n = rng.int(2, 9);
    if (z === 1) return {
      anahtar: `1 ${t} ${m} ${n}`, soruMetin: `$${t}^{${m}}\\cdot ${t}^{${n}}=${t}^{x}$ ise $x$ kaçtır?`, cevap: k(m + n),
      adimlar: ['Tabanlar aynı, çarpmada üsler toplanır.', `$x=${m}+${n}=${m + n}$`], hatalar: { 'usler-carpildi': k(m * n) }
    };
    if (z === 2) {
      const r = rng.int(2, 9);
      return {
        anahtar: `2 ${t} ${m} ${n} ${r}`, soruMetin: `$\\left(${t}^{${m}}\\right)^{${n}}:${t}^{${r}}=${t}^{x}$ ise $x$ kaçtır?`, cevap: k(m * n - r),
        adimlar: [`Üssün üssünde üsler çarpılır: $${t}^{${m * n}}$.`, `Bölmede üsler çıkarılır: $x=${m * n}-${r}=${m * n - r}$`],
        hatalar: { 'us-ussu-toplandi': k(m + n - r), 'bolmede-toplandi': k(m * n + r) }
      };
    }
    const u = rng.pick([2, 3]), i = rng.int(2, u === 2 ? 5 : 4), j = rng.int(2, u === 2 ? 5 : 4), p = rng.int(-4, 6), q = rng.int(-4, 6);
    if (i === j || !p || !q) return null;
    return {
      anahtar: `3 ${u} ${i} ${j} ${p} ${q}`, soruMetin: `$${u ** i}^{${p}}\\cdot ${u ** j}^{${q}}=${u}^{x}$ ise $x$ kaçtır?`, cevap: k(i * p + j * q),
      adimlar: [`Aynı tabanda yazalım: $${u ** i}=${u}^{${i}}$ ve $${u ** j}=${u}^{${j}}$.`, `Üsler: $${i}\\cdot(${p})=${i * p}$ ve $${j}\\cdot(${q})=${j * q}$.`, `Üsleri toplayalım: $x=${i * p + j * q}$`],
      hatalar: { 'taban-esitlenmedi': k(p + q) }
    };
  }

  const template = {
    id: 'uslu-islem',
    ad: 'Üslü sayılarda işlemler',
    zorlukAraligi: [1, 3],
    girdiOrnek: '6',
    ozet: 'Tabanlar aynıysa çarpmada üsler toplanır, bölmede çıkarılır; üssün üssünde üsler çarpılır.',
    ipuclari: [
      'Önce bütün sayıları aynı tabanda yaz.',
      'Çarpmada üsleri topla, bölmede çıkar, üssün üssünde çarp; en sonda üsleri eşitle.'
    ],
    yanilgilar: {
      'usler-carpildi': {
        ad: 'Çarpmada üsler çarpıldı',
        hatirlatma: '$a^m\\cdot a^n=a^{m+n}$: aynı tabanlı çarpmada üsler toplanır.'
      },
      'us-ussu-toplandi': {
        ad: 'Üssün üssünde üsler toplandı',
        hatirlatma: '$(a^m)^n=a^{m\\cdot n}$: üssün üssünde üsler çarpılır.'
      },
      'bolmede-toplandi': {
        ad: 'Bölmede üsler toplandı',
        hatirlatma: '$a^m:a^n=a^{m-n}$: bölmede üsler çıkarılır.'
      },
      'taban-esitlenmedi': {
        ad: 'Tabanlar eşitlenmeden üsler toplandı',
        hatirlatma: '$4^3=2^6$ gibi, önce her sayıyı aynı tabanda yaz; üsler ancak o zaman toplanır.'
      }
    },
    uret: (rng, zorluk) => G.taslaktan(rng, zorluk, ek)
  };

  G.register(template);
  if (node) module.exports = template;
})(typeof window !== 'undefined' ? window : globalThis);
