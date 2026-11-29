import fs from 'node:fs';import vm from 'node:vm';
import {texErrors,leftoverMath} from 'file:///D:/AP-svg-factory/labor/ds-gem/texcheck.mjs';
const root='D:/AP-par/data-wt/';
const paths=fs.readFileSync('D:/AP-par/out/texfix/paths.txt','utf8').split('\n').filter(Boolean);
const only=process.argv[2];
for(const p of paths){ if(only&&!p.includes(only))continue;
 const w={};vm.runInNewContext(fs.readFileSync(root+p,'utf8'),{window:w});
 const qb=w.questionBank||[];let n=0;
 for(const q of qb){for(const [nm,v] of [['content',q.content],['solution',q.solution],...(q.choices||[]).map((c,i)=>['c'+(i+1),c])]){
  const e=texErrors(v), l=leftoverMath(v); if(e.length||l){n++; if(only)console.log(q.id,nm,e.length?'ERR '+e[0]:'LEFT',JSON.stringify(v).slice(0,400));}}}
 console.log('##',p.split('/').pop(),n);
}
