const fs=require('fs'),vm=require('vm');
for(const f of process.argv.slice(2)){const w={};vm.runInNewContext(fs.readFileSync(f,'utf8'),{window:w});
for(const q of w.questionBank){for(const t of [q.content,q.solution,...q.choices]){const o=t.split('$').filter((_,i)=>i%2==0).join('');
 if(t.split('$').length%2==0)console.log('ODD $',q.id);
 if(o.includes(String.fromCharCode(92))||/[A-Za-z]\^|_\d/.test(o))console.log('LEFT',q.id,o.slice(0,120));}}}
