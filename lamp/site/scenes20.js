// EP20 USA vs Latin America - cold open set: Guadalupe Hidalgo at night, the treaty room, the lost north map,
// Sutter's Mill river + gold, 1700 split (Mexico City vs Boston), GDP bars, the Americas map, the piece of paper, two farms, montage.
const GOLD20 = '#f0c030', RED20 = '#e8180f';
Object.assign(CAST, {
  trist20: { hat: 'bare', hairStyle: 'tuft', look: LK('#1e1e26', '#2a2a34', '#3a3a46', '#1e1e26', '#f2f2f2', { hair: '#5a3a22', shoes: '#0a0a0a' }), over: 'tie' },
  mexC20: { hat: 'bald', hairC: '#2a1c14', mus: true, musCol: '#2a1c14', hairStyle: 'none', look: LK('#1a1a22', '#26262e', '#34343e', '#1a1a22', '#f2f2f2', Object.assign({ shoes: '#0a0a0a' }, SKL)), over: 'tie' },
  mexB20: { hat: 'bare', hairStyle: 'curly', mus: true, musCol: '#1a1210', look: LK('#2a1e1a', '#3a2a24', '#4a3830', '#1a1a22', '#f2f2f2', Object.assign({ hair: '#1a1210', shoes: '#0a0a0a' }, SKL)), over: 'tie' },
  marsh20: { hat: 'slouch', beard: true, beardCol: '#4a3a2a', hairStyle: 'none', look: LK('#6a5a46', '#7e6c54', '#948064', '#3a3a4a', '#d8ccb0', { shoes: '#3a2a1a' }) },
  ohF20: { hat: 'straw', beard: true, beardCol: '#6a4a2a', hairStyle: 'none', look: LK('#3a5a8a', '#4a6ea4', '#5e84bc', '#5a4a3a', '#e8e0cc', { shoes: '#3a2a1a', skin1: '#ecc4a0' }) },
  ohW20: { dress: true, hairStyle: 'bun', look: LK('#8a4a4a', '#a05e5e', '#b87474', '#a05e5e', '#e8e0cc', { hair: '#6a4a2a' }) },
  hacO20: { hat: 'brim19', hatCol: '#2a1e16', mustache: true, hairStyle: 'none', look: LK('#1e1a16', '#2a241e', '#3a322a', '#1e1a16', '#f2ead8', Object.assign({ shoes: '#1a1210' }, SKL)) },
});
function sky20(c0, c1) { return sky19(c0, c1); }
// projected polygon on a satellite map region
function poly20(r, pts) { return 'M' + pts.map(q => { const p = PR15(r, q[0], q[1]); return p[0].toFixed(1) + ' ' + p[1].toFixed(1); }).join('L') + 'Z'; }
function fillR20(r, pts, col, a, o) { o = o || {}; if (a <= 0) return ''; const d = poly20(r, pts);
  return `<path d="${d}" fill="${col}" opacity="${(o.op || .58) * a}"/><path d="${d}" fill="none" stroke="#ffc840" stroke-width="${o.gw || 12}" opacity="${.45 * a}" filter="url(#gl)"/><path d="${d}" fill="none" stroke="${o.edge || '#ffe08a'}" stroke-width="${o.ew || 3}" opacity="${a}" stroke-linejoin="round"/>`; }
