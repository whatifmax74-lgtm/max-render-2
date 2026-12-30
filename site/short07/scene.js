import * as T from 'three';
import {GLTFLoader} from './v/GLTFLoader.js';
import {RGBELoader} from './v/RGBELoader.js';
const W=innerWidth,H=innerHeight,K=W/1080;
const R=new T.WebGLRenderer({preserveDrawingBuffer:true});R.setPixelRatio(1);R.setSize(W,H);R.autoClear=false;R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;document.body.append(R.domElement);
const oc=document.createElement('canvas');oc.width=W;oc.height=H;document.body.append(oc);const g=oc.getContext('2d');
const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),ss=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)},mix=(a,b,t)=>a+(b-a)*t,mv=(a,b,t)=>a.map((v,i)=>mix(v,b[i],t));
let sd=7;const rnd=()=>{sd=(sd*16807)%2147483647;return sd/2147483647};
const NOISE=`float h1(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+1.),f.x),f.y);}
float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*vn(p);p=mat2(1.6,1.2,-1.2,1.6)*p;a*=.5;}return s;}`;
const TL=new T.TextureLoader(),tx=async(u,s,r)=>{const t=await TL.loadAsync('a/'+u);if(r){t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(r,r)}t.anisotropy=8;if(s)t.colorSpace=T.SRGBColorSpace;return t};
const GL=new GLTFLoader(),load=async n=>{const m=(await GL.loadAsync(`a/${n}/${n}.gltf`)).scene;m.traverse(o=>{if(o.isMesh){o.castShadow=o.receiveShadow=true;o.material.side=T.DoubleSide}});return m};
const RL=new RGBELoader(),hdr=async n=>{const t=await RL.loadAsync(`a/${n}.hdr`);t.mapping=T.EquirectangularReflectionMapping;return t};
const cvt=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'));const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return t};
const glowT=cvt(256,256,x=>{const r=x.createRadialGradient(128,128,0,128,128,128);for(let i=0;i<=20;i++){const u=i/20,q=Math.pow(1-u,3.2);r.addColorStop(u,`rgba(255,${mix(255,150,Math.min(1,u*3))|0},${mix(240,60,Math.min(1,u*3))|0},${q})`)};x.fillStyle=r;x.fillRect(0,0,256,256)});
const glow=(s,c=0xffffff)=>{const m=new T.Sprite(new T.SpriteMaterial({map:glowT,color:c,blending:T.AdditiveBlending,fog:false,depthWrite:false,transparent:true}));m.scale.setScalar(s);return m};
const [night,storm,misty]=await Promise.all(['kloppenheim_02_puresky','aristea_wreck_puresky','kloofendal_misty_morning_puresky'].map(hdr));
const cam=(f=40,n=.05,fa=900)=>new T.PerspectiveCamera(f,W/H,n,fa);
const aim=(C,p,l,roll=0,f)=>{C.position.set(...p);C.up.set(Math.sin(roll),Math.cos(roll),0);C.lookAt(...l);if(f)C.fov=f;C.updateProjectionMatrix();C.updateMatrixWorld()};

