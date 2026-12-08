import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import { createHash, randomUUID } from 'node:crypto';
import { mkdirSync, mkdtempSync, readFileSync, rmdirSync, rmSync } from 'node:fs';
import { DatabaseSync } from 'node:sqlite';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import grading from '../archive/exam-grading.js';
import { gradingFixture, JEIL, baseExpected, mutation, studentKey } from './helpers/exam-grading-worker.mjs';

const schema = readFileSync(new URL('../apmath/worker-backup/worker/schema.sql', import.meta.url), 'utf8');
const cli = fileURLToPath(new URL('../tools/grade-recalculation.mjs', import.meta.url));
const temp = fileURLToPath(new URL('../tmp/exam-grading-backfill-', import.meta.url));
const sha = value => createHash('sha256').update(JSON.stringify(value)).digest('hex');
const pointSuffix = '\uC810';
const rowsFor = (students, items) => students.map(student_id => ({ student_id, expected: baseExpected, items }));

function synthetic(n, { change = 0, essayChange = 0 } = {}) {
  const remainder = 10000 % n;
  return Array.from({ length: n }, (_, i) => {
    const essay = i === n - 1;
    const delta = i === 0 ? change : i === 1 ? -change - essayChange : essay ? essayChange : 0;
    const cap = Math.floor(10000 / n) + Number(i < remainder) + delta;
    const question = { id: i + 1, content: `Question ${i + 1} [${grading.formatPoints(cap)}${pointSuffix}]` };
    return essay ? { ...question, type: 'essay', answer: '3' } : { ...question, choices: ['1', '2', '3'], answer: '1' };
  });
}

function marks(n) {
  return Array.from({ length: n }, (_, i) => i === n - 1
    ? { order_no: i + 1, points: '1.10' }
    : { order_no: i + 1, correct: i !== 0 });
}

function check(response, status) {
  assert.equal(response.status, status, JSON.stringify(response));
  return response.body;
}

function bulk(api, a, rows, key = randomUUID()) {
  return api('POST', 'exam-sessions/bulk-omr', { assignment_id: a, rows, client_mutation_id: key });
}

test('30 x 30 bulk chunks commit 25 + 5 exactly once across a failed second chunk', { timeout: 120_000 }, async t => {
  const { db, api, all, seedPaper, students } = await gradingFixture(t, { size: 30 });
  await seedPaper('bulk30', JEIL, students, 'c', synthetic(30));
  const rows = rowsFor(students, marks(30));
  assert.equal(check(await bulk(api, 'bulk30', rows), 413).chunk_size, 25);
  assert.equal(check(await bulk(api, 'bulk30', rows.slice(0, 25)), 200).saved, 25);
  const second = randomUUID();
  await db.prepare(`CREATE TRIGGER fixture_bulk_last BEFORE INSERT ON assessment_result_items
    WHEN NEW.student_id='s30' AND NEW.order_no=30 BEGIN SELECT RAISE(ABORT,'fixture second chunk'); END`).run();
  check(await bulk(api, 'bulk30', rows.slice(25), second), 500);
  assert.deepEqual(await all('SELECT COUNT(*) AS heads FROM exam_grade_head'), [{ heads: 25 }]);
  assert.deepEqual(await all('SELECT COUNT(*) AS receipts FROM exam_grade_mutation WHERE k=?', second), [{ receipts: 0 }]);
  await db.prepare('DROP TRIGGER fixture_bulk_last').run();
  assert.equal(check(await bulk(api, 'bulk30', rows.slice(25), second), 200).saved, 5);
  assert.equal(check(await bulk(api, 'bulk30', rows.slice(25), second), 200).replayed, true);
  assert.deepEqual(await all('SELECT COUNT(*) AS marks FROM assessment_result_items_live'), [{ marks: 900 }]);
  assert.deepEqual(await all('SELECT COUNT(*) AS events FROM exam_grade_event'), [{ events: 30 }]);
  assert.deepEqual(await all('SELECT COUNT(*) AS partial FROM assessment_result_items_live WHERE earned_x100=110 AND order_no=30'),
    [{ partial: 30 }]);
});

