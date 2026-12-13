// EP11 West vs East Germany — Cold War look (1945-1990). Same round-head rig, new wardrobe, new grade, new type.
const TYPE = "'Courier 10 Pitch','Courier New',monospace";
// ---------- hats & 1960s hair (drawn as HATS entries so they sit above the face)
Object.assign(HATS, {
  m56: () => `<path d="M-88 -60 Q-86 -140 0 -142 Q86 -140 88 -60 L116 -12 Q112 -2 96 -8 L82 -36 Q0 -52 -82 -36 L-96 -8 Q-112 -2 -116 -12Z" fill="#58604d"/><path d="M-82 -36 Q0 -52 82 -36 L88 -60 Q0 -76 -88 -60Z" fill="#4a5141"/><path d="M-56 -86 Q-44 -126 6 -130" stroke="#8a927a" stroke-width="7" fill="none" opacity=".55"/><circle cx="-70" cy="-62" r="6" fill="#3e4436"/><circle cx="70" cy="-62" r="6" fill="#3e4436"/>`,
  fedora: (o) => `<ellipse cx="0" cy="-70" rx="132" ry="20" fill="${o.hatCol || '#3e3a36'}"/><path d="M-72 -72 Q-78 -140 -32 -148 Q0 -132 32 -148 Q78 -140 72 -72Z" fill="${o.hatCol || '#3e3a36'}"/><rect x="-73" y="-96" width="146" height="18" fill="#1e1a18"/><path d="M-20 -140 Q0 -126 20 -140" stroke="#1e1a18" stroke-width="4" fill="none"/>`,
  trilby: (o) => `<path d="M-108 -64 Q0 -86 108 -64 Q110 -54 96 -56 Q0 -72 -96 -56 Q-110 -54 -108 -64Z" fill="${o.hatCol || '#6a5a44'}"/><path d="M-66 -66 Q-70 -130 -24 -136 Q0 -122 24 -136 Q70 -130 66 -66Z" fill="${o.hatCol || '#6a5a44'}"/><rect x="-67" y="-86" width="134" height="14" fill="#2a2018"/>`,
  pilotka: () => `<path d="M-94 -62 Q-84 -122 0 -118 Q84 -122 94 -62 Q0 -86 -94 -62Z" fill="#8a7e52"/><path d="M-94 -62 Q0 -86 94 -62 L90 -54 Q0 -76 -90 -54Z" fill="#6e6440"/><path d="M-44 -98 l5 12 13 0 -10 8 4 13 -12 -8 -12 8 4 -13 -10 -8 13 0Z" fill="#c8302a" stroke-width="2"/>`,
  sovcap: () => `<path d="M-96 -64 Q-100 -118 0 -124 Q100 -118 96 -64Z" fill="#7a7048"/><rect x="-96" y="-76" width="192" height="16" fill="#9a2a22"/><path d="M-50 -64 Q20 -72 104 -58 Q90 -40 30 -46 Q-20 -48 -50 -64Z" fill="#1a1a14"/><circle cx="0" cy="-86" r="10" fill="#c8302a"/>`,
  sidepart: (o, L) => `<path d="M-94 -14 Q-106 -98 -14 -108 Q84 -112 98 -28 Q92 -62 46 -74 L-30 -80 Q-78 -66 -94 -14Z" fill="${L.hair}"/><path d="M-30 -80 Q-36 -96 -26 -106" stroke="#fff" stroke-width="3" fill="none" opacity=".25"/>`,
  quiff: (o, L) => `<path d="M-94 -10 Q-104 -92 -40 -112 Q10 -140 70 -118 Q104 -96 98 -24 Q84 -66 30 -76 Q-40 -82 -94 -10Z" fill="${L.hair}"/>`,
  greyback: (o, L) => `<path d="M-97 -6 Q-100 -60 -60 -84 L-50 -70 Q-84 -40 -86 6Z" fill="${L.hair}"/><path d="M97 -6 Q100 -60 60 -84 L50 -70 Q84 -40 86 6Z" fill="${L.hair}"/><path d="M-50 -88 Q0 -104 50 -88 Q0 -96 -50 -88Z" fill="${L.hair}"/>`,
  bouffant: (o, L) => `<path d="M-104 30 Q-126 -134 0 -146 Q126 -134 104 30 Q100 -40 62 -66 Q0 -82 -62 -66 Q-100 -40 -104 30Z" fill="${L.hair}"/><path d="M-104 30 Q-118 44 -96 52 M104 30 Q118 44 96 52" stroke="${L.hair}" stroke-width="16" fill="none" stroke-linecap="round"/><path d="M-60 -110 Q0 -132 60 -110" stroke="#fff" stroke-width="5" fill="none" opacity=".2"/>`,
  scarf: (o) => `<path d="M-104 6 Q-114 -118 0 -122 Q114 -118 104 6 Q66 -62 0 -64 Q-66 -62 -104 6Z" fill="${o.scarfCol || '#5a6a8a'}"/><path d="M-104 6 Q-90 70 -30 92 L30 92 Q90 70 104 6" stroke="${o.scarfCol || '#5a6a8a'}" stroke-width="18" fill="none"/><path d="M-70 -90 Q0 -110 70 -90" stroke="#fff" stroke-width="4" fill="none" opacity=".25"/>`,
});
const CL = (c0, c1, c2, tr, sh, shirt, hair) => ({ sweater0: c0, sweater1: c1, sweater2: c2, trousers: tr, shoes: sh || '#1a1612', shirt: shirt || '#e6e0d0', hair: hair || '#3a2618' });
Object.assign(CAST, {
  guard: { hat: 'm56', hairStyle: 'none', look: CL('#5e6352', '#71765f', '#868b72', '#5e6352', '#141210', '#71765f'), uni11: 'gdr' },
  vopo: { hat: 'm56', hairStyle: 'none', look: CL('#5a5f4e', '#6c715a', '#80856c', '#5a5f4e', '#141210', '#6c715a'), uni11: 'gdr' },
  sov: { hat: 'pilotka', hairStyle: 'none', look: CL('#7a7048', '#8e8456', '#a29866', '#5e5a40', '#1a1410', '#8e8456'), uni11: 'sov' },
  sovOff: { hat: 'sovcap', hairStyle: 'none', mustache: true, mustCol: '#4a3420', look: CL('#7a7048', '#8e8456', '#a29866', '#3a3a52', '#1a1410', '#8e8456'), uni11: 'sov', glasses: 0 },
  wMan: { hat: 'fedora', hairStyle: 'none', look: CL('#4a4e58', '#5c6070', '#707688', '#3a3c44'), uni11: 'coat' },
  wMan2: { hat: 'trilby', hairStyle: 'none', look: CL('#7a6448', '#8e785a', '#a48c6c', '#4a4038'), uni11: 'coat' },
  wYoung: { hat: 'quiff', hairStyle: 'none', look: CL('#2a2a30', '#36363e', '#46464e', '#2e3446', '#111', '#2a2a30'), uni11: 'turtle' },
  wSuit: { hat: 'sidepart', hairStyle: 'none', look: CL('#3a4050', '#4a5062', '#5e6476', '#3a4050'), uni11: 'suit' },
  wWoman: { dress: true, hat: 'bouffant', hairStyle: 'none', look: CL('#a83a3a', '#c04a46', '#d86058', '#c04a46', '#2a1a14', '#f2ece0', '#5a3420'), uni11: 'acoat' },
  wWoman2: { dress: true, hat: 'scarf', scarfCol: '#d8b84a', hairStyle: 'none', look: CL('#4a6a7a', '#5a7e8e', '#7096a4', '#5a7e8e', '#2a1a14'), uni11: 'acoat' },
  eWorker: { hat: 'flatcap', capCol: '#4a4a44', hairStyle: 'none', look: CL('#3e4652', '#4c5462', '#5e6676', '#3a3e48', '#1a1612', '#c8c2b0'), uni11: 'work' },
  eMan: { hat: 'sidepart', hairStyle: 'none', look: CL('#6a6a5e', '#7c7c6e', '#929282', '#4a4a44', '#1a1612', '#d8d2c0', '#4a3420'), uni11: 'jacket60' },
  eWoman: { dress: true, hat: 'bouffant', hairStyle: 'none', look: CL('#6a7a5a', '#7c8c6a', '#92a27e', '#7c8c6a', '#2a1a14', '#f2ece0', '#8a5a2a'), uni11: 'acoat' },
  eTeen: { hat: 'quiff', hairStyle: 'none', look: CL('#8a3a2a', '#9e4a36', '#b45e46', '#2e3a5a', '#111', '#e0dac8', '#6a4420'), uni11: 'turtle' },
  wMom: { dress: true, hat: 'scarf', scarfCol: '#8a3a3a', hairStyle: 'none', look: CL('#6a5a4a', '#7c6a58', '#927e6a', '#7c6a58', '#2a1a14'), uni11: 'acoat' },
});
// ---------- 1960s / Cold War wardrobe overlays (local rig coords)
function uni11(kind, x, y, s, o) {
  const T = `transform="translate(${x},${y}) scale(${(o.flip ? -1 : 1) * s},${s}) translate(0,-428)"`;
  const run = o.pose === 'run' || o.pose === 'walk' || o.pose === 'sit'; let d = '';
  const boots = c => run ? '' : [-22, 22].map(sx => `<path d="M${sx - 27} 332 L${sx - 28} 412 L${sx + 23} 412 L${sx + 25} 332Z" fill="${c}"/><path d="M${sx - 27} 340 L${sx + 25} 340" stroke="#3a3a36" stroke-width="3" opacity=".7"/>`).join('');
  if (kind === 'gdr') {
    d += boots('#16140f');
    d += `<path d="M-38 92 L-8 104 L-12 128 L-42 118Z M38 92 L8 104 L12 128 L42 118Z" fill="#2f5a3a"/><path d="M-30 104 L-18 108 M30 104 L18 108" stroke="#d8d4c0" stroke-width="3"/>`;
    d += `<path d="M-74 104 L-44 98 L-42 112 L-72 118Z M74 104 L44 98 L42 112 L72 118Z" fill="#4a5040"/>`;
    d += [-1, 1].map(sd => `<rect x="${sd > 0 ? 12 : -50}" y="146" width="38" height="36" rx="3" fill="none" stroke-width="3" opacity=".8"/><path d="M${sd > 0 ? 10 : -52} 146 L${sd > 0 ? 52 : -10} 146 L${sd > 0 ? 48 : -14} 160 L${sd > 0 ? 14 : -48} 160Z" fill="#666b58"/>`).join('');
    d += [132, 172, 212].map(yy => `<circle cx="0" cy="${yy}" r="5" fill="#a8ac98" stroke-width="2"/>`).join('');
    d += `<rect x="-68" y="228" width="136" height="18" fill="#2a2016"/><rect x="-14" y="226" width="28" height="22" rx="3" fill="#b8bcb0" stroke-width="2"/><path d="M-60 104 L54 232" stroke="#3a2c1e" stroke-width="9" opacity=".95"/>`;
  }
  if (kind === 'sov') {
    d += boots('#1e1610');
    d += `<path d="M-30 92 Q0 104 30 92 L30 112 Q0 122 -30 112Z" fill="#7a7048"/><path d="M0 112 L0 200" stroke-width="3" opacity=".6"/>` + [128, 158, 188].map(yy => `<circle cx="0" cy="${yy}" r="4.5" fill="#c8a040" stroke-width="2"/>`).join('');
    d += `<path d="M-74 104 L-44 98 L-42 112 L-72 118Z M74 104 L44 98 L42 112 L72 118Z" fill="#9a2a22"/>`;
    d += `<rect x="-70" y="224" width="140" height="18" fill="#5a3a1e"/><rect x="-14" y="222" width="28" height="22" fill="#c8a040" stroke-width="2"/><path d="M-5 228 l5 4 5 -4 -2 6 4 4 -6 0 -1 6 -1 -6 -6 0 4 -4Z" fill="#9a2a22" stroke="none"/>`;
    d += `<path d="M-60 104 L60 236" stroke="#5a3a1e" stroke-width="7" opacity=".8"/>`;
  }
  if (kind === 'coat') {
    const c = o.coat || CAST[o.who]?.look?.sweater1 || '#5c6070', cd = o.coatD || CAST[o.who]?.look?.sweater0 || '#4a4e58';
    d += `<path d="M-72 104 Q-84 220 -88 ${run ? 300 : 352} L88 ${run ? 300 : 352} Q84 220 72 104 Q0 82 -72 104Z" fill="${c}"/><path d="M0 190 L0 ${run ? 300 : 352}" stroke-width="3"/>`;
    d += `<path d="M-36 94 L-8 196 L-30 182 L-62 118 L-56 100Z M36 94 L8 196 L30 182 L62 118 L56 100Z" fill="${cd}"/><path d="M-8 100 L8 100 L6 186 L0 196 L-6 186Z" fill="#7a2a26"/>`;
    d += `<rect x="-80" y="232" width="160" height="16" fill="${cd}"/><rect x="-12" y="230" width="24" height="20" fill="none" stroke-width="3"/>` + [206, 268, 316].map(yy => `<circle cx="16" cy="${yy}" r="5" fill="#1a1612" stroke="none"/>`).join('');
    d += `<path d="M-60 280 L-28 280 M28 280 L60 280" stroke-width="3" opacity=".7"/>`;
  }
  if (kind === 'suit' || kind === 'jacket60') {
    const cd = CAST[o.who]?.look?.sweater0 || '#333';
    d += `<path d="M-30 94 L-6 176 L-24 168 L-50 112Z M30 94 L6 176 L24 168 L50 112Z" fill="${cd}"/>`;
    d += kind === 'suit' ? `<path d="M-5 100 L5 100 L7 196 L0 208 L-7 196Z" fill="#1a1a22"/><path d="M28 140 l18 -4 l0 10Z" fill="#f2ece0" stroke-width="2"/>` : `<path d="M-8 100 L8 100 L0 118Z" fill="#7a5a3a"/>`;
    d += [196, 232].map(yy => `<circle cx="10" cy="${yy}" r="5" fill="#111" stroke="none"/>`).join('') + `<path d="M24 210 L54 206" stroke-width="3" opacity=".7"/>`;
  }
  if (kind === 'turtle') d += `<path d="M-38 88 Q0 108 38 88 L38 114 Q0 132 -38 114Z" fill="${CAST[o.who]?.look?.sweater1 || '#333'}"/>` + [-24, -8, 8, 24].map(xx => `<path d="M${xx} ${96 + Math.abs(xx) * .1} L${xx} ${120 - Math.abs(xx) * .1}" stroke-width="2" opacity=".5"/>`).join('');
  if (kind === 'work') d += `<path d="M-30 95 L-8 150 L-34 146Z M30 95 L8 150 L34 146Z" fill="#2e3440"/>` + [-1, 1].map(sd => `<rect x="${sd > 0 ? 14 : -50}" y="170" width="36" height="30" fill="none" stroke-width="3" opacity=".7"/>`).join('') + [160, 200, 240].map(yy => `<circle cx="0" cy="${yy}" r="4.5" fill="#222" stroke="none"/>`).join('');
  if (kind === 'acoat') { const cd = CAST[o.who]?.look?.sweater0 || '#333';
    d += `<path d="M-40 92 Q-20 112 0 104 Q20 112 40 92 L44 116 Q0 134 -44 116Z" fill="${cd}"/>` + [146, 190, 234].map(yy => `<circle cx="0" cy="${yy}" r="6" fill="#f2ece0" stroke-width="2"/>`).join('') + `<rect x="-72" y="196" width="144" height="12" fill="${cd}"/>`; }
  return `<g ${T} stroke="${INK}" stroke-width="4" stroke-linejoin="round">${d}</g>`;
}
function P11(who, x, y, s, o) { o = Object.assign({ who }, o || {}); const c = CAST[who] || {}; const ss = s * (c.s || 1);
  let g = person(who, x, y, s, Object.assign({}, c.scarfCol ? { scarfCol: c.scarfCol } : {}, o)) + (c.uni11 ? uni11(c.uni11, x, y, ss, o) : '');
  if (o.glasses || c.glasses) g += `<g transform="translate(${x},${y}) scale(${(o.flip ? -1 : 1) * ss},${ss}) translate(0,-428) rotate(${o.headTilt || 0} 0 60)" stroke="${INK}" stroke-width="5" fill="none"><rect x="-48" y="-14" width="42" height="30" rx="10"/><rect x="8" y="-14" width="42" height="30" rx="10"/><path d="M-6 -2 L8 -2"/></g>`;
  if (o.cig) { const hx = x + 30 * ss * (o.flip ? -1 : 1), hy = y + (-428 + 44) * ss; g += `<g stroke="${INK}" stroke-width="${2 * ss}"><rect x="${hx - (o.flip ? 46 * ss : 0)}" y="${hy - 5 * ss}" width="${46 * ss}" height="${10 * ss}" fill="#f2ece0"/><rect x="${o.flip ? hx - 46 * ss : hx + 38 * ss}" y="${hy - 5 * ss}" width="${8 * ss}" height="${10 * ss}" fill="#e85a2a" stroke="none"/></g>` + cigSmoke(o.cigT || 0, hx + (o.flip ? -46 : 46) * ss, hy - 8 * ss, ss); }
  return g; }
