import fs from 'node:fs'; import cp from 'node:child_process';
const a=JSON.parse(fs.readFileSync('mine-info.json','utf8'));const want=process.argv.slice(2);
for(const o of a){if(!want.includes(o.key))continue;const src=o.sibPlans[0]||o.solPlan[0];
 console.log('=====',o.key);console.log('SIM:',o.content.slice(0,700));console.log('ANS:',o.answer);console.log('ORIG:',o.origContent.slice(0,400));
 if(src){const p=JSON.parse(cp.execSync(`git show "origin/main:${src}"`,{cwd:'D:/AP-par/data-wt',encoding:'utf8'}));for(const k of ['engineEvidence','assetPath','newVisualInformation','sourceConditions'])delete p[k];console.log('SRC',src);console.log(JSON.stringify(p).slice(0,3500));}}
