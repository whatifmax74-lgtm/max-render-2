// EP17 scenes for p1-p9 (all painted in code, era cast via CAST/HATS + Q()).
const DIM17 = a => `<rect width="1920" height="1080" fill="#0d0e12" opacity="${a}"/>`;
const W2 = (lon, lat) => PR15('world2', lon, lat);
const WZ = (lon, lat, z0, z1, d) => lt => { const p = W2(lon, lat); return [p[0], p[1], lerp(z0, z1 === undefined ? z0 : z1, E(lt / (d || 4)))]; };
Object.assign(HATS, {
  chinaK17: (o) => BEARD(o.beardCol || '#1a1210') + `<rect x="-80" y="-150" width="160" height="90" fill="#1a1a1a"/><rect x="-120" y="-160" width="240" height="20" fill="#1a1a1a"/>${[-100, -60, 60, 100].map(x => `<rect x="${x - 4}" y="-140" width="8" height="60" fill="#d8a83a"/>`).join('')}`,
  helmG17: (o) => (o.beard ? BEARD(o.beardCol || '#8a5a2a') : '') + `<path d="M-96 -40 Q-100 -150 0 -156 Q100 -150 96 -40 Q0 -64 -96 -40Z" fill="#7a7a72"/><path d="M-30 -150 L0 -200 L30 -150Z" fill="#7a7a72"/>`,
  norse17: (o) => BEARD(o.beardCol || '#c8883a') + `<path d="M-100 60 Q-118 -120 0 -130 Q118 -120 100 60 L84 40 Q90 -60 0 -70 Q-90 -60 -84 40Z" fill="#c8883a"/>`,
});
Object.assign(CAST, {
  chA17: { hat: 'chinaK17', hairStyle: 'none', beard: true, look: LK('#a8781e', '#c8922a', '#dcaa3a', '#5a2a1a', '#c8302a', { skin1: '#e2b88e' }) },
  chB17: { hat: 'chinaK17', hairStyle: 'none', beard: true, look: LK('#2a4a7a', '#365e94', '#4874ae', '#2a1a1a', '#c8302a', { skin1: '#e2b88e' }) },
  goth17: { hat: 'helmG17', hairStyle: 'none', beard: true, look: LK('#4a5a3a', '#5e704a', '#768a5e', '#3a2a1a', '#8a8a86') },
  norse17: { hat: 'norse17', hairStyle: 'none', look: LK('#6a3a22', '#844a2e', '#9e5e3a', '#4a3a2a', '#c8bca4', { skin1: '#f0d0b0' }) },
  kid17: { hat: 'bare', hairStyle: 'curly', s: .7, look: LK('#8a7a5a', '#a08e6a', '#b8a47e', '#5a4a3a', '#c8bca4', { hair: '#4a3a2a' }) },
  doc17: { hat: 'hood', hoodCol: '#3a3a3a', hairStyle: 'none', beard: true, beardCol: '#6a5a4a', look: LK('#3a3a3a', '#4a4a4a', '#5e5e5e', '#2a2a2a', '#c8bca4') },
});
// ---- world 535: Rome (red), Persia (purple), China split, Scandinavia gold
const G535 = { rome: { lon: 26, lat: 37, r: 70, sx: 1.6, sy: .9, seed: 2 }, pers: { lon: 52, lat: 33, r: 70, sx: 1.2, sy: .9, c: '#7a3a9a', seed: 4 }, chW: { lon: 106, lat: 36, r: 38, c: '#d8a020', seed: 6 }, chE: { lon: 116, lat: 37, r: 34, c: '#3a6ab8', seed: 8 }, chS: { lon: 113, lat: 28, r: 46, c: '#3a9a5a', seed: 9 }, scan: { lon: 14, lat: 61, r: 40, sx: .8, sy: 1.4, c: '#e8b020', seed: 3 } };
function map535(t, lt, keys, o) { o = o || {}; return world17(t, lt, Object.assign({ glow: keys.map((k, i) => Object.assign({ at: .2 + i * .25 }, G535[k])) }, o)); }
// ---- farm outside Rome: wheat (k=0 green, 1 gold), barn
function wheat17(t, y0, n, gold, s) { let g = ''; const col = gold ? '#e0b040' : '#7aa848', st = gold ? '#b8902a' : '#5a8a3a';
  for (let i = 0; i < n; i++) { const x = hash(i * 3) * 1980 - 30, y = y0 + hash(i * 7) * 380, sw = Math.sin(t * 1.5 + x * .01) * 8, h = (60 + hash(i) * 40) * (s || 1);
    g += `<path d="M${x} ${y} Q${x + sw * .5} ${y - h * .5} ${x + sw} ${y - h}" stroke="${st}" stroke-width="4" fill="none"/><ellipse cx="${x + sw}" cy="${y - h - 14}" rx="7" ry="20" fill="${col}" stroke="${st}" stroke-width="2"/>`; } return g; }
