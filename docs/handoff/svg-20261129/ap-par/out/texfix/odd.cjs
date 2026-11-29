const fs=require('fs'),vm=require('vm');const root='D:/AP-par/data-wt/';
for(const p of fs.readFileSync('paths.txt','utf8').split('\n').filter(Boolean)){const w={};vm.runInNewContext(fs.readFileSync(root+p,'utf8'),{window:w});
for(const q of w.questionBank||[])for(const [n,v] of [['content',q.content],['solution',q.solution],...(q.choices||[]).map((c,i)=>['c'+(i+1),c])]){const s=String(v||'').replace(/\\$/g,'');const k=(s.match(/\$/g)||[]).length;if(k%2||/\x0b|\x08|\x0c|\x09/.test(s))console.log(p.split('/').pop(),q.id,n,k)}}