// ---------- shapes (lon, lat)
const CESS20 = [[-124.2, 42], [-111, 42], [-106.5, 40.5], [-105.5, 38.5], [-103, 36.5], [-100, 36.5], [-100, 34.5], [-94.5, 33.6], [-94, 31.5], [-93.8, 29.7], [-94.7, 29.3], [-97.4, 27.8], [-97.15, 25.95], [-99.5, 27.5], [-101.4, 29.8], [-103, 29], [-104.5, 29.6], [-106.6, 31.8], [-108.2, 31.8], [-111, 31.33], [-114.8, 32.5], [-117.1, 32.5], [-118.5, 34], [-120.6, 34.5], [-121.9, 36.6], [-122.5, 37.8], [-123.8, 39.5]];
const MEX20 = [[-117.1, 32.5], [-114.8, 32.5], [-111, 31.33], [-108.2, 31.8], [-106.6, 31.8], [-104.5, 29.6], [-103, 29], [-101.4, 29.8], [-99.5, 27.5], [-97.15, 25.95], [-97.7, 22], [-97.2, 20], [-96, 19], [-94.5, 18.2], [-92, 18.6], [-90.5, 19.8], [-90.4, 21], [-87, 21.5], [-87.5, 19], [-88.3, 18.4], [-89.2, 17.8], [-91.4, 17.3], [-90.5, 16], [-92.2, 14.5], [-94, 16], [-96.5, 15.7], [-98.5, 16.3], [-101, 17.3], [-103.5, 18.3], [-105.5, 20.4], [-105.3, 21.8], [-106, 23.2], [-108, 25], [-109.3, 26.5], [-111, 28], [-112.8, 30.2], [-114.6, 31.7], [-114.2, 29], [-112.3, 26.8], [-110.3, 24.2], [-109.5, 23.2], [-110, 22.9], [-112.1, 24.7], [-114.1, 27.6], [-115.7, 30.3]];
const CAM20 = [[-92.2, 14.5], [-90.5, 16], [-91.4, 17.3], [-89.2, 17.8], [-88.3, 18.4], [-88.2, 16], [-85.5, 16], [-83.4, 15.2], [-83.6, 12], [-83.7, 10.9], [-82, 9], [-79.5, 9.6], [-77.4, 8.6], [-77.9, 7.2], [-79.5, 7.5], [-80.4, 8.2], [-81.7, 8], [-83.6, 8.4], [-85.7, 9.9], [-85.7, 11.1], [-87.5, 13], [-89.4, 13.5], [-91.4, 13.9]];
const SAM20 = [[-77.4, 8.6], [-75.5, 10.5], [-72, 11.9], [-71.3, 11], [-70, 12.2], [-66, 10.6], [-62, 10.7], [-60, 8.5], [-57, 6], [-52, 4.9], [-50, 1.8], [-49.5, 0], [-48, -1], [-44.5, -2.5], [-40, -2.9], [-35.2, -5.4], [-35, -9], [-38.9, -13.5], [-39.2, -17.7], [-40.5, -20.5], [-42, -22.9], [-44.5, -23.3], [-48.5, -26], [-48.6, -28.5], [-50.8, -31], [-53.4, -33.7], [-55, -34.9], [-57.5, -35.2], [-57.5, -38.2], [-62.2, -38.8], [-65, -41], [-63.8, -42.4], [-65.3, -45], [-67.6, -46.5], [-65.8, -47.8], [-68.3, -50.2], [-69.2, -52.5], [-68.5, -54.8], [-71.5, -54], [-74.5, -52], [-75.5, -48], [-74, -44], [-73.6, -40], [-73.5, -37], [-71.7, -33], [-71.4, -28], [-70.4, -23.5], [-70.3, -18.4], [-72.4, -16.7], [-76.2, -14], [-77.7, -11], [-79.6, -7.4], [-81.2, -6], [-80.3, -3.4], [-80.9, -1.2], [-80, .8], [-78.9, 1.6], [-77.3, 3.9], [-77.4, 6.5], [-77.9, 7.2]];
const CUBA20 = [[-84.9, 21.9], [-82, 23.2], [-80, 23.1], [-77, 21.7], [-74.2, 20.2], [-77.5, 19.9], [-79.5, 21.6], [-82.5, 22.2]];
const US20 = [[-124.7, 48.4], [-123, 49], [-95.2, 49], [-89.6, 48], [-84.8, 46.5], [-83, 46], [-82.5, 43], [-79, 43.3], [-76, 44], [-74.7, 45], [-71.5, 45], [-69.2, 47.4], [-67.8, 47], [-67, 44.8], [-70.2, 43.6], [-70.6, 42.6], [-70, 41.7], [-71.9, 41.3], [-74, 40.6], [-74, 39.6], [-75.5, 38.8], [-76, 37], [-75.7, 35.3], [-77.9, 33.9], [-79.3, 33], [-81, 32], [-81.5, 30.5], [-80.1, 26.9], [-80.4, 25.2], [-81.8, 26.1], [-82.7, 28], [-83.6, 29.9], [-85.3, 29.7], [-86.5, 30.4], [-89.6, 30.2], [-89.2, 29.2], [-90.5, 29.1], [-93.8, 29.7], [-94.7, 29.3], [-97.4, 27.8], [-97.15, 25.95], [-99.5, 27.5], [-101.4, 29.8], [-103, 29], [-104.5, 29.6], [-106.6, 31.8], [-108.2, 31.8], [-111, 31.33], [-114.8, 32.5], [-117.1, 32.5], [-118.5, 34], [-120.6, 34.5], [-121.9, 36.6], [-122.5, 37.8], [-123.8, 39.5], [-124.2, 42], [-124, 46.2]];
// ---------- maps
function mapMex20(t, lt, o) { o = o || {}; const r = 'mex'; let g = `<image href="bm15_mex.jpg" width="1920" height="1080" preserveAspectRatio="none"/>`;
  const k = o.lost === undefined ? 0 : clamp(prog(lt, o.lost, o.lost + 1.0));
  g += fillR20(r, MEX20, RED20, 1);
  // the lost north: red (Mexican), flashes, then turns US blue
  const fl = k > 0 && k < 1 ? .5 + .5 * Math.sin(lt * 18) : 1;
  g += fillR20(r, CESS20, k >= 1 ? '#2a5ad8' : RED20, fl, { edge: k > 0 ? '#ffffff' : '#ffe08a', ew: k > 0 ? 5 : 3 });
  if (k > 0) { const d = poly20(r, CESS20); g += `<path d="${d}" fill="none" stroke="#fff" stroke-width="7" stroke-dasharray="26 18" stroke-dashoffset="${-lt * 60}" opacity="${.9}"/>`; }
  const P = (a, b) => PR15(r, a, b);
  const m = P(-102.5, 23.5), c = P(-113, 37);
  g += `<text x="${m[0]}" y="${m[1]}" text-anchor="middle" font-family="Georgia,serif" font-weight="bold" font-size="64" fill="#fff" stroke="${INK}" stroke-width="10" paint-order="stroke" letter-spacing="4">MEXICO</text>`;
  if (k > .2) g += `<g opacity="${prog(lt, o.lost + .2, o.lost + .6)}"><text x="${c[0]}" y="${c[1]}" text-anchor="middle" font-family="Arial Black,Arial" font-size="58" fill="#fff" stroke="${INK}" stroke-width="10" paint-order="stroke">HALF OF MEXICO</text><text x="${c[0]}" y="${c[1] + 64}" text-anchor="middle" font-family="Georgia,serif" font-weight="bold" font-size="42" fill="#ffe08a" stroke="${INK}" stroke-width="8" paint-order="stroke">TO THE UNITED STATES</text></g>`;
  else g += `<text x="${c[0]}" y="${c[1]}" text-anchor="middle" font-family="Georgia,serif" font-weight="bold" font-size="44" fill="#fff" stroke="${INK}" stroke-width="8" paint-order="stroke" opacity=".9">MEXICO 1847</text>`;
  if (o.gold) { const s = P(-120.9, 38.8); const a = prog(lt, o.gold, o.gold + .5); g += `<g opacity="${a}"><circle cx="${s[0]}" cy="${s[1]}" r="${70 + 8 * Math.sin(t * 4)}" fill="${GOLD20}" opacity=".35" filter="url(#gl)"/><circle cx="${s[0]}" cy="${s[1]}" r="18" fill="${GOLD20}" stroke="${INK}" stroke-width="4"/><text x="${s[0] + 30}" y="${s[1] - 30}" font-family="Arial Black,Arial" font-size="40" fill="${GOLD20}" stroke="${INK}" stroke-width="8" paint-order="stroke">GOLD</text></g>`; }
  return g; }
function mapCal20(t, lt) { const r = 'cal'; let g = `<image href="bm15_cal.jpg" width="1920" height="1080" preserveAspectRatio="none"/>`; const s = PR15(r, -120.9, 38.8), sf = PR15(r, -122.42, 37.77);
  const a = prog(lt, .2, .8);
  g += `<circle cx="${s[0]}" cy="${s[1]}" r="${230 + 20 * Math.sin(t * 3)}" fill="${GOLD20}" opacity="${.35 * a}" filter="url(#gl)"/>` + [...Array(14)].map((_, i) => { const an = i / 14 * Math.PI * 2 + t * .3; return `<path d="M${s[0] + Math.cos(an) * 60} ${s[1] + Math.sin(an) * 60} L${s[0] + Math.cos(an) * (150 + 40 * a)} ${s[1] + Math.sin(an) * (150 + 40 * a)}" stroke="#ffe08a" stroke-width="6" opacity="${.7 * a}"/>`; }).join('');
  g += `<circle cx="${s[0]}" cy="${s[1]}" r="26" fill="${GOLD20}" stroke="${INK}" stroke-width="5"/><text x="${s[0]}" y="${s[1] - 210}" text-anchor="middle" font-family="Georgia,serif" font-weight="bold" font-size="54" fill="#fff" stroke="${INK}" stroke-width="9" paint-order="stroke">SUTTER'S MILL</text>`;
  g += `<circle cx="${sf[0]}" cy="${sf[1]}" r="12" fill="#fff" stroke="${INK}" stroke-width="4"/><text x="${sf[0]}" y="${sf[1] + 60}" text-anchor="middle" font-family="Georgia,serif" font-weight="bold" font-size="40" fill="#fff" stroke="${INK}" stroke-width="8" paint-order="stroke">San Francisco</text>`;
  return g; }
function mapAmr20(t, lt, o) { o = o || {}; const r = 'amr'; let g = `<image href="bm15_amr.jpg" width="1920" height="1080" preserveAspectRatio="none"/>`;
  const a1 = prog(lt, o.us === undefined ? .2 : o.us, (o.us === undefined ? .2 : o.us) + .6), a2 = prog(lt, o.la === undefined ? .5 : o.la, (o.la === undefined ? .5 : o.la) + .6);
  g += fillR20(r, US20, GOLD20, a1, { op: .7, edge: '#fff8d0' });
  [MEX20, CAM20, SAM20, CUBA20].forEach(p => { g += fillR20(r, p, RED20, a2, { op: .62 }); });
  const u = PR15(r, -99, 39.5), l = PR15(r, -60, -12);
  if (!o.nolab) g += `<text x="${u[0]}" y="${u[1] + 14}" text-anchor="middle" font-family="Arial Black,Arial" font-size="${o.big ? 62 : 48}" fill="#fff" stroke="${INK}" stroke-width="10" paint-order="stroke" opacity="${a1}">${o.labU || 'RICH'}</text><text x="${l[0]}" y="${l[1]}" text-anchor="middle" font-family="Arial Black,Arial" font-size="${o.big ? 62 : 48}" fill="#fff" stroke="${INK}" stroke-width="10" paint-order="stroke" opacity="${a2}">${o.labL || 'POOR'}</text>`;
  return g; }
