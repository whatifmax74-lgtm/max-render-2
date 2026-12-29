# Blender helpers: materials with built-in mist, soldier, Panther, terrain, grass, trees, shell bursts
import bpy,bmesh,math,random,os
import numpy as np
from mathutils import Vector as V,Matrix as M,noise as mn
BI={}
HERE=os.path.dirname(os.path.abspath(__file__));C=bpy.context;D=bpy.data
def reset():
    bpy.ops.wm.read_factory_settings(use_empty=True);global MATS,FG;MATS={};FG=None;BI.clear()
def link(o):C.scene.collection.objects.link(o);return o
def obj(n,me,mat=None,loc=(0,0,0),rot=(0,0,0),par=None,smooth=False):
    o=link(D.objects.new(n,me));o.location=loc;o.rotation_euler=rot
    if mat and me and not me.materials:me.materials.append(mat)
    if par:o.parent=par
    if smooth:me.polygons.foreach_set('use_smooth',[True]*len(me.polygons))
    return o
def empty(n,loc=(0,0,0),rot=(0,0,0),par=None):return obj(n,None,None,loc,rot,par)
def mesh(n,v,f):me=D.meshes.new(n);me.from_pydata([tuple(p) for p in v],[],f);me.update();return me
def bm2(n,bm):me=D.meshes.new(n);bm.to_mesh(me);bm.free();return me
# ---------- mist: every material fades to the mist colour by distance and height
def mist():
    global FG
    if FG:return FG
    g=D.node_groups.new('MIST','ShaderNodeTree');FG=g;I=g.interface;I.new_socket('Sh',in_out='INPUT',socket_type='NodeSocketShader');I.new_socket('Sh',in_out='OUTPUT',socket_type='NodeSocketShader')
    N=g.nodes;L=g.links;ni=N.new('NodeGroupInput');no=N.new('NodeGroupOutput')
    def val(n,x):q=N.new('ShaderNodeValue');q.name=n;q.outputs[0].default_value=x;return q.outputs[0]
    def mt(op,a,b=None):
        q=N.new('ShaderNodeMath');q.operation=op
        for i,x in enumerate((a,b)):
            if x is None:continue
            if isinstance(x,(int,float)):q.inputs[i].default_value=x
            else:L.new(x,q.inputs[i])
        return q.outputs[0]
    dens,H,z0,cz,gl=val('dens',.004),val('H',12),val('z0',0),val('cz',2),val('glow',1.5)
    geo=N.new('ShaderNodeNewGeometry');sp=N.new('ShaderNodeSeparateXYZ');L.new(geo.outputs['Position'],sp.inputs[0]);cam=N.new('ShaderNodeCameraData')
    def hf(z):return mt('EXPONENT',mt('MULTIPLY',mt('DIVIDE',mt('MAXIMUM',mt('SUBTRACT',z,z0),-30),H),-1))
    a=mt('MULTIPLY',mt('ADD',hf(sp.outputs[2]),hf(cz)),.5);od=mt('MULTIPLY',mt('MULTIPLY',cam.outputs['View Distance'],dens),a)
    tx=N.new('ShaderNodeTexNoise');tx.name='wisp';tx.inputs['Scale'].default_value=.02;tx.inputs['Detail'].default_value=3;L.new(geo.outputs['Position'],tx.inputs['Vector']);od=mt('MULTIPLY',od,mt('ADD',mt('MULTIPLY',tx.outputs[0],1.6),.2))
    f=mt('SUBTRACT',1,mt('EXPONENT',mt('MULTIPLY',od,-1)))
    sd=N.new('ShaderNodeVectorMath');sd.operation='DOT_PRODUCT';sv=N.new('ShaderNodeCombineXYZ');sv.name='sun';L.new(geo.outputs['Incoming'],sd.inputs[0]);L.new(sv.outputs[0],sd.inputs[1])
    s=mt('POWER',mt('MAXIMUM',mt('MULTIPLY',sd.outputs['Value'],-1),0),7);st=mt('ADD',mt('MULTIPLY',mt('MULTIPLY',s,gl),1),1)
    lum=val('lum',.45);em=N.new('ShaderNodeEmission');em.name='col';em.inputs[0].default_value=(1,1,1,1);L.new(mt('MULTIPLY',st,lum),em.inputs[1])
    lp=N.new('ShaderNodeLightPath');mx=N.new('ShaderNodeMixShader');L.new(mt('MULTIPLY',f,lp.outputs['Is Camera Ray']),mx.inputs[0]);L.new(ni.outputs[0],mx.inputs[1]);L.new(em.outputs[0],mx.inputs[2]);L.new(mx.outputs[0],no.inputs[0])
    return g
