import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createHash, webcrypto } from 'node:crypto';
import { createRequire } from 'node:module';
import { readFileSync } from 'node:fs';
import { prepareSavedPaperBatch, readAndVerifySavedSnapshot, computeSavedPaperRequestHash, stableStringify } from '../apmath/worker-backup/worker/helpers/archive-saved-papers.js';
import { validateCalculationForIssue } from '../apmath/worker-backup/worker/helpers/calculation-sources.js';
if (!globalThis.crypto) globalThis.crypto=webcrypto;
const require=createRequire(import.meta.url);
const unit=require('../archive/calculation/units/rationals.cjs');
const {levelFor}=require('../archive/calculation/m1-levels.cjs');
const hash=s=>createHash('sha256').update(s).digest('hex');
function fixture(){
  const spec=unit.skills[0], sourceFile=`calculation/data/${spec.id}.json`;
  const sourceHash=hash(readFileSync(new URL('../archive/calculation/units/rationals.cjs',import.meta.url)));
  const questions=Array.from({length:400},(_,index)=>{
    const item=spec.make(index), sourceOrdinal=index+1;
    const questionUid='qid_v1_'+hash(sourceFile+'#'+sourceOrdinal);
    const sourceFingerprint=hash(JSON.stringify({content:item.question,choices:null,answer:item.answer,solution:item.solution,image:null}));
    return {questionUid,sourceFile,sourceOrdinal,sourceFingerprint,unitId:unit.unitId,skillId:spec.id,grade:spec.grade,practiceLevel:levelFor(spec.id,index,item),content:item.question,answer:item.answer,solution:item.solution,family:item.family,long:item.long,provenance:{generator:'calculation-build-v1',unitSource:'archive/calculation/units/rationals.cjs',unitSourceSha256:sourceHash,index}};
  });
  const question=questions[0], questionUid=question.questionUid;
  const skill={id:spec.id,title:spec.title,grade:spec.grade,unitId:unit.unitId,unitTitle:unit.title,sourceFile,questions};
  const shard=JSON.stringify({schemaVersion:'calculation-source-v1',skill})+'\n';
  const levels=Object.fromEntries([1,2,3,4,5].map(n=>[n,questions.filter(q=>q.practiceLevel===n).length]));
  const index=JSON.stringify({schemaVersion:'calculation-source-v1',skills:[{id:skill.id,title:skill.title,grade:skill.grade,unitId:skill.unitId,unitTitle:skill.unitTitle,file:skill.id+'.json',sha256:hash(shard),count:400,levels}]})+'\n';
  const docs=new Map([['/archive/calculation/data/index.json',index],['/archive/'+sourceFile,shard]]);
  const env={ARCHIVE_PUBLIC_BASE_URL:'https://example.test/archive',ARCHIVE2_ASSETS:{async fetch(url){const v=docs.get(new URL(url).pathname);return v===undefined?new Response('',{status:404}):new Response(v)}}};
  const input={schema_version:'archive-saved-paper-v1',save_batch_id:'f573a304-1bf6-4e98-ab32-32d1c6d56828',index_version:hash(index),selection_filters:{grade:'중1',practiceLevel:question.practiceLevel,primaryPaths:[],sourceFiles:[sourceFile]},papers:[{part_index:0,questions:[question],meta:{sourceKind:'calculation-practice-v1',title:'계산력',qpp:8,questionUids:[questionUid]}}]};
  return {env,input,docs,questions};
}
const fails = p => assert.rejects(p,e=>e.status===409);
test('calculation source prepares and verifies a saved snapshot',async()=>{
  const f=fixture(), result=await prepareSavedPaperBatch(f.env,f.input);
  assert.equal(result.totalQuestions,1);assert.equal(result.papers.length,1);
  const row=result.papers[0], snapshot=await readAndVerifySavedSnapshot(row);
  assert.equal(snapshot.questions[0].content,f.input.papers[0].questions[0].content);
  assert.equal(snapshot.bridgeRows[0].resolution_status,'VERIFIED');
  assert.equal(snapshot.bridgeRows[0].question_uid,f.input.papers[0].questions[0].questionUid);
  const tampered=JSON.parse(row.snapshot_json);tampered.questions[0].content='위조';
  await fails(readAndVerifySavedSnapshot({...row,snapshot_json:JSON.stringify(tampered)}));
});
test('mixed selected levels are saved and replayed without changing their canonical questions',async()=>{
  const f=fixture(), first=f.questions[0], second=f.questions.find(q=>q.practiceLevel!==first.practiceLevel);
  assert(second, 'fixture must contain a different real level');
  const levels=[first.practiceLevel,second.practiceLevel].sort((a,b)=>a-b);
  delete f.input.selection_filters.practiceLevel;
  f.input.selection_filters.practiceLevels=levels;
  f.input.papers[0].questions=[first,second];
  f.input.papers[0].meta.questionUids=[first.questionUid,second.questionUid];
  const hash1=await computeSavedPaperRequestHash(f.input);
  assert.equal(await computeSavedPaperRequestHash(structuredClone(f.input)),hash1);
  const prepared=await prepareSavedPaperBatch(f.env,f.input);
  const snapshot=await readAndVerifySavedSnapshot(prepared.papers[0]);
  assert.deepEqual(snapshot.questions.map(q=>q.practiceLevel),[first.practiceLevel,second.practiceLevel]);
  assert.equal(prepared.totalQuestions,2);
  f.input.selection_filters.practiceLevels=[first.practiceLevel];
  await fails(prepareSavedPaperBatch(f.env,f.input));
});
test('legacy single-level request hash and retry remain unchanged',async()=>{
  const f=fixture(), input=f.input;
  const legacyBytes=stableStringify({schema_version:input.schema_version,save_batch_id:input.save_batch_id,index_version:input.index_version,selection_filters:input.selection_filters,include_extended:false,papers:input.papers});
  const expected=hash(legacyBytes);
  assert.equal(await computeSavedPaperRequestHash(input),expected);
  const first=await prepareSavedPaperBatch(f.env,structuredClone(input)), second=await prepareSavedPaperBatch(f.env,structuredClone(input));
  assert.equal(first.requestHash,second.requestHash);
  assert.equal(await computeSavedPaperRequestHash(structuredClone(input)),expected);
  assert.deepEqual((await readAndVerifySavedSnapshot(first.papers[0])).questions,(await readAndVerifySavedSnapshot(second.papers[0])).questions);
});
test('invalid level filters and calculation-only fields on ordinary archive requests are rejected',async()=>{
  for (const levels of [[],[1,1],[0],[6],[1,1.5],['1'],null,'1']) {
    const f=fixture();delete f.input.selection_filters.practiceLevel;f.input.selection_filters.practiceLevels=levels;
    await fails(prepareSavedPaperBatch(f.env,f.input));
  }
  let f=fixture();f.input.selection_filters.practiceLevels=[f.input.selection_filters.practiceLevel];
  await fails(prepareSavedPaperBatch(f.env,f.input));
  for (const field of ['practiceLevel','practiceLevels']) {
    f=fixture();f.input.papers[0].meta.sourceKind='other';
    delete f.input.selection_filters.practiceLevel;
    f.input.selection_filters[field]=field==='practiceLevel'?1:[1];
    await fails(computeSavedPaperRequestHash(f.input));
  }
});
test('rejects forged content, wrong grade, and unselected skill',async()=>{
  for(const mutate of [x=>{x.papers[0].questions[0].content='위조'},x=>{x.selection_filters.grade='고1'},x=>{x.selection_filters.sourceFiles=['calculation/data/other.json']}]){
    const f=fixture();mutate(f.input);await fails(prepareSavedPaperBatch(f.env,f.input));
  }
});
test('rejects mixed calculation and other paper kinds',async()=>{
  const f=fixture(), other=structuredClone(f.input.papers[0]);other.part_index=1;other.meta.sourceKind='other';
  other.questions[0].questionUid='qid_v1_'+'a'.repeat(64);other.meta.questionUids=[other.questions[0].questionUid];f.input.papers.push(other);
  await fails(prepareSavedPaperBatch(f.env,f.input));
});

