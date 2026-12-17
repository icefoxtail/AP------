#!/usr/bin/env node
// Offline only. No writable remote, deployment key, API or workflow dispatch.
// Compare with a sealed Pages package in a new disposable private directory.
import { generateKeyPairSync } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import delivery from '../../archive/archive-data-delivery.js';
import { selectTargets, loadBank } from '../../archive/tools/meta-foundation/auto-register-merged-source.mjs';
import { digest } from '../lib/archive-public-data.mjs';
import { makeApi } from './apms-worker-deploy-gate.mjs';
import { workerPreflight } from './archive-release/preflight.mjs';
import { splitIdentity, joinIdentity } from './archive-release/identity.mjs';
import { queueSummary } from './archive-release/registration.mjs';
import { collectProof, approvedFiles } from './archive-release/transfer-proof.mjs';
import { publisher } from './archive-release/publisher.mjs';
import { openReader, imagePath } from './archive-release/reader.mjs';
import { localLedger, hashJSON, gitSha } from './archive-release/ledger.mjs';
import { directoryStore } from './archive-release/storage.mjs';

const root = fileURLToPath(new URL('../../', import.meta.url));
const read = file => JSON.parse(fs.readFileSync(file, 'utf8'));
const git = (...args) => execFileSync('git', args, {cwd:root,maxBuffer:128*1024*1024,stdio:'pipe'});
const head = () => git('rev-parse','HEAD').toString().trim();

export async function rehearse({ receipt, publicDir, scope, scratch }) {
  if (!gitSha.test(receipt.registeredMainSHA)) throw Error('MISSING_REGISTERED_MAIN');
  const source = receipt.registeredMainSHA;
  git('merge-base','--is-ancestor',source,'refs/remotes/origin/main');
  const getBytes = key => fs.readFileSync(path.join(publicDir, key));
  const { proof, failures } = await collectProof({ readReceipt:()=>receipt, getBytes });
  if (failures.length) throw Error('PREVIOUS_DATA_UNVERIFIED:' + JSON.stringify(failures[0]));
  const approved = approvedFiles(proof, receipt);
  const identity = JSON.parse(git('show',source+':archive/data/question_identity_map.json'));
  if (!scope.exams?.length || !Array.isArray(scope.images)) throw Error('EMPTY_SCOPE');
  for (const e of scope.exams) {
    if (!approved.has(e.file) || !e.file.startsWith('archive/exams/')) throw Error('UNPUBLISHED_SOURCE');
    const bytes = git('show', source+':'+e.file);
    if (digest(bytes) !== e.sha256) throw Error('WRONG_GIT_SOURCE');
    const bank = loadBank(bytes.toString('utf8'),e.file);
    const ordinals = identity.lookup.bySourceFileAndOrdinal[e.file.slice('archive/exams/'.length)];
    if (bank.length !== e.uids.length || bank.some((q,i) => !ordinals?.[i+1] || ordinals[i+1] !== e.uids[i] ||
        (q.questionUid?.startsWith('qid_v1_') && q.questionUid !== e.uids[i]))) throw Error('UID_PROJECTION_REQUIRED');
  }
  const bytesFor = (name, key) => name.startsWith('archive/assets/images/') ?
    git('show',source+':'+imagePath(name)) : getBytes(key);
  const input = { receipt, proof, exams:scope.exams, images:scope.images, readInput:bytesFor };
  const { privateKey, publicKey:key } = generateKeyPairSync('ec',{namedCurve:'P-256'});
  const publicKey = key.export({format:'jwk'});
  const app = digest('shadow-only:' + receipt.packageDigest);
  const ledger = await localLedger(':memory:',app);
  const out = fs.mkdtempSync(path.join(scratch,'archive-release-'));
  try {
    const store = directoryStore(path.join(out,'public'));
    const proofs = directoryStore(path.join(out,'private'), {privateStore:true});
    const student = { descriptor:ledger.descriptor, readObject:store.read };
    const service = publisher({ledger,store,proofs,student,app,publicKey,privateKey,
      authorize:async request=>request.kind==='source' && request.input===input });
    const event = hashJSON([receipt,scope]);
    const { row,metrics } = await service.publish({ event,parent:await ledger.head(),input });
    const view = await openReader({ ...student,delivery,app,publicKey,expectedDigest:row.digest });
    for (const [name,[hash,size]] of approved) {
      const bytes = await view.bytes(name);
      if (bytes.byteLength!==size || digest(bytes)!==hash) throw Error('SHADOW_MISMATCH:'+name);
    }
    return { mode:'SHADOW_ONLY', source, paths:approved.size, images:scope.images.length,
      checkedExams:scope.exams.length, written:metrics.written, manifest:view.release.manifest,
      productionPublication:'NOT_RUN', registration:'NOT_RUN' };
  } finally {
    ledger.close();
    if (path.dirname(path.resolve(out)) !== path.resolve(scratch) || !path.basename(out).startsWith('archive-release-'))
      throw Error('UNSAFE_SCRATCH_DIRECTORY');
    fs.rmSync(out,{recursive:true,force:true});
  }
}

async function main([operation,...args]) {
  if (operation==='identity' && !args.length) {
    const bytes=fs.readFileSync(path.join(root,'archive/data/question_identity_map.json'));
    const split=splitIdentity(bytes), restored=joinIdentity(split);
    return {mode:'SHADOW_ONLY', sources:split.index.length, bytes:restored.length, digest:digest(restored),
      equalBytes:restored.equals(bytes)};
  }
  if (operation==='queue' && !args.length) {
    const state=read(path.join(root,'.archive-meta-register/auto/state.json'));
    const config=read(path.join(root,'.archive-meta-register/auto/config.json'));
    if (git('diff','--name-only','HEAD','--','archive/exams/','.archive-meta-register/auto/').length)
      throw Error('UNCOMMITTED_INPUTS');
    const sha=head();
    return {mode:'SHADOW_ONLY',head:sha,...queueSummary(state,selectTargets(root,state,config,sha,null,'digest'))};
  }
  if (operation==='preflight' && args.length===1) {
    const api=process.env.GITHUB_TOKEN && makeApi(process.env.GITHUB_TOKEN,'icefoxtail/AP------',{cwd:root});
    const result=await workerPreflight({cwd:root,base:args[0],head:head(),api});
    if (!result.ready) process.exitCode=2;
    return result;
  }
  if (operation==='compare' && args.length===3) {
    const scratch=path.join(root,'.tmp');
    fs.mkdirSync(scratch,{recursive:true});
    return rehearse({receipt:read(args[0]),publicDir:path.resolve(args[1]),scope:read(args[2]),scratch});
  }
  throw Error('usage: node tools/ci/archive-release-shadow.mjs identity | queue | preflight LIVE_SHA | compare RECEIPT PUBLIC_DATA_DIR SCOPE');
}

if (process.argv[1] && path.resolve(process.argv[1])===fileURLToPath(import.meta.url))
  console.log(JSON.stringify(await main(process.argv.slice(2))));
