/* Eğitim Koçu kayıt düzeltmeleri: alt konu kimliği değişen SRS kartları ve Mevzuat konularının ders etiketi. Saf işlev; idempotent. */
(function (root) {
  'use strict';

  // Eski konu kimliği → { eskiAd, tasinan: { yanilgiId: { konu, ad } } }
  const TASIMA = {
    'oyt-ilkeler-ve-stratejiler': {
      eskiAd: 'Öğretim İlkeleri, Modeller ve Stratejiler',
      tasinan: {
        'tam-ogrenme-isbirlikli-tuzagi': { konu: 'oyt-davranisci-modeller', ad: 'Kuram–Model Şeması ve Davranışçı Modeller' },
        'programli-tam-karisikligi': { konu: 'oyt-davranisci-modeller', ad: 'Kuram–Model Şeması ve Davranışçı Modeller' },
        'gagne-urun-karisikligi': { konu: 'oyt-davranisci-modeller', ad: 'Kuram–Model Şeması ve Davranışçı Modeller' },
        'coklu-zeka-tekil-tuzagi': { konu: 'oyt-isbirlikli-ve-coklu-zeka', ad: 'İş Birlikli Öğrenme ve Çoklu Zekâ' },
        'yapilandirmaci-5e-karisikligi': { konu: 'oyt-yapilandirmaci-modeller', ad: 'Yapılandırmacılık, 5E, Proje Temelli Öğrenme ve Kolb' },
        'kolb-stilleri-karisikligi': { konu: 'oyt-yapilandirmaci-modeller', ad: 'Yapılandırmacılık, 5E, Proje Temelli Öğrenme ve Kolb' }
      }
    }
  };

  // Mevzuat derslerinin alt konu önekleri. Konu verisi tembel yüklendiği için kimlikten tanınır (test, veriyle eşleştiğini denetler).
  const MEVZUAT_KONU = /^eb-(any|k1739|k222|k7528)-/;

  const duz = (x) => x !== null && typeof x === 'object' && !Array.isArray(x);

  function yenidenAdla(kart, eskiId, yeniId, eskiAd, yeniAd) {
    if (!duz(kart)) return kart;
    const k = Object.assign({}, kart);
    if (k.id === eskiId) k.id = yeniId;
    if (typeof k.on === 'string') k.on = k.on.split('[' + eskiAd + ']').join('[' + yeniAd + ']');
    if (typeof k.etiket === 'string') k.etiket = k.etiket.split(eskiAd).join(yeniAd);
    return k;
  }

  // st: uygulama durumu (cards, ebCards, ebTopics alanları). Yerinde değiştirir, düzeltilen kayıt sayısını döndürür.
  function migrate(st, tablo) {
    if (!duz(st)) return 0;
    const tab = duz(tablo) ? tablo : TASIMA;
    let n = 0;
    if (Array.isArray(st.ebTopics)) st.ebTopics.forEach((t) => {
      if (duz(t) && MEVZUAT_KONU.test(t.id) && t.dersId !== 'mevzuat') { t.dersId = 'mevzuat'; n++; }
    });
    Object.keys(tab).forEach((eski) => {
      const t = tab[eski];
      Object.keys(t.tasinan).forEach((y) => {
        const hedef = t.tasinan[y];
        const eskiId = 'eb-y|' + eski + '|' + y;
        const yeniId = 'eb-y|' + hedef.konu + '|' + y;
        if (duz(st.ebCards) && Object.prototype.hasOwnProperty.call(st.ebCards, eskiId)) {
          if (!Object.prototype.hasOwnProperty.call(st.ebCards, yeniId)) {
            st.ebCards[yeniId] = yenidenAdla(st.ebCards[eskiId], eskiId, yeniId, t.eskiAd, hedef.ad);
            n++;
          }
          delete st.ebCards[eskiId];
        }
        if (duz(st.cards) && Object.prototype.hasOwnProperty.call(st.cards, eskiId)) {
          if (!Object.prototype.hasOwnProperty.call(st.cards, yeniId)) st.cards[yeniId] = st.cards[eskiId];
          delete st.cards[eskiId];
        }
      });
    });
    return n;
  }

  const api = { migrate, TASIMA, MEVZUAT_KONU };
  root.AGS_KOC_EB_MIGRATE = api;
  if (typeof module !== 'undefined') module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
