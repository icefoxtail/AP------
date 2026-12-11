(function (root, factory) {
  const api = factory(
    typeof module === "object" && module.exports
      ? require("./mixer-selector.js")
      : root.ArchiveMixerSelector,
    typeof module === "object" && module.exports
      ? require("./archive2-canonical.js")
      : root.Archive2Canonical,
  );
  if (typeof module === "object" && module.exports) module.exports = api;
  else root.Archive2Core = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function (selector, canonical) {
  "use strict";
  const VERSION = "archive2-v1";
  const TAXONOMY_VERSION = "rpm-primary-v1.0";
  const UID = /^qid_v1_[a-f0-9]{64}$/;
  const PATH_FIELDS = ["curriculumKey", "courseKey", "L1", "L2", "L3", "L4"];
  const OPTIONAL_METADATA_FIELDS = Object.freeze([
    "L3", "L4", "secondaryConceptKeys", "problemTypeKey", "templateKey", "crossConceptKeys",
    "conditionKeys", "integrationPattern", "foundationTaxonomy", "foundationTaxonomyStatus",
    "difficultyBucket", "difficultyConfidence", "difficultyBoundaryFlag", "legacyLevelCompatibility",
    "tagConfidence", "tagStatus", "reviewStatus", "metadataRevision", "defaultSelectable",
  ]);
  const META_FIELDS = [
    ...PATH_FIELDS,
    "secondaryConceptKeys",
    "problemTypeKey",
    "templateKey",
    "crossConceptKeys",
    "conditionKeys",
    "integrationPattern",
    "foundationTaxonomyStatus",
    "rpmPathStatus",
    "metaFoundationHoldReason",
    "metaFoundationPackVersion",
    "curriculumApplicability",
    "defaultSelectable",
    "difficultyBucket",
    "difficultyConfidence",
    "difficultyBoundaryFlag",
    "legacyLevelCompatibility",
    "tagConfidence",
    "tagStatus",
    "reviewStatus",
    "sourceQualityDisposition",
    "sourceIssueHold",
    "sourceDefectCandidate",
    "basicSemanticDisposition",
    "semanticDisposition",
    "metadataRevision",
  ];
  const text = (value) => String(value ?? "").trim();
  const pathKey = (record, depth = 6) =>
    JSON.stringify(PATH_FIELDS.slice(0, depth).map((k) => text(record[k])));
  function basicScopeParent(record, links = [], authority = null) {
    if (!authority || !canonical?.validateBasicAssignment) return null;
    const result = canonical.validateBasicAssignment(record, authority);
    return result.ok ? result.parent : null;
  }
  const advancedAuthority = (record) =>
    record.metaFoundationPackVersion && record.problemTypeKey && record.templateKey
      ? "mf" : "rpm";
  const advancedFilterValue = (record, level) => {
    const authority = advancedAuthority(record);
    const key = authority === "mf"
      ? record[level === 3 ? "problemTypeKey" : "templateKey"]
      : record[level === 3 ? "L3" : "L4"];
    return key ? `${authority}:${key}` : "";
  };
  const normalizeFile = (value) =>
    text(value)
      .normalize("NFC")
      .replace(/\\/g, "/")
      .replace(/[?#].*$/, "")
      .replace(/^\/?(?:archive\/)?exams\//, "")
      .replace(/^\/+/, "");
  const normalizeSearch = (value) =>
    text(value)
      .normalize("NFC")
      .toLowerCase()
      .replace(/고등학교/g, "고")
      .replace(/중학교/g, "중")
      .replace(/확통/g, "확률과통계")
      .replace(/(\d)학기\s*기말/g, "$1기말")
      .replace(/(\d)학기\s*중간/g, "$1중간")
      .replace(/\s+/g, "");
  const gradeRank = (grade) =>
    ({ 중1: 1, 중2: 2, 중3: 3, 고1: 4, 고2: 5, 고3: 6 })[grade] || 0;
  const normalizeCourseIdentity = (value) =>
    text(value)
      .normalize("NFC")
      .replace(/Ⅰ/g, "I")
      .replace(/Ⅱ/g, "II")
      .replace(/\s+/g, "");
  const commonMathCourseKey = (value) => {
    const identity = normalizeCourseIdentity(value);
    if (identity === "공통수학1" || identity === "공통수학I") return "공통수학1";
    if (identity === "공통수학2" || identity === "공통수학II") return "공통수학2";
    return "";
  };
  function textbookCourseIdentity(value) {
    const key = normalizeCourseIdentity(value);
    if (key === "미적분1") return "미적분I";
    return commonMathCourseKey(key) || key;
  }
  // Reviewed source identity is enough for course discovery, not for approval.
  function registeredTextbookIdentity(record) {
    const source = canonical?.textbookSource?.(record.sourceFile);
    if (!source || source.grade !== record.sourceGrade || source.curriculum !== "2022") return null;
    const course = textbookCourseIdentity(source.questionStandardCourse);
    if (!textbookSubjectForCourse(course)) return null;
    if (hasText(record.curriculumKey) && record.curriculumKey !== source.curriculum) return null;
    if (hasText(record.courseKey) && textbookCourseIdentity(record.courseKey) !== course) return null;
    return source;
  }
  // Verified edition identity is independent of question metadata approval.
  // These editions' H15-SA course ranges and source records agree. Do not infer
  // other school editions, patch RPM paths, or mark provisional metadata ready.
  const REVIEWED_HISTORICAL_EXAMS = new Set([
    "original/high/h1/1final/20_금당고_1학기_기말_고1_기출.js",
    "original/high/h1/1final/20_매산고_1학기_기말_고1_기출.js",
  ]);
  const HISTORICAL_MATH_UP = Object.freeze({
    grade: "고1", curriculum: "2015", course: "수학(상)", subject: "H1_2015_MATH_UP",
  });
  function historicalQuestionSourceUsable(record) {
    return record.sourceGrade === "고1" && Number(record.year) === 2020 &&
      record.sourceStatus === "VERIFIED" && record.sourceIntegrityStatus === "VERIFIED" &&
      record.identityStatus === "VERIFIED" && record.sourceIssueHold !== true;
  }
  function reviewedHistoricalQuestionIdentity(record) {
    if (!REVIEWED_HISTORICAL_EXAMS.has(normalizeFile(record.sourceFile)) ||
        !historicalQuestionSourceUsable(record) ||
        !/^H15-SA-\d{2}$/.test(text(record.legacyStandardUnitKey)) ||
        normalizeCourseIdentity(record.standardCourse) !== HISTORICAL_MATH_UP.course ||
        (hasText(record.curriculumKey) && record.curriculumKey !== HISTORICAL_MATH_UP.curriculum) ||
        (hasText(record.courseKey) && normalizeCourseIdentity(record.courseKey) !== HISTORICAL_MATH_UP.course))
      return null;
    return HISTORICAL_MATH_UP;
  }
  function reviewedHistoricalExamIdentity(exam, sourceGrades, courseKeys, curriculumKeys) {
    if (!REVIEWED_HISTORICAL_EXAMS.has(normalizeFile(exam.file)) ||
        sourceGrades.size !== 1 || !sourceGrades.has(HISTORICAL_MATH_UP.grade) ||
        Number(exam.year) !== 2020 ||
        [...curriculumKeys].some(key => key !== HISTORICAL_MATH_UP.curriculum) ||
        [...courseKeys].some(key => normalizeCourseIdentity(key) !== HISTORICAL_MATH_UP.course) ||
        exam.courseRanges?.length !== 1) return null;
    const [range] = exam.courseRanges;
    return range.courseCode === "H15-SA" &&
      normalizeCourseIdentity(range.standardCourse) === HISTORICAL_MATH_UP.course
      ? HISTORICAL_MATH_UP : null;
  }
  const HIGH_SEMANTIC_SUBJECTS = Object.freeze([
    Object.freeze({ value: "ALGEBRA", label: "대수", courseKeys: Object.freeze(["대수", "수학I"]) }),
    Object.freeze({ value: "CALCULUS", label: "미적분Ⅰ", courseKeys: Object.freeze(["미적분I", "수학II"]) }),
    Object.freeze({ value: "PROB_STATS", label: "확률과 통계", courseKeys: Object.freeze(["확률과통계"]) }),
    Object.freeze({ value: "CALCULUS_ADVANCED", label: "미적분Ⅱ", courseKeys: Object.freeze(["미적분II", "미적분"]) }),
    Object.freeze({ value: "GEOMETRY", label: "기하", courseKeys: Object.freeze(["기하", "기하와 벡터"]) }),
  ]);
  const isHighSemanticSubjectGrade = (grade) =>
    ["고2", "고3"].includes(text(grade));
  const highSemanticSubjectOptions = () =>
    HIGH_SEMANTIC_SUBJECTS.map(({ value, label }) => ({ value, label }));
  const highSemanticSubjectForCourseKey = (courseKey) => {
    const identity = normalizeCourseIdentity(courseKey);
    return (
      HIGH_SEMANTIC_SUBJECTS.find((subject) =>
        subject.courseKeys.some(
          (key) => normalizeCourseIdentity(key) === identity,
        ),
      )?.value || ""
    );
  };
  const textbookSubjectForCourse = (course) =>
    course === "공통수학1" ? "COMMON_MATH_1" :
    course === "공통수학2" ? "COMMON_MATH_2" :
    highSemanticSubjectForCourseKey(course);
  const highSemanticSubjectCourseKeys = (subjectValue) => {
    const subject = HIGH_SEMANTIC_SUBJECTS.find(
      (item) => item.value === text(subjectValue),
    );
    return new Set(
      (subject?.courseKeys || []).map((key) => normalizeCourseIdentity(key)),
    );
  };
  const HIGH1_SUBJECT_PROJECTIONS = Object.freeze([
    Object.freeze({ value: "COMMON_MATH_1", label: "공통수학1" }),
    Object.freeze({ value: "COMMON_MATH_2", label: "공통수학2" }),
    Object.freeze({ value: "H1_2015_MATH_UP", label: "수학(상)" }),
    Object.freeze({ value: "H1_2015_MATH_DOWN", label: "수학(하)" }),
  ]);
  const hasSubjectProjection = (grade) =>
    ["고1", "고2", "고3"].includes(text(grade));
  const subjectProjectionOptions = (grade) => {
    if (text(grade) === "고1")
      return HIGH1_SUBJECT_PROJECTIONS.map(({ value, label }) => ({ value, label }));
    if (isHighSemanticSubjectGrade(grade)) return highSemanticSubjectOptions();
    return [];
  };
  // resolveSubjectProjection is a pure function of the policy and five record
  // fields, but compose evaluates it for every catalog record several times
  // per render (~25k records, multi-second for 고2/고3). Memoize per policy
  // object by the exact resolver inputs. The cache is dropped when the policy
  // arrays the resolver reads are replaced or resized, and resolver outputs are
  // never altered.
  const subjectProjectionCaches = new WeakMap();
  function subjectProjectionCacheFor(policy) {
    if (!policy || typeof policy !== "object") return null;
    const arrays = [
      policy.gradeCourseAllowlist,
      policy.allowedGradeCourses,
      policy.high1CompatibilityProjections,
      policy.high23SharedSubjects,
    ];
    const signature = [policy.canonicalMasterSha256, canonical, ...arrays,
      ...arrays.map((rows) => (Array.isArray(rows) ? rows.length : -1))];
    let entry = subjectProjectionCaches.get(policy);
    if (entry && entry.signature.length === signature.length &&
        entry.signature.every((value, index) => value === signature[index]))
      return entry.values;
    entry = { signature, values: new Map() };
    subjectProjectionCaches.set(policy, entry);
    return entry.values;
  }
  function resolveSubjectProjectionCached(record, policy) {
    const resolve = canonical?.resolveSubjectProjection;
    if (!resolve) return "";
    const cache = subjectProjectionCacheFor(policy);
    if (!cache) return resolve(record, policy) || "";
    const key = `${record.sourceGrade ?? ""}\u0000${record.curriculumKey ?? ""}\u0000${
      record.courseKey ?? ""}\u0000${record.standardUnitKey ?? ""}\u0000${
      record.legacyStandardUnitKey ?? ""}`;
    let value = cache.get(key);
    if (value === undefined) {
      value = resolve(record, policy) || "";
      cache.set(key, value);
    }
    return value;
  }
  function subjectProjectionForRecord(record = {}, grade = "", projectionPolicy = null) {
    const sourceGrade = text(record.sourceGrade);
    if (!sourceGrade || (grade && text(grade) !== sourceGrade)) return "";
    const projection = resolveSubjectProjectionCached(
      record,
      projectionPolicy || record.projectionPolicy || null,
    );
    if (projection) return projection;
    const historical = reviewedHistoricalQuestionIdentity(record);
    if (historical) return historical.subject;
    const course = textbookCourseIdentity(registeredTextbookIdentity(record)?.questionStandardCourse);
    return textbookSubjectForCourse(course);
  }
  function browseGradeMatchesRecord(record = {}, grade = "", projectionPolicy = null) {
    const sourceGrade = text(record.sourceGrade),
      browseGrade = text(grade);
    if (!browseGrade || sourceGrade === browseGrade) return true;
    return isHighSemanticSubjectGrade(sourceGrade) &&
      isHighSemanticSubjectGrade(browseGrade) &&
      Boolean(subjectProjectionForRecord(record, "", projectionPolicy));
  }
  function subjectProjectionLabel(filters = {}) {
    const grade = text(filters.grade);
    if (!hasSubjectProjection(grade)) return text(filters.courseKey);
    if (!filters.semanticSubject) return "";
    return (
      subjectProjectionOptions(grade).find(
        (item) => item.value === text(filters.semanticSubject),
      )?.label || ""
    );
  }
  function subjectProjectionMatches(record, filters = {}, projectionPolicy = null) {
    if (!filters.semanticSubject) return true;
    if (!hasSubjectProjection(filters.grade)) return false;
    const grade = isHighSemanticSubjectGrade(filters.grade) &&
      isHighSemanticSubjectGrade(record.sourceGrade) ? "" : filters.grade;
    return (
      subjectProjectionForRecord(record, grade, projectionPolicy) ===
      text(filters.semanticSubject)
    );
  }
  const finderCourseGrades = Object.freeze({
    공통수학1: "고1",
    공통수학2: "고1",
    "수학(상)": "고1",
    "수학(하)": "고1",
    대수: "고2",
    수학I: "고2",
    "확률과통계": "고2",
    미적분: "고3",
    미적분I: "고3",
    미적분II: "고3",
    수학II: "고3",
    기하: "고3",
    "기하와 벡터": "고3",
  });
  const finderCourseGrade = (courseKey, curriculumKey = "") => {
    const middle = text(courseKey).match(/^M([123])-[12]$/);
    if (middle) return `중${middle[1]}`;
    if (
      text(curriculumKey) === "2015" &&
      normalizeCourseIdentity(courseKey) === "수학II"
    )
      return "고2";
    return finderCourseGrades[courseKey] || "";
  };
  const middleCourseRange = (range) => {
    const startKey = text(range?.rangeStartUnitKey),
      endKey = text(range?.rangeEndUnitKey),
      unitKeys = [startKey, endKey].filter(Boolean),
      base = text(range?.courseCode).match(/^M([123])$/)?.[0] ||
        unitKeys.map((key) => key.match(/^(M[123])-\d{1,2}$/)?.[1]).find(Boolean),
      numbers = unitKeys
        .map((key) => key.match(new RegExp(`^${base || "M[123]"}-(\\d{1,2})$`))?.[1])
        .filter(Boolean)
        .map(Number);
    if (!base || !numbers.length) return [];
    const first = Math.min(...numbers), last = Math.max(...numbers);
    return [1, 2]
      .filter((semester) => {
        const start = semester === 1 ? 1 : 5,
          end = semester === 1 ? 4 : 8;
        return first <= end && last >= start;
      })
      .map((semester) => `${base}-${semester}`);
  };
  const middleCurriculumRolloutYear = Object.freeze({
    중1: 2025,
    중2: 2026,
    중3: 2027,
  });
  function middleCurriculumFromYear(grade, year) {
    const rolloutYear = middleCurriculumRolloutYear[text(grade)],
      sourceYearValue = Number(year);
    if (
      !rolloutYear ||
      !Number.isInteger(sourceYearValue) ||
      sourceYearValue < 1900 ||
      sourceYearValue > 2100
    )
      return "";
    return sourceYearValue >= rolloutYear ? "2022" : "2015";
  }
  function finderCourseKeys(taxonomy, filters = {}) {
    return new Set(
      (taxonomy || [])
        .filter(
          (row) =>
            (!filters.grade || finderCourseGrade(row.courseKey, row.curriculumKey) === filters.grade) &&
            (!filters.curriculumKey || row.curriculumKey === filters.curriculumKey),
        )
        .map((row) => row.courseKey)
        .filter(Boolean),
    );
  }
  function reconcileFinderFilters(filters = {}, taxonomy = []) {
    const next = { ...filters },
      grade = text(next.grade);
    if (isHighSemanticSubjectGrade(grade)) {
      if (
        !next.semanticSubject &&
        HIGH_SEMANTIC_SUBJECTS.some(
          (subject) => subject.value === next.family,
        )
      )
        next.semanticSubject = next.family;
      if (!next.semanticSubject && next.courseKey)
        next.semanticSubject = highSemanticSubjectForCourseKey(next.courseKey);
      if (
        next.semanticSubject &&
        !HIGH_SEMANTIC_SUBJECTS.some(
          (subject) => subject.value === next.semanticSubject,
        )
      )
        next.semanticSubject = "";
      if (next.semanticSubject) next.courseKey = "";
      next.family = "";
    } else if (grade === "고1") {
      if (!next.semanticSubject && next.courseKey) {
        const courseIdentity = normalizeCourseIdentity(next.courseKey);
        if (courseIdentity === normalizeCourseIdentity("공통수학1"))
          next.semanticSubject = "COMMON_MATH_1";
        else if (courseIdentity === normalizeCourseIdentity("공통수학2"))
          next.semanticSubject = "COMMON_MATH_2";
      }
      if (
        next.semanticSubject &&
        !HIGH1_SUBJECT_PROJECTIONS.some(
          (subject) => subject.value === next.semanticSubject,
        )
      )
        next.semanticSubject = "";
      next.family = "";
      if (next.semanticSubject) next.courseKey = "";
      else if (next.courseKey) {
        const identity = normalizeCourseIdentity(next.courseKey);
        if (
          identity === normalizeCourseIdentity("수학(상)") ||
          identity === normalizeCourseIdentity("수학(하)") ||
          !finderCourseKeys(taxonomy, next).has(next.courseKey)
        )
          next.courseKey = "";
      }
    } else {
      next.semanticSubject = "";
      if (/^중[123]$/.test(grade)) next.family = "";
      if (next.courseKey && !finderCourseKeys(taxonomy, next).has(next.courseKey))
        next.courseKey = "";
    }
    return next;
  }
  function finderCourseCodeCurriculum(courseCode) {
    const match = text(courseCode).match(/^H(15|22)(?:-|$)/);
    return match ? `20${match[1]}` : "";
  }
  function buildFinderIndex(catalog = {}) {
    const taxonomy = Array.isArray(catalog.taxonomy) ? catalog.taxonomy : [],
      canonicalByIdentity = new Map(),
      curriculaByCourse = new Map(),
      recordsByFile = new Map();
    for (const row of taxonomy) {
      const key = text(row.courseKey),
        identity = normalizeCourseIdentity(key);
      if (!key) continue;
      if (!canonicalByIdentity.has(identity))
        canonicalByIdentity.set(identity, new Set());
      canonicalByIdentity.get(identity).add(key);
      if (!curriculaByCourse.has(key)) curriculaByCourse.set(key, new Set());
      if (row.curriculumKey)
        curriculaByCourse.get(key).add(row.curriculumKey);
    }
    for (const record of catalog.records || []) {
      const file = normalizeFile(record.sourceFile);
      if (!recordsByFile.has(file)) recordsByFile.set(file, []);
      recordsByFile.get(file).push(record);
    }
    const byFile = new Map();
    for (const exam of catalog.exams || []) {
      let hasExplicitRecordCurriculum = false;
      const file = normalizeFile(exam.file),
        courseKeys = new Set(),
        curriculumKeys = new Set(exam.curriculums || []),
        sourceGrades = new Set(),
        subjectProjections = new Set(),
        subjectCurriculumPairs = new Set();
      for (const record of recordsByFile.get(file) || []) {
        if (text(record.sourceGrade)) sourceGrades.add(text(record.sourceGrade));
        const historical = reviewedHistoricalQuestionIdentity(record);
        if (record.courseKey) courseKeys.add(record.courseKey);
        if (record.curriculumKey) {
          curriculumKeys.add(record.curriculumKey);
          hasExplicitRecordCurriculum = true;
        }
        const subjectProjection = subjectProjectionForRecord(record, "", catalog.projectionPolicy);
        if (subjectProjection) {
          subjectProjections.add(subjectProjection);
          const subjectCurriculum = record.curriculumKey || historical?.curriculum;
          if (subjectCurriculum)
            subjectCurriculumPairs.add(
              `${subjectProjection}|${subjectCurriculum}`,
            );
        }
      }
      let hasExplicitMiddleCurriculumRange = false;
      for (const range of exam.courseRanges || []) {
        if (/^H(?:15|22)(?:-|$)/.test(text(range.courseCode)))
          hasExplicitMiddleCurriculumRange = true;
        const middleKeys = middleCourseRange(range).filter((key) =>
          curriculaByCourse.has(key),
        );
        if (middleKeys.length) {
          middleKeys.forEach((key) => courseKeys.add(key));
          continue;
        }
        // The current catalog has no canonical courseKey on courseRanges for
        // high-school rows. Resolve the range's display label to the matching
        // taxonomy identity here; Finder filters compare that identity set,
        // never the display label directly.
        const identity = normalizeCourseIdentity(range.standardCourse),
          candidates = canonicalByIdentity.get(identity) || [];
        for (const key of candidates) courseKeys.add(key);
        const curriculum = finderCourseCodeCurriculum(range.courseCode);
        if (curriculum && candidates.size && !exam.curriculums?.length)
          curriculumKeys.add(curriculum);
      }
      const middleGrade = text(exam.effectiveBrowseGrade || exam.grade);
      if (
        !exam.curriculums?.length &&
        !hasExplicitRecordCurriculum &&
        !hasExplicitMiddleCurriculumRange &&
        /^중[123]$/.test(middleGrade)
      ) {
        const curriculum = middleCurriculumFromYear(
          middleGrade,
          exam.year,
        );
        if (curriculum) {
          curriculumKeys.clear();
          curriculumKeys.add(curriculum);
        }
      }
      if (!sourceGrades.size) {
        const registeredGrade = text(exam.sourceGrade || exam.grade);
        if (registeredGrade) sourceGrades.add(registeredGrade);
      }
      const historicalExam = reviewedHistoricalExamIdentity(exam, sourceGrades, courseKeys, curriculumKeys);
      if (historicalExam) {
        courseKeys.add(historicalExam.course);
        curriculumKeys.add(historicalExam.curriculum);
        subjectProjections.add(historicalExam.subject);
        subjectCurriculumPairs.add(`${historicalExam.subject}|${historicalExam.curriculum}`);
      }
      byFile.set(file, {
        courseKeys,
        curriculumKeys,
        sourceGrades,
        subjectProjections,
        subjectCurriculumPairs,
      });
    }
    return byFile;
  }
  function finderTextbookIdentity(exam, identity) {
    if (!identity || identity.sourceGrades?.size !== 1) return null;
    const textbook = canonical?.textbookSource?.(exam?.file);
    if (!textbook || !identity.sourceGrades.has(textbook.grade)) return null;
    // Apply reviewed source facts only to missing Finder identity. A conflicting
    // existing curriculum/subject must not silently gain another membership.
    if (identity.curriculumKeys?.size && !identity.curriculumKeys.has(textbook.curriculum)) return null;
    return textbook;
  }
  // Original-exam Finder only. These reviewed pre-2025 고1 editions have
  // unapproved H22-C display ranges, not original 2022 course authority.
  // Education Ministry notice 2022-33 starts that curriculum for 고1 in 2025.
  // Keep Unified topic coverage and question authority independent.
  const FINDER_REVIEWED_ORIGINAL_EXAMS = new Map([
    ["original/high/h1/1mid/23_매산여고_1학기_중간_고1_기출.js", Object.freeze({
      identityTitle: "23_매산여고_1학기_중간_고1_기출",
      school: "매산여고", year: 2023, qCount: 23, rangeEndUnitKey: "H22-C-05",
    })],
    ["original/high/h1/1mid/24_금당고_1학기_중간_고1_기출.js", Object.freeze({
      identityTitle: "24_금당고_1학기_중간_고1_기출",
      school: "금당고", year: 2024, qCount: 19, rangeEndUnitKey: "H22-C-06",
    })],
  ]);
  function finderOriginalExamIdentity(exam, indexed) {
    const reviewed = FINDER_REVIEWED_ORIGINAL_EXAMS.get(normalizeFile(exam?.file));
    if (!indexed || !reviewed ||
        exam.identityTitle !== reviewed.identityTitle ||
        exam.school !== reviewed.school || exam.grade !== "고1" ||
        Number(exam.year) !== reviewed.year ||
        exam.semester !== "1" || exam.examType !== "mid" || exam.contentType !== "기출" ||
        Number(exam.qCount) !== reviewed.qCount ||
        exam.curriculums?.length || exam.courseRanges?.length !== 1 ||
        indexed.sourceGrades.size !== 1 || !indexed.sourceGrades.has("고1") ||
        indexed.courseKeys.size !== 1 || !indexed.courseKeys.has("공통수학1") ||
        indexed.curriculumKeys.size !== 1 || !indexed.curriculumKeys.has("2022") ||
        indexed.subjectProjections.size || indexed.subjectCurriculumPairs.size)
      return indexed;
    const [range] = exam.courseRanges;
    if (range.courseCode !== "H22-C" || normalizeCourseIdentity(range.standardCourse) !== "공통수학1" ||
        range.rangeStartUnitKey !== "H22-C-01" || range.rangeEndUnitKey !== reviewed.rangeEndUnitKey)
      return indexed;
    return {
      ...indexed,
      courseKeys: new Set(["수학(상)"]),
      curriculumKeys: new Set(["2015"]),
      subjectProjections: new Set(["H1_2015_MATH_UP"]),
      subjectCurriculumPairs: new Set(["H1_2015_MATH_UP|2015"]),
    };
  }
  // Finder's legacy subject selector uses a semantic key, even when the
  // reviewed exam range already establishes its exact original course.
  // Restore that key only for the reviewed edition with no existing pair.
  const FINDER_REVIEWED_LEGACY_SEMANTIC_EXAMS = new Map([
    ["original/high/h1/2final/23_매산여고_2학기_기말_고1_기출.js", Object.freeze({
      identityTitle: "23_매산여고_2학기_기말_고1_기출",
      school: "매산여고", year: 2023, qCount: 23,
      semester: "2", examType: "final", curriculum: "2015", course: "수학(하)",
      courseCode: "H15-SB", rangeStartUnitKey: "H15-SB-03", rangeEndUnitKey: "H15-SB-08",
    })],
  ]);
  function finderLegacySemanticIdentity(exam, indexed) {
    const reviewed = FINDER_REVIEWED_LEGACY_SEMANTIC_EXAMS.get(normalizeFile(exam?.file));
    if (!indexed || !reviewed || exam.identityTitle !== reviewed.identityTitle ||
        exam.school !== reviewed.school || Number(exam.year) !== reviewed.year ||
        exam.grade !== "고1" || exam.contentType !== "기출" || Number(exam.qCount) !== reviewed.qCount ||
        exam.semester !== reviewed.semester || exam.examType !== reviewed.examType ||
        exam.gradeConflict || exam.courseRanges?.length !== 1 ||
        normalizeCourseIdentity(exam.primaryStandardCourse) !== reviewed.course ||
        indexed.sourceGrades.size !== 1 || !indexed.sourceGrades.has("고1") ||
        indexed.courseKeys.size !== 1 || !indexed.courseKeys.has(reviewed.course) ||
        indexed.curriculumKeys.size !== 1 || !indexed.curriculumKeys.has(reviewed.curriculum) ||
        indexed.subjectProjections.size || indexed.subjectCurriculumPairs.size)
      return indexed;
    const [range] = exam.courseRanges;
    if (range.courseCode !== reviewed.courseCode || normalizeCourseIdentity(range.standardCourse) !== reviewed.course ||
        range.rangeStartUnitKey !== reviewed.rangeStartUnitKey || range.rangeEndUnitKey !== reviewed.rangeEndUnitKey)
      return indexed;
    const subject = subjectProjectionOptions("고1").find(({ label }) =>
      normalizeCourseIdentity(label) === reviewed.course)?.value;
    if (!subject) return indexed;
    return {
      ...indexed,
      subjectProjections: new Set([subject]),
      subjectCurriculumPairs: new Set([`${subject}|${reviewed.curriculum}`]),
    };
  }
  // Exact source headers, edition years, and ordinary browse only. These
  // reviewed historic Math I originals have no canonical range. Recover the original
  // course identity without filling unit paths, approval, or selectability.
  const REVIEWED_LEGACY_MATH1_EXAMS = new Map([
    ["original/high/h2/1final/19_강남여고_1학기_기말_고2_수학I.js", Object.freeze({"identityTitle": "19_강남여고_1학기_기말_고2_수학I", "school": "강남여고", "year": 2019, "count": 30})],
    ["original/high/h2/1final/20_매산고_1학기_기말_고2_수학I.js", Object.freeze({"identityTitle": "20_매산고_1학기_기말_고2_수학I", "school": "매산고", "year": 2020, "count": 20})],
    ["original/high/h2/1final/21_강남여고_1학기_기말_고2_수학I.js", Object.freeze({"identityTitle": "2021학년도 순천강남여자고등학교 2학년 1학기 기말고사 수학 I", "school": "강남여고", "year": 2021, "count": 30})]
  ]);
  const REVIEWED_LEGACY_MATH1 = Object.freeze({
    grade: "고2", curriculum: "2015", course: "수학I", subject: "ALGEBRA",
  });
  const reviewedLegacyMath1Filter = (filters) =>
    (text(filters.curriculumKey) === "2015" ||
      normalizeCourseIdentity(filters.courseKey) === REVIEWED_LEGACY_MATH1.course) &&
    (!filters.grade || filters.grade === REVIEWED_LEGACY_MATH1.grade) &&
    (!filters.curriculumKey || filters.curriculumKey === REVIEWED_LEGACY_MATH1.curriculum) &&
    (!filters.courseKey || normalizeCourseIdentity(filters.courseKey) === REVIEWED_LEGACY_MATH1.course) &&
    (!filters.semanticSubject || filters.semanticSubject === REVIEWED_LEGACY_MATH1.subject);
  function reviewedLegacyMath1Finder(exam, identity, filters) {
    if (!identity || !reviewedLegacyMath1Filter(filters)) return null;
    const e = REVIEWED_LEGACY_MATH1_EXAMS.get(normalizeFile(exam.file));
    if (!e || exam.identityTitle !== e.identityTitle || exam.school !== e.school ||
        Number(exam.year) !== e.year || exam.grade !== "고2" || exam.sourceGrade !== "고2" ||
        exam.semester !== "1" || exam.examType !== "final" || exam.contentType !== "기출" ||
        Number(exam.qCount) !== e.count || exam.gradeConflict ||
        normalizeCourseIdentity(exam.subject) !== REVIEWED_LEGACY_MATH1.course ||
        !Array.isArray(exam.courseRanges) || exam.courseRanges.length ||
        !Array.isArray(exam.curriculums) || exam.curriculums.length ||
        hasText(exam.rangeStartUnitKey) || hasText(exam.rangeEndUnitKey) ||
        hasText(exam.rangeStartUnit) || hasText(exam.rangeEndUnit) ||
        hasText(exam.primaryStandardCourse) ||
        identity.sourceGrades.size !== 1 || !identity.sourceGrades.has("고2") ||
        identity.courseKeys.size || identity.curriculumKeys.size ||
        identity.subjectProjections.size || identity.subjectCurriculumPairs.size)
      return null;
    return REVIEWED_LEGACY_MATH1;
  }
  const REVIEWED_LEGACY_MATH1_FILES = Object.freeze([
    "original/high/h2/1final/19_강남여고_1학기_기말_고2_수학I.js",
    "original/high/h2/1final/20_매산고_1학기_기말_고2_수학I.js",
    "original/high/h2/1final/21_강남여고_1학기_기말_고2_수학I.js"
  ]);
  const REVIEWED_LEGACY_MATH1_GENERAL_ROWS = new Map([
    ["qid_v1_fdce3636c1cf0d452f4670ef21f86be477dae5085469bebfefc70119d711266c", [0, 1, "e2288d149c0b9b9d4696cd62e699f55a27abb5ffd9e5dd54b101aa28854462f0", "0365dd63e164482e4834b93ac273d4ecfe8e8d3ab71d53c13cfad195eba6ec99"]],
    ["qid_v1_b406fae248808ac90c0a77c71c3d355b5a17fca3082c9a5b784a9fe2cb65a3bb", [0, 2, "d2665b354602d78bb8a3e57db2666a70be835ec9fd2a70183713d45b54b48726", "c7782fe94b7d5204b91b3868f75e7f62e36ec7c21af594a1bcabe0efa88aec48"]],
    ["qid_v1_a8799b9d1004433b0029d6421302ba8d50a5f6d4a823ada6e571b88f9489df23", [0, 3, "540a95217f7b54443f80c6908c5d6407b62cccd91fdd6ed2ecf0b92bf5a9acab", "a4c4d11f861b3041109ee87750ae3e029542508962c9de7f5bb97f5d6248e83c"]],
    ["qid_v1_10581b230f319e3ff884f400c93cef677f04e52a7c2cf10e5975b63803e24b5c", [0, 4, "06aa306d0a64acae2afe39a8afa47167e87346dbf00a9413290b806582f6bf6e", "2a7829a65b8f46951ced1d694fccc37425dc16c9904902723847ee585c3e0f4b"]],
    ["qid_v1_a5e9f72acb2c0ac919476d3862354234f1f030427831601cb915f80df90934a6", [0, 5, "0961f286859706f3927a507a5b0c959e03ccb5f22116d85b4c59ccd77b3042fe", "5ee594aa1c780ddf696eb64456da8512a1edf783d855ea29c5777b8042fd4ee7"]],
    ["qid_v1_15494fd919c6335612123a644748178b1a1e01e5b865ba385fe0f6d3d268e87e", [0, 6, "1400c525cdf1254230911ba1c2b703034ede137e25fa0aae46f4125c77117c09", "b00b79d0e729539107b499b27b8598e8bc740c12b5aec01a3f06436cbb6d791a"]],
    ["qid_v1_ec605f262c4a5f5806aad99c830042baec7f7cd99e9d7d22752325d17eab4d53", [0, 7, "c1f214ce0dad94d1b70f1d6a6d84f37302d8682d22c9da724e63d5f845052130", "8b0265fde5035bdaa3e468bbe30baaa702d98836e89967fdc15c41c9e01335e1"]],
    ["qid_v1_0bfa0cff0d6556906fde291f41df640acb7af97e02623f243105d4d543c32480", [0, 8, "e7781b73d4a72196d50a62ce1d5d1d5678361afc4818dae1d564cbd63234a2f3", "2194366e19c33cde89b6a12ce1dc7ef96c55f15900a5eb182057469f47668b32"]],
    ["qid_v1_cfec0aa6a14a59e84783413f94dab6513b946e79bcde7949e3c662a06b3a94d4", [0, 9, "dff774d2fa1ef844b4731ff152fe938918124b1a21fec53eaa5dc418346cbcfa", "43f7d1eb3ebfda1af42f65478eab1ea0682577aceb7672f99096d62168356838"]],
    ["qid_v1_b28a6239aa0a18b669234f63b38bcdb16e38d31167f56740d0e4fba1976f0443", [0, 10, "b4dfb9465c789c70a9ab1173435beb6fc0c639588663abf373744a27d89c1a04", "ae1002b52080d1e502256a79159ad410205527e644614ccaa619f3308a3e0ced"]],
    ["qid_v1_9132b8e5a4a90653b68582a8acc4fca9b71e8ac4019d105e20b27b57c62c05fa", [0, 11, "8125ae01e960197fb0ce0b15982d6027c122d84de7365e403d2b31a51ea09177", "ebbdd2e65399621133e151f077a65084677728196e52e84a501aa3204fef0603"]],
    ["qid_v1_4db6959bf890e924667bc09df096ba50fa83950974d18e869ce0bbd78ed5ef27", [0, 13, "7ca9ea952a0dbc545d7c494475bc5bc08146aa456d6b55e8c5d1695ec41713ad", "0d32d4b708a968be8e6a8a1ae37fac7f605311f4cd1e92d1fe4a6b5403a5b536"]],
    ["qid_v1_734b0801877658dd84409a838b868a9c011658296f84af64cac1e14baf3be86d", [0, 14, "0886771834ecf6e4452e2e95ca30d11d8e7da4dcb01f0bc43cdc79404d626ce3", "17832a47ffccd4b8d9afc2c48550f03f20d6618d41a40f5bee4049415b1d4c54"]],
    ["qid_v1_4db01cc8889c95ccc1639c735eda422655637df293d7d98600dffbe8d90e0db8", [0, 15, "f0c39ad7d17f10ab530b7fe568ebc9724884f89d7610f625227a2ea9df434ab8", "a8f8eb5cde338e1f81af9d031f8cda031ccdcfac2f889da2669976dac709196e"]],
    ["qid_v1_94862807890353ae6b54a905e17e363159874b1e19acfae93efd2000fc443a76", [0, 16, "83269a577c88b9ed1ee5f16b18988226071f1149aa4b6f6fc501e3ba44d08b89", "88a203bf7fc52d405023b6c8425dfac41c7fad9b7e6438095719a259dce982a1"]],
    ["qid_v1_2944f8b4daff387d60295999412d967f70fca2d1130ae8763ac00e9918f622b8", [0, 17, "92f4f544c9b4512990ef2be4417275309aa69cc4bb46235c7b079bab9506a2d8", "8ff0466efe7cbc081a75f7bb153fd3928d9aaed1673769f2183211a7230329cb"]],
    ["qid_v1_e007bc0aa9ef31862d799e717be7240465857fed9b946fef64ede8dcff2e6e26", [0, 18, "83156ec177e1903359df1f1a569bee5c49528f0cf42ba7182bd95e5628fb9a57", "02b1a430942a5543c9ad0eeb0832ca79cf4a80ab796c1be3063cc39087331f09"]],
    ["qid_v1_39161e007bbb4102fea4e4edb8d943747d7694700924542100794c8e517724b1", [0, 20, "4bfa4778901077cc4ca5838edf7218b24f437e69b2e36c0340879ab727dc22f6", "292f3cbf8f361a8b0cf2768a748d328c96486202c6f228d2125d76a4eee08af6"]],
    ["qid_v1_0451138eaf242d9cd1e43f2ddb0c20776ef77ec323e46b830904b8da3f9aff75", [0, 21, "25a8cba988fd63f9f2e0fb9a8ac7954d3806ebdc6b725f8e640ca4ff72a8faf0", "8333c42195db7118b5cf85dde1a8a66057f3e921ebc2c66e1c99d6169e51fa67"]],
    ["qid_v1_899d3dd51d536426a69fe93b458f97b74c62e95ec3cd3a3080029d9a59d2a8ea", [0, 22, "c931969fd7019e4bec0262ad4fb453af209c2195207fcef2f9101d198e28ab92", "eaefa33b6fdd2c668cf0c23faee4d378a1523f2e8835af7f02e0117d96a837e7"]],
    ["qid_v1_7c9f39bc0f96cb366c51e30b046a141de917fe1eb6528e755ccee728f009baa8", [0, 23, "ac559819b6eb637b63ae2d9c260d57f82f42f92bb3214033d8e0a24cb3f59841", "a01445974b708a3a3b14bf08da04b7eb990495817c59981c48e8dde92c4c13ed"]],
    ["qid_v1_fd736561690776cca75531d42752aa2d6392a11e37fcf685baf8a73c1c1c435a", [0, 24, "da7247713f40c60728090b5f435e437320e1a6ecf9931954cda6f1ab846e58a4", "c96c06d4e5e628dc7ef719afc631e672fe1f6a428e31376252bf5c7a80417543"]],
    ["qid_v1_d96bb2b9b068c291a7cbe2adca7dddf3f93ad8fd5c4a85858630bacc221ac012", [0, 25, "7561c9bb31dd4ca5dcd3214ffeef4a3799b291798fb524635427c10e6e3f1462", "d4b56b7ed9d3b3b497ec23cc9dd3b8308ff1489cfba87178f1d93693f7554867"]],
    ["qid_v1_73a4c1127679316b7cdb48186e3f83cd180e8679a8b32abe3eb2a0d94cf88107", [0, 26, "dae16d68f62ca1454aa36f1466124e05c08ff14afdef57b6ac36c309d20416c5", "080a5b8d665077d161baf9de5043546998d640b37f635db1af7c97655b387870"]],
    ["qid_v1_71092a387229258ee4fd6821f586284d06820439a30186cb2e0db9b4191f3eac", [0, 27, "c061b9d2694a8dc00ca71a3cda6237b8474a76c23dcb1e30508c1670ed514788", "4635ed58cb19e2a0f39072fc96fd1f45956a5b6b668fa0eff7100c914a548e0d"]],
    ["qid_v1_63e6cd212f7507e1e9e682425b69942d1a1b21726eff0091cac89160c0dcf04a", [0, 29, "18f327aa86cef89e82e3963204f6b3156f5cc1fe432d463fb4f65b017afa58d4", "8233ec7287bd617fa487d60c4942b195db6cca4c2e35a61dcf67fe244a717037"]],
    ["qid_v1_be3f00b86c76b018a250ac3643e4a5e14440528e3d2cb308fd7e794401819496", [0, 30, "fe7ad5fbc08833712e6020a61008db3e6a4bc3344470a88cf218a95f42a434f8", "74cece09f8c98e0f1597d04db3b781fc4299e5f6eb5b2ac3a4f7fd18250186c9"]],
    ["qid_v1_a9f5ea74c916f4165da9846e5f2f811eb03f0e7c8e162a26763957a8eb321546", [1, 1, "5751d2d3848d4fbc9e13d1d1a9c8c1c4108ed1a5139f036f7d6161bada933ec5", "1c6f37aa9786cd5ab25008d04ab3f88b95c84c4f9834cb442cfaf7b47e27b75e"]],
    ["qid_v1_a275617cd8b610d7392298e20d0ba7bfc95d1c3ab29b6f9b42d3f2b5337dac52", [1, 2, "c99c57abeed19c30c68ae306c086c0eaab7e93a983e24d3881b72e620f11834a", "dd29576c6aabec2c4b40ed42e4ea4ad2ae8eae3bed8074b453ea6c304895a5ec"]],
    ["qid_v1_06aa42655ff6170e8779145ba022788044dc5fb155977da975fbb3c005343d9e", [1, 3, "b0c3c580d554b2579b551d80062197d00bd886fc66c462ab3544c6121a63d080", "fa5734c5ccb70881665c3f87658c47a8b5c81ac32710143ef0657a18659e3d06"]],
    ["qid_v1_a7679df2046a0a96881703de061caaa8fb4b760498998aa4804d55900d5a6281", [1, 4, "6d7518e5c78cb305f37237640485a84a16d7d5d1d57393aea8ad7b46d72fc707", "76c2af697f035e652b0acb47eb42b1ee618670555f078ca2264b8a64faef8ede"]],
    ["qid_v1_e74de817c2f1ccefb4695e698681bf921ff81eade585961b0550e0e148dea35e", [1, 5, "30753329088dd609336145ed50d77cf8e1bed2bfcca675cb0da2d67325cc9f0a", "93dbd223dd6a94d9b8f58904f8c759f9859f0a836926dbfee9741d9918a8bf91"]],
    ["qid_v1_0ddd927987b2c324cfbb10fa812c42ddf89cfae0d626c7e85b9983519c072f84", [1, 6, "c8deed5eef6d6af139240fe968d6aab60ccb610c0cfa44ce055378d3f7c2ed31", "2d3af34f7f1abb0534415822a920659ec9fc1d0ad0fed19ecdf4d35d492a4cb5"]],
    ["qid_v1_df42f5b20ec33ab598512c27311ddfdbecf31a45f0c322767763daa5270cb532", [1, 7, "7dcfacaeb83f60cc5b84f75ac95b55c2e00798158ffb4eccbc593d2972d9acd2", "054eeb89c83bc0987d34d94e36e2ca66df22ee591d44d2ea97f58ec2737ab083"]],
    ["qid_v1_1e0b0d2e11286bb1539d0ac523681dc63aa11b2e70bf13465ef77b134c858f55", [1, 8, "2b9d3da8fd2b447b3ff538cd4bd818c61ce16fe049aa9457b03b12f4d74ad4a4", "947c83f6897e4e917d2fa7053ea85375e21dfac30842e016fe690f76d1b257b4"]],
    ["qid_v1_bfa6e00567de93cdce00fd5c482e25cc49add9811373789d3f3d2284d8ccfc2a", [1, 9, "7c4ff25b51ff28e051a1139655d8294557ade60083074ea69b540fc66956de45", "b0ab1bb0c3896bb93b9c91470fe1fa9be453de2de101fc8881755f733d989605"]],
    ["qid_v1_2b18f2beaad2b7662ee3aa3f541720f7ec54557d02a6d0eb11c200469698f679", [1, 10, "c484d5d6bd665ebbd738609f78bc182d9e3b7f1da78f3a37c3fe7a864f072ffa", "1cdb5a11f531730ff477f1bde65fc38735a4dcec69e1a2e4b7c5b165e3f9b176"]],
    ["qid_v1_2ff8935d2fe369992a25043d1bab736f7f7c9deb9bdd220eab42c97080c6f34e", [1, 11, "a5d48c9dec2e4bbec1a1041d8ecadb222363e47031ac3b5aa6f14a1563d2a905", "e041cfdb1e0798eca93fe6b05defe691594d31ab7fad5e683b50066228689258"]],
    ["qid_v1_e4ae13989a2574229fa1f1d729112d5882f15b3299e9be37f0253897a68f342f", [1, 12, "6d4cd46011f70de0b296a3f64f3f1e90d1d1a4359215ae797a6d2415dfd16ef4", "dd42c91576b9e852944919fde6ce26931c9dfefe1a0b487e32775159af620f0f"]],
    ["qid_v1_dab1cb312db16b1beed430ec4a59bea0a4f9c2ca72b82bbff1a75e094897a638", [1, 13, "e69520f52bd0a0c775ce372fb0ea13e8ba10620fe1a253e2ee62ddb92d35488a", "c64dc99cc8b4003d1ace06121457f4d2c136bc0b64b438365a0ebb296de78ede"]],
    ["qid_v1_a0a79f552979c4a085e12b5e600a105bbd8e9ff5a955e0858abdcf52d8f9131d", [1, 14, "f595d1684ddbeaf5ca0636883cfefeea3b13ac69e3f68aabaac909736b480cf9", "486af98824ffde993132c7316aff268b2fa9cfef4cd26acab346451ebe984a60"]],
    ["qid_v1_60d4d1a20308f2da1c0073e318306eabacf3dbd79232f56e95a1bb12861e422c", [1, 15, "7c8ae032eeb8db152f8681be44cc333d4a3872a733da87dc8b98ac51486ffb6c", "f2deed048deeac82043106eb511b49126b4ecd7a7ace77eb45559a84507bf871"]],
    ["qid_v1_6fdbbbf9cc32a2475a2b7b8433b41bf0567d2a47990cc6257c562020c8f00f65", [1, 16, "fc19a2695c16cd1df0ff774deecdc51303c00b72c624cfc8d36e0b8a5e3b3c7f", "a770880e30565d52301fe4ff5a076b5ae8869b29eec4223ff86596488a676058"]],
    ["qid_v1_c1e9018cf0a49e2ab0d9206dbae75b12449455ceeb0e972083a7e40d8a7047cc", [1, 17, "53adafa3de68090275fc8a65b57eae11537bdbe08d8eb89e7d3bfd96d5d7e655", "e874a5f8d4870d8e2b60e635a41d68b68b1fbe69281d2d8fcde2d71fc755ca8c"]],
    ["qid_v1_42f2192bc439c57e6b3e1eec3cf3a85112fb4a079077128e57e45c1a11a00588", [1, 18, "c0912c1c9cdaf58d79e8082fca2cb67620d8fea054e5758b60810856e40dc5dd", "47bc225a5f6dc7701d379b3079976fd0adf885181aa6c1bc38208f1b1bc7da31"]],
    ["qid_v1_fa0c518475d67cc657dd157016d12993813d6027dcf862d0a095b70e2be4f472", [1, 19, "96e26d910b026df950d476cc00aca382af92b5de39189b67ae9bad146d37d6e9", "44492fde2e94edcee35d2ec52d39566df50e9bed050e35a783672f39cc2b7fb5"]],
    ["qid_v1_2094aa94bb0244548e17ed0f9aa63339e7a00de72ee8bb1be9454edb2b36ade0", [1, 20, "0c26745fbbae68d85fa040a50c4dc4dab5d889515e5bf66f309af3a6657dabb7", "8068d2ede2dad7f7caa42a0eda66ab466c231295b71785a8a063594fad2755d0"]],
    ["qid_v1_aef776538ac2dc0cb208577974fdf8f8064e5d9c94320cde167474b9d0e4322c", [2, 1, "99d5378708b49f99049653e6ffd6dcdedc80fd1c2fcb98afc83accc7b43dc0a2", "86beabf17ea86fc40e936d54a8ce9fa1fcb5b5a715d1fa4a9574cef160da5c89"]],
    ["qid_v1_ec13539e85133941b489ba617e42cee91131d767f17b74d409183f75e372005e", [2, 3, "ab294bb7b4101f589b9f78168803b3c3143ef516c4313f10d67bb7618619e628", "ae181599d547bde63b3f628d85fed61ca53d79779517b73a21367c521e796a03"]],
    ["qid_v1_824935404696e526369e41f42854c16ccf7fe7b744b82489941a5d3d41675f91", [2, 4, "a2e12c320261ac88cf6d117d7d062dcc7575c8e9795a9c5448718a819c9e9ed2", "49c1f5badd7228970a0d50bfd28a0eef7fd3b7a58eb1761c8d3f47209b80ec6a"]],
    ["qid_v1_3303f5ab2c98233f06de7da21d6ffe7c1dc76d076182c1cfa8cd8df2fc4947c9", [2, 6, "bb8c190edecc01e12e28173144d625f8cf8fe3181c5c5fada4178ad845583c68", "cd0f7b9236686d6a8a7aabfbfe0479783c7fc81a7d288e860c0e9a31ecc19fbf"]],
    ["qid_v1_f38a367137b7687d02e6428e19602d004e7b4aa38fbb9a3234f39c14ee581b9a", [2, 7, "430788cefc91bbbed93152c265edba2c2c638de20f20f423664e0fc777f89c3f", "50f43aa6c8973f0bf518f05c1ef8dfcaed72e3d48f863c50f2c37724c83cd6e1"]],
    ["qid_v1_72d926c373bcb52dae73aec62b6b5eb292ab4797c2cefab4b368e14ef65e77fa", [2, 8, "30a16ffc79b424f72ebb655c5e386c4dce0d7ea9e4e766927886d84a5486969b", "cd7babe94cedc4825d9ecbe2edfce167ab6a68215b23b6def5a7cb96a59157ce"]],
    ["qid_v1_2792c5af7ebd97c0ddf9968b3ed27fde62feb71c847c9f193609b0a43d90c2a2", [2, 9, "709fe9a56caa730a9c530bb87bef8e0d37c3072d68b7758b8a0db1980f79f503", "c9145c0253baf9a28bd13136224895505ad3f9b0a533d4110e581cc54a109da8"]],
    ["qid_v1_03dff450f2e9489303723ec53c0dc2f30b5167e55fbe8958418fd5be7f64b4d8", [2, 10, "1b5dd4027753410d7ece9086562aed2d47750b765bde31be74aeb6eec0499411", "8269c7df423da572e78e7fbfbb1522b7bb13d011dc160208f50647c9bc7f5fd6"]],
    ["qid_v1_4994d7806499c7c824ffed4588f7ab5bdcfb0f054e47a7a802e8c6c874f4f749", [2, 11, "e3b981d1769273d66dbc422be5242929dcb8d95b45f7e30e0c1d397f610f63ac", "263ca94c889282efdb714864449e28e765dde5c60d8f52fab840ef341200fb58"]],
    ["qid_v1_e278fe27d750223abf26a26b578fcbbccfe10e80f4418bacd20b508d07be2051", [2, 12, "a100c84fd7027f667f926e7c16f8a49dbb34449a7eb6b99a217ea306fdf3c7ee", "6bfb4ac7ac304a0c4bfc687f2a27b53c31932e4be39cfee34812d20b28e37939"]],
    ["qid_v1_8b844f2193043c64222efb16ca7ab605d3f22e07f76c9f11c078f6a815ab10db", [2, 13, "a4e16bc4bbfb9ec65ab1dfbba21df066e1cc1874252ff8a8dea1daf61c8ef583", "97a22d20890962e1d0de90dd08cf31955847415e3fb707f7a4a0fc26da4ceba8"]],
    ["qid_v1_1103df04eb86b5572e12d1a0bae4a7761d1a6b9fa1ee613e69e7f648b64b4274", [2, 14, "ca31e0f8f709b9dc6ddbc60f29ce9c0b6d574f27f934a0c748db112e868a3156", "7ac9d131fa461d2ed6a213c28431b5e9215635255feac0c9eceb817d8cef05b2"]],
    ["qid_v1_50aa5b9650bb013f1a2d25e394bc0ed286e806914f317f4b48966a48dba8540b", [2, 16, "0380837b9c69a564b2b6aaef55ff65587a9761cc211fafb3ea6e581eca071238", "9354cd37acc87b9f5c67e4643df77e7b0b2364c4c8806e6c8c81801571473358"]],
    ["qid_v1_382cffe1f063a6f00ecbfcfd557680e727954afcc6179c31c916fac73e76de95", [2, 17, "fe5c47f13065941c37830d6ffd51a4d234fd2ef413d3c5684bcdd7a852fe85c3", "938ae055d0545c2281482a8faa5f332d18636f3ab71efb3c479fc5a5f1e08769"]],
    ["qid_v1_2e7060695f13be34fd670b64602bbc80c2e71f451d6ea0b3cc266f375fc24715", [2, 18, "fbaac59b964d05f722c17e7779a9a8acdb1c9c9abefe9c762a1729e1b3411549", "96affdff5bfc909e8b87f88e69c2eaf1e8c0ba5e7e98712331f9ae370f20c62f"]],
    ["qid_v1_f37de08a5510c74893cdd2547d0a3c104626935fa7a94a4eaaf67491bfbfc902", [2, 19, "c845a3a31ac9bdfa7d3b08fd6c168327eff6ac5afb4024fb5508fabd7e2087be", "f3528d50f2053a76c66cd92ba84ebe75cd2daf43d76cd73c0f61ec79f11fc6dc"]],
    ["qid_v1_55046574ff40fd843b2d945464dcdea065953cfc8c8befd8e6dacece12105a02", [2, 20, "5787ce5ddcaf446606160fab481063f73a08013c1c3a0272f529e60078875b60", "e983d213d8da5e70df41318d5fe9eebf46c30c41b1cb99de2f2faa4efad151c7"]],
    ["qid_v1_f5cdf9d9a6c4c0e8ed7754465e335f8f3efaf022496747c7bc448469a20eb898", [2, 22, "4b5ce7ef18fae290bf3e75c7fd04cdae58c2b0213cd1f8c916e7d7086f6746a3", "2329d672d63d7461147b7ae3d309bfe816e8f80b64b2dda681de6acf3f415d1e"]],
    ["qid_v1_873d26025c62971b949b4b825b959a0522c3d69eac6acd66a2cd9a6c464bb982", [2, 23, "2140b28394c8f1053f03696224a0f37c3ebc94c0eed75fc996fb7c43ab24e353", "0bbbeb3cdef63a1a5233c6364278400becad93704e3d613591e8cee5671ccef6"]],
    ["qid_v1_004baedadb007a33671a6eb24abbec5c8e56b9991595f69db3f195aea35a362c", [2, 24, "1e5656ea472812ec26ea24152d4423c5426578b91736bcfcb10647159bec6620", "f25ce651bb050bb8a3d29075f8bc01020db764a6b188bf58cade6e244419744d"]],
    ["qid_v1_10fc0c82ee953b6fdf400eeaf0dbe9a7baa5d76e0244c0856f4def8ac6b83b5f", [2, 25, "68eac5df8e3ef73d5464af21a8e0745545109ad8b6c2a2ae98359b8b88e76828", "6da8c5e66dcb8a6afe61facf02ce77574396adf60c901923e11e255ff5c063d2"]],
    ["qid_v1_f44475b9bdccfbeffbc7e094e52391c35d9a4f82cf94145dbc6ec164eceede5c", [2, 26, "6439b4e260bdca3381cd9a30cf72963c6a21a5964c99ceb49959d0ca09b64719", "31bcb0df44089840256c476a5f4e0da52ba1831fb5cb29be69326390a31b8fcc"]],
    ["qid_v1_e987012a19262ea8c21ce768d861c86f3a483d6ced3fe32301736fb068bed060", [2, 27, "081913f8dc398cca62e6b409a3a5ac4c71a9f4abe49ea1b8db4198ba1b272005", "c95f62f84e39ca59465fc3f59651407133497cb5a8dd5d5d4aca48c679a40c50"]],
    ["qid_v1_31bd78be04a25aa9bbe20e9f98eeef974b487644be6b16080cbb19bbe96af4b2", [2, 28, "1137d46eeed2db6b08c117e5d40184482f4d7d4488e4f90fca9c863902eb7fbe", "ef459c075640a3cf2c3319e5c642c974b6b6489594256a4bb873ddfe6868dabb"]],
    ["qid_v1_990bfd0c8cccf28893fa39074c6e800eab84922d82fd5ddac9c2400a62f2f286", [2, 29, "2ab6272072c5ab3cac18e9bd4f54b0022bd842278e44339c92eeb6259f50d72e", "3ff91e5071d787cc46a3b1b9f016cf16ce6f4a6342ce2cfc9c3005404c8729c6"]],
    ["qid_v1_59ac55a7a76e03747f8e0fa5ba760263955b4040a659e2e025283046e9b832a6", [2, 30, "dcbe67818708ffe3a2efa4763a14d14531c7b74f0ae7504ceff4af9d995cb0ea", "855adf5cb18a0e9a3b18d57541904ca91799aa3f00a152978550b625725eb5b6"]],
  ]);
  function reviewedLegacyMath1General(record, filters) {
    if (!reviewedLegacyMath1Filter(filters) || hasMetaFacetFilter(filters) ||
        approvedOnlyOn(filters) || filters.primaryPaths?.length ||
        filters.L1 || filters.L2 || filters.L3 || filters.L4) return null;
    const expected = REVIEWED_LEGACY_MATH1_GENERAL_ROWS.get(record.questionUid);
    if (!expected || record.sourceFile !== REVIEWED_LEGACY_MATH1_FILES[expected[0]] ||
        record.sourceOrdinal !== expected[1] || record.assignmentFingerprint !== expected[2] ||
        record.sourceFingerprint !== expected[3] || record.sourceGrade !== "고2" ||
        Number(record.year) !== REVIEWED_LEGACY_MATH1_EXAMS.get(record.sourceFile).year ||
        record.sourceStatus !== "VERIFIED" || record.sourceIntegrityStatus !== "VERIFIED" ||
        record.identityStatus !== "VERIFIED" || record.sourceIssueHold === true ||
        record.contentType !== "기출" || record.metaBinding !== "text" ||
        normalizeCourseIdentity(record.subject) !== REVIEWED_LEGACY_MATH1.course ||
        hasText(record.standardCourse) || hasText(record.legacyStandardUnitKey) ||
        ["curriculumKey", "courseKey", "L1", "L2"].some(key => hasText(record[key])))
      return null;
    return REVIEWED_LEGACY_MATH1;
  }
  // Exact 2020 Maesan Probability & Statistics original. The H15-PS
  // authored range and per-question source agree; pending metadata holds
  // keep their normal status. Fill only the missing ordinary search era.
  const REVIEWED_MAESAN_PROBABILITY_FILE = "original/high/h2/1final/20_매산고_1학기_기말_고2_확률과통계.js";
  const REVIEWED_MAESAN_PROBABILITY = Object.freeze({
    grade: "고2", curriculum: "2015", course: "확률과통계", subject: "PROB_STATS",
  });
  const REVIEWED_MAESAN_PROBABILITY_ROWS = new Map([
    ["qid_v1_d620c2557b07bbb706bafd752ca0e5a7a2173dcccbfecf98256e8f2557dff9f3", [1,"5503ccfc4579bb39ab9d2e3b973f4681b2d1accf9839e16e2309db1100baf7ca","274697aa30155a4e402a525e20079f280b2511ef62a7235b5addfbf13920cf27","H15-PS-01"]],
    ["qid_v1_4977124d255c5cebdd4827e0a140c13331abcc59beab665f8b57e87faf8a13d8", [4,"d022e9c960b01e19e343cdec459d5b838f0f779c88bbd345caf30ce36568ffff","0bb57926d01b7e8b8d0f6d657a7e2c77734b19935a54d569aabcfd9884ea7a2f","H15-PS-01"]],
    ["qid_v1_a9a89f3c2191c928658c523a0f9606ff54194faddc20fc692377cb56047bd68f", [5,"3d8895c5924a1a1ee556fdf7314ba777c20f10f764e3920b17abc620daac8d1c","aa50a3911c87d40e2e4c6384c263cf1ed36b90a0b022d72bea82bbf5ec0596ef","H15-PS-01"]],
    ["qid_v1_3614d323fedc99bc9cbd0e23ad91a7f155e05a8d4df09a02cea528fe000ebb6b", [6,"d2271d4c2bd594e064dbded5ab456ae4bae6f5ef9ee771b913fddd68156c9ffe","edd8028a09af5c88403433ba3b2c8178fd4ef0e80bc901bbe03e78ab28506b29","H15-PS-04"]],
    ["qid_v1_1fbf4b3c9a79d57b24c168746fb51723b7ccab470d719fa68b46bf894fe8d7e2", [7,"97f623079143dbbfafc73e563d606e291fa86b6d51c3b7a7e3b1d59bb238fc7e","c8d39348ca694a5253c5f1ed794d1a0ae9a3542e3068b04d6828d6c8451bf46a","H15-PS-01"]],
    ["qid_v1_3b0e86f1400ffaa97bced1c34c714868a770e7f7e54bfe06bb7d1502c480688e", [8,"93291a1cbab926feebc58d986dc4e01b85f8c21e3286a12606891b5b43489a70","f51f1057a2ec38105fcbb4e9e82dc5140d80f7e30f3cc32aa81b8cd1fbf3d223","H15-PS-03"]],
    ["qid_v1_081868d6fb9badf9313692c5859d2bd113cb1549989f7f19994456d0ba259da9", [9,"46039c4796778026339cbcc0d93a62ccb30d003bedc4ceddcec37ff87b83ca56","563e9e06daf0feb7197e3bdf721aaed96c734492299eb20008be3ef2d571b22f","H15-PS-04"]],
    ["qid_v1_13e6d621da955a616bd4d06b3369e20bc4da4740ac42a3d44148b1b48cbf39b2", [10,"8142240471977ca0ffd14d43ff5109a7907f7d492de4e645d59695bb68a7740f","6b48ef539ce8ed3118f51b875a624a3de01416dc9f9dd14beb825f24e863dc30","H15-PS-04"]],
    ["qid_v1_05e9ff4938be0bda61ee4e2cddd485a4742115645fbeec49c160ea041e364040", [12,"80c862473c61da7ad1279c1805eaa8eab4339c9c2114310335b08b2fa38ba671","0e40a4b20c75555bd63c369061e647764cee7565f243f15940d3702f05ad0905","H15-PS-04"]],
    ["qid_v1_b0d438c14246a91d868e7052a8d024fc458aeedc75da404c4796cf81f45fe29f", [14,"b9131ecb2a00d1b450701d309eda0b97f2d18d35a29cc2c916d3ef4de3351b00","9e479311e2ae38b2420045e08e676e1932cdf9b30a5da3efdff3ba4a26d485a0","H15-PS-02"]],
    ["qid_v1_28308d1b15bbb6dd2db15f7f42257c8e6350b6fc166d540a5dee52c38ff61904", [15,"3dfa153bc6339cd35c1c5d054d5fee74b88f73797133d60a0349e5af0ed3a6b2","0e86222edde9918ce11a33c5061f3631c14d1f5a768d1189dec4506c19601be1","H15-PS-04"]],
    ["qid_v1_c063d996f483f17c2b9428a87755d74199c3a0f35261f975b36d6c34a4c81b99", [17,"2a852516da6c7f87997d370f6944b687db0e4fca2ad129818399aca3bf3769b8","a6a4d88d76c66512c2626222ea95b24e469d4328dac616c8d23bca8a06c8bd51","H15-PS-04"]],
    ["qid_v1_dcf07aeac360c2b8ff0a8b4637fde01cac9b32018d0e71e9c318cf9df1a32fea", [18,"e9eeb530f74500151e746912b4c1aa3d5ed76fa738cf84d46fe631d9a942363a","6845042e896fc6444ac2ecca271cdb88230c23511660a20cd1b506c8d6e2b17c","H15-PS-03"]],
    ["qid_v1_8f7612f9a7a6d38747f88987e00b97bc88f99b0839c379a1e82646761d088974", [19,"66380557dd04e68ba61de8728be7a46053055d3c6fb1669114f0e9db7ad691b6","98d32350e3850b83389032f0b352acf40135504f8452660cf0da408719f88b48","H15-PS-02"]],
    ["qid_v1_6b4c28d8b597fa3aeff61367e51141eeb7353c717bbd0f9b4c6ed553b261fe30", [20,"67ae127e4109fc2f427a8b7f477287521d4e6ae5636713495e27833781f86e2b","5ad266cf9479cf0a4e0d3baf9a0512f3c9680941ffae55a5981c63c1a5129785","H15-PS-04"]],
  ]);
  function reviewedMaesanProbabilityGeneral(record, filters) {
    const authority = REVIEWED_MAESAN_PROBABILITY;
    if (record.sourceFile !== REVIEWED_MAESAN_PROBABILITY_FILE ||
        filters.curriculumKey !== authority.curriculum ||
        (filters.grade && filters.grade !== authority.grade) ||
        (filters.semanticSubject && filters.semanticSubject !== authority.subject) ||
        (filters.courseKey && normalizeCourseIdentity(filters.courseKey) !== authority.course) ||
        hasMetaFacetFilter(filters) || approvedOnlyOn(filters) || filters.primaryPaths?.length ||
        filters.L1 || filters.L2 || filters.L3 || filters.L4)
      return null;
    const fallback = record.unverifiedTaxonomy;
    const expected = REVIEWED_MAESAN_PROBABILITY_ROWS.get(record.questionUid);
    if (!expected || record.sourceOrdinal !== expected[0] ||
        record.assignmentFingerprint !== expected[1] || record.sourceFingerprint !== expected[2] ||
        record.legacyStandardUnitKey !== expected[3] || record.standardUnitKey !== expected[3] ||
        record.sourceGrade !== authority.grade || record.sourceGradeStatus !== "VALID" ||
        Number(record.year) !== 2020 || record.contentType !== "기출" ||
        record.sourceStatus !== "VERIFIED" || record.sourceIntegrityStatus !== "VERIFIED" ||
        record.identityStatus !== "VERIFIED" || record.sourceIssueHold === true ||
        record.metaBinding !== "text" || record.taxonomyStatus !== "UNKNOWN" ||
        record.metaProjectionStatus !== "DISPLAY_PROJECTION_UNAVAILABLE" ||
        record.metaProjectionFailureReason !== "DISPLAY_PROJECTION_CORE_APPROVAL_MISSING" ||
        normalizeCourseIdentity(record.standardCourse) !== authority.course ||
        fallback?.curriculumKey !== "" || normalizeCourseIdentity(fallback.courseKey) !== authority.course ||
        ["curriculumKey", "courseKey", "L1", "L2"].some(key => hasText(record[key])))
      return null;
    return authority;
  }
  function finderMatches(exam, filters = {}, index = new Map()) {
    const originalIdentity = finderOriginalExamIdentity(exam, index.get(normalizeFile(exam?.file))),
      identity = filters.semanticSubject ? finderLegacySemanticIdentity(exam, originalIdentity) : originalIdentity,
      sourceGrades = identity?.sourceGrades || new Set(
        [text(exam?.sourceGrade || exam?.grade)].filter(Boolean),
      ),
      exactGradeMatch = !filters.grade ||
        (sourceGrades.size === 1 && sourceGrades.has(text(filters.grade))),
      sharedHighGradeMatch = !exactGradeMatch &&
        isHighSemanticSubjectGrade(filters.grade) &&
        sourceGrades.size === 1 &&
        isHighSemanticSubjectGrade([...sourceGrades][0]) &&
        Boolean(identity?.subjectProjections?.size),
      indexedSubjectProjections = identity?.subjectProjections,
      historicalExam = identity && (reviewedHistoricalExamIdentity(exam, sourceGrades,
        identity.courseKeys, identity.curriculumKeys) || reviewedLegacyMath1Finder(exam, identity, filters)),
      historicalSemanticMatch = Boolean(historicalExam && historicalExam.subject === filters.semanticSubject),
      textbook = (filters.courseKey || filters.curriculumKey || filters.semanticSubject)
        ? finderTextbookIdentity(exam, identity)
        : null,
      textbookCourse = textbookCourseIdentity(textbook?.questionStandardCourse),
      textbookCourseMatchesIndex = Boolean(textbook && (!identity.courseKeys?.size ||
        [...identity.courseKeys].some(key => textbookCourseIdentity(key) === textbookCourse))),
      textbookSubject = textbookCourseMatchesIndex && textbookSubjectForCourse(textbookCourse),
      textbookSemanticMatch = Boolean(textbookSubject && textbookSubject === filters.semanticSubject &&
        (!indexedSubjectProjections?.size || indexedSubjectProjections.has(textbookSubject))),
      semanticMatch =
        !filters.semanticSubject || historicalSemanticMatch ||
        (indexedSubjectProjections?.size
          ? indexedSubjectProjections.has(filters.semanticSubject)
          : textbookSemanticMatch || (Array.isArray(exam?.courseFamilies) &&
              exam.courseFamilies.includes(filters.semanticSubject))),
      semanticCurriculumMatch =
        !filters.semanticSubject ||
        !filters.curriculumKey ||
        (historicalSemanticMatch && filters.curriculumKey === historicalExam.curriculum) ||
        identity?.subjectCurriculumPairs?.has(
          `${filters.semanticSubject}|${filters.curriculumKey}`,
        ) ||
        (textbookSemanticMatch && !identity?.subjectCurriculumPairs?.size &&
          filters.curriculumKey === textbook.curriculum);
    return (
      (exactGradeMatch || sharedHighGradeMatch) &&
      (!filters.curriculumKey ||
        identity?.curriculumKeys?.has(filters.curriculumKey) ||
        (historicalExam && filters.curriculumKey === historicalExam.curriculum) ||
        (textbookCourseMatchesIndex && !identity.curriculumKeys?.size &&
          filters.curriculumKey === textbook.curriculum)) &&
      (!filters.courseKey || identity?.courseKeys?.has(filters.courseKey) ||
        (historicalExam && normalizeCourseIdentity(filters.courseKey) === historicalExam.course) ||
        (textbookCourseMatchesIndex && textbookCourseIdentity(filters.courseKey) === textbookCourse)) &&
      semanticMatch &&
      semanticCurriculumMatch
    );
  }
  const sourceYear = (record) => {
    const year = Number(record.year);
    return Number.isInteger(year) && year >= 1900 && year <= 2100 ? year : 0;
  };
  const compareNewest = (a, b) => sourceYear(b) - sourceYear(a);
  // Recency policy (user decision 2026-11-10, replaces the 2026-10-29 "complete years first" rule):
  // the newest exam year always comes first (2026, 2025, 2024, ... descending) and unknown years
  // come last. New exam years keep piling up and recent papers show the current trends, so students
  // should meet the newest papers first. This is the single definition used by 문제지 만들기,
  // 단원별 기출 and the quick assessments. currentExamYear only anchors the rank to small numbers
  // (the newest known year ranks 0; the quick-assessment tier reads it); it does not split years
  // into bands, and a year newer than it simply gets a negative rank, so a stale constant never
  // hides newer data.
  const RECENCY_POLICY = Object.freeze({
    currentExamYear: 2026,
    order: "항상 최신 연도가 먼저(2026, 2025, 2024 순), 연도를 알 수 없는 자료는 마지막",
  });
  const RECENCY_UNKNOWN = 1000000;
  function recencyRank(year, currentExamYear = RECENCY_POLICY.currentExamYear) {
    const value = Number(year);
    if (!Number.isInteger(value) || value < 1900 || value > 2100) return RECENCY_UNKNOWN;
    return currentExamYear - value;
  }
  const compareRecency = (a, b) => recencyRank(sourceYear(a)) - recencyRank(sourceYear(b));
  // Years ordered by recencyRank, e.g. [2024, 2026, 2025, 0] -> [2026, 2025, 2024, 0].
  const sortYearsByRecency = (years) => [...years].sort((a, b) => recencyRank(a) - recencyRank(b));
  function taxonomyPaths(master) {
    const paths = [];
    for (const row of master.records || [])
      for (const concept of row.concepts || [])
        for (const type of concept.problemTypes || []) {
          // Canonical pack filesystem scope aliases; never a legacy unit-depth mapping.
          const courseKey =
            { 수학_상: "수학(상)", 수학_하: "수학(하)" }[row.scope] ||
            row.scope;
          paths.push({
            curriculumKey: row.curriculum,
            courseKey,
            L1: row.majorUnit,
            L2: row.midUnit,
            L3: concept.concept,
            L4: type.problemType,
            curriculumApplicability:
              type.curriculumApplicability ||
              concept.curriculumApplicability ||
              row.curriculumApplicability,
            defaultSelectable:
              type.defaultSelectable ??
              concept.defaultSelectable ??
              row.defaultSelectable,
          });
        }
    return paths;
  }
  function basicEligibility(record, options = {}) {
    const reasons = [];
    if (
      !UID.test(record.questionUid || "") ||
      record.identityStatus !== "VERIFIED"
    )
      reasons.push("identity");
    // Raw source identity/integrity and approved release content are separate
    // gates from the narrower taxonomy assignment fingerprint. sourceStatus is
    // the current approved full-payload release fingerprint; it includes answer
    // and solution bytes and must remain VERIFIED for BASIC selection.
    if (record.sourceIntegrityStatus !== "VERIFIED")
      reasons.push("source");
    if (record.sourceStatus !== "VERIFIED")
      reasons.push("source_release");
    const canonicalAuthority = options.canonicalAuthority || options.catalog?.canonicalAuthority;
    const assignment = canonical?.validateBasicAssignment
      ? canonical.validateBasicAssignment(record, canonicalAuthority)
      : { ok: false, reasons: ["canonical_validator_unavailable"] };
    if (!assignment.ok) {
      reasons.push("taxonomy");
      reasons.push(...assignment.reasons);
    }
    // Missing metadata and a pending classification are not source defects.
    if (["HOLD", "reviewed_hold", "route_out", "ROUTE_OUT",
      "SOURCE_DEFECT_CANDIDATE"].includes(record.reviewStatus)) reasons.push("review");
    if (["HOLD", "ROUTE_OUT"].includes(record.semanticDisposition) ||
        ["HOLD", "ROUTE_OUT"].includes(record.basicSemanticDisposition))
      reasons.push("semantic");
    if (["SOURCE_BLOCKED", "SOURCE_REPAIR_REQUIRED", "SOLUTION_REPAIR_REQUIRED",
      "ANSWER_REPAIR_REQUIRED"].includes(record.sourceQualityDisposition))
      reasons.push("solution");
    if (record.sourceIssueHold === true || record.sourceDefectCandidate === true)
      reasons.push("source_issue");
    const applicability = record.basicScopeApplicability || record.curriculumApplicability;
    if (record.basicScopeDefaultSelectable === false ||
      (applicability && applicability !== "UNKNOWN" && applicability !== "DEFAULT_SCOPE" &&
        !(options.includeExtended && applicability === "RPM_EXTENDED")))
      reasons.push("applicability");
    if ((record.metadataConflicts || []).some(field => !OPTIONAL_METADATA_FIELDS.includes(field)))
      reasons.push("conflict");
    return { ok: reasons.length === 0, reasons };
  }
  // General archive use is a source-availability path, not a canonical
  // metadata approval path. Keep identity/integrity and the source payload
  // contract hard, while leaving taxonomy/approval/version status as
  // supplemental metadata state for later repair.
  //
  // User decision 2026-10-29: review/quality annotations about the ORIGINAL source
  // (sourceIssueHold, sourceDefectCandidate, sourceQualityDisposition, source-release
  // fingerprint HOLD, "pending review" metadata) are NOT usage gates. They are handled
  // upstream by the correction protocol and the scheduled meta/SVG review lines; the
  // records and the strict basicEligibility() approval metric are left untouched. Only
  // technical gates remain here: the question must have a verified identity, an intact
  // source reference and a fingerprint so it can load, be restored and render.
  function generalUseEligibility(record = {}) {
    const reasons = [];
    if (!UID.test(record.questionUid || "") || record.identityStatus !== "VERIFIED")
      reasons.push("identity");
    if (record.sourceIntegrityStatus !== "VERIFIED")
      reasons.push("source");
    if (
      !normalizeFile(record.sourceFile) ||
      !Number.isInteger(Number(record.sourceOrdinal)) ||
      !text(record.sourceFingerprint)
    )
      reasons.push("source");
    return { ok: reasons.length === 0, reasons: [...new Set(reasons)] };
  }
  const eligibility = basicEligibility;
  // One lane for every caller (user decision 2026-11-11: a recorded value is usable; only real
  // defects block). A recorded difficulty is usable when it is an integer 1..5 on a question whose
  // identity and source reference are intact (generalUseEligibility). Text binding (metaBinding),
  // sourceStatus, confidence, boundary flag, legacyLevelCompatibility, approval status and
  // metadataConflicts (the registered value differs from the exam file's own inline value; the
  // registered value is the one in the record) are display labels, never gates. A value of another
  // question never reaches a record: a failed identity join leaves difficultyBucket "UNKNOWN".
  // Words (하/중/상) are never converted to a number.
  // `options` is accepted for caller compatibility and no longer changes the result.
  function difficultyEligible(record, options = {}) {
    if (!record || !generalUseEligibility(record).ok) return false;
    const bucket = record.difficultyBucket;
    if (!Number.isInteger(bucket) || bucket < 1 || bucket > 5) return false;
    return true;
  }
  function advancedEligible(record, options = {}) {
    const authority = options.canonicalAuthority || options.catalog?.canonicalAuthority;
    return record.sourceIssueHold !== true &&
      record.sourceIntegrityStatus === "VERIFIED" && record.sourceStatus === "VERIFIED" &&
      Boolean(canonical?.validateAdvancedAssignment?.(record, authority)?.ok) &&
      (advancedAuthority(record) !== "mf" || !record.foundationTaxonomyStatus || record.foundationTaxonomyStatus === "CONFIRMED") &&
      !(record.metadataConflicts || []).some(field => ["L3", "L4", "problemTypeKey", "templateKey", "foundationTaxonomy"].includes(field));
  }
  // ---- S14: recorded concept (L3) / problem type (PT) / solution template (TPL) facets ----------
  // The catalog carries the recorded values in an additive, content-bound lane (metaHint*). They
  // are DISPLAY/SELECTION facets: never canonical assignments, never an approval. Every value keeps
  // its own status ("approved" = approved field status, "pending" = recorded, not approved) so the
  // UI can label it 승인 / 검토 대기. Records whose metadata row is not bound to the current stem,
  // choices and image carry no facets (they stay usable, only meta-based filtering skips them).
  const META_FACET_KEYS = Object.freeze(["metaL3", "metaPT", "metaTPL", "metaApprovedOnly"]);
  const META_STATUS_LABEL = Object.freeze({ approved: "승인", pending: "검토 대기" });
  const facetStatusOf = (code) => (code === "A" ? "approved" : code === "P" ? "pending" : "");
  const metaFacetCache = new WeakMap();
  function metaFacetsOf(record) {
    if (!record || typeof record !== "object") return null;
    if (metaFacetCache.has(record)) return metaFacetCache.get(record);
    const code = text(record.metaHintStatus);
    // Canonically validated values (the strict path) are approved by construction and win.
    const strictPt = text(record.problemTypeKey), strictTpl = text(record.templateKey);
    const hintL3 = text(record.metaHintL3);
    const pt = strictPt || text(record.metaHintPT);
    const tpl = strictTpl || text(record.metaHintTPL);
    const l3 = hintL3 || text(record.L3);
    let result = null;
    if (l3 || pt || tpl) {
      result = {
        l3, pt, tpl,
        l3Status: hintL3 ? facetStatusOf(code[0]) : l3 ? "approved" : "",
        ptStatus: strictPt ? "approved" : pt ? facetStatusOf(code[1]) : "",
        tplStatus: strictTpl ? "approved" : tpl ? facetStatusOf(code[2]) : "",
        binding: text(record.metaBinding),
      };
      // A hint without a readable status code is never shown as approved.
      for (const facet of ["l3", "pt", "tpl"])
        if (result[facet] && !result[facet + "Status"]) result[facet + "Status"] = "pending";
    }
    metaFacetCache.set(record, result);
    return result;
  }
  const hasMetaFacetFilter = (filters = {}) =>
    META_FACET_KEYS.some((key) => filters[key]);
  const approvedOnlyOn = (filters = {}) =>
    filters.metaApprovedOnly === true || filters.metaApprovedOnly === "1" || filters.metaApprovedOnly === "true";
  // skip: a facet name whose own selection is ignored (faceted option counts).
  function metaFacetPasses(facets, filters = {}, skip = "") {
    const selected = {
      l3: skip === "l3" ? "" : text(filters.metaL3),
      pt: skip === "pt" ? "" : text(filters.metaPT),
      tpl: skip === "tpl" ? "" : text(filters.metaTPL),
    };
    const any = selected.l3 || selected.pt || selected.tpl;
    const approvedOnly = approvedOnlyOn(filters);
    if (!any && !approvedOnly) return true;
    if (!facets) return false;
    for (const name of ["l3", "pt", "tpl"])
      if (selected[name] && facets[name] !== selected[name]) return false;
    if (approvedOnly) {
      const required = any ? ["l3", "pt", "tpl"].filter((name) => selected[name])
        : ["l3", "pt", "tpl"].filter((name) => facets[name]);
      if (!required.length || required.some((name) => facets[name + "Status"] !== "approved")) return false;
    }
    return true;
  }
  const metaFacetMatches = (record, filters = {}) =>
    !hasMetaFacetFilter(filters) || metaFacetPasses(metaFacetsOf(record), filters);
  // Option lists for the three facet selectors over an already scope/eligibility filtered list.
  // Selections are faceted: each list ignores its own selection but honours the others.
  // labelOf(kind, key) names PT/TPL keys; keys without a name are skipped, never invented.
  function metaFacetOptions(records, filters = {}, labelOf = () => "") {
    const buckets = { l3: new Map(), pt: new Map(), tpl: new Map() };
    let facetRecords = 0;
    for (const record of records) {
      const facets = metaFacetsOf(record);
      if (!facets) continue;
      facetRecords++;
      for (const name of ["l3", "pt", "tpl"]) {
        const key = facets[name];
        if (!key || !metaFacetPasses(facets, filters, name)) continue;
        const bucket = buckets[name];
        let option = bucket.get(key);
        if (!option) {
          const label = name === "l3" ? key : text(labelOf(name, key));
          if (!label) continue;
          option = { value: key, label, total: 0, approved: 0, pending: 0 };
          bucket.set(key, option);
        }
        option.total++;
        if (facets[name + "Status"] === "approved") option.approved++; else option.pending++;
      }
    }
    const sort = (map) => [...map.values()].sort((a, b) => a.label.localeCompare(b.label, "ko"));
    return { l3: sort(buckets.l3), pt: sort(buckets.pt), tpl: sort(buckets.tpl), facetRecords };
  }
  // "12문항 · 승인 5 · 검토 대기 7": the status mix of one facet option, "승인" only if all are.
  function metaFacetStatusText(option) {
    const mix = option.pending === 0 ? "승인" : option.approved === 0 ? "검토 대기"
      : `승인 ${option.approved} · 검토 대기 ${option.pending}`;
    return `${option.total}문항 · ${mix}`;
  }
  // Problem-type key used to spread one paper over different types (no type = never repeats).
  const selectionTypeKey = (record) => metaFacetsOf(record)?.pt || "";
  // Overlays are rebuilt only when the fallback taxonomy object or its values
  // change; every other field is read live from the record via the prototype.
  const generalOverlays = new WeakMap();
  const GENERAL_FALLBACK_FIELDS = ["curriculumKey", "courseKey", "L1", "L2"];
  // Same truthiness as text(value) without allocating a trimmed copy when the
  // value is already a non-blank string; this runs ~100k times per render.
  const hasText = (value) => typeof value === "string"
    ? value.trim().length > 0
    : value != null && text(value) !== "";
  // The 2020 Maesan second-semester midterm source says Math Lower in all 20
  // questions. Its pending MOTHER_FINAL placeholders instead say Math Upper.
  // Repair only the unverified general fallback, never the strict taxonomy,
  // approved metadata, Finder or Unified grouping. Source blob:
  // bebbeb321ed875d40622c690b1f76f5f74ec593d.
  const REVIEWED_MAESAN_LOWER_FALLBACK = new Map([
    ["qid_v1_15e621c42fb988cb018ddd8253b6bf7edd43fff1d22f1c84af7b5c8b82a2a3ba", [1, "58b542a224b05f54e0ff2a71484061a2d1d5a860bd688a1c652d5989e4c0eaec"]],
    ["qid_v1_623f00ed428e0ed9012a93cc7dd41f0b40a374010790f707067358d7a682cc2a", [2, "ceaf5d3c1881e38c9b6e555f7c8fd86ce8442512310d2c356c1f8c38d1137ea6"]],
    ["qid_v1_4b9e934ca4a68d8fca10e52af37423ba9b20dc9c7b0148f6b5944457d253ff18", [3, "af4b17a2848e7e36ed5d686ee41c0aeea1a4646d4561af13e29def5df1869e55"]],
    ["qid_v1_71acff8f850132a32fc0804bf60fc4d75f1b2c83d3efc9bcd4135dcc5543675b", [4, "d80f26121f60beeb34732fb3f25df7b40607fe7c499f58f6bddded2e504e7d1f"]],
    ["qid_v1_b7a7f1b8820e2b28da71cec1b1be17399e147cc104b24a63c2e1c67edb4f6185", [5, "fc0c0da896d7f9fc4d16f25d141be2abb17df9e66719b67f9974117a6f645996"]],
    ["qid_v1_44f28162ae84096a6b38a0cc8ea443984c041f9a0a7bd17aa839be413e7f409b", [6, "e5ae358a7da9d44ad1a6331757db34d053544d47c5d26b25cae1ddb0df16de2d"]],
    ["qid_v1_e4f8695e8d36958ddac15c243fd14a5a784357a6f1cabc3f6b6d8e558473c593", [7, "fd1827dbdf47ec696e1ae0a40541d6c5f91e9386b32cbec023c6aa597ab13fd1"]],
    ["qid_v1_cfea07da6f5b0e7c15f96a2fd16b5b5434e4694b206721713c70e40e24abcd9d", [8, "1c114e6be0a4c1cf31723263078d6776c7dd7bfb7ac27f53ccd1bf5f68f5ad71"]],
    ["qid_v1_1d7cd765137cad0c849d8ae728b0e0bd48adc1d41f0f54f78f5a82a6957cb396", [9, "0d8f74ae530eef59a432268bb314e03c177c0234f27d452739ee013a92beb12f"]],
    ["qid_v1_53af86c5097f2cfca1a034fc872227febf349042b5880500717a1421266efe7c", [10, "7778528647f8689c769a0d339e197b5ac3f52b5ebe07a986cf748728a1360d60"]],
    ["qid_v1_909b5a10036f1ea3c78d340a544a67f332597f2afb1162f890f4ed1ca92eaadd", [11, "780ce515f55a7efdd3031805c88daaca821df457cb0bbb06e01ce4180617c747"]],
    ["qid_v1_468059daee150aad7ca3376ef2a077c0a56957b7899af4d041c59cbb4d9e2d4b", [12, "29fd76055275fd24eca6b832c75d83132db5f46d578463746037cda11b5521cf"]],
    ["qid_v1_e599d8075bdecc8c60c27028d95ce0f8cf1dc62bb8ab13531ad2dd315d4962df", [13, "5ad50748d7d3b9bf9eb489c84edb20dcf917819d1aa62c63ebd35d677ba8e335"]],
    ["qid_v1_812277a8ca1aa7d3efc3eaf3edd84ada828cee4df54fc1a74b9eee79031f8984", [14, "0325114f002a7e7989e62c790b46fb16bc9738906d03778f542da8bfd14f0ba3"]],
    ["qid_v1_8e515551b2c2fded1ef92ed00c6e923d39a8c66c118fcdf17cb15157ab2aa8aa", [15, "b3f782aafdb215f13e4b397af93ebda82819293f913615ad290c324e3b9515e2"]],
    ["qid_v1_0714a9edf362151e8d5c29ec0de4f66e202aac879d090774c666bc3b7bbdcebb", [16, "c7cbf410a0277e2825ff1c6b7dd48dfd8716fff124cedbe2525ae1c3b8c3ba89"]],
    ["qid_v1_34dd07e9ccc59cc13f4aa52de80243c50966f46c0c6286a78b11e469a39d1cbf", [17, "7f95f2bc970e1b677052db09ba042bda38c3669dff21ee310442293b72f0c839"]],
    ["qid_v1_55e152134d44354b78b3650a1fee0045a708d14ec25b11ccc57307565a9290f6", [18, "71c28b22826c3640df62dc7c59ca11c064161270244637bebea3e7045a8603c4"]],
    ["qid_v1_0a8baec5442d989059a29517bea811f4f6f7e45911dade48a2d7ed42104b4577", [19, "911a010f0948767ead34b67c1f3bbfb7f241a0dd3d6b79894b4d1066af7b03f3"]],
    ["qid_v1_9436f4bc79fc5eea69dba7a8ddb40fd28b6ab1b6a2637cd634c56c8a90a44667", [20, "54f8503edf0896fa9e1bc2f32ad796332c8e6950e2879bdab8de2a719e3184f9"]],
  ]);
  function reviewedHistoricalGeneralCourse(record, fallback) {
    if (record.sourceFile !== "original/high/h1/2mid/20_매산고_2학기_중간_고1_기출.js" ||
        !historicalQuestionSourceUsable(record) ||
        record.contentType !== "기출" || record.metaBinding !== "text" ||
        record.standardUnitKey !== "HIGH1-MOTHER-FINAL" ||
        record.metaProjectionFailureReason !== "DISPLAY_PROJECTION_CORE_APPROVAL_MISSING" ||
        !/^H15-SB-0[123]$/.test(text(record.legacyStandardUnitKey)) ||
        fallback.curriculumKey !== "2015" || fallback.courseKey !== "수학(상)")
      return "";
    const expected = REVIEWED_MAESAN_LOWER_FALLBACK.get(record.questionUid);
    return expected && record.sourceOrdinal === expected[0] &&
      record.assignmentFingerprint === expected[1] ? "수학(하)" : "";
  }
  // Reviewed school edition course identity is enough for the GENERAL fallback only.
  // The exact 2025 original exams have one H22-C2 course range. These source-
  // bound tuples do not approve RPM/PT/TPL or change strict paths or selectability.
  const REVIEWED_GENERAL_COMMON2_UIDS = new Map([
    ["qid_v1_e0f22c7c0f71cf4d6e41687c65c811232c15f261cff0cd1dc0468aab3096fadf", [0, 1, "e5af4cf95b9fb4b19ace6f68c034ea767cb93508de269fb7d6972b28192da19f", "2e2544639062ee655c67892d93febe4b58ccff73ef8d03fde34ef99207e890fd"]],
    ["qid_v1_cfb966a56022e6a82865b06d5f94a0953b84de59bfcaa6e83ac624b59c6e46f1", [0, 2, "06bbb187b7435daa5c38dd2c203040b4f7d7de3b12f57840961875f1bebd14f8", "65631e2fcad1f80375499ce48160414b6a8fa3ebff3fb93bffdc61fa6eedfa83"]],
    ["qid_v1_f830f24695fc827e55e59695b203e72bcd2458ad25349f9e2c71232cd63dd296", [0, 3, "5ead15775efab311439c0435a95d8ffe21dcf2f30b580daa56c3dcedb8daec65", "010a94d948a49628adca374cf22ce351a311454c441433766940441dbdc4cec2"]],
    ["qid_v1_f0948c3383ea746e01185367e4bd2a9ab59e33fdca4bb5057917dda4b5238c7c", [0, 4, "9056f8e206e6ced0d9e4f3ed42dc4bbc3dda00e00f88d5467aea8b537da3b39e", "928031908ad83bf3ad7e687e8c872d90dde74d02edd288073dea21d01f119a65"]],
    ["qid_v1_2cb8a01318f5450cd83144d0c2efd60d10ddc046d59b552f3ea8313e39042b10", [0, 5, "0e9e1f06115ef0bad3d41d7152a58969ec02f0b8764ae0e335896d6f278b5f1b", "d1805a160aae1c7208f862bfa7398ed9b7826f6d9ff3439752251f0fa38d76df"]],
    ["qid_v1_e8c9a483749a1adc9cb6c177d016bd99b8e760cf08236ddc940d3acb8227feaf", [0, 6, "b5080be02f72438c559d7ff24e9a9dd43a9f1a8b3c2a71782ccd9b7877dd4c14", "6f1a62dd7bb642a26c577cbf576b0849ddcb675fe631b1208e8c3270cc38051f"]],
    ["qid_v1_70ef89862dba278d43efcd20198918ac47b8b31480bcadc24e65188b2b5d426a", [0, 7, "03ea9bb7ba57c0e2026b7e7478a4932fc9b1b3797800e04e6112a81392cd9c94", "96920e8c58ecb00a49e734cc0dbafcaa04ff5381e5a616a9af24a90c9f2fd560"]],
    ["qid_v1_ec6993affb4883895abaf7b5bc8be4c6b6a8e55393bd90b314c89d45dd6445af", [0, 8, "67622b996707c3400d544e7d82b7dd75fe648e39b410db6b69404d0ccb7c4b9d", "ff516b01970e477dea97f550660aa17b808bc646c751a8d746212cf259e460fc"]],
    ["qid_v1_ede141e25d8a04867ffada60c6c68681958a62b2b26f079f11fb4c132e843c26", [0, 9, "df4acefe9378a3cd5f911071acde1fb8a1423646a7e31f3250a611db98566924", "1e91f980070af5be58fa1dde75afdf72b0705065dd288b3607c45d9b228dcc85"]],
    ["qid_v1_f848514700f6295a6af4485f6758b4f19c058653271db886644ad6e985f6469d", [0, 10, "77724a4196f967a886ea874098171323505f46ead80cf32380b1b8af55c5d1ea", "6a71521a3921f17e0bdb723a5274f724e4ad3131b3741683023cd688c970f9bc"]],
    ["qid_v1_816aa282c9c4f84f3f8b239aac4d5e2bc7955cca238c5b37d4a093f7ef9519b6", [0, 11, "365245fbd84a0fed7600d96d8bbdde6840e042f6a210143b845d28649d0659d3", "f6e5fdaef5c4e4f592d3c7bfd1a4e33cafe80cefd2044fb51ad13b68003178f9"]],
    ["qid_v1_bd1dd38acaf82fbd48967a0aa90e6623794099209c7f6874b42b12cd78c0df6b", [0, 12, "77fce2539b4e247575c3c734c88fd9dd27aaa1cff933e6b95ea787e5ac8e99ea", "f1e8df4c3b4bde1589719095e89f7fabba6695e889cd0803cf53f78ad490be2d"]],
    ["qid_v1_71d0ac3e86d9f4d81e7493a24ff5d0adf9f7d7d598ec8abde7de895b60036b41", [0, 13, "d96d538ec812367c3741e119498b83211f37d1635063abd403bc9f6a0e879648", "1e84e12524b1dd7ada91d85a70185a41c129e732711b06b6077b8d872eb78459"]],
    ["qid_v1_90fafb2c60af40de5ebfa78c740d7aed76ea1bd6fedae07d1fe87a014196d731", [0, 14, "d1789c76fe27d168fb271f2e499ae2e8bf8ba08383ac2816f570818023024837", "875144b1d8037130d4ebeef6852b06ff86d8f4150153dcbcd24d8d2365cf6c34"]],
    ["qid_v1_b36809c7fd96d5fda657654d4bbb6b867f62c204066d55e0913b7e7b7a686e37", [0, 15, "53506f4a5386b8bd8b1601a0569a7affe93c9e68c26a5c38c6934ed8fc09e5a4", "18bf282d7b6e1738304b7c450b5dca9da3e53617f3f3af71a30f8f7ac8ee4d4e"]],
    ["qid_v1_bef314d855788847e196d9ac8ffadd0398251b00b88ad867ceec4735af277144", [0, 16, "bb6868d3db0dccb3ff13fe4041e5839479a900d8024cea5cdeff258d93d27b70", "f4b2ff3a7523241731c23fbbd2a85eb54e85214cda4c910bf26725edb0d806e1"]],
    ["qid_v1_6ed1b56c110424f0ab4cf0409b2d2c82b55d167b4067c2bac0cf9c8e9d9743c8", [0, 17, "23ae7657f7cb5484c16b60c83ecbbfc75ad56e0fbfc74c4736e8dd290244b24d", "0437bc1bcaf5755d35dc29eb6258ed9eb443c1164593c2631af3857ab451c79a"]],
    ["qid_v1_7945884b41367adff682ea2d35dc152358cb27bf396d9cd8d54abdb4e75b5f0b", [0, 18, "f8fd7c301f6d145c8c8c2963c1d32a2a928de1c660f74f0b036e9bf887642c8d", "f1a1337a110a9755a7a1fefc5b51443a31dc1552fce523ae4df6172d151f4238"]],
    ["qid_v1_ed77546482c788b3f332e9d79ebb1ae842e370c83a3f34e4b046bd0646d9ad76", [0, 19, "0e6502de0084011730b80dd8be9686d477ae26c91058508b65c0a68636d1c001", "ee1935e84f50f03a7b390a9bd5dbb6469856361fe293b95b9af4a87b6573ca18"]],
    ["qid_v1_5b8cbb69b6e4873d25621ecbeda000d68753e9cd63b8b3374a4bac87feebbe3e", [0, 20, "5d73588609ad1d7d788b6aed7e4d8f2319376eacf96d893f9dd8bc309daa3247", "af8df777bce42b0136e68a4202551ef3b609dda3b83e464ca5adf6f7865b6e61"]],
    ["qid_v1_fd0ff536005bdacf86b82bfb3064826d8a39e1598cb67fd8324d670bf573e37f", [0, 21, "75a54f5b786b8a3b5445055c78d0b97344bf6e33ee6d1208c6d8fee88d469705", "316e374902309020803acaf63d5e6ba4e821e3b158b4bfaa548ea4094dad5d9a"]],
    ["qid_v1_b5cb983f7c55f2f8255c3cbc99036d8274e4d9ecdd465f817a53a4f2f2531cc3", [0, 22, "f32dea045c04d3bb5b1fa09743e04ff1987c55c795acd9f3e4f1cc7c31ef171c", "9cb688759f1cff430101cd66a41b6403a4e6557462a26651d735d2f83b3f8ea8"]],
    ["qid_v1_384bdf3abd7cbd562ef2de8717ba4ab982c3ed572a43744ac0026c7a9e865852", [0, 23, "7c1402db5fef557dee758f24ecda2da3c6831f4acf954408cc9a0b3012e83697", "b66efbae5aabab8828c543628aad30bb3655078d906eaf74bb5b7155cb781cac"]],
    ["qid_v1_ea588b655606b7b22b6d2829640ef352771302e629c57b163b857661409abeaa", [1, 1, "632dfdcb74ec9897d8a90f7869089d32bba50e2c1a16c23ace0e16b386ee9c6e", "fc9ef46c88d56f9dc9fa8a96ec65e93f11f4a38137b2129c900e74e79fc60ee1"]],
    ["qid_v1_044bd35c96379605d88f582e1436dd523f085f3b9dbed577db141c7d3c619c82", [1, 4, "ff57ebf978a442aef5a8e00726652fff047e594158a8cbf2de6f8ada9f3291fa", "9438a673ba4ef18eb9d245e87a1828a4d4def3b457c6a7dafb0756c91a620fde"]],
    ["qid_v1_c985ed4053a1286d8ba306763e9d9f456156eeac5a02b8e3614cd0aca0d4b838", [1, 5, "ff9c002b1cc35500b6642fed1f8fc8b34e79582b78c7616b191de9234983ef23", "e2a8a676c94e0b26c0074386dff7d56d46aa763aa4d1465fb6f66dfedc518f20"]],
    ["qid_v1_370fdc00dda96f81d9a3f8cee4ede919b8d4ca38c2aa3dd6c7b4b985c3862e5c", [1, 6, "8bf8dc6d4e4a55373f3e5450ba6757e6034ee660d51f539da237f74688106d1b", "3fd7e05ec1b17d2ac09fa914e4eb23135b94ba67a79b23d73b52a13a1cb63d8c"]],
    ["qid_v1_5984ca5c00b9ba04cfc14d63c8a7cdc975bdb0e69328aef209f2ddc98321ee52", [1, 7, "21a060d14dfdaf5973cac3d5023a6a656171335f3135da0028b2413269230a3e", "f494c85d1c111c5891abc08e95c095d4afffb39e63dbf93d77f20588f0982c0b"]],
    ["qid_v1_403540567063e39884bdfec1e039bb2e70b07b2d395ae595c74bd07893cd893e", [1, 8, "e41e62150f45391d79e96777bceed891abfab2e20663c9ed8aa259e6bff888d2", "ab2a0e603adcfe2a819296e66b5bdb13c28ff1b888536eb8ac9edfe60c70dd45"]],
    ["qid_v1_9712aa87e3560d8dd38bc4490ad3a39757fd658eb476b901e88e9262bd623ef8", [1, 9, "f0d8a55c0aba325a9d134720d99aa7da3ebe076b0efc1360a209cb97921a943e", "47444ef9216cf926dac81a6a28479fc1e8cb6738350693dd289b32aa7961797f"]],
    ["qid_v1_1ef2bbd89741fb831dc3980423531bfad1bac58626a9206d98a4c7727f52418f", [1, 10, "9a6fed390d48ac7b7125eb0c66e28f6408cb94fc99adadaae7d7582a5e5292e3", "90f9a8f333264d055c0b3dca662f65af516f7b57138597c5187e2b02480c3531"]],
    ["qid_v1_810007bf20a82b45f9052dee1d653ca0281de94ff6fd4471932d8b173178d5f7", [1, 11, "371c56a3f464f241ebf961d149fb9ff86ed87cab5ca5278fc2f8b80adc67bad0", "e16dc0221d71510f36dc63d72c4c848ae4c022df6040238ae31e166671128658"]],
    ["qid_v1_9584a82e411aa0af3e74ee8295cd88f7a10d02c667d96412e70f4ddfb8f6cdc8", [1, 12, "1d930d4ef83a0bb9791a913f81e00eb1435471c15e987629fd0b4819f5c49869", "da5c9c75d4cab01d07c739c6081c2f07b9e2da6d80ea417564e28e9b512eec86"]],
    ["qid_v1_5117d95e57691f4b458f9192afaa1c99a318f4bbd24f6940c261b52ff92bf850", [1, 13, "cf53810987bc208eb282936e27cb569dcd21373279208271cd99d624dbaf0fc0", "31f0fee6baa7f2dedc448a2266049c8eb21f028a932756bd69d5f0a1f1986b0e"]],
    ["qid_v1_69c35a040bd8e53e74d7e76354c5b98ab3d44b8e96e9532f8e4799c403350446", [1, 14, "bfbfea8c304e0854c500d908e0626ddbe98de6ae36440f75010f2f5cf6a153fe", "4d12a3983dca7735acee413f33c461a9d8e17d14dc9087261abac86c920a93d7"]],
    ["qid_v1_bbb42e5b7652eab2b64a055818db665f259f8ebf6667cad29cfc619ce878305c", [1, 15, "147d2fb361246d6e4bb860149f89796d5271510b5f22d5c1a1a1ae582d2d3921", "05cc8e50e8fa458b9900a5a645edf34a260bf0d71aa332d7e339289f786d28ab"]],
    ["qid_v1_a8321d2bf5b8c262013c8d003b814390539a170e157510a8ed0cc4d26d5a4afe", [1, 16, "8e09c99e3bd2ad54bb88c194d1d4dbb3e3d473eb12015970b7ea1f3b179640cb", "d2033afcb22fcd2c1418062a80924aa3ca34be62ba628b7a0b2dd566d8e6cbcb"]],
    ["qid_v1_516351430c7a7490f1183982ade20e441296bb63525e60fe3c6fd6d550655ddc", [1, 17, "719a0beb07143ceac7da3da701422382a49a64a0abec07c6c2464a1f66fabd4d", "964096ed30d4acd41affa27b6fc3d93d4e2ab69b6f9370a614bc3b1512f019de"]],
    ["qid_v1_262dbb9725776f8436d5858a17870887973b301d8f66de3693a43bf897aa5f1f", [1, 18, "4d7b4b0495f17fc183f95f7b48f60ed98f3ad17354b38f7bed4eebf05fc3476d", "1501947af024023d2038e4763924c11e8b6199ce0519ec02bf2b31522029d447"]],
    ["qid_v1_e42d8dac29f9b401082869d1825bd56ef6a37b63df02f59f5821abe04545c113", [1, 19, "07b98dc607247584e2c8eaec8ced40e6a0ec93cb7e3049d73fddebaafc17490b", "58d0ee7c13d828825a011adec961b4c3099f1d0fa84624bd700d46bff8b66a39"]],
    ["qid_v1_36b17a8c9aaa6e1a8efa216bcc67c88e8d241079d12f923175ed1a3c52f36f3f", [1, 20, "463459c191d85f9d119127ac9077d5edea118d03f87fb20f6b983c1ef6ce6a39", "16eec4d80ce44cc1cd9983b2f1bb265c60dc4545af46c2d26af1c12d2c873a82"]],
    ["qid_v1_a605ad9115c9638ec5b9c9c767d5bc39c8736e0d51ea66c070e501192e24a4c9", [1, 21, "75b50674bfa600ec8aa5c43936d42379d79a27f39921d548cf216d5ba98e3641", "8f9417d192ae0df4acf0f6b7b0cc05eb472f58d408f16a167f46f20aca0c3f86"]],
    ["qid_v1_780dc968ce931363047a46aa0d99b9968d436e9c4c197f68a31d8e9e37da9568", [1, 22, "b9bbc4c61269fc82639b0e7d369d01ddc3271d15ed90cf57d1f5d6f90971022d", "8e00c088a4319e41fd3d798e51e48739468bd59e548edc84c3f2538f9c230916"]],
    ["qid_v1_53860549d000513d6a7201b1a61990f5979f159f2801ded2a23d480c6f7cd4ec", [1, 23, "7cd3f75a3f3ced27a286529d4299c4d823c700334ac25c416191f727f295de52", "747f56c1df2fb57a1f60117a9d2e56b14981661060d1596a67a228128a01a6a7"]],
    ["qid_v1_71fdba9f62abe39ff0d09af60d0e26b5f1e9e5254fb3475b908f6a2693e42a81", [2, 1, "fc75cf2e753c9c3ade86efa84e77fcd307f329465562ed0c6e9ff34202673b8f", "9c2c61c61a7ec3d548de2a064b8807873e35444ffc51712ac254a62b05129187"]],
    ["qid_v1_010f8f1faae3e08bd5b215e9c6d482b88c2c5da7ba1db2fac725c869ec7e7a0e", [2, 2, "d08144fd792df20ac6c37ae7f205bfa2ba429a134dce0838d576775ec5bc69cf", "01ede8be9262825609694c825e55ecfe3c44531209de2bb70e3e1dbc6c58c9e0"]],
    ["qid_v1_2ce1382cc4c6ff18da7ab548c8e50284cb32d05a1920f4770ad2b9f04b9c7536", [2, 3, "72f589c276d680051f34beb16c5e61a675903b70f56001ff17a36472bad8621d", "f3f219744ff740f5c6bef73b8e13c892a9e354f13c47357a83efe237a7454b5d"]],
    ["qid_v1_598c05a9bffde6f128f43d521224fd55b193809cc544ca5684e2c9b8dba82c1e", [2, 4, "a4cb0102d54a6e420599aca96543c22319c7dd66025f875d1be2fde4638e7f84", "90b1bc043d7f02b46b907cb07d027248cbf1f18ed9eecfb9cce06f7af2de13b6"]],
    ["qid_v1_67e10dbc1f10c088ca4e13a10520d84a8822638c9b8b6eec18a38c9605c9723c", [2, 5, "a4e7654a567b42cfc26156ad6cf97c9f9fa71c2ef6c00d5459839a3537abf7cf", "581ca620c4af058d3e3a2c28d700a3c903ff7ded9f1fbd8dabd06447e54e94ce"]],
    ["qid_v1_d56abee7c16ce2aa22b0e7c2de0b66f929d3d7f8a4927d7b5de3c18ebd28b014", [2, 6, "2b4d73351708b11da88d42618d62c3b67e2d4424327013fe2b13f91c3ac7b2e0", "8e8c65cc97b0e2992462b734e0620298fb28a4e2069c5eb320a0aee2f78f42e8"]],
    ["qid_v1_0f2a6ebc7317e4a1a1cf50c45b0d64d2d0d24a688480351111af0f66cc3f431d", [2, 7, "82c988be4dc05e0ed724ea50ac8518a57afa2fdd4894d9435bd247f6cd078fe9", "45b55c7fc26d534215c14d3f119f05b53d75ea29ef0671e4f5cb0040708b5425"]],
    ["qid_v1_121f9b81fa0408c232e218648f4eead276233b87a430f3d7646955e00e6e7a43", [2, 8, "60efaacd34f65eee08c3f70c12bf45fa645ca9874b43133177e42002dbe8616b", "dff91c3283397e4c29139307fd1e99c98967465a1ff3c638dc71470f2d308c96"]],
    ["qid_v1_13afa61464d8ce5458abc477555a32a1ab99564195f8a15acaf71a0fada037db", [2, 9, "3857b00137fc02d350c511fa24571226c2e08f9322325b2848cabb8a7b1b57df", "cf366c1d318e1a7c2cfef3199068edc07ecc6bd0877ef19a8aad8597f6d581a4"]],
    ["qid_v1_d83679567a9387df3440d75e50b94e19e4c5e60e8794aa57ae5e1239168636f6", [2, 10, "a8d60a7d9e501a67aabd3a911fa0fd951bbf454f34fd1a71d71057aa1b145c20", "201896c22a60b7379aa23d60bbc8435613876bd55a05ae0a9c2e9df1520f0c3e"]],
    ["qid_v1_27b1bef2f6536b5e5f48a89bae2c96c186bb97eb43146c0c54300b58c2771742", [2, 11, "cc89d99b21f9a4c001bba25facb98b49fba1951c6c7bca58fec5b4276dbd2754", "cf8abb1591c5bd8a0ddea3b9fd3063a50dd0da940727c8e18fd44ee9a0ec2b5d"]],
    ["qid_v1_cbec7f5262422435acf51364760ed2096ce42e538452a93bd93866cfc0539af5", [2, 12, "92b647c3d1831f095c0dcbd912530f0892df3a410f0a208800456016d909316c", "fb226c790d38787eaf6c7627d52cf378f2b1215ea69b5004c6c3c8ab54935e07"]],
    ["qid_v1_09577482f89afbb6fb02eb8c1f8e2b0931e180117a48a2686f70f38eaa311a1e", [2, 13, "54134bf22e451318b96a290ef21d413bebfdf6e4abcef41ceef8b0b0b9707219", "22f78185a2a9679afeeaafd9bb8527a42b5fecd5403b494419a836223f1ed279"]],
    ["qid_v1_6210bcddbf9dff3e31d9ba1c51952029107cd73f00f6f1fddfc79a7eaaaefb50", [2, 14, "5bd9c31544c59f7535078f8c5b0f39cc0d9dd8780fd54e18917f9b72df18eabb", "7f3f3772ce65b9df229a8f4b7f24a8b6c82744b4d865383962a6da50d5233088"]],
    ["qid_v1_8908b3fc30749e2f069c6fe3271d9e0aabc0f3f4def7b901c0f3b83890a4c755", [2, 16, "8e320cc572d4e85efe7ee88ccf79994ad7c0985d8e012f6d9f9f3e9e81d1d3db", "b9cb7a688ad2ee45037429fe89112450636205ae84d21bbcc29767c6ccbe18f1"]],
    ["qid_v1_1c94de9ebf4ce3f434e3e178eb7f28827219fa72f566f34ce2996cfc8a997f9b", [2, 18, "c50634791f078ecd81cf20bd755e3f93c379b9c016710fd07cf0b0ceba43c9fa", "d533a811d63c2d2484dc9dd867f8dc0da7b4a6397e33329608e06d799148ac11"]],
    ["qid_v1_c2cc18310c0c399f4980fd3f58c9f4f6bef59ba9d81b9b58a230ed03bd2918ed", [2, 19, "6b784e107a43cf8098a05b33780379a9b00de19d6c620572443e662c2e6c5304", "f78ca7b69d2e2bd17c880f9f1557f9a0d0fc7b286a0c4a27f456b1aeaf64fff2"]],
    ["qid_v1_40824131c1d464ad1cc60124a3f4bbc153f71f2ea0d879fd894c2ea72628baf4", [2, 20, "9b2ded079615585b9e9cbbf43e91d3e2e698add736249c10e3c091f7e42d1bcc", "174e91f0178c82d98240fcd8262ec3ed78e299bdac30b2181aa9b0742729a485"]],
    ["qid_v1_6b8896725aadfe4d239a1d18cb3877ec111e585f78ec829ba3f7a00655e55878", [2, 21, "8a9bcf1507d6098d157371b227b8183896789ebb52c948c63b92ac5d049409cb", "0870ce46a237d8ed6f1a5bf2e7c46a3c12eb842da176f93844daf8c61e72a829"]],
    ["qid_v1_5144cbe5fe13cb6c36e498d104450c1ed347a31cfad20ce42501c518077c267f", [2, 22, "ae6bf2348a5af66e3db41e2de7e7ebc50611ef4c9621d63a145730e53d1f3740", "d33420e31b06350ec1c3a111e8ec2a025e58c4c4e10501916e5cd37c822c10e7"]],
    ["qid_v1_b107425ed0511ece87524583d3e2ae0e633ea23e926a59ba2f7a9064841d629e", [2, 23, "e90f0098909ac10752172705ecdf0729c2decc85f3be2dc4580b1edccee4084e", "850339ce55d0b9a7fd8e17c18baff7ca152adbb9866ade94bda49e5604aea2fd"]],
  ]);
  const REVIEWED_GENERAL_COMMON2_EXAMS = Object.freeze(["original/high/h1/2final/25_매산여고_2학기_기말_고1_기출.js","original/high/h1/2mid/25_매산여고_2학기_중간_고1_기출.js","original/high/h1/2mid/25_팔마고_2학기_중간_고1_기출.js"]);
  function reviewedCommon2GeneralCurriculum(record, fallback) {
    if (fallback?.curriculumKey !== "" ||
        hasText(record.curriculumKey) || hasText(record.courseKey) ||
        hasText(record.L1) || hasText(record.L2) ||
        commonMathCourseKey(fallback.courseKey) !== "공통수학2" ||
        commonMathCourseKey(record.standardCourse) !== "공통수학2" ||
        record.sourceGrade !== "고1" || record.sourceGradeStatus !== "VALID" ||
        Number(record.year) !== 2025 || record.contentType !== "기출" ||
        record.sourceStatus !== "VERIFIED" || record.identityStatus !== "VERIFIED" ||
        record.sourceIntegrityStatus !== "VERIFIED" || record.sourceIssueHold === true ||
        record.metaBinding !== "text" || record.taxonomyStatus !== "UNKNOWN" ||
        record.metaProjectionStatus !== "DISPLAY_PROJECTION_UNAVAILABLE" ||
        record.metaProjectionFailureReason !== "DISPLAY_PROJECTION_CORE_APPROVAL_MISSING")
      return "";
    const expected = REVIEWED_GENERAL_COMMON2_UIDS.get(record.questionUid);
    return expected && record.sourceFile === REVIEWED_GENERAL_COMMON2_EXAMS[expected[0]] &&
      record.sourceOrdinal === expected[1] &&
      record.assignmentFingerprint === expected[2] &&
      record.sourceFingerprint === expected[3] ? "2022" : "";
  }
  function generalFilterRecord(record, options = {}) {
    if (options.useMode !== "general") return record;
    const fallback = record?.unverifiedTaxonomy;
    const fields = GENERAL_FALLBACK_FIELDS;
    if (!fallback) return record;
    for (const field of fields) if (hasText(record[field])) return record;
    const curriculumOverride = reviewedCommon2GeneralCurriculum(record, fallback);
    for (const field of fields)
      if (!hasText(fallback[field]) && !(field === "curriculumKey" && curriculumOverride)) return record;
    const courseOverride = reviewedHistoricalGeneralCourse(record, fallback);
    const cached = generalOverlays.get(record);
    if (cached && cached.fallback === fallback && cached.courseOverride === courseOverride &&
        cached.curriculumOverride === curriculumOverride &&
        fields.every((field, index) => cached.values[index] === fallback[field]))
      return cached.overlay;
    // Read-only overlay: filters only read properties, so inherit the record
    // through the prototype instead of copying every field for every record.
    const overlay = Object.create(record);
    for (const field of fields)
      Object.defineProperty(overlay, field, {
        value: field === "courseKey" && courseOverride ? courseOverride :
          field === "curriculumKey" && curriculumOverride ? curriculumOverride : fallback[field],
        enumerable: true, writable: true, configurable: true,
      });
    generalOverlays.set(record, {
      fallback, courseOverride, curriculumOverride, overlay, values: fields.map((field) => fallback[field]),
    });
    return overlay;
  }
  // Path key a record carries when general-use filtering overlays its unverified fallback
  // taxonomy. Selection requests (and the server-side replay of them) must name exactly this key.
  function generalPathKey(record, depth = 4) {
    return pathKey(generalFilterRecord(record, { useMode: "general" }), depth);
  }
  // One difficulty gate for strict, general and external callers (see difficultyEligible).
  function difficultyFilterMatches(record, buckets, options = {}) {
    if (!Array.isArray(buckets) || !buckets.length) return true;
    return buckets.includes(record?.difficultyBucket) && difficultyEligible(record, options);
  }
  function matches(record, filters = {}, options = {}) {
    const filterRecord = options.useMode === "general"
      ? generalFilterRecord(record, options)
      : record;
    if (Array.isArray(filters.scopeQuestionUids) && !uidSetFor(filters.scopeQuestionUids).has(record.questionUid))
      return false;
    if (
      filters.primaryPaths?.length &&
      !filters.primaryPaths.includes(pathKey(filterRecord, 4))
    )
      return false;
    const projectionPolicy = options.projectionPolicy ||
      options.canonicalAuthority?.projectionPolicy || options.catalog?.projectionPolicy;
    if (!browseGradeMatchesRecord(filterRecord, filters.grade, projectionPolicy)) return false;
    if (
      filters.sourceFiles?.length &&
      !filters.sourceFiles.includes(filterRecord.sourceFile)
    )
      return false;
    if (filters.school && filterRecord.school !== filters.school) return false;
    if (filters.yearFrom && sourceYear(filterRecord) < Number(filters.yearFrom))
      return false;
    if (filters.yearTo && (!sourceYear(filterRecord) || sourceYear(filterRecord) > Number(filters.yearTo)))
      return false;
    if (filters.axis && filterRecord.examAxis !== filters.axis) return false;
    // The final exam has no supported L1/L2. Recover only its source course
    // for ordinary matching; do not fabricate a taxonomy path for it.
    const reviewedGeneralCourseIdentity = options.useMode === "general" &&
      filterRecord === record && (filters.curriculumKey || filters.courseKey || filters.semanticSubject)
      ? reviewedCommon2GeneralCurriculum(record, record.unverifiedTaxonomy)
      : "";
    const reviewedLegacySourceCourse = options.useMode === "general" && filterRecord === record
      ? reviewedLegacyMath1General(record, filters) || reviewedMaesanProbabilityGeneral(record, filters)
      : null;
    if (!subjectProjectionMatches(filterRecord, filters, projectionPolicy) &&
        !(reviewedGeneralCourseIdentity && filters.grade === "고1" &&
          filters.semanticSubject === "COMMON_MATH_2") &&
        !(reviewedLegacySourceCourse && filters.grade === "고2" &&
          filters.semanticSubject === reviewedLegacySourceCourse.subject)) return false;
    if (filters.family && !filterRecord.courseFamilies?.includes(filters.family))
      return false;
    for (const level of [3, 4]) {
      const selected = filters[`L${level}`];
      if (selected && (!advancedEligible(record, options) || advancedFilterValue(record, level) !==
        (selected.startsWith("mf:") || selected.startsWith("rpm:") ? selected : `rpm:${selected}`)))
        return false;
    }
    if (hasMetaFacetFilter(filters) && !metaFacetMatches(record, filters)) return false;
    const historical = (filters.curriculumKey || filters.courseKey)
      ? reviewedHistoricalQuestionIdentity(filterRecord) : null;
    const textbook = !historical && ((filters.curriculumKey && !hasText(filterRecord.curriculumKey)) ||
      (filters.courseKey && !hasText(filterRecord.courseKey)))
      ? registeredTextbookIdentity(filterRecord)
      : null;
    for (const field of PATH_FIELDS) {
      if (field === "L3" || field === "L4") continue;
      if (
        field === "courseKey" &&
        filters.semanticSubject &&
        hasSubjectProjection(filters.grade)
      )
        continue;
      if (!filters[field]) continue;
      let actual = filterRecord[field];
      if (historical && !hasText(actual)) {
        if (field === "curriculumKey") actual = historical.curriculum;
        if (field === "courseKey") actual = historical.course;
      }
      if (reviewedLegacySourceCourse && !hasText(actual)) {
        if (field === "curriculumKey") actual = reviewedLegacySourceCourse.curriculum;
        if (field === "courseKey") actual = reviewedLegacySourceCourse.course;
      }
      if (reviewedGeneralCourseIdentity && !hasText(actual)) {
        if (field === "curriculumKey") actual = reviewedGeneralCourseIdentity;
        if (field === "courseKey") actual = "공통수학2";
      }
      if (textbook && !hasText(actual)) {
        if (field === "curriculumKey") actual = textbook.curriculum;
        if (field === "courseKey") actual = textbookCourseIdentity(textbook.questionStandardCourse);
      }
      const expected = field === "courseKey" && reviewedLegacySourceCourse && !hasText(filterRecord.courseKey)
        ? normalizeCourseIdentity(filters.courseKey)
        : field === "courseKey" && textbook && !hasText(filterRecord.courseKey)
          ? textbookCourseIdentity(filters.courseKey)
          : filters[field];
      if (actual !== expected) return false;
    }
    if (!difficultyFilterMatches(record, filters.difficultyBuckets, options))
      return false;
    if (
      filters.query &&
      !normalizeSearch(
        [
          filterRecord.school,
          filterRecord.year,
          filterRecord.courseKey,
          filterRecord.L1,
          filterRecord.L2,
          filterRecord.L3,
          filterRecord.L4,
          filterRecord.subject,
          filterRecord.topic,
          filterRecord.sourceFile,
          record.examAxis?.replace("-final", "기말").replace("-mid", "중간"),
        ].join(" "),
      ).includes(normalizeSearch(filters.query))
    )
      return false;
    return true;
  }
  function migrateLegacyAdvancedFilters(filters, records, scopePaths, sourceFiles = [], canonicalAuthority = null) {
    const next = { ...filters };
    const legacy = ["L3", "L4"].filter(field => next[field] && !/^(mf|rpm):/.test(next[field]));
    if (!legacy.length) return next;
    if (!scopePaths?.length) throw new Error("저장된 개념·유형 조건의 출제 범위를 확인할 수 없습니다. 새 작업에서 조건을 다시 선택해 주세요.");
    const candidates = records.filter(record =>
      eligibility(record, { canonicalAuthority }).ok &&
      matches(record, { ...next, L3: "", L4: "", primaryPaths: scopePaths, sourceFiles }, { canonicalAuthority }) &&
      (!next.L3 || (legacy.includes("L3") ? record.L3 === next.L3 : advancedFilterValue(record, 3) === next.L3)) &&
      (!next.L4 || (legacy.includes("L4") ? record.L4 === next.L4 : advancedFilterValue(record, 4) === next.L4))
    );
    for (const field of legacy) {
      const values = new Set(candidates.map(record => advancedFilterValue(record, field === "L3" ? 3 : 4)).filter(Boolean));
      if (values.size !== 1)
        throw new Error("저장된 개념·유형 조건을 현재 문항 분류에 안전하게 연결할 수 없습니다. 새 작업에서 조건을 다시 선택해 주세요.");
      next[field] = [...values][0];
    }
    return next;
  }
  // `scopeQuestionUids` lists can hold thousands of UIDs and are tested once per record and per
  // row on every render. Membership is answered from a Set cached per array; the cache entry is
  // rebuilt if the array's length changes, so an array extended in place is never answered stale.
  const uidSets = new WeakMap();
  function uidSetFor(list) {
    let entry = uidSets.get(list);
    if (!entry || entry.size !== list.length) {
      entry = { size: list.length, set: new Set(list) };
      uidSets.set(list, entry);
    }
    return entry.set;
  }
  function composeExclusions(context = {}) {
    const sets = {};
    const union = new Set();
    for (const name of ["current", "series", "student", "manual", "quality"]) {
      sets[name] = new Set(context[name] || []);
      sets[name].forEach((uid) => union.add(uid));
    }
    return { sets, union };
  }
  function rowMatches(record, row, options = {}) {
    // The UID scope is the cheapest test and every condition is required, so test it first:
    // most records belong to no scope row and never reach the path-key computation.
    if (Array.isArray(row.scopeQuestionUids) && !uidSetFor(row.scopeQuestionUids).has(record.questionUid))
      return false;
    const filterRecord = options.useMode === "general"
      ? generalFilterRecord(record, options)
      : record;
    const pathsMatch = row.paths?.length
      ? row.paths.includes(pathKey(filterRecord, row.depth || 4))
      : !row.path || pathKey(filterRecord, row.depth || 4) === row.path;
    return (
      pathsMatch &&
      difficultyFilterMatches(record, row.difficultyBuckets, options)
    );
  }
  function validatePlan(request) {
    const errors = [];
    if (!request.filters?.grade) errors.push("학년을 선택하세요.");
    for (const key of ["yearFrom", "yearTo"])
      if (
        request.filters?.[key] &&
        (!Number.isInteger(Number(request.filters[key])) ||
          Number(request.filters[key]) < 1900 ||
          Number(request.filters[key]) > 2100)
      )
        errors.push("연도는 1900~2100 사이 정수여야 합니다.");
    if (
      request.filters?.yearFrom &&
      request.filters?.yearTo &&
      Number(request.filters.yearFrom) > Number(request.filters.yearTo)
    )
      errors.push("시작 연도는 끝 연도보다 늦을 수 없습니다.");
    if (!Array.isArray(request.rows) || !request.rows.length)
      errors.push("출제 범위를 추가하세요.");
    const rowIds = new Set();
    for (const row of request.rows || []) {
      if (!text(row.id) || rowIds.has(row.id))
        errors.push("출제 조건 ID가 중복되거나 없습니다.");
      rowIds.add(row.id);
      if (!Number.isInteger(row.count) || row.count < 1 || row.count > 400)
        errors.push("문항 수는 1~400 사이 정수여야 합니다.");
    }
    if ((request.rows || []).reduce((n, r) => n + r.count, 0) > 400)
      errors.push("한 회차는 최대 400문항입니다.");
    if (
      request.targetStudentIds?.length &&
      request.historyMode !== "off" &&
      request.historyReady !== true
    )
      errors.push("선택 학생의 출제 이력을 먼저 확인해야 합니다.");
    return errors;
  }
  // Original/similar families. A similar-problem set is a variant of ONE original exam, question for
  // question (the similar file's question n is the variant of the original's question n; measured
  // on the catalog: same-position text similarity 0.58 against 0.08 for a random position). Two
  // members of a family on one paper read as the same problem twice (same school, year and number
  // on both rows), so automatic selection takes at most one member per family.
  // The pairing rules are archive2-similar.js's (ambiguous sets stay unlinked, so they are never
  // treated as a pair). That module is a browser global loaded by workspace.html after this file, so
  // it is looked up when a paper is built, never at load; without it no family is known and only the
  // type rule applies. Exam rows are rebuilt from the records because the selection only gets records.
  const familyResolvers = new WeakMap();
  const examStubOf = (record) => {
    const axis = text(record.examAxis);
    const cut = axis.indexOf("-");
    const file = normalizeFile(record.sourceFile);
    return {
      file,
      school: record.school,
      grade: record.sourceGrade || record.effectiveBrowseGrade,
      year: record.year,
      semester: cut > 0 ? axis.slice(0, cut) : "",
      examType: cut > 0 ? axis.slice(cut + 1) : "",
      subject: record.subject,
      contentType: record.contentType,
      identityTitle: file.split("/").pop().replace(/\.js$/i, ""),
    };
  };
  function familyResolver(records) {
    const similar = typeof globalThis !== "undefined" ? globalThis.Archive2Similar : null;
    if (!similar?.pairSimilarSets || !Array.isArray(records)) return () => "";
    const cached = familyResolvers.get(records);
    if (cached && cached.similar === similar && cached.size === records.length) return cached.resolve;
    const stubs = new Map();
    for (const record of records) {
      const file = normalizeFile(record.sourceFile);
      if (file && !stubs.has(file)) stubs.set(file, examStubOf(record));
    }
    const pairs = similar.pairSimilarSets([...stubs.values()]);
    const prefixByFile = new Map();
    for (const [file, stub] of stubs) {
      const base = similar.isOriginalExam(stub) ? file : pairs.originalFileFor(file);
      if (base) prefixByFile.set(file, base);
    }
    const resolve = (record) => {
      const prefix = prefixByFile.get(normalizeFile(record.sourceFile));
      const ordinal = Number(record.sourceOrdinal);
      return prefix && Number.isInteger(ordinal) && ordinal > 0 ? `${prefix}#${ordinal}` : "";
    };
    familyResolvers.set(records, { similar, size: records.length, resolve });
    return resolve;
  }
  function selectBlueprint(records, request, context = {}, options = {}) {
    const started = Date.now();
    const errors = validatePlan(request);
    const exclusions = composeExclusions(context);
    const reasons = {};
    const used = new Set();
    const candidates = records.filter((record) => {
      if (!matches(record, request.filters, request)) return false;
      const gate = request.useMode === "general"
        ? generalUseEligibility(record, request)
        : eligibility(record, request);
      gate.reasons.forEach((reason) => {
        reasons[reason] = (reasons[reason] || 0) + 1;
      });
      for (const [name, set] of Object.entries(exclusions.sets))
        if (set.has(record.questionUid))
          reasons[name] = (reasons[name] || 0) + 1;
      return gate.ok && !exclusions.union.has(record.questionUid);
    });
    const byUid = new Map(
      candidates.map((record) => [record.questionUid, record]),
    );
    if (byUid.size !== candidates.length) errors.push("후보 UID가 중복됩니다.");
    const selected = [];
    // How many chosen questions carry each problem type, and which original/similar families are used.
    // Pins count as used (the teacher chose them), but two pins of one family both stay.
    const typeCounts = new Map();
    const usedFamilies = new Set();
    // The family is a property of the exams, not of this pool: `records` is only the units/filters the
    // teacher picked, so a similar set whose original question sits in another unit (or is filtered out)
    // would look unlinked, and two similar variants of one original would both slip in. The caller may
    // pass the whole catalog as `options.familyRecords` for the link computation; selection still only
    // ever draws from `records`.
    const familyOf = familyResolver(
      Array.isArray(options.familyRecords) && options.familyRecords.length ? options.familyRecords : records,
    );
    const noteType = (record) => {
      const type = selectionTypeKey(record);
      if (type) typeCounts.set(type, (typeCounts.get(type) || 0) + 1);
      const family = familyOf(record);
      if (family) usedFamilies.add(family);
    };
    const rows = request.rows || [];
    const rowResults = rows.map((row) => ({
      id: row.id,
      requested: row.count,
      available: candidates.filter((r) => rowMatches(r, row, request)).length,
      selected: 0,
    }));
    for (const pin of request.pins || []) {
      const record = byUid.get(pin.questionUid);
      const row = rows.find((r) => r.id === pin.rowId);
      if (
        !record ||
        !row ||
        !rowMatches(record, row, request) ||
        used.has(pin.questionUid)
      ) {
        errors.push("고정 문항이 현재 범위·이력 조건과 충돌합니다.");
        continue;
      }
      const result = rowResults.find((r) => r.id === row.id);
      if (result.selected >= row.count) {
        errors.push("고정 문항 수가 문항 수 설정보다 많습니다.");
        continue;
      }
      selected.push({ ...record, rowId: row.id });
      used.add(record.questionUid);
      noteType(record);
      result.selected++;
    }
    // Constrained rows go first; each UID is consumed at most once across rows.
    for (const row of [...rows].sort(
      (a, b) =>
        rowResults.find((r) => r.id === a.id).available -
        rowResults.find((r) => r.id === b.id).available,
    )) {
      const result = rowResults.find((r) => r.id === row.id);
      const count = row.count - result.selected;
      if (count <= 0 || errors.length) continue;
      const pool = candidates.filter(
        (record) => !used.has(record.questionUid) && rowMatches(record, row, request),
      );
      if (typeof options.representativeGroupFor === "function") {
        const groups = new Map();
        const conceptCounts = new Map();
        const selectedGroups = new Set();
        const groupOf = record => {
          const value = options.representativeGroupFor(record);
          if (!value?.concept) return null;
          return { concept: value.concept, key: JSON.stringify([value.concept, value.type || ""]) };
        };
        for (const record of selected.filter(item => item.rowId === row.id)) {
          const group = groupOf(record);
          if (!group) continue;
          selectedGroups.add(group.key);
          conceptCounts.set(group.concept, (conceptCounts.get(group.concept) || 0) + 1);
        }
        for (const record of pool) {
          const group = groupOf(record);
          if (!group || selectedGroups.has(group.key)) continue;
          if (!groups.has(group.key)) groups.set(group.key, { ...group, records: [] });
          groups.get(group.key).records.push(record);
        }
        while (result.selected < row.count && groups.size) {
          const group = [...groups.values()].sort((a, b) =>
            (conceptCounts.get(a.concept) || 0) - (conceptCounts.get(b.concept) || 0) ||
            Math.min(...a.records.map(record => recencyRank(sourceYear(record)))) -
              Math.min(...b.records.map(record => recencyRank(sourceYear(record)))) ||
            a.key.localeCompare(b.key, "en"))[0];
          groups.delete(group.key);
          const bestRank = Math.min(...group.records.map(record => recencyRank(sourceYear(record))));
          const selection = selector.selectCandidates(
            group.records.filter(record => recencyRank(sourceYear(record)) === bestRank &&
              !usedFamilies.has(familyOf(record))),
            { count: 1 },
            { selectionSeed: request.seed || VERSION },
          );
          const record = selection.selected[0];
          if (!record || used.has(record.questionUid)) continue;
          selected.push({ ...record, rowId: row.id });
          used.add(record.questionUid);
          noteType(record);
          result.selected++;
          selectedGroups.add(group.key);
          conceptCounts.set(group.concept, (conceptCounts.get(group.concept) || 0) + 1);
        }
      }
      // Fill the rest. Years are visited newest first (RECENCY_POLICY: unknown years last) and the
      // seeded selector chooses within a year, but a question is only taken when
      //   - its problem type is below the current cap (cap 1 = types not on the paper yet), and
      //   - its original/similar family is unused (unless the pool is exhausted without pairs).
      // So "newest year first" now means "newest question of the same type": a new type from an
      // earlier year comes before a repeated type from the latest year. Pass order, strictest first:
      // no pairs with type cap 1, 2, 3 ... and only then, if the count still is not met, pairs
      // allowed with the same cap order. A question without a recorded type is never a repeat but
      // joins at cap 2 (after the new types), and the requested count is always filled when the pool
      // has enough questions.
      const seed = request.seed || VERSION;
      const poolByYear = new Map();
      for (const record of pool) {
        const year = sourceYear(record);
        if (!poolByYear.has(year)) poolByYear.set(year, []);
        poolByYear.get(year).push(record);
      }
      const years = sortYearsByRecency(poolByYear.keys());
      const poolTypeCounts = new Map();
      for (const record of pool) {
        const type = selectionTypeKey(record);
        if (type) poolTypeCounts.set(type, (poolTypeCounts.get(type) || 0) + 1);
      }
      let maxCap = 2;
      for (const [type, n] of poolTypeCounts) maxCap = Math.max(maxCap, n + (typeCounts.get(type) || 0));
      const takeFromYear = (yearPool, cap, allowPairs) => {
        const allowed = (record) => {
          if (used.has(record.questionUid)) return false;
          const type = selectionTypeKey(record);
          // A question without a recorded type is not a repeat, but it is not a NEW type either:
          // it waits until the new types of the paper are used up (cap 2).
          if (type ? (typeCounts.get(type) || 0) >= cap : cap < 2) return false;
          if (!allowPairs && usedFamilies.has(familyOf(record))) return false;
          return true;
        };
        // Ask the selector only for as many questions as the type cap can still admit; it ranks the
        // whole pool once per question it returns, so a large count over a mostly-capped pool is slow.
        const admissible = (list) => {
          const perType = new Map();
          let total = 0;
          for (const record of list) {
            const type = selectionTypeKey(record);
            if (!type) total += cap >= 2 ? 1 : 0;
            else perType.set(type, (perType.get(type) || 0) + 1);
          }
          for (const [type, n] of perType) total += Math.min(n, cap - (typeCounts.get(type) || 0));
          return total;
        };
        let rest = yearPool.filter(allowed);
        while (rest.length && result.selected < row.count) {
          const want = Math.min(row.count - result.selected, admissible(rest));
          const chosen = selector.selectCandidates(rest, { count: want }, { selectionSeed: seed }).selected;
          if (!chosen.length) break;
          const seen = new Set(chosen.map((record) => record.questionUid));
          for (const record of chosen) {
            if (result.selected >= row.count) break;
            if (!allowed(record)) continue;
            selected.push({ ...record, rowId: row.id });
            used.add(record.questionUid);
            noteType(record);
            result.selected++;
          }
          rest = rest.filter((record) => !seen.has(record.questionUid) && allowed(record));
        }
      };
      for (const allowPairs of [false, true])
        for (let cap = 1; cap <= maxCap && result.selected < row.count; cap++)
          for (const year of years) {
            if (result.selected >= row.count) break;
            takeFromYear(poolByYear.get(year), cap, allowPairs);
          }
    }
    selected.sort(
      (a, b) =>
        rows.findIndex((r) => r.id === a.rowId) -
        rows.findIndex((r) => r.id === b.rowId) || compareRecency(a, b),
    );
    const shortages = rowResults
      .filter((r) => r.selected < r.requested)
      .map((r) => ({ ...r, shortage: r.requested - r.selected }));
    const representativeCoverage = typeof options.representativeGroupFor === "function"
      ? rows.map(row => {
          const groupKey = record => {
            const group = options.representativeGroupFor(record);
            return group?.concept ? JSON.stringify([group.concept, group.type || ""]) : null;
          };
          const known = new Set(candidates.filter(record => rowMatches(record, row, request)).map(groupKey).filter(Boolean));
          const covered = new Set(selected.filter(record => record.rowId === row.id).map(groupKey).filter(Boolean));
          return { rowId: row.id, knownGroupCount: known.size, coveredGroupCount: covered.size,
            complete: known.size > 0 && row.count >= known.size && [...known].every(key => covered.has(key)) };
        })
      : [];
    return {
      ok: !errors.length && !shortages.length,
      selected,
      errors,
      shortages,
      rowResults,
      diagnostics: {
        eligibleCount: candidates.length,
        selectedCount: selected.length,
        excludedByReason: reasons,
        elapsedMs: Date.now() - started,
        representativeCoverage,
        typeCoverage: typeCoverage(selected),
      },
      seed: request.seed,
      selectorVersion: VERSION,
    };
  }
  // Problem-type spread of a paper: how many questions carry a recorded type and how many distinct
  // types they cover (informational; questions without a type are neither repeats nor coverage).
  function typeCoverage(selected) {
    const counts = new Map();
    for (const record of selected || []) {
      const type = selectionTypeKey(record);
      if (type) counts.set(type, (counts.get(type) || 0) + 1);
    }
    const typed = [...counts.values()].reduce((sum, n) => sum + n, 0);
    return { typedCount: typed, distinctTypes: counts.size, repeatedCount: typed - counts.size };
  }
  function review(selected, request, context = {}) {
    const hardFailures = validatePlan(request);
    const warnings = [];
    const exclusions = composeExclusions(context).union;
    const seen = new Set();
    for (const record of selected) {
      if (seen.has(record.questionUid)) hardFailures.push("중복 UID");
      seen.add(record.questionUid);
      const gate = request.useMode === "general"
        ? generalUseEligibility(record, request)
        : eligibility(record, request);
      if (!gate.ok || !matches(record, request.filters, request))
        hardFailures.push("문항의 승인·범위 조건이 일치하지 않습니다.");
      if (exclusions.has(record.questionUid))
        hardFailures.push("학생·시리즈·수동 제외 이력과 중복됩니다.");
      const row = request.rows.find((r) => r.id === record.rowId);
      if (!row || !rowMatches(record, row, request))
        hardFailures.push("출제 조건과 문항이 일치하지 않습니다.");
    }
    for (const row of request.rows || [])
      if (selected.filter((r) => r.rowId === row.id).length !== row.count)
        hardFailures.push("요청한 문항 수가 충족되지 않았습니다.");
    if (selected.some((r) => r.curriculumApplicability === "RPM_EXTENDED"))
      warnings.push("검수된 확장 유형을 포함합니다.");
    if (
      (context.coverage?.legacy_inferred || 0) +
        (context.coverage?.unresolved || 0) >
      0
    )
      warnings.push(
        "추정·미복원 과거 이력이 있습니다. 전체 과거 중복 방지를 보장하지 않습니다.",
      );
    const schools = new Set(selected.map((r) => r.school));
    if (selected.length >= 10 && schools.size === 1)
      warnings.push("한 학교의 문항으로 선택했습니다.");
    return {
      status: hardFailures.length
        ? "HARD_BLOCK"
        : warnings.length
          ? "WARN"
          : "PASS",
      hardFailures: [...new Set(hardFailures)],
      warnings,
      metrics: {
        count: selected.length,
        uniqueUidCount: seen.size,
        schoolCount: schools.size,
        sourceCount: new Set(selected.map((r) => r.sourceFile)).size,
      },
    };
  }
  function decodeCatalog(data) {
    if (data.encoding !== "column-dictionary-v1") return data;
    const decode = (value) =>
      Array.isArray(value) && value.length === 1 && Number.isInteger(value[0])
        ? data.strings[value[0]]
        : value;
    return {
      ...data,
      records: data.records.map((row) =>
        Object.fromEntries(
          data.columns
            .map((column, i) => [column, decode(row[i])])
            .filter(([, value]) => value !== null),
        ),
      ),
    };
  }
  return {
    Canonical: canonical,
    VERSION,
    TAXONOMY_VERSION,
    UID,
    PATH_FIELDS,
    META_FIELDS,
    OPTIONAL_METADATA_FIELDS,
    pathKey,
    generalPathKey,
    basicScopeParent,
    normalizeFile,
    normalizeSearch,
    gradeRank,
    normalizeCourseIdentity,
    HIGH_SEMANTIC_SUBJECTS,
    isHighSemanticSubjectGrade,
    highSemanticSubjectOptions,
    highSemanticSubjectForCourseKey,
    highSemanticSubjectCourseKeys,
    HIGH1_SUBJECT_PROJECTIONS,
    hasSubjectProjection,
    subjectProjectionOptions,
    subjectProjectionForRecord,
    browseGradeMatchesRecord,
    subjectProjectionLabel,
    subjectProjectionMatches,
    finderCourseGrade,
    middleCurriculumFromYear,
    finderCourseKeys,
    reconcileFinderFilters,
    buildFinderIndex,
    finderMatches,
    sourceYear,
    compareNewest,
    RECENCY_POLICY,
    recencyRank,
    compareRecency,
    sortYearsByRecency,
    taxonomyPaths,
    eligibility,
    basicEligibility,
    generalUseEligibility,
    difficultyEligible,
    advancedEligible,
    advancedAuthority,
    advancedFilterValue,
    META_FACET_KEYS,
    META_STATUS_LABEL,
    metaFacetsOf,
    metaFacetPasses,
    metaFacetMatches,
    metaFacetOptions,
    metaFacetStatusText,
    selectionTypeKey,
    familyResolver,
    typeCoverage,
    matches,
    migrateLegacyAdvancedFilters,
    composeExclusions,
    rowMatches,
    validatePlan,
    selectBlueprint,
    review,
    decodeCatalog,
  };
});