function cigSmoke(t, x, y, s) { return `<g fill="none" stroke="#e8ecf0" stroke-linecap="round" opacity=".55">${[0, 1, 2].map(i => { const k = ((t * .4 + i / 3) % 1); return `<path d="M${x} ${y - k * 160 * s} q${14 * s} ${-20 * s} 0 ${-40 * s} q${-14 * s} ${-20 * s} 0 ${-40 * s}" stroke-width="${(6 - k * 3) * s}" opacity="${1 - k}"/>`; }).join('')}</g>`; }
// ---------- props
function ppsh(x, y, s, ang) { return `<g transform="translate(${x},${y}) rotate(${ang}) scale(${s})" stroke="${INK}" stroke-width="4"><path d="M-160 -10 L-60 -16 L-40 10 L-150 26 Q-170 10 -160 -10Z" fill="#6a4426"/><rect x="-60" y="-20" width="150" height="30" rx="4" fill="#2e2e30"/><rect x="90" y="-14" width="110" height="20" fill="#3a3a3e"/>${[0, 1, 2, 3, 4].map(i => `<ellipse cx="${104 + i * 20}" cy="-4" rx="5" ry="4" fill="#111"/>`).join('')}<rect x="200" y="-8" width="40" height="8" fill="#222"/><circle cx="20" cy="30" r="34" fill="#2a2a2c"/><circle cx="20" cy="30" r="14" fill="#3a3a3e"/></g>`; }
function wireCoil(x0, x1, y, s, col) { col = col || '#3a3a38'; let g = `<g stroke="${col}" fill="none" stroke-width="${3 * s}">`;
  for (let x = x0; x < x1; x += 34 * s) g += `<ellipse cx="${x}" cy="${y - 50 * s}" rx="${44 * s}" ry="${54 * s}" transform="rotate(-18 ${x} ${y - 50 * s})"/>`;
  for (let x = x0; x < x1; x += 22 * s) { const yy = y - 50 * s + Math.sin(x * .37) * 46 * s; g += `<path d="M${x - 5 * s} ${yy - 5 * s} l${10 * s} ${10 * s} M${x + 5 * s} ${yy - 5 * s} l${-10 * s} ${10 * s}" stroke-width="${2.5 * s}"/>`; }
  for (let x = x0 + 60 * s; x < x1; x += 420 * s) g += `<path d="M${x - 40 * s} ${y} L${x + 40 * s} ${y - 110 * s} M${x + 40 * s} ${y} L${x - 40 * s} ${y - 110 * s}" stroke="#5a4630" stroke-width="${9 * s}"/>`;
  return g + `</g>`; }
