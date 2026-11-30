#!/usr/bin/env node
const fs = require('fs');
const path = require('path');
const { spawnSync } = require('child_process');
// ./ci/test-shard.cjs is required lazily inside main(): tests/archive-ci-scope.test.mjs evaluates the head of this file in a vm that only resolves built-in modules.

const root = path.resolve(__dirname, '..');
const testsDir = path.join(root, 'tests');

const quarantined = new Map([
  ['assessment-m1-diagnostic-packs.test.js', 'pins the M1 diagnostic pack composition (3 packs, 24 questions each, difficulty mix); kept non-blocking so a pack rebuild is never stopped by it'],
  ['assessment-m1-type-source-integrity.test.js', 'pre-existing M1 source integrity mismatch'],
  ['eie-grade-ledger-port.test.js', 'EIE grade ledger port review-pack artifact contract requires CODEX_RESULT2.md'],
  ['archive-latex-escapes.test.js', 'an in-progress Visang textbook solution contains two JS-unescaped \\dfrac commands; do not edit archived student math without freezing and checking the official source page']
]);

// archive/·tools/ 아래 .mjs/.cjs 테스트 중 이전에 어느 잡에서도 안 돌던 것(tests/test-inventory.json notRun, pending)을 켠 목록.
// 각각 로컬에서 두 번 통과·10초 미만이고, 네트워크·운영 자료 개수·python 같은 외부 명령에 기대지 않는 것만 넣었다.
function idleSuiteCommands() {
  const plainScripts = ['archive/tools/shape-movement-line-equation.test.mjs'];
  return [
    'archive/prototypes/ap-galaxy/tests/galaxy-all-profiles.test.cjs',
    'archive/prototypes/ap-galaxy/tests/galaxy-core-volume.test.cjs',
    'archive/prototypes/ap-galaxy/tests/galaxy-differential-rotation.test.cjs',
    'archive/prototypes/ap-galaxy/tests/galaxy-integration-corrections.test.cjs',
    'archive/prototypes/ap-galaxy/tests/galaxy-orbit-plane.test.cjs',
    'archive/textbook/tools/textbook-pipeline/tests/pipeline-stage-contract.test.mjs',
    'archive/tools/archive-publication-checkpoint.test.mjs',
    'archive/tools/archive-source-reference-policy.test.mjs',
    'archive/tools/generated-meta/auto-register-source-rebind.test.mjs',
    'archive/tools/geometry-equation/ops/golden-gate/golden-gate.test.mjs',
    'archive/tools/geometry-equation/ops/golden-gate/order-check.test.mjs',
    'archive/tools/geometry-equation/ops/semantic-golden/semantic-golden.test.mjs', // 의미 골든 표: 표 형식·변조 단위 시험은 python만 있으면, 관측기·생성기 대조는 sympy·mathjax가 없으면 skip
    'archive/tools/geometry-equation/production/svg-accessibility-v1.test.mjs',
    'archive/tools/geometry-equation/tests/author-guide.test.mjs',
    'archive/tools/geometry-equation/tests/author-guide-coverage.test.mjs', // python 의존성이 없으면 plan-lint 예제 검사만 NOT_RUN(skip)
    'archive/tools/geometry-equation/tests/composite-expand-optional-fields.test.mjs',
    'archive/tools/geometry-equation/tests/condition-review-replay-invalidation.test.mjs',
    'archive/tools/geometry-equation/tests/discontinuous-pair.test.mjs',
    'archive/tools/geometry-equation/tests/graph-g-bundle.test.mjs',
    'archive/tools/geometry-equation/tests/graph-multi-curves-render-plan.test.mjs',
    'archive/tools/geometry-equation/tests/native-solution-overlay.test.mjs',
    'archive/tools/geometry-equation/tests/number-line-surd-ends.test.mjs',
    'archive/tools/geometry-equation/tests/phase4-cubic-quartic-spec.test.mjs',
    'archive/tools/geometry-equation/tests/publication-layout.test.mjs',
    'archive/tools/geometry-equation/tests/record-visual-browser-evidence.test.mjs',
    'archive/tools/geometry-equation/tests/repair-budget-replay.test.mjs',
    'archive/tools/geometry-equation/tests/solid-tetra-parallel-sections.test.mjs',
    'archive/tools/geometry-equation/tests/verification-replay-invalidation.test.mjs',
    'archive/tools/js-bank-cleanup/tests/advanced-meta-audit.test.mjs',
    'archive/tools/meta-foundation/semantic-authority-guard.test.mjs',
    'archive/tools/meta-foundation/rpm-primary-m1-m2-crosswalk.test.mjs',
    'archive/tools/prepare-target-registration-candidate.test.mjs',
    'archive/tools/pipeline-core/tests/authority-repair.test.mjs',
    'archive/tools/pipeline-core/tests/capability-registry.test.mjs',
    'archive/tools/pipeline-core/tests/execution-recovery.test.mjs',
    'archive/tools/pipeline-core/tests/generator.test.mjs',
    'archive/tools/pipeline-core/tests/gold-contract.test.mjs',
    'archive/tools/pipeline-core/tests/integration.test.mjs',
    'archive/tools/pipeline-core/tests/gold-work-batch.test.mjs',
    'archive/tools/pipeline-core/tests/machine-evidence.test.mjs',
    'archive/tools/pipeline-core/tests/resume-continuity.test.mjs',
    'archive/tools/pipeline-core/tests/resume-runner.test.mjs',
    'archive/tools/pipeline-core/tests/review-only-recheck.test.mjs',
    'archive/tools/pipeline-core/tests/rulepack.test.mjs',
    'archive/tools/pipeline-core/tests/source-recovery.test.mjs',
    'archive/tools/pipeline-core/tests/v2.test.mjs',
    'archive/tools/pipeline-core/tests/work-batch-lock.test.mjs',
    'archive/tools/scan_dynamic_intake_v1/tests/scan-dispatch.test.mjs',
    'archive/tools/shape-movement-line-equation.test.mjs',
    'archive/tools/tag-enrichment/tests/tag-candidates.test.mjs',
    'tools/harness/gpt-book-handoff.test.mjs',
    // 2026-11-24 정리로 notRun에서 켠 것: 격리 없이 두 번 통과, 파일 하나가 30초 미만. 시험지 내용·개수를 고정하는 검사와, 없는 생성 자료가 있을 때만 검사하는 것은 넣지 않았다.
    '.claude/skills/security-audit/validate-coverage-ledger.test.cjs',
    'apmath/playground/next/tools/alg-sequence-old.test.mjs',
    'apmath/playground/next/tools/alg-trig-geometry-old.test.mjs',
    'apmath/playground/next/tools/fraction.test.mjs',
    'apmath/playground/next/tools/player-rate.test.mjs',
    'apmath/playground/next/tools/video-pins.test.mjs',
    'archive/tools/pipeline-core/tests/budget-u3-contract.test.mjs',
    'archive/tools/pipeline-core/tests/independent-auditors.test.mjs',
    'archive/tools/pipeline-core/tests/provider-adapter-contract.test.mjs',
    'tests/apmath-class-textbook-course-binding.test.mjs',
    'tests/apmath-dashboard-journal-progress.test.mjs',
    'tests/apmath-report-center-unified-entry.test.mjs',
    'tests/archive-codex-stage-kit.test.mjs',
    'tests/archive-create-preflight.test.mjs',
    'tests/archive-legacy-similar-visual-rebind.test.mjs',
    'tests/archive-pages-chrome-startup.test.cjs',
    'tests/archive-question-identity-collision-regression.test.mjs',
    'tests/archive-question-identity-empty-legacy.test.mjs',
    'tests/archive-question-identity-examdata.test.mjs',
    'tests/archive-render.test.mjs',
    'tests/archive-review-conflict-recovery.test.mjs',
    'tests/archive-review-editor-contract.test.mjs',
    'tests/archive-review-preview-bridge.test.mjs',
    'tests/archive-review-runtime-contract.test.mjs',
    'tests/archive-review-save-contract.test.mjs',
    'tests/archive-review-save-transaction.test.mjs',
    'tests/archive-review-session-store.test.mjs',
    'tests/archive-review-source-writer.test.mjs',
    'tests/archive-school-fingerprint-mixer-bridge.test.mjs',
    'tests/archive-solution-materializer-fit.test.cjs',
    'tests/archive-source-uid-alias.test.mjs',
    'tests/archive-weakness-aggregator.test.mjs',
    'tests/archive-weakness-closed-loop.test.mjs',
    'tests/archive-weakness-metadata-join.test.mjs',
    'tests/archive-weakness-student-view.test.mjs',
    'tests/archive-weakness-supplement-preset.test.mjs',
    'tests/archive-workflow-upgrade.test.mjs',
    'tests/archive2-canonical-impact.test.mjs',
    'tests/archive2-canonical-lock.test.mjs',
    'tests/archive2-entry-review.test.cjs',
    'tests/archive2-meta-advanced-filter.test.cjs',
    'tests/archive2-rc2-output.test.cjs',
    'tests/archive2-solution-chunker.test.cjs',
    'tests/archive2-source-metadata-conflict.test.cjs',
    'tests/backfill-academy-schedule-series.test.mjs',
    'tests/clinic-archive2-identity.test.cjs',
    'tests/codex-render-review-gate.test.mjs',
    'tests/convert-meta-pipeline.test.mjs',
    'tests/diff5-string-id.test.mjs',
    'tests/exam-analysis-article.test.mjs',
    'tests/exam-analysis-store.test.mjs',
    'tests/exam-question-review-card.test.mjs',
    'tests/generated-artifact-lifecycle.test.mjs',
    'tests/generated-meta-retention-crosswalk-digest.test.cjs',
    'tests/initial-data-analysis-archive-batches.test.mjs',
    'tests/main-meta-input-scope.test.mjs',
    'tests/meta-foundation-reviewed-runtime-source-hold.test.mjs',
    'tests/meta-student-access-first.test.mjs',
    'tests/operations-schedule-series.test.mjs',
    'tests/past-exam-pipeline-contract.test.mjs',
    'tests/public-inquiry-schema-self-heal.test.mjs',
    'tests/report-archive-image.test.mjs',
    'tests/report-center-advanced-policy.test.mjs',
    'tests/report-center-exam-dashboard.test.mjs',
    'tests/report-center-exam-hub.test.mjs',
    'tests/report-center-hub-grade-grouping.test.mjs',
    'tests/report-center-inline-report-entry.test.mjs',
    'tests/report-center-mathjax-preview.test.mjs',
    'tests/report-center-shell.test.mjs',
    'tests/report-center-student-view.test.mjs',
    'tests/report-exam-analysis-print.test.mjs',
    'tests/report-exam-analysis-table.test.mjs',
    'tests/report-exam-archive-ai.test.mjs',
    'tests/report-exam-trend.test.mjs',
    'tests/report-math-normalize.test.mjs',
    'tests/report-parent-message-rich.test.mjs',
    'tests/report-parent-question-card.test.mjs',
    'tests/report-parent-question-narrative.test.mjs',
    'tests/report-parent-safe-comment.test.mjs',
    'tests/report-pdf-dedup.test.mjs',
    'tests/report-review-schema.test.mjs',
    'tests/report-school-exam-copy-sampling.test.mjs',
    'tests/report-school-exam-counsel.test.mjs',
    'tests/report-school-exam-detail-print.test.mjs',
    'tests/report-school-exam-detail-report.test.mjs',
    'tests/report-school-exam-edit.test.mjs',
    'tests/report-school-exam-score-ledger.test.mjs',
    'tests/report-school-exam-status-badges.test.mjs',
    'tests/report-school-exam-summary-edit.test.mjs',
    'tests/report-student-report-sync.test.mjs',
    'tests/student-portal-output-envelope.test.cjs',
    'tests/target-registration-contract.test.mjs'
  ].map(file => ({ label: file, args: plainScripts.includes(file) ? [file] : ['--test', file] }));
}

