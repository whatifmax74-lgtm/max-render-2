// DOC04 chapters 1-6: scene list, keyed to narration words. Helpers first.
'use strict';
const BAIN = 'Bain / Library of Congress, public domain', LOC = 'Library of Congress, public domain';
// img: [place, caption, credit]
const META = {
  start_unid: ['NEW YORK', 'At the start, New York, 1908', LOC], drivers: ['NEW YORK', 'Drivers arriving for the race, February 1908', BAIN], begin: ['NEW YORK', 'The start, 12 February 1908', BAIN], dedion_ny: ['NEW YORK', 'St. Chaffray and the De Dion, New York', BAIN], dedion_crew: ['NEW YORK', 'The De Dion crew, New York', BAIN], dedion_utica: ['UTICA, N.Y.', 'The De Dion at Utica', BAIN],
  protos_crew: ['NEW YORK', 'The Protos crew, New York', BAIN], scarf_ny: ['NEW YORK', 'Scarfoglio in the Zust, New York', BAIN], zust_ny: ['NEW YORK', 'The Italian car, New York', BAIN], zust_crew: ['NEW YORK', 'Scarfoglio and companions in the Zust', BAIN], zust_utica: ['UTICA, N.Y.', 'The Zust, followed by the Thomas, at Utica', BAIN], roberts: ['NEW YORK', 'Roberts in the Thomas car, New York', BAIN],
  snow_shovel: ['AMERICA', 'Digging out of the snow, 1908', LOC], snow_walk: ['AMERICA', 'Walking ahead of the car, 1908', LOC], mud_pull: ['AMERICA', 'Pulling the car out of the mud, 1908', LOC], thomas_flags: ['AMERICA', 'On a snow-covered street, 1908', LOC], start_loc: ['AMERICA', 'The Thomas Flyer in the snow, 1908', LOC], thomas_tram: ['AMERICA', 'The Thomas Flyer in winter, 1908', LOC], tram2: ['AMERICA', 'Following a streetcar line, 1908', LOC],
  thomas_crowd: ['AMERICA', 'The Thomas Flyer, 1908', LOC], racers_sf: ['AMERICA', 'The Thomas on the American stage, 1908', LOC], roosevelt: ['ROOSEVELT', 'President Theodore Roosevelt', LOC], museum1: ['RENO, NEVADA', 'The real car today, National Automobile Museum, Reno', 'brewbooks, CC BY-SA 2.0, via Wikimedia Commons'], museum2: ['RENO, NEVADA', 'The real car today, National Automobile Museum, Reno', 'Andromeda2064, CC BY-SA 4.0, via Wikimedia Commons'],
  course_1908: ['NEW YORK', 'Times Square, 12 February 1908'], crowd_start: ['NEW YORK', 'The crowd at the start, 12 February 1908'], start_grid: ['NEW YORK', 'Lined up in New York'], protos_ny: ['NEW YORK', 'The Protos in New York'], thomas_paris: ['PARIS', 'The Thomas in Paris, 31 July 1908'], paris_car: ['PARIS', 'The Thomas in Paris, 31 July 1908'], paris_crew: ['PARIS', 'The Thomas in Paris, 31 July 1908'], paris_crowd: ['PARIS', 'Paris, 31 July 1908'], snow_stuck: ['AMERICA', 'Stuck in the snow, 1908'],
  tb_water: ['NEAR NIKOLSKOE', 'Roads under water near Nikolskoe'], tb_train: ['TRANS-SIBERIAN', 'Trans-Siberian Railway, waiting for right of way'], tb_tsuruga: ['JAPAN', 'Nearing Tsuruga'], tb_garage: ['PARIS', 'After it’s all over, Paris']
};
const TB = { t13_0: ['NEW YORK STATE', 'Through the snows of New York'], t13_1: ['NEW YORK STATE', 'Road conditions the first day of the race'], t14_1: ['THE CREW', 'E. R. Thomas, Montague Roberts and George Schuster'], face_roberts: ['ROBERTS', 'Montague Roberts'], face_schuster: ['SCHUSTER', 'George Schuster'], t15_0: ['KENDALLVILLE', 'Snow-drifts in Kendallville, Indiana'], t15_1: ['INDIANA', 'Between Goshen and South Bend'], t16_0: ['CHICAGO', 'Arrival at Chicago'], t17_1: ['NEBRASKA', 'Through the mud of Nebraska'], t18_0: ['CHEYENNE', 'Roberts bidding Mathewson God-speed'], t18_1: ['CHEYENNE', 'All Cheyenne turned out'], t19_1: ['WYOMING', 'Riding between the ties, Wyoming'], t20_1: ['WYOMING', 'No roads in Wyoming'], t21_0: ['WYOMING', 'Snow and sage brush, Wyoming'], t21_1: ['UTAH', 'Nearing Ogden'], t22_1: ['THE WEST', 'Mathewson wishes Brinker a safe journey'], t23_1: ['THE WEST', 'Mired near Montello'], t24_0: ['NEVADA', 'Cherry Creek, Nevada'], t25_0: ['NEVADA', 'Crossing a stream, Nevada'], t26_1: ['SAN FRANCISCO', 'The triumphal entry into San Francisco'],
  t27_0: ['VALDEZ', 'Citizens of Valdez welcoming the Thomas'], t27_1: ['ALASKA', 'The Valdez-Fairbanks trail'], t28_1: ['ALASKA', 'Trail along Icy Pass'], t28_2: ['VALDEZ', 'McKinley Street, Valdez'], t29_0: ['VALDEZ', 'Street in Valdez'], t29_1: ['VALDEZ', 'Street in Valdez'], t29_2: ['ALASKA', 'The snow is deep: exploring'], t30_0: ['ALASKA', 'Thompson’s Pass, on the proposed trail'], t30_1: ['ALASKA', 'On the Valdez-Fairbanks trail'], t31_0: ['KOBE', 'Arrival in Kobe, Japan'], t32_0: ['MAIBARA', 'Maibara inn, Japan'], t33_1: ['JAPAN', 'Japanese transportation'], t34_0: ['JAPAN', 'On a narrow road, Japan'], t35_0: ['JAPAN', 'A curious crowd, Japan'], t35_1: ['JAPAN', 'A typical bridge, extreme width 6 feet'], t36_1: ['JAPAN', 'Villagers and the car, Japan'], t37_1: ['JAPAN', 'Manoeuvring to cross a narrow bridge'], t38_0: ['JAPAN', 'Mountains between Maibara and Tsuruga'], t39_0: ['JAPAN', 'Japanese school children'], t40_0: ['JAPAN', 'Posing for the camera, Japan'], t40_1: ['TSURUGA', 'Leaving Tsuruga for Vladivostok'],
  t41_0: ['NEAR VLADIVOSTOK', 'The Thomas pulling its nearest rival out of the mud'], t42_0: ['VLADIVOSTOK', 'Russian garrison, first day out of Vladivostok'], t42_1: ['NEAR VLADIVOSTOK', 'Siberian roads, first day out'], t43_0: ['SIBERIA', '“It was this way for four days”'], t43_1: ['SIBERIA', 'Passing a Russian army convoy'], t44_1: ['NEAR NIKOLSKOE', 'Meeting Russian soldiers near Nikolskoe'], t45_0: ['TRANS-SIBERIAN', 'Trans-Siberian Railway'], t45_3: ['CAMP HARD LUCK', 'Camp Hard Luck, near Pogranichnaya'], t46_0: ['TRANS-SIBERIAN', 'Over the ties of the Trans-Siberian'], t46_1: ['TRANS-SIBERIAN', 'Waiting for a train to pass'], t47_2: ['MANCHURIA', 'Crowd at the car, Manchuria'], t49_0: ['MANCHURIA', 'No bridges: fording a stream'], t51_0: ['RUSSIA', 'Russian peasants examine the car'], t51_1: ['RUSSIA', 'A Russian telega'], t52_0: ['MANCHURIA', '“This happened often”'], t52_1: ['NEAR OMSK', 'Crossing a river by ferry near Omsk'], t53_0: ['SIBERIA', 'Stopping in a Siberian village'], t53_1: ['SIBERIA', 'A primitive bridge'], t53_2: ['SIBERIA', 'Siberian windmills'], t54_1: ['SIBERIA', 'Street in a Siberian village'], t55_0: ['SIBERIA', 'In the water again'], t55_1: ['SIBERIA', 'A pontoon bridge'], t56_1: ['SIBERIA', 'The Thomas half submerged'], t57_0: ['THE URALS', 'The border of Europe and Asia'], t57_1: ['RUSSIA', 'Russian soldiers posing'], t58_0: ['RUSSIA', 'In the forest of northeastern Russia'], t58_1: ['RUSSIA', 'Passing through a Tartar village'], t59_0: ['RUSSIA', 'Fifty miles an hour, Moscow to St. Petersburg'], t59_1: ['NOVGOROD', 'Novgorod, Russia'],
  t60_0: ['PARIS', 'After it’s all over, Paris'], t62_0: ['NEW YORK', 'Welcomed home at City Hall'], t62_1: ['NEW YORK', 'Back at Times Square'], t63_0: ['E. R. THOMAS', 'Edwin Ross Thomas'], t65_0: ['BUFFALO', 'Home again, Buffalo'], t66_0: ['THOMAS FLYER', 'The Thomas Flyer'], t26_0: ['NEW YORK TIMES CUP', 'New York Times Cup'], b_map: ['THE ROUTE', 'Route map from the 1908 book'] };
