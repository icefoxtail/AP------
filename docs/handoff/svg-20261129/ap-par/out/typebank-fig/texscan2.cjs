// find questions whose TeX commands sit outside $...$ (raw TeX shown to students; Archive typeset fails)
const fs=require('fs');const dir='D:/AP-par/data-wt/archive/exams/types/high/h2/';
const all=process.argv[2]==='all';
const stems=all?fs.readdirSync(dir).filter(f=>f.endsWith('.js')).map(f=>f.slice(0,-3)):[...new Set(require('D:/AP-par/out/typebank-fig/todo.json').map(o=>o.stem))];
const bad=[];
const RX=/\\(frac|mathrm|overline|angle|times|sqrt|left|cdot|vec|overrightarrow|pi|theta|lim|sum|int)\b/;
for(const s of stems){const w={};new Function('window',fs.readFileSync(dir+s+'.js','utf8'))(w);let qs=[];
 for(const q of w.questionBank){let hit=0;for(const v of [q.content,q.solution,...(q.choices||[])]){ if(typeof v!=='string')continue;
  const outside=v.replace(/\\\$/g,'').replace(/\$\$[\s\S]*?\$\$/g,'').replace(/\$[^$]*\$/g,'').replace(/\[그림[^\]]*\]/g,'');
  if(RX.test(outside))hit=1;}
  if(hit)qs.push(q.id)}
 if(qs.length)bad.push(s+'\t'+qs.join(','));}
console.log(bad.length);console.log(bad.join('\n'));
