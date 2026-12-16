const { test } = require("node:test");
const assert = require("node:assert/strict");
const { randomUUID } = require("node:crypto");
const Assign = require("../archive/archive2-assign.js");
const Library = require("../archive/archive2-library.js");

const CAPABILITY = "/assignment-answer-policy-v1/capabilities";
const RESTRICTED = "/assignment-answer-policy-v1/issue";
const NORMAL = "/class-exam-assignments";
const ready = { success: true, enabled: true, release: true, issue_kinds: ["saved_paper"] };
const paper = { id: "ac120475-2674-4fee-b18d-d4912022ca62", title: "중1 기말 2회", count: 23, grade: "중1" };
const other = { ...paper, id: "ec120475-2674-4fee-b18d-d4912022ca62", title: "종합 <실습> 3회" };
const receipt = (body, patch = {}) => ({
  success: true, saved: true,
  assignment: { id: "assignment", ...body, answer_visibility: "withheld", pdf_ready: false, ...patch },
});
function storage() {
  const map = new Map();
  return { getItem: (key) => map.get(key), setItem: (key, value) => map.set(key, value) };
}
async function open({ items = [paper], capability = () => ready, issue = (body) => receipt(body),
  eligibility = (id) => ({ success: true, saved_paper_id: id, eligible: true }),
  roster = () => ["a", "b"], local, doneStore, history } = {}) {
  const calls = [], writes = [], done = [];
  const model = Assign.createModel({
    items, answerVisibilityV1: true, history, uuid: randomUUID, now: () => Date.parse("2026-12-16T12:00:00Z"),
    storage: local, doneStore, onDone: (data) => done.push(data.succeeded),
    async request(route, opts) {
      calls.push({ route, ...opts });
      if (route === CAPABILITY) return capability();
      if (route.startsWith("/assignment-answer-policy-v1/eligibility?"))
        return eligibility(new URL(route, "https://test.invalid").searchParams.get("saved_paper_id"));
      if (route === "/qr-classes") return { classes: [{ id: "c", name: "중1A", grade: "중1" }] };
      if (route.includes("/recent-summary")) return { assignments: [] };
      if (route.startsWith(NORMAL + "/roster?"))
        return { students: roster(route).map((id) => ({ id, name: "학생" + id })) };
      writes.push({ route, ...opts });
      if (route === RESTRICTED) return issue(opts.body, writes.length);
      if (route === NORMAL) return { success: true, assignment: { id: "public", ...opts.body } };
      throw Error("unexpected route: " + route);
    },
  });
  await model.load();
  await model.toggleClass("c", true);
  return { model, calls, writes, done };
}

test("D09: 확인된 저장본에서만 출제와 정답·해설 체크를 노출한다", async () => {
  for (const capability of [
    () => ({ ...ready, enabled: "true" }), () => ({ ...ready, release: false }),
    () => ({ ...ready, issue_kinds: [] }), () => ({ ...ready, success: false }), () => { throw Error("timeout"); },
  ]) {
    const { model, writes } = await open({ capability });
    assert.doesNotMatch(Assign.renderFoot(model), /d09-hide/);
    assert.equal(model.setHideAnswersSolutions(true), false);
    assert.equal(writes.length, 0);
  }
  for (const item of [{ ...paper, kind: "history" }, { ...paper, kind: "original", file: "original/a.js" },
    { ...paper, kind: "unit", snapshotKey: "unit" }]) {
    const { model, calls } = await open({ items: [item] });
    assert.equal(calls.some((call) => call.route === CAPABILITY), false);
    assert.equal(model.setHideAnswersSolutions(true), false);
    assert.match(Assign.renderFoot(model), /숨긴 채 출제/);
  }
});

test("D09: 기본 또는 체크 해제 시 원래 공개 요청 한 번, 새 옵션 없음", async () => {
  for (const toggle of [false, true]) {
    const { model, writes, calls } = await open();
    const checked = calls.find((call) => call.route === CAPABILITY);
    assert.equal(checked.method, "GET");
    assert.equal(checked.timeoutMs, 4000);
    assert.match(Assign.renderFoot(model), /학생 화면: 문제·정답·해설/);
    assert.doesNotMatch(Assign.renderFoot(model), /submit-hidden|배정 숨김/);
    if (toggle) {
      model.setHideAnswersSolutions(true);
      model.setHideAnswersSolutions(false);
    }
    if (!toggle) assert.equal(calls.some((call) => call.route.includes("/eligibility?")), false);
    await model.start();
    assert.equal(writes.length, 1);
    assert.equal(writes[0].route, NORMAL);
    assert.equal(writes[0].body.student_hidden, false);
    assert.equal(Object.hasOwn(writes[0].body, "hide_answers_solutions"), false);
  }
});

