import sys,json,pathlib,subprocess,base64,time
from playwright.sync_api import sync_playwright
import imageio_ffmpeg
j=json.load(open('job.json')); k=int(sys.argv[1]); n=j['parts']; fps=j['fps']
a,b=round(j['t0']*fps),round(j['t1']*fps); N=b-a; fr=range(a+N*k//n,a+N*(k+1)//n); err=[]
with sync_playwright() as p:
    br=p.chromium.launch(args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--allow-file-access-from-files']); pg=br.new_page(viewport={'width':1920,'height':1080}); pg.on('pageerror',lambda e:err.append(str(e)))
    pg.goto(pathlib.Path(j['scene']).resolve().as_uri(),timeout=120000)
    print('font',pg.evaluate("Promise.all([...document.fonts].map(f=>f.load())).then(f=>f.length)"))
    pg.evaluate("typeof READY==='undefined'?0:READY")
    if 'prof' in j:
        for n,(nm,js) in enumerate(j['prof']):
            if n%j['parts']!=k: continue
            pg.evaluate(js); r="t=>{render(t);return document.getElementById('c').toDataURL('image/jpeg',.94).length}"; pg.evaluate(r,6)
            for t in (6.05,13,17):
                pg.evaluate(r,t); s=time.time(); [pg.evaluate(r,t+i/24) for i in(1,2,3)]; print('PROF',nm,t,round((time.time()-s)/3,2),flush=True)
        open(f'part_{k:02d}.mp4','wb').write(b'x'); br.close(); sys.exit(0)
    ff=subprocess.Popen([imageio_ffmpeg.get_ffmpeg_exe(),'-v','error','-y','-f','image2pipe','-c:v','mjpeg','-r',str(fps),'-i','-','-c:v','libx264','-preset','medium','-crf','17','-pix_fmt','yuv420p',f'part_{k:02d}.mp4'],stdin=subprocess.PIPE)
    s=time.time()
    for f in fr: ff.stdin.write(base64.b64decode(pg.evaluate("t=>{render(t);return document.getElementById('c').toDataURL('image/jpeg',.94).split(',')[1]}",f/fps)))
    ff.stdin.close(); rc=ff.wait(); br.close()
print(len(fr),'frames',round(time.time()-s,1),'s',err); sys.exit(rc or bool(err))
