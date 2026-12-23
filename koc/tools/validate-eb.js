/* Eğitim Bilimleri Koçu içerik doğrulayıcı — Türkçe hata listesi döner (boşsa geçerli). Asla fırlatmaz. */
'use strict';
const MATH = require('../math.js');
let katex = null;
try { katex = require('../vendor/katex/katex.min.js'); } catch (e) { katex = null; }

const KAYNAK_KODLARI = new Set(['KITAP', 'SB', 'DENEME', 'MEVZUAT-CS']);
const DOGRULAMA_DURUMLARI = new Set(['kaynakCozumlu', 'konuAnlatimiylaDogrulandi']);
const ID_RE = /^[a-z0-9-]+$/;

const nesne = (x) => x !== null && typeof x === 'object' && !Array.isArray(x);
const dolu = (x) => typeof x === 'string' && x.trim() !== '';
const tamSayi = (x, min) => typeof x === 'number' && Number.isInteger(x) && x >= min;

function metinDogrula(val, konum, e) {
  if (typeof val !== 'string') return;
  const parcalar = MATH.parts(val);
  if (!parcalar) {
    e(konum + ': dengesiz veya boş "$" matematik ayracı.');
    return;
  }
  if (!katex) return;
  parcalar.forEach((p) => {
    if (p.tur !== 'matematik') return;
    try { katex.renderToString(p.v, { throwOnError: true, strict: 'ignore' }); }
    catch (err) { e(konum + ': geçersiz LaTeX ($' + p.v + '$): ' + err.message); }
  });
}

// Başka şıklara/yargılara gönderme yapan şıklar karıştırılırsa anlamını yitirir; siralamaSabit: true zorunlu.
const SIRA_BAGIMLI_RE = /\b(hepsi|hiçbiri|ikisi de|her ikisi|yukarıdakilerin|yukarıdaki(ler)?)\b|^\s*Yalnız\s|^\s*(Yalnız\s+)?[IVX]+(\s*(,|ve|ile)\s*[IVX]+)*\s*\.?\s*$|^\s*[A-E]\s*(ve|,)\s*[A-E]\s*$/i;

function kaynakNesnesiDogrula(kaynak, konum, e) {
  if (!nesne(kaynak)) {
    e(konum + '.kaynak bir nesne olmalı.');
    return;
  }
  if (!KAYNAK_KODLARI.has(kaynak.kod)) {
    e(konum + '.kaynak.kod geçersiz: "' + kaynak.kod + '".');
  }
  if (kaynak.test !== undefined && !dolu(kaynak.test)) {
    e(konum + '.kaynak.test boş olamaz.');
  }
  if (kaynak.soruNo !== undefined && !tamSayi(kaynak.soruNo, 1)) {
    e(konum + '.kaynak.soruNo en az 1 olan tam sayı olmalı.');
  }
  if (!tamSayi(kaynak.basiliSayfa, 1)) {
    e(konum + '.kaynak.basiliSayfa en az 1 olan tam sayı olmalı.');
  }
  if (!tamSayi(kaynak.pdfSayfa, 1)) {
    e(konum + '.kaynak.pdfSayfa en az 1 olan tam sayı olmalı.');
  }
}

