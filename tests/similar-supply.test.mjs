import { test } from 'node:test';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
import { DatabaseSync } from 'node:sqlite';
import fs from 'node:fs';
import { createLocalStudentWorker } from './student-portal-accessibility-worker.cjs';
import { applyD1Script } from './helpers/d1-fixture-sql.cjs';
import { coverageSql, exposureSql, demandSql } from '../apmath/worker-backup/worker/helpers/similar-demand.js';
import { packSupply, alignPaper } from '../tools/lib/build-similar-supply.mjs';
import supply from '../apmath/js/similar-supply.js';
import matcher from '../apmath/student/self-study-similar.js';

const root = fileURLToPath(new URL('../', import.meta.url));
const lifecycle = fs.readFileSync(root + 'apmath/worker-backup/worker/migrations/20261002_archive2_paper_lifecycle_foundation.sql', 'utf8');
const uid = n => 'qid_v1_' + n.toString(16).padStart(64, '0');
const version = 'archive2-canonical-v1:' + 'b'.repeat(64);
const source = (n, changes) => ({ uid: uid(n), file: 'original/시험-' + n + '.js', no: '1',
  course: '고2|ALGEBRA', tpl: 'TPL', pt: 'PT', status: 'ok', typed: true, direct: new Set(),
  broken: 0, held: 0, ...changes });
const wrong = (n, learners = 1, attempts = learners) => ({ uid: uid(n), learners, attempts });
function assess(rows, assigned = [], demand = [wrong(1)]) {
  const entries = packSupply(rows, version, []);
  const pools = entries.slice(0, -1).map(row => supply.decode(JSON.parse(row.content)));
  return supply.analyze({ assigned, rows: demand }, pools);
}

test('Availability is disjoint, same-course, verified, ready and not already assigned', () => {
  const rows = [
    source(1, { direct: new Set([uid(2), uid(3)]) }), source(2), source(3), source(4),
    source(5, { tpl: 'other' }), source(6, { course: '중3|MIDDLE' }),
    source(7, { status: 'hold' }), source(8, { status: 'link' }), source(9, { typed: false }),
    source(10, { file: 'original/시험-1.js' })
  ];
  const [row] = assess(rows, [uid(3)]);
  assert.deepEqual(row.supply, { direct: 1, tpl: 1, pt: 1, available: 3, excluded: 1, broken: 1, held: 1, unverified: 1 });
  assert.equal(row.group, 'ready');
  assert.equal(assess(rows, [2, 3, 4, 5].map(uid))[0].group, 'used');
  assert.equal(assess([source(1), source(2, { tpl: 'B' }), source(3, { tpl: 'C' })])[0].group, 'narrow');
  assert.equal(assess([source(1), source(2), source(3)])[0].group, 'direct');
  assert.equal(assess([source(1, { direct: new Set(['ALIVE-X1', 'ALITE-X2']) })])[0].supply.direct, 2);
});

test('Missing or broken classification, quality and missing demand source do not become production gaps', () => {
  for (const [changes, group] of [[{ pt: '' }, 'metadata'], [{ tpl: '' }, 'metadata'], [{ status: 'hold' }, 'quality'],
    [{ course: '?' }, 'metadata'], [{ held: 2 }, 'quality'], [{ status: 'link' }, 'link'], [{ broken: 1 }, 'link']]) {
    const [row] = assess([source(1, changes)]);
    assert.equal(row.group, group);
    assert.equal(row.score, 0);
  }
  assert.equal(assess([source(2)])[0].group, 'link');
  assert.equal(assess([source(1), source(2, { typed: false })])[0].group, 'metadata');
  assert.equal(assess([source(1), source(2, { status: 'hold' })])[0].group, 'quality');
  assert.equal(assess([source(1), source(2, { status: 'link' })])[0].group, 'link');
  assert.throws(() => assess([source(1), source(1)]));
  assert.throws(() => assess([source(1, { direct: new Set([uid(42)]) })]));
  assert.throws(() => assess([source(1)], [], [wrong(1), wrong(1)]));
  const original = [{ id: 1 }, { id: 2 }];
  assert.deepEqual(alignPaper(original, [{ sourceQid: 1 }, { sourceQid: 1 }], matcher), [-1, -1]);
  assert.deepEqual(alignPaper(original, [{ sourceQid: 2 }, { sourceQid: 1 }], matcher), [1, 0]);
  assert.deepEqual(alignPaper(original, [{ id: 1 }], matcher), [-1, -1]);
});