test('50 and 80 students select the correct D1 path, including staged 80-item recovery and atomic publication', {
  timeout: 170_000,
}, async t => {
  const { db, api, all, seedPaper, students, rebaseOriginal } = await gradingFixture(t, { size: 80 });
  for (const [size, n] of [[50, 30], [50, 80], [80, 80]]) {
    const a = 'load-' + size + '-' + n;
    const roster = students.slice(0, size);
    const prefix = 'class-exam-assignments/' + a + '/grading/';
    const staged = size > 50 || size * n > 2000;
    await seedPaper(a, JEIL, roster, 'c', synthetic(n));
    for (let start = 0; start < roster.length; start += 25)
      check(await bulk(api, a, rowsFor(roster.slice(start, start + 25), marks(n))), 200);
    const live = () => all('SELECT id,score,rubric_v FROM exam_sessions_live WHERE assignment_id=? ORDER BY student_id', a);
    const original = await live();
    assert.equal(original.length, size);

    const tooSmall = synthetic(n, { change: 1, essayChange: -(Math.floor(10000 / n) - 109) });
    await rebaseOriginal(JEIL, tooSmall, true);
    const blocked = check(await api('POST', prefix + 'resync-preview', { original_payload_json: { questions: tooSmall } }), 200);
    assert.equal(blocked.blockers.length, size);
    assert.deepEqual(blocked.blockers[0], { code: 'EARNED_ABOVE_NEW_CAP', student_id: 's01', order_nos: [n] });
    assert.deepEqual(await live(), original);

    const changed = synthetic(n, { change: 1, essayChange: 1 });
    await rebaseOriginal(JEIL, changed, true);
    const data = { original_payload_json: { questions: changed } };
    const preview = check(await api('POST', prefix + 'resync-preview', data), 200);
    assert.deepEqual(preview.blockers, []);
    assert.equal(preview.staged, staged);
    assert.equal(preview.impact.students.length, size);
    const payload = { ...data, plan_hash: preview.plan_hash, client_mutation_id: randomUUID() };
    let job = check(await api('POST', prefix + 'resync-apply', payload), 200);
    if (staged) {
      assert.equal(job.state, 'running');
      const endpoint = () => prefix + 'jobs/' + job.job_id;
      const resume = () => api('POST', endpoint() + '/resume', { plan_hash: job.plan_hash });
      const old = original[0].id;
      assert.equal(check(await api('POST', 'student-portal/omr-withdraw', {
        ...mutation({}, { ...baseExpected, revision: 1, paper_epoch: 2 }),
        assignment_id: a, student_id: 's01', student_token: studentKey('s01'),
      }, null), 409).code, 'GRADE_RESYNC_IN_PROGRESS');

      job = check(await resume(), 200);
      assert.equal(job.progress.ready, 10);
      assert.deepEqual(await live(), original);
      assert.deepEqual(await all('SELECT COUNT(*) AS n FROM exam_sessions_history WHERE assignment_id=?', a), [{ n: size }]);
      const prepared = await all('SELECT id FROM exam_sessions WHERE assignment_id=? AND grade_staged=1', a);
      assert.equal(prepared.length, 10);
      check(await api('GET', 'exam-sessions/' + prepared[0].id), 404);
      check(await api('GET', 'exam-sessions/' + old), 200);
      const fence = () => all('SELECT fence FROM exam_grade_job WHERE id=?', job.job_id).then(rows => rows[0].fence);
      const previousFence = await fence();

      if (size === 50) {
        const abort = () => api('POST', endpoint() + '/rollback', { abort: true, client_mutation_id: randomUUID() });
        assert.equal(check(await abort(), 200).state, 'aborting');
        assert.equal(check(await abort(), 200).state, 'aborted');
        assert.ok(await fence() > previousFence);
        assert.deepEqual(await live(), original);
        assert.deepEqual(await all('SELECT COUNT(*) AS n FROM exam_sessions WHERE assignment_id=? AND grade_staged=1', a), [{ n: 0 }]);
        assert.deepEqual(await all('SELECT count(*) AS n FROM exam_grade_event WHERE a=? AND op=?', a, 'resync'), [{ n: 0 }]);
        const status = check(await api('GET', `class-exam-assignments/${a}/status`), 200);
        assert.deepEqual([status.grading.active_v, status.grading.epoch, status.points_updated, status.rollback_job_id],
          [1, 3, false, null]);
        continue;
      }

      await db.prepare(`CREATE TRIGGER fixture_staged_failure BEFORE INSERT ON assessment_result_items
        WHEN NEW.student_id='s20' AND NEW.order_no=80 BEGIN SELECT RAISE(ABORT,'staged interruption'); END`).run();
      check(await resume(), 500);
      assert.ok(await fence() > previousFence);
      assert.deepEqual(await all('SELECT COUNT(*) AS n FROM exam_sessions WHERE assignment_id=? AND grade_staged=1', a), [{ n: 10 }]);
      assert.equal(check(await api('POST', prefix + 'resync-apply', payload), 200).replayed, true);
      await db.prepare('DROP TRIGGER fixture_staged_failure').run();
      while (job.progress.ready < size) {
        job = check(await resume(), 200);
        assert.deepEqual(await live(), original);
      }
      await db.prepare('DELETE FROM class_exam_assignment_recipients WHERE assignment_id=? AND student_id=?').bind(a, 's80').run();
      assert.equal(check(await resume(), 409).code, 'RESYNC_PLAN_STALE');
      assert.deepEqual(await live(), original);
      await db.prepare('INSERT INTO class_exam_assignment_recipients(assignment_id,student_id) VALUES (?,?)').bind(a, 's80').run();
      await db.prepare(`CREATE TRIGGER fixture_finalize_failure BEFORE UPDATE OF grade_staged ON exam_sessions
        WHEN OLD.grade_staged=1 AND OLD.student_id='s80' BEGIN SELECT RAISE(ABORT,'publication interruption'); END`).run();
      check(await resume(), 500);
      assert.deepEqual(await live(), original);
      await db.prepare('DROP TRIGGER fixture_finalize_failure').run();
      job = check(await resume(), 200);
      assert.equal(job.state, 'applied');
      assert.deepEqual([job.current.active_v, job.current.epoch], [2, 3]);
    } else {
      assert.equal(job.state, 'applied');
      assert.deepEqual([job.current.active_v, job.current.epoch], [2, 2]);
    }
    const published = await live();
    assert.equal(published.length, size);
    assert.ok(published.every((row, i) => row.id !== original[i].id && row.rubric_v === 2));
    const appliedStatus = check(await api('GET', `class-exam-assignments/${a}/status`), 200);
    assert.deepEqual([appliedStatus.points_updated, appliedStatus.rollback_job_id], [true, job.job_id]);
    assert.deepEqual(await all(`SELECT earned_x100,COUNT(*) AS n FROM assessment_result_items_live
      WHERE assignment_id=? AND order_no=? GROUP BY earned_x100`, a, n), [{ earned_x100: 110, n: size }]);
    const undone = check(await api('POST', prefix + 'jobs/' + job.job_id + '/rollback', { client_mutation_id: randomUUID() }), 200);
    assert.deepEqual([undone.current.active_v, undone.current.epoch], [1, staged ? 4 : 3]);
    assert.deepEqual(await live(), original);
    const rolledBackStatus = check(await api('GET', `class-exam-assignments/${a}/status`), 200);
    assert.deepEqual([rolledBackStatus.grading.active_v, rolledBackStatus.points_updated, rolledBackStatus.rollback_job_id], [1, true, null]);
    assert.deepEqual(await all('SELECT MIN(revision) AS low,MAX(revision) AS high FROM exam_grade_head WHERE a=?', a),
      [{ low: 3, high: 3 }]);
  }
});

