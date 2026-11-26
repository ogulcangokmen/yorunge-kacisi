// =============================================================
//  DİL DESTEĞİ (Türkçe / English)
//  Telefonun dili Türkçe ise Türkçe, değilse İngilizce açılır.
//  Menüdeki 🌐 butonu ile değiştirilebilir.
//  Yeni metin eklerken iki dile de ekle: t('anahtar', { degisken })
// =============================================================

const METINLER = {
  tr: {
    // --- Ana menü ---
    baslik: 'YÖRÜNGE<br><span>KAÇIŞI</span>',
    menu_ipucu: 'Yörünge değiştirmek için <b>dokun</b>',
    bolum_buyuk: 'BÖLÜM',
    sonsuz_mod: '♾️ SONSUZ MOD',
    en_iyi: 'En iyi',
    btn_bolumler: 'Bölümler', btn_kostumler: 'Kostümler', btn_gunluk: 'Günlük', btn_skorlar: 'Skorlar',
    reklam_kaldir: '🚫 Reklamları kaldır',
    dil_degistir: '🌐 English',
    // --- Ekran başlıkları ---
    bolumler_baslik: 'BÖLÜMLER', kostumler_baslik: 'KOSTÜMLER', gunluk_baslik: 'GÜNLÜK ÖDÜL',
    skorlar_baslik: 'SKOR TABLOSU', premium_baslik: 'REKLAMSIZ',
    // --- Günlük ödül ---
    gunluk_ipucu: 'Her gün gir, seriyi bozma! 7. gün özel kostüm.',
    odulu_al: 'ÖDÜLÜ AL', gunluk_2kat: '▶ Reklam izle, 2 KAT al',
    gun: '{n}. Gün', altin_gemi: '🚀 Altın Gemi',
    gunluk_alindi: 'Bugünün ödülünü aldın. Yarın tekrar gel! 🌙',
    altin_acildi: '🚀 Altın Gemi kostümü açıldı!',
    // --- Skor tablosu ---
    en_yuksek_bolum: 'EN YÜKSEK BÖLÜM', sonsuz_rekor: 'SONSUZ MOD REKORU',
    kisisel_10: 'Kişisel en iyi 10 (Sonsuz Mod)',
    dunya_sonsuz: '🌍 Dünya sıralaması: Sonsuz Mod', dunya_bolum: '🌍 Dünya sıralaması: En yüksek bölüm',
    skor_yok: 'Henüz skor yok. Sonsuz Mod\'u dene!',
    dunya_tel: 'Dünya sıralaması telefondaki uygulamada çalışır.',
    dunya_ayarsiz: 'Dünya sıralaması henüz yapılandırılmadı.',
    dunya_giris: 'Google Play Games\'e giriş yapılamadı.',
    dunya_hata: 'Sıralama açılamadı: {h}',
    // --- Reklamsız ---
    premium_liste: '<li>🚫 Bölüm aralarındaki reklamlar tamamen kalkar</li><li>⭐ Hediye: <b>1000 yıldız</b></li><li>🚀 Özel kostüm: <b>Kraliyet</b></li><li>🎁 İstersen ödül için reklam izlemeye devam edebilirsin</li>',
    satin_al: 'SATIN AL', satin_al_fiyat: 'SATIN AL · {f}', geri_yukle: 'Satın alımı geri yükle',
    premium_aktif: '✓ Reklamsız sürüm aktif. Desteğin için teşekkürler! 💛',
    premium_toast: '👑 Reklamlar kaldırıldı! +1000 ★ ve Kraliyet kostümü',
    play_aciliyor: 'Google Play açılıyor…', satin_basarisiz: 'Satın alma tamamlanamadı. Lütfen tekrar dene.',
    kontrol: 'Kontrol ediliyor…', gecmis_yok: 'Bu hesapta önceki bir satın alma bulunamadı.',
    // --- Bölüm sonu ---
    dustun: 'DÜŞTÜN!', skor_buyuk: 'SKOR', en_iyi_buyuk: 'EN İYİ', yeni_rekor: '🎉 YENİ REKOR!',
    devam_reklam: '▶ Reklam izle, devam et', tekrar_dene: 'TEKRAR DENE', menu: 'Menü',
    toplanan: 'TOPLANAN', bonus: 'BONUS', iki_kat: '▶ Reklam izle, bonusu 2 KAT al', sonraki: 'SONRAKİ BÖLÜM',
    bitti_sonsuz: 'Zorluk seviyesi: {n} · Toplanan ★ {t}',
    bitti_boss: 'Boss canı: {a} / {b} · Toplanan ★ {t}',
    bitti_bolum: 'İlerleme: {a} / {b} · Toplanan ★ {t}',
    boss_yenildi: 'BOSS YENİLDİ!', bolum_tamam: 'BÖLÜM {n} TAMAM!',
    ozel_odul: '🏆 ÖZEL ÖDÜL<br>+{b} ★ boss bonusu',
    yeni_kostum: '<br>🚀 Yeni kostüm: <b>{k}</b>', hazine: '<br>💎 Hazine sandığı: +{x} ★',
    ekstra: '+{b} ★ ekstra!',
    // --- Oyun içi ---
    hud_sonsuz: '♾️ SONSUZ MOD · REKOR {r}', hud_boss: 'BÖLÜM {n} · BOSS: {b}', hud_bolum: 'BÖLÜM {n} · {d}',
    hud_skor: 'SKOR {s}', hud_bossbar: 'BOSS {a} / {b}',
    toast_sonsuz: '♾️ Ne kadar dayanabilirsin? Zorluk sürekli artar!',
    toast_boss: '⚡ Mavi enerji kürelerini topla, boss\'a vur!',
    toast_dunya: '🌌 {d}! {i}',
    ipucu0: 'Dokun ve yörünge değiştir!', ipucu1: '⚠️ Yeni: Sallanan göktaşları!',
    ipucu2: '⚠️ Yeni: Yörünge değiştiren göktaşları!', ipucu3: '⚠️ Yeni: Sis! Göktaşları geç görünür',
    ipucu4: '⚠️ Kaos: Her şey bir arada!',
    dunya_baslik: 'DÜNYA {n} · {d} · Boss: {b}',
    // --- Kostümler ---
    secili: '✓ Seçili', sec: 'Seç', acildi: '🚀 {k} açıldı!', reklam_izle_n: '▶ Reklam izle ({a}/{b})',
    reklamsiz_paket: '👑 Reklamsız paket', gun7_odul: '🎁 7. gün ödülü', boss_kilit: '👾 Bölüm {n} boss\'u',
    // --- Reklam ---
    reklam_oynatiliyor: 'Reklam oynatılıyor…',
    reklam_test: '(Tarayıcıda test modu: telefonda gerçek AdMob reklamı çıkar)',
    // --- İsimler ---
    dunya0: 'Ay Kuşağı', dunya1: 'Kızıl Çöl', dunya2: 'Buz Halkası', dunya3: 'Karanlık Nebula', dunya4: 'Kaos Çekirdeği',
    boss0: 'Göktaşı Golemi', boss1: 'Kızıl Göz', boss2: 'Buz Kraliçesi', boss3: 'Kara Delik Lordu',
    k_klasik: 'Klasik', k_neon: 'Neon', k_ufo: 'UFO', k_roket: 'Roket', k_avci: 'Avcı', k_seker: 'Şeker',
    k_hayalet: 'Hayalet', k_altin: 'Altın', k_golem: 'Golem Avcısı', k_goz: 'Kızıl Göz', k_buz: 'Buz Kristali',
    k_ufuk: 'Olay Ufku', k_kraliyet: 'Kraliyet', k_efsane: 'Efsane'
  },

  en: {
    baslik: 'ORBIT<br><span>ESCAPE</span>',
    menu_ipucu: '<b>Tap</b> to switch orbits',
    bolum_buyuk: 'LEVEL',
    sonsuz_mod: '♾️ ENDLESS MODE',
    en_iyi: 'Best',
    btn_bolumler: 'Levels', btn_kostumler: 'Skins', btn_gunluk: 'Daily', btn_skorlar: 'Scores',
    reklam_kaldir: '🚫 Remove ads',
    dil_degistir: '🌐 Türkçe',
    bolumler_baslik: 'LEVELS', kostumler_baslik: 'SKINS', gunluk_baslik: 'DAILY REWARD',
    skorlar_baslik: 'LEADERBOARD', premium_baslik: 'NO ADS',
    gunluk_ipucu: 'Come back every day and keep your streak! Day 7: special skin.',
    odulu_al: 'CLAIM', gunluk_2kat: '▶ Watch an ad, get 2X',
    gun: 'Day {n}', altin_gemi: '🚀 Golden Ship',
    gunluk_alindi: 'You claimed today\'s reward. Come back tomorrow! 🌙',
    altin_acildi: '🚀 Golden Ship skin unlocked!',
    en_yuksek_bolum: 'HIGHEST LEVEL', sonsuz_rekor: 'ENDLESS BEST',
    kisisel_10: 'Your top 10 (Endless Mode)',
    dunya_sonsuz: '🌍 World ranking: Endless Mode', dunya_bolum: '🌍 World ranking: Highest level',
    skor_yok: 'No scores yet. Try Endless Mode!',
    dunya_tel: 'World rankings work in the phone app.',
    dunya_ayarsiz: 'World rankings are not set up yet.',
    dunya_giris: 'Could not sign in to Google Play Games.',
    dunya_hata: 'Could not open rankings: {h}',
    premium_liste: '<li>🚫 No more ads between levels</li><li>⭐ Gift: <b>1000 stars</b></li><li>🚀 Exclusive skin: <b>Royal</b></li><li>🎁 You can still watch ads for rewards if you want</li>',
    satin_al: 'BUY', satin_al_fiyat: 'BUY · {f}', geri_yukle: 'Restore purchase',
    premium_aktif: '✓ Ad-free version active. Thanks for your support! 💛',
    premium_toast: '👑 Ads removed! +1000 ★ and the Royal skin',
    play_aciliyor: 'Opening Google Play…', satin_basarisiz: 'Purchase could not be completed. Please try again.',
    kontrol: 'Checking…', gecmis_yok: 'No previous purchase found on this account.',
    dustun: 'CRASHED!', skor_buyuk: 'SCORE', en_iyi_buyuk: 'BEST', yeni_rekor: '🎉 NEW RECORD!',
    devam_reklam: '▶ Watch an ad to continue', tekrar_dene: 'TRY AGAIN', menu: 'Menu',
    toplanan: 'COLLECTED', bonus: 'BONUS', iki_kat: '▶ Watch an ad, get 2X bonus', sonraki: 'NEXT LEVEL',
    bitti_sonsuz: 'Difficulty: {n} · Collected ★ {t}',
    bitti_boss: 'Boss HP: {a} / {b} · Collected ★ {t}',
    bitti_bolum: 'Progress: {a} / {b} · Collected ★ {t}',
    boss_yenildi: 'BOSS DEFEATED!', bolum_tamam: 'LEVEL {n} COMPLETE!',
    ozel_odul: '🏆 SPECIAL REWARD<br>+{b} ★ boss bonus',
    yeni_kostum: '<br>🚀 New skin: <b>{k}</b>', hazine: '<br>💎 Treasure chest: +{x} ★',
    ekstra: '+{b} ★ extra!',
    hud_sonsuz: '♾️ ENDLESS · BEST {r}', hud_boss: 'LEVEL {n} · BOSS: {b}', hud_bolum: 'LEVEL {n} · {d}',
    hud_skor: 'SCORE {s}', hud_bossbar: 'BOSS {a} / {b}',
    toast_sonsuz: '♾️ How long can you survive? It keeps getting harder!',
    toast_boss: '⚡ Collect the blue energy orbs to hit the boss!',
    toast_dunya: '🌌 {d}! {i}',
    ipucu0: 'Tap to switch orbits!', ipucu1: '⚠️ New: Wobbling asteroids!',
    ipucu2: '⚠️ New: Orbit-jumping asteroids!', ipucu3: '⚠️ New: Fog! Asteroids appear late',
    ipucu4: '⚠️ Chaos: Everything at once!',
    dunya_baslik: 'WORLD {n} · {d} · Boss: {b}',
    secili: '✓ Selected', sec: 'Select', acildi: '🚀 {k} unlocked!', reklam_izle_n: '▶ Watch ad ({a}/{b})',
    reklamsiz_paket: '👑 No-ads pack', gun7_odul: '🎁 Day 7 reward', boss_kilit: '👾 Level {n} boss',
    reklam_oynatiliyor: 'Playing ad…',
    reklam_test: '(Browser test mode: real AdMob ads appear on the phone)',
    dunya0: 'Moon Belt', dunya1: 'Crimson Desert', dunya2: 'Ice Ring', dunya3: 'Dark Nebula', dunya4: 'Chaos Core',
    boss0: 'Asteroid Golem', boss1: 'Crimson Eye', boss2: 'Ice Queen', boss3: 'Black Hole Lord',
    k_klasik: 'Classic', k_neon: 'Neon', k_ufo: 'UFO', k_roket: 'Rocket', k_avci: 'Hunter', k_seker: 'Candy',
    k_hayalet: 'Ghost', k_altin: 'Golden', k_golem: 'Golem Hunter', k_goz: 'Crimson Eye', k_buz: 'Ice Crystal',
    k_ufuk: 'Event Horizon', k_kraliyet: 'Royal', k_efsane: 'Legend'
  }
};

