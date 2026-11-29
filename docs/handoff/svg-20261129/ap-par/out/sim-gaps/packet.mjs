import fs from 'node:fs'; import cp from 'node:child_process';
const a=JSON.parse(fs.readFileSync('mine-info.json','utf8'));const want=process.argv.slice(2);
for(const o of a){if(!want.includes(o.key))continue;const src=o.sibPlans[0]||o.solPlan[0];
 console.log('=====',o.key,'|',o.js);console.log('SIM:',o.content);console.log('ANS:',o.answer);console.log('ORIG:',o.origContent.slice(0,600));
 if(src){console.log('SRC',src);console.log(cp.execSync(`git show "origin/main:${src}"`,{cwd:'D:/AP-par/data-wt',encoding:'utf8'}));}}
