// Cartoon library copied from the Google episode page (Max Explains, 12 Dec 2026).
/* ===== Scale system =====
   Everything is defined in real centimetres.
   Perspective: px-per-cm at a floor line y  =  (y - HZ) / K
   So a 175 cm man and a 210 cm door standing on the same floor line always keep real proportions. */
const HZ = 420, K = 166, VPX = 960;
const S = y => (y - HZ) / K;
const OL = '#151515';
const f = n => Math.round(n * 10) / 10;

const DEFS = `<defs>
 <radialGradient id="headLight" cx=".35" cy=".3" r=".75"><stop offset="0" stop-color="#fff" stop-opacity=".28"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".28"/></radialGradient>
 <linearGradient id="shadeR" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity=".12"/><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".3"/></linearGradient>
 <linearGradient id="shadeV" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".18"/><stop offset="1" stop-color="#000" stop-opacity=".3"/></linearGradient>
 <linearGradient id="wood" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c0835a"/><stop offset="1" stop-color="#6e4329"/></linearGradient>
 <linearGradient id="metal" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9aa6b2"/><stop offset=".5" stop-color="#6b7682"/><stop offset="1" stop-color="#454d56"/></linearGradient>
 <radialGradient id="lamp" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffe9b0" stop-opacity=".5"/><stop offset="1" stop-color="#ffe9b0" stop-opacity="0"/></radialGradient>
 <radialGradient id="vig" cx=".5" cy=".5" r=".75"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".55"/></radialGradient>
 <linearGradient id="grade" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#ffb04a" stop-opacity=".12"/><stop offset=".6" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#3a6cff" stop-opacity=".12"/></linearGradient>
 <filter id="b1" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="1.2"/></filter>
 <filter id="b2" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="2.4"/></filter>
 <filter id="b3" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="4"/></filter>
 <filter id="glow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="6"/></filter>
 <filter id="drop" x="-20%" y="-20%" width="140%" height="150%"><feDropShadow dx="8" dy="12" stdDeviation="10" flood-color="#000" flood-opacity=".35"/></filter>
 <filter id="grain"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="3"/><feColorMatrix values="0 0 0 0 .5 0 0 0 0 .5 0 0 0 0 .5 0 0 0 .07 0"/></filter>
</defs>`;

/* ---------- room: wall + perspective floor ---------- */
function room(wallY, wall1, wall2, floor1, floor2, tile = true) {
  let g = `<linearGradient id="w${wallY}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${wall1}"/><stop offset="1" stop-color="${wall2}"/></linearGradient>
  <linearGradient id="fl${wallY}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${floor1}"/><stop offset="1" stop-color="${floor2}"/></linearGradient>
  <rect width="1920" height="${wallY}" fill="url(#w${wallY})"/>
  <rect y="${wallY}" width="1920" height="${1080 - wallY}" fill="url(#fl${wallY})"/>
  <rect y="${wallY - 14}" width="1920" height="14" fill="#000" opacity=".25"/>`;
  if (tile) {
    // tiles 60 cm square, lines converge to vanishing point
    for (let cm = -1800; cm <= 1800; cm += 60) {
      const x0 = VPX + cm * S(wallY), x1 = VPX + cm * S(1080);
      g += `<line x1="${f(x0)}" y1="${wallY}" x2="${f(x1)}" y2="1080" stroke="#000" stroke-opacity=".1" stroke-width="3"/>`;
    }
    // depth rows: equal 60 cm steps in depth
    for (let i = 1; i < 30; i++) {
      const y = HZ + (wallY - HZ) * Math.pow(1.13, i);
      if (y > 1080) break;
      g += `<line x1="0" y1="${f(y)}" x2="1920" y2="${f(y)}" stroke="#000" stroke-opacity=".1" stroke-width="3"/>`;
    }
  }
  return g;
}

