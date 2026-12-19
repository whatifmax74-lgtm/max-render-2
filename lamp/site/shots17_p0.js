// EP17 p0 cold open: the dim sun of 536 -> worst year -> answer frozen in a glacier
const SUNUP = lt => clamp(prog(lt, 0, 3.4));
const SHOTS = build([
 // 0 The year 536. -- Constantinople from the water, warm dawn
 S(0, (t, lt) => city17(t, lt, { k: 0, sunY: 470, sunX: 1320 }), { cam: Z(960, 560, 1.0, 1.08, 2), tag: 'CONSTANTINOPLE · 536 AD', nocut: 1 }),
 // 1 the sun comes up... something is wrong -- the sun rises and loses its color
 S(1, (t, lt) => city17(t, lt, { k: prog(lt, 1.2, 3.4), sunY: lerp(470, 300, E(SUNUP(lt))), sunX: 1320 }), { cam: (lt) => [lerp(960, 1200, E(lt / 3.6)), lerp(560, 420, E(lt / 3.6)), lerp(1.08, 1.35, E(lt / 3.6))], nocut: 1 }),
 // 2-4 pale. almost blue. like the moon. -- close on the sun disc
 S(2, (t, lt) => city17(t, lt, { k: 1, sunY: 300, sunX: 1320 }), { cam: (lt) => [1320, 330, lerp(2.2, 2.9, E(lt / 2.6))], cap: 'PALE · ALMOST BLUE', capAt: .1, nocut: 1, g: DIMG17 }),
 S(4, (t, lt) => city17(t, lt, { k: 1, sunY: 300, sunX: 1320 }) + `<circle cx="1500" cy="260" r="44" fill="#d8dcd8" opacity="${prog(lt, .1, .4) * .0}"/>`, { cam: Z(1320, 330, 3.2, 3.4, 1), cap: 'LIKE THE MOON', capAt: .05, nocut: 1, g: DIMG17 }),
 // 5 you can stare straight at it -- a man looks right at it, no squinting
 S(5, CU((t, lt) => city17(t, lt, { k: 1, sunY: 260, sunX: 640 }), 'townM', { x: 1280, y: 1580, s: 1.9, expr: 'shock', look: -1 }), { cam: Z(1100, 560, 1.0, 1.1, 2), nocut: 1, g: DIMG17 }),
 // 6 at noon, no shadow -- market at midday + the dog
 S(6, (t, lt) => noon17(t, lt), { cam: Z(960, 700, 1.1, 1.25, 2.6), cap: 'NOON · NO SHADOWS', capAt: .5, capY: 120, nocut: 1, g: DIMG17 }),
 // 7 China: snow in the middle of summer
 S(7, (t, lt) => china17(t, lt), { cam: Z(1100, 620, 1.05, 1.18, 2.7), tag: 'CHINA · SUMMER', nocut: 1 }),
 // 8 Ireland: the bread is about to run out
 S(8, (t, lt) => ireland17(t, lt), { cam: Z(1100, 640, 1.05, 1.15, 2.6), tag: 'IRELAND', nocut: 1, g: DIMG17 }),
 // 9 a year and a half
 S(9, NUM((t, lt) => city17(t, lt, { k: 1, sunY: 300 }), 18, 'MONTHS OF A DIM SUN', true), { cam: Z(960, 540, 1.0, 1.06, 3), nocut: 1 }),
 // 10 the worst year to be alive -- the year over the dimming map
 S(10, YR((t, lt) => world17(t, lt, { veil: .45 }), '536', 'THE WORST YEAR TO BE ALIVE'), { cam: Z(960, 420, 1.0, 1.08, 3.8), nocut: 1, nodust: 1 }),
 // 11 not one war, or one king -- Justinian on his throne, small against a dim window
 S(11, SC((t, lt) => bgPalace(t, {}) + haze17(.35), [['just', 960, 860, .62, { expr: 'worried' }]]), { cam: Z(960, 600, 1.15, 1.3, 2.2), nocut: 1, g: DIMG17 }),
 // 12 the sky itself broke -- the veil spreads over the Northern Hemisphere
 S(12, (t, lt) => world17(t, lt, { veil: prog(lt, 0, 2.0), lab: [['CONSTANTINOPLE', 29, 41, .5, 26], ['CHINA', 105, 36, .9, 26], ['IRELAND', -8, 53, .7, 24]] }), { cam: Z(980, 330, 1.35, 1.2, 2.1), nocut: 1, nodust: 1 }),
 // 13 so what happened to the sun?
 S(13, (t, lt) => ask17(t, lt, 'WHAT HAPPENED TO THE SUN?'), { cam: Z(960, 540, 1.0, 1.05, 1.7), nocut: 1 }),
 // 14 nobody knew for ~1,500 years
 S(14, (t, lt) => puzzle17(t, lt), { cam: Z(1100, 640, 1.05, 1.15, 2.8), cap: '~1,500 YEARS: NO ANSWER', capAt: .4, nocut: 1 }),
 // 15 found in 2018, frozen inside a glacier
 S(15, (t, lt) => glacier17(t, lt, { core: prog(lt, .3, 1.6), layer: prog(lt, 1.8, 2.4) }), { cam: (lt) => [lerp(960, 1180, E(lt / 3.5)), lerp(540, 700, E(lt / 3.5)), lerp(1.0, 1.3, E(lt / 3.5))], tag: 'SWISS ALPS · 2018', nocut: 1 }),
]);
SHOTS.push({ at: DUR - 3.25, idx: 99, scene: (t, lt) => city17(t, 9, { k: 1, sunY: 300 }) + titleCard(lt, '536 AD', 'THE WORST YEAR TO BE ALIVE'), o: { cam: () => [960, 540, 1.05], g: DIMG17, nocut: 1 } });
