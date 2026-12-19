// EP17 536 AD: dim sun, hazy Constantinople, noon market without shadows, summer snow in China,
// cold oven in Ireland, Northern-Hemisphere veil on the satellite map, Alpine glacier + ice core.
const DIMG17 = [['#7a96b4', .14, 'soft-light']];
Object.assign(HATS, {
  straw17: (o) => `<path d="M-150 -40 Q0 -40 150 -40 L0 -170Z" fill="#d8b46a"/><path d="M-150 -40 L150 -40" stroke="#a8843a" stroke-width="8"/>${[-90, -45, 0, 45, 90].map(x => `<path d="M0 -168 L${x} -42" stroke="#b8944a" stroke-width="3"/>`).join('')}`,
});
Object.assign(CAST, {
  cfarm17: { hat: 'straw17', hairStyle: 'none', look: LK('#4a5a6e', '#5e7088', '#7286a0', '#3a3a3a', '#c8bca4', { skin1: '#e0b48a' }) },
  sci17: { hat: 'bare', hairStyle: 'tuft', look: LK('#a8241e', '#c4342a', '#d84a3a', '#2a2a32', '#3a3a42', { hair: '#5a3a22' }) },
  farm17: { hat: 'bare', hairStyle: 'curly', beard: true, beardCol: '#5a4a3a', look: LK('#7a6a4e', '#928060', '#aa9874', '#5a4a3a', '#c8bca4', { hair: '#5a4a3a' }) },
});
// the sun: k = 0 bright and warm, k = 1 pale, bluish, flat (you can stare at it)
function sun17(x, y, r, k, t) { k = clamp(k); const col = k < .5 ? '#ffe9a8' : '#e6eef4';
  const warm = 1 - k;
  return `<circle cx="${x}" cy="${y}" r="${r * 3.2}" fill="#fff4c8" opacity="${.28 * warm}"/><circle cx="${x}" cy="${y}" r="${r * 1.8}" fill="#fff0b0" opacity="${.35 * warm}"/>` +
    `<circle cx="${x}" cy="${y}" r="${r * 1.5}" fill="#c8d8e8" opacity="${.18 * k}"/>` +
    `<circle cx="${x}" cy="${y}" r="${r}" fill="${col}" opacity="${lerp(1, .82, k)}"/>` +
    `<circle cx="${x}" cy="${y}" r="${r}" fill="#9ab4d0" opacity="${.35 * k}"/>` +
    `<circle cx="${x}" cy="${y}" r="${r * .96}" fill="none" stroke="#ffffff" stroke-width="3" opacity="${.5 * k}"/>`; }
// grey-blue hazy sky (k = haze 0..1)
function haze17(k, y0, y1) { return `<rect y="${y0 || 0}" width="1920" height="${(y1 || 1080) - (y0 || 0)}" fill="#a8b2bc" opacity="${.38 * clamp(k)}"/>`; }
function skyDim17(k) { return sky13(k > .5 ? '#7d8a98' : '#86b0d4', k > .5 ? '#c4c0b6' : '#f0d8a8'); }
function snow17(t, n, a, seed) { let g = ''; for (let i = 0; i < n; i++) { const x = (hash(i * 7 + (seed || 0)) * 2000 + Math.sin(t * .8 + i) * 30) % 2000 - 40, y = (hash(i * 13 + (seed || 0)) * 1100 + t * (40 + hash(i) * 50)) % 1120 - 30, r = 2 + hash(i * 3) * 4;
  g += `<circle cx="${x}" cy="${y}" r="${r}" fill="#ffffff" opacity="${(a === undefined ? .85 : a) * (.5 + .5 * hash(i * 5))}"/>`; } return g; }
