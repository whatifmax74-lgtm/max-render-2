// EP22 Greenland Vikings: cast (1721 priest + family, real-looking Norse), fjords with icebergs, the 1721 ship, a Viking longship, ruined church, Norse farm, letter, maps
// ---------- Viking hats/heads ----------
const BRAIDS22 = (col) => BEARD(col) + [-1, 1].map(sd => `<path d="M${sd * 30} 110 Q${sd * 34} 160 ${sd * 26} 210" stroke="${col}" stroke-width="22" stroke-linecap="round" fill="none"/>` + [0, 1, 2].map(i => `<path d="M${sd * 30 - 10} ${132 + i * 26} l20 10" stroke="${INK}" stroke-width="3"/>`).join('') + `<circle cx="${sd * 26}" cy="214" r="9" fill="#c8a040"/>`).join('');
Object.assign(HATS, {
  // iron spangenhelm (no horns): dome, rim band, ridge, short nose guard
  norse: (o) => (o.beard ? BRAIDS22(o.beardCol || '#6a4a2a') : '') + `<path d="M-108 -14 Q-114 -176 0 -186 Q114 -176 108 -14 Q0 -40 -108 -14Z" fill="#8a9098"/><path d="M-108 -14 Q-114 -176 0 -186 L0 -30 Q-60 -34 -108 -14Z" fill="#6e747c"/><path d="M-112 -20 Q0 -48 112 -20 L114 4 Q0 -24 -114 4Z" fill="#5a5e66"/><path d="M0 -186 L0 -36" stroke="#4a4e56" stroke-width="10"/>${[-70, -35, 35, 70].map(x => `<circle cx="${x}" cy="${-22 + Math.abs(x) * .1}" r="5" fill="#c8ccd0"/>`).join('')}<path d="M-7 -30 L7 -30 L5 30 L-5 30Z" fill="#6a7078"/>`,
  furH: (o) => (o.beard ? BRAIDS22(o.beardCol || '#6a4a2a') : '') + `<path d="M-112 -10 Q-118 -150 0 -160 Q118 -150 112 -10 Q0 -40 -112 -10Z" fill="#7a6a52"/>` + [...Array(10)].map((_, i) => `<path d="M${-104 + i * 23} -16 l6 -14" stroke="#4e4232" stroke-width="4"/>`).join(''),
  hoodN: (o) => (o.beard ? BRAIDS22(o.beardCol || '#6a4a2a') : '') + `<path d="M-120 60 Q-136 -160 0 -164 Q136 -160 120 60 L96 40 Q100 -100 0 -104 Q-100 -96 -96 40Z" fill="${o.hoodCol || '#5a4a32'}"/>`,
  scarfN: (o) => `<path d="M-112 30 Q-124 -150 0 -158 Q124 -150 112 30 L92 10 Q96 -96 0 -100 Q-96 -96 -92 10Z" fill="${o.hoodCol || '#e8e0cc'}"/>`,
  capW: (o) => `<path d="M-100 -10 Q-108 -140 0 -146 Q108 -140 100 -10 Q60 -40 0 -42 Q-60 -40 -100 -10Z" fill="#f2f0e8"/>`,
});
const SKN = { skin0: '#d0a684', skin1: '#ecc8a6', skin2: '#f8dcc0' };
Object.assign(CAST, {
  egede: { hat: 'bare', hairStyle: 'tuft', look: LK('#16161a', '#222228', '#303038', '#16161a', '#f2f2ee', Object.assign({ shoes: '#0a0a0a', hair: '#8a8278' }, SKN)), over: 'bands' },
  gertrud: { dress: true, hat: 'capW', hairStyle: 'none', look: LK('#3a2a2a', '#4a3636', '#5e4646', '#3a2a2a', '#f2f0e8', SKN) },
  kidA: { s: .62, hairStyle: 'tuft', look: LK('#3a4a5a', '#4a5e70', '#5e7486', '#2a2a30', '#f2f0e8', Object.assign({ hair: '#c8a060' }, SKN)) },
  kidB: { s: .55, dress: true, hairStyle: 'bob', look: LK('#6a3a3a', '#804a4a', '#9a5e5e', '#6a3a3a', '#f2f0e8', Object.assign({ hair: '#d8b070' }, SKN)) },
  sailor22: { hat: 'bare', hairStyle: 'tuft', look: LK('#3a4a5a', '#4a5a6a', '#5a6a7a', '#5a4a3a', '#d8d0c0', Object.assign({ hair: '#5a3a22' }, SKN)) },
  erik: { hat: 'norse', beard: true, beardCol: '#b8481e', s: 1.08, hairStyle: 'long', look: LK('#7a2a1e', '#962f22', '#b03a2a', '#4a3a2a', '#8a7a5a', Object.assign({ hair: '#c0501e', shoes: '#3a2a1a' }, SKN)), over: 'furN' },
  vikA: { hat: 'norse', beard: true, beardCol: '#7a5a3a', hairStyle: 'none', look: LK('#3a5a6a', '#4a6e80', '#5e8698', '#4a3a2a', '#8a7a5a', Object.assign({ shoes: '#3a2a1a' }, SKN)), over: 'tunicN' },
  vikB: { hat: 'furH', beard: true, beardCol: '#d0a050', hairStyle: 'none', look: LK('#5a4a2a', '#6e5c36', '#867044', '#3a3a2a', '#8a7a5a', Object.assign({ shoes: '#3a2a1a' }, SKN)), over: 'tunicN' },
  vikC: { hat: 'hoodN', hoodCol: '#6a3a2a', beard: true, beardCol: '#3a2a1e', hairStyle: 'none', look: LK('#4a5a3a', '#5e6e48', '#76865a', '#4a3a2a', '#8a7a5a', Object.assign({ shoes: '#3a2a1a' }, SKN)), over: 'tunicN' },
  norseW: { dress: true, hat: 'scarfN', hairStyle: 'none', look: LK('#3a5a6a', '#4a6e80', '#5e8698', '#3a5a6a', '#d8d0b8', SKN), over: 'apronN' },
  norseW2: { dress: true, hairStyle: 'bun', look: LK('#7a3a2a', '#904a36', '#a85e46', '#7a3a2a', '#d8d0b8', Object.assign({ hair: '#d8b070' }, SKN)), over: 'apronN' },
});
Object.assign(OVER14, {
  bands: () => `<path d="M-14 104 L-18 170 L-2 170 L0 108 L2 170 L18 170 L14 104Z" fill="#f8f8f4"/>` + [0, 1, 2, 3, 4].map(i => `<circle cx="-30" cy="${180 + i * 24}" r="5" fill="#4a4a52"/>`).join(''),
  furN: () => `<path d="M-140 96 Q-160 50 -104 64 Q-60 44 0 64 Q60 44 104 64 Q160 50 140 96 Q96 132 0 122 Q-96 132 -140 96Z" fill="#8a7a62"/>` + [...Array(11)].map((_, i) => `<path d="M${-126 + i * 25} 110 l6 20" stroke="#5a4e3e" stroke-width="4"/>`).join('') + `<circle cx="0" cy="120" r="15" fill="#c8a040"/>` + OVER14.tunicN(),
  tunicN: () => `<rect x="-66" y="224" width="132" height="18" fill="#3a2a1a"/><rect x="-14" y="222" width="28" height="22" fill="#c8a040"/><path d="M-70 296 L70 296" stroke="#c8a040" stroke-width="7"/>` + [-1, 1].map(sd => [0, 1, 2, 3].map(i => `<path d="M${sd * 20} ${330 + i * 24} l${sd * 30} 16" stroke="#d8ccb0" stroke-width="5"/>`).join('')).join(''),
  apronN: () => `<path d="M-60 112 L60 112 L72 330 L-72 330Z" fill="#c8b890" opacity=".9"/>` + [-1, 1].map(sd => `<ellipse cx="${sd * 44}" cy="124" rx="18" ry="24" fill="#c8a040"/>`).join('') + `<path d="M-44 140 Q0 180 44 140" stroke="#3a7a8a" stroke-width="7" fill="none" stroke-dasharray="8 6"/>`,
});
// weapons held beside the body, never over the face
function axe22(x, y, ss, f) { return `<g transform="translate(${x + f * 128 * ss},${y - 170 * ss}) rotate(${f * 8}) scale(${f * ss},${ss})" stroke="${INK}" stroke-width="5"><rect x="-6" y="-330" width="12" height="350" fill="#7a5a3a"/><path d="M6 -330 Q90 -350 104 -260 Q80 -228 6 -250Z" fill="#c8ccd0"/><path d="M60 -330 Q96 -300 100 -262" stroke="#eef2f4" stroke-width="4" fill="none"/></g>`; }
function shield22(x, y, ss, f, cols) { cols = cols || ['#b8302a', '#e8dcc0']; const r = 92;
  return `<g transform="translate(${x - f * 92 * ss},${y - 200 * ss}) scale(${ss})" stroke="${INK}" stroke-width="5">` + [0, 1, 2, 3].map(i => { const a0 = i * Math.PI / 2, a1 = a0 + Math.PI / 2; return `<path d="M0 0 L${(Math.cos(a0) * r).toFixed(1)} ${(Math.sin(a0) * r).toFixed(1)} A${r} ${r} 0 0 1 ${(Math.cos(a1) * r).toFixed(1)} ${(Math.sin(a1) * r).toFixed(1)}Z" fill="${cols[i % 2]}" stroke-width="2"/>`; }).join('') + `<circle r="${r}" fill="none" stroke-width="9" stroke="#5a4a3a"/><circle r="22" fill="#9aa0a6"/></g>`; }
