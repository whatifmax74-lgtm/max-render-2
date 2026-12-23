// LAMPLIGHT ENGINE v4 (20 Nov 2026): Ziro-style "every phrase gets a picture" + Epic-style map stage and framed real images.
// Paper card + host "Lampy" (lantern), pop-in icons, handwritten labels, framed public-domain images with captions, map callouts, timeline.
const HF = "'Segoe Print','Comic Sans MS',cursive";      // handwritten labels
const BF = "'Arial Black',Arial,sans-serif";             // bold tags
const PAPER = '#efe6d2', PINK = '#c0392b', BLUE4 = '#2c5aa0';
const ease4 = x => 1 - Math.pow(1 - clamp(x), 3);
const pop4 = (lt, at, d) => { const k = clamp((lt - at) / (d || .35)); return k <= 0 ? 0 : k >= 1 ? 1 : 1 + 0.18 * Math.sin(k * Math.PI) * (1 - k) + (ease4(k) - 1); };
const P4 = (lt, at, g, x, y, s) => { const k = pop4(lt, at); if (k <= 0) return ''; return `<g transform="translate(${x},${y}) scale(${(s || 1) * k})" opacity="${Math.min(1, k * 1.5)}">${g}</g>`; };
// ---------- backgrounds
function paper4(t, o) { o = o || {}; let g = `<rect width="1920" height="1080" fill="${o.c || PAPER}"/>`;
  g += [...Array(40)].map((_, i) => `<circle cx="${hash(i * 7) * 1920}" cy="${hash(i * 11) * 1080}" r="${40 + hash(i) * 120}" fill="#b89a6a" opacity=".035"/>`).join('');
  return g + `<rect width="1920" height="1080" fill="url(#vig4)" opacity=".55"/>`; }
function defs4() { return `<defs><radialGradient id="vig4" cx=".5" cy=".5" r=".75"><stop offset=".6" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#3a2a14" stop-opacity=".6"/></radialGradient><filter id="sh4" x="-10%" y="-10%" width="120%" height="130%"><feDropShadow dx="0" dy="10" stdDeviation="12" flood-opacity=".45"/></filter><filter id="gl4"><feGaussianBlur stdDeviation="14"/></filter></defs>`; }
function black4(t) { return `<rect width="1920" height="1080" fill="#0b0a09"/>` + [...Array(70)].map((_, i) => `<circle cx="${(hash(i * 3 + Math.floor(t * 12)) * 1920)}" cy="${hash(i * 5 + Math.floor(t * 12)) * 1080}" r="${1 + hash(i)}" fill="#fff" opacity=".12"/>`).join(''); }
// ---------- text
const lab4 = (lt, at, txt, x, y, o) => { o = o || {}; const a = clamp((lt - at) / .3); if (a <= 0) return ''; return `<text x="${x}" y="${y}" text-anchor="${o.anchor || 'middle'}" font-family="${o.bold ? BF : HF}" font-size="${o.fs || 44}" fill="${o.col || '#2a2018'}" opacity="${a}" ${o.stroke ? `stroke="${o.stroke}" stroke-width="${o.sw || 8}" paint-order="stroke"` : ''}>${txt}</text>`; };
const tag4 = (lt, at, txt, x, y, col, fs) => { const k = pop4(lt, at); if (k <= 0) return ''; fs = fs || 34; const w = txt.length * fs * .66 + 34; return `<g transform="translate(${x},${y}) scale(${k})"><rect x="${-w / 2}" y="${-fs * .9}" width="${w}" height="${fs * 1.35}" rx="8" fill="${col || PINK}"/><text y="${fs * .22}" text-anchor="middle" font-family="${BF}" font-size="${fs}" fill="#fff">${txt}</text></g>`; };
function type4(lt, at, txt, x, y, fs, col) { const n = Math.floor(clamp((lt - at) / (txt.length * .045)) * txt.length); return `<text x="${x}" y="${y}" text-anchor="middle" font-family="'Courier New',monospace" font-weight="bold" font-size="${fs || 46}" fill="${col || '#e8e2d4'}">${txt.slice(0, n)}${n < txt.length && Math.floor(lt * 3) % 2 ? '▌' : ''}</text>`; }
// Epic-style callout: black box with white text + arrow down to a point
function call4(lt, at, x, y, l1, l2) { const k = pop4(lt, at); if (k <= 0) return ''; const w = Math.max(l1.length, (l2 || '').length) * 19 + 50;
  return `<g transform="translate(${x},${y}) scale(${k})"><path d="M0 0 L-16 -34 L16 -34Z" fill="#111"/><rect x="${-w / 2}" y="${l2 ? -128 : -96}" width="${w}" height="${l2 ? 96 : 64}" fill="#111" stroke="#e8e2d4" stroke-width="2"/><text y="${l2 ? -86 : -54}" text-anchor="middle" font-family="${BF}" font-size="30" fill="#fff">${l1}</text>${l2 ? `<text y="-48" text-anchor="middle" font-family="${BF}" font-size="24" fill="#e8c56a">${l2}</text>` : ''}</g>`; }
