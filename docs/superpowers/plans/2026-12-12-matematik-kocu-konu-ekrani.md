# Matematik Koçu — Konu Ekranı ve Pilot Konu Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Koça "konu" akışını eklemek (ön koşul kontrolü, adım adım anlatım, çoktan seçmeli ve şablonlu alıştırma, anlamadım merdiveni) ve bunu ilk gerçek konuyla (tam sayılarda toplama-çıkarma) uçtan uca çalıştırmak.

**Architecture:** Konu mantığı `koc/topic.js` içinde saf durum işlemleri, HTML `koc/topic-view.js` içinde; `koc/ui.js` yalnızca yönlendirir. Konu içeriği `koc/content/*.json` → `koc/koc-data.js` (derleyici hazır). Soru şablonları mevcut `AGS_KOC_GENERATE` kayıt defterine eklenir. Koç kararları mevcut `AGS_KOC_COACH.nextMove` ve `AGS_KOC_MASTERY` ile alınır; yeni karar motoru yazılmaz.

**Tech Stack:** Sade JS (IIFE modülleri, Node `assert` testleri), KaTeX (vendored), Playwright yalnızca geçici doğrulama için.

**Spec:** `docs/superpowers/specs/2026-12-11-matematik-kocu-design.md` ("Henüz yapılmadı (içerik aşaması)" listesi bu planın kapsamıdır). Müfredat: `docs/koc/mufredat-haritasi.md`.

## Global Constraints

- Dil modeli, öğrenen model, sunucu yok; her şey tarayıcıda, deterministik.
- Kalıcı durum (`localStorage` `ags_v1` → `koc`) yalnızca düz JSON: BigInt, Rational, üretilmiş soru nesnesi ve kullanıcının yazdığı girdi saklanmaz. `JSON.stringify` hiçbir adımda hata vermez.
- Tüm dinamik metin `esc` ile kaçışlanır ya da `AGS_KOC_MATH` üzerinden KaTeX'e verilir. Bozuk/eski kayıtlı durum (`normalize`) hiçbir zaman exception fırlatmaz.
- Koçun yanlış cevap anahtarı üretmesi kabul edilmez: her yeni şablon, bağımsız bir yöntemle yüzlerce tohumda doğrulanır; yanılgı şıkları doğru cevaba eşit olamaz.
- Ustalık anahtarları: `s:<şablonId>` (bağımsız alıştırma), `k:<konuId>` (konu). Çözüm (adım adım) gösterildikten sonra verilen cevaplar ustalığa yazılmaz (`yardimli`).
- İçerik özgün yazılır; kitaptan metin, örnek ya da soru kopyalanmaz. PDF repoya girmez.
- Mevcut test koşucusu: `node koc/test-all.js` her `koc/**/*.test.js` dosyasını çalıştırır ve `N test dosyası geçti` yazar. Plan başlangıcında N = 9.
- Commit mesajı sonu (her commit): boş satır, sonra tam olarak şu iki satır:
  `Co-Authored-By: Claude Sonnet 5.5 <noreply@anthropic.com>` ve `Claude-Session: https://claude.ai/code/session_01VuxjxndXEPKLocTDF5fUxm`. Başka yerde model adı geçmez. Push/PR yapılmaz.

## Review Focus

1. Yalnızca `sorular[]` olan ya da yalnızca `soruTipleri[]` olan konu: alıştırma ikisinde de takılmadan çalışır.
2. `koc-data.js` güncellenip kayıtlı durumdaki `konu` artık olmayan bir konu id'sine işaret ederse: ekran konu listesine düşer, exception yok.
3. Ön koşul eksikse ya da ön koşullar döngüsel/kırıksa: "Yine de başla" her zaman çalışır, sonsuz yönlendirme olmaz.
4. Çoktan seçmeli şıklar: doğru şık her zaman aynı yerde değil (tohumdan deterministik karışık), şık metni kaçışlanır, elenen şık yeniden seçilemez.
5. İçerikte dengesiz `$` ya da KaTeX'in ayrıştıramadığı ifade: doğrulayıcı reddeder; çalışma anında yine de çökmez, kaçışlanmış metin gösterilir.

