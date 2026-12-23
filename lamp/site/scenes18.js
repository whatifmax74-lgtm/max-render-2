// EP18 Mansa Musa: Malian cast, Mamluk Cairo (skyline, Bab Zuwayla gate, market), camels with gold, gold dust,
// gold-vs-silver scale card, empty chest, loan scroll.
const SKD = { skin0: '#5a3420', skin1: '#7a4a2c', skin2: '#94603a' };   // dark brown skin (Mali)
const SKM = { skin0: '#6e4a30', skin1: '#8e623e', skin2: '#a87a4e' };
const SKC = { skin0: '#b8885e', skin1: '#d0a47c', skin2: '#e0b890' };   // Cairo
const GOLD = '#e8b830', GOLD2 = '#ffd860';
Object.assign(HATS, {
  // Mansa Musa: white wrapped cap with a gold crown on top (inspired by the Catalan Atlas crown)
  mansa18: (o) => (o.beard ? BEARD(o.beardCol || '#1a1210') : '') +
    `<path d="M-100 -30 Q-112 -120 0 -126 Q112 -120 100 -30 Q0 -64 -100 -30Z" fill="#f4ecd8"/>` +
    `<path d="M-84 -84 L-84 -150 L-54 -118 L-28 -170 L0 -128 L28 -170 L54 -118 L84 -150 L84 -84 Q0 -104 -84 -84Z" fill="${GOLD}"/>` +
    `<path d="M-84 -96 Q0 -116 84 -96" stroke="#b8882a" stroke-width="6" fill="none"/>` +
    [-54, 0, 54].map(x => `<circle cx="${x}" cy="-104" r="8" fill="#b8302a"/>`).join('') +
    [-84, -28, 28, 84].map(x => `<circle cx="${x}" cy="${Math.abs(x) > 50 ? -154 : -174}" r="9" fill="${GOLD2}"/>`).join(''),
  kufi18: (o) => (o.beard ? BEARD(o.beardCol || '#1a1210') : '') + `<path d="M-92 -50 Q-90 -116 0 -118 Q90 -116 92 -50 Q0 -70 -92 -50Z" fill="${o.capCol || '#f2ead8'}"/><path d="M-92 -56 Q0 -76 92 -56" stroke="${o.capBand || '#d8a83a'}" stroke-width="8" fill="none"/>`,
  wrap18: (o) => (o.beard ? BEARD(o.beardCol || '#1a1210') : '') + `<path d="M-104 -30 Q-120 -140 0 -150 Q120 -140 104 -30 Q0 -70 -104 -30Z" fill="${o.capCol || '#3a5aa8'}"/>${[0, 1].map(i => `<path d="M-100 ${-54 - i * 34} Q0 ${-104 - i * 26} 100 ${-54 - i * 34}" stroke="#1e140d" stroke-width="3" opacity=".35" fill="none"/>`).join('')}`,
});
const SV = (a, b, c, cap, band) => ({ toga: true, hat: 'kufi18', capCol: cap, capBand: band, hairStyle: 'none', look: LK(a, b, c, b, '#f2ead8', Object.assign({ shoes: '#6a4a2a' }, SKD)) });
Object.assign(CAST, {
  musa: { toga: true, togaStripe: GOLD, hat: 'mansa18', hairStyle: 'none', beard: true, beardCol: '#140c08', cloak: '#1e5a46',
    look: LK('#d8ccb0', '#f0e6cc', '#fffaf0', '#f0e6cc', GOLD, Object.assign({ shoes: GOLD }, SKD)) },
  sv1: SV('#5a2a7a', '#7a3a9a', '#9a5ab8', '#f2ead8', GOLD),      // servants in silk
  sv2: SV('#1e6a6a', '#2a8a86', '#3aa8a2', '#f2ead8', '#b8302a'),
  sv3: SV('#9a2a22', '#b83a30', '#d8584a', '#f2ead8', GOLD),
  sv4: SV('#b8882a', '#d8a83a', '#f0c860', '#1e5a46', GOLD),
  mal1: { toga: true, hat: 'wrap18', capCol: '#2a4a8a', hairStyle: 'none', beard: true, beardCol: '#140c08', look: LK('#2a3a6a', '#3a4e8a', '#5a6ea8', '#3a4e8a', '#f2ead8', SKM) },
  cai1: { toga: true, hat: 'turbanW', hairStyle: 'none', beard: true, beardCol: '#2a1c14', plume: '#2a7a4a', look: LK('#6a4a2a', '#84603a', '#9e784e', '#84603a', '#e8e0cc', SKC) },
  cai2: { toga: true, hat: 'turbanW', hairStyle: 'none', beard: true, beardCol: '#c8c4bc', plume: '#8a6a4a', look: LK('#4a5a6a', '#5e7084', '#788aa0', '#5e7084', '#e8e0cc', SKC) },
  cai3: { dress: true, hat: 'hood', hoodCol: '#3a3a4a', hairStyle: 'none', look: LK('#3a3a4a', '#4e4e60', '#666678', '#4e4e60', '#e8e0cc', SKC) },
  merch18: { toga: true, hat: 'turbanW', hairStyle: 'none', beard: true, beardCol: '#1a1210', plume: '#b8302a', look: LK('#8a2a2a', '#a43a34', '#be5048', '#a43a34', GOLD, SKC) },
  emir18: { toga: true, hat: 'turbanW', hairStyle: 'none', beard: true, beardCol: '#1a1210', plume: GOLD, cloak: '#7a1e22', look: LK('#c8bca4', '#e0d6c0', '#f2ead8', '#e0d6c0', GOLD, SKC) },
});
// ---------- props
function glint18(x, y, r, t, ph) { const a = clamp(Math.sin(t * 3 + (ph || 0)) * 1.4 - .3); return a <= 0 ? '' : `<g transform="translate(${x},${y}) scale(${r * a})" opacity="${a}" stroke="none"><path d="M0 -1 L.18 -.18 L1 0 L.18 .18 L0 1 L-.18 .18 L-1 0 L-.18 -.18Z" fill="#fffbe8"/></g>`; }
function goldBag18(x, y, s, t, open) { return `<g transform="translate(${x},${y}) scale(${s})" stroke="${INK}" stroke-width="5"><path d="M-60 -10 Q-80 60 -40 80 L40 80 Q80 60 60 -10 Q30 -30 0 -26 Q-30 -30 -60 -10Z" fill="#a87a4a"/><path d="M-30 -24 Q0 -40 30 -24" stroke="#6a4a2a" stroke-width="8" fill="none"/>` +
  (open ? `<ellipse cx="0" cy="-22" rx="34" ry="12" fill="${GOLD}"/>` : '') + `</g>`; }
