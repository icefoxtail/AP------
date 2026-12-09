import test from "node:test";
import assert from "node:assert/strict";
import { DatabaseSync } from "node:sqlite";
import { issueFromHistory } from "../apmath/worker-backup/worker/helpers/archive2-history-issue.js";
import { loadQuestionHistory } from "../apmath/worker-backup/worker/helpers/archive2-questions.js";

function fixture() {
  const db = new DatabaseSync(":memory:");
  db.exec(`
    CREATE TABLE class_exam_assignments(id TEXT PRIMARY KEY,class_id,exam_date,exam_title,question_count,archive_file,
      source_type,mixed_payload_json,subject,pdf_qpp,cancelled_at,saved_paper_id,archive2_write_key,archive2_snapshot_hash,pack_id,pack_hash);
    CREATE UNIQUE INDEX writes ON class_exam_assignments(archive2_write_key) WHERE archive2_write_key IS NOT NULL;
    CREATE TABLE class_exam_assignment_recipients(assignment_id,student_id,PRIMARY KEY(assignment_id,student_id));
    CREATE TABLE class_exam_assignment_questions(assignment_id,order_no,resolution_status,metadata_json,PRIMARY KEY(assignment_id,order_no));
    CREATE TABLE exam_blueprints(archive_file,question_no,metadata_json,PRIMARY KEY(archive_file,question_no));
    CREATE TABLE archive2_assignment_context_snapshots(assignment_id PRIMARY KEY,saved_paper_id,saved_paper_snapshot_hash,
      output_context_hash,assignment_context_hash,context_json);
    CREATE TABLE students(id,status); CREATE TABLE class_students(class_id,student_id);
    CREATE TABLE teacher_classes(teacher_id,class_id); CREATE TABLE exam_sessions(assignment_id,student_id,score);
    INSERT INTO teacher_classes VALUES ('t','A'),('t','B');
    INSERT INTO students VALUES ('s1','active'),('s2','active'),('s3','재원'),('s4','withdrawn');
    INSERT INTO class_students VALUES ('A','s1'),('A','s2'),('B','s2'),('B','s3'),('B','s4');
    INSERT INTO class_exam_assignment_recipients VALUES ('original','s1');
    INSERT INTO exam_sessions VALUES ('original','s1',100);
    INSERT INTO class_exam_assignment_questions VALUES ('original',1,'VERIFIED','old evidence');
    INSERT INTO exam_blueprints VALUES ('original.js',1,'type1'),('original.js',2,'type2');
  `);
  const paper = JSON.stringify({ meta:{qpp:6,includeQr:true}, questions:[{id:7,score:3,answer:2},{id:5,score:4,answer:3}] });
  db.prepare("INSERT INTO class_exam_assignments(id,class_id,exam_date,exam_title,question_count,archive_file,mixed_payload_json,pack_id,pack_hash) VALUES ('original','A','2026-12-04','same',2,'original.js',?,'pack','old hash')").run(paper);
  function prepare(sql) {
    const statement = db.prepare(sql);
    return { args: [], bind(...args) { this.args = args; return this; },
      async all() { return { results: statement.all(...this.args) }; },
      async first() { return statement.get(...this.args); }, run() { return statement.run(...this.args); } };
  }
  const env = { DB: { prepare, async batch(statements) {
    db.exec("BEGIN");
    try { for (const stmt of statements) stmt.run(); db.exec("COMMIT"); }
    catch (error) { db.exec("ROLLBACK"); throw error; }
  } } };
  const input = { class_id: "B", exam_date: "2026-12-04", source_assignment_id: "original", assignment_batch_id: crypto.randomUUID() };
  const issue = (ids, overrides = {}, actor = {role:"teacher",id:"t"}, grade="중2") => issueFromHistory(env, actor, {...input,...overrides}, ids, {grade});
  const recipients = id => db.prepare("SELECT student_id FROM class_exam_assignment_recipients WHERE assignment_id=? ORDER BY student_id").all(id).map(r => r.student_id);
  return {db, env, paper, issue, recipients};
}

