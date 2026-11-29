// 렌더 대상 선정: census PLAN_ONLY_NO_ASSET 에서 제외 규칙을 빼고 items-<kind>.json 을 만든다.
import fs from 'node:fs'; import {execFileSync} from 'node:child_process';
const W='D:/AP-par/farm-wt';
const census=JSON.parse(fs.readFileSync('D:/AP-svg-factory/survey/plan-census.json','utf8')).filter(r=>r.st==='PLAN_ONLY_NO_ASSET');
const ledger=new Set();
for(const f of ['SVG_BACKLOG_ENGINE_FOLLOWUP_CURRENT.md','SVG_REPAIR_B107_HANDOFF_CURRENT.md','SVG_REPAIR_C_CINDY_HANDOFF_CURRENT.md','SVG_REPAIR_D_OTHER_HANDOFF_CURRENT.md','SVG_REPAIR_E_OTHER_HANDOFF_CURRENT.md']){
  const t=fs.readFileSync(`${W}/docs/operations/${f}`,'utf8'); for(const m of t.matchAll(/archive\/[^\s`"')|]+\.plan\.json/g)) ledger.add(m[0]); }
const jo=new Set(fs.readFileSync('D:/AP-svg-factory/survey/br-judgment-out-20261119.txt','utf8').split('\n').map(s=>s.trim()).filter(Boolean));
const texbad=new Set(fs.readFileSync('D:/AP-par/out/typebank-fig/texbad-all.tsv','utf8').split('\n').filter(Boolean).map(l=>l.split('\t')[0]));
const items=[],skip={ledger:0,jo:0,unsupported:0,exempt:0,missing:0};
for(const r of census){
  const stem=r.js.split('/').pop().replace(/\.js$/,'');
  if(ledger.has(r.plan)){skip.ledger++;continue}
  
  const pf=`${W}/${r.plan}`; if(!fs.existsSync(pf)){skip.missing++;continue}
  let plan; try{plan=JSON.parse(fs.readFileSync(pf,'utf8'))}catch{skip.missing++;continue}
  if(plan.status==='UNSUPPORTED'){skip.unsupported++;continue}
  if(plan.status==='EXEMPT'){skip.exempt++;continue}
  const base=r.plan.split('/').pop().replace(/\.plan\.json$/,'');
  items.push({key:`${stem}__${base}`,stem,base,plan:r.plan,js:r.js,q:r.q,kind:r.kind,tex:texbad.has(stem),cap:plan.capability||''});
}
fs.writeFileSync('items-all.json',JSON.stringify(items));
console.log(skip,items.length,'sol',items.filter(i=>i.kind==='solution').length,'prob',items.filter(i=>i.kind==='problem').length,'texbad',items.filter(i=>i.tex).length);
