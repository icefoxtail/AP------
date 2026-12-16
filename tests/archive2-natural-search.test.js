"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const N = require("../archive/archive2-natural-search.js");
const G = require("../archive/exam-grading.js");
const title = "중2 닮음에서 보조선을 그어야 하는 난이도 4 문제 10개";
const common = N.parse(title).filters;

test("extracts the teacher's sentence without deciding that a worked solution is a mandatory method", () => {
  const { filters, errors } = N.parse(title);
  assert.deepEqual(errors, []);
  assert.deepEqual([filters.grade, filters.topic, filters.method, filters.difficulty, filters.count], ["중2", "닮음", "required", 4, 10]);
  assert.deepEqual(N.parse(N.editableQuery(filters)).filters, filters);
  assert.equal(N.sourceMatch({ content: "길이를 구하시오", solution: "보조선을 그어 닮은 삼각형을 만든다." }, filters), "");
  assert.equal(N.sourceMatch({ content: "보조선을 그어 넓이를 구하시오" }, filters), N.methods.required);
});
test("grade, semester, subject, material, school, type and count survive explicit correction and reuse", () => {
  for (const raw of [
    "2026년 금당고 고2 2학기 기말 기하 기출 서술형 3문항",
    "중학교 2학년 닮음에서 보조선을 그어야 하는 문제 난이도 4로 10개 찾아줘",
    "고2 미적분Ⅱ 도함수의 활용 2단계 3문제",
    "고1 공통수학1 인수분해를 쓰는 3문항", "중2 닮음 보조선 난이도 2 4개",
  ]) {
    const { filters: f, errors } = N.parse(raw, ["금당고"]);
    assert.deepEqual(errors, [], raw);
    assert.deepEqual(N.parse(N.editableQuery(f), ["금당고"]).filters, f, raw);
  }
  const { filters: f } = N.parse("2026년 금당고 고2 2학기 기말 기하 기출 서술형 3문항", ["금당고"]);
  assert.deepEqual([f.grade, f.school, f.year, f.semester, f.examType, f.subject, f.material, f.format, f.count, f.topic],
    ["고2", "금당고", 2026, "2", "final", "GEOMETRY", "exam", "essay", 3, ""]);
  assert.equal(N.parse("왕운중 2학기 기말", ["왕운중"]).filters.grade, "");
});
test("ambiguous, negative, out of range and unsupported phrases never collapse to an unrestricted search", () => {
  for (const raw of ["", "중2 중3 닮음", "난이도 0", "고1 난도 6", "난이도 3.5", "1~5단계", "3개 5개", "중2 0문항", "고1 51문항",
    "중2 닮음 빼고", "쉬운 문제 3개", "중2 난이도 3 이상 10개", "난이도 3 또는 4", "보조선 없이", "기출 유사문제만 제외"]) {
    assert.ok(N.parse(raw).errors.length > 0, raw);
  }
  const topic = N.parse("중2 화성인이좋아하는 4문제").filters.topic;
  assert.equal(topic, "화성인이좋아하는");
  assert.equal(N.topicEvidence(topic, { record: {}, unitLabel: "도형의 닮음" }, "", []), "");
});
test("학년도와 과목 뒤 조사를 단원으로 오해하지 않고 난이도 범위는 되묻는다", () => {
  for (const raw of [
    "2026학년도 금당고 고2 2학기 기말 기하에서 5문제",
    "26학년도 금당고 고2 2학기 기말 기하와 벡터에서 5개",
    "금당고 26년도 고2 2학기 기말 기하 5문항",
  ]) {
    const { filters: f, errors } = N.parse(raw, ["금당고"]);
    assert.deepEqual(errors, [], raw);
    assert.deepEqual([f.grade, f.school, f.year, f.semester, f.examType, f.subject, f.topic, f.count],
      ["고2", "금당고", 2026, "2", "final", "GEOMETRY", "", 5], raw);
    assert.deepEqual(N.parse(N.editableQuery(f), ["금당고"]).filters, f);
  }
  for (const text of ["중2 닮음 난이도 3에서 5 사이 10개", "중2 닮음 난도 3단계에서 4단계까지 5문항"])
    assert.match(N.parse(text).errors.join(" "), /모호/);
  assert.equal(N.parse("고2 기하평균 5문항").filters.subject, "");
  assert.equal(N.parse("고2 기하평균 5문항").filters.topic, "기하평균");
});
test("a combined unit heading, a shared solution heading, or negation is not evidence", () => {
  const entry = { record: {}, unitLabel: "도형의 닮음과 피타고라스 정리" };
  assert.equal(N.topicEvidence("닮음", entry, "피타고라스 정리", []), "");
  assert.equal(N.topicEvidence("닮음", entry, "", ["삼각형의 닮음"]), "삼각형의 닮음");
  assert.equal(N.topicEvidence("지수", { record: {}, unitLabel: "지수와 로그" }, "", []), "");
  assert.equal(N.topicEvidence("사인법칙", { record: {}, unitLabel: "사인법칙과 코사인법칙" }, "코사인법칙", []), "");
  const method = { method: "auxiliary" };
  for (const solution of ["[핵심 발상/공식/보조선]<br>닮음비를 이용한다.", "보조선을 긋지 않고 푼다.", "보조선 없이 그려 본다."])
    assert.equal(N.sourceMatch({ solution }, method), "");
  assert.equal(N.sourceMatch({ solution: "보조선을 그어 닮은 삼각형을 만든다." }, method), N.methods.auxiliary);
});
test("format uses the actual grading rule; a short answer is not an essay", () => {
  assert.equal(N.sourceMatch({ type: "단답형", content: "숫자를 쓰시오" }, { format: "essay" }, G.normalizeQuestionFormat), "");
  assert.equal(N.sourceMatch({ type: "서술형", content: "증명하시오" }, { format: "essay" }, G.normalizeQuestionFormat), "서술형");
  assert.equal(N.sourceMatch({ type: "선택형", choices: ["3", "4"] }, { format: "objective" }, G.normalizeQuestionFormat), "객관식");
});
test("empty grade uses only the selected exam, never a default grade or unselected file", () => {
  const exams = [{ file: "math-a", grade: "고2" }, { file: "other", grade: "고1" }];
  const scope = N.scopeOf({}, {}, ["math-a"], exams);
  assert.equal(scope.grade, "고2");
  assert.deepEqual([...scope.files], ["math-a"]);
  assert.throws(() => N.scopeOf({}, {}, [], exams), /학년/);
  assert.throws(() => N.scopeOf({}, {}, ["math-a", "other"], exams), /학년/);
  assert.throws(() => N.scopeOf({}, {}, ["math-a", "missing"], exams), /학년/);
  assert.throws(() => N.scopeOf({ grade: "고1" }, {}, ["math-a"], exams), /학년/);
  assert.throws(() => N.scopeOf({}, {}, ["math-a"], [{ file: "math-a", sourceGrade: "고2", gradeConflict: true }]), /학년/);
  assert.throws(() => N.scopeOf({ material: "similar", grade: "고2" }, { material: "exam" }, [], exams), /자료 종류/);
});
test("only valid matching UIDs reach composition; no padding, duplicate, other scope or unqualified record", () => {
  const scope = { grade: "중2", files: new Set(["a"]), subject: "MIDDLE" };
  const entry = (questionUid, overrides = {}) => ({
    uid: questionUid, unitLabel: "도형의 닮음과 피타고라스 정리", subject: "MIDDLE",
    record: { questionUid, sourceFile: "a", difficultyBucket: 4, year: 2026, school: "왕운중", examAxis: "2-final", ...overrides },
  });
  const entries = [entry("good"), entry("bad-file", { sourceFile: "b" }), entry("no-match", { difficultyBucket: 3 }),
    entry("dup"), entry("dup"), entry("held"), entry("other", { school: "다른중" }), entry("other-term", { examAxis: "2-mid" })];
  const filters = { ...common, school: "왕운중", examType: "final", method: "" };
  const rows = N.matchRows(entries, scope, filters, { eligible: r => r.questionUid !== "held", child: () => "도형의 닮음", facets: () => [] });
  const spec = N.toSeries(rows, filters, scope);
  assert.deepEqual(spec.uids, ["good"]);
  assert.deepEqual(spec.filters.sourceFiles, ["a"]);
  assert.deepEqual(spec.difficulties, [4]);
  assert.equal(spec.count, 1);
  assert.equal(spec.filters.grade, "중2");
  assert.equal(spec.filters.semanticSubject, "MIDDLE");
});
test("runtime assets ship on the Finder without replacing the legacy search", () => {
  const html = fs.readFileSync(path.join(__dirname, "../archive/workspace.html"), "utf8");
  const manifest = require("../tools/archive-pages-release-manifest.json");
  for (const file of ["archive2-natural-search.js", "archive2-natural-search-ui.js", "archive2-natural-search.css"]) {
    assert.ok(manifest.archiveRootFiles.includes(file));
    assert.ok(html.includes(file));
    assert.ok(html.indexOf(file) < html.indexOf("archive2-workspace-find.js"));
  }
});

