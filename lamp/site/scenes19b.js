// EP19 full-episode set: Rome 211 (Geta), Dutch navy (keelhauling), Persia 401 BC (the boats), Rome 80 BC (the sack),
// England 1606 (Guy Fawkes), Ottoman kafes 1595-1687, ending. No gore anywhere: places, people's faces, objects.
// ---------- hats + cast
Object.assign(HATS, {
  brim19: (o) => (o.beard ? BEARD(o.beardCol || '#6a3a1a') : '') + `<path d="M-150 -46 Q0 -86 150 -46 Q160 -30 140 -26 Q0 -60 -140 -26 Q-160 -30 -150 -46Z" fill="${o.hatCol || '#1e1a1a'}"/><path d="M-80 -54 L-70 -170 Q0 -186 70 -170 L80 -54 Q0 -72 -80 -54Z" fill="${o.hatCol || '#1e1a1a'}"/><path d="M-78 -76 Q0 -94 78 -76" stroke="${o.band || '#8a6a3a'}" stroke-width="10" fill="none"/>`,
  hopl19: (o) => `<path d="M-100 40 Q-110 -150 0 -152 Q110 -150 100 40 L70 50 L60 -10 Q40 -30 20 -10 L14 60 L-14 60 L-20 -10 Q-40 -30 -60 -10 L-70 50Z" fill="#b8883a"/><path d="M-10 -150 Q-20 -250 60 -250 Q140 -240 150 -150 Q90 -200 -10 -150Z" fill="${o.crest || '#a8201a'}"/>`,
  veil19: (o) => `<path d="M-120 80 Q-140 -160 0 -160 Q140 -160 120 80 L100 60 Q100 -90 0 -96 Q-100 -90 -100 60Z" fill="${o.veilCol || '#3a2a4a'}"/><path d="M-70 -110 L-60 -170 L-30 -140 L0 -190 L30 -140 L60 -170 L70 -110 Q0 -124 -70 -110Z" fill="${GOLD}"/><circle cx="0" cy="-130" r="10" fill="#2a6ab8"/>`,
  knit19: (o) => (o.beard ? BEARD(o.beardCol || '#6a4a2a') : '') + `<path d="M-96 -40 Q-100 -150 0 -160 Q100 -150 96 -40 Q0 -64 -96 -40Z" fill="${o.capCol || '#8a2a22'}"/><path d="M-98 -44 Q0 -70 98 -44 L98 -26 Q0 -52 -98 -26Z" fill="#5a1a14"/>`,
  morion19: (o) => (o.beard ? BEARD(o.beardCol || '#4a3a2a') : '') + `<path d="M-150 -40 Q-120 -10 0 -30 Q120 -10 150 -40 Q100 -60 80 -60 Q70 -170 0 -176 Q-70 -170 -80 -60 Q-100 -60 -150 -40Z" fill="#a8aab0"/><path d="M-10 -176 Q0 -220 10 -176" stroke-width="10" fill="#a8aab0"/>`,
  tiaraP: (o) => BEARD(o.beardCol || '#1a1210') + `<path d="M-80 -60 L-74 -190 L74 -190 L80 -60 Q0 -78 -80 -60Z" fill="${GOLD}"/>${[-44, 0, 44].map(x => `<path d="M${x - 16} -190 L${x} -226 L${x + 16} -190Z" fill="${GOLD}"/>`).join('')}<path d="M-80 -110 Q0 -130 80 -110" stroke="#b8302a" stroke-width="10" fill="none"/>`,
});
const SKR = { skin0: '#c09a72', skin1: '#dab48a', skin2: '#eac49a' }, SKE = { skin0: '#d8b090', skin1: '#ecc8a8', skin2: '#f6d8bc' }, SKP = { skin0: '#a8805a', skin1: '#c49a70', skin2: '#d4ac82' };
const PURP19 = ['#4a1e5a', '#62287a', '#7e3a96'];
Object.assign(CAST, {
  // Rome 211
  sev19: { toga: true, togaStripe: '#62287a', hat: 'laurel', hairStyle: 'curly', beard: true, beardCol: '#c8c4bc', cloak: '#4a1e5a', look: LK('#d8d0bc', '#ece6d6', '#f6f2e8', '#ece6d6', '#ece6d6', Object.assign({ hair: '#c8c4bc', shoes: '#4a2a1a' }, SKP)) },
  car19: { roman: true, hairStyle: 'curly', beard: true, beardCol: '#2a1c14', armor: '#c8a040', cloak: '#8a1e1a', belt: '#5a3a22', look: LK('#8a2a22', '#a8382c', '#c04a38', '#cfae86', '#a8382c', Object.assign({ hair: '#2a1c14', shoes: '#6a4428' }, SKR)) },
  geta19: { toga: true, togaStripe: '#62287a', hairStyle: 'curly', beard: true, beardCol: '#5a3a22', look: LK('#d8d0bc', '#ece6d6', '#f6f2e8', '#ece6d6', '#ece6d6', Object.assign({ hair: '#4a3020', shoes: '#4a2a1a' }, SKR)) },
  julia19: { dress: true, hairStyle: 'bun', look: LK(PURP19[0], PURP19[1], PURP19[2], PURP19[1], GOLD, Object.assign({ hair: '#1a1210' }, SKP)) },
  dio19: { toga: true, hairStyle: 'thin', beard: true, beardCol: '#9a948a', look: LK('#c8bca4', '#e0d6c0', '#f2ead8', '#e0d6c0', '#e0d6c0', Object.assign({ hair: '#9a948a' }, SKR)) },
  // Dutch navy 1600s
  dsl1: { hat: 'knit19', capCol: '#8a2a22', hairStyle: 'none', beard: true, beardCol: '#a8783a', look: LK('#4a5a6a', '#5e7084', '#788aa0', '#8a7a5a', '#e8e0cc', Object.assign({ shoes: '#3a2a1a' }, SKE)) },
  dsl2: { hat: 'knit19', capCol: '#2a4a6a', hairStyle: 'none', look: LK('#7a6a4a', '#94805a', '#ae9870', '#4a4a5a', '#e8e0cc', Object.assign({ shoes: '#3a2a1a' }, SKE)) },
  dsl3: { hat: 'knit19', capCol: '#4a4a3a', hairStyle: 'none', beard: true, beardCol: '#3a2a1a', look: LK('#3a3a3a', '#4e4e4e', '#666', '#7a6a4a', '#e8e0cc', Object.assign({ shoes: '#3a2a1a' }, SKE)) },
  doff: { hat: 'brim19', hairStyle: 'long', mustache: true, beard: true, beardCol: '#5a3a1a', look: LK('#1a1a1e', '#2a2a30', '#3a3a44', '#1a1a1e', '#f2f2f2', Object.assign({ hair: '#5a3a1a', shoes: '#0a0a0a' }, SKE)), belt: '#e8701a' },
  // Persia 401 BC
  art19: { toga: true, hat: 'tiaraP', hairStyle: 'curly', beard: true, beardCol: '#1a1210', cloak: '#5a1a5a', look: LK('#7a5a1e', '#946e2a', '#ae863a', '#5a2a22', GOLD, Object.assign({ hair: '#1a1210' }, SKP)) },
  cyr19: { hat: 'tiara', hairStyle: 'curly', beard: true, beardCol: '#2a1c14', cloak: '#8a1e1a', armor: '#c8a040', look: LK('#8a1e22', '#a42a2e', '#be3a3e', '#5a2a22', GOLD, Object.assign({ hair: '#2a1c14' }, SKP)) },
  mith19: { hat: 'furhat', hairStyle: 'none', beard: true, beardCol: '#2a1c14', look: LK('#2a5a6a', '#367484', '#468e9e', '#7a5a2a', '#c8a040', SKP) },
  hop19: { roman: true, hat: 'hopl19', hairStyle: 'none', armor: '#b8883a', shield: '#a8301a', belt: '#5a3a22', look: LK('#a8301a', '#c03a24', '#d04a34', '#cfae86', '#c03a24', Object.assign({ shoes: '#6a4428' }, SKR)) },
  plut19: { toga: true, hairStyle: 'curly', beard: true, beardCol: '#a8a49c', look: LK('#c8bca4', '#e0d6c0', '#f2ead8', '#e0d6c0', '#e0d6c0', Object.assign({ hair: '#a8a49c' }, SKR)) },
  ctes19: { toga: true, hairStyle: 'curly', beard: true, beardCol: '#5a3a22', look: LK('#2a4a6a', '#3a5e84', '#4a76a0', '#3a5e84', '#e0d6c0', Object.assign({ hair: '#5a3a22' }, SKR)) },
  // Rome 80 BC
  cic19: { toga: true, togaStripe: '#9a2a22', hairStyle: 'tuft', look: LK('#d8d0bc', '#ece6d6', '#f6f2e8', '#ece6d6', '#ece6d6', Object.assign({ hair: '#5a3a22', shoes: '#4a2a1a' }, SKR)) },
  cicO: { toga: true, togaStripe: '#9a2a22', hairStyle: 'thin', look: LK('#d8d0bc', '#ece6d6', '#f6f2e8', '#ece6d6', '#ece6d6', Object.assign({ hair: '#9a948a', shoes: '#4a2a1a' }, SKR)) },
  rosc19: { roman: true, hairStyle: 'curly', beard: true, beardCol: '#4a3020', belt: '#3a2a1a', look: LK('#7a6e5a', '#8a7e6a', '#9a8e7a', '#c8a07a', '#8a7e6a', Object.assign({ hair: '#4a3020', shoes: '#4a2a1a' }, SKR)) },
  chry19: { toga: true, togaStripe: GOLD, hairStyle: 'curly', cloak: '#1e5a46', look: LK('#c8a85a', '#e0c070', '#f0d488', '#e0c070', GOLD, Object.assign({ hair: '#1a1210', shoes: GOLD }, SKR)) },
  off19: { toga: true, togaStripe: '#6a2a5a', hairStyle: 'thin', look: LK('#d8d0bc', '#ece6d6', '#f6f2e8', '#ece6d6', '#ece6d6', Object.assign({ hair: '#4a3a2a', shoes: '#4a2a1a' }, SKR)) },
  // England
  edw19: { toga: true, hat: 'crown', hairStyle: 'long', beard: true, beardCol: '#c8a878', cloak: '#8a1e1a', look: LK('#1e2a6a', '#2a3a8a', '#3a4ea8', '#1e2a6a', GOLD, Object.assign({ hair: '#c8a878', shoes: '#3a2a1a' }, SKE)) },
  wal19: { roman: true, hairStyle: 'long', beard: true, beardCol: '#8a5a2a', belt: '#3a2a1a', look: LK('#2a4a8a', '#3a5ea8', '#4a76c0', '#5a4a3a', '#3a5ea8', Object.assign({ hair: '#8a5a2a', shoes: '#3a2a1a' }, SKE)) },
  fawkes19: { hat: 'brim19', hairStyle: 'long', mustache: true, beard: true, beardCol: '#a8582a', cloak: '#2a2a30', look: LK('#3a3a30', '#4e4e40', '#666650', '#2a2a24', '#e8e0cc', Object.assign({ hair: '#a8582a', shoes: '#1a1a1a' }, SKE)) },
  james19: { toga: true, hat: 'crown', hairStyle: 'curly', beard: true, beardCol: '#a8783a', cloak: '#8a1e1a', look: LK('#2a4a2a', '#3a5e3a', '#4a764a', '#2a4a2a', GOLD, Object.assign({ hair: '#a8783a' }, SKE)) },
  grd19: { hat: 'morion19', hairStyle: 'none', beard: true, beardCol: '#3a2a1a', look: LK('#8a1e1a', '#a8302a', '#c0443a', '#2a2a2a', '#d8a83a', Object.assign({ shoes: '#1a1a1a' }, SKE)) },
  lon1: { hat: 'flatcap', hairStyle: 'none', beard: true, beardCol: '#5a3a1a', look: LK('#5a4a3a', '#6e5c48', '#86705a', '#3a2a1a', '#e8e0cc', SKE) },
  lon2: { dress: true, hat: 'hood', hoodCol: '#7a3a2a', hairStyle: 'none', look: LK('#5a6a4a', '#6e8058', '#86986a', '#6e8058', '#e8e0cc', SKE) },
  lon3: { hat: 'brim19', hatCol: '#4a3a2a', hairStyle: 'tuft', look: LK('#2a3a5a', '#3a4e74', '#4e6690', '#3a2a1a', '#e8e0cc', SKE) },
  frost19: { hat: 'topper', hairStyle: 'none', look: LK('#2a2a30', '#3a3a42', '#4a4a54', '#2a2a30', '#f2f2f2', SKE), over: 'tie' },
  // Ottoman
  meh3: { toga: true, hat: 'turbanW', hairStyle: 'none', beard: true, beardCol: '#5a3a1a', plume: '#2a4a8a', cloak: '#8a1e22', look: LK('#c8962a', '#e0b040', '#f0c860', '#e0b040', GOLD, SKO) },
  ahm19: { toga: true, hat: 'turbanW', hairStyle: 'none', plume: '#2a7a4a', cloak: '#1e5a3a', look: LK('#2a6a4a', '#3a8a5e', '#4aa474', '#3a8a5e', GOLD, SKO) },
  mus19: { toga: true, hat: 'kafes19', hairStyle: 'none', look: LK('#5a4a6a', '#6e5e84', '#86769e', '#6e5e84', '#c8bca4', SKO) },
  ibr19: { toga: true, hat: 'kafes19', hairStyle: 'none', look: LK('#6a4a3a', '#84604a', '#9e785e', '#84604a', '#c8bca4', SKO) },
  ibrA: { toga: true, hat: 'turbanW', hairStyle: 'none', beard: true, beardCol: '#1a1210', plume: '#b8302a', cloak: '#5a1a3a', look: LK('#7a1e4a', '#962a5e', '#b03a74', '#962a5e', GOLD, SKO) },
  mur19: { toga: true, hat: 'turbanW', hairStyle: 'none', beard: true, beardCol: '#1a1210', plume: '#1a1a1a', cloak: '#3a1a1a', look: LK('#8a1e1a', '#a8302a', '#c0443a', '#a8302a', GOLD, SKO) },
  kos19: { dress: true, hat: 'veil19', veilCol: '#3a1e4a', hairStyle: 'none', look: LK('#3a1e4a', '#4e2a62', '#66387e', '#4e2a62', GOLD, SKO) },
  mute19: { toga: true, hat: 'kufi18', capCol: '#d8ccb0', capBand: '#8a6a3a', hairStyle: 'none', look: LK('#5a5a4a', '#6e6e5a', '#86866e', '#6e6e5a', '#c8bca4', SKO) },
  sulB: { toga: true, hat: 'kafes19', hairStyle: 'none', s: .62, look: LK('#3a4a3e', '#4a5e4e', '#5e7462', '#4a5e4e', '#c8bca4', SKO) },
  sulM: { toga: true, hat: 'kafes19', hairStyle: 'none', beard: true, beardCol: '#2a1c14', look: LK('#3a4a3e', '#4a5e4e', '#5e7462', '#4a5e4e', '#c8bca4', SKO) },
  sulK: { toga: true, togaStripe: GOLD, hat: 'sultan18', hairStyle: 'none', beard: true, beardCol: '#a8a49c', cloak: '#1e5a3a', look: LK('#c8962a', '#e0b040', '#f0c860', '#e0b040', GOLD, SKO) },
  boyO: { toga: true, hat: 'kafes19', hairStyle: 'none', s: .6, look: LK('#6a4a3a', '#84604a', '#9e785e', '#84604a', '#c8bca4', SKO) },
});
const QQ = (list) => list.map(a => Q14(a[0], a[1], a[2], a[3], Object.assign({}, a[4] || {}))).join('');
// generic card helpers over any backdrop
const BT = (bg, txt, sub, o) => (t, lt) => bg(t, lt) + dim15(.5) + bigTxt15(lt, txt, sub, o);
const CNT = (bg, n) => (t, lt) => bg(t, lt) + dim15(.55) + count15(lt, n);
const PAP = (bg, title, lines, o) => (t, lt) => bg(t, lt) + dim15(.45) + paper15(lt, 960, 560, 1, -2, title, lines, o);
const MX = (o) => (t, lt) => map15(t, lt, o) + dim15(.08);
const DARK = (bg, a) => (t, lt) => bg(t, lt) + `<rect width="1920" height="1080" fill="#05060e" opacity="${a}"/>`;
function txt19(x, y, s, txt, col, o) { o = o || {}; return `<text x="${x}" y="${y}" text-anchor="${o.anchor || 'middle'}" font-family="${o.f || 'Georgia,serif'}" font-weight="700" font-size="${s}" fill="${col || '#f2e6c8'}" stroke="${INK}" stroke-width="${o.sw || 8}" paint-order="stroke" opacity="${o.op === undefined ? 1 : o.op}" letter-spacing="${o.ls || 2}">${txt}</text>`; }
function cross19(x, y, s, a) { return `<g opacity="${a}" stroke="#d8302a" stroke-width="${22 * s}" stroke-linecap="round"><path d="M${x - 120 * s} ${y - 120 * s} L${x + 120 * s} ${y + 120 * s} M${x + 120 * s} ${y - 120 * s} L${x - 120 * s} ${y + 120 * s}"/></g>`; }
function tick19(x, y, s, a) { return `<path d="M${x - 50 * s} ${y} L${x - 10 * s} ${y + 40 * s} L${x + 60 * s} ${y - 50 * s}" stroke="#4ac860" stroke-width="${18 * s}" fill="none" stroke-linecap="round" opacity="${a}"/>`; }
// checklist card: items [[text, ok|bad|null]]
function list19(lt, items, o) { o = o || {}; let g = `<rect x="460" y="${300 - (o.dy || 0)}" width="1000" height="${120 + items.length * 120}" rx="20" fill="#efe6cc" stroke="${INK}" stroke-width="8" opacity="${prog(lt, 0, .3)}"/>`;
  items.forEach((it, i) => { const a = prog(lt, .3 + i * (o.step || .5), .6 + i * (o.step || .5)); const y = 400 + i * 120 - (o.dy || 0);
    g += `<g opacity="${a}">${txt19(620, y + 16, 58, it[0], '#2a1e14', { anchor: 'start', sw: 0 })}${it[1] === 1 ? tick19(1370, y, 1, 1) : it[1] === 0 ? cross19(1370, y, .35, 1) : ''}</g>`; }); return g; }
