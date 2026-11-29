const fs=require('fs');
const num=v=>{const s=String(v);if(/^-?\d+$/.test(s))return{kind:'integer',value:s};const [n,d]=s.split('/');return{kind:'rational',numerator:n,denominator:d};};
const P=(id,x,y)=>({id,op:'SOURCE_POINT',inputs:[],args:{coordinates:[num(x),num(y)]},outputType:'POINT',factRole:'GIVEN'});
const base=(nodes,segs,extra)=>Object.assign({capability:'construction-spike-v1',mathPlan:{schemaVersion:'construction-spike-v1',realization:{recipeId:'PLANE_FIGURE_v1',unit:'source-length',reflectionEquivalent:false},nodes},displayPoints:nodes.map(n=>n.id),hiddenPointNames:nodes.map(n=>n.id),hiddenPointStyle:'NONE',displaySegments:segs,displayLines:[],displayCircles:[]},extra);
// ---- shelf (21 강남 q21)
{
 const pts=[['a0',0,0],['a1',3,0],['a2',6,0],['a3',9,0],['b0',0,3],['b3',9,3],['c0',0,6],['c3',9,6],['d0',0,9],['d1',3,9],['d2',6,9],['d3',9,9],['e0','2/5','49/5'],['e3','47/5','49/5'],['f3','47/5','4/5']];
 const nodes=pts.map(p=>P(...p));
 const S=(id,a,b)=>({id,refs:[a,b]});
 const segs=[S('sBot','a0','a3'),S('sTop','d0','d3'),S('sL','a0','d0'),S('sR','a3','d3'),S('sV1','a1','d1'),S('sV2','a2','d2'),S('sH1','b0','b3'),S('sH2','c0','c3'),S('sTopL','d0','e0'),S('sTopB','e0','e3'),S('sTopR','d3','e3'),S('sSide','e3','f3'),S('sSideB','a3','f3')];
 const T=(id,x,y,t)=>({id,at:[x,y],text:t,labelKind:'TEXT',factRole:'GIVEN'});
 const plan=base(nodes,segs,{coordinateCanvas:{width:620,height:520},planeMarks:{textLabels:[T('p1',1.5,7.5,'화분'),T('p2',4.5,7.5,'화분'),T('p3',7.5,7.5,'화분'),T('p4',1.5,4.5,'화분'),T('p5',4.5,4.5,'화분'),T('p6',7.5,1.5,'화분'),T('f3l',11,7.5,'3층'),T('f2l',11,4.5,'2층'),T('f1l',11,1.5,'1층')]},
  caption:'가로 3칸, 세로 3층으로 이루어진 9칸 진열장이다. 원본처럼 3층에 화분 3개, 2층에 2개, 1층에 1개를 놓은 예를 보인다.',
  accessibilityDescription:'정사각형 진열장이 가로 3칸, 세로 3층의 9칸으로 나뉘어 있고 위판과 오른쪽 옆판이 비스듬히 보인다. 오른쪽에 위에서부터 3층, 2층, 1층이 쓰여 있다. 3층 세 칸, 2층 왼쪽 두 칸, 1층 오른쪽 한 칸에 화분이 있다.',
  sourceQuote:'오른쪽 그림과 같이 9칸으로 이루어진 진열장이 있다.',
  sourceConditions:[{id:'c1',condition:'9칸(3층×3칸) 진열장',mappedTo:['displaySegments']},{id:'c2',condition:'오른쪽의 층 이름 3층·2층·1층',mappedTo:['planeMarks.textLabels.f3l','planeMarks.textLabels.f2l','planeMarks.textLabels.f1l']},{id:'c3',condition:'원본 그림의 화분 배치 예(3층 3개, 2층 2개, 1층 1개)',mappedTo:['planeMarks.textLabels.p1','planeMarks.textLabels.p6']}],
  newVisualInformation:['얼룩으로 뭉개진 원본의 화분 그림을 "화분" 글자로 바꾸어 칸과 층이 또렷이 보이게 했다.','원본의 칸 구성, 층 이름, 화분 배치 예를 그대로 옮겼고 새 정보는 넣지 않았다.']});
 const d='D:/AP-par/convert/plans/21_강남여고_2학기_기말_고1_기출';fs.mkdirSync(d,{recursive:true});
 fs.writeFileSync(d+'/q21-problem.plan.json',JSON.stringify(plan,null,2)+'\n');
}
// ---- chairs (21 강남 q24)
{
 const nodes=[],segs=[];const S=(id,a,b)=>segs.push({id,refs:[a,b]});
 const add=(id,x,y)=>nodes.push(P(id,x,y));
 // bench: top surface y=0 from x=0 to 30, legs down to y=-2.4
 add('bL',0,0);add('bR',30,0);add('bLd',0,-12/5);add('bRd',30,-12/5);
 add('bL2','1/2','-1/2');add('bR2','59/2','-1/2');add('bLd2','1/2','-12/5');add('bRd2','59/2','-12/5');
 S('sBench','bL','bR');S('sLegL','bL','bLd');S('sLegR','bR','bRd');S('sBench2','bL2','bR2');S('sLegL2','bL2','bLd2');S('sLegR2','bR2','bRd2');S('sFootL','bLd','bLd2');S('sFootR','bRd','bRd2');
 for(let i=0;i<6;i++){
  const c=2.5+5*i; // chair centre x
  const g=(a,b)=>b?g(b,a%b):Math.abs(a);const f=v=>{const t=Math.round(v*10);const q=g(t,10);return 10/q===1?String(t/q):(t/q)+'/'+(10/q);};
  const k=`c${i+1}`;
  // seat cushion rectangle: x c±2.2, y 0..1
  add(k+'s1',f(c-2.2),'0');add(k+'s2',f(c+2.2),'0');add(k+'s3',f(c+2.2),'1');add(k+'s4',f(c-2.2),'1');
  S(k+'sb',k+'s2',k+'s3');S(k+'sc',k+'s3',k+'s4');S(k+'sd',k+'s4',k+'s1');
  // posts: x c±1, y 1..3.4
  add(k+'p1',f(c-1),'1');add(k+'p2',f(c+1),'1');add(k+'p3',f(c-1),'17/5');add(k+'p4',f(c+1),'17/5');
  S(k+'pa',k+'p1',k+'p3');S(k+'pb',k+'p2',k+'p4');
  // backrest rectangle: x c±2.2, y 3.4..6
  add(k+'r1',f(c-2.2),'17/5');add(k+'r2',f(c+2.2),'17/5');add(k+'r3',f(c+2.2),'6');add(k+'r4',f(c-2.2),'6');
  S(k+'ra',k+'r1',k+'r2');S(k+'rb',k+'r2',k+'r3');S(k+'rc',k+'r3',k+'r4');S(k+'rd',k+'r4',k+'r1');
 }
 const plan=base(nodes,segs,{coordinateCanvas:{width:720,height:340},
  caption:'의자 6개가 받침대 위에 한 줄로 나란히 놓인 그림이다.',
  accessibilityDescription:'긴 받침대 위에 같은 모양의 의자 6개가 왼쪽에서 오른쪽으로 일정한 간격으로 한 줄로 놓여 있다. 각 의자는 아래 방석, 두 기둥, 위 등받이로 되어 있다.',
  sourceQuote:'그림과 같이 의자 6개가 나란히 설치되어 있다.',
  sourceConditions:[{id:'c1',condition:'의자 6개가 한 줄로 나란히 설치되어 있다.',mappedTo:['displaySegments']},{id:'c2',condition:'원본처럼 의자들이 하나의 받침대 위에 있다.',mappedTo:['displaySegments.sBench','displaySegments.sBench2']}],
  newVisualInformation:['뭉개진 원본의 의자 6개를 같은 모양의 선 그림으로 다시 그려 의자의 개수와 한 줄 배치가 또렷이 보이게 했다.','원본에 없는 번호·사람·정답 정보는 넣지 않았다.']});
 const d='D:/AP-par/convert/plans/21_강남여고_2학기_기말_고1_기출';
 fs.writeFileSync(d+'/q24-problem.plan.json',JSON.stringify(plan,null,2)+'\n');
 console.log('chair nodes',nodes.length,'segs',segs.length);
}
