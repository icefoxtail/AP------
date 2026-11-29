const I=v=>({kind:'integer',value:String(v)});
const ex=(op,...a)=>({kind:'expression',op,args:a});
const s3=ex('sqrt',I(3));
const pt=(id,x,y,role='GIVEN')=>({id,op:'SOURCE_POINT',inputs:[],args:{coordinates:[x,y]},outputType:'POINT',factRole:role});
// A=(0,0) C=(13,0) D=(13/2,13√3/2) B=(77/13,-28√3/13) O=(13/2,13√3/6)
const nodes=[
 pt('A',I(0),I(0)),
 pt('B',ex('div',I(77),I(13)),ex('div',ex('mul',I(-28),s3),I(13))),
 pt('C',I(13),I(0)),
 pt('D',ex('div',I(13),I(2)),ex('div',ex('mul',I(13),s3),I(2))),
 pt('O',ex('div',I(13),I(2)),ex('div',ex('mul',I(13),s3),I(6)),'DERIVED_INTERMEDIATE'),
 {id:'circ',op:'CIRCLE_CENTER_RADIUS',inputs:['O'],args:{radius:ex('div',ex('mul',I(13),s3),I(3))},outputType:'CIRCLE',factRole:'DERIVED_INTERMEDIATE'}
];
const seg=(id,a,b)=>({id,refs:[a,b]});
const plan={capability:'construction-spike-v1',
 mathPlan:{schemaVersion:'construction-spike-v1',realization:{recipeId:'PLANE_FIGURE_v1',unit:'source-length',reflectionEquivalent:false},nodes},
 displayPoints:['A','B','C','D','O'],hiddenPointNames:['O'],displayLines:[],displayCircles:['circ'],
 displaySegments:[seg('sAB','A','B'),seg('sBC','B','C'),seg('sCD','C','D'),seg('sDA','D','A'),{id:'sAC',refs:['A','C'],dashed:true}],
 planeMarks:{
  expressionLabels:[{id:'tAB',ownerSegment:'sAB',text:'7'},{id:'tBC',ownerSegment:'sBC',text:'8'},{id:'tCD',ownerSegment:'sCD',text:'13'},{id:'tDA',ownerSegment:'sDA',text:'13'},{id:'tAC',ownerSegment:'sAC',text:'13'}],
  angles:[{id:'aB',refs:['A','B','C'],value:120,label:'120',arcs:1,side:'INNER',factRole:'DERIVED_INTERMEDIATE'},{id:'aD',refs:['A','D','C'],value:60,label:'60',arcs:1,side:'INNER',factRole:'DERIVED_INTERMEDIATE'}]
 },
 caption:'원에 내접하는 사각형 ABCD에서 AC=13이면 삼각형 ACD는 정삼각형이고 각 B=120도, 각 D=60도이다.',
 sourceConditions:[{id:'c1',condition:'AB=7, BC=8, CD=DA=13, AC=13, 각 B=120도, 각 D=60도인 원에 내접하는 사각형.',mappedTo:['mathPlan.nodes','displaySegments','planeMarks','caption']}],
 newVisualInformation:['대각선 AC=13과 마주 보는 두 각 120도, 60도를 함께 보인다.'],
 coordinateCanvas:{width:420,height:420}};
require('fs').writeFileSync('q12-solution.plan.json',JSON.stringify(plan,null,2));
