// EP16 thumbnails (map type): satellite Germany, red border, glowing Berlin ring, arrow trying to go around, big guard
const THX = 1080, THS = 1.75;
const THMAP = (t) => `<g transform="translate(960,540) scale(${THS}) translate(${-THX},-360)">${de16(t, 9, { gdr: 1, border: 1, ring: 1, ringR: 40 })}</g>`;
const THARROW = () => { const c = [960 + THS * (BER16()[0] - THX), 540 + THS * (BER16()[1] - 360)]; const R = 130, bx = 960 + THS * (PR15('de', 11.0, 52.2)[0] - THX) + 70;
  return `<path d="M${c[0]} ${c[1] - R} A${R} ${R} 0 1 0 ${c[0]} ${c[1] + R} L${bx} ${c[1] + R + 40}" fill="none" stroke="#fff" stroke-width="13" stroke-dasharray="28 18" stroke-linecap="round"/>` +
    `<g transform="translate(${bx},${c[1] + R + 40})"><circle r="58" fill="#e8180f" stroke="#0d0b09" stroke-width="8"/><path d="M-26 -26 L26 26 M26 -26 L-26 26" stroke="#fff" stroke-width="14" stroke-linecap="round"/></g>`; };
const THGUARD = () => `<defs><linearGradient id="rsh" x1="1" y1="0" x2="0" y2="0"><stop offset="0" stop-color="#000" stop-opacity=".6"/><stop offset=".4" stop-color="#000" stop-opacity="0"/></linearGradient></defs><rect width="1920" height="1080" fill="url(#rsh)"/>` +
  P11('guard', 1600, 1720, 2.6, { expr: 'shock', cig: 0, rim: 'left', rimColor: '#ffb070', blink: 1 }) + ppsh(1560, 1180, 1.3, -30);
const SHOTS = build([
 S(0, (t, lt) => THMAP(t) + THARROW() + THGUARD() + `<g><rect x="50" y="50" width="1060" height="170" fill="#0d0b09"/><text x="580" y="185" text-anchor="middle" font-family="Impact,'Arial Black',sans-serif" font-size="140" fill="#fff" letter-spacing="3">AROUND THE WALL?</text></g>`,
   { v: .3, nodust: 1, cam: () => [960, 540, 1] }),
 S(1, (t, lt) => THMAP(t) + THARROW() + THGUARD() + `<g><rect x="50" y="50" width="860" height="170" fill="#0d0b09"/><text x="480" y="185" text-anchor="middle" font-family="Impact,'Arial Black',sans-serif" font-size="140" fill="#fff" letter-spacing="3">BERLIN WALL</text></g>`,
   { v: .3, nodust: 1, cam: () => [960, 540, 1] }),
]);
