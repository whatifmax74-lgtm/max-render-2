// EP11 render core: Cold War look (typewriter tags, file-card names, cool/warm grades)
const VIG = `<defs><radialGradient id="vig" cx="0.5" cy="0.5" r="0.75"><stop offset="0.45" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#05070c" stop-opacity="0.9"/></radialGradient><filter id="b3"><feGaussianBlur stdDeviation="3"/></filter><filter id="b6"><feGaussianBlur stdDeviation="6"/></filter><filter id="b10"><feGaussianBlur stdDeviation="10"/></filter><filter id="gl"><feGaussianBlur stdDeviation="5"/></filter></defs>`;
const cam = (cx, cy, z, sc) => { if (z >= 1) { cx = clamp(cx, 960 / z, 1920 - 960 / z); cy = clamp(cy, 540 / z, 1080 - 540 / z); } return `<g transform="translate(960,540) scale(${z}) translate(${-cx},${-cy})">${sc}</g>`; };
const E = k => ease(clamp(k));
const Z = (cx, cy, z0, z1, dur) => (lt) => [cx, cy, lerp(z0, z1 === undefined ? z0 : z1, ease(clamp(lt / (dur || 4))))];
const PAN = (x0, y0, x1, y1, z, dur) => (lt) => { const k = ease(clamp(lt / (dur || 4))); return [lerp(x0, x1, k), lerp(y0, y1, k), z]; };
function S(i, scene, o) { o = o || {}; return { at: typeof i === 'number' && i < 1000 ? (i < 0 ? 0 : C(i)) + (o.off || 0) : 0, idx: i, scene, o }; }
function build(list) { list.sort((a, b) => a.at - b.at); list[0].at = 0; return list; }
window.render = t => { let i = SHOTS.length - 1; while (i > 0 && t < SHOTS[i].at) i--; const s = SHOTS[i], o = s.o, lt = t - s.at;
  const c = o.cam ? o.cam(lt, t) : [960, 540, 1];
  const sh = o.shake ? o.shake(lt, t) : 0, dx = sh ? (hash(Math.floor(t * 30)) - .5) * sh : 0, dy = sh ? (hash(Math.floor(t * 30) + 5) - .5) * sh : 0;
  const fo = o.fadeOut ? clamp((lt - o.fadeOut[0]) / o.fadeOut[1]) : 0, fi = o.fadeIn ? clamp(1 - lt / o.fadeIn) : 0;
  const top = window.NOTOP ? '' : (o.tag ? tagC(o.tag, prog(lt, .1, .4)) : '') + (o.cap ? capC(o.cap, prog(lt, o.capAt || .2, (o.capAt || .2) + .3), { y: o.capY }) : '') + (o.name ? nameC(o.name[0], o.name[1], prog(lt, .3, .7)) : '') + (o.top ? o.top(lt, t) : '');
  document.getElementById('svg').innerHTML = VIG + `<g transform="translate(${dx},${dy})">${cam(c[0], c[1], c[2], s.scene(t, lt))}</g>` + (o.over ? o.over(lt, t) : '') +
    (o.g || []).map(x => grade(x[0], x[1], x[2])).join('') + `<rect width="1920" height="1080" fill="url(#vig)" opacity="${o.v === undefined ? .72 : o.v}"/><image href="overlay.png" width="1920" height="1080" style="mix-blend-mode:multiply" opacity=".5"/>` + top +
    `<rect width="1920" height="1080" fill="#000" opacity="${Math.max(fo, fi)}"/>`; };