function V22(who, x, y, s, o) { o = o || {}; const c = CAST[who] || {}; const ss = s * (c.s || 1); const f = o.flip ? -1 : 1;
  const oo = Object.assign({}, o); delete oo.shield; delete oo.axe;
  return (o.shield ? shield22(x, y, ss, f, o.shield) : '') + J21(who, x, y, s, oo) + (o.axe ? axe22(x, y, ss, f) : ''); }
const P22 = { brat: [-45.5, 61.15], west: [-51.4, 64.3], hval: [-46.1, 60.85], nuuk: [-51.7, 64.18], rey: [-21.9, 64.1], berg: [5.3, 60.4] };
// ---------- sky, mountains with snow caps, icebergs, sea with moving swell ----------
function sky22(m) { return m === 'dawn' ? sky19('#6a8ab0', '#f4d8b8') : m === 'grey' ? sky19('#7a8696', '#d0d4d8') : m === 'storm' ? sky19('#141a22', '#3a4250') : m === 'dusk' ? sky19('#2a3a5a', '#d89a7a') : sky19('#8ab8dc', '#eef2f4'); }
function sun22(t, x, y) { return `<circle cx="${x}" cy="${y}" r="70" fill="#fff4d8" opacity=".9"/>` + [...Array(8)].map((_, i) => `<path d="M${x} ${y} L${x - 700 + i * 200} 1080" stroke="#fff4d8" stroke-width="60" opacity="${.05 + .03 * Math.sin(t * .8 + i)}"/>`).join(''); }
function snowMtns22(y, col, n, seed, h) { const r = rnd2(seed || 3); const pts = []; for (let i = 0; i <= n; i++) pts.push([i * 1920 / n, y - (h || 160) * .5 - r() * (h || 160)]);
  let d = `M0 ${y}`; pts.forEach(p => d += ` L${p[0].toFixed(0)} ${p[1].toFixed(0)}`); let caps = '';
  pts.forEach((p, i) => { if (i === 0 || i === n) return; const a = pts[i - 1], b = pts[i + 1]; caps += `<path d="M${lerp(a[0], p[0], .62).toFixed(0)} ${lerp(a[1], p[1], .62).toFixed(0)} L${p[0].toFixed(0)} ${p[1].toFixed(0)} L${lerp(b[0], p[0], .62).toFixed(0)} ${lerp(b[1], p[1], .62).toFixed(0)} L${lerp(p[0], b[0], .2).toFixed(0)} ${(p[1] + 30).toFixed(0)} L${p[0].toFixed(0)} ${(p[1] + 14).toFixed(0)} L${lerp(p[0], a[0], .2).toFixed(0)} ${(p[1] + 34).toFixed(0)}Z" fill="#f2f6fa" stroke="none"/>`; });
  return `<path d="${d} L1920 1080 L0 1080Z" fill="${col}" stroke="${INK}" stroke-width="4"/>` + caps; }
