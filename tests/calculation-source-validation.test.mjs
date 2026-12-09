import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createHash, webcrypto } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { validateCalculationSources } from '../apmath/worker-backup/worker/helpers/calculation-sources.js';
if (!globalThis.crypto) globalThis.crypto = webcrypto;
const hash = s => createHash('sha256').update(s).digest('hex');
const sourceFile = 'calculation/data/rationals-add.json';
const fingerprint = q => hash(JSON.stringify({content:q.content,choices:null,answer:q.answer,solution:q.solution,image:null}));
function fixture(grade = 'M1', ordinal = 1) {
  const q = {questionUid:'qid_v1_'+hash(sourceFile+'#'+ordinal),sourceFile,sourceOrdinal:ordinal,sourceFingerprint:'',unitId:'rationals',skillId:'rationals-add',grade,practiceLevel:2,content:'$1+1$',answer:'$2$',solution:'$1+1=2$',family:'덧셈',long:false,provenance:{generator:'fixture'}};
  q.sourceFingerprint=fingerprint(q);
  const skill={id:'rationals-add',title:'덧셈',grade,unitId:'rationals',unitTitle:'유리수',sourceFile,questions:[q]};
  const shard=JSON.stringify({schemaVersion:'calculation-source-v1',skill})+'\n';
  const idx=JSON.stringify({schemaVersion:'calculation-source-v1',skills:[{id:skill.id,title:skill.title,grade:skill.grade,unitId:skill.unitId,unitTitle:skill.unitTitle,file:skill.id+'.json',sha256:hash(shard),count:1,levels:{1:0,2:1,3:0,4:0,5:0}}]})+'\n';
  const urls=[];
  const documents=new Map([['/archive/calculation/data/index.json',idx],['/archive/'+sourceFile,shard]]);
  const env={ARCHIVE_PUBLIC_BASE_URL:'https://example.test/archive',ARCHIVE2_ASSETS:{async fetch(url){const path=new URL(url).pathname;urls.push(path);return documents.has(path)?new Response(documents.get(path)):new Response('',{status:404});}}};
  return {q,env,documents,urls,version:hash(idx),filters:{grade:{M1:'중1',M2:'중2',M3:'중3'}[grade],practiceLevel:2,primaryPaths:[],sourceFiles:[sourceFile]}};
}
const rejected = (promise, pattern) => assert.rejects(promise, e => e.status === 409 && pattern.test(e.message));
test('published active shards and history retain verifiable UIDs and aliases', () => {
  const root = new URL('../archive/calculation/data/',import.meta.url);
  const read = file => readFileSync(new URL(file,root),'utf8');
  const index = JSON.parse(read('index.json'));
  assert.equal(index.schemaVersion,'calculation-source-v1');
  const selectable=index.skills.filter(s=>s.worksheetSelection!==false);
  assert.equal(selectable.filter(s=>s.grade==='M2').length,45);
  assert.equal(selectable.filter(s=>s.grade==='M3').length,48);
  const compatibility=index.skills.filter(s=>s.worksheetSelection===false);
  assert(compatibility.some(s=>s.grade==='M2'));
  assert(compatibility.some(s=>s.grade==='M3'));
  assert(compatibility.every(s=>s.grade==='M2'||s.grade==='M3'));
  assert(selectable.reduce((sum,s)=>sum+s.count,0)<=13442);
  const allUids=new Map(), crossChecks=[];
  for (const row of [...index.skills,...index.retiredSkills]) {
    const raw = read(row.file);
    assert.equal(hash(raw),row.sha256,row.file);
    const {skill} = JSON.parse(raw);
    const active = new Set(skill.questions.map(q=>q.questionUid));
    assert.equal(active.size,row.count ?? 0,row.file);
    assert.equal(skill.worksheetSelection,row.worksheetSelection,row.file);
    let historical=[];
    if (skill.history) {
      const history = read(skill.history.file);
      assert.equal(hash(history),skill.history.sha256,row.file);
      historical = JSON.parse(history).questions;
    }
    const prior = new Set(historical.map(q=>q.questionUid));
    assert.equal(prior.size,historical.length,row.file);
    for (const q of [...skill.questions,...historical]) {
      assert.equal(q.questionUid,'qid_v1_'+hash(skill.sourceFile+'#'+q.sourceOrdinal));
      assert(!allUids.has(q.questionUid),q.questionUid);
      allUids.set(q.questionUid,q);
    }
    for (const [from, targets] of Object.entries(skill.crossSkillEquivalentUids || {})) {
      assert(targets.length && new Set(targets).size===targets.length);
      for (const to of targets) {
        assert(active.has(to),to);
        crossChecks.push([from,to]);
      }
    }
    for (const uid of prior) assert(!active.has(uid),uid);
    for (const [oldUid,newUid] of Object.entries(skill.equivalentUids || {})) {
      assert(prior.has(oldUid),oldUid);
      assert(active.has(newUid),newUid);
    }
  }
  assert(crossChecks.length>0);
  for (const [from,to] of crossChecks) {
    assert(allUids.has(from),from);
    assert.notEqual(allUids.get(from).skillId,allUids.get(to).skillId);
    assert.equal(allUids.get(from).grade,allUids.get(to).grade);
  }
});
test('the deployed index authenticates staged questions and existing mixed worksheets', async () => {
  const root = new URL('../archive/calculation/data/', import.meta.url);
  const read = file => readFileSync(new URL(file,root),'utf8');
  const indexBytes = read('index.json');
  const env = {ARCHIVE_PUBLIC_BASE_URL:'https://example.test/archive', ARCHIVE2_ASSETS:{
    async fetch(url) {
      const file = new URL(url).pathname.replace(/^\/archive\/calculation\/data\//,'');
      return new Response(read(file));
    }
  }};
  for (const [id,grade] of [
    ['m2-drill-systems-decimals','중2'], ['m3-drill-equations-complete-square','중3'],
    ['m2-linear-solving-elimination','중2'], ['m3-quadratic-solving-square-root','중3']
  ]) {
    const source = JSON.parse(read(id+'.json')).skill;
    const [example,...questions] = source.questions.slice(0,9);
    const filters = {grade, sourceFiles:[source.sourceFile], practiceLevels:[...new Set([example,...questions].map(q=>q.practiceLevel))]};
    const result = await validateCalculationSources(env, questions, filters, hash(indexBytes), {workedExamples:[example]});
    assert.equal(result.records.length,9,id);
    assert.deepEqual(result.sourceGrades,[grade],id);
  }
});

test('valid source is verified without manufacturing four-slot approval',async()=>{
  const f=fixture();const result=await validateCalculationSources(f.env,[f.q],f.filters,f.version);
  assert.equal(result.indexVersion,f.version);
  assert.deepEqual(result.records,[{questionUid:f.q.questionUid,sourceGrade:'중1'}]);
  assert.deepEqual(result.sourceGrades,['중1']);
  assert.deepEqual(result.canonicalAuthority.identityByUid[f.q.questionUid],{status:'VERIFIED',questionUid:f.q.questionUid,sourceArchiveFile:sourceFile,sourceOrdinal:1});
  assert.equal(JSON.stringify(result).includes('approved'),false);
  assert.deepEqual(f.urls,['/archive/calculation/data/index.json','/archive/calculation/data/rationals-add.json']);
});
test('the active shard authenticates a revised ordinal and refuses an older inactive UID', async () => {
  const current = fixture('M1', 6);
  const older = fixture();
  const verified = await validateCalculationSources(current.env, [current.q], current.filters, current.version);
  assert.equal(verified.canonicalAuthority.identityByUid[current.q.questionUid].sourceOrdinal, 6);
  await rejected(validateCalculationSources(current.env, [older.q], current.filters, current.version), /일치/);
});
test('multi-level selection accepts only canonical levels and rejects malformed level filters',async()=>{
  const f=fixture();
  const {practiceLevel,...base}=f.filters;
  const multi={...base,practiceLevels:[1,2,5]};
  const result=await validateCalculationSources(f.env,[f.q],multi,f.version);
  assert.equal(result.records[0].questionUid,f.q.questionUid);
  await rejected(validateCalculationSources(f.env,[f.q],{...base,practiceLevels:[1,3]},f.version),/일치/);
  for(const levels of [[],[2,2],[0],[6],[1,2.5],['2'],null,'2'])
    await rejected(validateCalculationSources(f.env,[f.q],{...base,practiceLevels:levels},f.version),/단계/);
  await rejected(validateCalculationSources(f.env,[f.q],{...multi,practiceLevel:2},f.version),/단계/);
  await rejected(validateCalculationSources(f.env,[{...f.q,practiceLevel:1}],{...base,practiceLevels:[1]},f.version),/일치/);
});
test('M2 and M3 are classified by their own grade and do not cross grades or levels',async()=>{
  for (const grade of ['M2','M3']) {
    const f=fixture(grade), result=await validateCalculationSources(f.env,[f.q],f.filters,f.version);
    assert.deepEqual(result.sourceGrades,[f.filters.grade]);
    await rejected(validateCalculationSources(f.env,[f.q],{...f.filters,grade:'중1'},f.version),/일치/);
    await rejected(validateCalculationSources(f.env,[f.q],{...f.filters,practiceLevel:3},f.version),/일치/);
  }
});
test('rejects modified index and shard bytes',async()=>{
  let f=fixture();f.documents.set('/archive/calculation/data/index.json','{}');
  await rejected(validateCalculationSources(f.env,[f.q],f.filters,f.version),/해시/);
  f=fixture();f.documents.set('/archive/calculation/data/rationals-add.json','{}');
  await rejected(validateCalculationSources(f.env,[f.q],f.filters,f.version),/해시/);
});
test('rejects forged content, identity, grade, selection and additional image',async()=>{
  for (const patch of [{content:'forged'}, {sourceOrdinal:2}, {questionUid:'qid_v1_forged'}, {grade:'M1_PREP'}, {practiceLevel:3}, {image:'https://attacker.test/x'}, {reviewStatus:'approved'}, {sourceArchiveFile:'other.json'}]) {
    const f=fixture();await rejected(validateCalculationSources(f.env,[{...f.q,...patch}],f.filters,f.version),/일치|번호|추가/);
  }
  let f=fixture();await rejected(validateCalculationSources(f.env,[f.q],{...f.filters,grade:'고1'},f.version),/학년/);
  f=fixture();await rejected(validateCalculationSources(f.env,[f.q],{...f.filters,grade:'중2'},f.version),/일치/);
  f=fixture();await rejected(validateCalculationSources(f.env,[f.q],{...f.filters,practiceLevel:3},f.version),/일치/);
  f=fixture();await rejected(validateCalculationSources(f.env,[f.q],{...f.filters,sourceFiles:['calculation/data/other.json']},f.version),/선택 범위/);
  f=fixture();await rejected(validateCalculationSources(f.env,[f.q],{...f.filters,primaryPaths:['other']},f.version),/선택 범위/);
  f=fixture();await rejected(validateCalculationSources(f.env,[f.q],{...f.filters,scopeQuestionUids:['qid_v1_other']},f.version),/선택 범위/);
});
test('rejects untrusted shard paths before fetching them',async()=>{
  const f=fixture(), idx=JSON.parse(f.documents.get('/archive/calculation/data/index.json'));
  idx.skills[0].file='../../other.json';const text=JSON.stringify(idx);f.documents.set('/archive/calculation/data/index.json',text);
  await rejected(validateCalculationSources(f.env,[f.q],f.filters,hash(text)),/목록/);
  assert.equal(f.urls.length,1);
});
test('uses worker-compatible manual redirects and refuses redirected responses',async()=>{
  let f=fixture();const read=f.env.ARCHIVE2_ASSETS.fetch;
  f.env.ARCHIVE2_ASSETS.fetch=async (url,init)=>{assert.equal(init.redirect,'manual');return read(url,init)};
  await validateCalculationSources(f.env,[f.q],f.filters,f.version);
  f=fixture();f.env.ARCHIVE2_ASSETS.fetch=async()=>new Response(null,{status:302,headers:{location:'https://attacker.test/data'}});
  await rejected(validateCalculationSources(f.env,[f.q],f.filters,f.version),/읽을 수 없습니다/);
  f=fixture();f.env.ARCHIVE2_ASSETS.fetch=async()=>{const r=new Response('{}');Object.defineProperty(r,'redirected',{value:true});return r};
  await rejected(validateCalculationSources(f.env,[f.q],f.filters,f.version),/읽을 수 없습니다/);
});