test("reissue keeps the actual paper and metadata, creates independent recipient and submission records", async () => {
  const {db, paper, issue, recipients} = fixture();
  const result = await issue(["s2"], {class_id:"A", exam_title:"forged", mixed_payload_json:"forged"});
  assert.notEqual(result.id, "original");
  assert.equal(result.mixed_payload_json, paper);
  assert.equal(result.pdf_qpp, 6);
  assert.equal(result.exam_title, "same");
  assert.equal(result.pack_id, "pack");
  assert.equal(result.pack_hash, null);
  assert.deepEqual(recipients(result.id), ["s2"]);
  assert.deepEqual(recipients("original"), ["s1"]);
  assert.equal(db.prepare("SELECT COUNT(*) AS n FROM exam_sessions WHERE assignment_id=?").get(result.id).n, 0);
  assert.equal(db.prepare("SELECT score FROM exam_sessions WHERE assignment_id='original'").get().score, 100);
  assert.deepEqual(db.prepare("SELECT resolution_status FROM class_exam_assignment_questions WHERE assignment_id=? ORDER BY order_no").all(result.id).map(r=>r.resolution_status), ["VERIFIED","UNRESOLVED"]);
  assert.equal(db.prepare("SELECT metadata_json FROM exam_blueprints WHERE archive_file=? AND question_no=2").get(result.archive_file).metadata_json, "type2");
  const anotherClass = await issue(["s2","s3"]);
  assert.notEqual(anotherClass.id, result.id);
  assert.deepEqual(recipients(anotherClass.id), ["s2","s3"]);
});

test("concurrent duplicate submissions commit one roster, and retries cannot change it", async () => {
  const {db, issue, recipients} = fixture();
  const competing = await Promise.allSettled([issue(["s2"]),issue(["s3"])]);
  const success = competing.filter(r=>r.status==="fulfilled");
  assert.equal(success.length, 1);
  assert.equal(competing.find(r=>r.status==="rejected").reason.status, 409);
  const ids = recipients(success[0].value.id);
  assert.equal(ids.length, 1);
  assert.equal((await issue(ids)).id, success[0].value.id);
  assert.equal(db.prepare("SELECT COUNT(*) AS n FROM class_exam_assignments").get().n, 2);
});

test("legacy records without a snapshot, inaccessible sources and ineligible recipients cannot create an assignment", async () => {
  const {db,issue} = fixture();
  await assert.rejects(issue(["s2"], {}, {id:"other",role:"teacher"}), {status:403});
  await assert.rejects(issue(["s1"]), {status:409});
  await assert.rejects(issue(["s4"]), {status:409});
  db.exec("UPDATE class_exam_assignments SET mixed_payload_json=NULL WHERE id='original'");
  await assert.rejects(issue(["s2"]), {status:409,message:/당시 시험지 사본/});
  assert.equal(db.prepare("SELECT COUNT(*) AS n FROM class_exam_assignments").get().n, 1);
});

test("saved-paper history keeps the original print context and records the new delivery context", async () => {
  const {db,issue} = fixture();
  db.exec(`UPDATE class_exam_assignments SET saved_paper_id='saved' WHERE id='original';
    INSERT INTO archive2_assignment_context_snapshots VALUES ('original','saved','paper hash','print hash','old delivery',
      '{"output":{"qpp":6},"content":{"savedPaperId":"saved"},"assignment":{"targetStudentIds":["s1"]}}');`);
  const copy = await issue(["s3"]);
  assert.equal(copy.saved_paper_id,"saved");
  const ctx = db.prepare("SELECT * FROM archive2_assignment_context_snapshots WHERE assignment_id=?").get(copy.id);
  assert.equal(ctx.output_context_hash,"print hash");
  assert.equal(JSON.parse(ctx.context_json).assignment.relatedAssignmentId,"original");
  assert.deepEqual(JSON.parse(ctx.context_json).assignment.targetStudentIds,["s3"]);
});


