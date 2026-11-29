const fs=require('fs'),vm=require('vm');
for(const f of process.argv.slice(2)){
  let raw=fs.readFileSync(f,'utf8');const w={};vm.runInNewContext(raw,{window:w});
  for(const q of w.questionBank){
    const nc=q.content.replace(/\s*\[그림:[^\]]*\]/g,'');
    if(nc!==q.content){
      if(!q.image) throw new Error('no image '+f+' '+q.id);
      const a=JSON.stringify(q.content),b=JSON.stringify(nc);
      const n=raw.split(a).length-1; if(n!==1) throw new Error('match '+n+' '+f+' '+q.id);
      raw=raw.replace(a,()=>b); console.log('fixed',f.split('/').pop().slice(0,6),q.id);
    }
  }
  fs.writeFileSync(f,raw);
}