test("D09: 날짜·명단 변경 시 수신자와 회차를 늘리지 않고, 체크 요청은 한 번만 보낸다", async () => {
  const { model, writes, done } = await open({
    items: [paper, other], roster: (url) => url.includes("2026-12-17") ? ["a", "b", "c"] : ["a", "b"],
  });
  assert.match(Assign.renderFoot(model), /외 1개/);
  assert.match(Assign.renderFoot(model), /&lt;실습&gt;/);
  model.toggleStudent("c", "b", false);
  model.toggleCombo(model.plan().combos[1].key, false);
  assert.equal(model.setHideAnswersSolutions(true), true);
  await model.setDate("2026-12-17");
  assert.match(Assign.renderFoot(model), /학생 화면: 문제만/);
  assert.match(Assign.renderFoot(model), /중1A \/ 학생a · 12월 17일/);
  assert.doesNotMatch(Assign.renderFoot(model), /실습|외 1개/);
  assert.equal(await model.start(true), false);
  const start = model.start();
  assert.equal(model.setHideAnswersSolutions(false), false);
  assert.equal(await model.start(), false);
  await start;
  assert.equal(writes.length, 1);
  assert.equal(writes[0].route, RESTRICTED);
  assert.equal(writes[0].method, "POST");
  assert.deepEqual(writes[0].headers, { "X-Archive2-Contract": "archive2-v1" });
  assert.deepEqual(writes[0].body, {
    contract_version: "archive2-v1", saved_paper_id: paper.id, assignment_batch_id: model.state.jobs[0].batchId,
    class_id: "c", student_ids: ["a"], student_hidden: false, hide_answers_solutions: true, exam_date: "2026-12-17",
  });
  assert.deepEqual(done, [1]);
  assert.match(Assign.renderBody(model), /정답·해설 숨김/);
  assert.doesNotMatch(Assign.renderBody(model), /assignment-output-direct|PDF 다시 준비|student-visibility/);
  assert.equal(await model.retryPdf(model.state.jobs[0].key), false);
});

test("D09: 저장·공개 상태·반·시험지·명단 불일치는 성공이 아니며 같은 본문으로만 확인한다", async () => {
  for (const corrupt of [
    (body) => ({ ...receipt(body), saved: false }), (body) => ({ ...receipt(body), success: false }),
    ...[{ id: undefined }, { student_hidden: 1 }, { hide_answers_solutions: 0 }, { answer_visibility: "released" },
      { class_id: "d" }, { saved_paper_id: other.id }, { exam_date: "2026-12-17" },
      { student_ids: ["b", "b"] }, { student_ids: undefined }, { cancelled_at: "2026-12-16" }]
      .map((patch) => (body) => receipt(body, patch)),
    (body) => { throw { status: 502, data: receipt(body) }; },
    () => { throw new TypeError("lost response"); },
  ]) {
    const { model, writes, done } = await open({
      issue: (body, n) => n === 1 ? corrupt(body) : receipt(body, { student_ids: ["b", "a"] }),
    });
    model.setHideAnswersSolutions(true);
    await model.start();
    assert.deepEqual(done, []);
    assert.equal(model.results().unknown, 1);
    assert.equal(await model.confirmUnknown(), true);
    assert.deepEqual(writes.map((call) => call.route), [RESTRICTED, RESTRICTED]);
    assert.deepEqual(writes[0].body, writes[1].body);
    assert.deepEqual(done, [1]);
  }
});

test("D09: 일부 문제지의 그림·출력 형식을 거절하면 그 건은 공개 재시도 없이 따로 설명한다", async () => {
  const { model, writes, done } = await open({ items: [paper, other], issue(body) {
    if (body.saved_paper_id === other.id) throw {
      status: 409, data: { success: false, saved: false, code: "UNSUPPORTED_RESTRICTED_QUESTION", error: "13번 문항의 그림" },
    };
    return receipt(body);
  } });
  model.setHideAnswersSolutions(true);
  await model.start();
  assert.equal(model.results().failed, 1);
  assert.equal(model.results().ok, 1);
  assert.match(Assign.renderBody(model), /13번 문항의 그림이나 출력 형식/);
  assert.equal(await model.retryFailed(), false);
  assert.equal(await model.confirmUnknown(), false);
  assert.deepEqual(writes.map((call) => call.route), [RESTRICTED, RESTRICTED]);
  assert.deepEqual(done, [1]);
});