// ---------- ROME
function temple19(x, base, s, col) { return `<g transform="translate(${x},${base}) scale(${s})" stroke="${INK}" stroke-width="5"><path d="M-220 -300 L0 -400 L220 -300Z" fill="${col || '#e8dcc0'}"/><rect x="-230" y="-300" width="460" height="30" fill="#d8ccb0"/>${[...Array(6)].map((_, i) => `<rect x="${-200 + i * 76}" y="-270" width="30" height="250" fill="#f2ead8"/>`).join('')}<rect x="-240" y="-20" width="480" height="20" fill="#c8bca4"/></g>`; }
function colosseum19(x, base, s) { return `<g transform="translate(${x},${base}) scale(${s})" stroke="${INK}" stroke-width="5"><path d="M-300 0 L-300 -260 Q0 -300 300 -260 L300 0Z" fill="#d8c094"/>${[0, 1, 2].map(r => [...Array(9)].map((_, i) => `<path d="M${-270 + i * 64} ${-20 - r * 80} L${-270 + i * 64} ${-60 - r * 80} Q${-246 + i * 64} ${-84 - r * 80} ${-222 + i * 64} ${-60 - r * 80} L${-222 + i * 64} ${-20 - r * 80}Z" fill="#6a5a46"/>`).join('')).join('')}</g>`; }
function rome19(t, lt, o) { o = o || {}; const a = o.angle || 'sky';
  if (a === 'sky') { let g = sky19(o.dusk ? '#e8905a' : '#7aa8d8', o.dusk ? '#ffe2a8' : '#f2e0b8') + clouds13(t, 170) + birds13(t, 7, 160, 4);
    g += `<path d="M0 640 Q400 520 800 560 Q1200 600 1920 520 L1920 760 L0 760Z" fill="#9aa878"/>` + colosseum19(1500, 640, .9) + temple19(500, 600, .8) + temple19(820, 620, .6, '#f2ead8');
    g += `<g stroke="${INK}" stroke-width="5"><rect x="80" y="420" width="300" height="200" fill="#c8a878"/>${[...Array(6)].map((_, i) => `<rect x="${100 + i * 46}" y="460" width="22" height="40" rx="11" fill="#3a2e28"/>`).join('')}<path d="M70 420 L230 360 L390 420Z" fill="#a8523a"/></g>`;
    for (let i = 0; i < 9; i++) g += house13(i * 230 - 60, 900, 200, 140 + (i * 37 % 60), ['#e0caa0', '#d8b894', '#c8a888'][i % 3], i);
    g += `<rect y="900" width="1920" height="180" fill="#b8a07a"/>` + cypress19(980, 900, 260, t, '#2a3a22') + cypress19(1840, 900, 300, t, '#2a3a22') + walkers13(t, 1000, .5, 6, 3, ['#9a2a22', '#e8e0cc', '#5a6a3a']);
    return g; }
  // forum street: columns, arch far back, people walking
  let g = sky19('#8ab4dc', '#f4e4c0') + clouds13(t, 150);
  g += temple19(300, 760, 1.1) + temple19(1620, 760, 1.0, '#f2ead8');
  if (o.arch !== false) g += `<g transform="translate(960,760) scale(.55)">${archBody19()}</g>`;
  g += `<rect y="760" width="1920" height="320" fill="#c8b48e"/>` + [...Array(14)].map((_, i) => `<path d="M${i * 150} 780 l100 0" stroke="#a8946e" stroke-width="5"/>`).join('');
  g += walkers13(t, 900, .55, 8, 7, ['#e8e0cc', '#9a2a22', '#62287a', '#5a6a3a']);
  return g; }
function archBody19() { return `<g stroke="${INK}" stroke-width="8"><rect x="-700" y="-940" width="1400" height="940" fill="#d8c8a4"/><rect x="-730" y="-970" width="1460" height="70" fill="#c8b48e"/><path d="M-200 0 L-200 -460 Q0 -660 200 -460 L200 0Z" fill="#3a3a4a"/><path d="M-620 0 L-620 -320 Q-510 -420 -400 -320 L-400 0Z M400 0 L400 -320 Q510 -420 620 -320 L620 0Z" fill="#3a3a4a"/>${[-580, -320, 320, 580].map(x => `<rect x="${x - 26}" y="-880" width="52" height="880" fill="#e4d6b6" stroke-width="4"/>`).join('')}<rect x="-480" y="-860" width="960" height="300" fill="#cebc96" stroke-width="5"/></g>`; }
// bedroom: rain at the window; who lies in bed, people stand around
function bedroom19(t, lt, o) { o = o || {}; const ott = o.style === 'ott';
  let g = ott ? tiles19(0, 0, 1920, 760, 110) + `<rect width="1920" height="760" fill="#0a0c1c" opacity=".55"/>` : `<rect width="1920" height="760" fill="#5a4636"/>` + [...Array(10)].map((_, i) => `<rect x="${i * 200}" y="0" width="12" height="760" fill="#3a2a1e" opacity=".5"/>`).join('');
  g += `<g stroke="${INK}" stroke-width="7"><rect x="1300" y="140" width="380" height="360" fill="${o.night ? '#141a30' : '#5a6a7a'}"/><path d="M1490 140 L1490 500 M1300 320 L1680 320" stroke-width="10"/></g>`;
  if (o.rain !== false) g += `<g clip-path="url(#win19)"><clipPath id="win19"><rect x="1300" y="140" width="380" height="360"/></clipPath>${[...Array(40)].map((_, i) => { const x = 1300 + (hash(i) * 380 + t * 60) % 380, y = 140 + (hash(i * 3) * 360 + t * 700) % 360; return `<path d="M${x} ${y} l-6 26" stroke="#c8d8e8" stroke-width="3" opacity=".7"/>`; }).join('')}</g>`;
  g += `<rect y="760" width="1920" height="320" fill="${ott ? '#3a2a22' : '#4a3426'}"/>`;
  // bed
  g += `<g stroke="${INK}" stroke-width="7"><rect x="420" y="560" width="900" height="260" rx="20" fill="#7a5232"/><rect x="400" y="460" width="60" height="400" fill="#5a3a22"/><rect x="1300" y="560" width="50" height="300" fill="#5a3a22"/><path d="M460 600 Q900 540 1300 600 L1300 760 L460 760Z" fill="${ott ? '#8a1e22' : '#62287a'}"/><path d="M460 610 Q900 552 1300 610" stroke="${GOLD}" stroke-width="8" fill="none"/><ellipse cx="560" cy="590" rx="110" ry="46" fill="#efe6cc"/></g>`;
  // sleeper head on pillow
  const hk = ott ? '#cca47c' : '#dab48a';
  g += `<g stroke="${INK}" stroke-width="5"><circle cx="560" cy="548" r="66" fill="${hk}"/><path d="M520 548 q10 8 22 0 M580 548 q10 8 22 0" fill="none" stroke-width="4"/><path d="M500 570 Q560 660 620 570 Q600 600 560 606 Q520 600 500 570Z" fill="${o.beard || '#c8c4bc'}"/>${ott ? `<path d="M494 520 Q490 450 560 446 Q630 450 626 520 Q560 500 494 520Z" fill="#ece4d2"/>` : `<path d="M500 500 Q560 470 620 500" stroke="#3a7a2a" stroke-width="12" fill="none"/>`}</g>`;
  g += lamp19(ott ? 1200 : 300, 0, t, .9);
  if (o.people) g += QQ(o.people);
  return g; }
