// doc01b (DOC05 Couney): the full episode. Chapters P1-P8 + ending, keyed to narration words (window.WORDS from words.js).
'use strict';
const G = window.LAYOUT.groups, END = window.LAYOUT.end;
window.DUR = END;
const norm = s => s.toLowerCase().replace(/[^a-z0-9]/g, '');
const WN = window.WORDS.map(w => norm(w.w));
window.MISSING = [];
// time of the first word of `ph` at or after `from`
function at(ph, from = 0) {
  const tk = ph.split(/\s+/).map(norm).filter(Boolean);
  for (let i = 0; i < WN.length; i++) {
    if (window.WORDS[i].t < from - 0.01) continue;
    let ok = true; for (let k = 0; k < tk.length; k++) if (WN[i + k] !== tk[k]) { ok = false; break; }
    if (ok) return window.WORDS[i].t;
  }
  window.MISSING.push(ph); console.error('MISSING phrase: ' + ph); return NaN;
}
const gs = g => G[g].start;

// ---------- building blocks ----------
function nameplate(title, sub, t0, t, dur = 4.6) {
  const r = prog(t, t0, t0 + 0.5) * (1 - prog(t, t0 + dur - 0.4, t0 + dur));
  if (r <= 0) return;
  const x = 96, y = H - 210, k = easeOut(r);
  ctx.save(); ctx.globalAlpha = r;
  const w = Math.max(tw(title, { size: 46, weight: 600, spacing: 3 }), tw(sub, { size: 24, font: 'Inter', weight: 400, spacing: 2 })) + 60;
  ctx.beginPath(); ctx.rect(x, y - 10, w * k, 130); ctx.clip();
  const g = ctx.createLinearGradient(x, 0, x + w, 0); g.addColorStop(0, 'rgba(6,8,10,0.82)'); g.addColorStop(1, 'rgba(6,8,10,0)');
  ctx.fillStyle = g; ctx.fillRect(x, y - 10, w, 130);
  ctx.fillStyle = ACC; ctx.fillRect(x, y, 6, 106);
  text(title, x + 28, y + 52, { size: 46, weight: 600, spacing: 3 });
  text(sub, x + 30, y + 92, { size: 24, font: 'Inter', weight: 400, spacing: 2, color: '#cfc9bd' });
  ctx.restore();
}
function bigNum(s, sub, t0, t, o = {}) {
  const a = prog(t, t0, t0 + 0.4) * (o.t1 ? 1 - prog(t, o.t1 - 0.4, o.t1) : 1);
  if (a <= 0) return;
  if (o.dim) black(o.dim * a);
  const y = o.y || H / 2 + 60;
  text(s, o.x || W / 2, y, { size: o.size || 200, weight: 600, align: o.align || 'center', alpha: a, color: o.color || '#f4f1ea', shadow: 30 });
  if (sub) text(sub, o.x || W / 2, y + 80, { size: o.subSize || 40, spacing: 12, weight: 400, align: o.align || 'center', alpha: a * prog(t, t0 + 0.2, t0 + 0.7), color: o.subColor || ACC, shadow: 12 });
}
function countTo(n, t0, t, d = 1.2) { return Math.round(lerp(0, n, easeOut(prog(t, t0, t0 + d)))); }
const fmt = n => n.toLocaleString('en-US');
function blurBG(img, k) {
  if (!img) return;
  ctx.save(); ctx.filter = 'blur(26px) brightness(0.32) saturate(0.4)';
  const s = Math.max(W / img.width, H / img.height) * (1.15 + 0.05 * k);
  ctx.drawImage(img, W / 2 - img.width * s / 2, H / 2 - img.height * s / 2, img.width * s, img.height * s); ctx.restore();
}
// archive photo inside a frame, on a blurred copy of itself
function framed(img, k, o = {}) {
  if (!img) return;
  blurBG(img, k);
  const maxW = W * (o.mw || 0.62), maxH = H * (o.mh || 0.7);
  const s = Math.min(maxW / img.width, maxH / img.height) * lerp(1.0, o.zoom || 1.06, k);
  const w = img.width * s, h = img.height * s, x = W / 2 - w / 2 + (o.dx || 0), y = H / 2 - h / 2 - 20 + (o.dy || 0);
  ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.7)'; ctx.shadowBlur = 40; ctx.fillStyle = '#e9e4d8'; ctx.fillRect(x - 8, y - 8, w + 16, h + 16); ctx.restore();
  ctx.save(); ctx.filter = o.filter || 'saturate(0.6) contrast(1.08) brightness(0.92) sepia(0.12)'; ctx.drawImage(img, x, y, w, h); ctx.restore();
  return { x, y, w, h };
}
function typeText(s, t0, t, x, y, o = {}) {
  if (t < t0) return;
  const n = Math.floor((t - t0) / (o.cps || 0.05));
  text(s.slice(0, n), x, y, { size: o.size || 40, font: 'Courier Prime', weight: 400, spacing: 2, align: o.align || 'left', alpha: o.alpha == null ? 1 : o.alpha, color: o.color || '#f4f1ea', shadow: 10 });
}
function person(x, y, s, col) {
  ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x, y - 46 * s, 15 * s, 0, 7); ctx.fill();
  ctx.beginPath(); ctx.roundRect(x - 20 * s, y - 26 * s, 40 * s, 52 * s, 14 * s); ctx.fill();
}
function chapterCard(n, title, t, a, b, img) {
  const k = prog(t, a, b);
  if (img) { photo(IMG[img], lerp(1.1, 1.18, k), 0.5, 0.5, 'saturate(0.3) brightness(0.35) contrast(1.1)'); } else black(1);
  const al = prog(t, a + 0.15, a + 0.7) * (1 - prog(t, b - 0.35, b));
  text(String(n).padStart(2, '0'), W / 2, H / 2 - 40, { size: 150, weight: 600, align: 'center', alpha: al, color: ACC, shadow: 20 });
  const lw = 360 * easeOut(prog(t, a + 0.3, a + 1.1));
  ctx.save(); ctx.globalAlpha = al; ctx.fillStyle = '#f4f1ea'; ctx.fillRect(W / 2 - lw / 2, H / 2 + 2, lw, 2); ctx.restore();
  text(title, W / 2, H / 2 + 92, { size: 64, weight: 500, spacing: 16, align: 'center', alpha: al * prog(t, a + 0.4, a + 1.0), shadow: 14 });
  black(1 - prog(t, a, a + 0.35));
}
const CHO = [];   // chapter overlays inside a running group: [t0, n, title]
function chapterOverlay(t) {
  for (const [t0, n, title] of CHO) {
    const r = prog(t, t0, t0 + 0.5) * (1 - prog(t, t0 + 3.2, t0 + 3.7));
    if (r <= 0) continue;
    black(0.35 * r);
    text(String(n).padStart(2, '0'), 110, 210, { size: 110, weight: 600, alpha: r, color: ACC, shadow: 16 });
    text(title, 112, 290, { size: 54, weight: 500, spacing: 12, alpha: r, shadow: 14 });
  }
}

