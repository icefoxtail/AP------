#!/usr/bin/env bash
# One atomic derived-data transaction. Failed validation publishes neither data nor cursor.
set -euo pipefail
work="${RUNNER_TEMP:-/tmp}/archive-main-auto-meta"
retry_args=()
retry_candidates="${ARCHIVE_CANONICAL_PARENT_RETRY_CANDIDATES:-}"
retry_requested=false
if [[ -n "$retry_candidates" ]]; then
  retry_requested=true
elif [[ -n "${ARCHIVE_CANONICAL_PARENT_RETRY_REQUEST:-}" || -n "${ARCHIVE_CANONICAL_PARENT_RETRY_SHA256:-}" ]]; then
  [[ -n "${ARCHIVE_CANONICAL_PARENT_RETRY_REQUEST:-}" && "${ARCHIVE_CANONICAL_PARENT_RETRY_SHA256:-}" =~ ^[a-f0-9]{64}$ ]] || { echo 'Invalid bounded parent retry arguments.' >&2; exit 1; }
  retry_args=(--canonical-parent-retry-request "$ARCHIVE_CANONICAL_PARENT_RETRY_REQUEST" --canonical-parent-retry-sha256 "$ARCHIVE_CANONICAL_PARENT_RETRY_SHA256")
  retry_requested=true
fi
mkdir -p "$work"
rm -f "$work/canonical-parent-open.json" "$work/canonical-parent-selection.json"
# Stage timing (instrumentation only; never changes what runs). One JSON line per stage in stage-times.jsonl, a
# copy on stderr, so stdout that later steps parse (compile/materialize/verify JSON) is untouched. The writer reads
# the file; a failing command still records its stage through the EXIT trap.
stage_log="$work/stage-times.jsonl"
: > "$stage_log" 2>/dev/null || true
stage_name=''
stage_start=0
stage_rc=''
now_ms() {
  local t
  t=$(date +%s%3N 2>/dev/null) || t=''
  [[ "$t" =~ ^[0-9]+$ ]] || t=$(( $(date +%s 2>/dev/null || echo 0) * 1000 ))
  printf '%s' "$t"
}
# Recording is best effort: nothing in here may fail the script or change its exit code, even when $work is
# not writable. stage_rc is set by the one branch (failed verify before its retry) whose command status the
# surrounding `if !` would otherwise hide.
stage_end() {
  [[ -n "$stage_name" ]] || return 0
  local code="${stage_rc:-${1:-0}}" ms=0 adj=''
  ms=$(( $(now_ms) - stage_start )) 2>/dev/null || ms=0
  # The wall clock can be stepped back mid-stage (runner clock sync). A negative duration is meaningless: record 0 and
  # mark it so the number is not mistaken for a real zero.
  if (( ms < 0 )) 2>/dev/null; then ms=0; adj=',"clockAdjusted":true'; fi
  { printf '{"stage":"%s","durationMs":%s,"exitCode":%s%s}\n' "$stage_name" "$ms" "$code" "$adj" >> "$stage_log"; } 2>/dev/null || true
  printf '[stage-time] %s %sms exit=%s\n' "$stage_name" "$ms" "$code" >&2 2>/dev/null || true
  stage_name=''
  stage_rc=''
  return 0
}
stage() { stage_end 0; stage_name="$1"; stage_start=$(now_ms) || stage_start=0; return 0; }
trap 'rc=$?; stage_end "$rc"; exit "$rc"' EXIT
export NODE_OPTIONS="${NODE_OPTIONS:---max-old-space-size=6144}"
report="$work/report.json"
cat tools/ci/archive-pages-registration.paths > "$work/commit.paths"
printf '\n.archive-meta-register/auto/state.json\n.archive-meta-register/auto/requests/*.json\n.archive-meta-register/auto/receipts/*.json\n.archive-meta-register/auto/last-verification.json\n' >> "$work/commit.paths"
if [[ "$(node -p "JSON.parse(require('fs').readFileSync('.archive-meta-register/auto/config.json','utf8')).enabled === true")" != true ]]; then
  echo 'Automatic metadata registration is disabled; no changes.'
  exit 0
