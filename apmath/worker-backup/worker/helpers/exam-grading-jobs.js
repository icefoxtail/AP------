import grading from '../../../../archive/exam-grading.js';
import { loadBlueprintSourceVerification, validateOriginalSnapshot } from './archive2-questions.js';
import {
  compareStudentIds, gradeAssertion, gradeCurrent, gradeError, gradeEventsStatement, gradeHash, gradeHeadStatements,
  gradeProjectionStatements, gradingGuard, loadGradingItems, loadGradingLines, lookupGradeReceipt, mutationStatement,
  requireGradingTeacher,
} from './exam-grading-store.js';
import { gradeRubricStatements, isActualGradeSource, prepareGradeRubric } from './exam-grading-rubric.js';
import { canAccessStudentsBatch } from './foundation-db.js';

const MAX_RECIPIENTS = 50;
const MAX_MARK_BYTES = 1_000_000;

async function assignmentCohort(db, a) {
  const [roster, heads, legacy] = await db.batch([
    db.prepare('SELECT student_id FROM class_exam_assignment_recipients WHERE assignment_id=? LIMIT 51').bind(a),
    db.prepare(`SELECT h.*,p.attempt,p.v AS rubric_v,p.input_hash,p.missing AS missing_count,p.earned_x100,s.score
      FROM exam_grade_head h LEFT JOIN exam_grade_projection p ON p.sid=h.sid
      LEFT JOIN exam_sessions s ON s.id=h.sid WHERE h.a=? LIMIT 51`).bind(a),
    db.prepare('SELECT 1 FROM exam_sessions WHERE assignment_id=? AND grade_active IS NULL LIMIT 1').bind(a),
  ]);
  return {
    recipients: roster.results.map(row => row.student_id).sort(compareStudentIds),
    states: heads.results.map(({ a: assignment_id, t: student_id, ...state }) => ({
      ...state, assignment_id, student_id, persisted: true,
    })).sort((a, b) => compareStudentIds(a.student_id, b.student_id)),
    legacy: legacy.results.length > 0,
  };
}

function stateVersion(s) {
  return [s.student_id, s.round_no, s.revision, s.sid, s.input_hash];
}

async function currentSource(env, assignment, file, input) {
  const verified = await loadBlueprintSourceVerification(env, file);
  const snapshot = input.original_payload_json ??
    JSON.parse(assignment.mixed_payload_json || 'null');
  const questions = await validateOriginalSnapshot(env, snapshot, {
    archive_file: 'exams/' + file,
    index_version: verified.projectionVersion,
    question_count: assignment.question_count,
  });
  if (!isActualGradeSource(questions.exam))
    return { mode: 'blocked', reasons: [{ code: 'SOURCE_NOT_ORIGINAL' }] };
  return prepareGradeRubric(questions.questions, {
    count: Number(assignment.question_count),
    file,
    sourceHash: questions.sourceHash,
    lineage: { projection_version: questions.projectionVersion, output_questions: questions.questions },
  });
}