for (const k in TB) META[k] = [...TB[k], TBC2];
const SF = { s_face: ['SCARFOGLIO', 'Antonio Scarfoglio'], s_title: ['LONDON', 'Title page, 1909'], s_sport: ['THE ROCKIES', '“Sport in the Rocky Mountains”'], s_ditch: ['THE WEST', 'The Zust, getting out of a ditch'], s_horses: ['THE WEST', '“A change of locomotion”'], s_hump: ['HUMBOLDT MOUNTAINS', 'The Zust in the Humboldt Mountains'], s_stuck: ['THE ROCKIES', 'The Zust stuck in the mud, Rocky Mountains'], s_rocky: ['THE ROCKIES', 'The Zust in the Rocky Mountains'], s_rawlins: ['RAWLINS', 'The Zust arrives at Rawlins'], s_death: ['DEATH VALLEY', 'Descent into Death Valley'], s_death2: ['DEATH VALLEY', 'The Zust, descent into Death Valley'], s_near: ['THE ROCKIES', 'Nearing Death Valley'], s_repair: ['THE ROCKIES', 'Repairs in the Rocky Mountains'], s_japan: ['JAPAN', 'The Zust in Japan'], s_jcrowd: ['JAPAN', 'A crowd in Japan'], s_jroad: ['JAPAN', 'Mountain road in Japan'], s_broken: ['MANCHURIA', 'A broken bridge, Manchuria'], s_baikal: ['BAIKAL HILLS', 'The Zust, repairs on the Baikal hills'], s_selenga: ['TRANSBAIKALIA', 'Broken bridge over the Selenga'], s_mud: ['SIBERIA', 'The Zust in the mud, Siberia'], s_ferry: ['SIBERIA', 'Ferry on the Obi, Siberia'], s_obi: ['SIBERIA', 'Crossing the Obi river'], s_telega: ['RUSSIA', 'A Russian telega'], s_front: ['THE FRONTIER', 'The frontier of Europe'], s_omsk: ['OMSK', 'Omsk'], s_near_omsk: ['OMSK', 'Near Omsk'], s_tragic: ['LONDON', 'Chapter page, 1909'] };
for (const k in SF) META[k] = [...SF[k], SFC];
for (const k in META) { window.EP_PLACES[k + '.jpg'] = META[k][0]; if (META[k][2]) CR[k] = META[k][2]; }
Object.assign(window.EP_YEAR, { 'museum1.jpg': 'TODAY', 'museum2.jpg': 'TODAY', 'roosevelt.jpg': 'PRESIDENT', 's_title.jpg': '1909', 's_tragic.jpg': '1909' });
window.FILES = [...Object.keys(META).filter(k => !['course_1908', 'crowd_start', 'start_grid', 'protos_ny', 'thomas_paris', 'paris_car', 'paris_crew', 'paris_crowd', 'snow_stuck', 'tb_water', 'tb_train', 'tb_tsuruga', 'tb_garage'].includes(k)), 's_fable', 's_fingers', 's_petrol', 's_child', 's_end', 'b_pigeon'].map(k => k + '.jpg');

