const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const core = require("../archive/archive2-core.js");
const { readWorkspace } = require("./helpers/archive2-workspace-source.cjs");
const projectionPolicy = JSON.parse(
  fs.readFileSync("archive/data/archive2-canonical-projection-policy.json", "utf8"),
);

const catalog = core.decodeCatalog(
  JSON.parse(fs.readFileSync("archive/data/archive2-catalog.json")),
);
const finderIndex = core.buildFinderIndex(catalog);

const grades = ["중1", "중2", "중3", "고1", "고2", "고3"];
const taxonomyCourseKeys = (grade) => [
  ...core.finderCourseKeys(catalog.taxonomy, { grade }),
];
const files = (rows) => rows.map((exam) => exam.file);
const middleCourseKeysForRange = (range) => {
  const base = String(range.courseCode || "").match(/^M[123]$/)?.[0];
  const numbers = [range.rangeStartUnitKey, range.rangeEndUnitKey]
    .map((key) => String(key || "").match(/^M[123]-(\d{1,2})$/)?.[1])
    .filter(Boolean)
    .map(Number);
  if (!base || !numbers.length) return [];
  const first = Math.min(...numbers);
  const last = Math.max(...numbers);
  return [1, 2]
    .filter((semester) => {
      const start = semester === 1 ? 1 : 5;
      const end = semester === 1 ? 4 : 8;
      return first <= end && last >= start;
    })
    .map((semester) => `${base}-${semester}`);
};
const recordsByFile = new Map();
for (const record of catalog.records || []) {
  if (!recordsByFile.has(record.sourceFile)) recordsByFile.set(record.sourceFile, []);
  recordsByFile.get(record.sourceFile).push(record);
}
// 원본 검색은 2025학년도 전에 치른 두 고1 기출의 검토된 교육과정을 따른다.
const reviewedMathUp = new Set([
  "original/high/h1/1mid/23_매산여고_1학기_중간_고1_기출.js",
  "original/high/h1/1mid/24_금당고_1학기_중간_고1_기출.js",
]);
// 과목 범위가 비어도 원본 표지를 검토한 고2 수학I 기출은 과목 직접 검색에 포함된다.
const math1Editions = new Set([
  "19_매산고_중간", "19_매산여고_중간", "21_금당고_중간", "21_매산고_중간", "21_제일고_중간", "21_효천고_중간", "24_순천여고_중간",
  "19_강남여고_기말", "20_매산고_기말", "20_매산여고_기말", "21_강남여고_기말", "21_금당고_기말", "22_금당고_기말", "22_순천고_기말", "23_매산고_기말",
].map(value => {
  const [year, school, term] = value.split("_");
  return "original/high/h2/1" + (term === "중간" ? "mid" : "final") + "/" + year + "_" + school + "_1학기_" + term + "_고2_수학I.js";
}));
const expectedCourseMatch = (exam, courseKey, curriculumKey = "") =>
  math1Editions.has(exam.file) ? courseKey === "수학I" :
  exam.file === "original/high/h2/1mid/24_순천여고_1학기_중간_고2_확률과통계.js"
    ? curriculumKey === "2015" && core.normalizeCourseIdentity(courseKey) === "확률과통계" :
  reviewedMathUp.has(exam.file) ? courseKey === "수학(상)" :
  exam.contentType === "교과서" ? core.normalizeCourseIdentity(exam.primaryStandardCourse) === core.normalizeCourseIdentity(courseKey) :
  (recordsByFile.get(exam.file) || []).some((record) => record.courseKey === courseKey) ||
  (exam.courseRanges || []).some((range) =>
    middleCourseKeysForRange(range).includes(courseKey) ||
    core.normalizeCourseIdentity(range.standardCourse) ===
      core.normalizeCourseIdentity(courseKey),
  );
