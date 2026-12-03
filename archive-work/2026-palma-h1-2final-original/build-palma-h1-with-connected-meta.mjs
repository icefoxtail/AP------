import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
const key='26_팔마고_2학기_기말_고1_기출';
const [stemFile='팔마고1.md',sol1='팔마1_11.md',sol2='팔마12_4.md',out=key+'.js',flag]=process.argv.slice(2);
const read=p=>fs.readFileSync(p,'utf8').replace(/^\uFEFF/,'').replace(/\r\n/g,'\n');
const clean=s=>s.replace(/^> ?/gm,'').replace(/\*\*/g,'').trim();
function assert(ok,msg){if(!ok)throw Error(msg)}
const raw=read(stemFile);
const heads=[...raw.matchAll(/^\*\*(?:(\d+)\.|\\\[서술형 (\d+)\\\])\*\*/gm)];
assert(heads.length===22,'Expected 22 questions');
const answers=['②','④','③','③','①','⑤','④','③','②','①','①','④','⑤','②','③','④','④','⑤',String.raw`(1) $y=\frac{k}{x+1}-3$ (2) $k<0$ 또는 $0<k\le3$`,'(1) A(3, 3), B(-2, 2), C(2, -2) (2) 12',String.raw`(1) (가) $\exists x\in A: x^2-5x+4\ge0$, (나) $\forall x\in B: x\in A$ (2) 60`,String.raw`$7+\sqrt5$`];
const solutionMap=new Map();
for(const file of [sol1,sol2]){
 const s=read(file);const h=[...s.matchAll(/^## (?:(\d+)번 문항|\[서술형 (\d+)\])\s*$/gm)];
 for(let i=0;i<h.length;i++){
  const m=h[i],id=m[1]?Number(m[1]):18+Number(m[2]);
  const b=s.slice(m.index+m[0].length,h[i+1]?.index??s.length);
  const sol=b.match(/^### \d+\. 칠판 판서식 상세 풀이\s*\n([\s\S]*?)(?=^### |^---\s*$|$\s*$)/m);
  // Stop at the next heading or horizontal rule, never a blank line.
  const start=b.search(/^### \d+\. 칠판 판서식 상세 풀이[^\n]*\n/m);
  assert(start>=0,`Missing solution ${id}`);
  const rest=b.slice(start).replace(/^.*\n/,'');
  const end=rest.search(/^### |^---\s*$/m);
  const body=clean(end<0?rest:rest.slice(0,end)).replace(/^\s*\* /gm,'');
  assert(body,`Empty solution ${id}`);solutionMap.set(id,body);
 }
}
assert(solutionMap.size===22,'Expected 22 solutions');
const replacement={
4:`한 $x$값에 두 개 이상의 $y$값이 대응하면 함수가 아니다.\nㄱ: $x=3$에 서로 다른 두 $y$값이 대응하므로 함수가 아니다.\nㄴ: 각 $x$값에 하나의 $y$값이 대응하므로 함수이다.\nㄷ: 각 $x$값에 하나의 $y$값이 대응하므로 함수이다.\nㄹ: $x=1$에 여러 $y$값이 대응하므로 함수가 아니다.\n따라서 ㄴ, ㄷ이다.`,
7:String.raw`$y=\frac{1}{x-1}+2$이다.
① 정의역에서 $x=1$은 제외된다.
② 점근선은 $x=1$, $y=2$이다.
③ 두 점근선의 교점에 대하여 점대칭이다.
④ $y=0$이면 $x=\frac12$이다. $x=0$이면 $y=1$이다.
$x<0$이면 $1<y<2$이므로 제2사분면을 지난다.
$0<x<\frac12$ 또는 $x>1$이면 $y>0$이므로 제1사분면을 지난다.
$\frac12<x<1$이면 $y<0$이므로 제4사분면을 지난다.
제3사분면은 지나지 않는다.
⑤ $y=\frac1x$를 오른쪽으로 1, 위로 2만큼 평행이동한 그래프이다.
따라서 옳지 않은 것은 ④이다.`,
10:String.raw`$f(1)=\frac13$이다.
양수 $t$에 대하여 $f(t)>0$이고
$\frac1{f(t)}=\frac{1+2t}{t}=\frac1t+2$이다.
따라서 합성할 때마다 역수는 2씩 증가한다.
처음 값 1의 역수는 1이다.
10번 합성한 값의 역수는 $1+2\times10=21$이다.
따라서 $f^{10}(1)=\frac1{21}$이다.`,
12:String.raw`$a=0$이면 상수함수이므로 제1, 제4사분면을 모두 지날 수 없다.
$a>0$이면 그래프는 오른쪽으로 갈수록 높아진다.
제2사분면의 점보다 제4사분면의 점의 $x$좌표가 크므로 두 사분면을 모두 지나는 것은 불가능하다.
따라서 $a<0$이다.
시작점의 $x$좌표는 $-\frac9a>0$이고 가장 작은 $y$값은 $b$이다.
제4사분면을 지나려면 $b<0$이어야 한다.
$x=0$에서 $y=3+b$이다.
그래프가 감소하므로 제1사분면을 지나려면 $3+b>0$이어야 한다.
이 조건이면 $x=0$의 왼쪽에서도 양수이므로 제2사분면을 지난다.
따라서 $a<0$, $-3<b<0$이다.`,
17:String.raw`$h(x)=|f(x-a)-a|=\left|\frac{a}{x-a+3}+b-a\right|$라 하자.
$h$의 정의역에서 빠지는 값은 $a-3$ 하나이다.
$y$축 대칭이면 정의역도 0을 기준으로 대칭이므로 $a-3=0$이다.
따라서 $a=3$이다.
$x\ne0$에서 $h(x)=h(-x)$이므로
$\left|\frac3x+b-3\right|=\left|-\frac3x+b-3\right|$이다.
양변을 제곱하고 정리하면 $\frac{12(b-3)}x=0$이다.
따라서 $b=3$이다.
$f(b)=f(3)=\frac36+3=\frac72$이다.`,
19:String.raw`(1) 왼쪽으로 1, 아래로 3만큼 평행이동하면
$y=\frac{k}{x+1}-3$이다.
(2) 제1사분면을 지나지 않으려면 모든 $x>0$에서 $y\le0$이어야 한다.
$k<0$이면 $x+1>0$이므로 $y<-3$이다.
$k>0$이면 $x>0$에서 $\frac{k}{x+1}<k$이다.
$k\le3$이면 $y<k-3\le0$이므로 조건을 만족한다.
$k>3$이면 $0<x<\frac{k}{3}-1$에서 $y>0$이므로 조건을 만족하지 않는다.
따라서 $k<0$ 또는 $0<k\le3$이다.`};
const supplements={6:String.raw`$x=3$일 때 최솟값 $-2$에 도달하며 근호 안의 값은 모든 음이 아닌 실수를 취한다.`,11:'세 제곱항은 $a=1$, $b=3$, $c=-1$일 때 동시에 0이 되므로 위 조건은 필요조건이기도 하다.',18:String.raw`정수 $k$에 대하여 $9-4k$와 $37-4k$는 모두 0이 될 수 없으므로 중근인 경우는 없다.`};
let total=0;
const metadataPath=new URL('./palma-h1-meta-connected.json',import.meta.url);
const metadata=JSON.parse(fs.readFileSync(metadataPath,'utf8'));
assert(metadata.items.length===22,'Metadata row count');
const metaById=new Map(metadata.items.map(x=>[x.id,x.fields]));
assert(metaById.size===22,'Metadata duplicate ID');
const allowedMeta=new Set(['curriculum','standardCourse','standardUnitKey','standardUnit','subUnitKey','subUnit','category','difficultyBucket','rpmPrimaryRecordId','problemTypeKey','templateKey','subUnitClassificationDepth','crossConceptKeys','conditionKeys','integrationPattern']);
const qs=heads.map((h,i)=>{
 const id=i+1;assert((h[1]?Number(h[1]):18+Number(h[2]))===id,'Unexpected order');
 let b=raw.slice(h.index+h[0].length,heads[i+1]?.index??raw.length).replace(/^## .*$/gm,'').trim();
 let content,choices=[];
 if(id<=18){const opts=[...b.matchAll(/^([①②③④⑤])\s+(.+)$/gm)];assert(opts.length===5,`Choices ${id}: ${opts.length}`);content=clean(b.slice(0,opts[0].index));choices=opts.map(m=>m[2].trim());}
 else content=`[서술형 ${id-18}] `+clean(b);
 if(id===4)content=content.split(/\n\s*<보기>\s*\n/)[0].trim();
 if(id===18){const old='f(g(x)) - f(x)';assert(content.includes(old),'Q18 expected extraction error not found');content=content.replace(old,'f(g(x)) = f(x)');}
 const score=content.match(/\[(?:총 )?(\d+(?:\.\d+)?)점\]/);assert(score,`Missing points ${id}`);total+=Number(score[1]);
 const q={id,questionType:id<=18?'객관식':'서술형',standardCourse:'공통수학2',layoutTag:'grid',wide:false,tags:[],content,choices,answer:answers[i],solution:replacement[id]??solutionMap.get(id)};
 if(supplements[id])q.solution+='\n'+supplements[id];
 if(id===4)q.image=`assets/images/${key}/q04.png`;
 const fields=metaById.get(id);
 assert(fields && Number.isInteger(fields.difficultyBucket) && fields.difficultyBucket>=1 && fields.difficultyBucket<=5,`Invalid metadata ${id}`);
 for(const [k,v] of Object.entries(fields)){assert(allowedMeta.has(k),`Unexpected metadata field ${k}`);q[k]=v;}
 return q;
});
assert(Math.abs(total-100)<1e-8,`Points ${total}`);
assert(qs.every(q=>q.content&&q.answer&&q.solution),'Empty fields');
assert(qs.filter(q=>q.problemTypeKey&&q.templateKey).length===22,'Expected 22 directly judged PT/TPL');
assert(qs.filter(q=>q.rpmPrimaryRecordId).length===22,'Expected 22 existing RPM primary record IDs');
const js=`window.examTitle = ${JSON.stringify(key)};\n\nwindow.questionBank = ${JSON.stringify(qs,null,2)};\n`;
const sandbox={window:{}};vm.runInNewContext(js,sandbox);assert(sandbox.window.questionBank.length===22,'JS syntax/readback');
if(flag==='--check-only'){console.log('PASS: 22 questions, 90 choices, 100 points, JS parse; no file written.');}
else {assert(!fs.existsSync(out),'Output exists; refusing to overwrite');fs.writeFileSync(out,js,'utf8');console.log('Created '+path.resolve(out));}
