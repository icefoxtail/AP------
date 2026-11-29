import fs from 'node:fs';
const all=new Set(fs.readFileSync('allrepo.txt','utf8').split('\n').filter(Boolean));
const m=JSON.parse(fs.readFileSync('miss0.json'));
const still=[];let fixedRel=0;
const norm=p=>{const o=[];for(const s of p.split('/')){if(s==='..')o.pop();else if(s!=='.')o.push(s)}return o.join('/')};
for(const r of m){const dir=r.file.split('/').slice(0,-1).join('/');const base=r.file.split('/').pop().replace(/\.js$/,'');
 const cands=[norm(dir+'/'+r.path),'archive/assets/images/'+base+'/'+r.path.split('/').pop()];
 if(cands.some(c=>all.has(c))){fixedRel++;continue}
 still.push(r)}
console.log('resolved by relative',fixedRel,'still',still.length);
fs.writeFileSync('miss1.json',JSON.stringify(still));
const c={};for(const r of still){const k=r.file.split('/').slice(2,3)+'|'+r.path.split('/')[0]+'|'+r.path.split('.').pop();c[k]=(c[k]||0)+1}console.log(c);
