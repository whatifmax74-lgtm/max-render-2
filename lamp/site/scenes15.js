// EP15 Dumbest Wars: cast + props + living backdrops (Emu War first)
const SKAu = { skin0: '#b88a66', skin1: '#dcae86', skin2: '#eec49e' };
Object.assign(HATS, {
  slouch: (o) => (o.mus ? `<path d="M-40 44 Q0 30 40 44 Q20 56 0 50 Q-20 56 -40 44Z" fill="${o.musCol || '#5a3a22'}"/>` : '') +
    `<path d="M-190 -34 Q-150 -58 -96 -52 L96 -52 Q150 -58 190 -34 Q120 -24 0 -26 Q-120 -24 -190 -34Z" fill="#8a7450"/>` +
    `<path d="M-96 -48 Q-102 -150 0 -156 Q102 -150 96 -48Z" fill="#9a845e"/><path d="M-98 -60 Q0 -84 98 -60 L98 -44 Q0 -68 -98 -44Z" fill="#5a4a32"/>` +
    `<path d="M96 -52 Q150 -110 128 -170 Q110 -120 70 -90Z" fill="#8a7450"/><circle cx="104" cy="-96" r="12" fill="#c8a040"/>`,
  akubra: (o) => (o.mus ? `<path d="M-40 44 Q0 30 40 44 Q20 56 0 50 Q-20 56 -40 44Z" fill="${o.musCol || '#8a7a6a'}"/>` : '') +
    `<path d="M-180 -36 Q0 -70 180 -36 Q160 -20 0 -30 Q-160 -20 -180 -36Z" fill="#6a5238"/><path d="M-94 -48 Q-100 -146 -20 -150 L0 -136 L20 -150 Q100 -146 94 -48Z" fill="#7a6044"/><path d="M-96 -62 Q0 -82 96 -62 L96 -48 Q0 -68 -96 -48Z" fill="#3a2a1e"/>`,
  peak: (o) => `<path d="M-40 44 Q0 30 40 44 Q20 56 0 50 Q-20 56 -40 44Z" fill="#3a2a1e"/>` +
    `<path d="M-104 -40 Q-110 -130 0 -136 Q110 -130 104 -40Z" fill="#7a6a48"/><path d="M-110 -40 Q0 -60 110 -40 L110 -28 Q0 -48 -110 -28Z" fill="#b8302a"/><path d="M-20 -40 Q60 -52 130 -20 Q60 -14 -20 -26Z" fill="#2a2018"/><circle cx="0" cy="-90" r="14" fill="#c8a040"/>`,
});
Object.assign(CAST, {
  dig1: { hat: 'slouch', hairStyle: 'none', look: LK('#7a6a46', '#8e7c54', '#a49064', '#6e5e40', '#8e7c54', Object.assign({ shoes: '#3a2a1a' }, SKAu)), over: 'web' },
  dig2: { hat: 'slouch', mus: true, hairStyle: 'none', look: LK('#7a6a46', '#8e7c54', '#a49064', '#6e5e40', '#8e7c54', Object.assign({ shoes: '#3a2a1a', skin1: '#e8bc94' }, SKAu)), over: 'web' },
  mered: { hat: 'peak', hairStyle: 'none', look: LK('#6a5a3a', '#7e6c48', '#948058', '#5e4e34', '#e8e0cc', Object.assign({ shoes: '#2a1a12' }, SKAu)), over: 'belt' },
  farmer: { hat: 'akubra', mus: true, hairStyle: 'none', look: LK('#5a4a3a', '#6e5c48', '#86705a', '#4a4a52', '#d8ccb0', Object.assign({ shoes: '#3a2a1a', skin1: '#d8a07a' }, SKAu)), over: 'medal' },
  farmW: { dress: true, hairStyle: 'long', look: LK('#7a8aa0', '#90a0b6', '#a8b8cc', '#90a0b6', '#e8e0cc', { hair: '#6a4a2a', skin1: '#ecc6a2' }) },
});
Object.assign(OVER14, {
  web: () => `<path d="M-60 108 L56 240" stroke="#5a4a2a" stroke-width="12"/><rect x="-62" y="232" width="124" height="16" fill="#5a4a2a"/><rect x="-46" y="230" width="22" height="22" fill="#6e5e3a"/><rect x="24" y="230" width="22" height="22" fill="#6e5e3a"/>` + [-30, 0, 30].map(x => `<circle cx="${x}" cy="150" r="5" fill="#c8a040"/>`).join(''),
  belt: () => `<path d="M-60 108 L56 240" stroke="#4a2e1a" stroke-width="9"/><rect x="-62" y="232" width="124" height="14" fill="#4a2e1a"/>` + [-30, 0, 30].map(x => `<circle cx="${x}" cy="150" r="5" fill="#c8a040"/>`).join('') + `<rect x="-50" y="128" width="30" height="10" fill="#b8302a"/><rect x="-50" y="128" width="10" height="10" fill="#2a4a8a"/>`,
  medal: () => `<rect x="-44" y="126" width="16" height="22" fill="#b8302a"/><rect x="-40" y="126" width="8" height="22" fill="#2a4a8a"/><circle cx="-36" cy="160" r="11" fill="#d8b040"/><rect x="-10" y="126" width="16" height="22" fill="#4a7a3a"/><circle cx="-2" cy="160" r="11" fill="#c8c8c0"/>`,
});
// ---------- EMU ----------
function emu15(x, y, s, t, o) { o = o || {}; const ph = (t || 0) * (o.run ? 7 : 1.4) + x * .03; const f = o.flip ? -1 : 1;
  const sw = o.run ? Math.sin(ph) : 0, bob = o.run ? -Math.abs(Math.cos(ph)) * 14 : Math.sin(ph) * 2;
  const peck = o.peck ? Math.max(0, Math.sin(ph * 1.3)) : 0;
  const nx = o.run ? 150 : 70 + peck * 90, ny = o.run ? -470 : -560 + peck * 400;
  const leg = (a, col) => { const kx = Math.sin(a) * 60, fx = Math.sin(a) * 110, lift = o.run ? Math.max(0, -Math.cos(a)) * 40 : 0;
    return `<path d="M0 -205 L${kx + 16} -105 L${fx} ${-lift}" stroke="${col}" stroke-width="14" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M${fx} ${-lift} l34 4 M${fx} ${-lift} l18 12 M${fx} ${-lift} l-14 6" stroke="${col}" stroke-width="8" stroke-linecap="round"/>`; };
  let g = `<g transform="translate(${x},${y + bob * s}) scale(${f * s},${s})">`;
  if (!o.noShadow) g += `<ellipse cx="0" cy="${-bob}" rx="120" ry="16" fill="#000" opacity=".22"/>`;
  g += leg(sw * 1.1 + Math.PI, '#4a4038') + leg(-sw * 1.1, '#5a5048');
  // body: shaggy feather mass
  g += `<g stroke="${INK}" stroke-width="5" transform="translate(0,-60)"><path d="M-150 -200 Q-170 -300 -60 -320 Q40 -336 110 -280 Q150 -240 120 -180 Q60 -130 -40 -140 Q-130 -146 -150 -200Z" fill="#5a4c40"/>`;
  g += [...Array(9)].map((_, i) => `<path d="M${-130 + i * 28} ${-170 + Math.sin(i) * 8} q-10 ${30 + (i % 3) * 10} -26 ${40 + (i % 2) * 14}" stroke="#3a3028" stroke-width="5" fill="none"/>`).join('');
  g += [...Array(6)].map((_, i) => `<path d="M${-110 + i * 34} -280 q14 18 30 4" stroke="#7a6a5a" stroke-width="4" fill="none"/>`).join('');
  // neck + head
  const cx1 = 110 + (nx - 110) * .2, cy1 = -300 + (ny + 300) * .55;
  g += `<path d="M95 -270 Q${cx1} ${cy1} ${nx} ${ny}" stroke="${INK}" stroke-width="40" fill="none" stroke-linecap="round"/><path d="M95 -270 Q${cx1} ${cy1} ${nx} ${ny}" stroke="#5a6e88" stroke-width="30" fill="none" stroke-linecap="round"/>`;
  g += `<path d="M95 -270 Q${cx1} ${cy1} ${nx} ${ny}" stroke="#4a4038" stroke-width="12" fill="none" stroke-linecap="round" stroke-dasharray="5 9" opacity=".7"/>`;
  const hx = nx, hy = ny, ang = o.run ? 25 : peck * 70;
  g += `<g transform="translate(${hx},${hy}) rotate(${ang})"><ellipse cx="0" cy="0" rx="40" ry="30" fill="#3e3830"/><path d="M30 -8 L84 6 L30 14Z" fill="#2a2420"/>`;
  const bl = o.blink !== undefined && ((o.blink * 0.7) % 4) < .12;
  g += bl ? `<path d="M2 -8 L22 -8" stroke="${INK}" stroke-width="4"/>` : `<circle cx="12" cy="-8" r="11" fill="#e88a2a"/><circle cx="14" cy="-8" r="5" fill="#1a1210"/><circle cx="16" cy="-11" r="2" fill="#fff"/>`;
  if (o.angry) g += `<path d="M-4 -24 L28 -18" stroke="${INK}" stroke-width="6"/>`;
  g += `</g></g></g>`;
  return g; }
