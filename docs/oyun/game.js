// =============================================================
//  YÖRÜNGE KAÇIŞI — tek dokunuşlu hyper-casual oyun
//  Bölümler, dünyalar, bosslar, kostümler, günlük ödüller
// =============================================================

const canvas = document.getElementById('oyun');
const ctx = canvas.getContext('2d');
const $ = id => document.getElementById(id);
const TAM = Math.PI * 2;
const rnd = (a, b) => a + Math.random() * (b - a);

// =============================================================
//  KAYIT (ilerleme telefonda saklanır)
// =============================================================
const Kayit = {
  oku(k, v) { try { const x = localStorage.getItem(k); return x === null ? v : JSON.parse(x); } catch { return v; } },
  yaz(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} }
};
const veri = Object.assign({
  acik: 1,                 // açılmış en yüksek bölüm
  yildiz: 0,               // cüzdan
  kostumler: ['klasik'],   // sahip olunan kostümler
  secili: 'klasik',
  reklam: {},              // reklamla açılan kostümlerin ilerlemesi
  gunluk: { son: null, seri: 0 },
  premium: false,          // "Reklamları kaldır" satın alındı mı
  ses: true
}, Kayit.oku('veri', {}));
const kaydet = () => Kayit.yaz('veri', veri);

// =============================================================
//  İÇERİK: dünyalar, kostümler, günlük ödüller, bosslar
// =============================================================
const DUNYALAR = [
  { ad: 'Ay Kuşağı',       bg1: '#1d1450', bg2: '#0b0820', gez1: '#b9a8ff', gez2: '#4b3bb5', tas: '#ff6b5e', yorunge: '111,211,255' },
  { ad: 'Kızıl Çöl',       bg1: '#4a1530', bg2: '#12040a', gez1: '#ffb38a', gez2: '#b5452b', tas: '#ff4d8a', yorunge: '255,179,138' },
  { ad: 'Buz Halkası',     bg1: '#0f3558', bg2: '#03101c', gez1: '#e0f8ff', gez2: '#3a8bb5', tas: '#ff6b5e', yorunge: '191,244,255' },
  { ad: 'Karanlık Nebula', bg1: '#2a0f3a', bg2: '#040106', gez1: '#7a4bb5', gez2: '#1a0a30', tas: '#ff5e9b', yorunge: '200,140,255' },
  { ad: 'Kaos Çekirdeği',  bg1: '#3d2a0a', bg2: '#0a0602', gez1: '#ffe08a', gez2: '#b57a2b', tas: '#ff4d4d', yorunge: '255,224,138' }
];

const BOSSLAR = [
  { ad: 'Göktaşı Golemi',   renk: '#b07a52' },
  { ad: 'Kızıl Göz',        renk: '#ff3355' },
  { ad: 'Buz Kraliçesi',    renk: '#8fe8ff' },
  { ad: 'Kara Delik Lordu', renk: '#9a5cff' }
];

// tur: bedava | yildiz (fiyat) | reklam (kaç reklam) | gunluk (7. gün) | boss (hangi bölüm)
const KOSTUMLER = [
  { id: 'klasik',   ad: 'Klasik',        renk: '#e8f8ff', iz: '#6fd3ff', sekil: 'ok',    tur: 'bedava' },
  { id: 'neon',     ad: 'Neon',          renk: '#7dff9b', iz: '#2bff6a', sekil: 'ok',    tur: 'yildiz', fiyat: 150 },
  { id: 'ufo',      ad: 'UFO',           renk: '#c9b6ff', iz: '#a07dff', sekil: 'ufo',   tur: 'yildiz', fiyat: 400 },
  { id: 'roket',    ad: 'Roket',         renk: '#ff8a5c', iz: '#ffcf5c', sekil: 'roket', tur: 'yildiz', fiyat: 800 },
  { id: 'avci',     ad: 'Avcı',          renk: '#9bb0c9', iz: '#e8f8ff', sekil: 'savas', tur: 'yildiz', fiyat: 1500 },
  { id: 'seker',    ad: 'Şeker',         renk: '#ff9be0', iz: '#ff5cc8', sekil: 'ok',    tur: 'reklam', reklam: 3 },
  { id: 'hayalet',  ad: 'Hayalet',       renk: '#ffffff', iz: '#bbbbff', sekil: 'ufo',   tur: 'reklam', reklam: 5 },
  { id: 'altin',    ad: 'Altın',         renk: '#ffd84d', iz: '#ffb12b', sekil: 'savas', tur: 'gunluk' },
  { id: 'golem',    ad: 'Golem Avcısı',  renk: '#d9a074', iz: '#ff6b5e', sekil: 'savas', tur: 'boss', bolum: 10 },
  { id: 'goz',      ad: 'Kızıl Göz',     renk: '#ff4d6d', iz: '#ff0040', sekil: 'roket', tur: 'boss', bolum: 20 },
  { id: 'buz',      ad: 'Buz Kristali',  renk: '#bff4ff', iz: '#6fe0ff', sekil: 'savas', tur: 'boss', bolum: 30 },
  { id: 'ufuk',     ad: 'Olay Ufku',     renk: '#2a1a4a', iz: '#b37dff', sekil: 'ufo',   tur: 'boss', bolum: 40 },
  { id: 'kraliyet', ad: 'Kraliyet',      renk: '#ffe9a8', iz: '#ffd84d', sekil: 'roket', tur: 'premium' },
  { id: 'efsane',   ad: 'Efsane',        renk: 'gokkusagi', iz: 'gokkusagi', sekil: 'savas', tur: 'boss', bolum: 50 }
];
const kostum = id => KOSTUMLER.find(k => k.id === id) || KOSTUMLER[0];

const GUNLUK = [20, 30, 50, 75, 100, 150, 'altin'];

// =============================================================
//  BÖLÜM AYARLARI — zorluk bölüm numarasından hesaplanır
// =============================================================
function bolumAyar(n, sonsuzMod = false) {
  const w = Math.floor((n - 1) / 10), idx = (n - 1) % 10, boss = !sonsuzMod && n % 10 === 0;
  const zor = w + idx / 10;            // sürekli artan zorluk
  const bs = boss ? w + 1 : 0;         // kaçıncı boss
  return {
    n, w, idx, boss, bs,
    tema: DUNYALAR[w % DUNYALAR.length],
    hiz: Math.min(3.6, 1.6 + zor * 0.22) * (boss ? 0.9 : 1),
    bosluk: Math.max(0.6, 1.35 - zor * 0.09),
    hedef: sonsuzMod ? Infinity : boss ? 5 + bs * 2 : 12 + idx * 2 + Math.min(w, 5) * 3,
    // dünyaya özgü engeller
    kayan:    w >= 1 ? Math.min(0.45, 0.15 + (w - 1) * 0.08 + idx * 0.02) : 0,
    ziplayan: w >= 2 ? Math.min(0.4, 0.15 + (w - 2) * 0.06 + idx * 0.02) : 0,
    sis:      (w === 3 || w >= 5) ? Math.max(1.0, 1.5 - idx * 0.04 - Math.max(0, w - 5) * 0.05) : 0,
    cift:     w >= 4 ? Math.min(0.35, 0.1 + (w - 4) * 0.05 + idx * 0.02) : 0,
    bossTip: boss ? w % 4 : -1
  };
}

