// EP21 v4 DEMO 4: real images most of the time (no host, no word text); host appears only on Ziro-style explainer cards,
// where every key word becomes an ICON that pops exactly when it is spoken. Text only for numbers/dates.
(function () {
const M = { nocut: 1, nodust: 1 }, cam = () => ({ cam: () => [960, 540, 1.0], ...M });
const V = fn => (t, lt) => defs4() + fn(t, lt);
const F = (src, o) => V((t, lt) => full4(t, lt, src, o));
const C = (items, o) => V((t, lt) => card7(t, lt, items, o));
const num = (txt, x, y, col, at) => (t, lt) => P4(t, at, `<text text-anchor="middle" font-family="${BF}" font-size="96" fill="${col || '#2a2018'}">${txt}</text>`, x, y, 1);
const sh = (t, at) => t >= at && t < at + 1.8 ? 'shock' : '';
const SH = [
 S(0, V((t, lt) => black4(t) + type4(lt, .2, 'SEPTEMBER 24, 1877', 960, 500, 64) + type4(lt, 1.4, 'SHIROYAMA · JAPAN', 960, 580, 34, '#c9b48a')), cam()),
 S(1, F('shiroyama.jpg', { fx: .5, fy: .35, z0: 1.05, z1: 1.3, d: 2.2, cap: 'BATTLE OF SHIROYAMA · PRINT, 1877' }), cam()),
 S(1, F('saigo_shiroyama.jpg', { fx: .3, fy: .5, z0: 1.2, z1: 1.35, pan: .3, d: 2.2, cap: 'THE LAST CHARGE · PRINT, 1877' }), { off: 2.0, ...cam() }),
 S(2, F('beato_satsuma.jpg', { fx: .55, fy: .45, z0: 1.1, z1: 1.25, d: 2.3, cap: 'SATSUMA SAMURAI · REAL PHOTO, 1860s' }), cam()),
 // explainer: 500 vs 30,000 -> samurai icons, then a wall of soldiers, rifles, cannons (host shocked)
 S(3, C([['500', 7, 'samurai', 760, 470, .7], ['500', 7.2, 'samurai', 880, 470, .7], ['500', 7.4, 'samurai', 820, 590, .7],
   ...[...Array(24)].map((_, i) => ['30', 10 + i * .05, 'soldier', 1120 + (i % 8) * 90, 330 + Math.floor(i / 8) * 150, .45]),
   ['rifles', 12, 'rifle', 1300, 820, .7], ['cannons', 13, 'cannon', 1600, 860, .7]],
   { extra: (t, lt) => num('500', 820, 300, PINK, WT('500', 7))(t, lt) + num('30,000', 1440, 230, BLUE4, WT('30', 10))(t, lt), expr: t => sh(t, WT('30', 10)) }), cam()),
 S(4, F('kagoshima.jpg', { fx: .8, fy: .5, z0: 1.6, z1: 1.75, d: 2.1, cap: 'GOVERNMENT TROOPS · PRINT, 1877' }), cam()),
 S(5, F('shiroyama.jpg', { fx: .2, fy: .4, z0: 1.8, z1: 2.0, d: 1.6 }), cam()),
 // explainer: sent by their own government -> flag, then the imperial seal, host shocked
 S(6, C([['they', 18, 'flag', 900, 480, 1], ['government', 19, 'seal5', 1350, 480, 1.2]], { expr: t => sh(t, WT('government', 19)) }), cam()),
 S(7, F('heiji_warriors.jpg', { fx: .3, fy: .5, z0: 1.15, z1: 1.3, pan: .4, d: 3.2, cap: 'SAMURAI · HEIJI SCROLL, 1200s' }), cam()),
 S(8, V((t, lt) => stage4(t, lt, 'jpn', { red: -9, dim: .85, grey: .6 }) + `<rect x="0" y="760" width="1920" height="320" fill="${PAPER}" opacity=".93"/>` + tl4(lt, { a: 1150, b: 1900, y: 880, ticks: [[1185, '', -1], [1877, '', -1]], bars: [[1185, 1868, '#c0392b', -9, 1], [1868, 1877, '#111', .2, .8]] })), cam()),
 S(9, F('stillfried.jpg', { fx: .5, fy: .3, z0: 1.3, z1: 1.45, d: 3.2, cap: 'SAMURAI · REAL PHOTO, 1870s' }), cam()),
 // explainer: not the guns -> rifle, crossed out
 S(10, C([['guns', 30, 'rifle', 1150, 520, 1.2], ['guns', 30.4, 'X', 1150, 520, 1.3]]), cam()),
 S(11, V((t, lt) => black4(t) + frame4(t, lt, 'okubo.jpg', { w: 640, h: 880, kb: .1, kbd: 4.4, dark: .3 + .05 * Math.sin(t * 2), cap: 'THE MAN WHO GAVE THE ORDER' }) + lab4(lt, 1.6, '?', 960, 580, { bold: 1, fs: 240, col: '#e8c56a' })), cam()),
 S(12, F('heiji_fire.jpg', { fx: .2, fy: .5, z0: 1.05, z1: 1.1, pan: .6, d: 3.4, cap: 'HEIJI SCROLL · 1200s' }), cam()),
 S(13, F('ban_crowd.jpg', { fx: .5, fy: .5, z0: 1.1, z1: 1.25, d: 2.3, cap: 'BAN DAINAGON SCROLL · 1100s' }), cam()),
 S(14, F('heiji_warriors.jpg', { fx: .7, fy: .5, z0: 1.3, z1: 1.4, d: 2.2 }), cam()),
 S(14, V((t, lt) => black4(t) + `<g opacity="${clamp(lt / .4)}"><text x="960" y="490" text-anchor="middle" font-family="Georgia,serif" font-weight="bold" font-size="104" fill="#f2ead8" letter-spacing="4">WHY JAPAN DESTROYED</text><text x="960" y="610" text-anchor="middle" font-family="Georgia,serif" font-weight="bold" font-size="104" fill="${PINK}" letter-spacing="4">ITS OWN SAMURAI</text><rect x="660" y="650" width="600" height="4" fill="#e8c56a"/></g>`), { off: 2.22, ...cam() }),
 S(15, F('kyoto_screen.jpg', { fx: .3, fy: .5, z0: 1.2, z1: 1.35, pan: .4, d: 2.8, cap: 'KYOTO · PAINTED SCREEN, 1500s' }), cam()),
 S(15, V((t, lt) => stage4(t, lt, 'jpn', { calls: [[135.77, 35.01, .3, 'HEIAN-KYO', 'TODAY: KYOTO']] }) + yr4('~1000 AD')), { off: 2.8, cam: Z(1060, 600, 1.2, 1.5, 2.6), ...M }),
 S(16, F('genji_court.jpg', { fx: .8, fy: .55, z0: 1.15, z1: 1.3, d: 2.6, cap: 'THE IMPERIAL COURT · GENJI SCROLL, 1100s' }), cam()),
 S(16, F('genji.jpg', { fx: .5, fy: .4, z0: 1.1, z1: 1.25, d: 2.3, cap: 'COURT POETRY · 1100s' }), { off: 2.6, ...cam() }),
 // explainer: black teeth + sleeve colours, as pictures
 S(16, C([['teeth', 58, 'teeth', 1050, 480, 1.4], ['sleeves', 61, 'sleeve', 1500, 500, 1.3]], { expr: t => sh(t, WT('teeth', 58)) }), { off: 4.9, ...cam() }),
 S(17, V((t, lt) => stage4(t, lt, 'jpn', { pins: [['KYOTO', 135.77, 35.01, 0]], icons: [['farm', 133, 34.3, .2, .5], ['farm', 131, 32.7, .4, .5], ['farm', 137.5, 36.3, .6, .5], ['farm', 139.8, 37.5, .8, .5], ['farm', 140.6, 39.6, 1.0, .5]], links: [[133, 34.3, 135.77, 35.01, .4], [131, 32.7, 135.77, 35.01, .6], [137.5, 36.3, 135.77, 35.01, .8], [139.8, 37.5, 135.77, 35.01, 1.0], [140.6, 39.6, 135.77, 35.01, 1.2]] })), cam()),
 S(18, F('genji_yokobue.jpg', { fx: .45, fy: .4, z0: 1.6, z1: 1.75, d: 2.4 }), cam()),
 S(19, F('farmers_yard_c.jpg', { fx: .5, fy: .5, z0: 1.05, z1: 1.2, d: 1.7, bw: 1, cap: 'RURAL JAPAN · PHOTO, 1890s' }), cam()),
 S(19, F('bandits.jpg', { fx: .3, fy: .5, z0: 1.2, z1: 1.35, d: 1.6, cap: 'BANDITS · WOODBLOCK PRINT' }), { off: 1.7, ...cam() }),
 // explainer: no police, no army
 S(20, C([['police', 72, 'badge', 950, 480, 1.1], ['police', 72.4, 'X', 950, 480, 1.1], ['army', 74, 'soldier', 1400, 480, 1.1], ['army', 74.3, 'X', 1400, 480, 1.1]]), cam()),
 S(21, F('bandits.jpg', { fx: .7, fy: .5, z0: 1.3, z1: 1.5, d: 1.9 }), cam()),
 S(22, F('beato_people_c.jpg', { fx: .5, fy: .5, z0: 1.05, z1: 1.2, d: 2.4, cap: 'VILLAGERS · PHOTO, 1860s' }), cam()),
 // explainer: ride / shoot / fight -> horse, bow, sword pop on the words
 S(23, C([['horse', 82, 'horse', 900, 520, 1], ['bow', 83, 'bow', 1250, 500, 1], ['sword', 84, 'sword', 1600, 500, 1]]), cam()),
 S(24, V((t, lt) => `<rect width="1920" height="1080" fill="#0b0a09"/>` + frame4(t, lt, 'stillfried.jpg', { w: 760, h: 860, x: 500, y: 500, kb: .06, cap: 'GUARDING THE LAND' }) + frame4(t, lt, 'genji_yokobue.jpg', { w: 760, h: 860, x: 1420, y: 500, at: .5, kb: .06, cap: 'WRITING POETRY' })), cam()),
 S(24, F('heiji_warriors.jpg', { fx: .3, fy: .5, z0: 1.05, z1: 1.2, pan: .5, d: 2.3 }), { off: 2.3, ...cam() }),
];
window.SHOTS = build(SH);
})();
