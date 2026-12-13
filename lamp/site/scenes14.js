// EP14 Aztec scene library: cast, props, living backdrops with camera angles
const SKA = { skin0: '#9a6644', skin1: '#c08a62', skin2: '#d6a27a' }; // Mexica skin
const SKS = { skin0: '#c8a07e', skin1: '#e8c4a0', skin2: '#f6d8b6' }; // Spanish skin
const EAR = (c) => [-1, 1].map(sd => `<circle cx="${sd * 94}" cy="16" r="15" fill="${c || '#d8a83a'}"/><circle cx="${sd * 94}" cy="16" r="6" fill="#1e140d"/>`).join('');
Object.assign(HATS, {
  morion: (o) => (o.beard ? BEARD(o.beardCol || '#2a1c14') : '') + `<path d="M-100 -40 Q-106 -150 0 -158 Q106 -150 100 -40Z" fill="#9aa2aa"/><path d="M-60 -130 Q0 -150 40 -146" stroke="#e8eef2" stroke-width="7" fill="none" opacity=".7"/>` +
    `<path d="M-16 -150 Q-10 -232 0 -236 Q10 -232 16 -150Z" fill="#8a929a"/><path d="M-160 -26 Q-130 -66 -100 -46 L100 -46 Q130 -66 160 -26 Q0 -30 -160 -26Z" fill="#a8b0b8"/>` + (o.plume ? `<path d="M10 -230 Q70 -300 130 -250 Q70 -262 20 -214Z" fill="${o.plume}"/>` : ''),
  eagleH: (o) => `<path d="M-116 -20 Q-128 -186 0 -194 Q128 -186 116 -20 Q70 -90 0 -86 Q-70 -90 -116 -20Z" fill="#6a4426"/>` +
    [...Array(7)].map((_, i) => `<path d="M${-96 + i * 32} ${-60 - Math.sin(i / 6 * Math.PI) * 110} q16 22 32 0" stroke="#f2ead8" stroke-width="5" fill="none" opacity=".75"/>`).join('') +
    `<path d="M-74 -76 Q0 -150 74 -76 Q40 -96 0 -56 Q-40 -96 -74 -76Z" fill="#e8b83a"/><path d="M-8 -60 Q0 -40 8 -60" fill="#c8902a"/>` + [-1, 1].map(sd => `<circle cx="${sd * 70}" cy="-122" r="13" fill="#f2ead8"/><circle cx="${sd * 70}" cy="-122" r="6" fill="#1e140d"/>`).join('') +
    `<path d="M-84 74 Q0 150 84 74 Q60 124 0 132 Q-60 124 -84 74Z" fill="#e8b83a"/>` + [...Array(5)].map((_, i) => `<path d="M${-40 + i * 20} -190 Q${-60 + i * 30} -290 ${-30 + i * 22} -320" stroke="${['#2a8a5a', '#f2ead8', '#2a8a5a', '#f2ead8', '#2a8a5a'][i]}" stroke-width="16" fill="none" stroke-linecap="round"/>`).join('') + EAR(),
  jaguarH: (o) => `<path d="M-116 -20 Q-128 -186 0 -194 Q128 -186 116 -20 Q70 -90 0 -86 Q-70 -90 -116 -20Z" fill="#e0a83a"/>` + [...Array(10)].map((_, i) => `<circle cx="${-80 + (i % 5) * 40 + (i > 4 ? 20 : 0)}" cy="${-150 + (i > 4 ? 50 : 0)}" r="9" fill="#3a2414"/>`).join('') +
    [-1, 1].map(sd => `<path d="M${sd * 70} -170 L${sd * 100} -230 L${sd * 110} -160Z" fill="#e0a83a"/>`).join('') + `<path d="M-74 -78 L-54 -58 L-34 -80 L-14 -56 L6 -80 L26 -56 L46 -80 L66 -58 L74 -78 Q0 -110 -74 -78Z" fill="#f2ead8"/>` + EAR(),
  bowl: (o) => `<path d="M-100 -10 Q-108 -112 0 -116 Q108 -112 100 -10 L92 -46 Q60 -56 0 -54 Q-60 -56 -92 -46Z" fill="#14100c"/>` + (o.ears !== false ? EAR(o.earCol) : ''),
  horns: (o) => `<path d="M-100 -10 Q-108 -112 0 -116 Q108 -112 100 -10 Q90 -60 40 -70 Q0 -60 -40 -70 Q-90 -60 -100 -10Z" fill="#14100c"/>` + [-1, 1].map(sd => `<path d="M${sd * 18} -104 Q${sd * 30} -160 ${sd * 60} -150 Q${sd * 56} -120 ${sd * 44} -104Z" fill="#14100c"/>`).join(''),
  priest: (o) => `<path d="M-108 60 Q-124 -120 0 -124 Q124 -120 108 60 L92 120 L80 0 Q80 -70 0 -76 Q-80 -70 -80 0 L-92 120Z" fill="#14100c"/>` + EAR('#2a2a2a'),
  xiuh: (o) => [...Array(9)].map((_, i) => { const a = -150 + i * 15; return `<path d="M0 -60 L${Math.cos(a * Math.PI / 180) * 330} ${-60 + Math.sin(a * Math.PI / 180) * 330}" stroke="${i % 2 ? '#2a9a6a' : '#1a7a4a'}" stroke-width="30" stroke-linecap="round"/>`; }).join('') +
    `<path d="M-104 -10 Q-108 -110 0 -114 Q108 -110 104 -10 L92 -46 Q60 -56 0 -54 Q-60 -56 -92 -46Z" fill="#14100c"/><path d="M-100 -40 Q0 -76 100 -40 L70 -110 L0 -190 L-70 -110Z" fill="#2ab0b0"/><path d="M-60 -90 L0 -160 L60 -90" stroke="#d8a83a" stroke-width="8" fill="none"/>` +
    [-50, 0, 50].map(x => `<circle cx="${x}" cy="${-62 - (x ? 0 : 10)}" r="9" fill="#d8a83a"/>`).join('') + EAR('#2ab0b0'),
});
Object.assign(CAST, {
  spanS: { hat: 'morion', hairStyle: 'none', beard: true, beardCol: '#3a2a1e', look: LK('#5a3a2a', '#6e4a36', '#865a42', '#3a2e26', '#c8bca4', Object.assign({ shoes: '#2a1e16' }, SKS)), over: 'cuirass' },
  spanB: { hat: 'morion', hairStyle: 'none', beard: true, beardCol: '#8a5a2a', look: LK('#7a2a22', '#943a30', '#ae4a3e', '#3a2e26', '#c8bca4', Object.assign({ shoes: '#2a1e16' }, SKS)), over: 'cuirass' },
  cortes: { hat: 'morion', plume: '#b8302a', hairStyle: 'none', beard: true, beardCol: '#1e1410', look: LK('#1e1a1a', '#2e2828', '#423a3a', '#1e1a1a', '#e8e0d0', Object.assign({ shoes: '#1a1210' }, SKS)), over: 'cuirassG' },
  eagleW: { hat: 'eagleH', hairStyle: 'none', look: LK('#5a3a1e', '#704a28', '#8a5e34', SKA.skin1, '#f2ead8', Object.assign({ shoes: '#6a4a2a' }, SKA)), over: 'feather' },
  jagW: { hat: 'jaguarH', hairStyle: 'none', look: LK('#c8902a', '#e0a83a', '#f0c050', SKA.skin1, '#f2ead8', Object.assign({ shoes: '#6a4a2a' }, SKA)), over: 'spots' },
  azM: { hat: 'bowl', hairStyle: 'none', look: LK('#d8ccb0', '#ece2c8', '#f6eedc', SKA.skin1, '#ece2c8', Object.assign({ shoes: '#6a4a2a' }, SKA)), over: 'tilma' },
  azW: { dress: true, hat: 'horns', hairStyle: 'none', look: LK('#e0d6be', '#f0e8d4', '#faf4e6', '#f0e8d4', '#f0e8d4', SKA), over: 'huipil' },
  drummer: { hat: 'priest', hairStyle: 'none', look: LK('#1a1614', '#2a2420', '#3a322c', SKA.skin1, '#2a2420', Object.assign({ shoes: '#3a2a1a' }, SKA)) },
  moct: { hat: 'xiuh', hairStyle: 'none', look: LK('#1a8a8a', '#22a0a0', '#3ab8b8', SKA.skin1, '#f2ead8', Object.assign({ shoes: '#d8a83a' }, SKA)), over: 'royal' },
  tlax: { hat: 'bowl', hairStyle: 'none', look: LK('#e8e0cc', '#f2eadc', '#fbf6ea', SKA.skin1, '#b8302a', Object.assign({ shoes: '#6a4a2a' }, SKA)), over: 'tlaxS' },
});
const OVER14 = {
  cuirass: () => `<path d="M-64 110 Q-72 190 -54 250 L54 250 Q72 190 64 110 Q0 92 -64 110Z" fill="#9aa2aa"/><path d="M0 104 L0 248" stroke="#6a727a" stroke-width="4"/><path d="M-40 130 Q-30 190 -36 236" stroke="#e8eef2" stroke-width="6" fill="none" opacity=".6"/><rect x="-62" y="236" width="124" height="14" fill="#4a3424"/>`,
  cuirassG: () => OVER14.cuirass() + `<path d="M-40 104 Q0 170 40 104" stroke="#d8a83a" stroke-width="7" fill="none"/><circle cx="0" cy="168" r="10" fill="#d8a83a"/>`,
  feather: () => [...Array(5)].map((_, r) => [...Array(5)].map((_, i) => `<path d="M${-66 + i * 28} ${116 + r * 28} q14 22 28 0" stroke="#f2ead8" stroke-width="4" fill="none" opacity=".6"/>`).join('')).join('') + `<rect x="-62" y="236" width="124" height="14" fill="#b8302a"/>`,
  spots: () => [...Array(14)].map((_, i) => `<circle cx="${-50 + (i % 5) * 25 + (Math.floor(i / 5) % 2) * 12}" cy="${124 + Math.floor(i / 5) * 40}" r="8" fill="#3a2414" stroke="none"/>`).join('') + `<rect x="-62" y="236" width="124" height="14" fill="#2a6a8a"/>`,
  tilma: () => `<path d="M-70 106 Q-20 150 70 120 L70 260 L-60 268 Z" fill="#f2ead8" opacity=".9"/><circle cx="58" cy="118" r="12" fill="#e8dcc0"/><path d="M-60 248 L60 240" stroke="#b8302a" stroke-width="8"/>`,
  huipil: () => `<path d="M-60 170 L60 170" stroke="#b8302a" stroke-width="10"/><path d="M-66 196 L66 196" stroke="#2a6a8a" stroke-width="7"/><path d="M-20 100 L0 130 L20 100" stroke="#b8302a" stroke-width="6" fill="none"/>`,
  royal: () => `<path d="M-74 100 Q-130 260 -110 330 L110 330 Q130 260 74 100 Q0 84 -74 100Z" fill="#22a0a0" opacity=".55"/><path d="M-40 104 Q0 160 40 104" stroke="#d8a83a" stroke-width="9" fill="none"/>${[-30, 0, 30].map(x => `<circle cx="${x}" cy="${140 - Math.abs(x) * .4}" r="9" fill="#d8a83a"/>`).join('')}<rect x="-62" y="236" width="124" height="14" fill="#d8a83a"/>`,
  tlaxS: () => `<path d="M-66 110 L66 110 L66 140 L-66 140Z" fill="#b8302a" opacity=".85"/><rect x="-62" y="236" width="124" height="14" fill="#b8302a"/>`,
};
function Q14(who, x, y, s, o) { o = o || {}; const c = CAST[who] || {}; const ss = s * (c.s || 1); const b = 1 + .011 * Math.sin(_T() * 2.3 + x * .01);
  o = Object.assign({ blink: _T() + x * .013, plume: c.plume }, o);
  let g = _Q0(who, x, y, s, o);
  if (c.over && !o.noOver) g += `<g transform="translate(${x},${y}) scale(${(o.flip ? -1 : 1) * ss},${ss}) translate(0,-428)" stroke="${INK}" stroke-width="4">${OVER14[c.over]()}</g>`;
  if (o.club) g += club14(x + (o.flip ? -1 : 1) * 66 * ss, y - 170 * ss, ss, o.clubAng === undefined ? -30 : o.clubAng, o.flip);
  if (o.shield14) g += shield14(x - (o.flip ? -1 : 1) * 70 * ss, y - 200 * ss, ss * .9, o.shield14);
  if (o.pike) g += `<g transform="translate(${x + (o.flip ? -1 : 1) * 60 * ss},${y - 160 * ss}) rotate(${o.pikeAng || -8}) scale(${ss})" stroke="${INK}" stroke-width="4"><rect x="-5" y="-520" width="10" height="560" fill="#6a4a2a"/><path d="M0 -580 L14 -520 L-14 -520Z" fill="#c8ccd0"/></g>`;
  return `<g transform="translate(${x},${y}) scale(1,${b}) translate(${-x},${-y})">${g}</g>`; }
