// conic problem plans for typebank keys with no plan (written by typebank-fig, 2026-11-29)
const fs=require('fs');const OUT='D:/AP-par/out/typebank-fig/plans/';
const S={
 '031':'기하_031_타원의정의를이용한거리의합의최대최소_고2_유형은행1',
 '033':'기하_033_타원과원2_고2_유형은행1',
 '048':'기하_048_쌍곡선의정의의활용-초점을지나는직선이주_고2_유형은행1',
 '053':'기하_053_쌍곡선과포물선_고2_유형은행1',
 '057':'기하_057_쌍곡선의실생활활용_고2_유형은행1'};
const P={};
P['031/q05']={capability:'ellipse-figure-v1',
 conics:[{id:'c1',kind:'ELLIPSE',center:['0','0'],aSquared:'16',bSquared:'12',major:'X'},{id:'c2',kind:'CIRCLE',center:['2','0'],rSquared:'16',label:'C'}],
 points:[{id:'F',kind:'FOCUS',side:1,curve:'c1'},{id:"F'",kind:'FOCUS',side:-1,curve:'c1'},
  {id:'P',kind:'ON_CONIC',curve:'c1',x:'0',branch:'POS'},{id:'Q',kind:'ON_CONIC',curve:'c2',x:'4',branch:'NEG'}],
 segments:[{id:'sPQ',from:'P',to:'Q'},{id:'sFQ',from:'F',to:'Q'},{id:'sPF',from:'P',to:"F'"}],
 caption:'타원과 초점 F를 중심으로 하고 F′을 지나는 원 C',
 accessibilityDescription:'타원 x²/16+y²/12=1과 초점 F(2,0)을 중심으로 하고 다른 초점 F′(-2,0)을 지나는 원 C, 두 곡선의 교점 P와 원 위의 점 Q를 잇는 선분이 있다.',
 sourceConditions:[{id:'c1',condition:'타원 x²/16+y²/12=1, 초점 F(2,0), F′(-2,0)',mappedTo:['c1','F',"F'"]},{id:'c2',condition:'F를 중심으로 하고 F′을 지나는 원 C(반지름 4)',mappedTo:['c2']},{id:'c3',condition:'원 C와 타원의 교점 P(계산하면 (0,2√3)으로 y축 위; 원문은 제2사분면이라 적음)',mappedTo:['P']},{id:'c4',condition:'원 C 위를 움직이는 점 Q(한 위치)',mappedTo:['Q','sPQ','sFQ','sPF']}],
 newVisualInformation:['Q는 원 위의 한 예 위치(4,-2√3)']};
// 033 q8: circle centred at vertex (-a,0), radius 1, through (0,±b) and far focus F(c,0): a=√3-1, b²=2√3-3, c=2-√3
P['033/q08']={capability:'ellipse-figure-v1',
 conics:[{id:'c1',kind:'ELLIPSE',center:['0','0'],aSquared:'36-18*sqrt(3)',bSquared:'18*sqrt(3)-27',major:'X'},{id:'c2',kind:'CIRCLE',center:['3-3*sqrt(3)','0'],rSquared:'9'}],
 points:[{id:'F',kind:'FOCUS',side:1,curve:'c1'},{id:"F'",kind:'FOCUS',side:-1,curve:'c1'},{id:'A',kind:'VERTEX',side:-1,curve:'c1'},
  {id:'B',kind:'ON_CONIC',curve:'c1',x:'0',branch:'POS'},{id:"B'",kind:'ON_CONIC',curve:'c1',x:'0',branch:'NEG'}],
 segments:[{id:'sAB',from:'A',to:'B'}],
 caption:'타원의 꼭짓점 A를 중심으로 하는 반지름 1인 원',
 accessibilityDescription:'두 초점 F, F′인 타원의 왼쪽 꼭짓점 A를 중심으로 하는 반지름 1인 원이 타원의 두 꼭짓점 B, B′과 초점 F를 지난다.',
 sourceConditions:[{id:'c1',condition:'두 초점 F, F′, 장축 2a인 타원',mappedTo:['c1','F',"F'"]},{id:'c2',condition:'한 꼭짓점 A를 중심으로 하는 반지름 1인 원',mappedTo:['c2','A','sAB']},{id:'c3',condition:'원이 서로 다른 두 꼭짓점과 한 초점을 지남',mappedTo:['B',"B'",'F']}],
 newVisualInformation:['조건을 만족하는 실제 크기로 그리되 a 값은 적지 않음']};
