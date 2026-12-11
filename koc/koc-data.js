/* Bu dosya `node koc/tools/build.js` ile üretilir; elle düzenlemeyin. */
window.AGS_KOC_DATA = {
  "konular": [
    {
      "id": "tam-sayilar-toplama-cikarma",
      "ad": "Tam sayılarda toplama ve çıkarma",
      "onkosullar": [],
      "ozet": "Toplarken önce işaretlere bak: aynı işaretlilerde mutlak değerleri topla, ortak işareti koru.\nZıt işaretlilerde büyük mutlak değerden küçüğünü çıkar, mutlak değeri büyük olanın işaretini yaz.\nÇıkarmayı tersini toplamaya çevir: $a-b=a+(-b)$.\nSayı doğrusunda pozitif eklemek sağa, negatif eklemek sola gitmektir.",
      "anlatim": [
        {
          "baslik": "Sayı doğrusu ve işaret",
          "metin": "Sayı doğrusunda $0$'ın sağındaki sayılar pozitif, solundakiler negatiftir. Bir sayının $0$'a olan uzaklığına mutlak değeri denir; mutlak değer hiçbir zaman negatif olmaz.",
          "ornek": "$|-5|=5 \\quad |5|=5 \\quad -3<0<3$"
        },
        {
          "baslik": "Toplama bir yürüyüştür",
          "metin": "Toplamayı sayı doğrusunda yürümek gibi düşün. İlk sayıdan başla; pozitif bir sayı eklersen o kadar adım sağa, negatif bir sayı eklersen o kadar adım sola git.",
          "ornek": "$-2+5=3$ ($-2$'den $5$ adım sağa)"
        },
        {
          "baslik": "Aynı işaretli sayıları toplama",
          "metin": "İki sayı da aynı yöne çeker. Mutlak değerlerini topla, sonuca ortak işareti yaz.",
          "ornek": "$4+3=7 \\qquad (-4)+(-3)=-7$"
        },
        {
          "baslik": "Zıt işaretli sayıları toplama",
          "metin": "Zıt işaretli sayılar birbirini kısmen götürür. Büyük mutlak değerden küçüğünü çıkar; sonuca mutlak değeri büyük olan sayının işaretini yaz.",
          "ornek": "$(-8)+5=-3 \\qquad 8+(-5)=3$"
        },
        {
          "baslik": "Çıkarma, tersini toplamaktır",
          "metin": "Bir sayıyı çıkarmak, o sayının tersini eklemekle aynıdır: $a-b=a+(-b)$. Çıkarmayı toplamaya çevirdikten sonra yukarıdaki kuralları kullan.",
          "ornek": "$4-(-7)=4+7=11 \\qquad -3-5=-3+(-5)=-8$"
        },
        {
          "baslik": "Birden çok işlem",
          "metin": "Üç ya da daha fazla sayı varsa soldan sağa, ikişer ikişer ilerle. Her adımda işaretlere yeniden bak.",
          "ornek": "$-5+8-10=3-10=-7$"
        }
      ],
      "calisilmisOrnekler": [
        {
          "soru": "$(-7)+(-9)$",
          "adimlar": [
            "İki sayı da negatif, yani aynı işaretli.",
            "Mutlak değerleri topla: $7+9=16$.",
            "Ortak işaret negatif olduğundan sonuç $-16$."
          ],
          "cevap": "$-16$"
        },
        {
          "soru": "$12+(-20)$",
          "adimlar": [
            "Sayılar zıt işaretli.",
            "Büyük mutlak değerden küçüğünü çıkar: $20-12=8$.",
            "Mutlak değeri büyük olan $-20$ negatif, sonuç da negatif: $-8$."
          ],
          "cevap": "$-8$"
        },
        {
          "soru": "$-6-(-15)$",
          "adimlar": [
            "Çıkarmayı tersini toplamaya çevir: $-6-(-15)=-6+15$.",
            "Zıt işaretli: $15-6=9$.",
            "Mutlak değeri büyük olan $15$ pozitif, sonuç $9$."
          ],
          "cevap": "$9$"
        },
        {
          "soru": "$3-10+(-4)$",
          "adimlar": [
            "Soldan başla: $3-10=3+(-10)$. Zıt işaretli: $10-3=7$, mutlak değeri büyük olan $-10$ negatif, ara sonuç $-7$.",
            "$-7+(-4)$: aynı işaretli, $7+4=11$, işaret negatif.",
            "Sonuç $-11$."
          ],
          "cevap": "$-11$"
        }
      ],
      "ipuclari": [
        "İşlemde çıkarma varsa önce onu tersini toplamaya çevir: $a-b=a+(-b)$. Sonra sayıların işaretlerine bak: aynı mı, zıt mı?",
        "Aynı işaretliyse mutlak değerleri topla ve ortak işareti yaz. Zıt işaretliyse büyük mutlak değerden küçüğünü çıkar ve mutlak değeri büyük olanın işaretini yaz.",
        "Sayı doğrusunu düşün: pozitif eklemek sağa, negatif eklemek sola gitmektir. Sonucun sıfırın hangi tarafında kaldığını kontrol et."
      ],
      "yanilgilar": [
        {
          "id": "isaret-hatasi",
          "ad": "Sonucun işareti ters yazıldı",
          "neden": "Sonucun büyüklüğü doğru bulunmuş ama işareti ters yazılmış; çoğu zaman hangi sayının işaretinin alınacağı karışır.",
          "hatirlatma": "Sayıyı doğru buldun, işaret ters olmuş. Zıt işaretlilerde sonuç, mutlak değeri büyük olan sayının işaretini alır; aynı işaretlilerde ortak işaret korunur. Sayı doğrusunda hangi yöne gittiğini düşün."
        },
        {
          "id": "topla-yerine-cikar",
          "ad": "Aynı işaretliler çıkarıldı",
          "neden": "İki sayı aynı işaretliyken mutlak değerler toplanacağına büyükten küçüğü çıkarılmış.",
          "hatirlatma": "Aynı işaretli sayılar aynı yöne gider, bu yüzden mutlak değerleri toplanır. Örneğin $(-6)+(-3)$ işleminde iki hareket de sola: sonuç $-9$."
        },
        {
          "id": "eksi-eksi-hatasi",
          "ad": "Negatif sayıyı çıkarmak, pozitif sayıyı çıkarmak sanıldı",
          "neden": "$a-(-b)$ işleminde iki eksi gözden kaçmış, işlem $a-b$ gibi yapılmış.",
          "hatirlatma": "Bir sayıyı çıkarmak, tersini eklemek demektir. $-b$ sayısının tersi $b$ olduğundan $a-(-b)=a+b$ olur. Örneğin $2-(-5)=2+5=7$."
        },
        {
          "id": "zit-isarette-toplandi",
          "ad": "Zıt işaretlilerde mutlak değerler toplandı",
          "neden": "Zıt işaretli iki sayıda büyük mutlak değerden küçüğü çıkarılacağına mutlak değerler toplanmış.",
          "hatirlatma": "Zıt işaretli sayılar birbirini kısmen götürür: biri sağa, öteki sola çeker. Büyük mutlak değerden küçüğünü çıkar, mutlak değeri büyük olanın işaretini yaz. Örneğin $-8+5=-3$."
        }
      ],
      "sorular": [
        {
          "soru": "$5-(-9)$ işleminin sonucu kaçtır?",
          "secenekler": [
            {
              "metin": "$-14$",
              "yanilgi": "isaret-hatasi"
            },
            {
              "metin": "$14$"
            },
            {
              "metin": "$-4$",
              "yanilgi": "eksi-eksi-hatasi"
            },
            {
              "metin": "$4$",
              "yanilgi": "topla-yerine-cikar"
            }
          ],
          "dogru": 1,
          "cozum": [
            "Çıkarmayı tersini toplamaya çevir: $5-(-9)=5+9$.",
            "İki sayı da pozitif: $5+9=14$.",
            "Sonuç: $14$."
          ]
        },
        {
          "soru": "$-6-(-10)$ işleminin sonucu kaçtır?",
          "secenekler": [
            {
              "metin": "$-4$",
              "yanilgi": "isaret-hatasi"
            },
            {
              "metin": "$-16$",
              "yanilgi": "eksi-eksi-hatasi"
            },
            {
              "metin": "$16$",
              "yanilgi": "zit-isarette-toplandi"
            },
            {
              "metin": "$4$"
            }
          ],
          "dogru": 3,
          "cozum": [
            "Çıkarmayı tersini toplamaya çevir: $-6-(-10)=-6+10$.",
            "Zıt işaretli: $10-6=4$; mutlak değeri büyük olan $10$ pozitif.",
            "Sonuç: $4$."
          ]
        },
        {
          "soru": "$-9+4-7$ işleminin sonucu kaçtır?",
          "secenekler": [
            {
              "metin": "$-12$"
            },
            {
              "metin": "$12$",
              "yanilgi": "isaret-hatasi"
            },
            {
              "metin": "$-20$",
              "yanilgi": "zit-isarette-toplandi"
            },
            {
              "metin": "$-2$",
              "yanilgi": "topla-yerine-cikar"
            }
          ],
          "dogru": 0,
          "cozum": [
            "Soldan başla: $-9+4$ zıt işaretli, $9-4=5$, mutlak değeri büyük olan $-9$ negatif: $-5$.",
            "$-5-7=-5+(-7)$; aynı işaretli: $5+7=12$, işaret negatif.",
            "Sonuç: $-12$."
          ]
        },
        {
          "soru": "$15-20+(-6)$ işleminin sonucu kaçtır?",
          "secenekler": [
            {
              "metin": "$11$",
              "yanilgi": "isaret-hatasi"
            },
            {
              "metin": "$-1$",
              "yanilgi": "topla-yerine-cikar"
            },
            {
              "metin": "$-11$"
            },
            {
              "metin": "$-41$",
              "yanilgi": "zit-isarette-toplandi"
            }
          ],
          "dogru": 2,
          "cozum": [
            "$15-20=15+(-20)$; zıt işaretli: $20-15=5$, mutlak değeri büyük olan $-20$ negatif: $-5$.",
            "$-5+(-6)$: aynı işaretli, $5+6=11$, işaret negatif.",
            "Sonuç: $-11$."
          ]
        },
        {
          "soru": "$-7-8+20$ işleminin sonucu kaçtır?",
          "secenekler": [
            {
              "metin": "$19$",
              "yanilgi": "topla-yerine-cikar"
            },
            {
              "metin": "$5$"
            },
            {
              "metin": "$-5$",
              "yanilgi": "isaret-hatasi"
            },
            {
              "metin": "$35$",
              "yanilgi": "zit-isarette-toplandi"
            }
          ],
          "dogru": 1,
          "cozum": [
            "$-7-8=-7+(-8)$; aynı işaretli: $7+8=15$, işaret negatif: $-15$.",
            "$-15+20$: zıt işaretli, $20-15=5$, mutlak değeri büyük olan $20$ pozitif.",
            "Sonuç: $5$."
          ]
        },
        {
          "soru": "Gece yarısı hava sıcaklığı $-4$ °C idi. Sabaha kadar $6$ derece daha düştü, öğlene kadar da $9$ derece yükseldi. Öğlen sıcaklık kaç °C olur?",
          "secenekler": [
            {
              "metin": "$7$",
              "yanilgi": "topla-yerine-cikar"
            },
            {
              "metin": "$1$",
              "yanilgi": "isaret-hatasi"
            },
            {
              "metin": "$-19$",
              "yanilgi": "zit-isarette-toplandi"
            },
            {
              "metin": "$-1$"
            }
          ],
          "dogru": 3,
          "cozum": [
            "İşlemi yaz: $-4-6+9$.",
            "$-4-6=-4+(-6)$; aynı işaretli: $4+6=10$, işaret negatif: $-10$.",
            "$-10+9$: zıt işaretli, $10-9=1$, mutlak değeri büyük olan $-10$ negatif: $-1$.",
            "Öğlen sıcaklık $-1$ °C olur."
          ]
        },
        {
          "soru": "$-14+9-(-3)$ işleminin sonucu kaçtır?",
          "secenekler": [
            {
              "metin": "$-2$"
            },
            {
              "metin": "$-8$",
              "yanilgi": "eksi-eksi-hatasi"
            },
            {
              "metin": "$2$",
              "yanilgi": "isaret-hatasi"
            },
            {
              "metin": "$-20$",
              "yanilgi": "zit-isarette-toplandi"
            }
          ],
          "dogru": 0,
          "cozum": [
            "$-14+9$: zıt işaretli, $14-9=5$, mutlak değeri büyük olan $-14$ negatif: $-5$.",
            "Çıkarmayı tersini toplamaya çevir: $-5-(-3)=-5+3$.",
            "$-5+3$: zıt işaretli, $5-3=2$, mutlak değeri büyük olan $-5$ negatif.",
            "Sonuç: $-2$."
          ]
        },
        {
          "soru": "$-23+(-17)+30$ işleminin sonucu kaçtır?",
          "secenekler": [
            {
              "metin": "$10$",
              "yanilgi": "isaret-hatasi"
            },
            {
              "metin": "$-70$",
              "yanilgi": "zit-isarette-toplandi"
            },
            {
              "metin": "$-10$"
            },
            {
              "metin": "$24$",
              "yanilgi": "topla-yerine-cikar"
            }
          ],
          "dogru": 2,
          "cozum": [
            "$-23+(-17)$: aynı işaretli, $23+17=40$, işaret negatif: $-40$.",
            "$-40+30$: zıt işaretli, $40-30=10$, mutlak değeri büyük olan $-40$ negatif.",
            "Sonuç: $-10$."
          ]
        },
        {
          "soru": "$4-(-6)+(-15)$ işleminin sonucu kaçtır?",
          "secenekler": [
            {
              "metin": "$-17$",
              "yanilgi": "eksi-eksi-hatasi"
            },
            {
              "metin": "$5$",
              "yanilgi": "isaret-hatasi"
            },
            {
              "metin": "$-25$",
              "yanilgi": "zit-isarette-toplandi"
            },
            {
              "metin": "$-5$"
            }
          ],
          "dogru": 3,
          "cozum": [
            "Çıkarmayı tersini toplamaya çevir: $4-(-6)=4+6=10$.",
            "$10+(-15)$: zıt işaretli, $15-10=5$, mutlak değeri büyük olan $-15$ negatif.",
            "Sonuç: $-5$."
          ]
        },
        {
          "soru": "Bir dalgıç deniz seviyesinin $12$ m altında, yani $-12$ m'dedir. Önce $5$ m daha aşağı iniyor, sonra $9$ m yukarı çıkıyor. Dalgıç şimdi kaç metrededir?",
          "secenekler": [
            {
              "metin": "$8$",
              "yanilgi": "isaret-hatasi"
            },
            {
              "metin": "$-8$"
            },
            {
              "metin": "$-26$",
              "yanilgi": "zit-isarette-toplandi"
            },
            {
              "metin": "$2$",
              "yanilgi": "topla-yerine-cikar"
            }
          ],
          "dogru": 1,
          "cozum": [
            "İşlemi yaz: $-12-5+9$.",
            "$-12-5=-12+(-5)$; aynı işaretli: $12+5=17$, işaret negatif: $-17$.",
            "$-17+9$: zıt işaretli, $17-9=8$, mutlak değeri büyük olan $-17$ negatif: $-8$.",
            "Dalgıç deniz seviyesinin $8$ m altındadır: $-8$ m."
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
