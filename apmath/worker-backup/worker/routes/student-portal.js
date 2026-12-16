import {
  ANSWER_POLICY_TABLE, isRestrictedAnswerAssignment, loadAssignmentAnswerPolicies,
  releasedAssignmentPayload, studentAssignmentPayload,
} from '../helpers/assignment-answer-policy.js';
import { loadGradingOutput } from '../helpers/exam-grading-rubric.js';
import { sha256hex } from '../helpers/admin-db.js';
import { jsonResponse } from '../helpers/response.js';
import { createAssignmentPdfDownloadResponse } from './exam-pdf.js';
import {
  canAccessClass,
  canAccessStudent,
  getAllowedClassIds,
  isStaffUser,
} from '../helpers/foundation-db.js';
import {
  listWrongClinicPacketsForStudent,
  saveWrongClinicReviewWrongsForStudent,
  submitWrongClinicPacketForStudent
} from './wrong-clinics.js';
import { saveAssessmentResultItems } from '../helpers/assessment-result-items.js';
import { buildStudentClinicLineage, unavailableClinicLineage } from '../helpers/clinic-provenance.js';
import { loadStudentLearningHistory } from '../helpers/student-learning-history.js';
import { handleQuestionQuality, qualityConfigured } from '../helpers/question-quality.js';
import { handleFigureReportPost, handleFigureReportsGet } from '../helpers/figure-reports.js';
import { gradeCurrent, gradeError, gradingGuard, gradingPaper, gradingResponse, loadGradingCurrent,
  loadGradingItems, writeGrades } from '../helpers/exam-grading-store.js';
import { examReadTables } from '../helpers/exam-grading-schema.js';
import { guardedReviewMode, studentRecommendations } from '../helpers/student-recommendations.js';
import { appendReview, listReviewEvents, reviewEvents, reviewProtection, reviewScope } from '../helpers/student-wrong-review.js';

import {
  SELF_STUDY_KINDS,
  SELF_STUDY_MAX_BODY_BYTES,
  listSelfStudySetsForStudent,
  normalizeSelfStudyItems,
  selfStudyTableExists,
  selfStudyUnavailableBody,
  upsertSelfStudySet,
} from '../helpers/student-self-study.js';

const columnCacheByEnv = new WeakMap();
const STUDENT_EXAM_LIST_LIMIT = 150;

// Assignment visibility can change between reads. Never leave a previous
// student's paper (including an explicitly released answer key) in HTTP cache.
function studentExamResponse(data, status = 200) {
  const response = jsonResponse(data, status);
  response.headers.set('Cache-Control', 'private, no-store');
  return response;
}

function answerReleaseRequired() {
  return studentExamResponse({
    ok: false, success: false, code: 'ANSWER_RELEASE_REQUIRED',
    message: '선생님이 정답·해설을 공개하면 채점할 수 있어요.',
  }, 409);
}

async function studentReleaseSnapshot(env, row, studentId) {
  const raw = await releasedAssignmentPayload(env, row.id || row.assignment_id, studentId);
  return studentAssignmentPayload(row, raw, true);
}

function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

function pickStudentPortalToken(url, request) {
  return String(
    url.searchParams.get('token') ||
    request.headers.get('X-Student-Token') ||
    ''
  ).trim();
}

async function buildStudentPortalToken(studentId, studentPin) {
  return sha256hex(`${studentId}:${studentPin || ''}:student-portal:v1`);
}

async function verifyStudentPortalSession(env, studentId, studentToken, options = {}) {
  if (!studentId || !studentToken) {
    return { error: jsonResponse({ success: false, message: '학생 로그인이 필요합니다.' }, 401) };
  }

  const student = await env.DB.prepare(`
    SELECT id, name, grade, school_name, student_pin, status
    FROM students
    WHERE id = ?
  `).bind(studentId).first();

  if (!student || !['?ъ썝', '재원', 'active'].includes(String(student.status || ''))) {
    return { error: jsonResponse({ success: false, message: '학생 정보를 확인할 수 없습니다.' }, 404) };
  }
  if (options.requireRewonStudent && student.status !== '재원') {
    return { error: jsonResponse({ success: false, message: '학생 정보를 확인할 수 없습니다.' }, 404) };
  }

  const expectedToken = await buildStudentPortalToken(student.id, student.student_pin);
  if (studentToken !== expectedToken) {
    await sleep(800);
    return { error: jsonResponse({ success: false, message: '학생 로그인이 만료되었습니다.' }, 401) };
  }

  return { student };
}

async function verifyStudentPortalReadAccess(env, teacher, studentId, studentToken, options = {}) {
  if (teacher) {
    if (!isStaffUser(teacher) || !(await canAccessStudent(teacher, studentId, env))) {
      return { error: jsonResponse({ success: false, message: '이 학생을 확인할 권한이 없습니다.' }, 403) };
    }

    const student = await env.DB.prepare(`
      SELECT id, name, grade, school_name, student_pin, status
      FROM students
      WHERE id = ?
    `).bind(studentId).first();
    if (!student || !['재원', 'active'].includes(String(student.status || ''))) {
      return { error: jsonResponse({ success: false, message: '학생 정보를 확인할 수 없습니다.' }, 404) };
    }
    return { student, accessMode: 'teacher_preview', readOnly: true };
  }

  const verified = await verifyStudentPortalSession(env, studentId, studentToken, options);
  if (verified.error) return verified;
  return { ...verified, accessMode: 'student', readOnly: false };
}

async function verifyTeacherPreviewAssignmentClassAccess(env, teacher, accessMode, assignmentId) {
  if (accessMode !== 'teacher_preview' || !assignmentId) return null;
  const assignment = await env.DB.prepare(
    'SELECT class_id FROM class_exam_assignments WHERE id = ? LIMIT 1',
  ).bind(assignmentId).first();
  if (!assignment) {
    return { error: jsonResponse({ success: false, message: '시험지를 확인할 권한이 없습니다.' }, 404) };
  }
  if (!(await canAccessClass(teacher, String(assignment.class_id || ''), env))) {
    return { error: jsonResponse({ success: false, message: '해당 반의 시험지를 확인할 권한이 없습니다.' }, 403) };
  }
  return null;
}

async function teacherPreviewAllowedClassIds(env, teacher, accessMode) {
  if (accessMode !== 'teacher_preview') return null;
  return await getAllowedClassIds(env, teacher);
}

// The assignment row only when it is this student's own: a recipient (or class
// member before the recipient snapshot existed), not excluded, not cancelled.
// Shared by omr-submit and self-study so both accept exactly the same papers.
async function studentOwnAssignmentQuery(env, studentId, assignmentId) {
  const hasExclusions = await hasClassExamAssignmentExclusions(env);
  const recipientSnapshotExists = await hasClassExamAssignmentRecipients(env);
  const cancellationFilter = await hasClassExamAssignmentCancellationAt(env)
    ? 'AND cea.cancelled_at IS NULL'
    : '';
  const hasVisibility = (await getTableColumnSet(env, 'class_exam_assignments')).has('student_hidden');
  const exclusionFilter = hasExclusions
    ? `AND NOT EXISTS (
        SELECT 1
        FROM class_exam_assignment_exclusions ex
        WHERE ex.assignment_id = cea.id
          AND ex.student_id = ?
      )`
    : '';
  const sql = `
    SELECT cea.*, c.name AS class_name
    FROM class_exam_assignments cea
    ${recipientSnapshotExists
      ? 'JOIN class_exam_assignment_recipients ar ON ar.assignment_id = cea.id AND ar.student_id = ?'
      : 'JOIN class_students cs ON cs.class_id = cea.class_id AND cs.student_id = ?'}
    LEFT JOIN classes c ON c.id = cea.class_id
    WHERE cea.id = ?
      ${exclusionFilter}
      ${cancellationFilter}
      ${hasVisibility ? 'AND cea.student_hidden=0' : ''}
    LIMIT 1
  `;
  const binds = hasExclusions ? [studentId, assignmentId, studentId] : [studentId, assignmentId];
  return { sql, binds, recipientSnapshotExists };
}

async function findStudentOwnAssignment(env, studentId, assignmentId) {
  const { sql, binds } = await studentOwnAssignmentQuery(env, studentId, assignmentId);
  return env.DB.prepare(sql).bind(...binds).first();
}

