/* Eğitim Bilimleri Koçu derleyici: koc/content-eb/** -> koc/koc-eb-data.js. Kullanım: node koc/tools/build-eb.js */
'use strict';
const fs = require('fs');
const path = require('path');
const { validateEb } = require('./validate-eb.js');

const KOK = path.join(__dirname, '..', 'content-eb');
const CIKTI = path.join(__dirname, '..', 'koc-eb-data.js');

function jsonOku(dosya, errors) {
  try {
    return JSON.parse(fs.readFileSync(dosya, 'utf8'));
  } catch (err) {
    errors.push(path.basename(dosya) + ': geçersiz JSON (' + err.message + ')');
    return undefined;
  }
}

function dizinJsonOku(dizin, errors) {
  const out = [];
  if (!fs.existsSync(dizin)) return out;
  const dosyalar = fs.readdirSync(dizin).filter((f) => f.endsWith('.json')).sort();
  for (const f of dosyalar) {
    const veri = jsonOku(path.join(dizin, f), errors);
    if (veri === undefined) continue;
    if (Array.isArray(veri)) out.push(...veri);
    else out.push(veri);
  }
  return out;
}

function filtreleSorular(sorular, sayac) {
  if (!Array.isArray(sorular)) return [];
  const out = [];
  for (const s of sorular) {
    if (s && s.dogrulanmadi === true) {
      sayac.dogrulanmayan++;
    } else {
      sayac.dogrulanan++;
      out.push(s);
    }
  }
  return out;
}

function buildEb(rootDir) {
  const base = rootDir || KOK;
  const errors = [];
  const derslerYol = path.join(base, 'dersler.json');
  const dersler = fs.existsSync(derslerYol) ? jsonOku(derslerYol, errors) : [];
  const konular = dizinJsonOku(path.join(base, 'konular'), errors);
  const uniteTestleri = dizinJsonOku(path.join(base, 'unite-testleri'), errors);
  const denemeler = dizinJsonOku(path.join(base, 'denemeler'), errors);
  const ekHavuz = dizinJsonOku(path.join(base, 'ek-havuz'), errors); // yayınevi anahtarlı, kitapla doğrulanmamış; ayrı sekmede gösterilir

  if (errors.length) return { data: null, stats: null, errors };

  const paket = {
    dersler: Array.isArray(dersler) ? dersler : dersler,
    konular,
    uniteTestleri,
    denemeler,
    ekHavuz
  };
  const vErrors = validateEb(paket);
  if (vErrors.length) return { data: null, stats: null, errors: vErrors };

  const sayac = { dogrulanan: 0, dogrulanmayan: 0 };
  const temizKonular = konular.map((k) => Object.assign({}, k, { sorular: filtreleSorular(k.sorular, sayac) }));
  const temizUnite = uniteTestleri.map((u) => Object.assign({}, u, { sorular: filtreleSorular(u.sorular, sayac) }));
  const temizDeneme = denemeler.map((d) => Object.assign({}, d, { sorular: filtreleSorular(d.sorular, sayac) }));

  temizKonular.sort((a, b) => (a.dersId.localeCompare(b.dersId) || (a.sira - b.sira)));
  const temizDersler = paket.dersler.slice().sort((a, b) => a.sira - b.sira);

  const data = {
    dersler: temizDersler,
    konular: temizKonular,
    uniteTestleri: temizUnite,
    denemeler: temizDeneme,
    ekHavuz
  };
  const stats = {
    dersSayisi: temizDersler.length,
    konuSayisi: temizKonular.length,
    uniteTestiSayisi: temizUnite.length,
    denemeSayisi: temizDeneme.length,
    ekSoru: ekHavuz.reduce((n, t) => n + t.sorular.length, 0),
    dogrulananSoru: sayac.dogrulanan,
    dogrulanmayanSoru: sayac.dogrulanmayan
  };
  return { data, stats, errors: [] };
}

if (require.main === module) {
  const { data, stats, errors } = buildEb();
  if (errors.length) {
    console.error(errors.length + ' hata bulundu:');
    for (const e of errors) console.error('  - ' + e);
    process.exit(1);
  }
  const baslik = '/* Bu dosya `node koc/tools/build-eb.js` ile üretilir; elle düzenlemeyin. */\n';
  fs.writeFileSync(CIKTI, baslik + 'window.AGS_KOC_EB_DATA = ' + JSON.stringify(data, null, 2) + ';\n');
  console.log(
    stats.dersSayisi + ' ders, ' +
    stats.konuSayisi + ' konu, ' +
    stats.uniteTestiSayisi + ' ünite testi, ' +
    stats.denemeSayisi + ' deneme derlendi (' +
    stats.dogrulananSoru + ' doğrulanmış, ' +
    stats.dogrulanmayanSoru + ' doğrulanmamış filtrelendi) + ' +
    stats.ekSoru + ' ek havuz sorusu'
  );
}

module.exports = { buildEb };
