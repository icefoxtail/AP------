// render-only copy of an exam JS (same idea as D:/AP-svg-factory/labor/ds-gem/sanitize.mjs):
// solution text is flattened (no $ / backslashes); content and choices are flattened only when TeX sits outside $...$.
// The original exam file is never changed. usage: node sanitize.cjs <stem>  -> prints repo-relative path of the copy
const fs=require('fs');
const W='D:/AP-par/data-wt',rel='archive/exams/types/high/h2/'+process.argv[2]+'.js';
const dst='archive/exams/_typebank-fig-render/types/high/h2/'+process.argv[2]+'.js';
const w={};new Function('window',fs.readFileSync(W+'/'+rel,'utf8'))(w);
const BS=String.fromCharCode(92);
const RX=new RegExp(BS+BS+'[A-Za-z]+');
const flat=v=>String(v??'').split('$').join(' ').split(BS).join(' ').replace(/[{}&^_]/g,' ').replace(/\s+/g,' ').trim();
const bad=v=>{if(typeof v!=='string')return false;const o=v.split(BS+'$').join('').replace(/\$\$[\s\S]*?\$\$/g,'').replace(/\$[^$]*\$/g,'');return RX.test(o)||o.includes('$');};
const bank=w.questionBank.map(q0=>{const q=JSON.parse(JSON.stringify(q0));
  if(typeof q.solution==='string')q.solution=flat(q.solution);
  if(bad(q.content))q.content=flat(q.content);
  if(Array.isArray(q.choices))q.choices=q.choices.map(c=>bad(c)?flat(c):c);
  return q;});
fs.mkdirSync(W+'/'+dst.replace(/\/[^/]*$/,''),{recursive:true});
fs.writeFileSync(W+'/'+dst,'window.examTitle = '+JSON.stringify(w.examTitle)+';\n\nwindow.questionBank = '+JSON.stringify(bank,null,2)+';\n');
console.log(dst);
