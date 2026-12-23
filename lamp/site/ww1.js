// EP10 WW1 — Rome-style cast with more detail (uniforms, hats, props, painted scenes)
var HATS = {
  svc: (o) => `<path d="M-96 -54 Q-100 -104 0 -112 Q100 -104 96 -54 Z" fill="${o.capCol || '#7a6a42'}"/><path d="M-100 -56 Q0 -74 100 -56 L96 -40 Q0 -56 -96 -40Z" fill="#5a4c2e"/><path d="M-40 -44 Q20 -52 92 -40 Q110 -20 60 -22 Q0 -26 -40 -44Z" fill="#3a2e1c"/><circle cx="0" cy="-80" r="10" fill="#c8a040"/>`,
  brodie: () => `<path d="M-140 -36 Q-60 -52 0 -54 Q60 -52 140 -36 Q150 -28 130 -24 Q0 -40 -130 -24 Q-150 -28 -140 -36Z" fill="#5c5a3c"/><path d="M-80 -46 Q-76 -124 0 -126 Q76 -124 80 -46 Q0 -56 -80 -46Z" fill="#6a6846"/><path d="M-60 -60 Q-50 -110 0 -112" stroke="#8a8862" stroke-width="5" fill="none" opacity=".6"/>`,
  feldmutze: () => `<path d="M-92 -48 Q-96 -96 0 -100 Q96 -96 92 -48 Z" fill="#7a7c6a"/><rect x="-94" y="-62" width="188" height="20" fill="#9a2a22"/><circle cx="0" cy="-52" r="8" fill="#e8e0c8"/>`,
  plume: () => `<path d="M-90 -50 Q-90 -112 0 -116 Q90 -112 90 -50 Z" fill="#1e2a3a"/><rect x="-92" y="-60" width="184" height="14" fill="#c8a040"/>` +
    [...Array(9)].map((_, i) => `<path d="M${-20 + i * 6} -112 Q${30 + i * 10} ${-170 + i * 4} ${70 + i * 9} ${-90 + i * 12} Q${40 + i * 8} ${-130 + i * 6} ${-10 + i * 6} -108Z" fill="${i % 2 ? '#3f8a3a' : '#57a84a'}" stroke-width="2"/>`).join(''),
  ladyhat: () => `<ellipse cx="0" cy="-70" rx="150" ry="30" fill="#f4efe4"/><path d="M-70 -76 Q-66 -136 0 -138 Q66 -136 70 -76Z" fill="#f4efe4"/><path d="M-70 -84 Q0 -100 70 -84" stroke="#b8a888" stroke-width="8" fill="none"/>` +
    [0, 1, 2, 3].map(i => `<path d="M40 -120 Q${110 + i * 12} ${-170 + i * 14} ${150 + i * 6} ${-110 + i * 10}" stroke="#ffffff" stroke-width="12" fill="none" stroke-linecap="round"/>`).join(''),
  flatcap: (o) => `<path d="M-98 -40 Q-104 -104 0 -110 Q104 -104 98 -48 Q70 -40 40 -50 Q-40 -60 -98 -40Z" fill="${o.capCol || '#5a5046'}"/><path d="M20 -48 Q90 -56 124 -36 Q90 -26 40 -34Z" fill="${o.capCol || '#5a5046'}"/><path d="M-60 -90 Q0 -100 60 -88" stroke="#3a322a" stroke-width="3" fill="none" opacity=".6"/>`,
  boater: () => `<ellipse cx="0" cy="-66" rx="130" ry="22" fill="#e2c88a"/><rect x="-74" y="-118" width="148" height="52" rx="8" fill="#e2c88a"/><rect x="-74" y="-86" width="148" height="16" fill="#2a2a48"/>`,
  chauffeur: () => `<path d="M-92 -50 Q-96 -100 0 -104 Q96 -100 92 -50Z" fill="#2a2a2a"/><path d="M-30 -46 Q40 -54 110 -40 Q90 -24 30 -30Z" fill="#111"/><rect x="-92" y="-62" width="184" height="12" fill="#5a5a5a"/>`,
};
Object.assign(CAST, {
  tommy: { hat: 'svc', hairStyle: 'none', look: { sweater0: '#6a5c38', sweater1: '#857446', sweater2: '#9c8a56', trousers: '#6f6140', shoes: '#3a2a1a', shirt: '#857446', hair: '#3a2618' }, uni: 'tommy' },
  tommyB: { hat: 'brodie', hairStyle: 'none', look: { sweater0: '#6a5c38', sweater1: '#857446', sweater2: '#9c8a56', trousers: '#6f6140', shoes: '#3a2a1a', shirt: '#857446' }, uni: 'tommy' },
  officer: { hat: 'brodie', hairStyle: 'none', mustache: true, mustCol: '#6a4a2a', look: { sweater0: '#7a6a44', sweater1: '#95845a', sweater2: '#ab9a6c', trousers: '#8a7a54', shoes: '#4a2a14', shirt: '#cfc6a8' }, uni: 'officer' },
  fritz: { hat: 'feldmutze', hairStyle: 'none', look: { sweater0: '#5e6254', sweater1: '#767a68', sweater2: '#8e927e', trousers: '#5e6254', shoes: '#2a1e14', shirt: '#767a68' }, uni: 'german' },
  archduke: { hat: 'plume', hairStyle: 'none', mustache: true, mustCol: '#3a2a1a', look: { sweater0: '#8aa2b8', sweater1: '#a8bfd2', sweater2: '#c6d8e6', trousers: '#1e1e2a', shoes: '#111', shirt: '#a8bfd2', skin1: '#e8c4a0' }, uni: 'archduke' },
  sophie: { dress: true, hat: 'ladyhat', hairStyle: 'bun', look: { sweater0: '#d8d2c4', sweater1: '#eeeae0', sweater2: '#faf8f2', hair: '#3a2a1a', trousers: '#eeeae0', shirt: '#faf8f2' } },
  princip: { hairStyle: 'tuft', look: { sweater0: '#22222a', sweater1: '#2e2e38', sweater2: '#44444e', trousers: '#22222a', shoes: '#111', shirt: '#e8e2d2', hair: '#1a1210', skin0: '#c8a682', skin1: '#e2c29c', skin2: '#f0d0a8' }, uni: 'suit' },
  driver: { hat: 'chauffeur', hairStyle: 'none', mustache: true, look: { sweater0: '#2a2a2a', sweater1: '#3a3a3a', sweater2: '#4a4a4a', trousers: '#2a2a2a', shirt: '#ddd' } },
  civ: { hat: 'flatcap', hairStyle: 'none', look: { sweater0: '#4a4238', sweater1: '#5e5446', sweater2: '#746854', trousers: '#3e3830', shirt: '#e3dccb' }, uni: 'jacket' },
});
// uniform detail overlay, drawn in the same frame as hero()
function uni(kind, x, y, s, flip) {
  const T = `transform="translate(${x},${y}) scale(${(flip ? -1 : 1) * s},${s}) translate(0,-428)"`;
  let d = '';
  if (kind === 'tommy' || kind === 'officer' || kind === 'german') {
    const bc = kind === 'german' ? '#b8b8a8' : '#c8a040';
    d += `<path d="M-28 96 L-6 132 L0 122 L6 132 L28 96" fill="none" stroke="${INK}" stroke-width="4"/>`;
    d += [140, 175, 210, 245].map(yy => `<circle cx="0" cy="${yy}" r="5.5" fill="${bc}" stroke="${INK}" stroke-width="2"/>`).join('');
    d += [-1, 1].map(sd => `<rect x="${sd > 0 ? 10 : -44}" y="140" width="34" height="30" rx="3" fill="none" stroke="${INK}" stroke-width="3" opacity=".7"/><path d="M${sd > 0 ? 10 : -44} 148 L${sd > 0 ? 44 : -10} 148" stroke="${INK}" stroke-width="3" opacity=".7"/>`).join('');
    d += `<rect x="-66" y="226" width="132" height="16" fill="${kind === 'officer' ? '#6a3e1e' : '#9a8a5e'}" stroke="${INK}" stroke-width="3"/><rect x="-10" y="224" width="20" height="20" fill="${bc}" stroke="${INK}" stroke-width="2"/>`;
    if (kind === 'officer') d += `<path d="M-60 104 L40 236" stroke="#6a3e1e" stroke-width="9"/>`;
    if (kind === 'tommy') d += `<path d="M-62 104 L50 230 M62 104 L-50 230" stroke="#9a8a5e" stroke-width="8" opacity=".9"/>`;
    // puttees
    d += [-22, 22].map(sx => [0, 1, 2, 3, 4].map(i => `<path d="M${sx - 26} ${330 + i * 16} L${sx + 26} ${322 + i * 16}" stroke="#4a3e26" stroke-width="3" opacity=".6"/>`).join('')).join('');
  }
  if (kind === 'archduke') {
    d += `<rect x="-70" y="100" width="140" height="14" fill="#1e2a3a" stroke="${INK}" stroke-width="2"/>` + [140, 180, 220].map(yy => `<circle cx="-14" cy="${yy}" r="6" fill="#c8a040"/><circle cx="14" cy="${yy}" r="6" fill="#c8a040"/>`).join('');
    d += `<path d="M-30 120 L-40 170 L-20 170Z" fill="#b8302a" stroke="${INK}" stroke-width="2"/><circle cx="-30" cy="176" r="9" fill="#e8d070" stroke="${INK}" stroke-width="2"/><circle cx="34" cy="150" r="10" fill="#d8dce0" stroke="${INK}" stroke-width="2"/>`;
    d += `<rect x="-66" y="230" width="132" height="12" fill="#d8b040" stroke="${INK}" stroke-width="2"/>`;
  }
  if (kind === 'suit' || kind === 'jacket') {
    d += `<path d="M-30 95 L-8 160 L-36 150 Z M30 95 L8 160 L36 150Z" fill="${kind === 'suit' ? '#1a1a22' : '#3e382e'}" stroke="${INK}" stroke-width="3"/>`;
    if (kind === 'suit') d += `<path d="M-6 100 L0 150 L6 100Z" fill="#5a2a2a"/>`;
    d += [180, 220].map(yy => `<circle cx="0" cy="${yy}" r="5" fill="#111"/>`).join('');
  }
  return `<g ${T}>${d}</g>`;
}
function P(who, x, y, s, o) { o = o || {}; const c = CAST[who] || {}; const ss = s * (c.s || 1);
  return person(who, x, y, s, o) + (c.uni ? uni(c.uni, x, y, ss, o.flip) : ''); }