def setmist(**k):
    n=mist().nodes
    for a,x in k.items():
        if a=='sun':
            for i in range(3):n['sun'].inputs[i].default_value=x[i]
        elif a=='wisp':n['wisp'].inputs['Scale'].default_value=x
        else:n[a].outputs[0].default_value=x
def mat(name,g=.2,rough=.7,var=.35,sc=6,bump=.25,bsc=40,metal=0,emit=None,mistOn=True,trans=0,col=None):
    if name in MATS:return MATS[name]
    m=D.materials.new(name);MATS[name]=m;m.use_nodes=True;N=m.node_tree.nodes;L=m.node_tree.links;N.clear();o=N.new('ShaderNodeOutputMaterial')
    if emit:b=N.new('ShaderNodeEmission');b.name='E';b.inputs[0].default_value=(*emit[:3],1);b.inputs[1].default_value=emit[3];sh=b.outputs[0]
    else:
        b=N.new('ShaderNodeBsdfPrincipled');b.name='B';b.inputs['Roughness'].default_value=rough;b.inputs['Metallic'].default_value=metal;b.inputs['Specular IOR Level'].default_value=.35;sh=b.outputs[0]
        tc=N.new('ShaderNodeTexCoord');n=N.new('ShaderNodeTexNoise');n.inputs['Scale'].default_value=sc;n.inputs['Detail'].default_value=6;n.inputs['Roughness'].default_value=.65;L.new(tc.outputs['Object'],n.inputs['Vector'])
        r=N.new('ShaderNodeValToRGB');e=r.color_ramp.elements;c=col or (g,g*.985,g*.95);e[0].position=.33;e[1].position=.68;e[0].color=(*[x*(1-var) for x in c],1);e[1].color=(*[x*(1+var) for x in c],1);L.new(n.outputs[0],r.inputs[0]);L.new(r.outputs[0],b.inputs['Base Color'])
        if bump:
            q=N.new('ShaderNodeTexNoise');q.inputs['Scale'].default_value=bsc;q.inputs['Detail'].default_value=5;L.new(tc.outputs['Object'],q.inputs['Vector']);u=N.new('ShaderNodeBump');u.inputs['Strength'].default_value=bump;u.inputs['Distance'].default_value=1/bsc;L.new(q.outputs[0],u.inputs['Height']);L.new(u.outputs[0],b.inputs['Normal'])
    if mistOn:q=N.new('ShaderNodeGroup');q.node_tree=mist();L.new(sh,q.inputs[0]);sh=q.outputs[0]
    L.new(sh,o.inputs[0]);return m
# ---------- basic solids
def box(n,sz,mt,loc=(0,0,0),rot=(0,0,0),par=None,bev=.01,taper=None):
    x,y,z=[s/2 for s in sz];tx,ty=taper or(1,1);v=[(-x,-y,-z),(x,-y,-z),(x,y,-z),(-x,y,-z),(-x*tx,-y*ty,z),(x*tx,-y*ty,z),(x*tx,y*ty,z),(-x*tx,y*ty,z)]
    o=obj(n,mesh(n,v,[(3,2,1,0),(4,5,6,7),(0,1,5,4),(1,2,6,5),(2,3,7,6),(3,0,4,7)]),mt,loc,rot,par)
    if bev:q=o.modifiers.new('b','BEVEL');q.width=bev;q.segments=2;q.limit_method='ANGLE'
    return o
def lathe(n,prof,mt,loc=(0,0,0),rot=(0,0,0),par=None,seg=28,smooth=True):   # prof: [(r,z)] turned around z
    v=[];f=[];k=len(prof)
    for i in range(seg):
        a=2*math.pi*i/seg;v+=[(r*math.cos(a),r*math.sin(a),z) for r,z in prof]
    for i in range(seg):
        for j in range(k-1):a,b=i*k+j,((i+1)%seg)*k+j;f.append((a,b,b+1,a+1))
    o=obj(n,mesh(n,v,f),mt,loc,rot,par,smooth)
    if smooth:
        q=o.modifiers.new('e','EDGE_SPLIT');q.split_angle=math.radians(42)
    return o
def cyl(n,r,h,mt,loc=(0,0,0),rot=(0,0,0),par=None,seg=20,bev=.0,r2=None):
    r2=r if r2 is None else r2;b=min(bev,r*.5);return lathe(n,[(0,-h/2),(r-b,-h/2),(r,-h/2+b),(r2,h/2-b),(r2-b,h/2),(0,h/2)],mt,loc,rot,par,seg)