// ---------- Guadalupe Hidalgo at night in the rain
function adobe20(x, base, w, h, col, win, t) { let g = `<g stroke="${INK}" stroke-width="5"><rect x="${x}" y="${base - h}" width="${w}" height="${h}" fill="${col}"/><rect x="${x - 8}" y="${base - h - 14}" width="${w + 16}" height="18" fill="#4a3a30"/>`;
  (win || []).forEach((wx, i) => { const lit = i % 2 === 0; g += `<rect x="${x + wx}" y="${base - h * .62}" width="60" height="80" fill="${lit ? '#ffcf7a' : '#1a1622'}"/>${lit ? `<rect x="${x + wx - 30}" y="${base - h * .62 - 30}" width="120" height="140" fill="#ffcf7a" opacity="${.14 + .04 * Math.sin(t * 6 + i)}" stroke="none"/>` : ''}<path d="M${x + wx + 30} ${base - h * .62} L${x + wx + 30} ${base - h * .62 + 80}" stroke-width="3"/>`; });
  return g + '</g>'; }
function village20(t, lt, o) { o = o || {}; let g = sky20('#05070f', '#1a2036') + cloudsB(t, 160, '#2a3048', .8) + cloudsB(t * 1.4 + 40, 300, '#222840', .7);
  const fl = o.flash && lt > o.flash && lt < o.flash + .25 ? 1 - (lt - o.flash) / .25 : 0;
  // hills
  g += `<path d="M0 640 Q400 560 900 600 Q1400 540 1920 610 L1920 760 L0 760Z" fill="#101420"/>`;
  // the basilica of Guadalupe on the hill (twin towers + dome)
  g += `<g stroke="${INK}" stroke-width="5"><rect x="1180" y="420" width="380" height="220" fill="#3a3448"/><rect x="1150" y="300" width="80" height="340" fill="#463e54"/><rect x="1510" y="300" width="80" height="340" fill="#463e54"/>${[1190, 1550].map(x => `<path d="M${x - 40} 300 Q${x} 230 ${x + 40} 300Z" fill="#5a5068"/><path d="M${x} 236 L${x} 200 M${x - 12} 214 L${x + 12} 214" stroke-width="4"/>`).join('')}<path d="M1290 420 Q1370 300 1450 420Z" fill="#5a5068"/><rect x="1340" y="520" width="60" height="120" rx="30" fill="#ffcf7a"/></g>`;
  // street with houses, lit windows
  g += `<rect y="740" width="1920" height="340" fill="#1a1a22"/>` + [...Array(14)].map((_, i) => `<ellipse cx="${80 + i * 140}" cy="${880 + (i % 3) * 50}" rx="${60 + (i % 2) * 30}" ry="10" fill="#ffcf7a" opacity="${.12 + .06 * Math.sin(t * 4 + i)}"/>`).join('');
  g += adobe20(-20, 780, 520, 300, '#4a3e44', [80, 260, 400], t) + adobe20(560, 790, 380, 240, '#54464a', [70, 250], t);
  // the house of the signing: guards + carriage
  g += `<g transform="translate(1500,860)" stroke="${INK}" stroke-width="5"><rect x="-200" y="-140" width="320" height="120" fill="#2a2026"/><circle cx="-150" cy="0" r="54" fill="none" stroke-width="10"/><circle cx="70" cy="0" r="54" fill="none" stroke-width="10"/><circle cx="130" cy="-120" r="12" fill="#ffcf7a"/><circle cx="130" cy="-120" r="44" fill="#ffcf7a" opacity=".2" stroke="none"/><path d="M-200 -140 Q-40 -200 120 -140" fill="#3a2e34"/></g>`;
  g += Q('usS', 1080, 900, .95, { flip: 1, blink: t }) + Q('usS', 1230, 905, .95, { blink: t + 2 });
  g += rain15(t, 160) + `<rect width="1920" height="1080" fill="#e8eeff" opacity="${fl * .55}"/>`;
  return g; }
// ---------- the treaty room
function candle20(x, y, t, s) { s = s || 1; const f = Math.sin(t * 9 + x) * 3; return `<g transform="translate(${x},${y}) scale(${s})" stroke="${INK}" stroke-width="3"><circle cy="-130" r="120" fill="#ffcf7a" opacity="${.12 + .03 * Math.sin(t * 7 + x)}" stroke="none"/><rect x="-12" y="-90" width="24" height="90" fill="#f2ead8"/><path d="M0 -92 Q-12 -${118 + f} ${f / 2} -${142 + f} Q12 -118 0 -92Z" fill="#ffd27a"/><path d="M0 -96 Q-5 -112 0 -122 Q5 -112 0 -96Z" fill="#fff6d8" stroke="none"/><path d="M-40 0 L40 0 L28 18 L-28 18Z" fill="#c8a040"/></g>`; }
function treaty20(t, lt, o) { o = o || {}; const fl = .9 + .1 * Math.sin(t * 7) * Math.sin(t * 2.3);
  let g = `<rect width="1920" height="1080" fill="#20140e"/>` + [...Array(12)].map((_, i) => `<rect x="${i * 170 - 20}" y="0" width="160" height="760" fill="${['#2e1e14', '#2a1a12', '#321f15'][i % 3]}" stroke="#140c08" stroke-width="4"/>`).join('');
  // rain window on the left
  g += `<g stroke="${INK}" stroke-width="7"><rect x="120" y="120" width="380" height="480" fill="#0c1222"/></g>` + [...Array(26)].map((_, i) => { const x = 130 + hash(i) * 360, y = (hash(i * 3) * 480 + t * 420 * (1 + hash(i))) % 480 + 120; return `<path d="M${x} ${y} l-3 26" stroke="#8a9ac8" stroke-width="3" opacity=".6"/>`; }).join('') + `<path d="M310 120 L310 600 M120 360 L500 360" stroke="#3a2a1e" stroke-width="14"/>`;
  if (o.flash && lt > o.flash && lt < o.flash + .2) g += `<rect x="120" y="120" width="380" height="480" fill="#e8eeff" opacity=".8"/>`;
  // map of Mexico on the wall
  g += `<g transform="translate(1420,180)" stroke="${INK}" stroke-width="5"><rect width="360" height="260" fill="#d8c8a0"/><path d="M40 60 Q120 40 200 70 Q260 100 300 160 Q250 200 220 230 Q180 180 120 160 Q60 120 40 60Z" fill="#c86a4a" opacity=".8" stroke-width="3"/><path d="M40 60 Q120 40 200 70 L180 120 Q100 110 40 60Z" fill="#8a2a1a" opacity="${o.lost ? .4 + .4 * Math.sin(t * 6) : .5}" stroke-width="3"/></g>`;
  // the men behind the table
  const who = o.who || [['mexC20', 720, 'sad'], ['mexB20', 900, 'worried'], ['trist20', 1240, 'neutral']];
  who.forEach((w, i) => { g += Q(w[0], w[1], 1010, 1.25, { expr: w[2], flip: w[1] > 1000 ? 1 : 0, blink: t + i * 1.7, pose: w[3] || 'idle' }); });
  // table
  g += `<g stroke="${INK}" stroke-width="6"><path d="M180 760 L1740 760 L1820 1080 L100 1080Z" fill="#1e4a2e"/><path d="M180 760 L1740 760" stroke="#c8a040" stroke-width="8"/></g>`;
  // the treaty paper + quill
  const k = clamp(prog(lt, o.signAt || .3, (o.signAt || .3) + 1.6));
  g += `<g transform="translate(860,880) rotate(-4)" stroke="${INK}" stroke-width="4"><rect x="-200" y="-90" width="400" height="200" fill="#f2ead8"/>${[0, 1, 2, 3].map(i => `<rect x="-170" y="${-70 + i * 26}" width="${300 - i * 30}" height="8" fill="#a89a80" stroke="none"/>`).join('')}<path d="M-120 70 ${[...Array(10)].map((_, i) => `Q${-110 + i * 18} ${50 + (i % 2) * 34} ${-102 + i * 18} 70`).join(' ')}" fill="none" stroke="#1e140d" stroke-width="4" stroke-dasharray="320" stroke-dashoffset="${320 * (1 - k)}"/></g>`;
  const qx = 860 - 120 + 180 * k, qy = 950 + Math.sin(lt * 14) * 6 * (k < 1 ? 1 : 0);
  g += `<g transform="translate(${qx},${qy}) rotate(30)" stroke="${INK}" stroke-width="3"><path d="M0 0 L-8 -40 Q-30 -150 10 -220 Q30 -140 8 -40Z" fill="#f2f2f2"/><path d="M0 0 L-4 -40" stroke-width="2"/></g>`;
  g += `<g stroke="${INK}" stroke-width="4"><rect x="1140" y="880" width="60" height="50" rx="8" fill="#1a1a22"/></g>`;
  if (o.coins) { const c = prog(lt, o.coins, o.coins + 1.2); g += [...Array(Math.floor(14 * c))].map((_, i) => `<ellipse cx="${1300 + (i % 4) * 46 + (i > 7 ? 20 : 0)}" cy="${930 - Math.floor(i / 4) * 16}" rx="40" ry="14" fill="${GOLD20}" stroke="${INK}" stroke-width="3"/>`).join(''); }
  g += candle20(380, 780, t, 1.3) + candle20(1560, 780, t, 1.3);
  g += `<rect width="1920" height="1080" fill="#ff9a40" opacity="${.05 * fl}"/>`;
  return g; }
