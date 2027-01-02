# Lamplight v4 via the Max Explains repo (max-render, folder lamp/, workflow lamplight.yml): render an episode on GitHub Actions (free, ~20 machines at once) instead of the laptop.
# usage:
#   py cloud_go.py <build_dir> <page.html> <mix.wav> <final.mp4> [--parts p0,p1,...] [--chunk 30] [--test T0,T1]
#   --test p0:0:30  -> render only that slice (quick check), saved next to <final.mp4> as cloud_test.mp4
# Uploaded: the page + engine .js files + public-domain/CC0 photos + map images. Voice, music and keys never leave the laptop.
import argparse, datetime, glob, json, os, re, shutil, subprocess, sys, time

HERE = os.path.dirname(os.path.abspath(__file__))   # <max repo>/lamp
REPO = os.path.dirname(HERE)
SITE = os.path.join(HERE, 'site')
def log(*a): print(time.strftime('%H:%M:%S'), *a, flush=True)
def run(*cmd, **kw): return subprocess.run(cmd, check=True, **kw)
def out(*cmd): return subprocess.run(cmd, check=True, capture_output=True, text=True).stdout.strip()
GIT = shutil.which('git') or r'C:\Program Files\Git\cmd\git.exe'
GH = shutil.which('gh') or r'C:\Program Files\GitHub CLI\gh.exe'

ap = argparse.ArgumentParser()
ap.add_argument('build'); ap.add_argument('page'); ap.add_argument('mix'); ap.add_argument('final')
ap.add_argument('--parts', default=','.join(f'p{i}' for i in range(10))); ap.add_argument('--chunk', type=float, default=30)
ap.add_argument('--test'); ap.add_argument('--img-from', default=''); ap.add_argument('--crf', type=int, default=18); ap.add_argument('--prep-only', action='store_true')
a = ap.parse_args()
B = os.path.abspath(a.build)

# 1. mirror the page files into site/ (engine js, html, overlay/grain, maps, photos)
os.makedirs(os.path.join(SITE, 'img'), exist_ok=True); os.makedirs(os.path.join(SITE, 'bg'), exist_ok=True)
for f in glob.glob(os.path.join(SITE, '*')):
    if os.path.isfile(f): os.remove(f)
want = [f for f in os.listdir(B) if f.endswith(('.js', '.html'))] + ['overlay.png'] + [f for f in os.listdir(B) if re.match(r'bm15_\w+\.jpg$', f)]
for f in want:
    if os.path.exists(os.path.join(B, f)): shutil.copy2(os.path.join(B, f), SITE)
if os.path.exists(os.path.join(B, 'bg', 'grain.png')): shutil.copy2(os.path.join(B, 'bg', 'grain.png'), os.path.join(SITE, 'bg'))
src_img = set(os.listdir(os.path.join(B, 'img')))
if a.img_from:
    used = set()
    for f in a.img_from.split(','): used |= set(re.findall(r"['\"/]([\w.-]+\.jpg)", open(os.path.join(B, f), encoding='utf-8').read()))
    src_img &= used
for f in os.listdir(os.path.join(SITE, 'img')):
    if f not in src_img: os.remove(os.path.join(SITE, 'img', f))
for f in src_img:
    s, d = os.path.join(B, 'img', f), os.path.join(SITE, 'img', f)
    if f.endswith('.jpg') and (not os.path.exists(d) or os.path.getmtime(s) > os.path.getmtime(d)): shutil.copy2(s, d)

# 1b. video B-roll clips (Max Explains engine): mirror build/clips/*.webm -> site/clips (no-op for Lamplight builds)
CL = os.path.join(SITE, 'clips'); src_cl = os.path.join(B, 'clips')
if os.path.isdir(src_cl) or os.path.isdir(CL):
    os.makedirs(CL, exist_ok=True)
    want_cl = set(f for f in os.listdir(src_cl) if f.endswith('.webm')) if os.path.isdir(src_cl) else set()
    for f in os.listdir(CL):
        if f not in want_cl: os.remove(os.path.join(CL, f))
    for f in want_cl:
        s, d = os.path.join(src_cl, f), os.path.join(CL, f)
        if not os.path.exists(d) or os.path.getmtime(s) > os.path.getmtime(d): shutil.copy2(s, d)

# 2. job: 30-s chunks per part (same chunking as rq23v5.py)
chunks = []
if a.test:
    p, t0, t1 = a.test.split(':'); chunks = [[p, float(t0), float(t1)]]
