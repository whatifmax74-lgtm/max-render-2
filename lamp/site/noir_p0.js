// noir_p0.js - part p0 in the dark archive look. Times come from whisper WORDS (cursor finds phrases in order).
const norm = s => s.toLowerCase().replace(/[^a-z0-9]/g, '');
let CUR = 0;
function w(phrase, d = -0.12) { const ps = phrase.split(' ').map(norm);
  for (let i = CUR; i < WORDS.length; i++) if (ps.every((p, j) => WORDS[i + j] && norm(WORDS[i + j][2]) === p)) { CUR = i + 1; return Math.max(0, WORDS[i][0] + d); }
  console.warn('word not found: ' + phrase); return WORDS[CUR] ? WORDS[CUR][0] : 0; }
const at = k => { const s = CUR; const t = w(k, 0); CUR = s; return t; };
const SC = []; const scene = (t0, name, fn) => SC.push({ t0, name, fn });
const K = (t, x, y, z = 160, rx = 50, rz = 0, d = .9) => ({ t, x, y, z, rx, rz, d });

/* ---- A: the hook ---- */
{ const t0 = 0, tE = at('everyone');
  const items = [{ k: 'photo', src: 'b200.jpg', x: 3200, y: 2300, w: 900, h: 640, rot: -4, seed: 3, tag: 'AI CHIP' }, { k: 'coins', x: 2560, y: 2450, n: 14, t0: .8 }, { k: 'coins', x: 3850, y: 2500, n: 9, t0: 1.2 }, { k: 'text', x: 3200, y: 2000, w: 1600, txt: 'THE MOST WANTED PRODUCT', fs: 90, t0: .6, col: '#fff' }];
  scene(t0, 'wanted', (t, lt) => tableScene(t, items, [K(0, 3200, 2250, 40, 56, -6), K(.1, 3200, 2200, 120, 52, -2, 3)], lt) + label('ANYWHERE', 'TODAY'));
}
scene(w('everyone'), 'crowd', (t, lt) => { let s = gridRoom(); for (let r = 2; r >= 0; r--) for (let k = 0; k < 9; k++) { const x = 140 + k * 210 + r * 60; s += mannequin(x, 1000 - r * 90, .42 - r * .07, '#555', .55 - r * .1, cl(lt - .4) * (x < 960 ? 1 : -1), 'c' + r); } return push(lt, s + spotlight(960, .2 + .08 * Math.abs(Math.sin(lt * 3))) + mannequin(960, 1120, .62, ACC, 1, 0, 'cs'), .03) + nameTag(1350, 200, 'EVERYONE WANTS IT', 'AND THERE IS NOT ENOUGH', lt, .5) + VIG; });
{ const t0 = w('and then'); scene(t0, 'customer', (t, lt) => { const x = 1500 - eOut(lt / 1.4) * 400; return gridRoom() + mannequin(560, 1100, .7, ACC, .8, 1, 'se') + spotlight(x, .3) + mannequin(x, 1090 + Math.abs(Math.sin(lt * 5)) * (lt < 1.4 ? 8 : 0), .9, '#e8892c', 1, -1, 'cu') + nameTag(1320, 520, 'THE BIGGEST CUSTOMER', 'BUYS BILLIONS', lt, .6) + VIG; }); }
{ const t0 = w('billions'); scene(t0, 'billions', (t, lt) => push(lt, gridRoom() + spotlight(1100, .3) + mannequin(1100, 1100, .95, '#e8892c', .9, -1, 'cu'), .02) + bills(lt) + bigTxt(lt, .1, "BILLIONS", "OF DOLLARS' WORTH", ACC) + VIG); }
{ const t0 = w('pay you'), tY = at('yes'), tC = at('crazy');
  const items = [{ k: 'iou', x: 3200, y: 2300, rot: -6, t0: t0 }, { k: 'stamp', x: 3320, y: 2380, text: 'YES', w: 420, h: 200, fs: 130, rot: -12, t0: tY, col: '#2e9e5b' }, { k: 'photo', src: 'h100b.jpg', x: 2500, y: 2500, w: 640, h: 400, rot: 9, seed: 9 }];
  scene(t0, 'iou', (t, lt) => tableScene(t, items, [K(0, 3200, 2300, 60, 55, -4), K(.05, 3200, 2320, 170, 50, -2, 2.5), K(tC - t0, 3050, 2380, 60, 52, 3, 1)], lt) + bigTxt(t, tC, 'CRAZY?', '', '#fff') + VIG);
}
/* ---- B: the reports table ---- */
{ const t0 = w('according'), tN = w('nvidia'), tA = w('did with'), tT = w('tens'), tAd = w('advanced'), t3 = w('364'), tM = w('meta'), t9 = w('90'), tS = w('and right'), tL = w('lowest');
  const items = [
    { k: 'news', x: 2200, y: 2000, rot: -5, head: 'NVIDIA LETS AMAZON PAY IN <span style="white-space:nowrap">364 DAYS</span>', hs: 68 },
    { k: 'circle', x: 2290, y: 1830, w: 420, h: 110, rot: -5, t0: t3 },
    { k: 'photo', src: 'nv_hq.jpg', x: 3200, y: 1700, w: 760, h: 470, rot: 4, seed: 21, cap: 'NVIDIA HQ · SANTA CLARA', tag: 'NVIDIA', tagC: '#5f8f1a' },
    { k: 'glass', x: 2290, y: 1830, r: 190 },
    { k: 'photo', src: 'aws1.jpg', x: 4100, y: 1900, w: 740, h: 490, rot: -3, seed: 22, cap: 'AMAZON DATA CENTER', tag: 'AMAZON', tagC: '#e8892c' },
    { k: 'pin', x: 3200, y: 1520, t0: tA - .2 }, { k: 'pin', x: 4100, y: 1700, t0: tA + .1 }, { k: 'string', pts: [[3200, 1520], [4100, 1700]], t0: tA + .1 },
    { k: 'photo', src: 'h100a.jpg', x: 3500, y: 2450, w: 760, h: 430, rot: -6, seed: 23 },
    { k: 'coins', x: 3000, y: 2350, n: 16, t0: tT }, { k: 'coins', x: 3150, y: 2600, n: 11, t0: tT + .2 }, { k: 'coins', x: 3950, y: 2380, n: 19, t0: tT + .3 },
    { k: 'text', x: 3500, y: 2450, w: 1400, txt: 'TENS OF BILLIONS', fs: 120, col: ACC, t0: tT + .2, hold: 1.8 },
    { k: 'stand', src: 'h100b.jpg', x: 2600, y: 2800, w: 640, h: 380, rot: 4, t0: tAd },
    { k: 'cal', x: 4400, y: 2700, rot: 5, label: 'AMAZON', col: '#e8892c', n0: 0, n: 364, t0: t3 },
    { k: 'photo', src: 'meta_dc.jpg', x: 5150, y: 2200, w: 700, h: 460, rot: 3, seed: 25, cap: 'META DATA CENTER', tag: 'META', tagC: '#4a6fd0' },
    { k: 'pin', x: 4400, y: 2450, t0: tM }, { k: 'pin', x: 5200, y: 2700, t0: tM + .4 }, { k: 'string', pts: [[4400, 2450], [5200, 2700]], t0: tM + .4, col: ACC },
    { k: 'cal', x: 5200, y: 2950, rot: -6, label: 'META', col: '#4a6fd0', n: 90, tin: tM + .3 },
    { k: 'card', x: 3900, y: 3400, w: 1100, h: 640, rot: -2, html: `<div style="font-size:52px;text-align:left;letter-spacing:4px">NVIDIA STOCK</div><div style="font:bold 22px Arial;text-align:left;color:#666;letter-spacing:3px">ILLUSTRATION</div>` },
    { k: 'line', x: 3900, y: 3450, w: 1000, h: 440, rot: -2, t0: tS + .2, pts: [[0, 380], [120, 300], [240, 320], [360, 200], [480, 110], [560, 80], [640, 160], [760, 260], [880, 330], [1000, 400]], dur: 2.2 },
    { k: 'stamp', x: 3950, y: 3420, text: 'LOWEST IN OVER A YEAR', w: 980, h: 170, fs: 66, rot: -8, t0: tL + .25 }];
  scene(t0, 'reports', (t, lt) => tableScene(t, items, [K(0, 2200, 2050, 0, 56, -8), K(.05, 2250, 1950, 170, 52, -4, 2.2), K(tN - t0, 3200, 1720, 200, 50, 2), K(tA - t0, 4100, 1920, 200, 50, -1), K(tT - t0, 3450, 2450, 60, 50, -3),
    K(tAd - t0, 2620, 2700, 120, 50, 4), K(t3 - t0, 4300, 2600, 120, 50, 3), K(tM - t0, 5170, 2500, 60, 50, 1), K(t9 - t0, 5200, 2980, 120, 50, -3, .7), K(tS - t0, 3900, 3420, 130, 50, -2), K(tL - t0, 3900, 3400, 200, 50, -4, .6)], lt) + label('SANTA CLARA', '2026', cl(1 - lt / 3)) + VIG);
}
/* ---- C: why? ---- */
{ const t0 = w('so why'); scene(t0, 'why', (t, lt) => push(lt, gridRoom() + spotlight(960 + Math.sin(lt * .9) * 200, .3) + mannequin(960, 1120, .85, ACC, 1, Math.sin(lt * 1.5) * .8, 'w'), .025) + qmarks(lt) + bigTxt(lt, .3, 'WHY SAY YES?', '', '#fff') + VIG); }
{ const t0 = w('and why are'); scene(t0, 'investors', (t, lt) => push(lt, gridRoom('#4a4a4a') + spotlight(520, .22) + spotlight(1400, .22) + spotlight(960, .34) + [[520, .85], [960, 1], [1400, .85]].map(([x, d], i) => mannequin(x, 1100, .8, RED, d, Math.sin(lt * 2.4 + i * 2) * 1, 'iv')).join(''), .02) + nameTag(1290, 260, 'SMART MONEY', 'SUDDENLY NERVOUS', lt, .5) + ticker(lt, 'NVDA &#9660;  CHIP STOCKS &#9660;  ') + VIG); }
{ const t0 = w('by the end'), a = at('what happened'), b = at('why it'), c = at('apps'), tp = w('apps', .4);
  const items = [{ k: 'note', x: 3000, y: 2300, w: 960, h: 760, rot: -3, title: 'In this video:', lines: [['1. What happened', a], ['2. Why it happened', b], ['3. Your phone apps?', c]] }, { k: 'phone', x: 3850, y: 2350, rot: 8, t0: tp, tin: tp }];
  scene(t0, 'list', (t, lt) => tableScene(t, items, [K(0, 3000, 2080, 160, 52, -3), K(.05, 3000, 2060, 330, 50, -2, 2), K(tp - t0, 3700, 2350, 190, 50, 3)], lt) + VIG);
}
/* ---- D: the gold rush ---- */
{ const t0 = w('starts with'), t18 = w('1848'), tW = w('within'), tD = w('dig'), tMo = w('most of them'), tLo = w('they lost'), sv = at('savings'), ti = at('time'), he = at('health'), tB = w('but one'), tS = w('the people selling'), tBe = w('because'), tE = w('everybody');
  const items = [
    { k: 'photo', src: 'gold3.jpg', x: 2300, y: 2100, w: 820, h: 540, rot: -5, seed: 31, old: 1, cap: 'MOKELUMNE RIVER · 1850' },
    { k: 'text', x: 2300, y: 2100, w: 1400, txt: 'THE GOLD RUSH', fs: 120, col: ACC, t0: t0 + .5 },
    { k: 'photo', src: 'sutter.jpg', x: 3200, y: 1900, w: 700, h: 560, rot: 4, seed: 32, old: 1, cap: "SUTTER'S MILL · 1848" },
    { k: 'text', x: 3200, y: 1900, w: 900, txt: '1848', fs: 200, col: '#fff', t0: t18 + .1 },
    { k: 'photo', src: 'sf1851.jpg', x: 4100, y: 2050, w: 820, h: 550, rot: -3, seed: 33, old: 1, cap: 'SAN FRANCISCO · 1851' },
    { k: 'photo', src: 'ships_sf.jpg', x: 4300, y: 2700, w: 700, h: 500, rot: 6, seed: 34, old: 1, cap: 'SHIPS LEFT BEHIND BY GOLD SEEKERS' },
    { k: 'photo', src: 'panning.jpg', x: 3300, y: 2700, w: 760, h: 520, rot: -6, seed: 35, old: 1, cap: 'PANNING FOR GOLD · 1849' },
    { k: 'photo', src: 'gold1.jpg', x: 2400, y: 2850, w: 720, h: 560, rot: 5, seed: 36, old: 1, cap: 'GOLD MINERS · 1850s' },
    { k: 'note', x: 2500, y: 3700, w: 760, h: 620, rot: 4, title: 'They lost:', lines: [['their savings', sv, sv + .5], ['their time', ti, ti + .4], ['their health', he, he + .4]] },
    { k: 'shovelAd', x: 3500, y: 3650, rot: -4, t0: tB + .3 },
    { k: 'circle', x: 3500, y: 3520, w: 520, h: 280, rot: -4, t0: tS + .2 },
    { k: 'photo', src: 'ingots.jpg', x: 4500, y: 3500, w: 900, h: 260, rot: 3, seed: 37, old: 1, cap: 'GOLD INGOTS · 1850' },
    { k: 'pin', x: 3500, y: 3260, t0: tBe }, { k: 'pin', x: 4500, y: 3400, t0: tBe + .3 }, { k: 'string', pts: [[3500, 3260], [4500, 3400]], t0: tBe + .3, col: ACC }, { k: 'coins', x: 4300, y: 3800, n: 18, t0: tE }, { k: 'coins', x: 4600, y: 3820, n: 12, t0: tE + .2 }];
  scene(t0, 'goldrush', (t, lt) => tableScene(t, items, [K(0, 2300, 2150, 0, 56, -6), K(.05, 2300, 2100, 140, 52, -3, 2), K(t18 - t0, 3200, 1950, 180, 50, 3), K(tW - t0, 4150, 2300, 90, 50, -1, 1.1), K(tD - t0, 3300, 2700, 190, 50, -4),
    K(tMo - t0, 2400, 2850, 200, 50, 4), K(tLo - t0, 2480, 3520, 330, 50, 3), K(tB - t0, 3500, 3650, 120, 50, -3), K(tS - t0, 3500, 3600, 220, 50, -4, .7), K(tBe - t0, 4400, 3500, 170, 50, 2), K(tE - t0, 4000, 3650, 80, 50, -2)], lt) +
    `<div style="position:absolute;inset:0;background:rgba(120,90,40,.10);mix-blend-mode:multiply"></div>` + dust(t) + label('CALIFORNIA', '1848', cl(1 - lt / 4)) + VIG);
}
/* ---- E: the new gold rush ---- */
{ const t0 = w('today'), tB = w('biggest companies'), tR = at('racing'), tC = w('and to build'), tN = w('the company'), tD = w('doesnt need'), tK = w('keep running'), tF = w('shovel seller');
  const items = [
    { k: 'photo', src: 'racks1.jpg', x: 2300, y: 2100, w: 860, h: 570, rot: -4, seed: 41, cap: 'INSIDE AN AI DATA CENTER' },
    { k: 'text', x: 2300, y: 2100, w: 1500, txt: 'THE NEW GOLD RUSH', fs: 110, col: ACC, t0: t0 + .6 },
    { k: 'photo', src: 'msft_dc.jpg', x: 3100, y: 1700, w: 620, h: 340, rot: 3, seed: 42, tag: 'MICROSOFT', tagC: '#2f7fc1', tin: tB },
    { k: 'photo', src: 'goog_dc.jpg', x: 3800, y: 1750, w: 620, h: 350, rot: -4, seed: 43, tag: 'GOOGLE', tagC: '#c0392b', tin: tB + .25 },
    { k: 'photo', src: 'aws2.jpg', x: 3150, y: 2300, w: 620, h: 410, rot: -2, seed: 44, tag: 'AMAZON', tagC: '#e8892c', tin: tB + .5 },
    { k: 'photo', src: 'meta_dc.jpg', x: 3850, y: 2350, w: 620, h: 410, rot: 5, seed: 45, tag: 'META', tagC: '#4a6fd0', tin: tB + .75 },
    { k: 'arrow', x1: 2950, y1: 2700, x2: 4350, y2: 2700, t0: tR },
    { k: 'photo', src: 'b200.jpg', x: 4700, y: 2200, w: 800, h: 570, rot: -5, seed: 46, cap: 'NVIDIA AI CHIP', tag: 'NVIDIA', tagC: '#5f8f1a' },
    { k: 'circle', x: 4700, y: 2200, w: 700, h: 470, rot: -5, t0: tC + .5 },
    { k: 'photo', src: 'jensen.jpg', x: 4500, y: 3050, w: 560, h: 560, rot: 4, seed: 47, cap: 'JENSEN HUANG · NVIDIA CEO', pos: '47% 40%', zoom: 2.4 },
    { k: 'circle', x: 4480, y: 2950, w: 120, h: 150, rot: 4, t0: tN + .5, col: ACC }, { k: 'pin', x: 4500, y: 2800, t0: tN }, { k: 'pin', x: 4700, y: 1960, t0: tN }, { k: 'string', pts: [[4700, 1960], [4500, 2800]], t0: tN + .2 },
    { k: 'card', x: 3400, y: 3200, w: 760, h: 300, rot: -3, html: `<div class="hw" style="font-size:92px;font-family:'Caveat Brush'">win the race?</div>` },
    { k: 'stamp', x: 3400, y: 3200, text: 'NOT NEEDED', w: 620, h: 160, fs: 74, rot: -10, t0: tD + .5 },
    { k: 'card', x: 3450, y: 3650, w: 860, h: 300, rot: 2, html: `<div class="hw" style="font-size:92px;font-family:'Caveat Brush'">everyone keeps running</div>`, t0: tK },
    { k: 'shovelAd', x: 5600, y: 3100, rot: 4, seed: 78 },
    { k: 'arrow', x1: 5050, y1: 2350, x2: 5450, y2: 2800, t0: tF + .2 },
    { k: 'text', x: 5150, y: 2700, w: 1600, txt: 'THE SHOVEL SELLER', fs: 110, col: ACC, t0: tF + .6 }];
  scene(t0, 'ai', (t, lt) => tableScene(t, items, [K(0, 2300, 2150, 0, 56, -5), K(.05, 2300, 2100, 140, 52, -3, 2), K(tB - t0, 3480, 2050, 60, 50, 1), K(tC - t0, 4700, 2200, 170, 50, -3), K(tN - t0, 4500, 3050, 190, 50, 3),
    K(tD - t0, 3400, 3200, 200, 50, -2), K(tK - t0, 3450, 3550, 160, 50, 2), K(tF - t0, 5150, 2650, -60, 52, 0, 1.3)], lt) + label('AI ERA', 'NOW', cl(1 - lt / 3)) + VIG);
}
/* ---- render ---- */
SC.sort((a, b) => a.t0 - b.t0); SC.forEach((s, i) => s.t1 = i + 1 < SC.length ? SC[i + 1].t0 : DUR);
const SHOTS = SC.map(s => ({ t0: s.t0, t1: s.t1, k: s.name }));
async function render(t) {
  let i = SC.length - 1; while (i > 0 && t < SC[i].t0) i--;
  const s = SC[i], st = document.getElementById('stage'); let fl = '';
  for (const c of SC) { const d = t - c.t0; if (c.t0 <= 0) continue;
    if (d > -.12 && d < 0) fl = `<div style="position:absolute;inset:0;background:#000;opacity:${f(1 + d / .12)}"></div>`;
    else if (d >= 0 && d < .4) { const fk = d < .05 ? 1 : d < .09 ? .25 : d < .14 ? .85 : 1 - (d - .14) / .26, sx = 15 + (c.t0 * 37 % 70);
      fl = `<div style="position:absolute;inset:0;background:#000;opacity:${f(cl(1 - d / .06))}"></div><div style="position:absolute;inset:0;mix-blend-mode:screen;opacity:${f(cl(fk))};background:radial-gradient(ellipse 70% 90% at ${f(sx)}% 50%,rgba(255,244,220,1),rgba(255,170,80,.75) 35%,rgba(120,40,0,.25) 65%,rgba(0,0,0,0) 85%)"></div>`; } }
  SCLEN = s.t1 - s.t0; st.innerHTML = s.fn(t, t - s.t0) + fl;
  await Promise.all([...st.querySelectorAll('img')].map(im => im.complete ? 0 : new Promise(r => { im.onload = im.onerror = r; })));
}
window.render = render; window.DUR = DUR;
