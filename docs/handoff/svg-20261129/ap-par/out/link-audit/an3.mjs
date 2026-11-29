import fs from 'node:fs';
const m=JSON.parse(fs.readFileSync('miss0.json'));
const nt=m.filter(r=>!r.file.includes('/textbooks/'));
console.log(nt.length);
for(const r of nt)console.log(r.file.replace('archive/exams/',''),r.id,r.field,r.path);
