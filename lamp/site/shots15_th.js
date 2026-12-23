// EP15 thumbnails: one big readable scene + our characters + black title block / red strip / yellow tag
const TBLK = (big, strip, tag) => `<g><rect x="40" y="40" width="${big.length * 84 + 80}" height="190" fill="#0d0b09"/><text x="80" y="185" font-family="Impact,'Arial Black',sans-serif" font-size="160" fill="#fff" letter-spacing="2">${big}</text><rect x="40" y="230" width="${strip.length * 44 + 70}" height="92" fill="#c8241e"/><text x="75" y="300" font-family="Impact,'Arial Black',sans-serif" font-size="74" fill="#fff">${strip}</text></g>` +
  (tag ? `<g transform="translate(100,960) rotate(-6)"><rect x="-40" y="-92" width="${tag.length * 60 + 80}" height="130" fill="#ffd21e" stroke="#0d0b09" stroke-width="8"/><text x="0" y="10" font-family="Impact,'Arial Black',sans-serif" font-size="100" fill="#0d0b09">${tag}</text></g>` : '');
const SHADE = `<defs><linearGradient id="shR" x1="0" y1="0" x2="1" y2="0"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".45"/></linearGradient></defs><rect width="1920" height="1080" fill="url(#shR)"/>`;
const BIGT = (txt, x, y, fs) => `<g><rect x="${x - 30}" y="${y - fs * .86}" width="${txt.replace(/ /g, '').length * fs * .56 + (txt.split(' ').length - 1) * fs * .25 + 60}" height="${fs * 1.12}" fill="#0d0b09"/><text x="${x}" y="${y}" font-family="Impact,'Arial Black',sans-serif" font-size="${fs}" fill="#fff" letter-spacing="2">${txt}</text></g>`;
const SKYW = `<defs><linearGradient id="skw" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1e78d0"/><stop offset=".62" stop-color="#7ec0ec"/><stop offset="1" stop-color="#f6e2b0"/></linearGradient><radialGradient id="glo" cx=".72" cy=".45" r=".5"><stop offset="0" stop-color="#fff2c0" stop-opacity=".55"/><stop offset="1" stop-color="#fff2c0" stop-opacity="0"/></radialGradient></defs><rect width="1920" height="1080" fill="url(#skw)"/><rect width="1920" height="1080" fill="url(#glo)"/>`;
// giant emu head close-up for thumbnails: thick shaggy neck, big angry orange eye, open beak
const EMUHEAD = (x, y, s) => `<g transform="translate(${x},${y}) scale(${s})" stroke="${INK}" stroke-width="7" stroke-linejoin="round">` +
  `<path d="M-40 140 Q-90 420 -60 700 L260 700 Q200 420 150 160Z" fill="#5a6e88"/>` + [...Array(8)].map((_, i) => `<path d="M${-50 + i * 6} ${220 + i * 60} q60 ${-14} 160 0" stroke="#3e4e66" stroke-width="6" fill="none"/>`).join('') +
  `<path d="M-200 30 Q-210 -150 -40 -190 Q120 -210 190 -90 Q230 10 160 120 Q60 200 -80 170 Q-190 140 -200 30Z" fill="#3e3830"/>` +
  [...Array(14)].map((_, i) => { const a = -2.6 + i * .38; return `<path d="M${Math.cos(a) * 170} ${Math.sin(a) * 160 - 10} q${Math.cos(a) * 40} ${Math.sin(a) * 30} ${Math.cos(a + .4) * 60} ${Math.sin(a + .4) * 50}" stroke="#2a2420" stroke-width="7" fill="none"/>`; }).join('') +
  `<path d="M150 -40 L420 0 L160 40Z" fill="#2a2420"/><path d="M160 50 L380 40 L150 100Z" fill="#1e1a16"/><path d="M160 30 L300 40" stroke="#c84a4a" stroke-width="10"/>` +
  `<circle cx="40" cy="-50" r="62" fill="#f0f0e8"/><circle cx="56" cy="-48" r="44" fill="#e8861a"/><circle cx="64" cy="-46" r="22" fill="#120c08"/><circle cx="74" cy="-58" r="8" fill="#fff" stroke="none"/>` +
  `<path d="M-40 -130 L140 -90 L130 -64 L-34 -100Z" fill="#1e1a16"/></g>`;