// ---------- framed real image (Epic style): slide in, slow Ken Burns inside, caption plate
function frame4(t, lt, src, o) { o = o || {}; const W = o.w || 1180, H = o.h || 760, x = o.x || 960, y = o.y || 520; const k = ease4((lt - (o.at || 0)) / .5); if (k <= 0) return '';
  const zx = 1.04 + (o.kb === undefined ? .1 : o.kb) * clamp(lt / (o.kbd || 10)); const id = 'fc' + Math.round(hash(x + W + src.length) * 1e6);
  const dx = (o.pan || 0) * clamp(lt / (o.kbd || 10)) * W * .08;
  let g = `<g transform="translate(${x + (o.from === 'right' ? (1 - k) * 900 : 0)},${y + (o.from === 'right' ? 0 : (1 - k) * 60)})" opacity="${Math.min(1, k * 1.4)}" filter="url(#sh4)">`;
  g += `<defs><clipPath id="${id}"><rect x="${-W / 2}" y="${-H / 2}" width="${W}" height="${H}"/></clipPath></defs><rect x="${-W / 2 - 14}" y="${-H / 2 - 14}" width="${W + 28}" height="${H + 28 + (o.cap ? 54 : 0)}" fill="#111"/>`;
  g += `<g clip-path="url(#${id})"><image href="img/${src}" x="${-W / 2 * zx + dx}" y="${-H / 2 * zx}" width="${W * zx}" height="${H * zx}" preserveAspectRatio="xMidYMid slice" ${o.dark ? `style="filter:brightness(${o.dark}) contrast(1.3) blur(3px)"` : ''}/></g>`;
  if (o.cap) g += `<text y="${H / 2 + 44}" text-anchor="middle" font-family="${BF}" font-size="26" fill="#f2ead8" letter-spacing="1">${o.cap}</text>`;
  return g + `</g>`; }
