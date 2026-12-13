// EP19 thumbnails (EP15 map rule): real satellite map, 6 numbered glowing red spots, one big character, topic in 2-3 words on black
const BIGT19 = (lines, x, y, fs) => lines.map((txt, i) => { const yy = y + i * fs * 1.08, w = txt.length * fs * .56 + 60; return `<rect x="${x - 30}" y="${yy - fs * .88}" width="${w}" height="${fs * 1.1}" fill="#0d0b09"/><text x="${x}" y="${yy}" font-family="Impact,'Arial Black',sans-serif" font-size="${fs}" fill="${i === 0 ? '#ffd21e' : '#fff'}" letter-spacing="2">${txt}</text>`; }).join('');
const SPOTS19 = [[1, 28.98, 41.01], [2, -0.12, 51.5], [3, 12.5, 41.9], [4, 44.42, 32.54], [5, 4.9, 52.37], [6, 16.2, 44.4]];
const PMAP19 = () => `<defs><filter id="glw19"><feGaussianBlur stdDeviation="12"/></filter></defs><image href="bm15_six.jpg" width="1920" height="1080" preserveAspectRatio="none"/>` +
  `<path d="M${PR15('six', 12.5, 41.9).join(' ')} L${PR15('six', 16.2, 44.4).join(' ')}" stroke="#ffe08a" stroke-width="5"/>` +
  SPOTS19.map(([n, lon, lat]) => { const p = PR15('six', lon, lat), big = n === 1; return `<circle cx="${p[0]}" cy="${p[1]}" r="${big ? 86 : 56}" fill="#ff2a1a" opacity=".6" filter="url(#glw19)"/><circle cx="${p[0]}" cy="${p[1]}" r="${big ? 48 : 34}" fill="#e8180f" stroke="#ffe08a" stroke-width="6"/><text x="${p[0]}" y="${p[1] + (big ? 20 : 14)}" text-anchor="middle" font-family="Impact,'Arial Black',sans-serif" font-size="${big ? 60 : 44}" fill="#fff">${n}</text>`; }).join('');
const SHOTS = build([
 // A: map + prince behind bars bottom-left, title top-right
 S(0, (t, lt) => PMAP19() + `<defs><linearGradient id="shL19" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#000" stop-opacity=".55"/><stop offset=".4" stop-color="#000" stop-opacity="0"/></linearGradient></defs><rect width="1920" height="1080" fill="url(#shL19)"/>` +
   Q14('sul', 360, 1820, 2.5, { expr: 'shock', rim: 'right', rimColor: '#ffd27a', blink: 1 }) + bars19(60, 560, 620, 520, 4, '#1a1a20') + BIGT19(['6 WORST', 'PUNISHMENTS'], 1010, 170, 140), { v: .25, nodust: 1, cam: () => [960, 540, 1] }),
 // B: the cage room, prince staring at the door
 S(1, (t, lt) => cage19(2, 2, { who: false, light: 1 }) + Q14('sul', 640, 1700, 2.3, { expr: 'shock', rim: 'right', rimColor: '#ffb060', blink: 1 }) + BIGT19(['THE CAGE', '36 YEARS'], 1080, 200, 150), { v: .3, nodust: 1, cam: () => [960, 540, 1] }),
]);
