# 🚀 Yörünge Kaçışı · Orbit Escape

Tek dokunuşlu hyper-casual uzay oyunu. Gemi gezegenin etrafında döner. Ekrana dokununca iç ve dış yörünge arasında geçiş yaparsın.

## 🎮 Özellikler

**Bölümler ve dünyalar:** Bölüm sınırı yok. Her bölümde hedef sayıda göktaşı geçince bölüm biter. Hız, sıklık ve hedef her bölümde artar. Her 10 bölüm yeni bir dünyadır ve yeni bir engel türü getirir:

| Bölümler | Dünya | Yeni zorluk |
|---|---|---|
| 1–10 | Ay Kuşağı | Normal göktaşları |
| 11–20 | Kızıl Çöl | 🟠 Sallanan göktaşları |
| 21–30 | Buz Halkası | 🔵 Yörünge değiştiren göktaşları |
| 31–40 | Karanlık Nebula | 🌫️ Sis: göktaşları geç görünür |
| 41–50+ | Kaos Çekirdeği | Hepsi bir arada, çift engeller (50'den sonra temalar döner, zorluk artmaya devam eder) |

**Bosslar (her 10. bölüm):** Mavi enerji kürelerini toplayarak boss'a vurursun.

| Bölüm | Boss | Saldırı |
|---|---|---|
| 10 | Göktaşı Golemi | Kaya fırlatır (kırmızı çizgi uyarır) |
| 20 | Kızıl Göz | Bulunduğun yörüngeyi yakar |
| 30 | Buz Kraliçesi | Yörüngede dönen buz ışınları |
| 40 | Kara Delik Lordu | Hepsi bir arada |
| 50+ | Hepsi (döngü) | Bütün saldırılar, daha hızlı ve daha güçlü |

**Özel ödüller:** Her boss'tan sonra büyük yıldız bonusu ve o boss'a özel kostüm. Kostümler bitince hazine sandığı verilir.

**Kostümler (13 adet):** Yıldızla alınanlar (Neon, UFO, Roket, Avcı), **reklam izleyerek açılanlar** (Şeker 3 reklam, Hayalet 5 reklam), günlük ödül kostümü (Altın) ve boss kostümleri (Golem Avcısı, Kızıl Göz, Buz Kristali, Olay Ufku, gökkuşağı renkli Efsane).

**Günlük ödül:** 7 günlük seri. Bir gün kaçırılırsa seri baştan başlar. 7. gün Altın Gemi kostümü verilir. Ödül reklam izlenerek 2 katına çıkar.

**Sonsuz Mod:** Bölüm yok, her 5 göktaşında zorluk artar ve dünyalar değişir. Skor = geçilen göktaşı + 3 × yıldız.

**Skor tablosu:** Cihazda kişisel en iyi 10 skor tutulur. **Google Play Games** üzerinden iki dünya sıralaması vardır: Sonsuz Mod skoru ve en yüksek bölüm.

**Reklamları kaldır (uygulama içi satın alma):** Tek seferlik satın alma. Geçiş reklamları tamamen kalkar, 1000 ★ ve "Kraliyet" kostümü hediye edilir. İsteğe bağlı ödüllü reklamlar kalır.

**Dil desteği:** Türkçe ve İngilizce. Telefonun dili Türkçeyse Türkçe, değilse İngilizce açılır. Menüdeki 🌐 butonuyla değiştirilebilir. Uygulamanın telefondaki adı da dile göre değişir: "Yörünge Kaçışı" / "Orbit Escape".

**Reklamla kazanç noktaları:**
- Ödüllü reklamlar: düşünce devam etme, bölüm bonusunu 2 katına çıkarma, günlük ödülü 2 katına çıkarma, kostüm açma
- Geçiş reklamı: her 3 bölümde bir

## 📁 Dosyalar

| Dosya | Ne işe yarar |
|---|---|
| `www/index.html` | Oyunun ekranları (menü, oyun sonu) |
| `www/game.js` | Oyunun tüm mantığı ve çizimi |
| `www/style.css` | Görünüm |
| `www/dil.js` | **Bütün metinler (Türkçe + İngilizce).** Yeni metin eklerken iki dile de ekle |
| `www/ads.js` | AdMob reklamları (**reklam kimliklerin burada**) |
| `www/satin.js` | "Reklamları kaldır" satın alması (Google Play Billing) |
| `www/skor.js` | Skor tablosu (kişisel + Google Play Games) |
| `android/.../SkorTablosuPlugin.java` | Google Play Games köprüsü |
| `android/app/src/main/res/values/games-ids.xml` | **Play Games kimliklerin burada** |
| `magaza/` | Play Store görselleri (`tr/` ve `en/`) ve **`magaza-metinleri.md`**: kopyala-yapıştır mağaza metinleri |
| `docs/` | GitHub Pages sitesi: tanıtım, **gizlilik politikası**, tarayıcı sürümü |
| `android/` | Android Studio projesi (Capacitor oluşturdu) |

## ▶️ Bilgisayarda deneme

`www/index.html` dosyasına çift tıkla, tarayıcıda açılır. Reklamlar burada "test modu" ekranı olarak görünür.

---

## 📱 Google Play'de yayınlama: adım adım

> ℹ️ Proje **Capacitor 8** kullanıyor ve **Android 16'yı (API 36)** hedefliyor. Google Play yeni uygulamalarda bunu şart koşuyor. Android Studio'nun güncel sürümünü ve **JDK 21**'i kullan (Android Studio ile birlikte gelir).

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

### 4. Simge ve mağaza görselleri (hazır ✅)
- Uygulama simgesi ve açılış ekranı Android projesine eklendi.
- Play Store'a yükleyeceğin dosyalar `magaza/` klasöründe:
  - `simge-512.png`: uygulama simgesi (512×512)
  - `tr/` ve `en/`: her dil için tanıtım görseli (1024×500) ve 6 telefon ekran görüntüsü (1080×1920)
  - `magaza-metinleri.md`: uygulama adı, kısa ve tam açıklama (İngilizce + Türkçe), kategori ve diğer alanlar
- Play Console'da varsayılan dili **English (en-US)** yap, **Türkçe**'yi çeviri olarak ekle. Böylece dünyanın her yerinde İngilizce görünür.
- Oyunu değiştirdikten sonra görselleri yeniden üretmek için: `npm i -D playwright && npx playwright install chromium && npm run gorseller`
- `capacitor.config.json` içindeki `appId` (`com.ogulcan.yorungekacisi`) **benzersiz** olmalı ve yayından sonra değiştirilemez.

### 4b. Gizlilik politikası sitesi (GitHub Pages)
1. GitHub'da repo → **Settings → Pages** sayfasına git.
2. *Source*: **Deploy from a branch**, *Branch*: **main**, klasör: **/docs** → **Save**.
3. Birkaç dakika içinde site açılır:
   - Tanıtım: `https://ogulcangokmen.github.io/yorunge-kacisi/`
   - **Gizlilik politikası** (Play Console'a bu adresi yaz): `https://ogulcangokmen.github.io/yorunge-kacisi/privacy.html` (İngilizce, Türkçe sürüme bağlantılı: `gizlilik.html`)
   - İngilizce tanıtım: `https://ogulcangokmen.github.io/yorunge-kacisi/en.html`
   - Tarayıcıda oyna: `https://ogulcangokmen.github.io/yorunge-kacisi/oyun/`
4. Destek e-postası: **yorungekacisi.destek@gmail.com**. Play Console'daki "Geliştirici iletişim bilgileri" kısmına da bunu yaz.
5. Oyunu güncelleyince web sürümünü yenilemek için `npm run web` komutunu çalıştır.

### 4c. "Reklamları kaldır" ürünü
1. Play Console → uygulaman → **Para kazanma → Ürünler → Uygulama içi ürünler** (önce bir AAB yüklemiş olman gerekir).
2. **Ürün oluştur**, ürün kimliği tam olarak **`reklamsiz`**, tek seferlik ürün. Fiyatı belirle (öneri: ₺49,99 civarı) ve **Etkinleştir**.
3. Test için: Play Console → **Lisans testi** kısmına kendi Gmail'ini ekle. Böylece ücret ödemeden test satın alma yapabilirsin.
4. Satın alma için para kazanma ayarlarında **ödeme profili** (banka bilgileri) gerekir.

### 4d. Skor tablosu (Google Play Games)
1. Play Console → **Play Games Services → Kurulum ve yönetim → Yapılandırma** → "Hayır, oyunum Google API kullanmıyor" → oluştur.
2. **Kimlik bilgisi** ekle: Android, paket adı `com.ogulcan.yorungekacisi`. SHA-1 için Play Console → *Uygulama bütünlüğü* sayfasındaki **uygulama imzalama anahtarı SHA-1**'ini kullan.
3. **Skor tabloları** bölümünde iki tablo oluştur: "Sonsuz Mod" ve "En Yüksek Bölüm" (ikisi de: yüksek skor daha iyi).
4. **Kaynakları al** düğmesi bir XML verir. Oradaki `app_id` değerini ve iki skor tablosu kimliğini `android/app/src/main/res/values/games-ids.xml` dosyasına yaz.
5. Yapılandırmayı **yayınla**. Kimlik "0" kaldıkça skor tablosu kapalı kalır, oyun yine çalışır.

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