// =============================================================
//  EKRAN
// =============================================================
let W, H, CX, CY, S, R_IC, R_DIS, GEMI, TAS;
function boyutla() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  W = window.innerWidth; H = window.innerHeight;
  canvas.width = W * dpr; canvas.height = H * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  S = Math.min(W, H * 0.8);
  CX = W / 2; CY = H * 0.56;
  R_IC = S * 0.22; R_DIS = S * 0.37;
  GEMI = S * 0.024; TAS = S * 0.032;
}
window.addEventListener('resize', boyutla);
boyutla();
const seritR = s => (s === 0 ? R_IC : R_DIS);
const konum = (a, r) => ({ x: CX + Math.cos(a) * r, y: CY + Math.sin(a) * r });
const aciFark = (x, y) => ((x - y) % TAM + TAM * 1.5) % TAM - Math.PI;

// =============================================================
//  SES (kodla üretilir, dosya gerekmez)
// =============================================================
const Ses = (() => {
  let ac = null;
  function ton(frek, sure, tip = 'sine', ses = 0.15, bitis) {
    if (!veri.ses) return;
    try {
      ac = ac || new (window.AudioContext || window.webkitAudioContext)();
      const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime;
      o.type = tip; o.frequency.setValueAtTime(frek, t);
      if (bitis) o.frequency.exponentialRampToValueAtTime(bitis, t + sure);
      g.gain.setValueAtTime(ses, t); g.gain.exponentialRampToValueAtTime(0.001, t + sure);
      o.connect(g).connect(ac.destination); o.start(t); o.stop(t + sure);
    } catch {}
  }
  const sira = (notalar, ara = 90) => notalar.forEach((f, i) => setTimeout(() => ton(f, 0.18, 'triangle', 0.12), i * ara));
  return {
    gecis: () => ton(520, 0.08, 'triangle', 0.1, 780),
    yildiz: () => { ton(880, 0.1); setTimeout(() => ton(1320, 0.15, 'sine', 0.12), 70); },
    gecti: () => ton(300, 0.05, 'sine', 0.04),
    olum: () => ton(400, 0.6, 'sawtooth', 0.18, 60),
    vurus: () => { ton(200, 0.25, 'square', 0.12, 80); ton(1200, 0.1, 'sine', 0.1); },
    uyari: () => ton(150, 0.3, 'square', 0.06),
    tamam: () => sira([523, 659, 784, 1046]),
    odul: () => sira([784, 988, 1175, 1568, 1976], 80)
  };
})();

// =============================================================
//  OYUN DURUMU
// =============================================================
let durum = 'menu';     // menu | oyun | bitti | tamam
let L = bolumAyar(veri.acik);
let aci = 0, seritHedef = 1, yaricap = 0, gecilen = 0, toplanan = 0;
let engeller = [], toplar = [], mermiler = [], isinlar = [], seritSaldiri = null, efektler = [];
let parcaciklar = [], iz = [], sonrakiDogum = 0, devamHakki = true, koruma = 0, sarsinti = 0;
let boss = null, oyunSayaci = 0, ikiKatHakki = false, sonBonus = 0;
let sonsuz = false, sonKayit = null;   // sonsuz mod ve bu turun skor kaydı
const SONSUZ_ADIM = 5;                 // sonsuz modda her 5 göktaşında zorluk artar
const sonsuzSkor = () => gecilen + toplanan * 3;

const arkaYildizlar = Array.from({ length: 90 }, () => ({ x: Math.random(), y: Math.random(), r: rnd(0.3, 1.8), f: rnd(0, 6) }));
const ILERI = Math.PI * 1.5;     // engeller ne kadar önde doğar

function tasSekli() {
  const n = 7 + Math.floor(Math.random() * 3);
  return Array.from({ length: n }, (_, i) => ({ a: (i / n) * TAM, r: rnd(0.75, 1.1) }));
}

function bolumBaslat(n) { oyunBaslat(n, false); }
function sonsuzBaslat() { oyunBaslat(1, true); }

function oyunBaslat(n, sonsuzMod) {
  sonsuz = sonsuzMod; sonKayit = null;
  L = bolumAyar(n, sonsuz);
  aci = -Math.PI / 2; seritHedef = 1; yaricap = R_DIS;
  gecilen = 0; toplanan = 0;
  engeller = []; toplar = []; mermiler = []; isinlar = []; seritSaldiri = null; efektler = [];
  parcaciklar = []; iz = [];
  sonrakiDogum = aci + 3.6;   // ilk ~2 saniye boş, oyuncu alışsın
  devamHakki = true; koruma = 0; sarsinti = 0;
  boss = L.boss ? { tip: L.bossTip, hp: L.hedef, max: L.hedef, flas: 0, saldiri: 2.5, sars: 0 } : null;
  durum = 'oyun';
  ekranGoster(null);
  $('hud').classList.remove('gizli');
  $('hudBolum').textContent = sonsuz ? '♾️ SONSUZ MOD · REKOR ' + Skor.enIyi() : L.boss ? `BÖLÜM ${n} · BOSS: ${BOSSLAR[L.bossTip].ad.toUpperCase()}` : `BÖLÜM ${n} · ${L.tema.ad.toUpperCase()}`;
  $('hudBar').classList.toggle('boss', L.boss);
  hudGuncelle();
  if (sonsuz) toast('♾️ Ne kadar dayanabilirsin? Zorluk sürekli artar!');
  else if (n === 1 || L.idx === 0 || L.boss) toast(L.boss ? '⚡ Mavi enerji kürelerini topla, boss\'a vur!' : dunyaIpucu(L.w));
}

function dunyaIpucu(w) {
  return ['Dokun ve yörünge değiştir!', '⚠️ Yeni: Sallanan göktaşları!', '⚠️ Yeni: Yörünge değiştiren göktaşları!',
          '⚠️ Yeni: Sis! Göktaşları geç görünür', '⚠️ Kaos: Her şey bir arada!'][Math.min(w, 4)];
}

function hudGuncelle() {
  if (sonsuz) {
    $('hudDolu').style.width = ((gecilen % SONSUZ_ADIM) / SONSUZ_ADIM * 100) + '%';
    $('hudYazi').textContent = `SKOR ${sonsuzSkor()}`;
    $('yildiz').textContent = toplanan;
    return;
  }
  const oran = L.boss ? boss.hp / boss.max : Math.min(1, gecilen / L.hedef);
  $('hudDolu').style.width = (oran * 100) + '%';
  $('hudYazi').textContent = L.boss ? `BOSS ${boss.hp} / ${boss.max}` : `${Math.min(gecilen, L.hedef)} / ${L.hedef}`;
  $('yildiz').textContent = toplanan;
  $('cuzdanSayi').textContent = veri.yildiz;
}

// ---------- engel üretimi ----------
function engelEkle(a, serit, tur) {
  engeller.push({ a, a0: a, serit, r: seritR(serit), tur, faz: rnd(0, 6), sayac: rnd(0.6, 1.2), T: rnd(1.0, 1.4),
                  sekil: tasSekli(), don: rnd(0, 6), gecildi: false });
}

