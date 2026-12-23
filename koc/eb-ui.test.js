'use strict';
const assert = require('assert');
const EB = require('./eb-ui.js');

const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

function ornekData() {
  const soruYap = (id, rol, konuId, sabit) => ({
    id, rol, konuId, altKavram: 'k1', siralamaSabit: !!sabit,
    soru: 'Soru ' + id + ' <script>alert(1)</script>',
    kaynak: { kod: 'KITAP', test: 'KT1', soruNo: 1, basiliSayfa: 229, pdfSayfa: 226 },
    dogrulama: { durum: 'kaynakCozumlu' },
    secenekler: [
      { metin: 'Doğru şık' },
      { metin: 'Yanlış 1', yanilgi: 'y1' },
      { metin: 'Yanlış 2', yanilgi: 'y2' },
      { metin: 'Yanlış 3', yanilgi: 'y1' }
    ],
    dogru: 0,
    cozum: ['Doğru çünkü...']
  });
  return {
    dersler: [{ id: 'd1', ad: 'Eğitimin Temelleri', sira: 1 }],
    konular: [{
      id: 'k-1', dersId: 'd1', sira: 1, ad: 'Temel Kavramlar', onkosullar: [],
      ozet: 'Özet metni.',
      kaynaklar: [{ kod: 'KITAP', basiliSayfa: '219-225', pdfSayfa: '216-222' }],
      kavramlar: [
        { id: 'k1', ad: 'Örgün', tanim: 'Kademeli ve diplomalı.', karisir: ['k2'] },
        { id: 'k2', ad: 'Yaygın', tanim: 'Esnek ve gönüllü.', karisir: ['k1'] }
      ],
      anlatim: [
        { baslik: 'Türler', metin: 'Metin **kalın** ve `kod` ve <script>x</script>.', tablo: { basliklar: ['A', 'B'], satirlar: [['1', '2']] } },
        { baslik: 'Programlar', metin: 'Metin 2.' }
      ],
      calisilmisOrnekler: [
        { soru: 'Ö1?', adimlar: ['A1'], cevap: 'C1' },
        { soru: 'Ö2?', adimlar: ['A2'], cevap: 'C2' }
      ],
      ipuclari: ['İpucu 1', 'İpucu 2'],
      yanilgilar: [
        { id: 'y1', ad: 'Örgün-Yaygın', neden: 'N1', hatirlatma: 'Örgün kademelidir.', ilgiliAdim: 0 },
        { id: 'y2', ad: 'Formal-İnformal', neden: 'N2', hatirlatma: 'Formal planlıdır.', ilgiliAdim: 1 }
      ],
      sorular: [
        soruYap('a1', 'alistirma', undefined, true),
        soruYap('a2', 'alistirma', undefined, false),
        soruYap('t1', 'konuTesti', undefined, false),
        soruYap('t2', 'konuTesti', undefined, false),
        soruYap('t3', 'konuTesti', undefined, false),
        soruYap('t4', 'konuTesti', undefined, false)
      ]
    }],
    uniteTestleri: [{
      id: 'u-1', dersId: 'd1', ad: 'Ünite Testi 1',
      sorular: Array.from({ length: 8 }, (_, i) => soruYap('ut-' + i, undefined, 'k-1', false))
    }],
    denemeler: []
  };
}

const D = ornekData();

// 1) normalize sağlamlığı
for (const bad of [null, undefined, [], 'x', 5, { aktifKonu: { id: 'yok' }, aktifTest: { tur: 'x' }, ustalik: { bad: {} } }]) {
  const n = EB.normalize(bad, D);
  assert.strictEqual(n.aktifKonu, null);
  assert.strictEqual(n.aktifTest, null);
  assert.doesNotThrow(() => JSON.stringify(n));
}

// 1b) Soru verisi tembel yüklenir: veri gelmeden yapılan normalize yarım test ve konuyu silmez, veri gelince doğrular
{
  let yarim = EB.act(EB.normalize(null, D), 'testBasla', { tur: 'konuTesti', hedef: 'k-1', nowMs: 1 }, D).state;
  yarim = EB.act(yarim, 'testSec', { opt: 0 }, D).state;
  assert.strictEqual(Object.keys(yarim.aktifTest.cevaplar).length, 1);
  const konulu = EB.act(EB.normalize(null, D), 'konuBasla', { id: 'k-1' }, D).state;
  for (const once of [yarim, konulu]) {
    const acilis = EB.normalize(JSON.parse(JSON.stringify(once)));
    assert.deepStrictEqual(EB.normalize(acilis, D), once, 'yenileme yarım işi korur');
  }
  const gecersiz = EB.normalize({ aktifKonu: { id: 'yok' }, aktifTest: { tur: 'x' } });
  assert.strictEqual(EB.normalize(gecersiz, D).aktifTest, null);
  assert.strictEqual(EB.normalize(gecersiz, D).aktifKonu, null);
  assert.strictEqual(EB.normalize({ aktifTest: 'x', aktifKonu: [] }).aktifTest, null);
}

