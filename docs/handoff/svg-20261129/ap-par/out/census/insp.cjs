const r=require('./raw.json');
const e=r.items.filter(i=>i.reason.startsWith('발문'));
const byf={};for(const i of e){byf[i.js]=(byf[i.js]||0)+1}
console.log(Object.entries(byf).sort((a,b)=>b[1]-a[1]).slice(0,8), Object.keys(byf).length);
console.log(r.parseFail.length, r.parseFail.slice(10,36));