async function getTableColumnSet(env, tableName) {
  let cache = columnCacheByEnv.get(env);
  if (!cache) {
    cache = {};
    columnCacheByEnv.set(env, cache);
  }
  if (cache[tableName]) return cache[tableName];
  if (!/^[a-zA-Z0-9_]+$/.test(tableName)) return new Set();
  try {
    const res = await env.DB.prepare(`PRAGMA table_info(${tableName})`).all();
    const set = new Set((res.results || []).map(row => row.name).filter(Boolean));
    cache[tableName] = set;
    return set;
  } catch (e) {
    console.warn('[student-portal] column check failed:', tableName, e);
    return new Set();
  }
}

async function hasClassExamAssignmentExclusions(env) {
  const columns = await getTableColumnSet(env, 'class_exam_assignment_exclusions');
  return columns.has('assignment_id') && columns.has('student_id');
}

async function hasClassExamAssignmentRecipients(env) {
  const columns = await getTableColumnSet(env, 'class_exam_assignment_recipients');
  return columns.has('assignment_id') && columns.has('student_id');
}

async function hasClassExamAssignmentCancellationAt(env) {
  return (await getTableColumnSet(env, 'class_exam_assignments')).has('cancelled_at');
}

function normalizeWrongIds(values, questionCount) {
  const source = Array.isArray(values)
    ? values
    : (typeof values === 'string' ? values.split(/[\s,]+/) : []);
  return Array.from(new Set(source
    .map(v => String(v).trim())
    .filter(v => /^\d+$/.test(v))
    .map(v => parseInt(v, 10))
    .filter(v => v >= 1 && v <= questionCount)))
    .sort((a, b) => a - b);
}

// Count candidates across the student's assignments before filtering a page.
function legacyOmrCandidates(examTables, recipientSnapshotExists) {
  const recipients = recipientSnapshotExists
    ? 'JOIN class_exam_assignment_recipients r ON r.student_id = s.student_id JOIN class_exam_assignments a ON a.id = r.assignment_id'
    : 'JOIN class_students r ON r.student_id = s.student_id JOIN class_exam_assignments a ON a.class_id = r.class_id';
  return `
    SELECT s.id AS session_id, a.id AS assignment_id
    FROM exam_sessions s
    ${recipients}
    WHERE s.student_id = ? AND NULLIF(s.assignment_id, '') IS NULL
      AND (NULLIF(s.class_id, '') IS NULL OR s.class_id = a.class_id)
      AND TRIM(COALESCE(s.exam_title, '')) = TRIM(COALESCE(a.exam_title, ''))
      AND TRIM(COALESCE(s.exam_date, '')) = TRIM(COALESCE(a.exam_date, ''))
      AND TRIM(COALESCE(s.archive_file, '')) = TRIM(COALESCE(a.archive_file, ''))
      AND COALESCE(s.question_count, 0) = COALESCE(a.question_count, 0)
      ${examTables.ready ? `AND s.grade_staged = 0 AND s.grade_active IS NULL
        AND NOT EXISTS (SELECT 1 FROM exam_grade_case c WHERE c.sid = s.id AND c.owned = 1)` : ''}`;
}

function buildAssignmentDedupeKey(row = {}) {
  const assignmentId = String(row.id || row.assignment_id || '').trim();
  if (assignmentId) return `ASSIGNMENT|${assignmentId}`;
  const classId = String(row.class_id || '').trim();
  const examDate = String(row.exam_date || '').trim();
  const archiveFile = String(row.archive_file || '').trim();
  if (archiveFile) return [classId, examDate, archiveFile].join('|');
  return [
    classId,
    examDate,
    String(row.exam_title || '').trim().replace(/\s+/g, ' '),
    String(Number(row.question_count || 0) || '')
  ].join('|');
}

function dedupeClassExamAssignments(rows = [], sessionByAssignment = new Map()) {
  const byExam = new Map();
  rows.forEach(row => {
    const key = buildAssignmentDedupeKey(row);
    if (!key || !key.replace(/\|/g, '')) return;
    if (!byExam.has(key)) {
      byExam.set(key, row);
      return;
    }
    const current = byExam.get(key);
    const rowHasSession = sessionByAssignment.has(String(row.id || ''));
    const currentHasSession = sessionByAssignment.has(String(current?.id || ''));
    if (rowHasSession && !currentHasSession) byExam.set(key, row);
  });
  return Array.from(byExam.values());
}