// ---------- host "Lampy": small round-headed guide with a glowing lantern (our own character)
function host4(t, x, y, s, o) { o = o || {}; const ex = o.expr || 'neutral', b = Math.sin(t * 2.2) * 3, sw = Math.sin(t * 1.6) * 6;
  const eye = ex === 'shock' ? `<circle cx="-16" cy="-6" r="7" fill="#fff" stroke="#1e140d" stroke-width="3"/><circle cx="16" cy="-6" r="7" fill="#fff" stroke="#1e140d" stroke-width="3"/><circle cx="-16" cy="-6" r="3" fill="#1e140d"/><circle cx="16" cy="-6" r="3" fill="#1e140d"/>` : (Math.floor(t * 1.3 + x) % 5 === 0 && (t * 1.3 % 1) < .15 ? `<path d="M-22 -6 h12 M10 -6 h12" stroke="#1e140d" stroke-width="4"/>` : `<circle cx="-16" cy="-6" r="5" fill="#1e140d"/><circle cx="16" cy="-6" r="5" fill="#1e140d"/>`);
  const mouth = ex === 'shock' ? `<ellipse cx="0" cy="22" rx="9" ry="12" fill="#1e140d"/>` : ex === 'smirk' ? `<path d="M-12 20 Q4 30 16 16" stroke="#1e140d" stroke-width="4" fill="none"/>` : ex === 'sad' ? `<path d="M-12 26 Q0 16 12 26" stroke="#1e140d" stroke-width="4" fill="none"/>` : `<path d="M-12 18 Q0 28 12 18" stroke="#1e140d" stroke-width="4" fill="none"/>`;
  const arm = o.point ? `<path d="M26 60 L96 30" stroke="#1e140d" stroke-width="9" stroke-linecap="round"/><circle cx="100" cy="28" r="9" fill="#f0c8a0" stroke="#1e140d" stroke-width="3"/>` : `<path d="M26 64 L44 120" stroke="#1e140d" stroke-width="9" stroke-linecap="round"/>`;
  let g = `<g transform="translate(${x},${y + b}) scale(${s || 1})" stroke-linejoin="round">`;
  g += `<path d="M-30 50 Q-36 140 -28 170 L28 170 Q36 140 30 50 Q0 40 -30 50Z" fill="#3b4f7a" stroke="#1e140d" stroke-width="4"/><path d="M-30 52 Q0 70 30 52" stroke="#c0392b" stroke-width="10" fill="none"/>`;
  g += `<path d="M-14 170 L-16 230 M14 170 L16 230" stroke="#1e140d" stroke-width="9" stroke-linecap="round"/>`;
  // lantern arm (left) with swinging lantern + glow
  g += `<path d="M-26 64 L-60 110" stroke="#1e140d" stroke-width="9" stroke-linecap="round"/><g transform="rotate(${sw} -62 112)"><line x1="-62" y1="112" x2="-62" y2="132" stroke="#1e140d" stroke-width="3"/><circle cx="-62" cy="160" r="${46 + Math.sin(t * 5) * 3}" fill="#ffcf6a" opacity=".28" filter="url(#gl4)"/><rect x="-80" y="132" width="36" height="50" rx="8" fill="#ffcf6a" stroke="#1e140d" stroke-width="4"/><rect x="-84" y="128" width="44" height="8" fill="#6a4a2a" stroke="#1e140d" stroke-width="3"/><path d="M-62 146 q-6 12 0 22 q6 -10 0 -22" fill="#ff8a20"/></g>`;
  g += arm + `<circle cx="0" cy="0" r="46" fill="#f0c8a0" stroke="#1e140d" stroke-width="4"/>` + eye + mouth + `<path d="M-46 -12 Q-40 -56 0 -56 Q40 -56 46 -12 Q20 -30 0 -28 Q-20 -30 -46 -12Z" fill="#2a1e16" stroke="#1e140d" stroke-width="3"/>`;
  if (o.q) g += `<text x="58" y="-40" font-family="${BF}" font-size="64" fill="${PINK}">?</text>`;
  if (o.say) g += `<g><rect x="60" y="-150" width="${o.say.length * 22 + 40}" height="70" rx="20" fill="#fff" stroke="#1e140d" stroke-width="3"/><path d="M80 -82 L60 -50 L106 -82Z" fill="#fff" stroke="#1e140d" stroke-width="3"/><text x="${80 + o.say.length * 11}" y="-104" text-anchor="middle" font-family="${HF}" font-size="34" fill="#1e140d">${o.say}</text></g>`;
  return g + `</g>`; }
