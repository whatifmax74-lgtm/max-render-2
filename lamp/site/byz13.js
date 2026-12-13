// EP13 Byzantine: cast, props, scenes (built on lib.js rig + ww1 HATS + ep11 text helpers)
const BEARD = (col) => `<path d="M-90 -6 Q-96 96 0 126 Q96 96 90 -6 Q76 52 34 64 Q0 72 -34 64 Q-76 52 -90 -6Z" fill="${col}"/><path d="M-30 34 Q2 24 34 34 Q20 30 2 32 Q-16 30 -30 34Z" fill="${col}"/>`;
Object.assign(HATS, {
  byzK: (o) => BEARD(o.beardCol || '#3a2a20') + `<path d="M-88 -58 L-84 -128 Q0 -160 84 -128 L88 -58 Q0 -78 -88 -58Z" fill="#d8a83a"/>` +
    `<path d="M-84 -100 Q0 -126 84 -100" stroke="#a87a1e" stroke-width="7" fill="none"/>` + [-56, -18, 18, 56].map((x, i) => `<circle cx="${x}" cy="${-96 - (Math.abs(x) < 30 ? 14 : 4)}" r="9" fill="${i % 2 ? '#2a7a5a' : '#b8302a'}"/>`).join('') +
    `<rect x="-7" y="-182" width="14" height="40" fill="#d8a83a"/><rect x="-20" y="-170" width="40" height="11" fill="#d8a83a"/>` +
    [-1, 1].map(sd => `<path d="M${sd * 86} -64 L${sd * 92} 20" stroke="#f2ead8" stroke-width="5" stroke-dasharray="2 9" stroke-linecap="round"/>`).join(''),
  bork: (o) => `<path d="M-84 -56 Q-92 -120 -40 -140 Q30 -170 70 -210 Q110 -250 150 -170 Q170 -110 130 -40 Q0 -76 -84 -56Z" fill="#f2ead8"/>` +
    `<path d="M-90 -44 Q0 -84 92 -44 L92 -62 Q0 -98 -90 -62Z" fill="#c8a040"/><path d="M-6 -78 L6 -78 L10 -120 L-10 -120Z" fill="#c8a040"/>`,
  byzHelm: (o) => `<path d="M-96 -40 Q-100 -134 0 -140 Q100 -134 96 -40 Q0 -64 -96 -40Z" fill="#9a9a96"/><path d="M-96 -40 L-104 30 L-76 34 L-74 -36Z M96 -40 L104 30 L76 34 L74 -36Z" fill="#7a5a3a"/>` +
    `<path d="M0 -140 Q-10 -178 30 -196 Q20 -170 40 -150" fill="${o.crest || '#b8302a'}"/><path d="M-70 -110 Q0 -128 70 -110" stroke="#c8c8c0" stroke-width="5" fill="none"/>`,
});
Object.assign(CAST, {
  emp: { hat: 'byzK', hairStyle: 'curly', beardCol: '#3a2c22', look: { sweater0: '#4a1e5a', sweater1: '#62287a', sweater2: '#7e3a96', trousers: '#2a1438', shoes: '#b8302a', shirt: '#d8a83a', hair: '#3a2c22', skin0: '#c49a74', skin1: '#e0b890', skin2: '#f0cca0' } },
  jan: { hat: 'bork', hairStyle: 'none', mustache: true, mustCol: '#2a1c14', look: { sweater0: '#1e3a6e', sweater1: '#2a4c8a', sweater2: '#3a62a8', trousers: '#9a2a22', shoes: '#c8a040', shirt: '#c8a040', skin0: '#b88e68', skin1: '#d4aa82', skin2: '#e4bc94' } },
  defB: { hat: 'byzHelm', hairStyle: 'none', beardCol: '#4a3426', look: { sweater0: '#6a2a22', sweater1: '#843830', sweater2: '#9e4a3e', trousers: '#4a3a2a', shoes: '#3a2a1a', shirt: '#9a9a96' } },
});
// armour / imperial overlay in the hero() frame (same frame as uni())
function arm13(kind, x, y, s, flip) {
  const T = `transform="translate(${x},${y}) scale(${(flip ? -1 : 1) * s},${s}) translate(0,-428)"`; let d = '';
  if (kind === 'emp') {
    d += [0, 1, 2, 3, 4].map(r => [...Array(7)].map((_, i) => `<path d="M${-60 + i * 20 - (r % 2) * 10} ${134 + r * 20} q10 16 20 0" fill="none" stroke="#a87a1e" stroke-width="3"/>`).join('')).join('');
    d += `<path d="M-58 100 L58 232 L40 244 L-70 116Z" fill="#d8a83a" stroke="${INK}" stroke-width="4"/>` + [0, 1, 2, 3].map(i => `<circle cx="${-40 + i * 28}" cy="${124 + i * 32}" r="6" fill="${i % 2 ? '#2a7a5a' : '#b8302a'}"/>`).join('');
    d += `<rect x="-66" y="230" width="132" height="16" fill="#a87a1e" stroke="${INK}" stroke-width="3"/>`;
  }
  if (kind === 'jan') d += `<path d="M-40 100 L-40 250 M40 100 L40 250" stroke="#c8a040" stroke-width="6"/><rect x="-66" y="226" width="132" height="18" fill="#c8a040" stroke="${INK}" stroke-width="3"/>`;
  if (kind === 'defB') d += [0, 1, 2, 3].map(r => `<path d="M-60 ${136 + r * 24} L60 ${136 + r * 24}" stroke="#c8c8c0" stroke-width="4" stroke-dasharray="14 6"/>`).join('') + `<rect x="-66" y="230" width="132" height="14" fill="#5a3a22" stroke="${INK}" stroke-width="3"/>`;
  return `<g ${T}>${d}</g>`; }
