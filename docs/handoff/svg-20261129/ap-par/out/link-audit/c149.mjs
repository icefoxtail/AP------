import fs from 'node:fs';import vm from 'node:vm';
const R='D:/AP-par/link-audit-wt/';const e=JSON.parse(fs.readFileSync('D:/AP-par/out/link-audit/census149.json'));
const out=[];
for(const r of e){const jt=fs.readFileSync(R+r.js,'utf8');let bank;try{const c={window:{}};vm.createContext(c);vm.runInContext(jt,c);bank=c.window.questionBank||c.window.QUESTION_BANK||c.questionBank}catch{}
 const q=bank&&bank.find(x=>x.id===r.q||String(x.id)===String(r.q));
 const field=r.kind==='solution'?'solutionImage':'image';
 const cur=q?q[field]:undefined;const ex=fs.existsSync(R+r.asset);
 let eng='',sz=0;if(ex){const s=fs.readFileSync(R+r.asset,'utf8');sz=s.length;eng=/data-label-kind|data-ap-|data-engine/.test(s)?'engine':(/Malgun/.test(s)?'malgun':'other')}
 out.push({...r,field,cur:cur===undefined?'(noq)':cur||'(empty)',ex,eng,sz})}
fs.writeFileSync('D:/AP-par/out/link-audit/c149.json',JSON.stringify(out));
const c={};for(const o of out){const k=o.ex+'|'+o.eng+'|'+(o.cur==='(empty)'?'empty':o.cur==='(noq)'?'noq':o.cur===o.asset.replace(/^archive\//,'')?'same':'diff');c[k]=(c[k]||0)+1}console.log(c);