// ---------- icon set (simple, flat, ink outlines)
const I4 = {
  sword: () => `<g stroke="#1e140d" stroke-width="4"><path d="M-6 60 Q-10 -40 10 -120 Q6 -40 6 60Z" fill="#dfe6ec"/><ellipse cx="0" cy="64" rx="24" ry="8" fill="#2a2a2a"/><rect x="-8" y="68" width="16" height="50" rx="4" fill="#1a1a22"/></g>`,
  rifle: () => `<g transform="rotate(-70)" stroke="#1e140d" stroke-width="4"><path d="M-80 0 L60 -4 L60 6 L10 10 L-20 24 L-80 20Z" fill="#7a5232"/><rect x="-10" y="-10" width="150" height="8" fill="#4a4a4a"/><rect x="138" y="-14" width="34" height="5" fill="#c8ccd0"/></g>`,
  cannon: () => `<g stroke="#1e140d" stroke-width="4"><circle cx="-30" cy="20" r="26" fill="#6a4a2a"/><circle cx="34" cy="20" r="26" fill="#6a4a2a"/><path d="M-70 -14 L80 -40 L86 4 L-70 10Z" fill="#3a3a3a"/></g>`,
  soldier: (c) => `<g stroke="#1e140d" stroke-width="4"><rect x="-22" y="-10" width="44" height="60" rx="8" fill="${c || '#1a2240'}"/><circle cx="0" cy="-34" r="22" fill="#e2b68c"/><rect x="-22" y="-62" width="44" height="18" fill="${c || '#1a2240'}"/><rect x="-22" y="-48" width="44" height="6" fill="${PINK}"/><path d="M-12 50 L-14 80 M12 50 L14 80" stroke-width="8"/></g>`,
  samurai: () => `<g stroke="#1e140d" stroke-width="4"><rect x="-24" y="-10" width="48" height="60" rx="8" fill="#5a1e1a"/>${[0, 1, 2].map(i => `<path d="M-24 ${4 + i * 14} L24 ${4 + i * 14}" stroke="#d8a83a" stroke-width="4"/>`).join('')}<circle cx="0" cy="-34" r="22" fill="#e2b68c"/><path d="M-28 -40 Q0 -76 28 -40Z" fill="#202024"/><path d="M-6 -66 L-20 -96 M6 -66 L20 -96" stroke="#f0c030" stroke-width="6"/><path d="M-12 50 L-14 80 M12 50 L14 80" stroke-width="8"/></g>`,
  flag: () => `<g stroke="#1e140d" stroke-width="4"><rect x="-4" y="-80" width="8" height="160" fill="#5a3a22"/><rect x="4" y="-80" width="110" height="74" fill="#fff"/><circle cx="59" cy="-43" r="22" fill="${PINK}" stroke="none"/></g>`,
  coin: () => `<g stroke="#1e140d" stroke-width="4"><ellipse rx="40" ry="16" fill="#e8b83a"/><ellipse cy="-8" rx="40" ry="16" fill="#f8d870"/></g>`,
  rice: () => `<g stroke="#1e140d" stroke-width="4"><ellipse rx="54" ry="38" fill="#d8b878"/><path d="M-46 -12 L46 -12 M-46 12 L46 12" stroke="#8a6a3a" stroke-width="6"/></g>`,
  farm: () => `<g stroke="#1e140d" stroke-width="4"><path d="M-80 30 L80 30 L60 -10 L-60 -10Z" fill="#8ab04a"/>${[0, 1, 2, 3].map(i => `<path d="M${-56 + i * 36} 26 q4 -20 10 -30" stroke="#3a6a2a" stroke-width="5" fill="none"/>`).join('')}<path d="M-30 -10 L-30 -46 L0 -64 L30 -46 L30 -10Z" fill="#c8a868"/></g>`,
  house: () => `<g stroke="#1e140d" stroke-width="4"><rect x="-44" y="-20" width="88" height="56" fill="#a87a4a"/><path d="M-60 -18 L0 -64 L60 -18Z" fill="#c8a868"/><rect x="-12" y="6" width="24" height="30" fill="#4a3220"/></g>`,
  horse: () => `<g stroke="#1e140d" stroke-width="4" transform="scale(.32) translate(0,200)">${horse14(0, 0, 1, 0, {}).replace(/^<g transform="[^"]*"/, '<g')}</g>`,
  bow: () => `<g stroke="#1e140d" stroke-width="5"><path d="M0 -90 Q60 0 0 90" fill="none" stroke="#5a3a1a" stroke-width="10"/><path d="M0 -90 L0 90" stroke="#e8e0cc" stroke-width="2"/><path d="M-40 0 L70 0" stroke="#6a4a2a" stroke-width="5"/><path d="M70 0 l-16 -8 l0 16Z" fill="#888"/></g>`,
  scroll: () => `<g stroke="#1e140d" stroke-width="4"><rect x="-60" y="-50" width="120" height="100" fill="#f4ecd4"/>${[0, 1, 2, 3].map(i => `<path d="M${-40 + i * 24} -34 q6 30 0 64" stroke="#3a3a3a" stroke-width="4" fill="none"/>`).join('')}<rect x="-70" y="-58" width="14" height="116" rx="6" fill="#8a5a2a"/><rect x="56" y="-58" width="14" height="116" rx="6" fill="#8a5a2a"/></g>`,
  fire: (t) => `<g><path d="M-30 30 Q-40 -10 -6 -50 Q-4 -20 10 -30 Q40 0 30 30Z" fill="#ff8a20" stroke="#1e140d" stroke-width="4"/><path d="M-12 30 Q-16 6 2 -16 Q18 6 12 30Z" fill="#ffe070"/></g>`,
  drop: () => `<path d="M0 -50 Q36 0 30 20 Q20 50 0 50 Q-20 50 -30 20 Q-36 0 0 -50Z" fill="#5aa8e0" stroke="#1e140d" stroke-width="4"/>`,
  badge: () => `<g stroke="#1e140d" stroke-width="4"><path d="M0 -50 L40 -30 L36 20 L0 50 L-36 20 L-40 -30Z" fill="#2a4a8a"/><path d="M0 -24 L8 -6 L28 -6 L12 6 L18 26 L0 14 L-18 26 L-12 6 L-28 -6 L-8 -6Z" fill="#f0c030"/></g>`,
  crown: () => `<g stroke="#1e140d" stroke-width="4"><path d="M-50 30 L-50 -20 L-24 6 L0 -34 L24 6 L50 -20 L50 30Z" fill="#f0c030"/><rect x="-50" y="30" width="100" height="14" fill="#d8a020"/></g>`,
  teeth: () => `<g stroke="#1e140d" stroke-width="4"><circle r="70" fill="#f6efe4"/><path d="M-46 -40 q12 -10 24 0 M22 -40 q12 -10 24 0" stroke-width="5" fill="none"/><circle cx="-34" cy="-22" r="6" fill="#1e140d"/><circle cx="34" cy="-22" r="6" fill="#1e140d"/><path d="M-36 18 Q0 58 36 18Z" fill="#141214"/><path d="M-70 -30 Q-80 -90 0 -96 Q80 -90 70 -30 Q40 -70 0 -66 Q-40 -70 -70 -30Z" fill="#141214"/><circle cx="-48" cy="6" r="10" fill="#e89a8a" opacity=".6" stroke="none"/><circle cx="48" cy="6" r="10" fill="#e89a8a" opacity=".6" stroke="none"/></g>`,
  sleeve: () => `<g stroke="#1e140d" stroke-width="3">${['#a82a3a', '#e8b83a', '#2a6a5a', '#6a3a8a'].map((c, i) => `<path d="M${-70 + i * 36} -40 L${-40 + i * 36} -40 L${-30 + i * 36} 50 L${-80 + i * 36} 50Z" fill="${c}"/>`).join('')}</g>`,
  road: () => `<g stroke="#1e140d" stroke-width="4"><path d="M-30 60 L-10 -50 L10 -50 L30 60Z" fill="#8a6a3a"/>${[0, 1, 2].map(i => `<ellipse cx="${-8 + i * 8}" cy="${30 - i * 30}" rx="${12 - i * 2}" ry="5" fill="#5a3a1a"/>`).join('')}</g>`,
  mask: () => `<g stroke="#1e140d" stroke-width="4"><circle r="40" fill="#e2b68c"/><rect x="-42" y="-14" width="84" height="22" fill="#141214"/><circle cx="-16" cy="-3" r="5" fill="#fff"/><circle cx="16" cy="-3" r="5" fill="#fff"/></g>`,
  X: () => `<path d="M-50 -50 L50 50 M50 -50 L-50 50" stroke="${PINK}" stroke-width="18" stroke-linecap="round"/>`,
  check: () => `<path d="M-40 0 L-10 30 L44 -36" stroke="#2a8a3a" stroke-width="16" stroke-linecap="round" fill="none"/>`,
};
const ico4 = (lt, at, k, x, y, s, t) => P4(lt, at, I4[k](t), x, y, (s || 1) * 1.55);
// ---------- timeline bar
function tl4(lt, o) { const x0 = 260, x1 = 1660, y = o.y || 620; const X = yr => x0 + (yr - o.a) / (o.b - o.a) * (x1 - x0);
  let g = `<line x1="${x0}" y1="${y}" x2="${x1}" y2="${y}" stroke="#2a2018" stroke-width="8" stroke-linecap="round"/>`;
  (o.ticks || []).forEach(([yr, txt, at], i) => { const a = clamp((lt - (at || 0)) / .3); if (a <= 0) return; g += `<g opacity="${a}"><line x1="${X(yr)}" y1="${y - 20}" x2="${X(yr)}" y2="${y + 20}" stroke="#2a2018" stroke-width="6"/><text x="${X(yr)}" y="${y + 70}" text-anchor="middle" font-family="${BF}" font-size="38" fill="#2a2018">${yr}</text>${txt ? `<text x="${X(yr)}" y="${y - 40}" text-anchor="middle" font-family="${HF}" font-size="34" fill="${PINK}">${txt}</text>` : ''}</g>`; });
  (o.bars || []).forEach(([a0, a1, col, at, dur]) => { const k = ease4((lt - at) / (dur || 1.5)); if (k <= 0) return; g += `<rect x="${X(a0)}" y="${y - 16}" width="${(X(a1) - X(a0)) * k}" height="32" rx="8" fill="${col}" opacity=".85"/>`; });
  if (o.rewind !== undefined) { const k = ease4((lt - o.rewind) / 2.2); const xx = X(o.b) + (X(o.a) - X(o.b)) * k; g += `<g transform="translate(${xx},${y - 60})"><path d="M30 -20 L-10 0 L30 20Z" fill="${PINK}"/><path d="M60 -20 L20 0 L60 20Z" fill="${PINK}"/></g>`; }
  return g; }
