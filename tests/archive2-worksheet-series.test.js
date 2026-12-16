// Unit fixtures use the production selector and read-only history query. No student service connection.
const test = require("node:test");
const assert = require("node:assert/strict");
const S = require("../archive/archive2-series.js");
const Given = require("../archive/archive2-given-questions.js");
const uid = n => "qid_v1_" + n.toString(16).padStart(64, "0");

function fixture(n, count, purpose = "basic") {
  const records = Array.from({ length: n }, (_, i) => ({
    questionUid: uid(i), sourceGrade: "중1", sourceOrdinal: i + 1, identityStatus: "VERIFIED",
    sourceIntegrityStatus: "VERIFIED", sourceFile: "original/middle/m1/2final/fixture.js",
    sourceFingerprint: "fingerprint-" + i, difficultyBucket: i % 5 + 1,
  }));
  const byUid = new Map(records.map(r => [r.questionUid, r]));
  const plan = {
    version: S.VERSION, grade: "중1", source: "compose", purpose, fresh: false, subject: "수학", note: "",
    active: 0, plans: [{ id: "p", label: "선택 범위", count, difficultyBuckets: [], members: null }],
    scope: records.map(r => r.questionUid), weights: records.map(() => 0), rounds: [], writtenRatio: 0.2,
    written: [], bucketWeights: S.PROFILES[purpose][1],
  };
  const take = (options = {}) => S.select(plan, {
    request: { useMode: "general", seed: "fixture" }, byUid, previous: plan.rounds, ...options,
  });
  return { plan, byUid, take };
}

test("8가지 목적은 정수 1~5의 비율로 배분한다. 강제한 난이도 밖으로 채우지 않는다", () => {
  assert.equal(Object.keys(S.PROFILES).length, 8);
  for (const [purpose, [, mix]] of Object.entries(S.PROFILES)) {
    const { plan, take, byUid } = fixture(100, 20, purpose);
    if (purpose === "written") plan.written = plan.scope.slice();
    const round = take();
    assert.equal(round.uids.length, 20);
    const selected = S.recordsFor(round, byUid);
    assert.deepEqual([1, 2, 3, 4, 5].map(b => selected.filter(q => q.difficultyBucket === b).length), S.quota(mix, 20));
    plan.rounds.push(round); assert(S.valid(plan));
    plan.plans[0].difficultyBuckets = [4];
    assert(S.recordsFor(take(), byUid).every(q => q.difficultyBucket === 4));
    plan.plans[0].difficultyBuckets = [4.5]; assert(!S.valid(plan));
  }
});

test("학교의 단원별 10/8/5, 서술 4문항과 5회분을 유지하고 선택 범위를 넘지 않는다", () => {
  const { plan, take } = fixture(200, 23, "mock");
  plan.writtenRatio = 15 / 95;
  plan.written = plan.scope.filter((_, i) => i % 4 === 0);
  const quota = S.quota([42, 31, 22], 23);
  assert.deepEqual(quota, [10, 8, 5]);
  plan.plans = quota.map((count, index) => ({
    ...plan.plans[0], id: "row" + index, count,
    members: plan.scope.map((_, i) => i).filter(n => n % 3 === index),
  }));
  for (let i = 0; i < 5; i++) {
    const round = take();
    assert.deepEqual(plan.plans.map(p => round.rowIds.filter(id => id === p.id).length), quota);
    assert.equal(round.uids.filter(u => plan.written.includes(u)).length, 4);
    assert.equal(new Set(round.uids).size, 23);
    plan.rounds.push(round);
  }
  assert.equal(S.counts(plan.rounds).size, 115); assert(S.valid(plan));
});

test("이전 출제는 순서에 반영하되 배제하지 않으며, 풀이 확인과 미제출을 다르게 다룬다", () => {
  const { take, plan } = fixture(3, 2);
  const history = { uids: new Set([uid(0), uid(1)]), attempted: new Set([uid(0)]) };
  const first = take({ history }); assert.deepEqual(new Set(first.uids), new Set([uid(1), uid(2)]));
  plan.rounds.push(first);
  const second = take({ history }); assert(second.uids.includes(uid(0)));
  assert.equal(new Set(second.uids).size, 2);
  plan.rounds.push(second); assert(S.valid(plan));
  plan.fresh = true; assert(!S.valid(plan));
  plan.rounds.pop(); assert.deepEqual(take().uids, [uid(0)]);
});

