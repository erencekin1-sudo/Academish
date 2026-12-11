'use strict';
const assert = require('assert');
require('./templates/tam-sayi-toplama.js');
const V = require('./topic-view.js');

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const SC = '<script>alert(1)</script>';
const usta = { son: Array.from({ length: 10 }, () => ({ ok: true, yanilgiId: null })) };
const zayif = { son: Array.from({ length: 10 }, () => ({ ok: false, yanilgiId: null })) };

function konu(id, ek) {
  return Object.assign({
    id, ad: 'Konu ' + id, onkosullar: [], ozet: 'Özet ' + id,
    anlatim: [
      { baslik: 'Bir', metin: 'Birinci adım $\\frac{1}{2}$.', ornek: '$1+2=3$' },
      { baslik: 'İki', metin: 'İkinci adım.' },
      { baslik: 'Üç', metin: 'Üçüncü adım.' }
    ],
    calisilmisOrnekler: [], ipuclari: ['i1', 'i2'], yanilgilar: [],
    sorular: [{
      soru: 'Soru $\\frac{1}{2}$?',
      secenekler: [{ metin: 'doğru' }, { metin: 'yanlış ' + SC }, { metin: 'yanlış2' }, { metin: 'yanlış3' }],
      dogru: 0, cozum: ['Çözüm satırı 1', 'Çözüm $\\frac{1}{2}$ 2']
    }]
  }, ek);
}
const A = konu('a');
const P = konu('p', { onkosullar: ['a'], ad: 'Ön koşullu ' + SC });
const Q = konu('q', { onkosullar: ['a', 'p'] });
const KONULAR = [A, P, Q];
const KOC = (konuDurum, ek) => Object.assign({ ustalik: {}, aktif: null, sayac: 0, konu: konuDurum }, ek || {});
const durum = (id, evre, ek) => Object.assign({ id, evre, adim: 0, ornek: 0, anlamadim: 0, mesaj: null, soru: null, son: null }, ek || {});
const dugme = (h, eylem) => (h.match(new RegExp('data-koc="' + eylem + '"', 'g')) || []).length;
const hazir = (h) => assert.ok(!/<script/i.test(h), 'ham <script yok');

// --- boş / konusuz ---
assert.strictEqual(V.view(KOC(null), [], esc, ''), '');
assert.strictEqual(V.view(KOC(null), undefined, esc, ''), '');
assert.strictEqual(V.view(null, KONULAR, esc, '').includes('konuAc'), true, 'bozuk koc listeye düşer');

// --- liste ---
{
  const k = KOC(null, { ustalik: { 'k:a': usta, 'k:p': zayif } });
  const h = V.view(k, KONULAR, esc);
  for (const id of ['a', 'p', 'q']) assert.ok(h.includes('data-koc="konuAc" data-konu="' + id + '"'), id);
  assert.strictEqual(dugme(h, 'konuAc'), 3);
  assert.ok(h.includes('Konu a') && h.includes('Konu q'));
  assert.ok(h.includes('usta') && h.includes('zayıf') && h.includes('yeni'), 'ustalık etiketleri');
  // a: ön koşulsuz -> not yok. p: a usta -> not yok. q: p zayıf -> "Önce: Ön koşullu"
  assert.strictEqual((h.match(/Önce:/g) || []).length, 1);
  assert.ok(h.includes('Önce: Ön koşullu &lt;script&gt;'));
  hazir(h);
  const h2 = V.view(KOC(null), KONULAR, esc);
  assert.strictEqual((h2.match(/Önce:/g) || []).length, 2, 'ustalık yokken p ve q eksik');
  assert.ok(h2.includes('Önce: Konu a, Ön koşullu') || h2.includes('Önce: Konu a'));
}
// bozuk / artık olmayan konu id'si listeye düşer
assert.ok(V.view(KOC(durum('yok', 'anlatim')), KONULAR, esc).includes('data-koc="konuAc"'));

// --- giris ---
{
  const h = V.view(KOC(durum('p', 'giris', { mesaj: { tur: 'onkosulaDon', metin: 'Satır bir\nSatır iki' } })), KONULAR, esc);
  assert.ok(h.includes('Özet p'));
  assert.ok(h.includes('data-koc="konuAc" data-konu="a"') && h.includes('Önce şuna bak: Konu a'));
  assert.ok(h.includes('data-koc="konuBasla" data-konu="p"') && h.includes('Yine de başla'));
  assert.ok(h.includes('data-koc="konuKapat"') && h.includes('Konulara dön'));
  assert.ok(h.includes('<p>Satır bir</p>') && h.includes('<p>Satır iki</p>'));
  const h2 = V.view(KOC(durum('a', 'giris')), KONULAR, esc);
  assert.ok(h2.includes('data-koc="konuBasla" data-konu="a"') && h2.includes('>Başla<') && !h2.includes('Yine de'));
  assert.strictEqual(dugme(h2, 'konuAc'), 0);
  const h3 = V.view(KOC(durum('q', 'giris')), KONULAR, esc);
  assert.strictEqual(dugme(h3, 'konuAc'), 2);
  assert.ok(h3.includes('Yine de başla'));
}