// ---------- map stage helpers on the satellite crops (jpn / kyu)
function stage4(t, lt, r, o) { o = o || {}; let g = `<image href="bm15_${r}.jpg" width="1920" height="1080" preserveAspectRatio="none" ${o.dim ? `style="filter:brightness(${o.dim})"` : ''}/>`;
  if (o.red) JPN21.forEach(p => { g += fillR20(r, p, RED21, clamp((lt - o.red) / .8), { op: .55 }); });
  if (o.grey) g += `<rect width="1920" height="1080" fill="#000" opacity="${.35 * clamp((lt - o.grey) / .6)}"/>`;
  (o.pins || []).forEach(([txt, lon, lat, at, dy]) => { const p = PR15(r, lon, lat); const k = pop4(lt, at); if (k <= 0) return; g += `<g transform="translate(${p[0]},${p[1]})"><circle r="${12 * k}" fill="#ffd040" stroke="#1e140d" stroke-width="4"/></g>` + tag4(lt, at + .15, txt, p[0], p[1] - 40 + (dy || 0), '#111', 30); });
  (o.calls || []).forEach(([lon, lat, at, l1, l2]) => { const p = PR15(r, lon, lat); g += call4(lt, at, p[0], p[1] - 14, l1, l2); });
  (o.icons || []).forEach(([k, lon, lat, at, s]) => { const p = PR15(r, lon, lat); g += ico4(lt, at, k, p[0], p[1], s || .5, t); });
  (o.links || []).forEach(([lon, lat, lon2, lat2, at]) => { const p = PR15(r, lon, lat), q = PR15(r, lon2, lat2); const k = ease4((lt - at) / .8); if (k <= 0) return; g += `<path d="M${p[0]} ${p[1]} L${p[0] + (q[0] - p[0]) * k} ${p[1] + (q[1] - p[1]) * k}" stroke="#ffd040" stroke-width="5" stroke-dasharray="12 10"/>`; });
  return g; }