// treaty paper close-up
function treatyCU20(t, lt, o) { o = o || {}; let g = `<rect width="1920" height="1080" fill="#1e4a2e"/><circle cx="960" cy="540" r="700" fill="#ffcf7a" opacity="${.12 + .03 * Math.sin(t * 7)}"/>`;
  g += `<g transform="translate(960,560) rotate(-3)" stroke="${INK}" stroke-width="6"><rect x="-620" y="-420" width="1240" height="860" fill="#f2ead8"/><text x="0" y="-300" text-anchor="middle" font-family="Georgia,serif" font-weight="700" font-size="58" fill="#1e140d" stroke="none">TRATADO DE PAZ, AMISTAD Y LÍMITES</text><text x="0" y="-230" text-anchor="middle" font-family="Georgia,serif" font-style="italic" font-size="40" fill="#3a2a1e" stroke="none">Guadalupe Hidalgo · 2 de febrero de 1848</text>` +
    [...Array(7)].map((_, i) => `<rect x="-540" y="${-160 + i * 46}" width="${1080 - (i % 3) * 120}" height="12" fill="#b8aa90" stroke="none"/>`).join('') + `</g>`;
  const k = clamp(prog(lt, .2, 1.8)); g += `<path d="M560 860 ${[...Array(14)].map((_, i) => `Q${580 + i * 30} ${820 + (i % 2) * 70} ${595 + i * 30} 860`).join(' ')}" fill="none" stroke="#1e140d" stroke-width="7" stroke-dasharray="700" stroke-dashoffset="${700 * (1 - k)}"/>`;
  const qx = 560 + 420 * k; g += `<g transform="translate(${qx},${860 + Math.sin(lt * 14) * 8 * (k < 1 ? 1 : 0)}) rotate(28)" stroke="${INK}" stroke-width="4"><path d="M0 0 L-14 -70 Q-50 -260 16 -380 Q50 -240 14 -70Z" fill="#f6f6f6"/></g>`;
  g += `<g transform="translate(1380,820) rotate(-12)" opacity="${prog(lt, 1.8, 2.0)}"><circle r="90" fill="#9a1e1a" stroke="${INK}" stroke-width="5"/><circle r="60" fill="none" stroke="#c8403a" stroke-width="6"/></g>`;
  return g; }
// ---------- Sutter's Mill at dawn
function river20(t, lt, o) { o = o || {}; let g = sky20('#2a3a6a', '#f0a870') + `<circle cx="1500" cy="420" r="160" fill="#ffd8a0" opacity=".35"/><circle cx="1500" cy="420" r="60" fill="#fff0c8"/>` + cloudsB(t, 180, '#f0c0a0', .5) + birds13(t, 4, 160, 3);
  g += `<path d="M0 520 Q300 380 700 470 Q1100 360 1500 460 Q1750 400 1920 470 L1920 700 L0 700Z" fill="#4a5a6a"/><path d="M0 600 Q400 500 900 580 Q1300 500 1920 590 L1920 760 L0 760Z" fill="#2e4a3a"/>`;
  g += [...Array(22)].map((_, i) => { const x = i * 95 - 30, b = 600 + (i % 4) * 20, h = 160 + (i % 5) * 40; return `<path d="M${x} ${b} L${x + 26} ${b - h} L${x + 52} ${b}Z" fill="${['#1e3a2a', '#24402e', '#1a3426'][i % 3]}" stroke="${INK}" stroke-width="3"/>`; }).join('');
  // the sawmill: timber frame + roof on the left bank
  g += `<g stroke="${INK}" stroke-width="6"><path d="M120 740 L120 470 L560 470 L560 740" fill="none" stroke-width="14"/><path d="M80 480 L340 360 L600 480Z" fill="#6a4a2e"/><rect x="160" y="560" width="360" height="40" fill="#8a6a46"/>${[0, 1, 2, 3].map(i => `<rect x="${170 + i * 90}" y="620" width="70" height="20" fill="#a8845a"/>`).join('')}</g>`;
  // river
  g += `<path d="M0 760 Q600 720 1920 760 L1920 1080 L0 1080Z" fill="#3a6a8a"/>` + [...Array(26)].map((_, i) => `<path d="M${(i * 110 + t * 70) % 2100 - 100} ${790 + (i % 7) * 40} q40 -8 80 0" stroke="#bfe0f0" stroke-width="4" fill="none" opacity=".5"/>`).join('');
  g += `<path d="M0 1000 Q500 960 1000 1010 Q1500 980 1920 1010 L1920 1080 L0 1080Z" fill="#7a6a4a"/>` + [...Array(12)].map((_, i) => `<ellipse cx="${hash(i) * 1920}" cy="${1020 + hash(i * 3) * 40}" rx="${30 + hash(i * 5) * 40}" ry="14" fill="#5a4e3a" stroke="${INK}" stroke-width="3"/>`).join('');
  // glints in the water
  if (o.glint !== undefined) { const a = prog(lt, o.glint, o.glint + .4); g += [...Array(5)].map((_, i) => { const x = 1060 + i * 34, y = 910 + (i % 2) * 18, s = (.5 + .5 * Math.sin(t * 9 + i * 2)) * a; return `<g transform="translate(${x},${y}) scale(${s})"><path d="M0 -26 L5 -5 L26 0 L5 5 L0 26 L-5 5 L-26 0 L-5 -5Z" fill="#fff6b0"/></g>`; }).join('') + `<circle cx="1120" cy="920" r="60" fill="${GOLD20}" opacity="${.25 * a}" filter="url(#gl)"/>`; }
  if (!o.empty) g += Q('marsh20', o.mx || 1180, 960, o.ms || 1.25, { expr: o.expr || 'lookup', blink: t, flip: 1, pose: o.pose || 'idle' }) + `<path d="M${(o.mx || 1180) - 120} 950 Q${o.mx || 1180} 930 ${(o.mx || 1180) + 120} 950" stroke="#bfe0f0" stroke-width="5" fill="none" opacity=".7"/>`;
  return g; }
