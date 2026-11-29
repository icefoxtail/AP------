const fs=require('fs'),path=require('path');
const dir=process.argv[2]||path.join(__dirname,'out','base');
const g={};
for(const sub of fs.readdirSync(dir).filter(s=>/^[EM]-qpp/.test(s))){
 for(const f of fs.readdirSync(path.join(dir,sub))){const r=JSON.parse(fs.readFileSync(path.join(dir,sub,f)));const d=r.derived||{};
  const a=g[sub]??={n:0,ready:0,notOrder:[],miss:[],small:[],clip:[],lo:[],unfit:[],bad:[],rm:[],rep:0,noNum:[]};
  a.n++; if(r.ready)a.ready++; else a.bad.push(r.file+' :: '+(r.error||'').split('\n')[0].slice(0,90));
  if(r.ready){ if(d.inOrder===false)a.notOrder.push(r.file); if((d.missing||[]).length||(d.extra||[]).length||(d.duplicates||[]).length)a.miss.push(r.file+' m'+d.missing+' x'+d.extra+' d'+d.duplicates); if(d.minEffPx!=null&&d.minEffPx<10.79)a.small.push(r.file+' '+d.minEffPx); if(d.clippedNos.length)a.clip.push(r.file+' '+d.clippedNos); if(d.layoutOverflowNos.length)a.lo.push(r.file+' '+d.layoutOverflowNos); if(d.unfitNos.length)a.unfit.push(r.file+' '+d.unfitNos); if(d.ratioMismatchNos.length)a.rm.push(r.file+' '+d.ratioMismatchNos); if(d.noNumber)a.noNum.push(r.file+' '+d.noNumber); if(r.report&&r.report.errorCount)a.rep++;}
 }}
for(const k of Object.keys(g).sort()){const a=g[k];console.log(`${k}: ready ${a.ready}/${a.n} | 번호순아님 ${a.notOrder.length} | 빠짐/중복/초과 ${a.miss.length} | 최소<10.79 ${a.small.length} | 잘림 ${a.clip.length} | LO ${a.lo.length} | 자리표시 ${a.unfit.length} | ratio불일치 ${a.rm.length} | 번호없음 ${a.noNum.length} | 진단오류>0 ${a.rep}`);
 for(const [t,l] of [['NOTREADY',a.bad],['번호순',a.notOrder],['빠짐',a.miss],['작은글자',a.small],['잘림',a.clip],['LO',a.lo],['자리표시',a.unfit],['ratio',a.rm],['번호없음',a.noNum]]) if(l.length) console.log('  '+t+': '+l.join(' | '));}
