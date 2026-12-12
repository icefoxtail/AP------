import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { DatabaseSync } from "node:sqlite";
import test from "node:test";
import { fileURLToPath } from "node:url";
import vm from "node:vm";
import grading from "../archive/exam-grading.js";
import { applyFixtureStatement } from "./helpers/d1-fixture-sql.cjs";
import { hasExamGradingSchema } from "../apmath/worker-backup/worker/helpers/exam-grading-schema.js";
import { applyExamGradingMigration, ensureExamGradingPrerequisites, loadExamQuestions, PREFLIGHT_SQL } from "../tools/grade-recalculation.mjs";

const read = relative => readFileSync(new URL(relative, import.meta.url), "utf8");
const worker = new URL("../apmath/worker-backup/worker/", import.meta.url);
const schema = readFileSync(new URL("schema.sql", worker), "utf8");
const migration = readFileSync(new URL("migrations/20261208_exam_actual_grading.sql", worker), "utf8");
const requireWorker = createRequire(new URL("package.json", worker));
const { Miniflare } = requireWorker("miniflare");
const { build } = requireWorker("esbuild");
const { parsePointsToX100, formatPoints, normalizeQuestionFormat, extractPrintedPoints,
  parseRubric, validateRubric, gradeSubmission, summarizeStats } = grading;

function exam(relative) {
  const file = `../archive/exams/original/${relative}.js`;
  return loadExamQuestions(read(file), file);
}

function fullMarks(lines) {
  return lines.map(({ order_no, fmt, cap_x100 }) => fmt === "objective"
    ? { order_no, correct: true }
    : { order_no, points_x100: cap_x100 });
}

test("exact hundredths and UMD browser export", () => {
  for (const [input, x100, formatted] of [["3.6", 360, "3.6"], ["0.05", 5, "0.05"],
    ["100.00", 10000, "100"], [0, 0, "0"], [".01", 1, "0.01"], [" 08.20 ", 820, "8.2"]]) {
    assert.equal(parsePointsToX100(input), x100);
    assert.equal(formatPoints(x100), formatted);
  }
  for (const input of ["2.345", "2.300", "1e2", "1E-2", "-1", "-0", -0, "100.01", NaN,
    Infinity, "", null, undefined, "12점", true, "1.", 0.1 + 0.2]) {
    assert.throws(() => parsePointsToX100(input), { code: "INVALID_POINTS" });
  }
  assert.throws(() => formatPoints(1.1), { code: "INVALID_POINTS" });
  const browser = vm.createContext({});
  vm.runInContext(read("../archive/exam-grading.js"), browser);
  assert.equal(browser.ArchiveExamGrading.parsePointsToX100("3.6"), 360);
  assert.deepEqual(Object.keys(browser.ArchiveExamGrading), Object.keys(grading));
});

test("format resolution considers the printed label, valid choices, and contradictions", () => {
  for (const [question, fmt] of [
    [{ type: "CHOICE", choices: ["1", "2"] }, "objective"],
    [{ choices: [{ text: "하나" }, { value: 2 }] }, "objective"],
    [{ choicesEmbeddedInImage: true }, "objective"],
    [{ type: "short", choices: [] }, "short_answer"],
    [{ choices: ["주관식"] }, "short_answer"],
    [{ type: "서답형", question: "&lt;단답형 2&gt; 답을 구하세요." }, "short_answer"],
    [{ type: "SUBJECTIVE", content: "풀이 과정을 서술하시오." }, "essay"],
    [{ type: "주관식", content: "[서·논술형 1] 풀이를 쓰시오." }, "essay"],
    [{ content: "<br><b>서논술형 2</b>" }, "essay"],
    [{ questionType: "서술형", content: "[단답형 1] 값을 구하시오." }, "short_answer"],
    [{ type: "서술형", choices: ["1", "2"] }, "ambiguous"],
    [{ type: "choice", questionType: "short" }, "ambiguous"],
    [{ choices: [null, {}, "<br>"] }, "ambiguous"],
    [{ image: "stem.png", choices: [] }, "ambiguous"],
  ]) assert.equal(normalizeQuestionFormat(question), fmt, JSON.stringify(question));
});

test("printed proof keeps source offsets and ignores unrelated math, HTML and answer content", () => {
  const question = { content: "점을 구하시오. $\\frac{[7점]}{2}$ <span class='katex'><span>4</span>[8점]</span>"
    + "<br><sub>x</sub><sup>2</sup> (6점, 부분점수 있음)<br><br>[보기]<br>ㄱ. 예시 [9점]"
    + "<br><br>해설: 예시 [4점]", question: "[95점]", choices: ["[3점]", "[2점]"], answer: "[75점]", solution: "[100점]" };
  const result = extractPrintedPoints(question, 3);
  assert.equal(result.cap_x100, 600);
  assert.equal(result.printProof.order_no, 4);
  assert.equal(result.printProof.method, "single");
  assert.equal(result.printProof.tags.length, 1);
  const [tag] = result.printProof.tags;
  assert.equal(tag.text, "(6점, 부분점수 있음)");
  assert.equal(question.content.slice(tag.start, tag.end), tag.text);
  for (const mark of ["[4점]", "［4점］", "（4점）", "[４．００점]"]) {
    assert.equal(extractPrintedPoints({ question: `구하시오. ${mark}` }).cap_x100, 400);
  }
  assert.equal(extractPrintedPoints({ content: "[총 8점] (1)구하시오.[2점](2)구하시오.[6점]" }).cap_x100, 800);
  assert.equal(extractPrintedPoints({ content: "[총 8점] (1) a [2점] (2) b [5점]" }).reason, "SUBPART_SUM_MISMATCH");
  assert.equal(extractPrintedPoints({ content: "⑴ a [3점]<br>⑵ b" }).reason, "AMBIGUOUS_POINTS");
  assert.equal(extractPrintedPoints({ content: "[3점] [3점]" }).reason, "AMBIGUOUS_POINTS");
  assert.equal(extractPrintedPoints({ content: "[3.600점]" }).reason, "INVALID_POINTS");
  assert.equal(extractPrintedPoints({ content: '<img src="question.png">' }).reason, "AMBIGUOUS_POINTS");
  assert.equal(extractPrintedPoints({ content: "점 A가 있다. 함수값은 3이다.", score: 5 }).reason, "MISSING_POINTS");
});

