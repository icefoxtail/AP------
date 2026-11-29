const fs=require('fs'),path=require('path');
const b=JSON.parse(fs.readFileSync('D:/AP-par/convert/b2/batch-001.json','utf8'));
for(const it of b){const stem=path.basename(it.file).replace(/\.js$/,'');const nn=String(it.id).padStart(2,'0');
 const d=`D:/AP-par/convert/plans/${stem}`;const pf=`${d}/q${nn}-${it.kind}.plan.json`;
 if(!fs.existsSync(pf)){console.log('MISSING',pf);continue;}
 JSON.parse(fs.readFileSync(pf,'utf8'));
 fs.writeFileSync(`${d}/q${nn}-${it.kind}.meta.json`,JSON.stringify({js:it.file,id:it.id,field:it.field,img:it.img,verdict:it.verdict,kind:it.kind},null,2)+'\n');
 console.log('OK',stem,nn,it.kind);}
