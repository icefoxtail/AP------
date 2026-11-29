const fs=require('fs');const vm=require('vm');
const BS=String.fromCharCode(92);
const TRIG=new RegExp('['+BS+BS+'^_=+]|[A-Za-z]');
function wrapLine(l){
  l=l.split(BS+'.PF').join(BS+'mathrm{PF}');
  const parts=l.split(/(\$[^$]*\$)/);
  return parts.map((p,i)=>{ if(i%2) return p;
    return p.replace(/[\x20-\x7E]+/g,(run)=>{
      if(!TRIG.test(run)) return run;
      const m=run.match(/^(\s*)([\s\S]*?)([\s.,]*)$/);
      let core=m[2]; if(!core) return run;
      let pre='',post='';
      while(core[0]===')'){pre+=core[0];core=core.slice(1);}
      while(core.endsWith('(')){post='('+post;core=core.slice(0,-1);}
      if(!core||!TRIG.test(core)) return run;
      return m[1]+pre+'$'+core+'$'+post+m[3];
    });
  }).join('');
}
function wrapText(t){return t.split('\n').map(wrapLine).join('\n');}
for(const f of process.argv.slice(2)){
  let raw=fs.readFileSync(f,'utf8');const w={};vm.runInNewContext(raw,{window:w});
  for(const q of w.questionBank){
    const nc=wrapText(q.content.replace(/\s*\[그림:[^\]]*\]/g,''));
    const ns=wrapText(q.solution);
    const nch=q.choices.map(c=>c.includes(BS)&&!c.includes('$')?'$'+c+'$':c);
    for(const [o,n] of [[q.content,nc],[q.solution,ns]]){ if(o!==n){const a=JSON.stringify(o),b=JSON.stringify(n);if(!raw.includes(a))throw new Error('nomatch '+q.id);raw=raw.replace(a,()=>b);} }
    q.choices.forEach((c,i)=>{if(c!==nch[i]){const a=JSON.stringify(c),b=JSON.stringify(nch[i]);raw=raw.replace(a,()=>b);}});
  }
  fs.writeFileSync(f,raw);
}