function cape13(x, y, s, flip, col) { const f = flip ? -1 : 1; return `<g transform="translate(${x},${y}) scale(${f * s},${s}) translate(0,-428)"><path d="M-74 96 Q-150 260 -120 430 L120 430 Q150 260 74 96Z" fill="${col || '#3a1446'}" stroke="${INK}" stroke-width="5"/><path d="M-60 110 Q-120 260 -96 420" stroke="#d8a83a" stroke-width="7" fill="none"/></g>`; }
function P13(who, x, y, s, o) { o = o || {}; const c = CAST[who] || {}; const ss = s * (c.s || 1);
  return (who === 'emp' ? cape13(x, y, ss, o.flip) : '') + person(who, x, y, s, Object.assign({ beardCol: c.beardCol }, o)) + arm13(who, x, y, ss, o.flip) + (o.sword ? sword13(x + (o.flip ? -1 : 1) * 70 * ss, y - 250 * ss, ss * 1.1, o.swAng || -30) : ''); }
function sword13(x, y, s, ang) { return `<g transform="translate(${x},${y}) rotate(${ang}) scale(${s})" stroke="${INK}" stroke-width="4"><rect x="-6" y="-250" width="12" height="230" fill="#d8dce0"/><rect x="-34" y="-24" width="68" height="12" fill="#c8a040"/><rect x="-7" y="-12" width="14" height="50" fill="#5a3a22"/></g>`; }
function spear13(x, y, s, ang) { return `<g transform="translate(${x},${y}) rotate(${ang}) scale(${s})" stroke="${INK}" stroke-width="4"><rect x="-4" y="-420" width="8" height="460" fill="#7a5a3a"/><path d="M-12 -420 L0 -470 L12 -420Z" fill="#d8dce0"/></g>`; }
// ---------- backdrops
function skyN(c0, c1, c2) { return `<defs><linearGradient id="skN" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c0}"/><stop offset=".6" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient></defs><rect width="1920" height="1080" fill="url(#skN)"/>`; }
function stars(n, seed) { let s = ''; for (let i = 0; i < n; i++) s += `<circle cx="${hash(i + seed) * 1920}" cy="${hash(i * 3 + seed) * 420}" r="${1 + hash(i * 7) * 2}" fill="#fff" opacity="${.3 + hash(i * 11) * .5}"/>`; return s; }
function tower13(x, base, w, h, col) { let g = `<rect x="${x}" y="${base - h}" width="${w}" height="${h}" fill="${col}"/>`;
  for (let i = 0; i < Math.floor(w / 30); i++) g += `<rect x="${x + i * 30 + 4}" y="${base - h - 24}" width="18" height="24" fill="${col}"/>`;
  g += `<rect x="${x + w / 2 - 9}" y="${base - h + 50}" width="18" height="34" rx="9" fill="#1a120c" opacity=".8"/>`;
  for (let r = 0; r < h / 40; r++) g += `<path d="M${x} ${base - h + r * 40} L${x + w} ${base - h + r * 40}" stroke="#000" stroke-width="2" opacity=".18"/>`;
  return `<g stroke="${INK}" stroke-width="5">${g}</g>`; }
