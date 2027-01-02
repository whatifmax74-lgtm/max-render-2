import sys,json,pathlib,subprocess,base64,time
from playwright.sync_api import sync_playwright
import imageio_ffmpeg
j=json.load(open('job.json')); k=int(sys.argv[1]); n=j['parts']; fps=j['fps']
a,b=round(j['t0']*fps),round(j['t1']*fps); N=b-a; fr=range(a+N*k//n,a+N*(k+1)//n); err=[]
if j.get('list'): q=json.load(open('frames.json')); fr=q[len(q)*k//n:len(q)*(k+1)//n]
if j.get('segs'): fr=range(*j['segs'][k])
if j.get('prof'):
    rc=subprocess.call([sys.executable,'prof_gh.py',str(k)]); open(f'part_{k:02d}.mp4','wb').write(b'x'); sys.exit(rc)
with sync_playwright() as p:
    br=p.chromium.launch(args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--allow-file-access-from-files']); pg=br.new_page(viewport={'width':1920,'height':1080}); pg.on('pageerror',lambda e:err.append(str(e)))
    pg.goto(pathlib.Path(j['scene']).resolve().as_uri()+('#'+str(j['rs']) if j.get('rs') else ''),timeout=120000)
    print('font',pg.evaluate("Promise.all([...document.fonts].map(f=>f.load())).then(f=>f.length)"))
    pg.evaluate("typeof READY==='undefined'?0:READY")
    ff=subprocess.Popen([imageio_ffmpeg.get_ffmpeg_exe(),'-v','error','-y','-f','image2pipe','-c:v','mjpeg','-r',str(fps),'-i','-','-c:v','libx264','-preset','medium','-crf','20','-pix_fmt','yuv420p',f'part_{k:02d}.mp4'],stdin=subprocess.PIPE)
    s=time.time()
    for f in fr: ff.stdin.write(base64.b64decode(pg.evaluate("t=>{render(t);return document.getElementById('c').toDataURL('image/jpeg',.94).split(',')[1]}",f/fps)))
    ff.stdin.close(); rc=ff.wait(); br.close()
print(len(fr),'frames',round(time.time()-s,1),'s',err); sys.exit(rc or bool(err))