// 격리(quarantined) 목록의 파일은 실패해도 막지 않고, 통과하면 FIXED 안내를 낸다. 그 밖의 실패는 그대로 실패로 센다.
// (서명으로 알려진 실패를 허용하던 KNOWN-FAIL 장치는 2026-11-18 삭제했다: docs/agents/token-efficiency.md §12)
// How a failed child ended (exit code, signal or timeout), for the shard result's failedDetail. Output is not captured.
function describeExit(run, timeout) {
  if (run.error && run.error.code === 'ETIMEDOUT') return `timeout after ${Math.round(timeout / 1000)}s`;
  if (run.error) return `error ${run.error.code || run.error.message}`;
  if (run.signal) return `signal ${run.signal}`;
  return `exit ${run.status}`;
}

function runPlan({ root, plan }) {
  const result = { completed: true, passed: 0, failed: [], failedDetail: {}, knownFailed: [], fixedKnown: [], durationsMs: {} };
  for (const item of plan) {
    const startedAt = Date.now();
    const run = spawnSync(process.execPath, item.args, { cwd: root, timeout: item.timeout, stdio: 'inherit' });
    result.durationsMs[item.failedName] = Date.now() - startedAt;
    if (run.error || run.signal || !Number.isInteger(run.status)) result.completed = false;
    if (run.status === 0) {
      result.passed += 1;
      if (item.quarantined) result.fixedKnown.push(item.failedName);
    } else if (item.quarantined) {
      result.knownFailed.push(item.failedName);
    } else {
      result.failed.push(item.failedName);
      result.failedDetail[item.failedName] = { exit: describeExit(run, item.timeout) };
      console.error(`Test failed: ${item.shownName}`);
    }
  }
  return result;
}

// 기본 제한 시간. 60초는 공용 러너 부하에서 출력 없이 시간 초과로 죽는 일이 반복돼(basic-scope-rebind·reviewed-source-candidate)
// 3분으로 넓힌다. 무한 대기만 막으면 되므로 정상 실행 시간에는 영향이 없다.
const DEFAULT_TEST_TIMEOUT_MS = 180000;
const REQUIRED_COMMAND_TIMEOUT_MS = DEFAULT_TEST_TIMEOUT_MS;
// These complete suites exceed the old 60-second child limit.
// Keep a finite per-command limit in both the full and scoped runners.
const jsTestTimeout = file => file === 'archive2-compose-scope.test.js' || file === 'archive2-draft-rows.test.js' ? 180000
  : file === 'meta-foundation-middle-geometry-runtime.test.js' ? 300000 : DEFAULT_TEST_TIMEOUT_MS;

