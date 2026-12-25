// DOC05 chapters: scene list, keyed to narration words. Helpers first.
'use strict';
const PD = 'public domain', LOC = 'Library of Congress, ' + PD, WC = 'Wellcome Collection, CC BY 4.0', HB = 'J. H. Hess, “Premature and Congenitally Diseased Infants”, 1922 · ' + PD, ZB = 'J. Zahorsky, “Baby Incubators”, 1905 · ' + PD, BML = 'Brooklyn Museum, no known restrictions', DET = 'Detroit Publishing Co., ' + LOC;
// img: [place, caption, credit, year]
const META = {
  tarnier_p: ['PARIS', 'Stéphane Tarnier', WC, '1880s'], tarnier_s: ['PARIS', 'Section of Tarnier’s incubator', WC, '1880s'], tarnier: ['PARIS', 'The Tarnier incubator in use, Paris', WC, '1887'], inc1890: ['PARIS', 'Incubator for premature babies, 1890', WC, '1890'], matern: ['PARIS', 'The old Maternité, Paris', WC, '1800s'], budin: ['PIERRE BUDIN', 'Pierre Budin', WC, 'PARIS'],
  lion_row: ['PARIS', 'A room of Lion incubators, 1896', WC, '1896'], strand: ['PARIS', 'Lion’s baby incubator shop, Paris, 1896', 'The Strand Magazine, 1896 · ' + PD, '1896'],
  b_illus: ['BERLIN', 'The child hatchery, Berlin, 1896', 'Berliner Illustrirte Zeitung, 11 October 1896 · ' + PD, '1896'], b_graphic: ['BERLIN', 'The artificial foster mother, Berlin, 1896', 'The Graphic, 10 October 1896 · ' + PD, '1896'], b_poster: ['BERLIN', 'Berlin Trade Exhibition poster, 1896', PD, '1896'], berlin1: ['BERLIN', 'Berlin exhibition plan, 1896', PD, '1896'], berlin2: ['BERLIN', 'Plan of the Berlin exhibition, 1896', PD, '1896'], berlin3: ['BERLIN', 'Magazine page on the Berlin exhibition, 1896', PD, '1896'],
  vict: ['LONDON', 'Programme, Earl’s Court, 1897', PD, '1897'], iln1897: ['LONDON', 'Advertisement, 1897', 'Illustrated London News, 1897 · ' + PD, '1897'], shet1897: ['LONDON', '“The Baby Incubator”, drawing, 1897', PD, '1897'], gamp1897: ['LONDON', '“What!!” Cartoon, London, 1897', PD, '1897'], times1897: ['LONDON', 'Advertisement, 1897', PD, '1897'],
  cou1901: ['BUFFALO', 'Martin Couney, 1901', 'Buffalo, 1901 · ' + PD, '1901'], cou1905: ['MINNEAPOLIS', 'Martin Couney, 1905', 'Minneapolis Daily Times, 6 August 1905 · ' + PD, '1905'],
  omaha_bld: ['OMAHA', 'The incubator building, Omaha, 1898', PD, '1898'], omaha_int: ['OMAHA', 'Inside the Omaha show, 1898', PD, '1898'], omaha_ex1: ['OMAHA', 'Nurse and baby, Omaha, 1898', 'Omaha Excelsior, 20 August 1898 · ' + PD, '1898'], omaha_ex2: ['OMAHA', 'An unnamed nurse, Omaha, 1898', 'Omaha Excelsior, 20 August 1898 · ' + PD, '1898'], omaha_post: ['OMAHA', 'Poster, Omaha, 1898', PD, '1898'], omaha: ['OMAHA', 'On the Omaha midway, 1898', 'F. A. Rinehart, ' + PD, '1898'], omaha2: ['OMAHA', 'The Omaha exposition, 1898', PD, '1898'],
  buf_ext: ['BUFFALO', 'The incubator building, Buffalo, 1901', PD, '1901'], buf_int: ['BUFFALO', 'Inside the Buffalo show, 1901', PD, '1901'], buf_crib: ['BUFFALO', 'Two babies in one incubator, Buffalo, 1901', PD, '1901'], buf_weigh: ['BUFFALO', 'Weighing a baby, Buffalo, 1901', PD, '1901'], buf_mid: ['BUFFALO', 'The midway, Buffalo, 1901', PD, '1901'], buf_west: ['BUFFALO', 'The midway, Buffalo, 1901', PD, '1901'], buf_on: ['BUFFALO', 'On the midway, Buffalo, 1901', PD, '1901'], buf_night: ['BUFFALO', 'The exposition at night, Buffalo, 1901', PD, '1901'],
  z_court: ['ST. LOUIS', 'Inside the St. Louis building, 1904', ZB, '1904'], z_glass: ['ST. LOUIS', 'The glass wall, St. Louis, 1904', ZB, '1904'], z_inc1: ['ST. LOUIS', 'An incubator, St. Louis, 1904', ZB, '1904'], z_inc2: ['ST. LOUIS', 'An incubator, St. Louis, 1904', ZB, '1904'], z_mild: ['ST. LOUIS', 'Mildred, one year old', ZB, '1905'], zah_mildred: ['ST. LOUIS', 'First page of the 1905 book', ZB, '1905'], zah_title: ['ST. LOUIS', 'The real book, 1905', ZB, '1905'], zah_epid: ['ST. LOUIS', 'The real book, 1905', ZB, '1905'],
  luna_1905: ['LUNA PARK', 'Luna Park, 1905', DET, '1905'], elephant: ['LUNA PARK', 'Elephant ride, Luna Park', 'Postcard, ' + PD, '1900s'], camel: ['LUNA PARK', 'Riding a camel, Luna Park', DET, '1900s'], circus: ['LUNA PARK', 'Circus rings, Luna Park', DET, '1900s'], loop: ['CONEY ISLAND', 'Loop the Loop, Coney Island', DET, '1900s'], swings: ['LUNA PARK', 'Circle swings, Luna Park', DET, '1900s'], luna_ent: ['LUNA PARK', 'The incubator show, behind the Luna Ride', PD, '1900s'], trib1903: ['LUNA PARK', 'First Luna Park graduates, July 1903', 'New York Tribune, 10 July 1903 · ' + PD, '1903'],
  dl_bld: ['DREAMLAND', 'The incubator building at Dreamland, 1904', PD, '1904'], dl_inc: ['DREAMLAND', 'The incubators at Dreamland, 1904', PD, '1904'], dl_ad: ['DREAMLAND', 'Dreamland advertisement, 1904', 'Brooklyn Daily Times, 7 May 1904 · ' + PD, '1904'], dl_fw: ['DREAMLAND', 'Newspaper page on the Dreamland show, 1904', 'Fort Wayne Sentinel, 6 August 1904 · ' + PD, '1904'], dream_ent: ['DREAMLAND', 'Entrance to Dreamland, 1908', 'Eugene Wemlinger / ' + BML, '1908'], dream_1906: ['DREAMLAND', 'Plan of Dreamland, 1906', 'Sanborn map, DutchTreat, CC BY-SA 4.0, via Wikimedia Commons', '1906'], ad1909: ['DREAMLAND', 'Advertisement, 1909', PD, '1909'],
  fire1: ['CONEY ISLAND', 'After the fire, Dreamland, 1911', LOC, '1911'], fire2: ['CONEY ISLAND', 'After the fire, Coney Island, 1911', 'Bain / ' + LOC, '1911'], fire3: ['CONEY ISLAND', 'After the fire, Coney Island, 1911', 'Bain / ' + LOC, '1911'], fire4: ['CONEY ISLAND', 'Dreamland burned, 27 May 1911', 'Bain / ' + LOC, '1911'], fire5: ['CONEY ISLAND', 'Firemen at Dreamland, 1911', LOC, '1911'], nyt_fire: ['NEW YORK', 'New York Times, 28 May 1911', 'The New York Times, 28 May 1911 · ' + PD, '1911'], nyt1917: ['NEW YORK', 'New York Times, 20 August 1917', 'The New York Times, 20 August 1917 · ' + PD, '1917'],
  better: ['INDIANA', 'Better baby contest poster, Indiana', 'Digital Public Library of America, ' + PD, '1930s'], eug: ['KANSAS', 'Fitter Families contest, Topeka, Kansas', PD, '1920s'],
  h_bed: ['CHICAGO', 'Hess’s heated bed, 1922', HB, '1922'], h_wrap1: ['MEDICAL BOOK', 'A premature baby, from a 1922 textbook', HB, '1922'], h_wrap2: ['MEDICAL BOOK', 'A premature baby, from a 1922 textbook', HB, '1922'], h_feed: ['MEDICAL BOOK', 'Feeding, from a 1922 textbook', HB, '1922'], h_g1: ['MEDICAL BOOK', 'A premature baby, months later, 1922', HB, '1922'], h_g2: ['MEDICAL BOOK', 'A premature baby, from a 1922 textbook', HB, '1922'], h_g3: ['MEDICAL BOOK', '“Baby Peggy”, from a 1922 textbook', HB, '1922'], h_g4: ['MEDICAL BOOK', 'A premature baby, from a 1922 textbook', HB, '1922'], h_g5: ['MEDICAL BOOK', 'Born too soon, some years later, 1922', HB, '1922'], h_c1: ['MEDICAL BOOK', 'A baby’s weight, week by week, 1922', HB, '1922'], h_c2: ['MEDICAL BOOK', 'A baby’s weight, week by week, 1922', HB, '1922'], h_inc: ['MEDICAL BOOK', 'Incubator of the kind Couney used, 1922', HB, '1922'], h_robe: ['MEDICAL BOOK', 'A padded robe for a premature baby, 1922', HB, '1922'], h_tab1: ['MEDICAL BOOK', 'Dressing table for premature babies, 1922', HB, '1922'], h_tab2: ['MEDICAL BOOK', 'A hospital baby station, 1922', HB, '1922'], h_tarn: ['MEDICAL BOOK', 'How the Tarnier incubator worked', HB, '1922'], h_transp: ['MEDICAL BOOK', 'A travelling incubator, 1922', HB, '1922'], hess_preface: ['CHICAGO', 'The real book, 1922', HB, '1922'],
  rand: ['SALLY RAND', 'Sally Rand', 'New York World-Telegram, ' + LOC, '1930s'], rand2: ['SALLY RAND', 'Sally Rand', LOC, '1930s'], cop_pan: ['CHICAGO', 'Century of Progress, Chicago, 1933', 'Kaufmann & Fabry Co., ' + PD, '1933'], cop_air: ['CHICAGO', 'Century of Progress, Chicago', 'Chicago Aerial Survey, ' + PD, '1933'], cop_a: ['CHICAGO', 'Century of Progress, Chicago', 'Chicago Architectural Photographing Co., ' + PD, '1933'], cop_b: ['CHICAGO', 'Hall of Science, Chicago', PD, '1933'], dionne: ['CANADA', 'The Dionne sisters, 1937', PD, '1937'], dionne2: ['CANADA', 'The Dionne sisters', PD, 'CANADA'], dionne34: ['CANADA', 'The Dionne babies and their mother, 1934', PD, '1934'], dionneh: ['CANADA', 'The Dionne farm area, Ontario, 1937', PD, '1937'],
  doc_gellert: ['NEW YORK', 'Passenger list of the Gellert, 1888', 'Passenger list, New York, November 1888 · ' + PD, '1888'], doc_1910census: ['NEW YORK', 'United States census, 1910', 'Thirteenth Census of the United States, 1910 · ' + PD, '1910'], fish: ['FISHBEIN', 'Dr. Morris Fishbein', 'Harris & Ewing, ' + LOC, 'A.M.A.'], fish2: ['FISHBEIN', 'Dr. Morris Fishbein', 'Los Angeles Times, CC BY 4.0', 'A.M.A.'],
  tryl: ['NEW YORK', 'New York World’s Fair, 1939', 'Samuel H. Gottscho / Metropolitan Museum, CC0', '1939'], tryl2: ['NEW YORK', 'New York World’s Fair, 1939', 'Richard, CC BY 2.0, via Wikimedia Commons', '1939'], fsa: ['HOSPITAL', 'Hospital care of a premature baby, 1940s', LOC, '1940s'], grant: ['HOLLYWOOD', 'Cary Grant, 1935', PD, '1935'], inc1978: ['TODAY', 'A baby in an incubator, 1978', PD, '1978'], modern: ['TODAY', 'Mother with her premature baby', 'via Wikimedia Commons', 'TODAY']
};
window.CREDX = {};
for (const k in META) { window.EP_PLACES[k + '.jpg'] = META[k][0]; window.EP_YEAR[k + '.jpg'] = META[k][3]; CR[k] = META[k][2]; }
const CAP0 = { ayp_int: 'Incubator show, Seattle, 1909', pike_nurse: 'Nurse and baby, St. Louis, 1904', pike_bath: 'The daily bath, St. Louis, 1904', pike_grads: 'Two graduates, St. Louis, 1904', pike_bldg: 'The incubator building, St. Louis, 1904', portland: 'Infant incubators, Portland, 1905', luna_night: 'Luna Park at night, 1905', dream_1907: 'Dreamland, 1907', dream_tower: 'Dreamland, 1907', luna_pan: 'Coney Island, about 1907' };
for (const k in CAP0) META[k] = [window.EP_PLACES[k + '.jpg'], CAP0[k]];
window.FILES = Object.keys(META).map(k => k + '.jpg');

