/* Tohumlu rastgele sayı üreteci (mulberry32) — DOM yok, Node testinden de yüklenir. */
(function (root) {
  'use strict';

  function create(seed) {
    let s = seed >>> 0;
    function next() {
      s = (s + 0x6D2B79F5) >>> 0;
      let t = s;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    }
    function int(min, max) { return min + Math.floor(next() * (max - min + 1)); }
    function pick(arr) { return arr.length ? arr[int(0, arr.length - 1)] : undefined; }
    function shuffle(arr) {
      const a = arr.slice();
      for (let i = a.length - 1; i > 0; i--) {
        const j = int(0, i);
        const t = a[i]; a[i] = a[j]; a[j] = t;
      }
      return a;
    }
    return { next, int, pick, shuffle };
  }

  const api = { create };
  root.AGS_KOC_RNG = api;
  if (typeof module !== 'undefined') module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
