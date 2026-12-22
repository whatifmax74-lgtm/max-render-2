// DOC04 chapters 7-12 and the ending
'use strict';
function buildMain2() {
  // ===== P7 Japan
  CH('P7', 7, 'JAPAN', 't35_0', 'P6');
  M('three of the cars', { lon: -224.6, lat: 35.6, span: 9 }, { lon: -224.4, lat: 35.2, span: 4.4 }, [pinI(L_.KOB, 'KOBE', 'three of the'), ln([L_.KOB, [-224.25, 35.0], [-223.85, 35.3], L_.TSU], 'crossed japan', 2.0), pinI(L_.TSU, 'TSURUGA', 'by road')]);
  M('the protos did not', { lon: -222, lat: 41, span: 24 }, { lon: -223, lat: 41.5, span: 20 }, [ln([[-210, 41.5], [-218.8, 41.4], [-222, 42], L_.VLA], 'the protos did', 1.6, { dash: [18, 12], col: '#ff6a4a' }), pinI(L_.VLA, 'VLADIVOSTOK', 'the protos did')], { n: [['PROTOS: BY SEA', 'did not']] });
  P('t33_1', 'the roads there', { n: [['BUILT FOR PEOPLE AND CARTS', 'built for people', 50]] });
  P('t34_0', 'in the villages', { n: [['BARELY WIDER THAN THE CAR', 'barely wider', 50]] });
  P('t35_0', 'whole families', {});
  P('t37_1', 'squeeze between', {});
  P('t38_0', 'in the mountains', { n: [['INCHES FROM THE EDGE', 'a few inches']] });
  P('t35_1', 'on the tightest', {});
  P('tb_tsuruga', 'the crew got out', { n: [['LIFTED ROUND BY HAND', 'lifted the car']] });
  P('t32_0', 'one night they', { n: [['ALMOST NOTHING TO EAT', 'almost nothing']] });
  P('t40_0', 'they bought 40', { b: ['40 EGGS', 'AND 2 CHICKENS', '40 eggs'] });
  P('t36_1', 'but the farmer', { n: [['“DO NOT KILL THE BIRDS”', 'not to kill', 52]] });
  P('s_jcrowd', 'to him they', { n: [['SACRED', 'were sacred'], ['BAD LUCK', 'bad luck']] });
  P('t39_0', 'so the crew ate', { n: [['EGGS AND RICE, WITH CHOPSTICKS', 'eggs and rice', 50]] });
  P('t31_0', 'because there were', {});
  P('t40_0', 'the farmer and his', { s0: 1.35, s1: 1.45, fy0: 0.4, plain: 1 });
  P('t36_1', 'asking questions about', { s0: 1.2, s1: 1.3, fx0: 0.6 });
  P('t40_1', 'it may have been', { n: [['THE LAST PEACEFUL EVENING', 'last peaceful', 52]] });

  // ===== P8 Vladivostok
  CH('P8', 8, 'NO PETROL', 't42_0', 'P7');
  M('in the middle of may', { lon: -226, lat: 41, span: 24 }, { lon: -228, lat: 43.2, span: 4 }, [gl(L_.VLA, 'VLADIVOSTOK', 'the cars came')], { n: [['MAY 1908', 'middle of may']] });
  P('t42_0', 'russian officials', { n: [['“GIVE UP. TAKE THE TRAIN.”', 'give up', 52]] });
  P('s_broken', 'ahead of them', { dark: 0.25, ny: 220, n: [['BANDITS', 'were bandits', 66], ['TIGERS', 'tigers', 66], ['FEVER', 'fever', 66], ['FAMINE', 'famine', 66]] });
  P('t42_1', 'and mud after', { n: [['MUD', 'and mud'], ['MOSQUITOES AS BIG AS LOCUSTS', 'mosquitoes as', 50]] });
  C(fuelCan, 'and there was one', { at: A('no petrol') - 0.05 });
  P('dedion_ny', 'the man who knew', { n: [['SAINT-CHAFFRAY', 'was saint']] });
  C(board, 'his own company', { order0: 'ZDPTMS', gone: 'MS', out: { D: A('out of the race') }, bg: 'dedion_utica.jpg' });
  P('dedion_crew', 'he was a driver', { n: [['A DRIVER WITHOUT A CAR', 'a driver without', 54], ['ONE LAST IDEA', 'one last idea', 54]] });
  C(book, 'he called the other', { img: 's_petrol.jpg', z0: 1.0, z1: 1.05, fy: 0.45, hl: [A('what there was')] });
  C(book, 'and i offer it', { img: 's_petrol.jpg', z0: 1.05, z1: 1.09, fy: 0.45, hl: [1, A('i offer it')] });
  P('dedion_utica', 'he had bought', { dark: 0.2, b: ['ONE SEAT', 'THE PRICE OF THE PETROL', 'himself a seat'] });
  P('zust_crew', 'the italians were', { n: [['FURIOUS', 'were furious']] });
  F('face_schuster', 'schuster said he', { n: [['RATHER STAY HERE', 'would rather'], ['FOR THE REST OF MY LIFE', 'for the rest', 48]] });
  P('t44_1', 'everyone refused', { n: [['EVERYONE REFUSED', 'everyone refused']] });
  P('t43_0', 'the americans scraped', {});
  M('and saint chafre', { lon: -242, lat: 50, span: 52 }, { lon: -250, lat: 51, span: 56 }, [ln(R_RU.slice(0, 11), 'and saint chafre', 2.2, { dash: [22, 12] })], { n: [['HOME, BY TRAIN', 'went home']] });
  C(board, 'three cars were', { order0: 'ZPTDMS', gone: 'DMS', title: '3 CARS LEFT', bg: 't43_1.jpg' });
  M('between them and', { lon: -285, lat: 50, span: 175 }, { lon: -290, lat: 50, span: 160 }, [ln(R_RU, 'between them and', 2.6, { dash: [14, 12] }), pinI(PAR, 'PARIS', 'paris lay')], { b: ['8,000 MILES', 'STILL TO GO', 'more than 8', 150] });

  // ===== P9 The mud
  CH('P9', 9, 'THE MUD', 't43_0', 'P8');
  P('tb_water', 'it was still may', { n: [['A WHOLE WINTER, MELTING', 'was melting', 52]] });
  P('t42_1', 'the old road had', { n: [['ALMOST ABANDONED', 'almost abandoned']] });
  P('t49_0', 'often there was', { n: [['NO ROAD AT ALL', 'no road at']] });
  P('t55_0', 'there was only water', {});
  M('the germans had left', { lon: -228.2, lat: 43.6, span: 4 }, { lon: -228.1, lat: 43.5, span: 2.4 }, [pinI(L_.VLA, 'VLADIVOSTOK', 'the germans had'), gl([-228.0, 43.55], 'PROTOS', 'not far outside', { r: 44 }), ln([L_.VLA, [-228.0, 43.35]], 'not far outside', 1.6), nt('APPROXIMATE POSITION', 'not far outside')]);
  P('t41_0', 'the americans saw', { plain: 1, cap: null, dark: 0.5, s0: 2.1, s1: 1.9, fx0: 0.72, fy0: 0.6, filter: 'blur(9px) grayscale(1) brightness(0.8)' });
  P('t41_0', 'it was the protos', { plain: 1, cap: null, s0: 1.95, s1: 2.05, fx0: 0.72, fy0: 0.62, n: [['THE PROTOS', 'it was the'], ['GOING NOWHERE', 'going nowhere']] });
  P('protos_ny', 'think about that', { dark: 0.3, n: [['THEIR GREATEST RIVAL', 'greatest rival'], ['HELPLESS', 'was helpless']] });
  P('t41_0', 'all they had', { plain: 1, cap: null, s0: 1.3, s1: 1.36, fx0: 0.4, fy0: 0.6, dark: 0.35, b: ['DRIVE PAST?', '', 'drive past'] });
  P('t41_0', 'instead they stopped', { plain: 1, s0: 1.0, s1: 1.08, fy0: 0.6, n: [['REAL PHOTOGRAPH, 1908', 'they tied on', 44]] });
  P('t41_0', 'lieutenant kepin opened', { plain: 1, cap: null, s0: 1.6, s1: 1.7, fx0: 0.62, fy0: 0.62, n: [['A BOTTLE OF WINE', 'a bottle of']] });
  P('t43_0', 'and they drank', {});
  P('t43_1', 'and then they went', { n: [['BACK TO RACING', 'back to racing']] });
  P('t47_2', 'it did not take', { n: [['KINDNESS, FORGOTTEN', 'to be forgotten']] });
  P('t46_0', 'the germans left', { n: [['OFF THE ROAD, ONTO THE RAILWAY', 'along the railway', 50]] });
  P('t52_0', 'the americans fell', {});
  P('t46_1', 'for more than 400', { b: ['400 MILES', 'ON THE SLEEPERS', '400 miles'], shake: 'hammered over' });
  P('tb_train', 'trains came without', {});
  P('t45_0', 'at least once', { s0: 1.4, s1: 1.7, fx0: 0.6, plain: 1, fx: t => { const k = prog(t, A2.tr, A2.tr + 2.0); lampGlow(W * 0.62, H * 0.42, 300 + 1500 * k * k, 0.9 * k); }, n: [['ALMOST HIT', 'almost hit']] });
  A2.tr = A('at least once');
  M('then near the', { lon: -230, lat: 44.4, span: 12 }, { lon: -229.2, lat: 44.4, span: 7 }, [gl(L_.POG, 'POGRANICHNAYA', 'the border of'), ln(R_RU.slice(0, 3), 'then near', 1.2)], { n: [['THE GEARS BREAK', 'the gears broke']] });
  P('t53_2', 'the nearest spare', { n: [['PARTS: DAYS AWAY', 'days away']] });
  P('t51_1', 'schuster set off', {});
  P('t45_3', 'they called it', { b: ['CAMP HARD LUCK', 'FIVE DAYS LOST', 'camp hard luck', 130] });
  C(campfire, 'one night they', { come: A('heard footsteps'), n: [['BANDITS?', 'it was bandits']], ny: 220 });
  P('t57_1', 'it was a group', { n: [['COSSACKS', 'of cossacks'], ['AMMUNITION, AND 3 GUARD DOGS', 'bringing ammunition', 48]] });
  C(campfire, 'and a warning', { come: 9999, n: [['“YOUR FIRE CAN BE SEEN FOR MILES”', 'your fire', 50]], ny: 220 });

  // ===== P10 The chase
  CH('P10', 10, 'THE CHASE', 't58_0', 'P9');
  P('t58_0', 'day after day', {});
  P('t53_0', 'he drove through', { n: [['MOST OF THE NIGHT TOO', 'most of the', 52]] });
  P('t54_1', 'in 72 days', { b: ['72 DAYS', 'ONLY 5 NIGHTS IN A BED', '72 days'] });
  P('t53_2', 'and when he did', { dark: 0.3, n: [['NIGHTMARES', 'he had nightmares'], ['THE PROTOS IS GETTING AWAY', 'the protos was', 50]] });
  M('by lake baikal', { lon: -253.6, lat: 52, span: 9 }, { lon: -254.2, lat: 51.8, span: 5 }, [lb([-252.9, 52.75], 'LAKE BAIKAL', 'lake baikal', { size: 46 }), gl(L_.MYS, 'PROTOS', "the german's", { r: 40 }), gl(L_.VUD, 'THOMAS', "the german's", { r: 40 }), ln(rt('VUD MYS'), 'was almost gone', 1.4)]);
  P('t53_1', 'the americans drove', { n: [['A DAY AND A NIGHT', 'a day and']] });
  P('s_selenga', 'to reach the ferry', {});
  P('t55_1', 'they got there', { n: [['JUST IN TIME TO SEE IT LEAVE', 'just in time', 50]] });
  P('protos_ny', 'loaded and ready', { s0: 1.25, s1: 1.32 });
  C(clockCard, 'four minutes later', { bg: 't55_1.jpg', h: 3, m0: 0, m1: 4, sec: 1, txt: '4 MINUTES', sub: 'TOO LATE', at: A('four minutes') });
  M('the next crossing', { lon: -254.6, lat: 51.8, span: 4 }, { lon: -254.7, lat: 51.8, span: 3 }, [gl(L_.MYS, 'THOMAS', 'the next crossing', { r: 44 }), ln(rt('MYS BAI'), 'the next crossing', 1.8, { col: '#ff6a4a' }), lb([-255.15, 52.02], 'PROTOS', 'a full day', { size: 34 })], { n: [['A FULL DAY LOST', 'a full day']] });
  P('protos_crew', 'kerpen had promised', { fy0: 0.4, n: [['“HE WOULD WAIT”', 'to wait']], st: ['HE DID NOT', 'he did not'] });
  M('but at the end', { lon: -282, lat: 55, span: 24 }, { lon: -283, lat: 55, span: 18 }, [pinI(L_.OMS, 'OMSK', 'before omsk'), gl(L_.KAI, 'PROTOS', 'but at the', { r: 40 }), ln([[-278.6, 55.75], L_.KAI, [-284.6, 55.15]], 'the americans finally', 1.6)], { b: ['30 JUNE', 'THE THOMAS TAKES THE LEAD', 'finally passed'] });
  C(board, 'after four months', { order0: 'PTZDMS', order1: 'TPZDMS', gone: 'DMS', move: A('was in front') - 0.5, hot: 'T', title: 'THE LEADER', bg: 't52_1.jpg' });
  P('t52_1', 'it lasted only', { n: [['ONLY DAYS', 'only days']] });
  P('t56_1', 'in a swamp beyond', { fy0: 0.65, n: [['THE WHEELS BREAK THROUGH', 'the wheels broke', 50]] });
  C(gearIll, 'the strain tore', { snap: A('tore the teeth') });
  P('t51_0', 'a blacksmith helped', {});
  P('t58_1', 'somehow they kept', {});
  M('and then in the city', { lon: -302, lat: 57.4, span: 22 }, { lon: -303, lat: 57.6, span: 14 }, [ln(rt('OMS TYU EKA PER'), 'and then in', 1.4), gl(L_.PER, 'PERM', 'city of perm')]);
  C(tele, 'from his own factory', { bg: 't57_0.jpg', L: [['TO: SCHUSTER, PERM', A('from his own')], ['SHALL WE SEND MONTAGUE ROBERTS', A('send montague')], ['TO HELP YOU ON', A('to help him')], ['THE GOOD ROADS OF EUROPE?', A('the good roads')]] });
  C(split, 'he was good enough', { l: ['t43_0.jpg', 0.5, 0.5, 1.0, 'SIBERIA: SCHUSTER', A('drive through siberia')], r: ['face_roberts.jpg', 0.5, 0.4, 1.0, 'PARIS: THE STAR', A('they wanted the')], rt: A('but for the cheering') });
  F('face_schuster', 'schuster was so', { n: [['SO ANGRY HE COULD', 'so angry', 54], ['HAVE EATEN NAILS', 'have eaten', 54]] });
  C(tele, 'his answer was', { bg: 't57_0.jpg', L: [['ARRIVED TODAY.', A('arrived today')], ['EXPECT TO REACH PARIS JULY 24.', A('expect to reach')], ['SCHUSTER', A('signed'), 80]] });
  P('t52_0', 'but not long after', { n: [['THE GEAR FAILS AGAIN', 'failed again']] });
  M('a new one had', { lon: -308, lat: 56.8, span: 20 }, { lon: -308.5, lat: 56.4, span: 14 }, [pinI(L_.KAZ, 'KAZAN', 'from kazan'), ln([[-306.2, 57.3], L_.KAZ], 'more than 200', 2.0, { dash: [10, 10] }), gl([-306.2, 57.3], 'THOMAS', 'a new one', { r: 40 }), nt('APPROXIMATE POSITION', 'a new one')], { n: [['200 MILES, BY HORSE', '200 miles']] });
  P('t51_1', 'it took four', { b: ['4 DAYS', 'LOST', 'four days'] });
  P('t53_0', 'and while the americans', { dark: 0.2 });
  P('protos_ny', 'the produce went', { n: [['THE PROTOS GOES BY', 'the produce went']] });

  // ===== P11 The first to arrive
  CH('P11', 11, 'THE FIRST TO ARRIVE', 'thomas_paris', 'P10');
  M('on sunday', { lon: -349, lat: 51.5, span: 24 }, { lon: -355, lat: 49.8, span: 12 }, [ln([L_.BER, [-353.1, 50.9], PAR], 'on sunday', 2.6, { col: '#ff6a4a' }), gl(PAR, 'PARIS', 'the 26th')], { n: [['26 JULY 1908', 'the 26th']] });
  P('protos_ny', 'at a quarter past', { b: ['6:15 PM', 'THE PROTOS IS IN PARIS', 'a quarter past'] });
  M('in berlin', { lon: -332.5, lat: 53.5, span: 44 }, { lon: -332.5, lat: 53.8, span: 40 }, [pinI(L_.BER, 'BERLIN: A HERO', 'in berlin'), pinI(L_.MOS, 'MOSCOW: A BANQUET', 'in moscow', {})]);
  P('paris_crowd', 'but in paris', { fy0: 0.12, plain: 1, n: [['STRANGELY COOL', 'strangely cool']] });
  P('protos_crew', 'there were some', { fy0: 0.4, b: ['A COLD BUFFET', 'AND A FEW EDITORS', 'a cold buffet', 140] });
  P('snow_walk', 'because the people', { s0: 1.3, s1: 1.4, dark: 0.35, plain: 1, cap: null, b: ['30 DAYS', 'NOBODY AT LE MATIN HAD FORGOTTEN', '30 days', 260] });
  C(bars, 'the protos had arrived', { need: A('it needed to'), got: A('it was four') });
  P('t59_0', 'george schuster now', { b: ['ALMOST A MONTH', 'TO SPARE', 'almost a month', 130] });
  P('t57_0', 'he could have rested', { n: [['HE COULD HAVE RESTED', 'could have rested', 52]] });
  P('t58_0', 'he kept driving', { shake: 'kept driving' });
  P('thomas_paris', 'four days later', { n: [['30 JULY 1908', 'four days later']] });
  P('paris_car', 'the thomas flyer came', {});
  C(gendarme, 'and that is where', { step: A('and that is where'), stop: A('stopped it') - 0.2, n: [['NO HEADLIGHT', 'no headlight']], ny: 250 });
  C(book, 'back in russia', { img: 'b_pigeon.jpg', z0: 0.9, z1: 0.95, fy: 0.9, lab: 'SCHUSTER’S OWN WORDS, 1908', credit: TBC2, hl: [A('a pigeon had')] });
  C(bikeScene, 'the law was the law', { mode: 'argue', n: [['THE LAW WAS THE LAW', 'the law was', 56]], ny: 220 });
  C(bikeScene, 'then a man on', { mode: 'rider', on: A('had a lamp') });
  C(bikeScene, 'so they lifted', { mode: 'lift' });
  C(bikeScene, 'the policeman was', { mode: 'lit', on: A('was satisfied') });
  P('tb_garage', 'and that is how', { b: ['THE END OF THE RACE', '', 'greatest race in', 120] });
  P('paris_crew', 'with a borrowed', { fy0: 0.2 });
  C(scores, '169 days', { bg: 'thomas_paris.jpg', size: 180, N: [['169', 'DAYS', A('169 days')], ['13,341', 'MILES DRIVEN', A('more than 13')], ['26', 'DAYS AHEAD', A('by 26')]] });

  // ===== P12 The children's car
  CH('P12', 12, 'THE CHILDREN’S CAR', 's_near_omsk', 'P11');
  M('but the race was', { lon: -275, lat: 50, span: 170 }, { lon: -270, lat: 53, span: 110 }, [gl([-268, 56], 'ZUST', 'one car was'), nt('APPROXIMATE POSITION', 'one car was')], { n: [['ONE CAR STILL OUT THERE', 'still out there', 52]] });
  P('s_mud', 'the italians were', { n: [['THOUSANDS OF MILES BEHIND', 'thousands of', 52]] });
  P('s_baikal', 'their driver had', { n: [['THE DRIVER IS CALLED HOME', 'called home', 52]] });
  F('s_face', 'only the poet', { n: [['THE POET', 'the poet']] });
  P('s_ditch', 'and the mechanic', { n: [['AND THE MECHANIC', 'and the mechanic']] });
  P('s_obi', 'no one was waiting', {});
  P('s_ferry', 'they kept going', {});
  const slow = { plain: 1, s0: 1.0, s1: 1.05, xf: false, cap: null };
  S(A('at the end of august') - 0.25, still1, { xf: false, img: 's_front.jpg', s0: 1.04, s1: 1.09, credit: SFC, cap: 'THE FRONTIER OF EUROPE, FROM SCARFOGLIO’S BOOK' });
  S(A('a little boy') - 0.25, still1, { xf: false, img: 's_front.jpg', s0: 1.3, s1: 1.36, dark: 0.35, credit: SFC });
  S(A('the two men') - 0.25, still1, { xf: false, img: 's_front.jpg', s0: 1.36, s1: 1.4, dark: 0.6, credit: SFC });
  S(A('they were locked') - 0.25, still1, { xf: false, img: 's_tragic.jpg', page: 1, credit: SFC });
  M('on the 17th of september', { lon: -346, lat: 53, span: 30 }, { lon: -353, lat: 50.5, span: 16 }, [ln([L_.RIG, [-337.7, 55.25], L_.BER, [-353.1, 50.9], PAR], 'on the 17th', 3.6), gl(PAR, 'PARIS', 'reached paris')], { n: [['17 SEPTEMBER 1908', 'the 17th']] });
  P('scarf_ny', 'it had been on', { b: ['DAY 218', 'THE CHILDREN’S CAR IS IN PARIS', '218 days'] });
  P('zust_crew', 'there were speeches', {});
  F('s_face', 'and scarfolio wrote', { n: [['HE FELT NOTHING', 'felt nothing']] });
  C(book, 'no joy', { img: 's_end.jpg', fx: 1, z0: 1.0, z1: 1.04, fy: 0.3, hl: [A('no joy'), A('yard by yard')] });
  C(book, 'but it is the destiny', { img: 's_end.jpg', fx: 0.6, z0: 0.95, z1: 0.985, fy: 0.5, hl: [1, 1, A('all beautiful things')] });

  // ===== Ending
  CH('Ending', 13, 'AFTER PARIS', 't62_1', 'P12');
  P('t62_1', 'back in america', {});
  P('roosevelt', 'the winners were invited', { fy0: 0.08, plain: 1, n: [['PRESIDENT ROOSEVELT', 'president']] });
  P('t37_1', 'they told him about', { n: [['JAPAN', 'about japan']] });
  P('t49_0', 'manchuria and siberia', { n: [['MANCHURIA', 'manchuria'], ['SIBERIA', 'and siberia']] });
  M('and they told him', vUS, vUS2, [ln(R_US, 'the worst roads', 2.4)], { b: ['THE WORST ROADS', 'WERE IN THE UNITED STATES', 'worst roads', 130] });
  P('roosevelt', 'he was not surprised', { s0: 1.9, s1: 1.96, fx0: 0.5, fy0: 0.3, plain: 1 });
  P('t65_0', 'the thomas company', {});
  F('t63_0', 'about five years', { n: [['THE COMPANY FAILS', 'it failed'], ['EVERYTHING IS SOLD', 'everything it owned', 50]] });
  C(lotCard, 'the most famous car', { at: A('1829') });
  P('t60_0', 'for decades', { filter: 'sepia(0.5) contrast(0.8) brightness(0.8) blur(1px)', plain: 1, n: [['OWNER TO OWNER', 'from owner'], ['FALLING APART', 'slowly falling']] });
  M('then in the 1960s', { lon: -112, lat: 39, span: 40 }, { lon: -118, lat: 39.3, span: 16 }, [gl([-119.8, 39.53], 'RENO, NEVADA', 'a collector in')], { n: [['THE 1960s', 'the 1960s']] });
  P('museum1', 'but he had to', { dark: 0.35, s0: 1.3, s1: 1.38, filter: 'grayscale(1) contrast(1.15) brightness(0.7)', plain: 1, n: [['IS IT THE REAL ONE?', 'the real one']] });
  F('face_schuster', 'so he found', { n: [['GEORGE SCHUSTER', 'george schuster'], ['IN HIS 90s', 'in his 90s']] });
  C(chassis, 'they took the car', { z: 1.0, plate: A('a piece of') });
  C(chassis, 'it was boilerplate', { z: 1.45, plate: 0, n: [['BOILER PLATE', 'it was boilerplate'], ['FROM A STEAM LOCOMOTIVE', 'from a steam', 48]], ny: 250 });
  P('t53_0', 'he had fixed it', { n: [['HIS OWN REPAIR', 'there himself']] });
  P('t56_1', 'somewhere in siberia', {});
  P('museum1', 'it was his car', { s0: 1.05, s1: 1.1, plain: 1 });
  P('museum2', 'today the thomas', { n: [['RENO, TODAY', 'in reno']] });
  P('t60_0', 'restored to the', {});
  F('face_schuster', 'george schuster died', { b: ['1873 – 1972', 'GEORGE SCHUSTER', 'died in 1972', 130] });
  P('t23_1', 'he had been hired', {});
  P('t52_0', 'nobody had planned', {});
  P('roberts', 'and of all the', {});
  P('t14_1', 'who climbed into', { plain: 1, fx0: 0.4, fx1: 0.6, dark: 0.1 });
  P('paris_crew', 'he was the only', { ny: 760, cap: null, fy0: 0.1, s0: 1.05, s1: 1.18, plain: 1, n: [['THE ONLY ONE', 'the only one'], ['STILL IN IT, IN PARIS', 'still in it', 50]] });
  S(END - 7.2, endCard, { xf: false });
}
// quiet shot for the accident: no looks, no transitions, nothing written on it
function still1(t, a, b, o) {
  const k = prog(t, a, b); CAM.s = 1; CAM.dx = 0; CAM.dy = 0;
  if (o.page) { const s = lerp(1.0, 1.05, k), im = IMG[o.img]; ctx.fillStyle = '#100d09'; ctx.fillRect(0, 0, W, H); const w = 1240 * s, h = w * im.height / im.width; ctx.save(); ctx.filter = 'brightness(0.72) sepia(0.15)'; ctx.drawImage(im, W / 2 - w / 2, lerp(-150, -230, k), w, h); ctx.restore(); }
  else photo(IMG[o.img], lerp(o.s0, o.s1, k), 0.5, 0.5, 'grayscale(1) contrast(1.05) brightness(0.8)');
  if (o.dark) black(o.dark); black(1 - prog(t, a, a + 0.6)); if (o.cap) label(o.cap, 80, H - 84, prog(t, a + 0.5, a + 1), { size: 22 }); credit(o.credit, fadeIO(t, a + 0.3, b - 0.1));
}
