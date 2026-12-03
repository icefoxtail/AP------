import test from 'node:test';import assert from 'node:assert/strict';import fs from 'node:fs';import path from 'node:path';import {renderPlan} from '../production/render-plan.mjs';
const plan=JSON.parse(fs.readFileSync(new URL('../ops/golden/item160statetransition/plan.json',import.meta.url),'utf8'));const root='D:/AI_WORKSPACES/tmp/svg-state-cycle-role-entry-tests';fs.mkdirSync(root,{recursive:true});const source='archive/exams/similar/high/h2/1final/25_금당고_1학기_기말_고2_수학I_유사.js';let n=0;
for(const [label,item,overrides,code] of [
 ['unknown',{sourcePath:source,ordinal:17},{},'STATE_EXPLICIT_SOLUTION_ITEM_REQUIRED'],
 ['problem item',{sourcePath:source,ordinal:17,figureRole:'problem'},{},'STATE_EXPLICIT_SOLUTION_ITEM_REQUIRED'],
 ['problem plan',{sourcePath:source,ordinal:17,figureRole:'solution'},{figureRole:'problem'},'STATE_ROLE_CONFLICT'],
 ['problem name',{sourcePath:source,ordinal:17,figureRole:'solution',tag:'q17-P'},{},'STATE_ROLE_CONFLICT'],
 ['problem surface',{sourcePath:source,ordinal:17,figureRole:'solution',surface:'PROBLEM_VISUAL'},{},'STATE_ROLE_CONFLICT']]){
 test('render entry refuses '+label+' before browser/capture',async()=>{const outDir=path.join(root,`${process.pid}-${n++}`);const r=await renderPlan({item,plan:{...plan,...overrides},outDir});assert.equal(r.status,'FAILED');assert.equal(r.stage,'solution-role');assert.equal(r.code,code);});
}
