// doodle_lib.js - pen-on-paper doodle explainer look (white paper, ink lines that draw themselves, Max in a yellow hoodie)
const f = n => Math.round(n * 100) / 100, cl = v => Math.max(0, Math.min(1, v));
const eOut = v => 1 - Math.pow(1 - cl(v), 3), eBack = v => { v = cl(v); const c = 1.7; return 1 + (c + 1) * Math.pow(v - 1, 3) + c * Math.pow(v - 1, 2); };
const YEL = '#F2C230', INK = '#1b1b1b', RED = '#e2574c', GRN = '#76b900', ORG = '#ff9a3c', BLU = '#4a7bd0';
const DEFS = `<defs><filter id="wob"><feTurbulence type="fractalNoise" baseFrequency=".02" numOctaves="2" seed="3"/><feDisplacementMap in="SourceGraphic" scale="5"/></filter></defs>`;
// reveal: every shape draws its outline, then its fill fades in
function draw(svg, p) { if (p >= 1) return svg; if (p <= 0) return '';
  const off = f(1 - cl(p / .75)), fo = f(cl((p - .55) / .45));
  return svg.replace(/<(path|rect|circle|ellipse|line|polyline|polygon)\b/g, `<$1 pathLength="1" stroke-dasharray="1 1" stroke-dashoffset="${off}" fill-opacity="${fo}"`); }