// Constantinople from the water: Hagia Sophia still in scaffolding (consecrated Dec 537)
function city17(t, lt, o) { o = o || {}; const k = o.k === undefined ? 1 : o.k, sy = o.sunY === undefined ? 300 : o.sunY;
  let g = skyDim17(k) + sun17(o.sunX || 1320, sy, o.sunR || 70, k, t) + haze17(k * .9) + clouds13(t, 200, '#d8d4cc') + birds13(t, 5, 300, 17);
  g += `<path d="M0 640 Q300 560 700 600 Q1100 640 1500 580 Q1750 560 1920 600 L1920 760 L0 760Z" fill="#8a8a86" opacity=".55"/>`;
  g += `<g opacity=".85">${skyline13(720, '#a08a74')}</g>`;
  // roofs, small domes and windows on the skyline blocks
  for (let i = 0; i < 14; i++) { const x = i * 140 - 20, top = 720 - 170 - (i * 37 % 80); if (x > 700 && x < 1100) continue;
    g += (i % 3 === 0 ? `<path d="M${x + 14} ${top} Q${x + 50} ${top - 60} ${x + 86} ${top}Z" fill="#b8a48a" stroke="${INK}" stroke-width="4"/>` : `<path d="M${x - 6} ${top} L${x + 50} ${top - 34} L${x + 106} ${top}Z" fill="#a8583a" stroke="${INK}" stroke-width="4"/>`) +
      [0, 1].map(j => `<rect x="${x + 22 + j * 40}" y="${top + 30}" width="16" height="24" fill="#3a2e28" opacity=".7"/>`).join(''); }
  g += skyline13b(900, 740);
  if (o.scaff !== false) { const cx = 900, b = 740; g += `<g stroke="#5a3a22" stroke-width="5" opacity=".9">${[...Array(7)].map((_, i) => `<path d="M${cx - 190 + i * 64} ${b - 110} L${cx - 190 + i * 64} ${b - 330 + Math.abs(i - 3) * 40}"/>`).join('')}${[0, 1, 2, 3].map(j => `<path d="M${cx - 200} ${b - 140 - j * 55} L${cx + 200} ${b - 140 - j * 55}"/>`).join('')}</g>` +
    `<g stroke="${INK}" stroke-width="5" fill="#7a5a3a"><path d="M${cx + 260} ${b - 120} L${cx + 270} ${b - 420}" /><path d="M${cx + 270} ${b - 420} L${cx + 120} ${b - 360}" stroke-width="8"/><path d="M${cx + 130} ${b - 362} L${cx + 130} ${b - 300 + Math.sin(t) * 6}" stroke-width="3"/><rect x="${cx + 114}" y="${b - 302 + Math.sin(t) * 6}" width="32" height="22"/></g>`; }
  g += haze17(k * .45, 520, 760);
  let w = ''; for (let i = 0; i < 16; i++) w += `<path d="M${(i * 150 + t * 18) % 2100 - 100} ${800 + (i % 4) * 60} q30 -10 60 0" stroke="#e8e4dc" stroke-width="3" fill="none" opacity=".4"/>`;
  g += `<rect y="760" width="1920" height="320" fill="#56687a"/><rect y="760" width="1920" height="320" fill="#c8d4e0" opacity="${.12 * k}"/>` + w;
  g += `<ellipse cx="${o.sunX || 1320}" cy="830" rx="40" ry="140" fill="#e6eef4" opacity="${.14 + .1 * Math.sin(t * 3)}"/>`;
  g += ship13(380, 860, .5, t) + ship13(1600, 900, .62, t + 1);
  return g; }
// noon market with no shadows (+ a dog looking for its shadow)
function dog17(x, y, s, t) { const sn = Math.sin(t * 5) * 4, look = Math.sin(t * 1.3) > 0 ? 1 : -1; return `<g transform="translate(${x},${y}) scale(${look * s},${s})" stroke="${INK}" stroke-width="5">` +
  `<path d="M-90 -60 Q-100 -110 -40 -116 L60 -116 Q100 -112 100 -70 L96 -50 L-86 -50Z" fill="#b88a5a"/>${[-70, -40, 50, 78].map(lx => `<rect x="${lx}" y="-56" width="16" height="56" fill="#a87a4a"/>`).join('')}` +
  `<path d="M-90 -100 Q-130 -150 -150 -110" stroke-width="10" fill="none"/><g transform="translate(110,${-60 + sn})"><ellipse cx="0" cy="0" rx="50" ry="38" fill="#c89a6a"/><ellipse cx="44" cy="20" rx="20" ry="14" fill="#c89a6a"/><circle cx="62" cy="22" r="7" fill="${INK}"/><circle cx="14" cy="-8" r="6" fill="${INK}"/><path d="M-20 -30 Q-40 -70 -6 -40Z" fill="#8a5a3a"/></g></g>`; }
