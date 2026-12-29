from lib import *
# ---------- Panther (real sizes in metres). local y = forward, origin on the ground in the middle
def panther(par=None,open_hatch=True,detail=True):
    e=par or empty('panther');a=mat('armor',.125,.58,.5,1.6,.06,38);dk=mat('dark',.03,.6,.4,6,.2,40);tr=mat('track',.06,.5,.5,8,.35,30,metal=.5);ru=mat('rubber',.03,.8,.3,8,.2,50);st=mat('steel',.09,.38,.3,20,.05,90,metal=.6);wd=mat('wood',.13,.5,.3,14,.12,60)
    plate('hull',[(-3.15,.55),(2.55,.55),(3.28,1.02),(1.62,1.95),(-3.35,1.95),(-3.05,.75)],1.86,a,e,bev=.02)   # lower tub + glacis
    # upper hull with sloped sides
    ys=[(-3.35,1.95,1.14),(3.27,1.03,1.14)]
    v=[(-1.64,-3.30,1.12),(1.64,-3.30,1.12),(1.64,3.10,1.12),(-1.64,3.10,1.12),(-1.30,-3.42,1.96),(1.30,-3.42,1.96),(1.30,1.60,1.96),(-1.30,1.60,1.96)]
    o=obj('up',mesh('up',v,[(3,2,1,0),(4,5,6,7),(0,1,5,4),(1,2,6,5),(2,3,7,6),(3,0,4,7)]),a,par=e);q=o.modifiers.new('b','BEVEL');q.width=.02;q.segments=2
    for s in(-1,1):
        o=box('fender',(.42,6.5,.03),a,(s*1.45,-.1,1.12),par=e,bev=.01);box('fl',(.62,.55,.03),a,(s*1.36,3.30,1.10),(-.35,0,0),e)
        for i in range(5):box('skirt',(.012,1.12,.42),a,(s*1.67,2.3-i*1.16,.98),(0,s*-.05,0),e,bev=.004)
        # wheels: interleaved
        for i in range(8):
            y=2.05-i*.56;x=1.30+(.13 if i%2 else -.10);w=empty('wh',(s*x,y,.50),(0,0,0),e);w['wheel']=1
            lathe('tyre',[(.36,-.05),(.43,-.05),(.43,.05),(.36,.05)],ru,(0,0,0),(0,math.pi/2,0),w,36);lathe('disc',[(0,.03*0+.075),(.07,.075),(.09,.05),(.22,.012),(.33,.03),(.37,.05),(.37,-.05),(0,-.05)],a,(0,0,0),(0,s*math.pi/2,0),w,36)
            for k in range(16):b=k*math.pi/8;cyl('bolt',.012,.03,a,(s*.045,.29*math.cos(b),.29*math.sin(b)),(0,math.pi/2,0),w,6)
        for y,z,r in((2.86,.80,.38),(-2.72,.62,.31)):
            w=empty('spr',(s*1.33,y,z),(0,0,0),e);w['wheel']=1;lathe('sp',[(0,.1),(.12,.1),(.15,.03),(.27,.03),(.30,.08),(r,.08),(r,-.08),(0,-.08)],a,(0,0,0),(0,s*math.pi/2,0),w,32)
            for k in range(16):b=k*math.pi/8;box('tooth',(.16,.07,.05),tr,(0,r*math.cos(b),r*math.sin(b)),(b,0,0),w,bev=.01)
    # tracks: links along a loop
    def loop():
        P=[];n=14
        for i in range(n+1):b=math.pi/2-i/n*math.pi*.80;P.append((2.86+.44*math.cos(b),.80+.44*math.sin(b)))
        P+=[(2.05+.18,.055),(-1.87,.055)]
        for i in range(n+1):b=-math.pi*.62-i/n*math.pi*.88;P.append((-2.72+.37*math.cos(b),.62+.37*math.sin(b)))
        for i in range(1,9):t=i/9;P.append((-2.72+t*(5.58),.99+t*.25-.10*math.sin(t*math.pi)-.02*abs(math.sin(t*math.pi*4))))
        return P
    P=[V((0,y,z)) for y,z in loop()];P.append(P[0]);S=[0]
    for i in range(1,len(P)):S.append(S[-1]+(P[i]-P[i-1]).length)
    n=86;bm=bmesh.new()
    def cb(sz,lo):
        r=bmesh.ops.create_cube(bm,size=1,matrix=M.Translation(lo)@M.Diagonal((*sz,1)))
    cb((.66,.125,.035),(0,0,0));cb((.64,.03,.075),(0,.0,-.025));cb((.05,.07,.10),(-.09,0,.05));cb((.05,.07,.10),(.09,0,.05))
    for x in(-.27,-.13,.13,.27):cb((.03,.12,.05),(x,0,-.022))
    lk=bm2('link',bm);lk.materials.append(tr);e['tl']=S[-1];links=[]
    for s in(-1,1):
        for i in range(n):o=link(D.objects.new('lk',lk));o.parent=e;links.append((o,s,i/n))
    def tracks(d):   # d = distance driven
        for o,s,u in links:
            t=(u+d/S[-1])%1*S[-1];j=max(0,min(len(P)-2,int(np.searchsorted(S,t,'right'))-1));f=(t-S[j])/max(1e-6,S[j+1]-S[j]);p=P[j].lerp(P[j+1],f);dr=P[j+1]-P[j];o.location=(s*1.30,p.y,p.z);o.rotation_euler=(math.atan2(dr.z,dr.y)+math.pi,0,0)
        for o in e.children:
            if o.get('wheel'):o.rotation_euler=(-d/.43,0,0)
    tracks(0)
    # hull details
    for s in(-1,1):box('hatch',(.5,.5,.035),a,(s*.62,1.25,1.98),par=e,bev=.012);cyl('peri',.09,.07,a,(s*.62,1.52,2.0),(0,0,0),e)
    o=empty('gl',(0,2.45,1.49),(math.radians(-29.3),0,0),e);lathe('ball',[(.0,.16),(.10,.13),(.17,.05),(.20,-.02)],a,(.52,.05,.0),(0,0,0),o);rod('mg',(.52,.05,.1),(.52,.42,.28),.017,st,o);box('visor',(.30,.05,.10),a,(-.52,.35,.03),par=o)
    for x in(-1.0,):lathe('lamp',[(0,.0),(.08,.02),(.10,.08),(.09,.11),(0,.10)],dk,(x,.3,.03),(-1.0,0,0),o)
    for i in range(5):box('spare',(.12,.64,.06),tr,(-.05+i*.14-.2,-.45,.03),par=o,bev=.01) if i<0 else None
    for s in(-1,1):cyl('exh',.065,.75,dk,(s*.32,-3.56,1.72),(-.12,0,0),e);box('bin',(.62,.32,.55),a,(s*.98,-3.55,1.52),(.1,0,0),e,taper=(1,.7))
    for s in(-1,1):
        cyl('tubeC',.075,3.0,wd,(s*1.58,-1.0,1.5),(math.pi/2,0,0),e) if s<0 else None
        rod('cable',(s*1.52,-2.6,1.32),(s*1.52,1.8,1.30),.014,st,e);rod('shovel',(s*1.60,.3,1.36),(s*1.60,1.5,1.34),.018,wd,e)
    for i in range(3):cyl('fan',.42,.05,dk,(0,-2.3+i*0,2.0),(0,0,0),e) if i==0 else box('gr',(.75,.55,.05),dk,((-1)**i*.82,-2.3,1.99),par=e)
    # turret
    T=empty('turret',(0,.25,1.96),(0,0,0),e);v=[(-1.10,-1.35,.05),(1.10,-1.35,.05),(1.12,.95,.05),(-1.12,.95,.05),(-.80,-1.12,.78),(.80,-1.12,.78),(.72,.78,.80),(-.72,.78,.80)]
    o=obj('tur',mesh('tur',v,[(3,2,1,0),(4,5,6,7),(0,1,5,4),(1,2,6,5),(2,3,7,6),(3,0,4,7)]),a,par=T);q=o.modifiers.new('b','BEVEL');q.width=.035;q.segments=3
    cyl('ring',.95,.10,dk,(0,-.1,.0),(0,0,0),T,36);G=empty('gun',(0,1.0,.42),(0,0,0),T)
    cyl('mant',.36,1.62,a,(0,0,0),(0,math.pi/2,0),G,40,bev=.04);rod('sl',(0,.25,0),(0,.75,0),.155,a,G,.12,24);rod('b1',(0,.7,0),(0,2.3,0),.092,a,G,.080,20);rod('b2',(0,2.3,0),(0,4.45,0),.076,a,G,.062,20)
    lathe('mb',[(.045,0),(.07,0),(.11,.03),(.11,.11),(.075,.14),(.075,.24),(.12,.27),(.115,.36),(.08,.40),(.045,.40),(.045,.1)],dk,(0,4.42,0),(-math.pi/2,0,0),G,24);cyl('sight',.03,.05,dk,(-.42,.36,.05),(math.pi/2,0,0),G)
    lathe('cup',[(.40,0),(.40,.20),(.35,.29),(.27,.30),(.27,.0)],a,(-.36,-.42,.78),(0,0,0),T,36)
    for k in range(7):b=k*math.pi*2/7+.45;box('ep',(.16,.09,.09),dk,(-.36+.39*math.cos(b),-.42+.39*math.sin(b),.92),(0,0,b+math.pi/2),T,bev=.012)
    if open_hatch:cyl('lid',.29,.04,a,(-.02,-.62,1.16),(0,.0,.5),T,28)
    cyl('rear',.24,.05,a,(.25,-1.27,.42),(math.radians(-72),0,0),T,28);box('hook',(.05,.1,.08),a,(.6,.6,.84),par=T)
    if detail:
        for s in(-1,1):   # spare links on the turret side + cross
            for k in range(4):o=box('sp',(.05,.14,.50),tr,(s*1.02,.55-k*.17,.40),(0,s*-.40,0),T,bev=.012)
            wm=mat('white',.55,.8,.3,14,.2,40);bk=mat('black',.02,.8,.3,14,.2,40);X=empty('cross',(s*.985,-.62,.44),(0,s*-.40,0),T)
            for sz,m_,d in((( .012,.36,.13),wm,0),((.012,.13,.36),wm,0),((.016,.36,.075),bk,0),((.016,.075,.36),bk,0)):box('x',sz,m_,(0,0,0),par=X,bev=0)
    ant=rod('ant',(.9,-2.9,1.9),(.86,-3.1,4.1),.006,st,e)
    return dict(e=e,T=T,G=G,tracks=tracks)