const G14 = list => list.map(a => Q14(a[0], a[1], a[2], a[3], a[4])).join('');
function club14(x, y, s, ang, flip) { return `<g transform="translate(${x},${y}) rotate(${flip ? -ang : ang}) scale(${s})" stroke="${INK}" stroke-width="4"><rect x="-12" y="-300" width="24" height="320" rx="8" fill="#7a5232"/>${[...Array(7)].map((_, i) => `<path d="M-12 ${-280 + i * 36} L-30 ${-268 + i * 36} L-12 ${-256 + i * 36}Z M12 ${-280 + i * 36} L30 ${-268 + i * 36} L12 ${-256 + i * 36}Z" fill="#1a1a22"/>`).join('')}</g>`; }
function shield14(x, y, s, kind) { const col = kind === 'jag' ? '#e0a83a' : kind === 'tlax' ? '#f2ead8' : '#2a6a8a';
  return `<g transform="translate(${x},${y}) scale(${s})" stroke="${INK}" stroke-width="5"><circle r="86" fill="${col}"/><circle r="60" fill="none" stroke="${kind === 'tlax' ? '#b8302a' : '#f2ead8'}" stroke-width="10"/>${[...Array(9)].map((_, i) => `<path d="M${-60 + i * 15} 80 L${-66 + i * 16} 140" stroke="${i % 2 ? '#2a8a5a' : '#f2ead8'}" stroke-width="10" stroke-linecap="round"/>`).join('')}<path d="M-30 -20 Q0 -50 30 -20 Q0 10 -30 -20Z" fill="#d8a83a"/></g>`; }
