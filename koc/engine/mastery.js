/* Ustalık izleme — son WINDOW denemeden ustalık düzeyi. DOM yok, Node testinden de yüklenir. */
(function (root) {
  'use strict';

  const WINDOW = 10;
  const USTA_ORAN = 0.8;
  const ZAYIF_ORAN = 0.5;
  const MIN_DENEME = 5;

  function blankState() { return { son: [] }; }

  function normalize(state) {
    if (!state || typeof state !== 'object' || Array.isArray(state) || !Array.isArray(state.son)) {
      return blankState();
    }
    const son = [];
    state.son.forEach((e) => {
      if (e && typeof e === 'object' && !Array.isArray(e)) {
        son.push({
          ok: !!e.ok,
          yanilgiId: typeof e.yanilgiId === 'string' ? e.yanilgiId : null
        });
      }
    });
    return { son: son.slice(-WINDOW) };
  }

  function record(state, sonuc) {
    const s = normalize(state);
    const r = sonuc || {};
    const entry = {
      ok: !!r.ok,
      yanilgiId: typeof r.yanilgiId === 'string' ? r.yanilgiId : null
    };
    return { son: s.son.concat([entry]).slice(-WINDOW) };
  }

  function ustalik(state) {
    const s = normalize(state);
    if (s.son.length < MIN_DENEME) return 'yeni';
    const dogru = s.son.filter((e) => e.ok).length;
    const oran = dogru / s.son.length;
    if (oran >= USTA_ORAN) return 'usta';
    if (oran < ZAYIF_ORAN) return 'zayif';
    return 'orta';
  }

  function yanilgiSayisi(state, yanilgiId) {
    return normalize(state).son.filter((e) => e.yanilgiId === yanilgiId).length;
  }

  function sonUcDogru(state) {
    const son = normalize(state).son;
    if (son.length < 3) return false;
    return son.slice(-3).every((e) => e.ok);
  }

  const api = { WINDOW, USTA_ORAN, ZAYIF_ORAN, MIN_DENEME, blankState, normalize, record, ustalik, yanilgiSayisi, sonUcDogru };
  root.AGS_KOC_MASTERY = api;
  if (typeof module !== 'undefined') module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
