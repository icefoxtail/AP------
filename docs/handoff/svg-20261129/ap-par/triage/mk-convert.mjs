import fs from 'node:fs';
const res=[]; for(const f of fs.readdirSync('.').filter(f=>/^result-\d+\.json$/.test(f))){ try{res.push(...JSON.parse(fs.readFileSync(f,'utf8')))}catch(e){console.error('bad',f)} }
const c={};res.forEach(r=>c[r.verdict]=(c[r.verdict]||0)+1);console.log('verdicts',c,'rows',res.length);
const census=JSON.parse(fs.readFileSync('D:/AP-svg-factory/survey/plan-census.json','utf8'));
const planOf={};census.filter(x=>x.st==='HAS_RASTER').forEach(x=>planOf[x.js+'|'+x.q+'|'+x.kind]=x.plan);
const pick=res.filter(r=>(r.verdict==="DAMAGED"||r.verdict==="CONVERT")&&!r.file.includes("test-fixtures"));
const seen=new Set(); const items=[];
for(const r of pick){const kind=/solution/i.test(r.field)?'solution':'problem'; const k=r.file+'|'+r.id+'|'+kind; if(seen.has(k))continue; seen.add(k); items.push({...r,kind,existingPlan:planOf[k]||''})}
items.sort((a,b)=>(a.verdict==='DAMAGED'?0:1)-(b.verdict==='DAMAGED'?0:1)||a.file.localeCompare(b.file)||String(a.id).localeCompare(String(b.id),undefined,{numeric:true}));
fs.mkdirSync('D:/AP-par/convert',{recursive:true});
const B=20,bs=[];let cur=[],last=null;for(const it of items){if(cur.length>=B&&it.file!==last){bs.push(cur);cur=[]}cur.push(it);last=it.file} if(cur.length)bs.push(cur);
bs.forEach((b,i)=>fs.writeFileSync(`D:/AP-par/convert/batch-${String(i).padStart(3,'0')}.json`,JSON.stringify(b,null,1)));
const tb=res.filter(r=>r.verdict==='TABLE'); fs.writeFileSync('D:/AP-par/convert/tables.json',JSON.stringify(tb,null,1));
const mm=res.filter(r=>r.verdict==='MISMATCH'); fs.writeFileSync('D:/AP-par/convert/mismatch.json',JSON.stringify(mm,null,1));
console.log('convert items',items.length,'DAMAGED',items.filter(x=>x.verdict==='DAMAGED').length,'withPlan',items.filter(x=>x.existingPlan).length,'batches',bs.length,'problem',items.filter(x=>x.kind==='problem').length,'tables',tb.length,'mismatch',mm.length);
const byLvl={};items.forEach(x=>{const k=x.file.split('/').slice(2,5).join('/');byLvl[k]=(byLvl[k]||0)+1});console.log(byLvl);
