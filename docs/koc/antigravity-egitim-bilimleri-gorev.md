# GÖREV: Academish (AGS için) — Eğitim Bilimleri Koçu

Sen bu depoda çalışan bir yazılım + içerik ajanısın. Kullanıcı (Eren) MEB Akademi Giriş Sınavı'na (AGS) hazırlanıyor ve bu uygulamayı yalnızca kendi kişisel çalışması için kullanıyor; yayına çıkmayacak. Depoda hâlihazırda çalışan bir **Matematik Koçu** var. Senden **aynı çalışma sistemine sahip bir Eğitim Bilimleri Koçu** kurmanı istiyoruz.

Bu belgeyi baştan sona oku. Aşamalar sırayla ilerler ve her aşamanın sonunda **durup kullanıcıya rapor verirsin**. Kullanıcı onay vermeden bir sonraki aşamaya geçme.

---

## 1. Amaç (neden)

Koç, iyi bir eğitim bilimleri öğretmeninin yaptığını yapmalı:

1. Konuyu anlatır (özet + adım adım anlatım + örnek).
2. Konu bitince **konu testi** verir.
3. Ünite (ders) bitince **ünite sonu testi** verir.
4. Belirli aralıklarla **deneme sınavı** çözdürür.
5. Yanlış cevaptan **hangi kavramın karıştırıldığını** bulur, o kavrama geri döndürür.
6. Zayıf kavramları aralıklı tekrar sistemine (mevcut `srs.js`, 1-3-7 / SM-2) bağlar.

İyi sonuç: kullanıcı konuyu öğrenip sınavda çıkacak soru tipine alışmış olur. **Kötü sonuç (anti-hedef):** yanlış cevap anahtarı, kitapta olmayan bilgi, OCR hatasından doğan yanlış kavram. Bunlar hiç koç olmamasından kötüdür.

## 2. Önce mevcut sistemi öğren (kod yazmadan)

Matematik koçunun mimarisi ve tasarım gerekçeleri şu dosyalarda:

- `docs/superpowers/specs/2026-12-11-matematik-kocu-design.md`  (tasarım kararları)
- `docs/superpowers/plans/*.md`  (uygulama planları)
- `docs/koc/mufredat-haritasi.md`
- `koc/engine/` (`coach.js`, `mastery.js`, `check.js`, `generate.js`), `koc/topic.js`, `koc/topic-view.js`, `koc/ui.js`
- `koc/content/*.json` (konu şeması örnekleri), `koc/tools/validate.js`, `koc/tools/build.js`, `koc/koc-data.js`
- `index.html`, `app.js`, `sw.js`, `srs.js`, `plan.js`

Önemli ilkeler (bozma):
- Sade JS, **derleme adımı yok**, harici bağımlılık yok, Vercel'de statik yayın, PWA/çevrimdışı çalışma, durum `localStorage`'da.
- Koç **kural tabanlı ve deterministik**: çalışma anında yapay zekâ, sunucu, ağ çağrısı yok.
- Yeni konu eklemek = `koc/content/` altına JSON eklemek. Motor dosyalarına mümkün olduğunca dokunma.
- Düğmelerle konuşma, serbest metin yok.
- Testler: `node koc/test-all.js`. **Hiçbir mevcut test bozulmayacak.** Matematik koçu aynen çalışmaya devam edecek.
- Görsel tasarım: mevcut "AGS Defter" tasarım sistemini (styles.css) kullan. Yeni görsel tasarım icat etme; estetik ve ince ayar ayrı bir turda kullanıcıyla yapılacak.

## 3. Kaynaklar

Hepsi `Dersler/Eğitim Bilimleri için kaynak/` altında. **Dört PDF'in hiçbirinde metin katmanı yok** (sayfa başına ~1 karakter; hepsi 400 ppi taranmış görsel). `pdftotext` işe yaramaz.

| Kısaltma | Dosya (ilide.info-… öneki ile) | Sayfa | Kullanım |
|---|---|---|---|
| KITAP | `meb-ags-tum-dersler-tek-ki-tap-konu-anlatimi-yargi-2026-1` | 622 | Konu anlatımı + her konunun sonunda konu testi |
| SB | `meb-ags-eg-itimin-temelleri-sb-mevlu-t-gu-ndu-z-2026` | 109 | Soru bankası (konu bazlı) |
| DENEME | `yargi-meb-ags-c-o-zu-mlu-5-deneme-pr` | 152 | 5 çözümlü deneme sınavı |
| MEVZUAT-CS | `dzg-meb-ags-mevzuat-cikmi-sorular-60-tl-xx-2-1` | 118 | Mevzuat çıkmış sorular (2. tur) |

KITAP sayfa düzeni yataydır (≈760×520 pt). İçindekiler PDF sayfa 4–5'te.

### KITAP içindekiler (basılı sayfa numaraları)

**Eğitimin Temelleri (1. tur kapsamı, 219–526):**

