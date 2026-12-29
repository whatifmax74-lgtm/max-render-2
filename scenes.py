from world import *;from poses import *;import lib
rng=random.Random
def ss(a,b,t):k=max(0,min(1,(t-a)/(b-a)));return k*k*(3-2*k)
def mix(a,b,k):return a+(b-a)*k
def lerp(a,b,k):return V(a)*(1-k)+V(b)*k
def shake(t,ts,amp):
    s=sum(math.exp(-(t-q)*6) for q in ts if t>=q)*amp;return V((mn.noise(V((t*19,0,0))),mn.noise(V((0,t*21,5))),mn.noise(V((7,t*20,0)))))*s
def lens(c,mm,focus=None,f=2.8):
    c.data.lens=mm;c.data.dof.use_dof=focus is not None
    if focus is not None:c.data.dof.focus_distance=focus;c.data.dof.aperture_fstop=f
def lodtank():
    p=panther(detail=False);commander(p['T']);j=join(p['e'],'lod')
    q=j.modifiers.new('d','DECIMATE');q.ratio=.35;j.location=(0,0,-9000);return j
def bushes(pts,mt,seed=1,h=1.,cards=900,leaf=.16):
    k=[[],[],[]];r=rng(seed)
    for i,(x,y,z,s) in enumerate(pts):k[i%3].append((x,y,z-.1*s,s,r.uniform(0,6.28)))
    for i in range(3):
        if k[i]:scatter(join(tree(seed*10+i,mt,mt,h,cards,leaf,bush=True)),k[i])
# ============================================================ HILLTOP
PITS=[(-.55,1.1,.75),(2.6,3.2,.7),(-3.6,3.6,.75),(5.8,.6,.8),(-6.8,.2,.8),(1.0,7.2,.75),(-3.0,8.2,.8),(7.6,5.6,.8),(-9.2,5.4,.8),(4.6,10.2,.8),(-7.0,10.6,.8),(11,2.2,.8),(-12.5,1.6,.8),(12.4,8.2,.8),(-13.8,8.8,.8),(.6,12.6,.8),(8.6,13.2,.8),(-10,14,.8),(16.5,4.4,.8),(-17.6,5.2,.8),(16,12,.8),(-17,13,.8)]
def hillz(x,y):
    r=max(0,y-9);z=-.0135*r*r*(1 if r<60 else 0)-(0 if r<60 else 48.6+(r-60)*1.62*.6)-.0022*x*x-.0015*max(0,-y)**2+.22*fbm(x,y,3,.13)+.05*fbm(x,y,3,.7,3)
    for a,b,q in PITS:
        d=math.hypot(x-a,y-b)
        if d<2.2:z+=-.95*(1-ss(q-.12,q+.12,d))+.20*math.exp(-((d-q-.30)/.24)**2)*(1+.6*mn.noise(V((x*2,y*2,1))))
    return z
