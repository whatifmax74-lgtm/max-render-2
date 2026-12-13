// EP21 p0 cold open: Shiroyama 1877 -> 500 vs 30,000 -> Japanese soldiers -> own government -> 700 years / 10 years -> question -> not the guns -> the man -> back to the beginning
const SHOTS = build([
 // 0 September 24th, 1877.
 S(0, (t, lt) => hill21(t, lt, { angle: 'wide' }), { cam: Z(560, 520, 1.0, 1.25, 3.0), tag: 'SHIROYAMA · KAGOSHIMA · SEPT 24, 1877', nocut: 1, nodust: 1 }),
 // 1 The last samurai army in Japan is about to charge down a hill.
 S(1, (t, lt) => hill21(t, lt, { angle: 'group' }), { cam: Z(960, 600, 1.0, 1.12, 2.0), nocut: 1, nodust: 1 }),
 S(1, (t, lt) => hill21(t, lt, { angle: 'close' }), { off: 2.1, cam: Z(860, 520, 1.0, 1.1, 2.0), cap: 'THE LAST SAMURAI ARMY', capAt: .1, nocut: 1, nodust: 1 }),
 // 2 There are about five hundred of them.  3 Below them wait thirty thousand soldiers...
 S(2, (t, lt) => hill21(t, lt, { angle: 'wide', count: .2 }), { cam: Z(900, 560, 1.15, 1.0, 6.5), nocut: 1, nodust: 1 }),
 S(3, (t, lt) => army21(t, lt, { fire: 2.6 }), { off: 1.6, cam: Z(960, 700, 1.0, 1.1, 3.4), nocut: 1, nodust: 1 }),
 // 4 Those soldiers are not foreigners.  5 They are Japanese.
 S(4, (t, lt) => army21(t, lt, { angle: 'close' }), { cam: Z(900, 480, 1.0, 1.12, 3.6), nocut: 1, nodust: 1 }),
 // 6 They were sent by Japan's own government.
 S(6, (t, lt) => `<rect width="1920" height="1080" fill="#1a1010"/>` + flag21(360, 220, 1.6, t) + seal21(1340, 540, 1.5, t), { cam: Z(960, 540, 1.0, 1.08, 2.5), cap: "SENT BY JAPAN'S OWN GOVERNMENT", capAt: .2, nocut: 1, nodust: 1 }),
 // 7 For seven hundred years, the samurai ruled Japan.  8 In less than ten, Japan wiped them out.
 S(7, (t, lt) => mapJ21(t, lt, { red: .1, big: .4, big2: 3.6 }), { cam: Z(960, 540, 1.0, 1.06, 6), nocut: 1, nodust: 1 }),
 // 9 So why would a country destroy its own warriors?
 S(9, (t, lt) => hill21(t, lt, { angle: 'group' }) + `<rect width="1920" height="1080" fill="#000" opacity=".55"/>` + label20(960, 560, 'WHY DESTROY ITS OWN WARRIORS?', W20(lt, .3), { fs: 72 }), { cam: Z(960, 540, 1.05, 1.0, 3), nocut: 1, nodust: 1 }),
 // 10 The answer is not the guns.
 S(10, notGuns21, { cam: Z(960, 560, 1.0, 1.06, 2), nocut: 1, nodust: 1 }),
 // 11 And by the end, you'll meet the man who gave the order, and find out what he really was.
 S(11, (t, lt) => office21(t, lt, {}), { cam: Z(960, 600, 1.0, 1.18, 4.4), cap: 'WHO GAVE THE ORDER?', capAt: 2.4, nocut: 1, nodust: 1 }),
 // 12 To understand how it ended, we have to go back to the very beginning.  13 To a time when the samurai were nobody.
 S(12, (t, lt) => mapJ21(t, lt, { red: 99 }), { cam: Z(1000, 500, 1.0, 1.35, 3.4), nocut: 1, nodust: 1 }),
 S(13, dawnField21, { cam: Z(1020, 560, 1.15, 1.0, 3.2), tag: 'JAPAN · AROUND 1000 AD', nocut: 1, nodust: 1 }),
]);
SHOTS.push({ at: DUR - 3.0, idx: 99, scene: (t, lt) => hill21(t, 9, { angle: 'wide' }) + titleCard(lt, 'JAPAN vs SAMURAI', 'WHY JAPAN DESTROYED ITS OWN WARRIORS'), o: { cam: () => [960, 540, 1.0], nocut: 1, nodust: 1 } });
