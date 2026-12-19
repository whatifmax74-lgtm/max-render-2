// History channel animation library: hero, props, planes, smoke, overlays.
// All functions return SVG strings. Time t in seconds. Canvas 1920x1080.
const lerp = (a, b, k) => a + (b - a) * k;
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const ease = k => k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
const prog = (t, t0, t1) => clamp((t - t0) / (t1 - t0));
function hash(n) { const x = Math.sin(n * 127.1) * 43758.5453; return x - Math.floor(x); }

const INK = '#1e140d';
const HERO_LOOK = { skin0: '#cfae86', skin1: '#ecd0a8', skin2: '#ffdca6', sweater0: '#3c4638', sweater1: '#55634c', sweater2: '#7d7c4e',
  trousers: '#4b3a2c', shoes: '#1f1610', hair: '#3a2618', shirt: '#e3dccb', cap: '#4a4038' };
// cast presets: merged into options
const CAST = {
  hero: {},
  peggy: { s: 0.68, dress: true, hairStyle: 'bob', ribbon: '#b5352c', look: { sweater0: '#7a3f52', sweater1: '#9a5468', sweater2: '#b8737f', hair: '#4a2c18', trousers: '#d9cdb5' } },
  mum: { s: 1.0, dress: true, hairStyle: 'bun', apron: true, look: { sweater0: '#3e4a62', sweater1: '#55627d', sweater2: '#7684a0', hair: '#5a4030', trousers: '#c9bfae' } },
  harris: { s: 1.02, hairStyle: 'bald', mustache: true, look: { sweater0: '#5a4632', sweater1: '#6e573e', sweater2: '#8a7150', hair: '#9a9590', trousers: '#3a3a3e', shirt: '#ddd6c6' } },
  warden: { s: 1.0, helmet: 'W', hairStyle: 'none', look: { sweater0: '#22283a', sweater1: '#2e3550', sweater2: '#46506e', trousers: '#22283a', shirt: '#cfcab8' } },
  fireman: { s: 1.0, helmet: 'fire', hairStyle: 'none', look: { sweater0: '#1d2230', sweater1: '#2a3044', sweater2: '#3f4760', trousers: '#1d2230', shirt: '#cfcab8' } },
  messenger: { helmet: 'M', armband: true },
};
// ---------- CHARACTERS ----------
// o: {who, x, y (feet), s, expr: neutral|happy|worried|shock|lookup|sad|sleep|tired|shout|smile, pose: idle|walk|stretch|hold|chest|pour|point|carry|sit|wave,
//     walk: phase seconds, headTilt, flip, rim: 'right'|'left', rimColor, blink: t, noShadow, label (evacuee tag), wet}
function hero(o0) {
  const pre = CAST[o0.who || 'hero'] || {};
  const o = Object.assign({}, pre, o0, { look: Object.assign({}, pre.look || {}, o0.look || {}) });
  if (o0.s !== undefined && pre.s) o.s = o0.s * pre.s;
  const L = Object.assign({}, HERO_LOOK, o.look);
  const s = o.s || 1, ex = o.expr || 'neutral', pose = o.pose || 'idle';
  const ph = o.walk || 0;
  let legA = 0, legB = 0, armA = 8, armB = -8, bob = 0;
  if (pose === 'walk' || pose === 'run') { const sp = pose === 'run' ? 1.6 : 1.0, am = pose === 'run' ? 14 : 8; const w = Math.sin(ph * 2 * Math.PI * sp); legA = am * w; legB = -am * w; armA = -am * 1.1 * w; armB = am * 1.1 * w; bob = -Math.abs(Math.cos(ph * 2 * Math.PI * sp)) * (pose === 'run' ? 4 : 2); }
  if (pose === 'stretch') { armA = 160; armB = -160; }
  if (pose === 'leap') { legA = -42; legB = 34; armA = 50; armB = -130; }
  if (pose === 'hold') { armA = 125; }
  if (pose === 'point') { armB = -100; }
  if (pose === 'wave') { armB = -150 + Math.sin(ph * 10) * 18; }
  if (pose === 'pour') { armA = 60; armB = -70; }
  if (pose === 'carry') { armA = 55; armB = -55; }
  if (pose === 'shrug') { armA = 40; armB = -40; }
  const sit = pose === 'sit';
  const uid = 'h' + Math.round(hash((o.x || 0) * 3.1 + (o.y || 0) * 7.7 + s * 13) * 1e9);
  const rimSide = o.rim === 'left' ? -1 : 1, rimC = o.rimColor || '#ffcf87';
  const leg = (sx, ang, col) => sit ? `<path d="M${sx - 26} 255 L${sx - 26} 300 L${sx + 60} 300 L${sx + 60} 255Z" fill="${col}"/><path d="M${sx + 34} 300 L${sx + 34} 410 L${sx + 64} 410 L${sx + 64} 300Z" fill="${col}"/><path d="M${sx + 30} 406 Q${sx + 10} 410 ${sx + 12} 428 L${sx + 80} 428 L${sx + 70} 406Z" fill="${L.shoes}"/>` :
    `<g transform="rotate(${ang} ${sx} 262)"><path d="M${sx - 26} 255 L${sx - 28} 412 L${sx + 22} 412 L${sx + 26} 255Z" fill="${col}"/>
     <path d="M${sx - 32} 408 Q${sx - 60} 410 ${sx - 58} 428 L${sx + 26} 428 L${sx + 24} 406Z" fill="${L.shoes}"/></g>`;
  const thinLeg = (sx, ang) => `<g transform="rotate(${ang} ${sx} 300)"><rect x="${sx - 9}" y="290" width="18" height="122" fill="${L.trousers}"/>
     <path d="M${sx - 14} 408 Q${sx - 40} 410 ${sx - 38} 428 L${sx + 14} 428 L${sx + 12} 406Z" fill="${L.shoes}"/></g>`;
  const arm = (sx, ang, col, handCol, item) => `<g transform="rotate(${ang} ${sx} 118)">${item ? handItem(item, sx - 1, 262, ang) : ''}<path d="M${sx - 18} 112 Q${sx - 26} 190 ${sx - 16} 250 L${sx + 14} 250 Q${sx + 18} 190 ${sx + 18} 118Z" fill="${col}"/>
     <circle cx="${sx - 1}" cy="262" r="17" fill="${handCol}"/>${o.chains ? `<rect x="${sx - 20}" y="236" width="40" height="12" fill="#6a6a6a"/>` : ''}</g>`;
  // ----- face
  let brows, eyes, mouth, eyeY = 0, eyeRy = 9;
  if (ex === 'lookup') eyeY = -16;
  if (ex === 'shock') eyeRy = 13;
  const browY = ex === 'shock' ? -40 : (ex === 'happy' || ex === 'smile') ? -32 : -26;
  if (['worried', 'lookup', 'sad', 'tired'].includes(ex)) brows = `<path d="M-42 ${browY + 4} Q-28 ${browY - 8} -12 ${browY - 2}" /><path d="M14 ${browY - 2} Q30 ${browY - 10} 46 ${browY + 2}"/>`;
  else if (ex === 'shock') brows = `<path d="M-44 ${browY} Q-28 ${browY - 12} -12 ${browY - 4}"/><path d="M14 ${browY - 4} Q30 ${browY - 12} 46 ${browY}"/>`;
  else if (ex === 'shout' || ex === 'determined') brows = `<path d="M-42 ${browY - 8} L-12 ${browY + 2}"/><path d="M14 ${browY + 2} L46 ${browY - 8}"/>`;
  else brows = `<path d="M-42 ${browY} Q-28 ${browY - 6} -12 ${browY - 2}"/><path d="M14 ${browY - 2} Q30 ${browY - 6} 46 ${browY}"/>`;
  const blink = (o.blink !== undefined && (o.blink % 3.7) < 0.12) || ex === 'sleep';
  if (blink) eyes = `<path d="M-34 ${eyeY + 2} Q-26 ${eyeY + 7} -18 ${eyeY + 2}" stroke-width="5"/><path d="M20 ${eyeY + 2} Q28 ${eyeY + 7} 36 ${eyeY + 2}" stroke-width="5"/>`;
  else if (ex === 'tired') eyes = `<ellipse cx="-26" cy="3" rx="7" ry="6" fill="${INK}" stroke="none"/><ellipse cx="28" cy="3" rx="7" ry="6" fill="${INK}" stroke="none"/><path d="M-36 -3 L-16 -3"/><path d="M18 -3 L38 -3"/><path d="M-34 16 Q-26 20 -18 16" stroke-width="3" opacity=".5"/><path d="M20 16 Q28 20 36 16" stroke-width="3" opacity=".5"/>`;
  else { const ry = ex === 'shock' ? 13 : 9.5, ir = ex === 'shock' ? 5.5 : 6.5, gx = o.flip ? -1.5 : 1.5;
    const eye = cx => `<path d="M${cx - 13} ${eyeY} Q${cx} ${eyeY - ry - 2} ${cx + 13} ${eyeY} Q${cx} ${eyeY + ry} ${cx - 13} ${eyeY}Z" fill="#fffaf0" stroke-width="3"/>
      <circle cx="${cx + gx}" cy="${eyeY + 1}" r="${ir}" fill="#3a2414" stroke="none"/><circle cx="${cx + gx}" cy="${eyeY + 1}" r="${ir * .45}" fill="#0e0806" stroke="none"/><circle cx="${cx + gx + 2.2}" cy="${eyeY - 2}" r="1.9" fill="#fff" stroke="none"/>
      <path d="M${cx - 14} ${eyeY - 1} Q${cx} ${eyeY - ry - 4} ${cx + 14} ${eyeY - 1}" stroke-width="4.5"/>`;
    eyes = eye(-26) + eye(28); }
  if (ex === 'happy') mouth = `<path d="M-16 34 Q2 54 20 34" />`;
  else if (ex === 'smile') mouth = `<path d="M-10 38 Q2 46 14 38" />`;
  else if (ex === 'shock' || ex === 'shout') mouth = `<ellipse cx="2" cy="46" rx="${ex === 'shout' ? 16 : 11}" ry="15" fill="${INK}" stroke="none"/>`;
  else if (ex === 'lookup') mouth = `<ellipse cx="2" cy="40" rx="7" ry="8" fill="${INK}" stroke="none"/>`;
  else if (ex === 'worried' || ex === 'sad') mouth = `<path d="M-10 46 Q2 38 14 46"/>`;
  else if (ex === 'sleep') mouth = `<ellipse cx="2" cy="42" rx="5" ry="6" fill="${INK}" stroke="none" opacity=".7"/>`;
  else mouth = `<path d="M-10 42 L14 42"/>`;
  const tilt = (o.headTilt || 0) + (ex === 'lookup' ? -8 : 0);
  // ----- hair / headwear
  const hs = o.hairStyle || 'tuft';
  let hairBack = '', hairFront = '';
  if (hs === 'tuft') hairFront = `<path d="M-60 -76 Q-20 -112 30 -98 Q10 -86 -10 -84 Q20 -78 40 -70 Q-10 -66 -60 -76Z" fill="${L.hair}"/>`;
  if (hs === 'bob') { hairBack = `<path d="M-104 10 Q-112 -100 0 -106 Q112 -100 104 10 Q104 60 80 70 L-80 70 Q-104 60 -104 10Z" fill="${L.hair}"/>`;
    hairFront = `<path d="M-92 -30 Q-80 -100 0 -102 Q80 -100 92 -30 Q40 -60 -10 -52 Q-50 -48 -92 -30Z" fill="${L.hair}"/>` + (o.ribbon ? `<path d="M44 -84 L76 -104 L74 -70Z M44 -84 L80 -66 L56 -56Z" fill="${o.ribbon}"/>` : ''); }
  if (hs === 'bun') { hairBack = `<circle cx="0" cy="-104" r="34" fill="${L.hair}"/>`;
    hairFront = `<path d="M-96 -16 Q-90 -100 0 -102 Q90 -100 96 -16 Q60 -66 0 -64 Q-60 -66 -96 -16Z" fill="${L.hair}"/>`; }
  if (hs === 'bald') hairFront = `<path d="M-97 -6 Q-100 -40 -82 -52 L-76 -30 Q-84 -14 -86 6Z" fill="${L.hair}"/><path d="M97 -6 Q100 -40 82 -52 L76 -30 Q84 -14 86 6Z" fill="${L.hair}"/>`;
  if (hs === 'curly') hairFront = `<path d="M-84 -40 Q-96 -96 -40 -104 Q0 -120 40 -104 Q96 -96 86 -40 Q70 -70 40 -74 Q0 -64 -40 -74 Q-70 -70 -84 -40Z" fill="${L.hair}"/>` + [-60, -30, 0, 30, 60].map(x => `<circle cx="${x}" cy="${-92 + Math.abs(x) * .2}" r="18" fill="${L.hair}"/>`).join('');
  if (hs === 'thin') hairFront = `<path d="M-90 -20 Q-90 -80 -50 -94 Q-30 -70 -60 -60 Q-80 -40 -82 -16Z" fill="${L.hair}"/><path d="M90 -20 Q90 -80 50 -94 Q30 -70 60 -60 Q80 -40 82 -16Z" fill="${L.hair}"/><path d="M-30 -96 Q0 -104 30 -96 Q0 -88 -30 -96Z" fill="${L.hair}"/>`;
  if (hs === 'long') { hairBack = `<path d="M-108 -10 Q-120 -110 0 -112 Q120 -110 108 -10 L116 150 Q60 120 40 80 L-40 80 Q-60 120 -116 150Z" fill="${L.hair}"/>`;
    hairFront = `<path d="M-96 -20 Q-90 -104 0 -106 Q90 -104 96 -20 Q50 -70 0 -66 Q-50 -70 -96 -20Z" fill="${L.hair}"/>`; }
  let hat = '';
  if (o.hat === 'legion') hat = `<path d="M-104 -10 Q-110 -110 0 -116 Q110 -110 104 -10 L80 -14 Q80 -84 0 -88 Q-80 -84 -80 -14Z" fill="#b08a3a"/><path d="M-80 -30 Q0 -60 80 -30 L80 -14 Q80 -84 0 -88 Q-80 -84 -80 -14Z" fill="#b08a3a"/><path d="M-104 -12 L-88 60 L-64 56 L-76 -14Z" fill="#a07a30"/><path d="M104 -12 L88 60 L64 56 L76 -14Z" fill="#a07a30"/><rect x="-100" y="-44" width="200" height="14" fill="#8a6a28"/>
    <path d="M-70 -116 Q0 -190 70 -116 Q0 -140 -70 -116Z" fill="#b8302a"/>${[...Array(9)].map((_, i) => `<line x1="${-60 + i * 15}" y1="-120" x2="${-50 + i * 13}" y2="${-150 - Math.sin(i / 8 * Math.PI) * 30}" stroke="#8a1e1a" stroke-width="3"/>`).join('')}`;
  if (o.hat === 'laurel') hat = [...Array(9)].map((_, i) => { const a = Math.PI + (i + .5) / 9 * Math.PI, x = Math.cos(a) * 92, y = Math.sin(a) * 92 + 4; return `<ellipse cx="${x}" cy="${y}" rx="18" ry="8" fill="#6a8a3a" transform="rotate(${a * 180 / Math.PI + 60} ${x} ${y})"/>`; }).join('') + `<path d="M-90 -6 Q0 -60 90 -6" stroke="#4a6a2a" stroke-width="5" fill="none"/>`;
  if (o.hat === 'crown') hat = `<path d="M-70 -78 L-70 -140 L-40 -110 L0 -150 L40 -110 L70 -140 L70 -78Z" fill="#d8a83a"/><circle cx="0" cy="-104" r="9" fill="#b8302a"/>`;
  if (o.hat === 'diadem') hat = `<path d="M-94 -40 Q0 -80 94 -40 L90 -24 Q0 -64 -90 -24Z" fill="#d8a83a"/>${[-50, 0, 50].map(x => `<circle cx="${x}" cy="${-52 - (x ? 0 : 6)}" r="8" fill="#e8e0ff"/>`).join('')}`;
  if (o.hat === 'byz') hat = `<path d="M-84 -60 L-80 -130 Q0 -170 80 -130 L84 -60 Q0 -80 -84 -60Z" fill="#d8a83a"/><rect x="-6" y="-176" width="12" height="40" fill="#d8a83a"/><rect x="-18" y="-164" width="36" height="10" fill="#d8a83a"/>${[-50, -20, 20, 50].map(x => `<circle cx="${x}" cy="-100" r="8" fill="#b8302a"/>`).join('')}`;
  if (o.hat === 'turban') hat = `<path d="M-104 -30 Q-120 -150 0 -160 Q120 -150 104 -30 Q0 -70 -104 -30Z" fill="#f2ead8"/>${[0, 1, 2].map(i => `<path d="M-100 ${-50 - i * 30} Q0 ${-100 - i * 26} 100 ${-50 - i * 30}" stroke="#c8bca4" stroke-width="5" fill="none"/>`).join('')}<path d="M-16 -150 L0 -200 L16 -150Z" fill="#b8302a"/>`;
  if (o.hat === 'lion') hat = `<path d="M-120 40 Q-130 -150 0 -150 Q130 -150 120 40 L96 20 Q100 -100 0 -104 Q-100 -100 -96 20Z" fill="#a8783a"/><circle cx="-50" cy="-120" r="10" fill="${INK}"/><circle cx="50" cy="-120" r="10" fill="${INK}"/><path d="M-30 -150 L-60 -190 L-10 -160Z M30 -150 L60 -190 L10 -160Z" fill="#a8783a"/>`;
  if (o.hat === 'hood') hat = `<path d="M-118 60 Q-130 -150 0 -150 Q130 -150 118 60 L96 40 Q100 -96 0 -100 Q-100 -96 -96 40Z" fill="${o.hoodCol || '#6a5a48'}"/>`;
  if (typeof HATS !== 'undefined' && HATS[o.hat]) hat = HATS[o.hat](o, L);
  if (o.helmet) { const hc = o.helmet === 'fire' ? '#2b2b2b' : '#2a2c26';
    hat = `<path d="M-120 -40 Q-118 -58 -96 -60 Q-80 -128 0 -130 Q80 -128 96 -60 Q118 -58 120 -40 Q0 -54 -120 -40Z" fill="${hc}"/>` +
      (o.helmet === 'W' ? `<text x="0" y="-74" text-anchor="middle" font-family="Poppins" font-weight="700" font-size="40" fill="#efe9da" stroke="none">W</text>` : '') +
      (o.helmet === 'M' ? `<text x="0" y="-74" text-anchor="middle" font-family="Poppins" font-weight="700" font-size="36" fill="#efe9da" stroke="none">M</text>` : '') +
      (o.helmet === 'fire' ? `<path d="M-30 -110 L30 -110 L22 -128 L-22 -128Z" fill="#8a8a7a"/>` : ''); }
  const beard = o.beard ? `<path d="M-84 20 Q-80 110 0 120 Q80 110 84 20 Q60 70 24 60 Q2 54 -20 60 Q-60 70 -84 20Z" fill="${o.beardCol || L.hair}" stroke="${INK}" stroke-width="4"/>` : '';
  const must = o.mustache ? `<path d="M-30 30 Q-14 18 2 28 Q18 18 34 30 Q18 40 2 33 Q-14 40 -30 30Z" fill="${o.mustCol || '#8f8a84'}" stroke="${INK}" stroke-width="3"/>` : '';
  // ----- body (trousers+sweater) or dress
  let body;
  const cloak = o.cloak ? `<path d="M-74 100 Q-120 260 -110 ${o.toga || o.dress ? 410 : 330} L110 ${o.toga || o.dress ? 410 : 330} Q120 260 74 100 Q0 80 -74 100Z" fill="${o.cloak}" stroke="${INK}" stroke-width="5"/>` : '';
  if (o.toga) {
    body = `${cloak}<path d="M-34 380 L-40 412 L-6 412 L-4 380Z M34 380 L40 412 L6 412 L4 380Z" fill="${L.skin0}"/>
      <path d="M-46 406 Q-64 410 -62 428 L-4 428 L-6 406Z M46 406 Q64 410 62 428 L4 428 L6 406Z" fill="${L.shoes}"/>
      ${arm(-62, armA, L.sweater0, L.skin0)}
      <path d="M-68 105 Q-80 200 -84 390 L84 390 Q80 200 68 105 Q0 82 -68 105Z" fill="url(#${uid}sw)"/>
      <path d="M-66 110 Q-10 120 40 250 Q60 320 80 390 L44 390 Q20 300 -10 230 Q-40 160 -70 150Z" fill="${L.sweater2}" opacity=".85"/>
      ${o.togaStripe ? `<path d="M-66 110 Q-10 120 40 250 Q60 320 80 390" stroke="${o.togaStripe}" stroke-width="12" fill="none"/>` : ''}
      <path d="M-20 98 L0 116 L20 98Z" fill="${L.shirt}"/>`;
  } else if (o.dress) {
    body = `${cloak}${thinLeg(-26, legA)}${thinLeg(26, legB)}
      ${arm(-62, armA, L.sweater0, L.skin0)}
      <path d="M-66 105 Q-74 160 -96 300 L96 300 Q74 160 66 105 Q0 80 -66 105Z" fill="url(#${uid}sw)"/>
      ${o.apron ? `<path d="M-44 180 L44 180 L60 300 L-60 300Z" fill="#e6dfcf"/><path d="M-60 176 L60 176" stroke-width="6"/>` : ''}
      <path d="M-24 96 L0 122 L24 96Z" fill="${L.shirt}"/>`;
  } else {
    body = `${cloak}${leg(-22, legA, L.trousers)}${sit ? '' : leg(22, legB, L.trousers)}
      ${arm(-62, armA, L.sweater0, L.skin0)}
      <path d="M-70 105 Q-78 200 -56 268 L56 268 Q78 200 70 105 Q0 78 -70 105 Z" fill="url(#${uid}sw)"/>
      <path d="M-30 95 L0 132 L30 95 Z" fill="${L.shirt}"/>`;
  }
  const rightArm = pose === 'chest' ? `<path d="M62 110 Q104 160 70 205 L44 186 Q64 160 40 135 Z" fill="${L.sweater1}"/><circle cx="48" cy="198" r="17" fill="${L.skin2}"/>` : arm(62, armB, L.sweater1, L.skin2, o.item);
  const extras = (o.armband ? `<rect x="-78" y="150" width="34" height="22" fill="#e9e2cf" transform="rotate(${armA} -62 118)"/>` : '') +
    (o.label ? `<g transform="translate(34,150) rotate(8)"><rect x="-4" y="0" width="44" height="28" fill="#efe6cc" stroke="${INK}" stroke-width="3"/><line x1="4" y1="10" x2="34" y2="10" stroke="${INK}" stroke-width="2"/><line x1="4" y1="18" x2="28" y2="18" stroke="${INK}" stroke-width="2"/></g>` : '') +
    (o.armor ? [0, 1, 2, 3].map(i => `<path d="M-68 ${126 + i * 30} Q0 ${112 + i * 30} 68 ${126 + i * 30} L68 ${146 + i * 30} Q0 ${132 + i * 30} -68 ${146 + i * 30}Z" fill="${o.armor}" stroke="${INK}" stroke-width="3"/>`).join('') : '') +
    (o.belt ? `<rect x="-62" y="${o.toga ? 230 : 236}" width="124" height="14" fill="${o.belt}"/>` : '') +
    (o.plaid ? `<g stroke="${o.plaid}" stroke-width="4" opacity=".55"><line x1="-50" y1="110" x2="-50" y2="266"/><line x1="-10" y1="100" x2="-10" y2="266"/><line x1="30" y1="100" x2="30" y2="266"/><line x1="-70" y1="160" x2="70" y2="160"/><line x1="-70" y1="210" x2="70" y2="210"/></g>` : '') +
    (o.shield ? `<g transform="translate(-92,190)"><rect x="-58" y="-110" width="116" height="220" rx="18" fill="${o.shield}" stroke="${INK}" stroke-width="5"/><circle r="22" fill="#c8a040" stroke="${INK}" stroke-width="4"/><path d="M-40 -80 L40 -80 M-40 80 L40 80" stroke="#c8a040" stroke-width="6"/></g>` : '') +
    (o.gasmask ? `<rect x="-90" y="230" width="40" height="44" rx="4" fill="#9a8460" stroke="${INK}" stroke-width="3"/><path d="M-70 230 L40 100" stroke="#6a5a40" stroke-width="4"/>` : '');
  const sitDy = sit ? 110 : 0;
  return `
  <g transform="translate(${o.x},${o.y}) scale(${(o.flip ? -1 : 1) * s},${s}) translate(0,${-428 + bob})">
    <defs><linearGradient id="${uid}sw" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${L.sweater0}"/><stop offset="0.7" stop-color="${L.sweater1}"/><stop offset="1" stop-color="${L.sweater2}"/></linearGradient>
    <linearGradient id="${uid}sk" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${L.skin0}"/><stop offset="0.65" stop-color="${L.skin1}"/><stop offset="1" stop-color="${L.skin2}"/></linearGradient></defs>
    ${o.wings ? `<g stroke="${INK}" stroke-width="4">${[-1, 1].map(sd => `<path d="M${sd * 40} 130 Q${sd * 30} -40 ${sd * 10} -170 Q${sd * 70} -60 ${sd * 70} 140Z" fill="#8a5a3a"/>` + [...Array(7)].map((_, i) => `<path d="M${sd * (18 + i * 2)} ${-150 + i * 40} q${sd * 40} -6 ${sd * 52} 10" stroke="#f2ead8" stroke-width="7" fill="none"/>`).join('')).join('')}</g>` : ''}
    ${o.noShadow ? '' : `<ellipse cx="0" cy="${430 - bob}" rx="115" ry="20" fill="#000" opacity=".35"/>`}
    <g transform="translate(0,${sitDy})">
    <g stroke="${INK}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round">${body}${rightArm}${extras}</g>
    ${o.dress || o.toga || o.roman ? '' : `<g stroke="#2a3227" stroke-width="3" opacity=".55"><line x1="-52" y1="250" x2="52" y2="250"/><line x1="-53" y1="258" x2="53" y2="258"/></g>`}
    ${o.rim ? `<path d="M${66 * rimSide} 112 Q${76 * rimSide} 200 ${54 * rimSide} 266" stroke="${rimC}" stroke-width="5" fill="none" opacity=".75"/>` : ''}
    <g transform="rotate(${tilt} 0 60)">
      <g stroke="${INK}" stroke-width="4">${hairBack}</g>
      <rect x="-24" y="66" width="48" height="52" fill="${L.skin0}" stroke="${INK}" stroke-width="4"/>
      ${[-1, 1].map(sd => `<ellipse cx="${sd * 92}" cy="10" rx="15" ry="23" fill="${sd > 0 ? L.skin2 : L.skin0}" stroke="${INK}" stroke-width="4"/><path d="M${sd * 90} 0 Q${sd * 99} 10 ${sd * 90} 22" stroke="${INK}" stroke-width="2.5" fill="none" opacity=".6"/>`).join('')}
      <path d="M0 -98 C58 -98 98 -60 96 -6 C95 48 64 94 0 98 C-64 94 -95 48 -96 -6 C-98 -60 -58 -98 0 -98Z" fill="url(#${uid}sk)" stroke="${INK}" stroke-width="5"/>
      <ellipse cx="0" cy="70" rx="66" ry="22" fill="#5a2a14" opacity=".07"/>
      <path d="M6 2 Q18 20 6 28 Q0 30 -4 27" stroke="${INK}" stroke-width="4" fill="none" stroke-linecap="round" opacity=".85"/><path d="M8 6 Q14 18 8 25" stroke="#fff" stroke-width="3" fill="none" opacity=".25"/>
      ${o.rim ? `<path d="M${70 * rimSide} -60 A98 98 0 0 ${rimSide > 0 ? 1 : 0} ${92 * rimSide} 30" stroke="${rimC}" stroke-width="6" fill="none" opacity=".8"/>` : ''}
      <g stroke="${INK}" stroke-width="4" stroke-linejoin="round">${hairFront}${hat}</g>
      <g stroke="${INK}" stroke-width="6" fill="none" stroke-linecap="round">${brows}</g>
      <g stroke="${INK}" stroke-width="5" fill="none" stroke-linecap="round">${eyes}</g>${beard}<g stroke="${o.beard ? '#f2e2c8' : INK}" stroke-width="5" fill="${o.beard ? 'none' : 'none'}" stroke-linecap="round" transform="translate(0,${o.beard ? 18 : 0})">${o.beard && !['shock', 'shout', 'happy', 'lookup'].includes(ex) ? '' : mouth.replace(/fill="#1e140d"/g, o.beard ? 'fill="#3a1a12"' : 'fill="#1e140d"')}</g>${must}
      <ellipse cx="44" cy="26" rx="12" ry="7" fill="#e79a7a" opacity=".35"/><ellipse cx="-40" cy="26" rx="12" ry="7" fill="#e79a7a" opacity=".25"/>
      ${o.dirt ? `<g fill="#6a5a4a" opacity=".45"><circle cx="-40" cy="-30" r="10"/><circle cx="30" cy="50" r="14"/><circle cx="60" cy="-50" r="8"/><circle cx="-60" cy="30" r="7"/></g>` : ''}
    </g></g>
  </g>`;
}
function person(who, x, y, s, extra) { return hero(Object.assign({ who, x, y, s }, extra || {})); }

