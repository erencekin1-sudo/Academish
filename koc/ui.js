/* Matematik Koçu ekranı — saf durum işlemleri + HTML dizgesi üretimi. DOM yok, Node testinden de yüklenir. */
(function (root) {
  'use strict';
  const node = typeof module !== 'undefined';
  const G = node ? require('./engine/generate.js') : root.AGS_KOC_GENERATE;
  const CHECK = node ? require('./engine/check.js') : root.AGS_KOC_CHECK;
  const M = node ? require('./engine/mastery.js') : root.AGS_KOC_MASTERY;
  const COACH = node ? require('./engine/coach.js') : root.AGS_KOC_COACH;
  const MATH = node ? require('./math.js') : root.AGS_KOC_MATH;
  if (node) { require('./templates/kesir-toplama.js'); require('./templates/tam-sayi-toplama.js'); }
  const TOPIC = node ? require('./topic.js') : root.AGS_KOC_TOPIC;
  const TV = node ? require('./topic-view.js') : root.AGS_KOC_TOPIC_VIEW;

  const GECERSIZ_MESAJ = 'Cevabı sayı ya da kesir olarak yaz (ör. 3/4 veya 0,75)';
  const TURLER = COACH.MOVES.concat(['gecersiz']);
  const USTALIK_AD = { yeni: 'yeni', zayif: 'zayıf', orta: 'orta', usta: 'usta' };

  const tamSayi = (x, min) => typeof x === 'number' && Number.isInteger(x) && x >= min;
  const duz = (x) => x && typeof x === 'object' && !Array.isArray(x);

  // Ustalık anahtarları: 's:<şablonId>' (konu dışı alıştırma şablonları); 'k:<konuId>' (kitap konuları).
  const sKey = (id) => 's:' + id;
  const kKey = (id) => 'k:' + id;
  const anahtarGecerli = (k) => /^[sk]:/.test(k) && k !== '__proto__';

  function konularAl() {
    const d = root.AGS_KOC_DATA;
    return d && Array.isArray(d.konular) ? d.konular : [];
  }

  function bos() { return { ustalik: {}, aktif: null, sayac: 0, konu: null }; }

  function normalizeAktif(a, konular) {
    if (!duz(a) || typeof a.sablon !== 'string') return null;
    if (a.konu !== undefined && (typeof a.konu !== 'string' || !konular.some((k) => duz(k) && k.id === a.konu))) return null;
    const t = G.get(a.sablon);
    if (!t) return null;
    if (!tamSayi(a.tohum, 0) || !tamSayi(a.zorluk, t.zorlukAraligi[0]) || a.zorluk > t.zorlukAraligi[1]) return null;
    let mesaj = null;
    if (duz(a.mesaj) && TURLER.includes(a.mesaj.tur) && typeof a.mesaj.metin === 'string') {
      mesaj = { tur: a.mesaj.tur, metin: a.mesaj.metin };
    }
    const o = {
      sablon: a.sablon,
      tohum: a.tohum,
      zorluk: a.zorluk,
      yanlis: tamSayi(a.yanlis, 0) ? a.yanlis : 0,
      anlamadim: tamSayi(a.anlamadim, 0) ? a.anlamadim : 0,
      mesaj,
      cozuldu: a.cozuldu === true,
      yardimli: a.yardimli === true,
      sonAnahtar: typeof a.sonAnahtar === 'string' ? a.sonAnahtar : ''
    };
    if (a.konu !== undefined) o.konu = a.konu;
    return o;
  }

  function normalize(koc) {
    if (!duz(koc)) return bos();
    const ustalik = {};
    if (duz(koc.ustalik)) {
      Object.keys(koc.ustalik).forEach((k) => {
        const v = koc.ustalik[k];
        if (anahtarGecerli(k) && duz(v) && Array.isArray(v.son)) ustalik[k] = M.normalize(v);
      });
    }
    const konular = konularAl();
    let aktif = normalizeAktif(koc.aktif, konular);
    let konu = TOPIC.normalizeKonu(koc.konu, konular, aktif && aktif.konu ? aktif.konu : null);
    if (aktif && aktif.konu && (!konu || konu.id !== aktif.konu)) {
      aktif = null;
      konu = TOPIC.normalizeKonu(koc.konu, konular, null);
    }
    return { ustalik, aktif, sayac: tamSayi(koc.sayac, 0) ? koc.sayac : 0, konu };
  }

  function yeniAktif(koc, sablon, zorluk, dislaAnahtar) {
    const sayac = koc.sayac + 1;
    const s = G.generate(sablon, TOPIC.tohumUret(sablon, sayac), zorluk, dislaAnahtar);
    return {
      sayac,
      aktif: { sablon, tohum: s.tohum, zorluk, yanlis: 0, anlamadim: 0, mesaj: null, cozuldu: false, yardimli: false, sonAnahtar: s.anahtar }
    };
  }

  const kopya = (koc) => ({ ustalik: Object.assign({}, koc.ustalik), aktif: koc.aktif, sayac: koc.sayac, konu: koc.konu });
  const mesajli = (koc, tur, metin) => {
    const y = kopya(koc);
    if (koc.aktif && koc.aktif.konu !== undefined && y.konu) y.konu = Object.assign({}, y.konu, { mesaj: null });
    y.aktif = Object.assign({}, koc.aktif, { mesaj: { tur, metin } });
    return y;
  };

  function sorusu(aktif) { return G.generate(aktif.sablon, aktif.tohum, aktif.zorluk); }

  function hamleMesaji(tur, aktif, t, soru, yanilgiId, usta) {
    switch (tur) {
      case 'ipucu1': return 'Tam olmadı, ama yaklaşıyorsun. İpucu: ' + t.ipuclari[0];
      case 'ipucu2': return 'Bir ipucu daha: ' + t.ipuclari[1];
      case 'adim': return 'Gel birlikte adım adım çözelim:\n' + soru.adimlar.join('\n');
      case 'yanilgiHatirlatma': {
        const y = t.yanilgilar && t.yanilgilar[yanilgiId];
        return (y ? y.hatirlatma + ' ' : '') + 'Bir de şuna bak: ' + t.ipuclari[1] + ' Şimdi tekrar dene.';
      }
      case 'zorlukArttir': return usta
        ? 'Bu seviyeyi ustalıkla geçtin; sıradaki soru bir kademe daha zor.'
        : 'Harika, üst üste üç doğru! Bir sonraki soru biraz daha zor olacak.';
      case 'konuTamam': return 'Tebrikler, ' + t.ad + ' konusunda ustalaştın!';
      case 'yeniSoru': return 'Doğru, aferin! İstersen yeni bir soruya geçebiliriz.';
      default: return 'Konuyu kısaca toparlayalım: ' + t.ozet; // ozet, onkosulaDon (ön koşul içeriği yok)
    }
  }

  function dogruHamlesi(ust, aktif, t) {
    const tur = COACH.nextMove({
      olay: 'dogru',
      ustalik: M.ustalik(ust),
      sonUcDogru: M.sonUcDogru(ust),
      zorluk: aktif.zorluk,
      zorlukMax: t.zorlukAraligi[1]
    });
    // Usta ama henüz en üst seviyede değil: tebrik yerine bir kademe zorlaştır.
    return tur === 'konuTamam' && aktif.zorluk < t.zorlukAraligi[1] ? 'zorlukArttir' : tur;
  }

  function cevapla(koc, veri) {
    const a = koc.aktif;
    if (!a || a.cozuldu) return koc;
    const t = G.get(a.sablon);
    const soru = sorusu(a);
    const girdi = duz(veri) ? veri.girdi : undefined;
    const r = CHECK.checkAnswer(girdi, soru.cevap);
    if (!r.gecerli) return mesajli(koc, 'gecersiz', GECERSIZ_MESAJ);
    if (a.yardimli) {
      // Çözüm gösterildi: bu cevap ustalığa sayılmaz.
      return mesajli(koc, 'yeniSoru', 'Çözümü gördün; şimdi aynı mantıkla yeni bir soru deneyelim.');
    }

    const y = kopya(koc);
    const konuModu = typeof a.konu === 'string';
    const key = konuModu ? kKey(a.konu) : sKey(a.sablon);
    const konuAd = konuModu ? (konularAl().find((k) => k.id === a.konu) || {}).ad : undefined;
    const tm = konuAd ? Object.assign({}, t, { ad: konuAd }) : t;
    if (konuModu && y.konu) y.konu = Object.assign({}, y.konu, { mesaj: null });
    if (r.dogru) {
      const ust = M.record(koc.ustalik[key], { ok: true });
      y.ustalik[key] = ust;
      const tur = dogruHamlesi(ust, a, t);
      const usta = M.ustalik(ust) === 'usta';
      y.aktif = Object.assign({}, a, { cozuldu: true, mesaj: { tur, metin: hamleMesaji(tur, a, tm, soru, null, usta) } });
      return y;
    }
    const yanilgiId = soru.yanilgiAyirt(r.girilen) || null;
    // Konu içinde: aynı id'li konu yanılgısının hatırlatması şablonunkinin önüne geçer.
    const konuY = konuModu && yanilgiId
      ? ((konularAl().find((k) => k && k.id === a.konu) || {}).yanilgilar || []).find((e) => e && e.id === yanilgiId)
      : null;
    const ty = konuY && typeof konuY.hatirlatma === 'string'
      ? Object.assign({}, t, { yanilgilar: Object.assign({}, t.yanilgilar, { [yanilgiId]: { ad: konuY.ad, hatirlatma: konuY.hatirlatma } }) })
      : t;
    const ust = M.record(koc.ustalik[key], { ok: false, yanilgiId });
    y.ustalik[key] = ust;
    const yanlis = a.yanlis + 1;
    const tur = COACH.nextMove({
      olay: 'yanlis',
      yanlisSayisi: yanlis,
      yanilgiTekrar: yanilgiId ? M.yanilgiSayisi(ust, yanilgiId) : 0
    });
    y.aktif = Object.assign({}, a, { yanlis, yardimli: a.yardimli || tur === 'adim', mesaj: { tur, metin: hamleMesaji(tur, a, ty, soru, yanilgiId) } });
    return y;
  }

  function anlamadim(koc) {
    const a = koc.aktif;
    if (!a || a.konu !== undefined) return koc; // konu içi sorularda 'konuAnlamadim' kullanılır
    const t = G.get(a.sablon);
    const n = a.anlamadim + 1;
    const tur = COACH.nextMove({ olay: 'anlamadim', anlamadimSayisi: n, onkosulVar: false });
    const y = kopya(koc);
    y.aktif = Object.assign({}, a, { anlamadim: n, yardimli: a.yardimli || tur === 'adim', mesaj: { tur, metin: hamleMesaji(tur, a, t, sorusu(a), null) } });
    return y;
  }

  function basla(koc, veri) {
    const id = duz(veri) ? veri.sablon : undefined;
    const t = typeof id === 'string' ? G.get(id) : null;
    if (!t) return koc;
    const m = M.ustalik(koc.ustalik[sKey(id)]);
    const hedef = m === 'usta' ? t.zorlukAraligi[1] : m === 'orta' ? 2 : 1;
    const zorluk = Math.min(t.zorlukAraligi[1], Math.max(t.zorlukAraligi[0], hedef));
    const oncekiAnahtar = koc.aktif && koc.aktif.sablon === id ? koc.aktif.sonAnahtar : undefined;
    const n = yeniAktif(koc, id, zorluk, oncekiAnahtar || undefined);
    return { ustalik: Object.assign({}, koc.ustalik), aktif: n.aktif, sayac: n.sayac, konu: null };
  }

  function yeniSoru(koc) {
    const a = koc.aktif;
    if (!a || a.konu !== undefined) return koc; // konu içi sorularda 'sonraki' kullanılır
    const t = G.get(a.sablon);
    let zorluk = a.zorluk;
    if (a.cozuldu && dogruHamlesi(koc.ustalik[sKey(a.sablon)], a, t) === 'zorlukArttir') zorluk += 1;
    const n = yeniAktif(koc, a.sablon, zorluk, a.sonAnahtar || undefined);
    return { ustalik: Object.assign({}, koc.ustalik), aktif: n.aktif, sayac: n.sayac, konu: koc.konu };
  }

  function act(koc, eylem, veri) {
    const k = normalize(koc);
    if (TOPIC.EYLEMLER.includes(eylem)) {
      const y = TOPIC.act(k, eylem, veri, konularAl());
      if (eylem === 'konuAnlamadim' && y.aktif && y.aktif.konu) y.aktif = Object.assign({}, y.aktif, { mesaj: null });
      return normalize(y);
    }
    switch (eylem) {
      case 'basla': return basla(k, veri);
      case 'cevapla': return cevapla(k, veri);
      case 'anlamadim': return anlamadim(k);
      case 'yeniSoru': return yeniSoru(k);
      case 'bitir': return { ustalik: k.ustalik, aktif: null, sayac: k.sayac, konu: k.konu };
      default: return k;
    }
  }

  // ---- HTML ----
  // Satırdaki ham LaTeX kesirlerini (ör. -\frac{1}{2}) KaTeX'e, kalan düz metni kaçışlayarak yazar.
  function satir(metin, esc) {
    // $…$ içeren satırlar (ör. konu yanılgı hatırlatması) konu ekranıyla aynı biçimde yazılır.
    const p = MATH.parts(String(metin));
    if (p && p.some((x) => x.tur === 'matematik')) return MATH.rich(String(metin), esc);
    const re = /-?\\frac\{-?\d+\}\{\d+\}/g;
    let out = '', son = 0, m;
    const s = String(metin);
    while ((m = re.exec(s))) {
      out += esc(s.slice(son, m.index)) + MATH.html(m[0]);
      son = m.index + m[0].length;
    }
    return out + esc(s.slice(son));
  }

  const satirlar = (metin, esc) => String(metin).split('\n').map((l) => '<p>' + satir(l, esc) + '</p>').join('');

  function kart(a, soru, esc, konuModu, konuAd) {
    const t = G.get(a.sablon);
    const baslik = konuModu && konuAd && konuAd !== t.ad ? esc(konuAd) + ' · ' + esc(t.ad) : esc(t.ad);
    const ornek = typeof t.girdiOrnek === 'string' && t.girdiOrnek ? 'Cevabın (ör. ' + t.girdiOrnek + ')' : 'Cevabın';
    let html = '<section class="koc"><h3>' + baslik + ' <small>zorluk ' + esc(a.zorluk) + '</small></h3>' +
      '<div class="koc-soru">' + MATH.html(soru.soruLatex) + '</div>';
    if (!a.cozuldu) {
      html += '<input type="text" inputmode="text" autocomplete="off" id="koc-girdi" placeholder="' + esc(ornek) + '" aria-label="Cevap">' +
        '<div class="koc-btns"><button data-koc="cevapla">Cevapla</button>' +
        '<button class="ghost" data-koc="' + (konuModu ? 'konuAnlamadim' : 'anlamadim') + '">Anlamadım</button>' +
        '<button class="ghost" data-koc="' + (konuModu ? 'sonraki' : 'yeniSoru') + '">' + (a.yardimli && !konuModu ? 'Yeni soru' : 'Başka soru') + '</button>' +
        '<button class="ghost" data-koc="' + (konuModu ? 'konuKapat' : 'bitir') + '">Bitir</button></div>';
    }
    if (a.mesaj) html += '<div class="koc-mesaj" role="status">' + satirlar(a.mesaj.metin, esc) + '</div>';
    if (a.cozuldu) {
      html += '<div class="koc-cozum"><b>Çözüm</b>' + satirlar(soru.adimlar.join('\n'), esc) + '</div>' +
        '<div class="koc-btns"><button data-koc="' + (konuModu ? 'sonraki' : 'yeniSoru') + '">' + (konuModu ? 'Sonraki soru' : 'Yeni soru') + '</button>' +
        '<button class="ghost" data-koc="' + (konuModu ? 'konuKapat' : 'bitir') + '">Bitir</button></div>';
    }
    return html + '</section>';
  }

  function view(koc, esc) {
    const k = normalize(koc);
    const konular = konularAl();
    let a = k.aktif, soru = null;
    if (a) { try { soru = sorusu(a); } catch (e) { a = null; } }
    const intro = '<h2>Matematik Koçu</h2>' +
      '<p class="muted">Soru çöz, takıldığında ipucu iste; koç seni adım adım yönlendirir.</p>';

    if (k.konu) {
      const sablonHtml = a && soru && a.konu ? kart(a, soru, esc, true, (konular.find((x) => x.id === a.konu) || {}).ad) : '';
      return '<section class="koc">' + intro + '</section>' + TV.view(k, konular, esc, sablonHtml);
    }

    let html = '<section class="koc">' + intro +
      (konular.length ? '' : '<p class="muted">Henüz kitaptan konu eklenmedi.</p>') + '</section>';
    if (konular.length) html += TV.view(k, konular, esc, '');

    html += '<section class="koc"><h3>Alıştırma</h3>' + G.list().map((t) => {
      const durum = USTALIK_AD[M.ustalik(k.ustalik[sKey(t.id)])];
      return '<div class="row"><button data-koc="basla" data-sablon="' + esc(t.id) + '">' + esc(t.ad) + '</button>' +
        '<small class="muted">' + esc(durum) + '</small></div>';
    }).join('') + '</section>';

    if (a && soru) html += kart(a, soru, esc, false);
    return html;
  }

  const api = { normalize, view, act };
  root.AGS_KOC_UI = api;
  if (node) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
