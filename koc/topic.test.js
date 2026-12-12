'use strict';
const assert = require('assert');
const T = require('./topic.js');
const M = require('./engine/mastery.js');

const json = (k) => { assert.doesNotThrow(() => JSON.stringify(k)); return JSON.parse(JSON.stringify(k)); };

const onkosulKonu = {
  id: 'dogal-sayilar',
  ad: 'Doğal sayılar',
  onkosullar: [],
  ozet: 'Doğal sayılar sıfırdan başlar.',
  anlatim: [{ baslik: 'Tanım', metin: '$0, 1, 2, \\dots$' }],
  calisilmisOrnekler: [{ soru: '$2+3$', adimlar: ['$2+3=5$'], cevap: '$5$' }],
  ipuclari: ['İleri say', 'Basamaklara bak'],
  yanilgilar: [],
  sorular: [{
    soru: '$1+1$ kaçtır?',
    secenekler: [{ metin: '$2$' }, { metin: '$3$' }, { metin: '$0$' }],
    dogru: 0,
    cozum: ['$1+1=2$']
  }],
  soruTipleri: []
};

const anaKonu = {
  id: 'tam-sayilar',
  ad: 'Tam sayılar',
  onkosullar: ['dogal-sayilar'],
  ozet: 'İşaretlere dikkat ederek topla.',
  anlatim: [
    { baslik: 'Adım 1', metin: 'Aynı işaretliler toplanır.' },
    { baslik: 'Adım 2', metin: 'Zıt işaretliler çıkarılır.' }
  ],
  calisilmisOrnekler: [
    { soru: '$-2-3$', adimlar: ['$2+3=5$, ortak işaret $-$'], cevap: '$-5$' },
    { soru: '$-5+2$', adimlar: ['$5-2=3$, büyüğün işareti $-$'], cevap: '$-3$' }
  ],
  ipuclari: ['İşaretlere bak', 'Mutlak değeri büyük olana bak'],
  yanilgilar: [
    { id: 'isaret', ad: 'İşaret hatası', neden: 'İşaret unutuldu', hatirlatma: 'Ortak işareti unutma.' },
    { id: 'yanlis-toplama', ad: 'Toplama hatası', neden: 'Sayılar karıştı', hatirlatma: 'Adım adım topla.' }
  ],
  sorular: [
    {
      soru: '$-2-3$ kaçtır?',
      secenekler: [
        { metin: '$-5$' },
        { metin: '$5$', yanilgi: 'isaret' },
        { metin: '$-1$', yanilgi: 'yanlis-toplama' }
      ],
      dogru: 0,
      cozum: ['İkisi de eksi: $2+3=5$', 'Sonuç $-5$']
    },
    {
      soru: '$4-7$ kaçtır?',
      secenekler: [
        { metin: '$3$', yanilgi: 'isaret' },
        { metin: '$-3$' },
        { metin: '$-11$', yanilgi: 'yanlis-toplama' }
      ],
      dogru: 1,
      cozum: ['$7-4=3$', 'Sonuç $-3$']
    }
  ],
  soruTipleri: [{ sablon: 'tam-sayi-toplama', zorluk: [1, 3] }]
};

const konular = [onkosulKonu, anaKonu];
const BOS = { ustalik: {}, aktif: null, sayac: 0, konu: null };

// --- ön koşul kontrolü & konuAc / konuBasla ---
assert.strictEqual(T.onkosulEksik(BOS, anaKonu, konular).length, 1);
assert.strictEqual(T.onkosulEksik(BOS, onkosulKonu, konular).length, 0);
const ortaKoc = { ustalik: { 'k:dogal-sayilar': { son: Array.from({ length: 6 }, () => ({ ok: true, yanilgiId: null })) } } };
assert.strictEqual(T.onkosulEksik(ortaKoc, anaKonu, konular).length, 0);

let k = T.act(Object.freeze(BOS), 'konuAc', { id: 'tam-sayilar' }, konular);
assert.strictEqual(k.konu.evre, 'giris');
assert.strictEqual(k.konu.id, 'tam-sayilar');
json(k);

// Ön koşul eksikken bile konuBasla her zaman anlatıma açar
k = T.act(k, 'konuBasla', {}, konular);
assert.strictEqual(k.konu.evre, 'anlatim');
assert.strictEqual(k.konu.adim, 0);

// Anlatım sınırları: 0'ın altına düşmez, son adımın üstüne çıkmaz
assert.strictEqual(T.act(k, 'anlatimGit', { yon: -1 }, konular).konu.adim, 0);
k = T.act(k, 'anlatimGit', { yon: 1 }, konular);
assert.strictEqual(k.konu.adim, 1);
assert.strictEqual(T.act(k, 'anlatimGit', { yon: 1 }, konular).konu.adim, 1);

