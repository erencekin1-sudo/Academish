'use strict';
const assert = require('assert');
const { migrate, TASIMA } = require('./eb-migrate.js');

const eski = 'eb-y|oyt-ilkeler-ve-stratejiler|programli-tam-karisikligi';
const yeni = 'eb-y|oyt-davranisci-modeller|programli-tam-karisikligi';
const kalan = 'eb-y|oyt-ilkeler-ve-stratejiler|ilke-ciftleri-karisikligi';
const mk = () => ({
  ebCards: {
    [eski]: { id: eski, on: '[Öğretim İlkeleri, Modeller ve Stratejiler] "Programlı…" yanılgısı?', arka: 'a', etiket: 'Eğitim Koçu · Öğretim Yöntem ve Teknikleri · Öğretim İlkeleri, Modeller ve Stratejiler' },
    [kalan]: { id: kalan, on: 'x', arka: 'y', etiket: 'z' }
  },
  cards: { [eski]: { n: 3, ef: 2.5 }, [kalan]: { n: 1 }, baska: { n: 9 } }
});

// kayıt yoksa hiçbir şey yapmaz
assert.strictEqual(migrate({}), 0);
assert.strictEqual(migrate({ ebCards: {}, cards: {} }), 0);
assert.strictEqual(migrate(null), 0);

// taşınan anahtar yeniden eşlenir, taşınmayan yerinde kalır
const st = mk();
assert.strictEqual(migrate(st), 1);
assert(!st.ebCards[eski] && st.ebCards[yeni]);
assert.strictEqual(st.ebCards[yeni].id, yeni);
assert(st.ebCards[yeni].on.startsWith('[Kuram–Model Şeması ve Davranışçı Modeller]'));
assert(st.ebCards[yeni].etiket.endsWith('Kuram–Model Şeması ve Davranışçı Modeller'));
assert.deepStrictEqual(st.cards[yeni], { n: 3, ef: 2.5 });
assert(!st.cards[eski]);
assert(st.ebCards[kalan] && st.cards[kalan] && st.cards.baska);

// idempotent: ikinci çalıştırma değişiklik yapmaz
const once = JSON.stringify(st);
assert.strictEqual(migrate(st), 0);
assert.strictEqual(JSON.stringify(st), once);

// yeni anahtar zaten varsa üzerine yazılmaz, eski silinir
const st2 = mk();
st2.ebCards[yeni] = { id: yeni, on: 'mevcut', arka: '', etiket: '' };
st2.cards[yeni] = { n: 7 };
migrate(st2);
assert.strictEqual(st2.ebCards[yeni].on, 'mevcut');
assert.deepStrictEqual(st2.cards[yeni], { n: 7 });
assert(!st2.ebCards[eski] && !st2.cards[eski]);

// tablo: tüm hedef konu kimlikleri yeni, eski kimlik kendi kendine taşınmaz
Object.values(TASIMA['oyt-ilkeler-ve-stratejiler'].tasinan).forEach((h) => assert.notStrictEqual(h.konu, 'oyt-ilkeler-ve-stratejiler'));

// Mevzuat konuları doğru derse taşınır; diğerlerine dokunulmaz, ikinci çalıştırma değişiklik yapmaz
const st3 = { ebTopics: [
  { id: 'eb-any-yasama-tbmm', dersId: 'egitim-bilimleri' }, { id: 'eb-k7528-milli-egitim-akademisi', dersId: 'egitim-bilimleri' },
  { id: 'eb-gp-ahlak-gelisimi', dersId: 'egitim-bilimleri' }, { id: 'mat-us-alma', dersId: 'matematik' }, null] };
assert.strictEqual(migrate(st3), 2);
assert.deepStrictEqual(st3.ebTopics.map((t) => t && t.dersId), ['mevzuat', 'mevzuat', 'egitim-bilimleri', 'matematik', null]);
assert.strictEqual(migrate(st3), 0);

// kimlik önekleri gerçek veriyle ve koçun ders eşlemesiyle birebir aynı sonucu verir; plan karşılıkları da var olan konular
globalThis.window = globalThis;
require('./koc-eb-data.js');
const EB = require('./eb-ui.js');
const { MEVZUAT_KONU } = require('./eb-migrate.js');
const konular = globalThis.AGS_KOC_EB_DATA.konular;
konular.forEach((k) => assert.strictEqual(MEVZUAT_KONU.test('eb-' + k.id), EB.anaDers(k.dersId) === 'mevzuat', k.id));
const planIds = new Set(Object.values(require('../plan.js').KOC_KARSILIK).flat());
assert.deepStrictEqual([...planIds].sort(), konular.filter((k) => EB.anaDers(k.dersId) === 'mevzuat').map((k) => 'eb-' + k.id).sort());

console.log('eb-migrate.test.js geçti');