function engelUret() {
  let b = L.bosluk * rnd(0.85, 1.15) * (L.boss ? 1.35 : 1);
  const r = Math.random();
  let tur = 'normal';
  if (r < L.kayan) tur = 'kayan';
  else if (r < L.kayan + L.ziplayan) tur = 'ziplayan';
  if (tur !== 'normal') { sonrakiDogum += 0.25; b += 0.25; }   // özel engellerin çevresine ekstra boşluk

  const a = sonrakiDogum, serit = Math.random() < 0.5 ? 0 : 1;
  engelEkle(a, serit, tur);
  let sonA = a;
  if (tur === 'normal' && Math.random() < L.cift) {       // çift engel: hızlı iki geçiş gerektirir
    engelEkle(a + 0.55, 1 - serit, 'normal'); sonA = a + 0.55; b += 0.55;
  }
  // toplanabilir: yıldız ya da (boss bölümünde) enerji küresi
  const ta = (sonA + a + b) / 2;
  if (L.boss ? Math.random() < 0.65 : Math.random() < 0.4) {
    toplar.push({ a: ta, serit: Math.random() < 0.5 ? 0 : 1, tur: L.boss ? 'enerji' : 'yildiz' });
  }
  sonrakiDogum += b;
}

// ---------- boss saldırıları ----------
function bossSaldir() {
  const liste = L.bs >= 5 ? ['mermi', 'serit', 'isin'] :
    [['mermi'], ['serit', 'serit', 'mermi'], ['isin'], ['mermi', 'serit', 'isin']][boss.tip];
  const s = liste[Math.floor(Math.random() * liste.length)];
  if (s === 'mermi') {
    const adet = L.bs >= 3 ? 2 : 1;
    for (let i = 0; i < adet; i++) mermiler.push({ a: aci + rnd(0.9, 1.5) + i * 0.9, r: S * 0.12, uyari: 0.55, v: S * (0.33 + L.bs * 0.02) });
  } else if (s === 'serit' && !seritSaldiri) {
    const serit = seritHedef;          // oyuncunun bulunduğu yörünge yanar
    seritSaldiri = { serit, uyari: 1.0, sure: 0.6 };
    // kaçış yolu temiz olsun: diğer yörüngede yakındaki engelleri kaldır
    engeller = engeller.filter(e => !(e.serit !== serit && e.a > aci - 0.2 && e.a < aci + L.hiz * 1.8 + 0.5));
    Ses.uyari();
  } else if (s === 'isin') {
    isinlar.push({ a: aci + Math.PI, serit: Math.random() < 0.5 ? 0 : 1, v: -(1.0 + L.bs * 0.15), omur: 5, yas: 0 });
  }
  boss.saldiri = Math.max(1.5, 3.4 - 0.25 * L.bs) + rnd(0, 0.6);
}

function patlat(x, y, renk, adet = 24, guc = 220) {
  for (let i = 0; i < adet; i++) {
    const t = rnd(0, TAM), v = Math.random() * guc;
    parcaciklar.push({ x, y, vx: Math.cos(t) * v, vy: Math.sin(t) * v, omur: rnd(0.6, 1.1), renk });
  }
}

// =============================================================
//  GÜNCELLEME
// =============================================================
function guncelle(dt) {
  if (durum !== 'oyun') { if (durum === 'menu') aci += dt * 0.8; return; }

  aci += L.hiz * dt;
  koruma = Math.max(0, koruma - dt);
  yaricap += (seritR(seritHedef) - yaricap) * Math.min(1, dt * 18);

  if (L.boss || gecilen < L.hedef) while (sonrakiDogum < aci + ILERI) engelUret();

  const g = konum(aci, yaricap);
  iz.push({ x: g.x, y: g.y }); if (iz.length > 14) iz.shift();
  const carp = (x, y, r) => koruma <= 0 && Math.hypot(x - g.x, y - g.y) < r;

  // göktaşları
  for (const e of engeller) {
    if (e.tur === 'kayan') e.a = e.a0 + Math.sin(performance.now() / 500 + e.faz) * 0.18;
    if (e.tur === 'ziplayan') {
      e.sayac -= dt;
      if (e.sayac <= 0 && e.a - aci > 0.9) { e.serit = 1 - e.serit; e.sayac = e.T; }   // yakındayken artık değişmez (adil olsun)
      e.r += (seritR(e.serit) - e.r) * Math.min(1, dt * 12);
    }
    const p = konum(e.a, e.r);
    if (carp(p.x, p.y, GEMI + TAS * 0.8)) return olum(g);
    if (!e.gecildi && aci > e.a0 + 0.35) {
      e.gecildi = true;
      if (!L.boss) {
        gecilen++; Ses.gecti();
        if (sonsuz) sonsuzZorluk();
        hudGuncelle();
        if (gecilen >= L.hedef) return bolumTamam();
      }
    }
  }
  engeller = engeller.filter(e => aci < e.a0 + Math.PI);

  // yıldız / enerji
  for (const t of toplar) {
    if (t.alindi) continue;
    const p = konum(t.a, seritR(t.serit));
    if (Math.hypot(p.x - g.x, p.y - g.y) < GEMI + TAS * 0.75) {
      t.alindi = true;
      if (t.tur === 'yildiz') {
        toplanan++; veri.yildiz++; Ses.yildiz(); patlat(p.x, p.y, '#ffd84d', 14, 140);
      } else {
        boss.hp--; boss.flas = 0.25; boss.sars = 10; Ses.vurus();
        efektler.push({ x1: p.x, y1: p.y, omur: 0.3 });
        patlat(CX, CY, BOSSLAR[boss.tip].renk, 18, 200);
        if (boss.hp <= 0) { hudGuncelle(); return bossYenildi(); }
      }
      hudGuncelle();
    }
  }
  toplar = toplar.filter(t => !t.alindi && aci < t.a + Math.PI);

  // boss
  if (boss) {
    boss.flas = Math.max(0, boss.flas - dt); boss.sars = Math.max(0, boss.sars - dt * 30);
    boss.saldiri -= dt; if (boss.saldiri <= 0) bossSaldir();

    for (const m of mermiler) {
      if (m.uyari > 0) { m.uyari -= dt; continue; }
      m.r += m.v * dt;
      const p = konum(m.a, m.r);
      if (carp(p.x, p.y, GEMI * 0.8 + TAS * 0.55)) return olum(g);
    }
    mermiler = mermiler.filter(m => m.r < Math.max(W, H));

    for (const s of isinlar) {
      s.yas += dt; s.a += s.v * dt;
      if (s.yas > 0.6 && koruma <= 0 && Math.abs(yaricap - seritR(s.serit)) < (R_DIS - R_IC) * 0.35 &&
          Math.abs(aciFark(aci, s.a)) < 0.18 + GEMI / yaricap) return olum(g);
    }
    isinlar = isinlar.filter(s => s.yas < s.omur);

    if (seritSaldiri) {
      if (seritSaldiri.uyari > 0) seritSaldiri.uyari -= dt;
      else {
        seritSaldiri.sure -= dt;
        if (koruma <= 0 && Math.abs(yaricap - seritR(seritSaldiri.serit)) < (R_DIS - R_IC) * 0.35) return olum(g);
        if (seritSaldiri.sure <= 0) seritSaldiri = null;
      }
    }
  }
  for (const e of efektler) e.omur -= dt;
  efektler = efektler.filter(e => e.omur > 0);
}