// ---------- props
function horse14(x, y, s, t, o) { o = o || {}; const st = Math.sin(t * 1.5 + x) * 3; const col = o.col || '#5a3a26';
  return `<g transform="translate(${x},${y}) scale(${(o.flip ? -1 : 1) * s},${s})" stroke="${INK}" stroke-width="6" stroke-linejoin="round">` +
    [[-150, 0], [-110, 6], [120, -4], [160, 4]].map(([lx, a]) => `<path d="M${lx} -150 L${lx + a} 0" stroke="${col}" stroke-width="30" stroke-linecap="round"/><path d="M${lx - 16 + a} -4 L${lx + 16 + a} -4" stroke="#1a1210" stroke-width="16"/>`).join('') +
    `<path d="M-200 -250 Q-210 -150 -150 -130 L170 -130 Q220 -170 210 -250 Q120 -300 -120 -290 Q-190 -290 -200 -250Z" fill="${col}"/><path d="M170 -260 Q240 -360 250 -420 L320 -400 Q340 -360 300 -330 L250 -230Z" fill="${col}"/>` +
    `<path d="M250 -420 Q230 -460 270 -470 L280 -430Z" fill="${col}"/><circle cx="292" cy="-392" r="6" fill="#1a1210"/><path d="M170 -270 Q200 -400 260 -440" stroke="#1a1210" stroke-width="18" fill="none"/>` +
    `<path d="M-200 -250 Q-260 -200 -250 ${-110 + st}" stroke="#1a1210" stroke-width="22" fill="none" stroke-linecap="round"/><path d="M-80 -300 L60 -300 L50 -240 L-70 -240Z" fill="${o.saddle || '#7a2a22'}"/></g>`; }
function goldBar14(x, y, s, rot, glint) { return `<g transform="translate(${x},${y}) rotate(${rot || 0}) scale(${s})" stroke="${INK}" stroke-width="5"><path d="M-110 -30 L100 -30 L120 30 L-130 30Z" fill="#e8b83a"/><path d="M-110 -30 L100 -30 L84 -54 L-96 -54Z" fill="#f8d870"/><path d="M-60 -14 L40 -14" stroke="#b8882a" stroke-width="5"/>` +
  (glint ? `<path d="M60 -50 L66 -70 L72 -50 L92 -44 L72 -38 L66 -18 L60 -38 L40 -44Z" fill="#fffbe0" stroke="none" opacity="${glint}"/>` : '') + `</g>`; }
function torch14(x, y, t, s) { s = s || 1; const f = Math.sin(t * 11 + x) * 6; return `<g transform="translate(${x},${y}) scale(${s})"><rect x="-6" y="0" width="12" height="90" fill="#5a3a22" stroke="${INK}" stroke-width="3"/><circle cy="-10" r="70" fill="#ffb040" opacity=".14"/><path d="M-18 4 Q-22 -30 ${f} -64 Q22 -30 18 4Z" fill="#ff8a20"/><path d="M-9 4 Q-10 -16 ${f * .5} -38 Q10 -16 9 4Z" fill="#ffe070"/></g>`; }
function canoe14(x, y, s, t, o) { o = o || {}; const b = Math.sin(t * 1.8 + x * .01) * 4; let g = `<g transform="translate(${x},${y + b}) scale(${(o.flip ? -1 : 1) * s},${s})">`;
  const n = o.n || 3; for (let i = 0; i < n; i++) { const px = -120 + i * (240 / Math.max(n - 1, 1)), pa = Math.sin(t * 3 + i + x) * 22;
    g += `<g stroke="${INK}" stroke-width="5"><path d="M${px} -40 L${px + 60 + pa} 40" stroke="#5a3a22" stroke-width="8"/><ellipse cx="${px}" cy="-110" rx="26" ry="28" fill="${o.dark ? '#2a1e18' : SKA.skin1}"/><path d="M${px - 30} -40 L${px - 24} -86 Q${px} -96 ${px + 24} -86 L${px + 30} -40Z" fill="${o.dark ? '#2a1e18' : ['#6a4426', '#e0a83a', '#f2ead8'][i % 3]}"/>` +
      (o.dark ? '' : `<path d="M${px - 26} -122 Q${px} -150 ${px + 26} -122" fill="#14100c"/>`) + (i === 0 && o.club ? `<path d="M${px - 20} -70 L${px - 70} -190" stroke="#7a5232" stroke-width="12"/>` : '') + `</g>`; }
  g += `<path d="M-230 -40 Q-200 20 0 24 Q200 20 240 -46 L200 -36 Q0 -20 -200 -32Z" fill="${o.dark ? '#1a1410' : '#5a3a22'}" stroke="${INK}" stroke-width="5"/>`;
  if (o.torch) g += torch14(200, -110, t, .8);
  return g + `</g>`; }
