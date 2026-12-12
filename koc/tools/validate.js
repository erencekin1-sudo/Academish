/* İçerik doğrulayıcı — Konu[] alır, Türkçe hata mesajı listesi döner (boşsa geçerli). Asla fırlatmaz. */
'use strict';
const fs = require('fs');
const path = require('path');
const G = require('../engine/generate.js');
const MATH = require('../math.js');
let katex = null;
try { katex = require('../vendor/katex/katex.min.js'); } catch (e) { katex = null; }

const sablonDizini = path.join(__dirname, '..', 'templates');
for (const f of fs.readdirSync(sablonDizini).sort()) {
  if (f.endsWith('.js') && !f.endsWith('.test.js')) require(path.join(sablonDizini, f));
}

const nesne = (x) => x !== null && typeof x === 'object' && !Array.isArray(x);
const dolu = (x) => typeof x === 'string' && x.trim() !== '';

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

function konuDogrula(k, etiket, tumIdler, sablonlar, hata) {
  const e = (msg) => hata('[' + etiket + '] ' + msg);

  for (const alan of ['id', 'ad', 'ozet']) {
    if (!dolu(k[alan])) e('"' + alan + '" alanı boş veya eksik.');
  }
  if (dolu(k.id) && !/^[a-z0-9-]+$/.test(k.id)) {
    e('"id" yalnızca küçük harf, rakam ve tire (-) içermeli.');
  }
  if (dolu(k.ozet)) metinDogrula(k.ozet, 'ozet', e);

  // anlatim
  if (!Array.isArray(k.anlatim) || k.anlatim.length < 1) e('"anlatim" en az 1 adımlık bir dizi olmalı.');
  else k.anlatim.forEach((a, i) => {
    if (!nesne(a)) return e('anlatim[' + i + '] bir nesne olmalı.');
    if (!dolu(a.baslik)) e('anlatim[' + i + '].baslik boş veya eksik.');
    if (!dolu(a.metin)) e('anlatim[' + i + '].metin boş veya eksik.');
    else metinDogrula(a.metin, 'anlatim[' + i + '].metin', e);
    if (a.ornek !== undefined && typeof a.ornek !== 'string') e('anlatim[' + i + '].ornek metin olmalı.');
    else if (typeof a.ornek === 'string') metinDogrula(a.ornek, 'anlatim[' + i + '].ornek', e);
  });

  // calisilmisOrnekler
  if (!Array.isArray(k.calisilmisOrnekler)) e('"calisilmisOrnekler" bir dizi olmalı.');
  else k.calisilmisOrnekler.forEach((o, i) => {
    const p = 'calisilmisOrnekler[' + i + ']';
    if (!nesne(o)) return e(p + ' bir nesne olmalı.');
    if (!dolu(o.soru)) e(p + '.soru boş veya eksik.');
    else metinDogrula(o.soru, p + '.soru', e);
    if (!dolu(o.cevap)) e(p + '.cevap boş veya eksik.');
    else metinDogrula(o.cevap, p + '.cevap', e);
    if (!Array.isArray(o.adimlar) || o.adimlar.length < 1) e(p + '.adimlar en az 1 adımlık bir dizi olmalı.');
    else o.adimlar.forEach((s, j) => {
      if (!dolu(s)) e(p + '.adimlar[' + j + '] boş veya metin değil.');
      else metinDogrula(s, p + '.adimlar[' + j + ']', e);
    });
  });

  // ipuclari
  if (!Array.isArray(k.ipuclari) || k.ipuclari.length < 2) e('"ipuclari" en az 2 ipucu içermeli.');
  else k.ipuclari.forEach((s, i) => {
    if (!dolu(s)) e('ipuclari[' + i + '] boş veya metin değil.');
    else metinDogrula(s, 'ipuclari[' + i + ']', e);
  });

  // yanilgilar
  const yanilgiIdleri = new Set();
  if (!Array.isArray(k.yanilgilar)) e('"yanilgilar" bir dizi olmalı.');
  else k.yanilgilar.forEach((y, i) => {
    const p = 'yanilgilar[' + i + ']';
    if (!nesne(y)) return e(p + ' bir nesne olmalı.');
    for (const alan of ['id', 'ad', 'neden', 'hatirlatma']) {
      if (!dolu(y[alan])) e(p + '.' + alan + ' boş veya eksik.');
    }
    if (dolu(y.neden)) metinDogrula(y.neden, p + '.neden', e);
    if (dolu(y.hatirlatma)) metinDogrula(y.hatirlatma, p + '.hatirlatma', e);
    if (dolu(y.id)) {
      if (yanilgiIdleri.has(y.id)) e(p + ': yanılgı id\'si "' + y.id + '" bu konuda tekrar ediyor.');
      yanilgiIdleri.add(y.id);
    }
  });

  // sorular
  if (!Array.isArray(k.sorular)) e('"sorular" bir dizi olmalı.');
  else k.sorular.forEach((s, i) => {
    const p = 'sorular[' + i + ']';
    if (!nesne(s)) return e(p + ' bir nesne olmalı.');
    if (!dolu(s.soru)) e(p + '.soru boş veya eksik.');
    else metinDogrula(s.soru, p + '.soru', e);
    const secenekOk = Array.isArray(s.secenekler);
    if (!secenekOk || s.secenekler.length < 3) e(p + '.secenekler en az 3 seçenek içermeli.');
    if (secenekOk) s.secenekler.forEach((o, j) => {
      const q = p + '.secenekler[' + j + ']';
      if (!nesne(o)) return e(q + ' bir nesne olmalı.');
      if (!dolu(o.metin)) e(q + '.metin boş veya eksik.');
      else metinDogrula(o.metin, q + '.metin', e);
      if (o.yanilgi !== undefined) {
        if (j === s.dogru) e(q + ': doğru seçenekte "yanilgi" olamaz.');
        else if (!dolu(o.yanilgi) || !yanilgiIdleri.has(o.yanilgi)) {
          e(q + '.yanilgi "' + o.yanilgi + '" bu konunun yanılgıları arasında yok.');
        }
      }
    });
    if (!Number.isInteger(s.dogru) || (secenekOk && (s.dogru < 0 || s.dogru >= s.secenekler.length))) {
      e(p + '.dogru geçerli bir seçenek indeksi (tam sayı) olmalı.');
    }
    if (!Array.isArray(s.cozum) || s.cozum.length < 1) e(p + '.cozum en az 1 adımlık bir dizi olmalı.');
    else s.cozum.forEach((c, j) => {
      if (!dolu(c)) e(p + '.cozum[' + j + '] boş veya metin değil.');
      else metinDogrula(c, p + '.cozum[' + j + ']', e);
    });
  });

  // soruTipleri
  if (!Array.isArray(k.soruTipleri)) e('"soruTipleri" bir dizi olmalı.');
  else k.soruTipleri.forEach((t, i) => {
    const p = 'soruTipleri[' + i + ']';
    if (!nesne(t)) return e(p + ' bir nesne olmalı.');
    const sb = dolu(t.sablon) ? sablonlar.get(t.sablon) : undefined;
    if (!sb) e(p + '.sablon "' + t.sablon + '" kayıtlı bir şablon değil.');
    const z = t.zorluk;
    if (!Array.isArray(z) || z.length !== 2 || !Number.isInteger(z[0]) || !Number.isInteger(z[1])) {
      e(p + '.zorluk [min, max] biçiminde iki tam sayı olmalı.');
    } else if (z[0] > z[1]) {
      e(p + '.zorluk için min, max değerinden büyük olamaz.');
    } else if (sb && (z[0] < sb.zorlukAraligi[0] || z[1] > sb.zorlukAraligi[1])) {
      e(p + '.zorluk [' + z + '] şablonun aralığı [' + sb.zorlukAraligi + '] dışında.');
    }
  });

  if (Array.isArray(k.sorular) && Array.isArray(k.soruTipleri) && k.sorular.length === 0 && k.soruTipleri.length === 0) {
    e('"sorular" veya "soruTipleri" en az birinde içerik olmalı; aksi halde konu çalışılamaz.');
  }

  // onkosullar
  if (!Array.isArray(k.onkosullar)) e('"onkosullar" bir dizi olmalı.');
  else k.onkosullar.forEach((o, i) => {
    if (!dolu(o) || !tumIdler.has(o)) e('onkosullar[' + i + '] "' + o + '" mevcut bir konu değil.');
    else if (o === k.id) e('onkosullar[' + i + ']: konu kendisini ön koşul olarak gösteremez.');
  });
}