// Sonsuz mod: skor arttıkça bir sonraki "bölümün" zorluğuna geç (dünyalar da değişir)
function sonsuzZorluk() {
  const n = 1 + Math.floor(gecilen / SONSUZ_ADIM);
  if (n === L.n) return;
  L = bolumAyar(n, true);
  if (L.idx === 0) toast(`🌌 ${L.tema.ad}! ${dunyaIpucu(L.w)}`);
}

function parcacikGuncelle(dt) {
  for (const p of parcaciklar) { p.x += p.vx * dt; p.y += p.vy * dt; p.vx *= 0.96; p.vy *= 0.96; p.omur -= dt; }
  parcaciklar = parcaciklar.filter(p => p.omur > 0);
  sarsinti = Math.max(0, sarsinti - dt * 30);
}

// =============================================================
//  BÖLÜM SONU
// =============================================================
function olum(g) {
  durum = 'bitti'; oyunSayaci++;
  Ses.olum(); patlat(g.x, g.y, renkCoz(kostum(veri.secili).iz, 0), 40, 320); sarsinti = 14;
  try { navigator.vibrate?.(200); } catch {}
  kaydet();
  let yeniRekor = false, skor = 0;
  if (sonsuz) {
    skor = sonsuzSkor();
    yeniRekor = skor > Skor.enIyi();
    sonKayit = Skor.ekle(skor);
    Skor.gonder('sonsuz', skor);
  }
  const bu = L.n;
  setTimeout(() => {
    if (durum !== 'bitti' || L.n !== bu) return;   // bu arada başka bölüm başladıysa gösterme
    $('sonsuzSonuc').classList.toggle('gizli', !sonsuz);
    $('yeniRekor').classList.toggle('gizli', !yeniRekor);
    $('sonSkor').textContent = skor; $('sonRekor').textContent = Skor.enIyi();
    $('bittiBilgi').textContent = sonsuz
      ? `Zorluk seviyesi: ${L.n} · Toplanan ★ ${toplanan}`
      : L.boss
      ? `Boss canı: ${boss.hp} / ${boss.max} · Toplanan ★ ${toplanan}`
      : `İlerleme: ${gecilen} / ${L.hedef} · Toplanan ★ ${toplanan}`;
    $('devam').classList.toggle('gizli', !devamHakki);
    $('hud').classList.add('gizli');
    ekranGoster('bitti');
  }, 700);
}

function bolumTamam(ozelYazi) {
  durum = 'tamam'; oyunSayaci++;
  sonBonus = 10 + L.n * 2 + (L.boss ? 100 * L.bs : 0);
  veri.yildiz += sonBonus;
  veri.acik = Math.max(veri.acik, L.n + 1);
  kaydet();
  Skor.gonder('bolum', veri.acik - 1);   // dünya sıralaması: en yüksek tamamlanan bölüm
  ikiKatHakki = true;
  Ses.tamam();
  for (let i = 0; i < 5; i++) setTimeout(() => patlat(rnd(W * 0.2, W * 0.8), rnd(H * 0.2, H * 0.6), ['#ffd84d', '#6fd3ff', '#ff6bb5', '#7dff9b'][i % 4], 30, 260), i * 150);
  const bu = L.n;
  setTimeout(() => {
    if (durum !== 'tamam' || L.n !== bu) return;
    $('tamamBaslik').textContent = L.boss ? 'BOSS YENİLDİ!' : `BÖLÜM ${L.n} TAMAM!`;
    $('tamamTopla').textContent = toplanan;
    $('tamamBonus').textContent = sonBonus;
    $('ozelOdul').classList.toggle('gizli', !ozelYazi);
    $('ozelOdul').innerHTML = ozelYazi || '';
    $('ikiKat').classList.remove('gizli');
    $('hud').classList.add('gizli');
    ekranGoster('tamam');
    if (ozelYazi) Ses.odul();
  }, 900);
}

// Her 10 bölümde bir: özel ödül
function bossYenildi() {
  patlat(CX, CY, BOSSLAR[boss.tip].renk, 80, 420); patlat(CX, CY, '#ffffff', 40, 300); sarsinti = 20;
  const k = KOSTUMLER.find(k => k.tur === 'boss' && k.bolum === L.n);
  let yazi = `🏆 ÖZEL ÖDÜL<br>+${100 * L.bs} ★ boss bonusu`;
  if (k && !veri.kostumler.includes(k.id)) {
    veri.kostumler.push(k.id);
    yazi += `<br>🚀 Yeni kostüm: <b>${k.ad}</b>`;
  } else {
    const ekstra = 250 * L.bs; veri.yildiz += ekstra;
    yazi += `<br>💎 Hazine sandığı: +${ekstra} ★`;
  }
  bolumTamam(yazi);
}

// =============================================================
//  ÇİZİM
// =============================================================
function renkCoz(r, t) { return r === 'gokkusagi' ? `hsl(${(t * 0.15) % 360}, 90%, 65%)` : r; }

function gemiCiz(c, x, y, s, yon, k, t) {
  c.save(); c.translate(x, y); c.rotate(yon);
  c.shadowColor = renkCoz(k.iz, t); c.shadowBlur = s * 0.8;
  c.fillStyle = renkCoz(k.renk, t);
  c.beginPath();
  if (k.sekil === 'ok') {
    c.moveTo(s, 0); c.lineTo(-s * 0.8, -s * 0.75); c.lineTo(-s * 0.4, 0); c.lineTo(-s * 0.8, s * 0.75);
  } else if (k.sekil === 'ufo') {
    c.ellipse(0, 0, s * 1.1, s * 0.45, 0, 0, TAM);
  } else if (k.sekil === 'roket') {
    c.moveTo(s * 1.1, 0); c.quadraticCurveTo(s * 0.5, -s * 0.5, -s * 0.6, -s * 0.38);
    c.lineTo(-s * 0.95, -s * 0.8); c.lineTo(-s * 0.75, 0); c.lineTo(-s * 0.95, s * 0.8);
    c.lineTo(-s * 0.6, s * 0.38); c.quadraticCurveTo(s * 0.5, s * 0.5, s * 1.1, 0);
  } else { // savas
    const p = [[1.1, 0], [0.1, -0.22], [-0.45, -0.95], [-0.7, -0.95], [-0.5, -0.22], [-0.85, -0.22]];
    p.forEach(([a, b], i) => i ? c.lineTo(a * s, b * s) : c.moveTo(a * s, b * s));
    for (let i = p.length - 1; i > 0; i--) c.lineTo(p[i][0] * s, -p[i][1] * s);
  }
  c.closePath(); c.fill();
  c.shadowBlur = 0;
  if (k.sekil === 'ufo') {
    c.fillStyle = 'rgba(160,230,255,0.85)'; c.beginPath(); c.arc(0, 0, s * 0.42, 0, TAM); c.fill();
  } else if (k.sekil === 'roket') {
    c.fillStyle = '#6fd3ff'; c.beginPath(); c.arc(s * 0.25, 0, s * 0.2, 0, TAM); c.fill();
  } else if (k.sekil === 'savas') {
    c.fillStyle = 'rgba(11,8,32,0.6)'; c.beginPath(); c.ellipse(s * 0.25, 0, s * 0.28, s * 0.1, 0, 0, TAM); c.fill();
  }
  c.restore();
}

