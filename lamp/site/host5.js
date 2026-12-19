// LAMPLIGHT host v2 "Lampy": half-body presenter bottom-right, talks (mouth from the voice), blinks, raises his lantern, points at word cards.
// Word cards pop exactly when the narrator says the word (WORDS from Whisper), with an icon.
const KW5 = [ // [token, after(s), text, icon, expr]
 ['1877', 0, 'SEPT 24, 1877', 'flag5', ''], ['army', 3, 'SAMURAI ARMY', 'samurai', ''], ['500', 7, '~500 SAMURAI', 'samurai', ''], ['30', 10, '30,000 SOLDIERS', 'soldier', 'shock'],
 ['rifles', 12, 'RIFLES', 'rifle', ''], ['cannons', 13, '+ CANNONS', 'cannon', 'shock'], ['foreigners', 15, 'FOREIGNERS?', 'X', ''], ['japanese', 16, 'JAPANESE!', 'flag', 'shock'],
 ['government', 19, 'OWN GOVERNMENT', 'seal5', ''], ['700', 20, '700 YEARS', 'samurai', ''], ['10', 24, 'LESS THAN 10 YEARS', 'X', 'shock'], ['warriors', 28, 'WHY?', 'q5', ''],
 ['guns', 30, 'NOT THE GUNS', 'rifle', ''], ['man', 32, 'WHO GAVE THE ORDER?', 'q5', ''], ['beginning', 38, 'BACK TO THE START', 'scroll', ''], ['nobody', 40, 'NOBODY', 'samurai', 'smirk'],
 ['23', 41, '23 MINUTES', 'scroll', 'smirk'], ['thousand', 47, '~1000 AD', 'scroll', ''], ['hayankyo', 51, 'HEIAN-KYO', 'house', ''], ['kyoto', 52.5, '= KYOTO', 'house', ''],
 ['emperor', 54, 'THE EMPEROR', 'crown', ''], ['poems', 57, 'POEMS', 'scroll', 'smirk'], ['teeth', 58, 'BLACK TEETH', 'teeth', 'shock'], ['sleeves', 61, 'SLEEVE COLOURS', 'sleeve', ''],
 ['farms', 63, 'HUGE FARMS', 'farm', ''], ['capital', 67, 'STAYED IN KYOTO', 'house', 'smirk'], ['dirty', 68.5, 'DIRTY ROADS', 'road', ''], ['dangerous', 70, 'DANGEROUS', 'mask', 'shock'],
 ['police', 73, 'NO POLICE', 'badge', ''], ['army', 74, 'NO ARMY', 'soldier', ''], ['bandits', 75, 'BANDITS!', 'fire', 'shock'], ['land', 78, 'LAND', 'farm', ''], ['water', 78.5, '+ WATER', 'drop', ''],
 ['horse', 82, 'RIDE', 'horse', ''], ['bow', 83, 'SHOOT', 'bow', ''], ['sword', 84, 'FIGHT', 'sword', ''], ['guard', 85.5, 'GUARDS', 'samurai', ''], ['poetry', 87.5, 'vs POETRY', 'scroll', 'smirk'],
];
const KWT5 = KW5.map(k => { const w = WORDS.find(w => w[1] === k[0] && w[0] >= k[1]); return w ? [w[0], ...k.slice(2)] : null; }).filter(Boolean);
Object.assign(I4, {
  flag5: () => I4.flag(), q5: () => `<text y="40" text-anchor="middle" font-family="${BF}" font-size="120" fill="${PINK}" stroke="#1e140d" stroke-width="5">?</text>`,
  seal5: () => seal21(0, 0, .45, 0),
});
function mouth5(t) { const i = Math.floor(t * 30); return (typeof MOUTH !== 'undefined' && MOUTH[i]) || 0; }
function host5(t, o) { o = o || {}; const x = o.x || 1660, y = o.y || 1080, s = o.s || 1.5; const m = mouth5(t), ex = o.expr || '';
  const blink = (t * 1.1 % 4.2) < .12; const b = Math.sin(t * 2) * 4; const pt = o.point || 0, lamp = Math.sin(t * 1.3) * 5;
  let g = `<g transform="translate(${x},${y + b}) scale(${s})" stroke="#1e140d" stroke-linejoin="round" stroke-linecap="round">`;
  // body: dark indigo scholar's coat with a red sash and collar
  g += `<path d="M-120 0 Q-130 -150 -70 -190 Q0 -215 70 -190 Q130 -150 120 0Z" fill="#26304e" stroke-width="5"/><path d="M-26 -196 L0 -120 L26 -196" fill="#f2ead8" stroke-width="4"/><path d="M-98 -70 Q0 -50 98 -70" stroke="#b8302a" stroke-width="14" fill="none"/>`;
  // lantern arm (left) raised, with glow
  g += `<g transform="scale(-1,1)"><path d="M-80 -150 Q-150 -170 -170 -250" stroke="#26304e" stroke-width="34" fill="none"/><circle cx="-172" cy="-262" r="16" fill="#f0c8a0" stroke-width="4"/>`;
  g += `<g transform="rotate(${lamp} -172 -262)"><line x1="-172" y1="-262" x2="-172" y2="-240" stroke-width="4"/><circle cx="-172" cy="-200" r="${62 + Math.sin(t * 6) * 4}" fill="#ffcf6a" opacity=".3" filter="url(#gl4)" stroke="none"/>` +
    `<rect x="-200" y="-240" width="56" height="74" rx="12" fill="#ffd27a" stroke-width="5"/><rect x="-206" y="-248" width="68" height="12" rx="4" fill="#6a4a2a" stroke-width="4"/><rect x="-206" y="-170" width="68" height="10" rx="4" fill="#6a4a2a" stroke-width="4"/>` +
    `<path d="M-172 -222 q-10 18 0 34 q10 -16 0 -34" fill="#ff8a20" stroke="none"/></g></g>`;
  // pointing arm (right)
  const pa = pt ? 205 + 6 * Math.sin(t * 8) : 110; const ax = -80 + Math.cos(pa * Math.PI / 180) * 130, ay = -150 + Math.sin(pa * Math.PI / 180) * 130;
  g += `<path d="M-80 -150 L${ax} ${ay}" stroke="#26304e" stroke-width="34" fill="none"/><circle cx="${ax}" cy="${ay}" r="16" fill="#f0c8a0" stroke-width="4"/>` + (pt ? `<path d="M${ax} ${ay} l${Math.cos(pa * Math.PI / 180) * 26} ${Math.sin(pa * Math.PI / 180) * 26}" stroke-width="9"/>` : '');
  // head
  g += `<circle cx="0" cy="-290" r="78" fill="#f0c8a0" stroke-width="5"/>`;
  g += `<path d="M-80 -300 Q-84 -380 0 -384 Q84 -380 80 -300 Q60 -350 0 -346 Q-60 -350 -80 -300Z" fill="#1e1612" stroke-width="4"/><path d="M-20 -384 q20 -36 40 0" fill="#1e1612" stroke-width="4"/>`;
  const eyY = -296; g += blink ? `<path d="M-38 ${eyY} h20 M18 ${eyY} h20" stroke-width="5"/>` : (ex === 'shock' ? `<circle cx="-28" cy="${eyY}" r="11" fill="#fff" stroke-width="4"/><circle cx="28" cy="${eyY}" r="11" fill="#fff" stroke-width="4"/><circle cx="-28" cy="${eyY}" r="5" fill="#1e140d" stroke="none"/><circle cx="28" cy="${eyY}" r="5" fill="#1e140d" stroke="none"/>` : `<ellipse cx="-28" cy="${eyY}" rx="7" ry="9" fill="#1e140d" stroke="none"/><ellipse cx="28" cy="${eyY}" rx="7" ry="9" fill="#1e140d" stroke="none"/>`);
  g += ex === 'shock' ? `<path d="M-44 ${eyY - 26} q16 -12 30 -2 M14 ${eyY - 28} q16 -10 30 2" stroke-width="5" fill="none"/>` : ex === 'smirk' ? `<path d="M-44 ${eyY - 22} q16 -6 30 0 M14 ${eyY - 26} q16 -8 30 -2" stroke-width="5" fill="none"/>` : `<path d="M-44 ${eyY - 22} q16 -8 30 0 M14 ${eyY - 22} q16 -8 30 0" stroke-width="5" fill="none"/>`;
  const mo = Math.min(1, m * 1.3), my = -246;
  g += mo > .08 ? `<ellipse cx="${ex === 'smirk' ? 6 : 0}" cy="${my}" rx="${16 + mo * 6}" ry="${4 + mo * 16}" fill="#6a1e1e" stroke-width="4"/>` : (ex === 'smirk' ? `<path d="M-14 ${my} Q6 ${my + 10} 22 ${my - 6}" stroke-width="5" fill="none"/>` : `<path d="M-16 ${my} Q0 ${my + 10} 16 ${my}" stroke-width="5" fill="none"/>`);
  g += `<circle cx="-48" cy="-262" r="10" fill="#e89a8a" opacity=".5" stroke="none"/><circle cx="48" cy="-262" r="10" fill="#e89a8a" opacity=".5" stroke="none"/>`;
  g += `</g>`; return o.flip ? `<g transform="translate(${2 * x},0) scale(-1,1)">${g}</g>` : g; }
