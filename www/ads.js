// =============================================================
//  Yerel (Android) eklentilere erişim + reklam katmanı
//  Telefonda (Capacitor içinde) Google AdMob kullanır.
//  Tarayıcıda test ederken sahte reklam gösterir.
// =============================================================

const Yerel = {
  aktif: !!window.Capacitor?.isNativePlatform?.(),
  // Paketleyici (bundler) kullanmadığımız için eklentilere bu şekilde ulaşıyoruz
  eklenti(ad) {
    if (!this.aktif) return null;
    const C = window.Capacitor;
    return C.Plugins?.[ad] || (C.registerPlugin ? C.registerPlugin(ad) : null);
  }
};

// ÖNEMLİ: Aşağıdaki kimlikler Google'ın resmi TEST kimlikleridir.
// Yayınlamadan önce AdMob panelinden aldığın kendi kimliklerinle değiştir.
// Kendi reklamına asla kendin tıklama, hesabın kapatılabilir.
const REKLAM_AYAR = {
  odulluId: 'ca-app-pub-3940256099942544/5224354917',   // Ödüllü reklam (TEST)
  gecisId:  'ca-app-pub-3940256099942544/1033173712',   // Geçiş reklamı (TEST)
  testModu: true,                                       // Yayında false yap
  kacOyundaBirGecis: 3                                  // Her 3 bölümde bir geçiş reklamı
};

const Reklam = (() => {
  const AdMob = Yerel.eklenti('AdMob');
  let hazir = false;
  let reklamsiz = false;   // "Reklamları kaldır" satın alındıysa true

  async function baslat() {
    if (!AdMob) return;
    try {
      await AdMob.initialize({ initializeForTesting: REKLAM_AYAR.testModu });
      hazir = true;
    } catch (e) { console.warn('AdMob başlatılamadı', e); }
  }

  function sahteReklam(sure = 1500) {
    return new Promise(res => {
      const el = document.getElementById('reklamSahte');
      el.classList.remove('gizli');
      setTimeout(() => { el.classList.add('gizli'); res(); }, sure);
    });
  }

  // İsteğe bağlı ödüllü reklam. Ödül kazanıldıysa true döner.
  async function odulluGoster() {
    if (!AdMob || !hazir) { await sahteReklam(); return true; }
    try {
      let odul = false;
      const dinleyici = await AdMob.addListener('onRewardedVideoAdReward', () => { odul = true; });
      await AdMob.prepareRewardVideoAd({ adId: REKLAM_AYAR.odulluId, isTesting: REKLAM_AYAR.testModu });
      await AdMob.showRewardVideoAd();
      dinleyici.remove();
      return odul;
    } catch (e) { console.warn(e); return false; }
  }

  // Zorunlu geçiş reklamı: reklamsız sürümde hiç gösterilmez
  async function gecisGoster() {
    if (reklamsiz || !AdMob || !hazir) return;
    try {
      await AdMob.prepareInterstitial({ adId: REKLAM_AYAR.gecisId, isTesting: REKLAM_AYAR.testModu });
      await AdMob.showInterstitial();
    } catch (e) { console.warn(e); }
  }

  return {
    baslat, odulluGoster, gecisGoster, ayar: REKLAM_AYAR,
    set reklamsiz(v) { reklamsiz = !!v; }, get reklamsiz() { return reklamsiz; }
  };
})();

Reklam.baslat();
