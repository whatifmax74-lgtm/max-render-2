// MAX EXPLAINS engine v1 (18 Dec 2026): Lamplight-style real photos + video B-roll + big numbers + Max host cards + small skits.
// Page contract (same as the Lamplight runner): global render(t) (may return a Promise), DUR.
// Data globals: SHOTS (built in shots_*.js), TM (line timings {id:[start,end,speaker]}), MOUTH (30 fps voice loudness 0..1).
const W = 1920, H = 1080, cv = document.getElementById('c'), X = cv.getContext('2d'), VID = document.getElementById('v');
const BF = '"Arial Black", Arial, sans-serif', AF = 'Arial, sans-serif';
const YEL = '#FFD23F', HOOD = '#F7C531', HOODD = '#D9A21C', CORAL = '#FF8A5C', INK = '#14161c';
const IM = {};
function img(n) { if (!IM[n]) { const i = new Image(); i.src = 'img/' + n; IM[n] = i; } return IM[n]; }
const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), lerp = (a, b, k) => a + (b - a) * k;
const ease = k => k < 0 ? 0 : k > 1 ? 1 : k * k * (3 - 2 * k);
const back = k => { k = clamp(k, 0, 1); const c = 1.9; return 1 + (c + 1) * Math.pow(k - 1, 3) + c * Math.pow(k - 1, 2); };
function mouthAt(t) { const i = Math.floor(t * 30); return (typeof MOUTH !== 'undefined' && MOUTH[i]) || 0; }
function speakerAt(t) { for (const id in TM) { const [a, b, s] = TM[id]; if (t >= a && t <= b) return s; } return ''; }
// word time inside a line: split the line window by characters (free, ~0.2 s accurate)
function WT(id, word, nth = 0) {
  const L = TXT[id], [a, b] = TM[id]; let idx = -1, from = 0;
  for (let k = 0; k <= nth; k++) { idx = L.toLowerCase().indexOf(word.toLowerCase(), from); from = idx + 1; }
  if (idx < 0) { console.warn('word?', id, word); return a; }
  return a + (b - a) * (idx / L.length);
}
const B = (id, d = 0) => TM[id][0] - 0.12 + d, E = (id, d = 0) => TM[id][1] + d;

// ---------- primitives ----------
function rr(x, y, w, h, r) { X.beginPath(); X.moveTo(x + r, y); X.arcTo(x + w, y, x + w, y + h, r); X.arcTo(x + w, y + h, x, y + h, r); X.arcTo(x, y + h, x, y, r); X.arcTo(x, y, x + w, y, r); X.closePath(); }
function cover(im, t, s, o = {}) {   // Ken Burns cover fit
  if (!im.complete || !im.naturalWidth) return;
  const k = ease((t - s.t0) / Math.max(.1, s.t1 - s.t0)), z0 = o.z0 || 1.04, z1 = o.z1 || 1.13;
  const z = lerp(z0, z1, k), iw = im.naturalWidth, ih = im.naturalHeight, sc = Math.max(W / iw, H / ih) * z;
  const fx = o.fx ?? .5, fy = o.fy ?? .5, dx = (o.dx || 0) * k, dy = (o.dy || 0) * k;
  const cx = W / 2 - (iw * sc) * (fx - .5) * (1 - 1 / z) * 2 + dx, cy = H / 2 - (ih * sc) * (fy - .5) * (1 - 1 / z) * 2 + dy;
  X.drawImage(im, cx - iw * sc / 2, cy - ih * sc / 2, iw * sc, ih * sc);
}
function framed(im, t, s) {  // tall picture: blurred copy behind, framed in the middle
  X.save(); X.filter = 'blur(28px) brightness(.55)'; cover(im, t, s, { z0: 1.2, z1: 1.25 }); X.restore();
  const k = ease((t - s.t0) / (s.t1 - s.t0)), hh = H * lerp(.86, .9, k), ww = hh * im.naturalWidth / im.naturalHeight;
  X.save(); X.shadowColor = 'rgba(0,0,0,.6)'; X.shadowBlur = 40; X.fillStyle = '#f3ead8'; X.fillRect(W / 2 - ww / 2 - 14, H / 2 - hh / 2 - 14, ww + 28, hh + 28); X.restore();
  X.drawImage(im, W / 2 - ww / 2, H / 2 - hh / 2, ww, hh);
}
function vignette(a = .45) { const g = X.createRadialGradient(W / 2, H / 2, H * .35, W / 2, H / 2, H * .95); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, `rgba(0,0,0,${a})`); X.fillStyle = g; X.fillRect(0, 0, W, H); }
function dim(a) { X.fillStyle = `rgba(8,10,18,${a})`; X.fillRect(0, 0, W, H); }
function txt(s, x, y, o = {}) {
  X.save(); X.font = `${o.w || 900} ${o.fs || 60}px ${o.f || BF}`; X.textAlign = o.al || 'center'; X.textBaseline = 'middle';
  if (o.rot) { X.translate(x, y); X.rotate(o.rot); x = 0; y = 0; }
  if (o.sc !== undefined && o.sc !== 1) { if (o.sc <= 0.001) { X.restore(); return; } X.translate(x, y); X.scale(o.sc, o.sc); x = 0; y = 0; }
  if (o.st !== 0) { X.lineJoin = 'round'; X.lineWidth = o.st || (o.fs || 60) * .16; X.strokeStyle = o.sc2 || INK; X.strokeText(s, x, y); }
  X.fillStyle = o.c || '#fff'; X.fillText(s, x, y); X.restore();
}
function caption(s, t, sh) {   // plate bottom-left: WHAT · SOURCE
  if (!s) return; const a = ease((t - sh.t0) / .35);
  X.save(); X.globalAlpha = a; X.font = `700 30px ${AF}`; const w = X.measureText(s).width + 56;
  X.fillStyle = 'rgba(10,12,20,.78)'; rr(48, H - 118, w, 62, 10); X.fill(); X.fillStyle = YEL; X.fillRect(48, H - 118, 8, 62);
  X.fillStyle = '#fff'; X.textBaseline = 'middle'; X.fillText(s, 76, H - 86); X.restore();
}
function topLabel() {
  X.save(); X.font = `900 28px ${BF}`; const a = 'NVIDIA\'S 364-DAY DEAL', b = 'EXPLAINED LIKE YOU\'RE 5';
  const wa = X.measureText(a).width; X.font = `900 22px ${BF}`; const wb = X.measureText(b).width;
  X.fillStyle = 'rgba(10,12,20,.72)'; rr(40, 34, wa + wb + 92, 58, 29); X.fill();
  X.fillStyle = YEL; rr(40 + wa + 46, 41, wb + 36, 44, 22); X.fill();
  X.textBaseline = 'middle'; X.fillStyle = '#fff'; X.font = `900 28px ${BF}`; X.fillText(a, 66, 64);
  X.fillStyle = INK; X.font = `900 22px ${BF}`; X.fillText(b, 40 + wa + 64, 64); X.restore();
}

