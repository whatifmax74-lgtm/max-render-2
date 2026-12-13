if (typeof E === "undefined") window.E = x => x < .5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2;
// EP26 extra thumbnails from the real photos used in the video (+ Lampy). ?v=A|B|C
const V = new URLSearchParams(location.search).get('v') || 'A';
const DMZ = [[126.1, 37.72], [126.7, 37.95], [127.1, 38.25], [127.6, 38.3], [128.1, 38.42], [128.4, 38.62]];
const FONT = "'Arial Black', Impact, sans-serif";
const img = (src, x, y, w, h, f, ar) => `<image href="img/${src}" x="${x}" y="${y}" width="${w}" height="${h}" preserveAspectRatio="${ar || 'xMidYMid slice'}" style="filter:${f || 'contrast(1.25) brightness(.95)'}"/>`;
const txt = (s, x, y, fs, col, anchor) => `<text x="${x}" y="${y}" text-anchor="${anchor || 'start'}" font-family="${FONT}" font-size="${fs}" fill="${col}" stroke="#000" stroke-width="${fs * .09}" paint-order="stroke" style="filter:drop-shadow(0 8px 10px rgba(0,0,0,.8))">${s}</text>`;
const inset = (x, y, w, rot) => { const h = w * 1000 / 520; const m = map15(0, 3, { r: 'kor', glow: [{ lon: 126.9, lat: 40.2, r: 210, sx: 1.1, sy: .8, at: 0, c: '#e8180f' }, { lon: 127.9, lat: 36.3, r: 180, sx: .9, sy: 1.1, at: 0, c: '#2a6ad8' }], lines: [{ pts: DMZ, at: 0, c: '#ffffff', w: 12 }], lab: [] });
  return `<g transform="translate(${x},${y}) rotate(${rot || 0})" style="filter:drop-shadow(0 10px 18px rgba(0,0,0,.8))"><rect x="-10" y="-10" width="${w + 20}" height="${h + 20}" fill="#f4ecd4"/><svg x="0" y="0" width="${w}" height="${h}" viewBox="720 0 520 1000">${m}</svg></g>`; };
const vig = `<rect width="1920" height="1080" fill="url(#thv)"/><defs><radialGradient id="thv" cx=".5" cy=".45" r=".8"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".75"/></radialGradient>
 <linearGradient id="bot" x1="0" y1="0" x2="0" y2="1"><stop offset=".45" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".85"/></linearGradient></defs>`;
