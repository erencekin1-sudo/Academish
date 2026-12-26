# Academish

AGS çalışma uygulaması: günlük görevli 6 aylık plan, aralıklı tekrar (1-3-7 / SM-2), görsel soru bankaları, yanlış defteri ve kural tabanlı **Matematik Koçu**.
Sade JavaScript, derleme adımı ve sunucu yok; durum tarayıcıda `localStorage`'da tutulur. PWA olarak çevrimdışı çalışır (`sw.js`).

## Ekranlar

| Sekme | İçerik |
|-------|--------|
| Bugün | Günün görevleri ve tekrar kartları |
| Dersler | Ders/konu listesi, konu bazlı tekrar takibi (`data.js`) |
| Testler | Görsel soru bankaları (aşağıda) |
| Yanlış Defteri | Yanlış yapılan soruların tek cümlelik notları |
| Denemeler | Genel deneme sonuçları |
| Plan | 6 aylık yol haritası ve günlük görev motoru (`plan.js`) |
| Matematik Koçu | Konu anlatımı, şablonlu alıştırma ve ustalık takibi (`koc/`) |
| Eğitim Koçu | Eğitim Bilimleri ve Mevzuat alt konuları, ünite testleri, süreli denemeler ve ayrı etiketli Ek Soru Havuzu (`koc/eb-ui.js`) |

Ayrıca gündüz/gece tema düğmesi ve alt kısımda JSON yedek indirme/yükleme vardır.

## Soru bankaları

Soru görselleri `quiz/<banka>/<test>/` altında PNG (az sayıda WebP) olarak durur; sorular `quiz-data.js`, `quiz-mat.js`, `quiz-dilbilgisi.js` dosyalarında tanımlıdır.

| Banka | Test | Soru |
|-------|-----:|-----:|
| Tonguç Paragrafik | 40 | 600 |
| Yediiklim Paragraf Çıkmış Sorular | 26 | 609 |
| Limit Kronometre Paragraf Denemeleri | 27 | 720 |
| Benim Hocam Matematik (Çözümlü) | 120 | 783 |
| Yediiklim Atölye Matematik | 115 | 1258 |
| Pegem Ezberbozan Matematik | 114 | 1962 |
| Pegem Ezberbozan Dil Bilgisi | 21 | 412 |
| Türkçenin Kara Kutusu Dil Bilgisi (Çıkmış) | 43 | 447 |
| ÖSYM 2025 AGS GY-GK (`quiz-ags.js`; 4. soru anahtarda "?" → puanlanmaz) | 1 | 80 |

Görselleri bozuk olan testler verideki `"gizli":true` alanıyla ekrana gelmez (Pegem Dil Bilgisi 31; Kara Kutu 01, 05, 11, 21). Matematik bankalarının cevapları 27 Aralık 2026'da kitapların cevap anahtarlarıyla karşılaştırıldı; `plan.js` içindeki `bankaTasi` eski ilerlemeyi yeni sıraya taşır.

## İşlem kâğıdı

Matematik testlerinde, 2025 AGS sınavında ve Matematik Koçu sorularında "İşlem kâğıdı" düğmesi soruyu tam ekran bir çizim sayfasına taşır (`kagit.js`): kalem, silgi, geri al, temizle. Tek parmak çizer, iki parmak kaydırır; kalem algılanınca parmak ve avuç içi çizmez.
Çizimler soru başına tarayıcının IndexedDB'sinde (`academish-kagit`) saklanır; yalnızca o cihazda kalır, JSON yedeğine girmez.

Testler > Matematik ekranındaki düğme matematik görsellerini çevrimdışına indirir (yaklaşık 20 MB). Soru görselleri `academish-gorsel` önbelleğinde durur ve `CACHE` sürümü artınca silinmez.

## Matematik Koçu

Çalışma anında yapay zekâ kullanmayan, tamamen deterministik bir koç. Konu başına anlatım, çalışılmış örnek, ipucu merdiveni, yanılgı etiketleri ve tohumlu şablonlu sorular içerir.
Şu an Ünite 1–13 (40 konu) yazılıdır; ustalaşılan konu 1-3-7 takvimine, yanlış şık Yanlış Defteri'ne, tekrarlanan yanılgı karta dönüşür; harita: [`docs/koc/mufredat-haritasi.md`](docs/koc/mufredat-haritasi.md), tasarım: [`docs/superpowers/specs/2026-12-11-matematik-kocu-design.md`](docs/superpowers/specs/2026-12-11-matematik-kocu-design.md).

```
koc/
  engine/      saf fonksiyonlar: BigInt kesir, tohumlu rng, cevap denetimi, soru üretici, ustalık, koç durum makinesi
  templates/   hesaplamalı soru şablonları (11 adet; yeni şablon `index.html`, `sw.js` ve `koc/ui.js`'e de eklenir)
  content/     konu başına bir JSON (elle düzenlenen kaynak)
  tools/       validate.js (içerik doğrulayıcı), build.js (content/ → koc-data.js)
  vendor/      KaTeX (çevrimdışı matematik gösterimi)
  topic.js, topic-view.js, ui.js, math.js   konu akışı ve arayüz
```

### Yeni konu eklemek

1. `koc/content/` altına bir `.json` dosyası ekle (şema ve örnek için mevcut dosyalara ve `koc/tools/fixtures/gecerli-konu.json`'a bak).
2. `node koc/tools/build.js` — içeriği doğrular ve `koc/koc-data.js` dosyasını üretir (elle düzenlenmez).
3. `sw.js` içindeki `CACHE` sürümünü artır ki kullanıcılar yeni veriyi alsın. Uygulama önce önbellekten açılır; geliştirirken değişikliği görmek için sayfayı iki kez yenile.

## Geliştirme

Bağımlılık yok (Node 22). Herhangi bir statik sunucuyla açılır:

```bash
python3 -m http.server 8000
```

Testler:

```bash
node srs.test.js        # aralıklı tekrar
node plan.test.js       # plan motoru ve Coğrafya kartları
node kagit.test.js      # işlem kâğıdı silgisi
node koc/test-all.js    # koç motoru, içerik doğrulayıcı ve arayüz (tüm *.test.js)
```

Yayın: statik (Vercel).