// ---------- PROPS ----------
function bike(x, y, s, t, moving) { const r = moving ? (t * 400) % 360 : 0;
  const wheel = (cx) => `<g transform="rotate(${r} ${cx} 0)"><circle cx="${cx}" cy="0" r="62" fill="none" stroke="${INK}" stroke-width="7"/><line x1="${cx - 60}" y1="0" x2="${cx + 60}" y2="0" stroke="${INK}" stroke-width="2"/><line x1="${cx}" y1="-60" x2="${cx}" y2="60" stroke="${INK}" stroke-width="2"/></g>`;
  return `<g transform="translate(${x},${y}) scale(${s}) translate(0,-62)">${wheel(-90)}${wheel(90)}
   <path d="M-90 0 L-20 0 L40 -80 L-40 -80 Z M-20 0 L-48 -96 M40 -80 L90 0 M40 -80 L30 -120" stroke="#2c3a4a" stroke-width="9" fill="none" stroke-linejoin="round"/>
   <rect x="-70" y="-104" width="50" height="12" rx="6" fill="${INK}"/><path d="M14 -124 L50 -124" stroke="${INK}" stroke-width="8" stroke-linecap="round"/></g>`; }
function sleeper(x, y, s, col, headCol, flip) { // person lying under a blanket
  return `<g transform="translate(${x},${y}) scale(${flip ? -s : s},${s})" stroke="${INK}" stroke-width="4"><path d="M-10 -40 Q60 -64 170 -46 Q200 -30 196 0 L-14 0Z" fill="${col}"/>
   <circle cx="-40" cy="-30" r="34" fill="${headCol || '#e6c9a0'}"/><path d="M-56 -32 Q-48 -26 -40 -32" fill="none"/><path d="M-36 -32 Q-28 -26 -20 -32" fill="none"/></g>`; }