test("D09: 미확인 또는 이미 숨긴 건은 창을 다시 열어도 공개 기본값으로 전송하지 않는다", async () => {
  const local = storage();
  const first = await open({ local, issue: () => { throw new TypeError("lost"); } });
  first.model.setHideAnswersSolutions(true);
  await first.model.start();
  const doneStore = Assign.createDoneStore();
  const issued = await open({ doneStore });
  issued.model.setHideAnswersSolutions(true);
  await issued.model.start();
  const byPaper = Library.groupIssuesByPaper([{
    id: "old", saved_paper_id: paper.id, class_id: "c", exam_date: "2026-12-16", answer_visibility: "withheld",
  }]);
  for (const opts of [{ local }, { local, capability: () => null }, { doneStore }, { history: { byPaper } }]) {
    const { model, writes } = await open(opts);
    assert.equal(model.canSubmit(), false);
    assert.equal(await model.start(), false);
    assert.equal(writes.length, 0);
  }
});

test("D09: 체크할 때 실제 선택 문제지만 검사하고 한 회차라도 미지원이면 첫 발행도 하지 않는다", async () => {
  const checked = [];
  const { model, writes } = await open({ items: [paper, other], eligibility(id) {
    checked.push(id);
    return { success: true, saved_paper_id: id, eligible: id === paper.id,
      code: "UNSUPPORTED_RESTRICTED_QUESTION", question_no: 7, error: "<script>untrusted</script>" };
  } });
  const second = model.plan().combos[1].key;
  model.toggleCombo(second, false);
  model.setHideAnswersSolutions(true);
  model.toggleStudent("c", "b", false);
  assert.deepEqual(checked, [paper.id]);
  model.toggleCombo(second, true);
  assert.deepEqual(checked, [paper.id, other.id]);
  assert.equal(await model.start(), false);
  assert.equal(writes.length, 0);
  assert.equal(model.state.phase, "select");
  assert.equal(model.state.hideAnswersSolutions, true);
  assert.equal(model.canSubmit(), false);
  assert.match(Assign.renderFoot(model), /종합 &lt;실습&gt; 3회」 7번 문항/);
  assert.doesNotMatch(Assign.renderFoot(model), /<script>|untrusted/);
  model.toggleCombo(second, false);
  await model.start();
  assert.deepEqual(checked, [paper.id, other.id]);
  assert.deepEqual(writes.map((call) => call.route), [RESTRICTED]);
  assert.deepEqual(writes[0].body.student_ids, ["a"]);
});

test("D09: 확인 중 연속 출제는 한 번만 처리하고, 뒤늦은 다른 회차 응답은 반영하지 않는다", async () => {
  let resolveFirst, resolveOther;
  const { model, writes } = await open({ items: [paper, other], eligibility(id) {
    return new Promise((resolve) => { if (id === paper.id) resolveFirst = resolve; else resolveOther = resolve; });
  } });
  model.setHideAnswersSolutions(true);
  model.toggleCombo(model.plan().combos[1].key, false);
  const sending = model.start();
  assert.equal(await model.start(), false);
  assert.equal(model.setHideAnswersSolutions(false), false);
  assert.equal(writes.length, 0);
  resolveOther({ success: true, saved_paper_id: other.id, eligible: false });
  resolveFirst({ success: true, saved_paper_id: paper.id, eligible: true });
  assert.equal(await sending, true);
  assert.deepEqual(writes.map((call) => call.route), [RESTRICTED]);
});

test("D09: 통신 실패·다른 ID·비정상 허용은 미확인으로 중단하고 다시 확인만으로 출제하지 않는다", async () => {
  for (const invalid of [
    () => { throw new TypeError("offline"); },
    () => ({ success: true, eligible: true, saved_paper_id: other.id }),
    () => ({ success: true, eligible: "true", saved_paper_id: paper.id }),
  ]) {
    let checks = 0;
    const { model, writes } = await open({
      eligibility: (id) => ++checks === 1 ? invalid() : { success: true, eligible: true, saved_paper_id: id },
    });
    model.setHideAnswersSolutions(true);
    assert.equal(await model.start(), false);
    assert.equal(model.state.hideAnswersSolutions, true);
    assert.equal(model.canSubmit(), false);
    assert.match(Assign.renderFoot(model), /지원 여부를 확인하지 못해 출제하지 않았습니다/);
    assert.match(Assign.renderFoot(model), /다시 확인/);
    model.retryEligibility();
    await new Promise((resolve) => setImmediate(resolve));
    assert.equal(model.canSubmit(), true);
    assert.equal(writes.length, 0);
    await model.start();
    assert.deepEqual(writes.map((call) => call.route), [RESTRICTED]);
    assert.equal(checks, 2);
  }
});
