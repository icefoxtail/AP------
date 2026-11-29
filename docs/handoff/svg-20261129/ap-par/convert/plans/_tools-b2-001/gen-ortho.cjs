const fs=require('fs');
const I=v=>({kind:'integer',value:String(v)});
const P=(id,x,y,role='GIVEN')=>({id,op:'SOURCE_POINT',inputs:[],args:{coordinates:[I(x),I(y)]},outputType:'POINT',factRole:role});
const N=(id,op,inputs,outputType,role)=>({id,op,inputs,args:{},outputType,factRole:role});
const nodes=[
 {id:'O',op:'NORMALIZATION_ORIGIN',inputs:[],args:{},outputType:'POINT',factRole:'GIVEN'},
 {id:'U',op:'NORMALIZATION_AXIS',inputs:[],args:{length:I(1)},outputType:'POINT',factRole:'DERIVED_INTERMEDIATE'},
 P('A',1,2),P('B',7,5),P('C',4,8),
 N('lBC','LINE_THROUGH',['B','C'],'LINE','DERIVED_INTERMEDIATE'),
 N('lAB','LINE_THROUGH',['A','B'],'LINE','DERIVED_INTERMEDIATE'),
 N('D','PERPENDICULAR_FOOT',['A','lBC'],'POINT','DERIVED_INTERMEDIATE'),
 N('E','PERPENDICULAR_FOOT',['C','lAB'],'POINT','DERIVED_INTERMEDIATE'),
 N('lAD','LINE_THROUGH',['A','D'],'LINE','DERIVED_INTERMEDIATE'),
 N('lCE','LINE_THROUGH',['C','E'],'LINE','DERIVED_INTERMEDIATE'),
 {id:'H',op:'LINE_INTERSECTION',inputs:['lAD','lCE'],args:{},outputType:'POINT',factRole:'CONCLUSION'},
 P('Ax',1,0,'DERIVED_INTERMEDIATE'),P('Ay',0,2,'DERIVED_INTERMEDIATE'),
 P('Bx',7,0,'DERIVED_INTERMEDIATE'),P('By',0,5,'DERIVED_INTERMEDIATE'),
 P('Cx',4,0,'DERIVED_INTERMEDIATE'),P('Cy',0,8,'DERIVED_INTERMEDIATE')
];
const S=(id,a,b,dashed)=>dashed?{id,refs:[a,b],dashed:true}:{id,refs:[a,b]};
const guides=['Ax','Ay','Bx','By','Cx','Cy'];
const plan={capability:'construction-spike-v1',
 mathPlan:{schemaVersion:'construction-spike-v1',realization:{recipeId:'SOURCE_COORDINATE_AXES_v1',unit:'source-coordinate',reflectionEquivalent:false},nodes},
 axisTickValues:{x:['1','4','7'],y:['2','5','8']},
 displayPoints:['O','A','B','C','H','D','E',...guides],
 hiddenPointNames:['D','E',...guides],
 unmarkedPointNames:['D','E',...guides],
 displayLines:[],displayCircles:[],
 displaySegments:[S('sAB','A','B'),S('sBC','B','C'),S('sCA','C','A'),S('sAD','A','D'),S('sCE','C','E'),
  S('gAx','A','Ax',1),S('gAy','A','Ay',1),S('gBx','B','Bx',1),S('gBy','B','By',1),S('gCx','C','Cx',1),S('gCy','C','Cy',1)],
 rightAngles:[{id:'rE',refs:['C','E','B']},{id:'rD',refs:['A','D','B']}],
 coordinateLabels:['H'],
 coordinateCanvas:{width:640,height:600},
 caption:'세 점 A(1,2), B(7,5), C(4,8)을 꼭짓점으로 하는 삼각형 ABC에서 A, C에서 각각 변 BC, 변 AB에 내린 수선이 점 H(5,6)에서 만난다.',
 accessibilityDescription:'좌표평면에 삼각형 ABC가 있고 각 꼭짓점에서 두 축으로 점선이 내려와 x축의 1, 4, 7과 y축의 2, 5, 8을 가리킨다. A에서 변 BC에 내린 수선과 C에서 변 AB에 내린 수선이 그려져 있고 두 수선의 발에 직각 표시가 있으며, 두 수선의 교점 H(5,6)가 표시되어 있다.',
 sourceQuote:'두 점 $A$, $C$에서 각각 변 $BC$, 변 $AB$에 내린 수선의 교점을 $H$라 하자.',
 sourceConditions:[
  {id:'c1',condition:'A(1,2), B(7,5), C(4,8) (원본의 점선 눈금 1, 4, 7과 2, 5, 8)',mappedTo:['mathPlan.nodes.A','mathPlan.nodes.B','mathPlan.nodes.C','axisTickValues','displaySegments.gAx']},
  {id:'c2',condition:'A에서 변 BC에 내린 수선, C에서 변 AB에 내린 수선',mappedTo:['mathPlan.nodes.D','mathPlan.nodes.E','displaySegments.sAD','displaySegments.sCE','rightAngles']},
  {id:'c3',condition:'두 수선의 교점 H=(5,6)',mappedTo:['mathPlan.nodes.H','coordinateLabels']}
 ],
 newVisualInformation:['깨진 픽셀로 훼손된 원본의 직각 표시를 두 수선의 발 모두에 정확히 다시 그렸다.','해설이 구한 H의 좌표 (5,6)를 점 곁에 함께 보였다.']};
const d='D:/AP-par/convert/plans/25_금당고_2학기_중간_고1_기출';fs.mkdirSync(d,{recursive:true});
fs.writeFileSync(d+'/q14-solution.plan.json',JSON.stringify(plan,null,2)+'\n');
