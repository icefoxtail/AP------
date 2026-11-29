const fs=require('fs');const w={};global.window=w;eval(fs.readFileSync(process.argv[2],'utf8'));
const s=[],d=[];for(const q of w.questionBank){if(q.solution.length<=25)s.push(q.id);if(/dot/.test(q.answer+q.solution))d.push(q.id)}
console.log('short',s.join(','));console.log('dot',d.join(','));
