// EP18 p1-p9 scenes: Mali (gold fields, salt mine, mud-brick towns, the Mansa's hall), the Atlantic fleet, the hajj road,
// Cairo citadel + sultan's hall, Mecca, Timbuktu + Djinguereber, Majorca map workshop + Catalan Atlas, modern cards.
Object.assign(HATS, {
  crownO18: (o) => BEARD(o.beardCol || '#c8c4bc') + `<path d="M-92 -50 Q-90 -116 0 -118 Q90 -116 92 -50 Q0 -70 -92 -50Z" fill="#f2ead8"/><path d="M-80 -96 L-80 -140 L-40 -112 L0 -150 L40 -112 L80 -140 L80 -96 Q0 -114 -80 -96Z" fill="${GOLD}"/>`,
  sultan18: (o) => BEARD(o.beardCol || '#1a1210') + `<path d="M-120 -30 Q-140 -190 0 -200 Q140 -190 120 -30 Q0 -80 -120 -30Z" fill="#f4ecd8"/>${[0, 1, 2, 3].map(i => `<path d="M-116 ${-50 - i * 34} Q0 ${-110 - i * 26} 116 ${-50 - i * 34}" stroke="#c8bca4" stroke-width="6" fill="none"/>`).join('')}<path d="M-20 -60 L0 -120 L20 -60Z" fill="${GOLD}"/><circle cx="0" cy="-74" r="10" fill="#b8302a"/>`,
  capE18: (o) => `<path d="M-96 -40 Q-100 -120 0 -124 Q100 -120 96 -40 Q0 -60 -96 -40Z" fill="${o.capCol || '#2a2a3a'}"/>`,
});
Object.assign(CAST, {
  oldk: { toga: true, togaStripe: GOLD, hat: 'crownO18', hairStyle: 'none', beard: true, beardCol: '#c8c4bc', cloak: '#5a2a7a', look: LK('#d8ccb0', '#f0e6cc', '#fffaf0', '#f0e6cc', GOLD, Object.assign({ shoes: GOLD }, SKD)) },
  musaY: { toga: true, togaStripe: GOLD, hat: 'kufi18', capCol: '#f2ead8', capBand: GOLD, hairStyle: 'none', beard: true, beardCol: '#140c08', look: LK('#2a5a46', '#367060', '#468a76', '#367060', GOLD, Object.assign({ shoes: '#6a4a2a' }, SKD)) },
  prince: { toga: true, hat: 'kufi18', capCol: GOLD, capBand: '#9a2a22', hairStyle: 'none', look: LK('#7a3a9a', '#9a5ab8', '#b87ad0', '#9a5ab8', GOLD, SKD) },
  capt: { hat: 'wrap18', capCol: '#b8302a', hairStyle: 'none', beard: true, beardCol: '#140c08', look: LK('#c8bca4', '#e0d6c0', '#f2ead8', '#5a4a3a', '#c8bca4', SKD) },
  sail18: { hat: 'bare', hairStyle: 'curly', look: LK('#d8ccb0', '#e8dcc0', '#f2ead8', '#6a4a2a', '#c8bca4', Object.assign({ hair: '#140c08' }, SKD)) },
  sold18: { hat: 'wrap18', capCol: '#e8dcc0', hairStyle: 'none', look: LK('#5a3a22', '#74503a', '#8e6a4e', '#4a3a2a', '#c8bca4', SKM) },
  griot: { toga: true, hat: 'kufi18', capCol: '#b8302a', capBand: GOLD, hairStyle: 'none', beard: true, beardCol: '#140c08', look: LK('#c86a1e', '#e0842a', '#f09a40', '#e0842a', '#f2ead8', SKD) },
  miner: { hat: 'bare', hairStyle: 'curly', look: LK('#8a6a4a', '#a08060', '#b89878', '#5a4a3a', '#c8bca4', Object.assign({ hair: '#140c08' }, SKD)) },
  minerW: { dress: true, hat: 'wrap18', capCol: '#d8582a', hairStyle: 'none', look: LK('#2a6a8a', '#3a84a8', '#5aa0c0', '#3a84a8', '#f2ead8', SKD) },
  saltM: { toga: true, hat: 'wrap18', capCol: '#2a3a6a', hairStyle: 'none', look: LK('#2a3a6a', '#3a4e8a', '#5a6ea8', '#3a4e8a', '#c8bca4', SKC) },
  sultanN: { toga: true, togaStripe: GOLD, hat: 'sultan18', hairStyle: 'none', beard: true, beardCol: '#1a1210', cloak: '#7a1e22', look: LK('#c8962a', '#e0b040', '#f0c860', '#e0b040', GOLD, SKC) },
  sahili: { toga: true, hat: 'turbanW', hairStyle: 'none', beard: true, beardCol: '#5a3a22', plume: '#2a4a8a', look: LK('#2a4a8a', '#3a5eaa', '#5a7ec4', '#3a5eaa', '#f2ead8', SKC) },
  writer: { hat: 'hood', hoodCol: '#2a3a2a', hairStyle: 'none', beard: true, beardCol: '#3a2a20', look: LK('#2a3a2a', '#3a4e3a', '#4e664e', '#2a3a2a', '#c8bca4', SKC) },
  scholarM: { toga: true, hat: 'wrap18', capCol: '#f2ead8', hairStyle: 'none', beard: true, beardCol: '#9a948a', look: LK('#e0d6c0', '#f0e8d4', '#fffaf0', '#f0e8d4', '#c8bca4', SKD) },
  student: { toga: true, hat: 'kufi18', capCol: '#f2ead8', capBand: '#2a6a4a', hairStyle: 'none', look: LK('#3a6a8a', '#4a84a8', '#6aa0c0', '#4a84a8', '#f2ead8', SKD) },
  cartog: { hat: 'capE18', capCol: '#3a2a4a', hairStyle: 'none', beard: true, beardCol: '#6a4a2a', look: LK('#3a2a4a', '#4e3a62', '#66507e', '#3a2a1a', '#e8e0cc', { skin1: '#f0d0b0' }) },
  euroM: { hat: 'capE18', capCol: '#8a2a22', hairStyle: 'curly', look: LK('#5a3a6a', '#74508a', '#8e6aa4', '#3a2a1a', '#e8e0cc', { hair: '#5a3a22', skin1: '#f0d0b0' }) },
  modern: { hat: 'bare', hairStyle: 'tuft', look: LK('#2a2a32', '#3a3a44', '#52525e', '#2a2a32', '#e8e8f0', { hair: '#3a2a20' }) },
});
// ---------- generic cards
function txt18(x, y, s, size, col, op) { return `<text x="${x}" y="${y}" text-anchor="middle" font-family="Georgia,serif" font-weight="bold" font-size="${size}" fill="${col || '#f2e6c8'}" stroke="${INK}" stroke-width="${Math.max(6, size / 10)}" paint-order="stroke" opacity="${op === undefined ? 1 : op}">${s}</text>`; }
// big text card over a dimmed scene (lines: [text, size, color])
const CARD = (bg, lines, o) => (t, lt) => { o = o || {}; let g = bg(t, lt) + `<rect width="1920" height="1080" fill="#0d0b09" opacity="${o.dim || .55}"/>`; let y = o.y || (540 - (lines.length - 1) * 60);
  lines.forEach((l, i) => { const a = prog(lt, .15 + i * (o.step || .35), .55 + i * (o.step || .35)); g += `<g transform="translate(960,${y}) scale(${lerp(1.12, 1, E(a))}) translate(-960,${-y})">${txt18(960, y, l[0], l[1] || 110, l[2], a)}</g>`; y += (l[1] || 110) * .5 + 70; }); return g; };