// a flock: list of emus spread over a band; run=1 makes them stream across (dir)
function flock15(t, n, y0, y1, s0, s1, seed, o) { o = o || {}; const r = rnd2(seed || 3); const L = [];
  for (let i = 0; i < n; i++) { const k = r(); const y = lerp(y0, y1, k), s = lerp(s0, s1, k); let x = r() * 2200 - 140;
    if (o.run) x = ((x + (o.dir || 1) * (t - (o.t0 || 0)) * (o.sp || 260) * (.7 + r() * .6)) % 2400 + 2400) % 2400 - 240;
    if (o.from !== undefined) { x = o.from + (x - o.from) * (o.spread || 1); }
    L.push([y, emu15(x, y, s, t + i * .37, { run: o.run, peck: !o.run && r() > .45, flip: (o.dir || 1) < 0 ? true : r() > .5 && !o.run, blink: t + i, noShadow: s < .18 })]); }
  return L.sort((a, b) => a[0] - b[0]).map(a => a[1]).join(''); }
// ---------- props ----------
function windmill15(x, base, s, t) { const a = t * 90; return `<g transform="translate(${x},${base}) scale(${s})" stroke="${INK}" stroke-width="5"><path d="M-60 0 L-8 -420 M60 0 L8 -420 M-44 -140 L44 -140 M-30 -280 L30 -280" stroke="#5a5a5a" stroke-width="10" fill="none"/>` +
  `<g transform="translate(0,-440) rotate(${a})">${[...Array(12)].map((_, i) => `<path d="M0 0 L${Math.cos(i * Math.PI / 6) * 120} ${Math.sin(i * Math.PI / 6) * 120}" stroke="#8a8a86" stroke-width="12"/>`).join('')}<circle r="16" fill="#5a5a5a"/></g><path d="M10 -440 L120 -460 L120 -420Z" fill="#8a8a86"/></g>`; }
