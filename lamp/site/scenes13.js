// EP13 scene library: cast, backdrops, maps, generic composers
const LK = (a, b, c, tr, sh, extra) => Object.assign({ sweater0: a, sweater1: b, sweater2: c, trousers: tr, shirt: sh || b }, extra || {});
Object.assign(HATS, {
  diadem13: (o) => (o.beard ? BEARD(o.beardCol || '#3a2a20') : '') + `<path d="M-96 -44 Q0 -84 96 -44 L92 -26 Q0 -66 -92 -26Z" fill="#d8a83a"/>${[-60, -20, 20, 60].map(x => `<circle cx="${x}" cy="${-54 - (Math.abs(x) < 30 ? 8 : 0)}" r="8" fill="#f2ead8"/>`).join('')}`,
  crownB: (o) => (o.beard ? BEARD(o.beardCol || '#3a2a20') : '') + HATS.byzK(Object.assign({}, o, { beardCol: 'none' })).replace(/<path d="M-90 -6[^>]*\/><path d="M-30 34[^>]*\/>/, ''),
  crownQ: (o) => `<path d="M-90 -50 L-86 -128 Q0 -150 86 -128 L90 -50 Q0 -70 -90 -50Z" fill="#d8a83a"/>` + [-60, -30, 0, 30, 60].map(x => `<circle cx="${x}" cy="-118" r="10" fill="#f2ead8"/>`).join('') +
    [-1, 1].map(sd => `<path d="M${sd * 90} -60 L${sd * 98} 60" stroke="#f2ead8" stroke-width="7" stroke-dasharray="2 12" stroke-linecap="round"/>`).join(''),
  turbanW: (o) => (o.beard ? BEARD(o.beardCol || '#2a1c14') : '') + `<path d="M-104 -30 Q-124 -160 0 -168 Q124 -160 104 -30 Q0 -70 -104 -30Z" fill="#f2ead8"/>${[0, 1, 2].map(i => `<path d="M-100 ${-54 - i * 30} Q0 ${-104 - i * 24} 100 ${-54 - i * 30}" stroke="#c8bca4" stroke-width="5" fill="none"/>`).join('')}<path d="M-6 -150 L6 -150 L4 -190 L-4 -190Z" fill="${o.plume || '#b8302a'}"/>`,
  furhat: (o) => (o.beard ? BEARD(o.beardCol || '#2a1c14') : '') + `<path d="M-100 -40 Q-104 -130 0 -136 Q104 -130 100 -40 Q0 -64 -100 -40Z" fill="#6a4a2a"/><path d="M-104 -44 Q0 -76 104 -44 L104 -26 Q0 -58 -104 -26Z" fill="#a8885a"/>`,
  mail: (o) => (o.beard ? BEARD(o.beardCol || '#6a4a2a') : '') + `<path d="M-108 60 Q-118 -140 0 -142 Q118 -140 108 60 L86 40 Q92 -60 70 -70 L-70 -70 Q-92 -60 -86 40Z" fill="#8a8a86"/><path d="M-96 -60 Q-100 -150 0 -154 Q100 -150 96 -60 Q0 -84 -96 -60Z" fill="#a8a8a2"/><rect x="-6" y="-60" width="12" height="70" fill="#7a7a76"/>`,
  viking: (o) => BEARD(o.beardCol || '#c8883a') + `<path d="M-96 -40 Q-100 -150 0 -156 Q100 -150 96 -40 Q0 -64 -96 -40Z" fill="#8a8a86"/><rect x="-6" y="-46" width="12" height="80" fill="#6a6a66"/>`,
  hood: (o) => (o.beard ? BEARD(o.beardCol || '#4a3a2a') : '') + `<path d="M-118 60 Q-130 -150 0 -150 Q130 -150 118 60 L96 40 Q100 -96 0 -100 Q-100 -96 -96 40Z" fill="${o.hoodCol || '#2a2420'}"/>`,
  corno: (o) => BEARD('#e8e4dc') + `<path d="M-92 -44 Q-96 -120 -20 -150 Q60 -190 70 -120 Q96 -100 92 -44 Q0 -64 -92 -44Z" fill="#c83a2a"/><path d="M-92 -44 Q0 -64 92 -44 L92 -30 Q0 -50 -92 -30Z" fill="#d8a83a"/>`,
  tiara: (o) => BEARD(o.beardCol || '#1a1210') + `<path d="M-80 -60 L-70 -170 L70 -170 L80 -60 Q0 -78 -80 -60Z" fill="#d8a83a"/>${[-40, 0, 40].map(x => `<path d="M${x - 14} -170 L${x} -200 L${x + 14} -170Z" fill="#d8a83a"/>`).join('')}`,
  bare: (o) => o.beard ? BEARD(o.beardCol || '#3a2a20') : '',
});
Object.assign(CAST, {
  constI: { hat: 'diadem13', hairStyle: 'curly', look: LK('#7a1e2a', '#962834', '#b03a44', '#3a1438', '#d8a83a', { hair: '#3a2a1e', shoes: '#b8302a' }) },
  just: { hat: 'crownQ', hairStyle: 'tuft', look: LK('#4a1e5a', '#62287a', '#7e3a96', '#2a1438', '#d8a83a', { hair: '#5a3a22', shoes: '#b8302a' }) },
  theo: { dress: true, hat: 'crownQ', hairStyle: 'long', look: LK('#4a1e5a', '#62287a', '#7e3a96', '#62287a', '#d8a83a', { hair: '#1a1210', skin1: '#e8c4a0' }) },
  actress: { dress: true, hairStyle: 'long', look: LK('#b8505a', '#d0646e', '#e07a84', '#d0646e', '#f2ead8', { hair: '#1a1210', skin1: '#e8c4a0' }) },
  beli: { hat: 'byzHelm', hairStyle: 'none', beard: true, beardCol: '#3a2a1e', look: LK('#8a2a22', '#a43a30', '#be4a3e', '#4a3a2a', '#9a9a96') },
  herac: { hat: 'crownB', hairStyle: 'curly', beard: true, beardCol: '#a8885a', look: LK('#4a1e5a', '#62287a', '#7e3a96', '#2a1438', '#d8a83a', { hair: '#a8885a' }) },
  basil: { hat: 'crownB', hairStyle: 'curly', beard: true, beardCol: '#8a8278', look: LK('#5a5a56', '#76766e', '#8e8e86', '#2a1438', '#d8a83a', { hair: '#8a8278' }) },
  romanos: { hat: 'crownB', hairStyle: 'curly', beard: true, beardCol: '#3a2a1e', look: LK('#4a1e5a', '#62287a', '#7e3a96', '#2a1438', '#9a9a96', { hair: '#3a2a1e' }) },
  alexios: { hat: 'crownB', hairStyle: 'curly', beard: true, beardCol: '#2a1e16', look: LK('#4a1e5a', '#62287a', '#7e3a96', '#2a1438', '#d8a83a', { hair: '#2a1e16' }) },
  michael: { hat: 'crownB', hairStyle: 'curly', beard: true, beardCol: '#5a4a3a', look: LK('#4a1e5a', '#62287a', '#7e3a96', '#2a1438', '#d8a83a', { hair: '#5a4a3a' }) },
  manuel: { hat: 'crownB', hairStyle: 'curly', beard: true, beardCol: '#9a948a', look: LK('#3a2a4a', '#4a3a5e', '#5e4a74', '#2a1438', '#d8a83a', { hair: '#9a948a' }) },
  alp: { hat: 'furhat', hairStyle: 'none', beard: true, beardCol: '#1a1210', mustache: true, look: LK('#2a5a4a', '#367060', '#468a76', '#5a3a22', '#c8a040', { skin1: '#d4aa82' }) },
  arab: { hat: 'turbanW', hairStyle: 'none', beard: true, beardCol: '#1a1210', look: LK('#2a4a3a', '#3a5e4a', '#4a765e', '#c8bca4', '#8a8a86', { skin1: '#d0a47c' }), plume: '#2a7a4a' },
  pers: { hat: 'tiara', hairStyle: 'curly', look: LK('#7a5a1e', '#946e2a', '#ae863a', '#5a2a22', '#d8a83a', { hair: '#1a1210', skin1: '#d4aa82' }) },
  persS: { hat: 'furhat', hairStyle: 'none', beard: true, beardCol: '#1a1210', look: LK('#7a5a1e', '#946e2a', '#ae863a', '#5a2a22', '#8a8a86', { skin1: '#d4aa82' }) },
  crus: { hat: 'mail', hairStyle: 'none', look: LK('#c8c4b8', '#e2ded2', '#f2eee4', '#7a7a76', '#e2ded2') },
  dandolo: { hat: 'corno', hairStyle: 'none', look: LK('#9a2a22', '#b43a30', '#c84a3e', '#3a1e1a', '#d8a83a', { skin1: '#e8c8a8' }) },
  varang: { hat: 'viking', hairStyle: 'none', s: 1.08, look: LK('#3a4a6a', '#4a5e84', '#5e74a0', '#4a3a2a', '#8a8a86', { skin1: '#f0d0b0' }) },
  vlad: { hat: 'furhat', hairStyle: 'none', beard: true, beardCol: '#a8783a', mustache: true, look: LK('#6a2a22', '#843830', '#9e4a3e', '#3a2a1a', '#d8a83a', { skin1: '#f0d0b0' }) },
  bulg: { hat: 'furhat', hairStyle: 'none', beard: true, beardCol: '#2a1c14', look: LK('#4a4a3a', '#5e5e4a', '#76765e', '#3a2a1a', '#8a8a86') },
  monk: { hat: 'hood', hairStyle: 'none', beard: true, beardCol: '#4a3a2a', look: LK('#2a2420', '#3a322c', '#4a4038', '#2a2420', '#3a322c') },
  mehmed: { hat: 'turbanW', hairStyle: 'none', beard: true, beardCol: '#2a1c14', look: LK('#8a1e22', '#a42a2e', '#be3a3e', '#2a2a4a', '#d8a83a', { skin1: '#dcb08a' }) },
  orban: { hat: 'furhat', hairStyle: 'none', beard: true, beardCol: '#8a5a2a', mustache: true, look: LK('#5a4a3a', '#6e5c48', '#86705a', '#3a2a1a', '#c8bca4') },
  liut: { hat: 'bare', hairStyle: 'tuft', look: LK('#2a4a2a', '#3a5e3a', '#4a764a', '#3a2a1a', '#c8bca4', { hair: '#6a4a2a' }) },
  fisher: { hat: 'bare', hairStyle: 'curly', beard: true, beardCol: '#4a3a2a', look: LK('#8a7a5a', '#a08e6a', '#b8a47e', '#5a4a3a', '#c8bca4', { hair: '#4a3a2a' }) },
  mason: { hat: 'bare', hairStyle: 'tuft', look: LK('#9a8a6a', '#b0a07c', '#c8b890', '#6a5a4a', '#c8bca4', { hair: '#3a2a1e' }) },
  blue: { hat: 'bare', hairStyle: 'tuft', look: LK('#1e3a8a', '#2a4ca8', '#3a62c0', '#5a4a3a', '#2a4ca8', { hair: '#3a2a1e' }) },
  green: { hat: 'bare', hairStyle: 'curly', look: LK('#1e6a3a', '#2a8a4a', '#3aa45e', '#5a4a3a', '#2a8a4a', { hair: '#2a1e16' }) },
  townM: { hat: 'bare', hairStyle: 'curly', beard: true, beardCol: '#3a2a1e', look: LK('#7a5a3a', '#94704a', '#ae885a', '#4a3a2a', '#c8bca4', { hair: '#3a2a1e' }) },
  townW: { dress: true, hat: 'hood', hoodCol: '#6a4a5a', hairStyle: 'none', look: LK('#6a4a5a', '#845e70', '#9e7486', '#845e70', '#c8bca4') },
  scholar: { hat: 'hood', hoodCol: '#3a2a4a', hairStyle: 'none', beard: true, beardCol: '#9a948a', look: LK('#3a2a4a', '#4a3a5e', '#5e4a74', '#3a2a4a', '#c8bca4') },
  emp1: { hat: 'diadem13', hairStyle: 'curly', look: LK('#4a1e5a', '#62287a', '#7e3a96', '#2a1438', '#d8a83a', { hair: '#3a2a1e' }) },
});
const ARMOR13 = { emp: 'emp', beli: 'defB', herac: 'emp', basil: 'emp', romanos: 'emp', alexios: 'emp', defB: 'defB', jan: 'jan', crus: 'defB', varang: 'defB', arab: 'defB', persS: 'defB', bulg: 'defB' };
function Q(who, x, y, s, o) { o = o || {}; const c = CAST[who] || {}; const ss = s * (c.s || 1); const k = ARMOR13[who];
  let g = (c.cape || ['emp', 'constI', 'just', 'herac', 'basil', 'romanos', 'alexios', 'michael', 'manuel', 'beli', 'mehmed'].includes(who) ? cape13(x, y, ss, o.flip, who === 'beli' ? '#7a1e1a' : who === 'mehmed' ? '#5a1a1a' : '#3a1446') : '');
  g += person(who, x, y, s, Object.assign({ beardCol: c.beardCol, beard: c.beard, hoodCol: c.hoodCol, plume: c.plume }, o));
  if (k) g += arm13(k, x, y, ss, o.flip);
  if (who === 'crus') g += `<g transform="translate(${x},${y}) scale(${(o.flip ? -1 : 1) * ss},${ss}) translate(0,-428)"><rect x="-14" y="120" width="28" height="110" fill="#b8302a"/><rect x="-50" y="150" width="100" height="26" fill="#b8302a"/></g>`;
  if (o.sword) g += sword13(x + (o.flip ? -1 : 1) * 70 * ss, y - 250 * ss, ss * 1.1, o.swAng || -30);
  if (o.spear) g += spear13(x + (o.flip ? -1 : 1) * 60 * ss, y - 120 * ss, ss * 1.1, o.spAng || 0);
  if (o.axe) g += `<g transform="translate(${x + (o.flip ? -1 : 1) * 64 * ss},${y - 160 * ss}) rotate(${o.flip ? 20 : -20}) scale(${ss})" stroke="${INK}" stroke-width="4"><rect x="-5" y="-300" width="10" height="320" fill="#7a5a3a"/><path d="M0 -300 Q70 -320 80 -250 Q70 -200 0 -220Z" fill="#c8ccd0"/></g>`;
  if (o.shield) g += `<g transform="translate(${x - (o.flip ? -1 : 1) * 60 * ss},${y - 200 * ss}) scale(${ss})" stroke="${INK}" stroke-width="5"><ellipse rx="64" ry="80" fill="${o.shield === true ? '#a43a30' : o.shield}"/><circle r="16" fill="#c8a040"/></g>`;
  return g; }
