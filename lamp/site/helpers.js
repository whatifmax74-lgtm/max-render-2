// Shared shot helpers. Each part's shots file defines CUE (sentence start times), DUR and calls seq([...]).
const C = i => CUE[Math.min(i, CUE.length - 1)];
// seq: give each shot only a start `at` (seconds); end = next start; last ends at DUR.
function seq(list) { list.sort((a, b) => a.at - b.at); if (list.length) list[0].at = 0; return list.map((s, i) => Object.assign(s, { t0: s.at, t1: i < list.length - 1 ? list[i + 1].at : DUR })); }
const WARM = [['#ffb36b', .22, 'soft-light']];
const NIGHTG = [['#2a3a66', .45, 'multiply'], ['#3a4a88', .15, 'soft-light']];
const FIREG = [['#ff7a3a', .25, 'soft-light']];
const DAWNG = [['#ffb38a', .2, 'soft-light']];
const FLASHB = [['#c8b48a', .35, 'color'], ['#3a2a1a', .15, 'multiply']]; // sepia flashback
function heroWalk(t, x0, x1, t0, t1, y, s, extra) {
  const k = prog(t, t0, t1), moving = k > 0 && k < 1;
  return hero(Object.assign({ x: lerp(x0, x1, k), y, s, pose: moving ? 'walk' : 'idle', walk: t, blink: t, expr: 'neutral', flip: x1 < x0 }, extra || {}));
}
function lampGlow(x, y, r, col, a) { return `<circle cx="${x}" cy="${y}" r="${r}" fill="${col || '#ffcf7a'}" opacity="${a || .35}" filter="url(#blur30)" style="mix-blend-mode:screen"/>`; }
function candle(t, x, y, s) { const f = 1 + 0.08 * Math.sin(t * 13) * Math.sin(t * 7.1);
  return `<g transform="translate(${x},${y}) scale(${s || 1})"><rect x="-10" y="-60" width="20" height="60" fill="#efe6cc" stroke="${INK}" stroke-width="3"/>
   <path d="M0 -60 Q-9 ${-78 * f} 0 ${-100 * f} Q9 ${-78 * f} 0 -60Z" fill="#ffd27a"/><circle cx="0" cy="-80" r="${160 * f}" fill="#ffb54a" opacity=".22" filter="url(#blur30)" style="mix-blend-mode:screen"/></g>`; }
function darkness(a) { return `<rect width="1920" height="1080" fill="#05040a" opacity="${a}"/>`; }
function egg(x, y, s) { return `<g transform="translate(${x},${y}) scale(${s})"><ellipse rx="60" ry="78" fill="#efe2c6" stroke="${INK}" stroke-width="5"/><ellipse cx="-18" cy="-24" rx="14" ry="22" fill="#fff" opacity=".6"/></g>`; }
function cow(x, y, s, flip, t) { const h = Math.sin((t || 0) * 2) * 4;
  return `<g transform="translate(${x},${y}) scale(${flip ? -s : s},${s})" stroke="${INK}" stroke-width="5"><rect x="-120" y="-150" width="230" height="110" rx="40" fill="#f2ede2"/>
  <circle cx="-40" cy="-110" r="26" fill="#2a2a2a" stroke="none"/><circle cx="40" cy="-120" r="20" fill="#2a2a2a" stroke="none"/>
  ${[-100, -60, 60, 90].map(x => `<rect x="${x}" y="-50" width="18" height="60" fill="#f2ede2"/>`).join('')}
  <g transform="translate(130,${-150 + h})"><ellipse rx="44" ry="36" fill="#f2ede2"/><ellipse cx="22" cy="14" rx="26" ry="18" fill="#e7b9a8"/><circle cx="-10" cy="-10" r="6" fill="${INK}" stroke="none"/>
  <path d="M-24 -26 Q-14 -32 -2 -24"/><path d="M-30 -30 L-50 -50 M10 -30 L20 -54" stroke-width="7"/></g></g>`; }
