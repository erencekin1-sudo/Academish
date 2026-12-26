/* AGS 6 Aylık Yol Haritası ve Günlük Görev Motoru (saf fonksiyonlar — Node testinden de yüklenir).
 * Ekran görüntülerindeki 3 şemaya göre kuruludur:
 *  1) 6 Aylık 4 Kulvarlı Yol Haritası (Aralık -> Mayıs)
 *  2) Stratejik Tekrar Döngüsü (Gün 0 -> +1 -> +3 -> +7 -> Branş -> Genel Deneme -> Final)
 *  3) 50+ Genel Deneme + Konu Tablosu + Tek Cümlelik Yanlış Defteri
 */
(function (root) {
  'use strict';

  const DEFAULT_START = '2026-12-09'; // Yarın (9 Aralık)
  // MEB-AGS 2027: 8 Mayıs 2027 Cumartesi (ÖSYM 2027 sınav takvimi, haber kaynaklarına göre; Plan ekranından değiştirilebilir)
  const DEFAULT_EXAM_DATE = '2027-05-08';
  const EXAM_TARGET = 50; // Sınav öncesi 50+ AGS genel denemesi hedefi

  // 6 Aylık Fazlar — her fazda 4 kulvar (sari: Rutin/Deneme, kirmizi: Matematik, yesil: GK, mor: Eğitim)
  const PHASES = [
    {
      id: 'aralik', ay: 'Aralık', ayNo: 12, baslangic: '2026-12-09', bitis: '2026-12-31',
      ozet: 'Temel kurulum: Paragraf & Dil Bilgisi rutini, Matematik Başlangıç bitirme, Coğrafya + Eğitim 1-3-7.',
      kulvarlar: [
        {
          id: 'rutin-tr', renk: 'sari', baslik: 'Paragraf & Dil Bilgisi Rutini',
          aylikHedef: 'Ay boyunca rutin çalışmalara yer vererek paragraf ve dil bilgisi temelini oturt.',
          tip: 'quiz-pair',
          hedefler: [
            { bankId: 'tonguc-paragrafik', etiket: 'Paragraf', gunluk: 1 },
            { bankId: 'dilb-pegem', etiket: 'Dil Bilgisi', gunluk: 1 }
          ]
        },
        {
          id: 'mat', renk: 'kirmizi', baslik: 'Matematik · Başlangıç Kaynağı',
          aylikHedef: 'Matematik başlangıç seviyesi kaynağını (Benim Hocam · 120 test) Aralık ayı içinde bitir.',
          tip: 'quiz', bankId: 'mat-benim-hocam', gunluk: 5
        },
        {
          id: 'gk', renk: 'yesil', baslik: 'Coğrafya · Video + Stratejik Tekrar (1. yarı)',
          aylikHedef: 'Coğrafya müfredatının ilk yarısını Aralık ayı içinde 1-3-7 stratejik tekrar metoduyla bitir.',
          tip: 'topic', dersId: 'cografya', gunluk: 1, dilim: [0, 0.5],
          placeholder: 'Örn: Türkiye\'nin Coğrafi Konumu'
        },
        {
          id: 'egitim', renk: 'mor', baslik: 'Eğitim · Öğrenme, Gelişim, Rehberlik',
          aylikHedef: 'Öğrenme, Gelişim ve Rehberlik videolarını not tutarak + 1-3-7 tekrar ve 1 soru bankasıyla bitir.',
          tip: 'topic', dersId: 'egitim-bilimleri', gunluk: 1,
          kocDersleri: ['ogrenme-psikolojisi', 'gelisim-psikolojisi', 'rehberlik-ve-ozel-egitim'],
          placeholder: 'Örn: Gelişim Psikolojisi · Temel Kavramlar'
        }
      ]
    },
    {
      id: 'ocak', ay: 'Ocak', ayNo: 1, baslangic: '2027-01-01', bitis: '2027-01-31',
      ozet: 'Orta seviye geçiş: Paragraf/Dil Bilgisi rutini, Matematik Orta-1, Coğrafya + Eğitim 2. faz.',
      kulvarlar: [
        {
          id: 'rutin-tr', renk: 'sari', baslik: 'Paragraf & Dil Bilgisi Rutini',
          aylikHedef: 'Paragraf (Yediiklim Çıkmış) ve Dil Bilgisi (Kara Kutu) ile günlük rutini koru.',
          tip: 'quiz-pair',
          hedefler: [
            { bankId: 'yediiklim-cikmis-1', etiket: 'Paragraf Çıkmış', gunluk: 1 },
            { bankId: 'dilb-karakutu', etiket: 'Dil Bilgisi Çıkmış', gunluk: 1 }
          ]
        },
        {
          id: 'mat', renk: 'kirmizi', baslik: 'Matematik · Orta Seviye 1',
          aylikHedef: 'Orta seviye 1. soru bankasını (Yediiklim Atölye · 115 test) baştan sona çözerek bitir.',
          tip: 'quiz', bankId: 'mat-yediiklim', gunluk: 4
        },
        {
          id: 'gk', renk: 'yesil', baslik: 'Coğrafya · Video + Stratejik Tekrar (2. yarı)',
          aylikHedef: 'Coğrafya müfredatının ikinci yarısını Ocak ayı içinde 1-3-7 stratejik tekrar metoduyla bitir.',
          tip: 'topic', dersId: 'cografya', gunluk: 1, dilim: [0.5, 1],
          placeholder: 'Örn: Türkiye\'nin Coğrafi Konumu'
        },
        {
          id: 'egitim', renk: 'mor', baslik: 'Eğitim · ÖYT, Sınıf, Program, Ölçme',
          aylikHedef: 'ÖYT, Sınıf Yönetimi, Program Okuryazarlığı ve Ölçme-Değerlendirme derslerini bitir.',
          tip: 'topic', dersId: 'egitim-bilimleri', gunluk: 1,
          kocDersleri: ['ogretim-yontem-ve-teknikleri', 'egitimde-program-gelistirme', 'olcme-ve-degerlendirme'],
          placeholder: 'Örn: Ölçme ve Değerlendirme · Güvenirlik'
        }
      ]
    },
    {
      id: 'subat', ay: 'Şubat', ayNo: 2, baslangic: '2027-02-01', bitis: '2027-02-28',
      ozet: 'Hızlanma & branş geçişi: Süreli Türkçe denemesi, Matematik Zor günde 4 test, Mevzuat + kalan Eğitim.',
      kulvarlar: [
        {
          id: 'rutin-tr', renk: 'sari', baslik: 'Türkçe · Süreli Branş Denemesi',
          aylikHedef: 'Rutin yerine süre tutarak Türkçe branş denemesi (Limit Kronometre · 27 deneme) çöz.',
          tip: 'quiz', bankId: 'limit-kronometre', gunluk: 1
        },
        {
          id: 'mat', renk: 'kirmizi', baslik: 'Matematik · Orta/Zor 2. Banka',
          aylikHedef: 'Pegem Ezberbozan Matematik (114 test) kaynağını hoca dinlemeden günde 4 test çözerek bitir.',
          tip: 'quiz', bankId: 'mat-pegem', gunluk: 4
        },
        {
          id: 'gk', renk: 'yesil', baslik: 'Mevzuat · Video + Stratejik Tekrar',
          aylikHedef: 'Mevzuat videolarının tamamını Şubat ayı içinde 1-3-7 stratejik tekrar metoduyla bitir.',
          tip: 'topic', dersId: 'mevzuat', gunluk: 1, dilim: [0, 1],
          placeholder: 'Örn: 1739 Sayılı Milli Eğitim Temel Kanunu'
        },
        {
          id: 'egitim', renk: 'mor', baslik: 'Eğitim · Kalan Dersler & Testler',
          aylikHedef: 'Kalan tüm eğitim bilimleri derslerini Şubat ayı içinde bitirip testlerini çöz.',
          tip: 'topic', dersId: 'egitim-bilimleri', gunluk: 1,
          placeholder: 'Örn: Kalan Eğitim Konusu'
        }
      ]
    },
    {
      id: 'mart', ay: 'Mart', ayNo: 3, baslangic: '2027-03-01', bitis: '2027-03-31',
      ozet: 'Branş denemesi & çıkmış analiz ayı: Tüm derslerde branş denemesi + Eyüp Hoca + 2016 sonrası analiz.',
      kulvarlar: [
        {
          id: 'rutin-tr', renk: 'sari', baslik: 'Çıkmış Türkçe & Matematik Branş',
          aylikHedef: 'Geçmiş yılların Türkçe ve Matematik bölümlerini branş denemesi olarak çöz.',
          tip: 'exam', gunluk: 1, etiket: 'Branş denemesi'
        },
        {
          id: 'gk', renk: 'yesil', baslik: 'Coğrafya · Mevzuat Branş',
          aylikHedef: 'Coğrafya ve Mevzuat için her gün mutlaka analiz ederek 1 branş denemesi çöz.',
          tip: 'topic', dersId: 'cografya', gunluk: 1,
          placeholder: 'Örn: GK Branş Deneme Analizi #1'
        },
        {
          id: 'mat', renk: 'kirmizi', baslik: 'Matematik · Soru Çözüm Videoları',
          aylikHedef: 'Eyüp Hoca soru çözüm videolarını hocadan önce kendin çözmeye çalışarak bitir.',
          tip: 'topic', dersId: 'matematik', gunluk: 1,
          placeholder: 'Örn: Eyüp Hoca · Problemler Çözümü'
        },
        {
          id: 'egitim', renk: 'mor', baslik: 'Eğitim · 2016+ Çıkmış Analizi',
          aylikHedef: '2016 sonrasındaki tüm eğitim bilimleri sorularını analiz taktiğiyle çöz.',
          tip: 'topic', dersId: 'egitim-bilimleri', gunluk: 1,
          placeholder: 'Örn: 2018 Eğitim Bilimleri Analizi'
        }
      ]
    },
    {
      id: 'nisan', ay: 'Nisan', ayNo: 4, baslangic: '2027-04-01', bitis: '2027-04-30',
      ozet: 'Genel deneme maratonu: Her gün 1 AGS genel denemesi + analiz + Matematik çıkmışlar + Eğitim tekrar.',
      kulvarlar: [
        {
          id: 'rutin-tr', renk: 'sari', baslik: 'Günlük AGS Genel Denemesi',
          aylikHedef: 'Rutin olarak her gün mutlaka 1 adet genel deneme çöz (50+ deneme hedefi).',
          tip: 'exam', gunluk: 1, etiket: 'Genel deneme'
        },
        {
          id: 'gk', renk: 'yesil', baslik: 'Coğrafya · Mevzuat Branş',
          aylikHedef: 'Her gün analiz ederek 1 Coğrafya/Mevzuat branş denemesi çöz.',
          tip: 'topic', dersId: 'cografya', gunluk: 1,
          placeholder: 'Örn: GK Branş Analizi'
        },
        {
          id: 'mat', renk: 'kirmizi', baslik: 'Matematik · Çıkmış Sorular',
          aylikHedef: 'Matematik çıkmış sorularının tamamını konu konu çözerek bitir.',
          tip: 'topic', dersId: 'matematik', gunluk: 1,
          placeholder: 'Örn: Çıkmış Sayılar / Problemler'
        },
        {
          id: 'egitim', renk: 'mor', baslik: 'Eğitim · Tam Tekrar + 2016+ Analiz',
          aylikHedef: 'Eğitim Bilimleri derslerini 1 kez tekrar et ve 2016 sonrası çıkmışları tekrar analiz et.',
          tip: 'topic', dersId: 'egitim-bilimleri', gunluk: 1,
          placeholder: 'Örn: Eğitim Genel Tekrar'
        }
      ]
    },
    {
      id: 'mayis', ay: 'Mayıs', ayNo: 5, baslangic: '2027-05-01', bitis: '2027-05-08',
      ozet: 'Final haftası (1–8 Mayıs): Her gün 1 genel deneme + tüm derslerde genel tekrar. 8 Mayıs sınav günü.',
      kulvarlar: [
        {
          id: 'rutin-tr', renk: 'sari', baslik: 'Günlük AGS Genel Denemesi',
          aylikHedef: 'Her gün mutlaka 1 adet genel deneme çözerek 50+ deneme hedefini tamamla.',
          tip: 'exam', gunluk: 1, etiket: 'Genel deneme'
        },
        {
          id: 'gk', renk: 'yesil', baslik: 'GK · Genel Tekrar + 2 Test',
          aylikHedef: 'Coğrafya ve Mevzuat genel tekrar videolarını izleyip her konu için 2 test çöz.',
          tip: 'topic', dersId: 'mevzuat', gunluk: 1,
          placeholder: 'Örn: GK Genel Tekrar + 2 Test'
        },
        {
          id: 'mat', renk: 'kirmizi', baslik: 'Matematik · Son Genel Tekrar',
          aylikHedef: 'Hocaların matematik için hazırladığı son genel tekrar videolarını izle.',
          tip: 'topic', dersId: 'matematik', gunluk: 1,
          placeholder: 'Örn: Matematik Son Genel Tekrar'
        },
        {
          id: 'egitim', renk: 'mor', baslik: 'Eğitim · Genel Tekrar & Çıkmışlar',
          aylikHedef: 'Eğitim Bilimleri genel tekrar videolarını izle ve çıkmış soruları son kez çöz.',
          tip: 'topic', dersId: 'egitim-bilimleri', gunluk: 1,
          placeholder: 'Örn: Eğitim Son Genel Tekrar'
        }
      ]
    }
  ];

  // Ekran görüntüsü 2: Stratejik tekrar 8 adımı
  const CYCLE_STEPS = [
    { no: 1, renk: 'sari', metin: 'Konuyu detaylıca çalış ve ilk testlerini çöz (Gün 0)' },
    { no: 2, renk: 'yesil', metin: '1 gün sonra notları oku + birkaç test daha çöz' },
    { no: 3, renk: 'yesil', metin: '3 gün sonra notları oku + birkaç test daha çöz' },
    { no: 4, renk: 'yesil', metin: '7 gün sonra notları oku + birkaç test daha çöz' },
    { no: 5, renk: 'kirmizi', metin: 'Dersin tüm konuları bitince branş denemelerini devreye sok' },
    { no: 6, renk: 'kirmizi', metin: 'Derslerin çoğu bitince genel denemelerle konuları güncel tut' },
    { no: 7, renk: 'mor', metin: 'Genel denemelere eşlik eden yoğun tekrarlar yap' },
    { no: 8, renk: 'mor', metin: 'Son hafta tekrarlarıyla tüm dersleri finale ulaştır' }
  ];

  function dayDiff(fromDay, toDay) {
    const a = fromDay.split('-').map(Number);
    const b = toDay.split('-').map(Number);
    const utcA = Date.UTC(a[0], a[1] - 1, a[2]);
    const utcB = Date.UTC(b[0], b[1] - 1, b[2]);
    return Math.round((utcB - utcA) / 86400000);
  }

  PHASES.forEach(p => { p.gunSayisi = dayDiff(p.baslangic, p.bitis) + 1; });

  // Tarihe göre faz: program öncesi ilk faz, sınav sonrası son faz
  function phaseForDay(day) {
    const d = day || DEFAULT_START;
    return PHASES.find(p => d >= p.baslangic && d <= p.bitis) || (d < PHASES[0].baslangic ? PHASES[0] : PHASES[PHASES.length - 1]);
  }

  // Sınava kalan süre (sınav günü kalanGun = 0)
  function examInfo(day, examDate) {
    const ex = examDate || DEFAULT_EXAM_DATE;
    const kalanGun = dayDiff(day, ex);
    return { examDate: ex, kalanGun, kalanHafta: Math.floor(Math.max(0, kalanGun) / 7), sinavGunu: kalanGun === 0, gecti: kalanGun < 0 };
  }

  // Konu müfredatı (sıralı). Sınav takvimine göre günlere bölünür; konular data.js'te olmayan dersler için.
  // Not: ÖSYM AGS Genel Kültür konularının genel sıralamasıdır; kendi kaynağına göre düzenleyebilirsin.
  const MUFREDAT = {
    cografya: [
      'Dünya\'nın Şekli ve Hareketleri', 'Harita Bilgisi', 'Türkiye\'nin Coğrafi Konumu',
      'Türkiye\'nin Yer Şekilleri ve Jeolojisi', 'Türkiye\'nin İklimi', 'Türkiye\'nin Bitki Örtüsü ve Toprakları',
      'Türkiye\'nin Su Varlığı', 'Doğal Afetler', 'Türkiye\'de Nüfus ve Yerleşme',
      'Türkiye\'de Tarım ve Hayvancılık', 'Madenler ve Enerji Kaynakları', 'Sanayi, Ticaret, Ulaşım ve Turizm',
      'Türkiye\'nin Coğrafi Bölgeleri', 'Çevre Sorunları ve Doğal Kaynaklar'
    ],
    mevzuat: [
      'Anayasa · Genel Esaslar', 'Anayasa · Temel Hak ve Ödevler', 'Anayasa · Yasama', 'Anayasa · Yürütme',
      'Anayasa · Yargı ve Anayasa Değişikliği', '1739 Milli Eğitim Temel Kanunu', '222 İlköğretim ve Eğitim Kanunu',
      '7528 Öğretmenlik Meslek Kanunu', '657 Devlet Memurları Kanunu', '3797 MEB Teşkilat ve Görevleri'
    ]
  };

  // Müfredat konusu ↔ Eğitim Koçu alt konuları: hepsi 1-3-7 takvimine girince müfredat konusu işlenmiş sayılır
  const KOC_KARSILIK = {
    'Anayasa · Genel Esaslar': ['eb-any-genel-esaslar-ve-temel-haklar'],
    'Anayasa · Temel Hak ve Ödevler': ['eb-any-genel-esaslar-ve-temel-haklar'],
    'Anayasa · Yasama': ['eb-any-yasama-tbmm'],
    'Anayasa · Yürütme': ['eb-any-yurutme-cumhurbaskani-idare'],
    'Anayasa · Yargı ve Anayasa Değişikliği': ['eb-any-yargi-ve-anayasa-degisikligi'],
    '1739 Milli Eğitim Temel Kanunu': ['eb-k1739-amaclar-ve-temel-ilkeler', 'eb-k1739-orgun-ve-yaygin-egitim-yapisi', 'eb-k1739-ogretmenlik-bina-arac-gorevler'],
    '222 İlköğretim ve Eğitim Kanunu': ['eb-k222-kurumlar-gorevliler-ve-mecburi-cag', 'eb-k222-devam-cezalar-arsa-ve-gelirler'],
    '7528 Öğretmenlik Meslek Kanunu': ['eb-k7528-kapsam-hak-odev-ve-kariyer', 'eb-k7528-atama-disiplin-ve-gorevden-alinma', 'eb-k7528-milli-egitim-akademisi']
  };

  const norm = x => String(x || '').toLocaleLowerCase('tr').replace(/\s+/g, ' ').trim();

  const hazirKonu = (dersler, dersId, ad) => {
    const d = dersler.find(x => x.id === dersId);
    return (d && d.konular.find(k => norm(k.ad) === norm(ad))) || null;
  };

  // Elle eklenmiş konunun adı sonradan data.js'e gelen hazır konuyla aynıysa ilerleme hazır konuya taşınır. Yerinde, idempotent.
  function ozelKonulariTasi(st, dersler) {
    const yeniId = {};
    st.customTopics = st.customTopics.filter(t => {
      const k = t && hazirKonu(dersler, t.dersId, t.ad);
      if (!k) return true;
      if (st.topics[t.id] && !st.topics[k.id]) st.topics[k.id] = st.topics[t.id];
      delete st.topics[t.id];
      yeniId[t.id] = k.id;
      return false;
    });
    (st.exams || []).forEach(e => (e.items || []).forEach(i => { if (yeniId[i.konu]) i.konu = yeniId[i.konu]; }));
  }

  // Soru bankası düzeltmesi (2026-12-27): cevaplar yeni soru sırasına taşınır, biten testler doğru anahtarla yeniden puanlanır. Yerinde; bir kez çalışır.
  function bankaTasi(st, bankalar, goc) {
    if (!goc || st.settings.bankaGoc) return;
    const bul = {}, kay = new Set(goc.kay);
    bankalar.forEach(b => b.testler.forEach(t => { bul[t.id] = { b, t }; }));
    const yeniYer = (id, i) => (goc.tasi[id] ? goc.tasi[id][i] : i);
    Object.keys(st.quizzes).forEach(id => {
      const r = st.quizzes[id], x = bul[id];
      if (!r || !r.answers) return;
      if (kay.has(id)) { // eski parçalar gerçek sorularla eşlenemez: biten testin sonucu kalır, cevapları ve yarım test silinir
        if (x && r.done) r.answers = {}; else delete st.quizzes[id];
        return;
      }
      if (!x || x.b.mod === 'cozumlu') return;
      const yeni = {};
      Object.keys(r.answers).forEach(i => { const y = yeniYer(id, +i); if (y >= 0) yeni[y] = r.answers[i]; });
      r.answers = yeni;
      if (!r.done) return;
      r.dogru = r.yanlis = 0;
      x.t.sorular.forEach((s, i) => { if (s.cevap && yeni[i]) { if (yeni[i] === s.cevap) r.dogru++; else r.yanlis++; } });
      r.bos = x.t.sorular.length - r.dogru - r.yanlis;
      r.net = +(r.dogru - r.yanlis * 0.25).toFixed(2);
    });
    st.notes = st.notes.filter(n => {
      const [tur, id, i] = String((n && n.key) || '').split('|');
      if (tur !== 'q') return true;
      const x = bul[id], y = kay.has(id) || !x ? -1 : yeniYer(id, +i);
      if (y < 0) { if (kay.has(id)) { delete n.key; delete n.img; delete n.cozum; } return !!n.bilgi || !kay.has(id); }
      const s = x.t.sorular[y];
      Object.assign(n, { key: `q|${id}|${y}`, soru: `${x.t.ad} · Soru ${y + 1}`, img: s.img, cozum: s.cozum });
      if (n.dogru) n.dogru = s.cevap;
      return !!n.bilgi || !n.secilen || n.secilen !== s.cevap;
    });
    st.settings.bankaGoc = 1;
  }

  // Bir kulvarın konu tempo planı: kalan konular kalan günlere bölünür (faz bitişine göre)
  function topicPlan(k, day, st, allTopics, phase) {
    const list = MUFREDAT[k.dersId];
    if (!list) return null;
    const n = list.length, d = k.dilim || [0, 1];
    const pool = list.slice(Math.round(d[0] * n), Math.round(d[1] * n));
    const tState = (st && st.topics) || {};
    const own = allTopics.filter(t => t.ders.id === k.dersId && tState[t.konu.id]);
    const names = new Set(own.map(t => norm(t.konu.ad)));
    const kocBitti = x => !!KOC_KARSILIK[x] && KOC_KARSILIK[x].every(id => tState[id]);
    const kalan = pool.filter(x => !names.has(norm(x)) && !kocBitti(x));
    const bugunDone = own.filter(t => tState[t.konu.id].studiedOn === day).length;
    const kalanGun = Math.max(1, dayDiff(day < phase.baslangic ? phase.baslangic : day, phase.bitis) + 1);
    const hedef = kalan.length + bugunDone === 0 ? 0 : Math.max(1, Math.ceil((kalan.length + bugunDone) / kalanGun));
    return { toplam: pool.length, kalan, kalanGun, hedef, siradaki: kalan.slice(0, Math.max(0, hedef - bugunDone)) };
  }

  function findBank(quizzes, bankId) {
    return (quizzes && quizzes.bankalar || []).find(b => b.id === bankId) || null;
  }

  function bankStats(bank, st, day) {
    if (!bank) return { total: 0, doneAll: 0, doneToday: 0, nextTest: null };
    const qState = (st && st.quizzes) || {};
    let doneAll = 0, doneToday = 0, nextTest = null;
    for (const t of bank.testler) {
      const r = qState[t.id];
      if (r && r.done) {
        doneAll++;
        if (r.date === day) doneToday++;
      } else if (!nextTest) {
        nextTest = t;
      }
    }
    return { total: bank.testler.length, doneAll, doneToday, nextTest };
  }

  function studiedTopicsOnDay(st, allTopics, dersId, day) {
    const tState = (st && st.topics) || {};
    return allTopics.filter(t => t.ders.id === dersId && tState[t.konu.id] && tState[t.konu.id].studiedOn === day);
  }

  function examsOnDay(st, day) {
    return ((st && st.exams) || []).filter(e => e.tarih === day);
  }

  // Belirli bir gün için otomatik doğrulanan görev listesini üretir
  function dailyMissions(day, st, quizzes, allTopics) {
    const phase = phaseForDay(day);
    return phase.kulvarlar.map(k => {
      if (k.tip === 'quiz') {
        const bank = findBank(quizzes, k.bankId);
        const bs = bankStats(bank, st, day);
        const remaining = Math.max(0, bs.total - bs.doneAll);
        const target = remaining === 0 ? 0 : Math.min(k.gunluk, remaining + bs.doneToday);
        const done = Math.min(bs.doneToday, target);
        const completed = remaining === 0 || done >= target;
        return {
          ...k,
          target, done, completed,
          bankAd: bank ? bank.ad : k.bankId,
          bankDone: bs.doneAll, bankTotal: bs.total,
          nextTest: bs.nextTest,
          durumMetni: remaining === 0
            ? `Kaynak tamamlandı (${bs.doneAll}/${bs.total} test)`
            : `Bugün ${bs.doneToday}/${target} test · Toplam ${bs.doneAll}/${bs.total}`
        };
      }
      if (k.tip === 'quiz-pair') {
        const parts = k.hedefler.map(h => {
          const bank = findBank(quizzes, h.bankId);
          const bs = bankStats(bank, st, day);
          const remaining = Math.max(0, bs.total - bs.doneAll);
          const target = remaining === 0 ? 0 : Math.min(h.gunluk, remaining + bs.doneToday);
          const done = Math.min(bs.doneToday, target);
          return {
            ...h,
            bankAd: bank ? bank.ad : h.bankId,
            done, target, doneToday: bs.doneToday,
            bankDone: bs.doneAll, bankTotal: bs.total,
            nextTest: bs.nextTest,
            completed: remaining === 0 || done >= target
          };
        });
        const target = parts.reduce((s, p) => s + p.target, 0);
        const done = parts.reduce((s, p) => s + p.done, 0);
        const completed = parts.every(p => p.completed);
        return {
          ...k,
          parts, target, done, completed,
          durumMetni: parts.map(p => `${p.etiket}: ${p.doneToday}/${p.target}`).join(' · ')
        };
      }
      if (k.tip === 'topic') {
        const list = studiedTopicsOnDay(st, allTopics, k.dersId, day);
        const tp = topicPlan(k, day, st, allTopics, phase);
        const hedef = tp ? tp.hedef : k.gunluk;
        const done = Math.min(list.length, hedef);
        const completed = tp && tp.hedef === 0 ? true : list.length >= hedef;
        const tempo = tp ? ` · Kalan ${tp.kalan.length}/${tp.toplam} konu, ${tp.kalanGun} gün` : '';
        return {
          ...k,
          target: hedef, done, completed,
          siradaki: tp ? tp.siradaki : [],
          studiedList: list.map(x => x.konu.ad),
          durumMetni: (list.length
            ? `Bugün işlendi: ${list.map(x => x.konu.ad).join(', ')} (1-3-7 takvimine eklendi)`
            : `Bugün 0/${hedef} konu · Konuyu kaydedince 1., 3., 7. gün tekrarı otomatik açılır`) + tempo
        };
      }
      if (k.tip === 'exam') {
        const list = examsOnDay(st, day);
        const done = Math.min(list.length, k.gunluk);
        return {
          ...k,
          target: k.gunluk, done, completed: list.length >= k.gunluk,
          durumMetni: list.length
            ? `Bugün kaydedildi: ${list.map(e => e.ad).join(', ')}`
            : `Bugün 0/${k.gunluk} ${k.etiket || 'deneme'} · Toplam ${(st.exams || []).length}/${EXAM_TARGET}`
        };
      }
      return { ...k, target: 1, done: 0, completed: false, durumMetni: '' };
    });
  }

  // Aylık faz kartları için gerçek ilerleme (basit tik yerine gerçek veriden hesaplanır)
  function monthlyProgress(phase, st, quizzes, allTopics) {
    return phase.kulvarlar.map(k => {
      if (k.tip === 'quiz') {
        const bank = findBank(quizzes, k.bankId);
        const bs = bankStats(bank, st, '');
        return { ...k, done: bs.doneAll, total: bs.total, birim: 'test', gunlukNot: `Günde ${k.gunluk} test` };
      }
      if (k.tip === 'quiz-pair') {
        let done = 0, total = 0;
        const det = k.hedefler.map(h => {
          const bank = findBank(quizzes, h.bankId);
          const bs = bankStats(bank, st, '');
          done += bs.doneAll; total += bs.total;
          return `${h.etiket} ${bs.doneAll}/${bs.total}`;
        });
        return { ...k, done, total, birim: 'test', gunlukNot: det.join(' · ') };
      }
      if (k.tip === 'topic') {
        const tState = (st && st.topics) || {};
        const inDers = allTopics.filter(t => t.ders.id === k.dersId);
        const started = inDers.filter(t => tState[t.konu.id]).length;
        const finished = inDers.filter(t => tState[t.konu.id] && tState[t.konu.id].done).length;
        // Sabit müfredat dilimi olan kulvarda hedef gün sayısı değil, dilimdeki konu sayısıdır
        const tp = k.dilim && topicPlan(k, '', st, allTopics, phase);
        if (tp) return { ...k, done: tp.toplam - tp.kalan.length, total: tp.toplam, birim: 'konu', gunlukNot: `${started} konu başlandı · ${finished} konu 1-3-7 bitti` };
        return { ...k, done: started, total: Math.max(started, phase.gunSayisi), birim: 'konu', gunlukNot: `${started} konu başlandı · ${finished} konu 1-3-7 bitti` };
      }
      if (k.tip === 'exam') {
        const cnt = (st.exams || []).length;
        return { ...k, done: cnt, total: EXAM_TARGET, birim: 'deneme', gunlukNot: `Toplam ${cnt}/${EXAM_TARGET} deneme` };
      }
      return { ...k, done: 0, total: 1, birim: '', gunlukNot: '' };
    });
  }

  const api = {
    DEFAULT_START, DEFAULT_EXAM_DATE, MUFREDAT, KOC_KARSILIK, EXAM_TARGET, PHASES, CYCLE_STEPS,
    hazirKonu, ozelKonulariTasi, bankaTasi, dayDiff, phaseForDay, examInfo, topicPlan, bankStats, dailyMissions, monthlyProgress
  };
  root.AGS_PLAN = api;
  if (typeof module !== 'undefined') module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