// A3: no animals. Dramatic battle sky, a medieval soldier proudly raising a stolen bucket vs a shocked 1930s soldier, soccer ball flying, giant "6"
const BURST = (x, y, r, c1, c2) => `<g transform="translate(${x},${y})">${[...Array(14)].map((_, i) => { const a = i / 14 * Math.PI * 2, rr = r * (i % 2 ? .62 : 1); return `${i ? 'L' : 'M'}${(Math.cos(a) * rr).toFixed(0)} ${(Math.sin(a) * rr).toFixed(0)}`; }).join('').replace(/^/, '<path d="') + 'Z" fill="' + c1 + '"/>'}<circle r="${r * .45}" fill="${c2}"/></g>`;
const SKYB = `<defs><linearGradient id="skb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a1430"/><stop offset=".55" stop-color="#c8402a"/><stop offset="1" stop-color="#f8b040"/></linearGradient></defs><rect width="1920" height="1080" fill="url(#skb)"/>`;
// A4: map type. Real satellite world map, the 6 war spots glowing red with numbers, title on top, one big character
const SPOTS = [[6, 39.2, -6.1], [5, -88.9, 13.9], [4, 23.2, 41.4], [3, 11.3, 44.5], [2, -123.0, 48.5], [1, 121.0, -30.0]];
const WARMAP = () => `<defs><filter id="glw4"><feGaussianBlur stdDeviation="10"/></filter></defs><g transform="translate(960,540) scale(1.0) translate(-960,-540)"><image href="bm15_world2.jpg" width="1920" height="1080" preserveAspectRatio="none"/>` +
  SPOTS.map(([n, lon, lat]) => { const p = PR15('world2', lon, lat), big = n === 1; return `<circle cx="${p[0]}" cy="${p[1]}" r="${big ? 70 : 48}" fill="#ff2a1a" opacity=".55" filter="url(#glw4)"/><circle cx="${p[0]}" cy="${p[1]}" r="${big ? 40 : 30}" fill="#e8180f" stroke="#ffe08a" stroke-width="6"/><text x="${p[0]}" y="${p[1] + (big ? 16 : 12)}" text-anchor="middle" font-family="Impact,'Arial Black',sans-serif" font-size="${big ? 50 : 38}" fill="#fff">${n}</text>`; }).join('') + `</g>`;