function barn17(x, y, s) { return `<g transform="translate(${x},${y}) scale(${s})" stroke="${INK}" stroke-width="6"><rect x="-200" y="-220" width="400" height="220" fill="#9a6a3a"/><path d="M-240 -210 L0 -380 L240 -210Z" fill="#7a4a2a"/><rect x="-60" y="-140" width="120" height="140" fill="#4a2e1a"/><path d="M-60 -140 L60 0 M60 -140 L-60 0" stroke="#7a5a3a" stroke-width="5"/>${[0, 1, 2].map(i => `<path d="M${-180 + i * 30} -20 l14 -50 l14 50" fill="#e0c060" stroke-width="3"/>`).join('')}</g>`; }
function farm17(t, lt, o) { o = o || {}; const gold = o.gold || 0, dim = o.dim || 0;
  let g = dim ? skyDim17(1) + sun17(1500, 200, 52, 1, t) + haze17(.5) : sky13('#86b6dc', '#f0e2c0') + sun17(1500, 180, 60, 0, t) + clouds13(t, 160) + birds13(t, 4, 160, 5);
  g += hills(520, '#9aaa6a', 8) + (o.goths ? silRow(560, 60, 30, '#4a4a48', 4, true) + smoke(t, 600, 520, 300, 180, 3, '#8a8480') : '') + land(600, gold ? '#c8a050' : '#8aa85a', gold ? '#b89040' : '#7a984a');
  g += cypress13(200, 640, .5) + cypress13(1760, 640, .45) + (o.barn ? barn17(1450, 760, .9) : '') + wheat17(t, 700, 120, gold);
  if (o.who !== false) g += Q(o.who || 'farm17', o.x || 800, o.y || 1060, o.s || .8, Object.assign({ expr: o.expr || 'neutral', blink: t }, o.qo || {}));
  return g + (dim ? haze17(.25) : ''); }
// close-up: a hand squeezing a head of wheat (green or gold)
function wheatCU17(t, lt, o) { o = o || {}; const gold = o.gold, sq = Math.sin(clamp(prog(lt, .3, 1.2)) * Math.PI) * .12;
  let g = (o.dim ? sky13('#8a96a2', '#cfcbc0') : sky13('#86b6dc', '#f0e2c0')) + wheat17(t, 820, 40, gold, 2.2);
  const col = gold ? '#e8b840' : '#86b450', st = gold ? '#b8902a' : '#5a8a3a';
  // big wheat head, center-left; the hand comes in from the right and pinches the lower grains
  g += `<g transform="translate(860,620) rotate(-6)" stroke="${INK}" stroke-width="6"><path d="M0 520 Q10 300 0 60" stroke="${st}" stroke-width="18" fill="none"/>${[...Array(11)].map((_, i) => `<ellipse cx="${(i % 2 ? 1 : -1) * 40}" cy="${60 - i * 42}" rx="${38 * (i < 3 ? 1 - sq : 1)}" ry="58" fill="${col}" transform="rotate(${(i % 2 ? 1 : -1) * 18} ${(i % 2 ? 1 : -1) * 40} ${60 - i * 42})"/>`).join('')}${[...Array(10)].map((_, i) => `<path d="M${(i % 2 ? 1 : -1) * 50} ${30 - i * 42} l${(i % 2 ? 1 : -1) * 60} -70" stroke="${st}" stroke-width="3"/>`).join('')}</g>`;
  g += `<g transform="translate(${1010 - sq * 60},640)" stroke="${INK}" stroke-width="7"><path d="M0 -40 Q-60 -60 -110 -30 Q-140 0 -100 20 L-20 10 Q-80 40 -90 70 Q-60 90 0 60 L60 60 Q160 70 260 40 L300 160 L40 180 Q-10 150 0 110Z" fill="#d8a07a"/><path d="M-100 20 Q-60 0 -20 10 M-90 70 Q-50 50 0 60" stroke="#a8704a" stroke-width="5" fill="none"/><path d="M260 40 L520 0 L560 200 L300 160Z" fill="#8a7a5a"/></g>`;
  return g; }
// ---- writer at a desk (Procopius / Cassiodorus): o.who, o.light ('dim'), o.text on the page
function desk17(t, lt, o) { o = o || {}; let g = `<rect width="1920" height="1080" fill="${o.wall || '#6a5a48'}"/>` + [...Array(10)].map((_, i) => `<rect x="${i * 200 - 20}" y="0" width="8" height="760" fill="#000" opacity=".08"/>`).join('');
  g += `<g stroke="${INK}" stroke-width="7"><rect x="1240" y="120" width="420" height="440" rx="200" fill="#a8b4c0"/><path d="M1450 120 L1450 560 M1240 340 L1660 340" stroke-width="6"/></g>` + sun17(1450, 260, 50, o.bright ? 0 : 1, t) + `<path d="M1300 200 L1600 200 L1900 1080 L700 1080Z" fill="#d8e0e8" opacity=".08"/>`;
  g += `<rect y="760" width="1920" height="320" fill="#4a3a2a"/><g stroke="${INK}" stroke-width="6"><rect x="140" y="700" width="1100" height="50" fill="#7a5232"/><path d="M360 694 L860 670 L900 704 L380 716Z" fill="#efe2bc"/></g>`;
  const k = prog(lt, .3, 2.5); for (let i = 0; i < 5; i++) g += `<path d="M${420 + i * 4} ${680 + i * 5} L${lerp(420, 840, clamp(k * 5 - i))} ${676 + i * 5}" stroke="#3a2a1e" stroke-width="3"/>`;
  g += `<path d="M${lerp(430, 830, k)} 640 L${lerp(450, 850, k)} 690" stroke="#e8e0c8" stroke-width="8"/>`;
  return g + Q(o.who || 'scholar', o.x || 1000, o.y || 1260, o.s || 1.15, { expr: o.expr || 'worried', blink: t, flip: o.flip }); }