def hill(shot):
    night=shot in('R','R2','G');far=shot in('A1','F','C')
    gm=mat('dirt',.085,.95,.5,1.1,.7,9);gr=mat('grass',.13,.8,.5,.35,0,40);rk=mat('rock',.24,.85,.45,2.2,.7,14);lf=mat('leaf',.05,.8,.6,.4,0)
    xs=np.concatenate([np.arange(-90,-22,2.),np.arange(-22,22,.16 if shot!='C' else .3),np.arange(22,91,2.)]);ys=np.concatenate([np.arange(-26,-9,.6),np.arange(-9,16,.16 if shot!='C' else .3),np.arange(16,130,1.6)])
    ground(hillz,0,0,0,0,1,gm,warp=(xs,ys));r=rng(3);P=[]
    for i in range(15000):
        x=r.gauss(0,11);y=r.uniform(-11,30) if i%4 else r.uniform(-11,2);
        if any(math.hypot(x-a,y-b)<q+.42 for a,b,q in PITS) or fbm(x,y,2,.35,9)<-.18:continue
        P.append((x,y,hillz(x,y)-.02,r.uniform(.55,1.35),r.uniform(0,6.28)))
    for i in range(3):scatter(tuft(i,.26,30,.0055,.12,gr,.8),P[i::3])
    for i in range(46):
        x=r.uniform(-20,20);y=r.uniform(-4,22);s=r.choice([.12,.18,.3,.45,.8])
        if any(math.hypot(x-a,y-b)<q+.3 for a,b,q in PITS) or (abs(x)<2.4 and (y<3 or (shot=='C' and y>8))):continue
        rock(i,rk,s,3).location=(x,y,hillz(x,y)+s*.1)
    if far:
        AV=lambda u,v:abs(v-(330+90*math.sin(u*.004)+u*.22))<26
        def vz(x,y):return -92+7*fbm(x,y,4,.0016)+ (max(0,y-2600)*.055)
        ground(vz,-2600,2600,60,5200,70,mat('valley',.17,.95,.55,.012,0),'valley');B=[];q=rng(8)
        for k in range(150):   # hedgerows of the bocage
            x,y=q.uniform(-900,900),q.uniform(150,2300);a=q.choice([.2,1.77])+q.uniform(-.12,.12);n=q.randint(8,26)
            for i in range(n):u,v=x+math.cos(a)*i*9,y+math.sin(a)*i*9;None if AV(u,v) else B.append((u,v,vz(u,v),q.uniform(6,11)))
        bushes(B,lf,2,1.,420,.13);rd=mat('road',.42,.9,.2,.05,0)
        for off,w in((-230,6),(150,7),(620,8)):
            v=[];f=[]
            for i in range(90):
                x=-900+i*20;y=560+off+90*math.sin(x*.004+(0 if off<0 else off))+x*.22
                for s in(-1,1):v.append((x,y+s*w,vz(x,y+s*w)+1.4))
                if i:f.append((2*i-2,2*i-1,2*i+1,2*i))
            obj('rd',mesh('rd',v,f),rd)
        # bushes on the shoulders of the hill
        bushes([(x,y,hillz(x,y),s) for x,y,s in [(-21,16,2.6),(-24,12,3),(21,17,2.4),(25,13,3.2),(-15,24,2),(17,25,2.2),(-28,20,3.2),(30,20,3)]],lf,5,1.,1500,.07)
    men={}
    if shot in('A1','F'):
        for k in('pit','kneel','stand','radio'):e=empty(k);soldier(k,e,vox=.018);men[k]=join(e,k);men[k].location=(0,0,-500)
        r=rng(11)
        inst(men['pit'],(-.72,1.05,hillz(-.55,1.1)+.02),(0,0,.12));inst(men['pit'],(-.18,1.28,hillz(-.55,1.1)-.06),(0,0,-.35))
        for i,(a,b,q) in enumerate(PITS[1:]):
            for j in range(2):inst(men['pit'],(a+(-.28 if j else .28),b+r.uniform(-.1,.2),hillz(a,b)+.03),(0,0,r.uniform(-.5,.5)),r.uniform(.96,1.04))
        for i in range(34):
            x=r.uniform(-19,19);y=r.uniform(4,21)
            if any(math.hypot(x-a,y-b)<q+.5 for a,b,q in PITS):continue
            inst(men[r.choice(['kneel','kneel','stand','radio'])],(x,y,hillz(x,y)-.02),(0,0,r.uniform(-.7,.7)),r.uniform(.96,1.04))
    S={'men':men}
    if shot in('A1','F'):
        l=sky(.05,.58,(-.16,1,.13),2.6,1.15);l.energy=5.;fl(S,(5,-9,7),(0,4,0),900,6);setmist(dens=.0034,H=26,z0=-6,wisp=.012,lum=.58)
        q=rng(5);S['b']=[Burst((x,y,hillz(x,y)-.3 if y<100 else -80),s,t,sd,fl,light=.8,em=.16) for x,y,s,t,sd,fl in [(3.6,27,17,-.10,1,0),(-9,31,17,.45,2,1),(13,36,20,1.05,3,0),(-3,28,16,1.65,1,1),(-19,38,22,2.15,2,0),(8,30,17,2.7,3,1),(-10,33,18,3.2,1,0)]]
    if shot=='C':
        e=empty('obs',(.62,14.2,hillz(.62,14.2)-.03),(0,0,.10));soldier('binoc',e);binoculars(e,(0,.265,1.285))
        l=sky(.10,.62,(.45,1,.32),1.5,.6);l.energy=3.6;setmist(H=30,z0=-90,wisp=.004,lum=.60);lt=lodtank();S['col']=[inst(lt,(0,0,0),s=3.4) for _ in range(9)]
        S['vz']=vz
    if night:radio_set(S)
    S['cam']=camera();return S