---

### Task 1: Düz metinde matematik kuralı (`$…$`) ve doğrulayıcı

**Files:**
- Modify: `koc/math.js`
- Create: `koc/math.test.js`
- Modify: `koc/tools/validate.js`, `koc/tools/validate.test.js`
- Modify: `koc/tools/fixtures/gecerli-konu.json`

**Interfaces:**
- Produces (`AGS_KOC_MATH`, mevcut `html`/`esc` korunur): `parts(text: string) -> Array<{ tur: 'metin'|'matematik', v: string }> | null` (`$` ile ayrılmış parçalar; tek sayıda `$` ya da boş `$$` varsa `null`); `rich(text: string, esc?: (s:string)=>string) -> string` (metin parçalarını `esc` ile kaçışlar, matematik parçalarını `html` ile çizer; `parts` `null` ise tüm metni kaçışlı döner; `esc` verilmezse `AGS_KOC_MATH.esc`).
- Konu JSON'unda şu alanlar "metin" sayılır ve matematik `$…$` içinde yazılır: `ozet`, `anlatim[].metin`, `anlatim[].ornek`, `calisilmisOrnekler[].soru/adimlar[]/cevap`, `ipuclari[]`, `yanilgilar[].neden/hatirlatma`, `sorular[].soru`, `sorular[].secenekler[].metin`, `sorular[].cozum[]`.