// ---------- shot types ----------
function PH(t, a, b, o) {
  const k = prog(t, a, b);
  const sh = o.shake ? (t > o.shake && t < o.shake + 0.9 ? (1 - prog(t, o.shake, o.shake + 0.9)) * 14 : 0) : 0;
  ctx.save(); ctx.translate(Math.sin(t * 90) * sh, Math.cos(t * 77) * sh);
  const P = photo(IMG[o.img], lerp(o.s0 || 1.04, o.s1 || 1.16, k), lerp(o.fx0 == null ? 0.5 : o.fx0, o.fx1 == null ? (o.fx0 == null ? 0.5 : o.fx0) : o.fx1, k), lerp(o.fy0 == null ? 0.5 : o.fy0, o.fy1 == null ? (o.fy0 == null ? 0.5 : o.fy0) : o.fy1, k), o.filter);
  ctx.restore();
  if (o.dark) black(o.dark);
  if (o.fx) o.fx(t, P, k);
  for (const L of o.labels || []) label(L[0], L[2] || 80, L[3] || H - 170, prog(t, L[1], L[1] + 0.5) * (L[4] ? 1 - prog(t, L[4] - 0.3, L[4]) : 1), { size: L[5] || 30 });
  if (o.name) nameplate(o.name[0], o.name[1], o.name[2], t, o.name[3]);
  if (o.credit) credit(o.credit, fadeIO(t, a + 0.2, b - 0.1));
}
function FR(t, a, b, o) {
  const k = prog(t, a, b);
  const r = framed(IMG[o.img], k, o);
  if (o.fx) o.fx(t, r, k);
  for (const L of o.labels || []) label(L[0], L[2] || 80, L[3] || H - 170, prog(t, L[1], L[1] + 0.5) * (L[4] ? 1 - prog(t, L[4] - 0.3, L[4]) : 1), { size: L[5] || 30 });
  if (o.name) nameplate(o.name[0], o.name[1], o.name[2], t, o.name[3]);
  if (o.credit) credit(o.credit, fadeIO(t, a + 0.2, b - 0.1));
}
function goldLine(v, pts, k, o = {}) {
  if (k <= 0) return;
  const P = pts.map(p => proj(v, p[0], p[1]));
  let total = 0; for (let i = 1; i < P.length; i++) total += Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]);
  let left = total * k;
  ctx.save(); ctx.strokeStyle = o.col || '#f2c14e'; ctx.lineWidth = o.w || 4; ctx.lineCap = 'round'; ctx.shadowColor = 'rgba(242,193,78,0.8)'; ctx.shadowBlur = 16;
  if (o.dash) ctx.setLineDash(o.dash);
  ctx.beginPath(); ctx.moveTo(...P[0]); let end = P[0];
  for (let i = 1; i < P.length && left > 0; i++) {
    const d = Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]), f = Math.min(1, left / d);
    end = [lerp(P[i - 1][0], P[i][0], f), lerp(P[i - 1][1], P[i][1], f)]; ctx.lineTo(...end); left -= d;
  }
  ctx.stroke(); ctx.restore();
  return end;
}
function arc(a, b, n = 24, bend = 0.25) {   // curved route between two lon/lat points
  const mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2, dx = b[0] - a[0], dy = b[1] - a[1];
  const cx = mx - dy * bend, cy = my + dx * bend, P = [];
  for (let i = 0; i <= n; i++) { const u = i / n; P.push([(1 - u) ** 2 * a[0] + 2 * (1 - u) * u * cx + u * u * b[0], (1 - u) ** 2 * a[1] + 2 * (1 - u) * u * cy + u * u * b[1]]); }
  return P;
}
function MP(t, a, b, o) {
  const v = lerpView(o.v0, o.v1 || o.v0, ease(prog(t, a + (o.z0 || 0), o.z1 ? a + o.z1 : b)));
  drawMap(v, { sea: o.sea, bright: o.bright }); mapLook(t);
  for (const it of o.items || []) {
    if (t < it.at) continue;
    const r = prog(t, it.at, it.at + (it.f || 0.5)) * (it.until ? 1 - prog(t, it.until - 0.3, it.until) : 1);
    if (r <= 0) continue;
    const [x, y] = it.lon != null ? proj(v, it.lon, it.lat) : [0, 0];
    if (it.k === 'pin') { townDot(v, it.lon, it.lat, it.txt, r); }
    else if (it.k === 'glow') { glow(x, y, it.r || 60, r, it.pulse ? t : 0); if (it.txt) text(it.txt, x, y + (it.ty || 64), { size: 24, spacing: 4, align: 'center', alpha: r, shadow: 10 }); }
    else if (it.k === 'mark') marker(x, y, r, it.solid, it.txt);
    else if (it.k === 'lab') mapLab(it.txt, x, y, { size: it.size || 30, alpha: r * (it.alpha || 1), spacing: it.sp, weight: it.w, color: it.col });
    else if (it.k === 'line') { const e = goldLine(v, it.pts, prog(t, it.at, it.at + (it.dur || 2)), it); if (it.ship && e) { ctx.save(); ctx.fillStyle = '#f4f1ea'; ctx.beginPath(); ctx.arc(e[0], e[1], 7, 0, 7); ctx.fill(); ctx.restore(); } }
    else if (it.k === 'x') {
      const s = 26, kk = easeOut(r);
      ctx.save(); ctx.strokeStyle = ACC; ctx.lineWidth = 7; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(x - s, y - s); ctx.lineTo(lerp(x - s, x + s, Math.min(1, kk * 2)), lerp(y - s, y + s, Math.min(1, kk * 2)));
      if (kk > 0.5) { ctx.moveTo(x + s, y - s); ctx.lineTo(lerp(x + s, x - s, (kk - 0.5) * 2), lerp(y - s, y + s, (kk - 0.5) * 2)); } ctx.stroke(); ctx.restore();
      if (it.txt) label(it.txt, x + 50, y - 26, r, { size: 26 });
    }
    else if (it.k === 'cloud') {   // drifting plutonium dust
      const g = prog(t, it.at, it.at + (it.dur || 5));
      ctx.save(); ctx.globalCompositeOperation = 'screen';
      for (let i = 0; i < 26; i++) {
        const src = it.src[i % it.src.length], [sx, sy] = proj(v, src[0], src[1]);
        const ang = (it.dir || -0.6) + (rnd(i + 3) - 0.5) * 1.2, d = g * (60 + rnd(i) * 320);
        const cx = sx + Math.cos(ang) * d, cy = sy + Math.sin(ang) * d, rr = 40 + g * (60 + rnd(i + 9) * 120);
        const gr = ctx.createRadialGradient(cx, cy, 0, cx, cy, rr); gr.addColorStop(0, `rgba(232,40,20,${0.22 * r})`); gr.addColorStop(1, 'rgba(232,40,20,0)');
        ctx.fillStyle = gr; ctx.beginPath(); ctx.arc(cx, cy, rr, 0, 7); ctx.fill();
      }
      ctx.restore();
      if (it.txt) label(it.txt, x + 60, y - 160, prog(t, it.at + 1.2, it.at + 1.8), { size: 30 });
    }
    else if (it.k === 'grid') {   // Bayesian search grid, squares warming toward the hot cell
      const gsz = it.gs || 64, hx = x, hy = y;
      ctx.save(); ctx.globalAlpha = r;
      for (let i = -7; i <= 7; i++) for (let j = -4; j <= 4; j++) {
        const cx = hx + i * gsz, cy = hy + j * gsz, d = Math.hypot(i + (it.offx || 0), j + (it.offy || 0));
        const heat = clamp(prog(t, it.at + 0.4, it.at + (it.dur || 3)) * Math.exp(-d * 0.45) * 1.25 + 0.05 * rnd(i * 13 + j));
        ctx.strokeStyle = 'rgba(150,200,230,0.28)'; ctx.lineWidth = 1; ctx.strokeRect(cx - gsz / 2, cy - gsz / 2, gsz, gsz);
        ctx.fillStyle = `rgba(${Math.round(lerp(60, 255, heat))},${Math.round(lerp(120, 70, heat))},${Math.round(lerp(200, 30, heat))},${0.08 + 0.42 * heat})`;
        ctx.fillRect(cx - gsz / 2 + 1, cy - gsz / 2 + 1, gsz - 2, gsz - 2);
      }
      ctx.restore();
      if (it.txt) label(it.txt, 80, 80, r, { size: 28 });
    }
    else if (it.k === 'stamp') {
      const s = lerp(1.6, 1, easeOut(prog(t, it.at, it.at + 0.25)));
      ctx.save(); ctx.translate(W / 2 + (it.dx || 0), H / 2 + (it.dy || 0)); ctx.rotate(-0.08); ctx.scale(s, s); ctx.globalAlpha = r;
      const w = tw(it.txt, { size: 70, weight: 600, spacing: 6 }) + 70;
      ctx.strokeStyle = '#e8180f'; ctx.lineWidth = 8; ctx.strokeRect(-w / 2, -70, w, 140); ctx.restore();
      ctx.save(); ctx.translate(W / 2 + (it.dx || 0), H / 2 + (it.dy || 0)); ctx.rotate(-0.08); ctx.scale(s, s);
      text(it.txt, 0, 24, { size: 70, weight: 600, spacing: 6, align: 'center', alpha: r, color: '#ff3a2a' });
      if (it.sub) text(it.sub, 0, 110 + 20, { size: 30, spacing: 10, align: 'center', alpha: r, color: '#f4f1ea', shadow: 10 });
      ctx.restore();
    }
    else if (it.k === 'hatch') {
      const rr = it.r || 120;
      ctx.save(); ctx.beginPath(); ctx.ellipse(x, y, rr * 1.4, rr, -0.5, 0, 7); ctx.clip();
      ctx.fillStyle = `rgba(232,24,15,${0.25 * r})`; ctx.fillRect(x - 400, y - 400, 800, 800);
      ctx.strokeStyle = `rgba(255,80,50,${0.75 * r})`; ctx.lineWidth = 3;
      for (let i = -30; i < 30; i++) { ctx.beginPath(); ctx.moveTo(x - 400 + i * 22, y + 400); ctx.lineTo(x + 400 + i * 22, y - 400); ctx.stroke(); }
      ctx.restore();
      ctx.save(); ctx.strokeStyle = `rgba(255,90,60,${r})`; ctx.lineWidth = 3; ctx.beginPath(); ctx.ellipse(x, y, rr * 1.4, rr, -0.5, 0, 7); ctx.stroke(); ctx.restore();
      if (it.txt) label(it.txt, x + rr * 1.5, y - rr, r, { size: 30 });
    }
    else if (it.k === 'note') text(it.txt, 80, H - 60, { size: 22, spacing: 6, weight: 300, alpha: 0.75 * r, shadow: 6 });
  }
  mapHUD(v, fadeIO(t, a + 0.3, b - 0.1));
  if (o.credit !== false) credit(o.credit || 'Satellite: Sentinel-2 cloudless by EOX (Copernicus Sentinel data 2016)', fadeIO(t, a + 0.2, b - 0.1) * 0.8);
  if (o.fx) o.fx(t, v);
  if (o.name) nameplate(o.name[0], o.name[1], o.name[2], t, o.name[3]);
}

