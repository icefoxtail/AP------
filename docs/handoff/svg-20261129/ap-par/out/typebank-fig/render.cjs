// usage: node render.cjs <runName> <plan.json...>   (plan path .../plans/<stem>/qNN-problem.plan.json)
// one render-plan process at a time (exam-batch 4, accept-scored 1), exam JS = sanitized render copy.
const fs=require('fs'),path=require('path'),{spawnSync}=require('child_process');
const W='D:/AP-par/data-wt',OUT='D:/AP-par/out/typebank-fig';
const [name,...plans]=process.argv.slice(2);
const dir=OUT+'/runs/'+name;fs.rmSync(dir,{recursive:true,force:true});fs.mkdirSync(dir+'/pk',{recursive:true});
const items=[];const san=new Map();
for(const p of plans){const stem=path.basename(path.dirname(p));const m=path.basename(p).match(/^q(\d+)-(problem|solution)\.plan\.json$/);
  const qid=Number(m[1]),key=stem+'-q'+qid+'-'+m[2];
  if(!san.has(stem))san.set(stem,spawnSync(process.execPath,[OUT+'/sanitize.cjs',stem],{encoding:'utf8'}).stdout.trim());
  fs.mkdirSync(dir+'/pk/'+key);fs.copyFileSync(p,dir+'/pk/'+key+'/plan.json');
  items.push({dir:key,sourcePath:san.get(stem),ordinal:qid,plan:p});}
fs.writeFileSync(dir+'/pk.manifest.json',JSON.stringify({items},null,1));
const env={...process.env,GEOMETRY_NODE_MODULES:W+'/.tmp/apmath-visual-engine/dependencies/node_modules'};
const r=spawnSync(process.execPath,['archive/tools/geometry-equation/production/render-plan.mjs','--manifest',dir+'/pk','--out',dir+'/out','--exam-batch','4','--accept-scored','1'],{cwd:W,env,encoding:'utf8',maxBuffer:1<<28});
fs.writeFileSync(dir+'/render.log',(r.stdout||'')+(r.stderr||''));
const rows=[];
for(const it of items){let st='FAIL',code='NO_RESULT',svg='';
  try{const j=JSON.parse(fs.readFileSync(dir+'/out/'+it.dir+'-result.json','utf8'));
    const cand=fs.readdirSync(dir+'/out').filter(f=>f===it.dir+'-solution.svg');
    if(j.status==='ARCHIVE_BOUND'&&cand.length){st='PASS';code='';svg=dir+'/out/'+cand[0];}else code=j.code||j.stage||j.status;}catch(e){}
  rows.push([st,it.dir,code,svg,it.plan].join('\t'));}
fs.appendFileSync(OUT+'/result.tsv',rows.join('\n')+'\n');
console.log(rows.map(r=>r.split('\t').slice(0,3).join(' ')).join('\n'));
