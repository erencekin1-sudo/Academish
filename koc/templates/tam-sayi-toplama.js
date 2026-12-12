/* Şablon: tam sayılarda toplama ve çıkarma — kendini AGS_KOC_GENERATE'e kaydeder. */
(function (root) {
  'use strict';
  const R = typeof module !== 'undefined' ? require('../engine/rational.js') : root.AGS_KOC_RATIONAL;
  const G = typeof module !== 'undefined' ? require('../engine/generate.js') : root.AGS_KOC_GENERATE;

  function terimleriSec(rng, zorluk) {
    if (zorluk === 1) {
      const tur = rng.int(0, 2); // 0: iki negatif, 1: iki pozitif, 2: iki pozitifin farkı (a - b)
      if (tur === 0) return [-rng.int(1, 99), -rng.int(1, 99)];
      if (tur === 1) return [rng.int(1, 99), rng.int(1, 99)];
      let a = rng.int(1, 99), b = rng.int(1, 99);
      if (a === b) b = b === 99 ? 98 : b + 1;
      return [a, -b];
    }
    if (zorluk === 2) {
      const m1 = rng.int(10, 99);
      let m2 = rng.int(10, 99);
      if (m1 === m2) m2 = m2 === 99 ? 98 : m2 + 1;
      return rng.int(0, 1) === 0 ? [-m1, m2] : [m1, -m2];
    }
    // zorluk 3: 3 terim, karışık işaretli
    for (let deneme = 0; deneme < 100; deneme++) {
      const t = [
        (rng.int(0, 1) ? 1 : -1) * rng.int(1, 99),
        (rng.int(0, 1) ? 1 : -1) * rng.int(1, 99),
        (rng.int(0, 1) ? 1 : -1) * rng.int(1, 99)
      ];
      if (t.some((x) => x > 0) && t.some((x) => x < 0)) return t;
    }
    return [48, 22, -15];
  }

  function bicimle(terimler) {
    return terimler.map((x, i) => (i === 0 ? String(x) : (x >= 0 ? '+' + x : String(x)))).join('');
  }

  function cozumAdimlari(terimler, toplam, ifade) {
    if (terimler.length === 2) {
      const [a, b] = terimler;
      if ((a > 0 && b > 0) || (a < 0 && b < 0)) {
        const isaret = a > 0 ? '+' : '-';
        const m1 = Math.abs(a), m2 = Math.abs(b);
        return [
          'İki sayı da aynı işaretli (' + (a > 0 ? 'pozitif' : 'negatif') + '); mutlak değerlerini toplarız: $' + m1 + ' + ' + m2 + ' = ' + (m1 + m2) + '$.',
          'Ortak işareti ($' + isaret + '$) yazarız.',
          'Sonuç: $' + ifade + ' = ' + toplam + '$'
        ];
      }
      const m1 = Math.abs(a), m2 = Math.abs(b);
      const buyuk = m1 >= m2 ? a : b;
      const fark = Math.abs(m1 - m2);
      return [
        'Sayılar zıt işaretli; mutlak değerlerin farkını alırız: $' + Math.max(m1, m2) + ' - ' + Math.min(m1, m2) + ' = ' + fark + '$.',
        'Mutlak değerce büyük olan terimin ($' + buyuk + '$) işaretini sonuca veririz.',
        'Sonuç: $' + ifade + ' = ' + toplam + '$'
      ];
    }
    const [a, b, c] = terimler;
    const ara = a + b;
    return [
      'Önce ilk iki terimi hesaplayalım: $' + bicimle([a, b]) + ' = ' + ara + '$.',
      'Şimdi üçüncü terimle birleştirelim: $' + bicimle([ara, c]) + ' = ' + toplam + '$.',
      'Sonuç: $' + ifade + ' = ' + toplam + '$'
    ];
  }

  function uret(rng, zorluk) {
    if (!Number.isInteger(zorluk) || zorluk < 1 || zorluk > 3) throw new Error('Geçersiz zorluk: ' + zorluk);
    const terimler = terimleriSec(rng, zorluk);
    const toplam = terimler.reduce((s, x) => s + x, 0);
    const anahtar = terimler.join(',');
    const soruLatex = bicimle(terimler);
    const cevap = R.make(BigInt(toplam), 1n);
    const adimlar = cozumAdimlari(terimler, toplam, soruLatex);

    const ters = R.make(BigInt(-toplam), 1n);
    let cikarYanlis = null;
    if (terimler.length === 2) {
      const [a, b] = terimler;
      if ((a > 0 && b > 0) || (a < 0 && b < 0)) {
        const fark = Math.abs(Math.abs(a) - Math.abs(b));
        cikarYanlis = R.make(BigInt(a < 0 ? -fark : fark), 1n);
      }
    }

    function yanilgiAyirt(girilen) {
      if (R.eq(girilen, cevap)) return null;
      if (toplam !== 0 && R.eq(girilen, ters)) return 'isaret-hatasi';
      if (cikarYanlis && R.eq(girilen, cikarYanlis)) return 'topla-yerine-cikar';
      return null;
    }

    return { anahtar, soruLatex, cevap, adimlar, yanilgiAyirt };
  }

  const template = {
    id: 'tam-sayi-toplama',
    ad: 'Tam sayılarda toplama ve çıkarma',
    zorlukAraligi: [1, 3],
    girdiOrnek: '-12',
    ozet: 'Aynı işaretli tam sayıları toplarken mutlak değerler toplanır ve ortak işaret yazılır. Zıt işaretlilerde mutlak değerlerin farkı alınır ve mutlak değerce büyük olanın işareti verilir.',
    ipuclari: [
      'Önce terimlerin aynı işaretli mi yoksa zıt işaretli mi olduğuna bak.',
      'Aynı işaretlilerde topla ve ortak işareti koru; zıt işaretlilerde farkını alıp mutlak değerce büyük olanın işaretini yaz.'
    ],
    yanilgilar: {
      'isaret-hatasi': {
        ad: 'İşaret hatası',
        hatirlatma: 'Aynı işaretli terimlerde ortak işaret korunur; zıt işaretli terimlerde ise sonuca mutlak değerce büyük olan terimin işareti yazılır.'
      },
      'topla-yerine-cikar': {
        ad: 'Aynı işaretlilerde toplamak yerine çıkarma yapıldı',
        hatirlatma: 'Örneğin $-25-16$ gibi iki eksi terim toplanırken sayılar büyür ($-41$), birbirinden çıkarılmaz.'
      }
    },
    uret
  };

  G.register(template);
  if (typeof module !== 'undefined') module.exports = template;
})(typeof window !== 'undefined' ? window : globalThis);