// "careful" card: a stamped label
const CAUT = (bg, text) => (t, lt) => { const a = prog(lt, .2, .5), w = 60 + text.length * 30;
  return bg(t, lt) + `<rect width="1920" height="1080" fill="#0d0b09" opacity=".45"/><g opacity="${a}" transform="translate(960,540) rotate(-5) scale(${lerp(1.4, 1, E(a))})"><rect x="${-w / 2}" y="-70" width="${w}" height="140" fill="none" stroke="#e04a3a" stroke-width="12" rx="10"/>${txt18(0, 26, text, 66, '#ff8a6a')}</g>`; };
// ---------- sky / desert
function dunes18(t, o) { o = o || {}; const n = o.night; let g = sky13(n ? '#0e1028' : (o.dusk ? '#c86a3a' : '#e8a860'), n ? '#3a2a4a' : (o.dusk ? '#ffd090' : '#ffe8b8'));
  if (n) g += [...Array(60)].map((_, i) => `<circle cx="${hash(i) * 1920}" cy="${hash(i * 3) * 600}" r="${1 + hash(i * 7) * 2.5}" fill="#fff" opacity="${.4 + .5 * Math.sin(t * 2 + i)}"/>`).join('') + `<circle cx="1500" cy="200" r="60" fill="#f4ecd0"/>`;
  else g += `<circle cx="${o.sunX || 1400}" cy="${o.sunY || 300}" r="80" fill="#fff4cc"/><circle cx="${o.sunX || 1400}" cy="${o.sunY || 300}" r="200" fill="#fff0b0" opacity=".25"/>`;
  const c = n ? ['#4a3a4a', '#5a4654', '#6a5260'] : ['#d8a86a', '#e8bc7e', '#f2cc90'];
  g += `<path d="M0 620 Q300 540 640 600 Q1000 660 1300 580 Q1620 520 1920 600 L1920 1080 L0 1080Z" fill="${c[0]}"/><path d="M0 760 Q400 680 800 740 Q1200 800 1500 720 Q1750 660 1920 720 L1920 1080 L0 1080Z" fill="${c[1]}"/><path d="M0 900 Q500 840 1000 900 Q1500 960 1920 880 L1920 1080 L0 1080Z" fill="${c[2]}"/>`;
  g += [...Array(8)].map((_, i) => `<path d="M${(i * 260 + t * 20) % 2100 - 100} ${700 + (i % 3) * 110} q60 -12 120 0" stroke="${n ? '#7a6a78' : '#c8945a'}" stroke-width="4" fill="none" opacity=".5"/>`).join('');
  return g; }
function sand18(t, a) { let g = `<rect width="1920" height="1080" fill="#c8945a" opacity="${.35 * a}"/>`; for (let i = 0; i < 60; i++) { const x = (hash(i * 3) * 2200 - t * (500 + hash(i) * 400)) % 2200 + 2200, y = hash(i * 7) * 1080; g += `<path d="M${x % 2200 - 140} ${y} l${120 + hash(i) * 200} -6" stroke="#f0d0a0" stroke-width="${2 + hash(i * 5) * 3}" opacity="${.5 * a}"/>`; } return g; }
// a line of camels with riders and walkers crossing the desert
function caravan18(t, lt, o) { o = o || {}; let g = dunes18(t, o);
  g += caravanSil18(t, 640, 22, 1.1, o.night ? '#2a1e2a' : '#8a5a3a', -200);
  for (let i = 0; i < 4; i++) { const x = 1900 - i * 520 - ((lt * 36) % 520); g += i === 1 && o.musa ? rider18('musa', x, 1000, .78, t, { flip: true, walk: t + i }) : camel18(x, 1000 + (i % 2) * 14, .78, t, { walk: t + i, bags: true, flip: true, blanket: ['#9a2a22', '#1e5a46', '#3a5aa8', '#7a3a9a'][i] }); }
  for (let i = 0; i < 5; i++) g += Q(['sv1', 'sv2', 'sold18', 'sv3', 'griot'][i], 120 + i * 400 - ((lt * 30) % 400), 1070, .5, { pose: 'walk', walk: t * .8 + i * .3, flip: true, blink: t + i, expr: o.expr });
  if (o.storm) g += sand18(t, o.storm);
  return g; }
