import {test} from 'node:test';
import assert from 'node:assert/strict';
import {calloutEntries,calloutExtentPoints,calloutPointIds,calloutSpec} from '../production/plane-callouts.mjs';
import {pointNameModel} from '../production/point-names.mjs';
import {specFor} from '../production/phase2.mjs';

const height=15*Math.sqrt(3)/2;
const points=Object.fromEntries(Object.entries({
  B:[0,0], A:[8,0], C:[7.5,height], P:[7.6,0.8*height], Q:[7.6,0],
}).map(([id,approximation])=>[id,{approximation}]));
const bounds={xMin:0,xMax:8,yMin:0,yMax:height};
const detail={id:'zoom',kind:'DETAIL',focus:['A','Q'],segments:['sAB','sAC','sPQ'],rightAngle:'raQ',
  window:[6.6,8.6,-0.7,2.6],scale:4,gap:1.5};
const makePlan=(row=detail)=>({
  mathPlan:{realization:{recipeId:'PLANE_FIGURE_v1'},nodes:Object.keys(points).map(id=>({id,factRole:'GIVEN'}))},
  displaySegments:[
    {id:'sAB',refs:['A','B']},{id:'sAC',refs:['A','C']},{id:'sPQ',refs:['P','Q'],dashed:true,emphasis:'BOLD'},
  ],
  rightAngles:[{id:'raQ',refs:['B','Q','P']}],
  hiddenPointNames:['Q'],
  planeMarks:{callouts:[row],textLabels:[{id:'qFoot',at:'Q',text:'Q',labelKind:'MATH'}]},
});
const entries=plan=>calloutEntries(plan,points,bounds,new Set(plan.hiddenPointNames));
const close=(actual,expected)=>assert.ok(Math.abs(actual-expected)<1e-8,'expected '+expected+', got '+actual);

test('DETAIL crop preserves the A–Q gap, separate PQ and AC, original styles, and the named square owner',()=>{
  const plan=makePlan(), results=entries(plan), [result]=results;
  assert.deepEqual(calloutPointIds(plan),['zoom__A','zoom__Q']);
  close(result.local.A[0]-result.local.Q[0],1.6);
  close(result.local.A[1]-result.local.Q[1],0);
  close(calloutExtentPoints(results)[0][0],9.5);
  const shape=calloutSpec(plan,{},results,pointNameModel(plan,Object.keys(points)));
  const objects=Object.fromEntries(shape.objects.map(object=>[object.id,object]));
  assert.equal(objects.zoom__Q.name,'Q');
  assert.deepEqual(objects.zoom__g1.from,points.Q.approximation);
  const ac=objects['zoom__crop-sAC'], pq=objects['zoom__crop-sPQ'];
  close(ac.to[1],pq.from[1]);
  assert.ok(ac.to[0]-pq.from[0]>1);
  assert.equal(pq.dash,true);
  assert.equal(pq.emphasis,'BOLD');
  assert.deepEqual(objects.zoom__square.refs,['zoom__ray1','zoom__Q','zoom__ray2']);
  assert.equal(objects.zoom__square.squareSize,22);
  assert.equal(objects.zoom__ray1.marker,'NONE');
});

test('DETAIL authoring rejects geometry that cannot be verified as the original detail',()=>{
  assert.throws(()=>entries(makePlan({...detail,window:[7.7,8.6,-.7,2.6]})),/DETAIL_CALLOUT_FOCUS_OUTSIDE_WINDOW:zoom:Q/);
  const unnamed=makePlan();
  unnamed.planeMarks.textLabels=[];
  assert.throws(()=>entries(unnamed),/DETAIL_CALLOUT_FOCUS_NOT_DRAWN:zoom:Q/);
  assert.throws(()=>entries(makePlan({...detail,segments:['sAB','sAC']})),/DETAIL_CALLOUT_RIGHT_ANGLE_SEGMENT_MISSING:zoom:P/);
  assert.throws(()=>entries(makePlan({...detail,scale:7})),/DETAIL_CALLOUT_SCALE_INVALID/);
  const twice=makePlan();
  twice.planeMarks.callouts.push({...detail,id:'zoom2'});
  assert.throws(()=>entries(twice),/DETAIL_CALLOUT_COUNT_INVALID/);
});

test('existing SEGMENT callout stays on its prior naming and placement path',()=>{
  const plan=makePlan({id:'along',kind:'SEGMENT',path:['A','B'],scale:2});
  const [result]=entries(plan);
  assert.deepEqual(calloutPointIds(plan),['along__A','along__B']);
  assert.equal(result.squareAngleId,undefined);
  close(Math.abs(result.local.A[0]-result.local.B[0]),16);
});


test('official construction spec registers the DETAIL square and retains the original square and geometry',()=>{
  const plan=makePlan();
  plan.capability='construction-spike-v1';
  plan.caption='수선의 발 부근 확대';
  plan.mathPlan.nodes.find(node=>node.id==='Q').factRole='DERIVED_INTERMEDIATE';
  const model={coordinateMode:'PLANE_FIGURE',points,lines:{},circles:{}};
  const spec=specFor(plan,model,'detail-test');
  assert.deepEqual(spec.displayFacts.squareAngleIds,['raQ','zoom__square']);
  const visible=spec.objects.filter(object=>object.kind==='POINT'&&object.marker!=='NONE').map(object=>object.id);
  assert.deepEqual(visible,['B','A','C','P','Q','zoom__A','zoom__Q']);
  assert.ok(spec.viewport.xMax>16);
  plan.planeMarks.callouts=[];
  assert.throws(()=>specFor(plan,model,'detail-test'),/CALLOUTS_INVALID/);
  delete plan.planeMarks.callouts;
  const ordinary=specFor(plan,model,'detail-test');
  assert.deepEqual(ordinary.displayFacts.squareAngleIds,['raQ']);
  assert.ok(ordinary.viewport.xMax<spec.viewport.xMax);
});