test("historical issues preserve grade eligibility for each paper type and reject unknown target grades", async () => {
  const {db, issue} = fixture();
  const strictPaper = JSON.stringify({ questions:[{sourceArchiveFile:"exam.js",sourceGrade:"고1"}], meta:{} });
  db.prepare("UPDATE class_exam_assignments SET archive_file='MIXED:archive2-studio-key',archive2_write_key='strict',question_count=1,mixed_payload_json=? WHERE id='original'").run(strictPaper);
  await assert.rejects(issue(["s2"]), {status:409, message:/높은 학년/});
  const higher = await issue(["s2"], {}, undefined, "고2");
  await assert.rejects(issue(["s3"], {source_assignment_id:higher.id}), {status:409, message:/높은 학년/});
  await assert.rejects(issue(["s2"], {}, undefined, ""), {status:409, message:/반 학년/});
});

test("calculation history excludes prior worked examples without counting them as assessed questions", async () => {
  const {db, env} = fixture();
  db.exec(`
    ALTER TABLE class_exam_assignments ADD COLUMN created_at;
    ALTER TABLE class_exam_assignment_recipients ADD COLUMN created_at;
    ALTER TABLE class_exam_assignment_questions ADD COLUMN question_uid;
    ALTER TABLE class_exam_assignment_questions ADD COLUMN source_archive_file;
    CREATE TABLE class_exam_assignment_exclusions(assignment_id, student_id);
  `);
  const uid = digit => 'qid_v1_' + digit.repeat(64);
  const example = uid('a'), assessed = uid('b'), otherAssessed = uid('c'), unrelated = uid('d');
  const sourceKind = 'calculation-practice-v1';
  db.prepare(`UPDATE class_exam_assignments SET question_count=3, saved_paper_id='saved', archive2_write_key='write', mixed_payload_json=? WHERE id='original'`)
    .run(JSON.stringify({meta:{sourceKind, workedExamples:[{questionUid:example},{questionUid:example},null,{questionUid:'bad uid'}]}}));
  db.prepare("UPDATE class_exam_assignment_questions SET question_uid=? WHERE assignment_id='original'").run(assessed);
  db.prepare("INSERT INTO class_exam_assignment_questions(assignment_id,order_no,resolution_status,question_uid) VALUES ('original',2,'VERIFIED',?)").run(otherAssessed);
  db.exec("INSERT INTO class_exam_assignment_recipients(assignment_id,student_id) VALUES ('original','s2'),('legacy','s3'),('unrelated','s3');");
  const insert = db.prepare("INSERT INTO class_exam_assignments(id,question_count,archive2_write_key,mixed_payload_json) VALUES (?,1,?,?)");
  const bridge = db.prepare("INSERT INTO class_exam_assignment_questions(assignment_id,order_no,resolution_status,source_archive_file) VALUES (?,1,'UNRESOLVED','calculation/data/skill.json')");
  insert.run('legacy','legacy-write','{invalid');
  insert.run('unrelated','unrelated-write',JSON.stringify({meta:{sourceKind:'other',workedExamples:[{questionUid:unrelated}]}}));
  bridge.run('legacy');
  bridge.run('unrelated');

  const input = {student_ids:['s1','s2','s3'], history_scope:sourceKind};
  const actor = {role:'teacher',id:'t'};
  const full = await loadQuestionHistory(env, actor, input);
  assert.deepEqual(full.union_question_uids,[example,assessed,otherAssessed]);
  for (const id of ['s1','s2']) {
    assert.deepEqual(full.students[id].question_uids,[example,assessed,otherAssessed]);
    assert.deepEqual(full.students[id].coverage,{verified:2,legacy_inferred:0,unresolved:1});
  }
  assert.deepEqual(full.students.s3.question_uids,[]);
  assert.deepEqual(full.coverage,{verified:4,legacy_inferred:0,unresolved:4});

  const filtered = await loadQuestionHistory(env, actor, {...input,candidate_question_uids:[example]});
  assert.deepEqual(filtered.union_question_uids,[example]);
  assert.deepEqual(filtered.coverage,full.coverage);
  const excluded = await loadQuestionHistory(env, actor, {...input,candidate_question_uids:[assessed]});
  assert.deepEqual(excluded.union_question_uids,[assessed]);
  const general = await loadQuestionHistory(env, actor, {student_ids:input.student_ids});
  assert.deepEqual(general.union_question_uids,[assessed,otherAssessed]);
  assert.deepEqual(general.coverage,full.coverage);
});