function sitter(x, y, s, col, expr) { return person('hero', x, y, s, { pose: 'sit', expr: expr || 'tired', look: { sweater0: col, sweater1: col, sweater2: col }, noShadow: true }); }
function bus(x, y, s, ang) { // red double-decker, generic
  return `<g transform="translate(${x},${y}) rotate(${ang}) scale(${s})" stroke="${INK}" stroke-width="6" stroke-linejoin="round">
   <rect x="-260" y="-300" width="520" height="300" rx="26" fill="#a3271f"/><rect x="-260" y="-160" width="520" height="16" fill="#e8dcc0"/>
   ${[0, 1, 2, 3].map(i => `<rect x="${-230 + i * 120}" y="-276" width="96" height="76" rx="8" fill="#2b3640"/><rect x="${-230 + i * 120}" y="-130" width="96" height="70" rx="8" fill="#2b3640"/>`).join('')}
   <circle cx="-160" cy="0" r="46" fill="#1a1a1a"/><circle cx="160" cy="0" r="46" fill="#1a1a1a"/><circle cx="-160" cy="0" r="16" fill="#777"/><circle cx="160" cy="0" r="16" fill="#777"/></g>`; }
function rubble(x, y, w, h, seed, col) { const r = rnd2(seed); let s = '';
  for (let i = 0; i < 60; i++) { const px = x + (r() - .5) * w, py = y - r() * h * (1 - Math.abs((px - x) / (w / 2))), sz = 14 + r() * 40;
    const c = col || ['#7a4535', '#8a5a44', '#5a4a40', '#9a8a78', '#6b3a2c'][Math.floor(r() * 5)];
    s += `<path d="M${px} ${py} l${sz} ${-sz * 0.3} l${sz * 0.2} ${sz * 0.7} l${-sz * 0.9} ${sz * 0.4}Z" fill="${c}" stroke="${INK}" stroke-width="2"/>`; }
  for (let i = 0; i < 6; i++) { const px = x + (r() - .5) * w * .8, py = y - r() * h * .6; s += `<rect x="${px}" y="${py}" width="${80 + r() * 90}" height="10" fill="#4a3424" stroke="${INK}" stroke-width="2" transform="rotate(${(r() - .5) * 70} ${px} ${py})"/>`; }
  return s; }
