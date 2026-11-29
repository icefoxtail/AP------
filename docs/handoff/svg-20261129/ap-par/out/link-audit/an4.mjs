import fs from 'node:fs';
const m=JSON.parse(fs.readFileSync('miss0.json'));
const all=fs.readFileSync('allassets.txt','utf8').split('\n').filter(Boolean);
const byBase=new Map();for(const p of all){const b=p.split('/').pop();(byBase.get(b)||byBase.set(b,[]).get(b)).push(p)}
const out=[];let found=0;
for(const r of m){const b=r.path.split('/').pop();const c=byBase.get(b)||[];
 // also lenient: strip -solution
 out.push({...r,cands:c});if(c.length)found++}
console.log('with same-basename candidates',found,'of',m.length);
const tsv=out.map(r=>[r.file,r.id,r.field,r.path,r.cands.join('|')].join('\t')).join('\n');
fs.writeFileSync('missing-all.tsv',tsv);
const f=out.filter(r=>r.cands.length);
for(const r of f.slice(0,15))console.log(r.file.split('/').pop(),r.id,r.path,'=>',r.cands.slice(0,3));
const dirs={};for(const r of out){const d=r.file.split('/').pop();dirs[d]=(dirs[d]||0)+1}
console.log(Object.keys(dirs).length,'files');
