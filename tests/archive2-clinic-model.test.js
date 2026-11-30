// 클리닉 란(archive/archive2-clinic-model.js)의 순수 계산 검사: 1달 거르기, 학생별 요약, 출제별 묶기, 오류 구분, 주소 만들기.
const test = require("node:test");
const assert = require("node:assert/strict");
const Model = require("../archive/archive2-clinic-model.js");

const clinics = () => [
  { // 반 전체에 낸 것(오늘)
    set_id: "s1", public_set_key: "SET 공통", title: "11월 오답", mode: "class", created_at: "2026-11-29 10:00:00",
    student_packets: [
      { packet_id: "p1", packet_key: "PKT-1", student_id: "a", student_name: "가나", item_count: 5, is_submitted: 1, review_wrong_count: 2 },
      { packet_id: "p2", packet_key: "PKT-2", student_id: "b", student_name: "다라", item_count: 5, is_submitted: 0, review_wrong_count: 0 },
    ],
  },
  { // 개인에게 낸 것(2주 전)
    set_id: "s2", title: "개인 오답", mode: "student", created_at: "2026-11-15 09:00:00",
    student_packets: [{ packet_id: "p3", packet_key: "PKT-3", student_id: "a", student_name: "가나", item_count: 3, is_submitted: 0, review_wrong_count: 0 }],
  },
  { // 한 달이 넘은 것
    set_id: "s3", title: "옛 오답", mode: "student", created_at: "2026-10-01 09:00:00",
    student_packets: [{ packet_id: "p4", packet_key: "PKT-4", student_id: "b", student_name: "다라", item_count: 4, is_submitted: 1, review_wrong_count: 1 }],
  },
];
const TODAY = "2026-11-29";

test("flatten: 출제 한 번이 학생 수만큼의 줄이 되고 packet_key·제출·오답 체크 수를 싣는다", () => {
  const rows = Model.flatten(clinics());
  assert.equal(rows.length, 4);
  const p1 = rows.find((r) => r.packetId === "p1");
  assert.equal(p1.packetKey, "PKT-1");
  assert.equal(p1.submitted, true);
  assert.equal(p1.wrongCount, 2);
  assert.equal(p1.date, "2026-11-29");
  assert.deepEqual(Model.flatten(null), []);
  assert.deepEqual(Model.flatten([{ title: "set id 없음", student_packets: [{}] }]), []);
});

test("1달 규칙: 정확히 한 달 전은 보이고 그보다 앞은 숨기며 숨긴 건수를 센다", () => {
  assert.equal(Model.monthAgo("2026-11-29"), "2026-10-29");
  assert.equal(Model.monthAgo("2026-03-31"), "2026-02-28");
  assert.equal(Model.monthAgo("2026-01-15"), "2025-12-15");
  assert.equal(Model.isOld("2026-10-29 00:00:00", TODAY), false);
  assert.equal(Model.isOld("2026-10-28 23:59:59", TODAY), true);
  assert.equal(Model.isOld("", TODAY), false, "날짜가 없으면 숨기지 않는다");
  assert.equal(Model.isOld("깨진값", TODAY), false);
  const rows = Model.flatten(clinics());
  const hidden = Model.filterByPeriod(rows, { today: TODAY });
  assert.equal(hidden.oldCount, 1);
  assert.equal(hidden.rows.length, 3);
  const all = Model.filterByPeriod(rows, { today: TODAY, showOld: true });
  assert.equal(all.rows.length, 4);
  assert.equal(all.oldCount, 1, "보기를 눌러도 안내 건수는 같다");
});

