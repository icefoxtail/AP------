import assert from 'node:assert/strict';
import test from 'node:test';
import { createHash, randomUUID } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import core from '../archive/archive2-core.js';
import canonical from '../archive/archive2-canonical.js';
import source from '../archive/archive2-source.js';
import { applyD1Script } from './helpers/d1-fixture-sql.cjs';
import { stableStringify } from '../apmath/worker-backup/worker/helpers/archive-saved-papers.js';
import { projectAnswerVisibilitySnapshot, studentAssignmentPayload, releasedAssignmentPayload,
  loadAssignmentAnswerPolicies } from '../apmath/worker-backup/worker/helpers/assignment-answer-policy.js';
import { gradingFixture, studentKey } from './helpers/exam-grading-worker.mjs';

test('both teacher issue routes refuse an unsupported answer hold without saving a public copy', async t => {
  const { api, all, db, fetch } = await gradingFixture(t);
  await db.prepare("UPDATE students SET status='재원'").run();
  const root = 'class-exam-assignments';
  const base = {
    class_id: 'c', student_ids: ['s01'], student_hidden: false,
    exam_title: '가상 시험', exam_date: '2026-12-16', question_count: 1,
  };
  const unit = {
    ...base, archive_file: 'MIXED:answer-visibility-test', source_type: 'mixed',
    mixed_payload_json: JSON.stringify({ questions: [{ qid: 1, question: 'Fixture' }], meta: {} }),
  };
  // The unit route intentionally does not send X-Archive2-Contract.
  const postUnit = async (data, who = 'teacher') => {
    const response = await fetch('http://localhost/api/' + root, {
      method: 'POST',
      headers: {
        Authorization: 'Basic ' + Buffer.from(who + ':grading-test-password').toString('base64'),
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ ...unit, ...data }),
    });
    return { status: response.status, body: await response.json() };
  };
  const postArchive = (data, who = 'teacher') =>
    api('POST', root, { ...base, contract_version: 'archive2-v1', ...data }, who);
  for (const issue of [postUnit, postArchive]) {
    assert.equal((await issue({ hide_answers_solutions: true }, 'outsider')).status, 403);
    for (const invalid of [null, 'false', 1]) {
      const bad = await issue({ hide_answers_solutions: invalid });
      assert.equal(bad.status, 400);
      assert.equal(bad.body.code, 'INVALID_ANSWER_VISIBILITY');
    }
  }
  for (const result of [
    await postUnit({ hide_answers_solutions: true }),
    await postUnit({ hide_answers_solutions: true, student_hidden: true }),
    await postArchive({ hide_answers_solutions: true }),
    await postArchive({ saved_paper_id: 'saved', hide_answers_solutions: true }),
    await postArchive({ source_assignment_id: 'history', hide_answers_solutions: true }),
  ]) {
    assert.equal(result.status, 409, JSON.stringify(result.body));
    assert.equal(result.body.code, 'ANSWER_VISIBILITY_UNAVAILABLE');
    assert.equal(result.body.success, false);
    assert.equal(result.body.saved, false);
    assert.equal(result.body.assignment, undefined);
  }
  assert.deepEqual(await all('SELECT id FROM class_exam_assignments'), []);
  assert.deepEqual(await all('SELECT assignment_id FROM class_exam_assignment_recipients'), []);
  const original = await postUnit({});
  assert.equal(original.body.saved, true, JSON.stringify(original.body));
  const replay = await postUnit({ hide_answers_solutions: false });
  assert.equal(replay.body.assignment.id, original.body.assignment.id);
  assert.equal(replay.body.assignment.student_hidden, 0);
  assert.equal((await postUnit({ hide_answers_solutions: true })).status, 409);
  assert.deepEqual(await all('SELECT id, student_hidden FROM class_exam_assignments'),
    [{ id: original.body.assignment.id, student_hidden: 0 }]);
  for (const [id, count] of [['s01', 1], ['s02', 0]]) {
    const list = await api('GET', 'student-portal/exams?student_id=' + id, undefined, null, studentKey(id));
    assert.equal(list.status, 200);
    assert.equal(list.body.exams.length, count);
  }
});

