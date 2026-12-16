'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { fixture, assignment, post, bearer, endpoint, file, uid, sha } = require('./fixtures/question-quality.cjs');

test('issued question reports, scoped moderation and immutable audit on isolated D1', { timeout: 60000 }, async t => {
  const w = await fixture();
  t.after(() => w.dispose());
  const { db, identity, studentHeaders, request } = w;
  const admin = bearer(w.admin), teacher = bearer(w.teacherSession);
  const paper = { assignment_id: assignment, order_no: 2, category: 'condition' };
  const mine = { ...paper, student_id: identity.id };
  const send = (payload, headers=studentHeaders) => request(endpoint, post(payload, headers));
  const row = sql => db.prepare(sql).first();
  const status = args => request(endpoint + '/status', post(args, admin));
  const queue = async (state='open') => (await request(endpoint + '?state=' + state, { headers: admin })).json();
  const unchanged = async () => Promise.all([
    row("SELECT * FROM exam_sessions WHERE id='qa-navigation-session'"),
    row("SELECT * FROM class_exam_assignments WHERE id='qa-navigation-complete'"),
    row("SELECT * FROM class_exam_assignment_questions WHERE assignment_id='qa-navigation-complete' AND order_no=2")
  ]);
  const original = await unchanged();

  assert.equal((await send(mine, {})).status, 401);
  assert.equal((await send(mine, { ...studentHeaders, ...teacher })).status, 403);
  assert.equal((await send(mine, teacher)).status, 400);
  assert.equal((await send({ ...mine, question_uid: uid(1) })).status, 400);
  assert.equal((await send({ ...mine, text: identity.name })).status, 400);
  assert.equal((await send({ ...mine, order_no: '1' })).status, 400);
  assert.equal((await send({ ...mine, category: 'other' })).status, 400);
  assert.equal((await send({ ...mine, assignment_id:'qa-navigation-second' })).status, 409);
  assert.equal((await send({ ...mine, order_no: 3 })).status, 409);
  for (const headers of [studentHeaders, teacher, { ...teacher, 'X-APMS-Workspace':'operations' }]) {
    assert.equal((await request(endpoint, { headers })).status, 403);
    assert.equal((await request(endpoint+'/status', post({}, headers))).status, 403);
  }
  for (const [block, restore] of [
    ["UPDATE class_exam_assignments SET student_hidden=1", "UPDATE class_exam_assignments SET student_hidden=0"],
    ["UPDATE class_exam_assignments SET cancelled_at='2026-01-01'", "UPDATE class_exam_assignments SET cancelled_at=NULL"],
    ["UPDATE exam_sessions SET grade_active=0, grade_staged=1", "UPDATE exam_sessions SET grade_active=NULL, grade_staged=0"],
    ["UPDATE class_exam_assignment_questions SET resolution_status='LEGACY_INFERRED'", "UPDATE class_exam_assignment_questions SET resolution_status='VERIFIED'"],
    ["UPDATE class_exam_assignment_questions SET source_fingerprint=NULL WHERE order_no=2", "UPDATE class_exam_assignment_questions SET source_fingerprint='"+sha('issued-2')+"' WHERE order_no=2"],
    ["INSERT INTO class_exam_assignment_exclusions(assignment_id,student_id) VALUES ('"+assignment+"','"+identity.id+"')", "DELETE FROM class_exam_assignment_exclusions"],
    ["DELETE FROM class_exam_assignment_recipients WHERE assignment_id='"+assignment+"'", "INSERT INTO class_exam_assignment_recipients(assignment_id,student_id) VALUES ('"+assignment+"','"+identity.id+"')"],
  ]) {
    await db.prepare(block).run();
    assert.equal((await send(mine)).status, 409, block);
    await db.prepare(restore).run();
  }
  await db.prepare("DELETE FROM teacher_classes WHERE teacher_id='qa-navigation-teacher'").run();
  assert.equal((await send(paper,teacher)).status,409);
  await db.prepare("INSERT INTO teacher_classes(teacher_id,class_id) VALUES ('qa-navigation-teacher','qa-navigation-class')").run();
  assert.equal((await queue()).rows.length,0);
  const reports = await Promise.all(Array.from({length:5}, async () => (await send(mine)).json()));
  assert.equal(reports.filter(r => r.duplicate === false).length,1);
  assert.equal(reports.filter(r => r.duplicate === true).length,4);
  for (const r of reports) assert.deepEqual(Object.keys(r).sort(), ['duplicate','success']);
  assert.deepEqual(await (await send(paper,teacher)).json(),{success:true,duplicate:false});
  assert.deepEqual(await (await send({...paper,assignment_id:'qa-navigation-second'},teacher)).json(),{success:true,duplicate:true});
  const [ticket] = (await queue()).rows;
  assert.equal(ticket.reports,2);
  assert.equal(ticket.question_uid,uid(2));
  assert.equal(ticket.source_archive_file,file);
  assert.equal(ticket.source_question_ordinal,2);
  assert.equal(ticket.source_fingerprint,sha('issued-2'));
  for (const key of ['reporter_key','limit_key','student_id','assignment_id','answer','solution','class_id']) assert.ok(!(key in ticket));
  const json = JSON.stringify((await db.prepare('SELECT * FROM question_quality_reports').all()).results);
  for (const key of [identity.id,identity.name,w.student.student_token,assignment,identity.teacherLogin]) assert.ok(!json.includes(key));

  const move = (previous,next,revision,review_commit='') => ({case_id:ticket.id,previous,next,revision,review_commit});
  assert.equal((await status(move('open','verified',0))).status,400);
  assert.equal((await status(move('open','review',0))).status,200);
  assert.equal((await status(move('open','review',0))).status,409);
  assert.equal((await status(move('review','correction',1))).status,200);
  assert.equal((await status(move('correction','verified',2))).status,400);
  assert.equal((await status(move('correction','verified',2,'a'.repeat(40)))).status,200);
  assert.equal((await queue('verified')).rows[0].review_commit,'a'.repeat(40));
  assert.equal((await status(move('verified','review',3))).status,200);
  assert.equal((await status(move('review','dismissed',4))).status,200);
  assert.equal((await row('SELECT COUNT(*) n FROM question_quality_events')).n,5);
  await assert.rejects(db.prepare('DELETE FROM question_quality_events').run(),/AUDIT_IMMUTABLE/);
  assert.deepEqual(await unchanged(),original);
  for (const category of ['answer','explanation','figure','notation','similar_link','type'])
    assert.equal((await send({...mine,category})).status,200);
  await db.prepare("UPDATE class_exam_assignment_questions SET source_fingerprint=? WHERE order_no=2").bind(sha('edited')).run();
  assert.deepEqual(await (await send(mine)).json(),{success:true,duplicate:false});
  assert.equal((await queue()).rows.length,7);
  // Same item, a new issued metadata version. Retries survive a full daily limit.
  for (let i=0;i<12;i++) {
    await db.prepare("UPDATE class_exam_assignment_questions SET metadata_hash=? WHERE order_no=2").bind(sha('meta-'+i+'-next')).run();
    assert.deepEqual(await (await send(mine)).json(),{success:true,duplicate:false});
  }
  assert.equal((await send({...mine,category:'figure'})).status,429);
  assert.deepEqual(await (await send(mine)).json(),{success:true,duplicate:true});
  await db.prepare(`INSERT INTO class_exam_assignment_lifecycle_events
    (event_id,assignment_id,related_assignment_id,actor_teacher_id,operation,operation_identity)
    VALUES ('repl','qa-navigation-pending',?,'qa-navigation-teacher','REPLACEMENT_ASSIGNMENT','repl')`).bind(assignment).run();
  assert.equal((await send(mine)).status,409);
  const total = await row('SELECT COUNT(*) n FROM question_quality_reports');
  await db.prepare('DROP TRIGGER qq_count').run(); // interrupted migration, this isolated DB only
  assert.equal((await send({...paper,assignment_id:'qa-navigation-second',category:'figure'},teacher)).status,503);
  assert.deepEqual(await row('SELECT COUNT(*) n FROM question_quality_reports'),total);
});

test('default off does not activate by creating tables alone', { timeout: 60000 }, async t => {
  const w = await fixture(false);
  t.after(() => w.dispose());
  const res = await w.request(endpoint, {headers:bearer(w.admin)});
  assert.equal(res.status,503);
  assert.equal((await res.json()).code,'FEATURE_UNAVAILABLE');
});
