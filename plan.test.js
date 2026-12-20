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
console.log('plan testleri geçti');