| Ders / bölüm | Başlangıç | Konu testleri (basılı sf.) |
|---|---|---|
| Eğitimin Temelleri | 219 | KT1: 229 |
| Eğitimin İşlevleri | 231 | KT2: 238 |
| Eğitimde Program Geliştirme | 240 | KT3: 248 |
| Eğitimin Teorik Temelleri | 250 | KT4: 260 |
| Türk Eğitim Tarihi | 262 | KT5: 278 |
| Eğitimin Toplumsal Temelleri | 281 | KT6: 292 |
| Öğretim Yöntem ve Teknikleri | 295 | KT1: 371, KT2: 375, KT3: 379 |
| Ölçme ve Değerlendirme | 383 | KT1: 424, KT2: 428 |
| Gelişim Psikolojisi | 433 | KT: 465 |
| Öğrenme Psikolojisi | 471 | KT: 482 |
| Rehberlik ve Özel Eğitim | 485 | KT: 494 |
| Değerler Eğitimi | 497 | KT: 505 |
| Eğitim ve Öğretimde Etik | 507 | KT: 523 (bölüm 526'da biter) |

**Türk Milli Eğitim Sistemi ve Mevzuat (2. tur, 527–638):** Türk Milli Eğitim Sistemi 527 (KT 541), T.C. Anayasası 543 (KT 571), 1739 sayılı MEB Temel Kanunu 579 (KT 595), 222 sayılı İlköğretim ve Eğitim Kanunu 603 (KT 613), 7528 sayılı Öğretmenlik Mesleği Kanunu 619 (KT 638).

**Dikkat:** Basılı sayfa numaraları 638'e kadar çıkıyor ama PDF 622 sayfa. **Basılı sayfa ↔ PDF sayfa eşlemesi doğrusal olmayabilir.** Aşama 0'da birkaç noktadan örnekleyerek eşlemeyi kalibre et ve tablo olarak kaydet. Tahmin etme.

## 4. Okuma (OCR) yöntemi

- Ortamda Tesseract varsa `tur` dil paketi var mı kontrol et. İngilizce modelle Türkçe okuma ç, ğ, ı, ö, ş, ü harflerini bozar; kullanma.
- Önerilen yol: sayfaları `pdftoppm -r 150` (yatay KITAP için 130–150 yeterli) ile görsele çevir ve **görsel okuma yeteneğin (vision) ile sayfa sayfa, birden çok alt ajanla paralel** oku. Türkçe karakterleri doğru koru.
- Tablo, şema ve kutuları (özellikle kavram karşılaştırma tabloları, kuramcı–kuram eşleştirmeleri) satır/sütun yapısını koruyarak Markdown tabloya çevir.
- Her çıktı dosyasının başına kaynak (KITAP/SB/…), PDF sayfa aralığı ve **güven notu** yaz. Okuyamadığın veya emin olmadığın yeri uydurma; `[OKUNAMADI: …]` ile işaretle.
- Ham okuma çıktılarını **`ham/egitim-bilimleri/`** klasörüne yaz ve **bu klasörü `.gitignore`'a ekle** (kitap metni depoya girmesin). Depoya yalnızca üretilen koç içeriği girer.
- Büyük ham görselleri (png/jpg) depoya koyma; geçici klasörde tut ve işin sonunda temizle.

## 5. İçerik ilkeleri

- **Anlatım ve özet özgün yazılır**, kitabı kopyalamaz: kitaptaki bilgiyi kavramsal olarak doğru ve eksiksiz, ama kendi cümlelerinle, öğrenci için sade yaz. (Matematik koçu da böyle yazıldı; tutarlı kal.)
- **Kitapta olmayan bilgi ekleme.** Kitap bir şeyi hatalı veriyorsa düzeltme; `[KITAP HATASI?]` notuyla işaretle, kullanıcıya sor.
- Her konu için "**karıştırılan kavramlar**" çıkar (ör. davranışçı ↔ bilişsel kuram eşleştirmeleri, Bloom/Dave/Krathwohl sınıflamaları, formal/informal/non-formal eğitim, ölçme düzeyleri). Sınavda en çok bu karışıklıklar soruluyor; yanlış şıkları buna bağlayacağız.
- **Sorular** KITAP konu testlerinden, SB'den ve DENEME'den alınabilir (kullanıcı kişisel kullanım için izin verdi). Her soru için: kök, şıklar, doğru şık, kısa gerekçe, **hangi konu/alt kavram**, **her yanlış şıkkın hangi yanılgıya karşılık geldiği**, kaynak (`kaynak`, `sayfa`).
- **Cevap anahtarı doğrulaması zorunlu.** Çözümü kaynakta varsa karşılaştır. Çözüm yoksa soruyu kendin çöz ve kitabın konu anlatımıyla doğrula. Çelişki veya belirsizlik varsa soruyu `dogrulanmadi: true` işaretle ve kullanıcıya sun; doğrulanmamış soru koçta gösterilmez.
- Aynı soru kaynaklar arasında tekrar ediyorsa tek kayıt tut.

## 6. Veri şeması

Önce mevcut konu şemasının (`id, ad, onkosullar, ozet, anlatim[], calisilmisOrnekler[], ipucu, yanilgilar[], sorular[]`) sözel ders için yeterli olup olmadığına bak. Gereken en küçük genişletmeyi öner (örn. `ders` alanı, `kavramlar[]`, `konuTesti`, `uniteTesti`, `deneme` bağlantıları, `kaynak` alanı). Şema değişikliğini **önce kullanıcıya göster**, sonra uygula; `validate.js`'e karşılık gelen denetimleri ve testleri ekle (kırık ön koşul, yanılgısı olmayan şık, kaynağı olmayan soru, doğru şıkkı olmayan soru, doğrulanmamış soru).

Matematik verisinden ayrı tut: `koc/content-eb/` (veya benzeri) + ayrı üretilen veri dosyası. PWA çevrimdışı çalışmalı; veri boyutu büyüyorsa tembel yükleme + `sw.js` önbellek sürümünü artırma düşün.

## 7. Aşamalar

### Aşama 0 — Keşif (hiçbir kalıcı dosya değiştirmeden)
1. Bölüm 2'deki dosyaları oku; mimariyi 15 satırda özetle.
2. Basılı sayfa ↔ PDF sayfa eşlemesini kalibre et (KITAP, SB, DENEME, MEVZUAT-CS için ayrı ayrı).
3. OCR yöntemini seç (Bölüm 4), 3 örnek sayfayla dene, kaliteyi raporla.
4. Önerdiğin şema genişletmesini ve uygulama planını yaz.
5. **DUR ve kullanıcıya rapor ver.** Plan onaylanmadan kod yazma.

### Aşama 1 — Pilot (3 konu, uçtan uca)
- Kullanıcıyla onaylanan 3 konu: **Eğitimin Temelleri, Gelişim Psikolojisi, Ölçme ve Değerlendirme** (farklı türde içerik: kavramsal, kuramcı-eşleştirmeli, hesaplamalı).
- Okuma → ham metin → koç JSON'u → doğrulama → arayüzde çalışan koç ekranı. Konu anlatımı, konu testi, yanılgıya göre geri dönüş çalışmalı.
- Sınama: `node koc/test-all.js` tümü geçmeli; tarayıcıda elle dene.
- **DUR ve kullanıcıya göster.**

### Aşama 2 — Eğitimin Temelleri'nin tamamı (13 ders)
- Pilot onaylandıktan sonra kalan dersleri **paralel alt ajanlarla** işle (her ders ayrı ajan; ortak şema ve doğrulayıcıyı kullanır).
- Ders başına: konu anlatımı + kavram karışıklıkları + konu testleri + SB'den ilgili sorular + **ünite sonu testi**.
- 5 DENEME'yi **deneme modülü** olarak ekle (süreli, sonunda konu bazlı analiz: hangi derste kaç yanlış, hangi yanılgı).
- Aralıklı tekrar: zayıf kavramlar mevcut `srs.js` ile bağlanır.
- **DUR ve kullanıcıya rapor ver** (kaç konu, kaç soru, kaç soru doğrulanmadı, açık sorular).

### Aşama 3 — Mevzuat (yalnızca kullanıcı isterse)
KITAP 527–638 ve MEVZUAT-CS. Mevzuatta madde numaraları ve sayılar kritik: her rakamı kaynakla iki kez doğrula.

## 8. Çalışma kuralları

- Ayrı bir dalda çalış: `feat/egitim-bilimleri-kocu`. `main`'e doğrudan push yok; birleştirme kullanıcıya ait.
- Küçük, anlamlı commit'ler. Commit mesajları Türkçe veya mevcut stile uygun.
- Mevcut matematik içeriğine ve `quiz-*.js` dosyalarına dokunma.
- İlerleme günlüğü tut: `docs/koc/egitim-bilimleri-ilerleme.md` (hangi sayfalar okundu, hangi konular bitti, açık sorular).
- Emin olmadığında **tahmin etme, sor**. Kullanıcıya soracakların tek mesajda, en önemlisi başta olacak şekilde toplansın.
- Rapor dili Türkçe, kısa ve net; yapılanı değil sonucu ve karar bekleyenleri yaz.

## 9. Tamamlanma ölçütü (her aşama için)

- Tüm testler yeşil, matematik koçu bozulmamış.
- Her soru kaynak ve doğrulama bilgisi taşıyor; doğrulanmamış soru kullanıcıya gösterilmiyor.
- `validate.js` temiz.
- Çevrimdışı açılış çalışıyor (service worker önbelleği güncel).
- Raporda "ne yaptım, neyi doğruladım, neyi doğrulayamadım" açıkça yazıyor.