async function loadStudentClassExamAssignments(env, studentId, limit = 100, assignmentId = '', allowedClassIds = null, notebookOffset = null, studentNotebook = false) {
  const exactAssignmentId = String(assignmentId || '').trim();
  const examTables = await examReadTables(env.DB);
  const gradingReady = examTables.ready;
  const classScope = Array.isArray(allowedClassIds)
    ? [...new Set(allowedClassIds.map(value => String(value || '')).filter(Boolean))]
    : null;
  const classScopeSql = classScope === null
    ? ''
    : classScope.length
      ? `AND cea.class_id IN (${classScope.map(() => '?').join(',')})`
      : 'AND 1=0';
  const notebook = notebookOffset !== null && !exactAssignmentId;
  const hasVisibility = (await getTableColumnSet(env, 'class_exam_assignments')).has('student_hidden');
  const safeLimit = Math.max(1, Math.min(200, parseInt(limit, 10) || 100));
  const selectedLimit = notebook ? safeLimit + 1 : safeLimit;
  const recipientSnapshotExists = await hasClassExamAssignmentRecipients(env);
  const cancellationColumnExists = await hasClassExamAssignmentCancellationAt(env);
  const exclusionsExist = await hasClassExamAssignmentExclusions(env);
  const lifecycleColumns = await getTableColumnSet(env, 'class_exam_assignment_lifecycle_events');
  const replacementAssignmentExpr = lifecycleColumns.has('assignment_id') &&
    lifecycleColumns.has('related_assignment_id') && lifecycleColumns.has('operation') &&
    lifecycleColumns.has('occurred_at') && lifecycleColumns.has('event_id')
    ? `(SELECT le.assignment_id FROM class_exam_assignment_lifecycle_events le
        WHERE le.related_assignment_id = cea.id AND le.operation = 'REPLACEMENT_ASSIGNMENT'
        ORDER BY le.occurred_at DESC, le.event_id DESC LIMIT 1)`
    : 'NULL';
  const cancelledExpr = cancellationColumnExists
    ? 'CASE WHEN cea.cancelled_at IS NOT NULL THEN 1 ELSE 0 END'
    : '0';
  const excludedExpr = exclusionsExist
    ? `CASE WHEN EXISTS (
        SELECT 1
        FROM class_exam_assignment_exclusions ex
        WHERE ex.assignment_id = cea.id
          AND ex.student_id = ?
      ) THEN 1 ELSE 0 END`
    : '0';
  const assignmentBinds = [
    studentId, studentId,
    ...(exclusionsExist ? [studentId] : []),
    ...(gradingReady ? [studentId] : []),
    studentId,
    ...(exactAssignmentId ? [exactAssignmentId] : []),
    ...(classScope || []),
    ...(exactAssignmentId ? [] : [selectedLimit]),
    ...(notebook ? [notebookOffset] : [])
  ];
  // exam_sessions has no wrong_ids column: the wrong numbers live in wrong_answers (one row per wrong position, written by omr-submit).
  // One read-only join for this student's sessions (both ids must be the student), never one query per exam. A failed read is
  // reported as "unknown" (wrong_ids: null) instead of "no wrong answers".
  const wrongRowsPromise = env.DB.prepare(`
    SELECT wa.session_id AS session_id, wa.question_id AS question_id
    FROM ${examTables.wrongs} wa
    JOIN ${examTables.sessions} es ON es.id = wa.session_id AND es.student_id = wa.student_id
    WHERE es.student_id = ?
      AND wa.student_id = ?
      ${exactAssignmentId ? `AND (es.${examTables.assignment} = ? OR NULLIF(es.${examTables.assignment}, '') IS NULL)` : ''}
  `).bind(...(exactAssignmentId ? [studentId, studentId, exactAssignmentId] : [studentId, studentId])).all()
    .then(result => result.results || [], () => null);
  const [assignments, sessions, wrongRows] = await Promise.all([
    env.DB.prepare(`
      -- Resolve session ownership once per student, before joining each assignment.
      WITH live_assignments AS MATERIALIZED (
        SELECT DISTINCT owned.${examTables.assignment} AS assignment_id
        FROM ${examTables.sessions} owned
        WHERE owned.student_id = ?
      ), historical_assignments AS MATERIALIZED (
        SELECT DISTINCT ${examTables.historyAssignment('owned')} AS assignment_id
        FROM ${examTables.history} owned
        WHERE owned.student_id = ?
      ), scoped_assignments AS (
        SELECT
          cea.*,
          c.name AS class_name,
          ${gradingReady ? 'gp.mode' : 'NULL'} AS grading_mode,
          ${gradingReady ? `gp.active_v AS active_rubric_v, gp.epoch AS paper_epoch,
            gh.sid AS head_sid, COALESCE(gh.round_no, 1) AS round_no,
            COALESCE(gh.revision, 0) AS revision, COALESCE(gh.edits_used, 0) AS edits_used,
            gh.state AS grade_state, gh.locked_at, gh.confirmed_at, gh.legacy_edit_unknown,` : ''}
          ${cancelledExpr} AS is_cancelled,
          ${excludedExpr} AS is_excluded,
          ${hasVisibility ? 'cea.student_hidden' : '0'} AS is_student_hidden,
          live.assignment_id IS NOT NULL AS has_live_session,
          history.assignment_id IS NOT NULL AS has_historical_session,
          ${replacementAssignmentExpr} AS replaced_by_assignment_id
        FROM class_exam_assignments cea
        ${recipientSnapshotExists
          ? 'JOIN class_exam_assignment_recipients ar ON ar.assignment_id = cea.id'
          : 'JOIN class_students cs ON cs.class_id = cea.class_id'}
        LEFT JOIN classes c ON c.id = cea.class_id
        LEFT JOIN live_assignments live ON live.assignment_id = cea.id
        LEFT JOIN historical_assignments history ON history.assignment_id = cea.id
        ${gradingReady ? `LEFT JOIN exam_grade_paper gp ON gp.a=cea.id
          LEFT JOIN exam_grade_head gh ON gh.a=gp.a AND gh.t=?` : ''}
        WHERE ${recipientSnapshotExists ? 'ar.student_id' : 'cs.student_id'} = ?
          ${exactAssignmentId ? 'AND cea.id = ?' : ''}
          ${classScopeSql}
      ), visible_assignments AS (
        SELECT *,
          CASE WHEN (is_cancelled = 1 OR is_excluded = 1 OR is_student_hidden = 1)
                     AND (has_historical_session = 1 OR has_live_session = 1)
            THEN 1 ELSE 0 END AS is_review_only
        FROM scoped_assignments
        WHERE (is_cancelled = 0 AND is_excluded = 0 AND is_student_hidden = 0)
          OR ((has_historical_session = 1 OR has_live_session = 1)
            ${exactAssignmentId || notebook ? '' : 'AND is_student_hidden = 0'})
      )
      SELECT *
      FROM visible_assignments
      ORDER BY exam_date DESC, updated_at DESC, created_at DESC${notebook ? ', id DESC' : ''}
      ${exactAssignmentId ? 'LIMIT 1' : notebook ? 'LIMIT ? OFFSET ?' : 'LIMIT ?'}
    `).bind(...assignmentBinds).all(),
    env.DB.prepare(`
      SELECT *
      FROM ${examTables.sessions}
      WHERE student_id = ?
        ${exactAssignmentId ? `AND (${examTables.assignment} = ? OR NULLIF(${examTables.assignment}, '') IS NULL)` : ''}
      ORDER BY exam_date DESC, updated_at DESC, id DESC
    `).bind(...(exactAssignmentId ? [studentId, exactAssignmentId] : [studentId])).all(),
    wrongRowsPromise
  ]);
  const wrongBySession = new Map();
  (wrongRows || []).forEach(row => {
    const key = String(row.session_id || '');
    if (!wrongBySession.has(key)) wrongBySession.set(key, []);
    wrongBySession.get(key).push(row.question_id);
  });

  const sessionByAssignment = new Map();
  const unlinkedSessions = new Map();
  const assignmentRows = assignments.results || [];
  const scopedAssignmentRows = notebook ? assignmentRows.slice(0, safeLimit) : assignmentRows;
  for (const row of sessions.results || []) {
    const linked = row.grade_assignment_id || row.assignment_id;
    if (linked) {
      if (!sessionByAssignment.has(String(linked))) sessionByAssignment.set(String(linked), row);
    } else if (classScope === null || classScope.includes(String(row.class_id || ''))) {
      unlinkedSessions.set(row.id, row);
    }
  }
  const legacyByAssignment = new Map();
  const ambiguousLegacyAssignments = new Set();
  const legacyAssignmentIds = scopedAssignmentRows.filter(row => !isRestrictedAnswerAssignment(row) &&
    !row.grading_mode && !row.is_review_only &&
    !sessionByAssignment.has(String(row.id))).map(row => row.id);
  if (unlinkedSessions.size && legacyAssignmentIds.length) {
    const { results } = await env.DB.prepare(`
      WITH matches AS (${legacyOmrCandidates(examTables, recipientSnapshotExists)}),
      counted AS (
        SELECT *, COUNT(*) OVER (PARTITION BY session_id) AS assignment_count,
                  COUNT(*) OVER (PARTITION BY assignment_id) AS session_count
        FROM matches
      )
      SELECT * FROM counted WHERE assignment_id IN (SELECT value FROM json_each(?))
    `).bind(studentId, JSON.stringify(legacyAssignmentIds)).all();
    for (const match of results || []) {
      const session = unlinkedSessions.get(match.session_id);
      if (!session) continue;
      if (match.assignment_count === 1 && match.session_count === 1) {
        legacyByAssignment.set(match.assignment_id, session);
      } else {
        ambiguousLegacyAssignments.add(match.assignment_id);
      }
    }
  }

  const historicalByAssignment = new Map();
  const historyIds = scopedAssignmentRows.filter(row => row.is_review_only && !sessionByAssignment.has(String(row.id))).map(row => row.id);
  if (gradingReady && historyIds.length) {
    const historyAssignment = examTables.historyAssignment('h');
    const history = await env.DB.prepare(`
      WITH ranked AS (
        SELECT h.*, ${historyAssignment} AS history_assignment_id,
          p.v AS rubric_v, p.round_no AS history_round_no, p.earned_x100,
          p.missing AS missing_count,
          CASE WHEN p.sid IS NULL THEN 'legacy' WHEN p.missing>0 THEN 'provisional' ELSE 'complete' END scoring_status,
          ROW_NUMBER() OVER (PARTITION BY ${historyAssignment} ORDER BY h.updated_at DESC, h.id DESC) AS rank
        FROM ${examTables.history} h LEFT JOIN exam_grade_projection p ON p.sid=h.id
        WHERE h.student_id=? AND ${historyAssignment} IN (SELECT value FROM json_each(?))
      )
      SELECT ranked.*, e.revision AS history_revision,
        json_extract(e.after_json,'$.edits_used') AS history_edits_used,
        json_extract(e.after_json,'$.paper_epoch') AS history_paper_epoch,
        (SELECT json_group_array(w.question_id) FROM wrong_answers w
         WHERE w.session_id=ranked.id AND w.student_id=ranked.student_id) AS historical_wrongs
      FROM ranked LEFT JOIN exam_grade_event e ON e.a=ranked.history_assignment_id AND e.t=ranked.student_id
        AND e.revision=(SELECT MAX(ev.revision) FROM exam_grade_event ev
                        WHERE ev.a=ranked.history_assignment_id AND ev.t=ranked.student_id AND ev.sid=ranked.id
                          AND json_extract(ev.after_json,'$.sid')=ranked.id)
      WHERE rank=1
    `).bind(studentId, JSON.stringify(historyIds)).all();
    for (const row of history.results || []) historicalByAssignment.set(String(row.history_assignment_id), row);
  }

  const answerPolicies = await loadAssignmentAnswerPolicies(env, scopedAssignmentRows, studentId);
  const exams = dedupeClassExamAssignments(scopedAssignmentRows, sessionByAssignment).map(row => {
    const restricted = isRestrictedAnswerAssignment(row);
    const unavailable = row.is_student_hidden || row.is_cancelled || row.is_excluded ||
      row.is_review_only || row.replaced_by_assignment_id;
    const policy = restricted && !unavailable ? answerPolicies.get(row.id) : null;
    const withheld = restricted && policy?.answer_visibility !== 'released';
    if (restricted) {
      // Never forward an internal archive locator, stale PDF, or source metadata.
      // Lists carry status only. Exact detail alone may carry a validated snapshot.
      row = {
        ...row, archive_file: '', pack_id: null, pdf_status: 'pending', pdf_object_key: null,
        pdf_page_count: 0, pdf_byte_size: 0,
        // No submission can be graded through the portal before release.
        // Never infer correctness from an unrelated legacy or staff entry.
        ...(withheld ? { has_live_session: 0, has_historical_session: 0,
          grading_mode: null, grade_state: null, locked_at: null, confirmed_at: null,
          active_rubric_v: null, paper_epoch: null } : {}),
        mixed_payload_json: exactAssignmentId && !unavailable && withheld
          ? studentAssignmentPayload(row, row.mixed_payload_json, false) || '' : '',
      };
    }
    const linked = withheld ? null : sessionByAssignment.get(String(row.id)) || null;
    const historical = withheld ? null : historicalByAssignment.get(String(row.id)) || null;
    const legacy = legacyByAssignment.get(row.id);
    const session = linked || historical || legacy;
    const hidden = Number(row.is_student_hidden) === 1;
    const canEdit = row.grading_mode === 'actual100' && session?.id === row.head_sid && !row.is_review_only && !row.replaced_by_assignment_id &&
      !row.locked_at && !row.edits_used && !row.legacy_edit_unknown;
    return {
      assignment_id: row.id,
      class_id: row.class_id,
      class_name: row.class_name || '',
      exam_title: row.exam_title || '',
      exam_date: row.exam_date || '',
      question_count: Number(row.question_count || 0),
      ...(row.grading_mode ? { grading_mode: row.grading_mode } : {}),
      grade_mode: row.grading_mode || null,
      grade_state: row.grade_state || null,
      locked_at: row.locked_at || null,
      confirmed_at: row.confirmed_at || null,
      case_disposition: session?.case_disposition ?? null,
      rubric_v: session?.rubric_v ?? row.active_rubric_v ?? null,
      paper_epoch: historical ? historical.history_paper_epoch ?? null : row.paper_epoch ?? null,
      round_no: session?.history_round_no ?? (row.grading_mode ? row.round_no : null),
      revision: historical ? historical.history_revision ?? null : row.grading_mode ? row.revision : null,
      edits_used: historical ? historical.history_edits_used ?? null : row.grading_mode ? row.edits_used : null,
      can_edit: Boolean(canEdit),
      can_withdraw: Boolean(canEdit),
      earned_x100: session?.earned_x100 ?? null,
      missing_count: session?.missing_count ?? null,
      scoring_status: session?.scoring_status ?? (session ? 'legacy' : null),
      archive_file: hidden ? '' : row.archive_file || '',
      mixed_payload_json: hidden ? '' : row.mixed_payload_json || '',
      source_type: row.source_type || '',
      ...(restricted ? { answer_visibility: withheld ? 'withheld' : 'released',
        released_at: withheld ? null : policy.released_at } : {}),
      pdf_status: hidden ? 'pending' : row.pdf_status || 'pending',
      pdf_ready: !hidden && row.pdf_status === 'ready' && !!row.pdf_object_key,
      pdf_page_count: hidden ? 0 : Number(row.pdf_page_count || 0),
      pdf_byte_size: hidden ? 0 : Number(row.pdf_byte_size || 0),
      student_hidden: hidden,
      pack_id: row.pack_id || null,
      grade_label: row.grade_label || null,
      subject: row.subject || null,
      created_at: row.created_at || '',
      updated_at: row.updated_at || '',
      ...(!restricted && qualityConfigured(env) && row.has_live_session && !row.is_review_only && !hidden &&
          !row.replaced_by_assignment_id && !row.is_cancelled && !row.is_excluded ? { question_reports_enabled: true } : {}),
      has_live_session: Boolean(row.has_live_session || legacy),
      has_historical_session: Boolean(row.has_historical_session),
      is_submitted: row.has_live_session || legacy ? 1 : ambiguousLegacyAssignments.has(row.id) ? null : 0,
      is_review_only: Number(row.is_review_only) === 1,
      is_cancelled: Number(row.is_cancelled) === 1,
      is_excluded: Number(row.is_excluded) === 1,
      is_replaced: Boolean(String(row.replaced_by_assignment_id || '').trim()),
      replaced_by_assignment_id: row.replaced_by_assignment_id || null,
      session_id: session?.id || null,
      score: session?.score ?? null,
      submitted_at: session?.updated_at || session?.created_at || null,
      wrong_ids: withheld ? [] : wrongRows === null && session && !historical
        ? null
        : normalizeWrongIds(historical ? JSON.parse(historical.historical_wrongs) : wrongBySession.get(String(session?.id)) || [],
          Number(row.question_count || session?.question_count || 0))
    };
  });
  if (!notebook) return exams;
  return {
    exams: exams.filter(exam => exam.answer_visibility !== 'withheld' &&
      (exam.is_submitted || (exam.is_review_only && exam.has_historical_session)) &&
      (exam.wrong_ids === null || exam.wrong_ids.length > 0))
      .map(toWrongNotebookExam),
    ...reviewProtection(exams),
    ...(studentNotebook ? guardedReviewMode(env, exams) : {}),
    notebook_next_offset: assignmentRows.length > safeLimit ? notebookOffset + safeLimit : null
  };
}