// ---------- illustrations ----------
function ILL_label(t, a) { label('ILLUSTRATION', 80, 80, prog(t, a + 0.3, a + 0.8), { size: 24 }); }
const INK = '#07090c';
// standing / walking figure; o.helmet for a 1950 London policeman, o.carry for a man carrying a block
function figure(x, y, s, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.fillStyle = INK; ctx.strokeStyle = INK; ctx.lineCap = 'round';
  const st = o.step || 0;
  ctx.beginPath(); ctx.arc(0, -168, 18, 0, 7); ctx.fill();
  if (o.helmet) { ctx.beginPath(); ctx.moveTo(-17, -170); ctx.quadraticCurveTo(-14, -214, 0, -218); ctx.quadraticCurveTo(14, -214, 17, -170); ctx.fill(); ctx.fillRect(-22, -172, 44, 6); }
  ctx.beginPath(); ctx.roundRect(-26, -150, 52, o.helmet ? 112 : 92, 16); ctx.fill();
  ctx.lineWidth = 15; ctx.beginPath(); ctx.moveTo(-9, -60); ctx.lineTo(-9 + st * 18, 0); ctx.moveTo(9, -60); ctx.lineTo(9 - st * 18, 0); ctx.stroke();
  if (o.carry) { ctx.fillStyle = '#6e3a2a'; ctx.fillRect(-40, -150, 80, 52); ctx.fillStyle = INK; }
  if (o.torch) { ctx.lineWidth = 11; ctx.beginPath(); ctx.moveTo(20, -132); ctx.lineTo(48, -110); ctx.stroke(); }
  ctx.restore();
}

