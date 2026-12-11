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

  // Düz metinde matematik $…$ içinde yazılır; içerikte düz (kaçışsız) bir dolar işareti yazılamaz.
  function parts(text) {
    if (typeof text !== 'string') return null;
    const seg = text.split('$');
    if (seg.length % 2 === 0) return null;
    const out = [];
    for (let i = 0; i < seg.length; i++) {
      if (i % 2 === 1) {
        if (seg[i].trim() === '') return null;
        out.push({ tur: 'matematik', v: seg[i] });
      } else if (seg[i] !== '') {
        out.push({ tur: 'metin', v: seg[i] });
      }
    }
    return out;
  }

  function rich(text, escFn) {
    if (typeof text !== 'string') return '';
    const e = typeof escFn === 'function' ? escFn : api.esc;
    try {
      const p = parts(text);
      if (!p) return e(text);
      return p.map(function (x) { return x.tur === 'matematik' ? html(x.v) : e(x.v); }).join('');
    } catch (err) {
      return esc(text);
    }
  }

  const api = { html, esc, parts, rich };
  root.AGS_KOC_MATH = api;
  if (typeof module !== 'undefined') module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