// ---------- Mali: mud-brick towns (Sudano-Sahelian), the Djinguereber-style mosque
function toron(x, y, n, dx, len) { let g = ''; for (let i = 0; i < n; i++) g += `<rect x="${x + i * dx - 4}" y="${y}" width="${len}" height="8" fill="#6a4a2a"/>`; return g; }
function mosque18(x, y, s, o) { o = o || {}; const c = o.col || '#b87a4a', d = '#9a6038';
  let g = `<g transform="translate(${x},${y}) scale(${s})" stroke="${INK}" stroke-width="5">`;
  g += `<path d="M-520 0 L-520 -200 L520 -200 L520 0Z" fill="${c}"/>` + [...Array(13)].map((_, i) => `<path d="M${-500 + i * 80} -200 L${-500 + i * 80} -250 Q${-480 + i * 80} -270 ${-460 + i * 80} -250 L${-460 + i * 80} -200Z" fill="${c}"/>`).join('');
  g += `<path d="M-160 -200 L-120 -560 Q-60 -600 0 -600 Q60 -600 120 -560 L160 -200Z" fill="${c}"/><path d="M-60 -600 L-40 -660 L40 -660 L60 -600Z" fill="${c}"/><path d="M-20 -660 Q0 -700 20 -660Z" fill="${c}"/>`;
  g += `<g stroke-width="3">${[-280, -230, -180].map(yy => [...Array(7)].map((_, i) => `<rect x="${-150 + i * 48 + (yy + 280) * .1}" y="${yy}" width="10" height="34" fill="#5a3a22" transform="rotate(90 ${-145 + i * 48} ${yy})"/>`).join('')).join('')}</g>`;
  g += [-420, -300, 300, 420].map(xx => `<path d="M${xx - 50} -200 L${xx - 30} -360 L${xx + 30} -360 L${xx + 50} -200Z" fill="${d}"/><path d="M${xx - 30} -360 L${xx - 14} -400 L${xx + 14} -400 L${xx + 30} -360Z" fill="${d}"/>`).join('');
  g += [...Array(9)].map((_, i) => `<path d="M${-470 + i * 115} -40 L${-470 + i * 115} -120 Q${-440 + i * 115} -150 ${-410 + i * 115} -120 L${-410 + i * 115} -40Z" fill="#3a2418"/>`).join('');
  g += `<g fill="#5a3a22" stroke-width="2">${[-500, -380, -260, 260, 380, 500].map(xx => [-80, -150].map(yy => `<rect x="${xx - 30}" y="${yy}" width="40" height="7"/>`).join('')).join('')}${[-460, -400, -340].map(yy => `<rect x="-150" y="${yy}" width="36" height="7"/><rect x="114" y="${yy}" width="36" height="7"/>`).join('')}</g>`;
  if (o.build) g += `<g stroke="#5a3a22" stroke-width="7" opacity=".95">${[-200, -60, 80, 200].map(xx => `<path d="M${xx} 0 L${xx + 10} -600"/>`).join('')}${[-150, -300, -450].map(yy => `<path d="M-220 ${yy} L220 ${yy}"/>`).join('')}</g>`;
  return g + `</g>`; }
function mudHouse18(x, y, w, h, c) { return `<g stroke="${INK}" stroke-width="4"><path d="M${x} ${y} L${x} ${y - h} L${x + w} ${y - h} L${x + w} ${y}Z" fill="${c || '#c08a58'}"/>${[...Array(Math.max(2, Math.floor(w / 40)))].map((_, i) => `<path d="M${x + 6 + i * 40} ${y - h} L${x + 10 + i * 40} ${y - h - 22} L${x + 28 + i * 40} ${y - h - 22} L${x + 32 + i * 40} ${y - h}Z" fill="${c || '#c08a58'}"/>`).join('')}<rect x="${x + w * .4}" y="${y - h * .5}" width="${w * .2}" height="${h * .5}" fill="#3a2418"/><rect x="${x + w * .15}" y="${y - h * .8}" width="14" height="18" fill="#3a2418"/>${toron(x + 10, y - h * .7, Math.floor(w / 60), 60, 24)}</g>`; }
function mudTown18(t, lt, o) { o = o || {}; const ang = o.angle || 'wide'; let g = sky13(o.dusk ? '#c8603a' : '#7ab4dc', o.dusk ? '#ffcc88' : '#f4e2b8');
  g += o.dusk ? `<circle cx="1500" cy="560" r="90" fill="#ffe8b0"/>` : `<circle cx="1550" cy="200" r="70" fill="#fff4cc"/>`;
  g += clouds13(t, 180, o.dusk ? '#ffc890' : '#f4ece0') + birds13(t, 6, 200, 7);
  if (ang === 'sky') { g += `<path d="M0 700 Q960 660 1920 700 L1920 1080 L0 1080Z" fill="#d8b07a"/>`;
    for (let i = 0; i < 22; i++) g += mudHouse18(i * 92 - 40, 720 + (i % 3) * 8, 80, 60 + (i * 37 % 50), ['#c08a58', '#b47e4e', '#cc9664'][i % 3]);
    g += mosque18(o.mx || 1000, 720, .55, o) + palm18(200, 760, .7, t) + palm18(1700, 760, .8, t);
    g += `<path d="M0 760 Q960 720 1920 760 L1920 1080 L0 1080Z" fill="#e0bc84"/>`; return g; }
  g += `<rect y="${ang === 'street' ? 820 : 760}" width="1920" height="400" fill="#d8b07a"/>`;
  if (ang === 'street') { g += mudHouse18(-40, 840, 380, 360) + mudHouse18(1560, 840, 400, 380, '#b47e4e') + mosque18(960, 820, .8, o);
    g += `<g opacity=".95">${GRP([['mal1', 420, 900, .42, { flip: true, pose: 'walk', walk: t * .5 }], ['minerW', 1480, 905, .4, {}], ['student', 1380, 910, .4, { flip: true }]])}</g>`; }
  else { for (let i = 0; i < 10; i++) g += mudHouse18(i * 200 - 60, 780, 170, 140 + (i * 41 % 80), ['#c08a58', '#b47e4e', '#cc9664'][i % 3]); g += mosque18(o.mx || 1100, 780, .7, o) + palm18(80, 800, 1, t) + palm18(1820, 800, 1.1, t); }
  return g; }
