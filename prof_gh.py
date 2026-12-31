# prof_gh.py k : each machine times "base" and its own variant, so machine speed cancels out
import sys,time,json,pathlib,subprocess
from playwright.sync_api import sync_playwright
A=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--allow-file-access-from-files']
V={'noshadow':('1','R.shadowMap.autoUpdate=false'),'noAA':('1,0',''),'scale083':('.8333',''),'noleaf':('1','TOWN.children.forEach(o=>{if(o.material.alphaTest)o.visible=false})'),'lowblur':('1','LB=.5'),'nopeople':('1','lod=()=>{};FOLK.forEach(f=>f.G.visible=false);CARS.forEach(c=>c.visible=false)')}
def run(h,js,tag,n=4):
    with sync_playwright() as p:
        b=p.chromium.launch(args=A); g=b.new_page(viewport={'width':1920,'height':1080}); g.goto(pathlib.Path('town.html').resolve().as_uri()+'#'+h,timeout=120000); g.evaluate('READY'); g.evaluate(js or '0')
        o=[]
        for t in(2,6,10,13,17):
            f=lambda x:g.evaluate("t=>{render(t);return document.getElementById('c').toDataURL('image/jpeg',.94).length}",x)
            f(t); s=time.time(); [f(t+i/24) for i in range(1,n+1)]; o.append(round((time.time()-s)/n,2))
        print('PROF',tag,o,round(sum(o)/5,2),flush=True); b.close()
k=sys.argv[1]
if k in('A','B'): run('1','','duo-'+k,6); sys.exit()
k=int(k); L=list(V); run('1','','m%d-base'%k)
if k<6: run(*V[L[k]],'m%d-'%k+L[k])
else:
    q=[subprocess.Popen([sys.executable,'prof_gh.py',x]) for x in'AB']; [x.wait() for x in q]
