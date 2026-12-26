const assert = require('assert');
const P = require('./plan.js');

// Tarih planda yok
assert(!JSON.stringify(P.PHASES).includes('Tarih'), 'planda Tarih kalmamalı');
assert(!P.PHASES.some(p => p.kulvarlar.some(k => k.dersId === 'tarih')));

// Fazlar tarihe göre, kesintisiz ve sınav gününde biter
for (let i = 1; i < P.PHASES.length; i++) assert.strictEqual(P.dayDiff(P.PHASES[i - 1].bitis, P.PHASES[i].baslangic), 1);
assert.strictEqual(P.PHASES[P.PHASES.length - 1].bitis, P.DEFAULT_EXAM_DATE);
assert.strictEqual(P.phaseForDay('2027-05-08').id, 'mayis');
assert.strictEqual(P.phaseForDay('2027-05-09').id, 'mayis');
assert.strictEqual(P.phaseForDay('2026-11-01').id, 'aralik');
assert.strictEqual(P.phaseForDay('2027-02-28').id, 'subat');

// Sınava kalan gün
assert.strictEqual(P.examInfo('2027-05-01').kalanGun, 7);
assert(P.examInfo('2027-05-08').sinavGunu);
assert(P.examInfo('2027-05-09').gecti);

// Tempo: kalan konu kalan güne bölünür
const k = { dersId: 'cografya', dilim: [0, 0.5] };
const ph = P.PHASES[0]; // Aralık 9-31
const none = { topics: {} };
const a = P.topicPlan(k, '2026-12-09', none, [], ph);
assert.strictEqual(a.toplam, 7);
assert.strictEqual(a.hedef, 1); // 7 konu / 23 gün
const b = P.topicPlan(k, '2026-12-30', none, [], ph);
assert.strictEqual(b.hedef, 4); // 7 konu / 2 gün = 4
// İşlenen konu kalandan düşer, bugünkü hedef sabit kalır
const ders = { id: 'cografya' };
const topics = [{ ders, konu: { id: 'x1', ad: P.MUFREDAT.cografya[0] } }];
const st = { topics: { x1: { studiedOn: '2026-12-30' } } };
const c = P.topicPlan(k, '2026-12-30', st, topics, ph);
assert.strictEqual(c.kalan.length, 6);
assert.strictEqual(c.hedef, 4);
assert.strictEqual(c.siradaki.length, 3);

