const fs=require('fs');
const [,,p,id]=process.argv;
const w={};new Function('window',fs.readFileSync(p,'utf8'))(w);
const q=w.questionBank.find(x=>String(x.id)===id);
for(const k of Object.keys(q)){if(['tags','standardUnit','standardUnitKey','standardUnitOrder','originalCategory','category','standardCourse','layoutTag','wide'].includes(k))continue;console.log('['+k+']',typeof q[k]==='string'?q[k]:JSON.stringify(q[k]))}