def commander(T):   # bust in the cupola
    c=empty('cmd',(-.36,-.42,.30),(0,0,0),T);cl=mat('wool_ge',.05,.9,.4,6,.45,170);P=dict(pel=(0,0,.45),ch=(0,.02,.92),hd=(0,.06,1.24),pit=0,hR=(.27,.30,1.02),hL=(-.27,.30,1.02),eR=(1,-.3,.1),eL=(-1,-.3,.1),dR=(0,1,-.4),dL=(0,1,-.4))
    man(c,P,'ge',gear=False,vox=.012);H=[o for o in c.children if o.name.startswith('head')][0];dk=mat('capc',.045,.85,.3,10,.3,160);bk=mat('black2',.02,.35,.3,14,.1,60);
    lathe('band',[(.088,.045),(.090,.085),(.0,.09)],bk,(0,.0,.012),(-.06,0,0),H,36).scale=(.92,1.12,1);q=lathe('top',[(.088,.08),(.135,.125),(.140,.137),(.12,.150),(.0,.155)],dk,(0,.0,.012),(-.10,0,0),H,40);q.scale=(.92,1.10,1)
    v=[];f=[]
    for i in range(13):a=math.pi*(.12+.76*i/12);v+=[(.084*math.cos(a),.098*math.sin(a),.055),(.098*math.cos(a),.098*math.sin(a)+.055*math.sin(a),.030)]
    for i in range(12):f.append((2*i,2*i+1,2*i+3,2*i+2))
    o=obj('peak',mesh('peak',v,f),bk,par=H,smooth=True);o.modifiers.new('s','SOLIDIFY').thickness=.004
    tube('hp',[(-.098,0,0),(-.10,0,.09),(-.05,-.01,.165),(.05,-.01,.165),(.10,0,.09),(.098,0,0)],.007,bk,H)
    for s in(-1,1):cyl('ear',.040,.032,bk,(s*.092,-.005,0),(0,math.pi/2,0),H,20,bev=.008);tube('col',[(s*.02,.115,1.06),(s*.075,.07,1.10),(s*.085,-.05,1.12)],.018,cl,c)
    cyl('mic',.018,.03,bk,(.0,.13,1.05),(1.2,0,0),c);return c