// the Mansa's audience hall: mud pillars, carpets, raised throne under a silk parasol with a golden bird (Ibn Battuta)
function hallMali18(t, lt, o) { o = o || {}; let g = `<rect width="1920" height="1080" fill="#7a4a2a"/><rect width="1920" height="820" fill="#a86a3a"/>`;
  g += [...Array(7)].map((_, i) => `<g stroke="${INK}" stroke-width="5"><rect x="${80 + i * 290}" y="120" width="70" height="700" fill="#8a5430"/>${toron(70 + i * 290, 300, 1, 0, 90)}${toron(70 + i * 290, 560, 1, 0, 90)}</g>`).join('');
  g += `<path d="M0 120 L1920 120 L1920 0 L0 0Z" fill="#5a3420"/>` + [...Array(20)].map((_, i) => `<rect x="${i * 100}" y="100" width="70" height="18" fill="#6a4a2a"/>`).join('');
  g += [...Array(6)].map((_, i) => `<g transform="translate(${160 + i * 320},${150 + Math.sin(t * 1.5 + i) * 3})" stroke="${INK}" stroke-width="3"><path d="M0 0 L0 40"/><path d="M-18 40 L18 40 L12 70 L-12 70Z" fill="${GOLD}"/><circle cx="0" cy="80" r="${18 + 3 * Math.sin(t * 8 + i)}" fill="#ffd27a" opacity=".6" stroke="none"/></g>`).join('');
  g += `<rect y="820" width="1920" height="260" fill="#7a3a22"/><path d="M500 1080 L760 820 L1160 820 L1420 1080Z" fill="#9a2a22" stroke="${INK}" stroke-width="5"/><path d="M560 1080 L790 840 L1130 840 L1360 1080" stroke="${GOLD}" stroke-width="8" fill="none"/>`;
  g += `<g stroke="${INK}" stroke-width="6"><path d="M720 820 L760 700 L1160 700 L1200 820Z" fill="#b8882a"/><path d="M780 700 L800 640 L1120 640 L1140 700Z" fill="#d8a83a"/></g>`;
  const px = 960; g += `<g stroke="${INK}" stroke-width="6"><rect x="${px - 6}" y="230" width="12" height="420" fill="#6a4a2a"/><path d="M${px - 260} 290 Q${px} 160 ${px + 260} 290 Z" fill="#1e5a46"/><path d="M${px - 260} 290 Q${px - 130} 310 ${px} 290 Q${px + 130} 310 ${px + 260} 290" stroke="${GOLD}" stroke-width="8" fill="none"/><g transform="translate(${px},176)"><path d="M-40 0 Q-10 -40 20 -10 L44 -20 L30 4 Q0 20 -40 0Z" fill="${GOLD}"/><circle cx="18" cy="-14" r="4" fill="${INK}"/></g></g>`;
  if (o.who !== false) g += Q(o.who || 'musa', px, 790, o.ks || .78, { pose: o.pose || 'sit', expr: o.expr || 'neutral', blink: t, rim: 'right', rimColor: '#ffe2a0' });
  if (o.guards !== false) g += GRP([['sold18', 380, 1000, .7, { spear: true, shield: '#9a2a22' }], ['sold18', 1540, 1000, .7, { spear: true, shield: '#9a2a22', flip: true }]]);
  return g; }
// ---------- gold fields (Bure) and the salt mine (Taghaza)
function calabash18(x, y, s, t, gold) { return `<g transform="translate(${x},${y}) scale(${s})" stroke="${INK}" stroke-width="5"><path d="M-90 0 Q-90 70 0 74 Q90 70 90 0Z" fill="#c8944a"/><ellipse cx="0" cy="0" rx="90" ry="22" fill="#6a8aa0"/><ellipse cx="${Math.sin(t * 3) * 20}" cy="2" rx="50" ry="10" fill="#8aa8bc" opacity=".7" stroke="none"/>${gold ? `<circle cx="10" cy="4" r="7" fill="${GOLD2}" stroke-width="2"/>` : ''}</g>`; }
function goldfield18(t, lt, o) { o = o || {}; let g = sky13('#8ab8dc', '#f4e4bc') + `<circle cx="1600" cy="180" r="70" fill="#fff4cc"/>` + clouds13(t, 160);
  g += `<path d="M0 520 Q500 460 1000 520 Q1500 580 1920 500 L1920 1080 L0 1080Z" fill="#a8783e"/>` + [100, 400, 1300, 1700].map((x, i) => `<g stroke="${INK}" stroke-width="5"><path d="M${x} 540 L${x + 10} 420" stroke="#5a3a22" stroke-width="10"/><circle cx="${x + 10}" cy="400" r="${80 + i * 10}" fill="#4a7a3a"/></g>`).join('');
  g += `<path d="M0 640 Q600 600 1200 650 Q1600 680 1920 640 L1920 720 Q1500 760 1000 720 Q500 690 0 730Z" fill="#6a9ab8" stroke="${INK}" stroke-width="4"/>` + [...Array(10)].map((_, i) => `<path d="M${(i * 210 + t * 24) % 2100 - 100} ${670 + (i % 3) * 14} q30 -6 60 0" stroke="#d8ecf8" stroke-width="3" fill="none"/>`).join('');
  g += `<rect y="740" width="1920" height="340" fill="#b8844a"/>` + [[260, 860], [760, 820], [1260, 880], [1700, 830]].map(p => `<ellipse cx="${p[0]}" cy="${p[1]}" rx="150" ry="44" fill="#5a3a22" stroke="${INK}" stroke-width="5"/><path d="M${p[0] - 200} ${p[1] - 10} Q${p[0] - 170} ${p[1] - 70} ${p[0] - 110} ${p[1] - 40}" fill="#8a5a32" stroke="${INK}" stroke-width="4"/>`).join('');
  if (o.people !== false) g += GRP([['miner', 260, 900, .62, { pose: 'carry', blink: t }], ['minerW', 760, 860, .58, { pose: 'hold', blink: t + 1 }], ['miner', 1260, 920, .6, { pose: 'pour', flip: true, blink: t + 2 }], ['minerW', 1700, 870, .58, { flip: true, pose: 'hold', blink: t + 3 }]]) + calabash18(820, 800, .7, t, true) + calabash18(1640, 810, .7, t, true);
  return g; }
function flake18(t, lt) { let g = goldfield18(t, lt, { people: false }) + `<rect width="1920" height="1080" fill="#1a0e06" opacity=".25"/>`;
  g += Q('miner', 1300, 1700, 2.2, { expr: lt > 1.5 ? 'happy' : 'tired', blink: t, flip: true, dirt: true });
  g += calabash18(760, 860, 3.2, t, false) + `<g transform="translate(780,876)"><circle r="${lt > 1.2 ? 10 : 0}" fill="${GOLD2}" stroke="${INK}" stroke-width="3"/></g>` + (lt > 1.2 ? glint18(784, 870, 46, t, 0) : '');
  return g; }