// camel (side view, facing right unless flip). walk = phase; bags = gold bags; rider drawn by caller
function camel18(x, y, s, t, o) { o = o || {}; const w = o.walk === undefined ? 0 : Math.sin(o.walk * 4) * 9, f = o.flip ? -1 : 1, col = o.col || '#c8955a', dk = o.dk || '#a87440';
  const leg = (lx, a) => `<g transform="rotate(${a} ${lx} -150)"><path d="M${lx - 14} -160 L${lx - 10} -10 L${lx + 12} -10 L${lx + 16} -160Z" fill="${dk}"/><ellipse cx="${lx + 2}" cy="-6" rx="22" ry="9" fill="#6a4a2a"/></g>`;
  let g = `<g transform="translate(${x},${y}) scale(${f * s},${s})" stroke="${INK}" stroke-width="6" stroke-linejoin="round">` + (o.noShadow ? '' : `<ellipse cx="0" cy="0" rx="190" ry="20" fill="#000" opacity=".3" stroke="none"/>`);
  g += leg(-110, w) + leg(80, -w);
  g += `<path d="M-170 -170 Q-180 -250 -110 -270 Q-60 -380 10 -280 Q60 -300 110 -250 Q150 -230 150 -170 Q120 -130 0 -132 Q-140 -130 -170 -170Z" fill="${col}"/>`;
  g += `<path d="M120 -230 Q190 -250 210 -330 Q220 -390 260 -400 Q300 -404 318 -380 Q330 -360 300 -350 Q270 -350 262 -320 Q244 -230 150 -180Z" fill="${col}"/><circle cx="286" cy="-382" r="6" fill="${INK}" stroke="none"/><path d="M262 -400 L254 -418 L272 -404Z" fill="${dk}"/>`;
  g += `<path d="M-180 -200 Q-210 -170 -196 -130" stroke="${dk}" stroke-width="10" fill="none"/>`;
  g += leg(-70, -w * .8) + leg(110, w * .8);
  if (o.blanket !== false) g += `<path d="M-120 -250 Q-40 -300 50 -262 L60 -170 Q-40 -150 -130 -168Z" fill="${o.blanket || '#9a2a22'}"/><path d="M-130 -180 Q-40 -164 60 -184" stroke="${GOLD}" stroke-width="8" fill="none"/>`;
  if (o.bags) g += goldBag18(-150, -170, .9, t) + goldBag18(70, -160, .9, t);
  g += `</g>`;
  if (o.bags) g += glint18(x + f * (-150) * s, y - 200 * s, 26 * s, t, x) + glint18(x + f * 70 * s, y - 190 * s, 22 * s, t, x + 2);
  return g; }