export async function previewResync(env, assignment, paper, input) {
  if (paper.mode !== 'actual100') gradeError('GRADE_RUBRIC_UNAVAILABLE', 409, { current: paper });
  const db = env.DB, a = assignment.id;
  const [from, lines, version, cohort] = await Promise.all([
    db.prepare(`SELECT r.*,s.hash FROM exam_grade_rubric r JOIN exam_grade_seal s USING(a,v)
      WHERE r.a=? AND r.v=?`).bind(a, paper.active_v).first(),
    loadGradingLines(db, a, paper.active_v),
    db.prepare('SELECT MAX(v)+1 AS next FROM exam_grade_rubric WHERE a=?').bind(a).first(),
    assignmentCohort(db, a),
  ]);
  const blockers = [];
  if (cohort.recipients.length > MAX_RECIPIENTS || cohort.states.length > MAX_RECIPIENTS)
    blockers.push({ code: 'GRADE_STAGED_RESYNC_REQUIRED' });
  if (cohort.legacy || cohort.states.some(row => row.state === 'legacy_hold'))
    blockers.push({ code: 'LEGACY_HOLD_REVIEW_REQUIRED' });
  const file = JSON.parse(from.lineage_json).file;
  let rubric;
  if (typeof file !== 'string' || !file || file.split('/').some(part => part === '..' || part === '.')) {
    blockers.push({ code: 'INVALID_SOURCE_LINEAGE' });
  } else {
    try { rubric = await currentSource(env, assignment, file, input); }
    catch (error) {
      if (!error.status) throw error;
      blockers.push({ code: error.status === 409 ? 'CURRENT_SOURCE_SNAPSHOT_REQUIRED' : 'CURRENT_SOURCE_UNAVAILABLE' });
    }
  }
  if (rubric?.mode === 'blocked') blockers.push(...rubric.reasons);
  const changes = [];
  if (rubric?.mode === 'actual100') {
    for (const [i, old] of lines.entries()) {
      const next = rubric.lines[i];
      if (!next || old.uid !== next.uid || old.fmt !== next.fmt)
        blockers.push({ code: 'SOURCE_QUESTION_CHANGED', order_no: old.n });
      else if (old.cap !== next.cap_x100)
        changes.push({ order_no: old.n, from_x100: old.cap, to_x100: next.cap_x100 });
      else if (grading.printedPointLayout(JSON.parse(old.proof).printProof) !== grading.printedPointLayout(next.proof.printProof))
        changes.push({ order_no: old.n, from_x100: old.cap, to_x100: next.cap_x100, subparts_changed: true });
    }
  }

  const projections = [];
  const noChange = !blockers.length && changes.length === 0;
  if (!blockers.length && !noChange) {
    const submitted = cohort.states.filter(row => row.state === 'submitted');
    const perStudent = submitted.length ? await db.batch(submitted.map(row => db.prepare(
      `SELECT order_no,earned_x100,input_role,input_actor,input_at FROM assessment_result_items
       WHERE session_id=? ORDER BY order_no`).bind(row.sid))) : [];
    for (const [i, state] of submitted.entries()) {
      const items = perStudent[i].results;
      if (items.length !== lines.length || state.rubric_v !== paper.active_v) {
        blockers.push({ code: 'INVALID_GRADE_PROJECTION', student_id: state.student_id });
        continue;
      }
      const adjusted = items.map((item, j) => {
        const next = rubric.lines[j];
        const override = next.fmt === 'objective' && item.earned_x100 > 0;
        return { ...item, earned_x100: override ? next.cap_x100 : item.earned_x100 };
      });
      try {
        const grade = grading.gradeSubmission(rubric.lines, [], adjusted);
        projections.push({ state, grade, input_hash: await gradeHash(grade.items) });
      } catch (error) {
        if (error.code !== 'INVALID_MARK') throw error;
        blockers.push({ code: 'EARNED_ABOVE_NEW_CAP', student_id: state.student_id,
          order_nos: adjusted.filter((item, j) => item.earned_x100 > rubric.lines[j].cap_x100).map(item => item.order_no) });
      }
    }
    if (new TextEncoder().encode(JSON.stringify(projections.map(p => p.grade.items))).length > MAX_MARK_BYTES)
      blockers.push({ code: 'GRADE_STAGED_RESYNC_REQUIRED' });
  }
  const to = noChange ? paper.active_v : rubric?.mode === 'actual100' ? version.next : null;
  const plan_hash = await gradeHash([a, paper.active_v, from.hash, paper.epoch, to, rubric?.hash ?? null,
    cohort.recipients, cohort.states.map(stateVersion), blockers]);
  return {
    response: { success: true, plan_hash, from_v: paper.active_v, to_v: to, paper_epoch: paper.epoch,
      impact: { recipient_count: cohort.recipients.length, changes, students: projections.map(({ state, grade }) => ({
        student_id: state.student_id, from_earned_x100: state.earned_x100, to_earned_x100: grade.earned_x100,
        missing_count: grade.missing_count,
      })) }, blockers, no_change: noChange },
    cohort, rubric, projections,
  };
}