// ---------- helpers ----------
let GF = 0;
const A = (p, d = 0) => (typeof p === 'number' ? p : at(p, GF)) + d;
const LEAD = 0.25;
// o.n: typed notes [text, phrase, size, colour] · o.b: big number [text, sub, phrase, size] · o.st: red stamp [text, phrase, colour]
function extras(o, t0) {
  const N = (o.n || []).map(q => [q[0], A(q[1]) - 0.05, q[2], q[3]]), B = o.b && [o.b[0], o.b[1], A(o.b[2]) - 0.05, o.b[3]], ST = o.st && [o.st[0], A(o.st[1]), o.st[2]], cap = o.cap;
  (window.NOTES = window.NOTES || []).push([t0, [...N, ...(B ? [[B[0], B[2]]] : []), ...(ST ? [[ST[0], ST[1]]] : [])].map(q => [q[0], q[1]])]);
  return (t, P, k) => {
    if (B) { foot(t, B[2]); bigNum(B[0], B[1], B[2], t, { size: B[3] || 170, y: H - 230, subColor: '#ffd9b0' }); }
    let y = o.ny || 250; for (const [s, q, z = 60, c] of N) { note(s, q, t, 80, y, { size: z, color: c }); y += z * 1.5; }
    if (ST) redStamp(ST[0], ST[1], t, W * 0.52, H * 0.6, ST[2] || '#ff3a2a');
    if (cap && !(B && t > B[2])) label(cap, 80, H - 84, prog(t, t0 + 0.35, t0 + 0.8), { size: 22 });
  };
}
function mk1(fn, img, when, o) { const t0 = A(when) - LEAD, m = META[img]; if (!m) console.error('no META ' + img); o = { ...o, cap: o.cap === undefined ? (m[1] || '').toUpperCase() : o.cap }; const f = extras(o, t0), q = ph(img, { credit: CR[img], ...o }); q.fx = f; delete q.n; delete q.b; S(t0, fn, q); }
const P = (img, when, o = {}) => mk1(PH, img, when, { s0: 1.03, s1: 1.1, ...o });
const F = (img, when, o = {}) => mk1(FR, img, when, { mw: 0.6, mh: 0.8, dx: o.n ? 420 : 0, ...o });
function M(when, v0, v1, items, o = {}) { const t0 = A(when) - LEAD, f = extras({ ...o, cap: null }, t0); S(t0, MP, { v0, v1, bright: 0.95, items: items.map(i => ({ ...i, at: A(i.at) + (i.d || 0) })), ...o, fx: f }); }
const C = (fn, when, o = {}, so = {}) => { const t0 = A(when) - LEAD, nn = Array.isArray(o.n) && Array.isArray(o.n[0]), q = { ...o }; if (nn) delete q.n; const f = nn || o.b || o.st1 ? extras({ ...o, n: nn ? o.n : null, st: o.st1, cap: null }, t0) : null; S(t0, f ? (t, a, b) => { fn(t, a, b, q); f(t); } : (t, a, b) => fn(t, a, b, q), so); };
const D = (img, when, o) => C(DZ, when, { lab: META[img][1].toUpperCase(), credit: CR[img], ...o, img, H: (o.hl || []).map(q => [q[0], q[1], q[2], q[3], A(q[4])]) });
const WD = (when, L, o = {}) => C(words, when, { ...o, L: L.map(l => [l[0], A(l[1]) - 0.05, l[2], l[3]]), by: o.by && [o.by[0], A(o.by[1])] });
let CHP = 53.46; function CH(g, n, title, img) { const t0 = n === 1 ? CHP : CHP + 0.35; GF = gs(g); S(t0, (t, a, b) => chapterCard(n, title, t, a, b, img + '.jpg'), { xf: false }); CHP = G[g].start + G[g].dur; }
const pinI = (p, txt, at, o = {}) => ({ k: 'pin', lon: p[0], lat: p[1], txt, at, ...o }), gl = (p, txt, at, o = {}) => ({ k: 'glow', lon: p[0], lat: p[1], txt, at, r: 60, pulse: 1, ty: 72, ...o }), ln = (pts, at, dur = 2, o = {}) => ({ k: 'line', pts, at, dur, ship: 1, w: 6, ...o });
const Z = { NY: [-73.98, 40.7], BUF: [-78.88, 42.9], OMA: [-95.93, 41.26], STL: [-90.2, 38.63], CHI: [-87.63, 41.88], PAR: [2.35, 48.86], BER: [13.4, 52.52], LEI: [12.37, 51.34], LON: [-0.13, 51.5], HAM: [9.99, 53.55], CAL: [-79.37, 46.2], LUNA: [-73.9785, 40.5768], DRE: [-73.976, 40.5735], BRK: [-73.95, 40.65], MAN: [-73.97, 40.78] };
const vEU = { lon: 6, lat: 50.8, span: 24 }, vEU2 = { lon: 6.4, lat: 50.8, span: 20 }, vMID = { lon: -88, lat: 41, span: 30 }, vATL = { lon: -42, lat: 45, span: 122 }, vATL2 = { lon: -44, lat: 45, span: 112 };

