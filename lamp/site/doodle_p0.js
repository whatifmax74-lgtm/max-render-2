// doodle_p0.js - part p0 in the doodle explainer look. Scene starts and pops come from whisper word times.
const norm = s => s.toLowerCase().replace(/[^a-z0-9]/g, '');
let CUR = 0;
function w(phrase, d = -0.1) { const ps = phrase.split(' ').map(norm);
  for (let i = CUR; i < WORDS.length; i++) if (ps.every((p, j) => WORDS[i + j] && norm(WORDS[i + j][2]) === p)) { CUR = i + 1; return Math.max(0, WORDS[i][0] + d); }
  console.warn('word not found: ' + phrase); return WORDS[CUR] ? WORDS[CUR][0] : 0; }
const at = k => { const s = CUR; const t = w(k, 0); CUR = s; return t; };
const SC = []; const S = (t0, fn, zoom = .012) => SC.push({ t0, fn, zoom });
const dr = (lt, d, inner, dur = .5) => svg(draw(inner, prog(lt, d, dur)));
const NV = (x, y, s, o = {}) => P(x, y, s, { shirt: GRN, glasses: 1, tag: 'NVIDIA', tagC: GRN, ...o });
const AMZ = (x, y, s, o = {}) => P(x, y, s, { shirt: ORG, tie: '#333', tag: 'AMAZON', tagC: ORG, hair: false, ...o });
const stand = (x, y, s = 1, sign = '', col = YEL, who = '') => `<g transform="translate(${x} ${y}) scale(${s})">${g(`<path d="M-230 -330 V-150 M230 -330 V-150"/><path d="M-290 -330 L-230 -470 L230 -470 L290 -330 Z" fill="${col}"/>`)}<text x="0" y="-375" text-anchor="middle" font-family="Caveat Brush" font-size="72" fill="${INK}">${sign}</text></g>${who}<g transform="translate(${x} ${y}) scale(${s})">${g(`<rect x="-260" y="-150" width="520" height="190" fill="#fff"/>`)}</g>`;