/* ---------- person (all sizes in cm) ---------- */
function person(o) {
  const { x, y, H = 175, kind = 'adult', skin = '#f3d6b8', hair = '#5a3b22', top = '#2b3a55', pants = '#262b36',
    tie = '#b23a3a', face = 'neutral', look = 1, arm = 'down', shirt = true, hairStyle = 'short' } = o;
  const s = S(y), u = v => v * s, max = kind === 'max';
  const L = H * (max ? 0.34 : 0.43), T = H * (max ? 0.30 : 0.31), D = H * (max ? 0.37 : 0.27);
  const hipY = y - u(L), shY = hipY - u(T), r = u(D / 2), hcY = shY - r * 0.82;
  const sw = u(H * (max ? 0.27 : 0.26)), hw = u(H * 0.21), lw = u(H * 0.075), ow = Math.max(2.5, u(2.4));
  const handC = max ? '#2a2a2e' : skin;
  let g = `<ellipse cx="${x}" cy="${y}" rx="${f(u(H * 0.2))}" ry="${f(u(H * 0.03))}" fill="#000" opacity=".35" filter="url(#glow)"/>`;
  // legs + shoes
  for (const d of [-1, 1]) {
    const lx = x + d * u(H * 0.055);
    g += `<rect x="${f(lx - lw / 2)}" y="${f(hipY - u(4))}" width="${f(lw)}" height="${f(u(L))}" rx="${f(lw / 3)}" fill="${pants}" stroke="${OL}" stroke-width="${f(ow)}"/>`;
    g += `<rect x="${f(lx - lw / 2)}" y="${f(hipY - u(4))}" width="${f(lw)}" height="${f(u(L))}" rx="${f(lw / 3)}" fill="url(#shadeR)"/>`;
    g += `<ellipse cx="${f(lx + look * u(4))}" cy="${f(y - u(3.5))}" rx="${f(lw * 0.8)}" ry="${f(u(4.5))}" fill="${max ? '#e2574c' : '#1b1b1f'}" stroke="${OL}" stroke-width="${f(ow)}"/>`;
  }
  // arms (shoulder -> elbow -> hand), in cm offsets from shoulder line
  const P = {
    down: [[-0.17, 0.16, -0.18, 0.31], [0.17, 0.16, 0.18, 0.31]],
    point: [[-0.17, 0.16, -0.18, 0.31], [0.27, 0.06, 0.45, -0.03]],
    shock: [[-0.25, 0.03, -0.22, -0.13], [0.25, 0.03, 0.22, -0.13]],
    hold: [[-0.12, 0.17, 0.2, 0.2], [0.2, 0.15, 0.32, 0.2]],
    shrug: [[-0.24, 0.1, -0.3, -0.02], [0.24, 0.1, 0.3, -0.02]]
  }[arm];
  const aw = u(H * 0.065), arms = [];
  P.forEach(([ex, ey, hx, hy], i) => {
    const sx = x + (i ? 1 : -1) * (sw / 2 - aw * 0.4), m = (i === 1 || arm === 'hold') ? look : 1;
    const X = v => x + v * u(H) * m * (arm === 'hold' || i === 1 ? 1 : 1);
    const pts = `M${f(sx)} ${f(shY + aw * 0.6)} L${f(X(ex))} ${f(shY + ey * u(H))} L${f(X(hx))} ${f(shY + hy * u(H))}`;
    const hand = [X(hx), shY + hy * u(H)];
    arms.push(`<path d="${pts}" fill="none" stroke="${OL}" stroke-width="${f(aw + ow * 2)}" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="${pts}" fill="none" stroke="${top}" stroke-width="${f(aw)}" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="${f(hand[0])}" cy="${f(hand[1])}" r="${f(aw * 0.62)}" fill="${handC}" stroke="${OL}" stroke-width="${f(ow)}"/>`);
  });
  const backArm = look > 0 ? 0 : 1;
  g += arms[backArm];
  // torso
  const tp = `M${f(x - hw / 2)} ${f(hipY + u(3))} L${f(x - sw / 2)} ${f(shY + u(9))} Q${f(x - sw / 2)} ${f(shY)} ${f(x - sw / 2 + u(9))} ${f(shY)} L${f(x + sw / 2 - u(9))} ${f(shY)} Q${f(x + sw / 2)} ${f(shY)} ${f(x + sw / 2)} ${f(shY + u(9))} L${f(x + hw / 2)} ${f(hipY + u(3))} Z`;
  g += `<g filter="url(#drop)"><path d="${tp}" fill="${top}" stroke="${OL}" stroke-width="${f(ow)}"/></g><path d="${tp}" fill="url(#shadeR)"/>`;
  if (!max && shirt) {
    g += `<path d="M${f(x - u(8))} ${f(shY)} L${f(x)} ${f(shY + u(18))} L${f(x + u(8))} ${f(shY)} Z" fill="#fff" stroke="${OL}" stroke-width="${f(ow * .7)}"/>
      <path d="M${f(x - u(2.2))} ${f(shY + u(4))} L${f(x + u(2.2))} ${f(shY + u(4))} L${f(x + u(3.2))} ${f(shY + u(28))} L${f(x)} ${f(shY + u(32))} L${f(x - u(3.2))} ${f(shY + u(28))} Z" fill="${tie}" stroke="${OL}" stroke-width="${f(ow * .6)}"/>
      <path d="M${f(x - u(9))} ${f(shY + u(2))} L${f(x - u(3))} ${f(shY + u(34))} M${f(x + u(9))} ${f(shY + u(2))} L${f(x + u(3))} ${f(shY + u(34))}" stroke="${OL}" stroke-opacity=".5" stroke-width="${f(ow * .7)}" fill="none"/>`;
  }
  if (max) {
    g += `<path d="M${f(x - u(10))} ${f(shY + u(1))} Q${x} ${f(shY + u(12))} ${f(x + u(10))} ${f(shY + u(1))}" fill="none" stroke="${OL}" stroke-width="${f(ow)}"/>
      <path d="M${f(x - u(4))} ${f(shY + u(6))} L${f(x - u(5))} ${f(shY + u(18))} M${f(x + u(4))} ${f(shY + u(6))} L${f(x + u(5))} ${f(shY + u(18))}" stroke="${OL}" stroke-width="${f(ow * .8)}" stroke-linecap="round"/>
      <path d="M${f(x - u(13))} ${f(hipY - u(10))} L${f(x + u(13))} ${f(hipY - u(10))} L${f(x + u(14))} ${f(hipY + u(1))} L${f(x - u(14))} ${f(hipY + u(1))} Z" fill="#000" opacity=".12"/>`;
  }
  // neck
  if (!max) g += `<rect x="${f(x - u(5))}" y="${f(hcY + r * 0.7)}" width="${f(u(10))}" height="${f(shY - hcY - r * 0.6)}" fill="${skin}" stroke="${OL}" stroke-width="${f(ow)}"/>`;
  // head
  const hc = max ? '#2a2a2e' : skin;
  if (!max) g += `<ellipse cx="${f(x - look * r * 0.95)}" cy="${f(hcY + r * 0.08)}" rx="${f(r * 0.16)}" ry="${f(r * 0.24)}" fill="${skin}" stroke="${OL}" stroke-width="${f(ow)}"/>`;
  if (!max && hairStyle === 'long') g += `<path d="M${f(x - r * 1.05)} ${f(hcY)} Q${f(x - r * 1.15)} ${f(hcY + r * 1.4)} ${f(x - r * 0.6)} ${f(hcY + r * 1.5)} L${f(x + r * 0.6)} ${f(hcY + r * 1.5)} Q${f(x + r * 1.15)} ${f(hcY + r * 1.4)} ${f(x + r * 1.05)} ${f(hcY)} Z" fill="${hair}" stroke="${OL}" stroke-width="${f(ow)}"/>`;
  g += `<circle cx="${x}" cy="${f(hcY)}" r="${f(r)}" fill="${hc}" stroke="${OL}" stroke-width="${f(ow)}"/><circle cx="${x}" cy="${f(hcY)}" r="${f(r)}" fill="url(#headLight)"/>`;
  if (!max) {
    g += `<path d="M${f(x - r * 0.98)} ${f(hcY - r * 0.1)} Q${f(x - r * 0.9)} ${f(hcY - r * 1.18)} ${x} ${f(hcY - r * 1.06)} Q${f(x + r * 0.9)} ${f(hcY - r * 1.18)} ${f(x + r * 0.98)} ${f(hcY - r * 0.1)} Q${f(x + r * 0.7)} ${f(hcY - r * 0.62)} ${f(x + look * r * 0.1)} ${f(hcY - r * 0.58)} Q${f(x - r * 0.7)} ${f(hcY - r * 0.62)} ${f(x - r * 0.98)} ${f(hcY - r * 0.1)} Z" fill="${hair}" stroke="${OL}" stroke-width="${f(ow)}"/>`;
    const ex = x + look * r * 0.14, ey = hcY + r * 0.08, d = r * 0.33, er = r * 0.1;
    g += `<circle cx="${f(ex - d)}" cy="${f(ey)}" r="${f(er)}" fill="${OL}"/><circle cx="${f(ex + d)}" cy="${f(ey)}" r="${f(er)}" fill="${OL}"/>`;
    const by = ey - r * 0.25, bw = r * 0.18;
    const brow = { neutral: [0, 0], worried: [bw * 0.6, -bw * 0.6], happy: [-bw * .3, -bw * .3], shock: [-bw * .6, -bw * .6], angry: [-bw * .6, bw * .6] }[face] || [0, 0];
    g += `<path d="M${f(ex - d - bw)} ${f(by - brow[1])} L${f(ex - d + bw)} ${f(by - brow[0])} M${f(ex + d - bw)} ${f(by - brow[0])} L${f(ex + d + bw)} ${f(by - brow[1])}" stroke="${OL}" stroke-width="${f(ow * 1.1)}" stroke-linecap="round"/>`;
    const my = hcY + r * 0.48, mw = r * 0.22;
    g += ({
      neutral: `<path d="M${f(ex - mw)} ${f(my)} L${f(ex + mw)} ${f(my)}" stroke="${OL}" stroke-width="${f(ow)}" stroke-linecap="round"/>`,
      worried: `<path d="M${f(ex - mw)} ${f(my + r * .06)} Q${f(ex)} ${f(my - r * .1)} ${f(ex + mw)} ${f(my + r * .06)}" fill="none" stroke="${OL}" stroke-width="${f(ow)}" stroke-linecap="round"/>`,
      happy: `<path d="M${f(ex - mw)} ${f(my - r * .05)} Q${f(ex)} ${f(my + r * .22)} ${f(ex + mw)} ${f(my - r * .05)} Z" fill="#8f2a24" stroke="${OL}" stroke-width="${f(ow)}" stroke-linejoin="round"/>`,
      shock: `<ellipse cx="${f(ex)}" cy="${f(my + r * .04)}" rx="${f(mw * .55)}" ry="${f(mw * .75)}" fill="${OL}"/>`,
      angry: `<path d="M${f(ex - mw)} ${f(my + r * .06)} Q${f(ex)} ${f(my - r * .08)} ${f(ex + mw)} ${f(my + r * .06)}" fill="none" stroke="${OL}" stroke-width="${f(ow)}"/>`
    })[face];
    g += `<ellipse cx="${f(ex - d - r * .1)}" cy="${f(ey + r * .3)}" rx="${f(r * .14)}" ry="${f(r * .08)}" fill="#ff8a7a" opacity=".3"/><ellipse cx="${f(ex + d + r * .1)}" cy="${f(ey + r * .3)}" rx="${f(r * .14)}" ry="${f(r * .08)}" fill="#ff8a7a" opacity=".3"/>`;
  } else {
    // Max: headphones, big eyes
    const bw = r * 0.26;
    g += `<path d="M${f(x - r * 0.93)} ${f(hcY - r * 0.2)} Q${f(x - r * 0.86)} ${f(hcY - r * 1.22)} ${x} ${f(hcY - r * 1.25)} Q${f(x + r * 0.86)} ${f(hcY - r * 1.22)} ${f(x + r * 0.93)} ${f(hcY - r * 0.2)}" fill="none" stroke="${OL}" stroke-width="${f(bw + ow * 2)}" stroke-linecap="round"/>
      <path d="M${f(x - r * 0.93)} ${f(hcY - r * 0.2)} Q${f(x - r * 0.86)} ${f(hcY - r * 1.22)} ${x} ${f(hcY - r * 1.25)} Q${f(x + r * 0.86)} ${f(hcY - r * 1.22)} ${f(x + r * 0.93)} ${f(hcY - r * 0.2)}" fill="none" stroke="#e8742c" stroke-width="${f(bw)}" stroke-linecap="round"/>`;
    for (const d of [-1, 1]) g += `<rect x="${f(x + d * r * 1.02 - r * 0.17)}" y="${f(hcY - r * 0.35)}" width="${f(r * 0.34)}" height="${f(r * 0.68)}" rx="${f(r * 0.15)}" fill="#e8742c" stroke="${OL}" stroke-width="${f(ow)}"/><rect x="${f(x + d * r * 1.02 - r * 0.17)}" y="${f(hcY - r * 0.35)}" width="${f(r * 0.34)}" height="${f(r * 0.68)}" rx="${f(r * 0.15)}" fill="url(#shadeR)"/>`;
    const ex = x + look * r * 0.1, ey = hcY - r * 0.02, d = r * 0.31;
    const eh = face === 'shock' ? 0.36 : 0.3;
    for (const k of [-1, 1]) {
      g += `<ellipse cx="${f(ex + k * d)}" cy="${f(ey)}" rx="${f(r * 0.25)}" ry="${f(r * eh)}" fill="#fff" stroke="${OL}" stroke-width="${f(ow)}"/>`;
      const pr = face === 'shock' ? r * 0.08 : r * 0.11;
      g += `<circle cx="${f(ex + k * d + look * r * 0.09)}" cy="${f(ey + r * 0.03)}" r="${f(pr)}" fill="${OL}"/><circle cx="${f(ex + k * d + look * r * 0.09 + pr * .35)}" cy="${f(ey - pr * .3)}" r="${f(pr * .35)}" fill="#fff"/>`;
    }
    const by = ey - r * (eh + 0.12);
    g += `<path d="M${f(ex - d - r * .2)} ${f(by + (face === 'shock' ? -r * .06 : 0))} Q${f(ex - d)} ${f(by - r * .08)} ${f(ex - d + r * .2)} ${f(by)} M${f(ex + d - r * .2)} ${f(by)} Q${f(ex + d)} ${f(by - r * .08)} ${f(ex + d + r * .2)} ${f(by + (face === 'shock' ? -r * .06 : 0))}" fill="none" stroke="#fff" stroke-width="${f(ow * 1.1)}" stroke-linecap="round"/>`;
    const my = hcY + r * 0.48, mw = r * 0.25;
    g += face === 'shock'
      ? `<ellipse cx="${f(ex)}" cy="${f(my + r * .04)}" rx="${f(mw * .5)}" ry="${f(mw * .7)}" fill="#8f2a24" stroke="#fff" stroke-width="${f(ow * .8)}"/>`
      : `<path d="M${f(ex - mw)} ${f(my - r * .05)} Q${f(ex)} ${f(my + r * .3)} ${f(ex + mw)} ${f(my - r * .05)} Z" fill="#8f2a24" stroke="#fff" stroke-width="${f(ow * .8)}" stroke-linejoin="round"/>`;
  }
  g += arms[1 - backArm];
  return g;
}