function validate(konular) {
  const hatalar = [];
  const hata = (m) => hatalar.push(m);
  if (!Array.isArray(konular)) return ['Konu listesi bir dizi olmalı.'];

  const sablonlar = new Map(G.list().map((t) => [t.id, t]));
  const etiketler = konular.map((k, i) => (nesne(k) && dolu(k.id) ? k.id : 'konular[' + i + ']'));
  const tumIdler = new Set();
  const gorulen = new Set();
  konular.forEach((k, i) => {
    if (!nesne(k) || !dolu(k.id)) return;
    if (gorulen.has(k.id)) hata('[' + k.id + '] konu id\'si tekrar ediyor (konular[' + i + ']).');
    gorulen.add(k.id);
    tumIdler.add(k.id);
  });

  konular.forEach((k, i) => {
    if (!nesne(k)) return hata('[' + etiketler[i] + '] konu bir nesne olmalı.');
    konuDogrula(k, etiketler[i], tumIdler, sablonlar, hata);
  });

  // Döngü: yalnızca geçerli kenarlar; ilk görülen id temsil edilir.
  const kenar = new Map();
  konular.forEach((k) => {
    if (!nesne(k) || !dolu(k.id) || kenar.has(k.id)) return;
    kenar.set(k.id, Array.isArray(k.onkosullar) ? k.onkosullar.filter((o) => dolu(o) && tumIdler.has(o) && o !== k.id) : []);
  });
  const durum = new Map(); // 1: yolda, 2: bitti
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

  return hatalar;
}

module.exports = { validate };