test('new calculation assignments need a full eight-question page from the current active pool', async () => {
  const { env, input, docs, questions } = fixture();
  const paper = input.papers[0];
  paper.questions = questions.filter(q => q.practiceLevel === input.selection_filters.practiceLevel).slice(0, 8);
  paper.meta.questionUids = paper.questions.map(q => q.questionUid);
  const result = await prepareSavedPaperBatch(env, input);
  const snapshot = await readAndVerifySavedSnapshot(result.papers[0]);
  await validateCalculationForIssue(env, snapshot);
  await fails(validateCalculationForIssue(env, { ...snapshot, questions: snapshot.questions.slice(1) }));
  await fails(validateCalculationForIssue(env, { ...snapshot, meta: { ...snapshot.meta, qpp: 4 } }));

  const file = '/archive/' + snapshot.questions[0].sourceFile;
  const idxFile = '/archive/calculation/data/index.json';
  const updated = JSON.parse(docs.get(file));
  const index = JSON.parse(docs.get(idxFile));
  const omitted = updated.skill.questions.shift();
  updated.skill.questions.forEach(q => { q.provenance.generator = 'next revision'; });
  docs.set(file, JSON.stringify(updated));
  index.skills[0].sha256 = hash(docs.get(file));
  index.skills[0].count--;
  index.skills[0].levels[omitted.practiceLevel]--;
  docs.set(idxFile, JSON.stringify(index));

  await fails(validateCalculationForIssue(env, snapshot));
  const retained = { ...snapshot, questions: [...snapshot.questions.slice(1), questions[20]] };
  await validateCalculationForIssue(env, retained);
});