function rnd2(seed) { let s = seed * 9301 + 49297; return () => ((s = (s * 9301 + 49297) % 233280) / 233280); }
function sparks(t, x, y, w, h, n, seed) { let s = ''; for (let i = 0; i < n; i++) { const k = (t * (0.15 + hash(seed + i) * 0.25) + hash(i + seed * 3)) % 1;
  const px = x + hash(i + seed) * w + Math.sin(t * 2 + i) * 20, py = y + h - k * h; s += `<circle cx="${px}" cy="${py}" r="${2 + hash(i) * 3}" fill="#ffc46b" opacity="${(1 - k) * 0.9}"/>`; }
  return `<g style="mix-blend-mode:screen">${s}</g>`; }
function rain(t, op) { let s = ''; for (let i = 0; i < 140; i++) { const x = (hash(i) * 2300 + t * 120) % 2300 - 200, y = (hash(i + 50) * 1300 + t * 1600) % 1300 - 100;
  s += `<line x1="${x}" y1="${y}" x2="${x - 10}" y2="${y + 40}" stroke="#c9d6e6" stroke-width="2" opacity="${op}"/>`; } return s; }
function beams(t, x0s, op) { return x0s.map((x0, i) => { const a = Math.sin(t * 0.35 + i * 2) * 18 + (i % 2 ? 12 : -12);
  return `<g transform="rotate(${a} ${x0} 1188)"><polygon points="${x0 - 18},1188 ${x0 + 18},1188 ${x0 + 120},-200 ${x0 - 120},-200" fill="#d8e6ff" opacity="${op}" filter="url(#blur14)"/></g>`; }).join(''); }