# ---------- ground
def fbm(x,y,o=5,s=1.,sd=0):
    r=0;a=1
    for k in range(o):r+=a*mn.noise(V((x*s+sd,y*s-sd*.7,k*7.3+sd)));s*=2.03;a*=.5
    return r
def ground(fn,x0,x1,y0,y1,step,mt,name='ground',warp=None):   # fn(x,y)->z ; warp: denser rows near 0
    xs=np.arange(x0,x1+1e-6,step) if not warp else warp[0];ys=np.arange(y0,y1+1e-6,step) if not warp else warp[1]
    v=[(x,y,fn(x,y)) for y in ys for x in xs];k=len(xs);f=[(j*k+i,j*k+i+1,(j+1)*k+i+1,(j+1)*k+i) for j in range(len(ys)-1) for i in range(k-1)]
    return obj(name,mesh(name,v,f),mt,smooth=True)
def tuft(seed,h=.22,n=26,w=.006,sp=.10,mt=None,lean=.6):
    r=random.Random(seed);v=[];f=[]
    for i in range(n):
        a=r.uniform(0,6.28);R=sp*math.sqrt(r.random());x,y=R*math.cos(a),R*math.sin(a);H=h*r.uniform(.45,1.1);b=r.uniform(0,6.28);L=H*lean*r.uniform(.2,1.2);dx,dy=math.cos(b)*L,math.sin(b)*L;px,py=-math.sin(b)*w,math.cos(b)*w;k=len(v)
        for t in(0,.4,.75):q=1-t*.75;v+=[(x+dx*t*t-px*q,y+dy*t*t-py*q,H*t*(1-.15*t)),(x+dx*t*t+px*q,y+dy*t*t+py*q,H*t*(1-.15*t))]
        v.append((x+dx,y+dy,H*.88));f+=[(k,k+1,k+3,k+2),(k+2,k+3,k+5,k+4),(k+4,k+5,k+6)]
    return obj('tuft',mesh('tuft',v,f),mt)
