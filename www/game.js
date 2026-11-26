// =============================================================
//  YÖRÜNGE KAÇIŞI — tek dokunuşlu hyper-casual oyun
//  Gemi gezegenin etrafında döner. Dokununca iç/dış yörünge değişir.
// =============================================================

const canvas = document.getElementById('oyun');
const ctx = canvas.getContext('2d');
const $ = id => document.getElementById(id);

// ---------- Kayıt (en iyi skor, ses ayarı) ----------
const Kayit = {
  oku(k, v) { try { const x = localStorage.getItem(k); return x === null ? v : JSON.parse(x); } catch { return v; } },
  yaz(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} }
};

// ---------- Ekran boyutu ----------
let W, H, CX, CY, S, R_IC, R_DIS, GEMI, TAS;
function boyutla() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  W = window.innerWidth; H = window.innerHeight;
  canvas.width = W * dpr; canvas.height = H * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  S = Math.min(W, H * 0.8);
  CX = W / 2; CY = H * 0.55;
  R_IC = S * 0.21; R_DIS = S * 0.36;
  GEMI = S * 0.024; TAS = S * 0.032;
}
window.addEventListener('resize', boyutla);
boyutla();

// ---------- Ses (dosya gerektirmez, kodla üretilir) ----------
const Ses = (() => {
  let ac = null, acik = Kayit.oku('ses', true);
  function al() { if (!ac) ac = new (window.AudioContext || window.webkitAudioContext)(); return ac; }
  function ton(frek, sure, tip = 'sine', ses = 0.15, bitisFrek) {
    if (!acik) return;
    try {
      const a = al(), o = a.createOscillator(), g = a.createGain(), t = a.currentTime;
      o.type = tip; o.frequency.setValueAtTime(frek, t);
      if (bitisFrek) o.frequency.exponentialRampToValueAtTime(bitisFrek, t + sure);
      g.gain.setValueAtTime(ses, t); g.gain.exponentialRampToValueAtTime(0.001, t + sure);
      o.connect(g).connect(a.destination); o.start(t); o.stop(t + sure);
    } catch {}
  }
  return {
    gecis: () => ton(520, 0.08, 'triangle', 0.12, 780),
    yildiz: () => { ton(880, 0.1, 'sine', 0.15); setTimeout(() => ton(1320, 0.15, 'sine', 0.12), 70); },
    gecti: () => ton(300, 0.05, 'sine', 0.05),
    olum: () => ton(400, 0.6, 'sawtooth', 0.18, 60),
    get acik() { return acik; },
    degistir() { acik = !acik; Kayit.yaz('ses', acik); return acik; }
  };
})();

// ---------- Arka plan yıldızları ----------
const arkaYildizlar = Array.from({ length: 90 }, () => ({
  x: Math.random(), y: Math.random(), r: Math.random() * 1.5 + 0.3, f: Math.random() * Math.PI * 2
}));

// ---------- Oyun durumu ----------
let durum = 'menu';          // menu | oyun | bitti
let aci, seritHedef, yaricap, hiz, skor, yildizSayi, engeller, yildizlar, parcaciklar, iz;
let sonrakiDogum, devamHakki, korumaSure, sarsinti, oyunSayisi = 0;
let rekor = Kayit.oku('rekor', 0);
$('menuRekor').textContent = rekor;

const ILERI_BAKIS = Math.PI * 1.5;   // engeller oyuncunun ne kadar önünde doğsun

function rastgeleTasSekli() {
  const n = 7 + Math.floor(Math.random() * 3);
  return Array.from({ length: n }, (_, i) => ({ a: (i / n) * Math.PI * 2, r: 0.75 + Math.random() * 0.35 }));
}

function sifirla() {
  aci = -Math.PI / 2; seritHedef = 1; yaricap = R_DIS;
  hiz = 1.7; skor = 0; yildizSayi = 0;
  engeller = []; yildizlar = []; parcaciklar = []; iz = [];
  sonrakiDogum = aci + 3.6; devamHakki = true; korumaSure = 0; sarsinti = 0; // ilk ~2 sn boş
  $('skor').textContent = '0'; $('yildiz').textContent = '0';
}