// generic group: list of [who,x,y,s,opts]
const GRP = list => list.map(a => Q(a[0], a[1], a[2], a[3], a[4])).join('');
function crowd13(t, y, s, kinds, n, seed, o) { o = o || {}; const r = rnd2(seed || 5); let g = '';
  for (let i = 0; i < n; i++) { const x = -40 + i * (2000 / n) + r() * 30; g += Q(kinds[i % kinds.length], x, y + r() * 20, s * (0.9 + r() * .2), Object.assign({ expr: o.expr || 'neutral', flip: r() > .5, pose: o.pose ? (r() > .5 ? o.pose : 'idle') : 'idle', walk: o.walk ? t + i * .3 : 0 }, o.oo || {})); }
  return o.blur ? `<g filter="url(#b3)" opacity=".85">${g}</g>` : g; }
function silRow(y, h, n, col, seed, spears) { const r = rnd2(seed || 2); let g = `<g fill="${col}">`;
  for (let i = 0; i < n; i++) { const x = i * (1960 / n) - 20 + r() * 20, hh = h * (0.9 + r() * .2); g += `<ellipse cx="${x}" cy="${y - hh}" rx="${h * .12}" ry="${h * .14}"/><path d="M${x - h * .18} ${y} L${x - h * .14} ${y - hh * .8} Q${x} ${y - hh * .95} ${x + h * .14} ${y - hh * .8} L${x + h * .18} ${y}Z"/>`;
    if (spears) g += `<rect x="${x + h * .1}" y="${y - hh * 1.9}" width="${h * .03}" height="${hh * 1.6}"/>`; }
  return g + '</g>'; }
