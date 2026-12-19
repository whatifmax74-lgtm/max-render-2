// EP21 v4 DEMO 2 on the ORIGINAL audio: real period images full-screen, a new visual every 2-3 s, labels/icons only as overlays.
(function () {
const M = { nocut: 1, nodust: 1 };
const V = fn => (t, lt) => defs4() + fn(t, lt);
const F = (src, o) => V((t, lt) => full4(t, lt, src, o));
const FO = (src, o, ov) => V((t, lt) => full4(t, lt, src, o) + ov(t, lt));
const cam = (d) => ({ cam: () => [960, 540, 1.0], ...M });
const host = (t, x, y, o) => host4(t, x || 230, y || 700, 1.4, o);
const SH = [
 S(0, V((t, lt) => black4(t) + type4(lt, .2, 'SEPTEMBER 24, 1877', 960, 500, 64) + type4(lt, 1.4, 'SHIROYAMA HILL · KAGOSHIMA · JAPAN', 960, 580, 34, '#c9b48a')), cam()),
 S(1, F('shiroyama.jpg', { fx: .5, fy: .35, z0: 1.05, z1: 1.3, d: 2.2, cap: 'BATTLE OF SHIROYAMA · PRINT, 1877' }), cam()),
 S(1, F('saigo_shiroyama.jpg', { fx: .3, fy: .5, z0: 1.2, z1: 1.35, pan: .3, d: 2.2, cap: 'THE LAST CHARGE · PRINT, 1877' }), { off: 2.0, ...cam() }),
 S(2, FO('beato_satsuma.jpg', { fx: .55, fy: .45, z0: 1.1, z1: 1.25, d: 2.3, cap: 'SATSUMA SAMURAI · REAL PHOTO, 1860s' }, (t, lt) => tag4(lt, .5, '~500 SAMURAI', 1500, 200, PINK, 50)), cam()),
 S(3, FO('kagoshima.jpg', { fx: .3, fy: .5, z0: 1.15, z1: 1.3, pan: .3, d: 2.4, cap: 'GOVERNMENT TROOPS · PRINT, 1877' }, (t, lt) => tag4(lt, .6, '30,000 SOLDIERS', 1450, 200, BLUE4, 50)), cam()),
 S(3, V((t, lt) => paper4(t) + lab4(lt, 0, '500', 420, 250, { bold: 1, fs: 90, col: PINK }) + [0, 1, 2, 3, 4].map(i => ico4(lt, -1, 'samurai', 300 + (i % 3) * 120, 430 + Math.floor(i / 3) * 170, .9)).join('') +
   lab4(lt, 0, 'vs', 760, 480, { bold: 1, fs: 70 }) + lab4(lt, 0, '30,000', 1340, 200, { bold: 1, fs: 100, col: BLUE4 }) + [...Array(60)].map((_, i) => ico4(lt, i * .02, 'soldier', 960 + (i % 12) * 66, 300 + Math.floor(i / 12) * 120, .55)).join('') +
   ico4(lt, 1.2, 'cannon', 1260, 950, .8) + ico4(lt, 1.4, 'cannon', 1560, 950, .8)), { off: 2.4, ...cam() }),
 S(4, FO('kagoshima.jpg', { fx: .8, fy: .5, z0: 1.6, z1: 1.75, d: 2.1 }, (t, lt) => lab4(lt, .3, 'foreigners?', 960, 200, { fs: 80, col: '#fff', stroke: '#000', sw: 10 }) + ico4(lt, 1.1, 'X', 960, 175, 1.6)), cam()),
 S(5, FO('shiroyama.jpg', { fx: .2, fy: .4, z0: 1.8, z1: 2.0, d: 1.6 }, (t, lt) => tag4(lt, .2, 'JAPANESE', 960, 900, PINK, 64)), cam()),
 S(6, V((t, lt) => paper4(t) + P4(lt, 0, seal21(0, 0, .9, t), 960, 420) + lab4(lt, .4, "Japan's own government", 960, 780, { fs: 64 }) + host(t, 260, 700, { expr: 'shock' })), cam()),
 S(7, FO('heiji_warriors.jpg', { fx: .3, fy: .5, z0: 1.15, z1: 1.3, pan: .4, d: 3.2, cap: 'SAMURAI · HEIJI SCROLL, 1200s' }, (t, lt) => `<rect x="0" y="0" width="1920" height="160" fill="#000" opacity=".6"/>` + lab4(lt, .4, '~700 YEARS OF SAMURAI RULE', 960, 105, { bold: 1, fs: 56, col: '#f2ead8' })), cam()),
 S(8, V((t, lt) => stage4(t, lt, 'jpn', { red: -9, dim: .85, grey: .4 }) + `<rect x="0" y="760" width="1920" height="320" fill="${PAPER}" opacity=".93"/>` + tl4(lt, { a: 1150, b: 1900, y: 880, ticks: [[1185, '', -1], [1877, '', -1]], bars: [[1185, 1868, '#c0392b', -9, 1], [1868, 1877, '#111', .2, .8]] }) + tag4(lt, .6, 'WIPED OUT IN < 10 YEARS', 1300, 700, '#111', 40)), cam()),
 S(9, FO('stillfried.jpg', { fx: .5, fy: .3, z0: 1.3, z1: 1.45, d: 3.2, bw: 0, cap: 'SAMURAI · REAL PHOTO, 1870s' }, (t, lt) => lab4(lt, .5, 'Why destroy your own warriors?', 960, 140, { fs: 66, col: '#fff', stroke: '#000', sw: 10 })), cam()),
 S(10, V((t, lt) => paper4(t) + ico4(lt, 0, 'rifle', 960, 520, 1.8) + ico4(lt, .5, 'X', 960, 520, 2.2) + lab4(lt, .2, 'not the guns', 960, 830, { fs: 66 }) + host(t, 300, 700, { point: 1 })), cam()),
 S(11, V((t, lt) => black4(t) + frame4(t, lt, 'okubo.jpg', { w: 640, h: 880, kb: .1, kbd: 4.4, dark: .3 + .05 * Math.sin(t * 2), cap: 'THE MAN WHO GAVE THE ORDER' }) + lab4(lt, 1.6, '?', 960, 580, { bold: 1, fs: 240, col: '#e8c56a' })), cam()),
 S(12, FO('heiji_fire.jpg', { fx: .2, fy: .5, z0: 1.05, z1: 1.1, pan: .6, d: 3.4, cap: 'HEIJI SCROLL · 1200s' }, (t, lt) => `<rect x="0" y="0" width="1920" height="170" fill="#000" opacity=".55"/>` + lab4(lt, .2, '1877  ◀◀  ~1000 AD', 960, 110, { bold: 1, fs: 60, col: '#f2ead8' })), cam()),
 S(13, FO('ban_crowd.jpg', { fx: .5, fy: .5, z0: 1.1, z1: 1.25, d: 2.3, cap: 'BAN DAINAGON SCROLL · 1100s' }, (t, lt) => tag4(lt, .5, 'SAMURAI = NOBODY', 960, 160, '#111', 48)), cam()),
 S(14, V((t, lt) => paper4(t) + lab4(lt, .1, 'the whole story', 960, 420, { fs: 70 }) + lab4(lt, .4, '23 minutes', 960, 560, { bold: 1, fs: 90, col: PINK }) + host(t, 300, 700, { expr: 'smirk' })), cam()),
 S(14, V((t, lt) => black4(t) + `<g opacity="${clamp(lt / .4)}"><text x="960" y="490" text-anchor="middle" font-family="Georgia,serif" font-weight="bold" font-size="104" fill="#f2ead8" letter-spacing="4">WHY JAPAN DESTROYED</text><text x="960" y="610" text-anchor="middle" font-family="Georgia,serif" font-weight="bold" font-size="104" fill="${PINK}" letter-spacing="4">ITS OWN SAMURAI</text><rect x="660" y="650" width="600" height="4" fill="#e8c56a"/></g>`), { off: 2.22, ...cam() }),
 S(15, F('kyoto_screen.jpg', { fx: .3, fy: .5, z0: 1.2, z1: 1.35, pan: .4, d: 2.8, cap: 'KYOTO · PAINTED SCREEN, 1500s' }), cam()),
 S(15, V((t, lt) => stage4(t, lt, 'jpn', { calls: [[135.77, 35.01, .3, 'HEIAN-KYO = KYOTO', 'CAPITAL FROM 794']] }) + yr4('~1000 AD')), { off: 2.8, cam: Z(1060, 600, 1.2, 1.5, 2.6), ...M }),
 S(16, FO('genji_court.jpg', { fx: .8, fy: .55, z0: 1.15, z1: 1.3, d: 2.6, cap: 'THE IMPERIAL COURT · GENJI SCROLL, 1100s' }, (t, lt) => ico4(lt, .4, 'crown', 160, 160, .8)), cam()),
 S(16, FO('genji.jpg', { fx: .5, fy: .4, z0: 1.1, z1: 1.25, d: 2.3, cap: 'COURT POETRY · 1100s' }, (t, lt) => tag4(lt, .2, 'POEMS', 960, 160, PINK, 54)), { off: 2.6, ...cam() }),
 S(16, V((t, lt) => paper4(t) + ico4(lt, 0, 'teeth', 960, 480, 2) + lab4(lt, .2, 'black teeth = beautiful', 960, 720, { fs: 60 }) + host(t, 300, 700, { expr: 'shock' })), { off: 4.9, ...cam() }),
 S(16, FO('genji_yokobue.jpg', { fx: .55, fy: .55, z0: 1.3, z1: 1.45, d: 2.4, cap: 'COURT ROBES · GENJI SCROLL' }, (t, lt) => tag4(lt, .3, 'SLEEVE COLOUR = RANK', 960, 160, '#111', 44)), { off: 7.2, ...cam() }),
 S(17, V((t, lt) => stage4(t, lt, 'jpn', { pins: [['KYOTO', 135.77, 35.01, 0]], icons: [['farm', 133, 34.3, .2, .5], ['farm', 131, 32.7, .4, .5], ['farm', 137.5, 36.3, .6, .5], ['farm', 139.8, 37.5, .8, .5], ['farm', 140.6, 39.6, 1.0, .5]], links: [[133, 34.3, 135.77, 35.01, .4], [131, 32.7, 135.77, 35.01, .6], [137.5, 36.3, 135.77, 35.01, .8], [139.8, 37.5, 135.77, 35.01, 1.0], [140.6, 39.6, 135.77, 35.01, 1.2]] }) + tag4(lt, .3, 'THEIR FARMS', 960, 130, '#111', 44)), cam()),
 S(18, FO('genji_yokobue.jpg', { fx: .45, fy: .4, z0: 1.6, z1: 1.75, d: 2.4 }, (t, lt) => tag4(lt, .3, 'RARELY LEFT KYOTO', 960, 160, PINK, 48)), cam()),
 S(19, FO('farmers_yard_c.jpg', { fx: .5, fy: .5, z0: 1.05, z1: 1.2, d: 1.7, bw: 1, cap: 'RURAL JAPAN · PHOTO, 1890s' }, (t, lt) => tag4(lt, .3, 'DIRTY', 1600, 180, '#111', 50)), cam()),
 S(19, FO('bandits.jpg', { fx: .3, fy: .5, z0: 1.2, z1: 1.35, d: 1.6 }, (t, lt) => tag4(lt, .2, 'DANGEROUS', 1600, 180, PINK, 50)), { off: 1.7, ...cam() }),
 S(20, FO('farmers_yard_c.jpg', { fx: .4, fy: .5, z0: 1.15, z1: 1.25, d: 2, bw: 1, cap: 'THE PROVINCES · PHOTO, 1890s' }, (t, lt) => ico4(lt, .5, 'badge', 1500, 300, .9) + ico4(lt, .9, 'X', 1500, 300, .9) + lab4(lt, .5, 'no police', 1500, 450, { fs: 50, col: '#fff', stroke: '#000' })), cam()),
 S(20, FO('beato_people_c.jpg', { fx: .3, fy: .5, z0: 1.3, z1: 1.4, d: 2 }, (t, lt) => ico4(lt, .1, 'soldier', 1500, 300, .9) + ico4(lt, .5, 'X', 1500, 300, .9) + lab4(lt, .1, 'no army', 1500, 460, { fs: 50, col: '#fff', stroke: '#000' })), { off: 2.0, ...cam() }),
 S(21, FO('bandits.jpg', { fx: .7, fy: .5, z0: 1.3, z1: 1.5, d: 1.9, cap: 'BANDITS · WOODBLOCK PRINT' }, (t, lt) => ico4(lt, .3, 'fire', 1700, 200, 1.1, t)), cam()),
 S(22, FO('beato_people_c.jpg', { fx: .5, fy: .5, z0: 1.05, z1: 1.2, d: 2.4, cap: 'VILLAGERS · PHOTO, 1860s' }, (t, lt) => ico4(lt, .2, 'farm', 1650, 260, .8) + ico4(lt, .8, 'drop', 1800, 220, .7) + lab4(lt, .2, 'land & water', 1700, 400, { fs: 46, col: '#fff', stroke: '#000' })), cam()),
 S(23, FO('ban_horses.jpg', { fx: .4, fy: .5, z0: 1.15, z1: 1.3, pan: .3, d: 2, cap: 'MOUNTED WARRIORS · SCROLL, 1100s' }, (t, lt) => ico4(lt, .2, 'horse', 1700, 260, .8) + ico4(lt, .7, 'check', 1700, 400, .6)), cam()),
 S(23, FO('ban_horses.jpg', { fx: .8, fy: .5, z0: 1.6, z1: 1.75, d: 1.9 }, (t, lt) => ico4(lt, .1, 'bow', 1700, 260, .8) + ico4(lt, .6, 'check', 1700, 400, .6)), { off: 2.0, ...cam() }),
 S(23, FO('samurai_sword.jpg', { fx: .5, fy: .35, z0: 1.15, z1: 1.3, d: 1.7, cap: 'SAMURAI · REAL PHOTO, c.1860' }, (t, lt) => ico4(lt, .1, 'sword', 1700, 260, .8) + ico4(lt, .5, 'check', 1700, 400, .6)), { off: 3.9, ...cam() }),
 S(24, V((t, lt) => `<rect width="1920" height="1080" fill="#0b0a09"/>` + frame4(t, lt, 'stillfried.jpg', { w: 760, h: 860, x: 500, y: 500, kb: .06, cap: 'GUARDING THE LAND' }) + frame4(t, lt, 'genji_yokobue.jpg', { w: 760, h: 860, x: 1420, y: 500, at: .5, kb: .06, cap: 'WRITING POETRY' })), cam()),
 S(24, F('heiji_warriors.jpg', { fx: .3, fy: .5, z0: 1.05, z1: 1.2, pan: .5, d: 2.3 }), { off: 2.3, ...cam() }),
];
window.SHOTS = build(SH);
})();