// Keep the SVG semantic regression outside the legacy CommonJS-only glob.
// CI invokes this runner, so both the verifier syntax gate and its ESM test
// become blocking checks on every normal test run.
const requiredCommands = [
  { label: 'archive/tools/pipeline-core/tests/production-artifacts.test.mjs', args: ['--test', 'archive/tools/pipeline-core/tests/production-artifacts.test.mjs'], timeout: 180000 },
  { label: 'archive/tools/r2e/tests/lean.test.mjs', args: ['--test', 'archive/tools/r2e/tests/lean.test.mjs'], timeout: 180000 },
  { label: 'tests/archive-m2s1-current-definition-application.test.mjs', args: ['--test', 'tests/archive-m2s1-current-definition-application.test.mjs'], timeout: 300000 },
  { label: 'tests/archive-m2s1-prerequisite-existing-application.test.mjs', args: ['--test', 'tests/archive-m2s1-prerequisite-existing-application.test.mjs'], timeout: 300000 },
  { label: 'tests/archive-changed-uid-consumer-approval.test.mjs', args: ['--test', 'tests/archive-changed-uid-consumer-approval.test.mjs'], timeout: 300000 },
  { label: 'tests/archive-reviewed-pack-version-lineage-companions.test.mjs', args: ['--test', 'tests/archive-reviewed-pack-version-lineage-companions.test.mjs'], timeout: 900000 },
  { label: 'tests/m2-closed8-issued-rpm-view.test.cjs', args: ['--test', 'tests/m2-closed8-issued-rpm-view.test.cjs'], timeout: 60000 },
  { label: 'tests/archive-m3-e052-q5-current-ui-reuse.test.mjs', args: ['--test', 'tests/archive-m3-e052-q5-current-ui-reuse.test.mjs'], timeout: 180000 },
  { label: 'tests/archive-m3s2-current-ui-reuse.test.cjs', args: ['--test', 'tests/archive-m3s2-current-ui-reuse.test.cjs'], timeout: 60000 },
  { label: 'tests/archive-m3s2-q16-current-renderer-provenance.test.cjs', args: ['--test', 'tests/archive-m3s2-q16-current-renderer-provenance.test.cjs'], timeout: 60000 },
  { label: 'tests/archive-pr-q5-current-ui-shadow.test.mjs', args: ['--test', 'tests/archive-pr-q5-current-ui-shadow.test.mjs'], timeout: 180000 },
  { label: 'tests/item-4slot-svg7-current-ui-binding.test.cjs', args: ['--test', 'tests/item-4slot-svg7-current-ui-binding.test.cjs'], timeout: 60000 },
  { label: 'tests/protected-current-ui-log-transport.test.cjs', args: ['--test', 'tests/protected-current-ui-log-transport.test.cjs'], timeout: 60000 },
  { label: 'tests/protected9-ui-log-transport.test.cjs', args: ['--test', 'tests/protected9-ui-log-transport.test.cjs'], timeout: 60000 },
  { label: 'tests/archive-completion-check.test.mjs', args: ['--test', 'tests/archive-completion-check.test.mjs'] },
  { label: 'tests/archive-similar-md-to-js.test.mjs', args: ['--test', 'tests/archive-similar-md-to-js.test.mjs'] },
  { label: 'tests/archive-similar-import-harness.test.mjs', args: ['--test', 'tests/archive-similar-import-harness.test.mjs'] },
  { label: 'tests/archive-m1s2-problem-surface.test.cjs', args: ['--test', 'tests/archive-m1s2-problem-surface.test.cjs'] },
  { label: 'tests/archive-m3s2-q16-layout-browser.test.cjs', args: ['--test', 'tests/archive-m3s2-q16-layout-browser.test.cjs'] },
  { label: 'tests/item-4slot-m1s2-problem-continuity.test.cjs', args: ['--test', 'tests/item-4slot-m1s2-problem-continuity.test.cjs'] },
  { label: 'tests/item-4slot-m1s2-ui-provenance.test.cjs', args: ['--test', 'tests/item-4slot-m1s2-ui-provenance.test.cjs'] },
  { label: 'tests/item-4slot-m1-m3-transport.test.cjs', args: ['--test', 'tests/item-4slot-m1-m3-transport.test.cjs'] },
  { label: 'tests/archive-m3s2-layout-continuity.test.cjs', args: ['--test', 'tests/archive-m3s2-layout-continuity.test.cjs'] },
  { label: 'tests/archive-assignment-board-direct-output.test.cjs', args: ['--test', 'tests/archive-assignment-board-direct-output.test.cjs'] },
  { label: 'tests/archive-renderer-continuity-writer-inputs.test.mjs', args: ['--test', 'tests/archive-renderer-continuity-writer-inputs.test.mjs'] },
  {
    label: 'tests/native-approved-renderer-consumer.test.mjs',
    args: ['--test', 'tests/native-approved-renderer-consumer.test.mjs']
  },
  {
    label: 'tests/native-approved-renderer-preservation.test.mjs',
    args: ['--test', 'tests/native-approved-renderer-preservation.test.mjs']
  },
  {
    label: 'tests/native-approved-renderer-preview.test.mjs',
    args: ['--test', 'tests/native-approved-renderer-preview.test.mjs']
  },
  {
    label: 'tests/archive-source-quality-holds.test.mjs',
    args: ['--test', 'tests/archive-source-quality-holds.test.mjs']
  },
  {
    label: 'tests/archive-m2s1-original-source-error-hold.test.cjs',
    args: ['--test', 'tests/archive-m2s1-original-source-error-hold.test.cjs']
  },
  {
    label: 'tests/archive-native-authority-correction.test.mjs',
    args: ['--test', 'tests/archive-native-authority-correction.test.mjs']
  },
  {
    label: 'tests/archive-reviewed-parent-correction.test.mjs',
    args: ['--test', 'tests/archive-reviewed-parent-correction.test.mjs']
  },
  {
    label: 'tests/archive2-registration-contracts.test.mjs',
    args: ['--test', 'tests/archive2-registration-contracts.test.mjs']
  },
  {
    label: 'tests/archive-register-trigger-paths.test.mjs',
    args: ['--test', 'tests/archive-register-trigger-paths.test.mjs']
  },
  {
    label: 'tests/archive-registration-whitespace.test.mjs',
    args: ['--test', 'tests/archive-registration-whitespace.test.mjs']
  },
  {
    label: 'tests/git-push-derived-with-retry.test.mjs',
    args: ['--test', 'tests/git-push-derived-with-retry.test.mjs']
  },
  {
    label: 'tests/archive-pr-registration-proof.test.mjs',
    args: ['--test', 'tests/archive-pr-registration-proof.test.mjs']
  },
  {
    label: 'tests/archive-pr-registration-prepare.test.mjs',
    args: ['--test', 'tests/archive-pr-registration-prepare.test.mjs']
  },
  {
    label: 'tests/archive-native-issued-rpm-history.test.mjs',
    args: ['--test', 'tests/archive-native-issued-rpm-history.test.mjs']
  },
  {
    label: 'tests/archive-native-issued-solution-rpm-history.test.mjs',
    args: ['--test', 'tests/archive-native-issued-solution-rpm-history.test.mjs']
  },
  {
    label: 'tests/archive-native-issued-child-continuity.test.mjs',
    args: ['--test', 'tests/archive-native-issued-child-continuity.test.mjs']
  },
  {
    label: 'tests/archive-pr-native-preview.test.mjs',
    args: ['--test', 'tests/archive-pr-native-preview.test.mjs'],
    timeout: 300000
  },
  {
    label: 'tests/archive-reviewed-m2-cc-renderer.test.mjs',
    args: ['--test', 'tests/archive-reviewed-m2-cc-renderer.test.mjs']
  },
  {
    label: 'tests/archive-reviewed-native-scope-fields.test.mjs',
    args: ['--test', 'tests/archive-reviewed-native-scope-fields.test.mjs']
  },
  {
    label: 'tests/archive-question-binding.test.mjs',
    args: ['--test', 'tests/archive-question-binding.test.mjs']
  },
  {
    label: 'tests/archive-text-binding-rebinds.test.mjs',
    args: ['--test', 'tests/archive-text-binding-rebinds.test.mjs']
  },
  {
    label: 'tests/archive-similar-choice-order.test.mjs',
    args: ['--test', 'tests/archive-similar-choice-order.test.mjs']
  },
  {
    label: 'tests/archive-source-delta.test.mjs',
    args: ['--test', 'tests/archive-source-delta.test.mjs']
  },
  {
    label: 'archive/tools/meta-foundation/source-delta-report.mjs syntax',
    args: ['--check', 'archive/tools/meta-foundation/source-delta-report.mjs']
  },
  {
    label: 'tests/archive-main-merge-meta.test.mjs',
    args: ['--test', 'tests/archive-main-merge-meta.test.mjs'],
    timeout: 300000
  },
  {
    label: 'tests/archive-main-auto-parent-retry.test.mjs',
    args: ['--test', 'tests/archive-main-auto-parent-retry.test.mjs']
  },
  {
    label: 'tests/archive-main-meta-batch-replay.test.mjs',
    args: ['--test', 'tests/archive-main-meta-batch-replay.test.mjs']
  },
  {
    label: 'tests/item-4slot-runtime.test.cjs',
    args: ['--test', 'tests/item-4slot-runtime.test.cjs']
  },
  {
    label: 'tests/archive-mathjax-enclosed-latin-font.test.cjs',
    args: ['--test', 'tests/archive-mathjax-enclosed-latin-font.test.cjs']
  },
  {
    label: 'tests/item-4slot-public-reviewed-rebind.test.cjs',
    args: ['--test', 'tests/item-4slot-public-reviewed-rebind.test.cjs']
  },
  {
    label: 'tests/item-4slot-existing-renderer-v2.test.cjs',
    args: ['--test', 'tests/item-4slot-existing-renderer-v2.test.cjs']
  },
  {
    label: 'tests/archive-existing-registered-vector-svg7-derived-continuity.test.cjs',
    args: ['--test', 'tests/archive-existing-registered-vector-svg7-derived-continuity.test.cjs']
  },
  {
    label: 'tests/archive-existing-vector-svg-index-continuity.test.cjs',
    args: ['--test', 'tests/archive-existing-vector-svg-index-continuity.test.cjs']
  },
  {
    label: 'tests/archive-m2s1-text3-fragment-ui.test.cjs',
    args: ['--test', 'tests/archive-m2s1-text3-fragment-ui.test.cjs']
  },
  {
    label: 'tests/archive-m3-e052-q5-existing-vector.test.mjs',
    args: ['--test', 'tests/archive-m3-e052-q5-existing-vector.test.mjs'],
    timeout: 300000
  },
  {
    label: 'tests/item-4slot-existing-original-text-solution3.test.cjs',
    args: ['--test', 'tests/item-4slot-existing-original-text-solution3.test.cjs'],
    timeout: 60000
  },
  {
    label: 'tests/item-4slot-m3-renderer-hold.test.cjs',
    args: ['--test', 'tests/item-4slot-m3-renderer-hold.test.cjs']
  },
  {
    label: 'tests/archive-reviewed-projection-phase.test.mjs',
    args: ['--test', 'tests/archive-reviewed-projection-phase.test.mjs']
  },
  {
    label: 'tests/meta-foundation-geometry-issued-rows.test.mjs',
    args: ['--test', 'tests/meta-foundation-geometry-issued-rows.test.mjs']
  },
  {
    label: 'tests/archive-registration-writer.test.mjs',
    args: ['--test', 'tests/archive-registration-writer.test.mjs']
  },
  {
    label: 'tests/archive-registration-build-db.test.mjs',
    args: ['--test', 'tests/archive-registration-build-db.test.mjs']
  },
  {
    label: 'tests/archive-single-writer-workflows.test.mjs',
    args: ['--test', 'tests/archive-single-writer-workflows.test.mjs']
  },
  {
    label: 'tests/archive-pages-release-identity.test.mjs',
    args: ['--test', 'tests/archive-pages-release-identity.test.mjs']
  },
  {
    label: 'tests/archive2-preview-feedback.test.cjs',
    args: ['--test', 'tests/archive2-preview-feedback.test.cjs']
  },
  {
    label: 'tests/archive2-preview-stable.test.cjs',
    args: ['--test', 'tests/archive2-preview-stable.test.cjs']
  },
  {
    label: 'tests/archive2-output-memory-bridge.test.cjs',
    args: ['--test', 'tests/archive2-output-memory-bridge.test.cjs']
  },
  {
    label: 'tests/archive2-unit-envelope-handoff.test.cjs',
    args: ['--test', 'tests/archive2-unit-envelope-handoff.test.cjs']
  },
  {
    label: 'tests/archive2-original-source-route.test.cjs',
    args: ['--test', 'tests/archive2-original-source-route.test.cjs']
  },
  {
    label: 'tests/archive2-compose-performance.test.cjs',
    args: ['--test', 'tests/archive2-compose-performance.test.cjs']
  },
  {
    label: 'tests/archive2-output-transport.test.cjs',
    args: ['--test', 'tests/archive2-output-transport.test.cjs']
  },
  {
    label: 'tests/archive2-generated-mock-selection.test.cjs',
    args: ['--test', 'tests/archive2-generated-mock-selection.test.cjs']
  },
  {
    label: 'archive/tools/solution-calibration-gate.mjs syntax',
    args: ['--check', 'archive/tools/solution-calibration-gate.mjs']
  },
  {
    label: 'archive/tools/review-evidence-gate.mjs syntax',
    args: ['--check', 'archive/tools/review-evidence-gate.mjs']
  },
  {
    label: 'archive/tools/rebind-m2-create-golden-sample-evidence.test.mjs',
    args: ['--test', 'archive/tools/rebind-m2-create-golden-sample-evidence.test.mjs']
  },
  {
    label: 'archive/tools/gpt2-one-shot-closeout.test.mjs',
    args: ['--test', 'archive/tools/gpt2-one-shot-closeout.test.mjs']
  },
  {
    label: 'archive/tools/gpt2-connected-stdio-host.test.mjs',
    args: ['--test', 'archive/tools/gpt2-connected-stdio-host.test.mjs']
  },
  {
    label: 'archive/tools/gpt2-cas-distributed-smoke.test.mjs',
    args: ['--test', 'archive/tools/gpt2-cas-distributed-smoke.test.mjs']
  },
  {
    label: 'archive/tools/gpt2-library-coordinated-adapter.test.mjs',
    args: ['--test', 'archive/tools/gpt2-library-coordinated-adapter.test.mjs']
  },
  {
    label: 'archive/tools/gpt2-github-cas-ledger.test.mjs',
    args: ['--test', 'archive/tools/gpt2-github-cas-ledger.test.mjs']
  },
  {
    label: 'archive/tools/gpt2-files-tool-transport.test.mjs',
    args: ['--test', 'archive/tools/gpt2-files-tool-transport.test.mjs']
  },
  {
    label: 'archive/tools/gpt2-connected-host-adapter.test.mjs',
    args: ['--test', 'archive/tools/gpt2-connected-host-adapter.test.mjs']
  },
  {
    label: 'archive/tools/review-evidence-gate.test.mjs',
    args: ['--test', 'archive/tools/review-evidence-gate.test.mjs']
  },
  {
    label: 'archive/tools/solution-calibration-gate.test.mjs',
    args: ['--test', 'archive/tools/solution-calibration-gate.test.mjs']
  },
  {
    label: 'archive/tools/geometry-equation/verify-svg-coordinate-parity.mjs syntax',
    args: ['--check', 'archive/tools/geometry-equation/verify-svg-coordinate-parity.mjs']
  },
  {
    label: 'archive/tools/meta-foundation/reviewed-apply-core.mjs syntax',
    args: ['--check', 'archive/tools/meta-foundation/reviewed-apply-core.mjs']
  },
  {
    label: 'archive/tools/meta-foundation/apply-reviewed-meta-patch.mjs syntax',
    args: ['--check', 'archive/tools/meta-foundation/apply-reviewed-meta-patch.mjs']
  },
  {
    label: 'archive/tools/meta-foundation/rebuild-reviewed-runtime.mjs syntax',
    args: ['--check', 'archive/tools/meta-foundation/rebuild-reviewed-runtime.mjs']
  },
  {
    label: 'archive/tools/meta-foundation/archive-reviewed-apply-staging.mjs syntax',
    args: ['--check', 'archive/tools/meta-foundation/archive-reviewed-apply-staging.mjs']
  },
  {
    label: 'tests/archive-pages-release-gate.test.mjs',
    args: ['--test', 'tests/archive-pages-release-gate.test.mjs']
  },
  {
    label: 'tests/apms-worker-deploy.test.mjs',
    args: ['--test', 'tests/apms-worker-deploy.test.mjs']
  },
  {
    label: 'tests/apms-exam-blueprint-examdata-sync.test.mjs',
    args: ['--test', 'tests/apms-exam-blueprint-examdata-sync.test.mjs']
  },
  {
    label: 'tests/archive-pages-image-r2-gate.test.mjs',
    args: ['--test', 'tests/archive-pages-image-r2-gate.test.mjs']
  },
  {
    label: 'tests/r2-archive-assets-copy-workflow.test.mjs',
    args: ['--test', 'tests/r2-archive-assets-copy-workflow.test.mjs']
  },
  {
    label: 'tests/archive-pages-release-reg-commit.test.mjs',
    args: ['--test', 'tests/archive-pages-release-reg-commit.test.mjs']
  },
  {
    label: 'tests/ci-signal-hygiene.test.mjs',
    args: ['--test', 'tests/ci-signal-hygiene.test.mjs']
  },
  {
    label: 'tests/ci-pr-run-cancel.test.mjs',
    args: ['--test', 'tests/ci-pr-run-cancel.test.mjs']
  },
  {
    label: 'tests/archive2-save-roundtrip-source-only-pr.test.mjs',
    args: ['--test', 'tests/archive2-save-roundtrip-source-only-pr.test.mjs']
  },
  {
    label: 'tests/archive-ci-scope.test.mjs',
    args: ['--test', 'tests/archive-ci-scope.test.mjs']
  },
  {
    label: 'tests/archive-content-scope.test.mjs',
    args: ['--test', 'tests/archive-content-scope.test.mjs']
  },
  {
    label: 'tests/archive-progress-observer-bounded.test.mjs',
    args: ['--test', 'tests/archive-progress-observer-bounded.test.mjs']
  },
  {
    label: 'tests/archive-progress-observer.test.mjs',
    args: ['--test', 'tests/archive-progress-observer.test.mjs']
  },
  {
    label: 'tests/archive-progress-cache-targets.test.mjs',
    args: ['--test', 'tests/archive-progress-cache-targets.test.mjs']
  },
  {
    label: 'tests/archive-progress-realpaths.test.mjs',
    args: ['--test', 'tests/archive-progress-realpaths.test.mjs']
  },
  {
    label: 'tests/archive-progress-recovery.test.mjs',
    args: ['--test', 'tests/archive-progress-recovery.test.mjs']
  },
  {
    label: 'archive/tools/archive-progress-observer.test.mjs',
    args: ['--test', 'archive/tools/archive-progress-observer.test.mjs']
  },
  {
    label: 'tests/archive-reviewed-apply-bridge.test.mjs',
    args: ['--test', 'tests/archive-reviewed-apply-bridge.test.mjs']
  },
  {
    label: 'tests/archive-progress-metadata-shard-witness.test.mjs',
    args: ['--test', 'tests/archive-progress-metadata-shard-witness.test.mjs']
  },
  {
    label: 'tests/archive-question-metadata-format.test.mjs',
    args: ['--test', 'tests/archive-question-metadata-format.test.mjs']
  },
  {
    label: 'tests/archive-reviewed-exam-registration-v2.test.mjs',
    args: ['--test', 'tests/archive-reviewed-exam-registration-v2.test.mjs'],
    timeout: 300000
  },
  {
    label: 'tests/archive-reviewed-retained-scope-transport.test.mjs',
    args: ['--test', 'tests/archive-reviewed-retained-scope-transport.test.mjs']
  },
  {
    label: 'tests/archive-reviewed-native-parent.test.mjs',
    args: ['--test', 'tests/archive-reviewed-native-parent.test.mjs']
  },
  {
    label: 'tests/archive-native-replay-registry-context.test.mjs',
    args: ['--test', 'tests/archive-native-replay-registry-context.test.mjs']
  },
  {
    label: 'tests/archive-saved-papers-runtime.mjs',
    args: ['--test', 'tests/archive-saved-papers-runtime.mjs']
  },
  {
    label: 'archive/tools/geometry-equation/tests/verify-svg-coordinate-parity.test.mjs',
    args: ['--test', 'archive/tools/geometry-equation/tests/verify-svg-coordinate-parity.test.mjs']
  },
  {
    label: 'tests/apmath-class-progress-api.test.mjs',
    args: ['--test', 'tests/apmath-class-progress-api.test.mjs']
  },
  {
    label: 'tests/apmath-class-progress-contract.test.mjs',
    args: ['--test', 'tests/apmath-class-progress-contract.test.mjs']
  },
  {
    label: 'tests/apmath-class-progress-course-picker.test.mjs',
    args: ['--test', 'tests/apmath-class-progress-course-picker.test.mjs']
  },
  {
    label: 'tests/apmath-class-progress-phase-api.test.mjs',
    args: ['--test', 'tests/apmath-class-progress-phase-api.test.mjs']
  },
  {
    label: 'tests/apmath-class-progress-phase-migration.test.mjs',
    args: ['--test', 'tests/apmath-class-progress-phase-migration.test.mjs']
  },
  {
    label: 'tests/apmath-class-progress-phase.test.mjs',
    args: ['--test', 'tests/apmath-class-progress-phase.test.mjs']
  },
  {
    label: 'tests/archive2-worker-validation.test.mjs (Grade/browse contracts)',
    // The whole file runs (it was a 4-test name filter); it loads the 28k-record catalog and takes about 30-60 s.
    args: ['--test', 'tests/archive2-worker-validation.test.mjs'],
    timeout: 180000
  },
  ...idleSuiteCommands(),
  {
    label: 'tests/archive2-saved-paper-namespace.test.mjs',
    args: ['--test', 'tests/archive2-saved-paper-namespace.test.mjs']
  },
  {
    label: 'tests/archive2-assignment-handoff.test.cjs',
    args: ['--test', 'tests/archive2-assignment-handoff.test.cjs']
  },
  {
    label: 'tests/archive2-assignment-pdf-retry.test.cjs',
    args: ['--test', 'tests/archive2-assignment-pdf-retry.test.cjs']
  },
  {
    label: 'tests/archive2-home.test.cjs',
    args: ['--test', 'tests/archive2-home.test.cjs']
  },
  {
    label: 'tests/archive2-navigation.test.cjs',
    args: ['--test', 'tests/archive2-navigation.test.cjs']
  },
  {
    label: 'tests/archive2-similar.test.cjs',
    args: ['--test', 'tests/archive2-similar.test.cjs']
  },
  {
    label: 'tests/archive2-find-similar.test.cjs',
    args: ['--test', 'tests/archive2-find-similar.test.cjs']
  },
  {
    label: 'tests/archive2-finder-direct-output.test.cjs',
    args: ['--test', 'tests/archive2-finder-direct-output.test.cjs']
  },
  {
    label: 'tests/archive2-worker-runtime.mjs (workerd + D1)',
    args: ['tests/archive2-worker-runtime.mjs']
  },
  {
    label: 'tests/apms-result-clinic-uid-bridge.test.mjs',
    args: ['--test', 'tests/apms-result-clinic-uid-bridge.test.mjs']
  },
  {
    label: 'tests/apmath-omr-result-identity.test.mjs',
    args: ['--test', 'tests/apmath-omr-result-identity.test.mjs']
  },
  {
    label: 'tests/student-portal-wrong-ids-reload.test.mjs',
    args: ['--test', 'tests/student-portal-wrong-ids-reload.test.mjs']
  },
  {
    label: 'tests/student-self-study-record-worker.test.mjs',
    args: ['--test', 'tests/student-self-study-record-worker.test.mjs']
  },
  {
    label: 'tests/apms-clinic-uid-refresh.test.cjs',
    args: ['--test', 'tests/apms-clinic-uid-refresh.test.cjs']
  },
  {
    label: 'tests/archive2-ux-retrieval-d1.test.mjs',
    args: ['--test', 'tests/archive2-ux-retrieval-d1.test.mjs']
  },
  {
    label: 'tests/archive2-recent-friction-ui.test.cjs',
    args: ['--test', 'tests/archive2-recent-friction-ui.test.cjs']
  },
  {
    label: 'tests/archive2-school-history.test.cjs',
    args: ['--test', 'tests/archive2-school-history.test.cjs']
  },
  {
    label: 'tests/archive2-touch-targets.test.cjs',
    args: ['--test', 'tests/archive2-touch-targets.test.cjs']
  },
  {
    label: 'tests/archive2-core.test.cjs',
    args: ['--test', 'tests/archive2-core.test.cjs']
  },
  {
    label: 'tests/archive2-finder-filters.test.cjs',
    args: ['--test', 'tests/archive2-finder-filters.test.cjs']
  },
  {
    label: 'tests/item-4slot-data.test.cjs',
    args: ['tests/item-4slot-data.test.cjs']
  },
  { label: 'tests/item-4slot-index-format.test.cjs', args: ['--test', 'tests/item-4slot-index-format.test.cjs'] },
  {
    label: 'tests/archive2-canonical-projection.test.mjs',
    args: ['--test', 'tests/archive2-canonical-projection.test.mjs']
  },
  {
    label: 'tests/archive2-shards-builder.test.mjs',
    args: ['--test', 'tests/archive2-shards-builder.test.mjs']
  },
  {
    // The register workflow runs this only when a diff5 request is in the inbox; a PR that changes the tool needs it too.
    label: 'tests/archive-difficulty5-register.test.mjs',
    args: ['--test', 'tests/archive-difficulty5-register.test.mjs']
  },
  {
    // Single-model draft difficulty: ledger -> diff5 request converter and the lane's draft label; fixture-only.
    label: 'tests/archive-draft-difficulty.test.mjs',
    args: ['--test', 'tests/archive-draft-difficulty.test.mjs']
  },
  {
    // The register pass runs this only when a DIRECT_JUDGMENT (type-only) request is in the inbox; a PR that changes the lane needs it too.
    label: 'tests/archive-type-judgment-registration.test.mjs',
    args: ['--test', 'tests/archive-type-judgment-registration.test.mjs']
  },
  {
    // Converter from the carrier branch result tables to DIRECT_JUDGMENT requests; fixture-only, runs when the tool changes.
    label: 'tests/archive-type-direct-converter.test.mjs',
    args: ['--test', 'tests/archive-type-direct-converter.test.mjs']
  },
  {
    // Course-name alias data (spelling groups and 2015/2022 successor groups) used by the type-judgment lane and its converter.
    label: 'tests/archive-course-aliases.test.mjs',
    args: ['--test', 'tests/archive-course-aliases.test.mjs']
  },
  {
    // New PT/TPL keys generated from the dots bundle tables; fixture-only, deterministic key names.
    label: 'tests/archive-new-type-keys.test.mjs',
    args: ['--test', 'tests/archive-new-type-keys.test.mjs']
  },
  {
    label: 'tests/archive-difficulty5-missing-list.test.mjs',
    args: ['--test', 'tests/archive-difficulty5-missing-list.test.mjs']
  },
  {
    // The subunit group table (archive/data/archive2-subunit-groups.json) is rebuilt from the decisions in
    // archive/data/meta-os/subunit-group-rules.json; a stale table, a key in two groups or a missing key fails here.
    label: 'tests/meta-os-subunit-groups.test.mjs',
    args: ['--test', 'tests/meta-os-subunit-groups.test.mjs']
  },
  {
    // Meta OS dictionaries are self-consistent and the read-only audit runs on the real data (no operating counts pinned).
    label: 'tests/meta-os-audit.test.mjs',
    args: ['--test', 'tests/meta-os-audit.test.mjs']
  },
  {
    label: 'tests/archive2-original-source-verification-shard.test.mjs',
    args: ['--test', 'tests/archive2-original-source-verification-shard.test.mjs']
  },
  {
    label: 'tests/generated-source-svg-namespace.test.cjs',
    args: ['--test', 'tests/generated-source-svg-namespace.test.cjs']
  },
  {
    label: 'apmath/playground/next/tools/catalog.test.mjs',
    args: ['--test', 'apmath/playground/next/tools/catalog.test.mjs']
  },
  {
    label: 'apmath/playground/next/tools/apl-overview.test.mjs',
    args: ['--test', 'apmath/playground/next/tools/apl-overview.test.mjs']
  },
  {
    label: 'apmath/playground/next/tools/alg-final-geometry.test.mjs',
    args: ['--test', 'apmath/playground/next/tools/alg-final-geometry.test.mjs']
  },
  {
    label: 'apmath/playground/next/tools/hub-no-legacy.test.mjs',
    args: ['--test', 'apmath/playground/next/tools/hub-no-legacy.test.mjs']
  },
  {
    label: 'apmath/playground/next/tools/alg-sequence-plus.test.mjs',
    args: ['--test', 'apmath/playground/next/tools/alg-sequence-plus.test.mjs']
  },
  {
    label: 'apmath/playground/next/tools/polyhedra-names.test.mjs',
    args: ['--test', 'apmath/playground/next/tools/polyhedra-names.test.mjs']
  },
  {
    label: 'apmath/playground/next/tools/cube-section.test.mjs',
    args: ['--test', 'apmath/playground/next/tools/cube-section.test.mjs']
  },
  {
    label: 'apmath/playground/next/tools/polyhedra-dual.test.mjs',
    args: ['--test', 'apmath/playground/next/tools/polyhedra-dual.test.mjs']
  },
  {
    label: 'apmath/playground/next/tools/video.test.mjs',
    args: ['--test', 'apmath/playground/next/tools/video.test.mjs']
  },
  {
    label: 'apmath/playground/next/tools/label-sweep.test.mjs',
    args: ['--test', 'apmath/playground/next/tools/label-sweep.test.mjs']
  },
  {
    label: 'tests/archive-basic-scope-rebind.test.mjs',
    args: ['--test', 'tests/archive-basic-scope-rebind.test.mjs']
  },
  {
    label: 'tests/archive-source-metadata-materializer.test.mjs',
    args: ['--test', 'tests/archive-source-metadata-materializer.test.mjs']
  },
  {
    label: 'tests/archive-reviewed-source-candidate.test.mjs',
    args: ['--test', 'tests/archive-reviewed-source-candidate.test.mjs']
  },
  {
    label: 'tests/archive-m3-e052-q5-original-diagram-transport.test.mjs',
    // Bound the immutable Git fixture like the neighboring SVG7 contract.
    args: ['--max-old-space-size=256', 'tests/archive-m3-e052-q5-original-diagram-transport.test.mjs'],
    timeout: 240000
  },
  {
    label: 'tests/archive-m3-e052-q5-complete-given.test.mjs',
    // Exact public Git evidence and source views; no global data generation.
    args: ['--max-old-space-size=384', 'tests/archive-m3-e052-q5-complete-given.test.mjs'],
    timeout: 180000
  },
  {
    label: 'tests/edition-ledger.test.mjs',
    args: ['--test', 'tests/edition-ledger.test.mjs']
  },
  {
    label: 'tests/recapture-approved-renders.test.mjs',
    args: ['--test', 'tests/recapture-approved-renders.test.mjs']
  },
  {
    label: 'tests/archive-pages-version-stamp.test.mjs',
    args: ['--test', 'tests/archive-pages-version-stamp.test.mjs']
  },
  {
    // Plans the real Pages package (selection and hashing, nothing written): the PR-time dry-run of the release build.
    label: 'tests/archive-pages-version-stamp-real.test.mjs',
    args: ['--test', 'tests/archive-pages-version-stamp-real.test.mjs'],
    timeout: 300000
  }
];