function sectorSign(x, y, s) { return `<g transform="translate(${x},${y}) scale(${s})" stroke="${INK}" stroke-width="4"><rect x="-8" y="0" width="16" height="260" fill="#3a3a3a"/><rect x="-230" y="-150" width="460" height="160" fill="#f2efe4"/><g font-family="Poppins" font-weight="700" fill="#1a1a1a" stroke="none" text-anchor="middle"><text y="-110" font-size="24">ACHTUNG!</text><text y="-78" font-size="20">SIE VERLASSEN DEN</text><text y="-52" font-size="20">FRANZÖSISCHEN SEKTOR</text><text y="-18" font-size="18" fill="#2a3a7a">VOUS SORTEZ DU SECTEUR FRANÇAIS</text></g></g>`; }
function eastFacade(x, w, h, base, col, seed, o) { o = o || {}; const r = rnd2(seed); let s = `<g stroke="${INK}" stroke-width="4"><rect x="${x}" y="${base - h}" width="${w}" height="${h}" fill="${col}"/><rect x="${x - 10}" y="${base - h - 26}" width="${w + 20}" height="30" fill="#7e7a70"/>`;
  const cols = Math.floor(w / 110), rows = Math.floor((h - 160) / 130);
  for (let c = 0; c < cols; c++) for (let rr = 0; rr < rows; rr++) { const wx = x + 40 + c * (w - 60) / cols, wy = base - h + 50 + rr * 130, bricked = o.bricked && rr === rows - 1;
    s += `<rect x="${wx}" y="${wy}" width="56" height="84" fill="${bricked ? '#9a8a7a' : (r() < .15 ? '#d8c890' : '#3e4650')}"/>` + (bricked ? [...Array(5)].map((_, k) => `<line x1="${wx}" y1="${wy + 16 * k + 8}" x2="${wx + 56}" y2="${wy + 16 * k + 8}" stroke-width="2" opacity=".6"/>`).join('') : `<path d="M${wx + 28} ${wy} L${wx + 28} ${wy + 84} M${wx} ${wy + 34} L${wx + 56} ${wy + 34}" stroke-width="3" stroke="#6a6a6a"/>`) + `<rect x="${wx - 6}" y="${wy + 84}" width="68" height="8" fill="#8a867a"/>`; }
  s += `</g><g fill="#5a564c" opacity=".55">` + [...Array(18)].map(() => `<circle cx="${x + r() * w}" cy="${base - h + 40 + r() * (h - 80)}" r="${2 + r() * 5}"/>`).join('') + [...Array(4)].map(() => `<path d="M${x + r() * w} ${base - h + 60 + r() * (h - 200)} q30 -20 70 0 q20 30 -10 50 q-40 10 -60 -50Z" fill="#a8a294"/>`).join('') + `</g>`;
  return s; }
