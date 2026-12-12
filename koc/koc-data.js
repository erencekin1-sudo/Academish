/* Bu dosya `node koc/tools/build.js` ile üretilir; elle düzenlemeyin. */
window.AGS_KOC_DATA = {
  "konular": [
    {
      "id": "tam-sayilar-toplama-cikarma",
      "ad": "Tam sayılarda toplama ve çıkarma",
      "onkosullar": [],
      "ozet": "Tam sayılarla toplama-çıkarma yaparken önce terimlerin işaretlerine bakılır.\nAynı işaretli terimlerin mutlak değerleri toplanır ve ortak işaret yazılır.\nZıt işaretli terimlerde mutlak değerlerin farkı alınır, mutlak değerce büyük olanın işareti sonuca verilir.\nYan yana iki eksi işareti ($-(-a)$) artıya ($+a$), artı ve eksi ($+(-a)$) ise eksiye ($-a$) dönüşür.",
      "anlatim": [
        {
          "baslik": "Sayı doğrusu ve işaret anlamı",
          "metin": "Pozitif tam sayılar ($+$) sayı doğrusunda sağa doğru gidişi (veya alacağı), negatif tam sayılar ($-$) ise sola doğru gidişi (veya borcu) gösterir. Bir sayının başlangıç noktası $0$'a olan uzaklığına mutlak değer denir ve her zaman $0$ ya da pozitiftir.",
          "ornek": "$|-12| = 12$ ve $|+12| = 12$."
        },
        {
          "baslik": "Aynı işaretlilerde toplama",
          "metin": "İki terim de aynı işaretliyse (ikisi de artı ya da ikisi de eksi) bunları aynı yöndeki iki adım gibi düşün. Sayıların mutlak değerlerini toplayıp ortak işareti sonucun başına yazarız.",
          "ornek": "$-25-16$: $25+16=41$, ortak işaret $-$ olduğundan sonuç $-41$ olur."
        },
        {
          "baslik": "Zıt işaretlilerde toplama ve çıkarma",
          "metin": "Terimlerden biri artı diğeri eksi ise birbiriyle zıt yönde hareket ederler. Mutlak değerce büyük olan sayıdan mutlak değerce küçük olan sayıyı çıkarır, sonuca mutlak değerce büyük olan sayının işaretini veririz.",
          "ornek": "$15-29$: $29-15=14$, mutlak değerce büyük olan $-29$ olduğu için sonuç $-14$ olur."
        },
        {
          "baslik": "Yan yana gelen işaretler",
          "metin": "İşlemde parantezle yan yana gelen işaretler tek işarete indirgenir: artı ile eksi yan yanaysa eksiye, iki eksi yan yanaysa artıya dönüşür. Ardından aynı ya da zıt işaret kuralını uygularız.",
          "ornek": "$12-(-5) = 12+5 = 17$ ve $-8+(-4) = -8-4 = -12$."
        }
      ],
      "calisilmisOrnekler": [
        {
          "soru": "$-14-23$ işleminin sonucu kaçtır?",
          "adimlar": [
            "Her iki terim de negatif olduğu için aynı işaretli sayıları toplarız: $14 + 23 = 37$.",
            "Ortak işaret olan $-$ sonucun başına yazılır."
          ],
          "cevap": "$-37$"
        },
        {
          "soru": "$-32+19$ işleminin sonucu kaçtır?",
          "adimlar": [
            "Terimler zıt işaretlidir; mutlak değerlerin farkını alırız: $32 - 19 = 13$.",
            "Mutlak değerce büyük olan terim $-32$ olduğundan işaret $-$ olur."
          ],
          "cevap": "$-13$"
        },
        {
          "soru": "$8-(-11)$ işleminin sonucu kaçtır?",
          "adimlar": [
            "Yan yana iki eksi işareti artıya dönüşür: $8-(-11) = 8+11$.",
            "Aynı işaretli iki pozitif sayıyı toplarız: $8+11=19$."
          ],
          "cevap": "$19$"
        },
        {
          "soru": "$-7+15-12$ işleminin sonucu kaçtır?",
          "adimlar": [
            "Önce ilk iki terimi hesaplayalım: $-7+15 = +8$ ($15-7=8$, büyük olan $+15$).",
            "Şimdi üçüncü terimle birleştirelim: $8-12 = -4$."
          ],
          "cevap": "$-4$"
        }
      ],
      "ipuclari": [
        "Önce terimlerin aynı işaretli mi zıt işaretli mi olduğuna bak; parantez varsa önce yan yana işaretleri sadeleştir.",
        "Aynı işaretlilerde toplayıp ortak işareti koru; zıt işaretlilerde mutlak değerlerin farkını alıp mutlak değerce büyük olanın işaretini yaz."
      ],
      "yanilgilar": [
        {
          "id": "isaret-hatasi",
          "ad": "Sonucun işaretini ters veya yanlış seçmek",
          "neden": "Mutlak değer işlemi doğru yapılsa da ortak işaret ya da mutlak değerce büyük terimin işareti yanlış yazılmış.",
          "hatirlatma": "Aynı işaretli terimlerde ortak işaret korunur; zıt işaretlilerde ise mutlak değerce büyük olan terimin işareti sonuca yazılır."
        },
        {
          "id": "topla-yerine-cikar",
          "ad": "Aynı işaretlileri toplamak yerine çıkarmak",
          "neden": "Aradaki eksi işaretine bakıp iki negatif sayının büyüklükleri toplanacakken birbirinden çıkarılmış.",
          "hatirlatma": "İki negatif terim yan yana geldiğinde borcun üzerine borç eklenir: büyüklükler toplanır, ortak eksi işareti korunur."
        },
        {
          "id": "yan-yana-isaret",
          "ad": "Yan yana işaretleri dönüştürmemek veya zıt işaretlileri toplamak",
          "neden": "Yan yana gelen $-(-a)$ ifadesi $+a$ yapılmamış ya da zıt işaretli terimler çıkarılacakken doğrudan toplanmış.",
          "hatirlatma": "İki eksi yan yana gelince $+$'ya döner; zıt işaretli iki terimde ise sayılar toplanmaz, farkları alınır."
        }
      ],
      "sorular": [
        {
          "soru": "$-12-19$ işleminin sonucu kaçtır?",
          "secenekler": [
            {
              "metin": "$-31$"
            },
            {
              "metin": "$31$",
              "yanilgi": "isaret-hatasi"
            },
            {
              "metin": "$-7$",
              "yanilgi": "topla-yerine-cikar"
            },
            {
              "metin": "$7$",
              "yanilgi": "yan-yana-isaret"
            }
          ],
          "dogru": 0,
          "cozum": [
            "İki terim de eksi işaretli olduğundan büyüklüklerini toplarız: $12 + 19 = 31$.",
            "Ortak işaret $-$ olduğu için sonuç $-31$ bulunur."
          ]
        },
        {
          "soru": "$-27+14$ işleminin sonucu kaçtır?",
          "secenekler": [
            {
              "metin": "$13$",
              "yanilgi": "isaret-hatasi"
            },
            {
              "metin": "$-13$"
            },
            {
              "metin": "$-41$",
              "yanilgi": "yan-yana-isaret"
            },
            {
              "metin": "$41$",
              "yanilgi": "topla-yerine-cikar"
            }
          ],
          "dogru": 1,
          "cozum": [
            "Zıt işaretli terimlerin farkını alırız: $27 - 14 = 13$.",
            "Mutlak değerce büyük olan $-27$ olduğundan sonuç $-13$ olur."
          ]
        },
        {
          "soru": "$16-25$ işleminin sonucu kaçtır?",
          "secenekler": [
            {
              "metin": "$9$",
              "yanilgi": "isaret-hatasi"
            },
            {
              "metin": "$-41$",
              "yanilgi": "yan-yana-isaret"
            },
            {
              "metin": "$-9$"
            },
            {
              "metin": "$41$",
              "yanilgi": "topla-yerine-cikar"
            }
          ],
          "dogru": 2,
          "cozum": [
            "Terimler $+16$ ve $-25$ zıt işaretlidir; $25 - 16 = 9$.",
            "Mutlak değerce büyük olan $-25$ olduğu için sonuç $-9$ bulunur."
          ]
        },
        {
          "soru": "$9-(-6)$ işleminin sonucu kaçtır?",
          "secenekler": [
            {
              "metin": "$3$",
              "yanilgi": "yan-yana-isaret"
            },
            {
              "metin": "$-3$",
              "yanilgi": "isaret-hatasi"
            },
            {
              "metin": "$-15$",
              "yanilgi": "isaret-hatasi"
            },
            {
              "metin": "$15$"
            }
          ],
          "dogru": 3,
          "cozum": [
            "Yan yana iki eksi işareti artıya dönüşür: $9-(-6) = 9+6$.",
            "$9 + 6 = 15$ bulunur."
          ]
        },
        {
          "soru": "$-18+(-14)$ işleminin sonucu kaçtır?",
          "secenekler": [
            {
              "metin": "$-32$"
            },
            {
              "metin": "$-4$",
              "yanilgi": "topla-yerine-cikar"
            },
            {
              "metin": "$32$",
              "yanilgi": "isaret-hatasi"
            },
            {
              "metin": "$4$",
              "yanilgi": "yan-yana-isaret"
            }
          ],
          "dogru": 0,
          "cozum": [
            "Parantez açılır: $+(-14) = -14$, yani ifade $-18-14$ olur.",
            "İkisi de negatif olduğundan $18+14=32$ ve ortak işaretle sonuç $-32$ bulunur."
          ]
        },
        {
          "soru": "$-8-(-20)$ işleminin sonucu kaçtır?",
          "secenekler": [
            {
              "metin": "$-28$",
              "yanilgi": "yan-yana-isaret"
            },
            {
              "metin": "$12$"
            },
            {
              "metin": "$-12$",
              "yanilgi": "isaret-hatasi"
            },
            {
              "metin": "$28$",
              "yanilgi": "topla-yerine-cikar"
            }
          ],
          "dogru": 1,
          "cozum": [
            "Yan yana iki eksi artıya dönüşür: $-8-(-20) = -8+20$.",
            "Zıt işaretlilerde $20-8=12$ ve mutlak değerce büyük olan $+20$ olduğundan sonuç $12$ olur."
          ]
        },
        {
          "soru": "$14-21-5$ işleminin sonucu kaçtır?",
          "secenekler": [
            {
              "metin": "$-2$",
              "yanilgi": "topla-yerine-cikar"
            },
            {
              "metin": "$12$",
              "yanilgi": "isaret-hatasi"
            },
            {
              "metin": "$-12$"
            },
            {
              "metin": "$40$",
              "yanilgi": "yan-yana-isaret"
            }
          ],
          "dogru": 2,
          "cozum": [
            "Önce $14-21 = -7$ buluruz.",
            "Ardından $-7-5$ aynı işaretli olduğundan $7+5=12$ ve ortak işaretle sonuç $-12$ bulunur."
          ]
        },
        {
          "soru": "$-6+18-24$ işleminin sonucu kaçtır?",
          "secenekler": [
            {
              "metin": "$12$",
              "yanilgi": "isaret-hatasi"
            },
            {
              "metin": "$-48$",
              "yanilgi": "yan-yana-isaret"
            },
            {
              "metin": "$0$",
              "yanilgi": "topla-yerine-cikar"
            },
            {
              "metin": "$-12$"
            }
          ],
          "dogru": 3,
          "cozum": [
            "İlk iki terimi hesaplayalım: $-6+18 = 12$.",
            "Kalan ifadede $12-24 = -12$ bulunur."
          ]
        }
      ],
      "soruTipleri": [
        {
          "sablon": "tam-sayi-toplama",
          "zorluk": [
            1,
            3
          ]
        }
      ]
    },
    {
      "id": "sayi-kumeleri",
      "ad": "Sayı kümeleri",
      "onkosullar": [
        "tam-sayilar-toplama-cikarma"
      ],
      "ozet": "Rakamlar $0$'dan $9$'a kadar olan on semboldür; sayılar rakamlarla yazılır.\nSayma sayıları $1$'den, doğal sayılar $0$'dan başlar; tam sayılara negatifler de katılır.\n$\\frac{a}{b}$ ($a, b$ tam sayı, $b \\neq 0$) biçiminde yazılabilen her sayı rasyoneldir; yazılamayanlar ($\\sqrt{2}$, $\\pi$ gibi) irrasyoneldir.\nKümeler iç içedir: $\\mathbb{N}^{+} \\subset \\mathbb{N} \\subset \\mathbb{Z} \\subset \\mathbb{Q} \\subset \\mathbb{R}$ ve $\\mathbb{R} = \\mathbb{Q} \\cup \\mathbb{Q}'$.",
      "anlatim": [
        {
          "baslik": "Rakam mı, sayı mı?",
          "metin": "Sayıları yazmak için kullandığımız on sembole rakam denir: $0, 1, 2, \\dots, 9$. Rakamlar harflere, sayılar kelimelere benzer: $507$ sayısı $5$, $0$ ve $7$ rakamlarıyla yazılır. Her rakam tek başına bir sayıdır ama her sayı bir rakam değildir.",
          "ornek": "$8$ hem rakam hem sayıdır; $38$ bir sayıdır ama rakam değildir."
        },
        {
          "baslik": "Sayma sayıları ve doğal sayılar",
          "metin": "Nesneleri sayarken $1$'den başlarız; bu yüzden $\\mathbb{N}^{+} = \\{1, 2, 3, \\dots\\}$ kümesine sayma sayıları denir. Ortada hiç nesne yoksa sonuç $0$'dır; $0$'ı da ekleyince doğal sayılar $\\mathbb{N} = \\{0, 1, 2, \\dots\\}$ elde edilir. İki kümenin tek farkı $0$'dır.",
          "ornek": "$0 \\in \\mathbb{N}$ ama $0 \\notin \\mathbb{N}^{+}$."
        },
        {
          "baslik": "Tam sayılar",
          "metin": "Doğal sayılara negatiflerini de eklersek tam sayılar kümesi $\\mathbb{Z} = \\{\\dots, -2, -1, 0, 1, 2, \\dots\\}$ oluşur. $1, 2, 3, \\dots$ pozitif, $-1, -2, -3, \\dots$ negatif tam sayılardır; $0$ ne pozitif ne negatiftir. Negatif bir sayı doğal sayı olamaz.",
          "ornek": "$-4 \\in \\mathbb{Z}$ ama $-4 \\notin \\mathbb{N}$."
        },
        {
          "baslik": "Rasyonel sayılar",
          "metin": "$a$ ve $b$ tam sayı, $b \\neq 0$ olmak üzere $\\frac{a}{b}$ biçiminde yazılabilen sayılara rasyonel sayı denir ($\\mathbb{Q}$). Önemli olan sayının görünüşü değil, böyle yazılıp yazılamamasıdır: her tam sayı rasyoneldir ($-6 = \\frac{-6}{1}$); sonlu ondalıklar ($0{,}35 = \\frac{7}{20}$) ve devirli ondalıklar ($0{,}\\overline{4} = \\frac{4}{9}$) da rasyoneldir.",
          "ornek": "$\\frac{0}{9} = 0$ rasyoneldir; $\\frac{9}{0}$ ise tanımsızdır, bir sayı belirtmez."
        },
        {
          "baslik": "İrrasyonel sayılar",
          "metin": "$\\frac{a}{b}$ biçiminde yazılamayan sayılara irrasyonel sayı denir ($\\mathbb{Q}'$). Ondalık açılımları hiç bitmez ve düzenli tekrar eden bir blokları yoktur. Tam kare olmayan doğal sayıların karekökleri ($\\sqrt{2}$, $\\sqrt{3}$, $\\sqrt{10}$) ve $\\pi$ bu türdendir. Kök işareti tek başına bir şey söylemez: $\\sqrt{36} = 6$ rasyoneldir. $3{,}14$ ya da $\\frac{22}{7}$ ise $\\pi$'nin yalnızca yaklaşık değerleridir.",
          "ornek": "$\\sqrt{20}$ irrasyoneldir ($20$ tam kare değil); $\\sqrt{49} = 7$ rasyoneldir."
        },
        {
          "baslik": "Reel sayılar ve iç içe kümeler",
          "metin": "Rasyonel ve irrasyonel sayılar birlikte reel sayıları oluşturur: $\\mathbb{R} = \\mathbb{Q} \\cup \\mathbb{Q}'$. Bir reel sayı ya rasyoneldir ya irrasyoneldir, ikisi birden olamaz. Kümeler iç içedir: $\\mathbb{N}^{+} \\subset \\mathbb{N} \\subset \\mathbb{Z} \\subset \\mathbb{Q} \\subset \\mathbb{R}$. Bir sayı hangi kümedeyse onu kapsayan bütün kümelerde de bulunur.",
          "ornek": "$5$ sayısı $\\mathbb{N}^{+}$, $\\mathbb{N}$, $\\mathbb{Z}$, $\\mathbb{Q}$ ve $\\mathbb{R}$ kümelerinin hepsindedir."
        },
        {
          "baslik": "İrrasyonellerle işlem",
          "metin": "İki irrasyonel sayının toplamının ya da çarpımının hangi kümede olacağı önceden bilinemez; hesaplayıp bakmak gerekir. Sonuç irrasyonel de çıkabilir, rasyonel de.",
          "ornek": "$\\sqrt{5} + \\sqrt{5} = 2\\sqrt{5}$ irrasyoneldir; $\\sqrt{5} + (4 - \\sqrt{5}) = 4$ ve $\\sqrt{3} \\cdot \\sqrt{12} = \\sqrt{36} = 6$ ise rasyoneldir."
        }
      ],
      "calisilmisOrnekler": [
        {
          "soru": "$-9$, $0$, $\\frac{14}{2}$, $\\sqrt{11}$ ve $2{,}5$ sayılarından hangileri tam sayıdır?",
          "adimlar": [
            "$-9$ ve $0$ doğrudan tam sayıdır.",
            "$\\frac{14}{2} = 7$ olduğundan o da tam sayıdır; kesir gibi yazılmış olması bunu değiştirmez.",
            "$\\sqrt{11}$ irrasyoneldir; $2{,}5$ ise $2$ ile $3$ arasında kalır. İkisi de tam sayı değildir."
          ],
          "cevap": "$-9$, $0$ ve $\\frac{14}{2}$"
        },
        {
          "soru": "$0{,}\\overline{7}$ sayısı rasyonel midir?",
          "adimlar": [
            "Sayıya $x$ diyelim: $x = 0{,}777\\dots$",
            "$10x = 7{,}777\\dots$ olur; iki eşitliği taraf tarafa çıkarınca $9x = 7$ bulunur.",
            "$x = \\frac{7}{9}$; pay ve payda tam sayı, payda $0$ değil."
          ],
          "cevap": "Evet, $0{,}\\overline{7} = \\frac{7}{9}$ rasyoneldir."
        },
        {
          "soru": "$\\sqrt{2} \\cdot \\sqrt{18}$ çarpımı hangi sayı kümelerinin elemanıdır?",
          "adimlar": [
            "Kökleri birleştirelim: $\\sqrt{2} \\cdot \\sqrt{18} = \\sqrt{36} = 6$.",
            "$6$ bir sayma sayısıdır; kümeler iç içe olduğundan $\\mathbb{N}$, $\\mathbb{Z}$, $\\mathbb{Q}$ ve $\\mathbb{R}$ kümelerinde de bulunur.",
            "Buradan iki irrasyonelin çarpımının rasyonel olabileceğini de görürüz."
          ],
          "cevap": "$\\mathbb{N}^{+}$, $\\mathbb{N}$, $\\mathbb{Z}$, $\\mathbb{Q}$ ve $\\mathbb{R}$"
        }
      ],
      "ipuclari": [
        "Önce sayıyı sadeleştir veya hesapla ($\\frac{24}{8} = 3$, $\\sqrt{81} = 9$); kümesine sadeleşmiş hâline bakarak karar ver.",
        "Sıfıra ve negatiflere dikkat: sayma sayıları $1$'den, doğal sayılar $0$'dan başlar, negatifler ilk kez $\\mathbb{Z}$'de görünür. $\\frac{a}{b}$ biçiminde yazılabilen her sayı rasyoneldir."
      ],
      "yanilgilar": [
        {
          "id": "sifir-yeri",
          "ad": "$0$'ın kümelerdeki yerini karıştırmak",
          "neden": "$0$ sayma sayısı sanılmış ya da doğal sayı, rakam veya rasyonel sayı olmadığı düşünülmüş ($\\frac{0}{b}$ ile $\\frac{b}{0}$ karıştırılmış olabilir).",
          "hatirlatma": "$0$ bir rakamdır, doğal sayıdır, tam sayıdır ve rasyoneldir ($\\frac{0}{5} = 0$); yalnızca sayma sayısı değildir ve ne pozitif ne negatiftir."
        },
        {
          "id": "negatif-dogal",
          "ad": "Negatif sayıları doğal ya da sayma sayısı saymak",
          "neden": "Sayının önündeki eksi işareti gözden kaçırılmış, $-8$ gibi bir sayı doğal sayılar arasına alınmış.",
          "hatirlatma": "Doğal sayılar $0, 1, 2, \\dots$ diye gider; negatif sayılar ilk kez tam sayılar kümesinde ($\\mathbb{Z}$) yer alır."
        },
        {
          "id": "kok-irrasyonel",
          "ad": "Kök işareti olan her sayıyı irrasyonel sanmak",
          "neden": "$\\sqrt{49}$ gibi tam kare kökleri hesaplanmadan irrasyonel kabul edilmiş.",
          "hatirlatma": "Önce kökü hesapla: kök içi tam kareyse ($\\sqrt{49} = 7$) sonuç tam sayıdır, dolayısıyla rasyoneldir."
        },
        {
          "id": "bicim-yaniltmasi",
          "ad": "Sayının yazılış biçimine aldanmak",
          "neden": "Kümeye sayının değerine göre değil görünüşüne göre karar verilmiş: kesir gibi yazılan $\\frac{20}{4}$ tam sayı sayılmamış, tam sayılar ya da devirli ondalıklar rasyonel kabul edilmemiş.",
          "hatirlatma": "Önce sadeleştir: $\\frac{20}{4} = 5$ bir tam sayıdır. Her tam sayı ($7 = \\frac{7}{1}$), her sonlu ondalık ve her devirli ondalık ($0{,}\\overline{3} = \\frac{1}{3}$) rasyoneldir."
        },
        {
          "id": "rakam-sayi",
          "ad": "Rakam ile sayıyı karıştırmak",
          "neden": "Sayıların hepsinin rakam olduğu ya da $10$ gibi iki basamaklı bir sayının rakam olduğu düşünülmüş; ya da sayma sayıları yalnızca rakamlardan ibaret sanılmış.",
          "hatirlatma": "Yalnızca on rakam vardır: $0, 1, \\dots, 9$. $10$ ve daha büyük sayılar bu rakamlarla yazılan sayılardır, kendileri rakam değildir."
        },
        {
          "id": "yaklasik-deger",
          "ad": "Yaklaşık değeri sayının kendisi sanmak",
          "neden": "$\\pi \\approx 3{,}14$ ya da $\\sqrt{2} \\approx 1{,}41$ gibi yuvarlanmış değerler sayının tam değeri gibi kullanılmış, bu yüzden irrasyonel bir sayı rasyonel sanılmış.",
          "hatirlatma": "$3{,}14$ ve $\\frac{22}{7}$ yalnızca $\\pi$'ye yakındır, ona eşit değildir. İrrasyonel bir sayının hiçbir sonlu ondalık yazımı onun tam değeri olamaz."
        },
        {
          "id": "irrasyonel-islem",
          "ad": "İrrasyonellerle işlemin sonucunu hesaplamadan tahmin etmek",
          "neden": "İki irrasyonel sayının toplamının ya da çarpımının hep irrasyonel (veya hep rasyonel) olduğu varsayılmış.",
          "hatirlatma": "Sonucu mutlaka hesapla: $\\sqrt{2} + \\sqrt{2} = 2\\sqrt{2}$ irrasyoneldir ama $\\sqrt{2} + (3 - \\sqrt{2}) = 3$ rasyoneldir."
        }
      ],
      "sorular": [
        {
          "soru": "$-8$, $0$, $5$ ve $14$ sayılarından hangileri sayma sayısıdır?",
          "secenekler": [
            {
              "metin": "$0$, $5$ ve $14$",
              "yanilgi": "sifir-yeri"
            },
            {
              "metin": "$-8$, $5$ ve $14$",
              "yanilgi": "negatif-dogal"
            },
            {
              "metin": "$5$ ve $14$"
            },
            {
              "metin": "Yalnız $5$",
              "yanilgi": "rakam-sayi"
            }
          ],
          "dogru": 2,
          "cozum": [
            "Sayma sayıları $1, 2, 3, \\dots$ biçimindedir; $0$ ve negatif sayılar bu kümede yoktur.",
            "$5$ ve $14$ pozitif tam sayılardır; $14$'ün iki basamaklı olması önemli değildir.",
            "Cevap: $5$ ve $14$."
          ]
        },
        {
          "soru": "Aşağıdakilerden hangisi doğal sayı değildir?",
          "secenekler": [
            {
              "metin": "$\\dfrac{20}{4}$",
              "yanilgi": "bicim-yaniltmasi"
            },
            {
              "metin": "$0$",
              "yanilgi": "sifir-yeri"
            },
            {
              "metin": "$\\sqrt{49}$",
              "yanilgi": "kok-irrasyonel"
            },
            {
              "metin": "$-3$"
            }
          ],
          "dogru": 3,
          "cozum": [
            "$\\frac{20}{4} = 5$, $\\sqrt{49} = 7$ ve $0$ doğal sayılardır.",
            "$-3$ negatif olduğundan doğal sayılar kümesinde bulunmaz.",
            "Cevap: $-3$."
          ]
        },
        {
          "soru": "Aşağıdakilerden hangisi irrasyonel sayıdır?",
          "secenekler": [
            {
              "metin": "$\\sqrt{64}$",
              "yanilgi": "kok-irrasyonel"
            },
            {
              "metin": "$\\sqrt{15}$"
            },
            {
              "metin": "$0{,}\\overline{27}$",
              "yanilgi": "bicim-yaniltmasi"
            },
            {
              "metin": "$\\dfrac{\\sqrt{18}}{\\sqrt{2}}$",
              "yanilgi": "kok-irrasyonel"
            }
          ],
          "dogru": 1,
          "cozum": [
            "$\\sqrt{64} = 8$ ve $\\frac{\\sqrt{18}}{\\sqrt{2}} = \\sqrt{9} = 3$ tam sayıdır.",
            "$0{,}\\overline{27} = \\frac{27}{99} = \\frac{3}{11}$ devirli bir ondalıktır, rasyoneldir.",
            "$15$ tam kare olmadığından $\\sqrt{15}$ kesir olarak yazılamaz. Cevap: $\\sqrt{15}$."
          ]
        },
        {
          "soru": "İki irrasyonel sayının toplamı için aşağıdakilerden hangisi doğrudur?",
          "secenekler": [
            {
              "metin": "Rasyonel de olabilir, irrasyonel de olabilir."
            },
            {
              "metin": "Her zaman irrasyoneldir.",
              "yanilgi": "irrasyonel-islem"
            },
            {
              "metin": "Her zaman rasyoneldir.",
              "yanilgi": "irrasyonel-islem"
            },
            {
              "metin": "Hiçbir zaman $0$ olamaz.",
              "yanilgi": "irrasyonel-islem"
            }
          ],
          "dogru": 0,
          "cozum": [
            "$\\sqrt{7} + \\sqrt{7} = 2\\sqrt{7}$ irrasyoneldir.",
            "$\\sqrt{7} + (-\\sqrt{7}) = 0$ ise rasyoneldir; demek ki toplam $0$ bile olabilir.",
            "Cevap: rasyonel de olabilir, irrasyonel de olabilir."
          ]
        },
        {
          "soru": "$\\{-4,\\ 0,\\ \\frac{15}{3},\\ \\frac{24}{8},\\ \\sqrt{2},\\ 7\\}$ kümesinin kaç elemanı doğal sayıdır?",
          "secenekler": [
            {
              "metin": "$3$",
              "yanilgi": "sifir-yeri"
            },
            {
              "metin": "$4$"
            },
            {
              "metin": "$2$",
              "yanilgi": "bicim-yaniltmasi"
            },
            {
              "metin": "$5$",
              "yanilgi": "negatif-dogal"
            }
          ],
          "dogru": 1,
          "cozum": [
            "Sadeleştirelim: $\\frac{15}{3} = 5$ ve $\\frac{24}{8} = 3$.",
            "Doğal sayı olanlar: $0$, $5$, $3$ ve $7$. $-4$ negatif, $\\sqrt{2}$ irrasyoneldir.",
            "Cevap: $4$."
          ]
        },
        {
          "soru": "Rakam ve sayı ile ilgili aşağıdaki ifadelerden hangisi doğrudur?",
          "secenekler": [
            {
              "metin": "Her sayı aynı zamanda bir rakamdır.",
              "yanilgi": "rakam-sayi"
            },
            {
              "metin": "$10$ bir rakamdır.",
              "yanilgi": "rakam-sayi"
            },
            {
              "metin": "$0$ bir rakam değildir.",
              "yanilgi": "sifir-yeri"
            },
            {
              "metin": "Her rakam bir sayıdır ama her sayı bir rakam değildir."
            }
          ],
          "dogru": 3,
          "cozum": [
            "Rakamlar yalnızca $0, 1, \\dots, 9$'dur; $0$ da bunlardandır, $10$ ise iki rakamla yazılan bir sayıdır.",
            "Her rakam tek başına bir sayıyı gösterir, ama $10$, $253$ gibi sayılar rakam değildir.",
            "Cevap: her rakam bir sayıdır ama her sayı bir rakam değildir."
          ]
        },
        {
          "soru": "$0{,}\\overline{3}$, $2{,}75$, $-9$ ve $\\pi$ sayılarından hangileri rasyoneldir?",
          "secenekler": [
            {
              "metin": "$0{,}\\overline{3}$, $2{,}75$ ve $-9$"
            },
            {
              "metin": "Yalnız $2{,}75$",
              "yanilgi": "bicim-yaniltmasi"
            },
            {
              "metin": "$0{,}\\overline{3}$, $2{,}75$, $-9$ ve $\\pi$",
              "yanilgi": "yaklasik-deger"
            },
            {
              "metin": "$2{,}75$ ve $-9$",
              "yanilgi": "bicim-yaniltmasi"
            }
          ],
          "dogru": 0,
          "cozum": [
            "$0{,}\\overline{3} = \\frac{1}{3}$, $2{,}75 = \\frac{11}{4}$ ve $-9 = \\frac{-9}{1}$ kesir olarak yazılabilir.",
            "$\\pi$ irrasyoneldir; $3{,}14$ onun yalnızca yaklaşık değeridir.",
            "Cevap: $0{,}\\overline{3}$, $2{,}75$ ve $-9$."
          ]
        },
        {
          "soru": "Aşağıdaki ifadelerden hangisi yanlıştır?",
          "secenekler": [
            {
              "metin": "Her tam sayı bir rasyonel sayıdır.",
              "yanilgi": "bicim-yaniltmasi"
            },
            {
              "metin": "$0$ bir doğal sayıdır.",
              "yanilgi": "sifir-yeri"
            },
            {
              "metin": "Her rasyonel sayı bir tam sayıdır."
            },
            {
              "metin": "$\\sqrt{81}$ bir sayma sayısıdır.",
              "yanilgi": "kok-irrasyonel"
            }
          ],
          "dogru": 2,
          "cozum": [
            "Her tam sayı paydası $1$ olan bir kesirdir, $0$ doğal sayıdır ve $\\sqrt{81} = 9$ bir sayma sayısıdır; bu üç ifade doğrudur.",
            "$\\frac{1}{2}$ rasyoneldir ama tam sayı değildir; dolayısıyla \"her rasyonel sayı bir tam sayıdır\" ifadesi yanlıştır.",
            "Cevap: her rasyonel sayı bir tam sayıdır."
          ]
        },
        {
          "soru": "Aşağıdakilerden hangisi rasyonel sayı değildir?",
          "secenekler": [
            {
              "metin": "$\\dfrac{0}{7}$",
              "yanilgi": "sifir-yeri"
            },
            {
              "metin": "$\\dfrac{\\sqrt{5}}{2}$"
            },
            {
              "metin": "$-4$",
              "yanilgi": "bicim-yaniltmasi"
            },
            {
              "metin": "$1{,}\\overline{2}$",
              "yanilgi": "bicim-yaniltmasi"
            }
          ],
          "dogru": 1,
          "cozum": [
            "$\\frac{0}{7} = 0$, $-4 = \\frac{-4}{1}$ ve $1{,}\\overline{2} = \\frac{11}{9}$ rasyoneldir.",
            "$\\sqrt{5}$ irrasyonel olduğundan onun yarısı da kesir olarak yazılamaz.",
            "Cevap: $\\frac{\\sqrt{5}}{2}$."
          ]
        },
        {
          "soru": "$\\sqrt{2} + x$ toplamı rasyonel bir sayı ise $x$ aşağıdakilerden hangisi olabilir?",
          "secenekler": [
            {
              "metin": "$\\sqrt{2}$",
              "yanilgi": "irrasyonel-islem"
            },
            {
              "metin": "$-1{,}41$",
              "yanilgi": "yaklasik-deger"
            },
            {
              "metin": "$\\dfrac{1}{\\sqrt{2}}$",
              "yanilgi": "irrasyonel-islem"
            },
            {
              "metin": "$4 - \\sqrt{2}$"
            }
          ],
          "dogru": 3,
          "cozum": [
            "$\\sqrt{2} + (4 - \\sqrt{2}) = 4$ rasyoneldir.",
            "$\\sqrt{2} + \\sqrt{2} = 2\\sqrt{2}$ ve $\\sqrt{2} + \\frac{1}{\\sqrt{2}} = \\frac{3\\sqrt{2}}{2}$ irrasyoneldir; $\\sqrt{2} - 1{,}41$ ise $0$ değildir, çok küçük bir irrasyonel sayıdır.",
            "Cevap: $4 - \\sqrt{2}$."
          ]
        },
        {
          "soru": "$-\\frac{12}{4}$ sayısı için aşağıdakilerden hangisi doğrudur?",
          "secenekler": [
            {
              "metin": "Negatif bir tam sayıdır."
            },
            {
              "metin": "Tam sayı değildir.",
              "yanilgi": "bicim-yaniltmasi"
            },
            {
              "metin": "Bir doğal sayıdır.",
              "yanilgi": "negatif-dogal"
            },
            {
              "metin": "Bir sayma sayısıdır.",
              "yanilgi": "negatif-dogal"
            }
          ],
          "dogru": 0,
          "cozum": [
            "Sadeleştirelim: $-\\frac{12}{4} = -3$.",
            "$-3$ bir tam sayıdır ama negatif olduğu için doğal sayı ya da sayma sayısı değildir.",
            "Cevap: negatif bir tam sayıdır."
          ]
        }
      ],
      "soruTipleri": []
    },
    {
      "id": "tek-cift-asal",
      "ad": "Tek, çift ve asal sayılar",
      "onkosullar": [
        "sayi-kumeleri"
      ],
      "ozet": "Çift sayılar $2n$, tek sayılar $2n+1$ biçimindedir ($n$ tam sayı).\nToplamda tek terimlerin adedi çiftse sonuç çift, tekse sonuç tektir; çarpımda bir çift çarpan varsa sonuç çifttir.\nPozitif kuvvet almak tek-çiftliği değiştirmez: tek sayının kuvvetleri tek, çift sayınınkiler çifttir.\nAsal sayılar $1$'den büyük olup yalnızca $1$'e ve kendisine bölünür; $1$ asal değildir, çift olan asal yalnızca $2$'dir.\nEn büyük ortak böleni $1$ olan sayılar aralarında asaldır; ardışık tam sayılar her zaman aralarında asaldır.",
      "anlatim": [
        {
          "baslik": "Çift ve tek sayılar",
          "metin": "$2$'ye kalansız bölünen tam sayılar çifttir ve $2n$ biçiminde yazılır ($n$ bir tam sayı). $2$'ye bölündüğünde $1$ kalanı veren sayılar tektir: $2n+1$ (ya da $2n-1$). Bir tam sayının tek mi çift mi olduğunu son basamağı söyler; bu negatif sayılar için de geçerlidir. $0$ çifttir; negatif sayılar da tek ya da çift olabilir.",
          "ornek": "$-14 = 2 \\cdot (-7)$ çifttir; $-9 = 2 \\cdot (-5) + 1$ tektir."
        },
        {
          "baslik": "Toplama ve çıkarmada tek-çift",
          "metin": "Bir tek sayıyı, ikişerli gruplara ayrılınca bir tanesi açıkta kalan bir taş yığını gibi düşün. İki tek yığın birleşince açıkta kalan iki taş eşleşir. Bu yüzden: tek ± tek = çift, çift ± çift = çift, tek ± çift = tek. Kısaca bir toplamda tek terimlerin adedi çiftse sonuç çift, tekse sonuç tektir.",
          "ornek": "$13 + 27 + 8$: iki tek terim var, sonuç çifttir ($48$)."
        },
        {
          "baslik": "Çarpmada tek-çift",
          "metin": "Çarpanlardan en az biri çiftse çarpım çifttir, çünkü o çarpandaki $2$ sonuca da geçer. Çarpım ancak bütün çarpanlar tek ise tek olur. Toplama kuralıyla karıştırma: tek · tek tektir, çift değil.",
          "ornek": "$7 \\cdot 9 \\cdot 11$ tektir; $7 \\cdot 9 \\cdot 10$ çifttir."
        },
        {
          "baslik": "Kuvvetlerde tek-çift",
          "metin": "Pozitif bir kuvvet, aynı sayıyı kendisiyle çarpmaktır; bu yüzden tek-çiftliği değiştirmez. Tek sayının her pozitif kuvveti tek, çift sayının her pozitif kuvveti çifttir. Üssün kendisinin tek ya da çift olmasının bir önemi yoktur.",
          "ornek": "$3^{8}$ tektir ($8$ çift olsa bile); $6^{5}$ çifttir."
        },
        {
          "baslik": "Kesinlikle mi, olabilir mi?",
          "metin": "Harfli bir ifade için \"kesinlikle çift\" demek, harflerin alabileceği her değerde çift demektir. Birkaç sayı denemek bunu kanıtlamaz; ya kurallarla gösteririz ya da bir karşı örnekle çürütürüz. Örneğin $a(a+1)$ ardışık iki tam sayının çarpımıdır; bunlardan biri mutlaka çift olduğundan ifade her zaman çifttir.",
          "ornek": "$a^{2} + 1$, $a = 3$ için $10$ (çift) ama $a = 2$ için $5$ (tek); kesinlikle çift değildir."
        },
        {
          "baslik": "Asal sayılar",
          "metin": "$1$'den büyük olup yalnızca $1$'e ve kendisine bölünen pozitif tam sayılara asal sayı denir: $2, 3, 5, 7, 11, 13, 17, 19, 23, \\dots$ $1$ asal değildir, çünkü yalnızca bir pozitif böleni vardır. Çift olan asal sayı yalnızca $2$'dir; daha büyük her çift sayı $2$'ye de bölünür. Her tek sayı da asal değildir: $9$, $15$, $21$ gibi. Bir $n$ sayısının asal olup olmadığını anlamak için $\\sqrt{n}$'den küçük ya da ona eşit asallara bölmeyi denemek yeter.",
          "ornek": "$97$: $9^{2} = 81 < 97 < 100 = 10^{2}$; $2, 3, 5, 7$'nin hiçbiri $97$'yi bölmez, $97$ asaldır."
        },
        {
          "baslik": "Aralarında asal sayılar",
          "metin": "En büyük ortak bölenleri $1$ olan iki tam sayıya aralarında asal denir; yani $1$'den başka ortak pozitif bölenleri yoktur. Sayıların kendilerinin asal olması gerekmez. Ardışık iki tam sayı her zaman aralarında asaldır: ikisini birden bölen bir sayı, farklarını, yani $1$'i de bölmek zorundadır.",
          "ornek": "$8$ ile $15$ aralarında asaldır; $21$ ile $28$ değildir (ikisi de $7$'ye bölünür)."
        }
      ],
      "calisilmisOrnekler": [
        {
          "soru": "$a$ tek bir tam sayı ise $a^{3} + 4a + 7$ tek midir, çift midir?",
          "adimlar": [
            "$a$ tek olduğundan $a^{3}$ de tektir; kuvvet tek-çiftliği değiştirmez.",
            "$4a$ çifttir, çünkü çarpanlardan biri ($4$) çifttir.",
            "$7$ tektir. Toplamda iki tek terim ($a^{3}$ ve $7$) var; adedi çift olduğundan sonuç çifttir."
          ],
          "cevap": "Çift"
        },
        {
          "soru": "$n$ bir tam sayı ise $n^{2} + 3n$ her zaman çift midir?",
          "adimlar": [
            "İfadeyi çarpım olarak yazalım: $n^{2} + 3n = n(n+3)$.",
            "$n$ çiftse çarpanlardan biri çift olduğu için çarpım çifttir.",
            "$n$ tekse $n + 3$ çifttir (tek + tek), çarpım yine çifttir."
          ],
          "cevap": "Evet, her zaman çifttir."
        },
        {
          "soru": "$119$ asal mıdır?",
          "adimlar": [
            "$10^{2} = 100 < 119 < 121 = 11^{2}$; bu yüzden $2, 3, 5, 7$ asallarını denemek yeter.",
            "$119$ tektir, rakamları toplamı $11$ olduğu için $3$'e bölünmez, $5$ ile de bitmez.",
            "$7$'yi deneyelim: $119 = 7 \\cdot 17$."
          ],
          "cevap": "Hayır, $119 = 7 \\cdot 17$ asal değildir."
        },
        {
          "soru": "$12$ ile $35$ aralarında asal mıdır?",
          "adimlar": [
            "Asal çarpanlarına ayıralım: $12 = 2^{2} \\cdot 3$ ve $35 = 5 \\cdot 7$.",
            "Ortak asal çarpan yoktur; en büyük ortak bölen $1$'dir."
          ],
          "cevap": "Evet; ikisi de asal olmadığı hâlde aralarında asaldır."
        }
      ],
      "ipuclari": [
        "Her terimi tek ya da çift diye etiketle: toplamda tek terimlerin adedini say, çarpımda bir tane çift çarpan olup olmadığına bak; kuvvet almak tek-çiftliği değiştirmez.",
        "\"Kesinlikle\" sorularında ifadeyi hem tek hem çift bir değerle dene; bir karşı örnek o seçeneği eler. Asallıkta $1$'in asal olmadığını, çift olan asalın yalnızca $2$ olduğunu, aralarında asallıkta ise ortak bölene bakılacağını unutma."
      ],
      "yanilgilar": [
        {
          "id": "toplama-kurali",
          "ad": "Toplamada tek-çift kuralını yanlış uygulamak",
          "neden": "Çarpmadaki kural toplamaya taşınmış: terimlerden biri çiftse toplamın çift, terimlerin hepsi tekse toplamın tek olacağı sanılmış (ör. tek + tek = tek ya da $4x + 1$ çift).",
          "hatirlatma": "tek ± tek = çift, çift ± çift = çift, tek ± çift = tek. Toplamda tek terimlerin adedine bak; toplamda bir çift terimin bulunması sonucu çift yapmaya yetmez."
        },
        {
          "id": "carpim-kurali",
          "ad": "Çarpmada tek-çift kuralını yanlış uygulamak",
          "neden": "Toplama kuralı çarpmaya taşınmış: tek · tek sonucu çift ya da tek · çift sonucu tek sanılmış.",
          "hatirlatma": "Çarpanlardan biri bile çiftse çarpım çifttir; çarpım ancak bütün çarpanlar tekse tek olur."
        },
        {
          "id": "us-paritesi",
          "ad": "Üssün tek-çiftliği değiştirdiğini sanmak",
          "neden": "Tek bir sayının çift kuvveti çift, çift bir sayının tek kuvveti tek sanılmış; yani sonuca tabana değil üsse bakılarak karar verilmiş.",
          "hatirlatma": "Pozitif kuvvet tabanın tek-çiftliğini korur: $5^{4}$ tektir, $2^{7}$ çifttir. Üsse değil tabana bak."
        },
        {
          "id": "ornek-yeterli",
          "ad": "Birkaç örnekte doğru çıkanı kesin sanmak",
          "neden": "İfade yalnızca birkaç değerle denenmiş, o değerlerde tuttuğu için her zaman doğru kabul edilmiş.",
          "hatirlatma": "\"Kesinlikle\" her değer için doğru demektir. Hem tek hem çift değerleri dene; bir karşı örnek ifadeyi çürütmeye yeter."
        },
        {
          "id": "bir-asal",
          "ad": "$1$'i asal saymak",
          "neden": "$1$ yalnızca $1$'e ve kendisine bölündüğü için asal sanılmış.",
          "hatirlatma": "Asal sayılar $1$'den büyüktür ve tam iki pozitif böleni vardır. $1$'in yalnızca bir böleni vardır, asal değildir; en küçük asal $2$'dir."
        },
        {
          "id": "iki-asal-degil",
          "ad": "Bütün asalları tek sanmak",
          "neden": "Asal sayılar tek sayılarla özdeşleştirilmiş, $2$ unutulmuş ya da asal sayılmamış.",
          "hatirlatma": "$2$ asaldır ve çift olan asal yalnızca odur. İki asal sayının toplamı tekse biri mutlaka $2$'dir."
        },
        {
          "id": "tek-asal",
          "ad": "Tek sayıları asal sanmak",
          "neden": "$9$, $51$, $91$ gibi tek sayılar bölenleri denenmeden asal kabul edilmiş.",
          "hatirlatma": "Tek olmak asal olmak demek değildir: $51 = 3 \\cdot 17$, $91 = 7 \\cdot 13$. $\\sqrt{n}$'e kadar olan asallara bölmeyi dene."
        },
        {
          "id": "aralarinda-asal",
          "ad": "Aralarında asallığa ortak bölene bakmadan karar vermek",
          "neden": "Sayıların biri tek biri çift olduğu, ikisinin de $2$'ye bölünmediği ya da kendileri asal olmadığı için sonuca varılmış; ortak bölenler kontrol edilmemiş.",
          "hatirlatma": "Aralarında asal demek en büyük ortak bölenin $1$ olması demektir. Sayıları çarpanlarına ayır ve ortak bir asal çarpan ara."
        }
      ],
      "sorular": [
        {
          "soru": "$a$ tek, $b$ çift birer tam sayıdır. Aşağıdakilerden hangisi kesinlikle tektir?",
          "secenekler": [
            {
              "metin": "$a \\cdot b$",
              "yanilgi": "carpim-kurali"
            },
            {
              "metin": "$3a + 1$",
              "yanilgi": "toplama-kurali"
            },
            {
              "metin": "$a^{2} + b$"
            },
            {
              "metin": "$b^{3}$",
              "yanilgi": "us-paritesi"
            }
          ],
          "dogru": 2,
          "cozum": [
            "$a^{2}$ tektir (kuvvet tek-çiftliği korur), $b$ çifttir; tek + çift = tek.",
            "Diğerleri: $a \\cdot b$ çifttir (bir çift çarpan var), $3a + 1$ tek + tek = çifttir, $b^{3}$ çifttir.",
            "Cevap: $a^{2} + b$."
          ]
        },
        {
          "soru": "$x$ bir tam sayı olmak üzere aşağıdakilerden hangisi her zaman çifttir?",
          "secenekler": [
            {
              "metin": "$x^{2} + 1$",
              "yanilgi": "ornek-yeterli"
            },
            {
              "metin": "$x^{2}$",
              "yanilgi": "us-paritesi"
            },
            {
              "metin": "$4x + 1$",
              "yanilgi": "toplama-kurali"
            },
            {
              "metin": "$x^{2} + x$"
            }
          ],
          "dogru": 3,
          "cozum": [
            "$x^{2} + x = x(x+1)$ ardışık iki tam sayının çarpımıdır; biri mutlaka çift olduğundan sonuç her zaman çifttir.",
            "$x = 2$ için $x^{2} + 1 = 5$ tektir; $x = 3$ için $x^{2} = 9$ tektir; $4x + 1$ ise her zaman tektir.",
            "Cevap: $x^{2} + x$."
          ]
        },
        {
          "soru": "Aşağıdakilerden hangisi asal sayıdır?",
          "secenekler": [
            {
              "metin": "$47$"
            },
            {
              "metin": "$51$",
              "yanilgi": "tek-asal"
            },
            {
              "metin": "$1$",
              "yanilgi": "bir-asal"
            },
            {
              "metin": "$91$",
              "yanilgi": "tek-asal"
            }
          ],
          "dogru": 0,
          "cozum": [
            "$51 = 3 \\cdot 17$ ve $91 = 7 \\cdot 13$ asal değildir; $1$ de asal sayılmaz.",
            "$6^{2} = 36 < 47 < 49 = 7^{2}$; $47$ sayısı $2$, $3$ ve $5$'e bölünmez, bu yüzden asaldır.",
            "Cevap: $47$."
          ]
        },
        {
          "soru": "$1$'den $20$'ye kadar ($1$ ve $20$ dahil) kaç tane asal sayı vardır?",
          "secenekler": [
            {
              "metin": "$9$",
              "yanilgi": "bir-asal"
            },
            {
              "metin": "$8$"
            },
            {
              "metin": "$10$",
              "yanilgi": "tek-asal"
            },
            {
              "metin": "$7$",
              "yanilgi": "iki-asal-degil"
            }
          ],
          "dogru": 1,
          "cozum": [
            "Asallar: $2, 3, 5, 7, 11, 13, 17, 19$.",
            "$1$ asal değildir; $9$ ve $15$ tek oldukları hâlde asal değildir; $2$ ise asaldır.",
            "Cevap: $8$."
          ]
        },
        {
          "soru": "$p$ ve $q$ birbirinden farklı iki asal sayıdır. $p + q$ tek ise aşağıdakilerden hangisi kesinlikle doğrudur?",
          "secenekler": [
            {
              "metin": "$p + q$ bir asal sayıdır.",
              "yanilgi": "ornek-yeterli"
            },
            {
              "metin": "$p$ ile $q$'dan biri $2$'dir."
            },
            {
              "metin": "$p \\cdot q$ tektir.",
              "yanilgi": "iki-asal-degil"
            },
            {
              "metin": "$p - q$ çifttir.",
              "yanilgi": "iki-asal-degil"
            }
          ],
          "dogru": 1,
          "cozum": [
            "İki tek sayının toplamı çifttir; toplam tek olduğuna göre sayılardan biri çift olmalıdır. Çift olan asal yalnızca $2$'dir.",
            "$2 + 7 = 9$ asal değildir; $p \\cdot q$ içinde $2$ olduğundan çifttir; $p - q$ ise $p + q$ gibi tektir.",
            "Cevap: $p$ ile $q$'dan biri $2$'dir."
          ]
        },
        {
          "soru": "Aşağıdaki sayı çiftlerinden hangisi aralarında asaldır?",
          "secenekler": [
            {
              "metin": "$21$ ve $35$",
              "yanilgi": "aralarinda-asal"
            },
            {
              "metin": "$26$ ve $39$",
              "yanilgi": "aralarinda-asal"
            },
            {
              "metin": "$14$ ve $25$"
            },
            {
              "metin": "$51$ ve $57$",
              "yanilgi": "tek-asal"
            }
          ],
          "dogru": 2,
          "cozum": [
            "$21$ ile $35$ ortak $7$, $26$ ile $39$ ortak $13$, $51$ ile $57$ ortak $3$ çarpanına sahiptir.",
            "$14 = 2 \\cdot 7$ ve $25 = 5^{2}$; ortak asal çarpanları yoktur.",
            "Cevap: $14$ ve $25$."
          ]
        },
        {
          "soru": "Ardışık iki pozitif tam sayı için aşağıdakilerden hangisi her zaman doğrudur?",
          "secenekler": [
            {
              "metin": "Biri asaldır.",
              "yanilgi": "ornek-yeterli"
            },
            {
              "metin": "Çarpımları tektir.",
              "yanilgi": "carpim-kurali"
            },
            {
              "metin": "Toplamları çifttir.",
              "yanilgi": "toplama-kurali"
            },
            {
              "metin": "Aralarında asaldırlar."
            }
          ],
          "dogru": 3,
          "cozum": [
            "İki sayıyı birden bölen bir sayı, aralarındaki farkı, yani $1$'i de bölmelidir; bu yüzden ortak bölenleri yalnızca $1$'dir.",
            "$8$ ile $9$'un hiçbiri asal değildir; biri çift olduğundan çarpım çift, biri tek biri çift olduğundan toplam tektir.",
            "Cevap: aralarında asaldırlar."
          ]
        },
        {
          "soru": "$m$ tek, $n$ çift birer tam sayıdır. Aşağıdakilerden hangisi kesinlikle çifttir?",
          "secenekler": [
            {
              "metin": "$mn + m + 1$"
            },
            {
              "metin": "$m^{2} + n$",
              "yanilgi": "us-paritesi"
            },
            {
              "metin": "$3m + n$",
              "yanilgi": "carpim-kurali"
            },
            {
              "metin": "$m + n + 2$",
              "yanilgi": "toplama-kurali"
            }
          ],
          "dogru": 0,
          "cozum": [
            "$mn$ çifttir; $m$ ve $1$ tektir. Toplamda iki tek terim olduğundan sonuç çifttir.",
            "$m^{2} + n$ tek + çift, $3m + n$ tek + çift, $m + n + 2$ tek + çift + çift; üçü de tektir.",
            "Cevap: $mn + m + 1$."
          ]
        },
        {
          "soru": "$a$ ve $b$ birer tam sayıdır ve $a \\cdot b$ tektir. Aşağıdakilerden hangisi kesinlikle çifttir?",
          "secenekler": [
            {
              "metin": "$a^{2} \\cdot b$",
              "yanilgi": "us-paritesi"
            },
            {
              "metin": "$ab + 2$",
              "yanilgi": "toplama-kurali"
            },
            {
              "metin": "$5a$",
              "yanilgi": "carpim-kurali"
            },
            {
              "metin": "$a + b$"
            }
          ],
          "dogru": 3,
          "cozum": [
            "Çarpım tek olduğuna göre $a$ da $b$ de tektir.",
            "$a + b$ tek + tek olduğundan çifttir. Öbürleri: $a^{2} b$ tek · tek = tek, $ab + 2$ tek + çift = tek, $5a$ tek · tek = tektir.",
            "Cevap: $a + b$."
          ]
        },
        {
          "soru": "Bir kırtasiyede tanesi $5$ TL olan kalemlerden $x$ tane, tanesi $4$ TL olan defterlerden $y$ tane alınıp toplam $47$ TL ödeniyor ($x$ ve $y$ pozitif tam sayılar). Aşağıdakilerden hangisi kesinlikle doğrudur?",
          "secenekler": [
            {
              "metin": "$x$ çifttir.",
              "yanilgi": "carpim-kurali"
            },
            {
              "metin": "$x$ tektir."
            },
            {
              "metin": "$y$ tektir.",
              "yanilgi": "ornek-yeterli"
            },
            {
              "metin": "$x + y$ tektir.",
              "yanilgi": "ornek-yeterli"
            }
          ],
          "dogru": 1,
          "cozum": [
            "Denklem $5x + 4y = 47$. $4y$ çift, $47$ tek olduğundan $5x$ tek olmalıdır; $5$ tek olduğu için bu ancak $x$ tek ise olur.",
            "Çözümler: $(x, y) = (3, 8)$ ve $(7, 3)$. $(3, 8)$'de $y$ çift, $(7, 3)$'te $x + y = 10$ çift; bu iki seçenek kesin değildir.",
            "Cevap: $x$ tektir."
          ]
        },
        {
          "soru": "Aşağıdaki ifadelerden hangisi yanlıştır?",
          "secenekler": [
            {
              "metin": "Çift olan asal sayı yalnızca $2$'dir.",
              "yanilgi": "iki-asal-degil"
            },
            {
              "metin": "$9$ asal sayı değildir.",
              "yanilgi": "tek-asal"
            },
            {
              "metin": "En küçük asal sayı $1$'dir."
            },
            {
              "metin": "Ardışık iki tam sayı aralarında asaldır.",
              "yanilgi": "aralarinda-asal"
            }
          ],
          "dogru": 2,
          "cozum": [
            "$2$ asaldır ve ondan büyük her çift sayı $2$'ye bölünür; $9 = 3 \\cdot 3$; ardışık sayıların ortak böleni yalnızca $1$'dir. Bu üç ifade doğrudur.",
            "$1$'in yalnızca bir pozitif böleni vardır, asal değildir; en küçük asal $2$'dir.",
            "Cevap: en küçük asal sayı $1$'dir."
          ]
        }
      ],
      "soruTipleri": []
    },
    {
      "id": "ardisik-sayilar",
      "ad": "Ardışık sayılar ve toplamları",
      "onkosullar": [
        "tek-cift-asal"
      ],
      "ozet": "Ardışık tam sayılar $n, n+1, n+2, \\dots$; ardışık çift ya da tek sayılar $n, n+2, n+4, \\dots$ diye yazılır.\nEşit aralıklı sayıların toplamı terim sayısına bölünürse ortalama, yani terim sayısı tekse ortadaki terim bulunur.\nTerim sayısı $= \\frac{\\text{son} - \\text{ilk}}{\\text{fark}} + 1$, toplam $= \\frac{\\text{ilk} + \\text{son}}{2} \\cdot$ terim sayısı.\n$1 + 2 + \\dots + n = \\frac{n(n+1)}{2}$, $2 + 4 + \\dots + 2n = n(n+1)$, $1 + 3 + \\dots + (2n-1) = n^{2}$.",
      "anlatim": [
        {
          "baslik": "Ardışık tam sayılar",
          "metin": "Birer birer artan tam sayılara ardışık tam sayılar denir. En küçüğüne $n$ dersek sonrakiler $n+1$, $n+2$, … olur. $k$ tane ardışık sayının en büyüğü $n + (k-1)$'dir, $n + k$ değil; çünkü ilk sayı $n + 0$'dır.",
          "ornek": "$4$ ardışık sayı: $n$, $n+1$, $n+2$, $n+3$. Örneğin $15, 16, 17, 18$."
        },
        {
          "baslik": "Ardışık çift ve tek sayılar",
          "metin": "Ardışık çift sayılar da ardışık tek sayılar da ikişer ikişer artar: $n$, $n+2$, $n+4$, … Aradaki fark $1$ değil $2$'dir. $n$ çiftse ardışık çiftler, $n$ tekse ardışık tekler elde edilir.",
          "ornek": "$17, 19, 21$ ardışık tek; $36, 38, 40$ ardışık çift sayılardır."
        },
        {
          "baslik": "Ortadaki terim = ortalama",
          "metin": "Eşit aralıklarla artan sayılarda toplamı terim sayısına bölersek ortalamayı buluruz. Terim sayısı tekse ortalama tam ortadaki terimdir; uçlara ortadan farkı ekleyip çıkararak ulaşırız. Terim sayısı çiftse ortalama iki orta terimin tam arasına düşer.",
          "ornek": "Ardışık $5$ sayının toplamı $60$ ise ortadaki $60 \\div 5 = 12$; sayılar $10, 11, 12, 13, 14$."
        },
        {
          "baslik": "Terim sayısı",
          "metin": "Sabit bir farkla artan bir dizide terim sayısı $\\frac{\\text{son} - \\text{ilk}}{\\text{fark}} + 1$ ile bulunur. Bölüm, ilk terimden sonra kaç adım atıldığını söyler; sondaki $+1$ ise ilk terimin kendisini de saymak içindir. Bir çitin direklerini sayarken de aynı şey olur: $4$ aralık varsa $5$ direk vardır.",
          "ornek": "$3, 7, 11, \\dots, 43$: $\\frac{43 - 3}{4} + 1 = 11$ terim."
        },
        {
          "baslik": "Eşit aralıklı sayıların toplamı",
          "metin": "Böyle bir dizide ilk ve son terimin ortalaması bütün terimlerin ortalamasına eşittir. Bu yüzden toplam $= \\frac{\\text{ilk} + \\text{son}}{2} \\cdot$ terim sayısı olur. Baştan ve sondan birer terimi eşleştirirsen her çiftin toplamı aynıdır.",
          "ornek": "$3 + 7 + \\dots + 43 = \\frac{3 + 43}{2} \\cdot 11 = 23 \\cdot 11 = 253$."
        },
        {
          "baslik": "Hazır toplamlar",
          "metin": "Çok kullanılan üç toplam: $1 + 2 + \\dots + n = \\frac{n(n+1)}{2}$; ilk $n$ çift sayının toplamı $2 + 4 + \\dots + 2n = n(n+1)$; ilk $n$ tek sayının toplamı $1 + 3 + \\dots + (2n-1) = n^{2}$. Bu formüllerde $n$ her zaman terim sayısıdır; yalnızca $1 + 2 + \\dots + n$ toplamında son terimle aynı sayıdır.",
          "ornek": "$1 + 3 + \\dots + 19$: $10$ terim var, toplam $10^{2} = 100$."
        }
      ],
      "calisilmisOrnekler": [
        {
          "soru": "Ardışık üç tek sayının toplamı $81$ ise en büyüğü kaçtır?",
          "adimlar": [
            "Ortadaki sayı ortalamadır: $81 \\div 3 = 27$.",
            "Ardışık tek sayılar ikişer arttığından sayılar $25$, $27$, $29$'dur.",
            "Kontrol: $25 + 27 + 29 = 81$."
          ],
          "cevap": "$29$"
        },
        {
          "soru": "$9 + 15 + 21 + \\dots + 99$ toplamı kaçtır?",
          "adimlar": [
            "Fark $6$'dır. Terim sayısı: $\\frac{99 - 9}{6} + 1 = 15 + 1 = 16$.",
            "İlk ve son terimin ortalaması: $\\frac{9 + 99}{2} = 54$.",
            "Toplam: $54 \\cdot 16 = 864$."
          ],
          "cevap": "$864$"
        },
        {
          "soru": "Ardışık dört tam sayının toplamı $90$ ise en küçüğü kaçtır?",
          "adimlar": [
            "Sayılara $n$, $n+1$, $n+2$, $n+3$ diyelim; toplam $4n + 6$ olur.",
            "$4n + 6 = 90$ ise $4n = 84$, yani $n = 21$.",
            "Kontrol: $21 + 22 + 23 + 24 = 90$."
          ],
          "cevap": "$21$"
        },
        {
          "soru": "$2 + 4 + 6 + \\dots + 50$ toplamı kaçtır?",
          "adimlar": [
            "Bunlar ilk $n$ çift sayıdır; son terim $2n = 50$ olduğundan terim sayısı $n = 25$.",
            "İlk $n$ çift sayının toplamı $n(n+1)$: $25 \\cdot 26 = 650$."
          ],
          "cevap": "$650$"
        }
      ],
      "ipuclari": [
        "Önce ne istendiğini belirle. Toplam verilip bir terim isteniyorsa toplamı terim sayısına böl, ortadaki değeri bul ve oradan istenen uca adım adım (ardışık çift ve teklerde ikişer) git. Terim sayısı ya da toplam isteniyorsa önce $\\frac{\\text{son} - \\text{ilk}}{\\text{fark}} + 1$ ile terim sayısını bul.",
        "Terim sayısında üç adımı unutma: son ile ilk terimin farkını al, ortak farka böl, $1$ ekle. Hazır formüllerde $n$'nin terim sayısı olduğunu kontrol et; çift ve tek sayı toplamlarında bu sayı son terimle aynı değildir."
      ],
      "yanilgilar": [
        {
          "id": "ardisik-fark",
          "ad": "Ardışık sayılarda adım büyüklüğünü karıştırmak",
          "neden": "Adım yanlış alınmış: ardışık çift veya tek sayılar $n, n+1, n+2$ diye birer birer ilerletilmiş ya da düz ardışık tam sayılarda ortadan uçlara ikişer adımla gidilmiş.",
          "hatirlatma": "Düz ardışık tam sayılarda adım $1$'dir ($n, n+1, n+2$); ardışık çift ya da tek sayılarda adım $2$'dir ($n, n+2, n+4$)."
        },
        {
          "id": "ortanca-uc",
          "ad": "İstenen terim yerine ortadaki terimi (ya da öbür ucu) vermek",
          "neden": "Toplam terim sayısına bölünerek ortalama doğru bulunmuş ama soru en büyüğü sorarken ortalama ya da en küçük terim cevap olarak yazılmış (veya tersi).",
          "hatirlatma": "Toplam ÷ terim sayısı ortadaki değeri verir; oradan istenen uca kadar adım adım gitmeyi unutma."
        },
        {
          "id": "kurulum-hatasi",
          "ad": "Son terimi $n + k$ diye yazmak",
          "neden": "$k$ tane ardışık sayının sonuncusu $n + k$ (ardışık çiftlerde $n + 2k$) sanılmış; oysa ilk terim $n + 0$ olduğu için son terim bir adım geridedir.",
          "hatirlatma": "$k$ tane ardışık sayı $n$'den $n + (k-1)$'e kadar gider; ardışık çift ya da teklerde son terim $n + 2(k-1)$'dir."
        },
        {
          "id": "terim-sayisi-bir",
          "ad": "Terim sayısını bir eksik ya da fazla saymak",
          "neden": "Terim sayısında sondaki $+1$ unutulmuş ya da bir toplamdan çıkarılması gereken terimler sayılırken sınırdaki terim de çıkarılmış.",
          "hatirlatma": "Adım sayısı ile terim sayısı farklıdır: $\\frac{\\text{son} - \\text{ilk}}{\\text{fark}}$ adım vardır, terim sayısı bundan $1$ fazladır."
        },
        {
          "id": "fark-bolme",
          "ad": "Terim sayısında ortak farka bölmemek",
          "neden": "Terimler ikişer, üçer, … artarken terim sayısı birer artıyormuş gibi son $-$ ilk $+ 1$ diye bulunmuş.",
          "hatirlatma": "Son ile ilk terim arasındaki farkı önce ortak farka böl, sonra $1$ ekle."
        },
        {
          "id": "son-terim-sayi",
          "ad": "Terim sayısını son terimden okumak",
          "neden": "Dizinin nereden başladığı ya da kaçar arttığı dikkate alınmadan terim sayısı son terim (veya son terim ÷ fark) sanılmış, toplam $1$'den başlıyormuş gibi hesaplanmış.",
          "hatirlatma": "$2 + 4 + \\dots + 30$'da $15$ terim, $1 + 3 + \\dots + 49$'da $25$ terim vardır; terim sayısını formülle bul; çift ve tek sayı toplamlarında son terimi $n$ yerine koyma."
        },
        {
          "id": "formul-karisik",
          "ad": "Hazır toplam formüllerini karıştırmak",
          "neden": "$\\frac{n(n+1)}{2}$, $n(n+1)$ ve $n^{2}$ formülleri yer değiştirmiş ya da $\\frac{n(n-1)}{2}$ gibi yanlış bir biçim kullanılmış.",
          "hatirlatma": "$1 + \\dots + n = \\frac{n(n+1)}{2}$; ilk $n$ çift sayı $n(n+1)$; ilk $n$ tek sayı $n^{2}$. Emin olamazsan küçük bir $n$ ile dene: $1 + 3 = 4 = 2^{2}$."
        },
        {
          "id": "yariya-bolme",
          "ad": "Toplamda $2$'ye bölmeyi unutmak",
          "neden": "İlk ve son terimin toplamı ortalamaya çevrilmeden terim sayısıyla çarpılmış; ya da $n(n+1)$ yarıya indirilmemiş.",
          "hatirlatma": "Toplam $= \\frac{\\text{ilk} + \\text{son}}{2} \\cdot$ terim sayısı. Her eşleşen çiftin toplamı $\\text{ilk} + \\text{son}$'dur ama çift sayısı terim sayısının yarısıdır."
        }
      ],
      "sorular": [
        {
          "soru": "Ardışık üç tam sayının toplamı $141$ ise en büyüğü kaçtır?",
          "secenekler": [
            {
              "metin": "$47$",
              "yanilgi": "ortanca-uc"
            },
            {
              "metin": "$49$",
              "yanilgi": "ardisik-fark"
            },
            {
              "metin": "$48$"
            },
            {
              "metin": "$46$",
              "yanilgi": "ortanca-uc"
            }
          ],
          "dogru": 2,
          "cozum": [
            "Ortadaki sayı: $141 \\div 3 = 47$.",
            "Sayılar $46$, $47$, $48$'dir; en büyüğü $47 + 1$.",
            "Cevap: $48$."
          ]
        },
        {
          "soru": "Ardışık beş tek sayının toplamı $135$ ise en küçüğü kaçtır?",
          "secenekler": [
            {
              "metin": "$23$"
            },
            {
              "metin": "$27$",
              "yanilgi": "ortanca-uc"
            },
            {
              "metin": "$25$",
              "yanilgi": "ardisik-fark"
            },
            {
              "metin": "$31$",
              "yanilgi": "ortanca-uc"
            }
          ],
          "dogru": 0,
          "cozum": [
            "Ortadaki sayı: $135 \\div 5 = 27$.",
            "Ardışık tek sayılar ikişer değiştiğinden ortadan iki adım geri gideriz: $27 - 4 = 23$. Sayılar $23, 25, 27, 29, 31$.",
            "Cevap: $23$."
          ]
        },
        {
          "soru": "$12, 16, 20, \\dots, 96$ dizisinde kaç terim vardır?",
          "secenekler": [
            {
              "metin": "$21$",
              "yanilgi": "terim-sayisi-bir"
            },
            {
              "metin": "$24$",
              "yanilgi": "son-terim-sayi"
            },
            {
              "metin": "$85$",
              "yanilgi": "fark-bolme"
            },
            {
              "metin": "$22$"
            }
          ],
          "dogru": 3,
          "cozum": [
            "Ortak fark $4$'tür. Adım sayısı: $\\frac{96 - 12}{4} = 21$.",
            "İlk terimi de sayarız: $21 + 1 = 22$.",
            "Cevap: $22$."
          ]
        },
        {
          "soru": "$8 + 13 + 18 + \\dots + 98$ toplamı kaçtır?",
          "secenekler": [
            {
              "metin": "$954$",
              "yanilgi": "terim-sayisi-bir"
            },
            {
              "metin": "$1007$"
            },
            {
              "metin": "$2014$",
              "yanilgi": "yariya-bolme"
            },
            {
              "metin": "$4823$",
              "yanilgi": "fark-bolme"
            }
          ],
          "dogru": 1,
          "cozum": [
            "Terim sayısı: $\\frac{98 - 8}{5} + 1 = 18 + 1 = 19$.",
            "İlk ve son terimin ortalaması: $\\frac{8 + 98}{2} = 53$.",
            "Toplam: $53 \\cdot 19 = 1007$. Cevap: $1007$."
          ]
        },
        {
          "soru": "$1 + 2 + 3 + \\dots + 36$ toplamı kaçtır?",
          "secenekler": [
            {
              "metin": "$1332$",
              "yanilgi": "yariya-bolme"
            },
            {
              "metin": "$1296$",
              "yanilgi": "formul-karisik"
            },
            {
              "metin": "$630$",
              "yanilgi": "formul-karisik"
            },
            {
              "metin": "$666$"
            }
          ],
          "dogru": 3,
          "cozum": [
            "$1$'den $n$'ye kadar toplam $\\frac{n(n+1)}{2}$; burada $n = 36$.",
            "$\\frac{36 \\cdot 37}{2} = 18 \\cdot 37 = 666$.",
            "Cevap: $666$."
          ]
        },
        {
          "soru": "$2 + 4 + 6 + \\dots + 30$ toplamı kaçtır?",
          "secenekler": [
            {
              "metin": "$240$"
            },
            {
              "metin": "$225$",
              "yanilgi": "formul-karisik"
            },
            {
              "metin": "$930$",
              "yanilgi": "son-terim-sayi"
            },
            {
              "metin": "$120$",
              "yanilgi": "formul-karisik"
            }
          ],
          "dogru": 0,
          "cozum": [
            "Son terim $2n = 30$ olduğundan $n = 15$ terim vardır.",
            "İlk $n$ çift sayının toplamı $n(n+1) = 15 \\cdot 16 = 240$.",
            "Cevap: $240$."
          ]
        },
        {
          "soru": "$1 + 3 + 5 + \\dots + 49$ toplamı kaçtır?",
          "secenekler": [
            {
              "metin": "$650$",
              "yanilgi": "formul-karisik"
            },
            {
              "metin": "$2401$",
              "yanilgi": "son-terim-sayi"
            },
            {
              "metin": "$625$"
            },
            {
              "metin": "$325$",
              "yanilgi": "formul-karisik"
            }
          ],
          "dogru": 2,
          "cozum": [
            "Son terim $2n - 1 = 49$ olduğundan $n = 25$ terim vardır.",
            "İlk $n$ tek sayının toplamı $n^{2} = 25^{2} = 625$.",
            "Cevap: $625$."
          ]
        },
        {
          "soru": "Ardışık altı tam sayının toplamı $177$ ise en büyüğü kaçtır?",
          "secenekler": [
            {
              "metin": "$29{,}5$",
              "yanilgi": "ortanca-uc"
            },
            {
              "metin": "$27$",
              "yanilgi": "ortanca-uc"
            },
            {
              "metin": "$33$",
              "yanilgi": "kurulum-hatasi"
            },
            {
              "metin": "$32$"
            }
          ],
          "dogru": 3,
          "cozum": [
            "Sayılar $n, n+1, \\dots, n+5$; toplam $6n + 15 = 177$, buradan $n = 27$.",
            "Altı sayı $27$'den $27 + 5 = 32$'ye kadar gider ($29{,}5$ yalnızca ortalamadır).",
            "Cevap: $32$."
          ]
        },
        {
          "soru": "Üç kardeşin yaşları ardışık çift sayılardır. En büyük kardeşin yaşının $3$ katı, diğer iki kardeşin yaşları toplamından $26$ fazladır. En küçük kardeş kaç yaşındadır?",
          "secenekler": [
            {
              "metin": "$21$",
              "yanilgi": "ardisik-fark"
            },
            {
              "metin": "$16$"
            },
            {
              "metin": "$18$",
              "yanilgi": "ortanca-uc"
            },
            {
              "metin": "$20$",
              "yanilgi": "ortanca-uc"
            }
          ],
          "dogru": 1,
          "cozum": [
            "Yaşlar $n$, $n+2$, $n+4$ olsun. Koşul: $3(n + 4) = n + (n + 2) + 26$.",
            "$3n + 12 = 2n + 28$, buradan $n = 16$; yaşlar $16, 18, 20$. Kontrol: $3 \\cdot 20 = 60$ ve $16 + 18 + 26 = 60$.",
            "Cevap: $16$."
          ]
        },
        {
          "soru": "Ardışık yedi çift sayının toplamı $322$ ise en büyüğü kaçtır?",
          "secenekler": [
            {
              "metin": "$46$",
              "yanilgi": "ortanca-uc"
            },
            {
              "metin": "$52$"
            },
            {
              "metin": "$49$",
              "yanilgi": "ardisik-fark"
            },
            {
              "metin": "$54$",
              "yanilgi": "kurulum-hatasi"
            }
          ],
          "dogru": 1,
          "cozum": [
            "Ortadaki (dördüncü) sayı: $322 \\div 7 = 46$.",
            "Ortadan üç adım ileri, her adım $2$: $46 + 6 = 52$. Sayılar $40, 42, \\dots, 52$.",
            "Cevap: $52$."
          ]
        },
        {
          "soru": "$11 + 12 + 13 + \\dots + 40$ toplamı kaçtır?",
          "secenekler": [
            {
              "metin": "$765$"
            },
            {
              "metin": "$754$",
              "yanilgi": "terim-sayisi-bir"
            },
            {
              "metin": "$820$",
              "yanilgi": "son-terim-sayi"
            },
            {
              "metin": "$1530$",
              "yanilgi": "yariya-bolme"
            }
          ],
          "dogru": 0,
          "cozum": [
            "Terim sayısı: $40 - 11 + 1 = 30$.",
            "Toplam: $\\frac{11 + 40}{2} \\cdot 30 = 51 \\cdot 15 = 765$. (Ya da $1$'den $40$'a toplamdan $1$'den $10$'a toplamı çıkar: $820 - 55$.)",
            "Cevap: $765$."
          ]
        }
      ],
      "soruTipleri": []
    },
    {
      "id": "faktoriyel",
      "ad": "Faktöriyel",
      "onkosullar": [
        "sayi-kumeleri"
      ],
      "ozet": "$n! = 1 \\cdot 2 \\cdot 3 \\cdots n$; bir çarpımdır, $n \\cdot n$ ya da $1 + 2 + \\dots + n$ değildir.\n$0! = 1$ ve $1! = 1$; her faktöriyel bir öncekinden elde edilir: $n! = n \\cdot (n-1)!$.\nBölümlerde büyük faktöriyeli küçüğüne kadar açıp sadeleştiririz: $\\frac{(n+1)!}{(n-1)!} = (n+1) \\cdot n$.\nFaktöriyel toplamaya, çıkarmaya ve bölmeye dağılmaz: $(2+3)! \\neq 2! + 3!$.\n$n!$'in sonundaki sıfır sayısı için $n$ art arda $5$'e bölünür ve bölümler toplanır.",
      "anlatim": [
        {
          "baslik": "Faktöriyel nedir?",
          "metin": "$1$'den $n$'ye kadar olan pozitif tam sayıların çarpımına $n$ faktöriyel denir ve $n!$ diye yazılır: $n! = 1 \\cdot 2 \\cdot 3 \\cdots n$. Bu bir çarpımdır; ne bir toplamdır ne de $n \\cdot n$'dir.",
          "ornek": "$4! = 1 \\cdot 2 \\cdot 3 \\cdot 4 = 24$; oysa $4 \\cdot 4 = 16$ ve $1 + 2 + 3 + 4 = 10$."
        },
        {
          "baslik": "İlk değerler ve $0!$",
          "metin": "$1! = 1$, $2! = 2$, $3! = 6$, $4! = 24$, $5! = 120$, $6! = 720$. Ayrıca $0! = 1$ olarak tanımlanır; böylece bir sonraki adımdaki $n! = n \\cdot (n-1)!$ kuralı $n = 1$ için de çalışır: $1! = 1 \\cdot 0!$.",
          "ornek": "$0! + 1! = 1 + 1 = 2$."
        },
        {
          "baslik": "Bir öncekinden sonrakine",
          "metin": "Her faktöriyel, bir öncekinin bir sonraki sayıyla çarpımıdır: $n! = n \\cdot (n-1)!$. İstersek açmaya devam ederiz: $n! = n \\cdot (n-1) \\cdot (n-2)!$. Bu, büyük faktöriyelleri hesaplamadan sadeleştirmenin anahtarıdır.",
          "ornek": "$7! = 7 \\cdot 6! = 7 \\cdot 720 = 5040$."
        },
        {
          "baslik": "Bölümleri sadeleştirmek",
          "metin": "Paydaki büyük faktöriyeli, paydadaki faktöriyele ulaşana kadar açar ve sadeleştiririz. Pay $n!$, payda $k!$ ise geriye $n$'den $(k+1)$'e kadar inen $n - k$ tane çarpan kalır. Harfli ifadelerde de aynısı geçerlidir: $\\frac{(n+1)!}{(n-1)!} = (n+1) \\cdot n$.",
          "ornek": "$\\frac{11!}{8!} = \\frac{11 \\cdot 10 \\cdot 9 \\cdot 8!}{8!} = 990$."
        },
        {
          "baslik": "Faktöriyelli denklemler",
          "metin": "Önce sadeleştir, sonra elde ettiğin ardışık sayıların çarpımını tanı. Hangi harfin hangi çarpana karşılık geldiğine dikkat et.",
          "ornek": "$\\frac{(n+1)!}{(n-1)!} = 56$ ise $(n+1) \\cdot n = 56 = 8 \\cdot 7$; büyük çarpan $n + 1 = 8$ olduğundan $n = 7$."
        },
        {
          "baslik": "Faktöriyel dağılmaz",
          "metin": "Faktöriyel toplamaya, çıkarmaya ve bölmeye dağılmaz. Toplam ya da fark varsa ortak faktöriyeli paranteze almak işe yarar: $7! - 6! = 7 \\cdot 6! - 6! = 6! \\cdot (7 - 1)$.",
          "ornek": "$(2+3)! = 120$ ama $2! + 3! = 8$; $\\frac{6!}{3!} = 120$ ama $(6 - 3)! = 6$."
        },
        {
          "baslik": "Sondaki sıfırlar",
          "metin": "Bir sayının sonundaki her sıfır bir $10 = 2 \\cdot 5$ çarpanından gelir. $n!$ içinde $2$ çarpanı en az $5$ çarpanı kadar ($n \\geq 2$ için daha fazla) olduğu için sıfır sayısı, $n!$ içindeki $5$ çarpanlarının sayısıdır. Bunu bulmak için $n$'yi art arda $5$'e böler (kalanı atarak) ve bölümleri toplarız. İkinci bölme, $25$'in katlarındaki ikinci $5$'i; üçüncü bölme $125$'in katlarındaki üçüncü $5$'i sayar.",
          "ornek": "$80!$: $80 \\div 5 = 16$, $16 \\div 5 = 3$ (kalan atılır); toplam $16 + 3 = 19$ sıfır."
        }
      ],
      "calisilmisOrnekler": [
        {
          "soru": "$\\frac{9! + 8!}{7!}$ işleminin sonucu kaçtır?",
          "adimlar": [
            "Paydaki ortak çarpan $8!$'dir: $9! + 8! = 9 \\cdot 8! + 8! = 8! \\cdot 10$.",
            "$\\frac{8! \\cdot 10}{7!} = 8 \\cdot 10$.",
            "Sonuç $80$."
          ],
          "cevap": "$80$"
        },
        {
          "soru": "$(n+1)! = 12 \\cdot (n-1)!$ ise $n$ kaçtır?",
          "adimlar": [
            "Sol tarafı açalım: $(n+1)! = (n+1) \\cdot n \\cdot (n-1)!$.",
            "$(n-1)!$ sadeleşir: $(n+1) \\cdot n = 12 = 4 \\cdot 3$.",
            "Büyük çarpan $n + 1 = 4$, küçük çarpan $n = 3$."
          ],
          "cevap": "$n = 3$"
        },
        {
          "soru": "$47!$ sayısının sonunda kaç tane sıfır vardır?",
          "adimlar": [
            "$47 \\div 5 = 9$ (kalan $2$ atılır).",
            "$9 \\div 5 = 1$ (kalan atılır); $25$'in katı olan $25$ ikinci bir $5$ verir.",
            "$1 \\div 5 = 0$, durulur. Toplam: $9 + 1 = 10$."
          ],
          "cevap": "$10$"
        },
        {
          "soru": "$\\frac{6!}{4! \\cdot 2!}$ işleminin sonucu kaçtır?",
          "adimlar": [
            "$6! = 6 \\cdot 5 \\cdot 4!$ olduğundan $4!$ sadeleşir: $\\frac{6 \\cdot 5}{2!}$.",
            "$2! = 2$; $\\frac{30}{2} = 15$."
          ],
          "cevap": "$15$"
        }
      ],
      "ipuclari": [
        "Büyük faktöriyeli küçüğüne kadar aç ($n! = n(n-1)(n-2)!$), sonra sadeleştir; toplam veya fark varsa önce ortak faktöriyeli paranteze al. Sondaki sıfırlar soruluyorsa $n$'yi art arda $5$'e böl.",
        "$0! = 1$'dir ve faktöriyel toplamaya, çıkarmaya, bölmeye dağılmaz. Denklemlerde bulduğun ardışık çarpanlardan hangisinin $n$ olduğunu kontrol et; sıfır sayısında ilk bölümde durma, bütün bölümleri topla."
      ],
      "yanilgilar": [
        {
          "id": "sifir-faktoriyel",
          "ad": "$0! = 0$ sanmak",
          "neden": "Çarpılacak sayı yokmuş gibi düşünülüp $0!$ sıfır alınmış.",
          "hatirlatma": "$0! = 1$ olarak tanımlanır; böylece $1! = 1 \\cdot 0!$ eşitliği de doğru kalır."
        },
        {
          "id": "kare-sanmak",
          "ad": "$n!$'i $n \\cdot n$ sanmak",
          "neden": "Ünlem işareti sayının karesi gibi okunmuş: $3! = 9$, $5! = 25$ gibi.",
          "hatirlatma": "$n!$, $1$'den $n$'ye kadar bütün sayıların çarpımıdır: $3! = 1 \\cdot 2 \\cdot 3 = 6$."
        },
        {
          "id": "toplam-sanmak",
          "ad": "Faktöriyeli toplam sanmak",
          "neden": "$1$'den $n$'ye kadar sayılar çarpılacağı yerde toplanmış: $5! = 15$ gibi.",
          "hatirlatma": "Faktöriyel bir çarpımdır: $5! = 1 \\cdot 2 \\cdot 3 \\cdot 4 \\cdot 5 = 120$."
        },
        {
          "id": "dagitma",
          "ad": "Faktöriyeli işlemlere dağıtmak",
          "neden": "$(a + b)! = a! + b!$, $a! - b! = (a - b)!$ ya da $k \\cdot n! = (k \\cdot n)!$ gibi kurallar varmış gibi davranılmış.",
          "hatirlatma": "Faktöriyel toplama, çıkarma ve çarpmaya dağılmaz: $(2+3)! = 120$ iken $2! + 3! = 8$. Önce her faktöriyeli hesapla ya da ortak faktöriyeli paranteze al."
        },
        {
          "id": "bolum-faktoriyel",
          "ad": "Faktöriyellerin bölümünü sayıların farkının faktöriyeli sanmak",
          "neden": "$\\frac{9!}{7!}$ gibi bir bölüm $(9 - 7)!$ diye hesaplanmış.",
          "hatirlatma": "Büyük faktöriyeli aç: $\\frac{9!}{7!} = \\frac{9 \\cdot 8 \\cdot 7!}{7!} = 9 \\cdot 8$."
        },
        {
          "id": "carpan-sayisi",
          "ad": "Açarken eksik ya da fazla çarpan yazmak",
          "neden": "Sadeleştirmede kalan çarpanlar yanlış sayılmış ($\\frac{9!}{7!}$ için yalnız $9$ ya da $9 \\cdot 8 \\cdot 7$ alınmış) ya da faktöriyelin yerine yalnızca sayının kendisi yazılmış.",
          "hatirlatma": "$\\frac{n!}{k!}$'de $n$'den başlayıp $(k+1)$'e kadar inen $n - k$ çarpan kalır: $\\frac{9!}{7!} = 9 \\cdot 8$."
        },
        {
          "id": "n-kaydirma",
          "ad": "Ardışık çarpanları bulup $n$'yi kaydırmak",
          "neden": "$(n+1) \\cdot n = 42 = 7 \\cdot 6$ doğru bulunmuş ama $n$ yerine $n + 1$ ya da $n - 1$ yazılmış; ya da $n \\cdot (n-1)!$ bir sonraki faktöriyel sanılmış.",
          "hatirlatma": "Çarpanların hangi harfe karşılık geldiğini yaz: $(n+1) \\cdot n = 7 \\cdot 6$ ise büyük çarpan $n + 1 = 7$, yani $n = 6$. Ayrıca $n \\cdot (n-1)! = n!$'dir."
        },
        {
          "id": "bes-katlari",
          "ad": "Sıfır sayısında yalnızca ilk bölmeyi almak",
          "neden": "$n \\div 5$ ile durulmuş; $25$, $125$ gibi sayıların taşıdığı ek $5$ çarpanları sayılmamış.",
          "hatirlatma": "Bölüm $0$ olana kadar $5$'e bölmeye devam et ve bütün bölümleri topla: $131!$ için $26 + 5 + 1 = 32$."
        },
        {
          "id": "onlari-saymak",
          "ad": "Sondaki sıfırları $10$'un katlarından saymak",
          "neden": "Sıfırların yalnızca $10, 20, 30, \\dots$ gibi çarpanlardan geldiği düşünülmüş ya da bu sayılar $5$'in katlarına ek olarak bir kez daha sayılmış.",
          "hatirlatma": "Her $5$ çarpanı bir $2$ ile eşleşip $10$ oluşturur; $15$, $25$ gibi sayılar da sıfır üretir. Bu yüzden yalnızca $5$ çarpanlarını say."
        }
      ],
      "sorular": [
        {
          "soru": "$\\frac{9!}{7!}$ işleminin sonucu kaçtır?",
          "secenekler": [
            {
              "metin": "$2$",
              "yanilgi": "bolum-faktoriyel"
            },
            {
              "metin": "$72$"
            },
            {
              "metin": "$504$",
              "yanilgi": "carpan-sayisi"
            },
            {
              "metin": "$9$",
              "yanilgi": "carpan-sayisi"
            }
          ],
          "dogru": 1,
          "cozum": [
            "$9! = 9 \\cdot 8 \\cdot 7!$ olduğundan $7!$ sadeleşir.",
            "Geriye $9 \\cdot 8 = 72$ kalır.",
            "Cevap: $72$."
          ]
        },
        {
          "soru": "$0! + 1! + 2! + 3!$ toplamı kaçtır?",
          "secenekler": [
            {
              "metin": "$9$",
              "yanilgi": "sifir-faktoriyel"
            },
            {
              "metin": "$14$",
              "yanilgi": "kare-sanmak"
            },
            {
              "metin": "$720$",
              "yanilgi": "dagitma"
            },
            {
              "metin": "$10$"
            }
          ],
          "dogru": 3,
          "cozum": [
            "$0! = 1$, $1! = 1$, $2! = 2$, $3! = 6$.",
            "$1 + 1 + 2 + 6 = 10$.",
            "Cevap: $10$."
          ]
        },
        {
          "soru": "$\\frac{(n+1)!}{(n-1)!} = 42$ ise $n$ kaçtır?",
          "secenekler": [
            {
              "metin": "$6$"
            },
            {
              "metin": "$41$",
              "yanilgi": "carpan-sayisi"
            },
            {
              "metin": "$7$",
              "yanilgi": "n-kaydirma"
            },
            {
              "metin": "$5$",
              "yanilgi": "n-kaydirma"
            }
          ],
          "dogru": 0,
          "cozum": [
            "$(n+1)! = (n+1) \\cdot n \\cdot (n-1)!$; sadeleşince $(n+1) \\cdot n = 42$.",
            "$42 = 7 \\cdot 6$; büyük çarpan $n + 1 = 7$, küçük çarpan $n = 6$.",
            "Cevap: $6$."
          ]
        },
        {
          "soru": "$58!$ sayısının sonunda kaç tane sıfır vardır?",
          "secenekler": [
            {
              "metin": "$11$",
              "yanilgi": "bes-katlari"
            },
            {
              "metin": "$5$",
              "yanilgi": "onlari-saymak"
            },
            {
              "metin": "$16$",
              "yanilgi": "onlari-saymak"
            },
            {
              "metin": "$13$"
            }
          ],
          "dogru": 3,
          "cozum": [
            "$58 \\div 5 = 11$ (kalan atılır).",
            "$11 \\div 5 = 2$; bunlar $25$ ve $50$'nin taşıdığı ikinci $5$ çarpanlarıdır.",
            "Toplam $11 + 2 = 13$. Cevap: $13$."
          ]
        },
        {
          "soru": "$5! - 3!$ işleminin sonucu kaçtır?",
          "secenekler": [
            {
              "metin": "$16$",
              "yanilgi": "kare-sanmak"
            },
            {
              "metin": "$114$"
            },
            {
              "metin": "$2$",
              "yanilgi": "dagitma"
            },
            {
              "metin": "$9$",
              "yanilgi": "toplam-sanmak"
            }
          ],
          "dogru": 1,
          "cozum": [
            "$5! = 120$ ve $3! = 6$.",
            "$120 - 6 = 114$; faktöriyel çıkarmaya dağılmadığından $(5 - 3)!$ yazılamaz.",
            "Cevap: $114$."
          ]
        },
        {
          "soru": "$(n+2)! = 20 \\cdot n!$ ise $n$ kaçtır?",
          "secenekler": [
            {
              "metin": "$18$",
              "yanilgi": "carpan-sayisi"
            },
            {
              "metin": "$4$",
              "yanilgi": "n-kaydirma"
            },
            {
              "metin": "$3$"
            },
            {
              "metin": "$5$",
              "yanilgi": "n-kaydirma"
            }
          ],
          "dogru": 2,
          "cozum": [
            "$(n+2)! = (n+2) \\cdot (n+1) \\cdot n!$; sadeleşince $(n+2)(n+1) = 20$.",
            "$20 = 5 \\cdot 4$; büyük çarpan $n + 2 = 5$, buradan $n = 3$.",
            "Cevap: $3$."
          ]
        },
        {
          "soru": "$6 \\cdot 5!$ ifadesi aşağıdakilerden hangisine eşittir?",
          "secenekler": [
            {
              "metin": "$30!$",
              "yanilgi": "dagitma"
            },
            {
              "metin": "$11!$",
              "yanilgi": "dagitma"
            },
            {
              "metin": "$7!$",
              "yanilgi": "n-kaydirma"
            },
            {
              "metin": "$6!$"
            }
          ],
          "dogru": 3,
          "cozum": [
            "$n! = n \\cdot (n-1)!$ kuralında $n = 6$ alırsak $6! = 6 \\cdot 5!$.",
            "Kontrol: $6 \\cdot 120 = 720 = 6!$.",
            "Cevap: $6!$."
          ]
        },
        {
          "soru": "$\\frac{7! - 6!}{5!}$ işleminin sonucu kaçtır?",
          "secenekler": [
            {
              "metin": "$36$"
            },
            {
              "metin": "$\\dfrac{1}{120}$",
              "yanilgi": "dagitma"
            },
            {
              "metin": "$\\dfrac{13}{25}$",
              "yanilgi": "kare-sanmak"
            },
            {
              "metin": "$\\dfrac{7}{15}$",
              "yanilgi": "toplam-sanmak"
            }
          ],
          "dogru": 0,
          "cozum": [
            "Ortak çarpanı alalım: $7! - 6! = 7 \\cdot 6! - 6! = 6! \\cdot 6$.",
            "$\\frac{6! \\cdot 6}{5!} = 6 \\cdot 6 = 36$.",
            "Cevap: $36$."
          ]
        },
        {
          "soru": "Aşağıdaki eşitliklerden hangisi doğrudur?",
          "secenekler": [
            {
              "metin": "$0! = 0$",
              "yanilgi": "sifir-faktoriyel"
            },
            {
              "metin": "$(2+3)! = 2! + 3!$",
              "yanilgi": "dagitma"
            },
            {
              "metin": "$0! = 1!$"
            },
            {
              "metin": "$3! = 9$",
              "yanilgi": "kare-sanmak"
            }
          ],
          "dogru": 2,
          "cozum": [
            "$0! = 1$ ve $1! = 1$ olduğundan $0! = 1!$ doğrudur.",
            "$(2+3)! = 120$ iken $2! + 3! = 8$; $3! = 6$'dır.",
            "Cevap: $0! = 1!$."
          ]
        },
        {
          "soru": "$137!$ sayısının sonunda kaç tane sıfır vardır?",
          "secenekler": [
            {
              "metin": "$27$",
              "yanilgi": "bes-katlari"
            },
            {
              "metin": "$33$"
            },
            {
              "metin": "$13$",
              "yanilgi": "onlari-saymak"
            },
            {
              "metin": "$32$",
              "yanilgi": "bes-katlari"
            }
          ],
          "dogru": 1,
          "cozum": [
            "$137 \\div 5 = 27$, $27 \\div 5 = 5$, $5 \\div 5 = 1$ (kalanlar atılır).",
            "Üçüncü bölme $125$'in taşıdığı üçüncü $5$'i sayar.",
            "Toplam $27 + 5 + 1 = 33$. Cevap: $33$."
          ]
        },
        {
          "soru": "$n! = 720$ ise $(n-1)!$ kaçtır?",
          "secenekler": [
            {
              "metin": "$719$",
              "yanilgi": "dagitma"
            },
            {
              "metin": "$5$",
              "yanilgi": "carpan-sayisi"
            },
            {
              "metin": "$24$",
              "yanilgi": "n-kaydirma"
            },
            {
              "metin": "$120$"
            }
          ],
          "dogru": 3,
          "cozum": [
            "$6! = 720$ olduğundan $n = 6$.",
            "$(n-1)! = 5! = 120$; ya da $(n-1)! = \\frac{n!}{n} = \\frac{720}{6}$.",
            "Cevap: $120$."
          ]
        }
      ],
      "soruTipleri": []
    }
  ]
};