def rod(n,a,b,r,mt,par=None,r2=None,seg=12):
    a,b=V(a),V(b);d=b-a;o=cyl(n,r,d.length,mt,(a+b)/2,(0,0,0),par,seg,r2=r2);o.rotation_euler=d.to_track_quat('Z','Y').to_euler();return o
def plate(n,poly,w,mt,par=None,x0=0,bev=.02):   # side outline (y,z) pushed along x: armour hulls
    k=len(poly);v=[(x0-w/2,y,z) for y,z in poly]+[(x0+w/2,y,z) for y,z in poly]
    f=[tuple(range(k)),tuple(range(2*k-1,k-1,-1))]+[(i,i+k,(i+1)%k+k,(i+1)%k) for i in range(k)]
    me=mesh(n,v,f);bm=bmesh.new();bm.from_mesh(me);bmesh.ops.recalc_face_normals(bm,faces=bm.faces);bm.to_mesh(me);bm.free();o=obj(n,me,mt,par=par);q=o.modifiers.new('b','BEVEL');q.width=bev;q.segments=2;q.limit_method='ANGLE';return o
def tube(n,pts,r,mt,par=None):
    c=D.curves.new(n,'CURVE');c.dimensions='3D';c.bevel_depth=r;c.bevel_resolution=2;s=c.splines.new('BEZIER');s.bezier_points.add(len(pts)-1)
    for p,q in zip(s.bezier_points,pts):p.co=q;p.handle_left_type=p.handle_right_type='AUTO'
    return obj(n,c,mt,par=par)
# ---------- cloth body: capsules fused by a voxel remesh, then creased
def fuse(n,caps,vox,mt,par=None,crease=.012,csc=9,smooth=3):   # caps [(a,b,ra,rb)] or [(centre,(rx,ry,rz),rot)]
    bm=bmesh.new()
    for c in caps:
        if len(c)==4:
            a,b,ra,rb=V(c[0]),V(c[1]),c[2],c[3];d=b-a;L=max(d.length,1e-4);R=d.to_track_quat('Z','Y').to_matrix().to_4x4()
            bmesh.ops.create_cone(bm,cap_ends=True,segments=18,radius1=ra,radius2=rb,depth=L,matrix=M.Translation((a+b)/2)@R)
            for p,r in((a,ra),(b,rb)):bmesh.ops.create_uvsphere(bm,u_segments=16,v_segments=10,radius=r,matrix=M.Translation(p))
        else:
            p,s,e=c;bmesh.ops.create_uvsphere(bm,u_segments=22,v_segments=14,radius=1,matrix=M.Translation(p)@M.LocRotScale(None,__import__('mathutils').Euler(e),V(s)))
    o=obj(n,bm2(n,bm),mt,par=par);q=o.modifiers.new('r','REMESH');q.mode='VOXEL';q.voxel_size=vox;q.use_smooth_shade=True;s=o.modifiers.new('s','SMOOTH');s.factor=.5;s.iterations=smooth
    dg=C.evaluated_depsgraph_get();me=D.meshes.new_from_object(o.evaluated_get(dg));o.modifiers.clear();o.data=me
    if crease:
        n_=len(me.vertices);co=np.empty(n_*3,'f4');no=np.empty(n_*3,'f4');me.vertices.foreach_get('co',co);me.vertices.foreach_get('normal',no);co=co.reshape(-1,3);no=no.reshape(-1,3);d=np.empty(n_)
        for i,p in enumerate(co):
            w=mn.noise_vector(V(p)*3.1);u=V((p[0]*csc,p[1]*csc,p[2]*csc*1.9))+w*1.6;d[i]=max(0,1-3.2*abs(mn.noise(u)))**1.5*1.1+max(0,1-3*abs(mn.noise(u*1.9+V((9,3,1)))))*.5-.45
        co+=no*(d*crease)[:,None];me.vertices.foreach_set('co',co.ravel());me.update()
    me.polygons.foreach_set('use_smooth',[True]*len(me.polygons));return o
def ik(a,b,l1,l2,pole):   # elbow/knee position
    a,b,p=V(a),V(b),V(pole);d=b-a;L=min(d.length,(l1+l2)*.998);d.normalize();x=(l1*l1-l2*l2+L*L)/(2*L);h=math.sqrt(max(0,l1*l1-x*x));q=p-d*p.dot(d);q.normalize();return a+d*x+q*h,a+d*L