// ---------- helpers ----------
let GF = 0;
const A = (p, d = 0) => (typeof p === 'number' ? p : at(p, GF)) + d;
const LEAD = 0.25;   // a scene starts this long before its first word
// o.n: typed notes [text, phrase, size, colour] · o.b: big number [text, sub, phrase, size] · o.st: red stamp [text, phrase, colour]
function extras(o, t0) {
  const N = (o.n || []).map(q => [q[0], A(q[1]) - 0.05, q[2], q[3]]), B = o.b && [o.b[0], o.b[1], A(o.b[2]) - 0.05, o.b[3]], ST = o.st && [o.st[0], A(o.st[1]), o.st[2]], F2 = o.fx, cap = o.cap; (window.NOTES = window.NOTES || []).push([t0, [...N, ...(B ? [[B[0], B[2]]] : []), ...(ST ? [[ST[0], ST[1]]] : [])].map(q => [q[0], q[1]])]);
  return (t, P, k) => {
    if (F2) F2(t, P, k);
    if (B) { foot(t, B[2]); bigNum(B[0], B[1], B[2], t, { size: B[3] || 170, y: H - 230, subColor: '#ffd9b0' }); }
    let y = o.ny || 250; for (const [s, q, z = 60, c] of N) { note(s, q, t, 80, y, { size: z, color: c }); y += z * 1.5; }
    if (ST) redStamp(ST[0], ST[1], t, W * 0.52, H * 0.6, ST[2] || '#ff3a2a');
    if (cap && !(B && t > B[2])) label(cap, 80, H - 84, prog(t, t0 + 0.35, t0 + 0.8), { size: 22 });
  };
}
function mk1(fn, img, when, o) {
  const t0 = A(when) - LEAD, m = META[img] || []; o = { ...o, cap: o.cap === undefined ? (m[1] || '').toUpperCase() : o.cap }; const f = extras(o, t0), q = ph(img, { credit: CR[img], ...o }); q.fx = f; if (o.shake) q.shake = A(o.shake); delete q.n; delete q.b;
  S(t0, fn, q);
}
const P = (img, when, o = {}) => mk1(PH, img, when, { s0: 1.03, s1: 1.1, ...o });
const F = (img, when, o = {}) => mk1(FR, img, when, { mw: 0.6, mh: 0.8, dx: o.n ? 420 : 0, ...o });   // portrait or document in a frame, notes on the left
function M(when, v0, v1, items, o = {}) { const t0 = A(when) - LEAD, f = extras({ ...o, cap: null }, t0); S(t0, MP, { v0, v1, bright: 0.95, items: items.map(i => ({ ...i, at: A(i.at) + (i.d || 0) })), ...o, fx: f }); }
const C = (fn, when, o = {}, so = {}) => { const t0 = A(when) - LEAD, _r = (window.NOTES = window.NOTES || []).push([t0, [...(o.L || []).map(q => [q[0], q[1]]), ...(o.N || []).map(q => [q[0], q[2]]), ...(o.hl || []).filter(q => q).map((q, i) => ['highlight ' + i, q]), ...Object.entries(o.out || {}), ...['at', 'move', 'snap', 'come', 'plate', 'on', 'step', 'stop', 'need', 'got', 'x', 'y'].filter(q => o[q] > 1).map(q => [q, o[q]])]]), f = o.n || o.b || o.st ? extras({ ...o, cap: null }, t0) : null; S(t0, f ? (t, a, b) => { fn(t, a, b, o); f(t); } : (t, a, b) => fn(t, a, b, o), so); };
const CHN = {}; function CH(g, n, title, img, prev) { const t0 = prev ? G[prev].start + G[prev].dur + (g === 'P6' ? 0.9 : 0.35) : 64.02; GF = gs(g); S(t0, (t, a, b) => chapterCard(n, title, t, a, b, img + '.jpg'), { xf: false }); CHN[g] = t0; }
// map items
const pinI = (p, txt, at, o = {}) => ({ k: 'pin', lon: p[0], lat: p[1], txt, at, ...o }), gl = (p, txt, at, o = {}) => ({ k: 'glow', lon: p[0], lat: p[1], txt, at, r: 60, pulse: 1, ty: 72, ...o }), ln = (pts, at, dur = 2, o = {}) => ({ k: 'line', pts, at, dur, ship: 1, w: 6, ...o }), lb = (p, txt, at, o = {}) => ({ k: 'lab', lon: p[0], lat: p[1], txt, at, size: 40, ...o }), xx = (p, at, o = {}) => ({ k: 'x', lon: p[0], lat: p[1], at, ...o });
const nt = (txt, at) => ({ k: 'note', txt, at });
// places (longitudes run west past -180)
const L_ = { HUD: [-73.9, 42.0], UTI: [-75.23, 43.1], SYR: [-76.15, 43.05], MON: [-76.75, 43.0], BUF: [-78.9, 42.9], KEN: [-85.26, 41.44], CHI: [-87.6, 41.9], OMA: [-95.9, 41.26], CHE: [-104.8, 41.1], OGD: [-112, 41.2], TON: [-117.2, 38.1], LAX: [-118.2, 34.1], SFO: [-122.4, 37.8], SEA: [-122.3, 47.6], VAL: [-146.35, 61.13], FAI: [-147.7, 64.8], NOM: [-165.4, 64.5], WAL: [-168.1, 65.6], DEZ: [-169.7, 66.1], KOB: [-224.8, 34.7], TSU: [-223.9, 35.65], VLA: [-228.1, 43.1], NIK: [-228.05, 43.8], POG: [-228.85, 44.4], HAR: [-233.4, 45.8], CHT: [-246.5, 52], VUD: [-252.4, 51.8], MYS: [-254.14, 51.72], BAI: [-255.2, 51.87], IRK: [-255.7, 52.3], TOM: [-275, 56.5], KAI: [-281.7, 55.45], OMS: [-286.6, 54.99], TYU: [-294.5, 57.15], EKA: [-299.4, 56.84], PER: [-303.75, 58.0], KAZ: [-310.9, 55.8], MOS: [-322.4, 55.75], SPB: [-329.7, 59.9], RIG: [-335.9, 56.95], BER: [-346.6, 52.5] };
const rt = s => s.split(' ').map(k => k === 'NY' ? NY : k === 'PAR' ? PAR : L_[k]);
const R_US = rt('NY HUD UTI SYR BUF KEN CHI OMA CHE OGD TON LAX SFO'), R_RU = rt('VLA NIK POG HAR CHT VUD MYS BAI IRK TOM KAI OMS TYU EKA PER KAZ MOS SPB BER PAR');
const vUS = { lon: -98, lat: 38.5, span: 57 }, vUS2 = { lon: -100, lat: 39.5, span: 48 };
const ALL = 'TPZDMS';