// gold flake in a hand (close-up)
function gold20(t, lt) { let g = `<rect width="1920" height="1080" fill="#2e5a74"/>` + [...Array(30)].map((_, i) => `<path d="M${(i * 90 + t * 50) % 2100 - 100} ${80 + (i % 10) * 100} q60 -12 120 0" stroke="#8ac0d8" stroke-width="10" fill="none" opacity=".25" filter="url(#b6)"/>`).join('');
  const k = E(prog(lt, 0, .8));
  // open palm seen from above, fingers pointing up, thumb to the left
  g += `<g transform="translate(900,${900 - 80 * k}) scale(2.2)" stroke="${INK}" stroke-width="4">` +
    [[-48, -150, -8], [-16, -170, -2], [16, -165, 4], [46, -140, 10]].map(f => `<rect x="${f[0] - 15}" y="${f[1]}" width="30" height="${-f[1] - 40}" rx="15" fill="#dcae86" transform="rotate(${f[2]} ${f[0]} -40)"/>`).join('') +
    `<path d="M-70 -60 Q-74 40 -40 90 L50 90 Q76 40 70 -60 Q0 -76 -70 -60Z" fill="#dcae86"/><path d="M-66 -10 Q-120 -40 -128 -90 Q-110 -104 -92 -80 Q-80 -50 -56 -40Z" fill="#dcae86"/><path d="M-40 -20 Q0 0 40 -24 M-30 30 Q0 40 30 26" stroke="#b88a66" stroke-width="3" fill="none"/><rect x="-46" y="88" width="92" height="140" fill="#6a5a46"/></g>`;
  const gx = 900, gy = 620 - 190 * k;
  g += `<circle cx="${gx}" cy="${gy}" r="${180 + 20 * Math.sin(t * 5)}" fill="${GOLD20}" opacity=".3" filter="url(#gl)"/><path d="M${gx - 60} ${gy + 10} Q${gx - 50} ${gy - 40} ${gx} ${gy - 36} Q${gx + 50} ${gy - 50} ${gx + 64} ${gy - 6} Q${gx + 40} ${gy + 40} ${gx - 6} ${gy + 34} Q${gx - 50} ${gy + 44} ${gx - 60} ${gy + 10}Z" fill="${GOLD20}" stroke="${INK}" stroke-width="6"/><path d="M${gx - 30} ${gy - 10} Q${gx} ${gy - 26} ${gx + 30} ${gy - 16}" stroke="#fff6b0" stroke-width="8" fill="none"/>`;
  g += [...Array(8)].map((_, i) => { const an = i / 8 * Math.PI * 2 + t; const s = .6 + .4 * Math.sin(t * 6 + i); return `<g transform="translate(${gx + Math.cos(an) * 120},${gy + Math.sin(an) * 100}) scale(${s})"><path d="M0 -24 L5 -5 L24 0 L5 5 L0 24 L-5 5 L-24 0 L-5 -5Z" fill="#fff6b0"/></g>`; }).join('');
  return g; }
// ---------- 1700 split: Mexico City (rich, silver) | Boston (mud)
function mxCity20(t, o) { o = o || {}; let g = sky20('#3a7ad0', '#bfe0f8') + cloudsB(t, 140, '#fff', .7) + birds13(t, 4, 140, 7);
  g += `<path d="M0 560 Q300 300 520 340 Q700 260 960 520 L960 640 L0 640Z" fill="#7a8aa8"/><path d="M380 340 Q460 280 540 330" stroke="#fff" stroke-width="18" fill="none" opacity=".8"/>`;
  // cathedral: twin bell towers, dome, gold doors
  g += `<g stroke="${INK}" stroke-width="5"><rect x="240" y="400" width="480" height="300" fill="#c8a878"/>${[260, 640].map(x => `<rect x="${x}" y="260" width="60" height="440" fill="#d8b888"/><rect x="${x - 10}" y="240" width="80" height="30" fill="#b89868"/><path d="M${x} 240 Q${x + 30} 170 ${x + 60} 240Z" fill="#c0c8d0"/><rect x="${x + 18}" y="300" width="24" height="50" rx="12" fill="#3a2a1e"/>`).join('')}<path d="M400 400 Q480 300 560 400Z" fill="#c0c8d0"/><path d="M430 700 L430 560 Q480 510 530 560 L530 700Z" fill="${GOLD20}"/></g>`;
  // plaza: carriage + silver glints
  g += `<rect y="700" width="960" height="380" fill="#b8a080"/>` + [...Array(10)].map((_, i) => `<path d="M${i * 100} 700 L${i * 140 - 180} 1080" stroke="#a08868" stroke-width="3"/>`).join('');
  g += `<g transform="translate(${180 + (t * 30) % 300},900)" stroke="${INK}" stroke-width="5"><rect x="-110" y="-150" width="200" height="110" rx="20" fill="#5a1e2a"/><rect x="-80" y="-130" width="60" height="50" fill="#ffe8b0"/><circle cx="-70" cy="-20" r="40" fill="none" stroke="${GOLD20}" stroke-width="8"/><circle cx="60" cy="-20" r="40" fill="none" stroke="${GOLD20}" stroke-width="8"/><path d="M90 -90 L200 -90" stroke-width="4"/><g transform="translate(250,0)"><path d="M-60 -70 Q-60 -120 0 -120 L50 -120 L60 -160 L80 -150 L70 -100 L70 -30 L50 -30 L50 -70 L-40 -70 L-40 -30 L-60 -30Z" fill="#e8e0d0"/></g></g>`;
  g += Q('hacO20', 760, 1010, 1.0, { blink: t, flip: 1, expr: 'smile' });
  g += [...Array(6)].map((_, i) => { const s = .5 + .5 * Math.sin(t * 5 + i * 1.7); return `<g transform="translate(${300 + i * 70},${560 + (i % 2) * 40}) scale(${s * .8})"><path d="M0 -20 L4 -4 L20 0 L4 4 L0 20 L-4 4 L-20 0 L-4 -4Z" fill="#fff"/></g>`; }).join('');
  return g; }