// camel + rider: rider sits on the hump (hump top ~ y - 300*s)
function rider18(who, x, y, s, t, o) { o = o || {}; const f = o.flip ? -1 : 1;
  const r = s * (o.rs || .62);
  return camel18(x, y, s, t, o) + Q(who, x - f * 70 * s, y - 262 * s + 63 * r, r, Object.assign({ pose: 'sit', blink: t, flip: o.flip, noShadow: true }, o.ro || {})) +
    `<g transform="translate(${x},${y}) scale(${f * s},${s})" stroke="${INK}" stroke-width="5"><path d="M-110 -262 Q-40 -290 40 -268 L46 -236 Q-40 -220 -116 -232Z" fill="${o.blanket || '#9a2a22'}"/><path d="M-116 -236 Q-40 -224 46 -240" stroke="${GOLD}" stroke-width="7" fill="none"/></g>`; }
// silhouette caravan on the horizon
function caravanSil18(t, y, n, s, col, x0) { let g = `<g fill="${col}">`; for (let i = 0; i < n; i++) { const x = (x0 || 0) + i * 70 * s + ((t * 10) % (70 * s));
  g += `<path transform="translate(${x},${y}) scale(${s})" d="M-24 0 L-22 -16 Q-26 -24 -16 -28 Q-6 -40 4 -28 Q12 -30 18 -24 L28 -40 L34 -40 L30 -22 Q24 -14 20 -12 L20 0 L16 0 L14 -12 L-14 -12 L-16 0Z"/>`; } return g + `</g>`; }
function pyramids18(x, y, s, col) { return `<g transform="translate(${x},${y}) scale(${s})" stroke="${INK}" stroke-width="3" opacity=".75"><path d="M-260 0 L-130 -150 L0 0Z" fill="${col || '#d8b47a'}"/><path d="M-130 -150 L-80 0 L0 0Z" fill="#b8925a"/><path d="M-20 0 L90 -120 L200 0Z" fill="${col || '#d8b47a'}"/><path d="M90 -120 L130 0 L200 0Z" fill="#b8925a"/><path d="M180 0 L240 -60 L300 0Z" fill="${col || '#d8b47a'}"/></g>`; }
function palm18(x, y, s, t) { const sw = Math.sin(t * 1.2 + x) * 4; return `<g transform="translate(${x},${y}) scale(${s})" stroke="${INK}" stroke-width="4"><path d="M-8 0 Q-14 -120 4 -240 L14 -240 Q6 -120 10 0Z" fill="#7a5a3a"/>` +
  [-150, -110, -60, -20, 30, 80, 130].map(a => `<path d="M8 -240 Q${8 + Math.cos(a * Math.PI / 180) * 70} ${-240 + Math.sin(a * Math.PI / 180) * 70 - 20 + sw} ${8 + Math.cos(a * Math.PI / 180) * 130} ${-240 + Math.sin(a * Math.PI / 180) * 110 + 30 + sw}" stroke="#3a6a2a" stroke-width="16" fill="none" stroke-linecap="round"/>`).join('') + `</g>`; }
function minaret18(x, y, h, s, col) { s = s || 1; col = col || '#e0c89a'; return `<g transform="translate(${x},${y}) scale(${s})" stroke="${INK}" stroke-width="4"><rect x="-22" y="${-h}" width="44" height="${h}" fill="${col}"/><rect x="-32" y="${-h * .62}" width="64" height="12" fill="#b8a07a"/><rect x="-16" y="${-h - h * .22}" width="32" height="${h * .22}" fill="${col}"/><rect x="-26" y="${-h - 6}" width="52" height="10" fill="#b8a07a"/>` +
  `<path d="M-16 ${-h * 1.22} Q0 ${-h * 1.22 - 50} 16 ${-h * 1.22}Z" fill="${col}"/><path d="M0 ${-h * 1.22 - 48} L0 ${-h * 1.22 - 70}" stroke-width="3"/>${[.3, .5, .8].map(k => `<rect x="-6" y="${-h * k}" width="12" height="20" rx="6" fill="#3a2e28"/>`).join('')}</g>`; }