function car(x, y, s) { return `<g transform="translate(${x},${y}) scale(${s})" stroke="${INK}" stroke-width="5"><path d="M-220 -40 L-200 -110 L-90 -120 L-40 -180 L110 -180 L160 -110 L230 -100 L240 -40Z" fill="#1d1f24"/>
  <rect x="-20" y="-170" width="70" height="56" fill="#2b3640"/><rect x="60" y="-170" width="70" height="56" fill="#2b3640"/><circle cx="-130" cy="-30" r="40" fill="#111"/><circle cx="150" cy="-30" r="40" fill="#111"/>
  <rect x="226" y="-92" width="18" height="6" fill="#fff4c8" stroke="none"/></g><polygon points="${x + 244 * s},${y - 89 * s} ${x + 900 * s},${y - 140 * s} ${x + 900 * s},${y - 40 * s}" fill="#fff4c8" opacity=".12" filter="url(#blur14)"/>`; }
function stretcher(x, y, s) { return `<g transform="translate(${x},${y}) scale(${s})" stroke="${INK}" stroke-width="5"><rect x="-260" y="-30" width="520" height="40" fill="#8a7a5a"/><rect x="-300" y="-14" width="600" height="10" fill="#5a4a30"/></g>`; }
function hose(path) { return `<path d="${path}" stroke="#4a3a2a" stroke-width="14" fill="none" stroke-linecap="round"/><path d="${path}" stroke="#7a6a4a" stroke-width="4" fill="none" opacity=".6"/>`; }
function waterJet(t, x, y, dx, dy, weak) { let s = ''; for (let i = 0; i < 18; i++) { const k = ((t * 1.5 + i / 18) % 1), px = x + dx * k, py = y + dy * k + (weak ? 300 : 80) * k * k;
  s += `<circle cx="${px}" cy="${py}" r="${6 + k * 10}" fill="#c9d8e6" opacity="${(1 - k) * .6}"/>`; } return s; }
function newspaper(a) { return `<g opacity="${a}" transform="translate(960,560) rotate(-3)"><rect x="-520" y="-420" width="1040" height="820" fill="#e8e0cc" stroke="#3a3020" stroke-width="6"/>
  <text x="0" y="-320" text-anchor="middle" font-family="Georgia, serif" font-weight="700" font-size="84" fill="#1e1a14">THE DAILY PRESS</text><rect x="-480" y="-290" width="960" height="6" fill="#1e1a14"/>
  <text x="0" y="-210" text-anchor="middle" font-family="Georgia, serif" font-weight="700" font-size="56" fill="#1e1a14">ST PAUL'S STANDS</text>
  <rect x="-380" y="-170" width="760" height="460" fill="#3a3530"/><g transform="translate(0,270) scale(.42)">${typeof dome === 'function' ? '' : ''}</g>
  <path d="M-380 290 L-380 120 Q-200 60 -100 130 L-100 -40 Q0 -160 100 -40 L100 130 Q200 60 380 120 L380 290Z" fill="#14110e"/><path d="M-90 -40 Q0 -170 90 -40Z" fill="#8a8070"/>
  ${[0, 1, 2, 3].map(i => `<rect x="-480" y="${320 + i * 22}" width="${i === 3 ? 600 : 960}" height="8" fill="#5a5040" opacity=".6"/>`).join('')}</g>`; }
function statCard(big, small, a) { return `<g opacity="${a}"><text x="960" y="520" text-anchor="middle" font-family="Georgia, serif" font-weight="700" font-size="150" fill="#e3a55a">${big}</text>
  <text x="960" y="610" text-anchor="middle" font-family="Poppins" font-weight="600" font-size="40" letter-spacing="6" fill="#efe3c8">${small}</text></g>`; }