// The notebook lists provenance only. An issued snapshot is read through the
// normal, authorized assignment endpoint when one of its cards is displayed.
function toWrongNotebookExam(exam) {
  const { assignment_id, exam_title, exam_date, archive_file, grade_label,
    is_submitted, is_review_only, has_historical_session, wrong_ids } = exam;
  const wrong_sources = {};
  let has_snapshot = exam.answer_visibility === 'released';
  if (exam.mixed_payload_json) {
    try {
      const payload = JSON.parse(exam.mixed_payload_json);
      has_snapshot = Array.isArray(payload?.questions) && payload.questions.length > 0;
      if (has_snapshot) {
        for (const number of wrong_ids || []) {
          const question = payload.questions[number - 1];
          const source = question?.sourceArchiveFile || question?._sourceFile || payload.meta?.sourceArchiveFile;
          if (typeof source === 'string') wrong_sources[number] = source;
        }
      }
    } catch (_) { /* The notebook can still show the known wrong positions. */ }
  }
  return { assignment_id, exam_title, exam_date, archive_file, grade_label, grade_mode: exam.grade_mode,
    is_submitted, is_review_only, has_historical_session, wrong_ids, wrong_sources, has_snapshot,
    ...(exam.answer_visibility === 'released' ? { answer_visibility: 'released', source_type: exam.source_type } : {}),
    is_replaced: exam.is_replaced, is_excluded: exam.is_excluded, is_cancelled: exam.is_cancelled,
    student_hidden: exam.student_hidden, session_id: exam.session_id, question_count: exam.question_count };
}

async function hasAllLegacyOmrItems(env, sessionId, studentId) {
  try {
    const row = await env.DB.prepare(`
      SELECT s.question_count AS expected,
        (SELECT COUNT(*) FROM assessment_result_items i
          WHERE i.session_id = s.id AND i.order_no BETWEEN 1 AND s.question_count) AS n
      FROM exam_sessions s WHERE s.id = ? AND s.student_id = ?
    `).bind(sessionId, studentId).first();
    return Number.isInteger(row?.expected) && row.expected > 0 && row.n === row.expected;
  } catch (error) {
    console.warn('[student-portal] legacy OMR item count unavailable:', error);
    return false;
  }
}