// palace split in half: a wall down the middle, two sets of guards
function split19(t, lt, o) { o = o || {}; let g = bgPalace(t, { throne: false });
  const k = o.k === undefined ? E(prog(lt, .2, 1.4)) : o.k;
  g += `<g stroke="${INK}" stroke-width="6"><rect x="${940}" y="${760 - 760 * k}" width="40" height="${760 * k}" fill="#8a7a6a"/>${[...Array(Math.floor(k * 12))].map((_, i) => `<path d="M940 ${740 - i * 62} L980 ${740 - i * 62}" stroke-width="3"/>`).join('')}</g>`;
  g += `<rect x="0" y="0" width="940" height="1080" fill="#a8302a" opacity=".08"/><rect x="980" y="0" width="940" height="1080" fill="#2a4aa8" opacity=".08"/>`;
  if (o.guards !== false) g += QQ([['legion', 420, 960, .62, { flip: false, expr: 'angry' }], ['legion', 640, 980, .64, { flip: false, expr: 'angry' }], ['praetorian', 1300, 980, .64, { flip: true, expr: 'angry' }], ['praetorian', 1520, 960, .62, { flip: true, expr: 'angry' }]]);
  if (o.bros) g += QQ([['car19', 260, 1060, .85, { expr: 'angry', flip: false }], ['geta19', 1660, 1060, .85, { expr: 'angry', flip: true }]]);
  return g; }
// Julia Domna's rooms: lamps, couches; dark option
function juliaRoom19(t, lt, o) { o = o || {}; let g = bgRoom(t, { wall: '#5a3a3a' });
  g += `<g stroke="${INK}" stroke-width="6"><path d="M200 760 L200 360 Q360 220 520 360 L520 760Z" fill="#3a2424"/><path d="M1400 760 L1400 360 Q1560 220 1720 360 L1720 760Z" fill="#2a1a1a"/><rect x="1200" y="640" width="400" height="90" rx="30" fill="${PURP19[1]}"/><rect x="1180" y="610" width="50" height="130" rx="20" fill="#5a3a22"/></g>`;
  g += lamp19(900, 0, t, .9);
  if (o.people) g += QQ(o.people);
  if (o.soldiers) g += `<g opacity="${o.soldiers}">${QQ([['praetorian', 1480, 820, .55, { flip: true, expr: 'angry' }], ['praetorian', 1600, 840, .55, { flip: true, expr: 'angry' }]])}</g>`;
  if (o.dark) g += `<rect width="1920" height="1080" fill="#05060e" opacity="${o.dark}"/>`;
  return g; }
// stonecutter's yard: busts lined up, a mason with a chisel
function bust19(x, y, s, smash, who) { const c = CAST[who || 'geta19']; let g = `<g transform="translate(${x},${y}) scale(${s})" stroke="${INK}" stroke-width="6"><rect x="-90" y="0" width="180" height="60" fill="#d8d0c0"/><path d="M-140 0 Q-140 -110 -60 -130 L60 -130 Q140 -110 140 0Z" fill="#e8e2d6"/><rect x="-36" y="-180" width="72" height="60" fill="#e0d8ca"/><ellipse cx="0" cy="-260" rx="90" ry="104" fill="#ece6da"/><path d="M-92 -300 Q-80 -380 0 -376 Q80 -380 92 -300 Q60 -330 0 -330 Q-60 -330 -92 -300Z" fill="#d8d0c0"/>`;
  if (smash > 0) g += `<path d="M-60 -300 L-20 -280 L-40 -240 L10 -250 L0 -200 L50 -230 L70 -180" stroke="#5a5048" stroke-width="5" fill="none" opacity="${smash}"/><path d="M-70 -290 Q0 ${-300 + 40 * smash} 70 -220 L60 -190 Q0 -200 -60 -230Z" fill="#c8bca8" opacity="${smash}"/>`;
  else g += `<path d="M-40 -270 q14 8 28 0 M12 -270 q14 8 28 0" fill="none" stroke-width="4"/><path d="M0 -260 Q10 -236 0 -228" fill="none" stroke-width="4"/><path d="M-60 -220 Q0 -150 60 -220" fill="#d8d0c0" stroke-width="4"/>`;
  return g + `</g>`; }
function workshop19(t, lt, o) { o = o || {}; let g = sky19('#d8a870', '#f4e2c0') + `<rect y="0" width="1920" height="220" fill="#7a5232"/><rect y="200" width="1920" height="30" fill="#5a3a22"/>`;
  g += `<rect y="760" width="1920" height="320" fill="#b8a07a"/>` + [...Array(30)].map((_, i) => `<circle cx="${hash(i) * 1920}" cy="${800 + hash(i * 3) * 260}" r="${4 + hash(i * 5) * 8}" fill="#e8dcc0" opacity=".7"/>`).join('');
  [260, 560, 1360, 1660].forEach((x, i) => g += bust19(x, 760, .9, o.smashAll ? 1 : 0));
  const k = o.smash === undefined ? prog(lt, 1.0, 1.6) : o.smash;
  g += bust19(960, 800, 1.3, k);
  const sw = Math.sin(t * 14) > .6 ? -14 : 0;
  if (o.mason !== false) g += Q14('mason', 700, 1060, 1.0, { expr: 'determined', pose: 'hold' }) + `<g transform="translate(790,${560 + sw}) rotate(-40)" stroke="${INK}" stroke-width="4"><rect x="-8" y="-150" width="16" height="140" fill="#8a8a90"/><rect x="-22" y="-60" width="44" height="80" fill="#7a5a3a"/></g>`;
  if (k > 0 && k < 1) g += [...Array(10)].map((_, j) => `<circle cx="${960 + (hash(j + Math.floor(t * 14)) - .5) * 160}" cy="${460 + hash(j * 3 + Math.floor(t * 14)) * 80}" r="5" fill="#f2ead8"/>`).join('');
  return g; }
// double-portrait coin: Caracalla + Geta; Geta's half gets gouged
function coin19(t, lt, o) { o = o || {}; let g = `<rect width="1920" height="1080" fill="#2a1e16"/><circle cx="960" cy="540" r="560" fill="#ffcf7a" opacity=".08"/>`;
  const k = o.k === undefined ? prog(lt, .8, 2.2) : o.k;
  g += `<g transform="translate(960,540) scale(1.4)" stroke="${INK}" stroke-width="6"><circle r="300" fill="#c8a040"/><circle r="270" fill="none" stroke="#9a7a2a" stroke-width="10"/>`;
  const face = (dx, f) => `<g transform="translate(${dx},0) scale(${f},1)"><path d="M-60 120 Q-110 30 -80 -60 Q-40 -150 40 -140 Q100 -110 90 -40 Q110 -20 96 0 Q90 30 70 40 Q80 70 50 90 Q20 130 -60 120Z" fill="#e0b84a"/><path d="M-60 -100 Q-20 -160 60 -130" stroke="#9a7a2a" stroke-width="12" fill="none"/></g>`;
  g += face(-90, 1) + face(90, -1);
  g += `<path d="M30 -170 ${[...Array(12)].map((_, i) => `L${40 + hash(i) * 150} ${-160 + i * 28}`).join(' ')} L160 180 L30 180Z" fill="#6a5020" opacity="${k * .85}"/>` + [...Array(Math.floor(k * 9))].map((_, i) => `<path d="M${50 + i * 14} ${-140 + i * 30} l${60 + hash(i) * 40} ${20 + hash(i * 3) * 30}" stroke="#3a2a10" stroke-width="6"/>`).join('');
  g += `<path d="M-230 -90 A250 250 0 0 1 230 -90" fill="none" stroke="none" id="cp19"/><text font-family="Georgia,serif" font-size="40" font-weight="700" fill="#7a5a1a" stroke="none"><textPath href="#cp19" startOffset="50%" text-anchor="middle">AVGG · ANTONINVS · ET · GETA</textPath></text></g>`;
  return g; }
// family portrait (Severan Tondo): father, mother, two boys; one face wiped
function tondo19(t, lt, o) { o = o || {}; const k = o.wipe === undefined ? prog(lt, .6, 1.8) : o.wipe; let g = o.wall === false ? '' : `<rect width="1920" height="1080" fill="#3a3a44"/>`;
  g += `<g transform="translate(${o.x || 960},${o.y || 540}) scale(${o.s || 1})" stroke="${INK}" stroke-width="8"><circle r="430" fill="#8a6a3a"/><circle r="400" fill="#e8d8b4"/>`;
  const head = (x, y, r, hair, crown, wiped) => `<g><path d="M${x - r * 1.4} ${y + r * 2.6} Q${x - r * 1.5} ${y + r * 1.2} ${x} ${y + r * 1.1} Q${x + r * 1.5} ${y + r * 1.2} ${x + r * 1.4} ${y + r * 2.6}Z" fill="${crown === 'f' ? '#a83a2a' : '#f2ead8'}"/><ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * 1.15}" fill="${wiped ? '#e8d8b4' : '#d8a878'}"/>${wiped ? `<ellipse cx="${x}" cy="${y}" rx="${r * 1.1}" ry="${r * 1.25}" fill="#a89878" opacity="${.7 * k}"/>` : `<path d="M${x - r * .4} ${y - r * .1} l${r * .2} 0 M${x + r * .2} ${y - r * .1} l${r * .2} 0" stroke-width="5"/><path d="M${x - r * .25} ${y + r * .5} q${r * .25} ${r * .12} ${r * .5} 0" fill="none" stroke-width="4"/>`}<path d="M${x - r} ${y - r * .3} Q${x} ${y - r * 1.5} ${x + r} ${y - r * .3} Q${x} ${y - r * .8} ${x - r} ${y - r * .3}Z" fill="${hair}"/>${crown ? `<path d="M${x - r * .9} ${y - r * .9} L${x - r * .6} ${y - r * 1.5} L${x - r * .2} ${y - r * 1.1} L${x} ${y - r * 1.6} L${x + r * .2} ${y - r * 1.1} L${x + r * .6} ${y - r * 1.5} L${x + r * .9} ${y - r * .9}Z" fill="${GOLD}"/>` : ''}</g>`;
  g += head(-130, -170, 90, '#8a8680', 1, 0) + head(140, -160, 86, '#1a1210', 1, 0, 'f');
  g += head(-120, 110, 70, '#4a3020', 1, 0) + head(130, 120, 70, '#4a3020', 1, k > 0);
  if (o.ring) g += `<circle cx="130" cy="120" r="${110 + 6 * Math.sin(t * 4)}" fill="none" stroke="#ffd040" stroke-width="10" opacity="${o.ring}"/>`;
  return g + `</g>`; }
// museum room in Berlin: the tondo on the wall, visitors looking
function museum19(t, lt, o) { o = o || {}; let g = `<rect width="1920" height="1080" fill="#d8d4cc"/><rect y="820" width="1920" height="260" fill="#8a7a6a"/><rect y="800" width="1920" height="24" fill="#5a5048"/>`;
  g += `<path d="M560 0 L760 0 L960 800 L360 800Z" fill="#fff" opacity=".18"/>`;
  g += tondo19(t, lt, { x: 960, y: 420, s: .7, wipe: 1, wall: false, ring: o.ring });
  g += `<rect x="1300" y="560" width="200" height="80" fill="#f2f2f2" stroke="${INK}" stroke-width="3"/>${txt19(1400, 600, 18, 'SEVERAN TONDO', '#2a2a2a', { sw: 0 })}${txt19(1400, 625, 14, 'c. 200 AD', '#5a5a5a', { sw: 0 })}`;
  if (o.crowd !== false) g += QQ([['modern', 420, 1060, .9, { flip: false, expr: 'lookup' }], ['modern', 1500, 1060, .9, { flip: true, expr: 'shock' }], ['modern', 1720, 1080, .85, { flip: true, expr: 'smile' }]]);
  return g; }
// ---------- DUTCH NAVY
function flag19(x, y, s, t, kind) { const w = Math.sin(t * 3 + x) * 10; const cols = kind === 'skull' ? ['#111', '#111', '#111'] : kind === 'red' ? ['#c8302a', '#c8302a', '#c8302a'] : ['#e8701a', '#f2f2f2', '#2a4aa8'];
  return `<g transform="translate(${x},${y}) scale(${s})" stroke="${INK}" stroke-width="4"><rect x="-4" y="0" width="8" height="200" fill="#5a3a22"/>${cols.map((c, i) => `<path d="M4 ${6 + i * 36} Q60 ${6 + i * 36 + w} 130 ${8 + i * 36} L130 ${44 + i * 36} Q60 ${42 + i * 36 + w} 4 ${42 + i * 36}Z" fill="${c}"/>`).join('')}${kind === 'skull' ? `<circle cx="66" cy="50" r="16" fill="#f2f2f2"/><path d="M46 80 L86 100 M86 80 L46 100" stroke="#f2f2f2" stroke-width="8"/>` : ''}</g>`; }