test('local SQLite CLI classifies legacy records, replays with zero writes, and rolls back only unchanged rows', t => {
  mkdirSync(new URL('../tmp/', import.meta.url), { recursive: true });
  const dir = mkdtempSync(temp);
  const file = dir + '/legacy.sqlite';
  const db = new DatabaseSync(file);
  t.after(() => { db.close(); rmSync(file, { force: true }); rmdirSync(dir); });
  db.exec(schema);
  db.exec(`ALTER TABLE class_exam_assignments ADD COLUMN archive2_write_key TEXT;
    ALTER TABLE class_exam_assignments ADD COLUMN archive2_snapshot_hash TEXT;`);
  const questions = synthetic(2);
  const fileRef = 'exams/' + JEIL;
  const insert = (id, snapshot) => db.prepare(`INSERT INTO class_exam_assignments
    (id,class_id,exam_title,exam_date,question_count,archive_file,mixed_payload_json,archive2_write_key,archive2_snapshot_hash)
    VALUES (?,'c',?,'2026-12-08',2,?,?,?,?)`).run(id, id, fileRef, snapshot, id, sha(snapshot));
  db.exec("INSERT INTO classes(id,name,grade) VALUES ('c','Class','1')");
  const snapshot = JSON.stringify({ questions, meta: { sourceKind: 'archive2-original', sourceArchiveFile: JEIL } });
  insert('a', snapshot);
  insert('blocked', snapshot);
  insert('lost', '{}');
  db.exec("INSERT INTO exam_grade_paper(a,mode,reason) VALUES ('blocked','blocked','invalid')");
  questions.forEach((question, i) => {
    const fingerprint = sha({
      content: question.content, choices: question.choices ?? null,
      answer: question.answer, solution: null, image: null,
    });
    db.prepare(`INSERT INTO class_exam_assignment_questions(assignment_id,order_no,question_uid,source_archive_file,
      source_question_ordinal,source_fingerprint,resolution_status) VALUES ('a',?,?,?,?,?,'VERIFIED')`)
      .run(i + 1, 'qid_v1_' + sha(i), JEIL, i + 1, fingerprint);
  });
  for (const [id, assignment, score, writtenScore, detailed, status = 'partial', correct = null, listedWrong = false] of [
    ['valid1', 'a', 54, 4, true, 'partial', null, true], ['valid2', 'a', 54.25, 4.25, true], ['valid3', 'a', 54.5, 4.5, true],
    ['review', 'a', 67, null, true], ['blocked', 'blocked', 81, null, false],
    ['lost', 'lost', 73, null, false], ['orphan', null, 76, null, false],
    ['linked', null, 55, 5, true],
    ['partial-marked-correct', 'a', 54, 4, true, 'partial', 1],
    ['full-listed-wrong', 'a', 100, 50, true, 'correct', 1, true],
    ['zero-not-listed', 'a', 50, 0, true, 'wrong', 0],
  ]) {
    db.prepare("INSERT INTO students(id,name,grade) VALUES (?,?,'1')").run(id, id);
    if (assignment || id === 'linked') db.prepare('INSERT INTO class_exam_assignment_recipients(assignment_id,student_id) VALUES (?,?)')
      .run(assignment ?? 'a', id);
    db.prepare(`INSERT INTO exam_sessions(id,student_id,assignment_id,exam_title,question_count,class_id,archive_file,score)
      VALUES (?,?,?,'Legacy',2,'c',?,?)`).run(id, id, assignment, fileRef, score);
    if (!detailed) continue;
    db.prepare(`INSERT INTO assessment_result_items(session_id,student_id,assignment_id,order_no,result_status,is_correct,score,max_score)
      VALUES (?,?,?,1,'correct',1,NULL,NULL),(?,?,?,2,?,?,?,50)`)
      .run(id, id, assignment ?? 'a', id, id, assignment ?? 'a', status, correct, writtenScore);
    if (listedWrong) db.prepare("INSERT INTO wrong_answers(session_id,question_id,student_id) VALUES (?,'2',?)").run(id, id);
  }
  const run = (...args) => JSON.parse(execFileSync(process.execPath, [cli, ...args, '--db', file],
    { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }));
  const byCase = () => db.prepare('SELECT id,score FROM exam_sessions_live WHERE case_disposition IS NOT NULL OR assignment_id=\'blocked\' ORDER BY id').all()
    .map(row => [row.id, row.score]);
  const counts = () => ['exam_sessions', 'exam_grade_recalc', 'exam_grade_backup', 'exam_grade_event', 'exam_grade_assert',
    'exam_grade_mutation', 'exam_grade_job', 'exam_grade_case', 'exam_grade_unlinked'].map(table => db.prepare(`SELECT count(*) AS n FROM ${table}`).get().n);
  const before = counts();
  const plan = run('--dry-run', '--job', 'wave5');
  assert.deepEqual(counts(), before);
  assert.deepEqual(Object.fromEntries(plan.records.map(row => [row.sid, row.classification])), {
    blocked: 'blocked', 'full-listed-wrong': 'needs_review', linked: 'eligible', lost: 'unrestorable', orphan: 'unrestorable',
    'partial-marked-correct': 'needs_review', review: 'needs_review', valid1: 'eligible', valid2: 'eligible', valid3: 'eligible',
    'zero-not-listed': 'needs_review',
  });
  assert.equal(run('preflight').find(row => row.sql === 'PRAGMA foreign_key_check').rows.length, 0);
  db.prepare("UPDATE exam_sessions SET score=54.01 WHERE id='valid1'").run();
  const wrongPlan = spawnSync(process.execPath, [cli, '--db', file, '--apply', '--job', 'wave5', '--plan-hash', plan.plan_hash]);
  assert.equal(wrongPlan.status, 1);
  assert.match(wrongPlan.stderr.toString(), /PLAN_HASH_MISMATCH/);
  assert.deepEqual(counts(), before);
  db.prepare("UPDATE exam_sessions SET score=54 WHERE id='valid1'").run();

  const applyArgs = ['--apply', '--job', 'wave5', '--plan-hash', plan.plan_hash];
  const applied = run(...applyArgs);
  assert.equal(applied.jobs[0].count, 4);
  const after = counts();
  for (let i = 0; i < 2; i++) {
    assert.equal(run(...applyArgs).replayed, true);
    assert.deepEqual(counts(), after);
  }
  assert.deepEqual(byCase(), [['blocked', 81], ['full-listed-wrong', 100], ['lost', 73], ['orphan', 76],
    ['partial-marked-correct', 54], ['review', 67], ['zero-not-listed', 50]]);
  assert.deepEqual(db.prepare(`SELECT session_id,score,result_status,is_correct FROM assessment_result_items_live
    WHERE order_no=2 AND session_id IN ('full-listed-wrong','partial-marked-correct','zero-not-listed') ORDER BY session_id`).all()
    .map(Object.values), [['full-listed-wrong', 50, 'correct', 1], ['partial-marked-correct', 4, 'partial', 1],
    ['zero-not-listed', 0, 'wrong', 0]]);
  assert.deepEqual(db.prepare("SELECT question_id FROM exam_wrongs_live WHERE session_id='full-listed-wrong'").all()
    .map(row => row.question_id), ['2']);
  assert.deepEqual(db.prepare(`SELECT t,state FROM exam_grade_head
    WHERE t IN ('full-listed-wrong','partial-marked-correct','zero-not-listed') ORDER BY t`).all().map(Object.values),
    [['full-listed-wrong', 'legacy_hold'], ['partial-marked-correct', 'legacy_hold'], ['zero-not-listed', 'legacy_hold']]);
  assert.deepEqual(db.prepare("SELECT state,legacy_edit_unknown FROM exam_grade_head WHERE t='review'").get().state, 'legacy_hold');
  assert.deepEqual(db.prepare(`SELECT earned_x100,input_role FROM assessment_result_items_live
    WHERE earned_x100 IS NOT NULL AND order_no=2 ORDER BY earned_x100`).all()
    .map(row => [row.earned_x100, row.input_role]), [[400, 'legacy_unknown'], [425, 'legacy_unknown'], [450, 'legacy_unknown'], [500, 'legacy_unknown']]);

  const dry = run('--rollback', '--job', 'wave5', '--dry-run');
  assert.ok(dry.records.every(row => !row.reason));
  db.prepare("UPDATE exam_grade_head SET revision=revision+1,locked_at='later',locked_by='teacher' WHERE t='valid2'").run();
  assert.equal(spawnSync(process.execPath, [cli, '--db', file, '--rollback', '--job', 'wave5', '--apply', '--plan-hash', dry.plan_hash]).status, 1);
  const fresh = run('rollback', '--job', 'wave5');
  assert.deepEqual(fresh.records.filter(row => row.reason).map(row => [row.student_id, row.reason]), [['valid2', 'RECORD_CHANGED']]);
  const rollback = run('rollback', '--job', 'wave5', '--apply', '--plan-hash', fresh.plan_hash);
  assert.equal(rollback.restored, 3);
  assert.equal(db.prepare("SELECT epoch FROM exam_grade_paper WHERE a='a'").get().epoch, 2);
  assert.deepEqual(db.prepare("SELECT state,revision FROM exam_grade_head WHERE t IN ('valid1','valid2') ORDER BY t").all()
    .map(Object.values), [['legacy_hold', 2], ['submitted', 2]]);
  assert.deepEqual(byCase(), [['blocked', 81], ['full-listed-wrong', 100], ['linked', 55], ['lost', 73], ['orphan', 76],
    ['partial-marked-correct', 54], ['review', 67], ['valid1', 54], ['valid3', 54.5], ['zero-not-listed', 50]]);
  assert.equal(db.prepare("SELECT COUNT(*) AS n FROM exam_grade_event WHERE op='rollback'").get().n, 3);
  const undone = counts();
  assert.equal(run(...applyArgs).rolled_back, true);
  assert.equal(run('rollback', '--job', 'wave5', '--apply', '--plan-hash', fresh.plan_hash).replayed, true);
  assert.deepEqual(counts(), undone);
});