// 2) Anlatım gezintisi, tablo ve karıştırılan kavramlar
let st = EB.normalize(null, D);
st = EB.act(st, 'konuBasla', { id: 'k-1' }, D).state;
assert.strictEqual(st.aktifKonu.evre, 'anlatim');
let html = EB.view(st, esc, D);
assert(html.includes('<table>') && html.includes('<th>A</th>'));
assert(html.includes('<strong>kalın</strong>') && html.includes('<code>kod</code>') && !html.includes('<script>'));
st = EB.act(st, 'kavramToggle', {}, D).state;
html = EB.view(st, esc, D);
assert(html.includes('Karıştırılan Kavramlar') && html.includes('Örgün'));
st = EB.act(st, 'anlatimGit', { yon: 1 }, D).state;
assert.strictEqual(st.aktifKonu.adim, 1);
st = EB.act(st, 'anlatimGit', { yon: 1 }, D).state;
assert.strictEqual(st.aktifKonu.adim, 1); // üst sınır

// 3) Alıştırma: siralamaSabit, XSS kaçışı, yanılgı + adimaDon + zayifKavram SRS olayı
st = EB.act(st, 'alistirma', {}, D).state;
assert.deepStrictEqual(st.aktifKonu.soru.siralama, [0, 1, 2, 3]); // sayac=0 -> a1 (siralamaSabit:true)
html = EB.view(st, esc, D);
assert(!html.includes('<script>'));
assert(html.includes('&lt;script&gt;'));

// Yanlış şık index 1 -> yanilgi y1 (ilgiliAdim: 0)
let res = EB.act(st, 'sec', { index: 1 }, D);
st = res.state;
assert.strictEqual(st.aktifKonu.mesaj.yanilgiAd, 'Örgün-Yaygın');
assert.strictEqual(st.aktifKonu.mesaj.hedefAdim, 0);
assert.strictEqual(res.srsEvents.length, 0);

// 2. kez aynı yanılgı (index 3 -> yanilgi y1) -> zayifKavram SRS olayı
res = EB.act(st, 'sec', { index: 3 }, D);
st = res.state;
assert.strictEqual(st.aktifKonu.mesaj.tur, 'yanilgiHatirlatma');
assert(res.srsEvents.some((e) => e.tur === 'zayifKavram'));

// adimaDon -> ilgili anlatım adımına döner
st = EB.act(st, 'adimaDon', { konu: 'k-1', adim: 0 }, D).state;
assert.strictEqual(st.aktifKonu.evre, 'anlatim');
assert.strictEqual(st.aktifKonu.adim, 0);

// 4) Konu Testi: >= %75 konuTamam, yanlışta zayifKavram
res = EB.act(st, 'testBasla', { tur: 'konuTesti', hedef: 'k-1', nowMs: 1000 }, D);
st = res.state;
st = EB.act(st, 'testSec', { opt: 0 }, D).state; // doğru
st = EB.act(st, 'testAdim', { yon: 1 }, D).state;
st = EB.act(st, 'testSec', { opt: 0 }, D).state; // doğru
st = EB.act(st, 'testAdim', { yon: 1 }, D).state;
st = EB.act(st, 'testSec', { opt: 0 }, D).state; // doğru
st = EB.act(st, 'testAdim', { yon: 1 }, D).state;
st = EB.act(st, 'testSec', { opt: 1 }, D).state; // yanlış (y1)
res = EB.act(st, 'testBitir', { nowMs: 61000, tarih: '2026-12-19' }, D);
st = res.state;
assert.strictEqual(st.konuTestSonuc['k-1'].dogru, 3);
assert.strictEqual(st.konuTestSonuc['k-1'].yanlis, 1);
assert.strictEqual(st.konuTestSonuc['k-1'].yuzde, 75);
assert.strictEqual(st.konuTestSonuc['k-1'].tamam, true);
assert(res.srsEvents.some((e) => e.tur === 'konuTamam'));
assert(res.srsEvents.some((e) => e.tur === 'zayifKavram'));
// yanlış soru deftere de düşer (tek olay, doğru cevap metniyle)
const ys = res.srsEvents.filter((e) => e.tur === 'yanlisSoru');
assert.strictEqual(ys.length, 1);
assert(/^Doğru cevap: /.test(ys[0].bilgi) && ys[0].key.startsWith('eb|'));
html = EB.view(st, esc, D);
assert(html.includes('2.75 Net') && html.includes('İlgili Anlatıma Dön'));

