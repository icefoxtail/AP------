import test from 'node:test';
import assert from 'node:assert/strict';
import {decide,checkSubmission,retryEligible,retryKind} from '../tools/ci/archive-queue.mjs';

const minute=60000,week=7*24*60*minute;
const poll=(now,queued,previous,enforce=true)=>decide({now,queued,pending:5,previous,enforce,deployMinutes:11});
test('observe for at least a week, require explicit activation, hysteresis and fresh measurements',()=>{
  let s=poll(0,619);
  assert.ok(!s.active && s.paused);
  assert.equal(s.warnings.length,2);
  s=poll(week,101,s);
  assert.ok(!s.active);
  assert.equal(poll(week+minute,101,s,false).active,false);
  s=poll(week+15*minute,15,s);
  assert.ok(checkSubmission(s,s.at));
  s=poll(s.at+15*minute,14,s);
  assert.ok(s.paused);
  assert.ok(poll(s.at+minute,14,s).paused);
  assert.ok(poll(s.at+65*minute,14,s).paused);
  s=poll(s.at+15*minute,14,s);
  assert.equal(checkSubmission(s,s.at),false);
  assert.throws(()=>checkSubmission(s,s.at+61*minute));
  assert.equal(poll(0,100).paused,false);
  assert.equal(poll(0,30).warnings.length,1);
});
test('only current first-attempt same-repository validation can be retried',()=>{
  const repo={full_name:'icefoxtail/AP------'};
  const r={head_repository:repo,event:'pull_request',status:'completed',conclusion:'failure',
    run_attempt:1,path:'.github/workflows/ci.yml',head_sha:'a',head_branch:'feature'};
  const pr={head:{repo,sha:'a',ref:'feature'},base:{ref:'main'},state:'open'};
  assert.ok(retryEligible(r,pr));
  for (const override of [{run_attempt:2},{head_sha:'b'},{event:'workflow_dispatch'},{event:'push'},
    {path:'.github/workflows/apms-worker-deploy.yml'},{path:'.github/workflows/archive-main-auto-meta.yml'},
    {head_repository:{full_name:'fork'}}]) assert.ok(!retryEligible({...r,...override},pr));
  assert.ok(!retryEligible(r,{...pr,state:'closed'}));
});
test('network during setup only, never a code failure, missing evidence, or timeout',()=>{
  const run={conclusion:'failure'};
  const job={id:1,conclusion:'failure',steps:[{name:'Set up job',conclusion:'failure'}]};
  const ann=[{job:1,message:'connection reset'}];
  assert.equal(retryKind(run,[job],ann),'network');
  assert.equal(retryKind(run,[job],[]),'code-or-unknown');
  assert.equal(retryKind(run,[{...job,steps:[{name:'Run tests',conclusion:'failure'}]}],ann),'code-or-unknown');
  assert.equal(retryKind({conclusion:'timed_out'},[],[]),'resource');
});
test('receipt read failure or unverified SHA cannot count as published',async()=>{
  const {releaseStatus}=await import('../tools/ci/archive-queue.mjs');
  assert.deepEqual(await releaseStatus('x',async()=>({registeredMainSHA:'x'})),{status:'unverified'});
  assert.deepEqual(await releaseStatus('x',async()=>{throw Error('HTTP 404');}),{status:'unavailable'});
});

test('a running monitor on the same SHA retains the last successful main observation',async()=>{
  const {previousMonitorRun}=await import('../tools/ci/archive-queue.mjs');
  const prior={head_repository:{full_name:'icefoxtail/AP------'},head_branch:'main',head_sha:'same',
    id:1,event:'workflow_dispatch',status:'completed',conclusion:'success'};
  const current={...prior,id:5,status:'in_progress',conclusion:null,event:'schedule'};
  const last=previousMonitorRun(route=>{
    assert.doesNotMatch(route,/status=/);
    assert.match(route,/branch=main/);
    return {workflow_runs:[current,{...prior,id:4,conclusion:'failure'},
      {...prior,id:3,head_repository:{full_name:'other/repo'}},{...prior,id:2,event:'pull_request'},prior]};
  });
  assert.equal(last.id,1);
  assert.equal(previousMonitorRun(()=>({workflow_runs:[]})),undefined);
  assert.throws(()=>previousMonitorRun(()=>({workflow_runs:Array(100).fill(current)})));
});
