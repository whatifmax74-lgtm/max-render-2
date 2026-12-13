// EP20 p0 cold open: treaty at night -> half of Mexico -> $15M -> gold at Sutter's Mill -> 1700 split -> x6 -> the question -> the paper
const SHOTS = build([
 // 0 February 2nd, 1848.
 S(0, (t, lt) => village20(t, lt, { flash: 1.2 }), { cam: Z(1300, 560, 1.0, 1.25, 2.4), tag: 'GUADALUPE HIDALGO · MEXICO · FEB 2, 1848', nocut: 1, nodust: 1 }),
 // 1 Mexico signs away half of its land to the United States.
 S(1, (t, lt) => treatyCU20(t, lt), { cam: Z(960, 580, 1.04, 1.18, 1.8), nocut: 1, nodust: 1 }),
 S(1, (t, lt) => mapMex20(t, lt, { lost: .2 }), { off: 1.75, cam: Z(780, 520, 1.0, 1.12, 2), nocut: 1, nodust: 1 }),
 // 2 The price: fifteen million dollars.
 S(2, NUM((t, lt) => treaty20(t, lt, { coins: .1, signAt: 9 }), 15000000, 'DOLLARS FOR HALF A COUNTRY', true), { cam: () => [960, 560, 1.04], nocut: 1 }),
 // 3 Nine days earlier, a carpenter in California saw something shining in a river.
 S(3, (t, lt) => river20(t, lt, { glint: 2.2, expr: 'neutral' }), { cam: Z(900, 620, 1.0, 1.18, 2.4), tag: "SUTTER'S MILL · CALIFORNIA · JAN 24, 1848", nocut: 1, nodust: 1 }),
 S(3, (t, lt) => river20(t, lt, { glint: 0, expr: 'lookup', mx: 1180 }), { off: 2.5, cam: Z(1150, 650, 1.5, 1.7, 2.4), name: ['JAMES MARSHALL', 'CARPENTER'], nocut: 1, nodust: 1 }),
 // 4 Nobody at that table knew.
 S(4, (t, lt) => treaty20(t, lt, { signAt: -3, who: [['mexC20', 720, 'sad'], ['mexB20', 900, 'tired'], ['trist20', 1240, 'smile']] }), { cam: Z(960, 600, 1.1, 1.22, 1.8), nocut: 1 }),
 // 5 It was gold.
 S(5, gold20, { cam: Z(900, 480, 1.0, 1.15, 1.2), cap: 'GOLD', capAt: .15, nocut: 1, nodust: 1 }),
 // 6 But here is the strange part.
 S(6, (t, lt) => mapCal20(t, lt), { cam: Z(900, 520, 1.25, 1.0, 1.6), nocut: 1, nodust: 1 }),
 // 7 Back in 1700, Mexico was about as rich as the American colonies.
 S(7, (t, lt) => split20(t, lt, { eq: 2.2 }), { cam: Z(960, 540, 1.0, 1.04, 4.4), nocut: 1, nodust: 1 }),
 // 8 Maybe richer.
 S(8, silver20, { cam: Z(960, 760, 1.0, 1.15, 1.2), cap: 'MAYBE RICHER', capAt: .1, nocut: 1, nodust: 1 }),
 // 9 Today, the average American makes about six times more than the average Mexican.
 S(9, (t, lt) => bars20(t, lt, { x6: 2.6 }), { cam: Z(960, 540, 1.0, 1.05, 4.5), nocut: 1, nodust: 1 }),
 // 10 So how did the US get so rich, while Latin America stayed poor?
 S(10, (t, lt) => mapAmr20(t, lt, { us: .2, la: 1.6, big: 1 }), { cam: Z(960, 560, 1.0, 1.08, 4.2), cap: 'WHY DID ONE GET RICH... AND THE OTHER STAY POOR?', capAt: 2.4, nocut: 1, nodust: 1 }),
 // 11 The answer is not gold, and it is not luck.
 S(11, notCards20, { cam: Z(960, 520, 1.0, 1.05, 2.8), nocut: 1, nodust: 1 }),
 // 12 It comes down to one small piece of paper.
 S(12, (t, lt) => paper20(t, lt, {}), { cam: Z(960, 560, 1.0, 1.15, 2.6), cap: 'ONE SMALL PIECE OF PAPER', capAt: .6, nocut: 1, nodust: 1 }),
 // 13 A farmer in Ohio got one.
 S(13, farmOH20, { cam: Z(760, 700, 1.15, 1.3, 1.8), tag: 'OHIO · 1860s', nocut: 1 }),
 // 14 A farmer in Mexico almost never did.
 S(14, farmMX20, { cam: Z(800, 700, 1.15, 1.3, 2.4), tag: 'MEXICO · 1860s', nocut: 1 }),
 // 15 By the end of this video, you will know exactly what was written on it.
 S(15, (t, lt) => paper20(t, lt, { q: 1.0 }), { cam: Z(960, 700, 1.3, 1.7, 3.4), nocut: 1, nodust: 1 }),
 // 16 From silver mountains to banana wars.
 S(16, montage20, { cam: Z(960, 540, 1.0, 1.04, 2.5), nocut: 1, nodust: 1 }),
 // 17 Let's go.
 S(17, (t, lt) => mapAmr20(t, lt, { us: 0, la: 0, nolab: 1 }), { cam: Z(960, 560, 1.35, 1.0, 1.6), nocut: 1, nodust: 1 }),
]);
SHOTS.push({ at: DUR - 3.0, idx: 99, scene: (t, lt) => mapAmr20(t, 9, { nolab: 1 }) + titleCard(lt, 'RICH vs POOR', 'THE USA AND LATIN AMERICA'), o: { cam: () => [960, 540, 1.0], nocut: 1, nodust: 1 } });