function noon17(t, lt, o) { o = o || {};
  let g = bgCity(t, { tod: 'grey', busy: 9, market: true }) + sun17(960, 90, 52, 1, t) + haze17(.55);
  g += GRP([['townM', 420, 1000, .62, { expr: 'worried', look: 1 }], ['townW', 560, 1010, .6, { expr: 'shock' }], ['fisher', 1380, 1000, .62, { expr: 'worried', flip: true }], ['mason', 1540, 1010, .6, { expr: 'shock', flip: true }]]);
  if (o.dog !== false) g += dog17(980, 1050, .85, t);
  g += `<text x="960" y="980" text-anchor="middle" font-family="Georgia,serif" font-weight="bold" font-size="30" fill="#3a3028" opacity=".0">.</text>`;
  return g; }
// China: green summer paddies under falling snow
function china17(t, lt, o) { o = o || {}; const sk = clamp(prog(lt, .2, 2.4)); // snow cover grows
  let g = sky13('#8a96a4', '#d8d6d0') + sun17(1500, 200, 48, 1, t) + haze17(.5);
  g += `<path d="M0 520 Q240 430 520 480 Q820 420 1100 470 Q1400 410 1920 480 L1920 1080 L0 1080Z" fill="#5a7a5a"/>`;
  for (let i = 0; i < 7; i++) { const y = 540 + i * 80; g += `<path d="M-20 ${y} Q480 ${y - 26 + (i % 2) * 20} 960 ${y + 4} Q1440 ${y + 30} 1940 ${y - 10} L1940 ${y + 74} L-20 ${y + 74}Z" fill="${['#6ea04a', '#7cb054', '#68984a', '#80b45a', '#5e8e44', '#78a852', '#6a9c48'][i]}" stroke="#4a6a3a" stroke-width="4"/>` +
    `<path d="M-20 ${y} Q480 ${y - 26 + (i % 2) * 20} 960 ${y + 4} Q1440 ${y + 30} 1940 ${y - 10}" stroke="#f4f6f8" stroke-width="${10 * sk}" fill="none" opacity="${.9 * sk}"/>`;
    for (let j = 0; j < 22; j++) { const x = j * 92 + (i % 2) * 40; g += `<path d="M${x} ${y + 44} l-6 -22 M${x} ${y + 44} l0 -26 M${x} ${y + 44} l6 -22" stroke="#3e7a2e" stroke-width="3"/>`; } }
  g += `<rect width="1920" height="1080" fill="#ffffff" opacity="${.12 * sk}"/>` + Q('cfarm17', 1440, 1240, 1.25, { expr: 'shock', pose: 'hold', blink: t });
  g += snow17(t, 70, .85, 3);
  return g; }