test("중간 난이도는 시험 종류로 해석하지 않고 문항 수를 보존한다", () => {
  for (const raw of ["중2 중간 난이도 5문제", "중2 중간 난도 5개", "중2 중간난이도 5문항"]) {
    const { filters: f, errors } = N.parse(raw);
    assert.ok(errors.length, raw);
    assert.deepEqual([f.grade, f.examType, f.difficulty, f.count, f.topic], ["중2", "", "", 5, ""]);
  }
  for (const raw of ["중2 중간고사 난이도 3 5문제", "중2 중간 난이도 3단계 5개", "중2 중간 난이도 3 5문항", "중2 중간 난이도 3 문제 5개"]) {
    const { filters: f, errors } = N.parse(raw);
    assert.deepEqual(errors, [], raw);
    assert.deepEqual([f.examType, f.difficulty, f.count], ["mid", 3, 5]);
  }
});

test("금지한 작도와 다른 풀이로 대체한 방법은 근거에서 제외한다", () => {
  for (const content of ["보조선을 그리지 마시오.", "보조선을 <b>그리지</b> 마세요.", "보조선을 사용하지 말 것."]) {
    assert.equal(N.sourceMatch({ content }, { method: "required" }), "", content);
    assert.equal(N.sourceMatch({ solution: content }, { method: "auxiliary" }), "", content);
  }
  const f = { method: "factoring" };
  assert.equal(N.sourceMatch({ solution: "인수분해 대신 근의 공식을 사용한다." }, f), "");
  assert.equal(N.sourceMatch({ solution: "근의 공식 대신 인수분해를 이용한다." }, f), N.methods.factoring);
  assert.equal(N.sourceMatch({ solution: "인수분해 대신 치환한다. 이후 인수분해를 이용한다." }, f), N.methods.factoring);
});
