# Matematik Koçu İskeleti Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Matematik Koçu'nun çalışan iskeletini kurmak: tam sayılı kesir aritmetiği, tohumlu soru üretici, cevap denetimi, ustalık izleme, kural tabanlı koç, içerik doğrulayıcı/derleyici ve uygulamaya bağlı bir koç ekranı. İlk gerçek konu kitaptan gelince yalnızca içerik JSON'u eklenecek.

**Architecture:** `koc/engine/` altında saf fonksiyonlardan oluşan, Node ile test edilen motor; `koc/templates/` altında hesaplamalı soru şablonları; `koc/content/` altında kitaptan gelen konu JSON'ları; `koc/tools/` doğrulayıcı ve derleyici; `koc/ui.js` mevcut `app.js` görünüm sistemine bağlanan ekran. Hepsi `srs.js` kalıbında (IIFE, `root.AGS_KOC_*` + `module.exports`) yazılır.

**Tech Stack:** Sade JavaScript (derleme adımı yok, bağımlılık yok), `BigInt`, Node 22 (testler, araçlar), KaTeX (repoya konan dosyalar), Playwright (yalnızca doğrulama için, repoya eklenmez).

**Spec:** `docs/superpowers/specs/2026-12-11-matematik-kocu-design.md`

## Global Constraints

- Dil modeli, ML, sunucu, hesap, ağ çağrısı yok. Koç tamamen tarayıcıda çalışır ve çevrimdışı açılır.
- Derleme adımı ve `package.json` yok; testler `node koc/test-all.js` ile çalışır. Hiçbir npm bağımlılığı repoya eklenmez (KaTeX yalnızca dosya olarak vendor edilir).
- Dosya kalıbı: `srs.js` gibi `(function (root) { 'use strict'; ... root.AGS_KOC_<AD> = api; if (typeof module !== 'undefined') module.exports = api; })(typeof window !== 'undefined' ? window : globalThis);`
- Kesir aritmetiği `BigInt` ile; hiçbir yerde `Number` ile yuvarlama kaynaklı sonuç üretilmez. `localStorage`'a yazılan durumda `BigInt` bulunmaz (`JSON.stringify` çöker).
- Durum anahtarı `ags_v1` aynı kalır; koç verisi `st.koc` alanındadır ve bozuk/eksikse boş başlar.
- Arayüz metni Türkçe. Kod tanımlayıcıları Türkçe/İngilizce karışık olabilir, mevcut kod stiline uyulur.
- Service worker önbelleği `academish-v8` → `academish-v9` yapılır ve yeni dosyalar `ASSETS`'e eklenir (yalnızca Task 9'da; önceki görevler `sw.js`'e dokunmaz, çünkü olmayan dosya `ASSETS`'te olursa SW kurulumu kırılır).
- Her yeni şablon için Node testi geçmeden yayına girmez (yanlış cevap anahtarı anti-hedeftir).

## Review Focus

- Cevap girişi: `"1/2"`, `"0,5"` (Türkçe ondalık virgülü), `" 0.5 "`, `"−1/2"` (Unicode eksi) eşdeğer kabul edilir; `"1/0"`, `""`, `"abc"` çökmeden geçersiz sayılır ve deneme olarak sayılmaz.
- Aynı tohum her zaman aynı soruyu üretir; art arda aynı soru çıkmaz (`dislaAnahtar`).
- Bozuk ya da eski sürümden kalma `st.koc` (`null`, dizi, eksik alan) uygulamayı çökertmez.
- Büyük sayılar (ör. 10^12 paydalı kesirler) `BigInt` ile doğru hesaplanır ve durum JSON'a yazılırken `BigInt` sızmaz.
- Çevrimdışı açılışta koç ekranı ve KaTeX fontları service worker önbelleğinden gelir.

---

### Task 1: Kesir aritmetiği (`rational.js`) ve test koşucusu

**Files:**
- Create: `koc/engine/rational.js`
- Create: `koc/engine/rational.test.js`
- Create: `koc/test-all.js`