function shed15(x, base, s) { return `<g transform="translate(${x},${base}) scale(${s})" stroke="${INK}" stroke-width="5"><rect x="-160" y="-170" width="320" height="170" fill="#b8a888"/>${[...Array(8)].map((_, i) => `<path d="M${-150 + i * 40} -170 L${-150 + i * 40} 0" stroke="#9a8a6a" stroke-width="4"/>`).join('')}<path d="M-190 -160 L0 -250 L190 -160Z" fill="#a8b0b4"/>${[...Array(9)].map((_, i) => `<path d="M${-170 + i * 42} -165 L${-10 + i * 2} -244" stroke="#8a9296" stroke-width="3"/>`).join('')}<rect x="-40" y="-110" width="80" height="110" fill="#4a3a2a"/></g>`; }
function tank15(x, base, s) { return `<g transform="translate(${x},${base}) scale(${s})" stroke="${INK}" stroke-width="5"><path d="M-70 0 L-70 -200 M70 0 L70 -200" stroke="#6a5a4a" stroke-width="12"/><rect x="-100" y="-330" width="200" height="140" rx="10" fill="#9aa2a6"/>${[0, 1, 2].map(i => `<path d="M-100 ${-300 + i * 40} L100 ${-300 + i * 40}" stroke="#7a8286" stroke-width="4"/>`).join('')}</g>`; }
function gum15(x, base, s, col) { return `<g transform="translate(${x},${base}) scale(${s})" stroke="${INK}" stroke-width="5"><path d="M-14 0 Q-20 -160 -4 -300 Q-60 -340 -90 -380 M-4 -300 Q40 -360 80 -400" stroke="#d8d0c0" stroke-width="22" fill="none"/>` +
  [[-100, -400, 90], [80, -430, 100], [0, -470, 80], [-40, -350, 60]].map(c => `<ellipse cx="${c[0]}" cy="${c[1]}" rx="${c[2]}" ry="${c[2] * .55}" fill="${col || '#6a8a5a'}"/>`).join('') + `</g>`; }
