// v2 (narrator only) part p0. Shots start ON the spoken word (whisper WORDS), found with a moving cursor so repeats resolve in order.
const S = []; const sh = (t0, k, o = {}) => S.push(Object.assign({ t0, k }, o));
const norm = s => s.toLowerCase().replace(/[^a-z0-9]/g, '');
let CUR = 0;
function w(phrase, d = -0.08) {   // start time of the next occurrence of phrase (1+ words) after the cursor
  const ps = phrase.split(' ').map(norm);
  for (let i = CUR; i < WORDS.length; i++) {
    if (ps.every((p, j) => WORDS[i + j] && norm(WORDS[i + j][2]) === p)) { CUR = i + 1; return Math.max(0, WORDS[i][0] + d); }
  }
  console.warn('word not found:', phrase); return WORDS[CUR] ? WORDS[CUR][0] : 0;
}
const CAPS = {
  'nv_hq.jpg': 'NVIDIA HEADQUARTERS · SANTA CLARA, CALIFORNIA', 'h100a.jpg': 'NVIDIA H100 AI CHIPS', 'h100b.jpg': 'NVIDIA H100 AI CHIPS', 'b200.jpg': 'NVIDIA B200 AI CHIP',
  'aws1.jpg': 'AMAZON DATA CENTERS · OREGON', 'aws2.jpg': 'AMAZON DATA CENTERS · OREGON', 'meta_dc.jpg': 'META DATA CENTER · PRINEVILLE, OREGON', 'racks1.jpg': 'INSIDE A DATA CENTER',
  'gold1.jpg': 'GOLD MINERS · CALIFORNIA, 1850s', 'gold3.jpg': 'MOKELUMNE RIVER, CALIFORNIA · 1850', 'gold2c.jpg': 'LIFE IN THE GOLD MINES · 1850s', 'nyse.jpg': 'NEW YORK STOCK EXCHANGE', 'sutter.jpg': "SUTTER'S MILL, WHERE GOLD WAS FOUND · 1848", 'sf1851.jpg': 'SAN FRANCISCO HARBOR · 1851', 'ships_sf.jpg': 'SHIPS LEFT BEHIND BY GOLD SEEKERS · SAN FRANCISCO', 'panning.jpg': 'PANNING FOR GOLD · 1849', 'ingots.jpg': 'GOLD INGOTS · CALIFORNIA, 1850', 'msft_dc.jpg': 'MICROSOFT DATA CENTER · NETHERLANDS', 'goog_dc.jpg': 'GOOGLE DATA CENTER · IOWA', 'b200.jpg': 'NVIDIA B200 AI CHIP',
};
const I = (t0, im, o = {}) => sh(t0, 'I', Object.assign({ img: im, cap: CAPS[im] }, o));
const V = (t0, clip, o = {}) => sh(t0, 'V', Object.assign({ clip }, o));
const O = (t0, o) => sh(t0, 'O', o);
const Y = (t0, o) => sh(t0, 'Y', o);

