const fs=require('fs');const f=process.argv[2];
const w={};global.window=w;eval(fs.readFileSync(f,'utf8'));
for(const q of w.questionBank){console.log(`#${q.id} ${JSON.stringify(q.content.replace(/^\[[^\]]*\]\s*/,'').slice(0,0)+q.content)} | CH:${JSON.stringify(q.choices)} | A:${q.answer} | S:${q.solution}\n`)}