test("original printed-score fixtures reproduce awarded grades and retain mismatch proof", () => {
  const masan = parseRubric(exam("high/h1/2mid/25_매산여고_2학기_중간_고1_기출"));
  assert.deepEqual([masan.mode, masan.lines.length, masan.total_x100], ["actual100", 23, 10000]);
  assert.equal(masan.lines[0].cap_x100, 360);
  assert.equal(masan.lines[0].grading_kind, "binary");
  assert.equal(masan.lines[20].cap_x100, 600);
  assert.equal(masan.lines[20].grading_kind, "points");
  assert.equal(masan.lines[20].proof.printProof.method, "total_and_subparts");
  const marks = fullMarks(masan.lines);
  marks[0].correct = false;
  assert.equal(gradeSubmission(masan.lines, marks).official_score, 96.4);
  const partial = gradeSubmission(masan.lines, [{ order_no: 21, points_x100: 400 }], marks);
  assert.equal(partial.official_score, 94.4);
  assert.deepEqual(partial.wrong_order_nos, [1, 21]);

  const jeil = validateRubric(exam("high/h2/1mid/23_제일고_1학기_중간_고2_확률과통계"));
  assert.deepEqual([jeil.mode, jeil.total_x100, jeil.lines[0].cap_x100], ["actual100", 10000, 280]);
  assert.deepEqual(jeil.warnings, [{ code: "FIELD_PRINT_MISMATCH", order_no: 1, field: "score", value: 3,
    field_x100: 300, printed_x100: 280 }]);
  assert.deepEqual(jeil.lines[0].proof.warnings, jeil.warnings);
  const jeilMarks = fullMarks(jeil.lines);
  jeilMarks[0].correct = false;
  assert.equal(gradeSubmission(jeil.lines, jeilMarks).official_score, 97.2);

  for (const [file, n, expected, parts, method] of [
    ["high/h2/1mid/18_강남여고_1학기_중간_고2_확률과통계", 24, 600, [300, 300], "subparts"],
    ["high/h1/1final/20_매산고_1학기_기말_고1_기출", 20, 1000, [400, 600], "subparts"],
    ["high/h1/2final/25_팔마고_2학기_기말_고1_기출", 21, 500, [300, 200], "total_and_subparts"],
  ]) {
    const points = extractPrintedPoints(exam(file)[n - 1], n - 1);
    assert.equal(points.cap_x100, expected);
    assert.equal(points.printProof.method, method);
    assert.deepEqual(points.printProof.tags.filter(t => t.subpart !== null).map(t => t.value_x100), parts);
  }
});

test("printed grading criteria inside prose or a note box must agree with the total", () => {
  const wangun = exam("middle/m1/2final/24_왕운중_2학기_기말_중1_수학");
  // Preserve the pre-correction scoring breakdown from e657dccc36, question 22.
  const oldWangun = wangun.slice();
  oldWangun[21] = { ...wangun[21], content: wangun[21].content.replace(
    "$Q$와 $R$을 구하는 과정: 각각 2점", "$Q, R$을 구하는 과정: 2점") };
  const mismatch = extractPrintedPoints(oldWangun[21], 21);
  assert.equal(mismatch.reason, "SUBPART_SUM_MISMATCH");
  assert.equal(mismatch.printProof.subpart_sum_x100, 400);
  assert.deepEqual(mismatch.printProof.tags.map(tag => tag.value_x100), [600, 100, 200, 100]);
  assert.equal(validateRubric(oldWangun).mode, "blocked");

  const current = validateRubric(wangun);
  assert.deepEqual([current.mode, current.total_x100], ["actual100", 10000]);
  const corrected = current.lines[21];
  assert.deepEqual([corrected.fmt, corrected.cap_x100], ["essay", 600]);
  assert.equal(corrected.proof.printProof.subpart_sum_x100, 600);
  assert.deepEqual(corrected.proof.printProof.tags.map(tag => tag.value_x100), [600, 100, 200, 100]);
  assert.equal(corrected.proof.printProof.tags[2].criterion_count, 2);
  assert.equal(current.lines[23].proof.printProof.subpart_sum_x100, 400);
  assert.equal(gradeSubmission(current.lines, fullMarks(current.lines)).official_score, 100);
  assert.equal(extractPrintedPoints({ content: wangun[21].content.replace("각각 2점", "각각 1점") }).reason,
    "SUBPART_SUM_MISMATCH");
  assert.equal(extractPrintedPoints({ content: wangun[21].content.replace("$Q$와 $R$을", "$Q$를") }).reason,
    "AMBIGUOUS_POINTS");

  const question = exam("high/h1/1final/26_순천고_1학기_기말_고1_기출")[22];
  const matching = extractPrintedPoints(question);
  assert.equal(matching.cap_x100, 700);
  assert.equal(matching.printProof.method, "total_and_subparts");
  assert.deepEqual(matching.printProof.tags.filter(tag => tag.subpart).map(tag => tag.value_x100), [200, 200, 300]);
  assert.equal(extractPrintedPoints({ ...question, content: question.content.replace("[3점]", "[2점]") }).reason, "SUBPART_SUM_MISMATCH");
  assert.equal(extractPrintedPoints({ ...question, content: question.content.replace("(3)", "(4)") }).reason, "AMBIGUOUS_POINTS");
});