def M1(par,at,dr,up=(0,0,1),s=1):   # M1 rifle, at = grip, dr = muzzle direction
    w=mat('wood',.13,.5,.3,14,.12,60);k=mat('steel',.09,.38,.3,20,.05,90,metal=.6);d=V(dr).normalized();u=V(up);x=d.cross(u).normalized();u=x.cross(d);e=empty('rifle',par=par);e.matrix_local=M.Translation(at)@M((x,d,u)).transposed().to_4x4()
    def st(p,wd,n='stock'):return plate(n,p,wd,w,e,bev=.008)
    st([(-.02,.0),(.0,-.045),(-.10,-.06),(-.33,-.13),(-.345,-.005),(-.12,.012)],.045);st([(-.03,-.045),(-.03,.015),(.42,.018),(.42,-.022),(.10,-.05)],.05)
    rod('br',(0,.05,.03),(0,.74,.03),.0095,k,e);rod('gas',(0,.44,.008),(0,.70,.008),.008,k,e);box('rec',(.036,.22,.034),k,(0,.03,.03),par=e,bev=.006);rod('hg',(0,.18,.027),(0,.42,.027),.021,w,e);box('fs',(.004,.02,.035),k,(0,.715,.055),par=e,bev=0);box('rs',(.02,.03,.03),k,(0,-.06,.05),par=e,bev=.004)
    tube('sl',[(0,-.27,-.12),(.01,-.02,-.11),(0,.38,-.03)],.008,mat('web',.3,.9,.3),e);return e
def hand(par,p,dr,mt,s=1):
    d=V(dr).normalized();x=d.orthogonal().normalized();y=d.cross(x);c=[(V(p)-d*.045,V(p)+d*.03,.034,.036)]
    for i in range(4):
        q=V(p)+x*(i-1.5)*.021+d*.035;c.append((q,q+d*.04+y*.02,.012,.011));c.append((q+d*.04+y*.02,q+d*.035+y*.05,.011,.010))
    c.append((V(p)+x*.035,V(p)+x*.05+d*.04+y*.02,.013,.011));return fuse('hand',c,.007,mt,par,.0,9,1)
