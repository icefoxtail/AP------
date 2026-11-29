// usage: node apply.cjs <grade>  -> edits files in data-wt per plan.json
const fs=require('fs'),vm=require('vm'),path=require('path'),assert=require('assert');
const WT='D:/AP-par/data-wt';const g=process.argv[2];
const plan=require('./plan.json').filter(x=>x.f.split('/')[4]===g);
const bank=src=>{const w={};const c={window:w};vm.createContext(c);vm.runInContext(src,c,{timeout:20000});return w.questionBank||w.examData.questions};
const byF={};plan.forEach(x=>(byF[x.f]=byF[x.f]||[]).push(x));
const fail=[];let n=0;
const ONLY=process.env.ONLY?process.env.ONLY.split(','):null;
for(const f of Object.keys(byF)){if(ONLY&&!ONLY.some(o=>f.endsWith(o)))continue;
  const fp=path.join(WT,f);const src=fs.readFileSync(fp,'utf8');
  const before=bank(src);
  const eol=String.fromCharCode(10);let lines=src.split(eol);
  const idLines=[];lines.forEach((l,i)=>{const m=l.match(/^\s*"id":\s*(\d+),?\s*$/);if(m)idLines.push([+m[1],i])});
  const range=id=>{const k=idLines.findIndex(x=>x[0]===id);if(k<0)return null;return [idLines[k][1],k+1<idLines.length?idLines[k+1][1]:lines.length]};
  const esc=s=>JSON.stringify(s).slice(1,-1);
  for(const x of byF[f]){
    const r=range(x.id);if(!r){fail.push([f,x.id,'norange']);continue}
    const [a,b]=r;
    if(x.kind==='field'){
      let hit=-1;for(let i=a;i<b;i++){if(lines[i].trimStart().startsWith('"'+x.field+'": "'+esc(x.cur)+'"')){hit=i;break}}
      if(hit<0){fail.push([f,x.id,x.field,'nofieldline']);continue}
      lines[hit]=lines[hit].replace('"'+esc(x.cur)+'"','"'+esc(x.old)+'"');
      // size
      let sl=-1;for(let i=a;i<b;i++){if(lines[i].trimStart().startsWith('"'+x.sizeKey+'":')){sl=i;break}}
      if(x.oldSize===undefined){
        if(sl>=0){const hasComma=/,\s*$/.test(lines[sl]);lines.splice(sl,1);if(!hasComma){ // was last key: strip comma of previous line
            let p=sl-1;lines[p]=lines[p].replace(/,\s*$/,'')}
          // adjust: if sl<hit, hit index shifts irrelevant
        }
      }else{
        const val=JSON.stringify(x.oldSize);
        if(sl>=0){lines[sl]=lines[sl].replace(/:\s*.*?(,?)\s*$/,': '+val+'$1')}
        else{const ind=lines[hit].match(/^\s*/)[0];const hasComma=/,\s*$/.test(lines[hit]);lines.splice(hit+1,0,ind+'"'+x.sizeKey+'": '+val+(hasComma?',':''));if(!hasComma){lines[hit]=lines[hit]+','}}
      }
      // index shift after splice: rebuild idLines
      idLines.length=0;lines.forEach((l,i)=>{const m=l.match(/^\s*"id":\s*(\d+),?\s*$/);if(m)idLines.push([+m[1],i])});
    }else{
      const ct=esc(x.curTag),ot=esc(x.oldTag);let hit=-1;
      for(let i=a;i<b;i++){if(lines[i].includes(ct)){hit=i;break}}
      if(hit<0){fail.push([f,x.id,x.field,'notagline']);continue}
      lines[hit]=lines[hit].replace(ct,()=>ot);
    }
    n++;
  }
  const out=lines.join(eol);
  let after;try{after=bank(out)}catch(e){fail.push([f,'*','PARSE',e.message]);continue}
  // verification: only planned changes differ
  const exp=JSON.parse(JSON.stringify(before));const eid={};exp.forEach(q=>eid[q.id]=q);
  for(const x of byF[f]){const q=eid[x.id];if(x.kind==='field'){q[x.field]=x.old;if(x.oldSize===undefined)delete q[x.sizeKey];else q[x.sizeKey]=x.oldSize}else{let i=0;q[x.field]=q[x.field].replace(/<img\b[^>]*>/g,t=>{const r=(i===x.idx)?x.oldTag:t;i++;return r})}}
  try{assert.deepStrictEqual(JSON.parse(JSON.stringify(after)),exp)}catch(e){fail.push([f,'*','VERIFYDIFF']);continue}
  fs.writeFileSync(fp,out);
}
console.log('applied',n,'fail',fail.length);fs.writeFileSync('fail-'+g+'.json',JSON.stringify(fail,null,1));
