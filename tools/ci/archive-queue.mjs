import {receiptUrl,readLiveReceipt,validateReleaseIdentity} from './archive-pages-live-inputs.mjs';
import {execFileSync} from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import {pathToFileURL} from 'node:url';

const repo = 'icefoxtail/AP------';
const minute = 60_000;
const week = 7 * 24 * 60 * minute;
const workflow = 'archive-queue.yml';
const monitor = 'archive-queue-state';
const deploy = new Set(['Archive Pages Release','APMS Worker Deploy','R2 image copy (push)']);
const validation = new Set(['ci.yml','archive2-runtime-guard.yml','archive2-save-roundtrip.yml',
  'archive-meta-preview.yml','problem-bank-meta.yml'].map(n=>'.github/workflows/'+n));
const gh = args => execFileSync('gh',args,{encoding:'utf8',maxBuffer:64*1024*1024,timeout:60_000});
const api = route => JSON.parse(gh(['api','repos/'+repo+'/'+route]));
const elapsed = (now,since) => Math.max(0,Math.floor((now-Date.parse(since))/minute));

// Only read artifacts of this repository's successful, trusted main workflow.
// GitHub's status filter can hide earlier runs on the same SHA during a new run.
export function previousMonitorRun(read=api) {
  const runs = read('actions/workflows/'+workflow+'/runs?branch=main&per_page=100').workflow_runs;
  const last = runs.find(r=>r.head_repository?.full_name===repo && r.head_branch==='main' &&
    ['schedule','workflow_dispatch'].includes(r.event) && r.status==='completed' && r.conclusion==='success');
  if (!last && runs.length===100) throw Error('No verified monitor success in recent history');
  return last;
}

export function lastState() {
  const last = previousMonitorRun();
  if (!last) return null;
  const dir = fs.mkdtempSync(path.join(os.tmpdir(),'queue-state-'));
  try {
    gh(['run','download',String(last.id),'--repo',repo,'-n',monitor,'-D',dir]);
    const state = JSON.parse(fs.readFileSync(path.join(dir,'state.json'),'utf8'));
    if (state.version!==1 || !Number.isFinite(state.at) || !Number.isFinite(state.since) ||
        state.since>state.at || !Number.isInteger(state.low) || typeof state.paused!=='boolean')
      throw Error('Corrupt queue evidence');
    return state;
  } finally { fs.rmSync(dir,{recursive:true,force:true}); }
}

export function decide({now,previous,queued,pending,deployMinutes,enforce}) {
  if (![now,queued,pending,deployMinutes].every(Number.isFinite)) throw Error('Missing queue measurement');
  // Never count a manual double click as two low-traffic intervals.
  const fresh = previous && now >= previous.at && now-previous.at <= 60*minute;
  const since = previous?.since ?? now;
  const low = queued>=15 ? 0 : !fresh ? 1 :
    Math.min(2,previous.low + Number(now-previous.at>=10*minute));
  const paused = queued>100 || Boolean(previous?.paused && low<2);
  const active = enforce===true && previous && previous.at-since>=week;
  const warnings = [];
  if (queued>30) warnings.push('queue exceeds 30');
  if (deployMinutes>10) warnings.push('deployment waiting over 10 minutes');
  return {version:1,at:now,since,queued,pending,deployMinutes,low,paused,active:Boolean(active),warnings};
}

export function checkSubmission(state,now=Date.now()) {
  if (!state || state.at>now || now-state.at>60*minute)
    throw Error('Queue measurement missing or stale. Refresh Archive Queue Monitor first.');
  if (!state.active || state.at-state.since<week) throw Error('Observation period or activation incomplete');
  return state.paused;
}

export function retryKind(run,jobs,annotations) {
  if (run.conclusion==='timed_out' || annotations.some(a=>/out of memory|disk space|runner capacity/i.test(a.message)))
    return 'resource';
  const failed = jobs.filter(j=>j.conclusion==='failure');
  if (run.conclusion!=='failure' || !failed.length || jobs.some(j=>['cancelled','timed_out'].includes(j.conclusion)))
    return 'other';
  // An application test failure or text printed by a PR is never enough to retry.
  if (!failed.every(j=>j.steps?.some(s=>s.name==='Set up job' && s.conclusion==='failure') &&
    j.steps.every(s=>s.name==='Set up job' || s.conclusion==='skipped') &&
    annotations.some(a=>a.job===j.id && /connection reset|temporary failure in name resolution|network is unreachable|ETIMEDOUT/i.test(a.message))))
    return 'code-or-unknown';
  return 'network';
}

export function retryEligible(r,pr) {
  return validation.has(r.path) && r.run_attempt===1 && r.event==='pull_request' &&
    r.head_repository?.full_name===repo && r.conclusion==='failure' && r.status==='completed' &&
    pr?.state==='open' && pr.head.repo?.full_name===repo && pr.head.sha===r.head_sha &&
    pr.head.ref===r.head_branch && pr.base.ref==='main';
}

