const {execFileSync}=require('child_process');const fs=require('fs');const vm=require('vm');const path=require('path');
const WT='D:/AP-par/data-wt';
const ENG=/data-label-kind|data-owner=|data-fact-role|data-visual-provenance|data-composite/;
const rows=fs.readFileSync('D:/AP-par/out/revert/campaign-js.tsv','utf8').trim().split('\n').map(l=>l.split('\t'));
const byFile={};rows.forEach(([c,f])=>{(byFile[f]=byFile[f]||[]).push(c)});
function gitShow(rev,f){try{return execFileSync('git',['-C',WT,'show',rev+':'+f],{encoding:'utf8',maxBuffer:1<<28,stdio:['ignore','pipe','ignore']})}catch(e){return null}}
function parse(src){const w={};const ctx={window:w};vm.createContext(ctx);vm.runInContext(src,ctx,{timeout:20000});return w.questionBank||ctx.questionBank}
function imgs(s){return [...(s||'').matchAll(/<img\b[^>]*>/g)].map(m=>m[0])}
const order={};execFileSync('git',['-C',WT,'log','origin/main','--grep=Improve student diagrams for','--format=%h %ct']).toString().trim().split('\n').forEach(l=>{const[a,b]=l.split(' ');order[a]=+b});
const out=[];const files=Object.keys(byFile).filter(f=>fs.existsSync(path.join(WT,f)));
for(const f of files){
  const cs=byFile[f].sort((a,b)=>order[a]-order[b]);
  const c0=cs[0];
  let cur;try{cur=parse(fs.readFileSync(path.join(WT,f),"utf8"))}catch(e){cur=null}if(!Array.isArray(cur)){console.log("PARSEFAIL",f);continue}
  const oldSrc=gitShow(c0+'^',f);
  let old=null;try{old=oldSrc?parse(oldSrc):null}catch(e){console.log("OLDFAIL",f)}
  const oldById={};if(old)old.forEach(q=>oldById[q.id]=q);
  for(const q of cur){
    const o=oldById[q.id];
    for(const field of ['image','solutionImage']){
      const v=q[field];if(!v||!/\.svg$/i.test(v))continue;
      const p='archive/'+v;const fp=path.join(WT,p);
      let svg='';try{svg=fs.readFileSync(fp,'utf8')}catch(e){}
      const eng=ENG.test(svg);
      out.push({f,id:q.id,field,svg:v,exists:!!svg,eng,old:o?(o[field]===undefined?null:o[field]):'NOQ',oldSize:o?o[field+'Size']:undefined,curSize:q[field+'Size']});
    }
  }
}
fs.writeFileSync('D:/AP-par/out/revert/analysis.json',JSON.stringify(out,null,1));
const k={};out.forEach(r=>{const key=r.field+'|'+(r.eng?'eng':'non')+'|'+(r.old==='NOQ'?'NOQ':r.old===null?'oldnone':r.old===r.svg?'same':/\.(png|jpe?g)$/i.test(r.old)?'oldraster':/\.svg$/.test(r.old)?'oldsvg':'other');k[key]=(k[key]||0)+1});console.log(k,out.length,files.length);