function berg22(x, y, s, t, seed) { const r = rnd2(seed || 1); const w = 120 + r() * 120, h = 60 + r() * 110; const b = Math.sin(t * .8 + x) * 3;
  return `<g transform="translate(${x + Math.sin(t * .15 + seed) * 10},${y + b}) scale(${s})" stroke="${INK}" stroke-width="4"><path d="M${-w} 0 L${-w * .6} ${-h * .7} L${-w * .2} ${-h} L${w * .3} ${-h * .8} L${w * .7} ${-h * .3} L${w} 0Z" fill="#f4fafe"/><path d="M${-w * .2} ${-h} L${w * .05} ${-h * .3} L${w * .7} ${-h * .3} L${w * .3} ${-h * .8}Z" fill="#c8e4f2" stroke="none"/><path d="M${-w} 0 L${w} 0 L${w * .8} ${h * .35} L${-w * .7} ${h * .3}Z" fill="#8ac4e0" opacity=".55" stroke="none"/><path d="M${-w - 20} ${4 + Math.sin(t * 2 + x) * 3} q${w} 10 ${2 * w + 40} 0" stroke="#e8f6ff" stroke-width="4" fill="none" opacity=".6"/></g>`; }
function sea22(t, y, col) { return `<rect y="${y}" width="1920" height="${1080 - y}" fill="${col || '#2a4a62'}"/>` + [...Array(34)].map((_, i) => { const row = i % 9, k = (1080 - y) / 9, sp = 20 + row * 8; const xx = (i * 157 + t * sp) % 2200 - 140; return `<path d="M${xx.toFixed(0)} ${(y + 14 + row * k + Math.sin(t * 1.4 + i) * 4).toFixed(0)} q${30 + row * 6} -${6 + row} ${60 + row * 12} 0" stroke="#e8f6ff" stroke-width="${2 + row * .4}" fill="none" opacity="${.25 + .2 * Math.sin(t * 2 + i)}"/>`; }).join(''); }
function floes22(t, y, n) { return [...Array(n || 10)].map((_, i) => `<ellipse cx="${((hash(i) * 2000 + t * (6 + hash(i * 3) * 8)) % 2100 - 90).toFixed(0)}" cy="${y + hash(i * 5) * 200}" rx="${18 + hash(i * 7) * 30}" ry="${5 + hash(i) * 5}" fill="#f4fafe" stroke="${INK}" stroke-width="2"/>`).join(''); }
function wake22(x, y, len, t) { return [0, 1, 2, 3].map(i => `<path d="M${x} ${y + i * 6} q${-len * .5} ${10 + i * 8} ${-len} ${16 + i * 14}" stroke="#f4fbff" stroke-width="${5 - i}" fill="none" opacity="${.6 - i * .12 + .1 * Math.sin(t * 3 + i)}"/>`).join(''); }
function dkFlag22(x, y, s, t) { const w = Math.sin(t * 3 + x) * 5; return `<g transform="translate(${x},${y}) scale(${s})" stroke="${INK}" stroke-width="3"><path d="M0 0 L120 ${w} L120 ${80 + w} L0 80Z" fill="#c8102e"/><path d="M38 0 L52 ${w * .4} L52 ${80 + w * .4} L38 80Z M0 33 L120 ${33 + w} L120 ${47 + w} L0 47Z" fill="#fff" stroke="none"/></g>`; }
// 1721 Danish-Norwegian ship; sails bulge with the wind
function ship22(x, y, s, t, o) { o = o || {}; const b = Math.sin(t * 1.3 + x) * 4, rk = Math.sin(t * 1.1 + x) * 1.6, bl = 1 + .05 * Math.sin(t * 2.2); return `<g transform="translate(${x},${y + b}) rotate(${rk}) scale(${(o.flip ? -1 : 1) * s},${s})" stroke="${INK}" stroke-width="6"><path d="M-420 -40 L420 -40 L360 70 L-380 70Z" fill="#3a2a1e"/><path d="M-420 -10 L420 -10" stroke="#c8a040" stroke-width="10"/><path d="M-420 -40 L-470 -120 L-380 -40Z" fill="#3a2a1e"/><path d="M420 -40 L560 -150" stroke-width="8"/><path d="M560 -150 L300 -40" stroke-width="3"/>` +
  [-200, 60, 260].map((mx, i) => `<path d="M${mx} -40 L${mx} ${-520 + i * 40}" stroke-width="10"/>${[0, 1].map(k => `<path d="M${mx - 120 + k * 20} ${-460 + i * 40 + k * 170} Q${mx + 40 * bl} ${-420 + i * 40 + k * 170 + 30 * (bl - 1)} ${mx + 120 - k * 20} ${-460 + i * 40 + k * 170} L${mx + 110 - k * 20} ${-320 + i * 40 + k * 170} Q${mx + 50 * bl} ${-270 + i * 40 + k * 170} ${mx - 110 + k * 20} ${-320 + i * 40 + k * 170}Z" fill="#ece4d0"/>`).join('')}`).join('') +
  (o.name ? `<text x="330" y="40" text-anchor="middle" font-family="Georgia,serif" font-weight="bold" font-size="44" fill="#e8c860" stroke="none">HAABET</text>` : '') + `</g>` + dkFlag22(x + (o.flip ? 1 : -1) * 400 * s, y - 230 * s + b, .7 * s, t); }