console.log('step 0',performance.now()|0);
// ================= 1. the real island: real heights + satellite picture =================
const I=(()=>{const S=new T.Scene();return{S,C:cam(38,.1,400)}})();
{const B=new Uint16Array(await (await fetch('a/elev.bin')).arrayBuffer()),gw=768,gh=896,hh=(x,y)=>B[cl(Math.round(y),0,gh-1)*gw+cl(Math.round(x),0,gw-1)]/65535*700;
 const x0=190,x1=560,y0=205,y1=755,nx=x1-x0,ny=y1-y0,G=new T.PlaneGeometry(1,1,nx,ny),p=G.attributes.position,uv=G.attributes.uv,cx=380,cy=490,V=.1/96.8*2.1;
 for(let j=0,i=0;j<=ny;j++)for(let k=0;k<=nx;k++,i++){const x=x0+k,y=y0+j;let q=hh(x,y);if(q<=1)q=-60;p.setXYZ(i,(x-cx)/10,q*V,(y-cy)/10);uv.setXY(i,(x+.5)/gw,1-(y+.5)/gh)}
 G.computeVertexNormals();const sat=await tx('sat.jpg',1);const m=new T.MeshStandardMaterial({map:sat,roughness:.95,metalness:0});I.u={snow:{value:0},t:{value:0}};
 m.onBeforeCompile=s=>{s.uniforms.snow=I.u.snow;s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 wp;').replace('#include <begin_vertex>','#include <begin_vertex>\nwp=position;');
  s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 wp;uniform float snow;'+NOISE).replace('#include <map_fragment>',`#include <map_fragment>
  float nn=fbm(wp.xz*9.);diffuseColor.rgb*=1.5*(.65+.7*nn);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.80,.85,.92),snow*smoothstep(.12,.55,wp.y*.7+nn*.65-.12));`)};
 const M=new T.Mesh(G,m);M.castShadow=M.receiveShadow=true;I.S.add(M);
 I.sea=new T.Mesh(new T.PlaneGeometry(500,500).rotateX(-Math.PI/2),new T.ShaderMaterial({transparent:false,uniforms:I.su={t:I.u.t,sun:{value:new T.Vector3()},sc:{value:new T.Color()},base:{value:new T.Color()},hz:{value:new T.Color()},cp:{value:new T.Vector3()}},vertexShader:`varying vec3 w;void main(){w=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
 fragmentShader:`varying vec3 w;uniform float t;uniform vec3 sun,sc,base,hz,cp;${NOISE}
 void main(){vec3 v=normalize(cp-w);float d=length(cp-w);vec2 p=w.xz*5.;float e=.05;float s=t*.6;
 float a=fbm(p+s),b=fbm(p+vec2(e,0.)+s),c=fbm(p+vec2(0.,e)+s);float am=.12/(1.+d*.07);vec3 n=normalize(vec3((a-b)/e*am,1.,(a-c)/e*am));
 float f=.03+.97*pow(1.-max(dot(n,v),0.),5.);vec3 r=reflect(-v,n);float sp=pow(max(dot(r,normalize(sun)),0.),38.)*.32;
 vec3 c0=base*(.7+.6*fbm(w.xz*.35))+hz*f*.7+sc*sp;c0=mix(c0,hz,smoothstep(50.,170.,d));gl_FragColor=vec4(c0,1.);}`}));I.S.add(I.sea);
 I.sun=new T.DirectionalLight(0xffffff,1);I.sun.castShadow=true;I.sun.shadow.mapSize.set(2048,2048);Object.assign(I.sun.shadow.camera,{left:-28,right:28,top:30,bottom:-30,near:1,far:120});I.sun.shadow.bias=-.0015;I.sun.shadow.normalBias=.05;I.S.add(I.sun);I.hem=new T.HemisphereLight(0x8fb0e0,0x223040,1);I.S.add(I.hem);
 const P=(lon,lat)=>{const n=2**11,X=(lon+180)/360*n,la=lat*Math.PI/180,Y=(1-Math.log(Math.tan(la)+1/Math.cos(la))/Math.PI)/2*n;return[(X-1966)/6*768,(Y-1356)/7*896]};
 const land=(q)=>{let b=null;for(let r=0;r<40&&!b;r++)for(let a=0;a<24;a++){const x=q[0]+r*Math.cos(a*.262),y=q[1]+r*Math.sin(a*.262);if(hh(x,y)>22){b=[x,y];break}}return b};
 const mk=(q)=>{const l=land(q),v=[(l[0]-cx)/10,hh(...l)*V+.12,(l[1]-cy)/10],a=glow(1.8),li=new T.PointLight(0xff8a35,0,7,1.6);a.position.set(...v);li.position.set(v[0],v[1]+.35,v[2]);a.material.depthTest=false;a.renderOrder=5;I.S.add(a,li);return{v,a,li}};
 I.A=mk(P(166.08,-50.83));I.B=mk([372,280]);console.log('fires',I.A.v,I.B.v);
 // drifting cloud sheets
 I.cl=[1.9,2.5].map((y,i)=>{const m=new T.Mesh(new T.PlaneGeometry(120,120).rotateX(-Math.PI/2),new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{t:I.u.t,o:{value:.5},c:{value:new T.Color()},k:{value:i*13.7}},vertexShader:`varying vec3 w;void main(){w=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec3 w;uniform float t,o,k;uniform vec3 c;${NOISE}void main(){float a=fbm(w.xz*.16+k+vec2(t*.05,t*.02));a=smoothstep(.5,.85,a+.15*fbm(w.xz*.9+t*.1));float r=length(w.xz);gl_FragColor=vec4(c,a*o*(1.-smoothstep(35.,60.,r)));}`}));m.position.y=y;I.S.add(m);return m});
}
// look: 0 night, 1 dawn, 2 day overcast
const LK=[{sun:[-14,13,-20],sc:0x9fc0ff,si:3.3,hem:.85,base:0x040b18,hz:0x16263f,cl:0x24344e,co:.22,spec:[.55,.72,1.1]},{sun:[24,7,-12],sc:0xffc79a,si:2.6,hem:.8,base:0x122430,hz:0x9a94a0,cl:0xb8a9ab,co:.32,spec:[1.3,.85,.6]},{sun:[16,24,8],sc:0xf4f2ff,si:2.2,hem:1.0,base:0x12303c,hz:0x8fa3b3,cl:0xc9d3dc,co:.24,spec:[.8,.8,.85]}];
function isl(t,l,fa,fb,snow=0,cs=1,l2=l,m=0){const a=LK[l],b=LK[l2],c=(x,y)=>new T.Color(x).lerp(new T.Color(y),m);I.u.t.value=t*cs;I.u.snow.value=snow;I.sun.position.set(...mv(a.sun,b.sun,m));I.sun.color=c(a.sc,b.sc);I.sun.intensity=mix(a.si,b.si,m);I.hem.intensity=mix(a.hem,b.hem,m);
 const su=I.su;su.sun.value.copy(I.sun.position);su.base.value=c(a.base,b.base);su.hz.value=c(a.hz,b.hz);su.sc.value.setRGB(...mv(a.spec,b.spec,m));su.cp.value.copy(I.C.position);I.S.background=c(a.hz,b.hz);I.S.fog=new T.Fog(I.S.background,45,150);
 for(const q of I.cl){q.material.uniforms.c.value=c(a.cl,b.cl);q.material.uniforms.o.value=mix(a.co,b.co,m)}
 [[I.A,fa],[I.B,fb]].forEach(([f,v],i)=>{const k=v*(1+.12*Math.sin(t*13+i*2)+.08*Math.sin(t*29+i));f.a.material.opacity=cl(k);f.a.visible=v>.01;f.a.scale.setScalar((I.C.position.y>15?3.1:1.7)*(.6+.4*k));f.li.intensity=14*k});return I}