test('Production order uses distinct learners × inventory shortfall, not raw repeats. A new publication reranks without persisting demand.', async () => {
  const data = { rows: [wrong(1, 2, 19), wrong(2, 3)], assigned: [] };
  const a = source(1), b = source(2, { tpl: 'T2', pt: 'P2' });
  const c = source(3, { tpl: 'T2', pt: 'P2' });
  const old = globalThis.document;
  globalThis.document = { baseURI: 'https://local.invalid/apmath/' };
  try {
    let entries;
    const reader = { async fetch(url) {
      const entry = entries.find(row => url.endsWith(row.path));
      if (entry) return new Response(entry.content);
      return Response.json({ indexVersion: version });
    } };
    entries = packSupply([a, b, c], version, []);
    const before = await supply.inventory(data, reader);
    assert.deepEqual(before.rows.map(r => [r.uid, r.score]), [[a.uid, 4], [b.uid, 3]]);
    a.direct.add(uid(4)); a.direct.add(uid(5));
    entries = packSupply([a, b, c, source(4), source(5)], version, []);
    const after = await supply.inventory(data, reader);
    assert.deepEqual(after.rows.map(r => [r.uid, r.group]), [[b.uid, 'create'], [a.uid, 'ready']]);
    assert.doesNotMatch(supply.workNote(after.rows[1]), /19건|2명|learners|attempts/);
    entries[0].content[3] ^= 1;
    await assert.rejects(supply.inventory(data, reader), /INVENTORY_INVALID/);
    entries = packSupply([a, b, c, source(4), source(5)], version.replaceAll('b', 'c'), []);
    await assert.rejects(supply.inventory(data, reader), /INVENTORY_INVALID/);
  } finally {
    if (old === undefined) delete globalThis.document;
    else globalThis.document = old;
  }
});

test('The period and demand join use class/date and session-keyed indexes, not a global live-view scan', () => {
  const db = new DatabaseSync(':memory:');
  try {
    db.exec(fs.readFileSync(root + 'apmath/worker-backup/worker/schema.sql', 'utf8'));
    db.exec(lifecycle);
    for (const sql of [coverageSql, exposureSql, demandSql]) {
      const plan = db.prepare('EXPLAIN QUERY PLAN ' + sql).all().map(row => row.detail).join('\n');
      assert.match(plan, /SEARCH a USING INDEX idx_class_exam_assignments_source_identity/);
      assert.match(plan, /SEARCH cancelled USING INDEX idx_archive_assignment_events_assignment_time/);
      assert.match(plan, /SEARCH replacement USING INDEX idx_archive_assignment_events_related/);
      assert.doesNotMatch(plan, /SCAN (?:wrong_answers|exam_sessions|exam_grade_case|cancelled|replacement|[qwtihg])\b/);
      if (sql === exposureSql) {
        assert.match(plan, /SEARCH paper USING INDEX .* \(id=\?\)/);
        assert.match(plan, /SEARCH known USING INDEX .* \(assignment_id=\? AND order_no=\?\)/);
      }
      if (sql === demandSql) {
        assert.match(plan, /SEARCH s USING INDEX eg_hist_owner/);
        assert.match(plan, /SEARCH w USING COVERING INDEX eg_wrong_lookup/);
        assert.match(plan, /SEARCH i USING INDEX idx_assessment_result_items_session_order_unique/);
      }
    }
  } finally { db.close(); }
});