function fluit19(x, y, s, t, o) { o = o || {}; const b = Math.sin(t * 1.3 + x) * 5;
  let g = `<g transform="translate(${x},${y + b}) scale(${(o.flip ? -1 : 1) * s},${s})" stroke="${INK}" stroke-width="6" stroke-linejoin="round">`;
  g += `<path d="M-460 -60 Q-480 40 -380 90 L360 90 Q460 40 470 -100 L400 -120 L380 -60Z" fill="#5a3a22"/><path d="M-470 -80 L-470 -160 L-300 -160 L-300 -60Z" fill="#6a4a2a"/><path d="M-460 -20 L440 -20" stroke="#d8a83a" stroke-width="8"/>${[...Array(8)].map((_, i) => `<rect x="${-340 + i * 90}" y="10" width="26" height="22" fill="#1a1210"/>`).join('')}`;
  [[-260, 520], [20, 600], [280, 480]].forEach(([mx, h]) => { g += `<rect x="${mx - 8}" y="${-60 - h}" width="16" height="${h}" fill="#4a3020"/>`; [0, 1].forEach(j => { const yy = -60 - h * (.35 + j * .38), ww = 150 - j * 40; g += `<path d="M${mx - ww} ${yy} Q${mx} ${yy - 30} ${mx + ww} ${yy} L${mx + ww - 10} ${yy + h * .3} Q${mx} ${yy + h * .3 + 20 + Math.sin(t * 2 + mx) * 6} ${mx - ww + 10} ${yy + h * .3}Z" fill="#efe6cc"/>`; }); });
  g += `<path d="M-260 -580 L-470 -160 M-260 -580 L380 -100 M20 -660 L440 -110" stroke-width="2" opacity=".6"/>`;
  g += `</g>` + flag19(x + (o.flip ? 1 : -1) * 440 * s, y + b - 380 * s, s * 1.2, t, o.flag);
  return g; }
function harbor19(t, lt, o) { o = o || {}; let g = sky19('#8ab0d0', '#e8e4d8') + clouds13(t, 160, '#f4f2ea') + birds13(t, 8, 140, 6);
  g += windmill15(1700, 600, .8, t) + windmill15(1500, 620, .55, t);
  for (let i = 0; i < 10; i++) { const x = i * 150 - 40, h = 260 + (i * 41 % 100), c = ['#8a3a2a', '#6a3a2a', '#a85a3a', '#5a4a3a'][i % 4];
    g += `<g stroke="${INK}" stroke-width="5"><path d="M${x} 700 L${x} ${700 - h} L${x + 30} ${700 - h - 30} L${x + 50} ${700 - h - 90} L${x + 90} ${700 - h - 90} L${x + 110} ${700 - h - 30} L${x + 140} ${700 - h} L${x + 140} 700Z" fill="${c}"/>${[0, 1, 2].map(j => `<rect x="${x + 20 + (j % 2) * 60}" y="${700 - h + 30 + Math.floor(j / 2) * 90}" width="40" height="56" fill="#f2ead8"/>`).join('')}</g>`; }
  g += `<rect y="700" width="1920" height="380" fill="#4a6a7a"/>` + [...Array(16)].map((_, i) => `<path d="M${(i * 140 + t * 20) % 2100 - 100} ${730 + (i % 5) * 60} q40 -8 80 0" stroke="#c8dce4" stroke-width="3" fill="none" opacity=".5"/>`).join('');
  g += fluit19(1240, 860, .7, t) + fluit19(380, 900, .5, t + 2, { flip: true });
  if (o.walkers) g += walkers13(t, 760, .4, 6, 2, ['#2a2a30', '#8a2a22', '#e8e0cc']);
  return g; }
function sea19(t, lt, o) { o = o || {}; let g = sky19(o.storm ? '#4a5060' : '#7aa4c8', o.storm ? '#9aa0a8' : '#e0e8ec') + clouds13(t, 180, o.storm ? '#6a7080' : '#f4f6f8');
  g += `<rect y="640" width="1920" height="440" fill="${o.storm ? '#2a3a48' : '#2a5a7a'}"/>` + [...Array(22)].map((_, i) => `<path d="M${(i * 110 + t * 30) % 2100 - 100} ${680 + (i % 7) * 56} q50 -14 100 0" stroke="#d8e8f0" stroke-width="4" fill="none" opacity=".5"/>`).join('');
  g += fluit19(o.x || 960, 760, o.s || 1, t, { flag: o.flag });
  return g; }
function deck19(t, lt, o) { o = o || {}; let g = sky19('#8ab0d0', '#e0e8ec') + clouds13(t, 160);
  g += `<rect y="560" width="1920" height="120" fill="#2a5a7a"/><g stroke="${INK}" stroke-width="7"><rect x="0" y="600" width="1920" height="70" fill="#6a4a2a"/><rect x="0" y="660" width="1920" height="420" fill="#a8845a"/></g>` + [...Array(14)].map((_, i) => `<path d="M0 ${700 + i * 30} L1920 ${700 + i * 30}" stroke="#8a6a4a" stroke-width="3"/>`).join('');
  g += `<g stroke="${INK}" stroke-width="6"><rect x="1500" y="0" width="40" height="680" fill="#4a3020"/><path d="M1300 80 Q1520 40 1740 80 L1720 360 Q1520 380 1320 360Z" fill="#efe6cc"/></g><path d="M1520 0 L700 640 M1520 0 L1900 640" stroke="${INK}" stroke-width="3" opacity=".5"/>`;
  const pull = o.pull ? Math.sin(t * 2.4) * 16 : 0;
  if (o.rope !== false) g += `<path d="M0 ${900 + pull * .3} Q700 ${860 + pull} 1500 ${640}" stroke="#c8a86a" stroke-width="16" fill="none"/><path d="M0 ${900 + pull * .3} Q700 ${860 + pull} 1500 ${640}" stroke="#8a6a3a" stroke-width="5" stroke-dasharray="14 10" fill="none"/>`;
  if (o.crew !== false) g += QQ([['dsl1', 300 - pull, 1040, .72, { pose: 'carry', expr: o.expr || 'sad' }], ['dsl2', 520 - pull, 1020, .7, { pose: 'carry', expr: o.expr || 'sad' }], ['dsl3', 740 - pull, 1000, .68, { pose: 'carry', expr: o.expr || 'sad' }], ['dsl1', 960 - pull, 990, .64, { pose: 'carry', expr: o.expr || 'sad' }]]);
  if (o.officer) g += Q14('doff', 1360, 1050, .8, { pose: 'point', flip: true, expr: 'shout' });
  return g; }
// cross-section diagram: ship from the bow, a rope looping under the keel (no person shown)
function diagram19(t, lt) { let g = `<rect width="1920" height="1080" fill="#efe6cc"/>` + [...Array(30)].map((_, i) => `<path d="M${i * 66} 0 L${i * 66} 1080 M0 ${i * 66} L1920 ${i * 66}" stroke="#c8bca4" stroke-width="2"/>`).join('');
  g += `<path d="M0 520 L1920 520" stroke="#2a5a8a" stroke-width="6" stroke-dasharray="20 12"/>${txt19(1720, 500, 34, 'SEA', '#2a5a8a', { sw: 0 })}`;
  g += `<g stroke="${INK}" stroke-width="8"><path d="M560 320 L1360 320 L1300 620 Q960 860 620 620Z" fill="#a8845a"/><path d="M940 320 L940 40 L980 40 L980 320Z" fill="#6a4a2a"/><path d="M960 860 L960 900" stroke-width="18"/></g>`;
  const k = E(prog(lt, .4, 2.6)); const pts = [[420, 300], [380, 560], [520, 860], [960, 960], [1400, 860], [1540, 560], [1500, 300]];
  const d = 'M' + pts.map(p => p.join(' ')).join(' L'); g += `<path d="${d}" fill="none" stroke="#8a3a1a" stroke-width="14" stroke-dasharray="2400" stroke-dashoffset="${2400 * (1 - k)}" stroke-linejoin="round"/>`;
  g += `<g opacity="${prog(lt, .4, .8)}">${txt19(300, 270, 40, 'ROPE', '#8a3a1a', { sw: 0 })}</g><g opacity="${prog(lt, 1.8, 2.3)}">${txt19(960, 1030, 40, 'UNDER THE KEEL', '#2a1e14', { sw: 0 })}</g>`;
  const p = Math.min(pts.length - 2, Math.floor(k * (pts.length - 1))), f = k * (pts.length - 1) - p, px = lerp(pts[p][0], pts[p + 1][0], f), py = lerp(pts[p][1], pts[p + 1][1], f);
  if (k > 0 && k < 1) g += `<circle cx="${px}" cy="${py}" r="22" fill="#d8302a" stroke="${INK}" stroke-width="5"/>`;
  return g; }
function mess19(t, lt) { let g = `<rect width="1920" height="1080" fill="#3a2a1e"/><rect y="760" width="1920" height="320" fill="#2a1e16"/>` + lamp19(960, 0, t, 1.1);
  g += `<g stroke="${INK}" stroke-width="7"><rect x="420" y="700" width="1080" height="60" fill="#7a5232"/><rect x="480" y="760" width="40" height="240" fill="#5a3a22"/><rect x="1400" y="760" width="40" height="240" fill="#5a3a22"/>${[620, 880, 1140, 1360].map(x => `<ellipse cx="${x}" cy="700" rx="70" ry="20" fill="#a8885a"/><ellipse cx="${x}" cy="694" rx="50" ry="12" fill="#c8a870"/>`).join('')}</g>`;
  g += QQ([['dsl2', 620, 1000, .78, { expr: 'smile' }], ['dsl1', 1300, 1000, .78, { expr: 'happy', flip: true }]]);
  return g + `<rect width="1920" height="1080" fill="#ffcf7a" opacity=".06"/>`; }
// gilded frame with a 1600s-style painting: a ship, sailors crowded in the rigging
function painting19(t, lt) { let g = `<rect width="1920" height="1080" fill="#4a3a3a"/>`;
  g += `<g stroke="${INK}" stroke-width="8"><rect x="300" y="140" width="1320" height="800" fill="#b8882a"/><rect x="350" y="190" width="1220" height="700" fill="#8aa0a8"/></g>`;
  g += `<g clip-path="url(#pf19)"><clipPath id="pf19"><rect x="350" y="190" width="1220" height="700"/></clipPath><rect x="350" y="190" width="1220" height="700" fill="#c8c0a0"/><rect x="350" y="640" width="1220" height="250" fill="#5a6a6a"/>${fluit19(960, 700, .62, 0)}${[...Array(26)].map((_, i) => `<circle cx="${700 + hash(i) * 520}" cy="${340 + hash(i * 3) * 220}" r="7" fill="#2a2420"/>`).join('')}<rect x="350" y="190" width="1220" height="700" fill="#8a6a2a" opacity=".25"/></g>`;
  g += `<rect x="760" y="960" width="400" height="60" fill="#e8dcc0" stroke="${INK}" stroke-width="3"/>${txt19(960, 1000, 24, 'DUTCH SCHOOL · 1600s', '#2a2a2a', { sw: 0 })}`;
  return g; }
function pirate19(t, lt) { let g = sea19(t, lt, { storm: true, s: .1, x: -999 });
  g += `<g transform="translate(960,780)" fill="#0a0a0e"><path d="M-420 0 Q-440 80 -340 120 L340 120 Q440 80 440 -40 Z"/><rect x="-20" y="-560" width="20" height="560"/><path d="M-300 -500 Q0 -540 280 -500 L260 -140 Q0 -120 -280 -140Z"/></g>` + flag19(940, 160, 1.2, t, 'skull');
  g += `<g opacity="${prog(lt, .6, 1)}">${cross19(960, 520, 2.2, 1)}${txt19(960, 980, 110, 'MYTH', '#ffd27a', { f: 'Arial Black,Arial', sw: 12 })}</g>`;
  return g; }
function dict19(t, lt) { let g = `<rect width="1920" height="1080" fill="#2a2a30"/><g transform="rotate(-3 960 540)" stroke="${INK}" stroke-width="6"><rect x="360" y="120" width="1200" height="860" fill="#f2ead8"/></g>`;
  g += `<g transform="rotate(-3 960 540)">${txt19(460, 260, 40, 'keel·haul', '#2a1e14', { anchor: 'start', sw: 0 })}${txt19(460, 330, 32, '(verb)', '#7a6a5a', { anchor: 'start', sw: 0 })}${[0, 1, 2, 3].map(i => `<rect x="460" y="${400 + i * 70}" width="${900 - i * 120}" height="16" fill="#c8bca4"/>`).join('')}${txt19(460, 760, 40, '"to scold someone very harshly"', '#2a1e14', { anchor: 'start', sw: 0 })}</g>`;
  return g; }
function fries19(t, lt) { let g = `<rect width="1920" height="1080" fill="#e8d8c0"/><rect y="760" width="1920" height="320" fill="#b8a07a"/><g stroke="${INK}" stroke-width="6"><rect x="760" y="640" width="400" height="40" fill="#8a6a4a"/><path d="M880 640 L900 520 L1020 520 L1040 640Z" fill="#c8302a"/>${[...Array(7)].map((_, i) => `<rect x="${904 + i * 16}" y="${470 + (i % 3) * 14}" width="12" height="70" fill="#f0c040" stroke-width="3"/>`).join('')}</g>`;
  g += QQ([['modern', 560, 1060, .95, { expr: 'shout', pose: 'point' }], ['modern', 1380, 1060, .9, { expr: 'shock', flip: true, look: LK('#2a6a4a', '#3a8a5e', '#4aa474', '#2a2a3a', '#3a8a5e') }]]);
  return g; }
