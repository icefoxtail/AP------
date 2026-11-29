// usage: node farm.mjs --items items-sol.json [--slots 2] [--batch 20] [--limit N] [--tag name]
// 시험지(또는 TeX 결함 사본)별로 plan 을 묶어 render-plan --manifest 로 일괄 렌더. 결과: results/<tag>/RESULT.tsv (PASS|FAIL, key, code, svg)
import fs from 'node:fs'; import path from 'node:path'; import vm from 'node:vm'; import {spawn} from 'node:child_process';
import {texErrors, leftoverMath} from './texcheck.mjs';
const W='D:/AP-par/farm-wt', OUT='D:/AP-par/out/farm';
const arg=(n,d)=>{const i=process.argv.indexOf(n);return i>0?process.argv[i+1]:d};
const items=JSON.parse(fs.readFileSync(arg('--items'),'utf8')); const SLOTS=+arg('--slots',2), BATCH=+arg('--batch',20), LIMIT=+arg('--limit',1e9), TAG=arg('--tag','run');
const BS=String.fromCharCode(92);
const B2=BS+BS; const SEG=new RegExp(["[$][$]([^]+?)[$][$]","[$]([^$]+?)[$]",B2+"[(]([^]+?)"+B2+"[)]",B2+"[[]([^]+?)"+B2+"[\]]"].join("|"),"g");
function fixText(t){ if(typeof t!=='string')return t; return t.replace(SEG,(w,a,b,c,d)=>{const tex=a??b??c??d; if(!texErrors(w).length)return w; return ' '+tex.split(BS).join(' ').replace(/[{}&^_]/g,' ').replace(/\s+/g,' ').trim()+' ';}); }
function sanitized(rel){
  const dst=`archive/exams/_farm-render/${rel.replace(/^archive\/exams\//,'')}`, full=`${W}/${dst}`;
  if(fs.existsSync(full)) return dst;
  let bank; try{const ctx={window:{}}; vm.runInNewContext(fs.readFileSync(`${W}/${rel}`,'utf8'),ctx,{timeout:10000}); bank=ctx.window.questionBank||ctx.questionBank}catch{}
  if(!Array.isArray(bank)) return rel;
  const flat=v=>String(v??'').split('$').join(' ').split(BS).join(' ').replace(/[{}&^_]/g,' ').replace(/\s+/g,' ').trim();
  const fixField=v=>{const r=fixText(v); return leftoverMath(r)?r.split('$').join(' '):r};
  const fixed=bank.map(row=>{const q=JSON.parse(JSON.stringify(row)); q.content=fixField(q.content); if(Array.isArray(q.choices))q.choices=q.choices.map(fixField); if(typeof q.solution==='string')q.solution=flat(q.solution); return q});
  fs.mkdirSync(path.dirname(full),{recursive:true}); fs.writeFileSync(full,'window.questionBank='+JSON.stringify(fixed)+';\n'); return dst;
}
const done=new Set(); const resDir=`${OUT}/results`; fs.mkdirSync(resDir,{recursive:true});
for(const f of fs.existsSync(resDir)?fs.readdirSync(resDir):[]){ const t=`${resDir}/${f}/RESULT.tsv`; if(fs.existsSync(t)) for(const l of fs.readFileSync(t,'utf8').split('\n')){const k=l.split('\t')[1]; if(k)done.add(k)} }
let todo=items.filter(i=>!done.has(i.key)).slice(0,LIMIT);
// 시험지별로 묶고 배치 N개씩
const byExam=new Map(); for(const i of todo){(byExam.get(i.js)||byExam.set(i.js,[]).get(i.js)).push(i)}
const batches=[]; let cur=[]; for(const [js,rows] of byExam){ if(cur.length&&cur.length+rows.length>BATCH){batches.push(cur);cur=[]} cur.push(...rows); if(cur.length>=BATCH){batches.push(cur);cur=[]} } if(cur.length)batches.push(cur);
const stamp=new Date().toISOString().replace(/[-:T]/g,'').slice(0,12); const log=l=>{const s=new Date().toISOString()+' '+l; console.log(s); fs.appendFileSync(`${OUT}/farm.log`,s+'\n')};
log(`todo ${todo.length} 배치 ${batches.length} 슬롯 ${SLOTS}`);
const rows=[]; let next=0; const t00=Date.now();
const run=(b,n)=>new Promise(res=>{
  const dir=`${resDir}/${TAG}/b${String(n).padStart(4,'0')}`; fs.rmSync(dir,{recursive:true,force:true});
  const mi=[]; for(const it of b){ fs.mkdirSync(`${dir}/pk/${it.key}`,{recursive:true}); fs.copyFileSync(`${W}/${it.plan}`,`${dir}/pk/${it.key}/plan.json`);
    mi.push({dir:it.key,sourcePath:it.tex?sanitized(it.js):sanitizedMaybe(it.js),ordinal:ordinalOf(it)}); }
  fs.writeFileSync(`${dir}/pk.manifest.json`,JSON.stringify({items:mi},null,1));
  const t0=Date.now();
  const ch=spawn(process.execPath,['archive/tools/geometry-equation/production/render-plan.mjs','--manifest',`${dir}/pk`,'--out',`${dir}/out`,'--exam-batch','4','--accept-scored','1'],{cwd:W,env:{...process.env,GEOMETRY_NODE_MODULES:`${W}/.tmp/apmath-visual-engine/dependencies/node_modules`},windowsHide:true,stdio:['ignore','pipe','pipe']});
  let txt=''; ch.stdout.on('data',d=>{txt=(txt+d).slice(-2e6)}); ch.stderr.on('data',d=>{txt=(txt+d).slice(-2e6)});
  const to=setTimeout(()=>ch.kill(),40*60*1000);
  ch.on('close',code=>{clearTimeout(to); fs.writeFileSync(`${dir}/render.log`,txt); let sum=[]; try{sum=JSON.parse(fs.readFileSync(`${dir}/out/run-summary.json`,'utf8'))}catch{}
    const m=new Map(sum.map(r=>[r.item,r])); const lines=[];
    for(const it of b){const r=m.get(it.key); const ok=r&&r.status==='ARCHIVE_BOUND'; let svg=''; if(ok){ const c=fs.readdirSync(`${dir}/out`).filter(f=>f.startsWith(it.key)&&f.endsWith('.svg')); svg=c.length?`${dir}/out/${c[0]}`:'' }
      lines.push([ok&&svg?'PASS':'FAIL',it.key,ok?(svg?'':'NO_SVG'):(r?.code||r?.stage||(code?'CRASH':'NO_RESULT')),svg,it.plan,it.kind].join('\t')); }
    fs.appendFileSync(`${resDir}/${TAG}/RESULT.tsv`,lines.join('\n')+'\n'); const p=lines.filter(l=>l.startsWith('PASS')).length;
    log(`[b${n}] ${b.length}건 PASS ${p} ${Math.round((Date.now()-t0)/1000)}초 exit ${code}`); res(); });
});
const bankCache=new Map(); function bankOf(js){ if(bankCache.has(js))return bankCache.get(js); let b=null; try{const ctx={window:{}};vm.runInNewContext(fs.readFileSync(`${W}/${js}`,'utf8'),ctx,{timeout:10000});b=ctx.window.questionBank||ctx.questionBank}catch{} bankCache.set(js,b); return b }
function ordinalOf(it){const b=bankOf(it.js); if(!Array.isArray(b))return it.q; const i=b.findIndex((r,k)=>String(r.id??k+1)===String(it.q)); return i<0?it.q:i+1}
function sanitizedMaybe(js){ const b=bankOf(js); if(!Array.isArray(b))return js; for(const r of b) for(const v of [r.content,r.solution,...(r.choices||[])]) if(texErrors(v).length) return sanitized(js); return js }
fs.mkdirSync(`${resDir}/${TAG}`,{recursive:true});
await Promise.all(Array.from({length:SLOTS},async()=>{for(;;){const n=next++; if(n>=batches.length)return; await run(batches[n],n)}}));
log(`끝 ${Math.round((Date.now()-t00)/1000)}초`);