// ----- props
function rifle(x, y, s, ang) { return `<g transform="translate(${x},${y}) rotate(${ang}) scale(${s})" stroke="${INK}" stroke-width="4"><path d="M-20 0 L300 -6 L300 6 L120 12 L60 30 L-20 26 Z" fill="#6a4426"/><rect x="40" y="-12" width="340" height="10" fill="#4a4a4a"/><rect x="372" y="-18" width="70" height="6" fill="#b8bcc0"/><rect x="150" y="-22" width="26" height="12" fill="#3a3a3a"/></g>`; }
function sandbags(x0, x1, y, rows, col) { let s = ''; for (let r = 0; r < rows; r++) for (let x = x0 + (r % 2) * 40; x < x1; x += 80) {
  const sh = hash(x * .3 + r); s += `<path d="M${x} ${y - r * 34} Q${x + 4} ${y - r * 34 - 34} ${x + 40} ${y - r * 34 - 36} Q${x + 76} ${y - r * 34 - 34} ${x + 80} ${y - r * 34} Q${x + 40} ${y - r * 34 + 8} ${x} ${y - r * 34}Z" fill="${col || '#a08c62'}" stroke="${INK}" stroke-width="3" opacity="${.85 + sh * .15}"/><path d="M${x + 20} ${y - r * 34 - 16} Q${x + 40} ${y - r * 34 - 22} ${x + 60} ${y - r * 34 - 16}" stroke="#6a5a3a" stroke-width="2" fill="none"/>`; } return s; }