// tests/ 바로 아래 *.test.mjs·*.test.cjs도 *.test.js처럼 자동으로 돈다(`node --test <file>`). 손으로 적은 명령이 이미 그 파일을
// 돌리면(제한 시간·옵션이 따로 있는 것) 그 명령만 쓰고, tests/test-inventory.json이 여기서 돌리지 않는다고 적은 파일(notRun, elsewhere)은
// 줍지 않는다. 그래서 한 파일은 한 번만 돌고, 새 파일을 목록에 적는 것을 잊어도 빠지지 않는다(2026-11-28 목록 누락으로 main이 빨개졌다).
// 수집한 명령은 requiredCommands 끝에 붙여, 전체·범위·샤드 실행과 목록 검사가 같은 명령 목록 하나를 본다.
const AUTO_MODULE_TEST = /\.test\.(?:mjs|cjs)$/;
function normalizeTestPath(arg) {
  const relative = path.isAbsolute(arg) ? path.relative(root, arg) : arg;
  return path.posix.normalize(relative.replaceAll('\\', '/'));
}

function inventoryClaims(inventory) {
  const toRe = pattern => new RegExp('^' + pattern.replace(/[.+^${}()|[\]\\]/g, '\\$&').replace(/\*/g, '[^/]*') + '$');
  const patterns = [
    ...(inventory.notRun || []).map(entry => entry.match),
    ...(inventory.elsewhere || []).flatMap(group => group.match || []),
  ];
  const res = patterns.map(toRe);
  return file => res.some(re => re.test(file));
}
function collectAutoModuleCommands(commands, names, inventory) {
  const named = new Set(commands.filter(command => !command.args.includes('--check'))
    .flatMap(command => command.args.map(normalizeTestPath)));
  const claimed = inventoryClaims(inventory);
  return names
    .filter(name => AUTO_MODULE_TEST.test(name))
    .sort()
    .map(name => `tests/${name}`)
    .filter(file => !named.has(file) && !claimed(file))
    .map(file => ({ label: file, args: ['--test', file], auto: true }));
}
const moduleTestNames = fs.readdirSync(testsDir, { withFileTypes: true }).filter(entry => entry.isFile()).map(entry => entry.name);
const testInventory = JSON.parse(fs.readFileSync(path.join(testsDir, 'test-inventory.json'), 'utf8'));
requiredCommands.push(...collectAutoModuleCommands(requiredCommands, moduleTestNames, testInventory));