// --- anlatim ---
{
  const ilk = V.view(KOC(durum('a', 'anlatim')), KONULAR, esc);
  assert.ok(ilk.includes('Adım 1/3') && ilk.includes('Bir') && ilk.includes('Birinci adım'));
  assert.ok(ilk.includes('1+2=3'), 'örnek gösterilir');
  assert.ok(!ilk.includes('data-yon="-1"'), 'ilk adımda Önceki yok');
  assert.ok(ilk.includes('data-koc="anlatimGit" data-yon="1"'));
  for (const e of ['ornekGoster', 'ozetGoster', 'konuAnlamadim', 'alistirma', 'konuKapat']) assert.strictEqual(dugme(ilk, e), 1, e);
  const orta = V.view(KOC(durum('a', 'anlatim', { adim: 1 })), KONULAR, esc);
  assert.ok(orta.includes('data-yon="-1"') && orta.includes('data-yon="1"') && orta.includes('Adım 2/3'));
  assert.ok(!orta.includes('1+2=3'));
  const son = V.view(KOC(durum('a', 'anlatim', { adim: 2, mesaj: { tur: 'ozet', metin: 'Mesaj ' + SC } })), KONULAR, esc);
  assert.ok(son.includes('data-yon="-1"') && !son.includes('data-yon="1"'), 'son adımda Sonraki yok');
  assert.strictEqual(dugme(son, 'alistirma'), 1);
  assert.ok(son.includes('Alıştırmaya geç') && son.includes('class="koc-mesaj"'));
  hazir(son);
  // tek adımlı konu
  const tek = V.view(KOC(durum('t', 'anlatim')), [konu('t', { anlatim: [{ baslik: 'Tek', metin: 'm' }] })], esc);
  assert.ok(tek.includes('Adım 1/1') && !tek.includes('anlatimGit'));
}

// --- soru: çoktan seçmeli ---
{
  const soru = { index: 0, no: 1, siralama: [2, 0, 3, 1], elenen: [], yanlis: 0, anlamadim: 0, cozuldu: false, yardimli: false };
  const h = V.view(KOC(durum('a', 'soru', { soru })), KONULAR, esc);
  assert.strictEqual(dugme(h, 'sec'), 4);
  assert.ok(h.includes('data-index="0"') && h.includes('data-index="3"'));
  // siralama sırası: yanlis2, doğru, yanlış3, yanlış<script>
  const sira = ['yanlış2', 'doğru', 'yanlış3', 'yanlış &lt;script'].map((s) => h.indexOf(s));
  assert.ok(sira.every((x) => x > -1) && sira.slice().sort((a, b) => a - b).join() === sira.join(), 'şık sırası: ' + sira);
  for (const l of ['A', 'B', 'C', 'D']) assert.ok(h.includes('>' + l + '<') || h.includes(l + ')'), l);
  assert.ok(!h.includes('disabled'));
  assert.ok(h.includes('Soru ') && h.includes('\\frac{1}{2}'), 'KaTeX yokken kaçışlı ham metin');
  assert.ok(h.includes('data-koc="konuAnlamadim"') && h.includes('Başka soru') && h.includes('data-koc="sonraki"') && h.includes('Bitir'));
  assert.ok(!h.includes('koc-cozum'));
  hazir(h);
  const el = V.view(KOC(durum('a', 'soru', { soru: Object.assign({}, soru, { elenen: [1, 3], yanlis: 2 }) })), KONULAR, esc);
  assert.strictEqual((el.match(/disabled/g) || []).length, 2);
  assert.ok(/data-index="1"[^>]*disabled|disabled[^>]*data-index="1"/.test(el));
  assert.ok(!/data-index="0"[^>]*disabled/.test(el));
  const cz = V.view(KOC(durum('a', 'soru', { soru: Object.assign({}, soru, { cozuldu: true }) })), KONULAR, esc);
  assert.strictEqual((cz.match(/disabled/g) || []).length, 4, 'çözülünce hiçbir şık tıklanamaz');
  assert.ok(cz.includes('koc-cozum') && cz.includes('Çözüm satırı 1') && cz.includes('<p>'));
  assert.ok(cz.includes('Sonraki soru') && cz.includes('data-koc="konuKapat"') && !cz.includes('data-koc="konuAnlamadim"'));
  const yd = V.view(KOC(durum('a', 'soru', { soru: Object.assign({}, soru, { yardimli: true }) })), KONULAR, esc);
  assert.ok(yd.includes('koc-cozum') && yd.includes('Sonraki soru') && !yd.includes('Başka soru'));
  assert.strictEqual((yd.match(/disabled/g) || []).length, 0, 'yardımlıyken doğru şık seçilebilir');
  // doğru şık işareti: yalnız çözülünce ve yalnız doğru şıkta (siralama [2,0,3,1] -> doğru (0) konum 1'de)
  const dogruSay = (x) => (x.match(/class="dogru"/g) || []).length;
  assert.strictEqual(dogruSay(h), 0, 'çözülmeden doğru işareti yok');
  assert.strictEqual(dogruSay(el), 0, 'eleme doğru işareti vermez');
  assert.strictEqual(dogruSay(yd), 0, 'yardımlı ama çözülmemiş: işaret yok');
  assert.ok(!h.includes('✓') && !yd.includes('Doğru cevap:'));
  assert.strictEqual(dogruSay(cz), 1);
  assert.ok(/<button class="dogru" data-koc="sec" data-index="1" disabled>[^]*?doğru<\/button>/.test(cz), 'işaret doğru konumda');
  assert.ok(cz.includes('✓') && cz.includes('Doğru cevap:'), 'renk dışında işaret ve ekran okuyucu metni');
  // eleme + çözüm birlikte: elenen şık disabled kalır, doğru olmayan şıklarda işaret yok
  const ec = V.view(KOC(durum('a', 'soru', { soru: Object.assign({}, soru, { elenen: [3], yanlis: 1, cozuldu: true }) })), KONULAR, esc);
  assert.ok(/data-index="3" disabled/.test(ec) && dogruSay(ec) === 1 && !/class="dogru" data-koc="sec" data-index="3"/.test(ec));
  // kaçış korunur: doğru şık metni <script> içerse de kaçışlı
  const KS = konu('s', { sorular: [Object.assign({}, A.sorular[0], { dogru: 1 })] });
  const ks = V.view(KOC(durum('s', 'soru', { soru: Object.assign({}, soru, { cozuldu: true }) })), [KS], esc);
  assert.ok(/<button class="dogru" data-koc="sec" data-index="3" disabled>[^]*?yanlış &lt;script&gt;/.test(ks), 'doğru şık kaçışlı');
  hazir(ks); hazir(cz);
  // bozuk soru indeksi çökertmez
  assert.doesNotThrow(() => V.view(KOC(durum('a', 'soru', { soru: Object.assign({}, soru, { index: 9 }) })), KONULAR, esc));
}

