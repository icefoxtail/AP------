const fs=require('fs');
const num=v=>{const s=String(v);if(/^-?\d+$/.test(s))return{kind:'integer',value:s};const [n,d]=s.split('/');return{kind:'rational',numerator:n,denominator:d};};
const P=(id,x,y)=>({id,op:'SOURCE_POINT',inputs:[],args:{coordinates:[num(x),num(y)]},outputType:'POINT',factRole:'GIVEN'});
const pts=[['B',0,0],['s1',0,2],['s2',3,2],['s3',3,4],['s4',7,4],['s5',7,6],['s6',9,6],['t1',17,10],['t2',19,10],['t3',19,12],['A',24,12],['C',24,0],['e1',12,8],['e2',13,8],['e3',14,8]];
const nodes=pts.map(p=>P(...p));
const S=(id,a,b)=>({id,refs:[a,b]});
const segs=[S('r1','B','s1'),S('w1','s1','s2'),S('r2','s2','s3'),S('w2','s3','s4'),S('r3','s4','s5'),S('w3','s5','s6'),S('w9','t1','t2'),S('r10','t2','t3'),S('w10','t3','A'),S('sAC','A','C'),S('sBC','B','C')];
const corners=['s1','s2','s3','s4','s5','s6','t1','t2','t3'];
const plan={capability:'construction-spike-v1',
 mathPlan:{schemaVersion:'construction-spike-v1',realization:{recipeId:'PLANE_FIGURE_v1',unit:'source-length',reflectionEquivalent:false},nodes},
 displayPoints:nodes.map(n=>n.id),
 hiddenPointNames:[...corners,'e1','e2','e3'],
 unmarkedPointNames:corners,
 displaySegments:segs,displayLines:[],displayCircles:[],
 coordinateCanvas:{width:720,height:420},
 planeMarks:{
  equalLengths:[{id:'eqR',count:2,segments:['r1','r2','r3','r10']}],
  dimensions:[
   {id:'dAC',from:'C',to:'A',label:'3',unit:'m',side:'RIGHT',factRole:'GIVEN'},
   {id:'dBC',from:'B',to:'C',label:'7.8',unit:'m',side:'BELOW',factRole:'GIVEN'}
  ]},
 caption:'B에서 A까지 올라가는 계단으로, 높이 AC=3m, 너비 BC=7.8m이고 각 단의 높이는 같으며 가운데 단들은 점으로 생략되어 있다.',
 accessibilityDescription:'왼쪽 아래 B에서 시작해 오른쪽 위 A까지 올라가는 계단이다. 아래 세 단과 맨 위 한 단만 그려지고 그 사이는 점 세 개로 생략되어 있다. 각 단의 세로 높이에는 같은 길이 표시가 있고, A에서 C로 내린 세로선 옆에 3m, B에서 C까지의 바닥선 아래에 7.8m가 쓰여 있다.',
 sourceQuote:'$\overline{\mathrm{AC}} = 3\mathrm{m}$, $\overline{\mathrm{BC}} = 7.8\mathrm{m}$일 때',
 sourceConditions:[
  {id:'c1',condition:'계단의 전체 높이 AC=3m, 전체 너비 BC=7.8m',mappedTo:['planeMarks.dimensions.dAC','planeMarks.dimensions.dBC']},
  {id:'c2',condition:'(가) 각 단의 높이는 같다(원본의 같은 길이 표시)',mappedTo:'planeMarks.equalLengths.eqR'},
  {id:'c3',condition:'(나) 각 단의 폭은 같지 않아도 된다(원본처럼 폭이 다른 예)',mappedTo:['displaySegments.w1','displaySegments.w2','displaySegments.w3','displaySegments.w10']},
  {id:'c4',condition:'원본의 중간 단 생략 점(⋯)',mappedTo:['mathPlan.nodes.e1','mathPlan.nodes.e2','mathPlan.nodes.e3']}
 ],
 newVisualInformation:['위쪽이 잘리고 라벨이 깨진 원본을 계단 모양, 같은 높이 표시, 생략 점, 꼭짓점 A·B·C까지 온전히 다시 그렸다.','발문의 AC=3m, BC=7.8m를 치수선으로 함께 보였다. 그려진 단의 폭은 원본처럼 서로 다른 예시이며 특정 설계를 뜻하지 않는다.']};
const d='D:/AP-par/convert/plans/24_효천고_2학기_기말_고1_수학';fs.mkdirSync(d,{recursive:true});
fs.writeFileSync(d+'/q15-solution.plan.json',JSON.stringify(plan,null,2)+'\n');