// 5) Ünite Testi net hesabı
res = EB.act(st, 'testBasla', { tur: 'unite', hedef: 'u-1', nowMs: 1000 }, D);
st = res.state;
for (let i = 0; i < 6; i++) {
  st = EB.act(st, 'testGit', { idx: i }, D).state;
  st = EB.act(st, 'testSec', { opt: i < 5 ? 0 : 2 }, D).state; // 5D 1Y 2B
}
res = EB.act(st, 'testBitir', { nowMs: 5000, tarih: '2026-12-19' }, D);
st = res.state;
assert.strictEqual(st.uniteTestSonuc['u-1'].net, 4.75);
assert.strictEqual(st.uniteTestSonuc['u-1'].bos, 2);

// 6) Şık karıştırma: sıra soru kimliğinden gelir, gösterilen harf karnede aynı kalır
{
  const btnler = (h) => [...h.matchAll(/data-opt="(\d)"><span class="mc-letter">(.)<\/span><span class="mc-text">(.*?)<\/span>/g)].map((m) => ({ opt: +m[1], harf: m[2], metin: m[3] }));
  let t = EB.act(EB.normalize(null, D), 'testBasla', { tur: 'konuTesti', hedef: 'k-1', nowMs: 1 }, D).state;
  const h1 = btnler(EB.view(t, esc, D)), h2 = btnler(EB.view(t, esc, D));
  assert.deepStrictEqual(h1, h2);
  assert.strictEqual(h1.length, 4);
  assert.deepStrictEqual(h1.map((b) => b.harf), ['A', 'B', 'C', 'D']);
  const yanlis = h1.find((b) => b.metin === 'Yanlış 1');
  t = EB.act(t, 'testSec', { opt: yanlis.opt }, D).state;
  t = EB.act(t, 'testBitir', { nowMs: 2, tarih: '2026-12-19' }, D).state;
  const karne = EB.view(t, esc, D);
  const hd = h1.find((b) => b.metin === 'Doğru şık');
  assert(karne.includes('Senin cevabın: <b>' + yanlis.harf + ')</b> Yanlış 1'));
  assert(karne.includes('Doğru cevap: <b>' + hd.harf + ')</b> Doğru şık'));
}

assert.doesNotThrow(() => JSON.stringify(st));
console.log('eb-ui.test.js geçti');

// 6b) Türetme soru kaynak/soru no iddia etmez
{
  const Dx = JSON.parse(JSON.stringify(D));
  const q = Dx.konular[0].sorular.find((x) => x.rol === 'konuTesti');
  q.dogrulama = { durum: 'kaynakCozumlu', kaynakSorusu: false };
  q.kaynak = { kod: 'KITAP', test: 'KT9', soruNo: 77, basiliSayfa: 229, pdfSayfa: 226 };
  const t = EB.act(EB.normalize(null, Dx), 'testBasla', { tur: 'konuTesti', hedef: 'k-1', nowMs: 1 }, Dx).state;
  const h = EB.view(t, esc, Dx);
  assert(h.includes('kaynak sorusu değil') && !h.includes('KT9') && !h.includes('S77'));
}

