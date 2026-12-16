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
    if (typeof record.sourceFile !== "string" || !record.sourceFile.includes("textbooks")) return null;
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
    if (!historicalQuestionSourceUsable(record) ||
        !REVIEWED_HISTORICAL_EXAMS.has(normalizeFile(record.sourceFile)) ||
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
    return resolveSubjectProjectionCached(
      record,
      projectionPolicy || record.projectionPolicy || null,
    );
  }
  // Source-verified discovery is used by browse and Finder. The canonical
  // projection above remains the policy's answer for the record itself.
  function discoverySubjectProjectionForRecord(record, grade, projectionPolicy) {
    const projection = subjectProjectionForRecord(record, grade, projectionPolicy);
    if (projection || !record.sourceGrade || (grade && text(grade) !== text(record.sourceGrade))) return projection;
    const historical = reviewedHistoricalQuestionIdentity(record);
    if (historical) return historical.subject;
    const textbook = registeredTextbookIdentity(record);
    return textbook ? textbookSubjectForCourse(textbookCourseIdentity(textbook.questionStandardCourse)) : "";
  }
  function browseGradeMatchesRecord(record = {}, grade = "", projectionPolicy = null) {
    const sourceGrade = text(record.sourceGrade),
      browseGrade = text(grade);
    if (!browseGrade || sourceGrade === browseGrade) return true;
    return isHighSemanticSubjectGrade(sourceGrade) &&
      isHighSemanticSubjectGrade(browseGrade) &&
      Boolean(discoverySubjectProjectionForRecord(record, "", projectionPolicy));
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
      discoverySubjectProjectionForRecord(record, grade, projectionPolicy) ===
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
  const YEONHYANG_2019_PYTHAGORAS = Object.freeze({
    grade: "중3", curriculum: "2009", unitKey: "historical-2009-pythagoras", unitLabel: "피타고라스 정리",
  });
  function reviewedHistoricalMiddleSource(record) {
    // W3 #1911. Original paper p. 2 and Ministry notices 2009 (수학과 별책 8) and 2015-74 (부칙).
    if (record.questionUid !== "qid_v1_ffcfc4c246cfe45ac974c09a548ce9fb29df002e391f554db46d8407b4faa956" ||
        normalizeFile(record.sourceFile) !== "original/middle/m3/2mid/19_연향중_2학기_중간_중3_수학.js" ||
        record.sourceOrdinal !== 10 || record.sourceGrade !== YEONHYANG_2019_PYTHAGORAS.grade ||
        Number(record.year) !== 2019 || record.contentType !== "기출" ||
        record.assignmentFingerprint !== "4eca5e2a4af65521d83098808abf188d9f2ca5206cbb2818653dde5d0d5eb067" ||
        record.legacyStandardUnit !== "직각삼각형의 성질" ||
        record.identityStatus !== "VERIFIED" || record.sourceIntegrityStatus !== "VERIFIED" ||
        record.sourceIssueHold === true) return null;
    return YEONHYANG_2019_PYTHAGORAS;
  }
  function finderQuestionSearchText(record, entry) {
    const parent = entry?.rpmParentStatus === "EXACT" ? entry.rpmParent : null;
    return normalizeSearch([
      record.L1, record.L2, record.L3, record.L4, parent?.L1, parent?.L2, entry?.historicalSource?.unitLabel,
    ].filter(Boolean).join(" "));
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
        const original = reviewedHistoricalMiddleSource(record);
        if (record.courseKey) courseKeys.add(record.courseKey);
        const curriculum = original?.curriculum || record.curriculumKey;
        if (curriculum) {
          curriculumKeys.add(curriculum);
          hasExplicitRecordCurriculum = true;
        }
        const subjectProjection = original ? "MIDDLE" : discoverySubjectProjectionForRecord(record, "", catalog.projectionPolicy);
        if (subjectProjection) {
          subjectProjections.add(subjectProjection);
          const subjectCurriculum = curriculum || historical?.curriculum;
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
    ["original/high/h2/1mid/24_순천여고_1학기_중간_고2_수학I.js", Object.freeze({"identityTitle":"24_순천여고_1학기_중간_고2_수학I","school":"순천여고","year":2024,"count":22,"examType":"mid"})],
    ["original/high/h2/1mid/21_효천고_1학기_중간_고2_수학I.js", Object.freeze({"identityTitle":"21_효천고_1학기_중간_고2_수학I","school":"효천고","year":2021,"count":21,"examType":"mid"})],
    ["original/high/h2/1final/19_강남여고_1학기_기말_고2_수학I.js", Object.freeze({"identityTitle": "19_강남여고_1학기_기말_고2_수학I", "school": "강남여고", "year": 2019, "count": 30})],
    ["original/high/h2/1final/20_매산고_1학기_기말_고2_수학I.js", Object.freeze({"identityTitle": "20_매산고_1학기_기말_고2_수학I", "school": "매산고", "year": 2020, "count": 20})],
    ["original/high/h2/1final/21_강남여고_1학기_기말_고2_수학I.js", Object.freeze({"identityTitle": "2021학년도 순천강남여자고등학교 2학년 1학기 기말고사 수학 I", "school": "강남여고", "year": 2021, "count": 30})],
    ["original/high/h2/1final/20_매산여고_1학기_기말_고2_수학I.js", Object.freeze({"identityTitle":"20_매산여고_1학기_기말_고2_수학I","school":"매산여고","year":2020,"count":23,"examType":"final"})],
    ["original/high/h2/1final/21_금당고_1학기_기말_고2_수학I.js", Object.freeze({"identityTitle":"2021학년도 순천금당고등학교 2학년 1학기 기말고사 수학 I","school":"금당고","year":2021,"count":22,"examType":"final"})],
    ["original/high/h2/1final/22_금당고_1학기_기말_고2_수학I.js", Object.freeze({"identityTitle":"22_금당고_1학기_기말_고2_수학I","school":"금당고","year":2022,"count":20,"examType":"final"})],
    ["original/high/h2/1final/22_순천고_1학기_기말_고2_수학I.js", Object.freeze({"identityTitle":"22_순천고_1학기_기말_고2_수학I","school":"순천고","year":2022,"count":22,"examType":"final"})],
    ["original/high/h2/1final/23_매산고_1학기_기말_고2_수학I.js", Object.freeze({"identityTitle":"23_매산고_1학기_기말_고2_수학I","school":"매산고","year":2023,"count":20,"examType":"final"})],
    ["original/high/h2/1mid/19_매산고_1학기_중간_고2_수학I.js", Object.freeze({"identityTitle":"19_매산고_1학기_중간_고2_수학I","school":"매산고","year":2019,"count":20,"examType":"mid"})],
    ["original/high/h2/1mid/19_매산여고_1학기_중간_고2_수학I.js", Object.freeze({"identityTitle":"19_매산여고_1학기_중간_고2_수학I","school":"매산여고","year":2019,"count":22,"examType":"mid"})],
    ["original/high/h2/1mid/21_금당고_1학기_중간_고2_수학I.js", Object.freeze({"identityTitle":"21_금당고_1학기_중간_고2_수학I","school":"금당고","year":2021,"count":22,"examType":"mid"})],
    ["original/high/h2/1mid/21_매산고_1학기_중간_고2_수학I.js", Object.freeze({"identityTitle":"21_매산고_1학기_중간_고2_수학I","school":"매산고","year":2021,"count":20,"examType":"mid"})],
    ["original/high/h2/1mid/21_제일고_1학기_중간_고2_수학I.js", Object.freeze({"identityTitle":"21_제일고_1학기_중간_고2_수학I","school":"제일고","year":2021,"count":24,"examType":"mid"})]
  ]);
  const REVIEWED_LEGACY_MATH1 = Object.freeze({
    grade: "고2", curriculum: "2015", course: "수학I", subject: "ALGEBRA",
  });
  const reviewedLegacyMath1Filter = (filters, allowUnspecifiedCurriculum = false) =>
    (text(filters.curriculumKey) === "2015" ||
      normalizeCourseIdentity(filters.courseKey) === REVIEWED_LEGACY_MATH1.course ||
      (allowUnspecifiedCurriculum && !filters.curriculumKey && filters.semanticSubject === REVIEWED_LEGACY_MATH1.subject)) &&
    (!filters.grade || filters.grade === REVIEWED_LEGACY_MATH1.grade) &&
    (!filters.curriculumKey || filters.curriculumKey === REVIEWED_LEGACY_MATH1.curriculum) &&
    (!filters.courseKey || normalizeCourseIdentity(filters.courseKey) === REVIEWED_LEGACY_MATH1.course) &&
    (!filters.semanticSubject || filters.semanticSubject === REVIEWED_LEGACY_MATH1.subject);
  function reviewedLegacyMath1Finder(exam, identity, filters) {
    if (!identity || !reviewedLegacyMath1Filter(filters)) return null;
    const e = REVIEWED_LEGACY_MATH1_EXAMS.get(normalizeFile(exam.file));
    if (!e || exam.identityTitle !== e.identityTitle || exam.school !== e.school ||
        Number(exam.year) !== e.year || exam.grade !== "고2" || exam.sourceGrade !== "고2" ||
        exam.semester !== "1" || exam.examType !== (e.examType || "final") || exam.contentType !== "기출" ||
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
    "original/high/h2/1final/21_강남여고_1학기_기말_고2_수학I.js",
    "original/high/h2/1final/20_매산여고_1학기_기말_고2_수학I.js",
    "original/high/h2/1final/21_금당고_1학기_기말_고2_수학I.js",
    "original/high/h2/1final/22_금당고_1학기_기말_고2_수학I.js",
    "original/high/h2/1final/22_순천고_1학기_기말_고2_수학I.js",
    "original/high/h2/1final/23_매산고_1학기_기말_고2_수학I.js",
    "original/high/h2/1mid/19_매산고_1학기_중간_고2_수학I.js",
    "original/high/h2/1mid/19_매산여고_1학기_중간_고2_수학I.js",
    "original/high/h2/1mid/21_금당고_1학기_중간_고2_수학I.js",
    "original/high/h2/1mid/21_매산고_1학기_중간_고2_수학I.js",
    "original/high/h2/1mid/21_제일고_1학기_중간_고2_수학I.js"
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
    ["qid_v1_49fddd581cbf3371129cc83ad2723ac84a87ca6593a9b78fb8071ba25f8bef5e",[3,1,"9491f36a67ca75aa95ccf3e886a63b0e978eaff40553c59edce679955aa6cdae","1bc7ad17e665fced6ed6486b5a8f5e113072f4eecf1e65af872b17d7f347837d"]],
    ["qid_v1_048052e0bdda3c682c5c6a3339ee58ed57e9004870e93c2a7de0d207b06896b9",[3,2,"04503df17143547d4ff400e3ba0fa8b72ed36dad0ecb6b8310093d1c2729b588","c4f8cfcbc1f5e02a6b3f86df7cdea5055ceedb54bf621910e885f701c65a1566"]],
    ["qid_v1_850a0919e08c035005843b00e5f5d58ab681639da5441e0b6723465b3d92c31c",[3,3,"fb5c27c7d842ee100aff7f19cfa86690f4c0126dbceade67693d59827d21e6f3","f3a5fb4569ff3e3f1187ab873572c1101cc54839deb4f1ec62fe0440435ed301"]],
    ["qid_v1_a1a6e9f2dd92380df92f4b4fb5e51ccf5870132fd8ea53b8c66bdf8a2a696591",[3,4,"3590e1c08e5df9dcbf6bddd8d02d26f04ef3a520300fb2dbaa9f62b371966b79","f5d4a35cd9d44b04b492a152140a436d2c8bf3e9d003e4286a4ce904b6b22936"]],
    ["qid_v1_573d3db48c97ee5d0583b104bea4e0f8f749e662d84a27890c0ae35b45e91ca8",[3,5,"802a4b8b79676dcef18d617487edf78236c1ddb5e004f97a42f4e2923d705c92","56fe471719cd79cd294852fbafdba1fa11a0706727efb8010f66bff24303ca12"]],
    ["qid_v1_3d46b9c9b8052dc8866e146a39326a3c2d027febd378edb9f3a71cfa35b2ba14",[3,6,"d597fcef6d1c29ac912f228c1c1abd2a63ff9e115fca2325f09e22c4844d891f","5c801f0d46f2abe996830355633347624b124d187ba56c89008d943fd4e0dbd3"]],
    ["qid_v1_5e752bb090f4a642b88e404a8af45ded77be8761376cffea61d37a850cdcf8fc",[3,7,"d6e27acdb845061c79beeb464f7c1e30140814016fa850b1ef1d8c7d22866fc6","ae29f0324d87ce52deaea2e904b04667f92c75b608d818c20c9b2705ae0d469b"]],
    ["qid_v1_729216a626543f749b23d7c12ecda24f249a09bee26c0f880b5f559c1a2773b5",[3,8,"f61d5e5ec80b7c719576789317df233d57f5a5d0f15160d596426689d91e00c0","658bd55b6b0fc55f37b92223b2086e4a006521c6852e14141e38781e2f52715e"]],
    ["qid_v1_268a263e8fc165f75044869fcbc844d19a5ac9417c050ac4bf0cafee0e2f60f3",[3,9,"973b7db4345de108b8b68254ca93b7a686810869ab8e3a0d5756fa9db475a26c","225679c7500fb258fbb29b8f650f20615e848e0d9fd56161de4ec4e46e443afb"]],
    ["qid_v1_605216347d042468b6198e0fbf2e8c16dddb8589a96db9270b16f6e18796de8f",[3,10,"6934ea22e6fc3f0a91bf62f3dfccc4d6bd2a0641692d190df7af00ce4755a6d7","a069d7c64125b4556f61cc00d998efa07629996476b748cf91fdca896eeec56e"]],
    ["qid_v1_8793cec3722fc43d3e0f7224dc1488c1e134a7e36527d6aac277af2c3a0e07ec",[3,11,"da17652b63c169a409f096c9235c8fb7479116604a9675f7dbc654376c0752ba","d6a363b8e09dc3649c7fa3c7fc84e6e6a03f3fc72e9c697e6e8db5b3ac76e1f5"]],
    ["qid_v1_23de06e3d871c92d1899e3b96fa1610272f041ea4ae027eadc8f04440b6e837c",[3,12,"9ae3fab728864e1d40f4a1bbd35621097332673436c631c0cd586dcaa8f8105f","4490fca7cb0c444620401579fd0237a6948fe7bbcd15a7f6df0c73b2d091587c"]],
    ["qid_v1_0ab18d51d2b8454925e930c82aaa9304610694c03cd8f13265e94b1369acd262",[3,13,"ffb7335f57c76169b32ff4db206bfb5264453f3139f5e13491cbee6a7e5aca68","f153cf7e6983b3361bf609a4611c0c503b90428a797b4b20dd7bcae3b62c2e87"]],
    ["qid_v1_b81b5e6ec8a41e0aa7141bf8f25a2c5d21ada9773ca6c86d96b99665a78d791e",[3,14,"f576ff7ca742d74f8f142f4bc0e52b1c453522a86b17b155fde861d4cdd5c09a","4a670778d40b01e7a7a15876bd2b1a9b81d6b362e6fe74d0f618b6111bf29321"]],
    ["qid_v1_21f79d3c4b037c5ea361df8b11fab9f9db5c96fed657fb49906fba376e733460",[3,15,"0ba9592e95ec3b7e918b143e7107437e7dc159dcbeb4f7baaed70d672eabdce0","b45d5dc963455007697d4458d5ded83db54fb1fd9bc51bfb43bc339fde0dd0d2"]],
    ["qid_v1_ab87c9fa424d7d89dc27b7eaee2d18816ffc402b8d7df2edd11716db496e1a5f",[3,16,"d3da666e3c82d9821a820e4d2801b6eb008f36bfe758761084834aa29ef44270","039d42bf6b48704777d2f47d4f1245d7b2aba8a822f192fec0ada72f4439568e"]],
    ["qid_v1_8a1afa3936045646b185c02f546a4238337af95638b86819bbf010972793b556",[3,17,"24e5cbf58f624596758baa71d161d1e6b5d8c97c8fd288f28c3f1b586fde613b","6bd7f0f3e4cf7e5607846ee283497f6d5d8904ec95caad325017dff2ee1eaa9b"]],
    ["qid_v1_1057ea0bf939f608db1fc5f4236341cb5175fcb0fb53077cbe7d9e4f4b2886b2",[3,18,"7b8a454b1844e49da5b4ac1facbe42628719977cae55d8d8b58c62cdc8bb50e2","4ba5a848053781005c2222d895a53bd9e989726fc7f41f9945669607076f5f8c"]],
    ["qid_v1_f56069b98f95ac98177504316b0cc29068c2a40fad21956a7b81dc2e5c55f179",[3,19,"c185cc05d4cc730d22097e5dc1080dc2bb5e54aa0039b8dfd3074c3dd274049a","35642ca7f01bcfee000d1e3915dd68cd3a49ced6bad19e61446f31d7695567b5"]],
    ["qid_v1_ba1b514af2e26168d0a79d19593c996c34c0ce8491582b8ccf32e08e08167eb0",[3,20,"0486f2218d0b85363edda954a501e1b81fdc80d86604f66246cb154023803639","e7be1ceb321a2f24d6fee0d2c3f4bd8c73270138c84a2101e7ae59dce3f12f95"]],
    ["qid_v1_9969663777585530ce81f0e86a0c7aa7aca75958cd437fe3a587787e5256bca6",[3,21,"0949506807dc64fb151afd442b20621ba6de91fdf02f5a15431c5742a399b18c","31406803d5cebf72e3a88832775af4d53315b44c88fd407b8f566ea4ab35b8ed"]],
    ["qid_v1_e0230ba7ac052ff18c345bfc34e3e09adf29f7aab8f6ebba28f54085fc0ae6f3",[3,22,"0e829760a3d4ece4f620a6cb24bdca005ba060a194580922e63a37a3f25ec14f","d09f6a38b1c83e3cd99a613a7df2b295c22346097646428dcf7226b1f140caed"]],
    ["qid_v1_3fb9c1737545f0f44a4a4c74a5bff82b2aa9fe019d1eca1a4a37ffac5de6be8d",[3,23,"fa847d0f1610897cdc7e55f8e18bb54b9f8047f57fd038206774fdf2b7a6ff89","fa3b3fdbeeb533d46c4c45764c61de064729e2cb42998593ff92f17f35bde3dd"]],
    ["qid_v1_c73b2623abe7a0606e97a01fcdedec52ee8e797987138e3812d53f3fca10908e",[4,2,"2520ada09ab195220488afc7931b70d554f5ab76530d6f3e1e5ea03d3a4a57d0","e10b9177befcfd183d887c2974368b13638e5fa02290852f759837bc1433096f"]],
    ["qid_v1_c08c74682fed22d4a330700f34810b142d5d6335eb0ad0b714cbc219cc1826f7",[4,5,"a6d916fb582d2b9f12a40b4b3d9302b6dfcd05901dcaec4a45b796f518f8c63e","30cbda3097e504827169acdca45496a76a0f8f6d43ce4a8cb30d1c0ddb2a22e8"]],
    ["qid_v1_34c1f131c466e1a020b98f871c9c70cfe49fbc4931672e8859f22b7f53553d4e",[4,6,"e1aed41eec75ff79a2001f95117ff4e4b06a25faa104d7e9091eb217f19e9b5b","0ef1cb936d993747cf80ac6e461363df7f88798588b79f9ce54789bc33e4b978"]],
    ["qid_v1_04bdf2e44c96961165a97a91f84c15be6909d63bc2ea0bdf818f57260b1455a6",[4,7,"11174809379341b7fbbb6ca6b89ce6b8d6bae15478f9bfa87b149dd03ce23db5","30c7bc26f79630967d886a5a32406923c0822320789bd346f9d79cfdb5351dce"]],
    ["qid_v1_daf98beec520a1bdb4916f69ad2ede84da7c9e9b84070c7c9d6acc4fc9397179",[4,8,"39f7245a75da94ddc64fa14b8fc002c253162e19bd9d7a88c5bf7056a61b8809","7fe4754c85f2783427625b34aeea42632253e3426f6bf6ec3c5a1339e9ac8a6d"]],
    ["qid_v1_7b1a7276739c12c5c5771ef2bb8f3017cc4d1ad053aeffc34266b95533c97d65",[4,9,"a97fbbebf185a63069ba7da7a7b9277360a7ee39cfd568d2d13063a767396559","151e99130bf6f6b4f960679cf668ab98cef46d63f02b2658c3e99b0bb912f592"]],
    ["qid_v1_2e8b44b496b620c3a54ed62d3111837e0d07c94cf18e3611a7229f608aff4c5d",[4,10,"0263fd03434bd6dd172a84b1b106136e2bff8d6a26c57fb4777a5444b1cf7404","aed7be55942dbc0cbc61673ee8fbba13b82451492d271ecd9131e4c2ca366cbd"]],
    ["qid_v1_3b86b95afcd4ee29086fff5e0aa0411a6f065c0787394114975090125e486495",[4,11,"0ac90cc17d79ad3fa4d6fb12a5fc3ca6bcaa40358f41f22bdb239296af65bcee","7011fe0b55300ba2941d2441a5f57ef60b14d17b5379dcec8928ab2b12e73514"]],
    ["qid_v1_34d72f3720a89d3939cde341689dd8171ece414c1732c0676690905036316395",[4,12,"05318cad18ff34957053fb3aaf45e8ffdf9ae8b7c9e3f4c341e16de107c30a47","34d9a84058fd2d8026919a47e12631c44133b72e0c6ddea70a98b38024147c02"]],
    ["qid_v1_b038752d9036a6ff20f1ef4ae182e7980edb50e2284a8a65e64ec99c934314a0",[4,13,"5438a310bad61a2719e73337c6b2aaccb431f432a79457a14f7f72c090f9d46f","8e1c26688821801787153ab67b8f09c1a76214e49cc6ca88f4a2b0ec098dd74d"]],
    ["qid_v1_05fd766171480f625efebc8b795f5d15e9079d8b4806f93a31d3306e2b138f68",[4,14,"75eef87a6c50fa3b0768565d467fbdc181d37a971a258c8664fa402776fa405b","6d9348c4f7c7f43dc9225cc4869dcdb49cac9a8cf7e0382c961f2b14eb08d77a"]],
    ["qid_v1_3a001e6187f5fb96bb6bf14df4e62b00b07b312bf39331a9beced372d663816f",[4,15,"3b001ca76ae5e8ad122202ab96c310c1e33d5ab42a47dcf54ebc1dc77bb095f8","0c5431b428bf7567c57bdb2c3a0ef2efefb176bad726817b1092f81709c977e9"]],
    ["qid_v1_c58edeee0cfcafc36e8558a2301d191e7d24f0ebd64d0a62686524af2b9d9436",[4,16,"1398e19e572d8bd3e7172c1f474a4a60c5ae991522b7ebf036ac4c9147079124","184b9ea0f73065dbe92d2b67d069a688135823f5c1e1d467e11061898496462a"]],
    ["qid_v1_8ee341bfb3ad942d1d24899d2385c7ca49c3aba91881c74dc309d68310c6e7fd",[4,17,"90c00006d123488eb6da142c400fedeb6742bfb3b338456d993530f298368059","194d4de13e31f102c3fdab533eafecd7bcbf76e38a9e9bb54623402788803eb0"]],
    ["qid_v1_3dbd9eb130d26a5441f5c0d87e2b4df3e97aab580c49176ebf8125e87ec58b2a",[4,18,"8696d1fae2510effb14de41c106cf5d8f59ac6b22aa8add4aa2348a6267bc02e","165692dd8e118584bc9e447656f3e918c06a11527a9b7355825982a3eec60045"]],
    ["qid_v1_629c5e1e337f1c6bdbfce3a4069c3da69d2d3c5f3d71f5d8c1db5221d1319549",[4,19,"2dfdbe5aec433097cbba74a1fb490d44d7bccb0c71e9074ed5f7c387f97d77ed","bcb06f49891d31be0b0395142d21c376d8a8614b4dc984d2eea8ce8f68118a84"]],
    ["qid_v1_c1e1633bcee235a937bfaf3a8fb297cb49b9628f939199086f5aeb4653bbf939",[4,20,"63e7b3e1c60605d6548122c8de2ec0a1056a8cbcd364c82a9a437c31b702fbd2","60d5f398247e4a513a85109ade37a7bb3ce02be3d866b5c22a1cd9dc2c9b6750"]],
    ["qid_v1_aec1334e7159b1a8b395503363e62d1bd40d0f4ae2241c35e0c6867f05854312",[4,21,"162aa42a2a23cb3f598e72c2e1a6a5c32c525c3d0bf1b606819a27765e6afdef","785563279a6d9402b32fa3d56790ff01d4d5ba3dec0ca1a6adb6cb03fa0d1187"]],
    ["qid_v1_1b8d32295afe83630c3a28d0da994fe543e67b0ead6b3deeafd9b8391dc60847",[4,22,"c45124b175d361917507aced7bdb2d957cb823a4574180172548f669b41448fb","b4cca4f8a72824225c177f51bbf37c744b596b85ff3b06b1c63f35a55fccfda3"]],
    ["qid_v1_417702af420afdad51d395d52d2616fd0aec8819f28efe96d41005bd909bd9a8",[5,2,"c48e0a4b831f8914d419ea11d3db743a82ad16cd56f3e869c7fb111a48445474","ecf5857afdffca214df1268881f2f936ddd9798d4c9e5bb68f9b29f605fd04fe"]],
    ["qid_v1_40e73e5fb40208248ece1ff3f7ecec8b8f4829c3d8abee1d66cb35ea79f7d853",[5,3,"5d17d8e2c271c87bb2fda517badb11ba3de69673ce3ec219760482ddb0e00f3b","18eab710b7361c3a22d1f836b00be5c7c85c881050c8f3d80fc5ab28e5aeb4d9"]],
    ["qid_v1_1322c1d38a1315dd75e2c6011d4b038d71db79b60129fc99a77114aad0c5fae1",[5,4,"0bc23c38f23f9cec4e28c3e2b0c63b68186939549f7f4d8f844dc336eac85bee","98867ea68c99703bc7e7f5e11bc00990d74d0e60d14abb069347b82fd9405530"]],
    ["qid_v1_cca70c96b8534280ee8788aaa8153d5cb21571e2ed780e03d4491dddfdb60f4f",[5,5,"4bed5181271c23148d2517f5568a75ac7dfa20ce77a3bf989e4e13b33cf5b665","d8e24e1ee3233f8416d5fae08b33c6819d2f6a0f7f4759cc0c2b79d3685508ac"]],
    ["qid_v1_5f8dbcade683af6526cc9c42b049e3ab46ae5082c94edc537ebf1ebd05123310",[5,7,"7c099472043d96b9a972f777b1863af5dabbc77cbdb22cd0bde62144c30e7920","8492fd8dd43c3b1ed5d2f6f97c23ce4c7d4ed08cc283054b70618120f0d353cf"]],
    ["qid_v1_7aa4165aa032d37984368cf03d87b83d0dc3910a0850c713790166d4c57276bc",[5,8,"a42a1b80721941d396ffecf25936fbfc02d18703fe50bd94557f17a954651451","3b99e912db220566276374064ef8816b4e1735c4a96c377d078f0e61697aa58a"]],
    ["qid_v1_d21f0d86f5e51069d208ea51c348254e73e9a573ece442eda171da95c3da137e",[5,9,"40ef766c8c1509b031ae7d377d114657b8967fcdfa7516922924947b6404cb62","1e0801e0f38db975a0d089a226ecda08a6b5b08462ca7d5c356f4c45e921ab8a"]],
    ["qid_v1_aae3ca728f52edeb88d9e5071690c3e366ac8aaa359dce7088711cebb2c3bb77",[5,10,"5e14242dd575f47eda77e940a2c82e63b3329f19ab9546d42237ba88608d1a73","62f86217b73242af7f2c75d4569708420ce0742305521e56526a7d24187a9349"]],
    ["qid_v1_99e45f2997ea41a9f57e1dfba28381b58a96033d404cb21127779a76000ab6af",[5,11,"07562c7f3891ee79644b9572c77023de2089ea163109bfcd51e1c3a7b4829371","3dcfdc51bc3252e2dafd2a34b78a06f225c8ca2f2b22a6d875d40e4266b9be87"]],
    ["qid_v1_bed9c13099c1fbc66f0b7a1c202c898c72ef7283c40b75d1bd64b1d2290dfc19",[5,12,"77c9f1003d2154c05056d876f45b0d8c2861433659c7d5ba7208f0a15eb327b3","b163a5b8016e2795300e21587ee35af67496e2081c8e4806e7014069bc4d331a"]],
    ["qid_v1_f8b77814a9c6e6f386bd549c941ed4c6e6681d15b5c84bfee2e72bb312bb5b4b",[5,14,"466c2ae64f20f4c84c37981656052b70b9c52213dcd3b51b82a5cd2ff120183d","0d74150ee3deb958d76dc11ec4e210fa8af1527c02d197a46ba2d18e07af6977"]],
    ["qid_v1_63165c8c55125973c06f1980a56453235f40e6bddccaefe7fc7f9b70de6b7cdd",[5,15,"eabe4824ef873a016dd49be8022a09be85c172ccc8bfb9699314bd7337f792e0","d24d74e87908547875dbfb84a9f8d9ffe8a44a5ac6e17b23c6dc69ab82b976de"]],
    ["qid_v1_9b4e72c98d919fb3f8680bef465d4ce6cd12a59cdec71d005cda58f80bf1a331",[5,16,"8767d60fdae324e02f171e00d32298a7471ed4d676d762f90cf9aa8095001a59","43da5318fb1c7bdfe0f604c21ed0e3b41d084c2a2db07a7cae6aa4a23230cb72"]],
    ["qid_v1_4e923693260c0360c13ead4b149b8af0f7c025cd3170300957140b0d28c71f38",[5,17,"bc4f07af41e4184202f825435b4dea1a352c12f715f13939f6806c92e843e2af","5374d87104e5449fe7907e547faefbc00974f8624c3a43fd80eb4b8911f03625"]],
    ["qid_v1_864cff2909bab207e900d9afd09f8a77419e38d5c72fbe6a432cdaa0da89af39",[5,18,"f4d3f15411ac8444e31f0c07323859751c0f3a29d0cadee899f0378d3f341706","703d4fe8116518f3d44c82a2d8171274c8f38eb364694c62d5a54b1047af7dff"]],
    ["qid_v1_02b3e35f9c96c1ffd45965971beef5057cfa48610a705aa241a6b162059d6490",[5,19,"2defa75685e13bb0df186cf940daecb34d3d306692055fa3921704d1fe8e5af5","654315202101e04dc644739d24b8bd8cc1c92ed5505470a8ba085f6e7e1511e5"]],
    ["qid_v1_3e8db93df7958bcc4ac92ecc9cd205b2444a9692a57a88c52ae477c7fccd5678",[5,20,"4e6185d32808daa10a9ce65025841aa24a3f32fb204f4484bb48346ca8011322","69e2dfeb76ba8f345b424b0913c1e947415ab222fa69ccced50f0b75fc64f6fc"]],
    ["qid_v1_c10b447c2e05caf15b56592ffcfa267354804fdbbd6f9fd4d87fa16966fe33be",[6,2,"520dc7d42e350722b31841233c405a9fc7a333e93890a35eddf224c17e4dab5a","d65b298ef777a33563f4925c3941f43fb0e9645ae47d3f544ab664fcbca291b2"]],
    ["qid_v1_9bcb1afbde7b53ff4b7f8d8e6430b7d265d04c56fad798d3a7ecf144f94a02ff",[6,3,"dfcc3519fca96d3923b06f930e98088eb16c8dcff127968586286d7fb814d1ea","3e31f4fd6d05f6ad2433f09ebc69cc7ef363493ec74ecab1f14c09db8845b217"]],
    ["qid_v1_99f79ba79eaf85838074f86b3578d2a00ef4313e9d86365505204f2d1db80fa7",[6,4,"9f45b2dfcda95f8e870a0e9613322822c91d462236b90eb31ed363485c1c4239","a2aecb89667082671aad1c876c0cdce29873b8d34f5bfffdaaeb5bda31fbf875"]],
    ["qid_v1_4b7922c9fb4c42791dc6d4429a4602b498c21818c164e10b078f2105ba97fa07",[6,5,"241415d70183c839d757003fddb24962b4e738521824a5a4cc307975135978da","212c75b8d82f6c9073ba138e1c6880d036ea1abed6a44953aa4ff83f6f794633"]],
    ["qid_v1_31bc137dfc18b63a68d29a29b941cfc83aada542974e89c66c889d390404d2df",[6,6,"6941b912c0c6113b339966477364652ee6bab71199e23ac47ca83972920a6352","5ed7f2a080d65dcc079e35fde1a690bea4e23392d73f304a909f09b7eeae0c01"]],
    ["qid_v1_81848a268f8b82169ec89ac090f4b69036cad060811a52f20b3ee3826eb02298",[6,7,"b948c6ad92b9a57c78155688a5f70180cb8c3a671631818024b07ff8d221666c","dd4db51d6815295c766981d6b9976274eb07844f32cf30aa5b1aaf3094677c33"]],
    ["qid_v1_5e1db29ed61c960de6b796b2fab0ccb1c98594fce129978631df11c6be7f7bd4",[6,9,"2a8e9e5ff9161c6dcbaaf75fc7d2d9e9caccb52f30eb25fa15b579b7951776dc","54f5038c2ab1394fcfdfe20225adf3219a27432d7ee4b3c746b8d0c99827dfac"]],
    ["qid_v1_fb397bbe944afbc14bdd1d133e5366dd6f74f014a4dc596913f0e43f0b23c124",[6,10,"0b0f5d5fc6a930a3d3763606077cf08dae552cf998da8ea272c4e55de5022c6c","0692be663cfe27add434601957927645571f970e6fa981a94742d901fb4f7682"]],
    ["qid_v1_c7816d39246fab1ba3a4538e89a42159fd7f2507a0aa02d91911c194fd27e39f",[6,11,"0c231dc4b2ead7d9738e52094890336b9b7ed50902a899da8a70f27aa53c816e","447c8d1930761fa95e99400e1dd0188b8e69c57383903192c318d74435cc3da5"]],
    ["qid_v1_e4c981a9c05552d17d8cd491b4860379ff3c945f211c524d4e7a36c474ef92f8",[6,12,"327bed3d9e1637cbc802bd67186e918c9a71c549b2c86a7d2171cd9decf2482f","b4c2fe07b8b583c6cfe0bb07f0e15c9cc191473f83cba83f578b6c04dca8967a"]],
    ["qid_v1_3814522d2d71e3d2d904555fedd66dbbfc7229f18edb685ad8f3e15aeff5da5d",[6,13,"f184a289b7c8a503a0c6d442af5d12ff02796c8f259ffce035122adcc0454c38","46cd4b8703113254e8fbdc9f841bff547f8962b66609259883ced69aba9cdf9e"]],
    ["qid_v1_730d3b4517b8d52a9089c66751abf00baf64f4577318f90e63cc4a75eded7151",[6,14,"dbaa9b39841cc43d13e33236a54a43ea32b23d63992063925e799e4564117fbe","0f8c831c071558a150c254c794d46c0cbaf7058e0a7209f15e715a0258e22213"]],
    ["qid_v1_984d4f191172c5ff502786a3e34f2c7fb175901e06c9db519905d32f03f73311",[6,15,"65cc5d726c58abb10f399fe6a473658550effe042511baabf803a8d32eb6afa4","d95f26697ba5786894c2514edbe21c06dd25e261bf735e0532ac6f2a14b85221"]],
    ["qid_v1_5d57c5072cba777104e17c5e11a39929c7409329b65db9fdb2e9b969b95ebc52",[6,16,"2b14a9ff70680c260bc54628b48c27a293964931cf400ad7a8dac263e3adad9c","2a9f6594c9b567832a0d4d82e8639301c4716504e456bca0e95d56179dbb0ddb"]],
    ["qid_v1_e31a6e5fd07edeace59699ac162b5d3fc9910cdf7433988b93f468fb0e665d9b",[6,17,"0711449623938e203a6576d5d41fee0edbceb0572f4ffd21a45576f6c4cfc4d0","f1d90f9a82e33122185aa8f7aceca4f65b845101abed8afeeb1b4982a04c7605"]],
    ["qid_v1_aec17f93d8f12948fdb06dd58c0128f62b8795a7daa8a4126102c71cdc4d0d10",[6,18,"91a90c4cd886c568223fcdc5e2b8defee274c853ae43525031ba79dad012a38c","ff1bc6146e4fb2ac67c3496a6f632f1e00b2fddf8940b2998d53673e3f5a53b0"]],
    ["qid_v1_3bcce64b3dd5762ff62a575f172fb5d7876774c966cf26ebeacd24ba3c69aca7",[6,19,"915ac6768506258d6dedeed13901c2763c37b8e7ba7ef7f7ac68ec0e908e2222","4381122c1758dc30e4c447189986fd6e8933802a77a7f654f316d749ff7a15c3"]],
    ["qid_v1_d4c98c22ed70f2b8212667ccf3fb42932695c948407e71646f6ff85647e5edfb",[6,20,"13d2b4f662f3ed6adaa402ea84d7467185890e7b0f2c9ba048ba09bd9cb908c9","09db37257b6904cb2d7c6aaea2c635e5226c283308ef81a233da0ef692871859"]],
    ["qid_v1_c0bd8662221578272df3c83fd330d241b19a7c559b9fca69d0f0f682d4cb8eb7",[6,21,"ad4aa0684e630e1000db7e66a54aed85c64e4523dafa8e3e798112414a30544f","842e82e9eabcbdea31222fae03c09911fa700fee9f57dbdcd7a23531797201d4"]],
    ["qid_v1_c34f225515eb1033b3b4e3b106e0d88649afc0605200638f15c4bf95e61b5f46",[6,22,"0eb9c4f3819106c0096ef15e14ec3ed048596e9729cd12ffa01c3e36272210f7","4414adf58d6730d03217b98328d9280b88c3198f2330f1353ef2bc4aeaee8c11"]],
    ["qid_v1_f33adac31f1fe90364ee4d09abcc76732c360513671cb83d705a16d64c144e4b",[7,1,"24d3a2b377ff1fb8463bca7ff70b99d41066cfc900be32a9e04a78d1694c4071","a2963e9814ee1db02e1f9db600679884d6f0ce8e4c33450925d67935433b8346"]],
    ["qid_v1_9d2e339efc82af0293e4693bda5470e741aa4ccaa6af71c93224ade462cd8265",[7,2,"96523e454aacc92b4aa1fe4fa7a811911bed3ace54537645b32959a0ff4a3adb","44b4141c26f7ee3550aac078c25c04a987bcbc8055aadb00d2d2203b9a6f2595"]],
    ["qid_v1_bcb70943d7c76fcb1c0b9183e952254789d6d15c59cacfd169fe7bcedc998499",[7,3,"66c498b8e7c5210dd534b6b6cf806fdffdecf1c512e2e6ea3dc04e27dd1e7f07","964337c1f876ae1bd390cdd17cca4269994e8e02eae004b02afb710b9a161a6f"]],
    ["qid_v1_a10ba91bd167e6fa601eec58b90011841633b7877133339e8db0778a1f23c9bf",[7,4,"e20250f4635703b54f3d7c02e11a3e495cfc3021f6830a4a52df2fac32f6b00e","2bd0976ed34ddfa15bd0b59068df23dc348307782ee1757f797b1556fede0f8f"]],
    ["qid_v1_bbd996fba89c7a516f3536af1b2b4159938cbc3aa0125d2af9084d485a33fda0",[7,5,"4b39ff985a118c776a2b37fb2a723e2efa0eaae2835cf863c0ee4bcc664134e2","919118689b47bb1d6d1785497e53153e4e92ac0569139107bc321dc497b43b11"]],
    ["qid_v1_93f507d56b2aee2b1e88aa2fdd5249405692ba8e383def4d24127f0061df2c12",[7,6,"5d0b1dcd03fc39bfd4df08dbfd6e3464c94779246ddc081afad2789b25f59f08","75eee4ce728ffda4279c742fd1925fbfc1f74008a0b9588db65b205dcd55e9c4"]],
    ["qid_v1_c778baea79e5b2e6b961e1e94787a4e53ecd0d089b38967c5a18f7da2abcbb19",[7,7,"6ea4b365cc3b078ce71a0e295dad41c4f3c22ac9b2fb25201f37a68cafc1e3db","035154f111231f8cbd53bc317fc3b55e0f21ad3f9d844f78daec6bf47dc9d83f"]],
    ["qid_v1_1881cf8c8b69331a858a1cb3713d25addd56ddf0fcaa92631c0a21ea60cd2801",[7,8,"d56c2a3fb96a379705caedd7fdce5eb7aef8e2c8fbe2ad898240c44dd568c759","1cf37df6eb13a75e57ff224904a47d1b65dfc2e32f2534e50cf3fe631661e1e8"]],
    ["qid_v1_3e01432ba4d0a34fef43982d1da64e7832e2e3fc67b7765144e5489244ed865e",[7,9,"3d3792907c0f2413972df616f30f6a45d3d83dfc7840b8940846cdb733b21f57","4c8c594d5957cff7abbc57a0bfcba52245310573476b1fb1a5acb1b45b15dddf"]],
    ["qid_v1_1e9aa21b433e46d713724c668dfcbda499ea47349225d0bcaf6783f247d69cc0",[7,10,"826aa2fdab1c5cf7a9ebc3e08591c97ba00e1e29064165b81be3030b5493fcc0","064c5d1839ee4a8879656cb740d033cf3081123a18c3b240e941f70b0a0b2e6c"]],
    ["qid_v1_6e6d4c6afc8465aa5f57edda98f611c7fa442d80dfe1ddfb1be3d17366f47b73",[7,11,"143abde6ec2060e27abdd1fba8795b185d642f3d7d85433510ae3870e392fe70","286505dafa291fe89d983c04b2374f4b3c7032d81c7d368967d911fcba0afff5"]],
    ["qid_v1_4b2d7ce92e36f6962511b2dd393cf9b4717ae0a014c5d42cfed3719f326c801e",[7,12,"7c2724649f976e004f48f164856c85b52020d9749ae58e1abc18f0f64fcd2a02","aa1c38c761cf7e9c7173ec632de372ab79a8fd994a52ef484c5688ac16d81476"]],
    ["qid_v1_6dbc67c150b6408958fc307af38e907004774aba49c4862eed9715373ca99200",[7,13,"823b0fe948173ed76785d71c4364fceee18e5fb4756bf0c0239f8a490e4d9b9f","583162f39c54cad84223c9e2db7d6ace6c97ae3ebf877be59a3b336374e9e361"]],
    ["qid_v1_2af50a2de4b3569f65ffa823530c17245a9b05af048a4ad1ece106a9718808ae",[7,14,"121c45b2daa44ba9d68cf2647e74e47d24cbd72aaf8f90f9a4721bf5b4283d00","c3000262ef91f9b9934556c505b23ecdabbab44a8273e0c2121a8149c6f6c4d0"]],
    ["qid_v1_8601e60667be86bd0aa14fd1dac9da10416108b8ac9a1d47eeda3f2d326a7d6e",[7,15,"834a7137864875b92a396eb1e6d30c213505fc30aaf93f3e0d025c4f787bf619","3d8b5611661774924e21fa6a38e73151c1e10cd36505b99e5cc7cc9b981ab0ef"]],
    ["qid_v1_9ed201edd8bb7b1647ff0599c3a5006139a619869d575f275e7d58444582177c",[7,16,"8c917d7a5299cee18fa4a11700e9d95a70cfcd12ddaef43ac0618030c6077f1f","98d96482834aeade0d33f03368a32bbf12c32ad5733e807a162778a7c2636f10"]],
    ["qid_v1_e25faa91cf7933e6ecca92eeff087d8432225dd5efcf4e16b0fecde7d7336dde",[7,17,"4c63cb32e6e3783abdacd49fcf8b71ee3e6f58bd6a71f67d525100ffbdac6508","3029881d9013f8c28284d0b999c4dae8978944fc4b2f4f014d0e30ce9353bd8a"]],
    ["qid_v1_35506747e0b7579e084caea181b5ab74757b149f95e41915a4f3355363d14d8f",[7,18,"f1a4f9a9ee6cee15c8d14946ad6965e3bb8489778c62530c20b7e6544cb86bf4","a2d6407bb0da320148e18ef9883f47f417a5ced6f5fe9d1b48d36da8cfcb3de4"]],
    ["qid_v1_7b4bd252ef9bc9829968d6f4c6257185bc0102c797451a74ca868754443b299f",[7,19,"2d0321e13ea8285d331cf34641356c5dc9dd63cc7ce305131f52117abe7bbfd3","9faf34008d67475de3c4317798548112cb6991a74d979b9732aa66bf78fe403d"]],
    ["qid_v1_c8da9ab88459bab3a9bf67de76b1e0a2fcdd547afde8cb96e0168b88ecd086cb",[7,20,"48e06fd0ba136cbee56b3f045eec443c048c7b10c7f13bc6b8fe64904f6d3c6f","c120eff137919711c10db13cd8ffe0eb853359428db420e8c8bf71e0a442f83a"]],
    ["qid_v1_1dd03192ea7f4ea8699d67d023fffe7733505632fd6a110dc9ca67572995b328",[8,1,"772a9ca5c339388dbceee69e2b92521b3981386849cb9230cce7bfa4b13c855b","ddca5d8e5b0876ed890b9199d8b9b77f80f12dc8f601759bd42fdca618137930"]],
    ["qid_v1_8e7a911cff092265d274fb1c69c1f545788264f3d46e79c40c40a167c3d176a3",[8,3,"2172abe870cb4043614e1f3c3e0b6ab076e19b8a5e5f71787b22d463ed0b4235","4ad9a8da154dbb4bec2700942c7c60a2c2e7c358c580a8999a9ff572833a6d3a"]],
    ["qid_v1_71749ced1d69009ba1496d1bc1eb2252c733e6fd469c973e15b09c1f3b2069a1",[8,5,"707e946a14321f9daeaeb5df8bd262c4639e14811ef6e512516aeb70fc1051d0","a9343a3c2284e728993aa81887d11bf714e961cdb06081f7b214347a884f5079"]],
    ["qid_v1_c593d577e7bb855c4b68acb6e009eb4b2829a6702b510b6d34a359afbb01ea85",[8,7,"74de0b733b4f77a8542bfcb76bb1419a9dddea14a104eb4006449b5ce10891bc","321c3ab72ff858d2db708ae8d329586fda46e923741b64dd95fd16787fbc97b7"]],
    ["qid_v1_f6c0837b050c616942f012750bdd183131bb86c1a316ac4794e705b7515d6f7b",[8,8,"1a3f7bdb2ecbcf85343f1868cc1daf4df1c1ab0ec83a10e4115cf86f3db5fbf4","cf47268c1ee53a16cfba6db10b073bfdbad0dd609de09857536bd853704a6c76"]],
    ["qid_v1_4be9f83372eaec58a1d683d1cede997a166dafb231669f0dc63edc0e7a669ae1",[8,9,"c65be01e6861d08105373b3ec97eafeb312157e98f6b0df496508d1ea8026f7b","cbbdddd1d692ffdb693aaacd73415165293033f1d8bae5426ce5d79edafcebe2"]],
    ["qid_v1_35a8af1aaea36463762ab72889c8a603c9614af6e338d8b98b56b678b4876efe",[8,11,"15c1bba9a8557d214d6915ce08fcf3091660abd8a4ae2c536df3eb3e76df22c2","364b400737e7426c29efa056e522dc29fc64110b992853a1fbe590b5da9fbcc5"]],
    ["qid_v1_b23cdf26eabf9b07134cedad1527ac39bdead1bf8823a3d7c66ef8664205ab91",[8,12,"a6d427c3a3ee38b0ee95af1d1f3fb23e013db472f78cc49d1559c7e6139e8ccd","a0c0f4d367eac0b20833910bd497e06a68b7dde43defcb491c650ea9c3b6e7c2"]],
    ["qid_v1_a42dde48b2c0027f1a6ad73334bb2fb6631f79e8cf623b21eeaf201d477b5f02",[8,13,"7791c351c4bdefc8dd054e784fef5dbce50d487fc3bb6899b7d3363e1d601769","2093656e4be0ca411658d511171a7eb9a3c16814588cbff776c2ff18bcdc8f15"]],
    ["qid_v1_5f221a47b241e830439a1265a26246150a0c1edf9c8c8456b4024c03060eeb16",[8,14,"e08ba5983ec7f59bcc6e1eea58f489596cf2c14400761ae1935dcfd54b278b34","e2bd54a6bac3d056dc7a28f796916bc124909c874a23fa2fb8b3417630974b82"]],
    ["qid_v1_fbd09e1c97f8b5a8acbe5b6c1e12064bca3f4a09f12db9bc414c5507ca9f81f3",[8,15,"9c9ec34fefa2c6154b947958f659e9fa2b2220b68cec57931f8c27654a6528c0","82f5fefd96684ac2bd4df0532817cc3d6c0245684b437fc547bc475ec19a53f3"]],
    ["qid_v1_576b8d6e1ae2b568f9dc672c4d2ba2de71c2937a554b8d75ea49e50bff5f5c54",[8,16,"958789a7e8020203a3b7e5d05edcbaec87e5fa31158c1d1f365709fa2bf5b761","dda79d212ab056b2a50b78a122003bd0ede4320d47d2498ef7b6b22e7f92b76d"]],
    ["qid_v1_bdfa8ccaf785a3cd031d45ffbec0ad42b01dc3927d5e7609b26500cd9ef6a6c3",[8,17,"d155a281569d1870ef75674e24f7444857170ced10d9c1aa8561f660e98957c6","90f34cb0894145bba20b7c6974132fd6639014ded171a4ba4aaf23f6038ee627"]],
    ["qid_v1_b8792c353ccb0e128b52fac6e8b4b478c6c8e3cbf94514bc7631bf8eeae63f4a",[8,18,"633a6ac95e12e75cede8b608f0d8e1d094344dc9491930a46e916999e211eec6","141142b657f781dac78114c307f2bc2bec23252f02929b4c8d14251a1690b4f1"]],
    ["qid_v1_3719b2ea9d5c0a99af2b92750299c5801fa94542f6f8ca15ab9cb8fc765984a9",[8,19,"5730968d57106dd8a3f1597548162f146c06b10caa1a8a2cf90e35db526c9822","9b92ffb7fa1749fca2549f70a84df61e17f5e735d62a6709708084305dd35d87"]],
    ["qid_v1_2a3001dcd5b5604ca6528dfaad528e4a1b78d9ad6e0c32951cd28e9938e119b7",[8,20,"ffa6eb99d55faf9fd04a6ffb4df455239f45892bd6a6485ea257373ff0992c3e","7f83acf9190b8aafb11020f44c8f770ad20e78f210e8ccddc52ad0c27c4e493b"]],
    ["qid_v1_811e6d7a7cca1f4de4f37479e73c12db2beea96f13000ed4b8b9c73f6a8fc9ce",[9,2,"6ad91e52da3ce026b1e8483f03925a1337372682c224c5967801e3310826b96a","d0ac5a61f107499277db2323cfe7d3c08fd6a6f07e967bdea5f90705f58baa50"]],
    ["qid_v1_f0b408b55dca58fb8130966f86a87bd5a2a2457f5a9ec2e441e1b8533134977c",[9,3,"f9a4b0fcb69d88aa299a14322f0b4e3b2bd83f9728677b13a189467afe2f142e","d55aed5a57dc1903378346a8987333afb34a1b080c79760e92aec3b4f02a655d"]],
    ["qid_v1_b2b97b666a03897e0ee17181ad4b0fd1ccc329c9e1595e22755253f392902864",[9,4,"0d4a0baeff0eec4d8065d07a7cd03dd9526de5dfbfdbadbd66b2a8890262f2a5","5b85bc4e6d2c133c2cfca345289719440ae99e78d7e1577fe7b56b7cc22b2566"]],
    ["qid_v1_7fbc2be733e748a99727506e4710f99ff50ecb9f90d906ce1cfc9379abac2bcc",[9,5,"b5d8a6a6536e8b29a64d8891eb373b4465a544fb0dcb219739b1bf12ed514f5b","d438e97a57b47373405086f6cf32dfd86c513e6dacb1b2e5b27fbfd6dd4ffbd5"]],
    ["qid_v1_ddc897a5067692b93bda66bc23abfb242db24eb7f894bbadcdf3ab4c883807ed",[9,6,"1f2f6021979a7ffd69b91a988e8e396b7fa9d4e4fccd08c1cf598a2191ee2fca","acb20d7cd59260f421b412c48e5437786c09af05fe0e70648e88501bd20c7fd8"]],
    ["qid_v1_a80d08b2758347c4119092a837671ea3f04a0d568a3c8e81cd70a7dadbbb97e2",[9,7,"cdff01d1ef6f9f76f3345b01d552fc558f667cdb6ba865b807b22c5b738d6f8c","f32004e92152d9cc77536b2e2c709f481b34b79d93c0a3dd4af17ef50d495c03"]],
    ["qid_v1_34d193378cbdfa59fd4e79df0706101f82095ffafbedf12e20f2a922f55feb1b",[9,11,"4ac1567eacb3411f645995a15c0b5564c6dc642f74bb1e56356ced8986f39407","986d783108d781d5454be90b269ce8a32e6700944bccd67b919cf2c31bbc1893"]],
    ["qid_v1_4e56e5842658670e7d5a7a1eeeac73fa25667eb85459dce928b458291cfe22e4",[9,12,"fad6bea296d24887444920c7783642713ca5c6e8f6e7e9a8ce17cb2fdb8ce5d9","64a2d8092bf9ec21fec26df278ceafabca70303e64a45bccd0487aaf21f73b36"]],
    ["qid_v1_348c34e0e850c59ad30c3b1cada2356a8f7b7ad383ec200aca80999e285d9b73",[9,14,"9265d4ac1717bf67b10fe98ff0d341d56e33e04b62016840196bf3618cd96cb3","097094118db52e8997c5000e0ee7eb93de177b0c08a81f6d1d806e7747be6868"]],
    ["qid_v1_0625a7b2ee814cf2b0502fa15494cfbda0febb8af402666316132b0aa11592a8",[9,18,"e95d9b46c8a21023456d6cb6fb16565045edccb59221fb55b498b4c7b0d230ee","8e887a307763e9e6b00cc6eafebfc1352cb6021c7d868b35b91dcc9ba6672d05"]],
    ["qid_v1_8ae5d724d9d86c3168424aafad08f6ba4a0024a16f3ebe15dd25d270a31e5970",[9,19,"2067e797ce5e2daea6421e46ca9568496a73e13af3f97bc8e9d6d49114975dfd","6516f42e9d66d345c7dc64725756850ce85862a42ff0185621fc00d9e4a2ba28"]],
    ["qid_v1_9889221533727b313c3ec4682e811184ded1fd3129514338b8e4ec4ee4e1178d",[9,20,"dbbf2c1e12b625df6aa22868b4bc254e11da5c9d174c614771ffda2bad5f83e1","09d1e3b38aa047f54442bf7e89a229ecacef552dae74c9eaf2c240553ee4b748"]],
    ["qid_v1_413ede7f8c31a437fd6565601beb5babac5c06cc4358dcea2d534945df255aa0",[9,21,"ea8cebcc6722227c43f2ba81ebdcdf97ca57da02e085a95480b1ce6e4052f40b","9813e580801ebd04005ce94525ae723787e2552eacdaf9623c13fb043bd3b268"]],
    ["qid_v1_01da163c345808f30b49a77db1f18a56e1faa8d78e07bb5f25e39c524c6055b3",[9,22,"615e43354fd50b3964f845677943c47bead6620a395a0c8701f9031bfd772a72","d396b63bc39ba183f20872315bd98ddc2a3ed3d42b32d6e25c6d7f9fff294767"]],
    ["qid_v1_fa78b85d2ebade80dd0bcd744e40f024bfefb9d3a48950d31135dcf78bd5b457",[10,1,"0d357e6228c161f2b667df2f60482d2c18256e0ba1e07edb63b1743d0d636852","d913acdf6602c3649549f237a519f85d85380c3c8cb5a37b22a6a3d2646cbc86"]],
    ["qid_v1_20b061b276923cadcadd2392aeb179472a6b98bc75ba6f111008855caa103efb",[10,2,"70e302da645533e36e0feb013942e96af024b6a9d9b2e8440465bc49625007e9","4eb10cb0dfca85d8bdd3d9e3fd35c54bf71814f7cfaedf1cbb1eb35bab3112fe"]],
    ["qid_v1_90499b01bfafaf78906dde6041346562180bcf97cdceca767d3f4c32556e0c5a",[10,3,"53e3c7c8a91e3886dd4c07adba9f561bd530f2796fa883db77a6038fbe911474","01f604d9fa46a901e790c50c6714792338f34cca9e925c29e43909baf940e4ad"]],
    ["qid_v1_c9e23bfccca3dd290b0ef79c8f39c1894e7024bd2073ca83d5f4b3b7591b4688",[10,4,"662863c8281185f389cebc4f9e27830fb67b17dfb4b142e8f28909923d5583d3","9d3283af3b75d573e168a76877e897378bc066889fc5ec93a4f284f9edb47091"]],
    ["qid_v1_a4973928668e9d5ec09083253a91a4d3a411bfbfa79379146a63191335d5e48a",[10,6,"1b0143343e39f4734834e910e2457eb91172f4944ef00c2473c9a53eb5fe4ee6","b6e2250bd91d6a8e4b82da7650dc2085bb1bba952a644615103ddaea7c63d5a0"]],
    ["qid_v1_16993743ff50fd9136383df7e7448940edfb6c4af64600158768b1f4c294992a",[10,7,"9ad8fea25ff481bb13271a15b433160a92a1ee658ce03db69bcbb62f89e2c282","ea3d018033b1aefb6181a45c9016fa48c809e8730c0bc17ac0df4f1b08b9d699"]],
    ["qid_v1_f71f19cb1df4e7ae495d8180a3711a60852907a5565233794b77d567f3a7a67d",[10,8,"af4e82259f357ee251e7a3839af68dac262a4f32e111e7adceac382a417e1e31","8888b65362c1a2fd574e74312f9039b3d572d7e285d8194454e30846c33a8311"]],
    ["qid_v1_e969a8c1b8c01119ae4e4e257fca9d43e242fbc1b3490427db638497c49b7f25",[10,9,"c822e0c8719e341b5a24d6f4d13caed355ccfb15b87d4ed31cd7f20aea2e0d63","d6d39e98da3e095c615f7c88e5d21ac5d39426114e4a702a0e28da6da77d4ed9"]],
    ["qid_v1_8599a707be7917d3b637706d3bc0607b60d32e41e1f0f50120fb92df233982d8",[10,10,"854c5e43884232448d0ac246188bf5f2c5fc7d1a386cf378fa5cc69ef9d81cbb","23a58c85ae7dd102d5a023accb7ae59899848902d7b5a621f073f85d05b6e991"]],
    ["qid_v1_343ec4d76b97e23ea8563974d5fb6aaae19590c6c84814c0652b6db477dd9321",[10,11,"83fe877446d44bd2b93495620d5f72d5ebf2cf66c848ab6f719897707e705557","5aa40497039f231fc374c352e98e3d1f647f04b836c00f952e3629c413f9b15f"]],
    ["qid_v1_31cdf2f522c984eae803d473b2cb4837c2a16710ee323a86239148bef990be40",[10,12,"2e1df4fe94139fc6eee01e1805ce53d2ff64fe95e614514c72f35b9ecc263b06","b2b5b3494a570747c274c320d46a3c1395490fef25fa5f30f101f78337e813f0"]],
    ["qid_v1_698eeed76d782c76073dbbc7271af8b1ab38777dc5069da9c40a38e2ad9cbf16",[10,13,"93c7e42e143a9ba4facce34633d039ec04476baef402ad8ce26e8e30ba4bf02e","72c4b7f7b3326acecd85b02b94b8326a560960c0e3f701ec9aac9635e57b28ec"]],
    ["qid_v1_10312008a3cf0fdfcc6627f0fae57050114afbf7879bbd39f3c1287424c5057e",[10,14,"cb85b2d41e29fef73b62d4ab8442662dbcade77672a0060a96ea6a320ca5c163","2fbab3df52fa723822b902d0c4bfca28e25ef980f74e844bcccfaf3db9c496b0"]],
    ["qid_v1_2753aaecb535756fc747f932c31d3a87149d51849b41c30479e85abb9ee109d7",[10,15,"6463784909a213ec1212f3bc070c5f7df219d3591054fd2284748944cea3aecc","1f4debfcb30a723f4a331fa118ba45ce39be6c47f416f8ca21099e1e72256d57","e57e123ddec1ce7afaec2325afd5dcc7e56d4dfd7bf7df1b8b95177de33f666b"]],
    ["qid_v1_0ac44dd1a0df005ebdf7bc688164475ffbd79b9e24c9f44c21ca071f77afeffc",[10,16,"285a6d5250446257abb12bbcbb664b4a1aaab7835db9161fb8f4ece0294feaff","cd9a4e5d050db8f429d13976249e86d19343572a845f0b8596f089aa9f4f4e41"]],
    ["qid_v1_cdd9be50c8095932925054aa75d781f7923e756fe8ff3a1c6bba223c92814d63",[10,17,"e9e6d76a67f5ebb77b8525d3faeeb95a1a035ecc349369c9cc886ad4a2bf0465","ede20e3f1515573a820fc8ab1a1fe64a34933bff68e090447ac3fe1a5cf9fe76"]],
    ["qid_v1_2487b722075803386c799916fd0f68af99335bf6a28a159594f4bffce1e5498a",[10,18,"17703257b1885110d8715605c5e2f182db4bfb4825a431d6b6a3a38697d32ed3","ceb67e8d8f396f5c43840887190c8b9975cf0b9171435329474a8289c70f0d18"]],
    ["qid_v1_b1387efd1e7c164df6cc047e13fc7a77cafe10be83dce51b048fb548681950bc",[10,19,"d61835026d701e7c3bedd0437d3ef315175e02838f700d7dcfc2b5444e4c0353","f7d48d755242d70422a2030e55d447d70509331f8f04b3a1286c0ad42a4e4a32"]],
    ["qid_v1_57bc773129f49b9b0ba81a798846508b0b04c9c98a7a997fec4e17dbd907dc32",[10,20,"a9ea1e47d157c5926edffc7f369395f195b7a064ef020c15b585e81b672ad9dc","37cf803fdb22c363c9f05d37bf2756861f9ba01639b738a05fd966d25cbabf31"]],
    ["qid_v1_cbfa666924c8effdaa795092b6e7b7dfea035d51f5169d1e9392e9a9f91105ee",[10,21,"e773b7d5feae03bc1f35d7918a6563958fe55387d073dcc9a586b1519d1d2493","87898cf7bf87f9fd2ef7d0fa5e397ca470215285e3955a8ee400705686404f30"]],
    ["qid_v1_06369c9227d39fbf132a5422a9618e7cd16169e3730d539e4542e798b21ec3eb",[10,22,"cb460e19ceb0fde52c3df82991bf45e7099d18295a3131eace1077e95a57b3d5","329b13a83780534447f67b355306a260eab8d4132c8939e0929f4d08a4f3809c"]],
    ["qid_v1_be226236bd2529230c0b9c6e0c8bd13f542656d67f13ba6337fb90a935471bf0",[11,1,"32b2543a12c4ac94f37872f5fd411c3132fed185324daf04f57ef479fb6ee51d","024b5befd05e4e1f3d51cb1023c57652ba330b296e894b095bbfaa498a6fb3bc"]],
    ["qid_v1_8112801447c85b9d077843179844319494b05f03d7b38157e2e1f4f8b210feae",[11,6,"ff4f3ab6db9669f9cab83d84cce8142042b5d7dbf6b56ba0a4fd8808e86c3145","2b33ab20879e55620d1595c3949b31abbf58db6410f12a93f2033a5489cbc8a5"]],
    ["qid_v1_5800c46d7abe99f1fcb3a7255510af202e540bae1eeac21070908bb3b9a1bc19",[11,8,"58184315fae4f53d4c628ac57705089a2d88abf3277f4de8342f09115fd51e37","f0683a14dc4e4682efdcbf789b2cdc81d13eed6eea365a833b124b6bc272e73d"]],
    ["qid_v1_b38fc6dcce77579f93279d8f835d0f4b342262f6b0880a031daec3ae9238e72c",[11,9,"cac41fbd5da75a93fc3b18903c00af4abfe70bfba5cd6b2a23dafd7b4f2b740f","56ba6e372b8d2eae2db8e95ad952e2dfedff79a2c13a187d7c937dcf8e5bdeb9"]],
    ["qid_v1_5db96ddc6dc16c68ee27e6fce63207558a49c0800e45e96762c48ebe39ad82aa",[11,11,"58e679388a0890070cb11fe83e73261b7ed20445455718c562abd6db56fe1eac","a9e4be5951754af1d4504db7c3d1f7d035c179efe0c756b9b41c6eaafc20a8b3"]],
    ["qid_v1_62b89819120619ecef060847c29891d1af154b3575cdfd06ecbc8620e455a23c",[11,12,"d7dfb9d49c93e62dea8ec4632369b23762131b7a69560982f306cf357124dfc4","686f2cbdb00400970d0a66b7031533295c8414bd2546209812e8895f5f009dcf"]],
    ["qid_v1_26f153c183c2712a2e6158766741f338ce88d480571efd23ab552e8b4c8c10eb",[11,13,"a3564a39b06d081533616f7afcb5e108d43aea795be11c31d1e70cc0da90f032","72d0c4281a5fc7e51166a4ff1e69ae5cd7e4dc4f9283683bcf17d8bce0fdfdd3"]],
    ["qid_v1_30ebf237763e9c7ba4ec7dd98b69f80d1abf8c982a4fbef9c02281fa4643a494",[11,14,"806d5ca6718a1c5f6408a095aa4a22206bd86c4094e6de806b912d63de078091","af82b035969841fce2c8701905cdb126353a67ded0a629c5d363ed3e8f743ab2"]],
    ["qid_v1_5f1e4c81281cecbf8b86ce15b92d1aac7e80303fbc701ed9ff5d8dcfc96c57bf",[11,15,"e58014a00f720a5fa6ba24e1bcc783c54bd2b3f263b234b034be62700e944e41","1b569baa37e0c0fc491d8cd800358e0c1e5acce4a32bc0730cc8e5e9f3222e00"]],
    ["qid_v1_c7010d15bfa1d8657b3020e05263774f5ccdc3cf1ee8fc3c0ebcc859fe4f5031",[11,16,"3b357b5c220b787ac9c73dfbd8b8ac5cb6b9f796dbc5f0ff6036d70591d3a0d3","4660e07a15c7aa41c2090eee84bbe5437f9e0c03eca5f189363e838dee4a99fb"]],
    ["qid_v1_074290838b5aad609c90cb825c7642b2b9f54163101113f65d3574f6a8496c6b",[11,17,"4bcbc939668108267b2a6f93cf98ce61f5e8492785fabb2ae22325f7cbda2d38","e627b18d813934e36a73af43ff6f42559ef7418ff28d204ddaad4a344ceb36af"]],
    ["qid_v1_ef610b1fd3bcfbb988ab542356fae198d15c75b5a987a818da1d221e807a2de5",[11,18,"f7e97c3d2f21c7fa24c75d1d311a34ba2f48d806f74c147f40d0e62abf36244e","5fcc5b179af8f1dd8b8f36530cda8edf38cf63bd0ab3e2ce04b7dcebd778be85"]],
    ["qid_v1_0174cf3689a16d42bba2b79c9558fd611a92845e0846b8c4e12c39a5bf94687d",[11,19,"f58272377698ff6e2ab44cf64cb0949589be15eec5256353914b3171791a8f90","913046ca9e08a5c355a10d99de9c267722cae1b79865d8932da6b8f2bad41102"]],
    ["qid_v1_30657facabd6f97a38a576e64098c82f8677438a942fe5cdde2f9345e43319d4",[11,20,"a29a545172dd68846d5828e765890d3a1863849bd1b490b66f459eebe6ec24f5","44c88a6de8820cc9234d33b639e9edc8bdc2cfc0c489eee5413165e549e73e70"]],
    ["qid_v1_92d6f9b5dccbc4846c63855910ce246a845f3583dbc3b5011ad54603907bc735",[12,2,"cf74a028a20b3bdce4375b5eb37da8c63e09c8799ae17ea0e68527ee143cd149","f6cf2800b0e84a7bd13ab8d933db45d2779460c815825229237529913c1aef2a"]],
    ["qid_v1_b81244311fd9efe836b4af0f70ea351cf4b73cf234d9520b7c3b9b5571a9fd11",[12,4,"239be4561f9de40dfec6ee9afe6d40d5c23c3d6b54a56e2fe5cae0dbf125b844","4a327ce748b7dcbd35469b4e90bdf59948f3911a6e5e40aa6587eb93043db8d4"]],
    ["qid_v1_f7a223e78790b8e30e064af072f23d849c01485922ada176a98e34af88b2cdee",[12,5,"2245a5b7fc241cb0fc5cd76f9cd3e31950512b2954a69dac5ac703818268c19e","9703d77d448a8c3895cd55cfc0b0e7d6ec8bba7759e79e25d90d0eb73f2cd431"]],
    ["qid_v1_5be641323f7b4ae3db81fbfdf71dfe7c687a1501c81b44b042f762c863a78dd8",[12,6,"437f8bd5cde841310ac1bad1a8bf1a1dc79fea127e9e73a62cb2dbcdec80af6c","a8b62ba886aa051a7fce16e99c9c83c14ce2bf7ed8de578a5b3c1ffaaa70f051"]],
    ["qid_v1_61789b9da3f5973c3969e8c0141ca42365ce0df96b4096e0bf2dfab2e1fc8718",[12,7,"088c02cfa694116f0c287e0113ec9c5e3ab47fc0aff575b4f0b4807cbe5d8850","06bad988ccca497e05f1b563188a89a2135ebf55e6f21a07548338dd5c829b46"]],
    ["qid_v1_fdb544c70dcf0c6561e80fbced939566f2061733e79349d84b4ac69d95ce1ed6",[12,8,"faa3ac5a1d811c71963bb00244466ef5cb5456d983f5ec79f7dfe788e482223f","e4d1ca0e874b18b01c502204c1143499c384a663cb8a6954cbdf4e6aca413c39"]],
    ["qid_v1_2770322c28ef82cb1ae5b0772e346c83e30ed033edf6d5199e468e3b6fd73c6a",[12,9,"3966a0fec0f5d99d29c561ff7b6584375bb2eee0c426ce87df3a1df3236522c3","aa686d41015998d7bd2ac3f3e4c664a106f1cac8f046800e68dbd450b2824eed"]],
    ["qid_v1_271565e1f64725e0dbf9223c4d10572aeaed9647236c89fc3d165e173e557388",[12,10,"0eb0fde2e2a307b7c37c194418ef4c427b336e51d7db97941d5aa9b23771458c","8e1427a7ba61a18988894bbd24edd7b528d23ba4bde9ed23d2a161952f6b0a28"]],
    ["qid_v1_06fab2dd30bdf0ca74712ca9b6c745460081dadaf8dd0e75699e949006432a8b",[12,11,"f2a287cc72aee4170d349b639229b8ebcf8c51d5a143a3e0073f9b61a0e42267","ef7cb6e00eaea6ef5681a972f4427782161b8d813356a7ccc1738b306c414068"]],
    ["qid_v1_05ee0628d04328f4747b0ce9f13f35b8a6677c8224a3c72ddc055b9ce9c3db32",[12,12,"11dcd2dc1cb0e5660b40346aefb48be2f451d93778701b26076e107b6841419b","2ced92b85085ce1432a9a8368cc54afb133ee97ab78dd2257513877d169b8562"]],
    ["qid_v1_7aa65dbe9c993d00a10acaa6773d3f64ea3ef01d0f95685d6da3db21f509052d",[12,13,"6623d485835dea3746d5332b2cdac598ee2f43998eceea46a5f5f4090cf62038","4e1b4ea71826b8e685f7f451423394abbe1c91cccbe62f7140c1927a1818d0a9"]],
    ["qid_v1_5c385285f79a008c072906d46d0b384a9ad567bc2789a49fb72fb68e9abbd4cc",[12,14,"eafc9c4d8e5e586fac73e7c4aaa959e2548fd9a690b42316bbcdee72b6250448","95a20094e43785451cf5e57df124fbf0c574ad9d3e83483cee0103b50c0ce044"]],
    ["qid_v1_6033e30f05785acba231098b43cb94ecc219d99dfd05cdd709f94a1c8f6c4f68",[12,15,"4c56b2fd5e96fbb84b50678d954ec08e6b2bedd504377e3314b8b35783118d13","e1f517567fac7e7634cd99709673aff6fe2ea11aa09fcdabe44891b97353bb33"]],
    ["qid_v1_2b435d4ae66e59c2d0840ea3b51f17caf339cf6e0fa82466e07d55bceef9e74f",[12,16,"14ec512eea53f8e6deca80f314e87014698e52094878a141235bd2a26fa34b89","59df8094097e2e413b0a87fde07e4c99c0b01d06bc541a537cfccb678e0fb8ab"]],
    ["qid_v1_ee6aa636b03444d2002cdbc60adbefe8e11439c7e40f9ecebf4abbb3f18daf1a",[12,18,"f9e73444949047b4aa83f0c4637eae686f674cc8ea929ef8c25b21c6994d9a79","a69d0eafd94cc6b9af784816b0a64685202e4a34a78462f07270495b6a657d3c"]],
    ["qid_v1_103fda210f3c0f789bbe35a72dd7265c18ed25a1c14cda1c0d8fef3118e0a97e",[12,21,"d0cadd2cbda7e1d84c32f6329f51815a869e7d727e9f38afb6dddeeb52a6bcd2","57c3ec4a51c92112dbe6133150399058ff45b76ac2886fe58be12eeaa4a77f46"]],
    ["qid_v1_7a045acb6d0a70db60893dbba4fa10d94f261c89710017f0ae1d94804d90a2d4",[12,24,"7ddbd11907f651fd71708fc2e580a722194b458ec5971018bc526ef0a05b7462","5bae755dcd758ed4d3de05cf8fc4389cf44577d7f2ce623e2f19a83248848364"]]
  ]);

  // Evidence-bound source identity for historical records whose official source standard
  // course and unit still agree. This is a general browse route, not an approval or unit overlay.
  const REVIEWED_HISTORICAL_MAPPED_EXAMS = Object.freeze([
    ["original/high/h2/1final/21_매산고_1학기_기말_고2_수학I.js",2021],
    ["original/high/h2/1final/21_매산여고_1학기_기말_고2_수학I.js",2021],
    ["original/high/h2/1mid/21_매산여고_1학기_중간_고2_수학I.js",2021],
    ["original/high/h2/1final/21_순천여고_1학기_기말_고2_수학I.js",2021],
    ["original/high/h2/1mid/21_순천여고_1학기_중간_고2_수학I.js",2021],
    ["original/high/h2/1final/21_제일고_1학기_기말_고2_수학I.js",2021],
    ["original/high/h2/1mid/21_효천고_1학기_중간_고2_수학I.js",2021],
    ["original/high/h2/1mid/22_팔마고_1학기_중간_고2_수학I.js",2022,true],
  ]);
  const REVIEWED_HISTORICAL_MAPPED_ROWS = new Map([
    ["qid_v1_163858e6969230c2397963c3147843c1467dfb0337cfc46cf7dc6133ad5635af",[7,5,"bff00b2cd343b335b86ac943180c2dcebbdd2748b58d8b390aeca51638c08f44","b8e87bcc2c4fdfae251bde2986d8a8ac012da65b1e43ac66f05733d49298ca43","H15-M1-03"]],
    ["qid_v1_366defd9effa82b08328c3d631fbe9fda49efecd6ed16e10752deedf92dfcbfd",[7,11,"023ae9480ed8576e79c7daf095e1b68d24d22f99ebea3bbac9beb932cd30801d","3245c6695906cab14c94b26527e1a6dc541b5ed42db9827e5bd8b902698e9321","H15-M1-03"]],
    ["qid_v1_88effb94519fc100ca6e2b0b212a3bfc29b7c90478f9638d7f012313cafb8951",[6,1,"dcc14367b2ba3d18e7ebc9e832d3fc664e64e75fbe66af599abcbf494c99556c","a120e5d155468fbfbff994f097ac2e4961e23c16298fbe6e4ca8c341b601a844","H15-M1-01"]],
    ["qid_v1_8671bdd760869ddffc5f1a67012f3e59936bbd344d09e39dda6f17beb344fd12",[6,2,"ef1f3df538f42db749426218a135c257cf7e51e734258b326c863b29e6d26470","c957bed81cbbb4f1c46cb646310bd58a1280cf21d660ed4d4c768a306d1a3d1d","H15-M1-02"]],
    ["qid_v1_9f51b429a21d2821ddb88240887653a2e4d008d0c061d0e0633c7a5d12923f1b",[6,3,"249b6dfca8a5abcf38e733fa963429d938c1ddf411aac887121f195fac3f394c","eb30658e332b2e92eb6bbc1fc87357a32ecfc7d3509113b8c4cc4558563c56fd","H15-M1-02"]],
    ["qid_v1_350a7e3958403d8751de28266c85ac85b682278bb5aa1e01269caeb50701803c",[6,4,"b005cb05298db85a77da564120e598f6cd967f30d188e878c05f80048ad65f6c","60b1b78064eeebdace8edafcbe121072f5d3bb43e2ef54f0bdbad8a9bb6535f6","H15-M1-02"]],
    ["qid_v1_723be8e257152d351b580daef51106ca04a69f9055ca4f9b821fd3c5b1fd5866",[6,5,"c05d07f18b2b699bd39130813d557dc2255555a2e95df619c7a3bdc49f345c36","1e2eb049561442bd95830811c0c267410d43a5afccd7b0761966cb5dc36ebb02","H15-M1-03"]],
    ["qid_v1_ed4764bda77bee91c22d24f949cf177aaae7f9586dc3e62b87d317e970a648b9",[6,6,"85d400452414122ed18e9cdaa29d1a2ea247892032ffbfe8edd990d4443c3cfb","159a0673bdff4e5c57eee89e57f7d246d7c9482c9958f596dd9ea4fc26dce25c","H15-M1-02"]],
    ["qid_v1_956a58f6685bea0d9778d3d052f9bfac72fea129a5102dc8a94008f8b74ec169",[6,7,"b365fc81b1ab7b32a1fed4dbba0c8353f56667cff369f23c4f8597298584c691","e7e1da024ea75181160cb960489792b66fbaf8df2cb643476367ea0c018db483","H15-M1-04"]],
    ["qid_v1_1f90ad44a3a09b0e9e03a7197abc30494d5122f5c6479b1935479f887766dc70",[6,8,"6b4c6246661cd219de0116458c1418d2f5b6fbb94a6d8e4987f204af5b892d72","96ed4bb83dd3282c88e5a29a48db089db233ee1820795b0c6d0d629c2aa781b0","H15-M1-02"]],
    ["qid_v1_36aef0eba9948ce99bf8d4bd360f4ffb255a4c0c7ccdcc5889fd695d954db0b2",[6,9,"6409cb948eb8d9df9aac7ee05de342805fa5b7e6c1fc7dbe5fd7e66e7676630b","9ef4bbe1c5ff9f0e588086d3c3aa0402cdad7cac85b2bcce80c0c7da379c9ad1","H15-M1-01"]],
    ["qid_v1_ac1176f95925bafab846088772ef7ab822472cade7ce0e9032073628f0b5e601",[6,10,"eadb7024ff8ca824283ae2657e661f0bf921f78c184a6b7daacf6be5740d1dff","4a3bcd87869d16c1212f2d57a43ab029bca372e49edf4b7d4f59fb642726c266","H15-M1-02"]],
    ["qid_v1_76e25677c385f4c913503b10ab9b3084c59eb9ab365fba8b6f0552c3e7b879fd",[6,11,"c7e418ae77a838ee6183b09f1ef11d00ec57001d50f0e2343806060299d9b740","177dfd940c53be86abaf43eecf4a5d8c49b0dfc4197e96b3358906603d43548b","H15-M1-02"]],
    ["qid_v1_3f70af0f65606dcbc6b54ce75f74743395b8075184a569452babd4c95491684f",[6,12,"c25652fe006423eb2c5407a86012a7ddb40dfe136400bc02e58cc604d9f3266e","b17e23f647f76f8929a7520c89af4d283061736fc35600e4e264a3cbef9e36ad","H15-M1-02"]],
    ["qid_v1_76fd8448fe875ee2a1e2bc1aed8b7e9ae3b95de14de4c297206d12ada4f01560",[6,13,"a1c3259104f522ac23035afc4bf391bc17c532d5d7cdc650de7afa55120d516c","48c2747b3e4e82070aa58ac0dae2e64d62ed30ad7ac11f0d5187cc42c21cefdc","H15-M1-05"]],
    ["qid_v1_ae5ee4d771345412f9aebc81b9f70fe43809bba923a37110d7352f7e97b3899b",[6,14,"a3c571198def6253d8256a50fb690e1aaa397378073d5ec43c70d31bd22e3061","a9793c6a9b3d0315b697069ece515ba2118038038b0482a2691f3e1a564c10f7","H15-M1-05"]],
    ["qid_v1_0f07dce23536917b723d77985c05541a36d3b4609589c9b7e23e077039b2cfa0",[6,15,"6fef9feb9fc95ea21f1a7514d952957adcfd3a4951a2d80465ff3e0a2a732853","b105ee95c47510d37d95ea1a5cfee795306a564e99350fccca21c88c955b23f1","H15-M1-05"]],
    ["qid_v1_7d3238889e41a400298724c7084d938b5b1e13f9c60224c19ffb439f646696ae",[6,16,"c225e00ca3571f7cf9474335b4ce76cdf9c01ee403f0349e64e72080c4c21747","777168f3ae061318b4db429787990892de648a14350a7be2a0c2fe7001ed49ce","H15-M1-06"]],
    ["qid_v1_0f5e9e54576b9def7b4c3b2030a3d5bd0ccedc4a87e2e3ebb5208e6dd4dbd049",[6,17,"f843fa98682d7764978acfc509bdfb3fd20beb000bd69bba3694823e250d2a6b","6dc7cdefb974b037d8c67171d0e5da7da42362a92795faff8ecd1b02bd634309","H15-M1-06"]],
    ["qid_v1_4458533f79ab202b3ba8c9f7ceba8edc98ebc2471c331aa9d1098ce2e084f8eb",[6,18,"0e9fc4c1a24fe7a21b8c72de675a848d07c66fa3e45596770deb44f9a29747f1","00957395260f346c52f877668dbc4f66e49a4934936a7ec1611b68e5d19a1311","H15-M1-06"]],
    ["qid_v1_a20e41b1db4e8cc44f66eb25730cd9dd1114b7727012842190af91baea1d45c1",[6,19,"574d05ea1855fded6e26a99044629f318690a03982de6b4f5e7e3fea61c6e979","bf6c171dc0b29071a55f7055cc664a25f888ae831299ff6d2288ded3ec41a6b6","H15-M1-06"]],
    ["qid_v1_f64c199f3157dfea271658fd8bcad709b1979607cd5e4b71651913642af9af36",[6,20,"451988473396e18c1e2e8ceb5b11dfd000bd325cad51899bfac61e6c31f9b714","369d1a427e82dfda3be503988d5aba1d00c1d4c63a2048ec710b39393f92f0a8","H15-M1-04"]],
    ["qid_v1_8aac6e4be847f16c15eb15baeec3448e8eacdd84e3efea8d006682f6c85dbe03",[6,21,"56435000632fc8b60322b591c546e025acfe4792f380325941a905fbe79b35b9","fdf308a9be91f08d00806a14b6418293eefc0890ead7ddfa1367ae1aa7129d8f","H15-M1-02"]],
    ["qid_v1_a8b0dffd9e1b7ba976d8643db11800cb16a6758c26b291233f78649c14ac84de",[0,1,"401e30100d95df13da794dec7c23e7db5023a1ed0f1f7aa30b41134d747e851d","ebb9827a6cc2808afa64887617fdc182618e2b3e7e117799bc79eedff0ebe39b","H15-M1-05"]],
    ["qid_v1_541d8df3c0f5167b00914ca93ed6aa0fb06ab1ebb67e7b190518f9d34aa1a087",[0,2,"d9ab9cf244d64129d9bcdde854e038ba70751c7e12231268b3b9568a5b8af554","03828086fbc602f38369ebcb458170a973a494caa3d31c2d5131893e8737c3c1","H15-M1-08"]],
    ["qid_v1_31a31a9311399877157fc0300f2695eb45963a790f4b60caf10d4d15362c846c",[0,4,"443332f7fa1f6c299d15091048de77a7f2335dc9f4cd45f23c97468b29d5f9a8","ff7c2d890cb0c7fcb37101739f3f3be694f6d04402eae4caa6501e72bb65b968","H15-M1-07"]],
    ["qid_v1_8825ef93b7cb3de9f53bcdcc56058b0fa7d8e64737c678fb3e97dc324f24b858",[0,5,"e18610bc9e9565f9972b42eec07f126ebf60cbcb29d34fda59737e9cb7d0ee55","1f75b7978d39f310a5cff21a5ccd458974aecd5077a1ad3d7a3918dd036c32a7","H15-M1-08"]],
    ["qid_v1_f8b0609fc8d5de187f0c01ab824dd122996ee543d0ad0f7ec0b026a7306a4e9e",[0,6,"015dbb5734dfe1a677013a41369412b5d0253668bcddf9fa5514f3f403b32033","265d2025bc86cd4bac44de4f7280097b93e260893194ab5c8d40d6e10d6f31d1","H15-M1-08"]],
    ["qid_v1_8ab7dae40a091175d7e79d35e62dd6434ba030c4d9455edc5133214fb41515f5",[0,7,"7465aedb01307872c768a90ca49fbab06fdf4b426c2972a55be1ceffe3363d9f","bb8d08f7cf3bcf37c4a2ae0255a4b858c62446dbeefca34bf05d222f9350fe9e","H15-M1-07"]],
    ["qid_v1_e070388a13993b878edc60a9f216224e6e31857d97cd57f22811425579b01eca",[0,8,"f6024ae464d07de92fb1fa9b38abad1d3c08b4dd6166853c99d08cd3837a682c","9a1c7e7a26d86d012715a8a6f690c70de62751da82e3dc1db314362586ec709c","H15-M1-08"]],
    ["qid_v1_c8f3a5a5118016a62a59ff2e41f509dce0c5b430decb17335de4763ee3a7b2de",[0,9,"a1bac5c17b43c76feb7b247317fcfd599e53de4601395eea2710273e0c7a2a91","4fe27c20e97c5ccd54a5e6bde94f1668c021300b3effd09910410dee8f92bbf8","H15-M1-08"]],
    ["qid_v1_aa255b8da75f4ea3732334f526b0b2dac6832b7a3c3dfe87aabaf8457d8d2ae1",[0,10,"842fe16d368e3b340eeb088f86fe5d19572efe6cd0f1bfe9d0aa969b13dc9c79","a70a0abfc0678c39611e2597bfb6a7c0e119a6dfb66445b090ccf53428976c3c","H15-M1-06"]],
    ["qid_v1_728c8220b58a0aeef56f35393b053191d8dd05f273d732ec3bb7368f27a6c70c",[0,11,"18ef9c63d13e44ef8fd35922409fa2ef39bdfaed0210d42d17df000f427346b6","eef28b49d34704f95507ce0db27fc9567916b482cf1f9645a5f444d2fd46c946","H15-M1-06"]],
    ["qid_v1_46ab826c276649fd881e24aa809b8feccac1c08b2f6c821d5622886437357f17",[0,12,"0a21c395d8c80d3dcde3f22a924fc8a33f15c05cc6b612d5d1e72da7c32ac7ab","b6932a30d96ef626c0b6537728126dcd4431eb35855eaa946c072ec3819a910f","H15-M1-09"]],
    ["qid_v1_d38c86130d1dce76ee60446f32987e607a523c56f9507404c35e1a6ce89a1f4d",[0,13,"c6f4807f5807c5f66fd01994dee17f570febdbc5d0a4d5f839f560f02245959d","fd1846de507abcd89c25bb6b2f50d2adf13973e172c08cc2fbe24f2fdc2efc91","H15-M1-09"]],
    ["qid_v1_1f027525cc44a6d8698ec8ddfc8c2b1c6c05eda4552d87b99c64e01c895a6aac",[0,18,"0b8ef807bcf5f2ea6fa7203650375bfacffe33cd637f253c163c95db4e349f6d","b67758fa2428d45959c12f839362600b5441051a16e1b7903a87f670782c6fce","H15-M1-07"]],
    ["qid_v1_e8128f7246f7b06d4d2ed19774b85f08f1c8f5707c20a60c529852544441004e",[0,19,"98993b0272694885d48beffffef845d3b0365730abf4f8aad1195504d052c7d4","c3fd6533533dfba3d20a441665bbdd075341da268bc7cd2d6ba20c67da882a1f","H15-M1-06"]],
    ["qid_v1_55ced987bdc5b8ba331aafb22b916fe3e21f9dc601ed6f2ed10dfa3632f3bfbf",[0,20,"9bc947ae783ad19fd1d14c80af04eaeaa0164d84cf468041cab6097c5465706f","5c94538287db024888c524570c93cddefdd28ffd8008f69adac7891db2cfcf2e","H15-SB-03"]],
    ["qid_v1_0eb6a185da6f2a9a72dd9316fa1fc7d5557943e88b27ac854b15af58d8e67458",[1,1,"3409bdd13d0d6ffa995a2ba1ff9f9d0433608d6b37282a94f74ef42da8d3f475","811fe5f62423082fb64a3b6961efb36185ca628019f6762a35ed5ee72ba48d5e","H15-M1-08"]],
    ["qid_v1_15f47578eac2142c744a518e6278a07492cf172bb18cc56a184253c487821baa",[1,2,"85b97735154a545ba36dbadbc41073cb1a7710769a029fdb6e8badc8733a08c6","b5a080944f25f6efc38b52bf4666a20596c53238407c4469d7e6321c4954858b","H15-M1-10"]],
    ["qid_v1_1bbcc350f92502bce9a2b24aa95e96ba5d421e8e90d7fec7bd72e8332cfb69e4",[1,3,"deb7f7547fcc9409eb75b78ec1d6e6708255d88cc09c8ba25826d4aaff93062a","4620c17986cbcd0b1cb1a3f4213f5db0951f30ba23f367f11339e7fcaf58e11d","H15-M1-10"]],
    ["qid_v1_31c13d6cc2061add3fbbcf10a288faa94ed21b02ff9bd5d4d3f2adffaf3cd2b7",[1,4,"90aec2d69b32552375eca71f6a6ad612640d8ba2aad850a97f1d3b9996eb0972","a21392a7d41c54d009e93023d267b8f21b98a063a154801cc9281a9168a8a2c5","H15-M1-10"]],
    ["qid_v1_383ea03ac074db4ad0d42b80c44840d7d0988e2457da15b3822dada776d8d9f3",[1,5,"81553b3ea434502552fb19466015380cfa13e98839a438bc73bdbb41c7bd7306","b33c060b71299d4840540e025c599e728fef505cca0f7bd8fcf051d14f9b77d5","H15-M1-05"]],
    ["qid_v1_5e4385e833d5f5a49aa6f2aab550d4892a5a9dd341a8df935edf801913a931dd",[1,6,"c0396ec127a3ffbc4c2ca6d3077e37f9991a16f050fe82c846afd1ad6d13e343","497ee95e83a14b78ba2bbf4d610a6150c50152d8348e9ae3c84accd2c1f6e2f5","H15-M1-05"]],
    ["qid_v1_92c4a2835e91c19c5d63b6ab25d455a033e31cc4750f69eb060ab9b29db7f377",[1,8,"4e40f1a76051d2753a025cc9352c3d5372859b7ba59cb65eb308d68eb5d9c37d","d9714a5b5338104861ec03acf88b9d515a7cb6fbc09502efe5f077f2528c4cda","H15-M1-09"]],
    ["qid_v1_50575eef0bc6edce901217096d29c7da38f2fe4d2ec7e048f54aa14ad9d5059f",[1,9,"b6d7d92169129214d21c1841d2d66a6c0962eec229c1abca5803487581df14ae","e582b7101edfa51ee14221bff104bc9fdd3afd6e602a3a8ca467932c8fa19646","H15-M1-08"]],
    ["qid_v1_f4ea0e58886e97b74f671c32989fe6db5aed7e2cb2556ca66c37803f968db249",[1,10,"ad84f0c4007f543cfd952acd103fe50a0e22ca0a39af86904b168979f0dc32d2","2cd92196791dd98025e410f13fab9e985a6e6e0dcea28b4ccaa5cef76144faad","H15-M1-09"]],
    ["qid_v1_baa874bdf7abd4eda7beb9a095f10de5a38d6bb1b274ef947631f5f44b6666da",[1,11,"52153df4f367540bcd0b658de63fa1b07a696ca0248df19288779ca841dc7472","f7fb0a6ca1001861f27887ab77b3d97acc7a084ff286436dc9e3a2eff85972b0","H15-M1-08"]],
    ["qid_v1_16880f6286937fd70a4e7e9d816d32bb09bcc28cb8653813b8bcb01f636dfda9",[1,12,"f39d2e4c51ead791292f3561cf1ad63476efa7e975874564764e164647c34079","a93fb1181880dd444c3765c3a00f35e6ed4529f11dc019b346003e46db004cc9","H15-M1-09"]],
    ["qid_v1_3605eb17abc41336263f75dbcbb218e4eac7a6c557e1606f95f755bd9ffa1e54",[1,13,"2c78eb06cbb0f595e825e6b2b3afc00aebe4b593f0fa4e43bfb1807e3b1f9cfc","a7f29107b025fb5ee21aa0d4c742d8d992607a22778501ba086b8ae6a475a03a","H15-M1-05"]],
    ["qid_v1_e8d2d523054fa08948f0a7b4b3b369bf4b9e4016386c77c3f677d3a5a6fc7801",[1,16,"c56d258fca5e7de5bc0647dfaecf4df70890241c3db1793b43cd78ee6b16c227","f20e974a772a3b61ae5a70fef222fdd9d407b3afd8302f3da55861a0d1d35015","H15-M1-08"]],
    ["qid_v1_64c05813f906521bc6d681c7db21356e99400325247377fd0fd75406ca1b0ede",[1,17,"2806f9f01604da7e5f3490ca218608b93e54f31d9ed2c252d95479cb9632ce1d","8b3526bb69cc8dcff5df4455c7507dd255ea38c9c9ebaa6a3d0227ae465c56c5","H15-M1-08"]],
    ["qid_v1_418f0d858de9c3e679dc571684a031274a8b3e988a77d43529b9898b61fcaf06",[1,19,"a3dcc5b4027e186e1f211b4ac188c0892c254486fd97504df634b2d8d44be5ad","795326fb78d45ed491ea900d40ac28bbd027a251af7c2ac703270ff0d976ff66","H15-M1-05"]],
    ["qid_v1_9bf5f53e018a355f913bf470527038586eb2776981d790bc8f7fec27786b22a4",[1,22,"19babed324953f212427078297adaa53d974365afd5f67795cf40658d99b0972","7ce816b08cb1a6a3d30cb6f966bc05e863b0b736a6ec8e0886399686b8b559d7","H15-M1-08"]],
    ["qid_v1_695abcc01494ae31e3680984a94c8a9d4cdd228419766270f4601287ff6be78a",[1,23,"352e4882325a583adbe8d5817902bc56c37f42901510d78b90b6010e5a87e17d","71860879563abf74b9dbfcb8cb03b80cec4b96be11012cd132f9c7f91318fdb0","H15-M1-11"]],
    ["qid_v1_4f7ce94f40b17374480294cae93e3e435ec38cd7ee7811c52c3f801658e35070",[2,1,"31d460d9094622bf26d34a1e50e810f439bf4fdfccefefbc447d6dc65652220e","57934e2adb883973b82e208d267ffd454e40a58535a0f81b6c6ac98e76b77d8c","H15-M1-05"]],
    ["qid_v1_1b9f04f69caa268896d24a997f4c9084da86ec2031d1c148ab8eaf4fb5fe1ef6",[2,2,"604f7bf65fa6ff430a1f9386f929153f246ffa6edf3852acb31d8334ee912f59","013f26b6fa7b22b2a5f8e18ea3627e8100853345695d7840ed8e28268fcda6c6","H15-M1-01"]],
    ["qid_v1_3035711a92ccc6b298140aac5af7bddd835461aa96a361c864c80ecee8abddea",[2,3,"b6b9ca97db98a13fec5e266cbd0c7de47db6fff70c3a8f7692a26e4fa7aa9d7b","9f37887610165e9e0379540e188277d958571de07539b21a77c86f7bc37df704","H15-M1-02"]],
    ["qid_v1_a6cce9401029caaa6f3af6241c2ed133db89698425619db4a402b475009961b1",[2,4,"fa631cf3e9895c224f56d7cd55389bbcc542983d3ae23fcb1c2d654431b1c669","81909e5230814eb20e578717c0a8d8512db0682403b66cfffa2a688301b86537","H15-M1-03"]],
    ["qid_v1_a4f852d908f7afaa5b37baf5d21d7fcc9d2fe1ced349580d7e8715ed23e9a0f5",[2,6,"9f8dc185cda5172e4a593ca530010d6c1916e189f009f24d7f8646094e94dfd4","d0e39acc259a6fdef0f30c65286950917e2a7068bb50f4fc47d7300627e96c8b","H15-M1-05"]],
    ["qid_v1_93641c31254b334b6faeb598b4a45710e33c8fb6670559b6da1cb7670d373d96",[2,7,"e3428d02cd2e4a4d6b076ceb3fd6d11f4a4cd12946322257ab644f72f6d12a42","c4ac8425835c81b2a8ebf38f908a6b8eaf8af10177e87ebe7a7e91bf9acf9e6c","H15-M1-05"]],
    ["qid_v1_60ffe34354bb9b99850535a0d312c660a893ed8ebb8c3ffcda64cddf8e6d3abf",[2,8,"e03f76c67528d8a492615503bb530bff26897590b0b9e9e844c3324472de3841","0f8fa502cb8a0d4eb506ef86adcdec90c42f5c722aea06404d083a37e3745d4f","H15-M1-07"]],
    ["qid_v1_e7a7a74fe7946ad7e3351d3e364dab2a1ad0926a1dd5ea1664b3eb55583d9159",[2,10,"29cf017ac9c75745fb9c849e28e7bff30346859cd81ea1bae7c5b1cfe2660496","a1a287e165d2dcfcc2560595fdfb711a8bf4b09442a31941ab1eb640d9b08177","H15-M1-04"]],
    ["qid_v1_4c54deea6f1ed8e8a5cffc3f0917f21930f59ae44e01153b3693e342268b7e6b",[2,12,"8be494affffc171a1398eacb8a62683303d0074684e50929b725e1aacef13c51","0067107fa549a6d3598205eded76124b1a8d8dad0aa48eb91b28de42aafef7ac","H15-M1-05"]],
    ["qid_v1_79d3fbd9f2964707fbd620d9770d89e7071890184bf28ce8b9615cec57c00f57",[2,13,"c05225291379b5ed669fe9d4a0d9555e47e341d2dd08b6c1a3d7d8bcf9b236fb","d86cd80afe7b16ad683b26141e25c02915857240396ff87a93f4695b75dc1766","H15-M1-02"]],
    ["qid_v1_77c06adb032adbef6f8a23c92d19b95a58280419b688a1f9b4f90354a954ffac",[2,14,"2bc59a3ebf378dff175269b3e7e083d312861d57948a126263e79d78d60c149c","627b7c36b5e6c6158b4a19fd28bda222f39ad0cdd9c96e06464544ebb485b938","H15-M1-02"]],
    ["qid_v1_458e276bb524f4b9d3de521a46236a83278206310c3cac2cc8b6cc09702a3b2c",[2,15,"eb2d0b7fd3fbd0e650e8c5dc607baa27e1aa7b969e27937b4681974ca3e3055a","59dd3a735a0eb6875af84321a0bdc2a355d2486af886703f71b29150b16cf430","H15-M1-06"]],
    ["qid_v1_be8a3003a8725798c521359c526a617383522679ce1807bc53d1645b370e002c",[2,16,"03cdcf107ef841be44260ee5a1b0f81699238cbc30ccc741b7ba538412115a90","8f2a854ff58d487a5b4b209097abfaa03071f81b93296d944207b02520cc04bb","H15-M1-05"]],
    ["qid_v1_dbc6678f89ab4deb063d5f8daa73f8927c466b293c83764d374c8bff2d89584a",[2,17,"87018aab071a1c2d599b3f50cfd943fb3d8a4106b73b468da2ced40c7596af6f","4297a1108861607e1b18d7119c081860cdc16d3f6c8ab58858bfc1eb1374caa7","H15-M1-01"]],
    ["qid_v1_85ed57d7e1929944b4c2d09183ac411611343ab03ac1e4dd0c43f843e6a0e8a4",[2,18,"f278ded5efa12e199513ccfbc85e8dc8ef0a74b4cc3f31492404ad37199ee2a5","1511d17b86a3bffd1ec44a965b58f0e59e9b122bcb5c5a09de750792b87c9947","H15-M1-03"]],
    ["qid_v1_9ff11d6e2bcdbd20ab2a205c0603dfd9bece3506d3394214276066b957093f27",[2,19,"266da27c9b05a9d7e0e8601f97af2f9f4ba213e348def329201fe52341e9699b","6e6fb672b98292bd44b367dec86340ee30654732bf92247f68d557e9083381a1","H15-M1-02"]],
    ["qid_v1_57e7b19d9241732d0e7526719b121560ce7423db8c8ee5eddf3014279a6318f7",[2,20,"9a8338716c5eaf8798906c63e489a2b59d8dd7fa9012e725f41967d52e81066e","0849dd1e0cc037d6c6ed7e330701c4f441dafafce9ec792710042909558c1a91","H15-M1-07"]],
    ["qid_v1_54fd5d27b116dc642c5aa71db4baae8f2a047a0405aa726d819eccb33515290c",[2,21,"94c95be87663cd0cfc003a4d433af666f48c50a76f8d89c4c6cac8428cc02cf4","698af104dde6a73579e222d32f6c2ae670a405c85a83eb9f2b3163444131346f","H15-M1-02"]],
    ["qid_v1_8e727e985a814b7fccab70daeacaf81d81d24a894418bf5eb1fb237166e04ad0",[2,22,"de3b01a9b765f6003f259af789fdb11aeb6d2cfdb8070dbff20d29878cdab904","8ef1e23914d490cce2e76cef26a6de3be37bf7ceb4cf6469ce622c318d0e616d","H15-M1-04"]],
    ["qid_v1_f2682820c08dbc7f7be9eb021bbe349a5697e3334b7fc1282cd5a0df89b0a89d",[2,23,"555c1329959a219524f57f587a7e4c6174e3a736acc8c02c459d8aa51eb61708","7b6e6cf5b8a3f3490cb58436afd338d0dd5505d367dc4910999d3f49c9d86731","H15-M1-06"]],
    ["qid_v1_a2b361f9417bf5c6eea78c57c577915de400e8d640eeff87022af274d9124a62",[3,2,"8678fc71e4b7151d8e82cbc5649874cb9505eff1528aff4c9382d6c9741b50f3","fb78d755fd90171033a58631649796ec4dea0f133afa08fcebf37e3a682dcdee","H15-M1-08"]],
    ["qid_v1_e1a2d0bc082eb843a806cb470eb05d4e656947375904a786b5626c832ffb379e",[3,3,"4c9f99e825f62759fe16744a0acb551d374b43508f1a7578e0cf26ed219ec87d","940b087c6ea85aa0040baaa402a5113d1909dfa98310c700530714304109fbe0","H15-M1-09"]],
    ["qid_v1_457f154d857f4c945a1504d320775fa07f571fc69f72cea6823d60f98cc52d78",[3,4,"30aea0da6d9c871aa53082205e1968131ce3d3816f2ad06a732ef98c300b8a9b","c277055c55507de7d64c900362f099b35891f7a88f09f8a6b445096d88db8f25","H15-M1-10"]],
    ["qid_v1_d280dd607fbe9398daa99fb24745dbe79c68cc5b967bcb1dec206812ccf0c1a9",[3,5,"5bff07ff1a55b4ea2e2b59bb99a30c951045b2883b55bf2bd830547b822859ba","08aceb22cb4968516b3361410fd59a511f168543ac8bc0b20526ed1a8234cec4","H15-SB-01"]],
    ["qid_v1_c58eaa1405b94ddae2f0af7c3dcfafc3192bb8e3c297ce0ebc619122ec839182",[3,6,"c00bb46fd61636ecd5c44353b481c545ea2afb522519f8f143b34d71e57c22d5","b6a18a2d9aba378fd1a5b120aa15f99fe10b83b0c3a1380fb110cd42c8f8890f","H15-M1-05"]],
    ["qid_v1_e6e6c3bda29dcff2d650954bca4119407f098803e4cfbf7532c07881707da2f3",[3,7,"0a678f6a50569f698a9129a49917403092e65544862f91c39b4a77a25b7345fe","35eb0d3f7f582adb88fa3250372c92fe7092cb9cc0b3bb4b9d196850d76627ee","H15-M1-05"]],
    ["qid_v1_8c02678ebbef9f4a39c5b51e5400f70ba3a22d724a35972ca00587196d128765",[3,8,"beea2f33ce4fb6ce9633c30b6bb7733e360da46dcd28e16356986000ff92c493","fa91288d67999d9a1aa590d48b24b71c9e7540fb9ccadb9fab604aa84f2b4e89","H15-M1-08"]],
    ["qid_v1_3ec6e0db503f26608f4e076f876594430bc9173bfbe7ea8f80667450b7261210",[3,9,"3512902d8c4c68321de53de9b484c26af0637b121e7413ef95b87663a7b5f85d","39af021ead99eec8cede2425c7510de690a2efe5a4ab6c3acdbaaa21ceb15b25","H15-M1-10"]],
    ["qid_v1_be7d5ac7a8cfb6dc7037687ccad068a67468fd53637fcbf17729c16504758f2d",[3,10,"3a37dfaeeb435cf2d62f6b9243cbf137d7176b07f30665172747cde99fba1711","e4edbba2de810d978d433686b513a0693f75001470eac36bae4bc72f5462fa7b","H15-M1-05"]],
    ["qid_v1_5733903e3556313e2d15c6a2009f56d4ec162a9c0b9708b075abdbe691bc996c",[3,11,"d6504a12cbd08a07aa14ed62ad2bdeb22d13611ab38bdd574ce4f97a6661e968","f65dc3b2263dc6a7b78151ad3e0d624a296ece714e12ce815206430984fc60a0","H15-M1-05"]],
    ["qid_v1_94bfd66b299fafa88439d715455486605b578d893fd7d43bd4b5af398158c135",[3,12,"010cc4456f02e500f91ba522a00cd5b7e5806238c74a04139d69b121db3f5af2","ee7706aa84f85be38d2e80d6cd8b531208ecc6116e7ea84bf2e0637c044d9456","H15-M1-09"]],
    ["qid_v1_50bd00038035c7cf49678f539e0d6f0798a0fad98e4aaf517535e50034f9d4c3",[3,13,"9fd650e5647d6424731a1ad5342979c1568ebe8d4477f634ca245c2502d2796f","9ba86d2dfc3cc1545ffd73d1425d45114b4cd4aac9ddaf6fcba287af0f887ce4","H15-M1-10"]],
    ["qid_v1_5830d0a2043f4baf68e10b9e5899edfafbc7018837efc8dc7f2d4cea31e75c12",[3,14,"2a1b59b17fae91d40dc5b1320842b5293027c90a6cfbb1ccbd39f18904f38af9","4773c249a38f5ed9257da04a7600a01bf618bb38fb87f278bc1612d7af042d03","H15-M1-10"]],
    ["qid_v1_756c2cc357659a7dba590dfe8de26e50e2fe77b0ee368b8ff14c7a9415ac40d1",[3,15,"c137e0a6993c3cf787d0b3d490ae581abd1a7df1268d3a88b7827064a39560fb","49601f55fd2b4d4386a1ba69ac612ec1bdbbbaaa737604f7bcc93095f63489c9","H15-M1-10"]],
    ["qid_v1_0b71e2be8632b880b8f340528cc545e78bb1bead35941cf83d771cdb61e78f1f",[3,16,"926ae80f396f838cb33f83977c0559f15050c8496b88a577cced4acd15d0812e","3a52358e05237e8506997c44a5a044ec7c5c02ebbcacd0fb6ddfa1660ed2caac","H15-M1-11"]],
    ["qid_v1_8d04191a960a8b8643dd490f65d531c2618b06a84b39fcb2d9a13043aa9f535f",[3,17,"4f9c402c57bea6e70900279cbdbbd1a9276810be129618c394f56dd99c9dbeff","e375c02b99f643d13d5888508ddb2c828a9a1a90e0424fec8ac2084529074005","H15-M1-10"]],
    ["qid_v1_f85a39aa619c421fa0a1fb531f55ef85282c802507530be2e662fcbbe9f55645",[3,18,"16136886aaa44ee9bde990ae4899b9cab9781841e62625fdd210995a6d9b2e31","4b4195e04e66fd2d7b4471468b5027384597593f7e71143ecc18cb602117862d","H15-M1-05"]],
    ["qid_v1_9837145266323c3ebd8f79cd968ed9447115ef3e251e8dc72bdd108193b65e1e",[3,20,"11e5be4e3ccbe74554f01e1105c5575382bfe6011615e42b458e91ab4c8c2717","fd234362e5926fcb1aaaf27be7f6f0e79d4fe24a03982cd07ed2212da9a1d341","H15-M1-11"]],
    ["qid_v1_6b66bce20cab0462b487397fdfec88b8d7e4afa095b883ad93a10ed4d315df91",[3,21,"5af40978ac846e0a24411564da577ce7d54f8a563d248a73482f52dc50050e56","26814b885767fdedd43b9a8e1b4b3957ca46e36b85d00ae49c95a78485d673bf","H15-M1-08"]],
    ["qid_v1_815fe636a281af5544468712b3fea573c1cd4637695732c1f86a422113fdb2dd",[3,22,"2932c1bac5ed5e9113701be1b77fcaa0933f74bec3e19c5b53856bb0da5356f9","b13d644b94f095896591d115f68cee88c86a2c0de81054b822c96afe0602563b","H15-M1-11"]],
    ["qid_v1_d9b0e3ca63b63fc85af535909083d1865b91892bba000d98dbf5578ff4cd26c9",[3,23,"7470fe114eada4f8f2b5753ceae2ad5ada0579d72b6476c007b398700e3308e8","87868678a1a1a4a81c6aff8799cbb3485ba872488702cec98459ac57bbe57262","H15-M1-05"]],
    ["qid_v1_e43f4d6328f0b106dc1cb2a4431e2000e25916f366330c0855f9a04ff6e1abf5",[4,1,"7bc3428e850a12299f7b7735e83e4abc7004f7334ca6e226618a2b487c05e9bb","ee880e0a6401600fb46f5fffa5f5cc0b148c7a8d085f37deb6b85f05a0d87ac5","H15-M1-01"]],
    ["qid_v1_aef17bbda9b993683af3c277b5cccd20b5083c4c19a497e91d35ea5bdef721d1",[4,2,"7716ab73961a123b1782c630bbf002cd0b761f8cbc9af94ea7decd83aed7a31b","4ffd087845443c59fe5f67c0081cd290006aeeab4129430555616b965e369c7d","H15-M1-01"]],
    ["qid_v1_cf273c94c39e16ce9fd686430a27aabc1aa2ccc180a0117b885b11d6aca6ba5f",[4,3,"3f73fbdbd4590e39929ae8ba7d0593b35ac367747c2d7755a2612416e5d93632","a1d882404cef0fe95c7029f371bb16aec945632d83b4fc9ccf55296e083b5b77","H15-M1-02"]],
    ["qid_v1_cc630f5c2bb0d84437a4e3241d8fc438ae2019700935fc2ce736fa9a581884f7",[4,4,"e42521953b169327bcdd7446608a8226a2e7ef6102eec21313fbbc41aa93fe7c","5701c4774448e6e2c9b7098c0a45e5975afe87c68a0b5f4b823a6f435c86ebba","H15-M1-05"]],
    ["qid_v1_495569c07434f5d45091905d5f4b562768bce23870ee075ce42886568b56fa78",[4,5,"f53b245f2fd7c378a8f5e5a1588d43030bfc54a796bfd2547ccb5b3f7a9fa434","e67de4aba1ddcbe5b4af4a9002fb7aceea3c1a563b6cccd52a5b479da2dee41b","H15-M1-01"]],
    ["qid_v1_70a5738bb6b0917d64de80a8e20deb2ead27439462c3e17d09c5b9fb3422a8db",[4,6,"d01df55c5a120167a4dbfe37cec84739f071fdcd8bfd947e0580db20bc914d37","86db94710af454503859ea3b12e14f747984cf8f533c739c6e005e7599178be8","H15-M1-01"]],
    ["qid_v1_3116cfd3321b09bc6b2af3869e9ffa0c429ec5c6bf2a3ab6a1ddbdac461081db",[4,7,"fb8db59b844d1368591f73be3c59c02e85e20895cac3c13f5aa75a6995b97c7c","bd55f9ae7625da6a74171b7da8ec99a4bfe2629548291d035e9d41b0149ea813","H15-M1-01"]],
    ["qid_v1_5cd9ee829497b74db19a20d4a947c7bcbf8a81485e28822fb8a3dabfac66314a",[4,8,"0c587e78b2fd604c2deb352be077eb5f151492cf2552f2abd199df9224cf1870","139fc24c16af5fa7b8f8dd1985d65f772cabda9beeecb08a503ce9718a783980","H15-M1-02"]],
    ["qid_v1_438d1d9cee9833df22bcc30c1c6885e5532a31efc27f4987819330a1ac0b907d",[4,9,"d8a68d830ae708b9cfec19e4327db1ced87477392545b556cc459b6b22ec41a9","163e0d756f13d887c618608ca1ff753e5058a40dc5ba6e31d7c33ddd2be5738a","H15-M1-05"]],
    ["qid_v1_72084db3f9bce2ecf878e9a0c4e9694cd96583b80988dfc00ac1ab0daeda1cc1",[4,10,"dffbc000346e6e6c0c2eb07cd5439f4c10dd8c2df5ffbdf6880f02eca9a00351","a397c785b59342e6503a83840c6b06c75f970ce8dd96fc2b7074a5f9f48df89d","H15-M1-04"]],
    ["qid_v1_a94e6eca09a0ce2ed48999ffcc20ef3441c5fcfefaa51574173847deb65b4ec1",[4,11,"6170be6e3e440a81685df2125b77af4f5102e4c3404840b36c4e5bef08cc9e69","53aeeb557de9d6bacc4bceab1b63d74c4fe72ebafb82ca53a017abf30aadb30d","H15-M1-03"]],
    ["qid_v1_4b1bcb1a8b2c22c51cf57eafb859c8d853e3b81060ac51966e38a7692791a517",[4,12,"72b794d27efdfcae6e4e8e48c305c3fcae8f9236207a90f1f6df2c5897a751a0","5fddc17c44aa75b0b28074943fd006dbf87c12f79d5e2be4f977938a0c898cfa","H15-M1-02"]],
    ["qid_v1_58beff5c5c29d4b2bea1f5fd2618cb0522d15d436946b4753ecc7c8bf9a35839",[4,13,"9d7da5000d59a1f4818ed01da78b77db5ce3277370924c4baa298fb199980ecb","6ab934dede5b13c66cd3f0453e3703b0bc063d88a08829a028684831c45b5bc8","H15-M1-04"]],
    ["qid_v1_aec07058aae8d70864122c7d42bbc26317dc52b25079ef81b1ee250155d632d2",[4,16,"e65f2cea2c9875a44ab82892105f304c11c89a067ccf7067daff6c8f9a0fb504","1f336b45bbe3e108e1a0a782ae4f046acde5c13a028681697648cc5b790a5aef","H15-M1-05"]],
    ["qid_v1_998265239ef395d32a4be31c9e4b71f8e6df621614d3df801bd28bbbe150c722",[4,17,"0c3bf7e42e4b7121193c229e7f91e1b487393adf990e55bceb918faaa9cfe0ef","58e5853e6feb8fb4df66f5cbcf1ef3cc717952112b54da305a4946fab54a1fc2","H15-M1-03"]],
    ["qid_v1_bfc2e326558eead1cc7df7e6e98a92c8e3a52a39b6e92faa94d2cd408309905d",[4,18,"b38b1c5ea3d92ebeb80410ec0f2b7cedd2f294930b803b5b1358de466372a0cc","138a4628858d7d6210203fc62361968a45f7afc641b84dbc4de25b911c2615c8","H15-M1-05"]],
    ["qid_v1_3f10567d12d370112eafb865a05bb5b8488ffcf492c4b48963394519545f8cc0",[4,19,"cf95a61a11abb3f7facf86aceea8f050db9c42b816685a98ee4f286f9bc1169e","b54fe7c3c99e2d28a8b6041d842499bb8c2dd1844ca333dd01e2874f9776d9ab","H15-M1-04"]],
    ["qid_v1_2c73bdf43b3fc513e18a9874ecd2230352862577f28b4200caf16b01f62cf1e4",[4,20,"5159bac3a836e1abaa19c06106fa635db3ee5a3b9ee94baffd0f64af193cf212","cff612a3449b7806b54e5c440b1751c44193cd723d9eae2187b932fa46b41751","H15-M1-05"]],
    ["qid_v1_c2b65369a872c2cc3baa9a22000bcf66c6a2e54e4e45aa989e64fd93e8a35edf",[4,22,"6b40fc8262dfe4514c258fb8a4b6c0c99e16e413e40a0c4317835e3110765eab","bfade8a3305c6210afe2053d8b4766c6d70f05c99626320f0989917166958878","H15-M1-02"]],
    ["qid_v1_7e51765c810b5b4c70faa5134fa8cbbcb74df82da9ff78fc2132c29385c222c8",[4,23,"4b794256d0e51ca029ec536a6d802cf8b24949d52c9642a5ac7f8015a8eb272e","28d61b018fd77abf58256a4d29598279f851ca8f5bd6384bac3c33d46b35c0db","H15-M1-07"]],
    ["qid_v1_455771fe7dd13664a41865378484a84a52f97d7f906433e005098f2ffbe961ef",[5,1,"37495d20b342d3f79c1741a157e0f0de12a53bfec4cf7513c3670533f00763ef","a89ed8a024124ff83585965612cb2af276cfe79a488d54e10bd10016b43c9d4e","H15-M1-10"]],
    ["qid_v1_7c6ed76af767bc9aa9d725f939185b19e29c521430e2bc6d0599549c3850abc1",[5,2,"4f2b0b0a1d4dd364bd28e95401a19f26b288f9ae7b164ee7c6dabb9447eac87f","066065d3fd2f63947f4011d529cc0a042f18be057b5e8c91207365f5e17a7c44","H15-M1-11"]],
    ["qid_v1_86ae8a30c6943241399090c8feb4d8c8d49c6e6d7223cc977ef74a25d88e1d0e",[5,3,"e2025c7a32738205d22575d6e22f2f4b893794fb02c099ce356aae0dc36e4adc","61f8eae792c1e1773c3837ec29ddbfb18a78f8d850d7863548c5a4f6d161f863","H15-M1-08"]],
    ["qid_v1_808c3ce9607173ae60d2ee5e1da798cc62e6e7354fc754d4f044faabf52e29fb",[5,4,"b36c029816c568de414954d0e2cf843ab1b86b02e74eb63dc601f3d3ebec994c","cf089537affe2da83c455a543224356911d2f4bb3354a4ddb98fdae16c79c56c","H15-M1-07"]],
    ["qid_v1_4d73f840057b5dbe18b5b96850750301e575195788b0b1332970857ee589b6a4",[5,5,"16e59246b9d885ea38dc8cd4139090fa182c1795af6485765c4350f7ef508f40","2b331d41a886db18fe5aff44a59cf1f2fd408bbe18bf255786af452232c0653e","H15-M1-07"]],
    ["qid_v1_6a2534b4882b27e8cad3b04a53fb4bee1fbd62efae458af26faa6129e1e7e41d",[5,7,"3b39deef956394f5d6e22fd7bda88c3c80a39346a9315bd31a43a745c6def838","07232da3cd0432b4100ca3c2f152f6582e99c7582e65df87c9fcdeee5482d834","H15-M1-08"]],
    ["qid_v1_5367b95f3f487d79121f46b817d7d8ef7fe9c19a6987c298f23322a38b70549f",[5,8,"cc5e25be4710783568730f7dcf9e3706ab727ce7c1e8d5e2f38655795d022f05","b4807b51f57d2b4fb25d17840387ed454b9b81912689bbf743938f71d66ee86c","H15-M1-08"]],
    ["qid_v1_d18acef8dcb15d2172209e0e02c09d820a720087e62e91a5e6770cb3cec19922",[5,9,"0d1e013f79d21217197f9dd9cf622c5fc8a8a925073e96c0dab79b7496eb18cc","c7bb226198d8d26a4908229716ad34cefc4a55d9cc53184c7aa7983645344eaa","H15-M1-07"]],
    ["qid_v1_748ef452faa35c29a907aa1e8f7510b331a53580f8d30e39b3f7092ed5468d88",[5,10,"8bea3a66f4c63a791fa20f6237f8408d61283bc9d5de3bd75d4297af047f4a68","d951f698958e75678ef5124f4f55ec02a9e2feab8cb3cf69d0b4adead185c65a","H15-M1-08"]],
    ["qid_v1_2b2a020f64cd2089479330e7c3e8e1e44287466c6c7dff92638bfdb845b8ba06",[5,11,"f828ffe7b5e0771db5cb8cb0e8ebe7ac401eaa67b08b05e3ceeec2f25deb5d3c","21cf9501a9b900a1d3b371c0024eae0ffc4d2ea10f4663593db69d5b349502b1","H15-M1-09"]],
    ["qid_v1_7eeb1bb39a654f89680172ad872956a68fbf018bf4ff01d536870f2fc887f98b",[5,12,"b6b462e296379469e8576e8bda002da2501387ca5db91bfd54dc7326e2a3ef26","96a4134f6c36c782f53985506aeeb16b7c51e67f3a4b2e5203cf912fb2d6bb0e","H15-M1-10"]],
    ["qid_v1_ea05004ee25f7bdeae0cb696d93a5e703da6fb5d18026653cdc554e16d7e21bf",[5,13,"e83935bdc0454f34ca193c0d614bce71abc01a4a208a14cea49994d656c8db66","ad1d2807f22d2af8a300bbc656878d8d63ce41643be709bc22720aba78a660a5","H15-M1-09"]],
    ["qid_v1_39c979ff93f03b73e262387ff9bc9cb33ee3e4d73d3ad08414a92a3762a3e1c5",[5,14,"25bdcc5489718e119703fc855447b34af42177cfae2ec247bb31594172865846","3b78703736d8ecb0f2d2127482818eb047ff228b874b3933996d313db7270c35","H15-M1-10"]],
    ["qid_v1_455b810abf03593ead5e5a5ac81fc93bf85ee4be4016ca2af24a79b1bbfcd13c",[5,15,"d1b409f911caf3b298722a2b1cda982633256d0be197f9230bb443df9301f25a","450e7d22eccde609c56b475106dc440d8b8d2f726e2dba684a1305a450c85c8f","H15-M1-07"]],
    ["qid_v1_aa7cea1e36b5a6b065ac9a485b43cfb27b1f9121292b45df712d43c643f35e01",[5,16,"3cdca15ba805ec7e9771c612a1676d6f752e607d62d4bad081962c1e288b6023","84fd598a33e004eac120dfcd786a511ed3a7db97a4f92bd35c55772c1f8a51f7","H15-M1-11"]],
    ["qid_v1_1dbb2c30bdbc9266564acd562ba00e61c76d98f22b63fd265f60745e5ba34ee1",[5,18,"de84a0883ea04a2dcf9d1312c69616c9b49192e33605bdfbe2952146221cc8ba","6ec436c9f69206cd0cb2c1ced21eeb4fc8efecd23f80a3d1266dc19c42c3c49d","H15-M1-11"]],
    ["qid_v1_105e81063922c1e3ed693d231539f75a5afb4ed1e52ce73e0c4bb00fa14a1fa2",[5,19,"c5f164b270b2653f6b4110b70daf77dcf750838eb49b8c9fd6d6cb347045335a","028c67a1ccf5f7c65d9f33d349358a2585201f3a9a7e7c460d65f32fdce8678c","H15-M1-07"]],
    ["qid_v1_68e3d86f80b1ab5752311b001e2ab287051fe0b87f0209e4c621b4f4dec51eae",[5,20,"027d307824d9e0e1eadeaaa9fb49ae9a838cf119ccfb1d13e8e644e2185c3952","26154cd6c341ac39c913d6929d5511934599531eca30ff61b3ecfc92aa56acc5","H15-M1-10"]],
    ["qid_v1_304d7509b1170f46d239e96c6af69eb13268f42f62a8d3d268b5a0def3c93794",[5,21,"78e8ea6882b7bbcfaa899528dfaa065dd45a19a44c0f26c20b8925a6ed4a4691","6e6ed251606a934d4becd7481bc946e830a5268afb52914080db522f1b779b6a","H15-M1-09"]],
    ["qid_v1_9efbd0be666c48e42aa40903f7fd51dedb2da3bd139ea3140e91d8dc86d24035",[5,23,"aac726f725c1b8804aa65405957ad56dd4e21e6fc1982b094568fd59ad33f922","bf89af99a857fc65fd5caf66893f883b30757823a6fada93160990990427e52a","H15-M1-07"]],
    ["qid_v1_965b650f04801b79511bff6bfa51ab2b2640eaa18e3a7dbf976ac54d546e3ba0",[5,24,"9f26bf8d8f659c14a688ee7abbdb3679ba3616d1a1171129366399e0eb001e05","f01cc1814ea29df225f539b2c6a2672158fd1731c67f749dbfa83089028d612c","H15-M1-10"]],
  ]);
  const REVIEWED_HISTORICAL_MATH_DOWN = Object.freeze({
    grade: "고2", curriculum: "2015", course: "수학(하)", subject: "",
  });

  // Exact audited display-only source courses. This resolves only an explicitly
  // chosen ordinary course; it must never grant approved selection or taxonomy.
  const REVIEWED_DISPLAY_ONLY_COURSE_EDITIONS = Object.freeze([
    ["original/high/h2/1final/24_매산여고_1학기_기말_고2_확률과통계.js",2024,"2015","확률과통계","PROB_STATS"],
    ["original/high/h2/1final/26_팔마고_1학기_기말_고2_대수.js",2026,"2022","대수","ALGEBRA"],
    ["original/high/h2/1final/26_효천고_1학기_기말_고2_대수.js",2026,"2022","대수","ALGEBRA"],
    ["original/high/h2/1mid/23_순천여고_1학기_중간_고2_확률과통계.js",2023,"2015","확률과통계","PROB_STATS"],
  ]);
  const REVIEWED_DISPLAY_ONLY_COURSE_ROWS = new Map([
    ["qid_v1_ad4f3910c9b175e1aa2dcbd999f5f3ee02361da0719e570cd41ce83d8010706f",[3,1,"c9b82b77f6092997e44c6d3632266f86925ec364b35bc1c7dc5d50c0031218f3","55a7082d1fa57af30d1f0d36f9f761dbc3b323f17a9b135b2352df641b3f1ead","H15-PS-01","H15-PS-01-COMBINATION","EXACT"]],
    ["qid_v1_43c5d12c64fe5dec42ee0fdb6258c56c5c36d78ef5b77c86142d93986b6024f1",[3,2,"d59ef882956484f650ea02e302d10035afae287831f084909ecaa8552ac16130","88642da164f586fb2655115d792f5273be4f50ae5adeef1eb9e61327d9e7e51b","H15-PS-01","H15-PS-01-PERMUTATION","EXACT"]],
    ["qid_v1_aed95c2224d7eb851cf252e51b4eb8d1052fad79c7d0f4fc9cbe01d3c901c664",[3,3,"d22d025fa55ace6494548c06ce51563144e812ae1da1b536a23304145a84dcdd","953f8ef886170e322d6dd147fad6146221d31ea615ec9efb9cc71653bd777c76","H15-PS-01","H15-PS-01-PERMUTATION","EXACT"]],
    ["qid_v1_23992c14fcd2ead2d19240ab6a5f53417e1c0bf6e3880a2f652bc85e0d7b88c3",[3,4,"bc29c77b08d98ca0b07e9656478a056e24942c35e057668cff39dbe8882fea45","cf9bdc5b287f5076dea1f6115d6316f3783f7962f8d8a1a0b60ac4688b77f23d","H15-PS-01","H15-PS-01-COMBINATION","EXACT"]],
    ["qid_v1_5ae499d36e7627f92c95df71825f433018cbf2c1f7289a8cb23665956ff13b57",[3,5,"85725468201f46f75df9a3067e46fba58036c7498d885933452d8d3ce572d3ae","b6611df395457c5d16cd25da583557ec75441939af5ec77c55d9ac02bdbd2360","H15-PS-02","H15-PS-02-BINOMIAL_COEFFICIENT","EXACT"]],
    ["qid_v1_91c20aaeb52d3d6fea205f15bf3f342233b25051d1d1d58ddb0b1f61db3881a4",[3,6,"13421546e2e36c37a73d1841b2455a391d7a8d1da90bb7e2ae61b0d1ea650004","55af87fecadc43a02dd91dba57ecf0942e24685e5eb5787ee567ed23c36fe722","H15-PS-02","H15-PS-02-BINOMIAL_COEFFICIENT","EXACT"]],
    ["qid_v1_b93451ebc0382b1bb2f91451f47c992edbe536e913bc83dee1cd1c2d9afa5694",[3,7,"321ac863be124b4ca856fa8cff2522d98296749690414242b2ea5af9a7802475","c3a692e2dccffc44d6a0a8ec9330b1242fb13a8279299e71f54539e231f2156b","H15-PS-01","H15-PS-01-PERMUTATION","EXACT"]],
    ["qid_v1_a0a5d193c738a55e71f419b8f93fe0d8a238d560eb71492d5f3dc498d2d06d1e",[3,8,"9babcb24cdc67bad45b9b2a60bcd8349f315a14d1d1f9cb539ad92988b2215e1","550b80923c1680adb5a2c5e53786c9754e22fc8d847391fdb3cb3196102498ef","H15-PS-01","H15-PS-01-PERMUTATION","EXACT"]],
    ["qid_v1_39883c84ca900ebce13f4ee324ac396f3515464d12f91b8bc3a0f9fc8d91781d",[3,9,"f0fb891a4bd1f814ff1dd8a49e3dfecc8896d9b6626297c7b6e4fcdaba3ee635","538af3c0edbb0486ece4bc09c3de25abc6c67d5c6e83d925bf75352cd55204c1","H15-PS-01","H15-PS-01-PERMUTATION","EXACT"]],
    ["qid_v1_b96e657a92d174b78dabcca6899c95d817881197486774f3336c8752f64fa3fb",[3,10,"087e9a0f898867339926398033566229086b027516ccb17fd54898121a2d1367","6e15f4fed2f13a61f1165a6c314be0befee4f3804bd49fe9dc72be749b7ddbdf","H15-PS-01","H15-PS-01-COMBINATION","EXACT"]],
    ["qid_v1_fb463b61d9ea06723a5e4756e275d1228a965029c0127dec1c7cdc7da4677a62",[3,11,"a521d7010ccb92064632310115428fde2729c16ba1a06bc1d66d66d34207e67e","6e107b11215dc74c042bd8558489e5e15705fe9a2dc666c3fb4fa80a2f5c2465","H15-PS-01","H15-PS-01-PERMUTATION","EXACT"]],
    ["qid_v1_6abf95d14dfb5cff6e8a0c019e1a49308a8cff3ee020a6d9797cc2d61e07fbbf",[3,12,"4979c8fb20e97e4ad9d903602464031d2930b5bb6ac3df4ee94308731cba1d7f","f70a0a40cf66bfa8f8aee66d8d82fcc432223174ee429888ff2e3fc1d050e66e","H15-PS-01","H15-PS-01-PERMUTATION","EXACT"]],
    ["qid_v1_6c5f8d41a01e13d4c29a0e9b71f7211b7f7c83fa0ecae9e8a69d37714cac1ce7",[3,13,"97d0cc954d4747e54814cef87987ece4f040605119af9ce3fe01b0f868d4cf83","161456008c9d862ac8bdf83b52a4d265e525a40de617d3d9716fd7687584c911","H15-PS-02","H15-PS-02-BINOMIAL_BASIC","EXACT"]],
    ["qid_v1_a920f75e329be318eb18c41b291821f589ccec3779f8e1124300a06ce76d022d",[3,14,"a67cd02726a544d7c2b994ab973ca400883e2315cafbd7f95815af42b84dfc6e","26cbbd608d3b2995d02fd299d97638c4626243f71217d3dbd0b54a1a301394b0","H15-PS-01","H15-PS-01-PERMUTATION","EXACT"]],
    ["qid_v1_4c32ab96712aa05a76098e65f49da25ba75c3ddd697ab04dd94e574ee614595a",[3,15,"e965f5fde9154bea1cddb881a1fc7cf0df521dff4d01eacfd0d7220c5074af3d","1d9cbd6c260986ff97d03624538d864616ea754c8f19e7665b27d0ccf773316e","H15-PS-01","H15-PS-01-COMBINATION","EXACT"]],
    ["qid_v1_35e477c701a2b6e50efddca2e29577b6a68e356f8578f35cac70b2365d6b1cfc",[3,16,"af5e13780afdf4088fc2f00a5dc9461bdb43d30c087b141837d0dcff79feca23","16b5e31c1136ad54b7baf76a25821b25eb3343851ef624b8c94fff0cd98ffd81","H15-PS-01","H15-PS-01-COMBINATION","EXACT"]],
    ["qid_v1_d0450cbcf9671b6fda628dea3eb9101c9036c613d874bc7183d56dead891c49c",[3,18,"ecadeeb2204558bdcffc7d8d6a2fcf3f5e39f8bf1884b5507717d6c85d22d47c","3bc766da5ebf10faf0b4b020f3f45e2f850b13fb0d58cc388acd4d929e373331","H15-PS-01","H15-PS-01-COMBINATION","EXACT"]],
    ["qid_v1_28673c88b22561510cd866a9e3aedc3f3516cd4a567d40ae08a2de6e9af7d344",[3,19,"438d7688fb9fcbaf900019e55a8726905dc4c82d8eb4f362fab6ba4001fc6876","cdce1197a951798ff3dec375ab267c1b8f1a66b423bb0eadcb56afaae47b1df3","H15-PS-01","H15-PS-01-COMBINATION","EXACT"]],
    ["qid_v1_cb5646cd05e6ced74cedc8ce0489a4fffee3c442b0425a56783916e6ec0f53d7",[3,20,"19657bcfe89955de948b05f0bb1ebd9876ddef6d1119cbfbdb0167a90e884c1f","8058061fc8003f36c61d121aaf74a1f19ca7d2488ba3d5159b690ee06bda018e","H15-PS-01","H15-PS-01-COMBINATION","EXACT"]],
    ["qid_v1_41e8bec05ca41215cd098e80a21418d2df49bafb8849c37d49e12ebc9a0366a5",[3,22,"cc4d107879738734911492e9b308f23cec3c2f49f061dc130780fe6f2fb46cc4","a4d0792868535a2ba5420c3996a03423308639c3caab2ab0c29480fdba943597","H15-PS-01","H15-PS-01-COMBINATION","EXACT"]],
    ["qid_v1_e59eda7cd23e07c2ad4a120960b24d06fca971a9ad50cef80dce4966ff37317e",[3,23,"21759cb4d127ce8934e3dbbb56e151957375f6c50ff6b1f5b347517df55be1dd","d48518384a4526164189370d9453a5899d6bc51219dd83cea2e6c6fa82fd85a8","H15-PS-01","H15-PS-01-COMBINATION","EXACT"]],
    ["qid_v1_98aaa4c5deff79c07ceb50084dda55c5ae7fec838c8ff81f343c35d3be462ba9",[0,6,"d4ac9ea50bef021121736a6e2ecf9b3b6b0e77ec9b36d588c566de861ab189b0","eca3ae6fb3ad1a7a28a23cfda59ead18df0ad3aa6996947adedba6fb54e7013c","H15-PS-03","H15-PS-03-PROBABILITY_BASIC","EXACT"]],
    ["qid_v1_ea57b05ab43d94c348caab9b6568dc439ef2d7bdf615e6d1458a7f348bb6712d",[0,10,"e311c43555b7fab4e15834a6c9618ee54cf84e98a3220000eedc9f506f94ff95","7f368c0832afd2bc9b6a68a9c28c82e302e3482ae2938b0df007aa0b2e53bf7b","H15-PS-04","H15-PS-04-CONDITIONAL_PROBABILITY","EXACT"]],
    ["qid_v1_453586a8eb55dbd7dd9b0a3fe70367941bbb717e446fc65e1140ffdbb166c0a1",[0,11,"3c1b286cd65013cd4bfc057a6dd11fc52493d151edf192f5ffe6674f05c6d853","fc7503b08db9f2f973b99a7545d2e4eeebd7482d3b72cee9b3b636ee5f7ca917","H15-PS-03","H15-PS-03-PROBABILITY_BASIC","EXACT"]],
    ["qid_v1_e73261fff4d4ad09e740eda5f56699e041daa8022b8308599c8bf19234552e8e",[0,12,"3b3438a6a5153abd6142868d5a54a503405482a95ec13b3d8cc8c9055b87d84e","d50c8936259f1bf5709b8c71c2998ca738b0969d020706ef81218ad06c3b88b5","H15-PS-04","H15-PS-04-CONDITIONAL_PROBABILITY","CONTENT_BOUND_SOURCE_REVISED"]],
    ["qid_v1_a039d827e082e80d2b689aa2bae14af055b169e59e419e3ba49f413a0954c340",[0,13,"a3ebee60b547032cb33a58bbb1541eb1b0f83e9796d70600dfafc62aa9cf78f3","e39d74d507ac93cf1cc446ab8cb49cc6f8f3c81e1b69a795838c8da6f6f44930","H15-PS-03","H15-PS-03-PROBABILITY_BASIC","EXACT"]],
    ["qid_v1_31398a94b4f54c16e9b829e5fde183749136fbcd5b2203ee46d93d23765572d4",[0,14,"40c570e7acf510236d12592dc40bb8059312b7ed7c53066303cae28c54b37e10","1e726499f36800e1e42d10f7179927ebeb08988617159f054781189427e9914f","H15-PS-04","H15-PS-04-CONDITIONAL_PROBABILITY","CONTENT_BOUND_SOURCE_REVISED"]],
    ["qid_v1_f1b453f4310fc47e6be1cd5cf3edd7748d5b18209891ce545da598b9dacaa49f",[0,15,"02e11a2b4808057ade6405263ce7bee22bc2502f9bdc7659b56666114e66f3e1","c29119055183e7d6f5574199418f6befcbbd048dc3528dcc435825f0b9a92074","H15-PS-04","H15-PS-04-CONDITIONAL_PROBABILITY","CONTENT_BOUND_SOURCE_REVISED"]],
    ["qid_v1_2ae26c2fd1e56e0dca194953207888b41aeeaf66c305fe5d369d397abfec696e",[0,18,"e97b1c264a029d39173414c8e2d07197ee95f2c2f399f260038c018ca51b2525","b2e6546d13b1a1a41a6a80d52eeeea75591bcfec7ceba9805bc9a20f1511c83c","H15-PS-04","H15-PS-04-CONDITIONAL_PROBABILITY","EXACT"]],
    ["qid_v1_b8665e05eb4f33031bf4b77823d5d6a5cf70bfac07ebe112b9b5440a69278379",[0,20,"69f97ad3b7f3278f8a5a453514af32024bbcd849b359a301108f6ee946e65507","8158d88a3bd7cde8741aad52b566d80284b79267c36ee13e06290dabb9f6c5d6","H15-PS-03","H15-PS-03-PROBABILITY_BASIC","EXACT"]],
    ["qid_v1_9ca735fd8c8b3ceb679c94ea599acdc9e22c78790b97c555d399d00b3b53c2d3",[0,22,"0020a32a97af9dd7da9fa4a4023c8697f6190bf9e13fb6b2534e10f72a410441","0c53fe0600b8bdd01ced035769c408ca90bb8c9ed2e0339f2799e7dfac047647","H15-PS-05","H15-PS-05-PROBABILITY_DISTRIBUTION","EXACT"]],
    ["qid_v1_83faa944d05208182cfde3934bad1af4b0f785b1fb7cc8d672e38dc2b3fc8492",[1,1,"7f0b13be11e5d76f106e8587764b9ec3fb18349cfe93bdae165443dfc5d39722","af66293809d23eb2df29674100321e004c50aa7f68a5b37fd44faabacac7ea4a","H22-A-07","H22-A-07-SEQUENCE_SUM","CONTENT_BOUND_SOURCE_REVISED"]],
    ["qid_v1_f4e4d45c212491ea280f2f019f01165ed847dabba7e469faf03b81d854d9f0cd",[1,5,"a77e4b5e2e5fe35ca7443d98b3ac8e5c11cbc461269c004c8fce389118cbcd20","05d58fa6653eecd974f0504b38c60d78da959b8e52ca3ecafde2fa935934345f","H22-A-08","H22-A-08-CORE","CONTENT_BOUND_SOURCE_REVISED"]],
    ["qid_v1_f0c0b03765542dc57ccdea612382de86ef4c7965266e7c6ec3094016033facf3",[1,6,"4413f0855a897736bea2c0875433edf7becbb642e06bc090ac4ac75eee19c489","3d9e3734bcc78b66e95ac31c39129534fb85f0961c1fe534988501f7ce2e5f29","H22-A-07","H22-A-07-SEQUENCE_SUM","CONTENT_BOUND_SOURCE_REVISED"]],
    ["qid_v1_c55894718d8411a97f879d4666567f9491a98af78737b789636187b4ceae26f7",[1,8,"fe98fa7a21841e4b0374cd5febda331fe51c5bbe1830103b93fd76cdcb9479f8","3c5909de64da0aab66495f038ee946d62b51326e0c84014344b1dfd5b4e67df7","H22-A-07","H22-A-07-SEQUENCE_SUM","CONTENT_BOUND_SOURCE_REVISED"]],
    ["qid_v1_42cccfd37a01aa1dda303aab1dc77bee214abcfdd7cc7e65e3d8509178655f39",[1,11,"c1d3ba4256d7169bec5c4c0e5d631a382560b20fd838fc2e8875b1e7769b7ca7","a4dddb4217b785dc04026f6cc0c361be27371657cf2ac2b91c73f395334c9d79","H22-A-07","H22-A-07-SEQUENCE_SUM","CONTENT_BOUND_SOURCE_REVISED"]],
    ["qid_v1_bf34ffaa00f394790229f0c419abea128fd46d63914d57d6361c215f92b9561a",[1,14,"91a84bce6e36cb0b6fcb4d42b23bc693cf20f9b91e8a4324387ae60b77b9efd5","e62c9f23f185011e6626c07c65281d32385903f387942d4709d7620dd21e981b","H22-A-06","H22-A-06-SEQUENCE_BASIC","CONTENT_BOUND_SOURCE_REVISED"]],
    ["qid_v1_3f57c8d6e4f4f479fb865bf0a3f005c2183e4be9c8ebf91fd539506a141e5a8d",[1,15,"ff5da56b917007a407014058a351df6a99401f98dae023567851e02d9c42b35e","7ae5e409d4c79ca7e93ff4a5673d09ccde74371dcfc4c2ebbfb3420f2639993d","H22-A-07","H22-A-07-SEQUENCE_SUM","CONTENT_BOUND_SOURCE_REVISED"]],
    ["qid_v1_7d3fcac85977c84a2e105c21a291a0c69366ebd71bc6b8808a2c1db23059811a",[1,16,"d9ef35afc1ba5c768ebb1212db69db04c9d14450c94c007241c2a0e3ad440e02","c2bf38fea1690be676529e50fd7329478fc8e3620da36d6dada080f5d4c95487","H22-A-06","H22-A-06-SEQUENCE_BASIC","CONTENT_BOUND_SOURCE_REVISED"]],
    ["qid_v1_b30ac10289467f6efbd3115e17826ccb7fc3252d9d53e48dcb67149db8a47f5d",[1,17,"27e6014b45c5f61f199b1d4bc5a543c60c0121817ceabde092099134c16560f4","70d2344fe61f6db67f1f0d2268a64f64050e7d45b9df8514752855d0e070f6dc","H22-A-05","H22-A-05-CORE","CONTENT_BOUND_SOURCE_REVISED"]],
    ["qid_v1_06edd9b5bc664fc6459a50d16a0528887786e851d26cff6be4e4e471dd8f6759",[1,18,"606a3f3a8428b79f7d88a140f0bd8e53f4721e9729cc8328d070972f6f8b9da0","7bd9eef61602ed12dd88954ceecf19a8a3971b69a394c8c657039512126b58b4","H22-A-06","H22-A-06-SEQUENCE_BASIC","CONTENT_BOUND_SOURCE_REVISED"]],
    ["qid_v1_c473ac52d8534e8c3596e7ce277574e2d9f5a318ca1faa3b540e196caae763d4",[1,21,"e6d1a85995e63cdfdf6d2549a952da225903508f26c4754c4843bfac4d01243c","9ac7dde93d1cd0bcc935053a5f771974bece80fa904411d74d8422617b491a2c","H22-A-05","H22-A-05-CORE","CONTENT_BOUND_SOURCE_REVISED"]],
    ["qid_v1_b21dbff2975afde7142d7d276928ec5a478608159f99a89a2555605d4719afca",[2,5,"df49100f6325b86def622419ef7ab1432463c5813ca119b44703246664567103","c4256ca04bb9b03248ff1802adee4cc9860c7e6bff094d8fb7e56ec24f358d77","H22-A-07","H22-A-07-SEQUENCE_SUM","CONTENT_BOUND_SOURCE_REVISED"]],
    ["qid_v1_b6b0eb14aa0f71fb283de2dc7d0cad17cbf709a6a3aab8d52c092ccea2030b90",[2,6,"a724f53d7e42f08f606d6135904bae7d9093ddc7e92774125c2972aa1651d23b","5af2c036a3da403c12d8fd03ebbf095215efbdb9fbbc810b4ca995c323d4d62d","H22-A-04","H22-A-04-TRIGONOMETRIC_BASIC","CONTENT_BOUND_SOURCE_REVISED"]],
    ["qid_v1_e573324d8919ac7f5365fa28c61fe3c3f975adadc5dbc966177bdabee0b65dee",[2,9,"b4bc837d34570751bc4debff5cf267dc5c1797ca1599df9764b71bc34ebad8a0","26873fac2044d2181fdbafb64e71eb6c18a2b87fe0cef02a3157b990fe36f9df","H22-A-04","H22-A-04-TRIGONOMETRIC_BASIC","CONTENT_BOUND_SOURCE_REVISED"]],
    ["qid_v1_320f136ea254442a3d0ee92209d496c086ad50612753414e4a88bda3879b0109",[2,11,"232076c061a20d688084b6bf1b7a099bbbaa867977b9d6d1e12cfaa941384f5c","6d213d5652bb3aac8c3114d4a0d0f54d239d186b238595c141b209a9751bad21","H22-A-06","H22-A-06-SEQUENCE_BASIC","CONTENT_BOUND_SOURCE_REVISED"]],
    ["qid_v1_933406b4c383856d7da7026e9255ceb4c69f3d6565f2591c89544804f3034c39",[2,16,"bec9a99aa9b0cb93d198c059227d9fd904fa7224a7b33cb0a821d78d4f469340","5ff2b5cc202fe540139f560fe3709362d1a89a537ae2ecd33194c648eb8083a7","H22-A-06","H22-A-06-SEQUENCE_BASIC","CONTENT_BOUND_SOURCE_REVISED"]],
    ["qid_v1_ff69ecc328dc9481feeb1d4f1bcb2def2f7bcf0c4dfb348e577be05e89e4367d",[2,17,"83ecb034ac60b6c72398c40677635cb58421cc6472739a42cc9082d484c4f5dc","d29864610df15c6940dbc468c0b7b32aa83244945789a3062f10b29dbc108fd2","H22-A-06","H22-A-06-SEQUENCE_BASIC","CONTENT_BOUND_SOURCE_REVISED"]],
  ]);
  function reviewedDisplayOnlyCourseGeneral(record, filters) {
    if (filters.grade !== "고2" || !filters.curriculumKey ||
        !(filters.courseKey || filters.semanticSubject) ||
        hasMetaFacetFilter(filters) || approvedOnlyOn(filters) || filters.primaryPaths?.length ||
        filters.L1 || filters.L2 || filters.L3 || filters.L4) return null;
    const expected = REVIEWED_DISPLAY_ONLY_COURSE_ROWS.get(record.questionUid);
    if (!expected) return null;
    const [file, year, curriculum, course, subject] = REVIEWED_DISPLAY_ONLY_COURSE_EDITIONS[expected[0]];
    if (filters.curriculumKey !== curriculum ||
        (filters.courseKey && normalizeCourseIdentity(filters.courseKey) !== course) ||
        (filters.semanticSubject && filters.semanticSubject !== subject)) return null;
    const display = record.metaProjection, fallback = record.unverifiedTaxonomy;
    if (record.sourceFile !== file || Number(record.year) !== year ||
        record.sourceOrdinal !== expected[1] || record.assignmentFingerprint !== expected[2] ||
        record.sourceFingerprint !== expected[3] || record.sourceGrade !== "고2" ||
        record.sourceGradeStatus !== "VALID" || record.identityStatus !== "VERIFIED" ||
        record.sourceIntegrityStatus !== "VERIFIED" || record.sourceStatus !== "VERIFIED" ||
        record.sourceIssueHold === true || record.contentType !== "기출" ||
        record.metaBinding !== "text" || record.taxonomyStatus !== "UNKNOWN" ||
        record.metaHintStatus !== "-AA" || record.metaProjectionStatus !== "DISPLAY_ONLY_SOURCE_BOUND" ||
        hasText(record.metaProjectionFailureReason) || hasText(record.problemTypeKey) || hasText(record.templateKey) ||
        normalizeCourseIdentity(record.standardCourse) !== course ||
        record.standardUnitKey !== expected[4] || record.legacyStandardUnitKey !== expected[4] ||
        record.subUnitKey !== expected[5] || record.legacySubUnitKey !== expected[5] ||
        display?.projectionStatus !== "DISPLAY_ONLY_SOURCE_BOUND" || display.displayOnly !== true ||
        display.curriculumKey !== curriculum || normalizeCourseIdentity(display.courseKey) !== course ||
        normalizeCourseIdentity(display.standardCourse) !== course || display.sourceBinding?.bindingMode !== expected[6] ||
        display.standardUnitKey !== expected[4] || display.subUnitKey !== expected[5] ||
        fallback?.curriculumKey !== "" || normalizeCourseIdentity(fallback.courseKey) !== course ||
        ["curriculumKey", "courseKey", "L1", "L2"].some(key => hasText(record[key])))
      return null;
    return { curriculum, course, subject };
  }
  function reviewedHistoricalMappedGeneral(record, filters) {
    if (hasMetaFacetFilter(filters) || approvedOnlyOn(filters) || filters.primaryPaths?.length ||
        filters.L1 || filters.L2 || filters.L3 || filters.L4) return null;
    const expected = REVIEWED_HISTORICAL_MAPPED_ROWS.get(record.questionUid);
    if (!expected) return null;
    const [file, year, allowUnspecifiedCurriculum] = REVIEWED_HISTORICAL_MAPPED_EXAMS[expected[0]];
    const identity = expected[4].startsWith("H15-SB-")
      ? REVIEWED_HISTORICAL_MATH_DOWN : REVIEWED_LEGACY_MATH1;
    if (identity === REVIEWED_LEGACY_MATH1 ? !reviewedLegacyMath1Filter(filters, allowUnspecifiedCurriculum)
      : !(normalizeCourseIdentity(filters.courseKey) === identity.course &&
          (!filters.grade || filters.grade === identity.grade) &&
          (!filters.curriculumKey || filters.curriculumKey === identity.curriculum) &&
          !filters.semanticSubject)) return null;
    if (record.sourceFile !== file || Number(record.year) !== year ||
        record.sourceOrdinal !== expected[1] || record.assignmentFingerprint !== expected[2] ||
        record.sourceFingerprint !== expected[3] || record.sourceGrade !== "고2" ||
        record.sourceGradeStatus !== "VALID" || record.sourceStatus !== "VERIFIED" ||
        record.sourceIntegrityStatus !== "VERIFIED" || record.identityStatus !== "VERIFIED" ||
        record.sourceIssueHold === true || record.contentType !== "기출" || record.metaBinding !== "text" ||
        normalizeCourseIdentity(record.standardCourse || (allowUnspecifiedCurriculum && record.unverifiedTaxonomy?.courseKey)) !== identity.course ||
        (record.standardUnitKey || (allowUnspecifiedCurriculum && record.legacyStandardUnitKey)) !== expected[4] ||
        record.legacyStandardUnitKey !== expected[4] ||
        ["curriculumKey", "courseKey", "L1", "L2"].some(k => hasText(record[k])))
      return null;
    return identity;
  }
  function reviewedLegacyMath1General(record, filters) {
    if (!reviewedLegacyMath1Filter(filters) || hasMetaFacetFilter(filters) ||
        approvedOnlyOn(filters) || filters.primaryPaths?.length ||
        filters.L1 || filters.L2 || filters.L3 || filters.L4) return null;
    const expected = REVIEWED_LEGACY_MATH1_GENERAL_ROWS.get(record.questionUid);
    if (!expected || record.sourceFile !== REVIEWED_LEGACY_MATH1_FILES[expected[0]] ||
        record.sourceOrdinal !== expected[1] || record.assignmentFingerprint !== expected[2] ||
        (record.sourceFingerprint !== expected[3] && (!expected[4] || record.sourceFingerprint !== expected[4])) ||
        record.sourceGrade !== "고2" ||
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
  // Exact original 2015 Probability & Statistics school editions. The H15-PS
  // authored range and per-question source agree; pending metadata holds
  // keep their normal status. Fill only the missing ordinary search era.
  const REVIEWED_MAESAN_PROBABILITY_FILE = "original/high/h2/1final/20_매산고_1학기_기말_고2_확률과통계.js";
  const REVIEWED_HISTORICAL_PROBABILITY = Object.freeze({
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
  // Reviewed school editions carry historical course evidence for ordinary discovery.
  const REVIEWED_JEIL_PROBABILITY_ROWS = new Map([
    ["qid_v1_1e13481365e4b1231f77304c7c3751b30691854c46a027470ba8a7866838d506", [1,"812549d2db931598cc735333b09814fa49cf0aad1a5dd0a115275958da6c0a25","7d9ab72fe197f8a09cf47bdceac670a543a9253a1d44a2ae34f87c7d250f78e9","H15-PS-04"]],
    ["qid_v1_816a2b0db5f2086e3a849620ee20d1f1c6e67b7d79b28f592dbec450ed04b767", [2,"03141402a7b811179cd61c2b48b16178fd744f268bf5241569129916c17677e7","beebee9b2f0b8c18e429fed22a22686794ed188ffac224e8b2afcba9eff81b2c","H15-PS-05"]],
    ["qid_v1_d57daca9ec4f1954db1cd23c00d927184b98920489392278e2bf54fb44688452", [3,"01afd9f3305afb195c008f9e172ca62f9a8d7b9accf116a9856fffdd0f200b3c","47b648a7759faa17e1cfef4e46723706fde9ed44d6b7a7d1c6ed47b0ad487d14","H15-PS-03"]],
    ["qid_v1_167fe27f3e83e38c29c64cb4d69319ba1bd354bf4ff72db206cc1d99f6bb9329", [4,"d80f0eaf74ab5f20d01c5561f1601edfece03028300e630c0b63870446402ef9","826a5825a00258088d79c35d8662a50365b714e877794340dfd288378c6a7e17","H15-PS-05"]],
    ["qid_v1_2d5c7a0cb2b9378880b5dd163ed29c07b1d7061074be6f0ec2642b594a883a15", [5,"808de8f642c8cdb174df7d65338a61c300a5d18df171c3b253a7c73af1be303c","7d8996ebc9a2be1536472e77883a3b681659142e6d928d7fedf035736a9174fe","H15-PS-05"]],
    ["qid_v1_edf7ceeae0e046ea648581e376f4c5695f8c93df4935f371d9bbd265e891a1f9", [6,"1b6830ddb2628503b868bd54483324263761a9758e48cb693cb421dc99ff74ed","d95eb676b08d152bd36fc5e01a0ef1592a6ee1d5d4cf82e39f9b67ae4d822262","H15-PS-04"]],
    ["qid_v1_48fb34df604a53dc20510ab05d6d6e16f1a0166ea8f4e4ab85b804154771fd7d", [7,"a72b3dddec121722c9beea886b37d712fb3aa48420f1d93789094b08f520786c","627b8e2009117fbe8e35e1b8859251bd56c6b89167af3423a5cbf8a625ccfa0b","H15-PS-04"]],
    ["qid_v1_3e46fcd57229edc0491d2f187a2e95d1543a584d5463e1c3da783daf3a814c34", [8,"b692449f6940c7b972f648d0accc2983d5850f4f6a257e99ccb125d777272b81","acad9064079d0e87276ab9fdc581b462d408f41e0c4fee49462b16806ba41363","H15-PS-05"]],
    ["qid_v1_ab075d672018b109efbc902c789b4a41667d169f2868dd1029942676d68be612", [9,"027c163a50fd4e9b42edd4bce75ab98cae0011518c75df69591fc1288cf0cea5","66b0f3ad69beddfd7ec65c558207065791d86cd6b5cb72fdaaf2775c84fd7835","H15-PS-04"]],
    ["qid_v1_2e882abc51906115265825b0e2e2daacbe1c93a6819013065e17e4dcca4e594b", [10,"b5f77fc4309be712aa804d6d5b193aea17736fa6b043f58dceacf09cd532917f","3cf00b17758b5f540dccd23003fc77e62e9f6bd61d2314d9d6051f071ddd4fd7","H15-PS-05"]],
    ["qid_v1_e4c9df9ae48b200826b3741e2a56ce025a156b5602d656c278fbb55d1065cb65", [11,"b519e71ea377e3835033fbbaa30b9437c9067e11d1be7764e4ccf5370531c5c7","c48416df7607f7efd59ff23bf03c12372ea2a8a6a5654fee2acaf466a305d051","H15-PS-04"]],
    ["qid_v1_0fb40c0e0f7626e5056201a5ef87030f85c250c14017981dbbf96e8e81d24626", [12,"818fc32fe7994a164f210b694520e03f234492d13beff5f52f079e4f757d2e6e","89c2bf1579fd39b4fe436d5d00088c711f391406c6fcc577e55a3cf7e39026b9","H15-PS-05"]],
    ["qid_v1_428281021e4060c1dcc7196e8cb5b2c641bcc5ef2048c873d607c30df25ad4c7", [13,"2775e7281d3d183e9dd383019859d27cae92d8b01bb6a0c08d3ad3c6a0e110e8","58dfb3e70710278892fce62287dc70021ad6b6e46ee45daf4c1f30c648317858","H15-PS-04"]],
    ["qid_v1_f920a51cddf741954bf5a683a9bc5ca91e0037caf03632d6cd87c8133dc4b3d3", [14,"4e369c666e292deb1901891cee3cb6902ac14e3665dd47f79e1a72dc6eb87b5f","17fee045ab1e76d56c6f6ee1d67ae04d81545a1d7ee37367ad7f6997c7be4e17","H15-PS-05"]],
    ["qid_v1_cc957e2b70be914cf49a94e3d642db5fbf622425f38dbad046e8304456c76744", [15,"0185f5e921da80b7ef14c265e8dd8ab0ffd293ab76e16b8bb002194438e2c619","2ba90cf1cded6a56a2333edfa8229f7b8345aaaf9de19dc88bc6662cf25251ae","H15-PS-04"]],
    ["qid_v1_8a381601f48239b06cd164bbd7e73315b2100ee0bd17e5f12f3f36d867a820bb", [16,"4df9a18cf8fa68499913f9ac57228512582cb0fecb1abeea95255547f29fd772","c5c529c39e06c23275ab894036e73e3df1e04b25895454b4696436966e9c3a19","H15-PS-05"]],
    ["qid_v1_4f669722cb8571dde327714054b3acfc0dd34527cd2aadfc651628185e309cb7", [17,"5835b9a970e5381136c163a90fba5fac13131174e4af232cdd1c716aa30708c6","1d5d1f63f4eb21174e3f4d1c238e8602c18e9b708b88c82dcfe11c8eb332f737","H15-PS-05"]],
    ["qid_v1_67f04bac066a722a97d65d3eaea288c1349886832f565b8c47e8375937c3068e", [18,"d8596a2492404e94ab141b12da1ba6fc59c995d807b6171f67d337ea10ecda81","28d71a5ac1109364334b04eeb04c1dc73d042a5288166d72a494a2d44c65e0e6","H15-PS-05"]],
    ["qid_v1_23dd256701bdeac37834b9eb8a2ae91d7b3e7248f02f77e6b2495819ce6a1c8a", [19,"15b9076262520d4be3746c55c28833098b4e0851a56bb52c8a9d4e4468eb1bf7","7bdc6638e710ed8f955f91771a5ca986d20d8d0dc9938c39d45c04802149fb77","H15-PS-03"]],
    ["qid_v1_6d96a7d9983a895a22a7b050d89818c011d888cd16abe50482f045c469c376ef", [20,"8762809a13c9ba3555b2aa7aa175e9ae94bfad3d8284f7aed06d5ebb9b882ddc","b7c186076cd94d02a34e4a2382ae94b2d38f1240b7c9bc17d19d7657dd76c298","H15-PS-05"]],
    ["qid_v1_1a82acced8532f477eeb36e517dcb4eb53c1a1dfeab01366bcdfb6fdb8729130", [21,"553f38d1f24e65c4127f01153bcf9a352649f890cb6c4ac196c4d2ef0af4c187","4777ff8f834af5dff28e6cabf75e68090c81eb98174f4765856d11a35ec58fb1","H15-PS-04","H15-PS-04-CONDITIONAL_BASIC"]],
    ["qid_v1_11222f0a3ad66cad4aff6be174d252771455524ba057cf038bae48d412d27fc1", [22,"0e573a850df296d41a2d68c62b2739d8c65f9bc04cb2bf9350ca46de993ffc17","ba340baaeedf5258b4e81f6a7a95b4d2178c9299c480b4a0b300f76ea225df15","H15-PS-04"]],
    ["qid_v1_d419e5fc5c59a953719725d8eadbc5226f7d0ad78c940ca32be52a2a40c00667", [23,"847d770ede2d2d9cf2c8bc92dd7f5bcdd24b5410607d551d1f2931be8c117286","48fa3b0f6df6e89c440c010ef697d454c95fcd5c63885bf309b434b334a3ebdb","H15-PS-04"]],
    ["qid_v1_1342d802b835bdec66b3b62c610cc2fdbd8ab4d3d37273a27646bd92b0243b4c", [24,"37bb4d442a22977f67cb16724a73283ccadca306595046fce983e4bf78a467d0","2156d122a462cdcfe32ffdada27573b7fdf7445067514de0fce3f4c73364d793","H15-PS-05"]],
  ]);
  const REVIEWED_SUNCHEON_MID_PROBABILITY_ROWS = new Map([
    ["qid_v1_3df3a04954f62c85296f28e91cdbb86c4d524bd20b03d8d9c83c8bd61fb17f20",[1,"8077a803300025f48bda72414be69a5fd4324c43548dacf76a2df29edb8777a5","d29d1f86fef038d5dac47de5477945ae88029677e590c61dfd09d66c23679832","H15-PS-01"]],
    ["qid_v1_8d542b81abd03dc944a8d9e8e06818410ea6151e765aa4da8cfa91f83db99910",[2,"189e7700ea8b7a33554dadb3b1670a8193b986281cc5577795071318df00d30f","5c0b9ef214fc875868fc788f6bf7399b0f2607c126d3e8051c39f12b5d091bba","H15-PS-01"]],
    ["qid_v1_6b0e4ce980b5cd9da74afc44b2815f44880aee07f85c676fe0691dfd9d067467",[3,"811e35b0c7eab2b2e859428b6234fdcae029c9bcf0dd545c121085edb6e0c93a","2c21e3c5051174fadd5cc323902bd7d3dc41f4ce28da36fdf937efc874e017e0","H15-PS-01"]],
    ["qid_v1_43d682a2d97ccd04eefdaa1f18ef3f54a31dc50ff77b064d3ee015a4472b87fe",[4,"675e1d55fdbced84fe1d7cb7ee74ab5cf7ff744763bc95d0423ce525cb2f0847","6e6946f6ba5e4005f84efb0d1c15296e34d0b4b92ee95d05b1eab38f2e11c60c","H15-PS-01"]],
    ["qid_v1_4023146c3ed5ffe3fad3ce9e750532476b7732dabedcf9ce2c9eab0fa81a13c3",[5,"07ff81a6200026e66efc624a7a0f36f38069e66a38958fedf1aa5bae01908027","32c473cce9377655af1dc30cd1115da9361dbbd2e9dea779ca4ccf4d03066187","H15-PS-01"]],
    ["qid_v1_2aa11f39f844b8cb91b0400fcafd8435efdcaa828601ba847d67010d0935cbdc",[6,"1e4ad89043a718b236790c4328ad1615988f8b6b4cd5863bde0e14de1348b044","2349e8ea4629b51ba101cf3b3af5375c1e970a6489f9190ff6298dbb8f243f23","H15-PS-01"]],
    ["qid_v1_5585ce50bd42a25ced844919c9d47b25e2cdc2e1a5532b53848ae87cdcca9c39",[7,"2b390dae392624e67ecae3110ead346e54a82b41ff34ee46ef110e9afd55aaae","fca7ea64b1712e8bfe41964e262ca9e3d5c8e8ccda324c0ae7f4ca1774a48dda","H15-PS-02"]],
    ["qid_v1_1e83b2735fd2e5ae71dd7daeed097e6db5791773e224b37b8de88f193c511a82",[8,"dd521cc8b4e73dae91aa928e370e3c2e3bbd2426680c915c6cda184f991a09d4","1ce142c9603494acfadb796d8d251ebdcd6e2d0bfef2d8e6b37fe7089d5d236b","H15-PS-01"]],
    ["qid_v1_83e9e4054586d6d300e402c7793ad17ded100f3a1b9ef671bee3bd67523ace97",[9,"45aff887cc1ec4dc760d0737f8b4076298ef22c83b5be9359c0f24b1bb4a532c","53c678557f986790c6976e3e2130283c77804a95c319dc51fd841a92e20ee84d","H15-PS-02"]],
    ["qid_v1_1c00ed8f709b78ca487bd75c1fc20908e14090c2bc84c34293b0bef017e85ee2",[10,"c73f5e3271c302956113d726f0c542d73319aacf5d49210d83f76cd201fda9d7","2dbd1936d7672625fd46618eb7c0102b6fb3fdf28f8966bf2680007286d6f829","H15-PS-01"]],
    ["qid_v1_0786844ba645fd508aca17e5df4030f387d253a215c3c79097250c4b3bb5b50c",[11,"c2de43b3c2afc08d12bcc0f0cbfd51b0d90b3523128ef587cb49ecdfd0fb9e1b","dc6bb1a6c08c9424f5769d0ecf75b5ac42bad76ba2eeb0727aeaf3de7a993eac","H15-PS-01"]],
    ["qid_v1_8e5f0789520ea7b1a6d934bb33191b6a116965adf3bca7e4fcc708218f754c22",[12,"d9ff6e3f5a9c7b987ad39b071b9ff3c4e2b59836bb4915ad1283699515d75eca","4f3ef07a6301f6b8bc287163dbfcdafec0d41832c6f0cba06b76c63ec525fe07","H15-PS-01"]],
    ["qid_v1_9b8c4f6fe13a98316cb667f6a34ae58b3509d6334e85899a13155a22b18a55b8",[13,"1386fa3058b90d95dfce10c0a711ade328ed4250423f8c57ae4b17b448e9877f","ff2ca5f7cd7d61d8b3815f3b8230d137a6230bb90eea38554955fdcf7db8993c","H15-PS-01"]],
    ["qid_v1_b0c180e90b930f7a6e73ebaeca5c85bdb060939567ddfc251281efac0fba8938",[14,"abf585256ce08b1c03ae75a0f527e0c9b5d6264ebd093d13354e797df9ce5276","5eb61373432485efcc5dbe383d28944072f76695b461b929900decf76b66d599","H15-PS-02"]],
    ["qid_v1_52cb3d93ebb96ea1ec7bf28441bed2d8b3ecb2f87e754ad43a53f012a721b532",[15,"fce6d829d00ff7656f056309d6505a99ee1250da603239229ab01148b1b9b9f8","8c350c7cf839770144ba92a00c1183fdc10e4c43b7a54636a9619a39c0560c0d","H15-PS-02"]],
    ["qid_v1_2385441608308946c5625d617251cf5a23938847f464000b7c604a99e3e49b60",[16,"bb16d6baa176b088211911e769df1fd5d19236839f5ed1e19e1a231074611501","10e1bc2f65a2bface59d2c44b6ae410f06ea965bffd3bc390ab5ca69a724c8bf","H15-PS-02"]],
    ["qid_v1_31ba50d232f8ef05c3c08383ce1f1db49112bc13074ce29a49a110e13a095b6c",[17,"892b34bc59b64c8b2f58b3a151b48164da8751c8e58c3d7290e00578f7fc850d","30f29a62e8ef763ea9bba7e97b439279a002a4890ca2352a3a08ec31d6be45af","H15-PS-02"]],
    ["qid_v1_5ad47e89f8cc015a852657135e02036c72f692db3075026d4dee24661521e7aa",[18,"c95773b01dcca565f723b0a7e6491fecf648b9eb8b59f9a311ea002ba451b8cb","c81e5813773c69e510e6000e4878d609a2136655de1cb2065c5700a55e63a09d","H15-PS-02"]],
    ["qid_v1_5c4de8d8ae3853d20231ad09616e43244c4704fef7eb3fe2bafcddb4f08a016a",[19,"16d980ec0be4761107883d7d8b014bb2cd9719b868a4b166d08b7612e3515523","2cb7ce1ca1502fc06d6fe11a5b6d2b1dcd14f7c688f70b29bbf72e9a6db0eccb","H15-PS-01"]],
    ["qid_v1_5b82c557806c9a86d89b6697f79ceb2ac639332cfc6e8877be83613f30807b28",[20,"cdaad10291c5e3c5898b635879cf4d6e057a126959372c3b14e6100f256a61aa","c42ad7682ae1dc86b7d30fb5378b49d579be8f1444cf87b9b1236398cbc82738","H15-PS-01"]],
    ["qid_v1_f8e25b5737ad41eb3b49a69ca46a391364da32f0cd709153e07b67e96726a1bf",[21,"8c64213af7b9709dfea18f3c6d6842a233719593467ea6109cd1b56a95daeb13","4248a73843c3dbd030b3ad0ba7435f533577f675532b1c201d72d710baa1d727","H15-PS-01"]],
  ]);
  const REVIEWED_HYOCHEON_MID_PROBABILITY_ROWS = new Map([
    ["qid_v1_58b12b5000a4b637e8045f7bb1cb431639a41e86e95de3ad83ea7c57c2d8d75b",[1,"a06605e32cc08bd64abac2b21b249da4eda8ddfaae9d32e9ce49452ab251b089","97df509ba3de62b8b277c98390f89685b3242348ceca2e9e623a3840da175778","H15-PS-01"]],
    ["qid_v1_70e40f4a3a92e31f5abd011be7aff7e8b18a55241781eca6adcb68bfa3242569",[2,"559a2a830c1c108c0df399a4fe682caf3d740dddf57290ff1c313d3cb44abc2c","d765bc3ea7ba8bd73deb4405011977e5b4b0cda5a3c56cf76194a91a0b4c087b","H15-PS-01"]],
    ["qid_v1_77984c84a43f3690d87988ef44e5e3a0b8ef3bd547a848c1139d80ccf6a31dae",[3,"2c05334222ad1390d53cac2a15f5cfce952c64319bdb73a02b4b037a6892e511","63d03ced20465a15011d472c5d52b4ee8ba6dd4387a8c92ebf1d9c65de45f039","H15-PS-01"]],
    ["qid_v1_2885ec731f71c7c3a69c077b9b3af85a84344cb9100f0c0cd49d27f6d30ea619",[4,"b1d5522efaefbf536919618bcae8de24ad981dd080480d2c8a173e5ccacebd75","9d2b8f204d255b2eb357d854d2bda162d62fd24f60f5ac8ed1aa44bd3e2ea2db","H15-PS-01"]],
    ["qid_v1_bc942e8659284c42b758342f21591d24fa40d6f7033a73ccf8c1a58233d3696e",[5,"80765a6c733c19a2fb4899bc164ac125fb3f17fe0791323d9b14ad828824aaa8","8ec6b3f80ba4d85ce0fef4949fdfc25129f82f1229a4ad0910c75899287c6cd0","H15-PS-01"]],
    ["qid_v1_b789811a1c64c43e2b6448d944265ddd8fcb84560af7377248e8ad4a6e1a23dc",[6,"b1dfffa836818d056e4ae44c70fa9b6b9223a9bd370c3aede5c23fa7fca060ee","340dab4bd4b35aefd9ca8f386a89d5cf03c47c35406a5f036e2a332d508298df","H15-PS-01"]],
    ["qid_v1_3882fb6ad6220269ccbb846c8d802916ac645aef3a3d8e346834f2a038b05ade",[7,"f194f7c733a913776325f4528ef0437f04150263d77f3e6daa04a18c400c8d69","973ed781b159c15989dada6f4ff1587bece1e157233f1428c5925c0e61102601","H15-PS-01"]],
    ["qid_v1_298a075c8a90390770fcfc469490bad090c0894111c6b736cac189700719797f",[8,"a435657bfd3116279867f939087579c14fde2deca26d15bc0f1189e0d5a22c63","2d263c638efba1c021c937f0d655f5511fb28a602e1261d4c65dc35f9543d514","H15-PS-01"]],
    ["qid_v1_7e5acc06303f89cffab28255a96e53ce7508db761d0fae025f2a426d1df68f98",[9,"506f95269080ae8131e8679b3cb02036483351aea36c2cb0acecb476f84ee25f","bbc9ec87af943f7432a7684356ef1d589dc8267c256811cbefa74aa5d473ee85","H15-PS-01"]],
    ["qid_v1_34912a91e241b190a5ce52251c5136dcf32d416b6433accf767c18394e77e22f",[10,"fbca02574ef955913f6aec8ba7eeb5b646b45f461bb281f237c9581c2ae41244","6c7b9535e1167660e230458f2fa5dddb1a75f02668200c681ce356c63975515e","H15-PS-01"]],
    ["qid_v1_f5934985caef62f50f45d4c6e5f017b8f0ddf4147d124313d3672f7286ed064c",[11,"2ee825912c37049569696c8e90bbfc5bd8637431ae73f0246013053638dc7cc6","03134f718a83cd8a3c1615c1a0d5f29bc4d82cc42cf2ada1a25817470d313d04","H15-PS-01"]],
    ["qid_v1_a2fa2ad6451efbfafbfc214f476c9e755ea41ed85e95ca14d1f7bf49c2798a36",[13,"3810018c53d59041eb62c5c512a65b3fdaf0fd70ee50331a89128bd97811ccb3","a30f524f9885d402e9e44ad9e43351be9163bea638e3fd04c91ba3664305e9a2","H15-PS-02"]],
    ["qid_v1_e1faba43d63730b36344140e93d1d2d204dc21a7b8671c37ac2ddb8bc1e2505c",[14,"668b3188a96afeeb3718b0dcb8935d527e8db8df7e9aaff3ac983c2fd95c398c","382c9d905bafb814df93e5afd4c4493b114dff8fea7732f599a4c349aa0eaa68","H15-PS-02"]],
    ["qid_v1_48e7900a73cd1bcc8e931c8cb9dbaf8481f8bb595dcb59b3504e87fd5d7ff44a",[16,"3b458be489df26b44c86c95d78bbe52a47d8aaf25c224b644da004625863574a","00f79e950d37cef2c8aec61ab9db5cd11b334433d584f54e237dea7cd32ed9b0","H15-PS-02"]],
    ["qid_v1_6c625fcb1cffe70a92a18c099fa7e76e81fd670456481575f400183bf64f5725",[17,"b9a37a27ff7b69a96505978579eda60f12633e9a489575ae2553dbf52db075d7","5171f1b4eae158bd5580cb08fc4b447b60c697c8a10ae2c0cc12c2f62796fab8","H15-PS-01"]],
    ["qid_v1_e39d95e93038438d4d0c478d3c7cf24c5f03f210585f5f57e8ff270c802fe499",[18,"14ddc214f90f1264f43e96e152f52596717d467625e610b3c015e8223a8ba648","57f61c62f9e4d031051899877a406822982de838e9feae04716449938e40baf6","H15-PS-02"]],
    ["qid_v1_2062475f84727bfdb94befa0fce507aa1a7b497f9830992ec567b39792d654d7",[19,"c9719096ae847dac369ee3009920684bec6b4992942868323db2ca9a46b67d69","95f83faa53e7f97f28012d16c90a8c3096192b51fda68c2880784ba73166a299","H15-PS-01"]],
    ["qid_v1_9b75fd2a1926739017dd1a454effbeab1f32561a770e2fa084398f35448ca4ce",[20,"0faaed8bd8075f121c89a00e306f5d57064ae92986bc1675b68686dd9d6e48e5","cee0cc8d528c7d9d5e1576b07d489f55efeee48a8751efebac7df31a71612215","H15-PS-01"]],
    ["qid_v1_681dc80be1568edab3572fad272f60c031dcab54189221c93d909263bf44f85e",[21,"dae2de485dd05e4f530b5b74fafab91bf8391f95a22d0801eec48475ea5a3245","c836e98b6cbaab884cfe4d1282bcfedf08e42a42bb71f654790fc894e7604416","H15-PS-01"]],
    ["qid_v1_799aa3ee76c480ebd94124c66cc1fd920fe28e4da8cd32f4377f5b9f2902c7f0",[22,"0915d3b9aaeb9022e1cd5337854b27cdf3396910e9103b38bc7d3e5310851dea","76e4b2f2a6c7d3c2db8ffc1557d44c0fe446f4ae5ed74532fb84b09ff9aae144","H15-PS-01"]],
    ["qid_v1_3c6f1579165357eac838c0ec528506098eb26cbdf33b02a9096dc8d48daedfa4",[23,"dacbe2ce0b6ade6f53b73fa4eade92a3d9cb65ee8a0fefb84b7167a6fe2650e9","9bb10aa6d95f757521a4765f2b721e8dc0d543a48afefc4f5b5d6eeab8201388","H15-PS-01"]],
    ["qid_v1_0f6e3cac105e35a7ebc8688d3fc59dc866862c96b35a85f8329f91f52950f675",[24,"be1424773f12cae228e07f0d2b0e4a74031de25adb346970d23049b45b058c66","3eb598487e178e933fd6fdc08a7d2c346fa7969217de2741be2387bc52803635","H15-PS-02"]],
  ]);
  // Reviewed 2015 course provenance for B0166 questions 1–18.
  const REVIEWED_BOKSEONG_MID_PROBABILITY_ROWS = new Map([
    ["qid_v1_1c3de79bbfcd39420f2b678f914f06278cfd93ecd1a5168cbab01f607447f7b7", [1,"54ae4fd3bbe6a9f3e90a06e4afa2bd94c4af64006c227b986a06a7c1b4d28ce8","6ad0c9bd8f921849978142e3a534aca575194dec6102e38a59fadd506fd47d1b","H15-PS-01"]],
    ["qid_v1_8c48fcfcd60b31919356c76bb3c99632fa349c3b543541e1cf3d604c8eee1674", [2,"f2915bd53436cff5d48319892b6480bcd88bbe00f57f1e5974f330c883314f74","ec83a6693c7672f2cfcc393f9e000d25a3288681cb6bddb06c23f48e1743b857","H15-PS-01"]],
    ["qid_v1_892d259dcd1d8e2b159fdba83ec48b1788b82322f82509e26243a402fd24072c", [3,"109dd7d87695d02235627ae405c7303184c51cc9d3c2e658f7b305ce66b94ab0","e54c409e504871f1da63deb065d9927fe763514f230b2ac5e98df30e202ba1a4","H15-PS-01"]],
    ["qid_v1_6491837b7406cc5bb1e9bf9acef1a625f63adbc4dd328cd6a105c61fca20ae6d", [4,"c51110cbfdf1de37bd9ae24046a22c75fd351c7530f4da70caaa3cd293ef4b25","81a8511f030adf14a72c65667ce8a66f0867849968148f807aaf0acafd1e88a2","H15-PS-01"]],
    ["qid_v1_b2a6d7b87129b3a9245de92b88f46e83dc749a80c32b047cbef9d6e8a84f2775", [5,"5289f063ad553bab2dfa9b0372da6c3ab6c137b5c82f958d06abebf0ccef558d","fea627b085c584a5977c956a0e24ad548e629a760610f3d861e0d26794cfb91a","H15-PS-01"]],
    ["qid_v1_571c598b899a49f7967125280e71242f2d62cf6f6a7abdcddc8aaf3da7ae3b84", [6,"6f54c907088644da36dc90b9b54bae2582d73a21c29ce17596966c00b4993c24","0a7d06d8e475a316c37385bb395cd18ffa7fe7a14c16d1eb604eb88c10b82992","H15-PS-01"]],
    ["qid_v1_0cfac5c2679d93741158c75be72cbc14cfeb93c5cf05e2f162373d72b80a1ce5", [7,"83d512da36eee5ff89898825bd0f69c04bea7a98771471ef29645b7758deed04","d8fa380a3fee717fb1be0dd4777a1da4a2dd9cdce7414385e57879f758d277f0","H15-PS-01"]],
    ["qid_v1_d74db0ef77e277c61f1a256f4e764f2fcd1b455b28c011c416af8e11d3ab6d4d", [8,"4f6278ccb9a46cc75a0a1223380b69295028bf906b942e4c7fffb745348f169d","d719fc4419fbc906235f61f8d3de4d364e5d213c6fff314374e8f06580f1007d","H15-PS-01"]],
    ["qid_v1_230a7dad99eec8712b9dd1f6ece2225a06b19d73485b79184254b7706a6a07e5", [9,"12d9b4a6f662a09b4996f2cd1d7e98501bc7888b497b5eb0db768a7fd2eeaf14","f7db04591cbf3c0ed6717d437aa6fe8ebdf8f40afc4690e79d3e1f53af884873","H15-PS-01"]],
    ["qid_v1_ddb171ad8d7b54d36da5cf28d1fe36bb6563329aeeca2b3d4ed1b4eb8d4ad26d", [10,"dfd796b389123f0b8ede1e2770b602a91291ac83ac077216dc667b444a6ed68f","75390d4a5dbdabfc1863d7aee453058d7c4f8f7ffeb8795a7404b6fd3b70602a","H15-PS-01"]],
    ["qid_v1_861d011fabfa4168b3fd7f1d4e83b57bf4da11a2e0bbb56cf89f9491cb720300", [11,"38a0b88d295d0a384ede78d5003faa1edb24ebd283f5240dd11321381d2cb4fb","3d5b4bb7af82a2052175781f60115471f3b7268731a7264820397f1edbd93f58","H15-PS-01"]],
    ["qid_v1_b16cc44e23604cf76fee50ba7247a222cf58c4a8bf28721b07dfb7678ef96232", [12,"bb891061708fa535cec3837362e198021a844cb17147289c5c25a25698098b6a","f7a23dcc8bc6476f59bc7207da172658240dc647ac29ed035b0c02d731e3d959","H15-PS-01"]],
    ["qid_v1_60b93ec15a1878c6413f7b0006e40c3270ccfd418ee90042422c5636c75bf137", [13,"4a8bbdb2154bc887f5715fcb4bfbd2a067bf9f8b9005e168a29ae7ea1529369c","75e7d19c3d4bf56e2977facaff1ace79a894aa6c69648dd530f907b5969461b1","H15-PS-01"]],
    ["qid_v1_9c512344eb4650fee7f1badff59f73fbf3d18a79448a1c382f113389eb829ba3", [14,"3eb68dd812614562f2e7f2e0e9916fa47b0b935c6f858cf2ebb97989e2479e39","2f2e913ec8baeb25f412d5332d72785caa9981ea05f0df43485db7264f2ad0c7","H15-PS-01"]],
    ["qid_v1_2391b01b15a8dc38f327e1556b996ec09c652d216d9c99024aa29f3b2e4240ba", [15,"4f8a9012c62197440c8ce456b8c772f88a1b00b998130825bcd4e4272706da73","b90591f477ca05bab9b429cf0a9c0e6e07f557fb3cc01bf724a92eabe5ddb09e","H15-PS-02"]],
    ["qid_v1_8e77c89bfe61c5fe86d4003903df22d40689444f10db85d2efd95fb656a59cee", [16,"d1e8b53c35dcf819d93c418b083f850247bd56b27201a5b4207a3b38f994aca3","70eedd6aa9cfd2c080f9a09e66400a1fdc41254668d30f3a2ff03d17e0354019","H15-PS-02"]],
    ["qid_v1_0cb9525f64b1add7d5bb1e80591cc72149ea846724e31557c27273ef692a2ea9", [17,"fd1f5376a955f99ffa41fb5abc6c54890a796145d7d2ee0de0d2c4ba9640a3bb","f10108aba74a0679147fa57cad63c7ad356923d5d09ddd4e69144dfd38ee1ca3","H15-PS-02"]],
    ["qid_v1_25c78112fd521e6598c8dc735001466179cdf01353f161a5a86ee07990cf2e4e", [18,"657eea7a4037ae6929318567f958f76bd48847c677e0aca10cebf2c579c5735b","38501d8f4d8123627c9746e733ef75d25e7057fe61253d167aa82f890aa255c0","H15-PS-01"]],
  ]);
  const REVIEWED_HISTORICAL_PROBABILITY_EDITIONS = new Map([
    ["original/high/h2/1mid/23_복성고_1학기_중간_고2_확률과통계.js", { year: 2023, allowUnspecifiedCurriculum: true, rows: REVIEWED_BOKSEONG_MID_PROBABILITY_ROWS }],
    ["original/high/h2/1mid/23_제일고_1학기_중간_고2_확률과통계.js", { year: 2023, allowUnspecifiedCurriculum: true, rows: new Map([
      ["qid_v1_5ac22d12010425e59f43a41e06bf1f937fedf099b57ac9e1404c2756c14cd96c", [23,"abcbc4ff1986039d020f815009aefee85f733e3a0c98f84a1d5cfa867039165e","a4be0e42b2585e151aec1a73c7e03dd32a03995bf021566cb8f3bb59d98ad8cd","H15-PS-01"]],
    ]) }],
    ["original/high/h2/1mid/22_제일고_1학기_중간_고2_확률과통계.js", { year: 2022, allowUnspecifiedCurriculum: true, rows: new Map([
      ["qid_v1_e05eb376d46013158ddb070bba1b38f9026a79cf1d5e4d6d54affdbe88d23489", [21,"78a08c1f31cf6a2c8d05e1c6b11f039928f186aece13db21ce22e556492350c6","a72858738e39de32034aa020ba4e5f8ba5424e2973f8f48cdb36b2a8d5b150d7","H15-PS-01"]],
    ]) }],
    ["original/high/h2/1mid/21_효천고_1학기_중간_고2_확률과통계.js", { year: 2021, rows: REVIEWED_HYOCHEON_MID_PROBABILITY_ROWS }],
    ["original/high/h2/1mid/21_순천고_1학기_중간_고2_확률과통계.js", { year: 2021, rows: REVIEWED_SUNCHEON_MID_PROBABILITY_ROWS }],
    [REVIEWED_MAESAN_PROBABILITY_FILE, { year: 2020, rows: REVIEWED_MAESAN_PROBABILITY_ROWS }],
    ["original/high/h2/1final/21_제일고_1학기_기말_고2_확률과통계.js", { year: 2021, rows: REVIEWED_JEIL_PROBABILITY_ROWS }],
    // Exact corrected items with a current source-bound display, usable for course discovery only.
    ["original/high/h2/1final/23_제일고_1학기_기말_고2_확률과통계.js", { year: 2023, rows: new Map([
      ["qid_v1_e793912c010165473f78f1d6d4e9638affe66ea19b5f1b3900ed7939cb67819c", [17,"cf0f5de6c4c7fdc585f0433d3dce1fd44e45f3a7a06ca495280cb4c716765b60","f0933c7f6b3e6c6f3dac31eee28ccf9585118e3db19dce5c749969f2b0661434","H15-PS-03","H15-PS-03-PROBABILITY_BASIC",true]],
    ]) }],
    ["original/high/h2/1final/25_제일고_1학기_기말_고2_확률과통계.js", { year: 2025, rows: new Map([
      ["qid_v1_1d123638c1a65721f65e59dfdf91fd9c5034468e349a093d8b46daaa4c77d67a", [15,"ebdd6fbf7ff1cb49c66bf94a25ddeca89bd693dae48fae763cecedb8d3c6c5fd","794b75eb0442882a7952f7b70313b23d83ca1f5cf0b5a7ffa145dc88134725b7","H15-PS-03","H15-PS-03-PROBABILITY_BASIC",true]],
    ]) }],
  ]);
  function reviewedHistoricalProbabilityGeneral(record, filters) {
    const authority = REVIEWED_HISTORICAL_PROBABILITY;
    const edition = REVIEWED_HISTORICAL_PROBABILITY_EDITIONS.get(record.sourceFile);
    const expected = edition?.rows.get(record.questionUid);
    if (!expected) return null;
    const [ordinal, assignment, source, unit, reviewedSubUnit, requiresDisplay] = expected;
    const mayReadLegacyScope = edition.allowUnspecifiedCurriculum || Boolean(reviewedSubUnit);
    if ((filters.curriculumKey !== authority.curriculum &&
          !(mayReadLegacyScope && !filters.curriculumKey && (filters.courseKey || filters.semanticSubject))) ||
        (filters.grade && filters.grade !== authority.grade) ||
        (filters.semanticSubject && filters.semanticSubject !== authority.subject) ||
        (filters.courseKey && normalizeCourseIdentity(filters.courseKey) !== authority.course) ||
        hasMetaFacetFilter(filters) || approvedOnlyOn(filters) || filters.primaryPaths?.length ||
        filters.L1 || filters.L2 || filters.L3 || filters.L4)
      return null;
    const fallback = record.unverifiedTaxonomy;
    const display = record.metaProjection;
    const scopeDisplayMatches = requiresDisplay
      ? record.metaProjectionStatus === "DISPLAY_ONLY_SOURCE_BOUND" && !hasText(record.metaProjectionFailureReason) &&
        display?.projectionStatus === "DISPLAY_ONLY_SOURCE_BOUND" && display.displayOnly === true &&
        display.curriculumKey === authority.curriculum && display.courseKey === authority.course &&
        display.standardUnitKey === unit && display.subUnitKey === reviewedSubUnit &&
        display.sourceBinding?.bindingMode === "CONTENT_BOUND_SOURCE_REVISED"
      : record.metaProjectionStatus === "DISPLAY_PROJECTION_UNAVAILABLE" &&
        record.metaProjectionFailureReason === "DISPLAY_PROJECTION_CORE_APPROVAL_MISSING";
    if (record.sourceOrdinal !== ordinal || record.assignmentFingerprint !== assignment || record.sourceFingerprint !== source ||
        record.legacyStandardUnitKey !== unit ||
        (record.standardUnitKey || (mayReadLegacyScope && record.legacyStandardUnitKey)) !== unit ||
        (reviewedSubUnit && (record.legacySubUnitKey !== reviewedSubUnit ||
          (record.subUnitKey || record.legacySubUnitKey) !== reviewedSubUnit)) ||
        record.sourceGrade !== authority.grade || record.sourceGradeStatus !== "VALID" ||
        Number(record.year) !== edition.year || record.contentType !== "기출" ||
        record.sourceStatus !== "VERIFIED" || record.sourceIntegrityStatus !== "VERIFIED" ||
        record.identityStatus !== "VERIFIED" || record.sourceIssueHold === true ||
        record.metaBinding !== "text" || record.taxonomyStatus !== "UNKNOWN" || !scopeDisplayMatches ||
        normalizeCourseIdentity(record.standardCourse || (mayReadLegacyScope && fallback?.courseKey)) !== authority.course ||
        fallback?.curriculumKey !== "" || normalizeCourseIdentity(fallback.courseKey) !== authority.course ||
        ["curriculumKey", "courseKey", "L1", "L2"].some(key => hasText(record[key])))
      return null;
    return authority;
  }

  // Exact reviewed 2023 original rows with verified 2015 course provenance.
  // A pending L3 is not approved here: this admits only ordinary course discovery.
  const REVIEWED_GANGNAM_MID_PROBABILITY_FILE =
    "original/high/h2/1mid/23_강남여고_1학기_중간_고2_확률과통계.js";
  const REVIEWED_GANGNAM_MID_PROBABILITY_ROWS = new Map([
    ["qid_v1_c0902c01222b83baf4b77370321a17b4fe79b0d7cae73075658e1831dec4f100",[1,"3988d518ddf3c0d1c7261292e977169af3ba58ac63bb1c532c2140d3614c2f29","bc086aba98589d92631d9fb952de31e6bd9bd3b50bf51cb9f521a36786dd7c9f","H15-PS-01","H15-PS-01-PERMUTATION"]],
    ["qid_v1_c6e4a64950ff5029ad5e20b5d6b24b1689963d92a6e1e630b0cbc992f138345e",[3,"e760b52e687fc4d7587ef72dec0a46b644cbd13467125947af5d0031aa8c7e8e","a130e8c1a62c3d91d1513b12f352ca4588b4b0e44032be3ae50c5b6641ba9fea","H15-PS-01","H15-PS-01-PERMUTATION"]],
    ["qid_v1_b57a428ff344734781e50f5e796533a9080a7891a8d0d4bd16d05e41c05aa434",[5,"80664cfa043ebcfb49ec74a82c31830938ef9cb65cbaf42b1c7b9269d2be855d","ad396ba2789d003288b5a181edeae1a113feb91088aeaba8ab17c5dcccea5f70","H15-PS-01","H15-PS-01-PERMUTATION"]],
    ["qid_v1_54a050275194eaf8389da7da1bbb757c55b979ec54b3208f97946b5f228d1659",[7,"dbd234cd592106ca1264b31bdca78e85ee23db8c6da61f419d2d24a29a6cd567","b468f44751053b799ad703c226bac7355f91c8d74e3cfba29a0023dd208a994d","H15-PS-02","H15-PS-02-BINOMIAL_BASIC"]],
    ["qid_v1_b3071ae94dbe21ef7932417aa2d9a8b48e49c912f9b34876cb324c8eb9d6b056",[8,"fed4ba265e8b0b3295033e3d8b262e5a10425381b6de1f442390db296c854bdf","9779c5f346de22f70f0ee5115036298c56787cee757b39e7abf459d1220ade6e","H15-PS-02","H15-PS-02-BINOMIAL_BASIC"]],
    ["qid_v1_f5d8de862b5ea92d88a219076324c2016a0673bc5de741e47b47d4a3fb818d9f",[12,"4213f6f5d584e75721f1ec62090015cc6ac0edeecc3c60c1a5c4b2f96cec6602","c8e8706c629dfdb519d480b3472208b77173fa765e7b349471b43097a21f377a","H15-PS-01","H15-PS-01-COMBINATION"]],
    ["qid_v1_a7290fe5a8210aa6bbe8b25fd5cd29617da4dd10c80bae44800a4bcb0964d0e1",[13,"905a9877ebcd10d7b0af268d051169668ddf02049b0adf56bdc4f4648a4a6f28","90e747dc7582780bf043d876391f92589eb39bd04f1f3848bc0b6920c6dfd285","H15-PS-01","H15-PS-01-PERMUTATION"]],
    ["qid_v1_531825fdcabfb36f9b7ec1d789caf86dcbe626b9ea6fafb1a15acc87a85f5b9d",[15,"12488fb7494878b009f0520d85642b1fc8748b32f66196ce2205a9f3ec0910d1","3bdf8223215b87fd84ef4c9463295c8dbecd24925455311deb1c12e234e13639","H15-PS-02","H15-PS-02-BINOMIAL_BASIC"]],
    ["qid_v1_7b771cd5f2642d229fa2f02d52ade3d770b1b4b5fea8507ec4c8f8f5572a14b6",[16,"5c46de6c0b577b9bc26d7720e1d6266a5674fd4ed5d70b2b1c7a68be73b84c2f","7a3180c695537d3971fcc37433dc819fb34cd314c19954db9d320836468ba475","H15-PS-01","H15-PS-01-COMBINATION"]],
    ["qid_v1_bb5de5d439ddf5e6fd55c7d3c823ad7ac46628b29f33ead67b86bdfb0676eebd",[18,"5bbf3199b0cb62a0c94c3fcebbf3f6ea2f3dc2e43e492096f7c237476536b234","f2dd2844ea49a9a24edce6013a5d2799f97c3f3a587e90ba52dfe8049be8c10b","H15-PS-01","H15-PS-01-COMBINATION"]],
    ["qid_v1_61df284390625f434df70aa2f296d3e745aab0e4137dafd7a5378e2172405738",[19,"2ce8a5ec4e7dbbc9855f979348c76102a320fcee705ba222bc19636440cab21f","e12e4faeab561ee258a958bdc5d1fc375183976d9695ca20ac7b6075bccd1529","H15-PS-01","H15-PS-01-COMBINATION"]],
    ["qid_v1_a7bcc3f070ce8f439852b1171419a81678e5524def058ead8faddc623cdb558c",[21,"0f7fe65f6f5e360bfeaa91f6daac5b249b549001bcce0e17610de750c2af37cc","3fb3e34d21a298ad7174b94c7a51a3c1a7796db08384e17c364318a31c5f40a9","H15-PS-01","H15-PS-01-PERMUTATION"]],
    ["qid_v1_cca1c5ae618569541e0d00eecf24eec3408dd56db0d8eee1161549417f71a4a5",[23,"7e2acddd8ea942242ef32d5714fccf31489283194d64fe626be6a5071adb3be0","9a3e5ebb3b7fe96d49e2e3d1892a6d28ed2e83e591f14cff69e92067b474a09e","H15-PS-02","H15-PS-02-BINOMIAL_BASIC"]],
    ["qid_v1_f48e28624668db8e9d135b4a74a21eb1a5db0871e65c1fb61b421b28bd917031",[24,"25f370450935abee5c35aaf44508de68079558736e109398b7365c6a391ec30e","1662aeae3cbbdb8f9892f7839440832ea80592a4acfbcd7b1b2a724e499da1c5","H15-PS-01","H15-PS-01-COMBINATION"]],
  ]);
  function reviewedGangnamMidProbabilityGeneral(record, filters) {
    const authority = REVIEWED_HISTORICAL_PROBABILITY;
    if (record.sourceFile !== REVIEWED_GANGNAM_MID_PROBABILITY_FILE ||
        filters.grade !== authority.grade || filters.curriculumKey !== authority.curriculum ||
        !(filters.courseKey || filters.semanticSubject) ||
        (filters.courseKey && normalizeCourseIdentity(filters.courseKey) !== authority.course) ||
        (filters.semanticSubject && filters.semanticSubject !== authority.subject) ||
        hasMetaFacetFilter(filters) || approvedOnlyOn(filters) || filters.primaryPaths?.length ||
        filters.L1 || filters.L2 || filters.L3 || filters.L4)
      return null;
    const expected = REVIEWED_GANGNAM_MID_PROBABILITY_ROWS.get(record.questionUid);
    if (!expected) return null;
    const [ordinal, assignment, source, unit, subUnit] = expected,
      display = record.metaProjection, fallback = record.unverifiedTaxonomy;
    if (record.sourceOrdinal !== ordinal || record.assignmentFingerprint !== assignment ||
        record.sourceFingerprint !== source || record.sourceGrade !== authority.grade ||
        record.sourceGradeStatus !== "VALID" || Number(record.year) !== 2023 ||
        record.contentType !== "기출" || record.identityStatus !== "VERIFIED" ||
        record.sourceIntegrityStatus !== "VERIFIED" || record.sourceStatus !== "VERIFIED" ||
        record.sourceIssueHold === true || record.metaBinding !== "text" ||
        record.taxonomyStatus !== "UNKNOWN" || record.metaHintStatus !== "PAA" ||
        record.metaProjectionStatus !== "DISPLAY_ONLY_SOURCE_BOUND" ||
        hasText(record.metaProjectionFailureReason) || hasText(record.problemTypeKey) ||
        hasText(record.templateKey) || normalizeCourseIdentity(record.standardCourse) !== authority.course ||
        record.standardUnitKey !== unit || record.legacyStandardUnitKey !== unit ||
        record.subUnitKey !== subUnit || record.legacySubUnitKey !== subUnit ||
        display?.projectionStatus !== "DISPLAY_ONLY_SOURCE_BOUND" || display.displayOnly !== true ||
        display.curriculumKey !== authority.curriculum ||
        normalizeCourseIdentity(display.courseKey) !== authority.course ||
        normalizeCourseIdentity(display.standardCourse) !== authority.course ||
        display.sourceBinding?.bindingMode !== "EXACT" ||
        display.standardUnitKey !== unit || display.subUnitKey !== subUnit ||
        fallback?.curriculumKey !== "" || normalizeCourseIdentity(fallback.courseKey) !== authority.course ||
        ["curriculumKey", "courseKey", "L1", "L2"].some(key => hasText(record[key])))
      return null;
    return authority;
  }
  // Exact 2024 original exam provenance, for Finder only. The source and
  // verified roster establish the original course, not question approvals.
  function reviewedSuncheonGirlsProbabilityFinder(exam, identity, filters) {
    if (!identity || text(filters.curriculumKey) !== "2015" ||
        (filters.grade && filters.grade !== "고2") ||
        (filters.courseKey && normalizeCourseIdentity(filters.courseKey) !== "확률과통계") ||
        (filters.semanticSubject && filters.semanticSubject !== "PROB_STATS") ||
        normalizeFile(exam?.file) !== "original/high/h2/1mid/24_순천여고_1학기_중간_고2_확률과통계.js" ||
        exam.identityTitle !== "24_순천여고_1학기_중간_고2_확률과통계" ||
        exam.school !== "순천여고" || Number(exam.year) !== 2024 ||
        exam.grade !== "고2" || exam.sourceGrade !== "고2" ||
        exam.semester !== "1" || exam.examType !== "mid" || exam.contentType !== "기출" ||
        Number(exam.qCount) !== 23 || exam.gradeConflict ||
        normalizeCourseIdentity(exam.subject) !== "확률과통계" ||
        !Array.isArray(exam.courseRanges) || exam.courseRanges.length ||
        !Array.isArray(exam.curriculums) || exam.curriculums.length ||
        !Array.isArray(exam.courseFamilies) || exam.courseFamilies.length ||
        hasText(exam.rangeStartUnitKey) || hasText(exam.rangeEndUnitKey) ||
        hasText(exam.rangeStartUnit) || hasText(exam.rangeEndUnit) ||
        hasText(exam.primaryStandardCourse) ||
        identity.sourceGrades.size !== 1 || !identity.sourceGrades.has("고2") ||
        identity.courseKeys.size || identity.curriculumKeys.size ||
        identity.subjectProjections.size || identity.subjectCurriculumPairs.size)
      return null;
    return REVIEWED_HISTORICAL_PROBABILITY;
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
        identity.courseKeys, identity.curriculumKeys) || reviewedLegacyMath1Finder(exam, identity, filters) ||
        reviewedSuncheonGirlsProbabilityFinder(exam, identity, filters)),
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
  // Only the catalog builder can attest to the issued, current TYPE_ONLY amendment.
  const hasCurrentTypeAmendment = record =>
    typeof record?.metaHintTypeAmendment === "string" && !!record.metaHintTypeAmendment && record.metaBinding === "text" &&
    text(record.metaHintStatus).slice(1) === "AA" && !!text(record.metaHintPT) && !!text(record.metaHintTPL);
  const metaFacetCache = new WeakMap();
  function metaFacetsOf(record) {
    if (!record || typeof record !== "object") return null;
    if (metaFacetCache.has(record)) return metaFacetCache.get(record);
    const code = text(record.metaHintStatus);
    // A current, issued type correction takes precedence in display facets.
    const amended = hasCurrentTypeAmendment(record);
    const strictPt = amended ? "" : text(record.problemTypeKey);
    const strictTpl = amended ? "" : text(record.templateKey);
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
    const expected = REVIEWED_GENERAL_COMMON2_UIDS.get(record.questionUid);
    if (!expected || fallback?.curriculumKey !== "" ||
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
    return record.sourceFile === REVIEWED_GENERAL_COMMON2_EXAMS[expected[0]] &&
      record.sourceOrdinal === expected[1] &&
      record.assignmentFingerprint === expected[2] &&
      record.sourceFingerprint === expected[3] ? "2022" : "";
  }
  function generalFilterRecord(record, options = {}) {
    if (options.useMode !== "general" || !record) return record;
    const fields = GENERAL_FALLBACK_FIELDS;
    for (const field of fields) if (hasText(record[field])) return record;
    const display = record.metaProjection;
    const binding = display?.sourceBinding;
    const hasReviewedScope = display?.scopeAmendmentProof ||
      (binding?.reviewedTextRevision && /^approved(?:_|$)/i.test(display.evidenceByField?.standardUnitKey?.status || "") &&
        /^approved(?:_|$)/i.test(display.evidenceByField?.subUnitKey?.status || ""));
    const reviewedScope = binding && hasReviewedScope && display.displayOnly === true &&
      display.projectionStatus === "DISPLAY_ONLY_SOURCE_BOUND" && record.sourceStatus === "VERIFIED" &&
      record.sourceIntegrityStatus === "VERIFIED" && record.identityStatus === "VERIFIED" &&
      record.sourceGradeStatus === "VALID" && record.sourceIssueHold !== true &&
      binding.questionUid === record.questionUid && binding.sourceFile === record.sourceFile &&
      binding.sourceOrdinal === record.sourceOrdinal && binding.sourceFingerprint === record.sourceFingerprint &&
      binding.assignmentFingerprint === record.assignmentFingerprint && fields.every(field => hasText(display[field]));
    const fallback = reviewedScope ? display : record.unverifiedTaxonomy;
    if (!fallback) return record;
    const curriculumOverride = reviewedScope ? "" : reviewedCommon2GeneralCurriculum(record, fallback);
    for (const field of fields)
      if (!hasText(fallback[field]) && !(field === "curriculumKey" && curriculumOverride)) return record;
    const courseOverride = reviewedScope ? "" : reviewedHistoricalGeneralCourse(record, fallback);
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
    // Same-grade browsing without a taxonomy selector reads no fallback
    // fields. Cross-grade discovery still needs the projected course.
    const filterRecord = options.useMode === "general" &&
      (filters.primaryPaths?.length || filters.semanticSubject || filters.curriculumKey ||
       filters.courseKey || filters.L1 || filters.L2 || filters.query ||
       (filters.grade && record.sourceGrade !== filters.grade))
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
    const reviewedLegacySourceCourse = options.useMode === "general" && filterRecord === record &&
      (filters.curriculumKey || filters.courseKey || filters.semanticSubject)
      ? reviewedHistoricalProbabilityGeneral(record, filters) || reviewedHistoricalMappedGeneral(record, filters) ||
        ((filters.curriculumKey || filters.courseKey) && (reviewedLegacyMath1General(record, filters) ||
          reviewedDisplayOnlyCourseGeneral(record, filters) ||
          reviewedGangnamMidProbabilityGeneral(record, filters)))
      : null;
    const historicalMiddleSource = options.useMode === "general" &&
      (filters.curriculumKey || filters.semanticSubject === "MIDDLE") ? reviewedHistoricalMiddleSource(record) : null;
    if (!subjectProjectionMatches(filterRecord, filters, projectionPolicy) &&
        !(reviewedGeneralCourseIdentity && filters.grade === "고1" &&
          filters.semanticSubject === "COMMON_MATH_2") &&
        !(reviewedLegacySourceCourse && filters.grade === "고2" &&
          filters.semanticSubject === reviewedLegacySourceCourse.subject) &&
        !(historicalMiddleSource && filters.semanticSubject === "MIDDLE")) return false;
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
      if (historicalMiddleSource && field === "curriculumKey") actual = historicalMiddleSource.curriculum;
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
      // Worksheet profiles only reorder this already eligible row. Keep the core's UID,
      // family and pin bookkeeping; resolve ties with the same seeded mixer as ordinary work.
      if (typeof options.seriesRank === "function") {
        const candidates = pool.map(record => ({
          record, type: selectionTypeKey(record), family: familyOf(record),
        }));
        while (result.selected < row.count) {
          const score = options.seriesRank(row, selected);
          const best = [];
          let floor = Infinity;
          for (const { record, type, family } of candidates) {
            if (used.has(record.questionUid)) continue;
            const rank = score(record, type ? typeCounts.get(type) || 0 : 1, Boolean(family) && usedFamilies.has(family));
            if (rank < floor) { best.length = 0; floor = rank; }
            if (rank === floor) best.push(record);
          }
          if (!best.length) break;
          const record = selector.selectCandidates(best, { count: 1 }, { selectionSeed: request.seed || VERSION }).selected[0];
          if (!record || used.has(record.questionUid)) break;
          selected.push({ ...record, rowId: row.id });
          used.add(record.questionUid);
          noteType(record);
          result.selected++;
        }
        continue;
      }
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
    reviewedHistoricalMiddleSource,
    finderQuestionSearchText,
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
    hasCurrentTypeAmendment,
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