def radio_set(S):   # field radio by the edge of the hole
    a=mat('rad',.10,.45,.4,7,.2,60);k=mat('black2',.02,.35,.3,14,.1,60);st=mat('steel',.09,.38,.3,20,.05,90,metal=.6);x0,y0=.45,-.7;z=hillz(x0,y0)+.0;R=empty('radio',(x0,y0,z),(0,0,math.radians(14)))
    box('case',(.38,.30,.30),a,(0,0,.17),par=R,bev=.012);box('face',(.345,.012,.262),mat('panel',.055,.4,.3,9,.12,80),(0,-.152,.172),par=R,bev=.004);box('batt',(.40,.32,.19),a,(.45,.03,.10),(0,0,-.16),R,bev=.012)
    for x_,z_,r_ in((-.115,.10,.020),(-.045,.10,.020),(.115,.10,.026)):lathe('kn',[(0,.028),(r_*.8,.028),(r_,.022),(r_,.0)],k,(x_,-.158,z_),(math.pi/2,0,0),R,24);box('pt',(.004,.006,r_*1.2),mat('white',.55,.8,.3,14,.2,40),(x_,-.187,z_+.004),par=R,bev=0)
    lathe('spk',[(0,.004),(.052,.004),(.056,.010),(.062,.010),(.062,0)],k,(-.095,-.158,.225),(math.pi/2,0,0),R,40)
    for i in range(-4,5):w=math.sqrt(max(0,.05**2-(i*.011)**2));box('sl',(2*w,.004,.0035),st,(-.095,-.165,.225+i*.011),par=R,bev=0)
    dial=mat('dial',emit=(1,.50,.14,6));S['dial']=dial.node_tree.nodes['E'];lathe('rim',[(.040,0),(.040,.014),(.047,.014),(.049,0)],st,(.075,-.158,.225),(math.pi/2,0,0),R,40);cyl('dl',.040,.004,dial,(.075,-.160,.225),(math.pi/2,0,0),R,40)
    S['nd']=box('needle',(.003,.002,.050),k,(.075,-.1645,.225),par=R,bev=0)
    for i in range(9):b=math.radians(-60+i*15);box('tk',(.002,.001,.008),k,(.075+.032*math.sin(b),-.1632,.225+.032*math.cos(b)),(0,b,0),R,bev=0)
    lamp=mat('lamp',emit=(1,.28,.05,40));S['lamp']=lamp.node_tree.nodes['E'];lathe('jew',[(0,.012),(.007,.010),(.010,.0)],lamp,(.018,-.158,.165),(math.pi/2,0,0),R,20);L=D.lights.new('gl','POINT');L.color=(1,.42,.12);L.shadow_soft_size=.03;S['gl']=link(D.objects.new('gl',L));S['gl'].parent=R;S['gl'].location=(.075,-.26,.23)
    cyl('an',.0055,2.6,st,(-.155,.09,1.62),(0,.02,0),R,10);cyl('ab',.018,.07,k,(-.155,.09,.35),(0,0,0),R)
    tube('cord',[(.15,-.16,.10),(.22,-.26,.03),(.10,-.36,.02),(-.10,-.34,.025),(-.22,-.24,.05),(-.26,-.10,.10)],.006,k,R);tube('bl',[(.19,-.05,.08),(.23,-.13,.05),(.26,-.08,.10)],.009,k,R)
    H=empty('hs',(-.20,-.33,.045),(0,0,.5),R);rod('h',(-.08,0,.0),(.08,0,.0),.014,k,H);
    for s in(-1,1):lathe('cp',[(0,.02),(.026,.02),(.031,.0),(.020,-.022),(0,-.024)],k,(s*.095,0,-.004),(math.pi,0,0),H,24)
    e=empty('op',(-.55,.35,hillz(-.4,.35)-.02),(0,0,math.radians(205)));P=dict(hR=(-.05,.44,.42),hL=(-.20,.42,.40),pit=-.42,yaw=-.25,ch=(0,.12,.60),hd=(.0,.27,.89));soldier('radio',e,P=P)
    l=sky(.035,.20,(-.5,1,.10),1.6,.8);l.energy=1.3;setmist(dens=.012,H=20,z0=-3,wisp=.03,lum=.17);f=D.lights.new('fill','AREA');f.energy=8;f.size=1.5;f.color=(1,.985,.95);o=link(D.objects.new('fill',f));o.location=(1.9,-2.3,1.9);o.rotation_euler=(V((x0,y0,.2))-o.location).to_track_quat('-Z','Y').to_euler();S['R']=R
# ============================================================ THE ROAD
def roady(y):return 1.6*math.sin(y*.018)*ss(10,60,y)
def roadz(x,y):
    c=abs(x-roady(y));b=ss(3.3,5.2,c);rut=-.10*(math.exp(-((c-1.30)/.33)**2));return .015*y*0+.10*fbm(x,y,3,.25)+rut+b*(.55+.25*fbm(x,y,3,.3,4))+.03*fbm(x,y,3,2.2,7)
