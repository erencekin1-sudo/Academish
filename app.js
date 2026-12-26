/* AGS uygulaması — durum (localStorage) + ekranlar. İçerik data.js'ten, tekrar kuralları srs.js'ten gelir. */
if ('serviceWorker' in navigator) navigator.serviceWorker.register('./sw.js');
(function () {
  'use strict';
  const S = window.AGS_SRS, D = window.AGS_DATA, Q = window.AGS_QUIZZES || { bankalar: [] }, P = window.AGS_PLAN;
  Q.bankalar.forEach(b => { b.testler = b.testler.filter(t => !t.gizli); }); // görseli bozuk, doğrulanmamış testler gösterilmez
  const KEY = 'ags_v1';
  const KOC = window.AGS_KOC_UI; // koc/*.js yüklenemezse null kalır; uygulamanın geri kalanı çalışmaya devam eder
  const KOC_EB = window.AGS_KOC_EB;
  const KAGIT = window.AGS_KAGIT;
  const blank = () => ({ topics: {}, cards: {}, notes: [], exams: [], plan: {}, quizzes: {}, customTopics: [], ebTopics: [], ebCards: {}, koc: KOC ? KOC.normalize(null) : {}, kocEb: KOC_EB ? KOC_EB.normalize(null) : {}, settings: { startDate: P ? P.DEFAULT_START : '2026-12-09' } });

  let st = load();
  let view = 'bugun';
  let ebLoading = false;
  let ebError = false;
  let ebBekleyen = null; // koç verisi inince açılacak kulvar: { dersId, oncelik }
  let activeDay = null; // null = bugün; kullanıcı yarını/geçmişi inceleyebilir
  let session = null; // { queue: [kart], shown: bool }
  let quiz = null; // { bankId, testId, idx, startedAt, mode: 'solve' | 'review', filterWrong: false }
  let quizDers = ''; // seçili dersId (boşsa ilk ders)
  let quizLevel = 'hepsi'; // 'hepsi' | 'kolay' | 'orta' | 'zor'
  let openExam = null; // kayıt eklenen deneme açık kalsın

  // Kayıttan ve yedekten gelen durumu aynı kurallarla tamamlar ve taşır (idempotent)
  function duzenle(ham) {
    const p = Object.assign(blank(), ham);
    ['topics', 'cards', 'plan', 'quizzes', 'ebCards'].forEach(k => { if (!p[k] || typeof p[k] !== 'object' || Array.isArray(p[k])) p[k] = {}; });
    ['notes', 'exams', 'customTopics', 'ebTopics'].forEach(k => { if (!Array.isArray(p[k])) p[k] = []; });
    // Tarih dersi plandan kaldırıldı: eski ilerleme, kart ve özel konular silinir
    Object.keys(p.topics).forEach(k => { if (k.startsWith('tar-')) delete p.topics[k]; });
    Object.keys(p.cards).forEach(k => { if (k.startsWith('tar-')) delete p.cards[k]; });
    p.customTopics = p.customTopics.filter(t => t.dersId !== 'tarih');
    P.ozelKonulariTasi(p, D.dersler);
    p.settings = Object.assign({ startDate: P.DEFAULT_START }, p.settings || {});
    P.bankaTasi(p, Q.bankalar, window.AGS_QUIZ_GOC); // düzeltilen soru bankalarına taşı ve yeniden puanla
    if (KOC) p.koc = KOC.normalize(p.koc);
    if (KOC_EB) p.kocEb = KOC_EB.normalize(p.kocEb, window.AGS_KOC_EB_DATA);
    if (window.AGS_KOC_EB_MIGRATE) window.AGS_KOC_EB_MIGRATE.migrate(p); // alt konu kimliği değişen SRS kartlarını yeniden eşler
    return p;
  }
  function load() {
    let ham = null;
    try { ham = localStorage.getItem(KEY); return duzenle(JSON.parse(ham)); }
    catch (e) {
      console.warn('[AGS] kayıt okunamadı, boş başlıyor', e);
      try { if (ham) localStorage.setItem(KEY + '_bozuk', ham); } catch (_) {} // sonraki kayıt eskisini ezmeden kopyası kalsın
      return blank();
    }
  }
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(st)); }
    catch (e) { bildir('Kayıt yapılamadı (depolama dolu olabilir). Yedeği indirip saklayın.', true); }
  }
  // Durum bildirimi: sonraki tıklamaya kadar ekranda kalır, sayfayı kilitlemez
  function bildir(metin, hata) {
    const el = document.getElementById('durum');
    el.textContent = metin;
    el.classList.toggle('hata', !!hata);
  }
  document.addEventListener('click', () => bildir(''), true);
  // Onay penceresi; Esc ve Vazgeç false döndürür
  function onay(metin, evet) {
    const d = document.getElementById('onay');
    document.getElementById('onay-metin').textContent = metin;
    document.getElementById('onay-evet').textContent = evet;
    d.returnValue = '';
    d.showModal();
    return new Promise(r => d.addEventListener('close', () => r(d.returnValue === 'evet'), { once: true }));
  }
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const rich = s => (window.AGS_KOC_MATH ? window.AGS_KOC_MATH.rich(s, esc) : esc(s)); // Matematik Koçu'ndan gelen $…$ metinleri
  const today = () => S.today();
  const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
  const fmt = day => day ? new Date(day + 'T00:00').toLocaleDateString('tr-TR', { day: 'numeric', month: 'long' }) : '';

  function ensureEbData() {
    if (window.AGS_KOC_EB_DATA || ebLoading) return;
    ebLoading = true;
    ebError = false;
    const sc = document.createElement('script');
    sc.src = 'koc/koc-eb-data.js';
    sc.onload = () => {
      ebLoading = false;
      if (KOC_EB) st.kocEb = KOC_EB.normalize(st.kocEb, window.AGS_KOC_EB_DATA);
      if (ebBekleyen) { ebSiradakiniAc(ebBekleyen); save(); }
      render();
    };
    sc.onerror = () => {
      ebLoading = false;
      ebError = true;
      render();
    };
    document.head.appendChild(sc);
  }
  // Bu kulvarda yarım kalan iş: bitmemiş test ya da aynı dersten henüz tamamlanmamış açık konu
  function ebSuren(dersId) {
    const s = st.kocEb, data = window.AGS_KOC_EB_DATA;
    if (s.aktifTest && !s.aktifTest.bitti) return true;
    const k = s.aktifKonu && !st.topics['eb-' + s.aktifKonu.id] && data && data.konular.find(x => x.id === s.aktifKonu.id);
    return !!k && KOC_EB.anaDers(k.dersId) === dersId;
  }
  const matSuren = () => !!st.koc.konu && !st.topics['mat-' + st.koc.konu.id];
  // Eğitim Koçu'nda ilgili dersin sıradaki alt konusunu açar; yarım kalan iş varsa ona dokunmaz
  function ebSiradakiniAc(istek) {
    ebBekleyen = null;
    if (ebSuren(istek.dersId)) return;
    const k = KOC_EB.siradakiKonu(st.topics, istek.dersId, window.AGS_KOC_EB_DATA, istek.oncelik);
    if (k) st.kocEb = KOC_EB.act(st.kocEb, 'konuAc', { id: k.id }, window.AGS_KOC_EB_DATA).state;
  }
  // Yanlış yapılan soruyu deftere ekler (aynı soru bir kez); metin yoksa tek cümlelik not sonra yazılır
  function addWrongNote(key, n) {
    if (!key || st.notes.some(x => x.key === key)) return;
    st.notes.push({ id: uid(), key, otomatik: true, created: today(), bilgi: '', ...n });
  }

  // Eğitim ve Matematik Koçu olayları; iki koçun konu ve kartları da ebTopics/ebCards içinde tutulur
  function applyKocSrsEvents(events) {
    if (!Array.isArray(events) || !events.length) return;
    if (!Array.isArray(st.ebTopics)) st.ebTopics = [];
    if (!st.ebCards || typeof st.ebCards !== 'object' || Array.isArray(st.ebCards)) st.ebCards = {};
    const day = today();
    events.forEach(ev => {
      if (!ev) return;
      if (ev.tur === 'konuTamam' && ev.konuId) {
        if (!st.ebTopics.some(t => t && t.id === ev.konuId)) {
          st.ebTopics.push({ id: ev.konuId, dersId: ev.dersId || 'egitim-bilimleri', ad: ev.ad || ev.konuId, notlar: '', kartlar: [] });
        }
        if (!st.topics[ev.konuId]) st.topics[ev.konuId] = S.startTopic(day);
      } else if (ev.tur === 'yanlisSoru' && ev.key) {
        addWrongNote(ev.key, { ders: ev.ders || 'Eğitim Bilimleri', soru: ev.soru, bilgi: ev.bilgi || '', img: ev.img });
      } else if (ev.tur === 'zayifKavram' && ev.card && ev.card.id) {
        st.ebCards[ev.card.id] = ev.card;
        if (!st.cards[ev.card.id]) st.cards[ev.card.id] = S.rateCard(null, 1, day);
      }
    });
  }
  // ---- içerik dizini (data.js + kullanıcının günlük plandan işlediği konular + Eğitim Koçu konuları) ----
  function dersListWithCustom() {
    return D.dersler.map(d => {
      const base = d.konular.concat((st.customTopics || []).filter(ct => ct.dersId === d.id));
      const ids = new Set(base.map(x => x.id));
      (st.ebTopics || []).forEach(et => { if (et && et.id && (et.dersId || 'egitim-bilimleri') === d.id && !ids.has(et.id)) { base.push(et); ids.add(et.id); } });
      return { ...d, konular: base };
    });
  }
  function allTopics() {
    const out = [];
    dersListWithCustom().forEach(ders => ders.konular.forEach(konu => out.push({ ders, konu })));
    return out;
  }
  const topicById = id => allTopics().find(t => t.konu.id === id);
  const stepLabel = step => S.TOPIC_STEPS[step] + '. gün tekrarı';

  function findQuiz(testId) {
    for (const b of Q.bankalar) {
      const t = b.testler.find(x => x.id === testId);
      if (t) return { bank: b, test: t };
    }
    return null;
  }
  // ---- matematik görsellerini çevrimdışına indirme ----
  const GORSEL = 'academish-gorsel'; // sw.js ile aynı ad; sürüm güncellemesinde silinmez
  let inen = null; // cihazda bulunan görsel yolları; ilk gösterimde önbellekten okunur
  let iniyor = false, inmeHatasi = '';
  const matGorselleri = () => [...new Set(Q.bankalar.filter(b => b.dersId === 'matematik')
    .flatMap(b => b.testler.flatMap(t => t.sorular.flatMap(s => [s.parca, s.img, s.cozum]))).filter(Boolean))];
  async function inenleriOku() {
    const c = await caches.open(GORSEL);
    inen = new Set((await c.keys()).map(r => decodeURI(new URL(r.url).pathname).slice(1)));
    return c;
  }
  function cevrimdisi() {
    const el = document.getElementById('cevrimdisi');
    if (!el) return;
    if (!inen) { inenleriOku().then(cevrimdisi, () => {}); return; }
    const hepsi = matGorselleri(), n = hepsi.filter(u => inen.has(u)).length;
    if (n === hepsi.length) el.innerHTML = '<small class="muted">✓ Matematik soruları bu cihazda, internetsiz de açılır.</small>';
    else if (iniyor) el.innerHTML = `<label>Matematik soruları indiriliyor: ${n} / ${hepsi.length} <progress value="${n}" max="${hepsi.length}"></progress></label>`;
    else el.innerHTML = `<button class="ghost" data-act="mat-indir">Matematik sorularını çevrimdışına indir</button>
      <small class="${inmeHatasi ? 'hata' : 'muted'}" role="status">${inmeHatasi || (n ? `${n} / ${hepsi.length} görsel cihazda` : 'Yaklaşık 20 MB')}</small>`;
  }
  async function matIndir() {
    if (iniyor) return;
    iniyor = true; inmeHatasi = '';
    try {
      const c = await inenleriOku();
      cevrimdisi();
      if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});
      const sira = matGorselleri().filter(u => !inen.has(u));
      const isci = async () => {
        while (sira.length && !inmeHatasi) {
          const u = sira.shift(), r = await fetch(u);
          if (!r.ok) throw new Error(u + ' ' + r.status);
          if (!await c.match(u)) await c.put(u, r); // service worker isteği geçirirken yazmış olabilir
          inen.add(u);
          if (inen.size % 25 === 0) cevrimdisi();
        }
      };
      const hataYaz = e => {
        console.warn('[AGS] görsel indirilemedi', e);
        inmeHatasi = e.name === 'QuotaExceededError' ? 'Cihazda yer kalmadı.' : 'İndirme yarıda kaldı. Bağlantını kontrol edip yeniden dene, kaldığı yerden sürer.';
      };
      await Promise.all(Array.from({ length: 8 }, () => isci().catch(hataYaz)));
    } catch (e) { inmeHatasi = 'Tarayıcı çevrimdışı depolamaya izin vermedi.'; }
    iniyor = false;
    cevrimdisi();
  }
  const fmtDur = sec => {
    const m = Math.floor((sec || 0) / 60), s = Math.floor((sec || 0) % 60);
    return m ? `${m} dk ${s} sn` : `${s} sn`;
  };

  // Aktif kartlar: başlatılmış konuların kartları + yanlış defteri notları
  function allCards() {
    const out = [];
    allTopics().forEach(({ ders, konu }) => {
      if (!st.topics[konu.id]) return;
      (konu.kartlar || []).forEach(k => out.push({ id: konu.id + '|' + k.on, on: k.on, arka: k.arka, dogru: k.dogru, distractors: k.distractors, etiket: ders.ad + ' · ' + konu.ad, youtubeId: konu.youtubeId, startSec: k.startSec != null ? k.startSec : konu.startSec }));
    });
    st.notes.filter(n => !(n.otomatik && !n.bilgi)).forEach(n => out.push({ id: 'not|' + n.id, img: n.img, on: n.soru || n.bilgi, arka: n.soru ? n.bilgi : '', etiket: 'Yanlış defteri · ' + n.ders }));
    Object.values(st.ebCards || {}).forEach(c => { if (c && c.id && c.on) out.push({ id: c.id, on: c.on, arka: c.arka || '', etiket: c.etiket || 'Eğitim Koçu' }); });
    return out;
  }
  const dueCards = (day = today()) => allCards().filter(c => !st.cards[c.id] || S.isDue(st.cards[c.id], day));
  const dueTopics = (day = today()) => allTopics().filter(t => S.isDue(st.topics[t.konu.id], day));

  // Kulvarın koç kısayolu: süren bir konu varsa ona döner, yoksa sıradaki konuyu açar
  function kocKisayolu(m) {
    if (m.id === 'mat' && KOC) {
      const k = matSuren() ? null : KOC.siradakiKonu(st.topics);
      return `<div class="m-acts"><button class="ghost" data-act="koc-ac">Matematik Koçu: ${matSuren() ? 'kaldığın yerden devam' : k ? esc(k.ad) : 'aç'} →</button></div>`;
    }
    if (m.tip === 'topic' && KOC_EB && (m.dersId === 'egitim-bilimleri' || m.dersId === 'mevzuat')) {
      const suren = ebSuren(m.dersId);
      const k = suren || !window.AGS_KOC_EB_DATA ? null : KOC_EB.siradakiKonu(st.topics, m.dersId, window.AGS_KOC_EB_DATA, m.kocDersleri);
      return `<div class="m-acts"><button data-act="koc-eb-ac" data-id="${esc(m.dersId)}" data-oncelik="${esc((m.kocDersleri || []).join(','))}">Eğitim Koçu: ${suren ? 'kaldığın yerden devam' : k ? esc(k.ad) : 'sıradaki alt konu'} →</button></div>`;
    }
    return '';
  }

  function renderMissionCard(m, viewDay, isFuture) {
    const badge = m.completed ? '✓ Tamamlandı' : `${m.done}/${m.target}`;
    let actHtml = '';
    if (m.tip === 'quiz') {
      if (m.nextTest) {
        actHtml = `<div class="m-acts">
          <button data-act="mission-quiz" data-id="${esc(m.nextTest.id)}">${m.completed ? 'Ekstra test çöz' : 'Sıradaki testi çöz'}: ${esc(m.nextTest.ad)} →</button>
          <small class="muted">${esc(m.bankAd)}</small>
        </div>`;
      } else {
        actHtml = `<p class="muted" style="margin:6px 0 0">Bu kaynaktaki tüm testler bitti!</p>`;
      }
    } else if (m.tip === 'quiz-pair') {
      actHtml = `<div class="m-acts">${m.parts.map(p => p.nextTest
        ? `<button class="${p.completed ? 'ghost' : ''}" data-act="mission-quiz" data-id="${esc(p.nextTest.id)}">${p.completed ? '✓ ' : ''}${esc(p.etiket)}: ${esc(p.nextTest.ad)} →</button>`
        : `<span class="m-badge">✓ ${esc(p.etiket)} bitti</span>`).join('')}</div>`;
    } else if (m.tip === 'topic') {
      actHtml = `<form data-form="mission-topic" data-id="${esc(m.dersId)}" class="m-form">
        <input type="hidden" name="day" value="${esc(viewDay)}">
        <input name="ad" required placeholder="${esc(m.placeholder || 'Bugün işlediğin konu adı')}">
        <button>${m.completed ? '+ Ek konu ekle' : 'Konuyu işledim (+1-3-7)'}</button>
      </form>${(m.siradaki || []).length ? `<div class="m-acts"><small class="muted">Sıradaki konu:</small>${m.siradaki.map(n => `<button class="ghost" data-act="mission-topic-quick" data-id="${esc(m.dersId)}" data-name="${esc(n)}" data-day="${esc(viewDay)}">${esc(n)} → işledim</button>`).join('')}</div>` : ''}`;
    } else if (m.tip === 'exam') {
      actHtml = `<div class="m-acts"><button data-act="go-view" data-id="denemeler">Deneme kaydet & analiz et →</button></div>`;
    }
    return `<div class="mission k-${esc(m.renk)}${m.completed ? ' done' : ''}">
      <div class="m-head"><b>${esc(m.baslik)}</b><span class="m-badge">${badge}</span></div>
      <small class="muted">${esc(m.durumMetni)}</small>
      <progress value="${m.done}" max="${Math.max(1, m.target)}" aria-label="${esc(m.baslik)}"></progress>
      ${isFuture ? '<small class="muted">Önizleme: bu gün geldiğinde çözülen testler otomatik sayılır.</small>' : actHtml + kocKisayolu(m)}
    </div>`;
  }

  // ---- ekranlar ----
  const views = {
    koc() { return KOC ? KOC.view(st.koc, esc) : '<section><p class="muted">Matematik Koçu yüklenemedi, sayfayı yenile.</p></section>'; },
    'koc-eb'() {
      if (!KOC_EB) return '<section><p class="muted">Eğitim Koçu yüklenemedi, sayfayı yenile.</p></section>';
      if (!window.AGS_KOC_EB_DATA) {
        if (!ebError) ensureEbData();
        return ebError
          ? '<section class="koc"><p class="muted">Eğitim Bilimleri verisi yüklenemedi. Çevrimiçi olup sayfayı yenilemeyi dene.</p></section>'
          : '<section class="koc"><p class="muted">Eğitim Bilimleri Koçu yükleniyor…</p></section>';
      }
      return KOC_EB.view(st.kocEb, esc, window.AGS_KOC_EB_DATA);
    },
    bugun() {
      if (session) return cardSession();
      const realToday = today();
      const viewDay = activeDay || realToday;
      const startDate = (st.settings && st.settings.startDate) || P.DEFAULT_START;
      const diff = P.dayDiff(startDate, viewDay);
      const phase = P.phaseForDay(viewDay);
      const isBeforeStart = diff < 0;
      const isFuture = viewDay > realToday;
      const topicsNow = allTopics();
      const missions = P.dailyMissions(viewDay, st, Q, topicsNow);
      const mDone = missions.filter(m => m.completed).length;
      const exam = P.examInfo(viewDay);
      const dt = dueTopics(viewDay), dc = dueCards(viewDay);

      const dayLabel = isBeforeStart
        ? `Başlangıca ${-diff} gün · ${fmt(startDate)}`
        : `Gün ${diff + 1} · ${phase.ay} Fazı`;

      const startBanner = isBeforeStart
        ? `<section style="border-color:var(--warn)"><b>Program ${fmt(startDate)} tarihinde başlıyor.</b>
            <p class="muted" style="margin:6px 0">O günden itibaren günlük görevler çözdüğün testler ve işlediğin konularla otomatik tamamlanacak. İlk günün şemasını şimdiden görebilirsin.</p>
            <button data-act="day-set" data-id="${esc(startDate)}">İlk günün görevlerini gör →</button></section>`
        : '';

      return `<div class="day-bar">
          <h2 style="margin:0">${viewDay === realToday ? 'Bugün' : fmt(viewDay)} <small>· ${dayLabel}</small></h2>
          <div class="day-nav">
            <button class="ghost" data-act="day-step" data-d="-1" title="Önceki gün">‹</button>
            ${viewDay !== realToday ? `<button class="ghost" data-act="day-set" data-id="">Bugün</button>` : `<button class="ghost" data-act="day-set" data-id="${esc(S.addDays(realToday, 1))}">Yarın</button>`}
            <button class="ghost" data-act="day-step" data-d="1" title="Sonraki gün">›</button>
          </div>
        </div>
        ${startBanner}
        <section class="plan-sec">
          <div class="plan-hero">
            <div class="big" aria-hidden="true">${mDone}<span>/${missions.length}</span></div>
            <div class="m-head">
              <h3>Günlük Plan <small>· ${esc(phase.ay)} · ${mDone}/${missions.length} kulvar tamam</small></h3>
              <small class="muted">${st.exams.length}/${P.EXAM_TARGET} genel deneme · ${exam.gecti ? 'Sınav geçti' : exam.sinavGunu ? 'Bugün sınav günü' : `Sınava ${exam.kalanGun} gün (${exam.kalanHafta} hf)`}</small>
            </div>
            <p class="muted m-sub">${esc(phase.ozet)}</p>
          </div>
          <div class="lanes" role="img" aria-label="Günlük plan ilerlemesi: ${mDone}/${missions.length} kulvar tamam">${missions.map(m => `<i class="k-${esc(m.renk)}" style="--fill:${Math.min(1, m.done / Math.max(1, m.target))}"></i>`).join('')}</div>
          ${missions.map(m => renderMissionCard(m, viewDay, isFuture && viewDay !== startDate)).join('')}
        </section>
        <div class="due-grid">
        <section class="due"><div class="due-head"><b class="due-n">${dt.length}</b><h3>Stratejik konu tekrarı <small>1-3-7</small></h3></div>
          ${dt.length ? dt.map(({ ders, konu }) => {
            const r = st.topics[konu.id];
            const late = r.nextReview < viewDay ? ` <span class="late">(${fmt(r.nextReview)} idi)</span>` : '';
            return `<div class="row"><div><b>${esc(ders.ad)} · ${esc(konu.ad)}</b><br><small>${stepLabel(r.step)}: notları oku + birkaç test çöz${late}</small>
              ${konu.notlar ? `<details><summary>Notlar</summary><pre>${esc(konu.notlar)}</pre></details>` : ''}</div>
              ${isFuture ? '' : `<button data-act="topic-done" data-id="${esc(konu.id)}">Tekrarı yaptım</button>`}</div>`;
          }).join('') : '<p class="muted">Bugün vadesi gelen 1-3-7 konu tekrarı yok. Yeni konu işlediğinde +1, +3, +7. günlerde burada belirir.</p>'}
        </section>
        <section class="due"><div class="due-head"><b class="due-n">${dc.length}</b><h3>Kart ve yanlış defteri tekrarı</h3></div>
          ${dc.length ? `<p class="muted">${dc.length} kart bekliyor.</p>${viewDay === realToday ? '<button data-act="session-start">Tekrara başla</button>' : '<small class="muted">Kartlar "Bugün" ekranından çözülür.</small>'}` : '<p class="muted">Bugünlük kart kalmadı.</p>'}
        </section>
        </div>
        <section><h3>Önümüzdeki 7 gün</h3>${upcoming(viewDay)}</section>`;
    },

    dersler() {
      return `<h2>Dersler</h2>` + dersListWithCustom().map(ders => `<details class="ders" data-ders="${esc(ders.id)}" open><summary>${esc(ders.ad)} <small>(${ders.konular.length} konu${ders.konular.some(k => st.topics[k.id]) ? ' · ' + ders.konular.filter(k => st.topics[k.id]).length + ' başladı' : ''})</small></summary>
        ${ders.konular.length ? ders.konular.map(konu => {
          const r = st.topics[konu.id];
          const durum = !r ? 'Başlanmadı' : r.done ? '✓ 1-3-7 tekrarlar tamam' : `${stepLabel(r.step)} → ${fmt(r.nextReview)}`;
          return `<div class="row"><div><b>${esc(konu.ad)}</b> <small>${(konu.kartlar || []).length ? (konu.kartlar || []).length + ' kart' : 'video/not konusu'}</small><br><small class="muted">${durum}</small></div>
            ${(konu.kartlar || []).length
                ? (r
                    ? `<button data-act="topic-study" data-id="${esc(konu.id)}">Kartları çöz</button><button class="ghost" data-act="topic-reset" data-id="${esc(konu.id)}">Sıfırla</button>`
                    : `<button data-act="topic-study" data-id="${esc(konu.id)}">Çalış</button>`)
                : (r
                    ? `<button class="ghost" data-act="topic-reset" data-id="${esc(konu.id)}">Yeniden çalıştım</button>`
                    : `<button data-act="topic-start" data-id="${esc(konu.id)}">Bugün çalıştım</button>`)}</div>`;
        }).join('') : '<p class="muted">Henüz konu eklenmedi. Bugün sekmesinden konu işledikçe otomatik eklenir.</p>'}</details>`).join('');
    },

    testler() {
      if (quiz) return quizScreen();
      if (!Q.bankalar.length) return `<h2>Testler</h2><p class="muted">Henüz soru bankası eklenmedi.</p>`;
      // Ders listesi (her ders kendi modülü)
      const dersList = [];
      const seenD = {};
      Q.bankalar.forEach(b => {
        if (!seenD[b.dersId]) { seenD[b.dersId] = true; dersList.push([b.dersId, b.dersAd]); }
      });
      if (!quizDers || !seenD[quizDers]) quizDers = dersList[0][0];
      const dersBar = `<div class="ders-tabs">${dersList.map(([did, dad]) => {
        const bCnt = Q.bankalar.filter(b => b.dersId === did).length;
        return `<button class="ghost${quizDers === did ? ' on' : ''}" data-act="quiz-ders" data-id="${esc(did)}">${esc(dad)} (${bCnt})</button>`;
      }).join('')}</div>`;
      const inDers = Q.bankalar.filter(b => b.dersId === quizDers);
      const levels = [
        ['hepsi', 'Tümü'],
        ['kolay', 'Kolay (Başlangıç)'],
        ['orta', 'Orta'],
        ['zor', 'Zor']
      ];
      const filtered = quizLevel === 'hepsi' ? inDers : inDers.filter(b => (b.seviyeKod || 'kolay') === quizLevel);
      const bar = `<div class="lvl-tabs">${levels.map(([k, lbl]) => {
        const cnt = k === 'hepsi' ? inDers.length : inDers.filter(b => (b.seviyeKod || 'kolay') === k).length;
        return `<button class="ghost${quizLevel === k ? ' on' : ''}" data-act="quiz-lvl" data-id="${k}">${lbl} (${cnt})</button>`;
      }).join('')}</div>`;
      return `<h2>Testler</h2>${dersBar}${bar}${quizDers === 'matematik' && 'caches' in window ? '<div id="cevrimdisi"></div>' : ''}` + (filtered.length ? filtered.map(b => {
        const doneAll = b.testler.filter(t => st.quizzes[t.id] && st.quizzes[t.id].done).length;
        const totQ = b.testler.reduce((s, t) => s + t.sorular.length, 0);
        const groups = [];
        const byG = {};
        b.testler.forEach(t => {
          const g = t.grup || 'Genel';
          if (!byG[g]) { byG[g] = []; groups.push([g, byG[g]]); }
          byG[g].push(t);
        });
        const lvlCls = 'lvl lvl-' + esc(b.seviyeKod || 'kolay');
        const lvlTxt = b.seviye ? `<span class="${lvlCls}">${esc(b.seviye)}</span>` : '';
        return `<section><h3>${lvlTxt}${esc(b.ad)} <small>· ${esc(b.dersAd)} · ${totQ} soru (${doneAll}/${b.testler.length} tamam)</small></h3>` +
          groups.map(([gName, list], gi) => {
            const gDone = list.filter(t => st.quizzes[t.id] && st.quizzes[t.id].done).length;
            return `<details class="ders"${gi === 0 && filtered.length === 1 ? ' open' : ''}><summary>${esc(gName)} <small>(${gDone}/${list.length})</small></summary>` +
              list.map(t => {
                const r = st.quizzes[t.id];
                const ansCount = r && r.answers ? Object.keys(r.answers).length : 0;
                const durum = r && r.done
                  ? `✓ ${r.dogru}D ${r.yanlis}Y ${r.bos}B · <b>${r.net} net</b>${r.sure ? ' · ' + fmtDur(r.sure) : ''} (${fmt(r.date)})`
                  : ansCount ? `Devam ediyor (${ansCount}/${t.sorular.length})` : 'Çözülmedi';
                return `<div class="row"><div><b>${esc(t.ad)}</b> <small>(${t.sorular.length} soru)</small><br><small class="muted">${durum}</small></div>
                  <div style="display:flex;gap:6px">${r && r.done
                    ? `<button data-act="quiz-review" data-id="${esc(t.id)}">İncele</button><button class="ghost" data-act="quiz-restart" data-id="${esc(t.id)}">Tekrar</button>`
                    : `<button data-act="quiz-open" data-id="${esc(t.id)}">${ansCount ? 'Devam et' : 'Çöz'}</button>`}</div></div>`;
              }).join('') + `</details>`;
          }).join('') + `</section>`;
      }).join('') : '<p class="muted">Bu seviyede henüz soru bankası eklenmedi.</p>');
    },

    defter() {
      const pending = st.notes.filter(n => n.otomatik && !n.bilgi), written = st.notes.filter(n => !(n.otomatik && !n.bilgi));
      return `<h2>Yanlış Defteri</h2>
        <p class="muted">Soruyu kesip yapıştırma — eksik bilgiyi tek cümleyle yaz. Her not karta dönüşür ve tekrar takvimine girer.</p>
        <form data-form="note" class="card">
          <select name="ders">${D.dersler.map(d => `<option>${esc(d.ad)}</option>`).join('')}</select>
          <input name="soru" placeholder="Soru / ipucu (isteğe bağlı)">
          <textarea name="bilgi" required placeholder="Eksik bilgi (tek cümle)"></textarea>
          <button>Deftere ekle</button>
        </form>
        ${st.notes.length ? '' : '<p class="muted defter-bos">Henüz not yok. İlk yanlışını yukarıya tek cümleyle yaz; kart olarak tekrar takvimine girer.</p>'}
        ${pending.length ? `<section class="defter-bekleyen"><h3>Cümlesi yazılmamış yanlışlar <small>(${pending.length})</small></h3>
          <p class="muted">Test bitince yanlış yaptığın sorular buraya otomatik düştü. Eksik bilgiyi tek cümleyle yazınca kart olup tekrar takvimine girer.</p>
          ${pending.map(n => `<div class="defter-not defter-bek"><small class="muted">${esc(n.ders)} · ${fmt(n.created)}</small><br><b>${esc(n.soru)}</b>${n.dogru ? ` <small class="muted">(sen: ${esc(n.secilen)} · doğru: ${esc(n.dogru)})</small>` : ''}
            ${n.img ? `<img class="q-img note-img" loading="lazy" src="${esc(n.img)}" alt="${esc(n.soru)}">` : ''}
            ${n.cozum ? `<details><summary>Çözümü göster</summary><img class="q-img note-img" loading="lazy" src="${esc(n.cozum)}" alt="Çözüm"></details>` : ''}
            <form data-form="note-fill" data-id="${esc(n.id)}" class="inline"><input name="bilgi" required placeholder="Eksik bilgi (tek cümle)"><button>Kaydet</button>
            <button type="button" class="ghost" data-act="note-del" data-id="${esc(n.id)}">Sil</button></form></div>`).join('')}</section>` : ''}
        ${written.slice().reverse().map(n => `<div class="row defter-not"><div><small class="muted">${esc(n.ders)} · ${fmt(n.created)}</small><br>
          ${n.soru ? `<b>${rich(n.soru)}</b><br>` : ''}${n.img ? `<img class="q-img note-img" loading="lazy" src="${esc(n.img)}" alt="${esc(n.soru)}"><br>` : ''}<span class="hl-mark hl-yellow">${rich(n.bilgi)}</span></div>
          <button class="ghost" data-act="note-del" data-id="${esc(n.id)}">Sil</button></div>`).join('')}`;
    },

    denemeler() {
      const dList = dersListWithCustom();
      const tList = allTopics();
      const opts = dList.map(d => `<optgroup label="${esc(d.ad)}">${d.konular.map(k => `<option value="${esc(k.id)}">${esc(k.ad)}</option>`).join('')}</optgroup>`).join('');
      // Konu tablosu: tüm denemelerdeki yanlış/boş toplamı, en çok yanlış en üstte
      const sum = {};
      st.exams.forEach(e => e.items.forEach(i => {
        const s = sum[i.konu] || (sum[i.konu] = { yanlis: 0, bos: 0 });
        s.yanlis += i.yanlis; s.bos += i.bos;
      }));
      const rows = Object.entries(sum).sort((a, b) => (b[1].yanlis + b[1].bos) - (a[1].yanlis + a[1].bos));
      return `<h2>Denemeler</h2>
        <div class="exam-hero"><div class="big" aria-hidden="true">${st.exams.length}<span>/${P.EXAM_TARGET}</span></div>
          <div><b>genel deneme tamam</b><progress value="${st.exams.length}" max="${P.EXAM_TARGET}" aria-label="Deneme hedefi: ${st.exams.length}/${P.EXAM_TARGET}"></progress></div></div>
        <form data-form="exam" class="card">
          <input name="ad" required placeholder="Deneme adı">
          <input name="tarih" type="date" value="${today()}">
          <input name="net" type="number" step="0.25" placeholder="Net">
          <button>Deneme ekle</button>
        </form>
        <h3>Konu tablosu</h3>
        ${rows.length ? `<table><tr><th>Konu</th><th>Yanlış</th><th>Boş</th></tr>${rows.map(([id, s]) => {
          const t = topicById(id);
          return `<tr><td>${t ? esc(t.ders.ad + ' · ' + t.konu.ad) : esc(id)}</td><td>${s.yanlis}</td><td>${s.bos}</td></tr>`;
        }).join('')}</table><p class="muted">Sık yanlış yapılan konuyu Dersler'den "Yeniden çalıştım" ile tekrar takvimine sok.</p>`
          : '<p class="muted">Denemelere yanlış/boş konu ekledikçe tablo oluşur.</p>'}
        <h3>Geçmiş</h3>
        ${st.exams.slice().reverse().map(e => `<details class="card"${e.id === openExam ? ' open' : ''}><summary><b>${esc(e.ad)}</b> · ${fmt(e.tarih)}${e.net !== '' ? ' · ' + esc(e.net) + ' net' : ''}
            <small>(${e.items.length} konu kaydı)</small></summary>
          ${e.items.map(i => { const t = topicById(i.konu); return `<div><small>${t ? esc(t.konu.ad) : esc(i.konu)}: ${i.yanlis} yanlış, ${i.bos} boş</small></div>`; }).join('')}
          ${tList.length ? `<form data-form="exam-item" data-id="${esc(e.id)}" class="inline">
            <select name="konu">${opts}</select>
            <input name="yanlis" type="number" min="0" value="0" title="Yanlış">
            <input name="bos" type="number" min="0" value="0" title="Boş">
            <button>Ekle</button></form>` : '<p class="muted">Konu eklenince yanlış/boş işlenebilir.</p>'}
          <button class="ghost" data-act="exam-del" data-id="${esc(e.id)}">Denemeyi sil</button>
        </details>`).join('')}`;
    },

    plan() {
      const startDate = (st.settings && st.settings.startDate) || P.DEFAULT_START;
      const curPhase = P.phaseForDay(today() < startDate ? startDate : today());
      const topicsNow = allTopics();
      const examDone = st.exams.length;

      const boundaries = `<section>
        <h3>Program Sınırları <small>· Sınav takvimine göre (${fmt(startDate)} → ${fmt(P.DEFAULT_EXAM_DATE)} MEB-AGS)</small></h3>
        <ul style="margin:6px 0 10px;padding-left:18px">
          <li><b>4 Paralel Kulvar:</b> Sarı (Paragraf/Dil Bilgisi Rutini → Deneme), Kırmızı (Matematik 3 kaynak), Yeşil (Coğrafya → Mevzuat), Mor (Eğitim Bilimleri).</li>
          <li><b>Gerçek Tamamlama:</b> Tik atıp geçme yok — testler <i>Testler</i>'de bitirildikçe, video konuları ise <i>Konuyu işledim</i> ile kaydedilip <b>1-3-7</b> takvimine girince görev tamamlanır.</li>
          <li><b>Deneme Hedefi:</b> Sınav öncesi <b>${P.EXAM_TARGET}+ genel deneme</b> (optik + tek oturuşta süre + Konu Tablosu + tek cümlelik Yanlış Defteri).</li>
        </ul>
        <div class="m-head"><small><b>Genel Deneme Hedefi</b></small><small class="muted">${examDone}/${P.EXAM_TARGET}</small></div>
        <progress value="${Math.min(examDone, P.EXAM_TARGET)}" max="${P.EXAM_TARGET}" aria-label="Genel deneme hedefi"></progress>
        <form data-form="plan-start" class="m-form" style="align-items:center">
          <label for="start-date" style="font-size:13px;color:var(--muted)">Başlangıç tarihi:</label>
          <input id="start-date" name="startDate" type="date" value="${esc(startDate)}" style="max-width:170px">
          <button class="ghost">Güncelle</button>
        </form>
      </section>`;

      const phasesHtml = P.PHASES.map(p => {
        const isCur = p.id === curPhase.id;
        const rows = P.monthlyProgress(p, st, Q, topicsNow);
        return `<details class="ders"${isCur ? ' open' : ''}>
          <summary><b>${esc(p.ay)}</b> <small>· ${p.gunSayisi} gün</small>${isCur ? '<span class="phase-tag">Aktif Faz</span>' : ''}</summary>
          <p class="muted" style="margin:6px 0">${esc(p.ozet)}</p>
          ${rows.map(r => `<div class="mission k-${esc(r.renk)}" style="margin:8px 0;padding:10px 12px">
            <div class="m-head"><b>${esc(r.baslik)}</b><span class="m-badge">${r.done}/${r.total} ${esc(r.birim)}</span></div>
            <small class="muted">${esc(r.aylikHedef)}</small>
            <progress value="${Math.min(r.done, r.total)}" max="${Math.max(1, r.total)}" aria-label="${esc(r.baslik)}"></progress>
            <small class="muted">${esc(r.gunlukNot)}</small>
          </div>`).join('')}
        </details>`;
      }).join('');

      const cycleHtml = `<details class="ders">
        <summary><b>Stratejik Tekrar Döngüsü (1-3-7) & Deneme Analizi</b></summary>
        <div class="cycle-grid">${P.CYCLE_STEPS.map(s => `<div class="cycle-step k-${esc(s.renk)}"><b>${s.no}.</b> ${esc(s.metin)}</div>`).join('')}</div>
        <p class="muted" style="margin:10px 0 0">Analiz kuralı: Yanlış/boş konuları <b>Denemeler → Konu Tablosu</b>'na işle, eksik bilgiyi kesip yapıştırmadan tek cümleyle <b>Yanlış Defteri</b>'ne yaz.</p>
      </details>`;

      const curIdx = P.PHASES.findIndex(p => p.id === curPhase.id);
      const timeline = `<ol class="timeline" aria-label="6 aylık faz çizelgesi">${P.PHASES.map((p, i) =>
        `<li class="${i < curIdx ? 'past' : i === curIdx ? 'cur' : ''}" style="flex:${Math.max(1, p.gunSayisi)}"><b>${esc(p.ay)}</b><small>${p.gunSayisi} gün</small></li>`).join('')}</ol>`;

      return `<h2>6 Aylık Yol Haritası</h2>${timeline}${boundaries}${phasesHtml}${cycleHtml}`;
    }
  };

  function upcoming(baseDay = today()) {
    const tList = allTopics();
    const cells = [];
    for (let i = 1; i <= 7; i++) {
      const d = S.addDays(baseDay, i);
      const nt = tList.filter(t => st.topics[t.konu.id] && st.topics[t.konu.id].nextReview === d).length;
      const nc = Object.values(st.cards).filter(r => r.nextReview === d).length;
      const dt = new Date(d + 'T00:00:00');
      const parts = [nt ? nt + ' konu' : '', nc ? nc + ' kart' : ''].filter(Boolean).join(', ');
      cells.push(`<li class="${nt || nc ? 'has' : ''}"><small>${dt.toLocaleDateString('tr-TR', { weekday: 'short' })}</small><b>${dt.getDate()}</b><span>${parts || '—'}</span></li>`);
    }
    return `<ol class="week">${cells.join('')}</ol>`;
  }

  function firstSentence(text) {
    const clean = text.replace(/\s*\[\d+(?:[–\-,]\s*\d+)*\]/g, '').trim();
    const abbr = /(?:^|[\s(])(?:[IVX]+|\d+|M\.Ö|M\.S|yy|vb|vd|Prof|Dr|bkz|mad|No|Hz|St)$/i;
    for (let i = 0; i < clean.length; i++) {
      const ch = clean[i];
      if (ch === '!' || ch === '?') return clean.slice(0, i + 1).trim();
      if (ch === '.') {
        const before = clean.slice(0, i);
        const next = clean[i + 1];
        if (abbr.test(before)) continue;
        if (!next || /\s/.test(next)) return clean.slice(0, i + 1).trim();
      }
    }
    return clean.length > 140 ? clean.slice(0, 140) + '…' : clean;
  }

  function makeChoices(c) {
    // Explicit distractors defined in data take priority
    if (c.distractors && c.distractors.length >= 3) {
      const opts = c.distractors.slice(0, 3).map(t => ({ text: t, correct: false }));
      return [...opts, { text: c.dogru || firstSentence(c.arka), correct: true }].sort(() => Math.random() - 0.5);
    }
    // Fallback: smart same-konu selection
    const all = allCards().filter(x => x.id !== c.id && x.arka);
    const sameKonu = all.filter(x => x.etiket === c.etiket);
    const dersAd = c.etiket.split(' · ')[0];
    const sameDers = all.filter(x => x.etiket !== c.etiket && x.etiket.startsWith(dersAd));
    let pool;
    if (sameKonu.length >= 3) pool = sameKonu;
    else if (sameKonu.length + sameDers.length >= 3) pool = [...sameKonu, ...sameDers];
    else pool = all;
    const shuffled = pool.slice().sort(() => Math.random() - 0.5);
    const distractors = shuffled.slice(0, 3).map(x => ({ text: firstSentence(x.arka), correct: false }));
    while (distractors.length < 3) distractors.push({ text: '—', correct: false });
    return [...distractors, { text: c.dogru || firstSentence(c.arka), correct: true }].sort(() => Math.random() - 0.5);
  }

  function cardSession() {
    const c = session.queue[0];
    if (!c) { session = null; return views.bugun(); }
    const letters = ['A', 'B', 'C', 'D'];
    const choices = session.choices;
    const chosen = session.chosen;
    const ytUrl = c.youtubeId
      ? `https://www.youtube.com/watch?v=${esc(c.youtubeId)}${c.startSec ? '&t=' + Math.floor(c.startSec) + 's' : ''}`
      : null;

    let choicesHTML = '';
    if (choices) {
      if (chosen === null) {
        choicesHTML = `<div class="mc-opts">${choices.map((ch, i) =>
          `<button class="mc-btn" data-act="choose" data-id="${i}"><span class="mc-letter">${letters[i]}</span><span class="mc-text">${rich(ch.text)}</span></button>`
        ).join('')}</div>`;
      } else {
        const result = choices[chosen].correct
          ? `<b style="color:var(--accent)">✓ Doğru!</b>`
          : `<b style="color:var(--bad)">✗ Yanlış</b>`;
        choicesHTML = `<div class="mc-opts">${choices.map((ch, i) => {
          let cls = 'mc-btn';
          if (ch.correct) cls += ' mc-ok';
          else if (i === chosen) cls += ' mc-no';
          return `<button class="${cls}" disabled><span class="mc-letter">${letters[i]}</span><span class="mc-text">${rich(ch.text)}</span></button>`;
        }).join('')}</div>
        <p style="margin:4px 0 0">${result}</p>
        <div class="mc-answer">${rich(c.arka.replace(/\s*\[\d+(?:[–\-,]\s*\d+)*\]/g, '').trim())}</div>`;
      }
    }

    const showRating = !choices || chosen !== null;
    return `<h2>Kart tekrarı <small>(${session.queue.length} kaldı)</small></h2>
      <div class="flash"><small class="muted">${esc(c.etiket)}</small><p class="front">${rich(c.on)}</p>${c.img ? `<img class="q-img" src="${esc(c.img)}" alt="Soru görseli">` : ''}</div>
      ${choicesHTML}
      ${showRating ? `<div class="rates">
          <button class="easy" data-act="rate" data-q="5">Kolay</button>
          <button data-act="rate" data-q="4">Orta</button>
          <button class="again" data-act="rate" data-q="1">Zor</button></div>` : ''}
      ${ytUrl ? `<p><a class="yt-link" href="${ytUrl}" target="_blank" rel="noopener">▶ Videoyu aç${c.startSec ? ' (' + Math.floor(c.startSec / 60) + '. dk)' : ''}</a></p>` : ''}
      <p><button class="ghost" data-act="session-end">Bitir</button></p>`;
  }

  function quizScreen() {
    const found = findQuiz(quiz.testId);
    if (!found) { quiz = null; return views.testler(); }
    const { bank, test } = found;
    const rec = st.quizzes[test.id] || (st.quizzes[test.id] = { answers: {}, done: false });
    const total = test.sorular.length;
    const isRev = quiz.mode === 'review';
    const isSelf = bank.mod === 'cozumlu';

    // İncelemede sadece yanlış/boş filtresi açıksa uygun indisleri listele
    const isCorrect = i => isSelf ? rec.answers[i] === 'D' : rec.answers[i] === test.sorular[i].cevap;
    const indices = [];
    for (let i = 0; i < total; i++) {
      if (!isRev || !quiz.filterWrong || !isCorrect(i)) indices.push(i);
    }
    if (isRev && quiz.filterWrong && !indices.length) {
      return `<div class="q-bar"><h2>${esc(test.ad)} <small>· Sonuç</small></h2><button class="ghost" data-act="quiz-close">Listeye dön</button></div>
        <section><p>Tüm sorular doğru! (${rec.dogru}/${total} · ${rec.net} net)</p>
        <button data-act="quiz-filter">Tüm soruları göster</button> <button class="ghost" data-act="quiz-restart" data-id="${esc(test.id)}">Tekrar çöz</button></section>`;
    }
    if (!indices.includes(quiz.idx)) quiz.idx = indices[0];
    const pos = indices.indexOf(quiz.idx);
    const q = test.sorular[quiz.idx];
    const chosen = rec.answers[quiz.idx] || '';
    const anahtarsiz = !isSelf && !q.cevap;

    const nav = `<div class="q-nav">${indices.map(i => {
      const a = rec.answers[i];
      let cls = i === quiz.idx ? 'cur' : '';
      if (isRev) cls += isCorrect(i) ? ' ok' : (a && (isSelf || test.sorular[i].cevap) ? ' no' : '');
      else if (a) cls += ' ans';
      return `<button class="${cls.trim()}" data-act="quiz-jump" data-idx="${i}">${i + 1}</button>`;
    }).join('')}</div>`;

    let solHtml = '', optsHtml = '';
    if (isSelf) {
      const solOpen = isRev || (quiz.shownSol && quiz.shownSol[quiz.idx]);
      solHtml = `${!isRev && q.cozum ? `<p><button class="ghost" data-act="quiz-showsol">${solOpen ? 'Çözümü gizle' : 'Çözümü gör & kontrol et'}</button></p>` : ''}
        ${solOpen && q.cozum ? `<img class="q-img" data-cozum src="${esc(q.cozum)}" alt="Çözüm ${quiz.idx + 1}">` : ''}`;
      optsHtml = `${!isRev ? `<div class="opts" role="group" aria-label="Cevap">
          <button class="${chosen === 'D' ? 'ok' : ''}" data-act="quiz-ans" data-opt="D">✓ Doğru</button>
          <button class="${chosen === 'Y' ? 'no' : ''}" data-act="quiz-ans" data-opt="Y">✗ Yanlış</button>
          <button class="${!chosen ? 'sel' : ''}" data-act="quiz-clear">Boş</button>
        </div>` : ''}`;
    } else {
      const opts = ['A', 'B', 'C', 'D', 'E'].map(lettr => {
        let cls = '';
        if (isRev) {
          if (lettr === q.cevap) cls = 'ok';
          else if (lettr === chosen) cls = anahtarsiz ? 'sel' : 'no';
        } else if (lettr === chosen) cls = 'sel';
        return `<button class="bub ${cls}" aria-label="Şık ${lettr}" ${isRev ? 'disabled' : `data-act="quiz-ans" data-opt="${lettr}"`}>${lettr}</button>`;
      }).join('');
      optsHtml = `<div class="opts" role="group" aria-label="Cevap">${opts}</div>`;
    }

    const header = isRev
      ? `<section><div class="q-bar"><div><b>${rec.dogru} Doğru · ${rec.yanlis} Yanlış · ${rec.bos} Boş · ${rec.net} Net</b>${rec.sure ? ` <small class="muted">(${fmtDur(rec.sure)})</small>` : ''}</div>
          <div style="display:flex;gap:6px"><button class="ghost" data-act="quiz-filter">${quiz.filterWrong ? 'Tüm sorular' : 'Sadece yanlış/boş'}</button>
          <button class="ghost" data-act="quiz-restart" data-id="${esc(test.id)}">Tekrar çöz</button></div></div></section>`
      : '';

    const revInfo = isRev && anahtarsiz
      ? '<p class="muted">Bu sorunun kaynakta doğrulanmış cevabı yok; puana katılmadı.</p>'
      : isRev
      ? `<p>${isCorrect(quiz.idx)
          ? `<b style="color:var(--accent)">✓ Doğru${q.cevap ? ' (' + q.cevap + ')' : ''}</b>`
          : `<b style="color:var(--bad)">✗ ${isSelf ? (chosen === 'Y' ? 'Yanlış' : 'Boş') : (chosen ? 'Senin cevabın: ' + chosen : 'Boş')}</b>${q.cevap ? ` · <b>Doğru cevap: ${q.cevap}</b>` : ''}`}</p>
        ${!isSelf && q.cozum ? `<details style="margin:8px 0"><summary>Çözümü gör</summary><img class="q-img" data-cozum src="${esc(q.cozum)}" alt="Çözüm"></details>` : ''}
        ${!isCorrect(quiz.idx) ? `<form data-form="quiz-note" class="inline">
          <input name="bilgi" required placeholder="Bu sorudan çıkan eksik bilgi / dikkat notu (tek cümle)" style="flex:1;width:auto">
          <button>Yanlış defterine ekle</button></form>` : ''}`
      : '';

    return `<div class="q-bar">
        <h2>${esc(test.ad)}</h2>
        <button class="ghost" data-act="quiz-close">Listeye dön</button>
      </div>
      ${header}
      <div class="q-layout">
        <div class="card q-main">
          ${q.parca ? `<img class="q-img" src="${esc(q.parca)}" alt="Ortak parça">` : ''}
          <img class="q-img" src="${esc(q.img)}" alt="Soru ${quiz.idx + 1}">
          ${KAGIT && (bank.dersId === 'matematik' || bank.dersId === 'ags-cikmis') ? `<p><button class="ghost" data-act="kagit" data-id="${esc('q|' + test.id + '|' + quiz.idx)}" data-baslik="${esc(test.ad)} · Soru ${quiz.idx + 1}">İşlem kâğıdı</button></p>` : ''}
          ${solHtml}
          ${revInfo}
        </div>
        <aside class="q-side" aria-label="Cevap formu">
          <div class="q-no"><b>${quiz.idx + 1}</b><span>/ ${total}</span></div>
          ${optsHtml}
          <div class="q-steps">
            <button class="ghost" data-act="quiz-step" data-d="-1" ${pos <= 0 ? 'disabled' : ''}>← Önceki</button>
            <button data-act="quiz-step" data-d="1" ${pos >= indices.length - 1 ? 'disabled' : ''}>Sonraki →</button>
          </div>
          ${!isRev ? `<button class="easy q-finish" data-act="quiz-finish">Testi bitir (${Object.keys(rec.answers).length}/${total})</button>` : ''}
          ${nav}
          <small class="muted klavye">Klavye: ${isRev ? '' : isSelf ? 'D / Y cevap, ' : 'A–E veya 1–5 şık, '}← → soru</small>
        </aside>
      </div>`;
  }

  // Geçen süreyi testin kaydına ekler; yarım bırakılıp sürdürülen testte süre baştan başlamaz
  function sureEkle() {
    if (!quiz || quiz.mode !== 'solve') return;
    const rec = st.quizzes[quiz.testId], simdi = Date.now();
    rec.sure = (rec.sure || 0) + Math.round((simdi - quiz.startedAt) / 1000);
    quiz.startedAt = simdi;
  }

  // ---- olaylar ----
  const actions = {
    'topic-start': id => { st.topics[id] = S.startTopic(today()); },
    'topic-reset': async id => {
      if (!await onay('Konu 1-3-7 takvimi ve kart tekrar ilerlemesi sıfırlansın mı?', 'Sıfırla')) return;
      st.topics[id] = S.startTopic(today());
      // Konuya ait tüm kartların SM-2 verisini de temizle
      const t = topicById(id);
      if (t) {
        (t.konu.kartlar || []).forEach(k => delete st.cards[id + '|' + k.on]);
      }
    },
    'topic-study': (id, _el, silent) => {
      const t = topicById(id);
      if (!t) return;
      if (!st.topics[id]) st.topics[id] = S.startTopic(today());
      save();
      const cards = (t.konu.kartlar || []).map(k => ({ id: id + '|' + k.on, on: k.on, arka: k.arka, dogru: k.dogru, distractors: k.distractors, etiket: t.ders.ad + ' · ' + t.konu.ad, youtubeId: t.konu.youtubeId, startSec: k.startSec != null ? k.startSec : t.konu.startSec }));
      if (!cards.length) { if (!silent) bildir('Bu konuda çalışılacak kart yok.'); return; }
      const firstCard = cards[0];
      session = { queue: cards, shown: false, choices: firstCard && firstCard.arka ? makeChoices(firstCard) : null, chosen: null };
      view = 'bugun';
    },
    'topic-done': id => {
      st.topics[id] = S.reviewTopic(st.topics[id], today());
      save();
      actions['topic-study'](id, null, true); // tekrardan hemen sonra konunun kartlarından soru sor (kart varsa)
    },
    'mission-topic-quick': (id, el) => forms['mission-topic']({ ad: el.dataset.name, day: el.dataset.day }, id),
    'session-start': () => {
      const q = dueCards();
      const first = q[0];
      session = { queue: q, shown: false, choices: first && first.arka ? makeChoices(first) : null, chosen: null };
    },
    'session-end': () => { session = null; },
    'reveal': () => { session.shown = true; },
    'choose': id => { session.chosen = +id; },
    'rate': (_, el) => {
      const q = +el.dataset.q, c = session.queue.shift();
      st.cards[c.id] = S.rateCard(st.cards[c.id], q, today());
      if (q === 1) session.queue.push(c);
      session.shown = false;
      session.chosen = null;
      const next = session.queue[0];
      session.choices = next && next.arka ? makeChoices(next) : null;
    },
    'note-del': async id => { if (await onay('Not silinsin mi?', 'Sil')) { st.notes = st.notes.filter(n => n.id !== id); delete st.cards['not|' + id]; } },
    'exam-del': async id => { if (await onay('Deneme silinsin mi?', 'Sil')) st.exams = st.exams.filter(e => e.id !== id); },
    'plan': (id, el) => { if (el.checked) st.plan[id] = true; else delete st.plan[id]; },
    'day-step': (_, el) => { activeDay = S.addDays(activeDay || today(), +el.dataset.d); },
    'day-set': id => { activeDay = id || null; },
    'go-view': id => { view = id; },
    'koc-ac': () => {
      view = 'koc';
      const k = matSuren() ? null : KOC.siradakiKonu(st.topics);
      if (k) st.koc = KOC.act(st.koc, 'konuAc', { id: k.id });
    },
    'koc-eb-ac': (id, el) => {
      view = 'koc-eb';
      ebBekleyen = { dersId: id, oncelik: el.dataset.oncelik.split(',') };
      if (window.AGS_KOC_EB_DATA) ebSiradakiniAc(ebBekleyen);
    },
    'mission-quiz': id => {
      const found = findQuiz(id);
      if (!found) return;
      quizDers = found.bank.dersId;
      view = 'testler';
      if (!st.quizzes[id]) st.quizzes[id] = { answers: {}, done: false };
      quiz = { testId: id, idx: 0, startedAt: Date.now(), mode: 'solve', filterWrong: false, shownSol: {} };
    },
    'quiz-ders': id => { quizDers = id; quizLevel = 'hepsi'; },
    'quiz-lvl': id => { quizLevel = id; },
    'quiz-open': id => {
      if (!st.quizzes[id]) st.quizzes[id] = { answers: {}, done: false };
      quiz = { testId: id, idx: 0, startedAt: Date.now(), mode: 'solve', filterWrong: false, shownSol: {} };
    },
    'quiz-review': id => {
      quiz = { testId: id, idx: 0, startedAt: 0, mode: 'review', filterWrong: false, shownSol: {} };
    },
    'quiz-restart': async id => {
      if (st.quizzes[id] && st.quizzes[id].done && !await onay('Bu testi baştan çözmek istiyor musun? Önceki sonuç sıfırlanır.', 'Baştan çöz')) return;
      st.quizzes[id] = { answers: {}, done: false };
      quiz = { testId: id, idx: 0, startedAt: Date.now(), mode: 'solve', filterWrong: false, shownSol: {} };
    },
    'quiz-close': () => { sureEkle(); quiz = null; },
    'quiz-showsol': () => { quiz.shownSol = quiz.shownSol || {}; quiz.shownSol[quiz.idx] = !quiz.shownSol[quiz.idx]; },
    'quiz-clear': () => { delete st.quizzes[quiz.testId].answers[quiz.idx]; },
    'quiz-jump': (_, el) => { quiz.idx = +el.dataset.idx; },
    'quiz-step': (_, el) => {
      const found = findQuiz(quiz.testId);
      if (!found) return;
      const rec = st.quizzes[quiz.testId];
      const total = found.test.sorular.length;
      const isSelf = found.bank.mod === 'cozumlu';
      const indices = [];
      for (let i = 0; i < total; i++) {
        const ok = isSelf ? rec.answers[i] === 'D' : rec.answers[i] === found.test.sorular[i].cevap;
        if (quiz.mode !== 'review' || !quiz.filterWrong || !ok) indices.push(i);
      }
      const nextPos = indices.indexOf(quiz.idx) + (+el.dataset.d);
      if (nextPos >= 0 && nextPos < indices.length) quiz.idx = indices[nextPos];
    },
    'quiz-ans': (_, el) => {
      const rec = st.quizzes[quiz.testId];
      const opt = el.dataset.opt;
      sureEkle();
      if (rec.answers[quiz.idx] === opt) delete rec.answers[quiz.idx];
      else rec.answers[quiz.idx] = opt;
    },
    'quiz-finish': async () => {
      const found = findQuiz(quiz.testId);
      if (!found) return;
      const rec = st.quizzes[quiz.testId];
      const total = found.test.sorular.length;
      const bos = total - Object.keys(rec.answers).length;
      if (bos > 0 && !await onay(`${bos} soru boş kaldı. Testi bitirip sonucu kaydedelim mi?`, 'Testi bitir')) return;
      const isSelf = found.bank.mod === 'cozumlu';
      let dogru = 0, yanlis = 0;
      found.test.sorular.forEach((s, i) => {
        const a = rec.answers[i];
        if (!a) return;
        if (isSelf) { if (a === 'D') dogru++; else if (a === 'Y') yanlis++; }
        else { if (!s.cevap) return; if (a === s.cevap) dogru++; else yanlis++; }
      });
      found.test.sorular.forEach((s, i) => {
        const a = rec.answers[i];
        const yanlisMi = isSelf ? a === 'Y' : (a && s.cevap && a !== s.cevap);
        if (yanlisMi) addWrongNote('q|' + quiz.testId + '|' + i, { ders: found.bank.dersAd, soru: `${found.test.ad} · Soru ${i + 1}`, img: s.img, cozum: s.cozum, secilen: isSelf ? '' : a, dogru: isSelf ? '' : s.cevap });
      });
      rec.done = true;
      rec.dogru = dogru;
      rec.yanlis = yanlis;
      rec.bos = total - dogru - yanlis;
      rec.net = +(dogru - yanlis * 0.25).toFixed(2);
      sureEkle();
      rec.date = today();
      quiz.mode = 'review';
      quiz.idx = 0;
    },
    'mat-indir': () => { matIndir(); },
    'quiz-filter': () => { quiz.filterWrong = !quiz.filterWrong; quiz.idx = 0; }
  };

  const forms = {
    'note-fill': (f, id) => { const n = st.notes.find(x => x.id === id), b = (f.bilgi || '').trim(); if (n && b) n.bilgi = b; },
    note: f => { st.notes.push({ id: uid(), ders: f.ders, soru: f.soru.trim(), bilgi: f.bilgi.trim(), created: today() }); },
    exam: f => { st.exams.push({ id: uid(), ad: f.ad.trim(), tarih: f.tarih || today(), net: f.net, items: [] }); },
    'exam-item': (f, id) => {
      const e = st.exams.find(x => x.id === id);
      openExam = id;
      const yanlis = Math.max(0, +f.yanlis || 0), bos = Math.max(0, +f.bos || 0);
      if (e && (yanlis || bos)) e.items.push({ konu: f.konu, yanlis, bos });
    },
    'quiz-note': f => {
      const found = quiz && findQuiz(quiz.testId);
      if (!found || !f.bilgi.trim()) return;
      // Test bitince otomatik düşen, cümlesi boş not varsa o doldurulur; aynı soru iki kez girmez
      const bekleyen = st.notes.find(n => n.key === 'q|' + quiz.testId + '|' + quiz.idx && !n.bilgi);
      if (bekleyen) bekleyen.bilgi = f.bilgi.trim();
      else st.notes.push({
        id: uid(),
        ders: found.bank.dersAd,
        soru: `${found.test.ad} · Soru ${quiz.idx + 1}`,
        img: found.test.sorular[quiz.idx].img,
        bilgi: f.bilgi.trim(),
        created: today()
      });
      bildir('Yanlış defterine eklendi (kart olarak tekrar takvimine girdi).');
    },
    'mission-topic': (f, dersId) => {
      const ad = (f.ad || '').trim();
      if (!ad) return;
      const day = f.day || today();
      const hazir = P.hazirKonu(D.dersler, dersId, ad);
      if (hazir) { if (!st.topics[hazir.id]) st.topics[hazir.id] = S.startTopic(day); return; }
      const id = 'ct-' + dersId + '-' + uid();
      st.customTopics.push({ id, dersId, ad, notlar: '', kartlar: [] });
      st.topics[id] = S.startTopic(day);
    },
    'plan-start': f => {
      if (f.startDate) st.settings.startDate = f.startDate;
    }
  };

  // Düğmenin durduğu karttaki soruyu (varsa şıklarıyla) işlem kâğıdına taşır
  function kagitAc(el) {
    const kart = el.closest('.q-main, .koc');
    const html = [...kart.querySelectorAll('.q-img:not([data-cozum]), .koc-soru, .koc-soru-metin, .mc-opts')]
      .map(x => x.outerHTML.replace(/<(\/?)button/g, '<$1div')).join('');
    KAGIT.ac({ anahtar: el.dataset.id, baslik: el.dataset.baslik || kart.querySelector('h3').firstChild.textContent, html });
  }

  const main = document.getElementById('main');
  let cizilenGun = '';
  function render() {
    cizilenGun = today();
    main.dataset.view = view;
    main.innerHTML = views[view]();
    document.querySelectorAll('nav [data-view]').forEach(b => b.classList.toggle('on', b.dataset.view === view));
    const startDate = (st.settings && st.settings.startDate) || P.DEFAULT_START;
    const remMissions = today() >= startDate
      ? P.dailyMissions(today(), st, Q, allTopics()).filter(m => !m.completed).length
      : 0;
    const n = dueTopics().length + dueCards().length + remMissions;
    document.getElementById('badge').textContent = n ? n : '';
    ebSayac();
    cevrimdisi();
  }

  document.querySelector('nav').addEventListener('click', e => {
    const b = e.target.closest('[data-view]');
    if (b) { view = b.dataset.view; render(); }
  });
  main.addEventListener('click', e => {
    const kocEl = e.target.closest('[data-koc]');
    if (kocEl) {
      if (!KOC) return;
      const girdi = document.getElementById('koc-girdi');
      const veri = {
        sablon: kocEl.dataset.sablon,
        id: kocEl.dataset.konu,
        konu: kocEl.dataset.konu,
        yon: kocEl.dataset.yon != null ? Number(kocEl.dataset.yon) : undefined,
        index: kocEl.dataset.index != null ? Number(kocEl.dataset.index) : undefined,
        girdi: girdi ? girdi.value : ''
      };
      const res = KOC.actWithEvents(st.koc, kocEl.dataset.koc, veri);
      st.koc = res.state;
      applyKocSrsEvents(res.srsEvents);
      save(); render();
      const yeni = document.getElementById('koc-girdi');
      if (yeni) yeni.focus();
      return;
    }
    const ebEl = e.target.closest('[data-eb]');
    if (ebEl) {
      if (!KOC_EB || !window.AGS_KOC_EB_DATA) return;
      const veri = {
        sekme: ebEl.dataset.sekme,
        id: ebEl.dataset.konu,
        konu: ebEl.dataset.konu,
        tur: ebEl.dataset.tur,
        hedef: ebEl.dataset.hedef,
        yon: ebEl.dataset.yon != null ? Number(ebEl.dataset.yon) : undefined,
        adim: ebEl.dataset.adim != null ? Number(ebEl.dataset.adim) : undefined,
        index: ebEl.dataset.index != null ? Number(ebEl.dataset.index) : undefined,
        idx: ebEl.dataset.idx != null ? Number(ebEl.dataset.idx) : undefined,
        opt: ebEl.dataset.opt != null ? Number(ebEl.dataset.opt) : undefined
      };
      const res = KOC_EB.act(st.kocEb, ebEl.dataset.eb, veri, window.AGS_KOC_EB_DATA);
      st.kocEb = res.state;
      applyKocSrsEvents(res.srsEvents);
      save(); render();
      return;
    }
    const el = e.target.closest('[data-act]');
    if (!el || el.type === 'checkbox') return;
    if (el.dataset.act === 'kagit') { kagitAc(el); return; } // ekran yeniden çizilmez: yazılmış cevap ve odak yerinde kalır
    const act = actions[el.dataset.act];
    if (!act) return;
    const son = act(el.dataset.id, el);
    if (son instanceof Promise) son.then(() => { save(); render(); });
    else { save(); render(); }
  });
  main.addEventListener('keydown', e => {
    if (e.key === 'Enter' && e.target.id === 'koc-girdi') {
      e.preventDefault();
      const b = main.querySelector('[data-koc="cevapla"]');
      if (b) b.click();
    }
  });
  // Klavye: A–E / 1–5 şık, D/Y (çözümlü testte doğru/yanlış), ← → soru. Ekrandaki düğmeye basmakla aynıdır.
  document.addEventListener('keydown', e => {
    if (e.ctrlKey || e.metaKey || e.altKey || e.target.closest('input, textarea, select') || document.querySelector('dialog[open]')) return;
    let b = null;
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
      const yon = e.key === 'ArrowLeft' ? '-1' : '1';
      b = main.querySelector(`[data-act="quiz-step"][data-d="${yon}"], [data-eb="testAdim"][data-yon="${yon}"]`);
    } else if (/^[a-ey1-5]$/i.test(e.key)) {
      const harf = e.key.toUpperCase(), i = /\d/.test(harf) ? harf - 1 : 'ABCDE'.indexOf(harf);
      b = main.querySelector('.bub, .mc-opts')
        ? main.querySelectorAll('.bub, .mc-opts button')[i]
        : main.querySelector(`[data-act="quiz-ans"][data-opt="${harf}"]`);
    }
    if (!b || b.disabled) return;
    e.preventDefault();
    b.click();
  });
  main.addEventListener('change', e => {
    if (e.target.dataset.act === 'plan') { actions.plan(e.target.dataset.id, e.target); save(); render(); }
  });
  main.addEventListener('submit', e => {
    e.preventDefault();
    const f = e.target;
    const fn = forms[f.dataset.form];
    if (!fn) return;
    fn(Object.fromEntries(new FormData(f)), f.dataset.id);
    save(); render();
  });

  // ---- yedek ----
  document.getElementById('export').onclick = () => {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([JSON.stringify(st, null, 2)], { type: 'application/json' }));
    a.download = 'ags-yedek-' + today() + '.json';
    a.click();
    URL.revokeObjectURL(a.href);
  };
  document.getElementById('import').onchange = async e => {
    const file = e.target.files[0];
    e.target.value = '';
    if (!file) return;
    try {
      const data = JSON.parse(await file.text());
      if (!data || typeof data !== 'object' || !data.topics || !data.cards) throw new Error('AGS yedeği değil');
      if (!await onay('Mevcut ilerlemenin yerine bu yedek yüklensin mi?', 'Yedeği yükle')) return;
      st = duzenle(data); session = null; quiz = null; save(); render();
    } catch (err) { bildir('Yedek okunamadı: ' + err.message, true); }
  };

  // ---- gündüz / gece defteri teması ----
  function applyScheme(val) {
    const meta = document.querySelector('meta[name="color-scheme"]');
    if (val === 'light' || val === 'dark') {
      if (meta) meta.content = val;
      document.documentElement.dataset.theme = val;
    } else {
      if (meta) meta.content = 'light dark';
      delete document.documentElement.dataset.theme;
    }
  }
  const themeBtn = document.getElementById('theme-toggle');
  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      let stored = null;
      try { stored = localStorage.getItem('color-scheme'); } catch (e) {}
      const sysDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
      const sys = sysDark ? 'dark' : 'light';
      const current = (stored === 'light' || stored === 'dark') ? stored : sys;
      const target = current === 'dark' ? 'light' : 'dark';
      if (target === sys) {
        try { localStorage.removeItem('color-scheme'); } catch (e) {}
        applyScheme(null);
      } else {
        try { localStorage.setItem('color-scheme', target); } catch (e) {}
        applyScheme(target);
      }
    });
    window.addEventListener('storage', e => {
      if (e.key === 'color-scheme') applyScheme(e.newValue);
    });
  }

  // Gün değişince (uygulama açık kalmışsa) bugünkü tekrarlar güncellensin
  // Aynı günde yeniden çizilmez: yarım yazılmış cevap ve form silinirdi
  document.addEventListener('visibilitychange', () => { if (!document.hidden && !session && cizilenGun !== today()) render(); });

  // Eğitim Koçu deneme sayacı (yalnızca #eb-timer'ı günceller, render() çağırmaz); süre dolunca aşan süreyi sayar
  let ebDolan = 0; // süre doldu bildirimi verilen denemenin başlangıcı
  function ebSayac() {
    const el = document.getElementById('eb-timer');
    if (!el) return;
    const bas = Number(el.dataset.baslangic || 0);
    const dk = Number(el.dataset.sureDk || 0);
    if (!bas || !dk) return;
    const kalan = Math.floor((bas + dk * 60000 - Date.now()) / 1000);
    const sn = Math.abs(kalan);
    const saat = String(Math.floor(sn / 60)).padStart(2, '0') + ':' + String(sn % 60).padStart(2, '0');
    el.textContent = kalan > 0 ? saat : 'Süre doldu · +' + saat;
    el.classList.toggle('doldu', kalan <= 0);
    if (kalan <= 0 && ebDolan !== bas) {
      ebDolan = bas;
      bildir(`${dk} dakikalık süre doldu. Devam edebilirsin; aşan süre sonuca yazılır.`, true);
    }
  }
  setInterval(ebSayac, 1000);

  render();
})();