def man(par,P,side='us',gear=True,face=True,vox=.016,rifle=None):
    """P: pelvis, chest, head(centre), yaw/pitch of head, hands L/R, feet L/R, elbow/knee poles. local x right, y forward, z up"""
    us=side=='us';cl=mat('wool_'+side,.20 if us else .055,.95,.4,5,.5,170);pa=mat('trou_'+side,.15 if us else .06,.95,.4,5,.5,170);sk=mat('skin',.42,.5,.12,9,.1,90);le=mat('boot',.05,.5,.4,9,.2,40);wb=mat('web',.3,.9,.3)
    p,c=V(P['pel']),V(P['ch']);ax=(c-p).normalized();rt=V(P.get('rt',(1,0,0))).normalized();fw=rt.cross(ax)*-1;fw=ax.cross(rt)
    ns=c+ax*.17;shL,shR=c+ax*.10-rt*.185,c+ax*.10+rt*.185;caps=[(p-ax*.05,p+ax*.12,.150,.150),(p+ax*.12,c,.145,.165),(c-rt*.07,c+rt*.07,.155,.155),(shL-ax*.01,shR-ax*.01,.094,.094),(c-ax*.02+fw*.02,p+ax*.06+fw*.05,.150,.150),(ns-ax*.05,ns+ax*.03,.075,.062)]
    legs=[]
    for s,k in((-1,'L'),(1,'R')):
        sh=shL if s<0 else shR;h=V(P['h'+k]);e,h=ik(sh,h,.30,.275,P.get('e'+k,(s*.7,-.3,-.7)));caps+=[(sh,e,.082,.070),(e,h-(h-e).normalized()*.05,.070,.052)];P['_h'+k]=h;P['_d'+k]=(h-e)
        if 'f'+k in P:
            hp=p+rt*s*.09;f=V(P['f'+k]);kn,f=ik(hp,f,.44,.43,P.get('k'+k,(s*.15,1,.2)));legs+=[(hp,kn,.106,.084),(kn,f,.082,.056)];P['_f'+k]=f;P['_k'+k]=kn
    # jacket skirt flare
    caps+=[(p-ax*.10-rt*.05,p-ax*.10+rt*.05,.135,.135)]
    fuse('jacket',caps,vox,cl,par,.026,7)
    if legs:fuse('trousers',legs+[(p-ax*.04,p+ax*.05,.13,.13)],vox,pa,par,.024,6)
    for k in'LR':
        hand(par,P['_h'+k],P.get('d'+k,P['_d'+k]),sk)
        if '_f'+k in P:
            f=P['_f'+k];t=V(P.get('t'+k,(0,1,0))).normalized();dn=(f-P['_k'+k]).normalized();fuse('boot',[(f-dn*.05,f+dn*.055,.055,.052),(f+dn*.06-t*.05,f+dn*.065+t*.06,.045,.044),(f+dn*.065+t*.06,f+dn*.075+t*.16,.044,.036)],.011,le,par,.003,20)
            if us:fuse('gaiter',[(f-dn*.24,f-dn*.02,.068,.058)],.012,wb,par,.006,16)
    hd=V(P['hd']);R=M.Rotation(P.get('yaw',0),4,'Z')@M.Rotation(P.get('pit',0),4,'X')@M.Rotation(P.get('rol',0),4,'Y');H=empty('head',par=par);H.matrix_local=M.Translation(hd)@R
    fuse('neck',[(ns-hd*0,hd-V((0,0,.05)),.056,.056)],.014,sk,par,0)
    if face:
        fuse('face',[((0,.0,.02),(.074,.094,.105),(0,0,0)),((0,.035,-.055),(.056,.062,.062),(0,0,0)),((0,.062,-.092),(.030,.028,.026),(0,0,0)),((0,.094,-.005),(.011,.020,.030),(.35,0,0)),((0,.104,-.022),(.015,.014,.012),(0,0,0)),((0,.088,-.052),(.025,.012,.007),(0,0,0)),((0,.087,-.063),(.021,.012,.007),(0,0,0)),((0,.082,.030),(.060,.018,.012),(0,0,0)),((-.040,.070,-.02),(.024,.020,.022),(0,0,0)),((.040,.070,-.02),(.024,.020,.022),(0,0,0)),((-.077,-.005,-.005),(.010,.022,.034),(0,0,0)),((.077,-.005,-.005),(.010,.022,.034),(0,0,0))],.0055,sk,H,0,9,2)
        dk=mat('eye',.02,.3,0,5,0)
        for s in(-1,1):obj('eye',bm2('eye',(lambda b:(bmesh.ops.create_uvsphere(b,u_segments=12,v_segments=8,radius=.0105),b)[1])(bmesh.new())),dk,(s*.031,.0845,.012),par=H,smooth=True)
    if us:
        hm=mat('helmet',.11,.62,.35,9,.35,150);pr=[(.0,.163),(.045,.158),(.085,.140),(.112,.105),(.124,.06),(.130,.015),(.139,-.004),(.141,-.008),(.137,-.008),(.126,.012),(.118,.06),(.0,.15)]
        h=lathe('helmet',pr,hm,(0,.004,.012),(math.radians(-4),0,0),H,40);h.scale=(.96,1.12,1.03)
        for s in(-1,1):tube('strap',[(s*.118,.01,.02),(s*.10,.05,-.06),(s*.02,.075,-.118)],.0045,wb,H)
        # net on the helmet
        for i in range(9):
            a=i/9*math.pi;q=[(1.012*r*math.cos(a)*(1 if t>0 else -1)*.96,1.012*r*math.sin(a)*(1 if t>0 else -1)*1.12+.004,z*1.03+.016) for t,(r,z) in [(-1,x) for x in pr[5:0:-1]]+[(1,x) for x in pr[1:6]]];tube('net',q,.0017,hm,H)
        for r,z in((.128,.03),(.118,.085),(.094,.13)):tube('net',[(1.012*r*.96*math.cos(b*math.pi/8),1.012*r*1.12*math.sin(b*math.pi/8)+.004,z*1.03+.012) for b in range(17)],.0017,hm,H)
    if gear and us:
        q=p+ax*.10;tq=[q+(rt*math.cos(a)*.163+fw*math.sin(a)*.158) for a in [i*math.pi/10 for i in range(21)]];tube('belt',tq,.012,wb,par);F=M((rt,fw,ax)).transposed().to_4x4()
        for i in range(12):
            a=i*math.pi*2/12+.26;o=box('pouch',(.052,.03,.075),wb,par=par,bev=.008);o.matrix_local=M.Translation(q+rt*math.cos(a)*.176+fw*math.sin(a)*.17)@F@M.Rotation(a-math.pi/2,4,'Z')
        o=box('pack',(.24,.11,.30),wb,par=par,bev=.03,taper=(.92,.8));o.matrix_local=M.Translation(c+ax*.02-fw*.20)@F
        o=cyl('canteen',.062,.17,wb,par=par,bev=.02);o.matrix_local=M.Translation(p+ax*.0-fw*.13+rt*.16)@F
        for s in(-1,1):tube('sus',[c-fw*.17+rt*s*.07,c+ax*.155+rt*s*.08,c+fw*.15+rt*s*.075-ax*.02,q+fw*.165+rt*s*.07],.010,wb,par)
    if rifle:M1(par,*rifle)
    return par