def road(shot):
    gm=mat('mud',.10,.80,.55,1.2,.65,8);gr=mat('grass',.12,.8,.5,.35,0,40);lf=mat('leaf',.055,.8,.6,.4,0);wd=mat('bark',.06,.95,.4,5,.6,18)
    xs=np.concatenate([np.arange(-70,-9,2.),np.arange(-9,9,.13),np.arange(9,71,2.)]);ys=np.concatenate([np.arange(-34,-9,.5),np.arange(-9,16,.13),np.arange(16,60,.6),np.arange(60,340,3.)]);ground(roadz,0,0,0,0,1,gm,warp=(xs,ys));r=rng(4);P=[]
    for i in range(12000):
        y=r.uniform(-30,60) if i%3 else r.uniform(-8,16);s=r.choice([-1,1]);d=3.1+abs(r.gauss(0,2.2)) if i%9 else r.uniform(0,.45);x=roady(y)+s*d;P.append((x,y,roadz(x,y)-.02,r.uniform(.5,1.5) if d>1 else r.uniform(.3,.6),r.uniform(0,6.28)))
    for i in range(3):scatter(tuft(i,.30,30,.006,.12,gr,.8),P[i::3])
    B=[]
    for i in range(230):y=-34+i*1.5;s=1 if i%2 else -1;x=roady(y)+s*r.uniform(5.6,8.2);B.append((x,y,roadz(x,y),r.uniform(1.4,3.0)))
    bushes(B,lf,3,1.,1500,.055);TR=[[],[],[]]
    for i in range(46):y=-30+i*7.5;s=1 if i%2 else -1;x=roady(y)+s*r.uniform(7,12);TR[i%3].append((x,y,roadz(x,y),r.uniform(.75,1.25),r.uniform(0,6.28)))
    for i in range(3):scatter(join(tree(60+i,lf,wd,8.5,2600,.20)),TR[i])
    S={}
    if shot in('D0','D1'):
        p=panther(open_hatch=shot=='D0');S['p']=p;S['cmd']=commander(p['T'])
    lt=lodtank();S['f']=[inst(lt,(0,0,0)) for _ in range(4)]
    if shot=='D0':l=sky(.08,.50,(-.62,-1,.33),1.8,.7);l.energy=6.5;setmist(dens=.0085,H=9,wisp=.05,lum=.50);fl(S,(6,14,5),(0,3,1.6),650)
    if shot=='D1':
        l=sky(.09,.60,(.22,1,.30),1.8,.7);l.energy=3.8;setmist(dens=.0085,H=14,wisp=.03,lum=.56)
        S['b']=[Burst((roady(y)+x,y,roadz(x,y)-.1),s,t,sd,f,em=.16) for x,y,s,t,sd,f in [(-13,95,19,2.55,1,0),(10,72,17,2.95,2,1),(-9,56,15,3.3,3,0),(8,42,15,3.62,1,1),(-.5,33,15,3.92,2,0),(-8,24,13,4.12,3,1)]];S['bt']=[3.62,3.92,4.12]
    if shot=='D2':
        l=sky(.07,.46,(.9,.55,.30),1.4,.8);l.energy=3.4;setmist(dens=.011,H=14,wisp=.03,lum=.44);S['dead']=1
        B=[(-4.5,8,12,-.25,1,0),(5.5,1,11,.10,2,1),(-8,-6,13,.38,3,0),(3.8,14,11,.60,1,1),(-3.5,3,10,.86,2,0),(9,-2,14,1.10,3,1),(-6,16,13,1.34,1,1),(4.2,-8,11,1.5,2,1),(2.6,9,11,1.66,3,0),(-5,4,13,1.86,1,0)];S['b']=[Burst((x,y,roadz(x,y)-.1),s,t,sd,f,em=.16) for x,y,s,t,sd,f in B];S['bt']=[b[3] for b in B]
    S['cam']=camera();return S
def fl(S,p,q,e,size=3):
    f=D.lights.new('fill','AREA');f.energy=e;f.size=size;f.color=(1,.985,.95);o=link(D.objects.new('fill',f));o.location=p;o.rotation_euler=(V(q)-V(p)).to_track_quat('-Z','Y').to_euler()
# ============================================================ THE HILL FROM THE AIR (1 unit = 10 m)
def relz(x,y):
    r=math.hypot(x*.95,y);return 12.5*math.exp(-(r/14.2)**2.6)*(1+.16*fbm(x,y,3,.13))+1.1*fbm(x,y,4,.022,2)+.35*fbm(x,y,4,.16,5)*math.exp(-(r/30)**2)+max(0,y-150)*.10