// ---------- PERSIA
function persHall19(t, lt, o) { o = o || {}; let g = `<rect width="1920" height="1080" fill="#3a2a22"/>` + [...Array(9)].map((_, i) => { const x = 60 + i * 230; return `<g stroke="${INK}" stroke-width="6"><rect x="${x - 34}" y="160" width="68" height="600" fill="#c8b490"/>${[...Array(10)].map((_, j) => `<path d="M${x - 34 + j * 7} 160 L${x - 34 + j * 7} 760" stroke-width="2" opacity=".3"/>`).join('')}<path d="M${x - 90} 160 Q${x - 100} 100 ${x - 50} 100 L${x + 50} 100 Q${x + 100} 100 ${x + 90} 160Z" fill="#a8885a"/><circle cx="${x - 70}" cy="120" r="20" fill="#8a6a3a"/><circle cx="${x + 70}" cy="120" r="20" fill="#8a6a3a"/></g>`; }).join('');
  g += `<rect width="1920" height="100" fill="#5a3a22"/><rect y="760" width="1920" height="320" fill="#6a4a32"/>` + [...Array(10)].map((_, i) => `<path d="M${i * 220 - 200} 1080 L960 760" stroke="#000" stroke-width="3" opacity=".12"/>`).join('');
  if (o.throne) g += `<g stroke="${INK}" stroke-width="6"><rect x="820" y="460" width="280" height="320" fill="${GOLD}"/><rect x="800" y="600" width="320" height="60" fill="#7a1e4a"/></g>` + Q14('art19', 960, 900, .95, { expr: o.expr || 'determined' });
  if (o.banquet) { g += `<g stroke="${INK}" stroke-width="6"><rect x="160" y="800" width="1600" height="60" fill="#7a5232"/>${[...Array(9)].map((_, i) => `<path d="M${260 + i * 180} 800 L${250 + i * 180} 760 L${290 + i * 180} 760 L${280 + i * 180} 800Z" fill="${GOLD}"/>`).join('')}<ellipse cx="760" cy="790" rx="90" ry="20" fill="#c8302a"/></g>`;
    g += QQ([['mith19', 960, 1000, .82, { expr: 'happy', pose: 'point', walk: t }], ['persS', 560, 1020, .74, { expr: 'shock' }], ['pers', 1380, 1020, .74, { expr: o.away ? 'shock' : 'neutral', flip: true, x: 0 }]]);
    if (o.away) g += Q14('persS', 1660 + 60 * E(prog(lt, .3, 1.6)), 1020, .74, { expr: 'worried', flip: true }); }
  return g; }
function hoplites19(t, y, s, n, kind, flip) { let g = ''; for (let i = 0; i < n; i++) g += Q14(kind, -40 + i * (2000 / n), y + (i % 2) * 14, s, { flip, expr: 'determined', spear: true, shield: true }); return g; }
function cunaxa19(t, lt, o) { o = o || {}; const a = o.angle || 'wide'; let g = sky19('#d8a870', '#f4e2c0') + `<circle cx="1500" cy="260" r="90" fill="#fff4cc" opacity=".8"/>`;
  g += `<path d="M0 560 Q600 520 1200 560 Q1600 580 1920 540 L1920 1080 L0 1080Z" fill="#c8a874"/><path d="M0 600 Q500 580 1000 610 Q1500 630 1920 600" stroke="#5a8aa0" stroke-width="30" fill="none" opacity=".7"/>`;
  if (a === 'wide') { g += silRow(660, 60, 40, '#6a4a32', 3, true) + silRow(700, 70, 34, '#7a5a3a', 5, true); g += hoplites19(t, 900, .55, 10, 'hop19', false); g += dust19(t, 820); }
  if (a === 'charge') { const x = lerp(-200, 1100, E(prog(lt, 0, 2.6))); g += silRow(700, 70, 34, '#6a4a32', 5, true) + dust19(t, 900);
    g += horse14(x, 1000, .9, t * 3, { col: '#3a2a1e', saddle: '#8a1e1a' }) + Q14('cyr19', x + 10, 790, .7, { pose: 'sit', expr: 'shout', noShadow: true, sword: true }); }
  if (a === 'after') g += `<g transform="translate(960,900)" stroke="${INK}" stroke-width="6"><path d="M-100 0 Q-110 -150 0 -152 Q110 -150 100 0Z" fill="#c8a040" transform="rotate(30)"/><path d="M-200 30 L300 -10" stroke="#6a4a2a" stroke-width="12"/></g>` + dust19(t, 900) + `<rect width="1920" height="1080" fill="#3a2a1a" opacity=".2"/>`;
  return g; }
function plutarch19(t, lt, o) { o = o || {}; let g = `<rect width="1920" height="1080" fill="#d8c8a4"/>` + [300, 1620].map(x => `<rect x="${x - 50}" y="0" width="100" height="760" fill="#f2ead8" stroke="${INK}" stroke-width="5"/>`).join('') + `<rect y="760" width="1920" height="320" fill="#a8946e"/>`;
  g += `<g stroke="${INK}" stroke-width="6"><rect x="760" y="700" width="620" height="40" fill="#7a5232"/><rect x="800" y="740" width="30" height="260" fill="#5a3a22"/><rect x="1310" y="740" width="30" height="260" fill="#5a3a22"/><rect x="880" y="660" width="280" height="44" fill="#efe6cc"/><path d="M1180 690 l70 -80" stroke-width="5"/></g>`;
  g += Q14(o.who || 'plut19', 640, 1040, .9, { expr: o.expr || 'neutral', pose: o.pose || 'hold' }) + lamp19(1500, 0, t, .7);
  return g; }
function cune19(t, lt) { let g = `<rect width="1920" height="1080" fill="#a8946e"/>`; for (let r = 0; r < 9; r++) for (let c = 0; c < 26; c++) { const x = 80 + c * 68, y = 120 + r * 100;
    g += `<path d="M${x} ${y} l20 0 l-10 16Z M${x + 26} ${y + 4} l0 30 M${x + 34} ${y} l14 14 l-14 14" stroke="#5a4a32" stroke-width="5" fill="#5a4a32" opacity="${.5 + .3 * hash(r * 30 + c)}"/>`; }
  const k = E(prog(lt, 0, 2.6)); const mx = lerp(400, 1500, k), my = 540 + Math.sin(k * 6) * 120;
  g += `<g stroke="${INK}" stroke-width="10"><circle cx="${mx}" cy="${my}" r="150" fill="#fff" fill-opacity=".2"/><path d="M${mx + 106} ${my + 106} L${mx + 260} ${my + 260}" stroke-width="40" stroke-linecap="round"/></g>`;
  return g; }
function honey19(t, lt) { let g = `<rect width="1920" height="1080" fill="#3a2a1e"/><rect y="700" width="1920" height="380" fill="#6a4a2a"/><circle cx="960" cy="560" r="520" fill="#ffcf7a" opacity=".1"/>`;
  g += `<g stroke="${INK}" stroke-width="7"><path d="M600 700 Q520 560 600 440 L720 440 Q800 560 720 700Z" fill="#c87a2a"/><rect x="620" y="400" width="80" height="50" fill="#a85a1a"/><path d="M1180 700 Q1120 520 1200 420 L1320 420 Q1400 520 1340 700Z" fill="#f2ead8"/><rect x="1220" y="380" width="80" height="50" fill="#d8d0c0"/></g>`;
  g += `<path d="M660 440 Q680 ${380 + Math.sin(t * 2) * 10} 700 340" stroke="#e8a830" stroke-width="18" fill="none" stroke-linecap="round"/>${txt19(660, 820, 50, 'HONEY')}${txt19(1260, 820, 50, 'MILK')}`;
  return g; }
function flies19(t, n, x, y, w, h) { let g = ''; for (let i = 0; i < n; i++) { const px = x + (hash(i) - .5) * w + Math.sin(t * 7 + i) * 30, py = y + (hash(i * 3) - .5) * h + Math.cos(t * 9 + i * 2) * 20; g += `<g transform="translate(${px},${py})"><ellipse rx="5" ry="3.5" fill="#1a1a1a"/><ellipse cx="-3" cy="-4" rx="4" ry="2" fill="#c8d8e8" opacity=".7"/></g>`; } return g; }
function boatsSun19(t, lt) { let g = sky19('#f0c070', '#fff0c8') + `<circle cx="960" cy="200" r="120" fill="#fff8d0"/>` + `<rect y="560" width="1920" height="520" fill="#7a8a6a"/><path d="M0 700 Q960 640 1920 700 L1920 1080 L0 1080Z" fill="#5a8aa0"/>`;
  g += `<g transform="translate(960,760) scale(1.2)" stroke="${INK}" stroke-width="5"><path d="M-300 0 Q-280 90 0 100 Q280 90 300 0Z" fill="#7a5a3a"/><path d="M-300 0 Q-280 -90 0 -100 Q280 -90 300 0Z" fill="#8a6a46"/><path d="M-300 0 L300 0" stroke-width="8"/></g>` + flies19(t, 26, 960, 620, 600, 160);
  return g + `<rect width="1920" height="1080" fill="#ffe0a0" opacity=".15"/>`; }
function cal19(lt, n) { const d = Math.max(1, Math.min(n, Math.ceil(prog(lt, .2, 2.4) * n))); return `<g transform="translate(960,520)" stroke="${INK}" stroke-width="8"><rect x="-240" y="-260" width="480" height="520" rx="20" fill="#f2ead8"/><rect x="-240" y="-260" width="480" height="120" rx="20" fill="#a8302a"/>${txt19(0, -175, 50, 'DAY', '#f2ead8', { sw: 0 })}${txt19(0, 120, 260, d, '#2a1e14', { sw: 0 })}</g>`; }
// ---------- ROME 80 BC: the sack, the trial
function dog19(x, y, s) { return dog15(x, y, s, 0, {}); }
function rooster19(x, y, s) { return `<g transform="translate(${x},${y}) scale(${s})" stroke="${INK}" stroke-width="6"><path d="M-80 -40 Q-90 -150 0 -150 Q60 -150 70 -90 L40 -10 Q0 10 -60 0Z" fill="#c8682a"/><path d="M-80 -60 Q-180 -200 -120 -260 Q-100 -160 -40 -110Z" fill="#2a4a2a"/><circle cx="40" cy="-180" r="40" fill="#d8883a"/><path d="M20 -220 Q30 -250 50 -230 Q60 -256 76 -226" fill="#d8302a"/><path d="M78 -180 L110 -170 L78 -160Z" fill="#e8b830"/><circle cx="50" cy="-186" r="6" fill="${INK}"/><path d="M60 -150 Q70 -130 56 -120" fill="#d8302a"/><path d="M-10 0 L-16 60 M20 0 L26 60" stroke-width="8"/></g>`; }
function monkey19(x, y, s) { return `<g transform="translate(${x},${y}) scale(${s})" stroke="${INK}" stroke-width="6"><path d="M60 -40 Q160 -40 150 -160" fill="none" stroke="#7a5232" stroke-width="16"/><ellipse cx="0" cy="-60" rx="70" ry="80" fill="#7a5232"/><circle cx="0" cy="-180" r="60" fill="#7a5232"/><ellipse cx="0" cy="-170" rx="40" ry="36" fill="#d8b48a"/><circle cx="-16" cy="-180" r="6" fill="${INK}"/><circle cx="16" cy="-180" r="6" fill="${INK}"/><path d="M-12 -154 q12 8 24 0" fill="none" stroke-width="4"/><circle cx="-62" cy="-190" r="18" fill="#d8b48a"/><circle cx="62" cy="-190" r="18" fill="#d8b48a"/></g>`; }
function snake19(x, y, s, t) { const w = Math.sin(t * 3) * 10; return `<g transform="translate(${x},${y}) scale(${s})" stroke="${INK}" stroke-width="6"><path d="M-160 0 Q-100 ${-50 + w} -40 0 Q20 ${50 - w} 80 0 Q120 -30 110 -100" fill="none" stroke="#4a7a2a" stroke-width="30" stroke-linecap="round"/><ellipse cx="116" cy="-118" rx="36" ry="24" fill="#4a7a2a"/><circle cx="126" cy="-124" r="5" fill="${INK}"/><path d="M150 -110 l26 6 M150 -110 l26 -8" stroke="#d8302a" stroke-width="4"/></g>`; }
function animals19(t, lt, o) { o = o || {}; let g = `<rect width="1920" height="1080" fill="#2a2420"/><rect y="760" width="1920" height="320" fill="#4a3a2e"/>` + [...Array(8)].map((_, i) => `<path d="M0 ${200 + i * 70} L1920 ${200 + i * 70}" stroke="#4a4038" stroke-width="3"/>`).join('');
  const A = [[(x) => dog19(x, 760, .9), 'DOG'], [(x) => rooster19(x, 760, 1.2), 'ROOSTER'], [(x) => monkey19(x, 760, 1.4), 'MONKEY'], [(x) => snake19(x, 740, 1.4, t), 'SNAKE']];
  A.forEach((a, i) => { const k = prog(lt, (o.step || .55) * i + .1, (o.step || .55) * i + .4); if (k <= 0) return; const x = 300 + i * 440; g += `<g opacity="${k}">${a[0](x)}${txt19(x, 900, 54, a[1], '#ffd27a')}<rect x="${x - 120}" y="940" width="240" height="40" fill="#e8dcc0" stroke="${INK}" stroke-width="3"/>${txt19(x, 970, 26, `No. ${i + 1}`, '#2a1e14', { sw: 0 })}</g>`; });
  if (o.q) g += `<g opacity="${prog(lt, .2, .6)}">${txt19(960, 300, 260, '?', '#e8705a', { sw: 14 })}</g>`;
  return g; }
