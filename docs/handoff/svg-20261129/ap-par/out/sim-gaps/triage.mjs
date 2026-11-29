import fs from 'node:fs';
const a=JSON.parse(fs.readFileSync('mine-info.json','utf8'));
for(const o of a){const src=o.sibPlans[0]||o.solPlan[0]||'';console.log([o.key,o.course,o.origImg?'OI':'',src.replace(/^.*\//,'').slice(0,60)?(o.sibPlans.length?'SIB':'SOL'):'NONE',o.content.replace(/\s+/g,' ').slice(0,150)].join(' | '));}
