// EP21 Samurai - cast (samurai armour, kabuto, topknot, 1877 conscripts, Meiji official), props (katana, flag, seal), cold-open sets
const RED21 = '#e8180f', GOLD21 = '#f0c030';
const SKJ = { skin0: '#c89a72', skin1: '#e2b68c', skin2: '#f0caa2' }; // Japanese skin
Object.assign(HATS, {
  // samurai helmet: black lacquer bowl, flared neck guard (shikoro), gold horns (kuwagata), visor
  kabuto: (o) => {
    const lc = o.lace || '#b8302a';
    // neck guard only at the sides (never over the face): 4 stepped plates per side
    let g = [-1, 1].map(sd => [0, 1, 2, 3].map(i => `<path d="M${sd * 96} ${-44 + i * 26} L${sd * (128 + i * 18)} ${-36 + i * 26} L${sd * (132 + i * 18)} ${-10 + i * 26} L${sd * 100} ${-16 + i * 26}Z" fill="#1a1a1e"/><path d="M${sd * 98} ${-30 + i * 26} L${sd * (130 + i * 18)} ${-22 + i * 26}" stroke="${lc}" stroke-width="5"/>`).join('')).join('');
    g += `<path d="M-104 -36 Q-112 -158 0 -166 Q112 -158 104 -36 Q0 -60 -104 -36Z" fill="#202024"/>` + [-60, -30, 0, 30, 60].map(x => `<path d="M${x} -160 Q${x * 1.15} -100 ${x * 1.2} -44" stroke="#3a3a42" stroke-width="4" fill="none"/>`).join('') +
      `<path d="M-60 -140 Q0 -162 40 -158" stroke="#5a5a64" stroke-width="7" fill="none" opacity=".8"/>`;
    g += `<path d="M-110 -40 Q0 -78 110 -40 L106 -24 Q0 -60 -106 -24Z" fill="#2a2a30"/><circle cx="0" cy="-72" r="16" fill="${GOLD21}"/>`;
    if (o.horns !== false) g += `<path d="M-14 -78 Q-70 -150 -96 -280 Q-56 -170 -2 -94Z" fill="${GOLD21}"/><path d="M14 -78 Q70 -150 96 -280 Q56 -170 2 -94Z" fill="${GOLD21}"/><path d="M-20 -86 Q-60 -150 -82 -250" stroke="#fff4b0" stroke-width="5" fill="none" opacity=".7"/>`;
    return g + [-1, 1].map(sd => `<path d="M${sd * 112} -36 Q${sd * 150} -40 ${sd * 160} -76 Q${sd * 136} -60 ${sd * 108} -56Z" fill="#202024"/>`).join(''); },
  // shaved crown + topknot (chonmage)
  chon: (o) => (o.beard ? BEARD(o.beardCol || '#2a2a2a') : '') + `<path d="M-100 -20 Q-104 -96 -70 -112 L-60 -60 Q-80 -50 -90 -10Z M100 -20 Q104 -96 70 -112 L60 -60 Q80 -50 90 -10Z" fill="${o.hairC || '#141214'}"/>` +
    `<path d="M-60 -116 Q0 -134 60 -116 Q0 -124 -60 -116Z" fill="#e8c8a8" opacity=".5"/><path d="M-16 -118 Q-10 -150 30 -160 Q60 -164 64 -148 Q40 -150 14 -128Z" fill="${o.hairC || '#141214'}"/><rect x="-10" y="-130" width="20" height="12" fill="#f2ead8"/>`,
  // white headband over a topknot
  hachi: (o) => HATS.chon(o) + `<path d="M-104 -52 Q0 -84 104 -52 L104 -30 Q0 -62 -104 -30Z" fill="#f2f2ee"/><path d="M96 -46 Q140 -40 160 -6 Q130 -20 100 -30Z" fill="#f2f2ee"/><circle cx="0" cy="-58" r="12" fill="${RED21}"/>`,
  // 1877 Imperial Japanese Army kepi, dark blue with a red band and a gold star
  kepiJ: (o) => `<path d="M-92 -40 L-84 -150 Q0 -162 84 -150 L92 -40 Q0 -58 -92 -40Z" fill="#1a2240"/><path d="M-92 -60 Q0 -78 92 -60 L92 -40 Q0 -58 -92 -40Z" fill="#b8302a"/><path d="M0 -122 L6 -106 L22 -106 L9 -96 L14 -80 L0 -90 L-14 -80 L-9 -96 L-22 -106 L-6 -106Z" fill="${GOLD21}"/><path d="M-96 -40 Q-40 -40 0 -20 Q60 -30 120 -12 Q60 -44 -96 -44Z" fill="#0e0e14"/>`,
  // slicked western hair for Meiji officials
  slick: (o) => (o.mustache ? `<path d="M-46 64 Q0 50 46 64 Q20 76 0 70 Q-20 76 -46 64Z" fill="${o.hairC || '#141214'}"/>` : '') + `<path d="M-104 -10 Q-112 -120 -10 -128 Q100 -130 106 -20 Q80 -90 10 -96 Q-40 -96 -60 -70 Q-90 -60 -104 -10Z" fill="${o.hairC || '#141214'}"/>`,
});
Object.assign(CAST, {
  samR: { hat: 'kabuto', lace: '#b8302a', hairStyle: 'none', look: LK('#5a1e1a', '#7a2a22', '#943a30', '#2a2a30', '#2a2a30', Object.assign({ shoes: '#2a1e16' }, SKJ)), over: 'yoroi', laceC: '#b8302a' },
  samB: { hat: 'kabuto', lace: '#2a4a8a', horns: false, hairStyle: 'none', look: LK('#1e2a4a', '#2a3a64', '#3a4e80', '#2a2a30', '#2a2a30', Object.assign({ shoes: '#2a1e16' }, SKJ)), over: 'yoroiB' },
  samH: { hat: 'hachi', hairStyle: 'none', look: LK('#2a2a30', '#3a3a42', '#4a4a54', '#3a3a42', '#d8d0c0', Object.assign({ shoes: '#2a1e16' }, SKJ)), over: 'kimonoS' },
  saigo: { hat: 'hachi', s: 1.1, hairStyle: 'none', look: LK('#1e2a3a', '#2a3a4e', '#3a4e64', '#2a3a4e', '#d8d0c0', Object.assign({ shoes: '#2a1e16' }, SKJ)), over: 'kimonoS' },
  consc: { hat: 'kepiJ', hairStyle: 'none', look: LK('#1a2240', '#222c52', '#2e3a68', '#1a2240', '#222c52', Object.assign({ shoes: '#0e0e10' }, SKJ)), over: 'uniJ' },
  okubo: { hat: 'slick', mustache: true, hairStyle: 'none', look: LK('#16161a', '#222228', '#30303a', '#16161a', '#f2f2f2', Object.assign({ shoes: '#0a0a0a' }, SKJ)), over: 'tie' },
  guard21: { hat: 'chon', hairStyle: 'none', look: LK('#5a4a32', '#6e5c40', '#86704e', '#4a3a2a', '#d8ccb0', Object.assign({ shoes: '#4a3a2a' }, SKJ)), over: 'kimonoS' },
});
Object.assign(OVER14, {
  // lamellar armour: rows of laced plates, big shoulder plates (sode), skirt plates (kusazuri)
  yoroi: (lc) => { lc = typeof lc === 'string' ? lc : '#b8302a'; let g = `<path d="M-70 104 Q-78 180 -66 250 L66 250 Q78 180 70 104 Q0 88 -70 104Z" fill="#26262c"/>`;
    for (let r = 0; r < 6; r++) g += `<path d="M-68 ${118 + r * 22} L68 ${118 + r * 22}" stroke="${lc}" stroke-width="9"/>` + [...Array(7)].map((_, i) => `<path d="M${-60 + i * 20} ${110 + r * 22} L${-60 + i * 20} ${126 + r * 22}" stroke="#d8c890" stroke-width="2"/>`).join('');
    g += `<path d="M-40 112 Q0 140 40 112" stroke="${GOLD21}" stroke-width="5" fill="none"/>`;
    [-1, 1].forEach(sd => { g += `<path d="M${sd * 66} 100 L${sd * 128} 112 L${sd * 122} 214 L${sd * 64} 200Z" fill="#26262c"/>` + [0, 1, 2, 3].map(r => `<path d="M${sd * 68} ${118 + r * 24} L${sd * 124} ${130 + r * 22}" stroke="${lc}" stroke-width="8"/>`).join(''); });
    g += [-1, 0, 1].map(i => `<path d="M${i * 44 - 24} 246 L${i * 44 + 24} 246 L${i * 50 + 28} 312 L${i * 50 - 28} 312Z" fill="#26262c"/>` + [0, 1].map(r => `<path d="M${i * 46 - 24} ${266 + r * 22} L${i * 46 + 24} ${266 + r * 22}" stroke="${lc}" stroke-width="7"/>`).join('')).join('');
    return g; },
  yoroiB: () => OVER14.yoroi('#2a5aa8'),
  // kimono with hakama: crossed collar + dark sash
  kimonoS: () => `<path d="M-30 100 L10 190 L30 100" stroke="#f2ead8" stroke-width="12" fill="none"/><path d="M-64 196 L64 196 L64 226 L-64 226Z" fill="#1a1a1e"/><path d="M20 196 L40 160 L56 176" stroke="#3a2a1a" stroke-width="8" fill="none"/>`,
  // 1877 army jacket: dark blue, brass buttons, white crossbelt, black belt
  uniJ: () => `<path d="M-70 104 L70 250" stroke="#f2f2ee" stroke-width="14"/>${[0, 1, 2, 3, 4].map(i => `<circle cx="-6" cy="${120 + i * 26}" r="6" fill="${GOLD21}"/>`).join('')}<rect x="-66" y="226" width="132" height="16" fill="#0e0e10"/><rect x="-10" y="226" width="20" height="16" fill="${GOLD21}"/><path d="M-70 104 L-70 124 L70 124 L70 104" stroke="#b8302a" stroke-width="6" fill="none"/>`,
  tie: OVER14.tie || (() => `<path d="M-10 104 L10 104 L14 200 L0 220 L-14 200Z" fill="#6a1a1a"/>`),
});
// person wrapper: Q + overlays + katana / rifle in hand
function J21(who, x, y, s, o) { o = o || {}; const c = CAST[who] || {}; const ss = s * (c.s || 1); const f = o.flip ? -1 : 1;
  let g = Q(who, x, y, s, Object.assign({ lace: c.lace, horns: c.horns, mustache: c.mustache, noOver: 1 }, o));
  if (c.over && OVER14[c.over]) g += `<g transform="translate(${x},${y}) scale(${f * ss},${ss}) translate(0,-428)" stroke="${INK}" stroke-width="4">${OVER14[c.over](c.laceC)}</g>`;
  if (o.katana) g += katana21(x + f * 70 * ss, y - 170 * ss, ss * 1.15, f * (o.kAng === undefined ? -35 : o.kAng), o.glint);
  if (o.rifle) g += rifle(x + f * (o.aim ? 40 : 30) * ss, y - (o.aim ? 300 : 170) * ss, ss * 1.1, o.aim ? (o.flip ? 180 : 0) : (o.flip ? -100 : -80));
  return g; }