function ripples14(t, y0, y1, n, op) { let g = ''; for (let i = 0; i < n; i++) { const x = hash(i * 7) * 1920, y = y0 + hash(i * 13) * (y1 - y0), k = (t * 1.6 + hash(i)) % 1; g += `<ellipse cx="${x}" cy="${y}" rx="${6 + k * 26}" ry="${2 + k * 7}" fill="none" stroke="#cfe0f0" stroke-width="2" opacity="${(1 - k) * (op || .5)}"/>`; } return g; }
function water14(t, y, col0, col1, o) { o = o || {}; return `<defs><linearGradient id="wt14${o.id || ''}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${col0}"/><stop offset="1" stop-color="${col1}"/></linearGradient></defs><rect y="${y}" width="1920" height="${1080 - y}" fill="url(#wt14${o.id || ''})"/>` +
  [...Array(16)].map((_, i) => `<path d="M${(i * 160 + t * 18) % 2100 - 120} ${y + 30 + (i % 7) * ((1080 - y) / 7)} q40 -8 80 0" stroke="#fff" stroke-width="3" fill="none" opacity=".18"/>`).join(''); }
function volcano14(x, base, w, h, col, smokeOn, t) { return `<path d="M${x - w} ${base} L${x - w * .14} ${base - h} Q${x} ${base - h - 10} ${x + w * .14} ${base - h} L${x + w} ${base}Z" fill="${col}"/>` + (smokeOn ? [0, 1, 2].map(i => { const k = ((t || 0) * .05 + i / 3) % 1; return `<ellipse cx="${x + k * 160}" cy="${base - h - 20 - k * 140}" rx="${30 + k * 80}" ry="${16 + k * 30}" fill="#8a8a96" opacity="${(1 - k) * .35}"/>`; }).join('') : ''); }
function flash14(lt, at, dur) { const k = lt - at; return k > 0 && k < (dur || .25) ? `<rect width="1920" height="1080" fill="#e8f0ff" opacity="${(1 - k / (dur || .25)) * .55}"/>` : ''; }
function bolt14(lt, at, x) { const k = lt - at; if (k < 0 || k > .2) return ''; return `<path d="M${x} 0 L${x - 40} 160 L${x + 10} 170 L${x - 50} 360 L${x + 20} 370 L${x - 30} 520" stroke="#f4f8ff" stroke-width="8" fill="none" opacity="${1 - k * 4}"/>`; }
// Templo Mayor: twin stairs, two shrines (Tlaloc blue left/north, Huitzilopochtli red right/south)
function temple14(x, base, s, t, o) { o = o || {}; const night = o.night; let g = `<g transform="translate(${x},${base}) scale(${s})" stroke="${INK}" stroke-width="${5 / s > 8 ? 8 : 5}">`;
  const st = night ? ['#6a6258', '#5e564c'] : ['#e8dcc4', '#d8ccb0'];
  for (let i = 0; i < 4; i++) { const w = 520 - i * 90, h = 70; g += `<path d="M${-w} ${-i * h} L${-w + 20} ${-(i + 1) * h} L${w - 20} ${-(i + 1) * h} L${w} ${-i * h}Z" fill="${st[i % 2]}"/>`; }
  g += [-1, 1].map(sd => `<path d="M${sd * 40} 0 L${sd * 60} -280 L${sd * 160} -280 L${sd * 180} 0Z" fill="${night ? '#4a443e' : '#c8bca4'}"/>` + [...Array(12)].map((_, i) => `<path d="M${sd * (44 + i * 1.7)} ${-i * 23} L${sd * (176 - i * 1.7)} ${-i * 23}" stroke-width="2" opacity=".5"/>`).join('')).join('');
  g += `<path d="M-300 -280 L300 -280 L300 -300 L-300 -300Z" fill="${st[0]}"/>`;
  g += `<g><rect x="-280" y="-440" width="220" height="140" fill="${night ? '#3a5a7a' : '#4a8ac0'}"/><path d="M-292 -440 L-170 -500 L-48 -440Z" fill="${night ? '#2a4a6a' : '#3a7ab0'}"/>${[0, 1, 2, 3].map(i => `<rect x="${-270 + i * 52}" y="-490" width="30" height="40" fill="#f2ead8" opacity=".85"/>`).join('')}<rect x="-200" y="-390" width="60" height="90" fill="#1a1210"/></g>`;
  g += `<g><rect x="60" y="-440" width="220" height="140" fill="${night ? '#7a2a22' : '#c03a2a'}"/><path d="M48 -440 L170 -500 L292 -440Z" fill="${night ? '#6a1e1a' : '#a82a22'}"/>${[0, 1, 2, 3].map(i => `<circle cx="${84 + i * 58}" cy="-470" r="13" fill="#f2ead8" opacity=".85"/>`).join('')}<rect x="140" y="-390" width="60" height="90" fill="#1a1210"/></g>`;
  if (o.fires !== false) g += [-320, -10, 320].map(bx => `<rect x="${bx - 20}" y="-330" width="40" height="30" fill="#3a2a22"/>` + fires13(t + bx, -330, [bx])).join('');
  g += `<path d="M-60 -6 Q-30 -40 0 -10 Q-20 10 -60 -6Z M60 -6 Q30 -40 0 -10 Q20 10 60 -6Z" fill="#7a9a4a"/>`;
  return g + `</g>`; }
