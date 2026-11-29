import fs from 'node:fs'; import cp from 'node:child_process'; import vm from 'node:vm';
const R='D:/AP-par/data-wt';
const all=cp.execSync('git ls-tree -r --name-only origin/main archive',{cwd:R,encoding:'utf8',maxBuffer:2**30}).split('\n');
const planFiles=all.filter(f=>/\.plan\.json$/.test(f));
const byStemQ={};for(const f of planFiles){const m=f.match(/([^/]+?)(?:_plans)?\/q(\d+)-(problem|solution)(?:\.[a-z]+)?\.plan\.json$/);if(m)(byStemQ[m[1]+'|'+(+m[2])+'|'+m[3]]??=[]).push(f);}
const show=f=>cp.execSync(`git show "origin/main:${f}"`,{cwd:R,encoding:'utf8',maxBuffer:2**28});
const banks={};const bank=f=>{if(!banks[f]){const c={window:{}};vm.createContext(c);vm.runInContext(show(f),c);banks[f]=c.window.questionBank;}return banks[f];};
const imgs=new Set(all.filter(f=>f.startsWith('archive/assets/images/')));
const rows=fs.readFileSync('mine.tsv','utf8').trim().split('\n').map(l=>l.split('\t'));
const out=[];
for(const r of rows){const [key,js,,sf,oi,orig,course]=r;const m=key.match(/^(.*)-q(\d+)-problem$/);const stem=m[1],n=+m[2];
 const q=bank(js).find(x=>x.id===n);const sq=q.sourceQid||n;
 const origF=orig?all.find(f=>f.endsWith('/'+orig+'.js')&&f.includes('/original/')):null;
 const oq=origF?bank(origF).find(x=>x.id===sq):null;
 const base=stem.replace(/_(유사\d*|유사[A-Z]|확인|심화)$/,'');
 const sibs=Object.keys(byStemQ).filter(k=>k.startsWith(base)&&k.endsWith('|'+n+'|problem')&&!k.startsWith(stem+'|'));
 const oplan=orig?(byStemQ[orig+'|'+sq+'|problem']||[]):[];
 out.push({key,js,course,origImg:oq?.image||'',origPlan:oplan,sibPlans:sibs.flatMap(k=>byStemQ[k]),solPlan:byStemQ[stem+'|'+n+'|solution']||[],content:q.content,answer:q.answer,origContent:oq?.content||''});}
fs.writeFileSync('mine-info.json',JSON.stringify(out,null,1));
const c={origPlan:0,sib:0,sol:0,none:0};for(const o of out){if(o.sibPlans.length)c.sib++;else if(o.origPlan.length)c.origPlan++;else if(o.solPlan.length)c.sol++;else c.none++;}console.log(c);
