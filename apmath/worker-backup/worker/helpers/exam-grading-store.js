import grading from '../../../../archive/exam-grading.js';
import { sha256hex } from './admin-db.js';
import { canAccessClass, canAccessStudent, canAccessStudentsBatch, isAdminUser, isStaffUser } from './foundation-db.js';
import { jsonResponse } from './response.js';
import { hasExamGradingSchema } from './exam-grading-schema.js';
import { selfStudyTableExists } from './student-self-study.js';

const empty = { round_no: 1, revision: 0, state: 'empty', edits_used: 0, sid: null,
  locked_at: null, locked_by: null, confirmed_at: null, confirmed_by: null, legacy_edit_unknown: 0 };
const uuid = /^[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}$/i;
const conflicts = { round_no: 'STALE_ROUND', rubric_v: 'RUBRIC_CHANGED',
  paper_epoch: 'RUBRIC_CHANGED', revision: 'STALE_REVISION' };
const encoder = new TextEncoder();

export function compareStudentIds(a, b) {
  const left = encoder.encode(a), right = encoder.encode(b);
  for (let i = 0; i < Math.min(left.length, right.length); i++) {
    if (left[i] !== right[i]) return left[i] - right[i];
  }
  return left.length - right.length;
}

function canonical(value) {
  if (Array.isArray(value)) return value.map(canonical);
  if (value && typeof value === 'object')
    return Object.fromEntries(Object.keys(value).sort().map(key => [key, canonical(value[key])]));
  return value;
}

export function gradeHash(value) {
  return sha256hex(JSON.stringify(canonical(value)));
}

export function gradeError(code, status, details = {}) {
  throw Object.assign(new Error(code), { gradeStatus: status, gradeBody: { success: false, code, error: code, ...details } });
}

export async function gradingResponse(work) {
  try {
    const result = await work();
    return result instanceof Response ? result : jsonResponse(result.body ?? result, result.status ?? 200);
  } catch (error) {
    if (error.gradeStatus) return jsonResponse(error.gradeBody, error.gradeStatus);
    throw error;
  }
}

async function tableExists(db, name) {
  return !!(await db.prepare("SELECT 1 FROM sqlite_master WHERE type='table' AND name=?").bind(name).first());
}

function markedPaper(assignment) {
  try { return JSON.parse(assignment.mixed_payload_json)?.meta?.actual100 === true; }
  catch { return false; }
}

export async function gradingPaper(env, assignment) {
  if (!assignment?.id) return null;
  const ready = await hasExamGradingSchema(env.DB);
  if (!ready && !(await tableExists(env.DB, 'exam_grade_paper')))
    return markedPaper(assignment) ? { schemaRequired: true } : null;
  const paper = await env.DB.prepare('SELECT * FROM exam_grade_paper WHERE a=?').bind(assignment.id).first();
  if (!ready || (!paper && markedPaper(assignment))) {
    return paper || markedPaper(assignment) ? { schemaRequired: true } : null;
  }
  return paper;
}

const eligibility = `EXISTS (SELECT 1 FROM class_exam_assignment_recipients r
    WHERE r.assignment_id=a.id AND r.student_id=x.t)
  AND NOT EXISTS (SELECT 1 FROM class_exam_assignment_exclusions e
    WHERE e.assignment_id=a.id AND e.student_id=x.t)`;

const staffScope = `EXISTS (SELECT 1 FROM teacher_classes tc WHERE tc.class_id=a.class_id AND tc.teacher_id=?)
  AND EXISTS (SELECT 1 FROM class_students cs JOIN teacher_classes tc ON tc.class_id=cs.class_id
    WHERE cs.student_id=x.t AND tc.teacher_id=?)`;

export async function requireGradingTeacher(env, teacher, assignment, studentId, { recipient = true } = {}) {
  if (!teacher) gradeError('UNAUTHORIZED', 401);
  if (!isStaffUser(teacher) || !(await canAccessClass(teacher, assignment.class_id, env)) ||
      (studentId && !(await canAccessStudent(teacher, studentId, env)))) gradeError('FORBIDDEN', 403);
  if (studentId && recipient) {
    const eligible = await env.DB.prepare(`SELECT 1 FROM class_exam_assignments a
      CROSS JOIN (SELECT ? AS t) x WHERE a.id=? AND ${eligibility}`).bind(studentId, assignment.id).first();
    if (!eligible) gradeError('FORBIDDEN', 403);
  }
}

async function requireBulkAccess(env, teacher, assignment, rows) {
  await requireGradingTeacher(env, teacher, assignment);
  const ids = rows.map(row => row.student_id);
  const allowed = await canAccessStudentsBatch(teacher, ids, env);
  if (allowed.size !== ids.length) gradeError('FORBIDDEN', 403);
  const denied = await env.DB.prepare(`SELECT 1 FROM class_exam_assignments a
    CROSS JOIN (SELECT value AS t FROM json_each(?)) x WHERE a.id=? AND NOT (${eligibility}) LIMIT 1`)
    .bind(JSON.stringify(ids), assignment.id).first();
  if (denied) gradeError('FORBIDDEN', 403);
}

export async function loadGradingLines(db, a, v) {
  return (await db.prepare('SELECT * FROM exam_grade_line WHERE a=? AND v=? ORDER BY n').bind(a, v).all()).results;
}

export async function loadGradingItems(db, sid) {
  if (!sid) return [];
  return (await db.prepare('SELECT * FROM assessment_result_items WHERE session_id=? ORDER BY order_no').bind(sid).all()).results;
}

export async function loadGradingCurrent(db, a, t) {
  return (await loadGradingCurrents(db, a, [t]))[0] ?? null;
}

