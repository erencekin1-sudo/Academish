/* Şablon: kesir toplama — kendini AGS_KOC_GENERATE'e kaydeder. */
(function (root) {
  'use strict';
  const R = typeof module !== 'undefined' ? require('../engine/rational.js') : root.AGS_KOC_RATIONAL;
  const G = typeof module !== 'undefined' ? require('../engine/generate.js') : root.AGS_KOC_GENERATE;

  const gcd = (a, b) => Number(R.gcd(BigInt(a), BigInt(b)));
  const big = BigInt;

  // Terimler: { p, q } ham (sadeleşmemiş) pay/payda; p negatif olabilir.
  function terimleriSec(rng, zorluk) {
    for (let deneme = 0; deneme < 1000; deneme++) {
      let a, b, c, d;
      if (zorluk === 1) {
        b = d = rng.int(3, 12);
        a = rng.int(1, b - 1); c = rng.int(1, b - 1);
      } else if (zorluk === 2) {
        b = rng.int(2, 12); d = rng.int(2, 12);
        if (b === d || gcd(b, d) !== 1) continue;
        a = rng.int(1, b - 1); c = rng.int(1, d - 1);
      } else {
        b = rng.int(2, 20); d = rng.int(2, 20);
        if (b === d) continue;
        a = rng.int(1, b - 1); c = rng.int(1, d - 1);
        const ik = rng.int(0, 2); // 0: ilk negatif, 1: ikinci negatif, 2: ikisi de
        if (ik !== 1) a = -a;
        if (ik !== 0) c = -c;
      }
      const cevap = R.add(R.make(big(a), big(b)), R.make(big(c), big(d)));
      const toplandi = R.make(big(a + c), big(b + d));
      const esitlenmedi = R.make(big(a + c), big(b));
      if (R.eq(toplandi, cevap)) continue;
      if (b !== d && (R.eq(esitlenmedi, cevap) || R.eq(esitlenmedi, toplandi))) continue;
      if (zorluk === 3 && cevap.n === 0n) continue;
      return { a, b, c, d };
    }
    throw new Error('Uygun terim bulunamadı');
  }

  const frac = (p, q) => '\\frac{' + Math.abs(p) + '}{' + q + '}';

  function uret(rng, zorluk) {
    if (!Number.isInteger(zorluk) || zorluk < 1 || zorluk > 3) throw new Error('Geçersiz zorluk: ' + zorluk);
    const { a, b, c, d } = terimleriSec(rng, zorluk);
    const x = R.make(big(a), big(b)), y = R.make(big(c), big(d));
    const cevap = R.add(x, y);
    const anahtar = a + '/' + b + '+' + c + '/' + d;
    const soruLatex = (a < 0 ? '-' : '') + frac(a, b) + (c < 0 ? '-' : '+') + frac(c, d);

    const adimlar = [];
    let son;
    if (b === d) {
      adimlar.push('Paydalar aynı (' + b + '), bu yüzden paydayı değiştirmeden payları toplarız.');
      adimlar.push('Paylar: ' + a + ' + (' + c + ') = ' + (a + c) + '.');
      son = '\\frac{' + (a + c) + '}{' + b + '}';
    } else {
      const ok = Number(R.lcm(big(b), big(d)));
      const a2 = a * (ok / b), c2 = c * (ok / d);
      adimlar.push('Paydalar farklı (' + b + ' ve ' + d + '), önce ortak payda bulalım: OKEK(' + b + ', ' + d + ') = ' + ok + '.');
      adimlar.push('Kesirleri genişletelim: ' + (a < 0 ? '-' : '') + frac(a2, ok) + ' ve ' + (c < 0 ? '-' : '') + frac(c2, ok) + '.');
      adimlar.push('Paydayı değiştirmeden payları toplarız: ' + a2 + ' + (' + c2 + ') = ' + (a2 + c2) + '.');
      son = '\\frac{' + (a2 + c2) + '}{' + ok + '}';
    }
    adimlar.push('Sonuç (sadeleşmiş hâli): ' + son + ' = ' + R.toLatex(cevap));

    const toplandi = R.make(big(a + c), big(b + d));
    const esitlenmedi = R.make(big(a + c), big(b));
    function yanilgiAyirt(girilen) {
      if (R.eq(girilen, cevap)) return null;
      if (R.eq(girilen, toplandi)) return 'payda-toplandi';
      if (b !== d && R.eq(girilen, esitlenmedi)) return 'payda-esitlenmedi';
      return null;
    }
    return { anahtar, soruLatex, cevap, adimlar, yanilgiAyirt };
  }

  const template = {
    id: 'kesir-toplama',
    ad: 'Kesir toplama',
    zorlukAraligi: [1, 3],
    girdiOrnek: '3/4',
    ozet: 'İki kesri toplarken önce paydaları aynı yapar, sonra payları toplarız.',
    ipuclari: [
      'Paydalar farklıysa önce iki paydanın ortak katını (OKEK) bul.',
      'Kesirleri ortak paydaya genişlet; sonra paydaya dokunmadan sadece payları topla.'
    ],
    yanilgilar: {
      'payda-toplandi': {
        ad: 'Paydalar da toplandı',
        hatirlatma: 'Paydalar toplanmaz. Pay ve payda "kaç parça" ve "bütün kaç parçaya bölünmüş" demektir; parçaların boyu değişmez, sadece sayıları toplanır.'
      },
      'payda-esitlenmedi': {
        ad: 'Paydalar eşitlenmeden payları topladın',
        hatirlatma: 'Farklı paydalı kesirlerin parçaları farklı büyüklüktedir. Önce ortak paydaya getir, sonra payları topla.'
      }
    },
    uret
  };

  G.register(template);
  if (typeof module !== 'undefined') module.exports = template;
})(typeof window !== 'undefined' ? window : globalThis);