function dome18(x, y, r, col) { col = col || '#d8c49a'; return `<g stroke="${INK}" stroke-width="4"><rect x="${x - r * 1.1}" y="${y - r * .5}" width="${r * 2.2}" height="${r * .5}" fill="#c8a878"/><path d="M${x - r} ${y - r * .5} Q${x - r} ${y - r * 1.7} ${x} ${y - r * 1.9} Q${x + r} ${y - r * 1.7} ${x + r} ${y - r * .5}Z" fill="${col}"/>${[-.5, 0, .5].map(k => `<path d="M${x + k * r * .3} ${y - r * 1.88} Q${x + k * r * 1.2} ${y - r * 1.3} ${x + k * r * 1.6} ${y - r * .5}" stroke-width="2.5" fill="none" opacity=".5"/>`).join('')}<path d="M${x} ${y - r * 1.9} L${x} ${y - r * 2.2}" stroke-width="3"/></g>`; }
// Mamluk Cairo skyline (houses, domes, minarets, citadel on its hill)
function skyline18(base, t, o) { o = o || {}; let g = '';
  g += `<path d="M1380 ${base} L1430 ${base - 150} L1820 ${base - 170} L1900 ${base}Z" fill="#b89a6a" stroke="${INK}" stroke-width="4"/><rect x="1470" y="${base - 260}" width="300" height="100" fill="#c8ac7a" stroke="${INK}" stroke-width="4"/>` +
    [0, 1, 2, 3, 4, 5, 6, 7].map(i => `<rect x="${1470 + i * 38}" y="${base - 276}" width="22" height="18" fill="#c8ac7a" stroke="${INK}" stroke-width="3"/>`).join('') + dome18(1560, base - 260, 40) + minaret18(1700, base - 260, 120, .8);
  for (let i = 0; i < 16; i++) { const x = i * 92 - 30, h = 90 + (i * 53 % 90); if (x > 1380) break;
    g += `<rect x="${x}" y="${base - h}" width="96" height="${h}" fill="${['#d8c094', '#ccb084', '#e0caa0'][i % 3]}" stroke="${INK}" stroke-width="4"/>` + [0, 1].map(j => `<rect x="${x + 18 + j * 40}" y="${base - h + 24}" width="16" height="24" rx="8" fill="#3a2e28" opacity=".75"/>`).join('') +
      `<rect x="${x}" y="${base - h - 8}" width="96" height="10" fill="#b8a07a" stroke="${INK}" stroke-width="3"/>`; }
  g += minaret18(210, base - 120, 210, 1) + dome18(330, base - 110, 70) + minaret18(560, base - 140, 250, 1, '#e8d4a8') + dome18(760, base - 100, 90, '#e0caa0') + minaret18(930, base - 100, 200, 1) + dome18(1120, base - 120, 60) + minaret18(1260, base - 110, 230, 1, '#e8d4a8');
  return g; }
// Cairo at sunrise from the desert side: Nile, pyramids far left, caravan on the horizon
function cairo18(t, lt, o) { o = o || {}; const tod = o.tod || 'dawn';
  const SKY = { dawn: ['#e8905a', '#ffe2a8'], day: ['#7ab4dc', '#f2e0b8'], dusk: ['#3a2a4a', '#e8945a'] }[tod];
  let g = sky13(SKY[0], SKY[1]);
  if (tod !== 'day') g += `<circle cx="${o.sunX || 1500}" cy="${o.sunY || 520}" r="160" fill="#fff0b0" opacity=".3"/><circle cx="${o.sunX || 1500}" cy="${o.sunY || 520}" r="70" fill="#fff4cc"/>`;
  g += clouds13(t, 200, tod === 'dawn' ? '#ffd2a0' : '#f4ece0') + birds13(t, 6, 220, 18);
  g += pyramids18(o.pyrX || 1000, 600, 1.5, '#e2bc84');
  g += `<path d="M0 640 Q500 610 960 630 Q1400 650 1920 620 L1920 700 L0 700Z" fill="#c8a878"/>`;
  g += `<g transform="translate(0,0)">${skyline18(690, t)}</g>`;
  g += `<rect y="690" width="1920" height="70" fill="#4a7a9a"/><rect y="690" width="1920" height="70" fill="#ffd8a0" opacity=".25"/>` +
    [...Array(12)].map((_, i) => `<path d="M${(i * 170 + t * 22) % 2100 - 100} ${712 + (i % 3) * 14} q30 -8 60 0" stroke="#ffe8c0" stroke-width="3" fill="none" opacity=".6"/>`).join('');
  g += `<path d="M${(t * 14) % 2200 - 200} 730 l60 0 l-10 14 l-44 0Z M${(t * 14) % 2200 - 170} 730 l0 -70 l40 60Z" fill="#5a3a22" stroke="${INK}" stroke-width="3"/>`;
  g += `<path d="M0 760 Q600 740 1200 770 Q1600 780 1920 760 L1920 1080 L0 1080Z" fill="#e0bc84"/><path d="M0 860 Q500 820 1000 870 Q1500 900 1920 850 L1920 1080 L0 1080Z" fill="#d4ac72"/>`;
  g += palm18(140, 800, 1.1, t) + palm18(320, 790, .8, t) + palm18(1720, 810, 1.2, t) + palm18(1840, 790, .85, t);
  if (o.caravan !== false) g += caravanSil18(t, 830, 16, 1.3, '#6a4a32', 420);
  return g; }