export async function loadGradingCurrents(db, a, ids) {
  const { results } = await db.prepare(`WITH legacy AS (
    SELECT id,student_id,score FROM exam_sessions WHERE assignment_id=?1 AND grade_active IS NULL
    UNION
    SELECT s.id,s.student_id,s.score FROM exam_grade_case c JOIN exam_sessions s ON s.id=c.sid
    WHERE c.a=?1 AND c.owned=1 AND c.disposition IN ('review','unrestorable','restored') AND s.grade_active IS NULL
      AND COALESCE(s.assignment_id,'')=''
  ), candidates AS (
    SELECT student_id,COUNT(*) AS n,MIN(id) AS sid FROM legacy GROUP BY student_id
  )
    SELECT x.value AS student_id, g.mode, g.active_v AS rubric_v, g.epoch AS paper_epoch,
    h.*, s.score, p.earned_x100, p.missing AS missing_count, p.input_hash,
    c.n AS old_count, c.sid AS old_sid, old.score AS old_score, old.assignment_id AS old_assignment
    FROM exam_grade_paper g CROSS JOIN json_each(?2) x LEFT JOIN exam_grade_head h ON h.a=g.a AND h.t=x.value
    LEFT JOIN exam_sessions s ON s.id=h.sid LEFT JOIN exam_grade_projection p ON p.sid=h.sid
    LEFT JOIN candidates c ON c.student_id=x.value AND (h.a IS NULL OR (h.state='legacy_hold' AND h.sid IS NULL))
      AND g.mode='actual100'
    LEFT JOIN exam_sessions old ON old.id=c.sid
    WHERE g.a=?1 ORDER BY x.key`).bind(a, JSON.stringify(ids)).all();
  return results.map(({ a: stored, t, old_count, old_sid, old_score, old_assignment, ...values }) => {
    const current = { ...values, ...(stored == null ? empty : {}), assignment_id: a, persisted: stored != null };
    if (current.missing_count != null)
      current.scoring_status = current.missing_count ? 'provisional' : 'complete';
    if (old_count) {
      current.state = 'legacy_hold';
      current.legacy_count = old_count;
      current.legacyVirtual = true;
      if (old_count === 1) {
        current.sid = old_sid;
        current.score = old_score;
        current.legacyUnassigned = old_assignment !== a;
      }
    }
    return current;
  });
}

export async function loadLegacyGradeCandidates(db, a, t) {
  const { results } = await db.prepare(`SELECT s.id AS sid,s.assignment_id,s.score,s.exam_date,s.updated_at,
    CASE WHEN c.owned=1 THEN c.reason END AS reason,
    CASE WHEN c.owned=1 THEN c.proof END AS proof
    FROM exam_sessions s LEFT JOIN exam_grade_case c ON c.sid=s.id AND c.a=?1 AND c.t=?2
    WHERE s.student_id=?2 AND s.grade_active IS NULL
      AND (s.assignment_id=?1 OR (COALESCE(s.assignment_id,'')='' AND c.owned=1
        AND c.disposition IN ('review','unrestorable','restored')))
    ORDER BY s.updated_at DESC,s.id`).bind(a, t).all();
  return results;
}

export function gradeCurrent(current) {
  if (!current) return null;
  const { persisted, legacyVirtual, legacyUnassigned, legacyCandidates, legacySelection, ...visible } = current;
  return visible;
}

function checkExpected(current, expected = {}) {
  for (const field of Object.keys(conflicts)) {
    if (expected[field] !== current[field])
      gradeError(conflicts[field], 409, { current: gradeCurrent(current) });
  }
}

function normalizeItems(items) {
  if (!Array.isArray(items)) gradeError('INVALID_ITEMS', 422);
  return items.map(item => {
    if (!Number.isInteger(item?.order_no)) gradeError('INVALID_ORDER_NO', 422);
    const normalized = { order_no: item.order_no };
    if (Object.hasOwn(item, 'correct')) normalized.correct = item.correct;
    if (Object.hasOwn(item, 'points') && Object.hasOwn(item, 'points_x100')) gradeError('INVALID_MARK', 422);
    if (Object.hasOwn(item, 'points')) {
      if (item.points !== null && typeof item.points !== 'string') gradeError('INVALID_POINTS', 422);
      try { normalized.points_x100 = item.points === null ? null : grading.parsePointsToX100(item.points); }
      catch (error) { gradeError(error.code, 422); }
    }
    if (Object.hasOwn(item, 'points_x100')) normalized.points_x100 = item.points_x100;
    return normalized;
  }).sort((a, b) => a.order_no - b.order_no);
}

function normalizeRequest(row) {
  const normalized = { student_id: row.student_id };
  for (const key of ['expected', 'intent', 'session_id', 'reason']) {
    if (Object.hasOwn(row, key)) normalized[key] = row[key];
  }
  for (const key of ['items', 'changes']) {
    if (Object.hasOwn(row, key)) normalized[key] = normalizeItems(row[key]);
  }
  return normalized;
}

export function mutationStatement(db, mutation, predicate, binds) {
  return db.prepare(`INSERT INTO exam_grade_mutation(actor,scope,k,req_hash,http,receipt,at,guard_ok)
    SELECT ?,?,?,?,?,?,?,CASE WHEN ${predicate} THEN 1 ELSE 0 END`)
    .bind(mutation.actor, mutation.scope, mutation.key, mutation.hash,
      mutation.status, JSON.stringify(mutation.receipt), mutation.at, ...binds);
}

export async function lookupGradeReceipt(db, mutation) {
  return db.prepare(`SELECT req_hash,http,receipt FROM exam_grade_mutation WHERE actor=? AND scope=? AND k=?`)
    .bind(mutation.actor, mutation.scope, mutation.key).first();
}

// Rows are JSON vectors so 80-item papers and 25-student chunks use a handful
// of binds per statement, including the SQL-side decimal conversions.
const gradeMarksSql = `marks AS (
    SELECT json_extract(value,'$.sid') AS sid,json_extract(value,'$.order_no') AS n,
      json_extract(value,'$.earned_x100') AS earned,json_extract(value,'$.cap_x100') AS cap,
      json_extract(value,'$.result_status') AS status,json_extract(value,'$.is_correct') AS correct,
      json_extract(value,'$.input_role') AS role,json_extract(value,'$.input_actor') AS actor,
      json_extract(value,'$.input_at') AS at FROM json_each(?)
    )`;

