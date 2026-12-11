/* Soru üretici — şablon kayıt defteri ve tohumlu üretim. DOM yok, Node testinden de yüklenir. */
(function (root) {
  'use strict';
  const RNG = typeof module !== 'undefined' ? require('./rng.js') : root.AGS_KOC_RNG;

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

  const api = { register, list, get, generate };
  root.AGS_KOC_GENERATE = api;
  if (typeof module !== 'undefined') module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
