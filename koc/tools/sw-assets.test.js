'use strict';
/* Ön-önbellek listesi: tek eksik dosya service worker kurulumunu tümden düşürür, listede olmayan dosya çevrimdışı açılmaz. */
const assert = require('assert');
const fs = require('fs');
const path = require('path');
const kok = path.join(__dirname, '..', '..');
const oku = (f) => fs.readFileSync(path.join(kok, f), 'utf8');

const assets = new Set(oku('sw.js').match(/ASSETS = \[([\s\S]*?)\]/)[1].match(/'\/[^']*'/g).map((x) => x.slice(2, -1)));
assets.forEach((a) => assert(!a || fs.existsSync(path.join(kok, a)), 'dosya yok: ' + a));

const html = oku('index.html');
assert(!/(?:src|href)="https?:/.test(html), 'index.html dış kaynağa bağlanmamalı');
const gerekli = [...html.matchAll(/(?:src|href)="([^"]+)"/g)].map((m) => m[1])
  .concat([...oku('styles.css').matchAll(/url\("(fonts\/[^"]+)"\)/g)].map((m) => m[1]))
  .concat(JSON.parse(oku('manifest.json')).icons.map((i) => i.src), 'koc/koc-eb-data.js', oku('koc/koc-eb-data.js').match(/quiz\/sb-ek\/[\w-]+\.png/g) || []);
gerekli.forEach((g) => assert(assets.has(g), 'sw.js ASSETS içinde yok: ' + g));
const gorsel = (f) => oku(f).match(/GORSEL = '([^']+)'/)[1];
assert.strictEqual(gorsel('app.js'), gorsel('sw.js'), 'görsel önbelleği adı iki dosyada aynı olmalı');
global.window = {};
require(path.join(kok, 'quiz-mat.js'));
global.window.AGS_QUIZZES.bankalar.forEach((b) => b.testler.forEach((t) => t.sorular.forEach((s) => [s.parca, s.img, s.cozum].filter(Boolean)
  .forEach((u) => assert(fs.existsSync(path.join(kok, u)), 'indirilecek görsel yok: ' + u)))));
console.log('sw-assets.test.js geçti');
