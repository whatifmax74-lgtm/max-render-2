# Runs on a GitHub Actions machine: renders chunk K of job/job.json (one part, t0..t1) of the Lamplight v4 page in site/.
# usage: python runner/render_chunk.py <k>
import json, os, pathlib, subprocess, sys, time
from playwright.sync_api import sync_playwright
import imageio_ffmpeg

ROOT = pathlib.Path(__file__).resolve().parent.parent
job = json.load(open(ROOT / 'job' / 'job.json', encoding='utf-8'))
k = int(sys.argv[1]); part, t0, t1 = job['chunks'][k]; fps = 30
out = f'chunk_{k:03d}.mp4'
SITE = ROOT / 'site'
imgs = sorted(f[:-4] for f in os.listdir(SITE / 'img') if f.endswith('.jpg'))
ff = subprocess.Popen([imageio_ffmpeg.get_ffmpeg_exe(), '-v', 'error', '-y', '-f', 'image2pipe', '-c:v', 'mjpeg', '-r', str(fps), '-i', '-',
                       '-c:v', 'libx264', '-preset', 'veryfast', '-crf', str(job.get('crf', 18)), '-pix_fmt', 'yuv420p', out], stdin=subprocess.PIPE)
n = int(round((t1 - t0) * fps)); st = time.time()
print(f'chunk {k}: {part} {t0}-{t1} ({n} frames)', flush=True)
with sync_playwright() as p:
    b = p.chromium.launch(args=['--no-sandbox']); pg = b.new_page(viewport={'width': 1920, 'height': 1080})
    errs = []; pg.on('pageerror', lambda e: errs.append(str(e)))
    pg.goto((SITE / job['page']).as_uri() + f'?p={part}'); pg.wait_for_timeout(1500)
    pg.evaluate("Promise.all(" + json.dumps(imgs) + ".map(n=>{const i=document.createElement('img'); i.src='img/'+n+'.jpg'; i.style.cssText='position:absolute;left:-9999px;width:64px'; document.body.appendChild(i); return i.decode().catch(()=>0)}))")
    pg.evaluate("Promise.all(['overlay.png','bg/grain.png'].concat(" + json.dumps(job.get('maps', [])) + ").map(s=>{const i=document.createElement('img'); i.src=s; i.style.cssText='position:absolute;left:-9999px;width:64px'; document.body.appendChild(i); return i.decode().catch(()=>0)}))")
    pg.wait_for_timeout(1500)
    for i in range(n):
        pg.evaluate(f'render({t0 + i / fps})'); ff.stdin.write(pg.screenshot(type='jpeg', quality=92))
        if i % 300 == 0: print(f'  {i}/{n} {time.time() - st:.0f}s', flush=True)
    b.close()
ff.stdin.close(); ff.wait()
print('page errors:', errs[:5])
if ff.returncode or errs: sys.exit(1)
print(f'done {out} in {time.time() - st:.0f}s', flush=True)
