// EP31 v4 shot tables (sentence index = CUE index in cue31_<part>.js). I=image, C=host card, M=map, Y=year/number, Q=quote, T=title, B=typewriter, K=dark portrait
const IGA = [136.13, 34.77], KYO = [135.76, 35.01], EDO = [139.75, 35.68], MIK = [137.17, 34.95], SAK = [135.48, 34.57], KOKA = [136.17, 34.97];
Object.assign(CAPS, {
 'p0_001.jpg': 'ODA NOBUNAGA · PORTRAIT, 16th CENTURY', 'p0_004.jpg': 'ODA NOBUKATSU · NOBUNAGA\'S SON', 'p0_009.jpg': 'TOKUGAWA IEYASU · LATER SHOGUN OF JAPAN',
 'p0_011.jpg': 'HANZOMON GATE · TOKYO, 1936', 'p0_013.jpg': 'EDO CASTLE WALLS · TOKYO TODAY', 'p0_016.jpg': 'SHINOBI · HOKUSAI MANGA, 1817',
 'p0_024.jpg': 'BATTLE OF NAGASHINO · FOLDING SCREEN', 'p0_025.jpg': 'BATTLE OF SEKIGAHARA · FOLDING SCREEN', 'p0_026.jpg': 'BATTLE OF SEKIGAHARA · FOLDING SCREEN',
 'p0_027.jpg': 'IGA PROVINCE, UENO · HIROSHIGE II', 'p0_033.jpg': 'SHIMABARA REBELLION · FOLDING SCREEN', 'p0_035.jpg': 'HONNO-JI IN FLAMES · WOODBLOCK PRINT',
});
Object.assign(I4, {
  quest: () => `<text y="40" text-anchor="middle" font-family="Georgia,serif" font-weight="bold" font-size="150" fill="#ffc840" stroke="#1e140d" stroke-width="6" paint-order="stroke">?</text>`,
  peace: () => `<g stroke="#1e140d" stroke-width="4" stroke-linejoin="round"><path d="M-70 10 Q-40 -20 0 0 Q40 -20 70 10 L40 50 Q0 30 -40 50Z" fill="#f2d2a8"/></g>`,
  ninja: () => `<g stroke="#1e140d" stroke-width="5" stroke-linejoin="round"><path d="M-62 70 Q-70 -70 0 -78 Q70 -70 62 70Z" fill="#26304a"/><path d="M-46 -18 Q0 -34 46 -18 L44 8 Q0 -6 -44 8Z" fill="#e8c8a0"/><ellipse cx="-20" cy="-8" rx="8" ry="6" fill="#1e140d"/><ellipse cx="20" cy="-8" rx="8" ry="6" fill="#1e140d"/><path d="M50 -40 Q90 -60 96 -20" fill="none" stroke="#26304a" stroke-width="12"/></g>`,
  son: () => `<g stroke="#1e140d" stroke-width="5" stroke-linejoin="round"><circle cy="-30" r="36" fill="#f2d2a8"/><path d="M-18 -66 L0 -96 L18 -66Z" fill="#1e140d"/><path d="M-60 80 Q-60 10 0 10 Q60 10 60 80Z" fill="#2a2a3a"/><path d="M-12 -28 Q0 -36 12 -28" fill="none"/><path d="M-10 -10 Q0 -18 10 -10" fill="none"/></g>`,
});
const TABS = {
p0: [['B', 0, -0.3, 'AUTUMN 1581', 'IGA PROVINCE · JAPAN'],
 ['I', 1, 0, 'p0_001.jpg', .5, .3],
 ['I', 1, 1.9, 'p0_025.jpg', .3, .5],
 ['C', 1, 3.3, [['ninja', 'ninja', 960, 480, 1.7]], 'ninja'],
 ['M', 2, 0, { r: 'cj', glow: [{ lon: IGA[0], lat: IGA[1], r: 40, sx: 1.2, sy: 1, at: .2, c: '#e8180f' }],
   arrows: [{ from: [135.0, 35.6], to: [135.95, 34.9], at: .5 }, { from: [136.2, 35.9], to: [136.15, 35.0], at: .8 }, { from: [137.4, 35.4], to: [136.35, 34.9], at: 1.1 },
            { from: [136.75, 34.3], to: [136.35, 34.65], at: 1.4 }, { from: [136.1, 33.7], to: [136.12, 34.55], at: 1.7 }, { from: [135.25, 34.45], to: [135.9, 34.7], at: 2.0 }],
   pins: [['KYOTO', KYO[0], KYO[1], .3, -40, -30, 34]], lab: [['IGA', IGA[0], IGA[1], .4, 54, '#ffe0d0']] }],
 ['I', 3, 0, 'p0_004.jpg', .5, .3],
 ['C', 3, 1.6, [['humiliated', 'son', 960, 480, 1.5], ['son', 'X', 960, 480, 1.8]], 'humiliated'],
 ['Y', 4, 0, 'p0_035.jpg', 'EVERY FORT', 'BURNED'],
 ['I', 5, 0, 'p0_024.jpg', .5, .5],
 ['I', 6, 0, 'p0_027.jpg', .5, .4],
 ['I', 6, 2.6, 'p0_009.jpg', .5, .35],
 ['I', 7, 0, 'p0_011.jpg', .5, .5],
 ['Y', 7, 1.9, 'p0_013.jpg', '250 YEARS', 'ON GUARD'],
 ['Q', 8, 0, 'p0_026.jpg', '"So why couldn\'t the samurai wipe out the ninja?"', ''],
 ['I', 9, 0, 'p0_016.jpg', .5, .4],
 ['C', 9, 2.0, [['wore', 'ninja', 860, 480, 1.4], ['black', 'X', 1180, 480, 1.4]], 'black'],
 ['I', 10, 0, 'p0_033.jpg', .3, .5],
 ['C', 10, 4.6, [['job', 'paper', 960, 480, 1.6]], 'job'],
 ['T', 10, 6.6, "WHY COULDN'T THE SAMURAI", 'WIPE OUT THE NINJA?']]
};
const TAB = TABS[PART] || [];