fi
# Native producers remain authoritative; no new canonical definitions or student JS are written.
stage compile-meta-foundation
node archive/tools/meta-foundation/compile-meta-foundation.mjs --write > "$work/compile.json"
stage materialize-meta-v2
node archive/tools/meta-foundation/materialize-meta-v2-payloads.mjs --write > "$work/materialize.json"
# A bounded parent request is tied to the registry edition it reviewed. If main has since advanced,
# record that exact request as OPEN and let ordinary semantic registration continue from current inputs.
# A changed source or evidence opens the authenticated request that depends on it.
if [[ -n "${ARCHIVE_M1_BATCH:-}" ]]; then
  [[ "$ARCHIVE_M1_BATCH" =~ ^[1-8]$ && "${ARCHIVE_REGISTRATION_MODE:-}" == digest && ${#retry_args[@]} == 0 ]] || exit 1
  # Leave unrelated automatic parent retry candidates for their ordinary pass.
elif [[ "$retry_requested" == true ]]; then
  if node --input-type=module - "$retry_candidates" "${ARCHIVE_CANONICAL_PARENT_RETRY_REQUEST:-}" "${ARCHIVE_CANONICAL_PARENT_RETRY_SHA256:-}" "$work/canonical-parent-open.json" "$work/canonical-parent-selection.json" <<'JS'
import fs from 'node:fs';
import { inspectCanonicalParentRetry, loadCanonicalParentRetry } from './archive/tools/meta-foundation/canonical-parent-retry.mjs';
import { loadActiveMetaRegistry } from './archive/tools/meta-foundation/active-registry.mjs';
const [rawCandidates, explicitPath, explicitSha, reportPath, selectionPath] = process.argv.slice(2);
const parsedCandidates = rawCandidates ? JSON.parse(rawCandidates) : [];
if (!Array.isArray(parsedCandidates) || parsedCandidates.length > 20 || parsedCandidates.some(ref =>
  !ref || typeof ref !== 'object' || Array.isArray(ref) || Object.keys(ref).sort().join('\0') !== 'path\0sha256'))
  throw Error('CANONICAL_PARENT_RETRY:CANDIDATES');
const refs = parsedCandidates.length ? parsedCandidates : explicitPath ? [{path: explicitPath, sha256: explicitSha}] : [];
const active = loadActiveMetaRegistry(process.cwd());
if (active.status !== 'ACTIVE') throw Error('ACTIVE_REGISTRY_UNAVAILABLE:' + (active.errors || []).join('|'));
const open = [];
let selected = null;
for (const ref of refs) {
  const inspected = inspectCanonicalParentRetry(process.cwd(), ref.path, ref.sha256);
  const request = inspected.request;
  let reasonCode = request.registrySha === active.registrySha ? '' : 'REGISTRY_DRIFT';
  // Inspect every declaration but run the full current-input check only for a selectable request.
  if (!reasonCode && !selected) {
    try {
      selected = loadCanonicalParentRetry(process.cwd(), inspected.path, inspected.requestSha256);
    } catch (error) {
      const match = /^CANONICAL_PARENT_RETRY:(SOURCE_EDITION|EVIDENCE_DIGEST|FILE_MISSING)$/.exec(error.message);
      if (!match) throw error;
      reasonCode = match[1];
    }
  }
  if (reasonCode) {
    open.push({
      reasonCode, reason: 'CANONICAL_PARENT_RETRY:' + reasonCode,
      requestPath: inspected.path, requestSha256: inspected.requestSha256,
      sourceArchiveFile: request.sourceArchiveFile,
      questionUids: request.items.map(item => item.questionUid),
      sourceOrdinals: request.items.map(item => item.sourceOrdinal),
      expectedRegistrySha: request.registrySha, activeRegistrySha: active.registrySha,
    });
  }
}
if (open.length) fs.writeFileSync(reportPath, JSON.stringify({
  schemaVersion: 'archive-main-canonical-parent-open-v1', status: 'OPEN', requests: open,
}, null, 2) + '\n');
if (selected) {
  fs.writeFileSync(selectionPath, JSON.stringify({requestPath:selected.path,requestSha256:selected.requestSha256,activeRegistrySha:active.registrySha})+'\n');
} else if (open.length) process.exitCode = 10;
JS
  then
    if [[ -s "$work/canonical-parent-selection.json" ]]; then
      selected_path=$(node -p "JSON.parse(require('fs').readFileSync(process.argv[1],'utf8')).requestPath" "$work/canonical-parent-selection.json")
      selected_sha=$(node -p "JSON.parse(require('fs').readFileSync(process.argv[1],'utf8')).requestSha256" "$work/canonical-parent-selection.json")
      selected_registry_sha=$(node -p "JSON.parse(require('fs').readFileSync(process.argv[1],'utf8')).activeRegistrySha" "$work/canonical-parent-selection.json")
      retry_args=(--canonical-parent-retry-request "$selected_path" --canonical-parent-retry-sha256 "$selected_sha")
    else
      retry_args=()
    fi
  else
    preflight_rc=$?
    if [[ "$preflight_rc" == 10 && -s "$work/canonical-parent-open.json" ]]; then
      retry_args=()
      echo 'CANONICAL_PARENT_RETRY_OPEN: reviewed requests that need updated inputs were recorded; continuing with ordinary semantic registration.'
    else
      exit "$preflight_rc"
    fi
  fi
fi
# Merge run (ARCHIVE_REGISTRATION_MODE=merge, set once by the registration writer): only the questions this merge changed
# are registered. With none, nothing below can register anything, so skip the two build_db runs and the checks that
# certify a registration. An inventory migration still needs the verified catalog, even without an exam diff,
# and the digest still handles batch overflow. A bounded canonical-parent retry always takes the full path.
if [[ "${ARCHIVE_REGISTRATION_MODE:-}" == merge ]] && (( ${#retry_args[@]} == 0 )); then
  stage plan-targets
  node archive/tools/meta-foundation/auto-register-merged-source.mjs --plan --report "$work/plan.json" > /dev/null
  if [[ "$(node -p "const p=require(process.argv[1]); p.targetCount===0 && !p.inventoryMigration" "$work/plan.json")" == true ]]; then
    cp "$work/plan.json" "$report"
    echo 'NO_TARGETS: this merge changed no exam question; queued backlog is left for the scheduled or manual digest run.'
    exit 0
  fi
fi
stage build-db-before
if [[ "${ARCHIVE_REGISTRATION_MODE:-}" == merge && "${ARCHIVE_REGISTRATION_SHARED_VERIFIED:-}" == true ]] &&
   [[ -z "$(git diff --name-only)" && -z "$(git ls-files --others --exclude-standard)" ]]; then
  echo 'SHARED_SNAPSHOT_VERIFIED: reuse the writer-verified DB and catalog before applying metadata.' > "$work/build-before.log"
else
  node tools/ci/archive-registration-build-db.mjs > "$work/build-before.log" 2>&1
fi
stage auto-register-write
rm -f "$report"
if [[ -n "${ARCHIVE_M1_BATCH:-}" ]]; then
  node tools/ci/archive-release/m1-published.mjs stage "$report"
elif node archive/tools/meta-foundation/auto-register-merged-source.mjs --write --report "$report" "${retry_args[@]}"; then
  :
else
  write_rc=$?
  if (( ${#retry_args[@]} )) && [[ -s "$report" ]]; then
    if node --input-type=module - "$report" "$selected_path" "$selected_sha" "$selected_registry_sha" "$work/canonical-parent-open.json" <<'JS'
import fs from 'node:fs';
import { execFileSync } from 'node:child_process';
import { inspectCanonicalParentRetry } from './archive/tools/meta-foundation/canonical-parent-retry.mjs';
import { loadActiveMetaRegistry } from './archive/tools/meta-foundation/active-registry.mjs';
const [reportPath, requestPath, requestSha256, expectedRegistrySha, openPath] = process.argv.slice(2);
const report = JSON.parse(fs.readFileSync(reportPath, 'utf8'));
const request = inspectCanonicalParentRetry(process.cwd(), requestPath, requestSha256);
const active = loadActiveMetaRegistry(process.cwd());
const head = execFileSync('git', ['rev-parse', 'HEAD'], { encoding: 'utf8' }).trim();
const items = request.request.items, results = report.results;
const exactOrdinals = Array.isArray(results) && results.length === items.length &&
  new Set(results.map(row => row?.sourceOrdinal)).size === items.length &&
  items.every(item => results.some(row => row?.sourceOrdinal === item.sourceOrdinal));
if (report.schemaVersion !== 'archive-main-merge-meta-v1' || report.status !== 'CANONICAL_PARENT_RETRY_OPEN' ||
    report.head !== head || report.canonicalParentRetryRequest?.path !== request.path ||
    report.canonicalParentRetryRequest?.sha256 !== request.requestSha256 ||
    report.registrySha !== expectedRegistrySha || active.status !== 'ACTIVE' || active.registrySha !== expectedRegistrySha ||
    !exactOrdinals || !results.some(row => row.status === 'SUPPLEMENT_PENDING') ||
    results.some(row => !['APPLY', 'ALREADY_REGISTERED', 'SUPPLEMENT_PENDING'].includes(row.status) ||
      (row.status === 'SUPPLEMENT_PENDING' && !Array.isArray(row.reasons))))
  throw Error('CANONICAL_PARENT_RETRY:BATCH_REFUSAL_REPORT_INVALID');
const byOrdinal = new Map(items.map(item => [item.sourceOrdinal, item]));
const entry = {
  reasonCode: 'BATCH_REFUSED', reason: 'CANONICAL_PARENT_RETRY:BATCH_REFUSED',
  requestPath: request.path, requestSha256: request.requestSha256,
  sourceArchiveFile: request.request.sourceArchiveFile,
  questionUids: items.map(item => item.questionUid), sourceOrdinals: items.map(item => item.sourceOrdinal),
  expectedRegistrySha: request.request.registrySha, activeRegistrySha: active.registrySha,
  observedReasons: results.filter(row => row.status === 'SUPPLEMENT_PENDING').map(row => ({
    questionUid: byOrdinal.get(row.sourceOrdinal).questionUid,
    sourceOrdinal: row.sourceOrdinal, reasons: row.reasons,
  })),
};
let open = {schemaVersion:'archive-main-canonical-parent-open-v1',status:'OPEN',requests:[]};
if (fs.existsSync(openPath)) {
  open = JSON.parse(fs.readFileSync(openPath, 'utf8'));
  if (open.schemaVersion !== 'archive-main-canonical-parent-open-v1' || open.status !== 'OPEN' || !Array.isArray(open.requests))
    throw Error('CANONICAL_PARENT_RETRY:OPEN_REPORT_INVALID');
}
if (open.requests.some(item => item.requestPath === entry.requestPath))
  throw Error('CANONICAL_PARENT_RETRY:OPEN_REQUEST_DUPLICATE');
open.requests.push(entry);
fs.writeFileSync(openPath, JSON.stringify(open, null, 2) + '\n');
JS
    then
      retry_args=()
      echo 'CANONICAL_PARENT_RETRY_OPEN: exact atomic batch refusal recorded; continuing with ordinary semantic registration.'
      rm -f "$report"
      node archive/tools/meta-foundation/auto-register-merged-source.mjs --write --report "$report"
    else
      exit "$write_rc"
    fi
  else
    exit "$write_rc"
  fi
fi
# Existing build can reach its manifest fixed point on the second pass.
# When nothing was registered, the write step changed only state.json (not a build input) and the first build left every other
# file as it was, a second build would see exactly the same inputs and write exactly the same bytes: skip it (about 6 minutes).
# Anything else (a registered UID, any other changed or new file) takes the second build as before.
skip_second_build=$(node --input-type=module -e "
import fs from 'node:fs';import {execFileSync} from 'node:child_process';
const report=JSON.parse(fs.readFileSync(process.argv[1],'utf8'));
const lines=(...a)=>execFileSync('git',a,{encoding:'utf8',maxBuffer:1<<28}).split('\n').filter(Boolean);
const state='.archive-meta-register/auto/state.json';
const changed=[...lines('diff','--name-only'),...lines('ls-files','--others','--exclude-standard')];
process.stdout.write(String(report.applied===0&&Array.isArray(report.plannedPaths)&&report.plannedPaths.every(p=>p===state)&&changed.every(p=>p===state)));" "$report") || skip_second_build=false  # 판정이 실패하면 생략하지 않는다(예전 동작)
if [[ "$skip_second_build" == true ]]; then
  echo 'SECOND_BUILD_SKIPPED: nothing was registered and the first build changed no file; a second build would write the same bytes.' | tee "$work/build-after.log"
else
  stage build-db-after
  node tools/ci/archive-registration-build-db.mjs > "$work/build-after.log" 2>&1
fi
stage verify
if ! node archive/tools/meta-foundation/auto-register-merged-source.mjs --verify --report "$report" > "$work/verify.json" 2> "$work/verify-error.log"; then
  stage_rc=1
  stage build-db-fixed-point
  node tools/ci/archive-registration-build-db.mjs > "$work/build-fixed-point.log" 2>&1
  stage verify-after-fixed-point
  node archive/tools/meta-foundation/auto-register-merged-source.mjs --verify --report "$report" | tee "$work/verify.json"
fi
stage identity-contract-test
node tests/archive-question-identity-contract.test.mjs > "$work/identity-contract.log"
stage identity-runtime-test
node tests/archive-question-identity-runtime.test.mjs > "$work/identity-runtime.log"
stage registration-parity
node archive/tools/verify-archive-registration.mjs > "$work/registration-parity.json"
stage git-diff-checks
git diff --check
git diff --exit-code -- archive/exams
# Replay exactly this bounded batch. A normal invocation selects the NEXT batch
# after unchanged pending inputs, which is distinct work and can legitimately apply.
stage replay
node archive/tools/meta-foundation/auto-register-merged-source.mjs --replay-report "$report" --report "$work/replay.json" > "$work/replay.log"
node --input-type=module - "$work/replay.json" <<'JS'
import fs from 'node:fs';
const r=JSON.parse(fs.readFileSync(process.argv[2],'utf8'));
if(r.replayVerified!==true||r.applied!==0||r.plannedPaths?.length!==0)throw Error('AUTO_META_REPLAY_NOT_IDEMPOTENT');
console.log('AUTO_META_REPLAY_NO_DUPLICATE: PASS');
JS
stage postchecks
# Preserve the completed bounded proof before the writer continues with its ordinary next batch.
if (( ${#retry_args[@]} )); then
  proof_dir="$work/canonical-parent-${ARCHIVE_CANONICAL_PARENT_RETRY_SHA256}"
  mkdir -p "$proof_dir"
  cp "$report" "$work/verify.json" "$work/replay.json" "$proof_dir/"
fi
# Reuse the native generated-output allowlist; permit only this module's derived state/receipts.
cat tools/ci/archive-pages-registration.paths > "$work/commit.paths"
printf '\n.archive-meta-register/auto/state.json\n.archive-meta-register/auto/requests/*.json\n.archive-meta-register/auto/receipts/*.json\n.archive-meta-register/auto/last-verification.json\n' >> "$work/commit.paths"
python - "$work/commit.paths" <<'PY'
import fnmatch, subprocess, sys
patterns=[s.strip() for s in open(sys.argv[1]) if s.strip() and not s.startswith('#')]
changed=set(subprocess.check_output(['git','diff','--name-only','-z']).decode().split('\0'))
changed.update(subprocess.check_output(['git','ls-files','--others','--exclude-standard','-z']).decode().split('\0'))
bad=[p for p in changed if p and not any(fnmatch.fnmatchcase(p,x) for x in patterns)]
if bad: raise SystemExit('UNEXPECTED_GENERATED_PATHS: '+str(bad))
PY
if [[ -n "${GITHUB_STEP_SUMMARY:-}" ]]; then
  { echo '### Main-merge metadata registration'; echo '```json'; cat "$report"; cat "$work/verify.json"; echo '```'; } >> "$GITHUB_STEP_SUMMARY"
fi
