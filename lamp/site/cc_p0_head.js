// cc_p0.js - hand-drawn cartoon visuals for part p0 (own look, Crayon-style pacing: new picture every ~2-3 s).
// Shots start on the spoken word (whisper WORDS, cursor so repeated words resolve in order).
const norm = s => s.toLowerCase().replace(/[^a-z0-9]/g, '');
let CUR = 0;
function w(phrase, d = -0.12) {
  const ps = phrase.split(' ').map(norm);
  for (let i = CUR; i < WORDS.length; i++) if (ps.every((p, j) => WORDS[i + j] && norm(WORDS[i + j][2]) === p)) { CUR = i + 1; return Math.max(0, WORDS[i][0] + d); }
  console.warn('word not found: ' + phrase); return WORDS[CUR] ? WORDS[CUR][0] : 0;
}
const at = (k) => { const s = CUR; const t = w(k, 0); CUR = s; return t; };   // peek a word time without moving the cursor
const SH = []; const shot = (t0, name, fn, o = {}) => SH.push(Object.assign({ t0, name, fn }, o));

/* ---------- props ---------- */
function chip(cx, cy, sz, t = 0, label = 'AI') {
  const g = .5 + .5 * Math.sin(t * 3); let s = `<rect x="${f(cx - sz * .85)}" y="${f(cy - sz * .85)}" width="${f(sz * 1.7)}" height="${f(sz * 1.7)}" rx="${f(sz * .3)}" fill="#76b900" opacity="${f(.25 + .15 * g)}" filter="url(#glow)"/>`;
  for (let k = 0; k < 8; k++) { const o = -sz / 2 + sz * (k + .5) / 8, pw = sz * .05, pl = sz * .1;
    s += `<rect x="${f(cx + o - pw / 2)}" y="${f(cy - sz / 2 - pl)}" width="${f(pw)}" height="${f(pl)}" fill="#e0b84a" stroke="${OL}" stroke-width="2"/><rect x="${f(cx + o - pw / 2)}" y="${f(cy + sz / 2)}" width="${f(pw)}" height="${f(pl)}" fill="#e0b84a" stroke="${OL}" stroke-width="2"/>`;
    s += `<rect y="${f(cy + o - pw / 2)}" x="${f(cx - sz / 2 - pl)}" height="${f(pw)}" width="${f(pl)}" fill="#e0b84a" stroke="${OL}" stroke-width="2"/><rect y="${f(cy + o - pw / 2)}" x="${f(cx + sz / 2)}" height="${f(pw)}" width="${f(pl)}" fill="#e0b84a" stroke="${OL}" stroke-width="2"/>`; }
  s += `<rect x="${f(cx - sz / 2)}" y="${f(cy - sz / 2)}" width="${f(sz)}" height="${f(sz)}" rx="${f(sz * .07)}" fill="#1f2a24" stroke="${OL}" stroke-width="${f(Math.max(4, sz * .03))}"/><rect x="${f(cx - sz * .3)}" y="${f(cy - sz * .3)}" width="${f(sz * .6)}" height="${f(sz * .6)}" rx="${f(sz * .04)}" fill="#2f3d35" stroke="#76b900" stroke-width="${f(sz * .02)}"/>`;
  s += `<path d="M${f(cx - sz * .42)} ${f(cy - sz * .42)} l${f(sz * .25)} 0" stroke="#fff" stroke-opacity=".35" stroke-width="${f(sz * .03)}" stroke-linecap="round"/>`;
  return s + `<text x="${cx}" y="${f(cy + sz * .1)}" text-anchor="middle" font-family="Arial Black" font-size="${f(sz * .26)}" fill="#a6e35a">${label}</text>`;
}
function rays(cx, cy, R, t, col = '#ffe066', op = .35) { let s = ''; for (let k = 0; k < 12; k++) { const a = t * .4 + k * Math.PI / 6; s += `<path d="M${cx} ${cy} L${f(cx + R * Math.cos(a - .1))} ${f(cy + R * Math.sin(a - .1))} L${f(cx + R * Math.cos(a + .1))} ${f(cy + R * Math.sin(a + .1))} Z" fill="${col}" opacity="${op}"/>`; } return s; }
function sparkle(x, y, r, t, ph = 0) { const k = .6 + .4 * Math.sin(t * 6 + ph); r *= k; return `<path d="M${x} ${f(y - r)} Q${x} ${y} ${f(x + r)} ${y} Q${x} ${y} ${x} ${f(y + r)} Q${x} ${y} ${f(x - r)} ${y} Q${x} ${y} ${x} ${f(y - r)} Z" fill="#fff8c8" stroke="${OL}" stroke-width="3"/>`; }
function giftBox(cx, cy, sz) { return `<rect x="${f(cx - sz / 2)}" y="${f(cy - sz * .7)}" width="${sz}" height="${f(sz * .7)}" rx="8" fill="#f2c230" stroke="${OL}" stroke-width="7"/><rect x="${f(cx - sz * .56)}" y="${f(cy - sz * .86)}" width="${f(sz * 1.12)}" height="${f(sz * .2)}" rx="8" fill="#ffd84d" stroke="${OL}" stroke-width="7"/><rect x="${f(cx - sz * .07)}" y="${f(cy - sz * .86)}" width="${f(sz * .14)}" height="${f(sz * .86)}" fill="#e2574c" stroke="${OL}" stroke-width="5"/><path d="M${cx} ${f(cy - sz * .86)} q${f(-sz * .3)} ${f(-sz * .3)} ${f(-sz * .3)} ${f(-sz * .05)} q0 ${f(sz * .1)} ${f(sz * .3)} ${f(sz * .05)} M${cx} ${f(cy - sz * .86)} q${f(sz * .3)} ${f(-sz * .3)} ${f(sz * .3)} ${f(-sz * .05)} q0 ${f(sz * .1)} ${f(-sz * .3)} ${f(sz * .05)}" fill="#e2574c" stroke="${OL}" stroke-width="5"/>`; }
function crate(x, y, w = 120, h = 90, lbl = '') { const s = S(y); return box(x, y, w, h, '#c8975a', true, 90) + `<path d="M${f(x - w * s / 2)} ${f(y - h * s)} L${f(x + w * s / 2)} ${y} M${f(x + w * s / 2)} ${f(y - h * s)} L${f(x - w * s / 2)} ${y}" stroke="${OL}" stroke-opacity=".25" stroke-width="${f(2 * s)}"/>` + (lbl ? `<rect x="${f(x - 34 * s)}" y="${f(y - h * s * .66)}" width="${f(68 * s)}" height="${f(26 * s)}" fill="#f6ecd8" stroke="${OL}" stroke-width="${f(1.6 * s)}"/><text x="${x}" y="${f(y - h * s * .66 + 19 * s)}" text-anchor="middle" font-family="Arial Black" font-size="${f(13 * s)}" fill="#222">${lbl}</text>` : ''); }
function shovel(x, y, L, rot = 0, col = '#9aa6b2') { return `<g transform="rotate(${rot} ${x} ${y})"><line x1="${x}" y1="${y}" x2="${x}" y2="${f(y - L)}" stroke="${OL}" stroke-width="${f(L * .07)}" stroke-linecap="round"/><line x1="${x}" y1="${y}" x2="${x}" y2="${f(y - L)}" stroke="#a0703f" stroke-width="${f(L * .045)}" stroke-linecap="round"/><path d="M${f(x - L * .1)} ${f(y - L)} l${f(L * .2)} 0" stroke="${OL}" stroke-width="${f(L * .05)}" stroke-linecap="round"/><path d="M${f(x - L * .13)} ${y} L${f(x + L * .13)} ${y} L${f(x + L * .1)} ${f(y + L * .26)} Q${x} ${f(y + L * .36)} ${f(x - L * .1)} ${f(y + L * .26)} Z" fill="${col}" stroke="${OL}" stroke-width="${f(Math.max(3, L * .025))}"/></g>`; }
function coin(x, y, r) { return `<circle cx="${f(x)}" cy="${f(y)}" r="${r}" fill="#f2c94c" stroke="${OL}" stroke-width="${f(r * .18)}"/><text x="${f(x)}" y="${f(y + r * .35)}" text-anchor="middle" font-family="Arial Black" font-size="${f(r)}" fill="#b8862a">$</text>`; }
function nugget(x, y, r, t) { return `<path d="M${f(x - r)} ${y} Q${f(x - r)} ${f(y - r * .9)} ${f(x - r * .1)} ${f(y - r * .8)} Q${f(x + r)} ${f(y - r)} ${f(x + r)} ${f(y - r * .1)} Q${f(x + r * .8)} ${f(y + r * .6)} ${x} ${f(y + r * .5)} Q${f(x - r * .9)} ${f(y + r * .6)} ${f(x - r)} ${y} Z" fill="#f5c542" stroke="${OL}" stroke-width="5"/><path d="M${f(x - r * .5)} ${f(y - r * .4)} q${f(r * .3)} ${f(-r * .2)} ${f(r * .6)} 0" stroke="#fff6c0" stroke-width="5" fill="none" stroke-linecap="round"/>` + sparkle(x + r * 1.1, y - r * 1.1, r * .5, t); }
function bubble(x, y, w, h, txt, p, size = 58, tail = 'left') {
  if (p <= 0) return ''; const tx = tail === 'left' ? -w * .3 : w * .3;
  return `<g transform="translate(${x} ${y}) scale(${f(p)})" filter="url(#drop)"><path d="M${f(tx - 30)} ${f(h / 2 - 4)} L${f(tx * 1.5)} ${f(h / 2 + 70)} L${f(tx + 30)} ${f(h / 2 - 4)} Z" fill="#fff" stroke="${OL}" stroke-width="8"/><rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="${h / 2.4}" fill="#fff" stroke="${OL}" stroke-width="8"/><rect x="${f(tx - 26)}" y="${f(h / 2 - 14)}" width="52" height="14" fill="#fff"/><text x="0" y="${f(size * .34)}" text-anchor="middle" class="hw" font-size="${size}" fill="#1a1a1a">${txt}</text></g>`;
}
const HWT = (x, y, sz, txt, col = '#1a1a1a', rot = 0) => `<text x="${x}" y="${y}" text-anchor="middle" class="hw" font-size="${sz}" fill="${col}" transform="rotate(${rot} ${x} ${y})">${txt}</text>`;

