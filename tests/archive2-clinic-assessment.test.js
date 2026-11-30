const test = require('node:test');
const assert = require('node:assert/strict');
const {create} = require('../archive/archive2-clinic-assessment.js');
function fixture(overrides = {}) {
 const calls=[]; const plan={title:'보충 <시험>',examDate:'2026-11-30',cohorts:[{classId:'c1',className:'반',studentIds:['s1'],questionUids:['q1'],contentBatches:[{papers:[{items:[{sourceFile:'exams/a.js',sourceOrdinal:3,uid:'q1'}]}]}]}]};
 const client={async createPlan(input){calls.push(['plan',input]);return plan;},async issue(p){calls.push(['issue',p]);return {status:'ASSIGNED',cohorts:[{classId:'c1',saveBatches:[{papers:[{status:'ASSIGNED',paperIndex:1,paperCount:1,pdfFailure:'PDF 실패'}]}]}]};},async reconcile(input){calls.push(['reconcile',input]);return {status:'UNRESOLVED',unlocked:false,operations:[]};},async discover(input){calls.push(['discover',input]);return {assignments:[{assignmentId:'a1'},{assignmentId:'a2'}]};},async loadResults(input){if(input.assignmentId==='a2')throw Error('불러오기 실패');return {assignment:{examTitle:'시험',examDate:'2026-11-30'},coverage:{resultCoverage:'partial'},students:[{studentName:'학생',status:'result',scoreAvailable:true,score:75,questionResults:[{orderNo:1,status:'wrong'},{orderNo:2,status:'unresolved'}]}]};},...overrides};
 return {calls,plan,ui:create({request:async()=>{},clientFactory:()=>client,confirm:()=>true})};
}
test('계획 확인과 취소 및 저장된 배정의 PDF 경고',async()=>{const {ui,plan,calls}=fixture();await ui.prepare({});assert.match(ui.render(),/exams\/a.js/);assert.match(ui.render(),/&lt;시험&gt;/);ui.cancel();await ui.prepare({});await ui.issue();assert.equal(calls.find(row=>row[0]==='issue')[1],plan);assert.match(ui.render(),/배정은 저장됨 · PDF 생성 확인 필요/);assert.throws(()=>ui.cancel());});
test('예외 뒤 새 계획 차단 및 같은 plan 재시도',async()=>{let seen=[];const {ui,plan}=fixture({async issue(p){seen.push(p);if(seen.length===1)throw Error('timeout');return {status:'ASSIGNED',cohorts:[]};}});await ui.prepare({});await assert.rejects(ui.issue(),/timeout/);assert.equal(ui.state.result.status,'OUTCOME_UNKNOWN');await assert.rejects(ui.prepare({}),/먼저 확인/);assert.throws(()=>ui.cancel());await ui.retry();assert.deepEqual(seen,[plan,plan]);});
test('미확정 잠금, 점수와 오답, 부분 결과 및 조회 실패',async()=>{const {ui,calls}=fixture();await ui.reconcile('c1');await ui.refresh('c1');const html=ui.render();for(const pattern of [/확인이 끝날 때까지/,/75점/,/1번 · 오답/,/2번 · 결과 확인 필요/,/일부 미확인/,/불러오기 실패/])assert.match(html,pattern);assert.deepEqual(calls.find(row=>row[0]==='discover')[1],{classId:'c1'});});
test('교사 확인 취소 시 발행하지 않는다',async()=>{let issued=0;const ui=create({request:async()=>{},confirm:()=>false,clientFactory:()=>({createPlan:async()=>({title:'x',examDate:'2026-01-01',cohorts:[]}),issue:async()=>{issued++;}})});await ui.prepare({});assert.equal(await ui.issue(),null);assert.equal(issued,0);assert.equal(ui.state.started,false);});

test('같은 작업이 서버에서 완결됐을 때만 다음 계획을 허용한다',async()=>{
 const plan={operationId:'op1',title:'x',examDate:'2026-01-01',cohorts:[]};
 let status='UNRESOLVED';
 const ui=create({request:async()=>{},confirm:()=>true,clientFactory:()=>({createPlan:async()=>plan,issue:async()=>{throw Error('timeout');},reconcile:async()=>({unlocked:status==='COMPLETE',status,operations:[{operationId:'op1',status}]})})});
 await ui.prepare({}); await assert.rejects(ui.issue()); await ui.reconcile('c1'); await assert.rejects(ui.prepare({}));
 status='COMPLETE'; await ui.reconcile('c1'); await ui.prepare({}); assert.equal(ui.state.plan,plan);
});
