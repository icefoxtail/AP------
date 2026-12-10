#!/usr/bin/env node
// Read-only registration failure triage. Never edits sources, metadata, gates, or a running writer.
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import { createHash } from 'node:crypto';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ISSUE_TITLE = '[자동 진단] Archive 등록기 차단 오류';
const ISSUE_MARKER = '<!-- archive-registration-assistant:v1 -->';

function gh(args) {
  return execFileSync('gh', args, { encoding: 'utf8', maxBuffer: 8 * 1024 * 1024 });
}

function api(repository, endpoint) {
  return JSON.parse(gh(['api', `repos/${repository}/${endpoint}`]));
}

// Do not quote unfiltered runner logs into issues: logs can contain secrets or untrusted text.
export function classifyRegistrationFailure(rawLog, failingStep = '') {
  const log = String(rawLog).replace(/\x1b\[[0-9;]*m/g, '');
  const svg = log.match(/SVG_STUDENT_LANGUAGE_CONTRACT_FAIL:(assets\/[\p{L}\p{N}_./-]+\.svg):(SVG_[A-Z0-9_]+)(?:@([a-z]+))?/u);
  if (svg && !svg[1].includes('..')) {
    return {
      type: 'SOURCE_VALIDATION',
      code: svg[2],
      asset: `archive/${svg[1]}`,
      location: svg[3] || 'unknown',
      guidance: 'SVG 접근성 문구를 실제 수학 내용에 맞게 수정하고 원래 검증을 통과시킨 뒤 재등록해야 합니다. 검증 우회·무작정 재시도는 하지 않습니다.',
    };
  }
  const accessibility = log.match(/(SVG_ACCESSIBILITY_[A-Z0-9_]+):(assets\/[\p{L}\p{N}_./-]+\.svg)/u);
  if (accessibility && !accessibility[2].includes('..')) {
    return {
      type: 'SOURCE_VALIDATION', code: accessibility[1],
      asset: `archive/${accessibility[2]}`, location: 'accessibility text',
      guidance: '대상 SVG의 title/desc 문구를 실제 그림 내용에 맞는 한국어로 고친 뒤 공식 접근성 검증을 재실행해야 합니다.',
    };
  }
  const native = log.match(/NATIVE_COMMAND_FAILED:([A-Za-z][A-Za-z0-9_-]*):\d+/);
  if (native) {
    return {
      type: 'NATIVE_LANE_FAILED', code: 'NATIVE_COMMAND_FAILED', asset: '',
      location: native[1],
      guidance: '실패한 레인의 원본 로그와 입력을 확인해야 합니다. 이전 검증을 성공으로 처리하지 않습니다.',
    };
  }
  return {
    type: 'UNCLASSIFIED', code: 'REGISTRATION_FAILURE', asset: '',
    location: /^(?:[\w -]{1,100})$/.test(failingStep) ? failingStep : 'unknown',
    guidance: '실패 로그를 담당 작업자가 분석해야 합니다. 원인이 확인되기 전에는 자동 재시도하지 않습니다.',
  };
}

export function issueBody(run, job, finding) {
  const runId = Number(run.id);
  const jobId = Number(job?.id);
  const server = 'https://github.com';
  const repository = String(run.repository || '').match(/^[\w.-]+\/[\w.-]+$/)?.[0] || '';
  const runUrl = `${server}/${repository}/actions/runs/${runId}`;
  const jobUrl = jobId ? `${runUrl}/job/${jobId}` : runUrl;
  return [
    ISSUE_MARKER,
    '## 자동 등록기 차단 원인',
    '',
    `- 등록 실행: ${runUrl}`,
    `- 실패 작업: ${job?.name || 'UNKNOWN'} (${jobUrl})`,
    `- 유형: \`${finding.type}\``,
    `- 오류 코드: \`${finding.code}\``,
    `- 실패 위치: \`${finding.location}\``,
    ...(finding.asset ? [`- 대상: \`${finding.asset}\``] : []),
    '',
    '### 후속 조치',
    finding.guidance,
    '',
    '등록기 단일 writer와 기존 학생 배포 검증은 그대로 유지됩니다. 이 이슈는 자동 진단이며 수정·등록·배포 완료 증거가 아닙니다.',
  ].join('\n');
}

function latestCompletedRun(repository) {
  const data = api(repository, 'actions/workflows/archive-main-auto-meta.yml/runs?branch=main&status=completed&per_page=10');
  return data.workflow_runs?.[0];
}

export function shouldTriage(run, newest) {
  return !!run && !!newest && Number(run.id) === Number(newest.id) &&
    run.head_branch === 'main' && run.event !== 'pull_request';
}


const SHA = /^[a-f0-9]{40}$/;
const CONTENT_MARKER = /<!-- archive-content-check:v1 ([a-f0-9]{64}) ([a-f0-9]{40}) ([a-f0-9]{40}) (\d+) -->/;
const REGISTRAR = '.github/workflows/archive-main-auto-meta.yml';
const PAGES = '.github/workflows/archive-pages-release.yml';

export function isSupportedArchiveRun(run, repository) {
  if (!run || run.head_branch !== 'main' || run.head_repository?.full_name !== repository) return false;
  if (run.path === REGISTRAR)
    return ['push', 'schedule', 'workflow_dispatch', 'workflow_run'].includes(run.event);
  if (run.path === PAGES)
    return ['push', 'schedule', 'workflow_dispatch'].includes(run.event);
  return false;
}

function digest(uidOrAsset, role, code) {
  return createHash('sha256').update(JSON.stringify([uidOrAsset, role, code])).digest('hex');
}

function visible(value) {
  return typeof value === 'string' && value.length > 0 && value.length <= 1024 &&
    !/[\x00-\x1f\x7f`<>]/.test(value);
}

function checkKey(check) {
  return digest(check.uid || check.asset, check.role || '', check.code);
}

function legacyAsset(issue) {
  if (issue.title !== ISSUE_TITLE || !issue.body?.includes(ISSUE_MARKER)) return undefined;
  return issue.body.match(/^- 대상: `([^`\n]+)`$/m)?.[1];
}

function matches(issue, check) {
  const marker = issue.body?.match(CONTENT_MARKER);
  if (marker) {
    if (marker[1] === checkKey(check)) return true;
    // Bind an issue first diagnosed by asset path to its subsequently discovered UID.
    if (check.uid) return marker[1] === digest(check.asset, check.role || '', check.code);
    return (issue.body.includes(`- 대상: \`${check.asset}\`\n`) ||
      issue.body.includes(`- 미해결 자산: \`${check.asset}\`\n`)) &&
      issue.body.includes(`- 그림 역할: \`${check.role}\`\n`) &&
      issue.body.includes(`- 오류 코드: \`${check.code}\`\n`);
  }
  return legacyAsset(issue) === check.asset && issue.body.includes(`- 오류 코드: \`${check.code}\``);
}

export function parseCheckReport(report) {
  if (report?.schemaVersion !== 1 || !SHA.test(report.sha) || !Array.isArray(report.checks)) {
    throw new Error('Invalid archive content-check report header');
  }
  const results = new Map();
  for (const check of report.checks) {
    if (!check || !['pass', 'fail'].includes(check.status) || !/^[A-Z][A-Z0-9_]{1,100}$/.test(check.code) ||
        !visible(check.asset) || !check.asset.startsWith('archive/') || check.asset.split('/').some(p => p === '..') ||
        (check.uid && !visible(check.uid)) || (check.role && !visible(check.role)) ||
        (check.location && !visible(check.location))) {
      throw new Error('Invalid archive content-check row');
    }
    const key = JSON.stringify([checkKey(check), check.asset]);
    // Several files can belong to one UID and role. Keep each file's outcome.
    if (results.get(key)?.status !== 'fail') results.set(key, check);
  }
  return { sha: report.sha, checks: [...results.values()] };
}

function summarizeCheck(check, sha, run, priorMarker, outstanding) {
  const firstSha = priorMarker?.[2] || sha;
  const target = check.uid || check.asset;
  const label = `${target} ${check.role || ''} ${check.code}`.trim();
  const metadata = check.role === 'metadata';
  const title = `${metadata ? '[메타 등록]' : '[아카이브 결함]'} ${label}`.slice(0, 250);
  const status = metadata
    ? check.status === 'fail' ? '해당 문항 OPEN' : '같은 메타 검사 통과'
    : check.status === 'fail' ? '결함 확인' : '같은 검사 통과';
  const body = [
    `<!-- archive-content-check:v1 ${checkKey(check)} ${firstSha} ${sha} ${run.id} -->`,
    metadata ? '## 문항 메타 등록 결과' : '## 문항·그림 검사 결과', '',
    `- 검사 결과: ${status}`,
    ...(metadata && check.status === 'fail' ? ['- 처리: 이 문항만 등록을 열어두고 나머지 검수를 계속합니다.'] : []),
    ...(check.uid ? [`- UID: \`${check.uid}\``] : []),
    `- 대상: \`${check.asset}\``,
    ...[...outstanding].sort().map(asset => `- 미해결 자산: \`${asset}\``),
    ...(check.role ? [`- 그림 역할: \`${check.role}\``] : []),
    ...(check.location ? [`- 검사 위치: \`${check.location}\``] : []),
    ...(visible(check.sourceExamRef) ? [`- 시험지: \`${check.sourceExamRef}\``] : []),
    ...(visible(String(check.sourceQid ?? '')) ? [`- 문항: \`${check.sourceQid}\``] : []),
    `- 오류 코드: \`${check.code}\``,
    `- 최초 기록 커밋: \`${firstSha}\``,
    `- 검사 커밋: \`${sha}\``,
    `- 최근 실행: https://github.com/${run.repository}/actions/runs/${run.id}`,
  ].join('\n');
  return { title, body, state: check.status === 'fail' ? 'open' : 'closed' };
}

export function reconcileCheckReport(report, run, issues, { save, canAdvance }) {
  const { sha, checks } = parseCheckReport(report);
  const groups = new Map();
  for (const check of checks) {
    const key = checkKey(check);
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(check);
  }
  for (const group of groups.values()) {
    const failure = group.find(row => row.status === 'fail');
    const issue = issues.find(candidate => group.some(row => matches(candidate, row)));
    if (!issue && !failure) continue;
    const prior = issue?.body?.match(CONTENT_MARKER);
    if (prior) {
      if (prior[3] !== sha && !canAdvance(prior[3], sha)) continue;
      if (prior[3] === sha && Number(prior[4]) > Number(run.id)) continue;
      if (issue.state === 'closed' && !failure && prior[3] === sha) continue;
    }
    const affected = issue?.body.match(/^- 대상: `([^`\n]+)`$/m)?.[1];
    const outstanding = new Set(Array.from(issue?.body.matchAll(/^- 미해결 자산: `([^`\n]+)`$/gm) || [], match => match[1]));
    if (!outstanding.size && issue?.state === 'open' && affected) outstanding.add(affected);
    const rechecked = group.find(row => outstanding.has(row.asset) || row.asset === affected);
    if (!failure && !rechecked) continue;
    for (const row of group) {
      if (row.status === 'fail') outstanding.add(row.asset);
      else outstanding.delete(row.asset);
    }
    const observed = failure || rechecked;
    const uid = observed.uid || issue?.body.match(/^- UID: `([^`\n]+)`$/m)?.[1];
    const asset = failure?.asset || outstanding.values().next().value || observed.asset;
    const check = { ...observed, uid, asset, status: outstanding.size ? 'fail' : 'pass' };
    if (asset !== observed.asset) {
      // This remaining file wasn't inspected by this run; don't attribute its sibling's location to it.
      delete check.location;
      delete check.sourceExamRef;
      delete check.sourceQid;
    }
    const update = summarizeCheck(check, sha, run, prior, outstanding);
    if (issue?.state === update.state && issue.body === update.body) continue;
    const saved = save(issue, update);
    if (issue) Object.assign(issue, saved);
    else issues.push(saved);
  }
}

function listIssues(repository) {
  // This endpoint reads issue state directly, including closed issues. Search indexing may lag
  // behind a preceding run. The concurrency group serializes the read and write together.
  const query = 'issues?creator=github-actions%5Bbot%5D&state=all&per_page=100';
  const rows = gh(['api', '--paginate', `repos/${repository}/${query}`, '--jq',
    '.[] | select(.pull_request == null and ((.body // "") | test("<!-- archive-(content-check|registration-assistant):"))) | {number,title,body,state} | @json']);
  return rows.trim().split('\n').filter(Boolean).map(row => JSON.parse(row));
}

function saveIssue(repository, issue, update) {
  const endpoint = `repos/${repository}/issues${issue ? '/' + issue.number : ''}`;
  const args = ['api', endpoint, '-X', issue ? 'PATCH' : 'POST'];
  for (const [key, value] of Object.entries(update)) {
    if (issue || key !== 'state') args.push('-f', `${key}=${value}`);
  }
  const result = JSON.parse(gh(args));
  process.stdout.write(`${issue ? 'UPDATED' : 'CREATED'} #${result.number} ${result.state}\n`);
  return result;
}

function loadReports(repository, run, expectedArtifactId) {
  const name = `archive-content-checks-${run.id}-${run.run_attempt}`;
  const listing = api(repository, `actions/runs/${run.id}/artifacts?name=${name}`);
  const artifact = listing.artifacts.find(item => item.name === name);
  if (expectedArtifactId && (!artifact || String(artifact.id) !== expectedArtifactId || artifact.expired)) {
    throw new Error('Requested Pages artifact is absent, expired or has a different ID');
  }
  if (!artifact) return [];
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'archive-content-checks-'));
  try {
    if (expectedArtifactId) {
      // Read only known Pages reports from the exact upload selected by the build.
      const zip = path.join(dir, 'pages-checks.zip');
      const descriptor = fs.openSync(zip, 'wx');
      try {
        execFileSync('gh', ['api', `repos/${repository}/actions/artifacts/${expectedArtifactId}/zip`],
          { stdio: ['ignore', descriptor, 'pipe'] });
      } finally { fs.closeSync(descriptor); }
      const entries = execFileSync('unzip', ['-Z1', zip], { encoding: 'utf8' }).trim().split(/\r?\n/);
      const reports = ['pages.json', 'r2.json'].filter(file => entries.includes(file));
      if (!reports.length) throw new Error('The specified Pages artifact has no supported reports');
      return reports.map(file => {
        const body = execFileSync('unzip', ['-p', zip, file], { encoding: 'utf8', maxBuffer: 128 * 1024 * 1024 });
        return parseCheckReport(JSON.parse(body));
      });
    }
    gh(['run', 'download', String(run.id), '--repo', repository, '--name', name, '--dir', dir]);
    const files = fs.readdirSync(dir, { recursive: true }).filter(file =>
      file.endsWith('.json') && fs.lstatSync(path.join(dir, file)).isFile());
    if (!files.length) throw new Error('Content-check artifact has no JSON reports');
    return files.map(file => parseCheckReport(JSON.parse(fs.readFileSync(path.join(dir, file), 'utf8'))));
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
}