const policyRoute = 'assignment-answer-policy-v1';
const migrationRoot = '../apmath/worker-backup/worker/migrations/';
const hash = value => createHash('sha256').update(value).digest('hex');
const fixtureSource = 'similar/high/h1/2mid/25_가상문항_고1_기출_유사1.js';
const example = {
  content: '$2x=4$일 때 $x$의 값은?<br>조건은 없습니다.', question: 'unused source alias',
  choices: ['1','2','3'], long: false,
  answer: 'SYNTHETIC-ANSWER-SECRET', solution: 'SYNTHETIC-SOLUTION-SECRET',
  answerIdx: 1, correctChoice: 2, distractorAnalysis: 'not student-visible',
};
const makeInput = paperId => ({
  contract_version: 'archive2-v1', saved_paper_id: paperId, assignment_batch_id: randomUUID(),
  class_id: 'c', exam_date: '2026-12-17', student_ids: ['s01','s02'],
  hide_answers_solutions: true, student_hidden: false,
});
async function bootPolicy(db) {
  for (const migration of [
    '20260916_archive2_question_bridge.sql',
    '20260929_archive_saved_papers.sql',
    '20261002_archive2_assignment_context.sql',
    '20261002_archive2_paper_lifecycle_foundation.sql',
    '20261216_class_exam_answer_visibility.sql',
  ]) await applyD1Script(db, readFileSync(new URL(migrationRoot + migration, import.meta.url), 'utf8'));
}
async function seedSaved(db, question = {}, extras = {}) {
  const title = '가상 서술형 문제지', owner = extras.owner || 'teacher';
  const file = extras.file || fixtureSource;
  const ordinal = 1;
  const uid = 'qid_v1_' + hash(file + '#' + ordinal);
  const questions = [{ ...example, ...question, questionUid: uid, sourceArchiveFile: file, sourceOrdinal: ordinal,
    sourceGrade: '고1' }];
  const snapshot = {
    questions, meta: { title, grade: '고1', qpp: 4, sourceKind: 'archive2-studio', includeQr: true, questionUids: [uid],
      other: 'SYNTHETIC-ANSWER-SECRET' }, selectionFilters: {},
    bridgeRows: [{
      order_no: 1, question_uid: uid, source_archive_file: file, source_question_no: '3',
      source_question_ordinal: ordinal, source_fingerprint: hash('fictional'), resolution_status: 'VERIFIED',
    }],
  };
  const id = randomUUID();
  await db.prepare(`INSERT INTO archive_saved_papers
    (id,owner_teacher_id,save_batch_id,part_index,part_count,title,grade,subject,question_count,snapshot_json,
      snapshot_hash,save_request_hash,source_index_version,schema_version,created_at)
    VALUES (?,?,?,0,1,?,'고1','수학',1,?,?,?,'fixture','archive-saved-paper-v1',datetime('now'))`)
    .bind(id, owner, randomUUID(), title, JSON.stringify(snapshot), hash(stableStringify(snapshot)), hash(id)).run();
  return id;
}

test('projection strips original identity, answer clues, output metadata and rejects unsupported formats before issue', () => {
  const row = { source_type:'d09_restricted_v1', question_count:1 };
  const saved = { questions:[example], meta:{title:'가상',qpp:4} };
  const { examOnly, afterRelease } = projectAnswerVisibilitySnapshot(saved, '가상');
  assert.deepEqual(JSON.parse(examOnly), {
    questions:[{id:1,content:'$2x=4$일 때 $x$의 값은?\n조건은 없습니다.',question:'',choices:example.choices,long:false}],
    meta:{title:'가상',qpp:4,includeQr:false,sourceKind:'assignment-exam-only-v1'},
  });
  assert.equal(JSON.parse(afterRelease).questions[0].answer, example.answer);
  assert.equal(JSON.parse(afterRelease).questions[0].solution, example.solution);
  assert.equal(studentAssignmentPayload(row, afterRelease, false), null);
  assert.equal(studentAssignmentPayload(row, examOnly, true), null);
  assert.equal(studentAssignmentPayload({...row, question_count:2}, examOnly, false), null);
  const tainted = JSON.parse(examOnly); tainted.questions[0].answer = 'secret';
  assert.equal(studentAssignmentPayload(row, JSON.stringify(tainted), false), null);
  assert.ok(studentAssignmentPayload(row, examOnly, false));
  assert.ok(studentAssignmentPayload(row, afterRelease, true));
  const inequalities = { ...example, choices: [], content:'$x<f(y)=x$가 되어 모순이고, $x>3$. 또한 a<b>c.',
    solution:'$1<a<b$이므로 $b>1$.' };
  const textOnly = projectAnswerVisibilitySnapshot({ ...saved, questions:[inequalities] }, '가상');
  assert.equal(JSON.parse(textOnly.examOnly).questions[0].content, inequalities.content);
  assert.equal(JSON.parse(textOnly.examOnly).questions[0].choices, null);
  assert.ok(studentAssignmentPayload(row, textOnly.afterRelease, true));
  for (const fields of [{ image:'assets/images/x.png' }, { solutionImage:'asset' }, { parts:['a'] },
    { content:'',question:'<a href="https://example.test">x</a>' }, { choices:['2 ✓','3'] },
    { content:'x $\\href{https://example.test}{t}$' }, { solution:'<svg>chart</svg>' }]) {
    assert.throws(() => projectAnswerVisibilitySnapshot({ ...saved, questions:[{...example,...fields}] }, '가상'),
      { code:'UNSUPPORTED_RESTRICTED_QUESTION' });
  }
});