function katana21(x, y, s, ang, glint) { return `<g transform="translate(${x},${y}) rotate(${ang}) scale(${s})" stroke="${INK}" stroke-width="4"><path d="M-6 0 L-6 -40 L6 -40 L6 0Z" fill="#c8a040"/><rect x="-9" y="0" width="18" height="90" rx="4" fill="#1a1a22"/>${[0, 1, 2, 3].map(i => `<path d="M-9 ${12 + i * 20} L9 ${22 + i * 20}" stroke="#e8e0cc" stroke-width="3"/>`).join('')}<ellipse cx="0" cy="-44" rx="26" ry="9" fill="#2a2a2a"/>` +
  `<path d="M-6 -50 Q-10 -260 14 -440 Q6 -260 6 -50Z" fill="#dfe6ec"/><path d="M2 -60 Q0 -250 12 -420" stroke="#ffffff" stroke-width="3" fill="none"/>` + (glint ? `<path d="M10 -380 L14 -404 L18 -380 L42 -376 L18 -372 L14 -348 L10 -372 L-14 -376Z" fill="#fff" stroke="none" opacity="${glint}"/>` : '') + `</g>`; }
function flag21(x, y, s, t) { const w = (i) => Math.sin(t * 4 + i * .9) * 10; let d = `M0 0`; for (let i = 0; i <= 8; i++) d += ` L${i * 40} ${w(i)}`; for (let i = 8; i >= 0; i--) d += ` L${i * 40} ${220 + w(i)}`;
  return `<g transform="translate(${x},${y}) scale(${s})" stroke="${INK}" stroke-width="5"><rect x="-10" y="-20" width="14" height="560" fill="#5a3a22"/><path d="${d}Z" fill="#f4f0e8"/><circle cx="160" cy="${110 + w(4)}" r="62" fill="${RED21}" stroke="none"/></g>`; }