function flashBurst(t, t0, x, y) { const k = prog(t, t0, t0 + 0.6); if (k <= 0 || k >= 1) return ''; return `<circle cx="${x}" cy="${y}" r="${200 + k * 500}" fill="#ffd28a" opacity="${(1 - k) * 0.6}" filter="url(#blur30)" style="mix-blend-mode:screen"/>`; }
function card(lines, a) { // centered caption card on dark
  return `<g opacity="${a}">${lines.map((l, i) => `<text x="960" y="${500 + i * 90 - (lines.length - 1) * 45}" text-anchor="middle" font-family="${l.serif ? 'Georgia, serif' : 'Poppins'}" font-weight="700" font-size="${l.size || 64}" letter-spacing="${l.ls || 4}" fill="${l.col || '#f1e4c4'}">${l.t}</text>`).join('')}</g>`; }
function caption(text, a) { // lower-third handwritten-ish note
  if (a <= 0) return ''; return `<g opacity="${a}"><rect x="${960 - text.length * 13 - 30}" y="900" width="${text.length * 26 + 60}" height="70" rx="8" fill="#0d0b09" opacity=".7"/>
   <text x="960" y="947" text-anchor="middle" font-family="Poppins" font-weight="600" font-size="36" letter-spacing="2" fill="#efe3c8">${text}</text></g>`; }

