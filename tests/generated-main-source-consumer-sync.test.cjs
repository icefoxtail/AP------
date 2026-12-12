'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const os=require('node:os');
const path=require('node:path');
const crypto=require('node:crypto');
const {spawnSync,execFileSync}=require('node:child_process');

const repo=path.resolve(__dirname,'..');
const script=path.join(repo,'archive/tools/generated-meta/rebuild-main-source-consumer.mjs');
const sha256=b=>crypto.createHash('sha256').update(b).digest('hex');
const gitSha=b=>crypto.createHash('sha1').update(Buffer.concat([Buffer.from(`blob ${b.length}\0`),b])).digest('hex');
const jsonBytes=x=>Buffer.from(JSON.stringify(x,null,2)+'\n');
const contentFingerprint=q=>{
 const value=JSON.stringify({content:q.content,choices:q.choices,answer:q.answer,solution:q.solution});let hash=14695981039346656037n;
 for(let i=0;i<value.length;i++)hash=BigInt.asUintN(64,(hash^BigInt(value.charCodeAt(i)))*1099511628211n);
 return `fnv1a64-utf16:${hash.toString(16).padStart(16,'0')}`;
};
const run=(root,flag)=>{
 const out=spawnSync(process.execPath,[path.join(root,'archive/tools/generated-meta/rebuild-main-source-consumer.mjs'),flag],{cwd:root,encoding:'utf8'});
 assert.equal(out.status,0,`${flag} failed: ${out.stderr}`);
 return JSON.parse(out.stdout);
};

