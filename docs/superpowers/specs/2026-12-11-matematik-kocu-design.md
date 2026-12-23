# Matematik Koçu — Tasarım

Durum: tasarım kullanıcı tarafından onaylandı; iskelet (motor, şablon, koç ekranı) ve konu ekranı uygulandı. İçerik aşaması sürüyor: Ünite 1–4 (22 konu) yazıldı, bkz. `docs/koc/mufredat-haritasi.md`.

## Niyet ve neden

Academish'e "Matematik Koçu" modülü eklenecek. Koç, iyi bir matematik öğretmeninin yaptığını yapar: öğrencinin
zorlandığı yerde konuyu adım adım anlatır, yorulduğunda ya da anlamadığında küçük örneklerle hatırlatır, hiç
anlamazsa hızlı bir özet geçer ve farklı sorular üzerinden işlemin mantığını oturtur.

İçerik kullanıcının elindeki bir matematik kitabından, kullanıcı tarafından adım adım verilecek. Kitap bittikçe koç
"yetişir", yani her konu eklendikçe koç o konuyu öğretebilir hale gelir.

## Hedefler

- Uygulamanın içinde, tarayıcıda çalışan tamamen deterministik bir koç. Sunucu, hesap, ağ bağlantısı yok.
- Konu bazlı içerik: ön koşullar, adım adım anlatım, çalışılmış örnekler, hızlı özet, ipucu merdiveni.
- Sonsuz çeşitlilikte soru üretimi (hesaplamalı konularda) ve her sorunun çözümünün adım adım gösterilmesi.
- Yanlış cevabın nedenini tanıyan yanılgı etiketleri; koç hatırlatmayı yanlışın nedenine göre seçer.
- Koç, ustalığı kurallarla izler ve ustalık düşükse ön koşul konuya geri döner.
- Yeni konu eklemek yalnızca JSON içerik eklemek demektir (koç motoruna dokunmak gerekmez), şablonlu soru tipi
  eklemek ise küçük bir kod parçasıdır.

## Hedef dışı

- Dil modeli, öğrenen/ML model, çalışma anında yapay zekâ yok (kullanıcının açık kararı).
- Sunucu, kullanıcı hesabı, bulut senkronizasyonu yok.
- Serbest metinle soru sorma yok. Öğrenci koça düğmelerle konuşur: "Anlamadım", "Özet", "Örnek göster",
  "Başka soru", "Çözümü göster".
- Mevcut `quiz-mat.js` görsel soru bankalarının yerine geçmez. Koç onların yanında ayrı bir modüldür.

## Kötü sonuç sayılacaklar (anti-hedef)

- Koçun yanlış bir çözüm adımı ya da yanlış cevap anahtarı üretmesi. Bu, hiç koç olmamasından kötüdür.
- Öğrencinin mantığı değil cevabı ezberlemesi (aynı sorunun tekrar tekrar gelmesi).
- Telefonda yavaş açılan ya da çevrimdışı çalışmayan uygulama.

## Kısıtlar

- Mevcut yığına uyum: sade JS, derleme adımı yok, Vercel'de statik yayın, PWA/service worker, durum
  `localStorage`'da. Kod `srs.js` gibi saf fonksiyonlardan oluşur ve Node ile test edilir (`node koc/*.test.js`).
- Matematik gösterimi çevrimdışı çalışmalı. Benim kararım: KaTeX dosyaları repoya konur ve service worker
  önbelleğine alınır. Gerekçe: kesir, kök, üs gibi gösterimler düz metinle okunaksız olur.

## Yaklaşımlar

- **A. Tamamen elle yazılmış içerik.** Güvenilir ama soru sayısı sınırlı, öğrenci ezberler.
- **B. Yalnızca şablonlu üretici.** Sonsuz soru, ama sözel problemler şablona uymaz.
- **C. Hibrit (seçilen).** Ön koşul haritası + hesaplamalı konularda şablonlu üretici + sözel konularda elle
  yazılmış içerik + yanılgı etiketleri. Seçildi çünkü hem öğretmen kalitesi hem soru çeşitliliği verir ve içerik
  kitapla birlikte büyür.

## Tasarım (C)

### Klasörler

```
koc/
  engine/          saf fonksiyonlar, testli
    rational.js    tam (BigInt) kesir aritmetiği, kayan nokta yok
    rng.js         tohumlu rastgele sayı (aynı tohum = aynı soru, hata ayıklanabilir)
    generate.js    şablon + kısıtlardan soru üretir
    check.js       cevap denetimi (kesir/ondalık/ifade eşdeğerliği)
    mastery.js     ustalık ve yanılgı sayaçları (kurallı, öğrenen model değil)
    coach.js       durum makinesi: hangi sonraki hamle (ipucu, adım, örnek, özet, geri dön)
  templates/       hesaplamalı soru tipleri, her biri {üret, çöz(adımlarla), yanılgıAyırt}
  content/         kitaptan gelen konular, bir konu = bir JSON dosyası
  tools/           validate.js (içerik doğrulayıcı), build.js (content/ → koc-data.js)
  ui.js            koç ekranı (mevcut app.js görünümlerine bağlanır)
```

### Konu içerik şeması (JSON)