function saltmine18(t, lt, o) { o = o || {}; let g = dunes18(t, { sunX: 1600, sunY: 220 });
  g += `<path d="M300 900 L360 760 L1500 760 L1560 900Z" fill="#c8b08a" stroke="${INK}" stroke-width="5"/><path d="M400 900 L440 800 L1400 800 L1440 900Z" fill="#a89070"/>`;
  for (let i = 0; i < 9; i++) g += `<g stroke="${INK}" stroke-width="4"><rect x="${520 + i * 96}" y="${820 - (i % 3) * 40}" width="80" height="40" fill="#f2f0ea"/><path d="M${520 + i * 96} ${830 - (i % 3) * 40} L${600 + i * 96} ${830 - (i % 3) * 40}" stroke="#c8c4bc" stroke-width="3"/></g>`;
  g += [...Array(6)].map((_, i) => `<path d="M${380 + i * 200} 760 L${380 + i * 200} 700 L${470 + i * 200} 700 L${470 + i * 200} 760Z" fill="#9a7a5a" stroke="${INK}" stroke-width="4"/>`).join('');
  g += camel18(1600, 1020, .8, t, { flip: true, blanket: '#3a5aa8' }) + `<g stroke="${INK}" stroke-width="4">${[0, 1].map(j => `<rect x="${1480 + j * 150}" y="${780}" width="110" height="46" fill="#f2f0ea"/>`).join('')}</g>`;
  g += GRP([['saltM', 300, 1050, .6, { pose: 'carry', blink: t }], ['saltM', 1000, 1060, .62, { pose: 'hold', blink: t + 1, flip: true }]]) + `<rect x="230" y="760" width="140" height="56" fill="#f2f0ea" stroke="${INK}" stroke-width="4"/>`;
  return g; }
// trade scene: a slab of salt for a little bag of gold
function trade18(t, lt) { let g = market18(t, lt) + `<rect width="1920" height="1080" fill="#8a5a2a" opacity=".2"/>`;
  g += Q('saltM', 520, 1500, 1.6, { pose: 'hold', blink: t, expr: 'smile' }) + Q('mal1', 1400, 1500, 1.6, { pose: 'hold', blink: t + 1, flip: true, expr: 'smile' });
  const k = E(prog(lt, .4, 1.6));
  g += `<g transform="translate(${lerp(760, 1080, k)},700)"><rect x="-120" y="-50" width="240" height="100" fill="#f2f0ea" stroke="${INK}" stroke-width="6"/></g>` + goldBag18(lerp(1160, 800, k), 690, 1, t, true) + glint18(lerp(1160, 800, k), 660, 30, t, 1);
  return g; }
// ---------- the Atlantic: pirogues (dugout boats)
function pirogue18(x, y, s, t, o) { o = o || {}; const b = Math.sin(t * 1.6 + x * .01) * 5;
  let g = `<g transform="translate(${x},${y + b}) scale(${s})" stroke="${INK}" stroke-width="6"><path d="M-260 -20 Q-200 40 0 44 Q200 40 270 -26 L250 -10 Q0 10 -240 -6Z" fill="#7a4a2a"/><path d="M-250 -10 Q0 14 260 -18" stroke="${o.band || GOLD}" stroke-width="8" fill="none"/>`;
  if (o.sail !== false) g += `<path d="M0 0 L0 -300" stroke-width="8"/><path d="M4 -290 Q120 -200 110 -40 L4 -40Z" fill="#f2ead8"/>`;
  g += [...Array(6)].map((_, i) => `<circle cx="${-180 + i * 70}" cy="-40" r="18" fill="#3a2418"/><path d="M${-180 + i * 70} -24 L${-200 + i * 70 + Math.sin(t * 3 + i) * 10} 40" stroke-width="5"/>`).join('');
  return g + (o.cargo ? `<g>${[0, 1, 2].map(i => `<rect x="${60 + i * 50}" y="-60" width="44" height="34" fill="#a87a4a"/>`).join('')}</g>` : '') + `</g>`; }
function sea18(t, lt, o) { o = o || {}; const n = o.night; let g = sky13(n ? '#0e1630' : (o.storm ? '#4a5a6a' : '#6aa8d8'), n ? '#3a4a6a' : (o.storm ? '#8a9aa8' : '#f4e2c0'));
  if (!n && !o.storm) g += `<circle cx="${o.sunX || 1500}" cy="${o.sunY || 360}" r="80" fill="#fff4cc"/>` + clouds13(t, 200);
  if (o.storm) g += clouds13(t, 160, '#5a6a78') + clouds13(t * 1.3, 300, '#4a5a68');
  g += birds13(t, o.storm ? 0 : 5, 220, 4);
  g += `<rect y="${o.hor || 560}" width="1920" height="${1080 - (o.hor || 560)}" fill="${n ? '#1a2a4a' : '#2a6a9a'}"/>`;
  for (let i = 0; i < 30; i++) { const y = (o.hor || 560) + 20 + (i % 10) * 52, x = (i * 230 + t * (30 + (i % 4) * 10)) % 2200 - 140; g += `<path d="M${x} ${y} q40 -16 80 0 q40 16 80 0" stroke="${n ? '#4a6a9a' : '#9ad0f0'}" stroke-width="${3 + (i % 3)}" fill="none" opacity=".7"/>`; }
  if (o.beach) g += `<path d="M0 860 Q500 800 1000 860 Q1500 920 1920 840 L1920 1080 L0 1080Z" fill="#e8d0a0" stroke="${INK}" stroke-width="5"/><path d="M0 860 Q500 800 1000 860 Q1500 920 1920 840" stroke="#f4f8fb" stroke-width="10" fill="none" opacity="${.6 + .3 * Math.sin(t * 2)}"/>` + palm18(140, 900, 1.1, t) + palm18(1800, 880, 1, t);
  return g; }
// the "river in the sea": a swirling current
function current18(t, lt) { let g = sea18(t, lt, { storm: 1, hor: 360 });
  for (let i = 0; i < 7; i++) { const r = 80 + i * 70, a0 = t * (1.2 - i * .1); g += `<path d="M${960 + Math.cos(a0) * r} ${720 + Math.sin(a0) * r * .45} A${r} ${r * .45} 0 1 1 ${960 + Math.cos(a0 + 4.4) * r} ${720 + Math.sin(a0 + 4.4) * r * .45}" stroke="#d8f0ff" stroke-width="${10 - i}" fill="none" opacity=".7"/>`; }
  for (let i = 0; i < 3; i++) { const an = t * .9 + i * 2.1, r = 260 + i * 60; g += pirogue18(960 + Math.cos(an) * r, 720 + Math.sin(an) * r * .45, .35, t, { sail: true }); }
  return g; }
