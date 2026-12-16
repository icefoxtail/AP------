import test from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { generateKeyPairSync } from 'node:crypto';
import delivery from '../archive/archive-data-delivery.js';
import { planPublicData, digest } from '../tools/lib/archive-public-data.mjs';
import { collectProof } from '../tools/ci/archive-release/transfer-proof.mjs';
import { localLedger, hashJSON } from '../tools/ci/archive-release/ledger.mjs';
import { immutableStore } from '../tools/ci/archive-release/storage.mjs';
import { CATALOG, openReader, webTransport } from '../tools/ci/archive-release/reader.mjs';
import { publisher } from '../tools/ci/archive-release/publisher.mjs';
import { workerPreflight } from '../tools/ci/archive-release/preflight.mjs';
import { deltaBinding } from '../tools/ci/archive-release/snapshot.mjs';
import { nextBatch, queueSummary, registrationTargets } from '../tools/ci/archive-release/registration.mjs';
import { splitIdentity, joinIdentity } from '../tools/ci/archive-release/identity.mjs';
import { buildLookups } from '../archive/tools/intelligence/sync-question-identity-map-v1.mjs';

const image = 'archive/assets/images/학교/문제.svg', path = id => 'archive/exams/' + id + '.js';
const uid = id => 'qid_v1_' + digest(id);
const file = (path, text) => ({ path, content: Buffer.from(text), bytes: Buffer.byteLength(text) });
const entry = (id, version) => file(path(id), 'window.questionBank=' + JSON.stringify([
  { questionUid: uid(id), content: '문항 ' + id, solution: version, answer: '4' },
]) + ';');
const shard = CATALOG + 'shard-m1.json', app = digest('contract');
async function input({ a = '1', b = '1', fig = 'one', v = 'v1', held = false, commit = '1'.repeat(40) } = {}) {
  const indexVersion = 'archive2-canonical-v1:' + digest(v);
  const bank = [entry('가', a), entry('나', b)];
  const chunk = file(shard, JSON.stringify({ schemaVersion:'archive2-catalog-shard-v2',key:'m1',indexVersion,records:[1] })+'\n');
  const index = file(CATALOG + 'index.json', JSON.stringify({ schemaVersion:'archive2-catalog-shards-v1',indexVersion,
    shards: [{ path: 'shard-m1.json', sha256: digest(chunk.content), bytes: chunk.bytes }] }));
  const stage = await planPublicData([...bank, index, chunk]);
  const receipt = { schemaVersion:'ARCHIVE_PAGES_RELEASE_V1', registeredMainSHA:commit,
    packageDigest:digest('pages'), externalDependencyDigest:digest('assets'), validatorDigest:digest('validator'),
    archiveValidationDigest:digest('checks'), fileCount:10, totalBytes:500, publicDataManifest:stage.manifest, releaseGate:'RELEASE_GATE_PASS' };
  const { proof } = await collectProof({readReceipt:()=>receipt,getBytes:key=>stage.objects.get(key).source.content});
  const picture = Buffer.from('<svg><title>' + fig + '</title></svg>');
  const exams = ['가','나'].map((id,i)=>({ id, file:path(id), uids:[uid(id)], sha256:digest(bank[i].content),
    images: i ? [image] : [], review:digest('approved-'+id) }));
  return { receipt, proof, exams: held ? exams.slice(0,1) : exams,
    held:held ? [{ id:'나', file:path('나'),reason:'required figure not ready' }] : [],
    images:[{ path:image,sha256:digest(picture),bytes:picture.length }],
    readInput:(p,k)=>p===image ? picture : stage.objects.get(k).source.content };
}
function mockReadback(job) {
  return { scope:job.scope, commit:'a'.repeat(40), receipts:job.targets.map(t=>({
    ...t, schemaVersion:'archive-main-merge-meta-v1', studentPayloadHash:digest(t.questionUid),metadataRegistrationStatus:'REGISTERED',
  })) };
}
async function fixture(t) {
  const maps = [new Map(),new Map()];
  function storage(i) {
    return immutableStore({
      read: async key => { if (!maps[i].has(key)) throw Error('Missing'); return maps[i].get(key); },
      create: async (key,bytes) => { if (!maps[i].has(key)) maps[i].set(key,Buffer.from(bytes)); },
    }, { privateStore:i===1 });
  }
  const store=storage(0), proofs=storage(1);
  const ledger=await localLedger(':memory:',app);
  t.after(()=>ledger.close());
  const { privateKey, publicKey:key }=generateKeyPairSync('ec',{ namedCurve:'P-256' });
  const publicKey=key.export({format:'jwk'});
  const student={ descriptor:()=>ledger.descriptor(), readObject:store.read };
  const config={ledger,store,proofs,privateKey,publicKey,app,student,authorize:async()=>true};
  const service=publisher(config);
  const read=async (extra={})=>openReader({...student,delivery,publicKey,app,...extra});
  const jobs=new Map();
  const hooks={probe:async()=>true,lookupGit:async job=>jobs.get(job.id),
    register:async job=>jobs.set(job.id,mockReadback(job)),compareIndex:async()=>'IDENTICAL'};
  const publish=async (id,options={},settings={})=>service.publish({event:digest(id),parent:await ledger.head(),
    input:await input(options),...settings});
  const resume=(extra={})=>service.resume({...hooks,...extra});
  return {config,ledger,read,jobs,publish,resume,service,objects:maps[0],store};
}

