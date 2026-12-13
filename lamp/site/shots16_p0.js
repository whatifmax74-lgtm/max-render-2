// EP16 p0 cold open: Conrad Schumann's jump -> why not walk around the wall?
const COLDG = [['#6a8aaa', .10, 'soft-light']];
const SHOTS = build([
 // 0 August 15th, 1961 -- guard close, wire in front
 S(0, (t, lt) => guardClose(t, lt), { cam: Z(820, 560, 1.3, 1.18, 1.3), tag: 'BERLIN · AUGUST 15, 1961', g: EASTG }),
 // 1 nineteen-year-old soldier at the brand-new wall: street wide, then close
 S(1, (t, lt) => splitStreet(t, lt, { crowd: false }), { cam: PAN(960, 420, 960, 560, 1.15, 2.6), name: ['CONRAD SCHUMANN', 'EAST GERMAN BORDER POLICE · AGE 19'], g: EASTG }),
 S(1, (t, lt) => guardClose(t, lt, { ex: 'worried' }), { off: 2.9, cam: Z(840, 520, 1.25, 1.5, 2.8), g: EASTG }),
 // 2 only a roll of barbed wire, knee high
 S(2, (t, lt) => splitStreet(t, lt, { crowd: false }), { cam: Z(900, 880, 1.7, 2.0, 2.4), cap: 'KNEE-HIGH BARBED WIRE', g: EASTG }),
 // 3 West Berliners shouting "Come over!"
 S(3, (t, lt) => splitStreet(t, lt, { look: 1 }), { cam: Z(1300, 900, 1.45, 1.6, 2.6), cap: '"KOMM RÜBER!" · COME OVER!', capY: 120, g: SPLITG }),
 // 3b he drops his rifle, runs and jumps
 S(3, (t, lt) => leapScene(t, lt, {}), { off: 3.15, cam: Z(960, 600, 1.12, 1.0, 1.5), g: SPLITG, shake: lt => lt > .5 && lt < .75 ? 8 : 0, nocut: 1 }),
 // 4 a photographer catches him in mid-air -- flash, then the famous photograph
 S(4, (t, lt) => leapScene(t, 2, { k: .5 }), { cam: Z(980, 640, 1.25, 1.3, 1), over: lt => flash16(lt, .15), g: SPLITG, nocut: 1 }),
 S(4, (t, lt) => photoFrame(t, lt), { off: 1.0, cam: Z(960, 540, 1.0, 1.1, 4.5), cap: 'THE PHOTO THAT WENT AROUND THE WORLD', capAt: 1.0, nocut: 1 }),
 // 5 but here's the strange part -- straight down onto Germany from space
 S(5, (t, lt) => de16(t, lt, { pins: [['BERLIN', 13.4, 52.52, .6]] }), { cam: (lt) => { const c = BER16(); return [lerp(960, c[0], E(lt / 1.4)), lerp(540, c[1], E(lt / 1.4)), lerp(1.0, 2.2, E(lt / 1.4))]; }, nocut: 1, nodust: 1 }),
 // 6 only about 96 miles long -- ring around (West) Berlin
 S(6, (t, lt) => de16(t, lt, { ring: prog(lt, .1, .6), lab: [['BERLIN WALL', WB16[0], WB16[1] - .5, .5, 30, '#ffd27a']] }), { cam: (lt) => { const c = BER16(); return [c[0], c[1] + 20, lerp(2.2, 2.6, E(lt / 3.5))]; }, cap: 'ONLY ~96 MILES LONG', capAt: .7, nocut: 1, nodust: 1 }),
 // 7 Germany is huge -- zoom out, East Germany tinted
 S(7, (t, lt) => de16(t, lt, { ring: 1, gdr: prog(lt, .1, .7), lab: [['EAST GERMANY', 12.6, 51.7, .3, 40], ['WEST GERMANY', 8.6, 50.6, .5, 40]] }), { cam: (lt) => { const c = BER16(); return [lerp(c[0], 960, E(lt / 1)), lerp(c[1] + 20, 420, E(lt / 1)), lerp(2.6, 1.3, E(lt / 1))]; }, nocut: 1, nodust: 1 }),
 // 8 so why didn't East Germans just walk around it? -- a walker circles the ring
 S(8, (t, lt) => de16(t, lt, { ring: 1, gdr: 1, orbit: prog(lt, .2, 2.2) }), { cam: (lt) => { const c = BER16(); return [lerp(960, c[0], E(lt / .8)), lerp(420, c[1], E(lt / .8)), lerp(1.3, 3.0, E(lt / .8))]; }, cap: 'WHY NOT JUST GO AROUND?', capAt: .4, nocut: 1, nodust: 1 }),
 // 9 darker, and much bigger than the wall itself -- the 870-mile border draws itself
 S(9, (t, lt) => de16(t, lt, { ring: 1, gdr: 1, border: prog(lt, .3, 2.6), lab: [['870 MILES', 8.9, 52.3, 2.4, 40, '#ff7a6a'], ['BALTIC SEA', 11.9, 54.45, .4, 28, '#cfe6ff'], ['CZECHOSLOVAKIA', 14.2, 49.9, .6, 28]] }), { cam: (lt) => { const c = BER16(); return [lerp(c[0], 940, E(lt / .9)), lerp(c[1], 400, E(lt / .9)), lerp(3.0, 1.38, E(lt / .9))]; }, nocut: 1, nodust: 1, g: [['#3a0a08', .12, 'multiply']] }),
 // 10 one confused man reading a note on live TV
 S(10, (t, lt) => press16(t, lt, { shuffle: 1, ex: 'worried' }), { cam: Z(960, 600, 1.55, 1.75, 3.4), tag: 'EAST BERLIN · NOVEMBER 9, 1989', nocut: 1 }),
 // 10b opened the whole thing in a single night
 S(10, (t, lt) => bornholmer(t, lt, { open: 1 }), { off: 3.7, cam: Z(1000, 640, 1.1, 1.22, 3.5), g: NIGHTG, nocut: 1 }),
]);
SHOTS.push({ at: DUR - 3.25, idx: 99, scene: (t, lt) => wallConcrete(t, 9) + titleCard(lt, 'THE BERLIN WALL', 'WHY NOT JUST GO AROUND IT?'), o: { cam: () => [960, 560, 1.05], g: EASTG } });