// ---------- BOMBERS ----------
function bomber(x, y, s, col, op) {
  // seen from below, flying to the right: wings span up/down
  return `<g transform="translate(${x},${y}) scale(${s})" fill="${col}" opacity="${op}">
    <path d="M-72 -5 Q-20 -9 50 -7 Q74 -4 78 0 Q74 4 50 7 Q-20 9 -72 5Z"/>
    <path d="M14 -6 L-14 -6 L-30 -92 L-16 -94Z"/><path d="M14 6 L-14 6 L-30 92 L-16 94Z"/>
    <ellipse cx="14" cy="-34" rx="20" ry="7"/><ellipse cx="14" cy="34" rx="20" ry="7"/>
    <path d="M-58 -4 L-66 -4 L-76 -30 L-68 -31Z"/><path d="M-58 4 L-66 4 L-76 30 L-68 31Z"/></g>`;
}
// formation: rows of vics flying in direction +x. n rows, per row k vics.
function formation(t, o) {
  let s = ''; const sp = o.speed || 60;
  for (let r = 0; r < o.rows; r++) for (let k = 0; k < o.perRow; k++) for (let v = 0; v < 3; v++) {
    const id = r * 100 + k * 10 + v;
    const baseX = o.x0 + k * o.dx + (r % 2) * o.dx * 0.5 + (v === 0 ? 0 : -110 * o.s) + t * sp;
    const baseY = o.y0 + r * o.dy + (v === 0 ? 0 : v === 1 ? -210 * o.s : 210 * o.s) + Math.sin(t * 0.8 + id) * 2;
    const sc = o.s * (1 + r * (o.grow || 0));
    if (o.appear !== undefined && (o.appear + (r * o.perRow + k) * (o.stagger || 0)) > t) continue;
    s += bomber(((baseX % (o.wrap || 1e9)) + (o.wrap || 1e9)) % (o.wrap || 1e9) - (o.wrap ? 200 : 0), baseY, sc, o.col || '#262a30', o.op || 0.95);
  }
  return s;
}

// ---------- SMOKE & FIRE ----------
function smoke(t, x, y, h, w, seed, col) {
  let s = `<g filter="url(#blur14)">`;
  for (let i = 0; i < 20; i++) {
    const k = ((i / 20) + t * 0.035 + hash(seed + i) * 0.05) % 1;
    const yy = y - k * h, ww = w * (0.5 + k * 1.6), dx = Math.sin(k * 4 + seed) * 40 + k * 180;
    s += `<ellipse cx="${x + dx}" cy="${yy}" rx="${ww}" ry="${ww * 0.6}" fill="${col || '#1c1717'}" opacity="${0.7 * (1 - k * 0.55)}"/>`;
  }
  return s + `</g>`;
}
function fireGlow(t, x, y, w) {
  const f = 0.8 + 0.2 * Math.sin(t * 9 + x) * Math.sin(t * 5.3 + x * 0.1);
  return `<ellipse cx="${x}" cy="${y}" rx="${w * 1.6}" ry="${w * 0.5}" fill="#ff7a2e" opacity="${0.55 * f}" filter="url(#blur30)" style="mix-blend-mode:screen"/>
          <ellipse cx="${x}" cy="${y + 4}" rx="${w * 0.6}" ry="${w * 0.18}" fill="#ffd27a" opacity="${0.8 * f}" filter="url(#blur8)" style="mix-blend-mode:screen"/>`;
}

// ---------- OVERLAYS ----------
function birds(t, x0, y0, n) {
  let s = ''; for (let i = 0; i < n; i++) { const k = t * (150 + hash(i) * 120); const x = x0 + hash(i + 3) * 300 + k * 1.2, y = y0 + hash(i + 7) * 120 - k * 0.7; const f = Math.sin(t * 18 + i) * 8;
    s += `<path d="M${x - 14} ${y - f} Q${x - 6} ${y - 6} ${x} ${y} Q${x + 6} ${y - 6} ${x + 14} ${y - f}" stroke="#2a2a2a" stroke-width="3" fill="none"/>`; }
  return s;
}
function tag(text, a) { // year/place tag top-left
  if (a <= 0) return '';
  return `<g transform="translate(60,52)" opacity="${a}"><rect width="${34 + text.length * 17}" height="52" rx="6" fill="#0d0b09" opacity=".72"/><rect width="5" height="52" fill="#e3a55a"/>
   <text x="22" y="35" font-family="Poppins" font-weight="700" font-size="24" letter-spacing="4" fill="#efe3c8">${text}</text></g>`;
}
function grade(col, op, mode) { return `<rect width="1920" height="1080" fill="${col}" opacity="${op}" style="mix-blend-mode:${mode || 'soft-light'}"/>`; }
function vignette(strength) { return `<rect width="1920" height="1080" fill="url(#vig)" opacity="${strength}"/>`; }
function grainLayer(t) { const f = Math.floor(t * 24); const ox = -Math.floor(hash(f) * 260), oy = -Math.floor(hash(f + 9) * 200);
  return `<image href="bg/grain.png" x="${ox}" y="${oy}" width="2200" height="1300" opacity=".13" style="mix-blend-mode:overlay"/>`; }

