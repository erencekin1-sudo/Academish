/* Matematik Koçu konu akışı — saf durum işlemleri. DOM yok, Node testinden de yüklenir. */
(function (root) {
  'use strict';
  const node = typeof module !== 'undefined';
  const M = node ? require('./engine/mastery.js') : root.AGS_KOC_MASTERY;
  const COACH = node ? require('./engine/coach.js') : root.AGS_KOC_COACH;
  const RNG = node ? require('./engine/rng.js') : root.AGS_KOC_RNG;

  const EVRELER = ['giris', 'anlatim', 'soru'];
  const kKey = (id) => 'k:' + id;
  const duz = (x) => x !== null && typeof x === 'object' && !Array.isArray(x);
  const tamSayi = (x, min) => typeof x === 'number' && Number.isInteger(x) && x >= min && Number.isSafeInteger(x);

  function konuBul(konular, id) {
    if (!Array.isArray(konular) || typeof id !== 'string') return null;
    return konular.find((k) => duz(k) && k.id === id) || null;
  }

  function mcIndeks(konu, no) {
    const mc = Array.isArray(konu.sorular) ? konu.sorular : [];
    if (!mc.length) return -1;
    const tip = Array.isArray(konu.soruTipleri) ? konu.soruTipleri : [];
    const adim = tip.length > 0 ? Math.floor(no / 2) : no;
    return ((adim % mc.length) + mc.length) % mc.length;
  }

  function mcSoruBul(konu, no) {
    const i = mcIndeks(konu, no);
    return i >= 0 ? konu.sorular[i] : null;
  }

  function siralamaUret(no, uzunluk) {
    const indeksler = Array.from({ length: uzunluk }, (_, i) => i);
    return RNG.create((no + 1) >>> 0).shuffle(indeksler);
  }

  function gecerliPermutasyon(arr, uzunluk) {
    if (!Array.isArray(arr) || arr.length !== uzunluk) return false;
    const gorulen = new Set();
    for (let i = 0; i < arr.length; i++) {
      const v = arr[i];
      if (!Number.isInteger(v) || v < 0 || v >= uzunluk || gorulen.has(v)) return false;
      gorulen.add(v);
    }
    return true;
  }

  function normalizeSoru(s, konu) {
    if (!duz(s) || !Array.isArray(konu.sorular) || !konu.sorular.length) return null;
    const no = tamSayi(s.no, 0) ? s.no : 0;
    const q = mcSoruBul(konu, no);
    if (!q || !Array.isArray(q.secenekler) || !q.secenekler.length) return null;
    const n = q.secenekler.length;
    const siralama = gecerliPermutasyon(s.siralama, n) ? s.siralama.slice() : siralamaUret(no, n);
    const dogruKonum = siralama.indexOf(q.dogru);
    const elenenSet = new Set();
    if (Array.isArray(s.elenen)) {
      s.elenen.forEach((v) => {
        if (Number.isInteger(v) && v >= 0 && v < n && v !== dogruKonum) elenenSet.add(v);
      });
    }
    // En az bir seçenek (doğru olan) açık kalsın.
    const elenen = Array.from(elenenSet).slice(0, Math.max(0, n - 1));
    return {
      no,
      siralama,
      elenen,
      yanlis: tamSayi(s.yanlis, 0) ? s.yanlis : 0,
      anlamadim: tamSayi(s.anlamadim, 0) ? s.anlamadim : 0,
      cozuldu: s.cozuldu === true,
      yardimli: s.yardimli === true
    };
  }

  function normalizeKonu(k, konular) {
    if (!duz(k) || typeof k.id !== 'string') return null;
    const konu = konuBul(konular, k.id);
    if (!konu) return null;
    if (!EVRELER.includes(k.evre)) return null;
    const maxAdim = Array.isArray(konu.anlatim) && konu.anlatim.length > 0 ? konu.anlatim.length - 1 : 0;
    const maxOrnek = Array.isArray(konu.calisilmisOrnekler) && konu.calisilmisOrnekler.length > 0 ? konu.calisilmisOrnekler.length - 1 : 0;
    const adim = tamSayi(k.adim, 0) ? Math.min(k.adim, maxAdim) : 0;
    const ornek = tamSayi(k.ornek, 0) ? Math.min(k.ornek, maxOrnek) : 0;
    let mesaj = null;
    if (duz(k.mesaj) && typeof k.mesaj.tur === 'string' && typeof k.mesaj.metin === 'string') {
      mesaj = { tur: k.mesaj.tur, metin: k.mesaj.metin };
    }
    const soru = k.evre === 'soru' ? normalizeSoru(k.soru, konu) : null;
    return {
      id: konu.id,
      evre: k.evre,
      adim,
      ornek,
      anlamadim: tamSayi(k.anlamadim, 0) ? k.anlamadim : 0,
      mesaj,
      soru
    };
  }

  function onkosulEksik(koc, konu, konular) {
    if (!duz(konu) || !Array.isArray(konu.onkosullar)) return [];
    const ustalik = duz(koc) && duz(koc.ustalik) ? koc.ustalik : {};
    const out = [];
    konu.onkosullar.forEach((id) => {
      const p = konuBul(konular, id);
      if (!p || p.id === konu.id) return;
      const u = M.ustalik(ustalik[kKey(p.id)]);
      if (u !== 'orta' && u !== 'usta') out.push(p);
    });
    return out;
  }

  function sonrakiSoruAc(ustalik, sayac, konu) {
    const mcVar = Array.isArray(konu.sorular) && konu.sorular.length > 0;
    const tipVar = Array.isArray(konu.soruTipleri) && konu.soruTipleri.length > 0;
    if (!mcVar && !tipVar) return null;

    const no = sayac;
    const mcSec = mcVar && (!tipVar || no % 2 === 0);
    if (mcSec) {
      const q = mcSoruBul(konu, no);
      return {
        ustalik,
        aktif: null,
        sayac: sayac + 1,
        konu: {
          id: konu.id,
          evre: 'soru',
          adim: 0,
          ornek: 0,
          anlamadim: 0,
          mesaj: null,
          soru: {
            no,
            siralama: siralamaUret(no, q.secenekler.length),
            elenen: [],
            yanlis: 0,
            anlamadim: 0,
            cozuldu: false,
            yardimli: false
          }
        }
      };
    }

    // Şablonlu soru: aktif alanını ui.js'in doldurması için sablon/konu ipucuyla bırakılır
    const tip = konu.soruTipleri[Math.floor(no / 2) % konu.soruTipleri.length] || konu.soruTipleri[0];
    return {
      ustalik,
      aktif: null,
      sayac: sayac + 1,
      konu: {
        id: konu.id,
        evre: 'soru',
        adim: 0,
        ornek: 0,
        anlamadim: 0,
        mesaj: null,
        soru: null,
        _istenenSablon: tip.sablon,
        _zorlukAralik: tip.zorluk
      }
    };
  }

  function formatOrnek(o) {
    const satirlar = ['Örnek: ' + o.soru];
    o.adimlar.forEach((a) => satirlar.push(a));
    satirlar.push('Cevap: ' + o.cevap);
    return satirlar.join('\n');
  }

  function hamleMesajiMC(tur, konu, q, yanilgiId) {
    const ipuclari = Array.isArray(konu.ipuclari) ? konu.ipuclari : [];
    if (tur === 'ipucu1') return 'İpucu: ' + (ipuclari[0] || konu.ozet);
    if (tur === 'ipucu2') return 'Bir ipucu daha: ' + (ipuclari[1] || ipuclari[0] || konu.ozet);
    if (tur === 'adim') return 'Adım adım çözüm:\n' + (q && Array.isArray(q.cozum) ? q.cozum.join('\n') : konu.ozet);
    if (tur === 'yanilgiHatirlatma') {
      const y = Array.isArray(konu.yanilgilar) ? konu.yanilgilar.find((x) => x && x.id === yanilgiId) : null;
      const hat = y && typeof y.hatirlatma === 'string' && y.hatirlatma.trim() ? y.hatirlatma.trim() + ' ' : '';
      return hat + (ipuclari[1] ? 'Bir de şuna bak: ' + ipuclari[1] : konu.ozet);
    }
    return 'Konuyu kısaca toparlayalım: ' + konu.ozet;
  }

  function normalizeKoc(koc, konular) {
    if (!duz(koc)) return { ustalik: {}, aktif: null, sayac: 0, konu: null };
    return {
      ustalik: duz(koc.ustalik) ? Object.assign({}, koc.ustalik) : {},
      aktif: koc.aktif || null,
      sayac: tamSayi(koc.sayac, 0) ? koc.sayac : 0,
      konu: normalizeKonu(koc.konu, konular)
    };
  }

  function act(koc, eylem, veri, konular) {
    const k = normalizeKoc(koc, konular);
    const liste = Array.isArray(konular) ? konular : [];
    const suAn = k.konu;
    const konu = suAn ? konuBul(liste, suAn.id) : null;

    if (eylem === 'konuAc') {
      const hedefId = duz(veri) ? (typeof veri.id === 'string' ? veri.id : veri.konu) : undefined;
      const hedef = konuBul(liste, hedefId);
      if (!hedef) return k;
      return {
        ustalik: k.ustalik,
        aktif: null,
        sayac: k.sayac,
        konu: { id: hedef.id, evre: 'giris', adim: 0, ornek: 0, anlamadim: 0, mesaj: null, soru: null }
      };
    }

    if (eylem === 'konuBasla') {
      const hedefId = duz(veri) && (typeof veri.id === 'string' || typeof veri.konu === 'string')
        ? (veri.id || veri.konu)
        : (suAn ? suAn.id : undefined);
      const hedef = konuBul(liste, hedefId);
      if (!hedef) return k;
      return {
        ustalik: k.ustalik,
        aktif: null,
        sayac: k.sayac,
        konu: { id: hedef.id, evre: 'anlatim', adim: 0, ornek: 0, anlamadim: 0, mesaj: null, soru: null }
      };
    }

    if (eylem === 'konuKapat') {
      if (!suAn) return k;
      return { ustalik: k.ustalik, aktif: null, sayac: k.sayac, konu: null };
    }

    if (!suAn || !konu) return k;

    if (eylem === 'anlatimGit') {
      if (suAn.evre !== 'anlatim') return k;
      const yon = duz(veri) && (veri.yon === 1 || veri.yon === -1) ? veri.yon : 0;
      const maxAdim = Math.max(0, (konu.anlatim ? konu.anlatim.length : 1) - 1);
      const yeniAdim = Math.max(0, Math.min(maxAdim, suAn.adim + yon));
      return {
        ustalik: k.ustalik,
        aktif: null,
        sayac: k.sayac,
        konu: Object.assign({}, suAn, { adim: yeniAdim, mesaj: null })
      };
    }

    if (eylem === 'ornekGoster') {
      const ornekler = Array.isArray(konu.calisilmisOrnekler) ? konu.calisilmisOrnekler : [];
      if (!ornekler.length) {
        return {
          ustalik: k.ustalik,
          aktif: k.aktif,
          sayac: k.sayac,
          konu: Object.assign({}, suAn, { mesaj: { tur: 'ornek', metin: konu.ozet } })
        };
      }
      const o = ornekler[suAn.ornek % ornekler.length];
      return {
        ustalik: k.ustalik,
        aktif: k.aktif,
        sayac: k.sayac,
        konu: Object.assign({}, suAn, {
          ornek: (suAn.ornek + 1) % ornekler.length,
          mesaj: { tur: 'ornek', metin: formatOrnek(o) }
        })
      };
    }

    if (eylem === 'ozetGoster') {
      return {
        ustalik: k.ustalik,
        aktif: k.aktif,
        sayac: k.sayac,
        konu: Object.assign({}, suAn, { mesaj: { tur: 'ozet', metin: konu.ozet } })
      };
    }

    if (eylem === 'alistirma' || eylem === 'sonraki') {
      const acilan = sonrakiSoruAc(k.ustalik, k.sayac, konu);
      return acilan || k;
    }

    if (eylem === 'sec') {
      if (suAn.evre !== 'soru' || !suAn.soru || suAn.soru.cozuldu) return k;
      const s = suAn.soru;
      const idx = duz(veri) ? veri.index : undefined;
      if (!Number.isInteger(idx) || idx < 0 || idx >= s.siralama.length) return k;
      if (s.elenen.includes(idx)) return k;

      const q = mcSoruBul(konu, s.no);
      const secenekIdx = s.siralama[idx];
      const secenek = q.secenekler[secenekIdx];
      const key = kKey(konu.id);
      const yeniUstalik = Object.assign({}, k.ustalik);

      if (secenekIdx === q.dogru) {
        let ust = k.ustalik[key];
        if (!s.yardimli) {
          ust = M.record(ust, { ok: true });
          yeniUstalik[key] = ust;
        }
        const bitti = !s.yardimli && M.ustalik(ust) === 'usta';
        const mesaj = bitti
          ? { tur: 'konuTamam', metin: 'Tebrikler, ' + konu.ad + ' konusunda ustalaştın! Konu 1-3-7 tekrar takvimine eklendi.' }
          : {
              tur: 'yeniSoru',
              metin: s.yardimli
                ? 'Doğru! Çözümü gördüğün için bu soru ustalığa sayılmadı; sıradaki soruya geçebilirsin.'
                : 'Doğru, aferin! İstersen sıradaki soruya geçebilirsin.'
            };
        return {
          ustalik: yeniUstalik,
          aktif: null,
          sayac: k.sayac,
          konu: Object.assign({}, suAn, {
            mesaj,
            soru: Object.assign({}, s, { cozuldu: true })
          })
        };
      }

      // Yanlış şık
      const yanilgiId = typeof secenek.yanilgi === 'string' && secenek.yanilgi ? secenek.yanilgi : null;
      let ust = k.ustalik[key];
      if (!s.yardimli) {
        ust = M.record(ust, { ok: false, yanilgiId });
        yeniUstalik[key] = ust;
      }
      const yanlis = s.yanlis + 1;
      const tur = COACH.nextMove({
        olay: 'yanlis',
        yanlisSayisi: yanlis,
        yanilgiTekrar: (!s.yardimli && yanilgiId) ? M.yanilgiSayisi(ust, yanilgiId) : 0
      });
      const metin = hamleMesajiMC(tur, konu, q, yanilgiId);
      return {
        ustalik: yeniUstalik,
        aktif: null,
        sayac: k.sayac,
        konu: Object.assign({}, suAn, {
          mesaj: { tur, metin },
          soru: Object.assign({}, s, {
            elenen: s.elenen.concat([idx]),
            yanlis,
            yardimli: s.yardimli || tur === 'adim'
          })
        })
      };
    }

    if (eylem === 'konuAnlamadim') {
      const gecerliOnkosuller = (konu.onkosullar || [])
        .map((id) => konuBul(liste, id))
        .filter((p) => p && p.id !== konu.id);
      const onkosulVar = gecerliOnkosuller.length > 0;

      if (suAn.evre === 'soru' && suAn.soru) {
        const s = suAn.soru;
        const n = s.anlamadim + 1;
        const tur = COACH.nextMove({ olay: 'anlamadim', anlamadimSayisi: n, onkosulVar });
        if (tur === 'onkosulaDon' && onkosulVar) {
          return {
            ustalik: k.ustalik,
            aktif: null,
            sayac: k.sayac,
            konu: { id: gecerliOnkosuller[0].id, evre: 'giris', adim: 0, ornek: 0, anlamadim: 0, mesaj: null, soru: null }
          };
        }
        const q = mcSoruBul(konu, s.no);
        return {
          ustalik: k.ustalik,
          aktif: null,
          sayac: k.sayac,
          konu: Object.assign({}, suAn, {
            mesaj: { tur, metin: hamleMesajiMC(tur, konu, q, null) },
            soru: Object.assign({}, s, {
              anlamadim: n,
              yardimli: s.yardimli || tur === 'adim'
            })
          })
        };
      }

      // Anlatım evresinde Anlamadım merdiveni
      const n = suAn.anlamadim + 1;
      const tur = COACH.nextMove({ olay: 'anlamadim', anlamadimSayisi: n, onkosulVar });
      if (tur === 'onkosulaDon' && onkosulVar) {
        return {
          ustalik: k.ustalik,
          aktif: null,
          sayac: k.sayac,
          konu: { id: gecerliOnkosuller[0].id, evre: 'giris', adim: 0, ornek: 0, anlamadim: 0, mesaj: null, soru: null }
        };
      }
      const ornekler = Array.isArray(konu.calisilmisOrnekler) ? konu.calisilmisOrnekler : [];
      const metin = tur === 'adim' && ornekler.length
        ? formatOrnek(ornekler[0])
        : 'Konuyu kısaca toparlayalım: ' + konu.ozet;
      return {
        ustalik: k.ustalik,
        aktif: k.aktif,
        sayac: k.sayac,
        konu: Object.assign({}, suAn, { anlamadim: n, mesaj: { tur, metin } })
      };
    }

    return k;
  }

  const api = { normalizeKonu, onkosulEksik, act, kKey, mcIndeks };
  root.AGS_KOC_TOPIC = api;
  if (node) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