console.log('step 1',performance.now()|0);
// ================= 2. the hut table =================
const D={S:new T.Scene(),C:cam(38,.02,30)};D.S.background=new T.Color(0x040302);D.S.environment=night;D.S.environmentIntensity=.3;
{const plank=cvt(1024,1024,x=>{for(let i=0;i<8;i++){const v=34+rnd()*16;x.fillStyle=`rgb(${v*1.35|0},${v|0},${v*.7|0})`;x.fillRect(0,i*128,1024,128);for(let k=0;k<70;k++){x.strokeStyle=`rgba(0,0,0,${.06+rnd()*.14})`;x.lineWidth=1+rnd()*2;x.beginPath();const y=i*128+rnd()*128;x.moveTo(0,y);x.bezierCurveTo(300,y+rnd()*14-7,700,y+rnd()*14-7,1024,y);x.stroke()}x.fillStyle='#050302';x.fillRect(0,i*128,1024,6);x.fillRect(rnd()*1000,i*128,4,128)}});
 const wall=new T.Mesh(new T.PlaneGeometry(5,3),new T.MeshStandardMaterial({map:plank,roughness:.9}));wall.position.set(0,1.2,-.95);wall.receiveShadow=true;D.S.add(wall);
 const tb=await load('WoodenTable_01');tb.scale.set(1.15,1,1.5);D.S.add(tb);const box=new T.Box3().setFromObject(tb),Y=box.max.y;D.Y=Y;
 const put=(m,x,z,r=0,s=1,y=0)=>{m.position.set(x,Y+y,z);m.rotation.y=r;m.scale.setScalar(s);D.S.add(m);return m};
 D.lamp=put(await load('wooden_lantern_01'),-.27,-.2,.55,.85);D.lamp.traverse(o=>{if(o.isMesh&&/glass/.test(o.material.name)){o.material.transparent=true;o.material.opacity=.25;o.castShadow=false}});
 D.fl=glow(.34);D.fl.position.set(-.27,Y+.14,-.2);D.S.add(D.fl);const fc=new T.Mesh(new T.SphereGeometry(.014,12,12).scale(1,2.1,1),new T.MeshBasicMaterial({color:new T.Color(9,4.6,1.5)}));fc.position.set(-.27,Y+.135,-.2);D.S.add(fc);
 D.li=new T.PointLight(0xffc489,1,6,1.7);D.li.position.set(-.2,Y+.42,-.02);D.li.castShadow=true;D.li.shadow.mapSize.set(1024,1024);D.li.shadow.bias=-.002;D.li.shadow.radius=5;D.S.add(D.li);
 // the diary: two bowed pages with unreadable handwriting
 const page=s=>cvt(700,960,x=>{x.fillStyle='#d9c39a';x.fillRect(0,0,700,960);for(let i=0;i<500;i++){x.fillStyle=`rgba(120,80,30,${rnd()*.06})`;x.beginPath();x.arc(rnd()*700,rnd()*960,rnd()*40,0,7);x.fill()}x.strokeStyle='rgba(38,24,16,.85)';for(let l=0;l<(s?13:19);l++){let y=95+l*43,X=70;while(X<(l==(s?12:18)?330:620)){const w=30+rnd()*70;x.lineWidth=2+rnd()*1.4;x.beginPath();x.moveTo(X,y);for(let k=0;k<w;k+=8)x.quadraticCurveTo(X+k+3,y-6-rnd()*(rnd()<.2?26:13),X+k+8,y+rnd()*3);x.stroke();X+=w+15}}const e=x.createLinearGradient(s?0:700,0,s?140:560,0);e.addColorStop(0,'rgba(50,25,5,.6)');e.addColorStop(1,'rgba(50,25,5,0)');x.fillStyle=e;x.fillRect(0,0,700,960)});
 D.book=new T.Group();for(const s of[0,1]){const q=new T.PlaneGeometry(.17,.235,24,1).rotateX(-Math.PI/2),p=q.attributes.position;for(let i=0;i<p.count;i++){const u=(p.getX(i)+.085)/.17,v=s?u:1-u;p.setY(i,.012+.02*Math.sin(Math.min(1,v*1.25)*Math.PI*.8)*(1-v*.35))}q.computeVertexNormals();const m=new T.Mesh(q,new T.MeshStandardMaterial({map:page(s),roughness:.85,side:T.DoubleSide}));m.position.x=s?.085:-.085;m.castShadow=m.receiveShadow=true;D.book.add(m)}
 const cov=new T.Mesh(new T.BoxGeometry(.36,.012,.25),new T.MeshStandardMaterial({color:0x2a140a,roughness:.7}));cov.position.y=.005;cov.castShadow=true;D.book.add(cov);put(D.book,.09,.12,-.22);
 // tin cup of root beer
 const pr=[[0,0],[.036,0],[.038,.004],[.04,.085],[.043,.088],[.04,.09],[.037,.086],[.035,.008],[0,.006]].map(a=>new T.Vector2(...a));D.cup=new T.Group();const tin=new T.MeshStandardMaterial({color:0xa9a59c,metalness:.85,roughness:.42,side:T.DoubleSide});const cb=new T.Mesh(new T.LatheGeometry(pr,40),tin),hd=new T.Mesh(new T.TorusGeometry(.026,.0045,10,24,Math.PI*1.25),tin);hd.position.set(.043,.047,0);hd.rotation.z=-Math.PI*.62;const be=new T.Mesh(new T.CircleGeometry(.0365,32).rotateX(-Math.PI/2),new T.MeshStandardMaterial({color:0x2c1204,roughness:.12}));be.position.y=.072;for(const o of[cb,hd,be]){o.castShadow=o.receiveShadow=true;D.cup.add(o)}put(D.cup,-.06,-.02,-.5);
 const mp=await tx('p_musgrave.jpg',1);D.por=new T.Group();const pm=new T.Mesh(new T.PlaneGeometry(.30,.3625),new T.MeshStandardMaterial({map:mp,roughness:.8,color:0xe6cda0}));pm.position.z=.012;const fr=new T.Mesh(new T.BoxGeometry(.345,.408,.018),new T.MeshStandardMaterial({color:0x3a1e0e,roughness:.45}));for(const o of[pm,fr]){o.castShadow=o.receiveShadow=true;D.por.add(o)}D.por.position.set(.1,Y+.2,-.17);D.por.rotation.set(-.13,-.16,0);D.S.add(D.por);
 // school: books, chess, five plates
 D.sch=new T.Group();D.S.add(D.sch);const bk=await load('book_encyclopedia_set_01'),bs=[];bk.traverse(o=>o.isMesh&&bs.push(o));[0,3,6].forEach((n,i)=>{const o=bs[n].clone();o.material=o.material.clone();o.material.color.setRGB(.75,.6,.45);o.geometry=o.geometry.clone();o.geometry.center();const b=new T.Box3().setFromBufferAttribute(o.geometry.attributes.position),sz=b.getSize(new T.Vector3());const G=new T.Group();o.position.set(0,0,0);o.rotation.set(0,0,Math.PI/2);G.add(o);G.rotation.y=.4+i*.33;G.position.set(.24,Y+.022+i*.042,-.24);D.sch.add(G)});
 const ch=await load('chess_set');ch.scale.setScalar(.62);ch.position.set(.13,Y,.1);ch.rotation.y=.5;D.sch.add(ch);const pl=await load('carved_wooden_plate');for(let i=0;i<5;i++){const q=pl.clone();q.scale.setScalar(.62);q.position.set(-.1,Y+i*.014,.02);q.rotation.y=i;D.sch.add(q)}}

