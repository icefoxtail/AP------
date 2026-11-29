const fs=require('fs'),path=require('path'),vm=require('vm');
const root='D:/AP-par/data-wt/archive/exams';
const files=[];(function w(d){for(const e of fs.readdirSync(d,{withFileTypes:true})){const p=path.join(d,e.name);if(e.isDirectory()){if(e.name==='_plans'||e.name==='test-fixtures')continue;w(p)}else if(e.name.endsWith('.js'))files.push(p)}})(root);
const out=[];const circ='①②③④⑤';
const rel=f=>'archive/exams/'+path.relative(root,f).split(path.sep).join('/');
const add=(f,qid,part,category,reason)=>out.push({js:rel(f),qid:String(qid),part,category,source:'D:/AP-par/data-wt/'+rel(f),reason});
const holdTxt=/(HOLD|보류|확인 ?필요|해설 ?준비|준비 ?중|TODO|FIXME|TBD|원문 ?오류|원본 ?오류)/;
const norm=s=>String(s).replace(/[/,]|[\s$\{}]|dfrac|frac|text|mathrm|left|right/g,'').toLowerCase();
const pend=/(pending|missing|required|HOLD)/i;
for(const f of files){
 const src=fs.readFileSync(f,'utf8');const ctx={window:{}};
 try{vm.runInNewContext(src,ctx,{timeout:5000})}catch(e){add(f,'-','question','OTHER','vm 파싱 실패: '+String(e.message).slice(0,80));continue}
 const bank=ctx.window.questionBank;if(!Array.isArray(bank))continue;
 const cm=src.match(/\/\/[^\n]*(HOLD|보류|TODO|확인 ?필요|원문 ?오류)[^\n]*/);if(cm)add(f,'-','question','OTHER','파일 주석: '+cm[0].slice(0,100));
 for(const q of bank){const id=q.id??q.number;
  const content=String(q.content||q.question||q.stem||'');const hasImg=!!(q.image||/<img|\.png|\.svg/.test(content));
  const ch=Array.isArray(q.choices)?q.choices:[];const blankCh=ch.length>0&&ch.every(c=>!String(c).trim());
  const isMC=q.questionType==='객관식'||q.type==='multiple_choice';
  const sol=q.solution,ans=q.answer;
  // hold fields
  for(const k of ['holdReason','itemHoldReason','sourceIssue','needsReview','hold']){if(q[k])add(f,id,'question','SOURCE_ERROR',`${k}: ${String(q[k]).slice(0,140)}`)}
  if(q.reviewStatus==='HOLD')add(f,id,'question','OTHER','[검토상태] reviewStatus=HOLD');
  if(q.boundaryStatus==='SOURCE_REPAIR_REQUIRED')add(f,id,'question','SOURCE_ERROR','boundaryStatus=SOURCE_REPAIR_REQUIRED(원본 수리 필요 표시)');
  if(q.createSourceIssue)add(f,id,'question','OTHER','createSourceIssue='+q.createSourceIssue+'(수정 기록)');
  if(pend.test(String(q.answerStatus||''))&&/missing|generated_pending|created_pending/.test(q.answerStatus))add(f,id,'question','SOURCE_ERROR','answerStatus='+q.answerStatus+(ans?'(정답 값은 있음)':'(정답 비어 있음)'));
  if(/missing|generated_pending|created_pending|read_required|pending_math/.test(String(q.solutionStatus||'')))add(f,id,'solution','CONTENT_DEFECT','solutionStatus='+q.solutionStatus+(sol?'(해설 값은 있음)':'(해설 비어 있음)'));
  if(/^(review_required|pending|create_pending|CREATE_PENDING|generated_pending|candidate_pending|pending_independent_review|manual_review)$/.test(String(q.reviewStatus||'')))add(f,id,'question','OTHER','[검토상태] reviewStatus='+q.reviewStatus+'(검토 미완 표시)');
  // real defects
  if(!content.trim()&&!hasImg)add(f,id,'problem','CONTENT_DEFECT','발문 비어 있음');
  if(ans===undefined||ans===null||String(ans).trim()==='')add(f,id,'question','SOURCE_ERROR','정답 비어 있음');
  else if(isMC&&ch.length&&!blankCh){const a=String(ans).trim();let ok=false;
    const m=a.match(/[①-⑤]/g);if(m&&m.every(x=>circ.indexOf(x)<ch.length))ok=true;
    if(/^[1-9]$/.test(a)&&+a<=ch.length)ok=true;
    if(!ok&&ch.some(c=>norm(c)===norm(a)||norm(c).includes(norm(a))&&norm(a).length>1))ok=true;
    if(!ok&&!m)ok=ch.length>0&&false;
    if(!ok&&!/^[ㄱ-ㅎ, ]+$/.test(a)&&!/^d+s*[,，]s*d+$/.test(a))add(f,id,'question','SOURCE_ERROR',`정답 "${a.slice(0,30)}"이 보기 ${ch.length}개와 대응 안 됨`)}
  if(isMC&&ch.length===0&&!hasImg&&!q.choicesImage)add(f,id,'problem','CONTENT_DEFECT','객관식인데 보기 없음(그림도 없음)');
  if(isMC&&ch.length&&ch.some(c=>!String(c).trim())&&!blankCh)add(f,id,'problem','CONTENT_DEFECT','일부 보기가 비어 있음');
  if(sol===undefined||sol===null||String(sol).trim()==='')add(f,id,'solution','CONTENT_DEFECT','해설 비어 있음');
  else{const s=String(sol);if(holdTxt.test(s))add(f,id,'solution','CONTENT_DEFECT','해설에 자리표시/보류 문구: '+s.match(holdTxt)[0]);else if(s.replace(/\s/g,'').length<25)add(f,id,'solution','CONTENT_DEFECT','해설이 지나치게 짧음('+s.replace(/\s/g,'').length+'자)')}
  if(holdTxt.test(content))add(f,id,'problem','CONTENT_DEFECT','발문에 보류 문구: '+content.match(holdTxt)[0]);
  if(/(Status)$/.test('')){}
  for(const k of Object.keys(q))if(/^(imageStatus|solutionImageStatus|visualAssetStatus)$/.test(k)&&/(pending|fail|missing|hold|manual_review)/i.test(String(q[k])))add(f,id,'question','FIGURE_HOLD',`${k}=${q[k]}`);
 }}
fs.writeFileSync('D:/AP-par/out/exam-js/raw2.json',JSON.stringify(out,null,1));
const by={};for(const o of out){const k=o.category+'|'+o.reason.replace(/[0-9]+/g,'N').replace(/"[^"]*"/,'"X"').slice(0,50);by[k]=(by[k]||0)+1}
console.log(out.length);console.log(Object.entries(by).sort((a,b)=>b[1]-a[1]).map(e=>e[1]+' '+e[0]).join('\n'));
