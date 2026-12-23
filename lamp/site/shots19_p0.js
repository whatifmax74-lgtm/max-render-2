// EP19 p0 cold open: Suleiman in the kafes, 1687 -> soldiers at the door -> death or the throne -> what is the worst punishment?
const SHOTS = build([
 // 0 November 1687. -- Topkapi SKY at night over the Bosphorus
 S(0, (t, lt) => topkapi19(t, lt, { window: 1 }), { cam: (lt) => [lerp(900, 640, E(lt / 2.6)), lerp(560, 520, E(lt / 2.6)), lerp(1.0, 1.35, E(lt / 2.6))], tag: 'TOPKAPI PALACE · ISTANBUL · 1687', nocut: 1, nodust: 1 }),
 // 1 A prince named Suleiman ... one of the worst punishments in history
 S(1, window19, { cam: Z(960, 560, 1.0, 1.25, 2.6), nocut: 1, nodust: 1 }),
 S(1, (t, lt) => cage19(t, lt, { expr: 'sad', light: 0 }), { off: 2.5, cam: Z(820, 640, 1.25, 1.4, 2.6), name: ['SULEIMAN', 'OTTOMAN PRINCE'], cap: 'ONE OF THE WORST PUNISHMENTS IN HISTORY', capAt: .2, nocut: 1 }),
 // 2 locked inside the same few rooms for 36 years
 S(2, (t, lt) => cage19(t, lt, { expr: 'tired' }), { cam: Z(960, 540, 1.0, 1.06, 2.2), nocut: 1 }),
 S(2, NUM((t, lt) => cage19(t, lt, { expr: 'tired' }), 36, 'YEARS IN THE SAME FEW ROOMS', true), { off: 2.0, cam: () => [960, 540, 1.04], nocut: 1 }),
 // 3 tonight, he hears soldiers at the door
 S(3, (t, lt) => door19(t, lt, { glow: 1 }), { cam: Z(960, 760, 1.0, 1.3, 2.8), nocut: 1 }),
 // 4 He is sure they've come to kill him.
 S(4, CU((t, lt) => cage19(t, lt, { who: false, light: 1 }), 'sul', { x: 940, y: 1640, s: 2.2, expr: 'shock', rim: 'left', rimColor: '#ffb060' }), { cam: Z(940, 520, 1.0, 1.1, 2.0), nocut: 1, nodust: 1 }),
 // 5 when a crowd of armed men came to that door, it meant one of two things
 S(5, corridor19, { cam: Z(960, 600, 1.0, 1.12, 6), nocut: 1 }),
 // 6 Either you were about to die.
 S(6, (t, lt) => cushion19(t, lt, 'death'), { cam: Z(960, 700, 1.05, 1.16, 1.8), nocut: 1, nodust: 1 }),
 // 7 Or you were about to become the most powerful man on Earth.
 S(7, (t, lt) => cushion19(t, lt, 'crown'), { cam: Z(960, 640, 1.05, 1.18, 3.8), nocut: 1, nodust: 1 }),
 // 8 Suleiman had done nothing wrong.
 S(8, (t, lt) => cage19(t, lt, { expr: 'sad', px: 820, ps: 1.0 }), { cam: Z(820, 660, 1.3, 1.45, 2.4), nocut: 1 }),
 // 9 His only crime was being born.
 S(9, cradle19, { cam: Z(960, 760, 1.0, 1.2, 2.4), cap: 'HIS ONLY CRIME: BEING BORN', capAt: .5, nocut: 1 }),
 // 10 So what is the worst punishment in history?
 S(10, (t, lt) => cage19(t, lt, { who: false, light: 0 }), { cam: (lt) => [lerp(1400, 1640, E(lt / 3)), lerp(620, 560, E(lt / 3)), lerp(1.2, 1.9, E(lt / 3))], cap: 'WHAT IS THE WORST PUNISHMENT IN HISTORY?', capAt: .3, nocut: 1 }),
 // 11 Is it the most painful one?
 S(11, keel19, { cam: Z(960, 520, 1.0, 1.1, 1.6), cap: 'THE MOST PAINFUL?', capAt: .1, nocut: 1, nodust: 1 }),
 // 12 The longest one?
 S(12, boats19, { cam: Z(960, 640, 1.0, 1.08, 1.3), cap: 'THE LONGEST?', capAt: .1, nocut: 1 }),
 // 13 Or the one that tries to wipe you out of history itself?
 S(13, arch19, { cam: Z(960, 360, 1.15, 1.35, 3.4), cap: 'ERASED FROM HISTORY?', capAt: 1.0, nocut: 1 }),
 // 14 Tonight, we count down six real punishments ...
 S(14, montage19, { cam: Z(960, 540, 1.0, 1.04, 5.5), nocut: 1, nodust: 1 }),
 // 15 what was waiting on the other side of Suleiman's door
 S(15, (t, lt) => door19(t, lt, { light: .9, glow: 1 }), { cam: Z(960, 600, 1.15, 1.4, 4.2), nocut: 1 }),
 // 16 And why the men who lived through number one often said they would rather have died.
 S(16, CU((t, lt) => cage19(t, lt, { who: false, light: 0, dark: .25 }), 'sul', { x: 980, y: 1660, s: 2.3, expr: 'sad', rim: 'right', rimColor: '#c8d4ff' }), { cam: Z(980, 520, 1.0, 1.12, 4.5), nocut: 1, nodust: 1 }),
]);
SHOTS.push({ at: DUR - 3.1, idx: 99, scene: (t, lt) => topkapi19(t, 9, {}) + titleCard(lt, 'THE 6 WORST', 'PUNISHMENTS IN HISTORY'), o: { cam: () => [960, 540, 1.05], nocut: 1 } });