// Repair only a linked legacy submission whose saved aggregate and answer rows agree.
async function legacyOmrItemsPending(env, exam, studentId, wrongIds) {
  const sessionId = exam.session_id;
  const count = Number(exam.question_count);
  if (!Number.isInteger(count) || count < 1 || count > 80) return true;
  try {
    if (await hasAllLegacyOmrItems(env, sessionId, studentId)) return false;
    const session = await env.DB.prepare(`
      SELECT class_id, question_count, score FROM exam_sessions
      WHERE id = ? AND student_id = ? AND assignment_id = ?
    `).bind(sessionId, studentId, exam.assignment_id).first();
    const score = Math.round(((count - wrongIds.length) / count) * 100);
    if (!session || !session.class_id || session.class_id !== exam.class_id ||
        session.question_count !== count || session.score !== score) return true;
    const examTables = await examReadTables(env.DB);
    const result = await saveAssessmentResultItems(env, {
      session_id: sessionId,
      assignment_id: exam.assignment_id,
      pack_id: exam.pack_id || null,
      student_id: studentId,
      class_id: session.class_id,
      question_count: count,
      wrong_ids: wrongIds
    }, {
      requireSession: true,
      strictResults: true,
      insertMissing: true,
      sessionGuard: {
        sql: `student_id = ? AND assignment_id = ? AND class_id = ? AND question_count = ? AND score = ?
          ${examTables.ready ? 'AND grade_staged = 0 AND grade_active IS NULL AND NOT EXISTS (SELECT 1 FROM exam_grade_paper WHERE a = exam_sessions.assignment_id)' : ''}
          AND (SELECT json_group_array(question_id) FROM (
            SELECT w.question_id FROM wrong_answers w
            WHERE w.session_id = exam_sessions.id AND w.student_id = exam_sessions.student_id
            ORDER BY CAST(w.question_id AS INTEGER), w.question_id
          )) = ?`,
        binds: [studentId, exam.assignment_id, session.class_id, count, score, JSON.stringify(wrongIds.map(String))]
      }
    });
    return result.saved !== count || !(await hasAllLegacyOmrItems(env, sessionId, studentId));
  } catch (error) {
    console.warn('[student-portal] legacy OMR item check failed:', error);
    return true;
  }
}

async function legacyOmrReceipt(env, exam, studentId, wrongIds) {
  if (!exam) return jsonResponse({ success: false, message: '시험지를 찾을 수 없습니다.' }, 404);
  if (exam.is_review_only || exam.is_cancelled || exam.is_replaced || exam.grading_mode) {
    return jsonResponse({ success: false, code: 'OMR_ASSIGNMENT_CHANGED', message: '시험지의 제출 상태를 다시 확인해 주세요.' }, 409);
  }
  if (exam.is_submitted === null) {
    return jsonResponse({ success: false, code: 'OMR_HISTORY_AMBIGUOUS', message: '기존 응시 기록을 선생님에게 확인해 주세요.' }, 409);
  }
  if (exam.is_submitted !== 1) return null;
  if (!exam.session_id || !Array.isArray(exam.wrong_ids)) {
    return jsonResponse({ success: false, message: '기존 제출 결과를 불러오지 못했습니다. 잠시 뒤 다시 시도해 주세요.' }, 503);
  }
  if (JSON.stringify(exam.wrong_ids) !== JSON.stringify(wrongIds)) {
    return jsonResponse({
      success: false,
      code: 'OMR_ALREADY_SUBMITTED',
      message: '이미 제출한 OMR은 수정할 수 없습니다. 새 시험 배정에서 다시 응시해 주세요.'
    }, 409);
  }
  return jsonResponse({
    success: true,
    already_submitted: true,
    result_items_pending: await legacyOmrItemsPending(env, exam, studentId, wrongIds),
    session: {
      id: exam.session_id,
      student_id: studentId,
      assignment_id: exam.assignment_id,
      exam_title: exam.exam_title,
      exam_date: exam.exam_date,
      question_count: exam.question_count,
      score: exam.score,
      wrong_ids: exam.wrong_ids
    }
  });
}

