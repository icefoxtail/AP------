// scan typebank JS for questions with [그림: placeholder in content/solution lacking image/solutionImage
const fs=require('fs'),path=require('path');
const dir=process.argv[2]||'D:/AP-par/data-wt/archive/exams/types/high/h2';
const out=[];
for(const f of fs.readdirSync(dir)){ if(!f.endsWith('.js'))continue;
  const src=fs.readFileSync(path.join(dir,f),'utf8'); const w={}; new Function('window',src)(w);
  for(const q of w.questionBank||[]){
    const c=/\[그림[:：]/.test(q.content||''), s=/\[그림[:：]/.test(q.solution||'');
    if(c&&!q.image) out.push({stem:f.replace(/\.js$/,''),qid:q.id,kind:'problem'});
    if(s&&!q.solutionImage) out.push({stem:f.replace(/\.js$/,''),qid:q.id,kind:'solution'});
  }}
const by={};out.forEach(o=>{const k=o.stem.split('_')[0]+':'+o.kind;by[k]=(by[k]||0)+1});
console.log(JSON.stringify(by), new Set(out.map(o=>o.stem)).size);
fs.writeFileSync('D:/AP-par/out/typebank-fig/todo.json',JSON.stringify(out,null,0));
