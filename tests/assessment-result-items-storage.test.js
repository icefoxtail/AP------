const fs = require('fs');
const path = require('path');
const assert = require('assert');

const root = path.resolve(__dirname, '..');
const examsRoute = fs.readFileSync(path.join(root, 'apmath', 'worker-backup', 'worker', 'routes', 'exams.js'), 'utf8');
const resultItemsHelper = fs.readFileSync(path.join(root, 'apmath', 'worker-backup', 'worker', 'helpers', 'assessment-result-items.js'), 'utf8');
const studentPortalRoute = fs.readFileSync(path.join(root, 'apmath', 'worker-backup', 'worker', 'routes', 'student-portal.js'), 'utf8');
const mixedEngine = fs.readFileSync(path.join(root, 'archive', 'mixed_engine.html'), 'utf8');

for (const requiredText of [
  'saveAssessmentResultItems',
  'assessment_result_items',
  'source_archive_file',
  'source_question_no',
  'source_question_uid',
  'source_question_ordinal',
  'metadata_revision',
  'metadata_hash',
  'metadata_json',
  'standard_unit_key',
  'concept_cluster_key',
  'type_key',
  'difficulty',
]) {
  assert(
    resultItemsHelper.includes(requiredText),
    `assessment result helper should include result item storage marker: ${requiredText}`
  );
}

assert(
  resultItemsHelper.includes('RESULT_SNAPSHOT_COLUMNS') &&
  resultItemsHelper.includes('!RESULT_SNAPSHOT_COLUMNS.has(column)'),
  'result regrades should leave existing identity and Meta snapshots unchanged'
);

for (const requiredText of [
  "result_status: isWrong ? 'wrong' : 'correct'",
  'is_correct: isWrong ? 0 : 1',
  'for (let orderNo = 1; orderNo <= questionCount; orderNo++)',
  'loadFrozenAssignmentQuestions(env, assignmentId)',
]) {
  assert(
    resultItemsHelper.includes(requiredText),
    `assessment result helper should build frozen rows using ${requiredText}`
  );
}

assert(
  /if\s*\(assignmentId\)\s*\{[\s\S]*?bridgeByOrder\s*=\s*await\s*\(cache \? cache\.get\(assignmentId\) : loadFrozenAssignmentQuestions\(env, assignmentId\)\);\s*\}\s*else\s+if\s*\(input\.allowBlueprintSnapshot === true\)\s*\{/.test(resultItemsHelper) &&
  (resultItemsHelper.match(/=\s*loadNewUnassignedBlueprintSnapshots\(env,\s*input,\s*questionCount\);/g) || []).length === 1 &&
  resultItemsHelper.includes('bridgeByOrder = await pending;') &&
  (examsRoute.match(/allowBlueprintSnapshot:\s*!selectedSession\?\.id\s*&&\s*!assignmentMeta\.assignment_id/g) || []).length === 2 &&
  !studentPortalRoute.includes('allowBlueprintSnapshot'),
  'current Blueprint capture should be limited to new unassigned teacher sessions; assignments use frozen snapshots and student OMR must not opt into fallback'
);

assert(
  examsRoute.includes('normalizeWrongIds('),
  'exam result routes should preserve the existing wrong-id normalization contract'
);

const manualRouteMatch = examsRoute.match(/if\s*\(method === 'PATCH'\)\s*\{([\s\S]*?)return jsonResponse\(\{ success: true, id: sid \}\);/);
assert(manualRouteMatch, 'manual exam session save route should exist');
assert(
  manualRouteMatch[1].includes('saveAssessmentResultItems'),
  'manual exam-sessions/new flow should call saveAssessmentResultItems'
);

const bulkRouteMatch = examsRoute.match(/if\s*\(method === 'POST' && id === 'bulk-omr'\)\s*\{([\s\S]*?)return jsonResponse\(\{ success: true, saved: sessionRows.length \}\);/);
assert(bulkRouteMatch, 'bulk OMR route should exist');
assert(
  bulkRouteMatch[1].includes('batchStatements: stmts') &&
  /await saveAssessmentResultItems[\s\S]+?\}, resultOptions\);[\s\S]+?await env\.DB\.batch\(stmts\)/.test(bulkRouteMatch[1]) &&
  resultItemsHelper.includes('internalOptions.batchStatements.push(...statements)'),
  'bulk OMR should include result items in the same transaction as sessions and wrong answers'
);

assert(
  studentPortalRoute.includes('saveAssessmentResultItems(env, {') &&
  studentPortalRoute.includes("code: 'OMR_ALREADY_SUBMITTED'") &&
  studentPortalRoute.includes('WHERE assignment_id = ?'),
  'student OMR should store frozen identity, keep duplicate submissions immutable, and key sessions by assignment id'
);

assert(
  !examsRoute.includes('INSERT INTO assessment_analysis_snapshots') &&
  !examsRoute.includes('INSERT INTO assessment_report_snapshots'),
  'Round 4 should not write analysis/report snapshots'
);

assert(
  !mixedEngine.includes('assessment-analysis.html') &&
  !mixedEngine.includes('분석표'),
  'Round 4 should not add analysis UI to mixed_engine.html'
);

assert(
  !mixedEngine.includes('ASSESSMENT:') && !examsRoute.includes('ASSESSMENT:'),
  'assessment pack id should not be written into archive_file as ASSESSMENT:<packId>'
);

assert(
  !mixedEngine.includes('created_by') && !examsRoute.includes('created_by'),
  'Round 4 should not send or persist created_by'
);

console.log('assessment result items storage checks passed');

require('node:test')('legacy re-save preserves stored partial marks, decimals, and provenance', async () => {
  const { DatabaseSync } = require('node:sqlite');
  const { loadAssessmentResultItemSnapshots, saveAssessmentResultItems } =
    await import('../apmath/worker-backup/worker/helpers/assessment-result-items.js');
  const sqlite = new DatabaseSync(':memory:');
  try {
    sqlite.exec(fs.readFileSync(path.join(root, 'apmath/worker-backup/worker/schema.sql'), 'utf8'));
    sqlite.prepare(`INSERT INTO exam_sessions (id, student_id, exam_title, exam_date, question_count)
      VALUES ('legacy', 'synthetic-student', '부분점수 검증 시험', '2026-12-08', 1)`).run();
    sqlite.prepare(`INSERT INTO assessment_result_items
      (session_id,order_no,result_status,score,max_score,earned_x100,input_role,input_actor,input_at)
      VALUES ('legacy',1,'partial',4,6,400,'legacy_unknown',NULL,'2026-12-08T01:00:00.000Z')`).run();
    const db = {
      prepare(sql) {
        const statement = sqlite.prepare(sql);
        const withBindings = args => ({
          all: async () => ({ results: statement.all(...args) }),
          run: async () => statement.run(...args),
        });
        return { ...withBindings([]), bind: (...args) => withBindings(args) };
      },
      async batch(statements) {
        for (const statement of statements) await statement.run();
      },
    };
    const env = { DB: db };
    await saveAssessmentResultItems(env, { session_id: 'legacy', question_count: 1, wrong_ids: [1] });
    const [row] = await loadAssessmentResultItemSnapshots(env, ['legacy']);
    assert.deepEqual([
      row.result_status, row.is_correct, row.score, row.max_score, row.earned_x100,
      row.cap_x100, row.input_role, row.input_actor, row.input_at,
    ], ['partial', null, 4, 6, 400, null, 'legacy_unknown', null, '2026-12-08T01:00:00.000Z']);
  } finally {
    sqlite.close();
  }
});