// the city gate (Bab Zuwayla-like twin towers with minarets) and a street
function gate18(t, lt, o) { o = o || {}; let g = sky13('#f0a868', '#ffe6b8') + clouds13(t, 160, '#ffdcb0') + birds13(t, 5, 160, 3);
  g += `<g opacity=".7">${skyline18(760, t)}</g>`;
  const tw = (x) => `<g stroke="${INK}" stroke-width="6"><path d="M${x - 120} 900 L${x - 120} 420 Q${x} 380 ${x + 120} 420 L${x + 120} 900Z" fill="#cdb084"/>${[480, 560, 640, 720, 800].map(y => `<path d="M${x - 120} ${y} Q${x} ${y - 30} ${x + 120} ${y}" stroke-width="3" fill="none" opacity=".4"/>`).join('')}<rect x="${x - 26}" y="520" width="52" height="80" rx="26" fill="#3a2e28"/></g>` + minaret18(x, 420, 170, 1, '#d8bc8e');
  g += tw(560) + tw(1360);
  g += `<g stroke="${INK}" stroke-width="7"><rect x="680" y="440" width="560" height="460" fill="#c2a476"/><path d="M780 900 L780 620 Q960 460 1140 620 L1140 900Z" fill="#2a201a"/><path d="M780 620 Q960 460 1140 620" stroke="#a8885a" stroke-width="14" fill="none"/>${[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(i => `<rect x="${690 + i * 55}" y="420" width="36" height="26" fill="#c2a476" stroke-width="4"/>`).join('')}</g>`;
  g += banner13(700, 470, 260, '#1e5a46', t) + banner13(1150, 470, 260, '#9a2a22', t);
  g += `<rect y="900" width="1920" height="180" fill="#c8a474"/>` + [...Array(10)].map((_, i) => `<path d="M${i * 200} ${940 + (i % 3) * 30} l80 -4" stroke="#a8845a" stroke-width="4"/>`).join('');
  g += `<g filter="url(#b3)" opacity=".9">${GRP([['cai1', 220, 960, .5, { flip: false }], ['cai3', 340, 970, .48, {}], ['cai2', 1600, 960, .5, { flip: true }], ['merch18', 1740, 975, .5, { flip: true, expr: 'shock' }]])}</g>`;
  return g; }
// market street (stalls with awnings, spice heaps, lamps)
function market18(t, lt, o) { o = o || {}; let g = sky13('#ecb070', '#fff0c8') + `<g opacity=".8">${skyline18(640, t)}</g>`;
  const cols = ['#9a2a22', '#1e5a46', '#d8a83a', '#3a5aa8', '#7a3a9a'];
  for (let i = 0; i < 6; i++) { const x = i * 340 - 40, sw = Math.sin(t * 2 + i) * 6;
    g += `<g stroke="${INK}" stroke-width="5"><rect x="${x}" y="600" width="300" height="320" fill="#c8a878"/><rect x="${x + 20}" y="680" width="260" height="240" fill="#3a2a20"/><path d="M${x - 10} 600 L${x + 310} 600 L${x + 330} ${680 + sw} L${x - 30} ${680 + sw}Z" fill="${cols[i % 5]}"/>${[0, 1, 2, 3].map(j => `<path d="M${x - 30 + j * 90} ${680 + sw} l90 0" stroke="#f2ead8" stroke-width="6"/>`).join('')}` +
      `<rect x="${x + 10}" y="840" width="280" height="80" fill="#8a6a4a"/>${[0, 1, 2].map(j => `<path d="M${x + 40 + j * 90} 840 q30 -50 60 0Z" fill="${['#d8582a', '#e8b830', '#8a3a1a'][(i + j) % 3]}"/>`).join('')}</g>` +
      `<g transform="translate(${x + 150},${700 + Math.sin(t * 1.5 + i) * 3})" stroke="${INK}" stroke-width="3"><path d="M0 -30 L0 0" /><path d="M-16 0 L16 0 L10 26 L-10 26Z" fill="#d8a83a"/><circle cx="0" cy="34" r="${10 + 2 * Math.sin(t * 9 + i)}" fill="#ffd27a" opacity=".8" stroke="none"/></g>`; }
  g += `<rect y="920" width="1920" height="160" fill="#b8946a"/>`;
  return g; }