function seal21(x, y, s, t) { return `<g transform="translate(${x},${y}) scale(${s}) rotate(${t * 4})" stroke="#8a6a1a" stroke-width="4">${[...Array(16)].map((_, i) => `<ellipse cx="0" cy="-120" rx="26" ry="88" transform="rotate(${i * 22.5})" fill="${GOLD21}"/>`).join('')}<circle r="52" fill="${GOLD21}"/><circle r="40" fill="#f8d870" stroke="none"/></g>`; }
// ---------- Shiroyama at night: angle 'wide' (tiny hill vs the army's campfires), 'group' (samurai with torches), 'close' (one face)
function stars21(t, n) { return [...Array(n || 70)].map((_, i) => `<circle cx="${hash(i * 7) * 1920}" cy="${hash(i * 13) * 520}" r="${1 + hash(i) * 2}" fill="#fff" opacity="${.3 + .5 * Math.abs(Math.sin(t * .8 + i))}"/>`).join(''); }
function hill21(t, lt, o) { o = o || {}; const ang = o.angle || 'wide'; let g = sky19('#03050c', '#142038') + stars21(t) + `<circle cx="1540" cy="190" r="70" fill="#f4ecd0"/><circle cx="1540" cy="190" r="150" fill="#f4ecd0" opacity=".08"/>` + cloudsB(t * .6, 260, '#1a2440', .6);
  if (ang === 'wide') {
    g += `<path d="M0 760 Q300 700 700 740 Q1200 690 1920 730 L1920 1080 L0 1080Z" fill="#0c1018"/>`;
    // the hill (Shiroyama) on the left with a few torches
    g += `<path d="M-60 760 Q120 420 380 380 Q600 400 760 600 Q860 700 980 760Z" fill="#141c24" stroke="${INK}" stroke-width="5"/>` + [...Array(6)].map((_, i) => `<path d="M${120 + i * 70} ${520 - Math.sin(i / 5 * Math.PI) * 120} l-14 40 l28 0Z" fill="#0a1010"/>`).join('');
    g += [...Array(9)].map((_, i) => torch14(260 + i * 34, 410 + Math.abs(i - 4) * 12, t + i, .38)).join('');
    // the army below: endless campfires, tents, cannon line
    for (let r = 0; r < 6; r++) for (let i = 0; i < 26; i++) { const x = 900 + i * 42 + (r % 2) * 20 + hash(r * 40 + i) * 14, y = 790 + r * 46; g += `<circle cx="${x}" cy="${y}" r="${6 + r}" fill="#ffb040" opacity="${.55 + .3 * Math.sin(t * 7 + i + r)}"/><circle cx="${x}" cy="${y}" r="${20 + r * 3}" fill="#ffb040" opacity=".08"/>`; }
    g += [...Array(10)].map((_, i) => `<path d="M${960 + i * 96} 1000 l30 -46 l30 46Z" fill="#1a1e26" stroke="${INK}" stroke-width="3"/>`).join('');
    if (o.count) { const a = prog(lt, o.count, o.count + .4); g += `<g opacity="${a}"><text x="420" y="300" text-anchor="middle" font-family="Arial Black,Arial" font-size="92" fill="#fff" stroke="${INK}" stroke-width="12" paint-order="stroke">~500</text><text x="420" y="350" text-anchor="middle" font-family="Georgia,serif" font-weight="bold" font-size="40" fill="#ffe08a" stroke="${INK}" stroke-width="8" paint-order="stroke">SAMURAI</text></g>`;
      const b = prog(lt, o.count + 1.4, o.count + 2); g += `<g opacity="${b}"><text x="1420" y="700" text-anchor="middle" font-family="Arial Black,Arial" font-size="110" fill="${RED21}" stroke="${INK}" stroke-width="12" paint-order="stroke">30,000</text><text x="1420" y="752" text-anchor="middle" font-family="Georgia,serif" font-weight="bold" font-size="40" fill="#fff" stroke="${INK}" stroke-width="8" paint-order="stroke">SOLDIERS WITH RIFLES</text></g>`; }
    return g; }
  // group / close: on top of the hill
  g += `<path d="M0 880 Q600 800 1200 850 Q1600 820 1920 860 L1920 1080 L0 1080Z" fill="#10161e"/>` + [...Array(18)].map((_, i) => `<path d="M${i * 110} 900 q10 -40 ${20 + hash(i) * 10} -60" stroke="#1e2a2a" stroke-width="5" fill="none" transform="rotate(${Math.sin(t * 2 + i) * 3} ${i * 110} 900)"/>`).join('');
  g += [...Array(14)].map((_, i) => `<circle cx="${hash(i * 3) * 1920}" cy="${980 - ((t * 40 + hash(i) * 600) % 600)}" r="3" fill="#ffb040" opacity="${.6 * (1 - ((t * 40 + hash(i) * 600) % 600) / 600)}"/>`).join(''); // embers
  if (ang === 'group') {
    g += torch14(250, 650, t, 1.2) + torch14(1680, 640, t + 2, 1.2);
    const cast = [['samB', 380, 1000, .95, { flip: 0, katana: 1, kAng: -20 }], ['samH', 640, 1010, 1.0, { katana: 1, kAng: -60 }], ['samR', 960, 1030, 1.2, { katana: 1, kAng: -15, glint: .5 + .5 * Math.sin(t * 3), expr: 'determined' }], ['samH', 1280, 1010, 1.0, { flip: 1, katana: 1, kAng: -50 }], ['samB', 1540, 1000, .95, { flip: 1, katana: 1, kAng: -25 }]];
    g += cast.map(a => J21(a[0], a[1], a[2], a[3], Object.assign({ expr: 'determined', blink: t + a[1] * .01 }, a[4]))).join('');
    return g + `<rect width="1920" height="1080" fill="#ff9a40" opacity=".06"/>`; }
  // close: one samurai face in torch light
  g += torch14(1500, 560, t, 1.6);
  g += J21(o.who || 'samR', 860, 1640, 2.3, { expr: o.expr || 'determined', katana: 1, kAng: -55, glint: .6 + .4 * Math.sin(t * 3), blink: t * 1.3 });
  return g + `<rect width="1920" height="1080" fill="#ff8a30" opacity=".07"/>`; }
