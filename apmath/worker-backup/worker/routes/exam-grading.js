import {
  gradeCurrent, gradeError, gradingPaper, gradingResponse, loadGradingCurrent, loadGradingItems, loadGradingLines,
  loadLegacyGradeCandidates, requireGradingTeacher, writeGrades,
} from '../helpers/exam-grading-store.js';
import { applyResync, previewResync, readGradingJob, requireJobAccess, resumeResync, rollbackResync } from '../helpers/exam-grading-jobs.js';

async function readInput(request) {
  try {
    const input = request.body ? await request.json() : {};
    if (input && typeof input === 'object' && !Array.isArray(input)) return input;
  } catch { /* Report malformed JSON with the same status as other invalid input. */ }
  gradeError('INVALID_JSON', 400);
}

async function history(db, a, t, current, url) {
  const cursor = url.searchParams.get('cursor');
  if (cursor !== null && (!/^\d+$/.test(cursor) || !Number.isSafeInteger(Number(cursor))))
    gradeError('INVALID_CURSOR', 400);
  const { results } = await db.prepare(`SELECT * FROM exam_grade_event WHERE a=? AND t=?
    AND (? IS NULL OR revision<?) ORDER BY revision DESC LIMIT 31`)
    .bind(a, t, cursor === null ? null : Number(cursor), cursor === null ? null : Number(cursor)).all();
  const events = results.slice(0, 30).map(({ before_json, after_json, ...event }) => {
    const after = JSON.parse(after_json);
    return { ...event, before: JSON.parse(before_json), after, reason: after.reason ?? null };
  });
  const cases = current?.state === 'legacy_hold' ? (await db.prepare(`SELECT sid,disposition,owned,reason,proof
    FROM exam_grade_case WHERE a=? AND t=? ORDER BY sid`).bind(a, t).all()).results : [];
  const hold = current?.state === 'legacy_hold';
  const candidates = hold ? await loadLegacyGradeCandidates(db, a, t) : [];
  const selected = url.searchParams.get('candidate');
  const chosen = selected && candidates.find(candidate => candidate.sid === selected && (!current.sid || current.sid === selected));
  if (selected && !chosen) gradeError('LEGACY_HOLD_REVIEW_REQUIRED', 409, { current: gradeCurrent(current) });
  const visible = chosen ? { ...gradeCurrent(current), sid: chosen.sid, score: chosen.score } : gradeCurrent(current);
  const heldSid = hold ? visible.sid : null;
  const wrongIds = heldSid ? (await db.prepare('SELECT DISTINCT question_id FROM wrong_answers WHERE session_id=? AND (student_id=? OR student_id IS NULL)')
    .bind(heldSid, t).all()).results.map(row => row.question_id) : [];
  return { success: true, current: visible, events, cases, candidates, ...(heldSid && { wrong_ids: wrongIds }),
    items: await loadGradingItems(db, visible?.sid), next_cursor: results.length > events.length ? events.at(-1).revision : null,
    actions: hold ? ['teacher_grade', 'teacher_reset'] : [] };
}

export async function handleExamGrading(request, env, teacher, path, url) {
  const [, resource, id, section, sub, action] = path;
  const method = request.method;
  const post = method === 'POST';
  const readSession = method === 'GET' && resource === 'exam-sessions' && path.length === 3 && id?.startsWith('ex_');
  const confirm = post && resource === 'exam-sessions' && section === 'confirm' && path.length === 4;
  const classRoute = resource === 'class-exam-assignments';
  const reset = post && classRoute && section === 'students' && action === 'reset-input' && path.length === 6;
  const gradeHistory = classRoute && section === 'students' && action === 'grade-history' &&
    path.length === 6 && (method === 'GET' || post);
  const preview = post && classRoute && section === 'grading' && sub === 'resync-preview' && path.length === 5;
  const apply = post && classRoute && section === 'grading' && sub === 'resync-apply' && path.length === 5;
  const readJob = method === 'GET' && classRoute && section === 'grading' && sub === 'jobs' && path.length === 6;
  const resume = post && classRoute && section === 'grading' && sub === 'jobs' && path[6] === 'resume' && path.length === 7;
  const rollback = post && classRoute && section === 'grading' && sub === 'jobs' && path[6] === 'rollback' && path.length === 7;
  if (!(confirm || reset || gradeHistory || preview || apply || readJob || resume || rollback || readSession)) return null;

  return gradingResponse(async () => {
    if (!teacher) gradeError('UNAUTHORIZED', 401);
    const input = post ? await readInput(request) : null;
    const db = env.DB;
    const session = confirm || readSession ? await db.prepare('SELECT * FROM exam_sessions WHERE id=?').bind(id).first() : null;
    if ((confirm || readSession) && (!session || session.grade_staged === 1)) gradeError('SESSION_NOT_FOUND', 404);
    const assignmentId = session ? session.assignment_id : id;
    const studentId = session ? session.student_id : reset || gradeHistory ? decodeURIComponent(sub) : null;
    const assignment = assignmentId && await db.prepare('SELECT * FROM class_exam_assignments WHERE id=?').bind(assignmentId).first();
    if (!assignment) gradeError('GRADE_ASSIGNMENT_NOT_FOUND', 404);
    await requireGradingTeacher(env, teacher, assignment, studentId, { recipient: !readSession && !(gradeHistory && !post) });
    const paper = await gradingPaper(env, assignment);
    if (!paper) gradeError('GRADE_NOT_MANAGED', 404);
    if (paper.schemaRequired) gradeError('GRADE_SCHEMA_REQUIRED', 503);

    if (readSession) {
      const current = gradeCurrent(await loadGradingCurrent(db, assignment.id, studentId));
      return { success: true, session, current, read_only: current.sid !== session.id || Boolean(assignment.cancelled_at),
        items: await loadGradingItems(db, session.id) };
    }
    if (gradeHistory && !post) {
      const current = await loadGradingCurrent(db, id, studentId);
      return { ...await history(db, id, studentId, current, url), rubric: await loadGradingLines(db, id, paper.active_v) };
    }
    if (readJob) {
      const job = await readGradingJob(env, assignment, teacher, action);
      const { recipients, heads, ...manifest } = job.manifest;
      return { success: true, job: { ...job, manifest } };
    }

    if ((input.assignment_id && input.assignment_id !== assignment.id) ||
        (studentId && input.student_id && input.student_id !== studentId)) gradeError('FORBIDDEN', 403);
    if (resume) return resumeResync(env, assignment, teacher, action, input);
    if (preview || apply || rollback) {
      if (!rollback && assignment.cancelled_at) gradeError('FORBIDDEN', 403);
      if (preview) {
        const plan = await previewResync(env, assignment, paper, input);
        await requireJobAccess(env, teacher, assignment, plan.cohort.states.map(state => state.student_id));
        return plan.response;
      }
      if (apply) return applyResync(env, assignment, paper, teacher, input);
      return rollbackResync(env, assignment, paper, teacher, await readGradingJob(env, assignment, teacher, action), input);
    }

    const operation = confirm ? 'teacher_confirm' : reset ? 'teacher_reset' : input.action;
    if (!confirm && !reset && !['teacher_grade', 'teacher_reset'].includes(operation))
      gradeError('INVALID_HOLD_ACTION', 422);
    const reason = typeof input.reason === 'string' ? input.reason.trim() : '';
    return writeGrades(env, { assignment, paper, teacher, studentId, operation, input: {
      ...input, ...(session && { session_id: session.id }),
      ...(operation === 'teacher_reset' && { reason: reason || '교사 입력 초기화' }),
      ...(gradeHistory && { intent: 'resolve_hold' }),
    } });
  });
}