function seritYaricap(s) { return s === 0 ? R_IC : R_DIS; }

function engelUret() {
  // zorluk skora göre artar: engeller arası açı daralır
  const bosluk = Math.max(0.6, 1.35 - skor * 0.018) * (0.85 + Math.random() * 0.3);
  const a = sonrakiDogum;
  const serit = Math.random() < 0.5 ? 0 : 1;
  engeller.push({ a, serit, sekil: rastgeleTasSekli(), don: Math.random() * 6, gecildi: false });

  // iki engelin arasına bazen yıldız koy
  if (Math.random() < 0.45) {
    yildizlar.push({ a: a + bosluk / 2, serit: Math.random() < 0.5 ? 0 : 1, alindi: false });
  }
  sonrakiDogum += bosluk;
}

function konum(a, r) { return { x: CX + Math.cos(a) * r, y: CY + Math.sin(a) * r }; }

function patlat(x, y, renk, adet = 24, guc = 220) {
  for (let i = 0; i < adet; i++) {
    const t = Math.random() * Math.PI * 2, v = Math.random() * guc;
    parcaciklar.push({ x, y, vx: Math.cos(t) * v, vy: Math.sin(t) * v, omur: 0.6 + Math.random() * 0.5, renk });
  }
}

// ---------- Güncelleme ----------
function guncelle(dt) {
  if (durum !== 'oyun') {
    aci += dt * 0.8; // menüde gemi süzülsün
    return;
  }
  hiz = 1.7 + Math.min(1.8, skor * 0.035);
  aci += hiz * dt;
  korumaSure = Math.max(0, korumaSure - dt);

  // yumuşak yörünge geçişi
  const hedefR = seritYaricap(seritHedef);
  yaricap += (hedefR - yaricap) * Math.min(1, dt * 18);

  while (sonrakiDogum < aci + ILERI_BAKIS) engelUret();

  const g = konum(aci, yaricap);
  iz.push({ x: g.x, y: g.y }); if (iz.length > 14) iz.shift();

  // engeller
  for (const e of engeller) {
    const p = konum(e.a, seritYaricap(e.serit));
    if (korumaSure <= 0 && Math.hypot(p.x - g.x, p.y - g.y) < GEMI + TAS * 0.8) {
      return olum(g);
    }
    if (!e.gecildi && aci > e.a + 0.15) {
      e.gecildi = true; skor++; $('skor').textContent = skor; Ses.gecti();
    }
  }
  engeller = engeller.filter(e => aci < e.a + Math.PI);

  // yıldızlar
  for (const y of yildizlar) {
    if (y.alindi) continue;
    const p = konum(y.a, seritYaricap(y.serit));
    if (Math.hypot(p.x - g.x, p.y - g.y) < GEMI + TAS * 0.7) {
      y.alindi = true; yildizSayi++; skor += 3;
      $('skor').textContent = skor; $('yildiz').textContent = yildizSayi;
      Ses.yildiz(); patlat(p.x, p.y, '#ffd84d', 14, 140);
    }
  }
  yildizlar = yildizlar.filter(y => !y.alindi && aci < y.a + Math.PI);
}

function parcacikGuncelle(dt) {
  for (const p of parcaciklar) { p.x += p.vx * dt; p.y += p.vy * dt; p.vx *= 0.96; p.vy *= 0.96; p.omur -= dt; }
  parcaciklar = parcaciklar.filter(p => p.omur > 0);
  sarsinti = Math.max(0, sarsinti - dt * 30);
}

function olum(g) {
  durum = 'bitti';
  Ses.olum(); patlat(g.x, g.y, '#6fd3ff', 40, 320); sarsinti = 14;
  try { navigator.vibrate?.(200); } catch {}
  oyunSayisi++;
  const yeni = skor > rekor;
  if (yeni) { rekor = skor; Kayit.yaz('rekor', rekor); }
  setTimeout(() => {
    $('sonSkor').textContent = skor; $('sonRekor').textContent = rekor;
    $('yeniRekor').classList.toggle('gizli', !yeni);
    $('devam').classList.toggle('gizli', !devamHakki);
    $('hud').classList.add('gizli');
    $('bitti').classList.remove('gizli');
  }, 700);
}

