const fs=require('fs'),vm=require('vm');
const W='D:/AP-svg-factory/pub-auto-wt';
const cls=Object.fromEntries(require('./class.json').map(x=>[x.key,x]));
const j=require('./joined.json');
const out=[];let miss=[];let nonEngineish=0;
const banks={};
for(const [k,r,s] of j){
 let v,why;
 if(s==='HAS_SOL'){
  const x=cls[k];const b=banks[x.rel]||(()=>{const c={window:{}};vm.runInNewContext(fs.readFileSync(W+'/'+x.rel,'utf8').replace(/^\uFEFF/,''),c);return banks[x.rel]=c.window.questionBank||c.window.examData.questions})();
  const q=b.find(y=>String(y.id)===String(x.q));
  const si=String(q.solutionImage);
  const base=x.rel.replace(/\/[^/]*$/,'');
  const cand=[W+'/archive/'+si.replace(/^\.?\/?/,''),W+'/'+si, W+'/archive/exams/'+si];
  const ex=/^(https?:|data:)/.test(si)||cand.some(fs.existsSync)||fs.existsSync(W+'/archive/assets/images/'+si.replace(/^.*assets\/images\//,''));
  if(!ex)miss.push(k+' '+si);
  v=ex?(r.startsWith('PROBLEM')?'KEEP':'ALREADY_IN_MAIN'):'KEEP';
  why=ex?'main에 해설 그림 연결됨: '+si.slice(-60):'연결 파일 없음 '+si;
  if(r.startsWith('PROBLEM')){why='문제쪽 그림 키, '+why}
 } else if(s==='HAS_EMPTYFIELDS'){v='KEEP';why='main에서 해설 그림 필드가 빈 값(의도적 분리 추정), 되살리지 않음'}
 else if(r.startsWith('VISUAL')){v='KEEP';why='실제 시각 결함(곡선 조각·눌림·라벨 어긋남) 기존 판정 유지'}
 else if(/ASSET_ALREADY/.test(r)){v='KEEP';why='main에 다른 내용의 같은 이름 자산이 있고 필드는 분리됨(의도적 분리 추정), 덮어쓰지 않음'}
 else if(r.startsWith('PROBLEM')){v='KEEP';why='문제쪽 그림, 해설 연결 대상 아님'}
 else {v='KEEP';why='main에서 해설 그림이 분리(#3285)되고 자산이 11-29 revert 라인에서 수정됨, 건드리지 않음'}
 out.push([k,v,why]);
}
console.log(out.reduce((a,x)=>(a[x[1]]=(a[x[1]]||0)+1,a),{}),miss.length,miss.slice(0,5));
fs.writeFileSync('D:/AP-svg-factory/factory/pub-orig/HOLD-TRIAGE.tsv','key\t판정\t근거\n'+out.map(x=>x.join('\t')).join('\n')+'\n');
fs.writeFileSync('rm.json',JSON.stringify(out.filter(x=>x[1]==='ALREADY_IN_MAIN'||x[1]==='RELEASE').map(x=>x[0])));