// falling / pouring gold dust
function goldDust18(t, x, y, w, h, n, seed, op) { let g = ''; for (let i = 0; i < n; i++) { const px = x + (hash(i * 7 + seed) - .5) * w + Math.sin(t * 2 + i) * 8, py = y + ((hash(i * 13 + seed) * h + t * (220 + hash(i) * 160)) % h), r = 2 + hash(i * 3 + seed) * 4.5;
  g += `<circle cx="${px}" cy="${py}" r="${r}" fill="${i % 3 ? GOLD : GOLD2}" opacity="${(op || .95) * (.6 + .4 * hash(i * 5))}"/>`; } return g; }
// close-up: a leather bag tips and gold dust pours into a heap in the sun
function goldPour18(t, lt) { const k = E(prog(lt, .1, 1.0));
  let g = sky13('#3a2418', '#8a5a30') + `<circle cx="1400" cy="260" r="420" fill="#ffd27a" opacity=".22"/>` + `<rect y="760" width="1920" height="320" fill="#6a4426"/>`;
  g += `<g transform="translate(860,330) rotate(${lerp(-10, 62, k)}) scale(2.6)" stroke="${INK}" stroke-width="3"><path d="M-60 -10 Q-80 60 -40 80 L40 80 Q80 60 60 -10 Q30 -30 0 -26 Q-30 -30 -60 -10Z" fill="#a87a4a"/><path d="M-30 -24 Q0 -40 30 -24" stroke="#6a4a2a" stroke-width="6" fill="none"/><ellipse cx="0" cy="-22" rx="34" ry="12" fill="${GOLD}"/></g>`;
  if (k > .5) g += goldDust18(t, 1060, 420, 70, 420, 90, 3);
  const hh = 30 + 150 * prog(lt, .8, 3.5);
  g += `<path d="M${1060 - hh * 2.4} 820 Q1060 ${820 - hh * 1.6} ${1060 + hh * 2.4} 820Z" fill="${GOLD}" stroke="${INK}" stroke-width="5"/><path d="M${1060 - hh * 1.4} 800 Q1060 ${820 - hh * 1.3} ${1060 + hh * .6} 790" stroke="${GOLD2}" stroke-width="8" fill="none"/>`;
  g += [0, 1, 2, 3, 4].map(i => glint18(960 + i * 50, 800 - hh * .8 + (i % 2) * 20, 30, t * 1.3, i * 1.7)).join('');
  return g; }
// a caravan entering through the gate: servants in silk walking + camels with gold
function arrive18(t, lt, o) { o = o || {}; let g = gate18(t, lt);
  const sv = ['sv1', 'sv2', 'sv3', 'sv4']; let back = '';
  for (let i = 0; i < 8; i++) back += Q(sv[i % 4], 760 + i * 60 + ((lt * 30) % 60), 930 + (i % 2) * 6, .36, { pose: 'walk', walk: t * .8 + i * .4, flip: true, blink: t + i });
  g += `<g opacity=".95">${back}</g>`;
  let front = ''; for (let i = 0; i < 7; i++) front += Q(sv[(i + 1) % 4], 300 + i * 230 - ((lt * 50) % 230), 1060 + (i % 2) * 10, .62, { pose: i % 3 === 0 ? 'carry' : 'walk', walk: t * .8 + i * .3, flip: true, blink: t + i });
  return g + front; }
function camels18(t, lt) { let g = cairo18(t, lt, { tod: 'day', caravan: false }) + `<rect width="1920" height="1080" fill="#ffd8a0" opacity=".12"/>`;
  for (let i = 0; i < 4; i++) g += camel18(1700 - i * 470 - ((lt * 40) % 470) + 200, 1000 + (i % 2) * 20, .95, t, { walk: t + i, bags: true, flip: true, blanket: ['#9a2a22', '#1e5a46', '#3a5aa8', '#7a3a9a'][i % 4] });
  g += goldDust18(t * .3, 960, 600, 1900, 500, 30, 9, .5);
  return g; }
