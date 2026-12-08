// node srs.test.js
const assert = require('assert');
const S = require('./srs.js');

assert.strictEqual(S.addDays('2026-12-31', 1), '2027-01-01');
assert.strictEqual(S.addDays('2027-02-28', 1), '2027-03-01');

// Konu: 1-3-7 zamanında yapılınca çalışma gününe göre 1., 3., 7. gün
let t = S.startTopic('2026-12-08');
assert.strictEqual(t.nextReview, '2026-12-09');
assert.ok(!S.isDue(t, '2026-12-08') && S.isDue(t, '2026-12-09'));
t = S.reviewTopic(t, '2026-12-09'); assert.strictEqual(t.nextReview, '2026-12-11');
t = S.reviewTopic(t, '2026-12-11'); assert.strictEqual(t.nextReview, '2026-12-15');
t = S.reviewTopic(t, '2026-12-15'); assert.ok(t.done && t.nextReview === null && !S.isDue(t, '2027-01-01'));
// Geç kalınırsa aralık yapılan günden sayılır
let late = S.reviewTopic(S.startTopic('2026-12-08'), '2026-12-12');
assert.strictEqual(late.nextReview, '2026-12-14');

// Kart SM-2: İyi → 1, 3, 6, 6*2.5=15
let c; const seq = [];
let day = '2026-12-08';
for (let i = 0; i < 4; i++) { c = S.rateCard(c, 4, day); seq.push(c.interval); day = c.nextReview; }
assert.deepStrictEqual(seq, [1, 3, 6, 15]);
assert.strictEqual(c.state, 'mastered');
// Tekrar → başa döner, EF düşer
c = S.rateCard(c, 1, day);
assert.strictEqual(c.interval, 1); assert.strictEqual(c.repetitions, 0); assert.strictEqual(c.easeFactor, 2.3);
// Kolay → 3, 6, 6*2.8*1.35≈23
let e = S.rateCard(null, 5, '2026-12-08');
assert.strictEqual(e.interval, 3); assert.strictEqual(e.easeFactor, 2.65);
e = S.rateCard(e, 5, e.nextReview); assert.strictEqual(e.interval, 6);
e = S.rateCard(e, 5, e.nextReview); assert.strictEqual(e.interval, Math.round(6 * 2.8 * 1.35));

console.log('srs testleri geçti');