/* ---------- props (cm) : (x,y) = bottom-centre on floor line ---------- */
function box(x, y, w, h, fill, top = true, depth = 30) {   // generic 3D box
  const s = S(y), W = w * s, Hh = h * s, ow = Math.max(2.5, s * 2.4);
  // top face goes back toward horizon
  const dy = depth * s * 0.14, s2 = S(y - dy);
  const k = s2 / s, xl = x - W / 2, xr = x + W / 2;
  const bl = VPX + (xl - VPX) * k, br = VPX + (xr - VPX) * k;
  let g = '';
  if (top) g += `<path d="M${f(xl)} ${f(y - Hh)} L${f(xr)} ${f(y - Hh)} L${f(br)} ${f(y - Hh - dy)} L${f(bl)} ${f(y - Hh - dy)} Z" fill="${fill}" stroke="${OL}" stroke-width="${f(ow)}"/><path d="M${f(xl)} ${f(y - Hh)} L${f(xr)} ${f(y - Hh)} L${f(br)} ${f(y - Hh - dy)} L${f(bl)} ${f(y - Hh - dy)} Z" fill="#fff" opacity=".18"/>`;
  g += `<rect x="${f(xl)}" y="${f(y - Hh)}" width="${f(W)}" height="${f(Hh)}" fill="${fill}" stroke="${OL}" stroke-width="${f(ow)}"/><rect x="${f(xl)}" y="${f(y - Hh)}" width="${f(W)}" height="${f(Hh)}" fill="url(#shadeV)"/>`;
  return g;
}
function door(x, y) {
  const s = S(y), w = 95 * s, h = 210 * s, ow = Math.max(2.5, s * 2.4);
  return `<rect x="${f(x - w / 2 - 6 * s)}" y="${f(y - h - 6 * s)}" width="${f(w + 12 * s)}" height="${f(h + 6 * s)}" fill="#3b2a20" stroke="${OL}" stroke-width="${f(ow)}"/>
  <rect x="${f(x - w / 2)}" y="${f(y - h)}" width="${f(w)}" height="${f(h)}" fill="#8a5a3a" stroke="${OL}" stroke-width="${f(ow)}"/><rect x="${f(x - w / 2)}" y="${f(y - h)}" width="${f(w)}" height="${f(h)}" fill="url(#shadeR)"/>
  <rect x="${f(x - w / 2 + 12 * s)}" y="${f(y - h + 15 * s)}" width="${f(w - 24 * s)}" height="${f(80 * s)}" fill="none" stroke="${OL}" stroke-opacity=".5" stroke-width="${f(ow)}"/>
  <rect x="${f(x - w / 2 + 12 * s)}" y="${f(y - h + 110 * s)}" width="${f(w - 24 * s)}" height="${f(85 * s)}" fill="none" stroke="${OL}" stroke-opacity=".5" stroke-width="${f(ow)}"/>
  <circle cx="${f(x + w / 2 - 12 * s)}" cy="${f(y - 105 * s)}" r="${f(4 * s)}" fill="#f2c94c" stroke="${OL}" stroke-width="${f(ow * .6)}"/>`;
}
function bill(cx, cy, s, rot = 0) {   // real US bill 15.6 x 6.6 cm
  const w = 15.6 * s, h = 6.6 * s;
  return `<g transform="rotate(${rot} ${f(cx)} ${f(cy)})"><rect x="${f(cx - w / 2)}" y="${f(cy - h / 2)}" width="${f(w)}" height="${f(h)}" rx="${f(s * .6)}" fill="#9fd39a" stroke="${OL}" stroke-width="${f(Math.max(1.5, s * 1.2))}"/>
  <circle cx="${f(cx)}" cy="${f(cy)}" r="${f(h * .32)}" fill="#cfeccc" stroke="#3d7a3a" stroke-width="${f(s * .6)}"/>
  <text x="${f(cx)}" y="${f(cy + h * .17)}" text-anchor="middle" font-family="Arial Black,Arial" font-weight="900" font-size="${f(h * .45)}" fill="#2f6b2c">$</text></g>`;
}
function shelf(x, y, w = 130, seed = 1) {   // 180 cm grocery shelf
  const s = S(y), W = w * s, H = 180 * s, ow = Math.max(2.5, s * 2.4);
  const cols = ['#e2574c', '#f2c94c', '#4caf7a', '#2d5aa0', '#ff9a52', '#9b59b6', '#ecf0f1'];
  let g = `<rect x="${f(x - W / 2)}" y="${f(y - H)}" width="${f(W)}" height="${f(H)}" fill="#3d4650" stroke="${OL}" stroke-width="${f(ow)}"/>`;
  let r = seed * 9301;
  const rnd = () => (r = (r * 9301 + 49297) % 233280) / 233280;
  for (let lv = 0; lv < 4; lv++) {
    const by = y - 10 * s - lv * 43 * s;
    g += `<rect x="${f(x - W / 2)}" y="${f(by)}" width="${f(W)}" height="${f(5 * s)}" fill="#c9ced3" stroke="${OL}" stroke-width="${f(ow * .7)}"/>`;
    let cx = x - W / 2 + 3 * s;
    while (cx < x + W / 2 - 14 * s) {
      const pw = (10 + rnd() * 10) * s, ph = (18 + rnd() * 16) * s;
      g += `<rect x="${f(cx)}" y="${f(by - ph)}" width="${f(pw)}" height="${f(ph)}" rx="${f(s)}" fill="${cols[Math.floor(rnd() * cols.length)]}" stroke="${OL}" stroke-width="${f(ow * .6)}"/><rect x="${f(cx + pw * .15)}" y="${f(by - ph * .9)}" width="${f(pw * .2)}" height="${f(ph * .7)}" fill="#fff" opacity=".3"/>`;
      cx += pw + 1.5 * s;
    }
  }
  return g + `<rect x="${f(x - W / 2)}" y="${f(y - H)}" width="${f(W)}" height="${f(H)}" fill="url(#shadeR)"/>`;
}
function cart(x, y, look = 1) {     // 90 cm long, handle 100 cm high
  const s = S(y), ow = Math.max(2.5, s * 2.4), L = 90 * s, d = look;
  const bx = x - d * L / 2;
  let g = `<ellipse cx="${x}" cy="${y}" rx="${f(L * .6)}" ry="${f(6 * s)}" fill="#000" opacity=".3" filter="url(#glow)"/>`;
  g += `<path d="M${f(x - d * 45 * s)} ${f(y - 95 * s)} L${f(x + d * 45 * s)} ${f(y - 95 * s)} L${f(x + d * 38 * s)} ${f(y - 48 * s)} L${f(x - d * 38 * s)} ${f(y - 48 * s)} Z" fill="#c9ced3" fill-opacity=".35" stroke="${OL}" stroke-width="${f(ow)}"/>`;
  for (let i = 1; i < 6; i++) { const t = i / 6; g += `<line x1="${f(x - d * 45 * s + d * 90 * s * t)}" y1="${f(y - 95 * s)}" x2="${f(x - d * 38 * s + d * 76 * s * t)}" y2="${f(y - 48 * s)}" stroke="${OL}" stroke-width="${f(ow * .5)}"/>`; }
  g += `<line x1="${f(x - d * 44 * s)}" y1="${f(y - 72 * s)}" x2="${f(x + d * 42 * s)}" y2="${f(y - 72 * s)}" stroke="${OL}" stroke-width="${f(ow * .5)}"/>`;
  g += `<path d="M${f(x - d * 45 * s)} ${f(y - 95 * s)} L${f(x - d * 55 * s)} ${f(y - 100 * s)}" stroke="${OL}" stroke-width="${f(ow * 2.4)}" stroke-linecap="round"/><path d="M${f(x - d * 45 * s)} ${f(y - 95 * s)} L${f(x - d * 55 * s)} ${f(y - 100 * s)}" stroke="#e2574c" stroke-width="${f(ow * 1.3)}" stroke-linecap="round"/>`;
  g += `<path d="M${f(x - d * 36 * s)} ${f(y - 48 * s)} L${f(x - d * 36 * s)} ${f(y - 8 * s)} M${f(x + d * 36 * s)} ${f(y - 48 * s)} L${f(x + d * 36 * s)} ${f(y - 8 * s)} M${f(x - d * 36 * s)} ${f(y - 14 * s)} L${f(x + d * 36 * s)} ${f(y - 14 * s)}" stroke="${OL}" stroke-width="${f(ow)}"/>`;
  for (const k of [-36, 36]) g += `<circle cx="${f(x + d * k * s)}" cy="${f(y - 5 * s)}" r="${f(5 * s)}" fill="#333" stroke="${OL}" stroke-width="${f(ow * .7)}"/>`;
  // groceries
  g += `<rect x="${f(x - 20 * s)}" y="${f(y - 120 * s)}" width="${f(14 * s)}" height="${f(28 * s)}" fill="#ecf0f1" stroke="${OL}" stroke-width="${f(ow * .7)}"/><text x="${f(x - 13 * s)}" y="${f(y - 103 * s)}" text-anchor="middle" font-family="Arial Black" font-size="${f(5 * s)}">MILK</text>
  <rect x="${f(x)}" y="${f(y - 112 * s)}" width="${f(22 * s)}" height="${f(18 * s)}" fill="#f2c94c" stroke="${OL}" stroke-width="${f(ow * .7)}"/>
  <circle cx="${f(x + 30 * s)}" cy="${f(y - 100 * s)}" r="${f(7 * s)}" fill="#e2574c" stroke="${OL}" stroke-width="${f(ow * .7)}"/>`;
  return g;
}
function press(x, y) {   // money printing press 380 x 240 cm
  const s = S(y), W = 380 * s, H = 240 * s, ow = Math.max(2.5, s * 2.4);
  let g = `<ellipse cx="${x}" cy="${y}" rx="${f(W * .55)}" ry="${f(14 * s)}" fill="#000" opacity=".35" filter="url(#glow)"/>`;
  g += box(x, y, 380, 150, 'url(#metal)', true, 120);
  g += `<rect x="${f(x - W * .42)}" y="${f(y - H)}" width="${f(W * .55)}" height="${f(90 * s)}" fill="#2f3a46" stroke="${OL}" stroke-width="${f(ow)}"/><rect x="${f(x - W * .42)}" y="${f(y - H)}" width="${f(W * .55)}" height="${f(90 * s)}" fill="url(#shadeV)"/>`;
  for (let i = 0; i < 4; i++) {
    const cx = x - W * .36 + i * 34 * s;
    g += `<circle cx="${f(cx)}" cy="${f(y - 95 * s)}" r="${f(14 * s)}" fill="url(#metal)" stroke="${OL}" stroke-width="${f(ow)}"/><circle cx="${f(cx)}" cy="${f(y - 95 * s)}" r="${f(4 * s)}" fill="${OL}"/>`;
  }
  g += `<rect x="${f(x + W * .2)}" y="${f(y - 125 * s)}" width="${f(60 * s)}" height="${f(40 * s)}" fill="#111" stroke="${OL}" stroke-width="${f(ow)}"/><text x="${f(x + W * .2 + 30 * s)}" y="${f(y - 98 * s)}" text-anchor="middle" font-family="Arial Black" font-size="${f(16 * s)}" fill="#4caf7a">$$$</text>`;
  g += `<circle cx="${f(x + W * .2 + 75 * s)}" cy="${f(y - 110 * s)}" r="${f(6 * s)}" fill="#e2574c" stroke="${OL}" stroke-width="${f(ow * .7)}"/><circle cx="${f(x + W * .2 + 75 * s)}" cy="${f(y - 110 * s)}" r="${f(14 * s)}" fill="#e2574c" opacity=".35" filter="url(#glow)"/>`;
  // output tray with bill stack
  g += `<rect x="${f(x + W / 2)}" y="${f(y - 80 * s)}" width="${f(70 * s)}" height="${f(10 * s)}" fill="#6b7682" stroke="${OL}" stroke-width="${f(ow)}"/>`;
  for (let i = 0; i < 6; i++) g += bill(x + W / 2 + 35 * s, y - 84 * s - i * 2.2 * s, s * 2.6, 0);
  return g;
}
function cashPallet(x, y) {   // 120 x 100 pallet of cash bricks
  const s = S(y); let g = box(x, y, 120, 14, '#a0703f', true, 100);
  for (let row = 0; row < 5; row++) g += box(x, y - 14 * s - row * 16 * s, 116, 16, '#7fbf7a', row === 4, 96);
  g += `<path d="M${f(x - 58 * s)} ${f(y - 60 * s)} L${f(x + 58 * s)} ${f(y - 60 * s)}" stroke="#f2c94c" stroke-width="${f(6 * s)}"/>`;
  return g;
}