// #1911 원본 2쪽 10번으로 확인한 2009 교육과정이 학년별 연도 추정보다 우선한다.
const reviewedMiddleCurriculum = new Map([
  ["original/middle/m3/2mid/19_연향중_2학기_중간_중3_수학.js", "2009"],
]);
const expectedCurriculumMatch = (exam, curriculumKey) => {
  if (exam.contentType === "교과서") return curriculumKey === "2022";
  if (math1Editions.has(exam.file) || exam.file === "original/high/h2/1mid/24_순천여고_1학기_중간_고2_확률과통계.js") return curriculumKey === "2015";
  if (reviewedMathUp.has(exam.file)) return curriculumKey === "2015";
  if (reviewedMiddleCurriculum.has(exam.file)) return reviewedMiddleCurriculum.get(exam.file) === curriculumKey;
  if (exam.curriculums?.length) return exam.curriculums.includes(curriculumKey);
  const codes = (exam.courseRanges || []).map((range) =>
    String(range.courseCode || ""),
  );
  const codeCurricula = new Set(
    codes
      .map((code) =>
        code.startsWith("H15") ? "2015" : code.startsWith("H22") ? "2022" : "",
      )
      .filter(Boolean),
  );
  if (codeCurricula.size) return codeCurricula.has(curriculumKey);
  const rolloutYear = { 중1: 2025, 중2: 2026, 중3: 2027 }[
    exam.effectiveBrowseGrade
  ];
  if (!rolloutYear || !/^M[123]$/.test(codes.find((code) => /^M[123]$/.test(code)) || ""))
    return false;
  const sourceYear = Number(exam.year);
  return String(exam.year ?? "").trim() !== "" && Number.isInteger(sourceYear)
    ? curriculumKey === (sourceYear >= rolloutYear ? "2022" : "2015")
    : false;
};

test("actual catalog retains exact course intersections for every available grade", () => {
  for (const grade of grades) {
    const exams = catalog.exams.filter(
      (exam) => exam.effectiveBrowseGrade === grade,
    );
    for (const courseKey of taxonomyCourseKeys(grade)) {
      const expected = exams.filter((exam) => expectedCourseMatch(exam, courseKey));
      const actual = exams.filter((exam) =>
        core.finderMatches(exam, { courseKey }, finderIndex),
      );
      assert.deepEqual(files(actual), files(expected), `${grade} ${courseKey}`);
      for (const curriculumKey of ["2015", "2022"]) {
        assert.deepEqual(
          files(
            exams.filter((exam) =>
              core.finderMatches(
                exam,
                { courseKey, curriculumKey },
                finderIndex,
              ),
            ),
          ),
          files(
            exams.filter((exam) =>
              expectedCourseMatch(exam, courseKey, curriculumKey) && expectedCurriculumMatch(exam, curriculumKey),
            ),
          ),
          `${grade} ${courseKey} + ${curriculumKey}`,
        );
      }
    }
  }
});

test("middle-school rollout assigns metadata-free exams to one curriculum by grade and year", () => {
  const middleExams = catalog.exams.filter((exam) =>
    /^중[123]$/.test(exam.effectiveBrowseGrade),
  );
  assert.ok(middleExams.length > 0);
  const fallbackExams = middleExams.filter((exam) => !exam.curriculums?.length);
  assert.ok(fallbackExams.length > 0);
  for (const exam of middleExams.filter((exam) => exam.curriculums?.length)) {
    for (const curriculumKey of ["2015", "2022"]) {
      assert.equal(
        core.finderMatches(exam, { curriculumKey }, finderIndex),
        exam.curriculums.includes(curriculumKey),
        `${exam.file} explicit curriculum ${curriculumKey}`,
      );
    }
  }
  const rolloutCases = [
    ["중1", 2024, "2015"],
    ["중1", 2025, "2022"],
    ["중2", 2025, "2015"],
    ["중2", 2026, "2022"],
    ["중3", 2026, "2015"],
    ["중3", 2027, "2022"],
  ];
  for (const [grade, year, curriculum] of rolloutCases)
    assert.equal(core.middleCurriculumFromYear(grade, year), curriculum);
  for (const exam of fallbackExams) {
    const expected = reviewedMiddleCurriculum.get(exam.file) || middleCurriculumFromYearForTest(exam);
    if (!expected) continue;
    assert.equal(
      core.finderMatches(exam, { curriculumKey: expected }, finderIndex),
      true,
      `${exam.file} must match ${expected}`,
    );
    for (const curriculumKey of ["2009", "2015", "2022"]) {
      assert.equal(core.finderMatches(exam, { curriculumKey }, finderIndex), curriculumKey === expected,
        exam.file + " curriculum " + curriculumKey);
    }
  }
});

function middleCurriculumFromYearForTest(exam) {
  const rolloutYear = { 중1: 2025, 중2: 2026, 중3: 2027 }[
    exam.effectiveBrowseGrade
  ];
  if (
    !rolloutYear ||
    String(exam.year ?? "").trim() === "" ||
    !Number.isInteger(Number(exam.year))
  )
    return "";
  return Number(exam.year) >= rolloutYear ? "2022" : "2015";
}

