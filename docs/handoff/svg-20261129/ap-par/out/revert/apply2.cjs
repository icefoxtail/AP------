const fs=require('fs'),vm=require('vm'),path=require('path'),assert=require('assert');
const WT='D:/AP-par/data-wt';const g=process.argv[2];const ONLY=process.env.ONLY?process.env.ONLY.split(','):null;
const plan=require('./plan.json').filter(x=>x.f.split('/')[4]===g);
const getBank=src=>{const w={};const c={window:w};vm.createContext(c);vm.runInContext(src,c,{timeout:20000});return {qb:w.questionBank||null,ed:w.examData&&w.examData.questions||null}};
const byF={};plan.forEach(x=>(byF[x.f]=byF[x.f]||[]).push(x));
const fail=[];let n=0;const NL=String.fromCharCode(10);
const esc=s=>JSON.stringify(s).slice(1,-1);
for(const f of Object.keys(byF)){
  if(ONLY&&!ONLY.some(o=>f.endsWith(o)))continue;
  const fp=path.join(WT,f);const src=fs.readFileSync(fp,'utf8');
  const before=getBank(src);let lines=src.split(NL);
  const ids=()=>{const r=[];lines.forEach((l,i)=>{const m=l.match(/^\s*"id":\s*(\d+),?\s*$/);if(m)r.push([+m[1],i])});return r};
  const ranges=id=>{const I=ids();const out=[];I.forEach((x,k)=>{if(x[0]===id)out.push([x[1],k+1<I.length?I[k+1][1]:lines.length])});return out};
  let ok=true;
  for(const x of byF[f]){
    const rs=ranges(x.id).reverse();let hits=0;
    for(const [a,b] of rs){
      if(x.kind==='field'){
        const pre='"'+x.field+'": "'+esc(x.cur)+'"';let hit=-1;
        for(let i=a;i<b;i++)if(lines[i].trimStart().startsWith(pre)){hit=i;break}
        if(hit<0)continue;hits++;
        lines[hit]=lines[hit].replace('"'+esc(x.cur)+'"','"'+esc(x.old)+'"');
        let sl=-1;for(let i=a;i<b;i++)if(lines[i].trimStart().startsWith('"'+x.sizeKey+'":')){sl=i;break}
        if(x.oldSize===undefined){
          if(sl>=0){const has=/,\s*$/.test(lines[sl]);lines.splice(sl,1);if(!has){const p=sl-1;lines[p]=lines[p].replace(/,(\s*)$/,'$1')}}
        }else{const val=JSON.stringify(x.oldSize);
          if(sl>=0)lines[sl]=lines[sl].replace(/:\s*.*?(,?)(\r?)$/,': '+val+'$1$2');
          else{const ind=lines[hit].match(/^\s*/)[0];const cr=/\r$/.test(lines[hit])?'\r':'';let l0=lines[hit].replace(/\r$/,'');const has=/,$/.test(l0);if(!has)lines[hit]=l0+','+cr;lines.splice(hit+1,0,ind+'"'+x.sizeKey+'": '+val+(has?',':'')+cr)}
        }
      }else{
        const ct=esc(x.curTag),ot=esc(x.oldTag);let hit=-1;
        for(let i=a;i<b;i++)if(lines[i].includes(ct)){hit=i;break}
        if(hit<0)continue;hits++;lines[hit]=lines[hit].replace(ct,()=>ot);
      }
      // recompute ranges after possible splice
      break_after:;
    }
    if(!hits&&x.kind==='tag'){const ot=esc(x.oldTag);if(rs.some(([a,b])=>lines.slice(a,b).some(l=>l.includes(ot))))hits=1}
    if(!hits&&x.kind==='field'){if(rs.some(([a,b])=>lines.slice(a,b).some(l=>l.trimStart().startsWith('"'+x.field+'": "'+esc(x.old)+'"'))))hits=1}
    if(!hits){fail.push([f,x.id,x.field,'nohit']);ok=false}else n++;
  }
  const out=lines.join(NL);
  if(!ok)continue;
  let after;try{after=getBank(out)}catch(e){fail.push([f,'*','PARSE',e.message]);continue}
  const exp=JSON.parse(JSON.stringify(before.qb||before.ed));const eid={};exp.forEach(q=>eid[q.id]=q);
  for(const x of byF[f]){const q=eid[x.id];if(x.kind==='field'){q[x.field]=x.old;if(x.oldSize===undefined)delete q[x.sizeKey];else q[x.sizeKey]=x.oldSize}else{let i=0;q[x.field]=q[x.field].replace(/<img\b[^>]*>/g,t=>{const r=(i===x.idx)?x.oldTag:t;i++;return r})}}
  try{assert.deepStrictEqual(JSON.parse(JSON.stringify(after.qb||after.ed)),exp)}catch(e){(process.env.DBG&&console.log(e.message.slice(0,900)),fail.push([f,'*','VERIFYDIFF']));continue}
  fs.writeFileSync(fp,out);
}
console.log('applied',n,'fail',fail.length);fs.writeFileSync('fail-'+g+'.json',JSON.stringify(fail,null,1));