function wire(x0, x1, y, col) { let s = `<g stroke="${col || '#2a2420'}" fill="none" stroke-width="3">`; for (let x = x0; x < x1; x += 140) s += `<path d="M${x} ${y} L${x} ${y - 90} M${x - 20} ${y - 60} L${x + 20} ${y - 80}"/>`;
  for (let i = 0; i < 5; i++) s += `<path d="M${x0} ${y - 20 - i * 16} ${[...Array(Math.ceil((x1 - x0) / 35))].map((_, k) => `Q${x0 + k * 35 + 17} ${y - 40 - i * 16 + (k % 2 ? 26 : -26)} ${x0 + k * 35 + 35} ${y - 20 - i * 16}`).join(' ')}"/>`; return s + '</g>'; }
function xtree(x, y, s, t) { return `<g transform="translate(${x},${y}) scale(${s})"><rect x="-6" y="-10" width="12" height="20" fill="#4a3020"/><path d="M0 -110 L-40 -10 L40 -10Z" fill="#2a4a2a" stroke="${INK}" stroke-width="3"/>${[...Array(6)].map((_, i) => `<circle cx="${(hash(i + x) - .5) * 50}" cy="${-20 - hash(i * 3 + x) * 70}" r="5" fill="#ffd77a"/><circle cx="${(hash(i + x) - .5) * 50}" cy="${-20 - hash(i * 3 + x) * 70}" r="18" fill="#ffcf6a" opacity="${.25 + .1 * Math.sin((t || 0) * 5 + i)}"/>`).join('')}</g>`; }
function wheel(x, y, r, rot) { return `<g transform="translate(${x},${y}) rotate(${rot || 0})"><circle r="${r}" fill="#1a1612" stroke="${INK}" stroke-width="5"/><circle r="${r * .72}" fill="#e8dcc0" stroke="${INK}" stroke-width="3"/>${[...Array(12)].map((_, i) => `<line x1="0" y1="0" x2="${Math.cos(i * Math.PI / 6) * r * .7}" y2="${Math.sin(i * Math.PI / 6) * r * .7}" stroke="#6a4a2a" stroke-width="6"/>`).join('')}<circle r="${r * .18}" fill="#c8a040" stroke="${INK}" stroke-width="3"/></g>`; }
function tourer(x, y, s, rot) { // 1910 open touring car, faces right, y = ground
  return `<g transform="translate(${x},${y}) scale(${s})" stroke="${INK}" stroke-width="5" stroke-linejoin="round">
  <path d="M-470 -150 Q-520 -150 -520 -100 L-520 -60 L380 -60 L420 -120 Q430 -150 400 -160 L220 -170 L160 -230 L120 -230 L150 -170 L-60 -170 L-80 -150 Z" fill="#1f3a2c"/>
  <path d="M-500 -120 L380 -120" stroke="#c8a040" stroke-width="4"/>
  <path d="M-520 -165 Q-470 -230 -330 -200 L-330 -150 L-520 -150Z" fill="#2a2620"/>${[0, 1, 2].map(i => `<path d="M${-510 + i * 50} -160 Q${-470 + i * 40} ${-210 + i * 6} ${-340} -195" fill="none" stroke="#4a4236" stroke-width="3"/>`).join('')}
  <path d="M-560 -40 Q-540 -120 -420 -110 Q-340 -100 -320 -40Z M220 -40 Q240 -120 340 -116 Q430 -110 450 -40Z" fill="#14281e"/>
  <rect x="-330" y="-60" width="560" height="16" fill="#2a2620"/>
  <rect x="400" y="-150" width="40" height="70" rx="6" fill="#c8a040"/><circle cx="470" cy="-130" r="26" fill="#f4ecd0"/><circle cx="470" cy="-130" r="14" fill="#fff8e0" stroke-width="2"/>
  <path d="M110 -200 L150 -262" stroke-width="7"/><ellipse cx="150" cy="-264" rx="9" ry="26" fill="#2a2620" transform="rotate(30 150 -264)"/>
  <rect x="400" y="-260" width="8" height="110" fill="#c8a040"/><path d="M408 -260 L470 -244 L408 -228Z" fill="#111"/><path d="M408 -244 L470 -244 L408 -228Z" fill="#e8d040"/>
  ${wheel(-420, -40, 72, rot)}${wheel(330, -40, 72, rot)}</g>`; }
