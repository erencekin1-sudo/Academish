/* Matematik Koçu konu ekranı — saf durum mantığı. DOM, HTML ve localStorage yok; Node testinden de yüklenir. */
(function (root) {
  'use strict';
  const node = typeof module !== 'undefined';
  const G = node ? require('./engine/generate.js') : root.AGS_KOC_GENERATE;
  const M = node ? require('./engine/mastery.js') : root.AGS_KOC_MASTERY;
  const COACH = node ? require('./engine/coach.js') : root.AGS_KOC_COACH;
  const RNG = node ? require('./engine/rng.js') : root.AGS_KOC_RNG;

  const EYLEMLER = Object.freeze([
    'konuAc', 'konuBasla', 'anlatimGit', 'ornekGoster', 'ozetGoster',
    'alistirma', 'sec', 'konuAnlamadim', 'sonraki', 'konuKapat'
  ]);
  const EVRELER = ['giris', 'anlatim', 'soru'];
  const TURLER = COACH.MOVES.concat(['ornek', 'gecersiz']);

  const tamSayi = (x, min) => typeof x === 'number' && Number.isInteger(x) && x >= min;
  const duz = (x) => x !== null && typeof x === 'object' && !Array.isArray(x);
  const dizi = (x) => (Array.isArray(x) ? x : []);
  const kKey = (id) => 'k:' + id;

  function tohumUret(sablon, sayac) {
    let h = 7;
    for (let i = 0; i < sablon.length; i++) h = (h * 31 + sablon.charCodeAt(i)) % 1000003;
    return (h + sayac * 7919) % 1000003 + 1;
  }

  function konuBul(konular, id) {
    if (typeof id !== 'string') return null;
    return dizi(konular).find((k) => duz(k) && k.id === id) || null;
  }

  function normalizeMesaj(m) {
    if (duz(m) && TURLER.includes(m.tur) && typeof m.metin === 'string') return { tur: m.tur, metin: m.metin };
    return null;
  }

  function normalizeSoru(s, konu) {
    if (!duz(s)) return null;
    const sorular = dizi(konu.sorular);
    if (!tamSayi(s.index, 0) || s.index >= sorular.length) return null;
    const n = dizi(sorular[s.index].secenekler).length;
    if (!Array.isArray(s.siralama) || s.siralama.length !== n) return null;
    const gorulen = new Set();
    for (const p of s.siralama) {
      if (!tamSayi(p, 0) || p >= n || gorulen.has(p)) return null;
      gorulen.add(p);
    }
    if (!Array.isArray(s.elenen) || s.elenen.length > n) return null;
    const elenenGorulen = new Set();
    for (const p of s.elenen) {
      if (!tamSayi(p, 0) || p >= n || elenenGorulen.has(p)) return null;
      elenenGorulen.add(p);
    }
    if (!tamSayi(s.no, 0) || !tamSayi(s.yanlis, 0) || !tamSayi(s.anlamadim, 0)) return null;
    if (typeof s.cozuldu !== 'boolean' || typeof s.yardimli !== 'boolean') return null;
    return {
      index: s.index, no: s.no, siralama: s.siralama.slice(), elenen: s.elenen.slice(),
      yanlis: s.yanlis, anlamadim: s.anlamadim, cozuldu: s.cozuldu, yardimli: s.yardimli
    };
  }

  function normalizeKonu(k, konular, aktifKonuId) {
    if (!duz(k)) return null;
    const konu = konuBul(konular, k.id);
    if (!konu) return null;
    if (!EVRELER.includes(k.evre)) return null;
    const anlatimSayisi = dizi(konu.anlatim).length;
    const ornekSayisi = dizi(konu.calisilmisOrnekler).length;
    const adim = typeof k.adim === 'number' && Number.isFinite(k.adim)
      ? Math.min(Math.max(0, anlatimSayisi - 1), Math.max(0, Math.floor(k.adim))) : 0;
    let ornek = tamSayi(k.ornek, 0) ? k.ornek : 0;
    if (ornekSayisi) ornek %= ornekSayisi;
    const sorular = dizi(konu.sorular);
    let evre = k.evre;
    const soru = evre === 'soru' ? normalizeSoru(k.soru, konu) : null;
    if (evre === 'soru' && !soru && aktifKonuId !== k.id) evre = 'anlatim';
    return {
      id: k.id,
      evre,
      adim,
      ornek,
      anlamadim: tamSayi(k.anlamadim, 0) ? k.anlamadim : 0,
      mesaj: normalizeMesaj(k.mesaj),
      soru,
      son: tamSayi(k.son, 0) && k.son < sorular.length ? k.son : null
    };
  }

  function onkosulEksik(koc, konu, konular) {
    const ust = duz(koc) && duz(koc.ustalik) ? koc.ustalik : {};
    const out = [];
    dizi(duz(konu) ? konu.onkosullar : []).forEach((id) => {
      const o = konuBul(konular, id);
      if (!o) return;
      const u = M.ustalik(ust[kKey(id)]);
      if (u !== 'orta' && u !== 'usta') out.push(o);
    });
    return out;
  }

  // ---- yardımcılar ----
  const klon = (x) => JSON.parse(JSON.stringify(x));
  const satirlar = (a) => dizi(a).join('\n');
  const mesaj = (tur, metin) => ({ tur, metin });

  function ornekMetni(konu, k) {
    const ornekler = dizi(konu.calisilmisOrnekler);
    if (ornekler.length) {
      const o = ornekler[k.ornek % ornekler.length];
      k.ornek = (k.ornek + 1) % ornekler.length;
      return [o.soru].concat(dizi(o.adimlar), [o.cevap]).join('\n');
    }
    const a = dizi(konu.anlatim)[k.adim];
    if (a && typeof a.ornek === 'string') return a.ornek;
    return a && typeof a.metin === 'string' ? a.metin : konu.ozet;
  }

  function konuAcDurum(id) {
    return { id, evre: 'giris', adim: 0, ornek: 0, anlamadim: 0, mesaj: null, soru: null, son: null };
  }

  function sorulariSec(konu) {
    return { mc: dizi(konu.sorular).length > 0, tpl: dizi(konu.soruTipleri).length > 0 };
  }

  // koc (klon) üzerinde yeni soru açar; açılamazsa false döner.
  function soruAc(koc, konu) {
    const k = koc.konu;
    const var_ = sorulariSec(konu);
    if (!var_.mc && !var_.tpl) return false;
    const no = koc.sayac + 1;
    const mc = var_.mc && var_.tpl ? no % 2 === 0 : var_.mc;
    const seed = tohumUret(konu.id, no);
    if (mc) {
      const n = konu.sorular.length;
      const adaylar = [];
      for (let i = 0; i < n; i++) if (n < 2 || i !== k.son) adaylar.push(i);
      const index = RNG.create(seed).pick(adaylar);
      const sec = dizi(konu.sorular[index].secenekler);
      const siralama = RNG.create(seed + 1).shuffle(sec.map((_, i) => i));
      k.soru = { index, no, siralama, elenen: [], yanlis: 0, anlamadim: 0, cozuldu: false, yardimli: false };
      k.son = index;
      koc.aktif = null;
    } else {
      const tip = RNG.create(seed).pick(konu.soruTipleri);
      const [min, max] = dizi(tip.zorluk);
      const m = M.ustalik(koc.ustalik[kKey(konu.id)]);
      const hedef = m === 'usta' ? max : m === 'orta' ? min + 1 : min;
      const zorluk = Math.min(max, Math.max(min, hedef));
      const onceki = koc.aktif && koc.aktif.sablon === tip.sablon ? koc.aktif.sonAnahtar : undefined;
      const s = G.generate(tip.sablon, tohumUret(konu.id + ':' + tip.sablon, no), zorluk, onceki || undefined);
      koc.aktif = {
        sablon: tip.sablon, tohum: s.tohum, zorluk, yanlis: 0, anlamadim: 0, mesaj: null,
        cozuldu: false, yardimli: false, sonAnahtar: s.anahtar, konu: konu.id
      };
      k.soru = null;
    }
    k.mesaj = null;
    koc.sayac = no;
    return true;
  }

  function sec(koc, konu, veri) {
    const k = koc.konu;
    const s = k.soru;
    if (!s || s.cozuldu || !duz(veri)) return null;
    const i = veri.index;
    if (!tamSayi(i, 0) || i >= s.siralama.length || s.elenen.includes(i)) return null;
    const item = konu.sorular[s.index];
    const secenek = item.secenekler[s.siralama[i]];
    const key = kKey(konu.id);
    if (s.siralama[i] === item.dogru) {
      s.cozuldu = true;
      if (s.yardimli) {
        k.mesaj = mesaj('yeniSoru', 'Çözümü gördün; şimdi aynı mantıkla yeni bir soruya geçelim.');
        return true;
      }
      const ust = M.record(koc.ustalik[key], { ok: true });
      koc.ustalik[key] = ust;
      const tur = COACH.nextMove({ olay: 'dogru', ustalik: M.ustalik(ust), sonUcDogru: M.sonUcDogru(ust), zorluk: 1, zorlukMax: 1 });
      k.mesaj = tur === 'konuTamam'
        ? mesaj(tur, 'Tebrikler, ' + konu.ad + ' konusunda ustalaştın!')
        : mesaj('yeniSoru', 'Doğru!\n' + satirlar(item.cozum));
      return true;
    }
    s.elenen.push(i);
    s.yanlis += 1;
    const yanilgiId = typeof secenek.yanilgi === 'string' ? secenek.yanilgi : null;
    let ust = koc.ustalik[key];
    if (!s.yardimli) {
      ust = M.record(ust, { ok: false, yanilgiId });
      koc.ustalik[key] = ust;
    }
    const tur = COACH.nextMove({
      olay: 'yanlis',
      yanlisSayisi: s.yanlis,
      yanilgiTekrar: yanilgiId ? M.yanilgiSayisi(ust, yanilgiId) : 0
    });
    const ipuclari = dizi(konu.ipuclari);
    let metin;
    switch (tur) {
      case 'ipucu1': metin = 'Tam olmadı, ama yaklaşıyorsun. İpucu: ' + (ipuclari[0] || konu.ozet); break;
      case 'ipucu2': metin = 'Bir ipucu daha: ' + (ipuclari[1] || ipuclari[0] || konu.ozet); break;
      case 'adim':
        s.yardimli = true;
        metin = 'Gel birlikte adım adım çözelim:\n' + satirlar(item.cozum);
        break;
      case 'yanilgiHatirlatma': {
        const y = dizi(konu.yanilgilar).find((e) => e && e.id === yanilgiId);
        metin = y ? y.hatirlatma + ' Şimdi tekrar dene.' : 'Bu hatayı daha önce de yaptın; ipuçlarına bir daha bak ve tekrar dene.';
        break;
      }
      default: metin = 'Konuyu kısaca toparlayalım: ' + konu.ozet; break;
    }
    k.mesaj = mesaj(tur, metin);
    return true;
  }

  function anlamadim(koc, konu, konular) {
    const k = koc.konu;
    const mcAcik = k.evre === 'soru' && k.soru && !k.soru.cozuldu;
    const tplAcik = k.evre === 'soru' && !k.soru && koc.aktif && koc.aktif.konu === konu.id && !koc.aktif.cozuldu;
    const sayac = mcAcik ? k.soru : tplAcik ? koc.aktif : k;
    const n = sayac.anlamadim + 1;
    const tur = COACH.nextMove({ olay: 'anlamadim', anlamadimSayisi: n, onkosulVar: dizi(konu.onkosullar).length > 0 });
    if (tur === 'onkosulaDon') {
      const o = konuBul(konular, konu.onkosullar[0]);
      if (o) {
        koc.konu = konuAcDurum(o.id);
        koc.konu.mesaj = mesaj('onkosulaDon', 'Önce şu konuya göz atalım: ' + o.ad);
        koc.aktif = null;
        return true;
      }
    }
    sayac.anlamadim = n;
    if (tur === 'adim') {
      if (mcAcik) {
        k.soru.yardimli = true;
        k.mesaj = mesaj('adim', 'Gel birlikte adım adım çözelim:\n' + satirlar(konu.sorular[k.soru.index].cozum));
      } else if (tplAcik) {
        koc.aktif.yardimli = true;
        const s = G.generate(koc.aktif.sablon, koc.aktif.tohum, koc.aktif.zorluk);
        k.mesaj = mesaj('adim', 'Gel birlikte adım adım çözelim:\n' + satirlar(s.adimlar));
      } else {
        k.mesaj = mesaj('adim', 'Bir örnekle bakalım:\n' + ornekMetni(konu, k));
      }
    } else {
      k.mesaj = mesaj('ozet', 'Konuyu kısaca toparlayalım: ' + konu.ozet);
    }
    return true;
  }

  function uygula(koc, eylem, veri, konular) {
    const k = koc.konu;
    const id = duz(veri) ? veri.id : undefined;
    if (eylem === 'konuAc' || eylem === 'konuBasla') {
      const yeni = konuBul(konular, id);
      if (!yeni) return false;
      koc.konu = konuAcDurum(yeni.id);
      if (eylem === 'konuBasla') koc.konu.evre = 'anlatim';
      koc.aktif = null;
      return true;
    }
    if (eylem === 'konuKapat') { koc.konu = null; koc.aktif = null; return true; }
    if (!k) return false;
    const konu = konuBul(konular, k.id);
    if (!konu) return false;
    switch (eylem) {
      case 'anlatimGit': {
        const yon = duz(veri) ? veri.yon : undefined;
        if (k.evre !== 'anlatim' || (yon !== 1 && yon !== -1)) return false;
        k.adim = Math.min(Math.max(0, dizi(konu.anlatim).length - 1), Math.max(0, k.adim + yon));
        k.mesaj = null;
        return true;
      }
      case 'ornekGoster':
        if (k.evre !== 'anlatim') return false;
        k.mesaj = mesaj('ornek', ornekMetni(konu, k));
        return true;
      case 'ozetGoster':
        if (k.evre !== 'anlatim') return false;
        k.mesaj = mesaj('ozet', konu.ozet);
        return true;
      case 'alistirma':
        if (k.evre === 'soru') return false;
        k.evre = 'soru';
        k.soru = null;
        if (!soruAc(koc, konu)) return false;
        return true;
      case 'sonraki':
        if (k.evre !== 'soru') return false;
        return soruAc(koc, konu);
      case 'sec':
        if (k.evre !== 'soru') return false;
        return sec(koc, konu, veri);
      case 'konuAnlamadim':
        if (k.evre === 'giris') return false;
        return anlamadim(koc, konu, konular);
      default: return false;
    }
  }

  function act(koc, eylem, veri, konular) {
    if (!duz(koc)) return koc;
    let y;
    try { y = klon(koc); } catch (e) { return koc; }
    if (!duz(y.ustalik)) y.ustalik = {};
    if (!tamSayi(y.sayac, 0)) y.sayac = 0;
    if (!('aktif' in y)) y.aktif = null;
    if (!EYLEMLER.includes(eylem)) return y;
    const gecici = klon(y);
    gecici.konu = normalizeKonu(y.konu, konular, y.aktif && y.aktif.konu) || null;
    let ok = false;
    try { ok = uygula(gecici, eylem, veri, konular); } catch (e) { ok = false; }
    if (!ok) return y;
    return gecici;
  }

  const api = { normalizeKonu, act, onkosulEksik, tohumUret, EYLEMLER };
  root.AGS_KOC_TOPIC = api;
  if (node) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
