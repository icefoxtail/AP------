import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync('img-inventory.json'));
const miss=d.rows.filter(r=>r.path&&!r.exists);
const pre={};for(const r of miss){const k=r.path.split('/').slice(0,3).join('/');pre[k]=(pre[k]||0)+1}
console.log(Object.entries(pre).sort((a,b)=>b[1]-a[1]).slice(0,15));
console.log(miss.slice(0,5));
const ext={};for(const r of miss){const e=r.path.split('.').pop();ext[e]=(ext[e]||0)+1}console.log(ext);