test("extended Archive score annotations and format labels are recognized in the original papers", () => {
  for (const [file, numbers, cap, fmt] of [
    ["high/h1/1final/19_팔마고_1학기_기말_고1_기출", [9], 430, "objective"],
    ["high/h1/1mid/23_강남여고_1학기_중간_고1_기출", [21], 420, "objective"],
    ["high/h1/2final/25_순천고_2학기_기말_고1_기출", [18], 500, "short_answer"],
    ["high/h2/2mid/23_팔마고_2학기_중간_고2_수학II", [18], 500, "short_answer"],
    ["high/h2/1final/25_제일고_1학기_기말_고2_대수c", [22], 500, "essay"],
    ["middle/m3/2final/23_순여중_2학기_기말_중3_기출", [4], 500, "objective"],
    ["high/h1/1mid/26_효천고_1학기_중간_고1_기출c", [22], 400, "short_answer"],
    ["high/h1/1final/22_제일고_1학기_기말_고1_기출", [20], 600, "short_answer"],
    ["high/h1/2mid/26_복성고_2학기_중간_고1_기출", [20], 400, "essay"],
    ["high/h2/1mid/23_매산여고_1학기_중간_고2_확률과통계", [3], 340, "objective"],
    ["high/h1/1mid/22_강남여고_1학기_중간_고1_기출", [14], 450, "objective"],
    ["high/h2/1final/21_제일고_1학기_기말_고2_확률과통계", [21, 24], 500, "essay"],
    ["high/h2/1mid/23_강남여고_1학기_중간_고2_확률과통계", [22], 500, "essay"],
    ["middle/m3/2mid/22_신흥중_2학기_중간_중3_수학", [17], 600, "essay"],
    ["middle/m3/1mid/22_신흥중_1학기_중간_중3_기출", [25], 500, "essay"],
    ["middle/m1/1mid/17_삼산중_1학기_중간_중1_수학", [5], 400, "objective"],
    ["middle/m1/1mid/16_연향중_1학기_중간_중1_수학", [22], 700, "essay"],
    ["middle/m1/1mid/17_매산중_1학기_중간_중1_수학", [21], 500, "short_answer"],
    ["high/h2/1mid/24_순천고_1학기_중간_고2_수학I", [21], null, "essay"],
  ]) {
    const questions = exam(file);
    for (const n of numbers) {
      assert.equal(normalizeQuestionFormat(questions[n - 1]), fmt, `${file} #${n} format`);
      assert.equal(extractPrintedPoints(questions[n - 1]).cap_x100, cap, `${file} #${n} points`);
    }
  }

  for (const tag of ["[&nbsp;4&nbsp;점]", "<4점>", "&lt;4점&gt;"]) {
    const points = extractPrintedPoints({ content: `값을 구하시오. ${tag}` });
    assert.equal(points.cap_x100, 400);
    assert.equal(points.printProof.tags[0].text, tag);
  }
  const bare = extractPrintedPoints({ content: "(1) 3점, (2) 2점, [5.0점]" });
  assert.equal(bare.cap_x100, 500);
  assert.equal(bare.printProof.tags.at(-1).trailing_total, true);
  assert.equal(extractPrintedPoints({ content: "(1) 3점, (2) 2점, [6점]" }).reason, "SUBPART_SUM_MISMATCH");
  assert.equal(extractPrintedPoints({ content: "두 문제 중 한 문제를 선택하시오. 둘 다 맞아도 4점임.<br>(1) A [3점]<br>(2) B [5점]" }).reason, "SUBPART_SUM_MISMATCH");
  assert.equal(extractPrintedPoints({ content: "다음 (1), (2)에서 답을 구하시오. [4점]" }).printProof.subparts.length, 0);
  assert.equal(normalizeQuestionFormat({ choices: [" ", "<span> </span>", "□"] }), "ambiguous");
});

