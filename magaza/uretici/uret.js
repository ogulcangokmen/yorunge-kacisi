// Simge, açılış ekranı ve mağaza görsellerini üretir.
// Kullanım (proje klasöründen):  node magaza/uretici/uret.js
// Gerekli: playwright (npm i -D playwright && npx playwright install chromium)
const { chromium, devices } = require('playwright');
const fs = require('fs');
const path = require('path');

const KOK = path.resolve(__dirname, '../..');
const RES = path.join(KOK, 'android/app/src/main/res');
const MAGAZA = path.join(KOK, 'magaza');

const pngBoyut = f => { const b = fs.readFileSync(f); return [b.readUInt32BE(16), b.readUInt32BE(20)]; };

(async () => {
  const tarayici = await chromium.launch();
  const sayfa = await tarayici.newPage();
  await sayfa.goto('file://' + path.join(__dirname, 'gorsel.html'));

  async function kaydet(tur, w, h, dosya) {
    const veri = await sayfa.evaluate(([t, w, h]) => { ciz(t, w, h); return document.getElementById('c').toDataURL('image/png'); }, [tur, w, h]);
    fs.mkdirSync(path.dirname(dosya), { recursive: true });
    fs.writeFileSync(dosya, Buffer.from(veri.split(',')[1], 'base64'));
  }

  // 1) Play Store görselleri
  await kaydet('simge', 512, 512, path.join(MAGAZA, 'simge-512.png'));
  await kaydet('tanitim', 1024, 500, path.join(MAGAZA, 'tanitim-1024x500.png'));

  // 2) Android uygulama simgeleri (her ekran yoğunluğu için)
  const yogunluk = { mdpi: 1, hdpi: 1.5, xhdpi: 2, xxhdpi: 3, xxxhdpi: 4 };
  for (const [ad, k] of Object.entries(yogunluk)) {
    const klasor = path.join(RES, 'mipmap-' + ad);
    await kaydet('simge', 48 * k, 48 * k, path.join(klasor, 'ic_launcher.png'));
    await kaydet('yuvarlak', 48 * k, 48 * k, path.join(klasor, 'ic_launcher_round.png'));
    await kaydet('onplan', 108 * k, 108 * k, path.join(klasor, 'ic_launcher_foreground.png'));
  }

  // 3) Açılış ekranları (mevcut boyutlar korunur)
  for (const klasor of fs.readdirSync(RES).filter(d => d.startsWith('drawable'))) {
    const f = path.join(RES, klasor, 'splash.png');
    if (!fs.existsSync(f)) continue;
    const [w, h] = pngBoyut(f);
    await kaydet('acilis', w, h, f);
  }

  // 4) Telefon ekran görüntüleri (1080x1920)
  const oyun = await tarayici.newPage({ viewport: { width: 360, height: 640 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true });
  await oyun.goto('file://' + path.join(KOK, 'www/index.html'));
  await oyun.evaluate(() => { veri.yildiz = 2480; veri.acik = 23; veri.kostumler.push('neon', 'ufo', 'golem', 'goz'); veri.secili = 'neon'; veri.ses = false; });
  const ham = path.join(MAGAZA, 'ham'); fs.mkdirSync(ham, { recursive: true });
  const cek = async (ad, bekle = 300) => { await oyun.waitForTimeout(bekle); await oyun.screenshot({ path: path.join(ham, ad + '.png') }); };
  // botlar: ekran görüntüsü sırasında gemi göktaşlarından kaçsın, enerji toplasın
  await oyun.evaluate(() => setInterval(() => {
    if (durum !== 'oyun') return; koruma = 0.05;
    document.getElementById('toast').classList.add('gizli');
    const en = toplar.filter(t => t.a > aci).sort((a, b) => a.a - b.a)[0];
    const on = engeller.filter(e => e.a > aci - 0.15).sort((a, b) => a.a - b.a)[0];
    if (on && on.serit === seritHedef && on.a - aci < 0.45) seritHedef = 1 - seritHedef;
    else if (en && en.a - aci < 0.5 && (!on || on.serit !== en.serit || on.a > en.a)) seritHedef = en.serit;
  }, 16));
  await oyun.evaluate(() => menuyeDon()); await cek('1-menu', 800);
  await oyun.evaluate(() => bolumBaslat(3)); await cek('2-oyun', 6500);
  await oyun.evaluate(() => bolumBaslat(20)); await cek('3-boss', 6000);
  await oyun.evaluate(() => bolumBaslat(25)); await cek('4-buz', 6500);
  await oyun.evaluate(() => { menuyeDon(); document.getElementById('btnKostumler').click(); }); await cek('5-kostum', 500);
  await oyun.evaluate(() => { menuyeDon(); document.getElementById('btnGunluk').click(); }); await cek('6-gunluk', 500);

  // 5) Başlıklı mağaza ekran görüntüleri
  const basliklar = {
    '1-menu': ['Tek dokunuşla', 'uzayda kaç!'],
    '2-oyun': ['Yörünge değiştir,', 'göktaşlarından kurtul'],
    '3-boss': ['Her 10 bölümde', 'yeni bir BOSS'],
    '4-buz': ['5 farklı dünya,', 'yeni zorluklar'],
    '5-kostum': ['13+ gemi kostümü', 'topla ve aç'],
    '6-gunluk': ['Her gün gel,', 'ödülleri kap!']
  };
  const cerceve = await tarayici.newPage({ viewport: { width: 1080, height: 1920 } });
  for (const [ad, [b1, b2]] of Object.entries(basliklar)) {
    const resim = 'data:image/png;base64,' + fs.readFileSync(path.join(ham, ad + '.png')).toString('base64');
    await cerceve.setContent(`<html><body style="margin:0;width:1080px;height:1920px;overflow:hidden;
      background:radial-gradient(circle at 50% 30%,#3a2a8e,#0b0820 70%);font-family:system-ui,sans-serif;color:#fff;text-align:center">
      <div style="padding-top:110px;font-size:84px;font-weight:900;line-height:1.1">${b1}<br><span style="color:#6fd3ff">${b2}</span></div>
      <img src="${resim}" style="display:block;margin:70px auto 0;width:820px;border-radius:56px;border:8px solid rgba(255,255,255,.18);box-shadow:0 30px 80px rgba(0,0,0,.6)">
      </body></html>`);
    await cerceve.screenshot({ path: path.join(MAGAZA, `ekran-${ad}.png`) });
  }

  await tarayici.close();
  console.log('Görseller üretildi.');
})();
