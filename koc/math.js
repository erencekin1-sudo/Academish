/* Matematik gösterimi — KaTeX varsa onu, yoksa HTML-kaçışlı ham metni kullanır. */
(function (root) {
  'use strict';

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function html(latex) {
    const src = typeof latex === 'string' ? latex : '';
    if (root.katex && typeof root.katex.renderToString === 'function') {
      try {
        return root.katex.renderToString(src, { throwOnError: false });
      } catch (e) { /* ham metne düş */ }
    }
    return esc(src);
  }

  const api = { html, esc };
  root.AGS_KOC_MATH = api;
  if (typeof module !== 'undefined') module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