const Dil = (() => {
  let kod;
  try { kod = localStorage.getItem('dil'); } catch {}
  if (!METINLER[kod]) kod = (navigator.language || 'en').toLowerCase().startsWith('tr') ? 'tr' : 'en';

  // HTML'deki data-t (düz metin) ve data-th (HTML) etiketlerini doldurur
  function uygula() {
    document.documentElement.lang = kod;
    document.querySelectorAll('[data-t]').forEach(el => { el.textContent = t(el.dataset.t); });
    document.querySelectorAll('[data-th]').forEach(el => { el.innerHTML = t(el.dataset.th); });
  }

  return {
    get kod() { return kod; },
    get yerel() { return kod === 'tr' ? 'tr-TR' : 'en-US'; },
    sec(yeni) { kod = yeni; try { localStorage.setItem('dil', yeni); } catch {} uygula(); },
    degistir() { this.sec(kod === 'tr' ? 'en' : 'tr'); },
    uygula
  };
})();

// Çeviri fonksiyonu: t('bolum_tamam', { n: 5 }) -> "BÖLÜM 5 TAMAM!" / "LEVEL 5 COMPLETE!"
function t(anahtar, d = {}) {
  const m = METINLER[Dil.kod][anahtar] ?? METINLER.tr[anahtar] ?? anahtar;
  return m.replace(/\{(\w+)\}/g, (_, k) => (d[k] ?? ''));
}
const buyuk = s => s.toLocaleUpperCase(Dil.yerel);   // Türkçe "i" → "İ" doğru büyüsün
