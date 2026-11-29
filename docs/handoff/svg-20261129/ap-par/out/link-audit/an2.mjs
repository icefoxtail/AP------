import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync('img-inventory.json'));
const miss=d.rows.filter(r=>r.path&&!r.exists&&!r.path.startsWith('data:')&&!r.file.includes('test-fixtures'));
console.log(miss.length);
const c={};for(const r of miss){const k=(r.file.split('/').slice(2,4).join('/'))+' '+r.path.split('/').slice(0,2).join('/')+' '+r.path.split('.').pop();c[k]=(c[k]||0)+1}
console.log(Object.entries(c).sort((a,b)=>b[1]-a[1]).slice(0,30));
fs.writeFileSync('miss0.json',JSON.stringify(miss));