test('one pointer per view, independently signed rollback, immutable images and exact catalog bytes',async t=>{
  const f=await fixture(t);
  await assert.rejects(f.read(),/NO_CURRENT/);
  const first=await f.publish('first');
  const older=await f.read();
  const old=await older.bytes(image);
  assert.equal((await f.resume()).state,'DONE');
  const next=await f.publish('second',{a:'2',fig:'two',v:'v2'});
  assert.equal(next.row.generation,2);
  assert.deepEqual(next.metrics.affected,['나','가'].sort());
  const newer=await f.read();
  assert.deepEqual(await older.bytes(image),old);
  assert.notDeepEqual(await newer.bytes(image),old);
  const snapshots=await Promise.all([first.row,next.row].map(f.service.recover));
  assert.equal(snapshots[0].rows[shard][0],snapshots[1].rows[shard][0]);
  for (const reader of [older,newer]) {
    const idx=await (await reader.fetch(CATALOG+'index.json')).json();
    const body=await reader.bytes(shard);
    assert.equal(digest(body),idx.shards[0].sha256);
    assert.equal(idx.indexVersion,JSON.parse(Buffer.from(body)).indexVersion);
  }
  await assert.rejects(f.read({app:digest('wrong')}),/INCOMPATIBLE/);
  await assert.rejects(f.read({descriptor:async()=>{const doc=JSON.parse(next.row.envelope);
    doc.payload.generation++;return Response.json(doc);}}),/BAD_RELEASE_SIGNATURE/);
  await assert.rejects(newer.bytes('archive/assets/images/../hidden.svg'),/INVALID_IMAGE/);
  await assert.rejects(newer.bytes('apmath/worker-backup/private.json'),/OUTSIDE/);
  await assert.rejects(newer.bytes('archive/exams/missing.js'),/UNPUBLISHED/);
  await assert.rejects(f.read({generation:1}),/INCOMPATIBLE/);
  const rollback=await f.service.publish({event:digest('rollback'),parent:await f.ledger.head(),rollbackTo:1});
  assert.equal(rollback.row.generation,3);
  assert.deepEqual(await (await f.read()).bytes(image),old);
  assert.equal((await f.resume()).state,'DONE');
  assert.equal(f.jobs.size,1);
  assert.equal((await f.ledger.get(2)).state,'SUPERSEDED');
});

test('partial release: a held revision must equal the old published bytes and is never registered',async t=>{
  const f=await fixture(t);
  await f.publish('one');
  await f.resume();
  await assert.rejects(f.publish('drift',{b:'not ready',held:true}),/SOURCE_NOT_IN_RELEASE/);
  await assert.rejects(f.publish('picture',{fig:'not ready',held:true}),/HELD_IMAGE/);
  assert.equal((await f.ledger.head()).generation,1);
  const second=await f.publish('two',{a:'change',held:true});
  const data=await f.service.recover(second.row);
  assert.deepEqual(registrationTargets(data).map(t=>t.questionUid),[uid('가')]);
  await assert.rejects(f.resume({probe:async()=>false}),/STUDENT_NOT_CONFIRMED/);
  assert.equal(f.jobs.size,1);
  await f.resume();
  assert.deepEqual(f.jobs.get(second.row.digest).receipts.map(t=>t.questionUid),[uid('가')]);
});