// ---------- backdrops (all painted in code)
function sky13(c0, c1) { return `<defs><linearGradient id="sk13" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c0}"/><stop offset="1" stop-color="${c1}"/></linearGradient></defs><rect width="1920" height="1080" fill="url(#sk13)"/>`; }
function clouds13(t, y, col) { return cloudsB(t, y, col || '#f4ece0', .55); }
function bgPalace(t, o) { o = o || {}; let g = `<rect width="1920" height="1080" fill="#5a3a2a"/><rect width="1920" height="760" fill="#b8903a"/>`;
  for (let i = 0; i < 40; i++) for (let j = 0; j < 14; j++) if ((i + j) % 3 === 0) g += `<rect x="${i * 48}" y="${j * 54}" width="44" height="50" fill="#d8b04a" opacity=".5"/>`;
  g += [160, 560, 1360, 1760].map(x => `<g stroke="${INK}" stroke-width="5"><rect x="${x - 50}" y="80" width="100" height="680" fill="#c8bca4"/><rect x="${x - 70}" y="60" width="140" height="40" fill="#a8988a"/><rect x="${x - 70}" y="740" width="140" height="30" fill="#a8988a"/></g>`).join('');
  g += `<path d="M0 0 Q300 260 120 760 L0 760Z M1920 0 Q1620 260 1800 760 L1920 760Z" fill="#4a1a5a" stroke="${INK}" stroke-width="5"/>`;
  if (o.throne !== false) g += `<g stroke="${INK}" stroke-width="6"><path d="M800 300 Q960 160 1120 300 L1120 760 L800 760Z" fill="#d8a83a"/><rect x="840" y="560" width="240" height="60" fill="#62287a"/></g>`;
  if (o.lions) g += [760, 1160].map((x, i) => `<g transform="translate(${x},720) scale(${i ? -1 : 1},1)" stroke="${INK}" stroke-width="5"><path d="M-60 0 L-60 -80 Q-40 -150 30 -140 Q80 -120 70 -60 L60 0Z" fill="#e0b84a"/><circle cx="40" cy="-110" r="46" fill="#c8982a"/><circle cx="52" cy="-118" r="6" fill="${INK}"/>${o.roar ? `<path d="M70 -96 L96 -86 L70 -76Z" fill="#7a1a1a"/>` : ''}<path d="M-60 -60 Q-110 -${o.roar ? 120 : 70} -100 -140" stroke-width="10" fill="none"/></g>`).join('');
  return g + `<rect y="760" width="1920" height="320" fill="#6a4a3a"/>` + [...Array(10)].map((_, i) => `<path d="M${i * 220 - 200} 1080 L${960} 760" stroke="#000" stroke-width="3" opacity=".12"/>`).join(''); }
function house13(x, base, w, h, col, seed) { const r = rnd2(seed); let g = `<g stroke="${INK}" stroke-width="5"><rect x="${x}" y="${base - h}" width="${w}" height="${h}" fill="${col}"/><path d="M${x - 14} ${base - h} L${x + w / 2} ${base - h - 70} L${x + w + 14} ${base - h}Z" fill="#a8523a"/>`;
  for (let i = 0; i < Math.floor(w / 90); i++) g += `<rect x="${x + 30 + i * 90}" y="${base - h + 50}" width="34" height="56" rx="16" fill="#2a1e16"/>`;
  return g + `<rect x="${x + w / 2 - 30}" y="${base - 120}" width="60" height="120" fill="#5a3a22"/></g>`; }
function bgCity(t, o) { o = o || {}; const tod = o.tod || 'day'; const S = { day: ['#7ab0d8', '#e8dcc0'], dusk: ['#3a2a4a', '#e09a5a'], night: ['#0e1028', '#4a2a3a'], grey: ['#8a8a8a', '#c8c0b0'] }[tod];
  let g = sky13(S[0], S[1]) + (tod === 'day' ? clouds13(t, 140) : '') + `<g opacity=".8">${skyline13(560, tod === 'night' ? '#2a2026' : '#b89a7a')}</g>`;
  const cols = ['#d8c4a0', '#c8a888', '#e0ccaa', '#b8987a', '#d0b494'];
  for (let i = 0; i < 6; i++) g += house13(-60 + i * 340, 820, 300, 300 + (i * 53 % 120), cols[i % 5], i + 3);
  g += `<rect y="820" width="1920" height="260" fill="${tod === 'night' ? '#2a2420' : '#a89880'}"/>` + cobbles(860, tod === 'night' ? '#3a322c' : '#bcae94');
  if (o.fire) g += fires13(t, 700, [200, 900, 1600]) + smoke(t, 700, 600, 500, 400, 4, '#3a2a2a');
  if (o.empty) g += `<rect width="1920" height="1080" fill="#6a6a5a" opacity=".2"/>`;
  return g; }
function bgHippo(t, o) { o = o || {}; let g = sky13('#7ab0d8', '#f0dcb0') + clouds13(t, 120);
  g += `<path d="M-40 300 L1960 300 L1960 760 L-40 760Z" fill="#c8b490" stroke="${INK}" stroke-width="5"/>`;
  for (let r = 0; r < 6; r++) g += `<path d="M-40 ${330 + r * 70} L1960 ${330 + r * 70}" stroke="#a8946e" stroke-width="6"/>` + silRow(390 + r * 70, 46, 46, ['#2a4ca8', '#2a8a4a', '#8a6a4a'][r % 3], r + 9);
  g += `<rect y="760" width="1920" height="320" fill="#d8b884"/><g stroke="${INK}" stroke-width="5"><path d="M940 760 L950 380 L970 360 L990 380 L1000 760Z" fill="#c89a7a"/></g>`;
  if (o.fire) g += fires13(t, 330, [300, 1500]) + smoke(t, 900, 300, 500, 500, 7, '#4a3a3a');
  return g; }
function bgChurch(t, o) { o = o || {}; let g = `<rect width="1920" height="1080" fill="#3a2a1e"/>`;
  g += `<path d="M260 760 L260 460 Q960 -200 1660 460 L1660 760Z" fill="#c8a45a" stroke="${INK}" stroke-width="6"/><path d="M420 760 L420 520 Q960 40 1500 520 L1500 760Z" fill="#a8843a" opacity=".6"/>`;
  for (let i = 0; i < 20; i++) { const a = Math.PI * (0.08 + i * .042), x = 960 - Math.cos(a) * 640, y = 470 - Math.sin(a) * 560; g += `<rect x="${x - 10}" y="${y - 22}" width="20" height="44" rx="10" fill="#fff4c8"/>`; }
  if (o.rays !== false) g += [...Array(6)].map((_, i) => `<path d="M${700 + i * 100} 120 L${560 + i * 160} 1080 L${620 + i * 160} 1080 L${730 + i * 100} 120Z" fill="#fff0b0" opacity="${.08 + .04 * Math.sin(t + i)}"/>`).join('');
  g += [380, 1540].map(x => `<rect x="${x - 44}" y="420" width="88" height="360" fill="#6a2a3a" stroke="${INK}" stroke-width="5"/>`).join('') + `<rect y="760" width="1920" height="320" fill="#8a7a62"/>`;
  if (o.candles) g += [...Array(14)].map((_, i) => `<rect x="${200 + i * 110}" y="${780 - (i % 2) * 20}" width="10" height="40" fill="#f2ead8"/><ellipse cx="${205 + i * 110}" cy="${772 - (i % 2) * 20}" rx="6" ry="12" fill="#ffb040" opacity="${.8 + .2 * Math.sin(t * 8 + i)}"/>`).join('');
  return g; }
function bgField(t, o) { o = o || {}; const S = o.night ? ['#14182e', '#5a3a3a'] : o.desert ? ['#d8b88a', '#f0d8a8'] : ['#8ab8d8', '#efe2c4'];
  let g = sky13(S[0], S[1]) + (o.night ? '' : clouds13(t, 160, o.desert ? '#f4e0b8' : null)) + hills(560, o.desert ? '#c8a46a' : '#8a9a5a', 4) + land(700, o.desert ? '#d8b47a' : '#a8a86a', o.desert ? '#c8a46a' : '#98985a');
  if (o.storm) g += [...Array(30)].map((_, i) => { const x = (i * 97 + t * 300) % 2200 - 140, y = 300 + (i * 53 % 600); return `<path d="M${x} ${y} q60 -10 120 0" stroke="#e8d0a0" stroke-width="${6 + i % 4}" opacity=".5" fill="none"/>`; }).join('') + `<rect width="1920" height="1080" fill="#d8b070" opacity=".28"/>`;
  return g; }
function bgSea(t, o) { o = o || {}; const S = o.night ? ['#0e1028', '#3a2a3a', '#1a2238'] : ['#8ab8d8', '#efe2c4', '#4a7a9a'];
  let g = sky13(S[0], S[1]) + (o.night ? stars(40, 2) : clouds13(t, 150)) + (o.city !== false ? `<g opacity=".85">${skyline13(600, o.night ? '#2a2026' : '#a88a6a')}</g>` : '') + `<rect y="600" width="1920" height="480" fill="${S[2]}"/>`;
  for (let i = 0; i < 18; i++) g += `<path d="M${(i * 150 + t * 30) % 2100 - 100} ${650 + (i % 6) * 70} q30 -10 60 0" stroke="#fff" stroke-width="3" fill="none" opacity=".35"/>`;
  if (o.dock) g += `<path d="M-20 930 L1940 900 L1940 1080 L-20 1080Z" fill="#c8b088" stroke="${INK}" stroke-width="5"/>` + [...Array(12)].map((_, i) => `<rect x="${i * 170}" y="${905 - i * 1.5}" width="150" height="26" fill="#8a6a4a" stroke="${INK}" stroke-width="3"/>`).join('');
  return g; }