function throwSack19(t, lt) { let g = sack19(t, lt); const k = prog(lt, .3, 1.6); if (k > 0) { const x = lerp(900, 1100, k), y = 980 - Math.sin(k * Math.PI) * 300 + k * -240;
  g = g.replace(/<g transform="translate\(900,980\)"[\s\S]*?<\/g>$/, '');
  g += k < 1 ? `<g transform="translate(${x},${y}) rotate(${k * 120}) scale(.7)" stroke="${INK}" stroke-width="6"><path d="M-140 0 Q-180 -150 -80 -230 Q0 -270 80 -230 Q180 -150 140 0Z" fill="#7a4a2a"/></g>` : '';
  if (k > .9) g += [...Array(14)].map((_, i) => `<circle cx="${1100 + (hash(i) - .5) * 200}" cy="${700 - prog(lt, 1.5, 2.4) * 120 * hash(i * 3)}" r="${8 + hash(i) * 10}" fill="#d8eef4" opacity="${1 - prog(lt, 1.6, 2.6)}"/>`).join('') + `<ellipse cx="1100" cy="720" rx="${60 + 160 * prog(lt, 1.5, 2.6)}" ry="${14 + 30 * prog(lt, 1.5, 2.6)}" fill="none" stroke="#d8eef4" stroke-width="5" opacity="${1 - prog(lt, 1.6, 2.8)}"/>`; }
  return g; }
function icons3_19(t, lt) { let g = sack19(t, lt) + dim15(.35); const I = [['EARTH', '#6a8a3a'], ['SKY', '#7ab0e0'], ['WATER', '#2a6aa8']];
  I.forEach((it, i) => { const x = 480 + i * 480, k = prog(lt, .3 + i * .5, .6 + i * .5); g += `<g opacity="${k}"><circle cx="${x}" cy="380" r="120" fill="${it[1]}" stroke="${INK}" stroke-width="8"/>${txt19(x, 560, 50, it[0])}${cross19(x, 380, .6, prog(lt, 1.8 + i * .2, 2.1 + i * .2))}</g>`; }); return g; }
function office19(t, lt, o) { o = o || {}; let g = `<rect width="1920" height="760" fill="#c8a878"/>` + [...Array(6)].map((_, i) => `<rect x="${100 + i * 340}" y="0" width="60" height="760" fill="#e0c898"/>`).join('') + `<rect y="760" width="1920" height="320" fill="#8a6a4a"/>` + `<g stroke="${INK}" stroke-width="6"><rect x="560" y="700" width="800" height="50" fill="#7a5232"/><rect x="600" y="750" width="40" height="260" fill="#5a3a22"/><rect x="1280" y="750" width="40" height="260" fill="#5a3a22"/></g>`;
  g += Q14('off19', 960, 1040, .95, { expr: o.expr || 'neutral', pose: o.pose || 'hold' });
  if (o.list) g += `<g transform="translate(960,40) scale(.62)">${list19(lt, o.list, { step: .1 })}</g>`;
  return g; }
function farm19(t, lt, o) { o = o || {}; let g = sky19('#8ab4dc', '#f2e8c8') + clouds13(t, 160) + `<path d="M0 620 Q500 540 1000 600 Q1500 650 1920 580 L1920 1080 L0 1080Z" fill="#8a9a5a"/>`;
  g += [...Array(12)].map((_, i) => `<g stroke="${INK}" stroke-width="4"><rect x="${100 + i * 160}" y="${640 + (i % 3) * 10}" width="10" height="70" fill="#5a3a22"/><circle cx="${105 + i * 160}" cy="${620 + (i % 3) * 10}" r="40" fill="#5a7a3a"/></g>`).join('');
  g += `<g stroke="${INK}" stroke-width="6"><rect x="1200" y="420" width="480" height="260" fill="#e0caa0"/><path d="M1180 420 L1440 330 L1700 420Z" fill="#a8523a"/><rect x="1400" y="560" width="70" height="120" fill="#5a3a22"/></g>` + `<rect y="860" width="1920" height="220" fill="#7a8a4a"/>`;
  if (o.people) g += QQ(o.people);
  return g; }
function basilica19(t, lt, o) { o = o || {}; let g = `<rect width="1920" height="1080" fill="#c8b490"/>` + [...Array(7)].map((_, i) => `<rect x="${60 + i * 300}" y="120" width="70" height="640" fill="#e8dcc0" stroke="${INK}" stroke-width="5"/>`).join('') + `<rect width="1920" height="120" fill="#a8946e"/><rect y="760" width="1920" height="320" fill="#8a7a5a"/>`;
  g += silRow(760, 110, 30, '#6a5a46', 4) + `<g stroke="${INK}" stroke-width="6"><rect x="1300" y="560" width="520" height="80" fill="#7a5232"/></g>` + QQ([['senator', 1400, 640, .5, { flip: true }], ['senator', 1560, 640, .5, { flip: true, expr: 'shock' }], ['senator', 1720, 640, .5, { flip: true }]]);
  if (o.cic !== false) g += Q14(o.old ? 'cicO' : 'cic19', o.cx || 800, 1040, .95, { pose: o.pose || 'point', expr: o.expr || 'determined', flip: true });
  if (o.rosc) g += Q14('rosc19', 380, 1040, .82, { expr: o.roscE || 'worried' });
  if (o.chry) g += Q14('chry19', 1240, 1040, .84, { expr: o.chryE || 'worried', flip: true });
  return g; }
function tablet19(t, lt) { let g = basilica19(t, lt, { cic: false }) + dim15(.5); const k = E(prog(lt, .2, .8));
  g += `<g transform="translate(960,${lerp(700, 520, k)}) rotate(${lerp(-10, -3, k)})" stroke="${INK}" stroke-width="8" opacity="${k}"><rect x="-260" y="-200" width="520" height="400" rx="14" fill="#c8a060"/><rect x="-230" y="-170" width="460" height="340" fill="#4a3a2a"/>${txt19(0, 100, 260, 'A', '#e8dcc0', { sw: 0 })}</g><g opacity="${prog(lt, .9, 1.3)}">${txt19(960, 880, 70, 'ABSOLVO · "I ACQUIT"', '#ffd27a')}</g>`;
  return g; }
// ---------- ENGLAND
function throneEng19(t, lt, o) { o = o || {}; let g = `<rect width="1920" height="1080" fill="#5a4a3a"/>` + [...Array(7)].map((_, i) => `<path d="M${120 + i * 280} 760 L${120 + i * 280} 260 Q${200 + i * 280} 120 ${280 + i * 280} 260 L${280 + i * 280} 760Z" fill="#3a2e26" stroke="${INK}" stroke-width="5"/>`).join('');
  g += [-1, 1].map(sd => `<g transform="translate(${960 + sd * 520},120)" stroke="${INK}" stroke-width="5"><rect x="-90" y="0" width="180" height="300" fill="#a8201a"/>${[0, 1, 2].map(i => `<path d="M-50 ${60 + i * 70} l30 -20 l30 20 l30 -20" stroke="${GOLD}" stroke-width="8" fill="none"/>`).join('')}</g>`).join('');
  g += `<rect y="760" width="1920" height="320" fill="#4a3426"/><g stroke="${INK}" stroke-width="7"><path d="M800 760 L800 340 Q960 240 1120 340 L1120 760Z" fill="#7a5232"/><rect x="830" y="560" width="260" height="60" fill="#a8201a"/></g>`;
  if (o.who) g += Q14(o.who, 960, 900, .95, { expr: o.expr || 'determined', pose: o.pose });
  if (o.scroll) g += paperDoc(1460, 560, .45, 6, [{ t: 'TREASON', s: 64 }, { t: 'ACT', s: 64 }, { t: '1351', s: 72 }], { rules: 5, seal: 1 });
  return g; }
function plot19(t, lt) { let g = `<rect width="1920" height="1080" fill="#14121a"/>` + lamp19(960, 120, t, 1.2) + `<rect y="800" width="1920" height="280" fill="#1e1a16"/><rect x="660" y="760" width="600" height="40" fill="#4a3426" stroke="${INK}" stroke-width="5"/>`;
  g += QQ([['lon3', 560, 1060, .9, { expr: 'worried', look: undefined }], ['fawkes19', 960, 1080, .9, { expr: 'determined' }], ['lon1', 1360, 1060, .9, { expr: 'worried', flip: true }]]);
  return g + `<rect width="1920" height="1080" fill="#05060e" opacity=".3"/>`; }
function hurdle19(t, lt) { let g = sky19('#7a8088', '#c8c0b0') + clouds13(t, 140, '#9aa0a8'); for (let i = 0; i < 7; i++) g += house13(i * 280 - 60, 780, 260, 300 + (i * 47 % 100), ['#c8b090', '#a89078', '#b8a080'][i % 3], i + 9);
  g += cobbles(780, '#7a7266') + silRow(800, 120, 22, '#3a3430', 6);
  const x = lerp(-300, 1200, E(prog(lt, 0, 4)));
  g += horse14(x + 380, 990, .7, t * 2, { col: '#2a2420', saddle: '#2a2420' }) + `<g stroke="${INK}" stroke-width="6"><path d="M${x + 260} 900 L${x - 60} 980" stroke-width="10"/><rect x="${x - 300}" y="960" width="260" height="40" fill="#7a5232" transform="rotate(-6 ${x - 170} 980)"/>${[0, 1, 2, 3, 4].map(i => `<path d="M${x - 290 + i * 60} 960 l0 40" stroke-width="5"/>`).join('')}</g>`;
  return g; }
function highland19(t, lt) { let g = sky19('#7a8ab0', '#d8dce0') + clouds13(t, 160, '#c8ccd8') + `<path d="M0 560 L300 380 L560 520 L860 340 L1200 520 L1500 400 L1920 560 L1920 1080 L0 1080Z" fill="#5a6a5a"/><path d="M0 720 Q600 640 1200 700 Q1600 740 1920 680 L1920 1080 L0 1080Z" fill="#6a7a4a"/>`;
  g += [...Array(20)].map((_, i) => `<path d="M${i * 100} 760 q8 -40 ${10 + Math.sin(t * 2 + i) * 6} -60" stroke="#8a7a5a" stroke-width="5" fill="none"/>`).join('') + Q14('wal19', 960, 1040, 1.0, { expr: 'determined', sword: true });
  return g + `<g transform="translate(1500,400)">${[0, 1].map(i => `<rect x="${-6}" y="0" width="12" height="260" fill="#5a3a22"/>`).join('')}<path d="M6 0 L200 ${Math.sin(t * 3) * 10} L200 130 L6 130Z" fill="#2a4aa8" stroke="${INK}" stroke-width="4"/><path d="M6 0 L200 130 M200 0 L6 130" stroke="#f2f2f2" stroke-width="18"/></g>`; }
function london19(t, lt, o) { o = o || {}; const n = o.night; let g = sky19(n ? '#0a0e22' : '#8a9ab0', n ? '#2a2a44' : '#e0dcd0') + (n ? stars(60, 5) : clouds13(t, 150, '#c8ccd4')) + birds13(t, n ? 0 : 6, 160, 2);
  g += `<g stroke="${INK}" stroke-width="5" opacity=".9"><rect x="1300" y="360" width="300" height="300" fill="${n ? '#2a2834' : '#b8aa94'}"/><rect x="1300" y="260" width="70" height="140" fill="${n ? '#2a2834' : '#b8aa94'}"/><rect x="1530" y="260" width="70" height="140" fill="${n ? '#2a2834' : '#b8aa94'}"/><path d="M1300 260 l35 -40 l35 40 M1530 260 l35 -40 l35 40" fill="${n ? '#2a2834' : '#a89a84'}"/>${[...Array(5)].map((_, i) => `<path d="M${1320 + i * 56} 640 L${1320 + i * 56} 460 Q${1340 + i * 56} 430 ${1360 + i * 56} 460 L${1360 + i * 56} 640Z" fill="${n ? '#ffcf7a' : '#5a5048'}" opacity="${n ? .5 : 1}"/>`).join('')}</g>`;
  for (let i = 0; i < 9; i++) g += house13(i * 150 - 40, 680, 130, 160 + (i * 31 % 80), n ? '#2a2630' : ['#c8b090', '#a89078', '#d8c0a0'][i % 3], i + 4);
  g += `<rect y="680" width="1920" height="400" fill="${n ? '#0e1424' : '#5a6a74'}"/>` + [...Array(16)].map((_, i) => `<path d="M${(i * 130 + t * 16) % 2100 - 100} ${710 + (i % 6) * 56} q40 -8 80 0" stroke="#c8d0d8" stroke-width="3" fill="none" opacity=".35"/>`).join('');
  // Old London Bridge with houses on it
  g += `<g stroke="${INK}" stroke-width="5"><rect x="0" y="780" width="1920" height="50" fill="${n ? '#2a2630' : '#a89a84'}"/>${[...Array(12)].map((_, i) => `<path d="M${i * 170} 830 L${i * 170} 900 L${i * 170 + 40} 900 L${i * 170 + 40} 830Z" fill="${n ? '#2a2630' : '#a89a84'}"/>`).join('')}${[...Array(16)].map((_, i) => `<rect x="${i * 120}" y="${700 - (i % 3) * 20}" width="100" height="${80 + (i % 3) * 20}" fill="${n ? '#3a3440' : ['#e0caa0', '#c8a888', '#d8b894'][i % 3]}"/><path d="M${i * 120 - 6} ${700 - (i % 3) * 20} L${i * 120 + 50} ${660 - (i % 3) * 20} L${i * 120 + 106} ${700 - (i % 3) * 20}Z" fill="${n ? '#2a2630' : '#7a4a3a'}"/>`).join('')}</g>`;
  if (n) g += [...Array(14)].map((_, i) => `<rect x="${30 + i * 136}" y="${720 - (i % 3) * 20}" width="16" height="20" fill="#ffcf7a" opacity="${.5 + .4 * Math.sin(t * 2 + i)}"/>`).join('');
  return g; }
