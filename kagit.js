/* İşlem kâğıdı — soru üstüne ve altına kalem, parmak ya da fareyle çizim. Çizimler soru başına IndexedDB'de durur (ags_v1'e ve yedeğe girmez).
 * Çizgi = [x0, y0, x1, y1, …], sayfa birimiyle. Sayfa, ilk açıldığı genişlikte (g) dizilir ve ekrana ölçeklenir;
 * böylece tablet döndürülünce de çizim sorunun üstünde aynı yerde kalır. */
(function (root) {
  'use strict';

  const SILGI = 12, KALINLIK = 2.2;
  const AZAMI_PIKSEL = 16e6; // iOS Safari daha büyük tuvali boş bırakır

  // Çizginin herhangi bir parçası (x, y) noktasına r kadar yakın mı
  function yakin(c, x, y, r) {
    for (let i = 0; i < c.length; i += 2) {
      const ax = c[i], ay = c[i + 1], son = i + 2 >= c.length;
      const dx = son ? 0 : c[i + 2] - ax, dy = son ? 0 : c[i + 3] - ay, boy = dx * dx + dy * dy;
      const t = boy ? Math.max(0, Math.min(1, ((x - ax) * dx + (y - ay) * dy) / boy)) : 0;
      if (Math.hypot(x - ax - t * dx, y - ay - t * dy) <= r) return true;
    }
    return false;
  }

  // ---- kayıt ----
  let vt = null;
  function vtAc() {
    if (!vt) vt = new Promise((ok, no) => {
      const q = indexedDB.open('academish-kagit', 1);
      q.onupgradeneeded = () => q.result.createObjectStore('cizim');
      q.onsuccess = () => { q.result.onclose = () => { vt = null; }; ok(q.result); };
      q.onerror = () => no(q.error);
    });
    return vt;
  }
  async function islem(kip, f) {
    try {
      const t = (await vtAc()).transaction('cizim', kip), r = f(t.objectStore('cizim'));
      return await new Promise((ok, no) => { t.oncomplete = () => ok(r.result); t.onabort = () => no(t.error); });
    } catch (e) { vt = null; throw e; } // bağlantı kopmuş olabilir; sonraki kayıt yeniden açar
  }

  // ---- ekran ----
  const $ = id => document.getElementById(id);
  let d, kaydir, cerceve, sayfa, soru, tuval, ctx;
  let anahtar, genislik, yukseklik, cizgiler, gecmis, saklanir;
  let arac = 'kalem';
  let aktif = null; // süren hareket: { id, tur, cizgi, bas }
  let kalemVar = false; // kalem görüldüyse tek parmak (avuç içi) çizmez
  const parmaklar = new Map();

  function durum(metin) { $('kagit-durum').textContent = metin; }

  function guncelle() {
    d.querySelectorAll('[aria-pressed]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.kagit === arac)));
    d.querySelector('[data-kagit="geri"]').disabled = !gecmis.length;
    d.querySelector('[data-kagit="temizle"]').disabled = !cizgiler.length;
  }

  function cizgiCiz(c, bas) {
    ctx.beginPath();
    ctx.moveTo(c[bas], c[bas + 1]);
    ctx.lineTo(c[bas] + 0.01, c[bas + 1]); // tek dokunuş da nokta bıraksın
    for (let i = bas + 2; i < c.length; i += 2) ctx.lineTo(c[i], c[i + 1]);
    ctx.stroke();
  }
  function ciz() {
    ctx.clearRect(0, 0, genislik, yukseklik);
    cizgiler.forEach(c => cizgiCiz(c, 0));
  }

  const enAlt = () => cizgiler.reduce((m, c) => { for (let i = 1; i < c.length; i += 2) if (c[i] > m) m = c[i]; return m; }, 0);

  function olcule() {
    if (!d.open || !kaydir.clientWidth) return;
    const olcek = kaydir.clientWidth / genislik, ekran = kaydir.clientHeight / olcek;
    yukseklik = Math.ceil(Math.max(soru.offsetHeight + 1.5 * ekran, enAlt() + ekran));
    sayfa.style.cssText = `width:${genislik}px;height:${yukseklik}px;transform:scale(${olcek})`;
    cerceve.style.height = yukseklik * olcek + 'px';
    const oran = Math.min(olcek * devicePixelRatio, Math.sqrt(AZAMI_PIKSEL / (genislik * yukseklik)));
    tuval.width = Math.floor(genislik * oran);
    tuval.height = Math.floor(yukseklik * oran);
    ctx.setTransform(oran, 0, 0, oran, 0, 0);
    ctx.lineWidth = KALINLIK;
    ctx.lineCap = ctx.lineJoin = 'round';
    ctx.strokeStyle = getComputedStyle(tuval).color;
    ciz();
  }

  function kaydet() {
    guncelle();
    if (!saklanir) return;
    const veri = { g: genislik, c: cizgiler }, k = anahtar;
    if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});
    islem('readwrite', s => (veri.c.length ? s.put(veri, k) : s.delete(k)))
      .then(() => durum(''), () => durum('Son çizim kaydedilemedi'));
  }

  // ---- hareket ----
  function isle(e) {
    const r = tuval.getBoundingClientRect(), oran = genislik / r.width;
    const ara = e.getCoalescedEvents ? e.getCoalescedEvents() : [];
    const c = aktif.cizgi, once = c ? c.length : 0;
    (ara.length ? ara : [e]).forEach(n => {
      const x = Math.round((n.clientX - r.left) * oran * 10) / 10, y = Math.round((n.clientY - r.top) * oran * 10) / 10;
      if (c) { if (x !== c[c.length - 2] || y !== c[c.length - 1]) c.push(x, y); return; }
      const kalan = cizgiler.filter(k => !yakin(k, x, y, SILGI));
      if (kalan.length !== cizgiler.length) { cizgiler = kalan; ciz(); }
    });
    if (c && c.length > once) cizgiCiz(c, Math.max(0, once - 2));
  }
  function bitir() {
    if (!aktif) return;
    aktif = null;
    if (cizgiler === gecmis[gecmis.length - 1]) { gecmis.pop(); return; } // silgi hiçbir şeye değmedi
    kaydet();
    if (enAlt() > yukseklik - 150) olcule(); // kâğıdın sonuna gelindi: uzat
  }
  function vazgec() {
    if (!aktif) return;
    aktif = null;
    cizgiler = gecmis.pop();
    ciz();
  }

  function bas(e) {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    if (e.pointerType === 'touch') {
      if (aktif && aktif.tur === 'pen') return; // yazarken kâğıda yaslanan el
      parmaklar.set(e.pointerId, e.clientY);
      if (parmaklar.size > 1) { // iki parmak kaydırır; ilk parmağın yeni bıraktığı iz çizim sayılmaz
        if (aktif && Date.now() - aktif.bas < 250) vazgec(); else bitir();
        return;
      }
      if (kalemVar) return;
    } else if (e.pointerType === 'pen') {
      kalemVar = true;
      parmaklar.clear();
      if (aktif && aktif.tur === 'touch') vazgec();
    }
    if (aktif) return;
    try { tuval.setPointerCapture(e.pointerId); } catch (_) { /* işaretçi çoktan kalktıysa */ }
    aktif = { id: e.pointerId, tur: e.pointerType, cizgi: arac === 'kalem' ? [] : null, bas: Date.now() };
    gecmis.push(cizgiler);
    if (aktif.cizgi) cizgiler = cizgiler.concat([aktif.cizgi]);
    isle(e);
  }
  function oynat(e) {
    if (parmaklar.has(e.pointerId)) {
      if (parmaklar.size > 1) kaydir.scrollTop -= (e.clientY - parmaklar.get(e.pointerId)) / parmaklar.size;
      parmaklar.set(e.pointerId, e.clientY);
    }
    if (aktif && aktif.id === e.pointerId) isle(e);
  }
  function kaldir(e) {
    parmaklar.delete(e.pointerId);
    if (!aktif || aktif.id !== e.pointerId) return;
    if (e.type === 'pointercancel' && aktif.tur === 'touch') vazgec(); // sistem dokunuşu avuç içi ya da hareket saydı
    else bitir();
  }

  const dugmeler = {
    kalem: () => { arac = 'kalem'; guncelle(); },
    silgi: () => { arac = 'silgi'; guncelle(); },
    geri: () => { if (gecmis.length) { cizgiler = gecmis.pop(); ciz(); kaydet(); } },
    temizle: () => { gecmis.push(cizgiler); cizgiler = []; ciz(); kaydet(); },
    kapat: () => d.close()
  };

  function kur() {
    d = $('kagit'); kaydir = $('kagit-kaydir'); cerceve = kaydir.firstElementChild; sayfa = cerceve.firstElementChild;
    soru = $('kagit-soru'); tuval = sayfa.querySelector('canvas'); ctx = tuval.getContext('2d');
    d.addEventListener('click', e => {
      const b = e.target.closest('[data-kagit]');
      if (b) { bitir(); dugmeler[b.dataset.kagit](); }
    });
    d.addEventListener('close', () => { bitir(); parmaklar.clear(); soru.innerHTML = ''; tuval.width = tuval.height = 0; });
    tuval.addEventListener('pointerdown', bas);
    tuval.addEventListener('pointermove', oynat);
    tuval.addEventListener('pointerup', kaldir);
    tuval.addEventListener('pointercancel', kaldir);
    tuval.addEventListener('touchstart', e => e.preventDefault(), { passive: false }); // iPad: büyüteç ve Karalama araya girmesin
    new ResizeObserver(olcule).observe(kaydir);
  }

  /* html: kâğıdın başında duracak soru (çağıran kaçışlamış olmalı) */
  async function ac(o) {
    if (!d) kur();
    let kayit = null, okundu = true;
    try { kayit = await islem('readonly', s => s.get(o.anahtar)); } catch (e) { okundu = false; }
    if (d.open) return;
    anahtar = o.anahtar; saklanir = okundu; kalemVar = false; gecmis = [];
    cizgiler = kayit ? kayit.c : [];
    $('kagit-baslik').textContent = o.baslik;
    durum(okundu ? '' : 'Kayıt açılamadı; bu çizim saklanmayacak'); // eski çizimin üstüne yazılmasın
    soru.innerHTML = o.html;
    d.showModal();
    genislik = kayit ? kayit.g : kaydir.clientWidth;
    kaydir.scrollTop = 0;
    guncelle(); olcule();
    soru.querySelectorAll('img').forEach(i => { if (!i.complete) i.onload = olcule; });
  }

  const api = { yakin, ac };
  root.AGS_KAGIT = api;
  if (typeof module !== 'undefined') module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