function galley13(x, y, s, t, col) { const b = Math.sin((t || 0) * 1.6 + x) * 5; return `<g transform="translate(${x},${y + b}) scale(${s})" stroke="${INK}" stroke-width="5"><path d="M-300 -10 Q-220 70 0 76 Q220 70 320 -30 L260 -20 Q0 0 -260 -14Z" fill="${col || '#5a3a22'}"/>` +
  [...Array(9)].map((_, i) => `<path d="M${-200 + i * 50} 30 L${-230 + i * 50 + 10 * Math.sin((t || 0) * 3 + i)} 110" stroke-width="5"/>`).join('') + `<rect x="-6" y="-300" width="12" height="290" fill="#4a2e1a"/><path d="M-150 -280 L150 -280 L120 -80 L-120 -80Z" fill="#e8dcc0"/><path d="M300 -30 L380 -10 L300 10Z" fill="#c8a040"/></g>`; }
function greekFire13(t, lt, x, y, dir) { const k = clamp(lt / .6); let g = '';
  for (let i = 0; i < 18; i++) { const u = i / 18 * k; const px = x + dir * u * 700, py = y - Math.sin(u * Math.PI) * 120 + u * 140; g += `<circle cx="${px}" cy="${py}" r="${18 + i * 2.2}" fill="${i % 2 ? '#ff8a20' : '#ffd040'}" opacity=".9"/>`; }
  return g; }
function waterFire(t, x0, x1, y) { let g = ''; for (let x = x0; x < x1; x += 70) { const h = 80 + 50 * Math.sin(t * 8 + x); g += `<path d="M${x} ${y} Q${x + 15} ${y - h * .6} ${x + 30 + 8 * Math.sin(t * 6 + x)} ${y - h} Q${x + 45} ${y - h * .5} ${x + 60} ${y}Z" fill="${(x / 70) % 2 ? '#ffb040' : '#ff6a20'}"/>`; } return g; }
function bgParch(t) { return `<rect width="1920" height="1080" fill="#d8c49a"/><rect width="1920" height="1080" fill="#7a5a2a" opacity=".12"/>` + [...Array(14)].map((_, i) => `<path d="M0 ${i * 80 + 30} Q960 ${i * 80 + 20} 1920 ${i * 80 + 40}" stroke="#a88a5a" stroke-width="2" opacity=".25" fill="none"/>`).join(''); }
function bgRoom(t, o) { o = o || {}; return `<rect width="1920" height="1080" fill="${o.wall || '#5a4a3a'}"/>` + [...Array(12)].map((_, i) => `<rect x="${i * 170}" y="0" width="160" height="760" fill="#000" opacity="${i % 2 ? .05 : 0}"/>`).join('') +
  `<rect x="760" y="160" width="400" height="300" rx="160" fill="${o.win || '#2a3a5a'}" stroke="${INK}" stroke-width="6"/><rect y="760" width="1920" height="320" fill="${o.floor || '#4a3a2a'}"/>` + (o.candle ? `<rect x="1500" y="600" width="16" height="70" fill="#f2ead8"/><ellipse cx="1508" cy="588" rx="10" ry="20" fill="#ffb040" opacity="${.85 + .15 * Math.sin(t * 9)}"/>` : ''); }
function bgBuild(t, lt) { let g = sky13('#8ab8d8', '#f0e0c0') + clouds13(t, 130) + `<rect y="760" width="1920" height="320" fill="#b8a07a"/>`;
  g += `<g stroke="${INK}" stroke-width="5"><rect x="560" y="${760 - 300 - lt * 30}" width="800" height="${300 + lt * 30}" fill="#d8c4a0"/></g>`;
  for (let i = 0; i < 9; i++) g += `<rect x="${540 + i * 100}" y="360" width="8" height="400" fill="#7a5a3a"/>`; for (let j = 0; j < 4; j++) g += `<rect x="530" y="${400 + j * 100}" width="860" height="8" fill="#7a5a3a"/>`;
  g += [300, 1600].map(x => `<g stroke="${INK}" stroke-width="5"><rect x="${x}" y="200" width="16" height="560" fill="#6a4a2a"/><path d="M${x} 210 L${x + (x < 900 ? 300 : -300)} 260" stroke-width="10"/><path d="M${x + (x < 900 ? 280 : -280)} 260 L${x + (x < 900 ? 280 : -280)} ${420 + 40 * Math.sin(t * 2)}" stroke-width="3"/><rect x="${x + (x < 900 ? 250 : -310)}" y="${420 + 40 * Math.sin(t * 2)}" width="60" height="40" fill="#c8bca4"/></g>`).join('');
  return g; }
function bgCamp(t, o) { o = o || {}; let g = bgField(t, o); for (let i = 0; i < 7; i++) { const x = 100 + i * 270, y = 700 + (i % 2) * 30; g += `<path d="M${x - 110} ${y} L${x} ${y - 170} L${x + 110} ${y}Z" fill="${i % 2 ? '#e8dcc0' : '#d0c0a0'}" stroke="${INK}" stroke-width="5"/><path d="M${x} ${y - 170} L${x} ${y - 230}" stroke="${INK}" stroke-width="4"/><path d="M${x} ${y - 230} L${x + 50} ${y - 215} L${x} ${y - 200}Z" fill="${o.flag || '#b8302a'}"/>`; } return g; }
// ---------- maps
function map13(t, lt, o) { o = o || {}; const y = o.y || '600';
  let g = `<rect width="1920" height="1080" fill="#9cc8dc"/>` + [...Array(10)].map((_, i) => `<path d="M0 ${i * 120 + 40} Q960 ${i * 120 + 20} 1920 ${i * 120 + 50}" stroke="#b8dcea" stroke-width="3" fill="none" opacity=".6"/>`).join('');
  g += `<path d="${LAND13[y]}" fill="#efe2c2" stroke="#efe2c2" stroke-width="2"/><path d="${LAND13[y]}" fill="none" stroke="#c8b48a" stroke-width="1.2" opacity=".6"/>`;
  (o.L || []).forEach((l, i) => { const a = l.at === undefined ? 1 : prog(lt, l.at, l.at + .35); const glow = l.at !== undefined ? clamp(1 - (lt - l.at - .35) / 1.2) : 0; if (a <= 0) return;
    g += `<path d="${M13[l.k]}" fill="${l.c}" opacity="${a * (l.op || .82)}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>` + (glow > 0 ? `<path d="${M13[l.k]}" fill="none" stroke="#ffd860" stroke-width="10" opacity="${glow}"/>` : ''); });
  (o.lab || []).forEach(l => { const a = prog(lt, l[3] || .4, (l[3] || .4) + .4); g += `<text x="${l[1]}" y="${l[2]}" text-anchor="middle" font-family="Georgia,serif" font-weight="bold" font-size="${l[4] || 44}" fill="#fff" stroke="${INK}" stroke-width="7" paint-order="stroke" opacity="${a}" letter-spacing="2">${l[0]}</text>`; });
  (o.cities || []).forEach(c => { const p = CITY13[c]; const a = prog(lt, .3, .7); g += `<g opacity="${a}"><path d="M${p[0]} ${p[1] - 16} L${p[0] + 5} ${p[1] - 5} L${p[0] + 16} ${p[1]} L${p[0] + 5} ${p[1] + 5} L${p[0]} ${p[1] + 16} L${p[0] - 5} ${p[1] + 5} L${p[0] - 16} ${p[1]} L${p[0] - 5} ${p[1] - 5}Z" fill="#ffd040" stroke="${INK}" stroke-width="3"/><text x="${p[0]}" y="${p[1] - 26}" text-anchor="middle" font-family="Georgia,serif" font-weight="bold" font-size="30" fill="#fff" stroke="${INK}" stroke-width="6" paint-order="stroke">${c}</text></g>`; });
  (o.arrows || []).forEach(a => { const k = E(prog(lt, a[4] || .5, (a[4] || .5) + 1.2)); const x = lerp(a[0], a[2], k), yy = lerp(a[1], a[3], k); const an = Math.atan2(a[3] - a[1], a[2] - a[0]) * 180 / Math.PI;
    g += `<path d="M${a[0]} ${a[1]} L${x} ${yy}" stroke="${a[5] || '#b8302a'}" stroke-width="14" stroke-linecap="round" stroke-dasharray="1 0"/>` + (k > .05 ? `<path d="M0 -22 L36 0 L0 22Z" fill="${a[5] || '#b8302a'}" stroke="${INK}" stroke-width="3" transform="translate(${x},${yy}) rotate(${an})"/>` : ''); });
  return g; }
