# Matematik Koçu — müfredat ve ön koşul haritası

Bu belge, koçun öğreteceği konuların sırasını ve ön koşul ilişkilerini gösterir. Konu listesi kullanıcının verdiği KPSS Matematik ders notlarının
içindekiler sayfasından alındı; kitabın anlatımı, örnekleri ve soruları bu depoya **kopyalanmaz**. Koçun içeriği (anlatım, ipucu, yanılgı hatırlatması,
şablonlu sorular) özgün olarak yazılır. Matematiksel kurallar ve yöntemler telif konusu değildir.

Durum: **Ünite 1–13 yazıldı** (40 konu, `koc/content/`). Kalan ünitelerin ön koşulları, içerik yazılırken kesinleştirilir; aşağıdaki tablo o zamana kadar taslaktır.

| Ünite | Kapsam | Konu sayısı | Dosyalar |
|-------|--------|-------------|----------|
| 1 | Temel İşlemler | 10 | `01*.json` |
| 2 | Temel Kavramlar | 3 | `02`, `03`, `04` |
| 3 | Sayıların Çözümlenmesi | 4 | `05*.json` (faktöriyel dâhil) |
| 4 | Doğal Sayılarda Bölme ve Bölünebilme | 5 | `06`–`10` |
| 5 | Asal Çarpanlara Ayırma, EBOB - EKOK | 2 | `11*.json` |
| 6 | Rasyonel Sayılar | 2 | `12*.json` |
| 7 | Birinci Dereceden Denklemler | 2 | `13*.json` |
| 8 | Basit Eşitsizlikler | 2 | `14*.json` |
| 9 | Mutlak Değer | 2 | `15*.json` |
| 10 | Üslü Sayılar | 2 | `16*.json` |
| 11 | Köklü Sayılar | 2 | `17*.json` |
| 12 | Çarpanlara Ayırma | 2 | `18*.json` |
| 13 | Oran - Orantı | 2 | `19*.json` |
| 14–29 | — | henüz yok | — |

| # | Ünite | Ön koşul (taslak) | Hesaplamalı soru şablonu uygun mu? |
|---|-------|-------------------|------------------------------------|
| 1 | Temel İşlemler | — | Evet (tam sayı işlemleri, işlem sırası, üs) |
| 2 | Temel Kavramlar | 1 | Kısmen |
| 3 | Sayıların Çözümlenmesi | 1, 2 | Evet |
| 4 | Doğal Sayılarda Bölme ve Bölünebilme Kuralları | 2, 3 | Evet |
| 5 | Asal Çarpanlara Ayırma, EBOB - EKOK | 4 | Evet |
| 6 | Rasyonel Sayılar | 1, 5 | Evet (kesir aritmetiği motoru hazır) |
| 7 | Birinci Dereceden Denklemler | 1, 6 | Evet |
| 8 | Basit Eşitsizlikler | 7 | Evet |
| 9 | Mutlak Değer | 1, 8 | Evet |
| 10 | Üslü Sayılar | 1, 6 | Evet |
| 11 | Köklü Sayılar | 10 | Evet |
| 12 | Çarpanlara Ayırma | 1, 10 | Evet |
| 13 | Oran - Orantı | 6, 7 | Evet |
| 14 | Sayı - Kesir Problemleri | 6, 7 | Hayır (sözel) |
| 15 | Yaş Problemleri | 7 | Hayır (sözel) |
| 16 | İşçi Problemleri | 13 | Kısmen |
| 17 | Hareket Problemleri | 13 | Kısmen |
| 18 | Yüzde Problemleri | 6, 13 | Kısmen |
| 19 | Karışım Problemleri | 13, 18 | Hayır (sözel) |
| 20 | Grafik - Tablo Yorumlama Problemleri | 6, 18 | Hayır (görsel) |
| 21 | Mantıksal Muhakeme Problemleri | — | Hayır (sözel) |
| 22 | Kümeler | 2 | Kısmen |
| 23 | Fonksiyonlar | 7, 22 | Evet |
| 24 | İşlem - Modüler Aritmetik | 4, 23 | Evet |
| 25 | Permütasyon - Kombinasyon - Olasılık | 1, 22 | Evet |
| 26 | Açılar ve Üçgenler | 7 | Kısmen |
| 27 | Çokgenler ve Dörtgenler | 26 | Kısmen |
| 28 | Çember - Daire | 26, 27 | Kısmen |
| 29 | Analitik Geometri | 7, 23 | Evet |

## Önerilen işleme sırası

1. ~~Ünite 1 (Temel İşlemler)~~ — tamamlandı.
2. ~~Ünite 2-13~~ — tamamlandı (cebir; her ünitede bir hesaplamalı şablon).
3. Sıradaki: Ünite 14-21, problemler. Sözel içerik, elle yazılmış sorularla ve yanılgıya bağlı şıklarla.
4. Ünite 22-29: kümeler, fonksiyonlar, kombinatorik ve geometri.

## Ünite 1'den çıkan öğrenme hedefleri (özgün ifadeyle)

- Sayı doğrusunda pozitif ve negatif sayıların yeri.
- Aynı işaretli sayıları toplama; zıt işaretlilerde büyük olandan küçüğü çıkarıp büyüğün işaretini verme.
- Çarpma ve bölmede işaret kuralı (aynı işaret +, zıt işaret -).
- Üslü ifade: tabanın kendisiyle çarpılması; negatif tabanda çift/tek üs farkı; `-2^4` ile `(-2)^4` farkı.
- İşlem sırası: üs, parantez, çarpma/bölme, toplama/çıkarma.
- Terim kavramı, eşitlikte karşıya geçirme (işaret değişir), çarpmanın parantez içine dağılımı, ardışık işaretlerin sadeleştirilmesi.

Bilinen yanılgı adayları (koçta yanlış şıklara bağlanacak): işaret hatası (`-25 - 16` için `-9`), `-2^4` ile `(-2)^4` karıştırma,
işlem sırasını soldan sağa körlemesine uygulama, karşıya geçirirken işareti değiştirmeme, dağılımda işareti eksik dağıtma.