/* ---------- compose: painter's order by floor y, depth-of-field by distance ---------- */
/* ===== Motion-graphics sample: Google hook (12 s loop, no voice) ===== */
const cl = v => Math.max(0, Math.min(1, v));
const eOut = v => 1 - Math.pow(1 - v, 3);
const eBack = v => { const c = 1.9; v = cl(v); return 1 + (c + 1) * Math.pow(v - 1, 3) + c * Math.pow(v - 1, 2); };
const POST = `<rect width="1920" height="1080" fill="url(#grade)" style="mix-blend-mode:soft-light"/><rect width="1920" height="1080" fill="url(#grade)"/><rect width="1920" height="1080" fill="url(#vig)"/>`;

/* kinetic caption: words pop in one by one, key words yellow + bigger */
function kcap(words, t0, t, y = 1000, size = 84) {
  const cx2 = window._cx || (window._cx = document.createElement('canvas').getContext('2d'));
  const meas = (txt, sz) => { cx2.font = `${sz}px 'Caveat Brush', 'Comic Sans MS'`; return cx2.measureText(txt).width + sz * 0.32; };
  words = words.filter(Boolean); let tot = words.reduce((a, w) => a + meas(w.replace('*', ''), w.startsWith('*') ? size * 1.25 : size), 0); if (tot > 1720) size *= 1720 / tot;
  let x = 0; const ws = words.map(w => { const key = w.startsWith('*'); const txt = key ? w.slice(1) : w; const sz = key ? size * 1.25 : size; const wd = meas(txt, sz); const o = { txt, key, sz, x, wd }; x += wd; return o; });
  const x0 = 960 - x / 2; let g = '';
  ws.forEach((w, i) => {
    const p = (t - t0 - i * 0.16) / 0.3; if (p <= 0) return;
    const s = eBack(p), cx = x0 + w.x + w.wd / 2, wob = w.key ? Math.sin(t * 8) * 3 : 0;
    g += `<g transform="translate(${f(cx)} ${y}) rotate(${f(wob)}) scale(${f(s)})"><text text-anchor="middle" class="cap" style="font-size:${w.sz}px;${w.key ? 'fill:#ffd84d' : ''}">${w.txt}</text></g>`;
  });
  return g;
}

/* animated search bar */
function searchBar(t, t0, text) {
  const p = eBack((t - t0) / 0.5); if (p <= 0) return '';
  const n = Math.floor(cl((t - t0 - 0.5) / 1.8) * text.length), cur = (Math.floor(t * 2.5) % 2) ? '|' : '';
  return `<g transform="translate(960 200) scale(${f(p)})" filter="url(#drop)">
    <rect x="-620" y="-60" width="1240" height="120" rx="60" fill="#fff" stroke="${OL}" stroke-width="8"/>
    <circle cx="-540" cy="-6" r="24" fill="none" stroke="#777" stroke-width="9"/><line x1="-522" y1="12" x2="-500" y2="34" stroke="#777" stroke-width="10" stroke-linecap="round"/>
    <text x="-470" y="20" font-family="Arial" font-size="54" fill="#222">${text.slice(0, n)}${cur}</text>
    <rect x="390" y="-40" width="200" height="80" rx="40" fill="#2d5aa0"/><text x="490" y="16" text-anchor="middle" font-family="Arial Black" font-size="34" fill="#fff">FREE</text></g>`;
}

/* rolling money counter with comma grouping */
function counter(t, t0, dur, target) {
  const v = Math.round(eOut(cl((t - t0) / dur)) * target);
  return '$' + v.toLocaleString('en-US');
}