**Interfaces:**
- Produces (`AGS_KOC_RATIONAL`): `make(n, d = 1n) -> Rational` (`{n: bigint, d: bigint}`, sadeleştirilmiş, `d > 0n`; `d === 0n` ise `Error` fırlatır); `add(a,b)`, `sub(a,b)`, `mul(a,b)`, `div(a,b)` -> `Rational` (sıfıra bölme `Error`); `eq(a,b) -> boolean`; `cmp(a,b) -> -1|0|1`; `toString(r) -> string` (`'3/4'`, `'-2'`, `'5'`); `toLatex(r) -> string` (`'\\frac{3}{4}'`, `'-2'`); `parse(s: string) -> Rational|null`; `gcd(a,b)`, `lcm(a,b)` (`bigint`).
- `parse` kabul eder: `"3/4"`, `"-3/4"`, `"−3/4"` (Unicode eksi), `"0,75"`, `"0.75"`, `" 2 "`, `"-2"`; geçersiz, boş ya da paydası 0 olan girişte `null` döner.

- [ ] **Step 1: Write the failing test** in `koc/engine/rational.test.js` using `assert`:
  - `make(2n,4n)` toString `'1/2'`; `make(-2n,-4n)` toString `'1/2'`; `make(2n,-4n)` toString `'-1/2'`
  - `add(make(1n,2n), make(1n,3n))` eq `make(5n,6n)`; `div(make(1n,2n), make(0n))` throws
  - `parse('0,75')` eq `make(3n,4n)`; `parse('−1/2')` eq `make(-1n,2n)`; `parse(' 0.5 ')` eq `make(1n,2n)`; `parse('1/0')`, `parse('')`, `parse('abc')` all `null`
  - `toLatex(make(3n,4n)) === '\\frac{3}{4}'`; `toLatex(make(-2n)) === '-2'`
  - büyük sayı: `add(make(1n, 10n**12n), make(1n, 10n**12n))` toString `'1/500000000000'`
- [ ] **Step 2: Run** `node koc/engine/rational.test.js` — Expected: FAIL (`Cannot find module './rational.js'`).
- [ ] **Step 3: Implement** `koc/engine/rational.js` with the signatures above (Euclid gcd on bigint; `parse` ondalıkları `10^k` paydalı kesre çevirir, virgülü noktaya normalize eder).
- [ ] **Step 4: Implement `koc/test-all.js`**: `koc/` altındaki (`koc/vendor/` hariç, özyinelemeli) tüm `*.test.js` dosyalarını sırayla `child_process.spawnSync(process.execPath, [file])` ile çalıştırır, herhangi biri başarısızsa `process.exit(1)`, sonda `N test dosyası geçti` yazar.
- [ ] **Step 5: Run** `node koc/test-all.js` — Expected: `1 test dosyası geçti`, çıkış kodu 0.
- [ ] **Step 6: Commit** `git add koc && git commit -m "feat(koc): tam sayılı kesir aritmetiği ve test koşucusu"`

### Task 2: Tohumlu rastgelelik (`rng.js`)

**Files:**
- Create: `koc/engine/rng.js`
- Test: `koc/engine/rng.test.js`

**Interfaces:**
- Produces (`AGS_KOC_RNG`): `create(seed: number) -> Rng`; `Rng` yöntemleri: `int(min, max) -> number` (iki uç dahil), `pick(arr) -> any`, `shuffle(arr) -> any[]` (yeni dizi), `next() -> number` (`[0,1)`).
- Algoritma: mulberry32. Aynı tohum aynı diziyi üretir.

- [ ] **Step 1: Write the failing test**: aynı tohumla iki `create(42)` ilk 20 `int(1,100)` değerinde eşit; farklı tohum (`43`) en az bir değerde farklı; `int(3,3) === 3`; `int(1,6)` 10 000 çağrıda hep `[1,6]` içinde ve 6 değer de görülür; `shuffle([1,2,3,4])` aynı elemanları içerir ve girdiyi değiştirmez; `pick([])` `undefined` döner (çökmez).
- [ ] **Step 2: Run** `node koc/engine/rng.test.js` — Expected: FAIL (modül yok).
- [ ] **Step 3: Implement** `koc/engine/rng.js`.
- [ ] **Step 4: Run** `node koc/test-all.js` — Expected: `2 test dosyası geçti`.
- [ ] **Step 5: Commit** `git commit -m "feat(koc): tohumlu rastgele sayı üreteci"`