function boston20(t, o) { let g = sky20('#5a6470', '#a8aeb4') + cloudsB(t, 160, '#8a9098', .8);
  g += `<path d="M0 600 Q300 540 600 580 Q800 540 960 570 L960 700 L0 700Z" fill="#3a4a3a"/>` + [...Array(8)].map((_, i) => `<path d="M${i * 130} 600 L${i * 130 + 30} ${470 - (i % 3) * 30} L${i * 130 + 60} 600Z" fill="#24341e" stroke="${INK}" stroke-width="3"/>`).join('');
  // log cabins with smoke
  g += [[120, 700, 300], [520, 690, 260]].map(([x, b, w], j) => `<g stroke="${INK}" stroke-width="5"><rect x="${x}" y="${b - 170}" width="${w}" height="170" fill="#6a4a2e"/>${[...Array(6)].map((_, i) => `<path d="M${x} ${b - 170 + i * 28} L${x + w} ${b - 170 + i * 28}" stroke-width="3"/>`).join('')}<path d="M${x - 20} ${b - 170} L${x + w / 2} ${b - 270} L${x + w + 20} ${b - 170}Z" fill="#4a3a2a"/><rect x="${x + w * .7}" y="${b - 280}" width="30" height="80" fill="#5a4a3a"/><rect x="${x + 30}" y="${b - 110}" width="60" height="110" fill="#2a1e14"/></g>` + [...Array(4)].map((_, i) => `<circle cx="${x + w * .7 + 15 + Math.sin(t + i) * 12 + i * 8}" cy="${b - 300 - i * 50 - (t * 20) % 50}" r="${16 + i * 7}" fill="#9a9a9a" opacity="${.45 - i * .1}"/>`).join('')).join('');
  // mud
  g += `<rect y="700" width="960" height="380" fill="#5a4a36"/>` + [...Array(14)].map((_, i) => `<ellipse cx="${hash(i) * 960}" cy="${740 + hash(i * 3) * 320}" rx="${40 + hash(i * 7) * 60}" ry="12" fill="#3e3226"/>`).join('');
  // pig + a farmer fighting a rock
  g += `<g transform="translate(${720 + Math.sin(t) * 10},930)" stroke="${INK}" stroke-width="4"><ellipse rx="70" ry="44" fill="#e8a8a0"/><circle cx="64" cy="-10" r="30" fill="#e8a8a0"/><ellipse cx="88" cy="-6" rx="10" ry="8" fill="#d08880"/>${[-40, -10, 20, 46].map(x => `<rect x="${x}" y="30" width="12" height="30" fill="#e8a8a0"/>`).join('')}</g>`;
  g += Q('ohF20', 340, 1010, 1.0, { blink: t, expr: 'tired', pose: 'carry' }) + `<ellipse cx="420" cy="990" rx="80" ry="50" fill="#8a8478" stroke="${INK}" stroke-width="5"/>`;
  return g; }
function split20(t, lt, o) { o = o || {}; const k = E(prog(lt, 0, .5));
  let g = `<g transform="translate(${-960 * (1 - k)},0)"><clipPath id="clL20"><rect width="958" height="1080"/></clipPath><g clip-path="url(#clL20)">${mxCity20(t, o)}</g></g>`;
  g += `<g transform="translate(${960 + 960 * (1 - k)},0)"><clipPath id="clR20"><rect width="960" height="1080"/></clipPath><g clip-path="url(#clR20)">${boston20(t, o)}</g></g>`;
  g += `<rect x="952" width="16" height="1080" fill="${INK}"/>`;
  const a = prog(lt, .4, .8);
  g += `<g opacity="${a}" font-family="Arial Black,Arial" text-anchor="middle"><rect x="230" y="230" width="500" height="80" fill="#000" opacity=".75"/><text x="480" y="290" font-size="48" fill="#fff">MEXICO CITY</text><rect x="1190" y="230" width="500" height="80" fill="#000" opacity=".75"/><text x="1440" y="290" font-size="48" fill="#fff">BOSTON</text></g>`;
  if (o.year !== false) g += `<g opacity="${a}"><rect x="830" y="80" width="260" height="96" fill="${INK}" stroke="${GOLD20}" stroke-width="5"/><text x="960" y="150" text-anchor="middle" font-family="Georgia,serif" font-weight="700" font-size="70" fill="#ffd27a">1700</text></g>`;
  if (o.eq) g += `<g opacity="${prog(lt, o.eq, o.eq + .3)}"><circle cx="960" cy="560" r="80" fill="${INK}" stroke="${GOLD20}" stroke-width="6"/><text x="960" y="592" text-anchor="middle" font-family="Arial Black,Arial" font-size="${o.gt ? 84 : 90}" fill="#ffd27a">${o.gt ? '&gt;' : '='}</text></g>`;
  return g; }
// silver coins (pieces of eight) pile
function silver20(t, lt) { let g = `<rect width="1920" height="1080" fill="#16141a"/><circle cx="960" cy="620" r="700" fill="#d8e0ff" opacity=".08"/>`; const r = rnd2(20);
  for (let i = 0; i < 70; i++) { const x = 960 + (r() - .5) * 1300 * (1 - i / 120), y = 1000 - i * 6 - r() * 40; const s = .8 + r() * .5;
    g += `<g transform="translate(${x},${y}) rotate(${(r() - .5) * 30}) scale(${s})" stroke="${INK}" stroke-width="4"><ellipse rx="70" ry="26" fill="#c8ccd4"/><ellipse rx="54" ry="18" fill="none" stroke="#9aa0ac" stroke-width="3"/><path d="M-20 -6 L20 -6 M0 -14 L0 2" stroke="#8a90a0" stroke-width="3"/></g>`; }
  g += [...Array(10)].map((_, i) => { const s = .5 + .5 * Math.sin(t * 6 + i * 1.3); return `<g transform="translate(${500 + hash(i) * 920},${640 + hash(i * 3) * 300}) scale(${s})"><path d="M0 -28 L5 -5 L28 0 L5 5 L0 28 L-5 5 L-28 0 L-5 -5Z" fill="#fff"/></g>`; }).join('');
  return g; }
// ---------- GDP bars 2024
function bars20(t, lt, o) { o = o || {}; let g = `<rect width="1920" height="1080" fill="#101418"/>` + [...Array(8)].map((_, i) => `<path d="M260 ${900 - i * 100} L1660 ${900 - i * 100}" stroke="#2a3038" stroke-width="2"/>`).join('');
  g += `<text x="960" y="130" text-anchor="middle" font-family="Arial Black,Arial" font-size="56" fill="#fff">AVERAGE INCOME PER PERSON · TODAY</text>`;
  const B = o.bars || [['USA', 85800, GOLD20, 'us'], ['MEXICO', 14200, RED20, 'mx']]; const max = 85800, H = 640, n = B.length, gap = 1100 / n;
  B.forEach((b, i) => { const k = E(prog(lt, .2 + i * .35, 1.4 + i * .35)); const h = H * b[1] / max * k, x = 960 - (n - 1) * gap / 2 + i * gap;
    g += `<rect x="${x - 150}" y="${900 - h}" width="300" height="${h}" fill="${b[2]}" stroke="${INK}" stroke-width="6"/><text x="${x}" y="${880 - h}" text-anchor="middle" font-family="Arial Black,Arial" font-size="72" fill="#fff" opacity="${k > .05 ? 1 : 0}">$${Math.round(b[1] * k / 100) * 100 >= 1000 ? (Math.round(b[1] * k / 100) / 10).toFixed(1) + 'K' : 0}</text><text x="${x}" y="990" text-anchor="middle" font-family="Arial Black,Arial" font-size="60" fill="#fff">${b[0]}</text>`; });
  if (o.x6) g += `<g opacity="${prog(lt, o.x6, o.x6 + .3)}" transform="translate(1330,430) rotate(-8) scale(${lerp(1.5, 1, E(prog(lt, o.x6, o.x6 + .3)))})"><rect x="-150" y="-80" width="300" height="140" fill="${RED20}" stroke="${INK}" stroke-width="6"/><text y="40" text-anchor="middle" font-family="Arial Black,Arial" font-size="110" fill="#fff">×6</text></g>`;
  return g; }