// sour green grapes on the vine in autumn
function grapes17(t, lt) { let g = skyDim17(1) + sun17(1600, 180, 46, 1, t) + haze17(.5) + land(760, '#8a8a5a', '#7a7a4a');
  g += `<path d="M-20 300 Q600 260 1100 330 Q1500 380 1940 300" stroke="#5a3a22" stroke-width="22" fill="none"/>` + [200, 700, 1200, 1700].map(x => `<path d="M${x} 300 Q${x + 60} 360 ${x + 30} 420" stroke="#5a3a22" stroke-width="10" fill="none"/><path d="M${x - 40} 330 q60 -70 120 0 q-60 40 -120 0Z" fill="#7a8a3a" stroke="${INK}" stroke-width="4"/>`).join('');
  for (let b = 0; b < 3; b++) { const cx = 520 + b * 440, cy = 520; for (let i = 0; i < 14; i++) { const r = Math.floor(Math.sqrt(i * 2)), x = cx + (i % (r + 2) - r / 2) * 44, y = cy + r * 40; g += `<circle cx="${x}" cy="${y}" r="26" fill="#9ab84a" stroke="${INK}" stroke-width="4"/><circle cx="${x - 8}" cy="${y - 8}" r="6" fill="#d8e8a8" opacity=".7"/>`; } }
  return g; }
// Belisarius rides into Rome under the weak sun
function romeGate17(t, lt) { let g = skyDim17(1) + sun17(1500, 200, 54, 1, t) + haze17(.45);
  g += `<g stroke="${INK}" stroke-width="7" fill="#b8a888"><rect x="-20" y="380" width="760" height="520"/><rect x="1180" y="380" width="760" height="520"/>${[0, 1, 2, 3, 4, 5, 6].map(i => `<rect x="${i * 110 - 10}" y="340" width="60" height="50"/><rect x="${1190 + i * 110}" y="340" width="60" height="50"/>`).join('')}<path d="M740 900 L740 420 Q960 220 1180 420 L1180 900Z" fill="#9a8a6a"/><path d="M800 900 L800 470 Q960 320 1120 470 L1120 900Z" fill="#3a3028"/></g>`;
  g += `<rect y="900" width="1920" height="180" fill="#8a7a62"/>` + banner13(700, 260, 300, '#a43a30', t) + banner13(1220, 260, 300, '#62287a', t + 1);
  g += crowd13(t, 1010, .55, ['defB'], 9, 4, { oo: { spear: 1 } }) + Q('beli', lerp(820, 960, E(lt / 4)), 1000, .78, { expr: 'determined', sword: 1, blink: t });
  return g; }
// thermometer card (summer temperature drop)
function thermo17(t, lt) { const k = E(prog(lt, .3, 2)); let g = skyDim17(1) + haze17(.6) + DIM17(.35);
  g += `<g transform="translate(700,540)" stroke="${INK}" stroke-width="8"><rect x="-40" y="-330" width="80" height="560" rx="40" fill="#efe8da"/><circle cx="0" cy="270" r="80" fill="#c8302a"/><rect x="-22" y="${lerp(-260, -40, k)}" width="44" height="${lerp(530, 310, k)}" fill="#c8302a" stroke="none"/>${[0, 1, 2, 3, 4, 5].map(i => `<path d="M40 ${-250 + i * 80} l30 0" stroke-width="5"/>`).join('')}</g>`;
  g += `<g opacity="${prog(lt, .8, 1.3)}"><text x="1240" y="520" text-anchor="middle" font-family="Georgia,serif" font-weight="700" font-size="120" fill="#cfe6ff" stroke="${INK}" stroke-width="10" paint-order="stroke">−1.5 to −2.5 °C</text><text x="1240" y="610" text-anchor="middle" font-family="Poppins" font-weight="700" font-size="40" letter-spacing="6" fill="#f2e6c8">SUMMERS IN EUROPE</text></g>`;
  return g; }
// tree-ring cross-section; thin = highlight the thin rings of 536-545
function rings17(t, lt, o) { o = o || {}; const thin = o.thin ? prog(lt, .3, 1) : 0; let g = `<rect width="1920" height="1080" fill="#3a2e24"/>` + `<rect width="1920" height="1080" fill="#000" opacity=".25"/>`;
  g += `<g transform="translate(960,560)"><circle r="460" fill="#6a4a2a" stroke="${INK}" stroke-width="10"/><circle r="430" fill="#c89a62"/>`;
  let r = 20; const rs = []; for (let i = 0; i < 40; i++) { const w = (i >= 26 && i <= 29) ? 3 : 8 + (hash(i * 5) * 6); r += w; rs.push([r, i >= 26 && i <= 29]); }
  rs.forEach(([rr, th]) => { if (rr < 428) g += `<circle r="${rr}" fill="none" stroke="${th && thin ? '#ff5a3a' : '#8a6238'}" stroke-width="${th && thin ? 5 : 3}" opacity="${th && thin ? 1 : .8}"/>`; });
  g += `<path d="M0 0 L${430 * Math.cos(.4)} ${430 * Math.sin(.4)}" stroke="#5a3a1e" stroke-width="5"/></g>`;
  if (thin) g += `<g opacity="${thin}"><path d="M1240 360 L1500 240" stroke="#ff5a3a" stroke-width="6"/><text x="1520" y="240" font-family="Georgia,serif" font-weight="700" font-size="64" fill="#ffb08a" stroke="${INK}" stroke-width="8" paint-order="stroke">536</text></g>`;
  return g; }