function cellar19(t, lt, o) { o = o || {}; let g = `<rect width="1920" height="1080" fill="#1a1612"/>` + [...Array(6)].map((_, i) => `<path d="M${i * 380 - 100} 760 L${i * 380 - 100} 300 Q${i * 380 + 90} 120 ${i * 380 + 280} 300 L${i * 380 + 280} 760" fill="#2a241e" stroke="${INK}" stroke-width="6"/>`).join('') + `<rect y="760" width="1920" height="320" fill="#2a2018"/>`;
  for (let r = 0; r < 3; r++) for (let c = 0; c < 7; c++) { const x = 360 + c * 180 + (r % 2) * 90, y = 900 - r * 130; g += `<g stroke="${INK}" stroke-width="5"><ellipse cx="${x}" cy="${y}" rx="80" ry="64" fill="#7a5232"/><path d="M${x - 80} ${y - 20} L${x + 80} ${y - 20} M${x - 80} ${y + 20} L${x + 80} ${y + 20}" stroke="#3a3a40" stroke-width="8"/></g>`; }
  g += `<g transform="translate(260,${700 + Math.sin(t * 1.4) * 4})" stroke="${INK}" stroke-width="4"><rect x="-30" y="-60" width="60" height="80" fill="#3a3a40"/><rect x="-22" y="-50" width="44" height="60" fill="#ffcf7a"/></g><circle cx="260" cy="680" r="300" fill="#ffcf7a" opacity=".12"/>`;
  g += Q14('fawkes19', 300, 1060, .9, { expr: o.caught ? 'shock' : 'determined', pose: 'hold' });
  if (o.caught) g += QQ([['grd19', 1500, 1060, .9, { flip: true, expr: 'shout', pose: 'point' }], ['grd19', 1700, 1070, .9, { flip: true, expr: 'angry' }]]) + torch14(1600, 560, t, 1.4);
  if (o.num) g += dim15(.3) + bigNum(lt, 36, 'BARRELS OF GUNPOWDER', { count: true });
  return g; }
function towerL19(t, lt) { let g = sky19('#0a0e22', '#2a2a44') + stars(70, 9) + `<circle cx="1600" cy="200" r="60" fill="#f4f2e4"/>` + `<rect y="760" width="1920" height="320" fill="#141826"/>`;
  g += `<g stroke="${INK}" stroke-width="6"><rect x="560" y="300" width="800" height="480" fill="#4a4652"/>${[[560, 220], [1290, 220], [560, 220]].map(([x]) => '').join('')}${[560, 1290].map(x => `<rect x="${x}" y="200" width="70" height="580" fill="#4a4652"/><path d="M${x - 10} 200 L${x + 35} 130 L${x + 80} 200Z" fill="#3a3644"/>`).join('')}${[...Array(10)].map((_, i) => `<rect x="${600 + i * 76}" y="280" width="40" height="30" fill="#4a4652"/>`).join('')}<rect x="900" y="600" width="120" height="180" rx="60" fill="#1a1820"/></g>` + [...Array(4)].map((_, i) => `<rect x="${680 + i * 160}" y="420" width="24" height="44" rx="12" fill="${i === 2 ? '#ffcf7a' : '#1a1820'}"/>`).join('');
  return g; }
function yard19(t, lt, o) { o = o || {}; const a = o.angle || 'wide';
  if (a === 'wide') return gallows19(t, lt) + (o.vend ? QQ([['lon2', 260, 1060, .8, { expr: 'smile', pose: 'hold' }], ['lon1', 1700, 1060, .8, { expr: 'happy', flip: true }]]) : '');
  let g = gallows19(t, lt) + `<rect width="1920" height="1080" fill="#000" opacity=".1"/>`;
  if (a === 'crowd') g += QQ([['lon1', 380, 1100, 1.05, { expr: o.expr || 'neutral' }], ['lon2', 760, 1120, 1.1, { expr: o.expr || 'neutral' }], ['lon3', 1160, 1110, 1.05, { expr: o.expr || 'neutral', flip: true }], ['lon1', 1560, 1120, 1.1, { expr: o.expr || 'neutral', flip: true, look: LK('#3a4a3a', '#4e604e', '#667a66', '#2a2a2a', '#e8e0cc', SKE) }]]);
  if (a === 'pie') g += `<g stroke="${INK}" stroke-width="7"><ellipse cx="960" cy="760" rx="360" ry="120" fill="#c88a3a"/><path d="M600 760 Q960 560 1320 760" fill="#e0a850"/>${[0, 1, 2].map(i => `<path d="M${820 + i * 100} 660 l40 30" stroke-width="5"/>`).join('')}</g>` + `<path d="M960 600 Q${940 + Math.sin(t * 3) * 20} 500 960 400" stroke="#f2f2f2" stroke-width="8" fill="none" opacity=".4"/>`;
  if (a === 'ale') g += Q14('lon2', 960, 1060, 1.0, { expr: 'happy', pose: 'hold' }) + `<g stroke="${INK}" stroke-width="5"><rect x="1080" y="560" width="70" height="90" fill="#b8882a"/><rect x="1090" y="556" width="50" height="16" fill="#f2f2e8"/></g>`;
  if (a === 'guards') g += QQ([['grd19', 700, 1000, .7, { expr: 'determined' }], ['grd19', 1260, 1000, .7, { expr: 'determined', flip: true }]]) + `<g opacity=".9">${Q14('lon3', 980, 990, .68, { expr: 'sad' })}</g>`;
  if (a === 'ladder') g += `<g transform="translate(-200,0)"></g>`;
  return g; }
function bonfire19(t, lt) { let g = sky19('#0a0a1e', '#2a1a2a') + stars(50, 7); for (let i = 0; i < 5; i++) { const at = (t * .7 + i * .37) % 1.6, x = 300 + i * 340, y = 160 + (i % 2) * 80, r = at * 220; if (at < 1.2) g += [...Array(16)].map((_, j) => `<circle cx="${x + Math.cos(j / 16 * 6.28) * r}" cy="${y + Math.sin(j / 16 * 6.28) * r + at * at * 40}" r="6" fill="${['#ffd040', '#ff6a40', '#7ae0ff', '#ff7ad0', '#a0ff7a'][i]}" opacity="${1 - at / 1.2}"/>`).join(''); }
  g += `<rect y="760" width="1920" height="320" fill="#1a1410"/>` + silRow(900, 140, 24, '#0a0806', 8);
  g += `<g transform="translate(960,860)"><path d="M-260 60 L0 -80 L260 60Z" fill="#3a2a1a" stroke="${INK}" stroke-width="6"/>${fires13(t, 40, [-120, -40, 40, 120])}<g transform="translate(0,-120) scale(.5)">${Q14('lon1', 0, 0, 1, { expr: 'neutral', noShadow: true })}</g></g><circle cx="960" cy="780" r="420" fill="#ff9a40" opacity=".18"/>`;
  return g; }