// ---------- NOT GOLD / NOT LUCK
function notCards20(t, lt) { let g = `<rect width="1920" height="1080" fill="#14110e"/>`;
  [[560, 'NOT GOLD', .1], [1360, 'NOT LUCK', .9]].forEach(([x, txt, at]) => { const a = prog(lt, at, at + .25), s = prog(lt, at + .3, at + .45);
    g += `<g opacity="${a}" transform="translate(${x},460)">${txt === 'NOT GOLD' ? `<path d="M-130 30 Q-120 -70 -20 -80 Q90 -110 130 -10 Q110 80 0 70 Q-100 100 -130 30Z" fill="${GOLD20}" stroke="${INK}" stroke-width="8"/><path d="M-60 -30 Q0 -60 60 -40" stroke="#fff6b0" stroke-width="12" fill="none"/>` : `<g stroke="${INK}" stroke-width="8"><rect x="-150" y="-110" width="170" height="170" rx="24" fill="#f2f2f2" transform="rotate(-12)"/><rect x="0" y="-70" width="170" height="170" rx="24" fill="#f2f2f2" transform="rotate(10)"/></g>${[[-90, -40], [-40, -10], [-60, -70]].map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="14" fill="${INK}"/>`).join('')}${[[60, 0], [120, 40], [80, 70], [110, -10]].map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="14" fill="${INK}"/>`).join('')}`}
      <g opacity="${s}" transform="scale(${lerp(1.4, 1, s)})"><path d="M-200 -200 L200 200 M200 -200 L-200 200" stroke="${RED20}" stroke-width="40" stroke-linecap="round"/></g>
      <text y="330" text-anchor="middle" font-family="Arial Black,Arial" font-size="90" fill="#fff">${txt}</text></g>`; });
  return g; }
// ---------- the piece of paper (title hidden)
function paper20(t, lt, o) { o = o || {}; const fl = .9 + .1 * Math.sin(t * 7); let g = `<rect width="1920" height="1080" fill="#120c08"/><circle cx="960" cy="520" r="${620}" fill="#ffcf7a" opacity="${.14 * fl}"/>`;
  g += `<rect y="760" width="1920" height="320" fill="#2a1a10"/>` + lamp19(1500, 120, t, 1.1);
  const k = E(prog(lt, 0, 1));
  g += `<g transform="translate(960,${600 - 30 * k}) rotate(${-6 + 4 * k}) scale(${.85 + .15 * k})" stroke="${INK}" stroke-width="6"><rect x="-420" y="-300" width="840" height="600" fill="#efe2c0"/><rect x="-390" y="-270" width="780" height="540" fill="none" stroke="#a8946a" stroke-width="4"/>` +
    `<text x="0" y="-180" text-anchor="middle" font-family="Georgia,serif" font-weight="700" font-size="38" fill="#3a2a1e" stroke="none" filter="url(#b3)">THE UNITED STATES OF AMERICA</text>` +
    [...Array(5)].map((_, i) => `<rect x="-330" y="${-110 + i * 50}" width="${660 - (i % 2) * 120}" height="12" fill="#b8a684" stroke="none"/>`).join('') +
    `<rect x="-200" y="160" width="400" height="60" fill="#d8c8a0" stroke="#8a7a5a" stroke-width="3"/>` + (o.q ? `<text x="0" y="214" text-anchor="middle" font-family="Arial Black,Arial" font-size="70" fill="${RED20}" stroke="none" opacity="${prog(lt, o.q, o.q + .3)}">?</text>` : '') + `<circle cx="300" cy="200" r="54" fill="#9a1e1a"/></g>`;
  g += `<circle cx="960" cy="560" r="${480}" fill="#fff6d8" opacity="${.05 + .03 * Math.sin(t * 2)}" filter="url(#b10)"/>`;
  return g; }
// ---------- two farms
function farmOH20(t, lt, o) { o = o || {}; let g = sky20('#4a8ad8', '#cfe8f8') + cloudsB(t, 140, '#fff', .8) + birds13(t, 5, 150, 11);
  g += `<path d="M0 560 Q500 480 1000 540 Q1500 490 1920 540 L1920 700 L0 700Z" fill="#6aa04a"/>` + [...Array(8)].map((_, i) => `<path d="M${i * 260 - 100} 700 L${i * 260 + 100} 560" stroke="#88b85a" stroke-width="14" opacity=".6"/>`).join('');
  // farmhouse + red barn
  g += `<g stroke="${INK}" stroke-width="5"><rect x="1180" y="400" width="360" height="230" fill="#f2ead8"/><path d="M1160 400 L1360 290 L1560 400Z" fill="#5a4a5a"/>${[1220, 1320, 1440].map(x => `<rect x="${x}" y="450" width="60" height="80" fill="#5a7aa8"/>`).join('')}<rect x="1340" y="540" width="60" height="90" fill="#6a4a2e"/><rect x="1500" y="270" width="30" height="80" fill="#8a4a3a"/></g>`;
  g += `<g stroke="${INK}" stroke-width="5"><rect x="1600" y="440" width="300" height="200" fill="#a8302a"/><path d="M1580 440 L1750 350 L1920 440Z" fill="#7a2420"/><path d="M1700 640 L1700 530 L1800 530 L1800 640" fill="#7a2420"/><path d="M1700 530 L1800 640 M1800 530 L1700 640" stroke="#f2ead8" stroke-width="6"/></g>`;
  g += [...Array(4)].map((_, i) => `<circle cx="${1560 + Math.sin(t + i) * 10 + i * 6}" cy="${250 - i * 40 - (t * 18) % 40}" r="${12 + i * 6}" fill="#e8e8e8" opacity="${.5 - i * .1}"/>`).join('');
  g += tree13(1060, 640, 1.4, '#3a7a3a') + tree13(120, 660, 1.6, '#3a7a3a');
  // wheat field in front + fence
  g += `<rect y="700" width="1920" height="380" fill="#d8b04a"/>` + [...Array(80)].map((_, i) => { const x = hash(i) * 1960 - 20, y = 720 + hash(i * 3) * 340, sw = Math.sin(t * 1.6 + x * .01) * 8; return `<path d="M${x} ${y + 40} Q${x + sw} ${y + 10} ${x + sw * 1.5} ${y - 20}" stroke="#a88028" stroke-width="5" fill="none"/><ellipse cx="${x + sw * 1.5}" cy="${y - 26}" rx="6" ry="14" fill="#e8c860" stroke="#a88028" stroke-width="2"/>`; }).join('');
  g += `<g stroke="${INK}" stroke-width="5">${[...Array(10)].map((_, i) => `<rect x="${i * 200}" y="660" width="16" height="70" fill="#8a6a46"/>`).join('')}<path d="M0 680 L1920 680 M0 705 L1920 705" stroke="#8a6a46" stroke-width="10"/></g>`;
  g += Q('ohW20', 560, 1000, 1.15, { blink: t + 1, expr: 'smile' }) + Q('ohF20', 780, 1010, 1.3, { blink: t, expr: o.expr || 'happy', item: 'scroll' });
  return g; }