test('a gated one-exam delta needs no further Pages receipt, reads only its new source and never opens unrelated input',async t=>{
  const f=await fixture(t);
  const first=await f.publish('original');
  await f.resume();
  const old=await f.service.recover(first.row);
  const parent=await f.ledger.head();
  const change=await input({a:'corrected'});
  const source=entry('가','corrected');
  delete change.proof;
  delete change.receipt.publicDataManifest;
  delete change.receipt.releaseGate;
  change.receipt.registeredMainSHA='b'.repeat(40);
  const read=[];
  change.readInput=(p)=>{read.push(p);return source.content;};
  change.delta=[{path:source.path,before:old.files[source.path][0],after:[digest(source.content),source.bytes]}];
  change.changedPaths=new Set([source.path]);
  const steps=Object.fromEntries(['context','package_shards','pages_build','release_order','public_data',
    'staged_site_chrome','worker_order','snapshot_guard'].map(name=>[name,{outcome:'success'}]));
  change.gate={steps,binding:deltaBinding(change,parent,app)};
  const publish=()=>f.service.publish({event:digest('patch'),input:change,parent});
  steps.worker_order.outcome='skipped';
  await assert.rejects(publish(),/UNVERIFIED_DELTA/);
  steps.worker_order.outcome='success';
  change.receipt.registeredMainSHA='c'.repeat(40);
  await assert.rejects(publish(),/UNVERIFIED_DELTA/);
  change.receipt.registeredMainSHA='b'.repeat(40);
  change.delta.push({path:'archive/exams/unrelated.meta.json',before:null,after:[digest('x'),1]});
  change.gate.binding=deltaBinding(change,parent,app);
  await assert.rejects(publish(),/UNREVIEWED_EXAM_CHANGE/);
  change.delta.pop();
  change.gate.binding=deltaBinding(change,parent,app);
  const result=await publish();
  assert.equal(result.metrics.written,3);
  assert.deepEqual(read,[source.path]);
  assert.deepEqual(result.metrics.affected,['가']);
  assert.deepEqual(registrationTargets(await f.service.recover(result.row)).map(t=>t.questionUid),[uid('가')]);
  assert.deepEqual(await (await f.read()).bytes(source.path),new Uint8Array(source.content));
});

test('lost Git acknowledgement, failure before Git, index-only followup and no recursive registration',async t=>{
  const f=await fixture(t);
  const first=await f.publish('one');
  await assert.rejects(f.resume({register:async()=>{throw Error('before Git');}}),/before Git/);
  assert.equal((await f.ledger.current()).state,'REGISTER');
  await assert.rejects(f.resume({register:async job=>{f.jobs.set(job.id,mockReadback(job));throw Error('after Git');}}),/after Git/);
  const saved=await f.resume({register:async()=>assert.fail('duplicate writer'),compareIndex:async()=>'REQUIRES_INDEX'});
  assert.equal(saved.state,'GIT_SAVED');
  await assert.rejects(f.publish('third',{a:'2',commit:saved.git_sha},{indexOf:first.row.digest}),/INDEX_CHANGED/);
  const child=await f.publish('child',{v:'v2',commit:saved.git_sha},{indexOf:first.row.digest});
  assert.equal(child.row.kind,'index');
  assert.equal((await f.resume()).state,'DONE');
  assert.equal((await f.resume()).state,'DONE');
  assert.equal(f.jobs.size,1);
});