// ---------- scribe at a desk (al-Umari, Ibn Khaldun)
function scribe18(t, lt, o) { o = o || {}; let g = `<rect width="1920" height="1080" fill="#3a2a1e"/><rect y="0" width="1920" height="760" fill="#5a3e28"/>`;
  g += `<g stroke="${INK}" stroke-width="6"><path d="M200 120 L200 560 Q340 400 480 560 L480 120Z" fill="#2a3a5a"/><path d="M200 560 Q340 400 480 560" stroke="#c8a878" stroke-width="10" fill="none"/>${[0, 1, 2, 3, 4].map(i => `<rect x="${1300 + i * 90}" y="260" width="70" height="${180 + (i % 2) * 40}" fill="${['#8a2a22', '#2a5a46', '#7a5a2a', '#3a4a7a', '#6a2a4a'][i]}"/>`).join('')}<rect x="1260" y="460" width="520" height="20" fill="#7a5a3a"/></g>`;
  g += `<rect y="760" width="1920" height="320" fill="#4a3020"/><g stroke="${INK}" stroke-width="6"><rect x="300" y="740" width="1100" height="50" fill="#7a5232"/><path d="M500 730 L900 700 L940 740 L520 750Z" fill="#efe0bc"/></g>`;
  const k = prog(lt, .3, 2.6); g += [0, 1, 2, 3].map(i => `<path d="M${540 + i * 6} ${722 - i * 8} L${540 + i * 6 + 340 * clamp(k * 1.6 - i * .3)} ${716 - i * 8 - 20 * clamp(k * 1.6 - i * .3)}" stroke="#3a2418" stroke-width="3"/>`).join('');
  const fl = 1 + .1 * Math.sin(t * 13); g += `<rect x="1060" y="640" width="24" height="100" fill="#e8e0c8" stroke="${INK}" stroke-width="4"/><ellipse cx="1072" cy="626" rx="${11 * fl}" ry="${22 * fl}" fill="#ffb040"/><circle cx="1072" cy="630" r="${200 * fl}" fill="#ffc860" opacity=".14"/>`;
  g += Q(o.who || 'writer', 1460, 1500, 1.35, { expr: o.expr || 'neutral', blink: t, flip: true, pose: 'point' });
  if (o.label) g += txt18(800, 200, o.label, 64, GOLD2);
  return g; }
// ---------- Cairo: the citadel from below, the sultan's hall
function citadel18(t, lt) { let g = sky13('#6aa8d8', '#f4e2c0') + clouds13(t, 160) + birds13(t, 6, 160, 9) + `<circle cx="300" cy="200" r="70" fill="#fff4cc"/>`;
  g += `<path d="M0 1080 L0 700 Q400 520 900 560 Q1400 600 1920 640 L1920 1080Z" fill="#b8925a" stroke="${INK}" stroke-width="5"/><path d="M300 660 L1700 620 L1700 360 L300 380Z" fill="#d8bc8a" stroke="${INK}" stroke-width="6"/>`;
  g += [...Array(28)].map((_, i) => `<rect x="${300 + i * 50}" y="${380 - i * .7 - 30}" width="32" height="30" fill="#d8bc8a" stroke="${INK}" stroke-width="4"/>`).join('');
  g += [380, 900, 1620].map(x => `<g stroke="${INK}" stroke-width="6"><rect x="${x - 70}" y="300" width="140" height="360" fill="#ccb07e"/>${[...Array(4)].map((_, i) => `<rect x="${x - 70 + i * 40}" y="276" width="26" height="26" fill="#ccb07e"/>`).join('')}</g>`).join('');
  g += dome18(1200, 380, 90, '#7aa86a') + minaret18(1040, 360, 220, 1) + minaret18(1360, 360, 220, 1);
  g += `<path d="M820 660 L820 520 Q900 440 980 520 L980 660Z" fill="#3a2418" stroke="${INK}" stroke-width="6"/>` + banner13(700, 220, 200, '#c8962a', t) + banner13(1500, 220, 200, '#c8962a', t);
  return g; }
function hallCairo18(t, lt, o) { o = o || {}; let g = `<rect width="1920" height="1080" fill="#6a4a3a"/><rect width="1920" height="820" fill="#c8a878"/>`;
  g += [...Array(6)].map((_, i) => `<g stroke="${INK}" stroke-width="5"><path d="M${i * 340 - 60} 820 L${i * 340 - 60} 360 Q${i * 340 + 110} 160 ${i * 340 + 280} 360 L${i * 340 + 280} 820" fill="none" stroke-width="10"/><path d="M${i * 340 - 60} 360 Q${i * 340 + 110} 160 ${i * 340 + 280} 360" stroke="#2a5a8a" stroke-width="16" fill="none" stroke-dasharray="26 18"/><rect x="${i * 340 - 76}" y="300" width="32" height="520" fill="#a8885a"/></g>`).join('');
  g += [...Array(5)].map((_, i) => `<g transform="translate(${290 + i * 340},${120 + Math.sin(t * 1.4 + i) * 3})" stroke="${INK}" stroke-width="3"><path d="M0 0 L0 60"/><path d="M-30 60 L30 60 L22 110 Q0 126 -22 110Z" fill="#2a7a8a" opacity=".9"/><circle cx="0" cy="96" r="${24 + 3 * Math.sin(t * 7 + i)}" fill="#ffd27a" opacity=".5" stroke="none"/></g>`).join('');
  g += `<rect y="820" width="1920" height="260" fill="#8a5a3a"/><path d="M560 1080 L800 820 L1120 820 L1360 1080Z" fill="#2a4a7a" stroke="${INK}" stroke-width="5"/>`;
  g += `<g stroke="${INK}" stroke-width="6"><path d="M700 820 L740 720 L1180 720 L1220 820Z" fill="#a8885a"/><rect x="820" y="460" width="280" height="270" rx="20" fill="#c8962a"/><rect x="850" y="490" width="220" height="210" rx="14" fill="#7a1e22"/></g>`;
  if (o.sultan !== false) g += Q('sultanN', o.sx || 960, 800, .74, { pose: o.spose || 'sit', expr: o.sexpr || 'neutral', blink: t });
  if (o.guards !== false) g += GRP([['emir18', 300, 1020, .66, { expr: o.gexpr }], ['cai1', 480, 1030, .62, { expr: o.gexpr }], ['emir18', 1480, 1030, .64, { flip: true, expr: o.gexpr }], ['cai2', 1640, 1020, .62, { flip: true, expr: o.gexpr }]]);
  return g; }
