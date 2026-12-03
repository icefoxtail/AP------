import test from 'node:test';
import assert from 'node:assert/strict';
import {captureExamOutputKey} from '../production/capture-exam-output-key.mjs';
const under=s=>'archive/exams/types/high/h2/'+s+'.js';
test('keeps existing safe exam output keys unchanged',()=>{
  for(const name of ['25_효천고_2학기_중간_고1_기출','22_exam.name-1','가나다'])assert.equal(captureExamOutputKey(under(name)),name);
});
test('maps the actual infinity-named source to an ASCII path without losing distinctions',()=>{
  const source=under('미적분II_016_∞∞꼴의수열의극한의활용_고2_유형은행1');
  const key=captureExamOutputKey(source);assert.match(key,/^uid-[0-9a-f]{64}$/);assert.equal(key,captureExamOutputKey(source));
  assert.notEqual(key,captureExamOutputKey(source.replace('types/high/h2','types/high/h1')));
  assert.notEqual(key,captureExamOutputKey(source.replace('016_∞∞','017_∞∞')));
  // The entire hash namespace is reserved, including a source whose basename matches this key.
  assert.notEqual(key,captureExamOutputKey(under(key)));
  for(const lookalike of [key.toUpperCase(),'UID-'+key.slice(4),'uId-'+key.slice(4).toUpperCase()])assert.notEqual(key.toLowerCase(),captureExamOutputKey(under(lookalike)).toLowerCase());
});
test('NFC and NFD source filenames cannot silently share a generated key',()=>{
  const nfc='가∞',nfd=nfc.normalize('NFD');assert.notEqual(nfc,nfd);
  assert.notEqual(captureExamOutputKey(under(nfc)),captureExamOutputKey(under(nfd)));
});
test('traversal and noncanonical source paths are still rejected before mapping',()=>{
  for(const bad of ['../archive/exams/x.js','archive/exams/../secret.js','archive/exams//x.js','archive/exams/x/./a.js','archive/exams/x\\a.js','archive/exams/x\0.js','C:/archive/exams/x.js','archive/exams/x.svg'])
    assert.throws(()=>captureExamOutputKey(bad),/CAPTURE_SOURCE_PATH_INVALID/);
});
test('Windows reserved, trailing-dot and legacy-prefix lookalikes use safe distinct keys',()=>{
  const keys=['CON','NUL.txt','LPT1','name.','uid-'+'a'.repeat(64)].map(n=>captureExamOutputKey(under(n)));
  for(const k of keys)assert.match(k,/^uid-[0-9a-f]{64}$/);
  assert.equal(new Set(keys).size,keys.length);
});

test('actual infinity-named source passes UID and output-scope checks before any browser launch',async()=>{
  const {measureArchiveTypographyPolicy}=await import('../production/construction-archive-capture-v1.mjs');
  const {assetIdentity}=await import('../production/contracts.mjs');
  const {randomUUID}=await import('node:crypto');
  const sourcePath='archive/exams/types/high/h2/미적분II_016_∞∞꼴의수열의극한의활용_고2_유형은행1.js';
  const uid='미적분II_016_∞∞꼴의수열의극한의활용_고2_유형은행1|4';
  const controller=new AbortController();controller.abort();
  await assert.rejects(()=>measureArchiveTypographyPolicy({identity:assetIdentity(uid,'SOLUTION_VISUAL','decisive-relation'),sourcePath,ordinal:4,requestedSizeClass:'full',intrinsicSvg:{width:400,height:300},runId:'uid-probe-'+randomUUID(),signal:controller.signal}),error=>error?.code==='ARCHIVE_CAPTURE_CANCELLED');
});
