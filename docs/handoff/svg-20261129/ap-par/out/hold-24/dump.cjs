const fs=require('fs');const vm=require('vm');
for(const f of process.argv.slice(2)){const s=fs.readFileSync(f,'utf8');const w={};vm.runInNewContext(s,{window:w});
for(const q of w.questionBank){console.log('=== id',q.id,q.answer);console.log('C:',q.content);console.log('CH:',JSON.stringify(q.choices));console.log('S:',q.solution);}}