function westFacade(x, w, h, base, col, seed, sign, o) { o = o || {}; const r = rnd2(seed); let s = `<g stroke="${INK}" stroke-width="4"><rect x="${x}" y="${base - h}" width="${w}" height="${h}" fill="${col}"/><rect x="${x - 10}" y="${base - h - 22}" width="${w + 20}" height="26" fill="#b8a888"/>`;
  const cols = Math.floor(w / 110), rows = Math.floor((h - 260) / 120);
  for (let c = 0; c < cols; c++) for (let rr = 0; rr < rows; rr++) { const wx = x + 40 + c * (w - 60) / cols, wy = base - h + 50 + rr * 120; s += `<rect x="${wx}" y="${wy}" width="56" height="80" fill="${r() < .35 ? '#ffd88a' : '#4a5a6a'}"/><rect x="${wx - 6}" y="${wy + 80}" width="68" height="8" fill="#e8dcc0"/>`; }
  s += `<rect x="${x}" y="${base - 200}" width="${w}" height="200" fill="#3a2e28"/><rect x="${x + 20}" y="${base - 180}" width="${w - 40}" height="150" fill="#ffe0a0" opacity=".85"/>`;
  s += [...Array(Math.floor(w / 60))].map((_, i) => `<path d="M${x + i * 60} ${base - 230} L${x + i * 60 + 60} ${base - 230} L${x + i * 60 + 54} ${base - 190} L${x + i * 60 + 6} ${base - 190}Z" fill="${i % 2 ? '#f2ece0' : (o.awn || '#2a6a5a')}"/>`).join('');
  if (sign) s += `<rect x="${x + w / 2 - sign.length * 16 - 20}" y="${base - h + h * .55}" width="${sign.length * 32 + 40}" height="64" rx="8" fill="#1a1a22"/><text x="${x + w / 2}" y="${base - h + h * .55 + 47}" text-anchor="middle" font-family="Poppins" font-weight="700" font-size="44" letter-spacing="4" fill="${o.neon || '#ff5a8a'}" stroke="none">${sign}</text>`;
  return s + `</g>` + (sign ? `<text x="${x + w / 2}" y="${base - h + h * .55 + 47}" text-anchor="middle" font-family="Poppins" font-weight="700" font-size="44" letter-spacing="4" fill="${o.neon || '#ff5a8a'}" opacity=".5" filter="url(#b6)">${sign}</text>` : ''); }