// white flat-roof houses with lit doors (city fabric)
function houses14(t, base, n, s, seed, night, o) { o = o || {}; const r = rnd2(seed); let g = '';
  for (let i = 0; i < n; i++) { const w = (120 + r() * 80) * s, h = (70 + r() * 70) * s, x = -60 + i * (2040 / n) + r() * 20 * s;
    g += `<g stroke="${INK}" stroke-width="${Math.max(2, 4 * s)}"><rect x="${x}" y="${base - h}" width="${w}" height="${h}" fill="${night ? ['#5a5650', '#4e4a44', '#625e56'][i % 3] : ['#f2ead8', '#e8dcc4', '#ede4d0'][i % 3]}"/><rect x="${x - 4 * s}" y="${base - h - 10 * s}" width="${w + 8 * s}" height="${12 * s}" fill="${night ? '#6a665e' : '#d8ccb4'}"/>` +
      `<rect x="${x + w * .4}" y="${base - h * .55}" width="${w * .2}" height="${h * .55}" fill="${night && r() > .4 ? '#ffb050' : '#2a1e16'}" opacity="${night ? .9 : 1}"/>` + (o.flowers && !night ? `<g stroke="none">${[0, 1, 2].map(j => `<circle cx="${x + 14 * s + j * 22 * s}" cy="${base - h - 16 * s}" r="${9 * s}" fill="${['#d84a6a', '#e8b83a', '#c83a2a'][j]}"/>`).join('')}<path d="M${x + 6 * s} ${base - h - 10 * s} q${30 * s} -16 ${60 * s} 0" stroke="#4a7a3a" stroke-width="${6 * s}" fill="none"/></g>` : '') + `</g>`; }
  return g; }
