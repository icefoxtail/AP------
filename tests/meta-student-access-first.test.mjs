import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {spawnSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import {acceptPendingSupplement,registerRequests,difficultyWriteConflicts} from '../tools/ci/register-reviewed-meta-requests.mjs';
import {verifyStudentAccess,semanticFailuresAreSupplementary} from '../archive/tools/meta-foundation/verify-meta-pipeline-student-access.mjs';

test('usable exam gets provisional metadata approval without changing difficulty or solution',()=>{
 const root=fs.mkdtempSync(path.join(os.tmpdir(),'student-first-'));
 try {
  fs.mkdirSync(path.join(root,'archive/exams/original'),{recursive:true});
  fs.mkdirSync(path.join(root,'.archive-meta-register/inbox'),{recursive:true});
  fs.writeFileSync(path.join(root,'archive/engine.html'),'<html>engine</html>');
  const source='window.questionBank=[{id:1,content:"Question",solution:"latest solution",difficultyBucket:5}];';
  const sourcePath=path.join(root,'archive/exams/original/exam.js');fs.writeFileSync(sourcePath,source);
  const req={requestId:'example',examUid:'exam',sourceArchiveFile:'original/exam.js',expectedQuestionCount:1,approval:{type:'META_PIPELINE_AUDIT'},items:[{after:{difficultyBucket:1}}]};
  const input=path.join(root,'.archive-meta-register/inbox/example.json');fs.writeFileSync(input,JSON.stringify(req));
  const result=acceptPendingSupplement({root},input,'PARENT_REFERENCE_REQUIRED');
  assert.equal(result.metadataApprovalStatus,'USER_APPROVED_PENDING_SUPPLEMENT');
  assert.equal(result.releaseStatus,'APPROVED');assert.equal(result.metadataVerificationStatus,'NOT_VERIFIED');
  assert.equal(fs.readFileSync(sourcePath,'utf8'),source);assert.equal(fs.existsSync(input),false);
  assert.ok(fs.existsSync(path.join(root,'.archive-meta-register/pending-supplement/example.receipt.json')));
  fs.writeFileSync(input,JSON.stringify(req));
  const next=path.join(root,'.archive-meta-register/inbox/next.json');fs.writeFileSync(next,JSON.stringify({...req,requestId:'next'}));
  fs.writeFileSync(path.join(root,'registrar.mjs'),'if(process.argv.join(" ").includes("example.json")){console.error("Error: parent missing");process.exit(1)}');
  const batch=registerRequests({root,registrar:'registrar.mjs',guardPathsFile:'absent.paths',rejectedDir:'.archive-meta-register/rejected',requests:[input,next]},{log(){}});
  assert.equal(batch.applied.length,1);assert.equal(batch.pendingSupplement.length,1);assert.equal(batch.rejected.length,0);
  assert.equal(fs.readFileSync(sourcePath,'utf8'),source);
  fs.writeFileSync(sourcePath,'window.questionBank=[{id:1,content:"Question",solution:""}];');
  assert.equal(verifyStudentAccess(root,req).status,'PASS');
  assert.deepEqual(verifyStudentAccess(root,req).supplements,['1:SOLUTION_PENDING']);
  fs.writeFileSync(sourcePath,'window.questionBank=[{id:1,content:"",solution:""}];');
  assert.equal(verifyStudentAccess(root,req).status,'FAIL');
  fs.writeFileSync(sourcePath,'window.questionBank=[{id:1,content:"Question",solution:"Solution",image:"assets/missing.svg"}];');
  assert.match(verifyStudentAccess(root,req).failures[0],/ASSET_MISSING/);
  fs.writeFileSync(sourcePath,'window.questionBank=[{id:1,content:"Question",choices:["A"],solution:"",solutionImage:"assets/missing-solution.svg"}];');
  const solutionAsset=verifyStudentAccess(root,req);
  assert.equal(solutionAsset.status,'PASS');
  assert.deepEqual(solutionAsset.supplements,['1:SOLUTION_ASSET_PENDING:assets/missing-solution.svg']);
  assert.equal(verifyStudentAccess(root,{...req,sourceArchiveFile:'../../outside.js'}).status,'FAIL');
 }finally{fs.rmSync(root,{recursive:true,force:true});}
});

test('legacy META_PIPELINE requests cannot overwrite another difficulty writer',()=>{
 const doc={approval:{type:'META_PIPELINE_AUDIT'},items:[{questionUid:'u',after:{difficultyBucket:1,problemTypeKey:'PT_A'}}]};
 const meta={records:[{questionUid:'u',difficultyBucket:5}]};
 assert.deepEqual(difficultyWriteConflicts(doc,meta),['u.difficultyBucket']);
 assert.deepEqual(difficultyWriteConflicts({...doc,approval:{type:'REVIEW2'}},meta),[]);
 assert.deepEqual(difficultyWriteConflicts({...doc,items:[{questionUid:'u',after:{problemTypeKey:'PT_A'}}]},meta),[]);
});

test('a conflicting supplement leaves the earlier approval intact and does not block an independent request',t=>{
 const root=fs.mkdtempSync(path.join(os.tmpdir(),'student-first-conflict-'));
 t.after(()=>fs.rmSync(root,{recursive:true,force:true}));
 const put=(rel,text)=>{const file=path.join(root,rel);fs.mkdirSync(path.dirname(file),{recursive:true});fs.writeFileSync(file,text);return file;};
 put('archive/engine.html','<html>engine</html>');
 put('archive/exams/original/exam.js','window.questionBank=[{id:1,content:"Question",solution:"Solution"}];');
 put('registrar.mjs','if(process.argv.join(" ").includes("example.json")){console.error("Error: parent missing");process.exit(1)}');
 const original={requestId:'original',examUid:'exam',sourceArchiveFile:'original/exam.js',expectedQuestionCount:1,approval:{type:'META_PIPELINE_AUDIT'},items:[]};
 const relative='.archive-meta-register/inbox/example.json';
 const input=put(relative,JSON.stringify(original));
 acceptPendingSupplement({root},input,'ORIGINAL_REASON');
 const pending=path.join(root,'.archive-meta-register/pending-supplement');
 const files=['example.json','example.receipt.json'];
 const before=files.map(file=>fs.readFileSync(path.join(pending,file),'utf8'));
 const changed=JSON.stringify({...original,requestId:'changed'});
 put(relative,changed);
 const independent='.archive-meta-register/inbox/independent.json';
 put(independent,JSON.stringify({requestId:'independent'}));
 const rejectedDir='.archive-meta-register/rejected';
 const result=registerRequests({root,registrar:'registrar.mjs',guardPathsFile:'absent.paths',rejectedDir,requests:[relative,independent]},{log(){}});
 assert.deepEqual(result.applied.map(row=>row.request),[independent]);
 assert.deepEqual(result.rejected.map(row=>row.request),[relative]);
 assert.equal(result.dirtied,null);
 assert.equal(result.pendingSupplement.length,0);
 assert.match(result.rejected[0].error,/pending supplement request conflict: example\.json/);
 assert.match(result.rejected[0].error,/parent missing/);
 assert.equal(fs.readFileSync(path.join(root,rejectedDir,'example.json'),'utf8'),changed);
 assert.deepEqual(files.map(file=>fs.readFileSync(path.join(pending,file),'utf8')),before);

 put(relative,changed);
 const summary=path.join(root,'summary.md');
 const pendingFile=path.join(root,'pending.txt');
 const cli=fileURLToPath(new URL('../tools/ci/register-reviewed-meta-requests.mjs',import.meta.url));
 const replay=spawnSync(process.execPath,[cli,'--root',root,'--rejected-dir',rejectedDir,'--reject',relative,
  '--error','replay parent missing','--stage','verification','--summary-file',summary,'--pending-file',pendingFile],{encoding:'utf8'});
 assert.equal(replay.status,0,replay.stderr);
 assert.match(fs.readFileSync(summary,'utf8'),/REJECTED \(verification\).*pending supplement request conflict.*replay parent missing/);
 assert.equal(fs.readFileSync(pendingFile,'utf8'),'');
 assert.deepEqual(files.map(file=>fs.readFileSync(path.join(pending,file),'utf8')),before);
});

test('consumer infrastructure failures are not swallowed as metadata supplements',()=>{
 assert.equal(semanticFailuresAreSupplementary({status:'FAIL',failures:[{reason:'NOT_APPROVED_IN_CONSUMER'}]}),true);
 for(const reason of ['CONSUMER_LOAD_FAILED','CHECKER_ERROR','UID_MISMATCH','SOURCE_UNREADABLE'])assert.equal(semanticFailuresAreSupplementary({status:'FAIL',failures:[{reason}]}),false);
 assert.equal(semanticFailuresAreSupplementary({status:'FAIL',failures:[]}),false);
});
