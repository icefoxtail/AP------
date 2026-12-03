import test from 'node:test';import assert from 'node:assert/strict';import fs from 'node:fs';
import {checkStateTransitionPlan,composeStateTransitionFigure} from '../production/state-transition-v1.mjs';
const plan=JSON.parse(fs.readFileSync(new URL('../ops/golden/item160statetransition/plan.json',import.meta.url),'utf8'));
test('source recurrence generates the expected nine directed transitions',()=>{
 const m=checkStateTransitionPlan(plan);const got=m.model.edges.map(e=>[e.from,e.to,e.operation]);const expected=[[2,4,'ADD'],[4,6,'ADD'],[6,2,'DIVIDE'],[10,12,'ADD'],[12,4,'DIVIDE'],[16,18,'ADD'],[18,6,'DIVIDE'],[36,12,'DIVIDE'],[54,18,'DIVIDE']];assert.deepEqual(got,expected);assert.deepEqual(m.model.cycle,[2,4,6]);
 assert.throws(()=>checkStateTransitionPlan({...plan,state:{...plan.state,states:plan.state.states.filter(n=>n!==4)}}),/STATE_TRANSITION_OUTSIDE/);
 assert.throws(()=>checkStateTransitionPlan({...plan,state:{...plan.state,states:[...plan.state.states,6]}}),/STATE_DUPLICATE/);
 assert.throws(()=>checkStateTransitionPlan({...plan,state:{...plan.state,sides:{10:0}}}),/STATE_SIDES_INVALID/);
});
test('composer denies untrusted/problem callers before any browser or asset work',async()=>{
 const model=checkStateTransitionPlan(plan);for(const [surface,item,code] of [['PROBLEM_VISUAL',{figureRole:'problem'},'STATE_EXPLICIT_SOLUTION_ITEM_REQUIRED'],['SOLUTION_VISUAL',{},'STATE_EXPLICIT_SOLUTION_ITEM_REQUIRED'],['PROBLEM_VISUAL',{figureRole:'solution'},'STATE_ROLE_CONFLICT']]){const r=await composeStateTransitionFigure({plan,model,item,identity:{surface},typographyPolicy:{baseFontPx:30,displayScale:1}});assert.equal(r.status,code);assert.equal(r.svg,null);}
});
test('explicit solution role gets past role guard but still validates typography',async()=>{const model=checkStateTransitionPlan(plan);const r=await composeStateTransitionFigure({plan,model,item:{figureRole:'solution'},identity:{surface:'SOLUTION_VISUAL'},typographyPolicy:{baseFontPx:NaN,displayScale:1}});assert.equal(r.status,'STATE_TYPOGRAPHY_UNSUPPORTED');assert.equal(r.svg,null);});
import {standaloneKindFor} from '../production/standalone-kinds.mjs';
test('registered distinct opt-in does not replace existing figure kinds',()=>{assert.equal(standaloneKindFor('state-transition-figure-v1').name,'state-transition');assert.equal(standaloneKindFor('decision-flowchart-figure-v1').name,'decision-flow');assert.equal(standaloneKindFor('lattice-path-figure-v1').name,'lattice');});
