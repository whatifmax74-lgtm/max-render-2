function thBlock(a, b, o) { o = o || {}; const w = Math.max(a.length * 150, 420); return `<g transform="translate(40,40)"><rect width="${w}" height="210" fill="#0d0d0f"/>${T(w / 2, 178, a, 190, '#ffffff', { ls: 4 })}<rect y="210" width="${Math.max(w, b.length * 34 + 60)}" height="78" fill="#d0281e"/>${T(Math.max(w, b.length * 34 + 60) / 2, 266, b, 50, '#ffffff', { ls: 3 })}</g>`; }
function thTag(x, y, txt, rot, col) { return `<g transform="translate(${x},${y}) rotate(${rot})"><rect x="${-txt.length * 19 - 30}" y="-52" width="${txt.length * 38 + 60}" height="94" fill="${col || '#ffd21e'}" stroke="#0d0d0f" stroke-width="6"/>${T(0, 22, txt, 58, '#0d0d0f')}</g>`; }
function thumbA(t) { const M = M11.de[1960]; const ew = M['East Germany'];
  return mapDE(1, { year: 1960, fill: { 'West Germany': '#ffc23a', 'East Germany': '#7f8c9c' }, instant: 1 }).replace('fill="#9cb6c6"', 'fill="#7fc0e8"') +
   `<path d="${ew}" fill="none" stroke="#d8d4c8" stroke-width="22"/><path d="${ew}" fill="none" stroke="#1e1e22" stroke-width="5" stroke-dasharray="6 10"/>` +
   `<g transform="translate(300,160)">${beetle(0, 760, .7, '#e83a2a')}</g>` + trabant(1060, 600, .36, '#a8c0b8', { smoke: 1 }) +
   `<rect width="1920" height="1080" fill="#000" opacity=".08"/>` +
   `<g transform="rotate(14 1440 640)">${P11('guard', 1440, 1240, 1.55, { pose: 'leap', expr: 'determined', noShadow: true, rim: 'left', rimColor: '#fff6c8' })}</g>` + ppsh(1700, 360, 1.25, -60) + wireCoil(1000, 1960, 1090, 1.9, '#1a1a1a') +
   thBlock('WHY?', 'SAME PEOPLE · 2 FATES') + thTag(560, 520, 'RICH vs POOR', -6); }
function thumbB(t) { return `<rect width="960" height="1080" fill="#ffd27a"/><rect x="960" width="960" height="1080" fill="#7f8c9c"/>` +
   `<g stroke="${INK}" stroke-width="6"><rect x="60" y="360" width="840" height="520" fill="#fff4d8"/><rect x="1020" y="360" width="840" height="520" fill="#a8acb0"/></g>` +
   [0, 1, 2].map(r => `<rect x="60" y="${520 + r * 120}" width="840" height="14" fill="#8a6a4a"/><rect x="1020" y="${520 + r * 120}" width="840" height="14" fill="#6a6a64"/>`).join('') +
   [...Array(9)].map((_, i) => `<ellipse cx="${110 + i * 92}" cy="495" rx="40" ry="24" fill="#d88a2a" stroke="${INK}" stroke-width="4"/>` + `<circle cx="${110 + i * 92}" cy="610" r="28" fill="${['#e8402a', '#3a8ad8', '#38a838'][i % 3]}" stroke="${INK}" stroke-width="4"/>` + `<rect x="${86 + i * 92}" y="690" width="48" height="44" fill="${['#e8b83a', '#c84a8a', '#4ab8c8'][i % 3]}" stroke="${INK}" stroke-width="4"/>`).join('') +
   `<rect x="1300" y="470" width="60" height="50" fill="#a88a5a" stroke="${INK}" stroke-width="4"/>` + wallSeg(930, 990, 1080, 1000) +
   P11('wMom', 560, 1500, 1.9, { expr: 'happy', rim: 'right', rimColor: '#fff' }) + P11('eWorker', 1400, 1500, 1.9, { expr: 'sad', flip: true, rim: 'left', rimColor: '#dfe8f0' }) +
   thBlock('WHY?', 'EAST vs WEST GERMANY') + thTag(1500, 200, 'SAME PEOPLE!', 6); }
