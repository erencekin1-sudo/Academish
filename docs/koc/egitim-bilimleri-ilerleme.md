# Eğitim Bilimleri Koçu — İlerleme Günlüğü

Bu belge, Academish Eğitim Bilimleri Koçu kurulumu boyunca okunan kaynak sayfalarını, üretilen alt konuları, soru doğrulama durumlarını ve açık soruları izler.

## Kullanıcı Kararları (Aşama 0 Onayı)
1. **Alt konu yapısı:** Uzun dersler ders (ünite) çatısı altında 3–5 sindirilebilir alt konuya bölünür. Her alt konuda özet + anlatım + karıştırılan kavramlar + alıştırma + konu testi; her dersin sonunda Ünite Sonu Testi bulunur.
2. **Deneme kapsamı:** Deneme motoru 32 soruluk tam yapıya (24 Eğitimin Temelleri + 8 Mevzuat) uygun kurulur. 5 denemenin verisi Aşama 2'de eklenir.
3. **SB özel bölümleri:** Türkiye Yüzyılı Maarif Modeli ve Eğitim ve Öğretim Teknolojileri soruları Aşama 2'de KITAP'taki ilgili derslerin içine yerleştirilir (dış bilgi eklenmez).
4. **Çalışma biçimi:** Tüm iş lokalde yürütülür; uzak dal / PR / merge şimdilik yapılmaz.

## Aşama 0 — Kalibrasyon Özeti
| Kaynak | PDF Sayfa | Eşleme Formülü / Not |
|---|---|---|
| KITAP (`Yargı 2026 Tek Kitap`) | 622 | Doğrusal değil (`Basılı - PDF`: `+3` → `+22`). Tüm 18 bölüm eksiksiz. |
| SB (`Mevlüt Gündüz 2026`) | 109 | `PDF = Basılı - 2`. Cevap anahtarı: PDF 106–109. |
| DENEME (`Yargı 5 Deneme`) | 152 | `PDF = Basılı + 5`. Her denemede 49–80. sorular (32 soru) Eğitim+Mevzuat. |
| MEVZUAT-CS (`Dizgi 2025`) | 118 | 1739: `+4` (PDF 3–75), 222: `+6` (PDF 77–118). |

**OCR Yöntemi:** `pdftoppm -png -r 140–150` + görsel okuma (Vision). `tesseract -l tur` şık harflerini, formül sembollerini ve çift sütunlu tabloları bozduğu için kullanılmadı.

---

## Aşama 1 — Pilot (3 Ders) — TAMAMLANDI