function collect(status) {
  const rows = new Map();
  let total;
  for (let page=1;page<=10;page++) {
    const response = api('actions/runs?status='+status+'&per_page=100&page='+page);
    total ??= response.total_count;
    for (const r of response.workflow_runs) rows.set(r.id,r);
    if (response.workflow_runs.length<100) break;
  }
  return {total:Math.max(total,rows.size),rows:[...rows.values()]};
}

function inspectFailures(now,state) {
  const from = encodeURIComponent('>='+new Date(now-6*60*minute).toISOString());
  const recent = api('actions/runs?status=failure&created='+from+'&per_page=30').workflow_runs;
  const findings = [];
  for (const run of recent.filter(r=>r.event==='pull_request' && validation.has(r.path) &&
      r.run_attempt===1 && r.pull_requests?.length===1 && elapsed(now,r.updated_at)<60).slice(0,5)) {
    const pr = api('pulls/'+run.pull_requests[0].number);
    if (!retryEligible(run,pr)) continue;
    const {jobs,total_count} = api('actions/runs/'+run.id+'/jobs?per_page=100');
    if (jobs.length!==total_count) continue;
    const annotations = jobs.filter(j=>j.conclusion==='failure').flatMap(j=>
      api('check-runs/'+j.id+'/annotations').map(a=>({job:j.id,message:a.message})));
    const kind = retryKind(run,jobs,annotations);
    const record = {id:run.id,kind,retried:false};
    findings.push(record);
    if (kind!=='network' || !state.active || state.paused) continue;
    const fresh = api('actions/runs/'+run.id);
    if (!retryEligible(fresh,api('pulls/'+pr.number))) continue;
    if (api('actions/workflows/'+run.workflow_id+'/runs?event=pull_request&branch='+
       encodeURIComponent(run.head_branch)+'&per_page=1').workflow_runs[0]?.id!==run.id) continue;
    gh(['api','-X','POST','repos/'+repo+'/actions/runs/'+run.id+'/rerun-failed-jobs']);
    record.retried=true;
    break;
  }
  return findings;
}

export async function releaseStatus(main, read = readLiveReceipt) {
  try {
    const receipt=await read(receiptUrl({repo,configured:process.env.ARCHIVE_PAGES_RELEASE_RECEIPT_URL || ''}));
    if (!validateReleaseIdentity(receipt,{requireGate:true})) return {status:'unverified'};
    const published=receipt.registeredMainSHA;
    // Non-shipped changes can legitimately leave an older receipt in place.
    return {published,status:published===main ? 'same-sha' : 'different-sha'};
  } catch { return {status:'unavailable'}; }
}

async function main() {
  const inspect=process.argv[2]==='--inspect';
  if (!inspect) {
  if (process.env.GITHUB_REPOSITORY!==repo || process.env.GITHUB_REF!=='refs/heads/main' ||
      !['schedule','workflow_dispatch'].includes(process.env.GITHUB_EVENT_NAME)) throw Error('Trusted main only');
  }
  const previous=inspect ? null : lastState();
  const queued=collect('queued'), pending=collect('pending');
  const now=Date.now();
  const deployments=[...pending.rows,...queued.rows].filter(r=>r.head_branch==='main' && deploy.has(r.name));
  const state=decide({now,previous,queued:queued.total,pending:pending.total,
    deployMinutes:Math.max(0,...deployments.map(r=>elapsed(now,r.created_at))),
    enforce:!inspect && process.env.QUEUE_ENFORCE==='true'});
  state.deployments=deployments.map(r=>({id:r.id,sha:r.head_sha,minutes:elapsed(now,r.created_at)}));
  if (!inspect) state.failures=inspectFailures(now,state);
  const mainSha=api('git/ref/heads/main').object.sha;
  state.main=mainSha;
  state.pages=await releaseStatus(mainSha);
  for (const file of ['archive-pages-release','apms-worker-deploy']) {
    const newest=api('actions/workflows/'+file+'.yml/runs?branch=main&per_page=1').workflow_runs[0];
    if (!newest) continue;
    state[file]={id:newest.id,sha:newest.head_sha,status:newest.status,conclusion:newest.conclusion};
    if (newest.conclusion==='failure') state.warnings.push(file+' failed');
  }
  if (inspect) { console.log(JSON.stringify(state,null,2));return; }
  for (const warning of state.warnings) console.log('::warning::'+warning);
  fs.writeFileSync(path.join(process.env.RUNNER_TEMP,'state.json'),JSON.stringify(state));
  fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY,'### Archive queue\n\n~~~json\n'+JSON.stringify(state,null,2)+'\n~~~\n');
}
if (process.argv[1] && import.meta.url===pathToFileURL(process.argv[1]).href) await main();