function wall13(base, h, col, gap) { // long curtain wall with towers; gap=[x0,x1] broken section
  let g = '', x = -80; const W = 2100;
  g += `<path d="M-100 ${base} L${W} ${base} L${W} ${base - h} L-100 ${base - h}Z" fill="${col}" stroke="${INK}" stroke-width="5"/>`;
  for (let i = 0; i < 70; i++) g += `<rect x="${-90 + i * 32}" y="${base - h - 22}" width="20" height="22" fill="${col}" stroke="${INK}" stroke-width="4"/>`;
  for (let r = 1; r < h / 34; r++) g += `<path d="M-100 ${base - h + r * 34} L${W} ${base - h + r * 34}" stroke="#000" stroke-width="2" opacity=".15"/>`;
  g += `<path d="M-100 ${base - h + 40} L${W} ${base - h + 40}" stroke="#a8322a" stroke-width="10" opacity=".55"/>`; // brick band
  for (; x < W; x += 420) g += tower13(x, base, 130, h + 90, col);
  if (gap) g += `<path d="M${gap[0]} ${base - h - 30} L${gap[0] + 40} ${base - h * .3} L${(gap[0] + gap[1]) / 2} ${base - 20} L${gap[1] - 40} ${base - h * .4} L${gap[1]} ${base - h - 30} L${gap[1]} ${base + 4} L${gap[0]} ${base + 4}Z" fill="#1c140e"/>`;
  return g; }
function flash13(lt, t0, x, y, sc) { const k = prog(lt, t0, t0 + .35); if (k <= 0 || k >= 1) return ''; const r = (60 + 160 * k) * (sc || 1);
  let p = ''; for (let i = 0; i < 16; i++) { const a = i / 16 * Math.PI * 2, rr = i % 2 ? r * .45 : r; p += `${i ? 'L' : 'M'}${x + Math.cos(a) * rr} ${y + Math.sin(a) * rr}`; }
  return `<path d="${p}Z" fill="#fff6c8" opacity="${1 - k}"/><path d="${p}Z" transform="translate(${x},${y}) scale(.5) translate(${-x},${-y})" fill="#ffb040" opacity="${1 - k}"/>`; }
function blocks13(lt, t0, x0, x1, y, h, seed) { const r = rnd2(seed); let g = '';
  for (let i = 0; i < 26; i++) { const bx = lerp(x0, x1, r()), by = y - h + r() * h, k = Math.max(0, lt - t0 - r() * .3), vx = (r() - .5) * 260;
    const yy = Math.min(y + 40, by + 900 * k * k), xx = bx + vx * k; const sz = 22 + r() * 34;
    g += `<rect x="${xx}" y="${yy}" width="${sz}" height="${sz * .7}" fill="${r() > .5 ? '#7a6a58' : '#5e5244'}" stroke="${INK}" stroke-width="3" transform="rotate(${k * vx * .6} ${xx} ${yy})"/>`; }
  return g; }