// ---------- backdrops (angles)
// SKY: the whole island city on the lake at night (or day)
function cityLake14(t, lt, o) { o = o || {}; const night = o.night !== false; let g = night ? sky13('#070a18', '#1e2238') : sky13('#6aa8d8', '#e8dcc0');
  if (night) g += stars(30, 3) + `<g opacity=".5">${cloudsB(t, 160, '#2a2e44', .9)}</g>`; else g += clouds13(t, 140) + birds13(t, 6, 140, 4);
  g += volcano14(380, 520, 420, 250, night ? '#14182a' : '#8a96a8', !night, t) + volcano14(1520, 520, 360, 200, night ? '#181c2e' : '#9aa4b4', !night, t) + volcano14(1660, 520, 260, 300, night ? '#121626' : '#7a889a', true, t);
  g += `<rect y="510" width="1920" height="30" fill="${night ? '#1a2030' : '#a8b49a'}"/>` + water14(t, 530, night ? '#141c2e' : '#5a9ac0', night ? '#0a0e1a' : '#3a7aa0', { id: 'cl' });
  g += `<path d="M300 690 Q960 600 1640 690 Q1700 760 1500 790 Q960 830 420 790 Q240 760 300 690Z" fill="${night ? '#3a3632' : '#d8ccb0'}"/>`;
  g += `<path d="M-40 760 L470 735" stroke="${night ? '#4a4640' : '#c8bca4'}" stroke-width="16"/><path d="M1460 735 L1960 700" stroke="${night ? '#4a4640' : '#c8bca4'}" stroke-width="14"/><path d="M960 800 L980 1080" stroke="${night ? '#4a4640' : '#c8bca4'}" stroke-width="22"/>`;
  const stg = o.stage === undefined ? 2 : o.stage;
  if (stg === 0) g = g.replace(/<path d="M300 690[^>]*>/, `<path d="M760 720 Q960 690 1160 720 Q1120 770 960 775 Q800 770 760 720Z" fill="#8a7a4a"/>`).replace(/<path d="M-40 760 L470 735"[^>]*\/><path d="M1460 735[^>]*\/><path d="M960 800[^>]*\/>/, '') + [820, 900, 1040, 1100].map(x => `<g stroke="${INK}" stroke-width="3"><rect x="${x - 22}" y="712" width="44" height="26" fill="#c8a870"/><path d="M${x - 28} 712 L${x} 690 L${x + 28} 712Z" fill="#a8884a"/></g>`).join('') + `<rect x="950" y="680" width="24" height="30" fill="#c8bca4" stroke="${INK}" stroke-width="3"/>`;
  else if (stg === 1) g += [[520, 760], [760, 745], [1180, 745], [1420, 760], [680, 790], [1260, 790]].map(([x, y], i) => town14(x, y, .7, i + 3)).join('') + temple14(960, 730, .24, t, { night });
  else g += houses14(t, 760, 22, .55, 4, night) + temple14(960, 700, .42, t, { night }) + houses14(t, 800, 26, .6, 9, night);
  if (night && o.column) for (let i = 0; i < 26; i++) { const x = 440 - i * 17 - (lt || 0) * 6; g += `<circle cx="${x}" cy="${738 + i * .4}" r="3" fill="#ffd27a"/><circle cx="${x}" cy="${738 + i * .4}" r="9" fill="#ffb040" opacity=".2"/>`; }
  if (o.canoes) for (let i = 0; i < 40; i++) { const x = 200 + hash(i * 3) * 1500, y = 820 + hash(i * 5) * 220 - (lt || 0) * 4 * hash(i); g += `<circle cx="${x}" cy="${y}" r="3.5" fill="#ffd27a"/><circle cx="${x}" cy="${y}" r="12" fill="#ffb040" opacity=".18"/>`; }
  g += ripples14(t, 560, 1080, 30, .35);
  return g + (o.rain !== false && night ? rain(t, .32) : ''); }
// causeway at water level, column of Spaniards crossing in the rain
function causeway14(t, lt, o) { o = o || {}; let g = sky13('#05070f', '#141a2c') + `<g opacity=".7">${cloudsB(t, 120, '#1e2234', 1)}</g>`;
  g += `<g opacity=".55">${temple14(1500, 520, .32, t, { night: 1 })}${houses14(t, 540, 14, .4, 6, 1)}</g>`;
  g += water14(t, 540, '#121a2c', '#070a12', { id: 'cw' }) + `<path d="M-40 700 L1960 640 L1960 720 L-40 790Z" fill="#4a4640" stroke="${INK}" stroke-width="5"/><path d="M-40 790 L1960 720 L1960 750 L-40 826Z" fill="#2e2a26"/>`;
  if (o.gap) g += `<path d="M${o.gap - 90} 712 L${o.gap + 90} 706 L${o.gap + 90} 760 L${o.gap - 90} 770Z" fill="#0a0e18"/>` + ripples14(t, 712, 760, 6, .6);
  const walk = o.walk === undefined ? 1 : o.walk; const list = [];
  for (let i = 0; i < 7; i++) { const x = 300 + i * 230 - ((lt || 0) * 40 * walk) % 230; const y = 760 - x * .033;
    if (i === 3 && o.horse !== false) g += horse14(x + 60, y, .42, t, { flip: 1 });
    else list.push([i % 2 ? 'spanB' : 'spanS', x, y, .46, { flip: 1, pose: walk ? 'walk' : 'idle', walk: t * .9 + i, expr: o.expr || 'worried', pike: i % 3 === 0, pikeAng: -14 }]); }
  g += G14(list);
  if (o.bridge) g += `<g stroke="${INK}" stroke-width="5"><path d="M${780 - (lt || 0) * 40} 520 L${1180 - (lt || 0) * 40} 505 L${1180 - (lt || 0) * 40} 530 L${780 - (lt || 0) * 40} 545Z" fill="#7a5a3a"/></g>`;
  g += [200, 1700].map((x, i) => torch14(x, 600 - i * 40, t + i, .7)).join('') + water14(t, 860, '#0e1422', '#05070c', { id: 'cw2' }) + ripples14(t, 860, 1080, 26, .55);
  return g + rain(t, .5) + rain(t + 3.3, .3); }
// close: soldiers' faces in the rain
function soldiersClose14(t, lt, o) { o = o || {}; return sky13('#05070f', '#141a2c') + `<g opacity=".5">${temple14(1300, 640, .5, t, { night: 1 })}</g>` + water14(t, 700, '#121a2c', '#070a12', { id: 'sc' }) +
  G14([['spanB', 1450, 1500, 1.5, { flip: 1, expr: 'worried', headTilt: -4 }], ['spanS', 780, 1620, 2.0, { flip: 1, expr: o.expr || 'worried', pike: 1, pikeAng: -10 }]]) + rain(t, .55) + rain(t + 2, .35); }
// close-up: gold in a saddlebag
function goldBag14(t, lt) { let g = sky13('#0a0d18', '#1a1e2c') + `<rect width="1920" height="1080" fill="#3a2a1e" opacity=".5"/>`;
  g += `<path d="M300 1080 Q260 560 620 470 L1360 470 Q1680 560 1640 1080Z" fill="#6a4426" stroke="${INK}" stroke-width="8"/><path d="M560 470 Q960 330 1400 470 Q1300 560 960 560 Q620 560 560 470Z" fill="#4a2e1a" stroke="${INK}" stroke-width="8"/>`;
  g += [[760, 600, -8], [1000, 590, 6], [1180, 640, -4], [880, 690, 3], [1100, 730, -10]].map(([x, y, r], i) => goldBar14(x, y, 1.15, r, Math.max(0, Math.sin(t * 2.4 + i * 1.7)))).join('');
  g += `<path d="M560 470 Q960 600 1400 470" fill="none" stroke="#2a1a10" stroke-width="10"/>` + [...Array(30)].map((_, i) => { const k = (t * .9 + hash(i)) % 1; return `<line x1="${hash(i * 3) * 1920}" y1="${k * 1200 - 100}" x2="${hash(i * 3) * 1920 - 6}" y2="${k * 1200 - 70}" stroke="#d8e4f0" stroke-width="3" opacity=".5"/>`; }).join('');
  return g + `<ellipse cx="960" cy="640" rx="420" ry="200" fill="#ffd27a" opacity="${.08 + .05 * Math.sin(t * 3)}"/>`; }
// rooftop: a woman sees them and shouts
function rooftop14(t, lt, o) { o = o || {}; let g = sky13('#070a18', '#1e2238') + `<g opacity=".7">${cloudsB(t, 140, '#2a2e44', 1)}</g>` + water14(t, 560, '#141c2e', '#0a0e1a', { id: 'rt' });
  g += `<g opacity=".8">${causewayMini14(t, lt)}</g>` + houses14(t, 700, 9, .9, 13, 1);
  g += `<rect x="-40" y="760" width="2000" height="340" fill="#5e5a52" stroke="${INK}" stroke-width="6"/><rect x="-40" y="740" width="2000" height="30" fill="#6e6a62" stroke="${INK}" stroke-width="5"/>`;
  g += `<g stroke="${INK}" stroke-width="5"><ellipse cx="1500" cy="850" rx="70" ry="80" fill="#a8603a"/><ellipse cx="1500" cy="780" rx="40" ry="14" fill="#7a4428"/></g>` + torch14(1720, 650, t, .9);
  g += Q14('azW', 1060, 1260, 1.25, { flip: 1, pose: lt > .4 ? 'point' : 'idle', expr: lt > .4 ? 'shout' : 'shock' });
  return g + rain(t, .45) + flash14(lt, 1.2, .3); }
function causewayMini14(t, lt) { let g = `<path d="M-40 620 L1960 600" stroke="#4a4640" stroke-width="18"/>`; for (let i = 0; i < 30; i++) { const x = 200 + i * 40 - (lt || 0) * 10; g += `<rect x="${x}" y="${596 - x * .01}" width="8" height="18" fill="#1a1a20"/><rect x="${x - 2}" y="${588 - x * .01}" width="12" height="8" fill="#8a929a"/>`; } return g; }
// temple top, low angle, drummer beating the great drum
function templeTop14(t, lt, o) { o = o || {}; let g = sky13('#05070f', '#2a1a22') + `<g opacity=".6">${cloudsB(t, 150, '#2a2234', 1)}</g>`;
  g += `<path d="M-200 1080 L520 380 L1400 380 L2120 1080Z" fill="#5e564c" stroke="${INK}" stroke-width="6"/>` + [...Array(16)].map((_, i) => `<path d="M${520 - i * 46} ${380 + i * 44} L${1400 + i * 46} ${380 + i * 44}" stroke="${INK}" stroke-width="3" opacity=".45"/>`).join('');
  g += `<path d="M520 380 L1400 380 L1400 360 L520 360Z" fill="#6a6258" stroke="${INK}" stroke-width="5"/><g transform="translate(960,360) scale(.85)">${temple14(0, 0, 1, t, { night: 1, fires: false, glow: false }).replace(/<path d="M-?\d+ 0 L-?\d+ -70[^>]*>/, '')}</g>`;
  const hit = (t * 2.2) % 1 < .18;
  g += [600, 1320].map((x, i) => `<rect x="${x - 40}" y="320" width="80" height="50" fill="#3a2a22" stroke="${INK}" stroke-width="5"/>` + fires13(t + i, 320, [x])).join('') + sparks(t, 500, 100, 900, 300, 16, 4);
  g += `<g stroke="${INK}" stroke-width="8"><rect x="640" y="700" width="300" height="300" rx="24" fill="#7a4a2a"/><ellipse cx="790" cy="700" rx="150" ry="36" fill="#c8a07a"/>${[0, 1, 2, 3, 4].map(i => `<path d="M${670 + i * 60} 740 L${670 + i * 60} 990" stroke="#5a3218" stroke-width="7"/>`).join('')}<path d="M640 860 L940 860" stroke="#b8302a" stroke-width="16"/></g>`;
  g += Q14('drummer', 1120, 1420, 1.5, { flip: 1, pose: hit ? 'point' : 'hold', expr: 'shout' }) + (hit ? `<ellipse cx="790" cy="700" rx="220" ry="60" fill="none" stroke="#ffd27a" stroke-width="6" opacity=".7"/>` : '');
  return g + rain(t, .4) + flash14(lt, .9, .3) + bolt14(lt, .9, 1500); }
// canoes with torches closing in (water level)
function canoes14(t, lt, o) { o = o || {}; let g = sky13('#05070f', '#141a2c') + `<g opacity=".55">${houses14(t, 560, 16, .35, 3, 1)}${temple14(600, 540, .26, t, { night: 1 })}</g>` + water14(t, 560, '#141c2e', '#05070c', { id: 'cn' });
  for (let r = 0; r < 4; r++) for (let i = 0; i < 6 - r; i++) { const x = 160 + i * (1700 / (6 - r)) + r * 90 + (lt || 0) * (14 + r * 10) * (i % 2 ? 1 : -1); const y = 600 + r * 120 + (lt || 0) * r * 8;
    g += canoe14(x, y, .3 + r * .17, t + i, { torch: (i + r) % 2 === 0, club: r > 1, n: r > 1 ? 3 : 2, dark: r === 0 }); }
  return g + ripples14(t, 580, 1080, 30, .5) + rain(t, .4); }
// a soldier chest-deep, losing the fight with the water
function sink14(t, lt, o) { o = o || {}; const d = clamp(lt / 3) * 120; let g = sky13('#05070f', '#141a2c') + `<g opacity=".7">${causewayMini14(t, lt)}</g>` + water14(t, 620, '#121a2c', '#05070c', { id: 'sk' });
  g += canoe14(1500, 700, .7, t, { torch: 1, club: 1, flip: 1 }) + `<g>${Q14('spanS', 820, 1390 + d * .6, 1.6, { expr: 'shock', pose: 'stretch', headTilt: 6, noShadow: 1 })}</g>` + goldBar14(700, 880 + d * 1.4, .7, 30 + d * .2, .5);
  g += `<rect y="${830}" width="1920" height="260" fill="#0c1220" opacity=".93"/>` + [...Array(10)].map((_, i) => `<ellipse cx="${820 + Math.sin(t * 2 + i) * 160}" cy="${830 + i * 2}" rx="${60 + i * 18}" ry="10" fill="none" stroke="#cfe0f0" stroke-width="3" opacity="${.5 - i * .04}"/>`).join('');
  return g + ripples14(t, 840, 1080, 20, .5) + rain(t, .45) + flash14(lt, .5, .25); }
// underwater: gold bar sinking into the dark mud
function underwater14(t, lt, o) { o = o || {}; const y = 160 + E(clamp(lt / (o.dur || 4))) * (o.floor ? 560 : 520); let g = `<defs><linearGradient id="uw14" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1e3a44"/><stop offset=".6" stop-color="#0c1c22"/><stop offset="1" stop-color="#05090c"/></linearGradient></defs><rect width="1920" height="1080" fill="url(#uw14)"/>`;
  g += [...Array(5)].map((_, i) => `<path d="M${600 + i * 180} 0 L${520 + i * 200} 1080 L${600 + i * 200} 1080 L${660 + i * 180} 0Z" fill="#8ac0c8" opacity="${.05 + .03 * Math.sin(t * .8 + i)}"/>`).join('');
  g += `<path d="M-40 900 Q480 860 960 890 Q1440 920 1960 870 L1960 1080 L-40 1080Z" fill="#1a1a14"/>` + [...Array(20)].map((_, i) => `<path d="M${hash(i) * 1920} ${900 + hash(i * 2) * 40} q${10 + Math.sin(t + i) * 10} -60 ${4} -120" stroke="#2a3a2a" stroke-width="6" fill="none"/>`).join('');
  g += goldBar14(960 + Math.sin(lt * 1.5) * 30, y, 1.3, 14 + Math.sin(lt * 1.2) * 18, .6 + .4 * Math.sin(t * 3)) + [...Array(12)].map((_, i) => { const k = (t * .5 + i / 12) % 1; return `<circle cx="${960 + Math.sin(i * 2 + t) * 40}" cy="${y - 60 - k * 500}" r="${4 + i % 4}" fill="none" stroke="#cfe8f0" stroke-width="2" opacity="${(1 - k) * .6}"/>`; }).join('');
  return g + `<ellipse cx="960" cy="${y}" rx="200" ry="80" fill="#ffd27a" opacity=".1"/>` + [...Array(30)].map((_, i) => `<circle cx="${(hash(i) * 1920 + t * 6) % 1920}" cy="${(hash(i * 5) * 1080 - t * 10 + 2160) % 1080}" r="2" fill="#a8c8c8" opacity=".4"/>`).join(''); }
// Cortés close-up in the rain, a sea of native warriors behind him (hint for the payoff)
function cortesAllies14(t, lt) { let g = sky13('#0a0d18', '#2a2236') + `<g opacity=".6">${cloudsB(t, 160, '#2a2e44', 1)}</g>` + `<rect y="640" width="1920" height="440" fill="#1a1a1e"/>`;
  for (let r = 0; r < 3; r++) g += `<g opacity="${.45 + r * .2}">${silRow(700 + r * 70, 70 + r * 20, 34 - r * 6, ['#2a2a30', '#3a3238', '#4a3a3a'][r], r + 3, true)}</g>`;
  g += [200, 560, 1500, 1800].map((x, i) => banner13(x, 360 + i % 2 * 40, 420, ['#f2ead8', '#b8302a', '#f2ead8', '#2a8a5a'][i], t)).join('');
  g += Q14('cortes', 960, 1700, 2.3, { expr: 'determined', headTilt: -3 });
  return g + rain(t, .45); }
// schoolbook page
function book14(t, lt) { let g = `<rect width="1920" height="1080" fill="#3a2a1e"/>` + `<g stroke="${INK}" stroke-width="6"><path d="M240 160 L940 200 L940 960 L240 920Z" fill="#f2ead8"/><path d="M1680 160 L980 200 L980 960 L1680 920Z" fill="#ece2cc"/><path d="M940 200 Q960 180 980 200 L980 960 Q960 940 940 960Z" fill="#c8bca4"/></g>`;
  g += `<text x="590" y="320" text-anchor="middle" font-family="Georgia,serif" font-weight="bold" font-size="54" fill="${INK}" transform="rotate(3 590 320)">CHAPTER 7</text><text x="590" y="400" text-anchor="middle" font-family="Georgia,serif" font-size="44" fill="${INK}" transform="rotate(3 590 400)">The Conquest</text>`;
  g += [...Array(7)].map((_, i) => `<path d="M330 ${470 + i * 54} L860 ${500 + i * 54}" stroke="#8a7a62" stroke-width="10" opacity=".5"/>`).join('');
  g += `<g transform="rotate(-2 1330 400)"><rect x="1080" y="260" width="500" height="300" fill="#d8ccb0" stroke="${INK}" stroke-width="4"/>${Q14('cortes', 1330, 556, .5, { expr: 'determined', noShadow: 1 })}</g>`;
  g += `<text x="1330" y="660" text-anchor="middle" font-family="Georgia,serif" font-weight="bold" font-size="46" fill="${INK}" transform="rotate(-2 1330 660)">CORTÉS CONQUERS</text><text x="1330" y="720" text-anchor="middle" font-family="Georgia,serif" font-weight="bold" font-size="46" fill="${INK}" transform="rotate(-2 1330 720)">THE AZTECS</text>`;
  const k = prog(lt, .7, .9); if (k > 0) g += `<g opacity="${k}" transform="translate(1330,830) rotate(-12) scale(${lerp(1.6, 1, k)})"><rect x="-260" y="-70" width="520" height="140" fill="none" stroke="#c8302a" stroke-width="12"/><text y="26" text-anchor="middle" font-family="Georgia,serif" font-weight="bold" font-size="76" fill="#c8302a">NOT QUITE</text></g>`;
  return g + `<rect width="1920" height="1080" fill="#ffb060" opacity=".06"/>`; }
// map: the empire grows red from one island, then ships appear on the coast
function map14(t, lt, o) { o = o || {}; const y = o.y || '1500';
  // real satellite base (NASA Blue Marble, aligned to the projection) + drifting cloud wisps
  let g = `<image href="bm14.jpg" width="1920" height="1080" preserveAspectRatio="none"/>`;
  (o.L || []).forEach(l => { const a = l.at === undefined ? 1 : prog(lt, l.at, l.at + .35); if (a <= 0) return; g += `<path d="${M14[l.k]}" fill="${l.c}" opacity="${a * (l.op || .4)}" stroke="#f2ead8" stroke-width="2" stroke-dasharray="6 6"/>`; });
  if (o.grow) { const c = CITY14.TENOCHTITLAN, gr = o.grow; const r = gr.r0 + (gr.r1 - gr.r0) * E(prog(lt, gr.t0, gr.t1)); let d = '';
    for (let i = 0; i <= 48; i++) { const a = i / 48 * Math.PI * 2, rr = r * (1 + .12 * Math.sin(a * 5 + 1) + .07 * Math.sin(a * 9)); d += (i ? 'L' : 'M') + (c[0] + Math.cos(a) * rr).toFixed(1) + ' ' + (c[1] + Math.sin(a) * rr).toFixed(1); }
    g += `<defs><clipPath id="gr14"><path d="${d}Z"/></clipPath></defs><g clip-path="url(#gr14)">${EMP14(1)}</g>`; }
  if (o.full) g += EMP14(1);
  { const p = CITY14.TENOCHTITLAN; g += `<ellipse cx="${p[0] + 6}" cy="${p[1]}" rx="14" ry="10" fill="#3a7ab0" stroke="#f2ead8" stroke-width="2"/>`; }
  (o.ships || []).forEach((s, i) => { const a = prog(lt, s[2], s[2] + .5); if (a <= 0) return; const x = lerp(s[0] + 160, s[0], E(prog(lt, s[2], s[2] + 1.5))); g += `<g opacity="${a}">${ship13(x, s[1], .14, t + i)}</g>`; });
  (o.lab || []).forEach(l => { const a = prog(lt, l[3] || .4, (l[3] || .4) + .4); g += `<text x="${l[1]}" y="${l[2]}" text-anchor="middle" font-family="Georgia,serif" font-weight="bold" font-size="${l[4] || 44}" fill="#fff" stroke="${INK}" stroke-width="7" paint-order="stroke" opacity="${a}" letter-spacing="2">${l[0]}</text>`; });
  (o.cities || []).forEach(cn => { const p = CITY14[cn]; const a = prog(lt, .3, .7); g += `<g opacity="${a}"><path d="M${p[0]} ${p[1] - 16} L${p[0] + 5} ${p[1] - 5} L${p[0] + 16} ${p[1]} L${p[0] + 5} ${p[1] + 5} L${p[0]} ${p[1] + 16} L${p[0] - 5} ${p[1] + 5} L${p[0] - 16} ${p[1]} L${p[0] - 5} ${p[1] - 5}Z" fill="#ffd040" stroke="${INK}" stroke-width="3"/><text x="${p[0]}" y="${p[1] - 26}" text-anchor="middle" font-family="Georgia,serif" font-weight="bold" font-size="30" fill="#fff" stroke="${INK}" stroke-width="6" paint-order="stroke">${cn}</text></g>`; });
  return g; }
// empire on the satellite map: translucent red + glowing gold border
const EMP14 = (a) => `<path d="${M14.A1500}" fill="#e8180f" opacity="${.62 * a}"/><path d="${M14.A1500}" fill="none" stroke="#ffc840" stroke-width="12" opacity="${.45 * a}" filter="url(#gl)"/><path d="${M14.A1500}" fill="none" stroke="#ffe08a" stroke-width="3.5" opacity="${a}" stroke-linejoin="round"/>`;
const NGT14 =[['#2a3a7a', .32, 'soft-light'], ['#ff7a30', .06, 'screen']];
