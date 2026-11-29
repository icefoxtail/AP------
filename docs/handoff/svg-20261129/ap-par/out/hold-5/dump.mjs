import fs from 'fs';
const [,,f,...ids]=process.argv;
const s=fs.readFileSync(f,'utf8');
const w={};new Function('window',s)(w);
const bank=w.questionBank;
for(const q of bank){ if(ids.length&&!ids.includes(String(q.id)))continue;
 console.log('=== Q'+q.id, 'ans',q.answer,'img',q.image||'', 'sol',q.solutionStatus||'', 'diff',q.difficultyBucket);
 console.log('Q:',q.question||q.content); console.log('C:',JSON.stringify(q.choices)); console.log('S:',q.solution);}