V(0, 'chip1.webm', { ss: 0 });                                                     // Imagine you sell the most wanted product on Earth.
V(w('everyone'), 'mall1.webm', { ss: 0.5 });                                       // Everyone is lining up for it.
V(w('and then'), 'crowd1.webm', { ss: 1 });                                        // biggest customer walks in
V(w('billions'), 'cash1.webm', { ss: 0.5 });                                       // I'll take billions of dollars' worth.
{ const t = w('pay you'); O(t, { clip: 'cash1.webm', ss: 3, icons: [[t, 'iou', 960, 500, 560, null, false]], flash: true }); }
Y(w('and you say'), { clip: 'cash1.webm', ss: 5, text: 'YES?!', fs: 300, dim: .5 });
Y(w('according'), { img: 'nv_hq.jpg', text: 'REPORTS SAY...', fs: 150, c: '#fff', sub: 'FINANCIAL TIMES · REUTERS · SEMAFOR', dim: .62 });
I(w('nvidia'), 'nv_hq.jpg', { fx: .25, fy: .8 });
I(w('chip company'), 'h100a.jpg', { fx: .3 });
I(w('amazon'), 'aws1.jpg');
Y(w('tens'), { clip: 'chip1.webm', ss: 1.5, text: 'TENS OF BILLIONS', fs: 150, sub: 'OF DOLLARS IN AI CHIPS', dim: .5 });
I(w('advanced'), 'h100b.jpg', { fx: .7 });
Y(w('364'), { img: 'aws2.jpg', roll: [0, 364, '# DAYS'], rollT: 1.3, sub: 'TO PAY', flash: true });
I(w('meta'), 'meta_dc.jpg');
sh(w('90'), 'G', { kind: 'split', gap: .25 });
V(w('and right'), 'stk1.webm', { ss: 0 });
sh(w('lowest'), 'G', { kind: 'stock' });
sh(w('so why'), 'T', { a: 'WHY SAY YES?', b: "NVIDIA'S 364-DAY DEAL, EXPLAINED", noMax: true, noLabel: true });
O(w('and why'), { img: 'nyse.jpg', icons: [[w('nervous'), 'worried', 960, 480, 380, 'NERVOUS?']] });
O(w('by the end'), { clip: 'srv1.webm', ss: 0, icons: [[w('what happened'), 'q', 480, 470, 280, 'WHAT'], [w('why it'), 'iou', 960, 470, 280, 'WHY'], [w('apps'), 'phone', 1440, 470, 280, 'YOUR APPS']] });
Y(w('gold rush'), { img: 'gold3.jpg', text: '1848', sub: 'THE CALIFORNIA GOLD RUSH', c: '#FFE6B8', flash: true });
I(w('someone'), 'sutter.jpg', { fx: .4 });
I(w('hundreds'), 'sf1851.jpg', { fx: .3 });
I(w('west'), 'ships_sf.jpg', { fx: .6 });
I(w('dig'), 'panning.jpg', { fx: .7 });
O(w('most of them'), { img: 'gold1.jpg', icons: [[w('nothing'), 'worried', 700, 470, 300, 'NOTHING'], [w('savings'), 'money', 1220, 470, 300, 'SAVINGS GONE']] });
{ const t0 = w('but one'), t = w('shovels'); O(t0, { img: 'gold2c.jpg', icons: [[t, 'shovel', 760, 470, 320, 'SHOVELS'], [t + 0.5, 'money', 1160, 470, 320, 'RICH']] }); }
I(w('because'), 'ingots.jpg', { fx: .5, z0: 1.25, z1: 1.35 });
I(w('everybody'), 'gold1.jpg', { z0: 1.15, z1: 1.03, fx: .7 });
Y(w('new gold rush'), { clip: 'srv1.webm', ss: 5, text: 'AI', fs: 300, sub: 'THE NEW GOLD RUSH', dim: .45 });
I(w('biggest companies'), 'msft_dc.jpg', { fx: .4 });
I(w('racing'), 'goog_dc.jpg', { fx: .6 });
V(w('and to build'), 'srv2.webm', { ss: 2 });
V(w('special'), 'chip1.webm', { ss: 5 });
I(w('nvidia'), 'b200.jpg', { fx: .3 });
O(w('need to win'), { img: 'racks1.jpg', icons: [[w('win'), 'rocket', 760, 470, 300, 'WIN THE RACE?'], [w('running'), 'chip', 1160, 470, 300, 'KEEP BUYING']] });
{ const t = w('shovel seller'); O(t, { img: 'h100a.jpg', icons: [[t, 'chip', 700, 470, 320, 'AI CHIPS'], [t + 0.6, 'shovel', 1220, 470, 320, 'THE SHOVELS']], flash: true }); }

// timing + hold rule (nothing held > 3.4 s without a new crop)
S.sort((a, b) => a.t0 - b.t0); S.forEach((s, i) => s.t1 = i + 1 < S.length ? S[i + 1].t0 : DUR);
const SHOTS = [];
for (const s of S) {
  const d = s.t1 - s.t0;
  if ((s.k === 'I' || s.k === 'V') && d > 3.4) {
    const n = Math.ceil(d / 3.0), st = d / n;
    for (let j = 0; j < n; j++) {
      const p = Object.assign({}, s, { t0: s.t0 + j * st, t1: s.t0 + (j + 1) * st });
      if (j % 2) { p.z0 = 1.2; p.z1 = 1.08; p.fx = 1 - (s.fx ?? .5); p.fy = (s.fy ?? .5) * .8 + .1; if (s.clip) p.ss = (s.ss || 0) + j * st * .4; }
      SHOTS.push(p);
    }
  } else SHOTS.push(s);
}