function registrationExecution(repository, run, issues, reports) {
  const newest = latestCompletedRun(repository);
  if (!shouldTriage(run, newest)) return;
  const blocker = issues.find(issue => issue.title === ISSUE_TITLE &&
    issue.body.includes(ISSUE_MARKER) && !legacyAsset(issue));
  if (run.conclusion === 'success') {
    if (blocker?.state === 'open') saveIssue(repository, blocker, { state: 'closed' });
    return;
  }
  if (run.conclusion !== 'failure') return;
  const jobs = api(repository, `actions/runs/${run.id}/jobs?per_page=100`).jobs || [];
  const job = jobs.find(item => item.name === 'register' && item.conclusion === 'failure') ||
    jobs.find(item => item.conclusion === 'failure');
  const step = job?.steps?.find(item => item.conclusion === 'failure')?.name || '';
  let log = '';
  if (job) {
    try { log = gh(['run', 'view', String(run.id), '--job', String(job.id), '--log', '--repo', repository]); }
    catch { /* Record the failing step when logs are temporarily unavailable. */ }
  }
  // Once structured checks are present, a reported SVG warning does not explain an unrelated
  // command failure. Older registrars emitted an SVG error and stopped without a report.
  const finding = classifyRegistrationFailure(reports.length ? log.split('\n').filter(line =>
    !/SVG_STUDENT_LANGUAGE_CONTRACT_FAIL|SVG_ACCESSIBILITY_/.test(line)).join('\n') : log, step);
  if (finding.asset) {
    const role = /-solution\.svg$/.test(finding.asset) ? 'solution' : 'problem';
    reports.push({ schemaVersion: 1, sha: run.head_sha, checks: [
      { asset: finding.asset, role, code: finding.code, location: finding.location, status: 'fail' },
    ] });
    return;
  }
  saveIssue(repository, blocker, {
    state: 'open', title: ISSUE_TITLE, body: issueBody({ ...run, repository }, job, finding),
  });
}