test("학생별 요약: 안 푼 것·오답 체크·최근 출제일, 명단 밖 학생도 붙고 명단 순서는 이름순", () => {
  const rows = Model.filterByPeriod(Model.flatten(clinics()), { today: TODAY }).rows;
  const roster = [{ id: "b", name: "다라" }, { id: "a", name: "가나" }, { id: "c", name: "마바" }];
  const list = Model.summarizeStudents(roster, rows);
  assert.deepEqual(list.map((s) => s.id), ["a", "b", "c"]);
  const a = list.find((s) => s.id === "a");
  assert.deepEqual([a.total, a.pending, a.wrong, a.lastDate], [2, 1, 2, "2026-11-29"]);
  const c = list.find((s) => s.id === "c");
  assert.deepEqual([c.total, c.pending, c.lastDate], [0, 0, ""], "낸 것이 없는 학생도 목록에 있다");
  const extra = Model.summarizeStudents([{ id: "a", name: "가나" }], rows);
  assert.deepEqual(extra.map((s) => s.id), ["a", "b"], "명단에 없는 출제 대상은 뒤에 붙는다");
});

test("학생 목록: 최근 출제가 위, 상태 거르기", () => {
  const rows = Model.flatten(clinics());
  assert.deepEqual(Model.studentRows(rows, "a").map((r) => r.packetId), ["p1", "p3"]);
  assert.deepEqual(Model.studentRows(rows, "a", "pending").map((r) => r.packetId), ["p3"]);
  assert.deepEqual(Model.studentRows(rows, "a", "submitted").map((r) => r.packetId), ["p1"]);
});

test("출제별: 반 전체와 개인 출제가 한 목록에 날짜 내림차순, 대상·제출 수", () => {
  const sets = Model.groupBySet(Model.flatten(clinics()));
  assert.deepEqual(sets.map((s) => s.setId), ["s1", "s2", "s3"]);
  assert.deepEqual([sets[0].targetCount, sets[0].submittedCount], [2, 1]);
  assert.deepEqual([sets[1].targetCount, sets[1].submittedCount], [1, 0]);
  assert.deepEqual(sets[0].students.map((r) => r.studentName), ["가나", "다라"]);
});

test("오류는 로그인·권한·실패로 나뉜다", () => {
  assert.equal(Model.errorKind({ status: 401 }), "login");
  assert.equal(Model.errorKind({ requestNotSent: true }), "login");
  assert.equal(Model.errorKind({ status: 403 }), "forbidden");
  assert.equal(Model.errorKind({ status: 500 }), "failed");
  assert.equal(Model.errorKind(new Error("network")), "failed");
});

test("주소: 문제지 열기와 새 클리닉 출제", () => {
  assert.equal(Model.packetUrl("PKT 1", "sol"), "../apmath/wrong_print_engine.html?packet=PKT%201&mode=sol");
  assert.match(Model.packetUrl("K", "weird"), /mode=exam$/);
  assert.equal(Model.newClinicUrl("c1", "s1"), "../apmath/#clinic=c1&student=s1");
  assert.equal(Model.newClinicUrl("c 1", ""), "../apmath/#clinic=c%201");
  assert.equal(Model.newClinicUrl("", ""), "../apmath/");
  assert.equal(Model.scopeLabel("student"), "개인 오답");
  assert.equal(Model.scopeLabel("class"), "반 공통 오답");
});

test('APMS prefill aligns a missing session with its exam key and keeps only printable groups', () => {
  const groups = [
    { examKey: 'session-match', printable: true, sessions: [{ id: 'session-1' }] },
    { examKey: 'fallback', printable: true, sessions: [{ id: 'session-2' }] },
    { examKey: 'missing-source', printable: false, sessions: [{ id: 'session-3' }] },
  ];
  assert.deepEqual(Model.resolveIssuePrefill(groups, {
    sessions: ['session-1', '', 'session-3', 'session-1'],
    examKeys: ['fallback', 'fallback', 'missing-source', 'fallback'],
  }), { examKeys: ['session-match', 'fallback'], missing: 1 });
});


const Core = require('../shared/clinic/clinic-issue-core.js');