// The collection is exported so tests/test-inventory.test.js can prove every test
// file is either run here, run by another job, or listed (with a reason) as not run.
// Order and membership are exactly what the runner used inline before.
function collectTests({ includeQuarantined = process.env.APMATH_RUN_QUARANTINE === '1' } = {}) {
  const files = fs.readdirSync(testsDir)
    .filter(name => name.endsWith('.test.js'))
    .sort();
  const tests = includeQuarantined
    ? files
    : files.filter(name => !quarantined.has(name));
  return { includeQuarantined, files, tests, quarantined, requiredCommands, jsTestTimeout };
}

// The assembled question metadata is ignored by the repository (its shards are tracked): a fresh working folder has none, so build it once before any test.
function assembleQuestionMetadata() {
  if (!fs.existsSync(path.join(root, 'archive/data/question-metadata/v1'))) return;
  const assemble = spawnSync(process.execPath, [path.join(root, 'archive/tools/meta-foundation/question-metadata-format.mjs'), 'assemble', '--root', root], { stdio: 'inherit' });
  if (assemble.status !== 0) throw new Error('could not assemble archive/data/question_metadata.json from its shards');
}

async function main() {
const argv = process.argv.slice(2);
// Options: --ci-scope <plan>  (scoped execution, see tools/ci/run-scoped-tests.mjs)
//          --shard <i>/<n>    (run only the i-th of n deterministic shares; see tools/ci/test-shard.cjs)
const usage = 'usage: run-tests.js [--ci-scope <plan>] [--shard <index>/<total>]';
let scopeFile = null;
let shard = null;
for (let i = 0; i < argv.length; i += 2) {
  if (argv[i] === '--ci-scope' && argv[i + 1] && !scopeFile) scopeFile = argv[i + 1];
  else if (argv[i] === '--shard' && argv[i + 1] && !shard) shard = require('./ci/test-shard.cjs').parseShardArg(argv[i + 1]);
  else throw new Error(usage);
}
const args = scopeFile ? ['--ci-scope', scopeFile] : [];
const reportOpen = process.env.ARCHIVE_CI_REPORT_OPEN === '1';
const shardLabel = shard ? ` [shard ${shard.index}/${shard.total}]` : '';
const { tests, includeQuarantined } = collectTests();
// A CI shard writes its counts (and per-test durations, the input of tools/ci/test-durations.json) here for the
// aggregate `test` job. Without --shard nothing changes.
const writeShardResult = summary => {
  const file = process.env.ARCHIVE_TEST_SHARD_RESULT;
  if (!shard || !file) return false;
  fs.writeFileSync(file, JSON.stringify({ schema: 'archive-test-shard-result-v1', shard: shard.index, of: shard.total, ...summary }, null, 1) + '\n');
  return true;
};

// Reuse only a proof produced in this exact CI runner after its native projection
// stabilized. A remote proof alone cannot supply local generated bytes.
let localRegistrationPrepared = false;
const registrationProofFile = process.env.ARCHIVE_PR_REGISTRATION_PROOF;
if (registrationProofFile) {
  if (process.env.GITHUB_EVENT_NAME !== 'pull_request') throw new Error('Registration proof is restricted to its PR event');
  const proof = JSON.parse(fs.readFileSync(registrationProofFile, 'utf8'));
  if (proof.preparation?.state === 'PREPARED') {
    const { validateLocalRegistrationProof } = await import('./ci/archive-pr-registration-proof.mjs');
    const result = validateLocalRegistrationProof({ root, proof,
      event: JSON.parse(fs.readFileSync(process.env.GITHUB_EVENT_PATH, 'utf8')),
      expectedSha: process.env.GITHUB_SHA, repo: process.env.GITHUB_REPOSITORY,
      runId: Number(process.env.GITHUB_RUN_ID), runAttempt: Number(process.env.GITHUB_RUN_ATTEMPT),
    });
    if (result.catalogAndPackagePrepared !== true) throw new Error('Registration proof cannot authorize catalog reuse');
    localRegistrationPrepared = true;
    console.log(`REGISTRATION_PREPARATION_REUSED: exact local input/checker/output bytes for ${result.checkoutSha}`);
  } else if (proof.preparation?.state !== 'NO_OP' || proof.status !== 'PASS') {
    throw new Error('Invalid registration preparation proof');
  }
}

if (args.length) {
  const { runScopedTests } = await import('./ci/run-scoped-tests.mjs');
  // Use this same registry for scoped execution. Preserve P2/P3 additions,
  // existing test-name filters, timeouts and quarantine policy verbatim.
  const availableCommands = [
    ...tests.map(file => ({ label: `tests/${file}`, args: [`tests/${file}`],
      timeout: jsTestTimeout(file) })),
    ...requiredCommands.map(command => ({ ...command, timeout: command.timeout ?? REQUIRED_COMMAND_TIMEOUT_MS })),
  ];
  assembleQuestionMetadata();
  const onResult = summary => writeShardResult({ mode: 'scoped', ...summary });
  if (runScopedTests({ root, scopeFile: args[1], expectedEventName: process.env.GITHUB_EVENT_NAME, availableCommands, shard, onResult, reportOpen })) return;
}
assembleQuestionMetadata();

// The pre-step below regenerates the catalog and its runtime readiness receipt
// together. While the post-merge registration bot commit is pending they are
// stale, so a run used to
// leave a dirty tree. The guard puts back ONLY these pre-step outputs, and only
// when they were clean before the run and nobody changed them since the
// pre-step wrote them; anything else is merely reported (see
// tools/lib/test-output-guard.js). The build tool exports no path list, so the
// catalog paths it writes are listed here explicitly; keep in sync with its
// fs.writeFileSync targets. The readiness writer's exact outputs are shared
// with its preparation helper. APMATH_KEEP_TEST_OUTPUT=1 turns the guard off.
const { createOutputGuard } = require('./lib/test-output-guard.js');
const { prepareArchiveTestProjection, READINESS_OUTPUT_FILES } = require('./lib/archive-test-projection.js');
const outputGuard = createOutputGuard({
  root,
  outputFiles: [
    'archive/data/archive2-canonical-input-manifest.json',
    'archive/data/archive2-canonical-input-manifest.compact.json',
    'archive/data/archive2-catalog.json',
    'archive/data/archive2-catalog-evidence.json',
    'archive/data/archive2-item-review-overrides.json',
    'archive/data/archive2-source-verification-index.json',
    'archive/data/archive2-source-verification-index-v2.json',
    ...READINESS_OUTPUT_FILES
  ],
  outputPrefixes: ['archive/data/archive2-source-verification/'],
  keep: process.env.APMATH_KEEP_TEST_OUTPUT === '1'
});
outputGuard.begin();
process.on('exit', () => outputGuard.finish());
process.on('SIGINT', () => process.exit(130));
process.on('SIGTERM', () => process.exit(143));

// Source-verification tests exercise generated canonical artifacts. Build them
// from the checked-out source tree so code-only pull requests do not depend on
// already-committed shard outputs.
try {
  if (!localRegistrationPrepared) prepareArchiveTestProjection({ root });
} finally {
  // A failed generator may also have written an output. Snapshot those bytes
  // so the guard can restore only our untouched changes on either exit path.
  outputGuard.afterPrestep();
}

const fullPlan = [
  ...tests.map(file => ({
    failedName: file,
    shownName: path.join('tests', file),
    args: [path.join('tests', file)],
    // Full canonical Compose inventory now covers all grades and runtime packs.
    timeout: jsTestTimeout(file),
    files: [`tests/${file}`],
    quarantined: quarantined.has(file)
  })),
  ...requiredCommands.map(command => ({
    failedName: command.label,
    shownName: command.label,
    args: command.args,
    timeout: command.timeout ?? REQUIRED_COMMAND_TIMEOUT_MS,
    files: command.args.includes('--check') ? [] : command.args.filter(arg => /\.(?:js|mjs|cjs)$/.test(arg)),
    quarantined: false
  }))
];
// With --shard only this share runs; the shares are disjoint and together cover fullPlan exactly.
const plan = shard ? require('./ci/test-shard.cjs').selectShard(fullPlan.map(item => ({ ...item, name: item.failedName })), shard) : fullPlan;
if (shard) console.log(`Shard ${shard.index}/${shard.total}: ${plan.length} of ${fullPlan.length} test commands.`);
const { completed, passed, failed, failedDetail, knownFailed, fixedKnown, durationsMs } = runPlan({ root, plan });

if (!includeQuarantined && quarantined.size > 0) {
  console.log(`${quarantined.size} quarantined test file(s) skipped; set APMATH_RUN_QUARANTINE=1 to include them`);
}

console.log(`PASS ${passed} / FAIL ${failed.length} / QUARANTINED-FAIL ${knownFailed.length} (total ${plan.length})${shardLabel}`);
const recorded = writeShardResult({ mode: 'full', completed, passed, failed, failedDetail, knownFailed, fixedKnown, total: plan.length, fullTotal: fullPlan.length, durationsMs });

if (failed.length > 0) {
  const label = reportOpen && recorded && completed ? 'OPEN' : 'FAIL';
  for (const file of failed) console.error(`  ${label} ${file}`);
}

if (knownFailed.length > 0) {
  console.log('\nKnown failures (non-blocking quarantine):');
  for (const file of knownFailed) {
    console.log(`  KNOWN ${file} - ${quarantined.get(file)}`);
  }
}

if (fixedKnown.length > 0) {
  console.log('\nQuarantined tests now passing; consider removing them from the quarantine list:');
  for (const file of fixedKnown) {
    console.log(`  FIXED ${file}`);
  }
}

if (reportOpen && !completed) {
  console.error('Test execution incomplete; see the shard result for recorded evidence.');
  process.exit(1);
}
if (failed.length > 0 && !(reportOpen && recorded)) {
  console.error(`${failed.length} test file(s) failed`);
  process.exit(1);
}
}
module.exports = { collectTests, collectAutoModuleCommands, normalizeTestPath, quarantined, requiredCommands, jsTestTimeout };
if (require.main === module) main().catch(error => { console.error(error.message); process.exitCode = 1; });
