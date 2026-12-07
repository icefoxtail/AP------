import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {checkCycloidPlan,composeCycloidFigure,cycloidFigureSize,cycloidGeometry} from '../production/cycloid-figure-v1.mjs';
import {splitRoleFields} from '../production/problem-mono.mjs';
import {auditCycloid} from '../production/cycloid-observer-v1.mjs';
const base=new URL('../production/plans/',import.meta.url);
const paths=['미적분II_148_사이클로이드_고2_유형은행1/q04-problem.plan.json','미적분II_287_사이클로이드_고2_유형은행1/q01-problem.plan.json'];
const load=i=>splitRoleFields(JSON.parse(fs.readFileSync(new URL(paths[i],base),'utf8').replace(/^\uFEFF/,''))).plan;
test('cycloid rejects invalid physical conditions',()=>{
 const a=load(0),b=load(1);
 assert.throws(()=>checkCycloidPlan({...a,cycloid:{...a.cycloid,anglePi:[2,0]}}));
 assert.throws(()=>checkCycloidPlan({...b,cycloid:{...b.cycloid,height:4}}));
 assert.throws(()=>checkCycloidPlan({...b,cycloid:{...b.cycloid,radius:-2}}));
});
test('extreme rolling angles have an adequate frame',()=>{
 for(const anglePi of [[1,60],[119,60]]){
  const base=load(0),plan={...base,cycloid:{...base.cycloid,anglePi}},model=checkCycloidPlan(plan);
  const {width,height}=cycloidFigureSize(model),{center}=cycloidGeometry(model);
  assert.ok(center[0]-65-0.9>=0 && center[0]+65+0.9<=width);
  assert.ok(center[1]-65-0.9>=0 && center[1]+65+0.9<=height);
  assert.ok(width>520);
 }
 assert.deepEqual(cycloidFigureSize(checkCycloidPlan(load(0))),{width:520,height:240});
 assert.deepEqual(cycloidFigureSize(checkCycloidPlan(load(1))),{width:520,height:240});
});
test('cycloid figures compose and an altered final geometry is detected',async()=>{
 const base=load(0);
 const cases=[load(0),load(1),...[ [1,60],[119,60] ].map(anglePi=>({...base,cycloid:{...base.cycloid,anglePi}}))];
 for(const [i,plan] of cases.entries()){
  const model=checkCycloidPlan(plan);
  const result=await composeCycloidFigure({plan,model,identity:{visualAssetKey:`cycloid-test-${i}`,surface:'PROBLEM_VISUAL'},typographyPolicy:{baseFontPx:18,displayScale:1}});
  assert.equal(result.status,'COMPOSED',JSON.stringify(result.detail));
  assert.equal(result.staticAudit.status,'PASS');
  const changed=result.svg.replace(/(data-role="cycloid" d="M)([\d.]+) 190/, (_,prefix,x)=>`${prefix}${Number(x)+1} 190`);
  assert.notEqual(changed,result.svg);
  assert.equal(auditCycloid(plan,changed).status,'FAIL');
  const clipped=result.svg.replace(/viewBox="0 0 [\d.]+ 240"/, 'viewBox="0 0 520 240"');
  if(i>=2) assert.equal(auditCycloid(plan,clipped).status,'FAIL');
 }
});