function carFront(x, y, s) { // the door panel drawn over seated passengers
  return `<g transform="translate(${x},${y}) scale(${s})" stroke="${INK}" stroke-width="5"><path d="M-330 -150 L-330 -60 L150 -60 L150 -170 L120 -170 L100 -150 L-90 -150 L-110 -170 L-300 -170Z" fill="#244634"/><path d="M-320 -100 L140 -100" stroke="#c8a040" stroke-width="3"/><rect x="-200" y="-140" width="16" height="10" fill="#c8a040"/></g>`; }
// ----- painted backdrops
function sky(c0, c1) { return `<defs><linearGradient id="skyg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c0}"/><stop offset="1" stop-color="${c1}"/></linearGradient></defs><rect width="1920" height="1080" fill="url(#skyg)"/>`; }
function facade(x, w, h, base, col, seed) { const r = rnd2(seed); let s = `<g stroke="${INK}" stroke-width="4"><rect x="${x}" y="${base - h}" width="${w}" height="${h}" fill="${col}"/>`;
  s += `<rect x="${x - 8}" y="${base - h - 18}" width="${w + 16}" height="22" fill="${col}" filter="brightness(.8)"/><path d="M${x - 8} ${base - h - 18} L${x + w + 8} ${base - h - 18}" stroke-width="6"/>`;
  s += `<path d="M${x - 14} ${base - h - 18} L${x + 40} ${base - h - 90} L${x + w - 40} ${base - h - 90} L${x + w + 14} ${base - h - 18}Z" fill="#9a4a32"/>${[...Array(Math.floor(w / 40))].map((_, k) => `<line x1="${x + 20 + k * 40}" y1="${base - h - 22}" x2="${x + 50 + k * 40 * .96}" y2="${base - h - 86}" stroke="#7a3624" stroke-width="2"/>`).join('')}<rect x="${x}" y="${base - 150}" width="${w}" height="12" fill="#b89a70"/>`;
  const fl = Math.floor((h - 160) / 120), cols = Math.floor(w / 110);
  for (let f = 0; f < fl; f++) for (let c = 0; c < cols; c++) { const wx = x + 30 + c * (w - 60) / cols + ((w - 60) / cols - 50) / 2, wy = base - h + 40 + f * 120; const lit = r() < .15;
    s += `<rect x="${wx - 8}" y="${wy - 8}" width="66" height="10" fill="#e8dcc0"/><rect x="${wx}" y="${wy}" width="50" height="78" fill="${lit ? '#f0c878' : '#3e4a52'}"/><line x1="${wx + 25}" y1="${wy}" x2="${wx + 25}" y2="${wy + 78}" stroke-width="3"/><line x1="${wx}" y1="${wy + 30}" x2="${wx + 50}" y2="${wy + 30}" stroke-width="3"/>
    <rect x="${wx - 18}" y="${wy}" width="16" height="78" fill="#4a6a5a"/><rect x="${wx + 52}" y="${wy}" width="16" height="78" fill="#4a6a5a"/>`;
    if (f === 1 && c % 2 === 0) s += `<rect x="${wx - 22}" y="${wy + 78}" width="94" height="8" fill="#5a4a3a"/>${[...Array(6)].map((_, k) => `<line x1="${wx - 18 + k * 17}" y1="${wy + 86}" x2="${wx - 18 + k * 17}" y2="${wy + 112}" stroke-width="3"/>`).join('')}<rect x="${wx - 22}" y="${wy + 108}" width="94" height="6" fill="#5a4a3a"/>`; }
  return s + '</g>'; }