const PURP = '#7a3a9a', PURL = '#9a5aba';
function mapZ(cityOrXY, z) { const p = typeof cityOrXY === 'string' ? CITY13[cityOrXY] : cityOrXY; return lt => [p[0], p[1], z]; }
// ---------- cards
function yearBig13(lt, y, sub) { const a = prog(lt, .1, .5); return `<g opacity="${a}"><text x="960" y="600" text-anchor="middle" font-family="Georgia,serif" font-weight="bold" font-size="${220}" fill="#f2ead8" stroke="${INK}" stroke-width="12" paint-order="stroke">${y}</text>${sub ? `<text x="960" y="700" text-anchor="middle" font-family="Georgia,serif" font-size="56" fill="#ffd27a" stroke="${INK}" stroke-width="8" paint-order="stroke" letter-spacing="6">${sub}</text>` : ''}</g>`; }
function coin13(x, y, s, t, label) { const sp = Math.cos(t * 2); return `<g transform="translate(${x},${y}) scale(${s * Math.max(.15, Math.abs(sp))},${s})" stroke="${INK}" stroke-width="6"><circle r="160" fill="#e8b83a"/><circle r="130" fill="none" stroke="#b8882a" stroke-width="8"/>${sp > 0 ? `<circle cy="-20" r="56" fill="#d8a83a"/><path d="M-50 70 Q0 30 50 70" fill="#d8a83a"/>` : `<path d="M0 -70 L0 70 M-50 -10 L50 -10" stroke-width="14"/>`}</g>` + (label ? `<text x="${x}" y="${y + 230 * s}" text-anchor="middle" font-family="Georgia,serif" font-weight="bold" font-size="54" fill="#f2ead8" stroke="${INK}" stroke-width="8" paint-order="stroke">${label}</text>` : ''); }
function icon13(x, y, s, rot) { return `<g transform="translate(${x},${y}) rotate(${rot || 0}) scale(${s})" stroke="${INK}" stroke-width="5"><rect x="-110" y="-150" width="220" height="300" fill="#c8982a"/><rect x="-90" y="-130" width="180" height="260" fill="#5a2a3a"/><circle cy="-40" r="70" fill="#e8c048"/><circle cy="-40" r="44" fill="#d8b08a"/><path d="M-60 130 Q0 10 60 130Z" fill="#2a3a7a"/></g>`; }
function cannon13(x, y, s, flash) { return `<g transform="translate(${x},${y}) scale(${s})" stroke="${INK}" stroke-width="6"><circle cx="-120" cy="40" r="60" fill="#5a3a22"/><circle cx="160" cy="40" r="60" fill="#5a3a22"/><path d="M-300 -60 L420 -110 L440 30 L-300 40Z" fill="#a8783a"/>${[-200, 0, 200, 380].map(x2 => `<rect x="${x2}" y="-100" width="22" height="140" fill="#8a5a2a"/>`).join('')}<ellipse cx="440" cy="-40" rx="26" ry="70" fill="#1a120c"/></g>` + (flash ? flash : ''); }
function chain13(y, t) { let g = ''; for (let i = 0; i < 40; i++) g += `<ellipse cx="${i * 50}" cy="${y + Math.sin(i * .3) * 14}" rx="28" ry="16" fill="none" stroke="#5a5a56" stroke-width="10"/>`; return g; }
function hillShips(t, lt) { const k = clamp(lt / 6); let g = sky13('#0e1028', '#3a2a4a') + stars(50, 5) + `<circle cx="1600" cy="160" r="50" fill="#e8dcc0"/>` + `<path d="M-40 900 Q600 380 1100 420 Q1500 460 1960 900 L1960 1080 L-40 1080Z" fill="#2a3a2a" stroke="${INK}" stroke-width="5"/>`;
  for (let i = 0; i < 14; i++) { const x = 100 + i * 130, yy = 900 - Math.sin((x + 40) / 1960 * Math.PI) * 470; g += `<rect x="${x - 60}" y="${yy - 4}" width="120" height="14" fill="#7a5a3a" transform="rotate(${(x < 1100 ? -1 : 1) * 25} ${x} ${yy})"/>`; }
  for (let i = 0; i < 3; i++) { const u = clamp(k * 1.2 - i * .25), x = lerp(-200, 2100, u), yy = 900 - Math.sin(clamp((x + 40) / 1960) * Math.PI) * 470; g += `<g transform="rotate(${x < 1100 ? -22 : 22} ${x} ${yy})">${galley13(x, yy - 60, .5, 0)}</g>`; }
  return g + silRow(1060, 90, 22, '#141418', 3) + fires13(t, 1000, [300, 1700]); }
function eclipse13(t, lt) { const k = E(prog(lt, .3, 3)); return sky13('#050712', '#1a1a2e') + stars(80, 9) + `<circle cx="960" cy="420" r="150" fill="#e8dcc0"/><circle cx="${lerp(1260, 960, k)}" cy="${lerp(380, 420, k)}" r="150" fill="#3a1a1a" opacity=".92"/>` + `<g opacity=".9">${skyline13(900, '#141016')}</g>`; }
function endCard13(lt, next) { const a = prog(lt, .2, .6); return `<rect width="1920" height="1080" fill="#0d0b09" opacity=".8"/><g opacity="${a}"><text x="960" y="430" text-anchor="middle" font-family="Georgia,serif" font-size="54" fill="#ffd27a" letter-spacing="8">NEXT</text><text x="960" y="540" text-anchor="middle" font-family="Georgia,serif" font-weight="bold" font-size="54" fill="#f2ead8">${next}</text><rect x="760" y="640" width="400" height="90" rx="12" fill="#b8302a"/><text x="960" y="700" text-anchor="middle" font-family="Georgia,serif" font-weight="bold" font-size="44" fill="#fff">SUBSCRIBE</text></g>`; }

// ---------- shot helpers
const B = (fn, o) => (t, lt) => fn(t, o || {});
const SC = (bg, list, extra) => (t, lt) => bg(t, lt) + GRP(list || []) + (extra ? extra(t, lt) : '');
const CU = (bg, who, o) => (t, lt) => bg(t, lt) + Q(who, (o && o.x) || 960, (o && o.y) || 1620, (o && o.s) || 2.2, Object.assign({ blink: t }, o || {})) + (o && o.extra ? o.extra(t, lt) : '');
const M = o => (t, lt) => map13(t, lt, o);
const ZC = (c, z0, z1, d) => lt => { const p = typeof c === 'string' ? CITY13[c] : c; return [p[0], p[1], lerp(z0, z1, E(lt / (d || 4)))]; };
const CAP = (bg, text) => (t, lt) => bg(t, lt);
const QT = (bg, q, who) => (t, lt) => bg(t, lt) + quoteA(lt, q, who);
const NUM = (bg, n, sub, cnt) => (t, lt) => bg(t, lt) + `<rect width="1920" height="1080" fill="#000" opacity=".35"/>` + bigNum(lt, n, sub, { count: cnt });
const YR = (bg, y, sub) => (t, lt) => bg(t, lt) + `<rect width="1920" height="1080" fill="#000" opacity=".3"/>` + yearBig13(lt, y, sub);
const PP = (lon, lat) => PR13(lon, lat);
const ARMY = (kind, y, s, n, o) => (t, lt) => crowd13(t, y, s, kind, n, 7, o);

