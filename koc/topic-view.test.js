'use strict';
const assert = require('assert');
const TV = require('./topic-view.js');
const T = require('./topic.js');

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

const konular = [
  {
    id: 'on-konu',
    ad: 'Ön Konu <sayı>',
    onkosullar: [],
    ozet: 'Özet.',
    anlatim: [{ baslik: 'Başlık', metin: '$\\frac{1}{2}$' }],
    calisilmisOrnekler: [],
    ipuclari: ['İ1', 'İ2'],
    yanilgilar: [],
    sorular: [{ soru: '$1+1$', secenekler: [{ metin: '2' }, { metin: '3' }, { metin: '4' }], dogru: 0, cozum: ['2'] }],
    soruTipleri: []
  },
  {
    id: 'xss"konu',
    ad: 'Ana Konu',
    onkosullar: ['on-konu'],
    ozet: 'Ana özet',
    anlatim: [
      { baslik: 'Birinci', metin: 'Adım 1 $\\frac{1}{2}$', ornek: '$1+2=3$' },
      { baslik: 'İkinci', metin: 'Adım 2' }
    ],
    calisilmisOrnekler: [],
    ipuclari: ['İ1', 'İ2'],
    yanilgilar: [],
    sorular: [{
      soru: 'Hangi şık?',
      secenekler: [
        { metin: 'Doğru' },
        { metin: '<script>alert(1)</script>' },
        { metin: '$\\frac{1}{2}$' }
      ],
      dogru: 0,
      cozum: ['Çözüm adımı']
    }],
    soruTipleri: []
  }
];

// Liste görünümü: konular + ustalık etiketi + eksik ön koşulda "önce:" + data-konu kaçışlı
const listeHtml = TV.view({ ustalik: {}, konu: null }, konular, esc);
assert.ok(listeHtml.includes('Ön Konu &lt;sayı&gt;'));
assert.ok(listeHtml.includes('Ana Konu'));
assert.ok(listeHtml.includes('yeni'));
assert.ok(listeHtml.includes('önce: Ön Konu &lt;sayı&gt;'));
assert.ok(listeHtml.includes('data-konu="xss&quot;konu"'));
assert.ok(!listeHtml.includes('<sayı>'));

// Giriş evresi: ön koşul eksikken "önce" notu ve her durumda "Yine de başla"
const giris = T.act({ ustalik: {}, aktif: null, sayac: 0 }, 'konuAc', { id: 'xss"konu' }, konular);
const girisHtml = TV.view(giris, konular, esc);
assert.ok(girisHtml.includes('önce') || girisHtml.includes('Önce'));
assert.ok(girisHtml.includes('Yine de başla'));

// Kimlikte hem " hem ' olan konu: giriş ekranındaki her data-konu özniteliği kaçırılmalı
{
  const kotu = konular.concat([{ id: 'a"b\'c', ad: 'Kötü', onkosullar: ['on-konu'], ozet: 'x', anlatim: [{ baslik: 'B', metin: 'm' }], calisilmisOrnekler: [], ipuclari: ['1', '2'], yanilgilar: [], sorular: [], soruTipleri: [] }]);
  const liste = TV.view({ ustalik: {}, konu: null }, kotu, esc);
  assert.ok(liste.includes('data-konu="a&quot;b&#39;c"'), 'liste: kimlik kaçırılmalı');
  const g = TV.view(T.act({ ustalik: {}, aktif: null, sayac: 0 }, 'konuAc', { id: 'a"b\'c' }, kotu), kotu, esc);
  assert.ok(g.includes('data-koc="konuBasla" data-konu="a&quot;b&#39;c"'), 'giriş: konuBasla kimliği kaçırılmalı');
  assert.ok(!g.includes('data-konu="a"b'), 'ham tırnak öznitelikten kaçmamalı');
}

const girisTam = T.act({ ustalik: {}, aktif: null, sayac: 0 }, 'konuAc', { id: 'on-konu' }, konular);
assert.ok(TV.view(girisTam, konular, esc).includes('Yine de başla'));

// Anlatım evresi: ilk adımda "Önceki" yok, "Sonraki" var; son adımda "Sonraki" yok, "Önceki" var
let anl = T.act(giris, 'konuBasla', {}, konular);
const anl0Html = TV.view(anl, konular, esc);
assert.ok(!anl0Html.includes('data-yon="-1"'));
assert.ok(anl0Html.includes('data-yon="1"'));
assert.ok(anl0Html.includes('\\frac{1}{2}'));

anl = T.act(anl, 'anlatimGit', { yon: 1 }, konular);
const anl1Html = TV.view(anl, konular, esc);
assert.ok(anl1Html.includes('data-yon="-1"'));
assert.ok(!anl1Html.includes('data-yon="1"'));

// Çoktan seçmeli soru: şık sayısı 3, elenen şık disabled, XSS kaçışlı, $...$ Node'da bozulmaz
let soruK = T.act(anl, 'alistirma', {}, konular);
const yanlisPos = soruK.konu.soru.siralama.indexOf(1);
soruK = T.act(soruK, 'sec', { index: yanlisPos }, konular);
const soruHtml = TV.view(soruK, konular, esc);
assert.strictEqual((soruHtml.match(/data-koc="sec"/g) || []).length, 3);
assert.ok(!soruHtml.includes('<script>alert(1)</script>'));
assert.ok(soruHtml.includes('&lt;script&gt;alert(1)&lt;/script&gt;'));
assert.ok(soruHtml.includes('\\frac{1}{2}'));
assert.ok(new RegExp(`data-index="${yanlisPos}"[^>]*disabled`).test(soruHtml), 'elenen şık disabled olmalı');

// Doğru şık çözüldüğünde çözüm kutusu tek kez görünür (adim mesajı varsa tekrarlanmaz)
const dogruPos = soruK.konu.soru.siralama.indexOf(0);
const cozHtml = TV.view(T.act(soruK, 'sec', { index: dogruPos }, konular), konular, esc);
assert.ok(cozHtml.includes('class="koc-cozum"'));
assert.ok(cozHtml.includes('dogru'));

const anlamadimAdim = T.act(soruK, 'konuAnlamadim', {}, konular);
const tekrarCoz = T.act(anlamadimAdim, 'sec', { index: dogruPos }, konular);
assert.strictEqual((TV.view(tekrarCoz, konular, esc).match(/class="koc-cozum"/g) || []).length, 1);

console.log('topic-view.test.js geçti');