function cohortGuard(assignment, paper, cohort, teacher) {
  const { predicate, binds } = gradingGuard(assignment, paper, cohort.states, teacher, { recipient: false });
  return {
    predicate: `${predicate}
      AND (SELECT COUNT(*) FROM exam_grade_head WHERE a=?)=?
      AND (SELECT COUNT(*) FROM class_exam_assignment_recipients WHERE assignment_id=?)=?
      AND NOT EXISTS (SELECT value FROM json_each(?) EXCEPT
        SELECT student_id FROM class_exam_assignment_recipients WHERE assignment_id=?)
      AND NOT EXISTS (SELECT 1 FROM exam_sessions WHERE assignment_id=? AND grade_active IS NULL)`,
    binds: [...binds, assignment.id, cohort.states.length, assignment.id, cohort.recipients.length,
      JSON.stringify(cohort.recipients), assignment.id, assignment.id],
  };
}

async function newJobMutation(db, teacher, a, input, request) {
  const key = input.client_mutation_id;
  if (typeof key !== 'string' || !/^[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}$/i.test(key))
    gradeError('GRADE_CLIENT_UPGRADE_REQUIRED', 428);
  const mutation = { actor: 'teacher:' + teacher.id, scope: JSON.stringify([a, 'grading_jobs']), key: key.toLowerCase(),
    hash: await gradeHash(request), status: 200, at: new Date().toISOString() };
  return { mutation, prior: await lookupGradeReceipt(db, mutation) };
}

async function requireJobAccess(env, teacher, assignment, studentIds, jobId) {
  await requireGradingTeacher(env, teacher, assignment);
  const ids = new Set(studentIds);
  if (jobId) {
    const { results } = await env.DB.prepare(`SELECT r.t FROM exam_grade_job_row r
      JOIN exam_grade_job j ON j.id=r.job WHERE j.id=? AND j.a=?`).bind(jobId, assignment.id).all();
    for (const { t } of results) ids.add(t);
  }
  const students = [...ids];
  for (let i = 0; i < students.length; i += 80) {
    const chunk = students.slice(i, i + 80);
    if ((await canAccessStudentsBatch(teacher, chunk, env)).size !== chunk.length)
      gradeError('FORBIDDEN', 403);
  }
}

function impactStudents(result) {
  return (result.impact?.students || []).map(student => student.student_id);
}

async function jobReplay(env, assignment, teacher, mutation, stored) {
  const receipt = JSON.parse(stored.receipt);
  await requireJobAccess(env, teacher, assignment, impactStudents(receipt), receipt.job_id);
  const current = await env.DB.prepare('SELECT * FROM exam_grade_paper WHERE a=?').bind(assignment.id).first();
  if (stored.req_hash !== mutation.hash) gradeError('MUTATION_KEY_REUSED', 409, { current });
  return { ...receipt, replayed: true, current };
}

function createJobStatements(db, a, job, mutation, rows) {
  return [
    db.prepare(`INSERT INTO exam_grade_job(id,a,kind,op_key,from_v,to_v,state,plan_hash,owner,manifest)
      VALUES (?,?,?,?,?,?,'applied',?,?,?)`)
      .bind(job.id, a, job.kind, JSON.stringify([a, mutation.actor, mutation.key]), job.from, job.to,
        job.planHash, mutation.actor, JSON.stringify(job.manifest)),
    db.prepare(`INSERT INTO exam_grade_job_row(job,t,old_sid,new_sid,base_rev,base_round,input_hash,phase)
      SELECT ?,json_extract(value,'$.after.student_id'),json_extract(value,'$.before.sid'),json_extract(value,'$.after.sid'),
        json_extract(value,'$.before.revision'),json_extract(value,'$.before.round_no'),json_extract(value,'$.after.input_hash'),'ready'
      FROM json_each(?)`).bind(job.id, JSON.stringify(rows)),
  ];
}