function plattenbau(x, w, h, base, col, seed) { const r = rnd2(seed); let s = `<g stroke="${INK}" stroke-width="4"><rect x="${x}" y="${base - h}" width="${w}" height="${h}" fill="${col}"/>`;
  const cols = Math.floor(w / 90), rows = Math.floor(h / 70);
  for (let rr = 0; rr < rows; rr++) { s += `<line x1="${x}" y1="${base - h + rr * 70}" x2="${x + w}" y2="${base - h + rr * 70}" stroke-width="2" opacity=".5"/>`; for (let c = 0; c < cols; c++) { const wx = x + 18 + c * 90, wy = base - h + 14 + rr * 70; s += `<rect x="${wx}" y="${wy}" width="50" height="38" fill="${r() < .2 ? '#e8d890' : '#5a6672'}" stroke-width="3"/>` + (c % 3 === 1 ? `<rect x="${wx - 8}" y="${wy + 36}" width="66" height="14" fill="${['#c86a3a', '#e8d8b0', '#7a9a6a'][rr % 3]}" stroke-width="3"/>` : ''); } }
  return s + `</g>`; }
function trabant(x, y, s, col, o) { o = o || {}; col = col || '#9ec4c8'; return `<g transform="translate(${x},${y}) scale(${(o.flip ? -1 : 1) * s},${s})" stroke="${INK}" stroke-width="5" stroke-linejoin="round">
  <ellipse cx="0" cy="8" rx="360" ry="22" fill="#000" opacity=".3" stroke="none"/>
  <path d="M-330 -20 L-334 -110 Q-330 -130 -290 -134 L-180 -140 L-120 -236 Q-110 -246 -90 -246 L130 -246 Q150 -246 160 -236 L220 -140 L300 -132 Q340 -126 344 -100 L346 -20Z" fill="${col}"/>
  <path d="M-110 -236 L-90 -246 L130 -246 L160 -236Z" fill="#f2efe4"/>
  <path d="M-170 -142 L-116 -226 L-6 -226 L-6 -142Z M10 -142 L10 -226 L124 -226 L190 -142Z" fill="#c8dce0"/><path d="M-150 -150 L-120 -206" stroke="#fff" stroke-width="6" opacity=".5"/>
  <path d="M-334 -80 L346 -80" stroke-width="3" opacity=".6"/><rect x="40" y="-120" width="40" height="8" rx="3" fill="#ccc"/>
  <circle cx="320" cy="-104" r="22" fill="#fff6d0"/><rect x="250" y="-60" width="96" height="16" fill="#c8c8c0"/><rect x="-336" y="-60" width="60" height="16" fill="#c8c8c0"/>
  ${[-210, 210].map(cx => `<circle cx="${cx}" cy="-20" r="62" fill="#1e1e1e"/><circle cx="${cx}" cy="-20" r="30" fill="#d8d8d0"/><circle cx="${cx}" cy="-20" r="8" fill="#888"/>`).join('')}
  ${o.bow ? `<path d="M-40 -246 L-40 -20 M-334 -150 L346 -150" stroke="#d8302a" stroke-width="14"/><path d="M-40 -260 q-60 -50 -70 0 q20 20 70 0 q60 -50 70 0 q-20 20 -70 0Z" fill="#d8302a"/>` : ''}
  ${o.smoke ? `<g opacity=".6" stroke="none">${[0, 1, 2, 3].map(i => `<circle cx="${-380 - i * 60}" cy="${-30 - i * 16}" r="${26 + i * 14}" fill="#c8ccd4"/>`).join('')}</g>` : ''}</g>`; }
