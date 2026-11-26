// =============================================================
//  UYGULAMA İÇİ SATIN ALMA: "Reklamları Kaldır"
//  Telefonda Google Play Billing (cordova-plugin-purchase) kullanır.
//  Tarayıcıda test modunda satın alma taklit edilir.
//
//  Play Console > Para kazanma > Ürünler > Uygulama içi ürünler kısmında
//  ürün kimliği "reklamsiz" olan, tek seferlik bir ürün oluşturmalısın.
// =============================================================

const Satin = (() => {
  const URUN_ID = 'reklamsiz';
  let urun = null;            // mağazadan gelen ürün bilgisi
  let sahipCb = () => {};     // satın alındığında çağrılır

  function sahipKontrol() {
    if (urun?.owned) sahipCb();
  }

  async function baslat() {
    const P = window.CdvPurchase;
    if (!Yerel.aktif || !P) return;
    const { store, ProductType, Platform } = P;
    store.register([{ id: URUN_ID, type: ProductType.NON_CONSUMABLE, platform: Platform.GOOGLE_PLAY }]);
    store.when()
      .approved(islem => islem.verify())
      .verified(fis => fis.finish())
      .productUpdated(() => { urun = store.get(URUN_ID, Platform.GOOGLE_PLAY); sahipKontrol(); })
      .receiptUpdated(() => { urun = store.get(URUN_ID, Platform.GOOGLE_PLAY); sahipKontrol(); });
    store.error(e => console.warn('Satın alma hatası', e));
    await store.initialize([Platform.GOOGLE_PLAY]);
    urun = store.get(URUN_ID, Platform.GOOGLE_PLAY);
    sahipKontrol();
  }

  // Ekranda gösterilecek fiyat (ör. "₺49,99"). Mağaza hazır değilse null.
  function fiyat() {
    return urun?.pricing?.price || null;
  }

  // true: satın alma başladı/başarılı, false: başarısız veya iptal
  async function satinAl() {
    if (!Yerel.aktif || !window.CdvPurchase) {
      // Tarayıcı test modu
      await new Promise(r => setTimeout(r, 600));
      sahipCb();
      return true;
    }
    const teklif = urun?.getOffer();
    if (!teklif) return false;
    const hata = await teklif.order();
    return !hata;
  }

  async function geriYukle() {
    if (!Yerel.aktif || !window.CdvPurchase) return;
    await window.CdvPurchase.store.restorePurchases();
    sahipKontrol();
  }

  return {
    baslat, fiyat, satinAl, geriYukle,
    satinAlininca(cb) { sahipCb = cb; }
  };
})();

// Cordova eklentileri "deviceready" olayından sonra hazır olur
document.addEventListener('deviceready', () => Satin.baslat(), false);