function handItem(it, x, y) { // drawn in the arm's rotated frame; arm hangs down, so 'down' is +y
  if (it === 'sword') return `<g transform="translate(${x},${y})"><rect x="-6" y="-10" width="12" height="150" fill="#d8dce0" stroke="${INK}" stroke-width="3"/><rect x="-24" y="-16" width="48" height="12" fill="#8a6a28"/></g>`;
  if (it === 'dagger') return `<g transform="translate(${x},${y})"><path d="M-6 0 L0 80 L6 0Z" fill="#d8dce0" stroke="${INK}" stroke-width="3"/><rect x="-16" y="-8" width="32" height="10" fill="#8a6a28"/></g>`;
  if (it === 'scroll') return `<g transform="translate(${x},${y})"><rect x="-40" y="-12" width="80" height="34" fill="#e8dcb8" stroke="${INK}" stroke-width="3"/><circle cx="-40" cy="5" r="17" fill="#d8c898" stroke="${INK}" stroke-width="3"/></g>`;
  if (it === 'torch') return `<g transform="translate(${x},${y})"><rect x="-7" y="-20" width="14" height="110" fill="#6a4a2a"/><path d="M0 100 Q-24 140 0 180 Q24 140 0 100Z" fill="#ffb43a" transform="rotate(180 0 100)"/></g>`;
  if (it === 'bread') return `<g transform="translate(${x},${y + 10})"><ellipse rx="40" ry="24" fill="#c8964a" stroke="${INK}" stroke-width="3"/></g>`;
  if (it === 'staff') return `<g transform="translate(${x},${y})"><rect x="-6" y="-60" width="12" height="260" fill="#6a4a2a"/></g>`;
  return '';
}
const RLOOK = { trousers: '#d8b48a', shoes: '#6a4428' };
Object.assign(CAST, {
  roman: { roman: true, belt: '#5a3a22', look: Object.assign({}, RLOOK, { trousers: '#cfae86', shirt: '#55634c' }) }, // hero in a green tunic, bare legs, sandals
  baker: { roman: true, belt: '#5a3a22', look: { trousers: '#cfae86', shoes: '#6a4428', shirt: '#55634c' } },
  legion: { roman: true, hat: 'legion', hairStyle: 'none', armor: '#9aa0a6', shield: '#a8302a', belt: '#5a3a22', look: { sweater0: '#8a2a22', sweater1: '#a8382c', sweater2: '#c04a38', trousers: '#cfae86', shoes: '#6a4428', shirt: '#a8382c' } },
  senator: { toga: true, togaStripe: '#6a2a5a', hairStyle: 'thin', look: { sweater0: '#d8d0bc', sweater1: '#ece6d6', sweater2: '#f6f2e8', shirt: '#ece6d6', hair: '#9a9590', shoes: '#4a2a1a' } },
  senator2: { toga: true, togaStripe: '#6a2a5a', hairStyle: 'curly', look: { sweater0: '#d8d0bc', sweater1: '#ece6d6', sweater2: '#f6f2e8', shirt: '#ece6d6', hair: '#3a2a20', shoes: '#4a2a1a' } },
  king: { toga: true, hat: 'crown', hairStyle: 'curly', beard: true, cloak: '#5a2a4a', look: { sweater0: '#7a3a5a', sweater1: '#8a4a6a', sweater2: '#a05a7a', shirt: '#d8a83a', hair: '#4a3020', shoes: '#3a2a1a' } },
  tarquin: { toga: true, hat: 'crown', hairStyle: 'curly', beard: true, cloak: '#2a1a2a', look: { sweater0: '#3a1a3a', sweater1: '#4a2a4a', sweater2: '#5a3a5a', shirt: '#d8a83a', hair: '#1a1210', shoes: '#1a1210' } },
  brutus: { toga: true, hairStyle: 'curly', look: { sweater0: '#c8c0ac', sweater1: '#dcd6c6', sweater2: '#eae6da', shirt: '#dcd6c6', hair: '#2a1a12', shoes: '#4a2a1a' } },
  lucretia: { dress: true, hairStyle: 'bun', look: { sweater0: '#6a2a2a', sweater1: '#7a3a36', sweater2: '#8a4a44', hair: '#2a1a12', trousers: '#6a2a2a', shirt: '#d8c8a8' } },
  shepherd: { roman: true, belt: '#3a2a1a', look: { sweater0: '#6a5a42', sweater1: '#7a6a50', sweater2: '#8a7a5e', trousers: '#cfae86', shoes: '#5a3a22', shirt: '#7a6a50', hair: '#4a2c18' } },
  shepherd2: { roman: true, belt: '#3a2a1a', hairStyle: 'curly', look: { sweater0: '#5a5a5a', sweater1: '#6a6a6a', sweater2: '#7e7e76', trousers: '#cfae86', shoes: '#5a3a22', shirt: '#6a6a6a', hair: '#6a3a1a' } },
  gaul: { hairStyle: 'long', mustache: true, plaid: '#2a4a2a', look: { sweater0: '#8a6a2a', sweater1: '#a8823a', sweater2: '#c09a4a', trousers: '#4a5a3a', shoes: '#3a2a1a', shirt: '#a8823a', hair: '#c8862a' } },
  brennus: { hairStyle: 'long', mustache: true, beard: true, plaid: '#6a1a1a', cloak: '#3a5a3a', look: { sweater0: '#8a3a2a', sweater1: '#a84a32', sweater2: '#c05a3a', trousers: '#4a3a2a', shoes: '#2a1a12', shirt: '#a84a32', hair: '#d8962a' } },
  hannibal: { roman: true, hairStyle: 'curly', beard: true, cloak: '#3a2a4a', armor: '#b08a3a', look: { sweater0: '#5a2a5a', sweater1: '#6a3a6a', sweater2: '#7a4a7a', trousers: '#a8805a', shoes: '#3a2a1a', shirt: '#6a3a6a', hair: '#1a1210', skin0: '#a8784e', skin1: '#c4946a', skin2: '#d8a87a' } },
  carthaginian: { roman: true, hairStyle: 'curly', beard: true, look: { sweater0: '#5a2a5a', sweater1: '#6a3a6a', sweater2: '#7a4a7a', trousers: '#a8805a', shoes: '#3a2a1a', shirt: '#6a3a6a', hair: '#1a1210', skin0: '#a8784e', skin1: '#c4946a', skin2: '#d8a87a' } },
  scipio: { roman: true, hat: 'legion', hairStyle: 'none', armor: '#c8a040', cloak: '#a8302a', belt: '#5a3a22', look: { sweater0: '#ece6d6', sweater1: '#f2eee4', sweater2: '#fff', trousers: '#cfae86', shoes: '#6a4428', shirt: '#f2eee4' } },
  cato: { toga: true, togaStripe: '#6a2a5a', hairStyle: 'bald', look: { sweater0: '#d8d0bc', sweater1: '#ece6d6', sweater2: '#f6f2e8', shirt: '#ece6d6', hair: '#d8d4cc', shoes: '#4a2a1a' } },
  gracchus: { toga: true, hairStyle: 'curly', look: { sweater0: '#c8c0ac', sweater1: '#dcd6c6', sweater2: '#eae6da', shirt: '#dcd6c6', hair: '#6a3a1a', shoes: '#4a2a1a' } },
  general: { roman: true, hairStyle: 'thin', armor: '#c8a040', cloak: '#a8302a', belt: '#5a3a22', look: { sweater0: '#ece6d6', sweater1: '#f2eee4', sweater2: '#fff', trousers: '#cfae86', shoes: '#6a4428', shirt: '#f2eee4', hair: '#7a7470' } },
  spartacus: { roman: true, hairStyle: 'curly', beard: true, chains: true, belt: '#3a2a1a', look: { sweater0: '#6a5a42', sweater1: '#7a6a50', sweater2: '#8a7a5e', trousers: '#c8a07a', shoes: '#4a2a1a', shirt: '#7a6a50', hair: '#2a1a12' } },
  slave: { roman: true, belt: '#3a2a1a', look: { sweater0: '#7a6e5a', sweater1: '#8a7e6a', sweater2: '#9a8e7a', trousers: '#c8a07a', shoes: '#4a2a1a', shirt: '#8a7e6a', hair: '#3a2a1a' } },
  caesar: { toga: true, togaStripe: '#6a2a5a', hat: 'laurel', hairStyle: 'thin', cloak: '#9a2a2a', look: { sweater0: '#d8d0bc', sweater1: '#ece6d6', sweater2: '#f6f2e8', shirt: '#ece6d6', hair: '#4a3a2a', shoes: '#6a2a1a' } },
  caesarArmor: { roman: true, hat: 'laurel', hairStyle: 'thin', armor: '#c8a040', cloak: '#9a2a2a', belt: '#5a3a22', look: { sweater0: '#ece6d6', sweater1: '#f2eee4', sweater2: '#fff', trousers: '#cfae86', shoes: '#6a4428', shirt: '#f2eee4', hair: '#4a3a2a' } },
  cleopatra: { dress: true, hairStyle: 'bob', hat: 'diadem', look: { sweater0: '#d8c8a0', sweater1: '#ece0bc', sweater2: '#f6eed6', hair: '#141010', trousers: '#c8a060', shirt: '#2a6a8a', skin0: '#b88a5e', skin1: '#d4a87a', skin2: '#e4b88a' } },
  octavian: { toga: true, togaStripe: '#6a2a5a', hairStyle: 'tuft', look: { sweater0: '#d8d0bc', sweater1: '#ece6d6', sweater2: '#f6f2e8', shirt: '#ece6d6', hair: '#8a5a2a', shoes: '#4a2a1a' } },
  augustus: { toga: true, togaStripe: '#6a2a5a', hat: 'laurel', hairStyle: 'tuft', cloak: '#5a2a5a', look: { sweater0: '#d8d0bc', sweater1: '#ece6d6', sweater2: '#f6f2e8', shirt: '#ece6d6', hair: '#8a5a2a', shoes: '#4a2a1a' } },
  antony: { roman: true, hairStyle: 'curly', armor: '#c8a040', cloak: '#6a2a2a', look: { sweater0: '#ece6d6', sweater1: '#f2eee4', sweater2: '#fff', trousers: '#cfae86', shoes: '#6a4428', shirt: '#f2eee4', hair: '#2a1a12' } },
  emperor: { toga: true, hat: 'laurel', hairStyle: 'curly', cloak: '#5a2a5a', look: { sweater0: '#d8d0bc', sweater1: '#ece6d6', sweater2: '#f6f2e8', shirt: '#ece6d6', hair: '#3a2a1a', shoes: '#4a2a1a' } },
  nero: { toga: true, hat: 'laurel', hairStyle: 'curly', beard: true, cloak: '#7a2a5a', look: { sweater0: '#d8c8bc', sweater1: '#ecdcd6', sweater2: '#f6eae8', shirt: '#ece6d6', hair: '#a8582a', shoes: '#4a2a1a' } },
  titus: { toga: true, hat: 'laurel', hairStyle: 'curly', cloak: '#5a2a5a', look: { sweater0: '#d8d0bc', sweater1: '#ece6d6', sweater2: '#f6f2e8', shirt: '#ece6d6', hair: '#3a2a1a', shoes: '#4a2a1a' } },
  trajan: { roman: true, hat: 'laurel', hairStyle: 'thin', armor: '#c8a040', cloak: '#5a2a5a', look: { sweater0: '#ece6d6', sweater1: '#f2eee4', sweater2: '#fff', trousers: '#cfae86', shoes: '#6a4428', shirt: '#f2eee4', hair: '#7a7470' } },
  marcus: { roman: true, hairStyle: 'curly', beard: true, cloak: '#5a2a5a', belt: '#5a3a22', look: { sweater0: '#ece6d6', sweater1: '#f2eee4', sweater2: '#fff', trousers: '#cfae86', shoes: '#6a4428', shirt: '#f2eee4', hair: '#8a8580' } },
  commodus: { roman: true, hat: 'lion', hairStyle: 'curly', beard: true, look: { sweater0: '#a8783a', sweater1: '#b8884a', sweater2: '#c8985a', trousers: '#d8b48a', shoes: '#6a4428', shirt: '#b8884a', hair: '#c8962a' } },
  didius: { toga: true, hairStyle: 'bald', look: { sweater0: '#d8d0bc', sweater1: '#ece6d6', sweater2: '#f6f2e8', shirt: '#ece6d6', hair: '#9a9590', shoes: '#4a2a1a' } },
  praetorian: { roman: true, hat: 'legion', hairStyle: 'none', armor: '#c8a040', shield: '#5a2a5a', belt: '#5a3a22', look: { sweater0: '#ece6d6', sweater1: '#f2eee4', sweater2: '#fff', trousers: '#cfae86', shoes: '#6a4428', shirt: '#f2eee4' } },
  diocletian: { toga: true, hat: 'diadem', hairStyle: 'thin', beard: true, beardCol: '#9a9590', cloak: '#5a2a5a', look: { sweater0: '#8a3a6a', sweater1: '#9a4a7a', sweater2: '#aa5a8a', shirt: '#d8a83a', hair: '#9a9590', shoes: '#3a2a1a' } },
  constantine: { roman: true, hat: 'diadem', hairStyle: 'tuft', armor: '#c8a040', cloak: '#5a2a5a', belt: '#5a3a22', look: { sweater0: '#ece6d6', sweater1: '#f2eee4', sweater2: '#fff', trousers: '#cfae86', shoes: '#6a4428', shirt: '#f2eee4', hair: '#4a3020' } },
  honorius: { toga: true, hat: 'diadem', hairStyle: 'tuft', cloak: '#6a2a6a', look: { sweater0: '#7a3a6a', sweater1: '#8a4a7a', sweater2: '#9a5a8a', shirt: '#d8a83a', hair: '#6a4a2a', shoes: '#3a2a1a' } },
  boyemp: { toga: true, s: .74, hat: 'diadem', hairStyle: 'tuft', cloak: '#6a2a6a', look: { sweater0: '#7a3a6a', sweater1: '#8a4a7a', sweater2: '#9a5a8a', shirt: '#d8a83a', hair: '#c8962a', shoes: '#3a2a1a' } },
  goth: { hairStyle: 'long', beard: true, cloak: '#3a3a2a', look: { sweater0: '#4a4a3a', sweater1: '#5a5a48', sweater2: '#6a6a58', trousers: '#3a3a30', shoes: '#2a1a12', shirt: '#5a5a48', hair: '#a8782a' } },
  odoacer: { hairStyle: 'long', beard: true, mustache: true, armor: '#8a8e94', cloak: '#3a4a5a', look: { sweater0: '#4a5a6a', sweater1: '#5a6a7a', sweater2: '#6a7a8a', trousers: '#3a3a40', shoes: '#2a1a12', shirt: '#5a6a7a', hair: '#c8a05a' } },
  c11: { roman: true, hat: 'byz', hairStyle: 'curly', beard: true, armor: '#c8a040', cloak: '#6a2a6a', belt: '#5a3a22', look: { sweater0: '#5a2a5a', sweater1: '#6a3a6a', sweater2: '#7a4a7a', trousers: '#5a2a5a', shoes: '#3a1a1a', shirt: '#6a3a6a', hair: '#3a2a1a' } },
  mehmed: { dress: true, hat: 'turban', hairStyle: 'none', beard: true, look: { sweater0: '#8a2a2a', sweater1: '#a8382c', sweater2: '#c04a38', trousers: '#3a2a1a', shirt: '#d8a83a', hair: '#2a1a12', shoes: '#3a2a1a', skin0: '#c09a72', skin1: '#dab48a', skin2: '#eac49a' } },
  woman: { dress: true, hairStyle: 'bun', look: { sweater0: '#6a7a8a', sweater1: '#7a8a9a', sweater2: '#8a9aaa', hair: '#3a2a1a', trousers: '#6a7a8a', shirt: '#d8c8a8' } },
  marius: { roman: true, hairStyle: 'thin', armor: '#9aa0a6', cloak: '#a8302a', belt: '#5a3a22', look: { sweater0: '#8a2a22', sweater1: '#a8382c', sweater2: '#c04a38', trousers: '#cfae86', shoes: '#6a4428', shirt: '#a8382c', hair: '#7a7470' } },
  sulla: { roman: true, hairStyle: 'tuft', armor: '#c8a040', cloak: '#6a2a2a', belt: '#5a3a22', look: { sweater0: '#ece6d6', sweater1: '#f2eee4', sweater2: '#fff', trousers: '#cfae86', shoes: '#6a4428', shirt: '#f2eee4', hair: '#c8862a' } },
  crassus: { toga: true, togaStripe: '#6a2a5a', hairStyle: 'bald', look: { sweater0: '#d8d0bc', sweater1: '#ece6d6', sweater2: '#f6f2e8', shirt: '#ece6d6', hair: '#7a7470', shoes: '#4a2a1a' } },
  messenger2: { roman: true, belt: '#3a2a1a', cloak: '#6a5a42', look: { sweater0: '#8a7a5a', sweater1: '#9a8a6a', sweater2: '#aa9a7a', trousers: '#cfae86', shoes: '#5a3a22', shirt: '#9a8a6a', hair: '#3a2a1a' } },
  manlius: { roman: true, hat: 'legion', hairStyle: 'none', armor: '#9aa0a6', belt: '#5a3a22', look: { sweater0: '#8a2a22', sweater1: '#a8382c', sweater2: '#c04a38', trousers: '#cfae86', shoes: '#6a4428', shirt: '#a8382c' } },
});
