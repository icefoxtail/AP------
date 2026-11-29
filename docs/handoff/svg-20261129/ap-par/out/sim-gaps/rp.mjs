// plans/*.json 중 아직 결과 없는(또는 plan이 더 새) 키를 한 번에 렌더 (동시 1)
import fs from 'node:fs'; import cp from 'node:child_process';
const OUT='D:/AP-par/out/sim-gaps', R='D:/AP-par/data-wt';
const info=Object.fromEntries(JSON.parse(fs.readFileSync(`${OUT}/mine-info.json`,'utf8')).map(o=>[o.key,o]));
const tag=process.argv[2]; const dir=`${OUT}/rr/${tag}`;
const todo=fs.readdirSync(`${OUT}/plans`).filter(f=>f.endsWith('.json')).map(f=>f.slice(0,-5)).filter(k=>{const r=`${OUT}/res/${k}.json`;return !fs.existsSync(r)||fs.statSync(r).mtimeMs<fs.statSync(`${OUT}/plans/${k}.json`).mtimeMs;});
if(!todo.length){console.log('nothing');process.exit(0);}
fs.rmSync(dir,{recursive:true,force:true});const items=[];
for(const k of todo){fs.mkdirSync(`${dir}/pk/${k}`,{recursive:true});fs.copyFileSync(`${OUT}/plans/${k}.json`,`${dir}/pk/${k}/plan.json`);items.push({dir:k,sourcePath:info[k].js,ordinal:+k.match(/-q(\d+)-/)[1]});}
items.sort((a,b)=>a.sourcePath<b.sourcePath?-1:1);
fs.writeFileSync(`${dir}/pk.manifest.json`,JSON.stringify({items},null,1));
const r=cp.spawnSync(process.execPath,[`${R}/archive/tools/geometry-equation/production/render-plan.mjs`,'--manifest',`${dir}/pk`,'--out',`${dir}/out`,'--exam-batch','4','--accept-scored','1'],{cwd:R,env:{...process.env,GEOMETRY_NODE_MODULES:`${R}/.tmp/apmath-visual-engine/dependencies/node_modules`},encoding:'utf8',maxBuffer:1<<30});
fs.writeFileSync(`${dir}/render.log`,r.stdout+r.stderr);
fs.mkdirSync(`${OUT}/res`,{recursive:true});
for(const row of JSON.parse(fs.readFileSync(`${dir}/out/run-summary.json`,'utf8'))){
 const svg=`${dir}/out/${row.item}-solution.svg`; const ok=row.status==='ARCHIVE_BOUND'&&fs.existsSync(svg);
 if(ok){cp.execFileSync('node',[`${R}/archive/tools/geometry-equation/ops/svg-m1/svg2png.cjs`,svg,`${OUT}/png/${row.item}.png`,'600'],{cwd:R,stdio:"ignore",env:{...process.env,GEOMETRY_NODE_MODULES:`${R}/.tmp/apmath-visual-engine/dependencies/node_modules`,NODE_PATH:`${R}/.tmp/apmath-visual-engine/dependencies/node_modules`}});}
 fs.writeFileSync(`${OUT}/res/${row.item}.json`,JSON.stringify({ok,svg:ok?svg:'',status:row.status,code:row.code,detail:String(row.detail||'').slice(0,400),hint:row.hint}));
 console.log(ok?'PASS':'FAIL',row.item,ok?'':(row.code||row.status)+' '+String(row.detail||'').slice(0,200));}
