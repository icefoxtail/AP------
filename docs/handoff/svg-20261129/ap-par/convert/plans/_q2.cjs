const fs=require('fs');
const [,, file, ids]=process.argv;
const src=fs.readFileSync(file,'utf8');
const s=src.indexOf('{');
let o=null;
for(let e=src.length; e>s; e--){ if(src[e-1]!=='}') continue; try{o=JSON.parse(src.slice(s,e));break;}catch(_){} }
if(!o){console.log('PARSE FAIL');process.exit(1);}
const arr=o.questions||o.items||Object.values(o).find(v=>Array.isArray(v));
const want=ids.split(',').map(Number);
for(const q of arr){ if(want.includes(q.id)){ console.log('#'+q.id,'Q:',(q.question||q.content).replace(/<img[^>]*alt="([^"]*)"[^>]*>/g,'[IMG: $1]')); console.log('ANS:',q.answer); console.log('---'); } }
