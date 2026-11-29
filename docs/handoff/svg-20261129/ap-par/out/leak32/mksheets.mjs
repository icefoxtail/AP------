import fs from 'node:fs';import {execFileSync} from 'node:child_process';
const [round,...idx]=process.argv.slice(2);const keys=require_keys();
function require_keys(){return JSON.parse(fs.readFileSync('keys.json','utf8')).map(k=>k.key)}
const cells=idx.map(Number).filter(i=>fs.existsSync(`r${round}/out/${keys[i]}-solution.svg`)).map(i=>`#${i} ${keys[i].slice(0,18)}=r${round}/out/${keys[i]}-solution.svg`);
for(let n=0;n<cells.length;n+=9){const f=`sh/r${round}-${n/9}.png`;execFileSync('node',['sheet.mjs',f,...cells.slice(n,n+9)]);console.log(f,cells.slice(n,n+9).map(c=>c.split(' ')[0]).join(' '))}
