const fs=require('fs');const dir='D:/AP-par/data-wt/archive/exams/types/high/h2/';
const stems=[...new Set(require('D:/AP-par/out/typebank-fig/todo.json').map(o=>o.stem))];
for(const s of stems){const w={};new Function('window',fs.readFileSync(dir+s+'.js','utf8'))(w);
 for(const q of w.questionBank){for(const [k,v] of Object.entries({content:q.content,solution:q.solution,choices:(q.choices||[]).join(' | ')})){
  if(typeof v!=='string')continue;const t=v.replace(/\\$/g,'');const n=(t.match(/\$/g)||[]).length;
  if(n%2)console.log('ODD$',s.slice(0,12),'q'+q.id,k);
  if(/\$\$/.test(t))console.log('$$',s.slice(0,12),'q'+q.id,k);
 }}}