// ---------- OTTOMAN
function topkapiDay19(t, lt, o) { o = o || {}; let g = topkapi19(t, lt, o).replace(/#060a1e/g, '#7aa8d8').replace(/#24284a/g, '#f2e2c0').replace(/#0e1430/g, '#3a7a9a').replace(/#141626/g, '#5a7a4a').replace(/#2a2838/g, '#d8c8a8').replace(/#3a3648/g, '#e0d0b0').replace(/#5a546a/g, '#a8a0a8').replace(/#625c74/g, '#b8b0b8').replace(/#4a4456/g, '#c8bca8').replace(/#4a4458/g, '#9a94a0').replace(/#5e5870/g, '#e8e0d0').replace(/#3a3448/g, '#8a8090').replace(/#6a6470/g, '#d8d0c0').replace(/#1e2036/g, '#7a8a6a').replace(/#14201a/g, '#2a4a2a');
  return g + birds13(t, 8, 160, 3); }
function gate19(t, lt, o) { o = o || {}; let g = sky19('#7aa8d8', '#f2e2c0') + clouds13(t, 150) + `<rect y="760" width="1920" height="320" fill="#c8b490"/>`;
  g += `<g stroke="${INK}" stroke-width="7"><rect x="360" y="300" width="1200" height="460" fill="#e8dcc0"/><path d="M300 300 L960 160 L1620 300Z" fill="#6a7a8a"/><path d="M300 300 Q960 220 1620 300" stroke="${GOLD}" stroke-width="10" fill="none"/>${[...Array(10)].map((_, i) => `<rect x="${400 + i * 116}" y="320" width="34" height="440" fill="#f2ead8"/>`).join('')}<path d="M820 760 L820 470 Q960 380 1100 470 L1100 760Z" fill="#3a2a22"/><path d="M820 470 Q960 380 1100 470" stroke="${GOLD}" stroke-width="12" fill="none"/></g>` + cypress19(200, 760, 400, t, '#2a3a22') + cypress19(1720, 760, 420, t, '#2a3a22');
  if (o.guards !== false) g += QQ([['jan', 700, 900, .62, { expr: 'determined', spear: true }], ['jan', 1220, 900, .62, { expr: 'determined', flip: true, spear: true }]]);
  if (o.crowd) g += crowd13(t, 1080, .7, ['cai1', 'cai2', 'cai3', 'merch18'], 9, 4, { expr: o.crowd });
  if (o.revolt) g += QQ([['jan', 300, 1080, .9, { expr: 'shout', pose: 'point' }], ['jan', 620, 1100, .95, { expr: 'angry' }], ['jan', 1320, 1100, .95, { expr: 'shout', flip: true }], ['jan', 1640, 1080, .9, { expr: 'angry', flip: true }]]) + torch14(460, 680, t, 1.6) + torch14(1480, 680, t + 1, 1.6) + `<rect width="1920" height="1080" fill="#ff7a30" opacity=".1"/>`;
  return g; }
function throneO19(t, lt, o) { o = o || {}; let g = tiles19(0, 0, 1920, 760, 100) + `<rect width="1920" height="760" fill="#0a0c1c" opacity="${o.dim === undefined ? .3 : o.dim}"/>`;
  g += `<g stroke="${INK}" stroke-width="7"><path d="M620 760 L620 360 Q960 120 1300 360 L1300 760Z" fill="#7a1e22"/><path d="M660 760 L660 380 Q960 170 1260 380 L1260 760" fill="none" stroke="${GOLD}" stroke-width="10"/><rect x="700" y="560" width="520" height="240" rx="20" fill="${GOLD}"/><rect x="720" y="600" width="480" height="70" rx="20" fill="#1e5a3a"/>${[740, 1180].map(x => `<rect x="${x - 14}" y="300" width="28" height="460" fill="${GOLD}"/>`).join('')}</g><rect y="760" width="1920" height="320" fill="#5a1e22"/><path d="M200 1080 L500 800 L1420 800 L1720 1080Z" fill="#8a1e22" stroke="${INK}" stroke-width="5"/>`;
  g += lamp19(400, 0, t, .9) + lamp19(1520, 0, t + 1, .9);
  if (o.who) g += Q14(o.who, 960, o.y || 940, o.s || 1.0, { expr: o.expr || 'determined', pose: o.pose, flip: o.flip });
  if (o.people) g += QQ(o.people);
  return g; }
function tree19(t, lt) { let g = `<rect width="1920" height="1080" fill="#efe6cc"/>` + [...Array(30)].map((_, i) => `<path d="M0 ${i * 40} L1920 ${i * 40}" stroke="#e0d6bc" stroke-width="2"/>`).join('');
  g += `<g opacity="${prog(lt, 0, .3)}">${Q14('meh3', 960, 420, .5, { expr: 'neutral', noShadow: true })}</g>${txt19(960, 470, 34, 'THE SULTAN', '#2a1e14', { sw: 0 })}`;
  const sons = [['ahm19', '#2a7a4a'], ['mus19', '#5a4a8a'], ['ibr19', '#8a4a2a'], ['ahm19', '#2a4a8a'], ['mus19', '#8a2a4a'], ['ibr19', '#4a6a2a']];
  sons.forEach((s, i) => { const x = 260 + i * 280, a = prog(lt, .4 + i * .25, .7 + i * .25); g += `<g opacity="${a}"><path d="M960 480 Q${960} 600 ${x} 680" stroke="#7a5a3a" stroke-width="6" fill="none"/><circle cx="${x}" cy="780" r="120" fill="${s[1]}" opacity=".18"/>${Q14(s[0], x, 980, .42, { expr: 'neutral', noShadow: true })}</g>`; });
  g += `<g opacity="${prog(lt, 2.2, 2.6)}">${txt19(960, 120, 60, 'ONE THRONE', '#a8201a', { sw: 0 })}<path d="M960 140 L960 300" stroke="#a8201a" stroke-width="10"/></g>`;
  return g; }
function harem19(t, lt) { let g = tiles19(0, 0, 1920, 760, 100) + `<rect width="1920" height="760" fill="#0a0c1c" opacity=".35"/><rect y="760" width="1920" height="320" fill="#3a2a22"/>`;
  [380, 960, 1540].forEach((x, i) => { g += `<g stroke="${INK}" stroke-width="6"><path d="M${x - 200} 760 L${x - 200} 360 Q${x} 220 ${x + 200} 360 L${x + 200} 760Z" fill="#4a2a3a"/></g>` + Q14(['kos19', 'julia19', 'kos19'][i], x - 60, 980, .7, { expr: 'neutral' }) + Q14(['ahm19', 'mus19', 'ibr19'][i], x + 70, 980, .45, { expr: 'neutral' }); });
  return g; }
function corridorDark19(t, lt, o) { return corridor19(t, lt, { adv: 0 }).replace(/<g transform="translate\([^)]*\) scale\(1,[^)]*\) translate[\s\S]*$/, '') + `<rect width="1920" height="1080" fill="#05060e" opacity="${(o && o.a) || .55}"/>`; }
function candles19(t, lt, o) { o = o || {}; let g = `<rect width="1920" height="1080" fill="#0a0a12"/>`; const n = o.n || 19, cols = Math.min(n, 10);
  for (let i = 0; i < n; i++) { const c = i % cols, r = Math.floor(i / cols), x = 960 + (c - (cols - 1) / 2) * 150, y = 520 + r * 240 - (n > cols ? 120 : 0); const out = o.out ? prog(lt, o.out[i] || 99, (o.out[i] || 99) + .3) : 0;
    g += `<g stroke="${INK}" stroke-width="4"><rect x="${x - 18}" y="${y}" width="36" height="120" fill="#efe6cc"/>${out < 1 ? `<circle cx="${x}" cy="${y - 50}" r="60" fill="#ffcf7a" opacity="${.15 * (1 - out)}" stroke="none"/><path d="M${x - 12} ${y - 4} Q${x - 14} ${y - 40} ${x + Math.sin(t * 9 + i) * 5} ${y - 70} Q${x + 14} ${y - 40} ${x + 12} ${y - 4}Z" fill="#ffb040" opacity="${1 - out}" stroke="none"/>` : `<path d="M${x} ${y - 6} Q${x + 20} ${y - 60} ${x - 6} ${y - 110}" stroke="#8a8a90" stroke-width="4" fill="none" opacity=".5"/>`}</g>`; }
  return g; }
function courtyard19(t, lt, o) { o = o || {}; const n = o.night; let g = sky19(n ? '#0a0e22' : '#8ab4dc', n ? '#2a2a44' : '#f2e8d0') + (n ? stars(40, 3) : '');
  g += `<g stroke="${INK}" stroke-width="7"><rect x="0" y="120" width="420" height="760" fill="#d8ccb0"/><rect x="1500" y="120" width="420" height="760" fill="#d8ccb0"/><rect x="420" y="260" width="1080" height="620" fill="#e0d4b8"/></g>` + [[120, 260], [260, 260], [1600, 260], [1740, 260], [560, 400], [760, 400], [1160, 400], [1360, 400]].map(([x, y]) => `<g stroke="${INK}" stroke-width="5"><path d="M${x - 46} ${y + 160} L${x - 46} ${y + 30} Q${x} ${y - 20} ${x + 46} ${y + 30} L${x + 46} ${y + 160}Z" fill="${n ? '#ffcf7a' : '#3a3040'}" opacity="${n ? .7 : 1}"/></g>` + bars19(x - 46, y, 92, 160, 3)).join('');
  if (n) g += `<rect width="1920" height="1080" fill="#0a0c1c" opacity=".45"/>`;
  g += `<rect y="880" width="1920" height="200" fill="${n ? '#2a2420' : '#c8b490'}"/><g stroke="${INK}" stroke-width="6"><ellipse cx="1500" cy="930" rx="220" ry="50" fill="#a8a49c"/><ellipse cx="1500" cy="920" rx="180" ry="36" fill="#4a7a9a"/><rect x="1480" y="820" width="40" height="100" fill="#a8a49c"/></g>` + cypress19(960, 880, 0, t);
  if (!n) g += `<path d="M960 0 L1500 0 L1100 880 L600 880Z" fill="#fff8e0" opacity=".12"/>`;
  if (o.who) g += QQ(o.who);
  return g; }
function tray19(t, lt) { let g = cage19(t, lt, { expr: 'smile', who: 'mus19', ps: .85 }); g += `<g stroke="${INK}" stroke-width="6"><ellipse cx="1180" cy="900" rx="170" ry="40" fill="${GOLD}"/>${[1100, 1180, 1260].map((x, i) => `<ellipse cx="${x}" cy="880" rx="44" ry="20" fill="${['#c8302a', '#e8b830', '#6a8a3a'][i]}"/>`).join('')}<rect x="400" y="860" width="160" height="40" fill="#2a4a8a"/><rect x="410" y="830" width="140" height="34" fill="#8a2a22"/></g>`;
  return g; }
function mute19s(t, lt) { let g = door19(t, lt, { light: 0 }).replace(/<rect width="1920" height="1080" fill="#ff9a40"[^>]*>/, '');
  const h = Math.sin(t * 5) * 20; g += QQ([['mute19', 560, 1060, 1.0, { expr: 'neutral', pose: 'wave', walk: t }], ['mute19', 1360, 1060, 1.0, { expr: 'neutral', flip: true, pose: 'point' }]]);
  return g + `<g opacity=".8">${txt19(960, 200, 54, '"NO SECRETS IN OR OUT"', '#f2e6c8')}</g>`; }
function yearsFlip19(t, lt, y0, y1, bg) { const k = E(prog(lt, .3, 3.0)); return (bg ? bg(t, lt) : '') + dim15(.45) + yearBig13(lt, Math.round(lerp(y0, y1, k)), ''); }
function body19(t, lt) { let g = corridor19(t, lt, { adv: 0 }); g = g.replace(/<\/g>$/, '');
  return corridorDark19(t, lt, { a: .2 }) + `<g transform="translate(960,${lerp(900, 980, E(prog(lt, 0, 3)))}) scale(${lerp(.7, 1, E(prog(lt, 0, 3)))})" stroke="${INK}" stroke-width="6"><rect x="-340" y="-30" width="680" height="30" fill="#7a5232"/><path d="M-300 -30 Q-300 -110 -200 -120 L200 -120 Q300 -110 300 -30Z" fill="#efe6cc"/><path d="M-260 -60 Q0 -90 260 -60" stroke="#c8bca4" stroke-width="5" fill="none"/></g>` + `<g transform="translate(960,${lerp(780, 870, E(prog(lt, 0, 3)))}) scale(${lerp(.42, .6, E(prog(lt, 0, 3)))})" stroke="${INK}" stroke-width="3"><ellipse cx="0" cy="0" rx="120" ry="34" fill="#c8bca4"/><path d="M-110 0 Q-130 -170 0 -180 Q130 -170 110 0 Q0 -40 -110 0Z" fill="#f4ecd8"/><path d="M-6 -170 L6 -170 L4 -220 L-4 -220Z" fill="#1a1a1a"/></g>` + QQ([['mute19', 520, 1080, .9, { expr: 'sad', pose: 'carry' }], ['mute19', 1400, 1080, .9, { expr: 'sad', pose: 'carry', flip: true }]]); }
function spend19(t, lt) { let g = throneO19(t, lt, { who: 'ibrA', expr: 'happy', pose: 'wave' }); g += [...Array(26)].map((_, i) => { const x = (hash(i) * 1920 + Math.sin(t + i) * 40), y = (hash(i * 3) * 1080 + t * 260) % 1180 - 80; return `<g transform="translate(${x},${y}) rotate(${t * 90 + i * 30})" stroke="${INK}" stroke-width="3"><circle r="18" fill="${GOLD}"/></g>`; }).join('');
  g += `<g stroke="${INK}" stroke-width="6"><path d="M200 900 Q260 760 380 800 Q460 760 500 900Z" fill="#8a6a4a"/><path d="M1500 900 L1520 760 L1580 760 L1600 900Z" fill="#c8a0d8"/><circle cx="1550" cy="740" r="24" fill="#d8b0e8"/></g>`; return g; }
function viennaSiege19(t, lt) { let g = sky19('#c8a070', '#f2e0c0') + clouds13(t, 160, '#e8d0b0') + `<path d="M0 620 Q900 580 1920 620 L1920 1080 L0 1080Z" fill="#7a8a5a"/>`;
  g += `<g stroke="${INK}" stroke-width="6"><path d="M1100 620 L1200 440 L1700 440 L1820 620Z" fill="#a8988a"/>${[...Array(8)].map((_, i) => `<rect x="${1220 + i * 60}" y="420" width="30" height="30" fill="#a8988a"/>`).join('')}<path d="M1420 440 L1420 300 L1460 240 L1500 300 L1500 440Z" fill="#8a7a6a"/></g>`;
  g += [...Array(10)].map((_, i) => `<g stroke="${INK}" stroke-width="4"><path d="M${100 + i * 90} 700 L${140 + i * 90} 620 L${180 + i * 90} 700Z" fill="#e8dcc0"/></g>`).join('') + smoke(t, 600, 620, 300, 300, 3, '#5a4a4a');
  g += hoplites19(t, 960, .5, 8, 'jan', true).replace(/spear/g, 'spear') + `<rect width="1920" height="1080" fill="#3a2a1a" opacity=".15"/>`;
  return g; }
function tourists19(t, lt) { let g = courtyard19(t, lt, {}); g += QQ([['modern', 520, 1060, .85, { expr: 'smile', pose: 'hold', walk: t }], ['modern', 1340, 1060, .85, { expr: 'happy', flip: true, look: LK('#c83a2a', '#e04a3a', '#f05a4a', '#2a2a3a', '#e04a3a') }], ['modern', 1600, 1080, .8, { expr: 'lookup', flip: true, look: LK('#2a6a8a', '#3a84a8', '#4a9ec0', '#d8c8a8', '#3a84a8') }]]);
  g += `<g stroke="${INK}" stroke-width="4"><rect x="600" y="700" width="40" height="70" rx="6" fill="#1a1a22"/><rect x="606" y="708" width="28" height="50" fill="#4a8ac8"/></g>`;
  g += `<g stroke="${INK}" stroke-width="5"><rect x="140" y="560" width="300" height="140" fill="#2a4a3a"/>${txt19(290, 620, 30, 'KAFES', '#f2e6c8', { sw: 0 })}${txt19(290, 664, 22, 'THE CAGE · HAREM', '#d8c8a0', { sw: 0 })}<rect x="280" y="700" width="20" height="180" fill="#3a3a3a"/></g>`;
  return g; }
function subscribe19(t, lt) { let g = topkapi19(t, lt, { tod: 'dusk' }) + dim15(.45); const k = E(prog(lt, .1, .5));
  g += `<g transform="translate(960,540) scale(${lerp(.7, 1, k)})" opacity="${k}" stroke="${INK}" stroke-width="8"><rect x="-300" y="-80" width="600" height="160" rx="30" fill="#cc1e1e"/>${txt19(0, 30, 80, 'SUBSCRIBE', '#fff', { f: 'Arial Black,Arial', sw: 0 })}</g>`; return g; }
function comment19(t, lt) { let g = montage19(t, 9) + dim15(.6); g += `<g opacity="${prog(lt, .1, .4)}">${txt19(960, 470, 70, 'WHICH ONE WOULD YOU CHOOSE?', '#ffd27a', { f: 'Arial Black,Arial', sw: 10 })}${txt19(960, 580, 44, 'TELL ME IN THE COMMENTS', '#f2e6c8')}</g>`; return g; }

function dust19(t, y) { let g = ''; for (let i = 0; i < 16; i++) { const x = (hash(i) * 2200 + t * (30 + hash(i * 3) * 40)) % 2200 - 140, r = 80 + hash(i * 5) * 120; g += `<ellipse cx="${x}" cy="${y + hash(i * 7) * 120}" rx="${r}" ry="${r * .35}" fill="#d8b884" opacity="${.18 + .1 * Math.sin(t + i)}"/>`; } return g; }
