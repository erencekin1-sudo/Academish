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

// $…$ kuralı.
{
  const k = kopya(); k.ipuclari[1] = 'Şunu dene: $\\frac{1}{2}+\\frac{1}{2}=1$ olur.';
  assert.deepStrictEqual(validate([k]), []);
}
function mesajli(ad, degistir, parca) {
  const k = kopya(); degistir(k);
  const h = validate([k]);
  assert(h.length > 0 && h.every((m) => m.startsWith('[' + ID + '] ')), ad + ': ' + JSON.stringify(h));
  assert(h.some((m) => m.includes(parca)), ad + ': ' + JSON.stringify(h));
}
mesajli('ozet tek $', (k) => { k.ozet = 'Fiyat $5 olur.'; }, 'ozet alanında dengesiz $');
mesajli('seçenek tek $', (k) => { k.sorular[0].secenekler[1].metin = '$\\frac{3}{8'; }, 'sorular[0].secenekler[1].metin alanında dengesiz $');
mesajli('boş $$', (k) => { k.ipuclari[0] = 'a $$ b'; }, 'ipuclari[0]');
mesajli('ipucu katex', (k) => { k.ipuclari[1] = 'Bak $\\frac{1$ bu'; }, 'ipuclari[1] içindeki matematik ifadesi KaTeX ile ayrıştırılamadı');
mesajli('cozum katex', (k) => { k.sorular[0].cozum[0] = '$\\frac{1$'; }, 'sorular[0].cozum[0] içindeki matematik ifadesi KaTeX ile ayrıştırılamadı');
// Ham şablon çıktısı alanları doğrulanmaz.
{
  const k = kopya(); k.soruTipleri[0].soruLatex = '\\frac{1'; k.soruTipleri[0].adimlar = ['$'];
  assert.deepStrictEqual(validate([k]), []);
}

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
