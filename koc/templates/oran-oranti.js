/* Şablon: Oran ve orantı — kendini AGS_KOC_GENERATE'e kaydeder. */
(function (root) {
  'use strict';
  const node = typeof module !== 'undefined';
  const R = node ? require('../engine/rational.js') : root.AGS_KOC_RATIONAL;
  const G = node ? require('../engine/generate.js') : root.AGS_KOC_GENERATE;
  const k = (n, d) => R.make(BigInt(n), BigInt(d === undefined ? 1 : d));

  function ek(rng, z) {
    const a = rng.int(2, 12), b = rng.int(2, 15), c = rng.int(2, 24);
    if (z === 1) {
      if (a === b || (b * c) % a) return null;
      return {
        anahtar: `1 ${a} ${b} ${c}`, soruMetin: `$\\frac{${a}}{${b}}=\\frac{${c}}{x}$ orantısında $x$ kaçtır?`, cevap: k(b * c, a),
        adimlar: [`İçler dışlar çarpımı: $${a}\\cdot x=${b}\\cdot${c}=${b * c}$.`, `$x=${b * c}:${a}=${b * c / a}$`], hatalar: { 'capraz-hatasi': k(a * c, b) }
      };
    }
    if (z === 2) {
      if (a === c || (a * b) % c) return null;
      return {
        anahtar: `2 ${a} ${b} ${c}`, soruMetin: `$x$ ile $y$ ters orantılıdır. $x=${a}$ iken $y=${b}$ ise $x=${c}$ iken $y$ kaçtır?`, cevap: k(a * b, c),
        adimlar: [`Ters orantıda çarpım sabittir: $${a}\\cdot${b}=${a * b}$.`, `$${c}\\cdot y=${a * b}$ ise $y=${a * b / c}$`], hatalar: { 'ters-dogru-karisti': k(b * c, a) }
      };
    }
    const p = [rng.int(2, 7), rng.int(2, 7), rng.int(2, 7)], t = rng.int(3, 15), T = (p[0] + p[1] + p[2]) * t, b1 = Math.max(...p);
    if (new Set(p).size < 3) return null;
    return {
      anahtar: `3 ${p.join(' ')} ${T}`, soruMetin: `$${T}$ sayısı $${p.join('$, $')}$ ile doğru orantılı üç parçaya ayrılıyor. En büyük parça kaçtır?`, cevap: k(b1 * t),
      adimlar: [`Parçalar $${p.map((v) => v + 't').join('$, $')}$ olsun: $${p[0] + p[1] + p[2]}t=${T}$, yani $t=${t}$.`, `En büyük parça: $${b1}\\cdot${t}=${b1 * t}$`],
      hatalar: { 'kat-verildi': k(t), 'esit-bolundu': k(T, 3) }
    };
  }

  const template = {
    id: 'oran-oranti',
    ad: 'Oran ve orantı',
    zorlukAraligi: [1, 3],
    girdiOrnek: '24',
    ozet: 'Orantıda içler çarpımı dışlar çarpımına eşittir. Doğru orantıda bölüm, ters orantıda çarpım sabittir.',
    ipuclari: [
      'Önce ilişkiyi belirle: bölüm mü sabit (doğru), çarpım mı sabit (ters)?',
      'Paylaştırmada parçaları $mt$, $nt$, $rt$ yaz; toplamdan $t$ değerini bul, sonra istenen parçaya dön.'
    ],
    yanilgilar: {
      'capraz-hatasi': {
        ad: 'Çapraz çarpım yanlış kuruldu',
        hatirlatma: '$\\frac{a}{b}=\\frac{c}{x}$ ise $a\\cdot x=b\\cdot c$: çapraz duran sayılar çarpılır.'
      },
      'ters-dogru-karisti': {
        ad: 'Ters orantı doğru orantı gibi çözüldü',
        hatirlatma: 'Ters orantıda biri artarken diğeri azalır; $x\\cdot y$ çarpımı sabittir.'
      },
      'kat-verildi': {
        ad: 'Parça yerine orantı sabiti verildi',
        hatirlatma: 'Bulduğun $t$ bir kattır; istenen parça, payı ile $t$’nin çarpımıdır.'
      },
      'esit-bolundu': {
        ad: 'Toplam eşit parçalara bölündü',
        hatirlatma: 'Parçalar oranlara göre paylaşılır; toplam, parça sayısına değil oranların toplamına bölünür.'
      }
    },
    uret: (rng, zorluk) => G.taslaktan(rng, zorluk, ek)
  };

  G.register(template);
  if (node) module.exports = template;
})(typeof window !== 'undefined' ? window : globalThis);