function soruDogrula(s, konum, baglam, tumSoruIdleri, derslerMap, konularMap, e) {
  if (!nesne(s)) {
    e(konum + ' bir nesne olmalı.');
    return false;
  }
  if (!dolu(s.id) || !ID_RE.test(s.id)) {
    e(konum + '.id yalnızca küçük harf, rakam ve tire (-) içermeli.');
  } else if (tumSoruIdleri.has(s.id)) {
    e(konum + ': soru id\'si "' + s.id + '" tüm havuzda tekrar ediyor.');
  } else {
    tumSoruIdleri.add(s.id);
  }

  if (!dolu(s.soru)) e(konum + '.soru boş veya eksik.');
  else metinDogrula(s.soru, konum + '.soru', e);

  kaynakNesnesiDogrula(s.kaynak, konum, e);

  if (s.siralamaSabit !== undefined && typeof s.siralamaSabit !== 'boolean') {
    e(konum + '.siralamaSabit boolean olmalı.');
  }

  if (s.dogrulanmadi === true) {
    if (!dolu(s.dogrulanmamaNedeni)) {
      e(konum + ': dogrulanmadi: true ise "dogrulanmamaNedeni" zorunludur.');
    }
    return false;
  }

  // Doğrulanmış soru kontrolleri
  if (!nesne(s.dogrulama) || !DOGRULAMA_DURUMLARI.has(s.dogrulama.durum)) {
    e(konum + '.dogrulama.durum "kaynakCozumlu" veya "konuAnlatimiylaDogrulandi" olmalı.');
  } else if (s.dogrulama.not !== undefined && typeof s.dogrulama.not !== 'string') {
    e(konum + '.dogrulama.not metin olmalı.');
  }
  if (nesne(s.dogrulama)) {
    const ks = s.dogrulama.kaynakSorusu;
    if (ks !== undefined && typeof ks !== 'boolean') e(konum + '.dogrulama.kaynakSorusu boolean olmalı.');
    if (ks === false && nesne(s.kaynak) && s.kaynak.soruNo !== undefined) {
      e(konum + ': kaynakSorusu: false ise kaynak.soruNo bulunmamalı (kaynak sorusu iddiası).');
    }
    if (s.dogrulama.durum === 'konuAnlatimiylaDogrulandi' && ks !== false) {
      e(konum + ': konuAnlatimiylaDogrulandi soruları kaynakSorusu: false ile etiketlenmeli.');
    }
  }

  if (!s.siralamaSabit && Array.isArray(s.secenekler) && s.secenekler.some((o) => nesne(o) && typeof o.metin === 'string' && SIRA_BAGIMLI_RE.test(o.metin))) {
    e(konum + ': "hepsi / I ve II / ikisi de / yalnız…" türü sıraya bağımlı şık var; siralamaSabit: true olmalı.');
  }

  // Bağlamına göre konu / kavram / yanılgı kümesini çöz
  let hedefKonu = null;
  if (baglam.tur === 'konu') {
    hedefKonu = baglam.konuMeta;
    if (s.rol !== 'alistirma' && s.rol !== 'konuTesti') {
      e(konum + '.rol "alistirma" veya "konuTesti" olmalı.');
    }
    if (!dolu(s.altKavram) || !hedefKonu.kavramlar.has(s.altKavram)) {
      e(konum + '.altKavram "' + s.altKavram + '" bu konunun kavramları arasında yok.');
    }
  } else if (baglam.tur === 'unite') {
    if (!dolu(s.konuId) || !konularMap.has(s.konuId)) {
      e(konum + '.konuId "' + s.konuId + '" mevcut bir konu değil.');
    } else {
      hedefKonu = konularMap.get(s.konuId);
      if (hedefKonu.dersId !== baglam.dersId) {
        e(konum + '.konuId "' + s.konuId + '" bu ünitenin dersine (' + baglam.dersId + ') ait değil.');
      }
      if (!dolu(s.altKavram) || !hedefKonu.kavramlar.has(s.altKavram)) {
        e(konum + '.altKavram "' + s.altKavram + '" ilgili konunun (' + s.konuId + ') kavramları arasında yok.');
      }
    }
  } else if (baglam.tur === 'deneme') {
    if (!dolu(s.dersId) || !ID_RE.test(s.dersId)) {
      e(konum + '.dersId geçerli bir ders kimliği olmalı.');
    }
    if (s.konuId !== undefined) {
      if (!dolu(s.konuId) || !konularMap.has(s.konuId)) {
        e(konum + '.konuId "' + s.konuId + '" mevcut bir konu değil.');
      } else {
        hedefKonu = konularMap.get(s.konuId);
        if (s.altKavram !== undefined && (!dolu(s.altKavram) || !hedefKonu.kavramlar.has(s.altKavram))) {
          e(konum + '.altKavram "' + s.altKavram + '" ilgili konunun kavramları arasında yok.');
        }
      }
    }
  }

  const secOk = Array.isArray(s.secenekler);
  if (!secOk || (s.secenekler.length !== 4 && s.secenekler.length !== 5)) {
    e(konum + '.secenekler 4 veya 5 seçenek içermeli.');
  }
  const dogruOk = Number.isInteger(s.dogru) && secOk && s.dogru >= 0 && s.dogru < s.secenekler.length;
  if (!dogruOk) {
    e(konum + '.dogru geçerli bir seçenek indeksi (tam sayı) olmalı.');
  }

  if (secOk) {
    s.secenekler.forEach((o, j) => {
      const q = konum + '.secenekler[' + j + ']';
      if (!nesne(o)) {
        e(q + ' bir nesne olmalı.');
        return;
      }
      if (!dolu(o.metin)) e(q + '.metin boş veya eksik.');
      else metinDogrula(o.metin, q + '.metin', e);

      if (j === s.dogru) {
        if (o.yanilgi !== undefined) e(q + ': doğru seçenekte "yanilgi" olamaz.');
      } else {
        if (baglam.tur === 'deneme' && !hedefKonu) {
          if (!dolu(o.yanilgiNotu) && !dolu(o.yanilgi)) {
            e(q + ': yanlış seçenekte "yanilgiNotu" veya "yanilgi" zorunludur.');
          }
          if (o.yanilgiNotu !== undefined) metinDogrula(o.yanilgiNotu, q + '.yanilgiNotu', e);
        } else {
          if (!dolu(o.yanilgi)) {
            e(q + ': yanlış seçenekte "yanilgi" kimliği zorunludur.');
          } else if (hedefKonu && !hedefKonu.yanilgilar.has(o.yanilgi)) {
            e(q + '.yanilgi "' + o.yanilgi + '" ilgili konunun yanılgıları arasında yok.');
          }
        }
      }
    });
  }

  if (!Array.isArray(s.cozum) || s.cozum.length < 1) {
    e(konum + '.cozum en az 1 adımlık bir dizi olmalı.');
  } else {
    s.cozum.forEach((c, j) => {
      if (!dolu(c)) e(konum + '.cozum[' + j + '] boş veya metin değil.');
      else metinDogrula(c, konum + '.cozum[' + j + ']', e);
    });
  }

  return true;
}