function mapEast(t, a) { const k = ease(prog(t, 0.3, 2.3));
  return `<g opacity="${a}"><path d="M560 620 Q700 520 860 560 Q980 470 1120 520 Q1300 440 1520 500" stroke="#cdb48a" stroke-width="3" fill="none" stroke-dasharray="10 10" opacity=".6"/>
  <text x="700" y="700" text-anchor="middle" font-family="Georgia, serif" font-size="42" fill="#cdb48a">GERMANY</text><text x="1500" y="420" text-anchor="middle" font-family="Georgia, serif" font-size="42" fill="#cdb48a">SOVIET UNION</text>
  <text x="330" y="470" text-anchor="middle" font-family="Georgia, serif" font-size="42" fill="#cdb48a">LONDON</text><circle cx="330" cy="500" r="10" fill="#e3a55a"/>
  <path d="M760 640 L${760 + 640 * k} ${640 - 170 * k}" stroke="#d24a2a" stroke-width="18" stroke-linecap="round"/>
  ${k > .95 ? `<path d="M1400 470 l-50 -6 l30 40Z" fill="#d24a2a" transform="rotate(-15 1400 470)"/>` : ''}
  <text x="960" y="900" text-anchor="middle" font-family="Poppins" font-weight="700" font-size="40" letter-spacing="6" fill="#efe3c8">JUNE 1941 · GERMANY TURNS EAST</text></g>`; }
function endCard(lt) { const a = prog(lt, 0, .6); return `<g opacity="${a}"><text x="960" y="430" text-anchor="middle" font-family="Georgia, serif" font-weight="700" font-size="76" fill="#f1e4c4">WHERE WOULD YOU HAVE SLEPT?</text>
  <g transform="translate(560,640)"><rect x="-260" y="-110" width="520" height="220" rx="20" fill="#1c1a16" stroke="#e3a55a" stroke-width="4"/><text y="-10" text-anchor="middle" font-family="Poppins" font-weight="700" font-size="54" fill="#efe3c8">THE GARDEN</text><text y="60" text-anchor="middle" font-family="Poppins" font-weight="600" font-size="40" fill="#cdbb95">SHELTER</text></g>
  <g transform="translate(1360,640)"><rect x="-260" y="-110" width="520" height="220" rx="20" fill="#1c1a16" stroke="#e3a55a" stroke-width="4"/><text y="-10" text-anchor="middle" font-family="Poppins" font-weight="700" font-size="54" fill="#efe3c8">THE TUBE</text><text y="60" text-anchor="middle" font-family="Poppins" font-weight="600" font-size="40" fill="#cdbb95">STATION</text></g>
  <text x="960" y="900" text-anchor="middle" font-family="Poppins" font-weight="600" font-size="34" letter-spacing="4" fill="#cdbb95">TELL US IN THE COMMENTS · SUBSCRIBE FOR MORE</text></g>`; }
function kidsCrowd(t, x0, y, n, s) { let out = ''; for (let i = 0; i < n; i++) { const who = i % 3 === 1 ? 'peggy' : 'hero';
  out += person(who, x0 + i * 150 * s, y + (i % 2) * 20, (who === 'hero' ? 0.62 : 0.95) * s, { label: true, gasmask: true, expr: i % 2 ? 'worried' : 'sad', blink: t + i, look: { sweater0: ['#6a4a3a', '#4a5a6a', '#7a6a3a', '#5a3a4a'][i % 4], sweater1: ['#7a5a4a', '#5a6a7a', '#8a7a4a', '#6a4a5a'][i % 4], sweater2: ['#8a6a5a', '#6a7a8a', '#9a8a5a', '#7a5a6a'][i % 4] } }); }
  return out; }