// Malian camp at the pyramids (night) / crossing the Nile
function camp18(t, lt, o) { o = o || {}; let g = dunes18(t, { night: 1 }) + pyramids18(1300, 700, 2.2, '#8a7a8a');
  g += [...Array(6)].map((_, i) => `<g stroke="${INK}" stroke-width="5"><path d="M${120 + i * 300} 900 L${220 + i * 300} 760 L${320 + i * 300} 900Z" fill="${['#e8dcc0', '#c86a3a', '#e8dcc0', '#3a5aa8', '#e8dcc0', '#9a2a22'][i]}"/><path d="M${220 + i * 300} 760 L${220 + i * 300} 730" stroke-width="4"/></g>`).join('');
  const fl = 1 + .1 * Math.sin(t * 12); g += `<circle cx="960" cy="960" r="${260 * fl}" fill="#ffb050" opacity=".18"/><path d="M920 990 Q960 ${880 - 20 * fl} 1000 990Z" fill="#ffb040" stroke="${INK}" stroke-width="4"/>`;
  g += GRP([['griot', 760, 1060, .6, { pose: 'carry', blink: t, expr: 'happy' }], ['sv2', 1160, 1060, .58, { flip: true, blink: t + 1 }], ['sold18', 1320, 1070, .6, { flip: true, spear: true }]]);
  return g; }
function nile18(t, lt) { let g = cairo18(t, lt, { tod: 'day', caravan: false }) + `<rect y="700" width="1920" height="380" fill="#4a7a9a"/>` + [...Array(14)].map((_, i) => `<path d="M${(i * 170 + t * 30) % 2100 - 100} ${740 + (i % 5) * 60} q30 -8 60 0" stroke="#d8ecf8" stroke-width="4" fill="none"/>`).join('');
  for (let i = 0; i < 3; i++) g += `<g transform="translate(${lerp(-200, 2100, ((lt * .05 + i * .33) % 1))},${820 + i * 80})">${ship13(0, 0, .5 + i * .1, t + i)}</g>`;
  return g; }
// Mecca at night: the Kaaba seen from far, pilgrims in white (no faces in close-up)
function mecca18(t, lt) { let g = sky13('#0e1028', '#2a2a4a') + [...Array(50)].map((_, i) => `<circle cx="${hash(i) * 1920}" cy="${hash(i * 3) * 400}" r="${1 + hash(i * 7) * 2}" fill="#fff" opacity=".7"/>`).join('');
  g += `<path d="M0 520 Q400 440 800 500 Q1200 420 1920 500 L1920 700 L0 700Z" fill="#2a2a3a"/>` + [...Array(14)].map((_, i) => `<rect x="${i * 140}" y="${560 - (i * 31 % 50)}" width="110" height="${140 + (i * 31 % 50)}" fill="#3a3a4a" stroke="${INK}" stroke-width="3"/>`).join('');
  g += `<rect y="680" width="1920" height="400" fill="#c8c0b0"/><ellipse cx="960" cy="860" rx="820" ry="200" fill="#d8d2c4" stroke="${INK}" stroke-width="4"/>`;
  g += `<g stroke="${INK}" stroke-width="6"><path d="M860 860 L860 650 L1060 650 L1060 860Z" fill="#141414"/><path d="M1060 650 L1130 680 L1130 870 L1060 860Z" fill="#0a0a0a"/><rect x="860" y="700" width="200" height="16" fill="${GOLD}" stroke-width="2"/><path d="M1060 704 L1130 732 L1130 748 L1060 718Z" fill="#b8882a" stroke-width="2"/></g>`;
  for (let i = 0; i < 80; i++) { const an = t * .25 + i * .0785, r = 300 + (i % 4) * 90; const x = 960 + Math.cos(an) * r, y = 860 + Math.sin(an) * r * .25; g += `<g transform="translate(${x},${y}) scale(.5)"><ellipse cx="0" cy="-24" rx="18" ry="34" fill="#f8f6f0" stroke="${INK}" stroke-width="3"/><circle cx="0" cy="-66" r="13" fill="#7a5a3a" stroke="${INK}" stroke-width="3"/></g>`; }
  return g + `<circle cx="960" cy="700" r="500" fill="#ffe8b0" opacity=".08"/>`; }
// ---------- Majorca map workshop + the Catalan Atlas (our own painted version)
function atlas18(t, lt, o) { o = o || {}; let g = `<rect x="-20" y="-20" width="1960" height="1120" fill="#e8d8b0"/>`;
  g += `<g opacity=".7" stroke="#8a6a3a" stroke-width="2">${[...Array(16)].map((_, i) => `<path d="M960 540 L${960 + Math.cos(i * Math.PI / 8) * 1400} ${540 + Math.sin(i * Math.PI / 8) * 1400}"/>`).join('')}</g>`;
  g += `<path d="M0 0 L1920 0 L1920 300 Q1500 330 1300 280 Q1100 240 900 300 Q600 380 300 300 Q100 260 0 300Z" fill="#c8b890" opacity=".6"/>`;
  g += `<path d="M120 380 Q600 300 1200 360 Q1700 400 1800 600 Q1820 900 1500 1080 L200 1080 Q60 800 120 380Z" fill="#e0c890" stroke="#6a4a2a" stroke-width="5"/>`;
  g += `<g stroke="#6a4a2a" stroke-width="3" fill="#8a6a3a">${[[400, 600], [700, 700], [1300, 650], [1550, 760]].map(p => `<path d="M${p[0] - 40} ${p[1]} L${p[0]} ${p[1] - 50} L${p[0] + 40} ${p[1]}Z"/>`).join('')}</g>`;
  g += `<path d="M200 820 Q700 760 1200 830 Q1500 870 1700 820" stroke="#4a8ac8" stroke-width="12" fill="none" opacity=".7"/>`;
  g += `<g stroke="${INK}" stroke-width="4"><path d="M300 560 L300 470 L340 430 L380 470 L380 560Z" fill="#d8a83a"/><path d="M1600 540 L1600 450 L1640 410 L1680 450 L1680 540Z" fill="#c84a3a"/></g>`;
  g += `<g transform="translate(960,${640 + Math.sin(t) * 2}) scale(1.1)"><g stroke="${INK}" stroke-width="5"><rect x="-90" y="-20" width="180" height="140" fill="#b8302a"/><rect x="-110" y="-30" width="220" height="20" fill="${GOLD}"/></g>` +
    Q('musa', 0, 140, .48, { pose: 'hold', expr: 'smile', noShadow: true, flip: true }) + `<g transform="translate(-118,-40)"><circle r="34" fill="${GOLD}" stroke="${INK}" stroke-width="5"/><circle cx="-8" cy="-8" r="10" fill="${GOLD2}"/></g>${glint18(-118, -40, 40, t, 2)}</g>`;
  g += `<g opacity="${o.lab === false ? 0 : prog(lt, .6, 1.2)}"><path d="M1160 460 L1560 460 L1560 600 L1160 600Z" fill="#efe2c0" stroke="#6a4a2a" stroke-width="4"/>${[0, 1, 2, 3].map(i => `<path d="M1190 ${494 + i * 28} L${1400 + (i % 2) * 120} ${494 + i * 28}" stroke="#3a2a1a" stroke-width="4"/>`).join('')}</g>`;
  return g; }
