const fs=require('fs'),path=require('path'),vm=require('vm');
const root='D:/AP-par/data-wt/archive/exams';
const files=[];(function w(d){for(const e of fs.readdirSync(d,{withFileTypes:true})){const p=path.join(d,e.name);if(e.isDirectory()){if(e.name==='_plans'||e.name==='test-fixtures')continue;w(p)}else if(e.name.endsWith('.js'))files.push(p)}})(root);
const out=[];const stats={files:files.length,parseFail:0,noBank:0,q:0};
const holdKey=/^(hold|holdReason|needsReview|sourceIssue|sourceError|sourceDefect|todo|reviewNeeded|figureHold|svgHold|defect|qaHold|pending|blocked)/i;
const holdTxt=/(HOLD|보류|확인 ?필요|해설 ?준비|준비 ?중|TODO|FIXME|추후|미정|원문 ?오류|원본 ?오류|\?\?\?|TBD)/;
const circ='①②③④⑤';
function rel(f){return path.relative('D:/AP-par/data-wt',f).split(path.sep).join('/')}
function add(f,qid,part,category,reason){out.push({js:rel(f),qid:String(qid),part,category,source:'D:/AP-par/data-wt/'+rel(f),reason})}
for(const f of files){
 const src=fs.readFileSync(f,'utf8');
 const ctx={window:{},console};ctx.self=ctx.window;
 try{vm.runInNewContext(src,ctx,{timeout:5000})}catch(e){stats.parseFail++;add(f,'-','question','OTHER','vm 파싱 실패: '+String(e.message).slice(0,80));continue}
 const bank=ctx.window.questionBank;if(!Array.isArray(bank)){stats.noBank++;continue}
 // file-level comments
 const cm=src.match(/\/\/[^\n]*(HOLD|보류|TODO|확인 ?필요|원문 ?오류)[^\n]*/g);
 if(cm)add(f,'-','question','OTHER','파일 주석: '+cm[0].slice(0,100));
 for(const q of bank){stats.q++;const id=q.id??q.qid??q.no;
  for(const k of Object.keys(q)){
   if(holdKey.test(k)){const v=q[k];if(v&&v!==false&&v!=='NONE'&&!(Array.isArray(v)&&!v.length)&&!(typeof v==='object'&&!Object.keys(v).length))add(f,id,'question','OTHER',`필드 ${k}=${JSON.stringify(v).slice(0,80)}`)}
  }
  const ans=q.answer, ch=q.choices, isMC=q.questionType==='객관식'||(Array.isArray(ch)&&ch.length>0);
  const content=String(q.content||'');
  if(!content.trim())add(f,id,'problem','CONTENT_DEFECT','발문 비어 있음');
  if(ans===undefined||ans===null||String(ans).trim()===''){add(f,id,'question','SOURCE_ERROR','정답 비어 있음')}
  else if(isMC&&Array.isArray(ch)){const a=String(ans).trim();let n=circ.indexOf(a[0]);if(n<0&&/^[1-9]$/.test(a))n=+a-1;if(a.length>1&&/^[①-⑤]/.test(a)&&!/^[①-⑤]+$/.test(a))n=circ.indexOf(a[0]);
   if(/^[①-⑤]+$/.test(a)&&a.length>1){/*multi*/}else if(n<0||n>=ch.length)add(f,id,'question','SOURCE_ERROR',`정답 "${a}"이 보기 ${ch.length}개와 불일치`)}
  if(isMC&&Array.isArray(ch)&&ch.some(c=>!String(c).trim()))add(f,id,'problem','CONTENT_DEFECT','빈 보기 존재');
  if(q.questionType==='객관식'&&(!Array.isArray(ch)||ch.length<2))add(f,id,'problem','CONTENT_DEFECT',`객관식인데 보기 ${Array.isArray(ch)?ch.length:0}개`);
  const sol=q.solution;
  if(sol===undefined||sol===null||String(sol).trim()==='')add(f,id,'solution','CONTENT_DEFECT','해설 비어 있음');
  else if(holdTxt.test(String(sol)))add(f,id,'solution','CONTENT_DEFECT','해설에 자리표시/보류 문구: '+String(sol).match(holdTxt)[0]);
  if(holdTxt.test(content))add(f,id,'problem','CONTENT_DEFECT','발문에 보류/자리표시 문구: '+content.match(holdTxt)[0]);
 }
}
fs.writeFileSync('D:/AP-par/out/exam-js/raw.json',JSON.stringify({stats,out},null,1));
const by={};for(const o of out){const k=o.category+'|'+o.reason.replace(/[0-9]+/g,'N').slice(0,40);by[k]=(by[k]||0)+1}
console.log(stats,out.length);console.log(Object.entries(by).sort((a,b)=>b[1]-a[1]).slice(0,40));
