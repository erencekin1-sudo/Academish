/* Matematik Koçu ekranı — saf durum işlemleri + HTML dizgesi üretimi. DOM yok, Node testinden de yüklenir. */
(function (root) {
  'use strict';
  const node = typeof module !== 'undefined';
  const G = node ? require('./engine/generate.js') : root.AGS_KOC_GENERATE;
  const CHECK = node ? require('./engine/check.js') : root.AGS_KOC_CHECK;
  const M = node ? require('./engine/mastery.js') : root.AGS_KOC_MASTERY;
  const COACH = node ? require('./engine/coach.js') : root.AGS_KOC_COACH;
  const MATH = node ? require('./math.js') : root.AGS_KOC_MATH;
  if (node) require('./templates/kesir-toplama.js');

  const GECERSIZ_MESAJ = 'Cevabı sayı ya da kesir olarak yaz (ör. 3/4 veya 0,75)';
  const TURLER = COACH.MOVES.concat(['gecersiz']);
  const USTALIK_AD = { yeni: 'yeni', zayif: 'zayıf', orta: 'orta', usta: 'usta' };

  const tamSayi = (x, min) => typeof x === 'number' && Number.isInteger(x) && x >= min;
  const duz = (x) => x && typeof x === 'object' && !Array.isArray(x);

  // Ustalık anahtarları: 's:<şablonId>' (alıştırma şablonları); 'k:<konuId>' gelecekteki kitap konuları için ayrılmıştır.
  const sKey = (id) => 's:' + id;
  const anahtarGecerli = (k) => /^[sk]:/.test(k) && k !== '__proto__';

  function bos() { return { ustalik: {}, aktif: null, sayac: 0 }; }

  function normalizeAktif(a) {
    if (!duz(a) || typeof a.sablon !== 'string') return null;
    const t = G.get(a.sablon);
    if (!t) return null;
    if (!tamSayi(a.tohum, 0) || !tamSayi(a.zorluk, t.zorlukAraligi[0]) || a.zorluk > t.zorlukAraligi[1]) return null;
    let mesaj = null;
    if (duz(a.mesaj) && TURLER.includes(a.mesaj.tur) && typeof a.mesaj.metin === 'string') {
      mesaj = { tur: a.mesaj.tur, metin: a.mesaj.metin };
    }
    return {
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
    return { ustalik, aktif: normalizeAktif(koc.aktif), sayac: tamSayi(koc.sayac, 0) ? koc.sayac : 0 };
  }

  function tohumUret(sablon, sayac) {
    let h = 7;
    for (let i = 0; i < sablon.length; i++) h = (h * 31 + sablon.charCodeAt(i)) % 1000003;
    return (h + sayac * 7919) % 1000003 + 1;
  }

  function yeniAktif(koc, sablon, zorluk, dislaAnahtar) {
    const sayac = koc.sayac + 1;
    const s = G.generate(sablon, tohumUret(sablon, sayac), zorluk, dislaAnahtar);
    return {
      sayac,
      aktif: { sablon, tohum: s.tohum, zorluk, yanlis: 0, anlamadim: 0, mesaj: null, cozuldu: false, yardimli: false, sonAnahtar: s.anahtar }
    };
  }

  const kopya = (koc) => ({ ustalik: Object.assign({}, koc.ustalik), aktif: koc.aktif, sayac: koc.sayac });
  const mesajli = (koc, tur, metin) => {
    const y = kopya(koc);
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
    const key = sKey(a.sablon);
    if (r.dogru) {
      const ust = M.record(koc.ustalik[key], { ok: true });
      y.ustalik[key] = ust;
      const tur = dogruHamlesi(ust, a, t);
      const usta = M.ustalik(ust) === 'usta';
      y.aktif = Object.assign({}, a, { cozuldu: true, mesaj: { tur, metin: hamleMesaji(tur, a, t, soru, null, usta) } });
      return y;
    }
    const yanilgiId = soru.yanilgiAyirt(r.girilen) || null;
    const ust = M.record(koc.ustalik[key], { ok: false, yanilgiId });
    y.ustalik[key] = ust;
    const yanlis = a.yanlis + 1;
    const tur = COACH.nextMove({
      olay: 'yanlis',
      yanlisSayisi: yanlis,
      yanilgiTekrar: yanilgiId ? M.yanilgiSayisi(ust, yanilgiId) : 0
    });
    y.aktif = Object.assign({}, a, { yanlis, yardimli: a.yardimli || tur === 'adim', mesaj: { tur, metin: hamleMesaji(tur, a, t, soru, yanilgiId) } });
    return y;
  }

  function anlamadim(koc) {
    const a = koc.aktif;
    if (!a) return koc;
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
    return { ustalik: Object.assign({}, koc.ustalik), aktif: n.aktif, sayac: n.sayac };
  }

  function yeniSoru(koc) {
    const a = koc.aktif;
    if (!a) return koc;
    const t = G.get(a.sablon);
    let zorluk = a.zorluk;
    if (a.cozuldu && dogruHamlesi(koc.ustalik[sKey(a.sablon)], a, t) === 'zorlukArttir') zorluk += 1;
    const n = yeniAktif(koc, a.sablon, zorluk, a.sonAnahtar || undefined);
    return { ustalik: Object.assign({}, koc.ustalik), aktif: n.aktif, sayac: n.sayac };
  }

  function act(koc, eylem, veri) {
    const k = normalize(koc);
    switch (eylem) {
      case 'basla': return basla(k, veri);
      case 'cevapla': return cevapla(k, veri);
      case 'anlamadim': return anlamadim(k);
      case 'yeniSoru': return yeniSoru(k);
      case 'bitir': return { ustalik: k.ustalik, aktif: null, sayac: k.sayac };
      default: return k;
    }
  }

  // ---- HTML ----
  // Satırdaki ham LaTeX kesirlerini (ör. -\frac{1}{2}) KaTeX'e, kalan düz metni kaçışlayarak yazar.
  function satir(metin, esc) {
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

  function view(koc, esc) {
    const k = normalize(koc);
    const konular = (root.AGS_KOC_DATA && Array.isArray(root.AGS_KOC_DATA.konular)) ? root.AGS_KOC_DATA.konular : [];
    let a = k.aktif, soru = null;
    if (a) { try { soru = sorusu(a); } catch (e) { a = null; } }

    let html = '<section class="koc"><h2>Matematik Koçu</h2>' +
      '<p class="muted">Soru çöz, takıldığında ipucu iste; koç seni adım adım yönlendirir.</p>' +
      (konular.length ? '' : '<p class="muted">Henüz kitaptan konu eklenmedi.</p>') + '</section>';

    html += '<section class="koc"><h3>Alıştırma</h3>' + G.list().map((t) => {
      const durum = USTALIK_AD[M.ustalik(k.ustalik[sKey(t.id)])];
      return '<div class="row"><button data-koc="basla" data-sablon="' + esc(t.id) + '">' + esc(t.ad) + '</button>' +
        '<small class="muted">' + esc(durum) + '</small></div>';
    }).join('') + '</section>';

    if (a && soru) {
      const t = G.get(a.sablon);
      html += '<section class="koc"><h3>' + esc(t.ad) + ' <small>zorluk ' + esc(a.zorluk) + '</small></h3>' +
        '<div class="koc-soru">' + MATH.html(soru.soruLatex) + '</div>';
      if (!a.cozuldu) {
        html += '<input type="text" inputmode="text" autocomplete="off" id="koc-girdi" placeholder="Cevabın (ör. 3/4)" aria-label="Cevap">' +
          '<div class="koc-btns"><button data-koc="cevapla">Cevapla</button>' +
          '<button class="ghost" data-koc="anlamadim">Anlamadım</button>' +
          '<button class="ghost" data-koc="yeniSoru">' + (a.yardimli ? 'Yeni soru' : 'Başka soru') + '</button>' +
          '<button class="ghost" data-koc="bitir">Bitir</button></div>';
      }
      if (a.mesaj) html += '<div class="koc-mesaj" role="status">' + satirlar(a.mesaj.metin, esc) + '</div>';
      if (a.cozuldu) {
        html += '<div class="koc-cozum"><b>Çözüm</b>' + satirlar(soru.adimlar.join('\n'), esc) + '</div>' +
          '<div class="koc-btns"><button data-koc="yeniSoru">Yeni soru</button>' +
          '<button class="ghost" data-koc="bitir">Bitir</button></div>';
      }
      html += '</section>';
    }
    return html;
  }

  const api = { normalize, view, act };
  root.AGS_KOC_UI = api;
  if (node) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