/* ===== hook ===== */
{ const t0 = 0, dW = at('wanted');
  S(t0, (t, lt) => svg(stand(960, 900, 1.45, 'MAX CHIPS', YEL, P(960, 860, 1.05, { t, arm: 'hold', face: 'grin' })) + (lt > .3 ? chip(960, 690, .6 * eBack((lt - .3) / .4), 1 + Math.sin(t * 4) * .5) : '')) + ground(900) +
    T(960, 90, 'THE MOST WANTED<br>PRODUCT ON EARTH', { lt, d: dW, size: 96, font: 'Arial Black', hw: false }) + svg(dr(lt, dW + .3, g('<path d="M1330 300 Q1260 420 1080 640 M1080 640 l10 -50 M1080 640 l50 -12"/>'))));
}
{ const t0 = w('everyone');
  S(t0, (t, lt) => { let s = stand(300, 880, .95, 'MAX CHIPS', YEL, P(300, 850, .7, { t, arm: 'point', face: 'shock' })); const cols = ['#9e9e9e', '#80cbc4', '#ce93d8', '#ffab91', '#90caf9', '#a5d6a7', '#bcaaa4', '#fff59d'];
    for (let k = 0; k < 9; k++) if (lt > .15 + k * .17) s += P(620 + k * 170, 880 - (k % 2) * 10, .5 + (k % 3) * .04, { t, shirt: cols[k % 8], face: k % 3 ? 'happy' : 'grin', arm: k % 4 ? 'idle' : 'up', hood: false });
    return svg(s) + ground(905) + T(1250, 110, 'everyone wants one!', { lt, d: .5, size: 90 }); });
}
{ const t0 = w('and then'), dB = at('biggest') - t0, dS = at('says') - t0;
  S(t0, (t, lt) => { const x = 1750 - eOut(lt / 1.4) * 600; return svg(stand(450, 880, 1.05, 'MAX CHIPS', YEL, P(450, 850, .75, { t, face: lt > dS ? 'shock' : 'happy', arm: 'hold' })) + AMZ(x, 900, 1.05, { t, run: lt < 1.4 ? lt * 9 : null, face: 'smirk', arm: lt > dS ? 'point' : 'idle', flip: 1, tag: lt > dB ? 'BIG CUSTOMER' : '', tagC: INK })) + ground(905); });
}
{ const t0 = w('ill take'), dB = at('billions') - t0;
  S(t0, (t, lt) => { let s = AMZ(560, 920, 1.05, { t, arm: 'up', face: 'grin', tag: '' }); for (let k = 0; k < 14; k++) { const d = dB + k * .08; if (lt > d) s += bill(1050 + (k % 5) * 150, 930 - Math.floor(k / 5) * 70 - (1 - eOut((lt - d) / .3)) * 300, 1.1, (k * 37) % 20 - 10); }
    return svg(s) + bubble(760, 150, 760, 200, 620, 470) + T(1140, 180, `"I'll take <b style="color:#2e7d32">BILLIONS</b><br>of dollars' worth!"`, { lt, d: .1, size: 70, w: 760 }); });
}
{ const t0 = w('ill pay'), dN = at('next') - t0;
  S(t0, (t, lt) => svg(AMZ(560, 920, 1.05, { t, arm: 'give', face: 'smirk', tag: '' })) + dr(lt, .1, g(`<rect x="840" y="560" width="300" height="200" fill="#fff8d6" transform="rotate(-6 990 660)"/>`)) +
    T(990, 590, 'IOU', { lt, d: .3, size: 120, w: 300, rot: -6 }) + svg(lt > dN ? cal(1450, 520, .9, 'NEXT YEAR', '2027') : '') + T(990, 120, '"...I\'ll pay you NEXT YEAR."', { lt, d: .2, size: 82 }));
}
{ const t0 = w('and you'), dY = at('yes') - t0;
  S(t0, (t, lt) => svg(P(800, 920, 1.15, { t, arm: lt > dY ? 'thumb' : 'idle', face: lt > dY ? 'grin' : 'happy' }) + AMZ(1500, 920, .9, { t, face: 'grin', arm: 'up', tag: '' })) + T(800, 140, 'YES!', { lt, d: dY, size: 200, col: '#2e7d32', font: 'Arial Black', hw: false, w: 700 }));
}
{ const t0 = w('that sounds'), dC = at('crazy') - t0;
  S(t0, (t, lt) => svg(P(960, 940, 1.2, { t, face: 'shock', arm: 'up' }) + (lt > dC ? g(`<path d="M960 ${f(-470 + 940)} m-160 0 a160 60 0 1 0 320 0 a160 60 0 1 0 -320 0" stroke="${RED}" stroke-width="6" transform="rotate(${f(lt * 120)} 960 470)"/>`) : '')) + T(960, 60, 'CRAZY?!', { lt, d: dC, size: 170, col: RED, font: 'Arial Black', hw: false }), .03);
}
/* ===== the report ===== */
{ const t0 = w('but according'), dN = at('nvidia') - t0, dF = at('famous') - t0, dA = at('amazon') - t0;
  S(t0, (t, lt) => { const card = `<div style="position:absolute;left:260px;top:150px;width:900px;height:560px;background:#fff;box-shadow:0 14px 40px rgba(0,0,0,.16);padding:44px 54px;box-sizing:border-box;font-family:Georgia,serif;transform:rotate(-1.5deg);opacity:${f(cl(lt / .2))}">
      <div style="font:bold 24px Arial;letter-spacing:3px;color:#888">NEWS REPORTS · SUMMARY</div><div style="font-size:54px;font-weight:bold;margin:20px 0 22px;line-height:1.15">${HL('NVIDIA', GRN + '88', prog(lt, dN, .5))} made a special deal with ${HL('AMAZON', ORG + '99', prog(lt, dA, .5))}</div>
      <div style="font-size:34px;line-height:1.5;color:#444">The world's most famous chip company reportedly gave its biggest customer a very unusual way to pay.</div></div>`;
    return card + svg(P(1530, 930, .95, { t, arm: 'pointL', face: lt > dF ? 'shock' : 'happy' })) + T(700, 770, "the world's most famous chip company", { lt, d: dF, size: 60, w: 1000, col: '#555' }); });
}
{ const t0 = w('tens'), dA = at('advanced') - t0;
  S(t0, (t, lt) => { let s = NV(380, 930, .9, { t, arm: 'give', face: 'grin' }) + AMZ(1600, 930, .9, { t, arm: 'hold', face: 'grin', flip: 1 });
    for (let k = 0; k < 15; k++) { const d = .2 + k * .13; if (lt > d) s += box(720 + (k % 5) * 125, 880 - Math.floor(k / 5) * 108 - (1 - eOut((lt - d) / .3)) * 200, .62); }
    return svg(s) + T(960, 70, 'TENS OF BILLIONS', { lt, d: .1, size: 110, col: '#2e7d32', font: 'Arial Black', hw: false }) + T(960, 210, 'of the most advanced AI chips', { lt, d: dA, size: 64 }); });
}
{ const t0 = w('and up'), d3 = at('364') - t0;
  S(t0, (t, lt) => { const n = lt < d3 ? 0 : Math.round(364 * eOut((lt - d3) / 1.3)); return svg(cal(760, 560, 1.15, 'AMAZON', n, ORG) + P(1450, 940, 1, { t, face: lt > d3 + .8 ? 'shock' : 'happy', arm: 'pointL' })) + T(760, 900, 'days to pay', { lt, d: d3 + .3, size: 90, w: 600 }); });
}
{ const t0 = w('meta'), d9 = at('90') - t0;
  S(t0, (t, lt) => svg(cal(560, 520, .85, 'AMAZON', 364, ORG) + (lt > d9 - .2 ? cal(1360, 520, .85 * eBack((lt - d9 + .2) / .4), 'META', 90, BLU) : '')) +
    T(560, 860, 'Amazon', { size: 70, w: 500 }) + T(1360, 860, 'Meta: "only" 90', { lt, d: d9, size: 70, w: 600, col: BLU }) + T(960, 70, 'SAME CHIPS. VERY DIFFERENT DEAL.', { lt, d: d9 + .8, size: 70, font: 'Arial Black', hw: false }));
}
{ const t0 = w('and right'), dF = at('fell') - t0, dL = at('lowest') - t0;
  const pts = [[300, 760], [420, 640], [540, 680], [660, 520], [780, 430], [900, 380], [1020, 470], [1140, 560], [1260, 660], [1380, 760], [1480, 830]];
  S(t0, (t, lt) => { const n = cl((lt - .2) / Math.max(.5, dL - .2 + .3)) * (pts.length - 1); let d = `M${pts[0]}`; for (let i = 1; i <= Math.floor(n); i++) d += ` L${pts[i]}`; const i0 = Math.floor(n); if (i0 < pts.length - 1) { const a = pts[i0], b = pts[i0 + 1], k = n - i0; d += ` L${f(a[0] + (b[0] - a[0]) * k)} ${f(a[1] + (b[1] - a[1]) * k)}`; }
    return svg(g('<path d="M240 300 V880 H1560"/>') + g(`<path d="${d}" stroke="${n > 5 ? RED : '#2e7d32'}" stroke-width="12"/>`) + P(1720, 940, .8, { t, face: lt > dF ? 'worried' : 'happy', arm: lt > dF ? 'scratch' : 'idle', sweat: lt > dL })) +
      T(560, 120, 'NVIDIA STOCK', { size: 70, font: 'Arial Black', hw: false, w: 700 }) + T(1100, 860, 'lowest in over a year', { lt, d: dL + .3, size: 80, col: RED, w: 900, rot: -4 }); });
}
/* ===== questions ===== */
{ const t0 = w('so why');
  S(t0, (t, lt) => svg(P(960, 940, 1.15, { t, arm: 'scratch', face: 'worried' })) + [[650, 260, .4], [1260, 220, .7], [1350, 480, 1], [560, 520, 1.3]].map(([x, y, d]) => T(x, y, '?', { lt, d, size: 150, w: 200, col: YEL, font: 'Arial Black', hw: false, style: '-webkit-text-stroke:4px #1b1b1b' })).join('') + T(960, 60, 'Why say YES?', { lt, d: .2, size: 100 }), .02);
}
{ const t0 = w('and why are'), dN = at('nervous') - t0;
  S(t0, (t, lt) => svg([620, 960, 1300].map((x, i) => P(x, 930, .85, { t, glasses: 1, shirt: ['#90caf9', '#cfd8dc', '#b39ddb'][i], hood: false, face: lt > dN ? 'worried' : 'flat', sweat: lt > dN + i * .2, arm: i === 1 ? 'scratch' : 'idle' })).join('')) + T(960, 80, 'smart money... <span style="color:#e2574c">nervous</span>', { lt, d: .3, size: 96 }));
}
{ const t0 = w('by the end'), a = at('what happened') - t0, b = at('why it') - t0, c = at('apps') - t0;
  S(t0, (t, lt) => { const item = (txt, d, y) => lt < d ? '' : `<div class="hw" style="position:absolute;left:420px;top:${y}px;font-size:76px;clip-path:inset(0 ${f((1 - cl((lt - d) / .4)) * 100)}% 0 0)">${txt}</div>`;
    return `<div style="position:absolute;left:330px;top:150px;width:860px;height:760px;background:#fff7c2;background-image:repeating-linear-gradient(#fff7c2 0 86px,#a9c4e6 86px 89px);box-shadow:0 12px 30px rgba(0,0,0,.15);transform:rotate(-2deg)"></div>` +
      T(760, 190, 'In this video:', { size: 84, col: '#1d3d7a', w: 800 }) + item('1. What happened', a, 360) + item('2. Why it happened', b, 480) + item('3. Your phone apps?!', c, 600) + svg(lt > c ? phone(1500, 560, 1.2, lt, c) : P(1550, 940, .9, { t, arm: 'pointL' })); });
}
/* ===== gold rush ===== */
{ const t0 = w('and it all');
  S(t0, (t, lt) => svg([...Array(10)].map((_, k) => { const a = k * .63 + lt * .5, r = 300 + (k % 3) * 60; return lt > .2 + k * .05 ? `<path d="M${f(960 + Math.cos(a) * r)} ${f(560 + Math.sin(a) * r * .5)} l0 -26 l8 18 l18 8 l-18 8 l-8 18 l-8 -18 l-18 -8 l18 -8 z" fill="${YEL}"/>` : ''; }).join('') + dr(lt, .1, g(`<path d="M860 560 Q880 470 960 480 Q1060 470 1070 550 Q1060 640 960 630 Q870 640 860 560 Z" fill="${YEL}"/>`))) + T(960, 760, 'THE GOLD RUSH', { lt, d: .5, size: 130, font: 'Arial Black', hw: false, style: `color:${YEL};-webkit-text-stroke:5px #1b1b1b` }), .03);
}
{ const t0 = w('in 1848'), dG = at('gold') - t0, dC = at('california') - t0;
  S(t0, (t, lt) => svg(g(`<path d="M-20 820 Q480 760 960 820 T1940 800 L1940 1100 L-20 1100 Z" fill="#a9d4f5"/>`) + P(900, 860, .9, { t, hat: '#8d6e63', shirt: '#bcaaa4', hood: false, arm: 'hold', face: lt > dG ? 'shock' : 'flat' }) + dr(lt, .1, g('<ellipse cx="900" cy="790" rx="120" ry="30" fill="#777"/>')) + (lt > dG ? `<circle cx="${900}" cy="780" r="${f(18 + Math.sin(t * 8) * 4)}" fill="${YEL}" stroke="${INK}" stroke-width="5"/>` : '')) +
    T(960, 70, '1848', { lt, d: 0, size: 160, font: 'Arial Black', hw: false }) + T(1500, 420, 'California', { lt, d: dC, size: 90, w: 600, rot: -5 }));
}
{ const t0 = w('within');
  S(t0, (t, lt) => { let s = ''; for (let k = 0; k < 14; k++) { const x = -150 + ((lt * 380 + k * 160) % 2200); s += P(x, 900 - (k % 3) * 40, .48 - (k % 3) * .05, { t, run: lt * 10 + k, shirt: ['#bcaaa4', '#a1887f', '#9e9e9e'][k % 3], hat: '#8d6e63', hood: false, face: 'grin' }); } return svg(s) + ground(910) + T(960, 80, 'hundreds of thousands', { lt, d: .2, size: 96 }) + T(1600, 300, 'WEST →', { lt, d: .8, size: 90, font: 'Arial Black', hw: false, w: 500 }); });
}
{ const t0 = w('most of them');
  S(t0, (t, lt) => svg(P(960, 930, 1.15, { t, hat: '#8d6e63', shirt: '#bcaaa4', hood: false, arm: 'hold', face: 'sad' }) + dr(lt, .2, g('<ellipse cx="960" cy="830" rx="150" ry="36" fill="#777"/>'))) + T(960, 90, 'almost... nothing.', { lt, d: .6, size: 110, col: '#888' }));
}
{ const t0 = w('they lost'), sv = at('savings') - t0, ti = at('time') - t0, he = at('health') - t0;
  const X = (x, d, lt) => lt < d + .35 ? '' : dr(lt, d + .35, g(`<path d="M${x - 130} 380 L${x + 130} 640 M${x + 130} 380 L${x - 130} 640" stroke="${RED}" stroke-width="14"/>`), .3);
  S(t0, (t, lt) => dr(lt, sv - .1, g('<ellipse cx="460" cy="520" rx="140" ry="100" fill="#f8bbd0"/><path d="M400 430 l-10 -40 l50 24 M330 520 h-30 M520 470 h40"/><path d="M430 425 h60" stroke-width="10"/>')) +
    dr(lt, ti - .1, g('<circle cx="960" cy="510" r="130" fill="#fff"/><path d="M960 510 V420 M960 510 L1030 550"/>')) + dr(lt, he - .1, g(`<path d="M1460 640 L1340 520 Q1290 460 1340 410 Q1400 370 1460 440 Q1520 370 1580 410 Q1630 460 1580 520 Z" fill="${RED}"/>`)) +
    X(460, sv, lt) + X(960, ti, lt) + X(1460, he, lt) + T(460, 720, 'savings', { lt, d: sv, size: 80, w: 400 }) + T(960, 720, 'time', { lt, d: ti, size: 80, w: 400 }) + T(1460, 720, 'health', { lt, d: he, size: 80, w: 400 }) + T(960, 90, 'They lost:', { size: 100 }));
}
{ const t0 = w('but one'), dW = at('well') - t0;
  S(t0, (t, lt) => `<div style="position:absolute;inset:0;background:radial-gradient(circle at 960px 640px,rgba(0,0,0,0) ${f(160 + eOut(lt / 1.2) * 200)}px,rgba(0,0,0,.72) ${f(170 + eOut(lt / 1.2) * 220)}px)"></div>` + svg(P(960, 900, .95, { t, arm: 'up', face: 'grin' })) + T(960, 80, 'one group won <u>every time</u>', { lt, d: dW, size: 90, col: '#fff' }));
}
{ const t0 = w('the people selling');
  S(t0, (t, lt) => { let s = stand(1350, 900, 1.3, 'SHOVELS $$$', YEL, P(1420, 870, .85, { t, arm: 'up', face: 'grin' })) + shovel(1170, 820, .8, -8) + shovel(1250, 820, .8, 6); for (let k = 0; k < 4; k++) s += P(180 + k * 190, 900, .55, { t, hat: '#8d6e63', shirt: '#bcaaa4', hood: false, face: 'happy', arm: k === 3 ? 'give' : 'idle' }); return svg(s) + ground(910) + T(760, 90, 'SELL THE <span style="background:#F2C230;padding:0 14px">SHOVELS</span>', { lt, d: .2, size: 96, font: 'Arial Black', hw: false }); });
}
{ const t0 = w('because'), dW = at('who') - t0;
  S(t0, (t, lt) => svg(P(600, 930, 1, { t, hat: '#8d6e63', shirt: '#bcaaa4', hood: false, arm: 'up', face: 'grin' }) + coin(600, 360, 1.4) + P(1320, 930, 1, { t, hat: '#8d6e63', shirt: '#a1887f', hood: false, arm: 'sad', face: 'sad' })) +
    T(600, 190, 'found gold', { lt, d: .3, size: 70, w: 500 }) + T(1320, 300, 'found nothing', { lt, d: .7, size: 70, w: 500, col: '#888' }) + T(960, 40, "doesn't matter who finds it", { lt, d: dW, size: 84, w: 1400 }));
}
{ const t0 = w('everybody');
  S(t0, (t, lt) => { let s = stand(1500, 900, 1.05, 'SHOVELS $$$', YEL, P(1540, 870, .7, { t, arm: 'up', face: 'grin' })); for (let k = 0; k < 4; k++) s += P(170 + k * 230, 900, .58, { t, hat: '#8d6e63', shirt: '#bcaaa4', hood: false, arm: 'dig', face: 'happy' }) + shovel(250 + k * 230, 800, .55, 30); for (let k = 0; k < 6; k++) { const p = ((lt * .9 + k / 6) % 1); s += coin(f(300 + p * 1150), f(650 - Math.sin(p * Math.PI) * 330), .8); } return svg(s) + ground(910) + T(960, 80, 'every digger needs a shovel', { lt, d: .2, size: 92 }); });
}
/* ===== the new gold rush ===== */
{ const t0 = w('today'), dA = at('artificial') - t0;
  S(t0, (t, lt) => svg(chip(960, 520, 1.6 * eBack(lt / .5), 1 + Math.sin(t * 3) * .4)) + T(960, 70, 'THE NEW GOLD RUSH', { lt, d: .3, size: 110, font: 'Arial Black', hw: false }) + T(960, 830, 'artificial intelligence (AI)', { lt, d: dA, size: 90 }), .02);
}
{ const t0 = w('the biggest companies'), dR = at('racing') - t0;
  const rs = [['MICROSOFT', '#2f7fc1'], ['GOOGLE', '#e2574c'], ['AMAZON', ORG], ['META', BLU]];
  S(t0, (t, lt) => { let s = g('<path d="M1650 260 V1000" stroke-dasharray="20 16" stroke-width="8"/>'); rs.forEach(([n, c], i) => { const x = 260 + Math.max(0, lt - dR) * (110 + i * 25) + i * 70; s += P(x, 420 + i * 190, .36, { t, run: lt * 11 + i, shirt: c, hood: false, face: 'grin', tag: n, tagC: c, hair: false }); });
    return svg(s) + T(1650, 170, 'SMARTER AI', { lt, d: .4, size: 60, w: 400, font: 'Arial Black', hw: false }) + T(760, 60, 'the race to build AI', { lt, d: .2, size: 90 }); });
}
{ const t0 = w('and to build'), dS = at('special') - t0;
  S(t0, (t, lt) => dr(lt, .1, chip(960, 520, 2.2, lt > dS ? 1 + Math.sin(t * 5) * .5 : 0), 1) + svg(P(1650, 950, .8, { t, arm: 'pointL', face: lt > dS ? 'shock' : 'happy' })) + T(960, 880, 'a very special computer chip', { lt, d: dS, size: 84 }));
}
{ const t0 = w('the company that'), dN = at('nvidia') - t0;
  S(t0, (t, lt) => { let s = stand(960, 900, 1.3, 'AI CHIPS', GRN, NV(960, 870, .9, { t, arm: 'up', face: 'grin', tag: '' })); for (let k = 0; k < 6; k++) if (lt > .3 + k * .15) s += P(k < 3 ? 160 + k * 150 : 1460 + (k - 3) * 150, 900, .5, { t, shirt: ['#90caf9', '#ce93d8', '#ffab91', '#a5d6a7', '#fff59d', '#80cbc4'][k], hood: false, flip: k >= 3, arm: 'point' }); return svg(s) + ground(905) + brand(960, 80, 'NVIDIA', GRN, lt, dN, 140); });
}
{ const t0 = w('nvidia doesnt'), dW = at('win') - t0;
  S(t0, (t, lt) => { let s = ''; [['#2f7fc1'], ['#e2574c'], [ORG], [BLU]].forEach(([c], i) => { s += P(-100 + ((lt * 260 + i * 300) % 1500), 820 + (i % 2) * 40, .4, { t, run: lt * 11 + i, shirt: c, hood: false, face: 'grin', hair: false }); }); s += NV(1650, 900, .75, { t, arm: 'thumb', face: 'smirk' });
    return svg(s + g('<path d="M-20 950 H1450" stroke-width="5"/>')) + T(1650, 230, 'win? not needed', { lt, d: dW, size: 66, w: 500 }) + T(760, 80, "NVIDIA doesn't need to WIN", { lt, d: .2, size: 90, w: 1400 }); });
}
{ const t0 = w('it just'), dR = at('running') - t0;
  S(t0, (t, lt) => { let s = g('<ellipse cx="760" cy="640" rx="560" ry="260" stroke-dasharray="26 18"/>'); for (let i = 0; i < 4; i++) { const a = lt * 1.6 + i * 1.57, x = 760 + Math.cos(a) * 560, y = 700 + Math.sin(a) * 260; s += P(x, y, .32, { t, run: lt * 12 + i, shirt: ['#2f7fc1', '#e2574c', ORG, BLU][i], hood: false, hair: false, flip: Math.sin(a) > 0 }); }
    s += NV(1650, 920, .7, { t, arm: 'give', face: 'grin' }) + box(1820, 640, .55); for (let k = 0; k < 4; k++) { const p = (lt * .8 + k / 4) % 1; s += coin(f(1300 + p * 300), f(560 - Math.sin(p * 3.14) * 160), .6); }
    return svg(s) + T(760, 60, 'everyone keeps running', { lt, d: dR, size: 92 }); });
}
{ const t0 = w('nvidia is the'), dS = at('shovel') - t0;
  S(t0, (t, lt) => { let s = stand(1150, 960, 1.2, 'AI CHIPS', GRN, NV(1150, 930, .82, { t, arm: 'up', face: 'grin', tag: '' })) + chip(930, 760, .35) + shovel(1380, 830, .8, 6); for (let k = 0; k < 4; k++) s += P(120 + k * 160, 900, .5, { t, shirt: ['#2f7fc1', '#e2574c', ORG, BLU][k], hood: false, hair: false, arm: k === 3 ? 'give' : 'idle', face: 'happy' }); return svg(s) + ground(910) + T(960, 70, 'THE <span style="background:#F2C230;padding:0 14px">SHOVEL SELLER</span>', { lt, d: dS, size: 104, font: 'Arial Black', hw: false }) + T(960, 205, 'of the AI gold rush', { lt, d: dS + .8, size: 70 }); });
}
/* ===== render ===== */
SC.sort((a, b) => a.t0 - b.t0); SC.forEach((s, i) => s.t1 = i + 1 < SC.length ? SC[i + 1].t0 : DUR);
const SHOTS = SC.map(s => ({ t0: s.t0, t1: s.t1, k: 'scene' }));
function render(t) {
  let i = SC.length - 1; while (i > 0 && t < SC[i].t0) i--; const s = SC[i], lt = t - s.t0;
  document.getElementById('stage').innerHTML = `<div style="position:absolute;inset:0;transform:scale(${f(1 + lt * s.zoom)});transform-origin:50% 50%">${s.fn(t, lt)}</div>`;
}
window.render = render; window.DUR = DUR;