test("a verified continuation uses the two printed row caps without double-counting their total", () => {
  const stem = "확률변수 $X$의 값은 0 또는 1이다. 다음 물음에 답하시오.";
  const first = { questionType: "서술형", content: `[서술형 1] [총 7점]\n${stem}\n\n(1) 기댓값을 구하시오. [3점]` };
  const second = { questionType: "서술형", content: "(2) 분산을 구하시오. [4점]" };
  for (const continuation of [second, { ...second, content: `${stem}\n\n${second.content}` }]) {
    const lines = validateRubric([first, continuation]).lines;
    assert.deepEqual(lines.map(line => line.cap_x100), [300, 400]);
    for (const line of lines) {
      assert.equal(line.proof.printProof.method, "linked_subparts");
      assert.equal(line.proof.printProof.linked_total_x100, 700);
      assert.deepEqual(line.proof.printProof.linked_rows, [1, 2]);
    }
  }
  const changed = { ...second, content: second.content.replace("[4점]", "[5점]") };
  const mismatch = validateRubric([first, changed]);
  assert.equal(mismatch.mode, "blocked");
  assert.ok(mismatch.reasons.some(reason => reason.code === "SUBPART_SUM_MISMATCH"));
  const unrelated = { ...second, content: `${stem.replace("0 또는 1", "1 또는 2")}\n\n${second.content}` };
  assert.equal(validateRubric([first, unrelated]).mode, "blocked");
});

test("unit scores use the printed target count and reconcile every declared total", () => {
  const stem = "다음 물음에 답하시오. (1) A (2) B (3) C (4) D ";
  for (const scores of ["[총 8점, 각 2점]", "[총 8점] [각 2점]", "[각 2점, 총 8점]",
    "[각 2점] [8점]", "[총 8점: 각 2점]", "[총 8점 각 2점]", "[각 2점씩; 총 8점]"]) {
    const parsed = extractPrintedPoints({ content: stem + scores });
    assert.equal(parsed.cap_x100, 800, scores);
    assert.equal(parsed.printProof.tags.find(tag => tag.unit_x100).target_count, 4, scores);
  }
  for (const scores of ["[총 6점, 각 2점]", "[총 6점] [각 2점]", "[각 2점: 총 6점]", "[총 8점] [각 2점] [총 6점]"]) {
    assert.equal(extractPrintedPoints({ content: stem + scores }).reason, "SUBPART_SUM_MISMATCH", scores);
  }
  assert.equal(extractPrintedPoints({ content: "다음 물음에 답하시오. [총 6점] [각 2점]" }).reason, "AMBIGUOUS_POINTS");
  assert.equal(extractPrintedPoints({ content: "값을 구하시오. [4점: 총 8점]" }).reason, "AMBIGUOUS_POINTS");
  assert.equal(extractPrintedPoints({ content: "(1) A [4점: 총 8점]<br>(2) B [4점]" }).cap_x100, 800);
  assert.equal(extractPrintedPoints({ content: "(1) A [총 8점: 4점]<br>(2) B [3점]" }).reason, "SUBPART_SUM_MISMATCH");

  const labels = exam("high/h2/1mid/23_강남여고_1학기_중간_고2_확률과통계")[21];
  assert.equal(extractPrintedPoints({ ...labels, content: labels.content.replace("총 4점", "총 5점") }).reason, "SUBPART_SUM_MISMATCH");
  const named = exam("high/h2/2mid/23_강남여고_2학기_중간_고2_확률과통계")[23];
  const parsed = extractPrintedPoints(named);
  assert.equal(parsed.cap_x100, 500);
  assert.equal(parsed.printProof.tags.find(tag => tag.unit_x100).target_count, 3);
  assert.equal(extractPrintedPoints({ ...named, content: named.content.replace("[5점]", "[6점]") }).reason, "SUBPART_SUM_MISMATCH");
});

test("view references, printed punctuation, and written directions in original papers", () => {
  for (const [file, n, cap, fmt] of [
    ["high/h1/2final/26_팔마고_2학기_기말_고1_기출", 4, 410, "objective"],
    ["high/h1/1mid/22_순천여고_1학기_중간_고1_기출", 23, 700, "essay"],
    ["middle/m2/1final/19_이수중_1학기_기말_중2_수학", 19, 600, "short_answer"],
    ["high/h1/1mid/21_복성고_1학기_중간_고1_기출", 21, 1000, "essay"],
    ["middle/m3/1final/19_연향중_1학기_기말_중3_수학", 22, 700, "essay"],
    ["middle/m3/1final/19_연향중_1학기_기말_중3_수학", 23, 700, "essay"],
  ]) {
    const question = exam(file)[n - 1];
    assert.equal(normalizeQuestionFormat(question), fmt, `${file} #${n}`);
    assert.equal(extractPrintedPoints(question).cap_x100, cap, `${file} #${n}`);
  }
  const sunchon = exam("high/h2/1mid/26_순천고_1학기_중간_고2_대수");
  assert.deepEqual(Array.from(sunchon.slice(20, 24), question => extractPrintedPoints(question).cap_x100), [400, 600, 400, 600]);
  const view = extractPrintedPoints({ content: "<보기><br>(가) 설명이다. [9점]<br>(나) 다른 설명이다. 값을 구하시오. [7점]" });
  assert.deepEqual(view.printProof.tags.map(tag => tag.text), ["[7점]"]);
  assert.equal(view.cap_x100, 700);
  for (const direction of ["풀이 과정을 자세히 써라", "풀이 과정을 작성하세요", "풀이 과정을 서술하시오", "풀이 과정과 답을 구하시오"]) {
    assert.equal(normalizeQuestionFormat({ content: direction, choices: [] }), "essay", direction);
  }
  assert.equal(normalizeQuestionFormat({ content: "값을 구하시오.", choices: [] }), "ambiguous");
});