function beetle(x, y, s, col) { return `<g transform="translate(${x},${y}) scale(${s})" stroke="${INK}" stroke-width="5"><ellipse cx="0" cy="8" rx="320" ry="20" fill="#000" opacity=".3" stroke="none"/><path d="M-300 -30 Q-310 -110 -220 -130 Q-140 -260 20 -262 Q170 -256 230 -140 Q310 -120 310 -40 L310 -20 L-300 -20Z" fill="${col || '#d8a83a'}"/><path d="M-120 -140 Q-60 -232 10 -234 L10 -140Z M30 -140 L30 -234 Q120 -226 170 -140Z" fill="#c8dce0"/>${[-190, 190].map(cx => `<circle cx="${cx}" cy="-20" r="58" fill="#1e1e1e"/><circle cx="${cx}" cy="-20" r="26" fill="#d8d8d0"/>`).join('')}<circle cx="282" cy="-96" r="18" fill="#fff6d0"/></g>`; }
function crate(x, y, w, h, label) { return `<g stroke="${INK}" stroke-width="4"><rect x="${x}" y="${y - h}" width="${w}" height="${h}" fill="#a88a5a"/>${[1, 2, 3].map(k => `<line x1="${x}" y1="${y - h + k * h / 4}" x2="${x + w}" y2="${y - h + k * h / 4}" stroke-width="2" opacity=".5"/>`).join('')}<path d="M${x} ${y - h} L${x + w} ${y} M${x + w} ${y - h} L${x} ${y}" stroke-width="5" opacity=".7"/><rect x="${x + w / 2 - 70}" y="${y - h / 2 - 22}" width="140" height="44" fill="#d8c8a0" stroke-width="2"/><text x="${x + w / 2}" y="${y - h / 2 + 10}" text-anchor="middle" font-family="${TYPE}" font-weight="700" font-size="28" fill="#2a1e14" stroke="none">${label || ''}</text></g>`; }
function flatcar(x, y, s, items) { return `<g transform="translate(${x},${y}) scale(${s})"><g stroke="${INK}" stroke-width="5"><rect x="-340" y="-70" width="680" height="34" fill="#4a3a2e"/>${[-230, -150, 150, 230].map(cx => `<circle cx="${cx}" cy="-20" r="34" fill="#2a2a2a"/><circle cx="${cx}" cy="-20" r="10" fill="#6a6a6a"/>`).join('')}<rect x="-370" y="-60" width="30" height="14" fill="#2a2a2a"/><rect x="340" y="-60" width="30" height="14" fill="#2a2a2a"/></g>${items || ''}</g>`; }
function lathe(x, y, s) { return `<g transform="translate(${x},${y}) scale(${s})" stroke="${INK}" stroke-width="5"><rect x="-200" y="-60" width="400" height="60" fill="#4e6a5e"/><rect x="-200" y="-200" width="110" height="140" fill="#5e7a6e"/><rect x="-90" y="-130" width="260" height="22" fill="#9aa4a0"/><rect x="140" y="-170" width="60" height="110" fill="#5e7a6e"/><circle cx="-145" cy="-140" r="30" fill="#3a4a44"/><rect x="-30" y="-150" width="40" height="30" fill="#7a8a84"/></g>`; }
function sawtooth(x, w, base, h, col) { let s = `<g stroke="${INK}" stroke-width="5"><rect x="${x}" y="${base - h}" width="${w}" height="${h}" fill="${col}"/>`; for (let i = 0; i * 160 < w; i++) s += `<path d="M${x + i * 160} ${base - h} L${x + i * 160} ${base - h - 90} L${x + i * 160 + 160} ${base - h}Z" fill="#6a5248"/><path d="M${x + i * 160 + 6} ${base - h - 6} L${x + i * 160 + 6} ${base - h - 70} L${x + i * 160 + 60} ${base - h - 40}Z" fill="#3a4450"/>`;
  for (let i = 0; i * 120 < w - 40; i++) s += `<rect x="${x + 30 + i * 120}" y="${base - h + 40}" width="80" height="120" fill="${i % 3 === 1 ? '#1e1e22' : '#5a6a78'}"/><path d="M${x + 30 + i * 120} ${base - h + 100} L${x + 110 + i * 120} ${base - h + 100} M${x + 70 + i * 120} ${base - h + 40} L${x + 70 + i * 120} ${base - h + 160}" stroke-width="3"/>`;
  return s + `<path d="M${x + w - 300} ${base - h - 30} l60 -40 l40 50 l50 -30 l30 60Z" fill="#2a2420"/></g>`; }
