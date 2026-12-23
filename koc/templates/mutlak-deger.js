/* Şablon: Mutlak değer — kendini AGS_KOC_GENERATE'e kaydeder. */
(function (root) {
  'use strict';
  const node = typeof module !== 'undefined';
  const R = node ? require('../engine/rational.js') : root.AGS_KOC_RATIONAL;
  const G = node ? require('../engine/generate.js') : root.AGS_KOC_GENERATE;
  const k = (n, d) => R.make(BigInt(n), BigInt(d === undefined ? 1 : d));
  const isr = (n) => (n < 0 ? '-' : '+') + Math.abs(n); // önünde işaretiyle

  function ek(rng, z) {
    if (z === 1) {
      const a = -rng.int(1, 15), b = rng.int(1, 12), c = rng.int(1, 9), d = rng.int(10, 20);
      const cevap = -a - b + (d - c);
      return {
        anahtar: `1 ${a} ${b} ${c} ${d}`, soruMetin: `$|${a}|-|${b}|+|${c}-${d}|$ işleminin sonucu kaçtır?`, cevap: k(cevap),
        adimlar: [`$|${a}|=${-a}$, $|${b}|=${b}$ ve $|${c}-${d}|=|${c - d}|=${d - c}$.`, `$${-a}-${b}+${d - c}=${cevap}$`],
        hatalar: { 'isaret-kaldi': k(a - b + (c - d)) }
      };
    }
    if (z === 2) {
      const a = rng.int(-9, 9), c = rng.int(1, 12);
      if (!a) return null;
      return {
        anahtar: `2 ${a} ${c}`, soruMetin: `$|x${isr(-a)}|=${c}$ denklemini sağlayan $x$ değerlerinin çarpımı kaçtır?`, cevap: k((a + c) * (a - c)),
        adimlar: [`$x${isr(-a)}=${c}$ ise $x=${a + c}$.`, `$x${isr(-a)}=-${c}$ ise $x=${a - c}$.`, `Çarpım: $${(a + c) * (a - c)}$`],
        hatalar: { 'tek-cozum': k(a + c) }
      };
    }
    const a = rng.int(2, 6), b = rng.int(-15, 15), c = rng.int(1, 20);
    if (!b) return null;
    const cevap = k(-2 * b, a);
    return {
      anahtar: `3 ${a} ${b} ${c}`, soruMetin: `$|${a}x${isr(b)}|=${c}$ denklemini sağlayan $x$ değerlerinin toplamı kaçtır?`, cevap,
      adimlar: [`$${a}x${isr(b)}=${c}$ ise $x=${R.toLatex(k(c - b, a))}$.`, `$${a}x${isr(b)}=-${c}$ ise $x=${R.toLatex(k(-c - b, a))}$.`, `Toplam: $${R.toLatex(cevap)}$`],
      hatalar: { 'tek-cozum': k(c - b, a) }
    };
  }

  const template = {
    id: 'mutlak-deger',
    ad: 'Mutlak değer',
    zorlukAraligi: [1, 3],
    girdiOrnek: '7',
    ozet: 'Mutlak değer, sayının sıfıra uzaklığıdır ve negatif olamaz. $|A|=c$ ($c>0$) eşitliğinden $A=c$ ve $A=-c$ çıkar.',
    ipuclari: [
      'Mutlak değerin içini hesapla ya da iki duruma ayır: içerisi pozitif ve negatif.',
      '$|A|=c$ için iki denklem yaz: $A=c$ ve $A=-c$. Soru ikisinin toplamını ya da çarpımını isteyebilir.'
    ],
    yanilgilar: {
      'isaret-kaldi': {
        ad: 'Negatif sayı mutlak değerden negatif çıkarıldı',
        hatirlatma: '$|-5|=5$: mutlak değerin sonucu negatif olamaz.'
      },
      'tek-cozum': {
        ad: 'İki çözümden yalnız biri alındı',
        hatirlatma: '$|A|=c$ iki çözüm verir: $A=c$ ve $A=-c$. İkisini de bul.'
      }
    },
    uret: (rng, zorluk) => G.taslaktan(rng, zorluk, ek)
  };

  G.register(template);
  if (node) module.exports = template;
})(typeof window !== 'undefined' ? window : globalThis);