function dust13(lt, t0, x, y, w) { const k = prog(lt, t0, t0 + 2.2); if (k <= 0) return ''; let g = '';
  for (let i = 0; i < 30; i++) { const cx = x + (hash(i) - .5) * w * (0.5 + k), cy = y - k * (40 + hash(i + 3) * 200) - hash(i + 9) * 60, rr = 14 + k * 40 + hash(i + 7) * 22;
    g += `<ellipse cx="${cx}" cy="${cy}" rx="${rr * 1.3}" ry="${rr}" fill="${i % 3 ? '#7a6a5a' : '#9a8a78'}" opacity="${(1 - k) * .6}"/>`; }
  return g; }
function fires13(t, base, xs) { return xs.map((x, i) => `<g>${[0, 1, 2].map(j => { const h = 120 + 50 * Math.sin(t * 9 + i * 3 + j * 2); return `<path d="M${x - 40 + j * 30} ${base} Q${x - 30 + j * 30} ${base - h * .6} ${x - 20 + j * 30 + 8 * Math.sin(t * 7 + j)} ${base - h} Q${x - 4 + j * 30} ${base - h * .5} ${x + j * 30} ${base}Z" fill="${j % 2 ? '#ffb040' : '#ff6a20'}"/>`; }).join('')}</g>`).join(''); }
const NGT13 = [['#2a3a7a', .3, 'soft-light'], ['#ff7a30', .08, 'screen']];
const DWN13 = [['#ff9a50', .22, 'soft-light']];
function siegeNight(t, lt, o) { o = o || {}; const brk = o.brk; // brk: time when the wall breaks
  return skyN('#0a0e22', '#2a2034', '#6a3a2a') + stars(60, 3) + `<circle cx="1560" cy="170" r="54" fill="#e8dcc0" opacity=".85"/>` +
    smoke(t, 600, 520, 420, 300, 2, '#2a2228') + smoke(t, 1400, 540, 380, 260, 5, '#2a2228') + fires13(t, 600, [380, 1180, 1660]) + `<rect x="0" y="380" width="1920" height="240" fill="#ff6a20" opacity=".12"/>` +
    `<g>${wall13(760, 300, '#4e4438', brk !== undefined && lt > brk ? [820, 1120] : null)}</g>` +
    (brk !== undefined ? blocks13(lt, brk, 820, 1120, 760, 300, 7) + dust13(lt, brk, 970, 740, 360) : '') +
    `<g>${[180, 520, 1360, 1720].map((x, i) => P13('defB', x, 466, .32, { expr: 'shout', flip: i > 1 }) + spear13(x + 30, 380, .32, 8)).join('')}</g>` +
    `<path d="M0 760 L1920 760 L1920 1080 L0 1080Z" fill="#2a2018"/><path d="M0 820 Q960 790 1920 820 L1920 860 Q960 830 0 860Z" fill="#1a1a2a" opacity=".8"/>` +
    sparks(t, 300, 300, 1400, 500, 26, 4) + (o.flashAt !== undefined ? flash13(lt, o.flashAt, 960, 560, 1.2) : ''); }
function breach13(t, lt) { const k = lt;
  return siegeNight(t, 9, { brk: 0 }) + `<rect width="1920" height="1080" fill="#000" opacity=".15"/>` +
    [[700, 1000, .62, 0], [1000, 990, .66, .3], [1260, 1010, .6, .15], [880, 1080, .78, .45], [1140, 1090, .8, .6]].map(([x, y, s, d], i) => {
      const xx = x + (i % 2 ? -1 : 1) * 40 * k, yy = y + 40 * k; return P13('jan', xx, yy, s, { pose: 'run', walk: .2 + d, expr: 'shout', flip: i % 2 === 1 }) + sword13(xx + (i % 2 ? -80 : 80) * s, yy - 330 * s, s * 1.1, i % 2 ? 30 : -30); }).join('') +
    `<path d="M0 1040 L1920 1040 L1920 1080 L0 1080Z" fill="#1a120c"/>` + dust13(lt + .6, 0, 960, 1000, 700); }