MOUTH[9] = 1; MOUTH[8] = 1; MOUTH[10] = 1;
let g = defs4();
if (V === 'A') {   // frozen Marines, cold tint, Korea map card, big question
  g += img('p0_047.jpg', -60, -80, 2040, 1240, 'grayscale(1) contrast(1.35) brightness(1.05)') + `<rect width="1920" height="1080" fill="#1d4f8a" opacity=".28" style="mix-blend-mode:multiply"/>` + vig + `<rect width="1920" height="1080" fill="url(#bot)"/>`;
  g += inset(1500, 60, 330, 4);
  g += txt('WHY DID', 70, 830, 150, '#ffffff') + txt('NOBODY', 70, 990, 190, '#ffd21f') + txt('WIN?', 1010, 990, 190, '#ffffff');
} else if (V === 'B') {   // the 38th parallel sign + Lampy shocked
  g += img('p0_033.jpg', 0, -40, 1920, 1160, 'sepia(.35) contrast(1.3) brightness(1.0)') + vig;
  g += `<path d="M0 640 L1920 600" stroke="#ff2a1a" stroke-width="16" filter="url(#gl4)" opacity=".9"/><path d="M0 640 L1920 600" stroke="#ffd0c0" stroke-width="5"/>`;
  g += `<rect x="40" y="40" width="760" height="120" fill="#000" opacity=".85"/>` + txt('1950 - 1953', 420, 132, 92, '#ffffff', 'middle');
  g += txt('NOBODY', 60, 900, 210, '#ffd21f') + txt('WON?', 60, 1050, 170, '#ffffff');
  g += host5(0.3, { x: 1720, y: 1160, s: 1.9, flip: 1, point: 1, expr: 'shock' });
} else if (V === 'D') {   // bright map + real MacArthur photo in a circle
  const m = map15(0, 3, { r: 'kor', glow: [{ lon: 126.9, lat: 40.2, r: 210, sx: 1.1, sy: .8, at: 0, c: '#e8180f' }, { lon: 127.9, lat: 36.3, r: 180, sx: .9, sy: 1.1, at: 0, c: '#2a6ad8' }],
    arrows: [{ from: [126.6, 39.6], to: [128.5, 35.9], at: 0, c: '#ff3a2a' }, { from: [128.7, 35.6], to: [125.2, 40.0], at: 0, c: '#ffffff' }, { from: [124.6, 40.8], to: [126.9, 37.4], at: 0, c: '#ffb020' }], lines: [{ pts: DMZ, at: 0, c: '#ffffff', w: 12 }], lab: [] });
  g += `<rect width="1920" height="1080" fill="#0a1a3a"/><g transform="translate(-470,0)" style="filter:saturate(1.35) contrast(1.1)">${m}</g>`;
  g += `<rect x="900" width="1020" height="1080" fill="url(#rg)"/><defs><linearGradient id="rg" x1="0" x2="1"><stop offset="0" stop-color="#05070c" stop-opacity="0"/><stop offset=".35" stop-color="#05070c" stop-opacity=".9"/><stop offset="1" stop-color="#05070c"/></linearGradient><clipPath id="cc"><circle cx="1430" cy="420" r="370"/></clipPath></defs>`;
  g += `<circle cx="1430" cy="420" r="392" fill="#ffd21f"/><g clip-path="url(#cc)">${img('p2_038.jpg', 1430 - 850 * 1.18, 420 - 500 * 1.18, 1920 * 1.18, 1516 * 1.18, 'grayscale(1) contrast(1.35) brightness(1.08)', 'none')}</g>`;
  g += txt('HE ALMOST', 1430, 925, 122, '#ffffff', 'middle') + txt('WON.', 1430, 1060, 160, '#ffd21f', 'middle');
} else if (V === 'E') {   // Korea at night: lit South, dark North, Lampy
  g += `<rect width="1920" height="1080" fill="#02040a"/>` + img('p9_020.jpg', 500, -281, 1261, 1361, 'contrast(1.25) brightness(1.35) saturate(1.3)', 'none');
  g += `<rect width="1100" height="1080" fill="url(#lg)"/><defs><linearGradient id="lg" x1="0" x2="1"><stop offset=".45" stop-color="#02040a"/><stop offset="1" stop-color="#02040a" stop-opacity="0"/></linearGradient></defs>`;
  g += `<path d="M884 382 L1100 368 L1322 350" stroke="#ff2a1a" stroke-width="12" stroke-dasharray="34 18" fill="none" filter="url(#gl4)"/><path d="M884 382 L1100 368 L1322 350" stroke="#ff6a50" stroke-width="7" stroke-dasharray="34 18" fill="none"/>`;
  g += txt('NORTH', 1180, 220, 64, '#ffffff', 'middle') + txt('SOUTH', 1150, 900, 64, '#ffd21f', 'middle');
  g += txt('THE KOREAN WAR', 60, 150, 76, '#ffffff') + txt('NEVER', 60, 420, 210, '#ffd21f') + txt('ENDED?', 60, 620, 190, '#ffffff');
  g += host5(0.3, { x: 1750, y: 1170, s: 1.7, point: 1, expr: 'shock' });
} else {   // split: North Korean tanks (red) vs US Marines (blue), Lampy in the middle
  g += `<clipPath id="cl"><path d="M0 0 H1010 L930 300 L1000 560 L910 820 L980 1080 H0Z"/></clipPath><clipPath id="cr"><path d="M1010 0 H1920 V1080 H980 L910 820 L1000 560 L930 300Z"/></clipPath>`;
  g += `<g clip-path="url(#cl)">${img('p0_067.jpg', -200, 0, 1300, 1080, 'grayscale(1) contrast(1.35)')}<rect width="1920" height="1080" fill="#d0160c" opacity=".42" style="mix-blend-mode:multiply"/></g>`;
  g += `<g clip-path="url(#cr)">${img('p0_047.jpg', 860, 0, 1200, 1080, 'grayscale(1) contrast(1.35)')}<rect width="1920" height="1080" fill="#1a5ad8" opacity=".42" style="mix-blend-mode:multiply"/></g>`;
  g += `<path d="M1010 0 L930 300 L1000 560 L910 820 L980 1080" stroke="#fff" stroke-width="14" fill="none" filter="url(#gl4)"/><path d="M1010 0 L930 300 L1000 560 L910 820 L980 1080" stroke="#fff" stroke-width="7" fill="none"/>` + vig;
  g += txt('NORTH', 60, 150, 110, '#ffffff') + txt('SOUTH', 1860, 150, 110, '#ffffff', 'end');
  g += `<rect x="0" y="770" width="1920" height="310" fill="#000" opacity=".55"/>` + txt('WHO WON?', 960, 1010, 230, '#ffd21f', 'middle');
}
document.getElementById('svg').innerHTML = g;