test('main source rebuild registers new UIDs, refreshes existing payload and hashes, preserves review history, and is idempotent',t=>{
 const root=fs.mkdtempSync(path.join(os.tmpdir(),'main-generated-sync-'));t.after(()=>fs.rmSync(root,{recursive:true,force:true}));
 const put=(rel,bytes)=>{const file=path.join(root,rel);fs.mkdirSync(path.dirname(file),{recursive:true});fs.writeFileSync(file,bytes);return file;};
 put('archive/tools/generated-meta/rebuild-main-source-consumer.mjs',fs.readFileSync(script));
 const indexPath='archive/data/generated-lite-consumer/v1/index.json';
 const sourcePath='archive/generated/lite/v1/2022/H1/TEST-UNIT/shards/hanbit-qid9.js';
 const sourceMetaOnlyPath='archive/generated/lite/v1/2022/H1/TEST-UNIT/shards/saebyeol-qid9.js';
 const examPath='archive/exams/original/high/h1/2final/26_한빛고_2학기_기말_고1_기출.js';
 const metaOnlyExamPath='archive/exams/original/high/h1/1mid/26_새별고_1학기_중간_고1_기출.js';
 const manifestPath='alive/06_EXECUTION/H1_SCHOOL_EXPANSION/2026/26_한빛고_2학기_기말_고1/GPT_QID9_EXAM_MANIFEST.json';
 const consumerPath='archive/data/generated-lite-consumer/v1/shards/TEST-UNIT/hanbit-qid9.json';
 const metaPath='archive/generated/lite/v1/2022/H1/TEST-UNIT/metadata/hanbit-qid9.json';
 const metaOnlyPath='archive/generated/lite/v1/2022/H1/TEST-UNIT/metadata/saebyeol-qid9.json';
 const uid1='ALITE-HANBIT26-2FINAL-Q01-A1',uid2='ALITE-HANBIT26-2FINAL-Q01-A2',uid3='ALITE-SAEBYEOL26-1MID-Q01-A1';
 const meta1={standardCourse:'공통수학2',standardUnitKey:'TEST-01',subUnitKey:'TEST-UNIT',problemTypeKey:'PT_FIXTURE_V1'};
 const meta2={...meta1,problemTypeKey:'PT_FIXTURE_V2'};
 const q=(uid,content,meta)=>({id:uid===uid1?1:2,uid,sourceQid:1,questionType:'객관식',standardCourse:'공통수학2',standardUnitKey:'TEST-01',subUnitKey:'TEST-UNIT',content,choices:['A','B','C','D','E'],answer:'①',solution:`풀이 ${content}`,meta});
 const oldSource=Buffer.from(`window.questionBank = ${JSON.stringify([q(uid1,'이전 문항',meta1)])};\n`);
 const oldSourceSha=gitSha(oldSource);
 const oldMetaSha=sha256(Buffer.from(JSON.stringify(meta1)));
 put(examPath,Buffer.from('window.questionBank = [{id:1},{id:2}];\n'));
 const examSha=gitSha(fs.readFileSync(path.join(root,examPath)));
 const sourceBytes=Buffer.from(`window.questionBank = ${JSON.stringify([q(uid1,'갱신 문항',meta2),q(uid2,'신규 문항',meta1)])};\n`);
 put(sourcePath,sourceBytes);
 put(metaPath,jsonBytes([{uid:uid1,meta:meta2},{uid:uid2,meta:meta1}]));
 put(metaOnlyExamPath,Buffer.from('window.questionBank = [{id:1}];\n'));
 const metaOnlyExamSha=gitSha(fs.readFileSync(path.join(root,metaOnlyExamPath)));
 put(sourceMetaOnlyPath,Buffer.from(`window.questionBank = ${JSON.stringify([q(uid3,'학교 메타 원본 문항',meta1)])};\n`));
 put(metaOnlyPath,jsonBytes({generatedQuestionUid:uid3,sourceKind:'generated',sourceExam:'26_새별고_1학기_중간_고1_기출',sourceQid:1,sourceBlobSha:metaOnlyExamSha,standardCourse:'공통수학1',sourceSchoolMarker:'새별고',meta:meta1}));
 put(manifestPath,jsonBytes({schemaVersion:'ALIVE_EXAM_SINGLE_BRANCH_QID_COMMITS_v1',originalSourceExam:examPath,sourceBlobSha:examSha,sourceQidCount:2,qidLedger:[{sourceQid:1,uids:[uid1,uid2]}]}));
 const oldFingerprint=contentFingerprint(q(uid1,'이전 문항',meta1));
 const oldConsumer={schemaVersion:'ALIVE_GENERATED_CONSUMER_SHARD_V1',sourceShard:sourcePath,sourceShardGitSha:oldSourceSha,records:[{generatedUid:uid1,localOrdinal:1,sourceKind:'generated',sourceShard:sourcePath,sourceShardGitSha:oldSourceSha,reviewStatus:'FORMAL_REVIEW_PASS',approval:'REVIEW_APPROVED',question:q(uid1,'이전 문항',meta1),contentFingerprint:oldFingerprint,meta:meta1,sourceMetaSha256:oldMetaSha}]};
 const oldConsumerBytes=jsonBytes(oldConsumer);put(consumerPath,oldConsumerBytes);
 const oldRow={uid:uid1,school:'한빛고',year:2026,grade:'고1',subject:'공통수학2',sourceQid:1,sourceKind:'generated',sourceShard:sourcePath,sourceShardGitSha:oldSourceSha,sourceExamPath:'',sourceExamBlobSha:'',contentFingerprint:oldFingerprint,consumerSelectable:false,mainSourceAvailable:true,technicalStatus:'READY',technicalIssues:[],reviewStatus:'FORMAL_REVIEW_PASS',approval:'REVIEW_APPROVED',reviewApprovalReceipt:'review/evidence.json',meta:meta1,sourceMetaSha256:oldMetaSha,metaFinalSha256:oldMetaSha,metaVerification:{status:'VERIFIED_CURRENT_SOURCE',sourceShardGitSha:oldSourceSha},shard:consumerPath.replace(/^archive\//,''),localOrdinal:1,consumerShardGitSha:gitSha(oldConsumerBytes),shardGitBlobSha:gitSha(oldConsumerBytes),consumerShardSha256:sha256(oldConsumerBytes)};
 put(indexPath,jsonBytes({schemaVersion:'ALIVE_GENERATED_CONSUMER_INDEX_V1',scope:'MAIN_RESIDENT_GENERATED_QUESTION_JS',sourceKind:'generated',recordCount:1,approvedCount:1,approvedBySchool:{'한빛고':1},records:[oldRow],userDisabledUids:[],withdrawnUids:[]}));

 const written=run(root,'--write');assert.equal(written.registeredCount,3);assert.equal(written.diagnosticCount,0);
 const index=JSON.parse(fs.readFileSync(path.join(root,indexPath),'utf8'));
 assert.equal(index.records.length,3);assert.equal(new Set(index.records.map(r=>r.uid)).size,3);
 const current=index.records.find(r=>r.uid===uid1),fresh=index.records.find(r=>r.uid===uid2),metaOnly=index.records.find(r=>r.uid===uid3);
 assert.equal(current.school,'한빛고');assert.equal(current.year,2026);assert.equal(current.grade,'고1');assert.equal(current.subject,'공통수학2');
 assert.equal(current.sourceExamPath,examPath);assert.equal(current.sourceExamBlobSha,examSha);assert.equal(current.sourceExamQuestionCount,2);
 assert.equal(current.reviewStatus,'FORMAL_REVIEW_PASS');assert.equal(current.approval,'REVIEW_APPROVED');assert.equal(current.reviewApprovalReceipt,'review/evidence.json');
 assert.equal(current.consumerSelectable,false,'review/history selectability flags are retained');assert.equal(current.mainSourceAvailable,true);
 assert.equal(current.metaFinalSha256,undefined,'stale meta certification is cleared only after source meta bytes change');assert.equal(current.metaVerification,undefined);
 assert.equal(fresh.school,'한빛고');assert.equal(fresh.year,2026);assert.equal(fresh.sourceExamQuestionCount,2);
 assert.equal(metaOnly.school,'새별고');assert.equal(metaOnly.year,2026);assert.equal(metaOnly.grade,'고1');assert.equal(metaOnly.subject,'공통수학1');
 assert.equal(metaOnly.sourceExamPath,metaOnlyExamPath);assert.equal(metaOnly.sourceExamBlobSha,metaOnlyExamSha);
 const sourceSha=gitSha(fs.readFileSync(path.join(root,sourcePath))),consumerBytes=fs.readFileSync(path.join(root,consumerPath));
 const consumerSha=gitSha(consumerBytes),consumer=JSON.parse(consumerBytes),consumerRows=consumer.records.filter(r=>[uid1,uid2].includes(r.generatedUid));
 assert.equal(consumerRows.length,2);
 for(const row of [current,fresh]){
  assert.equal(row.sourceShardGitSha,sourceSha,row.uid);
  assert.equal(row.consumerShardGitSha,consumerSha,row.uid);
  assert.equal(row.shardGitBlobSha,consumerSha,row.uid);
  assert.equal(row.consumerShardSha256,sha256(consumerBytes),row.uid);
  const linked=consumerRows.find(r=>r.generatedUid===row.uid);
  assert.equal(linked.sourceShardGitSha,sourceSha,row.uid);
  assert.deepEqual(linked.meta,row.meta,row.uid);
  assert.equal(linked.sourceMetaSha256,row.sourceMetaSha256,row.uid);
  assert.equal(row.sourceMetaSha256,sha256(Buffer.from(JSON.stringify(row.meta))),row.uid);
 }
 assert.equal(consumerRows.find(r=>r.generatedUid===uid1).question.content,'갱신 문항');
 assert.equal(consumerRows.find(r=>r.generatedUid===uid1).question.solution,'풀이 갱신 문항');
 assert.equal(consumerRows.find(r=>r.generatedUid===uid1).approval,'REVIEW_APPROVED');
 assert.equal(current.contentFingerprint,contentFingerprint(q(uid1,'갱신 문항',meta2)));
 assert.equal(consumerRows.find(r=>r.generatedUid===uid1).contentFingerprint,current.contentFingerprint);
 const metaOnlyRowPath=metaOnly.shard;
 const metaOnlyConsumerPath=path.join(root,'archive',metaOnlyRowPath);
 const metaOnlyConsumerBytes=fs.readFileSync(metaOnlyConsumerPath);
 const metaOnlyConsumer=JSON.parse(metaOnlyConsumerBytes).records.find(r=>r.generatedUid===uid3);
 assert.equal(metaOnlyConsumer.sourceExamPath,metaOnlyExamPath);assert.equal(metaOnlyConsumer.sourceExamBlobSha,metaOnlyExamSha);
 assert.equal(metaOnlyConsumer.sourceShardGitSha,gitSha(fs.readFileSync(path.join(root,sourceMetaOnlyPath))));
 assert.equal(metaOnlyConsumer.sourceMetaSha256,metaOnly.sourceMetaSha256);
 const first=new Map([indexPath,sourcePath,sourceMetaOnlyPath,metaPath,metaOnlyPath,consumerPath].map(rel=>[rel,fs.readFileSync(path.join(root,rel))]));
 run(root,'--write');
 for(const [rel,bytes] of first)assert.deepEqual(fs.readFileSync(path.join(root,rel)),bytes,`repeat --write changed ${rel}`);
 const checked=run(root,'--check');assert.equal(checked.status,'PASS');assert.equal(checked.diagnosticCount,0);
});

test('Pages verifies the exact source snapshot before single-writer registration and prevents projection loops',async()=>{
 const registration=fs.readFileSync(path.join(repo,'.github/workflows/auto-register-approved-qid9.yml'),'utf8');
 const writerWorkflow=fs.readFileSync(path.join(repo,'.github/workflows/archive-main-auto-meta.yml'),'utf8');
 const release=fs.readFileSync(path.join(repo,'.github/workflows/archive-pages-release.yml'),'utf8');
 const {pathToFileURL}=require('node:url');
 const {nativeLanes,matches}=await import(pathToFileURL(path.join(repo,'tools/ci/archive-registration-writer.mjs')).href);
 const generated=nativeLanes(repo).find(lane=>lane.id==='generated');
 assert.ok(generated&&generated.required,'Generated source/Consumer proof is a required registration lane');
 assert.deepEqual(generated.commands.map(command=>[command.program,...command.args]),[
  ['node','archive/tools/generated-meta/compile-qid9-main-source.mjs','--write'],
  ['node','archive/tools/generated-meta/compile-qid9-main-source.mjs','--check'],
  ['node','archive/tools/generated-meta/auto-register-approved-qid9.mjs','--write'],
  ['node','archive/tools/generated-meta/auto-register-approved-qid9.mjs','--check'],
  ['node','archive/tools/generated-meta/rebuild-main-source-consumer.mjs','--write'],
  ['node','archive/tools/generated-meta/rebuild-main-source-consumer.mjs','--check'],
  ['node','archive/tools/generated-meta/verify-qid9-main-source-projection.mjs'],
 ],'native producers preserve source → approved projection → complete Consumer → parity order');
 assert.equal(generated.commands[3].advisory,true,'existing optional advanced metadata completeness policy is retained');
 for(const index of [0,1,2,4,5,6])assert.notEqual(generated.commands[index].advisory,true,'required source/Consumer failures cannot be advisory');
 assert.deepEqual(generated.finalCommands.map(command=>[command.program,...command.args]),[
  ['node','archive/tools/generated-meta/rebuild-main-source-consumer.mjs','--check'],
  ['node','archive/tools/generated-meta/verify-qid9-main-source-projection.mjs'],
 ],'the transaction rechecks the final Consumer and source parity before recording its proof');
 for(const input of ['archive/exams/example.js','archive/generated/lite/v1/fixture.js',
  'archive/data/generated-lite-consumer/v1/index.json','alive/06_EXECUTION/H1_SCHOOL_EXPANSION/fixture/GPT_QID9_EXAM_MANIFEST.json',
  'archive/tools/generated-meta/verify-qid9-main-source-projection.mjs','tools/ci/archive-registration-writer.mjs'])
  assert.ok(matches(input,generated.inputs),`registration proof binds direct input/verifier ${input}`);
 for(const output of ['archive/generated/lite/v1/fixture.js','archive/data/generated-lite-consumer/v1/index.json',
  'archive/assets/generated-lite/fixture.svg','archive/data/meta-foundation/crosswalks/sealed-digests.v1.json'])
  assert.ok(matches(output,generated.outputs),`registration proof binds output ${output}`);

 assert.match(registration,/contents: read/);
 assert.doesNotMatch(registration,/^  push:/m,'main source registration belongs to the serialized writer');
 assert.doesNotMatch(registration,/contents:\s*write|pull-requests:\s*write|gh pr (?:create|merge)|git push/);
 // A successful Pages push triggers one persistence path, and dispatches cannot feed back into it.
 const register=writerWorkflow.slice(writerWorkflow.search(/^  register:/m));
 assert.match(writerWorkflow,/workflow_run:\s+workflows: \['Archive Pages Release'\]/);
 assert.doesNotMatch(writerWorkflow,/^  push:/m);
 for(const guard of ["workflow_run.conclusion == 'success'","workflow_run.event == 'push'",
  "workflow_run.head_branch == 'main'","workflow_run.head_repository.full_name == github.repository"])
  assert.ok(register.split('\n')[1].includes(guard),guard);
 const ordered=['archive-registration-writer.mjs --work-dir',"if: steps.prepare.outputs.safe_to_persist == 'true'",
  'node tools/ci/git-push-derived-with-retry.mjs','REGISTERED_MAIN_SHA: ${{ steps.persist.outputs.registered_sha }}',
  'git checkout --detach "$REGISTERED_MAIN_SHA"','node tools/ci/archive-registration-writer.mjs --check',
  "if: steps.registered.outcome == 'success' && steps.persist.outputs.result == 'PUSHED'",
  'REGISTERED_MAIN_SHA: ${{ steps.persist.outputs.registered_sha }}','git rev-parse refs/remotes/origin/main','exit 0',
  'node tools/ci/archive-pages-live-inputs.mjs "$REGISTERED_MAIN_SHA"','unchanged === true','exit 0',
  'gh workflow run archive-pages-release.yml --ref main -f registered_main_sha="$REGISTERED_MAIN_SHA"'];
 let cursor=0;
 for(const token of ordered){
  const position=register.indexOf(token,cursor);
  assert.ok(position>=cursor,'expected next writer action: '+token);
  cursor=position+token.length;
 }
 assert.equal((writerWorkflow.match(/node tools\/ci\/git-push-derived-with-retry\.mjs /g)||[]).length,1);
 assert.equal((register.match(/gh workflow run archive-pages-release\.yml/g)||[]).length,1);
 const build=release.slice(release.indexOf('\n  build:\n'),release.indexOf('\n  deploy:\n'));
 const steps=build.split(/\n(?=      - )/).slice(1);
 const proof=steps.find(text=>/id: context\b/.test(text));
 assert.match(proof,/git rev-parse HEAD\)" == "\$REGISTERED_MAIN_SHA"/);
 assert.match(proof,/git merge-base --is-ancestor "\$REGISTERED_MAIN_SHA" origin\/main/);
 assert.match(proof,/if \[\[ "\$workflow_blob" != "\$registered_workflow_blob" \]\]; then[^]*?exit 1/);
 const required=(/--required (\S+)/.exec(build)||[])[1].split(',');
 for(const gate of ['context','package_shards','pages_build','release_order','public_data','staged_site_chrome','worker_order','snapshot_guard'])
  assert.ok(required.includes(gate),gate);
 assert.match(steps.find(text=>/id: package_shards\b/.test(text)),/prepare-student-worktree[^]*?"\$REGISTERED_MAIN_SHA"/);
 assert.match(steps.find(text=>/id: snapshot_guard\b/.test(text)),/git rev-parse HEAD\)" == "\$REGISTERED_MAIN_SHA"[^]*?git diff --exit-code HEAD --/);
 assert.match(release,/if: needs\.build\.result == 'success' && needs\.build\.outputs\.needed == 'true'/);
 assert.match(build,/ref: \$\{\{ inputs\.registered_main_sha \|\| github\.sha \}\}/,'Pages checks out the exact registered or fixed recovery SHA');
 const sourceTests=release.indexOf('tests/generated-main-source-consumer-sync.test.cjs');
 const palmaChrome=release.indexOf('node tools/check-generated-bank-browser.cjs');
 const geumdangChrome=release.indexOf('node tools/check-geumdang-qid9-browser.cjs');
 const artifactUpload=release.indexOf('actions/upload-pages-artifact@v3');
 assert.ok(sourceTests>=0&&sourceTests<palmaChrome&&palmaChrome<geumdangChrome&&geumdangChrome<artifactUpload,
  'necessary source/Consumer tests and student browser checks precede the Pages artifact');
 assert.match(release,/needs: build/,'deployment requires the complete build job');
 assert.doesNotMatch(release,/(?:compile-qid9-main-source|auto-register-approved-qid9|rebuild-main-source-consumer)\.mjs --write/,
  'Pages does not regenerate shared QID9/Consumer files');
 assert.doesNotMatch(release,/gh pr (?:create|merge)|git-push-derived-with-retry|git (?:commit|push)|contents:\s*write|--force/,
  'Pages has no Git writer or projection PR loop');
});

test('Windows CRLF source worktrees project the canonical Git blob SHA into Consumer rows',t=>{
 const root=fs.mkdtempSync(path.join(os.tmpdir(),'main-generated-crlf-sha-'));t.after(()=>fs.rmSync(root,{recursive:true,force:true}));
 const gitInit=spawnSync('git',['init','-q'],{cwd:root,encoding:'utf8'});assert.equal(gitInit.status,0,gitInit.stderr);
 const put=(rel,bytes)=>{const file=path.join(root,rel);fs.mkdirSync(path.dirname(file),{recursive:true});fs.writeFileSync(file,bytes);return file;};
 put('.gitattributes',Buffer.from('*.js text eol=lf\n'));
 put('archive/tools/generated-meta/rebuild-main-source-consumer.mjs',fs.readFileSync(script));
 const uid='ALITE-CRLF26-2FINAL-Q01-A1';
 const sourcePath='archive/generated/lite/v1/2022/H1/TEST-UNIT/shards/hanbit-qid9.js';
 const metaPath='archive/generated/lite/v1/2022/H1/TEST-UNIT/metadata/hanbit-qid9.json';
 const examPath='archive/exams/original/high/h1/2final/26_한빛고_2학기_기말_고1_기출.js';
 const sourceExamSha='a'.repeat(40);
 put(examPath,Buffer.from('window.questionBank = [{id:1}];\n'));
 const question={id:1,uid,sourceQid:1,sourceKind:'generated',content:'조건을 적용한다.',choices:['1','2','3','4','5'],answer:'①',solution:'조건을 적용하여 답을 구한다.',standardCourse:'공통수학2',standardUnitKey:'TEST-01',subUnitKey:'TEST-UNIT',meta:{standardCourse:'공통수학2',standardUnitKey:'TEST-01',subUnitKey:'TEST-UNIT'}};
 const sourceBytes=Buffer.from(('window.questionBank = '+JSON.stringify([question])+';\n').replace(/\n/g,'\r\n'));
 put(sourcePath,sourceBytes);
 put(metaPath,jsonBytes([{uid,sourceQid:1,sourceArchiveFile:examPath,sourceBlobSha:sourceExamSha,sourceSchoolMarker:'한빛고',standardCourse:'공통수학2',subUnitKey:'TEST-UNIT',meta:question.meta}]));
 put('alive/06_EXECUTION/H1_SCHOOL_EXPANSION/2026/26_한빛고_2학기_기말_고1/GPT_QID9_EXAM_MANIFEST.json',jsonBytes({
  schemaVersion:'ALIVE_EXAM_SINGLE_BRANCH_QID_COMMITS_v1',originalSourceExam:examPath,sourceBlobSha:sourceExamSha,sourceQidCount:1,
  school:'한빛고',year:2026,grade:'고1',subject:'공통수학2',qidLedger:[{sourceQid:1,uids:[uid]}]
 }));
 put('archive/data/generated-lite-consumer/v1/index.json',jsonBytes({schemaVersion:'ALIVE_GENERATED_CONSUMER_INDEX_V1',sourceKind:'generated',records:[],recordCount:0,approvedCount:0,userDisabledUids:[],withdrawnUids:[]}));
 const rawSha=gitSha(sourceBytes);
 const cleanSha=execFileSync('git',['hash-object',`--path=${sourcePath}`,path.join(root,sourcePath)],{cwd:root,encoding:'utf8'}).trim();
 assert.notEqual(cleanSha,rawSha,'the fixture must distinguish CRLF working bytes from Git clean bytes');
 const written=run(root,'--write');assert.equal(written.status,'PASS');assert.equal(written.registeredCount,1);
 const index=JSON.parse(fs.readFileSync(path.join(root,'archive/data/generated-lite-consumer/v1/index.json'),'utf8'));
 const row=index.records.find(record=>record.uid===uid);
 const consumer=JSON.parse(fs.readFileSync(path.join(root,'archive',row.shard),'utf8'));
 const consumerRow=consumer.records.find(record=>record.generatedUid===uid);
 assert.equal(row.sourceShardGitSha,cleanSha);
 assert.equal(consumerRow.sourceShardGitSha,cleanSha);
});