// 048 q4: y=|x|+k through F(5,0) => k=-5; hyperbola x²/16-y²/9=1
P['048/q04']={capability:'ellipse-figure-v1',
 conic:{kind:'HYPERBOLA',center:['0','0'],aSquared:'16',bSquared:'9',transverse:'X'},
 points:[{id:'F',kind:'FOCUS',side:1},{id:'V',kind:'POINT',x:'0',y:'-5',label:false},
  {id:'A',kind:'LINE_CONIC',line:'r',which:1},{id:'B',kind:'LINE_CONIC',line:'r',which:2},
  {id:'C',kind:'LINE_CONIC',line:'q',which:2},{id:'D',kind:'LINE_CONIC',line:'q',which:1}],
 lines:[{id:'r',slope:'1',intercept:'-5',hidden:true},{id:'q',slope:'-1',intercept:'-5',hidden:true}],
 segments:[{id:'vB',from:'V',to:'B'},{id:'vD',from:'V',to:'D'},{id:'sAB',from:'A',to:'B'},{id:'sCF',from:'C',to:'F'},{id:'sDF',from:'D',to:'F'}],
 caption:'쌍곡선과 y=|x|+k의 그래프가 만나는 네 점',
 accessibilityDescription:'쌍곡선 x²/16-y²/9=1과 V자 그래프 y=|x|+k가 x>0에서 A, B, x<0에서 C, D에서 만나고 직선 AB가 초점 F(5,0)을 지나며 선분 CF, DF가 그어져 있다.',
 sourceConditions:[{id:'c1',condition:'쌍곡선 x²/16-y²/9=1, 초점 F(5,0)',mappedTo:['conic','F']},{id:'c2',condition:'y=|x|+k의 두 반직선(F를 지나므로 k=-5인 꼴)',mappedTo:['vB','vD','r','q']},{id:'c3',condition:'교점 A, B(x>0), C, D(x<0), AB=10',mappedTo:['A','B','C','D','sAB']},{id:'c4',condition:'선분 CF, DF',mappedTo:['sCF','sDF']}],
 newVisualInformation:['V자 그래프는 꼭짓점에서 교점까지의 선분으로 그림']};
// 053 q4: k=8, c=12, a²=49, b²=15; parabola y²=80(x+12), vertex A(-12,0), focus F(8,0)
P['053/q04']={capability:'ellipse-figure-v1',
 conics:[{id:'c1',kind:'HYPERBOLA',center:['0','0'],aSquared:'49/16',bSquared:'15/16',transverse:'X'},{id:'c2',kind:'PARABOLA',vertex:['-3','0'],p:'5',axis:'X'}],
 points:[{id:'F',kind:'FOCUS',side:1,curve:'c1'},{id:"F'",kind:'FOCUS',side:-1,curve:'c1'},{id:'A',kind:'VERTEX',curve:'c2'},
  {id:'P',kind:'ON_CONIC',curve:'c1',y:'1',branch:'POS'}],
 segments:[{id:'sPF',from:'P',to:'F'},{id:'sPFp',from:'P',to:"F'"}],
 caption:'초점 F를 공유하는 쌍곡선과 포물선',
 accessibilityDescription:'두 점 F, F′을 초점으로 하는 쌍곡선과 꼭짓점 A, 초점 F인 오른쪽으로 열린 포물선이 있고 쌍곡선 위의 점 P와 두 초점을 잇는 선분이 있다.',
 sourceConditions:[{id:'c1',condition:'초점 F(k,0), F′(-k,0)인 쌍곡선, |PF-PF′|=14',mappedTo:['c1','F',"F'",'P','sPF','sPFp']},{id:'c2',condition:'F를 초점으로 하는 포물선 y²=80(x+c), 꼭짓점 A',mappedTo:['c2','A']},{id:'c3',condition:'AF′:FF′=1:4 (조건을 만족하는 실제 위치로 그림)',mappedTo:['A',"F'",'F']}],
 newVisualInformation:['P는 쌍곡선 위의 한 예 위치']};