function gradeMarksJson(projections) {
  return JSON.stringify(projections.flatMap(({ sid, items }) => items.map(item => ({ sid, ...item }))));
}

function gradeItemStatement(db, projections) {
  return db.prepare(`WITH ${gradeMarksSql}
    INSERT INTO assessment_result_items(session_id,assignment_id,pack_id,student_id,class_id,order_no,question_no,
      result_status,is_correct,earned_x100,cap_x100,score,max_score,input_role,input_actor,input_at,
      source_archive_file,source_question_no,source_question_ordinal,source_question_uid,source_fingerprint,
      source_identity_status,metadata_revision,metadata_hash,metadata_json,metadata_snapshot_status,
      standard_unit_key,standard_unit,concept_cluster_key,type_key,difficulty,updated_at)
    SELECT m.sid,p.a,s.pack_id,p.t,s.class_id,m.n,m.n,m.status,m.correct,m.earned,m.cap,
      CASE WHEN m.earned IS NULL THEN NULL ELSE m.earned/100.0 END,m.cap/100.0,m.role,m.actor,m.at,
      l.file,q.source_question_no,l.ordinal,l.uid,json_extract(l.proof,'$.sourceFingerprint'),
      'VERIFIED',q.metadata_revision,q.metadata_hash,q.metadata_json,
      CASE WHEN json_extract(q.metadata_json,'$.snapshotScope')='BLUEPRINT_FIELDS_ONLY'
          OR json_extract(q.metadata_json,'$.authoredFidelity')='UNKNOWN'
          OR json_extract(q.metadata_json,'$.captureStatus')='PARTIAL' THEN 'PARTIAL'
        WHEN json_extract(q.metadata_json,'$.snapshotHash') IS NOT NULL
          OR (q.metadata_json IS NOT NULL AND q.metadata_revision IS NOT NULL AND q.metadata_hash IS NOT NULL) THEN 'CAPTURED'
        WHEN q.metadata_json IS NOT NULL OR q.metadata_revision IS NOT NULL OR q.metadata_hash IS NOT NULL THEN 'PARTIAL'
        ELSE 'UNRESOLVED' END,
      q.standard_unit_key,json_extract(q.metadata_json,'$.archiveMetadata.standardUnit'),
      json_extract(q.metadata_json,'$.archiveMetadata.conceptClusterKey'),
      json_extract(q.metadata_json,'$.archiveMetadata.typeKey'),q.difficulty_at_assignment,CURRENT_TIMESTAMP
    FROM marks m JOIN exam_grade_projection p ON p.sid=m.sid
    JOIN exam_sessions s ON s.id=p.sid
    JOIN exam_grade_line l ON l.a=p.a AND l.v=p.v AND l.n=m.n
    LEFT JOIN class_exam_assignment_questions q ON q.assignment_id=p.a AND q.order_no=m.n
    WHERE 1 ON CONFLICT(session_id,order_no) DO UPDATE SET result_status=excluded.result_status,
      is_correct=excluded.is_correct,earned_x100=excluded.earned_x100,cap_x100=excluded.cap_x100,
      score=excluded.score,max_score=excluded.max_score,input_role=excluded.input_role,
      input_actor=excluded.input_actor,input_at=excluded.input_at,updated_at=excluded.updated_at`).bind(gradeMarksJson(projections));
}

export function gradeWrongStatements(db, rows) {
  const data = JSON.stringify(rows);
  return [
    db.prepare("DELETE FROM wrong_answers WHERE session_id IN (SELECT json_extract(value,'$.sid') FROM json_each(?))").bind(data),
    db.prepare(`INSERT INTO wrong_answers(session_id,question_id,student_id)
      SELECT json_extract(x.value,'$.sid'),CAST(w.value AS TEXT),json_extract(x.value,'$.t')
      FROM json_each(?) x,json_each(x.value,'$.wrong_order_nos') w`).bind(data),
  ];
}

export function gradeProjectionStatements(db, a, rows) {
  const data = JSON.stringify(rows);
  return [
    db.prepare(`INSERT INTO exam_sessions(id,student_id,assignment_id,exam_title,exam_date,question_count,
      class_id,archive_file,pack_id,score,result_hash,analysis_status,grade_active,grade_staged)
      SELECT json_extract(x.value,'$.sid'),json_extract(x.value,'$.t'),a.id,a.exam_title,a.exam_date,
        a.question_count,a.class_id,a.archive_file,json_extract(x.value,'$.pack_id'),
        CASE WHEN json_extract(x.value,'$.missing_count')=0 THEN json_extract(x.value,'$.earned_x100')/100.0 END,
        json_extract(x.value,'$.input_hash'),'none',
        1-COALESCE(json_extract(x.value,'$.staged'),0),COALESCE(json_extract(x.value,'$.staged'),0)
      FROM json_each(?) x JOIN class_exam_assignments a ON a.id=? WHERE json_extract(x.value,'$.create')=1`).bind(data, a),
    db.prepare(`INSERT INTO exam_grade_projection(sid,a,t,attempt,round_no,v,earned_x100,missing,input_hash)
      SELECT json_extract(value,'$.sid'),?,json_extract(value,'$.t'),json_extract(value,'$.attempt'),
        json_extract(value,'$.round_no'),json_extract(value,'$.rubric_v'),json_extract(value,'$.earned_x100'),
        json_extract(value,'$.missing_count'),json_extract(value,'$.input_hash') FROM json_each(?) WHERE 1
      ON CONFLICT(sid) DO UPDATE SET earned_x100=excluded.earned_x100,missing=excluded.missing,input_hash=excluded.input_hash`).bind(a, data),
    db.prepare(`UPDATE exam_sessions AS s SET
      score=CASE WHEN p.missing=0 THEN p.earned_x100/100.0 END,
      analysis_status=CASE WHEN s.analysis_status IN ('basic_ready','premium_ready') THEN 'stale' ELSE s.analysis_status END,
      result_hash=p.input_hash,updated_at=CURRENT_TIMESTAMP
      FROM exam_grade_projection p WHERE s.id=p.sid AND p.sid IN (
        SELECT json_extract(value,'$.sid') FROM json_each(?) WHERE json_extract(value,'$.create')=0
      )`).bind(data),
    gradeItemStatement(db, rows),
    ...gradeWrongStatements(db, rows.map(({ sid, t, wrong_order_nos }) => ({ sid, t, wrong_order_nos }))),
  ];
}

