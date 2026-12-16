"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const crypto = require("node:crypto");
const fs = require("node:fs");
const path = require("node:path");
const T = require("../archive/archive2-school-trend.js");

function exam(year, patch = {}) {
  return { file: "original/middle/" + year + ".js", contentType: "기출", school: "테스트중",
    grade: "중1", subject: "수학", year, semester: "2", examType: "final", qCount: 3, ...patch };
}
function catalog(...exams) {
  return { records: exams.flatMap(e => ["평면도형", "입체도형", "통계"].map((unit, i) => ({
    questionUid: "qid_v1_" + crypto.createHash("sha256").update(e.file + "#" + i).digest("hex"),
    identityStatus: "VERIFIED", sourceIntegrityStatus: "VERIFIED", sourceFingerprint: "f".repeat(64),
    sourceFile: e.file, sourceOrdinal: i + 1, sourceGrade: "중1", effectiveBrowseGrade: "중1",
    school: e.school, year: e.year, examAxis: "2-final", difficultyBucket: [2, 3, 4][i], metaHintUnit: unit,
    ...(i === 1 ? { metaHintStatus: "PPP", metaHintPT: "pending" } : { problemTypeKey: "P" + i }),
  }))) };
}
async function restore(rows, cat, options) {
  if (!options.requireSourceHash) throw new Error("missing source hash guard");
  return rows.map((r, i) => ({
    questionUid: r.questionUid, questionType: ["서술형", "단답형", "객관식"][i],
    content: "문제", answer: "2", solution: "do not persist", choices: i === 2 ? ["1", "2"] : [],
    points: [3.5, 2, null][i],
  }));
}
const latest = exam(2026), past = exam(2024), pair = exam(2024, { file: "similar/middle/s.js", contentType: "유사1" });
const sample = T.sampleFor(latest, [latest, past, pair]);
const options = { mode: "mock", count: 3, rounds: 2 };
const report = async (data, reader = restore) => T.analyze(sample,
  await T.readPapers(sample.papers, data, { restore: reader }), (_, key) => key);

test("match exact registered school, grade, standard subject, term and test, excluding future papers and mocks", () => {
  const variants = [
    { school: "테스트중학교" }, { school: "다른테스트중" }, { grade: "중2" }, { subject: "수학I" },
    { semester: "1" }, { examType: "mid" }, { gradeConflict: true }, { sourceGrade: "고1" },
    { file: "similar/middle/2024.js" }, { contentType: "단원평가" }, { title: "모의고사" },
  ].map((p, i) => exam(2024, { file: "original/middle/v" + i + ".js", ...p }));
  const group = T.sampleFor(latest, [past, pair, exam(2027), ...variants, latest]);
  assert.deepEqual(group.papers, [latest, past]);
  assert.equal(T.sampleFor(pair, [pair]), null);
  assert.equal(T.sampleFor(exam(2026, { school: "" }), [latest]), null);
  const high = exam(2026, { grade: "고2", school: "테스트고", primaryStandardCourse: "확률과 통계" });
  const sameCourse = { ...high, ...{ year: 2024, file: past.file, primaryStandardCourse: "확률과통계" } };
  const other = { ...sameCourse, file: "original/high/another.js", primaryStandardCourse: "미적분I" };
  assert.deepEqual(T.sampleFor(high, [high, sameCourse, other]).papers, [high, sameCourse]);
});

test("anchor disambiguates only its own year; date limits count usable papers, not missing years", () => {
  const papers = [latest, past, exam(2026, { file: "original/dup.js" }), exam(2024, { file: "original/dup2.js" }),
    ...[2023, 2022, 2021, 2019, 2018].map(y => exam(y))];
  const recent = T.sampleFor(latest, papers, 3);
  assert.deepEqual(recent.ambiguous, [2026, 2024]);
  assert.deepEqual(recent.papers.map(p => p.year), [2026, 2023, 2022]);
  assert.equal(T.sampleFor(latest, papers).papers.length, 5);
  assert.equal(T.sampleFor(latest, papers, Infinity).papers.length, 6);
});

test("only verified two-way links can contribute similar practice, never historical counts", async () => {
  const linked = T.pairedFor(sample, {
    setsFor: () => [pair, pair, past, { ...pair, school: "다른중" }, { ...pair, file: "similar/unlinked.js" }],
    originalFileFor: file => file === pair.file ? past.file : null,
  });
  assert.deepEqual(linked, [pair]);
  const data = catalog(latest, past, pair);
  const history = await report(data);
  const extra = await T.readPapers(linked, data, { restore });
  assert.equal(history.summary.total, 6);
  assert.equal(T.plan(history, [], options).uids.length, 6);
  assert.equal(T.plan(history, extra, options).uids.length, 9);
  assert.equal(T.plan(history, [{ ...extra[0], exam: { ...pair, school: "다른중" } }], options).uids.length, 6);
  assert.equal(history.summary.total, 6);
});