// ---------- the government army: line of conscripts with rifles, cannons, flag; angle 'line' or 'close'
function army21(t, lt, o) { o = o || {}; let g = sky19('#0a1020', '#3a3048') + stars21(t, 30) + `<path d="M0 700 L1920 680 L1920 1080 L0 1080Z" fill="#1a1a1e"/>` + `<path d="M0 760 Q600 740 1200 760 Q1600 750 1920 770" stroke="#2a2a30" stroke-width="40" fill="none"/>`;
  if (o.angle === 'close') {
    g += flag21(1260, 160, 1.2, t) + [...Array(5)].map((_, i) => J21('consc', 200 + i * 120, 840, .55, { rifle: 1, blink: t + i, noShadow: 1 })).join('');
    return g + J21('consc', 900, 1900, 3.0, { expr: o.expr || 'neutral', rifle: 1, blink: t * 1.4 }); }
  g += flag21(1500, 140, 1.0, t);
  // two rows: kneeling-height back row + standing front row aiming
  for (let i = 0; i < 9; i++) g += J21('consc', 120 + i * 200, 850, .62, { rifle: 1, aim: 1, flip: 1, blink: t + i, noShadow: 1 });
  for (let i = 0; i < 8; i++) g += J21('consc', 200 + i * 220, 1020, .9, { rifle: 1, aim: 1, flip: 1, blink: t + i * 1.3 });
  g += cannon13(1700, 960, .6, '') ;
  const fl = o.fire && lt > o.fire ? Math.max(0, 1 - (lt - o.fire) * 3) : 0;
  if (fl) g += [...Array(8)].map((_, i) => `<circle cx="${80 + i * 220}" cy="${890}" r="${40 * fl + 10}" fill="#ffe08a" opacity="${fl}"/>`).join('') + `<rect width="1920" height="1080" fill="#fff4d0" opacity="${fl * .25}"/>`;
  return g; }
