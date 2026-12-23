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
      "id": "carpma-bolme-isaret-kurali",
      "ad": "Çarpma ve bölmede işaret kuralı",
      "onkosullar": [
        "tam-sayilar-toplama-cikarma"
      ],
      "ozet": "Çarpma ve bölmede önce işarete bakılır: aynı işaretliler $+$, zıt işaretliler $-$ verir; sonra mutlak değerler çarpılır ya da bölünür.\nÇok çarpanlı çarpımda eksi işaretli çarpan sayısı çiftse sonuç pozitif, tekse negatiftir.\n$\\frac{A}{1}=A$ ve $\\frac{A}{-1}=-A$.\nToplamadaki \"işareti ortak yaz\" kuralı burada geçerli değildir; işaret kuralı yalnızca çarpma ve bölme içindir.",
      "anlatim": [
        {
          "baslik": "İşaret kuralı",
          "metin": "Çarpmada ve bölmede iki sayının işaretlerine bakarız. İşaretler aynıysa sonuç pozitif, farklıysa sonuç negatiftir. Bu kuralı şöyle de okuyabilirsin: eksi ile eksi birbirini götürür.",
          "ornek": "$(-6)\\cdot(-3)=18$, $(-6)\\cdot 3=-18$, $18:(-3)=-6$."
        },
        {
          "baslik": "Önce işaret, sonra sayılar",
          "metin": "İşlemi iki adımda yap: (1) sonucun işaretini belirle, (2) sayıların mutlak değerlerini çarp ya da böl. İşareti ayrı düşünmek hata payını azaltır.",
          "ornek": "$-12\\cdot(-5)$: işaretler aynı, sonuç $+$; $12\\cdot 5=60$; yani $60$."
        },
        {
          "baslik": "Çok çarpanlı çarpım",
          "metin": "Çarpanlar ikiden fazlaysa eksi işaretli çarpanları say. Sayı çiftse çarpım pozitif, tekse negatif olur; çünkü eksiler ikişer ikişer birbirini götürür.",
          "ornek": "$(-2)\\cdot 3\\cdot(-4)\\cdot(-1)$: üç eksi var (tek), mutlak değerlerin çarpımı $24$; sonuç $-24$."
        },
        {
          "baslik": "$1$ ve $-1$ ile bölme",
          "metin": "Bir sayıyı $1$'e bölmek onu değiştirmez; $-1$'e bölmek ise yalnızca işaretini değiştirir: $\\frac{A}{1}=A$ ve $\\frac{A}{-1}=-A$.",
          "ornek": "$\\frac{-20}{-4}:(-1)$: önce $\\frac{-20}{-4}=5$, sonra $5:(-1)=-5$."
        }
      ],
      "calisilmisOrnekler": [
        {
          "soru": "$-7\\cdot(-8)$ işleminin sonucu kaçtır?",
          "adimlar": [
            "İki çarpan da eksi işaretli, yani işaretler aynı: sonuç pozitif.",
            "$7\\cdot 8=56$ olduğundan sonuç $56$ bulunur."
          ],
          "cevap": "$56$"
        },
        {
          "soru": "$9\\cdot(-6)$ işleminin sonucu kaçtır?",
          "adimlar": [
            "İşaretler zıt: sonuç negatif.",
            "$9\\cdot 6=54$ olduğundan sonuç $-54$ bulunur."
          ],
          "cevap": "$-54$"
        },
        {
          "soru": "$-84:(-12)$ işleminin sonucu kaçtır?",
          "adimlar": [
            "İki sayı da eksi işaretli: bölüm pozitif.",
            "$84:12=7$ olduğundan sonuç $7$ bulunur."
          ],
          "cevap": "$7$"
        },
        {
          "soru": "$(-2)\\cdot 3\\cdot(-4)\\cdot(-1)$ işleminin sonucu kaçtır?",
          "adimlar": [
            "Eksi işaretli çarpanlar: $-2$, $-4$, $-1$; yani üç tane (tek sayı), çarpım negatif.",
            "$2\\cdot 3\\cdot 4\\cdot 1=24$ olduğundan sonuç $-24$ bulunur."
          ],
          "cevap": "$-24$"
        }
      ],
      "ipuclari": [
        "Önce sonucun işaretini belirle: aynı işaret $+$, zıt işaret $-$. Çok çarpanda eksileri say; çiftse $+$, tekse $-$.",
        "Çarpma ve bölmede mutlak değerleri çarpıp böl; toplama kuralındaki \"mutlak değerce büyük olandan küçüğü çıkar\" burada işe yaramaz."
      ],
      "yanilgilar": [
        {
          "id": "ayni-isaret-eksi",
          "ad": "Aynı işaretlilerin çarpımını/bölümünü negatif yazmak",
          "neden": "İki eksi (ya da iki artı) işaretli sayının çarpımı ya da bölümü için sonuca eksi işareti verilmiş.",
          "hatirlatma": "Aynı işaretliler hep pozitif verir: $(-)\\cdot(-)=+$, $(+)\\cdot(+)=+$, $(-):(-)=+$."
        },
        {
          "id": "zit-isaret-arti",
          "ad": "Zıt işaretlilerin çarpımını/bölümünü pozitif yazmak",
          "neden": "Biri artı biri eksi olan iki sayının çarpımı ya da bölümü için sonuca artı işareti verilmiş.",
          "hatirlatma": "Zıt işaretliler hep negatif verir: $(+)\\cdot(-)=-$ ve $(-):(+)=-$."
        },
        {
          "id": "islem-karistirma",
          "ad": "Çarpma ya da bölme yerine toplama/çıkarma yapmak",
          "neden": "Çarpma ve bölme gereken yerde sayılar toplanmış, çıkarılmış ya da yanlış işlem uygulanmış.",
          "hatirlatma": "İşlem işaretine dikkat et: $\\cdot$ çarpma, $:$ bölmedir. Toplama-çıkarmadaki kurallar burada kullanılmaz."
        },
        {
          "id": "eksi-sayisi-sayilmadi",
          "ad": "Çok çarpanlı çarpımda eksilerin sayısına bakmamak",
          "neden": "Eksi işaretli çarpanların tek mi çift mi olduğuna bakılmadan sonucun işareti tahmin edilmiş.",
          "hatirlatma": "Eksi işaretli çarpanları say: çiftse sonuç $+$, tekse $-$."
        }
      ],
      "sorular": [
        {
          "soru": "$-9\\cdot(-7)$ işleminin sonucu kaçtır?",
          "secenekler": [
            {
              "metin": "$-63$",
              "yanilgi": "ayni-isaret-eksi"
            },
            {
              "metin": "$-16$",
              "yanilgi": "islem-karistirma"
            },
            {
              "metin": "$63$"
            },
            {
              "metin": "$-2$",
              "yanilgi": "islem-karistirma"
            }
          ],
          "dogru": 2,
          "cozum": [
            "Önce işarete bakalım: $-9$ ve $-7$ aynı işaretli, çarpım pozitiftir.",
            "Sonra mutlak değerleri çarparız: $9\\cdot7=63$. Sonuç $63$ bulunur."
          ]
        },
        {
          "soru": "$-72:(-8)$ işleminin sonucu kaçtır?",
          "secenekler": [
            {
              "metin": "$9$"
            },
            {
              "metin": "$-9$",
              "yanilgi": "ayni-isaret-eksi"
            },
            {
              "metin": "$-64$",
              "yanilgi": "islem-karistirma"
            },
            {
              "metin": "$-80$",
              "yanilgi": "islem-karistirma"
            }
          ],
          "dogru": 0,
          "cozum": [
            "İşaretlere bakalım: $-72$ ve $-8$ aynı işaretli, bölüm pozitiftir.",
            "Mutlak değerleri bölelim: $72:8=9$. Sonuç $9$ olur."
          ]
        },
        {
          "soru": "$8\\cdot(-6)$ işleminin sonucu kaçtır?",
          "secenekler": [
            {
              "metin": "$48$",
              "yanilgi": "zit-isaret-arti"
            },
            {
              "metin": "$2$",
              "yanilgi": "islem-karistirma"
            },
            {
              "metin": "$14$",
              "yanilgi": "islem-karistirma"
            },
            {
              "metin": "$-48$"
            }
          ],
          "dogru": 3,
          "cozum": [
            "Önce işarete bakalım: $8$ ve $-6$ zıt işaretli, çarpım negatiftir.",
            "Sonra mutlak değerleri çarparız: $8\\cdot6=48$. Sonuç $-48$ bulunur."
          ]
        },
        {
          "soru": "$-2\\cdot(-3)\\cdot(-4)\\cdot5$ işleminin sonucu kaçtır?",
          "secenekler": [
            {
              "metin": "$120$",
              "yanilgi": "eksi-sayisi-sayilmadi"
            },
            {
              "metin": "$-120$"
            },
            {
              "metin": "$-4$",
              "yanilgi": "islem-karistirma"
            },
            {
              "metin": "$14$",
              "yanilgi": "islem-karistirma"
            }
          ],
          "dogru": 1,
          "cozum": [
            "Eksi işaretli çarpanları sayalım: 3 tane. Eksi sayısı tek olduğundan çarpım negatiftir.",
            "Mutlak değerleri çarparsak $2\\cdot3\\cdot4\\cdot5=120$ olur. Sonuç $-120$ bulunur."
          ]
        },
        {
          "soru": "$63:(-9)$ işleminin sonucu kaçtır?",
          "secenekler": [
            {
              "metin": "$7$",
              "yanilgi": "zit-isaret-arti"
            },
            {
              "metin": "$-7$"
            },
            {
              "metin": "$72$",
              "yanilgi": "islem-karistirma"
            },
            {
              "metin": "$54$",
              "yanilgi": "islem-karistirma"
            }
          ],
          "dogru": 1,
          "cozum": [
            "İşaretlere bakalım: $63$ ve $-9$ zıt işaretli, bölüm negatiftir.",
            "Mutlak değerleri bölelim: $63:9=7$. Sonuç $-7$ olur."
          ]
        },
        {
          "soru": "$-15\\cdot4$ işleminin sonucu kaçtır?",
          "secenekler": [
            {
              "metin": "$60$",
              "yanilgi": "zit-isaret-arti"
            },
            {
              "metin": "$-11$",
              "yanilgi": "islem-karistirma"
            },
            {
              "metin": "$-19$",
              "yanilgi": "islem-karistirma"
            },
            {
              "metin": "$-60$"
            }
          ],
          "dogru": 3,
          "cozum": [
            "Önce işarete bakalım: $-15$ ve $4$ zıt işaretli, çarpım negatiftir.",
            "Sonra mutlak değerleri çarparız: $15\\cdot4=60$. Sonuç $-60$ bulunur."
          ]
        },
        {
          "soru": "$-1\\cdot(-2)\\cdot(-5)\\cdot(-3)$ işleminin sonucu kaçtır?",
          "secenekler": [
            {
              "metin": "$30$"
            },
            {
              "metin": "$-30$",
              "yanilgi": "eksi-sayisi-sayilmadi"
            },
            {
              "metin": "$-11$",
              "yanilgi": "islem-karistirma"
            },
            {
              "metin": "$11$",
              "yanilgi": "islem-karistirma"
            }
          ],
          "dogru": 0,
          "cozum": [
            "Eksi işaretli çarpanları sayalım: 4 tane. Eksi sayısı çift olduğundan çarpım pozitiftir.",
            "Mutlak değerleri çarparsak $1\\cdot2\\cdot5\\cdot3=30$ olur. Sonuç $30$ bulunur."
          ]
        },
        {
          "soru": "$-54:6$ işleminin sonucu kaçtır?",
          "secenekler": [
            {
              "metin": "$9$",
              "yanilgi": "zit-isaret-arti"
            },
            {
              "metin": "$-60$",
              "yanilgi": "islem-karistirma"
            },
            {
              "metin": "$-9$"
            },
            {
              "metin": "$-48$",
              "yanilgi": "islem-karistirma"
            }
          ],
          "dogru": 2,
          "cozum": [
            "İşaretlere bakalım: $-54$ ve $6$ zıt işaretli, bölüm negatiftir.",
            "Mutlak değerleri bölelim: $54:6=9$. Sonuç $-9$ olur."
          ]
        },
        {
          "soru": "$\\dfrac{-96}{-12}$ işleminin sonucu kaçtır?",
          "secenekler": [
            {
              "metin": "$-8$",
              "yanilgi": "ayni-isaret-eksi"
            },
            {
              "metin": "$-84$",
              "yanilgi": "islem-karistirma"
            },
            {
              "metin": "$108$",
              "yanilgi": "islem-karistirma"
            },
            {
              "metin": "$8$"
            }
          ],
          "dogru": 3,
          "cozum": [
            "Kesir çizgisi bölme demektir: $-96:(-12)$. İki sayı da eksi işaretli olduğundan bölüm pozitiftir.",
            "$96:12=8$ olduğundan sonuç $8$ bulunur."
          ]
        },
        {
          "soru": "$\\dfrac{-35}{-1}$ işleminin sonucu kaçtır?",
          "secenekler": [
            {
              "metin": "$35$"
            },
            {
              "metin": "$-35$",
              "yanilgi": "ayni-isaret-eksi"
            },
            {
              "metin": "$-36$",
              "yanilgi": "islem-karistirma"
            },
            {
              "metin": "$34$",
              "yanilgi": "islem-karistirma"
            }
          ],
          "dogru": 0,
          "cozum": [
            "Bir sayıyı $-1$'e bölmek, işaretini değiştirmektir: $\\dfrac{A}{-1}=-A$.",
            "$A=-35$ olduğundan $-(-35)=35$ bulunur."
          ]
        },
        {
          "soru": "$-6\\cdot(-4):3$ işleminin sonucu kaçtır?",
          "secenekler": [
            {
              "metin": "$-8$",
              "yanilgi": "ayni-isaret-eksi"
            },
            {
              "metin": "$8$"
            },
            {
              "metin": "$-2$",
              "yanilgi": "islem-karistirma"
            },
            {
              "metin": "$2$",
              "yanilgi": "islem-karistirma"
            }
          ],
          "dogru": 1,
          "cozum": [
            "Çarpma ve bölme soldan sağa yapılır: önce $-6\\cdot(-4)=24$ (aynı işaretli, pozitif).",
            "Sonra $24:3=8$ bulunur."
          ]
        }
      ],
      "soruTipleri": []
    },
    {
      "id": "us-alma",
      "ad": "Üs alma ve taban işareti",
      "onkosullar": [
        "carpma-bolme-isaret-kurali"
      ],
      "ozet": "$a^n$, $a$'nın kendisiyle $n$ kez çarpılmasıdır; taban ile üs çarpılmaz: $2^4=2\\cdot2\\cdot2\\cdot2=16$, $2\\cdot4$ değil.\nParantezli negatif tabanda üs çiftse sonuç pozitif, tekse negatiftir: $(-2)^4=16$, $(-2)^3=-8$.\nParantezsiz $-2^4$ ifadesinde taban $2$'dir: $-2^4=-(2^4)=-16$.",
      "anlatim": [
        {
          "baslik": "Üslü ifade nedir?",
          "metin": "Aynı sayının tekrar tekrar çarpılmasını kısa yazmak için üs kullanırız. $a^n$ ifadesinde $a$ taban, $n$ üstür; taban, üs adedi kadar yan yana yazılıp çarpılır. Bu bir çarpma işlemi değildir: $2^4$ için $2\\cdot4$ değil, $2\\cdot2\\cdot2\\cdot2$ yapılır.",
          "ornek": "$2^4=2\\cdot2\\cdot2\\cdot2=16$; $a^3=a\\cdot a\\cdot a$."
        },
        {
          "baslik": "Negatif taban: parantez önemli",
          "metin": "Parantezli negatif tabanda ($(-3)^n$) taban $-3$'tür. Üs çiftse eksiler ikişer ikişer götürülür ve sonuç pozitif, üs tekse sonuç negatif olur.",
          "ornek": "$(-3)^4=81$ ve $(-3)^3=-27$."
        },
        {
          "baslik": "Parantezsiz eksi",
          "metin": "$-3^4$ yazıldığında taban yalnızca $3$'tür; eksi işareti üssün dışında kalır. Önce üs alınır, sonra eksi yazılır: $-3^4=-(3\\cdot3\\cdot3\\cdot3)=-81$. $(-3)^4$ ile $-3^4$ aynı değildir.",
          "ornek": "$(-2)^4=16$, ama $-2^4=-16$."
        }
      ],
      "calisilmisOrnekler": [
        {
          "soru": "$5^3$ işleminin sonucu kaçtır?",
          "adimlar": [
            "Taban $5$, üs $3$: $5$ üç kez çarpılır.",
            "$5\\cdot5\\cdot5=125$."
          ],
          "cevap": "$125$"
        },
        {
          "soru": "$(-4)^3$ işleminin sonucu kaçtır?",
          "adimlar": [
            "Taban $-4$ (parantez içinde), üs $3$ tek: sonuç negatif.",
            "$4^3=64$ olduğundan sonuç $-64$ bulunur."
          ],
          "cevap": "$-64$"
        },
        {
          "soru": "$-4^2$ işleminin sonucu kaçtır?",
          "adimlar": [
            "Taban yalnızca $4$; önce üs alınır: $4^2=16$.",
            "Başındaki eksi yazılır: $-16$."
          ],
          "cevap": "$-16$"
        },
        {
          "soru": "$(-2)^2+(-1)^3$ işleminin sonucu kaçtır?",
          "adimlar": [
            "$(-2)^2=4$ (üs çift) ve $(-1)^3=-1$ (üs tek).",
            "Toplam $4+(-1)=3$."
          ],
          "cevap": "$3$"
        }
      ],
      "ipuclari": [
        "Önce tabanın ne olduğuna bak: parantezin içinde mi, dışında mı? Taban negatifse ve parantez içindeyse üs çiftse $+$, tekse $-$ yaz.",
        "Üs, çarpma değildir: $a^n$ için tabanı $n$ kez yaz ve çarp; $a\\cdot n$ yapma."
      ],
      "yanilgilar": [
        {
          "id": "taban-ile-us-carpma",
          "ad": "Taban ile üssü çarpmak ya da toplamak",
          "neden": "$a^n$ için tabanın kendisiyle $n$ kez çarpılması yerine $a\\cdot n$ (ya da $a+n$) hesaplanmış.",
          "hatirlatma": "$a^n=a\\cdot a\\cdots a$ ($n$ tane $a$). Örneğin $2^4=16$, $2\\cdot4=8$ değil."
        },
        {
          "id": "us-isaret-hatasi",
          "ad": "Negatif tabanda üssün tek/çift olmasını gözetmemek",
          "neden": "Parantezli negatif tabanda sonucun işareti üsse göre değil de yanlış seçilmiş.",
          "hatirlatma": "$(-a)^n$ için üs çiftse sonuç pozitif, tekse negatiftir."
        },
        {
          "id": "parantez-hatasi",
          "ad": "Parantezli ve parantezsiz eksiyi karıştırmak",
          "neden": "$-a^n$ ifadesinde eksi işareti tabana dahil edilmiş ya da $(-a)^n$ ifadesinde parantez yok sayılmış.",
          "hatirlatma": "$-3^2=-9$ (taban $3$), $(-3)^2=9$ (taban $-3$). Parantez tabanı belirler."
        },
        {
          "id": "taban-us-yer-degisimi",
          "ad": "Taban ile üssü yer değiştirmek",
          "neden": "$a^n$ yerine $n^a$ hesaplanmış.",
          "hatirlatma": "Alttaki (büyük yazılan) sayı tabandır, üstteki küçük sayı üstür: $2^5=32$, $5^2=25$."
        }
      ],
      "sorular": [
        {
          "soru": "$3^{4}$ işleminin sonucu kaçtır?",
          "secenekler": [
            {
              "metin": "$12$",
              "yanilgi": "taban-ile-us-carpma"
            },
            {
              "metin": "$64$",
              "yanilgi": "taban-us-yer-degisimi"
            },
            {
              "metin": "$7$",
              "yanilgi": "taban-ile-us-carpma"
            },
            {
              "metin": "$81$"
            }
          ],
          "dogru": 3,
          "cozum": [
            "$3^{4}$, $3$ sayısının kendisiyle $4$ kez çarpılması demektir.",
            "$3^{4}=81$ bulunur."
          ]
        },
        {
          "soru": "$(-2)^{5}$ işleminin sonucu kaçtır?",
          "secenekler": [
            {
              "metin": "$-32$"
            },
            {
              "metin": "$32$",
              "yanilgi": "us-isaret-hatasi"
            },
            {
              "metin": "$-10$",
              "yanilgi": "taban-ile-us-carpma"
            },
            {
              "metin": "$10$",
              "yanilgi": "taban-ile-us-carpma"
            }
          ],
          "dogru": 0,
          "cozum": [
            "$(-2)^{5}$, $(-2)$ sayısının kendisiyle $5$ kez çarpılması demektir.",
            "Taban negatif: üs tek olduğundan sonuç negatif olur. $2^{5}=32$, yani sonuç $-32$."
          ]
        },
        {
          "soru": "$-3^{4}$ işleminin sonucu kaçtır?",
          "secenekler": [
            {
              "metin": "$81$",
              "yanilgi": "parantez-hatasi"
            },
            {
              "metin": "$-12$",
              "yanilgi": "taban-ile-us-carpma"
            },
            {
              "metin": "$-81$"
            },
            {
              "metin": "$-64$",
              "yanilgi": "taban-us-yer-degisimi"
            }
          ],
          "dogru": 2,
          "cozum": [
            "Üssün tabanı yalnızca $3$'dır; eksi işareti parantez içinde değil. Önce üs alınır: $3^{4}=81$.",
            "Sonra başındaki eksi işareti yazılır: $-81$."
          ]
        },
        {
          "soru": "$(-3)^{4}$ işleminin sonucu kaçtır?",
          "secenekler": [
            {
              "metin": "$-81$",
              "yanilgi": "us-isaret-hatasi"
            },
            {
              "metin": "$-12$",
              "yanilgi": "taban-ile-us-carpma"
            },
            {
              "metin": "$12$",
              "yanilgi": "taban-ile-us-carpma"
            },
            {
              "metin": "$81$"
            }
          ],
          "dogru": 3,
          "cozum": [
            "$(-3)^{4}$, $(-3)$ sayısının kendisiyle $4$ kez çarpılması demektir.",
            "Taban negatif: üs çift olduğundan sonuç pozitif olur. $3^{4}=81$, yani sonuç $81$."
          ]
        },
        {
          "soru": "$-2^{5}$ işleminin sonucu kaçtır?",
          "secenekler": [
            {
              "metin": "$-32$"
            },
            {
              "metin": "$32$",
              "yanilgi": "parantez-hatasi"
            },
            {
              "metin": "$-10$",
              "yanilgi": "taban-ile-us-carpma"
            },
            {
              "metin": "$-25$",
              "yanilgi": "taban-us-yer-degisimi"
            }
          ],
          "dogru": 0,
          "cozum": [
            "Üssün tabanı yalnızca $2$'dır; eksi işareti parantez içinde değil. Önce üs alınır: $2^{5}=32$.",
            "Sonra başındaki eksi işareti yazılır: $-32$."
          ]
        },
        {
          "soru": "$(-1)^{9}$ işleminin sonucu kaçtır?",
          "secenekler": [
            {
              "metin": "$1$",
              "yanilgi": "us-isaret-hatasi"
            },
            {
              "metin": "$-1$"
            },
            {
              "metin": "$-9$",
              "yanilgi": "taban-ile-us-carpma"
            },
            {
              "metin": "$9$",
              "yanilgi": "taban-ile-us-carpma"
            }
          ],
          "dogru": 1,
          "cozum": [
            "$(-1)^{9}$, $(-1)$ sayısının kendisiyle $9$ kez çarpılması demektir.",
            "Taban negatif: üs tek olduğundan sonuç negatif olur. $1^{9}=1$, yani sonuç $-1$."
          ]
        },
        {
          "soru": "$3^2+(-2)^3$ işleminin sonucu kaçtır?",
          "secenekler": [
            {
              "metin": "$17$",
              "yanilgi": "us-isaret-hatasi"
            },
            {
              "metin": "$0$",
              "yanilgi": "taban-ile-us-carpma"
            },
            {
              "metin": "$1$"
            },
            {
              "metin": "$-2$",
              "yanilgi": "taban-ile-us-carpma"
            }
          ],
          "dogru": 2,
          "cozum": [
            "Üsleri ayrı ayrı alalım: $3^2=9$ ve $(-2)^3=-8$ (taban negatif, üs tek).",
            "Toplayalım: $9+(-8)=1$."
          ]
        },
        {
          "soru": "$(-1)^7+(-1)^8$ işleminin sonucu kaçtır?",
          "secenekler": [
            {
              "metin": "$2$",
              "yanilgi": "us-isaret-hatasi"
            },
            {
              "metin": "$-2$",
              "yanilgi": "us-isaret-hatasi"
            },
            {
              "metin": "$0$"
            },
            {
              "metin": "$-15$",
              "yanilgi": "taban-ile-us-carpma"
            }
          ],
          "dogru": 2,
          "cozum": [
            "$-1$'in tek üssü $-1$, çift üssü $1$ verir: $(-1)^7=-1$ ve $(-1)^8=1$.",
            "Toplam $-1+1=0$ bulunur."
          ]
        },
        {
          "soru": "$\\dfrac{(-2)^4}{4^2}$ işleminin sonucu kaçtır?",
          "secenekler": [
            {
              "metin": "$-1$",
              "yanilgi": "us-isaret-hatasi"
            },
            {
              "metin": "$1$"
            },
            {
              "metin": "$2$",
              "yanilgi": "taban-ile-us-carpma"
            },
            {
              "metin": "$-\\dfrac{1}{2}$",
              "yanilgi": "taban-ile-us-carpma"
            }
          ],
          "dogru": 1,
          "cozum": [
            "Pay: $(-2)^4=16$ (taban negatif, üs çift, sonuç pozitif). Payda: $4^2=16$.",
            "$\\frac{16}{16}=1$ bulunur."
          ]
        },
        {
          "soru": "$(-2)^3\\cdot 3^2$ işleminin sonucu kaçtır?",
          "secenekler": [
            {
              "metin": "$-72$"
            },
            {
              "metin": "$72$",
              "yanilgi": "us-isaret-hatasi"
            },
            {
              "metin": "$-36$",
              "yanilgi": "taban-ile-us-carpma"
            },
            {
              "metin": "$-48$",
              "yanilgi": "taban-ile-us-carpma"
            }
          ],
          "dogru": 0,
          "cozum": [
            "$(-2)^3=-8$ ve $3^2=9$.",
            "Çarpım $-8\\cdot 9=-72$ olur."
          ]
        },
        {
          "soru": "$-(-3)^2$ işleminin sonucu kaçtır?",
          "secenekler": [
            {
              "metin": "$9$",
              "yanilgi": "parantez-hatasi"
            },
            {
              "metin": "$-6$",
              "yanilgi": "taban-ile-us-carpma"
            },
            {
              "metin": "$6$",
              "yanilgi": "taban-ile-us-carpma"
            },
            {
              "metin": "$-9$"
            }
          ],
          "dogru": 3,
          "cozum": [
            "Önce parantezli üs alınır: $(-3)^2=9$ (taban negatif, üs çift).",
            "Başındaki eksi işareti yazılır: $-9$."
          ]
        }
      ],
      "soruTipleri": []
    },
    {
      "id": "islem-sirasi",
      "ad": "İşlem sırası",
      "onkosullar": [
        "us-alma",
        "carpma-bolme-isaret-kurali"
      ],
      "ozet": "Çok işlemli ifadelerde sıra: (1) parantez içi ve üs, (2) çarpma ve bölme (soldan sağa), (3) toplama ve çıkarma (soldan sağa).\nÇarpma-bölme ile toplama-çıkarma karışık geldiğinde çarpma-bölme önce yapılır: $5+3\\cdot4=17$, $32$ değil.\nAynı öncelikli işlemler soldan sağa yapılır: $48:6\\cdot2=16$, $4$ değil.",
      "anlatim": [
        {
          "baslik": "Neden bir sıra var?",
          "metin": "Bir ifadede birden çok işlem varsa herkesin aynı sonucu bulması için ortak bir sıra kullanırız. Önce parantez içi ve üs, sonra çarpma ile bölme, en son toplama ile çıkarma yapılır.",
          "ornek": "$5+3\\cdot4$: önce $3\\cdot4=12$, sonra $5+12=17$."
        },
        {
          "baslik": "Parantez ve üs önce",
          "metin": "Parantez varsa içindeki işlemler önce yapılır. Üslü bir sayı varsa o da çarpma ve bölmeden önce alınır. Parantezin içinde de aynı sıra geçerlidir.",
          "ornek": "$2\\cdot(7-3)=2\\cdot4=8$; $4\\cdot(-3)^2=4\\cdot9=36$."
        },
        {
          "baslik": "Aynı öncelik: soldan sağa",
          "metin": "Çarpma ile bölme aynı öncelikte, toplama ile çıkarma da aynı öncelikte olduğundan bunlar yan yana geldiğinde soldan sağa gideriz.",
          "ornek": "$24:4\\cdot3$: önce $24:4=6$, sonra $6\\cdot3=18$. $20-8+5$: önce $20-8=12$, sonra $12+5=17$."
        }
      ],
      "calisilmisOrnekler": [
        {
          "soru": "$3\\cdot(6+4)$ işleminin sonucu kaçtır?",
          "adimlar": [
            "Önce parantez içi: $6+4=10$.",
            "Sonra çarpma: $3\\cdot10=30$."
          ],
          "cevap": "$30$"
        },
        {
          "soru": "$24:4+6$ işleminin sonucu kaçtır?",
          "adimlar": [
            "Önce bölme: $24:4=6$.",
            "Sonra toplama: $6+6=12$."
          ],
          "cevap": "$12$"
        },
        {
          "soru": "$10+6\\cdot2$ işleminin sonucu kaçtır?",
          "adimlar": [
            "Önce çarpma: $6\\cdot2=12$.",
            "Sonra toplama: $10+12=22$."
          ],
          "cevap": "$22$"
        },
        {
          "soru": "$(12-4\\cdot2)\\cdot5+15$ işleminin sonucu kaçtır?",
          "adimlar": [
            "Parantez içinde önce çarpma: $4\\cdot2=8$, sonra $12-8=4$.",
            "Dışarıda: $4\\cdot5=20$ ve $20+15=35$."
          ],
          "cevap": "$35$"
        }
      ],
      "ipuclari": [
        "Sırayı hatırla: parantez ve üs, sonra çarpma-bölme, sonra toplama-çıkarma. Aynı basamaktakiler soldan sağa.",
        "Hesaplamadan önce işlem işaretlerinin altını çiz; hangisinin önce yapılacağını belirle ve ara sonucu yaz."
      ],
      "yanilgilar": [
        {
          "id": "toplama-cikarma-once",
          "ad": "Toplama/çıkarmayı çarpma/bölmeden önce yapmak",
          "neden": "İfade soldan sağa körlemesine ya da önce toplanarak çözülmüş; çarpma-bölmenin önceliği gözetilmemiş.",
          "hatirlatma": "Çarpma ve bölme, toplama ve çıkarmadan önce yapılır: $5+3\\cdot4=5+12=17$."
        },
        {
          "id": "carp-bol-sirasi",
          "ad": "Çarpma ve bölmeyi soldan sağa yapmamak",
          "neden": "Yan yana gelen bölme ve çarpmada, soldan sağa yerine sağdaki işlem önce yapılmış.",
          "hatirlatma": "Çarpma ve bölme aynı öncelikte: soldan sağa. $48:6\\cdot2=8\\cdot2=16$, $48:12=4$ değil."
        },
        {
          "id": "us-sonra",
          "ad": "Üsten önce çarpmayı yapmak",
          "neden": "Üslü ifadenin tabanı yanlış genişletilmiş; çarpma üsten önce yapılmış.",
          "hatirlatma": "Üs, çarpmadan önce alınır: $5\\cdot(-2)^2=5\\cdot4=20$, $(5\\cdot(-2))^2$ değil."
        },
        {
          "id": "topla-cikar-sirasi",
          "ad": "Toplama ve çıkarmayı soldan sağa yapmamak",
          "neden": "Yan yana gelen toplama ve çıkarmada sağdaki işlem önce yapılmış; çıkarma sonrasındaki toplam parantez içindeymiş gibi işlenmiş.",
          "hatirlatma": "Toplama ve çıkarma aynı öncelikte: soldan sağa. $20-8+5=12+5=17$, $20-13=7$ değil."
        },
        {
          "id": "parantez-sonra",
          "ad": "Parantezi atlamak",
          "neden": "Parantezin içindeki işlem önce yapılmamış; parantez yokmuş gibi soldan sağa gidilmiş.",
          "hatirlatma": "Parantez içi her zaman ilk adımdır: $2\\cdot(7-3)=2\\cdot4=8$."
        },
        {
          "id": "us-hatasi",
          "ad": "Üs alırken hata yapmak",
          "neden": "Üslü ifade yanlış hesaplanmış (tabanla üs çarpılmış ya da negatif tabanın işareti yanlış yazılmış).",
          "hatirlatma": "$a^n$ tabanın $n$ kez çarpımıdır; $(-3)^2=9$, $-3\\cdot2=-6$ değil."
        }
      ],
      "sorular": [
        {
          "soru": "$9-6:3\\cdot2+4$ işleminin sonucu kaçtır?",
          "secenekler": [
            {
              "metin": "$9$"
            },
            {
              "metin": "$12$",
              "yanilgi": "carp-bol-sirasi"
            },
            {
              "metin": "$1$",
              "yanilgi": "topla-cikar-sirasi"
            },
            {
              "metin": "$-3$",
              "yanilgi": "toplama-cikarma-once"
            }
          ],
          "dogru": 0,
          "cozum": [
            "Çarpma ve bölme soldan sağa yapılır: $6:3=2$, sonra $2\\cdot2=4$. İfade $9-4+4$ olur.",
            "Toplama ve çıkarma soldan sağa: $9-4=5$, $5+4=9$."
          ]
        },
        {
          "soru": "$5+3\\cdot4-2$ işleminin sonucu kaçtır?",
          "secenekler": [
            {
              "metin": "$11$",
              "yanilgi": "toplama-cikarma-once"
            },
            {
              "metin": "$15$"
            },
            {
              "metin": "$16$",
              "yanilgi": "toplama-cikarma-once"
            },
            {
              "metin": "$30$",
              "yanilgi": "toplama-cikarma-once"
            }
          ],
          "dogru": 1,
          "cozum": [
            "Önce çarpma: $3\\cdot4=12$. İfade $5+12-2$ olur.",
            "Soldan sağa: $5+12=17$, $17-2=15$."
          ]
        },
        {
          "soru": "$18-2\\cdot(7-3)$ işleminin sonucu kaçtır?",
          "secenekler": [
            {
              "metin": "$1$",
              "yanilgi": "parantez-sonra"
            },
            {
              "metin": "$64$",
              "yanilgi": "toplama-cikarma-once"
            },
            {
              "metin": "$10$"
            },
            {
              "metin": "$109$",
              "yanilgi": "toplama-cikarma-once"
            }
          ],
          "dogru": 2,
          "cozum": [
            "Parantez içi önce yapılır: $7-3=4$. İfade $18-2\\cdot4$ olur.",
            "Çarpma çıkarmadan önce: $2\\cdot4=8$ ve $18-8=10$."
          ]
        },
        {
          "soru": "$20-12:4\\cdot3+6$ işleminin sonucu kaçtır?",
          "secenekler": [
            {
              "metin": "$25$",
              "yanilgi": "carp-bol-sirasi"
            },
            {
              "metin": "$5$",
              "yanilgi": "topla-cikar-sirasi"
            },
            {
              "metin": "$17$"
            },
            {
              "metin": "$-7$",
              "yanilgi": "toplama-cikarma-once"
            }
          ],
          "dogru": 2,
          "cozum": [
            "Çarpma ve bölme soldan sağa: $12:4=3$, sonra $3\\cdot3=9$. İfade $20-9+6$ olur.",
            "Soldan sağa: $20-9=11$, $11+6=17$."
          ]
        },
        {
          "soru": "$3+5\\cdot(-2)^2$ işleminin sonucu kaçtır?",
          "secenekler": [
            {
              "metin": "$32$",
              "yanilgi": "toplama-cikarma-once"
            },
            {
              "metin": "$23$"
            },
            {
              "metin": "$103$",
              "yanilgi": "us-sonra"
            },
            {
              "metin": "$-17$",
              "yanilgi": "us-hatasi"
            }
          ],
          "dogru": 1,
          "cozum": [
            "Önce üs: $(-2)^2=4$ (taban negatif, üs çift). İfade $3+5\\cdot4$ olur.",
            "Çarpma toplamadan önce: $5\\cdot4=20$ ve $3+20=23$."
          ]
        },
        {
          "soru": "$7+2\\cdot6-8:4$ işleminin sonucu kaçtır?",
          "secenekler": [
            {
              "metin": "$17$"
            },
            {
              "metin": "$15$",
              "yanilgi": "toplama-cikarma-once"
            },
            {
              "metin": "$6$",
              "yanilgi": "toplama-cikarma-once"
            },
            {
              "metin": "$8$",
              "yanilgi": "toplama-cikarma-once"
            }
          ],
          "dogru": 0,
          "cozum": [
            "Önce çarpma ve bölme: $2\\cdot6=12$ ve $8:4=2$. İfade $7+12-2$ olur.",
            "Soldan sağa: $7+12=19$, $19-2=17$."
          ]
        },
        {
          "soru": "$(15-3\\cdot4)\\cdot6+10$ işleminin sonucu kaçtır?",
          "secenekler": [
            {
              "metin": "$298$",
              "yanilgi": "toplama-cikarma-once"
            },
            {
              "metin": "$48$",
              "yanilgi": "toplama-cikarma-once"
            },
            {
              "metin": "$-47$",
              "yanilgi": "parantez-sonra"
            },
            {
              "metin": "$28$"
            }
          ],
          "dogru": 3,
          "cozum": [
            "Parantez içinde önce çarpma: $3\\cdot4=12$, sonra $15-12=3$.",
            "Dışarıda: $3\\cdot6=18$, ardından $18+10=28$."
          ]
        },
        {
          "soru": "$40-6\\cdot3+8:2$ işleminin sonucu kaçtır?",
          "secenekler": [
            {
              "metin": "$18$",
              "yanilgi": "topla-cikar-sirasi"
            },
            {
              "metin": "$-2$",
              "yanilgi": "toplama-cikarma-once"
            },
            {
              "metin": "$26$"
            },
            {
              "metin": "$7$",
              "yanilgi": "toplama-cikarma-once"
            }
          ],
          "dogru": 2,
          "cozum": [
            "Önce çarpma ve bölme: $6\\cdot3=18$ ve $8:2=4$. İfade $40-18+4$ olur.",
            "Soldan sağa: $40-18=22$, $22+4=26$."
          ]
        },
        {
          "soru": "$24:4\\cdot3-2^3$ işleminin sonucu kaçtır?",
          "secenekler": [
            {
              "metin": "$10$"
            },
            {
              "metin": "$-6$",
              "yanilgi": "carp-bol-sirasi"
            },
            {
              "metin": "$12$",
              "yanilgi": "us-hatasi"
            },
            {
              "metin": "$4096$",
              "yanilgi": "us-sonra"
            }
          ],
          "dogru": 0,
          "cozum": [
            "Önce üs: $2^3=8$. İfade $24:4\\cdot3-8$ olur.",
            "Çarpma-bölme soldan sağa: $24:4=6$, $6\\cdot3=18$. Sonra $18-8=10$."
          ]
        },
        {
          "soru": "$8-(-3)^2\\cdot2$ işleminin sonucu kaçtır?",
          "secenekler": [
            {
              "metin": "$-2$",
              "yanilgi": "toplama-cikarma-once"
            },
            {
              "metin": "$-28$",
              "yanilgi": "us-sonra"
            },
            {
              "metin": "$20$",
              "yanilgi": "us-hatasi"
            },
            {
              "metin": "$-10$"
            }
          ],
          "dogru": 3,
          "cozum": [
            "Önce üs: $(-3)^2=9$. İfade $8-9\\cdot2$ olur.",
            "Sonra çarpma: $9\\cdot2=18$ ve $8-18=-10$."
          ]
        },
        {
          "soru": "$(-4)^2:(-8)+3\\cdot(2+1)$ işleminin sonucu kaçtır?",
          "secenekler": [
            {
              "metin": "$10$",
              "yanilgi": "us-hatasi"
            },
            {
              "metin": "$7$"
            },
            {
              "metin": "$5$",
              "yanilgi": "parantez-sonra"
            },
            {
              "metin": "$11$",
              "yanilgi": "us-hatasi"
            }
          ],
          "dogru": 1,
          "cozum": [
            "Önce üs ve parantez: $(-4)^2=16$ ve $2+1=3$. İfade $16:(-8)+3\\cdot3$ olur.",
            "Çarpma ve bölme: $16:(-8)=-2$ ve $3\\cdot3=9$. Sonra $-2+9=7$."
          ]
        }
      ],
      "soruTipleri": []
    },
    {
      "id": "terim-ve-karsiya-gecirme",
      "ad": "Terim ve eşitlikte karşıya geçirme",
      "onkosullar": [
        "tam-sayilar-toplama-cikarma",
        "carpma-bolme-isaret-kurali"
      ],
      "ozet": "Artı ya da eksi ile ayrılan her parçaya terim denir; işaret terimin bir parçasıdır: $2x-4y+a-3$ ifadesi $4$ terimlidir.\nEşitlikte bir terim karşı tarafa geçerken işareti değişir: $a-2=b+3$ iken $a-b=3+2$ olur.\nBir sayının bir başkasının kaç katı olduğu bölme ile bulunur: $x\\neq0$ iken $16x:4x=4$.",
      "anlatim": [
        {
          "baslik": "Terim nedir?",
          "metin": "Artı ya da eksi işaretleriyle birbirinden ayrılan her parçaya terim denir. Terimin işareti, terimle birlikte düşünülür: $2x-4y+a-3$ ifadesinde $+2x$, $-4y$, $+a$ ve $-3$ olmak üzere dört terim vardır. İlk terimin başındaki artı işareti yazılmaz.",
          "ornek": "$5a-2b+7-c$ ifadesinde $4$ terim vardır: $5a$, $-2b$, $7$, $-c$."
        },
        {
          "baslik": "Karşıya geçirme",
          "metin": "Bir eşitliğin iki tarafına aynı sayıyı eklersek ya da çıkarırsak eşitlik bozulmaz. Bunu kısayoldan şöyle uygularız: bir terim eşitliğin öbür tarafına geçerken işareti değişir ($+$ iken $-$, $-$ iken $+$ olur).",
          "ornek": "$a-2=b+3$ eşitliğinde $-2$ sağa, $b$ sola geçerse: $a-b=3+2$."
        },
        {
          "baslik": "Bilinmeyeni yalnız bırakmak",
          "metin": "Karşıya geçirmeyi bilinmeyeni yalnız bırakmak için kullanırız. Bilinmeyenin yanındaki sayıyı öbür tarafa işaretini değiştirerek atarız.",
          "ornek": "$x+4=11$ için $+4$ sağa $-4$ olarak geçer: $x=11-4=7$."
        },
        {
          "baslik": "Kaç katı?",
          "metin": "Bir sayının bir başkasının kaç katı olduğunu bulmak için ilkini ikincisine böleriz ($A:B$). Harfli ifadelerde ortak harf sadeleşir ($x\\neq0$ olmak üzere).",
          "ornek": "$16x$ sayısı $4x$ sayısının $16x:4x=4$ katıdır."
        }
      ],
      "calisilmisOrnekler": [
        {
          "soru": "$a+b=c$ eşitliğinde $b$ terimini karşı tarafa geçirelim.",
          "adimlar": [
            "$+b$ terimi sağa geçerken işareti değişir: $-b$ olur.",
            "Eşitlik $a=c-b$ biçimine gelir."
          ],
          "cevap": "$a=c-b$"
        },
        {
          "soru": "$x+4=2y-3$ eşitliğinde $4$ ve $2y$ terimlerinin yerini değiştirelim.",
          "adimlar": [
            "$+4$ sağa geçer ve $-4$ olur; $+2y$ sola geçer ve $-2y$ olur.",
            "Eşitlik $x-2y=-3-4$ olur."
          ],
          "cevap": "$x-2y=-3-4$"
        },
        {
          "soru": "$x-6=-2$ eşitliğini sağlayan $x$ kaçtır?",
          "adimlar": [
            "$-6$ terimi sağa geçerken işaret değiştirir: $+6$ olur.",
            "$x=-2+6=4$."
          ],
          "cevap": "$4$"
        },
        {
          "soru": "$12a$ sayısı $3a$ sayısının kaç katıdır?",
          "adimlar": [
            "Bölme yaparız: $12a:3a$.",
            "$a$'lar sadeleşir: $12:3=4$."
          ],
          "cevap": "$4$"
        }
      ],
      "ipuclari": [
        "Karşıya geçen terimin işareti değişir; geçmeyen terimlerin işareti aynı kalır. Geçirdikten sonra eşitliği her iki tarafta kontrol et.",
        "Terimleri sayarken işaretleri terimin parçası say; yalnızca harfli parçaları ya da sembolleri değil, artı/eksi ile ayrılan parçaları say."
      ],
      "yanilgilar": [
        {
          "id": "isaret-degismedi",
          "ad": "Karşıya geçirirken işareti değiştirmemek",
          "neden": "Terim eşitliğin öbür tarafına geçirilmiş ama işareti olduğu gibi bırakılmış.",
          "hatirlatma": "Karşıya geçen terimin işareti değişir: $+a$ iken $-a$, $-a$ iken $+a$ olur."
        },
        {
          "id": "kismi-isaret-degisimi",
          "ad": "Karşıya geçen terimlerden yalnızca birinin işaretini değiştirmek",
          "neden": "İki terim karşıya geçirilirken biri için işaret değiştirilmiş, diğeri unutulmuş (ya da gereksiz değiştirilmiş).",
          "hatirlatma": "Karşıya geçen her terimin işareti değişir; geçmeyenler olduğu gibi kalır."
        },
        {
          "id": "sonuc-isareti-ters",
          "ad": "Bulunan değerin işaretini ters yazmak",
          "neden": "Karşıya geçirme doğru yapılmış olsa da sonuç işaretçe ters (ya da karşıya geçirme iki kez yapılmış gibi) yazılmış.",
          "hatirlatma": "Bulduğun değeri eşitlikte yerine koyarak kontrol et: $x+4=11$ için $x=7$ olmalı, $-7$ değil."
        },
        {
          "id": "terim-sayma-hatasi",
          "ad": "Terimleri yanlış saymak",
          "neden": "Sayılar ve harfler ayrı ayrı ya da yalnızca harfli parçalar sayılmış; işaretle ayrılan parçalar esas alınmamış.",
          "hatirlatma": "Terim, artı ya da eksi ile ayrılan parçadır; $3x$ tek terimdir."
        },
        {
          "id": "kat-islemi-hatasi",
          "ad": "Kaç katı sorusunda çıkarma ya da çarpma yapmak",
          "neden": "Kaç katı olduğu bölme ile bulunurken sayılar çıkarılmış, çarpılmış ya da bölme ters yönde yapılmış.",
          "hatirlatma": "$A$ sayısı $B$ sayısının kaç katıdır sorusunda $A:B$ hesaplanır."
        }
      ],
      "sorular": [
        {
          "soru": "$x+4=2y-3$ eşitliğinde $4$ ve $2y$ terimlerini karşı tarafa geçirirsek hangi eşitlik elde edilir?",
          "secenekler": [
            {
              "metin": "$x+2y=-3+4$",
              "yanilgi": "isaret-degismedi"
            },
            {
              "metin": "$x-2y=-3-4$"
            },
            {
              "metin": "$x+2y=-3-4$",
              "yanilgi": "kismi-isaret-degisimi"
            },
            {
              "metin": "$x-2y=-3+4$",
              "yanilgi": "kismi-isaret-degisimi"
            }
          ],
          "dogru": 1,
          "cozum": [
            "$+4$ terimi sağ tarafa geçerken işareti değişir: $-4$ olur.",
            "$+2y$ terimi sol tarafa geçerken işareti değişir: $-2y$ olur.",
            "Yeni eşitlik $x-2y=-3-4$ bulunur."
          ]
        },
        {
          "soru": "$3x-4y+a-3$ ifadesi kaç terimlidir?",
          "secenekler": [
            {
              "metin": "$3$",
              "yanilgi": "terim-sayma-hatasi"
            },
            {
              "metin": "$4$"
            },
            {
              "metin": "$6$",
              "yanilgi": "terim-sayma-hatasi"
            },
            {
              "metin": "$9$",
              "yanilgi": "terim-sayma-hatasi"
            }
          ],
          "dogru": 1,
          "cozum": [
            "Terimler artı ya da eksi işaretleriyle ayrılır; işaret terimin parçasıdır.",
            "Terimler: $3x$, $-4y$, $+a$, $-3$. Toplam 4 terim vardır."
          ]
        },
        {
          "soru": "$x+4=11$ eşitliğini sağlayan $x$ değeri kaçtır?",
          "secenekler": [
            {
              "metin": "$15$",
              "yanilgi": "isaret-degismedi"
            },
            {
              "metin": "$-7$",
              "yanilgi": "sonuc-isareti-ters"
            },
            {
              "metin": "$-15$",
              "yanilgi": "sonuc-isareti-ters"
            },
            {
              "metin": "$7$"
            }
          ],
          "dogru": 3,
          "cozum": [
            "$+4$ terimini sağ tarafa geçirirken işareti değiştirelim: $x=11-4$.",
            "Hesaplayınca $x=7$ bulunur."
          ]
        },
        {
          "soru": "$m-5=n+2$ eşitliğinde $-5$ ve $n$ terimlerini karşı tarafa geçirirsek hangi eşitlik elde edilir?",
          "secenekler": [
            {
              "metin": "$m-n=2+5$"
            },
            {
              "metin": "$m+n=2-5$",
              "yanilgi": "isaret-degismedi"
            },
            {
              "metin": "$m+n=2+5$",
              "yanilgi": "kismi-isaret-degisimi"
            },
            {
              "metin": "$m-n=2-5$",
              "yanilgi": "kismi-isaret-degisimi"
            }
          ],
          "dogru": 0,
          "cozum": [
            "$-5$ terimi sağ tarafa geçerken işareti değişir: $+5$ olur.",
            "$+n$ terimi sol tarafa geçerken işareti değişir: $-n$ olur.",
            "Yeni eşitlik $m-n=2+5$ bulunur."
          ]
        },
        {
          "soru": "$16x$ sayısı $4x$ sayısının kaç katıdır?",
          "secenekler": [
            {
              "metin": "$12$",
              "yanilgi": "kat-islemi-hatasi"
            },
            {
              "metin": "$64$",
              "yanilgi": "kat-islemi-hatasi"
            },
            {
              "metin": "$4$"
            },
            {
              "metin": "$\\frac{1}{4}$",
              "yanilgi": "kat-islemi-hatasi"
            }
          ],
          "dogru": 2,
          "cozum": [
            "Kaç katı olduğunu bulmak için bölme yaparız: $16x:4x$.",
            "$x$'ler sadeleşir ve $16:4=4$ bulunur."
          ]
        },
        {
          "soru": "$3x+y=z-8$ eşitliğinde $y$ ve $z$ terimlerini karşı tarafa geçirirsek hangi eşitlik elde edilir?",
          "secenekler": [
            {
              "metin": "$3x+z=-8+y$",
              "yanilgi": "isaret-degismedi"
            },
            {
              "metin": "$3x+z=-8-y$",
              "yanilgi": "kismi-isaret-degisimi"
            },
            {
              "metin": "$3x-z=-8+y$",
              "yanilgi": "kismi-isaret-degisimi"
            },
            {
              "metin": "$3x-z=-8-y$"
            }
          ],
          "dogru": 3,
          "cozum": [
            "$+y$ terimi sağ tarafa geçerken işareti değişir: $-y$ olur.",
            "$+z$ terimi sol tarafa geçerken işareti değişir: $-z$ olur.",
            "Yeni eşitlik $3x-z=-8-y$ bulunur."
          ]
        },
        {
          "soru": "$x-6=-2$ eşitliğini sağlayan $x$ değeri kaçtır?",
          "secenekler": [
            {
              "metin": "$4$"
            },
            {
              "metin": "$-8$",
              "yanilgi": "isaret-degismedi"
            },
            {
              "metin": "$-4$",
              "yanilgi": "sonuc-isareti-ters"
            },
            {
              "metin": "$8$",
              "yanilgi": "sonuc-isareti-ters"
            }
          ],
          "dogru": 0,
          "cozum": [
            "$-6$ terimini sağ tarafa geçirirken işareti değiştirelim: $x=-2+6$.",
            "Hesaplayınca $x=4$ bulunur."
          ]
        },
        {
          "soru": "$-2x+7y-4$ ifadesi kaç terimlidir?",
          "secenekler": [
            {
              "metin": "$2$",
              "yanilgi": "terim-sayma-hatasi"
            },
            {
              "metin": "$3$"
            },
            {
              "metin": "$5$",
              "yanilgi": "terim-sayma-hatasi"
            },
            {
              "metin": "$8$",
              "yanilgi": "terim-sayma-hatasi"
            }
          ],
          "dogru": 1,
          "cozum": [
            "Terimler artı ya da eksi işaretleriyle ayrılır; işaret terimin parçasıdır.",
            "Terimler: $-2x$, $+7y$, $-4$. Toplam 3 terim vardır."
          ]
        },
        {
          "soru": "$a-3=2b+c$ eşitliğinde $-3$ ve $c$ terimlerini karşı tarafa geçirirsek hangi eşitlik elde edilir?",
          "secenekler": [
            {
              "metin": "$a+c=2b-3$",
              "yanilgi": "isaret-degismedi"
            },
            {
              "metin": "$a+c=2b+3$",
              "yanilgi": "kismi-isaret-degisimi"
            },
            {
              "metin": "$a-c=2b+3$"
            },
            {
              "metin": "$a-c=2b-3$",
              "yanilgi": "kismi-isaret-degisimi"
            }
          ],
          "dogru": 2,
          "cozum": [
            "$-3$ terimi sağ tarafa geçerken işareti değişir: $+3$ olur.",
            "$+c$ terimi sol tarafa geçerken işareti değişir: $-c$ olur.",
            "Yeni eşitlik $a-c=2b+3$ bulunur."
          ]
        },
        {
          "soru": "$15x$ sayısı $3x$ sayısının kaç katıdır?",
          "secenekler": [
            {
              "metin": "$12$",
              "yanilgi": "kat-islemi-hatasi"
            },
            {
              "metin": "$45$",
              "yanilgi": "kat-islemi-hatasi"
            },
            {
              "metin": "$5$"
            },
            {
              "metin": "$\\frac{1}{5}$",
              "yanilgi": "kat-islemi-hatasi"
            }
          ],
          "dogru": 2,
          "cozum": [
            "Kaç katı olduğunu bulmak için bölme yaparız: $15x:3x$.",
            "$x$'ler sadeleşir ve $15:3=5$ bulunur."
          ]
        },
        {
          "soru": "$2m-n=5+x$ eşitliğinde $-n$ ve $5$ terimlerini karşı tarafa geçirirsek hangi eşitlik elde edilir?",
          "secenekler": [
            {
              "metin": "$2m+5=x-n$",
              "yanilgi": "isaret-degismedi"
            },
            {
              "metin": "$2m-5=x+n$"
            },
            {
              "metin": "$2m+5=x+n$",
              "yanilgi": "kismi-isaret-degisimi"
            },
            {
              "metin": "$2m-5=x-n$",
              "yanilgi": "kismi-isaret-degisimi"
            }
          ],
          "dogru": 1,
          "cozum": [
            "$-n$ terimi sağ tarafa geçerken işareti değişir: $+n$ olur.",
            "$+5$ terimi sol tarafa geçerken işareti değişir: $-5$ olur.",
            "Yeni eşitlik $2m-5=x+n$ bulunur."
          ]
        }
      ],
      "soruTipleri": []
    },
    {
      "id": "paranteze-dagilim",
      "ad": "Parantez açma ve dağılma",
      "onkosullar": [
        "carpma-bolme-isaret-kurali",
        "terim-ve-karsiya-gecirme"
      ],
      "ozet": "Parantezin önündeki sayı ya da harf, çarpma işareti yazılmasa da çarpandır: $a(b-c)=ab-ac$.\nÇarpan parantezdeki her terimle, işaretiyle birlikte çarpılır: $-x(y-z)=-xy+xz$.\nParantezin önünde yalnızca eksi varsa $-1$ ile çarpılmış gibi tüm işaretler değişir: $-(a-b)=-a+b$.\nYan yana işaretlerde eksi sayısı tekse sonuç eksi, çiftse artıdır.",
      "anlatim": [
        {
          "baslik": "Yan yana gelen işaretler",
          "metin": "Bir sayının önünde birden fazla işaret olabilir. İşaretleri içten dışa tek tek sadeleştirebilirsin: iki eksi artıya, artı ile eksi eksiye dönüşür. Kısaca: toplam eksi sayısı çiftse $+$, tekse $-$.",
          "ornek": "$-(+(-3))$: $+(-3)=-3$, $-(-3)=3$; sonuç $3$."
        },
        {
          "baslik": "Çarpmanın parantezle yazılışı",
          "metin": "Parantezin önünde sayı ya da harf varsa aralarında çarpma işareti olmasa bile çarpma yapılır: $x(y+z)$ ile $x\\cdot(y+z)$ aynı anlama gelir. Aynı şekilde $3a$, $3\\cdot a$ demektir.",
          "ornek": "$2(a+3)=2\\cdot a+2\\cdot3=2a+6$."
        },
        {
          "baslik": "Dağılma",
          "metin": "Parantezin önündeki çarpan, parantez içindeki her terimle çarpılır. Çarpanın işareti de çarpıma katılır; parantez içindeki terimlerin işaretleri ise kendi terimiyle birlikte hareket eder.",
          "ornek": "$-3(-x+y-z)=3x-3y+3z$."
        },
        {
          "baslik": "Önünde yalnız eksi olan parantez",
          "metin": "$-(a-b)$ yazıldığında çarpan $-1$'dir. Parantezi açarken içteki tüm terimlerin işareti değişir.",
          "ornek": "$-(a-b)=-a+b$."
        }
      ],
      "calisilmisOrnekler": [
        {
          "soru": "$a(b-c)$ ifadesinin eşiti nedir?",
          "adimlar": [
            "$a$ çarpanı $b$ ile ve $-c$ ile çarpılır.",
            "$ab-ac$ bulunur."
          ],
          "cevap": "$ab-ac$"
        },
        {
          "soru": "$-x(y-z)$ ifadesinin eşiti nedir?",
          "adimlar": [
            "Çarpan $-x$: $-x\\cdot y=-xy$ ve $-x\\cdot(-z)=+xz$.",
            "$-xy+xz$ bulunur."
          ],
          "cevap": "$-xy+xz$"
        },
        {
          "soru": "$2(a+1)-3(2-a)$ ifadesinin eşiti nedir?",
          "adimlar": [
            "Parantezleri açalım: $2a+2-6+3a$.",
            "Benzer terimleri toplayalım: $5a-4$."
          ],
          "cevap": "$5a-4$"
        },
        {
          "soru": "$-3(-x+y-z)$ ifadesinin eşiti nedir?",
          "adimlar": [
            "$-3$ ile çarpalım: $-3\\cdot(-x)=3x$, $-3\\cdot y=-3y$, $-3\\cdot(-z)=3z$.",
            "Sonuç $3x-3y+3z$."
          ],
          "cevap": "$3x-3y+3z$"
        }
      ],
      "ipuclari": [
        "Çarpanı parantezdeki her terime dağıt ve çarpanın işaretini unutma; eksi çarpan, içteki tüm işaretleri değiştirir.",
        "Parantezleri açtıktan sonra benzer terimleri (aynı harfli olanları) topla; sonucu bir sayıyla deneyerek kontrol edebilirsin."
      ],
      "yanilgilar": [
        {
          "id": "dagilim-eksik",
          "ad": "Çarpanı yalnızca ilk terimle çarpmak",
          "neden": "Parantezin önündeki çarpan, içteki terimlerin hepsine değil yalnızca ilkine dağıtılmış.",
          "hatirlatma": "Çarpan parantezdeki her terimle çarpılır: $a(b-c)=ab-ac$."
        },
        {
          "id": "isaret-dagitmama",
          "ad": "Çarpanın ya da içteki terimin işaretini her terime uygulamamak",
          "neden": "Çarpanın işareti yalnızca ilk terime uygulanmış; diğer terimlerde işaret yanlış bırakılmış.",
          "hatirlatma": "İşaretler de çarpılır: $-3\\cdot(-x)=3x$, $-3\\cdot y=-3y$, $-3\\cdot(-z)=3z$."
        },
        {
          "id": "isaret-sadelestirme",
          "ad": "Yan yana ya da çarpan işaretini tersine uygulamak",
          "neden": "Eksi işaretlerin sayısına göre sonuç işareti belirlenirken ya da çarpan işareti uygulanırken hata yapılmış.",
          "hatirlatma": "Eksi sayısı tekse eksi, çiftse artı. $-(-a)=+a$, $-(+a)=-a$."
        }
      ],
      "sorular": [
        {
          "soru": "$a(b-c)$ ifadesinin eşiti nedir?",
          "secenekler": [
            {
              "metin": "$ab-c$",
              "yanilgi": "dagilim-eksik"
            },
            {
              "metin": "$ab+ac$",
              "yanilgi": "isaret-dagitmama"
            },
            {
              "metin": "$ab-ac$"
            },
            {
              "metin": "$-ab+ac$",
              "yanilgi": "isaret-sadelestirme"
            }
          ],
          "dogru": 2,
          "cozum": [
            "Çarpanı parantez içindeki her terimle (işaretiyle birlikte) çarparız: $ab-ac$."
          ]
        },
        {
          "soru": "$7-(-(+(-2)))$ işleminin sonucu kaçtır?",
          "secenekler": [
            {
              "metin": "$9$",
              "yanilgi": "isaret-sadelestirme"
            },
            {
              "metin": "$-9$",
              "yanilgi": "isaret-sadelestirme"
            },
            {
              "metin": "$-5$",
              "yanilgi": "isaret-sadelestirme"
            },
            {
              "metin": "$5$"
            }
          ],
          "dogru": 3,
          "cozum": [
            "İçten dışa gidelim: $+(-2)=-2$, sonra $-(-2)=+2$.",
            "İfade $7-2$ olur ve sonuç $5$ bulunur."
          ]
        },
        {
          "soru": "$-x(y-z)$ ifadesinin eşiti nedir?",
          "secenekler": [
            {
              "metin": "$-xy+xz$"
            },
            {
              "metin": "$-xy-z$",
              "yanilgi": "dagilim-eksik"
            },
            {
              "metin": "$-xy-xz$",
              "yanilgi": "isaret-dagitmama"
            },
            {
              "metin": "$xy-xz$",
              "yanilgi": "isaret-sadelestirme"
            }
          ],
          "dogru": 0,
          "cozum": [
            "Çarpanı parantez içindeki her terimle (işaretiyle birlikte) çarparız: $-xy+xz$."
          ]
        },
        {
          "soru": "$-3(-x+y-z)$ ifadesinin eşiti nedir?",
          "secenekler": [
            {
              "metin": "$3x+y-z$",
              "yanilgi": "dagilim-eksik"
            },
            {
              "metin": "$3x-3y+3z$"
            },
            {
              "metin": "$3x+3y-3z$",
              "yanilgi": "isaret-dagitmama"
            },
            {
              "metin": "$-3x+3y-3z$",
              "yanilgi": "isaret-sadelestirme"
            }
          ],
          "dogru": 1,
          "cozum": [
            "Çarpanı parantez içindeki her terimle (işaretiyle birlikte) çarparız: $3x-3y+3z$."
          ]
        },
        {
          "soru": "$2(a+1)-3(2-a)$ ifadesinin eşiti nedir?",
          "secenekler": [
            {
              "metin": "$a-5$",
              "yanilgi": "dagilim-eksik"
            },
            {
              "metin": "$-a-8$",
              "yanilgi": "isaret-dagitmama"
            },
            {
              "metin": "$5a-4$"
            },
            {
              "metin": "$-5a+4$",
              "yanilgi": "isaret-sadelestirme"
            }
          ],
          "dogru": 2,
          "cozum": [
            "Çarpanı parantez içindeki her terimle (işaretiyle birlikte) çarparız: $2a+2-6+3a$.",
            "Benzer terimleri toplayalım: $5a-4$."
          ]
        },
        {
          "soru": "$-8+(-(-(-3)))$ işleminin sonucu kaçtır?",
          "secenekler": [
            {
              "metin": "$-5$",
              "yanilgi": "isaret-sadelestirme"
            },
            {
              "metin": "$5$",
              "yanilgi": "isaret-sadelestirme"
            },
            {
              "metin": "$-11$"
            },
            {
              "metin": "$11$",
              "yanilgi": "isaret-sadelestirme"
            }
          ],
          "dogru": 2,
          "cozum": [
            "İçten dışa: $-(-3)=3$, sonra $-(3)=-3$ olur; parantezin değeri $-3$.",
            "İfade $-8+(-3)=-11$ bulunur."
          ]
        },
        {
          "soru": "$4(x-2)-(x-5)$ ifadesinin eşiti nedir?",
          "secenekler": [
            {
              "metin": "$3x-7$",
              "yanilgi": "dagilim-eksik"
            },
            {
              "metin": "$3x-3$"
            },
            {
              "metin": "$3x+3$",
              "yanilgi": "isaret-dagitmama"
            },
            {
              "metin": "$-3x+3$",
              "yanilgi": "isaret-sadelestirme"
            }
          ],
          "dogru": 1,
          "cozum": [
            "Çarpanı parantez içindeki her terimle (işaretiyle birlikte) çarparız: $4x-8-x+5$.",
            "Benzer terimleri toplayalım: $3x-3$."
          ]
        },
        {
          "soru": "$-2(3-a)+5(a-1)$ ifadesinin eşiti nedir?",
          "secenekler": [
            {
              "metin": "$-11+7a$"
            },
            {
              "metin": "$-7+4a$",
              "yanilgi": "dagilim-eksik"
            },
            {
              "metin": "$-1+3a$",
              "yanilgi": "isaret-dagitmama"
            },
            {
              "metin": "$11-7a$",
              "yanilgi": "isaret-sadelestirme"
            }
          ],
          "dogru": 0,
          "cozum": [
            "Çarpanı parantez içindeki her terimle (işaretiyle birlikte) çarparız: $-6+2a+5a-5$.",
            "Benzer terimleri toplayalım: $-11+7a$."
          ]
        },
        {
          "soru": "$3(2x+y)-2(x-3y)$ ifadesinin eşiti nedir?",
          "secenekler": [
            {
              "metin": "$4x-2y$",
              "yanilgi": "dagilim-eksik"
            },
            {
              "metin": "$4x-9y$",
              "yanilgi": "isaret-dagitmama"
            },
            {
              "metin": "$-4x-9y$",
              "yanilgi": "isaret-sadelestirme"
            },
            {
              "metin": "$4x+9y$"
            }
          ],
          "dogru": 3,
          "cozum": [
            "Çarpanı parantez içindeki her terimle (işaretiyle birlikte) çarparız: $6x+3y-2x+6y$.",
            "Benzer terimleri toplayalım: $4x+9y$."
          ]
        },
        {
          "soru": "$-(a-b)-(b-c)$ ifadesinin eşiti nedir?",
          "secenekler": [
            {
              "metin": "$-a-2b-c$",
              "yanilgi": "dagilim-eksik"
            },
            {
              "metin": "$a-c$",
              "yanilgi": "isaret-sadelestirme"
            },
            {
              "metin": "$-a+c$"
            },
            {
              "metin": "$-a+2b-c$",
              "yanilgi": "isaret-dagitmama"
            }
          ],
          "dogru": 2,
          "cozum": [
            "Çarpanı parantez içindeki her terimle (işaretiyle birlikte) çarparız: $-a+b-b+c$.",
            "Benzer terimleri toplayalım: $-a+c$."
          ]
        },
        {
          "soru": "$5-2(x-4)$ ifadesinin eşiti nedir?",
          "secenekler": [
            {
              "metin": "$13-2x$"
            },
            {
              "metin": "$1-2x$",
              "yanilgi": "dagilim-eksik"
            },
            {
              "metin": "$-3-2x$",
              "yanilgi": "isaret-dagitmama"
            },
            {
              "metin": "$-3+2x$",
              "yanilgi": "isaret-sadelestirme"
            }
          ],
          "dogru": 0,
          "cozum": [
            "Çarpanı parantez içindeki her terimle (işaretiyle birlikte) çarparız: $5-2x+8$.",
            "Benzer terimleri toplayalım: $13-2x$."
          ]
        }
      ],
      "soruTipleri": []
    },
    {
      "id": "ortak-paranteze-alma",
      "ad": "Ortak paranteze alma",
      "onkosullar": [
        "paranteze-dagilim"
      ],
      "ozet": "Ortak çarpanı parantez dışına yazarız, geri kalan terimleri işaretleriyle parantez içine koyarız: $ab+ac=a(b+c)$.\nOrtak çarpan sayıların ortak böleni ile ortak harflerden oluşur: $6a+9b=3(2a+3b)$.\nBir terim tamamen ortak çarpana eşitse parantez içinde $1$ kalır: $xy-x=x(y-1)$.\nSıra değişince işaret değişir: $a-b=-(b-a)$.",
      "anlatim": [
        {
          "baslik": "Dağılmanın tersi",
          "metin": "Ortak paranteze almak, parantez açmanın tersidir. Terimlerin hepsinde bulunan ortak çarpanı (sayıların ortak böleni ve her terimde bulunan harfler) parantezin dışına yazarız.",
          "ornek": "$ab+ac$ ifadesinde $a$ ortaktır: $ab+ac=a(b+c)$."
        },
        {
          "baslik": "İki adım",
          "metin": "1) Ortak çarpanı parantez dışına yaz. 2) Her terimi ortak çarpana böl; kalanları işaretleriyle parantez içine yaz. İlk terim negatifse ortak çarpanı da eksi alıp parantez içindeki işaretleri sadeleştirebilirsin.",
          "ornek": "$-ab+ac=-a(b-c)$."
        },
        {
          "baslik": "Geriye $1$ kalması",
          "metin": "Bir terim ortak çarpanın kendisine eşitse bölümü $1$ olur ve parantezden silinmez: $xy-x=x(y-1)$. Bu terimi unutmak sık yapılan bir hatadır.",
          "ornek": "$3xy+x=x(3y+1)$."
        },
        {
          "baslik": "Kontrol: parantezi aç",
          "metin": "Sonucu doğrulamak için parantezi tekrar açarız; ilk ifadeyi elde etmeliyiz. Sırası değişen terimlerde $-1$ ortak çarpanı kullanılır: $a-b=-(b-a)$.",
          "ornek": "$x-5=-(5-x)$; $x-5$ ile $5-x$ birbirinin işaretçe zıddıdır, yalnızca $x=5$ iken eşittirler."
        }
      ],
      "calisilmisOrnekler": [
        {
          "soru": "$ab+ac$ ifadesini ortak çarpan parantezine alalım.",
          "adimlar": [
            "Ortak çarpan $a$.",
            "Kalanlar $b$ ve $c$: $a(b+c)$."
          ],
          "cevap": "$a(b+c)$"
        },
        {
          "soru": "$6a+9b$ ifadesini ortak çarpan parantezine alalım.",
          "adimlar": [
            "$6$ ve $9$'un ortak böleni $3$.",
            "$6a:3=2a$ ve $9b:3=3b$ olduğundan $3(2a+3b)$."
          ],
          "cevap": "$3(2a+3b)$"
        },
        {
          "soru": "$xy-x$ ifadesini ortak çarpan parantezine alalım.",
          "adimlar": [
            "Ortak çarpan $x$.",
            "$xy:x=y$ ve $-x:x=-1$: $x(y-1)$."
          ],
          "cevap": "$x(y-1)$"
        },
        {
          "soru": "$x-1$ ifadesini $1-x$ cinsinden yazalım.",
          "adimlar": [
            "Sıra değişince işaret değişir: $x-1=-(1-x)$.",
            "$x-1$ ve $1-x$ birbirinin işaretçe zıddıdır; örneğin $x=3$ için $2$ ve $-2$ bulunur."
          ],
          "cevap": "$-(1-x)$"
        }
      ],
      "ipuclari": [
        "Ortak çarpanı bulmak için sayıların ortak bölenine ve her terimde bulunan harflere bak; sonra her terimi ona böl.",
        "Parantezi tekrar açarak sonucu kontrol et: ilk ifadeye dönmüyorsa işaret ya da bölme hatası vardır."
      ],
      "yanilgilar": [
        {
          "id": "ic-isaret-hatasi",
          "ad": "Parantez içindeki bir terimin işaretini yanlış yazmak",
          "neden": "Terimler ortak çarpana bölünürken kalan terimlerden birinin işareti yanlış yazılmış.",
          "hatirlatma": "Her terimin işareti kendisiyle gelir: $-xz$ terimi $x$'e bölününce $-z$ kalır."
        },
        {
          "id": "ortak-carpan-isareti",
          "ad": "Ortak çarpanın işaretini ters seçmek",
          "neden": "Ortak çarpanın işareti, terimlerin ilkine göre değil ters alınmış; parantez açıldığında ifade ters işaretli çıkıyor.",
          "hatirlatma": "Parantezi açınca ilk ifadeyi elde etmelisin; ilk terim negatifse çarpanı eksi al."
        },
        {
          "id": "bir-terimi-unutma",
          "ad": "Ortak çarpanın kendisi olan terimden $1$ kalmasını unutmak",
          "neden": "Ortak çarpana eşit olan terim parantez içinden silinmiş; oysa bölümü $1$ olmalıydı.",
          "hatirlatma": "$xy-x=x(y-1)$; $-x:x=-1$ parantezde kalır."
        },
        {
          "id": "eksik-ortak-carpan",
          "ad": "Ortak çarpanın yalnızca bir kısmını dışarı almak",
          "neden": "Sayısal ya da harfli ortak çarpanlardan yalnızca biri dışarı alınmış; ifade tam sadeleşmemiş.",
          "hatirlatma": "Ortak çarpan hem sayıların ortak bölenini hem de ortak harfleri kapsar: $4xy+8x=4x(y+2)$."
        },
        {
          "id": "bolme-hatasi",
          "ad": "Terimi ortak çarpana bölerken hesap hatası yapmak",
          "neden": "Bir terimin ortak çarpana bölümü yanlış hesaplanmış.",
          "hatirlatma": "Kontrol için parantezi aç: sonuç ilk ifadeyi vermiyorsa bölümü yeniden hesapla."
        },
        {
          "id": "sira-isareti",
          "ad": "Terimlerin sırasını değiştirince işareti değiştirmemek",
          "neden": "$a-b$ ile $b-a$ aynıymış gibi düşünülmüş ya da $-(a-b)$ ile $a-b$ karıştırılmış.",
          "hatirlatma": "$a-b=-(b-a)$; sıra değişirse $-1$ parantezi gerekir."
        }
      ],
      "sorular": [
        {
          "soru": "$ab+ac$ ifadesini ortak çarpan parantezine alalım.",
          "secenekler": [
            {
              "metin": "$a(b-c)$",
              "yanilgi": "ic-isaret-hatasi"
            },
            {
              "metin": "$-a(b+c)$",
              "yanilgi": "ortak-carpan-isareti"
            },
            {
              "metin": "$a(b+c)$"
            },
            {
              "metin": "$a(2b+c)$",
              "yanilgi": "bolme-hatasi"
            }
          ],
          "dogru": 2,
          "cozum": [
            "Terimlerin ortak çarpanı $a$ (sayıların ortak böleni ve ortak harfler).",
            "Her terimi ortak çarpana bölüp kalanları işaretleriyle parantez içine yazalım: $a(b+c)$.",
            "Kontrol: parantezi açarsak $ab+ac$ ifadesine dönüyoruz."
          ]
        },
        {
          "soru": "$xy-xz$ ifadesini ortak çarpan parantezine alalım.",
          "secenekler": [
            {
              "metin": "$x(y+z)$",
              "yanilgi": "ic-isaret-hatasi"
            },
            {
              "metin": "$-x(y-z)$",
              "yanilgi": "ortak-carpan-isareti"
            },
            {
              "metin": "$x(y-z)$"
            },
            {
              "metin": "$x(2y-z)$",
              "yanilgi": "bolme-hatasi"
            }
          ],
          "dogru": 2,
          "cozum": [
            "Terimlerin ortak çarpanı $x$ (sayıların ortak böleni ve ortak harfler).",
            "Her terimi ortak çarpana bölüp kalanları işaretleriyle parantez içine yazalım: $x(y-z)$.",
            "Kontrol: parantezi açarsak $xy-xz$ ifadesine dönüyoruz."
          ]
        },
        {
          "soru": "$6a+9b$ ifadesini ortak çarpan parantezine alalım.",
          "secenekler": [
            {
              "metin": "$3(2a-3b)$",
              "yanilgi": "ic-isaret-hatasi"
            },
            {
              "metin": "$3(2a+3b)$"
            },
            {
              "metin": "$-3(2a+3b)$",
              "yanilgi": "ortak-carpan-isareti"
            },
            {
              "metin": "$3(3a+3b)$",
              "yanilgi": "bolme-hatasi"
            }
          ],
          "dogru": 1,
          "cozum": [
            "Terimlerin ortak çarpanı $3$ (sayıların ortak böleni ve ortak harfler).",
            "Her terimi ortak çarpana bölüp kalanları işaretleriyle parantez içine yazalım: $3(2a+3b)$.",
            "Kontrol: parantezi açarsak $6a+9b$ ifadesine dönüyoruz."
          ]
        },
        {
          "soru": "$xy-x$ ifadesini ortak çarpan parantezine alalım.",
          "secenekler": [
            {
              "metin": "$x(y-1)$"
            },
            {
              "metin": "$x(y+1)$",
              "yanilgi": "ic-isaret-hatasi"
            },
            {
              "metin": "$-x(y-1)$",
              "yanilgi": "ortak-carpan-isareti"
            },
            {
              "metin": "$x(2y-1)$",
              "yanilgi": "bolme-hatasi"
            }
          ],
          "dogru": 0,
          "cozum": [
            "Terimlerin ortak çarpanı $x$ (sayıların ortak böleni ve ortak harfler).",
            "Her terimi ortak çarpana bölüp kalanları işaretleriyle parantez içine yazalım: $x(y-1)$.",
            "Kontrol: parantezi açarsak $xy-x$ ifadesine dönüyoruz."
          ]
        },
        {
          "soru": "$x-5$ ifadesi aşağıdakilerden hangisine eşittir?",
          "secenekler": [
            {
              "metin": "$5-x$",
              "yanilgi": "sira-isareti"
            },
            {
              "metin": "$-(x-5)$",
              "yanilgi": "sira-isareti"
            },
            {
              "metin": "$-(5+x)$",
              "yanilgi": "ic-isaret-hatasi"
            },
            {
              "metin": "$-(5-x)$"
            }
          ],
          "dogru": 3,
          "cozum": [
            "Terimlerin sırası değişirse işaret de değişir: $a-b=-(b-a)$.",
            "Önünde $-1$ çarpanı olan parantezi açıp kontrol edelim: $-(5-x)$ ifadesi $x-5$ ifadesini verir."
          ]
        },
        {
          "soru": "$4xy+8x$ ifadesini ortak çarpan parantezine alalım.",
          "secenekler": [
            {
              "metin": "$4x(y-2)$",
              "yanilgi": "ic-isaret-hatasi"
            },
            {
              "metin": "$-4x(y+2)$",
              "yanilgi": "ortak-carpan-isareti"
            },
            {
              "metin": "$4x(y+2)$"
            },
            {
              "metin": "$4x(2y+2)$",
              "yanilgi": "bolme-hatasi"
            }
          ],
          "dogru": 2,
          "cozum": [
            "Terimlerin ortak çarpanı $4x$ (sayıların ortak böleni ve ortak harfler).",
            "Her terimi ortak çarpana bölüp kalanları işaretleriyle parantez içine yazalım: $4x(y+2)$.",
            "Kontrol: parantezi açarsak $4xy+8x$ ifadesine dönüyoruz."
          ]
        },
        {
          "soru": "$-ab+ac$ ifadesini ortak çarpan parantezine alalım. İlk terim negatif olduğundan ortak çarpanı eksi işaretli alalım.",
          "secenekler": [
            {
              "metin": "$-a(b-c)$"
            },
            {
              "metin": "$-a(b+c)$",
              "yanilgi": "ic-isaret-hatasi"
            },
            {
              "metin": "$a(b-c)$",
              "yanilgi": "ortak-carpan-isareti"
            },
            {
              "metin": "$-a(2b-c)$",
              "yanilgi": "bolme-hatasi"
            }
          ],
          "dogru": 0,
          "cozum": [
            "Terimlerin ortak çarpanı $-a$ (sayıların ortak böleni ve ortak harfler).",
            "Her terimi ortak çarpana bölüp kalanları işaretleriyle parantez içine yazalım: $-a(b-c)$.",
            "Kontrol: parantezi açarsak $-ab+ac$ ifadesine dönüyoruz."
          ]
        },
        {
          "soru": "$10m-15n+5$ ifadesini ortak çarpan parantezine alalım.",
          "secenekler": [
            {
              "metin": "$5(2m-3n-1)$",
              "yanilgi": "ic-isaret-hatasi"
            },
            {
              "metin": "$-5(2m-3n+1)$",
              "yanilgi": "ortak-carpan-isareti"
            },
            {
              "metin": "$5(2m-3n)$",
              "yanilgi": "bir-terimi-unutma"
            },
            {
              "metin": "$5(2m-3n+1)$"
            }
          ],
          "dogru": 3,
          "cozum": [
            "Terimlerin ortak çarpanı $5$ (sayıların ortak böleni ve ortak harfler).",
            "Her terimi ortak çarpana bölüp kalanları işaretleriyle parantez içine yazalım: $5(2m-3n+1)$.",
            "Kontrol: parantezi açarsak $10m-15n+5$ ifadesine dönüyoruz."
          ]
        },
        {
          "soru": "$12xy-18xz$ ifadesini ortak çarpan parantezine alalım.",
          "secenekler": [
            {
              "metin": "$6x(2y+3z)$",
              "yanilgi": "ic-isaret-hatasi"
            },
            {
              "metin": "$6x(2y-3z)$"
            },
            {
              "metin": "$-6x(2y-3z)$",
              "yanilgi": "ortak-carpan-isareti"
            },
            {
              "metin": "$6x(3y-3z)$",
              "yanilgi": "bolme-hatasi"
            }
          ],
          "dogru": 1,
          "cozum": [
            "Terimlerin ortak çarpanı $6x$ (sayıların ortak böleni ve ortak harfler).",
            "Her terimi ortak çarpana bölüp kalanları işaretleriyle parantez içine yazalım: $6x(2y-3z)$.",
            "Kontrol: parantezi açarsak $12xy-18xz$ ifadesine dönüyoruz."
          ]
        },
        {
          "soru": "$a-b$ ifadesi aşağıdakilerden hangisine eşittir?",
          "secenekler": [
            {
              "metin": "$b-a$",
              "yanilgi": "sira-isareti"
            },
            {
              "metin": "$-(b-a)$"
            },
            {
              "metin": "$-(a-b)$",
              "yanilgi": "sira-isareti"
            },
            {
              "metin": "$-(a+b)$",
              "yanilgi": "ic-isaret-hatasi"
            }
          ],
          "dogru": 1,
          "cozum": [
            "Terimlerin sırası değişirse işaret de değişir: $a-b=-(b-a)$.",
            "Önünde $-1$ çarpanı olan parantezi açıp kontrol edelim: $-(b-a)$ ifadesi $a-b$ ifadesini verir."
          ]
        },
        {
          "soru": "$3xy+x$ ifadesini ortak çarpan parantezine alalım.",
          "secenekler": [
            {
              "metin": "$x(3y-1)$",
              "yanilgi": "ic-isaret-hatasi"
            },
            {
              "metin": "$-x(3y+1)$",
              "yanilgi": "ortak-carpan-isareti"
            },
            {
              "metin": "$x(3y)$",
              "yanilgi": "bir-terimi-unutma"
            },
            {
              "metin": "$x(3y+1)$"
            }
          ],
          "dogru": 3,
          "cozum": [
            "Terimlerin ortak çarpanı $x$ (sayıların ortak böleni ve ortak harfler).",
            "Her terimi ortak çarpana bölüp kalanları işaretleriyle parantez içine yazalım: $x(3y+1)$.",
            "Kontrol: parantezi açarsak $3xy+x$ ifadesine dönüyoruz."
          ]
        }
      ],
      "soruTipleri": []
    },
    {
      "id": "icler-disler-carpimi",
      "ad": "İçler dışlar çarpımı",
      "onkosullar": [
        "paranteze-dagilim"
      ],
      "ozet": "$\\frac{a}{b}=\\frac{c}{d}$ eşitliği $a\\cdot d=b\\cdot c$ biçimine çevrilir (içler dışlar çarpımı); pay, karşı tarafın paydasıyla çarpılır.\nÇarpma sırasında pay ya da payda bir toplam/fark ise parantez içine alınır ve tamamı çarpılır.\nElde edilen denklem karşıya geçirme ile çözülür; paydalar sıfır olamaz.",
      "anlatim": [
        {
          "baslik": "İçler dışlar ne demek?",
          "metin": "$\\frac{a}{b}=\\frac{c}{d}$ eşitliğini $a:b=c:d$ biçiminde de yazabiliriz. Burada $a$ ile $d$ \"dışlar\", $b$ ile $c$ \"içler\"dir ve içlerin çarpımı dışların çarpımına eşittir: $a\\cdot d=b\\cdot c$. Kısaca iki yanı çapraz çarpıyoruz.",
          "ornek": "$\\frac{x}{3}=\\frac{4}{6}$ için $6x=3\\cdot4$, yani $x=2$."
        },
        {
          "baslik": "Parantez unutulmaz",
          "metin": "Pay ya da payda toplam/fark varsa onu parantez içine alıp çapraz çarparız. Parantezi açarken her terim çarpılır.",
          "ornek": "$\\frac{x-2}{8}=\\frac{1}{2}$: $2\\cdot(x-2)=8\\cdot1$, $2x-4=8$."
        },
        {
          "baslik": "Sonra denklemi çöz",
          "metin": "İçler dışlar çarpımından doğrusal bir denklem çıkar. Bilinmeyenli terimleri bir tarafa, sayıları öbür tarafa işaret değiştirerek geçirip bilinmeyeni yalnız bırakırız.",
          "ornek": "$2x-4=8$ için $2x=12$ ve $x=6$."
        },
        {
          "baslik": "Kontrol",
          "metin": "Bulduğun değeri ilk eşitlikte yerine koy; iki kesir de aynı değeri vermeli.",
          "ornek": "$x=6$ için $\\frac{6-2}{8}=\\frac{1}{2}$ doğrudur."
        }
      ],
      "calisilmisOrnekler": [
        {
          "soru": "$\\dfrac{x-2}{8}=\\dfrac{1}{2}$ eşitliğini sağlayan $x$ kaçtır?",
          "adimlar": [
            "İçler dışlar: $2\\cdot(x-2)=8\\cdot1$.",
            "$2x-4=8$, $2x=12$, $x=6$."
          ],
          "cevap": "$6$"
        },
        {
          "soru": "$\\dfrac{x+1}{2}=\\dfrac{x+7}{5}$ eşitliğini sağlayan $x$ kaçtır?",
          "adimlar": [
            "İçler dışlar: $5(x+1)=2(x+7)$.",
            "$5x+5=2x+14$, $3x=9$, $x=3$."
          ],
          "cevap": "$3$"
        },
        {
          "soru": "$\\dfrac{a+2}{3}=\\dfrac{a-1}{2}$ eşitliğini sağlayan $a$ kaçtır?",
          "adimlar": [
            "İçler dışlar: $2(a+2)=3(a-1)$.",
            "$2a+4=3a-3$, $7=a$."
          ],
          "cevap": "$7$"
        },
        {
          "soru": "$\\dfrac{y-4}{3}=\\dfrac{y+2}{6}$ eşitliğini sağlayan $y$ kaçtır?",
          "adimlar": [
            "İçler dışlar: $6(y-4)=3(y+2)$.",
            "$6y-24=3y+6$, $3y=30$, $y=10$."
          ],
          "cevap": "$10$"
        }
      ],
      "ipuclari": [
        "Çapraz çarp: pay, karşı tarafın paydasıyla çarpılır. Toplam/fark olan pay ya da paydayı parantez içine al.",
        "Çözümü bulduktan sonra ilk eşitlikte yerine koy; iki yan aynı kesri vermeli."
      ],
      "yanilgilar": [
        {
          "id": "parantez-dagitma-hatasi",
          "ad": "Parantezi açarken çarpanı yalnızca bir terime dağıtmak",
          "neden": "İçler dışlar çarpımında parantez içindeki terimlerden yalnızca biri çarpana çarpılmış.",
          "hatirlatma": "Parantezin önündeki çarpan, içteki her terimle çarpılır: $2(x-2)=2x-4$."
        },
        {
          "id": "paydalari-yok-sayma",
          "ad": "Paydaları yok sayıp payları eşitlemek",
          "neden": "İki kesrin payları, paydalar hesaba katılmadan eşitlenmiş.",
          "hatirlatma": "$\\frac{x}{2}=\\frac{3}{4}$ için $x=3$ değil; içler dışlar yapılır: $4x=6$."
        },
        {
          "id": "isaret-degismedi",
          "ad": "Karşıya geçirirken işaret değiştirmemek",
          "neden": "Denklem çözülürken bir terim karşı tarafa geçirilmiş ama işareti değişmemiş.",
          "hatirlatma": "Karşıya geçen terimin işareti değişir: $2x-4=8$ iken $2x=8+4$."
        },
        {
          "id": "icler-disler-yer-hatasi",
          "ad": "İçler dışlar çarpımında yanlış çapraz çarpmak",
          "neden": "Çapraz yerine düz çarpılmış: her pay, karşı tarafın paydası yerine kendi paydasıyla çarpılmış.",
          "hatirlatma": "Soldaki pay sağdaki payda ile, sağdaki pay soldaki payda ile çarpılır."
        }
      ],
      "sorular": [
        {
          "soru": "$\\dfrac{x-2}{8}=\\dfrac{1}{2}$ eşitliğini sağlayan $x$ değeri kaçtır?",
          "secenekler": [
            {
              "metin": "$5$",
              "yanilgi": "parantez-dagitma-hatasi"
            },
            {
              "metin": "$3$",
              "yanilgi": "paydalari-yok-sayma"
            },
            {
              "metin": "$2$",
              "yanilgi": "isaret-degismedi"
            },
            {
              "metin": "$6$"
            }
          ],
          "dogru": 3,
          "cozum": [
            "İçler dışlar çarpımı yapalım: $2\\cdot(x-2)=8\\cdot1$.",
            "Parantezi açalım: $2x-4=8$. Bilinmeyenli terimleri bir tarafa, sayıları diğer tarafa toplayalım: $2x=12$.",
            "$x=6$ bulunur."
          ]
        },
        {
          "soru": "$\\dfrac{x+3}{4}=\\dfrac{5}{2}$ eşitliğini sağlayan $x$ değeri kaçtır?",
          "secenekler": [
            {
              "metin": "$\\dfrac{17}{2}$",
              "yanilgi": "parantez-dagitma-hatasi"
            },
            {
              "metin": "$7$"
            },
            {
              "metin": "$2$",
              "yanilgi": "paydalari-yok-sayma"
            },
            {
              "metin": "$13$",
              "yanilgi": "isaret-degismedi"
            }
          ],
          "dogru": 1,
          "cozum": [
            "İçler dışlar çarpımı yapalım: $2\\cdot(x+3)=4\\cdot5$.",
            "Parantezi açalım: $2x+6=20$. Bilinmeyenli terimleri bir tarafa, sayıları diğer tarafa toplayalım: $2x=14$.",
            "$x=7$ bulunur."
          ]
        },
        {
          "soru": "$\\dfrac{3x-2}{4}=\\dfrac{5}{2}$ eşitliğini sağlayan $x$ değeri kaçtır?",
          "secenekler": [
            {
              "metin": "$\\dfrac{11}{3}$",
              "yanilgi": "parantez-dagitma-hatasi"
            },
            {
              "metin": "$4$"
            },
            {
              "metin": "$\\dfrac{7}{3}$",
              "yanilgi": "paydalari-yok-sayma"
            },
            {
              "metin": "$\\dfrac{8}{3}$",
              "yanilgi": "isaret-degismedi"
            }
          ],
          "dogru": 1,
          "cozum": [
            "İçler dışlar çarpımı yapalım: $2\\cdot(3x-2)=4\\cdot5$.",
            "Parantezi açalım: $6x-4=20$. Bilinmeyenli terimleri bir tarafa, sayıları diğer tarafa toplayalım: $6x=24$.",
            "$x=4$ bulunur."
          ]
        },
        {
          "soru": "$\\dfrac{a+2}{3}=\\dfrac{a-1}{2}$ eşitliğini sağlayan $a$ değeri kaçtır?",
          "secenekler": [
            {
              "metin": "$5$",
              "yanilgi": "parantez-dagitma-hatasi"
            },
            {
              "metin": "$-1$",
              "yanilgi": "isaret-degismedi"
            },
            {
              "metin": "$-8$",
              "yanilgi": "icler-disler-yer-hatasi"
            },
            {
              "metin": "$7$"
            }
          ],
          "dogru": 3,
          "cozum": [
            "İçler dışlar çarpımı yapalım: $2\\cdot(a+2)=3\\cdot(a-1)$.",
            "Parantezi açalım: $2a+4=3a-3$. Bilinmeyenli terimleri bir tarafa, sayıları diğer tarafa toplayalım: $-a=-7$.",
            "$a=7$ bulunur."
          ]
        },
        {
          "soru": "$\\dfrac{x+1}{2}=\\dfrac{x+7}{5}$ eşitliğini sağlayan $x$ değeri kaçtır?",
          "secenekler": [
            {
              "metin": "$3$"
            },
            {
              "metin": "$\\dfrac{13}{3}$",
              "yanilgi": "parantez-dagitma-hatasi"
            },
            {
              "metin": "$\\dfrac{19}{3}$",
              "yanilgi": "isaret-degismedi"
            },
            {
              "metin": "$-11$",
              "yanilgi": "icler-disler-yer-hatasi"
            }
          ],
          "dogru": 0,
          "cozum": [
            "İçler dışlar çarpımı yapalım: $5\\cdot(x+1)=2\\cdot(x+7)$.",
            "Parantezi açalım: $5x+5=2x+14$. Bilinmeyenli terimleri bir tarafa, sayıları diğer tarafa toplayalım: $3x=9$.",
            "$x=3$ bulunur."
          ]
        },
        {
          "soru": "$\\dfrac{3x-1}{4}=\\dfrac{x+3}{2}$ eşitliğini sağlayan $x$ değeri kaçtır?",
          "secenekler": [
            {
              "metin": "$\\dfrac{13}{2}$",
              "yanilgi": "parantez-dagitma-hatasi"
            },
            {
              "metin": "$2$",
              "yanilgi": "paydalari-yok-sayma"
            },
            {
              "metin": "$7$"
            },
            {
              "metin": "$5$",
              "yanilgi": "isaret-degismedi"
            }
          ],
          "dogru": 2,
          "cozum": [
            "İçler dışlar çarpımı yapalım: $2\\cdot(3x-1)=4\\cdot(x+3)$.",
            "Parantezi açalım: $6x-2=4x+12$. Bilinmeyenli terimleri bir tarafa, sayıları diğer tarafa toplayalım: $2x=14$.",
            "$x=7$ bulunur."
          ]
        },
        {
          "soru": "$\\dfrac{y-4}{3}=\\dfrac{y+2}{6}$ eşitliğini sağlayan $y$ değeri kaçtır?",
          "secenekler": [
            {
              "metin": "$\\dfrac{10}{3}$",
              "yanilgi": "parantez-dagitma-hatasi"
            },
            {
              "metin": "$-6$",
              "yanilgi": "isaret-degismedi"
            },
            {
              "metin": "$-8$",
              "yanilgi": "icler-disler-yer-hatasi"
            },
            {
              "metin": "$10$"
            }
          ],
          "dogru": 3,
          "cozum": [
            "İçler dışlar çarpımı yapalım: $6\\cdot(y-4)=3\\cdot(y+2)$.",
            "Parantezi açalım: $6y-24=3y+6$. Bilinmeyenli terimleri bir tarafa, sayıları diğer tarafa toplayalım: $3y=30$.",
            "$y=10$ bulunur."
          ]
        },
        {
          "soru": "$\\dfrac{x+3}{6}=\\dfrac{2}{3}$ eşitliğini sağlayan $x$ değeri kaçtır?",
          "secenekler": [
            {
              "metin": "$1$"
            },
            {
              "metin": "$3$",
              "yanilgi": "parantez-dagitma-hatasi"
            },
            {
              "metin": "$-1$",
              "yanilgi": "paydalari-yok-sayma"
            },
            {
              "metin": "$7$",
              "yanilgi": "isaret-degismedi"
            }
          ],
          "dogru": 0,
          "cozum": [
            "İçler dışlar çarpımı yapalım: $3\\cdot(x+3)=6\\cdot2$.",
            "Parantezi açalım: $3x+9=12$. Bilinmeyenli terimleri bir tarafa, sayıları diğer tarafa toplayalım: $3x=3$.",
            "$x=1$ bulunur."
          ]
        },
        {
          "soru": "$\\dfrac{2x+1}{5}=\\dfrac{x+4}{3}$ eşitliğini sağlayan $x$ değeri kaçtır?",
          "secenekler": [
            {
              "metin": "$19$",
              "yanilgi": "parantez-dagitma-hatasi"
            },
            {
              "metin": "$17$"
            },
            {
              "metin": "$3$",
              "yanilgi": "paydalari-yok-sayma"
            },
            {
              "metin": "$23$",
              "yanilgi": "isaret-degismedi"
            }
          ],
          "dogru": 1,
          "cozum": [
            "İçler dışlar çarpımı yapalım: $3\\cdot(2x+1)=5\\cdot(x+4)$.",
            "Parantezi açalım: $6x+3=5x+20$. Bilinmeyenli terimleri bir tarafa, sayıları diğer tarafa toplayalım: $x=17$.",
            "$x=17$ bulunur."
          ]
        },
        {
          "soru": "$\\dfrac{3x+2}{4}=\\dfrac{x+6}{2}$ eşitliğini sağlayan $x$ değeri kaçtır?",
          "secenekler": [
            {
              "metin": "$11$",
              "yanilgi": "parantez-dagitma-hatasi"
            },
            {
              "metin": "$2$",
              "yanilgi": "paydalari-yok-sayma"
            },
            {
              "metin": "$10$"
            },
            {
              "metin": "$14$",
              "yanilgi": "isaret-degismedi"
            }
          ],
          "dogru": 2,
          "cozum": [
            "İçler dışlar çarpımı yapalım: $2\\cdot(3x+2)=4\\cdot(x+6)$.",
            "Parantezi açalım: $6x+4=4x+24$. Bilinmeyenli terimleri bir tarafa, sayıları diğer tarafa toplayalım: $2x=20$.",
            "$x=10$ bulunur."
          ]
        },
        {
          "soru": "$\\dfrac{a-3}{2}=\\dfrac{a+1}{3}$ eşitliğini sağlayan $a$ değeri kaçtır?",
          "secenekler": [
            {
              "metin": "$5$",
              "yanilgi": "parantez-dagitma-hatasi"
            },
            {
              "metin": "$-7$",
              "yanilgi": "isaret-degismedi"
            },
            {
              "metin": "$11$"
            },
            {
              "metin": "$-9$",
              "yanilgi": "icler-disler-yer-hatasi"
            }
          ],
          "dogru": 2,
          "cozum": [
            "İçler dışlar çarpımı yapalım: $3\\cdot(a-3)=2\\cdot(a+1)$.",
            "Parantezi açalım: $3a-9=2a+2$. Bilinmeyenli terimleri bir tarafa, sayıları diğer tarafa toplayalım: $a=11$.",
            "$a=11$ bulunur."
          ]
        }
      ],
      "soruTipleri": []
    },
    {
      "id": "kesirlerde-toplama-cikarma",
      "ad": "Kesirlerde toplama, çıkarma ve genişletme",
      "onkosullar": [
        "carpma-bolme-isaret-kurali"
      ],
      "ozet": "$\\frac{a}{b}$ kesrinde $a$ paydır, $b$ paydadır; kesir çizgisi bölme demektir. $-\\frac{a}{b}=\\frac{-a}{b}=\\frac{a}{-b}$.\nPay ve payda aynı sayıyla çarpılırsa (genişletme) ya da bölünürse (sadeleştirme) kesrin değeri değişmez.\nPaydalar eşitse paylar işaretleriyle toplanır, payda aynen yazılır; değilse önce paydalar eşitlenir (ortak payda).",
      "anlatim": [
        {
          "baslik": "Kesir ve eksi işaretinin yeri",
          "metin": "Bir kesirde $a$ paydır, $b$ paydadır. Kesir çizgisi, bölme çizgisidir. Eksi işareti kesrin önünde, payda ya da paydada olabilir; üçü de aynı değeri verir. İki eksi birlikte olursa birbirini götürür.",
          "ornek": "$-\\frac{2}{3}=\\frac{-2}{3}=\\frac{2}{-3}$, ama $\\frac{-2}{-3}=\\frac{2}{3}$."
        },
        {
          "baslik": "Genişletme ve sadeleştirme",
          "metin": "Bir kesrin payı ve paydası aynı sayıyla çarpılırsa kesir genişletilmiş, aynı sayıyla bölünürse sadeleştirilmiş olur. İkisinde de kesrin değeri değişmez; payı da paydayı da birlikte değiştirmek gerekir.",
          "ornek": "$\\frac{2}{5}$ kesri $3$ ile genişletilirse $\\frac{6}{15}$; $\\frac{12}{20}$ kesri $4$ ile sadeleştirilirse $\\frac{3}{5}$ olur."
        },
        {
          "baslik": "Paydalar eşitken toplama ve çıkarma",
          "metin": "Paydalar eşitse yalnızca paylar işaretleriyle toplanır ya da çıkarılır; payda aynen yazılır. Paydalar toplanmaz.",
          "ornek": "$\\frac{3}{5}+\\frac{1}{5}-\\frac{2}{5}=\\frac{3+1-2}{5}=\\frac{2}{5}$."
        },
        {
          "baslik": "Paydalar farklıyken",
          "metin": "Önce kesirleri genişleterek paydaları eşitleriz; ortak payda olarak paydaların en küçük ortak katını almak işi kısaltır. Sonra paylar işaretleriyle toplanır.",
          "ornek": "$\\frac{1}{6}+\\frac{1}{3}=\\frac{1}{6}+\\frac{2}{6}=\\frac{3}{6}=\\frac{1}{2}$."
        }
      ],
      "calisilmisOrnekler": [
        {
          "soru": "$\\dfrac{3}{5}+\\dfrac{1}{5}-\\dfrac{2}{5}$ işleminin sonucu kaçtır?",
          "adimlar": [
            "Paydalar eşit: paylar işaretleriyle toplanır, payda aynen yazılır.",
            "$\\frac{3+1-2}{5}=\\frac{2}{5}$."
          ],
          "cevap": "$\\dfrac{2}{5}$"
        },
        {
          "soru": "$\\dfrac{5}{6}-\\dfrac{1}{4}$ işleminin sonucu kaçtır?",
          "adimlar": [
            "Ortak payda $12$: $\\frac{10}{12}-\\frac{3}{12}$.",
            "Paylar çıkarılır: $\\frac{7}{12}$."
          ],
          "cevap": "$\\dfrac{7}{12}$"
        },
        {
          "soru": "$\\dfrac{2}{5}$ kesrini $3$ ile genişletelim.",
          "adimlar": [
            "Pay ve payda $3$ ile çarpılır.",
            "$\\frac{2\\cdot3}{5\\cdot3}=\\frac{6}{15}$."
          ],
          "cevap": "$\\dfrac{6}{15}$"
        },
        {
          "soru": "$\\dfrac{12}{20}$ kesrini $4$ ile sadeleştirelim.",
          "adimlar": [
            "Pay ve payda $4$'e bölünür.",
            "$\\frac{12:4}{20:4}=\\frac{3}{5}$."
          ],
          "cevap": "$\\dfrac{3}{5}$"
        }
      ],
      "ipuclari": [
        "Toplama-çıkarmada paydalar eşit değilse önce genişlet; payda eşitken yalnızca payları topla ya da çıkar.",
        "Sonucu sadeleştirmeyi unutma: pay ve paydayı ortak bölenlerine böl."
      ],
      "yanilgilar": [
        {
          "id": "payda-toplama",
          "ad": "Paydaları da toplamak",
          "neden": "Payların toplanmasının yanında paydalar da toplanmış (ya da çıkarılmış).",
          "hatirlatma": "Paydalar toplanmaz: $\\frac{1}{5}+\\frac{1}{5}=\\frac{2}{5}$, $\\frac{2}{10}$ değil."
        },
        {
          "id": "pay-genisletmeme",
          "ad": "Paydayı eşitleyip payları genişletmemek",
          "neden": "Ortak payda yazılmış ama paylar genişletilmeden doğrudan toplanmış.",
          "hatirlatma": "Paydayı genişletirken payı da aynı sayıyla çarp: $\\frac{1}{3}=\\frac{2}{6}$."
        },
        {
          "id": "isaret-hatasi",
          "ad": "Çıkarma/toplama işaretini yanlış uygulamak",
          "neden": "Bir terimin işareti yanlış okunmuş; çıkarılması gereken kesir toplanmış (ya da tersi).",
          "hatirlatma": "Her kesri önündeki işaretle birlikte al: $-\\frac{1}{4}$ çıkarmadır."
        },
        {
          "id": "eksi-isaret-yeri",
          "ad": "Kesirdeki eksi işaretinin yerini karıştırmak",
          "neden": "Eksi işaretinin paya ya da paydaya taşınabileceği; iki eksinin birbirini götüreceği unutulmuş.",
          "hatirlatma": "$-\\frac{2}{3}=\\frac{-2}{3}=\\frac{2}{-3}$; iki eksi varsa kesir pozitiftir."
        },
        {
          "id": "genisletme-sadelestirme-hatasi",
          "ad": "Genişletirken ya da sadeleştirirken yalnızca payı ya da paydayı değiştirmek",
          "neden": "Pay ve payda aynı sayıyla çarpılmamış/bölünmemiş; ya da toplanarak/çıkarılarak değiştirilmiş.",
          "hatirlatma": "Pay ve payda aynı sayıyla çarpılır ya da bölünür; toplanmaz ve çıkarılmaz."
        }
      ],
      "sorular": [
        {
          "soru": "$\\dfrac{3}{5}+\\dfrac{1}{5}-\\dfrac{2}{5}$ işleminin sonucu kaçtır?",
          "secenekler": [
            {
              "metin": "$\\dfrac{2}{15}$",
              "yanilgi": "payda-toplama"
            },
            {
              "metin": "$0$",
              "yanilgi": "isaret-hatasi"
            },
            {
              "metin": "$\\dfrac{2}{5}$"
            },
            {
              "metin": "$\\dfrac{4}{5}$",
              "yanilgi": "isaret-hatasi"
            }
          ],
          "dogru": 2,
          "cozum": [
            "Paydalar eşit; paydayı aynen yazıp payları işaretleriyle toplarız: $\\dfrac{3+1-2}{5}$.",
            "Kesir zaten sadedir: $\\dfrac{2}{5}$ bulunur."
          ]
        },
        {
          "soru": "Aşağıdakilerden hangisi $-\\dfrac{2}{3}$ ifadesine eşit değildir?",
          "secenekler": [
            {
              "metin": "$\\dfrac{-2}{3}$",
              "yanilgi": "eksi-isaret-yeri"
            },
            {
              "metin": "$\\dfrac{-2}{-3}$"
            },
            {
              "metin": "$\\dfrac{2}{-3}$",
              "yanilgi": "eksi-isaret-yeri"
            },
            {
              "metin": "$-\\dfrac{-2}{-3}$",
              "yanilgi": "eksi-isaret-yeri"
            }
          ],
          "dogru": 1,
          "cozum": [
            "Eksi işareti kesrin önünde, payda ya da paydada olabilir: $-\\frac{2}{3}=\\frac{-2}{3}=\\frac{2}{-3}$ hepsi aynıdır.",
            "$\\frac{-2}{-3}$ ise iki eksi birbirini götürdüğünden $\\frac{2}{3}$'e eşittir; yani $-\\frac{2}{3}$'e eşit değildir."
          ]
        },
        {
          "soru": "$\\dfrac{3}{4}+\\dfrac{2}{5}-\\dfrac{1}{2}$ işleminin sonucu kaçtır?",
          "secenekler": [
            {
              "metin": "$\\dfrac{4}{11}$",
              "yanilgi": "payda-toplama"
            },
            {
              "metin": "$\\dfrac{1}{5}$",
              "yanilgi": "pay-genisletmeme"
            },
            {
              "metin": "$-\\dfrac{3}{20}$",
              "yanilgi": "isaret-hatasi"
            },
            {
              "metin": "$\\dfrac{13}{20}$"
            }
          ],
          "dogru": 3,
          "cozum": [
            "Paydalar eşit değil; ortak payda $20$ (paydaların en küçük ortak katı). Her kesri genişletelim: $\\dfrac{15}{20}+\\dfrac{8}{20}-\\dfrac{10}{20}$.",
            "Payları işaretleriyle toplayalım: $\\dfrac{13}{20}$; kesir zaten sadedir: $\\dfrac{13}{20}$."
          ]
        },
        {
          "soru": "$\\dfrac{2}{5}$ kesrini $3$ ile genişletirsek hangi kesri elde ederiz?",
          "secenekler": [
            {
              "metin": "$\\dfrac{6}{5}$",
              "yanilgi": "genisletme-sadelestirme-hatasi"
            },
            {
              "metin": "$\\dfrac{2}{15}$",
              "yanilgi": "genisletme-sadelestirme-hatasi"
            },
            {
              "metin": "$\\dfrac{5}{8}$",
              "yanilgi": "genisletme-sadelestirme-hatasi"
            },
            {
              "metin": "$\\dfrac{6}{15}$"
            }
          ],
          "dogru": 3,
          "cozum": [
            "Genişletmek, pay ve paydayı aynı sayı ile çarpmaktır.",
            "$\\dfrac{2\\cdot3}{5\\cdot3}=\\dfrac{6}{15}$ bulunur."
          ]
        },
        {
          "soru": "$\\dfrac{1}{6}+\\dfrac{1}{3}$ işleminin sonucu kaçtır?",
          "secenekler": [
            {
              "metin": "$\\dfrac{1}{2}$"
            },
            {
              "metin": "$\\dfrac{2}{9}$",
              "yanilgi": "payda-toplama"
            },
            {
              "metin": "$\\dfrac{1}{3}$",
              "yanilgi": "pay-genisletmeme"
            },
            {
              "metin": "$-\\dfrac{1}{6}$",
              "yanilgi": "isaret-hatasi"
            }
          ],
          "dogru": 0,
          "cozum": [
            "Paydalar eşit değil; ortak payda $6$ (paydaların en küçük ortak katı). Her kesri genişletelim: $\\dfrac{1}{6}+\\dfrac{2}{6}$.",
            "Payları işaretleriyle toplayalım: $\\dfrac{3}{6}$ ve sadeleştirelim: $\\dfrac{1}{2}$."
          ]
        },
        {
          "soru": "$\\dfrac{5}{6}-\\dfrac{1}{4}$ işleminin sonucu kaçtır?",
          "secenekler": [
            {
              "metin": "$\\dfrac{2}{5}$",
              "yanilgi": "payda-toplama"
            },
            {
              "metin": "$\\dfrac{7}{12}$"
            },
            {
              "metin": "$\\dfrac{1}{3}$",
              "yanilgi": "pay-genisletmeme"
            },
            {
              "metin": "$\\dfrac{13}{12}$",
              "yanilgi": "isaret-hatasi"
            }
          ],
          "dogru": 1,
          "cozum": [
            "Paydalar eşit değil; ortak payda $12$ (paydaların en küçük ortak katı). Her kesri genişletelim: $\\dfrac{10}{12}-\\dfrac{3}{12}$.",
            "Payları işaretleriyle toplayalım: $\\dfrac{7}{12}$; kesir zaten sadedir: $\\dfrac{7}{12}$."
          ]
        },
        {
          "soru": "$\\dfrac{12}{20}$ kesrini $4$ ile sadeleştirirsek hangi kesri elde ederiz?",
          "secenekler": [
            {
              "metin": "$\\dfrac{3}{5}$"
            },
            {
              "metin": "$\\dfrac{3}{20}$",
              "yanilgi": "genisletme-sadelestirme-hatasi"
            },
            {
              "metin": "$\\dfrac{12}{5}$",
              "yanilgi": "genisletme-sadelestirme-hatasi"
            },
            {
              "metin": "$\\dfrac{8}{16}$",
              "yanilgi": "genisletme-sadelestirme-hatasi"
            }
          ],
          "dogru": 0,
          "cozum": [
            "Sadeleştirmek, pay ve paydayı aynı sayıya bölmektir.",
            "$\\dfrac{12:4}{20:4}=\\dfrac{3}{5}$ bulunur."
          ]
        },
        {
          "soru": "$-\\dfrac{2}{3}+\\dfrac{5}{6}$ işleminin sonucu kaçtır?",
          "secenekler": [
            {
              "metin": "$\\dfrac{1}{3}$",
              "yanilgi": "payda-toplama"
            },
            {
              "metin": "$\\dfrac{1}{2}$",
              "yanilgi": "pay-genisletmeme"
            },
            {
              "metin": "$\\dfrac{1}{6}$"
            },
            {
              "metin": "$-\\dfrac{3}{2}$",
              "yanilgi": "isaret-hatasi"
            }
          ],
          "dogru": 2,
          "cozum": [
            "Paydalar eşit değil; ortak payda $6$ (paydaların en küçük ortak katı). Her kesri genişletelim: $-\\dfrac{4}{6}+\\dfrac{5}{6}$.",
            "Payları işaretleriyle toplayalım: $\\dfrac{1}{6}$; kesir zaten sadedir: $\\dfrac{1}{6}$."
          ]
        },
        {
          "soru": "$\\dfrac{3}{8}-\\dfrac{5}{8}$ işleminin sonucu kaçtır?",
          "secenekler": [
            {
              "metin": "$-\\dfrac{1}{8}$",
              "yanilgi": "payda-toplama"
            },
            {
              "metin": "$1$",
              "yanilgi": "isaret-hatasi"
            },
            {
              "metin": "$-\\dfrac{1}{4}$"
            },
            {
              "metin": "$\\dfrac{1}{4}$",
              "yanilgi": "isaret-hatasi"
            }
          ],
          "dogru": 2,
          "cozum": [
            "Paydalar eşit; paydayı aynen yazıp payları işaretleriyle toplarız: $\\dfrac{3-5}{8}$.",
            "Sadeleştirince $-\\dfrac{1}{4}$ bulunur."
          ]
        },
        {
          "soru": "$\\dfrac{1}{2}-\\dfrac{2}{3}+\\dfrac{1}{4}$ işleminin sonucu kaçtır?",
          "secenekler": [
            {
              "metin": "$0$",
              "yanilgi": "payda-toplama"
            },
            {
              "metin": "$\\dfrac{1}{12}$"
            },
            {
              "metin": "$\\dfrac{17}{12}$",
              "yanilgi": "isaret-hatasi"
            },
            {
              "metin": "$\\dfrac{11}{12}$",
              "yanilgi": "isaret-hatasi"
            }
          ],
          "dogru": 1,
          "cozum": [
            "Paydalar eşit değil; ortak payda $12$ (paydaların en küçük ortak katı). Her kesri genişletelim: $\\dfrac{6}{12}-\\dfrac{8}{12}+\\dfrac{3}{12}$.",
            "Payları işaretleriyle toplayalım: $\\dfrac{1}{12}$; kesir zaten sadedir: $\\dfrac{1}{12}$."
          ]
        },
        {
          "soru": "$\\dfrac{7}{10}-\\dfrac{3}{5}$ işleminin sonucu kaçtır?",
          "secenekler": [
            {
              "metin": "$\\dfrac{1}{10}$"
            },
            {
              "metin": "$\\dfrac{4}{15}$",
              "yanilgi": "payda-toplama"
            },
            {
              "metin": "$\\dfrac{2}{5}$",
              "yanilgi": "pay-genisletmeme"
            },
            {
              "metin": "$\\dfrac{13}{10}$",
              "yanilgi": "isaret-hatasi"
            }
          ],
          "dogru": 0,
          "cozum": [
            "Paydalar eşit değil; ortak payda $10$ (paydaların en küçük ortak katı). Her kesri genişletelim: $\\dfrac{7}{10}-\\dfrac{6}{10}$.",
            "Payları işaretleriyle toplayalım: $\\dfrac{1}{10}$; kesir zaten sadedir: $\\dfrac{1}{10}$."
          ]
        }
      ],
      "soruTipleri": []
    },
    {
      "id": "kesirlerde-carpma-bolme",
      "ad": "Kesirlerde çarpma ve bölme",
      "onkosullar": [
        "kesirlerde-toplama-cikarma"
      ],
      "ozet": "Kesirlerde çarpma ve bölmede paydalar eşitlenmez.\nÇarpma: paylar kendi arasında, paydalar kendi arasında çarpılır: $\\frac{a}{b}\\cdot\\frac{c}{d}=\\frac{a\\cdot c}{b\\cdot d}$.\nBölme: birinci kesir aynen yazılır, ikinci kesir ters çevrilip çarpılır: $\\frac{a}{b}:\\frac{c}{d}=\\frac{a}{b}\\cdot\\frac{d}{c}$.\nİşaret kuralı geçerlidir; bileşik kesirde büyük çizgi bölme demektir.",
      "anlatim": [
        {
          "baslik": "Çarpmada payda eşitlemek gerekmez",
          "metin": "Kesirleri çarparken paydaları eşitlemeyiz. Paylar kendi arasında, paydalar kendi arasında çarpılır; sonra sadeleştiririz. İşaret için önce işaret kuralına bak.",
          "ornek": "$\\frac{2}{3}\\cdot\\left(-\\frac{4}{7}\\right)=-\\frac{8}{21}$."
        },
        {
          "baslik": "Bölme: ikincisini çevir",
          "metin": "Bölmede birinci kesir aynen yazılır, ikinci kesir ters çevrilir ve çarpma yapılır. Ters çevirmek yalnızca ikinci kesir için geçerlidir.",
          "ornek": "$\\frac{8}{15}:\\left(-\\frac{2}{5}\\right)=\\frac{8}{15}\\cdot\\left(-\\frac{5}{2}\\right)=-\\frac{4}{3}$."
        },
        {
          "baslik": "Bileşik kesir",
          "metin": "Payı ya da paydası kesir olan ifadelerde en uzun kesir çizgisi bölme demektir. Üstteki ifade birinci, alttaki ifade ikinci sayıdır; ikincisi ters çevrilip çarpılır. Bir tam sayıyı $\\frac{n}{1}$ biçiminde yazmak işimizi kolaylaştırır.",
          "ornek": "$\\dfrac{\\frac{3}{5}}{2}=\\frac{3}{5}:2=\\frac{3}{5}\\cdot\\frac{1}{2}=\\frac{3}{10}$."
        },
        {
          "baslik": "Sadeleştirmek",
          "metin": "Çarpmadan önce pay ile karşı paydayı ortak çarpanlarıyla sadeleştirirsek sayılar küçülür ve hata azalır.",
          "ornek": "$\\frac{5}{6}\\cdot\\frac{3}{10}=\\frac{5\\cdot3}{6\\cdot10}=\\frac{15}{60}=\\frac{1}{4}$."
        }
      ],
      "calisilmisOrnekler": [
        {
          "soru": "$\\dfrac{2}{3}\\cdot\\left(-\\dfrac{4}{7}\\right)$ işleminin sonucu kaçtır?",
          "adimlar": [
            "İşaretler zıt: sonuç negatif.",
            "Paylar ve paydalar kendi arasında çarpılır: $-\\frac{2\\cdot4}{3\\cdot7}=-\\frac{8}{21}$."
          ],
          "cevap": "$-\\dfrac{8}{21}$"
        },
        {
          "soru": "$\\dfrac{8}{15}:\\left(-\\dfrac{2}{5}\\right)$ işleminin sonucu kaçtır?",
          "adimlar": [
            "İkinci kesir ters çevrilip çarpılır: $\\frac{8}{15}\\cdot\\left(-\\frac{5}{2}\\right)$.",
            "Çarpıp sadeleştirelim: $-\\frac{40}{30}=-\\frac{4}{3}$."
          ],
          "cevap": "$-\\dfrac{4}{3}$"
        },
        {
          "soru": "$\\dfrac{\\frac{3}{5}}{2}$ işleminin sonucu kaçtır?",
          "adimlar": [
            "Bu, $\\frac{3}{5}:2$ demektir; $2=\\frac{2}{1}$.",
            "$\\frac{3}{5}\\cdot\\frac{1}{2}=\\frac{3}{10}$."
          ],
          "cevap": "$\\dfrac{3}{10}$"
        },
        {
          "soru": "$\\dfrac{4}{\\frac{2}{3}}$ işleminin sonucu kaçtır?",
          "adimlar": [
            "Bu, $4:\\frac{2}{3}$ demektir.",
            "İkinci kesri ters çevirip çarpalım: $4\\cdot\\frac{3}{2}=6$."
          ],
          "cevap": "$6$"
        }
      ],
      "ipuclari": [
        "Çarpmada ve bölmede paydaları eşitleme; paylar ve paydalar kendi arasında çarpılır. Bölmede yalnızca ikinci kesri ters çevir.",
        "Önce işaret, sonra sayılar; çarpmadan önce çapraz sadeleştirme yaparsan hesap kısalır."
      ],
      "yanilgilar": [
        {
          "id": "carpmada-ortak-payda",
          "ad": "Çarpmada payda eşitlemeye çalışmak",
          "neden": "Çarpma işleminde de toplamadaki gibi ortak payda aranmış; paylar çarpılmış ama payda ortak paydada bırakılmış.",
          "hatirlatma": "Çarpmada paydalar da çarpılır: $\\frac{1}{2}\\cdot\\frac{1}{3}=\\frac{1}{6}$."
        },
        {
          "id": "carpma-bolme-karistirma",
          "ad": "Çarpma yerine bölme yapmak",
          "neden": "Çarpılması gereken kesirlerden biri ters çevrilmiş.",
          "hatirlatma": "Ters çevirme yalnızca bölmede, bölünen değil bölen kesir için yapılır."
        },
        {
          "id": "carpma-toplama-karistirma",
          "ad": "Payları ve paydaları toplamak",
          "neden": "Çarpma yerine paylar kendi arasında, paydalar kendi arasında toplanmış.",
          "hatirlatma": "Çarpmada paylar çarpılır, toplanmaz: $\\frac{a}{b}\\cdot\\frac{c}{d}=\\frac{ac}{bd}$."
        },
        {
          "id": "tersini-almamak",
          "ad": "Bölmede ikinci kesri ters çevirmemek",
          "neden": "Bölme yapılacakken kesirler doğrudan çarpılmış.",
          "hatirlatma": "Bölme, ikinci kesri ters çevirip çarpmaktır: $\\frac{a}{b}:\\frac{c}{d}=\\frac{a}{b}\\cdot\\frac{d}{c}$."
        },
        {
          "id": "yanlis-kesri-cevirmek",
          "ad": "Yanlış kesri (ya da ikisini) ters çevirmek",
          "neden": "Birinci kesir ters çevrilmiş ya da iki kesir de ters çevrilmiş.",
          "hatirlatma": "Yalnızca ikinci kesir (bölen) ters çevrilir; birinci kesir aynen kalır."
        },
        {
          "id": "isaret-hatasi",
          "ad": "Sonucun işaretini ters yazmak",
          "neden": "Sayılar doğru işlenmiş ama işaret kuralı yanlış uygulanmış.",
          "hatirlatma": "Aynı işaretliler $+$, zıt işaretliler $-$ verir."
        }
      ],
      "sorular": [
        {
          "soru": "$\\dfrac{2}{3}\\cdot\\left(-\\dfrac{4}{7}\\right)$ işleminin sonucu kaçtır?",
          "secenekler": [
            {
              "metin": "$-\\dfrac{7}{6}$",
              "yanilgi": "carpma-bolme-karistirma"
            },
            {
              "metin": "$-\\dfrac{1}{5}$",
              "yanilgi": "carpma-toplama-karistirma"
            },
            {
              "metin": "$\\dfrac{8}{21}$",
              "yanilgi": "isaret-hatasi"
            },
            {
              "metin": "$-\\dfrac{8}{21}$"
            }
          ],
          "dogru": 3,
          "cozum": [
            "İşaret: zıt işaretliler, sonuç negatif. Paylar kendi arasında, paydalar kendi arasında çarpılır: $\\dfrac{2\\cdot4}{3\\cdot7}=\\dfrac{8}{21}$.",
            "Sadeleştirince ve işareti ekleyince $-\\dfrac{8}{21}$ bulunur (negatif)."
          ]
        },
        {
          "soru": "$\\dfrac{8}{15}:\\left(-\\dfrac{2}{5}\\right)$ işleminin sonucu kaçtır?",
          "secenekler": [
            {
              "metin": "$-\\dfrac{4}{3}$"
            },
            {
              "metin": "$-\\dfrac{16}{75}$",
              "yanilgi": "tersini-almamak"
            },
            {
              "metin": "$-\\dfrac{3}{4}$",
              "yanilgi": "yanlis-kesri-cevirmek"
            },
            {
              "metin": "$-\\dfrac{75}{16}$",
              "yanilgi": "yanlis-kesri-cevirmek"
            }
          ],
          "dogru": 0,
          "cozum": [
            "Bölme: birinci kesir aynen yazılır, ikinci kesir ters çevrilip çarpılır: $\\dfrac{8}{15}\\cdot\\left(-\\dfrac{5}{2}\\right)$.",
            "Çarpıp sadeleştirince $-\\dfrac{4}{3}$ bulunur (negatif)."
          ]
        },
        {
          "soru": "$-\\dfrac{3}{4}\\cdot\\left(-\\dfrac{8}{9}\\right)$ işleminin sonucu kaçtır?",
          "secenekler": [
            {
              "metin": "$\\dfrac{27}{32}$",
              "yanilgi": "carpma-bolme-karistirma"
            },
            {
              "metin": "$\\dfrac{2}{3}$"
            },
            {
              "metin": "$-\\dfrac{11}{13}$",
              "yanilgi": "carpma-toplama-karistirma"
            },
            {
              "metin": "$-\\dfrac{2}{3}$",
              "yanilgi": "isaret-hatasi"
            }
          ],
          "dogru": 1,
          "cozum": [
            "İşaret: aynı işaretliler, sonuç pozitif. Paylar kendi arasında, paydalar kendi arasında çarpılır: $\\dfrac{3\\cdot8}{4\\cdot9}=\\dfrac{24}{36}$.",
            "Sadeleştirince ve işareti ekleyince $\\dfrac{2}{3}$ bulunur (pozitif)."
          ]
        },
        {
          "soru": "$-\\dfrac{5}{6}:\\left(-\\dfrac{10}{9}\\right)$ işleminin sonucu kaçtır?",
          "secenekler": [
            {
              "metin": "$\\dfrac{25}{27}$",
              "yanilgi": "tersini-almamak"
            },
            {
              "metin": "$\\dfrac{4}{3}$",
              "yanilgi": "yanlis-kesri-cevirmek"
            },
            {
              "metin": "$\\dfrac{3}{4}$"
            },
            {
              "metin": "$\\dfrac{27}{25}$",
              "yanilgi": "yanlis-kesri-cevirmek"
            }
          ],
          "dogru": 2,
          "cozum": [
            "Bölme: birinci kesir aynen yazılır, ikinci kesir ters çevrilip çarpılır: $-\\dfrac{5}{6}\\cdot\\left(-\\dfrac{9}{10}\\right)$.",
            "Çarpıp sadeleştirince $\\dfrac{3}{4}$ bulunur (pozitif)."
          ]
        },
        {
          "soru": "$\\dfrac{5}{6}\\cdot\\dfrac{3}{10}$ işleminin sonucu kaçtır?",
          "secenekler": [
            {
              "metin": "$\\dfrac{1}{2}$",
              "yanilgi": "carpmada-ortak-payda"
            },
            {
              "metin": "$\\dfrac{25}{9}$",
              "yanilgi": "carpma-bolme-karistirma"
            },
            {
              "metin": "$\\dfrac{1}{4}$"
            },
            {
              "metin": "$-\\dfrac{1}{4}$",
              "yanilgi": "isaret-hatasi"
            }
          ],
          "dogru": 2,
          "cozum": [
            "İşaret: aynı işaretliler, sonuç pozitif. Paylar kendi arasında, paydalar kendi arasında çarpılır: $\\dfrac{5\\cdot3}{6\\cdot10}=\\dfrac{15}{60}$.",
            "Sadeleştirince ve işareti ekleyince $\\dfrac{1}{4}$ bulunur (pozitif)."
          ]
        },
        {
          "soru": "$\\dfrac{\\dfrac{5}{6}}{\\dfrac{15}{4}}$ işleminin sonucu kaçtır?",
          "secenekler": [
            {
              "metin": "$\\dfrac{25}{8}$",
              "yanilgi": "tersini-almamak"
            },
            {
              "metin": "$\\dfrac{2}{9}$"
            },
            {
              "metin": "$\\dfrac{9}{2}$",
              "yanilgi": "yanlis-kesri-cevirmek"
            },
            {
              "metin": "$\\dfrac{8}{25}$",
              "yanilgi": "yanlis-kesri-cevirmek"
            }
          ],
          "dogru": 1,
          "cozum": [
            "Bileşik kesirde büyük çizgi bölmedir: $\\frac{5}{6}:\\frac{15}{4}$.",
            "Birinci kesir aynen, ikinci ters çevrilip çarpılır: $\\frac{5}{6}\\cdot\\frac{4}{15}=\\frac{20}{90}=\\frac{2}{9}$."
          ]
        },
        {
          "soru": "$\\dfrac{7}{12}:\\dfrac{14}{3}$ işleminin sonucu kaçtır?",
          "secenekler": [
            {
              "metin": "$\\dfrac{1}{8}$"
            },
            {
              "metin": "$\\dfrac{49}{18}$",
              "yanilgi": "tersini-almamak"
            },
            {
              "metin": "$8$",
              "yanilgi": "yanlis-kesri-cevirmek"
            },
            {
              "metin": "$\\dfrac{18}{49}$",
              "yanilgi": "yanlis-kesri-cevirmek"
            }
          ],
          "dogru": 0,
          "cozum": [
            "Bölme: birinci kesir aynen yazılır, ikinci kesir ters çevrilip çarpılır: $\\dfrac{7}{12}\\cdot\\dfrac{3}{14}$.",
            "Çarpıp sadeleştirince $\\dfrac{1}{8}$ bulunur (pozitif)."
          ]
        },
        {
          "soru": "$\\dfrac{\\dfrac{3}{5}}{2}$ işleminin sonucu kaçtır?",
          "secenekler": [
            {
              "metin": "$\\dfrac{6}{5}$",
              "yanilgi": "tersini-almamak"
            },
            {
              "metin": "$\\dfrac{5}{6}$",
              "yanilgi": "yanlis-kesri-cevirmek"
            },
            {
              "metin": "$\\dfrac{10}{3}$",
              "yanilgi": "yanlis-kesri-cevirmek"
            },
            {
              "metin": "$\\dfrac{3}{10}$"
            }
          ],
          "dogru": 3,
          "cozum": [
            "Büyük çizgi bölmedir: $\\frac{3}{5}:2$ ve $2=\\frac{2}{1}$.",
            "Ters çevirip çarparız: $\\frac{3}{5}\\cdot\\frac{1}{2}=\\frac{3}{10}$."
          ]
        },
        {
          "soru": "$\\dfrac{4}{\\dfrac{2}{3}}$ işleminin sonucu kaçtır?",
          "secenekler": [
            {
              "metin": "$\\dfrac{8}{3}$",
              "yanilgi": "tersini-almamak"
            },
            {
              "metin": "$\\dfrac{1}{6}$",
              "yanilgi": "yanlis-kesri-cevirmek"
            },
            {
              "metin": "$6$"
            },
            {
              "metin": "$\\dfrac{3}{8}$",
              "yanilgi": "yanlis-kesri-cevirmek"
            }
          ],
          "dogru": 2,
          "cozum": [
            "Büyük çizgi bölmedir: $4:\\frac{2}{3}$.",
            "İkinci kesir ters çevrilip çarpılır: $4\\cdot\\frac{3}{2}=\\frac{12}{2}=6$."
          ]
        },
        {
          "soru": "$\\dfrac{2}{3}+\\dfrac{\\dfrac{3}{4}}{\\dfrac{9}{2}}$ işleminin sonucu kaçtır?",
          "secenekler": [
            {
              "metin": "$\\dfrac{5}{6}$"
            },
            {
              "metin": "$\\dfrac{97}{24}$",
              "yanilgi": "tersini-almamak"
            },
            {
              "metin": "$\\dfrac{20}{3}$",
              "yanilgi": "yanlis-kesri-cevirmek"
            },
            {
              "metin": "$\\dfrac{26}{27}$",
              "yanilgi": "yanlis-kesri-cevirmek"
            }
          ],
          "dogru": 0,
          "cozum": [
            "Önce bileşik kesir: $\\frac{3}{4}:\\frac{9}{2}=\\frac{3}{4}\\cdot\\frac{2}{9}=\\frac{6}{36}=\\frac{1}{6}$.",
            "Toplayalım: $\\frac{2}{3}+\\frac{1}{6}=\\frac{4}{6}+\\frac{1}{6}=\\frac{5}{6}$."
          ]
        },
        {
          "soru": "$-\\dfrac{1}{2}\\cdot\\dfrac{3}{4}$ işleminin sonucu kaçtır?",
          "secenekler": [
            {
              "metin": "$-\\dfrac{3}{4}$",
              "yanilgi": "carpmada-ortak-payda"
            },
            {
              "metin": "$-\\dfrac{2}{3}$",
              "yanilgi": "carpma-bolme-karistirma"
            },
            {
              "metin": "$\\dfrac{1}{3}$",
              "yanilgi": "carpma-toplama-karistirma"
            },
            {
              "metin": "$-\\dfrac{3}{8}$"
            }
          ],
          "dogru": 3,
          "cozum": [
            "İşaret: zıt işaretliler, sonuç negatif. Paylar kendi arasında, paydalar kendi arasında çarpılır: $\\dfrac{1\\cdot3}{2\\cdot4}=\\dfrac{3}{8}$.",
            "Sadeleştirince ve işareti ekleyince $-\\dfrac{3}{8}$ bulunur (negatif)."
          ]
        }
      ],
      "soruTipleri": []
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
    },
    {
      "id": "basamak-ve-cozumleme",
      "ad": "Basamak ve sayıların çözümlenmesi",
      "onkosullar": [
        "sayi-kumeleri",
        "terim-ve-karsiya-gecirme"
      ],
      "ozet": "Bir sayıdaki rakamların adedi, sayının basamak sayısıdır. Rakamlar, bulundukları basamağın değeriyle çarpılıp toplanarak çözümlenir: $\\overline{ab}=10a+b$, $\\overline{abc}=100a+10b+c$, $\\overline{a0b}=100a+b$.\n$\\overline{ab}$ yazılışı iki rakamın yan yana yazılışıdır; $a\\cdot b$ çarpımı ya da $a+b$ toplamı değildir.\nSayının en solundaki rakam $0$ olamaz.\nBir basamaktaki rakam $k$ artarsa sayı, o basamağın değerinin $k$ katı kadar artar.",
      "anlatim": [
        {
          "baslik": "Basamak sayısı",
          "metin": "Bir sayıyı oluşturan rakamların adedine basamak sayısı denir. Sayıyı sağdan sola doğru basamaklara ayırırız: birler, onlar, yüzler, binler... En soldaki rakam $0$ olamaz.",
          "ornek": "$3$ bir, $15$ iki, $148$ üç, $2017$ dört basamaklıdır."
        },
        {
          "baslik": "Basamak değeri ve çözümleme",
          "metin": "Bir rakamın değeri bulunduğu basamağa göre değişir: birler basamağında kendisi, onlar basamağında $10$ katı, yüzler basamağında $100$ katı... Sayıyı rakamlarının basamak değerlerinin toplamı olarak yazmaya çözümleme denir.",
          "ornek": "$\\overline{ab}=10a+b$ ve $\\overline{abc}=100a+10b+c$."
        },
        {
          "baslik": "Harflerle yazılan sayılar",
          "metin": "Rakamları harfle gösterilen sayıları üstü çizili yazarız: $\\overline{ab}$. Bu iki rakamın yan yana yazılışıdır; çarpma değildir. Çarpmayı ise $a\\cdot b$ ile gösteririz. Sıfır rakamı da yerini korur: $\\overline{a0b}=100a+b$.",
          "ornek": "$a=3,b=8$ için $\\overline{ab}=38$, $a\\cdot b=24$."
        },
        {
          "baslik": "Bir basamak değişince",
          "metin": "Bir basamaktaki rakam arttığında ya da azaldığında sayı, o basamağın değeri kadar değişir. Birden fazla basamak değişiyorsa değişimler toplanır.",
          "ornek": "Yüzler basamağı $3$ artarsa sayı $300$ artar; birler basamağı $2$ azalırsa $2$ azalır: toplam değişim $298$ artıştır."
        }
      ],
      "calisilmisOrnekler": [
        {
          "soru": "$\\overline{ab}$ iki basamaklı sayısını çözümleyelim.",
          "adimlar": [
            "Onlar basamağındaki $a$ rakamı $10a$ değerindedir.",
            "Birler basamağındaki $b$ rakamı $b$ değerindedir: $10a+b$."
          ],
          "cevap": "$10a+b$"
        },
        {
          "soru": "$\\overline{a0b}$ üç basamaklı sayısını çözümleyelim.",
          "adimlar": [
            "Yüzler basamağı $100a$; onlar basamağı $0$ olduğundan $10\\cdot0=0$.",
            "Birler basamağı $b$: $100a+b$."
          ],
          "cevap": "$100a+b$"
        },
        {
          "soru": "$582$ sayısında onlar basamağındaki rakamın basamak değeri kaçtır?",
          "adimlar": [
            "Onlar basamağındaki rakam $8$'dir.",
            "Basamak değeri $8\\cdot10=80$."
          ],
          "cevap": "$80$"
        },
        {
          "soru": "Dört basamaklı bir sayının yüzler basamağı $3$ artırılıp onlar basamağı $4$ azaltılırsa sayı kaç artar?",
          "adimlar": [
            "Yüzler basamağı $3$ artarsa sayı $300$ artar.",
            "Onlar basamağı $4$ azalırsa sayı $40$ azalır: $300-40=260$."
          ],
          "cevap": "$260$"
        }
      ],
      "ipuclari": [
        "Rakamları harfle gösterilen sayıyı çözümlemeden önce kaç basamaklı olduğuna bak; basamak değerleri sağdan sola $1,10,100,\\dots$ diye gider.",
        "Bir basamağın değeri değişince sayıdaki değişim, rakam farkı çarpı basamak değeridir; birden fazla basamak değişiyorsa değişimleri işaretleriyle topla."
      ],
      "yanilgilar": [
        {
          "id": "carpim-sanma",
          "ad": "Yan yana yazılan rakamları çarpmak",
          "neden": "$\\overline{ab}$ sayısı $a\\cdot b$ çarpımıymış gibi işlenmiş.",
          "hatirlatma": "$\\overline{ab}$ iki rakamın yan yana yazılışıdır: $\\overline{ab}=10a+b$; $a\\cdot b$ ayrı bir ifadedir."
        },
        {
          "id": "toplam-sanma",
          "ad": "Rakamları basamak değeri olmadan toplamak",
          "neden": "Sayı, rakamlarının toplamıymış gibi $a+b$ ya da $a+b+c$ yazılmış.",
          "hatirlatma": "Her rakam basamağının değeriyle çarpılır: $\\overline{abc}=100a+10b+c$; rakamlar toplamı yalnızca $a+b+c$'dir."
        },
        {
          "id": "ters-cozumleme",
          "ad": "Basamak değerlerini ters yazmak",
          "neden": "En soldaki rakama birler basamağının, en sağdakine yüzler basamağının değeri verilmiş.",
          "hatirlatma": "Sağdan sola basamaklar: birler, onlar, yüzler. $\\overline{ab}$ için $a$ onlar basamağındadır: $10a+b$."
        },
        {
          "id": "basamak-degeri-yanlis",
          "ad": "Basamak değerini yanlış almak",
          "neden": "Bir rakamın değeri yanlış kuvvetle çarpılmış, sıfır rakamı yerine başka bir sayı yazılmış ya da sıfır basamağı atlanmış.",
          "hatirlatma": "Birler $1$, onlar $10$, yüzler $100$, binler $1000$; sıfır rakamı da yerini korur."
        },
        {
          "id": "yanlis-basamak-okuma",
          "ad": "Yanlış basamağı okumak",
          "neden": "Onlar basamağı sorulduğu halde başka bir basamaktaki (birler basamağındaki) rakam alınmış.",
          "hatirlatma": "Basamakları sağdan sola adlandır: birler, onlar, yüzler. $47$'de onlar basamağındaki rakam $4$'tür."
        },
        {
          "id": "rakam-ile-basamak-degeri",
          "ad": "Rakam ile basamak değerini karıştırmak",
          "neden": "Basamak değeri yerine yalnızca rakamın kendisi yazılmış.",
          "hatirlatma": "Basamak değeri = rakam $\\times$ basamağın değeri: onlar basamağındaki $4$ için $4\\cdot10=40$."
        },
        {
          "id": "azalma-artis-karistirma",
          "ad": "Azalmayı artış gibi saymak",
          "neden": "Azalan basamağın değişimi çıkarılacakken eklenmiş.",
          "hatirlatma": "Artan basamaklar toplanır, azalan basamaklar çıkarılır: $2000-5=1995$."
        },
        {
          "id": "parantez-isareti",
          "ad": "Parantezin önündeki eksiyi dağıtmamak",
          "neden": "$-(a+b)$ ifadesinde eksi işareti yalnızca ilk terime uygulanmış.",
          "hatirlatma": "$-(a+b)=-a-b$; eksi işareti içteki her terimi değiştirir."
        },
        {
          "id": "sifir-kosulu",
          "ad": "Hangi rakamın sıfır olamayacağını karıştırmak",
          "neden": "Sayının başındaki değil, sonundaki rakamın sıfır olamayacağı düşünülmüş.",
          "hatirlatma": "Yalnızca en soldaki rakam $0$ olamaz; $30$ ve $50$ gibi sayıların birler basamağı $0$ olabilir."
        },
        {
          "id": "kosul-karistirma",
          "ad": "Rakamlar arasında olmayan bir koşul varsaymak",
          "neden": "Rakamların farklı ya da sıralı olması gerektiği düşünülmüş.",
          "hatirlatma": "Rakamlar aynı olabilir ($33$) ve istenen sırada olabilir; yalnızca baştaki rakam $0$ olamaz."
        }
      ],
      "sorular": [
        {
          "soru": "$\\overline{ab}$ iki basamaklı bir sayı olduğuna göre çözümlenmiş yazılışı hangisidir?",
          "secenekler": [
            {
              "metin": "$10a+b$"
            },
            {
              "metin": "$a\\cdot b$",
              "yanilgi": "carpim-sanma"
            },
            {
              "metin": "$a+b$",
              "yanilgi": "toplam-sanma"
            },
            {
              "metin": "$10b+a$",
              "yanilgi": "ters-cozumleme"
            }
          ],
          "dogru": 0,
          "cozum": [
            "Onlar basamağındaki $a$ rakamının basamak değeri $10a$, birler basamağındaki $b$ rakamının değeri $b$'dir.",
            "Toplayınca $\\overline{ab}=10a+b$ olur."
          ]
        },
        {
          "soru": "$\\overline{abc}$ üç basamaklı bir sayı olduğuna göre çözümlenmiş yazılışı hangisidir?",
          "secenekler": [
            {
              "metin": "$a+b+c$",
              "yanilgi": "toplam-sanma"
            },
            {
              "metin": "$100c+10b+a$",
              "yanilgi": "ters-cozumleme"
            },
            {
              "metin": "$10a+10b+c$",
              "yanilgi": "basamak-degeri-yanlis"
            },
            {
              "metin": "$100a+10b+c$"
            }
          ],
          "dogru": 3,
          "cozum": [
            "Yüzler basamağı $100a$, onlar basamağı $10b$, birler basamağı $c$ değerindedir.",
            "Toplayınca $\\overline{abc}=100a+10b+c$ olur."
          ]
        },
        {
          "soru": "$\\overline{a0b}$ üç basamaklı bir sayı olduğuna göre çözümlenmiş yazılışı hangisidir?",
          "secenekler": [
            {
              "metin": "$100a+10+b$",
              "yanilgi": "basamak-degeri-yanlis"
            },
            {
              "metin": "$100a+b$"
            },
            {
              "metin": "$10a+b$",
              "yanilgi": "basamak-degeri-yanlis"
            },
            {
              "metin": "$a+b$",
              "yanilgi": "toplam-sanma"
            }
          ],
          "dogru": 1,
          "cozum": [
            "Yüzler basamağı $100a$; onlar basamağındaki rakam $0$ olduğundan $10\\cdot0=0$; birler basamağı $b$.",
            "Çözümleme $100a+0+b=100a+b$ olur."
          ]
        },
        {
          "soru": "$47$ sayısında onlar basamağındaki rakamın basamak değeri kaçtır?",
          "secenekler": [
            {
              "metin": "$4$",
              "yanilgi": "rakam-ile-basamak-degeri"
            },
            {
              "metin": "$40$"
            },
            {
              "metin": "$7$",
              "yanilgi": "yanlis-basamak-okuma"
            },
            {
              "metin": "$400$",
              "yanilgi": "basamak-degeri-yanlis"
            }
          ],
          "dogru": 1,
          "cozum": [
            "Rakam ile basamak değeri farklı şeylerdir. Onlar basamağındaki rakam $4$'tür.",
            "Basamak değeri, rakamın bulunduğu basamağın değeriyle çarpımıdır: $4\\cdot10=40$."
          ]
        },
        {
          "soru": "Üç basamaklı bir sayının yüzler basamağı $2$ artırılırsa sayı kaç artar?",
          "secenekler": [
            {
              "metin": "$2$",
              "yanilgi": "rakam-ile-basamak-degeri"
            },
            {
              "metin": "$20$",
              "yanilgi": "basamak-degeri-yanlis"
            },
            {
              "metin": "$2000$",
              "yanilgi": "basamak-degeri-yanlis"
            },
            {
              "metin": "$200$"
            }
          ],
          "dogru": 3,
          "cozum": [
            "Yüzler basamağındaki rakam $1$ artarsa sayı $100$ artar.",
            "Rakam $2$ artarsa sayı $2\\cdot100=200$ artar."
          ]
        },
        {
          "soru": "Dört basamaklı bir sayının binler basamağı $2$ artırılıp birler basamağı $5$ azaltılırsa sayı kaç artar?",
          "secenekler": [
            {
              "metin": "$1995$"
            },
            {
              "metin": "$2005$",
              "yanilgi": "azalma-artis-karistirma"
            },
            {
              "metin": "$1950$",
              "yanilgi": "basamak-degeri-yanlis"
            },
            {
              "metin": "$-3$",
              "yanilgi": "rakam-ile-basamak-degeri"
            }
          ],
          "dogru": 0,
          "cozum": [
            "Binler basamağı $2$ artarsa sayı $2\\cdot1000=2000$ artar.",
            "Birler basamağı $5$ azalırsa sayı $5$ azalır. Toplam değişim $2000-5=1995$ artıştır."
          ]
        },
        {
          "soru": "$a=3$ ve $b=8$ için $\\overline{a5b}$ sayısı kaçtır?",
          "secenekler": [
            {
              "metin": "$16$",
              "yanilgi": "toplam-sanma"
            },
            {
              "metin": "$853$",
              "yanilgi": "ters-cozumleme"
            },
            {
              "metin": "$358$"
            },
            {
              "metin": "$120$",
              "yanilgi": "carpim-sanma"
            }
          ],
          "dogru": 2,
          "cozum": [
            "$\\overline{a5b}$ üç basamaklı bir sayıdır: yüzler basamağında $a=3$, onlar basamağında $5$, birler basamağında $b=8$ vardır.",
            "Sayı $358$'dir ($100\\cdot3+10\\cdot5+8=358$)."
          ]
        },
        {
          "soru": "$\\overline{ab}-(a+b)$ ifadesi aşağıdakilerden hangisine eşittir?",
          "secenekler": [
            {
              "metin": "$9b$",
              "yanilgi": "ters-cozumleme"
            },
            {
              "metin": "$9a+2b$",
              "yanilgi": "parantez-isareti"
            },
            {
              "metin": "$a\\cdot b-a-b$",
              "yanilgi": "carpim-sanma"
            },
            {
              "metin": "$9a$"
            }
          ],
          "dogru": 3,
          "cozum": [
            "İki basamaklı sayıyı çözümleyelim: $10a+b-(a+b)$.",
            "Eksi işareti parantezdeki her terime dağılır: $10a+b-a-b=9a$."
          ]
        },
        {
          "soru": "$\\overline{ab}$ iki basamaklı bir doğal sayı olduğuna göre aşağıdakilerden hangisi kesinlikle doğrudur?",
          "secenekler": [
            {
              "metin": "$a\\neq0$"
            },
            {
              "metin": "$b\\neq0$",
              "yanilgi": "sifir-kosulu"
            },
            {
              "metin": "$a\\neq b$",
              "yanilgi": "kosul-karistirma"
            },
            {
              "metin": "$a>b$",
              "yanilgi": "kosul-karistirma"
            }
          ],
          "dogru": 0,
          "cozum": [
            "Bir sayının en solundaki rakam $0$ olamaz; yoksa sayı iki basamaklı olmaz. Bu yüzden $a\\neq0$.",
            "$b=0$ olabilir (örneğin $30$), $a=b$ olabilir ($33$) ve $a<b$ olabilir ($12$); yani diğer seçenekler kesin değildir."
          ]
        },
        {
          "soru": "Yüzler basamağı $4$, onlar basamağı $b$, birler basamağı $9$ olan üç basamaklı sayının çözümlenmiş yazılışı hangisidir?",
          "secenekler": [
            {
              "metin": "$4+b+9$",
              "yanilgi": "toplam-sanma"
            },
            {
              "metin": "$400+10b+9$"
            },
            {
              "metin": "$900+10b+4$",
              "yanilgi": "ters-cozumleme"
            },
            {
              "metin": "$400+b+90$",
              "yanilgi": "basamak-degeri-yanlis"
            }
          ],
          "dogru": 1,
          "cozum": [
            "Yüzler basamağı: $4\\cdot100=400$. Onlar basamağı: $b\\cdot10=10b$. Birler basamağı: $9$.",
            "Toplayınca $400+10b+9$ olur."
          ]
        },
        {
          "soru": "$\\overline{ab}$ iki basamaklı sayısının soluna $5$ rakamı yazılırsa oluşan üç basamaklı sayının çözümlenmiş yazılışı hangisidir?",
          "secenekler": [
            {
              "metin": "$5+10a+b$",
              "yanilgi": "basamak-degeri-yanlis"
            },
            {
              "metin": "$50+10a+b$",
              "yanilgi": "basamak-degeri-yanlis"
            },
            {
              "metin": "$500+10a+b$"
            },
            {
              "metin": "$500+a+b$",
              "yanilgi": "toplam-sanma"
            }
          ],
          "dogru": 2,
          "cozum": [
            "Yeni sayıda $5$ yüzler basamağındadır: $5\\cdot100=500$.",
            "$a$ onlar, $b$ birler basamağında kalır: $500+10a+b$."
          ]
        }
      ],
      "soruTipleri": []
    },
    {
      "id": "rakamlari-yer-degistirme",
      "ad": "Rakamların yer değiştirmesi (ab ± ba)",
      "onkosullar": [
        "basamak-ve-cozumleme",
        "terim-ve-karsiya-gecirme"
      ],
      "ozet": "$\\overline{ab}+\\overline{ba}=11(a+b)$; toplam $11$'in katıdır.\n$\\overline{ab}-\\overline{ba}=9(a-b)$; fark $9$'un katıdır.\n$\\overline{abc}+\\overline{bca}+\\overline{cab}=111(a+b+c)$.\nHer iki sayı da iki basamaklıysa $a\\neq0$ ve $b\\neq0$ olmalıdır.",
      "anlatim": [
        {
          "baslik": "Toplam: $11$'in katı",
          "metin": "İki basamaklı sayıyla rakamlarının yer değiştirmişini toplayalım: $(10a+b)+(10b+a)=11a+11b=11(a+b)$. Yani toplam her zaman $11$'in katıdır ve $a+b$ doğrudan bulunur.",
          "ornek": "$\\overline{ab}+\\overline{ba}=33$ ise $11(a+b)=33$, $a+b=3$."
        },
        {
          "baslik": "Fark: $9$'un katı",
          "metin": "Fark için $(10a+b)-(10b+a)=9a-9b=9(a-b)$ bulunur. Fark $9$'un katıdır ve $a-b$ farkı doğrudan bulunur.",
          "ornek": "$\\overline{ab}-\\overline{ba}=54$ ise $9(a-b)=54$, $a-b=6$."
        },
        {
          "baslik": "Üç basamaklı: $111$'in katı",
          "metin": "Üç rakamın dönüşümlü yazıldığı üç sayının toplamında her rakam yüzler, onlar ve birler basamağında birer kez yer alır: $111(a+b+c)$.",
          "ornek": "$\\overline{abc}+\\overline{bca}+\\overline{cab}=1332$ ise $a+b+c=12$."
        },
        {
          "baslik": "Sınırlara dikkat",
          "metin": "Rakamlar $0$ ile $9$ arasındadır. İki sayı da iki basamaklıysa ikisinin de ilk rakamı $0$ olamaz; yani $a\\neq0$ ve $b\\neq0$. Üç sayı birden üç basamaklıysa ($\\overline{abc},\\overline{bca},\\overline{cab}$) $a$, $b$ ve $c$'nin hiçbiri $0$ olamaz. Bu, kaç farklı sayı olduğunu sayarken önemlidir.",
          "ornek": "$a+b=8$ için $(1,7),(2,6),(3,5),(4,4),(5,3),(6,2),(7,1)$; $(8,0)$ olmaz, çünkü $\\overline{ba}=08$ iki basamaklı değildir."
        }
      ],
      "calisilmisOrnekler": [
        {
          "soru": "$\\overline{ab}+\\overline{ba}=44$ ise $a+b$ kaçtır?",
          "adimlar": [
            "$\\overline{ab}+\\overline{ba}=11(a+b)$.",
            "$11(a+b)=44$ olduğundan $a+b=4$."
          ],
          "cevap": "$4$"
        },
        {
          "soru": "$\\overline{ab}-\\overline{ba}=36$ ise $a-b$ kaçtır?",
          "adimlar": [
            "$\\overline{ab}-\\overline{ba}=9(a-b)$.",
            "$9(a-b)=36$ olduğundan $a-b=4$."
          ],
          "cevap": "$4$"
        },
        {
          "soru": "$\\overline{ab}+\\overline{ba}=55$ olacak biçimde iki basamaklı $\\overline{ab}$ ve $\\overline{ba}$ için $\\overline{ab}$ kaç farklı değer alabilir?",
          "adimlar": [
            "$11(a+b)=55$ ise $a+b=5$.",
            "$(1,4),(2,3),(3,2),(4,1)$ ($b=0$ olamaz): $14,23,32,41$ olmak üzere $4$ değer."
          ],
          "cevap": "$4$"
        },
        {
          "soru": "$\\overline{abc}+\\overline{bca}+\\overline{cab}=999$ ise $a+b+c$ kaçtır?",
          "adimlar": [
            "Toplam $111(a+b+c)$.",
            "$999:111=9$."
          ],
          "cevap": "$9$"
        }
      ],
      "ipuclari": [
        "Toplamda $11$'i, farkta $9$'u, üç sayının dönüşümlü toplamında $111$'i ortak çarpan olarak al; geriye rakam toplamı ya da farkı kalır.",
        "Sayı bulurken $a$ ve $b$ için sınırları yaz: iki sayı da iki basamaklıysa ikisi de $0$ olamaz; rakamlar en çok $9$ olur."
      ],
      "yanilgilar": [
        {
          "id": "toplam-carpani-karisikligi",
          "ad": "Toplamdaki çarpanı yanlış almak",
          "neden": "Toplam $11(a+b)$ yerine başka bir çarpanla (ya da hiçbir çarpanla) düşünülmüş.",
          "hatirlatma": "$\\overline{ab}+\\overline{ba}=11(a+b)$; $11$ çarpanıdır, $a+b$ ise bulunacak rakam toplamıdır."
        },
        {
          "id": "fark-carpani-karisikligi",
          "ad": "Farktaki çarpanı yanlış almak",
          "neden": "Fark $9(a-b)$ yerine $11$ ile bölünmüş ya da çarpanın kendisi sonuç sanılmış.",
          "hatirlatma": "$\\overline{ab}-\\overline{ba}=9(a-b)$; farkı $9$'a bölerek $a-b$ bulunur."
        },
        {
          "id": "ters-cozumleme",
          "ad": "Sayıyı ters yazmak",
          "neden": "Sayı bulunurken rakamlar ters sırada yazılmış (ya da $\\overline{ba}$ ile $\\overline{ab}$ karıştırılmış).",
          "hatirlatma": "İstenen sayı $\\overline{ab}$ ise onlar basamağı $a$, birler basamağı $b$'dir."
        },
        {
          "id": "rakam-bulma-hatasi",
          "ad": "Rakamları bulurken hesap hatası yapmak",
          "neden": "Verilen denklemlerden $a$ ve $b$ yanlış bulunmuş.",
          "hatirlatma": "Önce $a+b$ ve $a-b$ değerlerini yaz, sonra toplayıp çıkararak $a$ ve $b$'yi bul."
        },
        {
          "id": "sonucun-rakamlarini-toplama",
          "ad": "Verilen sayının rakamlarını toplamak",
          "neden": "Toplam ya da fark olarak verilen sayının kendi rakamları toplanıp $a+b$ gibi sonuçlanmış.",
          "hatirlatma": "Verilen sayıyı $11$, $9$ ya da $111$ çarpanına böl; rakamlarını toplamak anlamsızdır."
        },
        {
          "id": "yuvarlama",
          "ad": "Rakam terimini atlayıp yuvarlamak",
          "neden": "Ek rakam terimi hesaba katılmadan bölme sonucu yukarı yuvarlanmış.",
          "hatirlatma": "Ek terim bir rakamsa $11$'in katından küçüktür; bölümün tam kısmını al ve kalanı ek terimle eşleştir."
        },
        {
          "id": "sinir-hatasi",
          "ad": "Rakam sınırlarını yanlış almak",
          "neden": "Rakamların $9$'u geçemeyeceği ya da $a=b$ olabileceği göz ardı edilmiş; seçilebilecek en büyük/en küçük değer yanlış belirlenmiş.",
          "hatirlatma": "Rakamlar $0$-$9$ arasındadır; sınır değerleri tek tek dene."
        },
        {
          "id": "b-sifir-dahil",
          "ad": "Sıfır rakamını yanlışlıkla dahil etmek",
          "neden": "$\\overline{ba}$ de iki basamaklı olmak zorundayken $b=0$ durumu sayılmış.",
          "hatirlatma": "İki sayı da iki basamaklıysa $a\\neq0$ ve $b\\neq0$."
        },
        {
          "id": "cift-sayma",
          "ad": "Sıralı çiftleri aynı saymak",
          "neden": "$(a,b)$ ve $(b,a)$ çiftlerinden biri atlanmış; oysa $\\overline{ab}$ iki farklı sayıdır.",
          "hatirlatma": "$\\overline{17}$ ve $\\overline{71}$ farklı sayılardır; her iki sıra da ayrı sayılır."
        },
        {
          "id": "esitlik-durumunu-atlama",
          "ad": "$a=b$ durumunu atlamak",
          "neden": "Rakamlar eşit olan sayı ($44$ gibi) dikkate alınmamış.",
          "hatirlatma": "Rakamların birbirinden farklı olması istenmediyse $a=b$ olabilir."
        },
        {
          "id": "sifir-basta-dahil",
          "ad": "Baştaki rakamı sıfır almak",
          "neden": "En soldaki rakamın $0$ olduğu durum da sayılmış.",
          "hatirlatma": "En soldaki rakam $0$ olamaz; $a\\geq1$."
        }
      ],
      "sorular": [
        {
          "soru": "$\\overline{ab}$ ve $\\overline{ba}$ iki basamaklı doğal sayılardır. $\\overline{ab}+\\overline{ba}$ toplamı aşağıdakilerden hangisi olabilir?",
          "secenekler": [
            {
              "metin": "$66$"
            },
            {
              "metin": "$60$",
              "yanilgi": "toplam-carpani-karisikligi"
            },
            {
              "metin": "$54$",
              "yanilgi": "toplam-carpani-karisikligi"
            },
            {
              "metin": "$6$",
              "yanilgi": "toplam-carpani-karisikligi"
            }
          ],
          "dogru": 0,
          "cozum": [
            "$\\overline{ab}+\\overline{ba}=(10a+b)+(10b+a)=11a+11b=11(a+b)$; toplam $11$'in katıdır.",
            "Seçenekler arasında $11$'in katı olan tek sayı $66=11\\cdot6$'dır ($a+b=6$)."
          ]
        },
        {
          "soru": "$\\overline{ab}$ ve $\\overline{ba}$ iki basamaklı doğal sayılardır. $\\overline{ab}-\\overline{ba}=54$ olduğuna göre $a-b$ kaçtır?",
          "secenekler": [
            {
              "metin": "$4$",
              "yanilgi": "fark-carpani-karisikligi"
            },
            {
              "metin": "$5$",
              "yanilgi": "fark-carpani-karisikligi"
            },
            {
              "metin": "$6$"
            },
            {
              "metin": "$9$",
              "yanilgi": "fark-carpani-karisikligi"
            }
          ],
          "dogru": 2,
          "cozum": [
            "$\\overline{ab}-\\overline{ba}=(10a+b)-(10b+a)=9a-9b=9(a-b)$.",
            "$9(a-b)=54$ olduğundan $a-b=6$ bulunur."
          ]
        },
        {
          "soru": "$\\overline{abc}$, $\\overline{bca}$ ve $\\overline{cab}$ üç basamaklı doğal sayılardır. $\\overline{abc}+\\overline{bca}+\\overline{cab}=1332$ olduğuna göre $a+b+c$ kaçtır?",
          "secenekler": [
            {
              "metin": "$9$",
              "yanilgi": "sonucun-rakamlarini-toplama"
            },
            {
              "metin": "$111$",
              "yanilgi": "toplam-carpani-karisikligi"
            },
            {
              "metin": "$121$",
              "yanilgi": "toplam-carpani-karisikligi"
            },
            {
              "metin": "$12$"
            }
          ],
          "dogru": 3,
          "cozum": [
            "Her rakam her basamakta bir kez bulunur: toplam $111a+111b+111c=111(a+b+c)$.",
            "$111(a+b+c)=1332$ olduğundan $a+b+c=1332:111=12$."
          ]
        },
        {
          "soru": "$A$ ve $B$ birer rakam, $\\overline{AB}$ ve $\\overline{BA}$ iki basamaklı doğal sayılardır. $\\overline{AB}+\\overline{BA}+A=94$ olduğuna göre $A+B$ kaçtır?",
          "secenekler": [
            {
              "metin": "$8$"
            },
            {
              "metin": "$9$",
              "yanilgi": "yuvarlama"
            },
            {
              "metin": "$10$",
              "yanilgi": "toplam-carpani-karisikligi"
            },
            {
              "metin": "$6$",
              "yanilgi": "rakam-bulma-hatasi"
            }
          ],
          "dogru": 0,
          "cozum": [
            "$\\overline{AB}+\\overline{BA}=11(A+B)$ olduğundan $11(A+B)+A=94$.",
            "$A$ bir rakam ($1\\le A\\le9$) olduğundan $94-A$, $85$ ile $93$ arasındadır ve $11$'in katı olmalıdır. Bu aralıkta $11$'in katı yalnızca $88$'dir; yani $A=6$ ve $11(A+B)=88$, $A+B=8$ ($B=2$)."
          ]
        },
        {
          "soru": "$\\overline{ab}$ ve $\\overline{ba}$ iki basamaklı doğal sayılardır. $\\overline{ab}-\\overline{ba}=63$ ve $a+b=11$ olduğuna göre $\\overline{ab}$ sayısı kaçtır?",
          "secenekler": [
            {
              "metin": "$29$",
              "yanilgi": "ters-cozumleme"
            },
            {
              "metin": "$92$"
            },
            {
              "metin": "$74$",
              "yanilgi": "rakam-bulma-hatasi"
            },
            {
              "metin": "$81$",
              "yanilgi": "rakam-bulma-hatasi"
            }
          ],
          "dogru": 1,
          "cozum": [
            "$9(a-b)=63$ olduğundan $a-b=7$.",
            "$a-b=7$ ve $a+b=11$ denklemlerini toplarsak $2a=18$, $a=9$; $b=2$. Sayı $92$'dir."
          ]
        },
        {
          "soru": "$\\overline{ab}$ ve $\\overline{ba}$ iki basamaklı doğal sayılar olmak üzere $\\overline{ab}+\\overline{ba}$ toplamı en çok kaç olabilir?",
          "secenekler": [
            {
              "metin": "$187$",
              "yanilgi": "sinir-hatasi"
            },
            {
              "metin": "$99$",
              "yanilgi": "sinir-hatasi"
            },
            {
              "metin": "$198$"
            },
            {
              "metin": "$209$",
              "yanilgi": "sinir-hatasi"
            }
          ],
          "dogru": 2,
          "cozum": [
            "Toplam $11(a+b)$ biçimindedir; $a+b$ en çok $9+9=18$ olabilir ($a=b=9$ olabilir).",
            "En büyük toplam $11\\cdot18=198$ bulunur."
          ]
        },
        {
          "soru": "$\\overline{ab}$ ve $\\overline{ba}$ iki basamaklı doğal sayılardır. $\\overline{ab}+\\overline{ba}=110$ olduğuna göre $a+b$ kaçtır?",
          "secenekler": [
            {
              "metin": "$11$",
              "yanilgi": "toplam-carpani-karisikligi"
            },
            {
              "metin": "$2$",
              "yanilgi": "sonucun-rakamlarini-toplama"
            },
            {
              "metin": "$10$"
            },
            {
              "metin": "$110$",
              "yanilgi": "toplam-carpani-karisikligi"
            }
          ],
          "dogru": 2,
          "cozum": [
            "Toplam $11(a+b)$ olduğundan $11(a+b)=110$.",
            "$a+b=110:11=10$ bulunur."
          ]
        },
        {
          "soru": "$x$ ve $y$ birer rakam, $\\overline{xy}$ ve $\\overline{yx}$ iki basamaklı doğal sayılardır. $\\overline{xy}-\\overline{yx}=27$ olduğuna göre $\\overline{xy}$ sayısının en küçük değeri kaçtır?",
          "secenekler": [
            {
              "metin": "$30$",
              "yanilgi": "b-sifir-dahil"
            },
            {
              "metin": "$41$"
            },
            {
              "metin": "$96$",
              "yanilgi": "sinir-hatasi"
            },
            {
              "metin": "$52$",
              "yanilgi": "sinir-hatasi"
            }
          ],
          "dogru": 1,
          "cozum": [
            "$9(x-y)=27$ olduğundan $x-y=3$.",
            "$y\\neq0$ olmalı (çünkü $\\overline{yx}$ iki basamaklı). En küçük sayı için $y=1$, $x=4$ alınır: $41$."
          ]
        },
        {
          "soru": "$\\overline{ab}$ ve $\\overline{ba}$ iki basamaklı doğal sayılardır. $\\overline{ab}+\\overline{ba}=88$ olduğuna göre $\\overline{ab}$ kaç farklı değer alabilir?",
          "secenekler": [
            {
              "metin": "$7$"
            },
            {
              "metin": "$8$",
              "yanilgi": "b-sifir-dahil"
            },
            {
              "metin": "$4$",
              "yanilgi": "cift-sayma"
            },
            {
              "metin": "$6$",
              "yanilgi": "esitlik-durumunu-atlama"
            }
          ],
          "dogru": 0,
          "cozum": [
            "$11(a+b)=88$ olduğundan $a+b=8$. $b=0$ olamaz (çünkü $\\overline{ba}$ iki basamaklı), $a=b$ olabilir.",
            "$(a,b)$: $(1,7),(2,6),(3,5),(4,4),(5,3),(6,2),(7,1)$; yani $17,26,35,44,53,62,71$ olmak üzere $7$ farklı değer."
          ]
        },
        {
          "soru": "$\\overline{ab}$ ve $\\overline{ba}$ iki basamaklı doğal sayılardır. $\\overline{ab}+\\overline{ba}=99$ olduğuna göre $\\overline{ab}$ kaç farklı değer alabilir?",
          "secenekler": [
            {
              "metin": "$9$",
              "yanilgi": "b-sifir-dahil"
            },
            {
              "metin": "$4$",
              "yanilgi": "cift-sayma"
            },
            {
              "metin": "$10$",
              "yanilgi": "sifir-basta-dahil"
            },
            {
              "metin": "$8$"
            }
          ],
          "dogru": 3,
          "cozum": [
            "$11(a+b)=99$ olduğundan $a+b=9$. $b=0$ ve $a=0$ olamaz (iki sayı da iki basamaklı).",
            "$a=1,2,\\dots,8$ için $b=8,7,\\dots,1$: $8$ farklı değer."
          ]
        },
        {
          "soru": "$\\overline{ab}$ ve $\\overline{ba}$ iki basamaklı doğal sayılardır. $\\overline{ab}-\\overline{ba}=45$ olduğuna göre $a+b$ toplamı en çok kaç olabilir?",
          "secenekler": [
            {
              "metin": "$11$",
              "yanilgi": "sinir-hatasi"
            },
            {
              "metin": "$9$",
              "yanilgi": "sinir-hatasi"
            },
            {
              "metin": "$13$"
            },
            {
              "metin": "$7$",
              "yanilgi": "sinir-hatasi"
            }
          ],
          "dogru": 2,
          "cozum": [
            "$9(a-b)=45$ olduğundan $a-b=5$. $b\\geq1$ olmalı.",
            "$(a,b)$ çiftleri $(6,1),(7,2),(8,3),(9,4)$; toplamlar $7,9,11,13$. En büyüğü $13$."
          ]
        }
      ],
      "soruTipleri": []
    },
    {
      "id": "rakam-sayma-problemleri",
      "ad": "Rakam problemlerinde sayma",
      "onkosullar": [
        "rakamlari-yer-degistirme"
      ],
      "ozet": "Rakam problemlerinde önce koşulu rakamlara çevir, sonra rakam sınırlarını yaz: en soldaki rakam $0$ olamaz; her rakam $9$'u geçemez.\nOlası durumları sistemli say: ilk rakamı sabitleyip diğerlerini yaz.\n$\\overline{ab}$ ve $\\overline{ba}$ birlikte iki basamaklıysa $a\\neq0$, $b\\neq0$; yalnız $\\overline{ab}$ isteniyorsa $b=0$ olabilir.\nSıralı çiftler ($\\overline{17}$ ve $\\overline{71}$) farklı sayılardır.",
      "anlatim": [
        {
          "baslik": "Koşulu rakamlara çevir",
          "metin": "Soruda verilen bilgiyi önce rakamların denklemine yaz: toplam, çarpım, fark ya da sıralama koşulu. Sonra çözümleme ile sayının değerini kullan.",
          "ornek": "$\\overline{ab}=4(a+b)$ ise $10a+b=4a+4b$, yani $b=2a$."
        },
        {
          "baslik": "Sınırlar",
          "metin": "Rakamlar $0$ ile $9$ arasındadır; en soldaki rakam $0$ olamaz. Çözümleri bu sınırlar içinde tek tek yazmak, yanlışlıkla fazla ya da eksik saymayı önler.",
          "ornek": "$b=2a$ ve $b\\leq9$ için $a=1,2,3,4$: sayılar $12,24,36,48$."
        },
        {
          "baslik": "Sistemli sayma",
          "metin": "Üç basamaklı sayılarda yüzler basamağını sabitleyip kalan iki rakamın olası durumlarını yaz. Her durumu bir kez say; ters sıralı çiftleri ayrı say.",
          "ornek": "$a+b+c=3$ için $a=1$: $3$ sayı, $a=2$: $2$ sayı, $a=3$: $1$ sayı; toplam $6$."
        },
        {
          "baslik": "En büyük ve en küçük",
          "metin": "En büyük sayıda soldaki rakamları olabildiğince büyük, en küçük sayıda olabildiğince küçük seç; koşulları (çift, farklı rakam vb.) her adımda kontrol et.",
          "ornek": "Rakamları farklı en büyük iki basamaklı çift sayı $98$'dir."
        }
      ],
      "calisilmisOrnekler": [
        {
          "soru": "$\\overline{ab}$ iki basamaklı, $a+b=5$ ise $\\overline{ab}$ kaç farklı değer alabilir?",
          "adimlar": [
            "$a\\geq1$, $b\\geq0$ ve $a+b=5$: $a=1,\\dots,5$.",
            "Sayılar $14,23,32,41,50$; $5$ tane."
          ],
          "cevap": "$5$"
        },
        {
          "soru": "$\\overline{abc}$ üç basamaklı, $a+b+c=1$ ise kaç farklı değer alabilir?",
          "adimlar": [
            "$a\\geq1$ olduğundan $a=1$ ve $b=c=0$.",
            "Tek sayı: $100$."
          ],
          "cevap": "$1$"
        },
        {
          "soru": "Rakamları birbirinden farklı en küçük üç basamaklı doğal sayı kaçtır?",
          "adimlar": [
            "Yüzler basamağı en küçük $1$ olur.",
            "Onlar basamağı $0$, birler basamağı $2$: $102$."
          ],
          "cevap": "$102$"
        },
        {
          "soru": "$\\overline{ab}$ iki basamaklı, $a\\cdot b=0$ ise kaç farklı değer alabilir?",
          "adimlar": [
            "$a\\neq0$ olduğundan $b=0$ olmalı.",
            "$10,20,\\dots,90$: $9$ sayı."
          ],
          "cevap": "$9$"
        }
      ],
      "ipuclari": [
        "Rakamların sınırlarını yaz ($a\\geq1$, her rakam $\\leq9$) ve ilk rakamı sabitleyerek durumları sırayla say.",
        "Soruda hem $\\overline{ab}$ hem $\\overline{ba}$ varsa ikisinin de ilk rakamının $0$ olamayacağını unutma; yalnız $\\overline{ab}$ varsa $b=0$ olabilir."
      ],
      "yanilgilar": [
        {
          "id": "ba-iki-basamakli-sanma",
          "ad": "Sonuncu rakamın sıfır olamayacağını varsaymak",
          "neden": "Yalnızca $\\overline{ab}$ iki basamaklı olması istenirken $b=0$ durumu dışarıda bırakılmış.",
          "hatirlatma": "Yalnız $\\overline{ab}$ iki basamaklıysa $b=0$ olabilir ($70$ gibi); yalnızca $a\\neq0$."
        },
        {
          "id": "sifir-basta-dahil",
          "ad": "Baştaki rakamı sıfır almak",
          "neden": "En soldaki rakamın $0$ olduğu durum da sayılmış.",
          "hatirlatma": "En soldaki rakam $0$ olamaz; $a\\geq1$."
        },
        {
          "id": "cift-sayma",
          "ad": "Sıralı çiftleri aynı saymak",
          "neden": "$(a,b)$ ve $(b,a)$ çiftleri birbirinin yerine sayılmış ya da yarıya indirilmiş.",
          "hatirlatma": "Sayılar rakam sırasına göre ayrı sayılır: $\\overline{16}\\neq\\overline{61}$."
        },
        {
          "id": "sinir-hatasi",
          "ad": "Rakam sınırlarını yanlış almak",
          "neden": "Rakamların $9$'dan büyük olamayacağı ya da toplam rakam koşulunun sınırları unutulmuş.",
          "hatirlatma": "Her rakam $0$ ile $9$ arasındadır; denklemden gelen çözümleri sınırlarla süz."
        },
        {
          "id": "durum-atlama",
          "ad": "Bir durumu atlamak",
          "neden": "Olası durumlardan biri (yüzler basamağı ya da bir rakam kümesi) sayılmamış.",
          "hatirlatma": "İlk rakamı sabitleyip tüm durumları sırayla yaz; hiçbirini atlama."
        },
        {
          "id": "tekrarli-sayma",
          "ad": "Aynı rakamlı dizilişleri fazla saymak",
          "neden": "Aynı rakamların yer değiştirmesiyle oluşan sayılar ayrı sayılmış; oysa aynı rakamlar yer değiştirince sayı değişmez.",
          "hatirlatma": "$1,1,6$ ile $116,161,611$ olmak üzere $3$ sayı yazılır, $3!=6$ değil."
        },
        {
          "id": "sart-atlama",
          "ad": "Koşullardan birini atlamak",
          "neden": "Çift olma ya da rakamların farklı olması koşullarından biri uygulanmamış.",
          "hatirlatma": "Verilen tüm koşulları (çift, farklı rakam, vb.) sayıyı yazarken tek tek uygula."
        },
        {
          "id": "kosul-karistirma",
          "ad": "Koşulu yanlış anlamak",
          "neden": "$a>b$ koşulu yerine $a\\neq b$ ya da başka bir koşul sayılmış.",
          "hatirlatma": "Koşulu rakamlara çevir ve tam olarak onu uygula."
        }
      ],
      "sorular": [
        {
          "soru": "$\\overline{ab}$ iki basamaklı bir doğal sayıdır. $a+b=7$ olduğuna göre $\\overline{ab}$ kaç farklı değer alabilir?",
          "secenekler": [
            {
              "metin": "$6$",
              "yanilgi": "ba-iki-basamakli-sanma"
            },
            {
              "metin": "$7$"
            },
            {
              "metin": "$8$",
              "yanilgi": "sifir-basta-dahil"
            },
            {
              "metin": "$4$",
              "yanilgi": "cift-sayma"
            }
          ],
          "dogru": 1,
          "cozum": [
            "$a\\geq1$, $b\\geq0$ ve $a+b=7$: $a=1,2,\\dots,7$ için $b=6,5,\\dots,0$.",
            "Bu $7$ sayıdır: $16,25,34,43,52,61,70$."
          ]
        },
        {
          "soru": "$\\overline{ab}$ ve $\\overline{ba}$ iki basamaklı doğal sayılardır. $\\overline{ab}+\\overline{ba}=143$ olduğuna göre $\\overline{ab}$ kaç farklı değer alabilir?",
          "secenekler": [
            {
              "metin": "$7$",
              "yanilgi": "sinir-hatasi"
            },
            {
              "metin": "$12$",
              "yanilgi": "sinir-hatasi"
            },
            {
              "metin": "$6$"
            },
            {
              "metin": "$3$",
              "yanilgi": "cift-sayma"
            }
          ],
          "dogru": 2,
          "cozum": [
            "$11(a+b)=143$ olduğundan $a+b=13$. Rakamlar en çok $9$ olduğundan $a\\geq4$ ve $b\\geq4$.",
            "$(a,b)$: $(4,9),(5,8),(6,7),(7,6),(8,5),(9,4)$; yani $6$ farklı sayı."
          ]
        },
        {
          "soru": "$\\overline{ab}$ iki basamaklı bir doğal sayıdır. $\\overline{ab}=4(a+b)$ olduğuna göre $\\overline{ab}$ kaç farklı değer alabilir?",
          "secenekler": [
            {
              "metin": "$5$",
              "yanilgi": "sinir-hatasi"
            },
            {
              "metin": "$9$",
              "yanilgi": "sinir-hatasi"
            },
            {
              "metin": "$4$"
            },
            {
              "metin": "$10$",
              "yanilgi": "sinir-hatasi"
            }
          ],
          "dogru": 2,
          "cozum": [
            "$10a+b=4a+4b$ ise $6a=3b$, yani $b=2a$.",
            "$b\\leq9$ olduğundan $a=1,2,3,4$: sayılar $12,24,36,48$; $4$ tane."
          ]
        },
        {
          "soru": "$\\overline{abc}$ üç basamaklı bir doğal sayıdır. $a+b+c=3$ olduğuna göre $\\overline{abc}$ kaç farklı değer alabilir?",
          "secenekler": [
            {
              "metin": "$10$",
              "yanilgi": "sifir-basta-dahil"
            },
            {
              "metin": "$6$"
            },
            {
              "metin": "$3$",
              "yanilgi": "durum-atlama"
            },
            {
              "metin": "$5$",
              "yanilgi": "durum-atlama"
            }
          ],
          "dogru": 1,
          "cozum": [
            "$a\\geq1$. $a=1$ için $b+c=2$: $3$ sayı ($102,111,120$). $a=2$ için $b+c=1$: $2$ sayı ($201,210$). $a=3$ için $b+c=0$: $1$ sayı ($300$).",
            "Toplam $3+2+1=6$."
          ]
        },
        {
          "soru": "Rakamları birbirinden farklı olan en büyük iki basamaklı çift doğal sayı kaçtır?",
          "secenekler": [
            {
              "metin": "$98$"
            },
            {
              "metin": "$99$",
              "yanilgi": "sart-atlama"
            },
            {
              "metin": "$88$",
              "yanilgi": "sart-atlama"
            },
            {
              "metin": "$89$",
              "yanilgi": "sart-atlama"
            }
          ],
          "dogru": 0,
          "cozum": [
            "Sayı çift olmalı: birler basamağı çift rakam. Rakamlar farklı olmalı.",
            "Onlar basamağı en büyük $9$; birler basamağı $9$'dan farklı en büyük çift rakam $8$. Sayı $98$."
          ]
        },
        {
          "soru": "$\\overline{ab}$ iki basamaklı bir doğal sayıdır. $a+b=10$ olduğuna göre $\\overline{ab}$ kaç farklı değer alabilir?",
          "secenekler": [
            {
              "metin": "$10$",
              "yanilgi": "sinir-hatasi"
            },
            {
              "metin": "$8$",
              "yanilgi": "sinir-hatasi"
            },
            {
              "metin": "$11$",
              "yanilgi": "sinir-hatasi"
            },
            {
              "metin": "$9$"
            }
          ],
          "dogru": 3,
          "cozum": [
            "$a+b=10$ ve rakamlar en çok $9$: $a\\geq1$ ve $b\\leq9$, yani $a=1,\\dots,9$.",
            "Sayılar $19,28,37,46,55,64,73,82,91$; $9$ tane."
          ]
        },
        {
          "soru": "$\\overline{abc}$ üç basamaklı bir doğal sayıdır. $a\\cdot b\\cdot c=6$ olduğuna göre $\\overline{abc}$ kaç farklı değer alabilir?",
          "secenekler": [
            {
              "metin": "$6$",
              "yanilgi": "durum-atlama"
            },
            {
              "metin": "$3$",
              "yanilgi": "durum-atlama"
            },
            {
              "metin": "$9$"
            },
            {
              "metin": "$12$",
              "yanilgi": "tekrarli-sayma"
            }
          ],
          "dogru": 2,
          "cozum": [
            "Çarpım $6$ ise rakamlar $1,2,3$ ya da $1,1,6$ olur ($0$ olamaz).",
            "$1,2,3$ ile $3!=6$ sayı, $1,1,6$ ile $3$ sayı yazılır. Toplam $6+3=9$."
          ]
        },
        {
          "soru": "$\\overline{abc}$ üç basamaklı bir doğal sayıdır. $a+b+c=2$ olduğuna göre $\\overline{abc}$ kaç farklı değer alabilir?",
          "secenekler": [
            {
              "metin": "$3$"
            },
            {
              "metin": "$6$",
              "yanilgi": "sifir-basta-dahil"
            },
            {
              "metin": "$2$",
              "yanilgi": "durum-atlama"
            },
            {
              "metin": "$1$",
              "yanilgi": "durum-atlama"
            }
          ],
          "dogru": 0,
          "cozum": [
            "$a\\geq1$. $a=1$ için $b+c=1$: $2$ sayı ($101,110$). $a=2$ için $b=c=0$: $1$ sayı ($200$).",
            "Toplam $3$."
          ]
        },
        {
          "soru": "$\\overline{ab}$ iki basamaklı bir doğal sayıdır. Rakamları birbirinden farklı olan kaç tane çift $\\overline{ab}$ sayısı vardır?",
          "secenekler": [
            {
              "metin": "$45$",
              "yanilgi": "sart-atlama"
            },
            {
              "metin": "$32$",
              "yanilgi": "durum-atlama"
            },
            {
              "metin": "$50$",
              "yanilgi": "sifir-basta-dahil"
            },
            {
              "metin": "$41$"
            }
          ],
          "dogru": 3,
          "cozum": [
            "Birler basamağı $b\\in\\{0,2,4,6,8\\}$. $b=0$ için $a$ $9$ değer alır ($1,\\dots,9$).",
            "$b=2,4,6,8$ için $a\\neq b$ ve $a\\geq1$ olduğundan $8$ değer: $4\\cdot8=32$. Toplam $9+32=41$."
          ]
        },
        {
          "soru": "$\\overline{ab}$ iki basamaklı bir doğal sayıdır. $a>b$ olduğuna göre $\\overline{ab}$ kaç farklı değer alabilir?",
          "secenekler": [
            {
              "metin": "$36$",
              "yanilgi": "durum-atlama"
            },
            {
              "metin": "$45$"
            },
            {
              "metin": "$81$",
              "yanilgi": "kosul-karistirma"
            },
            {
              "metin": "$54$",
              "yanilgi": "kosul-karistirma"
            }
          ],
          "dogru": 1,
          "cozum": [
            "$a=1$ için $b=0$ ($1$ sayı), $a=2$ için $b=0,1$ ($2$ sayı), ..., $a=9$ için $9$ sayı.",
            "Toplam $1+2+\\dots+9=45$."
          ]
        },
        {
          "soru": "$\\overline{ab}$ iki basamaklı bir doğal sayıdır. $a\\cdot b=0$ olduğuna göre $\\overline{ab}$ kaç farklı değer alabilir?",
          "secenekler": [
            {
              "metin": "$10$",
              "yanilgi": "sifir-basta-dahil"
            },
            {
              "metin": "$9$"
            },
            {
              "metin": "$18$",
              "yanilgi": "sifir-basta-dahil"
            },
            {
              "metin": "$19$",
              "yanilgi": "sifir-basta-dahil"
            }
          ],
          "dogru": 1,
          "cozum": [
            "$a\\neq0$ olduğundan çarpımın $0$ olması için $b=0$ olmalı.",
            "$a=1,\\dots,9$: $10,20,\\dots,90$; $9$ sayı."
          ]
        }
      ],
      "soruTipleri": []
    },
    {
      "id": "bolme-algoritmasi",
      "ad": "Bölme işlemi ve bölme algoritması",
      "onkosullar": [
        "tam-sayilar-toplama-cikarma",
        "carpma-bolme-isaret-kurali"
      ],
      "ozet": "Bölme eşitliği: bölünen $=$ bölen $\\cdot$ bölüm $+$ kalan, yani $A=B\\cdot C+K$ ($B\\neq0$).\nKalan her zaman bölenden küçüktür: $0\\leq K<B$; en büyük kalan $B-1$'dir.\n$K=0$ ise $A$, $B$'ye tam bölünür.\nBölünen bulunurken kalan unutulmaz; bölen ya da bölüm bulunurken önce kalan çıkarılır.",
      "anlatim": [
        {
          "baslik": "Bölme eşitliği",
          "metin": "Bir bölme işleminde bölünen $A$, bölen $B$, bölüm $C$ ve kalan $K$ olsun. Bu dört sayı arasında $A=B\\cdot C+K$ eşitliği vardır. Bölüneni bulmak için bölen ile bölümü çarpar, kalanı ekleriz.",
          "ornek": "$94$ sayısı $15$'e bölünürse bölüm $6$, kalan $4$: $94=15\\cdot6+4$."
        },
        {
          "baslik": "Kalanın sınırı",
          "metin": "Kalan negatif olamaz ve bölenden küçüktür: $0\\leq K<B$. Bu yüzden $9$ ile bölmede en büyük kalan $8$'dir. Kalan $0$ ise bölme tam yapılır.",
          "ornek": "$17=5\\cdot3+2$ geçerli bir bölme eşitliğidir ($2<5$); $17=5\\cdot2+7$ geçerli değildir ($7>5$)."
        },
        {
          "baslik": "Bilinmeyeni bulmak",
          "metin": "Eşitlikten istenen sayıyı çözeriz: bölümü bulmak için $(A-K):B$, böleni bulmak için $(A-K):C$ yaparız. Kalanı çıkarmayı unutmayız; çünkü kalan, bölen ile bölümün çarpımına dahil değildir.",
          "ornek": "$A=59$, $C=6$, $K=5$ ise $B=(59-5):6=9$."
        },
        {
          "baslik": "Zincir bölmeler",
          "metin": "Bir bölmenin bölümü başka bir bölmenin bölüneni olabilir. Eşitlikleri yazıp içteki ifadeyi dıştakine yerleştiririz; parantezi açarken her terim çarpılır.",
          "ornek": "$A=7B+2$ ve $B=4C+1$ ise $A=7(4C+1)+2=28C+9$."
        }
      ],
      "calisilmisOrnekler": [
        {
          "soru": "Bir bölme işleminde bölünen $94$, bölen $15$, kalan $4$'tür. Bölüm kaçtır?",
          "adimlar": [
            "$94=15\\cdot C+4$ olduğundan $15C=90$.",
            "$C=6$."
          ],
          "cevap": "$6$"
        },
        {
          "soru": "$15$ ile bölme işleminde kalan en çok kaç olabilir?",
          "adimlar": [
            "Kalan bölenden küçük olmalı: $K<15$.",
            "En büyük kalan $14$."
          ],
          "cevap": "$14$"
        },
        {
          "soru": "Bir sayı $7$'ye bölündüğünde bölüm $9$ olduğuna göre sayı en çok kaç olabilir?",
          "adimlar": [
            "Sayı $7\\cdot9+K=63+K$ ve $K\\leq6$.",
            "En büyük değer $63+6=69$."
          ],
          "cevap": "$69$"
        },
        {
          "soru": "$A=4B+3$ ve $B=3C+2$ ise $A$ sayısının $C$ türünden değeri nedir?",
          "adimlar": [
            "$B$'yi yerine yazalım: $A=4(3C+2)+3$.",
            "Parantezi açalım: $12C+8+3=12C+11$."
          ],
          "cevap": "$12C+11$"
        }
      ],
      "ipuclari": [
        "Bölme eşitliğini her zaman yaz: bölünen $=$ bölen $\\cdot$ bölüm $+$ kalan. İstediğin sayıyı bu eşitlikten çöz.",
        "Kalan bölenden küçük olmalı; en büyük ya da en küçük değer sorulduğunda $K=B-1$ ve $K=0$ sınır değerlerine bak."
      ],
      "yanilgilar": [
        {
          "id": "kalani-unutma",
          "ad": "Bölüneni bulurken kalanı eklememek",
          "neden": "Bölünen yalnızca bölen ile bölümün çarpımı olarak bulunmuş; kalan eklenmemiş.",
          "hatirlatma": "Bölünen $=$ bölen $\\cdot$ bölüm $+$ kalan. Kalan unutulmaz."
        },
        {
          "id": "kalani-yanlis-kullanma",
          "ad": "Kalanı yanlış işleme sokmak",
          "neden": "Kalan çıkarılacakken eklenmiş, eklenecekken çıkarılmış ya da bölünenden çıkarılmadan bölme yapılmış.",
          "hatirlatma": "Bölen ya da bölümü bulurken önce kalanı çıkar: $(A-K):C$ ya da $(A-K):B$."
        },
        {
          "id": "yukari-yuvarlama",
          "ad": "Bölmeyi yukarı yuvarlamak",
          "neden": "Bölme tam çıkmadığında bölüm bir fazla alınmış.",
          "hatirlatma": "Kalanlı bölmede bölüm, tam kısımdır; kalan ayrıca yazılır. $100:12$ için bölüm $8$, kalan $4$."
        },
        {
          "id": "islem-karistirma",
          "ad": "Çarpma yerine toplama yapmak",
          "neden": "Bölünen bulunurken bölen, bölüm ve kalan çarpılmak yerine toplanmış.",
          "hatirlatma": "Bölen ile bölüm çarpılır, sonra kalan eklenir."
        },
        {
          "id": "kalan-sinir-hatasi",
          "ad": "Kalanın bölenden küçük olduğunu unutmak",
          "neden": "Kalan bölenden büyük ya da ona eşit alınmış.",
          "hatirlatma": "$0\\leq K<B$: kalan bölenin kendisine eşit olamaz; en büyük kalan $B-1$'dir."
        },
        {
          "id": "sonraki-deger-secme",
          "ad": "İlk uygun değer yerine sonrakini seçmek",
          "neden": "Koşulu sağlayan en küçük sayı yerine bir sonraki uygun sayı alınmış.",
          "hatirlatma": "$12k+5$ biçiminde $k$'yı sırayla dene; koşulu (iki basamaklı) sağlayan ilk değer istenir."
        },
        {
          "id": "gecerli-esitligi-reddetme",
          "ad": "Geçerli bir bölme eşitliğini geçersiz sanmak",
          "neden": "Kalanı bölenden küçük olan geçerli bir bölme eşitliği yanlış sanılmış.",
          "hatirlatma": "Bir eşitliğin bölme eşitliği olması için kalan $0$ ile bölen arasında ($K<B$) olmalıdır; kalan koşula uyuyorsa eşitlik geçerlidir."
        },
        {
          "id": "en-kucuk-secme",
          "ad": "En büyük değer yerine en küçük değeri almak",
          "neden": "Kalan en büyük değeri ($B-1$) yerine en küçük değeri ($0$) ya da başka bir değer alınmış.",
          "hatirlatma": "\"En çok\" için kalanı $B-1$ al; \"en az\" için $0$ al ve koşulları kontrol et."
        },
        {
          "id": "kalan-bolumle-karistirma",
          "ad": "Kalanı bölümle karıştırmak",
          "neden": "Kalan yerine bölüm ya da başka bir değer kullanılmış.",
          "hatirlatma": "Kalan, bölenden küçük olan artık sayıdır; bölüm ise tam bölünen kısımdır."
        },
        {
          "id": "kalani-carpmama",
          "ad": "İç bölmenin kalanını dış bölenle çarpmamak",
          "neden": "Zincir bölmede parantez açılırken kalan, dış bölenle çarpılmamış.",
          "hatirlatma": "$6(5C+3)+1$ ifadesinde $3$ da $6$ ile çarpılır: $30C+18+1$."
        },
        {
          "id": "son-kalani-unutma",
          "ad": "Son kalanı eklemeyi unutmak",
          "neden": "Dış bölmenin kalanı ($+1$) sonuca eklenmemiş.",
          "hatirlatma": "Her iki bölmenin kalanı da eşitliğe girer: $A=6B+1$."
        },
        {
          "id": "kalip-karistirma",
          "ad": "Kalıbın çarpanını yanlış hatırlamak",
          "neden": "Rakam grubunun kaç kez tekrarlandığı yanlış sayılmış; dört basamaklı kalıbın çarpanı ($101$) ya da başka bir kalıbın çarpanı ($1001$) kullanılmış, sıfır sayısı yanlış yazılmış.",
          "hatirlatma": "$\\overline{abab}=101\\cdot\\overline{ab}$, $\\overline{ababab}=10101\\cdot\\overline{ab}$."
        },
        {
          "id": "rakam-bulma-hatasi",
          "ad": "Rakamları bulurken hata yapmak",
          "neden": "Rakamlar yanlış bulunmuş ya da istenen toplam yerine tek rakam yazılmış.",
          "hatirlatma": "Bulduğun rakamları bölme eşitliğinde yerine koyup doğrula."
        },
        {
          "id": "basamak-sartini-atlama",
          "ad": "Basamak koşulunu atlamak",
          "neden": "Sayının iki basamaklı olması koşulu uygulanmamış.",
          "hatirlatma": "Tüm koşulları (iki basamaklı, çift vb.) sonuca bakmadan önce yaz."
        }
      ],
      "sorular": [
        {
          "soru": "Bir bölme işleminde bölünen $100$, bölen $12$ ve kalan $4$'tür. Bölüm kaçtır?",
          "secenekler": [
            {
              "metin": "$9$",
              "yanilgi": "yukari-yuvarlama"
            },
            {
              "metin": "$96$",
              "yanilgi": "kalani-yanlis-kullanma"
            },
            {
              "metin": "$104$",
              "yanilgi": "kalani-yanlis-kullanma"
            },
            {
              "metin": "$8$"
            }
          ],
          "dogru": 3,
          "cozum": [
            "Bölme eşitliği: bölünen $=$ bölen $\\cdot$ bölüm $+$ kalan; $100=12\\cdot C+4$.",
            "$12\\cdot C=96$ olduğundan $C=8$."
          ]
        },
        {
          "soru": "Bir bölme işleminde bölen $7$, bölüm $12$ ve kalan $5$'tir. Bölünen kaçtır?",
          "secenekler": [
            {
              "metin": "$84$",
              "yanilgi": "kalani-unutma"
            },
            {
              "metin": "$89$"
            },
            {
              "metin": "$79$",
              "yanilgi": "kalani-yanlis-kullanma"
            },
            {
              "metin": "$24$",
              "yanilgi": "islem-karistirma"
            }
          ],
          "dogru": 1,
          "cozum": [
            "Bölünen $=$ bölen $\\cdot$ bölüm $+$ kalan.",
            "$7\\cdot12+5=84+5=89$."
          ]
        },
        {
          "soru": "$9$ ile bölme işleminde kalan en çok kaç olabilir?",
          "secenekler": [
            {
              "metin": "$9$",
              "yanilgi": "kalan-sinir-hatasi"
            },
            {
              "metin": "$8$"
            },
            {
              "metin": "$10$",
              "yanilgi": "kalan-sinir-hatasi"
            },
            {
              "metin": "$0$",
              "yanilgi": "en-kucuk-secme"
            }
          ],
          "dogru": 1,
          "cozum": [
            "Kalan her zaman bölenden küçüktür: $0\\leq K<9$.",
            "En büyük kalan $9-1=8$ olur."
          ]
        },
        {
          "soru": "Bir bölme işleminde bölünen $47$, bölüm $5$ ve kalan $2$'dir. Bölen kaçtır?",
          "secenekler": [
            {
              "metin": "$10$",
              "yanilgi": "yukari-yuvarlama"
            },
            {
              "metin": "$45$",
              "yanilgi": "kalani-yanlis-kullanma"
            },
            {
              "metin": "$49$",
              "yanilgi": "kalani-yanlis-kullanma"
            },
            {
              "metin": "$9$"
            }
          ],
          "dogru": 3,
          "cozum": [
            "$47=B\\cdot5+2$ olduğundan $B\\cdot5=45$.",
            "$B=45:5=9$ bulunur. Kalan ($2$) bölenden ($9$) küçük olduğundan uygundur."
          ]
        },
        {
          "soru": "$A$ doğal sayısı $13$'e bölündüğünde bölüm $6$ olduğuna göre $A$ en çok kaç olabilir?",
          "secenekler": [
            {
              "metin": "$90$"
            },
            {
              "metin": "$78$",
              "yanilgi": "en-kucuk-secme"
            },
            {
              "metin": "$91$",
              "yanilgi": "kalan-sinir-hatasi"
            },
            {
              "metin": "$84$",
              "yanilgi": "kalan-bolumle-karistirma"
            }
          ],
          "dogru": 0,
          "cozum": [
            "$A=13\\cdot6+K$ ve $0\\leq K<13$.",
            "En büyük kalan $12$ olduğundan $A=78+12=90$."
          ]
        },
        {
          "soru": "Bir bölme işleminde bölen $8$'dir ve bölüm kalana eşittir. Bölünen en çok kaç olabilir?",
          "secenekler": [
            {
              "metin": "$72$",
              "yanilgi": "kalan-sinir-hatasi"
            },
            {
              "metin": "$54$",
              "yanilgi": "en-kucuk-secme"
            },
            {
              "metin": "$63$"
            },
            {
              "metin": "$56$",
              "yanilgi": "kalani-unutma"
            }
          ],
          "dogru": 2,
          "cozum": [
            "Bölüm ile kalan eşit olsun ($q$). Bölünen $8q+q=9q$ ve kalan bölenden küçük: $q\\leq7$.",
            "En büyük değer $q=7$ için $9\\cdot7=63$."
          ]
        },
        {
          "soru": "$A$ sayısı $6$'ya bölündüğünde bölüm $B$, kalan $1$; $B$ sayısı $5$'e bölündüğünde bölüm $C$, kalan $3$'tür. $A$ sayısının $C$ türünden değeri hangisidir?",
          "secenekler": [
            {
              "metin": "$30C+4$",
              "yanilgi": "kalani-carpmama"
            },
            {
              "metin": "$11C+4$",
              "yanilgi": "islem-karistirma"
            },
            {
              "metin": "$30C+18$",
              "yanilgi": "son-kalani-unutma"
            },
            {
              "metin": "$30C+19$"
            }
          ],
          "dogru": 3,
          "cozum": [
            "$A=6B+1$ ve $B=5C+3$.",
            "İkinciyi birinciye yazalım: $A=6(5C+3)+1=30C+18+1=30C+19$."
          ]
        },
        {
          "soru": "$\\overline{ababab}$ altı basamaklı sayısı $\\overline{ab}$ iki basamaklı sayısına bölünürse bölüm kaçtır?",
          "secenekler": [
            {
              "metin": "$10101$"
            },
            {
              "metin": "$101$",
              "yanilgi": "kalip-karistirma"
            },
            {
              "metin": "$1001$",
              "yanilgi": "kalip-karistirma"
            },
            {
              "metin": "$10001$",
              "yanilgi": "kalip-karistirma"
            }
          ],
          "dogru": 0,
          "cozum": [
            "$\\overline{ababab}=\\overline{ab}\\cdot10000+\\overline{ab}\\cdot100+\\overline{ab}=\\overline{ab}\\cdot(10000+100+1)$.",
            "Bölüm $10101$, kalan $0$ olur."
          ]
        },
        {
          "soru": "$\\overline{AB}$ ve $\\overline{BA}$ iki basamaklı sayılardır. $\\overline{AB}$ sayısı $\\overline{BA}$ sayısına bölündüğünde bölüm $2$, kalan $7$ olduğuna göre $A+B$ kaçtır?",
          "secenekler": [
            {
              "metin": "$8$",
              "yanilgi": "rakam-bulma-hatasi"
            },
            {
              "metin": "$11$"
            },
            {
              "metin": "$3$",
              "yanilgi": "rakam-bulma-hatasi"
            },
            {
              "metin": "$24$",
              "yanilgi": "rakam-bulma-hatasi"
            }
          ],
          "dogru": 1,
          "cozum": [
            "Bölme eşitliği: $10A+B=2(10B+A)+7$, yani $8A=19B+7$.",
            "Rakamları deneyerek $A=8$, $B=3$ bulunur ($83=2\\cdot38+7$). $A+B=11$."
          ]
        },
        {
          "soru": "$12$ ile bölümünden kalan $5$ olan en küçük iki basamaklı doğal sayı kaçtır?",
          "secenekler": [
            {
              "metin": "$5$",
              "yanilgi": "basamak-sartini-atlama"
            },
            {
              "metin": "$29$",
              "yanilgi": "sonraki-deger-secme"
            },
            {
              "metin": "$17$"
            },
            {
              "metin": "$12$",
              "yanilgi": "kalani-yanlis-kullanma"
            }
          ],
          "dogru": 2,
          "cozum": [
            "Sayı $12k+5$ biçimindedir.",
            "$k=0$ için $5$ (bir basamaklı), $k=1$ için $17$ (ilk iki basamaklı değer)."
          ]
        },
        {
          "soru": "Aşağıdakilerden hangisi doğal sayılarda bir bölme işleminin bölme eşitliği olarak yazılamaz?",
          "secenekler": [
            {
              "metin": "$37=6\\cdot6+1$",
              "yanilgi": "gecerli-esitligi-reddetme"
            },
            {
              "metin": "$37=7\\cdot5+2$",
              "yanilgi": "gecerli-esitligi-reddetme"
            },
            {
              "metin": "$37=6\\cdot5+7$"
            },
            {
              "metin": "$37=9\\cdot4+1$",
              "yanilgi": "gecerli-esitligi-reddetme"
            }
          ],
          "dogru": 2,
          "cozum": [
            "Bir bölme eşitliğinde kalan bölenden küçük olmalıdır.",
            "$37=6\\cdot5+7$ ifadesinde kalan $7$, bölen $6$'dan büyüktür; bu yüzden bölme eşitliği değildir. Diğerlerinde kalan bölenden küçüktür."
          ]
        }
      ],
      "soruTipleri": []
    },
    {
      "id": "kalan-islemleri",
      "ad": "Kalanlarla toplama, çarpma ve kuvvet",
      "onkosullar": [
        "bolme-algoritmasi"
      ],
      "ozet": "Bölenler aynıysa kalanlarla işlem yapılabilir: $K$ ve $L$'nin $m$ ile bölümünden kalanlar $a$ ve $b$ ise $K+L$, $K-L$, $K\\cdot L$ ve $K^n$ için kalanlar sırasıyla $a+b$, $a-b$, $a\\cdot b$ ve $a^n$ sayılarının $m$ ile bölümünden kalandır.\nBulunan değer $m$'den büyükse tekrar $m$ ile bölünür; negatifse $m$'nin katı eklenip pozitif yapılır.\nKatsayılar ve sabit terimler de kalanla işlenir.",
      "anlatim": [
        {
          "baslik": "Kalanlarla işlem",
          "metin": "$K=mp+a$ ve $L=mq+b$ biçimindeki sayılarda $m$'nin katları işlemi etkilemez. Bu yüzden toplamda, çarpımda ve kuvvette yalnızca kalanları işleme sokarız; en sonda sonucun $m$ ile bölümünden kalanı alırız.",
          "ornek": "$K$ ve $L$'nin $8$ ile bölümünden kalanlar $6$ ve $5$ ise $K+L$'nin kalanı $6+5=11$'in kalanı olan $3$'tür."
        },
        {
          "baslik": "Çarpım ve kuvvet",
          "metin": "Çarpımda kalanlar çarpılır, kuvvette kalanın kuvveti alınır; ardından $m$ ile bölümünden kalan bulunur. Kuvvette üs ile kalan çarpılmaz: $K^n$ için $a^n$ hesaplanır.",
          "ornek": "$K$'nin $7$ ile kalanı $4$ ise $K^2$ için $4^2=16$, $16=7\\cdot2+2$; kalan $2$."
        },
        {
          "baslik": "Çıkarma ve negatif kalan",
          "metin": "Fark negatif çıkarsa kalan olamaz; bölenin katını ekleyerek ilk kez pozitif yaparız. Kalan her zaman $0$ ile $m-1$ arasındadır.",
          "ornek": "$2-7=-5$ ise $8$ ile bölümünden kalan $-5+8=3$."
        },
        {
          "baslik": "İfadelerde katsayılar",
          "metin": "$2K+3L$ gibi ifadelerde katsayılar da kalanla çarpılır: $2a+3b$ hesaplanır ve $m$ ile bölümünden kalan alınır. Sabit terimler olduğu gibi eklenir.",
          "ornek": "$K$'nin $5$ ile kalanı $3$ ise $2K+1$ için $2\\cdot3+1=7$ ve $7$'nin $5$ ile kalanı $2$."
        }
      ],
      "calisilmisOrnekler": [
        {
          "soru": "$K$ ve $L$ sayılarının $5$ ile bölümünden kalanlar $3$ ve $4$'tür. $K+L$ sayısının $5$ ile bölümünden kalan kaçtır?",
          "adimlar": [
            "Kalanları toplayalım: $3+4=7$.",
            "$7$'yi $5$ ile bölünce kalan $2$."
          ],
          "cevap": "$2$"
        },
        {
          "soru": "$K$ ve $L$ sayılarının $8$ ile bölümünden kalanlar $3$ ve $6$'dır. $K\\cdot L$ sayısının $8$ ile bölümünden kalan kaçtır?",
          "adimlar": [
            "Kalanları çarpalım: $3\\cdot6=18$.",
            "$18=8\\cdot2+2$; kalan $2$."
          ],
          "cevap": "$2$"
        },
        {
          "soru": "$K$ sayısının $6$ ile bölümünden kalan $2$ ise $K^3$ sayısının $6$ ile bölümünden kalan kaçtır?",
          "adimlar": [
            "$2^3=8$.",
            "$8=6\\cdot1+2$; kalan $2$."
          ],
          "cevap": "$2$"
        },
        {
          "soru": "$K$ ve $L$ sayılarının $9$ ile bölümünden kalanlar $2$ ve $5$'tir. $K-L$ sayısı (bir doğal sayı olmak üzere) $9$ ile bölünürse kalan kaçtır?",
          "adimlar": [
            "$2-5=-3$ negatif.",
            "$-3+9=6$; kalan $6$."
          ],
          "cevap": "$6$"
        }
      ],
      "ipuclari": [
        "Önce kalanlarla işlemi yap, sonra bulduğun sayıyı bölenle böl ve kalanı al; negatifse bölenin katını ekle.",
        "Kuvvette üs ile kalan çarpılmaz; kalanın kuvvetini al. Katsayılı ifadelerde katsayıyı kalanla çarp."
      ],
      "yanilgilar": [
        {
          "id": "kalan-indirgememe",
          "ad": "Bulunan değeri tekrar bölmemek",
          "neden": "Kalanlarla yapılan işlemin sonucu bölenden büyük çıktığı halde kalan olarak yazılmış.",
          "hatirlatma": "Kalan bölenden küçük olmalı: $9$, $7$ ile bölününce kalan $2$ olur."
        },
        {
          "id": "islem-karistirma",
          "ad": "İşlemi karıştırmak",
          "neden": "Toplama yerine çarpma (ya da çarpma yerine toplama) yapılmış.",
          "hatirlatma": "İfadede hangi işlem varsa kalanlara da o işlem uygulanır."
        },
        {
          "id": "negatif-kalan",
          "ad": "Negatif sonucu kalan olarak yazmak",
          "neden": "Fark negatif çıkmış ve kalan olarak negatif sayı ya da mutlak değeri yazılmış.",
          "hatirlatma": "Kalan negatif olamaz; bölenin katını ekle: $-3+7=4$."
        },
        {
          "id": "sira-hatasi",
          "ad": "Çıkarmada sırayı ters almak",
          "neden": "Çıkarma ters sırada yapılmış.",
          "hatirlatma": "$a-b$ ile $b-a$ aynı değildir; ifadedeki sırayı koru."
        },
        {
          "id": "us-yerine-carpma",
          "ad": "Üssü kalanla çarpmak",
          "neden": "$K^n$ için $a^n$ yerine $n\\cdot a$ hesaplanmış.",
          "hatirlatma": "$K^n$'in kalanı için $a^n$ hesaplanır: $8^2=64$, $8\\cdot2=16$ değil."
        },
        {
          "id": "us-almayi-atlama",
          "ad": "Üssü almayı unutmak",
          "neden": "Üs hesaba katılmadan yalnızca kalan yazılmış.",
          "hatirlatma": "$K^2$ için kalanın karesi alınır."
        },
        {
          "id": "katsayiyi-atlama",
          "ad": "Katsayıyı hesaba katmamak",
          "neden": "$2K$ ve $3L$ ifadelerindeki katsayılar kalanla çarpılmamış.",
          "hatirlatma": "$2K+3L$ için $2a+3b$ hesaplanır."
        },
        {
          "id": "sabiti-unutma",
          "ad": "Sabit terimi unutmak",
          "neden": "İfadedeki $+1$ gibi sabit terim eklenmemiş.",
          "hatirlatma": "Sabit terimler de kalan hesabına girer: $2a+1$."
        },
        {
          "id": "kalani-yanlis-kullanma",
          "ad": "Kalanı yanlış işleme sokmak",
          "neden": "İstenen kalana ulaşmak için bölenin katına yanlış değer eklenmiş ya da kalan çıkarılmış.",
          "hatirlatma": "$13k+5$ biçimindeki sayılarda $k$ değerini deneyerek ilk uygun sayıyı bul."
        },
        {
          "id": "kalan-sinir-hatasi",
          "ad": "Sınır koşulunu atlamak",
          "neden": "Sayının üç basamaklı olması ya da kalanın bölenden küçük olması koşulu uygulanmamış.",
          "hatirlatma": "Üç basamaklı en küçük sayı $100$'dür; kalan koşulunu sağlayan ilk sayıyı bul."
        },
        {
          "id": "en-kucuk-secme",
          "ad": "Sonraki değeri seçmek",
          "neden": "Koşulu sağlayan ilk sayı yerine daha sonraki bir değer alınmış.",
          "hatirlatma": "En küçük değer için $100$'den başlayarak ilk uygun sayıyı bul."
        }
      ],
      "sorular": [
        {
          "soru": "$K$ sayısının $7$ ile bölümünden kalan $5$, $L$ sayısının $7$ ile bölümünden kalan $4$'tür. $K+L$ sayısının $7$ ile bölümünden kalan kaçtır?",
          "secenekler": [
            {
              "metin": "$2$"
            },
            {
              "metin": "$9$",
              "yanilgi": "kalan-indirgememe"
            },
            {
              "metin": "$1$",
              "yanilgi": "islem-karistirma"
            },
            {
              "metin": "$20$",
              "yanilgi": "islem-karistirma"
            }
          ],
          "dogru": 0,
          "cozum": [
            "$K$'nin kalanı $5$, $L$'nin kalanı $4$ olduğundan işlem kalanlarla yapılabilir: $(5)+(4)=9$.",
            "Bulunan değer bölenden büyük; tekrar $7$ ile bölüp kalanı alırız: kalan $2$."
          ]
        },
        {
          "soru": "$K$ sayısının $7$ ile bölümünden kalan $3$, $L$ sayısının $7$ ile bölümünden kalan $6$'dır. $K-L$ sayısı (bir doğal sayı olmak üzere) $7$ ile bölündüğünde kalan kaçtır?",
          "secenekler": [
            {
              "metin": "$-3$",
              "yanilgi": "negatif-kalan"
            },
            {
              "metin": "$4$"
            },
            {
              "metin": "$3$",
              "yanilgi": "sira-hatasi"
            },
            {
              "metin": "$9$",
              "yanilgi": "islem-karistirma"
            }
          ],
          "dogru": 1,
          "cozum": [
            "$K$'nin kalanı $3$, $L$'nin kalanı $6$ olduğundan işlem kalanlarla yapılabilir: $(3)-(6)=-3$.",
            "Bulunan değer negatif; bölenin katını ekleyerek pozitif yaparız: kalan $4$."
          ]
        },
        {
          "soru": "$K$ sayısının $9$ ile bölümünden kalan $5$, $L$ sayısının $9$ ile bölümünden kalan $7$'dir. $K\\cdot L$ sayısının $9$ ile bölümünden kalan kaçtır?",
          "secenekler": [
            {
              "metin": "$35$",
              "yanilgi": "kalan-indirgememe"
            },
            {
              "metin": "$12$",
              "yanilgi": "islem-karistirma"
            },
            {
              "metin": "$8$"
            },
            {
              "metin": "$3$",
              "yanilgi": "islem-karistirma"
            }
          ],
          "dogru": 2,
          "cozum": [
            "$K$'nin kalanı $5$, $L$'nin kalanı $7$ olduğundan işlem kalanlarla yapılabilir: $(5)\\cdot (7)=35$.",
            "Bulunan değer bölenden büyük; tekrar $9$ ile bölüp kalanı alırız: kalan $8$."
          ]
        },
        {
          "soru": "$K$ sayısının $11$ ile bölümünden kalan $8$'dir. $K^2$ sayısının $11$ ile bölümünden kalan kaçtır?",
          "secenekler": [
            {
              "metin": "$64$",
              "yanilgi": "kalan-indirgememe"
            },
            {
              "metin": "$5$",
              "yanilgi": "us-yerine-carpma"
            },
            {
              "metin": "$9$"
            },
            {
              "metin": "$8$",
              "yanilgi": "us-almayi-atlama"
            }
          ],
          "dogru": 2,
          "cozum": [
            "$K$'nin kalanı $8$ olduğundan işlem kalanlarla yapılabilir: $(8)^2=64$.",
            "Bulunan değer bölenden büyük; tekrar $11$ ile bölüp kalanı alırız: kalan $9$."
          ]
        },
        {
          "soru": "$K$ doğal sayısının $11$ ile bölümünden kalan $8$'dir. $K^2+2K+1$ sayısının $11$ ile bölümünden kalan kaçtır?",
          "secenekler": [
            {
              "metin": "$81$",
              "yanilgi": "kalan-indirgememe"
            },
            {
              "metin": "$4$"
            },
            {
              "metin": "$7$",
              "yanilgi": "us-yerine-carpma"
            },
            {
              "metin": "$9$",
              "yanilgi": "us-almayi-atlama"
            }
          ],
          "dogru": 1,
          "cozum": [
            "$K$'nin kalanı $8$ olduğundan işlem kalanlarla yapılabilir: $(8)^2+2(8)+1=81$.",
            "Bulunan değer bölenden büyük; tekrar $11$ ile bölüp kalanı alırız: kalan $4$."
          ]
        },
        {
          "soru": "$K$ sayısının $8$ ile bölümünden kalan $6$, $L$ sayısının $8$ ile bölümünden kalan $5$'tir. $K\\cdot L+L^2$ sayısının $8$ ile bölümünden kalan kaçtır?",
          "secenekler": [
            {
              "metin": "$7$"
            },
            {
              "metin": "$55$",
              "yanilgi": "kalan-indirgememe"
            },
            {
              "metin": "$4$",
              "yanilgi": "islem-karistirma"
            },
            {
              "metin": "$0$",
              "yanilgi": "us-yerine-carpma"
            }
          ],
          "dogru": 0,
          "cozum": [
            "$K$'nin kalanı $6$, $L$'nin kalanı $5$ olduğundan işlem kalanlarla yapılabilir: $(6)\\cdot (5)+(5)^2=55$.",
            "Bulunan değer bölenden büyük; tekrar $8$ ile bölüp kalanı alırız: kalan $7$."
          ]
        },
        {
          "soru": "$K$ sayısının $5$ ile bölümünden kalan $3$'tür. $K^3$ sayısının $5$ ile bölümünden kalan kaçtır?",
          "secenekler": [
            {
              "metin": "$27$",
              "yanilgi": "kalan-indirgememe"
            },
            {
              "metin": "$4$",
              "yanilgi": "us-yerine-carpma"
            },
            {
              "metin": "$3$",
              "yanilgi": "us-almayi-atlama"
            },
            {
              "metin": "$2$"
            }
          ],
          "dogru": 3,
          "cozum": [
            "$K$'nin kalanı $3$ olduğundan işlem kalanlarla yapılabilir: $(3)^3=27$.",
            "Bulunan değer bölenden büyük; tekrar $5$ ile bölüp kalanı alırız: kalan $2$."
          ]
        },
        {
          "soru": "$K$ sayısının $9$ ile bölümünden kalan $4$, $L$ sayısının $9$ ile bölümünden kalan $5$'tir. $2K+3L$ sayısının $9$ ile bölümünden kalan kaçtır?",
          "secenekler": [
            {
              "metin": "$23$",
              "yanilgi": "kalan-indirgememe"
            },
            {
              "metin": "$0$",
              "yanilgi": "katsayiyi-atlama"
            },
            {
              "metin": "$5$"
            },
            {
              "metin": "$3$",
              "yanilgi": "islem-karistirma"
            }
          ],
          "dogru": 2,
          "cozum": [
            "$K$'nin kalanı $4$, $L$'nin kalanı $5$ olduğundan işlem kalanlarla yapılabilir: $2(4)+3(5)=23$.",
            "Bulunan değer bölenden büyük; tekrar $9$ ile bölüp kalanı alırız: kalan $5$."
          ]
        },
        {
          "soru": "$K$ sayısının $6$ ile bölümünden kalan $1$, $L$ sayısının $6$ ile bölümünden kalan $4$'tür. $3K-2L$ sayısı (bir doğal sayı olmak üzere) $6$ ile bölündüğünde kalan kaçtır?",
          "secenekler": [
            {
              "metin": "$1$"
            },
            {
              "metin": "$-5$",
              "yanilgi": "negatif-kalan"
            },
            {
              "metin": "$5$",
              "yanilgi": "negatif-kalan"
            },
            {
              "metin": "$3$",
              "yanilgi": "katsayiyi-atlama"
            }
          ],
          "dogru": 0,
          "cozum": [
            "$K$'nin kalanı $1$, $L$'nin kalanı $4$ olduğundan işlem kalanlarla yapılabilir: $3(1)-2(4)=-5$.",
            "Bulunan değer negatif; bölenin katını ekleyerek pozitif yaparız: kalan $1$."
          ]
        },
        {
          "soru": "$13$ ile bölümünden kalan $5$ olan en küçük üç basamaklı doğal sayı kaçtır?",
          "secenekler": [
            {
              "metin": "$105$",
              "yanilgi": "kalani-yanlis-kullanma"
            },
            {
              "metin": "$100$",
              "yanilgi": "kalan-sinir-hatasi"
            },
            {
              "metin": "$122$",
              "yanilgi": "en-kucuk-secme"
            },
            {
              "metin": "$109$"
            }
          ],
          "dogru": 3,
          "cozum": [
            "$100:13$ işleminde kalan $9$'dur ($100=13\\cdot7+9$). Kalanı $5$ yapmak için $13-9+5=9$ ekleriz.",
            "$100+9=109$ ve $109=13\\cdot8+5$."
          ]
        },
        {
          "soru": "$K$ sayısının $7$ ile bölümünden kalan $3$'tür. $2K+1$ sayısının $7$ ile bölümünden kalan kaçtır?",
          "secenekler": [
            {
              "metin": "$7$",
              "yanilgi": "kalan-indirgememe"
            },
            {
              "metin": "$0$"
            },
            {
              "metin": "$6$",
              "yanilgi": "sabiti-unutma"
            },
            {
              "metin": "$4$",
              "yanilgi": "katsayiyi-atlama"
            }
          ],
          "dogru": 1,
          "cozum": [
            "$K$'nin kalanı $3$ olduğundan işlem kalanlarla yapılabilir: $2(3)+1=7$.",
            "Bulunan değer bölenden büyük; tekrar $7$ ile bölüp kalanı alırız: kalan $0$."
          ]
        }
      ],
      "soruTipleri": []
    },
    {
      "id": "bolunebilme-2-4-5-8-10",
      "ad": "2, 4, 5, 8 ve 10 ile bölünebilme",
      "onkosullar": [
        "bolme-algoritmasi",
        "basamak-ve-cozumleme"
      ],
      "ozet": "$2$: birler basamağı çift. $5$: birler basamağı $0$ ya da $5$. $10$: birler basamağı $0$.\n$4$: son iki basamaktan oluşan sayı $4$'ün katı. $8$: son üç basamaktan oluşan sayı $8$'in katı.\nSayının bu sayılara bölümünden kalan, ilgili son basamakların aynı sayıya bölümünden kalana eşittir: örneğin $10$ ile bölümünden kalan birler basamağıdır.\nBilinmeyen rakam sorularında ilk rakam $0$ olamaz ve \"rakamları farklı\" koşuluna uyulur.",
      "anlatim": [
        {
          "baslik": "2, 5 ve 10 ile bölünebilme",
          "metin": "Birler basamağına bakarız. Çift rakamla ($0,2,4,6,8$) biten sayı $2$ ile; $0$ ya da $5$ ile biten sayı $5$ ile; $0$ ile biten sayı $10$ ile tam bölünür. Bu sayılara bölümünden kalan, birler basamağının aynı sayıya bölümünden kalanla aynıdır.",
          "ornek": "$738$ çift olduğundan $2$ ile, $740$ sonu $0$ olduğundan $2$, $5$ ve $10$ ile bölünür."
        },
        {
          "baslik": "4 ile bölünebilme",
          "metin": "Sayının son iki basamağını tek bir sayı gibi okuruz. Bu iki basamaklı sayı $4$'ün katıysa sayı $4$ ile tam bölünür. Yüzler ve daha büyük basamaklar $100$'ün katı olduğundan ($100=4\\cdot25$) sonuca etki etmez.",
          "ornek": "$5732$ için son iki basamak $32=4\\cdot8$; bu yüzden $4$ ile bölünür."
        },
        {
          "baslik": "8 ile bölünebilme",
          "metin": "Sayının son üç basamağı $8$'in katıysa sayı $8$ ile tam bölünür; çünkü $1000=8\\cdot125$. Son üç basamaktan oluşan sayı $8$ ile bölünürken kalan neyse, tüm sayının $8$ ile bölümünden kalan da odur.",
          "ornek": "$12\\,376$ için son üç basamak $376=8\\cdot47$; bu yüzden $8$ ile bölünür."
        },
        {
          "baslik": "Bilinmeyen rakamlı sayılar",
          "metin": "Bilinmeyen rakamı koşula göre seç: önce hangi basamağa bakılacağını belirle (birler, son iki ya da son üç basamak), sonra o basamaklardaki rakamları deneyerek sağlayan tüm değerleri yaz. \"Rakamları farklı\" gibi ek koşulları en sonda uygula.",
          "ornek": "$\\overline{28a}$ sayısı $4$ ile bölünüyorsa son iki basamak $8a$: $80,84,88$ olabilir; $a\\in\\{0,4,8\\}$."
        }
      ],
      "calisilmisOrnekler": [
        {
          "soru": "$\\overline{57a}$ sayısı $2$ ile tam bölünebiliyorsa $a$ kaç farklı değer alabilir?",
          "adimlar": [
            "Birler basamağı çift olmalı: $a\\in\\{0,2,4,6,8\\}$.",
            "$5$ farklı değer."
          ],
          "cevap": "$5$"
        },
        {
          "soru": "$\\overline{2a4}$ sayısı $4$ ile tam bölünebiliyorsa $a$'nın değerlerinin toplamı kaçtır?",
          "adimlar": [
            "Son iki basamak $a4$ sayısı $4$'ün katı olmalı: $04,24,44,64,84$ uygundur; $14,34,54,74,94$ uygun değildir.",
            "$a\\in\\{0,2,4,6,8\\}$; toplam $20$."
          ],
          "cevap": "$20$"
        },
        {
          "soru": "$\\overline{1a5}$ sayısı $5$ ile tam bölünüyor mu?",
          "adimlar": [
            "Birler basamağı $5$ olduğundan $5$ ile bölünür.",
            "$a$ ne olursa olsun bölünür."
          ],
          "cevap": "Evet, her $a$ için"
        },
        {
          "soru": "$\\overline{3a0}$ sayısı $10$ ile tam bölünüyorsa $a$ kaç farklı değer alabilir?",
          "adimlar": [
            "Birler basamağı $0$ olduğundan koşul sağlanır.",
            "$a$ için $0,1,\\dots,9$; $10$ değer."
          ],
          "cevap": "$10$"
        }
      ],
      "ipuclari": [
        "Önce hangi basamaklara bakılacağını belirle: $2,5,10$ için birler, $4$ için son iki, $8$ için son üç basamak.",
        "Bilinmeyen rakamı $0$-$9$ arasında tek tek dene; ilk rakam $0$ olamaz ve \"farklı rakam\" koşulunu en sonda uygula."
      ],
      "yanilgilar": [
        {
          "id": "tek-cift-karistirma",
          "ad": "Çift yerine tek rakamları seçmek",
          "neden": "$2$ ile bölünebilme için çift olması gereken rakam yerine tek rakamlar alınmış (ya da yalnızca çift olması yeterli sanılmış).",
          "hatirlatma": "$2$ ile bölünme için birler basamağı $0,2,4,6,8$ olmalıdır."
        },
        {
          "id": "farkli-sartini-atlama",
          "ad": "\"Rakamları farklı\" koşulunu atlamak",
          "neden": "Bilinmeyen rakamın sayıdaki diğer rakamlardan farklı olması gerektiği dikkate alınmamış.",
          "hatirlatma": "Rakamlar birbirinden farklıysa her rakam tek bir kez kullanılabilir; sayıdaki sabit rakamlar dışlanır."
        },
        {
          "id": "sifir-rakamini-atlama",
          "ad": "$0$ ya da $5$ seçeneklerinden birini atlamak",
          "neden": "$5$ ya da $10$ ile bölünebilme için gereken birler basamağı değerlerinden biri unutulmuş (ya da gerekmeyen biri eklenmiş).",
          "hatirlatma": "$5$ için birler basamağı $0$ ya da $5$; $10$ için yalnızca $0$."
        },
        {
          "id": "son-rakam-sanma",
          "ad": "$4$ ya da $8$ için yalnızca son rakama bakmak",
          "neden": "Sayının $4$ ya da $8$ ile bölünebilmesi yalnızca birler basamağına bakılarak karara bağlanmış.",
          "hatirlatma": "$4$ için son iki, $8$ için son üç basamak birlikte okunur."
        },
        {
          "id": "son-iki-basamagi-yanlis-okuma",
          "ad": "Son iki basamağı yanlış okumak",
          "neden": "Son iki basamak yerine yanlış basamaklar ya da yanlış sayı kullanılmış.",
          "hatirlatma": "Sondan iki basamağı yan yana yaz ve oluşan iki basamaklı sayıyı $4$'ün katı mı diye kontrol et."
        },
        {
          "id": "son-uc-basamak-yerine-iki",
          "ad": "$8$ için son iki basamağa bakmak",
          "neden": "$8$ ile bölünebilme son üç basamakla belirlenirken yalnızca son iki basamak (ya da $4$ kuralı) kullanılmış.",
          "hatirlatma": "$8$ için son üç basamak: $1000=8\\cdot125$."
        },
        {
          "id": "kosulu-uygulamama",
          "ad": "Bölünebilme koşulunu hiç uygulamamak",
          "neden": "Bilinmeyen rakamlar için koşul uygulanmadan tüm değerler sayılmış.",
          "hatirlatma": "Önce bölünebilme koşulunu rakamlara çevir, yalnızca onu sağlayan değerleri say."
        },
        {
          "id": "bolunebilme-karistirma",
          "ad": "Bölünebilme kurallarını karıştırmak",
          "neden": "$4$, $5$, $8$ ya da $10$ kurallarından biri başka bir sayının kuralıyla karıştırılmış.",
          "hatirlatma": "$5$: birler $0$ ya da $5$; $10$: birler $0$; $4$: son iki; $8$: son üç basamak."
        }
      ],
      "sorular": [
        {
          "soru": "$\\overline{72a}$ rakamları birbirinden farklı bir sayıdır. Bu sayı $2$ ile tam bölünebildiğine göre, $a$ rakamının alabileceği değerlerin toplamı kaçtır?",
          "secenekler": [
            {
              "metin": "$25$",
              "yanilgi": "tek-cift-karistirma"
            },
            {
              "metin": "$20$",
              "yanilgi": "farkli-sartini-atlama"
            },
            {
              "metin": "$45$",
              "yanilgi": "kosulu-uygulamama"
            },
            {
              "metin": "$18$"
            }
          ],
          "dogru": 3,
          "cozum": [
            "Bir sayının $2$ ile tam bölünmesi için birler basamağı çift ($0,2,4,6,8$) olmalıdır.",
            "Rakamlar farklı olduğundan $a$, $7$ ve $2$'den farklı olmalıdır.",
            "Koşulu sağlayan değerler: $0, 4, 6, 8$."
          ]
        },
        {
          "soru": "$\\overline{84a}$ sayısı $5$ ile tam bölünebildiğine göre, $a$ rakamının alabileceği değerlerin toplamı kaçtır?",
          "secenekler": [
            {
              "metin": "$5$"
            },
            {
              "metin": "$0$",
              "yanilgi": "sifir-rakamini-atlama"
            },
            {
              "metin": "$20$",
              "yanilgi": "tek-cift-karistirma"
            },
            {
              "metin": "$45$",
              "yanilgi": "kosulu-uygulamama"
            }
          ],
          "dogru": 0,
          "cozum": [
            "Bir sayının $5$ ile tam bölünmesi için birler basamağı $0$ ya da $5$ olmalıdır.",
            "Koşulu sağlayan değerler: $0, 5$."
          ]
        },
        {
          "soru": "$\\overline{36a}$ sayısı $4$ ile tam bölünebildiğine göre, $a$ rakamının alabileceği kaç farklı değer vardır?",
          "secenekler": [
            {
              "metin": "$5$",
              "yanilgi": "tek-cift-karistirma"
            },
            {
              "metin": "$2$",
              "yanilgi": "bolunebilme-karistirma"
            },
            {
              "metin": "$3$"
            },
            {
              "metin": "$10$",
              "yanilgi": "kosulu-uygulamama"
            }
          ],
          "dogru": 2,
          "cozum": [
            "$4$ ile bölünebilme: son iki basamaktan oluşan sayı $4$'ün katı olmalıdır. Son iki basamak $6a$.",
            "$60,64,68$ sayıları $4$'ün katıdır.",
            "Koşulu sağlayan değerler: $0, 4, 8$."
          ]
        },
        {
          "soru": "$\\overline{5a2}$ sayısı $4$ ile tam bölünebildiğine göre, $a$ rakamının alabileceği değerlerin toplamı kaçtır?",
          "secenekler": [
            {
              "metin": "$45$",
              "yanilgi": "kosulu-uygulamama"
            },
            {
              "metin": "$12$",
              "yanilgi": "son-iki-basamagi-yanlis-okuma"
            },
            {
              "metin": "$20$",
              "yanilgi": "bolunebilme-karistirma"
            },
            {
              "metin": "$25$"
            }
          ],
          "dogru": 3,
          "cozum": [
            "Son iki basamak $a2$ sayısı $4$'ün katı olmalıdır.",
            "$12,32,52,72,92$ sayıları $4$'ün katıdır.",
            "Koşulu sağlayan değerler: $1, 3, 5, 7, 9$."
          ]
        },
        {
          "soru": "$\\overline{4a56}$ sayısı $8$ ile tam bölünebildiğine göre, $a$ rakamının alabileceği kaç farklı değer vardır?",
          "secenekler": [
            {
              "metin": "$5$"
            },
            {
              "metin": "$10$",
              "yanilgi": "son-uc-basamak-yerine-iki"
            },
            {
              "metin": "$2$",
              "yanilgi": "bolunebilme-karistirma"
            },
            {
              "metin": "$1$",
              "yanilgi": "bolunebilme-karistirma"
            }
          ],
          "dogru": 0,
          "cozum": [
            "$8$ ile bölünebilme: son üç basamaktan oluşan sayı $8$'in katı olmalıdır. Son üç basamak $a56$.",
            "$a56$ sayılarından $8$'in katı olanlar araştırılır.",
            "Koşulu sağlayan değerler: $0, 2, 4, 6, 8$."
          ]
        },
        {
          "soru": "$\\overline{x1y}$ üç basamaklı sayısı $5$ ile tam bölünebildiğine göre $(x,y)$ ikilisi kaç farklı değer alabilir?",
          "secenekler": [
            {
              "metin": "$9$",
              "yanilgi": "sifir-rakamini-atlama"
            },
            {
              "metin": "$18$"
            },
            {
              "metin": "$45$",
              "yanilgi": "tek-cift-karistirma"
            },
            {
              "metin": "$90$",
              "yanilgi": "kosulu-uygulamama"
            }
          ],
          "dogru": 1,
          "cozum": [
            "$5$ ile bölünebilme: birler basamağı $0$ ya da $5$ olmalıdır; yani $y\\in\\{0,5\\}$.",
            "$x$ yüzler basamağı olduğundan $x\\neq0$: $x=1,\\dots,9$ ($9$ değer); $y$ için $2$ değer.",
            "Koşulu sağlayan $(x,y)$ çiftleri: $(1,0), (1,5), (2,0), (2,5), (3,0), (3,5), (4,0), (4,5), (5,0), (5,5), (6,0), (6,5), (7,0), (7,5), (8,0), (8,5), (9,0), (9,5)$."
          ]
        },
        {
          "soru": "$\\overline{6a8b}$ dört basamaklı sayısı $5$ ile tam bölünebildiğine göre $a+b$ toplamının alabileceği en büyük değer kaçtır?",
          "secenekler": [
            {
              "metin": "$17$",
              "yanilgi": "tek-cift-karistirma"
            },
            {
              "metin": "$9$",
              "yanilgi": "sifir-rakamini-atlama"
            },
            {
              "metin": "$14$"
            },
            {
              "metin": "$18$",
              "yanilgi": "kosulu-uygulamama"
            }
          ],
          "dogru": 2,
          "cozum": [
            "$5$ ile bölünebilme: birler basamağı $b$, $0$ ya da $5$ olmalı.",
            "$a$ herhangi bir rakam olabilir. $a+b$ en büyük için $a=9$, $b=5$.",
            "Koşulu sağlayan $(a,b)$ çiftleri: $(0,0), (0,5), (1,0), (1,5), (2,0), (2,5), (3,0), (3,5), (4,0), (4,5), (5,0), (5,5), (6,0), (6,5), (7,0), (7,5), (8,0), (8,5), (9,0), (9,5)$."
          ]
        },
        {
          "soru": "$\\overline{3a7b}$ rakamları birbirinden farklı dört basamaklı bir sayıdır. Bu sayı $2$ ile tam bölünebildiğine göre $(a,b)$ ikilisi kaç farklı değer alabilir?",
          "secenekler": [
            {
              "metin": "$21$",
              "yanilgi": "tek-cift-karistirma"
            },
            {
              "metin": "$45$",
              "yanilgi": "farkli-sartini-atlama"
            },
            {
              "metin": "$35$"
            },
            {
              "metin": "$50$",
              "yanilgi": "farkli-sartini-atlama"
            }
          ],
          "dogru": 2,
          "cozum": [
            "$2$ ile bölünebilme: $b\\in\\{0,2,4,6,8\\}$.",
            "Rakamlar farklı olduğundan $a\\notin\\{3,7,b\\}$.",
            "Koşulu sağlayan $(a,b)$ çiftleri: $(0,2), (0,4), (0,6), (0,8), (1,0), (1,2), (1,4), (1,6), (1,8), (2,0), (2,4), (2,6), (2,8), (4,0), (4,2), (4,6), (4,8), (5,0), (5,2), (5,4), (5,6), (5,8), (6,0), (6,2), (6,4), (6,8), (8,0), (8,2), (8,4), (8,6)$ (toplam 35 çift)."
          ]
        },
        {
          "soru": "$\\overline{1a2b}$ dört basamaklı sayısı $4$ ile tam bölünebildiğine göre $(a,b)$ ikilisi kaç farklı değer alabilir?",
          "secenekler": [
            {
              "metin": "$20$",
              "yanilgi": "sifir-rakamini-atlama"
            },
            {
              "metin": "$30$"
            },
            {
              "metin": "$50$",
              "yanilgi": "tek-cift-karistirma"
            },
            {
              "metin": "$100$",
              "yanilgi": "kosulu-uygulamama"
            }
          ],
          "dogru": 1,
          "cozum": [
            "Son iki basamak $2b$: $20,24,28$ sayıları $4$ ile tam bölünür; yani $b\\in\\{0,4,8\\}$.",
            "$a$ herhangi bir rakam olabilir ($10$ değer); $b$ için $3$ değer.",
            "Koşulu sağlayan $(a,b)$ çiftleri: $(0,0), (0,4), (0,8), (1,0), (1,4), (1,8), (2,0), (2,4), (2,8), (3,0), (3,4), (3,8), (4,0), (4,4), (4,8), (5,0), (5,4), (5,8), (6,0), (6,4), (6,8), (7,0), (7,4), (7,8), (8,0), (8,4), (8,8), (9,0), (9,4), (9,8)$."
          ]
        },
        {
          "soru": "$\\overline{7a4b}$ dört basamaklı sayısı $8$ ile tam bölünebildiğine göre $(a,b)$ ikilisi kaç farklı değer alabilir?",
          "secenekler": [
            {
              "metin": "$15$"
            },
            {
              "metin": "$30$",
              "yanilgi": "son-uc-basamak-yerine-iki"
            },
            {
              "metin": "$50$",
              "yanilgi": "bolunebilme-karistirma"
            },
            {
              "metin": "$20$",
              "yanilgi": "son-uc-basamak-yerine-iki"
            }
          ],
          "dogru": 0,
          "cozum": [
            "Son üç basamak $a4b$ sayısı $8$'in katı olmalı.",
            "Olası $(a,b)$ çiftleri incelenir; $b$ çift olmalıdır.",
            "Koşulu sağlayan $(a,b)$ çiftleri: $(0,0), (0,8), (1,4), (2,0), (2,8), (3,4), (4,0), (4,8), (5,4), (6,0), (6,8), (7,4), (8,0), (8,8), (9,4)$."
          ]
        },
        {
          "soru": "$\\overline{9a0b}$ dört basamaklı sayısı $10$ ile tam bölünebildiğine göre $a$ kaç farklı değer alabilir?",
          "secenekler": [
            {
              "metin": "$9$",
              "yanilgi": "sifir-rakamini-atlama"
            },
            {
              "metin": "$20$",
              "yanilgi": "bolunebilme-karistirma"
            },
            {
              "metin": "$100$",
              "yanilgi": "kosulu-uygulamama"
            },
            {
              "metin": "$10$"
            }
          ],
          "dogru": 3,
          "cozum": [
            "$10$ ile bölünebilme: birler basamağı $0$, yani $b=0$.",
            "$a$ yüzler basamağıdır ve $0$ olabilir: $a$ için $10$ değer.",
            "Koşulu sağlayan $(a,b)$ çiftleri: $(0,0), (1,0), (2,0), (3,0), (4,0), (5,0), (6,0), (7,0), (8,0), (9,0)$."
          ]
        }
      ],
      "soruTipleri": []
    },
    {
      "id": "bolunebilme-3-9",
      "ad": "3 ve 9 ile bölünebilme",
      "onkosullar": [
        "bolunebilme-2-4-5-8-10"
      ],
      "ozet": "Rakamlar toplamı $3$'ün katıysa sayı $3$ ile, $9$'un katıysa $9$ ile tam bölünür.\nBir sayının $3$ ya da $9$ ile bölümünden kalan, rakamlar toplamının aynı sayıya bölümünden kalana eşittir.\n$9$ ile bölünen sayı $3$ ile de bölünür, ama $3$ ile bölünen sayı $9$ ile bölünmek zorunda değildir ($12$ gibi).\nBilinmeyen rakam sorularında önce rakamlar toplamını yaz, sonra koşulu uygula.",
      "anlatim": [
        {
          "baslik": "Rakamlar toplamı kuralı",
          "metin": "Rakamlarının toplamı $3$'ün katı olan sayı $3$ ile, $9$'un katı olan sayı $9$ ile tam bölünür. Bunun nedeni $10,100,1000,\\dots$ sayılarının hepsinin $9$ ile bölümünden $1$ kalmasıdır; her rakam kendi değeri kadar kalan bırakır.",
          "ornek": "$738$: $7+3+8=18$, $18$ hem $3$'ün hem $9$'un katı; $738$ hem $3$ hem $9$ ile bölünür."
        },
        {
          "baslik": "Kalanı bulmak",
          "metin": "Sayıyı bölmeden de kalanı bulabiliriz: rakamlar toplamını yaz ve onun $3$ ya da $9$ ile bölümünden kalanı al. Toplam büyükse rakamlarını yeniden toplayabilirsin.",
          "ornek": "$457$ için $4+5+7=16$ ve $16$'nın $3$ ile kalanı $1$; $457$ sayısının $3$ ile kalanı $1$."
        },
        {
          "baslik": "3 ile 9'u karıştırma",
          "metin": "$3$ ile bölünme koşulu daha geniştir: $9$'un katı olan her toplam $3$'ün de katıdır. Soruda hangisinin sorulduğuna dikkat et; $9$ sorulmuşsa toplam $9$'un katı olmalıdır.",
          "ornek": "$12$: rakamlar toplamı $3$; $3$ ile bölünür, $9$ ile bölünmez."
        },
        {
          "baslik": "Bilinmeyen rakamlı sayılar",
          "metin": "Bilinmeyen rakamı $a$ olarak bırakıp rakamlar toplamını yazarız: örneğin $4+7+a+2=13+a$. Bu toplamın istenen sayının katı ya da istenen kalanı vermesini sağlayan $a$ değerlerini $0$-$9$ arasında bulur, ek koşulları uygularız.",
          "ornek": "$\\overline{85a1}$ sayısı $3$ ile bölünüyorsa $14+a$ $3$'ün katı; $a=1,4,7$."
        }
      ],
      "calisilmisOrnekler": [
        {
          "soru": "$\\overline{52a}$ sayısı $3$ ile tam bölünebiliyorsa $a$ kaç farklı değer alabilir?",
          "adimlar": [
            "Rakamlar toplamı $5+2+a=7+a$; $3$'ün katı: $a\\in\\{2,5,8\\}$.",
            "$3$ farklı değer."
          ],
          "cevap": "$3$"
        },
        {
          "soru": "$\\overline{3a6}$ sayısı $9$ ile tam bölünebiliyorsa $a$ kaçtır?",
          "adimlar": [
            "Rakamlar toplamı $3+a+6=9+a$.",
            "$9$'un katı olması için $a=0$ ya da $a=9$."
          ],
          "cevap": "$0$ ya da $9$"
        },
        {
          "soru": "$482$ sayısının $9$ ile bölümünden kalan kaçtır?",
          "adimlar": [
            "Rakamlar toplamı $4+8+2=14$.",
            "$14=9\\cdot1+5$; kalan $5$."
          ],
          "cevap": "$5$"
        },
        {
          "soru": "$1478$ sayısının $3$ ile bölümünden kalan kaçtır?",
          "adimlar": [
            "Rakamlar toplamı $1+4+7+8=20$.",
            "$20=3\\cdot6+2$; kalan $2$."
          ],
          "cevap": "$2$"
        }
      ],
      "ipuclari": [
        "Rakamlar toplamını yaz; $3$ için $3$'ün katı, $9$ için $9$'un katı olmalı; kalan istenirse toplamın aynı sayıya bölümünden kalanı al.",
        "Bilinmeyen rakamı $0$-$9$ arasında dene; ilk rakam $0$ olamaz ve \"farklı rakam\" gibi ek koşulları en sonda uygula."
      ],
      "yanilgilar": [
        {
          "id": "3-9-karistirma",
          "ad": "3 ile 9'u karıştırmak",
          "neden": "$3$ sorulduğunda toplamın $9$'un katı, ya da $9$ sorulduğunda $3$'ün katı olması aranmış.",
          "hatirlatma": "$3$ için rakamlar toplamı $3$'ün katı; $9$ için $9$'un katı."
        },
        {
          "id": "kalan-karistirma",
          "ad": "İstenen kalanı yanlış almak",
          "neden": "Kalan $r$ koşulu yerine başka bir kalan ya da tam bölünme koşulu alınmış.",
          "hatirlatma": "Rakamlar toplamının bölümünden kalan, sayının bölümünden kalanla aynıdır; istenen kalan buna eşit olmalı."
        },
        {
          "id": "son-rakam-sanma",
          "ad": "Yalnızca son rakama bakmak",
          "neden": "$3$ ya da $9$ ile bölünebilme ya da kalan için yalnızca birler basamağı incelenmiş (kalan, son rakamla eşleştirilmiş).",
          "hatirlatma": "$3$ ve $9$ için tüm rakamların toplamına bakılır."
        },
        {
          "id": "bolunebilme-karistirma",
          "ad": "Bölünebilme kurallarını karıştırmak",
          "neden": "$3$ ya da $9$ kuralı yerine $2$, $4$, $5$ gibi birler basamağıyla ilgili kural uygulanmış.",
          "hatirlatma": "$3$ ve $9$ için rakamlar toplamı; $2,5,10$ için birler basamağı."
        },
        {
          "id": "farkli-sartini-atlama",
          "ad": "\"Rakamları farklı\" koşulunu atlamak",
          "neden": "Bilinmeyen rakamların birbirinden ve sayıdaki diğer rakamlardan farklı olması dikkate alınmamış.",
          "hatirlatma": "Rakamlar farklıysa sayıdaki sabit rakamlar ve diğer bilinmeyen rakam dışlanır."
        },
        {
          "id": "kalan-indirgememe",
          "ad": "Rakamlar toplamını tekrar bölmemek",
          "neden": "Bulunan sayı ($5167$, $21$, $10$ gibi) kalan olarak yazılmış; bölenle bölünüp kalan alınmamış.",
          "hatirlatma": "Rakamlar toplamını bölenle böl ve kalanı al; kalan bölenden küçüktür."
        },
        {
          "id": "rakam-toplami-isleme-hatasi",
          "ad": "Rakamlar toplamını yanlış işlemek",
          "neden": "Rakamlar toplanırken ya da kalan alınırken hesap hatası yapılmış.",
          "hatirlatma": "Rakamları dikkatle topla, sonra bölenle böl."
        },
        {
          "id": "kosulu-uygulamama",
          "ad": "Koşulu hiç uygulamamak",
          "neden": "Bilinmeyen rakamlar için bölünebilme koşulu uygulanmadan tüm değerler sayılmış.",
          "hatirlatma": "Önce rakamlar toplamı koşulunu yaz, yalnızca onu sağlayanları say."
        },
        {
          "id": "faktoriyel-hatasi",
          "ad": "Faktöriyel değerlerini yanlış hesaplamak",
          "neden": "Faktöriyel terimlerinden biri yanlış hesaplanmış.",
          "hatirlatma": "$3!=6$, $5!=120$, $7!=5040$."
        }
      ],
      "sorular": [
        {
          "soru": "$\\overline{47a2}$ sayısı $3$ ile tam bölünebildiğine göre, $a$ rakamının alabileceği değerlerin toplamı kaçtır?",
          "secenekler": [
            {
              "metin": "$5$",
              "yanilgi": "3-9-karistirma"
            },
            {
              "metin": "$45$",
              "yanilgi": "kosulu-uygulamama"
            },
            {
              "metin": "$15$"
            },
            {
              "metin": "$18$",
              "yanilgi": "kalan-karistirma"
            }
          ],
          "dogru": 2,
          "cozum": [
            "$3$ ile bölünebilme: rakamlar toplamı $3$'ün katı olmalı.",
            "$4+7+a+2=13+a$; $3$'ün katı olması için $a\\in\\{2,5,8\\}$.",
            "Koşulu sağlayan değerler: $2, 5, 8$."
          ]
        },
        {
          "soru": "$\\overline{58a1}$ sayısı $9$ ile tam bölünebildiğine göre, $a$ rakamının alabileceği değerlerin toplamı kaçtır?",
          "secenekler": [
            {
              "metin": "$12$",
              "yanilgi": "3-9-karistirma"
            },
            {
              "metin": "$4$"
            },
            {
              "metin": "$9$",
              "yanilgi": "kalan-karistirma"
            },
            {
              "metin": "$5$",
              "yanilgi": "kalan-karistirma"
            }
          ],
          "dogru": 1,
          "cozum": [
            "$9$ ile bölünebilme: rakamlar toplamı $9$'un katı olmalı.",
            "$5+8+a+1=14+a$; $9$'un katı için $a=4$.",
            "Koşulu sağlayan değerler: $4$."
          ]
        },
        {
          "soru": "$\\overline{6a24}$ sayısının $3$ ile bölümünden kalan $1$ olduğuna göre, $a$ rakamının alabileceği kaç farklı değer vardır?",
          "secenekler": [
            {
              "metin": "$3$"
            },
            {
              "metin": "$4$",
              "yanilgi": "kalan-karistirma"
            },
            {
              "metin": "$1$",
              "yanilgi": "3-9-karistirma"
            },
            {
              "metin": "$10$",
              "yanilgi": "kosulu-uygulamama"
            }
          ],
          "dogru": 0,
          "cozum": [
            "Bir sayının $3$ ile bölümünden kalan, rakamlar toplamının $3$ ile bölümünden kalana eşittir.",
            "$6+a+2+4=12+a$; $3$ ile kalan $1$ olması için $a\\in\\{1,4,7\\}$.",
            "Koşulu sağlayan değerler: $1, 4, 7$."
          ]
        },
        {
          "soru": "$\\overline{3a5b}$ dört basamaklı sayısı $9$ ile tam bölünebildiğine göre $a+b$ toplamının alabileceği en büyük değer kaçtır?",
          "secenekler": [
            {
              "metin": "$16$",
              "yanilgi": "3-9-karistirma"
            },
            {
              "metin": "$11$",
              "yanilgi": "kalan-karistirma"
            },
            {
              "metin": "$18$",
              "yanilgi": "son-rakam-sanma"
            },
            {
              "metin": "$10$"
            }
          ],
          "dogru": 3,
          "cozum": [
            "Rakamlar toplamı $3+a+5+b=8+a+b$, $9$'un katı: $a+b=1,10$ olabilir.",
            "$a+b$ en çok $10$ olabilir (bir sonraki ($19$) değeri $a+b\\leq18$ nedeniyle uygun değildir).",
            "Koşulu sağlayan $(a,b)$ çiftleri: $(0,1), (1,0), (1,9), (2,8), (3,7), (4,6), (5,5), (6,4), (7,3), (8,2), (9,1)$."
          ]
        },
        {
          "soru": "$\\overline{2a1b}$ rakamları birbirinden farklı dört basamaklı bir sayıdır. Bu sayı $3$ ile tam bölünebildiğine göre $(a,b)$ ikilisi kaç farklı değer alabilir?",
          "secenekler": [
            {
              "metin": "$6$",
              "yanilgi": "3-9-karistirma"
            },
            {
              "metin": "$34$",
              "yanilgi": "farkli-sartini-atlama"
            },
            {
              "metin": "$20$"
            },
            {
              "metin": "$18$",
              "yanilgi": "kalan-karistirma"
            }
          ],
          "dogru": 2,
          "cozum": [
            "Rakamlar toplamı $3+a+b$ olmalı; $3$'ün katı olması için $a+b$ $3$'ün katı.",
            "$a,b\\notin\\{2,1\\}$ ve $a\\neq b$ koşulunu da uygularız.",
            "Koşulu sağlayan $(a,b)$ çiftleri: $(0,3), (0,6), (0,9), (3,0), (3,6), (3,9), (4,5), (4,8), (5,4), (5,7), (6,0), (6,3), (6,9), (7,5), (7,8), (8,4), (8,7), (9,0), (9,3), (9,6)$."
          ]
        },
        {
          "soru": "$\\overline{14AAA}$ beş basamaklı sayısının $9$ ile bölümünden kalan $2$ olduğuna göre $A$ rakamının alabileceği değerlerin toplamı kaçtır?",
          "secenekler": [
            {
              "metin": "$15$"
            },
            {
              "metin": "$45$",
              "yanilgi": "3-9-karistirma"
            },
            {
              "metin": "$18$",
              "yanilgi": "kalan-karistirma"
            },
            {
              "metin": "$12$",
              "yanilgi": "kalan-karistirma"
            }
          ],
          "dogru": 0,
          "cozum": [
            "Kalan, rakamlar toplamının $9$ ile bölümünden kalana eşittir: $1+4+3A=5+3A$.",
            "$5+3A$ sayısının $9$ ile kalanı $2$ olmalı; uygun $A$ değerleri bulunur.",
            "Koşulu sağlayan değerler: $2, 5, 8$."
          ]
        },
        {
          "soru": "$1!+3!+5!+7!$ toplamının $9$ ile bölümünden kalan kaçtır?",
          "secenekler": [
            {
              "metin": "$5167$",
              "yanilgi": "kalan-indirgememe"
            },
            {
              "metin": "$7$",
              "yanilgi": "rakam-toplami-isleme-hatasi"
            },
            {
              "metin": "$0$",
              "yanilgi": "faktoriyel-hatasi"
            },
            {
              "metin": "$1$"
            }
          ],
          "dogru": 3,
          "cozum": [
            "$1!=1$, $3!=6$, $5!=120$, $7!=5040$. Toplam $5167$.",
            "Rakamlar toplamı $5+1+6+7=19$; $19$'un $9$ ile kalanı $1$. Kalan $1$."
          ]
        },
        {
          "soru": "$361$ sayısının $3$ ile bölümünden kalan kaçtır?",
          "secenekler": [
            {
              "metin": "$9$",
              "yanilgi": "rakam-toplami-isleme-hatasi"
            },
            {
              "metin": "$1$"
            },
            {
              "metin": "$10$",
              "yanilgi": "kalan-indirgememe"
            },
            {
              "metin": "$0$",
              "yanilgi": "kalan-karistirma"
            }
          ],
          "dogru": 1,
          "cozum": [
            "Rakamlar toplamı $3+6+1=10$.",
            "$10$'un $3$ ile bölümünden kalan $1$ olduğundan $361$'in kalanı $1$."
          ]
        },
        {
          "soru": "$7482$ sayısının $9$ ile bölümünden kalan kaçtır?",
          "secenekler": [
            {
              "metin": "$21$",
              "yanilgi": "kalan-indirgememe"
            },
            {
              "metin": "$3$"
            },
            {
              "metin": "$2$",
              "yanilgi": "son-rakam-sanma"
            },
            {
              "metin": "$0$",
              "yanilgi": "kalan-karistirma"
            }
          ],
          "dogru": 1,
          "cozum": [
            "Rakamlar toplamı $7+4+8+2=21$.",
            "$21=9\\cdot2+3$ olduğundan kalan $3$."
          ]
        },
        {
          "soru": "$\\overline{a4b}$ üç basamaklı sayısının $9$ ile bölümünden kalan $5$ olduğuna göre $a+b$ toplamı kaç farklı değer alabilir?",
          "secenekler": [
            {
              "metin": "$6$",
              "yanilgi": "3-9-karistirma"
            },
            {
              "metin": "$9$",
              "yanilgi": "son-rakam-sanma"
            },
            {
              "metin": "$18$",
              "yanilgi": "kosulu-uygulamama"
            },
            {
              "metin": "$2$"
            }
          ],
          "dogru": 3,
          "cozum": [
            "Rakamlar toplamı $a+4+b$; $9$ ile bölümünden kalan $5$ olmalı: $a+b\\in\\{1,10\\}$.",
            "$a\\geq1$ olduğundan $a+b=1$ ($a=1,b=0$) ve $a+b=10$ mümkündür.",
            "Koşulu sağlayan $(a,b)$ çiftleri: $(1,0), (1,9), (2,8), (3,7), (4,6), (5,5), (6,4), (7,3), (8,2), (9,1)$."
          ]
        },
        {
          "soru": "$1+2+3+\\dots+10$ toplamı $9$ ile bölündüğünde kalan kaçtır?",
          "secenekler": [
            {
              "metin": "$1$"
            },
            {
              "metin": "$55$",
              "yanilgi": "kalan-indirgememe"
            },
            {
              "metin": "$10$",
              "yanilgi": "rakam-toplami-isleme-hatasi"
            },
            {
              "metin": "$0$",
              "yanilgi": "kalan-karistirma"
            }
          ],
          "dogru": 0,
          "cozum": [
            "Toplam $55$ ($1+2+\\dots+10=\\frac{10\\cdot11}{2}$).",
            "Rakamlar toplamı $5+5=10$, $10$'un $9$ ile kalanı $1$. Kalan $1$."
          ]
        }
      ],
      "soruTipleri": []
    },
    {
      "id": "bolunebilme-11-ve-bilesik",
      "ad": "11 ile ve bileşik sayılarla bölünebilme",
      "onkosullar": [
        "bolunebilme-3-9"
      ],
      "ozet": "$11$ ile bölünebilme: rakamlar sağdan sola $+,-,+,-,\\dots$ işaretlenir; toplam $0$ ya da $11$'in katıysa sayı $11$ ile bölünür. Toplam negatifse ilk kez pozitif olana kadar $11$ eklenir; bu, kalandır.\nAralarında asal iki sayıya bölünen sayı, çarpımlarına da bölünür: $6=2\\cdot3$, $12=3\\cdot4$, $15=3\\cdot5$, $18=2\\cdot9$, $20=4\\cdot5$, $36=4\\cdot9$, $45=5\\cdot9$.\nAralarında asal olmayan sayılar için bu geçerli değildir ($4$ ve $6$ ile bölünen sayı $24$'e bölünmeyebilir).",
      "anlatim": [
        {
          "baslik": "11 ile bölünebilme",
          "metin": "Rakamları sağdan sola doğru $+,-,+,-,\\dots$ işaretleyip toplarız. Elde edilen sayı $0$ ya da $11$'in katıysa sayı $11$ ile tam bölünür. Toplam negatif çıkarsa $11$'in katı eklenip ilk kez pozitif yapılan değer, toplam $11$'den büyükse $11$ ile bölümünden kalan, sayının $11$ ile bölümünden kalandır.",
          "ornek": "$2025$: $(5+0)-(2+2)=1$; kalan $1$. $3014$: $(4+0)-(1+3)=0$; $11$ ile bölünür."
        },
        {
          "baslik": "Bileşik sayılar",
          "metin": "Bir sayı, aralarında asal iki sayıya ($p$ ve $q$) tam bölünüyorsa $p\\cdot q$ çarpımına da tam bölünür. $6$ için $2$ ve $3$, $12$ için $3$ ve $4$, $15$ için $3$ ve $5$, $18$ için $2$ ve $9$, $20$ için $4$ ve $5$, $36$ için $4$ ve $9$, $45$ için $5$ ve $9$ koşulları birlikte aranır.",
          "ornek": "$\\overline{3a5}$ sayısı $15$ ile bölünüyorsa hem $3$ hem $5$ ile bölünmeli: son rakam $5$ ve $3+a+5$ $3$'ün katı."
        },
        {
          "baslik": "Aralarında asal olmak şart",
          "metin": "$4$ ile $6$ aralarında asal değildir (ortak böleni $2$). Bu yüzden $4$ ve $6$ ile bölünen bir sayının $24$ ile bölünmesi gerekmez; $12$ buna örnektir. Aralarında asal olmayan sayılarla çarpım kuralını kullanma.",
          "ornek": "$12$, $4$ ve $6$ ile bölünür ama $24$ ile bölünmez."
        },
        {
          "baslik": "Koşulları birleştirmek",
          "metin": "Bileşik sayı sorularında her koşulu ayrı ayrı yaz, bilinmeyen rakamı her koşula göre belirle ve ortak değerleri al. \"Rakamları farklı\" gibi ek koşulları en sonda uygula.",
          "ornek": "$\\overline{6a8b}$, $20$ ile bölünürse $b\\in\\{0,5\\}$ ve son iki basamak $8b$ $4$'ün katı: $b=0$."
        }
      ],
      "calisilmisOrnekler": [
        {
          "soru": "$\\overline{4a31}$ sayısı $11$ ile bölünüyorsa $a$ kaçtır?",
          "adimlar": [
            "Sağdan sola işaretler: $+1,-3,+a,-4$.",
            "$(1+a)-(3+4)=a-6$; $11$'in katı için $a=6$."
          ],
          "cevap": "$6$"
        },
        {
          "soru": "$\\overline{5a4}$ sayısı $6$ ile tam bölünüyorsa $a$ kaç farklı değer alabilir?",
          "adimlar": [
            "$2$ ile bölünür (son rakam $4$ çift). $3$ ile bölünmesi için $5+a+4=9+a$ $3$'ün katı: $a\\in\\{0,3,6,9\\}$.",
            "$4$ farklı değer."
          ],
          "cevap": "$4$"
        },
        {
          "soru": "$\\overline{7a0}$ sayısı $15$ ile bölünüyorsa $a$ kaç farklı değer alabilir?",
          "adimlar": [
            "Son rakam $0$ olduğundan $5$ ile bölünür. $3$ ile: $7+a$ $3$'ün katı: $a\\in\\{2,5,8\\}$.",
            "$3$ değer."
          ],
          "cevap": "$3$"
        },
        {
          "soru": "$2025$ sayısının $11$ ile bölümünden kalan kaçtır?",
          "adimlar": [
            "Sağdan sola: $(5+0)-(2+2)=1$.",
            "Kalan $1$."
          ],
          "cevap": "$1$"
        }
      ],
      "ipuclari": [
        "$11$ için rakamları sağdan sola $+,-,+,-$ işaretle, toplamı bul; $0$ ya da $11$'in katı olmalı, negatifse $11$ ekle.",
        "Bileşik sayıyı aralarında asal çarpanlarına ayır ($12=3\\cdot4$) ve her koşulu ayrı uygula; aralarında asal olmayanlarda çarpım kuralı geçerli değildir."
      ],
      "yanilgilar": [
        {
          "id": "rakam-toplami-sanma",
          "ad": "11 için rakamları işaretsiz toplamak",
          "neden": "$11$ ile bölünebilme için dönüşümlü işaret yerine rakamların düz toplamına bakılmış.",
          "hatirlatma": "$11$ için rakamlar $+,-,+,-$ biçiminde dönüşümlü toplanır."
        },
        {
          "id": "bolunebilme-karistirma",
          "ad": "Bölünebilme kurallarını karıştırmak",
          "neden": "İstenen sayı yerine başka bir sayının (örneğin $9$, $6$, $10$) kuralı uygulanmış.",
          "hatirlatma": "Hangi sayıyla bölünebilmenin sorulduğuna bak ve onun kuralını uygula."
        },
        {
          "id": "son-iki-basamak-sanma",
          "ad": "11 için yalnızca son iki basamağa bakmak",
          "neden": "$4$ kuralındaki gibi son iki basamak $11$ için de kullanılmış.",
          "hatirlatma": "$11$ için tüm rakamlar dönüşümlü işaretle toplanır."
        },
        {
          "id": "kalan-karistirma",
          "ad": "İstenen kalanı karıştırmak",
          "neden": "Kalan koşulu yerine tam bölünme koşulu (ya da başka kalan) uygulanmış.",
          "hatirlatma": "Dönüşümlü toplamın $11$ ile bölümünden kalan, sayının kalanına eşittir; istenen kalanla karşılaştır."
        },
        {
          "id": "negatif-kalan",
          "ad": "Negatif toplamı kalan sanmak",
          "neden": "Dönüşümlü toplam negatif çıkınca $11$ eklenmeden değerlendirilmiş.",
          "hatirlatma": "Kalan negatif olamaz; $11$'in katını ekleyerek pozitif yap: $-9+11=2$."
        },
        {
          "id": "kosulu-uygulamama",
          "ad": "Koşulu hiç uygulamamak",
          "neden": "Bilinmeyen rakamlar için bölünebilme koşulu uygulanmadan tüm değerler sayılmış.",
          "hatirlatma": "Önce bölünebilme koşulunu rakamlara çevir, yalnızca onu sağlayanları say."
        },
        {
          "id": "kosul-eksik-vaka",
          "ad": "Koşulu sağlayan durumlardan birini atlamak",
          "neden": "Dönüşümlü toplamın $0$ olduğu durum alınmış, $11$ olduğu durum atlanmış (ya da tersi).",
          "hatirlatma": "Dönüşümlü toplam $0$ ya da $11$'in katı (negatif de olabilir) olmalı; her durumu ayrı ayrı yaz."
        },
        {
          "id": "gecerli-ifadeyi-reddetme",
          "ad": "Doğru bir ifadeyi yanlış sanmak",
          "neden": "\"Mutlaka bölünür\" cümlesindeki doğru ifadelerden biri yanlış sanılmış.",
          "hatirlatma": "$4$ ve $6$ ile bölünen sayı, $\\text{EKOK}(4,6)=12$'ye, ortak bölenleri $2$ ve $3$'e her zaman bölünür; $24$'e bölünmesi gerekmez."
        },
        {
          "id": "bilesik-kosul-eksik",
          "ad": "Bileşik sayının koşullarından yalnızca birini uygulamak",
          "neden": "$6,12,15,18,20,45$ gibi sayılar için gereken koşullardan biri atlanmış.",
          "hatirlatma": "Aralarında asal iki çarpanın ikisi de aranır: $12$ için $3$ ve $4$."
        }
      ],
      "sorular": [
        {
          "soru": "$\\overline{7a24}$ sayısı $11$ ile tam bölünebildiğine göre, $a$ rakamının alabileceği değerlerin toplamı kaçtır?",
          "secenekler": [
            {
              "metin": "$9$",
              "yanilgi": "rakam-toplami-sanma"
            },
            {
              "metin": "$5$"
            },
            {
              "metin": "$6$",
              "yanilgi": "kalan-karistirma"
            },
            {
              "metin": "$45$",
              "yanilgi": "kosulu-uygulamama"
            }
          ],
          "dogru": 1,
          "cozum": [
            "$11$ ile bölünebilme: rakamlar sağdan sola $+,-,+,-$ işaretlenir ve toplam $0$ ya da $11$'in katı olmalıdır.",
            "$(4+a)-(2+7)=a-5$; $11$'in katı için $a=5$.",
            "Koşulu sağlayan değerler: $5$."
          ]
        },
        {
          "soru": "$\\overline{6a41}$ sayısının $11$ ile bölümünden kalan $2$ olduğuna göre, $a$ rakamının alabileceği değerlerin toplamı kaçtır?",
          "secenekler": [
            {
              "metin": "$2$",
              "yanilgi": "rakam-toplami-sanma"
            },
            {
              "metin": "$0$"
            },
            {
              "metin": "$9$",
              "yanilgi": "kalan-karistirma"
            },
            {
              "metin": "$45$",
              "yanilgi": "kosulu-uygulamama"
            }
          ],
          "dogru": 1,
          "cozum": [
            "İşaretli toplam: $(1+a)-(4+6)=a-9$.",
            "Kalan $2$ için $a-9\\equiv2$ (mod $11$); negatifse $11$ eklenir. $a=0$ için $-9+11=2$.",
            "Koşulu sağlayan değerler: $0$."
          ]
        },
        {
          "soru": "$\\overline{5a3b}$ dört basamaklı sayısı $6$ ile tam bölünebildiğine göre $(a,b)$ ikilisi kaç farklı değer alabilir?",
          "secenekler": [
            {
              "metin": "$50$",
              "yanilgi": "bilesik-kosul-eksik"
            },
            {
              "metin": "$33$",
              "yanilgi": "bilesik-kosul-eksik"
            },
            {
              "metin": "$11$",
              "yanilgi": "bolunebilme-karistirma"
            },
            {
              "metin": "$16$"
            }
          ],
          "dogru": 3,
          "cozum": [
            "$6$ ile bölünebilmek için sayı hem $2$ hem $3$ ile bölünmeli ($2$ ve $3$ aralarında asal).",
            "$b$ çift ve $5+a+3+b$ $3$'ün katı olmalı.",
            "Koşulu sağlayan $(a,b)$ çiftleri: $(0,4), (1,0), (1,6), (2,2), (2,8), (3,4), (4,0), (4,6), (5,2), (5,8), (6,4), (7,0), (7,6), (8,2), (8,8), (9,4)$."
          ]
        },
        {
          "soru": "$\\overline{4a1b}$ dört basamaklı sayısı $12$ ile tam bölünebildiğine göre $(a,b)$ ikilisi kaç farklı değer alabilir?",
          "secenekler": [
            {
              "metin": "$6$"
            },
            {
              "metin": "$33$",
              "yanilgi": "bilesik-kosul-eksik"
            },
            {
              "metin": "$20$",
              "yanilgi": "bilesik-kosul-eksik"
            },
            {
              "metin": "$16$",
              "yanilgi": "bolunebilme-karistirma"
            }
          ],
          "dogru": 0,
          "cozum": [
            "$12=3\\cdot4$ ve $3$ ile $4$ aralarında asal: sayı hem $3$ hem $4$ ile bölünmeli.",
            "Son iki basamak $1b$ sayısı $4$'ün katı olmalı; rakamlar toplamı $3$'ün katı olmalı.",
            "Koşulu sağlayan $(a,b)$ çiftleri: $(1,6), (2,2), (4,6), (5,2), (7,6), (8,2)$."
          ]
        },
        {
          "soru": "$\\overline{3a5b}$ dört basamaklı sayısı $15$ ile tam bölünebildiğine göre $(a,b)$ ikilisi kaç farklı değer alabilir?",
          "secenekler": [
            {
              "metin": "$33$",
              "yanilgi": "bilesik-kosul-eksik"
            },
            {
              "metin": "$20$",
              "yanilgi": "bilesik-kosul-eksik"
            },
            {
              "metin": "$6$"
            },
            {
              "metin": "$2$",
              "yanilgi": "bolunebilme-karistirma"
            }
          ],
          "dogru": 2,
          "cozum": [
            "$15=3\\cdot5$ ve $3$ ile $5$ aralarında asal: sayı hem $3$ hem $5$ ile bölünmeli.",
            "$b\\in\\{0,5\\}$ ve $3+a+5+b$ $3$'ün katı olmalı.",
            "Koşulu sağlayan $(a,b)$ çiftleri: $(1,0), (2,5), (4,0), (5,5), (7,0), (8,5)$."
          ]
        },
        {
          "soru": "$\\overline{8a2b}$ dört basamaklı sayısı $18$ ile tam bölünebildiğine göre $(a,b)$ ikilisi kaç farklı değer alabilir?",
          "secenekler": [
            {
              "metin": "$11$",
              "yanilgi": "bilesik-kosul-eksik"
            },
            {
              "metin": "$50$",
              "yanilgi": "bilesik-kosul-eksik"
            },
            {
              "metin": "$17$",
              "yanilgi": "bolunebilme-karistirma"
            },
            {
              "metin": "$6$"
            }
          ],
          "dogru": 3,
          "cozum": [
            "$18=2\\cdot9$ ve $2$ ile $9$ aralarında asal: sayı hem $2$ hem $9$ ile bölünmeli.",
            "$b$ çift; $8+a+2+b$ toplamı $9$'un katı olmalı.",
            "Koşulu sağlayan $(a,b)$ çiftleri: $(0,8), (2,6), (4,4), (6,2), (8,0), (9,8)$."
          ]
        },
        {
          "soru": "$\\overline{2a4b}$ dört basamaklı sayısı $20$ ile tam bölünebildiğine göre $(a,b)$ ikilisi kaç farklı değer alabilir?",
          "secenekler": [
            {
              "metin": "$10$"
            },
            {
              "metin": "$20$",
              "yanilgi": "bilesik-kosul-eksik"
            },
            {
              "metin": "$30$",
              "yanilgi": "bilesik-kosul-eksik"
            },
            {
              "metin": "$100$",
              "yanilgi": "kosulu-uygulamama"
            }
          ],
          "dogru": 0,
          "cozum": [
            "$20=4\\cdot5$ ve $4$ ile $5$ aralarında asal: sayı hem $4$ hem $5$ ile bölünmeli.",
            "$b\\in\\{0,5\\}$ ve son iki basamak $4b$ $4$'ün katı olmalı.",
            "Koşulu sağlayan $(a,b)$ çiftleri: $(0,0), (1,0), (2,0), (3,0), (4,0), (5,0), (6,0), (7,0), (8,0), (9,0)$."
          ]
        },
        {
          "soru": "$\\overline{3a7b}$ dört basamaklı sayısı $45$ ile tam bölünebildiğine göre $a+b$ toplamının alabileceği farklı değerlerin toplamı kaçtır?",
          "secenekler": [
            {
              "metin": "$25$",
              "yanilgi": "bilesik-kosul-eksik"
            },
            {
              "metin": "$8$"
            },
            {
              "metin": "$105$",
              "yanilgi": "bilesik-kosul-eksik"
            },
            {
              "metin": "$40$",
              "yanilgi": "bolunebilme-karistirma"
            }
          ],
          "dogru": 1,
          "cozum": [
            "$45=5\\cdot9$ ve $5$ ile $9$ aralarında asal: sayı hem $5$ hem $9$ ile bölünmeli.",
            "$b\\in\\{0,5\\}$ ve rakamlar toplamı $3+a+7+b$ $9$'un katı olmalı.",
            "Koşulu sağlayan $(a,b)$ çiftleri: $(3,5), (8,0)$."
          ]
        },
        {
          "soru": "Aşağıdakilerden hangisi $4$ ve $6$ ile tam bölünen bir sayının mutlaka bölüneceği sayı DEĞİLDİR?",
          "secenekler": [
            {
              "metin": "$12$",
              "yanilgi": "gecerli-ifadeyi-reddetme"
            },
            {
              "metin": "$2$",
              "yanilgi": "gecerli-ifadeyi-reddetme"
            },
            {
              "metin": "$24$"
            },
            {
              "metin": "$3$",
              "yanilgi": "gecerli-ifadeyi-reddetme"
            }
          ],
          "dogru": 2,
          "cozum": [
            "$12$ sayısı hem $4$ hem $6$ ile tam bölünür, ama $24$ ile bölünmez: $12:24$ tam değildir.",
            "$4$ ve $6$ aralarında asal değildir ($\\text{OBEB}=2$); bu yüzden çarpımları olan $24$ ile bölünebilme kesin değildir. $4$ ve $6$ ile bölünen sayı $12$'ye, $2$'ye ve $3$'e her zaman bölünür."
          ]
        },
        {
          "soru": "$\\overline{4A5B}$ rakamları birbirinden farklı dört basamaklı sayısının $5$ ile bölümünden kalan $2$, $9$ ile bölümünden kalan $1$ olduğuna göre $A$ kaç farklı değer alabilir?",
          "secenekler": [
            {
              "metin": "$14$",
              "yanilgi": "bilesik-kosul-eksik"
            },
            {
              "metin": "$8$",
              "yanilgi": "bilesik-kosul-eksik"
            },
            {
              "metin": "$2$"
            },
            {
              "metin": "$5$",
              "yanilgi": "bolunebilme-karistirma"
            }
          ],
          "dogru": 2,
          "cozum": [
            "$5$ ile kalan $2$ ise $B=2$ ya da $B=7$.",
            "$9$ ile kalan $1$: rakamlar toplamı $4+A+5+B=9+A+B$ ve $A+B$'nin $9$ ile kalanı $1$ olmalı: $A+B\\in\\{1,10\\}$. $B=2$ için $A=8$, $B=7$ için $A=3$ bulunur; rakamlar farklı mı diye kontrol edilir ($4852$ ve $4357$ uygundur). (rakamlar farklı).",
            "Koşulu sağlayan $(A,B)$ çiftleri: $(3,7), (8,2)$."
          ]
        },
        {
          "soru": "$\\overline{5a1b}$ dört basamaklı sayısı $11$ ile tam bölünebildiğine göre $(a,b)$ ikilisi kaç farklı değer alabilir?",
          "secenekler": [
            {
              "metin": "$11$",
              "yanilgi": "bolunebilme-karistirma"
            },
            {
              "metin": "$9$"
            },
            {
              "metin": "$7$",
              "yanilgi": "kosul-eksik-vaka"
            },
            {
              "metin": "$100$",
              "yanilgi": "kosulu-uygulamama"
            }
          ],
          "dogru": 1,
          "cozum": [
            "Sağdan sola işaretler $+,-,+,-$: $(b+a)-(1+5)=a+b-6$.",
            "Bu toplam $0$ ya da $11$ olmalı: $a+b=6$ ya da $a+b=17$.",
            "Koşulu sağlayan $(a,b)$ çiftleri: $(0,6), (1,5), (2,4), (3,3), (4,2), (5,1), (6,0), (8,9), (9,8)$."
          ]
        }
      ],
      "soruTipleri": []
    },
    {
      "id": "asal-carpanlara-ayirma",
      "ad": "Asal çarpanlara ayırma ve bölen sayısı",
      "onkosullar": [
        "us-alma",
        "tek-cift-asal",
        "bolunebilme-11-ve-bilesik"
      ],
      "ozet": "Her doğal sayı ($1$'den büyük) asal çarpanların kuvvetlerinin çarpımı olarak tek biçimde yazılır: $360=2^3\\cdot3^2\\cdot5$.\n$A=a^m\\cdot b^n$ biçimindeyse ($a$, $b$ farklı asallar) pozitif bölen sayısı $(m+1)(n+1)$, tam sayı bölen sayısı bunun $2$ katıdır.\nBir sayının tam kare olması için bütün asal çarpanlarının üsleri çift olmalıdır.",
      "anlatim": [
        {
          "baslik": "Asal çarpanlara ayırma",
          "metin": "Sayıyı en küçük asaldan başlayarak bölünebildiği sürece böleriz: önce $2$, sonra $3$, $5$, $7$… Bölüm $1$ olunca dururuz ve aynı asalları üslü biçimde toplarız.",
          "ornek": "$360:2=180$, $180:2=90$, $90:2=45$, $45:3=15$, $15:3=5$, $5:5=1$. Demek ki $360=2^3\\cdot3^2\\cdot5$."
        },
        {
          "baslik": "Pozitif bölen sayısı",
          "metin": "Bir bölen kurarken her asalın üssünü $0$'dan kendi üssüne kadar seçebiliriz. Üs $m$ ise $m+1$ seçenek vardır; bu yüzden üslere $1$ ekleyip çarparız.",
          "ornek": "$72=2^3\\cdot3^2$ için $(3+1)\\cdot(2+1)=12$ pozitif bölen vardır."
        },
        {
          "baslik": "Negatif bölenler ve asal bölenler",
          "metin": "Her pozitif bölenin negatifi de tam sayı bölendir, bu yüzden tam sayı bölen sayısı iki katıdır. Asal bölen sayısı ise yalnızca tabandaki farklı asalların sayısıdır.",
          "ornek": "$72$'nin $24$ tam sayı böleni, ama yalnız $2$ asal böleni ($2$ ve $3$) vardır."
        },
        {
          "baslik": "Tam kareye tamamlama",
          "metin": "Tam karede bütün üsler çifttir. Üssü tek olan asalları birer kez daha çarparsak en küçük tam kareyi elde ederiz.",
          "ornek": "$60=2^2\\cdot3\\cdot5$ sayısında $3$ ve $5$'in üssü tektir; $60\\cdot15=900=30^2$."
        }
      ],
      "calisilmisOrnekler": [
        {
          "soru": "$72$ sayısının kaç tane pozitif tam sayı böleni vardır?",
          "adimlar": [
            "$72=2^3\\cdot3^2$.",
            "Üslere $1$ ekleyip çarparız: $4\\cdot3=12$."
          ],
          "cevap": "$12$"
        },
        {
          "soru": "$50$ sayısının kaç tane tam sayı böleni vardır?",
          "adimlar": [
            "$50=2\\cdot5^2$, pozitif bölen sayısı $2\\cdot3=6$.",
            "Negatiflerle birlikte $2\\cdot6=12$."
          ],
          "cevap": "$12$"
        },
        {
          "soru": "$18\\cdot n$ çarpımı tam kare ise $n$ pozitif tam sayısı en az kaçtır?",
          "adimlar": [
            "$18=2\\cdot3^2$; yalnız $2$'nin üssü tektir.",
            "$n=2$ olursa $36=6^2$ elde edilir."
          ],
          "cevap": "$2$"
        }
      ],
      "ipuclari": [
        "Önce sayıyı asal çarpanlarının kuvvetleri biçiminde yaz.",
        "Bölen sayısında üslere $1$ ekleyip çarp; tam sayı böleni soruluyorsa negatifleri de say. Tam karede bütün üsler çift olmalı."
      ],
      "yanilgilar": [
        {
          "id": "us-artirmama",
          "ad": "Üslere $1$ eklemeden çarpmak",
          "neden": "Üssün $0$ seçilebileceği (o asalın hiç alınmayabileceği) unutulmuş.",
          "hatirlatma": "Üs $m$ ise $m+1$ seçenek vardır: $0,1,\\dots,m$. Önce $1$ ekle, sonra çarp."
        },
        {
          "id": "negatif-bolen",
          "ad": "Pozitif bölen ile tam sayı böleni karıştırmak",
          "neden": "Negatif bölenler unutulmuş ya da istenmediği hâlde sayılmış.",
          "hatirlatma": "Pozitif bölen sayısı $(m+1)(n+1)$; tam sayı bölen sayısı bunun $2$ katıdır."
        },
        {
          "id": "us-toplama",
          "ad": "Çarpmak yerine toplamak",
          "neden": "Her asal için seçenek sayıları çarpılacağına toplanmış.",
          "hatirlatma": "Seçimler birlikte yapılır, bu yüzden seçenek sayıları çarpılır."
        },
        {
          "id": "asal-bolen-karisti",
          "ad": "Asal bölen sayısı ile bölen sayısını karıştırmak",
          "neden": "Farklı asallar yerine bütün bölenler ya da tekrar eden asallar sayılmış.",
          "hatirlatma": "Asal bölenler tabandaki farklı asallardır; üssü ne olursa olsun her biri bir kez sayılır."
        },
        {
          "id": "asal-tanimi",
          "ad": "Asal sayıları yanlış belirlemek",
          "neden": "$1$ asal sayılmış ya da $2$ asal sayılmamış.",
          "hatirlatma": "En küçük asal $2$'dir ve tek çift asaldır; $1$ asal değildir."
        },
        {
          "id": "tam-kare-us",
          "ad": "Tam kare için üsleri çift yapmamak",
          "neden": "Üssü tek kalan bir asal gözden kaçmış ya da gereksiz çarpan eklenmiş.",
          "hatirlatma": "Yalnızca üssü tek olan asalları birer kez daha çarp."
        },
        {
          "id": "tek-cift-ayirmama",
          "ad": "Tek bölen istenirken $2$ çarpanını da saymak",
          "neden": "$2$'nin kuvvetleri de seçeneklere katılmış.",
          "hatirlatma": "Tek bölende $2$ bulunmaz; yalnız tek asalların üsleriyle sayılır."
        }
      ],
      "sorular": [
        {
          "soru": "$360$ sayısının asal çarpanlarına ayrılmış biçimi hangisidir?",
          "secenekler": [
            {
              "metin": "$4\\cdot9\\cdot10$",
              "yanilgi": "asal-tanimi"
            },
            {
              "metin": "$2^3\\cdot3^2\\cdot5$"
            },
            {
              "metin": "$2^2\\cdot3^2\\cdot5$",
              "yanilgi": "tam-kare-us"
            },
            {
              "metin": "$1\\cdot2^3\\cdot5\\cdot9$",
              "yanilgi": "asal-tanimi"
            }
          ],
          "dogru": 1,
          "cozum": [
            "$360$'ı sırayla böleriz: üç kez $2$, iki kez $3$, bir kez $5$.",
            "$2^3\\cdot3^2\\cdot5=8\\cdot9\\cdot5=360$; bütün çarpanlar asaldır."
          ]
        },
        {
          "soru": "$72$ sayısının kaç tane pozitif tam sayı böleni vardır?",
          "secenekler": [
            {
              "metin": "$12$"
            },
            {
              "metin": "$6$",
              "yanilgi": "us-artirmama"
            },
            {
              "metin": "$24$",
              "yanilgi": "negatif-bolen"
            },
            {
              "metin": "$7$",
              "yanilgi": "us-toplama"
            }
          ],
          "dogru": 0,
          "cozum": [
            "$72=2^3\\cdot3^2$.",
            "$(3+1)\\cdot(2+1)=12$."
          ]
        },
        {
          "soru": "$90$ sayısının kaç tane tam sayı böleni vardır?",
          "secenekler": [
            {
              "metin": "$12$",
              "yanilgi": "negatif-bolen"
            },
            {
              "metin": "$4$",
              "yanilgi": "us-artirmama"
            },
            {
              "metin": "$14$",
              "yanilgi": "us-toplama"
            },
            {
              "metin": "$24$"
            }
          ],
          "dogru": 3,
          "cozum": [
            "$90=2\\cdot3^2\\cdot5$, pozitif bölen sayısı $2\\cdot3\\cdot2=12$.",
            "Negatif bölenlerle birlikte $2\\cdot12=24$."
          ]
        },
        {
          "soru": "$84$ sayısının kaç farklı asal böleni vardır?",
          "secenekler": [
            {
              "metin": "$4$",
              "yanilgi": "asal-bolen-karisti"
            },
            {
              "metin": "$12$",
              "yanilgi": "asal-bolen-karisti"
            },
            {
              "metin": "$3$"
            },
            {
              "metin": "$2$",
              "yanilgi": "asal-tanimi"
            }
          ],
          "dogru": 2,
          "cozum": [
            "$84=2^2\\cdot3\\cdot7$.",
            "Farklı asallar $2$, $3$ ve $7$'dir; toplam $3$ tane."
          ]
        },
        {
          "soru": "$2^3\\cdot3^a$ sayısının $20$ tane pozitif tam sayı böleni varsa $a$ kaçtır?",
          "secenekler": [
            {
              "metin": "$5$",
              "yanilgi": "us-artirmama"
            },
            {
              "metin": "$4$"
            },
            {
              "metin": "$15$",
              "yanilgi": "us-toplama"
            },
            {
              "metin": "$17$",
              "yanilgi": "us-toplama"
            }
          ],
          "dogru": 1,
          "cozum": [
            "Pozitif bölen sayısı $(3+1)(a+1)=20$.",
            "$a+1=5$, yani $a=4$."
          ]
        },
        {
          "soru": "$60\\cdot n$ çarpımı bir tam kare ise $n$ pozitif tam sayısı en az kaçtır?",
          "secenekler": [
            {
              "metin": "$15$"
            },
            {
              "metin": "$60$",
              "yanilgi": "tam-kare-us"
            },
            {
              "metin": "$5$",
              "yanilgi": "tam-kare-us"
            },
            {
              "metin": "$30$",
              "yanilgi": "tam-kare-us"
            }
          ],
          "dogru": 0,
          "cozum": [
            "$60=2^2\\cdot3\\cdot5$; $3$ ve $5$'in üsleri tektir.",
            "Her birini bir kez daha çarparız: $n=3\\cdot5=15$ ve $60\\cdot15=900=30^2$."
          ]
        },
        {
          "soru": "$120$ sayısının farklı asal bölenlerinin toplamı kaçtır?",
          "secenekler": [
            {
              "metin": "$14$",
              "yanilgi": "asal-bolen-karisti"
            },
            {
              "metin": "$8$",
              "yanilgi": "asal-tanimi"
            },
            {
              "metin": "$11$",
              "yanilgi": "asal-tanimi"
            },
            {
              "metin": "$10$"
            }
          ],
          "dogru": 3,
          "cozum": [
            "$120=2^3\\cdot3\\cdot5$; farklı asal bölenler $2$, $3$, $5$.",
            "$2+3+5=10$."
          ]
        },
        {
          "soru": "$48$ sayısının kaç tane pozitif tek tam sayı böleni vardır?",
          "secenekler": [
            {
              "metin": "$10$",
              "yanilgi": "tek-cift-ayirmama"
            },
            {
              "metin": "$5$",
              "yanilgi": "tek-cift-ayirmama"
            },
            {
              "metin": "$2$"
            },
            {
              "metin": "$1$",
              "yanilgi": "us-artirmama"
            }
          ],
          "dogru": 2,
          "cozum": [
            "$48=2^4\\cdot3$. Tek bölende $2$ çarpanı bulunmaz.",
            "Yalnız $3^1$ ile sayarız: $1+1=2$ (bölenler $1$ ve $3$)."
          ]
        }
      ],
      "soruTipleri": []
    },
    {
      "id": "ebob-ekok",
      "ad": "EBOB ve EKOK",
      "onkosullar": [
        "asal-carpanlara-ayirma"
      ],
      "ozet": "EBOB, sayıları ortak bölen en büyük sayıdır: ortak asalların küçük üslüleri çarpılır. EKOK, sayıların ortak katlarının en küçüğüdür: bütün asalların büyük üslüleri çarpılır.\nİki pozitif tam sayı için $\\text{EBOB}\\cdot\\text{EKOK}=a\\cdot b$ olur. Sayılar aralarında asalsa EBOB $1$, EKOK $a\\cdot b$'dir.\nBir bütünü eş parçalara bölmek EBOB, aynı anda yeniden buluşmak ya da küçük parçaları birleştirmek EKOK sorusudur.",
      "anlatim": [
        {
          "baslik": "EBOB nasıl bulunur?",
          "metin": "Sayıları asal çarpanlarına ayırırız. Yalnızca ikisinde de bulunan asalları, küçük üsleriyle alıp çarparız.",
          "ornek": "$48=2^4\\cdot3$ ve $72=2^3\\cdot3^2$ için EBOB $=2^3\\cdot3=24$."
        },
        {
          "baslik": "EKOK nasıl bulunur?",
          "metin": "Sayılarda geçen bütün asalları, büyük üsleriyle alıp çarparız.",
          "ornek": "$12=2^2\\cdot3$ ve $18=2\\cdot3^2$ için EKOK $=2^2\\cdot3^2=36$."
        },
        {
          "baslik": "Çarpım bağıntısı",
          "metin": "İki sayının EBOB'u ile EKOK'unun çarpımı, sayıların çarpımına eşittir. Bu bağıntı yalnız iki sayı için geçerlidir.",
          "ornek": "$12\\cdot18=216$ ve $6\\cdot36=216$."
        },
        {
          "baslik": "Hangi soruda hangisi?",
          "metin": "Elimizdeki miktarı eş ve en büyük parçalara ayırıyorsak sonuç miktarlardan küçüktür: EBOB. Olayların yeniden aynı ana denk gelmesini arıyorsak sonuç sürelerden büyüktür: EKOK.",
          "ornek": "$36$ L ile $60$ L yağı karıştırmadan eş şişelere koymak EBOB; $6$ ve $8$ dakikada bir çalan zillerin birlikte çalması EKOK sorusudur."
        }
      ],
      "calisilmisOrnekler": [
        {
          "soru": "$24$ ile $36$ sayılarının EBOB ve EKOK'unu bulalım.",
          "adimlar": [
            "$24=2^3\\cdot3$ ve $36=2^2\\cdot3^2$.",
            "EBOB: $2^2\\cdot3=12$; EKOK: $2^3\\cdot3^2=72$."
          ],
          "cevap": "$12$ ve $72$"
        },
        {
          "soru": "İki zil $8$ ve $10$ dakikada bir çalıyor. Birlikte çaldıktan kaç dakika sonra yeniden birlikte çalarlar?",
          "adimlar": [
            "Ortak kat arıyoruz: EKOK.",
            "$8=2^3$, $10=2\\cdot5$, EKOK $=2^3\\cdot5=40$."
          ],
          "cevap": "$40$"
        },
        {
          "soru": "$4$ ve $6$ ile bölündüğünde $1$ kalanını veren, $1$'den büyük en küçük sayı kaçtır?",
          "adimlar": [
            "Sayının $1$ eksiği hem $4$ hem $6$ ile bölünür: EKOK $=12$.",
            "$12+1=13$."
          ],
          "cevap": "$13$"
        }
      ],
      "ipuclari": [
        "Soru büyük bir bütünü eş parçalara mı bölüyor (EBOB), yoksa ortak bir buluşma mı arıyor (EKOK)?",
        "EBOB: ortak asalların küçük üslüleri. EKOK: bütün asalların büyük üslüleri. Bulduğun sayı istenen şey mi, yoksa parça sayısı mı isteniyor, kontrol et."
      ],
      "yanilgilar": [
        {
          "id": "ebob-ekok-karisti",
          "ad": "EBOB ile EKOK'u karıştırmak",
          "neden": "Bölme sorusunda kat, buluşma sorusunda bölen aranmış.",
          "hatirlatma": "EBOB küçük sayıdan büyük olamaz; EKOK büyük sayıdan küçük olamaz."
        },
        {
          "id": "carpim-alindi",
          "ad": "EKOK yerine çarpımı almak",
          "neden": "Ortak bölenler iki kez sayılmış.",
          "hatirlatma": "Çarpım her zaman ortak kattır, ama sayılar aralarında asal değilse en küçüğü değildir."
        },
        {
          "id": "kenar-verildi",
          "ad": "Parça boyunu parça sayısı sanmak",
          "neden": "Bulunan EBOB sonuç olarak bırakılmış.",
          "hatirlatma": "EBOB bir parçanın büyüklüğüdür. Parça sayısı için toplam miktarı buna böl."
        },
        {
          "id": "us-secimi",
          "ad": "Üsleri yanlış seçmek",
          "neden": "EBOB'da büyük, EKOK'ta küçük üs alınmış ya da bir çarpan eksik/fazla yazılmış.",
          "hatirlatma": "EBOB'da küçük üs, EKOK'ta büyük üs alınır."
        },
        {
          "id": "carpim-bagintisi",
          "ad": "Çarpım bağıntısını eksik kullanmak",
          "neden": "$a\\cdot b=\\text{EBOB}\\cdot\\text{EKOK}$ eşitliğindeki çarpanlardan biri atlanmış.",
          "hatirlatma": "Bilinmeyen sayı $=\\text{EBOB}\\cdot\\text{EKOK}:$ bilinen sayı."
        },
        {
          "id": "kalan-unutma",
          "ad": "Kalanı eklemeyi unutmak",
          "neden": "EKOK bulunmuş ama istenen kalan eklenmemiş ya da çıkarılmış.",
          "hatirlatma": "Sayı eksi kalan, bölenlerin ortak katıdır; en sonda kalanı ekle."
        },
        {
          "id": "cevre-alan",
          "ad": "Çevre ile alanı ya da yarım çevreyi karıştırmak",
          "neden": "Aralık sayısı bulunurken yanlış uzunluk kullanılmış.",
          "hatirlatma": "Çevreye dikilen ağaç sayısı, bütün çevrenin aralığa bölümüdür."
        }
      ],
      "sorular": [
        {
          "soru": "$48$ ve $72$ sayılarının EBOB'u kaçtır?",
          "secenekler": [
            {
              "metin": "$144$",
              "yanilgi": "ebob-ekok-karisti"
            },
            {
              "metin": "$24$"
            },
            {
              "metin": "$12$",
              "yanilgi": "us-secimi"
            },
            {
              "metin": "$6$",
              "yanilgi": "us-secimi"
            }
          ],
          "dogru": 1,
          "cozum": [
            "$48=2^4\\cdot3$ ve $72=2^3\\cdot3^2$.",
            "Ortak asalların küçük üslüleri: $2^3\\cdot3=24$."
          ]
        },
        {
          "soru": "$12$ ve $18$ sayılarının EKOK'u kaçtır?",
          "secenekler": [
            {
              "metin": "$36$"
            },
            {
              "metin": "$6$",
              "yanilgi": "ebob-ekok-karisti"
            },
            {
              "metin": "$216$",
              "yanilgi": "carpim-alindi"
            },
            {
              "metin": "$72$",
              "yanilgi": "us-secimi"
            }
          ],
          "dogru": 0,
          "cozum": [
            "$12=2^2\\cdot3$ ve $18=2\\cdot3^2$.",
            "Bütün asalların büyük üslüleri: $2^2\\cdot3^2=36$."
          ]
        },
        {
          "soru": "EBOB'u $6$, EKOK'u $90$ olan iki sayıdan biri $18$ ise diğeri kaçtır?",
          "secenekler": [
            {
              "metin": "$5$",
              "yanilgi": "carpim-bagintisi"
            },
            {
              "metin": "$15$",
              "yanilgi": "carpim-bagintisi"
            },
            {
              "metin": "$84$",
              "yanilgi": "carpim-bagintisi"
            },
            {
              "metin": "$30$"
            }
          ],
          "dogru": 3,
          "cozum": [
            "$18\\cdot b=6\\cdot90=540$.",
            "$b=540:18=30$."
          ]
        },
        {
          "soru": "Üç zil sırasıyla $6$, $8$ ve $12$ dakikada bir çalıyor. Birlikte çaldıktan en az kaç dakika sonra yeniden birlikte çalarlar?",
          "secenekler": [
            {
              "metin": "$2$",
              "yanilgi": "ebob-ekok-karisti"
            },
            {
              "metin": "$576$",
              "yanilgi": "carpim-alindi"
            },
            {
              "metin": "$24$"
            },
            {
              "metin": "$48$",
              "yanilgi": "us-secimi"
            }
          ],
          "dogru": 2,
          "cozum": [
            "Ortak kat arıyoruz: $6=2\\cdot3$, $8=2^3$, $12=2^2\\cdot3$.",
            "EKOK $=2^3\\cdot3=24$ dakika."
          ]
        },
        {
          "soru": "$36$ litre zeytinyağı ile $60$ litre ayçiçek yağı, birbirine karıştırılmadan ve hiç artmadan eşit hacimli şişelere doldurulacaktır. En az kaç şişe gerekir?",
          "secenekler": [
            {
              "metin": "$12$",
              "yanilgi": "kenar-verildi"
            },
            {
              "metin": "$8$"
            },
            {
              "metin": "$15$",
              "yanilgi": "cevre-alan"
            },
            {
              "metin": "$180$",
              "yanilgi": "ebob-ekok-karisti"
            }
          ],
          "dogru": 1,
          "cozum": [
            "Şişe sayısı en az olsun diye şişe en büyük seçilir: EBOB$(36,60)=12$ litre.",
            "$36:12+60:12=3+5=8$ şişe."
          ]
        },
        {
          "soru": "$5$, $6$ ve $8$ ile bölündüğünde $3$ kalanını veren, $3$'ten büyük en küçük doğal sayı kaçtır?",
          "secenekler": [
            {
              "metin": "$123$"
            },
            {
              "metin": "$120$",
              "yanilgi": "kalan-unutma"
            },
            {
              "metin": "$117$",
              "yanilgi": "kalan-unutma"
            },
            {
              "metin": "$243$",
              "yanilgi": "carpim-alindi"
            }
          ],
          "dogru": 0,
          "cozum": [
            "Sayının $3$ eksiği $5$, $6$ ve $8$'in ortak katıdır: EKOK $=120$.",
            "$120+3=123$."
          ]
        },
        {
          "soru": "Aralarında asal iki sayının çarpımı $84$ ise EKOK'ları kaçtır?",
          "secenekler": [
            {
              "metin": "$1$",
              "yanilgi": "ebob-ekok-karisti"
            },
            {
              "metin": "$42$",
              "yanilgi": "carpim-bagintisi"
            },
            {
              "metin": "$168$",
              "yanilgi": "carpim-bagintisi"
            },
            {
              "metin": "$84$"
            }
          ],
          "dogru": 3,
          "cozum": [
            "Aralarında asal sayıların EBOB'u $1$'dir.",
            "$1\\cdot\\text{EKOK}=84$, yani EKOK $84$ olur."
          ]
        },
        {
          "soru": "Kenarları $24$ m ve $36$ m olan dikdörtgen bir bahçenin çevresine, köşelere de gelecek şekilde eşit aralıklarla ağaç dikilecektir. En az kaç ağaç gerekir?",
          "secenekler": [
            {
              "metin": "$12$",
              "yanilgi": "kenar-verildi"
            },
            {
              "metin": "$6$",
              "yanilgi": "cevre-alan"
            },
            {
              "metin": "$10$"
            },
            {
              "metin": "$5$",
              "yanilgi": "cevre-alan"
            }
          ],
          "dogru": 2,
          "cozum": [
            "Aralık en büyük seçilir: EBOB$(24,36)=12$ m.",
            "Çevre $2\\cdot(24+36)=120$ m; $120:12=10$ ağaç."
          ]
        }
      ],
      "soruTipleri": [
        {
          "sablon": "ebob-ekok",
          "zorluk": [
            1,
            3
          ]
        }
      ]
    },
    {
      "id": "rasyonel-siralama-ve-ondalik",
      "ad": "Rasyonel sayılarda sıralama ve ondalık gösterim",
      "onkosullar": [
        "kesirlerde-toplama-cikarma",
        "kesirlerde-carpma-bolme",
        "ebob-ekok"
      ],
      "ozet": "Paydalar eşitse payı büyük olan, paylar eşitse paydası küçük olan pozitif kesir büyüktür. Negatif kesirlerde sıra tersine döner.\nOndalık gösterimde virgülden sonraki basamak sayısı kadar sıfır paydaya yazılır: $0{,}35=\\frac{35}{100}$.\nDevirli ondalıkta pay \"sayının tamamı eksi devretmeyen kısım\", payda ise devreden basamak kadar $9$, devretmeyen ondalık basamak kadar $0$'dır.",
      "anlatim": [
        {
          "baslik": "Kesirleri sıralama",
          "metin": "Paydaları (ya da payları) eşitleriz. Paydalar eşitken payı büyük olan büyüktür; paylar eşitken paydası küçük olan büyüktür, çünkü bütün daha az parçaya bölünmüştür.",
          "ornek": "$\\frac{2}{3}=\\frac{16}{24}$, $\\frac{3}{4}=\\frac{18}{24}$, $\\frac{5}{8}=\\frac{15}{24}$; öyleyse $\\frac{5}{8}<\\frac{2}{3}<\\frac{3}{4}$."
        },
        {
          "baslik": "Negatif kesirler",
          "metin": "Önce işaretsiz sıralarız, sonra sırayı ters çeviririz. Sıfıra yakın olan negatif sayı daha büyüktür.",
          "ornek": "$\\frac{1}{2}<\\frac{2}{3}$ olduğundan $-\\frac{1}{2}>-\\frac{2}{3}$."
        },
        {
          "baslik": "Ondalık sayıyı kesre çevirme",
          "metin": "Virgülü yok sayıp paya yazarız; paydaya $1$ ve virgülden sonraki basamak kadar $0$ yazıp sadeleştiririz.",
          "ornek": "$0{,}35=\\frac{35}{100}=\\frac{7}{20}$."
        },
        {
          "baslik": "Devirli ondalık sayılar",
          "metin": "Paya sayının tamamı (virgülsüz) eksi devretmeyen kısım yazılır. Paydaya devreden her basamak için $9$, virgülden sonra devretmeyen her basamak için $0$ yazılır.",
          "ornek": "$1{,}2\\overline{3}=\\frac{123-12}{90}=\\frac{111}{90}=\\frac{37}{30}$."
        }
      ],
      "calisilmisOrnekler": [
        {
          "soru": "$0{,}\\overline{45}$ sayısını kesir olarak yazalım.",
          "adimlar": [
            "Devreden iki basamak var: payda $99$.",
            "$\\frac{45}{99}=\\frac{5}{11}$."
          ],
          "cevap": "$\\dfrac{5}{11}$"
        },
        {
          "soru": "$\\dfrac{3}{5}$ ile $\\dfrac{5}{8}$ kesirlerinden hangisi büyüktür?",
          "adimlar": [
            "Ortak payda $40$: $\\frac{24}{40}$ ve $\\frac{25}{40}$.",
            "$25>24$ olduğundan $\\frac{5}{8}$ büyüktür."
          ],
          "cevap": "$\\dfrac{5}{8}$"
        },
        {
          "soru": "$1{,}5:0{,}05$ işleminin sonucu kaçtır?",
          "adimlar": [
            "İki sayıyı da $100$ ile genişletiriz: $150:5$.",
            "$150:5=30$."
          ],
          "cevap": "$30$"
        }
      ],
      "ipuclari": [
        "Kesirleri aynı paydada yaz ya da hepsini ondalığa çevir; negatifse sırayı ters çevir.",
        "Ondalıkta virgülden sonraki basamakları say. Devirli sayıda paydaya $9$, devretmeyen basamak için $0$ yaz; paydan devretmeyen kısmı çıkar."
      ],
      "yanilgilar": [
        {
          "id": "payda-buyukse-buyuk",
          "ad": "Paydası büyük kesri büyük sanmak",
          "neden": "Paylar ve paydalar tek tek karşılaştırılmış.",
          "hatirlatma": "Payda büyüdükçe parçalar küçülür: $\\frac{1}{8}<\\frac{1}{4}$."
        },
        {
          "id": "negatif-sira",
          "ad": "Negatif sayılarda sırayı çevirmemek",
          "neden": "Mutlak değerce büyük olan, büyük sayılmış.",
          "hatirlatma": "Negatif sayılarda sıfıra yakın olan büyüktür: $-\\frac{1}{2}>-\\frac{3}{4}$."
        },
        {
          "id": "basamak-hatasi",
          "ad": "Virgülün yerini yanlış almak",
          "neden": "Virgülden sonraki basamak sayısı eksik ya da fazla sayılmış.",
          "hatirlatma": "Çarpmada ondalık basamaklar toplanır; bölmede iki sayı da aynı $10$ kuvvetiyle genişletilir."
        },
        {
          "id": "devirli-payda",
          "ad": "Devirli sayıyı sıradan ondalık gibi yazmak",
          "neden": "Paydaya $9$ yerine $10$'un kuvveti yazılmış ya da devretmeyen kısım paydan çıkarılmamış.",
          "hatirlatma": "Devreden basamak için $9$, virgülden sonra devretmeyen basamak için $0$; paydan devretmeyen kısmı çıkar."
        },
        {
          "id": "sinir-sayma",
          "ad": "Aradaki tam sayıları yanlış saymak",
          "neden": "Sınırlar da sayılmış ya da sınıra komşu bir değer atlanmış.",
          "hatirlatma": "$<$ işaretinde uçlar sayılmaz. Değerleri tek tek yazarak say."
        }
      ],
      "sorular": [
        {
          "soru": "$a=\\dfrac{2}{3}$, $b=\\dfrac{3}{4}$ ve $c=\\dfrac{5}{8}$ ise doğru sıralama hangisidir?",
          "secenekler": [
            {
              "metin": "$a<b<c$",
              "yanilgi": "payda-buyukse-buyuk"
            },
            {
              "metin": "$c<a<b$"
            },
            {
              "metin": "$b<a<c$",
              "yanilgi": "payda-buyukse-buyuk"
            },
            {
              "metin": "$a<c<b$",
              "yanilgi": "payda-buyukse-buyuk"
            }
          ],
          "dogru": 1,
          "cozum": [
            "Ortak payda $24$: $a=\\frac{16}{24}$, $b=\\frac{18}{24}$, $c=\\frac{15}{24}$.",
            "Paylara bakarız: $15<16<18$, yani $c<a<b$."
          ]
        },
        {
          "soru": "Aşağıdaki sayılardan hangisi en büyüktür?",
          "secenekler": [
            {
              "metin": "$-\\dfrac{1}{2}$"
            },
            {
              "metin": "$-\\dfrac{3}{4}$",
              "yanilgi": "negatif-sira"
            },
            {
              "metin": "$-\\dfrac{2}{3}$",
              "yanilgi": "negatif-sira"
            },
            {
              "metin": "$-\\dfrac{5}{8}$",
              "yanilgi": "negatif-sira"
            }
          ],
          "dogru": 0,
          "cozum": [
            "İşaretsiz sıralama: $\\frac{1}{2}<\\frac{5}{8}<\\frac{2}{3}<\\frac{3}{4}$.",
            "Negatiflerde sıra ters döner; en büyük olan $-\\frac{1}{2}$'dir."
          ]
        },
        {
          "soru": "$0{,}35$ sayısının kesir olarak en sade biçimi hangisidir?",
          "secenekler": [
            {
              "metin": "$\\dfrac{7}{2}$",
              "yanilgi": "basamak-hatasi"
            },
            {
              "metin": "$\\dfrac{7}{200}$",
              "yanilgi": "basamak-hatasi"
            },
            {
              "metin": "$\\dfrac{35}{99}$",
              "yanilgi": "devirli-payda"
            },
            {
              "metin": "$\\dfrac{7}{20}$"
            }
          ],
          "dogru": 3,
          "cozum": [
            "Virgülden sonra iki basamak var: $\\frac{35}{100}$.",
            "$5$ ile sadeleştiririz: $\\frac{7}{20}$."
          ]
        },
        {
          "soru": "$0{,}\\overline{6}$ sayısı hangi kesre eşittir?",
          "secenekler": [
            {
              "metin": "$\\dfrac{3}{5}$",
              "yanilgi": "devirli-payda"
            },
            {
              "metin": "$\\dfrac{2}{33}$",
              "yanilgi": "devirli-payda"
            },
            {
              "metin": "$\\dfrac{2}{3}$"
            },
            {
              "metin": "$\\dfrac{3}{50}$",
              "yanilgi": "basamak-hatasi"
            }
          ],
          "dogru": 2,
          "cozum": [
            "Bir basamak devrediyor: payda $9$.",
            "$\\frac{6}{9}=\\frac{2}{3}$."
          ]
        },
        {
          "soru": "$1{,}2\\overline{3}$ sayısı hangi kesre eşittir?",
          "secenekler": [
            {
              "metin": "$\\dfrac{41}{30}$",
              "yanilgi": "devirli-payda"
            },
            {
              "metin": "$\\dfrac{37}{30}$"
            },
            {
              "metin": "$\\dfrac{41}{33}$",
              "yanilgi": "devirli-payda"
            },
            {
              "metin": "$\\dfrac{123}{100}$",
              "yanilgi": "devirli-payda"
            }
          ],
          "dogru": 1,
          "cozum": [
            "Pay: $123-12=111$. Payda: bir devreden için $9$, bir devretmeyen için $0$, yani $90$.",
            "$\\frac{111}{90}=\\frac{37}{30}$."
          ]
        },
        {
          "soru": "$0{,}4\\cdot0{,}05$ işleminin sonucu kaçtır?",
          "secenekler": [
            {
              "metin": "$0{,}02$"
            },
            {
              "metin": "$0{,}2$",
              "yanilgi": "basamak-hatasi"
            },
            {
              "metin": "$0{,}002$",
              "yanilgi": "basamak-hatasi"
            },
            {
              "metin": "$0{,}45$",
              "yanilgi": "basamak-hatasi"
            }
          ],
          "dogru": 0,
          "cozum": [
            "Virgülsüz çarparız: $4\\cdot5=20$.",
            "Toplam $1+2=3$ ondalık basamak var: $0{,}020=0{,}02$."
          ]
        },
        {
          "soru": "$\\dfrac{1}{3}<\\dfrac{x}{12}<\\dfrac{3}{4}$ eşitsizliğini sağlayan kaç tane $x$ tam sayısı vardır?",
          "secenekler": [
            {
              "metin": "$6$",
              "yanilgi": "sinir-sayma"
            },
            {
              "metin": "$5$",
              "yanilgi": "sinir-sayma"
            },
            {
              "metin": "$3$",
              "yanilgi": "sinir-sayma"
            },
            {
              "metin": "$4$"
            }
          ],
          "dogru": 3,
          "cozum": [
            "Paydaları $12$ yaparız: $\\frac{4}{12}<\\frac{x}{12}<\\frac{9}{12}$.",
            "$4<x<9$ için $x$: $5,6,7,8$; toplam $4$ tane."
          ]
        },
        {
          "soru": "$0{,}12:0{,}3$ işleminin sonucu kaçtır?",
          "secenekler": [
            {
              "metin": "$4$",
              "yanilgi": "basamak-hatasi"
            },
            {
              "metin": "$0{,}04$",
              "yanilgi": "basamak-hatasi"
            },
            {
              "metin": "$0{,}4$"
            },
            {
              "metin": "$0{,}036$",
              "yanilgi": "basamak-hatasi"
            }
          ],
          "dogru": 2,
          "cozum": [
            "İki sayıyı da $100$ ile genişletiriz: $12:30$.",
            "$\\frac{12}{30}=\\frac{4}{10}=0{,}4$."
          ]
        }
      ],
      "soruTipleri": []
    },
    {
      "id": "rasyonel-islem-onceligi",
      "ad": "Rasyonel sayılarda işlem önceliği ve merdiven kesirler",
      "onkosullar": [
        "rasyonel-siralama-ve-ondalik",
        "islem-sirasi"
      ],
      "ozet": "Rasyonel sayılarda da sıra aynıdır: parantez, çarpma-bölme (soldan sağa), toplama-çıkarma.\nKesre bölmek tersiyle çarpmaktır; yalnızca bölen ters çevrilir. Ana kesir çizgisi bölme demektir ve hangi çizginin uzun olduğuna dikkat edilir.\nMerdiven kesirlerde en alttaki işlemden başlanıp yukarı çıkılır.",
      "anlatim": [
        {
          "baslik": "İşlem önceliği",
          "metin": "Parantez yoksa önce çarpma ve bölmeleri soldan sağa yaparız, sonra toplama ve çıkarmaları. Toplama yanındaki kesirle hemen birleştirilmez.",
          "ornek": "$\\frac{1}{2}+\\frac{1}{3}\\cdot\\frac{3}{4}=\\frac{1}{2}+\\frac{1}{4}=\\frac{3}{4}$."
        },
        {
          "baslik": "Ana kesir çizgisi",
          "metin": "Kesir içinde kesir varsa uzun çizgi ana bölmedir. Üstteki ifadeyi alttakine böleriz.",
          "ornek": "$\\frac{3}{\\frac{1}{4}}=3\\cdot4=12$, ama $\\frac{\\frac{3}{4}}{3}=\\frac{3}{4}\\cdot\\frac{1}{3}=\\frac{1}{4}$."
        },
        {
          "baslik": "Merdiven kesir",
          "metin": "En alttaki toplamdan başlarız, her basamakta sonucu ters çevirip bir üst satıra taşırız.",
          "ornek": "$1+\\frac{1}{1+\\frac{1}{2}}=1+\\frac{1}{\\frac{3}{2}}=1+\\frac{2}{3}=\\frac{5}{3}$."
        },
        {
          "baslik": "Teleskopik çarpım",
          "metin": "$(1-\\frac{1}{n})$ biçimindeki çarpanları tek kesir yapınca ardışık pay ve paydalar sadeleşir.",
          "ornek": "$\\frac{1}{2}\\cdot\\frac{2}{3}\\cdot\\frac{3}{4}=\\frac{1}{4}$."
        }
      ],
      "calisilmisOrnekler": [
        {
          "soru": "$\\dfrac{3}{4}-\\dfrac{1}{2}:\\dfrac{4}{3}$ işleminin sonucu kaçtır?",
          "adimlar": [
            "Önce bölme: $\\frac{1}{2}\\cdot\\frac{3}{4}=\\frac{3}{8}$.",
            "$\\frac{6}{8}-\\frac{3}{8}=\\frac{3}{8}$."
          ],
          "cevap": "$\\dfrac{3}{8}$"
        },
        {
          "soru": "$2-\\dfrac{1}{1-\\frac{1}{3}}$ işleminin sonucu kaçtır?",
          "adimlar": [
            "Payda: $1-\\frac{1}{3}=\\frac{2}{3}$.",
            "$2-\\frac{3}{2}=\\frac{1}{2}$."
          ],
          "cevap": "$\\dfrac{1}{2}$"
        },
        {
          "soru": "Bir sayının $\\dfrac{3}{4}$'ünün $\\dfrac{2}{3}$'ü $20$ ise bu sayı kaçtır?",
          "adimlar": [
            "$\\frac{3}{4}\\cdot\\frac{2}{3}=\\frac{1}{2}$, yani sayının yarısı $20$'dir.",
            "Sayı $40$'tır."
          ],
          "cevap": "$40$"
        }
      ],
      "ipuclari": [
        "Önce parantezi, sonra çarpma-bölmeyi, en son toplama-çıkarmayı yap.",
        "Bölmede yalnız ikinci kesri ters çevir. Merdiven kesirde en alttan başla."
      ],
      "yanilgilar": [
        {
          "id": "islem-sirasi",
          "ad": "Toplamayı çarpma ya da bölmeden önce yapmak",
          "neden": "İşlemler soldan sağa körlemesine yapılmış.",
          "hatirlatma": "Parantez yoksa çarpma ve bölme önce gelir."
        },
        {
          "id": "ters-cevirmeme",
          "ad": "Bölmede yanlış kesri ters çevirmek",
          "neden": "Bölen ters çevrilmeden çarpılmış ya da iki kesir de ters çevrilmiş.",
          "hatirlatma": "Yalnızca ikinci kesir (bölen) ters çevrilir."
        },
        {
          "id": "capraz-carpildi",
          "ad": "Çarpmada içler dışlar çarpımı yapmak",
          "neden": "Eşitlik çözme yöntemi çarpmaya uygulanmış.",
          "hatirlatma": "Kesir çarpmada pay ile pay, payda ile payda çarpılır."
        },
        {
          "id": "payda-toplama",
          "ad": "Paydaları da toplamak ya da çıkarmak",
          "neden": "Payda eşitlemeden pay ve paydalar ayrı ayrı işleme girmiş.",
          "hatirlatma": "Toplama ve çıkarmada önce payda eşitlenir; payda toplanmaz."
        },
        {
          "id": "carpimda-sadelestirme",
          "ad": "Zincir çarpımda sadeleştirmeyi yanlış yapmak",
          "neden": "Ardışık çarpanlardaki eş pay ve paydalar götürülmemiş ya da fazladan götürülmüş.",
          "hatirlatma": "Her çarpanı tek kesir yap; ilk pay ve son payda kalır."
        },
        {
          "id": "merdiven-kesir",
          "ad": "Merdiven kesirde ters çevirmeyi unutmak",
          "neden": "Alttaki sonuç ters çevrilmeden üste taşınmış ya da baştaki terim atlanmış.",
          "hatirlatma": "$\\frac{1}{\\frac{3}{2}}=\\frac{2}{3}$: alttaki kesir ters döner, baştaki sayıyı da eklemeyi unutma."
        },
        {
          "id": "kesir-cizgisi",
          "ad": "Ana kesir çizgisini yanlış okumak",
          "neden": "Hangi sayının bölünen, hangisinin bölen olduğu karışmış.",
          "hatirlatma": "Uzun çizginin üstündeki, altındakine bölünür."
        },
        {
          "id": "ters-islem",
          "ad": "Sayıyı bulurken ters işlem yapmamak",
          "neden": "Parçadan bütüne giderken bölmek yerine çarpılmış ya da adımlardan biri atlanmış.",
          "hatirlatma": "Parça biliniyorsa bütün, parçanın kesre bölümüdür."
        }
      ],
      "sorular": [
        {
          "soru": "$\\dfrac{1}{2}+\\dfrac{1}{3}\\cdot\\dfrac{3}{4}$ işleminin sonucu kaçtır?",
          "secenekler": [
            {
              "metin": "$\\dfrac{5}{8}$",
              "yanilgi": "islem-sirasi"
            },
            {
              "metin": "$\\dfrac{3}{4}$"
            },
            {
              "metin": "$\\dfrac{17}{18}$",
              "yanilgi": "capraz-carpildi"
            },
            {
              "metin": "$\\dfrac{1}{3}$",
              "yanilgi": "payda-toplama"
            }
          ],
          "dogru": 1,
          "cozum": [
            "Önce çarpma: $\\frac{1}{3}\\cdot\\frac{3}{4}=\\frac{1}{4}$.",
            "$\\frac{1}{2}+\\frac{1}{4}=\\frac{3}{4}$."
          ]
        },
        {
          "soru": "$\\dfrac{2}{3}:\\dfrac{4}{9}$ işleminin sonucu kaçtır?",
          "secenekler": [
            {
              "metin": "$\\dfrac{3}{2}$"
            },
            {
              "metin": "$\\dfrac{8}{27}$",
              "yanilgi": "ters-cevirmeme"
            },
            {
              "metin": "$\\dfrac{2}{3}$",
              "yanilgi": "ters-cevirmeme"
            },
            {
              "metin": "$\\dfrac{27}{8}$",
              "yanilgi": "ters-cevirmeme"
            }
          ],
          "dogru": 0,
          "cozum": [
            "İkinci kesri ters çevirip çarparız: $\\frac{2}{3}\\cdot\\frac{9}{4}=\\frac{18}{12}$.",
            "Sadeleştirince $\\frac{3}{2}$ bulunur."
          ]
        },
        {
          "soru": "$\\left(1-\\dfrac{1}{2}\\right)\\cdot\\left(1-\\dfrac{1}{3}\\right)\\cdot\\left(1-\\dfrac{1}{4}\\right)\\cdot\\left(1-\\dfrac{1}{5}\\right)$ çarpımının sonucu kaçtır?",
          "secenekler": [
            {
              "metin": "$\\dfrac{1}{120}$",
              "yanilgi": "carpimda-sadelestirme"
            },
            {
              "metin": "$\\dfrac{4}{5}$",
              "yanilgi": "carpimda-sadelestirme"
            },
            {
              "metin": "$\\dfrac{2}{5}$",
              "yanilgi": "carpimda-sadelestirme"
            },
            {
              "metin": "$\\dfrac{1}{5}$"
            }
          ],
          "dogru": 3,
          "cozum": [
            "Çarpanlar: $\\frac{1}{2}\\cdot\\frac{2}{3}\\cdot\\frac{3}{4}\\cdot\\frac{4}{5}$.",
            "Ardışık sayılar sadeleşir; ilk pay ve son payda kalır: $\\frac{1}{5}$."
          ]
        },
        {
          "soru": "$1+\\dfrac{1}{1+\\dfrac{1}{2}}$ işleminin sonucu kaçtır?",
          "secenekler": [
            {
              "metin": "$\\dfrac{5}{2}$",
              "yanilgi": "merdiven-kesir"
            },
            {
              "metin": "$\\dfrac{2}{3}$",
              "yanilgi": "merdiven-kesir"
            },
            {
              "metin": "$\\dfrac{5}{3}$"
            },
            {
              "metin": "$\\dfrac{4}{3}$",
              "yanilgi": "payda-toplama"
            }
          ],
          "dogru": 2,
          "cozum": [
            "Alttan başlarız: $1+\\frac{1}{2}=\\frac{3}{2}$.",
            "$\\frac{1}{\\frac{3}{2}}=\\frac{2}{3}$ ve $1+\\frac{2}{3}=\\frac{5}{3}$."
          ]
        },
        {
          "soru": "$\\left(\\dfrac{1}{2}-\\dfrac{1}{3}\\right):\\dfrac{1}{6}$ işleminin sonucu kaçtır?",
          "secenekler": [
            {
              "metin": "$\\dfrac{1}{36}$",
              "yanilgi": "ters-cevirmeme"
            },
            {
              "metin": "$1$"
            },
            {
              "metin": "$-\\dfrac{3}{2}$",
              "yanilgi": "islem-sirasi"
            },
            {
              "metin": "$0$",
              "yanilgi": "payda-toplama"
            }
          ],
          "dogru": 1,
          "cozum": [
            "Parantez: $\\frac{3}{6}-\\frac{2}{6}=\\frac{1}{6}$.",
            "$\\frac{1}{6}:\\frac{1}{6}=1$."
          ]
        },
        {
          "soru": "$\\dfrac{3}{\\frac{1}{4}}+\\dfrac{\\frac{3}{4}}{3}$ işleminin sonucu kaçtır?",
          "secenekler": [
            {
              "metin": "$\\dfrac{49}{4}$"
            },
            {
              "metin": "$1$",
              "yanilgi": "kesir-cizgisi"
            },
            {
              "metin": "$\\dfrac{57}{4}$",
              "yanilgi": "kesir-cizgisi"
            },
            {
              "metin": "$3$",
              "yanilgi": "kesir-cizgisi"
            }
          ],
          "dogru": 0,
          "cozum": [
            "Birinci kesir: $3:\\frac{1}{4}=3\\cdot4=12$. İkinci kesir: $\\frac{3}{4}:3=\\frac{3}{4}\\cdot\\frac{1}{3}=\\frac{1}{4}$.",
            "$12+\\frac{1}{4}=\\frac{49}{4}$."
          ]
        },
        {
          "soru": "$2-\\dfrac{1}{2}:\\dfrac{1}{4}+1$ işleminin sonucu kaçtır?",
          "secenekler": [
            {
              "metin": "$7$",
              "yanilgi": "islem-sirasi"
            },
            {
              "metin": "$-1$",
              "yanilgi": "islem-sirasi"
            },
            {
              "metin": "$\\dfrac{23}{8}$",
              "yanilgi": "ters-cevirmeme"
            },
            {
              "metin": "$1$"
            }
          ],
          "dogru": 3,
          "cozum": [
            "Önce bölme: $\\frac{1}{2}\\cdot4=2$.",
            "Soldan sağa: $2-2+1=1$."
          ]
        },
        {
          "soru": "Bir sayının $\\dfrac{2}{3}$'sinin $\\dfrac{3}{5}$'i $24$ ise bu sayı kaçtır?",
          "secenekler": [
            {
              "metin": "$\\dfrac{48}{5}$",
              "yanilgi": "ters-islem"
            },
            {
              "metin": "$36$",
              "yanilgi": "ters-islem"
            },
            {
              "metin": "$60$"
            },
            {
              "metin": "$40$",
              "yanilgi": "ters-islem"
            }
          ],
          "dogru": 2,
          "cozum": [
            "$\\frac{2}{3}\\cdot\\frac{3}{5}=\\frac{2}{5}$; sayının $\\frac{2}{5}$'i $24$'tür.",
            "Sayı $=24:\\frac{2}{5}=24\\cdot\\frac{5}{2}=60$."
          ]
        }
      ],
      "soruTipleri": [
        {
          "sablon": "rasyonel-islem",
          "zorluk": [
            1,
            3
          ]
        }
      ]
    },
    {
      "id": "birinci-dereceden-denklemler",
      "ad": "Birinci dereceden bir bilinmeyenli denklemler",
      "onkosullar": [
        "terim-ve-karsiya-gecirme",
        "paranteze-dagilim",
        "icler-disler-carpimi",
        "rasyonel-islem-onceligi"
      ],
      "ozet": "Önce parantez açılır ve paydalar yok edilir; sonra bilinmeyenler bir tarafta, sayılar diğer tarafta toplanır; en son katsayıya bölünür.\n$ax=b$ denkleminde $a\\neq0$ ise tek çözüm $x=\\frac{b}{a}$'dır. $a=0$, $b\\neq0$ ise çözüm yoktur; $a=0$, $b=0$ ise her sayı çözümdür.\nBulunan değeri denklemde yerine yazmak en güvenli kontroldür.",
      "anlatim": [
        {
          "baslik": "Temel çözüm sırası",
          "metin": "Bilinmeyenli terimleri bir tarafa, sayıları diğer tarafa geçiririz; karşıya geçen terimin işareti değişir. Sonunda $x$'in katsayısına böleriz.",
          "ornek": "$3x-5=7$ ise $3x=12$ ve $x=4$."
        },
        {
          "baslik": "Parantezli denklemler",
          "metin": "Parantezin önündeki çarpan içerideki her terime dağıtılır. Önünde eksi varsa içerideki bütün işaretler değişir.",
          "ornek": "$5-(2x-3)=4$ ise $5-2x+3=4$, yani $x=2$."
        },
        {
          "baslik": "Kesirli denklemler",
          "metin": "Her terimi paydaların EKOK'uyla çarparsak paydalar kalkar. Kesir olmayan terimleri de çarpmayı unutmayız.",
          "ornek": "$\\frac{x}{2}+\\frac{x}{3}=10$ denkleminin iki yanını $6$ ile çarparız: $3x+2x=60$, $x=12$."
        },
        {
          "baslik": "Çözüm sayısı",
          "metin": "Düzenlenince $ax=b$ kalır. $a=0$ iken $b$ de $0$ ise eşitlik her $x$ için doğrudur; $b\\neq0$ ise hiçbir $x$ için doğru olmaz.",
          "ornek": "$0\\cdot x=5$ çözümsüz, $0\\cdot x=0$ sonsuz çözümlüdür."
        }
      ],
      "calisilmisOrnekler": [
        {
          "soru": "$4x+3=2x-9$ denklemini çözelim.",
          "adimlar": [
            "$4x-2x=-9-3$.",
            "$2x=-12$, $x=-6$."
          ],
          "cevap": "$-6$"
        },
        {
          "soru": "$\\dfrac{x+1}{2}=\\dfrac{x-2}{3}$ denklemini çözelim.",
          "adimlar": [
            "İçler dışlar: $3(x+1)=2(x-2)$.",
            "$3x+3=2x-4$, $x=-7$."
          ],
          "cevap": "$-7$"
        },
        {
          "soru": "$(m-1)x=4$ denkleminin çözümü yoksa $m$ kaçtır?",
          "adimlar": [
            "Çözüm olmaması için $x$'in katsayısı $0$ olmalı, sağ taraf $0$ olmamalı.",
            "$m-1=0$, $m=1$."
          ],
          "cevap": "$1$"
        }
      ],
      "ipuclari": [
        "Önce parantezleri aç, paydaları yok et; sonra $x$'leri bir tarafta topla.",
        "Karşıya geçen terimin işareti değişir. Paydaları yok ederken eşitliğin her terimini aynı sayıyla çarp."
      ],
      "yanilgilar": [
        {
          "id": "isaret-degistirmeme",
          "ad": "Karşıya geçen terimin işaretini değiştirmemek",
          "neden": "Terim eşitliğin öbür tarafına aynı işaretle yazılmış.",
          "hatirlatma": "Karşıya geçen her terim işaret değiştirir: $3x-5=7$ ise $3x=7+5$."
        },
        {
          "id": "x-isaret",
          "ad": "$x$'li terimin işaretini değiştirmemek",
          "neden": "$x$'li terim karşıya aynı işaretle geçirilmiş.",
          "hatirlatma": "$x$'li terimler de sayılar gibi işaret değiştirir."
        },
        {
          "id": "eksik-dagitma",
          "ad": "Çarpanı ya da eksiyi parantezin tamamına dağıtmamak",
          "neden": "Yalnız ilk terim çarpılmış ya da ikinci terimin işareti değişmemiş.",
          "hatirlatma": "Parantezin önündeki sayı ve işaret, içerideki her terime uygulanır."
        },
        {
          "id": "katsayi-bolmeme",
          "ad": "Katsayıya bölmeyi yanlış yapmak",
          "neden": "$3x=12$ eşitliğinde $x$ için $12$ alınmış ya da bölmek yerine çıkarılmış.",
          "hatirlatma": "$3x$, $3$ ile $x$'in çarpımıdır; yalnız bırakmak için $3$'e bölünür."
        },
        {
          "id": "payda-esitleme",
          "ad": "Paydaları yok ederken terim atlamak",
          "neden": "Terimler farklı sayılarla çarpılmış ya da kesir olmayan terim çarpılmamış.",
          "hatirlatma": "Eşitliğin iki yanındaki her terim, paydaların EKOK'uyla çarpılır."
        },
        {
          "id": "cozum-durumu",
          "ad": "Çözüm sayısı koşullarını karıştırmak",
          "neden": "$x$'in katsayısının sıfır olması gerektiği gözden kaçmış.",
          "hatirlatma": "Çözümsüzlük: $0\\cdot x=b$, $b\\neq0$. Sonsuz çözüm: $0\\cdot x=0$."
        }
      ],
      "sorular": [
        {
          "soru": "$3x-5=7$ denkleminde $x$ kaçtır?",
          "secenekler": [
            {
              "metin": "$\\dfrac{2}{3}$",
              "yanilgi": "isaret-degistirmeme"
            },
            {
              "metin": "$4$"
            },
            {
              "metin": "$12$",
              "yanilgi": "katsayi-bolmeme"
            },
            {
              "metin": "$9$",
              "yanilgi": "katsayi-bolmeme"
            }
          ],
          "dogru": 1,
          "cozum": [
            "$-5$ karşıya $+5$ olarak geçer: $3x=12$.",
            "$x=12:3=4$."
          ]
        },
        {
          "soru": "$2(x-3)=x+4$ denkleminde $x$ kaçtır?",
          "secenekler": [
            {
              "metin": "$10$"
            },
            {
              "metin": "$7$",
              "yanilgi": "eksik-dagitma"
            },
            {
              "metin": "$-2$",
              "yanilgi": "isaret-degistirmeme"
            },
            {
              "metin": "$\\dfrac{10}{3}$",
              "yanilgi": "x-isaret"
            }
          ],
          "dogru": 0,
          "cozum": [
            "Dağıtırız: $2x-6=x+4$.",
            "$2x-x=4+6$, $x=10$."
          ]
        },
        {
          "soru": "$\\dfrac{x}{2}+\\dfrac{x}{3}=10$ denkleminde $x$ kaçtır?",
          "secenekler": [
            {
              "metin": "$25$",
              "yanilgi": "payda-esitleme"
            },
            {
              "metin": "$5$",
              "yanilgi": "payda-esitleme"
            },
            {
              "metin": "$2$",
              "yanilgi": "payda-esitleme"
            },
            {
              "metin": "$12$"
            }
          ],
          "dogru": 3,
          "cozum": [
            "Her terimi $6$ ile çarparız: $3x+2x=60$.",
            "$5x=60$, $x=12$."
          ]
        },
        {
          "soru": "$\\dfrac{x-1}{2}-\\dfrac{x+1}{3}=1$ denkleminde $x$ kaçtır?",
          "secenekler": [
            {
              "metin": "$7$",
              "yanilgi": "eksik-dagitma"
            },
            {
              "metin": "$6$",
              "yanilgi": "payda-esitleme"
            },
            {
              "metin": "$11$"
            },
            {
              "metin": "$8$",
              "yanilgi": "eksik-dagitma"
            }
          ],
          "dogru": 2,
          "cozum": [
            "Her terimi $6$ ile çarparız: $3(x-1)-2(x+1)=6$.",
            "$3x-3-2x-2=6$, yani $x-5=6$ ve $x=11$."
          ]
        },
        {
          "soru": "$(a-2)x=5$ denkleminin çözümü yoksa $a$ kaçtır?",
          "secenekler": [
            {
              "metin": "$0$",
              "yanilgi": "cozum-durumu"
            },
            {
              "metin": "$2$"
            },
            {
              "metin": "$5$",
              "yanilgi": "cozum-durumu"
            },
            {
              "metin": "$7$",
              "yanilgi": "cozum-durumu"
            }
          ],
          "dogru": 1,
          "cozum": [
            "Çözüm olmaması için $x$'in katsayısı $0$ olmalıdır: $a-2=0$.",
            "$a=2$ için $0\\cdot x=5$ kalır; bunu sağlayan $x$ yoktur."
          ]
        },
        {
          "soru": "$ax+6=3x+b$ eşitliği her $x$ gerçek sayısı için doğru ise $a+b$ kaçtır?",
          "secenekler": [
            {
              "metin": "$9$"
            },
            {
              "metin": "$3$",
              "yanilgi": "cozum-durumu"
            },
            {
              "metin": "$6$",
              "yanilgi": "cozum-durumu"
            },
            {
              "metin": "$-3$",
              "yanilgi": "cozum-durumu"
            }
          ],
          "dogru": 0,
          "cozum": [
            "$(a-3)x=b-6$ eşitliği her $x$ için doğruysa iki taraf da $0$'dır.",
            "$a=3$ ve $b=6$; $a+b=9$."
          ]
        },
        {
          "soru": "$3x-m=2m$ denkleminin çözümü $x=2$ ise $m$ kaçtır?",
          "secenekler": [
            {
              "metin": "$6$",
              "yanilgi": "isaret-degistirmeme"
            },
            {
              "metin": "$-6$",
              "yanilgi": "isaret-degistirmeme"
            },
            {
              "metin": "$3$",
              "yanilgi": "katsayi-bolmeme"
            },
            {
              "metin": "$2$"
            }
          ],
          "dogru": 3,
          "cozum": [
            "$x=2$ yazarız: $6-m=2m$.",
            "$6=3m$, $m=2$."
          ]
        },
        {
          "soru": "$5-(2x-3)=4$ denkleminde $x$ kaçtır?",
          "secenekler": [
            {
              "metin": "$-1$",
              "yanilgi": "eksik-dagitma"
            },
            {
              "metin": "$-2$",
              "yanilgi": "isaret-degistirmeme"
            },
            {
              "metin": "$2$"
            },
            {
              "metin": "$4$",
              "yanilgi": "katsayi-bolmeme"
            }
          ],
          "dogru": 2,
          "cozum": [
            "Eksi, parantezdeki bütün işaretleri değiştirir: $5-2x+3=4$.",
            "$8-2x=4$, $2x=4$, $x=2$."
          ]
        }
      ],
      "soruTipleri": [
        {
          "sablon": "birinci-derece-denklem",
          "zorluk": [
            1,
            3
          ]
        }
      ]
    },
    {
      "id": "iki-bilinmeyenli-denklemler",
      "ad": "İki bilinmeyenli denklem sistemleri",
      "onkosullar": [
        "birinci-dereceden-denklemler"
      ],
      "ozet": "Yok etme: bir bilinmeyenin katsayıları zıt işaretli eşit yapılır, denklemler taraf tarafa toplanır.\nYerine koyma: bir bilinmeyen diğeri cinsinden yazılıp öteki denklemde yerine konur; ifade parantezle yazılır.\n$a_1x+b_1y=c_1$ ve $a_2x+b_2y=c_2$ sisteminde bütün oranlar eşitse sonsuz çözüm vardır.",
      "anlatim": [
        {
          "baslik": "Yok etme yöntemi",
          "metin": "Bir bilinmeyenin katsayıları birbirinin ters işaretlisi olacak biçimde denklemleri çarparız, sonra taraf tarafa toplarız. O bilinmeyen yok olur.",
          "ornek": "$x+y=10$ ve $x-y=4$ toplanınca $2x=14$, $x=7$ ve $y=3$."
        },
        {
          "baslik": "Yerine koyma yöntemi",
          "metin": "Bilinmeyenlerden biri zaten yalnızsa ya da kolayca yalnız kalıyorsa onu öteki denklemde yerine yazarız. Yazdığımız ifadeyi paranteze alırız.",
          "ornek": "$y=2x-1$ ve $3x+y=14$ ise $3x+(2x-1)=14$, $x=3$."
        },
        {
          "baslik": "İstenen ifadeye doğrudan ulaşma",
          "metin": "Bazen bilinmeyenleri tek tek bulmak gerekmez; denklemleri toplamak istenen ifadeyi verir.",
          "ornek": "$x+y=5$, $y+z=7$, $x+z=8$ toplanınca $2(x+y+z)=20$, yani $x+y+z=10$."
        },
        {
          "baslik": "Çözüm sayısı",
          "metin": "Denklemlerden biri ötekinin katıysa sistemin sonsuz çözümü vardır. Yalnız sol taraflar katsa sağ taraf uymadığı için çözüm yoktur.",
          "ornek": "$2x+3y=12$ ile $4x+6y=24$ aynı denklemin iki yazılışıdır."
        }
      ],
      "calisilmisOrnekler": [
        {
          "soru": "$2x+y=7$ ve $x+y=4$ ise $x$ ve $y$ kaçtır?",
          "adimlar": [
            "İkinciyi birinciden çıkarırız: $x=3$.",
            "$3+y=4$, $y=1$."
          ],
          "cevap": "$x=3$, $y=1$"
        },
        {
          "soru": "$x=3y$ ve $x+2y=20$ ise $x$ kaçtır?",
          "adimlar": [
            "$3y+2y=20$, $y=4$.",
            "$x=3\\cdot4=12$."
          ],
          "cevap": "$12$"
        },
        {
          "soru": "$2$ defter ile $1$ kalem $40$ TL, $1$ defter ile $1$ kalem $25$ TL ise bir defter kaç TL'dir?",
          "adimlar": [
            "$2d+k=40$ ve $d+k=25$.",
            "Çıkarınca $d=15$."
          ],
          "cevap": "$15$"
        }
      ],
      "ipuclari": [
        "Bir bilinmeyenin katsayıları zıt işaretli eşitse denklemleri topla, aynı işaretli eşitse çıkar.",
        "Bulduğun bilinmeyen, sorulan bilinmeyen mi? Son adımda soruya geri dön."
      ],
      "yanilgilar": [
        {
          "id": "yok-etme-isaret",
          "ad": "Toplama yerine çıkarma (ya da tersi) yapmak",
          "neden": "Yok edilmek istenen bilinmeyen kalmış, sağ taraf yanlış hesaplanmış.",
          "hatirlatma": "Zıt işaretli eşit katsayılarda topla, aynı işaretlilerde çıkar; sağ tarafa da aynı işlemi yap."
        },
        {
          "id": "yerine-koyma-hatasi",
          "ad": "Yerine yazılan ifadeyi parantezsiz kullanmak",
          "neden": "İfadenin bir teriminin işareti ya da çarpanı bozulmuş.",
          "hatirlatma": "Yerine koyduğun ifadeyi önce paranteze al, sonra aç."
        },
        {
          "id": "istenen-karisti",
          "ad": "Başka bilinmeyeni cevap vermek",
          "neden": "Ara sonuç, istenen değer sanılmış.",
          "hatirlatma": "Bitirmeden önce sorunun ne istediğini yeniden oku."
        },
        {
          "id": "katsayi-bolmeme",
          "ad": "Son adımda katsayıya bölmemek",
          "neden": "$2x=14$ bulunup $x=14$ yazılmış.",
          "hatirlatma": "Bilinmeyeni yalnız bırakmak için katsayısına böl."
        },
        {
          "id": "taraf-tarafa",
          "ad": "Taraf tarafa toplamayı eksik yorumlamak",
          "neden": "Toplamda her bilinmeyenin iki kez geçtiği görülmemiş.",
          "hatirlatma": "Toplam $2(x+y+z)$ ise sonucu $2$'ye böl."
        },
        {
          "id": "cozum-durumu",
          "ad": "Sonsuz çözüm koşulunu karıştırmak",
          "neden": "Katsayı oranları eşitlenmemiş.",
          "hatirlatma": "Denklemlerden biri ötekinin katı olmalı; aynı kat bütün terimlere uygulanır."
        },
        {
          "id": "ters-unutma",
          "ad": "$\\frac{1}{x}$ bulunup $x$ sanılması",
          "neden": "Yardımcı bilinmeyenden asıl bilinmeyene dönülmemiş.",
          "hatirlatma": "$\\frac{1}{x}=3$ ise $x=\\frac{1}{3}$'tür."
        }
      ],
      "sorular": [
        {
          "soru": "$x+y=10$ ve $x-y=4$ ise $x$ kaçtır?",
          "secenekler": [
            {
              "metin": "$3$",
              "yanilgi": "istenen-karisti"
            },
            {
              "metin": "$7$"
            },
            {
              "metin": "$14$",
              "yanilgi": "katsayi-bolmeme"
            },
            {
              "metin": "$6$",
              "yanilgi": "yok-etme-isaret"
            }
          ],
          "dogru": 1,
          "cozum": [
            "Taraf tarafa toplarız: $2x=14$.",
            "$x=7$ (ve $y=3$)."
          ]
        },
        {
          "soru": "$2x+y=11$ ve $x-y=1$ ise $x\\cdot y$ çarpımı kaçtır?",
          "secenekler": [
            {
              "metin": "$12$"
            },
            {
              "metin": "$4$",
              "yanilgi": "istenen-karisti"
            },
            {
              "metin": "$7$",
              "yanilgi": "istenen-karisti"
            },
            {
              "metin": "$3$",
              "yanilgi": "istenen-karisti"
            }
          ],
          "dogru": 0,
          "cozum": [
            "Toplarız: $3x=12$, $x=4$ ve $y=3$.",
            "$x\\cdot y=12$."
          ]
        },
        {
          "soru": "$3x+2y=16$ ve $x+2y=8$ ise $y$ kaçtır?",
          "secenekler": [
            {
              "metin": "$4$",
              "yanilgi": "istenen-karisti"
            },
            {
              "metin": "$1$",
              "yanilgi": "yok-etme-isaret"
            },
            {
              "metin": "$6$",
              "yanilgi": "yok-etme-isaret"
            },
            {
              "metin": "$2$"
            }
          ],
          "dogru": 3,
          "cozum": [
            "Taraf tarafa çıkarırız: $2x=8$, $x=4$.",
            "$4+2y=8$, $y=2$."
          ]
        },
        {
          "soru": "$y=2x-1$ ve $3x+y=14$ ise $x$ kaçtır?",
          "secenekler": [
            {
              "metin": "$\\dfrac{13}{5}$",
              "yanilgi": "yerine-koyma-hatasi"
            },
            {
              "metin": "$5$",
              "yanilgi": "istenen-karisti"
            },
            {
              "metin": "$3$"
            },
            {
              "metin": "$15$",
              "yanilgi": "katsayi-bolmeme"
            }
          ],
          "dogru": 2,
          "cozum": [
            "Yerine yazarız: $3x+(2x-1)=14$.",
            "$5x=15$, $x=3$."
          ]
        },
        {
          "soru": "$x+y=5$, $y+z=7$ ve $x+z=8$ ise $x+y+z$ kaçtır?",
          "secenekler": [
            {
              "metin": "$20$",
              "yanilgi": "taraf-tarafa"
            },
            {
              "metin": "$10$"
            },
            {
              "metin": "$40$",
              "yanilgi": "taraf-tarafa"
            },
            {
              "metin": "$12$",
              "yanilgi": "taraf-tarafa"
            }
          ],
          "dogru": 1,
          "cozum": [
            "Üç denklemi toplarız: $2x+2y+2z=20$.",
            "$x+y+z=10$."
          ]
        },
        {
          "soru": "$3$ kalem ile $2$ silgi $34$ TL, $1$ kalem ile $2$ silgi $18$ TL ise bir silgi kaç TL'dir?",
          "secenekler": [
            {
              "metin": "$5$"
            },
            {
              "metin": "$8$",
              "yanilgi": "istenen-karisti"
            },
            {
              "metin": "$10$",
              "yanilgi": "katsayi-bolmeme"
            },
            {
              "metin": "$13$",
              "yanilgi": "istenen-karisti"
            }
          ],
          "dogru": 0,
          "cozum": [
            "$3k+2s=34$ ve $k+2s=18$ denklemlerini çıkarırız: $2k=16$, $k=8$.",
            "$8+2s=18$, $s=5$."
          ]
        },
        {
          "soru": "$2x+3y=12$ ve $4x+ay=24$ sisteminin sonsuz çözümü varsa $a$ kaçtır?",
          "secenekler": [
            {
              "metin": "$3$",
              "yanilgi": "cozum-durumu"
            },
            {
              "metin": "$12$",
              "yanilgi": "cozum-durumu"
            },
            {
              "metin": "$2$",
              "yanilgi": "cozum-durumu"
            },
            {
              "metin": "$6$"
            }
          ],
          "dogru": 3,
          "cozum": [
            "İkinci denklem birincinin $2$ katı olmalıdır: $2\\cdot(2x+3y)=2\\cdot12$.",
            "$4x+6y=24$, yani $a=6$."
          ]
        },
        {
          "soru": "$\\dfrac{1}{x}+\\dfrac{1}{y}=5$ ve $\\dfrac{1}{x}-\\dfrac{1}{y}=1$ ise $x$ kaçtır?",
          "secenekler": [
            {
              "metin": "$3$",
              "yanilgi": "ters-unutma"
            },
            {
              "metin": "$\\dfrac{1}{2}$",
              "yanilgi": "istenen-karisti"
            },
            {
              "metin": "$\\dfrac{1}{3}$"
            },
            {
              "metin": "$\\dfrac{1}{6}$",
              "yanilgi": "katsayi-bolmeme"
            }
          ],
          "dogru": 2,
          "cozum": [
            "Toplarız: $\\frac{2}{x}=6$, $\\frac{1}{x}=3$.",
            "$x=\\frac{1}{3}$."
          ]
        }
      ],
      "soruTipleri": []
    },
    {
      "id": "basit-esitsizlikler",
      "ad": "Basit eşitsizlikler",
      "onkosullar": [
        "birinci-dereceden-denklemler"
      ],
      "ozet": "Eşitsizlik denklem gibi çözülür: karşıya geçen terimin işareti değişir, eşitsizliğin yönü değişmez.\nİki taraf negatif bir sayıyla çarpılır ya da bölünürse eşitsizliğin yönü değişir.\n$<$ ve $>$ işaretlerinde sınır çözüme girmez, $\\le$ ve $\\ge$ işaretlerinde girer.",
      "anlatim": [
        {
          "baslik": "Eşitsizliğin anlamı",
          "metin": "$x<4$, \"$4$'ten küçük bütün sayılar\" demektir; tek bir sayı değil, bir aralıktır. $\\le$ işareti sınırdaki sayıyı da içine alır.",
          "ornek": "$x\\le4$ için $4$ çözümdür, $x<4$ için değildir."
        },
        {
          "baslik": "Çözme adımları",
          "metin": "Sayıları bir tarafa, $x$'leri diğer tarafa geçiririz. Geçen terimin işareti değişir ama eşitsizliğin yönü değişmez. Pozitif sayıya bölmek de yönü değiştirmez.",
          "ornek": "$2x+3<11$ ise $2x<8$ ve $x<4$."
        },
        {
          "baslik": "Negatif sayıya bölme",
          "metin": "İki tarafı negatif bir sayıyla çarpar ya da bölersek yön ters döner. Bunun nedeni negatiflerde sıralamanın ters olmasıdır: $2<5$ ama $-2>-5$.",
          "ornek": "$-3x\\le12$ ise $x\\ge-4$."
        },
        {
          "baslik": "Çift taraflı eşitsizlik",
          "metin": "Üç bölüme de aynı işlemi uygularız: aynı sayıyı çıkarır, aynı sayıya böleriz.",
          "ornek": "$-1<2x+3\\le9$ ise $-4<2x\\le6$ ve $-2<x\\le3$."
        }
      ],
      "calisilmisOrnekler": [
        {
          "soru": "$4x-1\\ge7$ eşitsizliğini çözelim.",
          "adimlar": [
            "$4x\\ge8$.",
            "Pozitif sayıya böleriz, yön değişmez: $x\\ge2$."
          ],
          "cevap": "$x\\ge2$"
        },
        {
          "soru": "$1-2x>9$ eşitsizliğini çözelim.",
          "adimlar": [
            "$-2x>8$.",
            "$-2$'ye böleriz, yön değişir: $x<-4$."
          ],
          "cevap": "$x<-4$"
        },
        {
          "soru": "$-3\\le x<2$ aralığında kaç tam sayı vardır?",
          "adimlar": [
            "$-3$ dâhil, $2$ hariç: $-3,-2,-1,0,1$.",
            "$5$ tane."
          ],
          "cevap": "$5$"
        }
      ],
      "ipuclari": [
        "Önce $x$'i yalnız bırak; negatif sayıya böldüysen yönü çevirdiğinden emin ol.",
        "Tam sayı sorularında sınırın çözüme girip girmediğine bak, değerleri tek tek yaz."
      ],
      "yanilgilar": [
        {
          "id": "yon-cevirmeme",
          "ad": "Negatif sayıya bölünce yönü çevirmemek",
          "neden": "İşlem doğru yapılmış ama eşitsizlik işareti aynı bırakılmış (ya da gereksiz çevrilmiş).",
          "hatirlatma": "Yön yalnızca negatif sayıyla çarpma ya da bölmede değişir."
        },
        {
          "id": "sinir-hatasi",
          "ad": "Sınır değeri yanlış almak",
          "neden": "$<$ ile $\\le$ ayrımı gözden kaçmış.",
          "hatirlatma": "$<$ sınırı dışarıda bırakır, $\\le$ içeri alır."
        },
        {
          "id": "isaret-degistirmeme",
          "ad": "Karşıya geçen terimin işaretini değiştirmemek",
          "neden": "Sayı öbür tarafa aynı işaretle yazılmış.",
          "hatirlatma": "Karşıya geçen terim eşitsizlikte de işaret değiştirir."
        },
        {
          "id": "cift-tarafli",
          "ad": "Çift taraflı eşitsizlikte bir bölümü atlamak",
          "neden": "İşlem üç bölümün hepsine uygulanmamış.",
          "hatirlatma": "Çıkarma ve bölme, soldaki, ortadaki ve sağdaki ifadeye birlikte yapılır."
        },
        {
          "id": "eksik-dagitma",
          "ad": "Çarpanı parantezin tamamına dağıtmamak",
          "neden": "Yalnız ilk terim çarpılmış.",
          "hatirlatma": "Parantezin önündeki sayı içerideki her terimle çarpılır."
        },
        {
          "id": "dogal-sifir",
          "ad": "Sıfırı doğal sayılardan saymamak",
          "neden": "Sayım $1$'den başlatılmış.",
          "hatirlatma": "Doğal sayılar $0,1,2,\\dots$ diye başlar; $0$ da bir doğal sayıdır."
        }
      ],
      "sorular": [
        {
          "soru": "$2x+3<11$ eşitsizliğinin çözümü hangisidir?",
          "secenekler": [
            {
              "metin": "$x>4$",
              "yanilgi": "yon-cevirmeme"
            },
            {
              "metin": "$x<4$"
            },
            {
              "metin": "$x<7$",
              "yanilgi": "isaret-degistirmeme"
            },
            {
              "metin": "$x\\le4$",
              "yanilgi": "sinir-hatasi"
            }
          ],
          "dogru": 1,
          "cozum": [
            "$3$ karşıya geçer: $2x<8$.",
            "$2$ pozitif olduğundan yön değişmez: $x<4$."
          ]
        },
        {
          "soru": "$-3x\\le12$ eşitsizliğinin çözümü hangisidir?",
          "secenekler": [
            {
              "metin": "$x\\ge-4$"
            },
            {
              "metin": "$x\\le-4$",
              "yanilgi": "yon-cevirmeme"
            },
            {
              "metin": "$x\\ge4$",
              "yanilgi": "isaret-degistirmeme"
            },
            {
              "metin": "$x>-4$",
              "yanilgi": "sinir-hatasi"
            }
          ],
          "dogru": 0,
          "cozum": [
            "$-3$'e böleriz, yön değişir.",
            "$x\\ge-4$."
          ]
        },
        {
          "soru": "$5-2x>-3$ eşitsizliğini sağlayan en büyük $x$ tam sayısı kaçtır?",
          "secenekler": [
            {
              "metin": "$4$",
              "yanilgi": "sinir-hatasi"
            },
            {
              "metin": "$5$",
              "yanilgi": "yon-cevirmeme"
            },
            {
              "metin": "$-2$",
              "yanilgi": "isaret-degistirmeme"
            },
            {
              "metin": "$3$"
            }
          ],
          "dogru": 3,
          "cozum": [
            "$-2x>-8$; $-2$'ye bölünce yön değişir: $x<4$.",
            "$4$ dâhil değildir; en büyük tam sayı $3$'tür."
          ]
        },
        {
          "soru": "$-1<2x+3\\le9$ eşitsizliğini sağlayan kaç tane $x$ tam sayısı vardır?",
          "secenekler": [
            {
              "metin": "$6$",
              "yanilgi": "sinir-hatasi"
            },
            {
              "metin": "$4$",
              "yanilgi": "sinir-hatasi"
            },
            {
              "metin": "$5$"
            },
            {
              "metin": "$10$",
              "yanilgi": "cift-tarafli"
            }
          ],
          "dogru": 2,
          "cozum": [
            "Üç bölümden $3$ çıkarırız: $-4<2x\\le6$. $2$'ye böleriz: $-2<x\\le3$.",
            "Tam sayılar: $-1,0,1,2,3$; $5$ tane."
          ]
        },
        {
          "soru": "$\\dfrac{x-1}{3}<\\dfrac{x+2}{4}$ eşitsizliğini sağlayan en büyük $x$ tam sayısı kaçtır?",
          "secenekler": [
            {
              "metin": "$10$",
              "yanilgi": "sinir-hatasi"
            },
            {
              "metin": "$9$"
            },
            {
              "metin": "$2$",
              "yanilgi": "eksik-dagitma"
            },
            {
              "metin": "$1$",
              "yanilgi": "isaret-degistirmeme"
            }
          ],
          "dogru": 1,
          "cozum": [
            "$12$ ile çarparız (pozitif, yön değişmez): $4(x-1)<3(x+2)$.",
            "$4x-4<3x+6$, $x<10$; en büyük tam sayı $9$'dur."
          ]
        },
        {
          "soru": "$3(x-2)\\ge5x+4$ eşitsizliğinin çözümü hangisidir?",
          "secenekler": [
            {
              "metin": "$x\\le-5$"
            },
            {
              "metin": "$x\\ge-5$",
              "yanilgi": "yon-cevirmeme"
            },
            {
              "metin": "$x\\le5$",
              "yanilgi": "isaret-degistirmeme"
            },
            {
              "metin": "$x\\le-3$",
              "yanilgi": "eksik-dagitma"
            }
          ],
          "dogru": 0,
          "cozum": [
            "$3x-6\\ge5x+4$, $-2x\\ge10$.",
            "$-2$'ye bölünce yön değişir: $x\\le-5$."
          ]
        },
        {
          "soru": "$4x-7<13$ eşitsizliğini sağlayan kaç tane doğal sayı vardır?",
          "secenekler": [
            {
              "metin": "$4$",
              "yanilgi": "dogal-sifir"
            },
            {
              "metin": "$6$",
              "yanilgi": "sinir-hatasi"
            },
            {
              "metin": "$2$",
              "yanilgi": "isaret-degistirmeme"
            },
            {
              "metin": "$5$"
            }
          ],
          "dogru": 3,
          "cozum": [
            "$4x<20$, $x<5$.",
            "Doğal sayılar: $0,1,2,3,4$; $5$ tane."
          ]
        },
        {
          "soru": "Üç katının $4$ eksiği $20$'den küçük olan en büyük tam sayı kaçtır?",
          "secenekler": [
            {
              "metin": "$8$",
              "yanilgi": "sinir-hatasi"
            },
            {
              "metin": "$5$",
              "yanilgi": "isaret-degistirmeme"
            },
            {
              "metin": "$7$"
            },
            {
              "metin": "$9$",
              "yanilgi": "yon-cevirmeme"
            }
          ],
          "dogru": 2,
          "cozum": [
            "$3x-4<20$, $3x<24$, $x<8$.",
            "$8$ dâhil değildir; en büyük tam sayı $7$'dir."
          ]
        }
      ],
      "soruTipleri": [
        {
          "sablon": "esitsizlik-tam-sayi",
          "zorluk": [
            1,
            3
          ]
        }
      ]
    },
    {
      "id": "esitsizliklerde-aralik",
      "ad": "Eşitsizliklerde aralık işlemleri",
      "onkosullar": [
        "basit-esitsizlikler"
      ],
      "ozet": "Aynı yönlü iki eşitsizlik taraf tarafa toplanır ama taraf tarafa çıkarılmaz; çıkarma için ikinci eşitsizlik $-1$ ile çarpılıp toplanır.\nAralık $0$'ı içeriyorsa $x^2$'nin en küçük değeri $0$'dır; en büyük değer mutlak değerce büyük uçtan gelir.\nÇarpımın en büyük ve en küçük değeri uçların dört çarpımı arasından seçilir.",
      "anlatim": [
        {
          "baslik": "Aralığı dönüştürme",
          "metin": "$x$'in aralığından $ax+b$'nin aralığını bulmak için üç bölümü de önce $a$ ile çarpar, sonra $b$ ekleriz. $a$ negatifse uçlar yer değiştirir.",
          "ornek": "$-3<x<4$ ise $-2x$ için $-8<-2x<6$."
        },
        {
          "baslik": "Toplama ve çıkarma",
          "metin": "Aynı yönlü eşitsizlikler taraf tarafa toplanır. Çıkarmak yerine ikincisini $-1$ ile çarpıp toplarız: en küçük fark, küçük uçtan büyük uç çıkarılarak bulunur.",
          "ornek": "$1<x<4$ ve $2<y<7$ ise $-7<-y<-2$ ve $-6<x-y<2$."
        },
        {
          "baslik": "Kare alma",
          "metin": "Uçların karesini alıp aralarına yazmak yanlıştır. Aralık $0$'ı içeriyorsa en küçük kare $0$'dır.",
          "ornek": "$-3<x<2$ ise $0\\le x^2<9$."
        },
        {
          "baslik": "Çarpımın sınırları",
          "metin": "$x\\cdot y$ için uçların dört çarpımını hesaplar, en küçüğünü ve en büyüğünü seçeriz.",
          "ornek": "$-2\\le x\\le3$ ve $1\\le y\\le4$ için uç çarpımları $-2,-8,3,12$'dir; $-8\\le x\\cdot y\\le12$."
        }
      ],
      "calisilmisOrnekler": [
        {
          "soru": "$1\\le x\\le5$ ise $3-x$ hangi aralıktadır?",
          "adimlar": [
            "$-5\\le-x\\le-1$.",
            "$3$ ekleriz: $-2\\le3-x\\le2$."
          ],
          "cevap": "$-2\\le3-x\\le2$"
        },
        {
          "soru": "$2<a<6$ ve $1<b<3$ ise $a-b$ hangi aralıktadır?",
          "adimlar": [
            "$-3<-b<-1$.",
            "Toplarız: $-1<a-b<5$."
          ],
          "cevap": "$-1<a-b<5$"
        },
        {
          "soru": "$-1\\le x\\le4$ ise $x^2$ en az ve en çok kaçtır?",
          "adimlar": [
            "Aralık $0$'ı içerir: en az $0$.",
            "$(-1)^2=1$, $4^2=16$: en çok $16$."
          ],
          "cevap": "$0$ ve $16$"
        }
      ],
      "ipuclari": [
        "Negatif sayıyla çarpınca uçların yer değiştirdiğini unutma.",
        "Çıkarma yerine \"eksiyle çarp, sonra topla\" yolunu kullan. Karede aralığın $0$'ı içerip içermediğine bak."
      ],
      "yanilgilar": [
        {
          "id": "negatif-carpma",
          "ad": "Negatifle çarpınca uçları değiştirmemek",
          "neden": "Uçlar çarpılmış ama eşitsizlik yönü korunmuş.",
          "hatirlatma": "Negatif sayıyla çarpınca küçük uç büyür: $2<5$ ama $-2>-5$."
        },
        {
          "id": "taraf-cikarma",
          "ad": "Eşitsizlikleri taraf tarafa çıkarmak",
          "neden": "Küçük uçtan küçük uç, büyük uçtan büyük uç çıkarılmış.",
          "hatirlatma": "Taraf tarafa çıkarma yapılmaz; ikinciyi $-1$ ile çarpıp topla."
        },
        {
          "id": "kare-alma",
          "ad": "Uçların karesini doğrudan aralık yapmak",
          "neden": "Aralığın $0$'ı içerdiği görülmemiş.",
          "hatirlatma": "Aralık $0$'dan geçiyorsa karenin en küçük değeri $0$'dır."
        },
        {
          "id": "uc-secimi",
          "ad": "Yanlış uçları kullanmak",
          "neden": "Uçlardan yalnız biri dönüştürülmüş ya da en büyük değer yanlış uçtan alınmış.",
          "hatirlatma": "Bütün uçlara aynı işlemi uygula; çarpımda dört uç çarpımını da hesapla."
        },
        {
          "id": "sinir-hatasi",
          "ad": "Uçların dâhil olup olmadığını karıştırmak",
          "neden": "Dâhil olmayan bir uç alınmış ya da alınabilen bir değer dışarıda bırakılmış.",
          "hatirlatma": "Tam sayılarda $x<4$ ise en büyük değer $3$'tür. Bir değere gerçekten ulaşılıyorsa $\\le$ yazılır."
        }
      ],
      "sorular": [
        {
          "soru": "$-2<x<5$ ise $2x-1$ ifadesi hangi aralıktadır?",
          "secenekler": [
            {
              "metin": "$-5<2x-1<10$",
              "yanilgi": "uc-secimi"
            },
            {
              "metin": "$-5<2x-1<9$"
            },
            {
              "metin": "$-4<2x-1<10$",
              "yanilgi": "uc-secimi"
            },
            {
              "metin": "$-3<2x-1<4$",
              "yanilgi": "uc-secimi"
            }
          ],
          "dogru": 1,
          "cozum": [
            "$2$ ile çarparız: $-4<2x<10$.",
            "$1$ çıkarırız: $-5<2x-1<9$."
          ]
        },
        {
          "soru": "$-3<x<4$ ise $-2x$ ifadesi hangi aralıktadır?",
          "secenekler": [
            {
              "metin": "$-8<-2x<6$"
            },
            {
              "metin": "$-6<-2x<8$",
              "yanilgi": "negatif-carpma"
            },
            {
              "metin": "$6<-2x<-8$",
              "yanilgi": "negatif-carpma"
            },
            {
              "metin": "$-4<-2x<3$",
              "yanilgi": "uc-secimi"
            }
          ],
          "dogru": 0,
          "cozum": [
            "$-2$ ile çarpınca yön değişir: $6>-2x>-8$.",
            "Küçükten büyüğe yazarız: $-8<-2x<6$."
          ]
        },
        {
          "soru": "$1<x<4$ ve $2<y<7$ ise $x-y$ ifadesinin en geniş aralığı hangisidir?",
          "secenekler": [
            {
              "metin": "$-1<x-y<-3$",
              "yanilgi": "taraf-cikarma"
            },
            {
              "metin": "$-3<x-y<-1$",
              "yanilgi": "taraf-cikarma"
            },
            {
              "metin": "$3<x-y<11$",
              "yanilgi": "uc-secimi"
            },
            {
              "metin": "$-6<x-y<2$"
            }
          ],
          "dogru": 3,
          "cozum": [
            "$y$'yi $-1$ ile çarparız: $-7<-y<-2$.",
            "Taraf tarafa toplarız: $1-7<x-y<4-2$, yani $-6<x-y<2$."
          ]
        },
        {
          "soru": "$-3<x<2$ ise $x^2$ hangi aralıktadır?",
          "secenekler": [
            {
              "metin": "$4<x^2<9$",
              "yanilgi": "kare-alma"
            },
            {
              "metin": "$0<x^2<9$",
              "yanilgi": "sinir-hatasi"
            },
            {
              "metin": "$0\\le x^2<9$"
            },
            {
              "metin": "$0\\le x^2<4$",
              "yanilgi": "uc-secimi"
            }
          ],
          "dogru": 2,
          "cozum": [
            "Aralık $0$'ı içerir, bu yüzden $x^2$ en az $0$ olur ve $x=0$ için buna ulaşır.",
            "Mutlak değerce büyük uç $-3$'tür: $x^2<9$."
          ]
        },
        {
          "soru": "$-2\\le x\\le3$ ve $1\\le y\\le4$ ise $x\\cdot y$ en çok kaç olur?",
          "secenekler": [
            {
              "metin": "$7$",
              "yanilgi": "uc-secimi"
            },
            {
              "metin": "$12$"
            },
            {
              "metin": "$3$",
              "yanilgi": "uc-secimi"
            },
            {
              "metin": "$8$",
              "yanilgi": "negatif-carpma"
            }
          ],
          "dogru": 1,
          "cozum": [
            "Uç çarpımları: $-2\\cdot1=-2$, $-2\\cdot4=-8$, $3\\cdot1=3$, $3\\cdot4=12$.",
            "En büyüğü $12$'dir."
          ]
        },
        {
          "soru": "$x$ ve $y$ tam sayı, $-3<x<4$ ve $-2<y<5$ ise $x+y$ en çok kaçtır?",
          "secenekler": [
            {
              "metin": "$7$"
            },
            {
              "metin": "$9$",
              "yanilgi": "sinir-hatasi"
            },
            {
              "metin": "$8$",
              "yanilgi": "sinir-hatasi"
            },
            {
              "metin": "$6$",
              "yanilgi": "sinir-hatasi"
            }
          ],
          "dogru": 0,
          "cozum": [
            "$x$ en çok $3$, $y$ en çok $4$ olabilir.",
            "$3+4=7$."
          ]
        },
        {
          "soru": "$x$ bir gerçek sayı ve $-4\\le x<3$ ise $x^2$ kaç farklı tam sayı değeri alabilir?",
          "secenekler": [
            {
              "metin": "$16$",
              "yanilgi": "sinir-hatasi"
            },
            {
              "metin": "$7$",
              "yanilgi": "kare-alma"
            },
            {
              "metin": "$9$",
              "yanilgi": "uc-secimi"
            },
            {
              "metin": "$17$"
            }
          ],
          "dogru": 3,
          "cozum": [
            "Aralık $0$'ı içerir ve $-4$ dâhildir: $0\\le x^2\\le16$.",
            "$0$'dan $16$'ya kadar $17$ tam sayı vardır."
          ]
        },
        {
          "soru": "$a<b<0$ ise aşağıdakilerden hangisi her zaman doğrudur?",
          "secenekler": [
            {
              "metin": "$-a<-b$",
              "yanilgi": "negatif-carpma"
            },
            {
              "metin": "$\\dfrac{1}{a}<\\dfrac{1}{b}$",
              "yanilgi": "negatif-carpma"
            },
            {
              "metin": "$a^2>b^2$"
            },
            {
              "metin": "$a\\cdot b<0$",
              "yanilgi": "negatif-carpma"
            }
          ],
          "dogru": 2,
          "cozum": [
            "$a$, $0$'a daha uzaktır; karesi daha büyüktür: örneğin $-3<-2$ ve $9>4$.",
            "$-1$ ile çarpınca yön değişir ($-a>-b$); iki negatifin çarpımı pozitiftir; $\\frac{1}{-3}>\\frac{1}{-2}$ olduğundan üçüncü de yanlıştır."
          ]
        }
      ],
      "soruTipleri": []
    },
    {
      "id": "mutlak-deger-tanimi",
      "ad": "Mutlak değerin anlamı ve özellikleri",
      "onkosullar": [
        "tam-sayilar-toplama-cikarma",
        "basit-esitsizlikler"
      ],
      "ozet": "$|x|$, $x$'in sayı doğrusunda sıfıra uzaklığıdır; hiçbir zaman negatif olmaz.\n$x\\ge0$ ise $|x|=x$, $x<0$ ise $|x|=-x$ (yani pozitif olan hâli) yazılır.\n$|a-b|$, $a$ ile $b$ arasındaki uzaklıktır ve $|a-b|=|b-a|$ olur.",
      "anlatim": [
        {
          "baslik": "Uzaklık olarak mutlak değer",
          "metin": "Mutlak değer bir sayının sıfıra uzaklığıdır. Uzaklık negatif olamayacağı için sonuç $0$ ya da pozitiftir.",
          "ornek": "$|-7|=7$, $|3|=3$, $|0|=0$."
        },
        {
          "baslik": "Mutlak değerin içi bir işlemse",
          "metin": "Önce içerideki işlemi bitiririz, sonra mutlak değeri alırız. Terimlerin mutlak değerini ayrı ayrı alıp toplamak genellikle yanlış sonuç verir.",
          "ornek": "$|3-8|=|-5|=5$; oysa $|3|+|8|=11$."
        },
        {
          "baslik": "Harfli ifadeyi dışarı çıkarma",
          "metin": "İçerisi pozitifse aynen, negatifse $-1$ ile çarpılarak çıkar. $-x$ ifadesi negatif demek değildir: $x<0$ ise $-x$ pozitiftir.",
          "ornek": "$2<x<5$ ise $|x-5|=-(x-5)=5-x$."
        },
        {
          "baslik": "En küçük değer ve sıfır toplam",
          "metin": "Mutlak değer en az $0$ olabilir. İki mutlak değerin toplamı $0$ ise ikisi de $0$'dır.",
          "ornek": "$|x-4|+6$ en az $6$ olur; $|x-3|+|y+2|=0$ ise $x=3$ ve $y=-2$."
        }
      ],
      "calisilmisOrnekler": [
        {
          "soru": "$|2-9|-|-3|$ işleminin sonucu kaçtır?",
          "adimlar": [
            "$|2-9|=|-7|=7$ ve $|-3|=3$.",
            "$7-3=4$."
          ],
          "cevap": "$4$"
        },
        {
          "soru": "$x<-1$ ise $|x+1|$ ifadesinin eşiti nedir?",
          "adimlar": [
            "$x+1$ negatiftir.",
            "$|x+1|=-(x+1)=-x-1$."
          ],
          "cevap": "$-x-1$"
        },
        {
          "soru": "$10-|x+2|$ ifadesinin en büyük değeri kaçtır?",
          "adimlar": [
            "$|x+2|$ en az $0$ olur.",
            "$10-0=10$."
          ],
          "cevap": "$10$"
        }
      ],
      "ipuclari": [
        "Mutlak değerin içi pozitif mi negatif mi? Önce buna karar ver.",
        "İçerisi negatifse ifadeyi $-1$ ile çarparak çıkar. Mutlak değerin kendisi en az $0$'dır."
      ],
      "yanilgilar": [
        {
          "id": "isaret-kaldi",
          "ad": "Mutlak değerden negatif sonuç çıkarmak",
          "neden": "İçerideki eksi işareti aynen dışarı taşınmış.",
          "hatirlatma": "$|-5|=5$: mutlak değerin sonucu negatif olamaz."
        },
        {
          "id": "icini-ayri-alma",
          "ad": "İçerideki terimleri ayrı ayrı mutlak değere almak",
          "neden": "İşlem bitirilmeden mutlak değer uygulanmış ya da uzaklıkta işaret hatası yapılmış.",
          "hatirlatma": "Önce içerideki işlemi bitir; $a$ ile $b$ arasındaki uzaklık $|a-b|$'dir."
        },
        {
          "id": "islem-isareti",
          "ad": "Mutlak değerin önündeki işareti atlamak",
          "neden": "Çıkarılması gereken terim toplanmış.",
          "hatirlatma": "$-|-2|=-2$: önündeki eksi, mutlak değer alındıktan sonra da durur."
        },
        {
          "id": "degisken-isareti",
          "ad": "Harfli ifadeyi yanlış işaretle çıkarmak",
          "neden": "İçerinin işareti incelenmeden ifade aynen yazılmış.",
          "hatirlatma": "İçerisi negatifse $|A|=-A$ yazılır; örnek bir sayı deneyerek kontrol et."
        },
        {
          "id": "sifir-toplam",
          "ad": "Sıfır toplam koşulunu yanlış kullanmak",
          "neden": "İçerideki ifadeyi sıfır yapan değerin işareti karışmış.",
          "hatirlatma": "$|x-3|=0$ ise $x=3$, $|y+2|=0$ ise $y=-2$."
        },
        {
          "id": "en-kucuk",
          "ad": "En küçük değeri yanlış yerde aramak",
          "neden": "Mutlak değerin en az $0$ olabileceği kullanılmamış.",
          "hatirlatma": "İfadeyi en küçük yapmak için mutlak değeri $0$ al."
        }
      ],
      "sorular": [
        {
          "soru": "$|-7|+|3|-|-2|$ işleminin sonucu kaçtır?",
          "secenekler": [
            {
              "metin": "$-2$",
              "yanilgi": "isaret-kaldi"
            },
            {
              "metin": "$8$"
            },
            {
              "metin": "$12$",
              "yanilgi": "islem-isareti"
            },
            {
              "metin": "$-6$",
              "yanilgi": "isaret-kaldi"
            }
          ],
          "dogru": 1,
          "cozum": [
            "$|-7|=7$, $|3|=3$, $|-2|=2$.",
            "$7+3-2=8$."
          ]
        },
        {
          "soru": "$|3-8|$ ifadesinin değeri kaçtır?",
          "secenekler": [
            {
              "metin": "$5$"
            },
            {
              "metin": "$-5$",
              "yanilgi": "isaret-kaldi"
            },
            {
              "metin": "$11$",
              "yanilgi": "icini-ayri-alma"
            },
            {
              "metin": "$-11$",
              "yanilgi": "icini-ayri-alma"
            }
          ],
          "dogru": 0,
          "cozum": [
            "Önce içerisi: $3-8=-5$.",
            "$|-5|=5$."
          ]
        },
        {
          "soru": "$x<0$ ise $|x|+|-x|+x$ ifadesinin eşiti hangisidir?",
          "secenekler": [
            {
              "metin": "$x$",
              "yanilgi": "degisken-isareti"
            },
            {
              "metin": "$3x$",
              "yanilgi": "degisken-isareti"
            },
            {
              "metin": "$0$",
              "yanilgi": "degisken-isareti"
            },
            {
              "metin": "$-x$"
            }
          ],
          "dogru": 3,
          "cozum": [
            "$x<0$ iken $|x|=-x$ ve $|-x|=-x$ olur.",
            "$-x-x+x=-x$ (örneğin $x=-2$ için $2+2-2=2$)."
          ]
        },
        {
          "soru": "$2<x<5$ ise $|x-2|+|x-5|$ ifadesinin eşiti hangisidir?",
          "secenekler": [
            {
              "metin": "$2x-7$",
              "yanilgi": "degisken-isareti"
            },
            {
              "metin": "$-3$",
              "yanilgi": "isaret-kaldi"
            },
            {
              "metin": "$3$"
            },
            {
              "metin": "$7-2x$",
              "yanilgi": "degisken-isareti"
            }
          ],
          "dogru": 2,
          "cozum": [
            "$x-2>0$ olduğundan $|x-2|=x-2$; $x-5<0$ olduğundan $|x-5|=5-x$.",
            "$x-2+5-x=3$."
          ]
        },
        {
          "soru": "$a<b<0$ ise $|a-b|+|a|$ ifadesinin eşiti hangisidir?",
          "secenekler": [
            {
              "metin": "$2a-b$",
              "yanilgi": "degisken-isareti"
            },
            {
              "metin": "$b-2a$"
            },
            {
              "metin": "$-b$",
              "yanilgi": "degisken-isareti"
            },
            {
              "metin": "$b$",
              "yanilgi": "degisken-isareti"
            }
          ],
          "dogru": 1,
          "cozum": [
            "$a-b<0$ olduğundan $|a-b|=b-a$; $a<0$ olduğundan $|a|=-a$.",
            "$b-a-a=b-2a$."
          ]
        },
        {
          "soru": "$|x-3|+|y+2|=0$ ise $x+y$ kaçtır?",
          "secenekler": [
            {
              "metin": "$1$"
            },
            {
              "metin": "$5$",
              "yanilgi": "sifir-toplam"
            },
            {
              "metin": "$-1$",
              "yanilgi": "sifir-toplam"
            },
            {
              "metin": "$-5$",
              "yanilgi": "sifir-toplam"
            }
          ],
          "dogru": 0,
          "cozum": [
            "Toplamın $0$ olması için iki mutlak değer de $0$ olmalıdır: $x=3$, $y=-2$.",
            "$3+(-2)=1$."
          ]
        },
        {
          "soru": "Sayı doğrusunda $-3$ ile $5$ arasındaki uzaklık kaç birimdir?",
          "secenekler": [
            {
              "metin": "$2$",
              "yanilgi": "icini-ayri-alma"
            },
            {
              "metin": "$-8$",
              "yanilgi": "isaret-kaldi"
            },
            {
              "metin": "$-2$",
              "yanilgi": "icini-ayri-alma"
            },
            {
              "metin": "$8$"
            }
          ],
          "dogru": 3,
          "cozum": [
            "Uzaklık $|-3-5|$ ile bulunur.",
            "$|-8|=8$."
          ]
        },
        {
          "soru": "$|x-4|+6$ ifadesinin alabileceği en küçük değer kaçtır?",
          "secenekler": [
            {
              "metin": "$2$",
              "yanilgi": "en-kucuk"
            },
            {
              "metin": "$10$",
              "yanilgi": "en-kucuk"
            },
            {
              "metin": "$6$"
            },
            {
              "metin": "$0$",
              "yanilgi": "en-kucuk"
            }
          ],
          "dogru": 2,
          "cozum": [
            "$|x-4|$ en az $0$ olur ($x=4$ için).",
            "$0+6=6$."
          ]
        }
      ],
      "soruTipleri": [
        {
          "sablon": "mutlak-deger",
          "zorluk": [
            1,
            1
          ]
        }
      ]
    },
    {
      "id": "mutlak-degerli-denklemler",
      "ad": "Mutlak değerli denklem ve eşitsizlikler",
      "onkosullar": [
        "mutlak-deger-tanimi",
        "birinci-dereceden-denklemler"
      ],
      "ozet": "$|A|=c$ denkleminde $c>0$ ise $A=c$ ve $A=-c$ çözülür; $c=0$ ise tek denklem kalır; $c<0$ ise çözüm yoktur.\n$|A|<c$ ise $-c<A<c$ (tek aralık); $|A|>c$ ise $A<-c$ veya $A>c$ (iki ayrı bölge) olur.\n$|A|=|B|$ ise $A=B$ veya $A=-B$ olur.",
      "anlatim": [
        {
          "baslik": "Mutlak değerli denklem",
          "metin": "Sıfıra uzaklığı $c$ olan iki sayı vardır: $c$ ve $-c$. Bu yüzden iki ayrı denklem yazarız.",
          "ornek": "$|x-3|=5$ ise $x-3=5$ veya $x-3=-5$; $x=8$ veya $x=-2$."
        },
        {
          "baslik": "Sağ tarafın işareti",
          "metin": "Mutlak değer negatif olamaz. Sağ taraf negatifse çözüm yoktur, $0$ ise tek çözüm vardır.",
          "ornek": "$|x+2|=-3$ çözümsüzdür; $|x+2|=0$ için $x=-2$."
        },
        {
          "baslik": "Küçüktür eşitsizliği",
          "metin": "Sıfıra uzaklığı $c$'den küçük olan sayılar $-c$ ile $c$ arasındadır: tek aralık.",
          "ornek": "$|x-1|<4$ ise $-4<x-1<4$, yani $-3<x<5$."
        },
        {
          "baslik": "Büyüktür eşitsizliği",
          "metin": "Sıfıra uzaklığı $c$'den büyük olanlar iki yandadır; \"veya\" ile yazılır.",
          "ornek": "$|x+3|\\ge2$ ise $x+3\\le-2$ veya $x+3\\ge2$, yani $x\\le-5$ veya $x\\ge-1$."
        }
      ],
      "calisilmisOrnekler": [
        {
          "soru": "$|2x-3|=9$ denklemini çözelim.",
          "adimlar": [
            "$2x-3=9$ ise $x=6$.",
            "$2x-3=-9$ ise $x=-3$."
          ],
          "cevap": "$6$ ve $-3$"
        },
        {
          "soru": "$|x-5|\\le2$ eşitsizliğini sağlayan kaç tam sayı vardır?",
          "adimlar": [
            "$-2\\le x-5\\le2$, $3\\le x\\le7$.",
            "$3,4,5,6,7$: $5$ tane."
          ],
          "cevap": "$5$"
        },
        {
          "soru": "$|x|=|x-6|$ denklemini çözelim.",
          "adimlar": [
            "$x=x-6$ olamaz.",
            "$x=-(x-6)$ ise $2x=6$, $x=3$."
          ],
          "cevap": "$3$"
        }
      ],
      "ipuclari": [
        "$|A|=c$ için iki denklem yaz; önce $c$'nin negatif olmadığına bak.",
        "Küçüktür işareti tek aralık, büyüktür işareti iki ayrı bölge verir."
      ],
      "yanilgilar": [
        {
          "id": "tek-cozum",
          "ad": "Yalnız pozitif durumu çözmek",
          "neden": "$A=-c$ denklemi yazılmamış ya da negatif çözümler sayılmamış.",
          "hatirlatma": "Sıfıra uzaklığı $c$ olan iki sayı vardır; ikisini de çöz."
        },
        {
          "id": "isaret-hatasi",
          "ad": "İkinci denklemde işareti yanlış almak",
          "neden": "Eksi yalnız bir terime uygulanmış ya da çözümün işareti ters yazılmış.",
          "hatirlatma": "$A=-c$ yazarken $A$'yı aynen bırak, yalnız sağ tarafın işaretini değiştir."
        },
        {
          "id": "negatif-sonuc",
          "ad": "Mutlak değeri negatif bir sayıya eşit saymak",
          "neden": "Sağ tarafın negatif olduğu görülmemiş.",
          "hatirlatma": "$|A|$ negatif olamaz; sağ taraf negatifse çözüm yoktur."
        },
        {
          "id": "aralik-karisti",
          "ad": "Küçüktür ile büyüktür biçimlerini karıştırmak",
          "neden": "İki bölge yerine tek aralık (ya da tersi) yazılmış.",
          "hatirlatma": "$|A|<c$ tek aralık; $|A|>c$ iki ayrı bölgedir."
        },
        {
          "id": "sinir-hatasi",
          "ad": "Uçları yanlış saymak",
          "neden": "Dâhil olmayan uçlar sayılmış ya da dâhil olanlar atılmış.",
          "hatirlatma": "$<$ uçları dışarıda bırakır, $\\le$ içeri alır."
        }
      ],
      "sorular": [
        {
          "soru": "$|x-3|=5$ denkleminin çözüm kümesi hangisidir?",
          "secenekler": [
            {
              "metin": "$\\{8\\}$",
              "yanilgi": "tek-cozum"
            },
            {
              "metin": "$\\{-2,\\ 8\\}$"
            },
            {
              "metin": "$\\{2,\\ 8\\}$",
              "yanilgi": "isaret-hatasi"
            },
            {
              "metin": "$\\{-8,\\ 2\\}$",
              "yanilgi": "isaret-hatasi"
            }
          ],
          "dogru": 1,
          "cozum": [
            "$x-3=5$ ise $x=8$.",
            "$x-3=-5$ ise $x=-2$."
          ]
        },
        {
          "soru": "$|2x+1|=7$ denklemini sağlayan $x$ değerlerinin toplamı kaçtır?",
          "secenekler": [
            {
              "metin": "$-1$"
            },
            {
              "metin": "$3$",
              "yanilgi": "tek-cozum"
            },
            {
              "metin": "$7$",
              "yanilgi": "isaret-hatasi"
            },
            {
              "metin": "$1$",
              "yanilgi": "isaret-hatasi"
            }
          ],
          "dogru": 0,
          "cozum": [
            "$2x+1=7$ ise $x=3$; $2x+1=-7$ ise $x=-4$.",
            "$3+(-4)=-1$."
          ]
        },
        {
          "soru": "$|x+2|=-3$ denkleminin kaç çözümü vardır?",
          "secenekler": [
            {
              "metin": "$1$",
              "yanilgi": "negatif-sonuc"
            },
            {
              "metin": "$2$",
              "yanilgi": "negatif-sonuc"
            },
            {
              "metin": "Sonsuz çoklukta",
              "yanilgi": "negatif-sonuc"
            },
            {
              "metin": "$0$"
            }
          ],
          "dogru": 3,
          "cozum": [
            "Mutlak değer en az $0$'dır, $-3$'e eşit olamaz.",
            "Çözüm yoktur; çözüm sayısı $0$'dır."
          ]
        },
        {
          "soru": "$|x-1|<4$ eşitsizliğini sağlayan kaç tane $x$ tam sayısı vardır?",
          "secenekler": [
            {
              "metin": "$5$",
              "yanilgi": "tek-cozum"
            },
            {
              "metin": "$9$",
              "yanilgi": "sinir-hatasi"
            },
            {
              "metin": "$7$"
            },
            {
              "metin": "$8$",
              "yanilgi": "sinir-hatasi"
            }
          ],
          "dogru": 2,
          "cozum": [
            "$-4<x-1<4$, yani $-3<x<5$.",
            "Tam sayılar $-2,-1,0,1,2,3,4$; $7$ tane."
          ]
        },
        {
          "soru": "$|x+3|\\ge2$ eşitsizliğinin çözümü hangisidir?",
          "secenekler": [
            {
              "metin": "$-5\\le x\\le-1$",
              "yanilgi": "aralik-karisti"
            },
            {
              "metin": "$x\\le-5$ veya $x\\ge-1$"
            },
            {
              "metin": "$x\\ge-1$",
              "yanilgi": "tek-cozum"
            },
            {
              "metin": "$x\\le1$ veya $x\\ge5$",
              "yanilgi": "isaret-hatasi"
            }
          ],
          "dogru": 1,
          "cozum": [
            "$x+3\\le-2$ veya $x+3\\ge2$.",
            "$x\\le-5$ veya $x\\ge-1$."
          ]
        },
        {
          "soru": "$|x-2|=|x+4|$ denklemini sağlayan $x$ kaçtır?",
          "secenekler": [
            {
              "metin": "$-1$"
            },
            {
              "metin": "$1$",
              "yanilgi": "isaret-hatasi"
            },
            {
              "metin": "$3$",
              "yanilgi": "isaret-hatasi"
            },
            {
              "metin": "$-3$",
              "yanilgi": "isaret-hatasi"
            }
          ],
          "dogru": 0,
          "cozum": [
            "$x-2=x+4$ olamaz. Öteki durum: $x-2=-(x+4)$.",
            "$2x=-2$, $x=-1$ ($|-3|=|3|$ sağlanır)."
          ]
        },
        {
          "soru": "$|3-x|\\le1$ eşitsizliğini sağlayan $x$ tam sayılarının toplamı kaçtır?",
          "secenekler": [
            {
              "metin": "$7$",
              "yanilgi": "tek-cozum"
            },
            {
              "metin": "$3$",
              "yanilgi": "sinir-hatasi"
            },
            {
              "metin": "$10$",
              "yanilgi": "tek-cozum"
            },
            {
              "metin": "$9$"
            }
          ],
          "dogru": 3,
          "cozum": [
            "$-1\\le3-x\\le1$, yani $2\\le x\\le4$.",
            "$2+3+4=9$."
          ]
        },
        {
          "soru": "$\\big||x|-2\\big|=3$ denkleminin kaç farklı gerçek kökü vardır?",
          "secenekler": [
            {
              "metin": "$4$",
              "yanilgi": "negatif-sonuc"
            },
            {
              "metin": "$3$",
              "yanilgi": "negatif-sonuc"
            },
            {
              "metin": "$2$"
            },
            {
              "metin": "$1$",
              "yanilgi": "tek-cozum"
            }
          ],
          "dogru": 2,
          "cozum": [
            "$|x|-2=3$ ise $|x|=5$, $x=\\pm5$.",
            "$|x|-2=-3$ ise $|x|=-1$ olur; bu olamaz. Toplam $2$ kök."
          ]
        }
      ],
      "soruTipleri": [
        {
          "sablon": "mutlak-deger",
          "zorluk": [
            2,
            3
          ]
        }
      ]
    },
    {
      "id": "uslu-sayilarda-islemler",
      "ad": "Üslü sayılarda işlemler",
      "onkosullar": [
        "us-alma",
        "kesirlerde-carpma-bolme"
      ],
      "ozet": "Tabanlar aynıysa: $a^m\\cdot a^n=a^{m+n}$, $a^m:a^n=a^{m-n}$, $(a^m)^n=a^{m\\cdot n}$.\n$a\\neq0$ için $a^0=1$ ve $a^{-n}=\\frac{1}{a^n}$; kesirde $\\left(\\frac{a}{b}\\right)^{-n}=\\left(\\frac{b}{a}\\right)^n$.\nToplamada üsler toplanmaz: $3^5+3^5+3^5=3\\cdot3^5=3^6$.",
      "anlatim": [
        {
          "baslik": "Çarpma ve bölme",
          "metin": "Aynı tabanlı sayılar çarpılırken üsler toplanır, bölünürken çıkarılır; taban değişmez. Tabanlar farklıysa önce aynı tabana çeviririz.",
          "ornek": "$4^3\\cdot8^2=(2^2)^3\\cdot(2^3)^2=2^6\\cdot2^6=2^{12}$."
        },
        {
          "baslik": "Üssün üssü",
          "metin": "Üslü bir sayının kuvveti alınırken üsler çarpılır.",
          "ornek": "$(3^2)^3=3^2\\cdot3^2\\cdot3^2=3^6$."
        },
        {
          "baslik": "Sıfır ve negatif üs",
          "metin": "Sıfırdan farklı her sayının sıfırıncı kuvveti $1$'dir. Negatif üs sayıyı negatif yapmaz, ters çevirir.",
          "ornek": "$2^{-3}=\\frac{1}{2^3}=\\frac{1}{8}$ ve $\\left(\\frac{2}{3}\\right)^{-2}=\\left(\\frac{3}{2}\\right)^2=\\frac{9}{4}$."
        },
        {
          "baslik": "Toplama ve çıkarma",
          "metin": "Üs kuralları yalnız çarpma ve bölme içindir. Toplamada ortak çarpan paranteze alınır.",
          "ornek": "$2^{10}-2^9=2^9\\cdot(2-1)=2^9$."
        }
      ],
      "calisilmisOrnekler": [
        {
          "soru": "$\\dfrac{5^7\\cdot5^{-2}}{5^3}$ işleminin sonucu kaçtır?",
          "adimlar": [
            "Pay: $5^{7-2}=5^5$.",
            "$5^{5-3}=5^2=25$."
          ],
          "cevap": "$25$"
        },
        {
          "soru": "$9^4\\cdot3^{-5}$ işlemini $3$'ün kuvveti olarak yazalım.",
          "adimlar": [
            "$9^4=(3^2)^4=3^8$.",
            "$3^{8-5}=3^3$."
          ],
          "cevap": "$3^3$"
        },
        {
          "soru": "$2^6+2^6$ toplamını $2$'nin kuvveti olarak yazalım.",
          "adimlar": [
            "$2\\cdot2^6$.",
            "$2^{1+6}=2^7$."
          ],
          "cevap": "$2^7$"
        }
      ],
      "ipuclari": [
        "Bütün sayıları aynı tabanda yaz; sonra çarpma mı, bölme mi, üssün üssü mü olduğuna bak.",
        "Çarpmada üsler toplanır, bölmede çıkarılır, üssün üssünde çarpılır. Toplamada ise ortak paranteze al."
      ],
      "yanilgilar": [
        {
          "id": "usler-carpildi",
          "ad": "Çarpmada üsleri çarpmak",
          "neden": "$a^m\\cdot a^n$ ile $(a^m)^n$ karıştırılmış.",
          "hatirlatma": "Aynı tabanlı çarpmada üsler toplanır."
        },
        {
          "id": "us-ussu-toplandi",
          "ad": "Üssün üssünde üsleri toplamak",
          "neden": "$(a^m)^n$ ile $a^m\\cdot a^n$ karıştırılmış.",
          "hatirlatma": "$(a^m)^n=a^{m\\cdot n}$."
        },
        {
          "id": "bolmede-toplandi",
          "ad": "Bölmede üsleri toplamak",
          "neden": "Paydadaki üs çıkarılacağına eklenmiş.",
          "hatirlatma": "$a^m:a^n=a^{m-n}$."
        },
        {
          "id": "taban-carpildi",
          "ad": "Çarpmada tabanları da çarpmak",
          "neden": "Aynı tabanlı sayılarda taban değiştirilmiş.",
          "hatirlatma": "Taban aynı kalır, yalnız üsler toplanır."
        },
        {
          "id": "taban-esitlenmedi",
          "ad": "Tabanları eşitlemeden üslerle işlem yapmak",
          "neden": "Farklı tabanlı sayıların üsleri doğrudan toplanmış.",
          "hatirlatma": "Önce hepsini aynı tabanda yaz: $4=2^2$, $8=2^3$."
        },
        {
          "id": "negatif-us",
          "ad": "Negatif üssü eksi işareti sanmak",
          "neden": "Sayı ters çevrilecek yerde işareti değiştirilmiş ya da hiç çevrilmemiş.",
          "hatirlatma": "$a^{-n}=\\frac{1}{a^n}$: negatif üs ters çevirir, işareti değiştirmez."
        },
        {
          "id": "sifir-us",
          "ad": "Sıfırıncı kuvveti $0$ almak",
          "neden": "$a^0=1$ kuralı unutulmuş.",
          "hatirlatma": "Sıfırdan farklı her sayının sıfırıncı kuvveti $1$'dir."
        },
        {
          "id": "toplamda-us",
          "ad": "Toplamada ya da çıkarmada üs kuralı kullanmak",
          "neden": "Terimler çarpılıyormuş gibi üsler işleme sokulmuş.",
          "hatirlatma": "Toplamada ortak çarpanı paranteze al: $3^5+3^5+3^5=3\\cdot3^5$."
        }
      ],
      "sorular": [
        {
          "soru": "$2^3\\cdot2^4$ işleminin sonucu hangisidir?",
          "secenekler": [
            {
              "metin": "$2^{12}$",
              "yanilgi": "usler-carpildi"
            },
            {
              "metin": "$2^{7}$"
            },
            {
              "metin": "$4^{7}$",
              "yanilgi": "taban-carpildi"
            },
            {
              "metin": "$4^{12}$",
              "yanilgi": "taban-carpildi"
            }
          ],
          "dogru": 1,
          "cozum": [
            "Tabanlar aynı: üsler toplanır.",
            "$2^{3+4}=2^7$."
          ]
        },
        {
          "soru": "$2^{-3}$ sayısının değeri kaçtır?",
          "secenekler": [
            {
              "metin": "$\\dfrac{1}{8}$"
            },
            {
              "metin": "$-8$",
              "yanilgi": "negatif-us"
            },
            {
              "metin": "$-6$",
              "yanilgi": "negatif-us"
            },
            {
              "metin": "$-\\dfrac{1}{8}$",
              "yanilgi": "negatif-us"
            }
          ],
          "dogru": 0,
          "cozum": [
            "Negatif üs ters çevirir: $2^{-3}=\\frac{1}{2^3}$.",
            "$\\frac{1}{8}$."
          ]
        },
        {
          "soru": "$5^0+(-5)^0-5^1$ işleminin sonucu kaçtır?",
          "secenekler": [
            {
              "metin": "$-5$",
              "yanilgi": "sifir-us"
            },
            {
              "metin": "$-4$",
              "yanilgi": "sifir-us"
            },
            {
              "metin": "$-6$",
              "yanilgi": "sifir-us"
            },
            {
              "metin": "$-3$"
            }
          ],
          "dogru": 3,
          "cozum": [
            "$5^0=1$ ve $(-5)^0=1$.",
            "$1+1-5=-3$."
          ]
        },
        {
          "soru": "$\\left(3^2\\right)^3:3^4$ işleminin sonucu hangisidir?",
          "secenekler": [
            {
              "metin": "$3$",
              "yanilgi": "us-ussu-toplandi"
            },
            {
              "metin": "$3^{10}$",
              "yanilgi": "bolmede-toplandi"
            },
            {
              "metin": "$3^{2}$"
            },
            {
              "metin": "$3^{9}$",
              "yanilgi": "us-ussu-toplandi"
            }
          ],
          "dogru": 2,
          "cozum": [
            "$(3^2)^3=3^6$.",
            "$3^6:3^4=3^2$."
          ]
        },
        {
          "soru": "$\\left(\\dfrac{2}{3}\\right)^{-2}$ sayısının değeri kaçtır?",
          "secenekler": [
            {
              "metin": "$\\dfrac{4}{9}$",
              "yanilgi": "negatif-us"
            },
            {
              "metin": "$\\dfrac{9}{4}$"
            },
            {
              "metin": "$-\\dfrac{4}{9}$",
              "yanilgi": "negatif-us"
            },
            {
              "metin": "$-\\dfrac{9}{4}$",
              "yanilgi": "negatif-us"
            }
          ],
          "dogru": 1,
          "cozum": [
            "Kesri ters çeviririz: $\\left(\\frac{3}{2}\\right)^2$.",
            "$\\frac{9}{4}$."
          ]
        },
        {
          "soru": "$\\dfrac{4^3\\cdot8^2}{2^5}$ işleminin sonucu hangisidir?",
          "secenekler": [
            {
              "metin": "$2^{7}$"
            },
            {
              "metin": "$1$",
              "yanilgi": "taban-esitlenmedi"
            },
            {
              "metin": "$2^{17}$",
              "yanilgi": "bolmede-toplandi"
            },
            {
              "metin": "$2^{31}$",
              "yanilgi": "usler-carpildi"
            }
          ],
          "dogru": 0,
          "cozum": [
            "$4^3=2^6$ ve $8^2=2^6$; pay $2^{12}$ olur.",
            "$2^{12-5}=2^7$."
          ]
        },
        {
          "soru": "$3^5+3^5+3^5$ toplamı hangisine eşittir?",
          "secenekler": [
            {
              "metin": "$3^{15}$",
              "yanilgi": "toplamda-us"
            },
            {
              "metin": "$9^{5}$",
              "yanilgi": "toplamda-us"
            },
            {
              "metin": "$9^{15}$",
              "yanilgi": "toplamda-us"
            },
            {
              "metin": "$3^{6}$"
            }
          ],
          "dogru": 3,
          "cozum": [
            "Aynı terimden üç tane var: $3\\cdot3^5$.",
            "$3^{1+5}=3^6$."
          ]
        },
        {
          "soru": "$2^{10}-2^9$ işleminin sonucu hangisidir?",
          "secenekler": [
            {
              "metin": "$2$",
              "yanilgi": "toplamda-us"
            },
            {
              "metin": "$2^{19}$",
              "yanilgi": "toplamda-us"
            },
            {
              "metin": "$2^{9}$"
            },
            {
              "metin": "$1$",
              "yanilgi": "toplamda-us"
            }
          ],
          "dogru": 2,
          "cozum": [
            "Ortak paranteze alırız: $2^9\\cdot(2-1)$.",
            "$2^9$."
          ]
        }
      ],
      "soruTipleri": [
        {
          "sablon": "uslu-islem",
          "zorluk": [
            1,
            2
          ]
        }
      ]
    },
    {
      "id": "uslu-denklemler",
      "ad": "Üslü denklemler ve basamak sayısı",
      "onkosullar": [
        "uslu-sayilarda-islemler",
        "birinci-dereceden-denklemler"
      ],
      "ozet": "$a\\neq-1,0,1$ iken $a^x=a^y$ ise $x=y$ olur; bu yüzden önce tabanlar eşitlenir.\nÜsler aynı ve çiftse taban hem pozitif hem negatif olabilir: $x^4=16$ ise $x=2$ veya $x=-2$.\n$a^{x+2}=a^x\\cdot a^2$ ve $a^{2x}=(a^x)^2$ yazımı, bilinen $a^x$ değerini kullanmayı sağlar.",
      "anlatim": [
        {
          "baslik": "Tabanları eşitleme",
          "metin": "İki tarafı aynı tabanda yazar, sonra üsleri eşitleriz. Üs bir ifadeyse parantezle çarparız.",
          "ornek": "$4^{x-1}=8$ ise $2^{2(x-1)}=2^3$, $2x-2=3$, $x=\\frac{5}{2}$."
        },
        {
          "baslik": "Bilinen kuvveti kullanma",
          "metin": "$2^x$ biliniyorsa $2^{x+2}$ için üsteki toplamı çarpmaya çeviririz; üsteki çarpımı ise kuvvete.",
          "ornek": "$2^x=3$ ise $2^{x+2}=3\\cdot4=12$ ve $4^x=(2^x)^2=9$."
        },
        {
          "baslik": "Çift kuvvet ve iki kök",
          "metin": "Çift kuvveti aynı olan iki sayı vardır: biri diğerinin ters işaretlisi. Tek kuvvette ise tek kök vardır.",
          "ornek": "$(x-1)^4=16$ ise $x-1=2$ veya $x-1=-2$; $x=3$ veya $x=-1$."
        },
        {
          "baslik": "Basamak sayısı",
          "metin": "$2$ ve $5$'leri eşleştirip $10$'un kuvvetini ayırırız. Basamak sayısı, kalan sayının basamak sayısı ile sıfır sayısının toplamıdır.",
          "ornek": "$2^8\\cdot5^6=2^2\\cdot10^6=4\\cdot10^6$: $7$ basamaklı."
        }
      ],
      "calisilmisOrnekler": [
        {
          "soru": "$3^{2x-1}=27$ ise $x$ kaçtır?",
          "adimlar": [
            "$27=3^3$, $2x-1=3$.",
            "$x=2$."
          ],
          "cevap": "$2$"
        },
        {
          "soru": "$5^x=2$ ise $25^x$ kaçtır?",
          "adimlar": [
            "$25^x=(5^2)^x=(5^x)^2$.",
            "$2^2=4$."
          ],
          "cevap": "$4$"
        },
        {
          "soru": "$2^x+2^{x+3}=72$ ise $x$ kaçtır?",
          "adimlar": [
            "$2^x\\cdot(1+8)=72$.",
            "$2^x=8$, $x=3$."
          ],
          "cevap": "$3$"
        }
      ],
      "ipuclari": [
        "İki tarafı aynı tabanda yazabiliyor musun? Üssü parantezle çarpmayı unutma.",
        "$a^{x+n}=a^x\\cdot a^n$ ve $(a^x)^2=a^{2x}$ yazımlarını kullan; çift kuvvette negatif kökü de ara."
      ],
      "yanilgilar": [
        {
          "id": "taban-esitlenmedi",
          "ad": "Tabanları eşitlemeden üsleri eşitlemek",
          "neden": "Farklı tabanlı sayıların üsleri doğrudan karşılaştırılmış.",
          "hatirlatma": "Üsler ancak tabanlar aynıyken eşitlenir."
        },
        {
          "id": "us-dagitma",
          "ad": "Üssü yanlış genişletmek",
          "neden": "Taban değiştirilirken üs parantezle çarpılmamış ya da üsler toplanmış.",
          "hatirlatma": "$4^{x-1}=2^{2(x-1)}=2^{2x-2}$: üssün tamamı çarpılır."
        },
        {
          "id": "us-esitleme",
          "ad": "Üsteki sabiti yanlış geçirmek",
          "neden": "$x+1=5$ eşitliği yanlış çözülmüş.",
          "hatirlatma": "Üsler eşitlendikten sonra kalan, sıradan bir denklemdir."
        },
        {
          "id": "us-toplam",
          "ad": "$a^{x+n}$ ifadesini toplam sanmak",
          "neden": "Üsteki toplama, sonuçta da toplama yapılmış ya da kuvvet yanlış alınmış.",
          "hatirlatma": "Üsteki toplama, çarpma demektir: $a^{x+n}=a^x\\cdot a^n$. $a^{2x}$ ise $(a^x)^2$'dir."
        },
        {
          "id": "tum-kokler",
          "ad": "Çift kuvvette negatif kökü unutmak",
          "neden": "Yalnız pozitif taban düşünülmüş.",
          "hatirlatma": "$A^4=16$ ise $A=2$ ya da $A=-2$'dir."
        },
        {
          "id": "basamak-sayisi",
          "ad": "Basamak sayısını yanlış saymak",
          "neden": "Yalnız sıfırlar sayılmış ya da üsler toplanmış.",
          "hatirlatma": "Basamak sayısı $=$ sıfır sayısı $+$ baştaki sayının basamak sayısı."
        },
        {
          "id": "istenen-karisti",
          "ad": "Ara sonucu cevap vermek",
          "neden": "$2^x$ bulunup $x$ sanılmış ya da çarpan yanlış toplanmış.",
          "hatirlatma": "$2^x=8$ bulduysan bir adım daha var: $x=3$."
        }
      ],
      "sorular": [
        {
          "soru": "$2^{x+1}=32$ ise $x$ kaçtır?",
          "secenekler": [
            {
              "metin": "$5$",
              "yanilgi": "us-esitleme"
            },
            {
              "metin": "$4$"
            },
            {
              "metin": "$6$",
              "yanilgi": "us-esitleme"
            },
            {
              "metin": "$15$",
              "yanilgi": "taban-esitlenmedi"
            }
          ],
          "dogru": 1,
          "cozum": [
            "$32=2^5$ olduğundan $x+1=5$.",
            "$x=4$."
          ]
        },
        {
          "soru": "$9^x=27^2$ ise $x$ kaçtır?",
          "secenekler": [
            {
              "metin": "$3$"
            },
            {
              "metin": "$6$",
              "yanilgi": "taban-esitlenmedi"
            },
            {
              "metin": "$2$",
              "yanilgi": "taban-esitlenmedi"
            },
            {
              "metin": "$\\dfrac{5}{2}$",
              "yanilgi": "us-dagitma"
            }
          ],
          "dogru": 0,
          "cozum": [
            "$9^x=3^{2x}$ ve $27^2=3^6$.",
            "$2x=6$, $x=3$."
          ]
        },
        {
          "soru": "$4^{x-1}=8$ ise $x$ kaçtır?",
          "secenekler": [
            {
              "metin": "$2$",
              "yanilgi": "us-dagitma"
            },
            {
              "metin": "$3$",
              "yanilgi": "taban-esitlenmedi"
            },
            {
              "metin": "$4$",
              "yanilgi": "taban-esitlenmedi"
            },
            {
              "metin": "$\\dfrac{5}{2}$"
            }
          ],
          "dogru": 3,
          "cozum": [
            "$2^{2(x-1)}=2^3$.",
            "$2x-2=3$, $x=\\frac{5}{2}$."
          ]
        },
        {
          "soru": "$2^x=3$ ise $2^{x+2}$ kaçtır?",
          "secenekler": [
            {
              "metin": "$5$",
              "yanilgi": "us-toplam"
            },
            {
              "metin": "$7$",
              "yanilgi": "us-toplam"
            },
            {
              "metin": "$12$"
            },
            {
              "metin": "$9$",
              "yanilgi": "us-toplam"
            }
          ],
          "dogru": 2,
          "cozum": [
            "$2^{x+2}=2^x\\cdot2^2$.",
            "$3\\cdot4=12$."
          ]
        },
        {
          "soru": "$3^x=5$ ise $9^x$ kaçtır?",
          "secenekler": [
            {
              "metin": "$15$",
              "yanilgi": "us-toplam"
            },
            {
              "metin": "$25$"
            },
            {
              "metin": "$10$",
              "yanilgi": "us-toplam"
            },
            {
              "metin": "$45$",
              "yanilgi": "us-toplam"
            }
          ],
          "dogru": 1,
          "cozum": [
            "$9^x=(3^2)^x=(3^x)^2$.",
            "$5^2=25$."
          ]
        },
        {
          "soru": "$(x-1)^4=16$ denklemini sağlayan $x$ gerçek sayılarının toplamı kaçtır?",
          "secenekler": [
            {
              "metin": "$2$"
            },
            {
              "metin": "$3$",
              "yanilgi": "tum-kokler"
            },
            {
              "metin": "$-1$",
              "yanilgi": "tum-kokler"
            },
            {
              "metin": "$5$",
              "yanilgi": "taban-esitlenmedi"
            }
          ],
          "dogru": 0,
          "cozum": [
            "$x-1=2$ ise $x=3$; $x-1=-2$ ise $x=-1$.",
            "$3+(-1)=2$."
          ]
        },
        {
          "soru": "$2^8\\cdot5^6$ sayısı kaç basamaklıdır?",
          "secenekler": [
            {
              "metin": "$6$",
              "yanilgi": "basamak-sayisi"
            },
            {
              "metin": "$8$",
              "yanilgi": "basamak-sayisi"
            },
            {
              "metin": "$14$",
              "yanilgi": "basamak-sayisi"
            },
            {
              "metin": "$7$"
            }
          ],
          "dogru": 3,
          "cozum": [
            "$2^8\\cdot5^6=2^2\\cdot(2\\cdot5)^6=4\\cdot10^6$.",
            "$4$ ve arkasında $6$ sıfır: $7$ basamak."
          ]
        },
        {
          "soru": "$2^x+2^{x+1}+2^{x+2}=56$ ise $x$ kaçtır?",
          "secenekler": [
            {
              "metin": "$8$",
              "yanilgi": "istenen-karisti"
            },
            {
              "metin": "$7$",
              "yanilgi": "istenen-karisti"
            },
            {
              "metin": "$3$"
            },
            {
              "metin": "$5$",
              "yanilgi": "us-toplam"
            }
          ],
          "dogru": 2,
          "cozum": [
            "$2^x\\cdot(1+2+4)=7\\cdot2^x=56$.",
            "$2^x=8$, $x=3$."
          ]
        }
      ],
      "soruTipleri": [
        {
          "sablon": "uslu-islem",
          "zorluk": [
            3,
            3
          ]
        }
      ]
    },
    {
      "id": "koklu-sayilar",
      "ad": "Köklü sayılar: sadeleştirme ve toplama",
      "onkosullar": [
        "uslu-sayilarda-islemler"
      ],
      "ozet": "$a\\ge0$ için $\\sqrt{a}$, karesi $a$ olan negatif olmayan sayıdır. $\\sqrt{a^2}=|a|$ olur.\nTam kare çarpan kökten karekökü alınarak çıkar: $\\sqrt{72}=\\sqrt{36\\cdot2}=6\\sqrt{2}$.\nYalnızca kök içleri aynı olan sayılar toplanır; $\\sqrt{a}+\\sqrt{b}$, $\\sqrt{a+b}$ değildir.",
      "anlatim": [
        {
          "baslik": "Karekök nedir?",
          "metin": "$\\sqrt{a}$, karesi $a$ olan ve negatif olmayan sayıdır. Kök içi negatif olamaz. $\\sqrt{(-5)^2}$ de pozitiftir, çünkü önce kare alınır.",
          "ornek": "$\\sqrt{(-5)^2}=\\sqrt{25}=5$."
        },
        {
          "baslik": "Kök dışına çıkarma",
          "metin": "Kök içini, biri en büyük tam kare olan iki çarpana ayırırız. Tam karenin karekökü dışarı çıkar.",
          "ornek": "$\\sqrt{50}=\\sqrt{25\\cdot2}=5\\sqrt{2}$."
        },
        {
          "baslik": "Toplama ve çıkarma",
          "metin": "Kök içleri aynı olunca katsayılar toplanır, tıpkı $5x+3x$ gibi. Kök içleri farklıysa önce sadeleştirmeyi deneriz.",
          "ornek": "$\\sqrt{50}+\\sqrt{18}=5\\sqrt{2}+3\\sqrt{2}=8\\sqrt{2}$."
        },
        {
          "baslik": "Sıralama",
          "metin": "Kök dışındaki sayının karesi alınarak kök içine sokulur; sonra kök içleri karşılaştırılır.",
          "ornek": "$2\\sqrt{3}=\\sqrt{12}$ ve $3\\sqrt{2}=\\sqrt{18}$ olduğundan $3\\sqrt{2}$ büyüktür."
        }
      ],
      "calisilmisOrnekler": [
        {
          "soru": "$\\sqrt{48}$ sayısını sadeleştirelim.",
          "adimlar": [
            "$48=16\\cdot3$.",
            "$\\sqrt{48}=4\\sqrt{3}$."
          ],
          "cevap": "$4\\sqrt{3}$"
        },
        {
          "soru": "$\\sqrt{27}-\\sqrt{12}$ işleminin sonucu kaçtır?",
          "adimlar": [
            "$3\\sqrt{3}-2\\sqrt{3}$.",
            "$\\sqrt{3}$."
          ],
          "cevap": "$\\sqrt{3}$"
        },
        {
          "soru": "$\\sqrt{0{,}25}$ kaçtır?",
          "adimlar": [
            "$0{,}25=\\frac{25}{100}$.",
            "$\\frac{5}{10}=0{,}5$."
          ],
          "cevap": "$0{,}5$"
        }
      ],
      "ipuclari": [
        "Kök içinde en büyük tam kare çarpanı ara ($4,9,16,25,36,\\dots$).",
        "Kök dışına çarpanın karekökü çıkar. Toplama için kök içleri aynı olmalı."
      ],
      "yanilgilar": [
        {
          "id": "kare-cikti",
          "ad": "Tam karenin kendisini dışarı çıkarmak",
          "neden": "Çarpanın karekökü alınmamış.",
          "hatirlatma": "$\\sqrt{36\\cdot2}=6\\sqrt{2}$: dışarı $36$ değil $6$ çıkar."
        },
        {
          "id": "kok-toplama",
          "ad": "Kökleri kök içinde toplamak",
          "neden": "$\\sqrt{a}+\\sqrt{b}=\\sqrt{a+b}$ sanılmış ya da toplamın kökü parçalanmış.",
          "hatirlatma": "$\\sqrt{9}+\\sqrt{16}=7$ ama $\\sqrt{9+16}=5$."
        },
        {
          "id": "katsayi-unutuldu",
          "ad": "Kök dışındaki katsayıyı işleme katmamak",
          "neden": "Çıkan sayı katsayıyla çarpılmamış ya da toplanmış.",
          "hatirlatma": "Kökten çıkan sayı, öndeki katsayıyla çarpılır."
        },
        {
          "id": "isaret-hatasi",
          "ad": "Çıkarma işaretini atlamak",
          "neden": "Çıkarılması gereken terim toplanmış.",
          "hatirlatma": "Her terimi önündeki işaretle birlikte al."
        },
        {
          "id": "mutlak-deger",
          "ad": "$\\sqrt{a^2}$ ifadesini negatif bırakmak",
          "neden": "Karekökün negatif olamayacağı unutulmuş.",
          "hatirlatma": "$\\sqrt{a^2}=|a|$: sonuç hiçbir zaman negatif değildir."
        },
        {
          "id": "tanim",
          "ad": "Kök içi koşulunu yanlış kurmak",
          "neden": "Kök içinin en az $0$ olması gerektiği kullanılmamış.",
          "hatirlatma": "Karekökün tanımlı olması için kök içi $\\ge0$ olmalıdır."
        },
        {
          "id": "kok-alinmadi",
          "ad": "Ondalık sayının karekökünü yanlış almak",
          "neden": "Kök yarım bırakılmış ya da virgül kaydırılmış.",
          "hatirlatma": "Ondalığı kesre çevir: $\\sqrt{0{,}09}=\\frac{3}{10}$."
        },
        {
          "id": "icine-alma",
          "ad": "Katsayıyı kök içine karesiyle almamak",
          "neden": "Yalnız kök içleri karşılaştırılmış.",
          "hatirlatma": "$a\\sqrt{b}=\\sqrt{a^2\\cdot b}$: katsayı içeri karesiyle girer."
        }
      ],
      "sorular": [
        {
          "soru": "$\\sqrt{72}$ sayısının sadeleşmiş biçimi hangisidir?",
          "secenekler": [
            {
              "metin": "$36\\sqrt{2}$",
              "yanilgi": "kare-cikti"
            },
            {
              "metin": "$6\\sqrt{2}$"
            },
            {
              "metin": "$2\\sqrt{6}$",
              "yanilgi": "kare-cikti"
            },
            {
              "metin": "$9\\sqrt{8}$",
              "yanilgi": "kare-cikti"
            }
          ],
          "dogru": 1,
          "cozum": [
            "$72=36\\cdot2$.",
            "$\\sqrt{36}\\cdot\\sqrt{2}=6\\sqrt{2}$."
          ]
        },
        {
          "soru": "$\\sqrt{50}+\\sqrt{18}-\\sqrt{8}$ işleminin sonucu hangisidir?",
          "secenekler": [
            {
              "metin": "$6\\sqrt{2}$"
            },
            {
              "metin": "$\\sqrt{60}$",
              "yanilgi": "kok-toplama"
            },
            {
              "metin": "$10\\sqrt{2}$",
              "yanilgi": "isaret-hatasi"
            },
            {
              "metin": "$30\\sqrt{2}$",
              "yanilgi": "kare-cikti"
            }
          ],
          "dogru": 0,
          "cozum": [
            "$5\\sqrt{2}+3\\sqrt{2}-2\\sqrt{2}$.",
            "$(5+3-2)\\sqrt{2}=6\\sqrt{2}$."
          ]
        },
        {
          "soru": "$\\sqrt{(-5)^2}$ ifadesinin değeri kaçtır?",
          "secenekler": [
            {
              "metin": "$-5$",
              "yanilgi": "mutlak-deger"
            },
            {
              "metin": "$25$",
              "yanilgi": "kok-alinmadi"
            },
            {
              "metin": "$-25$",
              "yanilgi": "mutlak-deger"
            },
            {
              "metin": "$5$"
            }
          ],
          "dogru": 3,
          "cozum": [
            "$(-5)^2=25$.",
            "$\\sqrt{25}=5$."
          ]
        },
        {
          "soru": "$\\sqrt{2x-6}$ ifadesinin bir gerçek sayı olması için $x$ en az kaç olmalıdır?",
          "secenekler": [
            {
              "metin": "$0$",
              "yanilgi": "tanim"
            },
            {
              "metin": "$6$",
              "yanilgi": "tanim"
            },
            {
              "metin": "$3$"
            },
            {
              "metin": "$-3$",
              "yanilgi": "tanim"
            }
          ],
          "dogru": 2,
          "cozum": [
            "Kök içi negatif olamaz: $2x-6\\ge0$.",
            "$x\\ge3$; en küçük değer $3$'tür."
          ]
        },
        {
          "soru": "$3\\sqrt{12}=a\\sqrt{3}$ ise $a$ kaçtır?",
          "secenekler": [
            {
              "metin": "$2$",
              "yanilgi": "katsayi-unutuldu"
            },
            {
              "metin": "$6$"
            },
            {
              "metin": "$5$",
              "yanilgi": "katsayi-unutuldu"
            },
            {
              "metin": "$12$",
              "yanilgi": "kare-cikti"
            }
          ],
          "dogru": 1,
          "cozum": [
            "$\\sqrt{12}=2\\sqrt{3}$.",
            "$3\\cdot2\\sqrt{3}=6\\sqrt{3}$, $a=6$."
          ]
        },
        {
          "soru": "$\\sqrt{0{,}09}+\\sqrt{0{,}16}$ işleminin sonucu kaçtır?",
          "secenekler": [
            {
              "metin": "$0{,}7$"
            },
            {
              "metin": "$0{,}5$",
              "yanilgi": "kok-toplama"
            },
            {
              "metin": "$0{,}25$",
              "yanilgi": "kok-alinmadi"
            },
            {
              "metin": "$0{,}07$",
              "yanilgi": "kok-alinmadi"
            }
          ],
          "dogru": 0,
          "cozum": [
            "$\\sqrt{\\frac{9}{100}}=0{,}3$ ve $\\sqrt{\\frac{16}{100}}=0{,}4$.",
            "$0{,}3+0{,}4=0{,}7$."
          ]
        },
        {
          "soru": "$\\sqrt{9+16}$ ifadesinin değeri kaçtır?",
          "secenekler": [
            {
              "metin": "$7$",
              "yanilgi": "kok-toplama"
            },
            {
              "metin": "$25$",
              "yanilgi": "kok-alinmadi"
            },
            {
              "metin": "$12$",
              "yanilgi": "kok-toplama"
            },
            {
              "metin": "$5$"
            }
          ],
          "dogru": 3,
          "cozum": [
            "Önce kök içi: $9+16=25$.",
            "$\\sqrt{25}=5$; $3+4$ yazmak yanlıştır."
          ]
        },
        {
          "soru": "Aşağıdaki sayılardan hangisi en büyüktür?",
          "secenekler": [
            {
              "metin": "$2\\sqrt{3}$",
              "yanilgi": "icine-alma"
            },
            {
              "metin": "$\\sqrt{15}$",
              "yanilgi": "icine-alma"
            },
            {
              "metin": "$3\\sqrt{2}$"
            },
            {
              "metin": "$4$",
              "yanilgi": "icine-alma"
            }
          ],
          "dogru": 2,
          "cozum": [
            "Hepsini kök içine alırız: $\\sqrt{18}$, $\\sqrt{12}$, $\\sqrt{15}$, $\\sqrt{16}$.",
            "En büyüğü $\\sqrt{18}=3\\sqrt{2}$'dir."
          ]
        }
      ],
      "soruTipleri": [
        {
          "sablon": "koklu-islem",
          "zorluk": [
            1,
            2
          ]
        }
      ]
    },
    {
      "id": "koklu-sayilarda-carpma-eslenik",
      "ad": "Köklü sayılarda çarpma, bölme ve eşlenik",
      "onkosullar": [
        "koklu-sayilar",
        "paranteze-dagilim"
      ],
      "ozet": "$\\sqrt{a}\\cdot\\sqrt{b}=\\sqrt{a\\cdot b}$ ve $\\sqrt{a}:\\sqrt{b}=\\sqrt{a:b}$ ($a\\ge0$, $b>0$).\nPaydada tek kök varsa pay ve payda o kökle genişletilir; $\\sqrt{a}-\\sqrt{b}$ varsa eşleniği $\\sqrt{a}+\\sqrt{b}$ ile genişletilir.\n$(\\sqrt{a}-\\sqrt{b})(\\sqrt{a}+\\sqrt{b})=a-b$; $(\\sqrt{a}+\\sqrt{b})^2=a+b+2\\sqrt{ab}$.",
      "anlatim": [
        {
          "baslik": "Çarpma ve bölme",
          "metin": "Kök dereceleri aynıysa kök içleri çarpılır ya da bölünür. Katsayılar kendi arasında çarpılır.",
          "ornek": "$\\sqrt{6}\\cdot\\sqrt{24}=\\sqrt{144}=12$."
        },
        {
          "baslik": "Paydayı kökten kurtarma",
          "metin": "Paydadaki kökle pay ve paydayı çarparız; kesrin değeri değişmez.",
          "ornek": "$\\frac{6}{\\sqrt{3}}=\\frac{6\\sqrt{3}}{3}=2\\sqrt{3}$."
        },
        {
          "baslik": "Eşlenik",
          "metin": "Paydada iki terimli köklü ifade varsa ortadaki işareti değiştirip çarparız. Böylece payda iki kare farkı olur ve kök kalmaz.",
          "ornek": "$\\frac{4}{\\sqrt{5}-1}=\\frac{4(\\sqrt{5}+1)}{5-1}=\\sqrt{5}+1$."
        },
        {
          "baslik": "Kare açılımı ve iç içe kök",
          "metin": "$(\\sqrt{a}+\\sqrt{b})^2$ açılırken ortadaki $2\\sqrt{ab}$ terimi unutulmaz. Tersinden, $\\sqrt{(a+b)+2\\sqrt{ab}}=\\sqrt{a}+\\sqrt{b}$ olur.",
          "ornek": "$\\sqrt{7+4\\sqrt{3}}=\\sqrt{7+2\\sqrt{12}}=\\sqrt{4}+\\sqrt{3}=2+\\sqrt{3}$."
        }
      ],
      "calisilmisOrnekler": [
        {
          "soru": "$\\dfrac{10}{\\sqrt{5}}$ ifadesini sadeleştirelim.",
          "adimlar": [
            "$\\frac{10\\sqrt{5}}{5}$.",
            "$2\\sqrt{5}$."
          ],
          "cevap": "$2\\sqrt{5}$"
        },
        {
          "soru": "$\\dfrac{1}{\\sqrt{2}-1}$ ifadesini sadeleştirelim.",
          "adimlar": [
            "Eşlenik $\\sqrt{2}+1$ ile genişletiriz.",
            "$\\frac{\\sqrt{2}+1}{2-1}=\\sqrt{2}+1$."
          ],
          "cevap": "$\\sqrt{2}+1$"
        },
        {
          "soru": "$(\\sqrt{7}-2)(\\sqrt{7}+2)$ çarpımı kaçtır?",
          "adimlar": [
            "İki kare farkı: $7-4$.",
            "$3$."
          ],
          "cevap": "$3$"
        }
      ],
      "ipuclari": [
        "Çarpma ve bölmede kök içlerini tek kök altında birleştir, sonra tam kare ara.",
        "Paydadaki iki terimli ifadeyi, ortasındaki işareti değiştirilmiş hâliyle (eşleniğiyle) çarp."
      ],
      "yanilgilar": [
        {
          "id": "kok-alinmadi",
          "ad": "Çarpımın karekökünü almamak",
          "neden": "Kök içleri çarpılmış ama sonuç kökten çıkarılmamış.",
          "hatirlatma": "$\\sqrt{a}\\cdot\\sqrt{b}=\\sqrt{ab}$: sonucun karekökü alınır."
        },
        {
          "id": "kok-toplama",
          "ad": "Çarpma yerine toplama ya da çıkarma yapmak",
          "neden": "Kök içleri toplanmış ya da çıkarılmış.",
          "hatirlatma": "Çarpmada kök içleri çarpılır, bölmede bölünür."
        },
        {
          "id": "payda-koklu",
          "ad": "Paydayı kökten kurtarırken sadeleştirmeyi yanlış yapmak",
          "neden": "Yalnız pay ya da yalnız payda çarpılmış, ya da son bölme atlanmış.",
          "hatirlatma": "Pay ve paydayı aynı sayıyla çarp, sonra kalan paydaya böl."
        },
        {
          "id": "eslenik-isareti",
          "ad": "Eşlenikte işareti yanlış almak",
          "neden": "Eşlenikle çarpınca payda ya da pay yanlış hesaplanmış.",
          "hatirlatma": "$(a-b)(a+b)=a^2-b^2$: sonuç kareler farkıdır; paya eşleniğin kendisi yazılır."
        },
        {
          "id": "kare-acma",
          "ad": "Karede ortadaki terimi unutmak",
          "neden": "$(a+b)^2=a^2+b^2$ sanılmış.",
          "hatirlatma": "$(\\sqrt{a}+\\sqrt{b})^2=a+b+2\\sqrt{ab}$."
        },
        {
          "id": "ic-ice-kok",
          "ad": "İç içe kökte kökü terimlere dağıtmak",
          "neden": "Toplamın karekökü terim terim alınmış ya da işaret yanlış seçilmiş.",
          "hatirlatma": "Kök içini tam kare yap: çarpımı ve toplamı uyan iki sayı ara."
        }
      ],
      "sorular": [
        {
          "soru": "$\\sqrt{6}\\cdot\\sqrt{24}$ işleminin sonucu kaçtır?",
          "secenekler": [
            {
              "metin": "$144$",
              "yanilgi": "kok-alinmadi"
            },
            {
              "metin": "$12$"
            },
            {
              "metin": "$\\sqrt{30}$",
              "yanilgi": "kok-toplama"
            },
            {
              "metin": "$72$",
              "yanilgi": "kok-alinmadi"
            }
          ],
          "dogru": 1,
          "cozum": [
            "$\\sqrt{6\\cdot24}=\\sqrt{144}$.",
            "$12$."
          ]
        },
        {
          "soru": "$\\dfrac{6}{\\sqrt{3}}$ ifadesinin sadeleşmiş biçimi hangisidir?",
          "secenekler": [
            {
              "metin": "$2\\sqrt{3}$"
            },
            {
              "metin": "$2$",
              "yanilgi": "payda-koklu"
            },
            {
              "metin": "$6\\sqrt{3}$",
              "yanilgi": "payda-koklu"
            },
            {
              "metin": "$3\\sqrt{2}$",
              "yanilgi": "payda-koklu"
            }
          ],
          "dogru": 0,
          "cozum": [
            "Pay ve paydayı $\\sqrt{3}$ ile çarparız: $\\frac{6\\sqrt{3}}{3}$.",
            "$2\\sqrt{3}$."
          ]
        },
        {
          "soru": "$\\left(\\sqrt{5}-\\sqrt{2}\\right)\\cdot\\left(\\sqrt{5}+\\sqrt{2}\\right)$ çarpımının sonucu kaçtır?",
          "secenekler": [
            {
              "metin": "$7$",
              "yanilgi": "eslenik-isareti"
            },
            {
              "metin": "$\\sqrt{3}$",
              "yanilgi": "kok-toplama"
            },
            {
              "metin": "$21$",
              "yanilgi": "kok-alinmadi"
            },
            {
              "metin": "$3$"
            }
          ],
          "dogru": 3,
          "cozum": [
            "İki kare farkı: $(\\sqrt{5})^2-(\\sqrt{2})^2$.",
            "$5-2=3$."
          ]
        },
        {
          "soru": "$\\dfrac{4}{\\sqrt{5}-1}$ ifadesinin eşiti hangisidir?",
          "secenekler": [
            {
              "metin": "$\\sqrt{5}-1$",
              "yanilgi": "eslenik-isareti"
            },
            {
              "metin": "$4\\sqrt{5}+4$",
              "yanilgi": "payda-koklu"
            },
            {
              "metin": "$\\sqrt{5}+1$"
            },
            {
              "metin": "$2\\sqrt{5}+2$",
              "yanilgi": "payda-koklu"
            }
          ],
          "dogru": 2,
          "cozum": [
            "Eşlenikle genişletiriz: $\\frac{4(\\sqrt{5}+1)}{(\\sqrt{5}-1)(\\sqrt{5}+1)}=\\frac{4(\\sqrt{5}+1)}{4}$.",
            "$\\sqrt{5}+1$."
          ]
        },
        {
          "soru": "$\\left(\\sqrt{3}+\\sqrt{2}\\right)^2$ ifadesinin eşiti hangisidir?",
          "secenekler": [
            {
              "metin": "$5$",
              "yanilgi": "kare-acma"
            },
            {
              "metin": "$5+2\\sqrt{6}$"
            },
            {
              "metin": "$5+\\sqrt{6}$",
              "yanilgi": "kare-acma"
            },
            {
              "metin": "$25$",
              "yanilgi": "kok-alinmadi"
            }
          ],
          "dogru": 1,
          "cozum": [
            "$(\\sqrt{3})^2+2\\cdot\\sqrt{3}\\cdot\\sqrt{2}+(\\sqrt{2})^2$.",
            "$3+2\\sqrt{6}+2=5+2\\sqrt{6}$."
          ]
        },
        {
          "soru": "$\\sqrt{12}:\\sqrt{3}$ işleminin sonucu kaçtır?",
          "secenekler": [
            {
              "metin": "$2$"
            },
            {
              "metin": "$4$",
              "yanilgi": "kok-alinmadi"
            },
            {
              "metin": "$3$",
              "yanilgi": "kok-toplama"
            },
            {
              "metin": "$6$",
              "yanilgi": "kok-toplama"
            }
          ],
          "dogru": 0,
          "cozum": [
            "$\\sqrt{12:3}=\\sqrt{4}$.",
            "$2$."
          ]
        },
        {
          "soru": "$\\sqrt{7+4\\sqrt{3}}$ ifadesinin eşiti hangisidir?",
          "secenekler": [
            {
              "metin": "$4+\\sqrt{3}$",
              "yanilgi": "ic-ice-kok"
            },
            {
              "metin": "$2-\\sqrt{3}$",
              "yanilgi": "ic-ice-kok"
            },
            {
              "metin": "$\\sqrt{7}+2\\sqrt{3}$",
              "yanilgi": "ic-ice-kok"
            },
            {
              "metin": "$2+\\sqrt{3}$"
            }
          ],
          "dogru": 3,
          "cozum": [
            "$4\\sqrt{3}=2\\sqrt{12}$; toplamı $7$, çarpımı $12$ olan sayılar $4$ ve $3$'tür.",
            "$\\sqrt{4}+\\sqrt{3}=2+\\sqrt{3}$."
          ]
        },
        {
          "soru": "$\\dfrac{1}{\\sqrt{3}+\\sqrt{2}}+\\dfrac{1}{\\sqrt{3}-\\sqrt{2}}$ işleminin sonucu kaçtır?",
          "secenekler": [
            {
              "metin": "$2\\sqrt{2}$",
              "yanilgi": "eslenik-isareti"
            },
            {
              "metin": "$0$",
              "yanilgi": "eslenik-isareti"
            },
            {
              "metin": "$2\\sqrt{3}$"
            },
            {
              "metin": "$\\dfrac{2\\sqrt{3}}{5}$",
              "yanilgi": "payda-koklu"
            }
          ],
          "dogru": 2,
          "cozum": [
            "Paydalar eşlenik; ortak payda $3-2=1$.",
            "Pay: $(\\sqrt{3}-\\sqrt{2})+(\\sqrt{3}+\\sqrt{2})=2\\sqrt{3}$."
          ]
        }
      ],
      "soruTipleri": [
        {
          "sablon": "koklu-islem",
          "zorluk": [
            3,
            3
          ]
        }
      ]
    },
    {
      "id": "ozdeslikler",
      "ad": "Özdeşlikler: tam kare ve iki kare farkı",
      "onkosullar": [
        "us-alma",
        "paranteze-dagilim",
        "uslu-sayilarda-islemler"
      ],
      "ozet": "Tam kare: $(a+b)^2=a^2+2ab+b^2$ ve $(a-b)^2=a^2-2ab+b^2$.\nİki kare farkı: $a^2-b^2=(a-b)(a+b)$.\nToplam ve çarpım biliniyorsa $a^2+b^2=(a+b)^2-2ab$; fark ve çarpım biliniyorsa $a^2+b^2=(a-b)^2+2ab$.",
      "anlatim": [
        {
          "baslik": "Tam kare özdeşliği",
          "metin": "$(a+b)^2$, $(a+b)(a+b)$ demektir. Dağıtınca $ab$ terimi iki kez gelir; bu yüzden ortada $2ab$ vardır.",
          "ornek": "$(x+3)^2=x^2+6x+9$."
        },
        {
          "baslik": "Farkın karesi",
          "metin": "Ortadaki terimin işareti eksi olur, son terim yine artıdır.",
          "ornek": "$(2x-5)^2=4x^2-20x+25$."
        },
        {
          "baslik": "İki kare farkı",
          "metin": "Toplam ile farkın çarpımında ortadaki terimler birbirini götürür. Büyük sayıların kareleri farkını kısa yoldan verir.",
          "ornek": "$101^2-99^2=(101-99)(101+99)=2\\cdot200=400$."
        },
        {
          "baslik": "Verilen değerlerle hesap",
          "metin": "$a$ ve $b$ tek tek bulunmadan $a^2+b^2$ hesaplanabilir: toplamın karesinden $2ab$ çıkarılır.",
          "ornek": "$x+\\frac{1}{x}=4$ ise $x^2+\\frac{1}{x^2}=4^2-2=14$."
        }
      ],
      "calisilmisOrnekler": [
        {
          "soru": "$(3x+2)^2$ ifadesini açalım.",
          "adimlar": [
            "$(3x)^2+2\\cdot3x\\cdot2+2^2$.",
            "$9x^2+12x+4$."
          ],
          "cevap": "$9x^2+12x+4$"
        },
        {
          "soru": "$a+b=7$ ve $a\\cdot b=10$ ise $a^2+b^2$ kaçtır?",
          "adimlar": [
            "$7^2-2\\cdot10$.",
            "$49-20=29$."
          ],
          "cevap": "$29$"
        },
        {
          "soru": "$98\\cdot102$ işlemini özdeşlikle yapalım.",
          "adimlar": [
            "$(100-2)(100+2)=100^2-2^2$.",
            "$10000-4=9996$."
          ],
          "cevap": "$9996$"
        }
      ],
      "ipuclari": [
        "İfade toplamın karesi mi, farkın karesi mi, yoksa iki kare farkı mı?",
        "Kareyi açınca ortadaki $2ab$ terimini unutma; $a^2+b^2$ isteniyorsa bu terimi çıkar ya da ekle."
      ],
      "yanilgilar": [
        {
          "id": "capraz-terim",
          "ad": "Ortadaki $2ab$ terimini unutmak ya da eksik yazmak",
          "neden": "Kare, terimlere ayrı ayrı uygulanmış ya da $2$ çarpanı atlanmış.",
          "hatirlatma": "$(a+b)^2=a^2+2ab+b^2$: ortada iki tane $ab$ vardır."
        },
        {
          "id": "isaret-hatasi",
          "ad": "Ortadaki ya da eklenen terimin işaretini ters almak",
          "neden": "Toplam yerine fark özdeşliği (ya da tersi) kullanılmış.",
          "hatirlatma": "$(a-b)^2$'de ortadaki terim eksidir; $a^2+b^2$ için $(a+b)^2$'den $2ab$ çıkarılır."
        },
        {
          "id": "fark-kare",
          "ad": "Kareler farkını farkın karesi sanmak",
          "neden": "$a^2-b^2$ yerine $(a-b)^2$ hesaplanmış ya da toplam çarpanı atlanmış.",
          "hatirlatma": "$a^2-b^2=(a-b)(a+b)$; iki çarpan da gerekir."
        },
        {
          "id": "istenen-karisti",
          "ad": "Ara sonucu cevap vermek",
          "neden": "Farkı ya da iki katı bulup durulmuş.",
          "hatirlatma": "Soruda istenen değere dönmeyi unutma."
        },
        {
          "id": "ortak-carpan",
          "ad": "Ortak çarpanı yanlış ayırmak",
          "neden": "Toplam ve çarpım yanlış biçimde birleştirilmiş.",
          "hatirlatma": "$a^2b+ab^2=ab(a+b)$."
        }
      ],
      "sorular": [
        {
          "soru": "$(x+3)^2$ ifadesinin açılımı hangisidir?",
          "secenekler": [
            {
              "metin": "$x^2+9$",
              "yanilgi": "capraz-terim"
            },
            {
              "metin": "$x^2+6x+9$"
            },
            {
              "metin": "$x^2+3x+9$",
              "yanilgi": "capraz-terim"
            },
            {
              "metin": "$x^2-6x+9$",
              "yanilgi": "isaret-hatasi"
            }
          ],
          "dogru": 1,
          "cozum": [
            "$x^2+2\\cdot x\\cdot3+3^2$.",
            "$x^2+6x+9$."
          ]
        },
        {
          "soru": "$(2x-5)^2$ ifadesinin açılımı hangisidir?",
          "secenekler": [
            {
              "metin": "$4x^2-20x+25$"
            },
            {
              "metin": "$4x^2-25$",
              "yanilgi": "fark-kare"
            },
            {
              "metin": "$4x^2-10x+25$",
              "yanilgi": "capraz-terim"
            },
            {
              "metin": "$4x^2+20x+25$",
              "yanilgi": "isaret-hatasi"
            }
          ],
          "dogru": 0,
          "cozum": [
            "$(2x)^2-2\\cdot2x\\cdot5+5^2$.",
            "$4x^2-20x+25$."
          ]
        },
        {
          "soru": "$101^2-99^2$ işleminin sonucu kaçtır?",
          "secenekler": [
            {
              "metin": "$4$",
              "yanilgi": "fark-kare"
            },
            {
              "metin": "$200$",
              "yanilgi": "fark-kare"
            },
            {
              "metin": "$2$",
              "yanilgi": "fark-kare"
            },
            {
              "metin": "$400$"
            }
          ],
          "dogru": 3,
          "cozum": [
            "$(101-99)(101+99)$.",
            "$2\\cdot200=400$."
          ]
        },
        {
          "soru": "$x+\\dfrac{1}{x}=4$ ise $x^2+\\dfrac{1}{x^2}$ kaçtır?",
          "secenekler": [
            {
              "metin": "$16$",
              "yanilgi": "capraz-terim"
            },
            {
              "metin": "$18$",
              "yanilgi": "isaret-hatasi"
            },
            {
              "metin": "$14$"
            },
            {
              "metin": "$12$",
              "yanilgi": "capraz-terim"
            }
          ],
          "dogru": 2,
          "cozum": [
            "$\\left(x+\\frac{1}{x}\\right)^2=x^2+2+\\frac{1}{x^2}=16$.",
            "$x^2+\\frac{1}{x^2}=16-2=14$."
          ]
        },
        {
          "soru": "$x-y=3$ ve $x\\cdot y=10$ ise $x^2+y^2$ kaçtır?",
          "secenekler": [
            {
              "metin": "$9$",
              "yanilgi": "capraz-terim"
            },
            {
              "metin": "$29$"
            },
            {
              "metin": "$-11$",
              "yanilgi": "isaret-hatasi"
            },
            {
              "metin": "$19$",
              "yanilgi": "capraz-terim"
            }
          ],
          "dogru": 1,
          "cozum": [
            "$x^2+y^2=(x-y)^2+2xy$.",
            "$9+20=29$."
          ]
        },
        {
          "soru": "$a^2-b^2=48$ ve $a+b=12$ ise $a$ kaçtır?",
          "secenekler": [
            {
              "metin": "$8$"
            },
            {
              "metin": "$4$",
              "yanilgi": "istenen-karisti"
            },
            {
              "metin": "$16$",
              "yanilgi": "istenen-karisti"
            },
            {
              "metin": "$36$",
              "yanilgi": "fark-kare"
            }
          ],
          "dogru": 0,
          "cozum": [
            "$(a-b)\\cdot12=48$, $a-b=4$.",
            "$a+b=12$ ile toplarız: $2a=16$, $a=8$."
          ]
        },
        {
          "soru": "$49\\cdot51$ işleminin sonucu kaçtır?",
          "secenekler": [
            {
              "metin": "$2500$",
              "yanilgi": "fark-kare"
            },
            {
              "metin": "$2501$",
              "yanilgi": "isaret-hatasi"
            },
            {
              "metin": "$2401$",
              "yanilgi": "fark-kare"
            },
            {
              "metin": "$2499$"
            }
          ],
          "dogru": 3,
          "cozum": [
            "$(50-1)(50+1)=50^2-1^2$.",
            "$2500-1=2499$."
          ]
        },
        {
          "soru": "$a+b=5$ ve $a\\cdot b=6$ ise $a^2b+ab^2$ kaçtır?",
          "secenekler": [
            {
              "metin": "$11$",
              "yanilgi": "ortak-carpan"
            },
            {
              "metin": "$150$",
              "yanilgi": "ortak-carpan"
            },
            {
              "metin": "$30$"
            },
            {
              "metin": "$36$",
              "yanilgi": "ortak-carpan"
            }
          ],
          "dogru": 2,
          "cozum": [
            "Ortak çarpan: $a^2b+ab^2=ab(a+b)$.",
            "$6\\cdot5=30$."
          ]
        }
      ],
      "soruTipleri": [
        {
          "sablon": "ozdeslik",
          "zorluk": [
            1,
            3
          ]
        }
      ]
    },
    {
      "id": "carpanlara-ayirma",
      "ad": "Çarpanlara ayırma ve sadeleştirme",
      "onkosullar": [
        "ozdeslikler",
        "ortak-paranteze-alma"
      ],
      "ozet": "Önce ortak çarpan paranteze alınır; sonra iki kare farkı, tam kare ya da $x^2+bx+c$ biçimi aranır.\n$x^2+bx+c=(x+m)(x+n)$ için $m+n=b$ ve $m\\cdot n=c$ olan iki sayı bulunur.\nKesirlerde sadeleştirme ancak çarpanlara ayrıldıktan sonra yapılır; toplanan terimler birbirini götürmez.",
      "anlatim": [
        {
          "baslik": "Ortak çarpan ve gruplandırma",
          "metin": "Her terimde ortak olanı paranteze alırız. Dört terimliyse ikişerli gruplayıp aynı parantezi ortak çarpan yaparız.",
          "ornek": "$ax+ay+bx+by=a(x+y)+b(x+y)=(a+b)(x+y)$."
        },
        {
          "baslik": "Üç terimliyi ayırma",
          "metin": "Çarpımı sabit terimi, toplamı $x$'in katsayısını veren iki sayı ararız. Sabit terim negatifse sayılar ters işaretlidir.",
          "ornek": "$x^2-2x-15$: çarpım $-15$, toplam $-2$ olan sayılar $-5$ ve $3$; $(x-5)(x+3)$."
        },
        {
          "baslik": "Önce ortak çarpan",
          "metin": "Ortak çarpan varken doğrudan özdeşlik aramak hataya yol açar.",
          "ornek": "$3x^2-12=3(x^2-4)=3(x-2)(x+2)$."
        },
        {
          "baslik": "Kesirleri sadeleştirme",
          "metin": "Pay ve payda çarpanlara ayrılır; ortak çarpan sadeleşir. $x^2$'yi $x^2$ ile götürmek yanlıştır.",
          "ornek": "$\\frac{x^2-9}{x+3}=\\frac{(x-3)(x+3)}{x+3}=x-3$."
        }
      ],
      "calisilmisOrnekler": [
        {
          "soru": "$x^2+7x+10$ ifadesini çarpanlarına ayıralım.",
          "adimlar": [
            "Çarpımı $10$, toplamı $7$: $2$ ve $5$.",
            "$(x+2)(x+5)$."
          ],
          "cevap": "$(x+2)(x+5)$"
        },
        {
          "soru": "$2x^2-18$ ifadesini çarpanlarına ayıralım.",
          "adimlar": [
            "$2(x^2-9)$.",
            "$2(x-3)(x+3)$."
          ],
          "cevap": "$2(x-3)(x+3)$"
        },
        {
          "soru": "$\\dfrac{x^2+2x}{x^2-4}$ ifadesini sadeleştirelim.",
          "adimlar": [
            "$\\frac{x(x+2)}{(x-2)(x+2)}$.",
            "$\\frac{x}{x-2}$."
          ],
          "cevap": "$\\dfrac{x}{x-2}$"
        }
      ],
      "ipuclari": [
        "İlk iş ortak çarpan var mı diye bakmaktır.",
        "$x^2+bx+c$ için çarpımı $c$, toplamı $b$ olan iki sayı ara; sonucu dağıtarak kontrol et."
      ],
      "yanilgilar": [
        {
          "id": "isaret-secimi",
          "ad": "Çarpanların işaretini yanlış seçmek",
          "neden": "Çarpım tutmuş ama toplamın işareti kontrol edilmemiş.",
          "hatirlatma": "Bulduğun iki sayının toplamı, $x$'in katsayısını işaretiyle vermeli."
        },
        {
          "id": "sayi-secimi",
          "ad": "Yanlış sayı çiftini seçmek",
          "neden": "Yalnız çarpım ya da yalnız toplam koşuluna bakılmış.",
          "hatirlatma": "İki koşul birlikte sağlanmalı: çarpım $c$, toplam $b$."
        },
        {
          "id": "eksik-ortak",
          "ad": "Ortak çarpanı ayırırken hata yapmak",
          "neden": "Ortak çarpan eksik alınmış ya da içerideki terim yanlış bölünmüş.",
          "hatirlatma": "Ortak çarpanı dağıtınca ilk ifadeyi elde etmelisin."
        },
        {
          "id": "terim-sadelestirme",
          "ad": "Toplanan terimleri sadeleştirmek",
          "neden": "Çarpan olmayan terimler pay ve paydadan götürülmüş.",
          "hatirlatma": "Yalnız çarpanlar sadeleşir; önce çarpanlara ayır."
        },
        {
          "id": "fark-kare",
          "ad": "İki kare farkını yanlış ayırmak",
          "neden": "İki çarpan aynı işaretle yazılmış.",
          "hatirlatma": "$a^2-b^2=(a-b)(a+b)$: biri eksi, biri artı."
        },
        {
          "id": "tam-kare",
          "ad": "Tam kare koşulunu yanlış kurmak",
          "neden": "Ortadaki katsayının yarısının karesi alınmamış.",
          "hatirlatma": "$x^2+bx+c$ tam kare ise $c=\\left(\\frac{b}{2}\\right)^2$'dir."
        }
      ],
      "sorular": [
        {
          "soru": "$x^2+5x+6$ ifadesinin çarpanlarına ayrılmış biçimi hangisidir?",
          "secenekler": [
            {
              "metin": "$(x+1)(x+6)$",
              "yanilgi": "sayi-secimi"
            },
            {
              "metin": "$(x+2)(x+3)$"
            },
            {
              "metin": "$(x-2)(x-3)$",
              "yanilgi": "isaret-secimi"
            },
            {
              "metin": "$(x+1)(x+5)$",
              "yanilgi": "sayi-secimi"
            }
          ],
          "dogru": 1,
          "cozum": [
            "Çarpımı $6$, toplamı $5$ olan sayılar $2$ ve $3$'tür.",
            "$(x+2)(x+3)$."
          ]
        },
        {
          "soru": "$x^2-2x-15$ ifadesinin çarpanlarına ayrılmış biçimi hangisidir?",
          "secenekler": [
            {
              "metin": "$(x-5)(x+3)$"
            },
            {
              "metin": "$(x+5)(x-3)$",
              "yanilgi": "isaret-secimi"
            },
            {
              "metin": "$(x-5)(x-3)$",
              "yanilgi": "isaret-secimi"
            },
            {
              "metin": "$(x-15)(x+1)$",
              "yanilgi": "sayi-secimi"
            }
          ],
          "dogru": 0,
          "cozum": [
            "Çarpımı $-15$, toplamı $-2$ olan sayılar $-5$ ve $3$'tür.",
            "$(x-5)(x+3)$."
          ]
        },
        {
          "soru": "$\\dfrac{x^2-9}{x+3}$ ifadesinin sadeleşmiş biçimi hangisidir? ($x\\neq-3$)",
          "secenekler": [
            {
              "metin": "$x+3$",
              "yanilgi": "fark-kare"
            },
            {
              "metin": "$x-9$",
              "yanilgi": "terim-sadelestirme"
            },
            {
              "metin": "$x^2-3$",
              "yanilgi": "terim-sadelestirme"
            },
            {
              "metin": "$x-3$"
            }
          ],
          "dogru": 3,
          "cozum": [
            "Pay: $x^2-9=(x-3)(x+3)$.",
            "$x+3$ çarpanı sadeleşir: $x-3$."
          ]
        },
        {
          "soru": "$3x^2-12$ ifadesinin çarpanlarına ayrılmış biçimi hangisidir?",
          "secenekler": [
            {
              "metin": "$3(x-4)(x+4)$",
              "yanilgi": "eksik-ortak"
            },
            {
              "metin": "$3(x-2)(x-2)$",
              "yanilgi": "fark-kare"
            },
            {
              "metin": "$3(x-2)(x+2)$"
            },
            {
              "metin": "$(3x-2)(x+6)$",
              "yanilgi": "eksik-ortak"
            }
          ],
          "dogru": 2,
          "cozum": [
            "Ortak çarpan: $3(x^2-4)$.",
            "$x^2-4=(x-2)(x+2)$; sonuç $3(x-2)(x+2)$."
          ]
        },
        {
          "soru": "$ax+ay+bx+by$ ifadesinin çarpanlarına ayrılmış biçimi hangisidir?",
          "secenekler": [
            {
              "metin": "$(a+x)(b+y)$",
              "yanilgi": "eksik-ortak"
            },
            {
              "metin": "$(a+b)(x+y)$"
            },
            {
              "metin": "$(a+y)(b+x)$",
              "yanilgi": "eksik-ortak"
            },
            {
              "metin": "$(a-b)(x-y)$",
              "yanilgi": "isaret-secimi"
            }
          ],
          "dogru": 1,
          "cozum": [
            "Gruplarız: $a(x+y)+b(x+y)$.",
            "$(x+y)$ ortak çarpandır: $(a+b)(x+y)$."
          ]
        },
        {
          "soru": "$\\dfrac{x^2-x-6}{x^2-9}$ ifadesinin sadeleşmiş biçimi hangisidir? ($x\\neq3$, $x\\neq-3$)",
          "secenekler": [
            {
              "metin": "$\\dfrac{x+2}{x+3}$"
            },
            {
              "metin": "$\\dfrac{x+6}{9}$",
              "yanilgi": "terim-sadelestirme"
            },
            {
              "metin": "$\\dfrac{x-2}{x-3}$",
              "yanilgi": "isaret-secimi"
            },
            {
              "metin": "$\\dfrac{x+2}{x-3}$",
              "yanilgi": "fark-kare"
            }
          ],
          "dogru": 0,
          "cozum": [
            "Pay: $(x-3)(x+2)$. Payda: $(x-3)(x+3)$.",
            "$x-3$ sadeleşir: $\\frac{x+2}{x+3}$."
          ]
        },
        {
          "soru": "$x^2-6x+k$ ifadesi bir tam kare ise $k$ kaçtır?",
          "secenekler": [
            {
              "metin": "$36$",
              "yanilgi": "tam-kare"
            },
            {
              "metin": "$3$",
              "yanilgi": "tam-kare"
            },
            {
              "metin": "$-9$",
              "yanilgi": "isaret-secimi"
            },
            {
              "metin": "$9$"
            }
          ],
          "dogru": 3,
          "cozum": [
            "Ortadaki katsayının yarısı $-3$'tür.",
            "$k=(-3)^2=9$ ve $x^2-6x+9=(x-3)^2$."
          ]
        },
        {
          "soru": "$2x^2+7x+3$ ifadesinin çarpanlarına ayrılmış biçimi hangisidir?",
          "secenekler": [
            {
              "metin": "$(2x+3)(x+1)$",
              "yanilgi": "sayi-secimi"
            },
            {
              "metin": "$(2x-1)(x-3)$",
              "yanilgi": "isaret-secimi"
            },
            {
              "metin": "$(2x+1)(x+3)$"
            },
            {
              "metin": "$(2x+1)(x+2)$",
              "yanilgi": "sayi-secimi"
            }
          ],
          "dogru": 2,
          "cozum": [
            "$2x^2$ için $2x$ ve $x$; $3$ için $1$ ve $3$ denenir.",
            "$(2x+1)(x+3)=2x^2+6x+x+3=2x^2+7x+3$."
          ]
        }
      ],
      "soruTipleri": []
    },
    {
      "id": "oran-ve-oranti",
      "ad": "Oran ve orantı",
      "onkosullar": [
        "icler-disler-carpimi",
        "birinci-dereceden-denklemler"
      ],
      "ozet": "Oran iki çokluğun bölümüdür; orantı iki oranın eşitliğidir: $\\frac{a}{b}=\\frac{c}{d}$ ise $a\\cdot d=b\\cdot c$.\n$\\frac{a}{b}=\\frac{2}{3}$ ise $a=2k$, $b=3k$ yazılır; $k$ bulunup istenen değere dönülür.\n$\\frac{a}{b}=\\frac{c}{d}=k$ ise $\\frac{a+c}{b+d}=k$ olur.",
      "anlatim": [
        {
          "baslik": "Oran ve orantı",
          "metin": "Oranda sıra önemlidir: $a$'nın $b$'ye oranı $\\frac{a}{b}$'dir. İki oran eşitse çapraz çarpımlar da eşittir.",
          "ornek": "$\\frac{x}{6}=\\frac{10}{15}$ ise $15x=60$ ve $x=4$."
        },
        {
          "baslik": "$k$ yöntemi",
          "metin": "Oran verildiğinde çoklukları aynı $k$ ile yazarız. Toplam ya da fark verilirse $k$ bulunur.",
          "ornek": "$\\frac{a}{b}=\\frac{2}{3}$ ve $a+b=40$ ise $5k=40$, $k=8$; $a=16$, $b=24$."
        },
        {
          "baslik": "Oranları birleştirme",
          "metin": "Ortak çokluğu aynı sayıya eşitleriz ya da oranları çarparız: ortadaki çokluk sadeleşir.",
          "ornek": "$\\frac{a}{b}=\\frac{3}{4}$ ve $\\frac{b}{c}=\\frac{2}{5}$ ise $\\frac{a}{c}=\\frac{3}{4}\\cdot\\frac{2}{5}=\\frac{3}{10}$."
        },
        {
          "baslik": "Ölçek",
          "metin": "Ölçek, haritadaki uzunluğun gerçek uzunluğa oranıdır; iki uzunluk aynı birimde yazılır.",
          "ornek": "$\\frac{1}{50000}$ ölçekte $6$ cm, gerçekte $300000$ cm, yani $3$ km'dir."
        }
      ],
      "calisilmisOrnekler": [
        {
          "soru": "$\\dfrac{4}{x}=\\dfrac{6}{9}$ ise $x$ kaçtır?",
          "adimlar": [
            "$6x=36$.",
            "$x=6$."
          ],
          "cevap": "$6$"
        },
        {
          "soru": "$\\dfrac{x}{2}=\\dfrac{y}{5}$ ve $y-x=12$ ise $x$ kaçtır?",
          "adimlar": [
            "$x=2k$, $y=5k$; $3k=12$, $k=4$.",
            "$x=8$."
          ],
          "cevap": "$8$"
        },
        {
          "soru": "Bir sınıfta kızların erkeklere oranı $\\dfrac{3}{2}$ ve sınıf mevcudu $30$ ise kaç erkek vardır?",
          "adimlar": [
            "$3k+2k=30$, $k=6$.",
            "Erkek sayısı $2\\cdot6=12$."
          ],
          "cevap": "$12$"
        }
      ],
      "ipuclari": [
        "Oranı $k$ ile yaz: her çokluk, oran sayısı ile $k$'nin çarpımıdır.",
        "$k$'yi bulunca durma; istenen çokluğa geri dön. Oranın sırasına da dikkat et."
      ],
      "yanilgilar": [
        {
          "id": "capraz-hatasi",
          "ad": "Çapraz çarpımı yanlış kurmak",
          "neden": "Yan yana ya da üst üste duran sayılar çarpılmış.",
          "hatirlatma": "$\\frac{a}{b}=\\frac{c}{d}$ ise $a\\cdot d=b\\cdot c$."
        },
        {
          "id": "farkla-oran",
          "ad": "Oranı fark sanmak",
          "neden": "Aradaki fark korunmuş, bölüm korunmamış.",
          "hatirlatma": "Oran bölmeyle ilgilidir: iki taraf aynı sayıyla çarpılır, aynı sayı eklenmez."
        },
        {
          "id": "oran-sirasi",
          "ad": "Oranın sırasını ters almak",
          "neden": "Başka çokluğun değeri cevap verilmiş ya da oran ters çevrilmiş.",
          "hatirlatma": "\"Kızların erkeklere oranı\" için önce kızlar yazılır: $\\frac{K}{E}$."
        },
        {
          "id": "kat-verildi",
          "ad": "$k$ değerini cevap vermek",
          "neden": "Orantı sabiti istenen çokluk sanılmış.",
          "hatirlatma": "$k$ bir kattır; istenen çokluk için oran sayısıyla çarp."
        },
        {
          "id": "esit-bolundu",
          "ad": "Toplamı eşit paylaştırmak",
          "neden": "Oranlar kullanılmadan parça sayısına bölünmüş.",
          "hatirlatma": "Toplam, oran sayılarının toplamına bölünür."
        },
        {
          "id": "oran-birlestirme",
          "ad": "Oranları birleştirirken ortak çokluğu eşitlememek",
          "neden": "$b$'nin iki orandaki değeri farklıyken doğrudan yazılmış.",
          "hatirlatma": "Oranları çarp; ortadaki çokluk sadeleşir."
        },
        {
          "id": "toplam-orani",
          "ad": "Orantıda toplam özelliğini karıştırmak",
          "neden": "Paylar toplanınca oranın da toplandığı sanılmış.",
          "hatirlatma": "Eşit oranların payları ve paydaları toplanınca oran değişmez."
        },
        {
          "id": "birim",
          "ad": "Birimi yanlış çevirmek",
          "neden": "cm ile km arasındaki sıfırlar yanlış sayılmış.",
          "hatirlatma": "$1$ km $=100000$ cm'dir."
        }
      ],
      "sorular": [
        {
          "soru": "$\\dfrac{x}{6}=\\dfrac{10}{15}$ ise $x$ kaçtır?",
          "secenekler": [
            {
              "metin": "$9$",
              "yanilgi": "capraz-hatasi"
            },
            {
              "metin": "$4$"
            },
            {
              "metin": "$1$",
              "yanilgi": "farkla-oran"
            },
            {
              "metin": "$25$",
              "yanilgi": "capraz-hatasi"
            }
          ],
          "dogru": 1,
          "cozum": [
            "Çapraz çarparız: $15x=60$.",
            "$x=4$."
          ]
        },
        {
          "soru": "$\\dfrac{a}{b}=\\dfrac{2}{3}$ ve $a+b=40$ ise $b$ kaçtır?",
          "secenekler": [
            {
              "metin": "$24$"
            },
            {
              "metin": "$16$",
              "yanilgi": "oran-sirasi"
            },
            {
              "metin": "$8$",
              "yanilgi": "kat-verildi"
            },
            {
              "metin": "$20$",
              "yanilgi": "esit-bolundu"
            }
          ],
          "dogru": 0,
          "cozum": [
            "$a=2k$, $b=3k$; $5k=40$, $k=8$.",
            "$b=3\\cdot8=24$."
          ]
        },
        {
          "soru": "$\\dfrac{a}{b}=\\dfrac{3}{4}$ ve $\\dfrac{b}{c}=\\dfrac{2}{5}$ ise $\\dfrac{a}{c}$ kaçtır?",
          "secenekler": [
            {
              "metin": "$\\dfrac{3}{5}$",
              "yanilgi": "oran-birlestirme"
            },
            {
              "metin": "$\\dfrac{15}{8}$",
              "yanilgi": "capraz-hatasi"
            },
            {
              "metin": "$\\dfrac{10}{3}$",
              "yanilgi": "oran-sirasi"
            },
            {
              "metin": "$\\dfrac{3}{10}$"
            }
          ],
          "dogru": 3,
          "cozum": [
            "Oranları çarparız: $\\frac{a}{b}\\cdot\\frac{b}{c}=\\frac{a}{c}$.",
            "$\\frac{3}{4}\\cdot\\frac{2}{5}=\\frac{6}{20}=\\frac{3}{10}$."
          ]
        },
        {
          "soru": "$\\dfrac{x}{3}=\\dfrac{y}{5}=\\dfrac{z}{7}$ ve $x+y+z=60$ ise $z$ kaçtır?",
          "secenekler": [
            {
              "metin": "$4$",
              "yanilgi": "kat-verildi"
            },
            {
              "metin": "$20$",
              "yanilgi": "esit-bolundu"
            },
            {
              "metin": "$28$"
            },
            {
              "metin": "$12$",
              "yanilgi": "oran-sirasi"
            }
          ],
          "dogru": 2,
          "cozum": [
            "$3k+5k+7k=60$, $15k=60$, $k=4$.",
            "$z=7\\cdot4=28$."
          ]
        },
        {
          "soru": "$\\dfrac{a}{b}=\\dfrac{c}{d}=2$ ise $\\dfrac{a+c}{b+d}$ kaçtır?",
          "secenekler": [
            {
              "metin": "$4$",
              "yanilgi": "toplam-orani"
            },
            {
              "metin": "$2$"
            },
            {
              "metin": "$1$",
              "yanilgi": "toplam-orani"
            },
            {
              "metin": "$\\dfrac{1}{2}$",
              "yanilgi": "oran-sirasi"
            }
          ],
          "dogru": 1,
          "cozum": [
            "$a=2b$ ve $c=2d$.",
            "$\\frac{2b+2d}{b+d}=2$."
          ]
        },
        {
          "soru": "Ölçeği $\\dfrac{1}{50000}$ olan haritada $6$ cm ile gösterilen yol gerçekte kaç km'dir?",
          "secenekler": [
            {
              "metin": "$3$"
            },
            {
              "metin": "$30$",
              "yanilgi": "birim"
            },
            {
              "metin": "$0{,}3$",
              "yanilgi": "birim"
            },
            {
              "metin": "$300$",
              "yanilgi": "birim"
            }
          ],
          "dogru": 0,
          "cozum": [
            "Gerçek uzunluk: $6\\cdot50000=300000$ cm.",
            "$1$ km $=100000$ cm olduğundan $3$ km."
          ]
        },
        {
          "soru": "Bir sınıfta kızların sayısının erkeklerin sayısına oranı $\\dfrac{4}{5}$'tir. Sınıfta $36$ öğrenci olduğuna göre kaç kız vardır?",
          "secenekler": [
            {
              "metin": "$20$",
              "yanilgi": "oran-sirasi"
            },
            {
              "metin": "$4$",
              "yanilgi": "kat-verildi"
            },
            {
              "metin": "$18$",
              "yanilgi": "esit-bolundu"
            },
            {
              "metin": "$16$"
            }
          ],
          "dogru": 3,
          "cozum": [
            "$4k+5k=36$, $k=4$.",
            "Kız sayısı $4\\cdot4=16$."
          ]
        },
        {
          "soru": "$a$ ve $b$ sıfırdan farklı olmak üzere $3a=5b$ ise $\\dfrac{a}{b}$ kaçtır?",
          "secenekler": [
            {
              "metin": "$\\dfrac{3}{5}$",
              "yanilgi": "oran-sirasi"
            },
            {
              "metin": "$15$",
              "yanilgi": "capraz-hatasi"
            },
            {
              "metin": "$\\dfrac{5}{3}$"
            },
            {
              "metin": "$\\dfrac{1}{15}$",
              "yanilgi": "capraz-hatasi"
            }
          ],
          "dogru": 2,
          "cozum": [
            "İki tarafı $3b$'ye böleriz.",
            "$\\frac{a}{b}=\\frac{5}{3}$ (örneğin $a=5$, $b=3$ için $15=15$)."
          ]
        }
      ],
      "soruTipleri": [
        {
          "sablon": "oran-oranti",
          "zorluk": [
            1,
            1
          ]
        }
      ]
    },
    {
      "id": "dogru-ve-ters-oranti",
      "ad": "Doğru, ters ve bileşik orantı",
      "onkosullar": [
        "oran-ve-oranti"
      ],
      "ozet": "Doğru orantıda biri artınca öteki aynı oranda artar; bölüm sabittir: $\\frac{y}{x}=k$.\nTers orantıda biri artınca öteki aynı oranda azalır; çarpım sabittir: $x\\cdot y=k$.\nİşçi-gün gibi bileşik sorularda (işçi · saat · gün) çarpımı aynı iş için sabittir.",
      "anlatim": [
        {
          "baslik": "Doğru orantı",
          "metin": "Çokluklar birlikte aynı katla değişir. Bölümleri sabittir, çapraz çarpım yapılır.",
          "ornek": "$5$ kalem $40$ TL ise $8$ kalem $\\frac{40\\cdot8}{5}=64$ TL'dir."
        },
        {
          "baslik": "Ters orantı",
          "metin": "Biri katlanınca öteki aynı kata bölünür. Çarpımları sabittir, yan yana çarpılır.",
          "ornek": "$6$ işçi işi $10$ günde bitiriyorsa toplam iş $60$ işçi-gündür; $4$ işçi $60:4=15$ günde bitirir."
        },
        {
          "baslik": "Paylaştırma",
          "metin": "Doğru orantılı paylar $mk,nk,\\dots$; ters orantılı paylar $\\frac{k}{m},\\frac{k}{n},\\dots$ biçiminde yazılır. Ters orantıda küçük sayıya büyük pay düşer.",
          "ornek": "$2,3,4$ ile ters orantılı paylar $\\frac{k}{2},\\frac{k}{3},\\frac{k}{4}$, yani $6,4,3$ ile doğru orantılıdır."
        },
        {
          "baslik": "Bileşik orantı",
          "metin": "Aynı iş için işçi, günlük saat ve gün çarpımı değişmez. İki durumu yazıp eşitleriz.",
          "ornek": "$3$ işçi günde $8$ saatten $10$ günde: $240$ işçi-saat. $5$ işçi günde $6$ saat çalışırsa $240:30=8$ gün."
        }
      ],
      "calisilmisOrnekler": [
        {
          "soru": "$4$ musluk havuzu $6$ saatte dolduruyorsa $3$ musluk kaç saatte doldurur?",
          "adimlar": [
            "Ters orantı: $4\\cdot6=24$.",
            "$24:3=8$."
          ],
          "cevap": "$8$"
        },
        {
          "soru": "$72$ sayısını $1$ ve $5$ ile doğru orantılı iki parçaya ayıralım.",
          "adimlar": [
            "$k+5k=72$, $k=12$.",
            "Parçalar $12$ ve $60$."
          ],
          "cevap": "$12$ ve $60$"
        },
        {
          "soru": "$x$, $y$ ile doğru, $z$ ile ters orantılı; $x=6$, $y=3$, $z=2$ ise orantı sabiti kaçtır?",
          "adimlar": [
            "$x=\\frac{k\\cdot y}{z}$.",
            "$6=\\frac{3k}{2}$, $k=4$."
          ],
          "cevap": "$4$"
        }
      ],
      "ipuclari": [
        "Biri artınca öteki artıyor mu, azalıyor mu? Önce bunu söyle.",
        "Doğru orantıda bölüm, ters orantıda çarpım sabit. Ters paylaştırmada küçük sayıya büyük pay düşer."
      ],
      "yanilgilar": [
        {
          "id": "ters-dogru-karisti",
          "ad": "Ters orantı ile doğru orantıyı karıştırmak",
          "neden": "Çarpım sabitken bölüm (ya da tersi) sabit alınmış.",
          "hatirlatma": "İşçi artarsa gün azalır: ters. Kalem artarsa ücret artar: doğru."
        },
        {
          "id": "farkla-oran",
          "ad": "Farkı eklemek ya da çıkarmak",
          "neden": "Çokluklar katla değil farkla değiştirilmiş.",
          "hatirlatma": "Orantıda çarpma ve bölme vardır; \"$2$ işçi eksik, $2$ gün fazla\" denemez."
        },
        {
          "id": "kat-verildi",
          "ad": "Sabiti cevap vermek",
          "neden": "$k$ ya da birim değer bulunup durulmuş.",
          "hatirlatma": "Bulduğun sabiti istenen çokluğa çevir."
        },
        {
          "id": "carpim-verildi",
          "ad": "Sabit çarpımı cevap vermek",
          "neden": "Toplam iş, gün ya da saat sanılmış.",
          "hatirlatma": "Toplam işi yeni işçi (ya da musluk) sayısına bölmeyi unutma."
        },
        {
          "id": "oran-sirasi",
          "ad": "Payları yanlış sayılarla eşlemek",
          "neden": "Başka bir sayıya düşen pay verilmiş.",
          "hatirlatma": "Ters orantıda en küçük sayıya en büyük pay düşer."
        },
        {
          "id": "eksik-etken",
          "ad": "Bileşik orantıda bir etkeni atlamak",
          "neden": "Günlük saat ya da işçi sayısındaki değişim kullanılmamış.",
          "hatirlatma": "Bütün etkenleri çarpıp iki durumu eşitle."
        }
      ],
      "sorular": [
        {
          "soru": "$5$ kalem $40$ TL ise aynı kalemden $8$ tanesi kaç TL'dir?",
          "secenekler": [
            {
              "metin": "$25$",
              "yanilgi": "ters-dogru-karisti"
            },
            {
              "metin": "$64$"
            },
            {
              "metin": "$43$",
              "yanilgi": "farkla-oran"
            },
            {
              "metin": "$8$",
              "yanilgi": "kat-verildi"
            }
          ],
          "dogru": 1,
          "cozum": [
            "Doğru orantı: bir kalem $40:5=8$ TL.",
            "$8\\cdot8=64$ TL."
          ]
        },
        {
          "soru": "Bir işi $6$ işçi $10$ günde bitiriyor. Aynı işi $4$ işçi kaç günde bitirir?",
          "secenekler": [
            {
              "metin": "$15$"
            },
            {
              "metin": "$\\dfrac{20}{3}$",
              "yanilgi": "ters-dogru-karisti"
            },
            {
              "metin": "$12$",
              "yanilgi": "farkla-oran"
            },
            {
              "metin": "$60$",
              "yanilgi": "carpim-verildi"
            }
          ],
          "dogru": 0,
          "cozum": [
            "Ters orantı: toplam iş $6\\cdot10=60$ işçi-gün.",
            "$60:4=15$ gün."
          ]
        },
        {
          "soru": "$130$ TL, $2$, $3$ ve $4$ sayılarıyla ters orantılı olarak üç kişiye paylaştırılıyor. $2$'ye karşılık gelen pay kaç TL'dir?",
          "secenekler": [
            {
              "metin": "$30$",
              "yanilgi": "oran-sirasi"
            },
            {
              "metin": "$40$",
              "yanilgi": "oran-sirasi"
            },
            {
              "metin": "$10$",
              "yanilgi": "kat-verildi"
            },
            {
              "metin": "$60$"
            }
          ],
          "dogru": 3,
          "cozum": [
            "Paylar $\\frac{k}{2},\\frac{k}{3},\\frac{k}{4}$; $12$ ile genişletince $6m,4m,3m$ olur.",
            "$13m=130$, $m=10$; $2$'ye düşen pay $6\\cdot10=60$."
          ]
        },
        {
          "soru": "$y$, $x$ ile doğru orantılıdır. $x=4$ iken $y=14$ ise $x=10$ iken $y$ kaçtır?",
          "secenekler": [
            {
              "metin": "$\\dfrac{28}{5}$",
              "yanilgi": "ters-dogru-karisti"
            },
            {
              "metin": "$20$",
              "yanilgi": "farkla-oran"
            },
            {
              "metin": "$35$"
            },
            {
              "metin": "$140$",
              "yanilgi": "carpim-verildi"
            }
          ],
          "dogru": 2,
          "cozum": [
            "$\\frac{y}{x}=\\frac{14}{4}=\\frac{7}{2}$.",
            "$y=10\\cdot\\frac{7}{2}=35$."
          ]
        },
        {
          "soru": "Bir işi $3$ işçi günde $8$ saat çalışarak $10$ günde bitiriyor. Aynı işi $5$ işçi günde $6$ saat çalışarak kaç günde bitirir?",
          "secenekler": [
            {
              "metin": "$\\dfrac{9}{2}$",
              "yanilgi": "ters-dogru-karisti"
            },
            {
              "metin": "$8$"
            },
            {
              "metin": "$6$",
              "yanilgi": "eksik-etken"
            },
            {
              "metin": "$240$",
              "yanilgi": "carpim-verildi"
            }
          ],
          "dogru": 1,
          "cozum": [
            "Toplam iş: $3\\cdot8\\cdot10=240$ işçi-saat.",
            "$240:(5\\cdot6)=8$ gün."
          ]
        },
        {
          "soru": "Eş $4$ musluk bir havuzu $6$ saatte dolduruyor. $3$ musluk aynı havuzu kaç saatte doldurur?",
          "secenekler": [
            {
              "metin": "$8$"
            },
            {
              "metin": "$\\dfrac{9}{2}$",
              "yanilgi": "ters-dogru-karisti"
            },
            {
              "metin": "$7$",
              "yanilgi": "farkla-oran"
            },
            {
              "metin": "$24$",
              "yanilgi": "carpim-verildi"
            }
          ],
          "dogru": 0,
          "cozum": [
            "Ters orantı: $4\\cdot6=24$.",
            "$24:3=8$ saat."
          ]
        },
        {
          "soru": "$x$, $y$ ile doğru ve $z$ ile ters orantılıdır. $y=6$, $z=2$ iken $x=9$ ise $y=4$, $z=3$ iken $x$ kaçtır?",
          "secenekler": [
            {
              "metin": "$9$",
              "yanilgi": "ters-dogru-karisti"
            },
            {
              "metin": "$3$",
              "yanilgi": "kat-verildi"
            },
            {
              "metin": "$36$",
              "yanilgi": "carpim-verildi"
            },
            {
              "metin": "$4$"
            }
          ],
          "dogru": 3,
          "cozum": [
            "$x=\\frac{k\\cdot y}{z}$: $9=\\frac{6k}{2}$, $k=3$.",
            "$x=\\frac{3\\cdot4}{3}=4$."
          ]
        },
        {
          "soru": "Sabit hızla giden bir araç $240$ km yolu $3$ saatte alıyor. $400$ km yolu kaç saatte alır?",
          "secenekler": [
            {
              "metin": "$\\dfrac{9}{5}$",
              "yanilgi": "ters-dogru-karisti"
            },
            {
              "metin": "$163$",
              "yanilgi": "farkla-oran"
            },
            {
              "metin": "$5$"
            },
            {
              "metin": "$80$",
              "yanilgi": "kat-verildi"
            }
          ],
          "dogru": 2,
          "cozum": [
            "Hız $240:3=80$ km/sa.",
            "$400:80=5$ saat."
          ]
        }
      ],
      "soruTipleri": [
        {
          "sablon": "oran-oranti",
          "zorluk": [
            2,
            3
          ]
        }
      ]
    }
  ]
};
