/* Şablon: Köklü sayılarda işlemler — kendini AGS_KOC_GENERATE'e kaydeder. */
(function (root) {
  'use strict';
  const node = typeof module !== 'undefined';
  const R = node ? require('../engine/rational.js') : root.AGS_KOC_RATIONAL;
  const G = node ? require('../engine/generate.js') : root.AGS_KOC_GENERATE;
  const k = (n, d) => R.make(BigInt(n), BigInt(d === undefined ? 1 : d));

  function ek(rng, z) {
    const c = rng.pick([2, 3, 5, 6, 7, 10]), a = rng.int(2, 7), b = rng.int(2, 7);
    if (z === 1) return {
      anahtar: `1 ${a} ${c}`, soruMetin: `$\\sqrt{${a * a * c}}=x\\sqrt{${c}}$ ise $x$ kaçtır?`, cevap: k(a),
      adimlar: [`$${a * a * c}=${a * a}\\cdot${c}$ ve $\\sqrt{${a * a}}=${a}$.`, `$\\sqrt{${a * a * c}}=${a}\\sqrt{${c}}$, yani $x=${a}$`], hatalar: { 'kare-cikti': k(a * a) }
    };
    if (a === b) return null;
    if (z === 2) {
      const p = rng.int(2, 5), q = rng.int(2, 5), s = rng.pick([1, -1]), cevap = p * a + s * q * b;
      return {
        anahtar: `2 ${p} ${a} ${s * q} ${b} ${c}`, soruMetin: `$${p}\\sqrt{${a * a * c}}${s < 0 ? '-' : '+'}${q}\\sqrt{${b * b * c}}=x\\sqrt{${c}}$ ise $x$ kaçtır?`, cevap: k(cevap),
        adimlar: [`$${p}\\sqrt{${a * a * c}}=${p}\\cdot${a}\\sqrt{${c}}=${p * a}\\sqrt{${c}}$.`, `$${q}\\sqrt{${b * b * c}}=${q}\\cdot${b}\\sqrt{${c}}=${q * b}\\sqrt{${c}}$.`, `Kök içleri aynı, katsayılarla işlem yapılır: $x=${cevap}$`],
        hatalar: { 'katsayi-unutuldu': k(a + s * b), 'kare-cikti': k(p * a * a + s * q * b * b) }
      };
    }
    return {
      anahtar: `3 ${a} ${b} ${c}`, soruMetin: `$\\sqrt{${a * a * c}}\\cdot\\sqrt{${b * b * c}}$ işleminin sonucu kaçtır?`, cevap: k(a * b * c),
      adimlar: [`Kökleri sadeleştirelim: $${a}\\sqrt{${c}}\\cdot${b}\\sqrt{${c}}$.`, `$\\sqrt{${c}}\\cdot\\sqrt{${c}}=${c}$ olduğundan $${a}\\cdot${b}\\cdot${c}=${a * b * c}$`],
      hatalar: { 'kok-alinmadi': k(a * a * c * b * b * c), 'katsayi-unutuldu': k(c) }
    };
  }

  const template = {
    id: 'koklu-islem',
    ad: 'Köklü sayılarda işlemler',
    zorlukAraligi: [1, 3],
    girdiOrnek: '6',
    ozet: 'Kök içindeki tam kare çarpanlar kök dışına karekökleriyle çıkar; toplamada kök içleri aynı olmalıdır.',
    ipuclari: [
      'Kök içini, bir çarpanı tam kare olacak biçimde yaz: $\\sqrt{a^2\\cdot k}=a\\sqrt{k}$.',
      'Kök içleri aynıysa katsayılar toplanır. Çarpmada kök içleri çarpılır, kök dışındaki katsayı çarpan olarak kalır.'
    ],
    yanilgilar: {
      'kare-cikti': {
        ad: 'Tam kare çarpan karekökü alınmadan dışarı çıkarıldı',
        hatirlatma: 'Kök dışına sayının kendisi değil karekökü çıkar: $\\sqrt{9\\cdot2}=3\\sqrt2$.'
      },
      'katsayi-unutuldu': {
        ad: 'Kök dışındaki katsayı çarpılmadı',
        hatirlatma: 'Kökün önündeki katsayı, kökten çıkan sayıyla çarpılır: $2\\sqrt{12}=2\\cdot2\\sqrt3$.'
      },
      'kok-alinmadi': {
        ad: 'Çarpımın karekökü alınmadı',
        hatirlatma: '$\\sqrt a\\cdot\\sqrt b=\\sqrt{a\\cdot b}$: çarpımın sonucu hâlâ kök içindedir.'
      }
    },
    uret: (rng, zorluk) => G.taslaktan(rng, zorluk, ek)
  };

  G.register(template);
  if (node) module.exports = template;
})(typeof window !== 'undefined' ? window : globalThis);