Her konu: `id`, `ad`, `onkosullar[]`, `ozet` (3-5 satır hızlı özet), `anlatim[]` (sıralı adımlar, her adım
kısa açıklama + küçük örnek), `calisilmisOrnekler[]` (adım adım çözüm), `ipucu` merdiveni (genelden özele),
`yanilgilar[]` (id, ad, "neden yanlış", mini hatırlatma), `sorular[]` (elle yazılmış, her şıkta hangi yanılgıya
karşılık geldiği) ve `soruTipleri[]` (hesaplamalı konularda şablon id'si + zorluk aralığı).

### Koçun öğretme döngüsü (kural tabanlı)

1. Konuya girişte ön koşul ustalığı kontrol edilir. Eksikse önce o konuya yönlendirir.
2. Soru gelir. Yanlış cevapta cevaptaki yanılgı etiketi bulunur.
3. Merdiven: ipucu 1 → ipucu 2 → adım adım çözüm → yanılgıya özel mini hatırlatma → aynı mantıkta yeni soru.
4. "Anlamadım" üst üste tekrarlanırsa hızlı özet, ardından ön koşula geri dönüş.
5. Doğru gidişte zorluk bir kademe artar. Aynı yanılgı iki kez tekrarlarsa o yanılgı için ek örnek verilir.
6. Konu, son N soruda belirli bir başarıyı geçince "tamam" olur ve mevcut 1-3-7 / SM-2 tekrar sistemine bağlanır.

### Doğruluk güvencesi

- Her şablon için Node testi: yüzlerce rastgele tohumla soru üretilir, çözücünün cevabı bağımsız bir
  yöntemle (kaba kuvvet / ters işlem) doğrulanır. Test geçmeyen şablon yayına girmez.
- `tools/validate.js` içerik JSON'unu denetler: kırık ön koşul bağlantısı, yanılgısı olmayan şık, boş adım gibi.
- Kesirler tam sayıyla tutulur. Yuvarlama kaynaklı yanlış cevap olmaz.

### Veri akışı (kitaptan koça)

Kullanıcı kitaptan bir bölümü yapıştırır → ben konuyu yukarıdaki şemaya çeviririm, eksik kalan yeri (örneğin
yanılgı listesi) sorarım → `validate.js` ile denetlenir → `build.js` `koc-data.js` üretir → kullanıcı onaylar.
Bölüm bölüm ilerlenir. Kullanıcı kitabı öğrenci yetiştirir gibi sıralı verir.

### Durum ve depolama

Mevcut `localStorage` durum nesnesine `koc` alanı eklenir: konu ustalığı, yanılgı sayaçları, son N cevap.
Veri küçüktür, IndexedDB gerekmez.

## Builder'a bırakılanlar

- Hangi soru tiplerinin şablonlaştırılacağı kitabın konularına göre belirlenecek (ilk konu gelince netleşir).
- Ustalık eşikleri ve zorluk kademeleri başlangıçta makul sabitlerle başlar, kullanıcı deneyimiyle ayarlanır.
- Arayüzün tam görünümü ilk konu bitince birlikte netleştirilecek.

## Benim kararlarım (kullanıcı kontrol etsin)

- KaTeX'in repoya konması (çevrimdışı gösterim).
- Düğmelerle konuşma, serbest metin yok.
- Tam sayılı (BigInt) kesir aritmetiği, tohumlu rastgelelik.
- Koç ayrı bir modül, mevcut görsel soru bankalarının yerine geçmiyor.
- İçerik klasörü (`koc/content`) dışında hiçbir şeye dokunmadan konu eklenebilmesi.

## Uygulamada sapmalar

- `generate.get(templateId)`: ek, salt okunur erişimci. Plan eksiğiydi; arayüzün şablonun ipucu, özet ve yanılgı metinlerine ihtiyacı vardı.
- `onkosulVar: false`: konu içeriği gelene kadar ön koşul yok; `onkosulaDon` hamlesi özete düşer.
- Ustalık şablon kimliğiyle tutulur ve anahtarlar önek alır: `s:<şablonId>` (şablonlar), `k:<konuId>` (gelecekteki konular için ayrılmış).
- Plan kuralı "yanlış >= 4 -> `ozet`" ile spec'teki "yeni soru" farkı: takılan öğrenci Bitir demeden geçebilsin diye "Başka soru" düğmesi eklendi (ustalığa yazılmaz).
- `yardimli` bayrağı: çözüm (adım adım) gösterildikten sonra verilen cevaplar ustalığa sayılmaz; öğrenciye yeni soru önerilir. Bu yüzden 3. yanlıştan sonra yanlış merdiveni `adim`da biter.
- Ustalık kazanılmış ama zorluk üst sınırın altındaysa `konuTamam` yerine bir üst zorluğa geçilir (`coach.js` değiştirilmedi, karar `ui.js`'te); "ustalaştın" yalnızca en üst zorlukta gösterilir. Usta öğrenci en üst zorlukta, orta öğrenci 2. zorlukta başlar.

### Yapıldı (içerik aşaması)

- Konu ekranı (`koc/topic.js`, `koc/topic-view.js`), ön koşula yönlendirme ve konu bazlı ustalık.
- `sorular[]` için çoktan seçmeli çözücü ve konu bazlı alıştırma karıştırıcı.
- Düz metinde `$…$` matematik kuralı ve `validate.js` içinde KaTeX ayrıştırma denetimi.

- 1-3-7 / SM-2 bağlantısı: `ui.js` `actWithEvents`, Eğitim Koçu ile aynı olay biçimini üretir; `app.js` `applyKocSrsEvents` uygular.

### Henüz yapılmadı

- Ünite 14–29 içeriği.