export function gradeHeadStatements(db, a, heads) {
  const columns = ['t', 'round_no', 'revision', 'state', 'edits_used', 'sid', 'locked_at', 'locked_by',
    'confirmed_at', 'confirmed_by', 'legacy_edit_unknown'];
  return [false, true].flatMap(persisted => {
    const rows = heads.filter(row => row.persisted === persisted).map(row => ({ ...row, t: row.student_id }));
    if (!rows.length) return [];
    const source = columns.map(col => `json_extract(value,'$.${col}') AS ${col}`).join(',');
    return [persisted
      ? db.prepare(`UPDATE exam_grade_head AS h SET ${columns.slice(1).map(col => `${col}=x.${col}`).join(',')}
          FROM (SELECT ${source} FROM json_each(?)) x WHERE h.a=? AND h.t=x.t`).bind(JSON.stringify(rows), a)
      : db.prepare(`INSERT INTO exam_grade_head(a,${columns.join(',')})
          SELECT ?,${source} FROM json_each(?)`).bind(a, JSON.stringify(rows))];
  });
}

export function gradeEventsStatement(db, a, plans, mutation, actor) {
  const rows = plans.map(({ before, after, op, reason }) => ({
    before: gradeCurrent(before), after: { ...gradeCurrent(after), ...(reason && { reason }) }, op,
    sid: after.sid ?? (before.legacyUnassigned ? null : before.sid),
  }));
  return db.prepare(`INSERT INTO exam_grade_event(a,t,revision,round_no,sid,op,role,actor,k,at,before_json,after_json)
    SELECT ?,json_extract(value,'$.after.student_id'),json_extract(value,'$.after.revision'),
      json_extract(value,'$.after.round_no'),json_extract(value,'$.sid'),
      json_extract(value,'$.op'),?,?,?,?,json_extract(value,'$.before'),json_extract(value,'$.after')
    FROM json_each(?)`).bind(a, actor.role, actor.id, mutation.key, mutation.at, JSON.stringify(rows));
}

export function gradeAssertion(db, a, heads, projections = []) {
  const rows = heads.map(({ student_id, sid, revision, input_hash }) => ({ student_id, sid, revision, input_hash }));
  return db.prepare(`WITH ${gradeMarksSql}
    INSERT INTO exam_grade_assert(ok)
    SELECT CASE WHEN NOT EXISTS (
      SELECT 1 FROM json_each(?) x WHERE NOT EXISTS (
        SELECT 1 FROM exam_grade_head h JOIN exam_grade_paper g ON g.a=h.a
        WHERE h.a=? AND h.t=json_extract(x.value,'$.student_id')
          AND h.revision=json_extract(x.value,'$.revision') AND h.sid IS json_extract(x.value,'$.sid')
          AND (h.sid IS NOT NULL OR NOT EXISTS(SELECT 1 FROM exam_sessions s
            WHERE s.assignment_id=h.a AND s.student_id=h.t AND s.grade_active=1))
          AND (h.sid IS NULL OR EXISTS (
            SELECT 1 FROM exam_grade_projection p JOIN exam_sessions s ON s.id=p.sid
            JOIN exam_grade_rubric r ON r.a=p.a AND r.v=p.v
            JOIN assessment_result_items i ON i.session_id=p.sid
            WHERE p.sid=h.sid AND p.round_no=h.round_no AND p.v=g.active_v AND s.grade_active=1 AND s.grade_staged=0
              AND s.score IS (CASE WHEN p.missing=0 THEN p.earned_x100/100.0 END)
              AND s.result_hash IS p.input_hash
              AND p.input_hash IS json_extract(x.value,'$.input_hash')
            GROUP BY p.sid HAVING COUNT(*)=r.n AND COALESCE(SUM(i.earned_x100),0)=p.earned_x100
              AND SUM(i.earned_x100 IS NULL)=p.missing
              AND NOT EXISTS (SELECT CAST(question_id AS INTEGER) FROM wrong_answers WHERE session_id=p.sid
                EXCEPT SELECT order_no FROM assessment_result_items WHERE session_id=p.sid AND result_status IN ('wrong','partial'))
              AND (SELECT COUNT(*) FROM wrong_answers WHERE session_id=p.sid) =
                SUM(i.result_status IN ('wrong','partial'))
          ))
      )
    ) AND NOT EXISTS (
      SELECT 1 FROM marks m LEFT JOIN assessment_result_items i ON i.session_id=m.sid AND i.order_no=m.n
      WHERE i.session_id IS NULL OR i.earned_x100 IS NOT m.earned OR i.cap_x100 IS NOT m.cap
        OR i.score IS NOT (m.earned/100.0) OR i.max_score IS NOT (m.cap/100.0)
        OR i.result_status IS NOT m.status OR i.is_correct IS NOT m.correct
        OR i.input_role IS NOT m.role OR i.input_actor IS NOT m.actor OR i.input_at IS NOT m.at
    ) THEN 1 ELSE 0 END`).bind(gradeMarksJson(projections), JSON.stringify(rows), a);
}

