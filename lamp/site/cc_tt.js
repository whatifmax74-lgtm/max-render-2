const SHOTS=[{t0:0,t1:4,k:'tt'}];
function render(t){ const P=['idle','point','wave','shrug','cheer','think','head','hold','run','thumb'];
 let g=`<rect width="1920" height="1080" fill="#e9dcc4"/>`;
 g+=JENSEN({x:200,y:1040,h:900,pose:'present',face:'happy',t,talk:true})+BUYER({x:560,y:1040,h:900,pose:'point',face:'happy',t,look:-1})+METAG({x:900,y:1040,h:900,pose:'shrug',face:'worried',t,sweat:1})+SELLER({x:1230,y:1040,h:900,pose:'cheer',face:'laugh',t})+MINER({x:1600,y:1040,h:900,pose:'run',face:'shock',t});
 document.getElementById('stage').innerHTML=`<svg viewBox="0 0 1920 1080" width="1920" height="1080">${DEFS}${g}</svg>`;}
