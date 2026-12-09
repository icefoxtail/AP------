import grading from '../../../../archive/exam-grading.js';
import { loadBlueprintSourceVerification, validateOriginalSnapshot } from './archive2-questions.js';
import {
  compareStudentIds, gradeAssertion, gradeCurrent, gradeError, gradeEventsStatement, gradeHash, gradeHeadStatements,
  gradeProjectionStatements, gradingGuard, loadGradingItems, loadGradingLines, lookupGradeReceipt, mutationStatement,
  requireGradingTeacher,
} from './exam-grading-store.js';
import { gradeRubricStatements, gradeSourceFile, isActualGradeSource, prepareGradeRubric } from './exam-grading-rubric.js';
import { canAccessStudentsBatch } from './foundation-db.js';

const MAX_RECIPIENTS = 50;
const MAX_MARK_BYTES = 700_000;
const MAX_SINGLE_MARKS = 2_000;
const STUDENT_CHUNK = 10;

async function assignmentCohort(db, a) {
  const [roster, heads, legacy] = await db.batch([
    db.prepare('SELECT student_id FROM class_exam_assignment_recipients WHERE assignment_id=?').bind(a),
    db.prepare(`SELECT h.*,p.attempt,p.v AS rubric_v,p.input_hash,p.missing AS missing_count,p.earned_x100,s.score
      FROM exam_grade_head h LEFT JOIN exam_grade_projection p ON p.sid=h.sid
      LEFT JOIN exam_sessions s ON s.id=h.sid WHERE h.a=?`).bind(a),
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
  return [s.student_id, s.round_no, s.revision, s.sid, s.input_hash, s.state];
}

async function resyncMarks(db, states, lines) {
  const { results } = await db.prepare(`SELECT session_id,order_no,earned_x100,input_role,input_actor,input_at
    FROM assessment_result_items WHERE session_id IN (SELECT value FROM json_each(?))
    ORDER BY session_id,order_no`).bind(JSON.stringify(states.map(state => state.sid))).all();
  const bySession = new Map();
  for (const item of results) {
    if (!bySession.has(item.session_id)) bySession.set(item.session_id, []);
    bySession.get(item.session_id).push(item);
  }
  return Promise.all(states.map(async state => {
    const items = bySession.get(state.sid) ?? [];
    if (items.length !== lines.length || items.some((item, j) => item.order_no !== lines[j].order_no))
      return { blocker: { code: 'INVALID_GRADE_PROJECTION', student_id: state.student_id } };
    const adjusted = items.map((item, j) => {
      const next = lines[j];
      return { ...item, earned_x100: next.fmt === 'objective' && item.earned_x100 > 0 ? next.cap_x100 : item.earned_x100 };
    });
    const above = adjusted.filter((item, j) => item.earned_x100 > lines[j].cap_x100);
    if (above.length) return { blocker: { code: 'EARNED_ABOVE_NEW_CAP', student_id: state.student_id,
      order_nos: above.map(item => item.order_no) } };
    try {
      const grade = grading.gradeSubmission(lines, [], adjusted);
      return { state, grade, input_hash: await gradeHash(grade.items) };
    } catch (error) {
      if (error.code !== 'INVALID_MARK') throw error;
      return { blocker: { code: 'INVALID_GRADE_PROJECTION', student_id: state.student_id } };
    }
  }));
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
  const revalidate = paper.mode === 'blocked';
  if (!revalidate && paper.mode !== 'actual100') gradeError('GRADE_RUBRIC_UNAVAILABLE', 409, { current: paper });
  const db = env.DB, a = assignment.id;
  const [from, lines, version, cohort] = await Promise.all([
    db.prepare(`SELECT s.hash,json_extract(r.lineage_json,'$.file') AS file FROM exam_grade_rubric r JOIN exam_grade_seal s USING(a,v)
      WHERE r.a=? AND r.v=?`).bind(a, paper.active_v).first(),
    loadGradingLines(db, a, paper.active_v),
    db.prepare('SELECT COALESCE(MAX(v),0)+1 AS next FROM exam_grade_rubric WHERE a=?').bind(a).first(),
    assignmentCohort(db, a),
  ]);
  const blockers = [];
  if (cohort.legacy || cohort.states.some(row => row.state === 'legacy_hold'))
    blockers.push({ code: 'LEGACY_HOLD_REVIEW_REQUIRED' });
  const file = revalidate ? await gradeSourceFile(db, assignment, paper) : from?.file;
  let rubric;
  if (typeof file !== 'string' || !file || file.startsWith('MIXED:') || file.split('/').some(part => part === '..' || part === '.')) {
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

  if (revalidate && rubric?.mode === 'actual100') {
    const { results } = await db.prepare(`SELECT order_no,question_uid FROM class_exam_assignment_questions
      WHERE assignment_id=? AND resolution_status='VERIFIED'`).bind(a).all();
    for (const row of results) {
      if (rubric.lines[row.order_no - 1]?.uid !== row.question_uid)
        blockers.push({ code: 'SOURCE_QUESTION_CHANGED', order_no: row.order_no });
    }
    if (!blockers.length) changes.push(...rubric.lines.map(line => ({ order_no: line.order_no, to_x100: line.cap_x100 })));
  }

  const projections = [];
  let markBytes = 0;
  let markCount = 0;
  let staged = !revalidate && (cohort.recipients.length > MAX_RECIPIENTS || cohort.states.length > MAX_RECIPIENTS);
  const noChange = !blockers.length && changes.length === 0;
  if (!blockers.length && !noChange) {
    const submitted = cohort.states.filter(row => row.state === 'submitted');
    for (let i = 0; i < submitted.length; i += STUDENT_CHUNK) {
      const chunk = submitted.slice(i, i + STUDENT_CHUNK).filter(state => {
        if (state.rubric_v === paper.active_v) return true;
        blockers.push({ code: 'INVALID_GRADE_PROJECTION', student_id: state.student_id });
        return false;
      });
      for (const result of await resyncMarks(db, chunk, rubric.lines)) {
        if (result.blocker) {
          blockers.push(result.blocker);
          continue;
        }
        const { items, ...summary } = result.grade;
        markCount += items.length;
        markBytes += new TextEncoder().encode(JSON.stringify(items)).length + 52 * items.length;
        if (!staged && (markCount > MAX_SINGLE_MARKS || markBytes > MAX_MARK_BYTES)) {
          staged = true;
          for (const existing of projections) delete existing.grade.items;
        }
        projections.push(staged ? { ...result, grade: summary } : result);
      }
    }
  }
  const to = noChange ? paper.active_v : rubric?.mode === 'actual100' ? version.next : null;
  const plan_hash = await gradeHash([a, paper.active_v, from?.hash ?? paper.reason, paper.epoch, to, rubric?.hash ?? null,
    cohort.recipients, cohort.states.map(stateVersion), projections.map(row => row.input_hash), staged, blockers]);
  return {
    response: { success: true, plan_hash, from_v: paper.active_v, to_v: to, paper_epoch: paper.epoch,
      impact: { recipient_count: cohort.recipients.length, changes, students: projections.map(({ state, grade }) => ({
        student_id: state.student_id, from_earned_x100: state.earned_x100, to_earned_x100: grade.earned_x100,
        missing_count: grade.missing_count,
      })) }, blockers, no_change: noChange, staged },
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

export async function requireJobAccess(env, teacher, assignment, studentIds, jobId) {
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
  if (receipt.staged && receipt.job_id)
    return { ...receipt, ...await stagedStatus(env.DB, assignment.id, receipt.job_id), replayed: true };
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
      db.prepare("UPDATE exam_grade_paper SET mode='actual100',active_v=?,reason=NULL,epoch=epoch+1 WHERE a=?").bind(job.to, a),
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
  if (response.staged)
    return startStagedResync(env, assignment, paper, teacher, mutation, cohort, rubric, projections, response);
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

async function runFencedBatch(db, statements, code = 'RESYNC_PLAN_STALE') {
  try { return await db.batch(statements); }
  catch (error) {
    if (!/guard_ok|CHECK constraint failed: ok=1/.test(error.message)) throw error;
    gradeError(code, 409);
  }
}

function assertJob(db, predicate, ...binds) {
  return db.prepare(`INSERT INTO exam_grade_assert(ok) SELECT CASE WHEN ${predicate} THEN 1 ELSE 0 END`).bind(...binds);
}

async function startStagedResync(env, assignment, paper, teacher, mutation, cohort, rubric, projections, response) {
  const db = env.DB, a = assignment.id;
  const id = `eg_${crypto.randomUUID()}`;
  const manifest = { ...response, after_epoch: paper.epoch + 2, recipients: cohort.recipients,
    heads: cohort.states.map(stateVersion) };
  mutation.receipt = { ...response, job_id: id, state: 'running' };
  const { predicate, binds } = cohortGuard(assignment, paper, cohort, teacher);
  try {
    await runFencedBatch(db, [
      mutationStatement(db, mutation, predicate, binds),
      ...gradeRubricStatements(db, a, response.to_v, rubric),
      db.prepare(`INSERT INTO exam_grade_job(id,a,kind,op_key,from_v,to_v,state,plan_hash,fence,owner,manifest)
        VALUES (?,?,'resync',?,?,?,'running',?,1,?,?)`)
        .bind(id, a, JSON.stringify([a, mutation.actor, mutation.key]), response.from_v, response.to_v,
          response.plan_hash, mutation.actor, JSON.stringify(manifest)),
      db.prepare(`INSERT INTO exam_grade_job_row(job,t,old_sid,base_rev,base_round,input_hash,phase)
        SELECT ?,json_extract(value,'$[0]'),json_extract(value,'$[1]'),json_extract(value,'$[2]'),
          json_extract(value,'$[3]'),json_extract(value,'$[4]'),'todo' FROM json_each(?)`)
        .bind(id, JSON.stringify(projections.map(({ state, input_hash }) =>
          [state.student_id, state.sid, state.revision, state.round_no, input_hash]))),
      db.prepare("UPDATE exam_grade_paper SET mode='resyncing',job_id=?,epoch=epoch+1 WHERE a=?").bind(id, a),
    ]);
  } catch (error) {
    const stored = await lookupGradeReceipt(db, mutation);
    if (stored) return jobReplay(env, assignment, teacher, mutation, stored);
    throw error;
  }
  return { ...response, ...await stagedStatus(db, a, id) };
}

async function stagedStatus(db, a, id) {
  const [job, current, count] = await db.batch([
    db.prepare('SELECT state,plan_hash,from_v,to_v FROM exam_grade_job WHERE id=? AND a=?').bind(id, a),
    db.prepare('SELECT * FROM exam_grade_paper WHERE a=?').bind(a),
    db.prepare(`SELECT COUNT(*) AS total, COALESCE(SUM(phase='ready'),0) AS ready
      FROM exam_grade_job_row WHERE job=?`).bind(id),
  ]);
  return { success: true, staged: true, job_id: id, ...job.results[0], progress: count.results[0], current: current.results[0] };
}

const jobLock = `EXISTS(SELECT 1 FROM exam_grade_job j JOIN exam_grade_paper g ON g.a=j.a AND g.job_id=j.id
  WHERE j.id=? AND j.fence=? AND j.state=? AND g.mode='resyncing' AND g.active_v=j.from_v)`;

async function claimStagedJob(db, job, state, teacher) {
  // A later claim supersedes any stalled request. Every write batch verifies the claim.
  const next = await db.prepare(`UPDATE exam_grade_job SET state=?,fence=fence+1,owner=?
    WHERE id=? AND ${jobLock} RETURNING fence`)
    .bind(state, 'teacher:' + teacher.id, job.id, job.id, job.fence, job.state).first();
  if (!next) gradeError('GRADE_JOB_FENCE_CHANGED', 409);
  return [job.id, next.fence, state];
}

async function checkStagedCohort(db, a, job) {
  const cohort = await assignmentCohort(db, a);
  if (cohort.legacy || JSON.stringify(cohort.states.map(stateVersion)) !== JSON.stringify(job.manifest.heads) ||
      JSON.stringify(cohort.recipients) !== JSON.stringify(job.manifest.recipients))
    gradeError('RESYNC_PLAN_STALE', 409);
  return cohort;
}

export async function resumeResync(env, assignment, teacher, id, input) {
  const db = env.DB, a = assignment.id;
  const job = await readGradingJob(env, assignment, teacher, id);
  if (job.kind !== 'resync' || !job.manifest.staged || input.plan_hash !== job.plan_hash)
    gradeError('RESYNC_PLAN_STALE', 409);
  if (job.state === 'applied') return stagedStatus(db, a, id);
  if (job.state !== 'running' || assignment.cancelled_at) gradeError('RESYNC_PLAN_STALE', 409);
  const lock = await claimStagedJob(db, job, 'running', teacher);
  const { results: pending } = await db.prepare(`SELECT * FROM exam_grade_job_row WHERE job=? AND phase='todo'
    ORDER BY t LIMIT ?`).bind(id, STUDENT_CHUNK).all();
  if (!pending.length) {
    await publishStagedResync(db, assignment, teacher, job, lock);
    return stagedStatus(db, a, id);
  }
  const rows = new Map(pending.map(row => [row.t, row]));
  const storedLines = await loadGradingLines(db, a, job.to_v);
  const lines = storedLines.map(line => ({ order_no: line.n, cap_x100: line.cap, fmt: line.fmt }));
  const states = (await assignmentCohort(db, a)).states.filter(state => rows.has(state.student_id));
  const marks = await resyncMarks(db, states, lines);
  if (marks.length !== pending.length || marks.some(({ state, blocker, input_hash }) => {
    if (blocker) return true;
    const row = rows.get(state.student_id);
    return state.revision !== row.base_rev || state.round_no !== row.base_round || state.sid !== row.old_sid ||
      state.state !== 'submitted' || state.rubric_v !== job.from_v || row.input_hash !== input_hash;
  })) gradeError('RESYNC_PLAN_STALE', 409);
  const copies = marks.map(({ state, grade, input_hash }) => ({ ...grade, input_hash,
    sid: `ex_${crypto.randomUUID()}`, t: state.student_id, create: true, staged: true, attempt: state.attempt,
    round_no: state.round_no, rubric_v: job.to_v, pack_id: assignment.pack_id ?? null }));
  const paper = { mode: 'resyncing', active_v: job.from_v, epoch: job.manifest.paper_epoch + 1 };
  const guard = gradingGuard(assignment, paper, states, teacher, { recipient: false });
  await runFencedBatch(db, [
    assertJob(db, `${jobLock} AND ${guard.predicate}`, ...lock, ...guard.binds),
    ...gradeProjectionStatements(db, a, copies),
    db.prepare(`UPDATE exam_grade_job_row AS r SET phase='ready',new_sid=json_extract(x.value,'$.sid')
      FROM json_each(?) x WHERE r.job=? AND r.phase='todo' AND r.t=json_extract(x.value,'$.t')`)
      .bind(JSON.stringify(copies.map(({ t, sid }) => ({ t, sid }))), id),
  ]);
  return stagedStatus(db, a, id);
}

async function publishStagedResync(db, assignment, teacher, job, lock) {
  const a = assignment.id, id = job.id;
  const cohort = await checkStagedCohort(db, a, job);
  const paper = { mode: 'resyncing', active_v: job.from_v, epoch: job.manifest.paper_epoch + 1 };
  const guard = cohortGuard(assignment, paper, cohort, teacher);
  const { results: ready } = await db.prepare(`SELECT r.*,p.earned_x100,p.missing,s.score
    FROM exam_grade_job_row r JOIN exam_grade_projection p ON p.sid=r.new_sid
    JOIN exam_sessions s ON s.id=p.sid WHERE r.job=? ORDER BY r.t`).bind(id).all();
  const heads = new Map(cohort.states.map(state => [state.student_id, state]));
  const events = ready.map(row => {
    const state = heads.get(row.t);
    if (!state) gradeError('RESYNC_PLAN_STALE', 409);
    return { before: { ...state, paper_epoch: job.manifest.paper_epoch }, op: 'resync',
      after: { ...state, sid: row.new_sid, revision: row.base_rev + 1, rubric_v: job.to_v,
        paper_epoch: job.manifest.after_epoch, earned_x100: row.earned_x100, missing_count: row.missing,
        score: row.score, input_hash: row.input_hash } };
  });
  await runFencedBatch(db, [
    assertJob(db, `${jobLock} AND ${guard.predicate}
      AND (SELECT COUNT(*) FROM exam_grade_job_row WHERE job=?)=?
      AND NOT EXISTS(SELECT 1 FROM exam_grade_head h WHERE h.a=? AND h.state='submitted' AND NOT EXISTS(
        SELECT 1 FROM exam_grade_job_row r WHERE r.job=? AND r.t=h.t))
      AND NOT EXISTS(SELECT 1 FROM exam_grade_job_row r WHERE r.job=? AND NOT EXISTS(
        SELECT 1 FROM exam_grade_head h
        JOIN exam_sessions old ON old.id=r.old_sid AND old.grade_active=1 AND old.grade_staged=0
        JOIN exam_sessions new ON new.id=r.new_sid AND new.grade_active=0 AND new.grade_staged=1
        JOIN exam_grade_projection p ON p.sid=new.id AND p.a=h.a AND p.t=h.t AND p.v=? AND p.input_hash=r.input_hash
        WHERE h.a=? AND h.t=r.t AND h.state='submitted' AND h.sid=r.old_sid
          AND h.revision=r.base_rev AND h.round_no=r.base_round AND p.round_no=r.base_round AND r.phase='ready'))`,
      ...lock, ...guard.binds, id, ready.length, a, id, id, job.to_v, a),
    db.prepare('UPDATE exam_sessions SET grade_active=0 WHERE id IN (SELECT old_sid FROM exam_grade_job_row WHERE job=?)').bind(id),
    db.prepare(`UPDATE exam_sessions SET grade_active=1,grade_staged=0
      WHERE id IN (SELECT new_sid FROM exam_grade_job_row WHERE job=?)`).bind(id),
    db.prepare(`UPDATE exam_grade_head AS h SET sid=r.new_sid,revision=h.revision+1
      FROM exam_grade_job_row r WHERE h.a=? AND h.t=r.t AND r.job=?`).bind(a, id),
    db.prepare("UPDATE exam_grade_paper SET mode='actual100',active_v=?,job_id=NULL,epoch=epoch+1 WHERE a=?").bind(job.to_v, a),
    db.prepare("UPDATE exam_grade_job SET state='applied' WHERE id=?").bind(id),
    gradeEventsStatement(db, a, events, { key: id, at: new Date().toISOString() }, { role: 'teacher', id: String(teacher.id) }),
    gradeAssertion(db, a, events.map(row => row.after)),
  ]);
}

async function abortStagedResync(env, assignment, teacher, job) {
  const db = env.DB, id = job.id, a = assignment.id;
  if (job.state === 'aborted') return stagedStatus(db, a, id);
  const lock = await claimStagedJob(db, job, 'aborting', teacher);
  const { results } = await db.prepare(`SELECT new_sid FROM exam_grade_job_row
    WHERE job=? AND phase='ready' ORDER BY t LIMIT ?`).bind(id, STUDENT_CHUNK).all();
  const ids = JSON.stringify(results.map(row => row.new_sid));
  const targets = 'SELECT value FROM json_each(?)';
  const cleanup = results.length ? [
    assertJob(db, `NOT EXISTS(SELECT 1 FROM json_each(?) x WHERE NOT EXISTS(
      SELECT 1 FROM exam_sessions WHERE id=x.value AND assignment_id=? AND grade_active=0 AND grade_staged=1))`, ids, a),
    db.prepare(`UPDATE exam_grade_job_row SET phase='skipped',new_sid=NULL WHERE job=? AND new_sid IN (${targets})`).bind(id, ids),
    db.prepare(`DELETE FROM wrong_answers WHERE session_id IN (${targets})`).bind(ids),
    db.prepare(`DELETE FROM assessment_result_items WHERE session_id IN (${targets})`).bind(ids),
    db.prepare(`DELETE FROM exam_grade_projection WHERE sid IN (${targets})`).bind(ids),
    db.prepare(`DELETE FROM exam_sessions WHERE id IN (${targets})`).bind(ids),
  ] : [
    assertJob(db, "NOT EXISTS(SELECT 1 FROM exam_grade_job_row WHERE job=? AND new_sid IS NOT NULL)", id),
    db.prepare("UPDATE exam_grade_job_row SET phase='skipped' WHERE job=? AND phase='todo'").bind(id),
    db.prepare("UPDATE exam_grade_paper SET mode='actual100',job_id=NULL,epoch=epoch+1 WHERE a=?").bind(a),
    db.prepare("UPDATE exam_grade_job SET state='aborted' WHERE id=?").bind(id),
  ];
  await runFencedBatch(db, [assertJob(db, jobLock, ...lock), ...cleanup]);
  return stagedStatus(db, a, id);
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
  const { mutation, prior } = await newJobMutation(db, teacher, a, input, [input.abort ? 'abort' : 'rollback', original.id]);
  if (prior) return jobReplay(env, assignment, teacher, mutation, prior);
  if (original.kind === 'resync' && original.manifest.staged && ['running', 'aborting', 'aborted'].includes(original.state))
    return abortStagedResync(env, assignment, teacher, original);
  if (assignment.cancelled_at) gradeError('FORBIDDEN', 403);
  if (input.abort) gradeError('ROLLBACK_CONFLICT', 409, { current: paper });
  if (original.kind !== 'resync' || original.from_v == null || original.state !== 'applied' || paper.mode !== 'actual100' ||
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
