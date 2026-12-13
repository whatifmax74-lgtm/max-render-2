// EP21 p1-p9 sets: cast for every era + Kyoto, village, battlefield, sea, castle, Edo, Meiji hall, props, maps
Object.assign(HATS, {
  eboshi: (o) => (o.beard ? BEARD(o.beardCol || '#2a2a2a') : '') + `<path d="M-70 -70 Q-80 -220 -20 -250 Q60 -270 70 -200 Q80 -130 70 -70 Q0 -90 -70 -70Z" fill="#141216"/><path d="M-100 -30 Q-104 -96 -60 -110 L60 -110 Q104 -96 100 -30 Q80 -74 0 -78 Q-80 -74 -100 -30Z" fill="${o.hairC || '#141214'}"/><path d="M-70 -80 L70 -80" stroke="#3a3a42" stroke-width="5"/>`,
  jinga: (o) => `<path d="M-170 -40 Q0 -170 170 -40 Q0 -70 -170 -40Z" fill="#2a2420"/><path d="M-170 -40 Q0 -64 170 -40" stroke="#c8a040" stroke-width="5" fill="none"/><circle cx="0" cy="-100" r="16" fill="${o.mon || '#c8a040'}"/>`,
  strawJ: (o) => `<path d="M-180 -30 Q0 -190 180 -30 Q0 -56 -180 -30Z" fill="#d8b878"/>${[...Array(7)].map((_, i) => `<path d="M${-150 + i * 50} -40 L0 -150" stroke="#b8985a" stroke-width="3"/>`).join('')}`,
  kabutoG: (o) => HATS.kabuto(Object.assign({}, o, { horns: false })) + [...Array(11)].map((_, i) => { const a = (-160 + i * 14) * Math.PI / 180; return `<path d="M0 -150 L${Math.cos(a) * 230} ${-150 + Math.sin(a) * 230}" stroke="${GOLD21}" stroke-width="16" stroke-linecap="round"/>`; }).join(''),
  hoodW: (o) => `<path d="M-118 60 Q-130 -150 0 -150 Q130 -150 118 60 L96 40 Q100 -96 0 -100 Q-100 -96 -96 40Z" fill="#f2f2ee"/>`,
  bicorne: (o) => (o.side ? `<path d="M-100 -40 Q-104 -110 0 -116 Q104 -110 100 -40Z" fill="#141420"/>` : '') + `<path d="M-190 -50 Q0 -210 190 -50 Q0 -90 -190 -50Z" fill="#141420"/><path d="M-190 -50 Q0 -90 190 -50" stroke="${GOLD21}" stroke-width="7" fill="none"/>` + `<path d="M-108 -10 Q-112 -90 -60 -100 L60 -100 Q112 -90 108 -10 Q90 -60 0 -64 Q-90 -60 -108 -10Z" fill="#8a8a8a"/>`,
  mongol: (o) => BEARD(o.beardCol || '#1a1210') + `<path d="M-104 -30 Q-110 -160 0 -170 Q110 -160 104 -30Q0 -52 -104 -30Z" fill="#7a5a2a"/><path d="M-114 -30 Q0 -60 114 -30 L118 0 Q0 -30 -118 0Z" fill="#5a3a1a"/><path d="M-6 -170 L6 -170 L2 -230 L-2 -230Z" fill="#c8a040"/><path d="M-2 -226 Q30 -260 40 -230" stroke="#b8302a" stroke-width="10" fill="none"/>`,
  kepiP: (o) => HATS.kepiJ(o).replace('#1a2240', '#141418').replace('#b8302a', '#d8d8d8'),
});
Object.assign(CAST, {
  noble: { hat: 'eboshi', hairStyle: 'none', look: LK('#7a3a8a', '#9a4aa8', '#b864c0', '#5a2a6a', '#f2ead8', Object.assign({ shoes: '#141216' }, SKJ)), over: 'robeN' },
  nobleG: { hat: 'eboshi', hairStyle: 'none', look: LK('#2a6a5a', '#3a8a72', '#4aa48a', '#1e4a40', '#f2ead8', Object.assign({ shoes: '#141216' }, SKJ)), over: 'robeN' },
  ladyH: { dress: true, hairStyle: 'long', look: LK('#a82a3a', '#c83a4a', '#e05a5a', '#c83a4a', '#f2ead8', Object.assign({ hair: '#0e0c0e' }, SKJ)), over: 'robeL' },
  farmer: { hat: 'strawJ', hairStyle: 'none', look: LK('#6a5a3a', '#7e6c48', '#96825a', '#5a4a32', '#d8ccb0', Object.assign({ shoes: '#5a4a32' }, SKJ)), over: 'kimonoS' },
  farmerB: { hat: 'chon', hairStyle: 'none', look: LK('#3a4a5a', '#4a5e70', '#5e7486', '#3a4a5a', '#d8ccb0', Object.assign({ shoes: '#5a4a32' }, SKJ)), over: 'kimonoS' },
  bandit: { hat: 'hachi', hairStyle: 'none', beard: true, beardCol: '#141214', look: LK('#3a2a1e', '#4a3826', '#5e4a32', '#2a1e16', '#6a5a44', Object.assign({ shoes: '#2a1e16' }, SKJ)), over: 'kimonoS' },
  samW: { hat: 'kabuto', lace: '#e8e4d8', hairStyle: 'none', look: LK('#3a3a40', '#4a4a52', '#5e5e68', '#2a2a30', '#2a2a30', Object.assign({ shoes: '#2a1e16' }, SKJ)), over: 'yoroiW' },
  samG: { hat: 'kabuto', lace: '#2a8a4a', horns: false, hairStyle: 'none', look: LK('#1e3a2a', '#2a4e3a', '#3a644a', '#2a2a30', '#2a2a30', Object.assign({ shoes: '#2a1e16' }, SKJ)), over: 'yoroiG' },
  yoshi: { hat: 'kabuto', lace: '#e8e4d8', hairStyle: 'none', look: LK('#3a3a40', '#4a4a52', '#5e5e68', '#2a2a30', '#2a2a30', Object.assign({ shoes: '#2a1e16', skin1: '#f0caa2' }, SKJ)), over: 'yoroiW' },
  yori: { hat: 'eboshi', hairStyle: 'none', mustache: true, look: LK('#1e1e24', '#2a2a34', '#3a3a46', '#1e1e24', '#f2ead8', Object.assign({ shoes: '#141216' }, SKJ)), over: 'robeN' },
  kiyo: { hat: 'eboshi', hairStyle: 'none', look: LK('#8a1e1a', '#a82a22', '#c43a30', '#5a1410', '#f2ead8', Object.assign({ shoes: '#141216' }, SKJ)), over: 'robeN' },
  mongolW: { hat: 'mongol', hairStyle: 'none', look: LK('#5a3a1e', '#704a28', '#8a5e34', '#3a2a1a', '#8a8a86', { skin1: '#d4aa82' }), over: 'yoroiM' },
  kublai: { hat: 'mongol', s: 1.1, hairStyle: 'none', beard: true, beardCol: '#2a1c14', look: LK('#8a6a1e', '#a8822a', '#c49a3a', '#5a2a22', '#d8a83a', { skin1: '#d4aa82' }) },
  ashi: { hat: 'jinga', hairStyle: 'none', look: LK('#3a3a2a', '#4a4a36', '#5e5e46', '#3a3a2a', '#d8ccb0', Object.assign({ shoes: '#4a3a2a' }, SKJ)), over: 'doJ' },
  nobu: { hat: 'chon', hairStyle: 'none', mustache: true, look: LK('#1a1a1e', '#26262c', '#34343c', '#1a1a1e', '#b8302a', Object.assign({ shoes: '#141216' }, SKJ)), over: 'kamishimo' },
  hide: { hat: 'kabutoG', hairStyle: 'none', s: .86, look: LK('#8a6a1e', '#a8822a', '#c49a3a', '#5a2a22', '#d8a83a', Object.assign({ shoes: '#141216', skin1: '#d8a882' }, SKJ)), over: 'kamishimoG' },
  ieyasu: { hat: 'chon', hairStyle: 'none', s: 1.08, look: LK('#3a2a4a', '#4a3a5e', '#5e4a74', '#2a1e36', '#d8ccb0', Object.assign({ shoes: '#141216' }, SKJ)), over: 'kamishimo' },
  takeda: { hat: 'kabuto', lace: '#b8302a', hairStyle: 'none', beard: true, beardCol: '#2a2a2a', look: LK('#7a1e1a', '#962a22', '#b03a30', '#2a2a30', '#2a2a30', Object.assign({ shoes: '#2a1e16' }, SKJ)), over: 'yoroi' },
  uesugi: { hat: 'hoodW', hairStyle: 'none', look: LK('#2a2a30', '#3a3a42', '#4a4a54', '#2a2a30', '#f2f2ee', Object.assign({ shoes: '#2a1e16' }, SKJ)), over: 'yoroiB' },
  porto: { hat: 'morion', hairStyle: 'none', beard: true, beardCol: '#5a3a1e', look: LK('#5a2a5a', '#6e3a6e', '#864a86', '#2a1e2a', '#e8e0d0', SKS) },
  smith: { hat: 'hachi', hairStyle: 'none', look: LK('#2a2a30', '#3a3a42', '#4a4a54', '#2a2a30', '#d8ccb0', Object.assign({ shoes: '#2a1e16' }, SKJ)), over: 'apron' },
  clerk: { hat: 'chon', hairStyle: 'none', look: LK('#2a3a4a', '#3a4e60', '#4a6476', '#2a3a4a', '#d8ccb0', Object.assign({ shoes: '#141216' }, SKJ)), over: 'kamishimo' },
  merch: { hat: 'chon', hairStyle: 'none', look: LK('#6a4a2a', '#805c36', '#9a7044', '#5a3e22', '#d8ccb0', Object.assign({ shoes: '#4a3a2a' }, SKJ)), over: 'kimonoS' },
  ronin: { hat: 'hachi', hairStyle: 'none', look: LK('#141418', '#1e1e24', '#2a2a32', '#141418', '#f2f2ee', Object.assign({ shoes: '#141216' }, SKJ)), over: 'ronin' },
  perry: { hat: 'bicorne', side: 1, hairStyle: 'none', look: LK('#141c3a', '#1e2a52', '#2a3a6a', '#141c3a', '#f2f2f2', Object.assign({ shoes: '#0a0a0a' }, SKS)), over: 'navyUS' },
  sailorUS: { hat: 'bare', hairStyle: 'tuft', look: LK('#1e2a52', '#2a3a6a', '#3a4e84', '#f2f2f2', '#f2f2f2', Object.assign({ hair: '#5a3a22' }, SKS)) },
  shinsen: { hat: 'hachi', hairStyle: 'none', look: LK('#5a9ad0', '#6aaee0', '#84c0ec', '#2a2a32', '#f2f2ee', Object.assign({ shoes: '#141216' }, SKJ)), over: 'shinsen' },
  kido: { hat: 'slick', hairStyle: 'none', look: LK('#1a1a20', '#26262e', '#34343e', '#1a1a20', '#f2f2f2', Object.assign({ shoes: '#0a0a0a' }, SKJ)), over: 'tie' },
  saigoU: { hat: 'bare', s: 1.12, hairStyle: 'none', look: LK('#141c3a', '#1e2a52', '#2a3a6a', '#141c3a', '#f2f2f2', Object.assign({ shoes: '#0a0a0a', hair: '#141214' }, SKJ)), over: 'uniJ' },
  police: { hat: 'kepiP', hairStyle: 'none', look: LK('#141418', '#1e1e24', '#2a2a32', '#141418', '#1e1e24', Object.assign({ shoes: '#0a0a0a' }, SKJ)), over: 'uniP' },
  student: { hat: 'hachi', hairStyle: 'none', look: LK('#2a2a30', '#3a3a42', '#4a4a54', '#3a3a42', '#d8d0c0', Object.assign({ shoes: '#2a1e16' }, SKJ)), over: 'kimonoS' },
  rick: { hat: 'strawJ', hairStyle: 'none', look: LK('#3a3a42', '#4a4a54', '#5e5e6a', '#2a2a32', '#d8d0c0', Object.assign({ shoes: '#2a1e16' }, SKJ)) },
  brit: { hat: 'bicorne', hairStyle: 'none', look: LK('#141c3a', '#1e2a52', '#2a3a6a', '#f2f2f2', '#f2f2f2', Object.assign({ shoes: '#0a0a0a' }, SKS)), over: 'navyUS' },
  nitobe: { hat: 'slick', mustache: true, hairStyle: 'none', look: LK('#2a2a2e', '#36363c', '#46464e', '#2a2a2e', '#f2f2f2', Object.assign({ shoes: '#0a0a0a' }, SKJ)), over: 'tie' },
});
Object.assign(OVER14, {
  yoroiW: () => OVER14.yoroi('#e8e4d8'), yoroiG: () => OVER14.yoroi('#2a8a4a'), yoroiM: () => OVER14.yoroi('#8a5a2a'),
  robeN: () => `<path d="M-74 100 Q-150 260 -130 420 L130 420 Q150 260 74 100 Q0 86 -74 100Z" fill="currentColor" opacity="0"/><path d="M-30 100 L0 170 L30 100" stroke="#f2ead8" stroke-width="10" fill="none"/><path d="M-120 200 Q-150 300 -140 330 L-70 300Z M120 200 Q150 300 140 330 L70 300Z" fill="#00000030" stroke="none"/>`,
  robeL: () => `<path d="M-30 100 L0 160 L30 100" stroke="#f2ead8" stroke-width="10" fill="none"/>${[0, 1, 2].map(i => `<path d="M-60 ${200 + i * 10} L60 ${200 + i * 10}" stroke="${['#e8b83a', '#2a6a8a', '#f2ead8'][i]}" stroke-width="6"/>`).join('')}`,
  doJ: () => `<path d="M-64 110 Q-72 190 -58 246 L58 246 Q72 190 64 110 Q0 96 -64 110Z" fill="#2a2420"/><path d="M-60 150 L60 150 M-60 190 L60 190" stroke="#8a6a3a" stroke-width="5"/><circle cx="0" cy="170" r="14" fill="#c8a040"/>`,
  kamishimo: () => `<path d="M-130 96 L-60 104 L-40 200 Z M130 96 L60 104 L40 200 Z" fill="currentColor"/><path d="M-30 100 L0 170 L30 100" stroke="#f2ead8" stroke-width="10" fill="none"/><path d="M-130 96 L-60 104 M130 96 L60 104" stroke="${INK}" stroke-width="10"/><circle cx="-40" cy="130" r="9" fill="#f2ead8"/><circle cx="40" cy="130" r="9" fill="#f2ead8"/>`,
  kamishimoG: () => OVER14.kamishimo() + `<path d="M-50 220 L50 220" stroke="${GOLD21}" stroke-width="10"/>`,
  apron: () => `<path d="M-60 120 L60 120 L66 300 L-66 300Z" fill="#6a4a2a"/>`,
  ronin: () => OVER14.kimonoS() + `<path d="M-70 110 L-50 250 M-30 110 L-20 250 M10 110 L10 250 M50 110 L40 250" stroke="#f2f2ee" stroke-width="4" opacity=".25"/>`,
  shinsen: () => OVER14.kimonoS() + [-1, 1].map(sd => `<path d="M${sd * 70} 210 L${sd * 80} 230 L${sd * 90} 210 L${sd * 100} 230 L${sd * 110} 210" stroke="#f2f2ee" stroke-width="8" fill="none"/>`).join(''),
  navyUS: () => [0, 1, 2, 3].map(i => `<circle cx="-24" cy="${120 + i * 30}" r="6" fill="${GOLD21}"/><circle cx="24" cy="${120 + i * 30}" r="6" fill="${GOLD21}"/>`).join('') + [-1, 1].map(sd => `<path d="M${sd * 60} 100 L${sd * 110} 104 L${sd * 108} 120 L${sd * 60} 118Z" fill="${GOLD21}"/>`).join('') + `<rect x="-64" y="226" width="128" height="14" fill="#f2f2f2"/>`,
  uniP: () => `${[0, 1, 2, 3, 4].map(i => `<circle cx="0" cy="${120 + i * 26}" r="6" fill="#d8d8d8"/>`).join('')}<rect x="-66" y="226" width="132" height="16" fill="#0e0e10"/>`,
});
OVER14.robeN = () => `<path d="M-30 100 L0 170 L30 100" stroke="#f2ead8" stroke-width="10" fill="none"/><path d="M-66 230 L66 230" stroke="${GOLD21}" stroke-width="8"/>`;
// shorthand: J(who, x, y, s, opts)
const JJ = (list, t) => list.map(a => J21(a[0], a[1], a[2], a[3], Object.assign({ blink: (t || 0) + a[1] * .01 }, a[4] || {}))).join('');
const NB = (t, n, y) => birds13(t, n || 4, y || 150, 9);
// ---------- small props
function house21(x, y, s, o) { o = o || {}; return `<g transform="translate(${x},${y}) scale(${s})" stroke="${INK}" stroke-width="5"><path d="M-160 0 L-160 -140 L160 -140 L160 0Z" fill="${o.wall || '#8a6a42'}"/>${o.lit ? `<rect x="-120" y="-110" width="70" height="70" fill="#ffcf7a"/>` : `<rect x="-120" y="-110" width="70" height="70" fill="#3a2a1a"/>`}<rect x="20" y="-110" width="90" height="110" fill="#4a3220"/>` +
  (o.tile ? `<path d="M-210 -130 Q0 -200 210 -130 L190 -150 Q0 -260 -190 -150Z" fill="#3a3a44"/><path d="M-220 -126 Q0 -150 220 -126" stroke="#2a2a32" stroke-width="10" fill="none"/>` : `<path d="M-200 -130 L0 -250 L200 -130Z" fill="#c8a868"/><path d="M-150 -160 L150 -160" stroke="#a8884a" stroke-width="4"/>`) + `</g>`; }