function bedroom() {
  const wy = 600;
  return room(wy, '#2b3a5c', '#1a2238', '#5a4636', '#3a2c22', false) + `
  <g>${[...Array(9)].map((_, i) => `<line x1="${f(VPX + (i - 4) * 140 * S(wy))}" y1="${wy}" x2="${f(VPX + (i - 4) * 140 * S(1080))}" y2="1080" stroke="#000" stroke-opacity=".12" stroke-width="4"/>`).join('')}</g>
  <rect x="1250" y="110" width="460" height="330" fill="#0f1a33" stroke="${OL}" stroke-width="7"/>
  <circle cx="1600" cy="190" r="40" fill="#fff4d6"/><circle cx="1600" cy="190" r="80" fill="#fff4d6" opacity=".12"/>
  ${[[1300, 160], [1380, 250], [1460, 140], [1520, 330], [1680, 380]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3" fill="#fff"/>`).join('')}
  <line x1="1480" y1="110" x2="1480" y2="440" stroke="${OL}" stroke-width="7"/><line x1="1250" y1="275" x2="1710" y2="275" stroke="${OL}" stroke-width="7"/>
  <rect x="200" y="150" width="200" height="140" fill="#e2574c" stroke="${OL}" stroke-width="6" transform="rotate(-4 300 220)"/>
  <text x="300" y="235" text-anchor="middle" font-family="Arial Black" font-size="40" fill="#fff" transform="rotate(-4 300 220)">MAX</text>`;
}
function bed(x, y) { const s = S(y); return box(x, y, 200, 50, '#5a6b8c', true, 90) + `<rect x="${f(x - 100 * s)}" y="${f(y - 95 * s)}" width="${f(16 * s)}" height="${f(95 * s)}" fill="#7a5236" stroke="${OL}" stroke-width="5"/><rect x="${f(x - 80 * s)}" y="${f(y - 66 * s)}" width="${f(50 * s)}" height="${f(16 * s)}" rx="${f(8 * s)}" fill="#fff" stroke="${OL}" stroke-width="5"/>`; }
function desk(x, y, glow) {
  const s = S(y);
  return box(x, y, 120, 75, 'url(#wood)', true, 60) + `
  <rect x="${f(x - 30 * s)}" y="${f(y - 75 * s - 24 * s)}" width="${f(36 * s)}" height="${f(24 * s)}" fill="#2a2f3a" stroke="${OL}" stroke-width="5"/>
  <rect x="${f(x - 28 * s)}" y="${f(y - 75 * s - 22 * s)}" width="${f(32 * s)}" height="${f(20 * s)}" fill="#9fd0ff" opacity="${f(0.7 + glow * 0.3)}"/>
  <ellipse cx="${f(x - 12 * s)}" cy="${f(y - 85 * s)}" rx="${f(70 * s)}" ry="${f(45 * s)}" fill="#9fd0ff" opacity="${f(0.12 + glow * 0.08)}" filter="url(#glow)"/>`;
}

function scene1(t) {
  const zoom = 1 + t * 0.008, face = t > 3.1 ? 'shock' : 'happy';
  const bob = Math.sin(t * 3) * 3;
  const world = `<g filter="url(#b2)">${bedroom()}</g>
   <g filter="url(#b1)">${bed(1450, 760)}</g>
   ${desk(1150, 930, Math.sin(t * 6) * .5 + .5)}
   <g transform="translate(0 ${f(bob)})">${person({ x: 700, y: 1010, kind: 'max', H: 140, top: '#f2c230', pants: '#2d5aa0', face, look: 1, arm: t > 3.1 ? 'shock' : 'point' })}</g>`;
  return `<g transform="translate(960 540) scale(${f(zoom)}) translate(-960 -540)">${world}</g>${POST}
   ${searchBar(t, 0.4, 'how does google make money?')}
   ${t < 3.1 ? kcap(['It\'s', '*FREE...'], 1.0, t) : kcap(['so', 'how', 'is', 'it', '*RICH?'], 3.1, t)}`;
}

function scene2(t) {   // t local 0..6
  const shake = t > 3.2 ? Math.max(0, 1 - (t - 3.2) / 0.6) * 18 : 0;
  const sx = Math.sin(t * 90) * shake, sy = Math.cos(t * 70) * shake;
  let rain = '';
  for (let i = 0; i < 26; i++) {
    const sp = 0.25 + (i * 37 % 10) / 20, x = (i * 173) % 1920, y = ((t * 260 * sp + i * 97) % 1300) - 120;
    rain += bill(x, y, 3 + (i % 3), (t * 60 * (i % 2 ? 1 : -1) + i * 30) % 360);
  }
  const lab = eOut(cl(t / 0.5)), stamp = cl((t - 3.2) / 0.25);
  const ss = 3 - 2 * eOut(stamp);
  // bar chart of revenue split builds in at t>4
  const bars = [['Search', 198, '#4caf7a'], ['Cloud', 43, '#2d5aa0'], ['YouTube', 36, '#e2574c'], ['Other', 73, '#9aa3ab']];
  let chart = '';
  bars.forEach(([n, v, c], i) => {
    const p = eOut(cl((t - 4.1 - i * 0.15) / 0.5)), h = v * 1.6 * p, x = 1180 + i * 175;
    chart += `<rect x="${x}" y="${f(940 - h)}" width="110" height="${f(h)}" fill="${c}" stroke="${OL}" stroke-width="6"/><rect x="${x + 10}" y="${f(946 - h)}" width="22" height="${f(Math.max(0, h - 12))}" fill="#fff" opacity=".3"/>
      <text x="${x + 55}" y="985" text-anchor="middle" font-family="Arial Black" font-size="24" fill="#fff" opacity="${f(p)}">${n}</text>
      <text x="${x + 55}" y="${f(925 - h)}" text-anchor="middle" font-family="Arial Black" font-size="30" fill="#fff" opacity="${f(p)}">$${Math.round(v * p)}B</text>`;
  });
  return `<g transform="translate(${f(sx)} ${f(sy)})">
   <rect width="1920" height="1080" fill="#0f2a1c"/>
   <g opacity=".08">${[...Array(20)].map((_, i) => `<line x1="${i * 100}" y1="0" x2="${i * 100}" y2="1080" stroke="#fff" stroke-width="2"/><line x1="0" y1="${i * 60}" x2="1920" y2="${i * 60}" stroke="#fff" stroke-width="2"/>`).join('')}</g>
   <g opacity=".55">${rain}</g>
   <g opacity="${f(lab)}" transform="translate(0 ${f((1 - lab) * 30)})"><text x="960" y="240" text-anchor="middle" font-family="Arial Black" font-size="46" fill="#bfe8c9">GOOGLE'S PARENT COMPANY · ONE YEAR</text></g>
   <text x="960" y="430" text-anchor="middle" font-family="Arial Black" font-size="150" fill="#fff" stroke="${OL}" stroke-width="10" paint-order="stroke" style="font-variant-numeric:tabular-nums">${counter(t, 0.4, 2.6, 350e9)}</text>
   ${stamp > 0 ? `<g transform="translate(800 680) rotate(-8) scale(${f(ss)})" opacity="${f(cl(stamp * 2))}">
      <rect x="-380" y="-95" width="760" height="190" rx="18" fill="none" stroke="#ff4a4a" stroke-width="16"/>
      <text x="0" y="40" text-anchor="middle" font-family="Arial Black" font-size="110" fill="#ff4a4a">$1B / DAY</text></g>` : ''}
   ${chart}
   ${person({ x: 190, y: 1080, kind: 'max', H: 140, top: '#f2c230', pants: '#2d5aa0', face: 'shock', look: 1, arm: 'shock' })}
  </g>${POST}${t > 1.2 ? kcap(['Almost', '*ONE', '*BILLION', 'a', 'day!'], 1.2, t, 1040, 70) : ''}`;
}

function flash(t, at) { const d = Math.abs(t - at); return d < 0.25 ? `<rect width="1920" height="1080" fill="#fff" opacity="${f(1 - d / 0.25)}"/>` : ''; }
/* ===== Google video: all 9 sections (silent, timings estimated; retime to voice later) ===== */
const MX = (x, y, face = 'happy', arm = 'down', look = 1) => person({ x, y, kind: 'max', H: 140, top: '#f2c230', pants: '#2d5aa0', face, arm, look });
const AD = (x, y, o = {}) => person(Object.assign({ x, y, H: 175 }, o));
const dur = L => L.reduce((a, b) => a + b[0], 0);
function seq(t, L) { let s = 0; for (let i = 0; i < L.length; i++) { if (t < s + L[i][0] || i === L.length - 1) return { i, t0: s, lt: t - s }; s += L[i][0]; } }
function capOf(t, L) { const q = seq(t, L); return { i: q.i, lt: q.lt, cap: kcap(L[q.i][1].split(' '), q.t0, t) }; }
const pop = (t, t0) => eBack((t - t0) / 0.35);
function cam(t, world, extra, cap, z = 0.006) { const k = 1 + t * z; return `<g transform="translate(960 540) scale(${f(k)}) translate(-960 -540)">${world}</g>${POST}${extra}${cap}`; }
function stampG(t, t0, text, x, y, col = '#ff4a4a', size = 100, rot = -8) {
  const p = cl((t - t0) / 0.25); if (p <= 0) return '';
  const w = text.length * size * 0.72 + 80, s = 3 - 2 * eOut(p);
  return `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${f(s)})" opacity="${f(cl(p * 2))}"><rect x="${-w / 2}" y="${-size * .85}" width="${w}" height="${size * 1.7}" rx="16" fill="#fff" fill-opacity=".85" stroke="${col}" stroke-width="14"/><text x="0" y="${size * .36}" text-anchor="middle" font-family="Arial Black" font-size="${size}" fill="${col}">${text}</text></g>`;
}
function shakeOf(t, t0) { const k = t > t0 ? Math.max(0, 1 - (t - t0) / 0.5) * 16 : 0; return [Math.sin(t * 90) * k, Math.cos(t * 70) * k]; }
function card(x, y, w, h, p, inner, fill = '#fff') { if (p <= 0) return ''; return `<g transform="translate(${x} ${y}) scale(${f(p)})" filter="url(#drop)"><rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="22" fill="${fill}" stroke="${OL}" stroke-width="8"/>${inner}</g>`; }
function arrowP(x1, y1, x2, y2, p, col = '#ffd84d', w = 18) {
  if (p <= 0) return ''; const X = x1 + (x2 - x1) * p, Y = y1 + (y2 - y1) * p, a = Math.atan2(y2 - y1, x2 - x1), L = 46;
  return `<path d="M${x1} ${y1} L${f(X)} ${f(Y)}" stroke="${OL}" stroke-width="${w + 12}" stroke-linecap="round"/><path d="M${x1} ${y1} L${f(X)} ${f(Y)}" stroke="${col}" stroke-width="${w}" stroke-linecap="round"/>
  <path d="M${f(X)} ${f(Y)} L${f(X - L * Math.cos(a - .5))} ${f(Y - L * Math.sin(a - .5))} M${f(X)} ${f(Y)} L${f(X - L * Math.cos(a + .5))} ${f(Y - L * Math.sin(a + .5))}" stroke="${col}" stroke-width="${w}" stroke-linecap="round"/>`;
}
const T = (x, y, s, txt, col = '#fff', anchor = 'middle', fam = 'Arial Black') => `<text x="${x}" y="${y}" text-anchor="${anchor}" font-family="${fam}" font-size="${s}" fill="${col}" stroke="${OL}" stroke-width="${s * .12}" paint-order="stroke">${txt}</text>`;
function darkBG(c1 = '#0f2a1c', c2 = '#123a26') { return `<rect width="1920" height="1080" fill="${c1}"/><radialGradient id="dbg"><stop offset="0" stop-color="${c2}"/><stop offset="1" stop-color="${c1}"/></radialGradient><rect width="1920" height="1080" fill="url(#dbg)"/><g opacity=".07">${[...Array(20)].map((_, i) => `<line x1="${i * 100}" y1="0" x2="${i * 100}" y2="1080" stroke="#fff" stroke-width="2"/><line x1="0" y1="${i * 60}" x2="1920" y2="${i * 60}" stroke="#fff" stroke-width="2"/>`).join('')}</g>`; }
function searchStatic(t, t0, text, y = 200) { return searchBar(t, t0, text).replace('translate(960 200)', `translate(960 ${y})`); }

/* ---------- 1. HOOK ---------- */
const L1 = [[9, ''], [12, ''], [7, 'From something that costs *ZERO dollars?!'], [7, "Let's find out where the *MONEY comes from"]];
function sec1(t) {
  if (t < 9) return scene1(t);
  if (t < 21) return scene2(t - 9);
  const lt = t - 21, c = capOf(t, L1);
  const world = `<g filter="url(#b2)">${bedroom()}</g><g filter="url(#b1)">${bed(1450, 760)}</g>${desk(1150, 930, .7)}${MX(760, 1010, lt < 7 ? 'shock' : 'happy', lt < 7 ? 'shrug' : 'point')}`;
  return cam(lt, world, lt > 7 ? arrowP(1100, 300, 1500, 300, eOut(cl((lt - 7.5) / .6))) + T(1300, 250, 60, 'LET\'S GO!', '#ffd84d') : '', c.cap);
}