export function gradingGuard(assignment, paper, states, teacher, { active = true, recipient = true } = {}) {
  const rows = states.map(current => ({
    t: current.student_id, persisted: Number(current.persisted), round_no: current.round_no,
    revision: current.revision, sid: current.persisted && !current.legacyVirtual ? current.sid : null,
    legacy_count: current.legacy_count ?? 0, legacy_sid: current.legacyVirtual ? current.legacySelection ?? current.sid : null,
  }));
  const scoped = teacher && !isAdminUser(teacher);
  const ownedLegacy = `s.student_id=x.t AND s.grade_active IS NULL AND (
    s.assignment_id=a.id OR (COALESCE(s.assignment_id,'')='' AND EXISTS(
      SELECT 1 FROM exam_grade_case c WHERE c.a=a.id AND c.t=x.t AND c.sid=s.id
        AND c.owned=1 AND c.disposition IN ('review','unrestorable','restored')))
  )`;
  return {
    predicate: `EXISTS (SELECT 1 FROM exam_grade_paper g JOIN class_exam_assignments a ON a.id=g.a
      WHERE a.id=? AND a.class_id=? AND g.mode=? AND g.active_v IS ? AND g.epoch=?
      ${active && Object.hasOwn(assignment, 'cancelled_at') ? 'AND a.cancelled_at IS NULL' : ''}
      ${!teacher && Object.hasOwn(assignment, 'student_hidden') ? 'AND a.student_hidden=0' : ''}
      ${scoped ? 'AND EXISTS(SELECT 1 FROM teacher_classes WHERE class_id=a.class_id AND teacher_id=?)' : ''}
      AND NOT EXISTS (SELECT 1 FROM (
        SELECT json_extract(value,'$.t') AS t,value FROM json_each(?)
      ) x LEFT JOIN exam_grade_head h ON h.a=a.id AND h.t=x.t
        WHERE NOT ( ${recipient ? eligibility : '1'} ${scoped ? `AND ${staffScope}` : ''}
          AND (h.a IS NOT NULL)=json_extract(x.value,'$.persisted')
          AND COALESCE(h.round_no,1)=json_extract(x.value,'$.round_no')
          AND COALESCE(h.revision,0)=json_extract(x.value,'$.revision')
          AND h.sid IS json_extract(x.value,'$.sid')
          AND ((h.a IS NOT NULL AND (h.state<>'legacy_hold' OR h.sid IS NOT NULL)) OR (
            (SELECT COUNT(*) FROM exam_sessions s WHERE ${ownedLegacy})=json_extract(x.value,'$.legacy_count')
            AND (json_extract(x.value,'$.legacy_sid') IS NULL OR EXISTS (
              SELECT 1 FROM exam_sessions s WHERE s.id=json_extract(x.value,'$.legacy_sid') AND ${ownedLegacy}
            ))
          ))
        )
      )
    )`,
    binds: [assignment.id, assignment.class_id, paper.mode, paper.active_v, paper.epoch,
      ...(scoped ? [teacher.id] : []), JSON.stringify(rows), ...(scoped ? [teacher.id, teacher.id] : [])],
  };
}

function checkState(current, row, op) {
  const conflict = code => gradeError(code, 409, { current: gradeCurrent(current) });
  checkExpected(current, row.expected);
  if (row.session_id && current.sid !== row.session_id) conflict('STALE_REVISION');
  if (current.state === 'legacy_hold') {
    if (!['teacher_grade', 'teacher_reset'].includes(op) || (current.legacy_count > 1 &&
        (row.intent !== 'resolve_hold' || (op === 'teacher_grade' && !row.session_id))))
      conflict('LEGACY_HOLD_REVIEW_REQUIRED');
  }
  if (row.intent === 'resolve_hold' && current.state !== 'legacy_hold') conflict('LEGACY_HOLD_REVIEW_REQUIRED');
  if (['student_edit', 'student_withdraw'].includes(op) && !current.sid) conflict('SUBMISSION_REQUIRED');
  if (op === 'student_submit' && current.sid) conflict('STALE_REVISION');
  if (op === 'teacher_confirm' && current.state !== 'submitted') conflict('SUBMISSION_REQUIRED');
}

function scoringFields(grade) {
  return { score: grade.official_score, earned_x100: grade.earned_x100,
    missing_count: grade.missing_count, scoring_status: grade.scoring_status, input_hash: grade.input_hash };
}

async function planGrade(assignment, current, row, op, lines, actor, at, existing) {
  checkState(current, row, op);
  const after = { ...current, revision: current.revision + 1 };
  const lock = { locked_at: current.locked_at || at, locked_by: current.locked_by || actor.id };
  const plan = { before: current, after, op, reason: row.reason };
  const studentConflict = () => {
    const details = { current: gradeCurrent(current) };
    if (current.locked_at) gradeError('TEACHER_PROCESSED', 409, details);
    if (current.edits_used || current.legacy_edit_unknown) gradeError('EDIT_USED', 409, details);
  };

  if (op === 'teacher_confirm') {
    if (row.items || row.changes?.length) gradeError('INVALID_CONFIRM_MARKS', 422);
    if (current.missing_count !== 0) gradeError('INCOMPLETE_CONFIRM', 422, { current: gradeCurrent(current) });
    if (current.confirmed_at) return null;
    Object.assign(after, lock, { confirmed_at: at, confirmed_by: actor.id });
    return plan;
  }
  if (op === 'teacher_reset' || op === 'student_withdraw') {
    if (op === 'student_withdraw') studentConflict();
    if (['empty', 'reset'].includes(current.state)) return null;
    const reset = op === 'teacher_reset';
    Object.assign(after, empty, {
      state: reset ? 'reset' : 'withdrawn',
      round_no: current.round_no + 1, revision: current.revision + 1, edits_used: reset ? 0 : 1,
      score: null, earned_x100: null, missing_count: null, scoring_status: null, input_hash: null,
    });
    plan.retire = current.sid;
    plan.clearStudy = true;
    return plan;
  }

  const legacy = current.state === 'legacy_hold';
  const legacyLines = legacy ? new Map(lines.map(line => [line.n, line])) : null;
  const explicit = new Set((row.items || row.changes || []).map(item => item.order_no));
  const previous = legacy ? existing.flatMap(item => {
    let points = item.earned_x100;
    if (points == null && item.score != null) {
      try { points = grading.parsePointsToX100(item.score); }
      catch (error) {
        if (!explicit.has(item.order_no)) gradeError('LEGACY_MARK_REVIEW_REQUIRED', 422, { order_no: item.order_no });
        return [];
      }
    }
    if (points == null && item.result_status === 'partial' && !explicit.has(item.order_no)) {
      gradeError('LEGACY_MARK_REVIEW_REQUIRED', 422, { order_no: item.order_no });
    }
    const line = legacyLines.get(item.order_no);
    if (points == null && line) {
      if (item.result_status === 'wrong') points = 0;
      if (item.result_status === 'correct' && line.fmt === 'objective') points = line.cap;
    }
    if (points == null && item.result_status !== 'unchecked') return [];
    return [{ order_no: item.order_no, earned_x100: points ?? null,
      input_role: item.input_role ?? 'legacy_unknown', input_actor: item.input_actor ?? null, input_at: item.input_at ?? null }];
  }) : existing;
  if (row.items && row.changes) gradeError('INVALID_ITEMS', 422);
  if ((row.items && row.items.length !== lines.length) || (!current.sid && !row.items))
    gradeError('FULL_MARKS_REQUIRED', 422);
  const marks = (row.items || row.changes || []).map(item => ({
    ...item, input_role: actor.role, input_actor: actor.id, input_at: at,
  }));
  let grade;
  try { grade = grading.gradeSubmission(lines, marks, previous); }
  catch (error) { gradeError(error.code || 'INVALID_MARK', 422, { message: error.message }); }
  if (current.sid && !legacy && grade.items.every((item, i) => item.earned_x100 === previous[i]?.earned_x100))
    return null;
  if (op === 'student_edit') studentConflict();
  grade.input_hash = await gradeHash(grade.items);
  const create = !current.sid || legacy;
  const sid = create ? `ex_${crypto.randomUUID()}` : current.sid;
  Object.assign(after, scoringFields(grade), { state: 'submitted', sid });
  if (op === 'student_edit') after.edits_used = 1;
  if (actor.role === 'teacher') Object.assign(after, lock, { confirmed_at: null, confirmed_by: null });
  plan.retire = legacy ? current.sid : null;
  plan.projection = { ...grade, sid, t: current.student_id, create, attempt: sid,
    round_no: after.round_no, rubric_v: current.rubric_v, pack_id: assignment.pack_id ?? null };
  return plan;
}