function workshop18(t, lt) { let g = `<rect width="1920" height="1080" fill="#4a3426"/><rect width="1920" height="760" fill="#6a4a32"/>`;
  g += `<g stroke="${INK}" stroke-width="6"><rect x="160" y="140" width="380" height="440" fill="#9ac8e8"/><path d="M350 140 L350 580 M160 360 L540 360" stroke-width="10"/><path d="M180 520 Q280 480 380 520 L520 500 L520 580 L180 580Z" fill="#2a6a9a"/><path d="M300 470 L300 400 L360 470Z" fill="#f2ead8"/></g>`;
  g += `<rect y="760" width="1920" height="320" fill="#3a2618"/><g transform="translate(1080,820) scale(.42) skewX(-14)" stroke="${INK}" stroke-width="8"><rect x="-960" y="-540" width="1920" height="1080" fill="#e8d8b0"/></g>`;
  g += `<g transform="translate(1080,820) scale(.42) skewX(-14) translate(-960,-540)">${atlas18(t, 9, { lab: false })}</g>`;
  g += Q('cartog', 520, 1300, 1.25, { pose: 'point', expr: 'happy', blink: t }) + Q('euroM', 1660, 1320, 1.2, { flip: true, expr: 'shock', blink: t + 1 });
  return g; }
function caravel18(x, y, s, t) { const b = Math.sin(t * 1.4 + x) * 4; return `<g transform="translate(${x},${y + b}) scale(${s})" stroke="${INK}" stroke-width="6"><path d="M-220 -20 Q-150 60 150 54 L240 -40 L190 -20Z" fill="#8a5a32"/><path d="M-60 40 L-60 -300 M80 40 L80 -240" stroke-width="8"/><path d="M-60 -290 L60 -150 L-60 -110Z" fill="#f2ead8"/><path d="M80 -230 L180 -110 L80 -90Z" fill="#f2ead8"/><path d="M-50 -250 L-10 -190" stroke="#b8302a" stroke-width="10"/></g>`; }
// ---------- modern cards
function phone18(t, lt) { let g = `<rect width="1920" height="1080" fill="#1a1c24"/><circle cx="960" cy="540" r="700" fill="#2a3a5a" opacity=".5"/>`;
  g += `<g stroke="${INK}" stroke-width="10"><rect x="700" y="80" width="520" height="940" rx="60" fill="#0e0e12"/><rect x="730" y="150" width="460" height="800" rx="20" fill="#f4f4f8"/></g>`;
  g += `<rect x="750" y="190" width="420" height="60" rx="10" fill="#d8dce4"/><rect x="750" y="280" width="420" height="260" rx="10" fill="#c8a040"/>` + Q('musa', 960, 690, .55, { expr: 'smile', noShadow: true }).replace(/^/, '') ;
  g += `<rect x="730" y="560" width="460" height="390" fill="#f4f4f8"/>` + `<text x="960" y="650" text-anchor="middle" font-family="Arial,sans-serif" font-weight="900" font-size="74" fill="#c8202a">$400 BILLION?</text>` + [0, 1, 2, 3].map(i => `<rect x="760" y="${700 + i * 50}" width="${400 - (i % 2) * 80}" height="22" rx="8" fill="#c8ccd4"/>`).join('');
  return g + `<rect x="730" y="150" width="460" height="${130 + 150 * (1 - E(prog(lt, 0, .8)))}" fill="#f4f4f8" opacity="0"/>`; }
function billScale18(t, lt) { const w = Math.sin(t * 2.2) * 8; let g = `<rect width="1920" height="1080" fill="#1a1620"/><circle cx="960" cy="400" r="600" fill="#5a4a3a" opacity=".35"/>`;
  g += `<g stroke="${INK}" stroke-width="7"><rect x="944" y="260" width="32" height="600" fill="#b8882a"/><path d="M820 880 L1100 880 L1060 840 L860 840Z" fill="#a87a2a"/></g>`;
  const rad = w * Math.PI / 180, lx = 960 - 480 * Math.cos(rad), ly = 260 - 480 * Math.sin(rad), rx = 960 + 480 * Math.cos(rad), ry = 260 + 480 * Math.sin(rad);
  g += `<path d="M${lx} ${ly} L${rx} ${ry}" stroke="${GOLD}" stroke-width="16"/>`;
  g += `<g stroke="${INK}" stroke-width="5"><path d="M${lx - 160} ${ly + 230} Q${lx} ${ly + 300} ${lx + 160} ${ly + 230}Z" fill="#c8962a"/><path d="M${rx - 160} ${ry + 230} Q${rx} ${ry + 300} ${rx + 160} ${ry + 230}Z" fill="#c8962a"/><path d="M${lx} ${ly} L${lx - 150} ${ly + 230} M${lx} ${ly} L${lx + 150} ${ly + 230} M${rx} ${ry} L${rx - 150} ${ry + 230} M${rx} ${ry} L${rx + 150} ${ry + 230}" stroke-width="4"/></g>`;
  g += Q('modern', lx, ly + 230, .42, { expr: 'worried', blink: t, noShadow: true }) + Q('musa', rx, ry + 230, .42, { expr: 'smile', blink: t, noShadow: true, flip: true });
  g += `<g transform="translate(960,160)">${txt18(0, 0, '?', 140, GOLD2)}</g>`;
  return g; }
function endCard18(t, lt, next) { return mudTown18(t, lt, { angle: 'sky', dusk: 1 }) + endCard13(lt, next); }
