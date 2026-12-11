/* Şablon: tam sayılarda toplama ve çıkarma — kendini AGS_KOC_GENERATE'e kaydeder. */
(function (root) {
  'use strict';
  const R = typeof module !== 'undefined' ? require('../engine/rational.js') : root.AGS_KOC_RATIONAL;
  const G = typeof module !== 'undefined' ? require('../engine/generate.js') : root.AGS_KOC_GENERATE;

  const big = BigInt;
  const isaretSec = (rng) => (rng.int(0, 1) === 0 ? 1 : -1);

  // Terimler işaretli tam sayı dizisi; sıfır asla yok.
  function terimleriSec(rng, zorluk) {
    for (let deneme = 0; deneme < 1000; deneme++) {
      if (zorluk === 1) {
        const tur = rng.int(0, 2); // 0: aynı işaretli, 1: pozitif fark (aynı işaretli sayılmaz)
        if (tur === 1) {
          const a = rng.int(2, 50), b = rng.int(1, 50);
          if (a <= b) continue;
          return [a, -b];
        }
        const s = isaretSec(rng);
        return [s * rng.int(1, 50), s * rng.int(1, 50)];
      }
      if (zorluk === 2) {
        const a = rng.int(10, 99), b = rng.int(10, 99);
        if (a === b) continue;
        const s = isaretSec(rng);
        return [s * a, -s * b];
      }
      const t = [0, 0, 0].map(() => isaretSec(rng) * rng.int(5, 99));
      if (t.every((x) => x > 0) || t.every((x) => x < 0)) continue;
      return t;
    }
    throw new Error('Uygun terim bulunamadı');
  }

  const yaz = (t) => t.map((x, i) => (x < 0 ? '-' : i === 0 ? '' : '+') + Math.abs(x)).join('');
  const par = (x) => (x < 0 ? '(' + x + ')' : String(x));

  // İki sayının toplamını kuralıyla açıklayan adım metni.
  function ikiliAdim(x, y) {
    const ifade = x + ' + ' + par(y) + ' = ';
    const sonuc = x + y;
    if (x === 0 || y === 0) return ifade + sonuc + ' (0 ile toplama sayıyı değiştirmez).';
    const ax = Math.abs(x), ay = Math.abs(y);
    if (x > 0 === y > 0) {
      return ifade + sonuc + ' (aynı işaretliler: mutlak değerleri topla, ortak işareti koru: ' +
        ax + ' + ' + ay + ' = ' + (ax + ay) + ').';
    }
    if (ax === ay) return ifade + '0 (zıt işaretli ve mutlak değerler eşit: ' + ax + ' - ' + ay + ' = 0).';
    const buyuk = Math.max(ax, ay), kucuk = Math.min(ax, ay);
    const hangi = (ax > ay ? x : y) > 0 ? 'pozitif' : 'negatif';
    return ifade + sonuc + ' (zıt işaretliler: büyük mutlak değerden küçüğünü çıkar, mutlak değeri büyük olanın işaretini al: ' +
      buyuk + ' - ' + kucuk + ' = ' + (buyuk - kucuk) + ', işaret ' + hangi + ').';
  }

  function uret(rng, zorluk) {
    if (!Number.isInteger(zorluk) || zorluk < 1 || zorluk > 3) throw new Error('Geçersiz zorluk: ' + zorluk);
    const t = terimleriSec(rng, zorluk);
    const toplam = t.reduce((a, b) => a + b, 0);
    const cevap = R.make(big(toplam), 1n);
    const anahtar = t.join(',');
    const soruLatex = yaz(t);

    const adimlar = [];
    let ara = t[0];
    for (let i = 1; i < t.length; i++) {
      adimlar.push((t.length > 2 ? i + '. adım: ' : '') + ikiliAdim(ara, t[i]));
      ara += t[i];
    }
    adimlar.push('Sonuç: ' + toplam);

    // topla-yerine-cikar: yalnızca aynı işaretli iki terimde (zorluk 1). Aday =
    // (büyük mutlak değer - küçük mutlak değer), işareti mutlak değeri büyük olan terimin işareti
    // (eşitse işaret yok, aday 0). Doğru cevap |a|+|b| büyüklüğünde olduğundan asla ona eşit olmaz.
    let tyc = null;
    if (zorluk === 1 && t[0] > 0 === t[1] > 0) {
      const buyuk = Math.abs(t[0]) >= Math.abs(t[1]) ? t[0] : t[1];
      tyc = R.make(big(Math.sign(buyuk) * Math.abs(Math.abs(t[0]) - Math.abs(t[1]))), 1n);
    }
    const ters = R.make(big(-toplam), 1n);
    function yanilgiAyirt(girilen) {
      if (R.eq(girilen, cevap)) return null;
      if (toplam !== 0 && R.eq(girilen, ters)) return 'isaret-hatasi';
      if (tyc && R.eq(girilen, tyc)) return 'topla-yerine-cikar';
      return null;
    }
    return { anahtar, soruLatex, cevap, adimlar, yanilgiAyirt };
  }

  const template = {
    id: 'tam-sayi-toplama',
    ad: 'Tam sayılarda toplama ve çıkarma',
    zorlukAraligi: [1, 3],
    girdiOrnek: '-7',
    ozet: 'Tam sayıları toplarken önce işaretlere bakarız: aynı işaretliler toplanır, zıt işaretlilerde büyük mutlak değerden küçüğü çıkarılır ve mutlak değeri büyük olanın işareti alınır.',
    ipuclari: [
      'Önce sayıların işaretlerine bak: aynı mı, zıt mı?',
      'Aynı işaretliyse mutlak değerleri topla ve işareti koru; zıt işaretliyse büyük mutlak değerden küçüğünü çıkar ve mutlak değeri büyük olanın işaretini yaz.'
    ],
    yanilgilar: {
      'isaret-hatasi': {
        ad: 'Sonucun işareti ters yazıldı',
        hatirlatma: 'Sayıyı doğru buldun ama işareti ters. Zıt işaretli sayılarda sonucun işareti, mutlak değeri büyük olan sayının işaretidir; sayı doğrusunda hangi yöne gittiğini kontrol et.'
      },
      'topla-yerine-cikar': {
        ad: 'Aynı işaretliler çıkarıldı',
        hatirlatma: 'Aynı işaretli sayılar toplanır: mutlak değerleri toplayıp ortak işareti koruruz. Örneğin -25 - 16 işleminde ikisi de sayı doğrusunda sola gider, yani sonuç -41 olur.'
      }
    },
    uret
  };

  G.register(template);
  if (typeof module !== 'undefined') module.exports = template;
})(typeof window !== 'undefined' ? window : globalThis);