// Viking longship: dragon prow, striped sail, shields on the side, oars that row
function longship22(x, y, s, t, o) { o = o || {}; const b = Math.sin(t * 1.5 + x) * 4, f = o.flip ? -1 : 1, row = Math.sin(t * 3); const sl = 1 + .06 * Math.sin(t * 2);
  let g = `<g transform="translate(${x},${y + b}) scale(${f * s},${s})" stroke="${INK}" stroke-width="6">`;
  g += [...Array(8)].map((_, i) => `<path d="M${-260 + i * 70} 10 L${-290 + i * 70 + row * 30} 120" stroke="#6a4a2a" stroke-width="8"/>`).join('');
  g += `<path d="M-420 -80 Q-430 30 -300 40 L300 40 Q430 30 420 -80 Q300 -20 0 -20 Q-300 -20 -420 -80Z" fill="#6a4426"/><path d="M-410 -60 Q-300 -4 0 -4 Q300 -4 410 -60" stroke="#8a6036" stroke-width="10" fill="none"/>`;
  g += `<path d="M420 -80 Q470 -170 430 -230 Q470 -250 500 -220 Q490 -190 460 -200 Q470 -140 430 -80Z" fill="#6a4426"/><circle cx="478" cy="-222" r="6" fill="#f2c040"/><path d="M-420 -80 Q-470 -160 -440 -210" stroke="#6a4426" stroke-width="20" fill="none" stroke-linecap="round"/>`;
  g += [...Array(9)].map((_, i) => { const cx = -320 + i * 80; return `<circle cx="${cx}" cy="-34" r="30" fill="${['#b8302a', '#e8dcc0', '#2a5a8a'][i % 3]}" stroke-width="4"/><circle cx="${cx}" cy="-34" r="8" fill="#9aa0a6" stroke-width="2"/>`; }).join('');
  g += `<path d="M0 -20 L0 -470" stroke-width="12"/><path d="M-190 -440 L190 -440" stroke-width="10"/>` + `<path d="M-180 -430 Q${20 * sl} ${-280 + 30 * (sl - 1) * 10} 180 -430 L170 -130 Q${30 * sl} ${-90 + 20 * (sl - 1) * 10} -170 -130Z" fill="#e8dcc0"/>` + [0, 1, 2].map(i => `<path d="M${-120 + i * 110} -430 L${-110 + i * 110} -120 L${-60 + i * 110} -120 L${-70 + i * 110} -430Z" fill="#b8302a" stroke="none" opacity=".92"/>`).join('');
  if (o.crew) g += [...Array(5)].map((_, i) => `<circle cx="${-250 + i * 120}" cy="-60" r="22" fill="#e8c4a0"/><path d="M${-272 + i * 120} -66 Q${-250 + i * 120} -104 ${-228 + i * 120} -66Z" fill="#8a9098"/>`).join('');
  return g + `</g>`; }
