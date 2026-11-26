# 📦 Yayın dosyası (AAB) oluşturma rehberi

Bu rehber, oyunu Google Play'e yüklenecek **imzalı AAB** dosyasına çevirmeyi adım adım anlatır.
Her adım Windows içindir. Mac'te farklı olan yerler ayrıca belirtildi.

> ✅ Bu proje bulutta `bundleRelease` ile test edildi ve sorunsuz derlendi. Senin yapacağın şey, dosyayı kendi anahtarınla imzalamak.

---

## Adım 1: Programları kur (bir kerelik, ~30 dk)

| Program | Nereden | Not |
|---|---|---|
| **Git** | https://git-scm.com/downloads | Kurulumda her şeyi varsayılan bırak |
| **Node.js 22 veya üstü (LTS)** | https://nodejs.org | "LTS" yazan büyük yeşil düğme |
| **Android Studio** (en güncel) | https://developer.android.com/studio | İlk açılışta "Standard" kurulumu seç, SDK'yı indirmesini bekle |

Kurulumdan sonra kontrol et (Windows'ta **PowerShell**, Mac'te **Terminal** aç):
```
git --version
node --version
```
`node --version` çıktısı **v22** veya daha büyük olmalı.

---

## Adım 2: Projeyi bilgisayarına indir

```
cd Desktop
git clone https://github.com/ogulcangokmen/yorunge-kacisi
cd yorunge-kacisi
npm install
npx cap sync android
npx cap open android
```

Son komut Android Studio'yu açar. **Sağ alttaki "Gradle sync" bitene kadar bekle** (ilk seferde 5–15 dk sürebilir, internetten parça indirir).

> `npx cap open android` Android Studio'yu bulamazsa: Android Studio'yu kendin aç → **Open** → `yorunge-kacisi/android` klasörünü seç.

---

## Adım 3: Telefonda dene (önerilir)

1. Telefonda: **Ayarlar → Telefon hakkında → Yapım numarası**'na 7 kez dokun ("Geliştirici oldunuz").
2. **Ayarlar → Sistem → Geliştirici seçenekleri → USB hata ayıklama**'yı aç.
3. Telefonu USB ile bağla, telefonda çıkan "USB hata ayıklamaya izin ver" sorusuna **İzin ver** de.
4. Android Studio'da üstte telefonunun adını gör → yeşil **▶ Run** düğmesine bas.

Oyun telefonunda açılmalı.

---

## Adım 4: Sürüm numarasını kontrol et

`android/app/build.gradle` dosyasında:
```
versionCode 1
versionName "1.0"
```
- **versionCode**: Google Play'e yüklediğin **her yeni dosyada 1 artırmalısın** (1, 2, 3…). Aynı numara ikinci kez yüklenemez.
- **versionName**: oyuncuların gördüğü sürüm adı ("1.0", "1.1"…).

İlk yükleme için olduğu gibi bırak.

---

## Adım 5: İmzalı AAB oluştur

1. Android Studio menüsü: **Build → Generate Signed App Bundle or APK…**
   (Yeni sürümlerde: **Build → Generate Signed Bundle / APK…**)
2. **Android App Bundle** seç → **Next**.
3. *Key store path* altında **Create new…** düğmesine bas ve doldur:

| Alan | Ne yazmalı |
|---|---|
| Key store path | Proje klasörünün **dışında** bir yer, ör. `Belgeler\anahtarlar\yorunge-kacisi-upload.jks` |
| Password / Confirm | Güçlü bir şifre (**not al!**) |
| Alias | `upload` |
| Key password | Aynı şifreyi kullanabilirsin |
| Validity (years) | `25` veya daha fazla |
| First and Last Name | Adın soyadın |
| Country Code (XX) | `TR` |

   Diğer alanlar boş kalabilir → **OK**.
4. "Remember passwords" kutusunu işaretleyebilirsin → **Next**.
5. **release** seç → **Create**.
6. Bitince sağ altta "Generated Signed Bundle" bildirimi çıkar → **locate** bağlantısına tıkla.
   Dosya burada olur: `android/app/release/app-release.aab` ✅

---

## Adım 6: 🔐 Anahtarı yedekle (ÇOK ÖNEMLİ)

`yorunge-kacisi-upload.jks` dosyası ve şifresi, oyununun güncellemelerini yükleyebilmenin anahtarıdır.

- Dosyayı **en az iki yere** yedekle (ör. USB bellek + Google Drive).
- Şifreyi bir şifre yöneticisine ya da güvenli bir yere yaz.
- **Asla GitHub'a yükleme**, kimseyle paylaşma. (`.gitignore` `.jks` dosyalarını zaten engelliyor.)

> İyi haber: Google Play "Play App Signing" kullanır. Asıl imza anahtarını Google saklar; senin anahtarın "yükleme anahtarı"dır. Kaybedersen Play Console'dan sıfırlama talep edebilirsin. Ama bu birkaç gün sürer, yedeklemek çok daha kolay.

---

## Adım 7: Play Console'a yükle

1. https://play.google.com/console → geliştirici hesabı aç (tek seferlik **25 $**, kimlik doğrulaması birkaç gün sürebilir).
2. **Uygulama oluştur**: Ad: `Orbit Escape: Space Dodge`, varsayılan dil: **English (United States)**, **Oyun**, **Ücretsiz**.
3. Sol menü: **Test ve yayınla → Test → Kapalı test** → yeni kanal oluştur.
4. **Yeni sürüm oluştur** → Play App Signing'i kabul et → `app-release.aab` dosyasını sürükle.
5. Test kullanıcılarını ekle (e-posta listesi). Yeni kişisel hesaplarda: **en az 12 test kullanıcısı, 14 gün boyunca**.
6. Mağaza metinleri ve görseller için: `magaza/magaza-metinleri.md` ve `magaza/` klasörü.

---

## Sonraki güncellemeler için kısa yol

Oyunda bir şey değiştirdiğinde:
```
npx cap sync android
```
→ `versionCode`'u 1 artır → Android Studio'da **Build → Generate Signed App Bundle** → aynı `.jks` dosyasını seç → **Create**.

---

## Üretime (herkese açık) çıkmadan önce yapılacaklar

- [ ] `www/ads.js`: kendi AdMob reklam kimliklerin + `testModu: false`
- [ ] `AndroidManifest.xml`: kendi AdMob **uygulama** kimliğin
- [ ] Play Console: `reklamsiz` uygulama içi ürünü oluşturuldu
- [ ] (İsteğe bağlı) `games-ids.xml`: Play Games kimlikleri
- [ ] `npx cap sync android` → `versionCode` artır → yeni AAB oluştur

---

## Sık karşılaşılan sorunlar

| Sorun | Çözüm |
|---|---|
| `npx cap` "requires Node 22" hatası | Node.js'in güncel LTS sürümünü kur, terminali kapatıp aç |
| Gradle sync "SDK location not found" | Android Studio → **File → Settings → Languages & Frameworks → Android SDK** → SDK'nın kurulu olduğundan emin ol, sonra **File → Sync Project with Gradle Files** |
| "Unsupported Java version" | **File → Settings → Build Tools → Gradle → Gradle JDK**: Android Studio'nun kendi JDK'sını (jbr-21) seç |
| Play Console: "Version code 1 has already been used" | `versionCode`'u artırıp yeniden AAB oluştur |
| Play Console: "upload key yanlış" | Bu uygulama için ilk kullandığın `.jks` dosyasıyla imzala |