function fence15(y, x0, x1, t, broken) { let g = ''; for (let x = x0; x < x1; x += 150) { const b = broken && x > broken[0] && x < broken[1]; g += `<rect x="${x}" y="${y - (b ? 40 : 110)}" width="14" height="${b ? 40 : 110}" fill="#6a5238" stroke="${INK}" stroke-width="3" transform="rotate(${b ? 30 : 0} ${x} ${y})"/>`; }
  return g + [0, 1, 2].map(i => broken ? `<path d="M${x0} ${y - 90 + i * 28} L${broken[0]} ${y - 90 + i * 28} Q${broken[0] + 40} ${y - 20 + i * 10} ${broken[0] + 60} ${y}" stroke="#8a8a86" stroke-width="2.5" fill="none"/><path d="M${broken[1]} ${y - 90 + i * 28} L${x1} ${y - 90 + i * 28}" stroke="#8a8a86" stroke-width="2.5"/>` : `<path d="M${x0} ${y - 90 + i * 28} L${x1} ${y - 90 + i * 28}" stroke="#8a8a86" stroke-width="2.5"/>`).join(''); }
function wheat15(t, y0, y1, n, seed, o) { o = o || {}; const r = rnd2(seed || 4); let g = '';
  for (let i = 0; i < n; i++) { const k = r(), y = lerp(y0, y1, k * k), x = r() * 1980 - 30, h = lerp(20, 150, k * k) * (o.h || 1), sw = Math.sin(t * 1.4 + x * .006) * h * .12;
    if (o.eaten && r() < o.eaten) { g += `<path d="M${x} ${y} l${-h * .15} ${-h * .2} M${x} ${y} l${h * .1} ${-h * .15}" stroke="#a8884a" stroke-width="${1 + k * 3}"/>`; continue; }
    const c = k > .6 ? '#e8b84a' : '#d8a840'; g += `<path d="M${x} ${y} Q${x + sw * .5} ${y - h * .6} ${x + sw} ${y - h}" stroke="#b8902e" stroke-width="${1 + k * 3}" fill="none"/>` + (k > .35 ? `<ellipse cx="${x + sw}" cy="${y - h - 6 * k}" rx="${2 + k * 5}" ry="${6 + k * 14}" fill="${c}" transform="rotate(${sw * .4} ${x + sw} ${y - h})"/>` : ''); }
  return g; }
function sky15(t, tod) { const S = { dawn: ['#3a4a7a', '#f0a868', '#f8d8a0'], day: ['#3a86c8', '#8ac0e0', '#f0e2c0'], dusk: ['#2a2a54', '#c8604a', '#f0b070'] }[tod || 'day'];
  return `<defs><linearGradient id="sk15${tod}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${S[0]}"/><stop offset=".6" stop-color="${S[1]}"/><stop offset="1" stop-color="${S[2]}"/></linearGradient></defs><rect width="1920" height="1080" fill="url(#sk15${tod})"/>` +
    (tod === 'dawn' ? `<circle cx="1500" cy="560" r="90" fill="#ffe0a0"/><circle cx="1500" cy="560" r="160" fill="#ffd080" opacity=".25"/>` : tod === 'day' ? `<circle cx="1620" cy="150" r="60" fill="#fff4d0"/><circle cx="1620" cy="150" r="120" fill="#fff0c0" opacity=".25"/>` : '') +
    cloudsB(t, 150, tod === 'dawn' ? '#f8c8a0' : '#ffffff', .55); }
// wheat farm backdrop. angle: sky (huge sky, tiny farm), wide (field to the horizon), detail (wheat close)
function farm15(t, lt, o) { o = o || {}; const a = o.angle || 'wide', tod = o.tod || 'day'; let g = sky15(t, tod);
  const hz = a === 'sky' ? 820 : a === 'detail' ? 420 : 600;
  g += `<path d="M-20 ${hz} Q480 ${hz - 18} 960 ${hz - 6} Q1440 ${hz + 8} 1940 ${hz - 12} L1940 1080 L-20 1080Z" fill="#c8a058"/>`;
  g += `<g opacity=".8">${gum15(160, hz + 4, .3)}${gum15(330, hz + 2, .22)}${gum15(1720, hz, .28)}${gum15(1830, hz + 4, .2, '#5a7a4a')}</g>`;
  g += birds13(t, a === 'sky' ? 6 : 3, a === 'sky' ? 260 : 160, 21);
  if (a !== 'detail') { g += windmill15(1260, hz + 20, a === 'sky' ? .35 : .6, t) + tank15(1380, hz + 22, a === 'sky' ? .3 : .5) + shed15(1560, hz + 26, a === 'sky' ? .35 : .6) + chimneySmoke(t, 1600, hz - 140);
    g += fence15(hz + 90, -20, 1940, t, o.broken); }
  g += `<rect y="${hz + 30}" width="1920" height="${1080 - hz}" fill="#d8b060" opacity=".35"/>`;
  g += wheat15(t, hz + 10, 1100, a === 'detail' ? 520 : 380, 9, { eaten: o.eaten, h: a === 'detail' ? 2.4 : 1 });
  if (tod === 'dawn') g += `<rect width="1920" height="1080" fill="#ff9a4a" opacity=".1"/>`;
  return g; }
