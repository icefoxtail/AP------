const fs=require('fs');
const [,, file, ids]=process.argv;
const src=fs.readFileSync(file,'utf8');
const s=src.indexOf('{');
let o=null;
for(let e=src.length; e>s; e--){ if(src[e-1]!=='}') continue; try{o=JSON.parse(src.slice(s,e));break;}catch(_){} }
if(!o){console.log('PARSE FAIL');process.exit(1);}
const want=ids.split(',').map(Number); const seen=new Set();
(function walk(n){ if(!n||typeof n!=='object')return; if(!Array.isArray(n)&&want.includes(n.id)&&(n.question||n.content)&&!seen.has(n.id)){seen.add(n.id);
 console.log('#'+n.id,'Q:',(n.question||n.content).replace(/<img[^>]*alt="([^"]*)"[^>]*>/g,'[IMG: $1]')); console.log('ANS:',n.answer); console.log('---');}
 for(const v of Object.values(n)) walk(v); })(o);
