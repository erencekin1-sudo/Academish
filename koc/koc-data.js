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
    }
  ]
};
