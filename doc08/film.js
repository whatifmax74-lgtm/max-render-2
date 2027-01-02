// puts both worlds together. render(t): t in seconds, voice starts at 2.0
const LEN=78;const READY=(async()=>{await Promise.all([...document.fonts].map(f=>f.load()));await Promise.all([...['photo.jpg','plate.jpg','mask.png','p1.jpg','p2.jpg','p3.jpg','tin.jpg','cam_front.jpg','cam_side.jpg','cam_top.jpg','map.jpg'].map(async n=>I[n.split('.')[0]]=await im('img/'+n)),...['snow_02','snow_03','snow_field_aerial','wood_table_worn','worn_plaster_wall','dark_wooden_planks','rough_linen','rusty_metal_02','brown_leather'].flatMap(n=>['d','n','r'].map(async k=>I[n+'_'+k]=await im('t/'+n+'_'+k+'.jpg'))),(async()=>I.overcast_soil_puresky=await im('t/overcast_soil_puresky.jpg'))(),...['man_head','man_hands','man_hair','man_scalp','man_coat','rock',...['a','b'].flatMap(w=>['head','hands','coat','legs','boots'].map(p=>w+'_'+p))].map(loadBin)]);lens();buildDark();buildIce();return true})();
const CR='PHOTO: TEKNISKA MUSEET, CC BY 2.0';
function render(t){g2.setTransform(1,0,0,1,0,0);g2.globalAlpha=1;g2.filter='none';g2.fillStyle='#000';g2.fillRect(0,0,W,H);const x=P(t,67.55,68.45);
 if(x<1){const o=setDark(t);g2.drawImage(shoot(DK,dcam,o),0,0,W,H)}
 if(x>0){const o=setIce(t);g2.globalAlpha=x;g2.drawImage(shoot(IC,icam,o),0,0,W,H);g2.globalAlpha=1}
 const f=1-P(t,0,.35);if(f>0){g2.globalAlpha=f;g2.fillStyle='#000';g2.fillRect(0,0,W,H);g2.globalAlpha=1}
 const s='STOCKHOLM, 1930',n=Math.floor(cl((t-2.1)/.9)*s.length);text(s.slice(0,n),110,960,58,1-P(t,6.2,6.9),{f:'Cou',w:400,ls:3});
 text('RECONSTRUCTION',1830,80,25,.72*Math.max(win(t,2.4,21.3),win(t,29.,50.5),win(t,69.6,77.6)),{al:'right',ls:5,w:400});text('REAL PHOTOS, 1890s',1830,80,25,.72*win(t,21.5,28.8),{al:'right',ls:5,w:400});text('REAL PHOTO, 1897',1830,80,25,.8*win(t,54.4,67.6),{al:'right',ls:5,w:400});
 text(CR,1830,1040,20,.6*Math.max(win(t,21.5,28.8),win(t,54.4,67.6)),{al:'right',ls:2,w:300});
 // title
 const a=P(t,74,75.1)*(1-P(t,77.2,77.8));if(a>0){g2.fillStyle=`rgba(6,9,13,${.35*a})`;g2.fillRect(0,0,W,H);text('FROZEN FILM',960+L(14,0,a),590,190,a,{al:'center',w:700,ls:L(46,24,P(t,74,77.6)),c:'#fff'})}
 const e=P(t,77.3,77.95);if(e>0){g2.globalAlpha=e;g2.fillStyle='#000';g2.fillRect(0,0,W,H);g2.globalAlpha=1}}