// ---------- icons (flat, ink outline), centred at 0,0, ~200 px ----------
function ol(w = 9) { X.lineWidth = w; X.strokeStyle = INK; X.lineJoin = 'round'; X.lineCap = 'round'; X.stroke(); }
const IC = {
  iou() { X.save(); X.rotate(-.06); X.fillStyle = '#fffbea'; rr(-95, -70, 190, 140, 8); X.fill(); ol(); X.fillStyle = INK; X.font = `900 64px ${BF}`; X.textAlign = 'center'; X.textBaseline = 'middle'; X.fillText('IOU', 0, -14);
    X.font = `700 20px ${AF}`; X.fillText('PAY YOU NEXT YEAR', 0, 38); X.restore(); },
  lemon() { X.fillStyle = '#FFE14D'; X.beginPath(); X.ellipse(0, 0, 92, 68, -.3, 0, 7); X.fill(); ol(); X.fillStyle = '#6FBF4A'; X.beginPath(); X.ellipse(58, -66, 32, 15, -.7, 0, 7); X.fill(); ol(6); },
  chip() { X.fillStyle = '#2b3140'; rr(-70, -70, 140, 140, 14); X.fill(); ol(); X.fillStyle = '#76B900'; rr(-38, -38, 76, 76, 8); X.fill(); ol(6);
    X.strokeStyle = '#c8ccd6'; X.lineWidth = 8; for (let i = -1; i <= 1; i++) for (const s of [-1, 1]) { X.beginPath(); X.moveTo(i * 36, s * 72); X.lineTo(i * 36, s * 98); X.stroke(); X.beginPath(); X.moveTo(s * 72, i * 36); X.lineTo(s * 98, i * 36); X.stroke(); } },
  calendar(n = '364') { X.fillStyle = '#fff'; rr(-85, -80, 170, 165, 14); X.fill(); ol(); X.fillStyle = '#E8463C'; rr(-85, -80, 170, 48, 14); X.fill(); X.fillRect(-85, -50, 170, 18); X.beginPath(); rr(-85, -80, 170, 165, 14); ol();
    X.fillStyle = INK; X.font = `900 70px ${BF}`; X.textAlign = 'center'; X.textBaseline = 'middle'; X.fillText(n, 0, 25); X.font = `900 20px ${BF}`; X.fillStyle = '#fff'; X.fillText('DAYS', 0, -56); },
  phone() { X.fillStyle = '#2b3140'; rr(-55, -95, 110, 190, 18); X.fill(); ol(); X.fillStyle = '#5ec8ff'; rr(-42, -74, 84, 140, 6); X.fill(); },
  apps() { const c = ['#FF6B6B', '#4ECDC4', YEL, '#7B6CF6']; for (let i = 0; i < 4; i++) { X.fillStyle = c[i]; rr(-82 + (i % 2) * 90, -82 + Math.floor(i / 2) * 90, 74, 74, 18); X.fill(); ol(7); } },
  worried() { X.fillStyle = '#FFD23F'; X.beginPath(); X.arc(0, 0, 85, 0, 7); X.fill(); ol(); X.fillStyle = INK; X.beginPath(); X.arc(-28, -14, 10, 0, 7); X.arc(28, -14, 10, 0, 7); X.fill();
    X.beginPath(); X.moveTo(-36, 40); X.quadraticCurveTo(0, 14, 36, 40); ol(8); X.fillStyle = '#5ec8ff'; X.beginPath(); X.moveTo(62, -40); X.quadraticCurveTo(80, -10, 62, 0); X.quadraticCurveTo(46, -10, 62, -40); X.fill(); },
  rocket() { X.save(); X.rotate(.6); X.fillStyle = '#eef1f6'; X.beginPath(); X.moveTo(0, -100); X.quadraticCurveTo(48, -40, 34, 60); X.lineTo(-34, 60); X.quadraticCurveTo(-48, -40, 0, -100); X.fill(); ol();
    X.fillStyle = '#E8463C'; X.beginPath(); X.moveTo(-34, 20); X.lineTo(-62, 74); X.lineTo(-30, 60); X.fill(); ol(6); X.beginPath(); X.moveTo(34, 20); X.lineTo(62, 74); X.lineTo(30, 60); X.fill(); ol(6);
    X.fillStyle = '#5ec8ff'; X.beginPath(); X.arc(0, -30, 18, 0, 7); X.fill(); ol(6); X.fillStyle = '#FF9F1C'; X.beginPath(); X.moveTo(-20, 64); X.lineTo(0, 110); X.lineTo(20, 64); X.fill(); X.restore(); },
  notebook() { X.fillStyle = '#4C8BF5'; rr(-75, -95, 150, 190, 10); X.fill(); ol(); X.fillStyle = '#fff'; rr(-52, -70, 104, 46, 6); X.fill(); X.fillStyle = INK; for (let i = 0; i < 6; i++) { X.beginPath(); X.arc(-75, -75 + i * 30, 7, 0, 7); X.fill(); } },
  shovel() { X.save(); X.rotate(-.7); X.fillStyle = '#9b6a3c'; rr(-9, -110, 18, 150, 6); X.fill(); ol(6); X.fillStyle = '#b9c0cc'; X.beginPath(); X.moveTo(-42, 30); X.lineTo(42, 30); X.lineTo(36, 92); X.quadraticCurveTo(0, 122, -36, 92); X.closePath(); X.fill(); ol();
    X.fillStyle = '#9b6a3c'; rr(-30, -124, 60, 20, 8); X.fill(); ol(6); X.restore(); },
  money() { for (let i = 2; i >= 0; i--) { X.save(); X.translate(i * 14 - 14, -i * 16 + 16); X.rotate(-.12); X.fillStyle = '#7BC67E'; rr(-90, -50, 180, 100, 10); X.fill(); ol(7); X.fillStyle = '#2f7d32'; X.font = `900 60px ${BF}`; X.textAlign = 'center'; X.textBaseline = 'middle'; X.fillText('$', 0, 3); X.restore(); } },
  q() { X.font = `900 190px ${BF}`; X.textAlign = 'center'; X.textBaseline = 'middle'; X.lineWidth = 16; X.strokeStyle = INK; X.strokeText('?', 0, 8); X.fillStyle = YEL; X.fillText('?', 0, 8); },
  bang() { X.font = `900 190px ${BF}`; X.textAlign = 'center'; X.textBaseline = 'middle'; X.lineWidth = 16; X.strokeStyle = INK; X.strokeText('!', 0, 8); X.fillStyle = '#FF5A4E'; X.fillText('!', 0, 8); },
  down() { X.strokeStyle = '#FF4B4B'; X.lineWidth = 26; X.lineCap = 'round'; X.beginPath(); X.moveTo(-90, -70); X.lineTo(-20, 0); X.lineTo(10, -30); X.lineTo(80, 50); X.stroke(); X.fillStyle = '#FF4B4B'; X.beginPath(); X.moveTo(100, 72); X.lineTo(36, 66); X.lineTo(92, 10); X.fill(); },
  globe() { X.fillStyle = '#5ec8ff'; X.beginPath(); X.arc(0, 0, 85, 0, 7); X.fill(); ol(); X.fillStyle = '#6FBF4A'; X.beginPath(); X.ellipse(-20, -20, 34, 24, .4, 0, 7); X.ellipse(32, 30, 26, 18, -.3, 0, 7); X.fill(); },
};
function icon(name, x, y, size, t0, t, o = {}) {   // pops at t0 with a spring
  if (t < t0) return; const k = back((t - t0) / .32); X.save(); X.translate(x, y + (o.bob ? Math.sin(t * 3) * 6 : 0)); X.scale(size / 200 * k, size / 200 * k);
  if (o.circle) { X.fillStyle = '#fff'; X.beginPath(); X.arc(0, 0, 130, 0, 7); X.fill(); X.lineWidth = 8; X.strokeStyle = INK; X.stroke(); X.scale(.78, .78); }
  (IC[name] || IC.q)(...(o.args || [])); X.restore();
  if (o.label) txt(o.label, x, y + size * .62 + 26, { fs: o.lfs || 38, sc: k, c: o.lc || '#fff' });
}

