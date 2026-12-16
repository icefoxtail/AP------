// Deterministic teacher-side interpretation. No remote prompt, generated metadata or second selector.
(function (root, factory) {
  "use strict";
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  else root.Archive2NaturalSearch = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  const clean = text => String(text ?? "").normalize("NFKC").trim();
  const key = text => clean(text).replace(/\s+/g, "");
  const grades = ["중1", "중2", "중3", "고1", "고2", "고3"];
  const materials = { exam: "기출", similar: "유사문제", textbook: "교과서" };
  const formats = { objective: "객관식", essay: "서술형", short_answer: "단답형" };
  const methods = { required: "발문에 보조선 작도 지시", auxiliary: "해설에 보조선 작도", substitution: "해설에 치환", discriminant: "해설에 판별식", square: "해설에 완전제곱식", factoring: "해설에 인수분해", elimination: "해설에 가감법", insertion: "해설에 대입법" };
  const labels = { grade: "학년", material: "자료", count: "문항 수", difficulty: "난이도", format: "유형", school: "학교", semester: "학기", examType: "시험", year: "연도", method: "풀이", subject: "과목", topic: "단원·개념" };
  const subjects = {
    "공통수학1": "COMMON_MATH_1", "공통수학2": "COMMON_MATH_2", "대수": "ALGEBRA", "확률과 통계": "PROB_STATS",
    "미적분Ⅰ": "CALCULUS", "미적분Ⅱ": "CALCULUS_ADVANCED", "기하": "GEOMETRY",
  };
  const subjectLabel = id => Object.keys(subjects).find(name => subjects[name] === id);
  const MAX_COUNT = 50;

  // Remove only a recognized condition or grammar word. Residue is a single literal topic,
  // never a bag of optional terms ("제외", "어려운", "또는" must not disappear).
  function parse(raw, schools = []) {
    let text = clean(raw);
    const errors = [];
    const filters = { grade: "", material: "", count: 10, difficulty: "", format: "", topic: "", method: "", school: "", year: "", semester: "", examType: "", subject: "" };
    const seen = new Set();
    const set = (field, value) => {
      if (seen.has(field) && filters[field] !== value) {
        errors.push(labels[field] + " 조건이 여러 개입니다. 하나만 지정해 주세요.");
      } else filters[field] = value;
      seen.add(field);
      return " ";
    };
    const take = (pattern, field, value = s => s) => {
      text = text.replace(pattern, (...parts) => set(field, value(...parts)));
    };
    if (!text || text.length > 160) errors.push("검색할 문장을 1~160자로 적어 주세요.");
    if (text.length > 160) return { filters, errors };
    // Match catalog names before grades: e.g. 왕운중 2학기 is not a grade.
    for (const school of [...new Set(schools)].filter(s => /[중고]$/.test(s)).sort((a, b) => b.length - a.length)) {
      if (!text.includes(school)) continue;
      text = text.split(school).join(set("school", school));
    }
    if (/\d\s*[.,~+\-]\s*\d|(?:난이도|난도)\s*[:=]?\s*\d+\s*(?:단계)?\s*에서\s*\d/.test(text))
      errors.push("숫자가 모호합니다. 문항 수와 난이도를 정수 하나씩 지정해 주세요.");
    take(/(?:중(?:학교)?|고(?:등학교)?)\s*[1-3](?!\d)(?:\s*학년)?/g, "grade", s => s[0] + s.match(/[1-3]/)[0]);
    take(/(?<!\d)(?:20\d{2}(?!\d)(?:\s*(?:학년도|년도?))?|\d{2}\s*(?:학년도|년도?))/g, "year", s => 2000 + Number(s.match(/\d+/)[0]) % 100);
    take(/([12])\s*학기/g, "semester", (_, s) => s);
    // In "중간 난이도 5문제" the number belongs to the count. Keep an
    // explicit level ("중간 난이도 3단계 5문제") available for normal parsing.
    text = text.replace(/중간\s*(?:난이도|난도)\s*[:=]?\s*/g, (phrase, offset, input) => {
      const rest = input.slice(offset + phrase.length);
      const startsWithCount = /^\d+\s*(?:개|문항|문제)/.test(rest);
      const separateCount = /^\d+\s*(?:문항|문제)\s*\d+\s*(?:개|문항|문제)/.test(rest);
      if (/^\d+/.test(rest) && (!startsWithCount || separateCount)) return phrase;
      errors.push("‘중간 난이도’는 1~5 중 한 단계로 지정해 주세요.");
      return " ";
    });
    take(/(중간|기말)(?:\s*고사)?/g, "examType", (_, s) => s === "기말" ? "final" : "mid");
    take(/(?:난이도|난도)\s*[:=]?\s*(\d+)(?:\s*단계)?|(\d+)\s*단계/g, "difficulty", (_, a, b) => Number(a || b));
    take(/(\d+)\s*(?:개|문항|문제)/g, "count", (_, n) => Number(n));
    take(/기출\s*유사(?:문제)?|유사문제|기출(?:문제)?|교과서/g, "material", s => s.includes("유사") ? "similar" : s === "교과서" ? "textbook" : "exam");
    take(/객관식|선택형|서술형|단답형/g, "format", s => s === "선택형" ? "objective" : Object.keys(formats).find(k => formats[k] === s));
    take(/공통\s*수학\s*[12]|확률\s*과\s*통계|확통|대수(?!식)|미적분\s*(?:II|I|1|2)|기하(?:와\s*벡터)?(?=에서(?:\s|$)|[^가-힣]|$)/gi, "subject", s => {
      const term = key(s).toUpperCase().replace("확통", "확률과통계").replace("미적분2", "미적분II").replace("미적분1", "미적분I").replace("기하와벡터", "기하");
      return Object.entries(subjects).find(([name]) => key(name) === term)?.[1] || "";
    });
    take(/보조\s*선(?:을|이)?\s*(?:(?:그어야|그려야|그어야만|그려야만)\s*(?:하는|할|함|되는)|필수(?:인)?|필요(?:한|한데)?)/g, "method", () => "required");
    take(/보조\s*선(?:을|이)?(?:\s*(?:그어서|그어|그린|그리는|활용(?:하는|한)?|사용(?:하는|한)?|이용(?:하는|한)?))?/g, "method", () => "auxiliary");
    take(/(치환|판별식|완전제곱식|인수분해|가감법|대입법)(?:을|를|으로|로)?\s*(?:활용한|사용한|이용한|푸는|풀어야 하는|쓰는|사용하는|이용하는)/g, "method",
      (_, m) => ({ 치환: "substitution", 판별식: "discriminant", 완전제곱식: "square", 인수분해: "factoring", 가감법: "elimination", 대입법: "insertion" })[m]);
    text = text.replace(/[,，.?!。:]/g, " ").replace(/(?:문제|문항)(?:를|을|만)?(?=\s|\d|$)/g, " ")
      .replace(/(?:찾아|골라|뽑아|만들어|검색해)\s*(?:주세요|줘요|줘)?$/g, " ")
      .replace(/(?:중에서|에서|에\s*관한|에\s*대한|관련|단원의?|만|으로|로|를|을)(?=\s|$)/g, " ");
    filters.topic = text.trim().replace(/\s+/g, " ");
    if (!seen.size && !filters.topic) errors.push("학년이나 단원 등 조건을 적어 주세요.");
    if (/어려운|쉽게|쉬운|중간\s*난|고난도|킬러|적당|약간|몇\s*개|여러\s*개|빼고|제외|아닌|없이|말고|또는|이상|이하|미만|초과|[~\-+]/.test(filters.topic))
      errors.push("모호하거나 여러 범위를 뜻하는 말이 있습니다. 학년·단원과 1~5 중 한 단계로 적어 주세요.");
    return { filters, errors: errors.concat(validate(filters)) };
  }

  function validate(f) {
    const errors = [];
    if (f.grade && !grades.includes(f.grade)) errors.push("학년을 다시 골라 주세요.");
    if (f.difficulty !== "" && !(Number.isInteger(f.difficulty) && f.difficulty >= 1 && f.difficulty <= 5))
      errors.push("난이도는 1~5의 정수입니다.");
    if (!(Number.isInteger(f.count) && f.count >= 1 && f.count <= MAX_COUNT)) errors.push("한 회에 1~" + MAX_COUNT + "문항을 요청할 수 있습니다.");
    if (f.method && !Object.hasOwn(methods, f.method)) errors.push("확인할 수 없는 풀이 조건입니다.");
    if (f.material && !Object.hasOwn(materials, f.material)) errors.push("확인할 수 없는 자료 종류입니다.");
    if (f.format && !Object.hasOwn(formats, f.format)) errors.push("확인할 수 없는 문항 형식입니다.");
    if (f.year !== "" && !(Number.isInteger(f.year) && f.year >= 2000 && f.year <= 2099)) errors.push("연도를 4자리로 지정해 주세요.");
    if (f.subject && !subjectLabel(f.subject)) errors.push("과목을 다시 골라 주세요.");
    return errors;
  }

  function scopeOf(filters, finder, sources, exams) {
    const selected = new Set(sources);
    const targets = selected.size ? exams.filter(exam => selected.has(exam.file)) : exams;
    const gradesFound = new Set(targets.map(e => !e.gradeConflict && (e.sourceGrade || e.grade)));
    const inferred = gradesFound.size === 1 ? [...gradesFound][0] : "";
    if (selected.size && (targets.length !== selected.size || !grades.includes(inferred)))
      throw new Error("선택한 시험의 학년이 다르거나 자료를 확인할 수 없습니다. 같은 학년의 시험을 선택해 주세요.");
    const grade = filters.grade || finder.grade || inferred;
    if (!grades.includes(grade)) throw new Error("학년이 모호합니다. 예: 중2 또는 고1을 골라 주세요.");
    if ((finder.grade && finder.grade !== grade) || (selected.size && !finder.grade && inferred !== grade))
      throw new Error("입력한 학년과 검색 범위가 다릅니다. 학년이나 선택한 시험을 확인해 주세요.");
    if (!selected.size && filters.material && ["exam", "textbook", "similar"].includes(finder.material) && filters.material !== finder.material)
      throw new Error("검색 화면의 자료 종류가 다릅니다. 먼저 " + materials[filters.material] + " 또는 전체를 선택한 뒤 다시 찾아 주세요.");
    if (filters.subject && finder.semanticSubject && filters.subject !== finder.semanticSubject)
      throw new Error("입력한 과목과 검색 화면의 과목이 다릅니다. 한 과목을 골라 주세요.");
    return { grade, files: new Set(targets.map(e => e.file)), subject: filters.subject || finder.semanticSubject || "" };
  }

  // A parent like 도형의 닮음과 피타고라스 정리 or 지수와 로그 cannot prove a narrower condition.
  // Match exactly at the displayed unit, child or recorded concept. Nicknames only use specific evidence.
  function topicEvidence(topic, entry, child, facetLabels) {
    const wanted = key(topic);
    if (!wanted) return entry.unitLabel || entry.subjectLabel;
    const { record } = entry;
    const specific = [child, entry.rpmParent?.L2, entry.reviewedMiddleParent?.L2, record.L2, record.subUnit,
      ...facetLabels].filter(Boolean);
    if (!child && !entry.rpmParent && !entry.reviewedMiddleParent) specific.push(record.legacyStandardUnit);
    const exact = [entry.unitLabel, ...specific].find(label => label && key(label) === wanted);
    if (exact) return exact;
    const pattern = {
      "닮음": /닮음|닮은도형|닮은삼각형/, "피타고라스": /피타고라스정리/,
      "무게중심": /무게중심/, "합동": /삼각형의합동|합동조건/, "연립방정식": /연립일차방정식/,
      "일차함수": /일차함수/, "이차함수": /이차함수/, "인수분해": /인수분해/, "중점연결정리": /중점연결정리/,
      "등차수열": /등차수열/, "등비수열": /등비수열/, "코사인법칙": /코사인법칙/, "사인법칙": /(?<!코)사인법칙/,
      "지수": /거듭제곱|유리수인지수|지수법칙|지수의|지수확장/, "로그": /로그의|상용로그|로그계산|로그값|밑의변환/,
      "벡터": /벡터/, "정규분포": /정규분포/, "이항분포": /이항분포/,
    }[wanted];
    if (!(pattern instanceof RegExp)) return "";
    const narrow = specific.filter(label => label && !/[와과]/.test(key(label).replace(/(?:의뜻과|의성질과)/g, "")));
    if (wanted === "벡터" || wanted === "피타고라스" && key(entry.unitLabel) === "피타고라스정리") narrow.push(entry.unitLabel);
    return narrow.find(label => label && pattern.test(key(label))) || "";
  }

  // Source.restore supplies UID, source hash and question fingerprint checks. A common heading like
  // [핵심 발상/공식/보조선] is NOT evidence; a worked example is NOT proof of necessity.
  function sourceMatch(question, filters, normalizeFormat) {
    if (filters.format) {
      let format;
      try { format = normalizeFormat(question); } catch { return ""; }
      if (format !== filters.format) return "";
    }
    if (!filters.method) return formats[filters.format] || "";
    const body = filters.method === "required" ? question.content : question.solution;
    const lines = clean(body).replace(/<br\s*\/?>/gi, "\n").replace(/<[^>]*>/g, " ")
      .replace(/\[[^\]\n]{0,42}보조선[^\]\n]*\]/g, "").split(/[\n.!?]/);
    const pattern = {
      required: /보조\s*선(?:을|으로)?[^.]{0,24}(?:그어|그리|그려|긋|작도|이용|활용|사용)/,
      auxiliary: /보조\s*선(?:을|으로)?[^.]{0,24}(?:그어|그리|그려|그으|긋|작도|이용|활용|사용)|(?:평행선|수선|대각선|연장선)(?:을|으로)[^.]{0,10}(?:그어|그으|긋|그리|그려)/,
      substitution: /치환/, discriminant: /판별식/, square: /완전제곱식/, factoring: /인수분해/, elimination: /가감법/, insertion: /대입법/,
    }[filters.method];
    // Only the method after "대신" is being used. A prohibition is not an instruction.
    return lines.some(line => {
      const evidence = line.split("대신").at(-1);
      return !/필요\s*없|않|없이|불필요|아니|말고|안\s*그|지\s*(?:마|말)/.test(evidence) && pattern.test(evidence);
    })
      ? methods[filters.method] : "";
  }

  function matchRows(entries, scope, filters, context) {
    const result = [], seen = new Set();
    const contested = new Set();
    for (const entry of entries) {
      const r = entry.record;
      if (!scope.files.has(r.sourceFile) || (scope.subject && entry.subject !== scope.subject) ||
          (filters.material && context.material(r) !== filters.material) ||
          (filters.school && filters.school !== r.school) || (filters.year && filters.year !== r.year) ||
          (filters.semester && r.examAxis?.split("-")[0] !== filters.semester) ||
          (filters.examType && r.examAxis?.split("-")[1] !== filters.examType) ||
          (filters.difficulty !== "" && r.difficultyBucket !== filters.difficulty) ||
          !context.eligible(r)) continue;
      const evidence = filters.topic ? topicEvidence(filters.topic, entry, context.child(entry), context.facets(r)) : entry.unitLabel;
      if (!evidence || !r.questionUid) continue;
      if (seen.has(r.questionUid)) { contested.add(r.questionUid); continue; }
      seen.add(r.questionUid);
      result.push({ record: r, evidence, subject: entry.subject });
    }
    return result.filter(item => !contested.has(item.record.questionUid));
  }

  function toSeries(rows, filters, scope) {
    const subjects = new Set(rows.map(r => r.subject));
    const title = [scope.grade, filters.school, subjectLabel(scope.subject), filters.topic, methods[filters.method],
      formats[filters.format], filters.difficulty ? "난이도 " + filters.difficulty : ""].filter(Boolean).join(" ");
    return {
      source: "search", title, uids: rows.map(r => r.record.questionUid), count: Math.min(filters.count, rows.length), rounds: 1,
      purpose: filters.format === "essay" ? "written" : "basic",
      difficulties: filters.difficulty ? [filters.difficulty] : [],
      ...(filters.format ? { formCheckComplete: true, writtenUids: filters.format === "essay" ? rows.map(item => item.record.questionUid) : [] } : {}),
      filters: {
        grade: scope.grade, semanticSubject: scope.subject || (subjects.size === 1 ? [...subjects][0] : ""),
        sourceFiles: [...new Set(rows.map(item => item.record.sourceFile))],
        material: filters.material, unitText: filters.topic, methodText: methods[filters.method] || "", school: filters.school, year: filters.year,
        semester: filters.semester, examType: filters.examType, format: filters.format,
      },
      note: "검색한 " + rows.length + "문항 안에서만 구성합니다." + (rows.length < filters.count ? " 요청 " + filters.count + "문항 중 확인된 수만 반영했습니다." : ""),
    };
  }

  function editableQuery(f) {
    const method = f.method === "required" ? "보조선 필수" : f.method === "auxiliary" ? "보조선" :
      f.method ? methods[f.method].replace("해설에 ", "") + " 쓰는" : "";
    return [f.school, f.grade, subjectLabel(f.subject), f.year && f.year + "년", f.semester && f.semester + "학기",
      ({ mid: "중간", final: "기말" })[f.examType], materials[f.material], f.topic, method, formats[f.format],
      f.difficulty && "난이도 " + f.difficulty, f.count + "문항"].filter(Boolean).join(" ");
  }

  return { parse, validate, editableQuery, materials, scopeOf, topicEvidence, sourceMatch, matchRows, toSeries, grades, subjects, formats, methods, labels, MAX_COUNT };
});