def scatter(proto,pts,name='sc'):   # pts [(x,y,z,scale,yaw)] -> face instancing
    v=[];f=[]
    for x,y,z,s,a in pts:
        k=len(v)
        for i in range(3):b=a+i*2.0944;r=s*.8774*1.0;v.append((x+r*math.cos(b),y+r*math.sin(b),z))   # triangle with area s^2
        f.append((k,k+1,k+2))
    o=obj(name,mesh(name,v,f));o.instance_type='FACES';o.use_instance_faces_scale=True;o.instance_faces_scale=1;o.show_instancer_for_render=False;proto.parent=o;proto.location=(0,0,0);return o
def rock(seed,mt,r=1.,sub=4,flat=.7):
    bm=bmesh.new();bmesh.ops.create_icosphere(bm,subdivisions=sub,radius=1);R=random.Random(seed);pl=[(V((R.gauss(0,1),R.gauss(0,1),R.gauss(0,1))).normalized(),R.uniform(.62,.95)) for _ in range(13)]
    for v in bm.verts:
        for n,d in pl:
            q=v.co.dot(n)
            if q>d:v.co-=n*(q-d)
        v.co*=1+.10*mn.noise(v.co*2.3+V((seed,0,0)))+.045*mn.noise(v.co*7+V((seed,0,0)));v.co.z*=flat;v.co*=r
    return obj('rock',bm2('rock',bm),mt,smooth=True)
