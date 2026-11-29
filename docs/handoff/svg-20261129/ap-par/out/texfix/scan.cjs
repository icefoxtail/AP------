const fs=require('fs');const vm=require('vm');
const root='D:/AP-par/data-wt/';
const paths=fs.readFileSync('D:/AP-par/out/texfix/paths.txt','utf8').split('\n').filter(Boolean);
const only=process.argv[2];
function strip(t){return String(t||'').replace(/\$\$[\s\S]+?\$\$|\$[^$]+?\$/g,' ');}
function bad(t){const r=strip(t);return /\[a-zA-Z]+|[\^_]\{|\$/.test(r);}
for(const p of paths){ if(only&&!p.includes(only))continue;
 const w={};vm.runInNewContext(fs.readFileSync(root+p,'utf8'),{window:w});
 const qb=w.questionBank||[];const out=[];
 for(const q of qb){for(const [n,v] of [['content',q.content],['solution',q.solution],...(q.choices||[]).map((c,i)=>['c'+(i+1),c])]){if(bad(v))out.push([q.id,n,strip(v).replace(/\s+/g,' ').slice(0,200)]);}}
 console.log('##',p.split('/').pop(),qb.length,out.length);
 if(only||process.argv[3])for(const o of out)console.log(o.join(' | '));
}