test('stale parent, wrong approval, replay and losing a lease produce no duplicate outbox',async t=>{
  const f=await fixture(t);
  const parent=await f.ledger.head();
  const request={event:digest('one'),parent,input:await input()};
  await assert.rejects(publisher({...f.config,authorize:async()=>false}).publish(request),/NOT_AUTHORIZED/);
  const lease=await f.ledger.claim(parent);
  await assert.rejects(f.service.publish(request),/CONFLICT/);
  assert.equal(await f.ledger.current(),null);
  await f.ledger.release(lease);
  const first=await f.service.publish(request);
  assert.equal((await f.service.publish(request)).replay,true);
  await assert.rejects(f.service.publish({...request,input:await input({a:'2'})}),/EVENT_CONFLICT/);
  await assert.rejects(f.publish('late',{b:'3'},{parent}),/STALE_PARENT/);
  assert.equal((await f.publish('no-change')).unchanged,true);
  await assert.rejects(f.resume({lookupGit:async job=>({...mockReadback(job),receipts:[]})}),/UNBOUND_REGISTRATION/);
  const live=await f.ledger.current();
  assert.equal(live.digest,first.row.digest);
  assert.equal(live.state,'REGISTER');
  const envelope=JSON.parse(live.envelope);
  assert.equal(JSON.stringify(envelope).includes('qid_v1_'),false);
  assert.equal((await f.ledger.descriptor()).headers.get('cache-control'),'no-store');
  assert.equal(await f.ledger.get(2),null);
});

test('a concurrent recovery cannot invoke a second writer while a registration lease is held',async t=>{
  const f=await fixture(t);
  await f.publish('one');
  let calls=0;
  const done=await f.resume({register:async(job,renew)=>{
    calls++;
    await assert.rejects(f.resume(),/RELEASE_CONFLICT/);
    await renew();
    f.jobs.set(job.id,mockReadback(job));
  }});
  assert.equal(done.state,'DONE');
  assert.equal(calls,1);
});

test('registration continues automatically and reuses the first durable batch after interrupted acknowledgment',async t=>{
  const f=await fixture(t);
  await f.publish('batch');
  const seen=new Set(),writes=[];
  const hooks={
    budget:1, groupTargets:job=>job.targets.map((target,i)=>({lane:'changed',since:i,targets:[target]})),
    lookupGit:async job=>job.targets.every(t=>seen.has(t.questionUid))?mockReadback(job):null,
    register:async (part,renew)=>{
      await renew();
      assert.equal(part.targets.length,1);
      const id=part.targets[0].questionUid;
      assert.ok(!seen.has(id));
      seen.add(id);writes.push(id);
      if(writes.length===1)throw Error('interrupted');
    },
  };
  await assert.rejects(f.resume(hooks),/interrupted/);
  assert.equal((await f.resume(hooks)).state,'DONE');
  assert.deepEqual(writes,[uid('가'),uid('나')]);
});

test('corrupt and omitted sources, images, approval or an incomplete image audit cannot advance the pointer',async t=>{
  const f=await fixture(t);
  for (const [change,reason] of [
    [i=>i.receipt.releaseGate='FAIL',/UNVERIFIED_PUBLICATION/],
    [i=>i.receipt.r2Pending=[image],/UNVERIFIED_IMAGE/],
    [i=>i.receipt.r2AuditIncomplete=true,/UNVERIFIED_IMAGE/],
    [i=>i.images=[],/MISSING_REQUIRED/],
    [i=>i.exams[1].uids=i.exams[0].uids,/UID_CONFLICT/],
    [i=>i.exams[0].review='',/UNVERIFIED_EXAM/],
    [i=>i.changedPaths=new Set(),/UNRELATED/],
    [i=>i.readInput=()=>Buffer.from('incorrect'),/INPUT_MISMATCH/],
  ]) {
    const i=await input();change(i);
    await assert.rejects(f.publish('try',{},{input:i}),reason);
    assert.equal(await f.ledger.current(),null);
  }
  const first=await f.publish('ok');
  const snap=await f.service.recover(first.row);
  const key=delivery.objectKey(path('가'),snap.files[path('가')][0]);
  f.objects.set(key,Buffer.from('damaged'));
  await assert.rejects(f.resume(),/CORRUPT_OBJECT/);
  assert.equal(f.jobs.size,0);
  await assert.rejects(f.store.read('proofs/'+digest('private')+'.json'),/INVALID_RELEASE_KEY/);
});

test('release transport never follows redirects, accepts a supplied object URL, or sends credentials',async()=>{
  const calls=[];
  const t=webTransport({descriptorURL:'https://school.test/current',objectBase:'https://cdn.test/data/',
    fetcher:async(url,init)=>{calls.push([url,init]);return new Response('ok');}});
  await t.descriptor();
  await t.readObject('objects/'+digest('object')+'.js');
  await assert.rejects(t.readObject('https://other.test/file.js'),/INVALID_OBJECT_KEY/);
  assert.equal(calls[0][1].cache,'no-store');
  assert.ok(calls.every(([,opts])=>opts.redirect==='error'&&opts.credentials==='omit'));
});

