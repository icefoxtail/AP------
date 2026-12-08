import { createHash } from 'node:crypto';
import grading from '../../archive/exam-grading.js';
import { gradeAssertion, gradeEventsStatement, gradeHash, gradeHeadStatements, gradeProjectionStatements } from
  '../../apmath/worker-backup/worker/helpers/exam-grading-store.js';
import { GRADE_RULE, isActualGradeSource, issueGradePaperStatements, prepareGradeRubric } from
  '../../apmath/worker-backup/worker/helpers/exam-grading-rubric.js';

const actor = { role: 'system', id: 'grade-backfill' };
const hash = value => createHash('sha256').update(JSON.stringify(value)).digest('hex');
const all = (db, sql, ...args) => db.prepare(sql).all(...args);
const one = (db, sql, ...args) => db.prepare(sql).get(...args) ?? null;
const run = (db, sql, ...args) => db.prepare(sql).run(...args);
const json = value => JSON.stringify(value);
const readJson = value => { try { return JSON.parse(value); } catch { return null; } };
const validHash = value => /^[a-f0-9]{64}$/.test(value ?? '');
const sourcePath = value => String(value ?? '').replace(/^exams\//, '');
const d1Statements = db => ({ prepare: sql => ({ bind: (...args) => ({ run: () => run(db, sql, ...args) }) }) });

async function transaction(db, write, work) {
  db.exec(write ? 'BEGIN IMMEDIATE' : 'BEGIN');
  try {
    const result = await work();
    db.exec('COMMIT');
    return result;
  } catch (error) {
    db.exec('ROLLBACK');
    throw error;
  }
}

function readInput(db, sid) {
  return {
    session: one(db, 'SELECT * FROM exam_sessions WHERE id=?', sid),
    items: all(db, 'SELECT * FROM assessment_result_items WHERE session_id=? ORDER BY order_no,id', sid),
    wrongs: all(db, 'SELECT * FROM wrong_answers WHERE session_id=? ORDER BY id', sid),
  };
}

function annotations(db, sid) {
  return {
    cases: all(db, 'SELECT * FROM exam_grade_case WHERE sid=? ORDER BY a,t', sid),
    unlinked: one(db, 'SELECT * FROM exam_grade_unlinked WHERE sid=?', sid),
  };
}

function head(db, a, t) {
  return one(db, 'SELECT * FROM exam_grade_head WHERE a=? AND t=?', a, t);
}

async function assignmentEvidence(db, a) {
  const assignment = one(db, 'SELECT * FROM class_exam_assignments WHERE id=?', a);
  if (!assignment) return null;
  const paper = one(db, 'SELECT * FROM exam_grade_paper WHERE a=?', a);
  if (paper?.mode === 'blocked') return { assignment, paper, problem: 'PAPER_BLOCKED' };
  if (paper?.mode === 'resyncing') return { assignment, paper, problem: 'RESYNC_IN_PROGRESS' };
  if (paper) {
    const seal = one(db, `SELECT s.hash,r.rule,r.lineage_json FROM exam_grade_seal s
      JOIN exam_grade_rubric r USING(a,v) WHERE s.a=? AND s.v=?`, a, paper.active_v);
    if (paper.active_v !== 1 || seal?.rule !== GRADE_RULE)
      return { assignment, paper, problem: 'LEGACY_RUBRIC_VERSION_AMBIGUOUS' };
    const file = readJson(seal.lineage_json)?.file;
    const lines = all(db, `SELECT n AS order_no,uid,file,fmt,cap AS cap_x100,proof
      FROM exam_grade_line WHERE a=? AND v=? ORDER BY n`, a, paper.active_v)
      .map(line => ({ ...line, proof: readJson(line.proof) }));
    if (isActualGradeSource({ file }) && lines.length === assignment.question_count &&
        lines.every((line, i) => line.order_no === i + 1 && line.file === file) &&
        lines.reduce((sum, line) => sum + line.cap_x100, 0) === 10000)
      return { assignment, paper, file, rubric: { lines, hash: seal.hash } };
    return { assignment, paper, problem: 'LEGACY_RUBRIC_VERSION_AMBIGUOUS' };
  }

  const snapshot = readJson(assignment.mixed_payload_json);
  const file = sourcePath(snapshot?.meta?.sourceArchiveFile);
  if (snapshot?.meta?.sourceKind !== 'archive2-original' || !isActualGradeSource({ file }) ||
      file.split('/').some(part => part === '.' || part === '..') || !validHash(assignment.archive2_snapshot_hash) ||
      !assignment.archive2_write_key || !Array.isArray(snapshot.questions) ||
      snapshot.questions.length !== assignment.question_count ||
      (!assignment.archive_file?.startsWith('MIXED:archive2-') && sourcePath(assignment.archive_file) !== file))
    return { assignment, paper, problem: 'FROZEN_SOURCE_MISSING' };

  const bridge = all(db, 'SELECT * FROM class_exam_assignment_questions WHERE assignment_id=? ORDER BY order_no', a);
  if (bridge.length !== snapshot.questions.length || bridge.some((row, i) => row.order_no !== i + 1 ||
      row.source_question_ordinal !== i + 1 || row.resolution_status !== 'VERIFIED' || !row.question_uid ||
      sourcePath(row.source_archive_file) !== file || !validHash(row.source_fingerprint)))
    return { assignment, paper, problem: 'VERIFIED_QUESTION_BRIDGE_MISSING' };
  const questions = [];
  for (const [i, question] of snapshot.questions.entries()) {
    const row = bridge[i];
    const fingerprint = question && hash({
      content: question.content ?? null, choices: Array.isArray(question.choices) ? question.choices : null,
      answer: question.answer ?? null, solution: question.solution ?? null, image: question.image ?? null,
    });
    if (fingerprint !== row.source_fingerprint ||
        (question.questionUid != null && question.questionUid !== row.question_uid))
      return { assignment, paper, problem: 'FROZEN_SOURCE_CONFLICT' };
    questions.push({ ...question, questionUid: row.question_uid, sourceArchiveFile: file,
      sourceOrdinal: i + 1, sourceFingerprint: row.source_fingerprint });
  }
  const rubric = await prepareGradeRubric(questions, { count: assignment.question_count, file,
    sourceHash: hash(snapshot.questions), lineage: { snapshot_hash: assignment.archive2_snapshot_hash } });
  return rubric.mode === 'actual100' ? { assignment, paper, file, rubric, bridge }
    : { assignment, paper, problem: 'PAPER_BLOCKED', reasons: rubric.reasons };
}

function points(value) {
  if (typeof value !== 'number' || !Number.isFinite(value)) return null;
  try { return grading.parsePointsToX100(String(value)); } catch { return null; }
}

function reconstruct(input, lines, a) {
  const { session, items, wrongs } = input;
  if (session.question_count !== lines.length || items.length !== lines.length)
    return { reason: items.length ? 'INCOMPLETE_ITEM_EVIDENCE' : 'ITEM_EVIDENCE_MISSING' };
  const wrongNos = new Set();
  for (const row of wrongs) {
    const n = Number(row.question_id);
    if (row.student_id !== session.student_id || !/^\d+$/.test(row.question_id) ||
        n < 1 || n > lines.length || wrongNos.has(n)) return { reason: 'WRONG_LIST_CONFLICT' };
    wrongNos.add(n);
  }
  const marks = [];
  for (const [i, item] of items.entries()) {
    const line = lines[i];
    const n = i + 1;
    if (item.order_no !== n || (item.assignment_id && item.assignment_id !== a) ||
        (item.student_id && item.student_id !== session.student_id) ||
        (item.class_id && item.class_id !== session.class_id) ||
        (item.source_question_uid && item.source_question_uid !== line.uid) ||
        (item.source_archive_file && sourcePath(item.source_archive_file) !== line.file) ||
        (item.source_question_ordinal != null && item.source_question_ordinal !== n) ||
        (item.source_fingerprint && item.source_fingerprint !== line.proof?.sourceFingerprint))
      return { reason: 'ITEM_IDENTITY_CONFLICT' };

    let earned = points(item.score);
    if (item.score != null && (earned === null || earned > line.cap_x100)) return { reason: 'ITEM_SCORE_OUT_OF_RANGE' };
    if (item.max_score != null && (points(item.max_score) === null || earned > points(item.max_score)))
      return { reason: 'ITEM_SCORE_OUT_OF_RANGE' };
    const status = item.result_status ?? (item.is_correct === 1 ? 'correct' : item.is_correct === 0 ? 'wrong' : null);
    const listedWrong = wrongNos.has(n);
    if (line.fmt === 'objective') {
      if (!['correct', 'wrong'].includes(status) || (item.is_correct != null && item.is_correct !== Number(status === 'correct')) ||
          (status === 'wrong') !== listedWrong ||
          (earned !== null && earned !== (status === 'correct' ? points(item.max_score) ?? line.cap_x100 : 0)))
        return { reason: 'OBJECTIVE_EVIDENCE_CONFLICT' };
      earned = status === 'correct' ? line.cap_x100 : 0;
    } else if (earned === null) {
      if (status !== 'unchecked' || item.is_correct !== null || listedWrong)
        return { reason: 'SUBJECTIVE_SCORE_UNKNOWN' };
    } else {
      const oldCap = points(item.max_score) ?? line.cap_x100;
      const expectedStatus = earned === 0 ? 'wrong' : earned === oldCap ? 'correct' : 'partial';
      const expectedCorrect = expectedStatus === 'partial' ? null : Number(expectedStatus === 'correct');
      // Legacy wrong lists could include partial credit. Full and zero credit have an unambiguous membership.
      if (status !== expectedStatus || (item.is_correct != null && item.is_correct !== expectedCorrect) ||
          (expectedStatus !== 'partial' && (expectedStatus === 'wrong') !== listedWrong))
        return { reason: 'SUBJECTIVE_SCORE_CONFLICT' };
    }
    marks.push({ order_no: n, earned_x100: earned, input_role: 'legacy_unknown', input_actor: null, input_at: null });
  }

  const grade = grading.gradeSubmission(lines, [], marks);
  const total = points(session.score);
  const uniform = Math.round((lines.length - wrongNos.size) / lines.length * 100) * 100;
  const binaryLegacy = items.every(item => item.score == null && ['correct', 'wrong'].includes(item.result_status));
  if ((session.score !== null && total === null) ||
      (grade.missing_count ? session.score !== null : total !== grade.earned_x100 && !(binaryLegacy && total === uniform)))
    return { reason: 'SESSION_TOTAL_CONFLICT' };
  return { grade };
}

function receipt(db, job, action) {
  const row = one(db, 'SELECT req_hash,receipt FROM exam_grade_mutation WHERE actor=? AND scope=? AND k=?',
    actor.id, json(['grade-backfill', job]), action);
  return row && { hash: row.req_hash, result: JSON.parse(row.receipt) };
}

function writeReceipt(db, job, action, digest, result, at) {
  run(db, `INSERT INTO exam_grade_mutation(actor,scope,k,req_hash,guard_ok,http,receipt,at)
    VALUES (?,?,?,?,1,200,?,?)`, actor.id, json(['grade-backfill', job]), action, digest, json(result), at);
}

async function buildPlan(db, job, assignmentFilter) {
  const sources = new Map();
  const candidates = [];
  const filter = assignmentFilter ? `AND (s.assignment_id=? OR EXISTS(
    SELECT 1 FROM assessment_result_items i WHERE i.session_id=s.id AND i.assignment_id=?))` : '';
  const sessions = all(db, `SELECT s.id FROM exam_sessions s WHERE grade_active IS NULL AND grade_staged=0 ${filter} ORDER BY s.id`,
    ...(assignmentFilter ? [assignmentFilter, assignmentFilter] : []));
  for (const { id } of sessions) {
    const input = readInput(db, id);
    const { session, items } = input;
    const direct = session.assignment_id || null;
    const references = [...new Set(items.map(item => item.assignment_id).filter(Boolean))].sort();
    const owners = [...new Set([direct, ...references].filter(Boolean))];
    const owner = direct ?? (owners.length === 1 ? owners[0] : null);
    if (owner && !sources.has(owner)) sources.set(owner, await assignmentEvidence(db, owner));
    const source = sources.get(owner);
    const a = source ? owner : null;
    const t = session.student_id;
    const stored = annotations(db, id);
    const priorHead = a ? head(db, a, t) : null;
    const recipient = a && one(db, 'SELECT 1 AS ok FROM class_exam_assignment_recipients WHERE assignment_id=? AND student_id=?', a, t);
    const owned = Boolean(recipient && session.class_id === source.assignment.class_id &&
      (direct === a || (owners.length === 1 && items.length === session.question_count &&
        items.every(item => item.assignment_id === a && item.student_id === t))));
    candidates.push({ id, a, t, input, owners, direct, stored, owned, priorHead, source });
  }

  const counts = new Map();
  for (const row of candidates) {
    for (const owner of row.owners) {
      const key = json([owner, row.t]);
      counts.set(key, (counts.get(key) ?? 0) + 1);
    }
  }
  const rows = [];
  for (const row of candidates) {
    const { id, a, t, input, source, stored, owned, owners, priorHead } = row;
    if (assignmentFilter && a && a !== assignmentFilter) continue;
    if (stored.unlinked || stored.cases.length) continue;
    if (source?.problem === 'RESYNC_IN_PROGRESS') {
      rows.push({ ...row, classification: 'blocked', reason: source.problem, skipped: true });
      continue;
    }
    const details = a ? {
      paper: source.paper, frozen: source.assignment.mixed_payload_json, bridge: source.bridge,
      seal: source.rubric?.hash, class_id: source.assignment.class_id, archive_file: source.assignment.archive_file,
    } : null;
    const inputHash = hash(input);
    const base = { ...row, inputHash, evidenceHash: hash([inputHash, details, owners, owned, priorHead]) };
    const add = (classification, reason, extra) => rows.push({ ...base, classification, reason, ...extra });
    if (source?.problem === 'PAPER_BLOCKED') add('blocked', source.problem);
    else if (owners.length > 1) add('needs_review', 'AMBIGUOUS_ASSIGNMENT');
    else if (!a) add('unrestorable', 'ASSIGNMENT_LINK_MISSING');
    else if (!owned || counts.get(json([a, t])) > 1 || priorHead)
      add('needs_review', !owned ? 'OWNER_UNPROVEN' : priorHead ? 'EXISTING_GRADE_HEAD' : 'DUPLICATE_SESSION');
    else if (input.session.archive_file && ![sourcePath(source.assignment.archive_file), source.file].includes(sourcePath(input.session.archive_file)))
      add('needs_review', 'SESSION_SOURCE_CONFLICT');
    else if (source.problem) add(source.problem.endsWith('MISSING') ? 'unrestorable' : 'needs_review', source.problem);
    else {
      const restored = reconstruct(input, source.rubric.lines, a);
      if (!restored.grade) add(restored.reason === 'ITEM_EVIDENCE_MISSING' ? 'unrestorable' : 'needs_review', restored.reason);
      else if (!one(db, 'SELECT 1 FROM exam_grade_recalc WHERE sid=? AND rule=? AND rubric_hash=? AND input_hash=?',
        id, GRADE_RULE, source.rubric.hash, inputHash)) add('eligible', 'VERIFIED_LEGACY_RECORD', restored);
    }
  }

  const records = rows.map(row => ({
    sid: row.id, assignment_id: row.a, student_id: row.t, classification: row.classification,
    reason: row.reason, owned: row.owned, evidence_hash: row.evidenceHash ?? null,
    rubric_hash: row.source?.rubric?.hash ?? null, ...(row.skipped && { skipped: true }),
  }));
  return { rows, summary: { job, assignment_id: assignmentFilter ?? null,
    plan_hash: hash(['grade-backfill-v1', job, assignmentFilter ?? null, records]), records } };
}

export function planBackfill(db, { job, assignment }) {
  return transaction(db, false, async () => {
    const prior = receipt(db, job, 'apply');
    if (!prior) return (await buildPlan(db, job, assignment)).summary;
    if (assignment && prior.result.plan.assignment_id !== assignment) throw new Error('BACKFILL_JOB_SCOPE_MISMATCH');
    return prior.result.plan;
  });
}

function backup(db, job, t, part, body) {
  run(db, 'INSERT INTO exam_grade_backup(job,t,part,digest,body) VALUES (?,?,?,?,?)', job, t, part, hash(body), json(body));
}

function rowSnapshot(db, a, t, oldSid, newSid) {
  return {
    original: readInput(db, oldSid), copy: newSid ? readInput(db, newSid) : null,
    projection: newSid ? one(db, 'SELECT * FROM exam_grade_projection WHERE sid=?', newSid) : null,
    head: head(db, a, t), flags: annotations(db, oldSid),
  };
}

function insertCase(db, row, job, at) {
  const disposition = row.classification === 'needs_review' ? 'review' : 'unrestorable';
  const proof = json({ job, evidence_hash: row.evidenceHash, original_score: row.input.session.score, candidates: row.owners });
  if (!row.a || row.owners.length > 1 && !row.direct) {
    run(db, 'INSERT INTO exam_grade_unlinked(sid,status,reason,proof,at) VALUES (?,?,?,?,?)',
      row.id, disposition, row.reason, proof, at);
    return;
  }
  run(db, 'INSERT INTO exam_grade_case(a,t,sid,disposition,owned,reason,proof) VALUES (?,?,?,?,?,?,?)',
    row.a, row.t, row.id, disposition, Number(row.owned && row.owners.length === 1), row.reason, proof);
}

function emptyState(a, t, rubric_v, paper_epoch) {
  return { assignment_id: a, student_id: t, round_no: 1, revision: 0, state: 'empty', sid: null,
    edits_used: 0, legacy_edit_unknown: 0, locked_at: null, locked_by: null, confirmed_at: null, confirmed_by: null,
    rubric_v, paper_epoch, persisted: false };
}

async function recoverRow(db, context, row) {
  const { a, id, v, epoch, cliJob, at } = context;
  const { t, grade, inputHash, source } = row;
  const before = { ...emptyState(a, t, v, epoch), state: 'legacy_hold', sid: row.id, score: row.input.session.score };
  const sid = 'ex_' + hash([id, row.id]).slice(0, 40);
  const input_hash = await gradeHash(grade.items);
  const after = { ...before, sid, state: 'submitted', revision: 1, legacy_edit_unknown: 1, input_hash,
    score: grade.official_score, earned_x100: grade.earned_x100, missing_count: grade.missing_count };
  backup(db, id, t, 0, rowSnapshot(db, a, t, row.id, null));
  run(db, 'UPDATE exam_sessions SET grade_active=0 WHERE id=?', row.id);
  const statements = d1Statements(db);
  for (const statement of gradeProjectionStatements(statements, a, [{ ...grade, sid, t, input_hash, create: true,
    attempt: row.direct === a ? row.id : sid, round_no: 1, rubric_v: v, pack_id: row.input.session.pack_id }])) statement.run();
  for (const statement of gradeHeadStatements(statements, a, [after])) statement.run();
  gradeEventsStatement(statements, a, [{ before: { ...before, legacyUnassigned: row.direct !== a }, after, op: 'backfill' }],
    { key: cliJob, at }, actor).run();
  gradeAssertion(statements, a, [after]).run();
  run(db, `INSERT INTO exam_grade_job_row(job,t,old_sid,new_sid,base_rev,base_round,input_hash,phase)
    VALUES (?,?,?,?,0,1,?,'ready')`, id, t, row.id, sid, input_hash);
  run(db, 'INSERT INTO exam_grade_recalc(sid,rule,rubric_hash,input_hash,job) VALUES (?,?,?,?,?)',
    row.id, GRADE_RULE, source.rubric.hash, inputHash, id);
  backup(db, id, t, 1, rowSnapshot(db, a, t, row.id, sid));
}

export function applyBackfill(db, { job, assignment, planHash }) {
  return transaction(db, true, async () => {
    const prior = receipt(db, job, 'apply');
    if (prior) {
      if (prior.hash !== planHash || (assignment && prior.result.plan.assignment_id !== assignment)) throw new Error('PLAN_HASH_MISMATCH');
      return { ...prior.result, replayed: true, rolled_back: Boolean(receipt(db, job, 'rollback')) };
    }
    const { rows, summary } = await buildPlan(db, job, assignment);
    if (summary.plan_hash !== planHash) throw new Error('PLAN_HASH_MISMATCH');
    const at = new Date().toISOString();
    const groups = new Map();
    for (const row of rows) {
      if (row.skipped) continue;
      if (row.classification !== 'eligible') insertCase(db, row, job, at);
      if (row.a) {
        if (!groups.has(row.a)) groups.set(row.a, []);
        groups.get(row.a).push(row);
      }
    }
    const jobs = [];
    for (const [a, group] of groups) {
      const source = group[0].source;
      const eligible = group.filter(row => row.classification === 'eligible');
      const existing = source.paper;
      if (!existing && source.rubric && group.some(row => row.owned && row.owners.length === 1 &&
        ['eligible', 'needs_review'].includes(row.classification))) {
        for (const stmt of issueGradePaperStatements(d1Statements(db), a, source.rubric)) stmt.run();
      }
      const livePaper = one(db, 'SELECT * FROM exam_grade_paper WHERE a=?', a);
      for (const row of group) if (row.classification === 'needs_review' &&
          row.owned && row.owners.length === 1 && !head(db, a, row.t)) {
        run(db, `INSERT INTO exam_grade_head(a,t,round_no,revision,state,edits_used,legacy_edit_unknown)
          VALUES (?,?,1,0,'legacy_hold',0,1)`, a, row.t);
      }
      if (!eligible.length) continue;
      const id = 'eg_bf_' + hash([job, a]);
      const epoch = livePaper.epoch + Number(Boolean(existing));
      if (existing) run(db, 'UPDATE exam_grade_paper SET epoch=? WHERE a=?', epoch, a);
      run(db, `INSERT INTO exam_grade_job(id,a,kind,op_key,from_v,to_v,state,plan_hash,owner,manifest)
        VALUES (?,?,'backfill',?,?,?,'applied',?,?,?)`, id, a, json(['backfill', job, a]), existing?.active_v ?? null,
      livePaper.active_v, planHash, actor.id, json({ cli_job: job, before_paper: existing, after_epoch: epoch }));
      for (const row of eligible) await recoverRow(db, { a, id, v: livePaper.active_v, epoch, cliJob: job, at }, row);
      jobs.push({ id, assignment_id: a, count: eligible.length });
    }
    const result = { job, plan_hash: planHash, plan: summary, jobs, replayed: false };
    writeReceipt(db, job, 'apply', planHash, result, at);
    return result;
  });
}

function rollbackPlan(db, job) {
  const applied = receipt(db, job, 'apply');
  if (!applied) throw new Error('BACKFILL_JOB_NOT_FOUND');
  const rows = [];
  for (const group of applied.result.jobs) {
    const a = group.assignment_id;
    const original = one(db, 'SELECT * FROM exam_grade_job WHERE id=?', group.id);
    const paper = one(db, 'SELECT * FROM exam_grade_paper WHERE a=?', a);
    for (const row of all(db, `SELECT r.*,b.digest,base.digest AS before_digest FROM exam_grade_job_row r
      LEFT JOIN exam_grade_backup b ON b.job=r.job AND b.t=r.t AND b.part=1
      LEFT JOIN exam_grade_backup base ON base.job=r.job AND base.t=r.t AND base.part=0
      WHERE r.job=? ORDER BY r.t`, group.id)) {
      const current = rowSnapshot(db, a, row.t, row.old_sid, row.new_sid);
      const digest = hash(current);
      let reason = null;
      if (!row.digest || !row.before_digest) reason = 'BACKUP_INCOMPLETE';
      else if (paper?.mode !== 'actual100' || paper.active_v !== original.to_v || paper.epoch !== JSON.parse(original.manifest).after_epoch)
        reason = 'PAPER_CHANGED';
      else if (digest !== row.digest) reason = 'RECORD_CHANGED';
      rows.push({ ...row, a, paper, current, digest, reason });
    }
  }
  const records = rows.map(({ a, t, old_sid, new_sid, digest, reason, paper }) =>
    ({ assignment_id: a, student_id: t, old_sid, new_sid, after_hash: digest, reason, epoch: paper?.epoch ?? null }));
  return { rows, summary: { job, plan_hash: hash(['grade-backfill-rollback-v1', job, records]), records } };
}

export function planBackfillRollback(db, { job }) {
  return transaction(db, false, () => receipt(db, job, 'rollback')?.result.plan ?? rollbackPlan(db, job).summary);
}

function restoreRow(db, row, id, job, epoch, at) {
  const snapshot = one(db, 'SELECT digest,body FROM exam_grade_backup WHERE job=? AND t=? AND part=0', row.job, row.t);
  const original = JSON.parse(snapshot.body);
  if (hash(original) !== snapshot.digest || original.original.session.id !== row.old_sid)
    throw new Error('BACKUP_DIGEST_MISMATCH');
  const { a, t, current, old_sid, new_sid } = row;
  const linked = original.original.session.assignment_id === a;
  const before = { ...current.head, assignment_id: a, student_id: t, paper_epoch: row.paper.epoch,
    rubric_v: row.paper.active_v, score: current.copy.session.score, input_hash: current.projection.input_hash };
  const after = { ...emptyState(a, t, row.paper.active_v, epoch), persisted: true, state: 'legacy_hold',
    revision: before.revision + 1, round_no: before.round_no, sid: linked ? old_sid : null, legacy_edit_unknown: 1,
    score: original.original.session.score };
  run(db, 'UPDATE exam_sessions SET grade_active=0 WHERE id=?', new_sid);
  run(db, 'UPDATE exam_sessions SET grade_active=NULL WHERE id=?', old_sid);
  run(db, `INSERT INTO exam_grade_case(a,t,sid,disposition,owned,reason,proof)
    VALUES (?,?,?,'restored',1,'BACKFILL_ROLLED_BACK',?)`, a, t, old_sid, json({ job, backup: snapshot.digest }));
  const statements = d1Statements(db);
  for (const stmt of gradeHeadStatements(statements, a, [after])) stmt.run();
  gradeEventsStatement(statements, a, [{ before, after, op: 'rollback' }], { key: job, at }, actor).run();
  run(db, `INSERT INTO exam_grade_job_row(job,t,old_sid,new_sid,base_rev,base_round,input_hash,phase)
    VALUES (?,?,?,?,?,?,?,'ready')`, id, t, new_sid, old_sid, before.revision, before.round_no, current.projection.input_hash);
  if (!one(db, 'SELECT 1 FROM exam_sessions_live WHERE id=?', old_sid) ||
      one(db, 'SELECT 1 FROM exam_sessions_live WHERE id=?', new_sid)) throw new Error('BACKFILL_RESTORE_ASSERTION_FAILED');
}

export function rollbackBackfill(db, { job, planHash }) {
  return transaction(db, true, () => {
    const prior = receipt(db, job, 'rollback');
    if (prior) {
      if (prior.hash !== planHash) throw new Error('PLAN_HASH_MISMATCH');
      return { ...prior.result, replayed: true };
    }
    const { rows, summary } = rollbackPlan(db, job);
    if (summary.plan_hash !== planHash) throw new Error('PLAN_HASH_MISMATCH');
    const at = new Date().toISOString();
    const jobs = new Map();
    for (const row of rows) {
      if (row.reason) continue;
      const id = 'eg_br_' + hash([job, row.a]);
      const { active_v: v, epoch } = row.paper;
      if (!jobs.has(id)) {
        run(db, `INSERT INTO exam_grade_job(id,a,kind,op_key,from_v,to_v,state,plan_hash,owner,manifest)
          VALUES (?,?,'rollback',?,?,?,'applied',?,?,?)`, id, row.a, json(['backfill-rollback', job, row.a]), v, v,
        planHash, actor.id, json({ source_job_id: row.job, after_epoch: epoch + 1 }));
        run(db, 'UPDATE exam_grade_paper SET epoch=epoch+1 WHERE a=?', row.a);
        jobs.set(id, { id, assignment_id: row.a, count: 0 });
      }
      restoreRow(db, row, id, job, epoch + 1, at);
      jobs.get(id).count++;
    }
    const result = { job, plan_hash: planHash, plan: summary, jobs: [...jobs.values()],
      restored: rows.filter(row => !row.reason).length, conflicts: summary.records.filter(row => row.reason), replayed: false };
    writeReceipt(db, job, 'rollback', planHash, result, at);
    return result;
  });
}