// ---------- Max (and stickmen) ----------
function stick(x, y, s, o = {}) {   // y = head centre; head r = 100*s
  const r = 100 * s, t = o.t || 0, talk = o.talk || 0, look = o.look || 0;
  X.save(); X.translate(x, y + Math.sin(t * 2.2 + (o.ph || 0)) * 3 * s);
  const body = o.body || HOOD, bodyD = o.bodyD || HOODD;
  // legs
  if (o.legs !== false) { X.strokeStyle = INK; X.lineWidth = 16 * s; X.lineCap = 'round'; X.beginPath(); X.moveTo(-30 * s, 290 * s); X.lineTo(-40 * s, 450 * s); X.moveTo(30 * s, 290 * s); X.lineTo(40 * s, 450 * s); X.stroke(); }
  // torso (hoodie / coat)
  X.fillStyle = body; X.beginPath(); X.moveTo(-70 * s, 110 * s); X.quadraticCurveTo(0, 90 * s, 70 * s, 110 * s); X.lineTo(85 * s, 300 * s); X.lineTo(-85 * s, 300 * s); X.closePath(); X.fill();
  X.fillStyle = bodyD; X.beginPath(); X.moveTo(20 * s, 105 * s); X.quadraticCurveTo(60 * s, 104 * s, 70 * s, 110 * s); X.lineTo(85 * s, 300 * s); X.lineTo(35 * s, 300 * s); X.closePath(); X.fill();
  X.beginPath(); X.moveTo(-70 * s, 110 * s); X.quadraticCurveTo(0, 90 * s, 70 * s, 110 * s); X.lineTo(85 * s, 300 * s); X.lineTo(-85 * s, 300 * s); X.closePath(); X.lineWidth = 7 * s; X.strokeStyle = INK; X.stroke();
  if (o.tie) { X.fillStyle = o.tie; X.beginPath(); X.moveTo(0, 105 * s); X.lineTo(14 * s, 130 * s); X.lineTo(0, 210 * s); X.lineTo(-14 * s, 130 * s); X.fill(); }
  if (!o.coat) { X.fillStyle = bodyD; rr(-38 * s, 200 * s, 76 * s, 44 * s, 12 * s); X.fill(); }   // hoodie pocket
  // arms
  X.strokeStyle = INK; X.lineWidth = 15 * s; X.lineCap = 'round';
  const arm = (sd, ang, len = 150) => { X.beginPath(); X.moveTo(sd * 70 * s, 150 * s); X.lineTo(sd * 70 * s + Math.sin(ang) * len * s, 150 * s + Math.cos(ang) * len * s); X.stroke(); X.fillStyle = INK; X.beginPath(); X.arc(sd * 70 * s + Math.sin(ang) * len * s, 150 * s + Math.cos(ang) * len * s, 13 * s, 0, 7); X.fill(); };
  const la = o.la ?? (-0.35 + Math.sin(t * 2) * .05), ra = o.ra ?? (0.35 - Math.sin(t * 2.3) * .05);
  arm(-1, la, 150); arm(1, ra, 150);
  // head
  const g = X.createRadialGradient(-35 * s, -40 * s, 8 * s, 0, 0, r * 1.05); g.addColorStop(0, '#4a4f5c'); g.addColorStop(.35, '#1b1d24'); g.addColorStop(1, '#07080b');
  X.fillStyle = g; X.beginPath(); X.arc(0, 0, r, 0, 7); X.fill();
  X.fillStyle = 'rgba(255,255,255,.35)'; X.beginPath(); X.ellipse(-38 * s, -48 * s, 26 * s, 14 * s, -.6, 0, 7); X.fill();
  if (o.hair === 'swoop') { X.fillStyle = '#07080b'; X.beginPath(); X.moveTo(-90 * s, -40 * s); X.quadraticCurveTo(-10 * s, -150 * s, 95 * s, -50 * s); X.quadraticCurveTo(10 * s, -95 * s, -90 * s, -40 * s); X.fill(); }
  if (o.hair === 'pony') { X.fillStyle = '#07080b'; X.beginPath(); X.ellipse(95 * s, -10 * s, 30 * s, 60 * s, .5, 0, 7); X.fill(); X.fillStyle = '#FF5FA2'; X.beginPath(); X.arc(80 * s, -50 * s, 14 * s, 0, 7); X.fill(); }
  // eyes
  const ex = look * 10 * s, blink = (Math.floor((t + (o.ph || 0)) * 10) % 47 === 0) ? .15 : 1;
  const big = o.expr === 'shock' ? 1.25 : 1;
  for (const sd of [-1, 1]) {
    X.fillStyle = '#fff'; X.beginPath(); X.ellipse(sd * 36 * s + ex, -8 * s, 24 * s * big, 30 * s * big * blink, 0, 0, 7); X.fill();
    if (blink > .5) { X.fillStyle = INK; X.beginPath(); X.arc(sd * 36 * s + ex + look * 6 * s, -4 * s, (o.expr === 'shock' ? 8 : 11) * s, 0, 7); X.fill(); }
    // brows
    X.strokeStyle = '#fff'; X.lineWidth = 6 * s; X.lineCap = 'round'; X.beginPath();
    const by = -48 * s * (o.expr === 'shock' ? 1.15 : 1), tilt = o.expr === 'angry' ? 10 : o.expr === 'sus' ? (sd > 0 ? 8 : -4) : o.expr === 'sad' ? -10 : 0;
    X.moveTo(sd * 18 * s + ex, by + sd * tilt * s * -1 * (o.expr === 'sad' ? -1 : 1)); X.lineTo(sd * 54 * s + ex, by + sd * tilt * s * (o.expr === 'sad' ? -1 : 1) * 1); X.stroke();
  }
  // mouth
  const mo = clamp(talk, 0, 1);
  X.fillStyle = '#fff';
  if (o.expr === 'shock' && mo < .3) { X.beginPath(); X.ellipse(ex, 52 * s, 16 * s, 20 * s, 0, 0, 7); X.fill(); }
  else if (mo > .08) { X.beginPath(); X.ellipse(ex, 50 * s, 22 * s, (6 + 20 * mo) * s, 0, 0, 7); X.fill(); }
  else { X.strokeStyle = '#fff'; X.lineWidth = 6 * s; X.beginPath(); if (o.expr === 'sad') X.arc(ex, 70 * s, 18 * s, 1.15 * Math.PI, 1.85 * Math.PI); else if (o.expr === 'sus') { X.moveTo(ex - 16 * s, 52 * s); X.lineTo(ex + 18 * s, 46 * s); } else X.arc(ex, 36 * s, 20 * s, .2 * Math.PI, .8 * Math.PI); X.stroke(); }
  // headphones (Max)
  if (o.max) { X.strokeStyle = CORAL; X.lineWidth = 16 * s; X.beginPath(); X.arc(0, -6 * s, r * 1.04, Math.PI * 1.08, Math.PI * 1.92); X.stroke();
    X.fillStyle = CORAL; for (const sd of [-1, 1]) { rr(sd * r * .96 - 20 * s, -40 * s, 40 * s, 76 * s, 16 * s); X.fill(); X.lineWidth = 5 * s; X.strokeStyle = INK; X.stroke(); } }
  if (o.cap) { X.fillStyle = o.cap; X.beginPath(); X.arc(0, -10 * s, r * 1.02, Math.PI, 0); X.fill(); X.fillRect(-r * .2, -18 * s, r * 1.5, 18 * s); }
  if (o.sweat) { X.fillStyle = '#7fd6ff'; X.beginPath(); X.moveTo(96 * s, -60 * s); X.quadraticCurveTo(116 * s, -26 * s, 96 * s, -16 * s); X.quadraticCurveTo(76 * s, -26 * s, 96 * s, -60 * s); X.fill(); }
  X.restore();
}
const MAXO = (t, o = {}) => Object.assign({ t, max: true, talk: speakerAt(t) === 'Max' ? mouthAt(t) : 0 }, o);