- [ ] **Step 1: Write failing tests.** `math.test.js`: `parts('a $x$ b')` üç parça; `parts('a')` tek metin parçası; `parts('a $x')` ve `parts('$$')` `null`; `rich('<b> $\\frac{1}{2}$', esc)` KaTeX yokken (Node) `&lt;b&gt;` içerir ve `<b>` içermez; `rich` dengesiz `$` ile exception atmaz. `validate.test.js`: fixture temiz geçer; `ozet` içinde tek `$` → hata; `ipuclari` içinde `$\\frac{1$` (KaTeX ayrıştıramaz) → hata; her hata mesajı `[konuId]` ile başlar; `soruLatex`/şablon çıktıları doğrulanmaz.
- [ ] **Step 2: Run** `node koc/math.test.js && node koc/tools/validate.test.js` — Expected: FAIL.
- [ ] **Step 3: Implement** `parts`/`rich` in `koc/math.js`. In `validate.js`, run every "metin" field above through `parts`; each `matematik` part is checked with `require('../vendor/katex/katex.min.js').renderToString(v, { throwOnError: true })` inside try/catch (KaTeX Node'da `require` ile yüklenebilir; yüklenemezse bu denetim atlanır ve tek bir uyarı değil hata döndürülmez). Fixture'daki ham LaTeX alanlarını `$…$` biçimine çevir (örn. `"$\\frac{3}{4}$"`).
- [ ] **Step 4: Run** `node koc/test-all.js` — Expected: `10 test dosyası geçti`.
- [ ] **Step 5: Commit** `feat(koc): düz metinde $…$ matematik kuralı ve doğrulama`.

### Task 2: Şablon `tam-sayi-toplama`

**Files:**
- Create: `koc/templates/tam-sayi-toplama.js`, `koc/templates/tam-sayi-toplama.test.js`

**Interfaces:**
- Consumes: `AGS_KOC_GENERATE.register`, `AGS_KOC_RATIONAL` (`make`, `add`, `eq`, `toString`), `AGS_KOC_RNG` (`int`, `pick`); şablon sözleşmesi `koc/templates/kesir-toplama.js` ile aynı (`id`, `ad`, `zorlukAraligi`, `ozet`, `ipuclari` (≥2), `yanilgilar` `{id: {ad, neden, hatirlatma}}`, `uret(rng, zorluk) -> { anahtar, soruLatex, cevap, adimlar, yanilgiAyirt(girilen) }`).
- Produces: şablon id `tam-sayi-toplama`, ad `Tam sayılarda toplama ve çıkarma`, `zorlukAraligi: [1, 3]`. Zorluk 1: iki terim, ya aynı işaretli (`12+25`, `-25-16`; terimler 1–50) ya da küçük kesilen pozitif fark (`18-11`, birinci terim ikinciden büyük); 2: iki terim, zıt işaretli ve sonucun işareti pozitif ya da negatif olabilir (`-18+11`, `15-29`, `-15+29`; mutlak değerleri farklı, 10–99); 3: üç terim, karışık işaretli (`48+22-15`). Terim büyüklükleri en çok 99. `soruLatex` biçimi `-25-16`, `15-29`, `48+22-15` (baştaki `+` yazılmaz). Cevap her zaman tam sayıdır ve sıfır olabilir.
- Yanılgılar (en az bu iki id): `isaret-hatasi` (cevabın işareti ters), `topla-yerine-cikar` (aynı işaretli terimlerde mutlak değerler çıkarılmış). `yanilgiAyirt` yalnızca gerçekten bu kural bir yanlış cevap üretiyorsa id döndürür, aksi halde `null`.

- [ ] **Step 1: Write failing test** — 1500 soru (zorluk 1-3 × tohum 1-500) için `cevap`, soru metni ayrıştırılıp bağımsız bir tamsayı hesabıyla karşılaştırılır; her yanılgı adayı değeri doğru cevaba eşit olmadığı sürece `yanilgiAyirt` o id'yi döndürür, eşitse `null` döndürür; `adimlar` boş değildir ve son adım doğru cevabı içerir; aynı tohum aynı soruyu verir; `zorluk` 0, 4, `'2'`, `2.5` fırlatır.
- [ ] **Step 2: Run** `node koc/templates/tam-sayi-toplama.test.js` — Expected: FAIL.
- [ ] **Step 3: Implement** the template (kendini `register` ile kaydeder; `kesir-toplama.js` ile aynı IIFE kalıbı).
- [ ] **Step 4: Run** `node koc/test-all.js` — Expected: `11 test dosyası geçti`.
- [ ] **Step 5: Commit** `feat(koc): tam sayı toplama-çıkarma şablonu`.

### Task 3: Konu durum mantığı (`koc/topic.js`)

**Files:**
- Create: `koc/topic.js`, `koc/topic.test.js`

**Interfaces:**
- Consumes: `AGS_KOC_MASTERY` (`record`, `ustalik`, `sonUcDogru`, `yanilgiSayisi`, `normalize`), `AGS_KOC_COACH.nextMove`, `AGS_KOC_RNG` (`create`, `shuffle`).
- Produces (`AGS_KOC_TOPIC`): 
  - `normalizeKonu(k: any, konular: Konu[]) -> KonuDurum | null` — geçersiz ya da listede olmayan konu için `null`.
  - `act(koc: Koc, eylem: string, veri: object, konular: Konu[]) -> Koc` (yeni nesne döner, girdiyi değiştirmez). Eylemler: `konuAc` (`{id}`), `konuBasla` (`{id}`), `anlatimGit` (`{yon: 1|-1}`), `ornekGoster`, `ozetGoster`, `alistirma`, `sec` (`{index}` — şık sırası içindeki konum), `konuAnlamadim`, `sonraki`, `konuKapat`.
  - `Koc` (mevcut `{ ustalik, aktif, sayac }`) şu alanla genişler: `konu: null | { id, evre: 'giris'|'anlatim'|'soru', adim: number, ornek: number, mesaj: {tur: string, metin: string} | null, soru: null | MCSoru }`. `MCSoru = { no: number, siralama: number[], elenen: number[], yanlis: number, anlamadim: number, cozuldu: boolean, yardimli: boolean }` (`siralama`, `secenekler` indekslerinin tohumdan karıştırılmış permütasyonudur; `no` = `sayac`).
  - `onkosulEksik(koc: Koc, konu: Konu, konular: Konu[]) -> Konu[]` — ustalığı `orta`/`usta` olmayan ön koşul konuları.
  - `tohumUret(id: string, sayac: number) -> number` — `ui.js`'teki mevcut `tohumUret` ile aynı formül; Task 4'te `ui.js` kendi kopyasını silip bunu kullanır (tek tanım).
- Davranış: `konuAc` → `evre:'giris'`, ön koşul eksikse görünüm "önce şu" önerir, `konuBasla` her zaman `evre:'anlatim'` açar. Alıştırma sırası: `sorular[]` ve `soruTipleri[]` dönüşümlü (`sayac` çift → çoktan seçmeli; yalnızca biri varsa hep o). `sonraki`: o ana kadarki soru (çoktan seçmeli ya da `aktif`) çözülmüş ya da yardımlıysa ya da öğrenci atlıyorsa sıradaki soruyu açar (atlamak ustalığa yazılmaz) ve önceki `aktif`i temizler; `konuKapat`: `konu` ve `aktif`i `null` yapar. Şablonlu soru zorluğu: `soruTipleri[i].zorluk = [min,max]` içinde, konu ustalığı `yeni`/`zayif` → `min`, `orta` → `min+1`, `usta` → `max` (sınırlanmış). Şablonlu soru mevcut `koc.aktif` yapısını kullanır (`G.generate` ve `tohumUret` ile `topic.js` kurar), ek alan `konu: <konuId>` taşır ve ustalık `k:<konuId>` anahtarına yazılır (mevcut `ui.js` mantığı bu anahtarı kullanacak şekilde Task 4'te uyarlanır). `sec` doğru şıkta: `mastery.record({ok:true})`, `cozuldu`; yanlış şıkta: şık `elenen`'e eklenir, `mastery.record({ok:false, yanilgiId: secenek.yanilgi||null})`, `nextMove({olay:'yanlis', yanlisSayisi, yanilgiTekrar})` → mesaj: `ipucu1/2` → konunun `ipuclari[0/1]`, `adim` → `cozum` satırları (`yardimli = true`), `yanilgiHatirlatma` → konunun ilgili `yanilgilar[].hatirlatma`, `ozet` → `ozet`. `yardimli` iken `sec` ustalığa yazmaz. `konuAnlamadim`: `nextMove({olay:'anlamadim', anlamadimSayisi, onkosulVar: konu.onkosullar.length > 0})`; `onkosulaDon` → ilk ön koşul konusu `giris`te açılır. Konu ustalığı `usta` olduğunda mesaj `konuTamam` olur ("1-3-7/SM-2 bağlantısı bu planın dışında").

- [ ] **Step 1: Write failing tests** `topic.test.js` (küçük bir test konusu `Konu[]` ile, Node `assert`): ön koşulsuz/ön koşullu `konuAc`; ön koşul eksikken `onkosulEksik` doğru liste, `konuBasla` yine de açar; anlatım ileri/geri sınırı (adım 0'ın altına/son adımın üstüne çıkmaz); doğru şık → `cozuldu` ve `k:` ustalığı artar; yanlış şık sırasıyla `ipucu1`, `ipucu2`, `adim`; 3. yanlıştan sonra `yardimli` ve doğru şık ustalığı değiştirmez (JSON eşit); aynı yanılgı iki kez → `yanilgiHatirlatma`; `konuAnlamadim` 1→`adim`, 2→`ozet`, 3 + ön koşullu konu → `onkosulaDon` ve ilk ön koşul açılır; yalnızca `sorular[]` olan ve yalnızca `soruTipleri[]` olan konu alıştırması; elenen şık yeniden seçilince durum değişmez; `siralama` aynı `sayac` için aynı, doğru şık 200 farklı `sayac` boyunca her konumda en az bir kez; `normalizeKonu` bozuk girdi (`null`, dizi, bilinmeyen id, `adim: -5`, `siralama` permütasyon değil) → `null`/düzeltilmiş, exception yok; `JSON.stringify` her adımda başarılı; `act` girdiyi değiştirmez.
- [ ] **Step 2: Run** `node koc/topic.test.js` — Expected: FAIL.
- [ ] **Step 3: Implement** `koc/topic.js` (aynı IIFE/`require` kalıbı; DOM yok).
- [ ] **Step 4: Run** `node koc/test-all.js` — Expected: `12 test dosyası geçti`.
- [ ] **Step 5: Commit** `feat(koc): konu durum mantığı`.

### Task 4: Konu görünümü ve uygulama bağlantısı

**Files:**
- Create: `koc/topic-view.js`, `koc/topic-view.test.js`
- Modify: `koc/ui.js`, `koc/ui.test.js`, `app.js`, `index.html`, `sw.js`

**Interfaces:**
- Consumes: `AGS_KOC_TOPIC`, `AGS_KOC_MATH.rich`, `AGS_KOC_MASTERY.ustalik`, mevcut `AGS_KOC_UI`.
- Produces: `AGS_KOC_TOPIC_VIEW.view(koc: Koc, konular: Konu[], esc) -> string`. Konu listesi (her konu: ad + ustalık etiketi + ön koşul eksikse "önce: …" notu, `data-koc="konuAc" data-konu="<id>"`); `giris` evresi (eksik ön koşullar için `data-koc="konuAc"` düğmeleri ve her zaman "Yine de başla" `data-koc="konuBasla"`); `anlatim` evresi (adım `i/n`, "Önceki/Sonraki" `anlatimGit` `data-yon`, "Örnek göster", "Özet", "Alıştırmaya geç", "Anlamadım", "Konulara dön" `konuKapat`); `soru` evresi (çoktan seçmeli: şıklar `siralama` sırasında, `data-koc="sec" data-index`, elenen şık `disabled`; şablonlu soru mevcut alıştırma görünümü). Tüm metin `MATH.rich(..., esc)` ile çizilir.
- Konu içindeki şablonlu soruda (`aktif.konu` dolu) düğmeler: `Cevapla` (`cevapla`), `Anlamadım` (`anlamadim`), `Başka soru` (`sonraki`), `Bitir` (`konuKapat`); `ui.js` `anlamadim`ı `onkosulVar: konu.onkosullar.length > 0` ile çağırır ve hamle `onkosulaDon` ise ilk ön koşulu `TOPIC.act('konuAc')` ile açıp `aktif`i temizler. Çoktan seçmeli `soru` evresinde ayrıca: koçun mesajı kutusu, `Anlamadım` (`konuAnlamadim`), `Sonraki soru` (`sonraki`, soru çözülmüş ya da yardımlıyken; çözülmemişken `Başka soru`), `Bitir` (`konuKapat`) ve çözülünce adım adım çözüm.
- `ui.js` mevcut tüm dönüşlerinde (`kopya`, `basla`, `yeniSoru`, `bitir`, normalize) `konu` alanını taşır; `normalizeAktif` `aktif.konu`yu yalnızca string ve `konular` içinde varsa tutar, aksi halde `aktif`i `null` yapar; `cevapla` ustalık anahtarını `a.konu ? 'k:'+a.konu : 's:'+a.sablon` seçer; kendi `tohumUret` kopyası silinip `AGS_KOC_TOPIC.tohumUret` kullanılır.
- `ui.js`: `act`/`normalize`/`view` `koc.konu`yu `AGS_KOC_TOPIC` ile yönetir (`konular` = `AGS_KOC_DATA.konular`, yoksa `[]`); mevcut şablon alıştırması (`s:` anahtarlı, konu dışı) aynen çalışır; `a.konu` varsa ustalık anahtarı `k:<konu>` olur. `app.js` `data-koc` yönlendirmesi `data-konu`, `data-yon`, `data-index` özniteliklerini `veri` olarak geçirir.
- `index.html`: `koc/templates/tam-sayi-toplama.js`, `koc/topic.js`, `koc/topic-view.js` betikleri `ui.js`'ten önce (sıra: mevcut `koc/templates/kesir-toplama.js`'ten sonra). `sw.js`: `CACHE = 'academish-v10'` ve yeni üç dosya `ASSETS`'e tek tek eklenir; her `ASSETS` yolunun diskte var olduğu bir betikle doğrulanır.

- [ ] **Step 1: Write failing tests.** `topic-view.test.js`: konu listesi her konuyu ve ustalık etiketini içerir; ön koşul eksik konuda "önce" notu ve her durumda "Yine de başla" vardır; `anlatim` evresinde ilk/son adımda uygun düğmeler (ilk adımda "Önceki" yok); çoktan seçmeli görünüm: şık sayısı doğru, elenen şık `disabled`, şık metnine enjekte edilen `<script>` kaçışlıdır; KaTeX olmadan (Node) `$\\frac{1}{2}$` bozulmadan kaçışlı metin olarak çıkar. `ui.test.js`: `koc.konu` bozuk/artık olmayan id → `normalize` `konu: null`, `view` konu listesini gösterir; konu içi şablonlu soru `k:` anahtarına yazar, konu dışı `s:`'e; önceki tüm `ui.test.js` testleri geçer.
- [ ] **Step 2: Run** `node koc/topic-view.test.js && node koc/ui.test.js` — Expected: FAIL.
- [ ] **Step 3: Implement** `topic-view.js` and the `ui.js` / `app.js` / `index.html` / `sw.js` changes (app.js'te `AGS_KOC_UI` korumalı kullanımı bozulmaz).
- [ ] **Step 4: Run** `node koc/test-all.js && node --check app.js` — Expected: `13 test dosyası geçti`, `app.js` hatasız.
- [ ] **Step 5: Commit** `feat(koc): konu ekranı ve uygulama bağlantısı`.

### Task 5: Pilot konu içeriği ve uçtan uca doğrulama

**Files:**
- Create: `koc/content/tam-sayilar-toplama-cikarma.json`
- Modify: `koc/koc-data.js` (derleyici çıktısı)

**Interfaces:**
- Consumes: Task 1'deki `$…$` kuralı, Task 2 şablonu (`soruTipleri: [{ "sablon": "tam-sayi-toplama", "zorluk": [1, 3] }]`), mevcut `Konu` şeması.
- Produces: tek konu `id: "tam-sayilar-toplama-cikarma"`, `ad: "Tam sayılarda toplama ve çıkarma"`, `onkosullar: []`. İçerik özgün yazılır (kitaptan kopya yok): sayı doğrusu ve işaret kavramı; aynı işaretlilerde toplama; zıt işaretlilerde büyükten küçüğü çıkarıp büyüğün işaretini verme; bir adımlık çalışılmış örnekler (≥3); `ipuclari` ≥2; `yanilgilar` en az `isaret-hatasi` ve `topla-yerine-cikar` (şablonun döndürdüğü id'lerle aynı yazılır, böylece konu içindeki şablonlu sorularda da hatırlatma bulunur) ve üçüncü bir elle yazılmış yanılgı; elle yazılmış ≥8 çoktan seçmeli soru (her yanlış şık bir yanılgıya bağlı, 4 şık, doğru şık dağınık); `ozet` 3–5 satır.

- [ ] **Step 1: Write content** and run `node koc/tools/build.js` — Expected: `1 konu derlendi`, çıkış kodu 0 (hata varsa doğrulayıcı mesajına göre içeriği düzelt).
- [ ] **Step 2: Run** `node koc/test-all.js` — Expected: `13 test dosyası geçti`.
- [ ] **Step 3: Verify in browser with Playwright** (geçici betik scratchpad'de, repoya girmez; sunucu yalnızca kendi PID'iyle durdurulur): "Matematik Koçu" sekmesinde konu listesi görünür; konuyu aç; anlatım adımlarında ileri/geri; "Alıştırmaya geç": çoktan seçmeli soru, yanlış şık → ipucu 1 ve şık elenir, doğru şık → çözüm ve ustalık; şablonlu tam sayı sorusu çıkar; "Anlamadım" merdiveni; sayfa yenileyince durum korunur; çevrimdışı yenileme çalışır; konsol hatası yok; 390 px ekran görüntüsü (`deviceScaleFactor: 1`) okunup yerleşim denetlenir; diğer sekmeler bozulmamıştır.
- [ ] **Step 4: Commit** `feat(koc): ilk konu — tam sayılarda toplama ve çıkarma`.
- [ ] **Step 5: Push** (`git push -u origin <dal>`); PR yalnızca kullanıcı isterse.
