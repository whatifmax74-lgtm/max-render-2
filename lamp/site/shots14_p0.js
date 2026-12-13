// EP14 p0 cold open: the Sad Night
const MAPGROW = { grow: { r0: 6, r1: 520, t0: .6, t1: 4.2 }, cities: ['TENOCHTITLAN'], lab: [['AZTEC EMPIRE', 560, 760, 1.6, 46], ['GULF OF MEXICO', 1000, 330, .8, 34]] };
const SHOTS = build([
 S(0, (t, lt) => cityLake14(t, lt, { column: 1 }), { cam: Z(560, 720, 1.25, 1.45, 2.6), tag: 'TENOCHTITLAN -- JUNE 30, 1520', g: NGT14 }),
 S(1, (t, lt) => causeway14(t, lt, { gap: 1300 }) + flash14(lt, .7, .3), { cam: PAN(820, 640, 1020, 640, 1.15, 2), g: NGT14 }),
 S(2, (t, lt) => cityLake14(t, lt, { column: 1 }), { cam: Z(960, 640, 1.0, 1.5, 2.6), cap: 'CAPITAL OF THE AZTEC EMPIRE', g: NGT14, nocut: 1 }),
 S(2, (t, lt) => causeway14(t, lt, { bridge: 1, horse: false }), { off: 2.5, cam: Z(900, 640, 1.05, 1.2, 2.5), g: NGT14, nocut: 1 }),
 S(2, (t, lt) => soldiersClose14(t, lt), { off: 4.9, cam: Z(1000, 560, 1.0, 1.1, 2.4), g: NGT14, nocut: 1 }),
 S(3, (t, lt) => goldBag14(t, lt), { cam: Z(960, 620, 1.0, 1.18, 2.1), g: [['#2a3a7a', .2, 'soft-light']] }),
 S(4, (t, lt) => rooftop14(t, lt), { cam: Z(1060, 600, 1.05, 1.22, 2.5), g: NGT14 }),
 S(5, (t, lt) => templeTop14(t, lt), { cam: Z(900, 600, 1.0, 1.12, 2), g: NGT14 }),
 S(6, (t, lt) => canoes14(t, lt), { cam: Z(960, 700, 1.0, 1.15, 2.3), g: NGT14 }),
 S(7, (t, lt) => sink14(t, lt), { cam: Z(860, 760, 1.05, 1.25, 3), g: NGT14 }),
 S(8, (t, lt) => map14(t, lt, MAPGROW), { cam: Z(640, 560, 1.6, 1.25, 5), nocut: 1, cap: '1325 -- 1519', v: .45, nodust: 1 }),
 S(8, (t, lt) => map14(t, lt, { full: 1, cities: ['VERACRUZ'], ships: [[800, 470, .3], [850, 515, .7], [790, 555, 1.1]], lab: [['AZTEC EMPIRE', 560, 760, 0, 46], ['A FEW HUNDRED STRANGERS', 900, 380, 1.2, 40]] }), { off: 5.6, cam: Z(760, 600, 1.35, 1.5, 4.5), nocut: 1, v: .45, nodust: 1 }),
 S(9, (t, lt) => cortesAllies14(t, lt), { cam: Z(960, 520, 1.0, 1.12, 3.3), cap: 'WHO REALLY CONQUERED THE AZTECS?', g: NGT14 }),
 S(10, (t, lt) => book14(t, lt), { cam: Z(1200, 560, 1.15, 1.35, 2.2), nocut: 1, nodust: 1 }),
 S(11, (t, lt) => underwater14(t, lt, { dur: 3 }), { cam: Z(960, 520, 1.0, 1.15, 3.2), cap: 'THE GOLD IN THE LAKE', nocut: 1 }),
]);
SHOTS.push({ at: DUR - 3.25, idx: 99, scene: (t, lt) => cityLake14(t, 9) + titleCard(lt, 'THE AZTECS', 'THE ENTIRE HISTORY -- 1325 --- 1521'), o: { g: NGT14, cam: () => [960, 560, 1.05] } });