test('restricted capability is off until the schema and explicit Worker flag both exist', async t => {
  const a = await gradingFixture(t, { bindings: { ASSIGNMENT_ANSWER_POLICY_V1_ENABLED: 'true' } });
  const b = await gradingFixture(t);
  const missing = await a.api('GET', policyRoute + '/capabilities');
  assert.deepEqual(missing.body, { success:true,enabled:false,issue_kinds:[],release:false });
  await bootPolicy(b.db);
  const disabled = await b.api('GET', policyRoute + '/capabilities');
  assert.deepEqual(disabled.body, { success:true,enabled:false,issue_kinds:[],release:true });
  assert.equal((await b.api('POST', policyRoute + '/issue', makeInput(randomUUID()))).status, 503);
  assert.deepEqual(await a.all('SELECT id FROM class_exam_assignments'), []);
  assert.deepEqual(await b.all('SELECT id FROM class_exam_assignments'), []);
});

test('Worker and D1 issue exact recipient snapshot, reject downgrade and release once to confirmed recipients', async t => {
  const { api, all, db, fetch } = await gradingFixture(t, { bindings: { ASSIGNMENT_ANSWER_POLICY_V1_ENABLED: 'true' } });
  await bootPolicy(db);
  const route = policyRoute + '/issue';
  const caps = await api('GET', policyRoute + '/capabilities');
  assert.deepEqual(caps.body, {success:true,enabled:true,issue_kinds:['saved_paper'],release:true});
  const paperId = await seedSaved(db);
  const input = makeInput(paperId);
  const invalidImage = await seedSaved(db, {image:'asset'});
  const realGradeLike = await seedSaved(db, {}, {file:'original/high/h1/2mid/25_가상문항_고1_기출.js'});
  const eligibility = policyRoute + '/eligibility?saved_paper_id=';
  assert.deepEqual((await api('GET', eligibility + paperId)).body, {success:true,saved_paper_id:paperId,eligible:true});
  const rejectedEligibility = await api('GET', eligibility + invalidImage);
  assert.equal(rejectedEligibility.status, 200);
  assert.equal(rejectedEligibility.body.eligible, false);
  assert.equal(rejectedEligibility.body.question_no, 1);
  assert.equal((await api('GET', eligibility + paperId, undefined, 'outsider')).status, 404);
  assert.deepEqual(await all('SELECT id FROM class_exam_assignments'), []);
  for (const [body, expected] of [
    [{...input,saved_paper_id:invalidImage}, 'UNSUPPORTED_RESTRICTED_QUESTION'],
    [{...input,saved_paper_id:realGradeLike}, 'UNSUPPORTED_RESTRICTED_SOURCE'],
    [{...input,source_assignment_id:'legacy'}, 'UNSUPPORTED_RESTRICTED_SOURCE'],
    [{...input,student_hidden:true}, 'INVALID_ANSWER_VISIBILITY'],
    [{...input,student_ids:['foreign']}, 'ASSIGNMENT_SCOPE_CHANGED'],
  ]) {
    const refused = await api('POST', route, body);
    assert.equal(refused.body.code, expected, JSON.stringify(refused));
    assert.equal(refused.body.saved, false);
  }
  assert.equal((await api('POST', route, input, 'outsider')).status, 403);
  assert.equal((await api('POST', route, input, null, studentKey('s01'))).status, 401);
  assert.deepEqual(await all('SELECT id FROM class_exam_assignments'), []);

  const [first, second] = await Promise.all([api('POST', route, input), api('POST', route, input)]);
  for (const response of [first,second]) {
    assert.equal(response.status, 200, JSON.stringify(response));
    assert.equal(response.body.saved, true);
    assert.equal(response.body.assignment.answer_visibility, 'withheld');
    assert.equal(response.body.assignment.hide_answers_solutions, true);
    assert.deepEqual(response.body.assignment.student_ids, ['s01','s02']);
  }
  assert.equal(first.body.assignment.id, second.body.assignment.id);
  const id = first.body.assignment.id;
  const releaseRoute = policyRoute + '/' + id + '/release';
  const legacyRoute = 'class-exam-assignments';
  const env = {DB:db};
  const stored = (await all('SELECT * FROM class_exam_assignments WHERE id=?', id))[0];
  const problem = JSON.parse(stored.mixed_payload_json);
  assert.equal(stored.student_hidden, 0);
  assert.equal(stored.source_type, 'd09_restricted_v1');
  assert.equal(stored.pdf_object_key, '');
  assert.deepEqual(problem.questions[0].choices, example.choices);
  assert.doesNotMatch(stored.mixed_payload_json, /SECRET|mixed_payload_json|original[/]|similar[/]|questionUid|correctChoice|answerIdx/i);
  assert.deepEqual(await all('SELECT student_id FROM class_exam_assignment_recipients WHERE assignment_id=? ORDER BY student_id', id),
    [{student_id:'s01'}, {student_id:'s02'}]);
  assert.equal((await all('SELECT * FROM class_exam_assignment_questions WHERE assignment_id=?', id)).length, 1);
  assert.equal((await all('SELECT * FROM exam_grade_paper WHERE a=?', id)).length, 0);
  assert.equal(await releasedAssignmentPayload(env,id,'s01'), null);
  assert.equal((await loadAssignmentAnswerPolicies(env,[stored],'s01')).get(id).answer_visibility, 'withheld');
  assert.equal((await api('POST', route, {...input,student_ids:['s03']})).status, 409);
  assert.equal((await api('POST', legacyRoute, {...input,hide_answers_solutions:false})).status, 409);
  assert.equal((await api('POST', legacyRoute, {...input,saved_paper_id:undefined,source_assignment_id:id,hide_answers_solutions:false})).status, 409);
  const legacyTeacherStatus = await api('GET', legacyRoute+'/'+id+'/status');
  assert.equal(legacyTeacherStatus.body.assignment.answer_visibility, 'withheld');
  assert.equal((await api('GET', legacyRoute+'/'+id+'/output?mode=sol')).status, 409);
  assert.equal((await api('POST', legacyRoute+'/'+id+'/pdf', {})).status, 409);
  await assert.rejects(db.prepare('UPDATE class_exam_assignments SET mixed_payload_json=? WHERE id=?')
    .bind(JSON.stringify({questions:[example]}), id).run(), /D09_RESTRICTED_ASSIGNMENT_IMMUTABLE/);

  assert.equal((await api('GET', releaseRoute, undefined, 'outsider')).status, 403);
  assert.equal((await api('POST', releaseRoute, {}, null, studentKey('s01'))).status, 401);
  assert.equal((await api('POST', releaseRoute, {}, 'teacher', studentKey('s01'))).status, 403);
  const releaseRaw = await fetch('http://localhost/api/' + releaseRoute, { headers: {
    Authorization: 'Basic ' + Buffer.from('teacher:grading-test-password').toString('base64'),
  } });
  assert.equal(releaseRaw.headers.get('Cache-Control'), 'no-store');
  const releaseCheck = await releaseRaw.json();
  assert.equal(releaseCheck.recipient_count, 2);
  assert.equal(releaseCheck.can_release, true);
  const oldRequest = { recipient_fingerprint: releaseCheck.recipient_fingerprint };

  await db.prepare("INSERT INTO class_exam_assignment_exclusions(assignment_id,student_id,reason) VALUES (?,'s02','manual')")
    .bind(id).run();
  assert.equal((await api('POST', releaseRoute, oldRequest)).body.code, 'RELEASE_SCOPE_CHANGED');
  assert.equal(await releasedAssignmentPayload(env,id,'s01'), null);
  const confirmation = await api('GET', releaseRoute);
  assert.equal(confirmation.body.recipient_count, 1);
  const exact = { recipient_fingerprint: confirmation.body.recipient_fingerprint };
  const replies = await Promise.all([api('POST', releaseRoute, exact), api('POST', releaseRoute, exact)]);
  for (const r of replies) {
    assert.equal(r.status, 200, JSON.stringify(r));
    assert.equal(r.body.answer_visibility, 'released');
    assert.equal(r.body.can_release, false);
    assert.equal(r.body.recipient_count, 1);
  }
  assert.equal(replies[0].body.released_at, replies[1].body.released_at);
  assert.match(await releasedAssignmentPayload(env,id,'s01'), /SYNTHETIC-ANSWER-SECRET/);
  assert.equal(await releasedAssignmentPayload(env,id,'s02'), null);
  assert.equal(await releasedAssignmentPayload(env,id,'s03'), null);
  assert.equal((await loadAssignmentAnswerPolicies(env,[stored],'s01')).get(id).answer_visibility, 'released');
  assert.equal((await loadAssignmentAnswerPolicies(env,[stored],'s02')).get(id).answer_visibility, 'withheld');
  assert.deepEqual(await all('SELECT released_by,released_recipient_ids_json FROM class_exam_answer_visibility_v1'),
    [{ released_by:'teacher', released_recipient_ids_json:'["s01"]' }]);
  await db.prepare("DELETE FROM class_exam_assignment_exclusions WHERE assignment_id=? AND student_id='s02'").bind(id).run();
  assert.equal(await releasedAssignmentPayload(env,id,'s02'), null, 'restoring a pupil does not expand the release scope');
  assert.equal((await api('POST', releaseRoute, exact)).body.recipient_count, 1);
  assert.equal((await api('GET', legacyRoute+'/'+id+'/status')).body.assignment.answer_visibility, 'released');
  assert.doesNotMatch((await all('SELECT mixed_payload_json FROM class_exam_assignments WHERE id=?', id))[0].mixed_payload_json, /SECRET/);
  await assert.rejects(db.prepare('UPDATE class_exam_answer_visibility_v1 SET released_by=? WHERE assignment_id=?')
    .bind('outsider',id).run(), /D09_ANSWER_RELEASE_IMMUTABLE/);

  const cancelledIssue = await api('POST', route, {...input,assignment_batch_id:randomUUID()});
  assert.equal(cancelledIssue.status, 200);
  const cancelled = cancelledIssue.body.assignment.id;
  const cancelledPath = policyRoute + '/' + cancelled + '/release';
  const cancelConfirmation = await api('GET', cancelledPath);
  await db.prepare("UPDATE class_exam_assignments SET cancelled_at=datetime('now') WHERE id=?").bind(cancelled).run();
  const denied = await api('POST', cancelledPath, {recipient_fingerprint:cancelConfirmation.body.recipient_fingerprint});
  assert.equal(denied.body.code, 'RELEASE_NOT_ALLOWED');
  assert.equal(await releasedAssignmentPayload(env,cancelled,'s01'), null);
});