def tree(seed,mt,wood,h=7.,cards=1500,leaf=.22,bush=False):   # leaf cards on noise blobs
    r=random.Random(seed);e=empty('tree');v=[];f=[];bl=[]
    for i in range(3 if bush else 9):
        a=i*2.4+r.random();q=r.uniform(0,.30)*h*(1.2 if bush else 1);bl.append((V((math.cos(a)*q,math.sin(a)*q,h*(r.uniform(.25,.6) if bush else r.uniform(.42,.86)))),h*(r.uniform(.28,.4) if bush else r.uniform(.14,.23))))
    for i in range(cards):
        c,R=r.choice(bl);n=V((r.gauss(0,1),r.gauss(0,1),r.gauss(0,1))).normalized();p=c+n*R*(r.uniform(.6,1.08)+.25*mn.noise(n*2+c));t=n.orthogonal().normalized();t.rotate(M.Rotation(r.uniform(0,6.28),3,n));n2=(n+V((r.gauss(0,.5),r.gauss(0,.5),r.gauss(0,.5)))).normalized();t=(t-n2*t.dot(n2)).normalized();b=n2.cross(t);s=leaf*r.uniform(.6,1.4);k=len(v);v+=[p-t*s,p+b*s*.55,p+t*s,p-b*s*.55];f.append((k,k+1,k+2,k+3))
    o=obj('lv',mesh('lv',v,f),mt,par=e)
    if not bush:
        rod('tr',(0,0,-.3),(0,0,h*.6),h*.032,wood,e,h*.018)
        for c,R in bl:rod('br',(0,0,h*r.uniform(.25,.5)),c,h*.012,wood,e,h*.005)
    return e
def join(e,name='j'):   # one mesh out of an empty's children
    dg=C.evaluated_depsgraph_get();bm=bmesh.new();ms=[];
    def walk(o):
        yield o
        for c in o.children:yield from walk(c)
    inv=e.matrix_world.inverted();dels=[]
    for o in walk(e):
        dels.append(o)
        if o.type in('MESH','CURVE'):
            ev=o.evaluated_get(dg);me=ev.to_mesh();q=me.copy() if False else D.meshes.new_from_object(ev);q.transform(inv@o.matrix_world);m=o.data.materials[0]
            if m not in ms:ms.append(m)
            i=ms.index(m);q.polygons.foreach_set('material_index',[i]*len(q.polygons));k=len(bm.faces);bm.from_mesh(q);D.meshes.remove(q)
    me=D.meshes.new(name);bm.to_mesh(me);bm.free()
    for m in ms:me.materials.append(m)
    for o in dels:D.objects.remove(o)
    return obj(name,me)
def inst(o,loc,rot=(0,0,0),s=1):q=link(D.objects.new(o.name,o.data));q.location=loc;q.rotation_euler=rot;q.scale=(s,s,s);return q
# ---------- shell bursts: sprite planes that always face the camera

class Burst:
    def __init__(s,loc,size,t0,seed,flip=False,light=1.,em=.55):
        s.t0,s.seed,s.light=t0,seed,light;s.tilt=0;w=size/2;me=mesh('bp',[(-w,0,-.03*size),(w,0,-.03*size),(w,0,size*.97),(-w,0,size*.97)],[(0,1,2,3)]);uv=me.uv_layers.new();q=[(0,0),(1,0),(1,1),(0,1)]
        for i in range(4):uv.data[i].uv=(1-q[i][0],q[i][1]) if flip else q[i]
        m=D.materials.new('bm');m.use_nodes=True;N=m.node_tree.nodes;L=m.node_tree.links;N.clear();o=N.new('ShaderNodeOutputMaterial');s.im=N.new('ShaderNodeTexImage');s.im.extension='CLIP';e=N.new('ShaderNodeEmission');s.e=e;L.new(s.im.outputs[0],e.inputs[0]);hs=N.new('ShaderNodeSeparateColor');hs.mode='HSV';L.new(s.im.outputs[0],hs.inputs[0]);ml=N.new('ShaderNodeMath');ml.operation='MULTIPLY_ADD';L.new(hs.outputs[1],ml.inputs[0]);ml.inputs[1].default_value=1.7;ml.inputs[2].default_value=em;L.new(ml.outputs[0],e.inputs[1]);g=N.new('ShaderNodeGroup');g.node_tree=mist();L.new(e.outputs[0],g.inputs[0]);t=N.new('ShaderNodeBsdfTransparent');mx=N.new('ShaderNodeMixShader');L.new(s.im.outputs[1],mx.inputs[0]);L.new(t.outputs[0],mx.inputs[1]);L.new(g.outputs[0],mx.inputs[2]);L.new(mx.outputs[0],o.inputs[0]);me.materials.append(m)
        s.o=obj('burst',me,None,loc);s.o.visible_shadow=True;s.o.visible_diffuse=False;l=D.lights.new('bl','POINT');l.color=(1,.42,.10);l.shadow_soft_size=size*.12;s.l=link(D.objects.new('bl',l));s.l.location=V(loc)+V((0,0,size*.16));s.size=size
    def at(s,t,cam):
        f=int((t-s.t0)*24);on=0<=f<48;s.o.hide_render=not on;p=math.exp(-(t-s.t0)*8) if t>=s.t0 else 0;s.l.data.energy=s.light*s.size**2*260*p;s.l.hide_render=p<.02 or s.light==0
        if on:
            k=(s.seed,f)
            if k not in BI:BI[k]=D.images.load(f'{HERE}/boom/{s.seed}_{f:02d}.png')
            s.im.image=BI[k];d=V(cam)-s.o.location;s.o.rotation_euler=(0,0,math.atan2(d.y,d.x)+math.pi/2);s.o.rotation_euler.x=-s.tilt*math.atan2(d.z,math.hypot(d.x,d.y))