test("같은 범위로 새 묶음을 만들 때만 같은 교사의 최신 이력을 다시 확인하고, 초안에 대상은 남기지 않는다", async () => {
  const { byUid, plan } = fixture(6, 2);
  const state = { catalog: { records: [...byUid.values()], indexVersion: "v" }, byUid,
    draftId: "first", receipts: [], view: "compose", header: {}, selected: [] };
  const calls = [];
  let teacher = "teacher-a";
  const api = {
    state, isAssessmentRecipeMode: () => false, session: () => ({ id: teacher }),
    workspaceMatchOptions: () => ({}), workspaceUseMode: () => "general", workspaceEligibility: () => ({ ok: true }),
    status() {}, save() {}, render() {}, replaceUrlState() {}, teacherErrorMessage: e => e.message,
    resetWorkingDraft: () => window.Archive2SeriesEditor.reset(),
    async assignRequest(route) {
      calls.push(route);
      const attempted = calls.length === 1 ? plan.scope.slice(0, 4) : plan.scope.slice(2);
      return { question_uids: plan.scope, attempted_question_uids: attempted, coverage_checked: true, incomplete_assignment_count: 0 };
    },
  };
  const window = { Archive2Workspace: { api }, Archive2Core: require("../archive/archive2-core.js"),
    Archive2GivenQuestions: Given, Archive2Series: S };
  require("node:vm").runInNewContext(require("node:fs").readFileSync(require.resolve("../archive/archive2-series-editor.js"), "utf8"),
    { window, document: { getElementById: () => null }, setTimeout, crypto: require("node:crypto") });
  const editor = window.Archive2SeriesEditor;
  const spec = { source: "compose", filters: { grade: "중1" }, uids: plan.scope, title: "시험", subject: "수학",
    purpose: "basic", rounds: 1, count: 2, classId: "private-class", studentId: "private-student" };
  const result = await api.startWorksheetSeries(spec);
  assert.equal(result.ok, true, result.error);
  const chosen = () => new Set(state.selected.map(r => r.questionUid));
  assert.deepEqual(chosen(), new Set([uid(4), uid(5)]));
  await editor.action("series-again");
  assert.equal(calls.length, 2);
  assert.equal(calls[1], calls[0]);
  assert.match(calls[1], /student_ids=private-student&attempts=1/);
  assert.deepEqual(chosen(), new Set([uid(0), uid(1)]));
  assert.doesNotMatch(JSON.stringify(state), /private-student|private-class|teacher-a/);
  teacher = "teacher-b";
  await assert.rejects(editor.action("series-again"), /로그인/);
  assert.deepEqual(chosen(), new Set([uid(0), uid(1)]));
  editor.restoreDraft(structuredClone(state.worksheetSeries));
  await editor.action("series-again");
  assert.equal(calls.length, 2, "restoring a saved plan must not reuse another session's target");
  assert.equal((await api.startWorksheetSeries({ ...spec, studentId: "" })).ok, true);
  await editor.action("series-again");
  assert.equal(calls.length, 4);
  assert.match(calls[3], /class_id=private-class&attempts=1/);
  const delayed = editor.action("series-again");
  teacher = "teacher-c";
  await delayed;
  assert.equal(calls.length, 4, "the account changed before the lookup started");
});

