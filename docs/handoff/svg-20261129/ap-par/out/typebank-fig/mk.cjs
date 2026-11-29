// build per-exam manifest packets for todo items having renderable plans
// usage: node mk.cjs <batchName> <stem-substring...>  (or "ALL")
const fs=require('fs'),path=require('path');
const W='D:/AP-par/data-wt',P=W+'/archive/tools/geometry-equation/production/plans';
const [name,...subs]=process.argv.slice(2);
const todo=require('D:/AP-par/out/typebank-fig/todo.json');
const skip=new Set((fs.existsSync('D:/AP-par/out/typebank-fig/skip.txt')?fs.readFileSync('D:/AP-par/out/typebank-fig/skip.txt','utf8'):'').split(/\r?\n/).filter(Boolean));
const dir='D:/AP-par/out/typebank-fig/runs/'+name;fs.rmSync(dir,{recursive:true,force:true});
const items=[];
for(const o of todo){ if(!(subs[0]==='ALL'||subs.some(s=>o.stem.includes(s))))continue;
  const q=String(o.qid).padStart(2,'0');const pp=P+'/'+o.stem+'/q'+q+'-'+o.kind+'.plan.json';
  const key=o.stem+'-q'+o.qid+'-'+o.kind; if(skip.has(key))continue;
  if(!fs.existsSync(pp))continue; const j=JSON.parse(fs.readFileSync(pp,'utf8')); if(j.status==='UNSUPPORTED'||j.status==='EXEMPT')continue;
  fs.mkdirSync(dir+'/pk/'+key,{recursive:true}); fs.copyFileSync(pp,dir+'/pk/'+key+'/plan.json');
  items.push({dir:key,sourcePath:'archive/exams/types/high/h2/'+o.stem+'.js',ordinal:o.qid});
}
fs.writeFileSync(dir+'/pk.manifest.json',JSON.stringify({items},null,1));
console.log(dir,items.length);