### Task 3: Cevap denetimi (`check.js`)

**Files:**
- Create: `koc/engine/check.js`
- Test: `koc/engine/check.test.js`

**Interfaces:**
- Consumes: `AGS_KOC_RATIONAL.parse`, `.eq`, `.make`.
- Produces (`AGS_KOC_CHECK`): `checkAnswer(input: string, expected: Rational) -> { gecerli: boolean, dogru: boolean, girilen: Rational|null }`. `gecerli:false` ise `dogru:false`, `girilen:null`.

- [ ] **Step 1: Write the failing test**: beklenen `make(1n,2n)` için `'1/2'`, `'2/4'`, `'0,5'`, `'0.5'`, `' 0.5 '` → `{gecerli:true, dogru:true}`; `'1/3'` → `{gecerli:true, dogru:false}` ve `girilen` eq `make(1n,3n)`; `'1/0'`, `''`, `'abc'`, `'1/2/3'` → `{gecerli:false, dogru:false, girilen:null}`; beklenen `make(-1n,2n)` için `'−1/2'` doğru.
- [ ] **Step 2: Run** `node koc/engine/check.test.js` — Expected: FAIL.
- [ ] **Step 3: Implement** `koc/engine/check.js` (tek fonksiyon; `parse` sonucuna göre).
- [ ] **Step 4: Run** `node koc/test-all.js` — Expected: `3 test dosyası geçti`.
- [ ] **Step 5: Commit** `git commit -m "feat(koc): cevap denetimi"`

### Task 4: Soru üretici (`generate.js`) ve ilk şablon `kesir-toplama`

**Files:**
- Create: `koc/engine/generate.js`
- Create: `koc/templates/kesir-toplama.js`
- Test: `koc/engine/generate.test.js`
- Test: `koc/templates/kesir-toplama.test.js`

**Interfaces:**
- Consumes: `AGS_KOC_RNG.create`, `AGS_KOC_RATIONAL` (`make`, `add`, `lcm`, `toString`, `toLatex`).
- Produces (`AGS_KOC_GENERATE`): `register(template) -> void`; `list() -> {id, ad, zorlukAraligi}[]`; `generate(templateId: string, seed: number, zorluk: number, dislaAnahtar?: string) -> Soru`; bilinmeyen şablon `Error` fırlatır.
- `Template`: `{ id, ad, zorlukAraligi: [min, max], ozet: string, ipuclari: string[2], yanilgilar: { [id]: { ad, hatirlatma } }, uret(rng, zorluk) -> { anahtar, soruLatex, cevap: Rational, adimlar: string[], yanilgiAyirt(girilen: Rational) -> string|null } }`.
- `anahtar` biçimi: terimlerin `+` ile birleşimi, her terim `pay/payda` (negatifte `-1/2`), ör. `"1/2+-3/4"`; testler bundan terimleri ayrıştırır. `Soru`: `uret`'in döndürdüğü nesne + `{ sablonId, tohum, zorluk }`. `dislaAnahtar` verilirse üretilen `anahtar` ona eşitse tohum 1 artırılarak yeniden denenir (en çok 20 deneme).
- `kesir-toplama` zorluk 1: aynı paydalar; 2: farklı paydalar (2-12 arası, ortak katlı olmayan); 3: negatif terimler ve payda 2-20. Yanılgılar: `payda-toplandi` (`(a+c)/(b+d)` verilen cevap) ve `payda-esitlenmedi` (paydalar farklıyken `(a+c)/ortakPaydaDegil`: payları toplayıp ilk paydada bırakan cevap).

- [ ] **Step 1: Write the failing tests**:
  - `generate.test.js`: aynı `(şablon, tohum, zorluk)` iki çağrıda aynı `anahtar` ve `soruLatex`; `dislaAnahtar` önceki sorunun anahtarıysa yeni soru farklı anahtar; bilinmeyen şablon throws; `list()` `kesir-toplama` içerir.
  - `kesir-toplama.test.js`: 500 tohum × 3 zorluk için `cevap`, **bağımsız yöntemle** (iki terimi `Number` ile toplayıp `Number(cevap.n)/Number(cevap.d)` ile `1e-9` toleransta karşılaştır; terimler soru anahtarından ayrıştırılır) doğrulanır; `adimlar` boş değil ve son adım cevabın `toLatex`'ini içerir; her yanlış-cevap kalıbı için `yanilgiAyirt` doğru yanılgı id'sini, doğru cevap için `null` döner; `ipuclari.length === 2`.
