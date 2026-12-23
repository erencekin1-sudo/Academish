/* Soru üretici — şablon kayıt defteri ve tohumlu üretim. DOM yok, Node testinden de yüklenir. */
(function (root) {
  'use strict';
  const RNG = typeof module !== 'undefined' ? require('./rng.js') : root.AGS_KOC_RNG;
  const R = typeof module !== 'undefined' ? require('./rational.js') : root.AGS_KOC_RATIONAL;

  const sablonlar = new Map();
  const EN_COK_DENEME = 20;

  function register(template) { sablonlar.set(template.id, template); }

  function list() {
    return Array.from(sablonlar.values()).map((t) => ({ id: t.id, ad: t.ad, zorlukAraligi: t.zorlukAraligi }));
  }

  function generate(templateId, seed, zorluk, dislaAnahtar) {
    const t = sablonlar.get(templateId);
    if (!t) throw new Error('Bilinmeyen şablon: ' + templateId);
    const [zMin, zMax] = t.zorlukAraligi;
    if (!Number.isInteger(zorluk) || zorluk < zMin || zorluk > zMax) {
      throw new Error('Geçersiz zorluk: ' + zorluk);
    }
    let soru = null;
    for (let i = 0; i < EN_COK_DENEME; i++) {
      const tohum = seed + i;
      soru = Object.assign({}, t.uret(RNG.create(tohum), zorluk), { sablonId: t.id, tohum, zorluk });
      if (dislaAnahtar === undefined || soru.anahtar !== dislaAnahtar) break;
    }
    return soru;
  }

  function get(templateId) { return sablonlar.get(templateId) || null; }

  // Şablon yardımcısı: ek(rng, zorluk) bir soru taslağı ({ anahtar, soruMetin, cevap, adimlar, hatalar }) döndürür.
  // hatalar: { yanilgiId: o yanılgının vereceği sonuç }. Doğruyla ya da birbiriyle çakışan taslak atılır, yenisi çekilir.
  function taslaktan(rng, zorluk, ek) {
    for (let i = 0; i < 1000; i++) {
      const t = ek(rng, zorluk);
      if (!t) continue;
      const liste = Object.keys(t.hatalar).map((id) => [id, t.hatalar[id]]);
      const gorulen = new Set([R.toString(t.cevap)]);
      if (liste.some(([, v]) => gorulen.size === gorulen.add(R.toString(v)).size)) continue;
      const yanilgiAyirt = (g) => { const h = liste.find(([, v]) => R.eq(v, g)); return h ? h[0] : null; };
      return Object.assign({}, t, { yanilgiAyirt });
    }
    throw new Error('Uygun soru bulunamadı');
  }

  const api = { register, list, get, generate, taslaktan };
  root.AGS_KOC_GENERATE = api;
  if (typeof module !== 'undefined') module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