async function commitJob(env, assignment, paper, teacher, mutation, cohort, job, rows, changes, projections = []) {
  const db = env.DB, a = assignment.id;
  const { predicate, binds } = cohortGuard(assignment, paper, cohort, teacher);
  const batch = [mutationStatement(db, mutation, predicate, binds)];
  if (job) {
    batch.push(...changes, ...createJobStatements(db, a, job, mutation, rows),
      db.prepare('UPDATE exam_grade_paper SET active_v=?,epoch=epoch+1 WHERE a=?').bind(job.to, a),
      ...gradeHeadStatements(db, a, rows.map(row => row.after)),
      gradeEventsStatement(db, a, rows, mutation, { role: 'teacher', id: String(teacher.id) }),
      gradeAssertion(db, a, rows.map(row => row.after), projections));
  }
  try { await db.batch(batch); }
  catch (error) {
    await requireGradingTeacher(env, teacher, assignment);
    const stored = await lookupGradeReceipt(db, mutation);
    if (stored) return jobReplay(env, assignment, teacher, mutation, stored);
    if (!String(error.message).includes('guard_ok')) throw error;
    const current = await db.prepare('SELECT * FROM exam_grade_paper WHERE a=?').bind(a).first();
    gradeError('RESYNC_PLAN_STALE', 409, { current });
  }
  return { ...mutation.receipt, current: await db.prepare('SELECT * FROM exam_grade_paper WHERE a=?').bind(a).first() };
}

function setSessionActivity(db, ids, active) {
  return db.prepare('UPDATE exam_sessions SET grade_active=? WHERE id IN (SELECT value FROM json_each(?))')
    .bind(active, JSON.stringify(ids));
}

export async function applyResync(env, assignment, paper, teacher, input) {
  const db = env.DB, a = assignment.id;
  const { mutation, prior } = await newJobMutation(db, teacher, a, input,
    ['resync', input.plan_hash ?? null, input.original_payload_json?.questions]);
  if (prior) return jobReplay(env, assignment, teacher, mutation, prior);
  const { response, cohort, rubric, projections } = await previewResync(env, assignment, paper, input);
  await requireJobAccess(env, teacher, assignment, cohort.states.map(state => state.student_id));
  if (response.blockers.length) gradeError('RESYNC_BLOCKED', 422, { blockers: response.blockers });
  if (input.plan_hash !== response.plan_hash) gradeError('RESYNC_PLAN_STALE', 409, { current: paper });
  mutation.receipt = response;
  if (response.no_change) return commitJob(env, assignment, paper, teacher, mutation, cohort, null, [], []);
  const rows = [], copies = [];
  for (const { state, grade, input_hash } of projections) {
    const sid = `ex_${crypto.randomUUID()}`;
    const after = { ...state, sid, input_hash, revision: state.revision + 1, rubric_v: response.to_v,
      paper_epoch: paper.epoch + 1, score: grade.official_score, earned_x100: grade.earned_x100, missing_count: grade.missing_count };
    rows.push({ before: { ...state, paper_epoch: paper.epoch }, after, op: 'resync' });
    copies.push({ ...grade, sid, input_hash, t: state.student_id, create: true, attempt: state.attempt,
      round_no: state.round_no, rubric_v: response.to_v, pack_id: assignment.pack_id ?? null });
  }
  const job = { id: `eg_${crypto.randomUUID()}`, kind: 'resync', from: response.from_v, to: response.to_v,
    planHash: response.plan_hash, manifest: { ...response, after_epoch: paper.epoch + 1 } };
  mutation.receipt = { ...response, job_id: job.id, state: 'applied' };
  const changes = [
    ...gradeRubricStatements(db, a, job.to, rubric),
    ...(copies.length ? [setSessionActivity(db, rows.map(row => row.before.sid), 0),
      ...gradeProjectionStatements(db, a, copies)] : []),
  ];
  return commitJob(env, assignment, paper, teacher, mutation, cohort, job, rows, changes, copies);
}

