const R=(f)=>require('path').relative('D:/AP-par/data-wt',f).split(String.fromCharCode(92)).join('/');
const fs=require('fs'),path=require('path'),vm=require('vm');
const root='D:/AP-par/data-wt';
function walk(d,o=[]){for(const e of fs.readdirSync(d,{withFileTypes:true})){const p=path.join(d,e.name);if(e.isDirectory()){if(e.name==='_plans'||e.name==='node_modules')continue;walk(p,o)}else if(e.name.endsWith('.js'))o.push(p)}return o}
const files=walk(root+'/archive/exams');
const KEYRE=/^(hold|holdReason|holdStatus|needsReview|sourceIssue|sourceError|sourceErrors|todo|reviewHold|figureHold|defect|issue|issues|blocked|pending|figureStatus|imageHold|imageStatus|qaHold|reviewNote|sourceNote|needsFix|errorNote)$/i;
const VALRE=/(HOLD|보류|needsReview|sourceIssue|TODO|FIXME|확인\s*필요|해설\s*준비|준비\s*중|작성\s*예정|미작성|원문\s*오류|오류\s*의심|판독\s*불가|누락|해설\s*없음|추후)/;
const PLACE=/(해설\s*준비|준비\s*중|작성\s*예정|미작성|해설\s*없음|추후\s*작성|TODO|TBD|^\s*-\s*$|^\.\.\.$)/;
const items=[];let parseFail=[];let nq=0;
const circ='①②③④⑤';
function add(f,q,part,cat,reason){items.push({js:R(f),qid:String(q),part,category:cat,source:'archive/exams scan: '+R(f),reason})}
for(const f of files){
  let src=fs.readFileSync(f,'utf8');
  const rel=R(f);
  const ctx={window:{}};ctx.self=ctx.window;
  try{vm.runInNewContext(src,ctx,{timeout:5000})}catch(e){parseFail.push(rel+' '+e.message.slice(0,80));continue}
  const qb=ctx.window.questionBank||(ctx.window.examData&&ctx.window.examData.questions)||(ctx.window.examData&&ctx.window.examData.questionBank);
  if(!Array.isArray(qb)){parseFail.push(rel+' no questionBank');continue}
  // comments in source
  const cm=[...src.matchAll(/\/\/[^\n]*(HOLD|보류|TODO|FIXME|확인 필요|오류)[^\n]*|\/\*[\s\S]*?(HOLD|보류|TODO|FIXME|확인 필요)[\s\S]*?\*\//g)];
  for(const m of cm){add(f,'file','question','OTHER','소스 주석: '+m[0].replace(/\s+/g,' ').slice(0,100))}
  for(const q of qb){
    nq++;const id=(q.number??q.id??q.qid);
    const seen=new Set();
    const note=(part,cat,reason)=>{const k=part+cat+reason;if(seen.has(k))return;seen.add(k);add(f,id,part,cat,reason)};
    // fields
    for(const k of Object.keys(q)){
      const v=q[k];
      if(KEYRE.test(k)&&v&&v!=='NONE'&&v!==false&&!(Array.isArray(v)&&!v.length)){
        const s=typeof v==='string'?v:JSON.stringify(v);
        const fig=/figure|image|그림|svg/i.test(k+s);
        note(fig?'problem':'question',fig?'FIGURE_HOLD':'OTHER',`필드 ${k}=${s.slice(0,80)}`);
      }
      else if(typeof v==='string'&&!['content','solution','decisiveStep'].includes(k)&&/HOLD|보류|needsReview|sourceIssue|확인 필요/.test(v)&&k!=='difficultyBoundaryFlag'){
        note('question','OTHER',`필드 ${k} 값에 보류 표시: ${v.slice(0,80)}`);
      }
    }
    const content=String(q.content??q.question??''),sol=String(q.solution??''),ans=q.answer;
    const mc=/객관식/.test(q.questionType||'')||q.type==='CHOICE'||q.type==='MULTIPLE_CHOICE'||Array.isArray(q.choices)&&q.choices.length>=2;
    if(!content.trim())note('problem','CONTENT_DEFECT','발문(content)이 비어 있음');
    if(ans===undefined||ans===null||String(ans).trim()==='')note('question','SOURCE_ERROR','정답이 비어 있음');
    else if(mc&&Array.isArray(q.choices)){
      const a=String(ans);const n=q.choices.length;
      const idx=[...a].filter(c=>circ.includes(c)).map(c=>circ.indexOf(c)+1);
      const nums=a.match(/^\s*(\d)\s*$/);
      if(idx.length){ if(idx.some(i=>i>n))note('question','SOURCE_ERROR',`정답 ${a} 이 보기 수 ${n}를 넘음`)}
      else if(nums){if(+nums[1]>n||+nums[1]<1)note('question','SOURCE_ERROR',`정답 ${a} 이 보기 수 ${n}와 안 맞음`)}
    }
    if(mc&&Array.isArray(q.choices)&&q.choices.some(c=>!String(c).trim()))note('problem','CONTENT_DEFECT','빈 보기가 있음');
    if(mc&&Array.isArray(q.choices)&&(q.choices.length<2))note('problem','CONTENT_DEFECT','객관식인데 보기 수 '+q.choices.length);
    if(!sol.trim())note('solution','CONTENT_DEFECT','해설(solution)이 비어 있음');
    else if(PLACE.test(sol)&&sol.length<200)note('solution','CONTENT_DEFECT','해설 자리표시: '+sol.slice(0,60).replace(/\n/g,' '));
    else if(sol.trim().length<12)note('solution','CONTENT_DEFECT','해설이 지나치게 짧음: '+sol.trim());
    // comment-like markers in content/solution
    const m=(content+'\n'+sol).match(/(HOLD|보류|TODO|FIXME|확인\s*필요|원문\s*오류|판독\s*불가|\[그림\s*(없음|누락)\]|그림\s*누락)/);
    if(m)note(/그림/.test(m[0])?'problem':'solution',/그림/.test(m[0])?'FIGURE_HOLD':'CONTENT_DEFECT','본문에 표시어 "'+m[0]+'"');
    // figure reference but no figure?
  }
}
const sum={};for(const i of items){sum[i.category]=(sum[i.category]||0)+1}
fs.writeFileSync('D:/AP-par/out/census/raw.json',JSON.stringify({files:files.length,nq,parseFail,sum,items},null,1));
console.log(files.length,nq,parseFail.length,sum,items.length);
const byReason={};for(const i of items){const k=i.reason.slice(0,30);byReason[k]=(byReason[k]||0)+1}
console.log(Object.entries(byReason).sort((a,b)=>b[1]-a[1]).slice(0,40));
console.log(parseFail.slice(0,10));