// ---------- illustrations ----------
function note(s, t0, t, x, y, o = {}) {   // typed text on a dark plate, readable on every photo look
  if (t < t0) return; const size = o.size || 40, w = tw(s, { size, font: 'Courier Prime', weight: 400, spacing: 2 }) + 44, k = easeOut(prog(t, t0, t0 + 0.35));
  ctx.save(); ctx.fillStyle = 'rgba(8,10,12,0.82)'; ctx.fillRect(x - 22, y - size * 0.95, w * k, size * 1.32); ctx.fillStyle = ACC; ctx.fillRect(x - 22, y - size * 0.95, 6, size * 1.32); ctx.restore();
  typeText(s, t0, t, x, y, { cps: 0.028, ...o });   // finishes with the spoken words
}
function foot(t, t0) { const k = prog(t, t0 - 0.2, t0 + 0.4), g = ctx.createLinearGradient(0, H - 520, 0, H); g.addColorStop(0, 'rgba(5,6,8,0)'); g.addColorStop(0.55, `rgba(5,6,8,${0.72 * k})`); g.addColorStop(1, `rgba(5,6,8,${0.9 * k})`); ctx.fillStyle = g; ctx.fillRect(0, H - 520, W, 520); }
function lampGlow(x, y, r, a) { ctx.save(); ctx.globalCompositeOperation = 'screen'; const g = ctx.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, `rgba(255,205,130,${a})`); g.addColorStop(0.3, `rgba(255,170,85,${a * 0.4})`); g.addColorStop(1, 'rgba(255,150,60,0)'); ctx.fillStyle = g; ctx.fillRect(x - r, y - r, 2 * r, 2 * r); ctx.restore(); }
function redStamp(s, t0, t, x, y, col) {
  const k = prog(t, t0, t0 + 0.2); if (k <= 0) return; const q = lerp(1.6, 1, easeOut(k));
  ctx.save(); ctx.translate(x, y); ctx.rotate(-0.09); ctx.scale(q, q); ctx.globalAlpha = k; const w = tw(s, { size: 170, weight: 700, spacing: 14 }) + 90;
  ctx.fillStyle = 'rgba(8,8,10,0.55)'; ctx.fillRect(-w / 2, -135, w, 200); ctx.strokeStyle = col; ctx.lineWidth = 11; ctx.strokeRect(-w / 2, -135, w, 200); text(s, 0, 28, { size: 170, weight: 700, spacing: 14, align: 'center', color: col, alpha: k }); ctx.restore();
}
function endCard(t, a, b) {
  black(1);
  const al = prog(t, a + 0.3, a + 1.3);
  text('TINY TOWN TALES', W / 2, H / 2 - 30, { size: 96, weight: 600, spacing: 20, align: 'center', alpha: al });
  const lw = 420 * easeOut(prog(t, a + 0.6, a + 1.6));
  ctx.save(); ctx.globalAlpha = al; ctx.fillStyle = ACC; ctx.fillRect(W / 2 - lw / 2, H / 2 + 6, lw, 3); ctx.restore();
  text('BIG TRUE STORIES, TOLD SMALL', W / 2, H / 2 + 70, { size: 34, weight: 300, spacing: 14, align: 'center', alpha: al * prog(t, a + 0.9, a + 1.8), color: '#d9d3c7' });
  text('SOURCES AND PHOTO CREDITS IN THE DESCRIPTION', W / 2, H - 120, { size: 24, weight: 300, spacing: 8, align: 'center', alpha: 0.8 * prog(t, a + 1.4, a + 2.2), color: '#bdb6a8' });
}


