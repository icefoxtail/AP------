// An append-only learning journal, not an exam score. One client-generated ID
// identifies a single action across retries. Do not overwrite earlier attempts
// on a different device, when switching views, or when a new set is registered.
import { SELF_STUDY_WHY } from './student-self-study.js';
import { hasExamGradingSchema } from './exam-grading-schema.js';
import { gradingPaper, loadGradingCurrent } from './exam-grading-store.js';
import { getAllowedClassIds } from './foundation-db.js';
import { sha256hex } from './admin-db.js';
import { normalizeSourceFileForUid } from './assessment-result-items.js';
import { guardedReviewKey, openReviewIdentity, reviewAlias, reviewIdentityKey, reviewReceipt } from './student-review-identity.js';

const TABLE = 'student_wrong_review_events';
const PAGE_SIZE = 500;
const knownUid = value => typeof value === 'string' &&
  /^(?:(?:qid_v1_)?[a-f0-9]{64}|(?:ALITE|ALIVE)-[A-Za-z0-9_-]+)$/.test(value);
const sourceUid = q => q?.questionUid || q?.source_question_uid || q?._sourceQuestionUid || q?._questionUid || q?.sourceQuestionUid;
const sourceFile = q => q?.sourceArchiveFile || q?._sourceFile || q?.source_archive_file || q?.sourceFile ||
  q?._sourceArchiveFile || q?.sourceTextbookFile;
