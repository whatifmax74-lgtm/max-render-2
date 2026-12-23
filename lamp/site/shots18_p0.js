// EP18 p0 cold open: Mansa Musa rides into Cairo with gold -> gives it away -> gold loses value -> he borrows money
const SHOTS = build([
 // 0 July 1324. -- Cairo SKY shot at sunrise, caravan on the horizon
 S(0, (t, lt) => cairo18(t, lt, { tod: 'dawn' }), { cam: (lt) => [lerp(900, 1000, E(lt / 2.2)), lerp(500, 600, E(lt / 2.2)), lerp(1.0, 1.12, E(lt / 2.2))], tag: 'CAIRO · JULY 1324', nocut: 1, nodust: 1 }),
 // 1 Mansa Musa, the king of Mali, rides up to the gates of Cairo
 S(1, (t, lt) => gate18(t, lt) + rider18('musa', lerp(1700, 1240, E(lt / 2.6)), 1060, .95, t, { flip: true, walk: t, ro: { expr: 'smile' } }), { cam: Z(1120, 640, 1.05, 1.15, 2.6), name: ['MANSA MUSA', 'KING OF MALI'], nocut: 1 }),
 S(1, CU((t, lt) => gate18(t, lt), 'musa', { x: 1160, y: 1720, s: 2.3, expr: 'smile', flip: true, rim: 'right', rimColor: '#ffe2a0' }), { off: 2.7, cam: Z(1120, 520, 1.0, 1.08, 2.4), nocut: 1 }),
 // 2 more gold than this city has ever seen
 S(2, goldPour18, { cam: (lt) => [lerp(960, 1040, E(lt / 3.6)), lerp(520, 600, E(lt / 3.6)), lerp(1.0, 1.18, E(lt / 3.6))], nocut: 1, nodust: 1 }),
 // 3 thousands of servants, dressed in silk
 S(3, arrive18, { cam: Z(960, 700, 1.0, 1.1, 3.4), cap: 'THOUSANDS OF SERVANTS IN SILK', capAt: .4, nocut: 1 }),
 // 4 camels loaded with gold dust
 S(4, camels18, { cam: Z(980, 760, 1.15, 1.25, 2.6), cap: 'CAMELS LOADED WITH GOLD', capAt: .3, nocut: 1 }),
 // 5 he gives it away: officials, merchants, the poor
 S(5, give18, { cam: Z(860, 760, 1.3, 1.42, 2.2), nocut: 1 }),
 S(5, catch18, { off: 2.1, cam: Z(960, 560, 1.0, 1.08, 1.9), nocut: 1 }),
 // 6 the richest man who ever lived
 S(6, (t, lt) => musaCU18(t, lt), { cam: Z(1100, 520, 1.0, 1.12, 3.5), cap: 'THE RICHEST MAN WHO EVER LIVED?', capAt: .5, nocut: 1, nodust: 1 }),
 // 7 gold worth less when he left
 S(7, scale18, { cam: Z(960, 560, 1.0, 1.06, 3.8), cap: 'GOLD LOST VALUE IN CAIRO', capAt: 2.0, nocut: 1 }),
 // 8 the richest man had to borrow money
 S(8, chest18, { cam: Z(860, 760, 1.0, 1.12, 2.4), nocut: 1 }),
 S(8, loan18, { off: 2.4, cam: Z(960, 700, 1.0, 1.08, 2.5), cap: 'HE HAD TO BORROW MONEY', capAt: .5, nocut: 1 }),
]);
SHOTS.push({ at: DUR - 3.25, idx: 99, scene: (t, lt) => cairo18(t, 9, { tod: 'dusk', caravan: false }) + titleCard(lt, 'MANSA MUSA', 'THE RICHEST MAN WHO EVER LIVED'), o: { cam: () => [960, 540, 1.05], nocut: 1 } });