test("actual M1-2 catalog rows split between 2015 and 2022 without overlap", () => {
  const middle1 = catalog.exams.filter(
    (exam) => exam.effectiveBrowseGrade === "중1",
  );
  const curriculum2015 = middle1.filter((exam) =>
    core.finderMatches(
      exam,
      { courseKey: "M1-2", curriculumKey: "2015" },
      finderIndex,
    ),
  );
  const curriculum2022 = middle1.filter((exam) =>
    core.finderMatches(
      exam,
      { courseKey: "M1-2", curriculumKey: "2022" },
      finderIndex,
    ),
  );
  assert.ok(curriculum2015.some((exam) => Number(exam.year) <= 2024));
  assert.ok(curriculum2022.some((exam) => Number(exam.year) >= 2025));
  assert.ok(curriculum2015.every((exam) => Number(exam.year) <= 2024));
  assert.ok(curriculum2022.every((exam) => Number(exam.year) >= 2025));
  assert.equal(
    new Set(files(curriculum2015).filter((file) => files(curriculum2022).includes(file))).size,
    0,
  );
});

test("direct middle-school curriculum metadata overrides rollout fallback", () => {
  const exam = {
    file: "middle-direct-metadata.js",
    effectiveBrowseGrade: "중1",
    year: 2025,
    curriculums: ["2015"],
    courseRanges: [
      {
        courseCode: "M1",
        rangeStartUnitKey: "M1-05",
        rangeEndUnitKey: "M1-08",
      },
    ],
  };
  const index = core.buildFinderIndex({
    taxonomy: [
      { curriculumKey: "2015", courseKey: "M1-2" },
      { curriculumKey: "2022", courseKey: "M1-2" },
    ],
    exams: [exam],
    records: [],
  });
  assert.equal(core.finderMatches(exam, { curriculumKey: "2015" }, index), true);
  assert.equal(core.finderMatches(exam, { curriculumKey: "2022" }, index), false);
});

test("middle-school year rollout replaces derived curriculum while explicit Meta ranges remain authoritative", () => {
  const taxonomy = [
    { curriculumKey: "2015", courseKey: "M1-2" },
    { curriculumKey: "2022", courseKey: "M1-2" },
    { curriculumKey: "2015", courseKey: "수학I" },
  ];
  const fallbackExam = {
    file: "middle-derived-record-metadata.js",
    grade: "중1",
    effectiveBrowseGrade: "중1",
    year: 2025,
    curriculums: [],
    courseRanges: [{ courseCode: "M1", rangeStartUnitKey: "M1-05", rangeEndUnitKey: "M1-08" }],
  };
  const explicitMetaExam = {
    ...fallbackExam,
    file: "middle-explicit-meta-range.js",
    courseRanges: [{ courseCode: "H15-M1", standardCourse: "수학I" }],
  };
  const explicitRecordMetaExam = {
    ...fallbackExam,
    file: "middle-explicit-record-meta.js",
  };
  const index = core.buildFinderIndex({
    taxonomy,
    exams: [fallbackExam, explicitMetaExam, explicitRecordMetaExam],
    records: [{ sourceFile: explicitRecordMetaExam.file, curriculumKey: "2015" }],
  });
  assert.equal(core.finderMatches(fallbackExam, { curriculumKey: "2022" }, index), true);
  assert.equal(core.finderMatches(fallbackExam, { curriculumKey: "2015" }, index), false);
  assert.equal(core.finderMatches(explicitMetaExam, { curriculumKey: "2015" }, index), true);
  assert.equal(core.finderMatches(explicitMetaExam, { curriculumKey: "2022" }, index), false);
  assert.equal(core.finderMatches(explicitRecordMetaExam, { curriculumKey: "2015" }, index), true);
  assert.equal(core.finderMatches(explicitRecordMetaExam, { curriculumKey: "2022" }, index), false);
});

test("middle-school catalog range keys normalize to canonical semester course identities", () => {
  const taxonomy = [
    { curriculumKey: "2015", courseKey: "M1-1" },
    { curriculumKey: "2015", courseKey: "M1-2" },
    { curriculumKey: "2022", courseKey: "M1-1" },
    { curriculumKey: "2022", courseKey: "M1-2" },
  ];
  const exams = [
    {
      file: "middle-first.js",
      courseRanges: [
        {
          courseCode: "M1",
          standardCourse: "중1 수학",
          rangeStartUnitKey: "M1-03",
          rangeEndUnitKey: "M1-04",
        },
      ],
      curriculums: [],
    },
    {
      file: "middle-second.js",
      courseRanges: [
        {
          courseCode: "M1",
          standardCourse: "중1 · 2학기",
          rangeStartUnitKey: "M1-05",
          rangeEndUnitKey: "M1-08",
        },
      ],
      curriculums: [],
    },
  ];
  const index = core.buildFinderIndex({ taxonomy, exams, records: [] });
  assert.equal(
    core.finderMatches(exams[0], { courseKey: "M1-1" }, index),
    true,
  );
  assert.equal(
    core.finderMatches(exams[0], { courseKey: "M1-2" }, index),
    false,
  );
  assert.equal(
    core.finderMatches(exams[1], { courseKey: "M1-2" }, index),
    true,
  );
  assert.equal(
    core.finderMatches(exams[1], { curriculumKey: "2015" }, index),
    false,
  );
  assert.equal(
    core.finderMatches(exams[1], { curriculumKey: "2022" }, index),
    false,
  );
});

