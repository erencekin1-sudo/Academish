/* Matematik Koçu konu görünümü — saf HTML dizgesi üretir. DOM yok, Node testinden de yüklenir. */
(function (root) {
  'use strict';
  const node = typeof module !== 'undefined';
  const M = node ? require('./engine/mastery.js') : root.AGS_KOC_MASTERY;
  const MATH = node ? require('./math.js') : root.AGS_KOC_MATH;
  const TOPIC = node ? require('./topic.js') : root.AGS_KOC_TOPIC;

  const USTALIK_AD = { yeni: 'yeni', zayif: 'zayıf', orta: 'orta', usta: 'usta' };
  const HARFLER = ['A', 'B', 'C', 'D', 'E'];

  const satirlar = (metin, esc) =>
    String(metin)
      .split('\n')
      .map((l) => '<p>' + MATH.rich(l, esc) + '</p>')
      .join('');

  function mcIndeks(konu, no) {
    const mc = Array.isArray(konu.sorular) ? konu.sorular : [];
    if (!mc.length) return -1;
    const tip = Array.isArray(konu.soruTipleri) ? konu.soruTipleri : [];
    const adim = tip.length > 0 ? Math.floor(no / 2) : no;
    return ((adim % mc.length) + mc.length) % mc.length;
  }

  function konuListesi(koc, konular, esc) {
    if (!Array.isArray(konular) || !konular.length) {
      return '<section class="koc"><p class="muted">Henüz kitaptan konu eklenmedi.</p></section>';
    }
    const satirlarHtml = konular.map((k) => {
      const durum = USTALIK_AD[M.ustalik((koc.ustalik || {})[TOPIC.kKey(k.id)])];
      const eksik = TOPIC.onkosulEksik(koc, k, konular);
      const onkosulNotu = eksik.length
        ? '<small class="muted">önce: ' + eksik.map((p) => esc(p.ad)).join(', ') + '</small>'
        : '';
      return '<div class="row">' +
        '<button data-koc="konuAc" data-konu="' + esc(k.id) + '">' + esc(k.ad) + '</button>' +
        '<div><small class="muted">' + esc(durum) + '</small>' +
        (onkosulNotu ? '<br>' + onkosulNotu : '') + '</div></div>';
    }).join('');
    return '<section class="koc"><h3>Konular</h3>' + satirlarHtml + '</section>';
  }

  function girisGorunumu(koc, konu, konular, esc) {
    const eksik = TOPIC.onkosulEksik(koc, konu, konular);
    const durum = USTALIK_AD[M.ustalik((koc.ustalik || {})[TOPIC.kKey(konu.id)])];
    let html = '<section class="koc"><h3>' + esc(konu.ad) + ' <small>' + esc(durum) + '</small></h3>';
    if (eksik.length) {
      html += '<p class="muted">Önce şu ön koşul konularını tamamlaman önerilir:</p><div class="koc-btns">' +
        eksik.map((p) => '<button class="ghost" data-koc="konuAc" data-konu="' + esc(p.id) + '">' + esc(p.ad) + '</button>').join('') +
        '</div>';
    } else {
      html += '<p class="muted">Hazırsan anlatımla başlayabilir veya doğrudan alıştırmaya geçebilirsin.</p>';
    }
    html += '<div class="koc-btns">' +
      '<button data-koc="konuBasla" data-konu="' + esc(konu.id) + '">Yine de başla</button>' +
      '<button class="ghost" data-koc="alistirma">Alıştırmaya geç</button>' +
      '<button class="ghost" data-koc="konuKapat">Konulara dön</button></div></section>';
    return html;
  }

  function anlatimGorunumu(suAn, konu, esc) {
    const adimlar = Array.isArray(konu.anlatim) ? konu.anlatim : [];
    const toplam = adimlar.length;
    const idx = Math.max(0, Math.min(toplam - 1, suAn.adim || 0));
    const a = adimlar[idx] || { baslik: '', metin: '' };

    let html = '<section class="koc"><h3>' + esc(konu.ad) +
      ' <small class="koc-adim-bilgi">Adım ' + esc((idx + 1) + '/' + toplam) + '</small></h3>';
    if (a.baslik) html += '<h4>' + esc(a.baslik) + '</h4>';
    html += satirlar(a.metin, esc);
    if (a.ornek) html += '<div class="koc-ozet"><b>Örnek</b>' + satirlar(a.ornek, esc) + '</div>';

    html += '<div class="koc-btns">';
    if (idx > 0) html += '<button class="ghost" data-koc="anlatimGit" data-yon="-1">Önceki</button>';
    if (idx < toplam - 1) html += '<button data-koc="anlatimGit" data-yon="1">Sonraki</button>';
    html += '<button data-koc="alistirma">Alıştırmaya geç</button>' +
      '<button class="ghost" data-koc="ornekGoster">Örnek göster</button>' +
      '<button class="ghost" data-koc="ozetGoster">Özet</button>' +
      '<button class="ghost" data-koc="konuAnlamadim">Anlamadım</button>' +
      '<button class="ghost" data-koc="konuKapat">Konulara dön</button></div>';

    if (suAn.mesaj) html += '<div class="koc-mesaj" role="status">' + satirlar(suAn.mesaj.metin, esc) + '</div>';
    html += '</section>';
    return html;
  }

  function soruGorunumu(koc, suAn, konu, esc) {
    const s = suAn.soru;
    const qIdx = mcIndeks(konu, s.no);
    const q = konu.sorular[qIdx];
    const durum = USTALIK_AD[M.ustalik((koc.ustalik || {})[TOPIC.kKey(konu.id)])];

    let html = '<section class="koc"><h3>' + esc(konu.ad) + ' <small>' + esc(durum) + '</small></h3>' +
      '<div class="koc-soru-metin">' + satirlar(q.soru, esc) + '</div>' +
      '<div class="koc-btns"><button class="ghost" data-act="kagit" data-id="' + esc(['k', konu.id, s.no, s.siralama.join('')].join('|')) + '">İşlem kâğıdı</button></div>' +
      '<div class="mc-opts">';

    s.siralama.forEach((secIdx, pos) => {
      const opt = q.secenekler[secIdx];
      const elenmis = s.elenen.includes(pos);
      const dogruMu = s.cozuldu && secIdx === q.dogru;
      const sinif = 'koc-secenek mc-btn' + (elenmis ? ' elenen mc-no' : '') + (dogruMu ? ' dogru mc-ok' : '');
      const dis = elenmis || s.cozuldu ? ' disabled' : '';
      const harf = HARFLER[pos] || String(pos + 1);
      html += '<button class="' + sinif + '" data-koc="sec" data-index="' + pos + '"' + dis + '>' +
        '<span class="mc-letter">' + esc(harf) + '</span>' +
        '<span class="mc-text">' + MATH.rich(opt.metin, esc) + '</span></button>';
    });
    html += '</div>';

    if (suAn.mesaj) html += '<div class="koc-mesaj" role="status">' + satirlar(suAn.mesaj.metin, esc) + '</div>';

    if (s.cozuldu) {
      const mesajAdimMi = suAn.mesaj && suAn.mesaj.tur === 'adim';
      if (!mesajAdimMi && Array.isArray(q.cozum) && q.cozum.length) {
        html += '<div class="koc-cozum"><b>Çözüm</b>' + satirlar(q.cozum.join('\n'), esc) + '</div>';
      }
      html += '<div class="koc-btns"><button data-koc="sonraki">Sıradaki soru</button>' +
        '<button class="ghost" data-koc="konuKapat">Konulara dön</button></div>';
    } else {
      html += '<div class="koc-btns">' +
        '<button class="ghost" data-koc="konuAnlamadim">Anlamadım</button>' +
        '<button class="ghost" data-koc="ozetGoster">Özet</button>' +
        '<button class="ghost" data-koc="konuKapat">Konulara dön</button></div>';
    }
    html += '</section>';
    return html;
  }

  function view(koc, konular, esc) {
    const k = koc && typeof koc === 'object' ? koc : { ustalik: {}, konu: null };
    const liste = Array.isArray(konular) ? konular : [];
    const suAn = k.konu;
    if (!suAn) return konuListesi(k, liste, esc);
    const konu = liste.find((x) => x && x.id === suAn.id);
    if (!konu) return konuListesi(k, liste, esc);
    if (suAn.evre === 'giris') return girisGorunumu(k, konu, liste, esc);
    if (suAn.evre === 'anlatim') return anlatimGorunumu(suAn, konu, esc);
    if (suAn.evre === 'soru' && suAn.soru) return soruGorunumu(k, suAn, konu, esc);
    return '';
  }

  const api = { view };
  root.AGS_KOC_TOPIC_VIEW = api;
  if (node) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