// --- soru: şablonlu ---
{
  const h = V.view(KOC(durum('a', 'soru', { mesaj: { tur: 'ozet', metin: 'Koç notu' } })), KONULAR, esc, '<section class="koc"><b>KART</b></section>');
  assert.ok(h.includes('<section class="koc"><b>KART</b></section>') && h.includes('Koç notu'));
  assert.ok(!h.includes('data-koc="sec"'));
  const bos = V.view(KOC(durum('a', 'soru')), KONULAR, esc, '');
  assert.ok(bos.includes('Soru hazırlanıyor') && bos.includes('data-koc="sonraki"'));
}

// --- XSS: ad, özet, mesaj ---
{
  const kotu = konu('x', { ad: SC, ozet: SC + ' $' + SC + '$' });
  for (const evre of ['giris', 'anlatim', 'soru']) {
    const h = V.view(KOC(durum('x', evre, { mesaj: { tur: 'ozet', metin: SC } })), [kotu], esc);
    hazir(h);
  }
  hazir(V.view(KOC(null), [kotu], esc));
}

// --- özel karakterli id: her data-konu özniteliğinde kaçışlı ---
{
  const ID = 'a"b\'c';
  const X = konu(ID);
  const Y = konu('y', { onkosullar: [ID] });
  const dd = (h) => (h.match(/data-konu="[^"]*"/g) || []);
  const liste = V.view(KOC(null), [X, Y], esc);
  assert.ok(dd(liste).length === 2 && dd(liste).every((x) => x.includes('a&quot;b&#39;c') || x.includes('y')), liste);
  assert.ok(!liste.includes('data-konu="a"b'));
  const g = V.view(KOC(durum('y', 'giris')), [X, Y], esc);
  assert.strictEqual(dd(g).length, 2);
  assert.ok(dd(g).filter((x) => x.includes('a&quot;b&#39;c')).length === 1, 'önkoşul düğmesi kaçışlı');
  assert.ok(!g.includes('data-konu="a"b') && !g.includes("b'c\""));
  const g2 = V.view(KOC(durum(ID, 'giris')), [X, Y], esc);
  assert.ok(dd(g2).every((x) => x === 'data-konu="a&quot;b&#39;c"'), 'konuBasla kaçışlı');
}

// --- çözüm kutusu mesajda zaten varsa tekrarlanmaz ---
{
  const soru = { index: 0, no: 1, siralama: [0, 1, 2, 3], elenen: [], yanlis: 0, anlamadim: 0, cozuldu: true, yardimli: false };
  const mesajli = V.view(KOC(durum('a', 'soru', { soru, mesaj: { tur: 'yeniSoru', metin: 'Doğru!\nÇözüm satırı 1\nÇözüm $\\frac{1}{2}$ 2' } })), KONULAR, esc);
  assert.ok(!mesajli.includes('koc-cozum') && mesajli.includes('Çözüm satırı 1') && mesajli.includes('Sonraki soru'));
  const mesajsiz = V.view(KOC(durum('a', 'soru', { soru, mesaj: { tur: 'yeniSoru', metin: 'Çözümü gördün.' } })), KONULAR, esc);
  assert.ok(mesajsiz.includes('koc-cozum'));
}

console.log('topic-view.test.js tamam');
