// Sample shots: scenes 1-2 (cold open + gold rush). Times come from line ids (B/E/WT), so they survive re-assembly.
const S = []; const sh = (t0, k, o = {}) => S.push(Object.assign({ t0, k }, o));
const CAPS = {
  'nv_hq.jpg': 'NVIDIA HEADQUARTERS · SANTA CLARA, CALIFORNIA', 'nv_endeavor.jpg': 'NVIDIA HEADQUARTERS · SANTA CLARA', 'h100a.jpg': 'NVIDIA H100 AI CHIPS', 'h100b.jpg': 'NVIDIA H100 AI CHIPS',
  'b200.jpg': 'NVIDIA B200 AI CHIP', 'aws1.jpg': 'AMAZON DATA CENTERS · OREGON', 'aws2.jpg': 'AMAZON DATA CENTERS · OREGON', 'meta_dc.jpg': 'META DATA CENTER · PRINEVILLE, OREGON',
  'racks1.jpg': 'INSIDE A DATA CENTER', 'gold1.jpg': 'GOLD MINERS · CALIFORNIA, 1850s', 'gold3.jpg': 'MOKELUMNE RIVER, CALIFORNIA · 1850', 'gold2c.jpg': 'LIFE IN THE GOLD MINES · 1850s',
};
const I = (t0, im, o = {}) => sh(t0, 'I', Object.assign({ img: im, cap: CAPS[im] }, o));
const V = (t0, clip, o = {}) => sh(t0, 'V', Object.assign({ clip }, o));
const C = (t0, o = {}) => sh(t0, 'C', o);

// 1. Cold open
sh(0, 'S', { kind: 'stand', pour: true, kids: 4, noLabel: true });
V(WT('n01', 'Everyone'), 'lem1.webm', { ss: 1, noLabel: true });
sh(B('le01'), 'S', { kind: 'stand', leo: true, kids: 2, iouT: WT('le01', 'pay'), expr: 'happy', look: .8, noLabel: true });
C(B('m01'), { expr: 'shock', icons: [[B('m01'), 'iou', 560, 430, 360, null, false]], say: 'NEXT YEAR?!', sayT: B('m01', .2), sayC: YEL, sayFs: 110, flash: true, noLabel: true });
sh(WT('n02', 'reports'), 'Y', { img: 'nv_hq.jpg', text: 'REPORTS SAY...', fs: 150, c: '#fff', sub: 'FINANCIAL TIMES · REUTERS · SEMAFOR', dim: .62 });
I(WT('n02', 'chip company'), 'h100a.jpg', { fx: .3 });
I(WT('n02', 'Nvidia'), 'nv_hq.jpg', { fx: .2, fy: .8 });
I(WT('n02', 'Amazon'), 'aws1.jpg');
V(B('n03'), 'chip1.webm', { ss: 0 });
sh(WT('n03', 'billions'), 'Y', { clip: 'chip1.webm', ss: 1.2, text: 'TENS OF BILLIONS', fs: 150, sub: 'OF DOLLARS IN AI CHIPS', dim: .5 });
I(WT('n03', 'And up to'), 'h100b.jpg', { fx: .7 });
sh(WT('n03', 'three hundred'), 'Y', { img: 'aws2.jpg', roll: [0, 364, '# DAYS'], rollT: 1.4, sub: 'TO PAY', flash: true });
C(B('m02'), { expr: 'angry', icons: [[B('m02'), 'q', 560, 430, 330, null, true]], say: 'WHO SAYS YES?!', sayT: B('m02'), sayFs: 100 });
I(B('n04'), 'b200.jpg', { fx: .6 });
I(WT('n04', 'Meta'), 'meta_dc.jpg');
sh(WT('n04', 'ninety'), 'G', { kind: 'split', gap: .3 });
C(B('m03'), { expr: 'sus', icons: [[WT('m03', 'year'), 'calendar', 380, 430, 270, '1 YEAR', true, ], [WT('m03', 'three months'), 'calendar', 720, 430, 270, '3 MONTHS', true]], look: -.8 });
S[S.length - 1].icons[0].args = ['364'];
C(WT('m03', "That's not"), { expr: 'angry', ms: 2.9, mx: 1200, my: 600, say: 'NOT FAIR!', sayX: 480, sayY: 480, sayFs: 130, sayC: '#FF5A4E', look: -.3 });
C(WT('m03', 'interesting', 0), { expr: 'sus', ms: 3.6, mx: 960, my: 640, look: .7, bgImg: 'aws2.jpg' });
V(B('n05'), 'stk1.webm', { ss: 0 });
sh(WT('n05', 'stock'), 'G', { kind: 'stock' });
V(B('n06'), 'srv1.webm', { ss: 0 });
sh(WT('n06', 'pay me later') - .2, 'O', { clip: 'srv1.webm', ss: 1.5, icons: [[WT('n06', 'note'), 'iou', 360, 470, 270, 'PAY LATER'], [WT('n06', 'nervous'), 'worried', 760, 470, 270, 'NERVOUS'], [WT('n06', 'phone'), 'phone', 1160, 470, 270, 'YOUR PHONE'], [WT('n06', 'apps'), 'apps', 1560, 470, 270, 'YOUR APPS']] });
sh(WT('n06', 'future'), 'O', { img: 'racks1.jpg', icons: [[WT('n06', 'future'), 'rocket', 960, 480, 380, 'YOUR FUTURE?']] });
C(B('m04'), { expr: 'happy', icons: [[WT('m04', 'Notebook'), 'notebook', 560, 430, 330, null, true]], say: "LIKE I'M 5", sayT: WT('m04', 'Explain'), sayC: YEL });
sh(B('n07'), 'T', { a: "NVIDIA'S 364-DAY DEAL", b: "EXPLAINED LIKE YOU'RE 5", noLabel: true });