function cobbles(y0, col) { let s = `<rect x="0" y="${y0}" width="1920" height="${1080 - y0}" fill="${col}"/><g stroke="#6a5a46" stroke-width="2" opacity=".45">`;
  for (let r = 0; r < 14; r++) { const yy = y0 + 8 + r * r * 2.4 + r * 10; for (let x = (r % 2) * 20; x < 1920; x += 40 + r * 6) s += `<path d="M${x} ${yy} q${12 + r} -6 ${24 + r * 3} 0"/>`; } return s + '</g>'; }
function crowdBack(x0, x1, y, s, seed, col) { const r = rnd2(seed); let o = ''; for (let x = x0; x < x1; x += 44 * s + r() * 30 * s) { const h = (150 + r() * 40) * s, hat = r();
  o += `<g fill="${col}"><circle cx="${x}" cy="${y - h}" r="${22 * s}"/><path d="M${x - 30 * s} ${y} L${x - 26 * s} ${y - h + 30 * s} Q${x} ${y - h + 18 * s} ${x + 26 * s} ${y - h + 30 * s} L${x + 30 * s} ${y}Z"/>${hat < .4 ? `<rect x="${x - 26 * s}" y="${y - h - 30 * s}" width="${52 * s}" height="${10 * s}"/><rect x="${x - 16 * s}" y="${y - h - 48 * s}" width="${32 * s}" height="${20 * s}"/>` : hat < .7 ? `<ellipse cx="${x}" cy="${y - h - 18 * s}" rx="${30 * s}" ry="${8 * s}"/>` : ''}</g>`; } return o; }