function tasCiz(x, y, r, sekil, don, renk) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(don);
  ctx.fillStyle = renk; ctx.shadowColor = renk; ctx.shadowBlur = 14;
  ctx.beginPath();
  sekil.forEach((n, i) => { const px = Math.cos(n.a) * r * n.r, py = Math.sin(n.a) * r * n.r; i ? ctx.lineTo(px, py) : ctx.moveTo(px, py); });
  ctx.closePath(); ctx.fill();
  ctx.shadowBlur = 0; ctx.fillStyle = 'rgba(0,0,0,0.25)';
  ctx.beginPath(); ctx.arc(r * 0.25, -r * 0.2, r * 0.22, 0, TAM); ctx.fill();
  ctx.restore();
}

function yildizCiz(x, y, r, don) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(don);
  ctx.fillStyle = '#ffd84d'; ctx.shadowColor = '#ffd84d'; ctx.shadowBlur = 16;
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const rr = i % 2 ? r * 0.45 : r, a = (i / 10) * TAM - Math.PI / 2;
    i ? ctx.lineTo(Math.cos(a) * rr, Math.sin(a) * rr) : ctx.moveTo(Math.cos(a) * rr, Math.sin(a) * rr);
  }
  ctx.closePath(); ctx.fill(); ctx.restore();
}

function enerjiCiz(x, y, r, t) {
  const n = 1 + Math.sin(t * 0.01) * 0.15;
  ctx.save();
  ctx.shadowColor = '#4dc3ff'; ctx.shadowBlur = 24;
  const g = ctx.createRadialGradient(x, y, 0, x, y, r * n);
  g.addColorStop(0, '#ffffff'); g.addColorStop(0.4, '#7fe0ff'); g.addColorStop(1, 'rgba(40,140,255,0.2)');
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r * n, 0, TAM); ctx.fill();
  ctx.restore();
}

function gezegenCiz(tema) {
  const pr = S * 0.11;
  ctx.shadowColor = tema.gez1; ctx.shadowBlur = 40;
  const pg = ctx.createRadialGradient(CX - pr * 0.4, CY - pr * 0.4, pr * 0.1, CX, CY, pr);
  pg.addColorStop(0, tema.gez1); pg.addColorStop(1, tema.gez2);
  ctx.fillStyle = pg; ctx.beginPath(); ctx.arc(CX, CY, pr, 0, TAM); ctx.fill();
  ctx.shadowBlur = 0;
  ctx.strokeStyle = 'rgba(255,255,255,0.25)'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.ellipse(CX, CY, pr * 1.6, pr * 0.35, -0.3, 0, TAM); ctx.stroke();
}

function goz(x, y, r, bak) {
  ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(x, y, r, 0, TAM); ctx.fill();
  ctx.fillStyle = '#e0002a';
  ctx.beginPath(); ctx.arc(x + Math.cos(bak) * r * 0.4, y + Math.sin(bak) * r * 0.4, r * 0.5, 0, TAM); ctx.fill();
}

const golemSekli = tasSekli();
function bossCiz(t) {
  const b = BOSSLAR[boss.tip];
  const pr = S * 0.12 * (1 + boss.flas * 0.6);
  const x = CX + (Math.random() - 0.5) * boss.sars, y = CY + (Math.random() - 0.5) * boss.sars;
  const bak = aci;   // boss oyuncuya bakar
  ctx.save();
  ctx.shadowColor = b.renk; ctx.shadowBlur = 50 + Math.sin(t * 0.005) * 15;
  if (boss.tip === 0) {            // Göktaşı Golemi
    ctx.save(); ctx.translate(x, y); ctx.rotate(t * 0.0005);
    ctx.fillStyle = b.renk; ctx.beginPath();
    golemSekli.forEach((n, i) => { const px = Math.cos(n.a) * pr * n.r * 1.1, py = Math.sin(n.a) * pr * n.r * 1.1; i ? ctx.lineTo(px, py) : ctx.moveTo(px, py); });
    ctx.closePath(); ctx.fill(); ctx.restore();
    ctx.shadowBlur = 0;
    goz(x - pr * 0.35, y - pr * 0.1, pr * 0.22, bak); goz(x + pr * 0.35, y - pr * 0.1, pr * 0.22, bak);
    ctx.strokeStyle = '#3a2210'; ctx.lineWidth = pr * 0.1;
    ctx.beginPath(); ctx.moveTo(x - pr * 0.6, y - pr * 0.45); ctx.lineTo(x - pr * 0.15, y - pr * 0.3);
    ctx.moveTo(x + pr * 0.6, y - pr * 0.45); ctx.lineTo(x + pr * 0.15, y - pr * 0.3); ctx.stroke();
  } else if (boss.tip === 1) {     // Kızıl Göz
    const g = ctx.createRadialGradient(x, y, pr * 0.2, x, y, pr);
    g.addColorStop(0, '#fff0f0'); g.addColorStop(1, '#ffb3c0');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, pr, 0, TAM); ctx.fill();
    ctx.shadowBlur = 0;
    const ix = x + Math.cos(bak) * pr * 0.4, iy = y + Math.sin(bak) * pr * 0.4;
    ctx.fillStyle = b.renk; ctx.beginPath(); ctx.arc(ix, iy, pr * 0.45, 0, TAM); ctx.fill();
    ctx.fillStyle = '#000'; ctx.beginPath(); ctx.arc(ix, iy, pr * 0.2, 0, TAM); ctx.fill();
  } else if (boss.tip === 2) {     // Buz Kraliçesi
    ctx.save(); ctx.translate(x, y); ctx.rotate(t * 0.0008);
    ctx.fillStyle = '#d8f8ff';
    for (let i = 0; i < 6; i++) {
      ctx.rotate(TAM / 6); ctx.beginPath();
      ctx.moveTo(pr * 0.5, -pr * 0.2); ctx.lineTo(pr * 1.35, 0); ctx.lineTo(pr * 0.5, pr * 0.2); ctx.fill();
    }
    const g = ctx.createRadialGradient(0, 0, 0, 0, 0, pr * 0.8);
    g.addColorStop(0, '#ffffff'); g.addColorStop(1, b.renk);
    ctx.fillStyle = g; ctx.beginPath();
    for (let i = 0; i < 6; i++) ctx.lineTo(Math.cos(i * TAM / 6) * pr * 0.8, Math.sin(i * TAM / 6) * pr * 0.8);
    ctx.closePath(); ctx.fill(); ctx.restore();
    ctx.shadowBlur = 0;
    goz(x - pr * 0.28, y, pr * 0.16, bak); goz(x + pr * 0.28, y, pr * 0.16, bak);
  } else {                         // Kara Delik Lordu
    ctx.save(); ctx.translate(x, y);
    for (let i = 0; i < 3; i++) {
      ctx.rotate(t * 0.001 * (i + 1));
      ctx.strokeStyle = `rgba(154,92,255,${0.7 - i * 0.2})`; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.ellipse(0, 0, pr * (1.3 + i * 0.25), pr * (0.45 + i * 0.1), 0, 0, TAM * 0.75); ctx.stroke();
    }
    ctx.restore();
    ctx.fillStyle = '#000'; ctx.beginPath(); ctx.arc(x, y, pr * 0.85, 0, TAM); ctx.fill();
    ctx.shadowBlur = 0;
    goz(x - pr * 0.3, y - pr * 0.05, pr * 0.15, bak); goz(x + pr * 0.3, y - pr * 0.05, pr * 0.15, bak);
  }
  ctx.restore();
}