def relief(shot):
    S={};gm=mat('field',.23,.95,.6,.055,.5,1.2);lf=mat('leaf',.045,.85,.6,.4,0);rf=mat('roof',.09,.8,.3,2,.3,9);wl=mat('wall',.42,.9,.25,2,.2,9);rd=mat('road',.40,.9,.2,.3,0)
    xs=np.concatenate([np.arange(-240,-60,5.),np.arange(-60,60,.7),np.arange(60,241,5.)]);ys=np.concatenate([np.arange(-90,-60,3.),np.arange(-60,60,.7),np.arange(60,420,6.)]);ground(relz,0,0,0,0,1,gm,warp=(xs,ys));r=rng(6);B=[]
    for k in range(210):
        x,y=r.uniform(-100,100),r.uniform(-60,170);a=r.choice([.25,1.82])+r.uniform(-.1,.1);n=r.randint(10,34)
        for i in range(n):
            u,v=x+math.cos(a)*i*.85,y+math.sin(a)*i*.85
            if math.hypot(u*.82,v)>19:B.append((u,v,relz(u,v),r.uniform(.45,.9)))
    for i in range(420):
        a=r.uniform(0,6.28);q=r.gauss(15.2,1.3);u,v=q*math.cos(a)/.82,q*math.sin(a)
        if mn.noise(V((u*.12,v*.12,3)))>-.05:B.append((u,v,relz(u,v),r.uniform(.45,.9)))
    bushes(B,lf,4,1.,260,.16)
    for pts in([(-120,-34),(-60,-30),(-34,-26),(0,-31),(36,-27),(80,-34),(130,-30)],[(-31,-60),(-33,-26),(-35,0),(-30,26),(-12,40),(20,44),(70,38),(120,52)],[(36,-27),(39,0),(30,30),(20,44)]):
        v=[];f=[];Q=[]
        for i in range(len(pts)-1):Q+=[V(pts[i]).lerp(V(pts[i+1]),j/14) for j in range(14)]
        for i,p in enumerate(Q[:-1]):
            d=(Q[i+1]-p).normalized();n=V((-d.y,d.x))*.55
            for s in(-1,1):u=p+n*s;v.append((u.x,u.y,relz(u.x,u.y)+.16))
            if i:f.append((2*i-2,2*i-1,2*i+1,2*i))
        obj('rd',mesh('rd',v,f),rd)
    def house(x,y,a,w,l,h):
        v=[(-w,-l,0),(w,-l,0),(w,l,0),(-w,l,0),(-w,-l,h),(w,-l,h),(w,l,h),(-w,l,h)];e=empty('h',(x,y,relz(x,y)-.1),(0,0,a));obj('w',mesh('w',v+[(0,-l,h+w*.95),(0,l,h+w*.95)],[(0,1,5,8,4),(1,2,6,5),(2,3,7,9,6),(3,0,4,7)]),wl,par=e);o=.12;obj('r',mesh('r',[(-w-o,-l-o,h-.1),(0,-l-o,h+w*.98),(w+o,-l-o,h-.1),(-w-o,l+o,h-.1),(0,l+o,h+w*.98),(w+o,l+o,h-.1)],[(0,1,4,3),(1,2,5,4)]),rf,par=e)
        return e
    for i in range(62):
        x,y=r.gauss(-37,4.5),r.gauss(-6,8)
        if abs(x+34.5)<1.3 or x>-31 or math.hypot(x*.82,y)<21:continue
        house(x,y,r.choice([0,1.57])+r.uniform(-.2,.2),r.uniform(.45,.75),r.uniform(.6,1.2),r.uniform(.7,1.1))
    house(-40,-4,.2,1.,2.4,2.0);e=empty('ch',(-39.6,-7,relz(-40,-7)));box('tw',(1.3,1.3,4.6),wl,(0,0,2.3),par=e);lathe('sp',[(1.0,4.6),(0,8.2)],rf,(0,0,0),(0,0,.785),e,4,False)
    lt=lodtank();S['tk']=[]
    for a0,n in((0,5),(1,5),(2,5),(3,5)):   # N S E W
        for i in range(n):
            t=(i-(n-1)/2)*6.4+(1.2 if a0>1 else 0);d=[27,26.5,24.5,24][a0]+(i%2)*4.4;x,y=[(t,d),(t,-d),(d,t),(-d,t)][a0]
            o=inst(lt,(x,y,relz(x,y)+.02),(0,0,math.atan2(-y,-x)-math.pi/2),.74);S['tk'].append((o,V((x,y,0))))
    pt=mat('pt',.02,.9,0,3,0);q=[]
    man_=empty('sm');rod('b',(0,0,0),(0,0,.13),.035,pt,man_);cyl('h',.03,.04,pt,(0,0,.16),(0,0,0),man_,8);mj=join(man_)
    for i in range(700):a=r.uniform(0,6.28);d=10.2*math.sqrt(r.random());x,y=d*math.cos(a)/.82,d*math.sin(a);q.append((x,y,relz(x,y),2.3,a))
    scatter(mj,q);S['cam']=camera()
    if shot=='A2':
        l=sky(.10,.50,(-.75,.62,.42),1.3,.5);l.energy=3.6;setmist(dens=.0036,H=3.4,z0=-1,wisp=.035,lum=.52);S['ar']=[];red=mat('red',emit=(.62,.004,.002,1.0),mistOn=False)
        for a,t in((math.pi/2,5.05),(-math.pi/2,5.71),(0,6.38),(math.pi,6.98)):
            v=[];f=[];n=16;d0,d1=(30,12.5) if a>1 and a<3 else (24.5,12.2) if a<0 else (24,12.6)
            for i in range(n+1):
                k=i/n;d=d0+(d1-d0)*k;w=1.5 if k<.62 else 3.3*(1-(k-.62)/.38)
                if abs(k-.625)<.01:w=3.3
                for s in(-1,1):x=math.cos(a)*d-math.sin(a)*w*s;y=math.sin(a)*d+math.cos(a)*w*s;v.append((x,y,max(relz(x,y),relz(math.cos(a)*d,math.sin(a)*d))+1.3))
                if i:f.append((2*i-2,2*i-1,2*i+1,2*i))
            S['ar'].append((obj('ar',mesh('ar',v,f),red),t-3.95,a))
        S['b']=[Burst((x,y,relz(x,y)-.1),s,t,sd,f,light=.5,em=.55) for x,y,s,t,sd,f in [(4,9,4.6,.1,1,0),(-7,3,4.2,.8,2,1),(8,-3,4.5,1.5,3,0),(-3,11,4.4,2.1,1,1),(2,-8,4.2,2.7,2,0),(-9,-3,4.3,3.2,3,1)]]
    else:
        l=sky(.02,.13,(-.75,.62,.30),1.2,.6);l.energy=.75;setmist(dens=.006,H=5,z0=-1,wisp=.035,lum=.10);S['b']=[];q=rng(9)
        for w in range(4):
            for i in range(20):a=-math.pi/2+(i+w*.5)/20*2*math.pi*(1 if w%2 else -1);R=18.6+q.uniform(-1,1)+w*.7;x,y=R*math.cos(a)*1.02,R*math.sin(a);S['b'].append(Burst((x,y,relz(x,y)-.1),q.uniform(6.5,9),-.05+w*.56+i*.027+q.uniform(-.02,.03),1+(i+w)%3,i%2,light=.8,em=.07))
        for i in range(40):
            a=i/40*2*math.pi;R=18+q.uniform(-1,2);x,y=R*math.cos(a)*1.02,R*math.sin(a);z=relz(x,y)-.05
            for k in range(9):S['b'].append(Burst((x,y,z),q.uniform(4.6,6.4),.10+(i%20)*.02+k*.25+q.uniform(-.05,.05),1+(i+k)%3,k%2,light=.45 if (i+k)%4==0 else 0,em=.05))
        for b in S['b']:b.tilt=.75
    return S