else:
    for p in a.parts.split(','):
        ep = re.search(r'ep(\d+)', a.page).group(1); cue = f'cue{ep}_{p}.js'   # the page's own episode (old cue files live in the same folder)
        d = float(re.search(r'DUR=([0-9.]+)', open(os.path.join(B, cue), encoding='utf-8').read()).group(1)); t = 0.0
        while t < d - 1e-6:
            t1 = min(d, t + a.chunk); chunks.append([p, round(t, 4), round(t1, 4)]); t = t1
stamp = datetime.datetime.now().strftime('%Y%m%d-%H%M%S')
maps = [f for f in os.listdir(SITE) if f.startswith('bm15_')]
json.dump({'page': a.page, 'chunks': chunks, 'crf': a.crf, 'maps': maps, 'stamp': stamp}, open(os.path.join(HERE, 'job', 'job.json'), 'w', encoding='utf-8'), indent=1)
log(f'job ready: {len(chunks)} chunks, {len(os.listdir(os.path.join(SITE, "img")))} photos')
if a.prep_only: sys.exit(0)

# 3. push -> GitHub renders
run(GIT, '-C', REPO, 'add', 'lamp', '.github/workflows/lamplight.yml')
run(GIT, '-C', REPO, 'commit', '-q', '-m', f'render {os.path.basename(a.final)} {stamp}')
sha = out(GIT, '-C', REPO, 'rev-parse', 'HEAD')
for _try in range(3):
    if subprocess.run([GIT, '-C', REPO, 'push', '-q', 'max', 'HEAD:main']).returncode == 0: break
    log('push failed, retrying...'); time.sleep(10)
else: sys.exit('git push failed 3 times')
repo = out(GIT, '-C', REPO, 'remote', 'get-url', 'max').removesuffix('.git')
log('pushed, waiting for GitHub to start...')
rid = None
for _ in range(60):
    runs = json.loads(out(GH, 'run', 'list', '-R', repo, '--workflow', 'lamplight.yml', '-L', '10', '--json', 'databaseId,headSha'))
    m = [r for r in runs if r['headSha'] == sha]
    if m: rid = str(m[0]['databaseId']); break
    time.sleep(5)
if not rid: sys.exit('GitHub did not start the render - check the Actions tab')
log('rendering on GitHub:', f'{repo}/actions/runs/{rid}')
st = time.time()
while json.loads(out(GH, 'run', 'view', rid, '-R', repo, '--json', 'status'))['status'] != 'completed': time.sleep(30)   # 'gh run watch' returned early without a TTY
if json.loads(out(GH, 'run', 'view', rid, '-R', repo, '--json', 'conclusion'))['conclusion'] != 'success': sys.exit(f'render FAILED - open {repo}/actions/runs/{rid}')
log(f'render done in {(time.time() - st) / 60:.1f} min, downloading...')

# 4. download + add the audio
dl = os.path.join(os.environ.get('LAMP_DL') or os.path.join(B, 'out'), 'cloud_' + stamp); os.makedirs(dl, exist_ok=True)
for _try in range(5):   # big downloads can drop on a slow line
    if subprocess.run([GH, 'run', 'download', rid, '-R', repo, '-n', 'video_only', '-D', dl]).returncode == 0: break
    log('download failed, retrying...'); shutil.rmtree(dl, ignore_errors=True); os.makedirs(dl); time.sleep(15)
else: sys.exit('download failed 5 times')
vid = os.path.join(dl, 'video_only.mp4')
# free the GitHub storage right away: this run's pieces are on the laptop now
_ids = subprocess.run([GH, 'api', f'repos/{repo}/actions/runs/{rid}/artifacts', '--jq', '.artifacts[].id'], capture_output=True, text=True).stdout.split()
for _i in _ids: subprocess.run([GH, 'api', '-X', 'DELETE', f'repos/{repo}/actions/artifacts/{_i}'], capture_output=True)
log(f'deleted {len(_ids)} GitHub artifacts of this run')
if a.test:
    dst = os.path.join(os.path.dirname(os.path.abspath(a.final)), 'cloud_test.mp4'); shutil.copy(vid, dst)
else:
    dst = os.path.abspath(a.final); os.makedirs(os.path.dirname(dst), exist_ok=True)
    run('ffmpeg', '-v', 'error', '-y', '-i', vid, '-i', a.mix, '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-shortest', dst)
log('FINAL', dst)