function paperDocTxt(x, y, s, rot, lines, o) { o = o || {}; return `<g transform="translate(${x},${y}) rotate(${rot}) scale(${s})" stroke="${INK}" stroke-width="4"><rect x="-260" y="-150" width="520" height="300" fill="#efe8d6"/>${lines.map((l, i) => `<text x="-220" y="${-90 + i * 52}" font-family="${TYPE}" font-weight="700" font-size="${l.s || 34}" fill="${l.c || '#2a1e14'}" stroke="none">${l.t}</text>`).join('')}${o.stamp ? `<g transform="translate(130,90) rotate(-12)"><rect x="-120" y="-34" width="240" height="64" fill="none" stroke="#b8302a" stroke-width="6"/><text x="0" y="14" text-anchor="middle" font-family="${TYPE}" font-weight="700" font-size="40" fill="#b8302a" stroke="none">${o.stamp}</text></g>` : ''}</g>`; }
// ---------- Cold War typography (replaces WW1 tag/caption look)
function tagC(text, a) { if (a <= 0) return ''; const w = 50 + text.length * 19;
  return `<g transform="translate(56,46) rotate(-1.2)" opacity="${a}"><rect width="${w}" height="56" fill="#efe8d6" stroke="#1e1a16" stroke-width="3"/><rect x="6" y="6" width="${w - 12}" height="44" fill="none" stroke="#b8302a" stroke-width="2" stroke-dasharray="10 5"/><text x="24" y="37" font-family="${TYPE}" font-weight="700" font-size="28" letter-spacing="2" fill="#1e1a16">${text}</text></g>`; }
