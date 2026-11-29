const fs=require('fs'),path=require('path');
function walk(d,o=[]){for(const e of fs.readdirSync(d,{withFileTypes:true})){const p=path.join(d,e.name);if(e.isDirectory())walk(p,o);else if(e.name.endsWith('-result.json'))o.push(p);}return o;}
const files=[...walk('D:/AP-par/out/gpt-backlog-a'),...walk('D:/AP-par/out/gpt-backlog-b')];
const rows=[];const seen=new Map();
for(const f of files){let r;try{r=JSON.parse(fs.readFileSync(f,'utf8'))}catch{continue}
 const st=fs.statSync(f).mtimeMs;const item=path.basename(f).replace(/-result\.json$/,'');
 const prev=seen.get(item);if(prev&&prev.t>st)continue;
 seen.set(item,{t:st,f,r});}
const out=['item\tcode\tlabelId\tkind\ttext\tunplaced/total\tplanKind\tfile'];
const cnt={};
for(const [item,{f,r}] of seen){if(r.code!=='LAYOUT_INVENTORY_INCOMPLETE'&&r.status!=='LAYOUT_INVENTORY_INCOMPLETE')continue;
 const be=r.bestEffort||{};const deg=(be.degrees||[])[0]||{};const un=deg.unplaced||[];
 let planKind='';const pk=path.join(path.dirname(path.dirname(f)),'pk',item,'plan.json');
 try{const p=JSON.parse(fs.readFileSync(pk,'utf8'));planKind=p.graphPlan?'graph':p.mathPlan?(p.mathPlan.realization?.recipeId||'math'):'other';}catch{}
 if(!un.length)out.push([item,r.code,'?','?','',`${deg.unplacedCount||0}/${deg.labelCount||0}`,planKind,f].join('\t'));
 for(const u of un){out.push([item,r.code,u.id,u.kind||'',(u.text||'').replace(/\s+/g,' '),`${deg.unplacedCount}/${be.labelCount??deg.labelCount}`,planKind,f].join('\t'));cnt[u.kind||'?']=(cnt[u.kind||'?']||0)+1;}}
fs.writeFileSync('D:/AP-par/out/eng-label/raw-unplaced.tsv',out.join('\n'));
console.log(seen.size,out.length-1,cnt);