// Ziro-style explainer card: paper + host on the left (talking, pointing right) + icons that pop exactly when their word is spoken (no text)
const WT = (tok, after) => { const w = WORDS.find(w => w[1] === tok && w[0] >= after); return w ? w[0] : after; };
function card7(t, lt, items, o) { o = o || {}; let g = paper4(t);
  let last = -1; (items || []).forEach(it => { const at = it[1]; if (t >= at) last = Math.max(last, at);
    const k = pop4(t, at, .3); if (k > 0) g += `<g transform="translate(${it[3]},${it[4]}) scale(${(it[5] || 1) * 1.6 * k})">${typeof it[2] === 'function' ? it[2](t) : I4[it[2]](t)}</g>`; });
  if (o.extra) g += o.extra(t, lt);
  const pointing = last >= 0 && t - last < 1.2;
  return g + host5(t, { x: 300, y: 1080, s: 1.45, flip: 1, point: pointing, expr: o.expr ? o.expr(t) : '' }); }
// word card that pops when the word is spoken, next to the host's pointing hand
function kw5(t) { let cur = null; for (const k of KWT5) if (t >= k[0] - .05) cur = k; if (!cur) return { g: '', expr: '', point: 0 };
  const lt = t - cur[0] + .05; const next = KWT5.find(k => k[0] > cur[0]); const end = Math.min(cur[0] + 2.6, next ? next[0] - .05 : 1e9); if (t > end) return { g: '', expr: '', point: 0 };
  const k = pop4(lt, 0, .3), out = clamp((end - t) / .25); const a = Math.min(k, out); if (a <= 0) return { g: '', expr: cur[3] || cur[4] || '', point: 0 };
  const txt = cur[1], ic = cur[2], w = Math.max(260, txt.length * 30 + (ic ? 200 : 60));
  let g = `<g transform="translate(${1310 - w / 2},${560}) scale(${a})" filter="url(#sh4)"><rect x="${-w / 2}" y="-70" width="${w}" height="140" rx="26" fill="#fffaf0" stroke="#1e140d" stroke-width="5"/>`;
  if (ic && I4[ic]) g += `<g transform="translate(${-w / 2 + 75},0) scale(.85)">${I4[ic](t)}</g>`;
  g += `<text x="${ic ? 62 : 0}" y="16" text-anchor="middle" font-family="${BF}" font-size="44" fill="${cur[3] === 'shock' ? PINK : '#1e140d'}">${txt}</text></g>`;
  return { g, expr: cur[3], point: lt < 1.4 ? 1 : 0 }; }
function layer5(t) { const k = kw5(t); return `<rect x="1180" y="560" width="740" height="520" fill="url(#hostfade5)"/>` + `<defs><radialGradient id="hostfade5" cx=".8" cy="1" r=".9"><stop offset="0" stop-color="#000" stop-opacity=".55"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient></defs>` + k.g + host5(t, { expr: k.expr, point: k.point }); }
