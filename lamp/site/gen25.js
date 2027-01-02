// EP21 v4 FULL: builds SHOTS for the current PART from a compact table TAB (tab21_<part>.js).
// Rows: ['I', si, off, img, fx, fy, cap?]   real image full screen (auto 2nd crop if > 3.4 s)
//       ['C', si, off, [[token, icon, x, y, s], ...], shockToken?]   host explainer card, icons pop on the spoken word
//       ['M', si, off, {stage4 opts..., r:'jpn'|'kyu'|'asia', year}]  satellite map
//       ['Y', si, off, img, '1192', 'sub']   year title over a dimmed image
//       ['Q', si, off, img, 'quote', 'who']   quote card over a dimmed image
//       ['T', si, off, 'line1', 'line2']      black title card
const yb23 = (lt, y, sub) => { const fs = Math.min(220, Math.round(1500 / Math.max(1, y.length * .7))); const a = prog(lt, .1, .5); return `<g opacity="${a}"><text x="960" y="${520 + fs * .36}" text-anchor="middle" font-family="Georgia,serif" font-weight="bold" font-size="${fs}" fill="#f2ead8" stroke="${INK}" stroke-width="${Math.max(6, fs / 18)}" paint-order="stroke">${y}</text>${sub ? `<text x="960" y="${520 + fs * .36 + 100}" text-anchor="middle" font-family="Georgia,serif" font-size="56" fill="#ffd27a" stroke="${INK}" stroke-width="8" paint-order="stroke" letter-spacing="6">${sub}</text>` : ''}</g>`; };
(function () {
const OFF = OFFS[PART] || 0, M = { nocut: 1, nodust: 1 };
const V = fn => (t, lt) => defs4() + fn(t, lt);
const capOf = img => (CAPS[img] || '');
const rows = TAB.map(r => ({ r, at: CUE[r[1]] + (r[2] || 0) })).sort((a, b) => a.at - b.at);
const SH = []; let lastImg = null;
rows.forEach((x, i) => { if (['I', 'Y', 'Q'].includes(x.r[0])) lastImg = x.r[3]; });
lastImg = null;
rows.forEach((x, i) => { if (['I', 'Y', 'Q'].includes(x.r[0])) lastImg = x.r[3]; const r = x.r, end = i + 1 < rows.length ? rows[i + 1].at : DUR, d = end - x.at;
  const add = (off, scene, cam) => SH.push(S(r[1], scene, Object.assign({ off: (r[2] || 0) + off, cam: cam || (() => [960, 540, 1.0]) }, M)));
  if (r[0] === 'I' && (ASPECT[r[3]] || 1.6) < 1.2) { const img = r[3], cap = r[6] === undefined ? capOf(img) : r[6], a = ASPECT[img], H = 900, W = H * a;   // portrait: framed (Epic style), blurred copy behind
    const bgf = (t, lt) => `<rect width="1920" height="1080" fill="#0b0a09"/><image href="img/${img}" x="-100" y="-300" width="2120" height="1680" preserveAspectRatio="xMidYMid slice" style="filter:blur(18px) brightness(.45)"/>`;
    const split = d > 3.4, d1 = split ? d / 2 : d;
    add(0, V((t, lt) => bgf(t, lt) + frame4(t, lt, img, { w: W, h: H, y: 500, kb: .06, kbd: d1, cap })));
    if (split) add(d1, V((t, lt) => bgf(t, lt) + `<g transform="translate(960,540) scale(${1.55 + .08 * clamp(lt / (d - d1))}) translate(-960,-${430})">` + frame4(t, 9, img, { w: W, h: H, y: 500, kb: 0, kbd: 1 }) + `</g>`)); }
  else if (r[0] === 'I') { const img = r[3], fx = r[4] === undefined ? .5 : r[4], fy = r[5] === undefined ? .5 : r[5], cap = r[6] === undefined ? capOf(img) : r[6];
    const split = d > 3.4, d1 = split ? d / 2 : d;
    add(0, V((t, lt) => full4(t, lt, img, { fx, fy, z0: 1.08, z1: 1.24, pan: .2, d: d1, cap })));
    if (split) add(d1, V((t, lt) => full4(t, lt, img, { fx: 1 - fx * .6 - .2, fy, z0: 1.45, z1: 1.6, pan: -.15, d: d - d1 }))); }
  else if (r[0] === 'C') { const s0 = CUE[r[1]] + OFF - .6, s1 = x.at + d + OFF + .3;   // search the word only inside this shot; else pop at the start
    const items = r[3].map((it, j) => { const w = WORDS.find(w => w[1] === it[0] && w[0] >= s0 && w[0] <= s1); return [it[0], w ? w[0] : x.at + OFF + .25 + j * .35, it[1], it[2], it[3], it[4]]; }); { const S = x.at + OFF, f = items.reduce((p, c) => c[1] < p[1] ? c : p, items[0]); items.forEach(c => { if (c[1] > s1 - .7) c[1] = Math.max(S + .2, s1 - .9); }); if (f && f[1] > S + .8) f[1] = S + .6; } const shock = r[4];
    const prevC = i > 0 && rows[i - 1].r[0] === 'C' && r[3].every(it => typeof it[1] === 'string'); const bg = lastImg;
    if (prevC && bg) add(0, V((t, lt) => { const T = t + OFF; let g = full4(t, lt, bg, { fx: .5, fy: .5, z0: 1.2, z1: 1.3, d }) + dim15(.62);   // second card in a row: no host, icons over the last real image
      items.forEach(it => { const at = it[1]; const k = pop4(T, at, .3); if (k > 0) g += `<g transform="translate(${it[3]},${it[4]}) scale(${(it[5] || 1) * 1.8 * k})"><circle r="70" fill="#fffaf0" opacity=".92" stroke="#1e140d" stroke-width="4"/>${typeof it[2] === 'function' ? it[2](T) : I4[it[2]](T)}</g>`; });
      return g; }));
    else add(0, V((t, lt) => card7(t + OFF, lt, items, { expr: T => shock && T >= WT(shock, CUE[r[1]] + OFF - .6) && T < WT(shock, CUE[r[1]] + OFF - .6) + 1.8 ? 'shock' : '' }))); }
  else if (r[0] === 'M') { const o = r[3]; add(0, V((t, lt) => (o.glow || o.arrows || o.lines || o.lab ? map15(t, lt, Object.assign({ r: o.r || 'jpn' }, o)) : stage4(t, lt, o.r || 'jpn', o)) + (o.year ? yr4(o.year) : '')), Z(o.cx || 960, o.cy || 540, o.z0 || 1.0, o.z1 || 1.08, Math.max(d, 1))); }
  else if (r[0] === 'D') { const f = DGR(r[3], r[4], d); add(0, V((t, lt) => f(t, lt)), Z(960, 540, 1.0, 1.05, Math.max(d, 1))); }
  else if (r[0] === 'B') add(0, V((t, lt) => black4(t) + type4(lt, .2, r[3], 960, 500, 64) + type4(lt, 1.4, r[4] || '', 960, 580, 34, '#c9b48a')));
  else if (r[0] === 'K') add(0, V((t, lt) => black4(t) + frame4(t, lt, r[3], { w: 640, h: 880, kb: .1, kbd: Math.max(d, 1), dark: .3 + .05 * Math.sin(t * 2), cap: r[4] || '' }) + (r[5] === 0 ? '' : lab4(lt, 1.2, '?', 960, 580, { bold: 1, fs: 240, col: '#e8c56a' }))));
  else if (r[0] === 'Y') add(0, V((t, lt) => full4(t, lt, r[3], { z0: 1.1, z1: 1.2, d }) + dim15(.45) + yb23(lt, r[4], r[5] || '')));
  else if (r[0] === 'Q') add(0, V((t, lt) => full4(t, lt, r[3], { z0: 1.1, z1: 1.2, d }) + dim15(.55) + quoteA(lt, r[4], r[5] || '')));
  else if (r[0] === 'T') add(0, V((t, lt) => black4(t) + `<g opacity="${clamp(lt / .4)}"><text x="960" y="490" text-anchor="middle" font-family="Georgia,serif" font-weight="bold" font-size="${Math.min(100, Math.round(1700 / (String(r[3]).length * .72)))}" fill="#f2ead8" letter-spacing="4">${r[3]}</text><text x="960" y="610" text-anchor="middle" font-family="Georgia,serif" font-weight="bold" font-size="${Math.min(100, Math.round(1700 / (String(r[4] || 'x').length * .72)))}" fill="${PINK}" letter-spacing="4">${r[4] || ''}</text></g>`));
});
window.SHOTS = build(SH);
})();
