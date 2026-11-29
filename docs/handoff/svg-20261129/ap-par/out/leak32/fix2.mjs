import fs from 'node:fs';
const R=i=>JSON.parse(fs.readFileSync(`plan-${i}.json`,'utf8'));const W=(i,p)=>fs.writeFileSync(`plan-${i}.json`,JSON.stringify(p,null,1));
const frac=(n,d)=>{const g=(a,b)=>b?g(b,a%b):Math.abs(a);if(d<0){n=-n;d=-d}const k=g(n,d)||1;n/=k;d/=k;return d===1?String(n):`${n}/${d}`};
const num=s=>{const [a,b='1']=String(s).split('/');return [Number(a),Number(b)]};
for(const i of [0,6,13,15,17,19,22,24,29]){
 const p=R(i);const g=p.graphPlan;const [c,b,a]=g.pieces[0].coefficients.map(num);
 // x=-b/(2a) ; y=c - b^2/(4a)  with fractions
 const fr=(x)=>x[0]/x[1];const A=fr(a),B=fr(b),C=fr(c);const vx=-B/(2*A),vy=C-B*B/(4*A);
 const s=v=>Number.isInteger(v)?String(v):(()=>{for(let d=2;d<=16;d++){if(Math.abs(v*d-Math.round(v*d))<1e-9)return frac(Math.round(v*d),d)}return String(v)})();
 g.requiredPoints=[...(g.requiredPoints||[]).filter(r=>r.id!=='VX'),{id:'VX',x:s(vx),y:s(vy)}];
 g.coordinateBand={hide:[...new Set([...(g.coordinateBand?.hide||[]),'VX'])]};
 W(i,p);
}
let p=R(11);p.graphPlan.viewport=[-4,4,-4,10];W(11,p);
const O=i=>JSON.parse(fs.readFileSync(`plan-${i}.orig.json`,'utf8'));
const mc=(i,curve,vp,over,cap,acc,newv)=>W(i,{capability:'multi-curve-figure-v1',graphPlan:{family:'multi-curve',viewport:vp,curves:[curve],axisTickValues:over.ticks,overlays:over.ov},caption:cap,accessibilityDescription:acc,newVisualInformation:newv});
const f={hidden:true,reason:'ANSWER',name:'f'};
mc(1,{id:'f',kind:'EXPONENTIAL',base:'2',coefficients:['1','1','-4'],shiftX:'2',domain:['-1','6'],label:f},[-2,7,-5,4],{ticks:{x:[],y:['-4']},ov:{points:[{id:'P',x:'4',y:'0',coordinates:true,unnamed:true}],lines:[{id:'asym',slope:'0',intercept:'-4',style:'DASHED'}]}},'지수함수의 그래프가 점 (4, 0)을 지나고 직선 y = -4가 점근선이다.','좌표평면에 지수함수 곡선과 점선으로 된 수평 점근선 y = -4가 그려져 있고 곡선이 점 (4, 0)을 지난다.',['곡선 위의 점 (4, 0)','점근선 y = -4']);
mc(8,{id:'f',kind:'EXPONENTIAL',base:'1/2',coefficients:['16','1','-4'],domain:['0','5'],label:f},[-1,6,-6,13],{ticks:{x:[],y:['-4']},ov:{points:[{id:'P',x:'2',y:'0',coordinates:true,unnamed:true}],lines:[{id:'asym',slope:'0',intercept:'-4',style:'DASHED'}]}},'함수 y=f(x)의 그래프가 점 (2, 0)을 지나고 직선 y = -4가 점근선이다.','오른쪽으로 갈수록 직선 y = -4에 가까워지는 곡선이 점 (2, 0)을 지난다.',['곡선 위의 점 (2, 0)','점근선 y = -4']);
mc(12,{id:'f',kind:'EXPONENTIAL',base:'4',coefficients:['1','1','3'],shiftX:'1',domain:['-3','2'],label:f},[-4,3,-1,8],{ticks:{x:[],y:['3']},ov:{points:[{id:'P',x:'0',y:'13/4',coordinates:true,unnamed:true}],lines:[{id:'asym',slope:'0',intercept:'3',style:'DASHED'}]}},'점근선이 직선 y = 3이고 점 (0, 13/4)를 지나며 x가 증가할 때 y도 증가하는 그래프이다.','증가하는 곡선과 점선 점근선 y = 3이 그려져 있고, 곡선이 y축 위의 점 (0, 13/4)을 지난다.',['점근선 y = 3','곡선 위의 점 (0, 13/4)']);
mc(26,{id:'f',kind:'EXPONENTIAL',base:'1/2',coefficients:['1','1','-3'],shiftX:'2',domain:['-1','5'],label:f},[-2,6,-4,8],{ticks:{x:[],y:[]},ov:{lines:[{id:'asym',slope:'0',intercept:'-3',style:'DASHED'}]}},'오른쪽으로 갈수록 낮아지며 수평 점근선에 가까워지는 곡선이다.','오른쪽으로 갈수록 낮아지는 곡선이 점선인 수평 점근선에 가까워지고 y축과 한 점에서 만난다.',['감소하는 곡선','수평 점근선']);