def sky(top=.10,hor=.45,sun=(0,1,.1),glow=1.6,cl=.5,amb=1.):
    S=C.scene;w=D.worlds.new('w');S.world=w;w.use_nodes=True;N=w.node_tree.nodes;L=w.node_tree.links;N.clear();o=N.new('ShaderNodeOutputWorld');b=N.new('ShaderNodeBackground');geo=N.new('ShaderNodeTexCoord');sp=N.new('ShaderNodeSeparateXYZ');L.new(geo.outputs['Generated'],sp.inputs[0])
    def mt(op,a,b_=None):
        q=N.new('ShaderNodeMath');q.operation=op
        for i,x in enumerate((a,b_)):
            if x is None:continue
            if isinstance(x,(int,float)):q.inputs[i].default_value=x
            else:L.new(x,q.inputs[i])
        return q.outputs[0]
    z=mt('MAXIMUM',sp.outputs[2],0);h=mt('EXPONENT',mt('MULTIPLY',z,-6.5))
    mp=N.new('ShaderNodeMapping');mp.inputs['Scale'].default_value=(1.3,1.3,5);L.new(geo.outputs['Generated'],mp.inputs[0]);n=N.new('ShaderNodeTexNoise');n.inputs['Scale'].default_value=1.7;n.inputs['Detail'].default_value=8;n.inputs['Roughness'].default_value=.58;n.inputs['Distortion'].default_value=.4;L.new(mp.outputs[0],n.inputs['Vector'])
    c=mt('MULTIPLY',mt('SUBTRACT',n.outputs[0],.5),cl*4);sv=V(sun).normalized();d=N.new('ShaderNodeVectorMath');d.operation='DOT_PRODUCT';d.inputs[1].default_value=sv;L.new(geo.outputs['Generated'],d.inputs[0]);g=mt('POWER',mt('MAXIMUM',d.outputs['Value'],0),7)
    base=mt('ADD',mt('MULTIPLY',h,hor-top),top);sk=mt('MULTIPLY',base,mt('ADD',1,mt('MULTIPLY',mt('MULTIPLY',c,mt('SUBTRACT',1,h)),1)));L_=mt('MAXIMUM',mt('MULTIPLY',sk,mt('ADD',1,mt('MULTIPLY',g,glow))),.004);L.new(L_,b.inputs[1]);b.inputs[0].default_value=(1,.985,.95,1);L.new(b.outputs[0],o.inputs[0]);w.cycles.sampling_method='NONE'
    l=D.lights.new('sun','SUN');l.angle=.03;lo=link(D.objects.new('sun',l));lo.rotation_euler=(-sv).to_track_quat('-Z','Y').to_euler();setmist(sun=sv,glow=glow,lum=hor);return l
def camera(lens=35):
    c=D.cameras.new('cam');c.sensor_fit='VERTICAL';c.sensor_height=36;c.lens=lens;c.clip_end=20000;c.clip_start=.02;o=link(D.objects.new('cam',c));C.scene.camera=o;return o
def aim(o,p,q,roll=0):
    p,q=V(p),V(q);o.location=p;o.rotation_euler=((q-p).to_track_quat('-Z','Y')@__import__('mathutils').Quaternion((0,0,1),roll)).to_euler();mist().nodes['cz'].outputs[0].default_value=p.z