test('real Archive2 save verifies a mixed objective/written text sheet before restricted issuance', async t => {
  // Leave canonical upload, fingerprint, and store behavior intact. Read only
  // verified local catalog rows, then save through the real authenticated route.
  const file = 'original/high/h1/2final/26_순천고_2학기_기말_고1_기출.js';
  const r = relative => readFileSync(process.env.D09_TEST_ARCHIVE_DIR && relative.startsWith('data/')
    ? resolve(process.env.D09_TEST_ARCHIVE_DIR, relative)
    : new URL('../archive/' + relative, import.meta.url), 'utf8').replace(/\r\n/g, '\n');
  const indexName = canonical.SOURCE_VERIFICATION_INDEX_PATH;
  const manifestName = 'data/archive2-canonical-input-manifest.json';
  const manifest = JSON.parse(r(manifestName));
  const index = JSON.parse(r(indexName));
  const sourceName = 'data/archive2-source-verification/mixed-v1/sources/' + hash(file) + '.json';
  const shard = JSON.parse(r(sourceName));
  const rows = shard.schemaVersion.endsWith('-v2')
    ? canonical.decodeMixedRows(shard, { kind:'source', sourceFile:file }) : shard.records;
  const picked = [4,19].map(ordinal => rows.find(row => row.sourceOrdinal === ordinal));
  assert.ok(picked.every(row => row?.identity?.status === 'VERIFIED' && core.generalUseEligibility(row.record).ok));
  const raw = source.evaluate(r('exams/' + file), file);
  const questions = picked.map(row => ({
    ...raw[row.sourceOrdinal-1], questionUid:row.questionUid, sourceArchiveFile:file,
    sourceOrdinal:row.sourceOrdinal, sourceFingerprint:row.record.sourceFingerprint,
    ...Object.fromEntries(core.META_FIELDS.filter(key => row.record[key] !== undefined).map(key => [key,row.record[key]])),
  }));
  assert.equal(questions[0].choices.length, 5);
  assert.equal(questions[1].choices.length, 0);
  for (const question of questions)
    assert.equal(await source.fingerprint(question), question.sourceFingerprint);
  const requiredAssets = new Set([manifestName,indexName,sourceName,index.mixedLookup.context.path]);
  for (const row of picked) requiredAssets.add(index.mixedLookup.uidBuckets.find(bucket =>
    bucket.prefix === row.questionUid.slice(7,8)).path);
  const archiveAssets = [...requiredAssets].map(relative => [relative,r(relative)]);
  const {api, db, all} = await gradingFixture(t, { archiveAssets, bindings: { ASSIGNMENT_ANSWER_POLICY_V1_ENABLED:'true' } });
  await bootPolicy(db);
  const saved = await api('POST','archive-saved-papers',{
    schema_version:'archive-saved-paper-v1', save_batch_id:randomUUID(), index_version:manifest.projectionVersion,
    selection_filters:{ grade:'고1', primaryPaths:[], sourceFiles:[file] },
    papers:[{ part_index:0, questions, meta:{ title:'D09 검증용 문제지', qpp:4,
      questionUids:questions.map(q => q.questionUid), includeQr:true } }],
  });
  assert.equal(saved.status,200,JSON.stringify(saved));
  const paperId = saved.body.papers[0].id;
  const eligibility = await api('GET',policyRoute + '/eligibility?saved_paper_id=' + paperId);
  assert.equal(eligibility.body.eligible,true,JSON.stringify(eligibility));
  assert.deepEqual(await all('SELECT id FROM class_exam_assignments'), []);
  const issued = await api('POST',policyRoute + '/issue',{...makeInput(paperId),student_ids:['s01']});
  assert.equal(issued.status,200,JSON.stringify(issued));
  const id = issued.body.assignment.id;
  const pending = JSON.parse((await all('SELECT mixed_payload_json FROM class_exam_assignments WHERE id=?',id))[0].mixed_payload_json);
  assert.equal(pending.questions.length,2);
  assert.equal(pending.questions[0].content,questions[0].content.replace(/<br\s*\/?>/gi,'\n'));
  assert.equal(pending.questions[1].content,questions[1].content.replace(/<br\s*\/?>/gi,'\n'));
  assert.equal(pending.questions[1].choices,null);
  assert.ok(pending.questions.every(question => !('answer' in question) && !('solution' in question)));
  const releasePath = policyRoute + '/' + id + '/release';
  const check = await api('GET',releasePath);
  assert.equal(check.body.recipient_count,1);
  const done = await api('POST',releasePath,{recipient_fingerprint:check.body.recipient_fingerprint});
  assert.equal(done.body.answer_visibility,'released',JSON.stringify(done));
  const output = JSON.parse(await releasedAssignmentPayload({DB:db},id,'s01'));
  assert.equal(output.questions[1].answer,String(questions[1].answer));
  assert.equal(await releasedAssignmentPayload({DB:db},id,'s02'),null);
});