// ---------- Japan map: red glow, years text
function mapJ21(t, lt, o) { o = o || {}; const r = 'jpn'; let g = `<image href="bm15_jpn.jpg" width="1920" height="1080" preserveAspectRatio="none"/>`;
  const a = prog(lt, o.red === undefined ? .2 : o.red, (o.red === undefined ? .2 : o.red) + .7);
  JPN21.forEach(p => { g += fillR20(r, p, RED21, a, { op: .6 }); });
  const k = PR15(r, 135.77, 35.01), ky = PR15(r, 130.56, 31.6);
  g += `<circle cx="${k[0]}" cy="${k[1]}" r="12" fill="#fff" stroke="${INK}" stroke-width="4"/><text x="${k[0] - 24}" y="${k[1] + 54}" text-anchor="end" font-family="Georgia,serif" font-weight="bold" font-size="38" fill="#fff" stroke="${INK}" stroke-width="8" paint-order="stroke">Kyoto</text>`;
  if (o.kago) g += `<circle cx="${ky[0]}" cy="${ky[1]}" r="${16 + 4 * Math.sin(t * 5)}" fill="${GOLD21}" stroke="${INK}" stroke-width="4"/><text x="${ky[0] + 30}" y="${ky[1] + 60}" font-family="Georgia,serif" font-weight="bold" font-size="38" fill="#fff" stroke="${INK}" stroke-width="8" paint-order="stroke">Kagoshima</text>`;
  if (o.big) { const b1 = prog(lt, o.big, o.big + .3); g += `<g opacity="${b1}"><rect x="140" y="140" width="${o.big2 && lt > o.big2 ? 640 : 720}" height="170" fill="#000" opacity=".8"/><text x="${o.big2 && lt > o.big2 ? 460 : 500}" y="262" text-anchor="middle" font-family="Arial Black,Arial" font-size="104" fill="${o.big2 && lt > o.big2 ? RED21 : '#fff'}">${o.big2 && lt > o.big2 ? '10 YEARS' : '700 YEARS'}</text></g>`;
    if (o.big2 && lt > o.big2) g += `<text x="460" y="370" text-anchor="middle" font-family="Georgia,serif" font-weight="bold" font-size="44" fill="#fff" stroke="${INK}" stroke-width="8" paint-order="stroke">WIPED OUT</text>`; else g += `<text x="500" y="370" text-anchor="middle" font-family="Georgia,serif" font-weight="bold" font-size="44" fill="#fff" stroke="${INK}" stroke-width="8" paint-order="stroke">THE SAMURAI RULE JAPAN</text>`; }
  return g; }