# ============================================================ SMALL THINGS: canteen, cartridges
def macro(shot):
    S={};rk=mat('rock',.22,.85,.5,2.6,.9,16);gm=mat('dirt',.07,.95,.5,2.4,.8,24);gr=mat('grass',.12,.8,.5,.35,0,40);al=mat('alu',.30,.34,.25,16,.06,50,metal=.85);br=mat('brass',.34,.26,.25,30,.03,90,metal=1.);cu=mat('copper',.22,.25,.2,30,.03,90,metal=1.);st=mat('steel',.09,.38,.3,20,.05,90,metal=.6);wb=mat('web',.26,.95,.3,40,.6,260)
    ground(lambda x,y:.02*fbm(x,y,4,2.2)-.10*ss(.3,1.6,y),-3,3,-1.2,5,.03,gm);r=rng(2);P=[]
    for i in range(1500):
        x=r.uniform(-1.6,1.6);y=r.uniform(-.7,3.4)
        if math.hypot(x,y*1.3)<.34:continue
        P.append((x,y,-.02,r.uniform(.3,.9),r.uniform(0,6.28)))
    for i in range(2):scatter(tuft(i,.26,30,.0045,.10,gr,.8),P[i::2])
    slab=rock(7,rk,.30,6,.32);slab.location=(0,.04,-.015);slab.rotation_euler=(0,0,.5);rock(9,rk,.16,5).location=(.42,.35,.02);rock(12,rk,.10,5).location=(-.36,-.12,.0)
    C.view_layer.update();dg=C.evaluated_depsgraph_get()
    def top(x,y):h=C.scene.ray_cast(dg,V((x,y,1)),V((0,0,-1)));return h[1].z if h[0] else 0
    if shot=='W':
        e=empty('ct');q=[(0,-.115),(.050,-.115),(.062,-.10),(.064,.04),(.055,.075),(.022,.092),(.017,.096),(.017,.115),(.020,.117),(.020,.121),(.014,.121),(.013,.10)];o=lathe('can',q,al,par=e,seg=56);o.scale=(1.05,.62,1)
        for s in(-1,1):tube('seam',[(s*.0665,0,-.10),(s*.068,0,.03),(s*.058,0,.074)],.0016,al,e)
        lathe('cap',[(0,.022),(.021,.022),(.024,.018),(.024,0),(.0,.0)],mat('black2',.02,.35,.3,14,.1,60),(.075,.0,.055),(1.2,.5,0),e,24);tube('chain',[(.03,.0,.095),(.052,.012,.10),(.07,.01,.085)],.0014,st,e)
        z=top(.05,0);e.location=(.085,.03,z+.105);e.rotation_euler=(0,math.radians(-112),math.radians(14));S['e']=e;C.view_layer.update();S['mouth']=e.matrix_world@V((-.010,0,.123));wt=mat('water',.9,.02,.0,3,0);S['w']=wt
        b=wt.node_tree.nodes['B'];b.inputs['Transmission Weight'].default_value=1;b.inputs['IOR'].default_value=1.33;S['drop']=lathe('drop',[(0,-.0062),(.0035,-.005),(.0055,-.0015),(.0045,.003),(.0018,.0085),(0,.012)],wt,seg=24)
        m=S['mouth'];S['zf']=top(m.x,m.y);S['pud']=lathe('pud',[(0,.0022),(.012,.0018),(.017,0)],wt,(m.x,m.y,S['zf']+.001),seg=32)
    else:
        def cart(par,loc,rot):
            e=empty('ca',loc,rot,par);lathe('cs',[(0,0),(.0055,0),(.0060,.0008),(.0060,.0022),(.0050,.0030),(.0060,.0042),(.0056,.047),(.0043,.052),(.0043,.063)],br,par=e,seg=28);lathe('bu',[(.00392,.058),(.0039,.066),(.0034,.074),(.0020,.082),(.0005,.0855),(0,.0855)],cu,par=e,seg=24);return e
        z=top(-.03,0)
        cl=empty('clip',(-.075,.055,top(-.075,.055)+.012),(0,.05,.7));box('c1',(.030,.036,.0014),st,(0,0,-.009),par=cl,bev=.0004);box('c2',(.030,.0014,.020),st,(0,.018,.0),par=cl,bev=.0004);box('c3',(.030,.0014,.020),st,(0,-.018,.0),par=cl,bev=.0004)
        for i,(x,y,a) in enumerate([(-.035,-.045,1.15),(.012,.0,1.35),(.055,.035,.95)]):cart(None,(x,y,top(x+.02,y)+.0075),(math.pi/2+.02,0,a))
        S['c']=cart(None,(.06,-.05,.3),(0,0,0));S['zt']=top(.075,-.055)+.0075
    l=sky(.10,.55,(-.55,1,.42),1.4,.5);l.energy=3.4;setmist(dens=.05,H=2,wisp=1.2,lum=.42);S['cam']=camera();fl(S,(.9,-1.1,.9),(0,0,.05),3.2,.8);return S