test("동일 UID, 변조된 행·고정·묶음, 학년이나 정본 조건이 다른 문항을 거부한다", () => {
  const { plan, take, byUid } = fixture(7, 5);
  byUid.get(uid(3)).sourceGrade = "고2";
  byUid.get(uid(4)).identityStatus = "UNRESOLVED";
  byUid.get(uid(5)).sourceIntegrityStatus = "BROKEN";
  const got = take({ pins: [{ questionUid: uid(2), rowId: "p" }] });
  assert.deepEqual(new Set(got.uids), new Set([uid(0), uid(1), uid(2), uid(6)]));
  assert.deepEqual(got.pins, [uid(2)]); plan.rounds.push(got); assert(S.valid(plan));
  assert(!S.valid({ ...plan, parents: [] }));
  assert(!S.valid({ ...plan, rounds: [{ ...got, pins: [uid(4)] }] }));
  assert(!S.valid({ ...plan, rounds: [{ ...got, rowIds: [] }] }));
  assert(!S.valid({ ...plan, rounds: [{ ...got, uids: got.uids.map(() => uid(0)) }] }));
  assert(!S.valid({ ...plan, scope: [...plan.scope, uid(0)] }));
  assert.throws(() => take({ pins: [{ questionUid: uid(4), rowId: "p" }] }));
});

test("이력 API는 취소·제외 대상·타 학생·빈 응답을 빼고 출제/풀이를 구분한다", async () => {
  const { DatabaseSync } = require("node:sqlite");
  const { loadGivenQuestionUids } = await import("../apmath/worker-backup/worker/helpers/given-question-uids.js");
  const db = new DatabaseSync(":memory:");
  try {
    db.exec(`
      CREATE TABLE class_exam_assignments(id TEXT, class_id TEXT, exam_date TEXT, question_count INT, cancelled_at TEXT);
      CREATE TABLE class_exam_assignment_recipients(assignment_id TEXT, student_id TEXT);
      CREATE TABLE class_exam_assignment_exclusions(assignment_id TEXT, student_id TEXT);
      CREATE TABLE class_exam_assignment_questions(assignment_id TEXT, question_uid TEXT);
      CREATE TABLE exam_sessions(id TEXT, assignment_id TEXT, student_id TEXT, class_id TEXT);
      CREATE TABLE class_students(class_id TEXT, student_id TEXT);
      CREATE TABLE teacher_classes(class_id TEXT, teacher_id TEXT);
      INSERT INTO teacher_classes VALUES ('c', 'teacher1'), ('d','teacher2');
      INSERT INTO class_students VALUES ('c','s1'),('c','s2'),('c','s3'),('d','s1');
      CREATE TABLE assessment_result_items(assignment_id TEXT, student_id TEXT, session_id TEXT,
        source_question_uid TEXT, result_status TEXT, student_answer TEXT);
      INSERT INTO class_exam_assignments VALUES ('a','c','2026-10-01',3,NULL),('b','d','2026-10-02',1,'cancelled');
      INSERT INTO class_exam_assignment_recipients VALUES ('a','s1'),('a','s2'),('a','s3'),('b','s1');
      INSERT INTO class_exam_assignment_exclusions VALUES ('a','s3');
      INSERT INTO exam_sessions VALUES ('t1','a','s1','c'),('t2','a','s2','c'),('t3','a','s3','c');
    `);
    for (let i = 1; i <= 4; i++) db.prepare("INSERT INTO class_exam_assignment_questions VALUES (?,?)").run(i === 4 ? "b" : "a", uid(i));
    const add = (n, i, answer) => db.prepare("INSERT INTO assessment_result_items VALUES (?,?,?,?,?,?)")
      .run("a", "s" + n, "t" + n, uid(i), "wrong", answer);
    add(1, 1, "4"); add(1, 2, " "); add(2, 2, "3"); add(3, 3, "3"); add(1, 4, "3");
    const env = { DB: { prepare(sql) {
      let args = [];
      return { bind(...v) { args = v; return this; }, async all() { return { results: db.prepare(sql).all(...args) }; } };
    } } };
    const query = options => loadGivenQuestionUids(env, { withAttempts: true, ...options });
    const student = await query({ studentIds: ["s1"] });
    assert.deepEqual(student.question_uids, [uid(1), uid(2), uid(3)]);
    assert.deepEqual(student.attempted_question_uids, [uid(1)]);
    assert.equal(student.incomplete_assignment_count, 0);
    assert.deepEqual((await query({ studentIds: ["s3"] })).question_uids, []);
    assert.deepEqual((await query({ classId: "c" })).attempted_question_uids, [uid(1), uid(2)]);
    assert(!("attempted_question_uids" in await loadGivenQuestionUids(env, { classId: "c" })));
    const read = async () => Given.fetchGiven(async route => {
      assert.match(route, /student_ids=s1&attempts=1/);
      return query({ studentIds: ["s1"] });
    }, { kind: "student", studentId: "s1" }, { attempts: true });
    assert((await read()).coverageChecked);
    // The same student is in two teachers' rosters; the second class must not leak into the first one's result.
    db.exec("UPDATE class_exam_assignments SET cancelled_at=NULL WHERE id='b'; INSERT INTO exam_sessions VALUES ('t4','b','s1','d')");
    db.prepare("INSERT INTO assessment_result_items VALUES ('b','s1','t4',?,'wrong','1')").run(uid(4));
    const first = await query({ studentIds: ["s1"], teacherId: "teacher1" });
    const second = await query({ studentIds: ["s1"], teacherId: "teacher2" });
    assert.deepEqual(first.attempted_question_uids, [uid(1)]);
    assert.deepEqual(second.attempted_question_uids, [uid(4)]);
    assert(!first.question_uids.includes(uid(4)));
    db.exec("UPDATE exam_sessions SET class_id='c' WHERE id='t4'");
    assert.deepEqual((await query({ studentIds: ["s1"], teacherId: "teacher2" })).attempted_question_uids, []);
    db.exec("UPDATE class_exam_assignments SET question_count = 4 WHERE id='a'");
    assert(!(await read()).coverageChecked);
  } finally { db.close(); }
});