/* ---------- sets ---------- */
function shopIn() {
  let g = room(610, '#f4e3c8', '#d9c29e', '#b98b5e', '#7a5636');
  g += `<rect x="700" y="70" width="520" height="110" rx="14" fill="#3e8a5c" stroke="${OL}" stroke-width="7"/><text x="960" y="146" text-anchor="middle" font-family="Arial Black" font-size="58" fill="#fff6d0">YOUR SHOP</text>`;
  for (const sx of [80, 1380]) for (let r = 0; r < 3; r++) { const y = 260 + r * 110; g += `<rect x="${sx}" y="${y}" width="460" height="16" fill="#8a6440" stroke="${OL}" stroke-width="5"/>`; for (let k = 0; k < 5; k++) g += `<rect x="${sx + 24 + k * 88}" y="${y - 56}" width="58" height="56" rx="6" fill="#f2c230" stroke="${OL}" stroke-width="5"/><rect x="${sx + 48 + k * 88}" y="${y - 56}" width="10" height="56" fill="#e2574c"/>`; }
  return g;
}
const counterF = (x = 960, y = 1040, w = 520) => box(x, y, w, 100, 'url(#wood)', true, 70);
function queueStreet(t) {
  let g = street();
  g += `<rect x="1500" y="250" width="380" height="350" fill="#3e8a5c" stroke="${OL}" stroke-width="7"/><rect x="1540" y="300" width="300" height="80" fill="#fff6d0" stroke="${OL}" stroke-width="5"/><text x="1690" y="356" text-anchor="middle" font-family="Arial Black" font-size="40" fill="#3e8a5c">YOUR SHOP</text><rect x="1620" y="420" width="140" height="180" fill="#6b4a32" stroke="${OL}" stroke-width="6"/>`;
  const C = ['#e2574c', '#2d5aa0', '#f2c230', '#9b59b6', '#4caf7a', '#ff9a52', '#5a6b8c', '#c0392b', '#16a085'];
  for (let i = 8; i >= 0; i--) { const x = 1480 - i * 165, y = 700 + i * 22, b = Math.abs(Math.sin(t * 3 + i)) * 6; g += `<g transform="translate(0 ${f(-b)})">${P(x, y, { top: C[i], hair: i % 3 ? '#3b2a1a' : '#c9a050', hairStyle: i % 2 ? 'long' : 'short', look: 1, face: i % 4 ? 'happy' : 'neutral', shirt: false })}</g>`; }
  return g;
}
function warehouse() { let g = room(560, '#6d7a86', '#47525c', '#8a8f96', '#5b6068'); for (let k = 0; k < 9; k++) g += `<rect x="${k * 220 + 30}" y="60" width="150" height="40" fill="#fff8d0" opacity=".8"/>`; return g; }
function westBG(t) {
  return `<linearGradient id="wsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f6dca8"/><stop offset="1" stop-color="#efc184"/></linearGradient><rect width="1920" height="1080" fill="url(#wsky)"/><circle cx="1600" cy="170" r="80" fill="#fff1c4"/><circle cx="1600" cy="170" r="140" fill="#fff1c4" opacity=".3"/>
  <path d="M0 520 Q300 330 620 470 Q900 300 1250 460 Q1550 340 1920 480 L1920 1080 L0 1080 Z" fill="#c48a52" stroke="${OL}" stroke-width="6"/><path d="M0 620 Q400 520 800 600 Q1300 500 1920 610 L1920 1080 L0 1080 Z" fill="#d9ae74" stroke="${OL}" stroke-width="6"/>
  ${[[180, 600], [420, 640], [1500, 620], [1760, 650]].map(([x, y]) => `<path d="M${x} ${y} l-30 0 l30 -110 l30 110 Z" fill="#5e7a3a" stroke="${OL}" stroke-width="5"/><rect x="${x - 6}" y="${y}" width="12" height="22" fill="#6b4a32" stroke="${OL}" stroke-width="4"/>`).join('')}`;
}
function river(t) { const o = (t * 40) % 120; let g = `<path d="M0 780 Q480 720 960 790 Q1440 860 1920 780 L1920 960 Q1440 1030 960 960 Q480 890 0 950 Z" fill="#6fa8c9" stroke="${OL}" stroke-width="6"/>`; for (let k = -1; k < 17; k++) g += `<path d="M${f(k * 120 + o)} ${860 + (k % 2) * 30} q30 -12 60 0" stroke="#e6f6ff" stroke-width="6" fill="none" stroke-linecap="round" opacity=".8"/>`; return g; }
function westShop(t) {
  let g = westBG(t) + `<rect x="560" y="250" width="800" height="560" fill="#8a5a36" stroke="${OL}" stroke-width="8"/>`;
  for (let k = 1; k < 10; k++) g += `<line x1="560" y1="${250 + k * 56}" x2="1360" y2="${250 + k * 56}" stroke="${OL}" stroke-opacity=".3" stroke-width="4"/>`;
  g += `<rect x="600" y="170" width="720" height="130" fill="#e8d2a0" stroke="${OL}" stroke-width="8"/><text x="960" y="262" text-anchor="middle" font-family="Georgia,serif" font-weight="bold" font-size="76" fill="#5a2e14">SHOVELS &amp; PICKS</text>`;
  g += `<rect x="860" y="560" width="200" height="250" fill="#4a2e1a" stroke="${OL}" stroke-width="7"/><rect x="620" y="420" width="190" height="150" fill="#9fc3d6" stroke="${OL}" stroke-width="7"/><rect x="1110" y="420" width="190" height="150" fill="#9fc3d6" stroke="${OL}" stroke-width="7"/>`;
  for (let k = 0; k < 5; k++) g += shovel(600 + k * 34, 900, 300, -8 + k * 3);
  return g;
}
function track(t) {
  let g = `<rect width="1920" height="420" fill="#9fd6ff"/><rect y="170" width="1920" height="260" fill="#5a6b8c" stroke="${OL}" stroke-width="6"/>`;
  for (let r = 0; r < 5; r++) for (let k = 0; k < 40; k++) g += `<circle cx="${k * 50 + 20 + (r % 2) * 25}" cy="${200 + r * 46}" r="14" fill="${['#e2574c', '#f2c230', '#fff', '#4caf7a', '#2d5aa0'][(k + r) % 5]}" opacity=".85"/>`;
  g += `<rect y="420" width="1920" height="660" fill="#c8553d"/>`;
  for (let k = 0; k < 6; k++) { const y = 470 + k * 110; g += `<line x1="0" y1="${y}" x2="1920" y2="${y}" stroke="#fff" stroke-width="${6 + k * 2}" opacity=".9"/>`; }
  return g + `<rect y="420" width="1920" height="12" fill="#000" opacity=".25"/>`;
}
const runner = (x, y, lbl, top, t, i) => { const b = Math.abs(Math.sin(t * 9 + i)) * 26; return `<g transform="translate(0 ${f(-b)}) rotate(8 ${x} ${y})">${P(x, y, { top, shirt: false, arm: 'shock', face: 'worried', look: 1, hair: ['#3b2a1a', '#c9a050', '#1a1a1a', '#7a4a2a', '#5a3b22'][i % 5] })}</g>` + (lbl ? `<g transform="translate(${x} ${f(y - S(y) * 215 - b)})"><rect x="-130" y="-44" width="260" height="70" rx="14" fill="#fff" stroke="${OL}" stroke-width="6"/><text y="10" text-anchor="middle" font-family="Arial Black" font-size="38" fill="#222">${lbl}</text></g>` : ''); };
function phone(cx, cy, h, p, t) {
  if (p <= 0) return ''; const W = h * .5; const ic = [['#10a37f', 'chat'], ['#e2574c', 'video'], ['#f2c230', 'maps'], ['#2d5aa0', 'mail'], ['#9b59b6', 'AI art'], ['#ff9a52', 'music']];
  let g = `<g transform="translate(${cx} ${cy}) scale(${f(p)})" filter="url(#drop)"><rect x="${-W / 2}" y="${-h / 2}" width="${W}" height="${h}" rx="${W * .14}" fill="#1b1b1f" stroke="${OL}" stroke-width="8"/><rect x="${-W / 2 + 18}" y="${-h / 2 + 40}" width="${W - 36}" height="${h - 80}" rx="20" fill="#dfe9f5"/>`;
  ic.forEach(([c, n], k) => { const x = -W / 4 + (k % 2) * W / 2, y = -h / 2 + 130 + Math.floor(k / 2) * 150, q = eBack((t - k * .12) / .35); if (q > 0) g += `<g transform="translate(${f(x)} ${y}) scale(${f(q)})"><rect x="-55" y="-55" width="110" height="110" rx="26" fill="${c}" stroke="${OL}" stroke-width="6"/><text y="92" text-anchor="middle" font-family="Arial Black" font-size="26" fill="#333">${n}</text></g>`; });
  return g + '</g>';
}
function iouNote(cx, cy, p, rot = -6) { if (p <= 0) return ''; return `<g transform="translate(${cx} ${cy}) rotate(${rot}) scale(${f(p)})" filter="url(#drop)"><rect x="-330" y="-200" width="660" height="400" rx="10" fill="#fffbe8" stroke="${OL}" stroke-width="9"/>${[...Array(6)].map((_, k) => `<line x1="-300" y1="${-120 + k * 55}" x2="300" y2="${-120 + k * 55}" stroke="#9cc3e6" stroke-width="3"/>`).join('')}<line x1="-250" y1="-200" x2="-250" y2="200" stroke="#e88" stroke-width="4"/><text y="20" text-anchor="middle" class="hw" font-size="210" fill="#1a1a1a">IOU</text><text y="140" text-anchor="middle" class="hw" font-size="64" fill="#c0392b">pay you next year!</text></g>`; }
function calendar(cx, cy, n, p, top = 'DAYS TO PAY', col = '#e2574c') { if (p <= 0) return ''; return `<g transform="translate(${cx} ${cy}) scale(${f(p)})" filter="url(#drop)"><rect x="-260" y="-250" width="520" height="500" rx="26" fill="#fff" stroke="${OL}" stroke-width="10"/><path d="M-260 -150 L-260 -224 Q-260 -250 -234 -250 L234 -250 Q260 -250 260 -224 L260 -150 Z" fill="${col}" stroke="${OL}" stroke-width="10"/><text y="-178" text-anchor="middle" font-family="Arial Black" font-size="48" fill="#fff">${top}</text>${[-150, -50, 50, 150].map(x => `<rect x="${x - 12}" y="-282" width="24" height="64" rx="12" fill="#888" stroke="${OL}" stroke-width="6"/>`).join('')}<text y="110" text-anchor="middle" font-family="Arial Black" font-size="230" fill="#222">${n}</text></g>`; }
function chartFall(t, lt) {
  let g = darkBG('#141c2e', '#1f2a44'); const pts = [[260, 760], [420, 660], [560, 600], [700, 470], [840, 400], [980, 300], [1080, 250], [1180, 300], [1300, 420], [1420, 520], [1560, 640], [1680, 700]];
  const n = 2 + lt * 7; let up = 'M' + pts[0].join(' '), dn = '';
  for (let i = 1; i < Math.min(pts.length, n); i++) { if (i <= 6) up += ' L' + pts[i].join(' '); else { if (!dn) dn = 'M' + pts[6].join(' '); dn += ' L' + pts[i].join(' '); } }
  g += `<path d="${up}" fill="none" stroke="#4caf7a" stroke-width="16" stroke-linejoin="round" stroke-linecap="round"/>` + (dn ? `<path d="${dn}" fill="none" stroke="#ff4a4a" stroke-width="16" stroke-linejoin="round" stroke-linecap="round"/>` : '');
  return g + T(300, 140, 54, 'NVIDIA STOCK', '#fff', 'start') + `<text x="1660" y="130" text-anchor="end" font-family="Arial" font-size="26" fill="#9aa6c0">illustration</text>`;
}
function checklist(t, items) {
  let g = `<g filter="url(#drop)"><rect x="390" y="150" width="1140" height="640" rx="18" fill="#fff" stroke="${OL}" stroke-width="10"/></g>` + HWT(960, 250, 78, "In this video you'll learn:", '#2d5aa0');
  items.forEach(([txt, t0], k) => { const y = 390 + k * 140, p = cl((t - t0) / .3); if (p <= 0) return; g += `<g opacity="${f(p)}">${HWT(900, y + 20, 76, (k + 1) + '. ' + txt)}</g>`; if (t > t0 + .3) g += `<path d="M1340 ${y} l30 32 l60 -70" stroke="#4caf7a" stroke-width="20" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`; });
  return g;
}
function papers(t, lt) {
  let g = `<rect width="1920" height="1080" fill="#e9dcc4"/>`; const H = [['NVIDIA LETS AMAZON PAY LATER', -9, 560, 520], ['364 DAYS?!', 6, 1360, 560], ['REPORT: SPECIAL DEAL', -3, 960, 600]];
  H.forEach(([h, rot, x, y], k) => { const p = eBack((lt - k * .25) / .35); if (p <= 0) return; g += `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${f(p)})" filter="url(#drop)"><rect x="-380" y="-260" width="760" height="520" fill="#f8f6f0" stroke="${OL}" stroke-width="8"/><text y="-185" text-anchor="middle" font-family="Georgia,serif" font-weight="bold" font-size="50" fill="#222">THE DAILY MONEY</text><line x1="-350" y1="-160" x2="350" y2="-160" stroke="#222" stroke-width="5"/><text y="-90" text-anchor="middle" font-family="Arial Black" font-size="${h.length > 18 ? 44 : 70}" fill="#111">${h}</text>${[...Array(5)].map((_, i) => `<rect x="-350" y="${-40 + i * 48}" width="${i % 2 ? 420 : 700}" height="22" fill="#c9c4b8"/>`).join('')}<rect x="100" y="0" width="250" height="200" fill="#a9b4c0" stroke="${OL}" stroke-width="5"/></g>`; });
  return g;
}