const sourcePosition = q => q?.sourceOrdinal ?? q?._sourceQuestionOrdinal ?? q?.source_question_ordinal;
const outcomes = ['correct', 'wrong', 'unknown', 'started', 'viewed', 'completed'];
const kinds = ['original', 'direct', 'tpl', 'pt'];
const key = (s, max = 256) => typeof s === 'string' && s.length <= max && s.trim() === s && s.length > 0 &&
  !/[\u0000-\u001f<>"\u007f]/.test(s);

function cleanEvent(e) {
  if (!e || !key(e.event_id, 128) || !key(e.question_uid) || !key(e.original_uid) ||
      !Number.isSafeInteger(e.original_no) || e.original_no < 1 ||
      !outcomes.includes(e.outcome) || !kinds.includes(e.kind) ||
      (e.original_uid.startsWith('w:') && e.original_uid !== 'w:' + e.original_no) ||
      (e.kind === 'original') !== (e.question_uid === e.original_uid) ||
      (e.mode != null && !['single', 'batch'].includes(e.mode)) ||
      (e.picked != null && (!Number.isInteger(e.picked) || e.picked < 1 || e.picked > 10)) ||
      (e.reason != null && !SELF_STUDY_WHY.includes(e.reason)) ||
      (e.explanation_viewed != null && typeof e.explanation_viewed !== 'boolean') ||
      (e.round_id != null && !key(e.round_id, 128)) ||
      [e.pt, e.tpl].some(value => value != null && value !== '' && !key(value, 100)) ||
      !key(e.attempted_at, 40) || !/^\d{4}-\d\d-\d\dT/.test(e.attempted_at) ||
      !Number.isFinite(Date.parse(e.attempted_at))) return null;
  const protectedKey = e.question_uid.startsWith('guarded:');
  if (protectedKey ? !(guardedReviewKey(e.question_uid) && e.kind !== 'original' &&
      reviewAlias(e.review_alias) && reviewReceipt(e.review_receipt)) :
    (e.review_alias != null || e.review_receipt != null)) return null;
  // Only allow learning metadata. In particular never store a student token,
  // raw question, solution, or an arbitrary payload copied from a request.
  return {
    event_id: e.event_id, original_no: e.original_no, original_uid: e.original_uid,
    question_uid: e.question_uid, kind: e.kind, outcome: e.outcome,
    attempted_at: new Date(e.attempted_at).toISOString(),
    mode: e.mode ?? 'single', round_id: e.round_id ?? null, picked: e.picked ?? null,
    reason: e.reason ?? null, explanation_viewed: Boolean(e.explanation_viewed),
    pt: e.pt || null, tpl: e.tpl || null,
    ...(protectedKey ? { review_alias:e.review_alias, review_receipt:e.review_receipt } : {}),
  };
}

export function reviewEvents(input) {
  if (!Array.isArray(input) || !input.length || input.length > 50) return null;
  const events = new Map();
  for (const raw of input) {
    const e = cleanEvent(raw);
    if (!e) return null;
    if (events.has(e.event_id) && JSON.stringify(events.get(e.event_id)) !== JSON.stringify(e)) return null;
    events.set(e.event_id, e);
  }
  return [...events.values()];
}

// Only identity fields from the unsubmitted portion of the same authorized
// notebook page. A missing source must never mean "no pending exams".
export function reviewProtection(exams) {
  let complete = true;
  const rows = [];
  for (const exam of exams) {
    if ([1, '1', true].includes(exam.is_submitted) || exam.is_cancelled || exam.is_excluded || exam.is_review_only ||
        exam.is_replaced || exam.student_hidden) continue;
    const { assignment_id, is_submitted, archive_file } = exam;
    let mixed_payload_json = '';
    let payload;
    try { payload = JSON.parse(exam.mixed_payload_json || 'null'); } catch { complete = false; }
    const plain = archive_file && !archive_file.startsWith('MIXED:') && /\.js$/i.test(archive_file);
    // A whole original also has a frozen copy on some APMS versions.
    // Keep the full paper family protected, not merely its numbered items.
    if (plain && (!payload || (payload.meta?.sourceKind === 'archive2-original' &&
        normalizeSourceFileForUid(payload.meta?.sourceArchiveFile) === normalizeSourceFileForUid(archive_file)))) {
      rows.push({ assignment_id, is_submitted, archive_file, mixed_payload_json });
      continue;
    }
    if (Array.isArray(payload?.questions) && payload.questions.length) {
      if (payload.questions.length !== exam.question_count) complete = false;
      const questions = payload.questions.map(q => {
        const ref = {};
        const add = (k, value) => {
          if (typeof value === 'string' && key(value, 500)) ref[k] = value;
          if (Number.isSafeInteger(value) && value > 0) ref[k] = value;
        };
        add('questionUid', sourceUid(q));
        add('sourceArchiveFile', sourceFile(q) || payload.meta?.sourceArchiveFile);
        add('sourceOrdinal', Number(sourcePosition(q)));
        for (const field of ['generatedUid', 'sourceExamPath', 'sourceQid', 'sourceQuestionUid']) add(field, q?.[field]);
        if (!knownUid(ref.questionUid) && !(knownUid(ref.generatedUid) && /^ALI(?:VE|TE)-/.test(ref.generatedUid)) &&
            !(typeof ref.sourceArchiveFile === 'string' && /\.js$/i.test(ref.sourceArchiveFile) &&
              Number.isSafeInteger(ref.sourceOrdinal) && ref.sourceOrdinal > 0)) complete = false;
        return ref;
      });
      mixed_payload_json = JSON.stringify({ questions });
    } else complete = false;
    rows.push({ assignment_id, is_submitted, archive_file, mixed_payload_json });
  }
  return { review_protected: rows, review_protected_complete: complete };
}

// Fail closed during staged migrations. Every read and append uses the same
// predicates, indexed by the event's student / assignment / class and session.
// No data leaves the student's current submission after a withdrawal or reset.
export async function reviewScope(db) {
  const tables = (await db.prepare(`SELECT name FROM sqlite_master WHERE type='table' AND
    name IN ('student_wrong_review_events','class_exam_assignment_lifecycle_events','exam_grade_paper',
      'class_exam_assignment_exclusions','class_exam_assignment_recipients','assessment_result_items')`).all())
    .results.map(row => row.name);
  // Pre-snapshot installations have no per-recipient grant to recheck.
  // Leave their existing local self-study flow intact until they are upgraded.
  if (![TABLE, 'class_exam_assignment_recipients', 'class_exam_assignment_exclusions',
    'assessment_result_items'].every(table => tables.includes(table))) return null;
  const graded = tables.includes('exam_grade_paper');
  if (graded && !(await hasExamGradingSchema(db))) return null;
  const lifecycle = tables.includes('class_exam_assignment_lifecycle_events');
  const names = async table => (await db.prepare(`PRAGMA table_info(${table})`).all()).results.map(row => row.name);
  const [columns, items, sessions, lifecycleColumns] = await Promise.all([
    names('class_exam_assignments'), graded ? null : names('assessment_result_items'),
    graded ? null : names('exam_sessions'), lifecycle ? names('class_exam_assignment_lifecycle_events') : null,
  ]);
  if (!graded && (!items.includes('source_question_uid') || !sessions.includes('assignment_id'))) return null;
  if (lifecycle && !['operation','related_assignment_id'].every(col => lifecycleColumns.includes(col))) return null;
  // Keep pre-link OMRs only while the same session and assignment are
  // unambiguous. A reissued paper or a new linked submission supersedes them.
  const legacy = (s, a) => `NULLIF(${s}.assignment_id,'') IS NULL
      AND (NULLIF(${s}.class_id,'') IS NULL OR ${s}.class_id=${a}.class_id)
      AND TRIM(COALESCE(${s}.exam_title,''))=TRIM(COALESCE(${a}.exam_title,''))
      AND TRIM(COALESCE(${s}.exam_date,''))=TRIM(COALESCE(${a}.exam_date,''))
      AND TRIM(COALESCE(${s}.archive_file,''))=TRIM(COALESCE(${a}.archive_file,''))
      AND ${s}.question_count=${a}.question_count
      ${graded ? `AND ${s}.grade_staged=0 AND ${s}.grade_active IS NULL
        AND NOT EXISTS (SELECT 1 FROM exam_grade_case c WHERE c.sid=${s}.id AND c.owned=1)` : ''}`;
  return {
    joins: `JOIN class_exam_assignments a ON a.id=e.assignment_id AND a.class_id=e.class_id
      JOIN exam_sessions s ON s.id=e.session_id AND s.student_id=e.student_id
      ${graded ? `LEFT JOIN exam_grade_paper g ON g.a=e.assignment_id
        LEFT JOIN exam_grade_head h ON h.a=e.assignment_id AND h.t=e.student_id
        LEFT JOIN exam_grade_projection p ON p.sid=e.session_id` : ''}`,
    active: `e.original_no BETWEEN 1 AND a.question_count
      ${columns.includes('student_hidden') ? 'AND a.student_hidden=0' : ''}
      ${columns.includes('cancelled_at') ? 'AND a.cancelled_at IS NULL' : ''}
      ${lifecycle ? `AND NOT EXISTS (SELECT 1 FROM class_exam_assignment_lifecycle_events l
        WHERE l.related_assignment_id=e.assignment_id AND l.operation='REPLACEMENT_ASSIGNMENT')` : ''}
      AND EXISTS (SELECT 1 FROM class_exam_assignment_recipients r
        WHERE r.assignment_id=e.assignment_id AND r.student_id=e.student_id)
      AND NOT EXISTS (SELECT 1 FROM class_exam_assignment_exclusions x
        WHERE x.assignment_id=e.assignment_id AND x.student_id=e.student_id)
      AND EXISTS (SELECT 1 FROM wrong_answers w WHERE w.session_id=e.session_id
        AND w.student_id=e.student_id AND w.question_id=CAST(e.original_no AS TEXT))
      AND (s.assignment_id=e.assignment_id OR (${legacy('s','a')}
        AND NOT EXISTS (SELECT 1 FROM class_exam_assignment_recipients r
          JOIN class_exam_assignments a2 ON a2.id=r.assignment_id WHERE r.student_id=e.student_id
          AND a2.id<>e.assignment_id AND ${legacy('s','a2')})
        AND NOT EXISTS (SELECT 1 FROM exam_sessions s2 WHERE s2.student_id=e.student_id
          AND s2.id<>e.session_id AND ${legacy('s2','a')})))
      AND (e.round_no IS NOT NULL OR NOT EXISTS (SELECT 1 FROM exam_sessions newer
        WHERE newer.student_id=e.student_id AND newer.assignment_id=e.assignment_id AND newer.id<>e.session_id
          ${graded ? 'AND newer.grade_staged=0 AND newer.grade_active IS NULL' : ''}
          AND (NULLIF(s.assignment_id,'') IS NULL OR
            (COALESCE(newer.exam_date,''),COALESCE(newer.updated_at,''),newer.id)>
            (COALESCE(s.exam_date,''),COALESCE(s.updated_at,''),s.id))))
      ${graded ? `AND s.grade_staged=0 AND ((g.a IS NULL AND s.grade_active IS NULL AND e.round_no IS NULL)
        OR (g.mode='actual100' AND s.grade_active=1 AND g.active_v=p.v AND h.state='submitted'
          AND h.sid=e.session_id AND h.round_no=e.round_no AND p.round_no=e.round_no
          AND p.a=e.assignment_id AND p.t=e.student_id AND p.input_hash=e.input_hash))` : 'AND e.round_no IS NULL'}`,
  };
}

const failure = (code, status) => ({ ok: false, success: false, code, status });

// Do not trust a client-supplied source key over the issued identity. Some old
// plain exams only have an ordinal; that fallback is scoped to this assignment.
async function bindSources(db, assignment, studentId, sid, events) {
  const wrongs = (await db.prepare(`SELECT w.question_id, i.source_question_uid
    FROM wrong_answers w LEFT JOIN assessment_result_items i ON i.session_id=w.session_id
      AND i.order_no=CAST(w.question_id AS INTEGER) AND (i.student_id=w.student_id OR i.student_id IS NULL)
    WHERE w.session_id=? AND w.student_id=?`).bind(sid, studentId).all()).results;
  const byNo = new Map(wrongs.map(w => [Number(w.question_id), w.source_question_uid]));
  let payload;
  try { payload = JSON.parse(assignment.mixed_payload_json || 'null'); } catch { return null; }
  const canonical = new Map();
  for (const e of events) {
    const n = e.original_no;
    if (!byNo.has(n) || n > assignment.question_count) return null;
    const q = payload?.questions?.[n - 1];
    let uid = canonical.get(n) || byNo.get(n) || sourceUid(q);
    if (!key(uid)) {
      uid = null;
      const file = normalizeSourceFileForUid(sourceFile(q) || payload?.meta?.sourceArchiveFile || assignment.archive_file);
      const ordinal = Number(sourcePosition(q) ?? (!q || payload?.meta?.sourceKind === 'archive2-original' ? n : 0));
      if (file && !file.startsWith('MIXED:') && /\.js$/i.test(file) && Number.isSafeInteger(ordinal) && ordinal > 0)
        uid = 'qid_v1_' + await sha256hex(file + '#' + ordinal);
    }
    if (e.original_uid !== 'w:' + n && e.original_uid !== uid) return null;
    const bound = uid || e.original_uid;
    if (e.kind !== 'original' && e.question_uid === bound) return null;
    canonical.set(n, bound);
  }
  return events.map(e => ({ ...e, source_uid: canonical.get(e.original_no) }));
}

export async function appendReview(env, scope, assignment, studentId, body, events, resolveLegacy) {
  const db = env.DB;
  const grade = body.grade_scope;
  const sid = body.session_id || grade?.session_id;
  if (!key(sid)) return failure('REVIEW_SESSION_REQUIRED', 400);
  const paper = await gradingPaper(env, assignment);
  if (paper) {
    if (paper.schemaRequired) return failure('GRADE_SCHEMA_REQUIRED', 503);
    if (paper.mode !== 'actual100') return failure('REVIEW_NOT_ACTIVE', 409);
    if (!Number.isInteger(grade?.round_no) || !key(grade.input_hash) || !key(grade.session_id))
      return failure('GRADE_CLIENT_UPGRADE_REQUIRED', 428);
    const current = await loadGradingCurrent(db, assignment.id, studentId);
    if (current?.round_no !== grade.round_no) return failure('STALE_ROUND', 409);
    if (current.state !== 'submitted' || current.sid !== grade.session_id || current.sid !== sid ||
        current.input_hash !== grade.input_hash) return failure('STALE_REVISION', 409);
  } else {
    if (grade != null) return failure('STALE_REVISION', 409);
    const submitted = await db.prepare(`SELECT id FROM exam_sessions
      WHERE student_id=? AND assignment_id=? ORDER BY exam_date DESC, updated_at DESC, id DESC LIMIT 1`)
      .bind(studentId, assignment.id).first();
    // The existing notebook resolves only unambiguous pre-link sessions.
    if (submitted ? submitted.id !== sid : (await resolveLegacy())?.session_id !== sid)
      return failure('STALE_REVISION', 409);
  }
  const bound = await bindSources(db, assignment, studentId, sid, events);
  if (!bound) return failure('INVALID_REVIEW_SOURCE', 422);

  // Decrypt only when a guarded event needs to be written. The authenticated
  // UID goes into the existing private practice index, not the public body.
  // Replays after expiry/rotation require an exact existing, still-owned row;
  // neither such a replay nor an opaque alias alone can create an event.
  const guarded = bound.some(e => guardedReviewKey(e.question_uid));
  let refused = null;
  const identityKey = guarded ? await reviewIdentityKey(env) : null;
  const canonical = await Promise.all(bound.map(async e => {
    if (!guardedReviewKey(e.question_uid)) return e;
    const { review_receipt, ...event } = e;
    const scope = { studentId,assignmentId:assignment.id,sessionId:sid,roundNo:grade?.round_no,inputHash:grade?.input_hash,
      originalNo:e.original_no,kind:e.kind };
    const identity = await openReviewIdentity(identityKey,scope,e.question_uid,e.review_alias,review_receipt);
    const verified = identity && !identity.expired && identity.uid !== e.source_uid;
    if (!verified) refused = identity?.expired ? 'REVIEW_PROOF_EXPIRED' : refused || 'REVIEW_PROOF_INVALID';
    return { ...event, private_review_uid:verified ? identity.uid : null,
      private_review_expiry:verified ? identity.expiry : null };
  }));

  // A single atomic INSERT makes the authorization and wrong-number check at
  // write time. Any conflicting retry rejects the *whole* batch. A byte-equal
  // retry returns the same receipt without modifying any attempt or timestamp.
  // Index an original by its issued UID, not the client's assignment-local
  // w:n placeholder. Keep the body unchanged for retries from older devices.
  const result = await db.prepare(`WITH incoming AS MATERIALIZED (
      SELECT ? AS student_id, ? AS assignment_id, ? AS session_id, ? AS class_id, ? AS round_no, ? AS input_hash,
        json_extract(value,'$.original_no') AS original_no, json_extract(value,'$.source_uid') AS source_uid,
        CASE WHEN json_extract(value,'$.kind')='original' THEN json_extract(value,'$.source_uid')
          ELSE COALESCE(CASE WHEN julianday('now') < julianday(json_extract(value,'$.private_review_expiry') / 1000.0,'unixepoch')
            THEN json_extract(value,'$.private_review_uid') END,json_extract(value,'$.question_uid')) END AS question_uid,
        json_extract(value,'$.event_id') AS event_id,
        CASE WHEN julianday(json_extract(value,'$.attempted_at')) > julianday('now','+5 minutes')
          THEN strftime('%Y-%m-%dT%H:%M:%fZ','now') ELSE json_extract(value,'$.attempted_at') END AS attempted_at,
        json_extract(value,'$.outcome') AS outcome,
        json_extract(value,'$.kind') AS kind,
        CASE WHEN json_type(value,'$.private_review_uid') IS NULL THEN value
          ELSE json_remove(value,'$.private_review_uid','$.private_review_expiry') END AS body FROM json_each(?)
    ), allowed AS MATERIALIZED (
      SELECT e.* FROM incoming e ${scope.joins} WHERE ${scope.active}
        ${guarded ? `AND (json_type(e.body,'$.review_alias') IS NULL OR (
          a.source_type IN ('archive','mixed') AND s.assignment_id=e.assignment_id
          AND EXISTS(SELECT 1 FROM class_students c JOIN students st ON st.id=c.student_id
            WHERE st.status IN ('재원','active') AND c.class_id=e.class_id AND c.student_id=e.student_id)
          AND (e.question_uid NOT GLOB 'guarded:*' OR EXISTS (
            SELECT 1 FROM ${TABLE} same WHERE same.student_id=e.student_id AND same.assignment_id=e.assignment_id
              AND same.session_id=e.session_id AND same.class_id=e.class_id AND same.event_id=e.event_id
              AND same.round_no IS e.round_no AND same.input_hash IS e.input_hash AND same.body=e.body
              AND same.question_uid GLOB 'qid_v1_*'
          ))))` : ''}
        AND NOT EXISTS (SELECT 1 FROM ${TABLE} old WHERE old.student_id=e.student_id AND old.assignment_id=e.assignment_id
          AND old.event_id=e.event_id AND (old.body<>e.body OR old.session_id<>e.session_id
            OR old.round_no IS NOT e.round_no OR old.input_hash IS NOT e.input_hash))
    )
    INSERT INTO ${TABLE} (student_id,assignment_id,session_id,class_id,round_no,input_hash,
      original_no,source_uid,question_uid,event_id,attempted_at,outcome,kind,body)
    SELECT * FROM allowed WHERE (SELECT COUNT(*) FROM allowed)=?
    ON CONFLICT(student_id,assignment_id,event_id) DO UPDATE SET event_id=excluded.event_id
    RETURNING event_id`).bind(studentId, assignment.id, sid, assignment.class_id, grade?.round_no ?? null,
      grade?.input_hash ?? null, JSON.stringify(canonical), bound.length).all();
  if (result.results.length !== bound.length) return failure(refused || 'REVIEW_CONFLICT', 409);
  return { ok: true, success: true, event_ids: bound.map(e => e.event_id) };
}

export async function listReviewEvents(db, scope, studentId, assignmentId, cursor) {
  const rows = (await db.prepare(`SELECT e.seq, e.assignment_id,e.session_id,e.round_no,e.input_hash,e.body,e.attempted_at
    FROM ${TABLE} e ${scope.joins}
    WHERE e.student_id=? AND e.seq>? ${assignmentId ? 'AND e.assignment_id=?' : ''} AND ${scope.active}
    ORDER BY e.seq LIMIT ${PAGE_SIZE + 1}`).bind(studentId, cursor, ...(assignmentId ? [assignmentId] : [])).all()).results;
  const events = rows.slice(0, PAGE_SIZE).map(row => {
    const e = JSON.parse(row.body);
    return {
      ...e, original_uid: e.source_uid, question_uid: e.kind === 'original' ? e.source_uid : e.question_uid,
      attempted_at: row.attempted_at, assignment_id: row.assignment_id, session_id: row.session_id,
      grade_scope: row.round_no == null ? null : {
        session_id: row.session_id, round_no: row.round_no, input_hash: row.input_hash,
      },
    };
  });
  return { ok: true, success: true, events, next_cursor: rows.length > PAGE_SIZE ? rows[PAGE_SIZE - 1].seq : null };
}

const attempt = "('correct','wrong','unknown')";

// Authorized existing teacher routes only. A missing migration / unavailable
// query has a separate flag; neither it nor a view alone is a wrong attempt.
export async function teacherReview(env, teacher, { studentId, classId, assignmentId, counts = false }) {
  try {
    const db = env.DB;
    const scope = await reviewScope(db);
    if (!scope) return { available: false, rows: [] };
    const filters = [], args = [];
    if (studentId) {
      filters.push('e.student_id=?');
      args.push(studentId);
      const allowed = await getAllowedClassIds(env, teacher);
      if (allowed) {
        filters.push('e.class_id IN (SELECT value FROM json_each(?))');
        args.push(JSON.stringify(allowed));
      }
    } else if (classId) {
      filters.push('e.class_id=?');
      args.push(classId);
      if (assignmentId) {
        filters.push('e.assignment_id=?');
        args.push(assignmentId);
      }
      if (teacher?.role !== 'admin') {
        filters.push(`EXISTS (SELECT 1 FROM class_students cs JOIN teacher_classes tc ON tc.class_id=cs.class_id
          WHERE cs.student_id=e.student_id AND tc.teacher_id=?)`);
        args.push(teacher.id);
      }
    } else return { available: false, rows: [] };
    const from = `FROM ${TABLE} e ${scope.joins} WHERE ${filters.join(' AND ')} AND ${scope.active}`;
    if (counts) {
      const rows = (await db.prepare(`SELECT e.assignment_id, COUNT(DISTINCT e.student_id) AS students
        ${from} AND e.outcome IN ${attempt} GROUP BY e.assignment_id`).bind(...args).all()).results;
      return { available: true, rows };
    }
    // "New" = the first recorded attempt on that exercise, not a subsequent
    // retry or merely opening it. Self-reported results never change OMR marks.
    const rows = (await db.prepare(`WITH journal AS (
        SELECT e.student_id,e.assignment_id,e.session_id,e.original_no,e.source_uid,e.kind,e.outcome,e.attempted_at,e.seq,
          json_extract(e.body,'$.pt') AS pt,json_extract(e.body,'$.tpl') AS tpl,
          json_extract(e.body,'$.reason') AS reason,json_extract(e.body,'$.explanation_viewed') AS viewed,
          e.outcome IN ${attempt} AS tried,
          e.kind<>'original' AND e.outcome IN ${attempt} AND NOT EXISTS (
            SELECT 1 FROM ${TABLE} prior WHERE prior.student_id=e.student_id AND prior.question_uid=e.question_uid
              AND prior.outcome IN ${attempt} AND (prior.attempted_at,prior.seq)<(e.attempted_at,e.seq)
          ) AND NOT EXISTS (
            SELECT 1 FROM ${TABLE} legacy WHERE legacy.student_id=e.student_id AND legacy.question_uid GLOB 'w:*'
              AND legacy.kind='original' AND legacy.source_uid=e.question_uid AND legacy.outcome IN ${attempt}
              AND (legacy.attempted_at,legacy.seq)<(e.attempted_at,e.seq)
          ) AS fresh
        ${from}
      ), ranked AS (
        SELECT *, ROW_NUMBER() OVER (PARTITION BY student_id,assignment_id,session_id,original_no
          ORDER BY tried DESC,attempted_at DESC,seq DESC) AS rn,
          ROW_NUMBER() OVER (PARTITION BY student_id,assignment_id,session_id,original_no
          ORDER BY (reason IS NOT NULL OR (outcome='viewed' AND viewed=0)) DESC,
              attempted_at DESC,seq DESC) AS why_rn,
          ROW_NUMBER() OVER (PARTITION BY student_id,assignment_id,session_id,original_no
          ORDER BY pt IS NULL AND tpl IS NULL,attempted_at DESC,seq DESC) AS type_rn
        FROM journal
      )
      SELECT student_id,assignment_id,session_id,original_no,MAX(CASE WHEN rn=1 THEN source_uid END) AS original_uid,
        SUM(kind='original' AND tried) AS original_attempts, SUM(kind='original' AND outcome='correct') AS original_correct,
        SUM(kind<>'original' AND tried) AS practice_attempts, SUM(kind<>'original' AND outcome='correct') AS practice_correct,
        SUM(kind='direct' AND tried) AS direct_attempts, SUM(kind='direct' AND outcome='correct') AS direct_correct,
        SUM(kind='tpl' AND tried) AS tpl_attempts, SUM(kind='tpl' AND outcome='correct') AS tpl_correct,
        SUM(kind='pt' AND tried) AS pt_attempts, SUM(kind='pt' AND outcome='correct') AS pt_correct,
        SUM(fresh) AS fresh_attempts,SUM(fresh AND outcome='correct') AS fresh_correct,
        SUM(kind='original' AND outcome='unknown') AS original_unknown,
        SUM(fresh AND outcome='unknown') AS fresh_unknown,
        SUM(outcome='unknown') AS unknown_count,SUM(outcome='wrong') AS wrong_count,MAX(viewed) AS explanation_viewed,
        MAX(CASE WHEN type_rn=1 THEN pt END) AS pt,MAX(CASE WHEN type_rn=1 THEN tpl END) AS tpl,
        MAX(CASE WHEN rn=1 THEN attempted_at END) AS last_attempted_at,
        MAX(CASE WHEN rn=1 THEN outcome END) AS last_outcome,MAX(CASE WHEN why_rn=1 THEN reason END) AS last_reason
      FROM ranked GROUP BY student_id,assignment_id,session_id,original_no HAVING SUM(tried)>0
      ORDER BY last_attempted_at DESC,student_id,assignment_id,original_no`).bind(...args).all()).results;
    return { available: true, rows: rows.map(row => ({
      ...row, result_source: 'student_practice', repeat_wrong: row.wrong_count >= 2, explanation_viewed: Boolean(row.explanation_viewed),
    })) };
  } catch {
    // An optional journal must not prevent loading a student's exams or clinic.
    return { available: false, rows: [] };
  }
}
