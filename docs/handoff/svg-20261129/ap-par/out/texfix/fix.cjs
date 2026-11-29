const fs=require('fs');const B='\\';
let f=fs.readdirSync('.').find(x=>x.startsWith('기하_090_'));let s=fs.readFileSync(f,'utf8');
let a=B+'vec{a} + 3'+B+'vec{b}"';console.log(s.includes(a));
s=s.replace(a,B+'vec{a} + 3'+B+'vec{b}$"');fs.writeFileSync(f,s);
f=fs.readdirSync('.').find(x=>x.startsWith('기하_148_'));s=fs.readFileSync(f,'utf8');
a='(가) }}'+B.slice(0,1)+'n그러므로';console.log(s.includes(a));
s=s.replace(a,'(가) }}$'+B.slice(0,1)+'n그러므로');fs.writeFileSync(f,s);
