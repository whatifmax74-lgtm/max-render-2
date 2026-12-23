// EP22 p0 cold open: 1721 ship in the fjords -> Hans Egede + family -> cut off 300 years -> 450 years of Vikings -> ruins, empty churches -> where did they go? -> last record + Denmark -> back to Erik the Red
const nat22 = (t, lt) => map15(t, lt, { r: 'nat', lines: [{ pts: [P22.berg, P22.rey, P22.brat], at: .2, c: '#ffd040', dash: '26 18' }], pins: [['NORWAY', P22.berg[0], P22.berg[1], .2, 0, 0, 34], ['ICELAND', P22.rey[0], P22.rey[1], .3, 0, 0, 34], ['GREENLAND', P22.brat[0], P22.brat[1], .4, 0, 0, 38]] });
const grl22 = (t, lt) => map15(t, lt, { r: 'grl', glow: [{ lon: P22.brat[0], lat: P22.brat[1], r: 70, at: .2, seed: 2 }, { lon: P22.west[0], lat: P22.west[1], r: 55, at: .6, seed: 5 }], lab: [['985 – 1450', -30, 68.6, 1.0, 80]], pins: [['EASTERN SETTLEMENT', P22.brat[0], P22.brat[1], .3, 140, 70, 32], ['WESTERN SETTLEMENT', P22.west[0], P22.west[1], .7, -60, -10, 32]] });
const SHOTS = build([
 // 0 July 1721.
 S(0, (t, lt) => fjord22(t, lt, { angle: 'wide' }), { cam: Z(940, 560, 1.0, 1.12, 2.6), tag: 'GREENLAND · JULY 1721', nocut: 1, nodust: 1 }),
 // 1 A priest sails into the fjords of Greenland, looking for the lost Vikings of Greenland.
 S(1, (t, lt) => fjord22(t, lt, { angle: 'sail' }), { cam: Z(800, 600, 1.0, 1.15, 5.6), cap: 'LOOKING FOR THE LOST VIKINGS', capAt: 2.4, nocut: 1, nodust: 1 }),
 // 2 His name is Hans Egede.
 S(2, (t, lt) => fjord22(t, lt, { angle: 'bow' }), { cam: Z(1100, 500, 1.0, 1.1, 2.3), cap: 'HANS EGEDE', capAt: .2, nocut: 1, nodust: 1 }),
 // 3 He has brought his wife and four children, and his ship is called the Hope.
 S(3, (t, lt) => fjord22(t, lt, { angle: 'deck' }), { cam: Z(960, 620, 1.0, 1.08, 2.6), nocut: 1, nodust: 1 }),
 S(3, (t, lt) => fjord22(t, lt, { angle: 'stern' }), { off: 2.5, cam: Z(1200, 760, 1.15, 1.3, 2.0), cap: 'THE HOPE', capAt: .2, nocut: 1, nodust: 1 }),
 // 4 He is sure they are still out there.
 S(4, (t, lt) => fjord22(t, lt, { angle: 'bow', sky: 'grey' }), { cam: Z(1160, 460, 1.05, 1.22, 2.1), nocut: 1, nodust: 1 }),
 // 5 Christian families, cut off from Europe for three hundred years, waiting to be found.
 S(5, nat22, { cam: Z(980, 560, 1.0, 1.08, 5.2), cap: 'CUT OFF FOR 300 YEARS', capAt: 2.0, nocut: 1, nodust: 1 }),
 // 6 For more than four hundred and fifty years, Vikings lived here.
 S(6, grl22, { cam: Z(880, 600, 1.0, 1.1, 4.1), nocut: 1, nodust: 1 }),
 // 7 They built farms, churches, and even a cathedral, on the edge of the known world.
 S(7, (t, lt) => farm22(t, lt, {}), { cam: Z(960, 700, 1.0, 1.06, 2.7), nocut: 1, nodust: 1 }),
 S(7, (t, lt) => farm22(t, lt, { cathedral: 1 }), { off: 2.7, cam: Z(1240, 640, 1.3, 1.45, 2.7), nocut: 1, nodust: 1 }),
 // 8 He searches the coast for months.
 S(8, (t, lt) => fjord22(t, lt, { angle: 'search', sky: 'grey' }), { cam: Z(1040, 760, 1.1, 1.0, 2.3), nocut: 1, nodust: 1 }),
 // 9 He finds stone ruins.
 S(9, (t, lt) => ruin22(t, lt, { angle: 'wide' }), { cam: Z(1180, 680, 1.0, 1.12, 1.6), nocut: 1, nodust: 1 }),
 // 10 Empty churches.
 S(10, (t, lt) => ruin22(t, lt, { angle: 'inside' }), { cam: Z(960, 600, 1.08, 1.0, 1.3), nocut: 1, nodust: 1 }),
 // 11 But not one Viking.
 S(11, (t, lt) => ruin22(t, lt, { angle: 'alone' }), { cam: Z(760, 760, 1.0, 1.2, 1.9), cap: 'NOT ONE VIKING', capAt: .3, nocut: 1, nodust: 1 }),
 // 12 So where did they go?
 S(12, (t, lt) => ruin22(t, lt, { angle: 'wide', dim: .55 }) + label20(960, 560, 'WHERE DID THEY GO?', W20(lt, .1), { fs: 80 }), { cam: Z(960, 540, 1.05, 1.0, 1.2), nocut: 1, nodust: 1 }),
 // 13 Thousands of people don't just disappear.
 S(13, (t, lt) => farm22(t, lt, { fade: 1, sky: 'grey' }), { cam: Z(900, 760, 1.0, 1.1, 2.7), nocut: 1, nodust: 1 }),
 // 14 And by the end ... the very last thing we know about them, and why ... Greenland belongs to Denmark today.
 S(14, letter22, { cam: Z(960, 560, 1.0, 1.12, 4.2), cap: 'THE LAST THING WE KNOW', capAt: 1.4, nocut: 1, nodust: 1 }),
 S(14, dkMap22, { off: 4.4, cam: Z(1100, 560, 1.0, 1.06, 4.2), nocut: 1, nodust: 1 }),
 // 15 To understand how they vanished, we have to go back to the man who brought them here.
 S(15, (t, lt) => map15(t, lt, { r: 'nat', arrows: [{ from: P22.rey, to: P22.brat, at: .6 }], pins: [['ICELAND', P22.rey[0], P22.rey[1], .2, 0, 0, 34], ['GREENLAND', P22.brat[0], P22.brat[1], .3, 0, 0, 38]], lab: [['982 AD', -33, 69, 1.4, 70]] }), { cam: Z(760, 560, 1.0, 1.18, 4.3), nocut: 1, nodust: 1 }),
 // 16 A man so violent that two countries threw him out.
 S(16, erik22, { cam: Z(520, 560, 1.0, 1.15, 3.6), tag: 'ERIK THE RED', nocut: 1, nodust: 1 }),
]);
SHOTS.push({ at: DUR - 3.0, idx: 99, scene: (t, lt) => ruin22(t, 9, { angle: 'wide', dim: .2 }) + titleCard(lt, 'GREENLAND VIKINGS', 'THE ENTIRE HISTORY'), o: { cam: () => [960, 540, 1.0], nocut: 1, nodust: 1 } });
