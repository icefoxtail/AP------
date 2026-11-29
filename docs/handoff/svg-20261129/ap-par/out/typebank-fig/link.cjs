// link problem SVGs into exam JS: add image/imageAlt/imageCaption/imageSize after the last field of the question object.
// usage: node link.cjs <rows.json> <pathlist-out>   (works in D:/AP-par/data-wt; copies svg + plan)
const fs=require('fs'),path=require('path');
const W='D:/AP-par/data-wt',PL='D:/AP-par/out/typebank-fig/plans/';
const rows=JSON.parse(fs.readFileSync(process.argv[2],'utf8'));const list=new Set();
const bankOf=t=>{const w={};new Function('window',t)(w);return w.questionBank;};
const byStem={};for(const r of rows)(byStem[r.stem]=byStem[r.stem]||[]).push(r);
for(const [stem,rs] of Object.entries(byStem)){
  const js='archive/exams/types/high/h2/'+stem+'.js';let t=fs.readFileSync(W+'/'+js,'utf8');const before=bankOf(t);
  for(const r of rs){const q=before.find(x=>x.id===r.qid);if(q.image){console.log('SKIP has image',stem,r.qid);continue;}
    const plan=JSON.parse(fs.readFileSync(PL+stem+'/q'+String(r.qid).padStart(2,'0')+'-problem.plan.json','utf8'));
    const asset='assets/images/'+stem+'/q'+r.qid+'-problem.svg';
    fs.mkdirSync(W+'/archive/'+path.dirname(asset),{recursive:true});fs.copyFileSync(r.svg,W+'/archive/'+asset);list.add('archive/'+asset);
    const pdst='archive/tools/geometry-equation/production/plans/'+stem+'/q'+String(r.qid).padStart(2,'0')+'-problem.plan.json';
    fs.mkdirSync(W+'/'+path.dirname(pdst),{recursive:true});fs.copyFileSync(PL+stem+'/q'+String(r.qid).padStart(2,'0')+'-problem.plan.json',W+'/'+pdst);list.add(pdst);
    // locate the question object: '"id": N,' then match braces
    const re=new RegExp('\\{\\s*"id":\\s*'+r.qid+',');const m=re.exec(t);if(!m)throw Error('no q'+r.qid);
    let i=m.index,depth=0,inStr=false;for(;i<t.length;i++){const c=t[i];if(inStr){if(c==='\\')i++;else if(c==='"')inStr=false;continue;}
      if(c==='"')inStr=true;else if(c==='{'||c==='[')depth++;else if(c==='}'||c===']'){depth--;if(depth===0)break;}}
    let j=i-1;while(/\s/.test(t[j]))j--;
    const alt=plan.accessibilityDescription||plan.caption;
    const add=',\n    "image": '+JSON.stringify(asset)+',\n    "imageAlt": '+JSON.stringify(alt)+',\n    "imageCaption": '+JSON.stringify(plan.caption)+',\n    "imageSize": "full"';
    t=t.slice(0,j+1)+add+t.slice(j+1);}
  const after=bankOf(t);
  if(after.length!==before.length)throw Error('length');
  after.forEach((q,k)=>{const b=before[k];for(const key of new Set([...Object.keys(q),...Object.keys(b)])){if(['image','imageAlt','imageCaption','imageSize'].includes(key))continue;if(JSON.stringify(q[key])!==JSON.stringify(b[key]))throw Error('changed '+stem+' q'+q.id+' '+key);}});
  fs.writeFileSync(W+'/'+js,t);list.add(js);console.log('OK',stem,rs.length);}
fs.writeFileSync(process.argv[3],[...list].join('\n')+'\n');
