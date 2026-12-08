/* AGS tekrar motoru — saf fonksiyonlar (DOM/localStorage yok), Node testinden de yüklenir.
 * İki ayrı tekrar ritmi var:
 *  1) Konu tekrarı: konuyu çalıştığın günden sonra 1., 3., 7. gün "notları oku + birkaç test" (stratejik tekrar).
 *  2) Kart tekrarı: Learnish'teki SM-2 (Anki mantığı) — Tekrar / İyi / Kolay.
 */
(function (root) {
  'use strict';

  const TOPIC_STEPS = [1, 3, 7]; // çalışmadan sonraki tekrar günleri

  function dateStr(d) {
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }
  function today() { return dateStr(new Date()); }
  function addDays(day, n) {
    const [y, m, d] = day.split('-').map(Number);
    return dateStr(new Date(y, m - 1, d + n));
  }
  const isDue = (rec, day) => !!(rec && rec.nextReview && rec.nextReview <= day);

  // ---- Konu tekrarı (1-3-7) ----
  function startTopic(day) {
    return { studiedOn: day, step: 0, lastReview: day, nextReview: addDays(day, TOPIC_STEPS[0]), done: false };
  }
  // Geç kalınan tekrarda aralık, tekrarın yapıldığı günden sayılır (aralıklar ezilmesin diye).
  function reviewTopic(rec, day) {
    const step = rec.step + 1;
    if (step >= TOPIC_STEPS.length) return Object.assign({}, rec, { step, lastReview: day, nextReview: null, done: true });
    return Object.assign({}, rec, { step, lastReview: day, nextReview: addDays(day, TOPIC_STEPS[step] - TOPIC_STEPS[step - 1]) });
  }

  // ---- Kart tekrarı (SM-2, Learnish calculateSRS ile aynı kurallar) ----
  // quality: 1 = Tekrar, 4 = İyi, 5 = Kolay
  function rateCard(prev, quality, day) {
    const r = Object.assign({ interval: 0, repetitions: 0, easeFactor: 2.5, state: 'new' }, prev);
    if (quality < 3) {
      r.repetitions = 0;
      r.interval = 1;
      r.easeFactor = Math.max(1.3, +(r.easeFactor - 0.2).toFixed(2));
      r.state = 'learning';
    } else {
      const easy = quality >= 5;
      if (r.repetitions === 0) r.interval = easy ? 3 : 1;
      else if (r.repetitions === 1) r.interval = easy ? 6 : 3;
      else if (r.repetitions === 2 && !easy) r.interval = 6;
      else r.interval = Math.min(3650, Math.max(easy ? 8 : 7, Math.round(r.interval * r.easeFactor * (easy ? 1.35 : 1))));
      r.repetitions++;
      if (easy) r.easeFactor = Math.min(3.0, +(r.easeFactor + 0.15).toFixed(2));
      r.state = r.interval >= 14 ? 'mastered' : 'reviewing';
    }
    r.lastReview = day;
    r.nextReview = addDays(day, r.interval);
    return r;
  }

  const api = { TOPIC_STEPS, today, addDays, isDue, startTopic, reviewTopic, rateCard };
  root.AGS_SRS = api;
  if (typeof module !== 'undefined') module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