// ---------- backgrounds ----------
function cardBg(t, c1 = '#2a3350', c2 = '#121729') {
  const g = X.createLinearGradient(0, 0, W, H); g.addColorStop(0, c1); g.addColorStop(1, c2); X.fillStyle = g; X.fillRect(0, 0, W, H);
  X.fillStyle = 'rgba(255,255,255,.05)'; for (let y = 40; y < H; y += 60) for (let x = (y / 60 % 2) * 30 + 20; x < W; x += 60) { X.beginPath(); X.arc(x + Math.sin(t * .4) * 6, y, 3, 0, 7); X.fill(); }
  const r = X.createRadialGradient(W * .72, H * .45, 50, W * .72, H * .45, 900); r.addColorStop(0, 'rgba(255,210,63,.20)'); r.addColorStop(1, 'rgba(255,210,63,0)'); X.fillStyle = r; X.fillRect(0, 0, W, H);
}
function streetBg(t) {   // simple bright street for the lemonade skits
  const g = X.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#7cc6ff'); g.addColorStop(.62, '#d9f0ff'); X.fillStyle = g; X.fillRect(0, 0, W, H);
  const bl = [['#c98b6b', 'BAKERY'], ['#8aa1b8', 'SHOES'], ['#b5c27a', 'BOOKS'], ['#d7a65a', 'TOYS']];
  bl.forEach(([c, n], i) => { const x = -60 + i * 520; X.fillStyle = c; X.fillRect(x, 170, 500, 520); X.fillStyle = 'rgba(0,0,0,.18)'; X.fillRect(x + 470, 170, 30, 520);
    X.fillStyle = '#2c3140'; X.fillRect(x + 30, 410, 420, 60); txt(n, x + 240, 441, { fs: 36, st: 0 }); X.fillStyle = '#bfe3ff'; for (let k = 0; k < 3; k++) X.fillRect(x + 50 + k * 140, 220, 100, 140); X.fillStyle = '#9fd0f5'; X.fillRect(x + 60, 490, 360, 200); });
  X.fillStyle = '#c9c4b8'; X.fillRect(0, 690, W, 120); X.fillStyle = '#6d6f75'; X.fillRect(0, 810, W, 270); X.fillStyle = '#fff'; for (let x = 40; x < W; x += 260) X.fillRect(x, 930, 140, 14);
  X.fillStyle = 'rgba(0,0,0,.12)'; X.fillRect(0, 690, W, 10);
}
function stand(x, y, t, o = {}) {   // lemonade stand, counter top at y
  X.fillStyle = '#f4d35e'; X.fillRect(x - 260, y, 520, 200); X.fillStyle = '#e0b93a'; X.fillRect(x - 260, y + 150, 520, 50); X.lineWidth = 8; X.strokeStyle = INK; X.strokeRect(x - 260, y, 520, 200);
  X.fillStyle = '#9b6a3c'; X.fillRect(x - 280, y - 14, 560, 22); X.strokeRect(x - 280, y - 14, 560, 22);
  X.fillStyle = '#fff'; rr(x - 180, y + 40, 360, 90, 10); X.fill(); X.stroke(); txt("MAX'S LEMONADE", x, y + 72, { fs: 34, st: 0, c: INK }); txt('50¢ A CUP', x, y + 108, { fs: 26, st: 0, c: '#E8463C' });
  // pitcher + cups
  X.fillStyle = 'rgba(255,240,120,.9)'; rr(x + 120, y - 120, 80, 106, 12); X.fill(); X.lineWidth = 6; X.stroke();
  for (let i = 0; i < (o.cups ?? 4); i++) { X.fillStyle = '#ff6b6b'; X.beginPath(); X.moveTo(x - 200 + i * 52, y - 60); X.lineTo(x - 164 + i * 52, y - 60); X.lineTo(x - 170 + i * 52, y - 14); X.lineTo(x - 194 + i * 52, y - 14); X.closePath(); X.fill(); X.lineWidth = 5; X.stroke(); }
}