const SHOTS = build([
 S(0, (t, lt) => farm15(2, 2, { angle: 'wide' }) + flock15(2, 10, 640, 760, .2, .35, 7) + truck15(560, 980, .7, 2, { gun: 1, gunner: 1, gExpr: 'shock', flash: 1 }) + SHADE +
   Q14('dig2', 820, 1780, 2.2, { expr: 'shock', rim: 'right', rimColor: '#ffb070', blink: 1 }) + emu15(1420, 1130, 1.55, 2, { angry: 1 }) + TBLK('ARMY vs BIRDS', '1932', '').replace('', '') + `<g transform="translate(1180,990) rotate(-6)"><rect x="-40" y="-92" width="${13 * 60 + 80}" height="130" fill="#ffd21e" stroke="#0d0b09" stroke-width="8"/><text x="0" y="10" font-family="Impact,'Arial Black',sans-serif" font-size="100" fill="#0d0b09">THE BIRDS WON</text></g>`, { v: .3, nodust: 1, cam: () => [960, 540, 1], g: [['#ffb060', .12, 'soft-light']] }),
 S(1, (t, lt) => island15(2, 2, { angle: 'garden' }) + SHADE + Q14('ukM', 470, 1500, 1.5, { pose: 'point', expr: 'angry', blink: 1 }) + Q14('usS', 1560, 1500, 1.5, { flip: true, pose: 'point', expr: 'angry', blink: 1 }) + pig15(1000, 1060, 1.3, 2, { eat: 0 }) +
   BIGT('DUMBEST WARS', 70, 190, 150), { v: .3, nodust: 1, cam: () => [960, 540, 1] }),
 // A2: one giant angry emu + tiny fleeing soldier, 3 words, clean background
 S(2, (t, lt) => SKYW + `<path d="M-20 820 Q600 790 1100 805 Q1500 815 1940 795 L1940 1080 L-20 1080Z" fill="#e0b24a"/>` + wheat15(3, 830, 1100, 260, 9, {}) +
   `<g opacity=".9">${[...Array(7)].map((_, i) => `<path d="M${980 + i * 18} ${880 - i * 30} L${1080 + i * 20} ${880 - i * 30}" stroke="#fff" stroke-width="10" stroke-linecap="round" opacity="${.5 - i * .05}"/>`).join('')}</g>` +
   lewis15(860, 960, .6, 25) + dustKick15(.35, 560, 1040, 0) + Q14('dig1', 600, 1130, 1.1, { pose: 'run', walk: .16, expr: 'shock', flip: true, blink: 1 }) +
   [0, 1].map(i => `<path d="M${430 - i * 40} ${560 + i * 30} q-14 30 0 44 q14 -14 0 -44Z" fill="#8ad0f8" stroke="${INK}" stroke-width="3"/>`).join('') +
   EMUHEAD(1360, 420, 1.55) + BIGT('DUMBEST', 70, 190, 160) + BIGT('WARS', 70, 380, 160),
   { v: .25, nodust: 1, cam: () => [960, 540, 1] }),
 S(3, (t, lt) => SKYB + BURST(1500, 560, 260, '#ffb030', '#fff0a0') + BURST(420, 640, 180, '#ff8a20', '#ffe080') +
   `<g opacity=".55">${silRow(860, 120, 50, '#2a1418', 7, 1)}</g><path d="M-20 900 Q600 860 1100 880 Q1500 890 1940 860 L1940 1080 L-20 1080Z" fill="#3a2418"/>` +
   Q14('modS', 470, 1270, 1.55, { pose: 'stretch', expr: 'happy', blink: 1 }) + `<g transform="translate(470,330) rotate(-8) scale(.85)">${icon15('bucket', 0, 0, 1, 2)}</g>` +
   Q14('dig2', 1450, 1290, 1.6, { expr: 'shock', flip: true, rim: 'left', rimColor: '#ffb070', blink: 1 }) +
   `<g>${[0, 1, 2].map(i => `<path d="M${800 - i * 60} ${600 + i * 26} L${920 - i * 40} ${600 + i * 26}" stroke="#fff" stroke-width="10" stroke-linecap="round" opacity="${.7 - i * .2}"/>`).join('')}</g>` + icon15('ball', 1030, 590, .7, 2) +
   `<text x="830" y="290" text-anchor="middle" font-family="Impact,'Arial Black',sans-serif" font-size="300" fill="#ffd21e" stroke="#0d0b09" stroke-width="22" paint-order="stroke">6</text>` +
   `<g><rect x="960" y="80" width="930" height="170" fill="#0d0b09"/><text x="1425" y="215" text-anchor="middle" font-family="Impact,'Arial Black',sans-serif" font-size="140" fill="#fff" letter-spacing="3">DUMBEST WARS</text></g>`,
   { v: .3, nodust: 1, cam: () => [960, 540, 1] }),
 S(4, (t, lt) => WARMAP() + `<defs><linearGradient id="lsh" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#000" stop-opacity=".5"/><stop offset=".35" stop-color="#000" stop-opacity="0"/></linearGradient></defs><rect width="1920" height="1080" fill="url(#lsh)"/>` +
   Q14('dig2', 330, 1620, 1.9, { expr: 'shock', rim: 'right', rimColor: '#ffb070', blink: 1 }) +
   `<text x="760" y="1040" text-anchor="middle" font-family="Impact,'Arial Black',sans-serif" font-size="260" fill="#ffd21e" stroke="#0d0b09" stroke-width="22" paint-order="stroke">6</text>` +
   `<g><rect x="880" y="860" width="930" height="170" fill="#0d0b09"/><text x="1345" y="995" text-anchor="middle" font-family="Impact,'Arial Black',sans-serif" font-size="140" fill="#fff" letter-spacing="3">DUMBEST WARS</text></g>`,
   { v: .3, nodust: 1, cam: () => [960, 540, 1] }),
]);
