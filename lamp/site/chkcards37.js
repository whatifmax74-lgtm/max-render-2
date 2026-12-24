// node check: every host-card word must be spoken inside its sentence window
const fs=require('fs'); const vm=require('vm');
const ctx={CAPS:{},I4:{},PART:'p0',console}; vm.createContext(ctx);
const run=f=>vm.runInContext(fs.readFileSync(f,'utf8').replace(/\bconst (TABS|TAB|CAPS)\b/g,'var $1'),ctx);
vm.runInContext(fs.readFileSync('kw37_full.js','utf8').replace(/const /g,'var '),ctx);
vm.runInContext(fs.readFileSync('tab37_offs.js','utf8').replace(/const /g,'var '),ctx);
run('tab37_all.js'); run('tab37_rest.js');
let bad=0;
for(const p of Object.keys(ctx.TABS)){ const s=fs.readFileSync(`cue37_${p}.js`,'utf8'); const CUE=JSON.parse(s.match(/CUE=(\[[^\]]*\])/)[1]); const DUR=+s.match(/DUR=([\d.]+)/)[1];
 for(const r of ctx.TABS[p]){ if(r[0]!=='C') continue; const t0=ctx.OFFS[p]+CUE[r[1]]+(r[2]||0)-0.3; const t1=ctx.OFFS[p]+(CUE[r[1]+1]||DUR)+0.6;
  for(const it of r[3]){ const w=it[0]; const hit=ctx.WORDS.find(x=>x[0]>=t0&&x[0]<=t1&&(x[1]===w||x[1]===w+'s'||x[1].startsWith(w))); if(!hit){bad++; const near=ctx.WORDS.filter(x=>x[0]>=t0&&x[0]<=t1).map(x=>x[1]).join(' '); console.log(p,r[1],r[2],w,'| heard:',near);} } } }
console.log('missing',bad);