function doorSign(t, flipT) {
  const k = prog(t, flipT, flipT + 0.35), sx = Math.cos(k * Math.PI), closed = k >= 0.5;
  return `<g transform="translate(985,600)"><line x1="-30" y1="-60" x2="0" y2="-28" stroke="#2a2018" stroke-width="3"/><line x1="30" y1="-60" x2="0" y2="-28" stroke="#2a2018" stroke-width="3"/>
   <g transform="scale(${Math.abs(sx) < 0.05 ? 0.05 : Math.abs(sx)},1)"><rect x="-75" y="-28" width="150" height="58" rx="6" fill="${closed ? '#7a2a22' : '#e8dcbc'}" stroke="#2a2018" stroke-width="4"/>
   <text x="0" y="12" text-anchor="middle" font-family="Georgia, serif" font-weight="700" font-size="30" fill="${closed ? '#f1e4c4' : '#2a2018'}" letter-spacing="3">${closed ? 'CLOSED' : 'OPEN'}</text></g></g>`;
}
function sirenWaves(t, x, y) {
  let s = ''; for (let i = 0; i < 4; i++) { const k = ((t * 0.9) + i / 4) % 1; const r = 60 + k * 420;
    s += `<path d="M${x - r} ${y - r * 0.15} A${r} ${r} 0 0 1 ${x + r} ${y - r * 0.15}" stroke="#fff6dc" stroke-width="${6 - k * 4}" fill="none" opacity="${0.5 * (1 - k)}"/>`; }
  return s;
}
function planeShadows(t, lt) { // big soft silhouettes sliding over the hero's face
  let s = '<g filter="url(#blur30)">';
  for (let i = 0; i < 3; i++) { const x = -600 + ((lt * 520 + i * 900) % 3000); s += `<g transform="translate(${x},${300 + i * 160}) scale(4)" fill="#000" opacity=".22"><ellipse rx="70" ry="10"/><path d="M-20 -4 L10 -4 L-5 -78 L-30 -78Z"/><path d="M-20 4 L10 4 L-5 78 L-30 78Z"/></g>`; }
  return s + '</g>';
}
function flames(t, x, y, w, h, seed) { // animated flame cluster, base at y
  let s = `<ellipse cx="${x}" cy="${y - h * .3}" rx="${w * 1.3}" ry="${h * .9}" fill="#ff6a1a" opacity=".35" filter="url(#blur30)" style="mix-blend-mode:screen"/>`;
  const layers = [['#c2310f', 1], ['#f06a12', .78], ['#ffb43a', .55], ['#ffe39a', .3]];
  for (const [col, k] of layers) { let d = `M${x - w * k} ${y}`; const n = 7;
    for (let i = 0; i <= n; i++) { const fx = x - w * k + (2 * w * k) * i / n; const tip = h * k * (0.55 + 0.45 * hash(seed + i)) * (0.85 + 0.15 * Math.sin(t * (7 + i) + seed + i));
      d += ` Q${fx - w * k / n * .5} ${y - tip * .5} ${fx} ${y - tip}`; if (i < n) d += ` Q${fx + w * k / n * .5} ${y - tip * .4} ${fx + w * k / n} ${y - h * k * .25}`; }
    d += ` L${x + w * k} ${y}Z`; s += `<path d="${d}" fill="${col}"/>`; }
  return s; }
function blanketFront(x, w, y, col) { return `<path d="M${x - w / 2} ${y + 40} Q${x - w / 2 + 40} ${y - 30} ${x} ${y - 10} Q${x + w / 2 - 40} ${y - 30} ${x + w / 2} ${y + 40} L${x + w / 2} 1300 L${x - w / 2} 1300Z" fill="${col || '#4a3a30'}" stroke="${INK}" stroke-width="5"/>`; }
function zz(t, x, y) { return [0, 1].map(i => { const k = (t * .6 + i / 2) % 1; return `<text x="${x + k * 60}" y="${y - k * 90}" font-family="Georgia, serif" font-weight="700" font-size="${30 + k * 30}" fill="#3a3020" opacity="${1 - k}">z</text>`; }).join(''); }
