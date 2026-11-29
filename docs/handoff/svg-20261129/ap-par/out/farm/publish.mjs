// usage: node publish.mjs --exams N [--branch name]   (pub-wt 에서 최신 main 위에 통과분 연결, 검사, 커밋 직전까지. PR 은 별도)
import fs from 'node:fs'; import path from 'node:path'; import vm from 'node:vm'; import {execFileSync, spawnSync} from 'node:child_process'; import {createRequire} from 'node:module';
const P='D:/AP-par/farm-pub-wt', OUT='D:/AP-par/out/farm';
const arg=(n,d)=>{const i=process.argv.indexOf(n);return i>0?process.argv[i+1]:d};
const NEX=+arg('--exams',40), BRANCH=arg('--branch','work/render-farm-'+new Date().toISOString().replace(/\D/g,'').slice(4,12));
const git=(...a)=>execFileSync('git',['-C',P,...a],{encoding:'utf8',maxBuffer:1<<28});
git('fetch','-q','origin','main'); git('checkout','-q','-f','--detach','origin/main'); git('clean','-fdq','archive'); git('checkout','-q','-B',BRANCH,'origin/main');
const lang=createRequire(P+'/x.cjs')(P+'/archive/tools/svg-language-contract.cjs');
const pubFile=`${OUT}/published.tsv`; const pub=new Set(fs.existsSync(pubFile)?fs.readFileSync(pubFile,'utf8').split('\n').map(l=>l.split('\t')[0]):[]);
const rows=[]; const rd=`${OUT}/results`;
for(const d of fs.readdirSync(rd)) { const f=`${rd}/${d}/RESULT.tsv`; if(!fs.existsSync(f))continue; for(const l of fs.readFileSync(f,'utf8').split('\n')){const c=l.split('\t'); if(c[0]==='PASS'&&!pub.has(c[1])&&c[3]&&fs.existsSync(c[3]))rows.push({key:c[1],svg:c[3],plan:c[4],kind:c[5]})}}
const items=new Map(JSON.parse(fs.readFileSync(`${OUT}/items-all.json`,'utf8')).map(i=>[i.key,i]));
const byJs=new Map(); for(const r of rows){const it=items.get(r.key); if(!it)continue; r.it=it; (byJs.get(it.js)||byJs.set(it.js,[]).get(it.js)).push(r)}
const fail=l=>fs.appendFileSync(`${OUT}/fail.tsv`,l+'\n');
const done=[]; const jsDone=[]; let n=0;
for(const [js,rs] of byJs){ if(n>=NEX)break;
  const cl=spawnSync('bash',['D:/AP-par/tools/claim.sh','render-farm',js],{encoding:'utf8'}); if(cl.status!==0){console.log('SKIP taken',js,cl.stdout.trim());continue}
  let txt=fs.readFileSync(`${P}/${js}`,'utf8'); const t0=txt; const stem=js.split('/').pop().replace(/\.js$/,''); let linked=0;
  const bankOf=t=>{const c={window:{}};vm.runInNewContext(t,c,{timeout:10000});return c.window.questionBank};
  let bank0; try{bank0=bankOf(txt)}catch{fail(`${stem}\t${js}\tPARSE_MAIN`);continue}
  const seen=new Set();
  for(const r of rs){
    const plan=JSON.parse(fs.readFileSync(`${P}/${r.it.plan}`,'utf8')); const svg=fs.readFileSync(r.svg,'utf8');
    const field=r.it.kind==='solution'?'solutionImage':'image'; const q=bank0.find(x=>String(x.id)===String(r.it.q));
    if(!q){fail(`${r.key}\t${r.it.plan}\tNO_QUESTION`);continue}
    if(q[field]){fail(`${r.key}\t${r.it.plan}\tFIELD_TAKEN`);pub.add(r.key);continue}
    if(seen.has(field+r.it.q)){continue}
    try{lang.assertSvgStudentLanguage(svg,{assetRef:`${stem}/${r.it.base}`,advisory:[]})}catch(e){fail(`${r.key}\t${r.it.plan}\tLANG ${String(e.message).slice(0,100).replace(/\s+/g,' ')}`);continue}
    const rel=`archive/assets/images/${stem}/${r.it.base}.svg`; fs.mkdirSync(path.dirname(`${P}/${rel}`),{recursive:true}); fs.copyFileSync(r.svg,`${P}/${rel}`);
    const alt=String(plan.accessibilityDescription||plan.caption||'').replace(/\s+/g,' ').trim(), cap=String(plan.caption||plan.accessibilityDescription||'').replace(/\s+/g,' ').trim();
    const ind='    ', pre=field==='image'?'image':'solutionImage';
    const lines=[`"${pre}": ${JSON.stringify('assets/images/'+stem+'/'+r.it.base+'.svg')}`,`"${pre}Alt": ${JSON.stringify((field==='image'?'':'해설 그림: ')+alt)}`,`"${pre}Caption": ${JSON.stringify(cap)}`,`"${pre}Size": "full"`];
    // 문항 객체 끝 위치
    const id=typeof q.id==='number'?String(q.id):JSON.stringify(q.id); const m=new RegExp(`^    "id": ${id},`,'m').exec(txt); if(!m){fail(`${r.key}\t${r.it.plan}\tID_NOT_FOUND`);continue}
    const end=txt.indexOf('\n  }',m.index); if(end<0){fail(`${r.key}\t${r.it.plan}\tOBJ_END`);continue}
    txt=txt.slice(0,end)+',\n'+lines.map(l=>ind+l).join(',\n')+txt.slice(end); seen.add(field+r.it.q); linked++; done.push(r.key);
  }
  if(linked){ try{const b=bankOf(txt); if(b.length!==bank0.length)throw new Error('len')}catch(e){fail(`${stem}\t${js}\tPARSE_AFTER`);fs.writeFileSync(`${P}/${js}`,t0);done.length-=linked;continue}
    fs.writeFileSync(`${P}/${js}`,txt); jsDone.push(js); n++ } else spawnSync('bash',['D:/AP-par/tools/release.sh','render-farm',js]);
}
fs.writeFileSync(`${OUT}/pending-pub.json`,JSON.stringify({branch:BRANCH,keys:done,js:jsDone}));
console.log(BRANCH,'exams',jsDone.length,'figures',done.length);