function buildMain() {
  // ===== P1 An impossible idea
  CH('P1', 1, 'AN IMPOSSIBLE IDEA', 'start_grid');
  P('start_unid', 'in 1908', { n: [['A TOY FOR THE RICH', 'a toy for']] });
  P('s_horses', 'most americans', { n: [['AMERICA TRUSTED THE HORSE', 'trusted a horse']] });
  P('t20_1', 'outside the cities', { n: [['HARDLY ANY REAL ROADS', 'hardly any']] });
  P('t17_1', 'there were wagon', { n: [['WAGON TRACKS', 'wagon tracks'], ['AND MUD', 'there was mud']], fy0: 0.6 });
  M('at that moment', vUS, vUS2, [ln(R_US, 'driven a car', 2.6), pinI(NY, 'NEW YORK', 'only nine people'), pinI(L_.SFO, 'SAN FRANCISCO', 'across the united')], { b: ['9 PEOPLE', 'HAD EVER DONE THIS', 'nine people'] });
  M('no one had driven', { lon: -153, lat: 61, span: 54 }, { lon: -152, lat: 62, span: 46 }, [lb([-152, 64], 'ALASKA', 'no one had driven', { size: 70 })], { n: [['NOBODY', 'across alaska']] });
  M('and in most of', { lon: -262, lat: 58, span: 100 }, { lon: -262, lat: 58, span: 86 }, [lb([-262, 60], 'SIBERIA', 'siberia', { size: 80 })], { n: [['MOST HAD NEVER SEEN A CAR', 'no one had ever seen']] });
  C(papers, 'so two newspapers', { l: A('lematann'), r: A('the new york times') });
  M('announced a race', { lon: -214, lat: 41, span: 318 }, { lon: -214, lat: 38, span: 326 }, [gl(NY, 'NEW YORK', 'from new york', { r: 46, ty: -44 }), gl(PAR, 'PARIS', 'to paris', { r: 46, ty: -44 }), ln(ROUTE, 'by car going', 2.4)], { n: [['BY CAR', 'by car going'], ['GOING WEST', 'going west']], ny: H - 220 });
  M('the plan looked', vUS, { lon: -101, lat: 39, span: 54 }, [pinI(NY, 'NEW YORK', 'the plan looked'), ln(R_US, 'drive to san', 1.5), pinI(L_.SFO, 'SAN FRANCISCO', 'san francisco')], { n: [['THE PLAN', 'the plan looked']] });
  M('take a ship', { lon: -138, lat: 54, span: 56 }, { lon: -148, lat: 59, span: 52 }, [ln(arc(L_.SFO, L_.VAL, 14, -0.12), 'take a ship', 1.5), pinI(L_.VAL, 'VALDEZ', 'to alaska'), ln(rt('VAL FAI NOM WAL'), 'drive across alaska', 1.6)], { n: [['ALASKA, IN THE SNOW', 'across alaska in']] });
  M('then cross the', { lon: -166, lat: 64.5, span: 40 }, { lon: -169, lat: 65.2, span: 22 }, [ln([L_.WAL, L_.DEZ], 'then cross the', 1.6, { dash: [10, 16] }), lb([-168.9, 66.9], 'BERING STRAIT', 'then cross the', { size: 44 })], { b: ['FROZEN?', 'THE ORGANISERS HOPED SO', 'would be frozen'] });
  M('after that', { lon: -250, lat: 50, span: 200 }, { lon: -262, lat: 50, span: 212 }, [ln([L_.DEZ, [-200, 67], [-230, 62], L_.IRK, L_.OMS, L_.MOS, L_.BER, PAR], 'after that', 4.0), lb([-250, 63], 'SIBERIA', 'siberia russia'), lb([-315, 60], 'RUSSIA', 'russia'), lb([-347, 55], 'GERMANY', 'germany', { size: 30 }), lb([-357, 44], 'FRANCE', 'and france', { size: 30 })]);
  P('drivers', 'experts told', { st: ['IMPOSSIBLE', 'impossible'], dark: 0.2 });
  P('course_1908', 'the committee thanked', { b: ['12 FEBRUARY 1908', 'THE DATE IS SET', 'set the date', 140] });
  P('t13_1', 'there was one more', {});
  P('s_mud', 'to reach siberia', { n: [['BEAT THE SUMMER FLOODS', 'before the summer']] });
  P('snow_shovel', 'the cars would have', { b: ['MID-FEBRUARY', 'IN THE SNOW', 'the middle of', 150] });
  P('roberts', 'and the prize', { b: ['1,400 POUNDS', 'THE TROPHY', 'very large trophy', 150] });
  P('zust_crew', 'the drivers would', { b: ['NOT A PENNY', 'FOR THE DRIVERS', 'receive a penny', 150] });

  // ===== P2 Six cars
  CH('P2', 2, 'SIX CARS', 'begin', 'P1');
  P('crowd_start', 'on the 12th', { n: [['12 FEBRUARY 1908', 'the 12th']] });
  P('course_1908', 'six cars lined', { b: ['6 CARS', 'TIMES SQUARE, NEW YORK', 'six cars'] });
  P('begin', 'as many as', { b: ['250,000', 'PEOPLE CAME TO WATCH', 'quarter of a million'] });
  C(board, 'three of them', { order0: 'DMSPZT', hot: 'DMS', title: 'THE STARTERS', bg: 'begin.jpg' });
  P('dedion_ny', 'the favorite was', { n: [['DE DION', 'the de'], ['THE FAVOURITE', 'the de', 44]] });
  P('dedion_crew', 'led by', { n: [['BOURCIER DE SAINT-CHAFFRAY', 'led by', 50]], fy0: 0.4 });
  C(boats, 'he had once', { sink: A('every single boat'), b: ['EVERY BOAT SANK', '', 'every single boat', 130] });
  P('dedion_utica', 'with him was', { n: [['CAPTAIN HANS HANSEN', 'hans hansen'], ['NORWAY', 'hans hansen', 44]] });
  P('dedion_ny', 'who promised', { s0: 1.35, s1: 1.45, fx0: 0.55, fy0: 0.35, dark: 0.25, n: [['REACH PARIS', 'they would reach'], ['OR BE FOUND DEAD IN THE CAR', 'or their bodies']] });
  P('protos_ny', 'from germany', { n: [['PROTOS', 'the protos'], ['GERMANY', 'the protos', 44]] });
  P('protos_ny', 'a heavy machine', { s0: 1.5, s1: 1.6, fy0: 0.65, plain: 1, n: [['REBUILT IN LITTLE MORE THAN TWO MONTHS', 'rebuilt for', 46]] });
  P('protos_crew', 'its leader was', { n: [['LT. HANS KOEPPEN', 'an army lieutenant'], ['ON SPECIAL LEAVE', 'on special leave', 46]], fy0: 0.4 });
  P('drivers', 'he had put', { n: [['HIS OWN MONEY', 'his own money'], ['THE KAISER IS WATCHING', 'the kaiser', 50]] });
  P('zust_ny', 'from italy', { n: [['ZUST', 'italy came'], ['ITALY', 'italy came', 44]] });
  F('s_face', 'with a 21', { n: [['A POET, AGED 21', 'poet on'], ['ANTONIO SCARFOGLIO', 'antonio', 52]] });
  P('scarf_ny', 'people in the crowd', { b: ['THE CHILDREN’S CAR', 'THAT IS WHAT THE CROWD CALLED IT', "the children's car", 130] });
  P('roberts', 'and from america', { n: [['ONE AMERICAN CAR', 'just one entry']] });
  P('thomas_crowd', 'a thomas flyer', { n: [['THOMAS FLYER', 'a thomas flyer'], ['BUFFALO, NEW YORK', 'built in buffalo', 46]] });
  P('t66_0', 'it had been picked', { b: ['6 DAYS', 'BEFORE THE START', 'six days before'] });
  P('t13_0', 'it had no', { n: [['NO HEATER', 'no heater'], ['NO WINDSHIELD', 'no windshield']] });
  F('face_roberts', 'its star was', { n: [['MONTAGUE ROBERTS', 'montague'], ['RACING DRIVER', 'a real racing', 46], ['POPULAR', 'athletic and', 46]] });
  P('t14_1', 'beside him sat', { fx0: 0.4, fx1: 0.62, plain: 1, n: [['GEORGE SCHUSTER', 'george schuster'], ['THE MECHANIC', 'a mechanic', 46]] });
  F('face_schuster', 'he was 35', { n: [['AGE 35', 'he was 35'], ['ONE OF 21 CHILDREN', '21 children', 52]] });
  C(nameCard, 'when newspapers', { x: A('spelled his name') });
  F('face_schuster', 'remember that name', { mh: 0.86, b: ['GEORGE SCHUSTER', '', 'remember that', 130], cap: null });
  P('crowd_start', 'the mayor of', { s0: 1.2, s1: 1.28, fx0: 0.6, n: [['THE MAYOR IS LATE', A('he was late') - 0.6]] });
  C(clockCard, 'so at a quarter', { bg: 'course_1908.jpg', h: 11, m0: 0, m1: 15, t1: A('a railway'), txt: '11:15', sub: 'IN THE MORNING', at: A('a quarter past') });
  P('begin', 'a railway financier', { shake: 'fired it', n: [['A GOLDEN GUN', 'the golden gun'], ['GO', 'fired it', 90]], fx: t => { const q = A2.gun; flash(0.75 * (1 - prog(t, q, q + 0.35)) * (t > q ? 1 : 0)); } });
  A2.gun = A('fired it');

  // ===== P3 The snow
  CH('P3', 3, 'THE SNOW', 'snow_stuck', 'P2');
  C(board, 'the first car', { order0: 'TDZMPS', out: { S: A('out of the race') } });
  M('the little french', { lon: -74.6, lat: 41.6, span: 6 }, { lon: -74.4, lat: 41.6, span: 4.6 }, [pinI(NY, 'NEW YORK', 'the little french'), ln([NY, [-73.95, 41.4], L_.HUD], 'the little french', 1.8), xx(L_.HUD, 'broke down', { txt: 'HUDSON VALLEY' })]);
  P('start_loc', 'the others pushed', { n: [['INTO A BLIZZARD', 'into a blizzard']] });
  P('snow_walk', 'two men walked', { n: [['TWO MEN, TWO SHOVELS', 'with shovels']] });
  P('t13_1', 'george schuster circled', { n: [['MEASURING THE SNOW', 'with a stick']] });
  M('in a swamp', { lon: -76.0, lat: 42.6, span: 6.4 }, { lon: -76.5, lat: 42.9, span: 3.2 }, [ln(rt('NY HUD UTI SYR MON'), 'in a swamp', 1.4), pinI(L_.SYR, 'SYRACUSE', 'west of'), gl(L_.MON, 'MONTEZUMA SWAMP', 'dismol')]);
  P('snow_stuck', 'three of the cars', { b: ['6 HORSES', 'TO DRAG THEM OUT', 'six horses'] });
  M('and they were still', { lon: -88, lat: 42, span: 60 }, { lon: -150, lat: 42, span: 190 }, [ln(rt('NY HUD UTI SYR MON'), 'and they were', 0.1), gl(L_.MON, 'NEW YORK STATE', 'and they were', { r: 40 })]);
  P('tram2', 'at first the', { n: [['TAKING TURNS TO BREAK THE TRAIL', 'take turns', 50]] });
  P('dedion_utica', 'sancha frei informed', { n: [['SAINT-CHAFFRAY:', 'informed roberts', 46], ['YOU MUST ASK PERMISSION', 'have to ask']] });
  F('face_roberts', 'roberts told him', { n: [['ROBERTS:', 'roberts told', 46], ['NOW IT IS A RACE', 'he would know']] });
  P('t15_1', 'then came indiana', { n: [['INDIANA', 'indiana']] });
  P('t15_0', 'the snow there', { fy0: 0.6, b: ['7 MILES', 'IN 14 HOURS', '14 hours'] });
  P('thomas_tram', 'the foreign teams', { n: [['$3 A MILE FOR HELP', '3 a mile'], ['$5 EACH TO SLEEP ON THE GROUND', '5 each', 50]] });
  P('thomas_flags', 'they also said', { n: [['FILLING THE TRAIL BACK IN', 'filling the trail', 52]] });
  C(news, 'they rode to', { mast: 'CHICAGO', L: [['FOREIGNERS’', A('they rode to'), 110], ['PATHETIC APPEAL', A('begging'), 110]] });
  P('dedion_ny', 'and in the', { s0: 1.25, s1: 1.33, fx0: 0.45, n: [['THINGS FALL APART', 'things were falling']] });
  P('snow_shovel', 'the car was stuck', { n: [['STUCK', 'stuck in'], ['ARCTIC EXPERT CANNOT HELP', A('could not get') - 0.6, 48]] });
  P('dedion_crew', 'he and sancha', { dark: 0.2, b: ['A DUEL', 'THEY AGREED TO FIGHT', 'fight a duel'] });
  P('dedion_utica', 'there was no duel', { s0: 1.3, s1: 1.36, n: [['NO DUEL', 'no duel'], ['HANSEN IS FIRED', 'simply fired']] });
  P('t16_0', 'hanson walked over', { n: [['HANSEN JOINS THE AMERICANS', 'joined the american', 52]] });

  // ===== P4 The West
  CH('P4', 4, 'THE WEST', 't20_1', 'P3');
  M('in chicago', { lon: -88.5, lat: 40.5, span: 26 }, { lon: -88, lat: 41.4, span: 13 }, [ln(R_US.slice(0, 7), 'in chicago', 1.0), gl(L_.CHI, 'CHICAGO', 'in chicago')], { n: [['THE GERMAN TEAM COLLAPSES', 'team collapsed', 50]] });
  P('protos_crew', 'two companions told', { fy0: 0.4, n: [['EITHER HE LEAVES', 'either he would'], ['OR WE DO', 'or they would']] });
  P('protos_ny', 'so the lieutenant', { s0: 1.3, s1: 1.4, fy0: 0.3, n: [['SOMETHING DESPERATE', 'something desperate']] });
  C(tele, 'he sent a', { bg: 'protos_ny.jpg', L: [['TO:    AN OPERA SINGER, GERMANY', A('he sent a')], ['FROM:  LT. KOEPPEN', A('to an opera')], ['REPLY: THE NAME OF A CHAUFFEUR', A('she gave him')]] });
  P('protos_ny', 'and with that stranger', { plain: 1 });
  P('t17_1', 'in iowa', { fy0: 0.6, b: ['GUMBO', 'THICK, BLACK MUD', 'called gumbo'] });
  P('mud_pull', 'at night', { n: [['FIRE HOSES TO WASH IT OFF', 'borrow firehoses', 50]] });
  C(board, 'it finished the', { order0: 'TZDPMS', gone: 'S', out: { M: A('second french') } });
  P('start_grid', 'the motor blocks', { n: [['ONTO A TRAIN', 'on a train'], ['CAUGHT', 'photographer caught']], fx: t => flash(0.8 * (1 - prog(t, A2.cam, A2.cam + 0.3)) * (t > A2.cam ? 1 : 0)) });
  A2.cam = A('photographer caught');
  C(tele, 'then a cable', { real: 0, L: [['QUIT RACE', A('quit race'), 64], ['SELL CAR', A('sell car'), 64], ['AND COME HOME', A('and come home'), 64]] });
  C(board, 'four cars were', { order0: 'TZDPMS', gone: 'SM', title: '4 CARS LEFT', bg: 'thomas_flags.jpg' });
  M('the thomas was far', vUS2, { lon: -100, lat: 40, span: 36 }, [ln(R_US.slice(0, 9), 'the thomas was', 1.4), gl(L_.CHE, 'THOMAS', 'far ahead'), nt('POSITIONS OF THE OTHERS NOT SHOWN', 'the thomas was')]);
  P('t19_1', 'in wyoming', { n: [['NO ROADS AT ALL', 'no roads at']] });
  P('t19_1', 'it bumped along', { s0: 1.12, s1: 1.18, fx0: 0.62, fy0: 0.4, plain: 1, n: [['WHEELS BETWEEN THE SLEEPERS', 'wheels between', 50]] });
  P('t21_0', 'every few feet', { shake: 'a jolt', n: [['A JOLT', 'a jolt'], ['MILE AFTER MILE', 'mile after']] });
  P('t18_1', 'at cheyenne', { n: [['CHEYENNE, WYOMING', 'at cheyenne']] });
  P('t18_0', 'and there montague', { n: [['ROBERTS LEAVES THE CAR', 'got out of']] });
  P('racers_sf', 'he had another commitment', {});
  P('t22_1', 'two other drivers', { n: [['TWO NEW DRIVERS', 'two other drivers']] });
  P('t23_1', 'schuster stayed where', { n: [['SCHUSTER STAYS', 'schuster stayed']] });
  P('t26_1', 'on the 24th of march', { b: ['24 MARCH', 'SAN FRANCISCO', '24th of march'] });
  C(scores, 'it had taken', { bg: 't26_1.jpg', N: [['41', 'DAYS', A('41 days')], ['8', 'HOURS', A('eight hours')], ['15', 'MINUTES', A('and 15')]] });
  P('t21_1', 'no one had ever driven', { b: ['FIRST', 'WINTER CROSSING BY CAR', 'in winter before'] });
  M('the nearest rival', vUS, vUS2, [ln(R_US, 'the nearest rival', 0.1), gl(L_.SFO, 'THOMAS', 'the nearest rival'), nt('RIVALS HUNDREDS OF MILES BEHIND', 'still hundreds')]);
  P('t24_0', 'now the professional', {});
  F('face_schuster', 'for alaska and siberia', { n: [['NEW DRIVER:', 'the car was handed', 46], ['GEORGE SCHUSTER', 'to the mechanic']] });

  // ===== P5 Fifty wolves
  CH('P5', 5, 'FIFTY WOLVES', 's_near', 'P4');
  P('s_near', 'before we follow', {});
  P('s_hump', 'there is a story', {});
  P('s_rocky', 'one night in', { dark: 0.3, n: [['THE ROCKY MOUNTAINS', 'the rocky mountains'], ['“IT IS SAID”', 'it is said', 50]] });
  C(wolves, 'the italian car was', {});
  C(wolves, 'the crew heard', { z: 1.3, n: [['LIKE CHILDREN CRYING', 'like children crying']] });
  C(wolves, 'then they saw', { z: 1.05, eyes: A('then they saw'), b: ['50 WOLVES', '', 'about 50'] });
  C(wolves, 'the horn did', { z: 1.45, eyes: A('the horn did') - 3, n: [['NOT THE HORN', 'did not scare'], ['NOT THE HEADLAMP', 'the headlamp did']] });
  C(wolves, 'so the italians', { z: 1.2, eyes: A('so the italians') - 3, fire: A('and fired') });
  C(wall, 'it is a wonderful', {});
  P('s_rawlins', 'you can still', {});
  F('s_face', 'but the poet', { n: [['THE POET IN THAT CAR', 'the poet in', 50], ['ANTONIO SCARFOGLIO', 'antonio scarfoglio', 50]] });
  F('s_title', 'wrote his own', { n: [['HIS OWN BOOK', 'his own book']] });
  P('s_death2', 'he describes a', { n: [['NEAR LOS ANGELES', 'near los angeles']] });
  P('s_ditch', 'asking about their', { n: [['“THE BATTLE WITH THE WOLVES?”', 'terrible battle', 50]] });
  C(book, 'scarfoglio told him', { img: 's_fable.jpg', z0: 1.0, z1: 1.07, fy: 0.3, hl: [A('stupid fable')] });
  P('s_sport', 'the most ferocious animal', { fy0: 0.3, b: ['A RABBIT', 'THE FIERCEST ANIMAL THEY MET', 'was a rabbit'] });
  C(book, 'and their guns', { img: 's_fable.jpg', z0: 1.03, z1: 1.09, fy: 0.35, hl: [0, 0, A('a sparrow'), A('telegraph pole')] });
  C(scores, 'the reporter laughed', { bg: 's_near.jpg', N: [['0', 'WOLVES', A('the reporter laughed'), '#ff6a4a'], ['1', 'RABBIT', A('and patted')], ['1', 'SPARROW', A('on the back')]] });
  C(book, 'he knew it was', { img: 's_fable.jpg', z0: 1.03, z1: 1.1, fy: 0.85, hl: [0, 0, 0, 0, A('he knew it was')] });
  C(news, 'a few hours later', { mast: 'LOS ANGELES', L: [['TERRIFYING STORY', A('the front page'), 100], ['HAND-TO-HAND BATTLE', A('the front page') + 0.5, 84]] });
  C(book, 'according to the', { img: 's_fingers.jpg', z0: 1.0, z1: 1.08, fy: 0.42, hl: [A('strangled a wolf')] });

  // ===== P6 The wrong way
  CH('P6', 6, 'THE WRONG WAY', 't30_0', 'P5');
  M('on the 8th', { lon: -137, lat: 52, span: 56 }, { lon: -145, lat: 58, span: 40 }, [ln(arc(L_.SEA, L_.VAL, 14, 0.12), 'on the 8th', 2.4), pinI(L_.VAL, 'VALDEZ, ALASKA', 'to valdez')], { n: [['8 APRIL 1908', 'the 8th']] });
  P('t27_0', 'all 787 people', { b: ['787', 'THE WHOLE TOWN', '787 people'] });
  P('t28_2', 'most had never', {});
  P('t27_0', 'a homemade band', { s0: 1.4, s1: 1.48, fy0: 0.4, plain: 1, n: [['A HOME-MADE BAND', 'homemade band']] });
  P('t29_0', 'someone blew', { fy0: 0.4, n: [['THE STEAM LAUNDRY WHISTLE', 'steam laundry', 50]] });
  P('t27_1', 'schuster did not', { n: [['A HORSE AND SLEIGH', 'a horse and']] });
  P('t29_2', 'and went to look', {});
  P('t29_1', 'in the town itself', { fy0: 0.5, s0: 1.0, s1: 1.05, plain: 1, b: ['12 FEET', 'OF SNOW', '12 feet'] });
  P('t30_1', 'and the trail was', { n: [['JUST WIDE ENOUGH FOR A SLEDGE', 'just wide enough', 50]] });
  P('t28_1', 'a car could not', { fy0: 0.4, s0: 1.0, s1: 1.05, plain: 1, n: [['NO CAR COULD PASS', 'could not drive']] });
  M('everything the organizers', { lon: -157, lat: 61.5, span: 48 }, { lon: -158, lat: 62.5, span: 42 }, [ln(rt('VAL FAI NOM WAL'), 'everything the', 0.6), ln([L_.WAL, L_.DEZ, [-174, 66]], 'everything the', 0.8, { dash: [10, 16] }), xx([-150, 64.5], 'alaska the bearing', { txt: 'ALASKA' }), xx(L_.WAL, 'the bearing', { txt: 'BERING STRAIT' })], { st: ['FINISHED', 'was finished'] });
  C(tele, 'the new order', { bg: 't28_2.jpg', L: [['FROM: PARIS', A('the new order')], ['TURN AROUND', A('turn around'), 70]] });
  M('cross the pacific', { lon: -178, lat: 45, span: 130 }, { lon: -184, lat: 46, span: 138 }, [ln(arc(L_.VAL, L_.SEA, 12, -0.12), 'cross the pacific', 0.7), ln(arc(L_.SEA, L_.KOB, 24, -0.12), 'the pacific by', 2.0), ln(rt('KOB TSU VLA'), 'on the other', 0.8), pinI(L_.VLA, 'VLADIVOSTOK', 'vladivostok')]);
  P('s_japan', 'but while the', { n: [['THE OTHERS HAVE SAILED', 'caught up and', 52]] });
  C(board, 'the car that had', { order0: 'TZDPMS', order1: 'ZDPTMS', gone: 'MS', move: A('was now last') - 0.3, hot: 'T', title: 'FROM FIRST TO LAST' });
  P('protos_ny', 'and the germans had', { n: [['AND THE GERMANS?', 'the germans had', 52]] });
  P('protos_crew', 'in the american west', { n: [['BROKEN DOWN AGAIN', 'broken down again']] });
  M('this time', { lon: -112, lat: 43.5, span: 34 }, { lon: -116, lat: 44.5, span: 26 }, [ln([[-112.4, 42.9], [-116.2, 43.6], [-119, 45.7], L_.SEA], 'onto a train', 2.4, { dash: [22, 12], col: '#ff6a4a' }), pinI(L_.SEA, 'SEATTLE', 'to seattle')], { b: ['BY TRAIN', 'THE PROTOS', 'rode the railway', 140] });
  P('drivers', 'the committee had', { s0: 1.15, s1: 1.22, n: [['WHAT WAS FAIR?', 'what was fair']] });
  C(ledger, 'the americans had lost', { x: A('lost time'), y: A('the germans had saved'), z: A('when everything was') });
  P('snow_walk', 'the protos would have', { b: ['30 DAYS', 'AHEAD OF THE THOMAS, OR IT LOSES', '30 days'] });
  P('snow_walk', 'remember that number', { s0: 1.3, s1: 1.5, dark: 0.3, plain: 1, cap: null, fx: t => { const q = A2.r30; text('30', W / 2, H / 2 + 170, { size: 560, weight: 700, align: 'center', alpha: prog(t, q, q + 0.3) * (1 - 0.85 * prog(t, q + 1.6, q + 4.4)), shadow: 40 }); } });
  A2.r30 = A('remember that number');
  buildMain2();
}
const A2 = {};
