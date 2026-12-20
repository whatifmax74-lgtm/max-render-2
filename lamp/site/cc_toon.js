// cc_toon.js - Max Explains cartoon character v2: big round head, bean body, 2-segment arms with hands, poses,
// blinking, talking mouth, expressions. Pixel space: x = centre, y = feet line, h = full height in px.
// toon(o) returns svg; HANDS = {f:[x,y], b:[x,y]} (front/back hand) of the last drawn character, for props.
let HANDS = { f: [0, 0], b: [0, 0] };
const POSES = {   // [back arm, front arm], each [upper angle, elbow bend] in degrees; 0 = hanging down, 90 = straight out sideways/forward
  idle: [[8, -6], [8, -6]], point: [[8, -6], [84, 6]], wave: [[8, -6], [150, 35]], shrug: [[55, -115], [55, -115]],
  cheer: [[158, 12], [158, 12]], think: [[8, -6], [35, -150]], head: [[140, 75], [140, 75]], hold: [[20, -70], [30, -85]],
  present: [[8, -6], [58, 30]], give: [[8, -6], [70, -10]], thumb: [[8, -6], [40, -120]], hips: [[45, -100], [45, -100]],
  run: [[0, -90], [0, -90]], walk: [[0, -20], [0, -20]], arms: [[30, -120], [30, -120]], reach: [[95, 0], [95, 0]]
};
function toon(o) {
  const { x, y, h = 900, look = 1, skin = '#f6d5b5', hair = 'short', hairC = '#4a3020', top = '#3e8a5c', kind = 'tee', pants = '#2b3140',
    tie = '#c0392b', face = 'happy', talk = false, t = 0, lt = 9, glasses = false, hat = null, shoes = '#1d1d22', blinkSeed = 0, bob = 1 } = o;
  let pose = o.pose || 'idle';
  const u = v => v * h, ow = Math.max(3, h * .0065), k = cl(lt / .35), ek = eOut(k);
  const lerpP = (a, b) => [a[0] + (b[0] - a[0]) * ek, a[1] + (b[1] - a[1]) * ek];
  let P = POSES[pose] || POSES.idle; P = [lerpP(POSES.idle[0], P[0]), lerpP(POSES.idle[1], P[1])];
  const running = pose === 'run' || pose === 'walk', ph = t * (pose === 'run' ? 11 : 6);
  if (running) { const A = pose === 'run' ? 55 : 25; P = [[P[0][0] + Math.sin(ph) * A, P[0][1]], [P[1][0] - Math.sin(ph) * A, P[1][1]]]; }
  if (pose === 'wave') P[1] = [P[1][0], P[1][1] + Math.sin(t * 9) * 25];
  const by = y - (running ? Math.abs(Math.sin(ph)) * u(.025) : Math.sin(t * 2 + blinkSeed) * u(.004) * bob);
  const headR = u(.19), hcY = by - u(1) + headR, shY = by - u(.6), hipY = by - u(.3), sw = u(.135), hw = u(.12);
  let g = `<ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(u(.17))}" ry="${f(u(.022))}" fill="#000" opacity=".28"/>`;
  // legs
  const legW = u(.06), L = u(.3);
  [-1, 1].forEach((d, i) => {
    const hx = x + d * u(.05); let fx = hx, fy = by;
    if (running) { const a = Math.sin(ph + i * Math.PI) * (pose === 'run' ? .55 : .3); fx = hx + Math.sin(a) * L * look; fy = hipY + Math.cos(a) * L; }
    const kx = (hx + fx) / 2 + (running ? look * u(.03) : 0), ky = (hipY + fy) / 2;
    const pth = `M${f(hx)} ${f(hipY - u(.02))} Q${f(kx)} ${f(ky)} ${f(fx)} ${f(fy - u(.02))}`;
    g += `<path d="${pth}" stroke="${OL}" stroke-width="${f(legW + ow * 2)}" fill="none" stroke-linecap="round"/><path d="${pth}" stroke="${pants}" stroke-width="${f(legW)}" fill="none" stroke-linecap="round"/>`;
    g += `<ellipse cx="${f(fx + look * u(.025))}" cy="${f(fy - u(.012))}" rx="${f(u(.055))}" ry="${f(u(.028))}" fill="${shoes}" stroke="${OL}" stroke-width="${f(ow)}"/>`;
  });
  // arms
  const arm = (side, [a1, a2], front) => {
    const sx = x + side * (sw - u(.02)), sy = shY + u(.03), L1 = u(.15), L2 = u(.14), dir = front ? look : -look;
    const r1 = a1 * Math.PI / 180, r2 = (a1 + a2) * Math.PI / 180;
    const ex = sx + Math.sin(r1) * L1 * dir, ey = sy + Math.cos(r1) * L1, hx = ex + Math.sin(r2) * L2 * dir, hy = ey + Math.cos(r2) * L2;
    const pth = `M${f(sx)} ${f(sy)} L${f(ex)} ${f(ey)} L${f(hx)} ${f(hy)}`, aw = u(.055);
    if (front) HANDS.f = [hx, hy]; else HANDS.b = [hx, hy];
    return `<path d="${pth}" stroke="${OL}" stroke-width="${f(aw + ow * 2)}" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="${pth}" stroke="${kind === 'jacket' ? '#26262b' : top}" stroke-width="${f(aw)}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>` +
      `<circle cx="${f(hx)}" cy="${f(hy)}" r="${f(u(.038))}" fill="${skin}" stroke="${OL}" stroke-width="${f(ow)}"/>` + (pose === 'thumb' && front ? `<rect x="${f(hx - u(.012))}" y="${f(hy - u(.075))}" width="${f(u(.024))}" height="${f(u(.05))}" rx="${f(u(.012))}" fill="${skin}" stroke="${OL}" stroke-width="${f(ow * .8)}"/>` : '');
  };
  const backSide = -look, frontSide = look;
  g += arm(backSide, P[0], false);
  // torso (bean)
  const bodyC = kind === 'jacket' ? '#26262b' : top;
  const tp = `M${f(x - hw)} ${f(hipY + u(.01))} Q${f(x - sw - u(.01))} ${f(shY + u(.12))} ${f(x - sw + u(.02))} ${f(shY + u(.01))} Q${f(x)} ${f(shY - u(.035))} ${f(x + sw - u(.02))} ${f(shY + u(.01))} Q${f(x + sw + u(.01))} ${f(shY + u(.12))} ${f(x + hw)} ${f(hipY + u(.01))} Z`;
  g += `<path d="${tp}" fill="${bodyC}" stroke="${OL}" stroke-width="${f(ow)}"/><path d="${tp}" fill="url(#shadeR)"/>`;
  if (kind === 'suit') g += `<path d="M${f(x - u(.05))} ${f(shY)} L${x} ${f(shY + u(.13))} L${f(x + u(.05))} ${f(shY)} Z" fill="#fff" stroke="${OL}" stroke-width="${f(ow * .7)}"/><path d="M${f(x - u(.013))} ${f(shY + u(.02))} L${f(x + u(.013))} ${f(shY + u(.02))} L${f(x + u(.02))} ${f(shY + u(.17))} L${x} ${f(shY + u(.19))} L${f(x - u(.02))} ${f(shY + u(.17))} Z" fill="${tie}" stroke="${OL}" stroke-width="${f(ow * .6)}"/><path d="M${f(x - u(.055))} ${f(shY + u(.005))} L${f(x - u(.015))} ${f(shY + u(.2))} M${f(x + u(.055))} ${f(shY + u(.005))} L${f(x + u(.015))} ${f(shY + u(.2))}" stroke="${OL}" stroke-opacity=".55" stroke-width="${f(ow * .8)}" fill="none"/>`;
  if (kind === 'jacket') g += `<path d="M${f(x - u(.045))} ${f(shY)} L${f(x - u(.01))} ${f(shY + u(.09))} L${f(x + u(.01))} ${f(shY + u(.09))} L${f(x + u(.045))} ${f(shY)} Z" fill="#111"/><path d="M${f(x - u(.07))} ${f(shY - u(.005))} L${f(x - u(.02))} ${f(shY + u(.1))} M${f(x + u(.07))} ${f(shY - u(.005))} L${f(x + u(.02))} ${f(shY + u(.1))}" stroke="#55555e" stroke-width="${f(ow * 1.6)}" fill="none"/><path d="M${x} ${f(shY + u(.09))} L${x} ${f(hipY)}" stroke="#9a9aa4" stroke-width="${f(ow * .8)}"/><path d="M${f(x - sw + u(.04))} ${f(shY + u(.05))} q${f(u(.01))} ${f(u(.1))} ${f(u(.03))} ${f(u(.17))}" stroke="#fff" stroke-opacity=".35" stroke-width="${f(ow * 2)}" fill="none" stroke-linecap="round"/>`;
  if (kind === 'hoodie') g += `<path d="M${f(x - u(.08))} ${f(shY)} Q${x} ${f(shY + u(.07))} ${f(x + u(.08))} ${f(shY)}" fill="none" stroke="${OL}" stroke-width="${f(ow)}"/><path d="M${f(x - u(.02))} ${f(shY + u(.04))} l0 ${f(u(.07))} M${f(x + u(.02))} ${f(shY + u(.04))} l0 ${f(u(.07))}" stroke="#eee" stroke-width="${f(ow)}" stroke-linecap="round"/><rect x="${f(x - u(.07))}" y="${f(hipY - u(.1))}" width="${f(u(.14))}" height="${f(u(.06))}" rx="${f(u(.02))}" fill="#000" opacity=".15"/>`;
  if (kind === 'tee') g += `<path d="M${f(x - u(.05))} ${f(shY - u(.004))} Q${x} ${f(shY + u(.045))} ${f(x + u(.05))} ${f(shY - u(.004))}" fill="${skin}" stroke="${OL}" stroke-width="${f(ow * .8)}"/>`;
  if (kind === 'apron') g += `<path d="M${f(x - u(.07))} ${f(shY + u(.06))} L${f(x + u(.07))} ${f(shY + u(.06))} L${f(x + u(.09))} ${f(hipY + u(.02))} L${f(x - u(.09))} ${f(hipY + u(.02))} Z" fill="#f3efe4" stroke="${OL}" stroke-width="${f(ow * .8)}"/><path d="M${f(x - u(.07))} ${f(shY + u(.06))} L${f(x - u(.09))} ${f(shY)} M${f(x + u(.07))} ${f(shY + u(.06))} L${f(x + u(.09))} ${f(shY)}" stroke="#f3efe4" stroke-width="${f(ow * 1.5)}"/>`;
  if (kind === 'vest') g += `<path d="M${f(x - u(.09))} ${f(shY + u(.02))} L${f(x - u(.035))} ${f(shY + u(.05))} L${f(x - u(.035))} ${f(hipY)} L${f(x - u(.1))} ${f(hipY)} Z M${f(x + u(.09))} ${f(shY + u(.02))} L${f(x + u(.035))} ${f(shY + u(.05))} L${f(x + u(.035))} ${f(hipY)} L${f(x + u(.1))} ${f(hipY)} Z" fill="#5a3b22" stroke="${OL}" stroke-width="${f(ow * .8)}"/>`;
  // head
  const hx = x + look * u(.01) + (talk ? Math.sin(t * 7) * u(.003) : 0), r = headR;
  if (hair === 'long') g += `<path d="M${f(hx - r * 1.02)} ${f(hcY)} Q${f(hx - r * 1.15)} ${f(hcY + r * 1.35)} ${f(hx - r * .5)} ${f(hcY + r * 1.3)} L${f(hx + r * .5)} ${f(hcY + r * 1.3)} Q${f(hx + r * 1.15)} ${f(hcY + r * 1.35)} ${f(hx + r * 1.02)} ${f(hcY)} Z" fill="${hairC}" stroke="${OL}" stroke-width="${f(ow)}"/>`;
  g += [-1, 1].map(d => `<ellipse cx="${f(hx + d * r * .98)}" cy="${f(hcY + r * .08)}" rx="${f(r * .15)}" ry="${f(r * .22)}" fill="${skin}" stroke="${OL}" stroke-width="${f(ow)}"/>`).join('');
  g += `<circle cx="${f(hx)}" cy="${f(hcY)}" r="${f(r)}" fill="${skin}" stroke="${OL}" stroke-width="${f(ow)}"/><circle cx="${f(hx)}" cy="${f(hcY)}" r="${f(r)}" fill="url(#headLight)" opacity=".6"/>`;
  // hair on top
  const HT = {
    short: `M${f(hx - r * .97)} ${f(hcY - r * .05)} Q${f(hx - r * .95)} ${f(hcY - r * 1.2)} ${f(hx)} ${f(hcY - r * 1.08)} Q${f(hx + r * .95)} ${f(hcY - r * 1.2)} ${f(hx + r * .97)} ${f(hcY - r * .05)} Q${f(hx + r * .75)} ${f(hcY - r * .55)} ${f(hx + look * r * .2)} ${f(hcY - r * .52)} Q${f(hx - r * .7)} ${f(hcY - r * .6)} ${f(hx - r * .97)} ${f(hcY - r * .05)} Z`,
    spiky: `M${f(hx - r * 1.02)} ${f(hcY - r * .02)} L${f(hx - r * 1.1)} ${f(hcY - r * .7)} L${f(hx - r * .78)} ${f(hcY - r * .82)} L${f(hx - r * .7)} ${f(hcY - r * 1.12)} L${f(hx - r * .38)} ${f(hcY - r * 1.02)} L${f(hx - r * .12)} ${f(hcY - r * 1.25)} L${f(hx + r * .12)} ${f(hcY - r * 1.04)} L${f(hx + r * .45)} ${f(hcY - r * 1.22)} L${f(hx + r * .6)} ${f(hcY - r * 1)} L${f(hx + r * .98)} ${f(hcY - r * 1.12)} L${f(hx + r * .92)} ${f(hcY - r * .7)} L${f(hx + r * 1.1)} ${f(hcY - r * .55)} L${f(hx + r * 1)} ${f(hcY - r * .02)} Q${f(hx + r * .8)} ${f(hcY - r * .5)} ${f(hx + r * .3)} ${f(hcY - r * .55)} Q${f(hx - r * .5)} ${f(hcY - r * .62)} ${f(hx - r * 1.02)} ${f(hcY - r * .02)} Z`,
    bald: `M${f(hx - r * 1)} ${f(hcY + r * .1)} Q${f(hx - r * 1.02)} ${f(hcY - r * .45)} ${f(hx - r * .82)} ${f(hcY - r * .55)} L${f(hx - r * .78)} ${f(hcY - r * .2)} Z M${f(hx + r * 1)} ${f(hcY + r * .1)} Q${f(hx + r * 1.02)} ${f(hcY - r * .45)} ${f(hx + r * .82)} ${f(hcY - r * .55)} L${f(hx + r * .78)} ${f(hcY - r * .2)} Z`,
    long: `M${f(hx - r * 1.02)} ${f(hcY + r * .2)} Q${f(hx - r * 1.05)} ${f(hcY - r * 1.2)} ${f(hx)} ${f(hcY - r * 1.1)} Q${f(hx + r * 1.05)} ${f(hcY - r * 1.2)} ${f(hx + r * 1.02)} ${f(hcY + r * .2)} Q${f(hx + r * .6)} ${f(hcY - r * .55)} ${f(hx)} ${f(hcY - r * .62)} Q${f(hx - r * .6)} ${f(hcY - r * .55)} ${f(hx - r * 1.02)} ${f(hcY + r * .2)} Z`,
    curly: [...Array(9)].map((_, i) => { const a = Math.PI * (1.05 + i * .1125); return `M${f(hx + Math.cos(a) * r * .9 + r * .22)} ${f(hcY + Math.sin(a) * r * .9)} a${f(r * .22)} ${f(r * .22)} 0 1 0 ${f(-r * .44)} 0 a${f(r * .22)} ${f(r * .22)} 0 1 0 ${f(r * .44)} 0`; }).join(' '),
    none: ''
  }[hair] || '';
  if (HT) g += `<path d="${HT}" fill="${hairC}" stroke="${OL}" stroke-width="${f(ow)}" stroke-linejoin="round"/>`;
  // face
  const ex = hx + look * r * .18, ey = hcY + r * .12, d = r * .34, er = r * .095;
  const blink = ((t + blinkSeed * 1.7) % 3.7) < .13;
  for (const s of [-1, 1]) {
    if (face === 'shock') g += `<circle cx="${f(ex + s * d)}" cy="${f(ey)}" r="${f(er * 1.8)}" fill="#fff" stroke="${OL}" stroke-width="${f(ow * .9)}"/><circle cx="${f(ex + s * d)}" cy="${f(ey)}" r="${f(er * .7)}" fill="${OL}"/>`;
    else if (blink || face === 'laugh') g += `<path d="M${f(ex + s * d - er * 1.2)} ${f(ey)} q${f(er * 1.2)} ${f(face === 'laugh' ? -er * 1.4 : er * .6)} ${f(er * 2.4)} 0" stroke="${OL}" stroke-width="${f(ow * 1.1)}" fill="none" stroke-linecap="round"/>`;
    else g += `<ellipse cx="${f(ex + s * d)}" cy="${f(ey)}" rx="${f(er)}" ry="${f(er * 1.25)}" fill="${OL}"/><circle cx="${f(ex + s * d + er * .35)}" cy="${f(ey - er * .4)}" r="${f(er * .35)}" fill="#fff"/>`;
  }
  const bw = r * .17, bY = ey - r * .28;
  const B = { happy: [-.25, -.25], neutral: [0, 0], worried: [-.8, .4], shock: [-.8, -.8], angry: [.8, -.5], sad: [-.9, .4], smirk: [.25, -.35], laugh: [-.3, -.3] }[face] || [0, 0];
  g += [-1, 1].map(s => `<path d="M${f(ex + s * d - bw)} ${f(bY + (s < 0 ? B[1] : B[0]) * bw)} L${f(ex + s * d + bw)} ${f(bY + (s < 0 ? B[0] : B[1]) * bw)}" stroke="${OL}" stroke-width="${f(ow * 1.3)}" stroke-linecap="round"/>`).join('');
  const my = hcY + r * .52, mw = r * .26;
  if (talk && Math.sin(t * 15) > -.3) { const op = .4 + .6 * Math.abs(Math.sin(t * 15)); g += `<path d="M${f(ex - mw * .8)} ${f(my - r * .03)} Q${f(ex)} ${f(my + r * .25 * op)} ${f(ex + mw * .8)} ${f(my - r * .03)} Z" fill="#7a2420" stroke="${OL}" stroke-width="${f(ow)}" stroke-linejoin="round"/>`; }
  else g += ({
    happy: `<path d="M${f(ex - mw)} ${f(my - r * .06)} Q${f(ex)} ${f(my + r * .2)} ${f(ex + mw)} ${f(my - r * .06)}" fill="none" stroke="${OL}" stroke-width="${f(ow * 1.2)}" stroke-linecap="round"/>`,
    laugh: `<path d="M${f(ex - mw)} ${f(my - r * .08)} Q${f(ex)} ${f(my + r * .34)} ${f(ex + mw)} ${f(my - r * .08)} Z" fill="#7a2420" stroke="${OL}" stroke-width="${f(ow)}" stroke-linejoin="round"/>`,
    neutral: `<path d="M${f(ex - mw * .7)} ${f(my)} L${f(ex + mw * .7)} ${f(my)}" stroke="${OL}" stroke-width="${f(ow * 1.2)}" stroke-linecap="round"/>`,
    worried: `<path d="M${f(ex - mw)} ${f(my + r * .05)} q${f(mw * .5)} ${f(-r * .08)} ${f(mw)} 0 q${f(mw * .5)} ${f(r * .08)} ${f(mw)} 0" fill="none" stroke="${OL}" stroke-width="${f(ow * 1.2)}" stroke-linecap="round"/>`,
    sad: `<path d="M${f(ex - mw * .8)} ${f(my + r * .1)} Q${f(ex)} ${f(my - r * .1)} ${f(ex + mw * .8)} ${f(my + r * .1)}" fill="none" stroke="${OL}" stroke-width="${f(ow * 1.2)}" stroke-linecap="round"/>`,
    shock: `<ellipse cx="${f(ex)}" cy="${f(my + r * .06)}" rx="${f(mw * .45)}" ry="${f(mw * .6)}" fill="#7a2420" stroke="${OL}" stroke-width="${f(ow)}"/>`,
    angry: `<path d="M${f(ex - mw * .8)} ${f(my + r * .06)} Q${f(ex)} ${f(my - r * .06)} ${f(ex + mw * .8)} ${f(my + r * .06)}" fill="none" stroke="${OL}" stroke-width="${f(ow * 1.4)}" stroke-linecap="round"/>`,
    smirk: `<path d="M${f(ex - mw * .7)} ${f(my + r * .02)} Q${f(ex + mw * .2)} ${f(my + r * .08)} ${f(ex + mw)} ${f(my - r * .1)}" fill="none" stroke="${OL}" stroke-width="${f(ow * 1.2)}" stroke-linecap="round"/>`
  })[face] || '';
  g += [-1, 1].map(s => `<ellipse cx="${f(ex + s * (d + r * .14))}" cy="${f(ey + r * .3)}" rx="${f(r * .13)}" ry="${f(r * .07)}" fill="#ff7a6a" opacity=".35"/>`).join('');
  if (glasses) g += [-1, 1].map(s => `<rect x="${f(ex + s * d - r * .22)}" y="${f(ey - r * .17)}" width="${f(r * .44)}" height="${f(r * .32)}" rx="${f(r * .06)}" fill="#fff" fill-opacity=".12" stroke="${OL}" stroke-width="${f(ow * 1.5)}"/>`).join('') + `<line x1="${f(ex - d + r * .22)}" y1="${f(ey - r * .04)}" x2="${f(ex + d - r * .22)}" y2="${f(ey - r * .04)}" stroke="${OL}" stroke-width="${f(ow * 1.3)}"/>`;
  if (face === 'worried' || face === 'shock') g += o.sweat ? `<path d="M${f(hx + look * -r * .75)} ${f(hcY - r * .5)} q${f(r * .12)} ${f(r * .26)} 0 ${f(r * .32)} q${f(-r * .12)} ${f(-r * .06)} 0 ${f(-r * .32)} Z" fill="#8fd3ff" stroke="${OL}" stroke-width="${f(ow * .7)}"/>` : '';
  if (hat) g += `<path d="M${f(hx - r * .8)} ${f(hcY - r * .5)} Q${f(hx - r * .72)} ${f(hcY - r * 1.4)} ${f(hx)} ${f(hcY - r * 1.4)} Q${f(hx + r * .72)} ${f(hcY - r * 1.4)} ${f(hx + r * .8)} ${f(hcY - r * .5)} Z" fill="${hat}" stroke="${OL}" stroke-width="${f(ow)}"/><ellipse cx="${f(hx)}" cy="${f(hcY - r * .5)}" rx="${f(r * 1.55)}" ry="${f(r * .25)}" fill="${hat}" stroke="${OL}" stroke-width="${f(ow)}"/><path d="M${f(hx - r * .78)} ${f(hcY - r * .72)} L${f(hx + r * .78)} ${f(hcY - r * .72)}" stroke="#3a2414" stroke-width="${f(r * .13)}"/>`;
  g += arm(frontSide, P[1], true);
  if (pose === 'arms') g += `<rect x="${f(x - sw * .9)}" y="${f(shY + u(.1))}" width="${f(sw * 1.8)}" height="${f(u(.06))}" rx="${f(u(.03))}" fill="${bodyC}" stroke="${OL}" stroke-width="${f(ow)}"/>`;
  return g;
}
// cast
const JENSEN = o => toon(Object.assign({ hair: 'spiky', hairC: '#b8bcc5', kind: 'jacket', glasses: true, skin: '#f1cfac', pants: '#222228' }, o));
const BUYER = o => toon(Object.assign({ hair: 'bald', hairC: '#8a6a4a', kind: 'suit', top: '#2e4a7a', tie: '#f29a2e', glasses: true, skin: '#f3d3b2' }, o));
const METAG = o => toon(Object.assign({ hair: 'curly', hairC: '#3a2618', kind: 'hoodie', top: '#7d8ea3', skin: '#efcfae' }, o));
const SELLER = o => toon(Object.assign({ hair: 'short', hairC: '#3b2414', kind: 'apron', top: '#3e8a5c', skin: '#e8be97' }, o));
const MINER = o => toon(Object.assign({ hair: 'short', hairC: '#5a3b22', kind: 'vest', top: '#c9a26a', pants: '#3e5070', hat: '#7a5230', skin: '#efc9a2' }, o));
const INV = o => toon(Object.assign({ kind: 'suit', top: '#3a3f4e', tie: '#b83a3a' }, o));