// Örnek ve özet; anlatımGit eski mesajı temizler
k = T.act(k, 'ornekGoster', {}, konular);
assert.strictEqual(k.konu.mesaj.tur, 'ornek');
assert.ok(k.konu.mesaj.metin.includes('$-2-3$'));
k = T.act(k, 'ozetGoster', {}, konular);
assert.strictEqual(k.konu.mesaj.tur, 'ozet');
k = T.act(k, 'anlatimGit', { yon: -1 }, konular);
assert.strictEqual(k.konu.mesaj, null);

// --- Alıştırma: dönüşümlü (sayac çift -> MC) ---
k = T.act(k, 'alistirma', {}, konular);
assert.strictEqual(k.konu.evre, 'soru');
assert.ok(k.konu.soru !== null && k.konu.soru.no === 0);
assert.strictEqual(k.sayac, 1);

// Doğru şık -> cozuldu ve k: ustalığı artar
const dogruIdx = k.konu.soru.siralama.indexOf(0);
const kd = T.act(k, 'sec', { index: dogruIdx }, konular);
assert.strictEqual(kd.konu.soru.cozuldu, true);
assert.strictEqual(kd.ustalik['k:tam-sayilar'].son.length, 1);
assert.strictEqual(kd.ustalik['k:tam-sayilar'].son[0].ok, true);
json(kd);

// Yanlış şık merdiveni: ipucu1 -> ipucu2 -> adim (yardimli=true -> sonra doğru şık ustalığı değiştirmez)
const yanlisIdx1 = k.konu.soru.siralama.indexOf(1);
const yanlisIdx2 = k.konu.soru.siralama.indexOf(2);
let y = T.act(Object.freeze(k), 'sec', { index: yanlisIdx1 }, konular);
assert.strictEqual(k.konu.soru.yanlis, 0, 'girdi mutasyona uğramaz');
assert.strictEqual(y.konu.mesaj.tur, 'ipucu1');
assert.deepStrictEqual(y.konu.soru.elenen, [yanlisIdx1]);

// Elenen şık yeniden seçilemez
const tekrar = T.act(y, 'sec', { index: yanlisIdx1 }, konular);
assert.deepStrictEqual(tekrar, y);

y = T.act(y, 'sec', { index: yanlisIdx2 }, konular);
assert.strictEqual(y.konu.mesaj.tur, 'ipucu2');

// 3. yanlış -> adim (yardimli)
// 3 şıklı test sorusuna 4 şıklı ikinci bir soru ile 3. yanlışı deneyelim
const dortSikliKonu = Object.assign({}, anaKonu, {
  id: 'dort-sikli',
  sorular: [{
    soru: 'Soru',
    secenekler: [
      { metin: 'Doğru' },
      { metin: 'Y1', yanilgi: 'isaret' },
      { metin: 'Y2' },
      { metin: 'Y3' }
    ],
    dogru: 0,
    cozum: ['Adım 1']
  }],
  soruTipleri: []
});
let d = T.act(BOS, 'konuAc', { id: 'dort-sikli' }, [dortSikliKonu]);
d = T.act(d, 'alistirma', {}, [dortSikliKonu]);
const wi1 = d.konu.soru.siralama.indexOf(1);
const wi2 = d.konu.soru.siralama.indexOf(2);
const wi3 = d.konu.soru.siralama.indexOf(3);
const di = d.konu.soru.siralama.indexOf(0);
d = T.act(d, 'sec', { index: wi1 }, [dortSikliKonu]);
assert.strictEqual(d.konu.mesaj.tur, 'ipucu1');
d = T.act(d, 'sec', { index: wi2 }, [dortSikliKonu]);
assert.strictEqual(d.konu.mesaj.tur, 'ipucu2');
d = T.act(d, 'sec', { index: wi3 }, [dortSikliKonu]);
assert.strictEqual(d.konu.mesaj.tur, 'adim');
assert.strictEqual(d.konu.soru.yardimli, true);
const ustOncesi = json(d.ustalik);
d = T.act(d, 'sec', { index: di }, [dortSikliKonu]);
assert.strictEqual(d.konu.soru.cozuldu, true);
assert.deepStrictEqual(d.ustalik, ustOncesi, 'yardimli çözümden sonra ustalık değişmez');