function capC(text, a, o) { o = o || {}; if (a <= 0) return ''; const w = 80 + text.length * 25, y = o.y || 930;
  return `<g opacity="${a}" transform="translate(${960 - w / 2},${y})"><rect width="${w}" height="74" fill="#14161a" opacity=".88"/><rect width="10" height="74" fill="#c8302a"/><rect x="${w - 10}" width="10" height="74" fill="#c8302a"/><text x="${w / 2}" y="50" text-anchor="middle" font-family="${TYPE}" font-weight="700" font-size="40" letter-spacing="3" fill="#f2ece0">${text}</text></g>`; }
function nameC(a, b, al) { if (al <= 0) return ''; const w = Math.max(a.length * 24, b.length * 17) + 70;
  return `<g opacity="${al}" transform="translate(64,800) rotate(-1)"><rect width="${w}" height="140" fill="#efe8d6" stroke="#1e1a16" stroke-width="3"/><rect y="0" width="${w}" height="30" fill="#c8302a"/><text x="20" y="22" font-family="${TYPE}" font-weight="700" font-size="20" letter-spacing="4" fill="#efe8d6">LAMPLIGHT · WHO'S WHO</text><text x="24" y="78" font-family="${TYPE}" font-weight="700" font-size="40" fill="#1e1a16">${a}</text><text x="24" y="118" font-family="${TYPE}" font-weight="700" font-size="24" letter-spacing="2" fill="#5a4a3a">${b}</text></g>`; }
function sideLabel(text, x, y, col, a) { return `<g opacity="${a === undefined ? 1 : a}"><text x="${x}" y="${y}" text-anchor="middle" font-family="${TYPE}" font-weight="700" font-size="56" letter-spacing="14" fill="${col}" stroke="#14161a" stroke-width="8" paint-order="stroke">${text}</text></g>`; }
// ---------- grades: cold East, warm West, no WW1 sepia
const EASTG = [['#4a6a8a', .26, 'soft-light'], ['#20303e', .12, 'multiply']];
const WESTG = [['#ffb060', .2, 'soft-light'], ['#ff8a50', .05, 'screen']];
const SPLITG = [['#4a6a8a', .14, 'soft-light']];
const DESAT = s => `<filter id="ds"><feColorMatrix type="saturate" values="${s}"/></filter>`;
function post11(g, v, o) { o = o || {}; return (g || []).map(x => grade(x[0], x[1], x[2])).join('') + `<rect width="1920" height="1080" fill="url(#vig)" opacity="${v}"/>` + paper(.1) + grainF(.2) + (o.scan ? `<g opacity=".05">${[...Array(270)].map((_, i) => `<rect y="${i * 4}" width="1920" height="1.5" fill="#000"/>`).join('')}</g>` : ''); }
