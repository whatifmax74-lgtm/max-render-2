// ---------- THE STORY. Replace this demo. Times are the voice times from voice/voice_times.json ----------
// The demo shows: three places joined without a cut, walking, holding a prop, pop text, sound cues. Real examples: ../../01 Grandpa Billionaire/scene/gp_story*.js
window.LEN=12;                       // length of the whole video in seconds
const GOLDT=['#fff6b8','#ffb400'],BLU=['#d8ecff','#5b9fe0'],PNK=['#ffd9e6','#f0648c'];
// who speaks when: [person, words, start, length]  (drives the mouths)
for(const[p,x,a,d]of[[KID,"that's my hat",2.6,1.0],[GUS,'five dollars',1.2,.9]])say(p,x,a,d);
// FIX[start time]=[x,y,size]  puts a text at a fixed place on the 1920x1080 picture when it covers a face
scn(0,'WS',[[0,1.7,1.5,2.0,0,1.15,-1.2,46,.02],[2.4,.45,1.15,1.7,.5,1.05,-.3,40,0],[4,.1,1.3,1.6,.5,1.15,-.3,38,.02]],t=>{
  go(KID,.1,.9,[-.95,-.35],[.1,-.25],{mood:t<1.2?'calm':'shock'},.75,{r0:.6,sm:1});KID.hat.visible=false;
  st(GUS,.85,-.3,-.55,{mood:'smirk',r:[.44,.2,.38],rh:'open'});hold(GUS,[.47,.31,.44],HAT,-.3,.66);
  tx('$5',.85,1.75,-.3,.24,1.25,3.5,{c:GOLDT,sfx:'cash'})},{tr:null,fx:[[.15,'steps',-30]]});
scn(4,'KIT',[[4,-.8,1.7,1.2,-1.9,1.35,-1.9,50,.03],[6,.4,1.5,2.0,.3,1.0,-.2,46,0],[8,.9,1.5,1.9,.3,1.0,-.2,44,-.02]],t=>{
  st(GUS,.3,-1.0,.1,{mood:'laugh',r:[.3,.55+S(t*9)*.05,.2],rh:'open'});tx('DAY 1',.3,1.95,-1.0,.22,5.2,7.4,{c:WHT})},{ly:WARM});
scn(8,'TOWN',[[8,-3.2,6.4,3.4,-8.9,5.4,0,52,-.04],[10,-4.6,2.3,1.6,-8.2,1.35,0,48,0],[12,-5.2,1.5,.8,-7.8,1.2,-.05,44,.02]],t=>{amb(t,3,0,-5.2);
  st(MAX,-7.6,.1,PI/2-.2,{mood:'smirk'});tx('THE END',-7.6,2.6,.1,.4,9.6,11.9,{c:WHT,sfx:'ding'})});