/* ---------- 2. YOU ARE THE PRODUCT ---------- */
function street() {
  return room(600, '#8fd0ff', '#d6f0ff', '#cfc9bd', '#9a9488') + `<circle cx="1650" cy="140" r="70" fill="#fff3b0"/><circle cx="1650" cy="140" r="120" fill="#fff3b0" opacity=".25"/>
  ${[[200, '#e9a8a0', 300], [620, '#f2d49b', 360], [1100, '#a8c8e9', 320], [1560, '#b8e0b0', 340]].map(([x, c, h]) => { const s = S(600), w = 380 * s * .8; return `<rect x="${f(x - w / 2)}" y="${f(600 - h)}" width="${f(w)}" height="${h}" fill="${c}" stroke="${OL}" stroke-width="6"/><path d="M${f(x - w / 2 - 20)} ${600 - h} L${x} ${600 - h - 110} L${f(x + w / 2 + 20)} ${600 - h} Z" fill="#8a4a3a" stroke="${OL}" stroke-width="6"/><rect x="${x - 40}" y="${600 - 150}" width="80" height="150" fill="#6b4a32" stroke="${OL}" stroke-width="5"/>${[-1, 1].map(d => `<rect x="${f(x + d * w * .3 - 40)}" y="${600 - h + 50}" width="80" height="70" fill="#cfeaff" stroke="${OL}" stroke-width="5"/>`).join('')}`; }).join('')}`;
}
function stand(x, y) {
  const s = S(y);
  return `${box(x, y, 160, 100, 'url(#wood)', true, 60)}
  <rect x="${f(x - 78 * s)}" y="${f(y - 210 * s)}" width="${f(8 * s)}" height="${f(110 * s)}" fill="#7a5236" stroke="${OL}" stroke-width="5"/><rect x="${f(x + 70 * s)}" y="${f(y - 210 * s)}" width="${f(8 * s)}" height="${f(110 * s)}" fill="#7a5236" stroke="${OL}" stroke-width="5"/>
  ${[...Array(8)].map((_, i) => `<path d="M${f(x - 90 * s + i * 22.5 * s)} ${f(y - 210 * s)} l${f(22.5 * s)} 0 l0 ${f(30 * s)} q${f(-11 * s)} ${f(12 * s)} ${f(-22.5 * s)} 0 Z" fill="${i % 2 ? '#fff' : '#e2574c'}" stroke="${OL}" stroke-width="4"/>`).join('')}
  <rect x="${f(x - 60 * s)}" y="${f(y - 80 * s)}" width="${f(120 * s)}" height="${f(45 * s)}" fill="#fff8d0" stroke="${OL}" stroke-width="4"/>
  <text x="${x}" y="${f(y - 50 * s)}" text-anchor="middle" font-family="Arial Black" font-size="${f(12 * s)}" fill="#e2574c">LEMONADE 50¢</text>
  <rect x="${f(x - 40 * s)}" y="${f(y - 125 * s)}" width="${f(20 * s)}" height="${f(25 * s)}" fill="#ffe680" stroke="${OL}" stroke-width="4"/>`;
}
const L2 = [[6, 'Imagine a *LEMONADE stand'], [5, 'You sell lemonade. *SIMPLE.'], [7, 'Google does NOT sell search to *YOU'], [8, 'It sells your *ATTENTION'], [5, "Wait... I'm the *LEMONADE?!"], [7, '*YOU are the *PRODUCT'], [7, 'Advertisers pay for your *EYES']];
function sec2(t) {
  const c = capOf(t, L2), i = c.i, lt = c.lt;
  if (i <= 1) return cam(t, `<g filter="url(#b2)">${street()}</g>${MX(980, 870, 'happy', i ? 'point' : 'down')}${stand(980, 900)}`, '', c.cap);
  // MG board
  const sh = shakeOf(t, 31.2);
  let mg = darkBG('#1b2238', '#283456');
  mg += card(480, 470, 380, 300, pop(t, 11.2), `${T(0, 20, 90, 'YOU')}`, '#f2c230');
  mg += card(1440, 470, 380, 300, pop(t, 11.5), `${T(0, 20, 80, 'GOOGLE')}`, '#2d5aa0');
  if (i === 2) mg += arrowP(700, 470, 1210, 470, eOut(cl((lt - .8) / .6))) + (lt > 2 ? `<g transform="translate(955 470) scale(${f(pop(lt, 2))})"><path d="M-80 -80 L80 80 M80 -80 L-80 80" stroke="#ff4a4a" stroke-width="30" stroke-linecap="round"/></g>` : '') + T(955, 380, 46, '$ SEARCH', '#bfe8c9');
  if (i >= 3) {
    mg += card(960, 830, 420, 180, pop(t, 18.5), `${T(0, 18, 64, 'ADVERTISERS')}`, '#4caf7a');
    mg += arrowP(560, 640, 860, 760, eOut(cl((t - 19.5) / .5)), '#ffd84d') + arrowP(1180, 760, 1400, 640, eOut(cl((t - 20) / .5)), '#4caf7a');
    mg += T(640, 700, 40, 'attention', '#ffd84d') + T(1350, 760, 40, '$$$', '#9fd39a');
  }
  if (i === 4) mg += `<g transform="translate(0 ${f(-20 * Math.abs(Math.sin(lt * 6)))})">${MX(300, 1080, 'shock', 'shock')}</g>`;
  if (i === 5) mg += stampG(t, 31.2, 'YOU = PRODUCT', 960, 470, '#ff4a4a', 90);
  if (i === 6) mg += [0, 1, 2].map(k => `<g transform="translate(${400 + k * 560} 200) scale(${f(pop(lt, .3 + k * .25))})"><ellipse rx="90" ry="55" fill="#fff" stroke="${OL}" stroke-width="8"/><circle r="34" fill="#2d5aa0"/><circle r="15" fill="${OL}"/><circle cx="10" cy="-10" r="7" fill="#fff"/></g>`).join('');
  return `<g transform="translate(${f(sh[0])} ${f(sh[1])})">${mg}</g>${POST}${c.cap}`;
}

/* ---------- 3. BOB'S SHOE STORE ---------- */
function shoeStore() {
  let g = room(600, '#f2e6d8', '#cdb79c', '#c9a27a', '#8a6440');
  g += `<rect x="760" y="70" width="400" height="100" rx="12" fill="#2f3a46" stroke="${OL}" stroke-width="6"/><text x="960" y="140" text-anchor="middle" font-family="Arial Black" font-size="56" fill="#ffd84d">BOB'S SHOES</text>`;
  for (const sx of [120, 1340]) for (let r = 0; r < 4; r++) { const y = 230 + r * 95; g += `<rect x="${sx}" y="${y}" width="460" height="14" fill="#8a6440" stroke="${OL}" stroke-width="5"/>`; for (let k = 0; k < 5; k++) g += `<path d="M${sx + 20 + k * 88} ${y} q0 -40 30 -40 l20 0 q30 20 30 40 Z" fill="${['#e2574c', '#2d5aa0', '#4caf7a', '#fff', '#ff9a52'][(k + r) % 5]}" stroke="${OL}" stroke-width="5"/>`; }
  return g;
}
const L3 = [[6, 'Meet *BOB. He sells *SHOES.'], [6, 'Nobody knows his store *EXISTS'], [8, 'Old way: a *TV ad'], [7, "Most people don't want shoes *NOW"], [9, 'Google way: someone *SEARCHES'], [7, 'They want shoes *RIGHT NOW'], [6, 'So Google knows when I *WANT something?'], [7, '*YOU tell Google. Every *SEARCH.']];
function sec3(t) {
  const c = capOf(t, L3), i = c.i, lt = c.lt;
  if (i <= 1) return cam(t, `<g filter="url(#b2)">${shoeStore()}</g>${box(1150, 820, 220, 100, 'url(#wood)', true, 60)}${AD(780, 900, { face: i ? 'worried' : 'neutral', top: '#4caf7a', shirt: false, hair: '#3a2a1a', arm: i ? 'shrug' : 'down' })}`, i ? T(1300, 300, 70, '0 customers', '#ff4a4a') : '', c.cap);
  if (i <= 3) { // TV with 100 people
    let g = darkBG('#20202a', '#2c2c3a') + `<rect x="260" y="140" width="700" height="460" rx="30" fill="#111" stroke="${OL}" stroke-width="10"/><rect x="290" y="170" width="640" height="400" rx="12" fill="#2d5aa0"/>${T(610, 400, 60, "BOB'S SHOES!", '#ffd84d')}`;
    for (let k = 0; k < 100; k++) { const px = 1100 + (k % 10) * 72, py = 170 + Math.floor(k / 10) * 80, on = i === 3 && [23, 57, 81].includes(k), p = cl((t - 12.5 - k * .02) / .3); if (p <= 0) continue; g += `<g transform="translate(${px} ${py}) scale(${f(p)})"><circle r="16" cy="-14" fill="${on ? '#4caf7a' : '#9aa3ab'}" stroke="${OL}" stroke-width="4"/><path d="M-22 26 Q-22 4 0 4 Q22 4 22 26 Z" fill="${on ? '#4caf7a' : '#9aa3ab'}" stroke="${OL}" stroke-width="4"/></g>`; }
    if (i === 3) g += T(1460, 1000 - 60, 60, 'only 3 want shoes', '#4caf7a');
    return g + POST + c.cap;
  }
  if (i <= 5) { // search ad
    let g = darkBG('#1b2238', '#283456') + searchStatic(t, 27.1, 'best running shoes near me', 200);
    const p = pop(t, 30), glow = .5 + .5 * Math.sin(t * 6);
    g += card(960, 520, 1100, 200, p, `<rect x="-530" y="-80" width="70" height="40" rx="8" fill="#ffd84d"/><text x="-495" y="-50" text-anchor="middle" font-family="Arial Black" font-size="26">Ad</text>${T(-440, -40, 52, "Bob's Shoes – Running Shoes Sale", '#2d5aa0', 'start', 'Arial')}<text x="-440" y="30" font-family="Arial" font-size="38" fill="#444">2 min away · Open now</text>`);
    g += `<rect x="400" y="410" width="1120" height="220" rx="26" fill="none" stroke="#ffd84d" stroke-width="10" opacity="${f(p > 0 ? glow : 0)}"/>`;
    for (let k = 0; k < 3; k++) g += card(960, 720 + k * 90, 1000, 70, pop(t, 30.6 + k * .2), `<text x="-460" y="12" font-family="Arial" font-size="34" fill="#999">other result ${k + 1}</text>`, '#e8e8ec');
    if (i === 5) g += stampG(t, 36.5, 'RIGHT NOW', 1500, 230, '#4caf7a', 70, 8);
    return g + POST + c.cap;
  }
  return cam(lt, `<g filter="url(#b2)">${shoeStore()}</g>${AD(1300, 820, { face: 'happy', top: '#4caf7a', shirt: false, hair: '#3a2a1a', look: -1 })}${MX(650, 1020, i === 6 ? 'shock' : 'happy', i === 6 ? 'shrug' : 'point')}`, '', c.cap);
}

