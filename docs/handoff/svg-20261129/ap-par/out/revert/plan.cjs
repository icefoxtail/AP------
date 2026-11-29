const {execFileSync}=require('child_process');const fs=require('fs');const vm=require('vm');const path=require('path');
const WT='D:/AP-par/data-wt';const AS=WT+'/archive/';
const ENG=/data-label-kind|data-owner=|data-fact-role|data-visual-provenance|data-composite/;
const rows=fs.readFileSync('D:/AP-par/out/revert/campaign-js.tsv','utf8').trim().split('\n').map(l=>l.split('\t'));
const byFile={};rows.forEach(([c,f])=>{(byFile[f]=byFile[f]||[]).push(c)});
const order={};execFileSync('git',['-C',WT,'log','origin/main','--grep=Improve student diagrams for','--format=%h %ct']).toString().trim().split('\n').forEach(l=>{const[a,b]=l.split(' ');order[a]=+b});
function gitShow(rev,f){try{return execFileSync('git',['-C',WT,'show',rev+':'+f],{encoding:'utf8',maxBuffer:1<<28,stdio:['ignore','pipe','ignore']})}catch(e){return null}}
function bank(src){const w={};const ctx={window:w};vm.createContext(ctx);vm.runInContext(src,ctx,{timeout:20000});return w.questionBank||(w.examData&&w.examData.questions)||null}
const tags=s=>[...(typeof s==='string'?s:'').matchAll(/<img\b[^>]*>/g)].map(m=>m[0]);
const srcOf=t=>(t.match(/\bsrc="([^"]*)"/)||[])[1]||'';
const isSvg=p=>/\.svg$/i.test(p), isRas=p=>/\.(png|jpe?g|gif|webp)$/i.test(p);
const svgInfo=p=>{let s='';try{s=fs.readFileSync(AS+p,'utf8')}catch(e){return {exists:false}};return {exists:true,eng:ENG.test(s)}};
const plan=[],norast=[],leftover=[],notes=[];
for(const f of Object.keys(byFile)){
  if(!fs.existsSync(path.join(WT,f)))continue;
  const c0=byFile[f].sort((a,b)=>order[a]-order[b])[0];
  const cur=bank(fs.readFileSync(path.join(WT,f),'utf8'));
  const os=gitShow(c0+'^',f);const old=os?bank(os):null;
  const oid={};(old||[]).forEach(q=>oid[q.id]=q);
  for(const q of cur){
    const o=oid[q.id];
    for(const field of ['image','solutionImage']){
      const v=q[field];if(!v||!isSvg(v))continue;
      const inf=svgInfo(v);if(!inf.exists){notes.push(['MISSINGSVG',f,q.id,field,v]);continue}
      if(inf.eng)continue;
      if(!o){notes.push(['NOOLDQ',f,q.id,field,v]);continue}
      const ov=o[field];
      if(ov===v)continue;
      if(typeof ov==='string'&&isRas(ov)){ if(fs.existsSync(AS+ov))plan.push({f,id:q.id,kind:'field',field,cur:v,old:ov,sizeKey:field+'Size',oldSize:o[field+'Size'],curSize:q[field+'Size']});else notes.push(['OLDRASTER_MISSING',f,q.id,field,ov]);}
      else if(typeof ov==='string'&&isSvg(ov)){const oi=svgInfo(ov); if(oi.exists&&oi.eng)plan.push({f,id:q.id,kind:'field',field,cur:v,old:ov,sizeKey:field+'Size',oldSize:o[field+'Size'],curSize:q[field+'Size'],oldEng:true});else leftover.push([f,q.id,field,v,ov,'old non-engine svg']);}
      else norast.push([f,q.id,field,v]);
    }
    for(const tf of ['question','content','solution']){
      const ct=tags(q[tf]);if(!ct.length)continue;const ot=tags(o&&o[tf]);
      ct.forEach((t,i)=>{const s=srcOf(t);if(!isSvg(s))return;const inf=svgInfo(s);if(!inf.exists||inf.eng)return;
        const ots=ot[i];if(!o||!ots){norast.push([f,q.id,tf+'<img>#'+i,s]);return}
        const os2=srcOf(ots);if(os2===s)return;
        if(isRas(os2)&&fs.existsSync(AS+os2))plan.push({f,id:q.id,kind:'tag',field:tf,idx:i,cur:s,old:os2,oldTag:ots,curTag:t});
        else if(isSvg(os2)&&svgInfo(os2).eng)plan.push({f,id:q.id,kind:'tag',field:tf,idx:i,cur:s,old:os2,oldTag:ots,curTag:t,oldEng:true});
        else leftover.push([f,q.id,tf+'<img>#'+i,s,os2,'old other']);});
    }
  }
}
fs.writeFileSync('plan.json',JSON.stringify(plan,null,1));
const tsv=a=>a.map(r=>r.join('\t')).join('\n')+'\n';
fs.writeFileSync('no-raster-campaign.tsv','시험지 js\tqid\t필드\tsvg\n'+tsv(norast));
fs.writeFileSync('leftover.tsv',tsv(leftover));fs.writeFileSync('notes.tsv',tsv(notes));
const cnt={};plan.forEach(p=>{const k=p.kind+'|'+p.field+(p.oldEng?'|oldEng':'');cnt[k]=(cnt[k]||0)+1});
console.log(cnt,'norast',norast.length,'leftover',leftover.length,'notes',notes.length,'files',new Set(plan.map(p=>p.f)).size);
