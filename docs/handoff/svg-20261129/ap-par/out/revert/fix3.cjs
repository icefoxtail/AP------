const fs=require('fs'),vm=require('vm'),assert=require('assert');const WT='D:/AP-par/data-wt/';
const bank=s=>{const w={};vm.runInNewContext(s,{window:w});return w.questionBank||w.examData.questions};
const esc=s=>JSON.stringify(s).slice(1,-1);
// 승평: compact JSON, field entries
{const plan=require('./plan.json').filter(x=>/24_승평중_1학기_기말/.test(x.f));const f=plan[0].f;let s=fs.readFileSync(WT+f,'utf8');const b0=bank(s);
 for(const x of plan.filter(x=>x.kind==='field')){
  s=s.replace('"'+x.field+'":"'+esc(x.cur)+'"','"'+x.field+'":"'+esc(x.old)+'"');
  const re=new RegExp(',?"'+x.sizeKey+'":"[^"]*"');
  if(x.oldSize===undefined){ const i=s.indexOf('"'+x.field+'":"'+esc(x.old)+'"');const seg=s.slice(i);const m=seg.match(re);if(m&&m.index<4000){s=s.slice(0,i)+seg.replace(re,'')}} }
 const b1=bank(s);const exp=JSON.parse(JSON.stringify(b0));for(const x of plan.filter(x=>x.kind==='field')){const q=exp.find(q=>q.id===x.id);q[x.field]=x.old;if(x.oldSize===undefined)delete q[x.sizeKey]}
 const tp=plan.filter(x=>x.kind==='tag');console.log('승평 tag entries',tp.length);
 assert.deepStrictEqual(JSON.parse(JSON.stringify(b1)),exp);fs.writeFileSync(WT+f,s);console.log('승평 ok')}