// rough outlines (lon, lat) of the four main islands
const JPN21 = [
  [[129.7, 33.9], [130.9, 34.0], [131.9, 33.5], [131.9, 32.6], [131.4, 31.4], [130.7, 31.0], [130.2, 31.3], [130.3, 32.1], [129.8, 32.7], [129.6, 33.3]], // Kyushu
  [[132.0, 33.9], [133.0, 34.3], [134.2, 34.3], [134.7, 33.8], [134.2, 33.2], [133.0, 32.8], [132.4, 33.1]], // Shikoku
  [[130.9, 34.0], [131.6, 34.6], [132.6, 35.4], [134.0, 35.6], [135.3, 35.6], [136.0, 35.9], [136.8, 37.3], [137.3, 37.5], [138.5, 37.4], [139.5, 38.3], [140.0, 39.7], [140.0, 40.7], [140.9, 41.5], [141.5, 40.6], [141.9, 39.3], [141.0, 38.3], [140.9, 37.0], [140.6, 36.0], [140.8, 35.7], [139.8, 35.0], [139.0, 34.7], [137.0, 34.6], [136.8, 34.3], [135.8, 33.5], [135.1, 34.0], [135.3, 34.6], [134.2, 34.7], [133.0, 34.4], [132.2, 34.2], [131.4, 34.0]], // Honshu
  [[140.0, 41.5], [139.9, 42.6], [140.4, 43.3], [141.4, 43.3], [141.7, 45.4], [142.4, 45.0], [143.6, 44.2], [145.3, 44.3], [145.5, 43.3], [143.9, 42.9], [143.2, 42.0], [141.2, 42.4], [140.5, 42.6], [140.4, 41.6]], // Hokkaido
];
// ---------- "the answer is not the guns": rifles + a red X
function notGuns21(t, lt, o) { let g = sky19('#1a1418', '#3a2a2a') + `<rect y="700" width="1920" height="380" fill="#2a2024"/>`;
  g += [...Array(5)].map((_, i) => rifle(520 + i * 170, 780 - i * 6, 1.3, -60 + i * 4)).join('');
  const a = prog(lt, .6, 1.0); g += `<g opacity="${a}" stroke="${RED21}" stroke-width="40" stroke-linecap="round"><path d="M560 300 L1360 900 M1360 300 L560 900"/></g>`;
  return g + `<text x="960" y="200" text-anchor="middle" font-family="Arial Black,Arial" font-size="80" fill="#fff" stroke="${INK}" stroke-width="12" paint-order="stroke" opacity="${prog(lt, .2, .6)}">NOT THE GUNS</text>`; }
