(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  else root.DiagnosticReportData = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  // 진단평가 결과표의 자료 층. 문항 목록(번호·단원·유형·난이도 …)과 응답(O/X)을 받아 집계만 한다.
  //
  //  * 순수 함수다. 화면·저장소·네트워크·전역 상태를 읽지 않는다(이름표 조회만 선택적으로 받는다).
  //  * 판정("안정"/"보완")이나 권장 학습 문장은 만들지 않는다. 유형 이름은 등록 이름표와 기록된 분류 메타만 쓴다.
  //  * 값이 없는 메타는 추정하지 않는다. 단원·유형·난이도가 없으면 그 문항은 "없음" 묶음으로 따로 센다.
  //    옛 하/중/상(`level`)은 1~5로 환산하지 않는다(docs/agents/metadata.md "난이도는 정수 1~5만").
  //  * 모든 묶음의 합계는 총 문항 수와 같아야 한다(`consistency`가 스스로 확인한다).
  //
  // 입력 문항(필드 이름은 아래 별칭 중 하나):
  //   no            번호 (no | order_no | number) — 없으면 목록 순서(1부터)
  //   questionUid   문항 식별자
  //   unit          대단원 (unit | majorUnit | standardUnit | unitLabel)
  //   subUnit       중단원/소단원 (subUnit | midUnit | subUnitLabel)
  //   problemTypeKey, templateKey   유형·풀이 유형 키(PT_…, TPL_…)
  //   difficulty    난이도 정수 1~5 (difficulty | difficultyBucket) — 그 밖의 값은 "단계 정보 없음"
  //   points        배점 (points | score)
  //   essay         서술형 여부 (essay | isEssay | questionType "서술형"/"객관식")
  //   crossConceptKeys, conditionKeys   배열
  //   그 밖의 필드는 `meta`로 그대로 실어 보낸다.
  // 입력 응답: [{ no, result }] 또는 { "1": "O", "2": "X" }.
  //   result: "O"/"correct"/true → 정답, "X"/"wrong"/false → 오답, 그 밖(빈 값 포함) → 미응답.

  const LEVELS = Object.freeze([1, 2, 3, 4, 5]);
  const text = (value) => (value == null ? "" : String(value)).trim();
  const firstText = (obj, names) => {
    for (const name of names) {
      const value = text(obj[name]);
      if (value) return value;
    }
    return "";
  };

  function toStatus(value) {
    if (value === true) return "correct";
    if (value === false) return "wrong";
    const raw = text(value).toLowerCase();
    if (raw === "o" || raw === "correct" || raw === "right" || raw === "정답") return "correct";
    if (raw === "x" || raw === "wrong" || raw === "오답") return "wrong";
    return raw === "partial" ? "partial" : "unchecked";
  }

  function toLevel(question) {
    for (const name of ["difficulty", "difficultyBucket"]) {
      const value = question[name];
      if (value === undefined || value === null || value === "") continue;
      const n = typeof value === "number" ? value : /^\s*\d+\s*$/.test(String(value)) ? Number(value) : NaN;
      return Number.isInteger(n) && n >= 1 && n <= 5 ? { level: n, invalid: false } : { level: null, invalid: true };
    }
    return { level: null, invalid: false };
  }

  function toEssay(question) {
    for (const name of ["essay", "isEssay"]) if (typeof question[name] === "boolean") return question[name];
    const type = text(question.questionType);
    if (type === "서술형") return true;
    if (type === "객관식") return false;
    return null;
  }

  const keyList = (value) => (Array.isArray(value) ? value : value == null || value === "" ? [] : [value]).map(text).filter(Boolean);
  const UNKNOWN_TYPE = "유형 미분류";
  const TYPE_CONTAINERS = ["metadata", "meta", "archiveMetadata", "canonicalMeta", "authoringMeta", "facets"];
  const FORMAT_LABELS = new Set(["객관식", "서술형", "주관식", "단답형", "논술형", "선다형", "choice", "essay", "objective", "multiple_choice", "short_answer"]);
  const GENERIC_TAGS = new Set(["수학", "문제", "문항", "유형", "기본", "기본형", "심화", "응용", "활용", "계산"]);
  const MISSING_TYPE_LABELS = new Set(["미분류", "미등록", "미확인", "없음", "unknown", "none", "null", "undefined", "n/a", "-", "—",
    "유형미분류", "유형미등록", "유형미확인", "유형없음", "유형정보없음", "유형확인필요", "분류정보없음", "단원미분류", "단원정보없음", "정보없음", "알수없음"]);
  const compactLabel = (value) => text(value).replace(/\s+/g, "");
  const rawKeyInLabel = /(?:^|\b)(?:PT_|TPL_|CC_|COND_|EXT[-_]|qid_)[A-Za-z0-9_-]+/;

  function readableType(value) {
    if (typeof value !== "string") return "";
    const label = value.trim().replace(/\s+/g, " ");
    return !label || rawKeyInLabel.test(label) || /[<>]/.test(label) || FORMAT_LABELS.has(label.toLowerCase()) || MISSING_TYPE_LABELS.has(compactLabel(label).toLowerCase()) ? "" : label;
  }

  // 원본 JS, 카탈로그, 편집/교재 문항, 정규화된 진단 입력의 메타를 같은 순서로 읽는다.
  // 내용·정답·해설을 순회하지 않으며 metadata_json 문자열의 해석은 입력 어댑터가 맡는다.
  function typeSources(question) {
    if (!question || typeof question !== "object") return [];
    const sources = [question];
    const seen = new Set(sources);
    for (let i = 0; i < sources.length; i += 1) {
      for (const name of TYPE_CONTAINERS) {
        const next = sources[i][name];
        if (next && typeof next === "object" && !Array.isArray(next) && !seen.has(next)) {
          seen.add(next);
          sources.push(next);
        }
      }
    }
    return sources;
  }

  function typeField(sources, names) {
    for (const source of sources) {
      for (const name of names) {
        const raw = source[name];
        if (typeof raw === "string" && raw.trim()) return raw.trim();
      }
    }
    return "";
  }

  function extensionTypeAllowed(sources) {
    const files = [];
    for (const source of sources) {
      for (const name of ["sourceFile", "_sourceFile", "sourceArchiveFile", "source_file", "source_archive_file", "file"]) {
        if (typeof source[name] !== "string" || !source[name].trim()) continue;
        let file = source[name].trim().replace(/\\/g, "/");
        if (/^https?:\/\//i.test(file)) {
          try { file = decodeURIComponent(new URL(file).pathname); } catch (_) { continue; }
        }
        files.push(file.replace(/^\/+/, ""));
      }
    }
    const kind = typeField(sources, ["sourceKind", "source_kind"]);
    if (kind === "original" || files.some((file) => /(?:^|\/)original\//.test(file))) return false;
    return files.some((file) => /(?:^|\/)(?:archive\/)?(?:exams\/)?(?:similar|generated)\//.test(file)) ||
      kind === "generated" || Boolean(typeField(sources, ["generatedUid"])) ||
      /^ALITE-/.test(typeField(sources, ["uid", "questionUid"]));
  }

  function templateLabelWithContext(label, parentLabel) {
    if (!parentLabel || label === parentLabel) return label;
    const short = compactLabel(label);
    const generic = /^(?:기본(?:형|유형|계산)?|성질(?:판별|판정|확인|활용)?|조건(?:해석|활용|복원)|값(?:계산|구하기)|단순계산|직접계산|일반항|중항|합|치환|조건식|식의값)$/.test(short);
    if (!generic && (short.length > 5 || compactLabel(parentLabel).includes(short))) return label;
    return `${parentLabel} · ${label}`;
  }

  function detailedTagLabel(sources, baseLabels) {
    const broad = new Set([...GENERIC_TAGS, ...baseLabels].map(compactLabel));
    for (const source of sources) {
      for (const name of ["unit", "majorUnit", "standardUnit", "unitLabel", "subUnit", "subUnitLabel", "standardCourse", "category"]) {
        if (typeof source[name] === "string") broad.add(compactLabel(source[name]));
      }
    }
    for (const source of sources) {
      if (!Array.isArray(source.tags)) continue;
      const tags = [];
      for (const value of source.tags) {
        const tag = readableType(value);
        // 짧은 분류 명사구만 그대로 사용한다. 숫자/수식/답안/오답 원인/문장으로부터 새 유형을 만들지 않는다.
        if (tag.length < 2 || tag.length > 24 || !/^[가-힣A-Za-z\s·・-]+$/.test(tag) ||
          /(?:정답|오답|실수|오류|부주의|미숙|취약|부족|잘못|한다|이다|된다|했다|합니다|따라서|이므로)/.test(tag) ||
          broad.has(compactLabel(tag)) || tags.some((item) => compactLabel(item) === compactLabel(tag))) continue;
        if (tags.concat(tag).join(" · ").length > 56) continue;
        tags.push(tag);
        if (tags.length === 3) break;
      }
      if (tags.length >= 2 && tags.some((tag) => /\s/.test(tag))) return tags.join(" · ");
    }
    return "";
  }

  // 평가표·상담지·시험지 분석표가 함께 쓰는 표시 유형. 학교/문항 번호/특정 PT·TPL에 의존하지 않는다.
  // 임의 labelOf 함수도 PT 이름 조회에는 사용할 수 있다. TPL은 typeInfo로 등록 부모를 확인한 경우만 쓴다.
  function getQuestionTypeLabel(question, labelOf) {
    const sources = typeSources(question);
    const pt = typeField(sources, ["problemTypeKey", "problem_type_key", "typeKey", "type_key", "pt"]);
    const tpl = typeField(sources, ["templateKey", "template_key", "tpl"]);
    const lookup = typeof labelOf === "function" ? labelOf : () => "";
    const hasTypeInfo = typeof lookup.typeInfo === "function";
    const infoOf = hasTypeInfo ? lookup.typeInfo : () => null;
    const tplInfo = tpl ? infoOf(tpl) : null;
    const parents = [...new Set([tplInfo?.parentProblemTypeKey, ...(tplInfo?.parentProblemTypeKeys || [])].filter(Boolean))];
    const validParents = parents.filter((key) => infoOf(key)?.kind === "pt");
    const parentInfo = infoOf(validParents.includes(pt) ? pt : validParents[0]);
    const conflict = Boolean(tplInfo && parents.length && pt && !parents.includes(pt));
    const validTemplate = Boolean(tplInfo?.kind === "tpl" && parentInfo && !conflict &&
      (pt ? validParents.includes(pt) : validParents.length === 1) &&
      (tplInfo.origin !== "extension" || extensionTypeAllowed(sources)));
    const ptInfo = pt ? infoOf(pt) : null;
    const ptAllowed = (!hasTypeInfo || ptInfo?.kind === "pt") && (!/^EXT[-_]/.test(pt) || (ptInfo?.kind === "pt" && extensionTypeAllowed(sources)));
    const ptLabel = ptAllowed ? readableType(lookup(pt)) : "";
    const tplLabel = validTemplate ? readableType(tplInfo.label) : "";
    const methodRecorded = Boolean(typeField(sources, ["primaryMethod", "primary_method", "method"]));
    const detail = !conflict && (validTemplate || methodRecorded) ? detailedTagLabel(sources, [ptLabel, tplLabel]) : "";
    if (detail) return detail;
    if (tplLabel) return templateLabelWithContext(tplLabel, readableType(parentInfo.label));
    if (ptLabel) return ptLabel;
    for (const names of [["typeLabel", "type", "problemTypeLabel", "type_label"], ["subUnit", "sub_unit", "subUnitLabel", "category"]]) {
      for (const source of sources) {
        for (const name of names) {
          const label = readableType(source[name]);
          if (label) return label;
        }
      }
    }
    return UNKNOWN_TYPE;
  }

  // APMS처럼 유형 사전만 필요한 화면은 전체 키 해석기를 새로 로드하지 않아도 같은 PT/TPL 계약을 쓴다.
  function createTypeLabelOf(taxonomy) {
    const nodes = new Map();
    for (const row of taxonomy?.problemTypes || []) {
      const key = text(row.problemTypeKey), label = readableType(row.canonicalLabelKo);
      if (key && label && !nodes.has(key)) nodes.set(key, Object.freeze({ key, label, kind: "pt", origin: "canonical" }));
    }
    for (const row of taxonomy?.templates || []) {
      const key = text(row.templateKey), label = readableType(row.canonicalLabelKo);
      if (key && label && !nodes.has(key)) nodes.set(key, Object.freeze({ key, label, kind: "tpl", origin: "canonical", parentProblemTypeKey: text(row.parentProblemTypeKey) }));
    }
    const labelOf = (key) => nodes.get(text(key))?.label || "";
    labelOf.typeInfo = (key) => nodes.get(text(key)) || null;
    return Object.freeze(labelOf);
  }

  const NORMALIZED = new Set([
    "no", "order_no", "number", "questionUid", "unit", "majorUnit", "standardUnit", "unitLabel", "subUnit", "midUnit",
    "subUnitLabel", "problemTypeKey", "templateKey", "difficulty", "difficultyBucket", "points", "score", "essay",
    "isEssay", "crossConceptKeys", "conditionKeys",
  ]);

  function normalizeQuestions(list, diagnostics) {
    const seen = new Set();
    const out = [];
    (Array.isArray(list) ? list : []).forEach((raw, index) => {
      const q = raw && typeof raw === "object" ? raw : {};
      let no = Number(q.no ?? q.order_no ?? q.number);
      if (!Number.isInteger(no)) no = index + 1;
      if (seen.has(no)) {
        diagnostics.duplicateQuestionNos.push(no);
        return;
      }
      seen.add(no);
      const { level, invalid } = toLevel(q);
      if (invalid) diagnostics.invalidDifficultyNos.push(no);
      const points = Number(q.points ?? q.score);
      const meta = {};
      for (const [key, value] of Object.entries(q)) if (!NORMALIZED.has(key)) meta[key] = value;
      out.push({
        no,
        questionUid: text(q.questionUid),
        unit: firstText(q, ["unit", "majorUnit", "standardUnit", "unitLabel"]),
        subUnit: firstText(q, ["subUnit", "midUnit", "subUnitLabel"]),
        problemTypeKey: text(q.problemTypeKey),
        templateKey: text(q.templateKey),
        difficulty: level,
        points: Number.isFinite(points) && points > 0 ? points : null,
        essay: toEssay(q),
        crossConceptKeys: keyList(q.crossConceptKeys),
        conditionKeys: keyList(q.conditionKeys),
        meta,
      });
    });
    return out.sort((a, b) => a.no - b.no);
  }

  function normalizeResponses(input, diagnostics) {
    const byNo = new Map();
    const put = (no, value) => {
      const n = Number(no);
      if (!Number.isInteger(n)) return;
      if (byNo.has(n)) diagnostics.duplicateResponseNos.push(n);
      byNo.set(n, toStatus(value));
    };
    if (Array.isArray(input)) {
      for (const item of input) {
        if (!item || typeof item !== "object") continue;
        put(item.no ?? item.order_no ?? item.number, item.result ?? item.result_status ?? item.status ?? item.mark);
      }
    } else if (input && typeof input === "object") {
      for (const [no, value] of Object.entries(input))
        put(no, value && typeof value === "object" ? value.result ?? value.result_status ?? value.status : value);
    }
    return byNo;
  }

  // ---- 예상 위치(백분위) ----
  // 이 평가지는 학년·단원마다 문항 구성이 달라 실제 응시 평균을 쌓을 수 없다. 그래서 문항 난이도(1~5)로 "실제 학교 시험 수준의 학생 집단"이 풀었을 때의
  // 예상 평균을 내부에서 계산하고, 점수 분포를 정규분포로 보아 이 학생의 예상 상위 비율을 낸다. 실제 석차가 아니라 추정치다(화면에 그렇게 쓴다).
  // 아래 상수는 모두 내부 가정값이며 조정할 수 있다. 값을 바꾸면 이 표만 고친다.
  const EXPECTED_ASSUMPTIONS = Object.freeze({
    // 난이도별 예상 정답률 p: 실제 시험 응시 집단의 평균 학생이 그 문항을 맞힐 확률. 난이도 정보가 없는 문항은 noLevel.
    pByLevel: Object.freeze({ 1: 0.90, 2: 0.78, 3: 0.62, 4: 0.42, 5: 0.25 }),
    noLevel: 0.60,
    // 학생 간 실력 차로 총점이 문항 수의 이 비율만큼 퍼진다고 본다: sd = sqrt(Σp(1−p) + (spread × n)²).
    abilitySpread: 0.18,
    // 문항이 이보다 적으면 값을 내지 않는다.
    minQuestions: 5,
    // 표시값은 이 단위(%)로 반올림하고 [step, 100−step]로 자른다.
    stepPercent: 1,
  });

  // 표준정규 누적분포. erf는 Abramowitz-Stegun 7.1.26 근사(오차 1.5e-7 이하). 외부 라이브러리를 쓰지 않는다.
  function erf(x) {
    const sign = x < 0 ? -1 : 1;
    const a = Math.abs(x);
    const t = 1 / (1 + 0.3275911 * a);
    const poly = ((((1.061405429 * t - 1.453152027) * t) + 1.421413741) * t - 0.284496736) * t + 0.254829592;
    return sign * (1 - poly * t * Math.exp(-a * a));
  }
  const normalCdf = (z) => 0.5 * (1 + erf(z / Math.SQRT2));

  // levels: 문항별 난이도 배열(1~5 또는 null), correct: 맞은 문항 수, unchecked: 미응답 문항 수.
  // 문항이 너무 적거나 미응답이 하나라도 있으면 null(근거 없는 숫자를 내지 않는다).
  function computeExpectedPosition(levels, correct, unchecked) {
    const A = EXPECTED_ASSUMPTIONS;
    const list = Array.isArray(levels) ? levels : [];
    const n = list.length;
    if (n < A.minQuestions || unchecked > 0 || !Number.isFinite(correct)) return null;
    let mean = 0;
    let variance = 0;
    let unrated = 0;
    for (const level of list) {
      const known = Number.isInteger(level) && level >= 1 && level <= 5;
      if (!known) unrated += 1;
      const p = known ? A.pByLevel[level] : A.noLevel;
      mean += p;
      variance += p * (1 - p);
    }
    const sd = Math.sqrt(variance + (A.abilitySpread * n) ** 2);
    const z = (correct - mean) / sd;
    const topRaw = (1 - normalCdf(z)) * 100;
    const step = A.stepPercent;
    const topPercent = Math.min(100 - step, Math.max(step, Math.round(topRaw / step) * step));
    // 학부모가 읽기 쉽게 "상위 N%" 한 방향으로 통일한다. 끝만 닫는다: 상위 1% 이내 / 하위 1% 이내.
    const edge = topPercent <= step ? "top" : topPercent >= 100 - step ? "bottom" : null;
    const label = edge === "top" ? `상위 ${step}% 이내` : edge === "bottom" ? `하위 ${step}% 이내` : `상위 약 ${topPercent}%`;
    return {
      questions: n, score: correct, mean, sd, z,
      percentileTopRaw: topRaw, percentileTop: topPercent, edge, label,
      unratedCount: unrated,
      assumptions: { pByLevel: { ...A.pByLevel }, noLevel: A.noLevel, abilitySpread: A.abilitySpread, minQuestions: A.minQuestions, stepPercent: step },
    };
  }

  function newGroup(extra) {
    return {
      ...extra,
      total: 0, correct: 0, wrong: 0, unchecked: 0, answered: 0,
      rate: null, rateAll: null,
      pointsTotal: 0, pointsEarned: 0, pointsKnown: 0,
      items: [], questionNos: [], wrongNos: [],
    };
  }
  function addTo(group, question, status) {
    group.total += 1;
    group[status] = (group[status] || 0) + 1;
    if (status !== "unchecked") group.answered += 1;
    if (question.points !== null) {
      group.pointsKnown += 1;
      group.pointsTotal += question.points;
      if (status === "correct") group.pointsEarned += question.points;
    }
    group.items.push({ no: question.no, status, difficulty: question.difficulty });
    group.questionNos.push(question.no);
    if (status === "wrong") group.wrongNos.push(question.no);
  }
  function finish(group) {
    group.rate = group.answered ? group.correct / group.answered : null;
    group.rateAll = group.total ? group.correct / group.total : null;
    return group;
  }

  // 한 값 기준 묶음. 값이 없는 문항은 `missing`에 따로 모은다. 순서는 처음 나온 번호 순이다.
  function groupBy(rows, valueOf, makeExtra) {
    const map = new Map();
    const missing = newGroup({ key: null });
    for (const row of rows) {
      const key = valueOf(row.question);
      if (!key) {
        addTo(missing, row.question, row.status);
        continue;
      }
      if (!map.has(key)) map.set(key, newGroup({ key, ...(makeExtra ? makeExtra(row.question) : {}) }));
      addTo(map.get(key), row.question, row.status);
    }
    return { groups: [...map.values()].map(finish), missing: finish(missing) };
  }

  // 키 여러 개가 붙는 메타(CrossConcept·Condition). 한 문항이 여러 묶음에 들어가므로 묶음 합계는 총 문항보다 클 수 있다.
  function groupByMany(rows, keysOf) {
    const map = new Map();
    const missing = newGroup({ key: null });
    for (const row of rows) {
      const keys = keysOf(row.question);
      if (!keys.length) addTo(missing, row.question, row.status);
      for (const key of keys) {
        if (!map.has(key)) map.set(key, newGroup({ key }));
        addTo(map.get(key), row.question, row.status);
      }
    }
    return { groups: [...map.values()].map(finish), missing: finish(missing), multiValued: true };
  }

  // 약한 순서: 틀린 문항이 많은 것 → 정답률이 낮은 것 → 문항이 많은 것 → 처음 나온 번호 순.
  // 표본이 작을 수 있으므로 정답률과 문항 수를 함께 싣는다(순위를 다시 매기는 것은 화면 몫이다).
  function rankWeak(groups) {
    return groups
      .filter((g) => g.wrong > 0)
      .map((g, order) => ({ g, order }))
      .sort((a, b) => b.g.wrong - a.g.wrong || a.g.rate - b.g.rate || b.g.total - a.g.total || a.g.questionNos[0] - b.g.questionNos[0] || a.order - b.order)
      .map(({ g }, rank) => ({ rank: rank + 1, ...g }));
  }

  function applyLabels(section, labelOf, unlabeled) {
    for (const group of section.groups) {
      const label = labelOf ? text(labelOf(group.key)) : "";
      group.label = label && label !== group.key ? label : null;
      if (!group.label) unlabeled.add(group.key);
    }
  }

  function computeDiagnosticReport(input) {
    const options = input && typeof input === "object" ? input : {};
    const labelOf = typeof options.labelOf === "function" ? options.labelOf : null;
    const diagnostics = {
      duplicateQuestionNos: [], duplicateResponseNos: [], orphanResponseNos: [], invalidDifficultyNos: [],
      missing: {}, unlabeledKeys: [],
    };
    const questions = normalizeQuestions(options.questions, diagnostics);
    for (const question of questions) question.typeLabel = getQuestionTypeLabel(question, labelOf);
    const responses = normalizeResponses(options.responses, diagnostics);
    const known = new Set(questions.map((q) => q.no));
    for (const no of responses.keys()) if (!known.has(no)) diagnostics.orphanResponseNos.push(no);
    const rows = questions.map((question) => ({ question, status: responses.get(question.no) || "unchecked" }));

    // ---- 총계 ----
    const totals = finish(newGroup({ key: "all" }));
    for (const row of rows) addTo(totals, row.question, row.status);
    finish(totals);
    totals.essayCount = questions.filter((q) => q.essay === true).length;
    totals.objectiveCount = questions.filter((q) => q.essay === false).length;
    totals.formatUnknownCount = questions.filter((q) => q.essay === null).length;

    // ---- 단계(난이도 1~5) ----
    const levelGroup = (level) => {
      const group = newGroup({ key: level });
      for (const row of rows) if (row.question.difficulty === level) addTo(group, row.question, row.status);
      return finish(group);
    };
    const byLevel = LEVELS.map(levelGroup);
    const band45 = newGroup({ key: "4-5" });
    for (const row of rows) if (row.question.difficulty === 4 || row.question.difficulty === 5) addTo(band45, row.question, row.status);
    finish(band45);
    const noLevel = newGroup({ key: null });
    for (const row of rows) if (row.question.difficulty === null) addTo(noLevel, row.question, row.status);
    finish(noLevel);

    // ---- 단원·소단원·유형·템플릿 ----
    const byUnit = groupBy(rows, (q) => q.unit);
    const bySubUnit = groupBy(rows, (q) => q.subUnit ? `${q.unit}\u0000${q.subUnit}` : "", (q) => ({ unit: q.unit || null, subUnit: q.subUnit }));
    for (const group of bySubUnit.groups) group.key = group.subUnit;
    const byProblemType = groupBy(rows, (q) => q.problemTypeKey);
    const byTemplate = groupBy(rows, (q) => q.templateKey);
    const byQuestionType = groupBy(rows, (q) => q.typeLabel === UNKNOWN_TYPE ? "" : q.typeLabel, (q) => ({ label: q.typeLabel }));
    const unlabeled = new Set();
    applyLabels(byProblemType, labelOf, unlabeled);
    applyLabels(byTemplate, labelOf, unlabeled);
    diagnostics.unlabeledKeys = [...unlabeled];
    const byCrossConcept = groupByMany(rows, (q) => q.crossConceptKeys);
    const byCondition = groupByMany(rows, (q) => q.conditionKeys);
    applyLabels(byCrossConcept, labelOf, new Set());
    applyLabels(byCondition, labelOf, new Set());
    const byFormat = {
      objective: finish(rows.reduce((g, r) => (r.question.essay === false ? (addTo(g, r.question, r.status), g) : g), newGroup({ key: "objective" }))),
      essay: finish(rows.reduce((g, r) => (r.question.essay === true ? (addTo(g, r.question, r.status), g) : g), newGroup({ key: "essay" }))),
      unknown: finish(rows.reduce((g, r) => (r.question.essay === null ? (addTo(g, r.question, r.status), g) : g), newGroup({ key: null }))),
    };

    // ---- 단계 × 단원 교차표 ----
    const unitKeys = byUnit.groups.map((g) => g.key);
    const levelCell = (unit, pick) => {
      const group = newGroup({ key: unit });
      for (const row of rows) if ((row.question.unit || null) === unit && pick(row.question.difficulty)) addTo(group, row.question, row.status);
      return finish(group);
    };
    const crossRow = (unit) => ({
      unit,
      cells: {
        1: levelCell(unit, (d) => d === 1), 2: levelCell(unit, (d) => d === 2), 3: levelCell(unit, (d) => d === 3),
        4: levelCell(unit, (d) => d === 4), 5: levelCell(unit, (d) => d === 5),
        "4-5": levelCell(unit, (d) => d === 4 || d === 5), none: levelCell(unit, (d) => d === null),
      },
      total: levelCell(unit, () => true),
    });
    const levelByUnit = { rows: [...unitKeys, ...(byUnit.missing.total ? [null] : [])].map(crossRow) };

    // ---- 틀린 문항, 번호순 정오 배열 ----
    const wrongList = rows.filter((r) => r.status === "wrong").map((r) => ({
      no: r.question.no, questionUid: r.question.questionUid, unit: r.question.unit || null, subUnit: r.question.subUnit || null,
      problemTypeKey: r.question.problemTypeKey || null, templateKey: r.question.templateKey || null,
      typeLabel: r.question.typeLabel, difficulty: r.question.difficulty, points: r.question.points, essay: r.question.essay,
    }));
    let cumulativeCorrect = 0;
    let cumulativeAnswered = 0;
    const sequence = rows.map((row, index) => {
      if (row.status !== "unchecked") cumulativeAnswered += 1;
      if (row.status === "correct") cumulativeCorrect += 1;
      return { no: row.question.no, status: row.status, difficulty: row.question.difficulty, cumulativeQuestions: index + 1, cumulativeAnswered, cumulativeCorrect };
    });

    // ---- 없는 메타 건수 ----
    diagnostics.missing = {
      unit: byUnit.missing.total, subUnit: bySubUnit.missing.total, problemTypeKey: byProblemType.missing.total,
      templateKey: byTemplate.missing.total, difficulty: noLevel.total, points: questions.filter((q) => q.points === null).length,
      essay: byFormat.unknown.total,
    };

    const report = {
      totals,
      questions: questions.map((q) => ({ ...q })),
      byLevel, band45, noLevel,
      byUnit, bySubUnit, byProblemType, byTemplate, byQuestionType, byCrossConcept, byCondition, byFormat,
      levelByUnit,
      wrongList, sequence,
      expected: computeExpectedPosition(questions.map((q) => q.difficulty), totals.correct, totals.unchecked),
      weakProblemTypes: rankWeak(byProblemType.groups),
      weakTemplates: rankWeak(byTemplate.groups),
      weakQuestionTypes: rankWeak(byQuestionType.groups),
      diagnostics,
    };
    report.consistency = checkConsistency(report);
    return report;
  }

  // 합계가 서로 맞는지 확인한다. 문제가 있으면 문장 목록을 돌려준다(화면에 쓰지 않고 검사에 쓴다).
  function checkConsistency(report) {
    const problems = [];
    const n = report.totals.total;
    const sum = (list) => list.reduce((acc, g) => acc + g.total, 0);
    const sumAll = (section) => sum(section.groups) + section.missing.total;
    if (report.totals.correct + report.totals.wrong + (report.totals.partial || 0) + report.totals.unchecked !== n) problems.push("총계: 정답+오답+미응답이 총 문항과 다름");
    if (sum(report.byLevel) + report.noLevel.total !== n) problems.push("단계: 1~5단계 + 단계 정보 없음이 총 문항과 다름");
    if (report.band45.total !== report.byLevel[3].total + report.byLevel[4].total) problems.push("단계: 4~5 묶음이 4단계+5단계와 다름");
    for (const name of ["byUnit", "bySubUnit", "byProblemType", "byTemplate"]) if (sumAll(report[name]) !== n) problems.push(`${name}: 묶음 합 + 없음이 총 문항과 다름`);
    if (report.byQuestionType && sumAll(report.byQuestionType) !== n) problems.push("byQuestionType: 묶음 합 + 없음이 총 문항과 다름");
    if (report.byFormat.objective.total + report.byFormat.essay.total + report.byFormat.unknown.total !== n) problems.push("byFormat: 합이 총 문항과 다름");
    if (report.wrongList.length !== report.totals.wrong) problems.push("틀린 문항 목록 수가 오답 수와 다름");
    if (report.sequence.length !== n) problems.push("번호순 정오 배열 길이가 총 문항과 다름");
    if (report.levelByUnit.rows.reduce((acc, row) => acc + row.total.total, 0) !== n) problems.push("교차표: 행 합이 총 문항과 다름");
    for (const row of report.levelByUnit.rows) {
      const cells = [1, 2, 3, 4, 5, "none"].reduce((acc, k) => acc + row.cells[k].total, 0);
      if (cells !== row.total.total) problems.push(`교차표(${row.unit ?? "단원 없음"}): 단계 칸 합이 행 합과 다름`);
    }
    return { ok: problems.length === 0, problems };
  }

  // 키 → 한글 이름. 새 이름표를 만들지 않고, 저장소가 이미 쓰는 이름표(키 해석기 Archive2KeyResolver)를 그대로 쓴다.
  //   sources: 보관함 문제지 만들기·유형 요약이 읽는 같은 JSON 4개
  //     taxonomy   archive/data/meta-foundation/compiled/taxonomy_registry.json (problemTypes[], templates[]: canonicalLabelKo)
  //     concepts   .../compiled/concept_registry.json, conditions  .../compiled/condition_registry.json
  //     extensions archive/data/archive2-extension-keys.json (EXT-… 키)
  //   resolverApi: 생략하면 전역 Archive2KeyResolver. node에서는 require("../archive2-key-resolver.js")를 넘긴다.
  // 이름이 없으면 빈 문자열을 돌려준다(키 글자를 이름으로 내보내지 않는다).
  function createLabelOf(sources, resolverApi) {
    const api = resolverApi || (typeof globalThis !== "undefined" ? globalThis.Archive2KeyResolver : null);
    if (!api || typeof api.create !== "function") throw new Error("DIAGNOSTIC_LABELS_KEY_RESOLVER_MISSING");
    const src = sources || {};
    const resolver = api.create({ taxonomy: src.taxonomy, concepts: src.concepts, conditions: src.conditions, extensions: src.extensions, rpmCrosswalks: src.rpmCrosswalks });
    return createLabelOfFromResolver(resolver);
  }

  // KeyResolver.load()가 지연 로드한 등록 이름/부모 관계를 그대로 사용한다. 이 자료 모듈은 fetch하지 않는다.
  function createLabelOfFromResolver(resolver) {
    if (!resolver || typeof resolver.labelOf !== "function") throw new Error("DIAGNOSTIC_LABEL_RESOLVER_MISSING");
    const labelOf = (key) => {
      const k = text(key);
      if (!k) return "";
      const label = text(resolver.labelOf(k));
      return label && label !== k ? label : "";
    };
    labelOf.typeInfo = (key) => {
      const node = typeof resolver.lookup === "function" ? resolver.lookup(text(key)) : null;
      if (!node || !["pt", "tpl"].includes(node.kind) || !readableType(node.label)) return null;
      return Object.freeze({
        key: node.key, label: node.label, kind: node.kind, origin: node.origin,
        parentProblemTypeKey: node.parent?.kind === "pt" ? node.parent.key : node.canonicalPtKey || "",
        parentProblemTypeKeys: Object.freeze(node.parent?.kind === "pt" || node.canonicalPtKey ? [] : [...new Set(node.anchor ? node.anchor.ptKeys || [] : node.candidateParentPtKeys || [])]),
      });
    };
    return Object.freeze(labelOf);
  }

  // ---- 입력 규칙(화면이 쓰는 순수 함수) ----
  // 기본은 "전부 정답(O)"이고 틀린 문항만 X로 바꾼다. 그러나 기본값은 선생님이 결과표 만들기를 누른(confirmed) 뒤에야 결과가 된다.
  // 단계: empty(입력 없음) → partial(일부만 입력) → draft(전부 입력, 아직 확인 전) → confirmed(확인함, 결과표 만듦).
  // 확인하지 않은 응답은 결과표·집계에 쓰지 않는다. 이 파일은 상태를 저장하지 않는다.
  const questionNos = (questions) => (Array.isArray(questions) ? questions : []).map((q, i) => String(q && q.no != null ? q.no : i + 1));
  const isAnswer = (value) => value === "O" || value === "X";

  function allCorrectResponses(questions) {
    const out = Object.create(null);
    for (const no of questionNos(questions)) out[no] = "O";
    return out;
  }
  // 입력 안 한 문항(미입력)만 O로 채운다. 이미 O/X인 문항은 그대로 둔다.
  function fillRemainingCorrect(questions, responses) {
    const out = Object.create(null);
    const src = responses || {};
    for (const no of questionNos(questions)) out[no] = isAnswer(src[no]) ? src[no] : "O";
    return out;
  }
  // "3 7 12 15" 같은 틀린 번호 한 줄 → 그 번호만 X, 나머지는 모두 O. 범위 밖·숫자 아님은 오류(아무것도 바꾸지 않는다). 같은 번호 중복은 한 번으로 센다.
  function applyWrongNumbers(questions, textInput) {
    const nos = questionNos(questions);
    const known = new Set(nos);
    // 전각 숫자·쉼표(３，７)도 받도록 NFKC로 먼저 바꾼다.
    const tokens = String(textInput == null ? "" : textInput).normalize("NFKC").split(/[\s,.;/]+/).filter(Boolean);
    const wrong = [];
    for (const token of tokens) {
      if (!/^\d+$/.test(token) || !known.has(String(Number(token)))) return { ok: false, error: `‘${token}’은(는) 1~${nos.length}번 안의 번호가 아닙니다.`, responses: null, wrongNos: [] };
      const no = String(Number(token));
      if (!wrong.includes(no)) wrong.push(no);
    }
    const responses = allCorrectResponses(questions);
    for (const no of wrong) responses[no] = "X";
    return { ok: true, error: "", responses, wrongNos: wrong.map(Number).sort((a, b) => a - b) };
  }
  // 결과표 만들기(확정). 틀린 번호 칸에 적고 아직 적용하지 않은 글(pendingText)이 있으면 그 글을 먼저 적용한 뒤 확정한다.
  // 그 글이 잘못되었거나 비어 있는 문항이 있으면 확정하지 않고(ok=false) 오류 문구만 돌려준다. 받은 responses 객체는 바꾸지 않는다.
  function confirmInput(input) {
    const options = input && typeof input === "object" ? input : {};
    let responses = options.responses || {};
    if (String(options.pendingText == null ? "" : options.pendingText).trim() !== "") {
      const applied = applyWrongNumbers(options.questions, options.pendingText);
      if (!applied.ok) return { ok: false, error: applied.error, responses, confirmed: false };
      // 글을 적은 뒤 단추로 직접 X를 누른 문항도 잃지 않는다: 이미 X인 문항은 X로 남긴다(오답을 조용히 정답으로 바꾸지 않게).
      const kept = options.responses || {};
      responses = Object.assign({}, applied.responses);
      for (const no of Object.keys(kept)) if (kept[no] === "X" && no in responses) responses[no] = "X";
    }
    const status = inputStatus({ questions: options.questions, responses });
    if (status.unanswered) return { ok: false, error: `비어 있는 문항이 ${status.unanswered}개 있습니다.`, responses, confirmed: false };
    return { ok: true, error: "", responses, confirmed: true };
  }
  function inputStatus(input) {
    const options = input && typeof input === "object" ? input : {};
    const nos = questionNos(options.questions);
    const src = options.responses || {};
    const total = nos.length;
    const correct = nos.filter((no) => src[no] === "O").length;
    const wrong = nos.filter((no) => src[no] === "X").length;
    const answered = correct + wrong;
    let phase = "empty";
    if (answered > 0 && answered < total) phase = "partial";
    else if (total > 0 && answered === total) phase = options.confirmed === true ? "confirmed" : "draft";
    return { phase, total, answered, correct, wrong, unanswered: total - answered, counted: phase === "confirmed" };
  }

  return Object.freeze({ LEVELS, EXPECTED_ASSUMPTIONS, computeExpectedPosition, normalCdf, computeDiagnosticReport, checkConsistency, createLabelOf, createLabelOfFromResolver, createTypeLabelOf, getQuestionTypeLabel, toStatus, allCorrectResponses, fillRemainingCorrect, applyWrongNumbers, inputStatus, confirmInput });
});
