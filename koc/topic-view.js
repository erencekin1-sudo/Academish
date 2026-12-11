/* Matematik Koçu konu ekranı — HTML dizgesi üretimi. DOM yok, Node testinden de yüklenir. */
(function (root) {
  'use strict';
  const node = typeof module !== 'undefined';
  const M = node ? require('./engine/mastery.js') : root.AGS_KOC_MASTERY;
  const MATH = node ? require('./math.js') : root.AGS_KOC_MATH;
  const TOPIC = node ? require('./topic.js') : root.AGS_KOC_TOPIC;

  const USTALIK_AD = { yeni: 'yeni', zayif: 'zayıf', orta: 'orta', usta: 'usta' };
  const HARFLER = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'];

  const duz = (x) => x !== null && typeof x === 'object' && !Array.isArray(x);
  const dizi = (x) => (Array.isArray(x) ? x : []);

  function metin(t, esc) { return MATH.rich(typeof t === 'string' ? t : '', esc); }
  function satirlar(t, esc) {
    return String(typeof t === 'string' ? t : '').split('\n').map((l) => '<p>' + metin(l, esc) + '</p>').join('');
  }
  function btn(eylem, etiket, ek, ghost) {
    return '<button' + (ghost ? ' class="ghost"' : '') + ' data-koc="' + eylem + '"' + (ek || '') + '>' + etiket + '</button>';
  }
  const kutu = (m, esc) => (duz(m) && typeof m.metin === 'string'
    ? '<div class="koc-mesaj" role="status">' + satirlar(m.metin, esc) + '</div>' : '');

  function liste(koc, konular, esc) {
    const ust = duz(koc) && duz(koc.ustalik) ? koc.ustalik : {};
    return '<section class="koc"><h3>Konular</h3>' + konular.map((k) => {
      const durum = USTALIK_AD[M.ustalik(ust['k:' + k.id])];
      const eksik = TOPIC.onkosulEksik(koc, k, konular);
      return '<div class="row">' + btn('konuAc', esc(k.ad), ' data-konu="' + esc(k.id) + '"') +
        '<small class="muted">' + esc(durum) + '</small></div>' +
        (eksik.length ? '<p class="muted">Önce: ' + eksik.map((o) => esc(o.ad)).join(', ') + '</p>' : '');
    }).join('') + '</section>';
  }

  function giris(koc, konu, konular, esc) {
    const eksik = TOPIC.onkosulEksik(koc, konu, konular);
    let h = '<section class="koc"><h3>' + esc(konu.ad) + '</h3><p>' + metin(konu.ozet, esc) + '</p>' + kutu(koc.konu.mesaj, esc);
    h += '<div class="koc-btns">' + eksik.map((o) =>
      btn('konuAc', 'Önce şuna bak: ' + esc(o.ad), ' data-konu="' + esc(o.id) + '"')).join('');
    h += btn('konuBasla', eksik.length ? 'Yine de başla' : 'Başla', ' data-konu="' + esc(konu.id) + '"', eksik.length > 0);
    h += btn('konuKapat', 'Konulara dön', '', true) + '</div></section>';
    return h;
  }

  function anlatim(koc, konu, esc) {
    const adimlar = dizi(konu.anlatim);
    const n = adimlar.length;
    const i = Math.min(Math.max(0, koc.konu.adim), Math.max(0, n - 1));
    const a = duz(adimlar[i]) ? adimlar[i] : {};
    const son = i >= n - 1;
    let h = '<section class="koc"><h3>' + esc(konu.ad) + ' <small class="muted">Adım ' + esc(i + 1) + '/' + esc(Math.max(n, 1)) + '</small></h3>';
    h += '<p><b>' + metin(a.baslik, esc) + '</b></p><p>' + metin(a.metin, esc) + '</p>';
    if (typeof a.ornek === 'string' && a.ornek) h += '<div class="koc-soru">' + metin(a.ornek, esc) + '</div>';
    h += kutu(koc.konu.mesaj, esc) + '<div class="koc-btns">';
    if (i > 0) h += btn('anlatimGit', 'Önceki', ' data-yon="-1"', true);
    h += son ? btn('alistirma', 'Alıştırmaya geç') : btn('anlatimGit', 'Sonraki', ' data-yon="1"');
    h += btn('ornekGoster', 'Örnek göster', '', true) + btn('ozetGoster', 'Özet', '', true) +
      btn('konuAnlamadim', 'Anlamadım', '', true);
    if (!son) h += btn('alistirma', 'Alıştırmaya geç', '', true);
    h += btn('konuKapat', 'Konulara dön', '', true) + '</div></section>';
    return h;
  }

  function soruMC(koc, konu, s, esc) {
    const item = dizi(konu.sorular)[s.index];
    const bitti = s.cozuldu || s.yardimli;
    let h = '<section class="koc"><h3>' + esc(konu.ad) + '</h3><div class="koc-soru">' + metin(item.soru, esc) + '</div>';
    h += '<div class="koc-btns koc-siklar">' + s.siralama.map((orijinal, pos) => {
      const sec = dizi(item.secenekler)[orijinal];
      const kapali = s.cozuldu || s.elenen.includes(pos);
      const dogru = s.cozuldu && orijinal === item.dogru;
      return '<button' + (dogru ? ' class="dogru"' : '') + ' data-koc="sec" data-index="' + pos + '"' + (kapali ? ' disabled' : '') + '>' +
        (dogru ? '<span aria-hidden="true">✓ </span><span class="sr-only">Doğru cevap: </span>' : '') + '<b>' +
        esc(HARFLER[pos] || pos + 1) + '</b> ' + metin(duz(sec) ? sec.metin : '', esc) + '</button>';
    }).join('') + '</div>' + kutu(koc.konu.mesaj, esc);
    const m = koc.konu.mesaj;
    const ilk = dizi(item.cozum)[0];
    const cozumVar = duz(m) && typeof m.metin === 'string' && typeof ilk === 'string' && m.metin.includes(ilk);
    if (bitti) {
      h += (cozumVar ? '' : '<div class="koc-cozum"><b>Çözüm</b>' + satirlar(dizi(item.cozum).join('\n'), esc) + '</div>') +
        '<div class="koc-btns">' + btn('sonraki', 'Sonraki soru') + btn('konuKapat', 'Konulara dön', '', true) + '</div>';
    } else {
      h += '<div class="koc-btns">' + btn('konuAnlamadim', 'Anlamadım', '', true) +
        btn('sonraki', 'Başka soru', '', true) + btn('konuKapat', 'Bitir', '', true) + '</div>';
    }
    return h + '</section>';
  }

  function soru(koc, konu, esc, sablonHtml) {
    const s = koc.konu.soru;
    if (s && duz(dizi(konu.sorular)[s.index])) return soruMC(koc, konu, s, esc);
    if (!s && typeof sablonHtml === 'string' && sablonHtml) {
      const m = kutu(koc.konu.mesaj, esc);
      return sablonHtml + (m ? '<section class="koc">' + m + '</section>' : '');
    }
    return '<section class="koc"><p class="muted">Soru hazırlanıyor</p><div class="koc-btns">' +
      btn('sonraki', 'Sonraki soru') + btn('konuKapat', 'Konulara dön', '', true) + '</div></section>';
  }

  function view(koc, konular, esc, sablonHtml) {
    const liste_ = Array.isArray(konular) ? konular.filter(duz) : [];
    if (!liste_.length) return '';
    const k = duz(koc) && duz(koc.konu) ? koc.konu : null;
    const konu = k ? liste_.find((x) => x.id === k.id) : null;
    if (!konu) return liste(duz(koc) ? koc : {}, liste_, esc);
    if (k.evre === 'giris') return giris(koc, konu, liste_, esc);
    if (k.evre === 'anlatim') return anlatim(koc, konu, esc);
    return soru(koc, konu, esc, sablonHtml);
  }

  const api = { view };
  root.AGS_KOC_TOPIC_VIEW = api;
  if (node) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