// Ireland: monastery bakehouse, cold oven, empty basket
function ireland17(t, lt, o) { o = o || {};
  let g = `<rect width="1920" height="1080" fill="#5a5650"/>`;
  for (let r = 0; r < 14; r++) for (let c = 0; c < 16; c++) { const x = c * 130 + (r % 2) * 65 - 40, y = r * 80; g += `<rect x="${x}" y="${y}" width="124" height="74" rx="10" fill="${['#6a665e', '#726e66', '#64605a'][(r * 3 + c) % 3]}" stroke="#3e3a36" stroke-width="4"/>`; }
  g += `<rect x="140" y="140" width="220" height="300" rx="110" fill="#a8b4c0" stroke="${INK}" stroke-width="8"/><path d="M250 140 L250 440 M140 290 L360 290" stroke="${INK}" stroke-width="7"/>` + `<path d="M360 160 L900 900 L120 900 L140 440Z" fill="#c8d4e0" opacity=".1"/>`;
  g += `<g stroke="${INK}" stroke-width="7"><path d="M560 860 L560 560 Q820 340 1080 560 L1080 860Z" fill="#7a746a"/><path d="M700 860 L700 700 Q820 620 940 700 L940 860Z" fill="#141210"/>${[0, 1, 2].map(i => `<path d="M${720 + i * 60} 850 l20 -10 l20 10" stroke="#3a3632" stroke-width="5" fill="none"/>`).join('')}</g>`;
  g += `<rect y="860" width="1920" height="220" fill="#4a463e"/><g stroke="${INK}" stroke-width="6"><rect x="1100" y="820" width="380" height="30" fill="#7a5a3a"/><rect x="1120" y="850" width="24" height="120" fill="#6a4a2a"/><rect x="1436" y="850" width="24" height="120" fill="#6a4a2a"/><path d="M1200 820 Q1290 760 1380 820Z" fill="#b8944a"/></g>`;
  g += [0, 1, 2, 3].map(i => `<circle cx="${1250 + i * 26}" cy="${812 - (i % 2) * 4}" r="4" fill="#d8b47a"/>`).join('');
  g += Q('monk', 1560, 1500, 1.55, { expr: 'sad', blink: t, flip: true });
  return g; }
// satellite world map with a dark veil spreading over the Northern Hemisphere from Iceland
const ICE17 = [-19, 64.6];
function world17(t, lt, o) { o = o || {}; const v = o.veil === undefined ? 0 : clamp(o.veil); const ic = PR15('world2', ICE17[0], ICE17[1]);
  let g = map15(t, lt, { r: 'world2', pins: o.pins || [], lab: [], glow: o.glow, lines: o.lines, arrows: o.arrows });
  if (v > 0) { const w = lerp(40, 1500, E(v)); let c = '';
    for (let i = 0; i < 26; i++) { const u = (i / 25) * 2 - 1, x = ic[0] + u * w, y = 120 + hash(i * 7) * 330 + Math.sin(t * .4 + i) * 10;
      c += `<ellipse cx="${x}" cy="${y}" rx="${170 + hash(i) * 140}" ry="${90 + hash(i * 3) * 70}" fill="#c4c8ce"/>`; }
    g += `<g opacity="${.62 * clamp(v * 2)}" filter="url(#b10)">${c}</g><circle cx="${ic[0]}" cy="${ic[1]}" r="${22 + 6 * Math.sin(t * 5)}" fill="#ff6a2a" opacity="${clamp(v * 3)}"/>`; }
  (o.lab || []).forEach(l => { const p = PR15('world2', l[1], l[2]), a = prog(lt, l[3] || .3, (l[3] || .3) + .4); g += `<text x="${p[0]}" y="${p[1]}" text-anchor="middle" font-family="Georgia,serif" font-weight="bold" font-size="${l[4] || 30}" fill="${l[5] || '#fff'}" stroke="${INK}" stroke-width="7" paint-order="stroke" opacity="${a}" letter-spacing="2">${l[0]}</text>`; });
  return g; }
// big question card on a dark sky with the dim sun
function ask17(t, lt, text) { const a = prog(lt, .15, .55);
  return sky13('#2a2e38', '#5a5a5e') + sun17(960, 330, 90, 1, t) + haze17(.6) + `<rect width="1920" height="1080" fill="#0d0b09" opacity=".35"/>` +
    `<g opacity="${a}"><text x="960" y="700" text-anchor="middle" font-family="Georgia,serif" font-weight="700" font-size="104" fill="#f2e6c8" stroke="${INK}" stroke-width="10" paint-order="stroke">${text}</text></g>`; }
