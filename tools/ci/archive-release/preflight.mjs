import { execFileSync } from 'node:child_process';
import path from 'node:path';
import { evaluateRuns, gitLastTouch, loadPathspecs, planWorkerWait } from '../apms-worker-deploy-gate.mjs';
import { gitSha } from './ledger.mjs';

// A single readiness observation before expensive work. This never replaces
// the existing final Worker check; a waiting candidate owns no running lease.
export async function workerPreflight({ cwd, base, head, api }) {
  if (!gitSha.test(base) || !gitSha.test(head)) throw Error('FULL_SHA_REQUIRED');
  execFileSync('git',['merge-base','--is-ancestor',base,head],{cwd,stdio:'pipe'});
  const pathspecs=loadPathspecs(path.join(cwd,'tools/ci/apms-worker-bundle-paths.txt'));
  const plan=planWorkerWait({base,lastTouch:b=>gitLastTouch({cwd,base:b,head,pathspecs})});
  if (!plan.needed) return {ready:true,worker:'unchanged',head,base};
  if (plan.uncertain || !api) return {ready:false,worker:'unconfirmed',head,base,lastTouch:plan.lastTouch};
  const result=await evaluateRuns({runs:await api.listRuns(),lastTouch:plan.lastTouch,isAncestor:api.isAncestor});
  return {ready:result.verdict==='pass',worker:result.verdict,head,base,lastTouch:plan.lastTouch,run:result.run?.id};
}