- [ ] **Step 2: Run** `node koc/engine/generate.test.js` ve `node koc/templates/kesir-toplama.test.js` — Expected: FAIL.
- [ ] **Step 3: Implement** `generate.js` (şablon kayıt defteri, yukarıdaki sözleşme) ve `kesir-toplama.js` (`generate.register` çağrısı dosya sonunda; Node'da `require('../engine/generate.js')`, tarayıcıda `root.AGS_KOC_GENERATE` kullanır).
- [ ] **Step 4: Run** `node koc/test-all.js` — Expected: `5 test dosyası geçti`.
- [ ] **Step 5: Commit** `git commit -m "feat(koc): soru üretici ve kesir toplama şablonu"`

### Task 5: Ustalık izleme (`mastery.js`)

**Files:**
- Create: `koc/engine/mastery.js`
- Test: `koc/engine/mastery.test.js`

**Interfaces:**
- Produces (`AGS_KOC_MASTERY`): sabitler `WINDOW = 10`, `USTA_ORAN = 0.8`, `ZAYIF_ORAN = 0.5`, `MIN_DENEME = 5`; `blankState() -> { son: [] }`; `record(state, { ok: boolean, yanilgiId?: string|null }) -> state` (değişmez, yeni nesne; `son` en çok `WINDOW` uzunlukta, en eski düşer); `ustalik(state) -> 'yeni'|'zayif'|'orta'|'usta'`; `yanilgiSayisi(state, yanilgiId) -> number` (penceredeki sayı); `sonUcDogru(state) -> boolean`.
- `ustalik`: `son.length < MIN_DENEME` → `'yeni'`; oran `>= USTA_ORAN` → `'usta'`; `< ZAYIF_ORAN` → `'zayif'`; aksi `'orta'`. `normalize(state)` bozuk girdide (`null`, dizi, `son` dizi değil) `blankState()` döndürür.

- [ ] **Step 1: Write the failing test**: boş durum `'yeni'`; 5 doğru → `'usta'`; 10 kayıttan 4 doğru → `'zayif'`, 6 doğru → `'orta'`; 12 kayıttan sonra `son.length === 10`; `record` girdiyi değiştirmez; `yanilgiSayisi` pencerede 2 kez geçen id için `2`; `sonUcDogru` son üçü doğruysa `true`; `normalize(null)`, `normalize([])`, `normalize({son:'x'})` hepsi `blankState()` eşdeğeri.
- [ ] **Step 2: Run** `node koc/engine/mastery.test.js` — Expected: FAIL.
- [ ] **Step 3: Implement** `koc/engine/mastery.js`.
- [ ] **Step 4: Run** `node koc/test-all.js` — Expected: `6 test dosyası geçti`.
- [ ] **Step 5: Commit** `git commit -m "feat(koc): ustalık izleme"`

### Task 6: Koç durum makinesi (`coach.js`)

**Files:**
- Create: `koc/engine/coach.js`
- Test: `koc/engine/coach.test.js`

**Interfaces:**
- Consumes: yok (saf fonksiyon; girdisi düz nesne).
- Produces (`AGS_KOC_COACH`): `nextMove(ctx) -> Move` ve `Move = 'ipucu1'|'ipucu2'|'adim'|'yanilgiHatirlatma'|'ozet'|'onkosulaDon'|'yeniSoru'|'zorlukArttir'|'konuTamam'`.
- `ctx`: `{ olay: 'dogru'|'yanlis'|'anlamadim', yanlisSayisi: number, anlamadimSayisi: number, ustalik: 'yeni'|'zayif'|'orta'|'usta', yanilgiTekrar: number, onkosulVar: boolean, sonUcDogru: boolean, zorluk: number, zorlukMax: number }` (`yanlisSayisi`/`anlamadimSayisi` bu soru için, o olay dahil).
- Kural tablosu: `olay='yanlis'`: `yanilgiTekrar >= 2` → `'yanilgiHatirlatma'`; değilse `yanlisSayisi` 1 → `'ipucu1'`, 2 → `'ipucu2'`, 3 → `'adim'`, ≥4 → `'ozet'`. `olay='anlamadim'`: 1 → `'adim'`, 2 → `'ozet'`, ≥3 → `onkosulVar ? 'onkosulaDon' : 'ozet'`. `olay='dogru'`: `ustalik==='usta'` → `'konuTamam'`; `sonUcDogru && zorluk < zorlukMax` → `'zorlukArttir'`; aksi `'yeniSoru'`.

- [ ] **Step 1: Write the failing test**: tablodaki her satır için en az bir assertion (ör. `yanlis` + `yanlisSayisi:3` → `'adim'`; `yanlis` + `yanilgiTekrar:2` → `'yanilgiHatirlatma'`; `anlamadim` + `anlamadimSayisi:3` + `onkosulVar:true` → `'onkosulaDon'`, `onkosulVar:false` → `'ozet'`; `dogru` + `usta` → `'konuTamam'`; `dogru` + `sonUcDogru` + `zorluk:1, zorlukMax:3` → `'zorlukArttir'`; `zorluk:3, zorlukMax:3` → `'yeniSoru'`); bilinmeyen `olay` `Error` fırlatır.
- [ ] **Step 2: Run** `node koc/engine/coach.test.js` — Expected: FAIL.
- [ ] **Step 3: Implement** `koc/engine/coach.js`.
- [ ] **Step 4: Run** `node koc/test-all.js` — Expected: `7 test dosyası geçti`.
- [ ] **Step 5: Commit** `git commit -m "feat(koc): kural tabanlı koç durum makinesi"`

### Task 7: İçerik doğrulayıcı ve derleyici (`tools/`)

**Files:**
- Create: `koc/tools/validate.js`
- Create: `koc/tools/build.js`
- Create: `koc/tools/fixtures/gecerli-konu.json`
- Create: `koc/content/.gitkeep`
- Create: `koc/koc-data.js` (derleyici çıktısı, repoya eklenir)
- Test: `koc/tools/validate.test.js`

**Interfaces:**
- Consumes: `AGS_KOC_GENERATE.list` (şablon id'lerini doğrulamak için `koc/templates/*.js` yüklenir).
- Produces: `validate(konular: Konu[]) -> string[]` (hata listesi; boşsa geçerli) — `module.exports = { validate }`; `node koc/tools/build.js` → `koc/content/*.json` okur, doğrular, hata varsa listeleyip çıkış kodu 1 ile durur; başarıda `koc/koc-data.js` dosyasını `window.AGS_KOC_DATA = { konular: [...] };` olarak yazar (konu yoksa `konular: []`).
- `Konu` şeması: `{ id, ad, onkosullar: string[], ozet: string, anlatim: [{ baslik, metin, ornek? }], calisilmisOrnekler: [{ soru, adimlar: string[], cevap }], ipuclari: string[], yanilgilar: [{ id, ad, neden, hatirlatma }], sorular: [{ soru, secenekler: [{ metin, yanilgi? }], dogru: number, cozum: string[] }], soruTipleri: [{ sablon, zorluk: [min, max] }] }`.
- Doğrulama kuralları: zorunlu alanlar dolu; `id` tekrarı yok; `onkosullar` mevcut konulara işaret eder ve döngü yok; `ipuclari.length >= 2`; her `secenek.yanilgi` o konunun `yanilgilar` listesinde; `dogru` seçenek aralığında ve doğru şıkta `yanilgi` yok; `secenekler.length >= 3`; `soruTipleri[].sablon` kayıtlı bir şablon id'si ve zorluk aralığı şablonunkinin içinde.

- [ ] **Step 1: Write the failing test** `validate.test.js`: `fixtures/gecerli-konu.json` (hem elle yazılmış bir soruyu hem `kesir-toplama` soru tipini içeren küçük bir konu) → `validate` boş liste; her kural için gerçek konu kopyası bozularak (kırık ön koşul, döngü, `ipuclari` tek elemanlı, bilinmeyen yanılgı id'si, doğru şıkta yanılgı, bilinmeyen şablon, tekrarlı id) en az bir hata mesajı beklenir ve mesaj ilgili konu id'sini içerir.
- [ ] **Step 2: Run** `node koc/tools/validate.test.js` — Expected: FAIL.
- [ ] **Step 3: Implement** `validate.js` ve `build.js`; `node koc/tools/build.js` çalıştırılıp çıktı `koc/koc-data.js` (boş `konular`) repoya eklenir.
- [ ] **Step 4: Run** `node koc/test-all.js` ve `node koc/tools/build.js` — Expected: testler geçer; build `0 konu derlendi` yazar, çıkış kodu 0.
- [ ] **Step 5: Commit** `git commit -m "feat(koc): içerik doğrulayıcı ve derleyici"`

### Task 8: KaTeX (çevrimdışı) ve matematik gösterimi (`math.js`)

**Files:**
- Create: `koc/vendor/katex/` (`katex.min.js`, `katex.min.css`, `fonts/*.woff2`)
- Create: `koc/math.js`

**Interfaces:**
- Produces (`AGS_KOC_MATH`): `html(latex: string) -> string` (`katex.renderToString(latex, { throwOnError: false })`; KaTeX yüklenemezse `esc`'lenmiş ham metin döner).
- KaTeX 0.16.x sürümü `npm pack katex` ile alınır (yalnızca `dist/katex.min.js`, `dist/katex.min.css`, `dist/fonts/*.woff2` kopyalanır; css içindeki `.ttf`/`.woff` kaynakları silinip yalnızca `woff2` bırakılır).

- [ ] **Step 1: Fetch KaTeX**: geçici bir klasörde `npm pack katex@0.16` ve açma; yukarıdaki dosyaları `koc/vendor/katex/` altına kopyala; css'teki `url(fonts/...)` yolları göreli kalır.
- [ ] **Step 2: Implement** `koc/math.js`.
- [ ] **Step 3: Verify with Playwright** (geçici betik `/tmp` altında, repoya girmez; `sw.js` ve `index.html` bu görevde değişmez): boş bir sayfaya `page.setContent` ile `div` koy, `addStyleTag({path: 'koc/vendor/katex/katex.min.css'})`, `addScriptTag({path: 'koc/vendor/katex/katex.min.js'})` ve `addScriptTag({path: 'koc/math.js'})` ekle, `AGS_KOC_MATH.html('\\frac{3}{4}')` çıktısını `div`'e koy ve `.katex` öğesinin göründüğünü, konsol hatası olmadığını doğrula. Expected: `.katex` bulundu, hata yok.
- [ ] **Step 4: Commit** `git commit -m "feat(koc): çevrimdışı KaTeX ve matematik gösterimi"`

### Task 9: Koç ekranı (`ui.js`) ve `app.js` bağlantısı

**Files:**
- Create: `koc/ui.js`
- Modify: `sw.js` (`CACHE = 'academish-v9'`; `ASSETS`'e `koc/koc-data.js`, `koc/math.js`, `koc/ui.js`, `koc/engine/*.js` (tek tek), `koc/templates/kesir-toplama.js`, `koc/vendor/katex/katex.min.js`, `koc/vendor/katex/katex.min.css` ve tüm `koc/vendor/katex/fonts/*.woff2`; çevrimdışı ilk açılış için hepsi `ASSETS`'te olmalı)
- Modify: `index.html` (nav'a `data-view="koc"` düğmesi "Matematik Koçu"; `<script>` etiketleri: `koc/vendor/katex/katex.min.js`, `koc/engine/*.js`, `koc/templates/kesir-toplama.js`, `koc/koc-data.js`, `koc/math.js`, `koc/ui.js`; `app.js`'ten önce)
- Modify: `app.js` (`views.koc`, tıklama yönlendirmesi, `blank()` içine `koc` alanı)
- Test: `koc/ui.test.js` (saf kısım: `normalize`, `act`)

**Interfaces:**
- Consumes: `AGS_KOC_GENERATE`, `AGS_KOC_CHECK`, `AGS_KOC_MASTERY`, `AGS_KOC_COACH`, `AGS_KOC_MATH`, `AGS_KOC_DATA`.
- Produces (`AGS_KOC_UI`): `normalize(koc: any) -> Koc` (`{ ustalik: { [sablonVeyaKonuId]: MasteryState }, aktif: Aktif|null, sayac: number }`; bozuk girdide boş durum); `view(koc: Koc, esc: (s) => string) -> string` (HTML); `act(koc: Koc, eylem: string, veri: object) -> Koc` (yeni durum döner). Eylemler: `basla` (`{sablon}`), `cevapla` (`{girdi}`), `anlamadim`, `yeniSoru`, `bitir`.
- `Aktif`: `{ sablon, tohum, zorluk, yanlis, anlamadim, mesaj: {tur: Move, metin} | null, cozuldu: boolean, sonAnahtar: string }`. `cevapla` geçersiz girdide durumu **değiştirmez** ve `mesaj` olarak "Cevabı sayı ya da kesir olarak yaz (ör. 3/4 veya 0,75)" verir; geçerli girdide `mastery.record`, `coach.nextMove`, `generate` kullanılır ve `mesaj` koçun hamlesine göre doldurulur (`ipucu1/2` → şablon ipuçları, `adim` → `adimlar`, `yanilgiHatirlatma` → şablonun yanılgı hatırlatması, `ozet` → şablon özeti).
- `app.js`: `views.koc = () => AGS_KOC_UI.view(st.koc, esc)`; ana tıklama işleyicisine `data-koc` öznitelikli öğeler için `st.koc = AGS_KOC_UI.act(st.koc, el.dataset.koc, {...})`, ardından `save(); render();`. `load()` içinde `parsed.koc = AGS_KOC_UI.normalize(parsed.koc)`.
- Ekran: konu yokken "Henüz kitaptan konu eklenmedi" notu ve "Alıştırma" bölümünde kayıtlı şablonlar (`Kesir toplama` düğmesi); alıştırma sırasında soru (KaTeX), cevap kutusu, "Anlamadım" düğmesi, koçun mesajı ve çözüldüğünde adım adım çözüm + "Yeni soru".

- [ ] **Step 1: Write the failing test** `koc/ui.test.js`: `normalize(null)`, `normalize([])`, `normalize({ustalik: 5})` boş durum; `act(basla)` ile aktif soru oluşur; geçersiz `cevapla` (`''`, `'abc'`, `'1/0'`) durumu değiştirmez ve açıklayıcı `mesaj` verir; doğru cevapta `cozuldu === true` ve `ustalik` kaydı artar; aynı soruya 3 yanlış → mesaj türü `'adim'`; `JSON.stringify(koc)` her adımda `BigInt` hatası vermez.
- [ ] **Step 2: Run** `node koc/ui.test.js` — Expected: FAIL.
- [ ] **Step 3: Implement** `koc/ui.js` (saf durum işlemleri + HTML üretimi) ve `app.js` / `index.html` değişiklikleri.
- [ ] **Step 4: Run** `node koc/test-all.js` — Expected: `9 test dosyası geçti`.
- [ ] **Step 5: Verify in browser with Playwright** (geçici betik, repoya girmez): sayfayı aç, "Matematik Koçu" sekmesine tıkla, "Kesir toplama"yı başlat, soru gövdesinde `.katex` gör; bir yanlış cevap yaz ve ipucu mesajı gör; sayfayı yenile ve `localStorage`'dan durumun korunduğunu gör; `context.setOffline(true)` ile yeniden yükle ve ekranın açıldığını gör; ekran görüntüsü al (`deviceScaleFactor: 1`). Expected: tüm adımlar geçer, konsol hatası yok.
- [ ] **Step 6: Commit** `git commit -m "feat(koc): Matematik Koçu ekranı ve uygulama bağlantısı"`

### Task 10: Yayın

**Files:**
- Modify: `docs/superpowers/specs/2026-12-11-matematik-kocu-design.md` (yalnızca uygulamada sapma olduysa notu)

- [ ] **Step 1: Run** `node koc/test-all.js && node koc/tools/build.js && node --check app.js` — Expected: hepsi hatasız.
- [ ] **Step 2: Push** ve kullanıcının isteğiyle PR aç; kullanıcı onaylamadan merge etme.