function wallSection(lt, st) { const hl = (i) => st === i ? `stroke="#d8a020" stroke-width="12"` : `stroke="${INK}" stroke-width="6"`; const a = (i) => st >= i || st === 0 ? 1 : .25;
  return `<g transform="translate(0,-60)"><rect x="100" y="760" width="1720" height="40" fill="#8a7a5a"/>` +
  `<g opacity="${a(1)}"><path d="M220 760 L260 860 L560 860 L600 760Z" fill="#5a9ac8" ${hl(1)}/><text x="410" y="960" text-anchor="middle" font-family="Georgia,serif" font-size="44" font-weight="bold" fill="${INK}">MOAT</text></g>` +
  `<g opacity="${a(2)}"><rect x="760" y="520" width="90" height="240" fill="#b8a888" ${hl(2)}/>${[0, 1, 2].map(i => `<rect x="${764 + i * 30}" y="496" width="18" height="24" fill="#b8a888" stroke="${INK}" stroke-width="4"/>`).join('')}<text x="805" y="960" text-anchor="middle" font-family="Georgia,serif" font-size="44" font-weight="bold" fill="${INK}">OUTER WALL</text></g>` +
  `<g opacity="${a(3)}"><rect x="1220" y="260" width="140" height="500" fill="#c8b898" ${hl(3)}/><rect x="1360" y="160" width="220" height="600" fill="#c8b898" ${hl(3)}/>${[0, 1, 2, 3, 4, 5].map(i => `<rect x="${1364 + i * 36}" y="134" width="20" height="26" fill="#c8b898" stroke="${INK}" stroke-width="4"/>`).join('')}<rect x="1450" y="300" width="36" height="70" rx="18" fill="#2a1e16"/><text x="1400" y="960" text-anchor="middle" font-family="Georgia,serif" font-size="44" font-weight="bold" fill="${INK}">INNER WALL + TOWERS</text></g>` +
  `<path d="M100 760 L220 760" stroke="${INK}" stroke-width="6"/><text x="160" y="720" text-anchor="middle" font-family="Georgia,serif" font-size="34" fill="#8a2a1e">ENEMY</text><path d="M120 680 L200 680" stroke="#8a2a1e" stroke-width="8"/><path d="M200 664 L230 680 L200 696Z" fill="#8a2a1e"/></g>`; }

{ const _pd = paperDoc; window.paperDoc = (x, y, s, r, lines, o) => _pd(x, y, s, r, (lines || []).map(l => typeof l === 'string' ? { t: l, s: 56 } : l), Object.assign({ rules: 3 }, o || {})); }

// ================= v2: living environments (override earlier backdrops) =================
const _T = () => window._T || 0;
function birds13(t, n, y0, seed) { let g = ''; for (let i = 0; i < n; i++) { const x = (hash(i + seed) * 2400 + t * (60 + hash(i * 3) * 40)) % 2300 - 200, y = y0 + hash(i * 5 + seed) * 160 + Math.sin(t * 2 + i) * 10, w = Math.sin(t * 9 + i * 2) * 10; g += `<path d="M${x - 16} ${y + w} Q${x - 8} ${y - 6} ${x} ${y} Q${x + 8} ${y - 6} ${x + 16} ${y + w}" stroke="#2a2420" stroke-width="3.5" fill="none"/>`; } return g; }
function walkers13(t, y, s, n, seed, cols) { let g = ''; const r = rnd2(seed); for (let i = 0; i < n; i++) { const dir = r() > .5 ? 1 : -1, sp = 30 + r() * 30, x = ((r() * 2200 + dir * t * sp) % 2200 + 2200) % 2200 - 140, ph = t * 2.4 + i; const c = cols[i % cols.length], h = 150 * s, b = Math.abs(Math.sin(ph)) * 4;
    g += `<g transform="translate(${x},${y - b})" opacity=".9"><ellipse cx="0" cy="${-h}" rx="${h * .13}" ry="${h * .14}" fill="#c8a07a" stroke="${INK}" stroke-width="2.5"/><path d="M${-h * .16} 0 L${-h * .13} ${-h * .82} Q0 ${-h * .92} ${h * .13} ${-h * .82} L${h * .16} 0Z" fill="${c}" stroke="${INK}" stroke-width="2.5"/>${r() > .6 ? `<rect x="${dir * h * .12}" y="${-h * .7}" width="${h * .18}" height="${h * .16}" fill="#a8885a" stroke="${INK}" stroke-width="2"/>` : ''}</g>`; } return g; }
function chimneySmoke(t, x, y) { let g = ''; for (let i = 0; i < 4; i++) { const k = (t * .25 + i / 4) % 1; g += `<ellipse cx="${x + k * 40 + Math.sin(t + i) * 8}" cy="${y - k * 140}" rx="${10 + k * 26}" ry="${8 + k * 18}" fill="#d8d0c4" opacity="${(1 - k) * .55}"/>`; } return g; }
function stall13(x, base, col, t) { const fl = Math.sin(t * 2 + x) * 3; return `<g stroke="${INK}" stroke-width="4"><rect x="${x}" y="${base - 90}" width="200" height="90" fill="#8a6a4a"/><path d="M${x - 14} ${base - 150} L${x + 214} ${base - 150} L${x + 200} ${base - 100 + fl} L${x} ${base - 100 + fl}Z" fill="${col}"/>${[0, 1, 2, 3].map(i => `<path d="M${x + i * 50} ${base - 150} L${x + i * 50 + 25} ${base - 100 + fl}" stroke="#fff" stroke-width="10" opacity=".45"/>`).join('')}${[0, 1, 2, 3, 4].map(i => `<circle cx="${x + 25 + i * 38}" cy="${base - 96}" r="14" fill="${['#d84a2a', '#e8b83a', '#6a9a3a', '#d8702a', '#a83a5a'][i]}"/>`).join('')}</g>`; }
function banner13(x, y, h, col, t) { const w = Math.sin(t * 3 + x) * 12; return `<g stroke="${INK}" stroke-width="4"><rect x="${x - 4}" y="${y}" width="8" height="${h}" fill="#5a3a22"/><path d="M${x + 4} ${y + 6} Q${x + 50} ${y + 6 + w} ${x + 90} ${y + 10} L${x + 86} ${y + 120 + w} Q${x + 46} ${y + 116} ${x + 4} ${y + 120}Z" fill="${col}"/><circle cx="${x + 46}" cy="${y + 62 + w / 2}" r="16" fill="#d8a83a" stroke-width="3"/></g>`; }
function tree13(x, base, s, col) { return `<g transform="translate(${x},${base}) scale(${s})" stroke="${INK}" stroke-width="5"><rect x="-14" y="-160" width="28" height="160" fill="#6a4a2a"/><circle cx="0" cy="-200" r="90" fill="${col || '#6a8a3a'}"/><circle cx="-60" cy="-160" r="60" fill="${col || '#6a8a3a'}"/><circle cx="64" cy="-160" r="62" fill="${col || '#5e7e34'}"/></g>`; }
function cypress13(x, base, s) { return `<g transform="translate(${x},${base}) scale(${s})" stroke="${INK}" stroke-width="5"><path d="M0 -360 Q50 -200 34 0 L-34 0 Q-50 -200 0 -360Z" fill="#3e5a2a"/></g>`; }
function grass13(t, y, n, col, seed) { let g = ''; for (let i = 0; i < n; i++) { const x = hash(i + seed) * 1960 - 20, yy = y + hash(i * 3 + seed) * 300, sw = Math.sin(t * 1.6 + x * .01) * 6; g += `<path d="M${x} ${yy} q${-6 + sw} -30 ${-10 + sw} -46 M${x + 6} ${yy} q${2 + sw} -34 ${4 + sw} -54 M${x + 12} ${yy} q${8 + sw} -26 ${14 + sw} -40" stroke="${col}" stroke-width="5" fill="none" stroke-linecap="round"/>`; } return g; }
function rocks13(y, n, seed) { const r = rnd2(seed); let g = ''; for (let i = 0; i < n; i++) { const x = r() * 1920, yy = y + r() * 260, w = 40 + r() * 70; g += `<path d="M${x} ${yy} Q${x + w * .2} ${yy - w * .7} ${x + w * .6} ${yy - w * .6} Q${x + w} ${yy - w * .3} ${x + w} ${yy}Z" fill="#9a907e" stroke="${INK}" stroke-width="4"/>`; } return g; }
function lamp13(x, y, t, len) { const a = Math.sin(t * 1.3 + x) * 4; return `<g transform="rotate(${a} ${x} ${y})" stroke="${INK}" stroke-width="3"><path d="M${x} ${y} L${x} ${y + len}" /><path d="M${x - 40} ${y + len} L${x + 40} ${y + len} L${x + 20} ${y + len + 40} L${x - 20} ${y + len + 40}Z" fill="#c8982a"/>${[-24, 0, 24].map(d => `<ellipse cx="${x + d}" cy="${y + len - 10}" rx="6" ry="13" fill="#ffc050" opacity="${.8 + .2 * Math.sin(t * 9 + d)}" stroke="none"/>`).join('')}<circle cx="${x}" cy="${y + len}" r="70" fill="#ffd27a" opacity=".12" stroke="none"/></g>`; }
function bgCity(t, o) { o = o || {}; const tod = o.tod || 'day'; const S = { day: ['#7ab0d8', '#e8dcc0'], dusk: ['#3a2a4a', '#e09a5a'], night: ['#0e1028', '#4a2a3a'], grey: ['#8a8a8a', '#c8c0b0'] }[tod];
  let g = sky13(S[0], S[1]) + (tod === 'day' ? clouds13(t, 140) + birds13(t, 5, 120, 3) : '') + `<g opacity=".8">${skyline13(560, tod === 'night' ? '#2a2026' : '#b89a7a')}</g>` + cypress13(120, 600, .6) + cypress13(1800, 610, .55);
  const cols = ['#d8c4a0', '#c8a888', '#e0ccaa', '#b8987a', '#d0b494'];
  for (let i = 0; i < 6; i++) { const x = -60 + i * 340, h = 300 + (i * 53 % 120); g += house13(x, 820, 300, h, cols[i % 5], i + 3);
    if (!o.empty && i % 2 === 0 && tod !== 'night') g += chimneySmoke(t, x + 240, 820 - h - 60);
    if (o.empty) g += `<path d="M${x + 40} ${820 - h - 10} L${x + 120} ${820 - h + 40} L${x + 200} ${820 - h - 30} L${x + 260} ${820 - h + 30}" stroke="#2a1e16" stroke-width="16" fill="none"/>`;
    else g += `<path d="M${x + 300} ${820 - h + 60} Q${x + 320} ${820 - h + 90} ${x + 340} ${820 - h + 60}" stroke="#8a6a4a" stroke-width="3" fill="none"/>${[0, 1, 2].map(j => `<rect x="${x + 304 + j * 12}" y="${820 - h + 66 + j * 3}" width="10" height="22" fill="${['#c84a3a', '#3a6aa8', '#e8dcc0'][j]}" stroke="${INK}" stroke-width="2"/>`).join('')}`; }
  g += `<rect y="820" width="1920" height="260" fill="${tod === 'night' ? '#2a2420' : '#a89880'}"/>` + cobbles(860, tod === 'night' ? '#3a322c' : '#bcae94');
  if (!o.empty) { g += banner13(1500, 470, 360, '#62287a', t) + banner13(260, 500, 330, '#a43a30', t + 1); if (o.market !== false && tod !== 'night') g += stall13(80, 840, '#c84a3a', t) + stall13(1650, 840, '#3a6aa8', t); g += walkers13(t, 860, .75, o.busy || 7, 4, ['#7a5a3a', '#4a6a8a', '#8a3a3a', '#6a7a4a', '#c8b48a']); }
  if (o.empty) g += rubble(200, 900, 600, 100, 4, '#7a6a58') + rubble(1100, 920, 700, 90, 8, '#6a5a48') + [300, 900, 1500].map((x, i) => smoke(t, x, 700, 520, 260, i + 2, '#5a5048')).join('') + [...Array(20)].map((_, i) => `<circle cx="${(hash(i) * 1920 + t * 20) % 1920}" cy="${(hash(i * 3) * 1080 + t * 40) % 1080}" r="3" fill="#cfc8b8" opacity=".6"/>`).join('');
  if (o.fire) g += fires13(t, 700, [200, 900, 1600]) + smoke(t, 700, 600, 500, 400, 4, '#3a2a2a') + sparks(t, 0, 300, 1920, 600, 30, 6);
  return g; }
