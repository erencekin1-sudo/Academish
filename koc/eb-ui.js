/* Eğitim Bilimleri Koçu — saf durum işlemleri + HTML üretimi. DOM yok, Node testinden de yüklenir. */
(function (root) {
  'use strict';
  const node = typeof module !== 'undefined';
  const M = node ? require('./engine/mastery.js') : root.AGS_KOC_MASTERY;
  const COACH = node ? require('./engine/coach.js') : root.AGS_KOC_COACH;
  const RNG = node ? require('./engine/rng.js') : root.AGS_KOC_RNG;
  const MATH = node ? require('./math.js') : root.AGS_KOC_MATH;

  const USTALIK_AD = { yeni: 'yeni', zayif: 'zayıf', orta: 'orta', usta: 'usta' };
  const HARFLER = ['A', 'B', 'C', 'D', 'E'];
  const SEKMELER = ['dersler', 'unite', 'deneme', 'ek'];
  const EVRELER = ['giris', 'anlatim', 'alistirma'];
  const TEST_TURLERI = ['konuTesti', 'unite', 'deneme', 'ek'];
  const EK_NOT = 'Ek soru: Cevap yayınevinin anahtarındandır, konu kitabıyla doğrulanmadı.';
  const DERS_ETIKET = { mevzuat: 'Mevzuat', 'turk-milli-egitim-sistemi': 'Türk Millî Eğitim Sistemi', diger: 'Diğer' };
  // Koç dersi → uygulamadaki ana ders (Dersler sekmesi ve günlük plan kulvarı bununla eşleşir)
  const MEVZUAT_DERSLERI = ['tc-anayasasi', 'kanun-1739-metk', 'kanun-222-ilkogretim', 'kanun-7528-omk'];
  const anaDers = (dersId) => (dersId === 'mevzuat' || MEVZUAT_DERSLERI.includes(dersId) ? 'mevzuat' : 'egitim-bilimleri');
  const ebKey = (konuId) => 'eb:' + konuId;
  const sureMetni = (sn) => Math.floor(sn / 60) + ' dk ' + (sn % 60) + ' sn';

  const duz = (x) => x !== null && typeof x === 'object' && !Array.isArray(x);
  const tamSayi = (x, min) => typeof x === 'number' && Number.isInteger(x) && x >= min && Number.isSafeInteger(x);
  const bugunStr = () => {
    const d = new Date();
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  };

  function veriAl(data) {
    const src = duz(data) ? data : (duz(root.AGS_KOC_EB_DATA) ? root.AGS_KOC_EB_DATA : {});
    return {
      dersler: Array.isArray(src.dersler) ? src.dersler : [],
      konular: Array.isArray(src.konular) ? src.konular : [],
      uniteTestleri: Array.isArray(src.uniteTestleri) ? src.uniteTestleri : [],
      denemeler: Array.isArray(src.denemeler) ? src.denemeler : [],
      ekHavuz: Array.isArray(src.ekHavuz) ? src.ekHavuz : []
    };
  }

  const dersBul = (d, id) => (typeof id === 'string' ? d.dersler.find((x) => duz(x) && x.id === id) || null : null);
  const konuBul = (d, id) => (typeof id === 'string' ? d.konular.find((x) => duz(x) && x.id === id) || null : null);
  const uniteBul = (d, id) => (typeof id === 'string' ? d.uniteTestleri.find((x) => duz(x) && x.id === id) || null : null);
  const denemeBul = (d, id) => (typeof id === 'string' ? d.denemeler.find((x) => duz(x) && x.id === id) || null : null);

  const alistirmaSorulari = (konu) => (Array.isArray(konu.sorular) ? konu.sorular.filter((s) => duz(s) && s.rol === 'alistirma') : []);
  const konuTestiSorulari = (konu) => (Array.isArray(konu.sorular) ? konu.sorular.filter((s) => duz(s) && s.rol === 'konuTesti') : []);

  function yanilgiBul(konu, id) {
    if (!konu || !Array.isArray(konu.yanilgilar) || typeof id !== 'string') return null;
    return konu.yanilgilar.find((y) => duz(y) && y.id === id) || null;
  }

  function kavramBul(konu, id) {
    if (!konu || !Array.isArray(konu.kavramlar) || typeof id !== 'string') return null;
    return konu.kavramlar.find((k) => duz(k) && k.id === id) || null;
  }

  function testHedefBul(d, tur, hedefId) {
    if (tur === 'konuTesti') {
      const k = konuBul(d, hedefId);
      if (!k) return null;
      const sorular = konuTestiSorulari(k);
      if (!sorular.length) return null;
      return { tur, id: k.id, ad: k.ad + ' — Konu Testi', dersId: k.dersId, konu: k, sorular, sureDk: null };
    }
    if (tur === 'unite') {
      const u = uniteBul(d, hedefId);
      if (!u || !Array.isArray(u.sorular) || !u.sorular.length) return null;
      return { tur, id: u.id, ad: u.ad, dersId: u.dersId, konu: null, sorular: u.sorular, sureDk: null };
    }
    if (tur === 'ek') {
      const t = d.ekHavuz.find((x) => duz(x) && x.id === hedefId);
      if (!t || !Array.isArray(t.sorular) || !t.sorular.length) return null;
      return { tur, id: t.id, ad: t.ad, dersId: null, konu: null, sorular: t.sorular, sureDk: null };
    }
    if (tur === 'deneme') {
      const dn = denemeBul(d, hedefId);
      if (!dn || !Array.isArray(dn.sorular) || !dn.sorular.length) return null;
      return { tur, id: dn.id, ad: dn.ad, dersId: null, konu: null, sorular: dn.sorular, sureDk: dn.sureDk || 40, mevzuatSayisi: tamSayi(dn.mevzuatSayisi, 0) ? dn.mevzuatSayisi : 0 };
    }
    return null;
  }

  // Şık sırası soru kimliğinden türeyen sabit tohumla karışır (alıştırma, konu/ünite testi, deneme aynı sırayı görür).
  function idTohum(id) {
    let h = 2166136261;
    const t = String(id);
    for (let i = 0; i < t.length; i++) { h ^= t.charCodeAt(i); h = Math.imul(h, 16777619); }
    return (h >>> 0) + 1;
  }

  function siralamaUret(q) {
    const n = Array.isArray(q.secenekler) ? q.secenekler.length : 0;
    const indeksler = Array.from({ length: n }, (_, i) => i);
    if (q.siralamaSabit) return indeksler;
    return RNG.create(idTohum(q.id)).shuffle(indeksler);
  }

  // Gösterimdeki harf: özgün şık indeksinin karışık sıradaki konumu.
  const harfAl = (q, secIdx) => HARFLER[siralamaUret(q).indexOf(secIdx)] || '';

  function gecerliPermutasyon(arr, uzunluk) {
    if (!Array.isArray(arr) || arr.length !== uzunluk) return false;
    const seen = new Set();
    for (let i = 0; i < arr.length; i++) {
      const v = arr[i];
      if (!Number.isInteger(v) || v < 0 || v >= uzunluk || seen.has(v)) return false;
      seen.add(v);
    }
    return true;
  }

  function bos() {
    return {
      sekme: 'dersler',
      ustalik: {},
      konuTestSonuc: {},
      uniteTestSonuc: {},
      denemeSonuc: {},
      sayac: 0,
      aktifKonu: null,
      aktifTest: null
    };
  }

  function normalizeSoru(s, konu) {
    if (!duz(s)) return null;
    const havuz = alistirmaSorulari(konu);
    if (!havuz.length) return null;
    const no = tamSayi(s.no, 0) ? s.no : 0;
    const q = havuz[no % havuz.length];
    const n = q.secenekler.length;
    const siralama = q.siralamaSabit
      ? Array.from({ length: n }, (_, i) => i)
      : (gecerliPermutasyon(s.siralama, n) ? s.siralama.slice() : siralamaUret(q));
    const dogruPos = siralama.indexOf(q.dogru);
    const elenenSet = new Set();
    if (Array.isArray(s.elenen)) {
      s.elenen.forEach((v) => {
        if (Number.isInteger(v) && v >= 0 && v < n && v !== dogruPos) elenenSet.add(v);
      });
    }
    return {
      no,
      siralama,
      elenen: Array.from(elenenSet).slice(0, Math.max(0, n - 1)),
      yanlis: tamSayi(s.yanlis, 0) ? s.yanlis : 0,
      anlamadim: tamSayi(s.anlamadim, 0) ? s.anlamadim : 0,
      cozuldu: s.cozuldu === true,
      yardimli: s.yardimli === true
    };
  }

  function normalizeMesaj(m) {
    if (!duz(m) || typeof m.tur !== 'string' || typeof m.metin !== 'string') return null;
    const out = { tur: m.tur, metin: m.metin };
    if (typeof m.yanilgiAd === 'string') out.yanilgiAd = m.yanilgiAd;
    if (Number.isInteger(m.hedefAdim) && m.hedefAdim >= 0) out.hedefAdim = m.hedefAdim;
    return out;
  }

  function normalizeAktifKonu(ak, d) {
    if (!duz(ak) || typeof ak.id !== 'string') return null;
    const konu = konuBul(d, ak.id);
    if (!konu || !EVRELER.includes(ak.evre)) return null;
    const maxAdim = Math.max(0, (Array.isArray(konu.anlatim) ? konu.anlatim.length : 1) - 1);
    const maxOrnek = Math.max(0, (Array.isArray(konu.calisilmisOrnekler) ? konu.calisilmisOrnekler.length : 1) - 1);
    const soru = ak.evre === 'alistirma' ? normalizeSoru(ak.soru, konu) : null;
    return {
      id: konu.id,
      evre: (ak.evre === 'alistirma' && !soru) ? 'anlatim' : ak.evre,
      adim: tamSayi(ak.adim, 0) ? Math.min(ak.adim, maxAdim) : 0,
      ornek: tamSayi(ak.ornek, 0) ? Math.min(ak.ornek, maxOrnek) : 0,
      anlamadim: tamSayi(ak.anlamadim, 0) ? ak.anlamadim : 0,
      kavramAcik: ak.kavramAcik === true,
      mesaj: normalizeMesaj(ak.mesaj),
      soru
    };
  }

  function normalizeAktifTest(at, d) {
    if (!duz(at) || !TEST_TURLERI.includes(at.tur) || typeof at.hedefId !== 'string') return null;
    const hedef = testHedefBul(d, at.tur, at.hedefId);
    if (!hedef) return null;
    const cevaplar = {};
    if (duz(at.cevaplar)) {
      Object.keys(at.cevaplar).forEach((k) => {
        const i = Number(k);
        const v = at.cevaplar[k];
        if (Number.isInteger(i) && i >= 0 && i < hedef.sorular.length) {
          const n = hedef.sorular[i].secenekler.length;
          if (Number.isInteger(v) && v >= 0 && v < n) cevaplar[i] = v;
        }
      });
    }
    const idx = tamSayi(at.idx, 0) ? Math.min(at.idx, hedef.sorular.length - 1) : 0;
    return {
      tur: at.tur,
      hedefId: hedef.id,
      idx,
      cevaplar,
      baslangicMs: (typeof at.baslangicMs === 'number' && Number.isFinite(at.baslangicMs) && at.baslangicMs >= 0) ? at.baslangicMs : 0,
      bitti: at.bitti === true,
      sadeceYanlis: at.sadeceYanlis === true
    };
  }

  function normalize(state, data) {
    const d = veriAl(data);
    if (!duz(state)) return bos();
    // Soru verisi sonradan yüklenir; o ana dek yarım iş doğrulanamaz, silinmeden olduğu gibi taşınır
    const veriYok = !duz(data) && !duz(root.AGS_KOC_EB_DATA);
    const ham = (x) => (duz(x) ? x : null);
    const ustalik = {};
    if (duz(state.ustalik)) {
      Object.keys(state.ustalik).forEach((k) => {
        if (/^eb:/.test(k) && k !== '__proto__' && duz(state.ustalik[k])) {
          ustalik[k] = M.normalize(state.ustalik[k]);
        }
      });
    }
    const konuTestSonuc = {};
    if (duz(state.konuTestSonuc)) {
      Object.keys(state.konuTestSonuc).forEach((k) => {
        const v = state.konuTestSonuc[k];
        if (k !== '__proto__' && duz(v) && Number.isFinite(v.toplam)) konuTestSonuc[k] = Object.assign({}, v);
      });
    }
    const uniteTestSonuc = {};
    if (duz(state.uniteTestSonuc)) {
      Object.keys(state.uniteTestSonuc).forEach((k) => {
        const v = state.uniteTestSonuc[k];
        if (k !== '__proto__' && duz(v) && Number.isFinite(v.toplam)) uniteTestSonuc[k] = Object.assign({}, v);
      });
    }
    const denemeSonuc = {};
    if (duz(state.denemeSonuc)) {
      Object.keys(state.denemeSonuc).forEach((k) => {
        const v = state.denemeSonuc[k];
        if (k !== '__proto__' && duz(v) && Number.isFinite(v.toplam)) denemeSonuc[k] = Object.assign({}, v);
      });
    }
    return {
      sekme: SEKMELER.includes(state.sekme) ? state.sekme : 'dersler',
      ustalik,
      konuTestSonuc,
      uniteTestSonuc,
      denemeSonuc,
      sayac: tamSayi(state.sayac, 0) ? state.sayac : 0,
      aktifKonu: veriYok ? ham(state.aktifKonu) : normalizeAktifKonu(state.aktifKonu, d),
      aktifTest: veriYok ? ham(state.aktifTest) : normalizeAktifTest(state.aktifTest, d)
    };
  }

  function onkosulEksik(st, konu, data) {
    const d = veriAl(data);
    if (!duz(konu) || !Array.isArray(konu.onkosullar)) return [];
    const ustalik = duz(st) && duz(st.ustalik) ? st.ustalik : {};
    const out = [];
    konu.onkosullar.forEach((id) => {
      const p = konuBul(d, id);
      if (!p || p.id === konu.id) return;
      const u = M.ustalik(ustalik[ebKey(p.id)]);
      const testOk = duz(st.konuTestSonuc) && duz(st.konuTestSonuc[p.id]) && st.konuTestSonuc[p.id].tamam === true;
      if (u !== 'orta' && u !== 'usta' && !testOk) out.push(p);
    });
    return out;
  }

  function zayifKavramKarti(d, konu, y) {
    const ders = dersBul(d, konu.dersId);
    const etiket = 'Eğitim Koçu · ' + (ders ? ders.ad : konu.dersId) + ' · ' + konu.ad;
    return {
      id: 'eb-y|' + konu.id + '|' + y.id,
      on: '[' + konu.ad + '] "' + y.ad + '" yanılgısını önlemek için hangi ayrım esas alınmalıdır?',
      arka: y.hatirlatma + ' (Neden karışır: ' + y.neden + ')',
      etiket
    };
  }

  function konuTamamOlayi(d, konu) {
    const ders = dersBul(d, konu.dersId);
    return {
      tur: 'konuTamam',
      konuId: 'eb-' + konu.id,
      dersId: anaDers(konu.dersId),
      ad: (ders ? ders.ad + ' · ' : '') + konu.ad
    };
  }

  // Ana derste (ör. 'mevzuat') 1-3-7 takvimine henüz girmemiş ilk alt konu; oncelik: önce bakılacak koç dersleri
  function siradakiKonu(topics, anaDersId, data, oncelik) {
    const d = veriAl(data);
    const biten = duz(topics) ? topics : {};
    const once = Array.isArray(oncelik) ? oncelik : [];
    const sira = (id) => { const x = dersBul(d, id); return (once.includes(id) ? 0 : 1000) + (x ? x.sira : 999); };
    return d.konular
      .filter((k) => anaDers(k.dersId) === anaDersId && !biten['eb-' + k.id])
      .sort((a, b) => sira(a.dersId) - sira(b.dersId) || a.sira - b.sira)[0] || null;
  }

  function formatOrnek(o) {
    const satirlar = ['Örnek: ' + o.soru];
    o.adimlar.forEach((a) => satirlar.push(a));
    satirlar.push('Cevap: ' + o.cevap);
    return satirlar.join('\n');
  }

  function alistirmaAc(st, konu) {
    const havuz = alistirmaSorulari(konu);
    if (!havuz.length) return st;
    const no = st.sayac;
    const q = havuz[no % havuz.length];
    return Object.assign({}, st, {
      sayac: st.sayac + 1,
      aktifTest: null,
      aktifKonu: {
        id: konu.id,
        evre: 'alistirma',
        adim: 0,
        ornek: 0,
        anlamadim: 0,
        kavramAcik: false,
        mesaj: null,
        soru: {
          no,
          siralama: siralamaUret(q),
          elenen: [],
          yanlis: 0,
          anlamadim: 0,
          cozuldu: false,
          yardimli: false
        }
      }
    });
  }

  function hamleMesaji(tur, konu, q, yanilgi) {
    const ipuclari = Array.isArray(konu.ipuclari) ? konu.ipuclari : [];
    if (tur === 'ipucu1') return 'İpucu: ' + (ipuclari[0] || konu.ozet);
    if (tur === 'ipucu2') return 'Bir ipucu daha: ' + (ipuclari[1] || ipuclari[0] || konu.ozet);
    if (tur === 'adim') return 'Adım adım çözüm:\n' + (q && Array.isArray(q.cozum) ? q.cozum.join('\n') : konu.ozet);
    if (tur === 'yanilgiHatirlatma') {
      const hat = yanilgi ? yanilgi.hatirlatma + ' ' : '';
      return hat + (ipuclari[1] ? 'Tekrar bak: ' + ipuclari[1] : konu.ozet);
    }
    return 'Kısa özet: ' + konu.ozet;
  }

  function testDegerlendir(hedef, cevaplar, d) {
    let dogru = 0, yanlis = 0, bosSay = 0;
    const gruplar = {};
    const yanlisDetay = [];
    const seenCard = new Set();
    const srsEvents = [];

    hedef.sorular.forEach((q, idx) => {
      const gKey = hedef.tur === 'deneme' ? (q.dersId || 'diger') : (q.konuId || (hedef.konu ? hedef.konu.id : hedef.id));
      const gAd = hedef.tur === 'deneme'
        ? ((dersBul(d, q.dersId) && dersBul(d, q.dersId).ad) || DERS_ETIKET[q.dersId] || q.dersId || 'Diğer')
        : ((konuBul(d, gKey) && konuBul(d, gKey).ad) || (hedef.tur === 'ek' ? hedef.ad : gKey));
      if (!gruplar[gKey]) gruplar[gKey] = { id: gKey, ad: gAd, dogru: 0, yanlis: 0, bos: 0, toplam: 0 };
      gruplar[gKey].toplam++;

      const secilen = Object.prototype.hasOwnProperty.call(cevaplar, idx) ? cevaplar[idx] : undefined;
      if (secilen === undefined) {
        bosSay++;
        gruplar[gKey].bos++;
        return;
      }
      if (secilen === q.dogru) {
        dogru++;
        gruplar[gKey].dogru++;
        return;
      }
      yanlis++;
      gruplar[gKey].yanlis++;
      const opt = q.secenekler[secilen] || {};
      {
        const dm = (q.secenekler[q.dogru] && q.secenekler[q.dogru].metin) || '';
        srsEvents.push({
          tur: 'yanlisSoru',
          key: 'eb|' + (q.id || hedef.id + '|' + idx),
          ders: anaDers(q.dersId || hedef.dersId) === 'mevzuat' ? 'Mevzuat' : 'Eğitim Bilimleri',
          soru: '[' + (String(hedef.ad).indexOf(gAd) === 0 ? hedef.ad : gAd + ' · ' + hedef.ad) + '] ' + q.soru,
          img: q.img,
          bilgi: 'Doğru cevap: ' + dm + (opt.yanilgiNotu ? ' — ' + opt.yanilgiNotu : '') + (hedef.tur === 'ek' ? ' (yayınevi anahtarı)' : '')
        });
      }
      const kObj = konuBul(d, q.konuId || (hedef.konu ? hedef.konu.id : null));
      const yObj = kObj && opt.yanilgi ? yanilgiBul(kObj, opt.yanilgi) : null;
      yanlisDetay.push({
        idx,
        soru: q,
        secilenIdx: secilen,
        secilenMetin: opt.metin || '',
        dogruMetin: (q.secenekler[q.dogru] && q.secenekler[q.dogru].metin) || '',
        konu: kObj,
        yanilgi: yObj,
        yanilgiNotu: opt.yanilgiNotu || ''
      });
      if (kObj && yObj) {
        const card = zayifKavramKarti(d, kObj, yObj);
        if (!seenCard.has(card.id)) {
          seenCard.add(card.id);
          srsEvents.push({ tur: 'zayifKavram', card });
        }
      } else if (hedef.tur === 'deneme' && opt.yanilgiNotu) {
        const cid = 'eb-dn|' + q.id;
        if (!seenCard.has(cid)) {
          seenCard.add(cid);
          const dogruMetin = (q.secenekler[q.dogru] && q.secenekler[q.dogru].metin) || '';
          srsEvents.push({
            tur: 'zayifKavram',
            card: {
              id: cid,
              on: '[' + gAd + ' · ' + hedef.ad + '] ' + q.soru,
              arka: 'Doğru cevap: ' + dogruMetin + ' — Yanılgı notu: ' + opt.yanilgiNotu,
              etiket: 'Eğitim Koçu · ' + gAd + ' · ' + hedef.ad
            }
          });
        }
      }
    });

    const toplam = hedef.sorular.length;
    const net = +(dogru - yanlis * 0.25).toFixed(2);
    const yuzde = toplam ? Math.round((dogru / toplam) * 100) : 0;
    return {
      dogru, yanlis, bos: bosSay, toplam, net, yuzde,
      gruplar: Object.values(gruplar),
      yanlisDetay,
      srsEvents
    };
  }

  function act(state, eylem, veri, data) {
    const d = veriAl(data);
    const st = normalize(state, d);
    const v = duz(veri) ? veri : {};
    const srsEvents = [];
    const ret = (yeni) => ({ state: yeni, srsEvents });

    if (eylem === 'sekme') {
      if (!SEKMELER.includes(v.sekme)) return ret(st);
      return ret(Object.assign({}, st, { sekme: v.sekme, aktifKonu: null, aktifTest: null }));
    }

    if (eylem === 'adimaDon') {
      const hedefKonu = konuBul(d, v.konu || v.id);
      if (!hedefKonu) return ret(st);
      const maxAdim = Math.max(0, (Array.isArray(hedefKonu.anlatim) ? hedefKonu.anlatim.length : 1) - 1);
      const adim = Number.isInteger(v.adim) ? Math.max(0, Math.min(maxAdim, v.adim)) : 0;
      return ret(Object.assign({}, st, {
        aktifTest: null,
        aktifKonu: {
          id: hedefKonu.id,
          evre: 'anlatim',
          adim,
          ornek: 0,
          anlamadim: 0,
          kavramAcik: false,
          mesaj: null,
          soru: null
        }
      }));
    }

    if (eylem === 'konuAc') {
      const hedef = konuBul(d, v.id || v.konu);
      if (!hedef) return ret(st);
      return ret(Object.assign({}, st, {
        aktifTest: null,
        aktifKonu: { id: hedef.id, evre: 'giris', adim: 0, ornek: 0, anlamadim: 0, kavramAcik: false, mesaj: null, soru: null }
      }));
    }

    if (eylem === 'konuBasla') {
      const hedef = konuBul(d, v.id || v.konu || (st.aktifKonu && st.aktifKonu.id));
      if (!hedef) return ret(st);
      return ret(Object.assign({}, st, {
        aktifTest: null,
        aktifKonu: { id: hedef.id, evre: 'anlatim', adim: 0, ornek: 0, anlamadim: 0, kavramAcik: false, mesaj: null, soru: null }
      }));
    }

    if (eylem === 'konuKapat') {
      return ret(Object.assign({}, st, { aktifKonu: null, aktifTest: null }));
    }

    if (eylem === 'testBasla') {
      const hedef = testHedefBul(d, v.tur, v.hedef);
      if (!hedef) return ret(st);
      return ret(Object.assign({}, st, {
        aktifKonu: null,
        aktifTest: {
          tur: hedef.tur,
          hedefId: hedef.id,
          idx: 0,
          cevaplar: {},
          baslangicMs: typeof v.nowMs === 'number' ? v.nowMs : Date.now(),
          bitti: false,
          sadeceYanlis: false
        }
      }));
    }

    if (eylem === 'testKapat') {
      return ret(Object.assign({}, st, { aktifTest: null }));
    }

    if (st.aktifTest) {
      const at = st.aktifTest;
      const hedef = testHedefBul(d, at.tur, at.hedefId);
      if (!hedef) return ret(Object.assign({}, st, { aktifTest: null }));

      if (eylem === 'testGit') {
        if (!Number.isInteger(v.idx) || v.idx < 0 || v.idx >= hedef.sorular.length) return ret(st);
        return ret(Object.assign({}, st, { aktifTest: Object.assign({}, at, { idx: v.idx }) }));
      }
      if (eylem === 'testAdim') {
        const yon = v.yon === 1 || v.yon === -1 ? v.yon : 0;
        const idx = Math.max(0, Math.min(hedef.sorular.length - 1, at.idx + yon));
        return ret(Object.assign({}, st, { aktifTest: Object.assign({}, at, { idx }) }));
      }
      if (eylem === 'testSec') {
        if (at.bitti) return ret(st);
        const q = hedef.sorular[at.idx];
        const opt = v.opt;
        if (!Number.isInteger(opt) || opt < 0 || opt >= q.secenekler.length) return ret(st);
        const yeniCev = Object.assign({}, at.cevaplar);
        if (yeniCev[at.idx] === opt) delete yeniCev[at.idx];
        else yeniCev[at.idx] = opt;
        return ret(Object.assign({}, st, { aktifTest: Object.assign({}, at, { cevaplar: yeniCev }) }));
      }
      if (eylem === 'testFiltre') {
        return ret(Object.assign({}, st, { aktifTest: Object.assign({}, at, { sadeceYanlis: !at.sadeceYanlis }) }));
      }
      if (eylem === 'testBitir') {
        if (at.bitti) return ret(st);
        const sonuc = testDegerlendir(hedef, at.cevaplar, d);
        const tarih = typeof v.tarih === 'string' ? v.tarih : bugunStr();
        const nowMs = typeof v.nowMs === 'number' ? v.nowMs : Date.now();
        const sureSn = at.baslangicMs > 0 && nowMs >= at.baslangicMs ? Math.round((nowMs - at.baslangicMs) / 1000) : 0;

        const yeni = Object.assign({}, st, {
          aktifTest: Object.assign({}, at, { bitti: true, idx: 0 }),
          konuTestSonuc: Object.assign({}, st.konuTestSonuc),
          uniteTestSonuc: Object.assign({}, st.uniteTestSonuc),
          denemeSonuc: Object.assign({}, st.denemeSonuc)
        });
        if (at.tur === 'konuTesti') {
          const tamam = sonuc.yuzde >= 75;
          yeni.konuTestSonuc[at.hedefId] = { dogru: sonuc.dogru, yanlis: sonuc.yanlis, bos: sonuc.bos, toplam: sonuc.toplam, yuzde: sonuc.yuzde, tamam };
          if (tamam && hedef.konu) srsEvents.push(konuTamamOlayi(d, hedef.konu));
        } else if (at.tur === 'unite' || at.tur === 'ek') { // kimlikler ayrık (ut-… / ek-…), aynı kayıtta durur
          yeni.uniteTestSonuc[at.hedefId] = { dogru: sonuc.dogru, yanlis: sonuc.yanlis, bos: sonuc.bos, net: sonuc.net, toplam: sonuc.toplam, tarih };
        } else if (at.tur === 'deneme') {
          yeni.denemeSonuc[at.hedefId] = { dogru: sonuc.dogru, yanlis: sonuc.yanlis, bos: sonuc.bos, net: sonuc.net, toplam: sonuc.toplam, sureSn, asimSn: Math.max(0, sureSn - hedef.sureDk * 60), tarih };
        }
        sonuc.srsEvents.forEach((ev) => srsEvents.push(ev));
        return ret(yeni);
      }
      return ret(st);
    }

    // Aktif konu işlemleri
    const ak = st.aktifKonu;
    if (!ak) return ret(st);
    const konu = konuBul(d, ak.id);
    if (!konu) return ret(Object.assign({}, st, { aktifKonu: null }));

    if (eylem === 'anlatimGit') {
      if (ak.evre !== 'anlatim') return ret(st);
      const yon = v.yon === 1 || v.yon === -1 ? v.yon : 0;
      const maxAdim = Math.max(0, (Array.isArray(konu.anlatim) ? konu.anlatim.length : 1) - 1);
      return ret(Object.assign({}, st, {
        aktifKonu: Object.assign({}, ak, { adim: Math.max(0, Math.min(maxAdim, ak.adim + yon)), mesaj: null })
      }));
    }

    if (eylem === 'kavramToggle') {
      return ret(Object.assign({}, st, {
        aktifKonu: Object.assign({}, ak, { kavramAcik: !ak.kavramAcik })
      }));
    }

    if (eylem === 'ornekGoster') {
      const ornekler = Array.isArray(konu.calisilmisOrnekler) ? konu.calisilmisOrnekler : [];
      if (!ornekler.length) {
        return ret(Object.assign({}, st, { aktifKonu: Object.assign({}, ak, { mesaj: { tur: 'ornek', metin: konu.ozet } }) }));
      }
      const o = ornekler[ak.ornek % ornekler.length];
      return ret(Object.assign({}, st, {
        aktifKonu: Object.assign({}, ak, {
          ornek: (ak.ornek + 1) % ornekler.length,
          mesaj: { tur: 'ornek', metin: formatOrnek(o) }
        })
      }));
    }

    if (eylem === 'ozetGoster') {
      return ret(Object.assign({}, st, {
        aktifKonu: Object.assign({}, ak, { mesaj: { tur: 'ozet', metin: konu.ozet } })
      }));
    }

    if (eylem === 'alistirma' || eylem === 'sonraki') {
      const hedef = konuBul(d, v.konu || ak.id) || konu;
      return ret(alistirmaAc(st, hedef));
    }

    if (eylem === 'sec') {
      if (ak.evre !== 'alistirma' || !ak.soru || ak.soru.cozuldu) return ret(st);
      const s = ak.soru;
      const idx = v.index;
      if (!Number.isInteger(idx) || idx < 0 || idx >= s.siralama.length) return ret(st);
      if (s.elenen.includes(idx)) return ret(st);

      const havuz = alistirmaSorulari(konu);
      const q = havuz[s.no % havuz.length];
      const secIdx = s.siralama[idx];
      const opt = q.secenekler[secIdx];
      const key = ebKey(konu.id);
      const yeniUst = Object.assign({}, st.ustalik);

      if (secIdx === q.dogru) {
        let ust = st.ustalik[key];
        if (!s.yardimli) {
          ust = M.record(ust, { ok: true });
          yeniUst[key] = ust;
        }
        const bitti = !s.yardimli && M.ustalik(ust) === 'usta';
        if (bitti) srsEvents.push(konuTamamOlayi(d, konu));
        const mesaj = bitti
          ? { tur: 'konuTamam', metin: 'Tebrikler, ' + konu.ad + ' alıştırmasında ustalaştın! Konu 1-3-7 tekrar takvimine eklendi.' }
          : {
              tur: 'yeniSoru',
              metin: s.yardimli
                ? 'Doğru! Çözümü gördüğün için bu soru ustalığa sayılmadı; sıradaki soruya geçebilirsin.'
                : 'Doğru! Sıradaki soruya geçebilir veya konu testini çözebilirsin.'
            };
        return ret(Object.assign({}, st, {
          ustalik: yeniUst,
          aktifKonu: Object.assign({}, ak, { mesaj, soru: Object.assign({}, s, { cozuldu: true }) })
        }));
      }

      // Yanlış şık: yanılgı analizi + ilgili adıma dönüş
      const yanilgiId = typeof opt.yanilgi === 'string' ? opt.yanilgi : null;
      const yanilgiObj = yanilgiBul(konu, yanilgiId);
      let ust = st.ustalik[key];
      if (!s.yardimli) {
        ust = M.record(ust, { ok: false, yanilgiId });
        yeniUst[key] = ust;
      }
      const tekrar = (!s.yardimli && yanilgiId) ? M.yanilgiSayisi(ust, yanilgiId) : 0;
      if (tekrar >= 2 && yanilgiObj) {
        srsEvents.push({ tur: 'zayifKavram', card: zayifKavramKarti(d, konu, yanilgiObj) });
      }
      const yanlis = s.yanlis + 1;
      const tur = COACH.nextMove({ olay: 'yanlis', yanlisSayisi: yanlis, yanilgiTekrar: tekrar });
      const mesaj = {
        tur,
        metin: hamleMesaji(tur, konu, q, yanilgiObj)
      };
      if (yanilgiObj) {
        mesaj.yanilgiAd = yanilgiObj.ad;
        mesaj.hedefAdim = yanilgiObj.ilgiliAdim;
      }
      return ret(Object.assign({}, st, {
        ustalik: yeniUst,
        aktifKonu: Object.assign({}, ak, {
          mesaj,
          soru: Object.assign({}, s, {
            elenen: s.elenen.concat([idx]),
            yanlis,
            yardimli: s.yardimli || tur === 'adim'
          })
        })
      }));
    }

    if (eylem === 'konuAnlamadim') {
      const gecerliOnk = (konu.onkosullar || []).map((id) => konuBul(d, id)).filter((p) => p && p.id !== konu.id);
      const onkosulVar = gecerliOnk.length > 0;
      if (ak.evre === 'alistirma' && ak.soru) {
        const s = ak.soru;
        const n = s.anlamadim + 1;
        const tur = COACH.nextMove({ olay: 'anlamadim', anlamadimSayisi: n, onkosulVar });
        if (tur === 'onkosulaDon' && onkosulVar) {
          return ret(Object.assign({}, st, {
            aktifKonu: { id: gecerliOnk[0].id, evre: 'giris', adim: 0, ornek: 0, anlamadim: 0, kavramAcik: false, mesaj: null, soru: null }
          }));
        }
        const havuz = alistirmaSorulari(konu);
        const q = havuz[s.no % havuz.length];
        return ret(Object.assign({}, st, {
          aktifKonu: Object.assign({}, ak, {
            mesaj: { tur, metin: hamleMesaji(tur, konu, q, null) },
            soru: Object.assign({}, s, { anlamadim: n, yardimli: s.yardimli || tur === 'adim' })
          })
        }));
      }
      const n = ak.anlamadim + 1;
      const tur = COACH.nextMove({ olay: 'anlamadim', anlamadimSayisi: n, onkosulVar });
      if (tur === 'onkosulaDon' && onkosulVar) {
        return ret(Object.assign({}, st, {
          aktifKonu: { id: gecerliOnk[0].id, evre: 'giris', adim: 0, ornek: 0, anlamadim: 0, kavramAcik: false, mesaj: null, soru: null }
        }));
      }
      const ornekler = Array.isArray(konu.calisilmisOrnekler) ? konu.calisilmisOrnekler : [];
      const metin = tur === 'adim' && ornekler.length ? formatOrnek(ornekler[0]) : ('Kısa özet: ' + konu.ozet);
      return ret(Object.assign({}, st, {
        aktifKonu: Object.assign({}, ak, { anlamadim: n, mesaj: { tur, metin } })
      }));
    }

    return ret(st);
  }

  // ---- HTML ----
  // Metin parçalarını önce esc ile kaçışlar, yalnızca güvenli **kalın** ve `kod` biçimlerini uygular; $...$ aralarını KaTeX'e verir.
  function richMetin(metin, esc) {
    const s = String(metin == null ? '' : metin);
    const bicim = (txt) => esc(txt)
      .replace(/\*\*([^*\n]+)\*\*/g, '<strong>$1</strong>')
      .replace(/`([^`\n]+)`/g, '<code>$1</code>');
    const parcalar = MATH.parts ? MATH.parts(s) : null;
    if (!parcalar) return bicim(s);
    return parcalar.map((p) => (p.tur === 'matematik' ? MATH.html(p.v) : bicim(p.v))).join('');
  }

  const satirlar = (metin, esc) =>
    String(metin == null ? '' : metin)
      .split('\n')
      .map((l) => '<p>' + richMetin(l, esc) + '</p>')
      .join('');

  function tabloHtml(tablo, esc) {
    if (!duz(tablo) || !Array.isArray(tablo.basliklar) || !Array.isArray(tablo.satirlar)) return '';
    const thead = '<thead><tr>' + tablo.basliklar.map((h) => '<th>' + richMetin(h, esc) + '</th>').join('') + '</tr></thead>';
    const tbody = '<tbody>' + tablo.satirlar.map((r) =>
      '<tr>' + r.map((c) => '<td>' + richMetin(c, esc) + '</td>').join('') + '</tr>'
    ).join('') + '</tbody>';
    return '<div class="koc-tablo-wrap"><table>' + thead + tbody + '</table></div>';
  }

  function kavramlarKutusu(konu, esc) {
    const liste = Array.isArray(konu.kavramlar) ? konu.kavramlar : [];
    const ciftler = [];
    const seen = new Set();
    liste.forEach((k) => {
      (k.karisir || []).forEach((kid) => {
        const k2 = kavramBul(konu, kid);
        if (!k2) return;
        const anahtar = [k.id, k2.id].sort().join('|');
        if (seen.has(anahtar)) return;
        seen.add(anahtar);
        ciftler.push([k, k2]);
      });
    });
    if (!ciftler.length) {
      return '<div class="koc-ozet"><b>Temel Kavramlar</b>' + liste.map((k) =>
        '<p><b>' + esc(k.ad) + ':</b> ' + richMetin(k.tanim, esc) + '</p>'
      ).join('') + '</div>';
    }
    return '<div class="koc-ozet"><b>Karıştırılan Kavramlar</b>' +
      '<div class="koc-tablo-wrap"><table><thead><tr><th>Kavram</th><th>Karıştırıldığı Kavram</th></tr></thead><tbody>' +
      ciftler.map(([a, b]) =>
        '<tr><td><b>' + esc(a.ad) + '</b><br><small>' + richMetin(a.tanim, esc) + '</small></td>' +
        '<td><b>' + esc(b.ad) + '</b><br><small>' + richMetin(b.tanim, esc) + '</small></td></tr>'
      ).join('') + '</tbody></table></div></div>';
  }

  function mesajHtml(mesaj, konuId, esc) {
    if (!mesaj) return '';
    let html = '<div class="koc-mesaj" role="status">';
    if (mesaj.yanilgiAd) {
      html += '<p><b>Karıştırılan kavram:</b> ' + esc(mesaj.yanilgiAd) + '</p>';
    }
    html += satirlar(mesaj.metin, esc);
    if (Number.isInteger(mesaj.hedefAdim) && konuId) {
      html += '<div class="koc-btns"><button class="ghost" data-eb="adimaDon" data-konu="' + esc(konuId) + '" data-adim="' + mesaj.hedefAdim + '">' +
        'Bu kavramın anlatımına dön (Adım ' + (mesaj.hedefAdim + 1) + ')</button></div>';
    }
    return html + '</div>';
  }

  function sekmeCubugu(st, d, esc) {
    const uSay = d.uniteTestleri.length;
    const dnSay = d.denemeler.length;
    return '<div class="ders-tabs">' +
      '<button class="ghost' + (st.sekme === 'dersler' ? ' on' : '') + '" data-eb="sekme" data-sekme="dersler">Dersler (' + d.dersler.length + ')</button>' +
      '<button class="ghost' + (st.sekme === 'unite' ? ' on' : '') + '" data-eb="sekme" data-sekme="unite">Ünite Testleri (' + uSay + ')</button>' +
      '<button class="ghost' + (st.sekme === 'deneme' ? ' on' : '') + '" data-eb="sekme" data-sekme="deneme">Denemeler (' + dnSay + ')</button>' +
      (d.ekHavuz.length ? '<button class="ghost' + (st.sekme === 'ek' ? ' on' : '') + '" data-eb="sekme" data-sekme="ek">Ek Soru Havuzu (' + d.ekHavuz.length + ')</button>' : '') +
      '</div>';
  }

  function derslerGorunumu(st, d, esc) {
    if (!d.dersler.length) {
      return '<section class="koc"><p class="muted">Henüz Eğitim Bilimleri dersi yüklenmedi.</p></section>';
    }
    return d.dersler.map((ders) => {
      const konular = d.konular.filter((k) => k.dersId === ders.id).sort((a, b) => a.sira - b.sira);
      const unite = d.uniteTestleri.find((u) => u.dersId === ders.id);
      if (!konular.length) {
        return '<details class="ders" data-ders="egitim-bilimleri"><summary>' + esc(ders.ad) +
          ' <small class="muted">(Aşama 2\'de eklenecek)</small></summary></details>';
      }
      const satirHtml = konular.map((k) => {
        const ust = USTALIK_AD[M.ustalik(st.ustalik[ebKey(k.id)])];
        const ts = st.konuTestSonuc[k.id];
        const testNot = ts ? ' · Konu Testi: %' + esc(ts.yuzde) + (ts.tamam ? ' ✓' : '') : '';
        const eksik = onkosulEksik(st, k, d);
        const onkNot = eksik.length ? '<br><small class="muted">önce: ' + eksik.map((p) => esc(p.ad)).join(', ') + '</small>' : '';
        const hasTest = konuTestiSorulari(k).length > 0;
        return '<div class="row">' +
          '<button data-eb="konuAc" data-konu="' + esc(k.id) + '">' + esc(k.ad) + '</button>' +
          '<div><small class="muted">' + esc(ust) + testNot + '</small>' + onkNot + '</div>' +
          (hasTest ? '<button class="ghost" data-eb="testBasla" data-tur="konuTesti" data-hedef="' + esc(k.id) + '">Konu Testi</button>' : '') +
          '</div>';
      }).join('');
      let uniteHtml = '';
      if (unite) {
        const us = st.uniteTestSonuc[unite.id];
        const usNot = us ? ' · Son: ' + esc(us.net) + ' net (' + esc(us.dogru) + 'D ' + esc(us.yanlis) + 'Y ' + esc(us.bos) + 'B)' : ' · ' + unite.sorular.length + ' soru';
        uniteHtml = '<div class="row"><div><b>' + esc(unite.ad) + '</b><br><small class="muted">Ünite Sonu Testi' + usNot + '</small></div>' +
          '<button data-eb="testBasla" data-tur="unite" data-hedef="' + esc(unite.id) + '">Ünite Testini Çöz</button></div>';
      }
      return '<details class="ders" data-ders="egitim-bilimleri" open><summary>' + esc(ders.ad) +
        ' <small>(' + konular.length + ' alt konu)</small></summary>' + satirHtml + uniteHtml + '</details>';
    }).join('');
  }

  function uniteSekmesiGorunumu(st, d, esc) {
    if (!d.uniteTestleri.length) {
      return '<section class="koc"><p class="muted">Henüz ünite sonu testi eklenmedi.</p></section>';
    }
    return '<section class="koc"><h3>Ünite Sonu Testleri</h3>' + d.uniteTestleri.map((u) => {
      const us = st.uniteTestSonuc[u.id];
      const not = us ? us.dogru + 'D ' + us.yanlis + 'Y ' + us.bos + 'B · ' + us.net + ' net' : u.sorular.length + ' soru · çözülmedi';
      return '<div class="row"><div><b>' + esc(u.ad) + '</b><br><small class="muted">' + esc(not) + '</small></div>' +
        '<button data-eb="testBasla" data-tur="unite" data-hedef="' + esc(u.id) + '">' + (us ? 'Tekrar Çöz' : 'Başla') + '</button></div>';
    }).join('') + '</section>';
  }

  function ekSekmesiGorunumu(st, d, esc) {
    return '<section class="koc"><h3>Ek Soru Havuzu</h3>' +
      '<p class="muted">Bu sorular konu kitabında karşılığı bulunmayan başlıklardandır. Cevaplar yayınevinin anahtarından alındı, kitapla doğrulanmadı; tartışmalı görünen soruyu öğretmenine danış.</p>' +
      d.ekHavuz.map((t) => {
        const s = st.uniteTestSonuc[t.id];
        const not = s ? s.dogru + 'D ' + s.yanlis + 'Y ' + s.bos + 'B · ' + s.net + ' net' : t.sorular.length + ' soru · çözülmedi';
        return '<div class="row"><div><b>' + esc(t.ad) + '</b><br><small class="muted">' + esc(not) + '</small></div>' +
          '<button data-eb="testBasla" data-tur="ek" data-hedef="' + esc(t.id) + '">' + (s ? 'Tekrar Çöz' : 'Başla') + '</button></div>';
      }).join('') + '</section>';
  }

  // Soru görseli (yalnız ek havuzda var)
  const gorselHtml = (q, esc) => (q.img ? '<img class="q-img" src="' + esc(q.img) + '" alt="Soru görseli">' : '');

  function denemeSekmesiGorunumu(st, d, esc) {
    if (!d.denemeler.length) {
      return '<section class="koc"><h3>Deneme Sınavları (32 Soru)</h3>' +
        '<p class="muted">Deneme motoru 32 soruluk tam yapıya (24 Eğitimin Temelleri + 8 Mevzuat) hazır. Henüz deneme verisi yüklenmedi.</p></section>';
    }
    return '<section class="koc"><h3>Deneme Sınavları</h3>' + d.denemeler.map((dn) => {
      const ds = st.denemeSonuc[dn.id];
      const mev = tamSayi(dn.mevzuatSayisi, 0) ? dn.mevzuatSayisi : 0;
      const soruBilgi = mev > 0
        ? dn.sorular.length + ' Eğitimin Temelleri sorusu + ' + mev + ' Mevzuat yer tutucu · ' + dn.sureDk + ' dk'
        : dn.sorular.length + ' soru · ' + dn.sureDk + ' dk';
      const not = ds ? ds.dogru + 'D ' + ds.yanlis + 'Y ' + ds.bos + 'B · ' + ds.net + ' net' + (ds.asimSn > 0 ? ' · süre ' + sureMetni(ds.asimSn) + ' aşıldı' : '') : soruBilgi;
      return '<div class="row"><div><b>' + esc(dn.ad) + '</b><br><small class="muted">' + esc(not) + '</small></div>' +
        '<button data-eb="testBasla" data-tur="deneme" data-hedef="' + esc(dn.id) + '">' + (ds ? 'Tekrar Çöz' : 'Başla') + '</button></div>';
    }).join('') + '</section>';
  }

  function girisGorunumu(st, konu, d, esc) {
    const eksik = onkosulEksik(st, konu, d);
    const ust = USTALIK_AD[M.ustalik(st.ustalik[ebKey(konu.id)])];
    const hasAl = alistirmaSorulari(konu).length > 0;
    const hasTest = konuTestiSorulari(konu).length > 0;
    let html = '<section class="koc"><h3>' + esc(konu.ad) + ' <small>' + esc(ust) + '</small></h3>';
    html += '<div class="koc-ozet"><b>Hızlı Özet</b>' + satirlar(konu.ozet, esc) + '</div>';
    if (eksik.length) {
      html += '<p class="muted">Önce şu ön koşul konularına göz atman önerilir:</p><div class="koc-btns">' +
        eksik.map((p) => '<button class="ghost" data-eb="konuAc" data-konu="' + esc(p.id) + '">' + esc(p.ad) + '</button>').join('') +
        '</div>';
    }
    html += '<div class="koc-btns">' +
      '<button data-eb="konuBasla" data-konu="' + esc(konu.id) + '">' + (eksik.length ? 'Yine de başla' : 'Anlatıma başla') + '</button>' +
      (hasAl ? '<button class="ghost" data-eb="alistirma" data-konu="' + esc(konu.id) + '">Alıştırmaya geç</button>' : '') +
      (hasTest ? '<button class="ghost" data-eb="testBasla" data-tur="konuTesti" data-hedef="' + esc(konu.id) + '">Konu Testi</button>' : '') +
      '<button class="ghost" data-eb="konuKapat">Konulara dön</button></div></section>';
    return html;
  }

  function anlatimGorunumu(ak, konu, esc) {
    const adimlar = Array.isArray(konu.anlatim) ? konu.anlatim : [];
    const toplam = adimlar.length;
    const idx = Math.max(0, Math.min(toplam - 1, ak.adim || 0));
    const a = adimlar[idx] || { baslik: '', metin: '' };
    const hasTest = konuTestiSorulari(konu).length > 0;

    let html = '<section class="koc"><h3>' + esc(konu.ad) +
      ' <small class="koc-adim-bilgi">Adım ' + (idx + 1) + '/' + toplam + '</small></h3>';
    if (a.baslik) html += '<h4>' + esc(a.baslik) + '</h4>';
    html += satirlar(a.metin, esc);
    if (a.tablo) html += tabloHtml(a.tablo, esc);
    if (a.ornek) html += '<div class="koc-ozet"><b>Örnek</b>' + satirlar(a.ornek, esc) + '</div>';
    if (a.uyari) html += '<div class="koc-mesaj"><b>Dikkat</b>' + satirlar(a.uyari, esc) + '</div>';

    html += '<div class="koc-btns">';
    if (idx > 0) html += '<button class="ghost" data-eb="anlatimGit" data-yon="-1">Önceki</button>';
    if (idx < toplam - 1) html += '<button data-eb="anlatimGit" data-yon="1">Sonraki</button>';
    html += '<button data-eb="alistirma">Alıştırmaya geç</button>';
    if (hasTest) html += '<button class="ghost" data-eb="testBasla" data-tur="konuTesti" data-hedef="' + esc(konu.id) + '">Konu Testi</button>';
    html += '<button class="ghost" data-eb="kavramToggle">' + (ak.kavramAcik ? 'Kavramları gizle' : 'Karıştırılan Kavramlar') + '</button>' +
      '<button class="ghost" data-eb="ornekGoster">Örnek göster</button>' +
      '<button class="ghost" data-eb="ozetGoster">Özet</button>' +
      '<button class="ghost" data-eb="konuAnlamadim">Anlamadım</button>' +
      '<button class="ghost" data-eb="konuKapat">Konulara dön</button></div>';

    if (ak.kavramAcik) html += kavramlarKutusu(konu, esc);
    if (ak.mesaj) html += mesajHtml(ak.mesaj, konu.id, esc);
    return html + '</section>';
  }

  // Kaynak sorusu olmayan (anlatımdan türetilmiş) sorular çıkmış/kaynak sorusu gibi etiketlenmez.
  function kaynakEtiketi(q) {
    if (!q.kaynak) return '';
    if (q.dogrulama && q.dogrulama.kaynakSorusu === false) return 'Çalışma sorusu (kaynak sorusu değil) · ' + q.kaynak.kod + ' sf. ' + q.kaynak.basiliSayfa;
    return q.kaynak.kod + (q.kaynak.test ? ' ' + q.kaynak.test : '') + (q.kaynak.soruNo ? ' · S' + q.kaynak.soruNo : '') + ' · sf. ' + q.kaynak.basiliSayfa;
  }

  function alistirmaGorunumu(st, ak, konu, esc) {
    const s = ak.soru;
    const havuz = alistirmaSorulari(konu);
    const q = havuz[s.no % havuz.length];
    const ust = USTALIK_AD[M.ustalik(st.ustalik[ebKey(konu.id)])];
    const kaynakNot = kaynakEtiketi(q);

    let html = '<section class="koc"><h3>' + esc(konu.ad) + ' <small>Alıştırma · ' + esc(ust) + '</small></h3>' +
      (kaynakNot ? '<p class="muted" style="margin:0 0 6px"><small>' + esc(kaynakNot) + '</small></p>' : '') +
      '<div class="koc-soru-metin">' + satirlar(q.soru, esc) + '</div><div class="mc-opts">';

    s.siralama.forEach((secIdx, pos) => {
      const opt = q.secenekler[secIdx];
      const elenmis = s.elenen.includes(pos);
      const dogruMu = s.cozuldu && secIdx === q.dogru;
      const sinif = 'koc-secenek mc-btn' + (elenmis ? ' elenen mc-no' : '') + (dogruMu ? ' dogru mc-ok' : '');
      const dis = elenmis || s.cozuldu ? ' disabled' : '';
      const harf = HARFLER[pos] || String(pos + 1);
      html += '<button class="' + sinif + '" data-eb="sec" data-index="' + pos + '"' + dis + '>' +
        '<span class="mc-letter">' + esc(harf) + '</span>' +
        '<span class="mc-text">' + richMetin(opt.metin, esc) + '</span></button>';
    });
    html += '</div>';

    if (ak.mesaj) html += mesajHtml(ak.mesaj, konu.id, esc);

    if (s.cozuldu) {
      const mesajAdimMi = ak.mesaj && ak.mesaj.tur === 'adim';
      if (!mesajAdimMi && Array.isArray(q.cozum) && q.cozum.length) {
        html += '<div class="koc-cozum"><b>Çözüm</b>' + satirlar(q.cozum.join('\n'), esc) + '</div>';
      }
      html += '<div class="koc-btns"><button data-eb="sonraki">Sıradaki soru</button>' +
        (konuTestiSorulari(konu).length ? '<button class="ghost" data-eb="testBasla" data-tur="konuTesti" data-hedef="' + esc(konu.id) + '">Konu Testine geç</button>' : '') +
        '<button class="ghost" data-eb="konuKapat">Konulara dön</button></div>';
    } else {
      html += '<div class="koc-btns">' +
        '<button class="ghost" data-eb="konuAnlamadim">Anlamadım</button>' +
        '<button class="ghost" data-eb="ozetGoster">Özet</button>' +
        '<button class="ghost" data-eb="konuKapat">Konulara dön</button></div>';
    }
    return html + '</section>';
  }

  function testGorunumu(st, at, d, esc) {
    const hedef = testHedefBul(d, at.tur, at.hedefId);
    if (!hedef) return derslerGorunumu(st, d, esc);

    if (at.bitti) {
      const r = testDegerlendir(hedef, at.cevaplar, d);
      const tabloBaslik = hedef.tur === 'deneme' ? 'Ders' : 'Alt Konu';
      const ds = hedef.tur === 'deneme' ? st.denemeSonuc[at.hedefId] : null;
      const sureBilgi = ds && ds.sureSn > 0 ? ' · Süre: ' + sureMetni(ds.sureSn) + (ds.asimSn > 0 ? ', ' + sureMetni(ds.asimSn) + ' aşıldı' : '') : '';
      let html = '<section class="koc"><div class="q-bar"><h3>' + esc(hedef.ad) + ' — Karne</h3>' +
        '<button class="ghost" data-eb="testKapat">Listeye dön</button></div>' +
        '<p><b>' + r.dogru + ' Doğru · ' + r.yanlis + ' Yanlış · ' + r.bos + ' Boş · ' + r.net + ' Net</b> (başarı: %' + r.yuzde + sureBilgi + ')</p>';
      if (hedef.tur === 'deneme' && hedef.mevzuatSayisi > 0) {
        html += '<p class="muted"><small>Not: ' + hedef.mevzuatSayisi + ' Mevzuat sorusu (73–80) Aşama 3\'te eklenecektir; puanlama ' + r.toplam + ' Eğitimin Temelleri sorusu üzerinden hesaplanmıştır.</small></p>';
      }

      if (hedef.tur === 'ek') html += '<p class="muted"><small>' + EK_NOT + '</small></p>';
      if (hedef.tur !== 'konuTesti' && hedef.tur !== 'ek' && r.gruplar.length) {
        html += '<div class="koc-tablo-wrap"><table><thead><tr><th>' + tabloBaslik + '</th><th>D</th><th>Y</th><th>B</th></tr></thead><tbody>' +
          r.gruplar.map((g) => '<tr><td>' + esc(g.ad) + '</td><td>' + g.dogru + '</td><td>' + g.yanlis + '</td><td>' + g.bos + '</td></tr>').join('') +
          '</tbody></table></div>';
      }

      if (r.yanlisDetay.length) {
        html += '<h4>Yanlış Yapılan Sorular ve Karıştırılan Kavramlar (' + r.yanlisDetay.length + ')</h4>';
        r.yanlisDetay.forEach((item) => {
          html += '<div class="koc-mesaj">' +
            '<p><b>Soru ' + (item.idx + 1) + ':</b> ' + richMetin(item.soru.soru, esc) + '</p>' + gorselHtml(item.soru, esc) +
            '<p><small>Senin cevabın: <b>' + esc(harfAl(item.soru, item.secilenIdx)) + ')</b> ' + richMetin(item.secilenMetin, esc) +
            ' · Doğru cevap: <b>' + esc(harfAl(item.soru, item.soru.dogru)) + ')</b> ' + richMetin(item.dogruMetin, esc) + '</small></p>';
          if (item.yanilgi) {
            html += '<p><b>Karıştırılan kavram:</b> ' + esc(item.yanilgi.ad) + ' — ' + richMetin(item.yanilgi.hatirlatma, esc) + '</p>';
          } else if (item.yanilgiNotu) {
            html += '<p><b>Yanılgı notu:</b> ' + richMetin(item.yanilgiNotu, esc) + '</p>';
          }
          if (Array.isArray(item.soru.cozum) && item.soru.cozum.length) {
            html += '<div class="koc-cozum"><b>Çözüm</b>' + satirlar(item.soru.cozum.join('\n'), esc) + '</div>';
          }
          if (item.konu && item.yanilgi) {
            html += '<div class="koc-btns"><button class="ghost" data-eb="adimaDon" data-konu="' + esc(item.konu.id) + '" data-adim="' + item.yanilgi.ilgiliAdim + '">' +
              'İlgili Anlatıma Dön (' + esc(item.konu.ad) + ' · Adım ' + (item.yanilgi.ilgiliAdim + 1) + ')</button></div>';
          }
          html += '</div>';
        });
      } else {
        html += '<p class="muted">Yanlış soru yok — harika iş!</p>';
      }

      html += '<div class="koc-btns">' +
        '<button data-eb="testBasla" data-tur="' + esc(at.tur) + '" data-hedef="' + esc(at.hedefId) + '">Tekrar Çöz</button>' +
        '<button class="ghost" data-eb="testKapat">Listeye dön</button></div></section>';
      return html;
    }

    const total = hedef.sorular.length;
    const q = hedef.sorular[at.idx];
    const secilen = Object.prototype.hasOwnProperty.call(at.cevaplar, at.idx) ? at.cevaplar[at.idx] : -1;
    const yanitSay = Object.keys(at.cevaplar).length;
    const sureNot = hedef.sureDk
      ? ' · <span id="eb-timer" data-baslangic="' + (at.baslangicMs || 0) + '" data-sure-dk="' + hedef.sureDk + '">' + String(hedef.sureDk).padStart(2, '0') + ':00</span>'
      : '';

    const nav = '<div class="q-nav">' + hedef.sorular.map((_, i) => {
      let cls = i === at.idx ? 'cur' : '';
      if (Object.prototype.hasOwnProperty.call(at.cevaplar, i)) cls += ' ans';
      return '<button class="' + cls.trim() + '" data-eb="testGit" data-idx="' + i + '">' + (i + 1) + '</button>';
    }).join('') + '</div>';
    const mevNot = hedef.tur === 'deneme' && hedef.mevzuatSayisi > 0
      ? '<p class="muted" style="margin:6px 0 0"><small>Not: 73–80. sorular (' + hedef.mevzuatSayisi + ' Mevzuat sorusu) Aşama 3\'te eklenecektir; bu denemede ' + total + ' Eğitimin Temelleri sorusu değerlendirilir.</small></p>'
      : '';

    const kaynakNot = kaynakEtiketi(q);

    let html = '<section class="koc"><div class="q-bar"><h3>' + esc(hedef.ad) + '</h3>' +
      '<button class="ghost" data-eb="testKapat">Çık</button></div>' +
      '<div class="q-layout"><div class="card q-main">' + mevNot +
      (hedef.tur === 'ek' ? '<p class="muted" style="margin:0"><small>' + EK_NOT + '</small></p>' : '') +
      (kaynakNot ? '<p class="muted" style="margin:0"><small>' + esc(kaynakNot) + '</small></p>' : '') +
      gorselHtml(q, esc) +
      '<div class="koc-soru-metin">' + satirlar(q.soru, esc) + '</div><div class="mc-opts">';

    siralamaUret(q).forEach((j, pos) => {
      const opt = q.secenekler[j];
      const cls = 'koc-secenek mc-btn' + (j === secilen ? ' mc-ok' : '');
      html += '<button class="' + cls + '" data-eb="testSec" data-opt="' + j + '">' +
        '<span class="mc-letter">' + esc(HARFLER[pos] || String(pos + 1)) + '</span>' +
        '<span class="mc-text">' + richMetin(opt.metin, esc) + '</span></button>';
    });
    html += '</div></div><aside class="q-side"><div class="q-no"><b>' + (at.idx + 1) + '</b><span>/ ' + total + sureNot + '</span></div>' +
      '<div class="q-steps">' +
      '<button class="ghost" data-eb="testAdim" data-yon="-1"' + (at.idx <= 0 ? ' disabled' : '') + '>← Önceki</button>' +
      '<button data-eb="testAdim" data-yon="1"' + (at.idx >= total - 1 ? ' disabled' : '') + '>Sonraki →</button></div>' +
      '<button class="easy q-finish" data-eb="testBitir">Testi bitir (' + yanitSay + '/' + total + ')</button>' +
      nav + '<small class="muted klavye">Klavye: A–E veya 1–5 şık, ← → soru</small></aside></div></section>';
    return html;
  }

  function view(state, esc, data) {
    const d = veriAl(data);
    const st = normalize(state, d);
    const baslik = '<section class="koc"><h2>Eğitim Bilimleri Koçu</h2>' +
      '<p class="muted">Alt konularla öğren, karıştırılan kavramları karşılaştır; yanlış yaptığında doğrudan ilgili anlatım adımına dön.</p></section>';

    if (st.aktifTest) return baslik + testGorunumu(st, st.aktifTest, d, esc);
    if (st.aktifKonu) {
      const konu = konuBul(d, st.aktifKonu.id);
      if (konu) {
        if (st.aktifKonu.evre === 'giris') return baslik + girisGorunumu(st, konu, d, esc);
        if (st.aktifKonu.evre === 'anlatim') return baslik + anlatimGorunumu(st.aktifKonu, konu, esc);
        if (st.aktifKonu.evre === 'alistirma' && st.aktifKonu.soru) return baslik + alistirmaGorunumu(st, st.aktifKonu, konu, esc);
      }
    }

    let icerik = '';
    if (st.sekme === 'unite') icerik = uniteSekmesiGorunumu(st, d, esc);
    else if (st.sekme === 'deneme') icerik = denemeSekmesiGorunumu(st, d, esc);
    else if (st.sekme === 'ek' && d.ekHavuz.length) icerik = ekSekmesiGorunumu(st, d, esc);
    else icerik = derslerGorunumu(st, d, esc);
    return baslik + sekmeCubugu(st, d, esc) + icerik;
  }

  const api = { normalize, act, view, onkosulEksik, ebKey, siralamaUret, anaDers, siradakiKonu };
  root.AGS_KOC_EB = api;
  if (node) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
