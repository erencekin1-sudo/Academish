'use strict';
const assert = require('assert');
const fs = require('fs');
const os = require('os');
const path = require('path');
const { validateEb } = require('./validate-eb.js');
const { buildEb } = require('./build-eb.js');

function miniSoru(id, rol, konuId, altKavram, yanilgiId) {
  return {
    id,
    rol,
    konuId,
    altKavram,
    soru: 'Örnek soru metni ' + id + '?',
    kaynak: { kod: 'KITAP', test: 'KT1', soruNo: 1, basiliSayfa: 229, pdfSayfa: 226 },
    dogrulama: { durum: 'kaynakCozumlu' },
    secenekler: [
      { metin: 'Doğru şık' },
      { metin: 'Yanlış 1', yanilgi: yanilgiId },
      { metin: 'Yanlış 2', yanilgi: yanilgiId },
      { metin: 'Yanlış 3', yanilgi: yanilgiId }
    ],
    dogru: 0,
    cozum: ['Çözüm adımı.']
  };
}

function gecerliPaket() {
  const sorular = [
    miniSoru('q-a1', 'alistirma', undefined, 'k1', 'y1'),
    miniSoru('q-a2', 'alistirma', undefined, 'k2', 'y2'),
    miniSoru('q-t1', 'konuTesti', undefined, 'k1', 'y1'),
    miniSoru('q-t2', 'konuTesti', undefined, 'k1', 'y2'),
    miniSoru('q-t3', 'konuTesti', undefined, 'k2', 'y1'),
    miniSoru('q-t4', 'konuTesti', undefined, 'k2', 'y2')
  ].map((q) => { delete q.konuId; return q; });

  const uniteSorular = [];
  for (let i = 1; i <= 8; i++) {
    const q = miniSoru('u-' + i, undefined, 'et-1', i % 2 === 0 ? 'k2' : 'k1', i % 2 === 0 ? 'y2' : 'y1');
    delete q.rol;
    uniteSorular.push(q);
  }

  return {
    dersler: [{ id: 'egitimin-temelleri', ad: 'Eğitimin Temelleri', sira: 1 }],
    konular: [{
      id: 'et-1',
      dersId: 'egitimin-temelleri',
      sira: 1,
      ad: 'Temel Kavramlar',
      onkosullar: [],
      ozet: 'Özet metni.',
      kaynaklar: [{ kod: 'KITAP', basiliSayfa: '219-228', pdfSayfa: '216-225' }],
      kavramlar: [
        { id: 'k1', ad: 'Örgün', tanim: 'Kademeli ve diplomalı eğitim.', karisir: ['k2'] },
        { id: 'k2', ad: 'Yaygın', tanim: 'Örgün dışındaki planlı eğitim.', karisir: ['k1'] }
      ],
      anlatim: [
        {
          baslik: 'Adım 1',
          metin: 'İlk adım metni.',
          tablo: { basliklar: ['Tür', 'Özellik'], satirlar: [['Örgün', 'Kademeli'], ['Yaygın', 'Esnek']] }
        },
        { baslik: 'Adım 2', metin: 'İkinci adım metni.' }
      ],
      calisilmisOrnekler: [
        { soru: 'Soru 1?', adimlar: ['Bak'], cevap: 'A' },
        { soru: 'Soru 2?', adimlar: ['Bak'], cevap: 'B' }
      ],
      ipuclari: ['İpucu 1', 'İpucu 2'],
      yanilgilar: [
        { id: 'y1', ad: 'Örgün-yaygın karışıklığı', neden: 'Neden 1', hatirlatma: 'Hatırlatma 1', ilgiliAdim: 0, karisanKavramlar: ['k1', 'k2'] },
        { id: 'y2', ad: 'Formal-informal karışıklığı', neden: 'Neden 2', hatirlatma: 'Hatırlatma 2', ilgiliAdim: 1 }
      ],
      sorular
    }],
    uniteTestleri: [{ id: 'ut-1', dersId: 'egitimin-temelleri', ad: 'Ünite Testi 1', sorular: uniteSorular }],
    denemeler: []
  };
}

assert.deepStrictEqual(validateEb(gecerliPaket()), []);

function bozuk(ad, fn) {
  const p = gecerliPaket();
  fn(p);
  const h = validateEb(p);
  assert(h.length > 0, ad + ': hata bekleniyordu');
}