function flagAH(x, y, s, t) { const w = Math.sin((t || 0) * 2) * 6; return `<g transform="translate(${x},${y}) scale(${s})" stroke="${INK}" stroke-width="3"><line x1="0" y1="0" x2="0" y2="160" stroke-width="6"/><path d="M0 0 Q60 ${10 + w} 120 0 L120 40 Q60 ${50 + w} 0 40Z" fill="#111"/><path d="M0 40 Q60 ${50 + w} 120 40 L120 80 Q60 ${90 + w} 0 80Z" fill="#e8c030"/></g>`; }
function dustMotes(t, n, col) { let s = ''; for (let i = 0; i < n; i++) { const x = (hash(i) * 1920 + t * 12 * (hash(i + 3) - .3)) % 1920, y = (hash(i + 9) * 1080 - t * 8) % 1080; s += `<circle cx="${x}" cy="${(y + 1080) % 1080}" r="${1.5 + hash(i + 5) * 2.5}" fill="${col || '#fff4d0'}" opacity="${.25 + hash(i + 7) * .35}"/>`; } return s; }
function sunRays(x, y, col, op) { return `<g opacity="${op}" style="mix-blend-mode:screen">${[...Array(6)].map((_, i) => `<path d="M${x} ${y} L${x - 300 + i * 160} 1080 L${x - 200 + i * 160} 1080Z" fill="${col}" opacity="${.08 + (i % 2) * .05}"/>`).join('')}</g>`; }
function grainF(op) { return `<filter id="gr"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="4"/><feColorMatrix values="0 0 0 0 .5  0 0 0 0 .45  0 0 0 0 .4  0 0 0 .9 0"/></filter><rect width="1920" height="1080" filter="url(#gr)" opacity="${op}" style="mix-blend-mode:overlay"/>`; }
function paper(op) { return `<filter id="pp"><feTurbulence type="fractalNoise" baseFrequency=".012" numOctaves="3" seed="7"/><feColorMatrix values="0 0 0 0 .55  0 0 0 0 .45  0 0 0 0 .3  0 0 0 .6 0"/></filter><rect width="1920" height="1080" filter="url(#pp)" opacity="${op}" style="mix-blend-mode:multiply"/>`; }

function lampPost(x, y, s) { return `<g transform="translate(${x},${y}) scale(${s})" stroke="${INK}" stroke-width="4"><rect x="-8" y="-420" width="16" height="420" fill="#2a2a2a"/><rect x="-22" y="-20" width="44" height="20" fill="#2a2a2a"/><path d="M-30 -420 L30 -420 L22 -480 L-22 -480Z" fill="#e8d8a0"/><path d="M-34 -480 L34 -480 L0 -510Z" fill="#2a2a2a"/></g>`; }
function treeB(x, y, s, col) { return `<g transform="translate(${x},${y}) scale(${s})" stroke="${INK}" stroke-width="4"><rect x="-12" y="-200" width="24" height="200" fill="#5a3e28"/>${[[-60, -260, 90], [50, -280, 100], [0, -340, 110], [-20, -220, 80], [70, -210, 70]].map(([a, b, r]) => `<circle cx="${a}" cy="${b}" r="${r}" fill="${col || '#6a7a3a'}"/>`).join('')}${[[-30, -300, 40], [40, -330, 36]].map(([a, b, r]) => `<circle cx="${a}" cy="${b}" r="${r}" fill="#8a9a4a" stroke="none" opacity=".6"/>`).join('')}</g>`; }