// ---------- Çizim ----------
function ciz(t) {
  ctx.save();
  if (sarsinti > 0) ctx.translate((Math.random() - 0.5) * sarsinti, (Math.random() - 0.5) * sarsinti);

  // arka plan
  const bg = ctx.createRadialGradient(CX, CY, 0, CX, CY, Math.max(W, H));
  bg.addColorStop(0, '#1d1450'); bg.addColorStop(1, '#0b0820');
  ctx.fillStyle = bg; ctx.fillRect(-20, -20, W + 40, H + 40);
  for (const s of arkaYildizlar) {
    ctx.globalAlpha = 0.4 + 0.6 * Math.abs(Math.sin(t * 0.001 + s.f));
    ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(s.x * W, s.y * H, s.r, 0, Math.PI * 2); ctx.fill();
  }
  ctx.globalAlpha = 1;

  // yörüngeler
  ctx.setLineDash([4, 10]); ctx.lineWidth = 2; ctx.strokeStyle = 'rgba(111, 211, 255, 0.25)';
  for (const r of [R_IC, R_DIS]) { ctx.beginPath(); ctx.arc(CX, CY, r, 0, Math.PI * 2); ctx.stroke(); }
  ctx.setLineDash([]);

  // gezegen
  const pr = S * 0.11;
  ctx.shadowColor = '#8a7dff'; ctx.shadowBlur = 40;
  const pg = ctx.createRadialGradient(CX - pr * 0.4, CY - pr * 0.4, pr * 0.1, CX, CY, pr);
  pg.addColorStop(0, '#b9a8ff'); pg.addColorStop(1, '#4b3bb5');
  ctx.fillStyle = pg; ctx.beginPath(); ctx.arc(CX, CY, pr, 0, Math.PI * 2); ctx.fill();
  ctx.shadowBlur = 0;
  ctx.strokeStyle = 'rgba(255,255,255,0.25)'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.ellipse(CX, CY, pr * 1.6, pr * 0.35, -0.3, 0, Math.PI * 2); ctx.stroke();

  if (durum !== 'menu') {
    // yıldızlar
    for (const y of yildizlar) {
      const uzak = y.a - aci, alfa = Math.min(1, (ILERI_BAKIS - uzak) / 0.8);
      const p = konum(y.a, seritYaricap(y.serit));
      ctx.globalAlpha = Math.max(0, alfa);
      yildizCiz(p.x, p.y, TAS * 0.6, t * 0.003);
    }
    // engeller (göktaşı)
    for (const e of engeller) {
      const uzak = e.a - aci, alfa = Math.min(1, (ILERI_BAKIS - uzak) / 0.8);
      const p = konum(e.a, seritYaricap(e.serit));
      ctx.globalAlpha = Math.max(0, alfa);
      tasCiz(p.x, p.y, TAS, e.sekil, e.don + t * 0.002);
    }
    ctx.globalAlpha = 1;
  }

  // gemi izi + gemi
  if (durum !== 'bitti') {
    for (let i = 0; i < iz.length; i++) {
      ctx.globalAlpha = (i / iz.length) * 0.5; ctx.fillStyle = '#6fd3ff';
      ctx.beginPath(); ctx.arc(iz[i].x, iz[i].y, GEMI * 0.5 * (i / iz.length), 0, Math.PI * 2); ctx.fill();
    }
    ctx.globalAlpha = (korumaSure > 0 && Math.floor(t / 100) % 2) ? 0.3 : 1;
    const r = durum === 'menu' ? R_DIS : yaricap;
    gemiCiz(konum(aci, r), aci + Math.PI / 2);
    ctx.globalAlpha = 1;
  }

  // parçacıklar
  for (const p of parcaciklar) {
    ctx.globalAlpha = Math.min(1, p.omur * 2); ctx.fillStyle = p.renk;
    ctx.fillRect(p.x - 2, p.y - 2, 4, 4);
  }
  ctx.globalAlpha = 1;
  ctx.restore();
}