// ---------- the man who gave the order: dark office, lamp, a man in a western suit signing (silhouette until reveal)
function office21(t, lt, o) { o = o || {}; let g = `<rect width="1920" height="1080" fill="#120e0c"/>` + [...Array(10)].map((_, i) => `<rect x="${i * 200}" y="0" width="190" height="780" fill="${['#1e1612', '#1a1310', '#22180f'][i % 3]}"/>`).join('');
  g += `<g stroke="${INK}" stroke-width="7"><rect x="1300" y="140" width="420" height="440" fill="#0a0c18"/><path d="M1510 140 L1510 580 M1300 360 L1720 360" stroke="#2a1e14" stroke-width="16"/></g>` + `<circle cx="1610" cy="250" r="40" fill="#e8e4d0" opacity=".7"/>`;
  g += `<g transform="translate(560,640)" stroke="${INK}" stroke-width="4"><circle cy="-40" r="200" fill="#ffcf7a" opacity="${.12 + .02 * Math.sin(t * 6)}" stroke="none"/><rect x="-14" y="-10" width="28" height="80" fill="#c8a040"/><path d="M-60 -10 Q0 -120 60 -10Z" fill="#2a5a3a"/></g>`;
  const sil = o.reveal === undefined || lt < o.reveal;
  const man = J21('okubo', 960, 1240, 1.9, { expr: 'neutral', blink: t, pose: 'idle' });
  g += sil ? `<g filter="url(#b3)" opacity=".95"><g style="filter:brightness(0)">${man}</g></g>` : man;
  g += `<g stroke="${INK}" stroke-width="6"><path d="M200 780 L1720 780 L1820 1080 L100 1080Z" fill="#2a1a10"/><path d="M200 780 L1720 780" stroke="#c8a040" stroke-width="8"/></g>`;
  const k = clamp(prog(lt, .4, 2.0)); g += `<g transform="translate(980,890) rotate(-3)" stroke="${INK}" stroke-width="4"><rect x="-220" y="-90" width="440" height="190" fill="#f2ead8"/>${[0, 1, 2, 3].map(i => `<rect x="-190" y="${-66 + i * 26}" width="${320 - i * 40}" height="8" fill="#a89a80" stroke="none"/>`).join('')}<path d="M-100 64 ${[...Array(10)].map((_, i) => `Q${-90 + i * 18} ${44 + (i % 2) * 30} ${-82 + i * 18} 64`).join(' ')}" fill="none" stroke="#1e140d" stroke-width="4" stroke-dasharray="320" stroke-dashoffset="${320 * (1 - k)}"/><rect x="120" y="20" width="70" height="70" fill="none" stroke="${RED21}" stroke-width="6" opacity="${k > .9 ? 1 : 0}"/></g>`;
  return g; }