/* ---------- 4. THE AUCTION ---------- */
function hall() { return room(600, '#7a1f2b', '#3e0d14', '#5a3a2a', '#2e1c14') + [...Array(12)].map((_, k) => `<rect x="${k * 160}" y="0" width="80" height="600" fill="#000" opacity=".12"/>`).join('') + `<ellipse cx="960" cy="0" rx="500" ry="300" fill="url(#lamp)"/>`; }
const L4 = [[7, 'Google runs an *AUCTION'], [8, 'Highest bid goes to the *TOP'], [7, 'Faster than a *BLINK'], [6, 'Billions of times a *DAY'], [6, 'Google gets paid when you *CLICK'], [9, 'Some words cost *CENTS...'], [8, '*$50 for ONE click!']];
function sec4(t) {
  const c = capOf(t, L4), i = c.i, lt = c.lt;
  if (i <= 1) {
    const bids = [['$0.80', '#9aa3ab'], ['$1.20', '#2d5aa0'], ['$2.50', '#4caf7a']];
    let w = `<g filter="url(#b2)">${hall()}</g>${box(960, 700, 160, 120, 'url(#wood)', true, 60)}`;
    let fg = '';
    bids.forEach(([b, col], k) => {
      const x = 500 + k * 460, up = i === 1 && k === 2 ? Math.min(1, lt / .6) : 0;
      w += AD(x, 900, { face: k === 2 && i === 1 ? 'happy' : 'neutral', top: ['#55595f', '#3b4d70', '#4caf7a'][k], tie: '#ffd84d', hair: ['#3a2a1a', '#e8c35a', '#6b3b1f'][k], arm: 'shock', look: k === 0 ? 1 : k === 2 ? -1 : 1 });
      fg += card(x, 330 - up * 40, 260 * (1 + up * .25), 150 * (1 + up * .25), pop(t, 1 + k * .4), T(0, 30, 80 * (1 + up * .2), b, col));
    });
    if (i === 1) fg += stampG(t, 7.6, 'WINNER', 1420, 160, '#4caf7a', 60, 6);
    return cam(t, w, fg, c.cap);
  }
  if (i <= 3) {
    let g = darkBG('#1b2238', '#283456');
    const ms = Math.min(200, (t - 15) * 400);
    g += `<g transform="translate(960 420)"><circle r="220" fill="#fff" stroke="${OL}" stroke-width="12"/><path d="M0 0 L0 -180" stroke="${OL}" stroke-width="14" stroke-linecap="round" transform="rotate(${f(ms * 1.8)})"/><circle r="18" fill="#e2574c"/></g>${T(960, 760, 110, (ms / 1000).toFixed(2) + ' sec', '#ffd84d')}`;
    if (i === 3) g += T(960, 180, 80, counter(t, 22, 2.5, 8500000000).slice(1) + ' searches', '#9fd39a');
    return g + POST + c.cap;
  }
  let g = darkBG();
  if (i === 4) { g += searchStatic(t, 28.1, 'running shoes', 250) + `<g transform="translate(${f(1100 + Math.max(0, 1 - lt / 1.5) * 300)} ${f(600 + Math.max(0, 1 - lt / 1.5) * 200)})"><path d="M0 0 L0 90 L22 70 L40 105 L55 98 L38 63 L66 63 Z" fill="#fff" stroke="${OL}" stroke-width="6"/></g>`; if (lt > 1.6) g += stampG(t, 28 + 1.6, '+$1.20', 1400, 600, '#4caf7a', 90, 8); }
  if (i >= 5) {
    const tags = [['pizza', '$0.50', '#9aa3ab'], ['shoes', '$1.20', '#2d5aa0'], ['lawyer', '$9', '#ff9a52'], ['car insurance', '$50+', '#e2574c']];
    tags.forEach(([w, p], k) => { const big = i === 6 && k === 3; g += card(300 + k * 440, 480 + Math.sin(t * 3 + k) * 10, big ? 460 : 380, big ? 340 : 260, pop(t, 34.2 + k * .5) * (big ? 1.1 : 1), `${T(0, -40, 48, w, '#222', 'middle', 'Arial')}${T(0, 60, 96, p, tags[k][2])}`); });
    if (i === 6) g += stampG(t, 43.4, 'ONE CLICK!', 960, 200, '#e2574c', 90);
  }
  return g + POST + c.cap;
}

/* ---------- 5. DATA / SERVER ROOM ---------- */
function rack(x, y, t, seed) { const s = S(y); let g = box(x, y, 70, 200, '#2a2f3a', true, 100); for (let r = 0; r < 10; r++) { g += `<rect x="${f(x - 30 * s)}" y="${f(y - 190 * s + r * 18 * s)}" width="${f(60 * s)}" height="${f(12 * s)}" fill="#1a1e26" stroke="${OL}" stroke-width="2"/>`; const on = Math.sin(t * 5 + r * 1.7 + seed) > 0; g += `<circle cx="${f(x + 20 * s)}" cy="${f(y - 184 * s + r * 18 * s)}" r="${f(2.2 * s)}" fill="${on ? '#4cff9a' : '#1f5a3a'}"/>`; } return g; }
const L5 = [[6, "Google's secret: it *REMEMBERS"], [8, 'Searches, places, *VIDEOS, clicks'], [9, 'Bob shows ads only to *RUNNERS'], [5, "That's kind of *CREEPY"], [8, 'Less waste. More *CUSTOMERS.']];
function sec5(t) {
  const c = capOf(t, L5), i = c.i, lt = c.lt;
  if (i === 0 || i === 3) {
    let w = `<g filter="url(#b2)">${room(560, '#1c2333', '#0e1320', '#2a3140', '#141922')}</g>`;
    const items = [];
    for (const y of [640, 720, 820]) for (const x of [-1, 1]) for (let k = 0; k < 3; k++) items.push([y, VPX + x * (260 + k * 140) * S(y) / S(640) * .6 + x * 120]);
    items.sort((a, b) => a[0] - b[0]).forEach(([y, x], k) => { w += `<g ${y < 700 ? 'filter="url(#b2)"' : y < 800 ? 'filter="url(#b1)"' : ''}>${rack(x, y, t, k)}</g>`; });
    w += MX(960, 1000, i === 3 ? 'shock' : 'happy', i === 3 ? 'shrug' : 'down');
    return cam(lt, w, '', c.cap);
  }
  let g = darkBG('#101826', '#1c2a44');
  g += card(960, 470, 420, 520, pop(t, 6.2), `<circle cy="-130" r="80" fill="#f2c230" stroke="${OL}" stroke-width="7"/>${T(0, 0, 50, 'YOUR PROFILE', '#222', 'middle', 'Arial Black')}` + ['likes running', 'lives in Ohio', 'watches sneaker videos', 'clicked shoe ads'].map((s, k) => `<text x="-170" y="${70 + k * 50}" font-family="Arial" font-size="32" fill="#333" opacity="${f(cl((t - 7 - k * 1.5) / .4))}">✓ ${s}</text>`).join(''));
  if (i === 1) ['⚲', '⌖', '►', '➚'].forEach((e, k) => { const p = eOut(cl((lt - k * 1.5) / 1)), sx = [200, 1720, 200, 1720][k], sy = [250, 250, 800, 800][k]; if (p < 1) g += `<text x="${f(sx + (960 - sx) * p)}" y="${f(sy + (470 - sy) * p)}" font-size="${f(110 - 50 * p)}" text-anchor="middle">${e}</text>`; });
  if (i >= 2) {
    const steps = ['everyone', 'runners', 'in his city', 'on weekends'];
    steps.forEach((s, k) => { const p = pop(t, 14.3 + k * 1.2 + (i === 4 ? -99 : 0)); const w = 720 - k * 150; g += `<g transform="translate(1500 ${200 + k * 150}) scale(${f(p)})"><rect x="${-w / 2 * .55}" y="-55" width="${w * .55}" height="110" rx="14" fill="${['#9aa3ab', '#2d5aa0', '#ff9a52', '#4caf7a'][k]}" stroke="${OL}" stroke-width="6"/>${T(0, 16, 40, s)}</g>`; });
    g = g.replace('translate(960 470)', 'translate(560 470)');
  }
  if (i === 4) g += stampG(t, 28.4, '+ CUSTOMERS', 960, 900, '#4caf7a', 70, -4);
  return g + POST + c.cap;
}

/* ---------- 6. FREE APPS + PIE ---------- */
const L6 = [[6, 'Search is only the *START'], [8, 'YouTube, Maps, Gmail, *ANDROID...'], [5, 'Why give it away *FREE?'], [8, 'Every app is a *DOOR to more ads'], [10, 'Search brings over *HALF the money']];
function appIcon(k, x, y, p) { const [n, c, sym] = [['YouTube', '#e2574c', '►'], ['Maps', '#4caf7a', '⌖'], ['Gmail', '#fff', '✉'], ['Chrome', '#f2c94c', '◎'], ['Android', '#7fbf7a', '☺'], ['Search', '#2d5aa0', '⚲']][k]; return `<g transform="translate(${x} ${y}) scale(${f(p)})" filter="url(#drop)"><rect x="-90" y="-90" width="180" height="180" rx="40" fill="${c}" stroke="${OL}" stroke-width="8"/><text y="30" text-anchor="middle" font-size="90">${sym}</text>${T(0, 140, 38, n)}</g>`; }
function sec6(t) {
  const c = capOf(t, L6), i = c.i, lt = c.lt;
  if (i <= 3) {
    let g = `<g filter="url(#b2)">${bedroom()}</g>${desk(1250, 930, .8)}${MX(820, 1010, i === 2 ? 'shock' : 'happy', i === 2 ? 'shrug' : 'down')}`;
    let fg = '';
    const pos = [[300, 260], [620, 180], [960, 150], [1300, 180], [1620, 260], [960, 420]];
    pos.forEach(([x, y], k) => { const p = k === 5 ? pop(t, .4) : pop(t, 6.2 + k * .9); fg += appIcon(k, x, y + Math.sin(t * 2 + k) * 8, p); });
    if (i === 3) pos.slice(0, 5).forEach(([x, y]) => { fg += arrowP(x, y + 100, 960, 340, eOut(cl((lt - .5) / .6)), '#ffd84d', 10); });
    return cam(t, g, fg, c.cap, .004);
  }
  let g = darkBG('#1b2238', '#283456');
  const parts = [['Search', 57, '#4caf7a'], ['Cloud', 12, '#2d5aa0'], ['YouTube ads', 10, '#e2574c'], ['Other', 21, '#9aa3ab']];
  let a0 = -Math.PI / 2; const P = eOut(cl(lt / 2));
  parts.forEach(([n, v, col], k) => {
    const a1 = a0 + v / 100 * Math.PI * 2 * P, big = a1 - a0 > Math.PI ? 1 : 0, ex = k === 0 ? 30 * cl((lt - 2.5) / .4) : 0, am = (a0 + a1) / 2;
    const cx = 760 + Math.cos(am) * ex, cy = 540 + Math.sin(am) * ex, R = 330;
    if (a1 > a0) g += `<path d="M${f(cx)} ${f(cy)} L${f(cx + R * Math.cos(a0))} ${f(cy + R * Math.sin(a0))} A${R} ${R} 0 ${big} 1 ${f(cx + R * Math.cos(a1))} ${f(cy + R * Math.sin(a1))} Z" fill="${col}" stroke="${OL}" stroke-width="8"/>`;
    g += `<g opacity="${f(cl((lt - 2 - k * .3) / .3))}"><rect x="1250" y="${300 + k * 120}" width="60" height="60" rx="10" fill="${col}" stroke="${OL}" stroke-width="5"/>${T(1340, 350 + k * 120, 52, `${n} ${v}%`, '#fff', 'start')}</g>`;
    a0 = a1;
  });
  g += stampG(t, 37.5, 'OVER HALF', 760, 150, '#4caf7a', 70, -6);
  return g + POST + c.cap;
}

