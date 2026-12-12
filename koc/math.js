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

  // Düz metindeki $…$ matematik parçalarını ayırır; tek sayıda $ veya boş $$ varsa null döner.
  function parts(text) {
    const s = text == null ? '' : String(text);
    const parcalar = s.split('$');
    if (parcalar.length % 2 === 0) return null;
    const out = [];
    for (let i = 0; i < parcalar.length; i++) {
      const v = parcalar[i];
      if (i % 2 === 1) {
        if (v.trim() === '') return null;
        out.push({ tur: 'matematik', v });
      } else if (v !== '') {
        out.push({ tur: 'metin', v });
      }
    }
    return out;
  }

  // Düz metni HTML-kaçışlar, $…$ aralarını KaTeX ile çizer; geçersiz $ düzeninde tüm metni kaçışlı döner.
  function rich(text, escFn) {
    const s = text == null ? '' : String(text);
    const e = typeof escFn === 'function' ? escFn : esc;
    const list = parts(s);
    if (!list) return e(s);
    return list.map((p) => (p.tur === 'matematik' ? html(p.v) : e(p.v))).join('');
  }

  const api = { html, esc, parts, rich };
  root.AGS_KOC_MATH = api;
  if (typeof module !== 'undefined') module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