// Irish monk writing the annal (o.text on the page)
function annal17(t, lt, o) { o = o || {}; let g = ireland17(t, 9).replace(/<g transform="translate\(1560[^]*$/, '');
  g += `<g transform="translate(700,640) rotate(-4)" stroke="${INK}" stroke-width="7"><rect x="-380" y="-220" width="760" height="440" fill="#efe2bc"/><text x="-320" y="-130" font-family="Georgia,serif" font-weight="700" font-size="44" fill="#6a1a14" stroke="none">${o.year || 'AD 536'}</text>${[0, 1, 2].map(i => `<path d="M-320 ${-60 + i * 50} L320 ${-60 + i * 50}" stroke="#c8b48a" stroke-width="3"/>`).join('')}<text x="0" y="${130}" text-anchor="middle" font-family="Georgia,serif" font-style="italic" font-weight="700" font-size="${70}" fill="#2a1a10" stroke="none" opacity="${prog(lt, .4, 1)}">${o.text || 'Failure of bread.'}</text></g>`;
  return g + Q('monk', 1500, 1500, 1.5, { expr: 'sad', blink: t, flip: true }); }
// market with a price board going up / bread line
function prices17(t, lt) { const k = prog(lt, .2, 2); let g = bgCity(t, { tod: 'grey', busy: 4, market: true }) + haze17(.45);
  g += `<g stroke="${INK}" stroke-width="7"><rect x="660" y="300" width="600" height="380" fill="#5a3a22"/><rect x="690" y="330" width="540" height="320" fill="#2a2a26"/></g><text x="960" y="420" text-anchor="middle" font-family="Georgia,serif" font-weight="700" font-size="54" fill="#efe2bc">BREAD</text><text x="960" y="560" text-anchor="middle" font-family="Georgia,serif" font-weight="700" font-size="${110 + 20 * k}" fill="${k > .5 ? '#ff6a4a' : '#efe2bc'}">${Math.round(lerp(2, 12, E(k)))}×</text><path d="M1180 600 L1180 ${lerp(600, 400, E(k))}" stroke="#ff6a4a" stroke-width="14"/><path d="M1150 ${lerp(600, 400, E(k)) + 20} L1180 ${lerp(600, 400, E(k)) - 20} L1210 ${lerp(600, 400, E(k)) + 20}Z" fill="#ff6a4a"/>`;
  return g + GRP([['townM', 400, 1040, .7, { expr: 'worried' }], ['townW', 1500, 1040, .7, { expr: 'sad', flip: true }]]); }
function breadline17(t, lt) { let g = bgCity(t, { tod: 'grey', busy: 0, market: false }) + haze17(.5) + `<g stroke="${INK}" stroke-width="6"><rect x="1500" y="700" width="300" height="140" fill="#7a5a3a"/><rect x="1530" y="660" width="240" height="40" fill="#5a3a22"/></g>`;
  const L = ['townW', 'townM', 'kid17', 'fisher', 'townW', 'mason', 'townM']; L.forEach((w, i) => { g += Q(w, 1380 - i * 180, 1000 + (i % 2) * 14, .62, { expr: i % 3 ? 'sad' : 'worried', flip: false, blink: t + i }); });
  return g; }
// a volcano (o.q: label "?"; o.tropic: palms; o.big)
function volcano17(t, lt, o) { o = o || {}; const e = clamp(prog(lt, .1, .8)); let g = o.night ? sky13('#1a1418', '#5a2a1a') : sky13('#6a7484', '#c8b4a0');
  g += `<path d="M300 1080 L840 380 Q960 340 1080 380 L1620 1080Z" fill="#5a4a42" stroke="${INK}" stroke-width="8"/><path d="M840 380 Q960 420 1080 380 L1040 470 Q960 440 880 470Z" fill="#ff7a2a"/>`;
  for (let i = 0; i < 9; i++) { const k = ((t * .35 + i / 9) % 1); g += `<ellipse cx="${960 + Math.sin(i * 2 + t) * 60 + k * (i % 2 ? 160 : -120)}" cy="${380 - k * 520 * e}" rx="${80 + k * 260}" ry="${60 + k * 160}" fill="${i % 3 ? '#4a4240' : '#6a5e58'}" opacity="${(1 - k) * .85 * e}"/>`; }
  g += [...Array(14)].map((_, i) => { const k = (t * .8 + i / 14) % 1, a = (i / 14) * Math.PI; return `<circle cx="${960 + Math.cos(a) * 400 * k}" cy="${380 - Math.sin(a) * 420 * k + k * k * 300}" r="8" fill="#ff8a3a" opacity="${(1 - k) * e}"/>`; }).join('');
  if (o.tropic) g += [180, 1740].map(x => `<g stroke="${INK}" stroke-width="5"><path d="M${x} 1080 Q${x + 20} 860 ${x} 760" stroke="#6a4a2a" stroke-width="20" fill="none"/>${[0, 1, 2, 3, 4].map(i => `<path d="M${x} 760 Q${x - 120 + i * 60} ${700 + Math.abs(i - 2) * 30} ${x - 170 + i * 85} ${780 + Math.abs(i - 2) * 30}" stroke="#3a7a3a" stroke-width="16" fill="none"/>`).join('')}</g>`).join('');
  if (o.q) g += `<text x="960" y="200" text-anchor="middle" font-family="Georgia,serif" font-weight="700" font-size="140" fill="#ffd27a" stroke="${INK}" stroke-width="10" paint-order="stroke" opacity="${prog(lt, .6, 1)}">${o.q}</text>`;
  return g; }
// timeline bar 536 -> 660
function lalia17(t, lt) { const k = E(prog(lt, .3, 2.2)); let g = skyDim17(1) + haze17(.5) + DIM17(.4);
  g += `<rect x="260" y="520" width="1400" height="40" rx="20" fill="#3a3e46" stroke="${INK}" stroke-width="5"/><rect x="260" y="520" width="${1400 * k}" height="40" rx="20" fill="#8ab8e8"/>` + snow17(t, 30, .6, 9);
  g += `<text x="260" y="470" text-anchor="middle" font-family="Georgia,serif" font-weight="700" font-size="64" fill="#f2e6c8" stroke="${INK}" stroke-width="8" paint-order="stroke">536</text><text x="1660" y="470" text-anchor="middle" font-family="Georgia,serif" font-weight="700" font-size="64" fill="#f2e6c8" stroke="${INK}" stroke-width="8" paint-order="stroke" opacity="${k}">~660</text>`;
  g += `<text x="960" y="680" text-anchor="middle" font-family="Poppins" font-weight="700" font-size="48" letter-spacing="6" fill="#cfe6ff" opacity="${prog(lt, .6, 1.2)}">THE LATE ANTIQUE LITTLE ICE AGE</text>`;
  return g; }
// comet / asteroid sky
function comet17(t, lt, o) { o = o || {}; const k = E(prog(lt, .1, 2.5)); let g = sky13('#0a0c1a', '#2a2a3e') + stars(80, 11);
  const x = lerp(1700, 700, k), y = lerp(150, 520, k);
  if (o.rock) g += `<g transform="translate(${x},${y})"><path d="M0 0 L520 -260" stroke="#ff9a4a" stroke-width="40" opacity=".35" filter="url(#b10)"/><circle r="60" fill="#6a5a50" stroke="${INK}" stroke-width="6"/><circle cx="-14" cy="-10" r="14" fill="#4a3e38"/></g>`;
  else g += `<g transform="translate(${x},${y})"><path d="M0 0 L620 -300" stroke="#cfe6ff" stroke-width="60" opacity=".35" filter="url(#b10)"/><path d="M0 0 L520 -230" stroke="#fff" stroke-width="10" opacity=".7"/><circle r="26" fill="#fff"/></g>`;
  return g + `<g opacity=".9">${skyline13(1000, '#141016')}</g>`; }
// ---- plague: Pelusium harbor, grain sacks, rats
function rat17(x, y, s, t) { const b = Math.sin(t * 10 + x) * 3; return `<g transform="translate(${x},${y + b}) scale(${s})" stroke="${INK}" stroke-width="4"><ellipse cx="0" cy="0" rx="60" ry="30" fill="#5a524a"/><circle cx="56" cy="-8" r="22" fill="#5a524a"/><circle cx="66" cy="-14" r="4" fill="#ff4a3a" stroke="none"/><circle cx="48" cy="-28" r="9" fill="#8a7a72"/><path d="M-60 0 Q-120 -30 -160 10" stroke="#8a7a72" stroke-width="5" fill="none"/></g>`; }
function sack17(x, y, s) { return `<g transform="translate(${x},${y}) scale(${s})" stroke="${INK}" stroke-width="5"><path d="M-70 0 Q-80 -120 -40 -150 L40 -150 Q80 -120 70 0Z" fill="#c8b07a"/><path d="M-40 -150 Q0 -170 40 -150" stroke-width="7" fill="none"/></g>`; }
function port17(t, lt, o) { o = o || {}; let g = bgSea(t, { city: false }) + (o.dim ? haze17(.4) : '') + `<path d="M1300 600 Q1600 560 1960 580 L1960 640 L1300 620Z" fill="#c8b07a"/>`;
  g += [1400, 1560, 1760].map(x => `<g stroke="${INK}" stroke-width="4"><path d="M${x} 600 Q${x + 10} 500 ${x} 440" stroke="#6a4a2a" stroke-width="12" fill="none"/>${[0, 1, 2, 3].map(i => `<path d="M${x} 440 Q${x - 60 + i * 40} ${410 + Math.abs(i - 1.5) * 10} ${x - 90 + i * 60} ${460}" stroke="#3a7a3a" stroke-width="10" fill="none"/>`).join('')}</g>`).join('');
  g += ship13(700, 800, .8, t) + `<rect x="0" y="900" width="1920" height="180" fill="#8a6a4a"/><path d="M0 900 L1920 900" stroke="${INK}" stroke-width="6"/>` + [200, 340, 480, 1300, 1450].map((x, i) => sack17(x, 980, .8 + (i % 2) * .15)).join('');
  if (o.rats) g += rat17(lerp(1100, 760, E(lt / 3)), 960, .9, t) + rat17(lerp(1300, 980, E(lt / 3.5)), 990, .7, t + 1);
  return g; }
// a flea under magnification
function flea17(t, lt) { let g = `<rect width="1920" height="1080" fill="#e8e0d0"/><circle cx="960" cy="540" r="440" fill="#f6f0e2" stroke="${INK}" stroke-width="18"/>`;
  g += `<g transform="translate(960,560) scale(${1 + .03 * Math.sin(t * 3)})" stroke="${INK}" stroke-width="7"><ellipse cx="0" cy="0" rx="220" ry="140" fill="#7a4a22"/><ellipse cx="-160" cy="-40" rx="80" ry="60" fill="#8a5a2a"/>${[-100, 0, 100].map((x, i) => `<path d="M${x} 110 L${x - 40 + i * 20} 260 L${x - 90 + i * 30} 270" fill="none" stroke-width="10"/>`).join('')}<path d="M-230 -60 L-300 -20" stroke-width="8"/></g>`;
  return g + `<text x="960" y="1040" text-anchor="middle" font-family="Poppins" font-weight="700" font-size="40" letter-spacing="6" fill="${INK}">THE PLAGUE FLEA</text>`; }
// empty street at night / plague street
function plagueSt17(t, lt, o) { o = o || {}; return bgCity(t, { tod: o.night ? 'night' : 'grey', busy: 0, market: false }) + haze17(.4) + (o.cross ? [400, 1000, 1500].map(x => `<path d="M${x} 560 l0 140 M${x - 40} 600 l80 0" stroke="#c8302a" stroke-width="14"/>`).join('') : '') + DIM17(.15); }
// bed with a sick person (lying figure: rotated group)
function sick17(t, lt, o) { o = o || {}; let g = bgPalace(t, { throne: false }) + DIM17(.3);
  g += `<g stroke="${INK}" stroke-width="7"><rect x="420" y="700" width="1080" height="120" fill="#6a4a2a"/><rect x="440" y="640" width="1040" height="80" rx="30" fill="#e8e0d0"/><rect x="420" y="540" width="40" height="280" fill="#5a3a22"/></g>`;
  g += `<g transform="translate(560,700) rotate(-90)">${Q(o.who || 'just', 0, 0, .55, { expr: o.better ? 'neutral' : 'sad', blink: o.better ? t : 0 })}</g><path d="M600 640 Q1000 600 1460 650 L1460 720 L600 720Z" fill="#62287a" stroke="${INK}" stroke-width="6"/>`;
  g += Q('doc17', 1400, 980, .7, { expr: 'worried', flip: true, blink: t }) + Q('doc17', 1640, 990, .65, { expr: 'sad', flip: true, blink: t + 1 });
  return g; }
// towers across the Golden Horn at dusk
function towers17(t, lt) { let g = sky13('#2a1e2a', '#7a4a3a') + haze17(.3) + `<rect y="700" width="1920" height="380" fill="#1e2632"/>`;
  g += `<g stroke="${INK}" stroke-width="6" fill="#4a3e38">${[300, 700, 1100, 1500].map((x, i) => `<rect x="${x}" y="${380 + (i % 2) * 40}" width="160" height="${340 - (i % 2) * 40}"/>${[0, 1, 2].map(j => `<rect x="${x + 10 + j * 50}" y="${350 + (i % 2) * 40}" width="40" height="40"/>`).join('')}`).join('')}<rect x="0" y="600" width="1920" height="110" fill="#3a302c"/></g>`;
  return g + smoke(t, 380, 360, 200, 260, 4, '#2a2424') + smoke(t, 1180, 360, 200, 260, 7, '#2a2424'); }
// lab card: tooth + DNA helix
function dna17(t, lt) { let g = `<rect width="1920" height="1080" fill="#e6ecf2"/>` + [...Array(12)].map((_, i) => `<path d="M0 ${i * 90} L1920 ${i * 90}" stroke="#cfd8e2" stroke-width="2"/>`).join('');
  g += `<g transform="translate(560,560)" stroke="${INK}" stroke-width="8"><path d="M-110 -150 Q0 -200 110 -150 Q140 -40 90 20 L70 200 Q50 230 30 200 L0 60 L-30 200 Q-50 230 -70 200 L-90 20 Q-140 -40 -110 -150Z" fill="#f2ead8"/></g>`;
  let d = ''; for (let i = 0; i < 20; i++) { const y = 200 + i * 34, a = Math.sin(i * .6 + t * 2) * 140; d += `<circle cx="${1300 + a}" cy="${y}" r="12" fill="#c8302a"/><circle cx="${1300 - a}" cy="${y}" r="12" fill="#3a6ab8"/><path d="M${1300 + a} ${y} L${1300 - a} ${y}" stroke="#8a8a8a" stroke-width="4"/>`; }
  return g + d + `<text x="1300" y="1000" text-anchor="middle" font-family="Georgia,serif" font-style="italic" font-weight="700" font-size="56" fill="${INK}" opacity="${prog(lt, .5, 1)}">Yersinia pestis</text>`; }
// ---- Scandinavia: snowy farm, gold collar offering, Fimbulwinter wolf
function gold17(x, y, s, t) { return `<g transform="translate(${x},${y}) scale(${s})" stroke="${INK}" stroke-width="5"><ellipse rx="160" ry="110" fill="none" stroke="#e8b830" stroke-width="44"/><ellipse rx="160" ry="110" fill="none" stroke="#ffd860" stroke-width="10" stroke-dasharray="14 22"/><circle cx="0" cy="-110" r="30" fill="#ffd860"/><circle r="${180 + 10 * Math.sin(t * 3)}" fill="#ffd27a" opacity=".15" stroke="none"/></g>`; }
function north17(t, lt, o) { o = o || {}; let g = sky13(o.snow ? '#8a96a4' : '#7aa8d0', o.snow ? '#d8dcdc' : '#e8e0c8') + (o.snow ? sun17(1600, 180, 40, 1, t) : sun17(1600, 180, 50, 0, t)) + hills(560, o.snow ? '#dfe6ea' : '#6a8a4a', 3) + land(640, o.snow ? '#eef2f4' : '#7a9a52', o.snow ? '#e2e8ec' : '#6a8a48');
  g += `<g stroke="${INK}" stroke-width="6"><path d="M700 780 L700 600 Q960 470 1220 600 L1220 780Z" fill="#6a4a2a"/><path d="M660 610 Q960 380 1260 610 Q960 520 660 610Z" fill="${o.snow ? '#f4f8fa' : '#8a6a3a'}"/><rect x="920" y="680" width="80" height="100" fill="#2a1a10"/></g>`;
  if (o.snow) g += snow17(t, 60, .8, 7) + `<path d="M700 780 L1220 600" stroke="#5a3a22" stroke-width="10" opacity=".6"/>`;
  if (o.who) g += Q(o.who, o.x || 1500, 1080, .8, { expr: o.expr || 'sad', blink: t });
  return g; }
function bog17(t, lt) { let g = skyDim17(1) + sun17(1500, 200, 46, 1, t) + haze17(.5) + land(560, '#5a5a3a', '#4a4a32') + `<ellipse cx="960" cy="820" rx="560" ry="140" fill="#2a2a1e" stroke="${INK}" stroke-width="6"/>`;
  const k = E(prog(lt, .3, 2.4)); g += gold17(lerp(1300, 980, k), lerp(560, 820, k), .5 * (1 - k * .3), t);
  return g + Q('norse17', 1560, 1080, .9, { expr: 'sad', flip: true, blink: t, pose: 'hold' }); }
function wolf17(t, lt) { let g = `<rect width="1920" height="1080" fill="#1a1e2e"/>` + stars(60, 13) + `<rect x="80" y="80" width="1760" height="920" fill="none" stroke="#d8a83a" stroke-width="10"/><rect x="110" y="110" width="1700" height="860" fill="none" stroke="#d8a83a" stroke-width="3"/>`;
  const k = (lt * .12) % 1; g += sun17(lerp(1300, 1500, k), 380, 90, .6, t);
  g += `<g transform="translate(${lerp(600, 760, k)},560)" fill="#3a3a44" stroke="#d8a83a" stroke-width="6"><path d="M-260 60 Q-200 -80 0 -60 Q120 -120 220 -100 L300 -140 L280 -60 Q360 -40 340 10 L240 20 Q160 80 40 60 L-60 140 L-90 120 L-40 60 Q-160 80 -240 160 L-270 140Z"/><circle cx="270" cy="-80" r="10" fill="#ffd27a" stroke="none"/></g>`;
  return g + snow17(t, 40, .5, 2); }
// world arrows map (o.arrows in world2 lon/lat)
function moves17(t, lt) { return world17(t, lt, { veil: .3, arrows: [{ from: [80, 45], to: [40, 47], c: '#ffd040', at: .2 }, { from: [30, 52], to: [20, 47], c: '#5ab0e8', at: .7 }, { from: [45, 25], to: [38, 32], c: '#3ac06a', at: 1.2 }] }); }
// ---- ice-core lab: laser slicing, microscope shards, chemistry match
function lab17(t, lt, o) { o = o || {}; let g = `<rect width="1920" height="1080" fill="#cfd8e0"/><rect y="760" width="1920" height="320" fill="#8a96a2"/><rect x="200" y="640" width="1520" height="60" fill="#e8ecf0" stroke="${INK}" stroke-width="6"/>`;
  const x0 = 360, x1 = 1560, y = 590; g += `<rect x="${x0}" y="${y - 40}" width="${x1 - x0}" height="80" rx="40" fill="#cfe8f6" stroke="${INK}" stroke-width="6"/>`;
  for (let i = 0; i < 60; i++) g += `<path d="M${x0 + 20 + i * 20} ${y - 38} L${x0 + 20 + i * 20} ${y + 38}" stroke="#9cc0d8" stroke-width="2"/>`;
  const lx = lerp(x0 + 40, x1 - 40, (lt * .12) % 1); g += `<g stroke="${INK}" stroke-width="6"><rect x="${lx - 50}" y="300" width="100" height="160" fill="#5a5e66"/></g><path d="M${lx} 460 L${lx} ${y - 40}" stroke="#ff2a2a" stroke-width="6"/><circle cx="${lx}" cy="${y - 40}" r="${14 + 4 * Math.sin(t * 20)}" fill="#ff6a5a" opacity=".8"/>`;
  return g + (o.who !== false ? Q('sci17', 1720, 1100, .85, { expr: 'happy', flip: true, blink: t }) : ''); }
function micro17(t, lt) { let g = `<rect width="1920" height="1080" fill="#101418"/><circle cx="960" cy="540" r="460" fill="#d8e6f0"/>`;
  for (let i = 0; i < 14; i++) { const x = 960 + (hash(i * 3) - .5) * 700, y = 540 + (hash(i * 7) - .5) * 700; if (Math.hypot(x - 960, y - 540) < 420) g += `<path d="M${x} ${y} l${20 + hash(i) * 40} ${-10 - hash(i * 2) * 30} l${10 + hash(i * 4) * 30} ${30 + hash(i * 5) * 30}Z" fill="#4a4e5a" stroke="${INK}" stroke-width="4" opacity="${prog(lt, .2 + i * .05, .5 + i * .05)}"/>`; }
  return g + `<circle cx="960" cy="540" r="460" fill="none" stroke="#2a2e36" stroke-width="40"/><text x="960" y="1050" text-anchor="middle" font-family="Poppins" font-weight="700" font-size="40" letter-spacing="6" fill="#efe8d6">VOLCANIC GLASS · SPRING 536</text>`; }
function match17(t, lt) { const k = prog(lt, .6, 1.4); let g = `<rect width="1920" height="1080" fill="#1a1e26"/>`;
  const bars = (x, col, lab) => `<g>${[...Array(6)].map((_, i) => `<rect x="${x + i * 60}" y="${700 - (60 + hash(i * 9) * 300)}" width="44" height="${60 + hash(i * 9) * 300}" fill="${col}"/>`).join('')}<text x="${x + 170}" y="780" text-anchor="middle" font-family="Poppins" font-weight="700" font-size="40" fill="#efe8d6">${lab}</text></g>`;
  g += bars(260, '#8ab8e8', 'GLASS FROM THE ALPS') + bars(1300, '#ff8a4a', 'ROCK FROM ICELAND');
  return g + `<text x="960" y="520" text-anchor="middle" font-family="Georgia,serif" font-weight="700" font-size="120" fill="#7aff8a" opacity="${k}">=</text><text x="960" y="900" text-anchor="middle" font-family="Georgia,serif" font-weight="700" font-size="64" fill="#7aff8a" opacity="${k}">MATCH</text>`; }
// the sulfur veil reflecting sunlight (diagram)
function veilSci17(t, lt) { const k = prog(lt, .2, 1.2); let g = sky13('#05070e', '#14182a') + stars(80, 21);
  g += `<path d="M-200 1080 Q960 620 2120 1080Z" fill="#2a5a8a" stroke="#8ab8e8" stroke-width="6"/><path d="M-200 1080 Q960 520 2120 1080" fill="none" stroke="#c8ccd4" stroke-width="40" opacity="${.55 * k}" filter="url(#b6)"/>`;
  g += sun17(220, 220, 80, 0, t);
  for (let i = 0; i < 5; i++) { const y0 = 200 + i * 40, bx = 700 + i * 160, by = 760 - Math.sin((bx + 200) / 2320 * Math.PI) * 0; g += `<path d="M300 ${y0} L${bx} ${by - 60}" stroke="#ffd860" stroke-width="7"/><path d="M${bx} ${by - 60} L${bx + 260} ${by - 420}" stroke="#ffd860" stroke-width="7" stroke-dasharray="18 12" opacity="${k}"/>`; }
  return g + `<text x="1300" y="260" text-anchor="middle" font-family="Poppins" font-weight="700" font-size="44" letter-spacing="6" fill="#ffd860" opacity="${k}">SUNLIGHT BOUNCED BACK TO SPACE</text>`; }
// ---- recovery: silver smelting, coins, a lively market, the grandson in gold wheat
function smelt17(t, lt) { let g = sky13('#86b6dc', '#f0e2c0') + sun17(1600, 180, 56, 0, t) + hills(520, '#8a8a6a', 5) + land(640, '#9a8a6a', '#8a7a5a');
  g += `<g stroke="${INK}" stroke-width="7"><path d="M760 900 L800 520 L1120 520 L1160 900Z" fill="#8a6a4a"/><rect x="900" y="760" width="120" height="140" fill="#2a1a10"/><ellipse cx="960" cy="840" rx="${40 + 6 * Math.sin(t * 9)}" ry="50" fill="#ff8a2a" stroke="none"/></g>` + smoke(t, 960, 500, 260, 420, 5, '#6a625a');
  return g + Q('mason', 600, 1000, .75, { expr: 'happy', blink: t, pose: 'carry' }) + Q('fisher', 1380, 1000, .75, { expr: 'smile', flip: true, blink: t }); }
// ---- Tambora / 1816 / monitors
function june17(t, lt) { let g = sky13('#8a96a4', '#d8dcdc') + sun17(1500, 180, 46, 1, t) + hills(560, '#e6ecef', 4) + land(640, '#eef2f4', '#e2e8ec');
  g += [300, 800, 1300].map((x, i) => `<g stroke="${INK}" stroke-width="6"><rect x="${x}" y="${560}" width="300" height="220" fill="${['#c84a3a', '#e8e0d0', '#5a7a9a'][i]}"/><path d="M${x - 30} 570 L${x + 150} 430 L${x + 330} 570Z" fill="#f4f8fa"/><rect x="${x + 120}" y="660" width="60" height="120" fill="#4a3a2a"/></g>`).join('');
  return g + snow17(t, 70, .9, 5) + Q('townM', 1700, 1080, .8, { expr: 'shock', flip: true, blink: t }); }
function monitor17(t, lt) { let g = `<rect width="1920" height="1080" fill="#1a2028"/>`;
  [[200, 200], [760, 200], [1320, 200]].forEach(([x, y], i) => { g += `<rect x="${x}" y="${y}" width="420" height="280" rx="14" fill="#0e1418" stroke="#4a5a6a" stroke-width="8"/>`;
    let d = ''; for (let j = 0; j < 40; j++) d += (j ? 'L' : 'M') + (x + 20 + j * 10) + ' ' + (y + 140 + Math.sin(j * .9 + t * 3 + i) * (i === 1 ? 70 : 20) * (hash(j + i * 50) + .3)); g += `<path d="${d}" stroke="${['#5af08a', '#ff9a4a', '#5ab0ff'][i]}" stroke-width="4" fill="none"/>`; });
  return g + `<rect x="0" y="760" width="1920" height="320" fill="#2a323c"/>` + Q('sci17', 760, 1200, 1.1, { expr: 'neutral', blink: t }) + Q('sci17', 1300, 1200, 1.05, { expr: 'happy', flip: true, blink: t + 1 }); }