// Görev motoru: topic kulvarı tempo bilgisini taşır
const m = P.dailyMissions('2026-12-20', none, { bankalar: [] }, []).find(x => x.id === 'gk');
assert.strictEqual(m.dersId, 'cografya');
assert(m.siradaki.length >= 1 && /Kalan \d+\/7 konu/.test(m.durumMetni));
// Eğitim Koçu'nda biten Mevzuat alt konuları müfredattan düşer (çok parçalı kanun, tüm parçalar bitince)
{
  const kv = { dersId: 'mevzuat', dilim: [0, 1] }, sb = P.PHASES[2];
  const kalan = ids => P.topicPlan(kv, '2027-02-10', { topics: Object.fromEntries(ids.map(i => [i, { studiedOn: '2027-02-09' }])) }, [], sb).kalan;
  assert.strictEqual(kalan([]).length, 10);
  assert.strictEqual(kalan(['eb-any-genel-esaslar-ve-temel-haklar']).length, 8);
  const k222 = P.KOC_KARSILIK['222 İlköğretim ve Eğitim Kanunu'];
  assert.strictEqual(kalan([k222[0]]).length, 10);
  assert.strictEqual(kalan(k222).length, 9);
  Object.keys(P.KOC_KARSILIK).forEach(x => assert(P.MUFREDAT.mevzuat.includes(x), x));
}
// Elle eklenmiş konu, aynı adlı hazır konuya ilerlemesiyle taşınır; ikinci çalıştırma bir şey değiştirmez
{
  const dersler = [{ id: 'cografya', konular: [{ id: 'cog-harita', ad: 'Harita Bilgisi' }] }];
  const s = {
    customTopics: [{ id: 'ct-1', dersId: 'cografya', ad: ' harita  bilgisi' }, { id: 'ct-2', dersId: 'cografya', ad: 'Başka' }],
    topics: { 'ct-1': { step: 2 }, 'ct-2': { step: 0 } }, exams: [{ items: [{ konu: 'ct-1' }, { konu: 'ct-2' }] }]
  };
  P.ozelKonulariTasi(s, dersler);
  const bir = JSON.stringify(s);
  assert.deepStrictEqual(s.topics, { 'ct-2': { step: 0 }, 'cog-harita': { step: 2 } });
  assert.deepStrictEqual(s.customTopics.map(t => t.id), ['ct-2']);
  assert.deepStrictEqual(s.exams[0].items.map(i => i.konu), ['cog-harita', 'ct-2']);
  P.ozelKonulariTasi(s, dersler);
  assert.strictEqual(JSON.stringify(s), bir);
}
// Hazır Coğrafya konuları müfredatla birebir aynı sırada; her kartta üç farklı çeldirici var
{
  globalThis.window = globalThis;
  require('./data.js');
  const cog = globalThis.AGS_DATA.dersler.find(d => d.id === 'cografya').konular;
  assert.deepStrictEqual(cog.map(k => k.ad), P.MUFREDAT.cografya);
  cog.forEach(k => {
    assert(k.kartlar.length >= 6, k.ad);
    k.kartlar.forEach(c => assert.strictEqual(new Set([c.dogru, ...c.distractors]).size, 4, c.on));
    assert.strictEqual(new Set(k.kartlar.map(c => c.on)).size, k.kartlar.length, 'kart kimliği soru metnidir, tekrar etmemeli');
  });
}
// Yol haritasında Coğrafya'nın iki yarısı kendi konu sayısını gösterir (gün sayısını değil)
{
  const satir = i => P.monthlyProgress(P.PHASES[i], { topics: { a: {} } }, null, [{ ders: { id: 'cografya' }, konu: { id: 'a', ad: 'Harita Bilgisi' } }]).find(r => r.id === 'gk');
  assert.deepStrictEqual([satir(0).done, satir(0).total, satir(1).done, satir(1).total], [1, 7, 0, 7]);
}
// Soru bankaları: her görsel yerinde, cevaplar A–E, göç haritaları geçerli
{
  const fs = require('fs');
  ['quiz-data', 'quiz-mat', 'quiz-dilbilgisi', 'quiz-ags'].forEach(f => require('./' + f + '.js'));
  const goc = globalThis.AGS_QUIZ_GOC, testler = {};
  globalThis.AGS_QUIZZES.bankalar.forEach(b => b.testler.forEach(t => {
    assert(!testler[t.id], t.id); testler[t.id] = t;
    t.sorular.forEach((s, i) => {
      assert(b.mod === 'cozumlu' ? s.cozum : /^[A-E]?$/.test(s.cevap), t.id + ' ' + (i + 1));
      [s.img, s.cozum, s.parca].filter(Boolean).forEach(p => assert(fs.existsSync(__dirname + '/' + p), p));
    });
  }));
  Object.entries(goc.tasi).forEach(([id, m]) => m.forEach(y => assert(y === -1 || testler[id].sorular[y], id)));

  const B = [{ id: 'b', testler: [{ id: 't', ad: 'T', sorular: [{ img: 'a', cevap: 'A' }, { img: 'b', cevap: 'B' }, { img: 'c', cevap: 'C' }] }] },
    { id: 'h', mod: 'cozumlu', testler: [{ id: 'k', ad: 'K', sorular: [{ img: 'x', cozum: 'y' }] }] }];
  const s = { settings: {}, quizzes: { t: { answers: { 0: 'D', 1: 'B', 2: 'A' }, done: true, net: 9 }, k: { answers: { 3: 'D' }, done: true, net: 4 }, yarim: { answers: { 0: 'D' } } },
    notes: [{ id: 1, key: 'q|t|1', secilen: 'B', dogru: 'E' }, { id: 2, key: 'q|t|2', secilen: 'A', dogru: 'E' }, { id: 3, key: 'q|k|0' }, { id: 4, key: 'q|k|1', bilgi: 'yaz', img: 'eski' }, { id: 5, bilgi: 'elle' }] };
  const G = { tasi: { t: [-1, 1, 2] }, kay: ['k', 'yarim'] };
  P.bankaTasi(s, B, G);
  assert.deepStrictEqual(s.quizzes.t, { answers: { 1: 'B', 2: 'A' }, done: true, net: 0.75, dogru: 1, yanlis: 1, bos: 1 });
  assert.deepStrictEqual(s.quizzes.k, { answers: {}, done: true, net: 4 });
  assert(!s.quizzes.yarim);
  assert.deepStrictEqual(s.notes.map(n => n.id), [2, 4, 5]);
  assert.deepStrictEqual([s.notes[0].dogru, s.notes[1].img], ['C', undefined]);
  const bir = JSON.stringify(s); P.bankaTasi(s, B, G); assert.strictEqual(JSON.stringify(s), bir);
}
console.log('plan testleri geçti');