function empClose(t, lt, o) { o = o || {};
  return skyN('#120e22', '#4a2a2e', '#a4502a') + smoke(t, 400, 600, 500, 400, 9, '#3a2a2a') + fires13(t, 760, [260, 620, 1500]) +
    `<g filter="url(#b6)">${wall13(900, 260, '#5e5446')}</g>` + (o.ship ? `<g filter="url(#b3)">${ship13(1560, 760, .55, t)}</g>` : '') +
    P13('emp', o.x || 820, 1620, 2.3, { expr: o.ex || 'determined', headTilt: o.tilt || 0, blink: t, rim: 'right', rimColor: '#ffb070', sword: o.sword }) + sparks(t, 0, 200, 1920, 700, 18, 9); }
function ship13(x, y, s, t) { const b = Math.sin((t || 0) * 1.4) * 4; return `<g transform="translate(${x},${y + b}) scale(${s})" stroke="${INK}" stroke-width="5">` +
  `<path d="M-260 0 Q-200 90 0 96 Q200 90 280 -10 L220 -6 Q0 20 -220 -4Z" fill="#5a3a22"/><rect x="-8" y="-430" width="16" height="430" fill="#4a2e1a"/><rect x="150" y="-300" width="12" height="300" fill="#4a2e1a"/>` +
  `<path d="M-180 -400 Q0 -360 180 -400 L170 -120 Q0 -90 -170 -120Z" fill="#e8dcc0"/><path d="M-10 -380 L10 -380 L10 -140 L-10 -140Z" fill="#b8302a" opacity=".8"/><path d="M160 -280 L270 -120 L160 -110Z" fill="#e8dcc0"/></g>`; }
function harbor13(t, lt) { let w = '';
  for (let i = 0; i < 14; i++) w += `<path d="M${(i * 160 + t * 20) % 2100 - 100} ${880 + (i % 4) * 46} q30 -10 60 0" stroke="#e8c890" stroke-width="3" fill="none" opacity=".45"/>`;
  return skyN('#0e1028', '#3a2438', '#8a4a2a') + stars(40, 8) + `<g filter="url(#b3)">${skyline13(560, '#2a2026')}</g>` + fires13(t, 560, [300, 900, 1500]) +
    `<rect x="0" y="700" width="1920" height="380" fill="#1a2238"/>` + `<rect x="0" y="700" width="1920" height="380" fill="#ff7a30" opacity=".08"/>` + w +
    ship13(520, 820, .62, t) + ship13(1180, 790, .5, t + 1) + ship13(1640, 840, .7, t + 2); }
function skyline13(base, col) { // Hagia Sophia + city, no minarets before 1453
  return `<g fill="${col}" stroke="${INK}" stroke-width="4"><rect x="0" y="${base - 120}" width="1920" height="300"/>` +
  `<path d="M760 ${base - 120} L760 ${base - 260} Q900 ${base - 470} 1040 ${base - 260} L1040 ${base - 120}Z"/><path d="M640 ${base - 120} Q700 ${base - 290} 780 ${base - 230}"/><path d="M1020 ${base - 230} Q1100 ${base - 290} 1160 ${base - 120}"/>` +
  [...Array(14)].map((_, i) => `<rect x="${i * 140 - 20}" y="${base - 170 - (i * 37 % 80)}" width="${100}" height="${200}"/>`).join('') + `</g>`; }
