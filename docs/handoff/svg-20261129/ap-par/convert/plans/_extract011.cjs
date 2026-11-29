const fs=require('fs');
const batch=JSON.parse(fs.readFileSync('/d/AP-par/convert/batch-011.json','utf8'));
const cache={};
for(const it of batch){
  const f='/d/AP-par/data-wt/'+it.file;
  const src=cache[f]||(cache[f]=fs.readFileSync(f,'utf8'));
  const re=new RegExp('"id":\s*'+it.id+',\s*\n');
  let out=[];
  let m; const r=new RegExp('"id":\s*'+it.id+',','g');
  while((m=r.exec(src))){
    const seg=src.slice(m.index,m.index+6000);
    if(/"question"/.test(seg.slice(0,3000))){
      const q=(seg.match(/"question":\s*"((?:[^"\]|\.)*)"/)||[])[1]||'';
      const s=(seg.match(/"solution":\s*"((?:[^"\]|\.)*)"/)||[])[1]||'';
      const c=(seg.match(/"choices":\s*\[([\s\S]*?)\]/)||[])[1]||'';
      out.push({q:q.replace(/\\"/g,'"').replace(/\n/g,' ').slice(0,1200),c:c.replace(/\s+/g,' ').slice(0,400),s:s.replace(/\\"/g,'"').replace(/\n/g,' ').slice(0,1500)});
      break;
    }
  }
  console.log('=== '+it.file.split('/').pop()+' q'+it.id+' '+it.kind+' '+it.img.split('/').pop());
  console.log(JSON.stringify(out[0]||'NOT FOUND'));
}
