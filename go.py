# python go.py SHOT f0,f1..|f0-f1  W samples outdir   (frames = global, 24 fps)
import sys,time,os;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)));from scenes import *
sh,fr,W,sp,out=sys.argv[1],sys.argv[2],int(sys.argv[3]),int(sys.argv[4]),sys.argv[5];os.makedirs(out,exist_ok=True)
F=[int(x) for x in fr.split(',')] if '-' not in fr else list(range(int(fr.split('-')[0]),int(fr.split('-')[1])))
t0=time.time();reset();S=C.scene;Q=SET[sh](sh);r=S.render;r.engine='CYCLES';y=S.cycles;y.samples=sp;y.use_adaptive_sampling=True;y.adaptive_threshold=.03;y.use_denoising=True;y.denoiser='OPENIMAGEDENOISE';y.max_bounces=3;y.diffuse_bounces=1;y.glossy_bounces=2;y.transmission_bounces=3;y.transparent_max_bounces=24;y.caustics_reflective=y.caustics_refractive=False;y.sample_clamp_indirect=4
r.resolution_x=W;r.resolution_y=round(W*16/9);r.use_persistent_data=True;S.view_settings.view_transform='AgX';S.view_settings.look='AgX - Medium High Contrast';S.view_settings.exposure=EXPO[sh];r.image_settings.file_format='JPEG';r.image_settings.quality=95
print(sh,'built',round(time.time()-t0,1),flush=True)
for f in F:
    a=time.time();y.seed=f;pose(sh,Q,f/24-START[sh]);r.filepath=f'{os.path.abspath(out)}/{f:04d}.jpg';bpy.ops.render.render(write_still=True);print(sh,f,round(time.time()-a,1),'s',flush=True)