test("high-school H15/H22 course codes provide curriculum identity when exam metadata is absent", () => {
  const taxonomy = [
    { curriculumKey: "2015", courseKey: "수학I" },
    { curriculumKey: "2022", courseKey: "대수" },
  ];
  const exams = [
    {
      file: "high-old.js",
      courseRanges: [
        { courseCode: "H15-M1", standardCourse: "수학I" },
      ],
      curriculums: [],
    },
    {
      file: "high-new.js",
      courseRanges: [{ courseCode: "H22-A", standardCourse: "대수" }],
      curriculums: [],
    },
  ];
  const index = core.buildFinderIndex({ taxonomy, exams, records: [] });
  assert.equal(
    core.finderMatches(exams[0], { courseKey: "수학I", curriculumKey: "2015" }, index),
    true,
  );
  assert.equal(
    core.finderMatches(exams[0], { curriculumKey: "2022" }, index),
    false,
  );
  assert.equal(
    core.finderMatches(exams[1], { courseKey: "대수", curriculumKey: "2022" }, index),
    true,
  );
  assert.equal(
    core.finderMatches(exams[1], { curriculumKey: "2015" }, index),
    false,
  );
});

test("grade/curriculum changes keep compatible courseKey and clear incompatible stale state", () => {
  assert.deepEqual(
    core.reconcileFinderFilters(
      { grade: "중3", curriculumKey: "2015", courseKey: "M3-2" },
      catalog.taxonomy,
    ),
    { grade: "중3", curriculumKey: "2015", courseKey: "M3-2", semanticSubject: "", family: "" },
  );
  assert.equal(
    core.reconcileFinderFilters(
      { grade: "중1", curriculumKey: "2015", courseKey: "M3-2" },
      catalog.taxonomy,
    ).courseKey,
    "",
  );
  assert.equal(
    core.reconcileFinderFilters(
      { grade: "고1", curriculumKey: "2022", courseKey: "수학(상)" },
      catalog.taxonomy,
    ).courseKey,
    "",
  );
  assert.equal(
    core.reconcileFinderFilters(
      { grade: "중1", curriculumKey: "2022", courseKey: "M1-2" },
      catalog.taxonomy,
    ).courseKey,
    "M1-2",
  );
});

test("stale URL filter state is reconciled after parsing", () => {
  const staleUrl = new URL(
    "https://example.test/archive/workspace.html?view=find&grade=%EC%A4%911&courseKey=M3-2",
  );
  const parsed = Object.fromEntries(
    ["grade", "curriculumKey", "courseKey"].flatMap((key) =>
      staleUrl.searchParams.has(key)
        ? [[key, staleUrl.searchParams.get(key)]]
        : [],
    ),
  );
  assert.deepEqual(
    core.reconcileFinderFilters(parsed, catalog.taxonomy),
    { grade: "중1", courseKey: "", semanticSubject: "", family: "" },
  );
});

