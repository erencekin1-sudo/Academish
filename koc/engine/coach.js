/* Koç durum makinesi — olay + bağlamdan sonraki hamleyi seçen saf, kural tabanlı fonksiyon. DOM yok. */
(function (root) {
  'use strict';

  const MOVES = Object.freeze([
    'ipucu1', 'ipucu2', 'adim', 'yanilgiHatirlatma', 'ozet',
    'onkosulaDon', 'yeniSoru', 'zorlukArttir', 'konuTamam'
  ]);

  function sayi(n) { return typeof n === 'number' && n >= 1 ? n : null; }

  function nextMove(ctx) {
    if (!ctx || typeof ctx !== 'object' || Array.isArray(ctx)) {
      throw new Error('Koç bağlamı (ctx) bir nesne olmalı: ' + String(ctx));
    }
    const olay = ctx.olay;
    if (olay === 'yanlis') {
      const n = sayi(ctx.yanlisSayisi);
      if (n === null) throw new Error('yanlisSayisi en az 1 olmalı: ' + String(ctx.yanlisSayisi));
      if ((ctx.yanilgiTekrar || 0) >= 2) return 'yanilgiHatirlatma';
      if (n >= 4) return 'ozet';
      return n >= 3 ? 'adim' : n >= 2 ? 'ipucu2' : 'ipucu1';
    }
    if (olay === 'anlamadim') {
      const n = sayi(ctx.anlamadimSayisi);
      if (n === null) throw new Error('anlamadimSayisi en az 1 olmalı: ' + String(ctx.anlamadimSayisi));
      if (n === 1) return 'adim';
      if (n === 2) return 'ozet';
      return ctx.onkosulVar ? 'onkosulaDon' : 'ozet';
    }
    if (olay === 'dogru') {
      if (ctx.ustalik === 'usta') return 'konuTamam';
      if (ctx.sonUcDogru && ctx.zorluk < ctx.zorlukMax) return 'zorlukArttir';
      return 'yeniSoru';
    }
    throw new Error('Bilinmeyen olay: ' + String(olay));
  }

  const api = { MOVES, nextMove };
  root.AGS_KOC_COACH = api;
  if (typeof module !== 'undefined') module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