export async function readGradingJob(env, assignment, teacher, id) {
  const job = await env.DB.prepare('SELECT * FROM exam_grade_job WHERE a=? AND id=?').bind(assignment.id, id).first();
  if (!job) gradeError('GRADE_JOB_NOT_FOUND', 404);
  const manifest = JSON.parse(job.manifest);
  await requireJobAccess(env, teacher, assignment, impactStudents(manifest), job.id);
  return { ...job, manifest };
}

export async function rollbackResync(env, assignment, paper, teacher, original, input) {
  const db = env.DB, a = assignment.id;
  const { mutation, prior } = await newJobMutation(db, teacher, a, input, ['rollback', original.id]);
  if (prior) return jobReplay(env, assignment, teacher, mutation, prior);
  if (original.kind !== 'resync' || original.state !== 'applied' || paper.mode !== 'actual100' ||
      paper.active_v !== original.to_v || paper.epoch !== original.manifest.after_epoch)
    gradeError('ROLLBACK_CONFLICT', 409, { current: paper });
  const cohort = await assignmentCohort(db, a);
  await requireJobAccess(env, teacher, assignment, cohort.states.map(state => state.student_id));
  const { results: saved } = await db.prepare(`SELECT j.*,p.v AS old_v,p.input_hash AS old_hash,p.earned_x100,p.missing AS missing_count,
    s.score,s.grade_active AS old_active
    FROM exam_grade_job_row j JOIN exam_grade_projection p ON p.sid=j.old_sid
    JOIN exam_sessions s ON s.id=p.sid WHERE j.job=?`).bind(original.id).all();
  const byStudent = new Map(saved.map(row => [row.t, row]));
  const active = cohort.states.filter(row => row.state === 'submitted');
  const conflicts = active.filter(state => {
    const row = byStudent.get(state.student_id);
    return !row || state.revision !== row.base_rev + 1 || state.round_no !== row.base_round ||
      state.sid !== row.new_sid || state.input_hash !== row.input_hash || row.old_active !== 0 || row.old_v !== original.from_v;
  });
  if (cohort.legacy || cohort.states.some(row => row.state === 'legacy_hold') || active.length !== saved.length || conflicts.length)
    gradeError('ROLLBACK_CONFLICT', 409, { current: paper, students: conflicts.map(gradeCurrent) });
  const rows = [];
  for (const state of active) {
    const old = byStudent.get(state.student_id);
    const after = { ...state, sid: old.old_sid, input_hash: old.old_hash, revision: state.revision + 1,
      rubric_v: old.old_v, paper_epoch: paper.epoch + 1, score: old.score,
      earned_x100: old.earned_x100, missing_count: old.missing_count };
    rows.push({ before: { ...state, paper_epoch: paper.epoch }, after, op: 'rollback' });
  }
  const job = { id: `eg_${crypto.randomUUID()}`, kind: 'rollback', from: paper.active_v, to: original.from_v,
    planHash: await gradeHash([original.id, paper.epoch, rows.map(row => stateVersion(row.before))]),
    manifest: { source_job_id: original.id, after_epoch: paper.epoch + 1 } };
  mutation.receipt = { success: true, job_id: job.id, state: 'applied', from_v: job.from, to_v: job.to, plan_hash: job.planHash };
  return commitJob(env, assignment, paper, teacher, mutation, cohort, job, rows, rows.length ? [
    setSessionActivity(db, rows.map(row => row.before.sid), 0),
    setSessionActivity(db, rows.map(row => row.after.sid), 1),
  ] : []);
}