function buildMain() {
  // ===== P1
  CH('P1', 1, 'BORN TOO SOON', 'h_wrap1');
  P('h_wrap1', 'around the year', { n: [['2 OR 3 MONTHS TOO EARLY', 'two or three']] });
  P('z_inc2', 'the body was', { n: [['TOO SMALL TO STAY WARM', 'too small to']] });
  F('h_feed', 'the lungs were', { n: [['WEAK LUNGS', 'the lungs were'], ['COULD NOT SWALLOW', 'could not even', 48]] });
  WD('doctors had a', [['“WEAKLINGS”', 'weaklings', 190, '#ffb27a']], { bg: 'h_g4', br: 0.32 });
  P('h_g4', 'in most places', { n: [['SENT HOME', 'sent home'], ['TOLD TO WAIT', 'told to wait']] });
  M('the first real', { lon: 3, lat: 49.5, span: 14 }, { lon: 2.4, lat: 48.9, span: 6 }, [gl(Z.PAR, 'PARIS', 'the first real', { ty: 90 })], { n: [['A ZOO IN PARIS, 1878', 'a zoo']] });
  F('tarnier_p', 'a paris doctor', { n: [['STÉPHANE TARNIER', 'doctor named', 56]] });
  C(hatch, 'looking at a', {}); C(hatch, 'what if you', { swap: A('a baby in') });
  P('inc1890', 'he asked the', { n: [['A BIGGER ONE', 'a bigger one']] });
  P('matern', 'by 1880', { n: [['1880', 'by 1880', 90]] });
  D('tarnier_s', 'it was a wooden', { v0: [0.5, 0.45, 1.15], v1: [0.5, 0.55, 0.95], n: [['HOT WATER BELOW', 'hot water', 54], ['WARM AIR RISING', 'warm air', 54]], ny: 880 });
  P('tarnier', 'it was simple', { fy0: 0.35, n: [['IT HELPED', 'it was simple']] });
  F('h_tarn', 'in the years', { dx: 260, n: [['MORE OF THEM LIVED', 'far more of', 54]] });
  P('h_tab2', 'and still most', { n: [['MOST HOSPITALS SAID NO', 'did not want', 60]] });
  C(lines, 'it was expensive', { bg: 'h_tab1', title: 'WHY NOT?', L: [['TOO EXPENSIVE', A('expensive'), 0], ['NURSES, DAY AND NIGHT', A('nurses day and'), 0], ['“NOT WORTH THE TROUBLE”', A('not worth the') - 0.3, 0]] });
  P('lion_row', 'so the machine', { n: [['THE MACHINE EXISTED', 'had been invented']] });
  P('h_inc', 'it just had', { fy0: 0.25, s0: 1.02, n: [['NOWHERE TO GO', 'nowhere to go']] });
  C(ticketCard, 'people would pay', {});

  // ===== P2
  CH('P2', 2, 'THE STORY HE TOLD', 'cou1905');
  F('cou1901', 'this is martin', { n: [['MARTIN COUNEY', 'martin cooney', 64]] });
  F('cou1901', 'holding one of', { mw: 0.8, mh: 0.94, zoom: 1.12, cap: null, n: [['1901', 'holding one of', 90]] });
  F('cou1905', 'and here is', { n: [['THE WAY', 'the way he'], ['HE TOLD IT', 'told it for']] });
  M('he was a young', { lon: 12, lat: 51.8, span: 12 }, { lon: 12.6, lat: 51.9, span: 8 }, [pinI(Z.LEI, 'LEIPZIG', 'leipzig'), pinI(Z.BER, 'BERLIN', 'berlin')], { n: [['“A YOUNG DOCTOR”', 'young doctor']] });
  F('budin', 'under pierre', { n: [['PIERRE BUDIN', 'pierre boudin']] });
  M('and in 1896', vEU, vEU2, [pinI(Z.PAR, 'PARIS', 'and in 1896'), ln(arc(Z.PAR, Z.BER, 20, -0.15), 'sent him to', 1.4), pinI(Z.BER, 'BERLIN', 'exhibition in berlin')], { n: [['1896', 'in 1896', 90]] });
  F('b_poster', 'in berlin with', { n: [['SIX INCUBATORS', 'six of the']] });
  C(row, 'an empty glass', { n: 6, on: 9e9, b: ['EMPTY', 'NOT MUCH OF A SHOW', 'not much of', 130] });
  C(row, 'so cooney asked', { n: 6, on: A('six premature') - 0.2, step: 0.25 });
  P('z_inc2', 'they were expected', { dark: 0.25, s0: 1.25, s1: 1.33, fy0: 0.4, n: [['EXPECTED TO DIE ANYWAY', 'expected to die']] });
  D('b_illus', 'it was called', { v0: [0.72, 0.84, 0.5], v1: [0.5, 0.62, 1.0], d0: 1.8, d1: 4.0, hl: [[0.6, 0.812, 0.85, 0.85, 'kindobrut']], n: [['THE CHILD HATCHERY', 'the child hatchery', 60]], ny: 200 });
  F('berlin3', 'it stood among', { n: [['CONGO VILLAGE', 'the congo'], ['YODELLERS', 'yodlers']] });
  P('b_graphic', 'and it drew', { n: [['BIGGER CROWDS', 'bigger crowds']] });
  C(row, 'and all six', { n: 6, on: 0, st1: ['ALL LIVED?', 'he said lived', '#f2c14e'] });
  F('cou1905', 'it is a wonderful', { n: [['KEEP IT IN MIND', 'keep it in']] });
  M('what we can', { lon: 6, lat: 51.5, span: 24 }, { lon: 0.2, lat: 51.5, span: 7 }, [gl(Z.LON, 'LONDON', 'in london in', { ty: 90 })], { n: [['WHAT WE CAN PROVE', 'what we can'], ['LONDON, 1897', 'summer of 1897', 60, '#ffb27a']] });
  F('vict', 'there was a great', { n: [['EARL’S COURT', 'earls court']] });
  D('iln1897', 'a giant wheel', { v0: [0.5, 0.5, 1.25], v1: [0.5, 0.68, 1.1], hl: [[0.19, 0.612, 0.815, 0.65, 'a giant wheel'], [0.665, 0.69, 0.97, 0.728, 'a circus']] });
  D('iln1897', 'near the very', { v0: [0.5, 0.72, 1.1], v1: [0.5, 0.86, 0.85], hl: [[0.125, 0.888, 0.878, 0.93, 'baby incubators']] });
  C(news, 'the medical journal', { mast: 'THE LANCET', date: 'LONDON · 17 JULY 1897', L: [['THE TWO MEN IN CHARGE:', A('the two men') - 0.1, 70], ['“MESSRS. CONEY', A('was a mr') - 0.1, 104], ['AND SCHENKEIN”', A('was a mr') + 0.4, 104]] });
  WD('not a doctor', [['NOT A DOCTOR.', 'not a doctor', 130], ['A MISTER.', 'a mister', 130, '#ffb27a']], { bg: 'cou1901', br: 0.3 });
  P('shet1897', 'the babies were', { n: [['FRENCH BABIES', 'french']] });
  F('gamp1897', 'as he later', { n: [['REFUSED', 'refused to lend']] });
  M('so he crossed', { lon: 1.2, lat: 50.2, span: 11.5 }, { lon: 1.2, lat: 50.2, span: 10 }, [pinI(Z.LON, 'LONDON', 'so he crossed'), ln(arc(Z.LON, Z.PAR, 20, 0.12), 'so he crossed', 1.2), pinI(Z.PAR, 'PARIS', 'to paris')]);
  C(baskets, 'and came back', { at: A('three laundry') });
  C(scores, 'on the first', { bg: 'b_graphic', N: [['3,600', 'ON THE FIRST DAY', A('3 600') - 0.1], ['200,000', 'BY THE END OF SUMMER', A('more than 200') + 0.2, '#ffb27a']], size: 220 });
  F('times1897', 'and then the', { mw: 0.8, mh: 0.5, dx: 0, dy: 80, n: [['THEN CAME THE COPIES', 'the copies']] });
  C(cage, 'another london show', {});
  F('shet1897', 'the lancet was', { mw: 0.7, n: [['THE LANCET', 'the lancet was'], ['WAS FURIOUS', 'the lancet was']] });
  C(versus, 'between the serious', { l: ['shet1897', 'SCIENCE', [['SAVING HUMAN LIFE', A('saving human')]], A('between the serious')], r: ['elephant', 'SIDESHOW', [['THE BEARDED WOMAN', A('the bearded')], ['THE ELEPHANTS', A('the elephants')], ['THE CLOWNS', A('the clowns')]], A('and the bearded') - 0.3], size: 120 });
  F('cou1901', 'it was a good', { n: [['THE NEXT 40 YEARS', 'the next 40', 56]] });

  // ===== P3
  CH('P3', 3, 'THE HATBOX', 'omaha_int');
  M('in 1898', vATL, vATL2, [pinI(Z.LON, 'LONDON', 'in 1898'), ln(arc(Z.LON, Z.NY, 24, 0.12), 'the show came', 1.6), pinI(Z.NY, 'NEW YORK', 'to america')], { n: [['1898', 'in 1898', 90]] });
  M('the first stop', vMID, { lon: -92, lat: 41, span: 20 }, [ln([Z.NY, Z.CHI, Z.OMA], 'the first stop', 1.4), gl(Z.OMA, 'OMAHA', 'omaha', { ty: 90 })], {});
  P('omaha_bld', 'this is the', { s1: 1.12, n: [['THE ACTUAL BUILDING', 'the actual']] });
  P('omaha_bld', 'with a sign', { s0: 1.9, s1: 2.0, fx0: 0.36, fy0: 0.56, plain: 1, n: [['“LIVE BABIES”', 'live babies']] });
  P('omaha_int', 'inside there was', { n: [['A ROW OF INCUBATORS', 'a row of']] });
  F('omaha_post', 'cooney liked to', { n: [['HIS FAVOURITE STORY', 'a story about', 50]] });
  C(manBox, 'one evening as', { n: [['A HATBOX', 'a hat box']], ny: 200 });
  F('cou1901', 'cooney thought he', { n: [['“COME BACK', 'to come back'], ['IN THE MORNING”', 'in the morning']] });
  C(manBox, 'at eight o', { day: 1, n: [['8 A.M.', 'at eight o', 80]], ny: 200 });
  C(manBox, 'he held out', { close: 1, n: [['“HERE IS A BABY', 'here is a'], ['MY WIFE HAD YESTERDAY”', 'my wife had']], ny: 200 });
  C(manBox, 'he said ive', { bench: 1, n: [['ALL NIGHT, IN THE PARK', 'up with it']], ny: 200 });
  C(manBox, 'inside the hat', { close: 1, open: A('a living child') - 0.5, z0: 1.1, z1: 1.2 });
  F('omaha_ex1', 'and according to', { n: [['“IT DID VERY WELL”', 'he did very', 52]] });
  P('omaha2', 'one more thing', { n: [['SAME YEAR, SAME CITY', 'happened in omaha']] });
  C(cert, 'in a courthouse', { c: A('american citizen') - 0.2, y: A('10 years') - 0.4 });
  F('cou1905', 'keep that in', { n: [['KEEP THAT IN MIND TOO', 'keep that in', 48]] });
  M('three years later', vMID, { lon: -84, lat: 42, span: 20 }, [pinI(Z.OMA, 'OMAHA', 'three years later'), ln([Z.OMA, Z.CHI, Z.BUF], 'three years later', 1.8), gl(Z.BUF, 'BUFFALO', 'proper building', { ty: 90 })], { n: [['1901', 'three years later', 90]] });
  P('buf_ext', 'at the great', { n: [['BUFFALO, NEW YORK', 'in buffalo']] });
  P('buf_night', 'he wanted to', { fy0: 0.35, n: [['SCIENCE?', 'science']] });
  P('buf_mid', 'he was put', { n: [['NO. AMUSEMENTS.', 'the amusements']] });
  F('cou1901', 'it hurt his', { cap: null, mw: 0.8, mh: 0.94 });
  P('buf_int', 'but look at', { s0: 1.0, s1: 1.08, n: [['STEEL AND GLASS', 'steel and glass'], ['WHITE WALLS', 'white walls']] });
  F('buf_crib', 'air drawn in', { n: [['FILTERED AIR', 'filtered through']] });
  P('buf_int', 'every two hours', { s0: 1.55, s1: 1.68, fx0: 0.72, fy0: 0.5, n: [['EVERY 2 HOURS', 'every two hours'], ['DAY AND NIGHT', 'day and night', 48]] });
  P('buf_weigh', 'in a small', { n: [['WEIGHED, FED,', 'wade'], ['BROUGHT BACK', 'brought back']] });
  M('in july three', { lon: -76, lat: 42, span: 12 }, { lon: -76.4, lat: 42, span: 9.5 }, [pinI(Z.NY, 'NEW YORK', 'in july three'), ln([Z.NY, [-73.8, 42.65], [-76.1, 43.05], Z.BUF], 'arrived by train', 1.8), pinI(Z.BUF, 'BUFFALO', 'from new york')], { n: [['THREE SISTERS, BY TRAIN', 'three sisters']] });
  C(ribbons, 'triplets', { n: [['12 DAYS OLD', '12 days old']], ny: 130 });
  C(ribbons, 'all three together', { n: [['UNDER 10 POUNDS, TOGETHER', 'less than 10']], ny: 130 });
  C(ribbons, 'cooney tied', { tie: [A('black red'), A('red and white'), A('white so that')] });
  F('omaha_ex2', 'and one of', { n: [['NURSE MAYE', 'the nurses he']] });
  P('buf_on', 'two years later', { n: [['MARRIED, 1903', 'two years later']] });
  P('buf_west', 'when the fair', {});
  P('buf_ext', 'the childrens hospital', { s0: 1.3, s1: 1.4, fx0: 0.55, n: [['SOLD TO THE HOSPITAL', 'bought several']] });
  P('buf_int', 'the sideshow had', { s0: 1.12, s1: 1.04, n: [['THE SIDESHOW WON', 'just done what']] });

  // ===== P4
  CH('P4', 4, 'THE RIVALS', 'pike_bldg');
  C(ticketCard, 'where there is', {});
  M('in 1904', vMID, { lon: -89, lat: 39.4, span: 16 }, [gl(Z.STL, 'ST. LOUIS', 'opened in st', { ty: 90 })], { n: [['1904', 'in 1904', 90]] });
  D('zah_epid', 'a group of', { v0: [0.45, 0.25, 0.9], v1: [0.45, 0.24, 0.8], hl: [[0.55, 0.18, 0.83, 0.2, 'a group of'], [0.055, 0.202, 0.83, 0.222, 'a group of']] });
  F('cou1905', 'cooney was not', { n: [['NOT INVITED', 'not one of']] });
  P('pike_bldg', 'from the outside', { n: [['IT HAD TOWERS', 'it had towers']] });
  P('pike_nurse', 'it had nurses', { fy0: 0.4, n: [['NURSES IN WHITE', 'nurses in white']] });
  P('pike_grads', 'these photographs were', { fy0: 0.6 });
  P('z_court', 'then came the', { n: [['SUMMER HEAT', 'summer heat']] });
  C(row, 'a sickness spread', { n: 8, on: 0, off: [[2, A('a sickness') + 0.8], [3, A('a sickness') + 1.7], [5, A('to the next')], [6, A('to the next') + 0.7]], z1: 1.1 });
  D('zah_epid', 'and by september', { v0: [0.45, 0.6, 0.85], v1: [0.45, 0.65, 0.78], hl: [[0.055, 0.643, 0.83, 0.664, 'by september']], n: [['ABOUT HALF', 'about half', 64]], ny: 190 });
  D('zah_epid', 'the doctor in', { v0: [0.45, 0.7, 0.75], v1: [0.45, 0.7, 0.7], hl: [[0.11, 0.685, 0.54, 0.706, 'the doctor in']] });
  F('z_inc1', 'a new one', { n: [['DR. JOHN ZAHORSKY', 'john zohorski']] });
  P('pike_bath', 'and watched every', { fy0: 0.4 });
  F('z_glass', 'and a committee', { mh: 0.86, n: [['A WALL OF GLASS', 'a wall of']] });
  P('z_glass', 'this is his', { fy0: 0.3, cap: 'ZAHORSKY’S OWN BOOK, 1905' });
  D('zah_title', 'zohorski did something', { v0: [0.48, 0.35, 1.5], v1: [0.48, 0.24, 0.95], hl: [[0.14, 0.177, 0.86, 0.218, 'he wrote everything']] });
  P('ayp_int', 'the good and', { n: [['THE GOOD AND THE BAD', 'the good and']] });
  F('zah_mildred', 'on the first', { mh: 0.88 });
  F('z_mild', 'her name was', { mh: 0.86, n: [['MILDRED', 'mildred', 80], ['2½ POUNDS AT BIRTH', 'two and a half', 48], ['HERE: ONE YEAR OLD', 'one year old', 48]] });
  P('dl_inc', 'louis proved something', { n: [['THE BOX', 'the box was'], ['WAS NOT THE MIRACLE', 'not the miracle']] });
  WD('what is an', [['“WHAT IS AN INCUBATOR?', 'what is an', 84], ['A PEANUT ROASTER.”', 'a peanut roaster', 120, '#ffb27a']], { bg: 'h_inc', br: 0.3, by: ['MARTIN COUNEY', 'peanut'] });
  P('omaha_int', 'what kept a', { s0: 1.3, s1: 1.4, fx0: 0.3, n: [['THE PEOPLE AROUND IT', 'the people around']] });
  P('h_tab1', 'clean hands', { n: [['CLEAN HANDS', 'clean hands'], ['FRESH MILK', 470.7]] });
  C(clock, 'and somebody awake', { h: 3, m0: -70, at: A('three in the'), txt: '3 A.M.' });

  // ===== P5
  CH('P5', 5, 'CONEY ISLAND', 'luna_1905');
  M('by then cooney', { lon: -73.95, lat: 40.66, span: 1.1 }, { lon: -73.977, lat: 40.577, span: 0.1 }, [gl(Z.LUNA, 'CONEY ISLAND', 'by then cooney', { ty: 96, r: 80 })], { z1: 3.6 });
  P('luna_night', 'in the summer', { n: [['LUNA PARK, 1903', 'at luna park']] });
  P('luna_1905', 'it was the loudest', { n: [['THE LOUDEST PLACE', 'the loudest place']] });
  P('luna_night', 'a quarter of', { s0: 1.4, s1: 1.52, fy0: 0.4, cap: null, b: ['250,000', 'LIGHT BULBS', 'a quarter of', 200] });
  P('elephant', 'elephants', {}); P('camel', 'camels a', {}); P('circus', 'a circus up', { n: [['A CIRCUS IN THE AIR', 'a circus up']] });
  P('luna_ent', 'and in the middle', { n: [['IN THE MIDDLE OF IT ALL', 'in the middle']] });
  P('ayp_int', 'a clean quiet', { n: [['A QUIET ROOM', 'a clean quiet']] });
  P('swings', 'it almost ended', { fy0: 0.3 });
  C(news, 'a society for', { mast: 'NEW YORK', date: 'SUMMER 1903', L: [['PARK OWNER', A('one of the owners') - 0.2, 110], ['ARRESTED', A('arrested'), 150], ['FOR SHOWING BABIES', A('for showing'), 80]] });
  F('trib1903', 'the case went', { n: [['EXPERTS ARE SENT', 'a committee of', 56]] });
  C(scores, 'cooney stood up', { bg: 'dl_inc', N: [['19', 'BABIES SO FAR', A('19 babies') - 0.1], ['1', 'LOST', A('one lost') - 0.1, '#ff6a4a']], size: 300 });
  P('luna_1905', 'and the committee', { s0: 1.25, s1: 1.33, st: ['STAY OPEN', 'stay open', '#8fdc8a'] });
  P('dream_tower', 'a year later', { n: [['DREAMLAND, 1904', 'a second one']] });
  P('dream_ent', 'called dreamland', {});
  P('dl_bld', 'from the street', { fy0: 0.4, n: [['LIKE A GERMAN FARMHOUSE', 'an old german', 54]] });
  P('dl_inc', 'inside it was', { s0: 1.0, s1: 1.1, n: [['THE MOST MODERN ROOM', 'most modern room']] });
  P('dream_1907', 'outside men stood', {});
  WD('dont pass the', [['“DON’T PASS', 'dont pass the', 130], ['THE BABIES BY!”', 'the babies by', 130, '#ffb27a']], { bg: 'dl_bld', br: 0.32 });
  P('loop', 'one of those', { n: [['ARCHIBALD LEACH', 'archibald']] });
  F('grant', 'hollywood later gave', { b: ['CARY GRANT', 'HIS LATER NAME', 'cary grant', 140] });
  P('omaha_ex2', 'the head nurse', { fy0: 0.35, n: [['LOUISE RECHT, FROM PARIS', 'had come from', 54]] });
  C(ring_, 'she would take', { go: A('slide it over'), end: A('onto the wrist') + 0.7, gasp: A('room would gasp') });
  P('dream_ent', 'it was pure', { s0: 1.3, s1: 1.38, n: [['PURE THEATRE', 'pure theater']] });
  F('h_robe', 'as a baby', { n: [['BIGGER CLOTHES', 'more and bigger']] });
  P('h_g3', 'so that it', { n: [['SO IT LOOKED SMALL', 'looking small']] });
  P('dl_fw', 'but behind the', { fy0: 0.25, s0: 1.02, n: [['BEHIND IT, A HOSPITAL', 'was a hospital']] });
  P('pike_nurse', 'trained nurses', { fy0: 0.45, s0: 1.2, s1: 1.28, n: [['NURSES, DOCTORS', 'trained nurses'], ['AROUND THE CLOCK', 'around the clock', 50]] });
  P('dl_bld', 'and wet nurses', { s0: 1.9, s1: 2.0, fx0: 0.52, fy0: 0.82, n: [['STRICT RULES', 'strict rules']] });
  C(hotdog, 'if cooney caught', { st: A('she was fired') + 0.2 });
  C(pay, 'caring for one', { x: A('15 a day') - 0.2, y: A('many factory') });
  P('pike_grads', 'the parents were', { fy0: 0.85, cap: null, b: ['$0', 'FOR THE PARENTS', 'never asked to', 190] });
  C(ticketCard, 'the crowd paid', {});
  F('trib1903', 'and he took', { mh: 0.86, n: [['RICH OR POOR', 'rich or poor'], ['BLACK OR WHITE', 'black or white']] });
  P('luna_pan', 'at that time', { n: [['NOT NORMAL AT ALL', 'not normal at']] });
  P('luna_ent', 'some visitors came', { s0: 1.25, s1: 1.33, fy0: 0.7, n: [['BACK EVERY WEEK', 'back every week']] });
  C(scores, 'one woman from', { bg: 'swings', N: [['36', 'SUMMERS IN A ROW', A('36 summers') - 0.3, '#ffb27a']], size: 420 });

  // ===== P6
  CH('P6', 6, 'FIRE', 'fire5');
  P('dream_1907', 'in 1907', { n: [['1907', 'in 1907', 90]] });
  C(nameEnd, 'her name was', { n: ['HILDEGARDE', 'COUNEY’S DAUGHTER · BORN TOO EARLY'], at: A('hildegard') - 0.1 });
  F('cou1905', 'and her father', {});
  P('buf_crib', 'he put her', { fy0: 0.55, s0: 1.02, dark: 0.1, n: [['IN AN INCUBATOR', 'in an incubator']] });
  M('four years later', { lon: -73.978, lat: 40.576, span: 0.13 }, { lon: -73.977, lat: 40.5745, span: 0.06 }, [gl(Z.DRE, 'DREAMLAND', 'dreamland caught', { r: 120, ty: 120 })], { n: [['27 MAY 1911', '27th of may', 80]] });
  C(fire, 'dreamland caught', { lv0: 0.12, lv1: 0.5 });
  F('dream_1906', 'it started at', { mh: 0.86, n: [['HELL GATE', 'hellgate'], ['RIGHT NEXT DOOR', 'right next door', 48]] });
  P('dream_tower', 'the whole park', { s0: 1.2, s1: 1.28, n: [['WOOD AND PLASTER', 'wood covered in']] });
  C(fire, 'and it burned', { lv0: 0.6, lv1: 1, z0: 1.05, z1: 1.14 });
  C(fire, 'the great tower', { lv0: 0.95, lv1: 1, z0: 1.12, z1: 1.18, fall: A('came down') - 0.4 });
  P('fire4', 'animals died in', { dark: 0.15 });
  C(news, 'the first newspapers', { mast: 'EARLY REPORTS', date: '27 MAY 1911', L: [['INCUBATOR BABIES', A('the babies were dead') - 0.1, 110], ['DEAD', A('were dead'), 200]] });
  D('nyt_fire', 'they were not', { v0: [0.5, 0.09, 1.25], v1: [0.5, 0.075, 1.1], hl: [[0.08, 0.008, 0.92, 0.026, 'they were not']] });
  F('ad1909', 'the man in', { mw: 0.52, mh: 0.6, n: [['SOLOMON FISCHEL', 'solomon'], ['COUNEY’S PARTNER', 'his partner', 46]] });
  C(row, 'the flames woke', { n: 5, on: 0, fire: 1, z1: 1.08 });
  D('nyt_fire', 'he ran to', { v0: [0.5, 0.36, 1.2], v1: [0.5, 0.385, 1.05], hl: [[0.08, 0.379, 0.95, 0.394, 'just getting ready'], [0.03, 0.396, 0.95, 0.4125, 'just getting ready']] });
  C(row, 'there were five', { n: 5, on: A('five babies') - 0.2, step: 0.18, fire: 1 });
  D('nyt_fire', 'the youngest had', { v0: [0.5, 0.2, 1.1], v1: [0.5, 0.235, 0.98], hl: [[0.03, 0.2535, 0.66, 0.2705, 'it weighed 14']], n: [['14 OUNCES', '14 ounces', 70]], ny: 960 });
  C(fire, 'he took two', { lv0: 1, lv1: 1, run: 1, z0: 1.0, z1: 1.05 });
  C(fire, 'they threw blankets', { lv0: 1, lv1: 1, run: 1, z0: 1.22, z1: 1.3, n: [['BLANKETS OVER THEIR HEADS', 'blankets over']], ny: 170 });
  C(bed, 'they rang the', { at: A('all five babies') });
  M('in the morning', { lon: -73.97, lat: 40.67, span: 0.75 }, { lon: -73.97, lat: 40.68, span: 0.62 }, [pinI(Z.DRE, 'CONEY ISLAND', 'in the morning'), ln([Z.DRE, [-73.975, 40.62], [-73.985, 40.68], [-73.99, 40.72], Z.MAN], 'in the morning', 2.0), pinI(Z.MAN, 'MANHATTAN', 'hospital in manhattan')], { n: [['BY TAXI', 'a taxi']] });
  P('pike_grads', 'every one of', { fy0: 0.7, s0: 1.2, s1: 1.28, n: [['ALL FIVE SAVED', 'was saved', 70]] });
  F('cou1905', 'years later when', { n: [['HIS VERSION', 'told the story']] });
  M('in his version', { lon: -73.978, lat: 40.575, span: 0.05 }, { lon: -73.978, lat: 40.5752, span: 0.04 }, [pinI(Z.DRE, 'DREAMLAND', 'in his version'), ln([Z.DRE, Z.LUNA], 'the babies went', 1.4), pinI(Z.LUNA, 'LUNA PARK', 'at luna park')], { n: [['TWO TO A BOX', 'due to a']] });
  F('cou1901', 'it was a small', { n: [['A GOOD STORY', 'a good story']] });
  P('fire1', 'this is what', { s0: 1.02, fx0: 0.3, fx1: 0.6, n: [['WHAT WAS LEFT', 'was left of']] });
  D('nyt1917', 'six years after', { v0: [0.5, 0.35, 1.4], v1: [0.5, 0.3, 1.15], hl: [[0.05, 0.02, 0.97, 0.07, 'six years after'], [0.02, 0.337, 0.97, 0.397, '11 babies']] });
  P('luna_ent', 'they were all', { n: [['SAFE AGAIN', 'safe again']] });
  P('fire2', 'but the fire', {});
  WD('children like these', [['“A HOSPITAL,', 'a hospital and', 130], ['AND NOWHERE ELSE”', 'and nowhere else', 110, '#ffb27a']], { bg: 'fire3', br: 0.34 });
  P('fire5', 'it sounded reasonable', { n: [['ONE THING WRONG', 'one thing wrong']] });
  C(versus, 'the hospitals did', { l: ['h_tab2', 'HOSPITALS', [['NO INCUBATORS', A('did not have'), '#ff8a70']], A('the hospitals did')], r: ['dl_inc', 'SIDESHOW', [['INCUBATORS', A('sideshow did'), '#9fe09a']], A('the sideshow did') - 0.1], size: 130 });

  // ===== P7
  CH('P7', 7, 'NOT WORTH SAVING', 'eug');
  P('buf_night', 'and there was', { fy0: 0.4, dark: 0.15 });
  P('buf_ext', 'back in buffalo', { n: [['A MEDICAL JOURNAL', 'a medical journal']] });
  P('buf_int', 'the place was', { s0: 1.1, n: [['CLEAN. WELL RUN.', 'the place was']] });
  WD('but was it', [['GOOD FOR HUMANITY', 'good for humanity', 110], ['TO KEEP THE WEAK ALIVE?', 'to keep the', 92, '#ff8a70']], { bg: 'h_g2', br: 0.32 });
  WD('he did not', [['SIGNED:', 'he did not', 90], ['____________', 'sign his name', 110, '#ff8a70']], { bg: 'buf_int', br: 0.22 });
  P('eug', 'in those years', { fy0: 0.3, n: [['EUGENICS', 'eugenics', 90]] });
  C(versus, 'it taught that', { l: ['eug', '“FIT”', [['MAY HAVE CHILDREN', A('and have children')]], A('some people were') - 0.2], r: ['h_g4', '“UNFIT”', [['MAY NOT', A('were not') - 0.2, '#ff8a70']], A('and others') - 0.1], size: 150 });
  F('better', 'at state fairs', { mh: 0.88, n: [['PRIZES FOR', 'gave out prizes'], ['BETTER BABIES', 'better babies']] });
  P('eug', 'healthy children were', { s0: 1.5, s1: 1.6, fx0: 0.55, fy0: 0.45, n: [['SCORED, LIKE CATTLE', 'like cattle']] });
  F('cou1901', 'and then there', { cap: null, mw: 0.8, mh: 0.94 });
  P('luna_1905', 'he never argued', {});
  C(doctorScene, 'all he did', { z0: 1.05, z1: 1.14 });
  P('b_graphic', 'and let people', { s0: 1.2, s1: 1.28, fx0: 0.65, n: [['WATCH THEM GROW', 'watch them grow']] });
  P('h_wrap2', 'in 1920', { cap: null, b: ['UNDER 2 POUNDS', 'BORN 1920', 'less than two', 150] });
  P('h_inc', 'the doctor told', { fy0: 0.25, n: [['“NOT A CHANCE”', 'not a chance']] });
  P('loop', 'but the father', { n: [['HE HAD SEEN THE SHOW', 'had seen the', 56], ['ON HIS HONEYMOON', 'his honeymoon', 48]] });
  WD('but shes alive', [['“BUT SHE’S', 'but shes alive', 140], ['ALIVE NOW.”', 'alive now', 140, '#ffb27a']], { bg: 'h_wrap2', br: 0.34 });
  C(cab, 'and he stopped', {});
  F('h_c1', 'she stayed for', { mw: 0.6, dx: 300, n: [['SIX MONTHS', 'six months']] });
  P('luna_pan', 'years later as', { plain: 1, fx0: 0.6, n: [['SHE WENT BACK', 'she went back']] });
  C(visit, 'there was a man', { tap: A('tapped him') + 0.2 });
  WD('look at this', [['“LOOK AT THIS', 'look at this', 110], ['YOUNG LADY.', 'young lady', 110], ['THIS IS ONE OF OUR BABIES.”', 'this is one', 84, '#ffb27a']], { bg: 'dl_inc', br: 0.26 });
  C(nameEnd, 'her name was', { n: ['LUCILLE HORN', 'LIVED TO BE 96'], at: A('lucille') - 0.05 });

  // ===== P8
  CH('P8', 8, 'CHICAGO', 'cop_air');
  P('h_tab2', 'very slowly', { n: [['PEOPLE BEGAN TO LISTEN', 'people began to']] });
  F('h_bed', 'in 1922', { n: [['DR. JULIUS HESS', 'julius hess'], ['CHICAGO, 1922', 'julius hess', 46]] });
  F('h_g1', 'published the first', { mh: 0.86, n: [['THE FIRST AMERICAN BOOK', 'the first american', 54]] });
  D('hess_preface', 'this is the', { v0: [0.5, 0.3, 1.7], v1: [0.5, 0.45, 1.0], hl: [[0.12, 0.434, 0.91, 0.452, 'i desire to'], [0.1, 0.452, 0.91, 0.47, 'it says to']] });
  P('cop_air', '11 years later', { n: [['1933', '11 years later', 90]] });
  C(signCard, 'and on the', { l1: A('living babies') - 0.3, l2: A('living babies') + 0.5 });
  F('rand', 'next door was', { n: [['SALLY RAND', 'sally rand', 76], ['FAN DANCER', 'fan dancer', 50]] });
  F('rand2', 'when the police', { n: [['ARRESTED', 'arrest her']] });
  WD('those babies she', [['THE BABIES WORE LESS', 'were wearing less', 104], ['THAN HER DANCERS', 'than her dancers', 104, '#ffb27a']], { bg: 'cop_a', br: 0.3 });
  P('cop_a', 'but this time', { n: [['THIS TIME: HESS', 'this time hess']] });
  F('h_feed', 'he sent his', { n: [['HIS OWN CHIEF NURSE', 'chief nurse', 50]] });
  P('h_transp', 'the citys hospital', { n: [['THE SMALLEST PATIENTS', 'smallest patients']] });
  C(versus, 'for the first', { l: ['cop_pan', 'SIDESHOW', [['CHICAGO, 1933', A('the sideshow and')]], A('for the first')], r: ['h_tab2', 'HOSPITAL', [['THE SAME THING', A('the same thing'), '#9fe09a']], A('and the hospital') - 0.2], size: 130 });
  F('dionne34', 'in may 1934', { mw: 0.7, n: [['MAY 1934', 'in may 1934']], dx: 200, dy: 60 });
  P('dionneh', 'in a farmhouse', { n: [['CANADA', 'in canada']] });
  M('a newspaper giant', { lon: -83.5, lat: 44.6, span: 20 }, { lon: -83.5, lat: 44.6, span: 18 }, [pinI(Z.CHI, 'CHICAGO', 'a newspaper giant'), ln(arc(Z.CHI, Z.CAL, 20, 0.14), 'charter a plane', 1.8), pinI(Z.CAL, 'THE FIVE SISTERS', 'charter a plane', { d: 1.4 })], { n: [['A CHARTERED PLANE', 'charter a plane']] });
  C(row, 'he said no', { n: 9, on: 0, big: ['30 BABIES', 'OF HIS OWN', A('30 babies'), 130] });
  P('dionne34', 'and he was', { dark: 0.3, s0: 1.2, s1: 1.28, fx0: 0.65, n: [['“THE FIVE WILL DIE”', 'was sure that']] });
  P('dionne', 'they lived', { n: [['THEY LIVED', 'they lived', 80]] });
  WD('i was wrong', [['“I WAS WRONG,', 'i was wrong', 120], ['LIKE BIGGER MEN', 'like bigger', 100], ['THAN I AM.”', 'than i am', 100, '#ffb27a']], { bg: 'dionne2', br: 0.26, by: ['MARTIN COUNEY', 'than i am'] });
  P('cop_b', 'he held a', { n: [['A REUNION, JULY 1934', 'a reunion']] });
  C(dots, 'fifty eight had', { n: 58, c: 15, keep: 41, t0: A('fifty eight') - 0.2, t1: A('forty one came') - 0.1, s0: 'IN HIS CARE', s1: 'CAME BACK' });
  P('cop_pan', 'live on the', { fx0: 0.3, fx1: 0.6, n: [['LIVE ON THE RADIO', 'live on the']] });
  P('cop_air', 'and the health', { s0: 1.4, s1: 1.5, n: [['THE HEALTH COMMISSIONER', 'health commissioner', 54]] });
  P('dl_inc', 'told the hospitals', { s0: 1.15, s1: 1.05, n: [['“LOOK AT THE SHOWMAN”', 'to look at', 56]], cap: null });

  // ===== P9
  CH('P9', 9, 'THE SECRET', 'doc_gellert');
  C(doctorScene, 'so who was', { z0: 1.2, z1: 1.28, ask: A('who was he') });
  C(lines, 'remember the story', { bg: 'cou1905', title: 'THE STORY HE TOLD', L: [['A DEGREE FROM GERMANY', A('the degree from'), 0], ['YEARS IN PARIS', A('the years in'), 0], ['SIX BABIES IN BERLIN', A('the six babies'), 0]] });
  P('berlin1', 'decades after his', { n: [['RESEARCHERS CHECKED', 'researchers went to']] });
  C(diploma, 'they looked for a thesis', { q: A('a thesis') - 0.4, st: A('there was no license') + 0.3 });
  D('doc_gellert', 'they found something', { v0: [0.5, 0.3, 1.5], v1: [0.5, 0.2, 1.1] });
  M('it left hamburg', { lon: -36, lat: 46, span: 124 }, { lon: -34, lat: 46, span: 116 }, [pinI(Z.HAM, 'HAMBURG', 'it left hamburg'), ln([Z.HAM, [6, 54.5], [2, 51.5], [-5, 49.5], [-30, 47], [-55, 42], Z.NY], 'it left hamburg', 1.9), pinI(Z.NY, 'NEW YORK', 'october 1888')], { n: [['OCTOBER 1888', 'october 1888', 70]] });
  D('doc_gellert', 'and here near', { v0: [0.4, 0.6, 1.0], v1: [0.26, 0.708, 0.52], d1: 3.0, hl: [[0.04, 0.7, 0.2, 0.7185, 'martin kohn'], [0.25, 0.7, 0.29, 0.7185, '18 year old']], n: [['MARTIN COHN, 18', 'martin kohn', 66]], ny: 960 });
  D('doc_gellert', 'and in the column', { v0: [0.3, 0.708, 0.52], v1: [0.42, 0.708, 0.36], d1: 4, hl: [[0.392, 0.7, 0.463, 0.7185, 'he said merchant']], n: [['NOT “DOCTOR”', 'not say doctor', 60], ['MERCHANT', 'he said merchant', 66, '#ffb27a']], ny: 860 });
  C(cert, 'and remember the', { c: 0, y: A('10 years') - 0.4 });
  C(clash, 'so when was', { x: A('leipzig'), y: A('paris') - 0.1 });
  D('doc_1910census', 'this is the census', { v0: [0.5, 0.4, 1.1], v1: [0.5, 0.75, 0.75] });
  D('doc_1910census', 'he said that he was an', { v0: [0.4, 0.885, 0.5], v1: [0.68, 0.885, 0.36], d1: 2.0, hl: [[0.125, 0.878, 0.25, 0.892, 'he said that he was an'], [0.645, 0.878, 0.765, 0.892, 'inventor of']], n: [['INVENTOR, INSTRUMENTS', 'an inventor', 62]], ny: 960 });
  C(lines, 'by 1930', { bg: 'cou1905', title: 'WHAT HE TOLD THE GOVERNMENT', L: [['1888: MERCHANT', 0, 0], ['1910: INVENTOR', 0, 0], ['1930: PHYSICIAN', A('physician') - 0.1, 0]] });
  P('berlin2', 'and then there is', { n: [['AND BERLIN?', 'is berlin']] });
  D('b_illus', 'the child hatchery', { v0: [0.7, 0.45, 0.6], v1: [0.45, 0.5, 1.0], n: [['THE HATCHERY WAS REAL', 'was real', 58]], ny: 960 });
  F('b_poster', 'but the newspapers', { n: [['NOT COUNEY', 'not cooney']] });
  P('lion_row', 'it is a french', { fx0: 0.8, fx1: 0.6, n: [['ALEXANDRE LION', 'alexander lyon', 80], ['ENGINEER', 'alexander lyon', 48]] });
  P('strand', 'lyon invented this', { n: [['HE INVENTED IT', 'invented this']] });
  P('lion_row', 'for a small fee', { fx0: 0.3, n: [['SINCE 1890', 'since 1890']] });
  C(row, 'and the six babies who', { n: 6, on: 0, st1: ['ALL LIVED?', 'all lived', '#f2c14e'] });
  C(news, 'a berlin newspaper', { mast: 'BERLIN, 1896', date: '9 SEPTEMBER 1896', L: [['WHAT REALLY', A('what really'), 120], ['HAPPENED', A('happened'), 140]] });
  C(walter, 'the first one', { up: A('for four days'), wk: A('after three weeks'), off: A('he died') });
  C(lines, 'cooney took the', { bg: 'b_graphic', title: 'WHAT COUNEY BORROWED', L: [['ANOTHER MAN’S INVENTION', A('the invention of'), 0], ['ANOTHER MAN’S EXHIBITION', A('the exhibition of'), 0], ['AND PUT HIMSELF IN IT', A('put himself in'), 0]] });
  P('z_inc2', 'then he left', { dark: 0.3, n: [['THE SAD PART', 'the sad part']] });
  F('fish', 'one of his', { mh: 0.88, n: [['MORRIS FISHBEIN', 'morris'], ['HEAD OF THE A.M.A.', 'american medical', 48]] });
  F('fish2', 'a man who', { mh: 0.88, n: [['HUNTER OF', 'hunting fake'], ['FAKE DOCTORS', 'fake doctors']] });
  P('cop_pan', 'as far as', { dark: 0.2, n: [['HE NEVER SUSPECTED', 'never suspected']] });
  F('cou1905', 'so martin cooney', { mh: 0.9 });
  F('h_g1', 'but the babies', { mh: 0.86, n: [['THE BABIES WERE REAL', 'babies were real', 56]] });
  P('omaha_ex2', 'the nurses were real', { fy0: 0.35, s0: 1.1, n: [['THE NURSES WERE REAL', 'nurses were real', 56]] });
  P('trib1903', 'and the children who', { fy0: 0.42, n: [['THE CHILDREN WERE REAL', 'home were real', 56]] });

  // ===== P10
  CH('P10', 10, 'MY WORK IS DONE', 'tryl');
  P('tryl', 'in 1939', { fy0: 0.7, n: [['NEW YORK, 1939', 'in 1939', 70]] });
  F('tryl2', 'he was almost', { mh: 0.9, n: [['ALMOST 70', 'almost 70'], ['HIS OWN MONEY', 'paid for it', 52]] });
  P('tryl', 'the fair asked', { fy0: 0.78, fx0: 0.35, s0: 1.35, s1: 1.43, n: [['A FIRE ALARM?', 'fire alarm']] });
  WD('it was not', [['“MY BABIES', 'my babies do', 120], ['DO NOT PLAY', 'do not play', 120], ['WITH MATCHES.”', 'with matches', 120, '#ffb27a']], { bg: 'fire5', br: 0.26, by: ['MARTIN COUNEY', 'matches'] });
  C(dots, 'over two summers', { n: 96, keep: 86, t0: A('96 babies') - 0.2, t1: A('86 went') - 0.1, s0: 'BABIES', s1: 'WENT HOME' });
  P('tryl2', 'but the crowds', { fy0: 0.6, dark: 0.1, n: [['THE CROWDS DID NOT COME', 'did not come', 56]] });
  F('cou1905', 'he told a', { n: [['“I LOST MY SHIRT”', 'lost his shirt', 54]] });
  P('luna_pan', 'so he went', { fx0: 0.7, fx1: 0.4, n: [['BACK TO CONEY ISLAND', 'back to coney']] });
  M('in may of 1941', { lon: -73.95, lat: 40.68, span: 0.7 }, { lon: -73.955, lat: 40.65, span: 0.36 }, [gl(Z.BRK, 'BROOKLYN', 'born in brooklyn', { ty: 90, r: 90 })], { n: [['MAY 1941: TWINS', 'twin girls']] });
  C(row, 'one of them died', { n: 2, on: 0, off: [[0, A('one of them') + 0.4]], big: ['1 LB 10 OZ', 'THE OTHER ONE', A('one pound and') - 0.1, 140] });
  P('fsa', 'the hospital told', { n: [['THE HOSPITAL SAID: COUNEY', 'told her parents', 54]] });
  WD('her mother refused', [['NOT MY DAUGHTER.', 'her mother refused', 120], ['NOT IN A SIDESHOW.', 'a freak in', 110, '#ff8a70']], { bg: 'luna_night', br: 0.26 });
  C(doctorScene, 'so the old man', { z0: 1.28, z1: 1.36 });
  P('h_transp', 'and he left', { s0: 1.1, s1: 1.18, n: [['HE LEFT WITH THE BABY', 'left with the']] });
  C(weigh, 'three months later', { at: A('five pounds') });
  P('luna_1905', 'and every fathers', { s0: 1.35, s1: 1.45, fx0: 0.3, n: [['EVERY FATHER’S DAY', 'every fathers day']] });
  C(doctorScene, 'in 1943', { off: A('closed the doors'), n: ['1943', A('in 1943')] });
  P('fsa', 'by then a', { s0: 1.25, s1: 1.33, fy0: 0.6, n: [['NOW THE HOSPITALS HAD IT', 'a center of', 54]] });
  WD('i made propaganda', [['“I MADE PROPAGANDA', 'i made propaganda', 100], ['FOR THE PREEMIE.', 'for the preemie', 100], ['MY WORK IS DONE.”', 'my work is', 120, '#ffb27a']], { bg: 'cou1901', br: 0.24, by: ['MARTIN COUNEY', 'is done'] });

  // ===== Ending
  GF = gs('Ending'); CHP = 0;
  F('cou1901', 'he died in', { mh: 0.9, b: ['1869 – 1950', 'MARTIN COUNEY', 'he died in', 130], cap: null });
  C(lives, 'he said that he', { full: A('saved six and'), own: A('saved six and') + 0.8 });
  P('dream_1907', 'no one can', { dark: 0.3, n: [['ONLY HIS WORD', 'only from him']] });
  P('tryl', 'in 2016', { plain: 1, fy0: 0.72, n: [['KATHY MEYER', 'kathy'], ['TALKING ABOUT 1939', 'the summer of', 48]] });
  F('tryl2', 'when she was', { mh: 0.9, n: [['BORN 8 WEEKS EARLY', 'when she was']] });
  C(row, 'and cooneys ambulance', { n: 1, on: 0, s: 2.2, y: 860 });
  WD('if it wasnt', [['“IF IT WASN’T FOR COUNEY,', 'if it wasnt', 84], ['I WOULDN’T BE HERE TODAY.', 'i wouldnt be', 84, '#ffb27a'], ['AND NEITHER WOULD', 'and neither would', 72], ['MY FOUR CHILDREN', 'my four children', 72], ['AND FIVE GRANDCHILDREN.”', 'five grandchildren', 72]], { by: ['KATHY MEYER, 2016', 'grandchildren'] });
  P('inc1978', 'today a baby', { n: [['TODAY', 'today a baby', 80]] });
  F('modern', 'in a quiet', { mh: 0.9 });
  P('inc1978', 'nobody buys a', { s0: 1.3, s1: 1.38, plain: 1, n: [['NOBODY BUYS A TICKET', 'nobody buys a']] });
  C(lines, 'he made up', { bg: 'cou1905', title: 'WHAT HE DID WRONG', L: [['A DEGREE HE MADE UP', A('he made up'), 0], ['AN INVENTION HE BORROWED', A('he borrowed'), 0], ['A RESCUE THAT WAS NOT HIS', A('he even took'), 0]] });
  C(manBox, 'but when a', { day: 1 });
  C(manBox, 'a child in a', { close: 1, open: A('did not ask') - 0.4, n: [['NO MONEY', 'ask for money'], ['NO “WAIT”', 'say wait']], ny: 180 });
  P('luna_night', 'it was a sideshow', { s0: 1.1, s1: 1.18 });
  F('cou1901', 'the doctor was', { mw: 0.8, mh: 0.94, cap: null });
  C(doctorScene, 'and for 40', { z0: 1.0, z1: 1.1 });
  WD('it was the best', [['THE BEST CHANCE', 'the best chance', 150], ['THEY HAD', 'they had', 150, '#ffb27a']], { bg: 'dl_inc', br: 0.3 });
  S(END - 7.2, endCard, { xf: false });
}
