const fs=require('fs');
const [,, file, ids]=process.argv;
const src=fs.readFileSync(file,'utf8');
const s=src.indexOf('{'), e=src.lastIndexOf('}');
let o; try{o=JSON.parse(src.slice(s,e+1));}catch(err){console.log('PARSE FAIL',err.message);process.exit(1);}
const arr=o.questions||o.items||Object.values(o).find(v=>Array.isArray(v));
const want=ids.split(',').map(Number);
for(const q of arr){ if(want.includes(q.id)){ console.log('#'+q.id, 'field keys:', Object.keys(q).join(',')); console.log('Q:',q.question||q.content);  console.log('ANS:',q.answer); console.log('---'); } }