# ============================================================ shot timing (seconds inside the shot)
def valley(S,t):
    for i,o in enumerate(S['col']):x=-170+i*40+t*9;y=330+90*math.sin(x*.004)+x*.22;o.location=(x,y,S['vz'](x,y)+1.2);o.rotation_euler=(0,0,math.atan(.22+.36*math.cos(x*.004))-math.pi/2)
A1P=(( .30,-1.75,1.62),(-.38,3.2,.86),30)
def pose(shot,S,t):
    c=S['cam']
    if shot=='A1':k=ss(-.6,3.95,t)*1.0-ss(-.6,3.95,0);k/=1-ss(-.6,3.95,0);p=lerp(A1P[0],(1.5,-10.5,4.6),k);q=lerp(A1P[1],(0,9,.6),k);aim(c,p+shake(t,[0,.45,1.05,1.65,2.7],.06),q,.02*k);lens(c,A1P[2]-4*k,None)
    if shot=='F':k=ss(0,2.75,t);p=lerp((-2.0,-13,7.6),A1P[0],k);q=lerp((0,16,-1.5),A1P[1],k);aim(c,p,q,-.02*(1-k));lens(c,mix(26,A1P[2],k),None)
    if shot=='C':k=ss(0,2.45,t);aim(c,lerp((1.75,10.3,hillz(.6,14.2)+2.25),(1.45,11.1,hillz(.6,14.2)+2.0),k),lerp((-1.2,30,hillz(.6,14.2)-1.6),(-1.5,30,hillz(.6,14.2)-2.6),k),0);lens(c,36);setmist(dens=mix(.016,.0007,ss(.1,1.5,t)));valley(S,t)
    if shot in('R','R2'):
        T=t if shot=='R' else 1.8+t;fk=.55+.45*math.sin(T*23)*math.sin(T*7.7);k=mix(1,.42,ss(.2,1.7,T))*(1 if fk>.35 else .35)
        if shot=='R2':k=(.42 if fk>.2 else .12)*(1-ss(.72,.86,t))+(.5 if .93<t<.98 else 0)
        S['dial'].inputs[1].default_value=.03+4.2*k;S['lamp'].inputs[1].default_value=.05+36*k;S['gl'].data.energy=.55*k;S['nd'].rotation_euler=(0,mix(-.9,.75,k),0)
        x,y,z=S['R'].location
        if shot=='R':u=ss(-.5,1.8,t);aim(c,lerp((x+.62,y-1.25,z+.62),(x+.42,y-.88,z+.44),u),(x-.02,y,z+.30),.03);lens(c,40,(V((x+.4,y-.9,z+.45))-V((x+.05,y-.15,z+.22))).length+.42*(1-u)+.02,4)
        else:u=t/1.6;aim(c,lerp((x+.75,y-1.75,z+.72),(x+.62,y-1.52,z+.66),u),(x-.28,y+.25,z+.46),-.03);lens(c,38,1.62,5)
    if shot=='G':   # last shot: the dial fights, goes dark, then one weak glow now and then
        fk=.55+.45*math.sin(t*23)*math.sin(t*7.7);k=(.62 if fk>.3 else .20)*(1-ss(1.75,2.0,t))
        gl=sum(a*math.exp(-((t-q)/w)**2) for q,w,a in((3.15,.10,.16),(3.40,.16,.24),(4.75,.12,.18),(5.02,.20,.30)));k=max(k,gl,.0)
        S['dial'].inputs[1].default_value=.006+4.2*k;S['lamp'].inputs[1].default_value=.012+36*k;S['gl'].data.energy=.55*k;S['nd'].rotation_euler=(0,mix(-.9,.55,min(1,k*1.5))+.05*math.sin(t*31)*(k>.1),0)
        x,y,z=S['R'].location;u=ss(-.8,6.4,t);P=lerp((x+.40,y-1.02,z+.42),(x+.30,y-.80,z+.36),u);aim(c,P,(x+.0,y,z+.235),.02);lens(c,36,(P-V((x+.05,y-.15,z+.22))).length,4)
    if shot in('D0','D1'):
        p=S['p'];v=2.3 if shot=='D0' else 4.2;y=(-3.6 if shot=='D0' else 0)+v*t;x=roady(y);a=-math.atan((roady(y+1)-roady(y-1))/2);p['e'].location=(x,y,roadz(x+1.3,y)*.5+roadz(x-1.3,y)*.5+.05+.012*math.sin(t*17));p['e'].rotation_euler=(.008*math.sin(t*5.3)+.004*math.sin(t*19),.006*math.sin(t*7.1),a);p['tracks'](v*t)
        for i,o in enumerate(S['f']):yy=y-(13+i*12.5) if shot=='D0' else y+(9999);o.location=(roady(yy),yy,roadz(roady(yy)+1.3,yy)+.05);o.rotation_euler=(0,0,0)
        m=S['cmd']
        if shot=='D0':
            p['T'].rotation_euler=(0,0,.10*math.sin(t*.8+.3)-.04);p['G'].rotation_euler=(.03,0,0);m.rotation_euler=(0,0,.35*math.sin(t*1.1-.7)-.25);k=ss(0,3.5,t);aim(c,lerp((3.3,7.4,.75),(2.5,9.7,1.25),k),(x-.15,y+.2+.6*k,2.15-.15*k),-.03);lens(c,mix(33,38,k),None)
        else:
            du=ss(3.95,4.2,t);m.location=(-.36,-.42,.24-.75*du);m.rotation_euler=(0,0,.16*math.sin(t*1.25));w=p['e'].matrix_basis@V((.10,-2.55,3.72));aim(c,V((x-.02,y-2.35,3.74))+shake(t,S['bt'],.16)+V((0,.18*t,0)),(roady(y+30)*.8+.3,y+24,1.2),.02+.10*math.exp(-max(0,t-3.95)*3)*(t>3.95));lens(c,30,None)
    if shot=='D2':
        for i,o in enumerate(S['f']):yy=12.5-i*9.5+1.6*min(t,1.0);o.location=(roady(yy)+[0,.4,-.7,.3][i]*ss(.3,1.6,t),yy,roadz(roady(yy)+1.3,yy)+.05);o.rotation_euler=(0,0,[0,.28,-.34,.2][i]*ss(.3,1.6,t))
        k=t/2.25;aim(c,lerp((3.4,29,7.6),(2.6,25.5,6.2),k)+shake(t,S['bt'],.25),(.2,2.5,2.0),.06);lens(c,33,None)
    if shot=='A2':
        k=ss(-.4,4.4,t);a=-math.pi/2+.06+.14*k;R=mix(56,50,k);aim(c,(R*math.cos(a),R*math.sin(a),mix(72,66,k)),(0,1.0,1),0);lens(c,31)
        for o,t0,q in S['ar']:
            u=ss(0,.22,t-t0);o.hide_render=u<=0;pu=1+.5*math.sin(max(0,t-t0)*7);d=(1-u)*9-.7*pu;o.location=(math.cos(q)*d,math.sin(q)*d,(1-u)*3)
    if shot=='E':k=ss(-.4,2.6,t);a=-math.pi/2-.22+.30*k;R=mix(64,56,k);aim(c,V((R*math.cos(a),R*math.sin(a),mix(47,40,k)))+shake(t,[.02,.4,.8,1.2,1.6],.5),(0,1,3.5),0);lens(c,33)
    if shot=='W':
        m=S['mouth'];k=t/1.05;aim(c,lerp((-.16,-.50,.20),(-.13,-.43,.17),k),(.035,.02,.085),.02);lens(c,46,.47,3.2);d=S['drop']
        if t<.42:g=ss(-.3,.42,t);d.location=(m.x,m.y,m.z-.004);d.scale=(g,g,g);S['pud'].scale=(.01,.01,.01)
        else:zz=m.z-.004-4.9*(t-.42)**2;h=zz<S['zf'];d.location=(m.x,m.y,zz);d.scale=(1,1,1) if not h else (0,0,0);u=min(1,(t-.42-math.sqrt(max(0,(m.z-S['zf'])/4.9)))/.10) if h else 0;S['pud'].scale=(max(.01,u),)*3
    if shot=='AM':
        k=t/1.4;aim(c,lerp((.10,-.40,.23),(.07,-.33,.19),k),(.012,.0,.050),-.03);lens(c,40,.40,5);u=t/.38;e=S['c']
        if u<1:e.location=(.05,-.05,S['zt']+.20*(1-u*u));e.rotation_euler=(1.0+2.2*u,.4,2.2+1.5*u)
        else:w=1-math.exp(-(t-.38)*5);b=abs(math.sin((t-.38)*17))*.013*math.exp(-(t-.38)*8);e.location=(.055+.012*w,-.05-.008*w,S['zt']+b);e.rotation_euler=(math.pi/2+b*9,w*2.5,2.35+.35*w)
    for b in S.get('b',[]):b.at(t,b.t0*0+c.location.z,None) if 0 else b.at(t,c.location)
SET=dict(A1=hill,F=hill,C=hill,R=hill,R2=hill,G=hill,D0=road,D1=road,D2=road,A2=relief,E=relief,W=macro,AM=macro)
EXPO=dict(A1=.55,F=.55,C=.45,R=1.25,R2=1.2,G=1.35,D0=.55,D1=.45,D2=.6,A2=.6,E=1.1,W=.45,AM=.45)
START=dict(A1=0,A2=3.95,W=9.0,AM=10.05,C=12.95,D0=15.4,D1=21.55,D2=25.9,E=29.3,R=35.4,R2=39.35,F=40.95,G=43.83)
END=dict(A1=3.95,A2=7.65,W=10.05,AM=11.45,C=15.4,D0=18.9,D1=25.9,D2=28.15,E=31.65,R=37.2,R2=40.95,F=43.85,G=49.5)