function timeline13(t, lt) { const k = E(prog(lt, .3, 2.2));
  return `<rect width="1920" height="1080" fill="#d8c49a"/><rect width="1920" height="1080" fill="#7a5a2a" opacity=".12"/>` +
    // Rome: broken column, dark
    `<g stroke="${INK}" stroke-width="6" opacity="${lerp(1, .55, k)}"><rect x="300" y="460" width="120" height="360" fill="#b8ae9a"/><path d="M300 460 L330 420 L360 450 L390 410 L420 460Z" fill="#b8ae9a"/><rect x="270" y="820" width="180" height="40" fill="#a89e8a"/>${rubble(250, 900, 260, 60, 4, '#a89e8a')}</g>` +
    `<text x="360" y="300" text-anchor="middle" font-family="Georgia,serif" font-weight="bold" font-size="64" fill="${INK}">ROME</text><text x="360" y="380" text-anchor="middle" font-family="Georgia,serif" font-size="56" fill="#8a2a1e">FALLS 476</text>` +
    // Constantinople: glowing
    `<g opacity="${prog(lt, .6, 1.2)}"><circle cx="1500" cy="640" r="${260 + 20 * Math.sin(t * 2)}" fill="#ffd27a" opacity=".35"/>${skyline13b(1500, 860)}</g>` +
    `<text x="1500" y="300" text-anchor="middle" font-family="Georgia,serif" font-weight="bold" font-size="60" fill="${INK}" opacity="${prog(lt, .6, 1)}">CONSTANTINOPLE</text><text x="1500" y="380" text-anchor="middle" font-family="Georgia,serif" font-size="56" fill="#5a2a7a" opacity="${prog(lt, .6, 1)}">STANDS UNTIL 1453</text>` +
    `<path d="M520 700 L${lerp(520, 1180, k)} 700" stroke="#5a2a7a" stroke-width="14" stroke-linecap="round"/>${k > .95 ? `<path d="M1170 670 L1220 700 L1170 730Z" fill="#5a2a7a"/>` : ''}` +
    `<text x="850" y="660" text-anchor="middle" font-family="Georgia,serif" font-weight="bold" font-size="52" fill="#5a2a7a" opacity="${prog(lt, 1.6, 2.1)}">977 MORE YEARS</text>`; }
function skyline13b(cx, base) { return `<g stroke="${INK}" stroke-width="6" fill="#c89a5a"><rect x="${cx - 260}" y="${base - 120}" width="520" height="120"/><path d="M${cx - 150} ${base - 120} L${cx - 150} ${base - 200} Q${cx} ${base - 400} ${cx + 150} ${base - 200} L${cx + 150} ${base - 120}Z" fill="#d8aa62"/><path d="M${cx - 250} ${base - 120} Q${cx - 200} ${base - 240} ${cx - 140} ${base - 190}"/><path d="M${cx + 140} ${base - 190} Q${cx + 200} ${base - 240} ${cx + 250} ${base - 120}"/><rect x="${cx - 6}" y="${base - 440}" width="12" height="50" fill="#d8a83a"/><rect x="${cx - 22}" y="${base - 425}" width="44" height="10" fill="#d8a83a"/>${[...Array(9)].map((_, i) => `<rect x="${cx - 120 + i * 28}" y="${base - 230 + Math.abs(i - 4) * 8}" width="10" height="22" fill="#3a2a1a"/>`).join('')}</g>`; }
function dawnCity(t, lt) { return skyN('#3a2a3a', '#c86a3a', '#f0b070') + `<circle cx="960" cy="640" r="120" fill="#ffd890" opacity=".7"/>` + smoke(t, 500, 640, 600, 420, 11, '#4a3a3a') + smoke(t, 1400, 620, 560, 380, 13, '#4a3a3a') +
  skyline13(820, '#3a2a2a') + fires13(t, 700, [200, 560, 1300, 1720]) + `<rect x="0" y="820" width="1920" height="260" fill="#2a1e1a"/>`; }