const prog = (lt, d, dur = .5) => cl((lt - d) / dur);
const svg = inner => `<svg width="1920" height="1080" style="position:absolute;left:0;top:0;overflow:visible">${DEFS}${inner}</svg>`;
const g = (inner, sw = 7) => `<g filter="url(#wob)" stroke="${INK}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" fill="none">${inner}</g>`;
// ---- people ----
const ARMS = {
  idle: 'M-60 -170 L-85 -80 L-80 -10 M60 -170 L85 -80 L80 -10',
  point: 'M-60 -170 L-85 -80 L-80 -10 M60 -170 L150 -230 L230 -250',
  pointL: 'M60 -170 L85 -80 L80 -10 M-60 -170 L-150 -230 L-230 -250',
  up: 'M-60 -170 L-130 -250 L-150 -330 M60 -170 L130 -250 L150 -330',
  hold: 'M-60 -170 L-80 -90 L-10 -70 M60 -170 L80 -90 L10 -70',
  shrug: 'M-60 -170 L-140 -150 L-170 -210 M60 -170 L140 -150 L170 -210',
  thumb: 'M-60 -170 L-85 -80 L-80 -10 M60 -170 L140 -120 L150 -200',
  scratch: 'M-60 -170 L-85 -80 L-80 -10 M60 -170 L130 -260 L70 -340',
  give: 'M-60 -170 L-85 -80 L-80 -10 M60 -170 L160 -150 L250 -150',
  giveL: 'M60 -170 L85 -80 L80 -10 M-60 -170 L-160 -150 L-250 -150',
  dig: 'M-60 -170 L20 -110 L90 -60 M60 -170 L70 -100 L100 -60',
  sad: 'M-60 -170 L-70 -80 L-60 -5 M60 -170 L70 -80 L60 -5'
};
const MOUTHS = { happy: 'M-22 18 Q0 40 22 18', grin: 'M-30 12 Q0 52 30 12 Z', shock: 'M-10 22 a10 13 0 1 0 20 0 a10 13 0 1 0 -20 0', smirk: 'M-18 24 Q4 34 22 16', worried: 'M-20 30 Q0 18 20 30', sad: 'M-22 34 Q0 14 22 34', flat: 'M-18 26 L18 26' };
// o: {shirt, face, arm, hat, glasses, tag, tagC, run (phase), flip, hood, t (for blink/bob), sweat, tie}
function P(x, y, s = 1, o = {}) {
  const t = o.t || 0, face = o.face || 'happy', blink = ((t + x * .001) % 3.7) < .12, bob = Math.sin(t * 2.6 + x) * 3;
  const legs = o.run != null ? (() => { const a = Math.sin(o.run) * 40; return `M-20 0 L${f(-20 + a)} 80 L${f(-20 + a * .5)} 160 M20 0 L${f(20 - a)} 80 L${f(20 - a * .5)} 160`; })() : 'M-30 0 L-40 160 M30 0 L40 160 M-40 160 L-75 165 M40 160 L75 165';
  const eye = face === 'shock' ? 13 : 9, ey = blink ? `<path d="M-42 -300 h20 M22 -300 h20" stroke-width="5"/>` : `<circle cx="-32" cy="-300" r="${eye}" fill="${INK}"/><circle cx="32" cy="-300" r="${eye}" fill="${INK}"/>`;
  const shirt = o.shirt || YEL, hood = o.hood !== false && shirt === YEL;
  let s1 = `<g transform="translate(${f(x)} ${f(y + bob)}) scale(${o.flip ? -s : s} ${s})">${g(`<path d="${legs}"/>
   <path d="M-70 -190 Q0 -215 70 -190 L60 10 Q0 22 -60 10 Z" fill="${shirt}"/>${hood ? '<path d="M-20 -120 L20 -120 L24 -70 L-24 -70 Z" stroke-width="5"/>' : ''}${o.tie ? `<path d="M-10 -188 L10 -188 L16 -110 L0 -90 L-16 -110 Z" fill="${o.tie}" stroke-width="5"/>` : ''}
   <path d="${ARMS[o.arm || 'idle']}"/>
   <circle cx="0" cy="-290" r="95" fill="#fff"/>${o.hair !== false ? '<path d="M-75 -345 Q0 -400 75 -345" stroke-width="6"/>' : ''}${ey}
   ${face === 'worried' || face === 'sad' ? '<path d="M-50 -335 L-15 -325 M50 -335 L15 -325" stroke-width="5"/>' : ''}${face === 'angry' ? '<path d="M-50 -330 L-15 -318 M50 -330 L15 -318" stroke-width="6"/>' : ''}
   ${o.glasses ? '<circle cx="-32" cy="-300" r="24" stroke-width="5"/><circle cx="32" cy="-300" r="24" stroke-width="5"/><path d="M-8 -300 h16" stroke-width="5"/>' : ''}
   <path transform="translate(0 -265)" d="${MOUTHS[face] || MOUTHS.happy}" ${face === 'shock' || face === 'grin' ? 'fill="#fff"' : ''}/>
   ${o.hat ? `<path d="M-110 -360 L110 -360 L60 -380 L60 -430 L-60 -430 L-60 -380 Z" fill="${o.hat}" stroke-width="6"/>` : ''}
   ${o.sweat ? `<path d="M80 -360 q12 22 0 34 q-12 -12 0 -34 Z" fill="#9fd3ff" stroke-width="4"/>` : ''}`)}</g>`;
  if (o.tag) s1 += `<g transform="translate(${f(x)} ${f(y + bob - 460 * s)})"><rect x="${-o.tag.length * 15 - 20}" y="-34" width="${o.tag.length * 30 + 40}" height="60" rx="10" fill="${o.tagC || INK}"/><text x="0" y="10" text-anchor="middle" font-family="Arial Black" font-size="34" fill="#fff">${o.tag}</text></g>`;
  return s1;
}
// ---- props (all drawn in ink, return svg strings) ----
const chip = (x, y, s = 1, glow = 0) => `<g transform="translate(${x} ${y}) scale(${s})">${glow ? `<circle r="${120 + glow * 20}" fill="${YEL}" opacity=".35"/>` : ''}${g(`<rect x="-80" y="-80" width="160" height="160" rx="14" fill="#555"/><rect x="-50" y="-50" width="100" height="100" rx="6" fill="${GRN}"/>
  ${[-55, -20, 20, 55].map(k => `<path d="M${k} -80 v-26 M${k} 80 v26 M-80 ${k} h-26 M80 ${k} h26"/>`).join('')}`)}</g>`;
