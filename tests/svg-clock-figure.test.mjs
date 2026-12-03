import test from 'node:test';
import assert from 'node:assert/strict';
import {FIGURE_CAPABILITY,checkClockPlan,composeClockFigure,clockLabelSpec} from '../archive/tools/geometry-equation/production/clock-figure-v1.mjs';
const plan={capability:FIGURE_CAPABILITY,clock:{hour:8,minute:20,pClockDegrees:22,names:{center:'O',hour:'A',minute:'B',p:'P'}}};
test('clock plan advances the hour hand and does not expose the calculated angle',()=>{
  assert.deepEqual(checkClockPlan(plan).angles,{hour:250,minute:120,p:22});
  assert.throws(()=>checkClockPlan({...plan,caption:'정답은 65도'}),/CLOCK_TEXT_UNSUPPORTED/);
});
test('composition refuses a missing measured typography policy',async()=>{
  const out=await composeClockFigure();
  assert.equal(out.status,'TYPOGRAPHY_POLICY_INVALID');assert.equal(out.svg,null);assert.equal(out.productionAuthorized,false);
});
test('clock labels include the twelve numerals and four distinct named positions',()=>{
  const labels=clockLabelSpec(checkClockPlan(plan));
  assert.deepEqual(labels.slice(0,12).map(x=>x.text),['1','2','3','4','5','6','7','8','9','10','11','12']);
  assert.deepEqual(labels.slice(12).map(x=>x.text),['A','B','P','O']);
  assert.equal(new Set(labels.map(x=>x.id)).size,16);
});