test("rubrics report every question and fail closed on invalid scores, totals and supplied identity", () => {
  const question = (points, extras) => ({ type: "short", content: `구하시오. [${points}점]`, ...extras });
  for (const [first, second, total] of [[".01", "99.98", 9999], [".01", "99.99", 10000], [".01", "100.00", 10001]]) {
    const rubric = validateRubric([question(first), question(second)]);
    assert.equal(rubric.total_x100, total);
    assert.equal(rubric.mode, total === 10000 ? "actual100" : "blocked");
    assert.equal(rubric.reasons[0]?.code, total === 10000 ? undefined : "TOTAL_NOT_10000");
  }
  const noPrint = validateRubric([{ score: 100, choices: [] }]);
  assert.deepEqual(noPrint.reasons, [{ code: "FORMAT_AMBIGUOUS", order_no: 1 }, { code: "MISSING_POINTS", order_no: 1 }]);
  assert.equal(noPrint.total_x100, null);
  const tooLong = validateRubric(Array.from({ length: 81 }, () => question("1")));
  assert.equal(tooLong.mode, "blocked");
  assert.equal(tooLong.lines.length, 81);
  assert.equal(tooLong.reasons[0].code, "INVALID_QUESTION_COUNT");
  const duplicate = { uid: "question-a", file: "original.js", ordinal: 1, sourceFingerprint: "proof" };
  const identity = validateRubric([question("50", duplicate), question("50", { ...duplicate, order_no: 3 })], { requireSourceIdentity: true });
  assert.deepEqual(identity.reasons.map(reason => reason.code), ["INVALID_QUESTION_ORDER", "DUPLICATE_UID", "DUPLICATE_SOURCE_ORDINAL"]);
  assert.equal(validateRubric([question("100")], { requireSourceIdentity: true }).reasons[0].code, "MISSING_SOURCE_IDENTITY");
});

test("partial marks, explicit clearing, attribution, and complete-only cohort average", () => {
  const lines = [{ n: 1, fmt: "objective", cap: 4000 }, { n: 2, fmt: "short_answer", cap: 6000 }];
  const student = { input_role: "student", input_actor: "s", input_at: "one" };
  const teacher = { input_role: "teacher", input_actor: "t", input_at: "two" };
  const pending = gradeSubmission(lines, [{ order_no: 1, correct: true, ...student }, { order_no: 2, points_x100: null }]);
  assert.deepEqual([pending.earned_x100, pending.missing_count, pending.scoring_status, pending.official_score], [4000, 1, "provisional", null]);
  assert.deepEqual(pending.wrong_order_nos, []);
  assert.equal(pending.items[1].result_status, "unchecked");
  const zero = gradeSubmission(lines, [{ order_no: 2, points_x100: 0, ...teacher }], pending.items);
  assert.equal(zero.official_score, 40);
  assert.equal(zero.items[1].earned_x100, 0);
  assert.equal(zero.items[1].is_correct, 0);
  const partial = gradeSubmission(lines, [{ order_no: 2, points_x100: 1001, ...teacher }], zero.items);
  assert.equal(partial.official_score, 50.01);
  assert.equal(partial.items[1].is_correct, null);
  assert.equal(partial.items[1].result_status, "partial");
  assert.equal(partial.items[0].input_role, "student");
  assert.equal(partial.items[1].input_role, "teacher");
  assert.deepEqual(gradeSubmission(lines, [{ order_no: 1, correct: true, ...teacher }], partial.items).items, partial.items);
  const full = gradeSubmission(lines, [{ order_no: 2, points_x100: 6000 }], partial.items);
  const cleared = gradeSubmission(lines, [{ order_no: 2, points_x100: null, ...teacher }], full.items);
  assert.equal(cleared.official_score, null);
  assert.deepEqual(cleared.wrong_order_nos, []);
  for (const bad of [{ order_no: 2, points_x100: 6001 }, { order_no: 2, points_x100: 0.5 },
    { order_no: 1, points_x100: 4000 }, { order_no: 1, correct: "true" }]) {
    assert.throws(() => gradeSubmission(lines, [bad], pending.items), { code: "INVALID_MARK" });
  }
  const stats = summarizeStats([pending, zero, partial, full, { scoring_status: "legacy", score: 1 }],
    [pending, zero, partial, full].flatMap(submission => submission.items));
  assert.deepEqual([stats.complete_count, stats.provisional_count, stats.class_average], [3, 1, 63.34]);
  assert.deepEqual(stats.questions[1], { order_no: 2, correct: 1, wrong: 1, partial: 1, unchecked: 1,
    earned_x100: 7001, graded_max_x100: 18000, correct_rate: 33.33, earned_rate: 38.89 });
  assert.equal(summarizeStats([pending], [pending.items[1]]).class_average, null);
  assert.equal(summarizeStats([pending], [pending.items[1]]).questions[0].earned_rate, null);
});

