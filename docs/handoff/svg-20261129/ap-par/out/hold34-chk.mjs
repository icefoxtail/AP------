import fs from 'fs';
const B=String.fromCharCode(92);
for (const f of fs.readdirSync('.').filter(x=>x.startsWith('hold-34-'))) {
 const t=fs.readFileSync(f,'utf8');
 t.split('\n').forEach((l,i)=>{ const s=l.replace(/\$\$[\s\S]*?\$\$/g,'').replace(/\$[^$]*\$/g,'');
  if(new RegExp(B+B+B+B+'(frac|int|sum|lim|sqrt|pi|cdot|le|ge|times|left|right|infty|sin|cos|ln)').test(s)) console.log(f.slice(8,20),i+1,s.slice(0,160)); });
}
