// Portable offline proof. Real publication layout, student decoder, source parser,
// matcher and issuance projector; registration is a synthetic canonical authority.
import test from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { createRequire } from 'node:module';
import { buildRecommendationAssets, recommendationCard } from '../tools/lib/build-student-recommendation-assets.mjs';
import { planPublicData } from '../tools/lib/archive-public-data.mjs';
import { staticQuestionBank } from '../tools/lib/static-question-bank.mjs';
import { projectAnswerVisibilitySnapshot } from '../apmath/worker-backup/worker/helpers/assignment-answer-policy.js';
import { resolve, immutableCache } from '../apmath/worker-backup/worker/helpers/student-recommendation-assets.js';

const require = createRequire(import.meta.url);
const T = require('../apmath/student/self-study-type.js');
const S = require('../apmath/student/self-study-similar.js');
const hash = data => createHash('sha256').update(data).digest('hex');
const version = 'archive2-canonical-v1:' + hash('synthetic');
const original = 'original/high/x.js', child = 'similar/high/x_유사.js';
const other = 'original/high/y.js', held = 'original/high/z.js';
const files = [original, child, other, held];
const uid = file => 'qid_v1_' + hash(file === held ? 'preserved-alias' : file + '#1');
const raw = file => ({ id: 1, content: ['A','B','C','D'][files.indexOf(file)], choices: null, answer: '1', solution: '풀이',
  ...(file === child ? { sourceQid: '1' } : {}) });
const fingerprint = file => hash(JSON.stringify({content:raw(file).content,choices:null,answer:'1',solution:'풀이',image:null}));
const bank = file => 'window.questionBank = ' + JSON.stringify([raw(file)]) + ';';
const ref = file => ({file, ordinal:1, uid:uid(file), fingerprint:fingerprint(file)});
const canonical = {
  async loadSourceVerificationShard(_fetcher, _base, expected, file) {
    assert.equal(expected, version);
    assert.ok(files.includes(file));
    return { projectionVersion: version,
      shard: { sourceFile:file, sourceSha256:hash(bank(file)), records:[{
        identityStatus:'VERIFIED', questionUid:uid(file), sourceFile:file, sourceOrdinal:1, sourceQuestionNo:'1',
        sourceFingerprint:fingerprint(file), identitySourceFile:file, identitySourceOrdinal:1,
      }] } };
  },
};
async function fixture({ reverse = false, extra = false, changedSource = false } = {}) {
  const entries = [];
  function add(path, value) {
    const content = Buffer.from(typeof value === 'string' ? value : JSON.stringify(value));
    entries.push({path,content,bytes:content.length});
  }
  const dir = 'archive/data/archive2-catalog-shards-v1/student-type/';
  const base = { schemaVersion:'archive2-student-type-v1', indexVersion:version };
  add(dir+'index.json', {...base, files:Object.fromEntries(files.map(f=>[f,0])), blockedPositions:[],
    shards:[{ ck:'test', path:'test.json', items:files.length }]});
  add(dir+'test.json', { ...base, ck:'test', files, keys:['tpl','pt'], digests:files.map(f=>hash(JSON.stringify([raw(f)]))),
    items:files.map((file,i)=>[i,1,'1',0,1,7,2,uid(file).slice(7)]) });
  add('archive/data/similar-links-v1.json', {version:1,map:{[original]:[[child,1]]}});
  for (const file of files) add('archive/exams/'+file,bank(file)+(file===original && changedSource ? 'throw Error();' : ''));
  if (extra) add('archive/data/different.json', { changed:true });
  const plan = await planPublicData(reverse ? entries.reverse() : entries);
  const store = new Map(plan.pages.map(e=>[e.path,e.content])), calls = [];
  const { pin } = await buildRecommendationAssets({
    plan, version, deps:{ T, S, staticQuestionBank, canonical, projectAnswerVisibilitySnapshot },
    emit(key, data) { assert.equal(key, 'recommendations/v1/'+hash(data)+'.json'); store.set(key,data); }
  });
  const transport = key => { calls.push(key); return store.has(key) ? new Response(store.get(key)) : new Response(null,{status:404}); };
  return { pin, store, calls, transport };
}
const input = { origin:ref(original), held:[ref(held)], open:[], questionCount:1, seed:'student|assignment|1' };

test('private release is deterministic; new public release rotates root; no cross-release fallback', async () => {
  const a = await fixture(), b = await fixture({ reverse:true }), c = await fixture({ extra:true });
  assert.deepEqual(a.pin, b.pin);
  assert.notEqual(a.pin.manifest,c.pin.manifest);
  assert.notEqual(a.pin.root,c.pin.root);
  const cache = immutableCache();
  const cold = await resolve(input,{...a,cache});
  assert.deepEqual(cold.candidates.map(r=>r.kind),['direct','tpl']);
  assert.ok(cold.candidates.every(r=>r.uid!==input.held[0].uid));
  assert.deepEqual(cold.candidates[0].parents[0],cold.origin);
  const start = a.calls.length;
  assert.deepEqual(await resolve(input,{...a,cache}),cold);
  assert.deepEqual(a.calls.slice(start),Array(2).fill('archive/data-release-v1.json'));
  await assert.rejects(resolve(input,{ ...c,cache,pin:a.pin }));
  await assert.rejects(resolve(input,{ ...c,cache,pin:{ ...c.pin,root:a.pin.root } }));
  await assert.rejects(fixture({changedSource:true}));
});
test('direct parent overlap still permits unrelated fallback; open family and stale fingerprint close', async () => {
  const f = await fixture();
  const filtered = await resolve({...input,held:[...input.held,ref(child)]},f);
  assert.deepEqual(filtered.candidates.map(r=>[r.kind,r.uid]),[['tpl',uid(other)]]);
  assert.deepEqual((await resolve({...input,open:[original]},f)).candidates,[]);
  await assert.rejects(resolve({...input,held:[{...ref(held),fingerprint:hash('stale')}]},f));
  const key = 'recommendations/v1/'+f.pin.root+'.json';
  f.store.set(key,Buffer.from('{}'));
  await assert.rejects(resolve(input,{...f,cache:immutableCache()}));
});
test('complete question must pass issuance policy before projection', () => {
  const q = raw(original);
  assert.ok(recommendationCard(q,projectAnswerVisibilitySnapshot));
  for (const name of ['figures','parts','sharedPassage','solutionSvg','questionImage','diagram','rubric']) {
    assert.equal(recommendationCard({...q,[name]:['material']},projectAnswerVisibilitySnapshot),null);
  }
});
