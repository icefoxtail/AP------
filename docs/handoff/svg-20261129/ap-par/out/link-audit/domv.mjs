import fs from 'node:fs';import {execFileSync} from 'node:child_process';
const list=fs.readFileSync('D:/AP-par/out/link-audit/mv-list.txt','utf8').split('\n').filter(Boolean);
const CWD='D:/AP-par/link-audit-wt';
const dirs=new Set(list.map(p=>'archive/'+p.split('/').slice(0,-1).join('/')));
for(const d of dirs)fs.mkdirSync(CWD+'/'+d,{recursive:true});
for(const p of list){fs.renameSync(CWD+'/'+p,CWD+'/archive/'+p)}
console.log('moved',list.length);