test("교체 후 고정하고 되돌리면 다른 고정과 회차를 유지하고 다시 저장할 수 있다", () => {
  const Papers = require("../archive/archive2-papers.js");
  const { plan, byUid, take } = fixture(12, 3);
  const original = take();
  original.pins = [original.uids[1]];
  plan.rounds.push(original, take());
  const sibling = structuredClone(plan.rounds[1]);
  const selected = S.recordsFor(original, byUid);
  const before = selected[0];
  const after = { ...byUid.get(plan.scope.find(u => !original.uids.includes(u))), rowId: before.rowId };
  selected[0] = after;
  const change = { index: 0, before, after, wasPinned: false };
  const pins = [...original.pins, after.questionUid];
  const restored = Papers.undoReplacement(selected, pins, change);
  plan.rounds[0] = S.pack(restored.selected, restored.pins);
  assert.deepEqual(plan.rounds, [original, sibling]);
  assert.ok(S.valid(JSON.parse(JSON.stringify(plan))));
  assert.deepEqual(Papers.undoReplacement(selected, pins, { ...change, wasPinned: true }).pins,
    [...original.pins, before.questionUid]);
});

test("회차 편집은 고정한 문항과 그 자리를 바꾸는 이웃만 잠그고 잠긴 권은 그대로 둔다", () => {
  const { readFileSync } = require("node:fs");
  const { runInNewContext } = require("node:vm");
  const { plan, take, byUid } = fixture(12, 4);
  plan.rounds = [take(), take()];
  const selected = S.recordsFor(plan.rounds[1], byUid);
  const state = { worksheetSeries: plan, round: 2, selected, pins: [selected[1].questionUid] };
  let locked = false;
  const window = { Archive2Workspace: { api: { state, lockedIndex: () => locked } } };
  runInNewContext(readFileSync(require.resolve("../archive/archive2-series-editor.js"), "utf8"), { window });
  const editor = window.Archive2SeriesEditor;
  assert.equal(editor.progressLabel(), "2/2회");
  assert.equal(editor.printLabel(), "2회 출력");
  assert.equal(editor.canEditAt(1), false);
  assert.equal(editor.canMove(0, 1), false);
  assert.equal(editor.canMove(2, -1), false);
  assert.equal(editor.canMove(2, 1), true);
  state.pins = [];
  assert.equal(editor.canMove(0, 1), true);
  assert.equal(editor.canMove(0, -1), false);
  assert.equal(editor.canMove(3, 1), false);
  locked = true;
  assert.equal(editor.canEditAt(1), false);
  assert.equal(editor.canMove(0, 1), false);
});