// ---------- shot kinds ----------
const K = {
  I(t, s) { const im = img(s.img); if (s.framed || (im.naturalHeight > im.naturalWidth * 1.05)) framed(im, t, s); else cover(im, t, s, s); if (s.dim) dim(s.dim); vignette(.4); caption(s.cap, t, s); },
  V(t, s) { X.clearRect(0, 0, W, H); if (s.dim) dim(s.dim); vignette(.35); caption(s.cap, t, s); },
  Y(t, s) {   // big number / text over a dimmed picture or clip
    if (s.img) { cover(img(s.img), t, s, s); } else if (!s.clip) cardBg(t);
    if (s.clip) X.clearRect(0, 0, W, H);
    dim(s.dim ?? .55); vignette(.5);
    const k = (t - s.t0) / .35; let v = s.text;
    if (s.roll) { const r = ease((t - s.t0) / (s.rollT || 1.2)); v = s.roll[2].replace('#', Math.round(lerp(s.roll[0], s.roll[1], r)).toLocaleString('en-US')); }
    txt(v, W / 2, H / 2 - (s.sub ? 40 : 0), { fs: s.fs || 230, c: s.c || YEL, sc: back(k), st: 26 });
    if (s.sub) txt(s.sub, W / 2, H / 2 + 120, { fs: s.sfs || 54, sc: back((t - s.t0 - .25) / .35) });
    if (s.cap) caption(s.cap, t, s);
  },
  C(t, s) {   // Max card: Max right, icons pop left on their words
    if (s.bgImg) { X.save(); X.filter = 'blur(16px) brightness(.45)'; cover(img(s.bgImg), t, s, { z0: 1.15, z1: 1.2 }); X.restore(); } else cardBg(t);
    const pop = back((t - s.t0) / .3), mx = s.mx ?? 1400, my = s.my ?? 470, ms = (s.ms ?? 2.1) * (0.92 + 0.08 * pop);
    const tk = speakerAt(t) === 'Max'; stick(mx, my, ms, MAXO(t, { expr: s.expr, look: s.look ?? -.6, la: s.la ?? (tk ? -2.1 + Math.sin(t * 5) * .15 : -.3), ra: s.ra ?? (tk ? .6 + Math.sin(t * 4) * .1 : .3), sweat: s.sweat, legs: false }));
    (s.icons || []).forEach(ic => icon(ic[1], ic[2] ?? 520, ic[3] ?? 470, ic[4] ?? 300, ic[0], t, { label: ic[5], circle: ic[6] !== false, bob: true, args: ic.args }));
    if (s.say) txt(s.say, s.sayX ?? 560, s.sayY ?? 860, { fs: s.sayFs || 80, sc: back((t - (s.sayT ?? s.t0)) / .3), c: s.sayC || '#fff' });
  },
  O(t, s) {   // icon circles over the previous picture, no host (Lamplight's 2nd card)
    if (s.img) { cover(img(s.img), t, s, s); dim(.62); } else if (s.clip) { X.clearRect(0, 0, W, H); dim(.62); } else cardBg(t);
    (s.icons || []).forEach(ic => icon(ic[1], ic[2], ic[3], ic[4] ?? 260, ic[0], t, { label: ic[5], circle: ic[6] !== false, args: ic.args }));
  },
  S(t, s) { streetBg(t); SK[s.kind](t, s); vignette(.25); },
  T(t, s) { cardBg(t, '#1d2440', '#0b0f1c'); const k = (t - s.t0) / .4;
    txt(s.a, W / 2, H / 2 - 70, { fs: 120, sc: back(k), c: '#fff', st: 20 }); txt(s.b, W / 2, H / 2 + 80, { fs: 64, sc: back(k - .5), c: YEL, st: 14 });
    if (!s.noMax) stick(W / 2 + 640, 640, 1.2, MAXO(t, { expr: 'happy', look: -.8, legs: false })); },
  G(t, s) { GK[s.kind](t, s); },
};
// skits
const SK = {
  stand(t, s) {   // Max behind his stand, line of kids, Leo walks in with an IOU
    const kids = s.kids ?? 3; for (let i = 0; i < kids; i++) stick(250 + i * 150, 600, .55, { t, ph: i, body: ['#7B6CF6', '#4ECDC4', '#FF6B6B', '#5ec8ff'][i % 4], bodyD: 'rgba(0,0,0,.25)', look: 1 });
    stick(1100, 455, .95, MAXO(t, { expr: s.expr || 'happy', look: s.look ?? -.6, legs: false, ra: s.pour ? -2.2 + Math.sin(t * 5) * .1 : undefined }));
    stand(1100, 610, t, { cups: 4 });
    if (s.leo) { const lx = lerp(1700, 1460, ease((t - s.t0) / .6)); stick(lx, 470, .95, { t, body: '#3d3f63', bodyD: '#2a2c48', coat: true, tie: '#FFD23F', hair: 'swoop', expr: 'sus', look: -1, talk: speakerAt(t) === 'Leo' ? mouthAt(t) : 0, la: s.iouT && t > s.iouT ? 2.1 : undefined }); }
    if (s.iouT) icon('iou', 1250, 560, 230, s.iouT, t);
  },
};
// motion graphics
const GK = {
  split(t, s) {   // AMAZON 364 vs META 90
    X.fillStyle = '#0e1220'; X.fillRect(0, 0, W, H);
    for (const [i, im, name, n, c] of [[0, 'aws2.jpg', 'AMAZON', '364', YEL], [1, 'meta_dc.jpg', 'META', '90', '#7fd6ff']]) {
      X.save(); X.beginPath(); X.rect(i * W / 2, 0, W / 2, H); X.clip(); X.translate(i * W / 2 - W / 4, 0); cover(img(im), t, s); X.restore();
      X.fillStyle = 'rgba(8,10,18,.55)'; X.fillRect(i * W / 2, 0, W / 2, H);
      const k = (t - s.t0 - i * (s.gap ?? .9)) / .35; if (k < 0) continue;
      txt(name, i * W / 2 + W / 4, 330, { fs: 76, sc: back(k) });
      txt(n, i * W / 2 + W / 4, 540, { fs: 260, c, sc: back(k - .2), st: 28 }); txt('DAYS TO PAY', i * W / 2 + W / 4, 720, { fs: 56, sc: back(k - .4) });
    }
    X.fillStyle = INK; X.fillRect(W / 2 - 6, 0, 12, H); vignette(.4);
    if (s.cap) caption(s.cap, t, s);
  },
  stock(t, s) {   // stock line rising then falling to "lowest in a year"
    X.fillStyle = '#0d1322'; X.fillRect(0, 0, W, H); X.strokeStyle = 'rgba(255,255,255,.07)'; X.lineWidth = 2;
    for (let x = 160; x < W; x += 160) { X.beginPath(); X.moveTo(x, 150); X.lineTo(x, 900); X.stroke(); } for (let y = 150; y <= 900; y += 125) { X.beginPath(); X.moveTo(120, y); X.lineTo(1800, y); X.stroke(); }
    const P = [[160, 760], [400, 690], [600, 610], [800, 520], [1000, 360], [1100, 260], [1230, 330], [1380, 480], [1520, 610], [1650, 700], [1780, 790]];
    const k = ease((t - s.t0) / 2.4), n = k * (P.length - 1); X.lineWidth = 12; X.lineJoin = 'round'; X.lineCap = 'round';
    X.beginPath(); X.moveTo(...P[0]); let last = P[0];
    for (let i = 1; i <= Math.ceil(n); i++) { const f = Math.min(1, n - (i - 1)); last = [lerp(P[i - 1][0], P[i][0], f), lerp(P[i - 1][1], P[i][1], f)]; X.lineTo(...last); }
    X.strokeStyle = n > 5.2 ? '#FF4B4B' : '#3DDC84'; X.stroke(); X.fillStyle = '#fff'; X.beginPath(); X.arc(...last, 14, 0, 7); X.fill();
    txt('NVIDIA STOCK', 180, 150, { al: 'left', fs: 54 }); txt('ILLUSTRATION', 1780, 150, { al: 'right', fs: 26, st: 0, c: 'rgba(255,255,255,.5)' });
    if (n > 5.3) txt('OCT: RECORD HIGH', 1100, 215, { fs: 40, c: '#3DDC84', sc: back((n - 5.3) * 2) });
    if (t > s.t0 + 2.5) txt('LOWEST IN MORE THAN A YEAR', W / 2, 960, { fs: 66, c: '#FF4B4B', sc: back((t - s.t0 - 2.5) / .35) });
  },
};