// ---------- the beginning: a lone hired guard with a bow at dawn, rice fields (the samurai were nobody)
function dawnField21(t, lt, o) { let g = sky19('#f0a868', '#fbe2b0') + `<circle cx="1400" cy="380" r="110" fill="#fff2c8"/><circle cx="1400" cy="380" r="240" fill="#fff2c8" opacity=".25"/>` + cloudsB(t, 200, '#f8d0a0', .5) + birds13(t, 5, 180, 7);
  g += `<path d="M0 560 Q400 480 800 530 Q1300 470 1920 540 L1920 640 L0 640Z" fill="#8a7a9a" opacity=".6"/><rect y="620" width="1920" height="460" fill="#6a8a3a"/>`;
  g += [...Array(7)].map((_, r) => `<path d="M0 ${660 + r * 60} L1920 ${650 + r * 62}" stroke="#a8c8d8" stroke-width="${6 + r * 2}" opacity=".5"/>`).join('') + [...Array(40)].map((_, i) => `<path d="M${hash(i) * 1920} ${700 + hash(i * 5) * 360} q4 -24 ${8 + Math.sin(t * 2 + i) * 4} -40" stroke="#4a7a2a" stroke-width="5" fill="none"/>`).join('');
  g += `<g stroke="${INK}" stroke-width="5"><path d="M260 640 L260 520 L420 470 L580 520 L580 640Z" fill="#6a4a2a"/><path d="M230 530 L420 440 L610 530 L560 520 L420 466 L280 520Z" fill="#c8a868"/></g>`;
  return g + J21('guard21', 1020, 1020, 1.25, { expr: 'neutral', blink: t }) + `<g transform="translate(1130,700) scale(1.25)" stroke="${INK}" stroke-width="5"><path d="M0 -260 Q90 0 0 260" fill="none" stroke="#5a3a1a" stroke-width="12"/><path d="M0 -260 L0 260" stroke="#e8e0cc" stroke-width="2"/></g>`; }