// scholar puzzled by candlelight (nobody knew)
function puzzle17(t, lt) { let g = sky13('#1e1a1c', '#3a302a') + `<rect y="760" width="1920" height="320" fill="#3a2a1e"/>`;
  g += `<g stroke="${INK}" stroke-width="5"><rect x="200" y="700" width="900" height="40" fill="#6a4a2a"/><path d="M300 690 L560 660 L600 700 L320 712Z" fill="#e8d8b0"/><path d="M640 700 Q700 660 780 690 L780 700Z" fill="#d8c8a0"/></g>`;
  const fl = 1 + .1 * Math.sin(t * 13); g += `<rect x="900" y="600" width="26" height="100" fill="#e8e0c8" stroke="${INK}" stroke-width="4"/><ellipse cx="913" cy="584" rx="${12 * fl}" ry="${24 * fl}" fill="#ffb040"/><circle cx="913" cy="590" r="${190 * fl}" fill="#ffc860" opacity=".14"/>`;
  return g + Q('scholar', 1380, 1460, 1.4, { expr: 'worried', blink: t, flip: true }); }
// Swiss Alps glacier (2018: a normal, bright sun) + ice core with the 536 layer
function glacier17(t, lt, o) { o = o || {}; const core = clamp(o.core === undefined ? 1 : o.core), lay = clamp(o.layer === undefined ? prog(lt, 1.0, 1.6) : o.layer);
  let g = sky13('#4a8ac8', '#cfe6f4') + sun17(1650, 160, 56, 0, t);
  g += `<path d="M-20 700 L260 300 L420 460 L640 180 L900 520 L1120 260 L1380 560 L1640 320 L1940 640 L1940 1080 L-20 1080Z" fill="#e8f0f6" stroke="${INK}" stroke-width="6"/>` +
    `<path d="M640 180 L700 420 L900 520Z M1120 260 L1180 470 L1380 560Z M260 300 L330 420 L420 460Z M1640 320 L1700 470 L1940 640Z" fill="#a8c4dc"/>` +
    `<path d="M-20 760 Q500 680 960 720 Q1400 760 1940 700 L1940 1080 L-20 1080Z" fill="#f4f8fb"/>`;
  g += Q('sci17', 300, 1010, .62, { expr: 'happy', flip: false }) + `<g stroke="${INK}" stroke-width="5"><rect x="400" y="660" width="20" height="340" fill="#8a8a8a"/><path d="M360 660 L460 660 L410 600Z" fill="#c4342a"/></g>`;
  if (core > 0) { const x0 = 560, x1 = lerp(560, 1820, E(core)), y = 880;
    g += `<g><rect x="${x0}" y="${y - 70}" width="${x1 - x0}" height="140" rx="70" fill="#cfe8f6" stroke="${INK}" stroke-width="6"/><rect x="${x0}" y="${y - 60}" width="${x1 - x0}" height="40" rx="20" fill="#ffffff" opacity=".5"/>`;
    for (let i = 0; i < 40; i++) { const x = x0 + 30 + i * 32; if (x < x1 - 20) g += `<path d="M${x} ${y - 66} L${x} ${y + 66}" stroke="#9cc0d8" stroke-width="2"/>`; }
    const lx = 1260; if (x1 > lx) g += `<rect x="${lx - 10}" y="${y - 68}" width="20" height="136" fill="#4a3a32" opacity="${lay}"/><rect x="${lx - 40}" y="${y - 90}" width="80" height="180" fill="#ffb060" opacity="${.25 * lay}" filter="url(#b6)"/>` +
      `<g opacity="${lay}"><path d="M${lx} ${y - 76} L${lx} ${y - 170}" stroke="#ffd27a" stroke-width="5"/><text x="${lx}" y="${y - 190}" text-anchor="middle" font-family="Georgia,serif" font-weight="bold" font-size="56" fill="#ffd27a" stroke="${INK}" stroke-width="8" paint-order="stroke">536</text></g>`;
    g += `</g>`; }
  return g; }