function bgPalace(t, o) { o = o || {}; let g = `<rect width="1920" height="1080" fill="#5a3a2a"/><rect width="1920" height="760" fill="#b8903a"/>`;
  for (let i = 0; i < 40; i++) for (let j = 0; j < 14; j++) if ((i + j) % 3 === 0) g += `<rect x="${i * 48}" y="${j * 54}" width="44" height="50" fill="#d8b04a" opacity=".5"/>`;
  g += [360, 1560].map(x => `<g stroke="${INK}" stroke-width="4"><rect x="${x - 110}" y="140" width="220" height="300" rx="110" fill="#2a4a7a"/><circle cx="${x}" cy="270" r="56" fill="#e8c048"/><circle cx="${x}" cy="270" r="36" fill="#d8b08a"/><path d="M${x - 70} 440 Q${x} 330 ${x + 70} 440Z" fill="#62287a"/></g>`).join('');
  g += [160, 760, 1160, 1760].map(x => `<g stroke="${INK}" stroke-width="5"><rect x="${x - 50}" y="80" width="100" height="680" fill="#c8bca4"/><rect x="${x - 70}" y="60" width="140" height="40" fill="#a8988a"/><rect x="${x - 70}" y="740" width="140" height="30" fill="#a8988a"/><path d="M${x - 30} 100 L${x - 30} 740 M${x + 10} 100 L${x + 10} 740" stroke="#000" opacity=".12"/></g>`).join('');
  g += `<path d="M0 0 Q300 260 120 760 L0 760Z M1920 0 Q1620 260 1800 760 L1920 760Z" fill="#4a1a5a" stroke="${INK}" stroke-width="5"/>`;
  if (o.throne !== false) g += `<g stroke="${INK}" stroke-width="6"><rect x="760" y="700" width="400" height="60" fill="#8a2a3a"/><path d="M800 300 Q960 160 1120 300 L1120 760 L800 760Z" fill="#d8a83a"/><rect x="840" y="560" width="240" height="60" fill="#62287a"/><circle cx="960" cy="300" r="34" fill="#b8302a"/></g>`;
  if (o.lions) g += [760, 1160].map((x, i) => `<g transform="translate(${x},720) scale(${i ? -1 : 1},1)" stroke="${INK}" stroke-width="5"><path d="M-60 0 L-60 -80 Q-40 -150 30 -140 Q80 -120 70 -60 L60 0Z" fill="#e0b84a"/><circle cx="40" cy="-110" r="46" fill="#c8982a"/><circle cx="52" cy="-118" r="6" fill="${INK}"/>${o.roar ? `<path d="M70 -96 L96 -86 L70 -76Z" fill="#7a1a1a"/>` : ''}<path d="M-60 -60 Q-110 -${o.roar ? 120 : 70} -100 -140" stroke-width="10" fill="none"/></g>`).join('');
  g += `<rect y="760" width="1920" height="320" fill="#6a4a3a"/>` + [...Array(10)].map((_, i) => `<path d="M${i * 220 - 200} 1080 L${960} 760" stroke="#000" stroke-width="3" opacity=".12"/>`).join('') + [...Array(6)].map((_, i) => `<path d="M0 ${800 + i * 50} L1920 ${800 + i * 50}" stroke="#000" stroke-width="2" opacity=".1"/>`).join('') + `<path d="M760 1080 L860 760 L1060 760 L1160 1080Z" fill="#8a2a3a" opacity=".8"/>`;
  g += lamp13(560, 0, t, 230) + lamp13(1360, 0, t + 1, 260) + `<g opacity=".7" filter="url(#b3)">${silRow(770, 120, 0, '#3a2a2a', 1)}${[260, 1660].map(x => Q('defB', x, 770, .36, { spear: 1, expr: 'neutral' })).join('')}</g>`;
  return g; }
function bgField(t, o) { o = o || {}; const S = o.night ? ['#14182e', '#5a3a3a'] : o.desert ? ['#d8b88a', '#f0d8a8'] : ['#8ab8d8', '#efe2c4'];
  let g = sky13(S[0], S[1]) + (o.night ? stars(50, 4) : clouds13(t, 160, o.desert ? '#f4e0b8' : null) + birds13(t, 4, 140, 7)) + hills(520, o.desert ? '#d8b88a' : '#9aaa6a', 8) + hills(560, o.desert ? '#c8a46a' : '#8a9a5a', 4);
  if (!o.desert) g += [140, 420, 1500, 1780].map((x, i) => tree13(x, 600 + (i % 2) * 20, .45 + (i % 2) * .1)).join('') + cypress13(980, 600, .5); else g += [300, 1600].map(x => `<g stroke="${INK}" stroke-width="4"><rect x="${x - 6}" y="420" width="12" height="180" fill="#7a5a3a"/>${[0, 1, 2, 3, 4].map(i => `<path d="M${x} 420 Q${x - 80 + i * 40} ${370 + Math.abs(i - 2) * 20} ${x - 120 + i * 60} ${430 + Math.abs(i - 2) * 30}" stroke="#5a7a3a" stroke-width="12" fill="none"/>`).join('')}</g>`).join('');
  g += land(700, o.desert ? '#d8b47a' : '#a8a86a', o.desert ? '#c8a46a' : '#98985a') + `<path d="M760 1080 Q900 860 980 700 L1010 700 Q980 860 1160 1080Z" fill="${o.desert ? '#e8cc98' : '#c8b48a'}" opacity=".7"/>` + rocks13(760, 6, 3) + grass13(t, 760, o.desert ? 10 : 34, o.desert ? '#a88a4a' : '#6a7a3a', 5);
  g += `<rect x="${(t * 30) % 2600 - 700}" y="700" width="700" height="380" fill="#000" opacity=".06"/>`;
  if (o.storm) g += [...Array(30)].map((_, i) => { const x = (i * 97 + t * 300) % 2200 - 140, y = 300 + (i * 53 % 600); return `<path d="M${x} ${y} q60 -10 120 0" stroke="#e8d0a0" stroke-width="${6 + i % 4}" opacity=".5" fill="none"/>`; }).join('') + `<rect width="1920" height="1080" fill="#d8b070" opacity=".28"/>`;
  return g; }