// ---------- video layer ----------
let curClip = null;
async function setVideo(s, t) {
  if (!s || !s.clip) { VID.style.display = 'none'; return; }
  VID.style.display = 'block';
  const src = 'clips/' + s.clip; if (curClip !== src) { VID.src = src; curClip = src; await new Promise(r => { VID.onloadeddata = r; setTimeout(r, 4000); }); }
  const k = ease((t - s.t0) / Math.max(.1, s.t1 - s.t0)), z = lerp(s.z0 || 1.02, s.z1 || 1.1, k);
  VID.style.transform = `scale(${z}) translate(${(s.dx || 0) * k}px, ${(s.dy || 0) * k}px)`;
  const want = (s.ss || 0) + (t - s.t0) * (s.rate || 1);
  if (Math.abs(VID.currentTime - want) > 0.001) { await new Promise(r => { const done = () => { VID.removeEventListener('seeked', done); r(); }; VID.addEventListener('seeked', done); VID.currentTime = want; setTimeout(r, 3000); }); }
}
function shotAt(t) { for (const s of SHOTS) if (t >= s.t0 && t < s.t1) return s; return SHOTS[SHOTS.length - 1]; }
async function render(t) {
  const s = shotAt(t); await setVideo(s, t);
  X.clearRect(0, 0, W, H); X.save(); K[s.k](t, s); X.restore();
  // short white flash on hard cuts marked with flash
  if (s.flash && t - s.t0 < .12) { X.fillStyle = `rgba(255,255,255,${1 - (t - s.t0) / .12})`; X.fillRect(0, 0, W, H); }
  if (!s.noLabel) topLabel();
}
window.render = render;