function rowOperation(operation, row) {
  if (operation === 'teacher_bulk' && row.intent === 'confirm') return 'teacher_confirm';
  return operation === 'teacher_bulk' ? 'teacher_grade' : operation;
}

function receiptFor(plan, current, assignment) {
  const next = plan?.after ?? current;
  return { success: true, no_change: !plan, id: next.sid, student_id: current.student_id,
    session: next.sid ? { id: next.sid, student_id: current.student_id, assignment_id: assignment.id,
      exam_title: assignment.exam_title, exam_date: assignment.exam_date, question_count: assignment.question_count,
      score: next.score, earned_x100: next.earned_x100, missing_count: next.missing_count,
      scoring_status: next.scoring_status, wrong_ids: plan?.projection?.wrong_order_nos } : null,
    ...(plan?.before.legacyCandidates && { retired_session_ids: plan.before.legacyCandidates }),
    round_no: next.round_no, revision: next.revision, edits_used: next.edits_used };
}

function archiveStudyStatement(db, a, plans) {
  const states = plans.map(({ before, after }) => ({ t: before.student_id, round: before.round_no, rev: after.revision }));
  return db.prepare(`INSERT INTO exam_grade_study_history(a,t,round_no,revision,kind,body)
    SELECT s.assignment_id,s.student_id,json_extract(x.value,'$.round'),json_extract(x.value,'$.rev'),s.kind,
      json_object('class_id',s.class_id,'items',CASE WHEN json_valid(s.items_json) THEN json(s.items_json) ELSE s.items_json END,
        'total',s.total,'correct',s.correct,'wrong',s.wrong,
        'started_at',s.started_at,'updated_at',s.updated_at,'completed_at',s.completed_at)
    FROM json_each(?) x JOIN student_self_study_sets s ON s.student_id=json_extract(x.value,'$.t')
    WHERE s.assignment_id=?`).bind(JSON.stringify(states), a);
}

function retirementStatements(db, a, plans) {
  const ids = JSON.stringify(plans.flatMap(p => p.before.legacyCandidates || [p.retire]).filter(Boolean));
  return [
    db.prepare(`UPDATE exam_sessions AS s SET grade_active=0 WHERE s.id IN (SELECT value FROM json_each(?))
      AND (s.assignment_id=? OR (s.grade_active IS NULL AND COALESCE(s.assignment_id,'')='' AND EXISTS(
        SELECT 1 FROM exam_grade_case c WHERE c.a=? AND c.t=s.student_id AND c.sid=s.id AND c.owned=1
          AND c.disposition IN ('review','unrestorable','restored'))))`).bind(ids, a, a),
    db.prepare(`UPDATE exam_grade_case SET disposition='resolved' WHERE a=? AND owned=1
      AND sid IN (SELECT value FROM json_each(?)) AND disposition IN ('review','unrestorable','restored')`).bind(a, ids),
  ];
}