console.log('step 2',performance.now()|0);
// ================= 3. the storm =================
const O={S:new T.Scene(),C:cam(44,.3,900)};O.S.background=storm;O.S.environment=storm;O.S.fog=new T.FogExp2(0x0a121c,.0062);
const wave=(x,z,t)=>{let y=0;for(const[ax,az,l,a,s]of[[.9,.43,46,1.25,1],[.6,-.8,27,.75,1.25],[-.3,.95,15,.4,1.6],[1,.1,8.5,.2,2.1]]){const k=6.283/l;y+=a*Math.pow(.5+.5*Math.sin((x*ax+z*az)*k+t*Math.sqrt(9.8*k)*s*.8),1.6)*2-a*.8}return y};
{const G=new T.PlaneGeometry(260,260,230,230).rotateX(-Math.PI/2);G.translate(0,0,-70);O.G=G;O.base=G.attributes.position.array.slice();O.u={t:{value:0},fl:{value:0}};
 const m=new T.MeshStandardMaterial({color:0x07141b,roughness:.36,metalness:.05,envMapIntensity:1});m.onBeforeCompile=s=>{s.uniforms.t=O.u.t;s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 wp;').replace('#include <begin_vertex>','#include <begin_vertex>\nwp=position;');s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 wp;uniform float t;'+NOISE).replace('#include <normal_fragment_maps>',`vec2 q=wp.xz*.9+vec2(t*.9,t*.4);float e=.08,A=fbm(q),B=fbm(q+vec2(e,0.)),Cc=fbm(q+vec2(0.,e));normal=normalize(normal+(viewMatrix*vec4((A-B)/e*.3,0.,(A-Cc)/e*.3,0.)).xyz);`).replace('#include <map_fragment>',`float fo=fbm(wp.xz*.55+vec2(t*.5,0.));float foam=smoothstep(.62,.95,fo*.75+wp.y*.17)*smoothstep(.35,.6,fbm(wp.xz*3.5));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.55,.62,.66),foam);`)};
 O.sea=new T.Mesh(G,m);O.sea.frustumCulled=false;O.S.add(O.sea);O.ship=new T.Group();const s=await load('dutch_ship_medium');s.traverse(o=>{if(o.isMesh){o.castShadow=o.receiveShadow=false;o.material=o.material.clone();o.material.color.setRGB(.55,.5,.45);if(/sail/.test(o.material.name))o.material.color.setRGB(.5,.5,.5)}});O.ship.add(s);
 O.lt=[[-9.4,6.6,0],[2,4.4,1.5],[10.5,5.2,0]].map(p=>{const a=glow(1.3,0xff8f3a);a.position.set(...p);O.ship.add(a);return a});O.li=new T.PointLight(0xff9a45,60,26,1.5);O.li.position.set(1,8,2.5);O.ship.add(O.li);O.S.add(O.ship);
 const rk=await load('boulder_01'),rn=await load('namaqualand_boulder_02');[[13,-1.4,-27,9,0],[19,-1.5,-31,12,1.4],[8.5,-1.8,-22,6,2.2],[25,-2,-26,11,.7],[16,-2,-20,7,3]].forEach(([x,y,z,k,r],i)=>{const q=(i%2?rn:rk).clone();q.position.set(x,y,z);q.scale.set(k,k*1.05,k);q.rotation.y=r;q.traverse(o=>{if(o.isMesh){o.material=o.material.clone();o.material.color.setRGB(.33,.35,.38);o.material.roughness=.35;o.castShadow=o.receiveShadow=false}});O.S.add(q)});
 O.sun=new T.DirectionalLight(0xa9c6ff,1.7);O.sun.position.set(-20,30,-40);O.S.add(O.sun);O.fl=new T.DirectionalLight(0xdfe9ff,0);O.fl.position.set(18,40,20);O.S.add(O.fl);
 O.sp=[];const pt=cvt(128,128,x=>{const r=x.createRadialGradient(64,64,0,64,64,64);r.addColorStop(0,'rgba(225,235,240,.9)');r.addColorStop(.5,'rgba(200,215,225,.35)');r.addColorStop(1,'rgba(200,215,225,0)');x.fillStyle=r;x.fillRect(0,0,128,128)});for(let i=0;i<150;i++){const q=new T.Sprite(new T.SpriteMaterial({map:pt,transparent:true,depthWrite:false,color:0x9fb0ba}));q.userData={a:rnd()*6.28,v:4+rnd()*11,u:8+rnd()*13,s:.7+rnd()*2.6,d:rnd()*.35,o:rnd()};O.S.add(q);O.sp.push(q)}}
const HIT=30.62;
function sea(t,near){O.u.t.value=t;const p=O.G.attributes.position,b=O.base;for(let i=0;i<p.count;i++)p.array[i*3+1]=wave(b[i*3],b[i*3+2],t);p.needsUpdate=true;O.G.computeVertexNormals();
 let f=0;for(const[a,k]of[[21.5,.8],[24.95,1],[27.7,.75],[29.0,1],[HIT,1.2]]){const d=t-a;if(d>=0&&d<.7)f=Math.max(f,k*(d<.06?1:d<.12?.25:Math.exp(-(d-.12)*6)))}O.f=f;O.fl.intensity=3.6*f;O.S.backgroundIntensity=.06+.10*f;O.S.environmentIntensity=.16+.28*f;O.S.fog.color.setRGB(.006+.05*f,.011+.06*f,.018+.08*f);
 const k=cl((t-24.6)/(HIT-24.6)),h=t>=HIT,q=t-HIT;let x=near?mix(-13,3.2,k*k*.45+k*.55):mix(-9,-3,(t-20.7)/4),z=near?-32:-95,y=wave(x,z,t)*.62-.4,rz=.09*Math.sin(t*1.15),rx=.13*Math.sin(t*.9+1);if(h){const e=1-Math.exp(-q*5);x+=.7*e;y+=1.1*e;rx+=.30*e;rz+=.12*e}
 O.ship.position.set(x,y,z);O.ship.rotation.set(rx,near?-.32:-.5,rz,'YXZ');for(const[i,a]of O.lt.entries())a.material.opacity=.8+.2*Math.sin(t*17+i*3);
 for(const s of O.sp){const u=s.userData,c=((t*.55+u.o)%1),d=h?q-u.d:-1;if(near&&d>0&&d<1.7){s.visible=true;s.position.set(14+Math.cos(u.a)*u.v*d,1+u.u*d-9*d*d,-29+Math.sin(u.a)*u.v*d*.6);const big=u.o<.22;s.scale.setScalar(big?u.s*(.8+d*.9):.10+u.s*.13);s.material.opacity=(big?.17:.75)*(1-d/1.7)*Math.min(1,d*12)}else if(near&&u.d<.13){s.visible=true;s.position.set(12+(u.a-3)*3,1+u.u*.42*c-3*c*c,-24+Math.sin(u.a)*4);s.scale.setScalar(u.s*(1+c*2));s.material.opacity=.3*(1-c)}else s.visible=false}return O}

console.log('step 3',performance.now()|0);
// ================= 4. the northern camp =================
const N={S:new T.Scene(),C:cam(40,.05,300)};N.S.background=misty;N.S.environment=misty;N.S.environmentIntensity=.42;N.S.backgroundIntensity=.42;N.S.backgroundBlurriness=.05;N.S.fog=new T.FogExp2(0x59636c,.085);
{const G=new T.PlaneGeometry(40,40,120,120).rotateX(-Math.PI/2),p=G.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),z=p.getZ(i);p.setY(i,.05*Math.sin(x*1.7+z)+.04*Math.sin(z*2.3-x*.6)-.05)}G.computeVertexNormals();const m=new T.MeshStandardMaterial({map:await tx('ground_d.jpg',1,14),normalMap:await tx('ground_n.jpg',0,14),roughness:.95,color:0xa7afb8});m.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 wp;').replace('#include <begin_vertex>','#include <begin_vertex>\nwp=position;');s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 wp;'+NOISE).replace('#include <map_fragment>','#include <map_fragment>\ndiffuseColor.rgb=mix(diffuseColor.rgb,vec3(.72,.77,.83),smoothstep(.46,.62,fbm(wp.xz*1.6)*.8+fbm(wp.xz*9.)*.25)*.9);')};const f=new T.Mesh(G,m);f.receiveShadow=true;N.S.add(f);
 const a=await load('stone_fire_pit');a.position.set(0,-.02,0);N.S.add(a);const d=await load('dry_branches_medium_01');d.scale.setScalar(.7);d.position.set(0,.1,0);d.traverse(o=>{if(o.isMesh)o.material.color.setRGB(.25,.23,.22)});N.S.add(d);const r=await load('boulder_01'),r2=await load('namaqualand_boulder_02');[[-1.5,-1.7,1.3,0],[1.7,-2.2,1.7,2],[.2,-3.6,2.3,1],[-3,-4,2.6,3]].forEach(([x,z,s,y],i)=>{const q=(i%2?r2:r).clone();q.position.set(x,-.15,z);q.scale.setScalar(s);q.rotation.y=y;N.S.add(q)});
 const cone=new T.ConeGeometry(.032,.024,14,1,true),lm=new T.MeshStandardMaterial({color:0xb9ad98,roughness:.6,side:T.DoubleSide});for(let i=0;i<46;i++){const c=new T.Mesh(cone,lm),q=rnd()*6.28,w=rnd()*.3;c.position.set(.62+Math.cos(q)*w,.02+rnd()*.03,.72+Math.sin(q)*w*.7);c.rotation.set(rnd()*3,rnd()*6,rnd()*3);c.castShadow=true;N.S.add(c)}
 const l=new T.DirectionalLight(0xcfdcf0,1.3);l.position.set(-4,6,3);l.castShadow=true;l.shadow.mapSize.set(1024,1024);N.S.add(l);
 N.sm=[0,1,2].map(i=>{const m=new T.Sprite(new T.SpriteMaterial({map:glowT,color:0x8a939c,transparent:true,opacity:.1,depthWrite:false}));N.S.add(m);return m})}