// Musa on his camel, throwing gold dust to the crowd
function give18(t, lt) { let g = market18(t, lt);
  g += GRP([['cai1', 200, 1050, .58, { expr: 'happy', pose: 'stretch', blink: t }], ['cai3', 360, 1060, .55, { expr: 'shock', blink: t + 1 }], ['cai2', 520, 1045, .6, { expr: 'happy', pose: 'stretch', blink: t + 2 }], ['merch18', 1660, 1050, .6, { expr: 'shock', flip: true, blink: t }]]);
  g += rider18('musa', 1150, 1060, 1.0, t, { flip: true, ro: { pose: 'point', expr: 'smile' } });
  const k = prog(lt, .4, 1.4);
  for (let i = 0; i < 40; i++) { const u = ((lt * .7 + hash(i)) % 1), x = lerp(1000, 300 + hash(i * 3) * 400, u), y = 620 + (-260 * u + 600 * u * u) + hash(i * 7) * 40; if (k > 0) g += `<circle cx="${x}" cy="${y}" r="${3 + hash(i * 5) * 4}" fill="${i % 2 ? GOLD : GOLD2}"/>`; }
  return g; }
// close-up: an old man catches a coin; a merchant bites a gold bar
function catch18(t, lt) { let g = market18(t, lt) + `<rect width="1920" height="1080" fill="#2a1a10" opacity=".15"/>`;
  const cy = lerp(-60, 520, E(prog(lt, 0, .8)));
  g += Q('cai2', 620, 1700, 2.2, { expr: lt > .8 ? 'happy' : 'lookup', blink: t, pose: 'stretch' });
  g += `<g transform="translate(${740 + (lt > .8 ? -60 : 0)},${lt > .8 ? 300 : cy}) rotate(${t * 300})" stroke="${INK}" stroke-width="5"><ellipse rx="34" ry="34" fill="${GOLD}"/><ellipse rx="22" ry="22" fill="none" stroke="#b8882a" stroke-width="4"/></g>` + glint18(740, 280, 40, t, 1);
  g += Q('merch18', 1460, 1640, 2.0, { expr: 'happy', blink: t, flip: true, pose: 'hold' }) + goldBar14(1300, 620, .9, -30, true);
  return g; }
// Musa close-up portrait, warm rim light
function musaCU18(t, lt, o) { o = o || {}; let g = (o.bg || cairo18)(t, lt, { tod: o.tod || 'dawn', caravan: false }) + `<rect width="1920" height="1080" fill="#1a0e06" opacity=".35"/>`;
  g += `<circle cx="1180" cy="460" r="520" fill="#ffd27a" opacity=".16"/>` + Q('musa', o.x || 1180, o.y || 1720, o.s || 2.35, Object.assign({ expr: o.expr || 'smile', blink: t, rim: 'right', rimColor: '#ffe2a0', flip: true }, o.oo || {}));
  return g + goldDust18(t * .4, 1100, 0, 1500, 1080, 26, 5, .55); }
// balance scale: one gold coin vs a stack of silver dirhams; the gold side rises (gold worth less)
function scale18(t, lt, o) { o = o || {}; const k = E(prog(lt, 1.0, 2.6)); const ang = lerp(-12, 8, k);
  let g = market18(t, lt) + `<rect width="1920" height="1080" fill="#120a06" opacity=".55"/>`;
  g += `<g stroke="${INK}" stroke-width="7"><rect x="944" y="300" width="32" height="560" fill="#b8882a"/><path d="M820 880 L1100 880 L1060 840 L860 840Z" fill="#a87a2a"/><circle cx="960" cy="300" r="22" fill="${GOLD}"/></g>`;
  const ax = 420, rad = ang * Math.PI / 180, lx = 960 - ax * Math.cos(rad), ly = 300 - ax * Math.sin(rad), rx = 960 + ax * Math.cos(rad), ry = 300 + ax * Math.sin(rad);
  g += `<path d="M${lx} ${ly} L${rx} ${ry}" stroke="${INK}" stroke-width="22"/><path d="M${lx} ${ly} L${rx} ${ry}" stroke="#d8a83a" stroke-width="12"/>`;
  const pan = (x, y, inner) => `<g stroke="${INK}" stroke-width="5"><path d="M${x} ${y} L${x - 120} ${y + 200} M${x} ${y} L${x + 120} ${y + 200}" stroke-width="4"/><path d="M${x - 150} ${y + 200} Q${x} ${y + 270} ${x + 150} ${y + 200}Z" fill="#c8962a"/>${inner}</g>`;
  const n = Math.round(lerp(25, 22, k));
  g += pan(lx, ly, `<g transform="translate(${lx},${ly + 170})"><ellipse rx="60" ry="22" fill="${GOLD}"/><ellipse cx="0" cy="-6" rx="60" ry="22" fill="${GOLD2}"/></g>` + glint18(lx + 20, ly + 150, 30, t, 2));
  let st = ''; for (let i = 0; i < n; i++) st += `<ellipse cx="${rx + ((i % 3) - 1) * 70}" cy="${ry + 186 - Math.floor(i / 3) * 14}" rx="34" ry="12" fill="#c8ccd0"/>`;
  g += pan(rx, ry, st);
  g += `<g font-family="Georgia,serif" font-weight="bold" text-anchor="middle" stroke="${INK}" stroke-width="8" paint-order="stroke"><text x="${lx}" y="${ly + 340}" font-size="44" fill="${GOLD2}">1 GOLD MITHQAL</text><text x="${rx}" y="${ry + 340}" font-size="44" fill="#e8ecf0">${n} SILVER DIRHAMS</text></g>`;
  return g; }