// Authorization and the first JSON decode live at the route. Everything below
// is shared by the three writers, including the retry and transaction paths.
export async function writeGrades(env, { assignment, paper, teacher, studentId, operation, input }) {
  const db = env.DB;
  const bulk = operation === 'teacher_bulk';
  const rows = bulk ? input.rows : [{ ...input, student_id: studentId }];
  if (bulk) await requireGradingTeacher(env, teacher, assignment);
  if (bulk && rows?.length > 25) gradeError('BULK_CHUNK_REQUIRED', 413, { chunk_size: 25 });
  if (!Array.isArray(rows) || rows.some(row => typeof row?.student_id !== 'string' || !row.student_id) ||
      new Set(rows.map(row => row.student_id)).size !== rows.length) gradeError('INVALID_STUDENTS', 422);
  if (bulk) await requireBulkAccess(env, teacher, assignment, rows);
  else if (teacher) await requireGradingTeacher(env, teacher, assignment, studentId);
  if (assignment.cancelled_at || (!teacher && assignment.student_hidden)) gradeError('FORBIDDEN', 403);
  if (paper.schemaRequired) gradeError('GRADE_SCHEMA_REQUIRED', 503);
  if (bulk && !rows.length) {
    if (!Array.isArray(input.rows) || !uuid.test(input.client_mutation_id ?? ''))
      gradeError('GRADE_CLIENT_UPGRADE_REQUIRED', 428);
  }
  if (!uuid.test(input.client_mutation_id ?? '') || rows.some(row => !row.expected ||
      !Object.keys(conflicts).every(key => Number.isSafeInteger(row.expected[key])) ||
      (['student_submit', 'student_edit', 'teacher_grade'].includes(rowOperation(operation, row)) &&
        !Object.hasOwn(row, 'items') && !Object.hasOwn(row, 'changes'))))
    gradeError(paper.mode === 'blocked' ? 'GRADE_RUBRIC_BLOCKED' : 'GRADE_CLIENT_UPGRADE_REQUIRED',
      paper.mode === 'blocked' ? 422 : 428, paper.mode === 'blocked' ? { reason: paper.reason } : {});

  const ordered = rows.map(normalizeRequest).sort((a, b) => compareStudentIds(a.student_id, b.student_id));
  const actor = teacher ? { id: String(teacher.id), role: 'teacher' } : { id: studentId, role: 'student' };
  const mutation = { actor: `${actor.role}:${actor.id}`, scope: JSON.stringify([assignment.id, bulk ? 'bulk' : studentId]),
    key: input.client_mutation_id.toLowerCase(), hash: await gradeHash([operation, ordered]),
    at: new Date().toISOString() };
  const loadCurrent = () => loadGradingCurrents(db, assignment.id, ordered.map(row => row.student_id));
  const visible = states => bulk ? states.map(gradeCurrent) : gradeCurrent(states[0]);
  async function replay(stored) {
    const current = visible(await loadCurrent());
    if (stored.req_hash !== mutation.hash) gradeError('MUTATION_KEY_REUSED', 409, { current });
    return { status: stored.http, body: { ...JSON.parse(stored.receipt), replayed: true, current } };
  }
  const cached = await lookupGradeReceipt(db, mutation);
  if (cached) return replay(cached);
  const currents = await loadCurrent();
  if (paper.mode === 'blocked') gradeError('GRADE_RUBRIC_BLOCKED', 422, { reason: paper.reason });
  if (paper.mode !== 'actual100') gradeError('GRADE_RESYNC_IN_PROGRESS', 409, { current: visible(currents) });
  const lines = await loadGradingLines(db, assignment.id, paper.active_v);
  const planningStates = await Promise.all(currents.map(async (current, i) => {
    const row = ordered[i];
    if (!teacher || current.state !== 'legacy_hold' || row.intent !== 'resolve_hold' || !(current.legacy_count > 1)) return current;
    const candidates = await loadLegacyGradeCandidates(db, assignment.id, current.student_id);
    current.legacyCandidates = candidates.map(candidate => candidate.sid);
    const chosen = candidates.find(candidate => candidate.sid === row.session_id);
    current.legacySelection = chosen?.sid;
    if (!chosen && row.session_id) gradeError('LEGACY_HOLD_REVIEW_REQUIRED', 409, { current: gradeCurrent(current) });
    return chosen ? { ...current, sid: chosen.sid, score: chosen.score, legacyUnassigned: chosen.assignment_id !== assignment.id } : current;
  }));
  const activeIds = JSON.stringify(planningStates.filter(row => row.sid).map(row => row.sid));
  const marksBySession = new Map();
  if (operation === 'teacher_bulk' || operation === 'teacher_grade' || operation === 'student_edit') {
    const { results } = await db.prepare(`SELECT session_id,order_no,earned_x100,score,result_status,input_role,input_actor,input_at
      FROM assessment_result_items
      WHERE session_id IN (SELECT value FROM json_each(?)) ORDER BY session_id,order_no`).bind(activeIds).all();
    for (const item of results) {
      if (!marksBySession.has(item.session_id)) marksBySession.set(item.session_id, []);
      marksBySession.get(item.session_id).push(item);
    }
  }
  const plans = [];
  const results = [];
  for (const [i, row] of ordered.entries()) {
    const current = planningStates[i];
    if (current.rubric_v !== paper.active_v || current.paper_epoch !== paper.epoch)
      gradeError('RUBRIC_CHANGED', 409, { current: visible(currents) });
    const plan = await planGrade(assignment, current, row, rowOperation(operation, row), lines, actor, mutation.at,
      marksBySession.get(current.sid) ?? []);
    if (plan) plans.push(plan);
    results.push(receiptFor(plan, current, assignment));
  }

  mutation.status = operation === 'student_submit' ? 201 : 200;
  mutation.receipt = bulk
    ? { success: true, saved: plans.length, no_change: !plans.length, results }
    : results[0];
  const { predicate, binds } = gradingGuard(assignment, paper, currents, teacher);
  const batch = [mutationStatement(db, mutation, predicate, binds)];
  if (plans.length) {
    const clearing = plans.filter(p => p.clearStudy);
    const retiring = clearing.filter(p => p.retire || p.before.state === 'legacy_hold');
    const resolving = plans.filter(p => p.projection && p.before.state === 'legacy_hold');
    const saveStudy = clearing.length && await selfStudyTableExists(env);
    const candidates = plans.flatMap(p => (p.before.legacyCandidates || []).map(sid => ({ sid, t: p.before.student_id })));
    if (candidates.length) batch.push(db.prepare(`INSERT INTO exam_grade_assert(ok)
      SELECT CASE WHEN NOT EXISTS (SELECT 1 FROM json_each(?2) x
        WHERE NOT EXISTS (SELECT 1 FROM exam_sessions s WHERE s.id=json_extract(x.value,'$.sid')
          AND s.student_id=json_extract(x.value,'$.t') AND s.grade_active IS NULL
          AND (s.assignment_id=?1 OR (COALESCE(s.assignment_id,'')='' AND EXISTS(
            SELECT 1 FROM exam_grade_case c WHERE c.a=?1 AND c.t=s.student_id AND c.sid=s.id
              AND c.owned=1 AND c.disposition IN ('review','unrestorable','restored')))))) THEN 1 ELSE 0 END`).bind(assignment.id, JSON.stringify(candidates)));
    if (saveStudy) batch.push(archiveStudyStatement(db, assignment.id, clearing));
    batch.push(...gradeHeadStatements(db, assignment.id, clearing.map(p => p.after)));
    if (retiring.length) batch.push(...retirementStatements(db, assignment.id, retiring));
    if (saveStudy) batch.push(db.prepare(`DELETE FROM student_self_study_sets
      WHERE assignment_id=? AND student_id IN (SELECT value FROM json_each(?))`)
      .bind(assignment.id, JSON.stringify(clearing.map(p => p.before.student_id))));
    if (resolving.length) batch.push(...retirementStatements(db, assignment.id, resolving));
    const projections = plans.flatMap(p => p.projection ? [p.projection] : []);
    if (projections.length) batch.push(...gradeProjectionStatements(db, assignment.id, projections));
    batch.push(...gradeHeadStatements(db, assignment.id, plans.filter(p => !p.clearStudy).map(p => p.after)));
    batch.push(gradeEventsStatement(db, assignment.id, plans, mutation, actor));
    batch.push(gradeAssertion(db, assignment.id, plans.map(p => p.after), projections));
  }
  try {
    await db.batch(batch);
  } catch (error) {
    if (bulk) await requireBulkAccess(env, teacher, assignment, ordered);
    else if (teacher) await requireGradingTeacher(env, teacher, assignment, studentId);
    const stored = await lookupGradeReceipt(db, mutation);
    if (stored) return replay(stored);
    if (!String(error.message).includes('guard_ok')) {
      if (!String(error.message).includes('ok=1')) throw error;
      let candidatesChanged = false;
      for (const current of currents.filter(row => row.legacyCandidates)) {
        const latest = await loadLegacyGradeCandidates(db, assignment.id, current.student_id);
        const ids = new Set(latest.map(row => row.sid));
        if (ids.size !== current.legacyCandidates.length || current.legacyCandidates.some(sid => !ids.has(sid))) {
          candidatesChanged = true;
          break;
        }
      }
      if (!candidatesChanged) throw error;
    }
    const fresh = await loadCurrent();
    const allowed = await db.prepare(`SELECT 1 FROM class_exam_assignments a WHERE a.id=?
      ${Object.hasOwn(assignment, 'cancelled_at') ? 'AND a.cancelled_at IS NULL' : ''}
      ${!teacher && Object.hasOwn(assignment, 'student_hidden') ? 'AND a.student_hidden=0' : ''}
      AND NOT EXISTS (SELECT value FROM json_each(?) x WHERE NOT EXISTS (
        SELECT 1 FROM class_exam_assignment_recipients r WHERE r.assignment_id=a.id AND r.student_id=x.value
        AND NOT EXISTS (SELECT 1 FROM class_exam_assignment_exclusions e WHERE e.assignment_id=a.id AND e.student_id=r.student_id)
      ))`).bind(assignment.id, JSON.stringify(ordered.map(row => row.student_id))).first();
    if (!allowed) gradeError('FORBIDDEN', 403);
    for (const [i, state] of fresh.entries()) checkExpected(state, ordered[i].expected);
    gradeError('STALE_REVISION', 409, { current: visible(fresh) });
  }
  return { status: mutation.status, body: { ...mutation.receipt, current: visible(await loadCurrent()) } };
}

