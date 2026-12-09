/* AGS içerik dosyası — bilgiler buraya eklenir.
 *
 * Yapı:
 *   dersler: [{ id, ad, konular: [{ id, ad, notlar, kartlar: [{ on, arka }] }] }]
 *   - konu.id tüm dosyada tekil olmalı (ilerleme bu id ile saklanır; değiştirirsen o konunun ilerlemesi sıfırlanır).
 *   - notlar: tekrar günlerinde okunacak özet (düz metin, satır sonları korunur).
 *   - kartlar: konu "Bugün çalıştım" ile başlatılınca Anki tekrarına girer. Kartın kimliği ön yüz metnidir:
 *     ön yüzü değiştirilen kart yeni kart sayılır.
 *   plan: aylık hedefler (Plan sekmesinde işaretlenir).
 */
window.AGS_DATA = {
  dersler: [
    {
      id: 'turkce', ad: 'Türkçe (Sözel)', konular: [
        {
          id: 'tr-sozcukte-anlam',
          ad: 'Sözcükte ve Söz Öbeklerinde Anlam',
          notlar: [
            '- Sınav Odağı: Sözcükte anlamdan doğrudan iki soru tipi gelir; bunlar 2-3 boşluklu boşluk doldurma ve altı çizili veya tırnak içi ifadenin kattığı anlam sorularıdır. Gerçek, yan, terim anlam, dolaylama ve ad aktarması tek başına sorulmaz; temel atmak için bilinir.',
            '- Gerçek (Temel/Başat) Anlam: Sözcüğün akla ilk gelen, kişiye göre değişmeyen anlamıdır (örn. eldeki iğne, boş bardak).',
            '- Yan Anlam ve Mecaz Anlam Ayrımı (Taktik): Sözcük gerçek anlamında değilse ve cümlede somut bir şeyi karşılıyorsa yan anlam (örn. arının iğnesi, tahtanın oynaması), soyut bir şeyi karşılıyorsa mecaz anlamdır (örn. iğneleyici konuşmalar).',
            '- Terim Anlam: Sözcüğün içinde bulunduğu bilim, sanat vb. alanı hatırlatacak şekilde kullanılmasıdır (örn. "Dünyanın Güneş\'e uzaklığı" terimdir; "Sen benim güneşimsin" terim değildir).',
            '- Eş Anlam ve Zıt Anlam (Karıştırmayın): Kelimenin tek başına sözlükteki karşılığına değil, cümledeki anlamına bakılır. "Kara göz"de kara=siyah iken "kara gün dostu"nda kara=kötü/zordur. "Açık" kelimesinin zıttı normalde "kapalı"dır ancak "açık renk" ifadesinde zıttı "koyu"dur.',
            '- Zıt Anlam vs. Olumsuzluk (Tuzak): Bir sözcüğün olumsuzu onun zıttı değildir (örn. akıllı-akılsız, gitmek-gitmemek zıt değil olumsuzudur; zıtları akıllı-deli ve gitmek-gelmektir).',
            '- Yakın Anlam ve Eş Sesli (Sesteş): Yakın anlamda kelimeler birbirini tam karşılamaz ama cümlede birbirinin yerine kullanılabilir (örn. üşümek-donmak). Eş seslide yazılış ve ses aynı, anlamlar farklıdır (örn. var, bin, gül, yüz).',
            '- Somut - Soyut Anlam: En az bir duyu organıyla algılanabiliyorsa somut (örn. hissedildiği için hava), hiçbiriyle algılanamıyorsa soyuttur (örn. rüya). Soyut kavramın somuta benzetilmesi somutlama ("Zeka bir gül bahçesidir"), somut sözcüğün soyut anlamda kullanılması soyutlamadır ("konuyu anlamanın başka yolu").',
            '- Nicel - Nitel Anlam: Ölçülebilen, sayılabilen somut özellikler nicel (çantanın ağırlığı, derin çukur); ölçülemeyen soyut özellikler niteldir (ağır kişilik, duyguları geniş adam, iyi huylu).',
            '- Genel - Özel Anlam: Türün tamamını kapsıyorsa genel ("Kitap insanlar için önemlidir"), tek bir varlığı kastediyorsa özel anlamdır ("Şu kitabı verir misin?").',
            '- Yansıma Sözcükler (Tuzak): Mutlaka kulakla duyulan bir ses olmalıdır (fokur fokur, tıkır tıkır, şırıl şırıl, hav, pat). "Kuşlar ötüştü", "pırıl pırıl" ve "cıvıl cıvıl" duyulan ses olmadığı için yansıma değildir.',
            '- İkilemeler (İstisna): En az iki ayrı sözcükten oluşur ve ayrı yazılır; "gitgide" bitişik yazıldığı için ikileme değildir. Yakın anlamlı (eş dost), zıt anlamlı (iyi kötü), olumlu-olumsuz (olur olmaz), biri anlamlı biri anlamsız (tek tük), ikisi de anlamsız (ıvır zıvır), aynı kelime tekrarı (yavaş yavaş), yansıma tekrarı (fısıl fısıl) ve sayılarla (20-25 yaşlarında) kurulabilir.',
            '- Ad Aktarması, Dolaylama, Güzel Adlandırma: Ad aktarmasında benzetme olmadan bir sözcük başka bir sözcük yerine kullanılır (Peyami Safa okudum, tabağını bitir). Dolaylama tek kelimelik kavramı birden fazla kelimeyle anlatmaktır (yavru vatan, Ege\'nin incisi). Güzel adlandırma olumsuz durumların üstünü örtmektir (amansız hastalık, ince hastalık).',
            '- Deyim Aktarmaları: İnsandan doğaya aktarım (bulutlar şarkı söyledi, masa güldü), doğadan insana aktarım (içten içe köpürüyordu), doğadan doğaya aktarım (kükreyen ağaçlar).',
            '- Soru Çözüm Taktikleri: Altı çizili veya tırnak içi ifadelerde önce metni okumadan kelimelerin gerçek anlamından mecazi yoruma ulaşıp şıkları deneyin (dilli düdük, demir leblebi, filigransız konuşmak, dama taşı gibi olmak); çıkmazsa içinde geçtiği cümleye, en son metne bakın. Boşluk doldurmada ilk boşluğa çoğu şık uyacağı için öncelikle ikinci (son) boşluktan eleme yapın.'
          ].join('\n'),
          kartlar: [
            { on: 'KPSS ve AGS Türkçe testinde Sözcükte Anlam konusundan doğrudan hangi iki soru tipi çıkar?', arka: 'Boşluk doldurma (genellikle 2-3 boşluklu) ve altı çizili veya tırnak içi ifadenin kattığı anlam soruları çıkar.' },
            { on: 'Bir sözcüğün gerçek anlamda kullanılmadığında yan anlam mı yoksa mecaz anlam mı olduğu pratik olarak nasıl ayırt edilir?', arka: 'Sözcük gerçek anlamı dışında somut bir şeyi ifade ediyorsa yan anlam, soyut bir şeyi ifade ediyorsa mecaz anlamdır.' },
            { on: 'Bir sözcüğün terim anlamlı sayılabilmesi için temel şart nedir?', arka: 'Sözcüğün içinde bulunduğu bilim, sanat vb. alanı hatırlatacak şekilde kullanılması gerekir.' },
            { on: '"Kara gün dostu" ifadesindeki "kara" sözcüğünün eş anlamlısı nedir ve neden "siyah" değildir?', arka: 'Cümledeki anlamına göre "kötü" veya "zor"dur; eş anlamlısı sözcüğün yerine cümlede koyulabilen kelime olmalıdır.' },
            { on: 'Bir sözcüğün zıt anlamlısı ile olumsuz hali arasındaki fark nedir?', arka: 'Zıtlık tamamen karşıt durumu ifade ederken (gitmek-gelmek), olumsuzluk sadece eylemin veya durumun yokluğunu bildirir (gitmek-gitmemek) ve zıt anlam sayılmaz.' },
            { on: '"Açık renkli" ifadesindeki "açık" sözcüğünün zıt anlamlısı nedir?', arka: 'Cümledeki anlamı gereği "kapalı" değil, "koyu"dur.' },
            { on: 'Bir sözcüğün somut mu soyut mu olduğu nasıl belirlenir ve "hava" sözcüğü hangi gruptadır?', arka: 'Beş duyu organından en az biriyle algılanabiliyorsa somut, hiçbiriyle algılanamıyorsa soyuttur; hissedilebildiği için "hava" somuttur.' },
            { on: 'Somutlama ve soyutlama arasındaki fark nedir?', arka: 'Soyut bir kavramın somut bir varlığa benzetilerek anlatılması somutlama, somut bir sözcüğün soyut anlamda kullanılması soyutlamadır.' },
            { on: 'Nicel anlamlı ve nitel anlamlı sözcükler pratik olarak nasıl ayırt edilir?', arka: 'Ölçülebilen, sayılabilen somut özellikler nicel; ölçülemeyen soyut özellikler nitel anlamlıdır.' },
            { on: 'Yakın anlamlı sözcükler ile eş anlamlı sözcükler arasındaki fark nedir?', arka: 'Yakın anlamlı sözcükler anlamsal olarak birbirini tam karşılamaz (örn. üşümek-donmak) ancak cümlede birbirinin yerine kullanılabilir.' },
            { on: '"Kuşlar ötüştü" ve "cıvıl cıvıl" ifadeleri neden yansıma sözcük kabul edilmez?', arka: 'Yansıma olması için sözcüğün doğrudan kulakla duyulan bir sesin taklidi olması gerekir; bu ifadeler duyulan bir ses değildir.' },
            { on: '"Gitgide" sözcüğü neden ikileme kabul edilmez?', arka: 'İkilemeler en az iki ayrı sözcükten oluşup ayrı yazılır; "gitgide" bitişik yazılan tek bir sözcüktür.' },
            { on: 'Dolaylama ile güzel adlandırma arasındaki temel fark nedir?', arka: 'Dolaylama tek kelimelik kavramı birden fazla kelimeyle anlatmaktır (yavru vatan); güzel adlandırma ise olumsuz durumların üstünü örterek yumuşatmaktır (amansız hastalık).' },
            { on: '"İçten içe köpürüyordu" cümlesinde hangi deyim aktarması türü vardır?', arka: 'Doğaya ait bir özellik (köpürmek) insana aktarıldığı için doğadan insana aktarım vardır.' },
            { on: 'Anlamı bilinmeyen bir deyim veya altı çizili söz öbeği sorusunda ilk adım nasıl uygulanmalıdır?', arka: 'Önce sözcüklerin gerçek anlamları düşünülüp mecazi yoruma ulaşılmalı ve metni okumadan şıklar denenmelidir; çıkmazsa önce içinde geçtiği cümleye bakılmalıdır.' },
            { on: 'İki boşluklu boşluk doldurma sorularında zaman kazanmak ve doğru cevaba ulaşmak için hangi boşluğa odaklanılmalıdır?', arka: 'İlk boşluğa çoğu şık uyabildiği için öncelikle ikinci (son) boşluğa en uygun ifadeyi bularak eleme yapılmalıdır.' }
          ]
        },
        {
          id: 'tr-cumlede-anlam',
          ad: 'Cümlede Anlam',
          notlar: [
            '- Sınav Odağı ve Güncel Soru Tipleri: "Hangisi varsayım/amaç-sonuç cümlesidir?" şeklinde tekil başlık soruları sınavda beklenmez. Güncel sınavlarda iki cümleyi anlamca birleştirme, cümle sıralama/oluşturma, kesin yargı bulma, "hangisi kendisinden önceki yargının gerekçesidir?" sorusu ve özellikle iki cümle verip "2 numaralı cümleyle ilgili hangisi söylenebilir?" soruları gelir.',
            '- İki Cümleli Sorularda Taktik: 2 numaralı cümle soruluyorsa 1 numaraya, 1 numaralı cümle soruluyorsa 2 numaraya odaklanılıp zıtlık mı kurduğu yoksa aynı düşünceyi farklı biçimde mi tekrar ettiği kontrol edilir.',
            '- Neden-Sonuç ve Amaç-Sonuç Ayrımı (İstisnasız Taktik): "İçin" yerine "amacıyla" koymak yerine eylemlerin gerçekleşip gerçekleşmediğine bakılır. İki eylem de gerçekleşmişse (+ / +) neden-sonuç, bir eylem gerçekleşmiş diğerinin gerçekleşip gerçekleşmediği bilinmiyorsa (- / +) amaç-sonuç cümlesidir.',
            '- Doğrudan ve Dolaylı Anlatım: Sözü hiç bozmadan aktarmak doğrudan anlatım ("... dedi"), küçük ekleme ve değiştirmelerle aktarmak dolaylı anlatımdır ("... -dığını söyledi").',
            '- İçerik ve Üslup (Biçem) Cümlesi: İçerik "ne anlattığını", üslup ise "nasıl anlattığını" bildirir. Üslup için "biçim" değil "biçem" ifadesi kullanılır. Üslup cümlelerinde "dil, anlatım, tarz" kelimeleri geçer ve bir cümlede hem içerik hem üslup birlikte bulunabilir.',
            '- Tanım ve Açıklama Cümlesi (Karıştırmayın): "Nedir?" veya "Kimdir?" sorularına cevap veren cümle tanım cümlesidir ve öznel ya da nesnel olabilir. Bilgi veren ancak bu sorulara cevap vermeyen cümleler açıklama cümlesidir.',
            '- Öznel ve Nesnel Cümle (Sınav Tuzağı): Nesnel cümlede bilginin doğru ya da yanlış olması önemli değildir; önemli olan ispatlanabilir olmasıdır. Sınavda "kanıtlanabilirlik açısından hangisi farklıdır?" diye sorulur.',
            '- Koşul-Şart, Karşılaştırma, Öneri, Kinaye, Aşamalı Durum: Koşul-şart cümlesinde "-sa/-se" eki zorunlu değildir ("baban gelsin gideceğiz"). İçinde "en" sözcüğü geçen cümle kesinlikle karşılaştırmadır; "daha, kadar, ise" de karşılaştırma kurar. Öneri "-malı/-meli" ile yapılır, kinayede laf sokma/ironi vardır, aşamalı durum ise giderek artan/azalan süreçleri anlatır.',
            '- Yakınma (Şikayet) vs. Sitem (Çok Karıştırılır): Sorunu veya kırgınlığı doğrudan muhatabına (ikinci kişiye) söylemek sitem, üçüncü bir kişiye anlatmak yakınma (şikayet) cümlesidir.',
            '- Pişmanlık vs. Hayıflanma (Çok Karıştırılır): Yapılan bir işten üzüntü duymak pişmanlık, yapılmayan bir işten üzüntü duymak hayıflanmadır.',
            '- Küçümseme vs. Azımsama (Çok Karıştırılır): Küçümseme manevi durumlar ve kişiler için yapılan aşağılamadır; azımsama ise para, ekmek gibi maddi şeylerin miktarını az bulmaktır.',
            '- Varsayım, Tahmin, Olasılık, Ön Yargı: Varsayım olmamış bir şeyi o an için olmuş kabul etmektir ("tut ki, diyelim ki, ola ki, farz et ki"). Olasılıkta "-ebilmek" ve "belki" anlamı vardır. Tahmin gerçekleşen bir durumu önceden bilmiş olmayı ifade ederken, ön yargı (peşin hüküm) olumlu veya olumsuz fark etmeksizin ileriye dönük ("-acak/-ecek") kesin hüküm vermektir.',
            '- Değerlendirme ve Çıkarım (Yıldızlı Başlıklar): Değerlendirme bir eser/yapıt incelenerek hakkında bilgi ve tespit verilmesidir. Çıkarım ise nesnel bir durumdan öznel bir yoruma ulaşmaktır.',
            '- Yadsıma ve Kanıksama: Yadsıma inkar etmek; kanıksama ise genellikle olumsuz bir duruma alışmak, kabullenmektir.',
            '- Olumlu ve Olumsuz Cümle: Eylem gerçekleşmişse, gerçekleşiyorsa veya gerçekleşecekse cümle anlamca olumludur. Cümlede "yok, değil, -ma/-me, -maz/-mez" bulunuyorsa cümle biçimce olumsuzdur.'
          ].join('\n'),
          kartlar: [
            { on: 'KPSS ve AGS Türkçe testinde cümlede anlamdan gelen en güncel iki cümleli soru tipinde nereye odaklanılmalıdır?', arka: '2 numaralı cümle soruluyorsa 1\'e, 1 numaralı cümle soruluyorsa 2\'ye odaklanılıp zıtlık mı yoksa aynı düşüncenin farklı ifadesi mi olduğu belirlenmelidir.' },
            { on: 'Neden-sonuç ve amaç-sonuç cümleleri artı-eksi taktiğiyle nasıl ayırt edilir?', arka: 'İki eylem de gerçekleşmişse (+ / +) neden-sonuç, bir eylem gerçekleşip diğerinin gerçekleşip gerçekleşmediği bilinmiyorsa (- / +) amaç-sonuçtur.' },
            { on: 'Doğrudan anlatım ile dolaylı anlatım arasındaki temel fark nedir?', arka: 'Söz hiç bozulmadan aktarılırsa doğrudan anlatım ("... dedi"), küçük ekleme ve değişikliklerle aktarılırsa dolaylı anlatım ("... -dığını söyledi") olur.' },
            { on: 'Üslup cümlesinin diğer adı nedir ve cümlede hangi anahtar kelimelerle tanınır?', arka: 'Üslubun diğer adı biçemdir ("biçim" değildir) ve cümlede "dil, anlatım, tarz" gibi kelimelerle tanınır.' },
            { on: 'Tanım cümlesi ile açıklama cümlesi nasıl ayırt edilir?', arka: '"Nedir?" veya "Kimdir?" sorularına cevap verenler tanım (öznel veya nesnel olabilir), bilgi verip bu sorulara cevap vermeyenler açıklama cümlesidir.' },
            { on: 'Nesnel bir cümlede bilginin yanlış olması o cümleyi öznel yapar mı?', arka: 'Hayır, yanlış olsa bile doğruluğu veya yanlışlığı ispatlanabildiği için cümle nesneldir.' },
            { on: 'Sınavda öznel ve nesnel cümle ayrımı hangi soru kalıbıyla sorulur?', arka: '"Aşağıdakilerden hangisi kanıtlanabilirlik açısından farklıdır?" şeklinde sorulur.' },
            { on: 'Bir cümlenin koşul-şart cümlesi olması için "-sa/-se" eki şart mıdır?', arka: 'Hayır, bir eylemin gerçekleşmesi başka bir eyleme bağlıysa "-sa/-se" eki olmadan da koşul-şart cümlesi kurulur.' },
            { on: 'Karşılaştırma cümlelerinde kesinlik sağlayan sözcük hangisidir?', arka: 'İçinde "en" sözcüğü bulunan bir cümle kesinlikle karşılaştırma cümlesidir.' },
            { on: 'Yakınma (şikayet) ile sitem cümlesi arasındaki fark nedir?', arka: 'Sorunu veya kırgınlığı doğrudan muhatabına söylemek sitem, üçüncü bir kişiye anlatmak yakınmadır.' },
            { on: 'Pişmanlık ve hayıflanma cümleleri nasıl ayırt edilir?', arka: 'Yapılan bir şeyden üzüntü duymak pişmanlık, yapılmayan bir şeyden üzüntü duymak hayıflanmadır.' },
            { on: 'Küçümseme ile azımsama arasındaki fark nedir?', arka: 'Küçümseme manevi özellikler veya kişiler için yapılan aşağılama, azımsama ise para gibi maddi şeylerin miktarını az bulmadır.' },
            { on: 'Ön yargı (peşin hüküm) cümlesi yalnızca olumsuz durumlar için mi kullanılır?', arka: 'Hayır, bir durumla ilgili hükmü önceden söylemek şartıyla olumlu da olabilir olumsuz da olabilir.' },
            { on: 'Değerlendirme cümlesinin temel özelliği nedir?', arka: 'Genellikle bir eser veya yapıt incelenerek hakkında tespit ve bilgi verilmesidir.' },
            { on: 'Çıkarım cümlesi nasıl kurulur?', arka: 'Nesnel, gözlemlenen bir durumdan öznel bir sonuca veya yoruma ulaşılarak kurulur.' },
            { on: 'Yadsıma ve kanıksama ne demektir?', arka: 'Yadsıma inkar etmek, kanıksama ise genellikle olumsuz bir duruma alışmak ve kabullenmektir.' },
            { on: 'Bir cümlenin biçimce olumsuz sayılabilmesi için hangi ögeleri içermesi gerekir?', arka: 'Cümlede "yok, değil, -ma/-me" veya "-maz/-mez" bulunuyorsa cümle biçimce olumsuzdur.' }
          ]
        },
        {
          id: 'tr-alti-cizili-ifade',
          ad: 'Sözcükte ve Söz Öbeklerinde Anlam (Altı Çizili İfade)',
          notlar: [
            '- Sınav Odağı: Sözcükte ve söz öbeklerinde anlam konusunda "altı çizili sözün cümleye kattığı anlam" soru tarzı mutlaka sorulur; gerçek anlam veya mecaz anlam gibi doğrudan kavram soruları beklenmez.',
            '- Temel Çözüm Taktiği (Tekli Altı Çizili İfade): Metnin tamamını veya içinde bulunduğu cümleyi en baştan okumak zaman kaybıdır ve metni fazla sorgulamak her şıkkın yakın görünmesine yol açar. Önce sadece altı çizili ifadeyi okuyup anlamını çıkararak seçenekler denenmeli, çok arada kalınırsa içinde bulunduğu cümleye en son bakılmalıdır.',
            '- Çoklu Altı Çizili İfade ("Hangisi yoktur?") Taktiği: Üstteki altı çizili ifadeleri tek tek okuyup her biri için tüm şıkları taramak yerine, önce seçeneklerde verilen anlamların anahtar kavramları belirlenmeli ve metindeki altı çizili ifadelerle eşleştirilerek eleme yapılmalıdır.',
            '- "Beşiği" İfadesi ve Tuzaklar: Bir alanın "beşiği" olmak, her şeyin toplandığı merkez, doğup gelişilen ve en yetkin örneklerin verildiği yer anlamını taşır. "En eski" veya "antik" ifadeleri sadece eskiliğe gönderme yaptığı için beşik anlamını karşılamaz; "köken" ise temel, çıkış noktası veya kaynak anlamında olduğundan beşik kavramıyla örtüşmez.',
            '- "Perde Arkası" ve "Kulis" Ayrımı (Sınav Tuzağı): "Perde arkası" ifadesi gizli kalanı, bilinmeyeni ifade eder. "Örtük" (gizil/gizli), "gizli", "sansür" (gizlemek, saklamak) ve "olayın karanlık yönü" ifadeleri perde arkası anlamını karşılar. Buna karşın "kulis", arka tarafta hazırlık yapılan yer olsa da varlığından haberdar olunan ve bilinen bir yer olduğu için tam anlamıyla gizliyi/bilinmeyeni karşılamaz.',
            '- Diğer Önemli Söz Öbeği ve Kavram Eşleştirmeleri:',
            '  • "Yolun başında el fenerini vermek": Okuru kurguyu çözmeye ortak etmek.',
            '  • "Yürek, gönül, kalp" geçen ifadeler: Okurun algılarında duyguları etkili kılmaya işaret eder.',
            '  • "Dikkatin fikir ile köşe kapmaca oyunu": Metne algılanması çaba gerektiren fikirler sindirmek (dikkat, çaba göstermeyi gerektirir).',
            '  • "Ayrı ayrı inşa ettiği köprülerle": Metin ile düşünce arasında bağlar kurmak.',
            '  • "Aktüel": Güncel.',
            '  • "Hem bireysel hem de toplumsal anlatılar": Kişisel ve sosyal içerikte hikayeler barındırmak.',
            '  • "Belleğinde ve bedensel olarak yaptığı yolculuklar": Hayali (bellek) ve gerçek (bedensel) yolculuklardan yararlanmak.',
            '  • "Hem içeriden hem dışarıdan bir gözle": İçinde bulunulan duruma dışarıdan bir bakışla yaklaşabilmek.'
          ].join('\n'),
          kartlar: [
            { on: 'Sözcükte ve söz öbeklerinde anlam konusunda doğrudan hangi soru tarzının gelmesi beklenir?', arka: 'Altı çizili sözün cümleye kattığı anlam sorusu beklenir; gerçek veya mecaz anlam doğrudan sorulmaz.' },
            { on: 'Tekli altı çizili ifade sorularında ilk olarak ne yapılmalıdır?', arka: 'Metnin tamamını okumadan sadece altı çizili ifade okunup anlamı çıkarılmalı ve deneme yanılma ile şıklar elenmelidir.' },
            { on: 'Altı çizili ifade sorularında içinde bulunulan cümleye ve metne ne zaman bakılmalıdır?', arka: 'Seçenekler arasında çok kararsız kalındığında en son aşamada bakılmalıdır.' },
            { on: 'Altı çizili ifadelerde metni baştan sona okuyup fazla sorgulamanın sakıncası nedir?', arka: 'Zaman kaybettirir ve metinden her türlü yorum çıkarılabildiği için tüm şıkların yakın görünmesine yol açar.' },
            { on: 'Birden fazla altı çizili ifadenin verildiği "hangisi yoktur?" sorularında nasıl bir sıra izlenmelidir?', arka: 'Önce seçeneklerdeki anlamların anahtar kavramları belirlenmeli, ardından metindeki altı çizili ifadelerle eşleştirilerek eleme yapılmalıdır.' },
            { on: 'Bir alanın "beşiği" olmak ifadesi cümleye hangi anlamı katar?', arka: 'Her şeyin toplandığı merkez, bir şeyin doğup geliştiği ve en yetkin örneklerinin verildiği yer anlamını katar.' },
            { on: '"En eski" ve "köken" kavramları neden "beşiği" ifadesinin anlamını tam olarak karşılamaz?', arka: '"En eski" sadece eskiliğe gönderme yapar, "köken" ise başlangıç ve çıkış noktasını ifade eder.' },
            { on: '"Yolun başında el fenerini vermek" söz öbeği hangi anlamı karşılar?', arka: 'Kurguyu çözmeye okuru ortak etmek anlamına gelir.' },
            { on: 'Bir söz öbeğinde "yürek, gönül, kalp" kelimeleri geçiyorsa bu genellikle neye işaret eder?', arka: 'Okurun algılarında duyguların etkili kılındığına işaret eder.' },
            { on: '"Köprü kurmak / ayrı ayrı inşa ettiği köprülerle" ifadesi cümleye nasıl bir anlam katar?', arka: 'Metin ile düşünce arasında bağlar kurmak anlamını taşır.' },
            { on: '"Aktüel" sözcüğünün anlamı nedir?', arka: 'Güncel anlamına gelir.' },
            { on: '"Belleğinde ve bedensel olarak yaptığı yolculuklar" ifadesi neyi karşılar?', arka: 'Hayali (bellekte) ve gerçek (bedensel) yolculuklardan yararlanmayı ifade eder.' },
            { on: '"Perde arkası" ifadesinin cümleye kattığı temel anlam nedir?', arka: 'Gizli kalanı, bilinmeyen yönleri anlatmak anlamına gelir.' },
            { on: '"Kulis" sözcüğü neden "perde arkası" (gizli kalan) anlamını tam olarak karşılamaz?', arka: 'Arka tarafta hazırlık yapılan bir yer olsa da kulisin varlığından haberdar olunduğu ve bilindiği için tam anlamıyla gizli sayılmaz.' }
          ]
        },
        {
          id: 'tr-bosluk-doldurma',
          ad: 'Sözcükte Anlam - Boşluk Doldurma',
          notlar: [
            '- Sınav Odağı: Gerçek anlam, yan anlam ve mecaz anlam gibi kavramlarla vakit kaybedilmemeli, doğrudan soru tarzlarına odaklanılmalıdır. Boşluk doldurma soruları sözcükte anlam kapsamında gelir ancak zaman zaman cümlede anlam boyutuna da kayabilir.',
            '- Temel Çözüm Taktiği (Son Boşluk Kuralı): İki veya üç boşluklu sorularda cevabı tayin eden en kritik kısım son boşluktur (ikinci veya üçüncü boşluk). İlk boşluğa genellikle dört seçenekten iki veya üçü rahatlıkla uyduğu için ilk boşluktan deneme yanılma yapmak 35-40 saniye ile 1,5 dakika arasında vakit kaybına yol açar.',
            '- İstisna Durum (İki Şıkka Düşme): Çok nadir durumlarda son boşluktan eleme yapıldığında iki şık arasında kalınırsa ilk boşluğa dönülerek kesin cevap bulunur; ancak iki şıkka düşürmeyi sağlayan yine son boşluktur.',
            '- Boşluklar Arası İlişki ve Bağlam Vurgusu: Üç boşluklu sorularda son iki boşluk arasındaki anlamsal ilişki (örneğin bir işi "en basit" görüp kısa sürede yazma ile "senden hikayeci olmaz" denilerek umudun kırılması) doğrudan doğru cevabı verir. Cümledeki diğer kelimelerin neye vurgu yaptığına dikkat edilmelidir; örneğin asker, bilim adamı ve diplomatların seyahati anlatılıyorsa "coğrafi bir geçit" yerine "bir geçiş güzergahı" ve "sahne olmak" ifadeleri bağlamla örtüşür.',
            '- Zıtlık ve Bağlantı İpuçları: "Gerçeklerin dünyasından ayrılsa da..." gibi bağlaç ve ifadeler, boşluğa gelecek sözün önceki yargıyla nasıl bir ilişki kuracağını (örneğin kendi içinde bir gerçeklik kurduğunu) belirler.',
            '- "Sırasıyla" İfadesi (Sınav Tuzağı): Soru kökündeki "sırasıyla" ifadesi yalnızca seçeneklerde aynı sözcükler farklı sıralamayla verildiğinde anlam taşır; seçeneklerdeki sözcükler birbirinden tamamen farklıysa bu ifadenin bir önemi yoktur.',
            '- "En Uygundur" Vurgusu: Boşluk doldurma sorularında "hangisinin getirilmesi en uygundur" ifadesinin altı çizilir; çünkü diğer seçenekler de kısmen mantıklı olabilir ancak doğru cevap parçanın geneline anlamsal ve yapısal açıdan bir tık daha uygun olan seçenektir.',
            '- Süre Yönetimi ve Sınav Stratejisi: Boşluk doldurma sorularına ayrılması gereken süre 35-40 saniyedir; Türkçede bir dakikayı aşan her soru zaman kaybıdır. Bu taktik ALES, DGS ve KPSS\'de de geçerlidir. Paragraf ve sözel mantıkta hata payı anlaşılabilir olsa da sözcükte ve cümlede anlamdan soru kaçırma lüksü yoktur; bu sorular hızla çözülüp asıl odak paragrafa ve sözel mantığa verilmelidir.'
          ].join('\n'),
          kartlar: [
            { on: 'Sözcükte anlamda gerçek, yan ve mecaz anlam çalışmak yerine neye odaklanılmalıdır?', arka: 'Doğrudan sınavda çıkan soru tarzlarına ve çözüm tekniklerine odaklanılmalıdır.' },
            { on: 'İki boşluklu sorularda cevaba en hızlı şekilde ulaşmak için hangi boşluğa odaklanılmalıdır?', arka: 'Sorunun cevabını tayin eden en önemli nokta olduğu için son (ikinci) boşluğa odaklanılmalıdır.' },
            { on: 'Boşluk doldurma sorularında ilk boşluktan deneme yanılma yapmanın temel sakıncası nedir?', arka: 'Seçeneklerin çoğu ilk boşluğa uyumlu göründüğü için ciddi vakit kaybına (35 saniyeden 1,5 dakikaya kadar) yol açar.' },
            { on: 'Üç boşluklu sorularda eleme yaparken hangi boşluklara öncelik verilmelidir?', arka: 'Son iki boşluğa, özellikle de üçüncü (son) boşluğa ve bu iki boşluk arasındaki anlamsal ilişkiye odaklanılmalıdır.' },
            { on: 'Son boşluktan gidildiğinde iki seçenek arasında kalınırsa nasıl bir yol izlenmelidir?', arka: 'İkinci boşlukla iki şıkka düşürüldükten sonra ilk boşluğa dönülerek kesin cevaba ulaşılmalıdır.' },
            { on: 'Soru kökündeki "sırasıyla" ifadesi hangi durumda belirleyici bir önem taşır?', arka: 'Yalnızca seçeneklerde aynı kelimeler farklı sırayla verildiğinde değer taşır; şıklar tamamen farklıysa önemi yoktur.' },
            { on: 'Soru kökünde "en uygundur" ifadesinin altının çizilmesi ne anlama gelir?', arka: 'Birden fazla şık mantıklı görünebilir ancak doğru cevabın parçanın geneline anlamsal ve yapısal açıdan bir tık daha uygun olması gerekir.' },
            { on: 'İlk boşlukta günlük dil veya argo kaçan ifadelerle karşılaşıldığında ne yapılabilir?', arka: 'Metnin diline uymadığı için rastgele bir ön eleme yapılabilir ancak kalan şıklar da uyumlu olacağından vakit kaybetmeden son boşluğa geçilmelidir.' },
            { on: 'Cümlede "asker, bilim adamı ve diplomatların seyahati" vurgulanıyorsa "coğrafi bir geçit" yerine neden "bir geçiş güzergahı" tercih edilmelidir?', arka: 'Devamındaki ifadeler coğrafyaya değil insanların geçişine vurgu yaptığı ve "sahne olmak" ifadesiyle bütünleştiği için geçiş güzergahı bağlama daha uygundur.' },
            { on: '"Masalların... hayalleri yok sayan..." ifadesi neden ilk boşlukta kolayca elenebilir?', arka: 'Masal türünün doğası gereği hayal ürünü olması nedeniyle hayalleri yok sayması mantıksızdır.' },
            { on: 'Bir boşluk doldurma sorusuna ayrılması gereken ideal süre ne kadardır?', arka: 'İdeal süre 35-40 saniyedir; Türkçede bir dakikayı geçen her soru zaman kaybıdır.' },
            { on: 'AGS Türkçe sınav stratejisinde sözcük ve cümlede anlamın yeri nedir?', arka: 'Paragraf ve sözel mantıkta şıklar yakın olabileceği için asıl odak oraya verilmeli, sözcük ve cümlede anlamdan ise kesinlikle soru kaçırılmamalıdır.' }
          ]
        }
      ]
    },
    { id: 'matematik', ad: 'Matematik (Sayısal)', konular: [] },
    { id: 'tarih', ad: 'Tarih', konular: [
        {
          id: 'tar-islamiyet-oncesi-1',
          ad: 'İslamiyet Öncesi Türk Tarihi (I)',
          notlar: [
            '- Türk Adının Anlamları: Vambery "türemek", Dörfer "devlete bağlı halk", İran kaynakları "güzel insan", Kaşgarlı Mahmut "olgunluk çağı", Çin kaynakları "miğfer", Ziya Gökalp "kanun nizam sahibi, töreli" demiştir. Sınavda özellikle Kaşgarlı Mahmut, Çin kaynakları ve Ziya Gökalp vurgulanır.',
            '- Türk ve Türkiye Adı (Karıştırmayın): Türk adı ilk kez Çin kaynaklarında geçer. İlk defa devlet ismi olarak Göktürkler kullanmıştır. Türkiye adı ise ilk defa Bizans kaynaklarında (önce Orta Asya, sonra Anadolu için) kullanılmıştır.',
            '- Orta Asya Kültür Merkezleri (Anadolu\'daki Alişar, Truva, Göbeklitepe ile karıştırmayın): Anav (en eski kültür merkezi), Afanasyevo (en eski Türk kültür merkezi), Tagar (en gelişmiş kültür merkezi), Andronova (atalarımızın yaşadığı yer), Karasuk (demirin ilk işlendiği yer), Kelteminar (yerleşik yaşamın görüldüğü yer).',
            '- Türk Göçlerinin Nedenleri: Kuraklık, kar fırtınaları ve kıtlık; iklimin tarım ve hayvancılığa elverişsizliği; Çin, Kitan ve Moğol baskısı (dış neden); yeni yerler görme isteği; Türk cihan hakimiyeti mefkuresi; boylar arası mücadele; hayvan hastalıkları; hızlı nüfus artışı ve kaynakların tükenmesi.',
            '- Türk Göçlerinin Sonuçları: Türk kültürü geniş alanlara yayıldı, din ve dil yapıları değişti, yeni Türk devletleri kuruldu. Sınavda en çok vurgulanan sonuç, Türk tarihinin bir bütün içinde incelenmesinin zorlaşmasıdır.',
            '- İskitler (Sakalar): Saka adını İranlılar vermiştir, Kırım Yarımadası civarında yaşamışlardır. Bilinen ilk Türk boyudur (devlet değildir). En önemli hükümdarı Alper Tunga, Şehname\'de Afrasiyap (Efresiyap) olarak geçer. Kadın hükümdarı Tomris Hatun ve Amazon kadın savaşçıları vardır. Atı evcilleştirip savaş aracı olarak kullanan, üzengiyi ilk defa kullanan, ilk balbalı diken ve hayvan üslubunu kullanan topluluktur. Maden işlemeciliğindeki ustalıkları nedeniyle "Bozkır\'ın kuyumcuları" unvanını almışlardır. Herodot, İskitlerin medeni bir millet olduğunu ve gümüş işlemeciliği ile dişçilikte ustalaştıklarını yazmıştır.',
            '- Asya Hun Devleti: Tarihte bilinen ilk Türk devletidir. Kurucusu Teoman, başkenti Ötüken\'dir (Toprak Ana / Kutsal Bölge). Hun akınlarına karşı Çinliler Çin Seddi\'ni yapmıştır. En önemli hükümdarı Tanhu veya Şanyu unvanını kullanan Mete Han\'dır. Mete Han, Yüeçilere toprak vermeyerek vatan sevgisinden bahseden ilk Türk hükümdarı olmuş, 26 Türk kavmini bir bayrak altında toplayarak Orta Asya\'da ilk Türk siyasi birliğini kurmuş, orduda onlu sistemi bulmuş (MÖ 209 Kara Kuvvetleri kuruluşu) ve Payteng Muharebesi\'nde ilk defa Turan taktiğini (sahte ricat) uygulamıştır. Kiyok\'tan sonra Çin entrikaları (casusluk, Çinli prensesler, lükse alıştırma) ve itaatsizlik nedeniyle devlet Hohanyeh ve Çiçi mücadelesiyle ikiye ayrılmıştır. Çiçi "İstiklali feda etmeyi gülünç ve utanç verici bulurum" demiştir.',
            '- Kavimler Göçü (375): Çin baskısından kaçan Hunların Balamir önderliğinde batıya göç etmesiyle başlamıştır. Sonuçları: 395\'te Roma ikiye ayrıldı, Macaristan\'da Avrupa Hun Devleti kuruldu, Avrupa\'da feodalite ve skolastik düşünce ortaya çıktı, kilise güçlendi, yeni Avrupa milletleri ve devletleri oluştu, Hristiyanlık yayıldı, İlk Çağ kapandı Orta Çağ başladı, Avrupalılar Türk kültürünü tanıdı.',
            '- Avrupa Hun Devleti: Kurucusu Balamir\'dir, Macaristan\'da kurulmuştur. Anadolu\'ya akın yapmışlar; Urfalı keşiş Efraim bunlar için "Yecüc ve Mecüc\'ün atlıları" demiştir. Ulduz, Bizans elçisine "Güneşin battığı yere kadar her yeri zapt ederim" demiştir. En parlak dönem Attila zamanıdır. Doğu Roma ile 434 Margos Barışı (vergi 2 katına çıktı, sınır kasabalarında ticaret, mülteci iadesi) ve 447 Anatolius Antlaşması (vergi 3 katına çıktı, savaş tazminatı, Tuna\'nın 5 günlük mesafesi askersizleştirildi) yapılmıştır. Attila, Papa I. Leo\'nun ricası, Roma\'nın kutsal olması, Batı Roma\'nın gücünü kırdığına inanması, Sasani seferi düşüncesi ve ordudaki salgın hastalık nedeniyle Batı Roma\'yı almaktan vazgeçmiştir. Attila; Tanrının Kırbacı, Tanrının Kılıcı, Cesur Kavimlerin Efendisi unvanlarını almış ve Nibelungen Destanı\'nda Etzel adıyla geçmiştir.',
            '- Avarlar: Kurucusu Bayan Han\'dır. Çinliler "Juan Juan", Göktürkler "Apar" (karşı koyan, engel olan) demiştir. Hem Orta Asya\'da hem Avrupa\'da devlet kurmuşlardır. 619 ve 626\'da Sasanilerle birlikte İstanbul\'u kuşatarak İstanbul\'u kuşatan ilk Türk devleti olmuşlardır. Üzengiyi Avrupa\'ya taşımışlar, 805\'te Frank saldırılarıyla yıkılmışlardır.',
            '- Uzlar ve Peçenekler: Oğuz\'un Hristiyan olanına Uz denir. Uzlar ve Peçenekler Bizans ordusunda ücretli askerlik yapmış, 1071 Malazgirt Savaşı\'nda taraf değiştirmiştir. Uzlar bugün Romanya ve Moldova\'da Gagavuz Türkleri olarak yaşamaktadır. Peçenekler tarih boyunca devlet kuramamış, boy halinde yaşamıştır. 1090\'da Çaka Bey ile İstanbul\'u kuşatırken Bizans\'ın yardım istediği Kumanlar tarafından yenilmişlerdir.',
            '- Macarlar: 896\'da Arpad önderliğinde kurulmuş, 10. yüzyılda Hristiyan olmuşlardır. Soylarını Attila\'ya dayandırırlar, ilk Türkoloji Enstitüsü\'nü kurmuşlardır ve Türk Kurultayı düzenlerler.',
            '- Bulgarlar (Sınavda çıkar): Kelime anlamı "karışık, karışmak"tır. Kubrat Han Büyük Bulgar Devleti\'ni kurduktan sonra devlet ikiye ayrılmıştır. Tuna Bulgarları: Asparuh Han kurdu, Kurum Han İstanbul\'u kuşattı, Omurtak Han en parlak dönemidir, Boris Han Hristiyanlığı kabul etti, Simon ise Han unvanını bırakıp Çar unvanını kullanan ilk hükümdar oldu. İtil Bulgarları: İlteber Almış Han zamanında İslamiyet\'i kabul etti; İbn Fadlan "Rihle" eserinde onları anlattı. Doğu Avrupa\'daki İslam\'ın ilk temsilcileridir ve dünya tarihinde kurulmuş ilk Müslüman Türk devletidir (Karahanlılar Orta Asya\'dakidir, karıştırmayın).',
            '- Hazarlar: Museviliği kabul eden ilk ve tek Türk devletidir. Kürk Yolu ile zenginleşmişler, dönemlerine Pax Hazaria (Hazar Barış Çağı) denmiştir. Davalara farklı dinlerden 7 kişinin baktığı Hakimler Heyeti vardır. Emevilerle savaşarak (Türgişlerle birlikte) İslam\'ın yayılmasını bir süre engellemişlerdir. Ordusuna ücretli asker alan ilk ve tek İslam öncesi Türk devletidir.',
            '- Sibirler ve Kıpçaklar (Kumanlar): Sibir "yoldan sapan" demektir, Sibirya\'ya adını vermişlerdir, kadın yöneticileri Boğarık Hatun\'dur. Kıpçakların diğer adları Kuman, Kun ve Rusların verdiği Polovest (bozkır ahalisi) olup sarı/solgun anlamına gelir. Yaşadıkları yere Deşt-i Kıpçak denir. Oğuzlarla mücadeleleri Dede Korkut Hikayeleri\'ne, Ruslarla mücadeleleri İgor Destanı\'na konu olmuştur. Codex Cumanicus sözlüğünü oluşturmuşlar, Altın Orda\'nın Türkleşmesinde ve Eyyubi/Memlük ordularında rol oynamışlardır.'
          ].join('\n'),
          kartlar: [
            { on: 'Türk adı ilk defa hangi kaynaklarda geçer ve bu kaynaklarda ne anlama gelir?', arka: 'Türk adı ilk defa Çin kaynaklarında geçer ve "miğfer" anlamına gelir.' },
            { on: '"Türkiye" adı ilk defa hangi kaynaklarda ve hangi coğrafya için kullanılmıştır?', arka: 'İlk defa Bizans kaynaklarında, önce Orta Asya için daha sonra Anadolu için kullanılmıştır.' },
            { on: 'Orta Asya\'nın en eski kültür merkezi ile en eski Türk kültür merkezi hangileridir?', arka: 'Orta Asya\'nın en eski kültür merkezi Anav, en eski Türk kültür merkezi ise Afanasyevo\'dur.' },
            { on: 'Orta Asya kültür merkezlerinden hangisinde demir ilk kez işlenmiş, hangisinde yerleşik yaşam görülmüştür?', arka: 'Demir ilk kez Karasuk kültür merkezinde işlenmiş, yerleşik yaşam ise Kelteminar\'da görülmüştür.' },
            { on: 'Türk göçlerinin tarih bilimi açısından en önemli sonucu nedir?', arka: 'Türklerin farklı coğrafyalara dağılması nedeniyle Türk tarihinin bir bütün içinde incelenmesi zorlaşmıştır.' },
            { on: 'Tarihte bilinen ilk Türk boyu hangisidir ve hangi lakapla anılırlar?', arka: 'Bilinen ilk Türk boyu İskitlerdir (Sakalar) ve maden işlemeciliğindeki ustalıkları nedeniyle "Bozkır\'ın kuyumcuları" unvanını almışlardır.' },
            { on: 'İskit hükümdarı Alper Tunga, Firdevsi\'nin Şehname adlı eserinde hangi isimle geçer?', arka: 'Afrasiyap (Efresiyap) adıyla geçer.' },
            { on: 'Orta Asya\'da 26 Türk kavmini bir bayrak altında toplayarak ilk Türk siyasi birliğini sağlayan hükümdar kimdir?', arka: 'Asya Hun Devleti hükümdarı Mete Han\'dır.' },
            { on: 'Vatan sevgisinden bahseden ilk Türk hükümdarı kimdir ve hangi olayla bu durumu göstermiştir?', arka: 'Mete Han, Yüeçilere atını ve eşini vermiş ancak millete ait olduğunu söyleyerek çorak bir toprağı vermeyi reddetmiştir.' },
            { on: 'Dünya tarihinde Turan taktiğinin (sahte ricat) ilk uygulandığı savaş hangisidir?', arka: 'Mete Han\'ın Çinlilere karşı yaptığı Payteng Muharebesi\'dir.' },
            { on: '"İstiklali feda etmeyi gülünç ve utanç verici bulurum" sözünü söyleyen Hun yöneticisi kimdir?', arka: 'Kardeşi Hohanyeh\'in Çin\'e bağlanma teklifine karşı çıkan Çiçi\'dir.' },
            { on: 'Attila\'nın Doğu Roma (Bizans) ile yaptığı Margos ve Anatolius antlaşmalarında ticaretin sınır kasabalarında yapılmasının temel amacı nedir?', arka: 'İki toplumun karışmasını ve Hunların kültürel olarak asimile olmasını engellemektir.' },
            { on: 'Attila, Almanların ünlü Nibelungen Destanı\'nda hangi isimle anılmıştır?', arka: 'Etzel adıyla geçmiştir.' },
            { on: 'İstanbul\'u kuşatan ilk Türk devleti hangisidir ve kimlerle ittifak yapmıştır?', arka: 'Avarlar, 619 ve 626 yıllarında Sasanilerle birlikte İstanbul\'u kuşatmıştır.' },
            { on: 'Tuna Bulgarlarında Han unvanını terk edip Çar unvanını kullanan ilk hükümdar kimdir?', arka: 'Simon\'dur.' },
            { on: 'Dünya tarihinde kurulmuş ilk Müslüman Türk devleti hangisidir ve bu süreç hangi eserde anlatılmıştır?', arka: 'İtil Bulgarlarıdır (İlteber Almış Han dönemi) ve Müslümanlaşma süreçleri İbn Fadlan\'ın "Rihle" adlı eserinde anlatılmıştır.' },
            { on: 'İslamiyet öncesi Türk tarihinde Museviliği kabul eden ve ordusuna ücretli asker alan ilk ve tek Türk devleti hangisidir?', arka: 'Hazarlardır.' },
            { on: 'Kıpçakların (Kumanların) Oğuzlarla ve Ruslarla yaptığı mücadeleler hangi iki esere konu olmuştur?', arka: 'Oğuzlarla mücadeleleri Dede Korkut Hikayeleri\'ne, Ruslarla mücadeleleri ise İgor Destanı\'na konu olmuştur.' }
          ]
        },
        {
          id: 'tar-islamiyet-oncesi-2',
          ad: 'İslamiyet Öncesi Türk Tarihi (II)',
          notlar: [
            '- I. Göktürk Devleti (552): Türk adıyla kurulan ilk Türk devletidir. Kurucusu, "kurt" anlamına gelen ve demircilikle uğraşan Aşina boyundan Bumin Kağan\'dır; devleti kuran anlamında İl Kağan unvanını almıştır. 546\'da Avarlar içindeki Töles isyanını bastırmış, Avar hakanının kızını istemesi reddedilince Avarları yenerek Ötüken merkezli devleti kurmuştur.',
            '- İkili Teşkilat: Yönetimi kolaylaştırmak için doğuda kağan (Bumin Kağan), batıda ise aynı sülaleden yabgu (İstemi Yabgu) bulunmuştur; batı iç işlerinde serbest, dış işlerinde doğuya bağlıdır. Çin kışkırtmasıyla batının doğuya ayaklanması ikili teşkilatın devletin yıkılışına zemin hazırlayan yönüdür.',
            '- I. Göktürk\'te Önemli Gelişmeler: Mukan Kağan dönemi en parlak zamandır ve Mete Han\'dan sonra Orta Asya\'da ikinci kez Türk siyasi birliği sağlanmıştır. Batı kanadı yöneticisi İstemi Yabgu, İpek Yolu hakimiyeti için önce Sasanilerle anlaşıp Akhunlara (Eftalitlere) son vermiş, ardından Bizans ile anlaşıp Sasanilere saldırmıştır. Orta Asya\'dan Bizans\'a ilk elçiyi (Manyak / Manieş) Göktürkler göndermiş, Bizans\'tan Zemerkos ve ardından Valentinos gelmiştir.',
            '- I. Göktürk\'ün Zayıflaması ve Bölünmesi (582): Tapo Kağan Budizm\'i benimsediği için halkıyla arası açılmıştır. İstemi Yabgu\'nun oğlu Tardu, Tapo\'yu ve İşbara Kağan\'ı tanımayıp Çin desteğiyle ayaklanınca devlet 582\'de Doğu ve Batı Göktürk olarak ikiye ayrılmıştır. İşbara Kağan (2025 AGS sorusu), Çin\'e haraç ve at vermeyi kabul etse de dilini, kıyafetini, adet ve törelerini değiştirmeyeceğini bildirmiştir. Sonunda iki kanat da Çin esaretine girmiş ve 50 yıllık Çin esareti başlamıştır.',
            '- Bağımsızlık Mücadelesi ve II. Göktürk (Kutluk) Devleti: 639\'da Kürşat, 40 arkadaşıyla Çin\'e karşı Türk tarihinin ilk milli istiklal ayaklanmasını başlatmış ancak başarısız olmuştur; ardından Nişufu da isyan edip başarısız olmuştur. 50 yıllık Çin esaretini Vezir Tonyukuk\'un stratejisiyle Kutluk Kağan sona erdirip Ötüken merkezli Kutluk (II. Göktürk) Devleti\'ni kurmuştur.',
            '- Kutluk Devleti\'nin Önemli İsimleri: Kutluk Kağan\'a "derleyen, toplayan" anlamında İlteriş unvanı verilmiştir ve Çin\'e 46 sefer düzenlemiştir. Vezir Tonyukuk\'a Apa Tarkan ve "Türklerin Bismark\'ı" unvanları verilmiştir; kendi anıtını yazıp diktiği için ilk Türk tarihçisi ve yazarıdır. Kapgan Kağan önemli fetihler yapıp Demir Kapı\'ya (I. Göktürk sınırlarına) ulaşmıştır. Bilge Kağan\'ın kurultaya getirdiği Budizm ve şehirleri surlarla çevirme teklifi, konar-göçer savaşçılığı bozacağı gerekçesiyle Vezir Tonyukuk\'un karşı çıkması üzerine reddedilmiştir. Orhun Abideleri II. Göktürk döneminde yazılmıştır; devlete Karluk, Basmil ve Uygurlar birleşerek son vermiştir.',
            '- Uygurlar: Kelime anlamı akraba, müttefik, şahin gibi dolaşan, hücum eden demektir ve Dokuz Oğuzlar olarak da anılır. Kurucusu Kutluk Bilge Kül Kağan\'dır; başkenti önce Ötüken, sonra Karabalsagun (Ordu Balık; "balık" şehir demektir) olmuştur. En parlak dönemi Moyen Çor (Bayan Çor) zamanıdır; 751 Talas Savaşı sonrası Tarım Havzası ele geçirilmiştir.',
            '- Uygurlarda Din Değişikliği ve Sonuçları: Bögü Kağan, Çin seferi dönüşünde getirdiği 4 Mani rahibiyle Maniheizm\'i benimsemiştir. Hayvansal gıdaların yasaklanmasıyla savaşçılık zayıflamış; Uygurlar yerleşik yaşama geçen ilk Türk devleti olmuştur. "Mani" ışık demek olduğundan hükümdarlara Ay ve Kün unvanları verilmiştir. Çinli seyyah Wang Yen-te (Wang YT) Uygurlardaki tarımdan ve kimsesiz yaşlı/fakir olmamasından övgüyle söz etmiştir.',
            '- Uygurlarda İlkler: Harf hareketli matbaa, kütüphaneler, ilk örgün eğitim, orta oyunu (Türk tiyatrosunun temeli), pandomim, şan ve opera, törelerin yazılı hale getirilmesi, ilk minyatür örnekleri, kağıt para (çav), vakıf teşkilatı, Türk bankacılık sisteminin temeli (faiz, çek, senet), akupunktur ve çiçek aşısı ilk kez Uygurlarda görülmüştür. Resim sanatçısına Bedizci, yaş sıva üzerine yapılan duvar resmine Fresk (Fresko) denir. Kıtlık sonrası Kırgızlar tarafından yıkılmış; Sarı ve Turfan Uygurları olarak ikiye ayrılmışlardır. Moğollar devlet memuru olan Uygurlara "Benim Hocam" diye hitap etmiştir.',
            '- Kırgızlar: Uygurları yıktılar; Cengiz Han\'a itaat eden ilk Türk devletidir (boy değil). Manas Destanı, Yenisey Kitabeleri ve tarihte ilk milletlerarası yarışmaları düzenlemeleriyle bilinirler.',
            '- Karluklar: "Kar yığını" demektir. II. Göktürk\'ü yıktılar, 751 Talas Savaşı\'nda Abbasileri destekleyip İslamiyet\'i kabul eden ilk Türk boyu oldular. Cengiz Han\'a itaat eden ilk Müslüman Türk topluluğudur ve Karahanlıların kuruluşunda etkilidirler.',
            '- Türgişler: Baga Tarkan kendi adına para bastıran ilk Türk hükümdarıdır. Sulu Kağan Orta Asya\'daki Emevi ilerleyişini durdurmuştur. Sarı ve Kara Türgişler olarak ikiye ayrılmışlardır (Uygurların Sarı ve Turfan ayrımıyla karıştırmayın).',
            '- Akhunlar (Eftalitler): Ortadoğu ve Afganistan\'da hüküm sürdüler, Sasanilerdeki Mazdek İsyanı\'nı bastırdılar, Göktürk-Sasani işbirliğiyle yıkıldılar.',
            '- Oğuzlar: "Boy, kabile, kalabalık" demektir; Hazar Denizi-Aral Gölü arasında Oğuz Yabgu Devleti\'ni, ardından İslamiyet\'i kabul edip Büyük Selçuklu, Anadolu Selçuklu ve Osmanlı Devleti\'ni kurdular.'
          ].join('\n'),
          kartlar: [
            { on: 'Türk adıyla kurulan ilk Türk devleti hangisidir ve kurucusu hangi unvanı almıştır?', arka: 'I. Göktürk Devleti\'dir; kurucusu Bumin Kağan\'a "devleti kuran" anlamında İl Kağan unvanı verilmiştir.' },
            { on: 'I. Göktürk Devleti\'nin en parlak dönemi hangi hükümdar zamanında yaşanmıştır?', arka: 'Mete Han\'dan sonra Orta Asya\'da ikinci kez Türk siyasi birliğini sağlayan Mukan Kağan zamanında yaşanmıştır.' },
            { on: 'İstemi Yabgu, İpek Yolu\'na hakim olmak için hangi devletle anlaşıp hangi devletin varlığına son vermiştir?', arka: 'Sasanilerle anlaşarak Akhunların (Eftalitlerin) varlığına son vermiştir.' },
            { on: 'Orta Asya\'dan Bizans\'a ilk elçi gönderen Türk devleti hangisidir ve gönderilen ilk elçinin adı nedir?', arka: 'Göktürklerdir; gönderilen ilk elçi Manyak (Manieş), Bizans\'tan gelen ilk elçi ise Zemerkos\'tur.' },
            { on: 'I. Göktürk Devleti\'nde Budizm\'i kabul etmesi nedeniyle halkıyla arası açılan hükümdar kimdir?', arka: 'Tapo Kağan\'dır.' },
            { on: 'Çin\'e haraç ve kıymetli atlar vermeyi kabul edip dilini, kıyafetini, adet ve törelerini değiştirmeyeceğini söyleyen Göktürk hükümdarı kimdir?', arka: 'İşbara Kağan\'dır.' },
            { on: 'Türk tarihinin Çin\'e karşı başlatılan ilk milli istiklal ayaklanması hangisidir ve kaç yılında yapılmıştır?', arka: '639 yılında Kürşat\'ın 40 arkadaşıyla başlattığı ayaklanmadır.' },
            { on: '50 yıllık Çin esaretini sona erdiren Kutluk Kağan\'a "derleyen, toplayan" anlamında verilen unvan nedir?', arka: 'İlteriş unvanıdır.' },
            { on: 'Orhun Abidelerinin ilkini kendi adına dikip yazdığı için ilk Türk tarihçisi ve yazarı sayılan devlet adamı kimdir?', arka: 'Apa Tarkan ve "Türklerin Bismark\'ı" unvanlarına sahip Vezir Tonyukuk\'tur.' },
            { on: 'Vezir Tonyukuk, Bilge Kağan\'ın kurultaya getirdiği hangi teklife karşı çıkarak reddedilmesini sağlamıştır?', arka: 'Budizm\'i kabul etme ve şehirler kurup etrafını surlarla çevirme teklifine konar-göçer savaşçılığı bozacağı gerekçesiyle karşı çıkmıştır.' },
            { on: 'Orhun Abideleri hangi Türk devleti zamanında yazılmıştır?', arka: 'II. Göktürk (Kutluk) Devleti zamanında yazılmıştır.' },
            { on: 'Uygurların kurucusu kimdir ve en parlak dönemi kimin zamanında yaşanmıştır?', arka: 'Kurucusu Kutluk Bilge Kül Kağan, en parlak dönemi ise Moyen Çor (Bayan Çor) zamanıdır.' },
            { on: 'Uygurlar hangi hükümdar zamanında ve hangi dinin etkisiyle yerleşik yaşama geçmiştir?', arka: 'Bögü Kağan zamanında benimsenen Maniheizm dininin etkisiyle yerleşik yaşama geçmiştir.' },
            { on: 'Uygurlarda resim sanatıyla uğraşanlara ve yaş sıva üzerine yapılan duvar resimlerine ne ad verilir?', arka: 'Resim sanatçılarına Bedizci, yaş sıva üzerine yapılan duvar resimlerine Fresk (Fresko) adı verilir.' },
            { on: 'Uygurlardaki tarımdan ve fakir ile kimsesiz yaşlı bulunmamasından övgüyle bahseden Çinli seyyah kimdir?', arka: 'Wang Yen-te (Wang YT) adlı Çinli seyyahtır.' },
            { on: 'Cengiz Han\'a itaat eden ilk Türk devleti ile ilk Müslüman Türk topluluğu hangileridir?', arka: 'İlk Türk devleti Kırgızlar, ilk Müslüman Türk topluluğu (boy) ise Karluklar\'dır.' },
            { on: 'Kendi adına para bastıran ilk Türk hükümdarı kimdir ve hangi devlete mensuptur?', arka: 'Türgişler\'in hükümdarı Baga Tarkan\'dır.' },
            { on: 'Orta Asya\'daki Emevi ilerleyişini durduran Türgiş hükümdarı kimdir?', arka: 'Sulu Kağan\'dır.' },
            { on: 'Sarı ve Kara olarak ikiye ayrılan Türk devleti ile Sarı ve Turfan olarak ikiye ayrılan Türk devleti hangileridir?', arka: 'Sarı ve Kara olarak ikiye ayrılan Türgişler, Sarı ve Turfan olarak ikiye ayrılan ise Uygurlardır.' },
            { on: 'Sasanilerde çıkan Mazdek İsyanı\'nı bastıran ve Göktürk-Sasani işbirliğiyle yıkılan Türk devleti hangisidir?', arka: 'Akhunlardır (Eftalitler).' }
          ]
        },
        {
          id: 'tar-kultur-medeniyet-1',
          ad: 'İslamiyet Öncesi Türk Devletleri Kültür ve Medeniyeti (I)',
          notlar: [
            '- Sınav Odağı: AGS adayları için siyasi tarihten çok kültür ve medeniyet ünitesi önem taşır.',
            '- Devletin (İl/El) Dört Unsuru: Oksızlık (bağımsızlık), kün (halk), ülke ve teşkilattır. Sınavda doğrudan kavram adı yerine bir metin verilip bağımsızlık vurgusundan oksızlığı bulmak istenebilir. Uygurlarda Maniheizm unvanı olan Kün ile halk anlamındaki kün karıştırılmamalıdır.',
            '- Kut, Küç ve Ülüş: Gök Tanrı tarafından hükümdara ve ailesine verilen üç özelliktir. Kut devleti yönetme yetkisi (siyasi; Hunlarda Tuku, Uygurlarda Yağlakar, Göktürklerde Aşina ailesine verilir), küç askeri güç, ülüş ise pay/histir. Kut anlayışına göre hanedandaki tüm erkeklerin tahta çıkma hakkı olduğundan taht kavgaları çıkmış ve devletler kısa sürede parçalanmıştır. Tanrının hükümdara 7 yıl mühlet verdiğine inanılır; kıtlık veya kuraklık çıkarsa suç Hakan\'a bulunur.',
            '- Üç Devlet Anlayışı: Türk Cihan Hakimiyeti Mefkuresi (güneşin doğduğu yerden battığı yere kadar dünyayı yönetme ideali), Nizam-ı Alem (dünya halklarını Tanrı adına adaletle yönetme) ve Kızılelma (varıldığında sürekli değişen uzun vadeli hedef).',
            '- İkili Teşkilat (Federatif Yapı): Coğrafyanın genişliği nedeniyle ilk kez Asya Hun Devleti\'nde Mete Han tarafından uygulanmıştır. Merkez doğudur (Hakan oturur); batıda hanedandan (kardeş veya amca) biri Yabgu unvanıyla oturur. Batı iç işlerinde serbest, dış işlerinde doğuya bağlıdır; Çin kışkırtmalarıyla batının doğuya saldırması taht kavgalarına ve yıkılışa yol açmıştır.',
            '- Hükümdar Görevleri, Unvanlar ve Semboller: Açı doyurmak ve çıplağı giydirmek sosyal devlet anlayışını gösterir. İslam öncesi unvanlar: Han, hakan, kağan, yabgu, ilteber, ilteriş, idikut, tanhu, şanyu, erkin, ilik, ay tengri (Uygurlar). Sultan, padişah ve şah İslam ile gelir; karıştırılmamalıdır. Semboller: Otağ (hükümdar çadırı; halkınki yurt), nevbet (davul), tuğ (sancak), kur (kemer), berge (kamçı), toy (ziyafet), örgin (taht), kotuz (sorguç), kama, yay, kılıç, ordu. Tıraz, hilat, hutbe ve ok sembol değildir (ok halkta da aynıdır, yay farklıdır).',
            '- Hatun (Katun): Kendine ait otağı/sarayı ve askeri vardır, elçileri kabul eder, kurultaya katılır ve gerektiğinde devlet başkanlığına naiplik yapar. Kurultay kararları "Hakan ile Hatun buyurur ki" diye başlar; Göktürk parasında ve Uygur bayrağında birlikte yer alırlar. Hakan yokken kurultaya Hatun değil Aygıcı başkanlık eder.',
            '- Devlet Görevlileri: Ayuki (hükümet), Aygıcı/Üge (vezir/başbakan), Buyruk (bakan), Tudun (vergi memuru/vali), Tutuk (askeri vali), Apa (sivil yönetici), Ağılıg (hazineden sorumlu), Otaçı/Emçi (hekim), Bitikçi/Tamgacı (yazışma), Yarlıg (Hakan\'ın emri), Tigin (hükümdar oğlu), İnanç/İnal/Ataman (tigin eğitmeni; Selçuklu\'da Atabey, Osmanlı\'da Lala), Şad (ordu komutanı olan hanedan üyesi; örn. Kürşad).',
            '- Kurultay (Toy / Kengeş): Yılda genellikle 2-3 kez (hayvan/mal sayımı ve ülüş dağıtımı için) ve savaş gibi acil durumlarda toplanır. Dini konular dahil her mesele görüşülür ama kurultayda din adamı (kam/baksı) yer almaz. Soruya göre hem danışma hem karar organı olabilir (Bilge Kağan\'ın Budizm teklifini reddetmesi karar organı örneğidir). Üyelere toygun, oturma düzenine orun denir; boy beylerinin kurultaya veya ziyafete katılmaması isyan sebebi sayılır. Diğer devletlerdeki meclis adları: Tabgaçlarda Nazırlar Meclisi, Hazarlarda İhtiyarlar Meclisi, Peçeneklerde Komenton, Tuna Bulgarlarında Millet Meclisi, Avrupa Hunlarında Seçkinler Meclisi.',
            '- Sosyal Hayat ve Hiyerarşi: Alttan üste sıralama: Oguş (aile), Urug (sülale), Boy/Bod, Budun/Bodun (millet), İl/El (devlet). Anne ög, baba kang, evlilik tek eşli (monogami), düğün törün, eğlence şölen, içecek kımız, halk çadırı yurt, bahar bayramı Nevruz\'dur.',
            '- Konar-Göçer Yaşamın Etkileri: Bağımsızlık duygusu gelişmiş, mimari eser ve tarım görülmemiş, taşınabilir sanat eserleri yapılmış, yazı geç kullanılmış, toprak mülkiyeti ve sosyal sınıf ayrımı oluşmamış, hapis cezaları 10 günü geçmemiş, dokumacılık-halıcılık-çadırcılık gelişmiş, ordu-millet anlayışı doğmuştur.',
            '- Hukuk (Töre): Yazısız hukuk kurallarıdır; Hakan\'ın yasaları, kurultay kararları ve geleneklerle oluşur. Hakan kurultayda töreyi değiştirebilir ancak töreye uymazsa görevden alınabilir. Törenin dört değişmez hükmü: Könilik (adalet), uzluk (iyilik), tüzlük (eşitlik), kişilik (insanlık). Mahkeme yargı, yargıç yargan/yargıcı, suçlu yazuk, devlet-vatandaş arası yazısız sözleşme tüz adını alır. Belirli suçlarda (barış zamanı hançer çekmek, bağlı at çalmak, tecavüz) idam vardır.',
            '- Ordu: Ordu-millet anlayışı vardır, ücretsizdir (Hazarlar hariç), askerlik özel meslek değildir. Mete Han MÖ 209\'da onlu sistemi kurmuştur (Kara Kuvvetleri kuruluşu). Keşif birliği yelme (Osmanlı\'da akıncı), asker sü/er, ordu komutanı tarkan (Oğuzlarda subaşı), kağan muhafızları börüdür (Göktürklerin diğer adı Börüler). Türkler dünyayı en çok askerlik alanında etkilemiştir (onlu sistem, et konservesi/bastırma, üzengi, ceket-pantolon-çizme, Turan/sahte ricat/kurt kapanı). Turan taktiği uygulanan savaşlar: Payteng, 1071 Malazgirt, 1396 Niğbolu, 1526 Mohaç ve Büyük Taarruz.'
          ].join('\n'),
          kartlar: [
            { on: 'İslamiyet öncesi Türk devlet anlayışında "oksızlık" ne anlama gelir ve devletin diğer üç unsuru nelerdir?', arka: 'Oksızlık bağımsızlık demektir; devletin diğer unsurları kün (halk), ülke ve teşkilattır.' },
            { on: 'İslamiyet öncesi Türklerde hükümdarlık yetkisini ifade eden "kut" anlayışının devlet yönetimine en büyük olumsuz etkisi nedir?', arka: 'Hanedandaki tüm erkeklerin tahta çıkma hakkı bulunduğu için taht kavgalarına ve devletlerin kısa ömürlü olup parçalanmasına yol açmıştır.' },
            { on: 'Gök Tanrı tarafından hükümdara verilen kut, küç ve ülüş kavramları sırasıyla neyi ifade eder?', arka: 'Kut siyasi yönetim yetkisini, küç askeri gücü, ülüş ise bolluğun halka adaletli paylaştırılmasını ifade eder.' },
            { on: 'İslamiyet öncesi Türk devletlerinde halkın kaldığı çadır ile hükümdarın kaldığı çadır hangi isimlerle ayırt edilir?', arka: 'Halkın kaldığı çadıra yurt, hükümdarın kaldığı büyük çadıra ise otağ denir.' },
            { on: 'İkili teşkilat ilk kez hangi devlette kim tarafından uygulanmıştır ve batı kanadı yöneticisi hangi unvanı alır?', arka: 'İlk kez Asya Hun Devleti\'nde Mete Han tarafından uygulanmıştır; batı kanadı yöneticisi Yabgu unvanını alır.' },
            { on: 'Hakan\'ın bulunmadığı durumlarda kurultaya Hatun mu başkanlık eder, yoksa başka bir görevli mi?', arka: 'Hatun devlet başkanlığına naiplik yapar ancak kurultaya Aygıcı (vezir) başkanlık eder.' },
            { on: 'Göktürk parasında ve Uygur bayrağında Hakan ile Hatun\'un birlikte yer alması tarihsel olarak nasıl yorumlanır?', arka: 'Kadının devlet yönetiminde ve idari hayatta söz sahibi ve etkili olduğunu gösterir.' },
            { on: 'İslamiyet öncesi Türk devletlerinde hükümet, vezir ve bakan kavramlarının karşılıkları nelerdir?', arka: 'Hükümet ayuki, vezir aygıcı (üge), bakan ise buyruk olarak adlandırılır.' },
            { on: 'İslamiyet öncesi Türklerde tiginlerin eğitiminden sorumlu devlet adamlarına ne ad verilir ve bu görev Selçuklu ile Osmanlı\'da hangi isimleri almıştır?', arka: 'İnanç, inal veya ataman denir; bu görev Selçuklu\'da Atabey, Osmanlı\'da Lala adını almıştır.' },
            { on: 'Kurultayda dini meseleler görüşülmesine rağmen kimler kurultay üyesi olarak yer almaz?', arka: 'Kam, şaman veya baksı adı verilen din adamları kurultayda yer almaz.' },
            { on: 'Kurultayda boy beylerinin oturma düzenine ve kurultaya katılan üyelere ne ad verilir?', arka: 'Oturma düzenine orun, kurultaya katılan üyelere ise toygun adı verilir.' },
            { on: 'Hazarlar ve Peçeneklerde kurultaya (meclise) verilen özel isimler nelerdir?', arka: 'Hazarlarda İhtiyarlar Meclisi, Peçeneklerde ise Komenton adı verilir.' },
            { on: 'İslamiyet öncesi Türk toplumunun alttan üste doğru hiyerarşik sıralaması nasıldır?', arka: 'Oguş (aile), urug (sülale), boy (bod), budun (millet) ve il (devlet) şeklindedir.' },
            { on: 'Konar-göçer yaşam tarzının hukuk alanına yansıyan en belirgin iki sonucu nedir?', arka: 'Yazı geç kullanıldığı için yazısız hukuk kuralları (töre) gelişmiş ve mimari yapı olmadığı için hapis cezaları 10 günü geçmemiştir.' },
            { on: 'Törenin dört değişmez hükmü ve Türkçe karşılıkları nelerdir?', arka: 'Könilik (adalet), uzluk (iyilik), tüzlük (eşitlik) ve kişilik (insanlık) kurallarıdır.' },
            { on: 'Devlet ile vatandaşın karşılıklı görevlerini bildiren yazısız sözleşmeye ne ad verilir?', arka: 'Tüz adı verilir (günümüzdeki tüzük kelimesi buradan gelir).' },
            { on: 'İslamiyet öncesi Türk ordusunda düşmanın durumunu öğrenmek için gönderilen keşif ve istihbarat birliğine ne ad verilir?', arka: 'Yelme adı verilir (Osmanlı Devleti\'ndeki akıncı birliklerinin karşılığıdır).' },
            { on: 'İslamiyet öncesi Türk devletlerinde orduda ücretli asker bulunduran tek devlet hangisidir?', arka: 'Hazarlardır; diğer Türk devletlerinde ordu-millet anlayışı gereği askerlik ücretsizdir.' }
          ]
        },
        {
          id: 'tar-ilk-turk-islam-1',
          ad: 'İlk Türk İslam Devletleri (I)',
          notlar: [
            '- İslamiyet ve Orta Asya (Karıştırmayın): İslamiyet doğduğunda Orta Asya\'da Göktürk Devleti vardı; 751 Talas Savaşı sırasında ise Orta Asya\'daki en güçlü Türk devleti (744\'te kurulan) Uygurlardır.',
            '- Türklerin İslamiyet\'i Kabulü: Emeviler (Kuteybe bin Müslim) dönemindeki baskı sonucu zorla geçiş ve 751 Talas Savaşı sonrası Karlukların hoşgörüyle geçişi olmak üzere iki temel görüş vardır. Emevilerin Arap olmayan Müslümanları ikinci sınıf sayıp vergi/cizye almasına Mevali politikası denir; Abbasilerin bu politikayı terk etmesi ve Gök Tanrı inancıyla İslam arasındaki benzerlikler (tek tanrı, ahiret, temizlik, ahlak) geçişi hızlandırmıştır.',
            '- Abbasi Şehirleri (Sınavda Çıkar): Abbasiler Türklerin Araplarla karışmasını önlemek için Samarra şehrini, Bizans sınırını korumak için ise Avasım şehirlerini (Tarsus, Diyarbakır, Gaziantep, Kilis, Osmaniye, Antakya) kurmuştur.',
            '- 751 Talas (Taraz / Atlık) Savaşı: Karlukların 5. günde Abbasilerin yanında savaşa girmesiyle Çin yenilmiştir. Sonuçları: Karluklar topluca İslamiyet\'i kabul eden ilk Türk boyu oldu, Batı Türkistan\'ın Çinlileşmesi engellendi (William Bartold\'un vurguladığı sonuç), Tarım Havzası Uygurların eline geçti, esir Çinlilerden kağıt, matbaa, mürekkep, pusula ve barut öğrenildi. Kağıt İslam dünyasında ilk kez Semerkant\'ta üretildi.',
            '- Şehir Unvanları: Semerkant "Şehirlerin Şahı", Kaşgar "Kaşı / Işıldayan İnci", Buhara "İslam\'ın Roması", İsfahan "Nısf-ı Cihan" olarak anılır.',
            '- Karahanlılar (840-1212): Orta Asya\'da kurulan ilk Müslüman Türk devleti ve İslamiyet\'i resmi din olarak kabul eden ilk büyük Türk İslam devletidir (İtil Bulgarları ilk Türk devletidir, karıştırmayın). Karluk, Yağma, Çiğil ve Tuhsi (Tohsi) olmak üzere 4 Türk boyundan oluşur (Oğuz ve Peçenek yoktur). Merkezi Balasagun\'dur; kurucusu Satuk Buğra Han değil, Bilge Kül Kadır Han\'dır (Uygur kurucusu Kutluk Bilge Kül Kağan ile karıştırmayın).',
            '- Karahanlıların Özellikleri ve İlkleri: Satuk Buğra Han Müslüman olunca Abdülkerim adını almıştır. Resmi dilin Türkçe (Uygur alfabesi) olması ve halkın Türklerden oluşması ulusçuluğu; Han/Hakan unvanları ve ikili teşkilat ise İslam öncesi geleneklerin devamını gösterir. Tamgaç Buğra Han döneminde açılan Semerkant Medresesi ile dünya tarihinde ilk burslu öğrencilik sistemi başlamıştır. İlk Türk İslam yazılı edebi eserleri (Kutadgu Bilig, Divanü Lügati\'t-Türk, Atabetü\'l-Hakayık, Divan-ı Hikmet) ve ilk Türk İslam mimari eserleri bu dönemde verilmiştir. Gulam sistemi ve ribatların (hem kale hem gazi sığınağı hem de İslam\'ı yayma/ticaret merkezi) ilk örnekleri Karahanlılarda görülür. Doğu ve Batı olarak ikiye ayrılan devlete Harzemşahlar ve Kara Hıtaylar son vermiştir.',
            '- Gazneliler / Yeminiler (963-1187): Kurulduğu yerin (Afganistan-Gazne) adını almıştır; kurucusu Alp Tigin\'dir. Sebük Tigin\'in oğlu Mahmut\'a yazdığı Pendname adlı eseri vardır. Gazneli Mahmut, Şii Büveyhoğullarına karşı Abbasi halifesini koruduğu için dünya tarihinde "Sultan" unvanını kullanan ilk Türk hükümdarı olmuştur. Hindistan\'a 17 sefer düzenleyerek bugünkü Pakistan ve Bangladeş\'in temelini atmış, 16. sefer olan Somnat Seferi\'nde Şiva tapınağındaki putları kırdığı için "Put Kırıcı" unvanını almıştır. İlk 4 sefere katılan ve "Sarayımın en değerli hazinesi" denilen Biruni, Tahkiku Ma li\'l-Hind eserini yazmıştır. Büyük Selçuklulara karşı 1035 Nesa, 1038 Serahs ve 1040 Dandanakan savaşlarını kaybederek yıkılış sürecine girmiş, çok uluslu yapı nedeniyle zayıflayıp 1187\'de Afgan yerli kabilesi Gurlular tarafından yıkılmıştır.',
            '- Büyük Selçuklu Devleti / Horasan Selçukluları (1040-1157): Gerçek adı Horasan Selçuklularıdır; başkentleri Nişabur, Rey ve İsfahan olup İran\'da kurulduğu için resmi dili Farsçadır. "Demiryaylı" lakaplı Dukak Bey Cent şehrinde Müslüman olmuş, yerine Selçuk Bey geçmiştir. Oğlu Arslan Yabgu, Gazneli Mahmut tarafından Kalincar Kalesi\'ne hapsedilince Mikail\'in oğulları Tuğrul ve Çağrı beyler başa geçmiştir. 1040 Dandanakan Savaşı ile devlet resmen Tuğrul Bey tarafından kurulmuştur. Çağrı Bey 1015-1021 arasında Anadolu\'ya yurt edinmek amacıyla keşif seferleri yapmıştır.',
            '- Tuğrul Bey ve Alparslan Dönemi: Büyük Zap Suyu\'ndaki öncü yenilgisinin ardından Bizans ile ilk büyük savaş 1048 Pasinler Savaşı\'dır (Gürcü Kralı Liparit esir alındı). 1055 Bağdat Seferi ile halifeyi Büveyhoğullarından kurtaran Tuğrul Bey, 1058\'de taç giyerek "Doğunun ve Batının Hükümdarı/Sultanı" unvanını almış (din ve devlet işleri ayrılmış), ardından Arslan Besasiri\'nin öldürülmesiyle Büveyhoğullarına son vermiştir. Sultan Alparslan, vezir Amidülmülk\'ün yerine Nizamülmülk\'ü (ilk Atabey) getirmiş, 1064\'te Ani\'yi fethettiği için halifeden "Ebu\'l-Feth" (Fetihlerin Babası) unvanını almıştır.',
            '- 1071 Malazgirt Savaşı (Muş - Rahve Ovası): Turan (hilal/sahte ricat) taktiği uygulanmış, Bizans ordusundaki Peçenekler (ve Uzlar, Kumanlar) taraf değiştirmiştir. Sonuçları: Anadolu\'nun kapısı Türklere açıldı ("Yurt Açan" savaş; Miryokefalon "Yurt Tutan", Büyük Taarruz "Yurt Kurtaran"dır), Bizans İmparatoru Romen Diyojen esir düştü, Alparslan\'a "İslam Ülkelerinin Sultanı" unvanı verildi, Bizans Avrupa\'dan yardım isteyince Haçlı Seferleri başladı ve "kılıç hakkı" gereği Anadolu\'da ilk Türk beylikleri kuruldu.',
            '- Melikşah Dönemi ve Yıkılış: En parlak dönemdir (Yemen, Aden, Suriye, Şam, Kudüs fethedildi; Melikşah\'a da Doğunun ve Batının Hükümdarı unvanı verildi). Ancak Hasan Sabbah\'ın Batınilik (Haşhaşilik - Alamut Kalesi) suikastları (Nizamülmülk\'ün öldürülmesi), Melikşah sonrası taht kavgaları, Abbasilerin gizli faaliyetleri, Atabeylerin bağımsızlık istekleri, 1141 Katvan Savaşı\'nın kaybedilmesi ve Oğuzların Sultan Sencer\'i esir almasıyla 1157\'de yıkılmıştır. Urfalı Mateos Vekayinamesi Alparslan ve Melikşah dönemlerini anlatır.',
            '- Parçalanma Sonrası Ortaya Çıkanlar (Tuzak): Irak, Kirman, Suriye ve Türkiye Selçukluları kurulmuştur (Horasan Selçukluları sonradan ortaya çıkanlardan değildir). Atabeylikler: Şam (Börüler), Musul-Halep (Zengiler), Azerbaycan (İldenizliler) ve Fars (Salgurlar).'
          ].join('\n'),
          kartlar: [
            { on: 'İslamiyet doğduğunda ve 751 Talas Savaşı sırasında Orta Asya\'da bulunan en güçlü Türk devletleri sırasıyla hangileridir?', arka: 'İslamiyet doğduğunda Göktürkler, 751 Talas Savaşı sırasında ise Uygurlar bulunmaktadır.' },
            { on: 'Emevilerin Arap olmayan Müslümanları ikinci sınıf görüp onlardan vergi alma politikasına ne ad verilir?', arka: 'Mevali politikası adı verilir.' },
            { on: 'Abbasilerin Türklerin Araplarla karışmasını önlemek ve Bizans sınırını korumak amacıyla kurduğu şehirler hangileridir?', arka: 'Araplarla karışmayı önlemek için Samarra, Bizans sınırını korumak için ise Avasım şehirleri kurulmuştur.' },
            { on: '751 Talas Savaşı\'nın tarihçiler (örneğin William Bartold) tarafından vurgulanan en önemli sonucu nedir?', arka: 'Batı Türkistan\'ın Çinlileşmesinin engellenmesi ve Türkistan\'a İslam medeniyetinin hakim olmasıdır.' },
            { on: 'Talas Savaşı sonrasında kağıt İslam dünyasında ilk defa hangi şehirde üretilmiştir ve bu şehrin unvanı nedir?', arka: 'İlk defa Semerkant\'ta üretilmiştir ve unvanı "Şehirlerin Şahı"dır.' },
            { on: 'İslam dünyasında "Işıldayan İnci" ve "İslam\'ın Roması" unvanlarıyla anılan şehirler sırasıyla hangileridir?', arka: '"Işıldayan İnci" Kaşgar, "İslam\'ın Roması" ise Buhara\'dır.' },
            { on: 'Karahanlılar Devleti\'ni oluşturan dört Türk boyu hangileridir?', arka: 'Karluk, Yağma, Çiğil ve Tuhsi (Tohsi) boylarıdır.' },
            { on: 'Karahanlılar Devleti\'nin resmi kurucusu kimdir ve hangi hükümdar zamanında İslamiyet kabul edilmiştir?', arka: 'Kurucusu Bilge Kül Kadır Han\'dır; İslamiyet ise Abdülkerim adını alan Satuk Buğra Han zamanında kabul edilmiştir.' },
            { on: 'Dünya tarihinde ilk burslu öğrencilik sistemi hangi devlette ve hangi medresede başlatılmıştır?', arka: 'Karahanlılar Devleti\'nde, Tamgaç Buğra Han zamanında açılan Semerkant Medresesi\'nde başlatılmıştır.' },
            { on: 'İlk Türk İslam devletlerinde hem kale hem gazi sığınağı hem de ticaret ve İslam\'ı yayma merkezi olarak kullanılan yapıya ne ad verilir?', arka: 'Ribat adı verilir ve ilk örnekleri Karahanlılarda görülmüştür.' },
            { on: 'Dünya tarihinde "Sultan" unvanını kullanan ilk Türk hükümdarı kimdir ve bu unvanı hangi olay üzerine almıştır?', arka: 'Şii Büveyhoğullarına karşı Abbasi halifesini koruduğu için Gazneli Mahmut\'a verilmiştir.' },
            { on: 'Gazneli Mahmut\'a "Put Kırıcı" unvanı hangi sefer sonrasında verilmiştir?', arka: 'Hindistan\'a yaptığı 16. sefer olan Somnat Seferi\'nde Şiva tapınağındaki putları kırması üzerine verilmiştir.' },
            { on: 'Gazneli Mahmut\'un "Sarayımın en değerli hazinesi" dediği ve Tahkiku Ma li\'l-Hind eserini yazan bilim insanı kimdir?', arka: 'Biruni\'dir.' },
            { on: 'Hangi savaş sonucunda Gazneliler yıkılış sürecine girerken Büyük Selçuklu Devleti kurulmuştur?', arka: '1040 Dandanakan Savaşı sonucunda gerçekleşmiştir.' },
            { on: 'Büyük Selçuklu Devleti\'nin resmi dilinin Farsça olmasının temel sebebi nedir?', arka: 'Devletin İran coğrafyasında kurulması ve halkın çoğunluğunun Farslardan oluşmasıdır.' },
            { on: 'Büyük Selçuklu Devleti ile Bizans arasındaki ilk büyük savaş hangisidir ve kim esir alınmıştır?', arka: '1048 Pasinler Savaşı\'dır; bu savaşta Gürcü Kralı Liparit esir alınmıştır.' },
            { on: 'Büyük Selçuklu Devleti\'nde "Doğunun ve Batının Hükümdarı/Sultanı" unvanını alan iki hükümdar kimlerdir?', arka: 'İlk olarak 1058\'de Tuğrul Bey, daha sonra Sultan Melikşah almıştır.' },
            { on: '1064 yılında Ani Kalesi\'ni fethettiği için Abbasi halifesi tarafından "Ebu\'l-Feth" unvanı verilen hükümdar kimdir?', arka: 'Sultan Alparslan\'dır.' },
            { on: 'Tarihimizde "Yurt Açan", "Yurt Tutan" ve "Yurt Kurtaran" olarak adlandırılan savaşlar sırasıyla hangileridir?', arka: 'Yurt Açan 1071 Malazgirt Savaşı, Yurt Tutan Miryokefalon Savaşı, Yurt Kurtaran ise Büyük Taarruz\'dur.' },
            { on: '1141 yılında Büyük Selçuklu Devleti\'nin yıkılış sürecini hızlandıran savaş hangisidir?', arka: 'Kara Hıtaylara kaybedilen Katvan Savaşı\'dır.' }
          ]
        },
        {
          id: 'tar-ilk-turk-islam-2',
          ad: 'İlk Türk İslam Devletleri (II)',
          notlar: [
            '- Mısır\'da Kurulan Türk İslam Devletleri (Kuruluş Sırası): Sıralama Tolunoğulları, İhşidiler (Akşitler), Eyyubiler ve Memlükler şeklindedir. "TEMA" kodlaması kuruluş sırasını vermez, karıştırmayın.',
            '- Tolunoğulları (868-905): Mısır\'da kurulan ilk Türk İslam devletidir ve bir Tevaif-i Mülk (Abbasilerin zayıflamasıyla kendi topraklarında kurulan küçük devletçikler) devletidir. Kurucusu vali Tolunoğlu Ahmet (Tolun = dolunay), en parlak dönemi Humareveyh zamanıdır. Bentler, barajlar, sulama kanalları ve Müslüman-gayrimüslim ayrımı yapmadan ücretsiz sağlık/ilaç hizmeti veren Maristan adlı hastaneler inşa etmişlerdir. 905\'te Abbasiler tarafından yıkılmıştır.',
            '- İhşidiler / Akşitler (935-969): Mısır\'da kurulan ikinci Türk İslam devleti ve bir Tevaif-i Mülk devletidir. Kurucusu vali Muhammed bin Togaç\'tır; İhşid "prens" demektir. Hicaz bölgesine (Mekke ve Medine) hakim olan ilk Türk İslam devleti olduğu için kurucusuna nur yüzlü, parlak anlamında "Akşit" unvanı verilmiştir. Şii Fatımiler son vermiştir.',
            '- Kısa Ömürlü Olma Nedeni (Sınavda Çıkar): Tolunoğulları (37 yıl) ve İhşidilerin (34 yıl) kısa ömürlü olmasının temel sebebi yöneticilerin Türk, halkın Arap olması ve devlet-millet bütünlüğünün sağlanamamasıdır.',
            '- Eyyubiler: Kurucusu Selahaddin Eyyubi\'dir. Hıttin Savaşı ile Haçlıları yenerek Kudüs\'ü geri almıştır. Hadimü\'l-Haremeyn (Mekke ve Medine\'nin hizmetçisi; ileride Yavuz Sultan Selim de kullanacaktır), İslam\'ın Saf Kahramanı ve Şarkın En Sevgili Sultanı unvanlarını almıştır.',
            '- Memlükler (El-Devletü\'t-Türkiyye): Kurucusu Aybek\'tir; kelime anlamı köle veya kölemen demektir. Diğer adı "El-Devletü\'t-Türkiyye"dir (Türkiye Selçuklu ile karıştırmayın). Resmi dilleri Türkçe ve Arapçadır. Veraset sistemleri farklıdır; kut anlayışı/babadan oğula geçiş yoktur, emir denilen komutanlar da başa geçebildiği için sık taht değişikliği yaşanmıştır. Abbasi halifeliğini korumuşlar ancak halife ile sultan yetkilerini ayrı tutmuşlardır. 1260 Ayn Calut ve 1277 Elbistan savaşlarında Moğolları durdurmuş, 1516 Mercidabık ve 1517 Ridaniye savaşları sonucu Yavuz Sultan Selim tarafından yıkılmışlardır.',
            '- Anadolu\'da İlk Türk İslam Beylikleri (1071 Malazgirt Sonrası): Kılıç hakkı anlayışıyla 5 büyük (D-S-M-A-Ç: Danışmentliler, Saltuklular, Mengücekliler, Artuklular, Çaka) ve 5 küçük beylik kurulmuştur. Hepsine (Çaka hariç topraklarını Bizans almıştır) Anadolu Selçuklu Devleti son vermiştir.',
            '- Danışmentliler: Danışment Ahmet Gazi tarafından Sivas, Tokat, Amasya ve Malatya civarında kurulmuştur. Haçlılarla mücadele etmişlerdir. Eserleri: Kayseri Ulu Camii ve Anadolu\'da kurulan ilk medrese olan Tokat Niksar\'daki Yağıbasan Medresesi.',
            '- Saltuklular: 1072\'de Ebul Kasım tarafından Erzurum ve çevresinde kurulmuştur; bazı kaynaklara göre Anadolu\'da kurulan ilk Türk İslam devleti kabul edilir. Kadın hükümdarı Mama Hatun vardır. Eserleri: Kale Camii, Tepsi Minare, Üç Kümbetler, Mama Hatun Türbesi, Micingerd Kalesi.',
            '- Mengücekliler: Mengücek Gazi tarafından Erzincan ve Divriği civarında kurulmuştur. 1921 ve 1939 Erzincan depremleri nedeniyle günümüze çok eseri kalmamıştır. Divriği Ulu Camii 1985\'ten beri UNESCO tarafından koruma altına alınan ilk eserimizdir. Fizik ve tıp alimi Muvaffaküddin Abdüllatif Erzincan Sarayı\'nda bilime hizmet etmiştir.',
            '- Artuklular: Artuk Bey tarafından Anadolu\'da üç şube (Hasankeyf, Harput, Mardin) şeklinde kurulmuştur. Eserleri: Malabadi Köprüsü (Diyarbakır Silvan\'da Batman Çayı üzerinde), Hatuniye Medresesi, Necmettin Külliyesi, Koçhisar Ulu Camii, Semanin Medresesi. Marco Polo dokuma sanayisini övmüştür; robotik ve sibernetik biliminin kurucusu El-Cezeri bu devlette yaşamıştır.',
            '- Çaka Beyliği: İzmir\'de ilk Türk denizcisi Çaka Bey tarafından kurulmuştur. 1081\'de kurduğu donanma günümüzde Deniz Kuvvetleri Komutanlığı\'nın kuruluş yıldönümü olarak kutlanır. 1090\'da Peçeneklerle İstanbul\'u kuşatmıştır. Bizans kışkırtmasıyla damadı I. Kılıçarslan tarafından öldürtülmüş, topraklarını Bizans almıştır. Sınav Tuzağı: Çaka Beyliği\'nin günümüze ulaşan hiçbir eseri yoktur.',
            '- 5 Küçük Beylik: Dilmaçoğulları (Bitlis), Çubukoğulları (Harput), Tanrıvermişoğulları (Efes), Ahlatşahlar/Sökmenliler (Ahlat), İnaloğulları/Yınaloğulları (Diyarbakır).',
            '- Akkoyunlular: En önemli hükümdarı Uzun Hasan\'dır (1473 Otlukbeli Savaşı\'nda Fatih\'e yenildi). Kur\'an-ı Kerim\'i Türkçeye çevirmişler ve Dede Korkut Hikayeleri\'ni yazıya geçirmişlerdir. Ali Kuşçu, Celaleddin Devvani ve İsa Savcı burada yetişmiştir.',
            '- Karakoyunlular: Kurucusu Bayram Hoca, başkenti Erciş\'tir. Azerbaycan\'ın Türkleşmesinde etkili olmuşlardır; Akkoyunlular son vermiştir.',
            '- Safeviler, Babürler ve Harzemşahlar: Safeviler İran\'da kurulmuş Şii karakterli devlettir; 1514 Çaldıran\'da Yavuz\'a yenilmişlerdir. Babür Şah 1526\'da Hindistan\'da devleti kurmuş (eseri Babürname), Şah Cihan eşi için Tac Mahal\'i yaptırmıştır. Harzemşahlar kendilerini Büyük Selçuklu\'nun devamı görmüş; vali İnalcık\'ın Moğol tüccarlarını öldürmesi Otrar Faciası\'na yol açmıştır. 1230 Yassıçemen\'de Anadolu Selçuklu\'ya yenilmiş, İlhanlılar son vermiştir.',
            '- Timur Devleti: "Bilginler Devleti" olarak anılır (Hüseyin Baykara, Uluğ Bey, Ali Şir Nevai, Ali Kuşçu). 1402 Ankara Savaşı\'yla Osmanlı\'yı Fetret Devri\'ne sokmuş, Altın Orda\'yı parçalayarak Rusların güçlenmesini sağlamıştır.',
            '- Cengiz İmparatorluğu (Moğollar): Gerçek adı Temuçin olan Cengiz Han 1206 kurultayında seçilmiş ve Yasaname-i Büzürg\'ü oluşturmuştur. Devlet 4\'e ayrılmıştır: Altın Orda (Karadeniz kuzeyi, Müslüman, Timur yıktı), Çağatay (Doğu Türkistan, Müslüman, Timur yıktı), İlhanlılar (İran, Müslüman, 1258\'de Abbasilere son verdi, 1243 Kösedağ\'da TSD\'yi yendi) ve Kubilay (Çin, Budist, Marco Polo ziyaret etti).'
          ].join('\n'),
          kartlar: [
            { on: 'Mısır\'da kurulan ilk Türk İslam devleti hangisidir ve kurucusu kimdir?', arka: 'Kurucusu Tolunoğlu Ahmet olan Tolunoğulları Devleti\'dir.' },
            { on: 'Tolunoğulları ve İhşidiler için kullanılan "Tevaif-i Mülk" kavramı ne anlama gelir?', arka: 'Abbasilerin zayıflamasıyla kendi toprakları içinde ortaya çıkan küçük devletçikler demektir.' },
            { on: 'Mekke ve Medine\'yi kapsayan Hicaz bölgesine hakim olan ilk Türk İslam devleti hangisidir?', arka: 'Kurucusu Muhammed bin Togaç\'a "Akşit" unvanının verildiği İhşidilerdir.' },
            { on: 'Mısır\'da kurulan Tolunoğulları ve İhşidiler devletlerinin kısa ömürlü olmasının temel sebebi nedir?', arka: 'Yöneticilerinin Türk, halkının Arap olması nedeniyle devlet-millet bütünleşmesinin sağlanamamasıdır.' },
            { on: 'Hıttin Savaşı ile Haçlıları yenerek Kudüs\'ü geri alan ve "Hadimü\'l-Haremeyn" unvanını kullanan hükümdar kimdir?', arka: 'Eyyubiler Devleti\'nin kurucusu Selahaddin Eyyubi\'dir.' },
            { on: 'Diğer adı "El-Devletü\'t-Türkiyye" olan ve kelime anlamı "köle, kölemen" olan Türk İslam devleti hangisidir?', arka: 'Kurucusu Aybek olan Memlükler Devleti\'dir.' },
            { on: 'Memlükler Devleti\'nin veraset sistemini diğer Türk devletlerinden ayıran temel özellik nedir?', arka: 'Kut anlayışı ve babadan oğula geçiş olmaması, "emir" adı verilen komutanların da sultan olabilmesidir.' },
            { on: 'Memlükler Devleti dünya tarihinde Moğolları hangi iki savaşta mağlup ederek durdurmuştur?', arka: '1260 Ayn Calut ve 1277 Elbistan savaşlarında durdurmuştur.' },
            { on: 'Anadolu\'da kurulan ilk medrese olan Yağıbasan Medresesi hangi beylik tarafından ve hangi ilimizde yapılmıştır?', arka: 'Danışmentliler tarafından Tokat\'ın Niksar ilçesinde yapılmıştır.' },
            { on: 'Bazı kaynaklara göre Anadolu\'da kurulan ilk Türk İslam devleti kabul edilen ve Mama Hatun Türbesi ile Üç Kümbetler\'i bırakan beylik hangisidir?', arka: 'Erzurum ve çevresinde kurulan Saltuklulardır.' },
            { on: 'Türkiye\'de UNESCO tarafından koruma altına alınan ilk eserimiz hangisidir ve hangi beylikten kalmıştır?', arka: '1985\'te koruma altına alınan ve Mengüceklilerden kalan Divriği Ulu Camii\'dir.' },
            { on: 'Anadolu\'da üç şube (Hasankeyf, Harput, Mardin) şeklinde kurulan ve günümüze Malabadi Köprüsü\'nü bırakan beylik hangisidir?', arka: 'Artuklulardır.' },
            { on: 'Robotik ve sibernetik biliminin kurucusu kabul edilen El-Cezeri hangi beylik döneminde yaşamıştır?', arka: 'Artuklular döneminde yaşamıştır.' },
            { on: 'İlk Türk denizcisi Çaka Bey\'in 1081\'de kurduğu donanma günümüzde neyin kuruluş yıldönümü olarak kutlanmaktadır?', arka: 'Türk Deniz Kuvvetleri Komutanlığı\'nın kuruluş yıldönümü olarak kutlanmaktadır.' },
            { on: 'Anadolu\'da Malazgirt sonrası kurulan beş büyük beylikten hangisinin günümüze ulaşan hiçbir mimari eseri yoktur?', arka: 'Topraklarına Bizans\'ın son verdiği Çaka Beyliği\'nin günümüze ulaşan eseri yoktur.' },
            { on: 'Dede Korkut Hikayeleri\'ni yazıya geçiren ve 1473 Otlukbeli Savaşı\'nda Fatih Sultan Mehmet\'e yenilen devlet hangisidir?', arka: 'En önemli hükümdarı Uzun Hasan olan Akkoyunlulardır.' },
            { on: 'Azerbaycan\'ın Türkleşmesinde etkili olan ve başkenti Erciş olan Türk İslam devleti hangisidir?', arka: 'Kurucusu Bayram Hoca olan Karakoyunlulardır.' },
            { on: 'Şah Cihan\'ın eşi Mümtaz Mahal için yaptırdığı Tac Mahal hangi Türk İslam devletinden günümüze kalmıştır?', arka: 'Hindistan\'da kurulan Babür İmparatorluğu\'ndan kalmıştır.' },
            { on: '1230 Yassıçemen Savaşı\'nda Anadolu Selçuklu Devleti\'ne yenilen ve Cengiz Han ile Otrar Faciası\'nı yaşayan devlet hangisidir?', arka: 'Harzemşahlardır.' },
            { on: 'Cengiz İmparatorluğu\'nun parçalanmasıyla kurulan dört devletten hangisi İslamiyet\'i kabul etmeyip Budizm\'i benimsemiştir?', arka: 'Çin\'de kurulan ve Marco Polo\'nun ziyaret ettiği Kubilay Hanlığı\'dır.' }
          ]
        },
        {
          id: 'tar-turk-islam-kultur-1',
          ad: 'İlk Türk İslam Devletleri Kültür ve Medeniyeti (I)',
          notlar: [
            '- Genel Çerçeve: İlk Müslüman Türk devletlerinin kuruluş sırası Karahanlılar, Gazneliler ve Büyük Selçuklu Devleti\'dir; sınav soruları genellikle en gelişmiş yapıya sahip Büyük Selçuklu Devleti esas alınarak hazırlanır.',
            '- Devlet Anlayışı ve Değişim: İslam öncesi kut anlayışı devam etmiş ve taht kavgaları ile merkezi otoritenin bozulmasına yol açmıştır; ancak Gök Tanrı yerine Allah\'ın nasibi ve takdiri ifadesi kullanılmaya başlanmıştır. Türk Cihan Hakimiyeti anlayışı ise Cihat, Gaza ve İlay-ı Kelimetullah (Allah\'ın adını her yerde yüceltmek) anlayışına dönüşmüştür.',
            '- Hükümdarlık Sembolleri (Karıştırmayın): İslam öncesinden otağ (çadır), örgin (taht), nevbet (sabahları 9 kez çalınan davul), tuğ, kılıç ve yay devam etmiştir. İslam\'la birlikte gelen beş yeni sembol: Çetr (üzerinde Fetih suresi yazılı saltanat şemsiyesi; savaşta düşerse hükümdarın öldüğü sanılır), hutbe (cuma namazında halife ve hükümdarın adının okunması), hilat (halifenin gönderdiği hediyelerin tümü), tıraz (halife ve sultanın adının işli olduğu elbise) ve menşur (halifenin onay belgesi). Bunların dışında sikke, asa, mühür ve taç da semboller arasındadır.',
            '- Hükümdar Unvanları (Sınav Tuzağı): Han, Hakan, Tonga, İlik Han, Kara, Erkin, Bey, Tamgaç Buğra Han, Padişah, Terken Hatun, Sultan-ı Azam, Melik, Emir, Şah, Kadır Han, Arslan Han ve Buğra Han unvanları kullanılmıştır. Çince kökenli sayıldığı için Müslüman olduktan sonra "Kaan" unvanı terk edilmiştir.',
            '- Saray Görevlileri: Sona gelen "-dar" eki yapan/eden anlamı taşırken başa gelen "dar-" (darüşşifa gibi) kurum anlamındadır. En çok karıştırılan görevli Camedar\'dır (hükümdarın kıyafetleriyle ilgilenir). Diğerleri: Alemdar (bayrakları korur), Candar (özel muhafız), Silahdar (silahları korur), Şarabdar (içeceklerden sorumludur, zehirlenmeye karşı önce tadar), Hares Emiri (hükümdara karşı suç işleyenleri cezalandırır), Serheng (yol güzergahını düzenler), Vekil-i Has (sarayın tüm işleriyle ilgilenir), Emir-i Ahur (atların bakımından sorumludur), Taştdar/Abdar (temizlik), Hansalar (sofra düzeni), Emir-i Şikar (av partileri), Çaşnigir (yiyecekleri kontrol eder).',
            '- Hacip (Sınavda Çok Çıkar): Protokolde hükümdar ve vezirden sonra 3. yetkili kişidir. Elçileri kabul eder, hükümdar ile halk/devlet ilişkilerini düzenler ve uygun gördüklerini Divan-ı Mezalim\'e çıkarır. Başındaki görevliye Has Hacip, Hacibü\'l-Hüccab, Ulu Hacip veya Gaznelilerde Hacib-i Bozorg denir (Yusuf Has Hacip, Kutadgu Bilig\'i sununca bu makama yükselmiştir).',
            '- Divan Teşkilatı: Karahanlılarda Meclis-i Ali, Gaznelilerde Divan-ı Vezaret, Büyük Selçuklu\'da Divan-ı Saltanat bulunur. Divan-ı Saltanat\'a bağlı 4 alt divan: Divan-ı İstifa (ekonomi, başında Müstevfi), Divan-ı Arz (ordu/askerlik, başında Emir-i Arz), Divan-ı İşraf (askeri ve hukuk dışındaki her şeyi denetler, başında Müşrif-i Memalik) ve Divan-ı İnşa/Tuğrai (iç ve dış yazışmalar, başında Tuğrai). Divan-ı Berid alt divan değildir, posta ve haberleşme teşkilatıdır.',
            '- Divan-ı Mezalim: Başkanlığını bizzat Sultan yapar; kadı kararlarına itirazları sonuçlandırır, memur şikayetlerini, maaşların geç/eksik ödenmesi şikayetlerini inceler, vakıfları denetler, muhtesibin uygulayamadığı kararları uygular ve dini konulardaki görüşleri dinler.',
            '- Diğer Görevliler: Amid (sivil yönetici), Amil/Ilımga/Imga (vergi toplayıcı), Yuğruş (Karahanlı veziri), Hace (Gazneli veziri), Melik (hükümdar oğlu), Atabey (melik eğitmeni; ilk Türk atabeyi Vezir Nizamülmülk; İslam öncesi İnanç/İnal/Ataman, Osmanlı\'da Lala), Şahne (askeri vali), Muhtesip (belediye başkanı / çarşı-pazar denetçisi).',
            '- Hukuk Sistemi: Örfi hukuk (Hun, Göktürk, Uygur, Oğuz gelenekleri) yönetim, maliye ve askerliğe bakar; başındaki görevli Emir-i Dad\'dır. Şeri hukuk (Kur\'an, sünnet, icma, kıyas) evlenme, boşanma, miras ve mali konulara bakar; başındaki görevli Kadıü\'l-Kudat\'tır. Askeri davalara ise Kazasker (Kadıasker / Kadı Leşker) bakar.',
            '- Toprak Yönetimi: Mülk topraklar Müslümanlara ait Öşri ve gayrimüslimlere ait Haraci olarak ikiye ayrılır. Devlete ait Miri topraklar: Has (geliri Sultana), Vakıf (kamu yararına ayrılmış, geri alınamaz) ve İkta (Osmanlı\'da Dirlik/Tımar). İkta ilk kez Hz. Ömer döneminde uygulanmış, Nizamülmülk tarafından genişletilip Siyasetname\'de tanımlanmıştır. İkta gelirleriyle memur maaşı ödenir, toprağın boş kalması önlenir, düzenli vergi toplanır, masrafsız ordu kurulur ve bölgenin güvenliği sağlanır. İkta askeri barışta Sipahi, savaşta atlı olduğu için Cebelü adını alır.',
            '- Sosyal Hayat ve Mimari: İmarethane (sıcak yemek dağıtılan aşevi), Kapan (tek cins malın satıldığı yer; un kapanı, bal kapanı), Bedesten (her türlü ticari malın satıldığı yer), Sebil (çeşme), Kümbet (ilk kez BSD\'de görülen, çadırı simgeleyen devlet adamı/komutan mezarı), Türbe (dini şahsiyetlerin mezarı), Külliye (cami merkezli toplu yapılar), Arasta (üstü açık çarşı), Bargah (saray/yönetim merkezi), Tekke ve küçüğü Zaviye (din öğretilen kurumlar), Darüşşifa/Bimaristan/Maristan (hastane).',
            '- Ordu Sistemi: En büyük yenilik Gulam sistemidir (köle anlamındadır). Savaşta esir edilen veya satın alınan çoğunluğu Türklerden seçilen çocukların beşte biri Gulamhane\'de yetiştirilip saraya veya Hassa Ordusu\'na alınır. Gulam sisteminin Osmanlı\'daki karşılığı Devşirme değil Pençik sistemidir; Hassa Ordusu\'nun Osmanlı\'daki karşılığı ise Kapıkulu Ocağı\'dır.',
            '- Eğitim ve Medreseler: İlk Türk İslam medresesi Karahanlıların açtığı Semerkant Medresesi\'dir. Anadolu\'daki ilk medrese Danişmentlilerin Tokat Niksar\'da açtığı Yağıbasan Medresesi\'dir. BSD\'nin ilk medresesi Nişabur Medresesi\'dir. Nizamiye Medreselerinin ilki Nişabur\'da Sultan Alparslan tarafından açılmış, en ünlüsü Bağdat\'ta (rektörü Gazali) olmak üzere 17 şehirde kurulmuştur. Öğrenciye suhte (softa) veya danişmend, öğretmene müderris, diplomaya icazetname denir; hadisle uğraşana muhaddis, tefsirle uğraşana müfessir, fıkıhla uğraşana fakih denir.'
          ].join('\n'),
          kartlar: [
            { on: 'İslam öncesi Türklerdeki "Türk Cihan Hakimiyeti" anlayışı, ilk Türk İslam devletlerinde hangi kavramlara dönüşmüştür?', arka: 'Cihat, Gaza ve "İlay-ı Kelimetullah" (Allah\'ın adını her yerde yüceltmek) anlayışına dönüşmüştür.' },
            { on: 'İlk Türk İslam devletlerinde İslamiyet\'in kabulüyle birlikte hükümdarlık sembollerine eklenen beş yeni sembol nelerdir?', arka: 'Çetr (ayetli saltanat şemsiyesi), hutbe, hilat, tıraz ve menşurdur.' },
            { on: 'İlk Türk İslam devletlerinde "çetr" nedir ve savaş meydanında düşmesi ne anlama gelir?', arka: 'Üzerinde Fetih suresi yazılı büyük saltanat şemsiyesidir; savaşta düşerse hükümdarın öldüğü sanılarak ordu dağılabilir.' },
            { on: 'Hükümdarlık sembollerinden "hilat" ile "tıraz" arasındaki fark nedir?', arka: 'Hilat halifenin gönderdiği hediyelerin tümüne verilen addır; tıraz ise üzerinde halife ve sultanın adının işli olduğu özel elbisedir.' },
            { on: 'Müslüman olduktan sonra Türk hükümdarlarının terk ettiği unvan hangisidir?', arka: 'Çince kökenli sayıldığı için "Kaan" unvanı terk edilmiştir (Han ve Hakan kullanılmaya devam etmiştir).' },
            { on: 'İlk Türk İslam saray görevlilerinden "Camedar" ne iş yapar?', arka: 'Hükümdarın kıyafetleriyle ilgilenir.' },
            { on: 'Sarayda protokol açısından hükümdar ve vezirden sonra gelen 3. yetkili kişi kimdir ve başındaki görevliye ne ad verilir?', arka: 'Hacip\'tir; başındaki görevliye Has Hacip, Hacibü\'l-Hüccab, Ulu Hacip veya Gaznelilerde Hacib-i Bozorg denir.' },
            { on: 'İlk Türk İslam devletlerinde iç ve dış yazışma işlerinden sorumlu divan hangisidir ve başındaki görevli kimdir?', arka: 'Divan-ı İnşa (eski adıyla Divan-ı Tuğrai) sorumludur ve başında Tuğrai bulunur.' },
            { on: 'Büyük Selçuklu Devleti\'nde askeri ve hukuki işler dışındaki tüm memleketi denetleyen divan ile başındaki görevlinin adı nedir?', arka: 'Divan-ı İşraf\'tır ve başında Müşrif-i Memalik bulunur.' },
            { on: 'Adında "divan" geçmesine rağmen Divan-ı Saltanat\'a bağlı alt divanlardan biri olmayan ve posta-haberleşme işlerine bakan teşkilat hangisidir?', arka: 'Divan-ı Berid\'dir.' },
            { on: 'Başkanlığını bizzat Sultan\'ın yaptığı, kadı kararlarına itirazların görüşüldüğü ve vakıfların denetlendiği yüksek mahkeme hangisidir?', arka: 'Divan-ı Mezalim\'dir.' },
            { on: 'İlk Türk İslam devletlerinde vergi toplayan görevliye ve çarşı-pazarı denetleyen zabıta/belediye başkanına ne ad verilir?', arka: 'Vergi toplayan görevliye Amil (Ilımga/Imga), çarşı-pazarı denetleyen görevliye ise Muhtesip denir.' },
            { on: 'İlk Türk İslam devletlerinde örfi hukukun, şeri hukukun ve askeri davaların başındaki görevliler sırasıyla kimlerdir?', arka: 'Örfi hukukun başında Emir-i Dad, şeri hukukun başında Kadıü\'l-Kudat, askeri davaların başında ise Kazasker (Kadıasker / Kadı Leşker) bulunur.' },
            { on: 'İkta sistemini Siyasetname\'de tanımlayarak Büyük Selçuklu\'da genişletip uygulayan ve ilk Türk atabeyi kabul edilen devlet adamı kimdir?', arka: 'Vezir Nizamülmülk\'tür.' },
            { on: 'İkta sistemiyle yetişen askerlere barış zamanında ve savaş zamanında hangi isimler verilir?', arka: 'Barış zamanında Sipahi, savaş zamanında atlı olarak katıldığı için Cebelü adı verilir.' },
            { on: 'Sosyal hayat ve ticaret yapılarından "Kapan" ile "Bedesten" arasındaki temel fark nedir?', arka: 'Kapan tek bir cins malın (örneğin un veya bal) satıldığı yer, Bedesten ise her türlü ticari malın depolanıp satıldığı yerdir.' },
            { on: 'İlk kez Büyük Selçuklu Devleti\'nde görülen ve üst kısmı İslam öncesi çadırı simgeleyen önemli devlet adamı/komutan mezarlarına ne ad verilir?', arka: 'Kümbet adı verilir (dini şahsiyetlerin mezarlarına ise Türbe denir).' },
            { on: 'İlk Türk İslam devletlerinde İslam öncesi ordu yapısına göre getirilen en büyük yenilik nedir ve Osmanlı\'daki tam karşılığı hangi sistemdir?', arka: 'En büyük yenilik Gulam sistemidir ve Osmanlı Devleti\'ndeki karşılığı Devşirme değil Pençik sistemidir.' },
            { on: 'İlk Türk İslam medresesi hangisidir ve Anadolu\'da kurulan ilk medrese ile farkı nedir?', arka: 'İlk Türk İslam medresesi Karahanlıların açtığı Semerkant Medresesi, Anadolu\'da kurulan ilk medrese ise Danişmentlilerin açtığı Yağıbasan Medresesi\'dir.' },
            { on: 'İlk Türk İslam devletlerinde medreselerden mezun olanlara verilen diplomanın adı nedir?', arka: 'İcazetname\'dir (ahitname ile karıştırılmamalıdır).' }
          ]
        },
        {
          id: 'tar-turk-islam-kultur-2',
          ad: 'İlk Türk İslam Devletleri Kültür ve Medeniyeti (II)',
          notlar: [
            '- Mimari Türleri (Sınavda Çıkar): Dini mimari cami, mescit, türbe, kümbet, tekke, zaviye ve medresedir; medresenin içinde mescit ve şadırvan yer alıp yapısı buna uygun olduğu için dini mimariye girer. Cami ve mescit aslında aynı anlamdadır (secde edilen yer). Sivil mimari ev, sebil, ribat, kervansaray, han, hamam, saray, köşk, yalı ve kütüphanedir. Askeri mimari ise kışla, tersane, kale, burç, sur, garnizon ve nizamiyedir.',
            '- Devletlere Göre Önemli Mimari Eserler: Karahanlılarda Arap Ata Türbesi ve Ayşe Bibi Türbesi (sınavlarda en çok bu iki türbe sorulur), Degaron Camii ve Talhatan Baba Camii bulunur. Gaznelilerde Zafer Kuleleri, Ribat-ı Mahi, III. Mesut Minaresi ve özellikle sınavda sorulan Leşkeri Pazar Camii yer alır. Büyük Selçuklu Devleti eserleri Anadolu\'da değil İran\'da (Rey, Nişabur, İsfahan, Tahran) bulunur; Diyarbakır Ulu Camii bir kilise üzerine Emevilerce yapılmış, Melikşah döneminde ise sadece eklemeler yapılmıştır.',
            '- Sanat Dalları ve İstisnalar: İslamiyet\'in kabulüyle resim ve heykelcilik gerilemiş, en büyük yükselişi hat sanatı göstermiş, resmin yerini ise minyatür almıştır; çinicilik, ahşap işlemeciliği ve geometrik figürler de gelişmiştir.',
            '- Hat ve Minyatür: Hat Arapçayı güzel yazma sanatıdır (rika, matbu, sülüs, küfi gibi çeşitleri vardır), uğraşana hattat denir ve ilk büyük Türk hattatı Amasyalı Yakut\'tur. Minyatürün ilk örnekleri Uygurlarda (freskten kağıda) verilmiştir. Perspektif kurallarına uyulmaz ve kişiler sosyal statülerine göre büyük veya küçük çizilir; uğraşana nakkaş veya musavver denir. El-Cezeri Otomata (Kitabü\'l-Hiyel) eserindeki mekanik tasarımları minyatürleştirmiştir.',
            '- Tezhip, Telkari, Malakari, Vitray ve Ebru: Tezhip "altınlamak, yaldızlamak" anlamına gelir, özellikle Kur\'an-ı Kerim ve kitap süslemede kullanılır, uğraşana müzehhip denir. Telkari gümüş işlemeciliği (Mardin/Midyat), malakari duvar kabartma/süsleme, vitray renkli cam süsleme sanatıdır. Ebru ise "bulut, bulutlanmak" anlamına gelir.',
            '- Farabi: Aristo\'dan sonra Muallim-i Sani (ikinci öğretmen) unvanını almıştır. İlk modern müzik kitabı Kitabü\'l-Musiki\'yi yazmış, İhsaü\'l-Ulüm ile İslam dünyasında ilimleri ilk kez sınıflandırmış, El-Medinetü\'l-Fazıla ile siyaset felsefesinden ilk bahseden kişi olmuş, logaritmayı icat etmiş ve Birleşmiş Milletler fikrini ilk kez ortaya atmıştır.',
            '- Gazali: Hüccetü\'l-İslam (İslam\'ın ispatlayıcısı) lakaplıdır. Bağdat Nizamiye Medresesi rektörlüğü yapmış ve Batıniliğe karşı fikir üretmiştir. Eserleri: İhyaü Ulumi\'d-Din ve Kimya-yı Saadet (kimya kitabı değil, ahlak ve hadis kitabıdır).',
            '- Biruni: El-Üstad, El-Biruni ve Aliboron lakaplarıyla bilinir. Jeodezi ilmini bulmuş, yer çekimini Newton\'dan önce söylemiş, Gazneli Mahmut tarafından "sarayımın en kıymetli hazinesi" olarak anılmıştır. Eserleri: Asarü\'l-Bakiye (Asyalı milletlerin tarihi) ve Tahkiku Ma li\'l-Hind (Osmanlı\'daki Seydi Ali Reis\'in Miratü\'l-Memalik eseriyle karıştırmayın).',
            '- İbn Sina: Batı\'da Avicenna (tıbbın hükümdarı) ve Şeyhü\'l-Felasife lakaplarıyla tanınır. İnsan içindeki "kurt" benzetmesiyle mikrobu tarif etmiş, ilk mide ameliyatını yapmış, şeker hastalığını tespit etmiş ve Azimut halkasını bulmuştur; ayda bir kratere ismi verilmiştir. Eserleri: El-Kanun fi\'t-Tıp (sınavda "El-Kanun" diye sorulur, Kanuni Sultan Süleyman\'a düşmeyin) ve Kitabü\'ş-Şifa.',
            '- Diğer Önemli Bilim İnsanları: Zekeriya Er-Razi çiçek ve kızamık farkını bulup 17 ciltlik El-Havi ansiklopedisini yazmıştır. Cabir bin Hayyan modern kimyanın kurucusudur, hassas terazi kullanmış, birçok asit keşfetmiş ve atomun parçalanabileceğini Einstein\'dan önce öne sürmüştür. Harezmi cebirin kurucusudur, algoritma ve ondalık sayı sistemini bulmuş, Hisabü\'l-Cebr ve\'l-Mukabele\'yi yazmıştır. İbn Rüşd "zamanın Voltaire\'i"dir, Aristo\'yu Avrupa\'ya tanıtmıştır. İbn Heysem karanlık odayı bularak fotoğraf makinesinin mucidi olmuş ve Kitabü\'l-Menazir\'i yazmıştır. Ömer Hayyam 2. ve 3. derece denklemleri çözmüş, Melikşah için Celali Takvimi heyetine başkanlık etmiştir. İdrisi ise Batı Avrupa\'yı aslına uygun çizen ilk coğrafyacıdır.',
            '- Kutadgu Bilig (Yusuf Has Hacip): "Mutluluk veren bilgi" anlamına gelen ilk yazılı Türk İslam eseridir; siyasetname/nasihatname türündedir, 6645 beyittir, Ulu Kara Buğra (Tamgaç Buğra) Han\'a sunulmuştur ve dört temel (devlet, adalet, kanaat/akıbet, akıl) üzerine kuruludur. Sunulması üzerine Yusuf\'a Has Hacip unvanı verilmiştir.',
            '- Divanü Lügati\'t-Türk (Kaşgarlı Mahmut): İlk Türkçe ansiklopedik sözlüktür; Araplara Türkçenin zenginliğini göstermek için Arapça yazılıp Halife El-Muktedi Billah\'a sunulmuştur, içinde Türk dünyası haritası bulunur ve 2008 UNESCO tarafından Kaşgarlı Mahmut Yılı ilan edilmiştir.',
            '- Diğer Edebi Eserler: Atabetü\'l-Hakayık (Edip Ahmet Yükneki) "hakikatlerin eşiği" anlamına gelen ahlak/nasihat kitabıdır, Emir Sipahsalar\'a sunulmuştur. Divan-ı Hikmet (Hoca Ahmet Yesevi) Türk tasavvuf tarihinin ilk eseridir; Pir-i Türkistan unvanlı Ahmet Yesevi ilk Türk mutasavvıfıdır, mezarı Timur tarafından yaptırılmıştır. Tarihi Yemin (Utbi) Gaznelileri anlatır. Şehname (Firdevsi) İran-Turan mücadelesini anlatır, Alper Tunga burada Afrasiyap olarak geçer. Muhakemetü\'l-Lügateyn (Ali Şir Nevai) Türkçenin Farsça ve Hintçeden üstün olduğunu savunur. Vezir Nizamülmülk\'ün Siyasetname\'si Melikşah\'a sunulmuştur.',
            '- Ekstra Sınav Tuzakları: Gulam askerlerinin maaşları ikta topraklarından değil, devlet hazinesinden 3 ayda bir "Bistegani" adıyla ödenir (Osmanlı\'daki ulufenin karşılığı). İç ve dış yazışmalara bakan divan artık "Divan-ı İnşa" adıyla sorulmaktadır. Terken unvanlı kadınların kendi saray ve ordusunun bulunması, Ayşe Bibi ve Balaca Hatun türbeleri ile Tuğrul Bey\'in Altuncan Hatun\'a danışması kadının yönetimde ve sosyal hayatta etkili olduğunu gösterir.'
          ].join('\n'),
          kartlar: [
            { on: 'Medrese yapısı ders verilen bir kurum olmasına rağmen neden dini mimari kategorisinde değerlendirilir?', arka: 'Yapısının mimari açıdan dini unsurlara uygun olması ve içinde mutlaka mescit ile şadırvan bulunması nedeniyle dini mimari sayılır.' },
            { on: 'Karahanlılardan günümüze ulaşan ve sınavlarda en sık sorulan iki türbe hangileridir?', arka: 'Ayşe Bibi Türbesi ve Arap Ata Türbesi\'dir.' },
            { on: 'Diyarbakır Ulu Camii neden doğrudan Büyük Selçuklu Devleti eseri kabul edilmez?', arka: 'Aslında bir kilisenin üzerine Emeviler tarafından camiye çevrilmiş, Büyük Selçuklu (Melikşah dönemi) ise sonradan sadece eklemeler yapmıştır.' },
            { on: 'Türklerin İslamiyet\'i kabul etmesiyle en büyük yükselişi gösteren sanat dalı ile resmin yerini alan sanat dalı hangileridir?', arka: 'En büyük yükselişi hat sanatı göstermiş, resmin yerini ise minyatür almıştır.' },
            { on: 'Minyatür sanatını normal resimden ayıran iki temel kural nedir?', arka: 'Perspektif kurallarına uyulmaz ve kişiler sosyal statülerine göre büyük veya küçük çizilir.' },
            { on: 'Kelime anlamı "altınlamak, yaldızlamak" olan kitap süsleme sanatının adı nedir ve uğraşana ne ad verilir?', arka: 'Tezhip sanatıdır ve uğraşana müzehhip denir.' },
            { on: 'Telkari, malakari ve vitray sanatları sırasıyla neyi ifade eder?', arka: 'Telkari gümüş işlemeciliği, malakari duvar kabartma/süsleme, vitray ise renkli cam süsleme sanatıdır.' },
            { on: 'Dünyanın ilk modern müzik kitabı olan Kitabü\'l-Musiki\'yi yazan ve Birleşmiş Milletler fikrini ilk kez ortaya atan bilim insanı kimdir?', arka: 'Muallim-i Sani (ikinci öğretmen) unvanlı Farabi\'dir.' },
            { on: 'Gazali\'nin "Kimya-yı Saadet" adlı eseri hangi alanda yazılmış bir kitaptır?', arka: 'Bir kimya kitabı değil, içinde ahlak ve hadislerin yer aldığı dini-ahlaki bir kitaptır.' },
            { on: 'Yer çekiminin varlığını Newton\'dan önce söyleyen, jeodezi ilmini bulan ve Asarü\'l-Bakiye\'yi yazan bilim insanı kimdir?', arka: 'Gazneli Mahmut\'un "sarayımın en kıymetli hazinesi" dediği Biruni\'dir.' },
            { on: 'Biruni\'nin Hindistan seferleri sonrasında yazdığı eserin adı nedir ve Osmanlı\'daki hangi eserle karıştırılmamalıdır?', arka: 'Biruni\'nin eseri Tahkiku Ma li\'l-Hind\'dir; Osmanlı\'da Seydi Ali Reis\'in yazdığı Miratü\'l-Memalik ile karıştırılmamalıdır.' },
            { on: 'Avicenna ve Şeyhü\'l-Felasife lakaplarıyla tanınan, El-Kanun fi\'t-Tıp eserini yazan bilim insanı kimdir?', arka: 'İbn Sina\'dır.' },
            { on: 'Atomun parçalanabileceğini Einstein\'dan önce ilk kez öne süren modern kimyanın kurucusu kimdir?', arka: 'Kitabü\'l-Kimya\'yı yazan Cabir bin Hayyan\'dır.' },
            { on: 'Cebirin kurucusu kabul edilen ve Hisabü\'l-Cebr ve\'l-Mukabele adlı eseri yazan bilim insanı kimdir?', arka: 'Harezmi\'dir.' },
            { on: 'Aristo\'yu Avrupalılara tanıtan ve "zamanın Voltaire\'i" olarak bilinen bilim insanı kimdir?', arka: 'İbn Rüşd\'dür (Averroes).' },
            { on: 'Karanlık odayı bularak fotoğraf makinesinin mucidi kabul edilen ve Kitabü\'l-Menazir\'i yazan bilim insanı kimdir?', arka: 'İbn Heysem\'dir.' },
            { on: 'Kutadgu Bilig adlı eser kime sunulmuştur ve yazarı bu sunum sonrasında hangi unvanı almıştır?', arka: 'Karahanlı hükümdarı Ulu Kara Buğra Han\'a sunulmuş ve Yusuf\'a Has Hacip unvanı verilmiştir.' },
            { on: 'Kaşgarlı Mahmut\'un Divanü Lügati\'t-Türk adlı eserini Arapça yazmasının temel amacı nedir?', arka: 'Araplara Türkçe öğretmek ve Türkçenin Arapçadan daha zengin bir dil olduğunu göstermektir.' },
            { on: 'Türk tasavvuf tarihinin bilinen ilk eseri hangisidir ve "Pir-i Türkistan" olarak bilinen yazarı kimdir?', arka: 'Divan-ı Hikmet\'tir ve ilk Türk mutasavvıfı kabul edilen Hoca Ahmet Yesevi tarafından yazılmıştır.' },
            { on: 'İlk Türk İslam devletlerinde Gulam sistemindeki askerlere devlet hazinesinden 3 ayda bir ödenen maaşa ne ad verilir?', arka: 'Bistegani adı verilir (Osmanlı Devleti\'ndeki ulufenin karşılığıdır).' }
          ]
        }
      ] },
    { id: 'cografya', ad: 'Coğrafya', konular: [] },
    { id: 'mevzuat', ad: 'Mevzuat', konular: [] },
    { id: 'egitim-bilimleri', ad: 'Eğitim Bilimleri', konular: [] }
  ],

  plan: [
    {
      ay: 'Aralık', hedefler: [
        'Ay boyunca rutin çalışmalara her zaman mutlaka yer vereceğim ve bu şekilde paragraf, mantık seviyemi geliştireceğim.',
        'Tarih videolarımın tamamını Aralık ayı içerisinde stratejik tekrar metodunu uygulayarak bitireceğim.',
        'Matematik için başlangıç seviyesi kaynağımı Aralık ayı içerisinde bitireceğim.',
        'Öğrenme, Gelişim ve Rehberlik derslerinin tamamının videolarını not tutarak ve stratejik tekrarlar yaparak izleyeceğim. Mutlaka 1 soru bankası çözeceğim.'
      ]
    },
    {
      ay: 'Ocak', hedefler: [
        'Ay boyunca rutin çalışmalara her zaman mutlaka yer vereceğim ve bu şekilde paragraf, mantık seviyemi geliştireceğim.',
        'Coğrafya videolarımın tamamını Ocak ayı içerisinde stratejik tekrar metodunu uygulayarak bitireceğim.',
        'Matematik için orta seviye 1. soru bankamı baştan sona İlyas Güneş\'i dinleyerek çözeceğim.',
        'ÖYT, Sınıf Yönetimi, Program Okuryazarlığı, Ölçme ve Değerlendirme derslerini Ocak ayı içinde bitireceğim.'
      ]
    },
    {
      ay: 'Şubat', hedefler: [
        'Rutin soru çözümlerinin yerine Türkçe ve Matematik branş denemelerini dahil edip süre tutarak branş denemesi pratiği yapacağım.',
        'Mevzuat videolarımın tamamını Şubat ayı içerisinde stratejik tekrar metodunu uygulayarak bitireceğim.',
        'Matematik için orta seviye 2. soru bankamı hiçbir hoca dinlemeden sadece günde 4 test çözerek bu ay bitireceğim.',
        'Kalan tüm eğitim bilimleri derslerimi Şubat ayı içerisinde mutlaka bitirip testlerini çözeceğim.'
      ]
    },
    {
      ay: 'Mart', hedefler: [
        'Geçmiş yıllarda yapılmış sınavların Türkçe ve Matematik bölümlerini branş denemesi olarak çözeceğim.',
        'Tarih, Coğrafya ve Mevzuat için her gün mutlaka analiz ederek bir tane branş denemesi çözeceğim.',
        'Matematikte Eyüp Hocanın soru çözüm videolarını izleyip hocadan önce ben çözmeye çalışacağım, tüm soru çözümlerini bitireceğim.',
        'Yusuf Hoca\'nın eğitim bilimleri analiz taktiğini kullanarak tüm 2016 sonrasındaki eğitim bilimleri sorularını analiz edeceğim.'
      ]
    },
    {
      ay: 'Nisan', hedefler: [
        'Rutin olarak deneme çözmeye başlayacağım. Her gün mutlaka 1 adet genel deneme çözeceğim.',
        'Tarih, Coğrafya ve Mevzuat için her gün mutlaka analiz ederek bir tane branş denemesi çözeceğim.',
        'Matematik çıkmış soruların tamamını bu ay içinde konu konu çözerek bitireceğim.',
        'Eğitim Bilimleri derslerinin tamamını 1 defa mutlaka tekrar edeceğim ve ardından 2016 sonrası çıkmış soruları tekrar analiz edeceğim.'
      ]
    },
    {
      ay: 'Mayıs', hedefler: [
        'Rutin olarak deneme çözmeye başlayacağım. Her gün mutlaka 1 adet genel deneme çözeceğim.',
        'Tarih, Coğrafya ve Mevzuat dersleri için genel tekrar videolarını izleyip her konu için 2 test çözeceğim.',
        'Hocaların matematik için hazırladığı son genel tekrar videolarını izleyeceğim.',
        'Eğitim Bilimleri için genel tekrar videolarının tamamını izleyeceğim ve çıkmış soruları son bir kez daha çözeceğim.'
      ]
    }
  ]
};
