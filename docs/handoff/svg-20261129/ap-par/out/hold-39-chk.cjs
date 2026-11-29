const fs=require('fs');const w={};global.window=w;eval(fs.readFileSync(process.argv[2],'utf8'));
let n=0;for(const q of w.questionBank){const t=q.answer+'\n'+q.solution;const re=/dot/g;let m;while((m=re.exec(t))){if(t[m.index-1]!==String.fromCharCode(92)){n++;console.log('DOT',q.id,JSON.stringify(t.slice(Math.max(0,m.index-6),m.index+6)))}}}
console.log('plain dot',n,w.questionBank.length)