const box = (x, y, s = 1, col = '#d9b382') => `<g transform="translate(${x} ${y}) scale(${s})">${g(`<rect x="-90" y="-70" width="180" height="140" fill="${col}"/><path d="M-90 -70 L-60 -100 L120 -100 L90 -70 M90 70 L120 40 L120 -100"/><rect x="-30" y="-40" width="60" height="50" fill="#555"/><rect x="-18" y="-28" width="36" height="26" fill="${GRN}"/>`)}</g>`;
const bill = (x, y, s = 1, r = 0) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})">${g(`<rect x="-80" y="-38" width="160" height="76" rx="6" fill="#bfe3b0"/><circle r="22"/>`, 5)}<text x="0" y="12" text-anchor="middle" font-family="Georgia" font-weight="bold" font-size="32" fill="${INK}">$</text></g>`;
const coin = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">${g(`<circle r="34" fill="${YEL}"/>`, 5)}<text x="0" y="12" text-anchor="middle" font-family="Georgia" font-weight="bold" font-size="34" fill="${INK}">$</text></g>`;
const cal = (x, y, s, top, num, col = RED) => `<g transform="translate(${x} ${y}) scale(${s})">${g(`<rect x="-200" y="-200" width="400" height="430" rx="22" fill="#fff"/><rect x="-200" y="-200" width="400" height="100" rx="22" fill="${col}"/><path d="M-120 -230 v60 M120 -230 v60" stroke-width="10"/>`)}
  <text x="0" y="-132" text-anchor="middle" font-family="Caveat Brush" font-size="64" fill="#fff">${top}</text><text x="0" y="140" text-anchor="middle" font-family="Caveat Brush" font-size="${String(num).length > 2 ? 210 : 250}" fill="${INK}">${num}</text></g>`;
const shovel = (x, y, s = 1, r = 0) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})">${g(`<path d="M0 -150 L0 40 M-25 -150 L25 -150"/><path d="M-30 40 L30 40 L22 90 Q0 110 -22 90 Z" fill="#8d6e63"/>`)}</g>`;
const bubble = (x, y, w, h, tx, ty) => g(`<path d="M${x} ${y} h${w} v${h} h${-w * .55} l${tx - (x + w * .45)} ${ty - (y + h)} l${-(tx - (x + w * .45)) - 40} ${-(ty - (y + h))} h${-w * .45 + 40} Z" fill="#fff"/>`);
const ground = (y = 900) => g(`<path d="M-20 ${y} Q480 ${y - 30} 960 ${y} T1940 ${y - 8}"/>`);
const phone = (x, y, s, lt, d) => { const ic = ['#10a37f', RED, YEL, BLU, '#9b59b6', ORG, '#2fb5c9', '#e85d9a', '#7cc35a']; let a = ''; ic.forEach((c, k) => { const p = eBack((lt - d - k * .07) / .3); if (p > 0) a += `<rect x="${-95 + (k % 3) * 70}" y="${-150 + Math.floor(k / 3) * 80}" width="52" height="52" rx="12" fill="${c}" transform="translate(${-95 + (k % 3) * 70 + 26} ${-150 + Math.floor(k / 3) * 80 + 26}) scale(${f(p)}) translate(${95 - (k % 3) * 70 - 26} ${150 - Math.floor(k / 3) * 80 - 26})"/>`; });
  return `<g transform="translate(${x} ${y}) scale(${s})">${g(`<rect x="-130" y="-240" width="260" height="480" rx="36" fill="#fff"/><path d="M-30 210 h60"/>`)}${a}</g>`; };
// ---- text ----
const T = (x, y, txt, o = {}) => { const lt = o.lt ?? 9, d = o.d ?? 0; if (lt < d) return ''; const p = o.noPop ? 1 : eBack((lt - d) / .35);
  return `<div class="${o.hw === false ? '' : 'hw'}" style="position:absolute;left:${x - (o.w || 1400) / 2}px;top:${y}px;width:${o.w || 1400}px;text-align:${o.align || 'center'};font-size:${o.size || 80}px;line-height:1.1;color:${o.col || INK};transform:scale(${f(p)}) rotate(${o.rot || 0}deg);opacity:${f(cl((lt - d) / .15))};${o.font ? `font-family:${o.font};font-weight:900;` : ''}${o.style || ''}">${txt}</div>`; };
const HL = (txt, col, p = 1) => `<span style="background:linear-gradient(90deg,${col}cc ${f(p * 100)}%,transparent ${f(p * 100)}%);background-size:100% 76%;background-position:0 60%;background-repeat:no-repeat;padding:0 4px">${txt}</span>`;
const brand = (x, y, name, col, lt, d, size = 80) => T(x, y, name, { lt, d, col, font: 'Arial Black', hw: false, size, w: 700 });