const legacySchema = `
CREATE TABLE class_exam_assignments (id TEXT PRIMARY KEY);
CREATE TABLE exam_sessions (id TEXT PRIMARY KEY, student_id TEXT NOT NULL, score INTEGER);
CREATE TABLE wrong_answers (id INTEGER PRIMARY KEY, session_id TEXT NOT NULL, question_id TEXT NOT NULL, student_id TEXT NOT NULL);
CREATE TABLE assessment_result_items (id INTEGER PRIMARY KEY, session_id TEXT NOT NULL, order_no INTEGER NOT NULL,
  assignment_id TEXT, student_id TEXT, result_status TEXT, is_correct INTEGER, score REAL, max_score REAL);
`;

test("offline SQLite migration adds only missing prerequisites and fresh schema matches installed grading objects", () => {
  const before = new DatabaseSync(":memory:");
  const fresh = new DatabaseSync(":memory:");
  try {
    before.exec(legacySchema);
    before.exec("ALTER TABLE exam_sessions ADD COLUMN assignment_id TEXT; INSERT INTO exam_sessions VALUES ('old','t',91,'a');");
    applyExamGradingMigration(before);
    ensureExamGradingPrerequisites(before);
    assert.deepEqual(before.prepare("PRAGMA foreign_key_check").all(), []);
    assert.equal(before.prepare("SELECT score FROM exam_sessions_live WHERE id='old'").get().score, 91);
    assert.ok(before.prepare("PRAGMA table_info(assessment_result_items)").all().some(row => row.name === "source_question_uid"));

    fresh.exec(schema);
    fresh.exec(schema);
    const gradingObjects = `SELECT type, name, sql FROM sqlite_master WHERE name GLOB 'eg_*' OR name GLOB 'exam_grade_*'
      OR name IN ('exam_sessions_history','exam_sessions_live','exam_wrongs_live','assessment_result_items_live') ORDER BY type, name`;
    assert.deepEqual(fresh.prepare(gradingObjects).all(), before.prepare(gradingObjects).all());
    assert.deepEqual(fresh.prepare("PRAGMA foreign_key_check").all(), []);
    fresh.exec(PREFLIGHT_SQL);
  } finally {
    before.close();
    fresh.close();
  }
});

async function applyD1(db, sql) {
  // One complete SQLite statement per D1 prepare, including trigger bodies.
  let statement = "";
  for (const line of sql.split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("--")) continue;
    statement += `${trimmed}\n`;
    if (!trimmed.endsWith(";")) continue;
    if (statement.startsWith("CREATE TRIGGER") && !/^(?:END;|.*\bBEGIN SELECT .*; END;)$/i.test(trimmed)) continue;
    for (const single of statement.includes("CREATE TRIGGER") ? [statement] : statement.split(";").filter(s => s.trim())) {
      await db.prepare(single).run();
    }
    statement = "";
  }
  assert.equal(statement, "", "all statements applied");
}