// empty treasure chest (lid open, a few coins), Musa worried behind it
function chest18(t, lt) { let g = sky13('#1a1424', '#3a2a3a') + `<rect y="760" width="1920" height="320" fill="#5a4030"/>` + caravanSil18(t * .2, 760, 10, 1.1, '#2a1e1a', 200);
  g += `<g stroke="${INK}" stroke-width="5">${[0, 1, 2].map(i => `<path d="M${200 + i * 180} 760 L${290 + i * 180} 600 L${380 + i * 180} 760Z" fill="#8a6a5a"/>`).join('')}</g>`;
  const fl = 1 + .08 * Math.sin(t * 11); g += `<circle cx="1580" cy="820" r="${220 * fl}" fill="#ffb050" opacity=".18"/><path d="M1540 860 Q1580 ${760 - 20 * fl} 1620 860Z" fill="#ffb040" stroke="${INK}" stroke-width="4"/>`;
  g += Q('musa', 1380, 1480, 1.45, { expr: lt > 1.2 ? 'worried' : 'shock', blink: t, flip: true, rim: 'left', rimColor: '#ffc070' });
  g += `<g stroke="${INK}" stroke-width="7"><rect x="560" y="760" width="520" height="260" rx="10" fill="#7a4a2a"/><rect x="560" y="760" width="520" height="40" fill="#b8882a"/><path d="M560 760 L600 560 L1120 560 L1080 760Z" fill="#6a3e22"/><path d="M600 560 L1120 560" stroke="#b8882a" stroke-width="12"/><rect x="590" y="790" width="460" height="200" fill="#1e120a"/></g>`;
  g += [0, 1, 2].map(i => `<ellipse cx="${700 + i * 120}" cy="${972 - (i % 2) * 6}" rx="22" ry="8" fill="${GOLD}" stroke="${INK}" stroke-width="3"/>`).join('');
  return g; }
// Musa signs a loan document with a Cairo merchant
function loan18(t, lt) { let g = market18(t, lt) + `<rect width="1920" height="1080" fill="#1a0e06" opacity=".3"/>`;
  g += Q('merch18', 1460, 1560, 1.7, { expr: 'happy', blink: t, flip: true, pose: 'hold' }) + Q('musa', 480, 1580, 1.7, { expr: 'worried', blink: t + .7, pose: 'point' });
  const k = prog(lt, .3, 1.4);
  g += `<g transform="translate(960,760) rotate(-4)" stroke="${INK}" stroke-width="5"><rect x="-230" y="-150" width="460" height="300" fill="#efe0bc"/><ellipse cx="-230" cy="0" rx="20" ry="150" fill="#d8c49a"/><ellipse cx="230" cy="0" rx="20" ry="150" fill="#d8c49a"/>` +
    [0, 1, 2, 3, 4].map(i => `<path d="M-180 ${-100 + i * 40} L${-180 + 360 * clamp(k * 1.6 - i * .2)} ${-100 + i * 40}" stroke="#5a3a22" stroke-width="5"/>`).join('') +
    `<text x="0" y="120" text-anchor="middle" font-family="Georgia,serif" font-weight="bold" font-size="44" fill="#9a2a22" stroke="none" opacity="${prog(lt, 1.2, 1.6)}">LOAN</text></g>`;
  return g; }
function ask18(t, lt, text, sub) { const a = prog(lt, .15, .55);
  return cairo18(t, lt, { tod: 'dusk', caravan: false }) + `<rect width="1920" height="1080" fill="#0d0b09" opacity=".55"/>` +
    `<g opacity="${a}"><text x="960" y="560" text-anchor="middle" font-family="Georgia,serif" font-weight="700" font-size="100" fill="#f2e6c8" stroke="${INK}" stroke-width="10" paint-order="stroke">${text}</text>` +
    (sub ? `<text x="960" y="660" text-anchor="middle" font-family="Georgia,serif" font-weight="700" font-size="54" fill="${GOLD2}" stroke="${INK}" stroke-width="8" paint-order="stroke">${sub}</text>` : '') + `</g>`; }