// 7) Tüm gerçek soru havuzunda karıştırma tutarlılığı + dağılım raporu
{
  global.window = {};
  require('./koc-eb-data.js');
  const V = global.window.AGS_KOC_EB_DATA;
  const dagilim = { konuTesti: {}, unite: {} };
  let sayi = 0;
  const kontrol = (q, tur) => {
    const sira = EB.siralamaUret(q);
    const n = q.secenekler.length;
    assert.deepStrictEqual([...sira].sort((a, b) => a - b), Array.from({ length: n }, (_, i) => i), q.id + ' geçerli permütasyon değil');
    assert.deepStrictEqual(sira, EB.siralamaUret(q), q.id + ' kararsız');
    if (q.siralamaSabit) assert.deepStrictEqual(sira, Array.from({ length: n }, (_, i) => i), q.id + ' sabit soru karıştı');
    const poz = sira.indexOf(q.dogru);
    assert(poz >= 0);
    assert.strictEqual(q.secenekler[sira[poz]].metin, q.secenekler[q.dogru].metin, q.id + ' doğru şık metni değişti');
    if (tur) dagilim[tur]['ABCDE'[poz]] = (dagilim[tur]['ABCDE'[poz]] || 0) + 1;
    sayi++;
  };
  V.konular.forEach((k) => k.sorular.forEach((q) => kontrol(q, q.rol === 'konuTesti' ? 'konuTesti' : null)));
  V.uniteTestleri.forEach((u) => u.sorular.forEach((q) => kontrol(q, 'unite')));
  assert(sayi >= 372, 'beklenen soru sayısı');
  if (process.env.EB_DAGILIM) // Mevzuat dersleri 'mevzuat' olarak işaretlenir; sıradaki konu biteni atlar ve öncelikli dersten başlar
{
  const d = ornekData();
  d.dersler[0].id = d.konular[0].dersId = 'tc-anayasasi';
  const testte = EB.act({}, 'testBasla', { tur: 'konuTesti', hedef: 'k-1', nowMs: 1 }, d).state;
  testte.aktifTest.cevaplar = { 0: 0, 1: 0, 2: 0, 3: 1 };
  const olay = EB.act(testte, 'testBitir', { nowMs: 2, tarih: '2026-12-23' }, d).srsEvents;
  assert.strictEqual(olay.find((e) => e.tur === 'konuTamam').dersId, 'mevzuat');
  assert.strictEqual(olay.find((e) => e.tur === 'yanlisSoru').ders, 'Mevzuat');

  const v = {
    dersler: [{ id: 'a', sira: 1 }, { id: 'b', sira: 2 }, { id: 'tc-anayasasi', sira: 3 }],
    konular: [{ id: 'b1', dersId: 'b', sira: 1 }, { id: 'a2', dersId: 'a', sira: 2 }, { id: 'a1', dersId: 'a', sira: 1 }, { id: 'any', dersId: 'tc-anayasasi', sira: 1 }]
  };
  const sirada = (t, ders, on) => { const k = EB.siradakiKonu(t, ders, v, on); return k && k.id; };
  assert.strictEqual(sirada({}, 'egitim-bilimleri'), 'a1');
  assert.strictEqual(sirada({ 'eb-a1': {} }, 'egitim-bilimleri'), 'a2');
  assert.strictEqual(sirada({}, 'egitim-bilimleri', ['b']), 'b1');
  assert.strictEqual(sirada({}, 'mevzuat'), 'any');
  assert.strictEqual(sirada({ 'eb-any': {} }, 'mevzuat'), null);
}

// Ek havuz: etiketli gösterilir, yanlışı görseliyle ve anahtar uyarısıyla deftere gider, konu/kart üretmez
{
  const d = ornekData();
  assert(!EB.view({}, esc, d).includes('data-sekme="ek"'), 'havuz yoksa sekme de yok');
  d.ekHavuz = [{ id: 'ek-t-1', ad: 'Ek 1', sorular: [{
    id: 'sb-x', soru: 'Kök', img: 'quiz/sb-ek/x.png', siralamaSabit: true, dogru: 1,
    kaynak: { kod: 'SB', test: 'EOT T1', soruNo: 1, basiliSayfa: 90, pdfSayfa: 88 },
    secenekler: ['a', 'b', 'c', 'd', 'e'].map((metin) => ({ metin }))
  }] }];
  let t = EB.act({}, 'sekme', { sekme: 'ek' }, d).state;
  assert(EB.view(t, esc, d).includes('data-hedef="ek-t-1"'));
  t = EB.act(t, 'testBasla', { tur: 'ek', hedef: 'ek-t-1', nowMs: 1 }, d).state;
  const ekran = EB.view(t, esc, d);
  assert(ekran.includes('kitabıyla doğrulanmadı') && ekran.includes('src="quiz/sb-ek/x.png"'));
  t = EB.act(t, 'testSec', { opt: 0 }, d).state;
  const son = EB.act(t, 'testBitir', { nowMs: 2, tarih: '2026-12-23' }, d);
  assert.deepStrictEqual(son.srsEvents, [{ tur: 'yanlisSoru', key: 'eb|sb-x', ders: 'Eğitim Bilimleri', soru: '[Ek 1] Kök', img: 'quiz/sb-ek/x.png', bilgi: 'Doğru cevap: b (yayınevi anahtarı)' }]);
  assert.strictEqual(son.state.uniteTestSonuc['ek-t-1'].yanlis, 1);
  assert(EB.view(son.state, esc, d).includes('Karne'));
}

console.log('doğru şık harf dağılımı', JSON.stringify(dagilim), 'soru', sayi);
}

