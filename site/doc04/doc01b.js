// doc01b (DOC04 New York to Paris 1908): the full episode. Chapters P1-P8 + ending, keyed to narration words (window.WORDS from words.js).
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

// ---------- DOC04 illustrations ----------
function note(s, t0, t, x, y, o = {}) {   // typed text on a dark plate, readable on every photo look
  if (t < t0) return; const size = o.size || 40, w = tw(s, { size, font: 'Courier Prime', weight: 400, spacing: 2 }) + 44, k = easeOut(prog(t, t0, t0 + 0.35));
  ctx.save(); ctx.fillStyle = 'rgba(8,10,12,0.82)'; ctx.fillRect(x - 22, y - size * 0.95, w * k, size * 1.32); ctx.fillStyle = ACC; ctx.fillRect(x - 22, y - size * 0.95, 6, size * 1.32); ctx.restore();
  typeText(s, t0, t, x, y, { cps: 0.028, ...o });   // finishes with the spoken words
}
function foot(t, t0) { const k = prog(t, t0 - 0.2, t0 + 0.4), g = ctx.createLinearGradient(0, H - 520, 0, H); g.addColorStop(0, 'rgba(5,6,8,0)'); g.addColorStop(0.55, `rgba(5,6,8,${0.72 * k})`); g.addColorStop(1, `rgba(5,6,8,${0.9 * k})`); ctx.fillStyle = g; ctx.fillRect(0, H - 520, W, 520); }
function lampGlow(x, y, r, a) { ctx.save(); ctx.globalCompositeOperation = 'screen'; const g = ctx.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, `rgba(255,205,130,${a})`); g.addColorStop(0.3, `rgba(255,170,85,${a * 0.4})`); g.addColorStop(1, 'rgba(255,150,60,0)'); ctx.fillStyle = g; ctx.fillRect(x - r, y - r, 2 * r, 2 * r); ctx.restore(); }
// 1908 open touring car from the front quarter, dark, both lamps out
function flyer(x, y, s, t) {
  ctx.save(); ctx.translate(x, y + Math.sin(t * 9) * 1.2); ctx.scale(s, s); ctx.fillStyle = INK; ctx.strokeStyle = INK; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-300, -70); ctx.lineTo(-290, -190); ctx.lineTo(-150, -200); ctx.lineTo(-130, -130); ctx.lineTo(20, -140); ctx.lineTo(40, -175); ctx.lineTo(210, -170); ctx.lineTo(215, -70); ctx.closePath(); ctx.fillStyle = '#a39a86'; ctx.fill(); ctx.fillStyle = 'rgba(60,45,30,0.55)'; for (let i = 0; i < 26; i++) { ctx.beginPath(); ctx.arc(-285 + rnd(i) * 490, -78 - rnd(i + 40) * 34, 5 + rnd(i + 80) * 12, 0, 7); ctx.fill(); } ctx.fillStyle = 'rgba(0,0,0,0.35)'; for (let i = 0; i < 6; i++) ctx.fillRect(75 + i * 20, -150, 7, 46); ctx.fillStyle = '#4b4034';   // body, bonnet, mud, louvres
  ctx.beginPath(); ctx.ellipse(-250, -205, 70, 34, -0.1, 0, 7); ctx.fill(); ctx.beginPath(); ctx.ellipse(-190, -222, 40, 26, 0.2, 0, 7); ctx.fill(); ctx.fillStyle = '#17181c';   // baggage
  for (const [px, k] of [[-70, 1], [-20, 0.95]]) { ctx.beginPath(); ctx.arc(px, -238, 19 * k, 0, 7); ctx.fill(); ctx.beginPath(); ctx.roundRect(px - 28, -220, 56, 96, 16); ctx.fill(); ctx.fillRect(px - 24, -250, 48, 9); }
  ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(30, -150); ctx.lineTo(0, -196); ctx.stroke(); ctx.beginPath(); ctx.ellipse(-4, -198, 8, 26, -0.6, 0, 7); ctx.stroke();   // wheel
  ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(-292, -190); ctx.lineTo(-310, -330); ctx.stroke();   // flag pole and small flag
  ctx.save(); ctx.translate(-310, -330); for (let i = 0; i < 7; i++) { ctx.fillStyle = i % 2 ? '#8d8a82' : '#6d1d18'; ctx.beginPath(); for (let k = 0; k <= 10; k++) ctx.lineTo(-k * 9, i * 7 + Math.sin(t * 5 + k * 0.6) * k * 0.6); for (let k = 10; k >= 0; k--) ctx.lineTo(-k * 9, i * 7 + 7 + Math.sin(t * 5 + k * 0.6) * k * 0.6); ctx.fill(); } ctx.fillStyle = '#1d2c44'; ctx.fillRect(-36, 0, 36, 26); ctx.restore();
  ctx.fillStyle = INK; ctx.beginPath(); ctx.arc(232, -128, 26, 0, 7); ctx.fill(); ctx.strokeStyle = '#3a4048'; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(236, -128, 18, 0, 7); ctx.stroke();   // dead lamp
  for (const wx of [-215, 150]) { ctx.strokeStyle = '#020304'; ctx.lineWidth = 17; ctx.beginPath(); ctx.arc(wx, -62, 62, 0, 7); ctx.stroke(); ctx.lineWidth = 5; ctx.strokeStyle = '#8a7c66'; for (let i = 0; i < 6; i++) { const q = i * Math.PI / 6 + t * 0; ctx.beginPath(); ctx.moveTo(wx - Math.cos(q) * 54, -62 - Math.sin(q) * 54); ctx.lineTo(wx + Math.cos(q) * 54, -62 + Math.sin(q) * 54); ctx.stroke(); } }
  ctx.restore();
}
function boulevard(t, a) {   // Paris boulevard at dusk: house fronts, trees, gas lamps
  let g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#34466f'); g.addColorStop(0.3, '#a8695a'); g.addColorStop(0.62, '#ffb56a'); g.addColorStop(0.66, '#2a2326'); g.addColorStop(1, '#0b0a0d'); ctx.fillStyle = g; ctx.fillRect(-300, -200, W + 600, H + 400);
  const base = 720;
  for (let i = 0; i < 11; i++) {   // mansard fronts
    const x = -160 + i * 205, h = 330 + rnd(i) * 120; ctx.fillStyle = i % 2 ? '#3a3140' : '#332b3a'; ctx.fillRect(x, base - h, 206, h); ctx.beginPath(); ctx.moveTo(x, base - h); ctx.lineTo(x + 24, base - h - 70); ctx.lineTo(x + 182, base - h - 70); ctx.lineTo(x + 206, base - h); ctx.fill();
    for (let r = 0; r < 5; r++) for (let c = 0; c < 4; c++) { if (rnd(i * 31 + r * 7 + c) > 0.55) { ctx.fillStyle = `rgba(255,196,120,${0.25 + 0.3 * rnd(i + r + c)})`; ctx.fillRect(x + 22 + c * 45, base - h + 24 + r * 64, 20, 36); } }
  }
  for (let i = 0; i < 6; i++) { const x = 120 + i * 350; ctx.fillStyle = '#0c0d10'; ctx.fillRect(x - 6, base - 170, 12, 190); for (let k = 0; k < 7; k++) { ctx.beginPath(); ctx.arc(x + (rnd(i * 9 + k) - 0.5) * 130, base - 220 - rnd(i * 5 + k) * 90, 48, 0, 7); ctx.fill(); } }
  for (let i = 0; i < 4; i++) { const x = 290 + i * 420; ctx.fillStyle = INK; ctx.fillRect(x - 4, base - 190, 8, 220); lampGlow(x, base - 200, 210, 0.95); ctx.fillStyle = '#ffd9a0'; ctx.beginPath(); ctx.arc(x, base - 200, 9, 0, 7); ctx.fill(); }
  ctx.fillStyle = 'rgba(8,8,11,0.9)'; for (let i = 0; i < 46; i++) { const x = -60 + i * 46 + rnd(i) * 18, y = base + 22 + rnd(i + 5) * 14; ctx.beginPath(); ctx.arc(x, y - 58, 12, 0, 7); ctx.fill(); ctx.fillRect(x - 17, y - 72, 34, 6); ctx.beginPath(); ctx.roundRect(x - 17, y - 46, 34, 70, 10); ctx.fill(); }   // crowd in straw hats
  g = ctx.createLinearGradient(0, base + 30, 0, H); g.addColorStop(0, '#6b5148'); g.addColorStop(1, '#231c1f'); ctx.fillStyle = g; ctx.fillRect(-300, base + 40, W + 600, H);
  return base;
}
function gendarme(t, a, b, o) {
  const s = lerp(1.0, 1.07, ease(prog(t, a, b)));
  ctx.save(); ctx.translate(W / 2, H * 0.62); ctx.scale(s, s); ctx.translate(-W / 2, -H * 0.62);
  boulevard(t, a);
  const k = easeOut(prog(t, a, o.stop + 0.7)); flyer(lerp(260, 760, k), 960, 1.5, k < 1 ? t : 0);
  const pk = ease(prog(t, o.step, o.step + 1.6)), px = lerp(2050, 1400, pk), hand = easeOut(prog(t, o.stop - 0.2, o.stop + 0.3));
  figure(px, 980, 1.75, { step: pk < 1 ? Math.sin(t * 8) : 0 });
  ctx.fillStyle = INK; ctx.fillRect(px - 36, 980 - 330, 72, 26); ctx.fillRect(px - 48, 980 - 308, 60, 7);   // kepi
  ctx.beginPath(); ctx.moveTo(px - 40, 980 - 262); ctx.lineTo(px + 40, 980 - 262); ctx.lineTo(px + 62, 980 - 110); ctx.lineTo(px - 62, 980 - 110); ctx.fill();   // short cape
  if (hand > 0) { ctx.save(); ctx.strokeStyle = INK; ctx.lineWidth = 24; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(px - 34, 980 - 236); ctx.lineTo(px - 34 - 92 * hand, 980 - 236 - 60 * hand); ctx.stroke(); ctx.fillStyle = '#d8b48c'; ctx.beginPath(); ctx.roundRect(px - 34 - 92 * hand - 16, 980 - 236 - 60 * hand - 44, 26, 46, 10); ctx.fill(); ctx.restore(); }
  ctx.restore();
  ILL_label(t, a);
}
// police notice, typed line by line, then a stamp
function arrestCard(t, a, b, o) {
  cover(IMG['paris_crowd.jpg'], 0, 0, W, H, lerp(1.12, 1.2, prog(t, a, b)), 0.5, 0.4, 'grayscale(1) brightness(0.28) contrast(1.2)'); halftone(0, 0, W, H, 0.2);
  const e = easeOut(prog(t, a, a + 0.6)); ctx.save(); ctx.translate(W / 2, H / 2 + lerp(120, 0, e)); ctx.rotate(-0.02 + 0.03 * (1 - e)); const s = 1 + 0.03 * prog(t, a, b); ctx.scale(s, s);
  ctx.shadowColor = 'rgba(0,0,0,0.7)'; ctx.shadowBlur = 50; ctx.fillStyle = '#e8dfca'; ctx.fillRect(-560, -330, 1120, 660); ctx.shadowColor = 'transparent'; ctx.strokeStyle = '#6d6250'; ctx.lineWidth = 3; ctx.strokeRect(-535, -305, 1070, 610);
  text('PARIS POLICE', 0, -215, { size: 58, weight: 600, spacing: 14, align: 'center', color: '#25211b' }); ctx.fillStyle = '#25211b'; ctx.fillRect(-470, -180, 940, 3);
  const L = (q, t0, y) => { if (t > t0) text(q.slice(0, Math.floor((t - t0) / 0.035)), -450, y, { size: 42, font: 'Courier Prime', color: '#2b2620', spacing: 1 }); };
  L('CAR:      THOMAS FLYER, AMERICAN', a + 0.25, -100); L('FROM:     NEW YORK', a + 0.7, -30); L('OFFENCE:  NO HEADLIGHT', o.off, 40); ctx.restore();
  const k = prog(t, o.st, o.st + 0.22); if (k > 0) { ctx.save(); ctx.translate(W / 2 + 120, H / 2 + 190); const q = lerp(1.5, 1, easeOut(k)); ctx.scale(q, q); stamp('UNDER ARREST', 0, 0, -0.1, k, 96); ctx.restore(); }
  label('RECONSTRUCTION', 80, 80, prog(t, a + 0.3, a + 0.8), { size: 24 });
}
function redStamp(s, t0, t, x, y, col) {
  const k = prog(t, t0, t0 + 0.2); if (k <= 0) return; const q = lerp(1.6, 1, easeOut(k));
  ctx.save(); ctx.translate(x, y); ctx.rotate(-0.09); ctx.scale(q, q); ctx.globalAlpha = k; const w = tw(s, { size: 170, weight: 700, spacing: 14 }) + 90;
  ctx.fillStyle = 'rgba(8,8,10,0.55)'; ctx.fillRect(-w / 2, -135, w, 200); ctx.strokeStyle = col; ctx.lineWidth = 11; ctx.strokeRect(-w / 2, -135, w, 200); text(s, 0, 28, { size: 170, weight: 700, spacing: 14, align: 'center', color: col, alpha: k }); ctx.restore();
}
function titleCard(t, a, b) {
  black(1); const al = prog(t, a + 0.3, a + 1.2) * (1 - prog(t, b - 0.7, b - 0.1)), s = lerp(1.04, 1, ease(prog(t, a, b)));
  cover(IMG['course_1908.jpg'], 0, 0, W, H, lerp(1.2, 1.12, prog(t, a, b)), 0.5, 0.4, 'grayscale(1) brightness(0.2) contrast(1.2)'); black(1 - al);
  ctx.save(); ctx.translate(W / 2, H / 2); ctx.scale(s, s); ctx.translate(-W / 2, -H / 2);
  text('NEW YORK TO PARIS', W / 2, H / 2 - 4, { size: 138, weight: 600, spacing: 22, align: 'center', alpha: al, shadow: 20 });
  const lw = 720 * easeOut(prog(t, a + 0.7, a + 1.8)); ctx.save(); ctx.globalAlpha = al; ctx.fillStyle = ACC; ctx.fillRect(W / 2 - lw / 2, H / 2 + 30, lw, 4); ctx.restore();
  text('1908  ·  THE LONG WAY ROUND', W / 2, H / 2 + 104, { size: 42, weight: 300, spacing: 18, align: 'center', alpha: al * prog(t, a + 0.9, a + 1.8), color: '#d9d3c7' }); ctx.restore();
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


// ---------- DOC04 episode settings ----------
window.EP_YEAR_DEFAULT = '1908';
window.EP_YEAR = {};
// caption place per photo, so a look never prints the wrong town (DOC03 printed WESTMINSTER on everything)
window.EP_PLACES = { 'thomas_paris.jpg': 'PARIS', 'paris_car.jpg': 'PARIS', 'paris_crew.jpg': 'PARIS', 'paris_crowd.jpg': 'PARIS', 'tb_garage.jpg': 'PARIS', 'protos_ny.jpg': 'NEW YORK', 'course_1908.jpg': 'NEW YORK', 'crowd_start.jpg': 'NEW YORK', 'start_grid.jpg': 'NEW YORK',
  'snow_stuck.jpg': 'AMERICA', 'tb_bridge.jpg': 'JAPAN', 'tb_tsuruga.jpg': 'JAPAN', 'tb_ford.jpg': 'MANCHURIA', 'tb_water.jpg': 'NEAR NIKOLSKOE', 'tb_train.jpg': 'TRANS-SIBERIAN RAILWAY' };
const TBC = 'E. R. Thomas Motor Co., "New York to Paris", 1908 · public domain';
const CR = { thomas_paris: 'The Thomas in Paris, 31 July 1908 · Agence Rol / BnF, public domain', protos_ny: 'The Protos in New York, February 1908 · Bain / Library of Congress', course_1908: 'The start, Times Square, 1908 · public domain', crowd_start: 'Crowd at the start, 12 February 1908 · Bain / Library of Congress',
  start_grid: 'New York, 1908 · Bain / Library of Congress', snow_stuck: 'New York to Paris race, 1908 · Library of Congress' };
CR.paris_car = CR.paris_crew = CR.paris_crowd = CR.thomas_paris;
for (const k of ['tb_bridge', 'tb_tsuruga', 'tb_ford', 'tb_water', 'tb_train', 'tb_garage']) CR[k] = TBC;
const ph = (img, o = {}) => Object.assign({ img: img + '.jpg', s0: 1.03, s1: 1.1, fx0: 0.5, fy0: 0.5, credit: CR[img] }, o);
// longitudes run on past -180 so the route is one unbroken line going west
const NY = [-74.0, 40.7], PAR = [-357.65, 48.85];
const ROUTE = [NY, [-78.9, 42.9], [-87.6, 41.9], [-104.8, 41.1], [-112, 41.2], [-117.2, 38.1], [-122.4, 37.8], ...arc([-122.4, 37.8], [-146.3, 61.1], 12, -0.12), ...arc([-146.3, 61.1], [-122.3, 47.6], 10, -0.12), ...arc([-122.3, 47.6], [-224.8, 34.7], 30, -0.12), [-223.9, 35.6], [-228.1, 43.1], [-233.4, 45.8], [-246.5, 52], [-255.7, 52.3], [-267.1, 56], [-275, 56.5], [-286.6, 55], [-299.4, 56.8], [-310.9, 55.8], [-322.4, 55.75], [-329.7, 59.9], [-346.6, 52.5], PAR];
const vWorld = { lon: -214, lat: 38, span: 326 }, vWorld2 = { lon: -214, lat: 41, span: 318 };
const vFr = { lon: 2.35, lat: 48.8, span: 7.5 }, vPar = { lon: 2.34, lat: 48.86, span: 0.26 };

// ---------- the shot list ----------
const SH = [];
const S = (a, fn, o = {}) => SH.push([a, fn, o]);
const P0 = [];
function build() {
  window.NOPUNCH = [titleCard, endCard, arrestCard, book, tele, still1];
  // ===== P0 cold open
  S(0, MP, { v0: vFr, v1: vPar, z0: 0.4, z1: 6.6, bright: 0.95, items: [{ k: 'glow', lon: 2.35, lat: 48.857, r: 70, at: 1.0, txt: 'PARIS', pulse: 1, ty: 96 }],
    fx: (t) => { note('30 JULY 1908', at('the 30th') - 0.1, t, 80, H - 150, { size: 64 }); note('EVENING', at('evening') - 0.1, t, 80, H - 86, { size: 44, color: '#ffb27a' }); black(1 - prog(t, 0, 1.0)); } });
  const fi = at('a filthy battered');
  S(fi - 0.3, PH, ph('thomas_paris', { s0: 1.02, s1: 1.12, fy0: 0.45, labels: [['THE THOMAS FLYER · PARIS, 31 JULY 1908', fi + 0.7, 80, H - 170, 0, 30]] }));
  const bd = at('its body is');
  S(bd - 0.25, PH, ph('paris_car', { s1: 1.14, fy0: 0.45, fx: (t) => { note('DENTED', at('dented') - 0.05, t, 80, 150, { size: 64 }); note('CAKED IN MUD', at('mud and') - 0.05, t, 80, 246, { size: 64 }); note('SIGNED BY STRANGERS', at('signatures') - 0.2, t, 80, 342, { size: 64 }); }, dark: 0.12 }));
  const cr = at('the crowds are');
  S(cr - 0.25, PH, ph('paris_crowd', { fx0: 0.35, fx1: 0.6, s1: 1.12, fx: (t) => { const q = at('long live the'); note('“LONG LIVE', q - 0.05, t, 80, 160, { size: 78 }); note('THE AMERICAN CAR!”', q + 0.6, t, 80, 278, { size: 78 }); } }));
  const dr = at('driven here from');
  S(dr - 0.55, MP, { v0: vWorld2, v1: vWorld, bright: 1.0, items: [
    { k: 'glow', lon: NY[0], lat: NY[1], r: 46, at: dr - 0.2, txt: 'NEW YORK', pulse: 1, ty: -44 }, { k: 'line', pts: ROUTE, at: at('new york') + 0.2, dur: 3.0, ship: 1, w: 6 }, { k: 'glow', lon: PAR[0], lat: PAR[1], r: 46, at: at('new york') + 3.0, txt: 'PARIS', pulse: 1, ty: -44 }],
    fx: (t) => note('THE LONG WAY ROUND', at('the long way'), t, 80, H - 90, { size: 60 }) });
  const am = at('across america');
  S(am - 0.25, PH, ph('snow_stuck', { fy0: 0.45, s1: 1.09, fx: (t) => { foot(t, am + 0.1); bigNum('AMERICA', 'IN THE DEAD OF WINTER', am + 0.1, t, { subColor: '#ffd9b0',  size: 130, y: H - 210, subSize: 34 }); } }));
  const jp = at('over the mountains');
  S(jp - 0.2, PH, ph('tb_tsuruga', { fy0: 0.4, s1: 1.09, fx: (t) => { foot(t, jp + 0.5); bigNum('JAPAN', 'OVER THE MOUNTAINS', jp + 0.5, t, { subColor: '#ffd9b0',  size: 130, y: H - 210, subSize: 34 }); } }));
  const mn = at('through the swamps');
  S(mn - 0.2, PH, ph('tb_ford', { s1: 1.09, fx: (t) => { foot(t, mn + 0.2); bigNum('MANCHURIA', 'THROUGH THE SWAMPS', mn + 0.2, t, { subColor: '#ffd9b0',  size: 130, y: H - 210, subSize: 34 }); } }));
  const sb = at('and across the whole');
  S(sb - 0.2, PH, ph('tb_train', { s1: 1.09, fx: (t) => { foot(t, sb + 0.4); bigNum('SIBERIA', '169 DAYS  ·  13,341 MILES DRIVEN', sb + 0.4, t, { subColor: '#ffd9b0',  size: 130, y: H - 210, subSize: 34 }); } }));
  const po = at('and then a policeman');
  S(po - 0.25, gendarme, { step: po + 0.7, stop: at('into the road') + 0.6 });
  const ar = at('he is under');
  S(ar - 0.35, arrestCard, { st: at('arrest') - 0.05, off: at('his car has') });
  const bt = at('but that is not');
  S(bt - 0.2, PH, ph('thomas_paris', { s0: 1.25, s1: 1.16, fy0: 0.4, dark: 0.45, filter: 'grayscale(1) contrast(1.2) brightness(0.7)', fx: (t) => note('THE STRANGEST PART:', at('the strangest part is'), t, 80, H - 150, { size: 64 }) }));
  const an = at('another car had');
  S(an - 0.25, PH, ph('protos_ny', { fx0: 0.45, fy0: 0.35, fy1: 0.5, s1: 1.13, labels: [['THE PROTOS · GERMANY  (PHOTO: NEW YORK, FEBRUARY 1908)', an + 0.4, 80, 80, 0, 28]], fx: (t) => { foot(t, at('four days') - 0.05); bigNum('4 DAYS', 'EARLIER', at('four days') - 0.05, t, { size: 170, y: H - 230, subColor: '#ffd9b0' }); } }));
  const fs = at('it had crossed');
  S(fs - 0.25, PH, ph('protos_ny', { fx0: 0.55, fy0: 0.6, fy1: 0.5, s0: 1.3, s1: 1.2, dark: 0.3, plain: 1, fx: (t) => { redStamp('FIRST', at('line first') + 0.2, t, W * 0.32, H * 0.55, '#f2c14e'); redStamp('LOST', at('had lost') + 0.15, t, W * 0.62, H * 0.76, '#ff3a2a'); } }));
  const st = at('this is the story');
  S(st - 0.3, PH, ph('course_1908', { fy0: 0.35, fy1: 0.6, s1: 1.12, fx: (t) => { foot(t, st + 0.9); bigNum('6 CARS', 'TIMES SQUARE  ·  12 FEBRUARY 1908', st + 0.9, t, { subColor: '#ffd9b0',  size: 150, y: H - 230, subSize: 34 }); } }));
  const me = at('and of the factory');
  S(me - 0.25, PH, ph('paris_crew', { s1: 1.13, fy0: 0.45, fx: (t) => { note('A FACTORY MECHANIC', at('factory mechanic'), t, 80, H - 180, { size: 60 }); note('WHO WAS NEVER SUPPOSED TO BE DRIVING', at('who was') - 0.1, t, 80, H - 105, { size: 44, color: '#ffb27a' }); } }));
  S(at('driving') + 1.0, titleCard, { xf: false });
  buildMain();
  // a cut waits until the text on screen has been readable for a moment
  (window.NOTES || []).forEach(([t0, L]) => { const i = SH.findIndex(s => Math.abs(s[0] - t0) < 0.01); if (i < 0 || i + 1 >= SH.length) return; for (const [x, t] of L) { if (t > 5000 || t < 60) continue; const need = 1.0 + 0.04 * String(x).length, end = SH[i + 1][0]; if (end - t < need && end - t > -0.5) SH[i + 1][0] = Math.min(t + need, end + 1.0, i + 2 < SH.length ? SH[i + 2][0] - 1.0 : 1e9); } });
  SH.forEach((s, i) => s[3] = i + 1 < SH.length ? SH[i + 1][0] : END);
}
// ---------- render ----------
const OFF = document.createElement('canvas'); OFF.width = W; OFF.height = H; const offx = OFF.getContext('2d');
function drawShot(i, t) { const [a, fn, o, b] = SH[i]; ctx.save(); fn(t, a, b, o); ctx.restore(); }
window.render = function (t) { ctx = ctx0; ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H); return 'base'; };   // replaced by doc01c.js
(async () => {
  if (document.readyState === 'loading') await new Promise(r => addEventListener('DOMContentLoaded', r));   // scenes.js loads after this file
  makeGrain();
  const files = ['thomas_paris.jpg', 'paris_car.jpg', 'paris_crew.jpg', 'paris_crowd.jpg', 'protos_ny.jpg', 'course_1908.jpg', 'snow_stuck.jpg', 'crowd_start.jpg', 'start_grid.jpg', 'tb_bridge.jpg', 'tb_tsuruga.jpg', 'tb_ford.jpg', 'tb_water.jpg', 'tb_train.jpg', 'tb_garage.jpg', ...window.FILES];
  await Promise.all(files.map(load));
  await Promise.all(Object.keys(window.SAT).map(n => new Promise(r => { const i = new Image(); i.onload = () => { IMG['sat_' + n] = i; r(); }; i.onerror = () => { console.error('sat ' + n); r(); }; i.src = 'img/' + window.SAT[n].img; })));
  await document.fonts.load('600 40px Oswald'); await document.fonts.load('300 40px Oswald'); await document.fonts.load('500 40px Oswald'); await document.fonts.load('400 40px "Courier Prime"'); await document.fonts.load('400 20px Inter');
  build();
  window.SHOTS_N = SH.length; window.SH_T = SH.map(s => +(s[0] + Math.min(2.2, (s[3] - s[0]) * 0.6)).toFixed(2));
  if (window.afterBuild) window.afterBuild();
  window.render(0); window.ready = true;
})();