// ---------- the fjord: angles wide / sail / bow / deck / stern / search ----------
function fjord22(t, lt, o) { o = o || {}; const ang = o.angle || 'wide'; const m = o.sky || 'dawn';
  let g = sky22(m) + (m === 'dawn' ? sun22(t, 1500, 300) : '') + cloudsB(t * 3, 150, m === 'grey' ? '#b8c0c8' : '#fff', .5) + NB(t, 4, 170);
  if (ang === 'wide' || ang === 'sail') {
    const par = ang === 'sail' ? lt * 14 : lt * 6;
    g += `<g transform="translate(${-par * .3},0)">${snowMtns22(560, '#5a6a74', 7, 11, 240)}</g><g transform="translate(${-par * .6},0)">${snowMtns22(640, '#4a5a64', 9, 17, 150)}</g>` + sea22(t, 620) + floes22(t, 650, 12);
    g += berg22(260 - par, 700, .8, t, 3) + berg22(1500 - par, 690, .6, t, 5) + berg22(1200 - par * 1.4, 900, 1.3, t, 7);
    const sx = ang === 'sail' ? 520 + lt * 55 : 820 + lt * 26, ss = ang === 'sail' ? .62 : .3, sy = ang === 'sail' ? 820 : 700;
    g += wake22(sx - 380 * ss, sy + 50 * ss, 520 * ss + 60, t) + (o.viking ? longship22(sx, sy, ss * 1.2, t, { crew: 1 }) : ship22(sx, sy, ss, t, {})) + berg22(1780 - par * 2.2, 1010, 1.6, t, 9);
    if (ang === 'sail') g += berg22(140 - par * 2.2, 1040, 1.8, t, 13);
  }
  if (ang === 'bow' || ang === 'deck' || ang === 'stern') {
    g += snowMtns22(600, '#5a6a74', 6, 23, 220) + sea22(t * 1.5, 640) + floes22(t, 660, 8) + berg22(1500 - lt * 20, 700, .7, t, 4) + berg22(400 - lt * 20, 690, .5, t, 6);
    const rk = Math.sin(t * 1.1) * 1.4;
    g += `<g transform="rotate(${rk} 960 1000)"><path d="M-40 860 L1960 820 L1960 1120 L-40 1120Z" fill="#4a3424" stroke="${INK}" stroke-width="6"/><path d="M-40 860 L1960 820" stroke="#6a4a32" stroke-width="18"/>` + [...Array(14)].map((_, i) => `<rect x="${i * 150}" y="${790 - i * 2}" width="14" height="70" fill="#5a3e2a" stroke="${INK}" stroke-width="3"/>`).join('') + `<path d="M-40 790 L1960 760" stroke="#5a3e2a" stroke-width="14"/>` + [0, 1, 2].map(i => `<path d="M${300 + i * 600} -20 Q${340 + i * 600 + Math.sin(t * 1.4 + i) * 30} 400 ${260 + i * 600} 790" stroke="#3a2a1e" stroke-width="5" fill="none"/>`).join('');
    if (ang === 'bow') g += J21('egede', 1180, 1460, 1.55, {}) + J21('sailor22', 260 + Math.sin(t * .6) * 20, 1080, .55, { pose: 'carry' });
    if (ang === 'deck') g += J21('egede', 760, 1150, .82, {}) + J21('gertrud', 1000, 1150, .78, {}) + J21('kidA', 1220, 1150, .78, {}) + J21('kidB', 1360, 1150, .78, { pose: 'point' }) + J21('kidA', 540, 1150, .7, { pose: 'wave' }) + J21('kidB', 1480, 1150, .62, {});
    if (ang === 'stern') g = sky22(m) + cloudsB(t * 3, 150, '#fff', .5) + snowMtns22(620, '#5a6a74', 6, 29, 200) + sea22(t * 1.5, 660) + berg22(300 - lt * 30, 720, .6, t, 8) + wake22(560, 900, 600, t) + ship22(1000, 860, 1.05, t, { name: 1 });
    if (ang !== 'stern') g += `</g>` + snow17(t, 30, .6, 5);
  }
  if (ang === 'search') {
    g += snowMtns22(560, '#5a6a74', 7, 31, 220) + `<path d="M0 700 Q480 660 960 690 Q1440 720 1920 680 L1920 1080 L0 1080Z" fill="#6a7a52" stroke="${INK}" stroke-width="4"/>`;
    g += `<path d="M0 760 Q600 740 1100 780 L1100 1080 L0 1080Z" fill="#2a4a62"/>` + sea22(t, 1100) + floes22(t, 800, 6).replace(/cy="(\d+)/g, (a, v) => `cy="${Math.min(+v, 1000)}`) + berg22(300, 860, .7, t, 2);
    g += ruinWall22(1500, 760, .35, t) + [0, 1, 2].map(i => `<path d="M${1150 + i * 180} ${800 + i * 30} q40 -40 90 0" fill="#8a8a7a" stroke="${INK}" stroke-width="3"/>`).join('');
    g += J21('egede', 980 + lt * 34, 900, .6, { pose: 'walk' }) + J21('sailor22', 860 + lt * 34, 905, .55, { pose: 'walk' }) + snow17(t, 60, .75, 3);
  }
  if (o.night) g += `<rect width="1920" height="1080" fill="#0a1430" opacity=".35"/>`;
  return g; }
// ---------- ruined Norse church (Hvalsey-like): angles wide / inside / alone ----------
function ruinWall22(x, y, s, t) { let g = `<g transform="translate(${x},${y}) scale(${s})" stroke="${INK}" stroke-width="5">`;
  g += `<path d="M-520 0 L-520 -300 L520 -300 L520 0Z" fill="#8a8478"/><path d="M-520 -300 L-520 -420 L-400 -300Z M520 -300 L520 -420 L400 -300Z" fill="#8a8478"/>`;
  for (let r = 0; r < 8; r++) for (let c = 0; c < 14; c++) { const ox = (r % 2) * 38; g += `<rect x="${-520 + c * 76 + ox}" y="${-300 + r * 37}" width="${70}" height="32" fill="${['#9a9488', '#7e786c', '#8e887c'][(r * 3 + c) % 3]}" stroke-width="2" opacity=".9"/>`; }
  g += [-300, 0, 300].map(wx => `<path d="M${wx - 40} -120 L${wx - 40} -200 Q${wx} -250 ${wx + 40} -200 L${wx + 40} -120Z" fill="#2a2e34"/>`).join('') + `<path d="M-70 0 L-70 -170 Q0 -240 70 -170 L70 0Z" fill="#2a2e34"/>`;
  g += `<path d="M-540 0 Q-300 -20 0 -6 Q300 -22 540 0 L540 30 L-540 30Z" fill="#6a8a4a"/>` + [...Array(18)].map((_, i) => `<path d="M${-500 + i * 58} 0 l${4 + Math.sin(t * 2 + i) * 8} -26" stroke="#8aaa5a" stroke-width="5"/>`).join('');
  return g + `</g>`; }
function raven22(x, y, s, t, fly) { const w = fly ? Math.sin(t * 14) * 26 : Math.sin(t * 2) * 3; const dx = fly ? fly * 520 : 0, dy = fly ? -fly * 300 : 0;
  return `<g transform="translate(${x + dx},${y + dy}) scale(${s})" stroke="${INK}" stroke-width="3"><path d="M-30 0 Q-10 -30 20 -24 L40 -30 L28 -18 Q30 10 -10 12 L-50 24Z" fill="#141418"/><circle cx="22" cy="-22" r="3" fill="#fff" stroke="none"/>${fly ? '' : `<path d="M-6 12 L-8 30 M6 10 L6 30" stroke-width="4"/>`}<path d="M-10 -10 Q-40 ${-30 + w} -70 ${-6 + w}" fill="#141418"/></g>`; }
function ruin22(t, lt, o) { o = o || {}; const ang = o.angle || 'wide'; let g = sky22(o.sky || 'grey') + cloudsB(t * 4, 160, '#b8c0c8', .6);
  if (ang === 'wide' || ang === 'alone') {
    const sc = ang === 'alone' ? .95 : .75;
    g += snowMtns22(560, '#5a6a74', 7, 41, 200) + `<path d="M0 640 Q960 600 1920 650 L1920 1080 L0 1080Z" fill="#6a8a4a" stroke="${INK}" stroke-width="4"/>` + `<path d="M0 700 Q500 690 900 720 L900 1080 L0 1080Z" fill="#2a4a62" opacity=".9"/>` + sea22(t, 1080) + berg22(300, 780, .6, t, 4);
    g += ruinWall22(1180, 860, sc, t);
    const fly = ang === 'alone' ? clamp(prog(lt, .9, 2.2)) : 0; g += raven22(1180 - 300 * sc, 860 - 400 * sc, 1.1, t, fly);
    if (ang === 'alone') g += J21('egede', 600 + lt * 18, 1000, .62, { flip: 1, pose: 'walk' });
    g += [...Array(4)].map((_, i) => sheepish22(1500 + i * 90 + Math.sin(t * .4 + i) * 12, 990 + (i % 2) * 20, .5, t + i)).join('');
    g += snow17(t * 1.3, 50, .65, 11);
  }
  if (ang === 'inside') {
    g += `<path d="M0 0 L380 0 L380 1080 L0 1080Z M1540 0 L1920 0 L1920 1080 L1540 1080Z" fill="#7e786c" stroke="${INK}" stroke-width="6"/>` + [...Array(28)].map((_, i) => `<rect x="${(i % 2) * 1540 + (i % 4 < 2 ? 0 : 40)}" y="${Math.floor(i / 2) * 78}" width="340" height="70" fill="${['#9a9488', '#8a8478'][i % 2]}" stroke="${INK}" stroke-width="3" opacity=".9"/>`).join('');
    g += `<path d="M380 880 Q960 840 1540 880 L1540 1080 L380 1080Z" fill="#6a8a4a"/>` + [...Array(30)].map((_, i) => `<path d="M${400 + i * 38} 900 l${Math.sin(t * 2.4 + i) * 9} -40" stroke="#8aaa5a" stroke-width="5"/>`).join('');
    g += `<path d="M860 880 L860 560 Q960 470 1060 560 L1060 880Z" fill="#9ab4c8" stroke="${INK}" stroke-width="6"/><rect x="900" y="800" width="120" height="80" fill="#8a8478" stroke="${INK}" stroke-width="4"/>` + `<path d="M860 560 L1060 880" stroke="#fff" stroke-width="40" opacity="${.08 + .04 * Math.sin(t)}"/>` + snow17(t * 1.5, 60, .6, 9);
  }
  if (o.dim) g += `<rect width="1920" height="1080" fill="#000" opacity="${o.dim}"/>`;
  return g; }
function sheepish22(x, y, s, t) { const h = Math.sin(t * 1.2) * 6; return `<g transform="translate(${x},${y}) scale(${s})" stroke="${INK}" stroke-width="4"><ellipse cx="0" cy="-40" rx="70" ry="42" fill="#ece8dc"/><ellipse cx="66" cy="${-60 + h}" rx="22" ry="18" fill="#3a3430"/><path d="M-40 -6 l0 36 M-10 -4 l0 36 M20 -4 l0 36 M44 -6 l0 36" stroke-width="7"/></g>`; }
// ---------- Norse farm (Eastern Settlement): turf houses, stone church, longship, Vikings at work; o.fade makes people vanish ----------
function turf22(x, y, s) { return `<g transform="translate(${x},${y}) scale(${s})" stroke="${INK}" stroke-width="5"><path d="M-220 0 L-220 -90 Q0 -190 220 -90 L220 0Z" fill="#6a8a3a"/><path d="M-220 -90 Q0 -190 220 -90" stroke="#8aaa4a" stroke-width="14" fill="none"/><path d="M-200 0 L-200 -70 L200 -70 L200 0Z" fill="#7a6a52" opacity=".55"/><rect x="-30" y="-80" width="60" height="80" fill="#3a2a1a"/></g>`; }
function church22(x, y, s) { return `<g transform="translate(${x},${y}) scale(${s})" stroke="${INK}" stroke-width="5"><path d="M-200 0 L-200 -170 L200 -170 L200 0Z" fill="#9a9488"/><path d="M-220 -170 L0 -300 L220 -170Z" fill="#6a8a3a"/><path d="M-36 0 L-36 -90 Q0 -130 36 -90 L36 0Z" fill="#3a2a1a"/><path d="M-130 -100 l0 -40 q16 -20 32 0 l0 40Z M98 -100 l0 -40 q16 -20 32 0 l0 40Z" fill="#2a2e34"/><path d="M0 -300 L0 -360 M-22 -340 L22 -340" stroke-width="8"/></g>`; }
function farm22(t, lt, o) { o = o || {}; let g = sky22(o.sky || 'day') + cloudsB(t * 3, 150, '#fff', .55) + NB(t, 5, 160) + snowMtns22(540, '#5a6e78', 7, 51, 230) + `<path d="M0 620 Q960 580 1920 630 L1920 1080 L0 1080Z" fill="#7a9a4a" stroke="${INK}" stroke-width="4"/>` + `<path d="M0 640 Q400 630 700 660 L700 760 L0 760Z" fill="#2a5a74"/>` + berg22(240, 700, .45, t, 3);
  if (!o.fade) g += longship22(160 + lt * 40, 720, .26, t, { crew: 1 });
  g += turf22(820, 760, .7) + turf22(1640, 800, .8) + church22(1240, 760, o.cathedral ? 1.1 : .75) + smokeT21(t, 820, 650, 180) + smokeT21(t + 3, 1640, 690, 180);
  const a = o.fade ? Math.max(0, 1 - lt * .45) : 1;
  g += `<g opacity="${a}">` + V22('vikA', 520 + lt * 22, 950, .62, { pose: 'walk', axe: 1 }) + V22('norseW', 690, 960, .58, { pose: 'carry' }) + V22('vikB', 1470 - lt * 18, 940, .6, { flip: 1, pose: 'walk', shield: ['#2a5a8a', '#e8dcc0'] }) + V22('norseW2', 1030, 930, .5, {}) + V22('vikC', 1120, 930, .5, { pose: 'point' }) + `</g>`;
  g += [...Array(5)].map((_, i) => sheepish22(300 + i * 110 + Math.sin(t * .5 + i) * 14, 1010 + (i % 2) * 20, .55, t + i)).join('');
  return g; }
// ---------- old letter with wax seal; Greenland as Danish today ----------
function letter22(t, lt, o) { let g = `<rect width="1920" height="1080" fill="#2a1e16"/>` + [...Array(10)].map((_, i) => `<path d="M0 ${i * 110 + 30} L1920 ${i * 110 + 50}" stroke="#3a2a1e" stroke-width="16"/>`).join('');
  g += `<circle cx="${300 + Math.sin(t * 3) * 6}" cy="300" r="${220 + 10 * Math.sin(t * 5)}" fill="#ffb050" opacity=".12"/><g transform="translate(960,560) rotate(-3)" stroke="${INK}" stroke-width="5"><path d="M-520 -360 L520 -360 L500 360 L-540 340Z" fill="#e8dcb8"/>` + [...Array(11)].map((_, i) => `<path d="M-440 ${-270 + i * 50} Q${-100 + Math.sin(i) * 60} ${-280 + i * 50} ${380 - (i % 3) * 60} ${-268 + i * 50}" stroke="#5a4a3a" stroke-width="5" fill="none" stroke-dasharray="${18 + i % 4 * 6} 10" opacity="${clamp(prog(lt, i * .12, i * .12 + .3))}"/>`).join('') + `<circle cx="320" cy="240" r="70" fill="#9a1e1a"/><circle cx="320" cy="240" r="46" fill="#b8302a" stroke="#6a1410"/><path d="M296 240 L344 240 M320 216 L320 264" stroke="#6a1410" stroke-width="8"/></g>`;
  return g + `<circle cx="960" cy="540" r="700" fill="#000" opacity=".25"/>`; }
function dkMap22(t, lt, o) { let g = map15(t, lt, { r: 'grl', glow: [{ lon: -42, lat: 66.5, r: 330, sx: 1.25, sy: 1.6, at: .2, seed: 3 }], lab: [['GREENLAND', -44, 66.8, .5, 60]] });
  return g + dkFlag22(1330, 260, 2.2 * clamp(prog(lt, .8, 1.2)), t) + (prog(lt, 1.2, 1.5) > 0 ? `<text x="1460" y="460" text-anchor="middle" font-family="Georgia,serif" font-weight="bold" font-size="54" fill="#fff" stroke="${INK}" stroke-width="8" paint-order="stroke" opacity="${prog(lt, 1.2, 1.5)}">PART OF DENMARK</text>` : ''); }
// ---------- Erik the Red on a stormy cliff, longship below ----------
function erik22(t, lt, o) { o = o || {}; let g = sky22('storm') + cloudsB(t * 6, 160, '#2a3038', .9) + sea22(t * 3, 760, '#1e3444') + longship22(1300 - lt * 30, 860, .5, t * 1.6, { crew: 1 });
  g += `<path d="M-20 1080 L-20 700 Q300 640 640 700 L760 1080Z" fill="#2a2a2e" stroke="${INK}" stroke-width="6"/>` + [0, 1, 2].map(i => { const k = ((t * .7 + i / 3) % 1); return `<circle cx="${680 + i * 30}" cy="${900 - k * 200}" r="${30 + k * 60}" fill="#e8f2f8" opacity="${.5 * (1 - k)}"/>`; }).join('') + rain15(t * 1.4, 160);
  g += V22('erik', 420, 1320, 1.35, { expr: 'angry', axe: 1, shield: ['#b8302a', '#e8dcc0'] });
  if ((lt % 2.6) < .12) g += `<rect width="1920" height="1080" fill="#eef4ff" opacity=".55"/><path d="M1400 0 L1340 220 L1420 240 L1290 560" stroke="#fff" stroke-width="9" fill="none"/>`;
  return g; }