function farmMX20(t, lt, o) { o = o || {}; let g = sky20('#e0a050', '#f8e0a0') + `<circle cx="300" cy="200" r="90" fill="#fff4c8"/>` + birds13(t, 3, 170, 4);
  g += `<path d="M0 560 Q300 400 700 500 Q1100 380 1500 480 Q1750 420 1920 500 L1920 700 L0 700Z" fill="#a8885a"/>`;
  // the hacienda far back: long white wall + bell tower + gate
  g += `<g stroke="${INK}" stroke-width="5"><rect x="900" y="470" width="900" height="170" fill="#f2ead8"/><rect x="900" y="456" width="900" height="20" fill="#c8b890"/><rect x="1420" y="330" width="110" height="310" fill="#f2ead8"/><path d="M1410 330 Q1475 260 1540 330Z" fill="#c86a3a"/><rect x="1460" y="360" width="30" height="50" rx="15" fill="#3a2a1e"/><path d="M1180 640 L1180 540 Q1240 490 1300 540 L1300 640Z" fill="#6a4a2e"/>${[960, 1060, 1600, 1700].map(x => `<rect x="${x}" y="520" width="40" height="50" fill="#3a2a1e"/>`).join('')}</g>`;
  // owner on horseback by the gate
  g += `<g transform="translate(1100,640) scale(.55)">${Q('hacO20', 0, 0, 1.0, { blink: t, flip: 1 })}</g>`;
  // dry maize + agave
  g += `<rect y="700" width="1920" height="380" fill="#b89868"/>` + [...Array(40)].map((_, i) => { const x = hash(i + 3) * 1960 - 20, y = 720 + hash(i * 7) * 320, sw = Math.sin(t * 1.2 + x * .01) * 5; return `<path d="M${x} ${y + 60} L${x + sw} ${y - 80}" stroke="#8a7a3a" stroke-width="6"/><path d="M${x + sw / 2} ${y - 10} Q${x + 40} ${y - 40} ${x + 60} ${y - 20}" stroke="#9a8a4a" stroke-width="5" fill="none"/><path d="M${x + sw / 2} ${y - 30} Q${x - 40} ${y - 60} ${x - 60} ${y - 40}" stroke="#9a8a4a" stroke-width="5" fill="none"/>`; }).join('');
  g += [[200, 900], [1700, 960]].map(([x, y]) => `<g transform="translate(${x},${y})" stroke="${INK}" stroke-width="4">${[-60, -30, 0, 30, 60].map(a => `<path d="M0 0 Q${a * 1.2} -80 ${a * 2.4} -160 Q${a * .6} -60 10 0Z" fill="#6a8a6a" />`).join('')}</g>`).join('');
  g += Q('campe', 760, 1010, 1.3, { blink: t, expr: o.expr || 'sad', pose: o.pose || 'shrug' }) + Q('campW', 560, 1000, 1.15, { blink: t + 2, expr: 'worried' });
  return g; }
// ---------- montage tiles: silver mountain | banana plantation
function potosi20(t) { let g = sky20('#3a6ab8', '#c8dcf0') + cloudsB(t, 140, '#fff', .6);
  g += `<path d="M-100 820 L560 240 Q640 200 720 250 L1300 820Z" fill="#a8483a" stroke="${INK}" stroke-width="6"/><path d="M520 280 L600 200 L700 260 L640 300Z" fill="#7a2a22"/>` + [...Array(12)].map((_, i) => `<rect x="${380 + hash(i) * 520}" y="${380 + hash(i * 3) * 360}" width="36" height="28" rx="14" fill="#1a1010" stroke="${INK}" stroke-width="3"/>`).join('');
  g += `<rect y="800" width="1920" height="280" fill="#8a7a5a"/>` + [...Array(8)].map((_, i) => { const s = .5 + .5 * Math.sin(t * 5 + i * 1.9); return `<g transform="translate(${420 + hash(i) * 440},${420 + hash(i * 5) * 320}) scale(${s})"><path d="M0 -22 L4 -4 L22 0 L4 4 L0 22 L-4 4 L-22 0 L-4 -4Z" fill="#fff"/></g>`; }).join('');
  g += Q('miner', 900, 1040, .5, { blink: t, pose: 'carry' }) + Q('miner', 1080, 1050, .5, { blink: t + 1, flip: 1, pose: 'carry' });
  return g; }
function banana20(t) { let g = sky20('#2a8ad0', '#bfe8f8') + cloudsB(t, 160, '#fff', .7);
  g += `<rect y="560" width="1920" height="200" fill="#3a90c0"/>` + [...Array(12)].map((_, i) => `<path d="M${(i * 180 + t * 40) % 2000 - 80} ${600 + (i % 4) * 40} q40 -8 80 0" stroke="#d8f0ff" stroke-width="4" fill="none" opacity=".6"/>`).join('');
  g += `<g transform="translate(${1300 + Math.sin(t * .3) * 20},600)" stroke="${INK}" stroke-width="5"><path d="M-300 0 L300 0 L250 70 L-260 70Z" fill="#f2f2f2"/><rect x="-160" y="-90" width="240" height="90" fill="#f2f2f2"/><rect x="-40" y="-190" width="50" height="100" fill="#c8302a"/>${[...Array(5)].map((_, i) => `<circle cx="${-130 + i * 50}" cy="-46" r="12" fill="#3a5a8a"/>`).join('')}</g>`;
  g += `<rect y="740" width="1920" height="340" fill="#4a7a2a"/>` + [...Array(9)].map((_, i) => { const x = i * 230 - 40, b = 1080, sw = Math.sin(t * 1.4 + i) * 10; return `<g stroke="${INK}" stroke-width="4"><path d="M${x} ${b} L${x + 10} ${b - 300}" stroke="#6a5a2a" stroke-width="22"/>${[-1, 1].map(s => [0, 1, 2].map(j => `<path d="M${x + 10} ${b - 300 + j * 30} Q${x + 10 + s * (120 + sw)} ${b - 380 + j * 40} ${x + 10 + s * (220 + sw)} ${b - 290 + j * 50} Q${x + 10 + s * 120} ${b - 320 + j * 40} ${x + 10} ${b - 290 + j * 30}Z" fill="${j % 2 ? '#4a9a3a' : '#5ab048'}"/>`).join('')).join('')}${[0, 1, 2].map(j => `<path d="M${x - 10 + j * 14} ${b - 250} q6 40 0 60" stroke="#e8d040" stroke-width="16" stroke-linecap="round"/>`).join('')}</g>`; }).join('');
  return g; }
function montage20(t, lt) { const a = (x, f, at) => { const k = E(prog(lt, at, at + .35)); return `<g transform="translate(${x + (1 - k) * (x ? 400 : -400)},0)" opacity="${k}"><clipPath id="mt20${x}"><rect width="954" height="1080"/></clipPath><g clip-path="url(#mt20${x})"><g transform="translate(-480,0)">${f(t)}</g></g></g>`; };
  let g = `<rect width="1920" height="1080" fill="#000"/>` + a(0, potosi20, 0) + a(966, banana20, 1.0);
  g += `<g font-family="Arial Black,Arial" text-anchor="middle"><rect x="180" y="140" width="600" height="84" fill="#000" opacity="${.75 * prog(lt, .2, .5)}"/><text x="480" y="200" font-size="50" fill="#fff" opacity="${prog(lt, .2, .5)}">SILVER MOUNTAINS</text><rect x="1146" y="140" width="600" height="84" fill="#000" opacity="${.75 * prog(lt, 1.2, 1.5)}"/><text x="1446" y="200" font-size="50" fill="#fff" opacity="${prog(lt, 1.2, 1.5)}">BANANA WARS</text></g>`;
  return g; }