test('worker preflight does not poll the network for an identical snapshot and refuses invalid bases',async()=>{
  const cwd=process.cwd(), head=execFileSync('git',['rev-parse','HEAD'],{encoding:'utf8'}).trim();
  const api={listRuns:()=>assert.fail('unchanged Worker should not wait')};
  const result=await workerPreflight({cwd,head,base:head,api});
  assert.equal(result.ready,true);
  assert.equal(result.worker,'unchanged');
  await assert.rejects(workerPreflight({cwd,head,base:'main',api}),/FULL_SHA/);
});

test('248 approved sets are re-planned without duplicate submissions after an interrupted batch',async()=>{
  const {plan}=await import('../tools/ci/archive-intake.mjs');
  const items=Array.from({length:248},(_,i)=>({branch:'work/set-'+i,status:'approved',review:'fixture-'+i,
    changes:[{name:path('set-'+i),before:null,after:'100644 '+digest('set-'+i).slice(0,40)}]}));
  const tree=new Map();
  for(let i=0;i<5;i++){
    const next=plan(items,tree);
    assert.equal(next.held.length,0);
    assert.equal(next.ready.length,2);
    for(const group of next.ready){
      assert.ok(group.sets<=25);
      for(const f of group.files){assert.ok(!tree.has(f.name));tree.set(f.name,f.after);}
    }
  }
  assert.equal(tree.size,items.length);
  const last=plan(items,tree);
  assert.equal(last.identical.length,items.length);
  assert.deepEqual(last.ready,[]);
});

test('2,103 independent targets drain with 300 attempts, old work gets a share, atomic groups keep priority',()=>{
  const groups=Array.from({length:2103},(_,i)=>({since:i,lane:['changed','pending','fixed'][i%3],targets:[{questionUid:uid(String(i))}]}));
  let pending=groups, rounds=0;
  const ids=new Set();
  while(pending.length) {
    const batch=nextBatch(pending);
    assert.ok(batch.selected.length>0&&batch.selected.length<=300);
    for(const t of batch.selected)ids.add(t.questionUid);
    rounds++;
    pending=batch.rest;
    assert.equal(batch.continueNow,Boolean(pending.length));
  }
  assert.equal(rounds,8);
  assert.equal(ids.size,2103);
  const big={lane:'fixed',since:1,targets:groups.slice(0,260).flatMap(g=>g.targets)};
  const more=nextBatch([big,...groups.slice(260,600)]);
  assert.ok(more.rest.some(g=>g.targets.length===260));
  assert.equal(nextBatch(more.rest).selected[0],big.targets[0]);
  assert.equal(nextBatch([{...big,targets:groups.slice(0,301).flatMap(g=>g.targets)}]).oversized.length,1);
  const totals=queueSummary({lastProcessedCommit:'last',pending:{x:{}},inventoryNotes:{a:{target:{lastReasons:['x']}}}},
    [['x',{}],['y',{}]]);
  assert.deepEqual([totals.pending,totals.additionalSinceCursorOrPilot,totals.uniqueCandidates,totals.notedRefusals],[1,1,2,1]);
});

test('UID split preserves blank numbers, duplicate legacy numbers, ordering, header and retired history',()=>{
  const records=['7','7',''].map((n,i)=>({questionUid:uid('q'+i),sourceArchiveFile:'a.js',
    sourceOrdinal:i+1,sourceQuestionNo:n,legacyQKey:'a.js_'+n}));
  const doc={schemaVersion:'question-identity-map-v1',records,lookup:buildLookups(records),retiredExplicitQuestionUids:[uid('old')]};
  const original=Buffer.from(JSON.stringify(doc)+'\n'),parts=splitIdentity(original);
  assert.deepEqual(joinIdentity(parts),original);
  parts.parts.clear();
  assert.throws(()=>joinIdentity(parts),/SHARD_CORRUPT/);
  doc.retiredExplicitQuestionUids=[records[0].questionUid];
  assert.throws(()=>splitIdentity(JSON.stringify(doc)),/RETIRED/);
});
