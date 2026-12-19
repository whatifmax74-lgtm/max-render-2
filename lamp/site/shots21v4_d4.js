// EP21 v4 DEMO (cold open + start of chapter 1). One picture per phrase, build-up inside a held frame, real images in frames.
(function () {
const M = { nocut: 1, nodust: 1 };
const V = fn => (t, lt) => defs4() + fn(t, lt);
const D = (i) => CUE[i + 1] - CUE[i];     // sentence length
const host = (t, x, y, o) => host4(t, x || 230, y || 700, 1.55, o);
const SH = [
 // 0 September 24th, 1877.
 S(0, V((t, lt) => black4(t) + type4(lt, .2, 'SEPTEMBER 24, 1877', 960, 500, 64) + type4(lt, 1.4, 'SHIROYAMA HILL · KAGOSHIMA · JAPAN', 960, 580, 34, '#c9b48a')), { cam: Z(960, 540, 1.0, 1.04, 3), ...M }),
 // 1 The last samurai army ... charge down a hill.  (+ breath)
 S(1, V((t, lt) => black4(t) + frame4(t, lt, 'shiroyama.jpg', { w: 1500, h: 860, y: 500, kb: .22, kbd: 7, cap: 'THE BATTLE OF SHIROYAMA, 1877 · WOODBLOCK PRINT' })), { cam: Z(960, 540, 1.0, 1.06, 7), ...M }),
 // 2 About five hundred of them.
 S(2, V((t, lt) => black4(t) + frame4(t, lt, 'beato_satsuma.jpg', { w: 1100, h: 760, x: 760, kb: .12, cap: 'SATSUMA SAMURAI · REAL PHOTO, 1860s' }) + tag4(lt, .8, '~500 SAMURAI', 1560, 420, PINK, 44)), { cam: Z(900, 520, 1.0, 1.05, 3), ...M }),
 // 3 Below them wait thirty thousand soldiers with rifles and cannons. (+ breath)
 S(3, V((t, lt) => paper4(t) + lab4(lt, .1, '500', 420, 250, { bold: 1, fs: 80, col: PINK }) + [0, 1, 2, 3, 4].map(i => ico4(lt, .1 + i * .1, 'samurai', 300 + (i % 3) * 120, 420 + Math.floor(i / 3) * 170, .9)).join('') +
   lab4(lt, 1.2, 'vs', 760, 480, { bold: 1, fs: 70 }) + lab4(lt, 1.6, '30,000', 1340, 200, { bold: 1, fs: 90, col: BLUE4 }) +
   [...Array(60)].map((_, i) => ico4(lt, 1.6 + i * .045, 'soldier', 960 + (i % 12) * 66, 300 + Math.floor(i / 12) * 120, .55)).join('') +
   ico4(lt, 4.2, 'cannon', 1180, 930, .9) + ico4(lt, 4.5, 'cannon', 1480, 930, .9) + lab4(lt, 3.6, 'modern rifles + cannons', 1340, 1030, { fs: 40 }) + host(t, 160, 760, { expr: lt > 2 ? 'shock' : 'neutral' })), { cam: Z(960, 540, 1.0, 1.04, 7), ...M }),
 // 4 Those soldiers are not foreigners.
 S(4, V((t, lt) => paper4(t) + [...Array(5)].map((_, i) => ico4(lt, 0, 'soldier', 760 + i * 120, 520, 1.1)).join('') + lab4(lt, .4, 'foreigners?', 1000, 300, { fs: 64 }) + ico4(lt, 1.2, 'X', 1000, 280, 1.4) + host(t, 300, 740, { q: 1 })), { cam: Z(960, 540, 1.0, 1.03, 2), ...M }),
 // 5 They are Japanese.
 S(5, V((t, lt) => paper4(t) + [...Array(5)].map((_, i) => ico4(lt, -1, 'soldier', 760 + i * 120, 520, 1.1)).join('') + ico4(lt, .1, 'flag', 980, 300, 1.3) + lab4(lt, .4, 'JAPANESE', 1000, 760, { bold: 1, fs: 64, col: PINK }) + host(t, 300, 740, { expr: 'shock' })), { cam: Z(960, 540, 1.0, 1.04, 1.5), ...M }),
 // 6 They were sent by Japan's own government. (+ breath)
 S(6, V((t, lt) => black4(t) + frame4(t, lt, 'kagoshima.jpg', { w: 1500, h: 776, y: 500, kb: .14, pan: 1, kbd: 5, cap: 'GOVERNMENT FORCES VS THE SATSUMA REBELS · PRINT, 1877' }) + P4(lt, 1.2, seal21(0, 0, .6, t), 1700, 200)), { cam: Z(960, 540, 1.0, 1.05, 5), ...M }),
 // 7 For seven hundred years, the samurai ruled Japan.
 S(7, V((t, lt) => stage4(t, lt, 'jpn', { red: .1, dim: .9 }) + `<rect x="0" y="760" width="1920" height="320" fill="${PAPER}" opacity=".93"/>` + tl4(lt, { a: 1150, b: 1900, y: 880, ticks: [[1185, 'samurai rule', .3], [1877, '', .3]], bars: [[1185, 1868, '#c0392b', .5, 2.2]] }) + lab4(lt, 1.2, '~700 YEARS', 900, 820, { bold: 1, fs: 44, col: PINK }) + yr4('1185 – 1877')), { cam: Z(960, 540, 1.0, 1.03, 3), ...M }),
 // 8 In less than ten, Japan wiped them out. (+ breath)
 S(8, V((t, lt) => stage4(t, lt, 'jpn', { red: -9, dim: .9, grey: .6 }) + `<rect x="0" y="760" width="1920" height="320" fill="${PAPER}" opacity=".93"/>` + tl4(lt, { a: 1150, b: 1900, y: 880, ticks: [[1185, '', -1], [1877, '', .2]], bars: [[1185, 1868, '#c0392b', -9, 1], [1868, 1877, '#111', .3, 1]] }) + tag4(lt, .9, 'LESS THAN 10 YEARS', 1520, 760, '#111', 36) + ico4(lt, 1.6, 'X', 960, 400, 2.4)), { cam: Z(960, 540, 1.0, 1.04, 4), ...M }),
 // 9 So why would a country destroy its own warriors?
 S(9, V((t, lt) => paper4(t) + lab4(lt, .2, 'Why destroy your own warriors?', 1060, 430, { fs: 70 }) + ico4(lt, .9, 'samurai', 1060, 640, 1.4) + host(t, 300, 740, { q: 1, expr: 'shock' })), { cam: Z(960, 540, 1.0, 1.04, 3), ...M }),
 // 10 The answer is not the guns.
 S(10, V((t, lt) => paper4(t) + ico4(lt, 0, 'rifle', 1000, 520, 1.8) + ico4(lt, .6, 'X', 1000, 520, 2.2) + lab4(lt, .3, 'not the guns', 1000, 820, { fs: 60 }) + host(t, 300, 740, { point: 1 })), { cam: Z(960, 540, 1.0, 1.03, 2), ...M }),
 // 11 ...meet the man who gave the order, and find out what he really was. (+ breath)
 S(11, V((t, lt) => black4(t) + frame4(t, lt, 'okubo.jpg', { w: 620, h: 860, x: 960, kb: .08, dark: .32 + .05 * Math.sin(t * 2), cap: 'THE MAN WHO GAVE THE ORDER' }) + lab4(lt, 2.2, '?', 960, 560, { bold: 1, fs: 220, col: '#e8c56a' })), { cam: Z(960, 520, 1.0, 1.08, 7), ...M }),
 // 12 To understand how it ended, we have to go back to the very beginning.
 S(12, V((t, lt) => paper4(t) + tl4(lt, { a: 950, b: 1900, y: 560, ticks: [[1000, 'the beginning', 1.8], [1877, 'the end', 0]], bars: [[1000, 1877, '#c0392b', -9, 1]], rewind: .4 }) + host(t, 200, 760, {})), { cam: Z(960, 540, 1.0, 1.03, 3), ...M }),
 // 13 To a time when the samurai were nobody.
 S(13, V((t, lt) => paper4(t) + ico4(lt, .1, 'samurai', 1000, 520, 1.6) + lab4(lt, .7, 'nobody', 1000, 760, { fs: 64, col: PINK }) + host(t, 300, 740, { expr: 'smirk' })), { cam: Z(960, 540, 1.0, 1.04, 2), ...M }),
 // 14 In 23 minutes. -> title (+ breath)
 S(14, V((t, lt) => black4(t) + `<g opacity="${clamp(lt / .4)}"><text x="960" y="490" text-anchor="middle" font-family="Georgia,serif" font-weight="bold" font-size="104" fill="#f2ead8" letter-spacing="4">WHY JAPAN DESTROYED</text><text x="960" y="610" text-anchor="middle" font-family="Georgia,serif" font-weight="bold" font-size="104" fill="${PINK}" letter-spacing="4">ITS OWN SAMURAI</text><rect x="660" y="650" width="600" height="4" fill="#e8c56a"/></g>`), { cam: Z(960, 540, 1.0, 1.05, 5), ...M }),
 // 15 A thousand years ago, Japan was run from one beautiful city: Heian-kyo, today's Kyoto.
 S(15, V((t, lt) => stage4(t, lt, 'jpn', { pins: [['HEIAN-KYO', 135.77, 35.01, 1.6]], calls: [[135.77, 35.01, 3.2, "TODAY'S KYOTO", 'CAPITAL FROM 794']] }) + yr4('~1000 AD')), { cam: Z(1060, 600, 1.0, 1.5, 5), ...M }),
 // 16 The emperor lived there, surrounded by nobles who wrote poems, painted their teeth black, and judged each other by the color of their sleeves. (+ breath)
 S(16, V((t, lt) => paper4(t) + ico4(lt, .1, 'crown', 960, 200, 1.1) + lab4(lt, .4, 'the emperor', 960, 350, { fs: 44 }) +
   frame4(t, lt, 'genji.jpg', { w: 440, h: 410, x: 420, y: 600, at: 2.2, kb: .05, cap: 'POEMS · 1100s' }) + lab4(lt, 2.4, 'poems', 420, 400, { fs: 46, col: PINK }) +
   ico4(lt, 4.0, 'teeth', 960, 620, 1.5) + lab4(lt, 4.2, 'black teeth = beautiful', 960, 760, { fs: 40 }) +
   ico4(lt, 6.0, 'sleeve', 1480, 600, 1.4) + lab4(lt, 6.2, 'sleeve colours = rank', 1480, 760, { fs: 40 }) + host(t, 1780, 700, { expr: 'smirk' })), { cam: Z(960, 540, 1.0, 1.03, 9), ...M }),
 // 17 These nobles owned huge farms all over Japan.
 S(17, V((t, lt) => stage4(t, lt, 'jpn', { pins: [['KYOTO', 135.77, 35.01, 0]], icons: [['farm', 133, 34.3, .3, .55], ['farm', 131, 32.7, .5, .55], ['farm', 137.5, 36.3, .7, .55], ['farm', 139.8, 37.5, .9, .55], ['farm', 140.6, 39.6, 1.1, .55], ['farm', 132.5, 35, 1.3, .5]], links: [[133, 34.3, 135.77, 35.01, .5], [131, 32.7, 135.77, 35.01, .7], [137.5, 36.3, 135.77, 35.01, .9], [139.8, 37.5, 135.77, 35.01, 1.1], [140.6, 39.6, 135.77, 35.01, 1.3]] }) + yr4('~1000 AD')), { cam: Z(960, 540, 1.0, 1.04, 3.5), ...M }),
 // 18 But they almost never left the capital.
 S(18, V((t, lt) => paper4(t) + `<rect x="700" y="300" width="520" height="420" rx="20" fill="none" stroke="#2a2018" stroke-width="8" stroke-dasharray="20 14"/>` + lab4(lt, 0, 'KYOTO', 960, 280, { bold: 1, fs: 44 }) + J21('noble', 960, 700, 1.0, { blink: t, expr: 'smile' }) + lab4(lt, .8, 'stay inside', 960, 790, { fs: 46, col: PINK }) + host(t, 300, 740, {})), { cam: Z(960, 540, 1.0, 1.03, 2.5), ...M }),
 // 19 Travel was dirty, and the countryside was dangerous. (+ breath)
 S(19, V((t, lt) => paper4(t) + ico4(lt, .1, 'road', 640, 520, 1.6) + lab4(lt, .4, 'dirty', 640, 720, { fs: 56 }) + ico4(lt, 1.4, 'mask', 1280, 500, 1.7) + lab4(lt, 1.6, 'dangerous', 1280, 720, { fs: 56, col: PINK }) + host(t, 200, 760, { expr: 'shock' })), { cam: Z(960, 540, 1.0, 1.04, 5), ...M }),
 // 20 Out in the provinces, there was no police and almost no army.
 S(20, V((t, lt) => stage4(t, lt, 'jpn', { grey: 0, pins: [['KYOTO', 135.77, 35.01, 0]], icons: [['badge', 139.5, 37.5, .6, .9], ['X', 139.5, 37.5, 1.2, .8], ['soldier', 131.5, 33, 1.8, .9], ['X', 131.5, 33, 2.3, .8]] }) + tag4(lt, .2, 'THE PROVINCES', 960, 140, '#111', 40)), { cam: Z(960, 540, 1.0, 1.03, 3.5), ...M }),
 // 21 Bandits raided villages.
 S(21, V((t, lt) => paper4(t) + ico4(lt, 0, 'house', 760, 560, 1.5) + ico4(lt, 0, 'house', 1000, 600, 1.2) + ico4(lt, .5, 'fire', 760, 470, 1.3, t) + ico4(lt, .7, 'fire', 1000, 520, 1.1, t) + J21('bandit', 1360, 800, .85, { katana: 1, kAng: -50, expr: 'angry', blink: t }) + lab4(lt, .3, 'bandits', 1360, 300, { fs: 54, col: PINK })), { cam: Z(960, 540, 1.0, 1.04, 2), ...M }),
 // 22 Neighbors fought over land and water. (+ breath)
 S(22, V((t, lt) => paper4(t) + ico4(lt, 0, 'farm', 960, 640, 2) + ico4(lt, .3, 'drop', 960, 380, 1.2) + J21('farmer', 600, 840, .85, { expr: 'angry', pose: 'point', blink: t }) + J21('farmerB', 1320, 840, .85, { flip: 1, expr: 'angry', pose: 'point', blink: t }) + lab4(lt, .2, 'land', 960, 820, { fs: 48 }) + lab4(lt, .5, 'water', 960, 270, { fs: 48, col: BLUE4 })), { cam: Z(960, 540, 1.0, 1.04, 4.5), ...M }),
 // 23 So the landowners hired men who could ride a horse, shoot a bow, and use a sword.
 S(23, V((t, lt) => paper4(t) + frame4(t, lt, 'samurai_sword.jpg', { w: 560, h: 700, x: 480, y: 500, kb: .06, cap: 'REAL SAMURAI · PHOTO, c.1860' }) +
   ico4(lt, 1.6, 'horse', 1000, 470, 1.0) + ico4(lt, 2.2, 'check', 1000, 650, .7) + ico4(lt, 2.6, 'bow', 1330, 440, 1.0) + ico4(lt, 3.2, 'check', 1330, 650, .7) + ico4(lt, 3.8, 'sword', 1640, 440, 1.0) + ico4(lt, 4.3, 'check', 1640, 650, .7) +
   lab4(lt, 1.7, 'ride', 1000, 760, { fs: 44 }) + lab4(lt, 2.7, 'shoot', 1330, 760, { fs: 44 }) + lab4(lt, 3.9, 'fight', 1640, 760, { fs: 44 }) + lab4(lt, .4, 'HIRED', 1320, 230, { bold: 1, fs: 60, col: PINK })), { cam: Z(960, 540, 1.0, 1.03, 5.5), ...M }),
 // 24 Men who would guard the land while the nobles wrote poetry. (+ breath)
 S(24, V((t, lt) => paper4(t) + `<line x1="960" y1="160" x2="960" y2="940" stroke="#2a2018" stroke-width="6" stroke-dasharray="18 12"/>` + ico4(lt, 0, 'farm', 480, 700, 1.6) + J21('guard21', 480, 800, .85, { blink: t }) + lab4(lt, .2, 'guarding the land', 480, 300, { fs: 50 }) +
   J21('noble', 1440, 800, .85, { blink: t, expr: 'smile' }) + ico4(lt, 1.6, 'scroll', 1600, 560, .9) + lab4(lt, 1.8, 'writing poems', 1440, 300, { fs: 50, col: PINK }) + host(t, 960, 700, { expr: 'smirk' })), { cam: Z(960, 540, 1.0, 1.04, 6), ...M }),
];
window.SHOTS = build(SH);
})();