test("coverage counts approved years, not repeated questions or pending hints; essays exclude short answers", async () => {
  const data = catalog(latest, past);
  data.records[2].problemTypeKey = "P0";
  const r = await report(data), s = r.summary;
  assert.deepEqual([s.total, s.approved, s.types, s.forms, s.essays, s.short, s.points, s.sum], [6, 4, 6, 6, 2, 2, 4, 1100]);
  assert.equal(s.fallback, 4);
  assert.deepEqual(s.buckets, [0, 2, 2, 2, 0]);
  assert.deepEqual(r.frequent.map(t => [t.key, t.count, t.approvedYears.size]), [["P0", 3, 2]]);
  assert.equal(r.types.find(t => t.key === "pending").approvedYears.size, 0);
  const practice = mode => T.plan(r, [], { ...options, mode });
  assert.equal(practice("frequent").uids.length, 3);
  assert.deepEqual(practice("written").uids, [data.records[0].questionUid, data.records[3].questionUid]);
  assert.deepEqual(practice("hard").uids, [data.records[2].questionUid, data.records[5].questionUid]);
  assert.equal(practice("mock").writtenRatio, 1 / 3);
  assert.deepEqual(practice("mock").bucketWeights, s.buckets);
  assert.equal(practice("mock").subject, "수학");
  assert.doesNotMatch(JSON.stringify(practice("mock")), /do not persist|solution|answer|student/i);
});

test("curriculum change follows Finder per original paper, without changing the historical or practice scope", async () => {
  const readings = await T.readPapers(sample.papers, catalog(latest, past), { restore });
  const analyze = (a, b) => T.analyze(sample, readings, undefined, new Map([
    [latest.file, { curriculumKeys: new Set(a) }], [past.file, { curriculumKeys: new Set(b) }],
  ]));
  const mixed = analyze(["2022"], ["2015"]);
  const same = analyze(["2022"], ["2022"]);
  assert.deepEqual([...mixed.curriculum.byYear], [[2026, "2022"], [2024, "2015"]]);
  assert.match(mixed.curriculum.notice, /2015·2022 개정/);
  assert.equal(same.curriculum.notice, "");
  assert.deepEqual(mixed.summary, same.summary);
  const selection = T.plan(mixed, [], options);
  assert.match(selection.note, /2015·2022 개정/);
  assert.deepEqual(selection.uids, T.plan(same, [], options).uids);
  for (const unknown of [[], ["2015", "2022"], ["invalid"]]) {
    const { byYear, notice } = analyze(["2022"], unknown).curriculum;
    assert.equal(byYear.has(2024), false);
    assert.match(notice, /2024년은 교육과정을 확인하지 못/);
    assert.doesNotMatch(notice, /섞여/);
  }
});

test("failed restore retains metadata only; unresolved identities and duplicate UIDs do not count", async () => {
  const data = catalog(latest, past);
  const missing = await report(data, async (...args) => {
    if (args[0][0].sourceFile === past.file) throw new Error("offline");
    return restore(...args);
  });
  assert.equal(missing.failed[0].failed, "source");
  assert.equal(missing.summary.total, 6);
  assert.equal(missing.summary.forms, 3);
  assert.equal(missing.summary.points, 2);
  assert.equal(T.plan(missing, [], options).uids.length, 3);
  const wrong = await report(data, async (...args) => (await restore(...args)).reverse());
  assert.equal(wrong.summary.forms, 0);
  assert.equal(T.plan(wrong, [], options), null);
  for (const patch of [{ sourceOrdinal: 2 }, { questionUid: data.records[4].questionUid },
    { school: "다른중" }, { identityStatus: "UNKNOWN" }, { examAxis: "1-mid" }]) {
    const invalid = catalog(latest, past);
    Object.assign(invalid.records[0], patch);
    assert.equal(await report(invalid), null);
  }
});

test("no inference from one year or text levels; held, unanswered, off-unit and unselectable rows cannot leak", async () => {
  const one = await report(catalog(latest));
  assert.equal(one.years.length, 1);
  assert.equal(one.frequent.length, 0);
  assert.equal(T.plan(one, [], { ...options, mode: "frequent" }), null);
  assert.match(T.plan(one, [], options).title, /기준 시험 연습/);
  const data = catalog(latest, past);
  data.records[0].defaultSelectable = false;
  data.records[1].sourceIssueHold = true;
  data.records[2].difficultyBucket = "4";
  data.records[3].metaHintUnit = "기본도형";
  data.records[4].sourceQualityHold = true;
  const r = await report(data, async (...args) => {
    const q = await restore(...args);
    q[2].solution = "";
    return q;
  });
  assert.equal(r.summary.difficulty, 5);
  assert.equal(T.plan(r, [], options), null);
});

test("unit targets partition UID scope; fall back to the same weighted pool instead of forcing repeats", async () => {
  const r = await report(catalog(latest, past));
  const mock = (config = {}) => T.plan(r, [], { ...options, ...config }, w => w.map(() => 1));
  const p = mock();
  assert.deepEqual(p.rows.map(row => row.count), [1, 1, 1]);
  assert.deepEqual(p.rows.flatMap(row => row.scopeQuestionUids).sort(), [...p.uids].sort());
  assert.equal(mock({ rounds: 3 }).rows, undefined);
  for (const invalid of [{ rounds: 9 }, { count: 0 }, { count: 51 }, { count: 1.5 }, { mode: "other" }])
    assert.equal(mock(invalid), null);
});

test("school scripts and styling are on the existing Finder entry and Pages release list", () => {
  const html = fs.readFileSync(path.join(__dirname, "../archive/workspace.html"), "utf8");
  const manifest = require("../tools/archive-pages-release-manifest.json");
  for (const asset of ["archive2-school-trend.js", "archive2-school-trend.css"]) {
    assert.ok(html.includes(asset));
    assert.ok(manifest.archiveRootFiles.includes(asset));
  }
});
