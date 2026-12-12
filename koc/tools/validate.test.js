'use strict';
const assert = require('assert');
const fs = require('fs');
const path = require('path');
const { validate } = require('./validate.js');
const { build } = require('./build.js');

const temel = JSON.parse(fs.readFileSync(path.join(__dirname, 'fixtures', 'gecerli-konu.json'), 'utf8'));
const kopya = () => JSON.parse(JSON.stringify(temel));
const ID = temel.id;

assert.deepStrictEqual(validate([temel]), []);

function bozuk(ad, degistir, beklenenId) {
  const k = kopya();
  const liste = degistir(k) || [k];
  const hatalar = validate(liste);
  assert(hatalar.length > 0, ad + ': hata bekleniyordu');
  assert(hatalar.some((h) => h.includes(beklenenId || ID)), ad + ': konu id\'si geçen hata yok: ' + JSON.stringify(hatalar));
}

bozuk('kırık önkoşul', (k) => { k.onkosullar = ['yok-boyle-konu']; });
bozuk('2li döngü', (k) => {
  k.onkosullar = ['b'];
  const b = kopya(); b.id = 'b'; b.onkosullar = [ID];
  return [k, b];
});
bozuk('kendine bağ', (k) => { k.onkosullar = [ID]; });
bozuk('tek ipucu', (k) => { k.ipuclari = ['tek']; });
bozuk('bilinmeyen yanılgı', (k) => { k.sorular[0].secenekler[1].yanilgi = 'yok'; });
bozuk('doğru şıkta yanılgı', (k) => { k.sorular[0].secenekler[0].yanilgi = 'payda-toplandi'; });
bozuk('bilinmeyen şablon', (k) => { k.soruTipleri[0].sablon = 'yok-sablon'; });
bozuk('zorluk aralık dışı', (k) => { k.soruTipleri[0].zorluk = [1, 9]; });
bozuk('tekrarlı id', (k) => [k, kopya()]);
bozuk('eksik ozet', (k) => { delete k.ozet; });
bozuk('az seçenek', (k) => { k.sorular[0].secenekler.pop(); });
bozuk('dogru aralık dışı', (k) => { k.sorular[0].dogru = 3; });
bozuk('pratik yok', (k) => { k.sorular = []; k.soruTipleri = []; });
bozuk('dengesiz $ (ozet)', (k) => { k.ozet = 'Kesir $a+b yarım kaldı.'; });
bozuk('boş $$ (metin)', (k) => { k.anlatim[0].metin = 'Burada $$ var.'; });
bozuk('geçersiz KaTeX (ipuclari)', (k) => { k.ipuclari[0] = 'Şuna bak: $\\frac{1$'; });
bozuk('geçersiz id biçimi', (k) => { k.id = 'Kotü İd!'; }, 'Kotü İd!');

// Hatalı girdi asla fırlatmaz.
for (const girdi of [null, undefined, 'x', 5, {}, [null], [{}], [[]], [{ id: 5 }], [{ id: 'a', anlatim: 'x', sorular: [null] }]]) {
  const h = validate(girdi);
  assert(Array.isArray(h) && h.length > 0);
}
assert(validate([{}])[0].includes('konular[0]'));

// İki konulu geçerli set.
const b = kopya(); b.id = 'kesir-toplama-ileri'; b.onkosullar = [ID];
assert.deepStrictEqual(validate([temel, b]), []);

// build() canlı içerikten bağımsız olarak şekil sözleşmesini korur.
const sonuc = build();
assert(Array.isArray(sonuc.konular));
assert.strictEqual(sonuc.errors.length, 0);

console.log('validate.test.js geçti');
