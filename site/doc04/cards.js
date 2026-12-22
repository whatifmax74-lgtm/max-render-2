// DOC04 cards and illustrations used by the chapters (scenes.js)
'use strict';
const TBC2 = 'E. R. Thomas Motor Co., "New York to Paris", 1908 · public domain', SFC = 'A. Scarfoglio, "Round the World in a Motor-Car", 1909 · public domain (US)';
function bgPhoto(img, t, a, b, br = 0.3) { cover(IMG[img], 0, 0, W, H, lerp(1.1, 1.18, prog(t, a, b)), 0.5, 0.45, `grayscale(1) brightness(${br}) contrast(1.2)`); halftone(0, 0, W, H, 0.18); }
function paperCard(x, y, w, h, col = '#e8dfca') { ctx.shadowColor = 'rgba(0,0,0,0.7)'; ctx.shadowBlur = 50; ctx.fillStyle = col; ctx.fillRect(x, y, w, h); ctx.shadowColor = 'transparent'; ctx.save(); ctx.globalAlpha = 0.25; ctx.globalCompositeOperation = 'multiply'; ctx.drawImage(TEX.paper, x, y, w, h); ctx.restore(); }
const RECON = (t, a) => label('RECONSTRUCTION', 80, 60, prog(t, a + 0.3, a + 0.8), { size: 24 });
function flagAt(c, x, y, w, h) {
  ctx.save();
  const V = { FR: ['#25407a', '#e9e4d8', '#b3261e'], IT: ['#2f7a45', '#e9e4d8', '#b3261e'] }[c];
  if (V) V.forEach((q, i) => { ctx.fillStyle = q; ctx.fillRect(x + i * w / 3, y, w / 3 + 1, h); });
  else if (c === 'DE') ['#17171a', '#e9e4d8', '#b3261e'].forEach((q, i) => { ctx.fillStyle = q; ctx.fillRect(x, y + i * h / 3, w, h / 3 + 1); });
  else { for (let i = 0; i < 7; i++) { ctx.fillStyle = i % 2 ? '#e9e4d8' : '#b3261e'; ctx.fillRect(x, y + i * h / 7, w, h / 7 + 1); } ctx.fillStyle = '#25407a'; ctx.fillRect(x, y, w * 0.42, h * 0.57); }
  ctx.restore();
}
const CARS = { T: ['THOMAS FLYER', 'US', 'UNITED STATES'], P: ['PROTOS', 'DE', 'GERMANY'], Z: ['ZUST', 'IT', 'ITALY'], D: ['DE DION', 'FR', 'FRANCE'], M: ['MOTO-BLOC', 'FR', 'FRANCE'], S: ['SIZAIRE-NAUDIN', 'FR', 'FRANCE'] };
// standings board. o.order0/o.order1: car letters, swap at o.move; o.gone: already out; o.out: {car: time}; o.hot: [cars]
function board(t, a, b, o) {
  bgPhoto(o.bg || 'course_1908.jpg', t, a, b, 0.24);
  const x = 330, w = 1260, rh = 112, y0 = 262, mv = o.move ? ease(prog(t, o.move, o.move + 0.9)) : 0, o0 = o.order0, o1 = o.order1 || o0;
  text(o.title || 'STILL IN THE RACE', x, 200, { size: 56, weight: 600, spacing: 10, alpha: prog(t, a, a + 0.3), shadow: 16 }); ctx.fillStyle = ACC; ctx.fillRect(x, 222, w * easeOut(prog(t, a, a + 0.7)), 4);
  o0.split('').forEach((c, i) => {
    const y = y0 + lerp(i, o1.indexOf(c), mv) * rh, e = easeOut(prog(t, a + 0.06 * i, a + 0.06 * i + 0.4)), ot = (o.gone || '').includes(c) ? -1 : (o.out || {})[c], x1 = lerp(-1300, x, e);
    const kd = ot == null ? 0 : ot < 0 ? 1 : prog(t, ot, ot + 0.35), hot = (o.hot || '').includes(c);
    ctx.save(); ctx.globalAlpha = lerp(1, 0.5, kd); ctx.fillStyle = hot ? 'rgba(120,48,12,0.85)' : 'rgba(12,15,19,0.85)'; ctx.fillRect(x1, y, w, rh - 14); ctx.fillStyle = hot ? '#f2c14e' : '#59616b'; ctx.fillRect(x1, y, 8, rh - 14);
    flagAt(CARS[c][1], x1 + 40, y + 22, 84, 54); ctx.restore();
    text(CARS[c][0], x1 + 160, y + 69, { size: 54, weight: 600, spacing: 5, alpha: lerp(1, 0.45, kd) }); text(CARS[c][2], x1 + w - 40, y + 63, { size: 32, weight: 300, spacing: 6, align: 'right', alpha: lerp(0.9, 0, kd) });
    if (kd > 0) { ctx.save(); ctx.strokeStyle = '#ff3a2a'; ctx.lineWidth = 9; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x1 + 30, y + 56); ctx.lineTo(x1 + 30 + (w - 270) * easeOut(kd), y + 44); ctx.stroke(); ctx.restore(); text('OUT', x1 + w - 40, y + 68, { size: 50, weight: 700, spacing: 8, align: 'right', color: '#ff3a2a', alpha: kd }); }
  });
}
// telegram, typed line by line: o.head, o.L = [[text, time, size]]
function tele(t, a, b, o) {
  bgPhoto(o.bg || 'drivers.jpg', t, a, b, 0.26);
  const e = easeOut(prog(t, a, a + 0.6)), h = 300 + o.L.length * 100; ctx.save(); ctx.translate(W / 2, H / 2 + lerp(140, 10, e)); ctx.rotate(lerp(0.05, -0.012, e)); const s = 1 + 0.03 * prog(t, a, b); ctx.scale(s, s);
  paperCard(-660, -h / 2, 1320, h, '#e6d9b4'); ctx.strokeStyle = '#7a6a45'; ctx.lineWidth = 3; ctx.strokeRect(-636, -h / 2 + 24, 1272, h - 48);
  text(o.head || 'TELEGRAM', 0, -h / 2 + 100, { size: 56, weight: 600, spacing: 22, align: 'center', color: '#3a3222' }); ctx.fillStyle = '#3a3222'; ctx.fillRect(-600, -h / 2 + 126, 1200, 3);
  o.L.forEach(([q, t0, z], i) => { if (t > t0) text(q.slice(0, Math.floor((t - t0) / 0.032)), -580, -h / 2 + 222 + i * 100, { size: z || 54, font: 'Courier Prime', color: '#2b2418', spacing: 1 }); });
  ctx.restore(); if (!o.real) RECON(t, a);
}
// a real book page with highlighter strokes: o.img, o.hl = [time per highlight group], o.z0/z1 zoom, o.fy
function book(t, a, b, o) {
  const k = ease(prog(t, a, b)), s = lerp(o.z0 || 1.0, o.z1 || 1.08, k), im = IMG[o.img], fx = o.fx || 0.5, fy = o.fy || 0.5; ctx.fillStyle = '#14100b'; ctx.fillRect(0, 0, W, H);
  ctx.save(); ctx.translate(W * fx, H * fy); ctx.scale(s, s); ctx.translate(-W * fx, -H * fy); if (im) ctx.drawImage(im, 0, 0, W, H);
  ctx.globalCompositeOperation = 'multiply'; (window.HL[o.img] || []).forEach((g, i) => { const t0 = (o.hl || [])[i]; if (t0 == null || t < t0) return; let u = (t - t0) / 0.55; for (const q of g) { const w = clamp(u) * (q[2] - q[0]); u -= 1; if (w > 0) { ctx.fillStyle = 'rgba(255,205,40,0.72)'; ctx.fillRect(q[0] * W - 8, q[1] * H - 6, w * W + 16, (q[3] - q[1]) * H + 12); } } });
  ctx.restore(); ctx.fillStyle = 'rgba(10,9,8,0.9)'; ctx.fillRect(0, 0, W, 92); label(o.lab || 'THE REAL BOOK, 1909', 80, 56, prog(t, a + 0.3, a + 0.8), { size: 26 }); credit(o.credit || SFC, fadeIO(t, a + 0.2, b - 0.1));
}
// newspaper front page: o.mast, o.L = [[headline, time, size]]
function news(t, a, b, o) {
  bg('desk'); const e = easeOut(prog(t, a, a + 0.7)), s = lerp(0.9, 1, e) * (1 + 0.05 * prog(t, a, b)); ctx.save(); ctx.translate(W / 2, H / 2 + 60 + lerp(200, 0, e)); ctx.rotate(lerp(-0.12, o.rot == null ? -0.02 : o.rot, e)); ctx.scale(s, s);
  paperCard(-640, -520, 1280, 1240, '#ddd4bd'); text(o.mast, 0, -420, { size: 72, weight: 600, spacing: 8, align: 'center', color: '#1d1a16' }); ctx.fillStyle = '#1d1a16'; ctx.fillRect(-600, -395, 1200, 4); ctx.fillRect(-600, -350, 1200, 2); text(o.date || '1908', 0, -362, { size: 24, font: 'Courier Prime', align: 'center', color: '#1d1a16', spacing: 6 });
  let y = -250; for (const [q, t0, z] of o.L) { const k = prog(t, t0, t0 + 0.25); text(q, 0, y, { size: z || 84, weight: 700, spacing: 2, align: 'center', color: '#1a1612', alpha: k }); y += (z || 84) * 1.18; }
  ctx.fillStyle = 'rgba(30,26,22,0.6)'; for (let c = 0; c < 4; c++) for (let l = 0; l < 36; l++) ctx.fillRect(-590 + c * 300, y - 20 + l * 17, 270 * (0.75 + 0.25 * rnd(c * 40 + l)), 6);
  ctx.restore(); RECON(t, a);
}
function papers(t, a, b, o) {   // the two newspapers side by side
  bg('desk'); [['LE MATIN', 'NEW-YORK À PARIS', 'EN AUTOMOBILE', o.l, -1], ['THE NEW YORK TIMES', 'NEW YORK TO PARIS', 'BY MOTOR CAR', o.r, 1]].forEach(([m, h1, h2, t0, d]) => { const e = easeOut(prog(t, t0 - 0.1, t0 + 0.5)); if (e <= 0) return; ctx.save(); ctx.translate(W / 2 + d * lerp(1300, 420, e), H / 2 + 40); ctx.rotate(d * 0.035); const s = 1 + 0.03 * prog(t, a, b); ctx.scale(s, s); paperCard(-385, -450, 770, 940, '#ddd4bd'); text(m, 0, -360, { size: 60, weight: 600, spacing: 4, align: 'center', color: '#1d1a16' }); ctx.fillStyle = '#1d1a16'; ctx.fillRect(-350, -335, 700, 4); text(h1, 0, -230, { size: 74, weight: 700, align: 'center', color: '#1d1a16' }); text(h2, 0, -146, { size: 62, weight: 600, align: 'center', color: '#1d1a16' }); ctx.fillStyle = 'rgba(30,26,22,0.6)'; for (let c = 0; c < 3; c++) for (let l = 0; l < 32; l++) ctx.fillRect(-345 + c * 236, -100 + l * 18, 214 * (0.7 + 0.3 * rnd(c * 40 + l + d)), 6); ctx.restore(); }); RECON(t, a);
}
function wall(t, a, b) {   // clippings that repeat the wolf story
  bg('cork', 'brightness(0.7)'); [['50 WOLVES ATTACK RACING CAR', 520, 300, -0.05], ['SURROUNDED IN THE ROCKIES', 1370, 330, 0.04], ['THE NIGHT OF THE WOLVES', 530, 720, 0.03], ['FIRED UNTIL THE LAST BULLET', 1400, 760, -0.04]].forEach(([q, x, y, r], i) => { const e = easeOut(prog(t, a + i * 0.35, a + i * 0.35 + 0.35)); if (e <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(r); const s = lerp(1.35, 1, e); ctx.scale(s, s); ctx.globalAlpha = e; paperCard(-400, -140, 800, 280, '#ddd4bd'); text(q, 0, -30, { size: 56, weight: 700, align: 'center', color: '#1a1612' }); ctx.fillStyle = 'rgba(30,26,22,0.55)'; for (let l = 0; l < 6; l++) { ctx.fillRect(-360, 10 + l * 18, 340, 6); ctx.fillRect(20, 10 + l * 18, 340 * (0.6 + 0.4 * rnd(l + i)), 6); } pin(0, -128); ctx.restore(); }); RECON(t, a);
}
function scores(t, a, b, o) {   // a row of numbers: o.N = [[big, small, time, colour]]
  bgPhoto(o.bg, t, a, b, 0.3); const n = o.N.length; o.N.forEach(([q, s, t0, c], i) => { const k = prog(t, t0, t0 + 0.25); if (k <= 0) return; const x = W * (i + 0.5) / n, z = o.size || 210, pop = 1 + 0.3 * (1 - easeOut(prog(t, t0, t0 + 0.35))); ctx.save(); ctx.translate(x, 560); ctx.scale(pop, pop); text(q, 0, 0, { size: z, weight: 600, align: 'center', alpha: k, color: c || '#f4f1ea', shadow: 26 }); ctx.restore(); ctx.fillStyle = ACC; ctx.globalAlpha = k; ctx.fillRect(x - 90, 600, 180, 6); ctx.globalAlpha = 1; text(s, x, 672, { size: 40, weight: 400, spacing: 8, align: 'center', alpha: k, color: '#ffd9b0', shadow: 12 }); });
}
function ledger(t, a, b, o) {   // how the 30 days add up
  bgPhoto('protos_crew.jpg', t, a, b, 0.22); const L = (q, n, t0, y, c) => { const k = easeOut(prog(t, t0, t0 + 0.4)); if (k <= 0) return; ctx.fillStyle = `rgba(12,15,19,${0.86 * k})`; ctx.fillRect(250, y - 84, 1420 * k, 124); ctx.fillStyle = c; ctx.fillRect(250, y - 84, 8, 124); text(q, 300, y, { size: 46, weight: 500, spacing: 3, alpha: k }); text(n, 1620, y + 14, { size: 92, weight: 700, align: 'right', alpha: k, color: c }); };
  text('THE COMMITTEE’S SUM', 250, 210, { size: 58, weight: 600, spacing: 10, alpha: prog(t, a, a + 0.3), shadow: 14 }); L('THOMAS: TIME LOST GOING TO ALASKA', '15 DAYS', o.x, 370, '#f2c14e'); L('PROTOS: PENALTY FOR TAKING A TRAIN', '15 DAYS', o.y, 540, '#ff6a4a');
  const k = prog(t, o.z, o.z + 0.3); if (k > 0) { ctx.fillStyle = '#f4f1ea'; ctx.globalAlpha = k; ctx.fillRect(250, 640, 1420 * easeOut(k), 5); ctx.globalAlpha = 1; text('30 DAYS', W / 2, 850, { size: 210, weight: 700, align: 'center', alpha: k, shadow: 26 }); }
}
function clockCard(t, a, b, o) {   // o.h0,m0 -> m1 minutes; o.txt
  bgPhoto(o.bg, t, a, b, 0.28); const m = lerp(o.m0, o.m1, ease(prog(t, a + 0.2, o.t1 || b - 0.6))), hr = o.h + m / 60, cx = W / 2, cy = 460, R = 300; ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.8)'; ctx.shadowBlur = 50; ctx.fillStyle = '#ece4d0'; ctx.beginPath(); ctx.arc(cx, cy, R, 0, 7); ctx.fill(); ctx.shadowColor = 'transparent'; ctx.strokeStyle = '#2a2119'; ctx.lineWidth = 16; ctx.stroke(); ctx.fillStyle = '#2a2119'; for (let i = 0; i < 60; i++) { ctx.save(); ctx.translate(cx, cy); ctx.rotate(i * Math.PI / 30); ctx.fillRect(i % 5 ? -2 : -5, -R + 18, i % 5 ? 4 : 10, i % 5 ? 14 : 34); ctx.restore(); }
  const hand = (q, l, w, c) => { ctx.save(); ctx.translate(cx, cy); ctx.rotate(q); ctx.fillStyle = c; ctx.beginPath(); ctx.roundRect(-w / 2, -l, w, l + 40, w / 2); ctx.fill(); ctx.restore(); }; hand(hr * Math.PI / 6, 165, 18, '#2a2119'); hand(m * Math.PI / 30, 245, 11, '#2a2119'); if (o.sec) hand(t * Math.PI / 30 * 4, 255, 4, '#c8241c'); ctx.fillStyle = '#c8241c'; ctx.beginPath(); ctx.arc(cx, cy, 14, 0, 7); ctx.fill(); ctx.restore();
  bigNum(o.txt, o.sub, o.at, t, { size: 130, y: H - 170, subSize: 36, subColor: '#ffd9b0' });
}
function bars(t, a, b, o) {   // 30 days needed, 4 achieved
  bgPhoto('protos_ny.jpg', t, a, b, 0.22); const R = (q, n, t0, y, c) => { const k = easeOut(prog(t, t0, t0 + 0.9)); if (t < t0) return; text(q, 200, y - 30, { size: 46, weight: 500, spacing: 6, alpha: prog(t, t0, t0 + 0.3), shadow: 12 }); ctx.fillStyle = 'rgba(255,255,255,0.12)'; ctx.fillRect(200, y, 1200, 110); ctx.fillStyle = c; ctx.fillRect(200, y, 1200 * n / 30 * k, 110); text(Math.round(n * k) + ' DAYS', 220 + 1200 * n / 30 * k, y + 92, { size: 100, weight: 700, color: '#f4f1ea', shadow: 20 }); };
  R('AHEAD OF THE THOMAS', 4, o.got, 640, '#ff3a2a'); R('NEEDED TO WIN', 30, o.need, 340, '#f2c14e');
}
function split(t, a, b, o) {   // two pictures: o.l/o.r = [img, fx, fy, s, text, time]
  black(1); [o.l, o.r].forEach(([im, fx, fy, s, q, t0], i) => { const e = easeOut(prog(t, i ? Math.max(a, o.rt || a) : a, (i ? Math.max(a, o.rt || a) : a) + 0.5)), y = i ? lerp(H, 0, e) : lerp(-H, 0, e); cover(IMG[im], i * (W / 2 + 6), y, W / 2 - 6, H, s + 0.05 * prog(t, a, b), fx, fy, 'grayscale(0.8) contrast(1.12) brightness(0.85) sepia(0.12)'); if (q) { const k = prog(t, t0, t0 + 0.3), x = i * W / 2 + W / 4; ctx.fillStyle = `rgba(8,10,12,${0.8 * k})`; ctx.fillRect(i * (W / 2 + 6), H - 250, W / 2 - 6, 130); text(q, x, H - 164, { size: 60, weight: 600, spacing: 4, align: 'center', alpha: k }); } });
}
function nameCard(t, a, b, o) {   // the name spelled wrong, crossed out, then right
  bg('paper'); black(0.12); const W1 = [['SHUSTER', a + 0.1, 330], ['SCHUESTER', a + 0.9, 530]]; for (const [q, t0, y] of W1) { if (t < t0) continue; const s = q.slice(0, Math.floor((t - t0) / 0.05)); text('GEORGE ' + s, 420, y, { size: 120, font: 'Courier Prime', color: '#2b2620' }); const k = easeOut(prog(t, o.x + (y > 400 ? 0.25 : 0), o.x + (y > 400 ? 0.55 : 0.3))); if (k > 0) { ctx.strokeStyle = '#c8241c'; ctx.lineWidth = 12; ctx.beginPath(); ctx.moveTo(400, y - 30); ctx.lineTo(400 + 1130 * k, y - 46); ctx.stroke(); } }
  if (t > o.x + 0.7) text('GEORGE SCHUSTER'.slice(0, Math.floor((t - o.x - 0.7) / 0.04)), 420, 780, { size: 128, font: 'Courier Prime', color: '#a3221a' }); RECON(t, a);
}
// ---------- illustrations ----------
function boats(t, a, b, o) {   // the motorboat race that sank
  let g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#2c3f55'); g.addColorStop(0.42, '#7e93a0'); g.addColorStop(0.43, '#1d4254'); g.addColorStop(1, '#0a1c28'); ctx.fillStyle = g; ctx.fillRect(-300, -200, W + 600, H + 400);
  for (let r = 0; r < 9; r++) { const y = 470 + r * 68; for (let i = 0; i < 7; i++) if (i < 7 && (i * 4 + r) % 9 === 0) { const n = (i * 5 + r) % 7, sk = ease(prog(t, o.sink + n * 0.22, o.sink + n * 0.22 + 1.1)), x = 190 + i * 250 + (t - a) * 26 + Math.sin(t + i) * 6, by = y + Math.sin(t * 2 + i) * 6 + sk * 90, s = 0.7 + r * 0.09; ctx.save(); ctx.beginPath(); ctx.rect(-300, 0, W + 600, y + 26); ctx.clip(); ctx.translate(x, by); ctx.rotate(-0.7 * sk); ctx.scale(s, s); ctx.fillStyle = '#e4ddcd'; ctx.beginPath(); ctx.moveTo(-95, -22); ctx.lineTo(110, -34); ctx.lineTo(70, 18); ctx.lineTo(-80, 18); ctx.fill(); ctx.fillStyle = '#6d1d18'; ctx.fillRect(-80, 4, 152, 8); ctx.fillStyle = INK; ctx.beginPath(); ctx.arc(-20, -52, 11, 0, 7); ctx.fill(); ctx.fillRect(-32, -42, 25, 24); ctx.restore(); }
    ctx.strokeStyle = `rgba(190,220,230,${0.1 + r * 0.02})`; ctx.lineWidth = 3 + r * 0.5; ctx.beginPath(); for (let x = -40; x <= W + 40; x += 24) ctx.lineTo(x, y + 28 + Math.sin(x * 0.02 + t * 1.6 + r) * 8); ctx.stroke(); }
  ILL_label(t, a);
}
function pine(x, y, h) { ctx.beginPath(); for (let i = 0; i < 4; i++) { const w = h * (0.16 + 0.07 * i), q = y - h + i * h * 0.22; ctx.moveTo(x, q); ctx.lineTo(x - w, q + h * 0.34); ctx.lineTo(x + w, q + h * 0.34); } ctx.fill(); }
function wolfAt(x, y, s, d) { ctx.save(); ctx.translate(x, y); ctx.scale(s * d, s); ctx.beginPath(); ctx.moveTo(-70, -8); ctx.lineTo(-98, 14); ctx.lineTo(-66, 6); ctx.lineTo(-62, 46); ctx.lineTo(-50, 46); ctx.lineTo(-46, 8); ctx.lineTo(18, 10); ctx.lineTo(22, 46); ctx.lineTo(34, 46); ctx.lineTo(38, -4); ctx.lineTo(58, -18); ctx.lineTo(84, -16); ctx.lineTo(88, -26); ctx.lineTo(62, -40); ctx.lineTo(56, -56); ctx.lineTo(46, -40); ctx.lineTo(20, -22); ctx.closePath(); ctx.fill(); ctx.restore(); }
function wolves(t, a, b, o) {   // o.n eyes shown (0..1) from o.eyes, o.fire gun flashes, o.z zoom
  const z = lerp(o.z || 1, (o.z || 1) + 0.08, prog(t, a, b)); ctx.save(); ctx.translate(W / 2, 640); ctx.scale(z, z); ctx.translate(-W / 2, -640);
  let g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#070c18'); g.addColorStop(0.6, '#1b2a42'); g.addColorStop(0.61, '#46566c'); g.addColorStop(1, '#141c2a'); ctx.fillStyle = g; ctx.fillRect(-300, -200, W + 600, H + 500);
  ctx.fillStyle = '#d9e2ec'; ctx.beginPath(); ctx.arc(1500, 190, 46, 0, 7); ctx.fill(); ctx.fillStyle = '#101a2b'; ctx.beginPath(); ctx.moveTo(-100, 660); for (let x = -100; x <= W + 100; x += 120) ctx.lineTo(x, 520 - 170 * rnd(x + 3)); ctx.lineTo(W + 100, 660); ctx.fill(); ctx.fillStyle = '#0a1120'; for (let i = 0; i < 26; i++) pine(-40 + i * 80 + rnd(i) * 30, 690 + rnd(i + 9) * 16, 130 + rnd(i + 4) * 130);
  lampGlow(1090, 810, 360, 0.5); ctx.save(); ctx.globalCompositeOperation = 'screen'; g = ctx.createLinearGradient(1090, 0, 1750, 0); g.addColorStop(0, 'rgba(255,215,150,0.5)'); g.addColorStop(1, 'rgba(255,215,150,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(1090, 805); ctx.lineTo(1800, 720); ctx.lineTo(1800, 960); ctx.fill(); ctx.restore();
  ctx.fillStyle = INK; ctx.fillRect(820, 790, 260, 46); ctx.fillRect(800, 750, 90, 44); for (const x of [905, 960]) { ctx.beginPath(); ctx.arc(x, 738, 15, 0, 7); ctx.fill(); ctx.fillRect(x - 18, 750, 36, 44); } ctx.strokeStyle = INK; ctx.lineWidth = 11; for (const x of [850, 1040]) { ctx.beginPath(); ctx.arc(x, 846, 38, 0, 7); ctx.stroke(); } ctx.fillStyle = '#ffe2b0'; ctx.beginPath(); ctx.arc(1090, 806, 10, 0, 7); ctx.fill();
  if (o.eyes) { const n = 50 * prog(t, o.eyes, o.eyes + 2.6); for (let i = 0; i < n; i++) { const ang = i * 2.399, r = 330 + 300 * rnd(i + 2), x = W / 2 + Math.cos(ang + (t - a) * 0.03) * r * 1.5, y = 850 + Math.sin(ang) * r * 0.36, s = 0.5 + (y - 700) / 500, d = x < W / 2 ? 1 : -1; ctx.fillStyle = '#04070d'; wolfAt(x, y, s, d); if (Math.sin(t * 2 + i * 7) > -0.93) { ctx.fillStyle = '#ffcf5a'; ctx.beginPath(); ctx.arc(x + d * 62 * s, y - 30 * s, 3.6 * s + 1, 0, 7); ctx.fill(); } } }
  if (o.fire && t > o.fire) { const u = (t - o.fire) % 0.55; if (u < 0.1) { lampGlow(980, 745, 420, 0.95); lampGlow(880, 745, 320, 0.7); } }
  ctx.fillStyle = 'rgba(235,242,250,0.8)'; for (let i = 0; i < 150; i++) { const x = (rnd(i) * W + t * 40 * (1 + rnd(i + 5))) % W, y = (rnd(i + 300) * H + t * 90 * (0.5 + rnd(i + 8))) % H; ctx.beginPath(); ctx.arc(x, y, 1 + 2.4 * rnd(i + 11), 0, 7); ctx.fill(); }
  ctx.restore(); ILL_label(t, a);
}
function campfire(t, a, b, o) {   // Camp Hard Luck at night, figures come out of the dark
  let g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#05070d'); g.addColorStop(0.62, '#141a26'); g.addColorStop(0.63, '#0e0f12'); g.addColorStop(1, '#060608'); ctx.fillStyle = g; ctx.fillRect(-300, -200, W + 600, H + 400); ctx.fillStyle = 'rgba(230,235,245,0.8)'; for (let i = 0; i < 80; i++) ctx.fillRect(rnd(i) * W, rnd(i + 50) * 560, 2, 2);
  ctx.fillStyle = '#23211f'; ctx.beginPath(); ctx.moveTo(330, 850); ctx.lineTo(540, 480); ctx.lineTo(760, 850); ctx.fill(); const f = 0.8 + 0.2 * Math.sin(t * 13) * Math.sin(t * 7.3); lampGlow(960, 850, 520 * f, 0.85); ctx.fillStyle = '#ffb347'; ctx.beginPath(); ctx.moveTo(925, 870); ctx.quadraticCurveTo(935, 800 - 20 * f, 962, 770 - 30 * f); ctx.quadraticCurveTo(985, 820, 1000, 870); ctx.fill(); ctx.fillStyle = '#fff0b8'; ctx.beginPath(); ctx.moveTo(945, 870); ctx.quadraticCurveTo(955, 830, 963, 815); ctx.quadraticCurveTo(975, 840, 982, 870); ctx.fill(); figure(830, 905, 1.1); figure(1100, 900, 1.05);
  const k = ease(prog(t, o.come, b)); for (let i = 0; i < 5; i++) { ctx.globalAlpha = 0.25 + 0.6 * k; figure(lerp(2060, 1440, k) + i * 88, 800 + (i % 2) * 18, 0.95 + 0.1 * k, { step: Math.sin(t * 6 + i) }); } ctx.globalAlpha = 1; ILL_label(t, a);
}
function fuelCan(t, a, b, o) {
  bgPhoto('t42_1.jpg', t, a, b, 0.25); ctx.save(); ctx.translate(W / 2, 470); ctx.rotate(lerp(0, -0.42, ease(prog(t, a + 0.3, a + 1.3)))); ctx.shadowColor = 'rgba(0,0,0,0.7)'; ctx.shadowBlur = 40; ctx.fillStyle = '#7d2c1c'; ctx.beginPath(); ctx.roundRect(-190, -210, 380, 440, 22); ctx.fill(); ctx.shadowColor = 'transparent'; ctx.strokeStyle = '#4e190f'; ctx.lineWidth = 12; ctx.strokeRect(-150, -170, 300, 360); ctx.beginPath(); ctx.moveTo(-150, -170); ctx.lineTo(150, 190); ctx.moveTo(150, -170); ctx.lineTo(-150, 190); ctx.stroke(); ctx.fillStyle = '#4e190f'; ctx.fillRect(-170, -260, 80, 54); ctx.lineWidth = 20; ctx.beginPath(); ctx.moveTo(-40, -212); ctx.lineTo(-40, -262); ctx.lineTo(130, -262); ctx.lineTo(130, -212); ctx.stroke(); ctx.restore();
  const u = t - a - 1.4; if (u > 0 && u < 0.7) { ctx.fillStyle = '#d9a441'; ctx.beginPath(); ctx.arc(705, 360 + 700 * u * u, 13, 0, 7); ctx.fill(); } ILL_label(t, a); foot(t, o.at); bigNum('NO PETROL', '', o.at, t, { size: 190, y: H - 130 });
}
function gearIll(t, a, b, o) {   // two teeth break off the driving gear
  ctx.fillStyle = '#10151b'; ctx.fillRect(-300, -200, W + 600, H + 400); ctx.strokeStyle = 'rgba(120,170,200,0.12)'; ctx.lineWidth = 1; for (let x = 0; x < W; x += 60) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke(); } for (let y = 0; y < H; y += 60) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
  const G = (x, y, R, n, rot, col, miss) => { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.fillStyle = col; ctx.beginPath(); ctx.arc(0, 0, R, 0, 7); ctx.fill(); for (let i = 0; i < n; i++) { if (miss && i < 2) continue; ctx.save(); ctx.rotate(i * 2 * Math.PI / n); ctx.beginPath(); ctx.moveTo(-26, -R + 6); ctx.lineTo(-15, -R - 48); ctx.lineTo(15, -R - 48); ctx.lineTo(26, -R + 6); ctx.fill(); ctx.restore(); } ctx.fillStyle = '#10151b'; ctx.beginPath(); ctx.arc(0, 0, R * 0.22, 0, 7); ctx.fill(); for (let i = 0; i < 5; i++) { ctx.beginPath(); ctx.arc(Math.cos(i * 1.257) * R * 0.6, Math.sin(i * 1.257) * R * 0.6, R * 0.16, 0, 7); ctx.fill(); } ctx.restore(); };
  const sn = t > o.snap, r = sn ? (o.snap - a) * 0.9 + 0.05 * Math.sin((t - o.snap) * 22) * (1 - prog(t, o.snap, o.snap + 0.8)) : (t - a) * 0.9; G(760, 540, 300, 24, r, '#8d8576', sn); G(1290, 540, 180, 14, -r * 24 / 14 + 0.2, '#6c6f74');
  if (sn) { const u = t - o.snap; for (let i = 0; i < 2; i++) { ctx.save(); ctx.translate(1080 + u * (120 + 160 * i), 470 - u * 420 + 700 * u * u); ctx.rotate(u * 7 + i); ctx.fillStyle = '#c9b98f'; ctx.fillRect(-22, -26, 44, 52); ctx.restore(); } flash(0.5 * (1 - prog(t, o.snap, o.snap + 0.2)), '255,190,120'); } ILL_label(t, a);
}
function chassis(t, a, b, o) {   // bare frame, one repaired plate glows
  const z = lerp(o.z || 1, (o.z || 1) + 0.08, ease(prog(t, a, b))); ctx.fillStyle = '#0f1a24'; ctx.fillRect(0, 0, W, H); ctx.strokeStyle = 'rgba(140,190,220,0.13)'; ctx.lineWidth = 1; for (let x = 0; x < W; x += 60) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke(); } for (let y = 0; y < H; y += 60) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
  ctx.save(); ctx.translate(1120, 560); ctx.scale(z, z); ctx.translate(-1120, -560); const k = easeOut(prog(t, a, a + 0.9)); ctx.strokeStyle = '#cfe0ea'; ctx.lineWidth = 6; ctx.fillStyle = '#5d6872'; for (const y of [400, 690]) { ctx.fillRect(260, y, 1400 * k, 34); ctx.strokeRect(260, y, 1400 * k, 34); } for (const x of [300, 700, 1290, 1600]) if (k > (x - 260) / 1400) { ctx.fillRect(x, 434, 32, 256); ctx.strokeRect(x, 434, 32, 256); }
  for (const x of [440, 1500]) for (const y of [300, 800]) { ctx.globalAlpha = k; ctx.fillStyle = '#26323c'; ctx.beginPath(); ctx.roundRect(x - 130, y - 38, 260, 76, 30); ctx.fill(); ctx.stroke(); ctx.globalAlpha = 1; ctx.fillStyle = '#5d6872'; }
  if (t > o.plate) { const e = easeOut(prog(t, o.plate, o.plate + 0.5)); lampGlow(1090, 416, 330 + 20 * Math.sin(t * 4), 0.75 * e); ctx.fillStyle = '#c07a35'; ctx.strokeStyle = '#ffd9a0'; ctx.fillRect(980, 388, 230 * e, 58); ctx.strokeRect(980, 388, 230 * e, 58); ctx.fillStyle = '#2b1a0c'; for (let i = 0; i < 4; i++) if (e > 0.9) for (const y of [402, 432]) { ctx.beginPath(); ctx.arc(1006 + i * 60, y, 6, 0, 7); ctx.fill(); } }
  ctx.restore(); ILL_label(t, a);
}
function bicycle(x, y, s, rot, lamp) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); ctx.strokeStyle = INK; ctx.lineWidth = 7; for (const q of [-78, 78]) { ctx.beginPath(); ctx.arc(q, 0, 52, 0, 7); ctx.stroke(); } ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(-78, 0); ctx.lineTo(-34, -72); ctx.lineTo(50, -72); ctx.lineTo(0, 0); ctx.lineTo(-78, 0); ctx.moveTo(-34, -72); ctx.lineTo(0, 0); ctx.moveTo(78, 0); ctx.lineTo(46, -98); ctx.lineTo(74, -108); ctx.moveTo(-34, -72); ctx.lineTo(-42, -94); ctx.moveTo(-58, -96); ctx.lineTo(-24, -96); ctx.stroke(); ctx.fillStyle = '#3a3a3e'; ctx.beginPath(); ctx.arc(84, -78, 14, 0, 7); ctx.fill(); if (lamp > 0) { ctx.fillStyle = '#ffe9b8'; ctx.beginPath(); ctx.arc(92, -78, 10, 0, 7); ctx.fill(); lampGlow(96, -78, 420, 0.95 * lamp); } ctx.restore(); }
function bikeScene(t, a, b, o) {   // o.mode: argue | rider | lift | lit
  const s = lerp(1.02, 1.09, ease(prog(t, a, b))); ctx.save(); ctx.translate(W * 0.5, H * 0.62); ctx.scale(s, s); ctx.translate(-W * 0.5, -H * 0.62); boulevard(t, a); flyer(720, 960, 1.5, 0);
  const cop = x => { figure(x, 980, 1.75); ctx.fillStyle = INK; ctx.fillRect(x - 36, 650, 72, 26); ctx.fillRect(x - 48, 672, 60, 7); ctx.beginPath(); ctx.moveTo(x - 40, 718); ctx.lineTo(x + 40, 718); ctx.lineTo(x + 62, 870); ctx.lineTo(x - 62, 870); ctx.fill(); }; cop(1330);
  if (o.mode === 'argue') for (let i = 0; i < 5; i++) { const k = ease(prog(t, a + i * 0.15, a + 1.2 + i * 0.15)), x = lerp(2100, 1480 + i * 92, k); figure(x, 985 + (i % 2) * 16, 1.6, { step: k < 1 ? Math.sin(t * 9 + i) : 0 }); if (k > 0.9) { ctx.strokeStyle = INK; ctx.lineWidth = 20; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x - 24, 770); ctx.lineTo(x - 80, 720 + 28 * Math.sin(t * 7 + i * 2)); ctx.stroke(); } }
  if (o.mode === 'rider') { const k = ease(prog(t, a, a + 1.4)), x = lerp(2150, 1640, k); bicycle(x, 925, 1.15 * 1, 0, o.on ? prog(t, o.on, o.on + 0.3) : 0); figure(x - 6, 930, 1.45); }
  if (o.mode === 'lift' || o.mode === 'lit') { const k = o.mode === 'lit' ? 1 : ease(prog(t, a + 0.1, a + 1.6)); bicycle(lerp(1640, 860, k), lerp(925, 690, k) - Math.sin(Math.PI * k) * 160, 1.15, lerp(0, -0.05, k), o.mode === 'lit' ? prog(t, o.on, o.on + 0.4) : 0.35); if (o.mode === 'lift') for (const d of [-90, 80]) figure(lerp(1640, 860, k) + d, 990, 1.55); }
  ctx.restore(); ILL_label(t, a);
}
function lotCard(t, a, b, o) {   // the auction list
  bgPhoto('t60_0.jpg', t, a, b, 0.24); const e = easeOut(prog(t, a, a + 0.5)); ctx.save(); ctx.translate(W / 2, H / 2 + lerp(150, 10, e)); ctx.rotate(-0.015); paperCard(-560, -400, 1120, 800); text('AUCTION SALE', 0, -300, { size: 66, weight: 600, spacing: 16, align: 'center', color: '#25211b' }); text('E. R. THOMAS MOTOR COMPANY', 0, -240, { size: 34, weight: 400, spacing: 8, align: 'center', color: '#25211b' }); ctx.fillStyle = '#25211b'; ctx.fillRect(-490, -212, 980, 3);
  [['1827', 'WORK BENCH'], ['1828', 'CHAIN HOIST'], ['1829', 'FAMOUS NEW YORK TO PARIS RACER'], ['1830', 'TOOL CABINET'], ['1831', 'SCRAP IRON']].forEach(([n, q], i) => { const y = -130 + i * 108, hot = n === '1829', k = hot ? prog(t, o.at, o.at + 0.3) : 0; if (k > 0) { ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = 'rgba(255,205,40,0.8)'; ctx.fillRect(-500, y - 56, 1000 * easeOut(k), 80); ctx.restore(); } text(n, -470, y, { size: 46, font: 'Courier Prime', color: '#2b2620' }); text(q, -310, y, { size: 44, font: 'Courier Prime', color: hot ? '#a3221a' : '#6b6354' }); }); ctx.restore(); RECON(t, a);
}