test("Workerd D1 gates readiness, seals rubrics, validates marks, and projects one live row per session", async () => {
  const bundle = await build({ stdin: { contents: `
    import grading from './archive/exam-grading.js';
    export default { fetch: () => Response.json(grading.parsePointsToX100('3.6')) };
  `, resolveDir: fileURLToPath(new URL("../", import.meta.url)) },
    bundle: true, format: "esm", write: false });
  const mf = new Miniflare({ modules: true, script: bundle.outputFiles[0].text,
    compatibilityDate: "2026-07-11", d1Databases: ["DB", "FRESH"] });
  try {
    assert.equal(await (await mf.dispatchFetch("http://localhost/")).json(), 360);
    const db = await mf.getD1Database("DB");
    const fresh = await mf.getD1Database("FRESH");
    const run = (sql, ...args) => db.prepare(sql).bind(...args).run();
    const rows = async sql => (await db.prepare(sql).all()).results;
    const readDb = { prepare: sql => db.prepare(sql) };
    assert.equal(await hasExamGradingSchema(readDb), false);
    await applyD1(db, legacySchema);
    const prerequisite = "ALTER TABLE exam_sessions ADD COLUMN assignment_id TEXT";
    await applyFixtureStatement(db, prerequisite);
    await applyFixtureStatement(db, prerequisite);
    await applyFixtureStatement(db, "ALTER TABLE assessment_result_items ADD COLUMN source_question_uid TEXT");
    await assert.rejects(applyFixtureStatement(db, "ALTER TABLE nonexistent ADD COLUMN missing TEXT"), /no such table/);
    await run("INSERT INTO exam_sessions VALUES ('blocked','t',83,'b')");
    await applyD1(db, migration);
    await run("DROP INDEX eg_wrong_lookup");
    assert.equal(await hasExamGradingSchema(readDb), false);
    await run("CREATE INDEX eg_wrong_lookup ON wrong_answers(session_id,student_id,question_id)");
    assert.equal(await hasExamGradingSchema(readDb), true);
    readDb.prepare = () => { throw new Error("positive result should be cached"); };
    assert.equal(await hasExamGradingSchema(readDb), true);
    assert.equal(await hasExamGradingSchema(fresh), false);
    await applyD1(fresh, schema);
    assert.equal(await hasExamGradingSchema(fresh), true);
    assert.deepEqual((await fresh.prepare("PRAGMA foreign_key_check").all()).results, []);

    await run("INSERT INTO class_exam_assignments VALUES ('a'),('b'),('c')");
    await run("INSERT INTO exam_grade_rubric VALUES ('a',1,2,'v1','hash','{}')");
    await run("INSERT INTO exam_grade_line VALUES ('a',1,1,'one','exam.js',1,'objective',6000,'{}')");
    await assert.rejects(run("INSERT INTO exam_grade_seal VALUES ('a',1,'seal')"), /INVALID_RUBRIC/);
    await run("INSERT INTO exam_grade_line VALUES ('a',1,2,'two','exam.js',2,'short_answer',4000,'{}')");
    await run("INSERT INTO exam_grade_rubric VALUES ('a',2,1,'v1','hash','{}')");
    await run("INSERT INTO exam_grade_line VALUES ('a',2,1,'one','exam.js',1,'objective',9999,'{}')");
    await assert.rejects(run("INSERT INTO exam_grade_seal VALUES ('a',2,'seal')"), /INVALID_RUBRIC/);
    await run("INSERT INTO exam_grade_seal VALUES ('a',1,'seal')");
    await assert.rejects(run("INSERT INTO exam_grade_line VALUES ('a',1,3,'three','exam.js',3,'essay',1,'{}')"), /SEALED/);
    await assert.rejects(run("UPDATE exam_grade_line SET cap=1 WHERE a='a'"), /IMMUTABLE/);
    await assert.rejects(run("DELETE FROM exam_grade_seal"), /IMMUTABLE/);
    const immutable = await rows("SELECT name FROM sqlite_master WHERE type='trigger' AND sql LIKE '%IMMUTABLE%'");
    assert.equal(immutable.length, 16);

    await run("INSERT INTO exam_grade_paper (a,mode,active_v,reason) VALUES ('a','actual100',1,NULL),('b','blocked',NULL,'missing')");
    await assert.rejects(run("UPDATE exam_grade_paper SET mode='blocked', active_v=NULL, reason='test' WHERE a='a'"), /PAPER_EPOCH/);
    await assert.rejects(run("INSERT INTO exam_grade_head (a,t,round_no,revision,state,edits_used) VALUES ('a','t',1,0,'withdrawn',0)"), /CHECK/);
    await run(`INSERT INTO exam_sessions (id,student_id,score,assignment_id,grade_active,grade_staged) VALUES
      ('active','t',NULL,'a',1,0),('stage','t',11,'a',0,1),('inactive','t',12,'a',0,0),
      ('review','u',87,'a',NULL,0),('unrestorable','v',73,NULL,NULL,0),
      ('duplicate-cases','w',65,'',NULL,0),('superseded','t',91,'a',NULL,0),('orphan-active','x',50,'a',1,0)`);
    await assert.rejects(run("INSERT INTO exam_sessions (id,student_id,assignment_id,grade_active) VALUES ('dup','t','a',1)"), /UNIQUE/);
    await run("INSERT INTO exam_grade_projection VALUES ('active','a','t','active',1,1,6000,1,'input'), ('orphan-active','a','x','orphan-active',1,1,5000,0,'input')");
    await run("INSERT INTO exam_grade_head (a,t,round_no,revision,state,edits_used,sid) VALUES ('a','t',1,0,'submitted',0,'active')");
    await run(`INSERT INTO exam_grade_case VALUES
      ('a','u','review','review',1,'review','{}'),('a','w','duplicate-cases','unrestorable',1,'proof','{}'),
      ('c','w','duplicate-cases','review',0,'candidate','{}')`);
    await run("INSERT INTO exam_grade_unlinked VALUES ('unrestorable','unrestorable','missing','{}','now'), ('duplicate-cases','unrestorable','candidate','{}','now')");

    const addMark = `INSERT INTO assessment_result_items (session_id, assignment_id, student_id, order_no, source_question_uid,
       cap_x100, earned_x100, score, max_score, result_status, is_correct, input_role, input_actor, input_at)
       VALUES ('active','a','t',?1,?2,?3,?4,?4/100.0,?3/100.0,?5,?6,?7,?8,?9)`;
    await assert.rejects(run(addMark, 1, 'one', 6000, 1, 'partial', null, 'teacher', 'u', 'now'), /INVALID_MARK/);
    await assert.rejects(run(addMark, 1, 'other', 6000, 6000, 'correct', 1, 'teacher', 'u', 'now'), /INVALID_MARK/);
    await assert.rejects(run(addMark, 1, 'one', 6000, 6000, 'correct', 1, 'teacher', null, 'now'), /INVALID_MARK/);
    await assert.rejects(run(addMark, 1, 'one', 6000, 6000, 'correct', 1, 'teacher', '   ', 'now'), /INVALID_MARK/);
    await assert.rejects(run(addMark, 1, 'one', 6000, 6000, 'correct', 1, 'teacher', 'u', '   '), /INVALID_MARK/);
    for (const blank of ['\t', '\n', '\r', ' \t\n\r ']) {
      await assert.rejects(run(addMark, 1, 'one', 6000, 6000, 'correct', 1, 'teacher', blank, 'now'), /INVALID_MARK/);
      await assert.rejects(run(addMark, 1, 'one', 6000, 6000, 'correct', 1, 'teacher', 'u', blank), /INVALID_MARK/);
    }
    await assert.rejects(run(addMark, 1, 'one', 6000, 6000, 'correct', 1, 'legacy_unknown', 'u', 'now'), /INVALID_MARK/);
    await assert.rejects(run(addMark, 2, 'two', 4000, null, 'unchecked', null, null, null, 'now'), /INVALID_MARK/);
    await run(addMark, 1, 'one', 6000, 6000, 'correct', 1, 'student', 't', 'now');
    for (const column of ['input_actor', 'input_at']) {
      await assert.rejects(run(`UPDATE assessment_result_items SET ${column}=? WHERE order_no=1`, ' \t\n\r '), /INVALID_MARK/);
    }
    await run(addMark, 2, 'two', 4000, null, 'unchecked', null, null, null, null);
    assert.deepEqual(await rows("SELECT earned_x100, score, max_score FROM assessment_result_items_live WHERE order_no=2"),
      [{ earned_x100: null, score: null, max_score: 40 }]);
    await assert.rejects(run("UPDATE assessment_result_items SET score=0 WHERE order_no=2"), /INVALID_MARK/);
    await assert.rejects(run("UPDATE assessment_result_items SET cap_x100=3999,max_score=39.99 WHERE order_no=2"), /INVALID_MARK/);
    await assert.rejects(run("UPDATE assessment_result_items SET input_at='now' WHERE order_no=2"), /INVALID_MARK/);
    await assert.rejects(run(`UPDATE assessment_result_items SET session_id='blocked',assignment_id='b',
      cap_x100=NULL,max_score=NULL,input_role=NULL,input_actor=NULL,input_at=NULL WHERE order_no=2`), /INVALID_MARK/);
    await run(`UPDATE assessment_result_items SET earned_x100=?1, score=?1/100.0, result_status='wrong', is_correct=0,
      input_role='teacher', input_actor='u', input_at='now' WHERE order_no=2`, 0);
    assert.deepEqual(await rows("SELECT earned_x100, score, is_correct FROM assessment_result_items_live WHERE order_no=2"),
      [{ earned_x100: 0, score: 0, is_correct: 0 }]);
    await run(`UPDATE assessment_result_items SET earned_x100=?1, score=?1/100.0, result_status='partial', is_correct=NULL
      WHERE order_no=2`, 101);
    assert.deepEqual(await rows("SELECT score, result_status FROM assessment_result_items_live WHERE order_no=2"),
      [{ score: 1.01, result_status: "partial" }]);

    assert.deepEqual(await rows(`SELECT id,score,grade_mode,case_disposition,grade_assignment_id,scoring_status
      FROM exam_sessions_live ORDER BY id`), [
      { id: "active", score: null, grade_mode: "actual100", case_disposition: null, grade_assignment_id: "a", scoring_status: "provisional" },
      { id: "blocked", score: 83, grade_mode: "blocked", case_disposition: null, grade_assignment_id: "b", scoring_status: "legacy" },
      { id: "duplicate-cases", score: 65, grade_mode: "actual100", case_disposition: "review", grade_assignment_id: "a", scoring_status: "legacy" },
      { id: "review", score: 87, grade_mode: "actual100", case_disposition: "review", grade_assignment_id: "a", scoring_status: "legacy" },
      { id: "unrestorable", score: 73, grade_mode: null, case_disposition: "unrestorable", grade_assignment_id: null, scoring_status: "legacy" },
    ]);
    assert.deepEqual(await rows("SELECT id FROM exam_sessions_history WHERE id IN ('inactive','stage')"), [{ id: "inactive" }]);
    await run("INSERT INTO wrong_answers (session_id,question_id,student_id) VALUES ('active','2','t'), ('active','2','u'), ('stage','2','t'), ('inactive','2','t')");
    assert.deepEqual(await rows("SELECT student_id,question_id FROM exam_wrongs_live"), [{ student_id: "t", question_id: "2" }]);
    await run("UPDATE exam_grade_head SET state='reset', sid=NULL, round_no=2, revision=1 WHERE a='a' AND t='t'");
    await run("UPDATE exam_sessions SET grade_active=0 WHERE id='active'");
    assert.deepEqual(await rows("SELECT * FROM exam_wrongs_live"), []);
    assert.deepEqual(await rows("SELECT * FROM assessment_result_items_live"), []);
    assert.deepEqual(await rows("PRAGMA foreign_key_check"), []);
  } finally {
    await mf.dispose();
  }
});

test("condition and choice lists retain a final question score without accepting unscored written subparts", () => {
  for (const file of ["high/h1/1final/21_효천고_1학기_기말_고1_기출", "high/h1/1mid/20_매산고_1학기_중간_고1_기출",
    "high/h1/2mid/22_제일고_2학기_중간_고1_기출"]) {
    assert.equal(validateRubric(exam(file)).mode, "actual100", file);
  }
  assert.equal(extractPrintedPoints({ type: "서술형",
    content: "다음 물음에 답하시오.\n(가) 기울기를 구하시오.\n(나) 절편을 구하시오. [5점]" }).reason, "AMBIGUOUS_POINTS");
  assert.equal(extractPrintedPoints({ type: "서술형",
    content: "다음 물음에 답하시오.\n(1) 기울기를 구하시오.\n(2) 절편을 구하시오. [5점]" }).reason, "AMBIGUOUS_POINTS");
  const dong = exam("middle/m2/1mid/19_동산중_1학기_중간_중2_기출");
  assert.equal(normalizeQuestionFormat(dong[21]), "short_answer");
  assert.equal(validateRubric(dong).mode, "actual100");
});