// ---------- DOC05 episode settings ----------
window.EP_YEAR_DEFAULT = '1904';
window.EP_YEAR = { 'ayp_int.jpg': '1909', 'luna_night.jpg': '1905', 'dream_1907.jpg': '1907', 'dream_tower.jpg': '1907', 'luna_pan.jpg': '1907', 'portland.jpg': '1905' };
window.EP_PLACES = { 'ayp_int.jpg': 'SEATTLE', 'pike_nurse.jpg': 'ST. LOUIS', 'pike_bath.jpg': 'ST. LOUIS', 'pike_grads.jpg': 'ST. LOUIS', 'pike_bldg.jpg': 'ST. LOUIS', 'luna_night.jpg': 'LUNA PARK', 'dream_1907.jpg': 'DREAMLAND', 'dream_tower.jpg': 'DREAMLAND', 'luna_pan.jpg': 'CONEY ISLAND', 'portland.jpg': 'PORTLAND' };
const JTB = 'Baby incubator exhibit, St. Louis, 1904 · Jessie Tarbox Beals (attributed), public domain';
const CR = { ayp_int: 'Baby incubator exhibit, Seattle, 1909 · Frank H. Nowell, public domain', pike_nurse: JTB, pike_bath: JTB, pike_grads: JTB, pike_bldg: 'Baby incubator building, St. Louis, 1904 · public domain', portland: 'Infant incubators, Portland, 1905 · public domain', luna_night: 'Luna Park, Coney Island, 1905 · public domain', dream_1907: 'Dreamland, Coney Island, 1907 · Eugene Wemlinger / Brooklyn Museum', dream_tower: 'Dreamland, Coney Island, 1907 · public domain', luna_pan: 'Coney Island, about 1907 · Library of Congress, public domain' };
window.FILES = Object.keys(CR).map(k => k + '.jpg');
const ph = (img, o = {}) => Object.assign({ img: img + '.jpg', s0: 1.03, s1: 1.1, fx0: 0.5, fy0: 0.5, credit: CR[img] }, o);
const CI = [-73.978, 40.575], CREAM = '#efe4c8';

