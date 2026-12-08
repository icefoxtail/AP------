const readyDatabases = new WeakMap();

export async function examReadTables(db) {
  const ready = await hasExamGradingSchema(db);
  return {
    ready,
    sessions: ready ? 'exam_sessions_live' : 'exam_sessions',
    history: ready ? 'exam_sessions_history' : 'exam_sessions',
    wrongs: ready ? 'exam_wrongs_live' : 'wrong_answers',
    items: ready ? 'assessment_result_items_live' : 'assessment_result_items',
    assignment: ready ? 'grade_assignment_id' : 'assignment_id',
    // A reset resolves the ownership case but keeps its proof for history.
    historyAssignment: alias => ready ? `COALESCE(NULLIF(${alias}.assignment_id,''), (
      SELECT owner.a FROM exam_grade_case owner
      WHERE owner.sid=${alias}.id AND owner.t=${alias}.student_id AND owner.owned=1
    ))` : `${alias}.assignment_id`,
  };
}

const requiredColumns = {
  exam_sessions: ['assignment_id', 'grade_active', 'grade_staged'],
  assessment_result_items: ['source_question_uid', 'earned_x100', 'cap_x100', 'input_role', 'input_actor', 'input_at'],
};

const immutableTables = ['rubric', 'line', 'seal', 'event', 'mutation', 'recalc', 'backup', 'study_history'];
const requiredObjects = {
  table: ['rubric', 'line', 'seal', 'job', 'paper', 'projection', 'head', 'case', 'unlinked',
    'mutation', 'event', 'job_row', 'recalc', 'backup', 'study_history', 'assert'].map(name => `exam_grade_${name}`),
  index: ['eg_sid_owner', 'eg_sid_student', 'eg_live_one', 'eg_hist_owner', 'eg_wrong_lookup',
    'eg_one_job', 'eg_proj_attempt', 'eg_owned_case', 'eg_restore_one', 'eg_case_sid', 'eg_backfill_rows'],
  view: ['exam_sessions_history', 'exam_sessions_live', 'exam_wrongs_live', 'assessment_result_items_live'],
  trigger: ['eg_seal_check', 'eg_no_late_line', 'eg_epoch', 'eg_item_INSERT', 'eg_item_UPDATE',
    ...immutableTables.flatMap(name => [`exam_grade_${name}_UPDATE`, `exam_grade_${name}_DELETE`])],
};

/** Readiness is attached to the D1 binding. A failed check is retried on the next request. */
export async function hasExamGradingSchema(db) {
  if (!db) return false;
  if (readyDatabases.has(db)) return true;
  try {
    const checks = await Promise.all([
      db.prepare(`SELECT type, name FROM sqlite_master
        WHERE name GLOB 'exam_grade_*' OR name GLOB 'eg_*'
          OR name IN ('exam_sessions_history', 'exam_sessions_live', 'exam_wrongs_live', 'assessment_result_items_live')`).all(),
      ...Object.keys(requiredColumns).map(table => db.prepare(`PRAGMA table_info(${table})`).all()),
    ]);
    const objects = new Set(checks[0].results.map(row => `${row.type}:${row.name}`));
    if (!Object.entries(requiredObjects).every(([type, names]) => names.every(name => objects.has(`${type}:${name}`)))) {
      return false;
    }
    const columnsReady = Object.values(requiredColumns).every((names, index) => {
      const columns = new Set(checks[index + 1].results.map(row => row.name));
      return names.every(name => columns.has(name));
    });
    if (!columnsReady) return false;
    readyDatabases.set(db, true);
    return true;
  } catch {
    return false;
  }
}