function validateEb(paket) {
  const hatalar = [];
  const hata = (m) => hatalar.push(m);
  if (!nesne(paket)) return ['Veri paketi bir nesne olmalı.'];

  const dersler = Array.isArray(paket.dersler) ? paket.dersler : null;
  const konular = Array.isArray(paket.konular) ? paket.konular : null;
  const uniteTestleri = Array.isArray(paket.uniteTestleri) ? paket.uniteTestleri : null;
  const denemeler = Array.isArray(paket.denemeler) ? paket.denemeler : null;

  if (!dersler) hata('"dersler" bir dizi olmalı.');
  if (!konular) hata('"konular" bir dizi olmalı.');
  if (!uniteTestleri) hata('"uniteTestleri" bir dizi olmalı.');
  if (!denemeler) hata('"denemeler" bir dizi olmalı.');
  if (!dersler || !konular || !uniteTestleri || !denemeler) return hatalar;

  // 1) dersler
  const derslerMap = new Map();
  dersler.forEach((d, i) => {
    const etiket = nesne(d) && dolu(d.id) ? d.id : 'dersler[' + i + ']';
    const e = (m) => hata('[ders:' + etiket + '] ' + m);
    if (!nesne(d)) return e('bir nesne olmalı.');
    if (!dolu(d.id) || !ID_RE.test(d.id)) e('"id" yalnızca küçük harf, rakam ve tire (-) içermeli.');
    else if (derslerMap.has(d.id)) e('ders id\'si tekrar ediyor.');
    else derslerMap.set(d.id, d);
    if (!dolu(d.ad)) e('"ad" boş veya eksik.');
    if (!tamSayi(d.sira, 1)) e('"sira" en az 1 olan tam sayı olmalı.');
    if (d.aciklama !== undefined && typeof d.aciklama !== 'string') e('"aciklama" metin olmalı.');
  });

  // 2) konular ön indeks (id, dersId, kavramlar, yanilgilar)
  const konularMap = new Map();
  const gorulenKonuId = new Set();
  konular.forEach((k, i) => {
    if (!nesne(k) || !dolu(k.id)) return;
    if (gorulenKonuId.has(k.id)) {
      hata('[' + k.id + '] konu id\'si tekrar ediyor (konular[' + i + ']).');
      return;
    }
    gorulenKonuId.add(k.id);
    const kavramlar = new Set();
    if (Array.isArray(k.kavramlar)) {
      k.kavramlar.forEach((kv) => { if (nesne(kv) && dolu(kv.id)) kavramlar.add(kv.id); });
    }
    const yanilgilar = new Set();
    if (Array.isArray(k.yanilgilar)) {
      k.yanilgilar.forEach((y) => { if (nesne(y) && dolu(y.id)) yanilgilar.add(y.id); });
    }
    konularMap.set(k.id, { dersId: k.dersId, kavramlar, yanilgilar });
  });

  const tumSoruIdleri = new Set();

  // Ek havuz: cevabı yalnız yayınevi anahtarına dayanan sorular. "dogrulama" taşıyamaz; doğrulanmış sorularla karışmaz.
  (Array.isArray(paket.ekHavuz) ? paket.ekHavuz : []).forEach((t, i) => {
    const e = (m) => hata('[ek:' + (nesne(t) && dolu(t.id) ? t.id : i) + '] ' + m);
    if (!nesne(t) || !dolu(t.id) || !/^ek-[a-z0-9-]+$/.test(t.id)) return e('"id" "ek-" ile başlamalı.');
    if (!dolu(t.ad)) e('"ad" boş veya eksik.');
    if (!Array.isArray(t.sorular) || !t.sorular.length) return e('"sorular" en az 1 soru içermeli.');
    t.sorular.forEach((s, j) => {
      const p = 'sorular[' + j + ']';
      if (!nesne(s) || !dolu(s.id) || !ID_RE.test(s.id)) return e(p + '.id geçersiz.');
      if (tumSoruIdleri.has(s.id)) e(p + ': soru id\'si "' + s.id + '" tekrar ediyor.');
      tumSoruIdleri.add(s.id);
      if (s.dogrulama !== undefined) e(p + ': ek havuz sorusu "dogrulama" taşıyamaz.');
      if (!dolu(s.soru)) e(p + '.soru boş veya eksik.');
      else metinDogrula(s.soru, p + '.soru', e);
      if (s.img !== undefined && !/^quiz\/[\w./-]+\.png$/.test(s.img)) e(p + '.img geçersiz.');
      kaynakNesnesiDogrula(s.kaynak, p, e);
      if (!Array.isArray(s.secenekler) || s.secenekler.length !== 5 || !s.secenekler.every((o) => nesne(o) && dolu(o.metin))) return e(p + '.secenekler 5 dolu seçenek içermeli.');
      if (!tamSayi(s.dogru, 0) || s.dogru > 4) e(p + '.dogru geçerli bir seçenek indeksi olmalı.');
      if (!s.siralamaSabit && s.secenekler.some((o) => SIRA_BAGIMLI_RE.test(o.metin))) e(p + ': sıraya bağımlı şık var; siralamaSabit: true olmalı.');
    });
  });

  // 3) konular tam doğrulama
  konular.forEach((k, i) => {
    const etiket = nesne(k) && dolu(k.id) ? k.id : 'konular[' + i + ']';
    const e = (m) => hata('[' + etiket + '] ' + m);
    if (!nesne(k)) return e('konu bir nesne olmalı.');

    for (const alan of ['id', 'dersId', 'ad', 'ozet']) {
      if (!dolu(k[alan])) e('"' + alan + '" alanı boş veya eksik.');
    }
    if (dolu(k.id) && !ID_RE.test(k.id)) e('"id" yalnızca küçük harf, rakam ve tire (-) içermeli.');
    if (dolu(k.dersId) && !derslerMap.has(k.dersId)) e('"dersId" "' + k.dersId + '" dersler listesinde yok.');
    if (!tamSayi(k.sira, 1)) e('"sira" en az 1 olan tam sayı olmalı.');
    if (dolu(k.ozet)) metinDogrula(k.ozet, 'ozet', e);

    // onkosullar
    if (!Array.isArray(k.onkosullar)) e('"onkosullar" bir dizi olmalı.');
    else k.onkosullar.forEach((o, j) => {
      if (!dolu(o) || !konularMap.has(o)) e('onkosullar[' + j + '] "' + o + '" mevcut bir konu değil.');
      else if (o === k.id) e('onkosullar[' + j + ']: konu kendisini ön koşul olarak gösteremez.');
    });

    // kaynaklar
    if (!Array.isArray(k.kaynaklar) || k.kaynaklar.length < 1) e('"kaynaklar" en az 1 kaynak içermeli.');
    else k.kaynaklar.forEach((ky, j) => {
      const p = 'kaynaklar[' + j + ']';
      if (!nesne(ky)) return e(p + ' bir nesne olmalı.');
      if (!KAYNAK_KODLARI.has(ky.kod)) e(p + '.kod geçersiz: "' + ky.kod + '".');
      if (!dolu(ky.basiliSayfa)) e(p + '.basiliSayfa boş veya eksik.');
      if (!dolu(ky.pdfSayfa)) e(p + '.pdfSayfa boş veya eksik.');
    });

    // kavramlar
    const kavramSet = new Set();
    if (!Array.isArray(k.kavramlar) || k.kavramlar.length < 2) e('"kavramlar" en az 2 kavram içermeli.');
    else {
      k.kavramlar.forEach((kv, j) => {
        const p = 'kavramlar[' + j + ']';
        if (!nesne(kv)) return e(p + ' bir nesne olmalı.');
        if (!dolu(kv.id) || !ID_RE.test(kv.id)) e(p + '.id yalnızca küçük harf, rakam ve tire (-) içermeli.');
        else if (kavramSet.has(kv.id)) e(p + ': kavram id\'si "' + kv.id + '" tekrar ediyor.');
        else kavramSet.add(kv.id);
        if (!dolu(kv.ad)) e(p + '.ad boş veya eksik.');
        if (!dolu(kv.tanim)) e(p + '.tanim boş veya eksik.');
        else metinDogrula(kv.tanim, p + '.tanim', e);
      });
      k.kavramlar.forEach((kv, j) => {
        if (!nesne(kv) || kv.karisir === undefined) return;
        const p = 'kavramlar[' + j + '].karisir';
        if (!Array.isArray(kv.karisir)) return e(p + ' bir dizi olmalı.');
        kv.karisir.forEach((kid, idx) => {
          if (!dolu(kid) || !kavramSet.has(kid)) e(p + '[' + idx + '] "' + kid + '" bu konunun kavramları arasında yok.');
          else if (kid === kv.id) e(p + '[' + idx + ']: kavram kendisiyle karıştırılamaz.');
        });
      });
    }

    // anlatim
    const anlatimLen = Array.isArray(k.anlatim) ? k.anlatim.length : 0;
    if (!Array.isArray(k.anlatim) || anlatimLen < 2) e('"anlatim" en az 2 adımlık bir dizi olmalı.');
    else k.anlatim.forEach((a, j) => {
      const p = 'anlatim[' + j + ']';
      if (!nesne(a)) return e(p + ' bir nesne olmalı.');
      if (!dolu(a.baslik)) e(p + '.baslik boş veya eksik.');
      if (!dolu(a.metin)) e(p + '.metin boş veya eksik.');
      else metinDogrula(a.metin, p + '.metin', e);
      if (a.ornek !== undefined) {
        if (typeof a.ornek !== 'string') e(p + '.ornek metin olmalı.');
        else metinDogrula(a.ornek, p + '.ornek', e);
      }
      if (a.uyari !== undefined) {
        if (typeof a.uyari !== 'string') e(p + '.uyari metin olmalı.');
        else metinDogrula(a.uyari, p + '.uyari', e);
      }
      if (a.tablo !== undefined) {
        if (!nesne(a.tablo)) e(p + '.tablo bir nesne olmalı.');
        else {
          const bas = a.tablo.basliklar;
          const sat = a.tablo.satirlar;
          if (!Array.isArray(bas) || bas.length < 2) e(p + '.tablo.basliklar en az 2 sütun içermeli.');
          else bas.forEach((h, hi) => {
            if (!dolu(h)) e(p + '.tablo.basliklar[' + hi + '] boş.');
            else metinDogrula(h, p + '.tablo.basliklar[' + hi + ']', e);
          });
          if (!Array.isArray(sat) || sat.length < 1) e(p + '.tablo.satirlar en az 1 satır içermeli.');
          else sat.forEach((row, ri) => {
            if (!Array.isArray(row)) return e(p + '.tablo.satirlar[' + ri + '] bir dizi olmalı.');
            if (Array.isArray(bas) && row.length !== bas.length) {
              e(p + '.tablo.satirlar[' + ri + '] sütun sayısı (' + row.length + ') başlık sayısıyla (' + bas.length + ') eşleşmiyor.');
            }
            row.forEach((cell, ci) => {
              if (typeof cell !== 'string') e(p + '.tablo.satirlar[' + ri + '][' + ci + '] metin olmalı.');
              else metinDogrula(cell, p + '.tablo.satirlar[' + ri + '][' + ci + ']', e);
            });
          });
        }
      }
    });

    // calisilmisOrnekler
    if (!Array.isArray(k.calisilmisOrnekler) || k.calisilmisOrnekler.length < 2) {
      e('"calisilmisOrnekler" en az 2 örnek içermeli.');
    } else k.calisilmisOrnekler.forEach((o, j) => {
      const p = 'calisilmisOrnekler[' + j + ']';
      if (!nesne(o)) return e(p + ' bir nesne olmalı.');
      if (!dolu(o.soru)) e(p + '.soru boş veya eksik.');
      else metinDogrula(o.soru, p + '.soru', e);
      if (!dolu(o.cevap)) e(p + '.cevap boş veya eksik.');
      else metinDogrula(o.cevap, p + '.cevap', e);
      if (!Array.isArray(o.adimlar) || o.adimlar.length < 1) e(p + '.adimlar en az 1 adım içermeli.');
      else o.adimlar.forEach((s, idx) => {
        if (!dolu(s)) e(p + '.adimlar[' + idx + '] boş veya metin değil.');
        else metinDogrula(s, p + '.adimlar[' + idx + ']', e);
      });
    });

    // ipuclari
    if (!Array.isArray(k.ipuclari) || k.ipuclari.length < 2) e('"ipuclari" en az 2 ipucu içermeli.');
    else k.ipuclari.forEach((s, j) => {
      if (!dolu(s)) e('ipuclari[' + j + '] boş veya metin değil.');
      else metinDogrula(s, 'ipuclari[' + j + ']', e);
    });

    // yanilgilar
    const yanilgiSet = new Set();
    if (!Array.isArray(k.yanilgilar) || k.yanilgilar.length < 2) e('"yanilgilar" en az 2 yanılgı içermeli.');
    else k.yanilgilar.forEach((y, j) => {
      const p = 'yanilgilar[' + j + ']';
      if (!nesne(y)) return e(p + ' bir nesne olmalı.');
      for (const alan of ['id', 'ad', 'neden', 'hatirlatma']) {
        if (!dolu(y[alan])) e(p + '.' + alan + ' boş veya eksik.');
      }
      if (dolu(y.id)) {
        if (!ID_RE.test(y.id)) e(p + '.id yalnızca küçük harf, rakam ve tire (-) içermeli.');
        if (yanilgiSet.has(y.id)) e(p + ': yanılgı id\'si "' + y.id + '" tekrar ediyor.');
        yanilgiSet.add(y.id);
      }
      if (dolu(y.neden)) metinDogrula(y.neden, p + '.neden', e);
      if (dolu(y.hatirlatma)) metinDogrula(y.hatirlatma, p + '.hatirlatma', e);
      if (!Number.isInteger(y.ilgiliAdim) || y.ilgiliAdim < 0 || (anlatimLen > 0 && y.ilgiliAdim >= anlatimLen)) {
        e(p + '.ilgiliAdim geçerli bir anlatım adım indeksi olmalı (0..' + Math.max(0, anlatimLen - 1) + ').');
      }
      if (y.karisanKavramlar !== undefined) {
        if (!Array.isArray(y.karisanKavramlar)) e(p + '.karisanKavramlar bir dizi olmalı.');
        else y.karisanKavramlar.forEach((cid, idx) => {
          if (!dolu(cid) || !kavramSet.has(cid)) e(p + '.karisanKavramlar[' + idx + '] "' + cid + '" kavramlar arasında yok.');
        });
      }
    });

    // sorular
    if (!Array.isArray(k.sorular)) e('"sorular" bir dizi olmalı.');
    else {
      let alistirmaSay = 0;
      let konuTestiSay = 0;
      const meta = konularMap.get(k.id) || { dersId: k.dersId, kavramlar: kavramSet, yanilgilar: yanilgiSet };
      k.sorular.forEach((s, j) => {
        const ok = soruDogrula(s, 'sorular[' + j + ']', { tur: 'konu', konuMeta: meta }, tumSoruIdleri, derslerMap, konularMap, e);
        if (ok) {
          if (s.rol === 'alistirma') alistirmaSay++;
          if (s.rol === 'konuTesti') konuTestiSay++;
        }
      });
      if (alistirmaSay < 2) e('en az 2 doğrulanmış "alistirma" sorusu olmalı (bulunan: ' + alistirmaSay + ').');
      if (konuTestiSay < 4) e('en az 4 doğrulanmış "konuTesti" sorusu olmalı (bulunan: ' + konuTestiSay + ').');
    }
  });

  // 4) Ön koşul döngü kontrolü (DFS)
  const kenar = new Map();
  konular.forEach((k) => {
    if (!nesne(k) || !dolu(k.id) || kenar.has(k.id)) return;
    kenar.set(k.id, Array.isArray(k.onkosullar) ? k.onkosullar.filter((o) => dolu(o) && konularMap.has(o) && o !== k.id) : []);
  });
  const durum = new Map();
  const yol = [];
  const dongu = (id) => {
    durum.set(id, 1); yol.push(id);
    for (const o of kenar.get(id)) {
      if (durum.get(o) === 1) {
        const c = yol.slice(yol.indexOf(o));
        hata('[' + c[0] + '] ön koşul döngüsü var: ' + c.concat(c[0]).join(' -> ') + '.');
      } else if (!durum.has(o)) dongu(o);
    }
    yol.pop(); durum.set(id, 2);
  };
  for (const id of kenar.keys()) if (!durum.has(id)) dongu(id);

  // 5) uniteTestleri
  const gorulenUnite = new Set();
  uniteTestleri.forEach((u, i) => {
    const etiket = nesne(u) && dolu(u.id) ? u.id : 'uniteTestleri[' + i + ']';
    const e = (m) => hata('[unite:' + etiket + '] ' + m);
    if (!nesne(u)) return e('bir nesne olmalı.');
    if (!dolu(u.id) || !ID_RE.test(u.id)) e('"id" yalnızca küçük harf, rakam ve tire (-) içermeli.');
    else if (gorulenUnite.has(u.id)) e('ünite testi id\'si tekrar ediyor.');
    else gorulenUnite.add(u.id);
    if (!dolu(u.dersId) || !derslerMap.has(u.dersId)) e('"dersId" "' + u.dersId + '" dersler listesinde yok.');
    if (!dolu(u.ad)) e('"ad" boş veya eksik.');
    if (!Array.isArray(u.sorular)) return e('"sorular" bir dizi olmalı.');
    let gecerliSay = 0;
    u.sorular.forEach((s, j) => {
      if (soruDogrula(s, 'sorular[' + j + ']', { tur: 'unite', dersId: u.dersId }, tumSoruIdleri, derslerMap, konularMap, e)) {
        gecerliSay++;
      }
    });
    if (gecerliSay < 8) e('en az 8 doğrulanmış ünite testi sorusu olmalı (bulunan: ' + gecerliSay + ').');
  });

  // 6) denemeler
  const gorulenDeneme = new Set();
  denemeler.forEach((dn, i) => {
    const etiket = nesne(dn) && dolu(dn.id) ? dn.id : 'denemeler[' + i + ']';
    const e = (m) => hata('[deneme:' + etiket + '] ' + m);
    if (!nesne(dn)) return e('bir nesne olmalı.');
    if (!dolu(dn.id) || !ID_RE.test(dn.id)) e('"id" yalnızca küçük harf, rakam ve tire (-) içermeli.');
    else if (gorulenDeneme.has(dn.id)) e('deneme id\'si tekrar ediyor.');
    else gorulenDeneme.add(dn.id);
    if (!dolu(dn.ad)) e('"ad" boş veya eksik.');
    if (!tamSayi(dn.sureDk, 1)) e('"sureDk" en az 1 olan tam sayı olmalı.');
    if (dn.mevzuatSayisi !== undefined && !tamSayi(dn.mevzuatSayisi, 0)) e('"mevzuatSayisi" en az 0 olan tam sayı olmalı.');
    if (!nesne(dn.kaynak) || dn.kaynak.kod !== 'DENEME' || !Array.isArray(dn.kaynak.pdfSayfaAraligi) || dn.kaynak.pdfSayfaAraligi.length !== 2 || !tamSayi(dn.kaynak.pdfSayfaAraligi[0], 1) || !tamSayi(dn.kaynak.pdfSayfaAraligi[1], 1) || dn.kaynak.pdfSayfaAraligi[0] > dn.kaynak.pdfSayfaAraligi[1]) {
      e('"kaynak" { kod: "DENEME", pdfSayfaAraligi: [min, max] } biçiminde olmalı.');
    }
    if (!Array.isArray(dn.sorular)) return e('"sorular" bir dizi olmalı.');
    dn.sorular.forEach((s, j) => {
      soruDogrula(s, 'sorular[' + j + ']', { tur: 'deneme' }, tumSoruIdleri, derslerMap, konularMap, e);
    });
  });

  return hatalar;
}

module.exports = { validateEb };

if (require.main === module) {
  const { errors } = require('./build-eb.js').buildEb();
  if (errors.length) {
    console.error(errors.length + ' hata bulundu:');
    errors.forEach((m) => console.error('  - ' + m));
    process.exit(1);
  }
  console.log('validate-eb: içerik temiz');
}