// 2. Gold rush
I(B('n08'), 'nv_endeavor.jpg', { fx: .7 });
sh(WT('n08', 'back in time'), 'Y', { img: 'gold3.jpg', text: '1850', sub: 'CALIFORNIA GOLD RUSH', flash: true, c: '#FFE6B8' });
I(B('n09'), 'gold3.jpg', { fx: .3, fy: .6 });
I(WT('n09', 'dig'), 'gold1.jpg');
C(B('m05'), { expr: 'sad', icons: [[B('m05'), 'shovel', 560, 430, 300, 'NOTHING', true]], ms: 2.5, my: 520 });
I(B('n10'), 'gold2c.jpg', { fx: .5, fy: .4 });
sh(WT('n10', 'shovels'), 'O', { img: 'gold1.jpg', icons: [[WT('n10', 'shovels'), 'shovel', 760, 460, 320, 'SHOVELS'], [WT('n10', 'shovels') + .5, 'money', 1160, 460, 320, 'RICH!']] });
C(B('m06'), { expr: 'happy', icons: [[WT('m06', 'everyone'), 'shovel', 560, 430, 330, 'EVERYONE NEEDS ONE', true]], look: -.7 });
V(B('n11'), 'srv2.webm', { ss: 2 });
sh(WT('n11', 'Artificial'), 'Y', { clip: 'srv1.webm', ss: 6, text: 'AI', fs: 300, sub: 'THE NEW GOLD RUSH', dim: .45 });
I(WT('n11', 'Companies'), 'racks1.jpg', { z0: 1.0, z1: 1.18 });
V(B('n12'), 'chip1.webm', { ss: 5 });
I(WT('n12', 'Nvidia'), 'h100b.jpg');
sh(B('n13'), 'O', { img: 'h100a.jpg', icons: [[B('n13'), 'chip', 700, 460, 320, 'AI CHIPS'], [WT('n13', 'shovel'), 'shovel', 1220, 460, 320, 'SHOVEL SELLER']] });
C(B('m07'), { expr: 'happy', icons: [[WT('m07', 'shovels'), 'chip', 560, 430, 330, 'SELLS THE SHOVELS', true]], look: -.6, say: 'SMART.', sayT: WT('m07', 'Smart'), sayC: YEL });

// timing + hold rule: nothing (photo/clip) longer than 3.4 s without a new crop
S.sort((a, b) => a.t0 - b.t0); S.forEach((s, i) => s.t1 = i + 1 < S.length ? S[i + 1].t0 : DUR);
const SHOTS = [];
for (const s of S) {
  const d = s.t1 - s.t0;
  if ((s.k === 'I' || s.k === 'V') && d > 3.4) {
    const n = Math.ceil(d / 3.0), st = d / n;
    for (let j = 0; j < n; j++) {
      const p = Object.assign({}, s, { t0: s.t0 + j * st, t1: s.t0 + (j + 1) * st });
      if (j % 2) { p.z0 = 1.2; p.z1 = 1.08; p.fx = 1 - (s.fx ?? .5); p.fy = (s.fy ?? .5) * .8 + .1; if (s.clip) p.ss = (s.ss || 0) + j * st * .4; }
      SHOTS.push(p);
    }
  } else SHOTS.push(s);
}