bozuk('kırık önkoşul', (p) => { p.konular[0].onkosullar = ['olmayan']; });
bozuk('döngüsel önkoşul', (p) => {
  const k2 = JSON.parse(JSON.stringify(p.konular[0]));
  k2.id = 'et-2';
  k2.sorular.forEach((s, i) => { s.id = 'k2-q-' + i; });
  p.konular[0].onkosullar = ['et-2'];
  k2.onkosullar = ['et-1'];
  p.konular.push(k2);
});
bozuk('yanılgısız yanlış şık', (p) => { delete p.konular[0].sorular[0].secenekler[1].yanilgi; });
bozuk('doğru şıkta yanılgı', (p) => { p.konular[0].sorular[0].secenekler[0].yanilgi = 'y1'; });
bozuk('kaynaksız soru', (p) => { delete p.konular[0].sorular[0].kaynak; });
bozuk('doğrulamasız soru', (p) => { delete p.konular[0].sorular[0].dogrulama; });
bozuk('ilgiliAdim sınır dışı', (p) => { p.konular[0].yanilgilar[0].ilgiliAdim = 5; });
bozuk('tablo sütun uyuşmazlığı', (p) => { p.konular[0].anlatim[0].tablo.satirlar[0].push('fazla'); });
bozuk('tekrarlı soru id', (p) => { p.uniteTestleri[0].sorular[0].id = 'q-a1'; });
bozuk('dengesiz $', (p) => { p.konular[0].ozet = 'Formül $x+y yarım'; });
bozuk('geçersiz LaTeX', (p) => { p.konular[0].anlatim[0].metin = 'Hata $\\frac{1$'; });
bozuk('dogrulanmadi nedensiz', (p) => {
  p.konular[0].sorular.push({
    id: 'q-unv',
    rol: 'konuTesti',
    altKavram: 'k1',
    soru: 'Çelişkili?',
    kaynak: { kod: 'SB', basiliSayfa: 10, pdfSayfa: 8 },
    dogrulanmadi: true
  });
});

// Bozuk kök girdilerde fırlatmamalı
for (const x of [null, undefined, [], 'a', 42, {}]) {
  const h = validateEb(x);
  assert(Array.isArray(h) && h.length > 0);
}

// konuAnlatimiylaDogrulandi sorusu kaynakSorusu: false taşımalı
{
  const pkt = gecerliPaket();
  pkt.konular[0].sorular[0].dogrulama = { durum: 'konuAnlatimiylaDogrulandi' };
  assert(validateEb(pkt).some((m) => m.includes('kaynakSorusu')));
  pkt.konular[0].sorular[0].dogrulama.kaynakSorusu = false;
  delete pkt.konular[0].sorular[0].kaynak.soruNo;
  assert(!validateEb(pkt).some((m) => m.includes('kaynakSorusu')));
}

// "I ve II" / "hepsi" türü şık siralamaSabit gerektirir
{
  const pkt = gecerliPaket();
  pkt.konular[0].sorular[0].secenekler[1].metin = 'I ve II';
  assert(validateEb(pkt).some((m) => m.includes('siralamaSabit')));
  pkt.konular[0].sorular[0].siralamaSabit = true;
  assert(!validateEb(pkt).some((m) => m.includes('siralamaSabit')));
}

// kaynakSorusu:false + soruNo çelişkisi
{
  const pkt = gecerliPaket();
  pkt.konular[0].sorular[0].dogrulama.kaynakSorusu = false;
  assert(validateEb(pkt).some((m) => m.includes('soruNo')));
  delete pkt.konular[0].sorular[0].kaynak.soruNo;
  assert(!validateEb(pkt).some((m) => m.includes('soruNo')));
}

// buildEb dogrulanmadi: true soruları filtreler
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'ags-eb-build-test-'));
try {
  fs.mkdirSync(path.join(tmp, 'konular'));
  fs.mkdirSync(path.join(tmp, 'unite-testleri'));
  fs.mkdirSync(path.join(tmp, 'denemeler'));
  const pkt = gecerliPaket();
  pkt.konular[0].sorular.push({
    id: 'q-unv-1',
    rol: 'konuTesti',
    altKavram: 'k1',
    soru: 'Çelişkili soru?',
    kaynak: { kod: 'SB', basiliSayfa: 12, pdfSayfa: 10 },
    dogrulanmadi: true,
    dogrulanmamaNedeni: 'Cevap anahtarı konu anlatımıyla çelişiyor.'
  });
  fs.writeFileSync(path.join(tmp, 'dersler.json'), JSON.stringify(pkt.dersler));
  fs.writeFileSync(path.join(tmp, 'konular', 'et-1.json'), JSON.stringify(pkt.konular[0]));
  fs.writeFileSync(path.join(tmp, 'unite-testleri', 'ut-1.json'), JSON.stringify(pkt.uniteTestleri[0]));

  const res = buildEb(tmp);
  assert.strictEqual(res.errors.length, 0);
  assert.strictEqual(res.stats.dogrulanmayanSoru, 1);
  assert.strictEqual(res.stats.dogrulananSoru, 14);
  assert(!res.data.konular[0].sorular.some((s) => s.id === 'q-unv-1'));
} finally {
  fs.rmSync(tmp, { recursive: true, force: true });
}

// deneme mevzuatSayisi doğrulaması
{
  const pkt = gecerliPaket();
  pkt.denemeler.push({
    id: 'dn-1',
    ad: 'Deneme 1',
    sureDk: 40,
    mevzuatSayisi: 8,
    kaynak: { kod: 'DENEME', pdfSayfaAraligi: [15, 34] },
    sorular: []
  });
  assert.deepStrictEqual(validateEb(pkt), []);
  pkt.denemeler[0].mevzuatSayisi = -1;
  assert(validateEb(pkt).some((m) => m.includes('mevzuatSayisi')));
}

console.log('validate-eb.test.js geçti');