// 1930s truck with a Lewis gun on the tray
function lewis15(x, y, s, ang, flash) { return `<g transform="translate(${x},${y}) rotate(${ang || 0}) scale(${s})" stroke="${INK}" stroke-width="5"><rect x="-40" y="-26" width="300" height="52" rx="22" fill="#4a4c4a"/>${[...Array(9)].map((_, i) => `<path d="M${-20 + i * 30} -26 L${-20 + i * 30} 26" stroke="#3a3c3a" stroke-width="4"/>`).join('')}` +
  `<rect x="250" y="-10" width="80" height="20" fill="#2a2c2a"/><path d="M-40 -10 L-150 0 L-170 40 L-120 40 L-60 18Z" fill="#7a5232"/><ellipse cx="60" cy="-46" rx="110" ry="22" fill="#5a5c5a"/><ellipse cx="60" cy="-52" rx="30" ry="8" fill="#3a3c3a"/>` +
  `<path d="M120 24 L80 130 M120 24 L170 130" stroke="#3a3c3a" stroke-width="8"/>` + (flash ? `<g transform="translate(345,0)"><path d="M0 0 L90 -30 L60 0 L110 10 L50 20 L80 60 L10 18Z" fill="#ffe070"/><path d="M0 0 L50 -12 L36 0 L56 8 L30 12Z" fill="#fff8d8"/></g>` : '') + `</g>`; }
function truck15(x, base, s, t, o) { o = o || {}; const b = o.move ? Math.sin(t * 9) * 3 : 0; let g = '';
  if (o.gunner) g += Q14('dig1', x - (o.flip ? -1 : 1) * 200 * s, base - 50 * s + b, s * .62, { flip: o.flip, expr: o.gExpr || 'determined' });
  g += `<g transform="translate(${x},${base + b}) scale(${(o.flip ? -1 : 1) * s},${s})" stroke="${INK}" stroke-width="6">`;
  g += `<ellipse cx="0" cy="8" rx="420" ry="26" fill="#000" opacity=".2" stroke="none"/>`;
  g += `<path d="M-380 -120 L60 -120 L60 -40 L-380 -40Z" fill="#6a5a3a"/>${[...Array(5)].map((_, i) => `<path d="M${-360 + i * 90} -120 L${-360 + i * 90} -40" stroke="#5a4a2e" stroke-width="5"/>`).join('')}`;
  g += `<path d="M60 -40 L60 -250 Q60 -270 90 -270 L220 -270 Q250 -270 260 -240 L290 -150 L400 -130 Q430 -124 430 -96 L430 -40Z" fill="#3a4a3a"/><path d="M110 -250 L210 -250 L236 -160 L110 -160Z" fill="#a8c0c8"/><rect x="400" y="-120" width="34" height="50" rx="6" fill="#c8c0a0"/>`;
  g += [-250, 320].map(cx => `<circle cx="${cx}" cy="-30" r="70" fill="#1a1a1a"/><circle cx="${cx}" cy="-30" r="34" fill="#6a6a66"/><path d="M${cx} -30 L${cx + Math.cos(t * (o.move ? 12 : 0)) * 30} ${-30 + Math.sin(t * (o.move ? 12 : 0)) * 30}" stroke="#2a2a2a" stroke-width="6"/>`).join('');
  g += `<path d="M180 -60 Q320 -80 420 -40" stroke="${INK}" stroke-width="5" fill="#2e3a2e"/></g>`;
  if (o.gun) g += lewis15(x + (o.flip ? 1 : -1) * 90 * s, base - 200 * s + b, s * .9, o.flip ? 180 : 0, o.flash);
  return g; }