test("workspace readUrl and popstate paths reconcile parsed Finder state", () => {
  const workspace = readWorkspace();
  assert.match(
    workspace,
    /Object\.assign\(state\.find,\s*reconcileFinderFilters\(state\.find\)\)/s,
  );
  assert.match(
    workspace,
    /function reconcileFinderFilters\(filters\)\s*\{\s*if \(!finderUnified\(\)\) return C\.reconcileFinderFilters\(filters, state\.catalog\.taxonomy\);/,
  );
  assert.match(workspace, /function replaceFinderUrlState\(\)\s*\{[\s\S]*?history\.replaceState\(history\.state \|\| \{\}, "", routeUrl\(\)\)/);
  assert.match(workspace, /url\.searchParams\.set\("page", String\(state\.page\)\)/);
  assert.match(workspace, /function restoreCurrentHistoryScroll\(\)/);
  assert.match(workspace, /window\.addEventListener\("popstate"/);
  assert.match(workspace, /window\.addEventListener\("popstate"/);
});
test("high1 Finder exam matching is record-level across both approved native 2015 subjects", () => {
  const exam = {
    file: "original/high/h1/mixed.js",
    sourceGrade: "고1",
    effectiveBrowseGrade: "고1",
    curriculums: ["2015"],
    courseRanges: [{ courseCode: "H15-SA", standardCourse: "수학(상)" }],
  };
  const records = [
    {
      sourceFile: exam.file,
      sourceGrade: "고1",
      effectiveBrowseGrade: "고1",
      curriculumKey: "2015",
      courseKey: "수학(상)",
    },
    {
      sourceFile: exam.file,
      sourceGrade: "고1",
      effectiveBrowseGrade: "고1",
      curriculumKey: "2015",
      courseKey: "수학(하)",
    },
  ];
  const before = JSON.stringify(exam);
  const index = core.buildFinderIndex({ taxonomy: [], exams: [exam], records, projectionPolicy });
  assert.equal(core.finderMatches(exam, { semanticSubject: "H1_2015_MATH_UP" }, index), true);
  assert.equal(core.finderMatches(exam, { semanticSubject: "H1_2015_MATH_DOWN" }, index), true);
  assert.equal(
    core.finderMatches(
      exam,
      { semanticSubject: "H1_2015_MATH_UP", curriculumKey: "2015" },
      index,
    ),
    true,
  );
  assert.equal(
    core.finderMatches(
      exam,
      { semanticSubject: "H1_2015_MATH_UP", curriculumKey: "2022" },
      index,
    ),
    false,
  );
  assert.equal(JSON.stringify(exam), before, "source provenance object must not be rewritten");
});

test("high1 subject plus curriculum uses the same record and native course identity", () => {
  const exam = {
    file: "original/high/h1/cross-curriculum.js",
    sourceGrade: "고1",
    effectiveBrowseGrade: "고1",
    curriculums: ["2015", "2022"],
    courseRanges: [],
  };
  const index = core.buildFinderIndex({
    taxonomy: [],
    exams: [exam],
    projectionPolicy,
    records: [
      {
        sourceFile: exam.file,
        sourceGrade: "고1",
        effectiveBrowseGrade: "고1",
        curriculumKey: "2015",
        courseKey: "수학(하)",
      },
      {
        sourceFile: exam.file,
        sourceGrade: "고1",
        effectiveBrowseGrade: "고1",
        curriculumKey: "2022",
        courseKey: "공통수학2",
      },
    ],
  });
  assert.equal(core.finderMatches(exam, { semanticSubject: "H1_2015_MATH_DOWN" }, index), true);
  assert.equal(core.finderMatches(exam, { semanticSubject: "COMMON_MATH_2" }, index), true);
  assert.equal(
    core.finderMatches(
      exam,
      { semanticSubject: "H1_2015_MATH_DOWN", curriculumKey: "2015" },
      index,
    ),
    true,
  );
  assert.equal(
    core.finderMatches(exam, { semanticSubject: "H1_2015_MATH_DOWN", curriculumKey: "2022" }, index),
    false,
  );
  assert.equal(
    core.finderMatches(exam, { semanticSubject: "COMMON_MATH_2", curriculumKey: "2022" }, index),
    true,
  );
  assert.equal(
    core.finderMatches(exam, { semanticSubject: "COMMON_MATH_2", curriculumKey: "2015" }, index),
    false,
  );
});

test("legacy URL state clears hidden middle/high1 family and migrates only safe subject identities", () => {
  assert.equal(
    core.reconcileFinderFilters({ grade: "중1", family: "COMMON_1", courseKey: "M1-1" }, [
      { curriculumKey: "2022", courseKey: "M1-1" },
    ]).family,
    "",
  );
  const oldFamily = core.reconcileFinderFilters({ grade: "고1", family: "COMMON_1" }, []);
  assert.equal(oldFamily.family, "");
  assert.equal(oldFamily.semanticSubject || "", "");

  const safe = core.reconcileFinderFilters({ grade: "고1", courseKey: "공통수학1" }, []);
  assert.equal(safe.courseKey, "");
  assert.equal(safe.semanticSubject, "COMMON_MATH_1");

  const unsafeUpper = core.reconcileFinderFilters({ grade: "고1", courseKey: "수학(상)" }, []);
  const unsafeLower = core.reconcileFinderFilters({ grade: "고1", courseKey: "수학(하)" }, []);
  assert.equal(unsafeUpper.courseKey, "");
  assert.equal(unsafeUpper.semanticSubject || "", "");
  assert.equal(unsafeLower.courseKey, "");
  assert.equal(unsafeLower.semanticSubject || "", "");

  const high2 = core.reconcileFinderFilters({ grade: "고2", family: "ALGEBRA" }, []);
  assert.equal(high2.semanticSubject, "ALGEBRA");
  assert.equal(high2.family, "");
});