function main() {
  const repository = process.env.GITHUB_REPOSITORY || '';
  if (!/^[\w.-]+\/[\w.-]+$/.test(repository)) throw new Error('GITHUB_REPOSITORY required');
  const specifiedId = process.argv[2];
  if (specifiedId && !/^\d+$/.test(specifiedId)) throw new Error('Invalid run ID');
  const attempt = process.env.PAGES_CHECK_ATTEMPT;
  const artifactId = process.env.PAGES_CHECK_ARTIFACT_ID;
  const registeredSha = process.env.PAGES_CHECK_REGISTERED_SHA;
  const pagesHandoff = Boolean(attempt || artifactId || registeredSha);
  if (pagesHandoff && (!specifiedId || !/^[1-9]\d*$/.test(attempt || '') ||
      !/^[1-9]\d*$/.test(artifactId || '') || !SHA.test(registeredSha || ''))) {
    throw new Error('Invalid Pages check handoff');
  }
  const run = specifiedId ? api(repository, `actions/runs/${specifiedId}`) : latestCompletedRun(repository);
  if (!isSupportedArchiveRun(run, repository)) {
    process.stdout.write('SKIPPED: not a trusted main registration or Pages run\n');
    return;
  }
  if (pagesHandoff) {
    if (run.path !== PAGES || String(run.id) !== specifiedId) {
      throw new Error('Pages check handoff does not match the requested run');
    }
    if (Number(attempt) < run.run_attempt) {
      process.stdout.write('SKIPPED: a newer Pages attempt has started\n');
      return;
    }
    // The exact artifact is already available when the Pages run queues its deploy job.
    if (String(run.run_attempt) !== attempt) {
      throw new Error('Requested Pages attempt is unavailable');
    }
  } else if (run.status !== 'completed') {
    process.stdout.write('SKIPPED: registration or Pages run has not completed\n');
    return;
  }
  const reports = loadReports(repository, run, artifactId);
  if (pagesHandoff && reports.some(report => report.sha !== registeredSha)) {
    throw new Error('Pages report does not match its registered SHA');
  }
  if (run.path === PAGES && !reports.length) return;
  const issues = listIssues(repository);
  if (run.path === REGISTRAR) registrationExecution(repository, run, issues, reports);
  const shaOrder = new Map();
  const actions = {
    save: (issue, update) => saveIssue(repository, issue, update),
    canAdvance(previous, next) {
      const pair = `${previous}...${next}`;
      if (!shaOrder.has(pair)) {
        const comparison = api(repository, `compare/${pair}?per_page=1`);
        shaOrder.set(pair, comparison.status === 'ahead');
      }
      return shaOrder.get(pair);
    },
  };
  // Merge split reports from the same exact snapshot before reconciling a shared key.
  const bySha = new Map();
  for (const report of reports) {
    if (!bySha.has(report.sha)) bySha.set(report.sha, []);
    const rows = bySha.get(report.sha);
    for (const check of report.checks) rows.push(check);
  }
  for (const [sha, checks] of bySha) {
    reconcileCheckReport({ schemaVersion: 1, sha, checks }, { ...run, repository }, issues, actions);
  }
}

if (process.argv[1] && fileURLToPath(import.meta.url) === path.resolve(process.argv[1])) {
  try { main(); } catch (error) {
    const failure = `Registration assistant failed: ${error.message}`;
    process.stderr.write(failure + '\n');
    if (process.env.GITHUB_STEP_SUMMARY) {
      fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, '### Archive 진단 오류\n이슈 처리에 실패했습니다. 진단을 재실행할 수 있습니다. 실행 로그를 확인하세요.\n');
    }
    process.exitCode = 1;
  }
}
