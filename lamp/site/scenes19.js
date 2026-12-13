// EP19 Worst Punishments - cold open set: Topkapi at night, the kafes (cage) room, the door, Janissary corridor,
// death-or-throne cushions, cradle, montage tiles of the six punishments.
const SKO = { skin0: '#b08a64', skin1: '#cca47c', skin2: '#dcb68e' };
Object.assign(HATS, {
  // prince's turban: plain white, no plume, small band
  kafes19: (o) => (o.beard ? BEARD(o.beardCol || '#8a8680') : '') + `<path d="M-104 -30 Q-122 -150 0 -158 Q122 -150 104 -30 Q0 -66 -104 -30Z" fill="#ece4d2"/>${[0, 1, 2].map(i => `<path d="M-100 ${-52 - i * 30} Q0 ${-100 - i * 22} 100 ${-52 - i * 30}" stroke="#c8bca4" stroke-width="5" fill="none"/>`).join('')}<path d="M-100 -40 Q0 -76 100 -40" stroke="${o.band || '#5a7a5a'}" stroke-width="10" fill="none"/>`,
});
Object.assign(CAST, {
  sul: { toga: true, hat: 'kafes19', hairStyle: 'none', beard: true, beardCol: '#a8a49c', look: LK('#3a4a3e', '#4a5e4e', '#5e7462', '#4a5e4e', '#c8bca4', Object.assign({ shoes: '#5a4a3a' }, SKO)) },
  sulY: { toga: true, hat: 'kafes19', hairStyle: 'none', look: LK('#3a4a3e', '#4a5e4e', '#5e7462', '#4a5e4e', '#c8bca4', Object.assign({ shoes: '#5a4a3a' }, SKO)) },
  vez19: { toga: true, hat: 'turbanW', hairStyle: 'none', beard: true, beardCol: '#2a1c14', plume: '#2a7a4a', cloak: '#1e4a3a', look: LK('#7a1e22', '#962a2e', '#b03a3e', '#962a2e', '#d8a83a', SKO) },
});
function sky19(c0, c1) { const id = 'sk19' + (c0 + c1).replace(/#/g, ''); return `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c0}"/><stop offset="1" stop-color="${c1}"/></linearGradient></defs><rect width="1920" height="1080" fill="url(#${id})"/>`; }
const TILE1 = '#2a5a8a', TILE2 = '#e8e2d2', TILE3 = '#3a8a8a';
// ---------- Istanbul at night: Topkapi on its hill over the Bosphorus
function towerJ19(x, base, s) { return `<g transform="translate(${x},${base}) scale(${s})" stroke="${INK}" stroke-width="5"><rect x="-34" y="-330" width="68" height="330" fill="#6a6470"/><rect x="-44" y="-350" width="88" height="26" fill="#5a5460"/>${[0, 1, 2].map(i => `<rect x="-12" y="${-300 + i * 80}" width="24" height="40" rx="12" fill="${i === 1 ? '#ffcf7a' : '#2a2430'}"/>`).join('')}<path d="M-44 -350 L0 -460 L44 -350Z" fill="#3a3448"/><path d="M0 -460 L0 -490" stroke-width="4"/></g>`; }
function domeN19(x, y, r, col) { return `<g stroke="${INK}" stroke-width="4"><rect x="${x - r * 1.05}" y="${y - r * .4}" width="${r * 2.1}" height="${r * .4}" fill="#4a4456"/><path d="M${x - r} ${y - r * .4} Q${x - r} ${y - r * 1.6} ${x} ${y - r * 1.8} Q${x + r} ${y - r * 1.6} ${x + r} ${y - r * .4}Z" fill="${col || '#5a546a'}"/><path d="M${x} ${y - r * 1.8} L${x} ${y - r * 2.1}" stroke-width="3"/></g>`; }
function minN19(x, base, h, s) { s = s || 1; return `<g transform="translate(${x},${base}) scale(${s})" stroke="${INK}" stroke-width="3.5"><rect x="-14" y="${-h}" width="28" height="${h}" fill="#5e5870"/><rect x="-22" y="${-h * .7}" width="44" height="9" fill="#4a4456"/><path d="M-14 ${-h} L0 ${-h - 70} L14 ${-h}Z" fill="#3a3448"/></g>`; }
function cypress19(x, base, h, t, col) { const sw = Math.sin(t * 1.1 + x) * 4; return `<path d="M${x} ${base} Q${x - h * .14} ${base - h * .5} ${x + sw} ${base - h} Q${x + h * .14} ${base - h * .5} ${x} ${base}Z" fill="${col || '#14201a'}" stroke="${INK}" stroke-width="3"/>`; }
function topkapi19(t, lt, o) { o = o || {}; const dusk = o.tod === 'dusk';
  let g = sky19(dusk ? '#1a1a3a' : '#060a1e', dusk ? '#c86a4a' : '#24284a') + stars(dusk ? 30 : 90, 19);
  const mx = o.moonX || 1500, my = o.moonY || 200;
  g += `<circle cx="${mx}" cy="${my}" r="190" fill="#e8ecff" opacity=".08"/><circle cx="${mx}" cy="${my}" r="62" fill="#f4f2e4"/><circle cx="${mx - 18}" cy="${my - 10}" r="12" fill="#d8d6c8" opacity=".6"/>`;
  g += cloudsB(t, 260, dusk ? '#e8a080' : '#3a3e5e', .5);
  // Asian shore far right + Galata far left
  g += `<path d="M1200 640 Q1500 590 1920 610 L1920 700 L1200 700Z" fill="#1e2036"/>` + [...Array(9)].map((_, i) => `<circle cx="${1300 + i * 70}" cy="${640 + (i % 3) * 8}" r="3" fill="#ffcf7a" opacity="${.5 + .4 * Math.sin(t * 2 + i)}"/>`).join('');
  // water
  g += `<rect y="660" width="1920" height="420" fill="${dusk ? '#3a3a5a' : '#0e1430'}"/>` + [...Array(18)].map((_, i) => `<path d="M${(i * 130 + t * 16) % 2100 - 100} ${690 + (i % 6) * 60} q40 -8 80 0" stroke="#8a92c0" stroke-width="3" fill="none" opacity=".35"/>`).join('');
  g += [...Array(10)].map((_, i) => `<rect x="${mx - 40 + Math.sin(t * 2 + i) * 18}" y="${680 + i * 34}" width="${80 - i * 4}" height="5" fill="#f4f2e4" opacity="${.45 - i * .035}"/>`).join('');
  // a ship with a lantern
  const sx = (o.shipX || 300) + t * 9;
  g += `<g transform="translate(${sx},820)" stroke="${INK}" stroke-width="4"><path d="M-120 0 L120 0 L90 40 L-90 40Z" fill="#2a2026"/><path d="M0 0 L0 -200 M-60 -40 L0 -190 L60 -40Z" fill="#3a3448"/><circle cx="100" cy="-14" r="8" fill="#ffcf7a"/><circle cx="100" cy="-14" r="30" fill="#ffcf7a" opacity=".2" stroke="none"/></g>`;
  // the palace hill (seraglio point), walls, kiosks, Tower of Justice, domes
  g += `<path d="M-40 700 Q200 520 600 470 Q900 450 1200 560 Q1260 620 1300 700Z" fill="#141626" stroke="${INK}" stroke-width="4"/>`;
  g += `<path d="M-40 640 L1240 640 L1240 700 L-40 700Z" fill="#2a2838" stroke="${INK}" stroke-width="4"/>` + [...Array(32)].map((_, i) => `<rect x="${-30 + i * 40}" y="628" width="24" height="16" fill="#2a2838" stroke="${INK}" stroke-width="3"/>`).join('');
  g += [80, 230, 980, 1140].map((x, i) => cypress19(x, 640, 220 + (i % 2) * 60, t)).join('');
  g += `<g stroke="${INK}" stroke-width="4"><rect x="300" y="470" width="560" height="170" fill="#3a3648"/>${[...Array(12)].map((_, i) => `<rect x="${320 + i * 45}" y="510" width="20" height="34" rx="10" fill="${[2, 5, 9].includes(i) ? '#ffcf7a' : '#1e1a26'}"/>`).join('')}</g>`;
  g += domeN19(420, 470, 46) + domeN19(560, 470, 34) + domeN19(720, 470, 52, '#625c74') + towerJ19(640, 470, .9);
  g += cypress19(880, 640, 300, t) + cypress19(940, 640, 240, t);
  // Hagia Sophia + Blue Mosque silhouettes behind
  g += `<g opacity=".85">${domeN19(1030, 520, 90, '#4a4458')}${minN19(920, 520, 230, .9)}${minN19(1140, 520, 230, .9)}${domeN19(150, 500, 70, '#4a4458')}${minN19(60, 500, 200, .8)}${minN19(250, 500, 200, .8)}</g>`;
  if (o.window) g += `<circle cx="560" cy="527" r="40" fill="#ffcf7a" opacity="${.3 + .1 * Math.sin(t * 3)}"/>`;
  return g; }
// ---------- palace wall with ONE barred window (lamp inside, a man's silhouette behind the bars)
function bars19(x, y, w, h, n, col) { let g = `<g stroke="${INK}" stroke-width="4">`; for (let i = 1; i < n; i++) g += `<rect x="${x + i * w / n - 7}" y="${y}" width="14" height="${h}" fill="${col || '#2a2a30'}"/>`;
  for (let j = 1; j < 3; j++) g += `<rect x="${x}" y="${y + j * h / 3 - 6}" width="${w}" height="12" fill="${col || '#2a2a30'}"/>`; return g + '</g>'; }
function window19(t, lt, o) { o = o || {}; let g = `<rect width="1920" height="1080" fill="#22202c"/>`;
  for (let r = 0; r < 14; r++) for (let c = 0; c < 18; c++) g += `<rect x="${c * 110 + (r % 2) * 55 - 55}" y="${r * 80}" width="106" height="76" fill="${['#3a3644', '#34303e', '#403a4a'][(r * 7 + c) % 3]}" stroke="#16141c" stroke-width="3"/>`;
  g += `<rect width="1920" height="1080" fill="#0a1030" opacity=".35"/>`;
  // moonlight from the top right
  g += `<path d="M1920 0 L1300 0 L1920 700Z" fill="#c8d4ff" opacity=".07"/>`;
  const fl = .85 + .15 * Math.sin(t * 7) * Math.sin(t * 3.1);
  g += `<g stroke="${INK}" stroke-width="7"><path d="M700 900 L700 420 Q960 220 1220 420 L1220 900Z" fill="#5a4a3a"/><path d="M740 880 L740 430 Q960 270 1180 430 L1180 880Z" fill="#e8a850"/></g>`;
  g += `<circle cx="960" cy="560" r="300" fill="#ffcf7a" opacity="${.18 * fl}"/>`;
  g += `<path d="M740 880 L740 430 Q960 270 1180 430 L1180 880Z" fill="#c87a30" opacity="${.4 - .2 * fl}"/>`;
  // inside: lamp + the man's silhouette, head bowed
  g += `<g transform="translate(${880 + Math.sin(t * .5) * 3},${0})"><path d="M800 880 Q800 700 870 660 Q860 600 900 580 Q950 570 960 620 Q990 640 1000 700 Q1020 760 1010 880Z" fill="#2a1a12" opacity=".85" transform="translate(-860,0)"/></g>`;
  g += `<g transform="translate(1080,${470 + Math.sin(t * 1.4) * 4})" stroke="${INK}" stroke-width="3"><path d="M0 -60 L0 0"/><path d="M-20 0 L20 0 L12 34 L-12 34Z" fill="#c8982a"/><circle cy="44" r="${12 + 2 * fl}" fill="#fff0b0"/></g>`;
  g += bars19(740, 300, 440, 580, 7);
  g += `<rect x="660" y="890" width="600" height="40" fill="#4a4250" stroke="${INK}" stroke-width="5"/>`;
  // cypress branch in front
  g += `<g opacity=".95">${cypress19(300, 1080, 900, t, '#0a120e')}${cypress19(1680, 1080, 760, t, '#0a120e')}</g>`;
  return g; }
// ---------- the kafes room: Iznik-style tiles, niche, barred high window with a moonbeam, hanging lamp, carpet
function tiles19(x, y, w, h, s) { s = s || 80; let g = `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${TILE2}"/>`;
  for (let i = 0; i * s < w; i++) for (let j = 0; j * s < h; j++) { const cx = x + i * s + s / 2, cy = y + j * s + s / 2;
    g += `<path d="M${cx} ${cy - s * .42} Q${cx + s * .12} ${cy - s * .12} ${cx + s * .42} ${cy} Q${cx + s * .12} ${cy + s * .12} ${cx} ${cy + s * .42} Q${cx - s * .12} ${cy + s * .12} ${cx - s * .42} ${cy} Q${cx - s * .12} ${cy - s * .12} ${cx} ${cy - s * .42}Z" fill="${(i + j) % 2 ? TILE1 : TILE3}"/><circle cx="${cx}" cy="${cy}" r="${s * .09}" fill="#b8302a"/>`; }
  return g + `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="none" stroke="${INK}" stroke-width="5"/>`; }
function lamp19(x, y, t, s) { s = s || 1; const sw = Math.sin(t * 1.3) * 4, fl = .85 + .15 * Math.sin(t * 8) * Math.sin(t * 3.3);
  return `<circle cx="${x}" cy="${y + 140 * s}" r="${520 * s}" fill="#ffb860" opacity="${.12 * fl}"/><circle cx="${x}" cy="${y + 110 * s}" r="${260 * s}" fill="#ffcf7a" opacity="${.2 * fl}"/><g transform="translate(${x},${y}) rotate(${sw}) scale(${s})" stroke="${INK}" stroke-width="4"><path d="M0 -400 L0 40" stroke-width="3"/><path d="M-40 40 L40 40 L26 100 L-26 100Z" fill="#c8982a"/><path d="M-30 50 L30 50 M-26 74 L26 74" stroke="#8a6a1a" stroke-width="3"/><circle cy="112" r="${15 * fl}" fill="#fff0b0" stroke="none"/></g>`; }
function cage19(t, lt, o) { o = o || {}; let g = tiles19(0, 0, 1920, 760, 96);
  g += `<rect width="1920" height="760" fill="#0a0c1c" opacity=".58"/>`;
  // arched niche with a shelf and a Quran stand
  g += `<g stroke="${INK}" stroke-width="6"><path d="M240 760 L240 360 Q380 220 520 360 L520 760Z" fill="#3a3040"/><rect x="250" y="560" width="260" height="16" fill="#7a5a3a"/></g><g transform="translate(380,560)" stroke="${INK}" stroke-width="3"><path d="M-50 0 L0 -40 L50 0" fill="none" stroke-width="5"/><rect x="-46" y="-58" width="44" height="40" fill="#efe6cc" transform="rotate(-20)"/><rect x="2" y="-58" width="44" height="40" fill="#efe6cc" transform="rotate(20 46 -18)"/></g>`;
  // high barred window with a moonbeam
  g += `<g stroke="${INK}" stroke-width="6"><path d="M1160 330 L1160 120 Q1290 40 1420 120 L1420 330Z" fill="#1a2448"/></g>` + bars19(1160, 60, 260, 270, 5);
  g += `<path d="M1170 330 L1410 330 L1200 1080 L760 1080Z" fill="#c8d4ff" opacity="${.08 + .02 * Math.sin(t)}"/>`;
  // the door on the right (closed)
  if (o.door !== false) g += door19g(1640, 760, .62, t, { light: o.light });
  // floor, carpet, cushion
  g += `<rect y="760" width="1920" height="320" fill="#3a2a22"/><path d="M180 1080 L380 820 L1440 820 L1640 1080Z" fill="#7a1e22" stroke="${INK}" stroke-width="5"/><path d="M260 1040 L420 850 L1400 850 L1560 1040Z" fill="none" stroke="#d8a83a" stroke-width="8"/><path d="M360 990 L480 870 L1340 870 L1460 990" fill="none" stroke="#2a5a8a" stroke-width="6"/>`;
  g += `<rect x="480" y="760" width="660" height="70" rx="30" fill="#4a5e4e" stroke="${INK}" stroke-width="5"/>`;
  g += lamp19(o.lampX || 800, 0, t, 1.1);
  if (o.who !== false) g += Q(o.who || 'sul', o.px || 800, o.py || 900, o.ps || .9, Object.assign({ pose: 'sit', blink: t, expr: o.expr || 'sad', flip: o.flip, noShadow: true }, o.po || {}));
  if (o.beads !== false && o.who !== false) g += `<g transform="translate(${(o.px || 800) + 70 * (o.ps || .9)},${(o.py || 900) - 150 * (o.ps || .9)})">${[...Array(9)].map((_, i) => `<circle cx="${Math.sin(i * .7 + t * .5) * 10}" cy="${i * 9}" r="5" fill="#8a3a1a" stroke="${INK}" stroke-width="1.5"/>`).join('')}</g>`;
  if (o.dark) g += `<rect width="1920" height="1080" fill="#05060e" opacity="${o.dark}"/>`;
  return g; }
// heavy wooden door with iron studs; light = torchlight in the gap + boot shadows moving
function door19g(x, base, s, t, o) { o = o || {}; let g = `<g transform="translate(${x},${base}) scale(${s})" stroke="${INK}" stroke-width="7">`;
  g += `<path d="M-260 0 L-260 -900 Q0 -1080 260 -900 L260 0Z" fill="#5a4a46"/><path d="M-220 0 L-220 -880 Q0 -1030 220 -880 L220 0Z" fill="#5a3a22"/>`;
  g += [-150, -50, 50, 150].map(xx => `<path d="M${xx} 0 L${xx} -950" stroke="#3a2414" stroke-width="5"/>`).join('');
  g += [-760, -420, -120].map(yy => `<rect x="-220" y="${yy}" width="440" height="34" fill="#3a3a40" stroke-width="4"/>` + [-180, -90, 0, 90, 180].map(xx => `<circle cx="${xx}" cy="${yy + 17}" r="9" fill="#8a8a90" stroke-width="3"/>`).join('')).join('');
  g += `<circle cx="150" cy="-440" r="26" fill="none" stroke="#8a8a90" stroke-width="10"/><rect x="134" y="-470" width="32" height="20" fill="#3a3a40" stroke-width="3"/>`;
  g += `</g>`;
  if (o.light) { const a = o.light * (.75 + .25 * Math.sin(t * 9) * Math.sin(t * 4.3));
    g += `<rect x="${x - 220 * s}" y="${base - 10}" width="${440 * s}" height="12" fill="#ffb040" opacity="${a}"/><path d="M${x - 260 * s} ${base} L${x + 260 * s} ${base} L${x + 520 * s} ${base + 260 * s} L${x - 520 * s} ${base + 260 * s}Z" fill="#ffb040" opacity="${a * .25}"/>`;
    if (o.boots) for (let i = 0; i < 3; i++) { const bx = x + ((t * 120 + i * 160) % (440 * s)) - 220 * s; g += `<rect x="${bx}" y="${base - 10}" width="${40 * s}" height="12" fill="#1a0e08" opacity=".85"/>`; } }
  return g; }
// close view of the door from inside, torchlight under it, boots
function door19(t, lt, o) { o = o || {}; let g = tiles19(0, 0, 1920, 900, 110) + `<rect width="1920" height="900" fill="#0a0c18" opacity=".55"/><rect y="900" width="1920" height="180" fill="#2a1e1a"/>`;
  g += door19g(960, 900, .92, t, { light: o.light === undefined ? prog(lt, .2, 1.2) : o.light, boots: true });
  if (o.glow) g += `<rect width="1920" height="1080" fill="#ff9a40" opacity="${.06 + .03 * Math.sin(t * 9)}"/>`;
  return g; }
// corridor of arches with Janissaries carrying torches, walking toward the camera
function corridor19(t, lt, o) { o = o || {}; let g = `<rect width="1920" height="1080" fill="#14121c"/>`;
  for (let k = 6; k >= 0; k--) { const sc = Math.pow(.72, k), w = 1500 * sc, h = 1000 * sc, x0 = 960 - w / 2, y0 = 560 - h * .55;
    g += `<g stroke="${INK}" stroke-width="${Math.max(2, 7 * sc)}"><path d="M${x0 - 60 * sc} ${y0 + h} L${x0 - 60 * sc} ${y0} L${x0 + w + 60 * sc} ${y0} L${x0 + w + 60 * sc} ${y0 + h}Z" fill="${['#2e2a3a', '#36303e'][k % 2]}"/><path d="M${x0} ${y0 + h} L${x0} ${y0 + h * .35} Q${960} ${y0 - h * .1} ${x0 + w} ${y0 + h * .35} L${x0 + w} ${y0 + h}Z" fill="#0c0a12"/></g>`;
    g += `<path d="M${x0 + w * .16} ${y0 + h * .3} Q960 ${y0 - h * .02} ${x0 + w * .84} ${y0 + h * .3}" stroke="#d8a83a" stroke-width="${Math.max(1, 5 * sc)}" fill="none" opacity=".5"/>`; }
  g += `<path d="M0 1080 L700 600 L1220 600 L1920 1080Z" fill="#3a2e2a"/>` + [...Array(8)].map((_, i) => `<path d="M${-200 + i * 330} 1080 L${760 + i * 57} 600" stroke="#000" stroke-width="3" opacity=".2"/>`).join('');
  // Janissaries: rows walking in, torches
  const adv = (o.adv === undefined ? 1 : o.adv) * E(lt / 4);
  const rows = [[.42, 680, [820, 1100]], [.62, 790, [700, 1220]], [.9, 960, [560, 1360]]];
  rows.forEach(([s0, y0, xs], ri) => { const s = s0 * (1 + .25 * adv), y = y0 + 80 * adv * (ri + 1) * .5;
    xs.forEach((x, j) => { const xx = 960 + (x - 960) * (1 + .2 * adv); g += Q('jan', xx, y, s, { pose: 'walk', walk: t * .8 + j * .5 + ri, expr: 'determined', flip: x > 960, noShadow: false });
      if ((ri + j) % 2 === 0) g += torch14(xx + (x > 960 ? -60 : 60) * s, y - 360 * s, t, s * 1.2); }); });
  g += `<rect width="1920" height="1080" fill="#ff9a40" opacity="${.05 + .02 * Math.sin(t * 9)}"/>`;
  return g; }
// one of two cushions: 'death' = a silk cord on red; 'crown' = the sultan's turban on green
function cushion19(t, lt, kind) { const d = kind === 'death'; let g = `<rect width="1920" height="1080" fill="${d ? '#140a0c' : '#0c140e'}"/>`;
  g += tiles19(0, 0, 1920, 700, 120) + `<rect width="1920" height="700" fill="#000" opacity=".6"/><rect y="700" width="1920" height="380" fill="#2a1e1a"/>`;
  g += `<circle cx="960" cy="640" r="520" fill="${d ? '#ff6a4a' : '#ffe08a'}" opacity=".12"/>`;
  g += `<g stroke="${INK}" stroke-width="7"><path d="M560 760 Q520 640 640 600 L1280 600 Q1400 640 1360 760 Q1400 880 1280 900 L640 900 Q520 880 560 760Z" fill="${d ? '#8a1a1e' : '#1e5a3a'}"/><path d="M640 600 L1280 600" stroke="${d ? '#c8302a' : '#2a8a5a'}" stroke-width="10"/>${[600, 1320].map(x => `<path d="M${x} 760 l-40 40 M${x} 760 l-40 -30" stroke="#d8a83a" stroke-width="8"/>`).join('')}</g>`;
  if (d) { // coiled silk cord
    g += `<g stroke="#1a0e08" stroke-width="22" fill="none" stroke-linecap="round">${[0, 1, 2].map(i => `<ellipse cx="960" cy="${740 - i * 18}" rx="${210 - i * 40}" ry="${60 - i * 10}"/>`).join('')}</g><g stroke="#e8dcc0" stroke-width="12" fill="none" stroke-linecap="round">${[0, 1, 2].map(i => `<ellipse cx="960" cy="${740 - i * 18}" rx="${210 - i * 40}" ry="${60 - i * 10}"/>`).join('')}<path d="M1170 740 Q1240 800 1220 860"/></g>`;
  } else { // big white turban with plume and jewel
    g += `<g transform="translate(960,700) scale(2.2)" stroke="${INK}" stroke-width="3"><ellipse cx="0" cy="0" rx="120" ry="34" fill="#c8bca4"/><path d="M-110 0 Q-130 -170 0 -180 Q130 -170 110 0 Q0 -40 -110 0Z" fill="#f4ecd8"/>${[0, 1, 2, 3].map(i => `<path d="M-106 ${-22 - i * 34} Q0 ${-72 - i * 26} 106 ${-22 - i * 34}" stroke="#c8bca4" stroke-width="4" fill="none"/>`).join('')}<path d="M-14 -110 L0 -220 L14 -110Z" fill="#2a4a8a"/><path d="M0 -150 Q30 -230 10 -280 Q-20 -230 0 -150Z" fill="#f2ead8"/><circle cx="0" cy="-110" r="16" fill="#b8302a"/><circle cx="0" cy="-110" r="16" fill="none" stroke="${GOLD}" stroke-width="5"/></g>` + glint18(980, 450, 40, t, 2) + glint18(800, 580, 26, t, 4);
  }
  g += `<text x="960" y="1010" text-anchor="middle" font-family="Georgia,serif" font-weight="700" font-size="84" letter-spacing="12" fill="${d ? '#e8705a' : '#ffd860'}" stroke="${INK}" stroke-width="8" paint-order="stroke" opacity="${prog(lt, .3, .7)}">${d ? 'DEATH' : 'THE THRONE'}</text>`;
  return g; }
// palace nursery: cradle under a gilded dome
function cradle19(t, lt) { let g = `<rect width="1920" height="1080" fill="#2a1e2a"/>`;
  g += `<path d="M160 760 L160 420 Q960 -260 1760 420 L1760 760Z" fill="#c8984a" stroke="${INK}" stroke-width="6"/><path d="M300 760 L300 470 Q960 -100 1620 470 L1620 760Z" fill="#a87a3a" opacity=".6"/>`;
  for (let i = 0; i < 16; i++) { const a = Math.PI * (0.1 + i * .053), x = 960 - Math.cos(a) * 640, y = 470 - Math.sin(a) * 520; g += `<rect x="${x - 10}" y="${y - 22}" width="20" height="44" rx="10" fill="#fff4c8"/>`; }
  g += `<path d="M640 0 L560 1080 L1360 1080 L1280 0Z" fill="#fff0c8" opacity=".08"/>`;
  g += `<rect y="760" width="1920" height="320" fill="#4a2a22"/><ellipse cx="960" cy="930" rx="560" ry="110" fill="#7a1e22" stroke="${INK}" stroke-width="5"/>`;
  const rk = Math.sin(t * 1.6) * 3;
  g += `<g transform="translate(960,900) rotate(${rk})" stroke="${INK}" stroke-width="6"><path d="M-260 -40 Q-260 70 0 70 Q260 70 260 -40Z" fill="#8a5a2a"/><path d="M-280 70 Q0 140 280 70" stroke-width="12" fill="none"/><path d="M-240 -40 L240 -40" stroke="#d8a83a" stroke-width="10"/>` +
    `<path d="M-200 -40 Q-150 -110 -60 -90 Q40 -120 180 -50Z" fill="#f2ead8"/><circle cx="-120" cy="-92" r="40" fill="#dcb68e"/><path d="M-160 -112 Q-120 -146 -80 -112" fill="#f2ead8"/><path d="M-136 -92 q6 5 12 0 M-112 -92 q6 5 12 0" fill="none" stroke-width="3"/></g>`;
  g += lamp19(1360, 60, t, .8) + lamp19(560, 60, t + 1, .8);
  return g; }
// ---------- montage objects (no gore: places and objects only)
// the arch: an inscription line being chiselled away
function arch19(t, lt, o) { o = o || {}; let g = sky19('#7aa8d0', '#f0dcb0') + clouds13(t, 160);
  g += `<g stroke="${INK}" stroke-width="7"><rect x="260" y="140" width="1400" height="940" fill="#d8c8a4"/><rect x="230" y="110" width="1460" height="70" fill="#c8b48e"/><path d="M760 1080 L760 620 Q960 420 1160 620 L1160 1080Z" fill="#3a3a4a"/><path d="M340 1080 L340 760 Q450 660 560 760 L560 1080Z M1360 1080 L1360 760 Q1470 660 1580 760 L1580 1080Z" fill="#3a3a4a"/></g>`;
  g += [380, 640, 1280, 1540].map(x => `<rect x="${x - 26}" y="200" width="52" height="880" fill="#e4d6b6" stroke="${INK}" stroke-width="4"/>`).join('');
  g += `<rect x="480" y="220" width="960" height="300" fill="#cebc96" stroke="${INK}" stroke-width="5"/>`;
  const L = ['IMP CAES L SEPTIMIO', 'SEVERO PIO PERTINACI', 'AVG ET IMP CAES', 'P SEPTIMIO GETAE'];
  const k = o.erase === undefined ? prog(lt, .6, 2.2) : o.erase;
  L.forEach((l, i) => { const y = 280 + i * 64, last = i === 3;
    g += `<text x="960" y="${y}" text-anchor="middle" font-family="Georgia,serif" font-weight="700" font-size="46" letter-spacing="6" fill="#4a3a22" opacity="${last ? 1 - k : 1}">${l}</text>`;
    if (last) { g += `<rect x="${600}" y="${y - 44}" width="${720 * k}" height="56" fill="#b8a47e" opacity=".9"/>`; g += [...Array(14)].map((_, j) => `<circle cx="${620 + j * 50}" cy="${y - 18 + (j % 2) * 14}" r="6" fill="#3a2e1e" opacity="${k}"/>`).join('');
      if (k > 0 && k < 1) g += `<g transform="translate(${600 + 720 * k},${y - 30}) rotate(${-30 + Math.sin(t * 30) * 8})" stroke="${INK}" stroke-width="4"><rect x="-8" y="-120" width="16" height="120" fill="#8a8a90"/><rect x="-16" y="-200" width="32" height="90" fill="#7a5a3a"/></g>` + [...Array(6)].map((_, j) => `<circle cx="${600 + 720 * k + (hash(j + Math.floor(t * 12)) - .5) * 60}" cy="${y - 30 + hash(j * 3 + Math.floor(t * 12)) * 50}" r="4" fill="#e8dcc0"/>`).join(''); } });
  return g; }
// a Dutch warship's hull seen from under water: barnacles, a rope running under the keel
function keel19(t, lt) { let g = sky19('#0e3a52', '#06141e');
  g += [...Array(8)].map((_, i) => `<path d="M${200 + i * 220 + Math.sin(t + i) * 30} 0 L${120 + i * 220} 1080" stroke="#8ac8e0" stroke-width="${30 + i % 3 * 20}" opacity=".05"/>`).join('');
  g += `<rect width="1920" height="160" fill="#4a8aa8" opacity=".5"/><path d="M0 160 ${[...Array(20)].map((_, i) => `Q${i * 100 + 50} ${150 + Math.sin(t * 2 + i) * 10} ${i * 100 + 100} 160`).join(' ')} L1920 0 L0 0Z" fill="#7ab8d0" opacity=".5"/>`;
  g += `<g stroke="${INK}" stroke-width="7"><path d="M-100 100 Q960 760 2020 100 L2020 -20 L-100 -20Z" fill="#3a2a1e"/><path d="M-100 100 Q960 760 2020 100" stroke="#1a120a" stroke-width="30" fill="none"/></g>`;
  g += [...Array(70)].map((_, i) => { const x = hash(i) * 1920, y0 = 100 + 330 * (1 - Math.pow((x - 960) / 1060, 2)) - 12 - hash(i * 3) * 50; const r = 8 + hash(i * 5) * 10; return `<g stroke="${INK}" stroke-width="2"><ellipse cx="${x}" cy="${y0}" rx="${r}" ry="${r * .7}" fill="#6a6458"/><ellipse cx="${x + r}" cy="${y0 + 4}" rx="${r * .6}" ry="${r * .45}" fill="#7a7466"/><circle cx="${x}" cy="${y0 - 2}" r="${r * .3}" fill="#2a261e"/></g>`; }).join('');
  g += `<path d="M-100 ${600 + Math.sin(t) * 10} Q960 ${980 + Math.sin(t * 1.2) * 14} 2020 ${600 + Math.sin(t + 1) * 10}" stroke="#c8a86a" stroke-width="12" fill="none"/><path d="M-100 ${600 + Math.sin(t) * 10} Q960 ${980 + Math.sin(t * 1.2) * 14} 2020 ${600 + Math.sin(t + 1) * 10}" stroke="#8a6a3a" stroke-width="4" stroke-dasharray="14 10" fill="none"/>`;
  g += [...Array(24)].map((_, i) => `<circle cx="${(hash(i) * 1920 + Math.sin(t + i) * 20)}" cy="${1080 - ((t * 60 + hash(i * 7) * 1080) % 1080)}" r="${3 + hash(i * 3) * 6}" fill="none" stroke="#bfe4f2" stroke-width="2" opacity=".5"/>`).join('');
  return g; }
// two wooden boats on a table (a model), with a question mark: the legend that might be fake
function boats19(t, lt, o) { o = o || {}; let g = `<rect width="1920" height="1080" fill="#2a1e16"/><rect y="640" width="1920" height="440" fill="#5a3a22"/>`;
  g += `<circle cx="960" cy="560" r="560" fill="#ffcf7a" opacity=".1"/>`;
  g += [0, 1].map(i => `<g transform="translate(960,${i ? 640 : 720}) scale(${i ? 1 : -1},${i ? -1 : 1}) scale(1.4)" stroke="${INK}" stroke-width="5"><path d="M-300 0 Q-280 90 0 100 Q280 90 300 0Z" fill="${i ? '#8a6a46' : '#7a5a3a'}"/>${[-200, -100, 0, 100, 200].map(x => `<path d="M${x} 6 Q${x} 60 ${x * .9} 90" stroke="#5a3a22" stroke-width="3" fill="none"/>`).join('')}</g>`).join('');
  if (o.q !== false) g += `<text x="1540" y="520" text-anchor="middle" font-family="Georgia,serif" font-weight="700" font-size="300" fill="#e8705a" stroke="${INK}" stroke-width="12" paint-order="stroke" opacity="${prog(lt, .5, 1)}">?</text>`;
  return g; }
// a closed leather sack on a Roman riverbank at dawn
function sack19(t, lt) { let g = sky19('#e8a070', '#ffe2b0') + clouds13(t, 180, '#ffd8b0');
  g += `<path d="M0 560 Q500 520 1000 560 Q1500 590 1920 540 L1920 700 L0 700Z" fill="#7a8a5a"/>` + domeN19(1500, 560, 40, '#c8a878') + `<rect x="1200" y="480" width="200" height="80" fill="#d8c094" stroke="${INK}" stroke-width="4"/>`;
  g += `<rect y="640" width="1920" height="240" fill="#4a7a8a"/>` + [...Array(12)].map((_, i) => `<path d="M${(i * 170 + t * 20) % 2100 - 100} ${670 + (i % 4) * 50} q40 -8 80 0" stroke="#ffe8c0" stroke-width="3" fill="none" opacity=".5"/>`).join('');
  g += `<path d="M0 860 Q600 820 1200 870 Q1600 890 1920 850 L1920 1080 L0 1080Z" fill="#8a7a4a"/>` + [...Array(18)].map((_, i) => `<path d="M${i * 110} 880 q6 -40 ${10 + Math.sin(t * 2 + i) * 6} -70" stroke="#5a6a3a" stroke-width="5" fill="none"/>`).join('');
  g += `<g transform="translate(900,980)" stroke="${INK}" stroke-width="6"><path d="M-140 0 Q-180 -150 -80 -230 Q0 -270 80 -230 Q180 -150 140 0Z" fill="#7a4a2a"/><path d="M-60 -236 Q0 -260 60 -236" stroke="#4a2a14" stroke-width="10" fill="none"/><path d="M-90 -180 Q-60 -120 -80 -40" stroke="#5a3a1a" stroke-width="3" fill="none"/></g>`;
  return g; }
// Westminster gallows from far away, crowd, grey morning
function gallows19(t, lt) { let g = sky19('#7a8088', '#c8c0b0') + clouds13(t, 140, '#9aa0a8');
  g += `<g opacity=".85" stroke="${INK}" stroke-width="5"><rect x="1100" y="300" width="560" height="420" fill="#a89a84"/><path d="M1100 300 L1380 160 L1660 300Z" fill="#6a6058"/>${[...Array(8)].map((_, i) => `<path d="M${1130 + i * 66} 700 L${1130 + i * 66} 420 Q${1160 + i * 66} 370 ${1190 + i * 66} 420 L${1190 + i * 66} 700Z" fill="#5a5048"/>`).join('')}<rect x="1500" y="120" width="70" height="200" fill="#a89a84"/></g>`;
  g += `<rect y="720" width="1920" height="360" fill="#6a6258"/>` + cobbles(760, '#7a7266');
  g += `<g stroke="${INK}" stroke-width="8"><rect x="700" y="360" width="20" height="420" fill="#3a2a1e"/><rect x="980" y="360" width="20" height="420" fill="#3a2a1e"/><rect x="690" y="350" width="320" height="22" fill="#3a2a1e"/><path d="M760 780 L880 400" stroke="#4a3a2a" stroke-width="10"/>${[0, 1, 2, 3, 4, 5, 6, 7].map(i => `<path d="M${770 + i * 14} ${750 - i * 44} l26 0" stroke-width="5"/>`).join('')}<rect x="620" y="740" width="460" height="50" fill="#5a4a3a"/></g>`;
  g += silRow(1000, 120, 26, '#2a2420', 7) + silRow(1080, 150, 20, '#1a1612', 3);
  return g; }
// montage grid: six tiles light up one by one with their numbers
function montage19(t, lt) { let g = `<rect width="1920" height="1080" fill="#0d0b09"/>`;
  const S6 = [['#6', arch19, 'ERASED'], ['#5', keel19, 'UNDER THE SHIP'], ['#4', boats19, 'THE BOATS'], ['#3', sack19, 'THE SACK'], ['#2', gallows19, 'THE GALLOWS'], ['#1', (tt, l) => cage19(tt, l, { expr: 'sad' }), '???']];
  S6.forEach((s, i) => { const c = i % 3, r = Math.floor(i / 3), x = 60 + c * 610, y = 80 + r * 470, a = prog(lt, .25 + i * .75, .55 + i * .75);
    if (a <= 0) return;
    g += `<g opacity="${a}"><clipPath id="mt${i}"><rect x="${x}" y="${y}" width="580" height="330"/></clipPath><g clip-path="url(#mt${i})"><g transform="translate(${x},${y}) scale(${580 / 1920})">${s[1](t, 3)}</g></g><rect x="${x}" y="${y}" width="580" height="330" fill="none" stroke="#d8a83a" stroke-width="5"/>` +
      `<text x="${x + 20}" y="${y + 80}" font-family="Georgia,serif" font-weight="700" font-size="76" fill="#ffd27a" stroke="${INK}" stroke-width="8" paint-order="stroke">${s[0]}</text><text x="${x + 290}" y="${y + 390}" text-anchor="middle" font-family="Poppins" font-weight="700" font-size="34" letter-spacing="5" fill="#f2e6c8">${s[2]}</text></g>`; });
  return g; }