function ciz(t) {
  const tema = L.tema;
  ctx.save();
  if (sarsinti > 0) ctx.translate((Math.random() - 0.5) * sarsinti, (Math.random() - 0.5) * sarsinti);

  // arka plan
  const bg = ctx.createRadialGradient(CX, CY, 0, CX, CY, Math.max(W, H));
  bg.addColorStop(0, tema.bg1); bg.addColorStop(1, tema.bg2);
  ctx.fillStyle = bg; ctx.fillRect(-20, -20, W + 40, H + 40);
  ctx.fillStyle = '#fff';
  for (const s of arkaYildizlar) {
    ctx.globalAlpha = 0.4 + 0.6 * Math.abs(Math.sin(t * 0.001 + s.f));
    ctx.beginPath(); ctx.arc(s.x * W, s.y * H, s.r, 0, TAM); ctx.fill();
  }
  ctx.globalAlpha = 1;

  // yörüngeler (+ boss yörünge saldırısı)
  ctx.setLineDash([4, 10]); ctx.lineWidth = 2; ctx.strokeStyle = `rgba(${tema.yorunge},0.28)`;
  for (const r of [R_IC, R_DIS]) { ctx.beginPath(); ctx.arc(CX, CY, r, 0, TAM); ctx.stroke(); }
  ctx.setLineDash([]);
  if (seritSaldiri && durum === 'oyun') {
    const r = seritR(seritSaldiri.serit);
    const uyari = seritSaldiri.uyari > 0;
    ctx.strokeStyle = uyari ? `rgba(255,60,80,${0.3 + 0.4 * Math.abs(Math.sin(t * 0.02))})` : '#ff3355';
    ctx.lineWidth = uyari ? 6 : TAS * 1.2;
    ctx.shadowColor = '#ff3355'; ctx.shadowBlur = uyari ? 0 : 30;
    ctx.beginPath(); ctx.arc(CX, CY, r, 0, TAM); ctx.stroke(); ctx.shadowBlur = 0;
  }

  // merkez: gezegen ya da boss
  if (boss && durum !== 'menu' && boss.hp > 0) bossCiz(t);
  else gezegenCiz(tema);

  if (durum !== 'menu') {
    // sis: göktaşları yalnızca yakındayken görünür
    const gorunurluk = uzak => L.sis
      ? Math.max(0, Math.min(1, (L.sis - uzak) / 0.3))
      : Math.max(0, Math.min(1, (ILERI - uzak) / 0.8));

    for (const o of toplar) {
      const p = konum(o.a, seritR(o.serit));
      ctx.globalAlpha = gorunurluk(o.a - aci);
      if (o.tur === 'yildiz') yildizCiz(p.x, p.y, TAS * 0.6, t * 0.003); else enerjiCiz(p.x, p.y, TAS * 0.65, t);
    }
    for (const e of engeller) {
      const uzak = e.a - aci;
      ctx.globalAlpha = gorunurluk(uzak);
      // yörünge değiştirmek üzere olan göktaşı: hayaletini göster
      if (e.tur === 'ziplayan' && e.sayac < 0.35 && uzak > 0.9) {
        const hp = konum(e.a, seritR(1 - e.serit));
        ctx.globalAlpha *= 0.35; tasCiz(hp.x, hp.y, TAS, e.sekil, e.don, '#4dd8ff'); ctx.globalAlpha = gorunurluk(uzak);
      }
      const p = konum(e.a, e.r);
      tasCiz(p.x, p.y, TAS * (e.tur === 'kayan' ? 0.9 : 1), e.sekil, e.don + t * 0.002,
             e.tur === 'ziplayan' ? '#4dd8ff' : e.tur === 'kayan' ? '#ff9b4d' : tema.tas);
    }
    ctx.globalAlpha = 1;

    // boss mermileri
    for (const m of mermiler) {
      if (m.uyari > 0) {
        ctx.strokeStyle = `rgba(255,80,80,${0.25 + 0.35 * Math.abs(Math.sin(t * 0.03))})`; ctx.lineWidth = TAS * 1.1;
        const a = konum(m.a, S * 0.12), b = konum(m.a, Math.max(W, H));
        ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
      } else {
        const p = konum(m.a, m.r);
        tasCiz(p.x, p.y, TAS * 0.65, golemSekli, t * 0.01, boss ? BOSSLAR[boss.tip].renk : '#f55');
      }
    }
    // dönen buz ışınları
    for (const s of isinlar) {
      ctx.globalAlpha = s.yas < 0.6 ? 0.35 : Math.min(1, (s.omur - s.yas) * 2);
      ctx.strokeStyle = '#bff4ff'; ctx.lineWidth = TAS * 1.1; ctx.lineCap = 'round';
      ctx.shadowColor = '#6fe0ff'; ctx.shadowBlur = 25;
      ctx.beginPath(); ctx.arc(CX, CY, seritR(s.serit), s.a - 0.18, s.a + 0.18); ctx.stroke();
      ctx.shadowBlur = 0; ctx.lineCap = 'butt';
    }
    ctx.globalAlpha = 1;
    // boss'a vuruş ışını
    for (const e of efektler) {
      ctx.strokeStyle = `rgba(127,224,255,${e.omur * 3})`; ctx.lineWidth = 6;
      ctx.beginPath(); ctx.moveTo(e.x1, e.y1); ctx.lineTo(CX, CY); ctx.stroke();
    }
  }

  // gemi
  if (durum !== 'bitti') {
    const k = kostum(veri.secili);
    const izRenk = renkCoz(k.iz, t);
    for (let i = 0; i < iz.length; i++) {
      ctx.globalAlpha = (i / iz.length) * 0.5; ctx.fillStyle = izRenk;
      ctx.beginPath(); ctx.arc(iz[i].x, iz[i].y, GEMI * 0.5 * (i / iz.length), 0, TAM); ctx.fill();
    }
    ctx.globalAlpha = (koruma > 0 && Math.floor(t / 100) % 2) ? 0.3 : 1;
    const p = konum(aci, durum === 'menu' ? R_DIS : yaricap);
    gemiCiz(ctx, p.x, p.y, GEMI, aci + Math.PI / 2, k, t);
    ctx.globalAlpha = 1;
  }

  for (const p of parcaciklar) {
    ctx.globalAlpha = Math.min(1, p.omur * 2); ctx.fillStyle = p.renk;
    ctx.fillRect(p.x - 2, p.y - 2, 4, 4);
  }
  ctx.globalAlpha = 1;

  // sis efekti: kenarlar kararır
  if (L.sis && durum !== 'menu') {
    const v = ctx.createRadialGradient(CX, CY, R_DIS * 0.6, CX, CY, Math.max(W, H) * 0.7);
    v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(0,0,0,0.7)');
    ctx.fillStyle = v; ctx.fillRect(0, 0, W, H);
  }
  ctx.restore();
}

