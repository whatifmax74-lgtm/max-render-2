// EP15 p0 cold open: the Great Emu War
const DAWN = [['#ff9a4a', .10, 'soft-light']], HOT = [['#ffb060', .12, 'soft-light']];
const farmS = (o) => (t, lt) => farm15(t, lt, o);
const SHOTS = build([
 // 0 November 1932 -- establishing sky shot of the wheat belt at dawn, truck rolling in
 S(0, (t, lt) => farm15(t, lt, { angle: 'sky', tod: 'dawn' }) + truck15(lerp(380, 860, E(lt / 4)), 980, .55, t, { move: 1, gun: 1, gunner: 1 }), { cam: Z(900, 700, 1.0, 1.12, 3), tag: 'WESTERN AUSTRALIA -- NOVEMBER 1932', g: DAWN }),
 // 1 dumbest war in its history -- truck stops, two soldiers on the field
 S(1, (t, lt) => farm15(t, lt, { angle: 'wide', tod: 'dawn' }) + truck15(560, 900, .55, t, { gun: 1, gunner: 1 }) + G14([['dig2', 1180, 1010, .78, { pose: 'point', expr: 'determined' }], ['mered', 1420, 1020, .8, { expr: 'determined' }]]), { cam: Z(960, 640, 1.04, 1.16, 4), cap: 'THE DUMBEST WAR IN AUSTRALIAN HISTORY', g: DAWN }),
 // 2 two soldiers -- close faces
 S(2, (t, lt) => farm15(t, lt, { angle: 'detail', tod: 'dawn' }) + G14([['dig1', 700, 1700, 2.0, { expr: 'determined' }], ['dig2', 1260, 1720, 2.0, { expr: 'determined', flip: true }]]), { cam: Z(960, 520, 1.0, 1.06, 1.3), g: DAWN }),
 // 3 two machine guns
 S(3, (t, lt) => farm15(t, lt, { angle: 'detail', tod: 'dawn' }) + lewis15(560, 560, 1.5, -4) + lewis15(1260, 760, 1.25, 6), { cam: Z(900, 620, 1.05, 1.16, 1.4), g: DAWN }),
 // 4 ten thousand bullets
 S(4, (t, lt) => farm15(t, lt, { angle: 'detail', tod: 'dawn' }) + ammo15(560, 1000, 1.25, 12) + bigNum(lt, 10000, 'ROUNDS OF AMMUNITION', { count: 1 }), { cam: Z(960, 600, 1.0, 1.05, 1.4), nocut: 1 }),
 // 5 twenty thousand emus -- heads pop over the ridge, then hundreds
 S(5, (t, lt) => farm15(t, lt, { angle: 'wide', tod: 'day' }) + `<g opacity="${clamp(lt / 1.2)}">${flock15(t, 60, 560, 640, .12, .2, 5)}</g>` + flock15(t, Math.round(4 + clamp(lt / 2) * 14), 700, 980, .28, .7, 8), { cam: Z(960, 640, 1.18, 1.0, 3), cap: '20,000 EMUS', capAt: .8, g: HOT }),
 // 6 giant birds eating wheat
 S(6, (t, lt) => farm15(t, lt, { angle: 'wide', tod: 'day', eaten: .35, broken: [700, 1100] }) + flock15(t, 12, 680, 1000, .35, .85, 12), { cam: Z(960, 700, 1.05, 1.18, 4.5), g: HOT }),
 S(6, (t, lt) => farm15(t, lt, { angle: 'detail', tod: 'day', eaten: .5 }) + emu15(820, 1120, 1.55, t, { peck: 1, blink: t }) + emu15(1450, 1060, 1.1, t + 1.3, { peck: 1, flip: true, blink: t + 2 }), { off: 2.6, cam: Z(1000, 640, 1.0, 1.1, 2.5), g: HOT }),
 // 7 farmers about to lose everything
 S(7, (t, lt) => farm15(t, lt, { angle: 'wide', tod: 'day', eaten: .8, broken: [500, 1300] }) + flock15(t, 6, 640, 760, .2, .35, 14) + Q14('farmer', 1300, 1660, 1.9, { expr: 'sad' }) + Q14('farmW', 860, 1400, 1.3, { expr: 'worried' }), { cam: Z(1100, 620, 1.0, 1.1, 2.6), g: HOT }),
 // 8 army opens fire
 S(8, (t, lt) => farm15(t, lt, { angle: 'wide', tod: 'day' }) + flock15(t, 14, 640, 760, .18, .3, 16) + truck15(600, 990, .9, t, { gun: 1, gunner: 1, gExpr: 'shout', flash: Math.floor(lt * 14) % 2 === 0 }) + dustKick15(lt % .5, 1500, 720, 0) + dustKick15((lt + .25) % .5, 1250, 700, 0), { cam: Z(900, 640, 1.0, 1.08, 2), shake: () => 8, g: HOT }),
 // 9 the birds just run
 S(9, (t, lt) => farm15(t, lt, { angle: 'wide', tod: 'day' }) + flock15(t, 22, 650, 1000, .25, .75, 18, { run: 1, dir: 1, sp: 420, t0: 0 }), { cam: PAN(800, 640, 1100, 640, 1.08, 2.2), g: HOT }),
 // 10 one month later, the army goes home
 S(10, (t, lt) => farm15(t, lt, { angle: 'sky', tod: 'dusk' }) + truck15(lerp(900, 1500, E(lt / 3)), 900, .3, t, { move: 1, flip: true, gun: 1 }) + emu15(380, 1060, 1.0, t, { blink: t }), { cam: Z(900, 760, 1.05, 1.0, 3), tag: 'DECEMBER 1932', g: [['#ff7a4a', .12, 'soft-light']] }),
 // 11 quote: invulnerability of tanks, then "but here's the thing"
 S(11, (t, lt) => farm15(t, lt, { angle: 'detail', tod: 'dusk' }) + `<g opacity=".55">${emu15(960, 1180, 1.6, t, { blink: t, angry: 1 })}</g>` + quoteA(lt, 'They can face machine guns with the invulnerability of tanks.', 'MAJOR G.P.W. MEREDITH, 1932'), { cam: () => [960, 540, 1.0], nocut: 1, nodust: 1 }),
 S(11, (t, lt) => farm15(t, lt, { angle: 'detail', tod: 'dusk' }) + emu15(960, 1180, 1.6, t, { blink: t + .5 }), { off: 5.6, cam: Z(1010, 520, 1.0, 1.12, 1.6) }),
 // 12 not the only dumb war -- montage
 S(12, (t, lt) => `<rect width="1920" height="1080" fill="#2a2018"/>` + bgParch(t) + ['palace', 'ball', 'dog', 'bucket', 'pig', 'emu'].map((k, i) => `<g opacity="${clamp((lt - i * .3) / .25)}">${icon15(k, 220 + i * 296, 560 + (i % 2) * 40, .9, t)}</g>`).join(''), { cam: Z(960, 560, 1.0, 1.06, 3), nocut: 1, nodust: 1 }),
 // 13 six real wars, named one by one
 S(13, (t, lt) => bgParch(t) + icon15('palace', 960, 600, 2.2, t) + capC('A THRONE', 1, {}), { cam: Z(960, 560, 1.0, 1.08, 1.3), nocut: 1 }),
 S(13, (t, lt) => bgParch(t) + icon15('ball', 960, 560, 2.4, t) + capC('A SOCCER GAME', 1, {}), { off: 2.7, cam: Z(960, 560, 1.0, 1.08, 1.3), nocut: 1 }),
 S(13, (t, lt) => bgParch(t) + icon15('dog', 900, 600, 2.2, t) + capC('A STRAY DOG', 1, {}), { off: 4.0, cam: Z(960, 560, 1.0, 1.08, 1.3), nocut: 1 }),
 S(13, (t, lt) => bgParch(t) + icon15('bucket', 960, 560, 2.4, t) + capC('A BUCKET', 1, {}), { off: 5.0, cam: Z(960, 560, 1.0, 1.08, 1.3), nocut: 1 }),
 S(13, (t, lt) => bgParch(t) + icon15('pig', 900, 560, 2.2, t) + capC('A PIG', 1, {}), { off: 5.8, cam: Z(960, 560, 1.0, 1.08, 1.3), nocut: 1 }),
 S(13, (t, lt) => farm15(t, lt, { angle: 'wide' }) + flock15(t, 16, 650, 1000, .25, .7, 22, { run: 1, dir: -1, sp: 380 }), { off: 6.8, cam: Z(960, 640, 1.0, 1.08, 2), cap: '...AND BIRDS' }),
 // 14 who actually won -- scoreboard
 S(14, (t, lt) => farm15(t, lt, { angle: 'wide', tod: 'dusk' }) + `<rect width="1920" height="1080" fill="#000" opacity=".35"/>` +
   `<g opacity="${clamp(lt / .4)}"><rect x="460" y="330" width="1000" height="300" rx="16" fill="#1a1612" stroke="#d8a83a" stroke-width="8"/><text x="960" y="430" text-anchor="middle" font-family="Georgia,serif" font-weight="700" font-size="64" fill="#f2ead8">ARMY  vs  EMUS</text><text x="960" y="570" text-anchor="middle" font-family="Georgia,serif" font-weight="700" font-size="110" fill="#ffd27a">?  :  ?</text></g>`, { cam: Z(960, 520, 1.0, 1.08, 3), nocut: 1, nodust: 1 }),
 S(14, (t, lt) => farm15(t, lt, { angle: 'wide', tod: 'dusk' }) + truck15(1300, 960, .7, t, {}) + flock15(t, 9, 700, 1000, .3, .7, 31, { run: 1, dir: -1, sp: 120 }), { off: 2.6, cam: Z(1100, 680, 1.05, 1.15, 2.5), g: [['#ff7a4a', .12, 'soft-light']] }),
 // 15 what finally beat the emus
 S(15, (t, lt) => farm15(t, lt, { angle: 'detail', tod: 'dusk' }) + emu15(1100, 1180, 1.6, t, { blink: t }) + Q14('mered', 520, 1500, 1.5, { expr: 'worried' }), { cam: Z(900, 560, 1.0, 1.1, 3), cap: "IT WASN'T THE ARMY" }),
]);
SHOTS.push({ at: DUR - 3.25, idx: 99, scene: (t, lt) => farm15(t, 9, { angle: 'sky', tod: 'dusk' }) + titleCard(lt, 'DUMBEST WARS', 'IN HISTORY -- 6 REAL WARS'), o: { cam: () => [960, 560, 1.05] } });