P['057/q01']={capability:'ellipse-figure-v1',
 conic:{kind:'HYPERBOLA',center:['0','0'],aSquared:'16',bSquared:'9',transverse:'X'},
 points:[{id:'A',kind:'FOCUS',side:-1},{id:'B',kind:'FOCUS',side:1},{id:'P',kind:'ON_CONIC',y:'3',branch:'POS'},{id:'H',kind:'FOOT',from:'P',onto:'ax',rightAngle:true,label:false}],
 lines:[{id:'ax',y:'0',hidden:true}],
 segments:[{id:'sAB',from:'A',to:'B'},{id:'sPA',from:'P',to:'A'},{id:'sPB',from:'P',to:'B'},{id:'sPH',from:'P',to:'H',dashed:true}],
 caption:'두 기지국과 거리의 차가 일정한 배의 위치',
 accessibilityDescription:'x축 위 두 기지국 A(-50,0), B(50,0) 사이가 100 km이고, 두 기지국까지 거리의 차가 80 km인 곡선 위 제1사분면의 배 P가 해안선에서 30 km 떨어져 있다.',
 sourceConditions:[{id:'c1',condition:'AB=100 km, 해안선을 x축',mappedTo:['A','B','sAB']},{id:'c2',condition:'거리의 차 80 km인 배의 경로',mappedTo:['conic','sPA','sPB']},{id:'c3',condition:'해안선에서 30 km, 제1사분면',mappedTo:['P','H','sPH']}],
 newVisualInformation:['배의 좌표는 적지 않음','10 km를 1칸으로 줄여 그림']};
P['057/q02']={capability:'ellipse-figure-v1',
 conic:{kind:'HYPERBOLA',center:['0','0'],aSquared:'1',bSquared:'8',transverse:'X'},
 points:[{id:'A',kind:'FOCUS',side:1},{id:'B',kind:'FOCUS',side:-1},{id:'O',kind:'ORIGIN'},{id:'P',kind:'ON_CONIC',x:'3',sign:'POS'}],
 segments:[{id:'sAB',from:'B',to:'A'},{id:'sPA',from:'P',to:'A'},{id:'sPB',from:'P',to:'B'}],
 caption:'두 기지와 거리의 차가 일정한 배',
 accessibilityDescription:'두 기지 A(30,0), B(-30,0) 사이가 60 km이고 거리의 차가 20 km인 곡선 위의 배 P에서 기지 A로 그은 선분 PA가 x축에 수직이다.',
 sourceConditions:[{id:'c1',condition:'AB=60 km, 중점 O',mappedTo:['A','B','O','sAB']},{id:'c2',condition:'거리의 차 20 km인 배의 경로',mappedTo:['conic','sPB']},{id:'c3',condition:'PA가 x축에 수직, P의 y좌표 양수',mappedTo:['P','sPA']}],
 newVisualInformation:['P의 좌표는 적지 않음']};
P['057/q03']={capability:'ellipse-figure-v1',
 conic:{kind:'HYPERBOLA',center:['0','0'],aSquared:'9',bSquared:'27',transverse:'X'},
 points:[{id:'A',kind:'FOCUS',side:1},{id:'B',kind:'FOCUS',side:-1},{id:'O',kind:'ORIGIN'}],
 segments:[{id:'sAB',from:'B',to:'A'}],
 caption:'두 기지로부터 거리의 차가 일정한 배의 경로',
 accessibilityDescription:'x축 위 두 기지 A, B 사이가 120 km이고 중점이 원점 O이며 두 기지까지 거리의 차가 일정한 배의 경로가 곡선으로 그려져 있다.',
 sourceConditions:[{id:'c1',condition:'AB=120 km, 중점 O',mappedTo:['A','B','O','sAB']},{id:'c2',condition:'거리의 차가 일정한 배의 경로',mappedTo:['conic']}],
 newVisualInformation:['곡선의 식은 적지 않음(정답)']};
for(const [k,v] of Object.entries(P)){const [n,q]=k.split('/');const d=OUT+S[n];fs.mkdirSync(d,{recursive:true});fs.writeFileSync(d+'/'+q+'-problem.plan.json',JSON.stringify(v,null,1)+'\n');}
console.log(Object.keys(P).length);