// ---------- DOC05 cards and illustrations ----------
function boxUnit(x, y, s, lit, t, i = 0) {   // one incubator: steel legs, glass door, warm light, a swaddled baby
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  if (lit > 0) lampGlow(0, -190, 250, 0.42 * lit * (1 + 0.05 * Math.sin(t * 1.7 + i)));
  ctx.strokeStyle = '#8d929a'; ctx.lineWidth = 9; for (const q of [-78, 78]) { ctx.beginPath(); ctx.moveTo(q, -90); ctx.lineTo(q, 0); ctx.stroke(); }
  ctx.fillStyle = '#7d838c'; ctx.fillRect(-9, -345, 18, 48); ctx.beginPath(); ctx.arc(0, -348, 17, 0, 7); ctx.fill();   // chimney
  const g = ctx.createLinearGradient(-95, 0, 95, 0); g.addColorStop(0, '#5b616a'); g.addColorStop(0.5, '#b4bac2'); g.addColorStop(1, '#4b5058'); ctx.fillStyle = g; ctx.beginPath(); ctx.roundRect(-95, -300, 190, 212, 10); ctx.fill();
  ctx.fillStyle = '#14100d'; ctx.fillRect(-76, -280, 152, 170);
  if (lit > 0) { const r = ctx.createRadialGradient(0, -190, 0, 0, -190, 130); r.addColorStop(0, `rgba(255,214,150,${0.95 * lit})`); r.addColorStop(1, `rgba(205,110,45,${0.55 * lit})`); ctx.fillStyle = r; ctx.fillRect(-76, -280, 152, 170);
    ctx.globalAlpha = lit; ctx.fillStyle = '#fbf3e2'; ctx.beginPath(); ctx.roundRect(-62, -142, 124, 28, 12); ctx.fill(); ctx.beginPath(); ctx.ellipse(12, -156, 44, 20 + Math.sin(t * 2.2 + i) * 0.9, 0, 0, 7); ctx.fill(); ctx.fillStyle = '#d99f7e'; ctx.beginPath(); ctx.arc(-38, -158, 17, 0, 7); ctx.fill(); ctx.fillStyle = '#fbf3e2'; ctx.beginPath(); ctx.arc(-41, -162, 17, 2.2, 5.6); ctx.fill(); ctx.globalAlpha = 1; }
  ctx.strokeStyle = 'rgba(255,255,255,0.28)'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(-60, -130); ctx.lineTo(10, -270); ctx.moveTo(-28, -120); ctx.lineTo(48, -272); ctx.stroke(); ctx.restore();
}
function room() { const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#11161d'); g.addColorStop(0.7, '#1d2329'); g.addColorStop(0.71, '#0c0e12'); g.addColorStop(1, '#050608'); ctx.fillStyle = g; ctx.fillRect(-200, -200, W + 400, H + 400); }
function couney(x, y, s) {   // the incubator doctor from behind: derby, long coat, cane
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.fillStyle = INK; ctx.strokeStyle = INK; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.arc(8, -330, 32, 0, 7); ctx.fill(); ctx.beginPath(); ctx.ellipse(8, -350, 34, 32, 0, Math.PI, 0); ctx.fill(); ctx.beginPath(); ctx.ellipse(8, -349, 52, 8, 0, 0, 7); ctx.fill();
  ctx.beginPath(); ctx.moveTo(-28, -300); ctx.quadraticCurveTo(-82, -285, -84, -210); ctx.lineTo(-78, -40); ctx.lineTo(78, -40); ctx.lineTo(82, -215); ctx.quadraticCurveTo(78, -285, 40, -300); ctx.fill();
  ctx.fillRect(-46, -44, 34, 48); ctx.fillRect(14, -44, 34, 48);
  ctx.lineWidth = 26; ctx.beginPath(); ctx.moveTo(68, -262); ctx.lineTo(104, -168); ctx.stroke(); ctx.lineWidth = 9; ctx.beginPath(); ctx.moveTo(108, 0); ctx.lineTo(108, -168); ctx.arc(94, -168, 14, 0, Math.PI, true); ctx.stroke(); ctx.restore();
}
function doctorScene(t, a, b, o) {   // silhouette in front of the lit row
  room(); const z = lerp(o.z0 || 1, o.z1 || 1.07, ease(prog(t, a, b))); ctx.save(); ctx.translate(W / 2, H * 0.6); ctx.scale(z, z); ctx.translate(-W / 2, -H * 0.6);
  for (let i = 0; i < 7; i++) boxUnit(150 + i * 270, 800, 1.25, o.off ? 1 - prog(t, o.off + i * 0.12, o.off + 0.5 + i * 0.12) : easeOut(prog(t, a + i * 0.09, a + 0.5 + i * 0.09)), t, i);
  couney(o.x || 1330, 1010, 1.75); ctx.restore(); ILL_label(t, a);
  if (o.ask) { const k = easeOut(prog(t, o.ask, o.ask + 0.5)); black(0.35 * k); text('?', 560, H / 2 + 190, { size: 620 * lerp(1.1, 1, k), weight: 700, align: 'center', color: ACC, alpha: k, shadow: 40 }); }
  if (o.n) note(o.n[0], o.n[1], t, 80, H - 90, { size: 66 });
}
function signCard(t, a, b, o) {   // the sign over the door, bulbs running round it
  cover(IMG['luna_night.jpg'], 0, 0, W, H, lerp(1.15, 1.22, prog(t, a, b)), 0.5, 0.5, 'grayscale(0.6) brightness(0.3) blur(5px)');
  const s = lerp(0.97, 1.03, prog(t, a, b)); ctx.save(); ctx.translate(W / 2, H / 2 - 10); ctx.scale(s, s);
  ctx.shadowColor = 'rgba(0,0,0,0.8)'; ctx.shadowBlur = 60; ctx.fillStyle = '#7a1a14'; ctx.beginPath(); ctx.roundRect(-760, -300, 1520, 600, 26); ctx.fill(); ctx.shadowColor = 'transparent'; ctx.fillStyle = CREAM; ctx.fillRect(-690, -232, 1380, 464); ctx.fillStyle = `rgba(14,8,6,${0.86 * (1 - ease(prog(t, o.l1 - 0.5, o.l1)))})`; ctx.fillRect(-690, -232, 1380, 464);
  const N = 84, per = 2 * (1450 + 530); for (let i = 0; i < N; i++) { let d = i / N * per, x, y; if (d < 1450) { x = -725 + d; y = -265; } else if (d < 1980) { x = 725; y = -265 + d - 1450; } else if (d < 3430) { x = 725 - (d - 1980); y = 265; } else { x = -725; y = 265 - (d - 3430); }
    const on = i / N > prog(t, a + 0.2, o.l1 - 0.3) ? 0.12 : (i + Math.floor(t * 5)) % 3 ? 1 : 0.35; ctx.fillStyle = `rgba(255,222,150,${on})`; ctx.beginPath(); ctx.arc(x, y, 10, 0, 7); ctx.fill(); if (on === 1) lampGlow(x, y, 42, 0.5); }
  const K = (q, d = 0.3) => easeOut(prog(t, q - 0.1, q + d)), L = (q, y, size, at0, col) => { const k = K(at0); if (k > 0) { ctx.save(); ctx.translate(0, y); ctx.scale(lerp(1.15, 1, k), lerp(1.15, 1, k)); text(q, 0, 0, { size, weight: 700, spacing: 12, align: 'center', color: col, alpha: k }); ctx.restore(); } };
  L('LIVING BABIES', -30, 172, o.l1, '#7a1a14'); L('IN INCUBATORS', 145, 128, o.l2, '#231c16'); ctx.restore();
  label('RECONSTRUCTION', 80, 60, prog(t, a + 0.3, a + 0.8), { size: 24 });
}
function ticketCard(t, a, b) {
  room(); lampGlow(W / 2, H / 2, 900, 0.35); const e = easeOut(prog(t, a, a + 0.6)), s = lerp(1.12, 1, e) * lerp(1, 1.04, prog(t, a, b));
  ctx.save(); ctx.translate(W / 2, H / 2); ctx.rotate(lerp(-0.16, -0.05, e)); ctx.scale(s, s); ctx.shadowColor = 'rgba(0,0,0,0.8)'; ctx.shadowBlur = 60; ctx.fillStyle = '#e3b564'; ctx.beginPath(); ctx.roundRect(-620, -270, 1240, 540, 20); ctx.fill(); ctx.shadowColor = 'transparent';
  ctx.strokeStyle = '#6b2c18'; ctx.lineWidth = 6; ctx.strokeRect(-585, -235, 1170, 470); ctx.setLineDash([12, 12]); ctx.beginPath(); ctx.moveTo(360, -235); ctx.lineTo(360, 235); ctx.stroke(); ctx.setLineDash([]);
  text('ADMIT ONE', -110, -140, { size: 62, weight: 500, spacing: 18, align: 'center', color: '#6b2c18' }); text('25¢', -110, 110, { size: 270, weight: 700, align: 'center', color: '#6b2c18' }); text('INFANT INCUBATORS', -110, 200, { size: 44, weight: 500, spacing: 10, align: 'center', color: '#6b2c18' });
  ctx.save(); ctx.translate(475, 0); ctx.rotate(Math.PI / 2); text('No. 06500', 0, 18, { size: 54, font: 'Courier Prime', align: 'center', color: '#6b2c18' }); ctx.restore(); ctx.restore(); label('RECONSTRUCTION', 80, 60, prog(t, a + 0.3, a + 0.8), { size: 24 });
}
function lives(t, a, b, o) {   // one small light for every life he claimed: 6,500 dots
  ctx.fillStyle = '#07090d'; ctx.fillRect(0, 0, W, H); const k = ease(prog(t, a + 0.1, o.full)), n = Math.round(6500 * k), C = 125;
  for (let i = 0; i < n; i++) { const r = Math.floor(rnd(i * 1.37 + 5) * 52), c = i % C; const x = 28 + c * 15.05, y = 26 + ((Math.floor(i / C) * 31 + 7 * (c % 3)) % 52) * 20; const q = 0.35 + 0.65 * Math.abs(Math.sin(t * 0.9 + i * 1.7)); ctx.fillStyle = `rgba(255,${185 + (i % 40)},${110 + (i % 50)},${q})`; ctx.fillRect(x, y, 5, 5); }
  const g = ctx.createRadialGradient(W / 2, H / 2, 100, W / 2, H / 2, 760); g.addColorStop(0, 'rgba(5,6,9,0.93)'); g.addColorStop(0.55, 'rgba(5,6,9,0.75)'); g.addColorStop(1, 'rgba(5,6,9,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  text(fmt(n), W / 2, H / 2 + 60, { size: 290, weight: 700, align: 'center', shadow: 30 }); text('LIVES SAVED', W / 2, H / 2 + 150, { size: 54, weight: 500, spacing: 18, align: 'center', color: '#ffd9b0', alpha: prog(t, a + 0.4, a + 0.9) });
  text('BY HIS OWN COUNT', W / 2, H / 2 + 230, { size: 38, weight: 300, spacing: 14, align: 'center', color: '#d9d3c7', alpha: prog(t, o.own, o.own + 0.4) });
}
function diploma(t, a, b, o) {   // a medical degree with nothing on it
  bg('desk', 'brightness(0.6)'); const e = easeOut(prog(t, a, a + 0.6)), s = lerp(1.1, 1, e) * lerp(1, 1.05, prog(t, a, b));
  ctx.save(); ctx.translate(W / 2, H / 2 + lerp(80, 0, e)); ctx.rotate(0.015); ctx.scale(s * 0.93, s * 0.93); ctx.translate(0, 26); ctx.shadowColor = 'rgba(0,0,0,0.8)'; ctx.shadowBlur = 60; ctx.fillStyle = '#e9dfc6'; ctx.fillRect(-680, -420, 1360, 840); ctx.shadowColor = 'transparent'; ctx.strokeStyle = '#7b6a45'; ctx.lineWidth = 5; ctx.strokeRect(-645, -385, 1290, 770); ctx.lineWidth = 2; ctx.strokeRect(-630, -370, 1260, 740);
  const D = { align: 'center', color: '#2b2418' }; text('DOCTOR OF MEDICINE', 0, -250, { size: 92, weight: 600, spacing: 14, ...D }); ctx.fillStyle = '#7b6a45'; ctx.fillRect(-300, -215, 600, 3);
  const F = (q, y) => { text(q, -540, y, { size: 42, font: 'Courier Prime', color: '#4a402e' }); ctx.strokeStyle = '#8c7d5d'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(-190, y + 8); ctx.lineTo(540, y + 8); ctx.stroke(); };
  F('NAME', -120); F('UNIVERSITY', -20); F('THESIS', 80); F('LICENCE', 180); const nm = 'Martin A. Couney'; if (t > a + 0.4) text(nm.slice(0, Math.floor((t - a - 0.4) / 0.045)), -170, -124, { size: 52, font: 'Courier Prime', color: '#2b2418' });
  for (const [i, y] of [[0, -24], [1, 76], [2, 176]]) if (t > o.q + i * 0.35) text('?', 150, y, { size: 64, weight: 600, ...D, color: '#a3271c' }); ctx.restore();
  redStamp('NO RECORD', o.st, t, W / 2 + 60, H / 2 + 130, '#d3261a'); label('RECONSTRUCTION', 80, 60, prog(t, a + 0.3, a + 0.8), { size: 24 });
}
function titleCard(t, a, b) {
  black(1); const al = prog(t, a + 0.3, a + 1.2) * (1 - prog(t, b - 0.7, b - 0.1)), s = lerp(1.04, 1, ease(prog(t, a, b)));
  cover(IMG['luna_night.jpg'], 0, 0, W, H, lerp(1.2, 1.12, prog(t, a, b)), 0.5, 0.5, 'grayscale(0.7) brightness(0.24) contrast(1.15)'); black(1 - al);
  ctx.save(); ctx.translate(W / 2, H / 2); ctx.scale(s, s); ctx.translate(-W / 2, -H / 2); text('THE BABY SIDESHOW', W / 2, H / 2 - 4, { size: 140, weight: 600, spacing: 22, align: 'center', alpha: al, shadow: 20 });
  const lw = 720 * easeOut(prog(t, a + 0.7, a + 1.8)); ctx.save(); ctx.globalAlpha = al; ctx.fillStyle = ACC; ctx.fillRect(W / 2 - lw / 2, H / 2 + 30, lw, 4); ctx.restore();
  text('A TRUE STORY FROM CONEY ISLAND', W / 2, H / 2 + 104, { size: 42, weight: 300, spacing: 18, align: 'center', alpha: al * prog(t, a + 0.9, a + 1.8), color: '#d9d3c7' }); ctx.restore();
}

// ---------- the shot list ----------
const SH = [];
const S = (a, fn, o = {}) => SH.push([a, fn, o]);
const P0 = [];
function build() {
  window.NOPUNCH = [titleCard, endCard, signCard, ticketCard, lives, diploma, words];
  const N = (s, q, y, size = 64, color) => t => note(s, q, t, 80, y, { size, color }), all = (...f) => t => f.forEach(g => g(t));
  S(0, MP, { v0: { lon: -74.0, lat: 40.62, span: 1.5 }, v1: { lon: -73.978, lat: 40.578, span: 0.12 }, z0: 0.3, z1: 4.6, bright: 0.95, items: [{ k: 'glow', lon: CI[0], lat: CI[1], r: 70, at: 0.9, txt: 'CONEY ISLAND', pulse: 1, ty: 96 }], fx: t => { note('CONEY ISLAND, NEW YORK', 1.0, t, 80, H - 150, { size: 60 }); black(1 - prog(t, 0, 0.9)); } });
  const sn = at('a summer night');
  S(sn - 0.25, PH, ph('luna_night', { fx: all(N('A SUMMER NIGHT', sn, H - 170), N('EARLY 1900s', at('in the early') + 0.1, H - 85, 46, '#ffb27a')) }));
  const rc = at('there are roller'); S(rc - 0.25, PH, ph('dream_1907', { fx: N('ROLLER COASTERS', rc + 0.3, H - 130) }));
  const sw = at('there are sword'); S(sw - 0.25, PH, ph('luna_pan', { s0: 1.05, s1: 1.12, fx0: 0.3, fx1: 0.5, fx: N('SWORD SWALLOWERS', sw + 0.3, H - 130) }));
  const bt = at('and between them'); S(bt - 0.2, signCard, { l1: at('living babies'), l2: at('in incubators') });
  const tk = at('in incubators') + 1.15; S(tk, ticketCard);
  const inn = at('inside behind'); S(inn - 0.25, PH, ph('ayp_int', { fy0: 0.45, s1: 1.12, fx: N('BEHIND THE GLASS', inn + 0.3, H - 130) }));
  const bs = at('born too soon'); S(bs - 0.3, PH, ph('pike_nurse', { fy0: 0.42, fy1: 0.36, fx: N('BORN TOO SOON', bs, H - 130) }));
  const sm = at('some weigh'); S(sm - 0.25, PH, ph('pike_nurse', { s0: 1.5, s1: 1.62, fx0: 0.25, fy0: 0.5, plain: 1, fx: t => { foot(t, sm + 0.5); bigNum('UNDER 2 POUNDS', 'SOME OF THEM', sm + 0.5, t, { size: 140, y: H - 210, subColor: '#ffd9b0', subSize: 34 }); } }));
  const lk = at('it looks like'); S(lk - 0.25, PH, ph('dream_tower', { dark: 0.35, fx: N('THE CRUELEST SHOW ON EARTH?', at('cruelest show') - 0.2, H - 130) }));
  const ho = at('but most hospitals'); S(ho - 0.25, PH, ph('pike_bath', { fy0: 0.4, fx: N('MOST HOSPITALS HAD NOTHING', at('have nothing') - 0.5, H - 130) }));
  const mn = at('and the man'); S(mn - 0.25, doctorScene, { z0: 1.12, z1: 1.2 });
  const nc = at('never charges'); S(nc - 0.25, PH, ph('pike_grads', { fy0: 0.85, fx: t => { foot(t, nc + 0.5); bigNum('$0', 'WHAT THE PARENTS PAID', nc + 0.5, t, { size: 190, y: H - 220, subColor: '#ffd9b0', subSize: 38 }); } }));
  const dc = at('they call him'); S(dc - 0.25, doctorScene, { n: ['“THE INCUBATOR DOCTOR”', at('incubator doctor') - 0.2] });
  const sv = at('he will say'); S(sv - 0.2, lives, { full: at('thousand lives') + 0.2, own: sv + 1.1 });
  const pr = at('there is just'); S(pr - 0.25, doctorScene, { z0: 1.25, z1: 1.36, ask: at('one problem') - 0.1 });
  const nx = at('no one has'); S(nx - 0.3, diploma, { q: at('found proof') - 0.4, st: at('a doctor', nx) - 0.05 });
  S(at('a doctor', nx) + 1.7, titleCard, { xf: false });
  buildMain();
  SH.forEach((s, i) => s[3] = i + 1 < SH.length ? SH[i + 1][0] : END);
}
// ---------- render ----------
const OFF = document.createElement('canvas'); OFF.width = W; OFF.height = H; const offx = OFF.getContext('2d');
function drawShot(i, t) { const [a, fn, o, b] = SH[i]; ctx.save(); fn(t, a, b, o); ctx.restore(); }
window.render = function (t) { ctx = ctx0; ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H); return 'base'; };   // replaced by doc01c.js
(async () => {
  if (document.readyState === 'loading') await new Promise(r => addEventListener('DOMContentLoaded', r));   // scenes.js loads after this file
  makeGrain();
  const files = window.FILES;
  await Promise.all(files.map(load));
  await Promise.all(Object.keys(window.SAT).map(n => new Promise(r => { const i = new Image(); i.onload = () => { IMG['sat_' + n] = i; r(); }; i.onerror = () => { console.error('sat ' + n); r(); }; i.src = 'img/' + window.SAT[n].img; })));
  await document.fonts.load('600 40px Oswald'); await document.fonts.load('300 40px Oswald'); await document.fonts.load('500 40px Oswald'); await document.fonts.load('400 40px "Courier Prime"'); await document.fonts.load('400 20px Inter');
  build();
  window.SHOTS_N = SH.length; window.SH_T = SH.map(s => +(s[0] + Math.min(2.2, (s[3] - s[0]) * 0.6)).toFixed(2));
  if (window.afterBuild) window.afterBuild();
  window.render(0); window.ready = true;
})();
