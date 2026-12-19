// EP16 Berlin Wall: satellite Germany map helpers (on top of map15 / PR15)
const GDR16 = [[10.9, 54.0], [10.95, 53.6], [10.6, 53.37], [11.6, 53.05], [10.6, 52.85], [11.0, 52.6], [11.0, 52.2], [10.55, 51.9], [10.0, 51.5], [9.95, 51.3], [10.2, 51.0], [9.9, 50.6], [10.4, 50.4], [10.8, 50.25], [11.5, 50.4], [12.1, 50.3],
  [12.5, 50.4], [13.4, 50.6], [14.3, 50.9], [14.8, 50.85], [15.0, 51.1], [14.7, 51.6], [14.6, 52.0], [14.6, 52.6], [14.15, 52.85], [14.4, 53.3], [14.2, 53.9], [13.7, 54.1], [13.4, 54.6], [12.5, 54.45], [11.5, 54.0]];
const IGB16 = GDR16.slice(0, 16); // inner German border, Baltic -> Czechoslovakia
const WB16 = [13.29, 52.5]; // West Berlin centre
const pth16 = (r, pts, close) => 'M' + pts.map(q => PR15(r, q[0], q[1]).map(v => v.toFixed(1)).join(' ')).join('L') + (close ? 'Z' : '');
function plen16(r, pts) { let s = 0; for (let i = 1; i < pts.length; i++) { const a = PR15(r, pts[i - 1][0], pts[i - 1][1]), b = PR15(r, pts[i][0], pts[i][1]); s += Math.hypot(b[0] - a[0], b[1] - a[1]); } return s; }
// o: gdr (0..1 fill), border (progress 0..1 or undefined), ring (West Berlin ring alpha), orbit (walker around Berlin progress), lab [[txt,lon,lat,at,size,col]], pins
function de16(t, lt, o) { o = o || {}; const r = o.r || 'de'; let g = map15(t, lt, { r, pins: o.pins || [], lab: [] });
  if (o.gdr) g += `<path d="${pth16(r, GDR16, 1)}" fill="#7a1a14" opacity="${.42 * o.gdr}" stroke="#1a0a08" stroke-width="3"/>`;
  if (o.border !== undefined && o.border > 0) { const d = pth16(r, IGB16), L = plen16(r, IGB16), k = clamp(o.border);
    g += `<path d="${d}" fill="none" stroke="#ff2a1a" stroke-width="22" opacity=".45" filter="url(#gl)" stroke-dasharray="${L}" stroke-dashoffset="${L * (1 - k)}"/>` +
      `<path d="${d}" fill="none" stroke="${INK}" stroke-width="13" stroke-dasharray="${L}" stroke-dashoffset="${L * (1 - k)}" opacity=".7"/>` +
      `<path d="${d}" fill="none" stroke="#ff3a24" stroke-width="7" stroke-dasharray="${L}" stroke-dashoffset="${L * (1 - k)}"/>`; }
  const c = PR15(r, WB16[0], WB16[1]), R = o.ringR || 26;
  if (o.ring) { const a = clamp(o.ring), pul = 1 + .08 * Math.sin(t * 4);
    g += `<circle cx="${c[0]}" cy="${c[1]}" r="${R * pul}" fill="#ffd040" opacity="${.22 * a}"/><circle cx="${c[0]}" cy="${c[1]}" r="${R * pul}" fill="none" stroke="#ffc840" stroke-width="10" opacity="${.5 * a}" filter="url(#gl)"/><circle cx="${c[0]}" cy="${c[1]}" r="${R * pul}" fill="none" stroke="#ff3a24" stroke-width="4" opacity="${a}"/>`; }
  if (o.orbit !== undefined) { const k = clamp(o.orbit), RO = R * 2.3, an = -Math.PI / 2 + k * Math.PI * 2, L = 2 * Math.PI * RO;
    g += `<circle cx="${c[0]}" cy="${c[1]}" r="${RO}" fill="none" stroke="#fff" stroke-width="3.5" stroke-dasharray="${(L * k).toFixed(1)} ${L.toFixed(1)}" opacity=".9" transform="rotate(-90 ${c[0]} ${c[1]})"/>` +
      `<circle cx="${c[0] + Math.cos(an) * RO}" cy="${c[1] + Math.sin(an) * RO}" r="7" fill="#fff" stroke="${INK}" stroke-width="3"/>`; }
  (o.lab || []).forEach(l => { const p = PR15(r, l[1], l[2]); const a = prog(lt, l[3] || .3, (l[3] || .3) + .4); g += `<text x="${p[0]}" y="${p[1]}" text-anchor="middle" font-family="Georgia,serif" font-weight="bold" font-size="${l[4] || 30}" fill="${l[5] || '#fff'}" stroke="${INK}" stroke-width="7" paint-order="stroke" opacity="${a}" letter-spacing="2">${l[0]}</text>`; });
  return g; }
const BER16 = () => PR15('de', WB16[0], WB16[1]);
// camera flash (photo) overlay
const flash16 = (lt, at) => { const k = clamp(1 - (lt - at) / .35); return lt >= at && k > 0 ? `<rect width="1920" height="1080" fill="#fff" opacity="${.9 * k}"/>` : ''; };
