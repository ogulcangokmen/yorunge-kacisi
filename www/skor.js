// =============================================================
//  SKOR TABLOSU
//  - Kişisel en iyi 10 skor: her zaman çalışır (telefonda saklanır)
//  - Dünya sıralaması: Google Play Games (telefonda, yapılandırıldıysa)
// =============================================================

const Skor = (() => {
  const Tablo = Yerel.eklenti('SkorTablosu');
  const ANAHTAR = 'skorlar';

  function kisisel() {
    try { return JSON.parse(localStorage.getItem(ANAHTAR)) || []; } catch { return []; }
  }

  // Skoru kaydeder ve kaydı döner (devam edilirse silmek için)
  function ekle(skor) {
    if (skor <= 0) return null;
    const liste = kisisel();
    const kayit = { skor, tarih: new Date().toLocaleDateString('tr-TR') };
    liste.push(kayit);
    liste.sort((a, b) => b.skor - a.skor);
    const ilk10 = liste.slice(0, 10);
    try { localStorage.setItem(ANAHTAR, JSON.stringify(ilk10)); } catch {}
    return kayit;
  }

  function sil(kayit) {
    const liste = kisisel();
    const i = liste.findIndex(k => k.skor === kayit.skor && k.tarih === kayit.tarih);
    if (i >= 0) liste.splice(i, 1);
    try { localStorage.setItem(ANAHTAR, JSON.stringify(liste)); } catch {}
  }

  const enIyi = () => kisisel()[0]?.skor || 0;

  async function durum() {
    if (!Tablo) return { etkin: false, girisYapildi: false };
    try { return await Tablo.durum(); } catch { return { etkin: false, girisYapildi: false }; }
  }

  async function gonder(tablo, skor) {
    if (!Tablo) return;
    try { await Tablo.skorGonder({ tablo, skor }); } catch (e) { console.warn(e); }
  }

  // Google Play sıralama ekranını açar. Açamazsa açıklama metni döner.
  async function dunyaSiralamasi(tablo) {
    if (!Tablo) return 'Dünya sıralaması telefondaki uygulamada çalışır.';
    try {
      const d = await Tablo.durum();
      if (!d.etkin) return 'Dünya sıralaması henüz yapılandırılmadı.';
      if (!d.girisYapildi) {
        const g = await Tablo.girisYap();
        if (!g.girisYapildi) return 'Google Play Games\'e giriş yapılamadı.';
      }
      await Tablo.tabloyuGoster({ tablo });
      return null;
    } catch (e) { return 'Sıralama açılamadı: ' + (e?.message || e); }
  }

  return { kisisel, ekle, sil, enIyi, durum, gonder, dunyaSiralamasi };
})();