// 8) Deneme: 24 ET + 8 Mevzuat yer tutucu, #eb-timer, yedek ders etiketi, geçen süre ve yanilgiNotu SRS kartı
{
  const Ddn = JSON.parse(JSON.stringify(D));
  Ddn.denemeler = [{
    id: 'yargi-deneme-1',
    ad: 'Yargı MEB-AGS Deneme 1',
    sureDk: 40,
    mevzuatSayisi: 8,
    kaynak: { kod: 'DENEME', pdfSayfaAraligi: [15, 34] },
    sorular: Array.from({ length: 24 }, (_, i) => ({
      id: 'dn-t-' + i,
      dersId: i < 20 ? 'd1' : 'turk-milli-egitim-sistemi',
      soru: 'Deneme sorusu ' + (i + 1) + '?',
      kaynak: { kod: 'DENEME', test: 'Deneme 1', soruNo: 49 + i, basiliSayfa: 10, pdfSayfa: 15 },
      dogrulama: { durum: 'kaynakCozumlu' },
      secenekler: [
        { metin: 'Doğru şık' },
        { metin: 'Yanlış A', yanilgiNotu: 'Yanılgı açıklaması ' + i },
        { metin: 'Yanlış B', yanilgiNotu: 'Yanılgı B' },
        { metin: 'Yanlış C', yanilgiNotu: 'Yanılgı C' },
        { metin: 'Yanlış D', yanilgiNotu: 'Yanılgı D' }
      ],
      dogru: 0,
      cozum: ['Çözüm açıklaması.']
    }))
  }];
  let t = EB.act(EB.normalize(null, Ddn), 'sekme', { sekme: 'deneme' }, Ddn).state;
  const listeHtml = EB.view(t, esc, Ddn);
  assert(listeHtml.includes('24 Eğitimin Temelleri sorusu + 8 Mevzuat yer tutucu · 40 dk'));
  t = EB.act(t, 'testBasla', { tur: 'deneme', hedef: 'yargi-deneme-1', nowMs: 1000 }, Ddn).state;
  const aktifHtml = EB.view(t, esc, Ddn);
  assert(aktifHtml.includes('id="eb-timer"') && aktifHtml.includes('data-sure-dk="40"') && aktifHtml.includes('73–80. sorular (8 Mevzuat sorusu)'));
  t = EB.act(t, 'testSec', { opt: 0 }, Ddn).state;
  t = EB.act(t, 'testGit', { idx: 20 }, Ddn).state;
  t = EB.act(t, 'testSec', { opt: 1 }, Ddn).state; // yanilgiNotu-only yanlış
  const bitis = EB.act(t, 'testBitir', { nowMs: 126000, tarih: '2026-12-19' }, Ddn);
  assert.strictEqual(bitis.state.denemeSonuc['yargi-deneme-1'].sureSn, 125);
  assert.strictEqual(bitis.state.denemeSonuc['yargi-deneme-1'].asimSn, 0);
  const gec = EB.act(t, 'testBitir', { nowMs: 1000 + 41 * 60000, tarih: '2026-12-19' }, Ddn).state;
  assert.strictEqual(gec.denemeSonuc['yargi-deneme-1'].asimSn, 60);
  assert(EB.view(gec, esc, Ddn).includes('1 dk 0 sn aşıldı'));
  assert(bitis.srsEvents.some((ev) => ev.tur === 'zayifKavram' && ev.card.id === 'eb-dn|dn-t-20'));
  const karneHtml = EB.view(bitis.state, esc, Ddn);
  assert(karneHtml.includes('2 dk 5 sn') && karneHtml.includes('Türk Millî Eğitim Sistemi') && karneHtml.includes('8 Mevzuat sorusu'));
}
