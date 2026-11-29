import fs from 'node:fs';
const T=String.fromCharCode(9),N=String.fromCharCode(10);
const rows=fs.readFileSync('D:/AP-svg-factory/factory/pub-sim/HOLD.tsv','utf8').split(N).slice(1).filter(Boolean).map(l=>{const i=l.indexOf(T);return [l.slice(0,i),l.slice(i+1)]});
const leak=rows.filter(([k,r])=>/정답 노출|정답과 반대|AUTO.*(정답|leak|LEAK)/.test(r));
const led=JSON.parse(fs.readFileSync('D:/AP-svg-factory/factory/repair-gem/fixloop-ledger.json','utf8'));
const items=new Map(JSON.parse(fs.readFileSync('D:/AP-svg-factory/labor/ds-gem-fl/queue/C-ordered.json','utf8')).map(i=>[i.key,i]));
const sel=JSON.parse(fs.readFileSync('D:/AP-svg-factory/factory/pub-sim/sel-auto.json','utf8')).passed||{};
const out=[];
for(const [k,r] of leak){
 const L=led[k]||{}; const it=items.get(k)||{};
 const cand=[`D:/AP-svg-factory/labor/ds-gem-fl/plans/_prev/${k}.json`,`D:/AP-svg-factory/labor/ds-gem-fl/plans/${k}.json`,`D:/AP-svg-factory/labor/ds-gem-fix/plans/${k}.json`,`D:/AP-svg-factory/labor/ds-gem/plans/${k}.json`,`D:/AP-svg-factory/labor/ds/plans/${k}.json`,`D:/AP-svg-factory/labor/ds-b/plans/${k}.json`];
 const plan=cand.filter(f=>fs.existsSync(f));
 out.push({key:k,exam:it.exam,ordinal:it.ordinal,kind:it.kind,oldSvg:L.lastSvg||L.oldSvg||sel[k],plans:plan});
}
fs.writeFileSync('keys.json',JSON.stringify(out,null,1));
console.log(out.length, out.filter(o=>!o.exam).length,'noexam', out.filter(o=>!o.plans.length).length,'noplan');
for(const o of out)console.log(o.key.slice(0,30),o.ordinal,o.kind,o.plans.length,(o.oldSvg||'').slice(-60));
