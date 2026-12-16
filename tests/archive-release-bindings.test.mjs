import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { generateKeyPairSync } from 'node:crypto';
import { applyD1Script } from './helpers/d1-fixture-sql.cjs';
import { digest, planPublicData } from '../tools/lib/archive-public-data.mjs';
import { collectProof } from '../tools/ci/archive-release/transfer-proof.mjs';
import { openLedger } from '../tools/ci/archive-release/ledger.mjs';
import { publisher } from '../tools/ci/archive-release/publisher.mjs';
import { bucketStore } from '../tools/ci/archive-release/storage.mjs';
import { CURRENT } from '../tools/ci/archive-release/host.mjs';

const worker = createRequire(new URL('../apmath/worker-backup/worker/package.json',import.meta.url));
const { Miniflare } = worker('miniflare');
const { build } = worker('esbuild');

test('D1 publishes only a signed descriptor, R2 retains the old image and a Worker pins the same revision',async t=>{
  const {privateKey,publicKey:pub}=generateKeyPairSync('ec',{namedCurve:'P-256'});
  const publicKey=pub.export({format:'jwk'}),app=digest('local contract');
  const bundle=await build({stdin:{ resolveDir:process.cwd(), contents:
    "import {currentResponse,openArchive} from './tools/ci/archive-release/host.mjs';"+
    "export default {async fetch(req,env){ if(new URL(req.url).pathname!=='/check') return currentResponse(req,env.LEDGER);"+
    "const view=await openArchive({archiveBase:'https://school.test/archive/',app:env.APP,publicKey:JSON.parse(env.KEY),"+
    "descriptor:()=>currentResponse(new Request('https://school.test"+CURRENT+"'),env.LEDGER),"+
    "readObject:async key=> (await env.ASSETS.get(key)).arrayBuffer()});"+
    "const text=await (await view.fetch('exams/시험지.js')).text();"+
    "const img=await view.image('assets/images/a/q.svg');"+
    "return Response.json({text,img:await img.text(),generation:view.release.generation});}}",
  },bundle:true,write:false,format:'esm',platform:'browser'});
  const mf=new Miniflare({modules:true,script:bundle.outputFiles[0].text,compatibilityDate:'2026-07-11',
    d1Databases:['LEDGER'],r2Buckets:['ASSETS','PROOFS'],bindings:{APP:app,KEY:JSON.stringify(publicKey)},
    outboundService:()=>new Response(null,{status:502})});
  t.after(()=>mf.dispose());
  const db=await mf.getD1Database('LEDGER');
  await applyD1Script(db,readFileSync(new URL('../tools/ci/archive-release/ledger.sql',import.meta.url),'utf8'));
  const ledger=await openLedger(db,app);
  const store=bucketStore(await mf.getR2Bucket('ASSETS'));
  const proofs=bucketStore(await mf.getR2Bucket('PROOFS'),{privateStore:true});
  const descriptor=()=>mf.dispatchFetch('https://school.test'+CURRENT);
  const student={descriptor,readObject:store.read};
  const service=publisher({ledger,store,proofs,app,student,publicKey,privateKey,authorize:async()=>true});
  assert.equal((await descriptor()).status,503);
  assert.equal((await mf.dispatchFetch('https://school.test'+CURRENT+'?key=secret')).status,404);
  const file='archive/exams/시험지.js',image='archive/assets/images/a/q.svg',uids=['qid_v1_'+digest(file)];
  async function post(version){
    const body=Buffer.from('window.questionBank=[{"id":1,"content":"'+version+'","questionUid":"'+uids[0]+'"}];');
    const picture=Buffer.from('<svg><title>'+version+'</title></svg>');
    const plan=await planPublicData([{path:file,bytes:body.length,content:body}]);
    const receipt={schemaVersion:'ARCHIVE_PAGES_RELEASE_V1',registeredMainSHA:'1'.repeat(40),packageDigest:digest('pkg'),
      externalDependencyDigest:digest(version),validatorDigest:digest('checks'),archiveValidationDigest:digest('gate'),
      fileCount:1,totalBytes:500,releaseGate:'RELEASE_GATE_PASS',publicDataManifest:plan.manifest};
    const {proof}=await collectProof({readReceipt:()=>receipt,getBytes:key=>plan.objects.get(key).source.content});
    const input={receipt,proof,exams:[{id:'a',file,sha256:digest(body),uids,review:digest('test review'),images:[image]}],
      images:[{path:image,sha256:digest(picture),bytes:picture.length}],readInput:p=>p===image?picture:body};
    return service.publish({event:digest(version),parent:await ledger.head(),input});
  }
  const first=await post('first');
  assert.equal(first.row.state,'CHECK_STUDENT');
  const old=await service.recover(first.row);
  const key='objects/'+old.files[image][0]+'.svg';
  const before=await store.read(key);
  await post('new');
  assert.equal((await ledger.get(1)).state,'SUPERSEDED');
  assert.deepEqual(await store.read(key),before);
  const res=await mf.dispatchFetch('https://school.test/check');
  assert.equal(res.status,200);
  const answer=await res.json();
  assert.equal(answer.generation,2);
  assert.match(answer.text,/new/);
  assert.match(answer.img,/new/);
  assert.doesNotMatch(JSON.stringify(await (await descriptor()).json()),/qid_v1_|registeredMainSHA|review/);
  await assert.rejects(ledger.claim({generation:0,digest:''}),/RELEASE_CONFLICT/);
  assert.equal(await ledger.get(3),null);
});