function assignmentScopeFixture() {
  const exam = {
    class_id: 'C', exam_title: '시험', exam_date: '2026-11-20',
    archive_file: 'exams/original/demo.js', question_count: 3,
  };
  const parallel = { ...exam, exam_title: '같은 시험지 재배정' };
  const db = {
    classes: [{ id: 'C', name: '반', grade: '중3', is_active: 1 }],
    students: ['S1', 'S2'].map(id => ({ id, name: id, status: '재원' })),
    class_students: ['S1', 'S2'].map(student_id => ({ class_id: 'C', student_id })),
    class_exam_assignments: [{ ...exam, id: 'A' }, { ...parallel, id: 'B' }],
    exam_sessions: [
      { ...exam, id: 'SA', assignment_id: 'A', student_id: 'S1' },
      { ...parallel, id: 'SB', assignment_id: 'B', student_id: 'S1' },
      { ...parallel, id: 'SC', assignment_id: 'B', student_id: 'S2' },
    ],
    wrong_answers: [
      { session_id: 'SA', question_id: 1 },
      { session_id: 'SB', question_id: 2 },
      { session_id: 'SC', question_id: 3 },
    ],
    exam_blueprints: [],
  };
  const ctx = { db, now: () => new Date('2026-11-30T00:00:00Z') };
  return { ctx, groups: Core.getClassExamGroups(ctx, 'C') };
}

test('exact result entry scopes individual and class payloads and preview to the selected assignment', () => {
  const { ctx, groups } = assignmentScopeFixture();
  assert.equal(groups.length, 1, 'both assignments share the legacy paper group');
  const key = groups[0].examKey;
  for (const [session, assignment, expectedStudents] of [
    ['SA', 'A', [['S1', [1]]]],
    ['SB', 'B', [['S1', [2]], ['S2', [3]]]],
  ]) {
    // A title-based fallback key may describe the other assignment in the
    // shared legacy group. The verified session and assignment take precedence.
    const choice = Model.resolveIssuePrefill(groups, {
      sessions: [session], examKeys: ['displayed-exam-key'], assignmentIds: [assignment],
    });
    assert.equal(choice.missing, 0);
    assert.deepEqual(choice.assignmentIdsByExamKey, { [key]: assignment });
    for (const mode of ['student', 'class']) {
      const plan = Model.issuePlan(Core, ctx, 'C', {
        mode, examKeys: choice.examKeys, studentIds: ['S1', 'S2'],
        assignmentIdsByExamKey: choice.assignmentIdsByExamKey,
      });
      assert.equal(plan.canIssue, true);
      assert.deepEqual(plan.payload.students.map(row => [
        row.studentId, row.wrongItems.map(item => item.questionNo),
      ]), expectedStudents);
      const classNumbers = expectedStudents.flatMap(([, numbers]) => numbers);
      assert.deepEqual(plan.payload.classWrongItems.map(item => item.questionNo), classNumbers);
      const preview = Model.previewPayload(plan, 'S1');
      assert.deepEqual(preview.students[0].wrongItems.map(item => item.questionNo), expectedStudents[0][1]);
    }
  }
});

test('incomplete or contradictory exact result entries never fall back to the legacy group', () => {
  const { groups } = assignmentScopeFixture();
  const key = groups[0].examKey;
  const entries = [
    { sessions: ['SA'], examKeys: [key], assignmentIds: ['B'] },
    { sessions: ['missing'], examKeys: [key], assignmentIds: ['A'] },
    { sessions: ['SA'], examKeys: [key], assignmentIds: [''] },
    { sessions: ['SA', 'SB'], examKeys: [key, key], assignmentIds: ['A', 'B'] },
  ];
  for (const entry of entries) {
    const result = Model.resolveIssuePrefill(groups, entry);
    assert.equal(result.scopeError, true);
    assert.deepEqual(result.examKeys, []);
  }
});

test("반 공통 인쇄는 학생별 패킷 대신 출제 묶음의 공통 사본을 연다", () => {
  const rows = Model.flatten(clinics());
  const [group] = Model.groupBySet(rows);
  assert.equal(Model.commonPrintUrl(group), "../apmath/wrong_print_engine.html?set=SET%20%EA%B3%B5%ED%86%B5&mode=exam&commonCopy=1");
  assert.equal(Model.commonPrintUrl(rows[0], "sol"), "../apmath/wrong_print_engine.html?set=SET%20%EA%B3%B5%ED%86%B5&mode=sol&commonCopy=1");
  assert.equal(Model.commonPrintUrl(rows.find(row => row.mode === "student")), "");
  assert.equal(Model.commonPrintUrl({ mode: "class" }), "");
});