// =============================================================
//  ANA DÖNGÜ
// =============================================================
let onceki = performance.now(), duraklat = false;
function dongu(t) {
  const dt = Math.min(0.033, (t - onceki) / 1000); onceki = t;
  if (!duraklat) { guncelle(dt); parcacikGuncelle(dt); }
  ciz(t);
  requestAnimationFrame(dongu);
}
document.addEventListener('visibilitychange', () => { duraklat = document.hidden; onceki = performance.now(); });

// =============================================================
//  KONTROLLER
// =============================================================
function dokun(e) {
  if (durum !== 'oyun') return;
  e.preventDefault();
  seritHedef = 1 - seritHedef;
  Ses.gecis();
}
canvas.addEventListener('pointerdown', dokun);
window.addEventListener('keydown', e => { if (e.code === 'Space' || e.code === 'ArrowUp') dokun(e); });

// =============================================================
//  ARAYÜZ: ekranlar, menüler
// =============================================================
const EKRANLAR = ['menu', 'bolumler', 'kostumler', 'gunluk', 'skorlar', 'premium', 'bitti', 'tamam'];
function ekranGoster(ad) {
  EKRANLAR.forEach(e => $(e).classList.toggle('gizli', e !== ad));
  $('cuzdan').classList.toggle('gizli', !ad);   // oyun sırasında cüzdan gizli
  $('cuzdanSayi').textContent = veri.yildiz;
}

let toastZaman;
function toast(yazi) {
  const el = $('toast'); el.textContent = yazi; el.classList.remove('gizli');
  clearTimeout(toastZaman); toastZaman = setTimeout(() => el.classList.add('gizli'), 2600);
}

function menuyeDon() {
  durum = 'menu'; boss = null; sonsuz = false;
  engeller = []; toplar = []; mermiler = []; isinlar = []; seritSaldiri = null; iz = [];
  L = bolumAyar(veri.acik);
  $('hud').classList.add('gizli');
  $('menuBolum').textContent = veri.acik;
  $('menuRekor').textContent = Skor.enIyi();
  $('btnPremium').classList.toggle('gizli', veri.premium);
  $('gunlukNokta').classList.toggle('gizli', !gunlukDurum().alinabilir);
  ekranGoster('menu');
}

// ---------- Bölüm haritası ----------
function bolumleriCiz() {
  const liste = $('bolumListe'); liste.innerHTML = '';
  const son = Math.max(20, Math.ceil((veri.acik + 1) / 10) * 10);
  for (let d = 0; d < son / 10; d++) {
    const tema = DUNYALAR[d % DUNYALAR.length];
    const div = document.createElement('div'); div.className = 'dunya';
    div.innerHTML = `<h3>DÜNYA ${d + 1} · ${tema.ad} — Boss: ${BOSSLAR[d % 4].ad}</h3><div class="izgara5"></div>`;
    const iz5 = div.querySelector('.izgara5');
    for (let n = d * 10 + 1; n <= d * 10 + 10; n++) {
      const b = document.createElement('button');
      const kilit = n > veri.acik;
      b.className = 'bolumBtn' + (kilit ? ' kilit' : n % 10 === 0 ? ' boss' : n < veri.acik ? ' gecti' : '');
      b.innerHTML = kilit ? '🔒' : n % 10 === 0 ? `👾<br>${n}` : n;
      b.disabled = kilit;
      b.onclick = () => bolumBaslat(n);
      iz5.appendChild(b);
    }
    liste.appendChild(div);
  }
}

// ---------- Kostümler ----------
function kostumleriCiz() {
  const liste = $('kostumListe'); liste.innerHTML = '';
  for (const k of KOSTUMLER) {
    const sahip = veri.kostumler.includes(k.id);
    const kart = document.createElement('div');
    kart.className = 'kart' + (veri.secili === k.id ? ' secili' : '');
    const cv = document.createElement('canvas'); cv.width = 160; cv.height = 160;
    gemiCiz(cv.getContext('2d'), 80, 80, 40, -Math.PI / 4, k, 0);
    const ad = document.createElement('b'); ad.textContent = k.ad;
    const btn = document.createElement('button'); btn.className = 'btn';

    if (sahip) {
      const secili = veri.secili === k.id;
      btn.textContent = secili ? '✓ Seçili' : 'Seç';
      btn.classList.add(secili ? 'ikincil' : 'ana');
      btn.onclick = () => { veri.secili = k.id; kaydet(); kostumleriCiz(); };
    } else if (k.tur === 'yildiz') {
      btn.textContent = `★ ${k.fiyat}`; btn.classList.add('ana');
      btn.disabled = veri.yildiz < k.fiyat;
      btn.onclick = () => {
        if (veri.yildiz < k.fiyat) return;
        veri.yildiz -= k.fiyat; veri.kostumler.push(k.id); veri.secili = k.id; kaydet();
        Ses.odul(); toast(`🚀 ${k.ad} açıldı!`); kostumleriCiz(); $('cuzdanSayi').textContent = veri.yildiz;
      };
    } else if (k.tur === 'reklam') {
      const izlenen = veri.reklam[k.id] || 0;
      btn.textContent = `▶ Reklam izle (${izlenen}/${k.reklam})`; btn.classList.add('reklam');
      btn.onclick = async () => {
        btn.disabled = true;
        if (await Reklam.odulluGoster()) {
          veri.reklam[k.id] = (veri.reklam[k.id] || 0) + 1;
          if (veri.reklam[k.id] >= k.reklam) { veri.kostumler.push(k.id); veri.secili = k.id; Ses.odul(); toast(`🚀 ${k.ad} açıldı!`); }
          kaydet();
        }
        kostumleriCiz();
      };
    } else if (k.tur === 'premium') {
      btn.textContent = '👑 Reklamsız paket'; btn.classList.add('reklam');
      btn.onclick = premiumGoster;
    } else if (k.tur === 'gunluk') {
      btn.textContent = '🎁 7. gün ödülü'; btn.classList.add('ikincil'); btn.disabled = true;
    } else {
      btn.textContent = `👾 Bölüm ${k.bolum} boss'u`; btn.classList.add('ikincil'); btn.disabled = true;
    }
    kart.append(cv, ad, btn);
    liste.appendChild(kart);
  }
}