function gemiCiz(p, yon) {
  ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(yon);
  ctx.shadowColor = '#6fd3ff'; ctx.shadowBlur = 18;
  ctx.fillStyle = '#e8f8ff';
  ctx.beginPath(); ctx.moveTo(GEMI, 0); ctx.lineTo(-GEMI * 0.8, -GEMI * 0.75); ctx.lineTo(-GEMI * 0.4, 0); ctx.lineTo(-GEMI * 0.8, GEMI * 0.75); ctx.closePath(); ctx.fill();
  ctx.restore();
}

function tasCiz(x, y, r, sekil, don) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(don);
  ctx.fillStyle = '#ff6b5e'; ctx.shadowColor = '#ff6b5e'; ctx.shadowBlur = 14;
  ctx.beginPath();
  sekil.forEach((n, i) => { const px = Math.cos(n.a) * r * n.r, py = Math.sin(n.a) * r * n.r; i ? ctx.lineTo(px, py) : ctx.moveTo(px, py); });
  ctx.closePath(); ctx.fill();
  ctx.shadowBlur = 0; ctx.fillStyle = 'rgba(0,0,0,0.25)';
  ctx.beginPath(); ctx.arc(r * 0.25, -r * 0.2, r * 0.22, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}

function yildizCiz(x, y, r, don) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(don);
  ctx.fillStyle = '#ffd84d'; ctx.shadowColor = '#ffd84d'; ctx.shadowBlur = 16;
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const rr = i % 2 ? r * 0.45 : r, a = (i / 10) * Math.PI * 2 - Math.PI / 2;
    i ? ctx.lineTo(Math.cos(a) * rr, Math.sin(a) * rr) : ctx.moveTo(Math.cos(a) * rr, Math.sin(a) * rr);
  }
  ctx.closePath(); ctx.fill(); ctx.restore();
}

// ---------- Ana döngü ----------
let onceki = performance.now(), duraklat = false;
function dongu(t) {
  const dt = Math.min(0.033, (t - onceki) / 1000); onceki = t;
  if (!duraklat) { guncelle(dt); parcacikGuncelle(dt); }
  ciz(t);
  requestAnimationFrame(dongu);
}
document.addEventListener('visibilitychange', () => { duraklat = document.hidden; onceki = performance.now(); });

// ---------- Kontroller ----------
function dokun(e) {
  if (durum !== 'oyun') return;
  e.preventDefault();
  seritHedef = 1 - seritHedef;
  Ses.gecis();
}
canvas.addEventListener('pointerdown', dokun);
window.addEventListener('keydown', e => { if (e.code === 'Space' || e.code === 'ArrowUp') dokun(e); });

function oyunuBaslat() {
  sifirla(); durum = 'oyun';
  $('menu').classList.add('gizli'); $('bitti').classList.add('gizli'); $('hud').classList.remove('gizli');
}

$('basla').addEventListener('click', oyunuBaslat);

$('tekrar').addEventListener('click', async () => {
  if (oyunSayisi % Reklam.ayar.kacOyundaBirGecis === 0) await Reklam.gecisGoster();
  oyunuBaslat();
});

$('devam').addEventListener('click', async () => {
  const odul = await Reklam.odulluGoster();
  if (!odul) return;
  devamHakki = false;
  // gemiye yakın engelleri temizle ve kısa süre koruma ver
  engeller = engeller.filter(e => e.a - aci > 1.2 || e.a < aci - 0.3);
  korumaSure = 2; iz = []; durum = 'oyun';
  $('bitti').classList.add('gizli'); $('hud').classList.remove('gizli');
});

$('sesBtn').textContent = Ses.acik ? '🔊' : '🔇';
$('sesBtn').addEventListener('click', () => { $('sesBtn').textContent = Ses.degistir() ? '🔊' : '🔇'; });

sifirla(); durum = 'menu';
requestAnimationFrame(dongu);
