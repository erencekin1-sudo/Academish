/* Cevap denetimi — girdiyi kesire çevirir, beklenenle karşılaştırır. */
(function (root) {
  'use strict';
  const R = typeof module !== 'undefined' ? require('./rational.js') : root.AGS_KOC_RATIONAL;

  function checkAnswer(input, expected) {
    const girilen = R.parse(input);
    if (!girilen) return { gecerli: false, dogru: false, girilen: null };
    return { gecerli: true, dogru: R.eq(girilen, expected), girilen };
  }

  const api = { checkAnswer };
  root.AGS_KOC_CHECK = api;
  if (typeof module !== 'undefined') module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
