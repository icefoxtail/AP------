import test from 'node:test';
import assert from 'node:assert/strict';
import {pythonWorker} from '../production/worker.mjs';
import {specFor} from '../production/phase2.mjs';
import {pointRingDisplayOk} from '../production/construction-candidate-svg-v1.mjs';
import {int,node} from './construction-v1-fixture.mjs';
const ids=['O',...Array.from({length:9},(_,i)=>[i%3,Math.floor(i/3)]).filter(([x,y])=>x||y).map(([x,y])=>`P${x}${y}`)];
const nodes=[{...node('O','NORMALIZATION_ORIGIN',[],'POINT',{}),factRole:'DERIVED_INTERMEDIATE'},{...node('X','NORMALIZATION_AXIS',[],'POINT',{length:int(1)}),factRole:'DERIVED_INTERMEDIATE'},...ids.slice(1).map(id=>node(id,'SOURCE_POINT',[],'POINT',{coordinates:[int(Number(id[1])),int(Number(id[2]))]}))];
const graph={schemaVersion:'construction-spike-v1',realization:{recipeId:'SOURCE_COORDINATE_AXES_v1',unit:'source-coordinate',reflectionEquivalent:false},nodes};
const base=()=>({capability:'construction-spike-v1',mathPlan:structuredClone(graph),displayPoints:ids,hiddenPointNames:ids,displaySegments:[],displayLines:[],displayCircles:[],axisTickValues:{x:[],y:[]},caption:'고리가 있는 점은 반드시 포함한다',sourceConditions:[{id:'source',condition:'3×3 격자점',mappedTo:ids}],newVisualInformation:['고리로 필수점을 나타낸다']});
test('q18 required points have explicit ring semantics and opt-out is unchanged',async()=>{
 const model=await pythonWorker({action:'construction',graph},{timeoutMs:90000});assert.equal(model.status,'OK',JSON.stringify(model.result));
 const get=p=>specFor(p,model.result,'point-ring-q18');
 const plain=get(base());assert.ok(plain.objects.filter(o=>o.kind==='POINT').every(o=>o.pointRing===undefined));
 const p=base();p.planeMarks={pointRings:{points:['O','P10','P20'],meaning:'반드시 포함'}};
 const result=get(p);assert.deepEqual(result.objects.filter(o=>o.pointRing).map(o=>o.id).sort(),['O','P10','P20']);
 for(const [change,pattern] of [
  [q=>q.planeMarks.pointRings.points.push('O'),/POINT_RINGS_INVALID/],
  [q=>q.planeMarks.pointRings.points.push('NOPE'),/POINT_RING_TARGET_INVALID/],
  [q=>q.caption='세 점은 포함한다',/POINT_RINGS_INVALID/],
  [q=>q.unmarkedPointNames=['P10'],/POINT_RING_TARGET_INVALID/],
 ]){const q=structuredClone(p);change(q);assert.throws(()=>get(q),pattern);}
});
test('ring physical display threshold fails closed',()=>{
 assert.equal(pointRingDisplayOk(0.5),true);assert.equal(pointRingDisplayOk(390/720),true);
 for(const scale of [0,0.499,NaN,Infinity])assert.equal(pointRingDisplayOk(scale),false);
});
