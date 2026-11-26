// Reklam katmanı.
// Telefonda (Capacitor içinde) Google AdMob kullanır.
// Tarayıcıda test ederken sahte reklam gösterir.
//
// ÖNEMLİ: Aşağıdaki kimlikler Google'ın resmi TEST kimlikleridir.
// Yayınlamadan önce AdMob panelinden aldığın kendi kimliklerinle değiştir.
// Kendi reklamına asla kendin tıklama — hesabın kapatılabilir.

const REKLAM_AYAR = {
  odulluId: 'ca-app-pub-3940256099942544/5224354917',   // Ödüllü reklam (TEST)
  gecisId:  'ca-app-pub-3940256099942544/1033173712',   // Geçiş reklamı (TEST)
  testModu: true,                                       // Yayında false yap
  kacOyundaBirGecis: 3                                  // Her 3 oyunda bir geçiş reklamı
};

const Reklam = (() => {
  const AdMob = window.Capacitor?.Plugins?.AdMob;
  const yerel = !!(AdMob && window.Capacitor.isNativePlatform?.());
  let hazir = false;

  async function baslat() {
    if (!yerel) return;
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

  // Ödül kazanıldıysa true döner
  async function odulluGoster() {
    if (!yerel || !hazir) { await sahteReklam(); return true; }
    try {
      let odul = false;
      const dinleyici = await AdMob.addListener('onRewardedVideoAdReward', () => { odul = true; });
      await AdMob.prepareRewardVideoAd({ adId: REKLAM_AYAR.odulluId, isTesting: REKLAM_AYAR.testModu });
      await AdMob.showRewardVideoAd();
      dinleyici.remove();
      return odul;
    } catch (e) { console.warn(e); return false; }
  }

  async function gecisGoster() {
    if (!yerel || !hazir) return; // tarayıcıda kullanıcıyı yormayalım
    try {
      await AdMob.prepareInterstitial({ adId: REKLAM_AYAR.gecisId, isTesting: REKLAM_AYAR.testModu });
      await AdMob.showInterstitial();
    } catch (e) { console.warn(e); }
  }

  return { baslat, odulluGoster, gecisGoster, ayar: REKLAM_AYAR };
})();

Reklam.baslat();
