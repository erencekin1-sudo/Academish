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
- **SB ÖYT taraması:** PDF 3–44, 50–75, 88–105 tarandı (151 soru: 104 ÖYT, 47 EOT/diğer etiketli, ÖYT etiketli 4 EOT sayfası dahil). Anahtar tabloları iki bağımsız okumada aynı çıktı; kitap notlarına karşı kör doğrulamada 36 soru tutarlı, 2 çelişki/2 belirsiz, 111 soru "kitapta dayanağı yok".
- **BEKLEME:** "Kitapta dayanağı yok, kullanıcı kararı bekliyor" — 111 SB sorusu (66 teknoloji/materyal, 45 ÖYT konulu dayanaksız) uygulamaya alınmadı: `ham/egitim-bilimleri/07-oyt/BEKLEME_sb_dayanaksiz.md`.
- **Açık soru (ilerleme migrasyonu):** 07a içeriğinin yeni alt konu kimliklerine taşınması, gerçek öğrenci ilerlemesi (ustalık, konu testi sonucu, SRS kartları) olup olmadığı yanıtlanana kadar yapılmayacak. Yeni alt konular (`07c…`) 07a'ya dokunmadan eklenir.
- **Kitap hataları (ÖYT):** problem çözme Örnek Soru 4 gerekçesi tersine; KT2 S17 (gösteri) E şıkkı da uygulanmamış görünüyor; "Tekzip/Tezkip" yazımı; Venn örnek şekli belirsiz; anlam çözümleme tablosu X hizası kesin değil; istasyon numarası kitapta okunmuyor (12 çıkarım); Programlı öğretim tablosunda "rekabetçi (at yarışları gibi)" ifadesi çelişkili (anlatıma alınmadı).
- **Tamamlanan alt konular:** `oyt-davranisci-modeller` (basılı 301–308; 2 kitap örnek sorusu, 4 SB sorusu, 3 anlatımdan türetilmiş soru).