console.log('step 4',performance.now()|0);
// ================= 5. real pictures from the time =================
const X={S:new T.Scene(),C:new T.OrthographicCamera(-1,1,1,-1,0,1)},XT={};for(const k of['wreck','crew','hearth']){const t=await TL.loadAsync(`a/p_${k}.jpg`);t.anisotropy=8;XT[k]=t}
const XM=new T.ShaderMaterial({depthTest:false,uniforms:{m:{value:null},a:{value:new T.Vector4()},t:{value:0},warm:{value:0},sh:{value:new T.Vector2()},fp:{value:new T.Vector2(.5,.5)}},vertexShader:`varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}`,fragmentShader:`varying vec2 u;uniform sampler2D m;uniform vec4 a;uniform float t,warm;uniform vec2 sh,fp;${NOISE}
void main(){vec2 p=a.xy+(u-.5)*a.zw;float d=textureLod(m,p,5.).r*.6+textureLod(m,p,6.).r*.4;p+=sh*(d-.45);float l=texture2D(m,p).r;l=pow(l,2.7)*.8;
vec3 cold=mix(vec3(.02,.03,.05),vec3(.92,.96,1.),l),hot=mix(vec3(.05,.018,.006),vec3(1.25,.92,.58),l);vec3 c=mix(cold,hot,warm);
float f=1.+.10*sin(t*11.)+.07*sin(t*23.3);float g=exp(-dot((p-fp)*vec2(2.6,2.2),(p-fp)*vec2(2.6,2.2)));c*=mix(1.,.62+.45*g*f,warm);c+=vec3(1.,.42,.1)*g*g*.22*f*warm;
float ds=fbm(u*vec2(9.,16.)+vec2(t*.12,t*.25));c+=.05*smoothstep(.55,.8,ds);gl_FragColor=vec4(c,1.);}`});X.S.add(new T.Mesh(new T.PlaneGeometry(2,2),XM));
function pic(k,t,z,x,y,warm=0,sh=[0,0],fp=[.5,.5]){const T0=XT[k],ar=T0.image.width/T0.image.height,h=1/z,w=h*(9/16)/ar;XM.uniforms.m.value=T0;XM.uniforms.a.value.set(cl(x,w/2,1-w/2),cl(y,h/2,1-h/2),w,h);XM.uniforms.t.value=t;XM.uniforms.warm.value=warm;XM.uniforms.sh.value.set(...sh);XM.uniforms.fp.value.set(...fp);return X}