/* ---------- 7. $20B TO BE DEFAULT ---------- */
function office() { return room(620, '#6f7c88', '#3b434c', '#7a5a40', '#4a3424') + `<rect x="1080" y="70" width="760" height="460" fill="#1d2b44" stroke="${OL}" stroke-width="8"/>${[1100, 1200, 1290, 1420, 1520, 1660, 1760].map((x, k) => `<rect x="${x}" y="${300 - (k % 3) * 60}" width="80" height="${230 + (k % 3) * 60}" fill="#0e1628"/>`).join('')}<line x1="1460" y1="70" x2="1460" y2="530" stroke="${OL}" stroke-width="8"/><ellipse cx="600" cy="30" rx="420" ry="220" fill="url(#lamp)"/>`; }
const L7 = [[7, 'iPhone search uses *GOOGLE'], [9, 'Google paid Apple about *$20 BILLION'], [6, 'In *ONE year'], [6, 'To make even *MORE?!'], [8, 'Being *FIRST is worth more']];
function sec7(t) {
  const c = capOf(t, L7), i = c.i, lt = c.lt;
  if (i === 0) {
    let g = darkBG('#1b2238', '#283456') + `<rect x="760" y="120" width="400" height="760" rx="60" fill="#222" stroke="${OL}" stroke-width="12"/><rect x="790" y="170" width="340" height="660" rx="30" fill="#f4f6fa"/>`;
    g += `<g transform="translate(960 320) scale(${f(pop(t, .8))})"><rect x="-150" y="-36" width="300" height="72" rx="36" fill="#fff" stroke="${OL}" stroke-width="5"/><text x="-110" y="12" font-family="Arial" font-size="28" fill="#555">Search with Google</text></g>`;
    g += lt > 2 ? arrowP(1500, 300, 1170, 320, eOut(cl((lt - 2) / .5))) + T(1560, 260, 54, 'DEFAULT', '#ffd84d') : '';
    return g + POST + c.cap;
  }
  const s = S(860), chq = pop(t, 7.5);
  let w = `<g filter="url(#b2)">${office()}</g>${AD(720, 860, { face: 'happy', top: '#2b3a55', tie: '#2d5aa0', hair: '#5a3b22', arm: 'hold', look: 1 })}${AD(1200, 860, { face: 'happy', top: '#3c3f44', tie: '#b23a3a', hair: '#d0d0d0', arm: 'hold', look: -1 })}`;
  let fg = card(960, 820, 1000, 300, chq, `<rect x="-470" y="-130" width="940" height="260" rx="10" fill="#e9f5e4"/>${T(-440, -60, 40, 'PAY TO: APPLE', '#2f6b2c', 'start', 'Arial Black')}${T(0, 40, 90, counter(t, 7.8, 2.5, 20000000000), '#2f6b2c')}${T(440, 105, 30, 'FROM: GOOGLE', '#2f6b2c', 'end', 'Arial')}`, '#d4ecd0');
  fg += T(1880, 50, 26, 'Source: US antitrust trial (2022 payment)', '#fff', 'end', 'Arial');
  if (i === 2) fg += stampG(t, 16.3, '1 YEAR', 1550, 250, '#ff4a4a', 80);
  if (i === 3) fg += `<g transform="translate(0 ${f(-15 * Math.abs(Math.sin(lt * 6)))})">${MX(250, 1080, 'shock', 'shock')}</g>`;
  if (i === 4) fg += stampG(t, 28.3, '#1 SPOT', 1550, 250, '#4caf7a', 80, 6);
  return cam(t, w, fg, c.cap, .004);
}

/* ---------- 8. THE WEAK SPOT ---------- */
const L8 = [[7, "But there's a *WEAK spot"], [8, 'About *THREE QUARTERS is ads'], [9, 'What if people ask *AI instead?'], [7, 'Google is racing to add *AI'], [8, 'You pay with *ATTENTION and *DATA']];
function sec8(t) {
  const c = capOf(t, L8), i = c.i, lt = c.lt;
  let g = darkBG('#2a1414', '#3e1c1c');
  if (i === 0 || i === 2 || i === 3) {
    g += `<g transform="translate(960 380)"><rect x="-640" y="-80" width="1280" height="160" rx="80" fill="#fff" stroke="${OL}" stroke-width="10"/><text x="-560" y="22" font-family="Arial" font-size="60" fill="#aaa">Search...</text></g>`;
    const cr = i === 0 ? cl((lt - 1) / 1.5) : 1;
    if (cr > 0) g += `<path d="M960 300 L${f(960 - 40 * cr)} ${f(340 + 20 * cr)} L${f(960 + 30 * cr)} ${f(380 + 10 * cr)} L${f(960 - 50 * cr)} ${f(420 + 30 * cr)} L960 460" fill="none" stroke="${OL}" stroke-width="10" stroke-linejoin="round"/>`;
    if (i >= 2) [0, 1, 2].forEach(k => { g += card(400 + k * 560, 760, 420, 170, pop(t, 15.4 + k * .5), `${T(0, 18, 50, ['AI chatbot', 'Ask AI', 'AI answer'][k], '#7a3fd0', 'middle', 'Arial Black')}`, '#efe6ff'); });
    if (i === 3) g += `<g transform="translate(960 180) scale(${f(pop(lt, .3))})">${T(0, 0, 70, 'GOOGLE + AI', '#ffd84d')}</g>` + arrowP(960, 220, 960, 290, eOut(cl((lt - .6) / .4)));
    return g + POST + c.cap;
  }
  if (i === 1) {
    const p = eOut(cl((lt - .4) / 1.5));
    g += `<rect x="260" y="380" width="1400" height="200" rx="20" fill="#333" stroke="${OL}" stroke-width="8"/><rect x="260" y="380" width="${f(1400 * .75 * p)}" height="200" rx="20" fill="#e2574c" stroke="${OL}" stroke-width="8"/>`;
    g += T(260 + 1400 * .75 * p / 2, 505, 90, Math.round(75 * p) + '% ADS') + T(1560, 505, 60, '25%', '#ccc');
    return g + POST + c.cap;
  }
  g = darkBG('#1b2238', '#283456') + MX(960, 1000, 'happy', 'point', -1);
  g += card(420, 420, 520, 260, pop(t, 31.3), `${T(0, -30, 56, 'YOU PAY:', '#222', 'middle', 'Arial')}${T(0, 60, 64, 'attention + data', '#e2574c')}`);
  g += card(1500, 420, 520, 260, pop(t, 32.2), `${T(0, -30, 56, 'ADVERTISERS PAY:', '#222', 'middle', 'Arial')}${T(0, 60, 90, '$$$', '#4caf7a')}`);
  return g + POST + c.cap;
}

/* ---------- 9. RECAP ---------- */
const L9 = [[5, 'In five-year-old *WORDS:'], [6, 'You search for *FREE'], [7, 'Shops pay Google for *ADS'], [7, 'Google *REMEMBERS what you like'], [7, 'Free apps bring you *BACK'], [7, 'Somebody, somewhere, *PAYS'], [8, '*SUBSCRIBE for more!']];
function sec9(t) {
  const c = capOf(t, L9), i = c.i, lt = c.lt;
  let w = `<g filter="url(#b1)">${room(620, '#e8e0c8', '#c8bc98', '#b08a5a', '#7a5a38')}</g><rect x="160" y="80" width="1080" height="520" rx="10" fill="#fafaf5" stroke="${OL}" stroke-width="10"/><rect x="160" y="590" width="1080" height="20" fill="#9aa3ab" stroke="${OL}" stroke-width="6"/>`;
  ['You search for free', 'Shops pay for ads', 'Google remembers you', 'Free apps bring you back'].forEach((s, k) => {
    const p = cl((t - (5 + [0, 6, 13, 20][k]) - .3) / .5); if (p <= 0) return;
    w += `<g opacity="${f(p)}"><text x="230" y="${200 + k * 110}" font-family="Caveat Brush, Comic Sans MS" font-size="70" fill="#2d5aa0">${k + 1}. ${s}</text><path d="M1120 ${170 + k * 110} l20 22 l40 -45" stroke="#4caf7a" stroke-width="14" fill="none" stroke-linecap="round" opacity="${f(cl((p - .6) / .4))}"/></g>`;
  });
  w += MX(1500, 1000, i === 5 ? 'shock' : 'happy', i >= 1 && i <= 4 ? 'point' : 'down', -1);
  let fg = '';
  if (i === 6) fg += `<g transform="translate(1500 300) scale(${f(pop(lt, .3) * (1 + .05 * Math.sin(lt * 6)))})"><rect x="-230" y="-70" width="460" height="140" rx="20" fill="#e2574c" stroke="${OL}" stroke-width="8"/>${T(0, 22, 60, 'SUBSCRIBE')}</g>` + (lt > 1.2 ? `<path transform="translate(${f(1620 + Math.max(0, 1 - (lt - 1.2)) * 150)} 340)" d="M0 0 L0 90 L22 70 L40 105 L55 98 L38 63 L66 63 Z" fill="#fff" stroke="${OL}" stroke-width="6"/>` : '');
  return cam(t, w, fg, c.cap, .003);
}

/* ---------- timeline ---------- */