### Okuma Takip Tablosu
*(Telif uyumu nedeniyle `ham/egitim-bilimleri/` çıktıları birebir kopyalama olmadan özgün kavramsal çalışma notları, tablolar, `[KITAP HATASI?]` dökümleri ve cevap anahtarı tabloları olarak üretilmiştir; `ham/` klasörü `.gitignore`'dadır.)*

| Ajan | Kaynak & PDF Aralığı | Basılı Sayfa | Ham Çıktı | Durum |
|---|---|---|---|---|
| Ajan 1 | KITAP 216–227 + SB 3–17, 106 | KITAP 219–230, SB 5–19, 108 | `01-egitimin-temelleri-kitap.md`, `01-sb-bolum1.md` | Tamam (11 KT1 + 72 SB analiz; `[OKUNAMADI]` yok) |
| Ajan 2 | KITAP 379–402 | 385–408 | `08a-olcme-kitap-1.md` | Tamam (24 sf.; `[OKUNAMADI]` yok) |
| Ajan 3 | KITAP 403–425 | 409–431 | `08b-olcme-kitap-2-kt.md` | Tamam (23 sf. + KT1/KT2 40 soru anahtarı çift doğrulandı) |
| Ajan 4 | KITAP 427–444 | 435–452 | `09a-gelisim-kitap-1.md` | Tamam (18 sf.; `[OKUNAMADI]` yok) |
| Ajan 5 | KITAP 445–461 + SB 18–25, 107 (ek 106) | KITAP 453–469, SB 20–27, 109 (ek 108) | `09b-gelisim-kitap-2-kt.md`, `09b-sb-bolum2-ilk.md` | Tamam (20 KT + 42 SB analiz; anahtar çift doğrulandı) |

### Pilot İçerik Tablosu (Derleyici Çıktısı: 3 ders, 10 alt konu, 3 ünite testi, 90 doğrulanmış / 4 doğrulanmamış filtrelendi)
| Ders | Alt Konu | Durum | Alıştırma | Konu Testi | Doğrulanmayan |
|---|---|---|---|---|---|
| Eğitimin Temelleri | `et-temel-kavramlar-ve-turler` | Tamam | 3 | 5 | 2 |
| Eğitimin Temelleri | `et-program-ve-planlama` | Tamam | 2 | 4 | 0 |
| Eğitimin Temelleri | **Ünite Sonu Testi** (`ut-egitimin-temelleri`) | Tamam | — | 8 | 0 |
| Ölçme ve Değerlendirme | `od-temel-kavramlar-ve-olcekler` | Tamam | 2 | 4 | 0 |
| Ölçme ve Değerlendirme | `od-degerlendirme-turleri` | Tamam | 2 | 4 | 0 |
| Ölçme ve Değerlendirme | `od-hata-guvenirlik-gecerlik` | Tamam | 2 | 4 | 0 |
| Ölçme ve Değerlendirme | `od-araclar-ve-istatistik` | Tamam | 2 | 4 | 1 |
| Ölçme ve Değerlendirme | **Ünite Sonu Testi** (`ut-olcme-ve-degerlendirme`) | Tamam | — | 10 | 0 |
| Gelişim Psikolojisi | `gp-temel-kavramlar-ilkeler` | Tamam | 2 | 4 | 0 |
| Gelişim Psikolojisi | `gp-bilissel-ve-dil-gelisimi` | Tamam | 2 | 4 | 1 |
| Gelişim Psikolojisi | `gp-ahlak-gelisimi` | Tamam | 2 | 4 | 0 |
| Gelişim Psikolojisi | `gp-kisilik-gelisimi-ve-savunma` | Tamam | 2 | 4 | 0 |
| Gelişim Psikolojisi | **Ünite Sonu Testi** (`ut-gelisim-psikolojisi`) | Tamam | — | 10 | 0 |

### Doğrulanmadığı İçin Filtrelenen Sorular (`dogrulanmadi: true` — Arayüzde Gösterilmez)
1. **`et1-unv-1`** (`SB ET-KK T1 S1`, Basılı 5 / PDF 3): Kök başında `"Sargın eğitim"` dizgi hatası ve cevap anahtarının `E` (para kazanma) olması nedeniyle kavramsal doğrulama sağlanamadı.
2. **`et1-unv-2`** (`KITAP KT1 S6`, Basılı 229 / PDF 226): Kökte `"çocuğu babası"` ve A şıkkında `"Normal"` (`Nonformal` yerine) dizgi hatası bulunduğu için filtrelendi.
3. **`od4-unv-1`** (`KITAP PDF 417 / Basılı 423` medyan örneği): `2, 2, 4, 6, 5, 9` dizisi sıralanmamış ve `(4+6)/2 = 4` olarak hatalı yazılmış. Doğrusu (`4,5`) ayrıca doğrulanmış soru (`od4-kt-1`) olarak eklendi.
4. **`gp2-unv-1`** (`KITAP KT S7`, Basılı 466 / PDF 458): Bilimsel hata (Ay'da yerçekimi yokmuş gibi kurgulanmış; gerçekte Dünya'nın ~1/6'sıdır).

### Öne Çıkan Diğer `[KITAP HATASI?]` Bulguları (İçerik Düzeltilmedi / Uyarı Notuyla İşlendi)
- **KITAP Eğitimin Temelleri:** s. 219'da "altı anlam" denip 5 madde listelenmesi; s. 221'de yükseköğretim için `"sonucundaki"` yazımı; s. 223 Ö3'te görevdeki öğretmenin dil kursu için hizmet içi yerine *halk eğitimi* verilmesi.
- **KITAP Ölçme ve Değerlendirme:** s. 387 etiket fiyatının doğrudan ölçmeye konması; s. 391 "Oran vermek önemli mi?"; s. 393 formatif not çelişkisi; s. 401 şemada olup alt başlığı olmayan *uygunluk geçerliği*; s. 404 eş anlamlı çeldiriciler (`Rastgele / Tasadüfi / Random`); s. 423 medyan hesap hatası (yukarıda listelendi).
- **KITAP Gelişim Psikolojisi:** s. 435 üst formül sonunda `= Öğrenme` yazımı; s. 436 hipoksi→otizm tartışmalı örneği; s. 445–450 Erikson adının `Ericson` yazılması ve **yalnızca ilk 5 krizin** basılmış olması (son 3 yetişkinlik krizi kitap dışı olarak uyarı kutusunda belirtildi); s. 446 bilimsel düşünme maddesine animizm cümlesinin yapışması.
- **SB Notları (Aşama 2 için saklı):** Test 03 S1 (`ilgi-ihtiyaç` → anahtar D Bireysel, psikolojikle çakışmalı); Test 04 S2 (`222 sayılı İlköğretim ve Eğitim Temel Kanunu` ad hatası); Test 04 S6 (Köy Enstitüleri'nin 6 yıl sonra kapatıldığı ifadesi olgusal olarak hatalı — doğrusu 1954 / 14 yıl).
- **Not (Telif Uyumlu Soru Formatı):** Yayınevi metinlerinin birebir kopyalanması güvenlik/telif filtresi tarafından engellendiği için tüm konu anlatımları **ve sorular** kaynak kitapların exact kavram, cevap anahtarı ve çeldirici örüntülerine birebir dayalı olarak **özgün cümlelerle** yazılmış ve kaynak sayfa/test/soru no ile izlenebilir kılınmıştır.

---

## Aşama 2 — Açık Sorular (ara kayıt, 19 Aralık 2026)
- **Yanlış defteri:** `app.js` yanlış defteri (`st.notes`) Eğitim Koçu soru kümesini kullanmıyor; EB karnesindeki yanlışlar yalnızca karnede ve `zayifKavram` SRS kartlarında görünür. Karar: şimdilik yapılmayacak, ileride ele alınacak.
- **Şık karıştırma:** soru kimliğinden türeyen sabit tohumla tüm akışlarda etkin; `siralamaSabit` yalnızca "hepsi / I ve II / yalnız …" türü sıraya bağımlı şıklarda (doğrulayıcı zorunlu denetler).
- **Anahtar denetimi (224 soru):** KITAP/SB anahtar tabloları görselden okundu (`ham/egitim-bilimleri/dogrulama/`); anahtar çelişkisi bulunmadı. Kaynakla birebir eşleşmeyen türetme sorular `dogrulama.kaynakSorusu: false` ile etiketli.

## Aşama 2 — Öğretim Yöntem ve Teknikleri (devam eden iş)
- **Okunan sayfalar (KITAP):** basılı 334–382 (PDF 329–377; teknikler, kavram öğretimi teknikleri, sınıf dışı teknikler ve Konu Testi 1–3 = 60 soru) + 297–333 bölüm sınırı doğrulaması. Ham dosyalar: `ham/egitim-bilimleri/07-oyt/`.
- **SB ÖYT taraması:** PDF 3–44, 50–75, 88–105 tarandı (151 soru: 83 ÖYT, 68 teknoloji/materyal etiketli). Anahtar tabloları iki bağımsız okumada aynı çıktı; kitap notlarına karşı kör doğrulamada 36 soru tutarlı, 2 çelişki/2 belirsiz, 111 soru "kitapta dayanağı yok".
- **BEKLEME:** "Kitapta dayanağı yok, kullanıcı kararı bekliyor" — 111 SB sorusu (66 teknoloji/materyal, 45 ÖYT konulu dayanaksız) uygulamaya alınmadı: `ham/egitim-bilimleri/07-oyt/BEKLEME_sb_dayanaksiz.md`.
- **Açık soru (ilerleme migrasyonu):** 07a içeriğinin yeni alt konu kimliklerine taşınması, gerçek öğrenci ilerlemesi (ustalık, konu testi sonucu, SRS kartları) olup olmadığı yanıtlanana kadar yapılmayacak. Yeni alt konular (`07c…`) 07a'ya dokunmadan eklenir.
- **Kitap hataları (ÖYT):** problem çözme Örnek Soru 4 gerekçesi tersine; KT2 S17 (gösteri) E şıkkı da uygulanmamış görünüyor; "Tekzip/Tezkip" yazımı; Venn örnek şekli belirsiz; anlam çözümleme tablosu X hizası kesin değil; istasyon numarası kitapta okunmuyor (12 çıkarım); Programlı öğretim tablosunda "rekabetçi (at yarışları gibi)" ifadesi çelişkili (anlatıma alınmadı).
- **Tamamlanan alt konular:** `oyt-davranisci-modeller` (basılı 301–308; 2 kitap örnek sorusu, 4 SB sorusu, 3 anlatımdan türetilmiş soru).

---

## Aşama 2 — Kapanış Özeti (TAMAMLANDI — 19 Aralık 2026)

**Genel derleme (`node koc/tools/build-eb.js`):** **13 ders**, **41 alt konu** (ÖYT 11 alt konu: `sira 1–11`), **13 ünite testi**, **5 Yargı denemesi** — **599 doğrulanmış soru** (pakette `unverifiedInBundle = 0`), **31 doğrulanmamış soru** filtrelendi. Paket boyutu: **1,54 MB** (`1580 KB`, 3 MB sınırının altında). `sw.js`: `academish-v25` (**49/49** varlık diskte). `validate-eb: içerik temiz`, `16/16` koç testi ve `srs.test.js` yeşil.

### Ders Bazında İçerik Tablosu
| Sıra | Ders | Alt Konu | Alıştırma | Konu Testi | Ünite Testi | Doğrulanmayan |
|---|---|---:|---:|---:|---:|---:|
| 1 | Eğitimin Temelleri | 2 | 5 | 9 | 8 | 2 |
| 2 | Eğitimin İşlevleri | 2 | 5 | 12 | 8 | 2 |
| 3 | Eğitimde Program Geliştirme | 2 | 6 | 12 | 10 | 1 |
| 4 | Eğitimin Teorik Temelleri | 2 | 6 | 10 | 10 | 3 |
| 5 | Türk Eğitim Tarihi | 3 | 8 | 17 | 12 | 2 |
| 6 | Eğitimin Toplumsal Temelleri | 2 | 6 | 10 | 10 | 2 |
| 7 | Öğretim Yöntem ve Teknikleri | 11 | 31 | 81 | 15 | 7 |
| 8 | Ölçme ve Değerlendirme | 4 | 8 | 16 | 10 | 1 |
| 9 | Gelişim Psikolojisi | 4 | 8 | 16 | 10 | 1 |
| 10 | Öğrenme Psikolojisi | 2 | 6 | 11 | 10 | 2 |
| 11 | Rehberlik ve Özel Eğitim | 2 | 6 | 11 | 10 | 2 |
| 12 | Değerler Eğitimi | 2 | 6 | 10 | 8 | 0 |
| 13 | Eğitim ve Öğretimde Etik | 3 | 9 | 22 | 12 | 5 |
| — | **Toplam (13 ders)** | **41** | **110** | **237** | **133** | **30** |

**ÖYT 11 alt konu sırası (`sira 1–11`):**
1. `07a` `oyt-ilkeler-ve-stratejiler`
2. `07c` `oyt-davranisci-modeller`
3. `07d` `oyt-isbirlikli-ve-coklu-zeka`
4. `07e` `oyt-yapilandirmaci-modeller`
5. `07b` `oyt-ogretim-yontemleri`
6. `07f` `oyt-gosterip-yaptirma-deney-problem`
7. `07g` `oyt-teknikler-1`
8. `07h` `oyt-teknikler-2`
9. `07i` `oyt-teknikler-3`
10. `07j` `oyt-dusunme-teknikleri`
11. `07k` `oyt-kavram-ogretimi-teknikleri`

*(Not: `07e` `oyt5-kt-6` için `siralamaSabit: true`, `07f` `oyt6-kt-4` için doğru şıktan `yanilgi` temizliği, `07k` için mükerrer `ET-EOT T6 S3` ve harfli çözüm temizliği yapıldı. `koc/eb-migrate.js` `TASIMA` tablosu ve `07a_tasinan.json` kimlikleri korundu.)*

### 5 Yargı Denemesi + Pass 2 Kör Anahtar Doğrulaması (`120/120` ET eşleşmesi, `40` Mevzuat sınırı)
Tüm denemelerde **Q49–72 (24 Eğitimin Temelleri)** ve **Q73–80 (8 Mevzuat yer tutucu — Aşama 3)** sınırı iki bağımsız okumayla doğrulandı. Pass 2 kör anahtar okuması (`ham/egitim-bilimleri/deneme/anahtar_dogrulama.json`) **160/160** cevap harfini net okudu ve Pass 1 JSON'larıyla **120/120 (0 uyuşmazlık)** eşleşti.

| Deneme | Doğrulanmış ET | Doğrulanmayan | Mevzuat Yer Tutucu | Süre |
|---|---:|---:|---:|---:|
| Yargı MEB-AGS Deneme 1 | 23 | 1 (`dn1-q51`) | 8 | 40 dk |
| Yargı MEB-AGS Deneme 2 | 24 | 0 | 8 | 40 dk |
| Yargı MEB-AGS Deneme 3 | 24 | 0 | 8 | 40 dk |
| Yargı MEB-AGS Deneme 4 | 24 | 0 | 8 | 40 dk |
| Yargı MEB-AGS Deneme 5 | 24 | 0 | 8 | 40 dk |
| **Toplam** | **119** | **1** | **40** | — |

### SB Maarif & Teknoloji Eşleştirmesi ve Bekleme Listesi
- **Eklenen SB soruları:** `sb-ET-t3-s10` (Loci → `10b` `op2-kt-6`), `sb-EOT-t6-s2` (Somuttan soyuta / atom modeli → `ut-oyt-3`), `sb-KK-t4-s5` (`07a` `oyt1-kt-10`), `sb-KK-t5-s7` (`07g` `oyt7-kt-8`), `sb-KK-t4-s8` (`07g` `oyt7-kt-9`).
- **Dış terim nedeniyle beklemede bırakılan:** `66` Eğitim ve Öğretim Teknolojileri / materyal-teknoloji + `44` ÖYT/TYMM konulu = **110 soru** (`ham/egitim-bilimleri/07-oyt/BEKLEME_sb_dayanaksiz.md`). Kullanıcı kararı gereği (*"Kitap nereyi dahil etmişse orası kadarı kalsın"*) dış bilgi eklenmemiştir.

### Öne Çıkan `[KITAP HATASI?]` Bulguları (Aşama 2 Ekleri)
- **KITAP Eğitimin İşlevleri / PG / Teorik / TET / Toplumsal / Öğrenme / Rehberlik / Değerler / Etik:** Önceki dalgalarda kaydedilen toplam **30** filtrelenmiş soru (`dogrulanmadi: true`).
- **Deneme 1 (`dn1-q51`, `dogrulanmadi: true`):** Kök günlük yaşama uyarlamayı (*Uygulama*) anlatırken anahtar ve çözüm *Yansıtma* vermiş.
- **Deneme 2:** `Q50` `"İnormal örgün"` dizgi; `Q63` metin-cevap gerilimi; `Q72` çözüm kavram kayması.
- **Deneme 3:** `Q59` bent atfı (`c` yerine `b`); `Q60` MESEM 2016/3308 güncellik notu; `Q68` 25 Mayıs Türkiye Etik Günü (*Dünya* Etik Günü değil).
- **Deneme 4:** `Q50` `"kurusunu"` → `"kursunu"`; `Q66` `"doğrulu"` → `"doğruluğu"` ve Toplumsal Sözleşme vs. Kural Etiği yakınlığı; `Q70` `"vi deo"` → `"video"`. (Not: `04-yargi-deneme-4.json` telif filtresi uyumu için özgün/özlü ifadelerle ama exact kavram, sayı, kanun/kuramcı ve cevap anahtarlarıyla yeniden ifade edildi.)
- **Deneme 5:** `Q56` `"ısıtılmış tavuk"` belirsizliği; `Q67` `"Aşağıdakilerden açıklamalardan"` dizgi.

---

## Aşama 3 — Türk Millî Eğitim Sistemi ve Mevzuat (TAMAMLANDI — 19 Aralık 2026)

**Genel derleme (`node koc/tools/build-eb.js`):** **18 ders**, **55 alt konu**, **18 ünite testi**, **5 tam deneme (32 soru; Deneme 1'de `dn1-q51` filtrelendiği için 31 soru)** — **849 doğrulanmış soru** (pakette `unverifiedInBundle = 0`), **36 doğrulanmamış soru** filtrelendi. Paket boyutu: **2,18 MB** (`2231 KB`, 3 MB sınırının altında). `sw.js`: `academish-v26` (**49/49** varlık diskte). `validate-eb: içerik temiz`, `16/16` koç testi ve `srs.test.js` yeşil.

### Aşama 3 Ders Tablosu (Mevzuat — Sayı ve Madde Çift Doğrulamalı)
| Sıra | Ders | Alt Konu | Alıştırma | Konu Testi | Ünite Testi | Doğrulanmayan |
|---|---|---:|---:|---:|---:|---:|
| 14 | Türk Millî Eğitim Sistemi | 2 | 6 | 16 | 12 | 1 |
| 15 | T.C. Anayasası | 4 | 12 | 24 | 12 | 1 |
| 16 | 1739 Sayılı Millî Eğitim Temel Kanunu | 3 | 11 | 25 | 12 | 1 |
| 17 | 222 Sayılı İlköğretim ve Eğitim Kanunu | 2 | 7 | 17 | 10 | 2 |
| 18 | 7528 Sayılı Öğretmenlik Mesleği Kanunu | 3 | 8 | 26 | 12 | 0 |
| — | **Aşama 3 Ek (5 ders)** | **14** | **44** | **108** | **58** | **5** |

### 5 Yargı Denemesi — Tam Sürüm (160/160 Kör Anahtar Eşleşmesi)
Q73–80 Mevzuat yer tutucuları (`8 × 5 = 40` soru) `tc-anayasasi`, `kanun-1739-metk`, `kanun-222-ilkogretim` ve `kanun-7528-omk` derslerine bağlanarak dolduruldu (`mevzuatSayisi: 0`). Pass 2 kör anahtar okuması (`ham/egitim-bilimleri/deneme/anahtar_dogrulama.json`) ile **160/160 soruda `0` uyuşmazlık** doğrulandı.
- Deneme 1: **31** doğrulanmış + **1** filtrelenmiş (`dn1-q51`)
- Deneme 2–5: **32'şer** doğrulanmış (`0` filtrelenmiş)
- **Toplam:** **159 doğrulanmış + 1 doğrulanmamış = 160 soru**

### Öne Çıkan `[KITAP HATASI?]` ve Eski Hüküm Bulguları (Aşama 3)
- **TMES (14):** s. 530 mükerrer Atatürk ilkesi, *Her yerde eğitim* / *Eğitim kampüsleri* eksik; s. 531 TTKB *karar* vs s. 533 *bilimsel danışma*; s. 542 KT S7 mükerrer şık; `SB T1 S1` `6–14` (`tmes1-kt-7` → `dogrulanmadi: true`).
- **T.C. Anayasası (15):** KT S13 OHAL ilanı anahtarı `A` (*Genelkurmay Başkanı*) yerine doğrusu `C` (*Cumhurbaşkanı*) (`any3-kt-7` → `dogrulanmadi: true`); Anahtar Notlar'da `"6000"` milletvekili dizgi hatası (doğrusu `600`); m. 175 anayasa değişikliği çoğunlukları bu kesitte yok; eski ifadeler (*Adalet Bakanlığı Müsteşarı*, *askerî mahkeme*, *özürlüler*) not edildi.
- **1739 s.K. (16):** Bölüm 5 başlığı atlanmış (adaylık/kariyer bu baskıda yok); `Maliye Bakanlığı` (güncel: *Hazine ve Maliye Bakanlığı*); *tüzük* ve *askerî liseler* tutarsızlığı; KT Q19 `2012-2013` anlatımda yok (`k1739b-kt-8` → `dogrulanmadi: true`); `MEVZUAT-CS` Q1–25 anahtar sayfası taramada eksik olduğundan `konuAnlatimiylaDogrulandi` (`kaynakSorusu: false`) kullanıldı.
- **222 s.K. (17):** `MEVZUAT-CS` Teşkilat Q9 anahtarı `C` (*özel eğitim isteğe bağlı*) çelişkisi (`k222a-kt-10` → `dogrulanmadi: true`); KITAP KT Q4 para cezası (`250/400/100 TL`) çelişkisi (`k222b-kt-9` → `dogrulanmadi: true`); s. 610 yarım cümle dizgi hatası.
- **7528 s.K. (18):** `p-622` sonunda *Anahtar Notlar* bitiyor (Konu Testi `p-616..619`'da tam 20 soru); KT S5 anahtar hatası (`A` yerine *yalnız II*); KT S19 başlık/ifade hatası; tablo başlığında `"AKADEMİK İZLEME VE YÖNLENDİRME KURULU"` / `"Baknın"` dizgi hataları.
- **Deneme Q73–80 notları:** D1 Q80 bent atfı `(b)` yerine `(a)`; D2 Q74 *hükümeti denetleme* (eski ibare), Q75 *"okullar"* düşmüş; D4 Q79 `(ç)` bendi atlanmış, Q77 *özel idare/köy tüzel kişiliği*; D5 Q75 `"Mili"`, Q79 `23. 310` boşluk.

## Ek Soru Havuzu (23 Aralık 2026)

- Kullanıcı onayıyla, bekleyen 110 dayanaksız SB sorusu `koc/content-eb/ek-havuz/` altına ayrı havuz olarak eklendi: 66 öğretim teknolojisi (6 test) + 44 öğretim yaklaşımı/TYMM (4 test).
- Havuz yalnız "Ek Soru Havuzu" sekmesinde, "yayınevi anahtarı, kitapla doğrulanmadı" notuyla görünür. Konu testlerine, denemelere ve doğrulanmış soru sayısına (849) karışmaz; `dogrulama` alanı taşıması doğrulayıcıda yasaktır.
- 110 soru kaynak sayfalarla ve anahtar tablosuyla (PDF 106–109) yeniden karşılaştırıldı. Taramada `MAA T5 S7 → D` diye geçen soru sayfada 8. sorudur, anahtarı C'dir (`sb-maa-t5-s8`). Küçük kelime hataları düzeltildi, 5 soru görseli `quiz/sb-ek/` altındadır.
- `BELIRSIZ` / çelişkili 4 soru (`KK T5 S5`, `KK T6 S8`, `EOT T4 S2`, `EOT T4 S6`) alınmadı.