// ================= post: bloom from the mip chain + filmic grade =================
const rt=new T.WebGLRenderTarget(W,H,{samples:4,type:T.HalfFloatType,generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter});
const qs=new T.Scene(),qc=new T.OrthographicCamera(-1,1,1,-1,0,1),Q=new T.ShaderMaterial({depthTest:false,uniforms:{c:{value:rt.texture},ex:{value:1},t:{value:0},cold:{value:0},sa:{value:1},px:{value:new T.Vector2(1/W,1/H)}},vertexShader:`varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}`,
fragmentShader:`varying vec2 u;uniform sampler2D c;uniform float ex,t,cold,sa;uniform vec2 px;
vec3 b(float l){vec2 r=px*exp2(l)*.7;return .25*(textureLod(c,u+r*vec2(1,1),l).rgb+textureLod(c,u+r*vec2(-1,1),l).rgb+textureLod(c,u+r*vec2(1,-1),l).rgb+textureLod(c,u+r*vec2(-1,-1),l).rgb);}
vec3 br(vec3 a){return a*smoothstep(.35,1.4,max(a.r,max(a.g,a.b)));}
float h(vec2 p){return fract(sin(dot(p,vec2(12.98,78.23)))*43758.5);}
void main(){vec3 a=textureLod(c,u,0.).rgb;a+=br(b(3.))*.16+br(b(4.))*.14+br(b(5.))*.12+br(b(6.))*.08;a*=ex;
a=(a*(2.51*a+.03))/(a*(2.43*a+.59)+.14);float l=dot(a,vec3(.3,.6,.1));a=mix(vec3(l),a,sa);a*=mix(vec3(1.),vec3(.88,.98,1.1),cold);
vec2 q=(u-.5)*vec2(.9,1.);a*=1.-.75*smoothstep(.32,.82,length(q)*1.25);a=clamp(a,0.,1.);a=mix(1.055*pow(a,vec3(1./2.4))-.055,12.92*a,step(a,vec3(.0031308)));a+=(h(u*vec2(719.,1311.)+fract(t)*7.)-.5)*.018;gl_FragColor=vec4(a,1.);}`});qs.add(new T.Mesh(new T.PlaneGeometry(2,2),Q));

console.log('step 5',performance.now()|0);
// ================= shots =================
const DUR=50.53,E=(a,b,t)=>cl((t-a)/(b-a)),ez=k=>k*k*(3-2*k);
const seaA=(T,k)=>{const s=sea(T,1),q=T-HIT,j=q>0?Math.exp(-q*4)*.7:0;aim(O.C,[13+j*Math.sin(T*71),4.0+wave(12,2,T)*.25+j*Math.cos(T*83),3-3*k],[5.5+j*Math.sin(T*67),7.4,-31],-.05+.03*Math.sin(T*1.2)+j*.07*Math.sin(T*59),50);return[s,2.4,.5]};
const wide=(t,k,z0,z1,x0,x1)=>aim(I.C,[mix(x0,x1,k),mix(z0,z1,k),mix(z0,z1,k)*.76],[-1.2,0,-3.5],mix(.09,.02,k),42);
const SH=[
[0,1.15,(t,k)=>seaA(30.45+t*1.15,k)],
[1.15,2.42,(t,k)=>{wide(t,ez(k),50,41,16,9);isl(t+20,0,1,1);return[I,2.2,.3]}],
[2.42,3.72,(t,k)=>{wide(t,k,42,40,-9,-1);isl(38+k*16,2,1,1,ss(.05,.28,k)*(1-ss(.36,.5,k)));return[I,1.0,.3]}],
[3.72,5.2,(t,k)=>{wide(t,ez(k),40,33,5,1);isl(t+20,0,1,1);return[I,2.2,.3]}],
[5.2,7.9,(t,k)=>{aim(D.C,mv([.42,D.Y+.72,1.05],[.2,D.Y+.42,.68],ez(k)),[-.05,D.Y+.05,-.02],mix(.06,0,k),36);return tab(t,0)}],
[7.9,12.12,(t,k)=>{aim(D.C,mv([-.2,D.Y+.30,1.0],[.0,D.Y+.25,.72],ez(k)),mv([.03,D.Y+.17,-.1],[.1,D.Y+.215,-.17],ez(k)),mix(-.03,.015,k),36);return tab(t,2)}],
[12.12,14.35,(t,k)=>[pic('wreck',t,mix(1.12,1.32,k),mix(.30,.36,k),mix(.50,.46,k),0,[.03*(k-.5),.012]),1.25,.35]],
[14.35,16.82,(t,k)=>[pic('crew',t,mix(1.02,1.36,ez(k)),mix(.5,.5,k),mix(.5,.66,ez(k)),.25,[.022*(k-.5),.01],[.5,.75]),1.35,0]],
[16.82,18.55,(t,k)=>{const v=I.A.v,a=.4+.5*k;aim(I.C,[v[0]+Math.sin(a)*(8-1.5*k),5.2-k,v[2]+Math.cos(a)*(8-1.5*k)],[v[0],.2,v[2]],0,36);isl(t+30,0,1,0);return[I,1.35,.3]}],
[18.55,20.7,(t,k)=>{const e=ez(k),v=I.A.v;aim(I.C,mv([v[0]+3,12,v[2]+9],[5,48,30],e),mv([v[0],0,v[2]],[-1.2,0,-3.5],e),.0,mix(38,42,e));isl(t+30,0,1,0);return[I,mix(1.5,2.2,k),.35]}],
[20.7,22.75,(t,k)=>{const s=sea(t,0);aim(O.C,[1+.5*k,4.6+wave(1,2,t)*.35-.3*k,6-2*k],[-4,5.5,-90],.03*Math.sin(t*.9),mix(30,25,k));return[s,2.6,.5]}],
[22.75,24.6,(t,k)=>{const s=sea(t,0),p=O.ship.position;aim(O.C,[p.x+11-2*k,3.4+wave(p.x+10,-68,t)*.3,-66-3*k],[p.x-1,p.y+8.5,-95],-.05,48);return[s,2.6,.5]}],
[24.6,26.3,(t,k)=>{const s=sea(t,1);aim(O.C,[-4+3*k,3.6+wave(0,4,t)*.3,5-3*k],[-4+4*k,8.4,-32],.04*Math.sin(t*1.1),52);return[s,2.5,.5]}],
[26.3,28.2,(t,k)=>{const s=sea(t,1),p=O.ship.position;aim(O.C,[p.x+19-2*k,6.0,p.z+10],[p.x+2,p.y+6.5,p.z],.07-.04*k,54);return[s,2.5,.5]}],
[28.2,31.95,(t,k)=>seaA(t,k)],
[31.95,33.75,(t,k)=>{const v=I.B.v;aim(I.C,mv([v[0]-13,9,v[2]-11],[v[0]-9,7.4,v[2]-11.5],k),[v[0]+3.5,0,v[2]+6],.04,44);isl(t+60,1,0,0);return[I,1.35,.05]}],
[33.75,35.7,(t,k)=>{const v=I.B.v;aim(I.C,mv([v[0]-8,8.5,v[2]-10],[v[0]-6,6.6,v[2]-9],ez(k)),[v[0]+1.6,0,v[2]+2.4],-.03,42);isl(t+60,1,0,ss(33.9,34.4,t));return[I,1.3,.05]}],
[35.7,38.25,(t,k)=>{wide(t,k,46,42,-12,-8);isl(t*1.6,1,1,1,0,1,2,ss(35.7,37.6,t));return[I,1.15,.15]}],
[38.25,41.5,(t,k)=>{wide(t,k,42,39,-8,-3);isl(38.25+(t-38.25)*9,2,1,1,ss(39.6,41.0,t));return[I,mix(1.1,.9,k),.35]}],
[41.5,43.35,(t,k)=>[pic('hearth',t,mix(1.0,1.08,k),mix(.70,.24,ez(k)),.5,.8,[.02*(k-.5),.006],[.66,.55]),1.0,0]],
[43.35,44.8,(t,k)=>{aim(D.C,mv([.45,D.Y+.26,.55],[.34,D.Y+.18,.42],k),[.1,D.Y+.04,.04],.03,34);return tab(t,1)}],
[44.8,46.75,(t,k)=>{aim(N.C,mv([1.25,.85,2.4],[.8,.55,1.75],k),[.1,.12,-.1],-.03,42);N.sm.forEach((s,i)=>{const c=(t*.35+i/3)%1;s.position.set(.1*Math.sin(t+i),.3+c*1.2,0);s.scale.setScalar(.35+c*.9);s.material.opacity=.13*(1-c)*Math.min(1,c*5)});return[N,1.25,1]}],
[46.75,DUR+.01,(t,k)=>{wide(t,ez(k),32,50,2,16);isl(t+20-DUR,0,1,1);return[I,2.2,.3]}]];
function tab(t,s){D.sch.visible=s==1;D.por.visible=s==2;D.book.visible=s!=1;D.cup.visible=s!=1;D.cup.position.x=s==2?-.13:-.06;D.cup.position.z=s==2?.13:-.02;D.book.position.z=s==2?.34:.12;const f=1+.07*Math.sin(t*11)+.05*Math.sin(t*23.7)+.04*Math.sin(t*5.1);D.li.intensity=.8*f;D.li.position.x=-.2+.004*Math.sin(t*13);D.fl.scale.setScalar(.32*f);return[D,1.25,0]}