export async function handleStudentPortal(request, env, teacher, path, url) {
  const method = request.method;
  const resource = path[1];
  const id = path[2];

  if (resource !== 'student-portal') return null;

  if (id === 'recommendations') {
    return studentRecommendations({ request, env, teacher, url, path,
      verify: verifyStudentPortalSession, own: findStudentOwnAssignment });
  }

  if (method === 'GET' && id === 'exam-pdf') {
    const studentId = String(url.searchParams.get('student_id') || '').trim();
    const assignmentId = String(url.searchParams.get('assignment_id') || '').trim();
    const studentToken = pickStudentPortalToken(url, request);
    const verified = await verifyStudentPortalReadAccess(env, teacher, studentId, studentToken);
    if (verified.error) return verified.error;
    if (!assignmentId) return jsonResponse({ success: false, message: 'assignment_id required' }, 400);
    const classAccess = await verifyTeacherPreviewAssignmentClassAccess(
      env, teacher, verified.accessMode, assignmentId,
    );
    if (classAccess?.error) return classAccess.error;

    const assignment = await findStudentOwnAssignment(env, verified.student.id, assignmentId);
    if (!assignment) return jsonResponse({ success: false, message: '다운로드할 시험지를 찾을 수 없습니다.' }, 404);
    if (isRestrictedAnswerAssignment(assignment))
      return studentExamResponse({ success: false, code: 'STUDENT_VIEW_ONLY', message: '이 시험지는 내 시험지에서 열어 주세요.' }, 403);
    return createAssignmentPdfDownloadResponse(env, assignment, { refreshManaged: true });
  }

  if (method === 'POST' && id === 'auth') {
    const d = await request.json();
    const name = String(d.name || '').trim();
    const pin = String(d.pin || '').trim();

    if (!name || !pin) {
      return jsonResponse({
        success: false,
        message: '이름 또는 PIN을 확인하세요.'
      }, 400);
    }

    const found = await env.DB.prepare(`
      SELECT id, name, grade, school_name, student_pin, status
      FROM students
      WHERE TRIM(name) = ?
        AND student_pin = ?
        AND status = '재원'
    `).bind(name, pin).all();

    const rows = found.results || [];
    if (!rows.length) {
      await sleep(800);
      return jsonResponse({
        success: false,
        message: '이름 또는 PIN을 확인하세요.'
      }, 401);
    }

    if (rows.length > 1) {
      return jsonResponse({
        success: false,
        message: '동명이인 정보가 있습니다. 선생님께 문의하세요.'
      }, 409);
    }

    const student = rows[0];
    const studentToken = await buildStudentPortalToken(student.id, student.student_pin);

    return jsonResponse({
      success: true,
      student: {
        id: student.id,
        name: student.name,
        grade: student.grade,
        school_name: student.school_name
      },
      student_token: studentToken
    });
  }

  if (method === 'GET' && id === 'home') {
    const studentId = String(url.searchParams.get('student_id') || '').trim();
    const studentToken = pickStudentPortalToken(url, request);
    const verified = await verifyStudentPortalReadAccess(env, teacher, studentId, studentToken, { requireRewonStudent: true });
    if (verified.error) return verified.error;
    const student = verified.student;
    const allowedClassIds = await teacherPreviewAllowedClassIds(env, teacher, verified.accessMode);
    const homeworkClassScopeSql = allowedClassIds === null
      ? ''
      : allowedClassIds.length
        ? `AND hpa.class_id IN (${allowedClassIds.map(() => '?').join(',')})`
        : 'AND 1=0';

    const [assignments, classExamAssignments] = await Promise.all([
      env.DB.prepare(`
      SELECT
        hpa.id AS assignment_id,
        hpa.title,
        hpa.description,
        hpa.class_id,
        c.name AS class_name,
        hpa.due_date,
        hpa.due_time,
        COALESCE(hpa.status, 'active') AS status,
        COALESCE(hps.is_submitted, 0) AS is_submitted,
        hps.submitted_at
      FROM homework_photo_submissions hps
      JOIN homework_photo_assignments hpa ON hpa.id = hps.assignment_id
      LEFT JOIN classes c ON c.id = hpa.class_id
      WHERE hps.student_id = ?
        AND COALESCE(hpa.status, 'active') != 'deleted'
        ${homeworkClassScopeSql}
      ORDER BY
        CASE WHEN COALESCE(hps.is_submitted, 0) = 1 THEN 1 ELSE 0 END ASC,
        hpa.due_date ASC,
        hpa.created_at DESC
      LIMIT 30
      `).bind(studentId, ...(allowedClassIds || [])).all(),
      loadStudentClassExamAssignments(env, studentId, STUDENT_EXAM_LIST_LIMIT, '', allowedClassIds)
    ]);

    return studentExamResponse({
      success: true,
      access_mode: verified.accessMode,
      read_only: verified.readOnly,
      student: {
        id: student.id,
        name: student.name,
        grade: student.grade,
        school_name: student.school_name
      },
      assignments: (assignments.results || []).map(row => ({
        assignment_id: row.assignment_id,
        title: row.title,
        description: row.description || '',
        class_id: row.class_id,
        class_name: row.class_name,
        due_date: row.due_date,
        due_time: row.due_time,
        status: row.status,
        is_submitted: Number(row.is_submitted || 0),
        submitted_at: row.submitted_at || null
      })),
      planner: {
        enabled: true,
        url: `/apmath/planner/?student_id=${encodeURIComponent(student.id)}`
      },
      omr: {
        enabled: true,
        status: 'ready'
      },
      class_exam_assignments: classExamAssignments
    });
  }

  if (method === 'GET' && id === 'exams') {
    const studentId = String(url.searchParams.get('student_id') || '').trim();
    const studentToken = pickStudentPortalToken(url, request);
    const verified = await verifyStudentPortalReadAccess(env, teacher, studentId, studentToken);
    if (verified.error) return verified.error;

    const exactAssignmentId = String(url.searchParams.get('assignment_id') || '').trim();
    const classAccess = await verifyTeacherPreviewAssignmentClassAccess(
      env, teacher, verified.accessMode, exactAssignmentId,
    );
    if (classAccess?.error) return classAccess.error;
    const allowedClassIds = await teacherPreviewAllowedClassIds(env, teacher, verified.accessMode);
    if (!exactAssignmentId && url.searchParams.has('notebook_offset')) {
      const offset = Number(url.searchParams.get('notebook_offset'));
      if (!Number.isSafeInteger(offset) || offset < 0) {
        return studentExamResponse({ success: false, message: 'invalid notebook offset' }, 400);
      }
      const notebook = await loadStudentClassExamAssignments(env, verified.student.id, 60, '', allowedClassIds, offset,
        verified.accessMode === 'student');
      return studentExamResponse({ success: true, access_mode: verified.accessMode, read_only: verified.readOnly, ...notebook });
    }
    const exams = await loadStudentClassExamAssignments(
      env,
      verified.student.id,
      STUDENT_EXAM_LIST_LIMIT,
      exactAssignmentId,
      allowedClassIds,
    );
    if (exactAssignmentId && exams.length && isRestrictedAnswerAssignment(exams[0])) {
      const exam = exams[0];
      if (exam.answer_visibility === 'released') {
        exam.mixed_payload_json = await studentReleaseSnapshot(env, exam, verified.student.id);
        if (!exam.mixed_payload_json) return answerReleaseRequired();
        if (exam.is_submitted === 1 && exam.session_id)
          exam.result_items_pending = !(await hasAllLegacyOmrItems(env, exam.session_id, verified.student.id));
      }
      // No legacy grade overlay, clinic rehydration or fallback if unavailable.
      return studentExamResponse({ success: true, access_mode: verified.accessMode, read_only: verified.readOnly, exams });
    }
    if (exactAssignmentId && exams.length) {
      const exam = exams[0];
      if (exam.is_submitted === 1 && !exam.grading_mode && exam.session_id) {
        exam.result_items_pending = !(await hasAllLegacyOmrItems(env, exam.session_id, verified.student.id));
      }
      const paper = await gradingPaper(env, { id: exam.assignment_id, mixed_payload_json: exam.mixed_payload_json });
      if (paper?.schemaRequired) exam.grading = { code: 'GRADE_SCHEMA_REQUIRED' };
      else if (paper) {
        const [current, output] = await Promise.all([
          loadGradingCurrent(env.DB, exam.assignment_id, verified.student.id).then(gradeCurrent),
          exam.student_hidden ? null : loadGradingOutput(env.DB, exam.assignment_id, exam.rubric_v),
        ]);
        if (output?.questions) {
          const frozen = JSON.parse(exam.mixed_payload_json);
          exam.mixed_payload_json = JSON.stringify({ ...frozen, questions: output.questions });
        }
        exam.grading = { ...current, reason: paper.reason,
          can_edit: exam.can_edit, can_withdraw: exam.can_withdraw,
          rubric: output?.rubric ?? [], rubric_hash: output?.rubric_hash ?? null,
          items: (await loadGradingItems(env.DB, exam.session_id)).filter(row =>
            row.student_id === verified.student.id || (row.student_id == null && exam.scoring_status === 'legacy')).map(row => ({
            order_no: row.order_no, earned_x100: row.earned_x100, cap_x100: row.cap_x100, result_status: row.result_status,
            is_correct: row.is_correct, input_role: row.input_role, input_at: row.input_at,
          })),
        };
        if (exam.is_review_only) Object.assign(exam.grading, {
          sid: exam.session_id, score: exam.score, earned_x100: exam.earned_x100, missing_count: exam.missing_count,
          scoring_status: exam.scoring_status, rubric_v: exam.rubric_v, round_no: exam.round_no,
          revision: exam.revision, edits_used: exam.edits_used, paper_epoch: exam.paper_epoch, input_hash: null,
        });
        exam.result_items = exam.grading.items;
      }
    }
    if (verified.readOnly) for (const exam of exams) {
      exam.can_edit = false;
      exam.can_withdraw = false;
      if (exam.grading) Object.assign(exam.grading, { can_edit: false, can_withdraw: false });
    }
    // Additive, optional source lineage: only the frozen per-recipient
    // provenance stored in this student's own clinic assignments is read, and
    // every referenced node is re-authorized before a title/ID is exposed.
    let lineage = null;
    try {
      lineage = await buildStudentClinicLineage(env, {
        studentId: verified.student.id,
        assignments: exams.filter(exam => exam.answer_visibility !== 'withheld'),
        allowedClassIds,
      });
    } catch (error) {
      console.warn('[student-portal] clinic lineage read failed:', error);
      lineage = unavailableClinicLineage(exams, 'LINEAGE_READ_FAILED');
    }
    if (!lineage || !lineage.byAssignmentId.size) {
      return studentExamResponse({ success: true, access_mode: verified.accessMode, read_only: verified.readOnly, exams });
    }
    return studentExamResponse({
      success: true,
      access_mode: verified.accessMode,
      read_only: verified.readOnly,
      exams: exams.map(exam => {
        const entry = lineage.byAssignmentId.get(String(exam.assignment_id || ''));
        return entry ? { ...exam, clinic_lineage: entry } : exam;
      }),
      clinic_lineage_coverage: lineage.coverage,
    });
  }

  if (method === 'GET' && id === 'learning-history') {
    // Observation-only read model for one already-verified student. The
    // student id comes from the token/teacher guard, never from the query.
    const studentId = String(url.searchParams.get('student_id') || '').trim();
    const studentToken = pickStudentPortalToken(url, request);
    const verified = await verifyStudentPortalReadAccess(env, teacher, studentId, studentToken, { requireRewonStudent: true });
    if (verified.error) return verified.error;
    const allowedClassIds = await teacherPreviewAllowedClassIds(env, teacher, verified.accessMode);
    const history = await loadStudentLearningHistory(env, {
      studentId: verified.student.id,
      allowedClassIds,
      period: url.searchParams.get('period'),
      filter: url.searchParams.get('filter'),
      cursor: url.searchParams.get('cursor'),
      pageSize: url.searchParams.get('page_size'),
    });
    if (!history.ok) {
      return jsonResponse({ success: false, code: history.code, message: history.message }, history.status);
    }
    return jsonResponse({
      success: true,
      access_mode: verified.accessMode,
      read_only: verified.readOnly,
      ...history,
    });
  }

  if (method === 'GET' && id === 'wrong-clinics') {
    const studentId = String(url.searchParams.get('student_id') || '').trim();
    const studentToken = pickStudentPortalToken(url, request);
    const verified = await verifyStudentPortalSession(env, studentId, studentToken);
    if (verified.error) return verified.error;

    const packets = await listWrongClinicPacketsForStudent(env, verified.student.id);
    return jsonResponse({ success: true, packets });
  }

  if (method === 'POST' && id === 'wrong-clinics' && path[4] === 'submit') {
    const packetKey = String(path[3] || '').trim();
    const d = await request.json().catch(() => ({}));
    const studentId = String(d.student_id || url.searchParams.get('student_id') || '').trim();
    const studentToken = String(d.student_token || pickStudentPortalToken(url, request)).trim();
    const verified = await verifyStudentPortalSession(env, studentId, studentToken);
    if (verified.error) return verified.error;
    if (!packetKey) return jsonResponse({ success: false, message: 'packet required' }, 400);
    const packet = await submitWrongClinicPacketForStudent(env, verified.student.id, packetKey);
    if (!packet) return jsonResponse({ success: false, message: '오답 클리닉을 찾을 수 없습니다.' }, 404);
    return jsonResponse({ success: true, packet });
  }

  if (method === 'POST' && id === 'wrong-clinics' && path[4] === 'review-wrongs') {
    const packetKey = String(path[3] || '').trim();
    const d = await request.json().catch(() => ({}));
    const studentId = String(d.student_id || url.searchParams.get('student_id') || '').trim();
    const studentToken = String(d.student_token || pickStudentPortalToken(url, request)).trim();
    const verified = await verifyStudentPortalSession(env, studentId, studentToken);
    if (verified.error) return verified.error;
    if (!packetKey) return jsonResponse({ success: false, message: 'packet required' }, 400);
    const packet = await saveWrongClinicReviewWrongsForStudent(env, verified.student.id, packetKey, d.wrong_ids || []);
    if (!packet) return jsonResponse({ success: false, message: '오답 클리닉을 찾을 수 없습니다.' }, 404);
    if (packet.error === 'not_submitted') return jsonResponse({ success: false, message: '제출 후 오답을 저장할 수 있습니다.' }, 409);
    return jsonResponse({ success: true, packet });
  }

  if (id === 'question-reports') return handleQuestionQuality(request, env, teacher, path, url, verifyStudentPortalSession);

  // "그림이 이상해요" 신고(학생 POST, 선생님 집계 GET). 학생 정보는 저장하지 않는다(helpers/figure-reports.js).
  if (method === 'POST' && id === 'figure-report') {
    return handleFigureReportPost(request, env, { verifyStudent: verifyStudentPortalSession });
  }
  if (method === 'GET' && id === 'figure-reports') {
    return handleFigureReportsGet(request, env, teacher, url);
  }

  // 오답노트: 본인 인증 후 이번 제출의 실제 오답만. 선생님은 기존 화면에서 집계만 확인한다.
  if (id === 'wrong-review' && (method === 'GET' || method === 'POST')) {
    if (teacher) return jsonResponse({ ok: false, code: 'STUDENT_ONLY' }, 403);
    const write = method === 'POST';
    let body;
    if (write) {
      const raw = await request.text();
      if (new TextEncoder().encode(raw).length > SELF_STUDY_MAX_BODY_BYTES)
        return jsonResponse({ ok: false, code: 'REVIEW_BODY_LIMIT' }, 400);
      try { body = JSON.parse(raw); } catch { /* invalid request below */ }
      if (!body || typeof body !== 'object' || Array.isArray(body))
        return jsonResponse({ ok: false, code: 'INVALID_REVIEW_REQUEST' }, 400);
    }
    const studentId = String((write ? body.student_id : url.searchParams.get('student_id')) || '').trim();
    const token = write ? body.student_token : request.headers.get('X-Student-Token');
    const verified = await verifyStudentPortalSession(env, studentId, token);
    if (verified.error) return verified.error;
    const assignmentId = String((write ? body.assignment_id : url.searchParams.get('assignment_id')) || '').trim();
    const cursor = Number(url.searchParams.get('cursor') || 0);
    const events = write && reviewEvents(body.events);
    if ((write && (!assignmentId || !events)) || !Number.isSafeInteger(cursor) || cursor < 0)
      return jsonResponse({ ok: false, code: 'INVALID_REVIEW_REQUEST' }, 400);
    const scope = await reviewScope(env.DB);
    if (!scope) return jsonResponse(selfStudyUnavailableBody());
    if (!write) return jsonResponse(await listReviewEvents(env.DB, scope, studentId, assignmentId, cursor));
    const assignment = await findStudentOwnAssignment(env, studentId, assignmentId);
    if (!assignment) return jsonResponse({ ok: false, code: 'ASSIGNMENT_NOT_FOUND' }, 404);
    if (isRestrictedAnswerAssignment(assignment) && !await studentReleaseSnapshot(env, assignment, studentId))
      return answerReleaseRequired();
    const result = await appendReview(env, scope, assignment, studentId, body, events,
      async () => (await loadStudentClassExamAssignments(env, studentId, 1, assignmentId))[0]);
    return jsonResponse(result, result.status || 200);
  }

  // 자습 기록: 학생이 스스로 푼 "오답 다시 풀기"/"유사 문항" 결과. 원 시험 기록은 건드리지 않는다.
  if (method === 'POST' && id === 'self-study') {
    const raw = await request.text();
    if (new TextEncoder().encode(raw).length > SELF_STUDY_MAX_BODY_BYTES) {
      return jsonResponse({ ok: false, success: false, message: '요청이 너무 큽니다.' }, 400);
    }
    let d = null;
    try { d = JSON.parse(raw); } catch { d = null; }
    if (!d || typeof d !== 'object' || Array.isArray(d)) {
      return jsonResponse({ ok: false, success: false, message: '요청 형식이 올바르지 않습니다.' }, 400);
    }
    const verified = await verifyStudentPortalSession(
      env, String(d.student_id || '').trim(), String(d.student_token || '').trim(),
    );
    if (verified.error) return verified.error;

    const assignmentId = String(d.assignment_id || '').trim();
    const kind = String(d.kind || '');
    if (!assignmentId) return jsonResponse({ ok: false, success: false, message: 'assignment_id required' }, 400);
    if (!SELF_STUDY_KINDS.includes(kind)) {
      return jsonResponse({ ok: false, success: false, message: 'kind는 wrong 또는 similar 이어야 합니다.' }, 400);
    }
    const normalized = normalizeSelfStudyItems(d.items, new Date().toISOString());
    if (normalized.error) return jsonResponse({ ok: false, success: false, message: normalized.error }, 400);

    if (!(await selfStudyTableExists(env))) return jsonResponse(selfStudyUnavailableBody());

    const assignment = await findStudentOwnAssignment(env, verified.student.id, assignmentId);
    if (!assignment) return jsonResponse({ ok: false, success: false, message: '시험지를 찾을 수 없습니다.' }, 404);

    if (isRestrictedAnswerAssignment(assignment) && !await studentReleaseSnapshot(env, assignment, verified.student.id))
      return answerReleaseRequired();
    const setInput = {
      studentId: verified.student.id,
      assignmentId,
      kind,
      classId: String(assignment.class_id || '') || null,
      items: normalized.items,
    };
    const paper = await gradingPaper(env, assignment);
    if (paper) return gradingResponse(async () => {
      if (paper.schemaRequired) gradeError('GRADE_SCHEMA_REQUIRED', 503);
      if (paper.mode === 'blocked') gradeError('GRADE_RUBRIC_BLOCKED', 422, { reason: paper.reason });
      const current = await loadGradingCurrent(env.DB, assignmentId, setInput.studentId);
      if (!Number.isInteger(d.round_no) || typeof d.session_id !== 'string' || typeof d.input_hash !== 'string')
        gradeError('GRADE_CLIENT_UPGRADE_REQUIRED', 428);
      if (d.round_no !== current.round_no) gradeError('STALE_ROUND', 409, { current: gradeCurrent(current) });
      if (current.mode !== 'actual100' || current.state !== 'submitted' ||
          current.sid !== d.session_id || current.input_hash !== d.input_hash)
        gradeError('STALE_REVISION', 409, { current: gradeCurrent(current) });
      const { predicate, binds } = gradingGuard(assignment, paper, [current]);
      const guard = env.DB.prepare(`INSERT INTO exam_grade_assert(ok)
        SELECT CASE WHEN ${predicate} THEN 1 ELSE 0 END`).bind(...binds);
      try {
        const saved = await upsertSelfStudySet(env, setInput, { guard, roundNo: d.round_no, sessionId: d.session_id, inputHash: d.input_hash });
        if (saved.retry) gradeError('STUDY_SAVE_RETRY', 503, { message: '잠시 뒤 자습 기록 저장을 다시 시도해 주세요.' });
        if (saved.error) gradeError('INVALID_STUDY_ITEMS', 400, { message: saved.error });
        return { ok: true, success: true, set: saved.set };
      } catch (error) {
        if (!String(error.message).includes('CHECK constraint failed')) throw error;
        if (!(await findStudentOwnAssignment(env, setInput.studentId, assignmentId))) gradeError('FORBIDDEN', 403);
        const fresh = await loadGradingCurrent(env.DB, assignmentId, setInput.studentId);
        gradeError(fresh.round_no !== d.round_no ? 'STALE_ROUND' : 'STALE_REVISION', 409, { current: gradeCurrent(fresh) });
      }
    });
    const saved = await upsertSelfStudySet(env, setInput);
    if (saved.retry) return jsonResponse({ ok: false, success: false, code: 'STUDY_SAVE_RETRY', message: '잠시 뒤 자습 기록 저장을 다시 시도해 주세요.' }, 503);
    if (saved.error) return jsonResponse({ ok: false, success: false, message: saved.error }, 400);
    return jsonResponse({ ok: true, success: true, set: saved.set });
  }

  if (method === 'GET' && id === 'self-study') {
    const studentId = String(url.searchParams.get('student_id') || '').trim();
    const studentToken = pickStudentPortalToken(url, request);
    const verified = await verifyStudentPortalReadAccess(env, teacher, studentId, studentToken);
    if (verified.error) return verified.error;

    const assignmentId = String(url.searchParams.get('assignment_id') || '').trim();
    const classAccess = await verifyTeacherPreviewAssignmentClassAccess(
      env, teacher, verified.accessMode, assignmentId,
    );
    if (classAccess?.error) return classAccess.error;
    if (!(await selfStudyTableExists(env))) return jsonResponse(selfStudyUnavailableBody());

    const classScope = await teacherPreviewAllowedClassIds(env, teacher, verified.accessMode);
    const sets = await listSelfStudySetsForStudent(env, verified.student.id, { assignmentId, classScope });
    return jsonResponse({
      ok: true,
      success: true,
      access_mode: verified.accessMode,
      read_only: verified.readOnly,
      sets,
    });
  }

  if ((method === 'POST' && id === 'omr-submit') || (method === 'PATCH' && id === 'omr-submit') ||
      (method === 'POST' && id === 'omr-withdraw')) {
    const d = await request.json();
    const studentId = String(d.student_id || '').trim();
    const studentToken = String(d.student_token || '').trim();
    const verified = await verifyStudentPortalSession(env, studentId, studentToken);
    if (verified.error) return verified.error;

    const assignmentId = String(d.assignment_id || '').trim();
    if (!assignmentId) {
      return jsonResponse({ success: false, message: 'assignment_id required' }, 400);
    }

    const ownQuery = await studentOwnAssignmentQuery(env, verified.student.id, assignmentId);
    const assignment = await env.DB.prepare(ownQuery.sql).bind(...ownQuery.binds).first();

    if (!assignment) {
      return jsonResponse({ success: false, message: '시험지를 찾을 수 없습니다.' }, 404);
    }

    const restricted = isRestrictedAnswerAssignment(assignment);
    if (restricted && !await studentReleaseSnapshot(env, assignment, verified.student.id)) return answerReleaseRequired();
    const paper = await gradingPaper(env, assignment);
    if (restricted && (paper || method !== 'POST' || id !== 'omr-submit'))
      return studentExamResponse({ success: false, code: 'OMR_ASSIGNMENT_CHANGED', message: '시험지의 제출 상태를 다시 확인해 주세요.' }, 409);
    if (paper) {
      const operation = id === 'omr-withdraw' ? 'student_withdraw' : method === 'PATCH' ? 'student_edit' : 'student_submit';
      return gradingResponse(() => writeGrades(env, {
        assignment, paper, studentId: verified.student.id, operation, input: d,
      }));
    }
    if (method !== 'POST' || id !== 'omr-submit') return null;

    const questionCount = Math.max(1, Math.min(80, parseInt(assignment.question_count, 10) || 0));
    const wrongIds = normalizeWrongIds(d.wrong_ids, questionCount);
    const score = Math.round(((questionCount - wrongIds.length) / questionCount) * 100);

    const readAssignment = async () => (await loadStudentClassExamAssignments(env, verified.student.id, 1, assignmentId))[0];
    const receipt = await legacyOmrReceipt(env, await readAssignment(), verified.student.id, wrongIds);
    if (receipt) return receipt;

    const examTables = await examReadTables(env.DB);
    const sessionId = `ex_${crypto.randomUUID()}`;
    const comparePack = Object.hasOwn(assignment, 'pack_id');
    const statements = [
      env.DB.prepare(`
        INSERT INTO exam_sessions (
          id, student_id, exam_title, score, exam_date, question_count,
          class_id, archive_file, assignment_id, updated_at
        ) SELECT ?, ?, ?, ?, ?, ?, ?, ?, ?, DATETIME('now')
        WHERE EXISTS (SELECT 1 FROM (${ownQuery.sql}) AS assigned
          WHERE assigned.class_id IS ? AND assigned.exam_date IS ? AND assigned.exam_title IS ?
            AND assigned.question_count IS ? AND assigned.archive_file IS ?
            ${comparePack ? 'AND assigned.pack_id IS ?' : ''}
            ${restricted ? `AND assigned.source_type = ? AND EXISTS (
              SELECT 1 FROM ${ANSWER_POLICY_TABLE} p
              JOIN students s ON s.id = ? AND s.status IN ('재원','active')
              WHERE p.assignment_id=assigned.id AND p.released_at IS NOT NULL
                AND EXISTS (SELECT 1 FROM json_each(p.released_recipient_ids_json) WHERE value=s.id)
                AND NOT EXISTS (SELECT 1 FROM class_exam_assignment_lifecycle_events le
                  WHERE le.related_assignment_id=assigned.id AND le.operation='REPLACEMENT_ASSIGNMENT')
            )` : ''})
          ${examTables.ready ? 'AND NOT EXISTS (SELECT 1 FROM exam_grade_paper WHERE a = ?)' : ''}
          AND NOT EXISTS (SELECT 1 FROM exam_sessions WHERE assignment_id = ? AND student_id = ?)
          AND NOT EXISTS (
            SELECT 1 FROM (${legacyOmrCandidates(examTables, ownQuery.recipientSnapshotExists)}) AS candidate
            WHERE candidate.assignment_id = ?
          )
      `).bind(
        sessionId, verified.student.id, assignment.exam_title || '', score, assignment.exam_date || '',
        questionCount, assignment.class_id || '', assignment.archive_file || '', assignmentId,
        ...ownQuery.binds, assignment.class_id, assignment.exam_date, assignment.exam_title,
        assignment.question_count, assignment.archive_file, ...(comparePack ? [assignment.pack_id] : []),
        ...(restricted ? [assignment.source_type, verified.student.id] : []),
        ...(examTables.ready ? [assignmentId] : []),
        assignmentId, verified.student.id, verified.student.id, assignmentId,
      ),
      env.DB.prepare(`
        INSERT INTO wrong_answers (session_id, question_id, student_id)
        SELECT ?, CAST(value AS TEXT), ? FROM json_each(?)
        WHERE EXISTS (SELECT 1 FROM exam_sessions WHERE id = ?)
      `).bind(sessionId, verified.student.id, JSON.stringify(wrongIds), sessionId),
    ];
    const items = await saveAssessmentResultItems(env, {
      session_id: sessionId,
      assignment_id: assignmentId,
      pack_id: assignment.pack_id || null,
      student_id: verified.student.id,
      class_id: assignment.class_id || null,
      question_count: questionCount,
      wrong_ids: wrongIds
    }, { batchStatements: statements, requireSession: true, strictResults: true });
    if (items.saved !== questionCount) {
      return jsonResponse({
        success: false, code: 'OMR_RESULT_ITEMS_UNAVAILABLE',
        message: '문항별 결과를 저장할 수 없습니다. 잠시 뒤 다시 제출해 주세요.'
      }, 503);
    }
    const [inserted] = await env.DB.batch(statements);
    if (inserted.meta.changes === 0) {
      return await legacyOmrReceipt(env, await readAssignment(), verified.student.id, wrongIds) || jsonResponse({
        success: false, code: 'OMR_ASSIGNMENT_CHANGED', message: '시험지의 제출 상태가 바뀌었습니다. 시험 목록에서 다시 확인해 주세요.'
      }, 409);
    }

    return jsonResponse({
      success: true,
      session: {
        id: sessionId,
        student_id: verified.student.id,
        assignment_id: assignmentId,
        exam_title: assignment.exam_title || '',
        exam_date: assignment.exam_date || '',
        question_count: questionCount,
        score,
        wrong_ids: wrongIds
      }
    });
  }

  return null;
}