const _bgSea0 = bgSea;
function bgSeaV2(t, o) { o = o || {}; let g = _bgSea0(t, o); if (!o.night) g += birds13(t, 4, 160, 11);
  g += [0, 1, 2].map(i => { const x = ((i * 700 + t * (12 + i * 5)) % 2400) - 200, y = 640 + i * 14; return `<g transform="translate(${x},${y}) scale(${.12 + i * .03})" opacity=".8"><path d="M-200 0 Q0 60 200 0Z" fill="#4a3a2a"/><path d="M0 -10 L0 -260 L-150 -40Z" fill="#f2ead8" stroke="${INK}" stroke-width="10"/></g>`; }).join('');
  for (let i = 0; i < 26; i++) { const x = hash(i * 9) * 1920, y = 640 + hash(i * 13) * 420; g += `<path d="M${x} ${y} l${10 + 8 * Math.sin(t * 3 + i)} 0" stroke="#fff" stroke-width="3" opacity="${.3 + .3 * Math.sin(t * 4 + i * 2)}"/>`; }
  return g; }
bgSea = bgSeaV2;
const _bgHippo0 = bgHippo;
bgHippo = (t, o) => _bgHippo0(t, o) + [...Array(5)].map((_, r) => [...Array(46)].map((_, i) => `<circle cx="${i * 44 + (r % 2) * 20}" cy="${360 + r * 70 + Math.sin(t * 5 + i * .7 + r) * (o && o.fire ? 6 : 2)}" r="12" fill="#c8a07a" stroke="${INK}" stroke-width="2"/>`).join('')).join('') + banner13(200, 220, 160, '#2a4ca8', t) + banner13(1640, 220, 160, '#2a8a4a', t + 1) + birds13(t, 3, 100, 5);
const _bgChurch0 = bgChurch;
bgChurch = (t, o) => _bgChurch0(t, o) + [520, 960, 1400].map((x, i) => lamp13(x, 120 + (i === 1 ? -60 : 0), t + i, 260 + (i === 1 ? 120 : 0))).join('') + [...Array(18)].map((_, i) => `<circle cx="${700 + hash(i) * 520 + Math.sin(t * .4 + i) * 20}" cy="${(hash(i * 3) * 900 + t * 12) % 900 + 100}" r="3" fill="#fff4c8" opacity=".55"/>`).join('');
const _bgCamp0 = bgCamp;
bgCamp = (t, o) => _bgCamp0(t, o) + [520, 1380].map((x, i) => `<g stroke="${INK}" stroke-width="4">${[0, 1, 2, 3].map(j => `<rect x="${x - 40 + j * 20}" y="${920 - j % 2 * 6}" width="60" height="14" fill="#6a4a2a" transform="rotate(${j * 40 - 60} ${x} 930)"/>`).join('')}</g>` + fires13(t + i, 930, [x]) + chimneySmoke(t + i, x, 820)).join('') + walkers13(t, 760, .5, 5, 9, ['#5a5a4a', '#7a3a2a', '#4a4a5a']);
// living characters: breathing + blinking by default
const _Q0 = Q;
Q = (who, x, y, s, o) => { o = Object.assign({ blink: _T() + x * .013 }, o || {}); const b = 1 + .011 * Math.sin(_T() * 2.3 + x * .01); return `<g transform="translate(${x},${y}) scale(1,${b}) translate(${-x},${-y})">${_Q0(who, x, y, s, o)}</g>`; };

function ruinSmoke(t, x, base, h) { let g = ''; for (let i = 0; i < 9; i++) { const k = (t * .12 + i / 9) % 1; const y = base - k * h, w = 18 + k * 70; g += `<ellipse cx="${x + Math.sin(k * 5 + t * .5) * 30 + k * 60}" cy="${y}" rx="${w}" ry="${w * .7}" fill="${i % 2 ? '#4a4440' : '#5e5752'}" opacity="${(1 - k) * .55}"/>`; } return g; }
const _bgCity2 = bgCity;
bgCity = (t, o) => { o = o || {}; if (!o.empty) return _bgCity2(t, o);
  let g = sky13('#6a6a6a', '#b8b0a0') + [260, 760, 1300, 1700].map((x, i) => ruinSmoke(t + i * 3, x, 700, 640)).join('') + `<g opacity=".75">${skyline13(560, '#7a6a5e')}</g>`;
  const cols = ['#a8988a', '#9a8a7a', '#b0a08e'];
  for (let i = 0; i < 6; i++) { const x = -60 + i * 340, h = 260 + (i * 53 % 120); const r = rnd2(i + 7); let top = `M${x} ${820 - h}`; for (let j = 1; j <= 6; j++) top += ` L${x + j * 50} ${820 - h + (j % 2 ? 30 + r() * 60 : r() * 20)}`;
    g += `<g stroke="${INK}" stroke-width="5"><path d="${top} L${x + 300} 820 L${x} 820Z" fill="${cols[i % 3]}"/>${[0, 1, 2].map(j => `<rect x="${x + 30 + j * 90}" y="${820 - h + 90}" width="34" height="56" rx="16" fill="#1a120c"/><path d="M${x + 30 + j * 90} ${820 - h + 90} q17 -40 34 0" fill="#2a2420" opacity=".6"/>`).join('')}</g>`; }
  g += `<rect y="820" width="1920" height="260" fill="#8a8274"/>` + cobbles(860, '#9a9284') + rubble(150, 930, 700, 110, 4, '#6a5e52') + rubble(1050, 950, 800, 100, 8, '#5e5448') +
    `<g stroke="${INK}" stroke-width="5">${[760, 880, 1100].map((x, i) => `<rect x="${x}" y="${700 + i * 40}" width="60" height="${240 - i * 40}" fill="#b8ae9a"/>`).join('')}<rect x="980" y="900" width="200" height="40" fill="#b8ae9a" transform="rotate(12 1080 920)"/></g>` +
    [...Array(24)].map((_, i) => `<circle cx="${(hash(i) * 1920 + t * 16) % 1920}" cy="${(hash(i * 3) * 1080 + t * 36) % 1080}" r="3" fill="#d8d0c0" opacity=".65"/>`).join('') + fires13(t, 940, [820, 1240]);
  return g; };

const _bgBuild0 = bgBuild;
bgBuild = (t, lt) => _bgBuild0(t, lt) + birds13(t, 3, 120, 2) + `<g stroke="${INK}" stroke-width="4">${[...Array(9)].map((_, i) => `<rect x="${120 + (i % 3) * 70}" y="${900 - Math.floor(i / 3) * 44}" width="64" height="40" fill="#e0d4bc"/>`).join('')}${[...Array(6)].map((_, i) => `<rect x="${1540 + (i % 3) * 70}" y="${910 - Math.floor(i / 3) * 44}" width="64" height="40" fill="#d8ccb0"/>`).join('')}</g>` +
  `<g transform="translate(${lerp(2100, 1300, clamp(((t % 20) / 20)))},960) scale(.55)" stroke="${INK}" stroke-width="6"><rect x="-120" y="-90" width="240" height="70" fill="#8a6a4a"/><rect x="-100" y="-150" width="90" height="60" fill="#e0d4bc"/><circle cx="-70" cy="-10" r="40" fill="#5a3a22"/><circle cx="70" cy="-10" r="40" fill="#5a3a22"/><ellipse cx="-260" cy="-60" rx="100" ry="50" fill="#9a7a5a"/><circle cx="-360" cy="-90" r="34" fill="#9a7a5a"/></g>` +
  walkers13(t, 820, .6, 6, 12, ['#b0a07c', '#9a8a6a', '#c8b890']) + `<g opacity=".9">${[640, 900, 1160].map((x, i) => `<g transform="translate(${x},${470 + i % 2 * 100})">${Q('mason', 0, 0, .28, { pose: 'carry' })}</g>`).join('')}</g>`;
