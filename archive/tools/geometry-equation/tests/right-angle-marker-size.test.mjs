import {test} from 'node:test';
import assert from 'node:assert/strict';
import {specFor} from '../production/phase2.mjs';

const exact=value=>({kind:'integer',value:String(value)});
const point=(id,xy)=>({id,op:'SOURCE_POINT',inputs:[],args:{coordinates:xy.map(exact)},outputType:'POINT',factRole:'GIVEN'});
const points={C:[0,4],R:[0,0],P:[5,0]};
const model={coordinateMode:'PLANE_FIGURE',
  points:Object.fromEntries(Object.entries(points).map(([id,approximation])=>[id,{approximation}])),lines:{},circles:{}};
function plan(){
  return {capability:'construction-spike-v1',caption:'수선의 발',
    mathPlan:{schemaVersion:'construction-spike-v1',realization:{recipeId:'PLANE_FIGURE_v1',unit:'source-length',reflectionEquivalent:false},
      nodes:Object.entries(points).map(([id,xy])=>point(id,xy))},
    displaySegments:[{id:'sRC',refs:['R','C']},{id:'sRP',refs:['R','P']}],
    rightAngles:[{id:'raR',refs:['C','R','P']}]};
}

test('right-angle markerSize opts into the existing larger dark square without moving the model or frame',()=>{
  const ordinary=plan();
  const base=specFor(ordinary,model,'fixture');
  const larger=structuredClone(ordinary);
  larger.rightAngles[0].markerSize=22;
  const changed=specFor(larger,model,'fixture');
  const mark=changed.objects.find(o=>o.id==='raR');
  assert.equal(mark.squareSize,22);
  assert.deepEqual(mark.refs,['C','R','P']);
  delete mark.squareSize;
  assert.deepEqual(changed,base);
});

test('only bounded integer markerSize values are accepted for plane figures',()=>{
  for(const bad of [null,false,'22',13,14.1,29]){
    const input=plan();
    input.rightAngles[0].markerSize=bad;
    assert.throws(()=>specFor(input,model,'fixture'),/RIGHT_ANGLE_MARKER_SIZE_INVALID:raR/);
  }
  for(const size of [14,28]){
    const input=plan();
    input.rightAngles[0].markerSize=size;
    assert.equal(specFor(input,model,'fixture').objects.find(o=>o.id==='raR').squareSize,size);
  }
});
