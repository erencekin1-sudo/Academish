/* İçerik derleyici: koc/content/*.json -> koc/koc-data.js. Kullanım: node koc/tools/build.js */
'use strict';
const fs = require('fs');
const path = require('path');
const { validate } = require('./validate.js');

const ICERIK = path.join(__dirname, '..', 'content');
const CIKTI = path.join(__dirname, '..', 'koc-data.js');

// Dosya yazmaz; { konular, errors } döner.
function build() {
  const errors = [];
  const konular = [];
  const dosyalar = fs.readdirSync(ICERIK).filter((f) => f.endsWith('.json')).sort();
  for (const f of dosyalar) {
    let veri;
    try { veri = JSON.parse(fs.readFileSync(path.join(ICERIK, f), 'utf8')); }
    catch (err) { errors.push(f + ': geçersiz JSON (' + err.message + ')'); continue; }
    if (Array.isArray(veri)) konular.push(...veri); else konular.push(veri);
  }
  if (errors.length) return { konular, errors };
  return { konular, errors: validate(konular) };
}

if (require.main === module) {
  const { konular, errors } = build();
  if (errors.length) {
    console.error(errors.length + ' hata bulundu:');
    for (const e of errors) console.error('  - ' + e);
    process.exit(1);
  }
  const baslik = '/* Bu dosya `node koc/tools/build.js` ile üretilir; elle düzenlemeyin. */\n';
  fs.writeFileSync(CIKTI, baslik + 'window.AGS_KOC_DATA = ' + JSON.stringify({ konular }, null, 2) + ';\n');
  console.log(konular.length + ' konu derlendi');
}

module.exports = { build };
