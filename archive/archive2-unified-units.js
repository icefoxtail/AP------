(function (root, factory) {
  const isNode = typeof module === "object" && module.exports;
  const api = factory(
    isNode ? require("./archive2-core.js") : root.Archive2Core,
    isNode ? require("./unit-past-exams-core.js") : root.UnitPastExamsCore,
  );
  if (isNode) module.exports = api;
  else root.Archive2UnifiedUnits = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function (Core, UnitCore) {
  "use strict";
  if (!Core || !UnitCore || !UnitCore.PROFILES || typeof UnitCore.classifyRecord !== "function")
    throw new Error("Archive2UnifiedUnits requires Archive2Core and UnitPastExamsCore.");

  // User decision 2026-10-29 (recorded in archive/data/archive2-unified-unit-policy.json, which
  // must stay byte-for-byte equal to this object; see tests/archive2-unified-units.test.cjs).
  // The 2015 and 2022 curricula are presented as ONE 2022-based unit list. This is a display and
  // selection grouping only: every record keeps its original curriculum, keys and metadata.
  const POLICY = Object.freeze({
    schemaVersion: "archive2-unified-unit-policy-v1",
    decidedBy: "user",
    decidedAt: "2026-10-29",
    scope: "DISPLAY_AND_SELECTION_GROUPING_ONLY",
    unitBasis: "2022 revised curriculum units (UnitPastExamsCore PROFILES, shared with 단원별 기출)",
    keysUnchanged: true,
    curriculumKeyConversion: false,
    originalCurriculumFilter: "OPTIONAL_DETAIL_FILTER_DEFAULT_ALL",
    unclassifiedScope: "PER_GRADE_SUBJECT_UNIT_UNCLASSIFIED",
    canonicalRuleReference: "docs/rules/01_CANONICAL/JS아카이브_문항메타_파운데이션_운영규칙_v1.md:242",
    description:
      "문제지 만들기의 단원 목록은 2015·2022 교육과정을 2022 기준 하나의 목록으로 묶어 보여줍니다. " +
      "묶음은 표시와 선택에만 적용하며 문항의 원본 교육과정·키·메타데이터는 변경하지 않습니다. " +
      "원본 교육과정은 세부 조건에서 선택적으로 거를 수 있습니다.",
  });

  const GRADE_PROFILE = Object.freeze({
    중1: "m1", 중2: "m2", 중3: "m3", 고1: "h1", 고2: "h2", 고3: "h3",
  });
  const GRADES = Object.freeze(Object.keys(GRADE_PROFILE));
  const UNCLASSIFIED_LABEL = "단원 미분류";
  const NO_SUBJECT_LABEL = "기타 문항";
  const HIGH1_SUBJECTS = Object.freeze([
    Object.freeze({ value: "COMMON_MATH_1", label: "공통수학1", course: "공통수학1" }),
    Object.freeze({ value: "COMMON_MATH_2", label: "공통수학2", course: "공통수학2" }),
  ]);
  const text = (value) => String(value ?? "").trim();
  const isMiddle = (grade) => /^중[123]$/.test(grade);
  const compact = (value) => text(value).normalize("NFC").replace(/\s+/g, "");

  const subjectCache = new Map();
  function subjectsForGrade(grade) {
    if (subjectCache.has(grade)) return subjectCache.get(grade);
    let rows = [];
    if (grade === "고1") rows = HIGH1_SUBJECTS;
    else if (grade === "고2" || grade === "고3")
      rows = Core.highSemanticSubjectOptions().map(({ value, label }) =>
        Object.freeze({ value, label, course: label }));
    else if (isMiddle(grade))
      rows = [Object.freeze({ value: "MIDDLE", label: `${grade} 수학`, course: `${grade} 수학` })];
    rows = Object.freeze(rows.slice());
    subjectCache.set(grade, rows);
    return rows;
  }
  function subjectByCourse(grade, course) {
    return subjectsForGrade(grade).find((subject) => subject.course === course) || null;
  }
  function subjectByValue(grade, value) {
    return subjectsForGrade(grade).find((subject) => subject.value === value) || null;
  }
  function subjectFromName(grade, name) {
    const identity = Core.normalizeCourseIdentity(name).replace(/c$/, "");
    if (!identity) return null;
    if (grade === "고1") {
      if (identity === Core.normalizeCourseIdentity("공통수학1")) return HIGH1_SUBJECTS[0];
      if (identity === Core.normalizeCourseIdentity("공통수학2")) return HIGH1_SUBJECTS[1];
      return null;
    }
    if (grade === "고2" || grade === "고3") {
      const value = Core.highSemanticSubjectForCourseKey(identity);
      return value ? subjectByValue(grade, value) : null;
    }
    return null;
  }
  function unitsForGrade(grade) {
    const profile = UnitCore.PROFILES[GRADE_PROFILE[grade]];
    return profile ? profile.units : [];
  }
  function unitsForSubject(grade, subjectValue) {
    const subject = subjectByValue(grade, subjectValue);
    return subject ? unitsForGrade(grade).filter((unit) => unit.course === subject.course) : [];
  }

  // Second-tier crosswalk used only when UnitPastExamsCore leaves a record unclassified.
  // Exact, unambiguous source labels / legacy 2015 keys only; anything ambiguous stays in
  // the per-subject "단원 미분류" scope instead of being guessed.
  const norm = compact;
  const label = (unit, names) => Object.fromEntries(names.map((name) => [norm(name), unit]));
  const HIGH_SEMANTIC_LABELS = Object.freeze({
    ...label("H22-A-04", ["삼각함수", "삼각함수의 활용", "일반각과 호도법", "삼각함수의 그래프"]),
    ...label("H22-PS-01", ["순열과 조합"]),
    ...label("H22-PS-02", ["이항정리"]),
  });
  const SUPPLEMENTAL_LABELS = Object.freeze({
    h2: HIGH_SEMANTIC_LABELS,
    h3: HIGH_SEMANTIC_LABELS,
    h1: Object.freeze({
      ...label("H22-C-09", ["행렬", "행렬과 그 연산"]),
    }),
    m1: Object.freeze({
      ...label("M22-1-03", ["문자의 사용과 식의 계산"]),
    }),
    m2: Object.freeze({
      ...label("M22-2-05", ["일차함수와 그 그래프", "일차함수와 일차방정식", "일차함수와 일차방정식의 관계", "일차함수의 활용"]),
      ...label("M22-2-06", ["여러 가지 사각형", "사각형의 성질", "삼각형의 성질", "도형의 성질"]),
      ...label("M22-2-07", ["평행선 사이의 선분의 길이의 비"]),
      ...label("M22-2-09", ["확률과 그 기본 성질", "경우의 수"]),
    }),
    m3: Object.freeze({
      ...label("M22-3-01", ["실수와 그 연산", "근호를 포함한 식의 계산"]),
      ...label("M22-3-03", ["식의 계산과 이차방정식", "이차방정식의 풀이", "이차방정식의 활용"]),
      ...label("M22-3-04", ["이차함수", "이차함수와 그 그래프", "이차함수의 활용"]),
      ...label("M22-3-05", ["삼각비의 활용", "직각삼각형의 성질", "직각삼각형과 도형의 넓이"]),
      ...label("M22-3-06", ["원주각", "원의 접선", "정다각형과 원", "원과 직선", "다각형과 원", "원의 성질과 도형의 넓이"]),
      ...label("M22-3-07", ["대푯값과 산포도", "자료의 대표값", "자료의 산포도"]),
    }),
  });
  // Legacy 2015 기하와 벡터 unit codes. 06/07 (성분/내적 spanning two 2022 units) stay unclassified.
  const HIGH_SEMANTIC_KEYS = Object.freeze({
    "H15-GV-01": "H22-GE-01", "H15-GV-02": "H22-GE-01", "H15-GV-03": "H22-GE-01",
    "H15-GV-04": "H22-GE-02", "H15-GV-05": "H22-GE-05",
    "H15-GV-08": "H22-GE-03", "H15-GV-09": "H22-GE-04",
  });
  const SUPPLEMENTAL_KEYS = Object.freeze({ h2: HIGH_SEMANTIC_KEYS, h3: HIGH_SEMANTIC_KEYS });
  const SUPPLEMENTAL_KEY_PREFIXES = Object.freeze({
    m1: Object.freeze([["M1-2-GEOM-SOLID-", "M22-1-07"], ["M1-2-STAT-", "M22-1-08"]]),
  });

  // Classification of everything except per-question identity rules depends only on the
  // profile, legacy key and legacy label, so identical triples are classified once per page.
  const unitMemo = new Map();
  function unitFor(record, grade, rpmResolution) {
    const fromSource = unitFromSource(record, grade, rpmResolution);
    if (fromSource) return fromSource;
    // 원본의 단원 값(키·이름)으로 단원을 정하지 못한 문항(값이 없거나, 알 수 없는 키·여러 단원에 걸친 옛 대단원 이름)만, 카탈로그가 승인된 유형으로
    // 하나로 정해 싣는 통합 단원(metaHintUnit, 표시 전용)을 쓴다. 원본·정본 RPM 판정·문항별 중단원 지정표로 정해지는 문항은 이 값을 읽지 않는다.
    // 중등은 통합 단원 이름, 고등은 통합 단원 키다(고등 단원 판정은 키로만 읽는다).
    const hint = text(record.metaHintUnit);
    if (!hint) return null;
    const pid = GRADE_PROFILE[grade];
    const profile = UnitCore.PROFILES[pid];
    const isKey = profile.units.some(unit => unit.key === hint);
    const memoKey = `hint\u0000${pid}\u0000${hint}`;
    if (!unitMemo.has(memoKey)) {
      const found = computeUnit({ sourceFile: HINT_PROBE_FILE, sourceQuestionNo: 1, sourceOrdinal: 1 }, grade, pid, profile, isKey ? hint : "", isKey ? "" : hint);
      unitMemo.set(memoKey, found ? { unitKey: found.unitKey, reason: "meta-hint-unit" } : null);
    }
    return unitMemo.get(memoKey);
  }
  const HINT_PROBE_FILE = "original/meta-hint-unit-probe.js";
  function unitFromSource(record, grade, rpmResolution) {
    const pid = GRADE_PROFILE[grade];
    const profile = UnitCore.PROFILES[pid];
    if (rpmResolution?.status === "EXACT" && rpmResolution.parent)
      return { unitKey: rpmResolution.parent.unitKey, reason: "rpm-current-parent" };
    const key = text(record.legacyStandardUnitKey);
    const unitLabel = text(record.legacyStandardUnit);
    const numbered = Number(record.sourceQuestionNo);
    const identityRecord = {
      sourceFile: record.sourceFile,
      id: Number.isInteger(numbered) && numbered > 0 ? numbered : Number(record.sourceOrdinal),
    };
    if (UnitCore.hasIdentityRule(identityRecord, pid))
      return computeUnit(record, grade, pid, profile, key, unitLabel);
    // Registered textbook sets whose standardUnitKey is the textbook's own chapter numbering are
    // classified by the unit label only (see textbookChapterUnit). Their results also depend on the
    // record's subject, so the memo key carries the source folder as well.
    if (isChapterKeyed(record)) {
      const memoKey = `chapter\u0000${pid}\u0000${text(record.sourceFile).split("/")[1]}\u0000${unitLabel}`;
      if (!unitMemo.has(memoKey)) unitMemo.set(memoKey, textbookChapterUnit(record, grade, pid, profile, unitLabel));
      return unitMemo.get(memoKey);
    }
    const memoKey = `${pid}\u0000${key}\u0000${unitLabel}\u0000${rpmResolution?.status || ""}`;
    if (!unitMemo.has(memoKey)) unitMemo.set(memoKey, computeUnit(record, grade, pid, profile, key, unitLabel));
    return unitMemo.get(memoKey);
  }
  // Textbook chapter-keyed sources (archive/data/textbook-source-manifest-v1.json, unitKeys
  // "chapter"): the key numbers textbook chapters (H22-C2-02 is 집합과 명제 there but 직선의 방정식
  // in the unit profile), so it is never used as a profile key. The question's own unit label is
  // matched to a unit of the same subject by exact name; a chapter-level label that spans several
  // units, or any label without an exact unit name, stays in the subject's "단원 미분류" scope.
  const chapterNameMaps = new Map();
  function chapterNameMap(pid, profile) {
    if (chapterNameMaps.has(pid)) return chapterNameMaps.get(pid);
    const seen = new Map();
    for (const unit of profile.units) {
      const name = norm(unit.name);
      seen.set(name, seen.has(name) ? "" : unit.key);
    }
    if (isMiddle(profile.grade) && UnitCore.MiddleToc) {
      for (const parent of UnitCore.MiddleToc.parents(profile.grade)) {
        const name = norm(parent.L2);
        if (!seen.has(name)) seen.set(name, parent.unitKey);
        else if (seen.get(name) !== parent.unitKey) seen.set(name, "");
      }
    }
    for (const [name, key] of Object.entries(SUPPLEMENTAL_LABELS[pid] || {})) {
      const currentKey = UnitCore.resolveUnitKeyAlias(profile, key);
      if (!profile.units.some(unit => unit.key === currentKey)) continue;
      if (!seen.has(name)) seen.set(name, currentKey);
      else if (seen.get(name) !== currentKey) seen.set(name, "");
    }
    chapterNameMaps.set(pid, seen);
    return seen;
  }
  function isChapterKeyed(record) {
    return Core.Canonical?.textbookSource?.(record.sourceFile)?.unitKeys === "chapter";
  }
  function textbookChapterUnit(record, grade, pid, profile, unitLabel) {
    const unitKey = chapterNameMap(pid, profile).get(norm(unitLabel));
    const row = unitKey && profile.units.find((unit) => unit.key === unitKey);
    if (!row) return null;
    const subject = inferSubject(record, grade);
    if (subject && subject.course !== row.course) return null;
    return { unitKey: row.key, reason: "textbook-label" };
  }
  function computeUnit(record, grade, pid, profile, key, unitLabel) {
    const numberedId = Number(record.sourceQuestionNo);
    const base = {
      ...record,
      sourceFile: record.sourceFile,
      id: Number.isInteger(numberedId) && numberedId > 0 ? numberedId : Number(record.sourceOrdinal),
      standardUnitKey: key,
      standardUnit: unitLabel,
    };
    const result = UnitCore.classifyRecord(base, pid);
    if (result.status === "classified") return { unitKey: result.unitKey, reason: result.reason };
    const known = new Set(profile.units.map((unit) => unit.key));
    const accept = (unitKey, reason) => {
      const current = UnitCore.resolveUnitKeyAlias(profile, unitKey);
      return known.has(current) ? { unitKey: current, reason } : null;
    };
    // "HH15-SA-01" is "H15-SA-01" with a stray prefix character.
    if (/^HH15-/.test(key)) {
      const retry = UnitCore.classifyRecord({ ...base, standardUnitKey: key.slice(1) }, pid);
      if (retry.status === "classified") return { unitKey: retry.unitKey, reason: "crosswalk-key" };
    }
    const byKey = (SUPPLEMENTAL_KEYS[pid] || {})[key];
    if (byKey) return accept(byKey, "crosswalk-key");
    for (const [prefix, unitKey] of SUPPLEMENTAL_KEY_PREFIXES[pid] || [])
      if (key.startsWith(prefix)) return accept(unitKey, "crosswalk-key");
    const byLabel = (SUPPLEMENTAL_LABELS[pid] || {})[norm(unitLabel)];
    if (byLabel) return accept(byLabel, "crosswalk-label");
    return null;
  }

  const ROLLOUT_YEAR = Object.freeze({ 고1: 2025, 고2: 2026, 고3: 2027 });
  const HIGH_2015_SUBJECTS = /^(?:수학\(상\)|수학\(하\)|수학I|수학II|기하와벡터|미적분|미적분I|미적분II)$/;
  const HIGH_2022_ONLY_SUBJECTS = /^(?:공통수학1|공통수학2)$/;
  // Original curriculum is evidence about the SOURCE, never a key conversion. Order of evidence:
  // 0) explicit original curriculum, 1) a validated canonical curriculumKey,
  // 1b) approved metadata, 1c) an explicit source curriculum,
  // 2) the exam-year roll-out rule (2022 curriculum:
  // 중1 2025, 중2 2026, 중3 2027, 고1 2025, 고2 2026, 고3 2027), 3) the exam subject name, 4) a
  // curriculum-specific legacy key prefix. Legacy "H22-*" unit keys are a 2022-based unit
  // vocabulary that also tags 2015-era exams, so a key prefix alone is the weakest evidence.
  function originalCurriculum(record, grade) {
    const original = text(record.originalCurriculum);
    if (isMiddle(grade) && (original === "2015" || original === "2022"))
      return { value: original, basis: "explicit-original" };
    const canonical = text(record.curriculumKey);
    if (canonical === "2015" || canonical === "2022") return { value: canonical, basis: "canonical-key" };
    // The curriculum RECORDED in approved metadata (catalog lane metaHintCurriculum, bound to the
    // question's content fingerprint) is explicit evidence about the source and outranks the
    // roll-out year rule. It is read as recorded: never converted between 2015 and 2022.
    const recorded = text(record.metaHintCurriculum);
    if (recorded === "2015" || recorded === "2022") return { value: recorded, basis: "approved-metadata" };
    if (isMiddle(grade)) {
      const source = text(record.curriculum || record.rpmCurriculum || record.metadataAssignmentEvidence?.rpmMetadata?.rpmCurriculum);
      if (source === "2015" || source === "2022") return { value: source, basis: "explicit-source" };
    }
    const year = Number(record.year);
    if (isMiddle(grade)) {
      const value = Core.middleCurriculumFromYear(grade, year);
      if (value) return { value, basis: "middle-year-rule" };
    } else if (ROLLOUT_YEAR[grade] && Number.isInteger(year) && year >= 1900 && year <= 2100)
      return { value: year >= ROLLOUT_YEAR[grade] ? "2022" : "2015", basis: "high-year-rule" };
    const subject = Core.normalizeCourseIdentity(record.subject).replace(/c$/, "");
    if (HIGH_2015_SUBJECTS.test(subject)) return { value: "2015", basis: "subject-name" };
    if (HIGH_2022_ONLY_SUBJECTS.test(subject))
      return { value: "2022", basis: "subject-name" };
    const key = text(record.legacyStandardUnitKey);
    if (/^HH?15-|^H21-/.test(key)) return { value: "2015", basis: "key-prefix" };
    if (/^HH?22-/.test(key)) return { value: "2022", basis: "key-prefix" };
    return { value: "", basis: "unknown" };
  }

  function inferSubject(record, grade) {
    const subjects = subjectsForGrade(grade);
    if (subjects.length === 1) return subjects[0];
    for (const hint of [record.subject, record.courseKey, record.unverifiedTaxonomy?.courseKey, record.standardCourse]) {
      const subject = subjectFromName(grade, hint);
      if (subject) return subject;
    }
    if ((grade === "고2" || grade === "고3") && /^H15-GV-/.test(text(record.legacyStandardUnitKey)))
      return subjectByValue(grade, "GEOMETRY");
    return null;
  }

  function viewGradesFor(record, grade, projectionPolicy) {
    const views = [grade];
    if (grade === "고2" || grade === "고3") {
      const other = grade === "고2" ? "고3" : "고2";
      if (Core.browseGradeMatchesRecord(record, other, projectionPolicy)) views.push(other);
    }
    return views;
  }

  function classify(record, options = {}) {
    const grade = text(record?.effectiveBrowseGrade || record?.sourceGrade);
    if (!GRADE_PROFILE[grade])
      return { placed: false, reason: "GRADE_UNRESOLVED", grade: "" };
    const curriculum = originalCurriculum(record, grade);
    const rpmResolution = isMiddle(grade) && UnitCore.MiddleToc
      ? UnitCore.MiddleToc.resolveRecord({ ...record, curriculumKey: curriculum.value }, grade)
      : null;
    // 문항별 중단원 지정표(카탈로그의 reviewedMiddleParentKey)는 정본 판정이 EXACT가 아닐 때만 쓴다. 지문 확인은 카탈로그 빌더가 이미 했다.
    // 대단원도 지정된 중단원이 속한 대단원이 된다(같은 학년 안에서만: 지정표 쪽이 학년이 다른 지정은 싣지 않는다).
    const reviewedParent = rpmResolution && rpmResolution.status !== "EXACT" && UnitCore.reviewedMiddleParent
      ? UnitCore.reviewedMiddleParent(record, GRADE_PROFILE[grade]) : null;
    const unit = reviewedParent
      ? { unitKey: reviewedParent.unitKey, reason: "reviewed-middle-parent" }
      : unitFor(record, grade, rpmResolution);
    let subject, unitKey = "", unitLabel = UNCLASSIFIED_LABEL, unitOrder = 9999, unitReason = "";
    if (unit) {
      const row = unitsForGrade(grade).find((candidate) => candidate.key === unit.unitKey);
      subject = subjectByCourse(grade, row.course);
      unitKey = row.key;
      unitLabel = row.name;
      unitOrder = row.order;
      unitReason = unit.reason;
    } else {
      subject = inferSubject(record, grade);
      unitReason = "unclassified";
    }
    const entry = {
      record,
      uid: text(record.questionUid),
      grade,
      subject: subject ? subject.value : "",
      subjectLabel: subject ? subject.label : NO_SUBJECT_LABEL,
      unitKey,
      unitLabel,
      unitOrder,
      unclassified: !unit,
      reason: unitReason,
      originalCurriculum: curriculum.value,
      curriculumBasis: curriculum.basis,
      ...(rpmResolution ? { rpmParent: rpmResolution.status === "EXACT" ? rpmResolution.parent : null,
        rpmParentStatus: rpmResolution.status } : {}),
      ...(reviewedParent ? { reviewedMiddleParent: reviewedParent } : {}),
      views: viewGradesFor(record, grade, options.projectionPolicy),
    };
    return { placed: true, entry };
  }

  function scopeKey(view, subjectValue, unitKey) {
    return `u:${view}:${subjectValue || "-"}:${unitKey || "UNCLASSIFIED"}`;
  }
  const isUnifiedScopeKey = (key) => /^u:(?:중[123]|고[123]):/.test(String(key || ""));

  function emptyStats() {
    return { total: 0, placed: 0, unitPlaced: 0, unclassifiedWithSubject: 0, unclassifiedNoSubject: 0, unplaced: 0, unplacedReasons: {} };
  }
  function buildIndex(records, options = {}) {
    const views = Object.fromEntries(GRADES.map((grade) => [grade, []]));
    const byRecord = new Map();
    const byUid = new Map();
    const stats = { overall: emptyStats(), byGrade: Object.fromEntries(GRADES.map((grade) => [grade, emptyStats()])) };
    const unplacedRecords = [];
    // Scoped consumers can limit the input grades; view projection still runs on every included record.
    const sourceGrades = options.sourceGrades ? new Set(options.sourceGrades) : null;
    for (const record of records || []) {
      if (sourceGrades && !sourceGrades.has(text(record?.effectiveBrowseGrade || record?.sourceGrade))) continue;
      stats.overall.total++;
      const result = classify(record, options);
      if (!result.placed) {
        stats.overall.unplaced++;
        stats.overall.unplacedReasons[result.reason] = (stats.overall.unplacedReasons[result.reason] || 0) + 1;
        unplacedRecords.push(record);
        continue;
      }
      const entry = result.entry;
      byRecord.set(record, entry);
      if (entry.uid && !byUid.has(entry.uid)) byUid.set(entry.uid, entry);
      for (const view of entry.views) views[view].push(entry);
      for (const bucket of [stats.overall, stats.byGrade[entry.grade]]) {
        if (bucket !== stats.overall) bucket.total++;
        bucket.placed++;
        if (!entry.unclassified) bucket.unitPlaced++;
        else if (entry.subject) bucket.unclassifiedWithSubject++;
        else bucket.unclassifiedNoSubject++;
      }
    }
    return { policy: POLICY, views, byRecord, byUid, stats, unplacedRecords };
  }

  // Entries visible in a grade view, narrowed by the optional subject and original-curriculum
  // filters. The result is only a candidate list; callers still apply the usage gate and the
  // remaining detail filters (school, exam period, years, difficulty, source files).
  function candidates(index, filters = {}) {
    const rows = index.views[filters.grade] || [];
    const subject = text(filters.semanticSubject);
    const curriculum = text(filters.originalCurriculum);
    if (!subject && !curriculum) return rows;
    return rows.filter((entry) =>
      (!subject || entry.subject === subject) &&
      (!curriculum || entry.originalCurriculum === curriculum));
  }

  // Ordered group/unit skeleton for a grade view; used to sort scopes deterministically.
  function structure(grade, options = {}) {
    const subjects = subjectsForGrade(grade);
    const groups = subjects.map((subject) => ({
      subject: subject.value,
      label: subject.label,
      units: (options.legacy && isMiddle(grade)
        ? UnitCore.PROFILES[GRADE_PROFILE[grade]].legacyUnits
        : unitsForSubject(grade, subject.value)).map((unit) => ({ key: unit.key, label: unit.name, order: unit.order })),
    }));
    return groups;
  }

  function policyNotice() {
    return POLICY.description;
  }

  // ---- Shared selection helpers (compose and finder; also reusable by other consumers) ----
  // All unified subjects, grade independent (공통수학1/2 for 고1, the five 고2/고3 subjects).
  const ALL_SUBJECTS = Object.freeze([
    ...HIGH1_SUBJECTS.map(({ value, label }) => Object.freeze({ value, label })),
    ...Core.highSemanticSubjectOptions().map(({ value, label }) => Object.freeze({ value, label })),
  ]);
  // Subject choices for a finder filter: the grade's own list, or every unified subject while no
  // grade is chosen. 중1~중3 have a single subject, so no choice is offered.
  function subjectChoices(grade) {
    if (!grade) return ALL_SUBJECTS;
    if (isMiddle(grade)) return [];
    return subjectsForGrade(grade).map(({ value, label }) => ({ value, label }));
  }
  function isKnownSubject(grade, value) {
    const subject = text(value);
    if (!subject) return false;
    return grade ? Boolean(subjectByValue(grade, subject)) : ALL_SUBJECTS.some((row) => row.value === subject);
  }
  // Old "과목 계열" values (family) that name exactly one unified subject. The remaining legacy
  // families are not subjects and are simply dropped.
  const FAMILY_SUBJECT = Object.freeze({
    COMMON_1: "COMMON_MATH_1", COMMON_2: "COMMON_MATH_2", ALGEBRA: "ALGEBRA", CALCULUS: "CALCULUS",
    CALCULUS_ADVANCED: "CALCULUS_ADVANCED", PROB_STATS: "PROB_STATS", GEOMETRY: "GEOMETRY",
  });
  const subjectForFamily = (family) => FAMILY_SUBJECT[text(family)] || "";

  // Default subject for grades whose list would otherwise be long (고2/고3 have five subjects):
  // the first subject in curriculum order (대수 first) that has questions in the grade's compose
  // list, i.e. the whole grade view a teacher can pick from (not only questions whose own grade is
  // that grade). Curriculum order is predictable for teachers; a data-driven "largest subject"
  // picked 미적분Ⅱ for 고3, a subject with only a few questions.
  const defaultSubjectCache = new WeakMap();
  function defaultSubject(index, grade) {
    if (grade !== "고2" && grade !== "고3") return "";
    let byGrade = defaultSubjectCache.get(index);
    if (!byGrade) defaultSubjectCache.set(index, (byGrade = new Map()));
    if (byGrade.has(grade)) return byGrade.get(grade);
    const present = new Set();
    for (const entry of index.views[grade] || [])
      if (entry.subject && !entry.unclassified) present.add(entry.subject);
    const best = subjectsForGrade(grade).find((subject) => present.has(subject.value))?.value || "";
    byGrade.set(grade, best);
    return best;
  }

  // Unified subjects an exam covers, decided by the subjects of its questions' units (a 2015
  // 수학(상) exam with 도형의 방정식 questions covers 공통수학2 as well as 공통수학1). Built once
  // per index; exams without any placed question are absent and the caller falls back.
  const examSubjectCache = new WeakMap();
  function examSubjects(index) {
    if (examSubjectCache.has(index)) return examSubjectCache.get(index);
    const byFile = new Map();
    for (const entry of index.byRecord.values()) {
      if (!entry.subject) continue;
      const file = Core.normalizeFile(entry.record.sourceFile);
      let set = byFile.get(file);
      if (!set) byFile.set(file, (set = new Set()));
      set.add(entry.subject);
    }
    examSubjectCache.set(index, byFile);
    return byFile;
  }

  return {
    POLICY,
    GRADES,
    GRADE_PROFILE,
    UNCLASSIFIED_LABEL,
    NO_SUBJECT_LABEL,
    SUPPLEMENTAL_LABELS,
    SUPPLEMENTAL_KEYS,
    subjectsForGrade,
    subjectByValue,
    unitsForGrade,
    unitsForSubject,
    classify,
    originalCurriculum,
    buildIndex,
    candidates,
    structure,
    ALL_SUBJECTS,
    subjectChoices,
    isKnownSubject,
    subjectForFamily,
    defaultSubject,
    examSubjects,
    scopeKey,
    isUnifiedScopeKey,
    policyNotice,
  };
});