test('Real worker + isolated D1: teacher scope, exact completed results, response has no student identity', async () => {
  const worker = await createLocalStudentWorker(root);
  const { db, identity, request, teacherSession } = worker;
  const headers = { Authorization: 'Bearer ' + teacherSession.session_token };
  const cls = 'qa-navigation-class';
  const endpoint = 'wrong-clinics/similar-demand?class_id=' + cls;
  const query = async () => {
    const response = await request(endpoint, { headers });
    assert.equal(response.status, 200);
    assert.match(response.headers.get('cache-control'), /no-store/);
    const raw = await response.text();
    for (const text of [identity.id, identity.name, identity.outsiderId, 'student_id', 'session_id', 'assignment_id', 'private-title', cls])
      assert.equal(raw.includes(text), false, text);
    return JSON.parse(raw);
  };
  const insert = (sql, ...params) => db.prepare(sql).bind(...params).run();
  const date = offset => new Date(Date.now() + (9 + offset * 24) * 3600000).toISOString().slice(0, 10);
  const t = identity.id;
  try {
    assert.equal((await request(endpoint)).status, 403);
    assert.equal((await request(endpoint.replace(cls, 'qa-navigation-other-class'), { headers })).status, 403);
    assert.equal((await request(endpoint + '&days=365', { headers })).status, 400);
    assert.equal((await request(endpoint + '&student_id=x', { headers })).status, 400);
    const beforeLifecycle = await request(endpoint, { headers });
    assert.equal(beforeLifecycle.status, 503, 'do not report demand before the lifecycle migration');
    assert.deepEqual(await beforeLifecycle.json(), { success: false, error: 'DEMAND_UNAVAILABLE' });
    await applyD1Script(db, lifecycle);
    for (const [a, offset, item = 1] of [['first', 0], ['second', -29], ['expired', -30], ['future', 1, 2],
      ['excluded', 0], ['hidden', 0], ['cancelled-at', 0, 3], ['cancel-event', 0, 4], ['replaced', 0]]) {
      await insert(`INSERT INTO class_exam_assignments(id, class_id, exam_title, exam_date, question_count, student_hidden)
        VALUES (?,?,'private-title-'||?,?,2,?)`, a, cls, a, date(offset), Number(a === 'hidden'));
      await insert(`INSERT INTO class_exam_assignment_questions(assignment_id,order_no,question_uid,source_archive_file,source_question_ordinal,resolution_status)
        VALUES (?,1,?,'original/a.js',1,'VERIFIED')`, a, uid(item));
      await insert(`INSERT INTO exam_sessions(id,student_id,class_id,assignment_id,exam_date,question_count) VALUES (?,?,?,?,?,2)`, a, t, cls, a, date(offset));
      await insert(`INSERT INTO wrong_answers(session_id,student_id,question_id) VALUES (?,?,'1'),(?,?,'1'),(?,?,'1a'),(?,?,'1')`,
        a, t, a, t, a, t, a, identity.outsiderId);
    }
    await insert("INSERT INTO class_exam_assignment_exclusions(assignment_id,student_id) VALUES ('excluded',?)", t);
    await insert("UPDATE class_exam_assignments SET cancelled_at=? WHERE id='cancelled-at'", date(0));
    await insert(`INSERT INTO class_exam_assignment_questions(assignment_id,order_no,question_uid,source_archive_file,source_question_ordinal,resolution_status)
      VALUES ('replaced',2,?,'original/a.js',2,'VERIFIED')`, uid(5));
    await insert(`INSERT INTO class_exam_assignment_lifecycle_events
      (event_id,assignment_id,related_assignment_id,actor_teacher_id,operation,operation_identity)
      VALUES ('cancel-event','cancel-event',NULL,?,'CANCEL','cancel-event'),
             ('replacement','first','replaced',?,'REPLACEMENT_ASSIGNMENT','replacement')`, identity.teacherLogin, identity.teacherLogin);
    await insert("INSERT INTO wrong_answers(session_id,student_id,question_id) VALUES ('first',?,'2')", t);
    const first = await query();
    assert.deepEqual(first.rows, [wrong(1, 1, 2)]);
    assert.equal(first.unlinked, 1);
    assert.deepEqual(first.assigned, [uid(1), uid(2)]);
    // A future unit worksheet may have only a frozen payload. It affects
    // available inventory, never the number of confirmed wrong answers.
    const generated = 'ALITE-DEMO-B01-Q01-C01';
    const mix = (id, count, questions, offset = 2, owner = cls) => insert(
      `INSERT INTO class_exam_assignments(id,class_id,exam_title,exam_date,question_count,archive_file,mixed_payload_json)
       VALUES (?,?,'private-title',?,?,'MIXED:'||?1,?)`, id, owner, date(offset), count,
      typeof questions === 'string' ? questions : JSON.stringify({ questions }));
    await mix('planned', 7, [
      { questionUid: uid(10), solution: 'private-title' }, { questionUid: uid(11) },
      { source_question_uid: uid(12) }, { _sourceQuestionUid: uid(13) },
      { questionUid: generated, generatedUid: generated }, { questionUid: 'private-title' }, 'not-an-object'
    ]);
    await insert(`INSERT INTO class_exam_assignment_questions(assignment_id,order_no,resolution_status)
      VALUES ('planned',1,'UNRESOLVED')`);
    await insert(`INSERT INTO class_exam_assignment_questions(assignment_id,order_no,question_uid,source_archive_file,source_question_ordinal,resolution_status)
      VALUES ('planned',2,?,'original/a.js',2,'VERIFIED')`, uid(2));
    await mix('misaligned', 2, [{ questionUid: uid(14) }]);
    await mix('malformed', 1, '{bad');
    await mix('not-an-array', 1, { questionUid: uid(14) });
    await mix('too-far-away', 1, [{ questionUid: uid(15) }], 46);
    await mix('other-class', 1, [{ questionUid: uid(16) }], 0, 'qa-navigation-other-class');
    const planned = await query();
    assert.deepEqual(planned.assigned, [generated, uid(1), uid(2), uid(10), uid(12), uid(13)]);
    assert.equal(planned.unknownAssigned, first.unknownAssigned + 6);
    assert.deepEqual(planned.rows, first.rows);
    assert.equal(planned.unlinked, first.unlinked);
    await insert("UPDATE class_exam_assignments SET cancelled_at=? WHERE id='planned'", date(0));
    assert.deepEqual((await query()).assigned, first.assigned);
    const short = await (await request(endpoint + '&days=7', { headers })).json();
    assert.deepEqual(short.rows, [wrong(1)]);
    await insert("INSERT INTO assessment_result_items(session_id,student_id,order_no,result_status) VALUES ('first',?,1,'partial')", t);
    assert.deepEqual((await query()).rows, [wrong(1)]);
    await insert("UPDATE exam_sessions SET grade_active=0 WHERE id='second'");
    assert.deepEqual((await query()).rows, []);
    await insert("INSERT INTO exam_grade_rubric VALUES ('first',1,1,'r','hash','{}')");
    await insert("INSERT INTO exam_grade_line VALUES ('first',1,1,?,'original/a.js',1,'objective',10000,'{}')", uid(1));
    await insert("INSERT INTO exam_grade_seal VALUES ('first',1,'s')");
    await insert("INSERT INTO exam_grade_paper(a,mode,active_v) VALUES ('first','actual100',1)");
    await insert("DELETE FROM assessment_result_items WHERE session_id='first'");
    await insert("UPDATE exam_sessions SET grade_active=1 WHERE id='first'");
    await insert("INSERT INTO exam_grade_projection VALUES ('first','first',?,'first',1,1,0,1,'x')", t);
    await insert("INSERT INTO exam_grade_head(a,t,round_no,revision,state,edits_used,sid) VALUES ('first',?,1,1,'submitted',0,'first')", t);
    await insert(`INSERT INTO assessment_result_items(session_id,student_id,assignment_id,order_no,result_status,is_correct,
      source_question_uid,source_identity_status,score,max_score,earned_x100,cap_x100,input_role)
      VALUES ('first',?,'first',1,'wrong',0,?,'VERIFIED',0,100,0,10000,'legacy_unknown')`, t, uid(1));
    assert.deepEqual((await query()).rows, [], 'provisional is not confirmed wrong demand');
    await insert("UPDATE exam_grade_projection SET missing=0 WHERE sid='first'");
    assert.deepEqual((await query()).rows, [wrong(1)]);
    await insert("UPDATE exam_grade_head SET round_no=2 WHERE a='first'");
    assert.deepEqual((await query()).rows, [], 'an older projection cannot serve as the submitted head for a newer round');
    await insert("UPDATE exam_grade_projection SET round_no=2 WHERE sid='first'");
    assert.deepEqual((await query()).rows, [wrong(1)]);
    await insert("UPDATE exam_grade_head SET state='withdrawn',sid=NULL,edits_used=1 WHERE a='first'");
    assert.deepEqual((await query()).rows, []);
  } finally { await worker.dispose(); }
});