function ammo15(x, base, s, n) { let g = ''; for (let i = 0; i < n; i++) { const xx = x + (i % 4) * 150 * s, yy = base - Math.floor(i / 4) * 80 * s;
  g += `<g transform="translate(${xx},${yy}) scale(${s})" stroke="${INK}" stroke-width="5"><rect x="-70" y="-76" width="140" height="76" fill="#5a6a3a"/><rect x="-70" y="-76" width="140" height="18" fill="#4a5a2e"/><text x="0" y="-22" text-anchor="middle" font-family="Arial Black,Arial" font-size="20" fill="#e8dcb0" stroke="none">.303</text></g>`; } return g; }
function dustKick15(lt, x, y, at) { const k = lt - (at || 0); if (k < 0 || k > 1.2) return ''; return [...Array(6)].map((_, i) => `<ellipse cx="${x + (i - 3) * 22 + k * (i - 3) * 30}" cy="${y - k * 50 - i * 4}" rx="${14 + k * 34}" ry="${10 + k * 18}" fill="#c8a878" opacity="${(1 - k / 1.2) * .7}"/>`).join(''); }
// montage icons
function icon15(kind, x, y, s, t) { const g0 = `<g transform="translate(${x},${y}) scale(${s})" stroke="${INK}" stroke-width="6">`; let g = '';
  if (kind === 'bucket') g = `<path d="M-90 -100 L90 -100 L70 100 L-70 100Z" fill="#8a5a32"/>${[-60, 0, 60].map(yy => `<path d="M-86 ${yy - 40} L86 ${yy - 40}" stroke="#4a4a4a" stroke-width="12"/>`).join('')}<path d="M-90 -100 Q0 -220 90 -100" fill="none" stroke="#4a4a4a" stroke-width="10"/>`;
  if (kind === 'pig') g = `<ellipse cx="0" cy="0" rx="150" ry="100" fill="#f0a0a8"/><circle cx="120" cy="-30" r="70" fill="#f0a0a8"/><ellipse cx="180" cy="-20" rx="26" ry="20" fill="#e08890"/><circle cx="174" cy="-22" r="5" fill="${INK}"/><circle cx="188" cy="-18" r="5" fill="${INK}"/><circle cx="130" cy="-56" r="8" fill="${INK}"/><path d="M80 -90 L110 -130 L130 -84Z" fill="#e08890"/>${[-90, -30, 40, 100].map(xx => `<rect x="${xx - 14}" y="80" width="28" height="60" fill="#f0a0a8"/>`).join('')}<path d="M-150 -10 q-40 -30 -20 -50 q20 -10 10 20" fill="none" stroke-width="6"/>`;
  if (kind === 'dog') g = `<ellipse cx="0" cy="0" rx="130" ry="70" fill="#c89a5a"/><circle cx="130" cy="-70" r="58" fill="#c89a5a"/><path d="M110 -120 L90 -40 L140 -90Z" fill="#8a5a2a"/><ellipse cx="186" cy="-58" rx="24" ry="18" fill="#c89a5a"/><circle cx="204" cy="-62" r="8" fill="${INK}"/><circle cx="140" cy="-84" r="7" fill="${INK}"/>${[-90, -40, 50, 100].map(xx => `<rect x="${xx - 13}" y="40" width="26" height="90" fill="#c89a5a"/>`).join('')}<path d="M-128 -20 Q-200 -${80 + Math.sin((t || 0) * 12) * 30} -180 -120" fill="none" stroke="#c89a5a" stroke-width="18"/>`;
  if (kind === 'ball') g = `<circle r="120" fill="#f8f8f2"/><path d="M0 -44 L42 -14 L26 36 L-26 36 L-42 -14Z" fill="#1a1a1a"/>${[0, 72, 144, 216, 288].map(a => `<path d="M${Math.cos((a - 90) * Math.PI / 180) * 50} ${Math.sin((a - 90) * Math.PI / 180) * 50} L${Math.cos((a - 90) * Math.PI / 180) * 116} ${Math.sin((a - 90) * Math.PI / 180) * 116}" stroke-width="5"/>`).join('')}`;
  if (kind === 'palace') g = `<rect x="-160" y="-120" width="320" height="200" fill="#f2ead8"/>${[...Array(5)].map((_, i) => `<rect x="${-140 + i * 60}" y="-90" width="34" height="50" fill="#5a4a3a"/>`).join('')}<path d="M-180 -120 L0 -200 L180 -120Z" fill="#b8302a"/><rect x="-4" y="-290" width="8" height="100" fill="#4a3a2a"/><path d="M4 -290 L90 -270 L4 -250Z" fill="#b8302a"/>`;
  if (kind === 'emu') return emu15(x, y + 140 * s, s * .9, t || 0, { blink: t });
  return g0 + g + `</g>`; }