// ================= text =================
const words=await(await fetch('words.json')).json();await document.fonts.load('700 80px Osw');
const caps=[];{let c=[];words.forEach((w,i)=>{c.push(w);const n=words[i+1];if(!n||/[.,?]$/.test(w[0])||c.length>=4||n[1]-w[2]>.35){caps.push(c);c=[]}});for(let i=caps.length-1;i>0;i--)if(caps[i].length==1&&caps[i-1].length<4&&!/[.?]$/.test(caps[i-1].at(-1)[0])){caps[i-1].push(...caps[i]);caps.splice(i,1)}}
const txt=(s,x,y,z,col,al='center',wt=700)=>{g.font=`${wt} ${z}px Osw`;g.textAlign=al;g.lineJoin='round';g.lineWidth=z*.16;g.strokeStyle='rgba(0,0,0,.85)';g.strokeText(s,x,y);g.fillStyle=col;g.fillText(s,x,y)};
function pin(v,a,b,al,col,dn){const p=new T.Vector3(...v).project(I.C),x=(p.x+1)*540,y=(1-p.y)*960;if(p.z>1)return;g.globalAlpha=al;const Y=dn?y+150:y-190;g.strokeStyle=col;g.lineWidth=4;g.beginPath();dn?(g.moveTo(x,y+34),g.lineTo(x,Y-84)):(g.moveTo(x,y-34),g.lineTo(x,Y+22));g.stroke();const X=cl(x,190,890);txt(a,X,Y,92,col);if(b)txt(b,X,Y-92,40,'#fff',undefined,500);g.globalAlpha=1}
function over(t){g.setTransform(K,0,0,K,0,0);g.clearRect(0,0,1080,1920);
const storm=t<1.15||(t>20.7&&t<31.95);if(storm){g.strokeStyle='rgba(200,220,240,.2)';g.lineWidth=2;g.beginPath();for(let i=0;i<260;i++){const s=1500+(i*137%900),x=((i*211.7)%1300)-60-((t*s*.16)%60),y=((i*97.3+t*s*1.5)%2100)-120;g.moveTo(x,y);g.lineTo(x-13,y+75+(i%5)*12)}g.stroke()}
 const snow=(t>2.6&&t<3.72)||(t>39.2&&t<41.5)||(t>44.8&&t<46.75);if(snow)for(let i=0;i<150;i++){const z=1+(i%4),x=((i*173.3+t*60*z+40*Math.sin(t+i))%1160)-40,y=((i*89.1+t*210*z)%2000)-40;g.fillStyle=`rgba(255,255,255,${.35+.1*z})`;g.beginPath();g.arc(x,y,1.3*z,0,7);g.fill()}
 const fx=(a,b,f=.25)=>ss(a,a+f,t)*(1-ss(b-f,b,t)),pop=a=>{const q=cl((t-a)/.22);return 1+.35*(1-q)*(1-q)};
 const big=(s,y,z,col,a,b,sub)=>{const o=fx(a,b,.12);if(!o)return;g.globalAlpha=o;g.save();g.translate(540,y);g.scale(pop(a),pop(a));txt(s,0,0,z,col);if(sub)txt(sub,0,z*.62+12,46,'#fff',undefined,500);g.restore();g.globalAlpha=1};
 const men=(v,n,al,col,t0,dn)=>{const p=new T.Vector3(...v).project(I.C),x=(p.x+1)*540,y=(1-p.y)*960;for(let i=0;i<n;i++){const q=cl((t-t0-i*.05)/.15);if(!q)continue;const c=n>5?10:5,X=x+((i%c)-(Math.min(c,n-((i/c|0)*c))-1)/2)*36,Y=y+(dn||34)+(i/c|0)*62;g.globalAlpha=al*q;g.fillStyle=col;g.strokeStyle='rgba(0,0,0,.8)';g.lineWidth=5;g.beginPath();g.arc(X,Y,9,0,7);g.roundRect(X-10,Y+12,20,28,8);g.stroke();g.fill()}g.globalAlpha=1};
 big('2 CREWS',400,170,'#ffd23f',.12,1.15);
 let a=fx(1.2,2.42,.12);if(a){pin(I.B.v,'19 MEN','',a,'#8fc7ff');pin(I.A.v,'5 MEN','',a,'#ffb347',1)}
 if(t>2.42&&t<3.72){const M=['MAY 1864','JULY 1864','SEPT 1864','NOV 1864','JAN 1865','MARCH 1865','MAY 1865'];txt(M[Math.min(6,(t-2.42)/1.1*7|0)],540,400,118,'#fff')}
 big('10 MAY 1864',330,108,'#ffd23f',5.4,7.85,'AUCKLAND ISLAND');
 big('CAPTAIN MUSGRAVE',330,96,'#ffd23f',8.05,12.1,'HE KEPT A DIARY');
 big('4 MONTHS',330,120,'#ffd23f',13.15,14.33,'THE WRECK OF THE GRAFTON');
 big('5 MEN',1560,130,'#ffb347',14.5,16.8,'THE GRAFTON CREW');
 a=fx(33.95,35.68);if(a){pin(I.B.v,'19 MEN','THE INVERCAULD',a,'#8fc7ff');men(I.B.v,19,a,'#8fc7ff',34.1)}
 a=fx(35.9,41.45);if(a){pin(I.B.v,'19','',a,'#8fc7ff');pin(I.A.v,'5','',a,'#ffb347',1)}
 big('20 MILES NORTH',350,96,'#8fc7ff',26.1,28.18);
 big('SOUTH',340,120,'#ffb347',41.6,44.78,t<43.35?'THE HUT THEY BUILT':'THEY OPENED A SCHOOL');
 big('NORTH',340,120,'#8fc7ff',44.95,46.72,'ALMOST NO FOOD');
 a=ss(48.3,48.6,t);if(a){g.globalAlpha=a;const w=640;g.fillStyle='rgba(200,30,30,.95)';g.beginPath();g.roundRect(540-w/2,1050,w,92,16);g.fill();g.font='600 50px Osw';g.textAlign='center';g.fillStyle='#fff';g.fillText('FULL STORY ON THE CHANNEL',540,1114);g.globalAlpha=1}
 for(const c of SH.slice(1)){const q=t-c[0];if(q>=0&&q<.1&&(c[0]<5.3||c[0]==20.7||c[0]==44.8)){g.fillStyle=`rgba(255,255,255,${.35*(1-q/.1)})`;g.fillRect(0,0,1080,1920)}}
 g.font='500 24px Osw';g.textAlign='left';g.fillStyle='rgba(255,255,255,.6)';const nm=(t>=12.12&&t<14.35)?'PHOTO: BURTON BROTHERS, ABOUT 1888':(t>=14.35&&t<16.82)||(t>=41.5&&t<43.35)?'ENGRAVING FROM RAYNAL’S BOOK, 1874':(t>=7.9&&t<12.12)?'PORTRAIT: ENGRAVING, 1866 · SCENE ILLUSTRATED':(storm||(t>5.2&&t<7.9)||(t>43.3&&t<46.75))?'ILLUSTRATION':'3D MAP FROM REAL HEIGHT AND SATELLITE DATA · FIRES ILLUSTRATED';g.fillText(nm,48,150);
 const i=caps.findIndex((c,i)=>t>=c[0][1]-.05&&t<Math.min(c.at(-1)[2]+.3,caps[i+1]?caps[i+1][0][1]-.05:99));if(i>=0){const c=caps[i];g.font='700 78px Osw';const ws=c.map(w=>w[0].toUpperCase()),sp=20,wd=ws.map(w=>g.measureText(w).width);let tot=wd.reduce((a,b)=>a+b,0)+sp*(ws.length-1),z=78;if(tot>900){z=78*900/tot;g.font=`700 ${z}px Osw`;ws.forEach((w,i)=>wd[i]=g.measureText(w).width);tot=wd.reduce((a,b)=>a+b,0)+sp*(ws.length-1)}let x=540-tot/2;c.forEach((w,j)=>{txt(ws[j],x,1330,z,t>=w[1]-.04&&(j==c.length-1||t<c[j+1][1]-.04)?'#ffd23f':'#fff','left');x+=wd[j]+sp})}
}
window.render=t=>{const s=SH.find(s=>t>=s[0]&&t<s[1])||SH.at(-1),[w,ex,cold]=s[2](t,E(s[0],s[1],t));Q.uniforms.ex.value=ex;Q.uniforms.cold.value=cold;Q.uniforms.sa.value=w===O?.7:w===D?.86:1.05;Q.uniforms.t.value=t;R.setRenderTarget(rt);R.clear();R.render(w.S,w.C);R.setRenderTarget(null);R.render(qs,qc);over(t);return 'webgl'};
render(0);window.ready=true;window.DUR=DUR;window.STARTS=SH.map(s=>[s[0],s[1]]);