export async function protectedGradeSessions(env, sessionIds) {
  if (!sessionIds.length) return false;
  const db = env.DB;
  if (!(await hasExamGradingSchema(db))) {
    // A partially applied schema can still carry managed sessions.
    if (!(await tableExists(db, 'exam_grade_paper'))) return false;
    return !!(await db.prepare(`SELECT 1 FROM exam_sessions s JOIN exam_grade_paper p ON p.a=s.assignment_id
      WHERE s.id IN (SELECT value FROM json_each(?)) LIMIT 1`).bind(JSON.stringify(sessionIds)).first());
  }
  return !!(await db.prepare(`SELECT 1 FROM exam_sessions s WHERE s.id IN (SELECT value FROM json_each(?))
    AND (s.grade_active IS NOT NULL OR EXISTS(SELECT 1 FROM exam_grade_paper p WHERE p.a=s.assignment_id)
      OR EXISTS(SELECT 1 FROM exam_grade_case c WHERE c.sid=s.id)
      OR EXISTS(SELECT 1 FROM exam_grade_unlinked u WHERE u.sid=s.id)
      OR EXISTS(SELECT 1 FROM exam_grade_head h WHERE h.sid=s.id)
      OR EXISTS(SELECT 1 FROM exam_grade_event e WHERE e.sid=s.id)
      OR EXISTS(SELECT 1 FROM exam_grade_job_row j WHERE j.old_sid=s.id OR j.new_sid=s.id)) LIMIT 1`)
    .bind(JSON.stringify(sessionIds)).first());
}

export async function protectedGradeAssignments(env, assignmentIds) {
  if (!assignmentIds.length) return false;
  const db = env.DB;
  const json = JSON.stringify(assignmentIds);
  if (await hasExamGradingSchema(db)) {
    return !!(await db.prepare(`SELECT 1 FROM json_each(?) x WHERE
      EXISTS(SELECT 1 FROM exam_grade_paper WHERE a=x.value)
      OR EXISTS(SELECT 1 FROM exam_grade_rubric WHERE a=x.value)
      OR EXISTS(SELECT 1 FROM exam_grade_head WHERE a=x.value) LIMIT 1`).bind(json).first());
  }
  for (const table of ['exam_grade_paper', 'exam_grade_rubric', 'exam_grade_head']) {
    if (await tableExists(db, table) &&
        await db.prepare(`SELECT 1 FROM ${table} WHERE a IN (SELECT value FROM json_each(?)) LIMIT 1`).bind(json).first())
      return true;
  }
  return false;
}