// Aynı yanılgı 2 kez -> yanilgiHatirlatma
let yh = T.act(k, 'sec', { index: yanlisIdx1 }, konular); // 1. isaret
yh = T.act(yh, 'sonraki', {}, konular); // sayac=1 -> sablon
yh = T.act(yh, 'sonraki', {}, konular); // sayac=2 -> MC (sorular[1])
const q2YanlisIsaret = yh.konu.soru.siralama.indexOf(0); // sorular[1]'de dogru=1, isaret=0
yh = T.act(yh, 'sec', { index: q2YanlisIsaret }, konular); // 2. isaret
assert.strictEqual(yh.konu.mesaj.tur, 'yanilgiHatirlatma');
assert.ok(yh.konu.mesaj.metin.includes('Ortak işareti unutma.'));

// Anlamadım merdiveni: 1 -> adim, 2 -> ozet, 3 + önkoşul -> onkosulaDon
let an = T.act(k, 'konuAnlamadim', {}, konular);
assert.strictEqual(an.konu.mesaj.tur, 'adim');
assert.strictEqual(an.konu.soru.yardimli, true);
an = T.act(an, 'konuAnlamadim', {}, konular);
assert.strictEqual(an.konu.mesaj.tur, 'ozet');
an = T.act(an, 'konuAnlamadim', {}, konular);
assert.strictEqual(an.konu.id, 'dogal-sayilar');
assert.strictEqual(an.konu.evre, 'giris');

// Yalnızca sorular[] ve yalnızca soruTipleri[] olan konular
const sadeceMC = [Object.assign({}, onkosulKonu)];
let sm = T.act(BOS, 'konuAc', { id: 'dogal-sayilar' }, sadeceMC);
for (let step = 0; step < 5; step++) {
  sm = T.act(sm, 'alistirma', {}, sadeceMC);
  assert.ok(sm.konu.soru !== null, 'yalnızca MC konusunda hep MC gelir');
}

const sadeceTip = [Object.assign({}, onkosulKonu, { sorular: [], soruTipleri: [{ sablon: 'tam-sayi-toplama', zorluk: [1, 2] }] })];
let stp = T.act(BOS, 'konuAc', { id: 'dogal-sayilar' }, sadeceTip);
for (let step = 0; step < 5; step++) {
  stp = T.act(stp, 'alistirma', {}, sadeceTip);
  assert.strictEqual(stp.konu.soru, null, 'yalnızca soruTipleri konusunda MC soru açılmaz');
  assert.strictEqual(stp.konu._istenenSablon, 'tam-sayi-toplama');
}

// Karışık sıralama: aynı no aynı sıralamayı verir; 200 tohumda doğru şık her konumda görünür
const konumlar = new Set();
for (let seed = 0; seed < 200; seed++) {
  const s1 = T.act({ ustalik: {}, aktif: null, sayac: seed, konu: null }, 'konuAc', { id: 'dogal-sayilar' }, sadeceMC);
  const s2 = T.act(s1, 'alistirma', {}, sadeceMC);
  const s2Tekrar = T.act(s1, 'alistirma', {}, sadeceMC);
  assert.deepStrictEqual(s2.konu.soru.siralama, s2Tekrar.konu.soru.siralama);
  konumlar.add(s2.konu.soru.siralama.indexOf(0));
}
assert.strictEqual(konumlar.size, 3, 'doğru şık 3 konumun hepsinde görülmeli');

// Bozuk normalizeKonu girdileri fırlatmaz
for (const kotu of [null, undefined, [], 5, 'x', { id: 'yok', evre: 'anlatim' }, { id: 'tam-sayilar', evre: 'uydurma' }]) {
  assert.strictEqual(T.normalizeKonu(kotu, konular), null);
}
const bozukSoru = T.normalizeKonu({
  id: 'tam-sayilar',
  evre: 'soru',
  adim: -5,
  ornek: 99,
  soru: { no: 0, siralama: [0, 0, 99], elenen: [0, 1, 2, 9], yanlis: -2 }
}, konular);
assert.strictEqual(bozukSoru.adim, 0);
assert.strictEqual(bozukSoru.ornek, 1);
assert.strictEqual(bozukSoru.soru.siralama.length, 3);
const dogruKon = bozukSoru.soru.siralama.indexOf(0);
assert.ok(!bozukSoru.soru.elenen.includes(dogruKon), 'doğru şık asla elenmiş normalize edilmez');
assert.ok(bozukSoru.soru.elenen.length <= 2);

// konuKapat sıfırlar
assert.strictEqual(T.act(k, 'konuKapat', {}, konular).konu, null);

console.log('topic.test.js geçti');
