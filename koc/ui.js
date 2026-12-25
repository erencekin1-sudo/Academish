/* Matematik Koçu ekranı — saf durum işlemleri + HTML dizgesi üretimi. DOM yok, Node testinden de yüklenir. */
(function (root) {
  'use strict';
  const node = typeof module !== 'undefined';
  const G = node ? require('./engine/generate.js') : root.AGS_KOC_GENERATE;
  const CHECK = node ? require('./engine/check.js') : root.AGS_KOC_CHECK;
  const M = node ? require('./engine/mastery.js') : root.AGS_KOC_MASTERY;
  const COACH = node ? require('./engine/coach.js') : root.AGS_KOC_COACH;
  const MATH = node ? require('./math.js') : root.AGS_KOC_MATH;
  if (node) {
    require('./templates/kesir-toplama.js');
    require('./templates/tam-sayi-toplama.js');
    require('./templates/ebob-ekok.js');
    require('./templates/rasyonel-islem.js');
    require('./templates/birinci-derece-denklem.js');
    require('./templates/esitsizlik-tam-sayi.js');
    require('./templates/mutlak-deger.js');
    require('./templates/uslu-islem.js');
    require('./templates/koklu-islem.js');
    require('./templates/ozdeslik.js');
    require('./templates/oran-oranti.js');
  }
  const TOPIC = node ? require('./topic.js') : root.AGS_KOC_TOPIC;
  const TOPIC_VIEW = node ? require('./topic-view.js') : root.AGS_KOC_TOPIC_VIEW;

  const GECERSIZ_MESAJ = 'Cevabı sayı ya da kesir olarak yaz (ör. 3/4 veya 0,75)';
  const TURLER = COACH.MOVES.concat(['gecersiz']);
  const USTALIK_AD = { yeni: 'yeni', zayif: 'zayıf', orta: 'orta', usta: 'usta' };
  const KONU_EYLEMLER = new Set([
    'konuAc', 'konuBasla', 'anlatimGit', 'ornekGoster',
    'ozetGoster', 'alistirma', 'sec', 'konuAnlamadim', 'sonraki', 'konuKapat'
  ]);

  const tamSayi = (x, min) => typeof x === 'number' && Number.isInteger(x) && x >= min;
  const duz = (x) => x !== null && typeof x === 'object' && !Array.isArray(x);

  const sKey = (id) => 's:' + id;
  const uygKey = (a) => (a && a.konu ? 'k:' + a.konu : sKey(a.sablon));
  const anahtarGecerli = (k) => /^[sk]:/.test(k) && k !== '__proto__';

  function konularAl(konular) {
    if (Array.isArray(konular)) return konular;
    return (root.AGS_KOC_DATA && Array.isArray(root.AGS_KOC_DATA.konular)) ? root.AGS_KOC_DATA.konular : [];
  }

  function konuBul(konular, id) {
    if (typeof id !== 'string') return null;
    return konular.find((k) => duz(k) && k.id === id) || null;
  }

  function bos() { return { ustalik: {}, aktif: null, sayac: 0 }; }

  function normalizeAktif(a, konular) {
    if (!duz(a) || typeof a.sablon !== 'string') return null;
    const t = G.get(a.sablon);
    if (!t) return null;
    if (!tamSayi(a.tohum, 0) || !tamSayi(a.zorluk, t.zorlukAraligi[0]) || a.zorluk > t.zorlukAraligi[1]) return null;
    let mesaj = null;
    if (duz(a.mesaj) && TURLER.includes(a.mesaj.tur) && typeof a.mesaj.metin === 'string') {
      mesaj = { tur: a.mesaj.tur, metin: a.mesaj.metin };
    }
    const out = {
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
    if (typeof a.konu === 'string' && konuBul(konular, a.konu)) out.konu = a.konu;
    return out;
  }

  function normalize(koc, konular) {
    if (!duz(koc)) return bos();
    const liste = konularAl(konular);
    const ustalik = {};
    if (duz(koc.ustalik)) {
      Object.keys(koc.ustalik).forEach((k) => {
        const v = koc.ustalik[k];
        if (anahtarGecerli(k) && duz(v) && Array.isArray(v.son)) ustalik[k] = M.normalize(v);
      });
    }
    const aktif = normalizeAktif(koc.aktif, liste);
    let konu = TOPIC ? TOPIC.normalizeKonu(koc.konu, liste) : null;
    if (konu && konu.evre === 'soru' && !konu.soru && (!aktif || aktif.konu !== konu.id)) {
      konu = Object.assign({}, konu, { evre: 'anlatim', mesaj: null });
    }
    const out = { ustalik, aktif, sayac: tamSayi(koc.sayac, 0) ? koc.sayac : 0 };
    if (konu) out.konu = konu;
    return out;
  }

  function tohumUret(sablon, sayac) {
    let h = 7;
    for (let i = 0; i < sablon.length; i++) h = (h * 31 + sablon.charCodeAt(i)) % 1000003;
    return (h + sayac * 7919) % 1000003 + 1;
  }

  function yeniAktif(koc, sablon, zorluk, dislaAnahtar, konuId) {
    const sayac = koc.sayac + 1;
    const s = G.generate(sablon, tohumUret(sablon, sayac), zorluk, dislaAnahtar);
    const aktif = { sablon, tohum: s.tohum, zorluk, yanlis: 0, anlamadim: 0, mesaj: null, cozuldu: false, yardimli: false, sonAnahtar: s.anahtar };
    if (typeof konuId === 'string') aktif.konu = konuId;
    return { sayac, aktif };
  }

  function kopya(koc) {
    const out = { ustalik: Object.assign({}, koc.ustalik), aktif: koc.aktif, sayac: koc.sayac };
    if (koc.konu) out.konu = koc.konu;
    return out;
  }

  function mesajli(koc, tur, metin) {
    const y = kopya(koc);
    y.aktif = Object.assign({}, koc.aktif, { mesaj: { tur, metin } });
    return y;
  }

  function sorusu(aktif) { return G.generate(aktif.sablon, aktif.tohum, aktif.zorluk); }

  function konuHatirlatmasi(konuObj, yanilgiId) {
    if (!konuObj || !Array.isArray(konuObj.yanilgilar) || !yanilgiId) return null;
    const y = konuObj.yanilgilar.find((x) => x && x.id === yanilgiId);
    return (y && typeof y.hatirlatma === 'string' && y.hatirlatma.trim()) ? y.hatirlatma.trim() : null;
  }

  function hamleMesaji(tur, aktif, t, soru, yanilgiId, usta, konuObj) {
    switch (tur) {
      case 'ipucu1': return 'Tam olmadı, ama yaklaşıyorsun. İpucu: ' + t.ipuclari[0];
      case 'ipucu2': return 'Bir ipucu daha: ' + t.ipuclari[1];
      case 'adim': return 'Gel birlikte adım adım çözelim:\n' + soru.adimlar.join('\n');
      case 'yanilgiHatirlatma': {
        const konuHat = konuHatirlatmasi(konuObj, yanilgiId);
        const y = t.yanilgilar && t.yanilgilar[yanilgiId];
        const hat = konuHat || (y ? y.hatirlatma : '');
        return (hat ? hat + ' ' : '') + 'Bir de şuna bak: ' + t.ipuclari[1] + ' Şimdi tekrar dene.';
      }
      case 'zorlukArttir': return usta
        ? 'Bu seviyeyi ustalıkla geçtin; sıradaki soru bir kademe daha zor.'
        : 'Harika, üst üste üç doğru! Bir sonraki soru biraz daha zor olacak.';
      case 'konuTamam': return 'Tebrikler, ' + (konuObj ? konuObj.ad : t.ad) + ' konusunda ustalaştın!';
      case 'yeniSoru': return 'Doğru, aferin! İstersen yeni bir soruya geçebiliriz.';
      default: return 'Konuyu kısaca toparlayalım: ' + (konuObj ? konuObj.ozet : t.ozet);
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
    return tur === 'konuTamam' && aktif.zorluk < t.zorlukAraligi[1] ? 'zorlukArttir' : tur;
  }

  function sablonZorlukSec(koc, ustKey, sablonId, aralik) {
    const t = G.get(sablonId);
    const minZ = Math.max(t.zorlukAraligi[0], aralik ? aralik[0] : t.zorlukAraligi[0]);
    const maxZ = Math.min(t.zorlukAraligi[1], aralik ? aralik[1] : t.zorlukAraligi[1]);
    const m = M.ustalik(koc.ustalik[ustKey]);
    const hedef = m === 'usta' ? maxZ : m === 'orta' ? 2 : 1;
    return Math.min(maxZ, Math.max(minZ, hedef));
  }

  function topicSonucuUygula(yeni, oncekiAktif, konular) {
    if (!yeni.konu) {
      const out = { ustalik: yeni.ustalik, aktif: null, sayac: yeni.sayac };
      return out;
    }
    const temizKonu = Object.assign({}, yeni.konu);
    const sablon = temizKonu._istenenSablon;
    const aralik = temizKonu._zorlukAralik;
    delete temizKonu._istenenSablon;
    delete temizKonu._zorlukAralik;

    if (temizKonu.evre === 'soru' && !temizKonu.soru && sablon) {
      const t = G.get(sablon);
      if (t) {
        const zorluk = sablonZorlukSec(yeni, 'k:' + temizKonu.id, sablon, aralik);
        const onceki = oncekiAktif && oncekiAktif.sablon === sablon ? oncekiAktif.sonAnahtar : undefined;
        const n = yeniAktif(yeni, sablon, zorluk, onceki || undefined, temizKonu.id);
        return { ustalik: yeni.ustalik, aktif: n.aktif, sayac: n.sayac, konu: temizKonu };
      }
      // Şablon bulunamazsa anlatıma güvenli dönüş
      temizKonu.evre = 'anlatim';
      temizKonu.mesaj = null;
    }

    const out = { ustalik: yeni.ustalik, aktif: yeni.aktif, sayac: yeni.sayac, konu: temizKonu };
    return out;
  }

  function cevapla(koc, veri, konular) {
    const a = koc.aktif;
    if (!a || a.cozuldu) return koc;
    const t = G.get(a.sablon);
    const soru = sorusu(a);
    const girdi = duz(veri) ? veri.girdi : undefined;
    const r = CHECK.checkAnswer(girdi, soru.cevap);
    if (!r.gecerli) return mesajli(koc, 'gecersiz', GECERSIZ_MESAJ);
    if (a.yardimli) {
      return mesajli(koc, 'yeniSoru', 'Çözümü gördün; şimdi aynı mantıkla yeni bir soru deneyelim.');
    }

    const y = kopya(koc);
    if (y.konu) y.konu = Object.assign({}, y.konu, { mesaj: null });
    const key = uygKey(a);
    const konuObj = a.konu ? konuBul(konular, a.konu) : null;
    if (r.dogru) {
      const ust = M.record(koc.ustalik[key], { ok: true });
      y.ustalik[key] = ust;
      const tur = dogruHamlesi(ust, a, t);
      const usta = M.ustalik(ust) === 'usta';
      y.aktif = Object.assign({}, a, { cozuldu: true, mesaj: { tur, metin: hamleMesaji(tur, a, t, soru, null, usta, konuObj) } });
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
    y.aktif = Object.assign({}, a, {
      yanlis,
      yardimli: a.yardimli || tur === 'adim',
      mesaj: { tur, metin: hamleMesaji(tur, a, t, soru, yanilgiId, false, konuObj) }
    });
    return y;
  }

  function anlamadim(koc, konular) {
    const a = koc.aktif;
    if (!a) return koc;
    const t = G.get(a.sablon);
    const konuObj = a.konu ? konuBul(konular, a.konu) : null;
    const gecerliOnkosuller = konuObj && Array.isArray(konuObj.onkosullar)
      ? konuObj.onkosullar.map((id) => konuBul(konular, id)).filter((p) => p && p.id !== konuObj.id)
      : [];
    const onkosulVar = gecerliOnkosuller.length > 0;
    const n = a.anlamadim + 1;
    const tur = COACH.nextMove({ olay: 'anlamadim', anlamadimSayisi: n, onkosulVar });
    if (tur === 'onkosulaDon' && onkosulVar) {
      return {
        ustalik: Object.assign({}, koc.ustalik),
        aktif: null,
        sayac: koc.sayac,
        konu: { id: gecerliOnkosuller[0].id, evre: 'giris', adim: 0, ornek: 0, anlamadim: 0, mesaj: null, soru: null }
      };
    }
    const y = kopya(koc);
    if (y.konu) y.konu = Object.assign({}, y.konu, { mesaj: null });
    y.aktif = Object.assign({}, a, {
      anlamadim: n,
      yardimli: a.yardimli || tur === 'adim',
      mesaj: { tur, metin: hamleMesaji(tur, a, t, sorusu(a), null, false, konuObj) }
    });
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

  function yeniSoru(koc, konular) {
    const a = koc.aktif;
    if (!a) return koc;
    if (a.konu && TOPIC && koc.konu) {
      const yeni = TOPIC.act(koc, 'sonraki', {}, konular);
      return topicSonucuUygula(yeni, a, konular);
    }
    const t = G.get(a.sablon);
    let zorluk = a.zorluk;
    if (a.cozuldu && dogruHamlesi(koc.ustalik[uygKey(a)], a, t) === 'zorlukArttir') zorluk += 1;
    const n = yeniAktif(koc, a.sablon, zorluk, a.sonAnahtar || undefined, a.konu);
    const out = { ustalik: Object.assign({}, koc.ustalik), aktif: n.aktif, sayac: n.sayac };
    if (koc.konu) out.konu = koc.konu;
    return out;
  }

  function act(koc, eylem, veri, konular) {
    const liste = konularAl(konular);
    const k = normalize(koc, liste);

    if (KONU_EYLEMLER.has(eylem) && TOPIC) {
      if (eylem === 'konuAnlamadim' && k.konu && k.konu.evre === 'soru' && !k.konu.soru && k.aktif) {
        return anlamadim(k, liste);
      }
      const yeni = TOPIC.act(k, eylem, veri, liste);
      return topicSonucuUygula(yeni, k.aktif, liste);
    }

    switch (eylem) {
      case 'basla': return basla(k, veri);
      case 'cevapla': return cevapla(k, veri, liste);
      case 'anlamadim': return anlamadim(k, liste);
      case 'yeniSoru': return yeniSoru(k, liste);
      case 'bitir': return { ustalik: k.ustalik, aktif: null, sayac: k.sayac };
      default: return k;
    }
  }

  // Durumu ilerletir ve önceki/sonraki farktan SRS olaylarını türetir (Eğitim Koçu ile aynı olay biçimi).
  function actWithEvents(koc, eylem, veri, konular) {
    const liste = konularAl(konular);
    const once = normalize(koc, liste);
    const state = act(once, eylem, veri, liste);
    const srsEvents = [];
    const mc = eylem === 'sec';
    if (!mc && eylem !== 'cevapla') return { state, srsEvents };

    const o = mc ? once.konu && once.konu.soru : once.aktif;
    const s = mc ? state.konu && state.konu.soru : state.aktif;
    if (!o || !s) return { state, srsEvents };
    const konu = konuBul(liste, mc ? once.konu.id : o.konu);
    const key = mc ? 'k:' + konu.id : uygKey(o);
    const ust = state.ustalik[key];

    if (s.cozuldu && !o.cozuldu) {
      if (konu && !o.yardimli && M.ustalik(ust) === 'usta') {
        srsEvents.push({ tur: 'konuTamam', konuId: 'mat-' + konu.id, dersId: 'matematik', ad: konu.ad });
      }
      return { state, srsEvents };
    }
    if (s.yanlis <= o.yanlis) return { state, srsEvents };

    if (mc) {
      const i = TOPIC.mcIndeks(konu, o.no);
      const q = konu.sorular[i];
      srsEvents.push({
        tur: 'yanlisSoru',
        key: 'mat|' + konu.id + '|' + i,
        ders: 'Matematik',
        soru: '[' + konu.ad + '] ' + q.soru,
        bilgi: 'Doğru cevap: ' + q.secenekler[q.dogru].metin
      });
    }
    const yid = o.yardimli ? null : ust.son[ust.son.length - 1].yanilgiId;
    if (yid && M.yanilgiSayisi(ust, yid) >= 2) {
      const t = mc ? null : G.get(o.sablon);
      const y = (konu && konu.yanilgilar.find((x) => x.id === yid)) || (t && t.yanilgilar && t.yanilgilar[yid]);
      const ad = konu ? konu.ad : t.ad;
      if (y) srsEvents.push({
        tur: 'zayifKavram',
        card: {
          id: 'mat-y|' + key + '|' + yid,
          on: '[' + ad + '] Şu hatayı önlemek için neye dikkat etmelisin: ' + y.ad + '?',
          arka: y.hatirlatma + (y.neden ? ' (Neden yanlış: ' + y.neden + ')' : ''),
          etiket: 'Matematik Koçu · ' + ad
        }
      });
    }
    return { state, srsEvents };
  }

  // 1-3-7 takvimine henüz girmemiş ilk konu
  function siradakiKonu(topics, konular) {
    return konularAl(konular).find((k) => !(duz(topics) && topics['mat-' + k.id])) || null;
  }

  // ---- HTML ----
  // Düz metindeki $…$ matematik parçalarını KaTeX'e verir; yoksa ham \frac kalıbını destekler.
  function satir(metin, esc) {
    const s = String(metin);
    if (s.indexOf('$') !== -1 && MATH.rich) return MATH.rich(s, esc);
    const re = /-?\\frac\{-?\d+\}\{\d+\}/g;
    let out = '', son = 0, m;
    while ((m = re.exec(s))) {
      out += esc(s.slice(son, m.index)) + MATH.html(m[0]);
      son = m.index + m[0].length;
    }
    return out + esc(s.slice(son));
  }

  const satirlar = (metin, esc) => String(metin).split('\n').map((l) => '<p>' + satir(l, esc) + '</p>').join('');

  function sablonKarti(a, soru, esc, konuObj, k) {
    const t = G.get(a.sablon);
    const ornek = t.girdiOrnek || '3/4';
    const baslik = konuObj
      ? esc(konuObj.ad) + ' <small>' + (konuObj.ad !== t.ad ? esc(t.ad) + ' · ' : '') + 'zorluk ' + esc(a.zorluk) + '</small>'
      : esc(t.ad) + ' <small>zorluk ' + esc(a.zorluk) + '</small>';
    let html = '<section class="koc"><h3>' + baslik + '</h3>' +
      (soru.soruMetin ? '<div class="koc-soru-metin">' + satirlar(soru.soruMetin, esc) + '</div>' : '<div class="koc-soru">' + MATH.html(soru.soruLatex) + '</div>') +
      '<div class="koc-btns"><button class="ghost" data-act="kagit" data-id="' + esc(['s', a.sablon, a.zorluk, a.tohum].join('|')) + '">İşlem kâğıdı</button></div>';
    if (!a.cozuldu) {
      html += '<input type="text" inputmode="text" autocomplete="off" id="koc-girdi" placeholder="Cevabın (ör. ' + esc(ornek) + ')" aria-label="Cevap">' +
        '<div class="koc-btns"><button data-koc="cevapla">Cevapla</button>' +
        '<button class="ghost" data-koc="' + (konuObj ? 'konuAnlamadim' : 'anlamadim') + '">Anlamadım</button>';
      if (konuObj) {
        html += '<button class="ghost" data-koc="ozetGoster">Özet</button>' +
          '<button class="ghost" data-koc="sonraki">' + (a.yardimli ? 'Sıradaki soru' : 'Başka soru') + '</button>' +
          '<button class="ghost" data-koc="konuKapat">Konulara dön</button>';
      } else {
        html += '<button class="ghost" data-koc="yeniSoru">' + (a.yardimli ? 'Yeni soru' : 'Başka soru') + '</button>' +
          '<button class="ghost" data-koc="bitir">Bitir</button>';
      }
      html += '</div>';
    }
    const gosterMesaj = a.mesaj || (k && k.konu && k.konu.mesaj);
    if (gosterMesaj) html += '<div class="koc-mesaj" role="status">' + satirlar(gosterMesaj.metin, esc) + '</div>';
    if (a.cozuldu) {
      const mesajAdimMi = gosterMesaj && gosterMesaj.tur === 'adim';
      if (!mesajAdimMi) html += '<div class="koc-cozum"><b>Çözüm</b>' + satirlar(soru.adimlar.join('\n'), esc) + '</div>';
      html += '<div class="koc-btns"><button data-koc="' + (konuObj ? 'sonraki' : 'yeniSoru') + '">' + (konuObj ? 'Sıradaki soru' : 'Yeni soru') + '</button>' +
        '<button class="ghost" data-koc="' + (konuObj ? 'konuKapat' : 'bitir') + '">' + (konuObj ? 'Konulara dön' : 'Bitir') + '</button></div>';
    }
    return html + '</section>';
  }

  function view(koc, esc, konular) {
    const liste = konularAl(konular);
    const k = normalize(koc, liste);
    let a = k.aktif, soru = null;
    if (a) { try { soru = sorusu(a); } catch (e) { a = null; } }

    let html = '<section class="koc"><h2>Matematik Koçu</h2>' +
      '<p class="muted">Konu seç veya alıştırma çöz; takıldığında ipucu iste, koç seni adım adım yönlendirsin.</p></section>';

    if (k.konu && TOPIC_VIEW) {
      if (k.konu.evre === 'soru' && !k.konu.soru && a && soru) {
        const konuObj = konuBul(liste, k.konu.id);
        return html + sablonKarti(a, soru, esc, konuObj, k);
      }
      return html + TOPIC_VIEW.view(k, liste, esc);
    }

    if (TOPIC_VIEW) html += TOPIC_VIEW.view(k, liste, esc);
    else if (!liste.length) html += '<section class="koc"><p class="muted">Henüz kitaptan konu eklenmedi.</p></section>';

    html += '<section class="koc"><h3>Alıştırma</h3>' + G.list().map((t) => {
      const durum = USTALIK_AD[M.ustalik(k.ustalik[sKey(t.id)])];
      return '<div class="row"><button data-koc="basla" data-sablon="' + esc(t.id) + '">' + esc(t.ad) + '</button>' +
        '<small class="muted">' + esc(durum) + '</small></div>';
    }).join('') + '</section>';

    if (a && soru) html += sablonKarti(a, soru, esc, null, k);
    return html;
  }

  const api = { normalize, view, act, actWithEvents, siradakiKonu };
  root.AGS_KOC_UI = api;
  if (node) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