// full-screen real image with Ken Burns: o.fx/o.fy focus (0..1), zoom z0->z1 over d seconds, optional pan px; caption plate bottom-left
function full4(t, lt, src, o) { o = o || {}; const d = o.d || 3, k = clamp(lt / d), z = (o.z0 || 1.08) + ((o.z1 || 1.2) - (o.z0 || 1.08)) * k;
  const AS = (typeof ASPECT !== 'undefined' && ASPECT[src]) || 16 / 9, W = (AS > 16 / 9 ? 1080 * AS : 1920) * z, H = (AS > 16 / 9 ? 1080 : 1920 / AS) * z, fx = (o.fx === undefined ? .5 : o.fx) + (o.pan || 0) * (k - .5), fy = o.fy === undefined ? .5 : o.fy;
  const x = 960 - fx * W, y = 540 - fy * H; const X = Math.min(0, Math.max(1920 - W, x)), Y = Math.min(0, Math.max(1080 - H, y));
  let g = `<rect width="1920" height="1080" fill="#0b0a09"/><image href="img/${src}" x="${X}" y="${Y}" width="${W}" height="${H}" preserveAspectRatio="xMidYMid slice" ${o.bw ? 'style="filter:grayscale(1) contrast(1.1)"' : ''}/>`;
  g += `<rect width="1920" height="1080" fill="url(#vig4)" opacity=".45"/>`;
  if (o.cap) g += `<g opacity="${clamp(lt / .3)}"><rect x="40" y="968" width="${Math.min(1840, o.cap.length * 21.5 + 44)}" height="62" fill="#111" opacity=".85"/><text x="62" y="1010" font-family="${BF}" font-size="29" fill="#f2ead8" letter-spacing="1">${o.cap}</text></g>`;
  return g; }
// year tag (Epic keeps the year in the corner)
const yr4 = (txt) => `<text x="1860" y="70" text-anchor="end" font-family="Georgia,serif" font-size="40" fill="#fff" stroke="#000" stroke-width="5" paint-order="stroke">${txt}</text>`;