// ---------- Günlük ödül ----------
const tarih = d => `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
function gunlukDurum() {
  const bugun = tarih(new Date()), dun = tarih(new Date(Date.now() - 864e5));
  const g = veri.gunluk;
  if (g.son === bugun) return { alinabilir: false, gun: g.seri };
  if (g.son === dun) return { alinabilir: true, gun: g.seri % 7 + 1 };
  return { alinabilir: true, gun: 1 };   // seri bozuldu → baştan
}

function gunluguCiz() {
  const d = gunlukDurum(), liste = $('gunListe'); liste.innerHTML = '';
  GUNLUK.forEach((o, i) => {
    const gun = i + 1;
    const alindi = d.alinabilir ? gun < d.gun : gun <= d.gun;
    const el = document.createElement('div');
    el.className = 'gun' + (alindi ? ' alindi' : '') + (d.alinabilir && gun === d.gun ? ' bugun' : '') + (gun === 7 ? ' yedi' : '');
    el.innerHTML = `<span>${gun}. Gün</span><b>${o === 'altin' ? '🚀 Altın Gemi' : '★ ' + o}</b>${alindi ? '<span>✓</span>' : ''}`;
    liste.appendChild(el);
  });
  $('gunlukAl').classList.toggle('gizli', !d.alinabilir);
  $('gunlukAl2').classList.toggle('gizli', !d.alinabilir);
  $('gunlukBilgi').textContent = d.alinabilir ? '' : 'Bugünün ödülünü aldın. Yarın tekrar gel! 🌙';
}

async function gunlukAl(ikiKat) {
  const d = gunlukDurum(); if (!d.alinabilir) return;
  if (ikiKat && !(await Reklam.odulluGoster())) return;
  const o = GUNLUK[d.gun - 1], kat = ikiKat ? 2 : 1;
  let mesaj;
  if (o === 'altin' && !veri.kostumler.includes('altin')) {
    veri.kostumler.push('altin'); mesaj = '🚀 Altın Gemi kostümü açıldı!';
  } else {
    const miktar = (o === 'altin' ? 300 : o) * kat; veri.yildiz += miktar; mesaj = `+${miktar} ★`;
  }
  veri.gunluk = { son: tarih(new Date()), seri: d.gun };
  kaydet(); Ses.odul(); toast(`🎁 ${mesaj}`);
  gunluguCiz(); $('cuzdanSayi').textContent = veri.yildiz;
}

// ---------- Skor tablosu ----------
function skorlariCiz() {
  $('skorBolum').textContent = Math.max(1, veri.acik - 1);
  $('skorRekor').textContent = Skor.enIyi();
  const liste = $('skorListe'); liste.innerHTML = '';
  const skorlar = Skor.kisisel();
  if (!skorlar.length) liste.innerHTML = '<li class="bos">Henüz skor yok. Sonsuz Mod\'u dene!</li>';
  skorlar.forEach(k => {
    const li = document.createElement('li');
    li.innerHTML = `<b>${k.skor}</b><span>${k.tarih}</span>`;
    liste.appendChild(li);
  });
  $('skorBilgi').textContent = '';
}
async function dunyaAc(tablo) {
  const hata = await Skor.dunyaSiralamasi(tablo);
  $('skorBilgi').textContent = hata || '';
}

// ---------- Reklamları kaldır (uygulama içi satın alma) ----------
function premiumGoster() {
  const fiyat = Satin.fiyat();
  $('premiumAl').textContent = fiyat ? `SATIN AL · ${fiyat}` : 'SATIN AL';
  $('premiumAl').classList.toggle('gizli', veri.premium);
  $('premiumGeri').classList.toggle('gizli', veri.premium);
  $('premiumBilgi').textContent = veri.premium ? '✓ Reklamsız sürüm aktif. Desteğin için teşekkürler! 💛' : '';
  ekranGoster('premium');
}
function premiumVer() {
  Reklam.reklamsiz = true;
  if (veri.premium) return;
  veri.premium = true;
  veri.yildiz += 1000;
  if (!veri.kostumler.includes('kraliyet')) veri.kostumler.push('kraliyet');
  kaydet(); Ses.odul();
  toast('👑 Reklamlar kaldırıldı! +1000 ★ ve Kraliyet kostümü');
  $('cuzdanSayi').textContent = veri.yildiz;
  if (!$('premium').classList.contains('gizli')) premiumGoster();
}
Reklam.reklamsiz = veri.premium;
Satin.satinAlininca(premiumVer);

// ---------- Buton bağlantıları ----------
$('basla').onclick = () => bolumBaslat(veri.acik);
$('sonsuzBtn').onclick = sonsuzBaslat;
$('btnSkorlar').onclick = () => { skorlariCiz(); ekranGoster('skorlar'); };
$('btnPremium').onclick = premiumGoster;
$('dunyaSonsuz').onclick = () => dunyaAc('sonsuz');
$('dunyaBolum').onclick = () => dunyaAc('bolum');
$('premiumAl').onclick = async () => {
  $('premiumBilgi').textContent = 'Google Play açılıyor…';
  const ok = await Satin.satinAl();
  if (!ok && !veri.premium) $('premiumBilgi').textContent = 'Satın alma tamamlanamadı. Lütfen tekrar dene.';
};
$('premiumGeri').onclick = async () => {
  $('premiumBilgi').textContent = 'Kontrol ediliyor…';
  await Satin.geriYukle();
  if (!veri.premium) $('premiumBilgi').textContent = 'Bu hesapta önceki bir satın alma bulunamadı.';
};
$('btnBolumler').onclick = () => { bolumleriCiz(); ekranGoster('bolumler'); };
$('btnKostumler').onclick = () => { kostumleriCiz(); ekranGoster('kostumler'); };
$('btnGunluk').onclick = () => { gunluguCiz(); ekranGoster('gunluk'); };
document.querySelectorAll('.geri, .menuDon').forEach(b => b.onclick = menuyeDon);
$('gunlukAl').onclick = () => gunlukAl(false);
$('gunlukAl2').onclick = () => gunlukAl(true);

async function araReklam() {   // her birkaç bölümde bir geçiş reklamı
  if (oyunSayaci % Reklam.ayar.kacOyundaBirGecis === 0) await Reklam.gecisGoster();
}
$('tekrar').onclick = async () => { await araReklam(); sonsuz ? sonsuzBaslat() : bolumBaslat(L.n); };
$('sonraki').onclick = async () => { await araReklam(); bolumBaslat(L.n + 1); };

$('ikiKat').onclick = async () => {
  if (!ikiKatHakki) return;
  if (!(await Reklam.odulluGoster())) return;
  ikiKatHakki = false;
  veri.yildiz += sonBonus; kaydet();
  $('tamamBonus').textContent = sonBonus * 2;
  $('cuzdanSayi').textContent = veri.yildiz;
  $('ikiKat').classList.add('gizli');
  Ses.odul(); toast(`+${sonBonus} ★ ekstra!`);
};

$('devam').onclick = async () => {
  if (!(await Reklam.odulluGoster())) return;
  devamHakki = false;
  if (sonsuz && sonKayit) { Skor.sil(sonKayit); sonKayit = null; }   // tur devam ediyor: skor ölünce yeniden kaydedilecek
  // gemiye yakın tehlikeleri temizle, kısa süre koruma ver
  engeller = engeller.filter(e => e.a0 - aci > 1.2 || e.a0 < aci - 0.3);
  mermiler = []; isinlar = []; seritSaldiri = null;
  if (boss) boss.saldiri = 2.5;
  koruma = 2; iz = []; durum = 'oyun';
  ekranGoster(null); $('hud').classList.remove('gizli');
};

$('sesBtn').textContent = veri.ses ? '🔊' : '🔇';
$('sesBtn').onclick = () => { veri.ses = !veri.ses; kaydet(); $('sesBtn').textContent = veri.ses ? '🔊' : '🔇'; };

menuyeDon();
requestAnimationFrame(dongu);