function pagoda21(x, y, s) { let g = `<g transform="translate(${x},${y}) scale(${s})" stroke="${INK}" stroke-width="5">`; for (let i = 0; i < 5; i++) { const w = 150 - i * 20, yy = -i * 110; g += `<rect x="${-w * .55}" y="${yy - 80}" width="${w * 1.1}" height="80" fill="#a8302a"/><path d="M${-w - 30} ${yy - 70} Q0 ${yy - 130} ${w + 30} ${yy - 70} L${w} ${yy - 100} Q0 ${yy - 150} ${-w} ${yy - 100}Z" fill="#2a2a32"/>`; } return g + `<rect x="-5" y="-700" width="10" height="160" fill="#c8a040"/></g>`; }
function sakura21(x, y, s, t) { return `<g transform="translate(${x},${y}) scale(${s})"><path d="M0 0 Q-10 -120 20 -220" stroke="#3a2a1e" stroke-width="22" fill="none"/>${[...Array(9)].map((_, i) => `<circle cx="${-90 + (i % 3) * 90 + Math.sin(t + i) * 4}" cy="${-230 - Math.floor(i / 3) * 60}" r="${70 - Math.floor(i / 3) * 8}" fill="${['#f4b8c8', '#f8c8d4', '#eaa8bc'][i % 3]}" opacity=".95"/>`).join('')}</g>` + [...Array(6)].map((_, i) => `<circle cx="${x + ((t * 30 + i * 70) % 300) - 150}" cy="${y - 200 + ((t * 50 + i * 90) % 260)}" r="5" fill="#f8c8d4"/>`).join(''); }
function banner21(x, y, s, col, t, o) { o = o || {}; const w = Math.sin(t * 3 + x) * 6; return `<g transform="translate(${x},${y}) scale(${s})" stroke="${INK}" stroke-width="4"><rect x="-4" y="-420" width="8" height="420" fill="#5a3a22"/><rect x="-4" y="-420" width="90" height="8" fill="#5a3a22"/><path d="M4 -412 L86 -412 L${86 + w} -150 L${4 + w * .5} -150Z" fill="${col}"/>${o.mon ? `<circle cx="${45 + w * .7}" cy="-300" r="24" fill="${o.mon}" stroke="none"/>` : ''}</g>`; }
function mtns21(y, col, n, seed) { const r = rnd2(seed || 3); let d = `M0 ${y}`; for (let i = 0; i <= n; i++) d += ` L${i * 1920 / n} ${y - 80 - r() * 180}`; return `<path d="${d} L1920 1080 L0 1080Z" fill="${col}"/>`; }
function fuji21(x, y, s) { return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-400 0 L-80 -300 L80 -300 L400 0Z" fill="#6a7a9a"/><path d="M-80 -300 L80 -300 L140 -240 L80 -220 L30 -250 L-30 -220 L-90 -250 L-140 -240Z" fill="#f4f4f8"/></g>`; }
function arrows21(t, lt, n, dir) { return [...Array(n || 30)].map((_, i) => { const k = ((lt * .8 + hash(i)) % 1), x = dir < 0 ? 1800 - k * 1700 : 120 + k * 1700, y = 300 + hash(i * 3) * 300 - Math.sin(k * Math.PI) * 200; return `<path d="M${x} ${y} l${dir < 0 ? -40 : 40} ${6}" stroke="#1a1210" stroke-width="4"/>`; }).join(''); }
function smokeT21(t, x, y, h) { return [...Array(6)].map((_, i) => { const k = ((t * .1 + i / 6) % 1); return `<path d="M${x + Math.sin(t + i) * 10 + k * 60} ${y - k * h} q20 -30 0 -60" stroke="#3a3a3a" stroke-width="${16 + k * 20}" fill="none" opacity="${.35 * (1 - k)}" stroke-linecap="round"/>`; }).join(''); }
// ---------- KYOTO (Heian-kyo): angle sky / street / court / detail / fire
function kyoto21(t, lt, o) { o = o || {}; const ang = o.angle || 'sky'; const fire = o.fire;
  let g = fire ? sky19('#2a0e08', '#a8401a') : sky19('#7ab4e0', '#f8e8d0'); g += cloudsB(t, 160, fire ? '#5a2a1a' : '#fff', .6);
  if (ang === 'sky') { g += mtns21(560, fire ? '#3a1a10' : '#7a8aa0', 8, 4) + mtns21(640, fire ? '#2a120a' : '#6a7a6a', 10, 7) + `<rect y="640" width="1920" height="440" fill="${fire ? '#3a2416' : '#8a7a5a'}"/>`;
    for (let r = 0; r < 4; r++) for (let i = 0; i < 9; i++) g += house21(60 + i * 230 + (r % 2) * 110, 720 + r * 110, .5 + r * .14, { tile: 1, wall: '#c8b088' });
    g += pagoda21(1500, 760, .7) + (fire ? '' : sakura21(260, 1000, 1, t) + NB(t, 5, 180));
    if (fire) g += fires13(t, 760, [300, 700, 1100, 1450]) + smokeT21(t, 500, 700, 500) + smokeT21(t, 1300, 700, 500);
    return g; }
  if (ang === 'street') { g += `<rect y="600" width="1920" height="480" fill="#b8a07a"/>` + [0, 1, 2, 3, 4].map(i => house21(140 + i * 420, 640, .9, { tile: 1, wall: '#d0b890', lit: i % 2 })).join('');
    g += JJ([['noble', 520, 1000, .9, { pose: 'walk', walk: t }], ['ladyH', 760, 1000, .85, {}], ['nobleG', 1300, 1010, .95, { flip: 1 }]], t) + `<g stroke="${INK}" stroke-width="5"><rect x="900" y="820" width="200" height="140" fill="#2a1e1a"/><path d="M880 820 Q1000 760 1120 820" fill="#3a2a22"/><circle cx="940" cy="980" r="40" fill="none" stroke-width="12"/><circle cx="1060" cy="980" r="40" fill="none" stroke-width="12"/></g>`;
    return g + sakura21(1720, 1040, .9, t); }
  if (ang === 'court') { g = `<rect width="1920" height="1080" fill="#6a2a1e"/>` + [...Array(10)].map((_, i) => `<rect x="${i * 200}" y="0" width="22" height="760" fill="#3a1a12"/>`).join('') + `<rect y="760" width="1920" height="320" fill="#c8a868"/>` + [...Array(8)].map((_, i) => `<path d="M${i * 260} 760 L${i * 260 - 120} 1080" stroke="#a8884a" stroke-width="4"/>`).join('');
    g += `<g stroke="${INK}" stroke-width="5"><rect x="760" y="180" width="400" height="460" fill="#8a6a3a"/>${[...Array(18)].map((_, i) => `<path d="M770 ${200 + i * 24} L1150 ${200 + i * 24}" stroke="#5a3a1a" stroke-width="4"/>`).join('')}<path d="M760 180 L1160 180" stroke="${GOLD21}" stroke-width="12"/></g>`;
    if (o.emperor) g += `<g opacity=".55">${J21('noble', 960, 720, .9, { noShadow: 1 })}</g><rect x="760" y="180" width="400" height="460" fill="#8a6a3a" opacity=".55"/>`;
    g += JJ([['noble', 300, 1000, 1.0, { pose: 'sit' }], ['nobleG', 560, 1010, 1.0, { pose: 'sit' }], ['ladyH', 1380, 1000, .95, { pose: 'sit', flip: 1 }], ['noble', 1640, 1010, 1.0, { pose: 'sit', flip: 1, expr: o.expr }]], t);
    if (o.warrior) g += J21(o.warrior, o.wx || 960, 1060, 1.15, { expr: o.wexpr || 'neutral', blink: t });
    return g; }
  if (ang === 'detail') { g = `<rect width="1920" height="1080" fill="#e8d8b8"/>` + [...Array(14)].map((_, i) => `<path d="M${200 + i * 110} 160 L${200 + i * 110} 900" stroke="#3a2a1e" stroke-width="5" opacity=".6"/>`).join('');
    g += J21(o.who || 'noble', 1300, 1700, 2.2, { expr: o.expr || 'smile', blink: t }) + `<g transform="translate(560,620) rotate(-12)" stroke="${INK}" stroke-width="5"><path d="M0 0 L-260 -220 Q0 -340 260 -220Z" fill="#c83a4a"/>${[...Array(9)].map((_, i) => `<path d="M0 0 L${-260 + i * 65} ${-220 - Math.sin(i / 8 * Math.PI) * 120}" stroke-width="3"/>`).join('')}</g>`;
    return g; }
  return g; }
// ---------- countryside village: o.raid (bandits + fire), o.guard (samurai guards), o.dry, o.peasants
function village21(t, lt, o) { o = o || {}; let g = sky19(o.raid ? '#3a1a10' : '#8ac0e8', o.raid ? '#c8602a' : '#f4e8c8') + cloudsB(t, 170, o.raid ? '#6a2a1a' : '#fff', .6) + (o.raid ? '' : NB(t, 4, 170));
  g += mtns21(600, '#6a7a8a', 7, 5) + `<rect y="600" width="1920" height="480" fill="#7a9a4a"/>` + [...Array(6)].map((_, r) => `<path d="M0 ${640 + r * 70} L1920 ${630 + r * 72}" stroke="#a8c8d8" stroke-width="${5 + r * 2}" opacity=".45"/>`).join('');
  g += house21(300, 700, .9, { lit: o.raid }) + house21(820, 690, .8) + house21(1500, 710, 1.0);
  if (o.raid) { g += fires13(t, 600, [300, 1500]) + smokeT21(t, 300, 560, 400) + smokeT21(t, 1500, 560, 400);
    g += JJ([['bandit', 700, 980, 1.0, { katana: 1, kAng: -60, expr: 'angry' }], ['bandit', 980, 1000, 1.05, { katana: 1, kAng: -20, expr: 'shout' }], ['farmer', 1300, 990, .95, { flip: 1, expr: 'shock' }]], t) + torch14(560, 820, t, 1); }
  else if (o.fight) g += JJ([['farmer', 640, 990, 1.0, { expr: 'angry', pose: 'point' }], ['farmerB', 1260, 990, 1.0, { flip: 1, expr: 'angry', pose: 'point' }]], t) + `<path d="M800 900 Q960 870 1120 900" stroke="#a8c8d8" stroke-width="20" fill="none"/>`;
  else if (o.guard) g += JJ([['samR', 760, 1000, 1.05, { katana: o.guard === 2 ? 1 : 0, expr: 'determined' }], ['samB', 1160, 1000, 1.0, { flip: 1, expr: 'neutral' }]], t) + horse14(1600, 1010, .7, t, { flip: 1 });
  else if (o.peasants) g += JJ([['farmer', 500, 990, 1.0, { pose: 'carry' }], ['farmerB', 900, 1000, 1.0, {}], ['farmer', 1300, 990, .95, { flip: 1 }]], t);
  return g; }
// ---------- battlefield: angle wide / clash / cav / gunline; o.c1/o.c2 banner colors, o.fog, o.rain, o.night, o.mud
function field21(t, lt, o) { o = o || {}; const ang = o.angle || 'wide'; let g = sky19(o.night ? '#0a0e1a' : o.rain ? '#4a5260' : '#9ab8d0', o.night ? '#2a2a3a' : o.rain ? '#8a8e94' : '#f0e0c0') + cloudsB(t, 160, o.rain ? '#5a6068' : '#fff', .6);
  g += mtns21(560, o.rain ? '#5a6068' : '#7a8a9a', 6, 11) + `<rect y="560" width="1920" height="520" fill="${o.mud ? '#5a4a32' : '#8a9a52'}"/>`;
  const c1 = o.c1 || '#b8302a', c2 = o.c2 || '#f2f2ee', A = o.a || ['samR', 'samH'], B = o.b || ['samW', 'samB'];
  if (ang === 'wide') {
    for (let i = 0; i < 9; i++) g += banner21(140 + i * 90, 760, .5, c1, t, { mon: o.m1 }) + banner21(1060 + i * 90, 750, .5, c2, t, { mon: o.m2 });
    g += `<g opacity=".7">${silRow(800, 80, 30, '#3a3428', 3, 1)}</g>`;
    for (let i = 0; i < 6; i++) g += J21(A[i % A.length], 100 + i * 130, 900, .55, { katana: 1, kAng: -30, noShadow: 1, blink: t + i }) + J21(B[i % B.length], 1180 + i * 130, 900, .55, { flip: 1, katana: 1, kAng: -30, noShadow: 1, blink: t + i });
    g += arrows21(t, lt, 26, 1) + arrows21(t + 3, lt + .5, 20, -1); }
  else if (ang === 'clash') { g += JJ([[A[0], 620, 1060, 1.3, { katana: 1, kAng: -70 + 30 * Math.sin(lt * 4), expr: 'shout' }], [B[0], 1240, 1060, 1.3, { flip: 1, katana: 1, kAng: -40, expr: 'angry' }], [A[1 % A.length], 220, 1000, .9, { katana: 1, expr: 'determined' }], [B[1 % B.length], 1680, 1000, .9, { flip: 1, katana: 1, expr: 'determined' }]], t) + banner21(80, 1000, .8, c1, t, { mon: o.m1 }) + banner21(1820, 1000, .8, c2, t, { mon: o.m2 }); }
  else if (ang === 'cav') { for (let i = 0; i < 4; i++) { const x = 300 + i * 380 + (lt * 120) % 200; g += horse14(x, 960 + (i % 2) * 40, .65, t + i, {}) + J21(A[i % A.length], x + 10, 760 + (i % 2) * 40, .6, { katana: 1, kAng: -50, noShadow: 1 }); } g += banner21(1700, 980, .7, c1, t, { mon: o.m1 }); }
  else if (ang === 'gunline') { g += `<g stroke="${INK}" stroke-width="5">${[...Array(12)].map((_, i) => `<rect x="${60 + i * 160}" y="820" width="14" height="160" fill="#6a4a2a"/>`).join('')}<path d="M40 860 L1900 860 M40 920 L1900 920" stroke="#6a4a2a" stroke-width="12"/></g>`;
    for (let i = 0; i < 9; i++) g += J21('ashi', 140 + i * 210, 1060, .85, { rifle: 1, aim: 1, blink: t + i });
    const fl = o.fire !== undefined && lt > o.fire ? Math.max(0, 1 - ((lt - o.fire) % 1.2) * 3) : 0; if (fl) g += [...Array(9)].map((_, i) => `<circle cx="${140 + i * 210 + 420}" cy="${790}" r="${30 * fl + 8}" fill="#ffe08a" opacity="${fl}"/><circle cx="${140 + i * 210 + 440}" cy="${780}" r="${60}" fill="#d8d8d0" opacity="${.3 * fl}"/>`).join(''); }
  if (o.fog) g += `<rect width="1920" height="1080" fill="#dfe4e8" opacity=".45"/>` + [...Array(5)].map((_, i) => `<ellipse cx="${(i * 500 + t * 30) % 2400 - 200}" cy="${700 + i * 50}" rx="500" ry="60" fill="#eef2f4" opacity=".5"/>`).join('');
  if (o.rain) g += rain15(t, 140);
  return g; }
// ---------- sea: angle 'boats' (Genpei), 'mongol' (fleet + bombs), 'storm', 'black' (Perry), 'bomb' (British fleet shelling a coast), 'wall' (stone wall on the beach)
function boat21(x, y, s, t, col, o) { o = o || {}; const b = Math.sin(t * 1.6 + x * .01) * 5; return `<g transform="translate(${x},${y + b}) scale(${(o.flip ? -1 : 1) * s},${s})" stroke="${INK}" stroke-width="6"><path d="M-260 -40 L260 -40 Q240 40 180 50 L-200 50 Q-250 40 -260 -40Z" fill="#6a4a2a"/><path d="M-260 -40 L260 -40" stroke="#8a6a3a" stroke-width="12"/>${col ? `<rect x="-4" y="-360" width="8" height="320" fill="#5a3a22"/><path d="M4 -350 L110 -350 L${110 + Math.sin(t * 3 + x) * 6} -150 L4 -150Z" fill="${col}"/>` : ''}${o.big ? `<rect x="-120" y="-130" width="240" height="90" fill="#8a2a22"/><path d="M-150 -130 Q0 -190 150 -130Z" fill="#2a2a32"/>` : ''}</g>`; }
function waves21(t, y, col) { return `<rect y="${y}" width="1920" height="${1080 - y}" fill="${col || '#2a5a7a'}"/>` + [...Array(26)].map((_, i) => `<path d="M${(i * 110 + t * 50) % 2100 - 100} ${y + 20 + (i % 7) * ((1080 - y) / 7)} q40 -12 80 0" stroke="#d8f0ff" stroke-width="4" fill="none" opacity=".4"/>`).join(''); }
function sea21(t, lt, o) { o = o || {}; const ang = o.angle || 'boats'; const storm = ang === 'storm';
  let g = sky19(storm ? '#1a2028' : o.night ? '#0a1020' : '#8ab8dc', storm ? '#4a5260' : o.night ? '#2a3448' : '#f4e8d0') + cloudsB(t * (storm ? 4 : 1), 160, storm ? '#2a3038' : '#fff', storm ? .9 : .6);
  if (ang === 'black' || ang === 'bomb' || ang === 'wall') g += mtns21(600, '#5a7a5a', 8, 21) + (ang === 'bomb' ? [...Array(8)].map((_, i) => house21(300 + i * 160, 630, .35, { tile: 1 })).join('') + fires13(t, 620, [420, 760, 1100]) + smokeT21(t, 760, 600, 400) : '');
  g += waves21(t, 620, storm ? '#1e3a4a' : o.night ? '#142438' : '#2a6a8a');
  if (ang === 'boats') { [[300, 760, .7, '#b8302a'], [900, 820, .8, '#f2f2ee'], [1500, 760, .7, '#b8302a'], [600, 960, 1.0, '#f2f2ee'], [1300, 980, 1.0, '#b8302a']].forEach(([x, y, s, c], i) => { g += boat21(x, y, s, t + i, c); });
    if (o.banner) g += `<g transform="translate(960,${760 + lt * 60}) rotate(${lt * 20})"><path d="M0 0 L160 0 L160 260 L0 260Z" fill="#b8302a" opacity="${Math.max(0, 1 - lt * .2)}" stroke="${INK}" stroke-width="5"/></g>`;
    g += arrows21(t, lt, 18, 1); }
  if (ang === 'mongol') { for (let i = 0; i < 14; i++) g += boat21(200 + (i % 7) * 260, 700 + Math.floor(i / 7) * 120, .4 + Math.floor(i / 7) * .2, t + i, i % 3 ? '#2a2a2a' : '#c8a040', { big: 1 });
    if (o.bombs !== undefined) { const k = (lt * .7) % 1; g += [0, 1, 2].map(i => `<circle cx="${500 + i * 400}" cy="${700 - Math.sin(k * Math.PI) * 300}" r="16" fill="#1a1a1a"/>` + (k > .9 ? `<circle cx="${500 + i * 400}" cy="700" r="90" fill="#ffb040" opacity=".8"/>` : '')).join(''); } }
  if (storm) { for (let i = 0; i < 6; i++) g += `<g transform="rotate(${Math.sin(t * 2 + i) * 18} ${300 + i * 280} 760)">${boat21(300 + i * 280, 760 + (i % 2) * 120, .55, t * 3 + i, i % 2 ? '#c8a040' : '#2a2a2a', { big: 1 })}</g>`;
    g += rain15(t * 1.6, 200) + ((lt % 2.4) < .12 ? `<rect width="1920" height="1080" fill="#eef4ff" opacity=".6"/><path d="M1200 0 L1140 200 L1220 220 L1100 520" stroke="#fff" stroke-width="8" fill="none"/>` : ''); }
  if (ang === 'black') { for (let i = 0; i < 4; i++) { const x = 400 + i * 380 - (o.arrive ? (1 - E(clamp(lt / 4))) * 400 : 0); g += warship15(x, 700 + (i % 2) * 40, .42 - (i % 2) * .06, t + i, {}) + smokeCol(t + i, x + 30, 560, 360, '#2a2a2a'); }
    if (o.boats) g += boat21(300, 980, .55, t, null) + boat21(1600, 1000, .5, t + 2, null, { flip: 1 }); }
  if (ang === 'bomb') { for (let i = 0; i < 4; i++) g += sailship15(300 + i * 420, 860, .32, t + i, {}); const fl = (lt % 1.6) < .2; if (fl) g += [...Array(4)].map((_, i) => `<circle cx="${440 + i * 420}" cy="830" r="40" fill="#ffe08a"/>`).join(''); }
  if (ang === 'wall') { g += `<path d="M0 720 L1920 690 L1920 780 L0 820Z" fill="#8a8274" stroke="${INK}" stroke-width="5"/>` + [...Array(24)].map((_, i) => `<path d="M${i * 82} ${720 - i * 1.5} l0 96" stroke="#5a544a" stroke-width="4"/>`).join('');
    g += JJ([['samR', 400, 760, .7, { katana: 1 }], ['samB', 700, 755, .7, {}], ['samG', 1000, 750, .7, { katana: 1 }], ['samH', 1300, 745, .7, {}]], t) + [...Array(6)].map((_, i) => boat21(200 + i * 300, 960, .5, t + i, '#2a2a2a', { big: 1 })).join(''); }
  if (o.night) g += `<rect width="1920" height="1080" fill="#0a1430" opacity=".35"/>`;
  return g; }
// ---------- Japanese castle: angle 'low' (exterior from below), 'wide', o.fire, o.siege (conscripts on walls), o.temple (burning temple at night)
function castle21(t, lt, o) { o = o || {}; const ang = o.angle || 'low'; const night = o.fire || o.night;
  let g = sky19(night ? '#1a0a08' : '#7ab4e0', night ? '#a8401a' : '#f4e8d0') + cloudsB(t, 160, night ? '#4a1a10' : '#fff', .6) + (night ? '' : NB(t, 4, 140));
  const sx = ang === 'low' ? 1.25 : .8, by = ang === 'low' ? 1000 : 820;
  g += `<g transform="translate(960,${by}) scale(${sx})" stroke="${INK}" stroke-width="5"><path d="M-620 0 L-520 -260 L520 -260 L620 0Z" fill="#7a7468"/>${[...Array(12)].map((_, i) => `<path d="M${-600 + i * 100} 0 L${-506 + i * 86} -260" stroke="#5a544a" stroke-width="3"/>`).join('')}`;
  const lv = o.temple ? 2 : 4; for (let i = 0; i < lv; i++) { const w = 360 - i * 70, y = -260 - i * 120; g += `<rect x="${-w}" y="${y - 110}" width="${w * 2}" height="110" fill="${o.temple ? '#8a2a1e' : '#f4f0e8'}"/>${[...Array(5)].map((_, j) => `<rect x="${-w + 30 + j * (w * 2 - 60) / 5}" y="${y - 80}" width="26" height="40" fill="#2a2a32"/>`).join('')}<path d="M${-w - 70} ${y - 100} Q0 ${y - 160} ${w + 70} ${y - 100} L${w + 20} ${y - 130} Q0 ${y - 190} ${-w - 20} ${y - 130}Z" fill="#3a4a5a"/>${i === lv - 1 ? `<path d="M-60 ${y - 170} Q-80 ${y - 210} -50 ${y - 220} M60 ${y - 170} Q80 ${y - 210} 50 ${y - 220}" stroke="${GOLD21}" stroke-width="12" fill="none"/>` : ''}`; }
  g += `</g>`;
  if (o.fire) g += fires13(t, by - 300 * sx, [700, 960, 1220]) + fires13(t, by, [500, 1400]) + smokeT21(t, 960, by - 600 * sx, 500);
  if (o.siege) g += [...Array(7)].map((_, i) => J21('consc', 520 + i * 150, by - 255 * sx, .32, { rifle: 1, aim: 1, noShadow: 1 })).join('') + JJ([['samH', 300, 1060, .9, { katana: 1, expr: 'shout' }], ['saigo', 560, 1070, 1.0, { expr: 'determined' }], ['samH', 1600, 1060, .9, { flip: 1, katana: 1, expr: 'shout' }]], t);
  if (o.who) g += JJ(o.who, t);
  return g; }
// ---------- EDO: angle sky / street / office / procession / snow / rice / merchant / gate
function edo21(t, lt, o) { o = o || {}; const ang = o.angle || 'sky'; let g = sky19(o.snow ? '#0e1424' : '#8ac0e8', o.snow ? '#3a4458' : '#f8ead0') + cloudsB(t, 160, o.snow ? '#3a4458' : '#fff', .6);
  if (ang === 'sky') { g += fuji21(1500, 600, 1.2) + `<rect y="600" width="1920" height="480" fill="#8a7a5a"/>`; for (let r = 0; r < 5; r++) for (let i = 0; i < 12; i++) g += house21(40 + i * 170 + (r % 2) * 80, 660 + r * 90, .38 + r * .1, { tile: 1, wall: '#d8c8a8' });
    g += `<g transform="translate(560,560) scale(.5)" stroke="${INK}" stroke-width="6"><rect x="-200" y="-120" width="400" height="120" fill="#f4f0e8"/><path d="M-260 -110 Q0 -190 260 -110 L200 -150 Q0 -220 -200 -150Z" fill="#3a4a5a"/><rect x="-120" y="-260" width="240" height="110" fill="#f4f0e8"/><path d="M-180 -250 Q0 -320 180 -250 L120 -290 Q0 -340 -120 -290Z" fill="#3a4a5a"/></g>` + NB(t, 6, 150);
    if (o.big) g += `<g opacity="${prog(lt, .3, .7)}">${label20(960, 300, o.big, 1, { fs: 64 })}</g>`; return g; }
  if (ang === 'street' || ang === 'merchant') { g += `<rect y="620" width="1920" height="460" fill="#b8a07a"/>` + [0, 1, 2, 3, 4].map(i => house21(140 + i * 420, 660, .95, { tile: 1, wall: '#d8c09a', lit: i % 2 })).join('') + [...Array(5)].map((_, i) => `<path d="M${160 + i * 420} 520 q40 30 80 0" stroke="#b8302a" stroke-width="10" fill="none"/><ellipse cx="${200 + i * 420}" cy="${540 + Math.sin(t * 2 + i) * 4}" rx="22" ry="30" fill="#ffcf7a" stroke="${INK}" stroke-width="3"/>`).join('');
    if (ang === 'merchant') { g += `<g stroke="${INK}" stroke-width="5"><rect x="620" y="820" width="680" height="120" fill="#6a4a2a"/>${[...Array(12)].map((_, i) => `<circle cx="${680 + (i % 6) * 40}" cy="${800 - Math.floor(i / 6) * 18}" r="18" fill="${GOLD21}"/>`).join('')}</g>` + JJ([['merch', 1120, 1040, 1.1, { flip: 1, expr: 'smile' }], [o.debt ? 'samH' : 'clerk', 500, 1040, 1.1, { expr: o.debt ? 'sad' : 'neutral' }]], t); }
    else g += JJ([['merch', 380, 1000, .9, { pose: 'carry' }], ['clerk', 760, 1010, .95, { expr: 'neutral' }], ['farmer', 1180, 1000, .9, { flip: 1 }], ['ladyH', 1520, 1000, .85, { flip: 1 }]], t);
    if (o.bow) g = g.replace(/$/, ''), g += JJ([['samH', 760, 1060, 1.3, { katana: 1, kAng: 0, expr: 'angry' }], ['farmer', 1200, 1060, 1.2, { flip: 1, expr: 'shock' }]], t);
    return g; }
  if (ang === 'office') { g = `<rect width="1920" height="1080" fill="#d8c8a0"/>` + [...Array(9)].map((_, i) => `<rect x="${i * 220}" y="0" width="16" height="760" fill="#6a4a2a"/>`).join('') + `<rect y="760" width="1920" height="320" fill="#c8b078"/>`;
    for (let i = 0; i < 4; i++) g += J21('clerk', 300 + i * 440, 1000, .95, { expr: i === 2 && o.bored ? 'tired' : 'neutral', blink: t + i }) + `<g stroke="${INK}" stroke-width="4"><rect x="${220 + i * 440}" y="900" width="200" height="40" fill="#4a3220"/><rect x="${240 + i * 440}" y="880" width="120" height="24" fill="#f2ead8"/></g>`;
    g += `<g stroke="${INK}" stroke-width="4"><rect x="1700" y="560" width="160" height="16" fill="#3a2a1a"/>${katana21(1740, 560, .5, -95)}${katana21(1760, 600, .4, -95)}</g>`;
    if (o.calli) g += `<g transform="translate(960,420)" stroke="${INK}" stroke-width="4"><rect x="-180" y="-220" width="360" height="440" fill="#f8f2e4"/><path d="M-60 -160 Q-20 -100 -60 0 Q-10 60 -40 160 M40 -160 L40 140 M10 -60 L80 -40" stroke="#141214" stroke-width="18" fill="none" stroke-linecap="round"/></g>`;
    return g; }
  if (ang === 'procession') { g += mtns21(620, '#7a8a9a', 6, 31) + `<rect y="640" width="1920" height="440" fill="#a8946a"/><path d="M0 860 Q960 820 1920 860" stroke="#c8b488" stroke-width="140" fill="none"/>`;
    for (let i = 0; i < 9; i++) { const x = ((i * 220 + lt * 60) % 2200) - 140; g += J21(i === 4 ? 'clerk' : 'ashi', x, 920, .6, { pose: 'walk', walk: t + i * .3, noShadow: 1 }) + (i % 3 === 0 ? banner21(x + 30, 880, .45, '#2a2a32', t, { mon: GOLD21 }) : ''); }
    g += `<g stroke="${INK}" stroke-width="5" transform="translate(${((4 * 220 + lt * 60) % 2200) - 140 + 220},860)"><rect x="-90" y="-120" width="180" height="120" fill="#2a2a32"/><path d="M-110 -120 Q0 -170 110 -120Z" fill="#141418"/><rect x="-220" y="-90" width="440" height="14" fill="#6a4a2a"/></g>`; return g; }
  if (ang === 'snow') { g += `<rect y="620" width="1920" height="460" fill="#e8eef4"/>` + house21(960, 700, 1.4, { tile: 1, wall: '#5a4a3a', lit: 1 }) + [...Array(60)].map((_, i) => `<circle cx="${(hash(i) * 1920 + t * 20) % 1920}" cy="${(hash(i * 3) * 1080 + t * 60) % 1080}" r="${2 + hash(i) * 3}" fill="#fff" opacity=".8"/>`).join('');
    g += JJ([['ronin', 360, 1040, 1.0, { katana: 1, kAng: -40, expr: 'determined' }], ['ronin', 620, 1050, 1.05, { katana: 1, kAng: -20, expr: 'determined' }], ['ronin', 1320, 1050, 1.05, { flip: 1, katana: 1, kAng: -30, expr: 'determined' }], ['ronin', 1580, 1040, 1.0, { flip: 1, katana: 1, expr: 'determined' }]], t); return g; }
  if (ang === 'rice') { g = `<rect width="1920" height="1080" fill="#5a3e26"/>` + [...Array(8)].map((_, i) => `<rect x="${i * 260}" y="0" width="20" height="1080" fill="#3a2614"/>`).join('');
    for (let r = 0; r < 4; r++) for (let i = 0; i < 9; i++) g += `<g transform="translate(${180 + i * 200 + (r % 2) * 100},${880 - r * 130})" stroke="${INK}" stroke-width="4"><ellipse rx="90" ry="62" fill="#d8b878"/><path d="M-80 -20 L80 -20 M-80 20 L80 20" stroke="#8a6a3a" stroke-width="6"/></g>`;
    if (o.who) g += J21(o.who, 960, 1080, 1.3, { expr: 'smile', blink: t, pose: 'carry' }); return g; }
  if (ang === 'theater') { g = `<rect width="1920" height="1080" fill="#2a1414"/><rect y="760" width="1920" height="320" fill="#6a4a2a"/><rect x="0" y="0" width="1920" height="140" fill="#1a3a2a"/>${[...Array(12)].map((_, i) => `<rect x="${i * 160}" y="0" width="80" height="140" fill="#b8302a"/>`).join('')}`;
    g += JJ([['ronin', 700, 960, 1.2, { katana: 1, kAng: -70, expr: 'shout' }], ['ronin', 1200, 960, 1.2, { flip: 1, katana: 1, kAng: -40, expr: 'determined' }]], t) + [...Array(16)].map((_, i) => `<circle cx="${60 + i * 120}" cy="1060" r="60" fill="#141010"/>`).join(''); return g; }
  return g; }
// ---------- Meiji government hall: men in western suits around a table with a map; o.who list override
function hall21(t, lt, o) { o = o || {}; let g = `<rect width="1920" height="1080" fill="#3a2a22"/>` + [...Array(8)].map((_, i) => `<rect x="${i * 260 + 40}" y="80" width="180" height="520" fill="${i % 2 ? '#4a3a2e' : '#d8c8a0'}" opacity="${i % 2 ? 1 : .25}"/>`).join('') + `<rect y="700" width="1920" height="380" fill="#5a2a22"/>`;
  g += `<g stroke="${INK}" stroke-width="5"><rect x="720" y="140" width="480" height="300" fill="#e8dcbc"/><path d="M900 200 Q960 220 1000 300 Q1040 340 1080 360 Q1020 380 980 340 Q940 300 900 280Z" fill="#b8302a"/></g>`;
  const who = o.who || [['okubo', 560, 'neutral'], ['kido', 960, 'neutral'], ['saigo', 1360, 'determined']];
  g += who.map((w, i) => J21(w[0], w[1], 1040, 1.15, { expr: w[2], blink: t + i * 1.3, flip: w[1] > 960 ? 1 : 0 })).join('');
  g += `<g stroke="${INK}" stroke-width="6"><path d="M220 860 L1700 860 L1800 1080 L120 1080Z" fill="#2a1a10"/><path d="M220 860 L1700 860" stroke="#c8a040" stroke-width="8"/></g>`;
  if (o.money) g += `<g stroke="${INK}" stroke-width="4">${[...Array(10)].map((_, i) => `<g transform="translate(${600 + (i % 5) * 160},${930 + Math.floor(i / 5) * 50})"><ellipse rx="60" ry="40" fill="#d8b878"/><path d="M-50 -10 L50 -10 M-50 12 L50 12" stroke="#8a6a3a" stroke-width="5"/></g>`).join('')}</g>`;
  return g; }
// ---------- pie / bars for the stipend burden
function pie21(t, lt, o) { o = o || {}; const k = clamp(prog(lt, .3, 1.6)) * (o.frac || .4); let g = `<rect width="1920" height="1080" fill="#1e1814"/>` + `<circle cx="960" cy="560" r="300" fill="#4a5a6a" stroke="${INK}" stroke-width="8"/>`;
  const a = k * Math.PI * 2, x = 960 + Math.sin(a) * 300, y = 560 - Math.cos(a) * 300; if (k > 0) g += `<path d="M960 560 L960 260 A300 300 0 ${a > Math.PI ? 1 : 0} 1 ${x} ${y}Z" fill="${RED21}" stroke="${INK}" stroke-width="8"/>`;
  g += `<text x="960" y="160" text-anchor="middle" font-family="Arial Black,Arial" font-size="64" fill="#fff">GOVERNMENT SPENDING</text>` + `<text x="1340" y="400" font-family="Arial Black,Arial" font-size="54" fill="${RED21}" stroke="${INK}" stroke-width="8" paint-order="stroke" opacity="${prog(lt, 1, 1.4)}">${o.lab || 'SAMURAI PAY'}</text>`;
  return g; }
// ---------- misc props / sets
function goldRoom21(t, lt, o) { let g = `<rect width="1920" height="1080" fill="#c8902a"/>` + [...Array(10)].map((_, i) => `<rect x="${i * 200}" y="0" width="190" height="740" fill="${i % 2 ? '#e8b83a' : '#f0c850'}"/>`).join('') + `<rect y="740" width="1920" height="340" fill="#d8a83a"/>` + [...Array(16)].map((_, i) => `<path d="M${(hash(i) * 1920)} ${hash(i * 3) * 700} l8 -20 l8 20 l20 8 l-20 8 l-8 20 l-8 -20 l-20 -8Z" fill="#fffbe0" opacity="${.5 + .5 * Math.sin(t * 3 + i)}"/>`).join('');
  g += J21('hide', 960, 1040, 1.3, { expr: 'smile', blink: t }) + `<g stroke="${INK}" stroke-width="5"><ellipse cx="700" cy="960" rx="60" ry="20" fill="${GOLD21}"/><path d="M650 960 Q700 880 750 960" fill="${GOLD21}"/><ellipse cx="1220" cy="960" rx="80" ry="24" fill="${GOLD21}"/></g>`; return g; }
function swordPile21(t, lt, o) { o = o || {}; let g = sky19('#9ac0dc', '#f4e8c8') + `<rect y="640" width="1920" height="440" fill="#a8946a"/>`;
  if (o.buddha) g += `<g transform="translate(1500,640) scale(1.1)" stroke="${INK}" stroke-width="6"><ellipse cx="0" cy="-60" rx="240" ry="120" fill="#8a7a5a"/><circle cx="0" cy="-300" r="130" fill="#9a8a62"/><circle cx="0" cy="-440" r="60" fill="#8a7a5a"/><path d="M-40 -300 Q0 -280 40 -300" stroke-width="5" fill="none"/></g>`;
  const n = Math.floor(clamp(prog(lt, 0, 3)) * 40); for (let i = 0; i < 40; i++) if (i < n || !o.grow) g += katana21(560 + hash(i) * 500, 900 - hash(i * 3) * 120, .45, -60 + hash(i * 7) * 120);
  g += JJ([['clerk', 300, 1020, 1.0, { pose: 'point', expr: 'neutral' }], ['farmer', 1180, 1030, 1.0, { flip: 1, expr: 'sad', katana: 1, kAng: 60 }]], t); return g; }
function wall21(t, lt, o) { o = o || {}; let g = `<rect width="1920" height="1080" fill="#e8dcbc"/>` + `<path d="M960 120 L960 980" stroke="${INK}" stroke-width="20"/>`;
  g += `<text x="480" y="200" text-anchor="middle" font-family="Arial Black,Arial" font-size="64" fill="#2a2a30">SAMURAI</text><text x="1440" y="200" text-anchor="middle" font-family="Arial Black,Arial" font-size="64" fill="#5a4a2a">FARMERS</text>`;
  g += JJ([['samR', 480, 1000, 1.2, { expr: o.e1 || 'neutral' }], ['farmer', 1440, 1000, 1.2, { flip: 1, expr: o.e2 || 'neutral' }]], t);
  if (o.lock) g += `<g transform="translate(960,560)" stroke="${INK}" stroke-width="8"><rect x="-80" y="-40" width="160" height="130" fill="${GOLD21}"/><path d="M-50 -40 Q-50 -130 0 -130 Q50 -130 50 -40" fill="none" stroke-width="20"/></g>`;
  return g; }
function smithy21(t, lt, o) { o = o || {}; let g = `<rect width="1920" height="1080" fill="#2a1a12"/><rect y="760" width="1920" height="320" fill="#3a2a1e"/><circle cx="560" cy="700" r="${160 + 10 * Math.sin(t * 6)}" fill="#ff8a30" opacity=".35"/>` + fires13(t, 760, [520, 600]);
  g += J21('smith', 900, 1040, 1.2, { expr: 'determined', blink: t }) + `<g stroke="${INK}" stroke-width="5"><rect x="1080" y="840" width="300" height="60" fill="#4a4a50"/></g>` + rifle(1120, 820, .7, 0);
  if (o.many) g += [...Array(4)].map((_, r) => [...Array(10)].map((_, i) => rifle(120 + i * 170, 300 + r * 90, .4, -10)).join('')).join('');
  return g; }
function ship1543(t, lt, o) { let g = sky19('#7ab4e0', '#f4e8d0') + cloudsB(t, 160, '#fff', .6) + mtns21(620, '#5a8a5a', 6, 41) + waves21(t, 640);
  g += `<g transform="translate(900,800) scale(.9)" stroke="${INK}" stroke-width="6"><path d="M-380 -40 L380 -40 L320 80 L-320 80Z" fill="#6a4a2a"/><rect x="-6" y="-460" width="12" height="420" fill="#5a3a22"/>${[0, 1, 2].map(i => `<path d="M${-200 + i * 140} -420 L${-80 + i * 140} -420 L${-70 + i * 140} -120 L${-210 + i * 140} -120Z" fill="#c8a868"/>`).join('')}</g>`;
  if (o.trade) g = `<rect width="1920" height="1080" fill="#7ab4e0"/>` + `<rect y="700" width="1920" height="380" fill="#c8b488"/>` + JJ([['porto', 600, 1040, 1.2, { expr: 'smile', rifle: 1 }], ['samR', 1300, 1040, 1.2, { flip: 1, expr: o.expr || 'shock' }]], t);
  return g; }
function rickshaw21(t, lt, o) { let g = sky19('#9ac0dc', '#f4e8c8') + `<rect y="640" width="1920" height="440" fill="#9a8a6a"/>` + [0, 1, 2, 3].map(i => house21(200 + i * 500, 680, .9, { tile: 1 })).join('');
  g += J21('rick', 760, 1020, 1.1, { pose: 'run', walk: t * .8, expr: 'tired' }) + `<g stroke="${INK}" stroke-width="6"><path d="M840 820 L1200 860" stroke-width="10"/><rect x="1150" y="720" width="220" height="200" fill="#1a1a1e"/><circle cx="1260" cy="960" r="80" fill="none" stroke-width="12"/></g>` + J21('kido', 1250, 900, .7, { pose: 'sit', noShadow: 1 });
  if (o.armour) g += `<g transform="translate(400,960)">${OVER14.yoroi()}</g>`;
  return g; }
function statue21(t, lt, o) { let g = sky19('#8ac0e8', '#f4ead8') + cloudsB(t, 160, '#fff', .6) + `<rect y="700" width="1920" height="380" fill="#7a9a5a"/>` + sakura21(260, 900, 1.2, t) + sakura21(1700, 900, 1.2, t + 2);
  g += `<g stroke="${INK}" stroke-width="6"><rect x="760" y="700" width="400" height="220" fill="#8a8a82"/></g><g style="filter:grayscale(1) brightness(.75) sepia(.4)">${J21('saigo', 960, 710, 1.25, { expr: 'neutral', blink: 99 })}</g>` + `<g transform="translate(1110,700)" stroke="${INK}" stroke-width="5" style="filter:grayscale(1) brightness(.75) sepia(.4)"><ellipse cx="0" cy="-60" rx="70" ry="40" fill="#8a6a3a"/><circle cx="70" cy="-100" r="30" fill="#8a6a3a"/><path d="M-50 -30 L-50 0 M40 -30 L40 0" stroke-width="10"/></g>`;
  g += JJ([['ladyH', 300, 1040, .8, {}], ['merch', 1600, 1040, .8, { flip: 1 }]], t); return g; }
function train21(t, lt, o) { o = o || {}; let g = sky19('#8ab0d0', '#f0e0c0') + cloudsB(t, 160, '#fff', .6) + mtns21(620, '#7a8a7a', 6, 51) + `<rect y="640" width="1920" height="440" fill="#8a8a62"/>`;
  if (o.factory) g += [0, 1, 2].map(i => `<g stroke="${INK}" stroke-width="5"><rect x="${200 + i * 560}" y="460" width="420" height="200" fill="#8a3a2a"/><rect x="${520 + i * 560}" y="260" width="50" height="200" fill="#6a2a1a"/></g>` + smokeCol(t + i, 545 + i * 560, 260, 300, '#5a5a5a')).join('');
  else { const x = ((lt * 300) % 2600) - 600; g += `<path d="M0 860 L1920 860" stroke="#3a3a3a" stroke-width="12"/><g transform="translate(${x},860)" stroke="${INK}" stroke-width="6"><rect x="0" y="-160" width="300" height="130" fill="#1a1a1e"/><rect x="200" y="-260" width="50" height="100" fill="#2a2a2e"/>${[0, 1, 2].map(i => `<rect x="${-340 - i * 320}" y="-150" width="300" height="120" fill="#4a2a1e"/>`).join('')}</g>` + smokeCol(t, x + 225, 600, 300, '#6a6a6a'); }
  return g; }
function navy21(t, lt, o) { let g = sky19('#5a6a7a', '#c8c0b0') + waves21(t, 640, '#3a5a6a'); for (let i = 0; i < 4; i++) g += warship15(300 + i * 440, 760 + (i % 2) * 60, .45, t + i, {}) + smokeCol(t + i, 330 + i * 440, 600, 300, '#3a3a3a');
  g += `<g transform="translate(200,200)">${flag21(0, 0, .6, t)}</g>`; return g; }
function book21(t, lt, o) { let g = `<rect width="1920" height="1080" fill="#2a2018"/>` + `<g transform="translate(960,560) rotate(-4)" stroke="${INK}" stroke-width="6"><rect x="-260" y="-360" width="520" height="720" fill="#7a1e1a"/><rect x="-220" y="-320" width="440" height="640" fill="none" stroke="${GOLD21}" stroke-width="5"/><text x="0" y="-120" text-anchor="middle" font-family="Georgia,serif" font-weight="bold" font-size="76" fill="${GOLD21}" stroke="none">BUSHIDO</text><text x="0" y="-40" text-anchor="middle" font-family="Georgia,serif" font-size="36" fill="${GOLD21}" stroke="none">THE SOUL OF JAPAN</text><text x="0" y="220" text-anchor="middle" font-family="Georgia,serif" font-size="34" fill="${GOLD21}" stroke="none">1900</text></g>`;
  return g; }
function film21(t, lt, o) { let g = `<rect width="1920" height="1080" fill="#0a0a0c"/>` + [...Array(12)].map((_, i) => `<rect x="${40 + i * 160}" y="40" width="80" height="50" fill="#2a2a2e"/><rect x="${40 + i * 160}" y="990" width="80" height="50" fill="#2a2a2e"/>`).join('');
  g += `<rect x="200" y="140" width="1520" height="800" fill="#2a1a12"/>` + JJ([['samR', 720, 1000, 1.2, { katana: 1, expr: 'determined' }], ['sailorUS', 1200, 1000, 1.2, { flip: 1, katana: 1, expr: 'determined' }]], t) + `<text x="960" y="260" text-anchor="middle" font-family="Georgia,serif" font-weight="bold" font-size="80" fill="#f2ead8" stroke="${INK}" stroke-width="8" paint-order="stroke">THE LAST SAMURAI</text><text x="960" y="320" text-anchor="middle" font-family="Georgia,serif" font-size="40" fill="#ffd27a">(2003)</text>`;
  return g; }
function portrait21(t, lt, o) { o = o || {}; const bg = o.bg || '#3a2a22'; let g = sky19(bg, '#141010') + `<circle cx="960" cy="480" r="420" fill="#ffd8a0" opacity=".08"/>`;
  if (o.back) g = o.back(t, lt) + dim15(.35);
  return g + J21(o.who, o.x || 960, o.y || 1500, o.s || 1.9, Object.assign({ expr: o.expr || 'neutral', blink: t * 1.2 }, o.oo || {})); }
// map helpers on the satellite crops
const PJ = (r, pins, more) => (t, lt) => map15(t, lt, Object.assign({ r, pins }, more || {}));
