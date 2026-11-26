# 🚀 Yörünge Kaçışı

Tek dokunuşlu hyper-casual uzay oyunu. Gemi gezegenin etrafında döner. Ekrana dokununca iç ve dış yörünge arasında geçiş yaparsın. Göktaşlarından kaçıp yıldızları toplarsın, oyun giderek hızlanır.

- Geçilen her göktaşı **+1**, her yıldız **+3** puan
- Para kazanma: **ödüllü reklam** ("Reklam izle, devam et") ve **her 3 oyunda bir geçiş reklamı** (Google AdMob)

## 📁 Dosyalar

| Dosya | Ne işe yarar |
|---|---|
| `www/index.html` | Oyunun ekranları (menü, oyun sonu) |
| `www/game.js` | Oyunun tüm mantığı ve çizimi |
| `www/style.css` | Görünüm |
| `www/ads.js` | AdMob reklamları (**reklam kimliklerin burada**) |
| `android/` | Android Studio projesi (Capacitor oluşturdu) |
| `gizlilik-politikasi.html` | Google Play için gizlilik politikası şablonu |

## ▶️ Bilgisayarda deneme

`www/index.html` dosyasına çift tıkla, tarayıcıda açılır. Reklamlar burada "test modu" ekranı olarak görünür.

---

## 📱 Google Play'de yayınlama: adım adım

### 1. Bilgisayarına kur (bir kerelik)
1. **Node.js (LTS)**: https://nodejs.org
2. **Android Studio**: https://developer.android.com/studio (kurulumda "Android SDK" seçili kalsın)
3. Proje klasöründe terminal aç ve şunu çalıştır:
   ```
   npm install
   ```

### 2. Telefonda test et
```
npx cap sync android
npx cap open android
```
Android Studio açılır. Telefonunu USB ile bağla (telefonda *Geliştirici seçenekleri → USB hata ayıklama* açık olsun) ve yeşil ▶ butonuna bas.

> `www/` içindeki bir dosyayı her değiştirdiğinde önce `npx cap sync android` çalıştır.

### 3. AdMob hesabı (reklam geliri)
1. https://admob.google.com adresinde hesap aç, ödeme bilgilerini gir.
2. **Uygulama ekle** → Android → "Yörünge Kaçışı".
3. İki reklam birimi oluştur: **Ödüllü** ve **Geçiş (Interstitial)**.
4. Aldığın kimlikleri şuralara yaz:
   - `www/ads.js` → `odulluId`, `gecisId`, ve `testModu: false`
   - `android/app/src/main/AndroidManifest.xml` → `APPLICATION_ID` değeri (`~` işaretli olan uygulama kimliği)
5. ⚠️ **Kendi reklamına asla tıklama.** AdMob hesabını kapatır.

### 4. Uygulama simgesi ve adı
- Android Studio'da `app` klasörüne sağ tıkla → **New → Image Asset**. 512×512 bir simge seç.
- `capacitor.config.json` içindeki `appId` (`com.ogulcan.yorungekacisi`) **benzersiz** olmalı ve yayından sonra değiştirilemez.

### 5. Yayın dosyası (AAB) oluştur
Android Studio → **Build → Generate Signed App Bundle / APK → Android App Bundle**
- "Create new…" ile bir **anahtar deposu (keystore)** oluştur.
- 🔐 Keystore dosyasını ve şifresini **kaybetme ve kimseyle paylaşma.** (Yedekle, GitHub'a yükleme.)
- Çıktı: `app-release.aab`

### 6. Google Play Console
1. https://play.google.com/console adresinde geliştirici hesabı aç (**tek seferlik 25 $**).
2. **Uygulama oluştur** → Oyun → Ücretsiz.
3. Doldurman gerekenler:
   - Mağaza açıklaması, **en az 2 ekran görüntüsü**, 512×512 simge, 1024×500 tanıtım görseli
   - **Gizlilik politikası URL'si**: `gizlilik-politikasi.html` dosyasındaki [köşeli parantezleri] doldur ve internette yayınla (ör. GitHub Pages)
   - İçerik derecelendirme anketi, hedef kitle (13+), **"Uygulamada reklam var: Evet"**, Veri güvenliği formu (AdMob'un topladığı verileri belirt)
4. Yeni kişisel hesaplarda Google, üretime çıkmadan önce **kapalı test** istiyor: en az **12 test kullanıcısı, 14 gün boyunca**. Arkadaşlarını ekle.
5. AAB dosyasını yükle → incelemeye gönder.

---

## 💡 Daha çok kazanmak için ipuçları
- Ödüllü reklam en çok kazandıran reklam türüdür. Oyuncunun **isteyerek** izlediği yerlere koy (devam et, 2× yıldız vb.).
- Geçiş reklamını sık gösterme. Oyuncuyu kaçırır, puanların düşer.
- İlk sürümden sonra eklenebilecekler: yıldızlarla açılan **gemi kostümleri**, günlük ödül, "Reklamları kaldır" uygulama içi satın alması.
