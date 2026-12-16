// 기출 실적은 원본만, 연습 후보는 별도. 개인별 출제·응시 자료나 서버 통계는 읽지 않는다.
(function (root, factory) {
  const node = typeof module === "object" && module.exports;
  const api = factory(root,
    node ? require("./archive2-core.js") : root.Archive2Core,
    node ? require("./archive2-unified-units.js") : root.Archive2UnifiedUnits,
    node ? require("./archive2-source.js") : root.Archive2Source,
    node ? require("./archive2-derive.js") : root.Archive2Derive,
    node ? require("./exam-grading.js") : root.ArchiveExamGrading);
  if (node) module.exports = api;
  else root.Archive2SchoolTrend = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function (root, Core, Units, Source, Derive, Grading) {
  "use strict";

  const text = value => String(value ?? "").trim().normalize("NFC");
  const yearOf = exam => Number(exam.year);
  const isOriginal = exam => exam?.contentType === "기출" && /^original\//.test(exam.file) &&
    !/모의|유사|예상|생성/.test([exam.file, exam.identityTitle, exam.title, exam.topic].join(" "));
  const subjectOf = exam => {
    const course = Core.normalizeCourseIdentity(exam.primaryStandardCourse || exam.subject);
    if (/^중[123]$/.test(exam.grade)) return ["수학", exam.grade + "수학"].includes(course) ? "수학" : "";
    return /^(?:공통수학[12]|수학\([상하]\)|수학II?|대수|기하(?:와벡터)?|미적분(?:II?)?|확률과통계)$/.test(course) ? course : "";
  };
  // School alias authority currently has no approved aliases. Whitespace inside a name, prefixes
  // and abbreviations are not guessed. Course names are from the paper, not a question projection.
  function identity(exam) {
    if (!exam || exam.gradeConflict || !text(exam.school) || !Core.gradeRank(exam.grade) ||
        (exam.sourceGrade && exam.sourceGrade !== exam.grade) || !/^[12]$/.test(exam.semester) ||
        !["mid", "final"].includes(exam.examType) || !/^20\d\d$/.test(exam.year) || !subjectOf(exam)) return "";
    return JSON.stringify([text(exam.school), exam.grade, subjectOf(exam), String(exam.semester), exam.examType]);
  }

  function sampleFor(anchor, exams, limit = 5) {
    const key = identity(anchor);
    if (!key || !isOriginal(anchor)) return null;
    const byYear = new Map();
    for (const exam of exams) {
      if (!isOriginal(exam) || yearOf(exam) > yearOf(anchor) || identity(exam) !== key) continue;
      const year = yearOf(exam);
      if (!byYear.has(year)) byYear.set(year, new Map());
      byYear.get(year).set(exam.file, exam);
    }
    if (!byYear.get(yearOf(anchor))?.has(anchor.file)) return null;
    const papers = [], ambiguous = [];
    for (const year of [...byYear.keys()].sort((a, b) => b - a)) {
      if (papers.length >= limit) break;
      const group = byYear.get(year);
      if (group.size > 1) {
        ambiguous.push(year);
        if (!group.has(anchor.file)) continue;
      }
      papers.push(group.get(anchor.file) || group.values().next().value);
    }
    const title = [text(anchor.school), anchor.grade, subjectOf(anchor), anchor.semester + "학기",
      anchor.examType === "mid" ? "중간" : "기말"].join(" ");
    return { anchor, title, key, papers, ambiguous };
  }

  function pairedFor(sample, pairs) {
    const matching = new Map();
    for (const exam of sample.papers) {
      for (const other of pairs.setsFor(exam.file)) {
        if (other.file.startsWith("similar/") && other.contentType !== "단원평가" &&
            pairs.originalFileFor(other.file) === exam.file && yearOf(other) === yearOf(exam) &&
            identity(other) === sample.key) matching.set(other.file, other);
      }
    }
    return [...matching.values()];
  }

  // A catalog is replaced (rather than patched) on shard changes. Index it only once.
  const indexes = new WeakMap();
  function rowsFor(catalog, exam) {
    if (!indexes.has(catalog.records)) {
      const files = new Map(), seen = new Set(), duplicates = new Set();
      for (const row of catalog.records) {
        if (!files.has(row.sourceFile)) files.set(row.sourceFile, []);
        files.get(row.sourceFile).push(row);
        if (seen.has(row.questionUid)) duplicates.add(row.questionUid);
        seen.add(row.questionUid);
      }
      indexes.set(catalog.records, { files, duplicates });
    }
    const { files, duplicates } = indexes.get(catalog.records);
    const rows = (files.get(exam.file) || []).slice().sort((a, b) => a.sourceOrdinal - b.sourceOrdinal);
    if (!rows.length || rows.length !== Number(exam.qCount) || rows.some((r, i) =>
      Number(r.sourceOrdinal) !== i + 1 || duplicates.has(r.questionUid) || !Core.generalUseEligibility(r).ok ||
      r.gradeConflict || r.sourceGrade !== exam.grade || (r.school && text(r.school) !== text(exam.school)) ||
      (r.year && Number(r.year) !== yearOf(exam)) || (r.examAxis && r.examAxis !== exam.semester + "-" + exam.examType)
    )) return [];
    return rows;
  }

  // No guessing form from absence of choices. Only fully restored sources contribute form,
  // points or candidates. If one source fails, retain the other years and its catalog evidence.
  async function readPapers(exams, catalog, { restore = Source.restore, active = () => true } = {}) {
    const result = new Array(exams.length);
    let next = 0;
    async function worker() {
      while (active() && next < exams.length) {
        const i = next++, exam = exams[i];
        const rows = rowsFor(catalog, exam);
        if (!rows.length) { result[i] = { exam, failed: "identity", items: [] }; continue; }
        let questions;
        try {
          questions = await restore(rows, catalog, {
            requireSourceHash: true,
            fetcher: url => (root.APArchiveData?.fetch || root.fetch)(url, {
              signal: root.AbortSignal?.timeout?.(20000),
            }),
          });
          if (questions?.length !== rows.length ||
              rows.some((r, j) => questions[j]?.questionUid !== r.questionUid)) questions = null;
        } catch { questions = null; }
        if (!active()) return;
        const printed = questions && Grading.readPrintedRows(questions);
        const items = rows.map((r, j) => {
          const entry = Units.classify(r, { projectionPolicy: catalog.projectionPolicy })?.entry;
          const unit = entry?.grade === exam.grade && entry.unitKey && entry.subject ? entry : null;
          const facets = Core.metaFacetsOf(r);
          const q = questions?.[j];
          const form = q ? Grading.normalizeQuestionFormat(q) : "ambiguous";
          const printedPoints = printed?.[j]?.cap_x100;
          const points = q ? printedPoints ?? Grading.displayPointsX100(q) : null;
          const bucket = Core.difficultyEligible(r) ? r.difficultyBucket : null;
          return {
            uid: r.questionUid, no: Number(r.sourceOrdinal), year: yearOf(exam),
            unit: unit ? JSON.stringify([unit.subject, unit.unitKey]) : "", label: unit?.unitLabel || "",
            pt: facets?.pt || "", approved: facets?.ptStatus === "approved", bucket, form,
            points: points > 0 ? points : null, fallback: points > 0 && !printedPoints,
            selectable: Boolean(q && bucket && unit && form !== "ambiguous" && r.defaultSelectable !== false &&
              !r.sourceIssueHold && !r.sourceQualityHold && !Derive.isBlankQuestion(q)),
          };
        });
        result[i] = { exam, failed: questions ? "" : "source", items };
      }
    }
    await Promise.all(Array.from({ length: Math.min(3, exams.length) }, worker));
    return result.filter(Boolean);
  }

  function stats(items) {
    const buckets = [0, 0, 0, 0, 0];
    let essays = 0, short = 0, forms = 0, points = 0, sum = 0, fallback = 0;
    let units = 0, types = 0, approved = 0;
    for (const q of items) {
      if (q.bucket) buckets[q.bucket - 1]++;
      if (q.form === "essay") essays++;
      if (q.form === "short_answer") short++;
      if (q.form !== "ambiguous") forms++;
      if (q.points) { points++; sum += q.points; if (q.fallback) fallback++; }
      if (q.unit) units++;
      if (q.pt) { types++; if (q.approved) approved++; }
    }
    return { total: items.length, buckets, difficulty: buckets.reduce((a, b) => a + b, 0),
      hard: buckets[3] + buckets[4], essays, short, forms, points, sum, fallback, units, types, approved };
  }

  function distribution(items, field, labelOf) {
    const groups = new Map();
    for (const q of items) {
      const key = q[field];
      if (!key) continue;
      if (!groups.has(key)) groups.set(key, {
        key, label: field === "unit" ? q.label : text(labelOf("pt", key)), years: new Map(), approvedYears: new Set(), count: 0, approved: 0,
      });
      const group = groups.get(key);
      group.count++;
      if (q.approved) { group.approved++; group.approvedYears.add(q.year); }
      if (!group.years.has(q.year)) group.years.set(q.year, []);
      group.years.get(q.year).push({ no: q.no, pending: field === "pt" && !q.approved });
    }
    return [...groups.values()].sort((a, b) => b.count - a.count || a.label.localeCompare(b.label, "ko"));
  }

  // Finder knows the original curriculum; a unified unit can cover multiple revisions.
  // Neither an ambiguous paper nor an empty entry is evidence of a change.
  function curriculumFor(years, finderIndex) {
    const byYear = new Map(), unknown = [];
    for (const { exam } of years) {
      const keys = finderIndex?.get(Core.normalizeFile(exam.file))?.curriculumKeys;
      const revision = keys?.size === 1 ? text([...keys][0]) : "";
      if (/^20\d\d$/.test(revision)) byYear.set(yearOf(exam), revision);
      else unknown.push(yearOf(exam));
    }
    const revisions = [...new Set(byYear.values())].sort();
    const notice = [
      revisions.length > 1 ? revisions.join("·") + " 개정 기출이 섞여 있어 연도별 시험 범위가 다를 수 있습니다." : "",
      unknown.length ? unknown.join("·") + "년은 교육과정을 확인하지 못했습니다." : "",
    ].filter(Boolean).join(" ");
    return { byYear, notice };
  }

  function analyze(sample, readings, labelOf = () => "", finderIndex) {
    const byFile = new Map(readings.map(r => [r.exam.file, r]));
    const years = sample.papers.map(e => byFile.get(e.file)).filter(p => p?.items.length && isOriginal(p.exam));
    if (years[0]?.exam.file !== sample.anchor.file) return null;
    const items = years.flatMap(year => year.items);
    const units = distribution(items, "unit", labelOf);
    const types = distribution(items, "pt", labelOf);
    const threshold = Math.max(2, Math.ceil(years.length / 2));
    const frequent = types.filter(g => g.approvedYears.size >= threshold)
      .sort((a, b) => b.approvedYears.size - a.approvedYears.size || b.approved - a.approved);
    return { sample, years, items, summary: stats(items), units, types, threshold, frequent, curriculum: curriculumFor(years, finderIndex),
      failed: readings.filter(r => r.failed), scope: new Set(years[0].items.map(q => q.unit).filter(Boolean)) };
  }

  const modes = {
    mock: ["예상 시험지", "mock"], frequent: ["빈출 유형 연습", "school"],
    hard: ["고난도 연습", "top"], written: ["서술형 연습", "written"],
  };
  function plan(report, paired, { mode = "mock", count, rounds }, quota = root.Archive2Series?.quota) {
    if (!Object.hasOwn(modes, mode) || !Number.isInteger(count) || count < 1 || count > 50 ||
        !Number.isInteger(rounds) || rounds < 1 || rounds > 8) return null;
    const { sample, years, frequent, scope } = report;
    const focus = new Set(frequent.map(t => t.key));
    const observed = report.items.filter(q => scope.has(q.unit));
    const statsInScope = stats(observed);
    const byUnit = new Map(report.units.map(t => [t.key, t.count]));
    const typeYears = new Map(report.types.map(t => [t.key, t.approvedYears.size]));
    // Caller may only supplement the actual papers with same-school, unambiguous paired sets.
    const extras = paired.filter(p => !p.failed && p.exam.file.startsWith("similar/") &&
      identity(p.exam) === sample.key && years.some(y => yearOf(y.exam) === yearOf(p.exam))).flatMap(p => p.items);
    const candidates = new Map();
    for (const q of [...observed, ...extras]) {
      if (!q.selectable || !scope.has(q.unit) || candidates.has(q.uid)) continue;
      if (mode === "frequent" && (!q.approved || !focus.has(q.pt))) continue;
      if (mode === "hard" && q.bucket < 4) continue;
      if (mode === "written" && q.form !== "essay") continue;
      candidates.set(q.uid, q);
    }
    if (!candidates.size) return null;
    const weights = {}, writtenUids = [];
    for (const q of candidates.values()) {
      const evidence = q.approved ? typeYears.get(q.pt) || 0 : 0;
      weights[q.uid] = 1 + 2 * byUnit.get(q.unit) / observed.length + 2 * evidence / years.length;
      if (q.form === "essay") writtenUids.push(q.uid);
    }
    const label = mode === "mock" && years.length === 1 ? "기준 시험 연습" : modes[mode][0];
    const yearsText = years.map(y => y.exam.year).join("·");
    const units = report.units.filter(t => scope.has(t.key));
    // Only fix per-unit targets if they cannot create a shortage or force repeats. For
    // small pools retain UID weights and the same scope, never import an adjacent unit.
    let rows;
    if (mode === "mock" && units.length > 1 && quota && candidates.size >= count * rounds) {
      const counts = quota(units.map(g => g.count), count);
      const members = new Map(units.map(g => [g.key, []]));
      for (const q of candidates.values()) members.get(q.unit).push(q.uid);
      if (counts.every((n, i) => n > 0 && members.get(units[i].key).length >= n * rounds)) {
        rows = units.map((g, i) => ({
          id: "school:" + g.key, label: g.label, count: counts[i],
          difficultyBuckets: [1, 2, 3, 4, 5], scopeQuestionUids: members.get(g.key),
        }));
      }
    }
    const note = yearsText + "년 기출 기준 · " + (extras.length ? "기출과 연결 유사" : "기출") +
      " · " + (rows ? rows.map(row => row.label + " " + row.count + "문항").join("·")
        : units.map(t => t.label).join("·") + (mode === "mock" ? " 비중 참고" : "")) + " · 연습용이며 실제 출제 예측이 아닙니다." +
      (report.curriculum.notice ? " " + report.curriculum.notice : "");
    return { source: "school", subject: subjectOf(sample.anchor), title: sample.title + " " + label, filters: { grade: sample.anchor.grade },
      purpose: modes[mode][1], count, rounds, uids: [...candidates.keys()], weights, writtenUids, formCheckComplete: true,
      difficulties: mode === "hard" ? [4, 5] : [1, 2, 3, 4, 5], note,
      ...(mode === "mock" ? { rows, bucketWeights: statsInScope.buckets,
        ...(statsInScope.forms ? { writtenRatio: statsInScope.essays / statsInScope.forms } : {}) } : {}) };
  }

  function reportHtml(report, api) {
    const { esc, button, examIndexOf } = api;
    const { summary: s, sample, years, units, types, frequent } = report;
    const fraction = (num, den) => den ? num + "/" + den : "자료 없음";
    const yearRow = ({ exam, items }) => {
      const a = stats(items);
      const revision = report.curriculum.byYear.get(yearOf(exam));
      const score = a.points === a.total ? (a.sum / 100) + "점" + (a.sum === 10000 ? "" : " · 합계 확인 필요")
        : "배점 " + fraction(a.points, a.total) + " 확인";
      const open = button("source-output-direct", exam.year + "년 기출", 'type="button" data-mode="exam" data-exam="' + examIndexOf(exam) + '"');
      return `<li><div>${open}<strong>${a.total}문항</strong></div>
        <span>${revision ? revision + " 개정" : "교육과정 미확인"}</span>
        <span>서술형 ${fraction(a.essays, a.forms)} · 난이도 4·5 ${fraction(a.hard, a.difficulty)}</span>
        <span>유형 승인 ${fraction(a.approved, a.total)} · 단원 ${fraction(a.units, a.total)}</span>
        <span>${score}${a.fallback ? " (기록값 " + a.fallback + "개 포함)" : ""}</span></li>`;
    };
    const group = (g, typed) => {
      const evidence = [...g.years].map(([year, list]) =>
        `<p>${year}년 · ${list.length}문항 · ${list.map(item => item.no + "번" + (item.pending ? "(검토 중)" : "")).join(", ")}</p>`).join("");
      return `<details class="trend-row"><summary><span>${esc(g.label || "이름 미등록 유형")}</span>
        <b>${g.count}문항</b></summary><div>${typed ? `승인 ${g.approved}문항 · 검토 중 ${g.count - g.approved}문항` : ""}${evidence}</div></details>`;
    };
    const issue = report.failed.map(r => r.exam.year + (r.failed === "identity"
      ? "년은 문항 수 또는 식별 정보가 맞지 않아 제외했습니다." : "년은 원본을 확인하지 못해 형식·배점·연습 후보에서 제외했습니다.")).join(" ");
    return `<div class="trend-summary">
        <strong>기출 ${years.length}개년 · ${s.total}문항</strong>
        <span>서술형 ${fraction(s.essays, s.forms)} · 난이도 4·5 ${fraction(s.hard, s.difficulty)}</span>
      </div>
      <p>등록 학교명·학년·표준 과목·학기·시험이 같은 기출입니다. 다른 학교명이나 약칭, 유사문제는 합산하지 않습니다.</p>
      ${years.length === 1 ? '<p class="trend-warning">비교할 다른 연도가 없습니다. 한 해의 구성만 보여 드립니다.</p>' : ""}
      ${years.length === 2 ? '<p class="trend-warning">기출이 2개년뿐이라 한 해의 구성에 따라 비율이 크게 달라질 수 있습니다.</p>' : ""}
      ${report.curriculum.notice ? '<p class="trend-warning" data-trend-curriculum>' + esc(report.curriculum.notice) + '</p>' : ""}
      ${sample.ambiguous.length ? '<p class="trend-warning">' + sample.ambiguous.join("·") + '년은 같은 조건의 원본이 여럿입니다. 직접 고른 시험 외에 중복된 해는 제외했습니다.</p>' : ""}
      ${issue ? '<p class="trend-warning">' + esc(issue) + ' <button type="button" data-trend-retry>다시 확인</button></p>' : ""}
      <h3>여러 해에 나온 유형</h3>
      ${frequent.length ? `<ul class="trend-frequent">${frequent.map(g => `<li><span>${esc(g.label || "이름 미등록 유형")}</span>
        <b>${g.approvedYears.size}/${years.length}개년 · ${g.approved}문항</b></li>`).join("")}</ul>`
        : '<p class="trend-warning">빈출로 볼 수 있는 승인 자료가 부족합니다.</p>'}
      <p>서로 다른 ${report.threshold}개년 이상 확인된 승인 유형만 집계합니다. 승인 ${s.approved} · 검토 중 ${s.types - s.approved} · 미분류 ${s.total - s.types}문항</p>
      <div data-trend-practice></div>
      <h3>연도별 기출과 근거</h3>
      <ul class="trend-years">${years.map(yearRow).join("")}</ul>
      <p>서술형은 단답형(${s.short}문항)과 구분합니다. 형식 확인 ${fraction(s.forms, s.total)}, 배점 확인 ${fraction(s.points, s.total)}문항. 분모는 해당 항목을 확인한 문항 수입니다.</p>
      <h3>난이도 분포 · ${fraction(s.difficulty, s.total)}문항 확인</h3>
      <div class="trend-buckets">${s.buckets.map((n, i) => `<div><span>${i + 1}단계</span><b>${n}</b></div>`).join("")}</div>
      <h3>단원 분포 · ${fraction(s.units, s.total)}문항 확인</h3>
      <p>단원과 유형을 펼쳐 연도별 원본의 문항 순서를 볼 수 있습니다.</p>
      ${units.map(g => group(g, false)).join("")}
      <details class="trend-more"><summary>전체 유형 분포 · ${fraction(s.types, s.total)}문항 분류</summary>
        ${types.map(g => group(g, true)).join("")}</details>`;
  }

  function practiceHtml(report, paired, opts) {
    const api = root.Archive2Workspace.api;
    const names = report.units.filter(g => report.scope.has(g.key)).map(g => g.label);
    const single = report.years.length === 1;
    const failed = paired.filter(p => p.failed).length;
    return `<section class="trend-practice" aria-label="연습지 만들기">
        <h3>연습지 만들기</h3>
        <p>${report.sample.anchor.year}년 범위 · ${api.esc(names.join(" · ") || "확인된 단원 없음")}</p>
        <p>해당 학교 기출에서 확인한 단원과 유형, 난이도와 서술형 비중을 참고합니다. 실제 출제를 예측한 결과는 아닙니다.</p>
        ${paired.length ? `<label class="trend-similar"><input type="checkbox" data-trend-similar${opts.similar ? " checked" : ""}>연결된 유사문제도 연습에 사용 (${paired.length - failed}세트)</label>` : ""}
        ${failed ? `<p class="trend-warning">유사 ${failed}세트는 확인하지 못해 제외했습니다. <button type="button" data-trend-retry>다시 확인</button></p>` : ""}
        <div class="trend-fields">
          <label>회당 문항 수<input type="number" min="1" max="50" step="1" inputmode="numeric" data-trend-count value="${opts.count}" required></label>
          <label>회차 수<input type="number" min="1" max="8" step="1" inputmode="numeric" data-trend-rounds value="${opts.rounds}" required></label>
        </div>
        <div class="trend-actions">${Object.entries(modes).map(([key, entry]) =>
          `<button type="button" data-trend-start="${key}"${key === "mock" ? ' class="primary"' : ""}>${key === "mock" && single ? "기준 시험 연습" : entry[0]}<span></span></button>`).join("")}</div>
        <p>후보가 부족하면 범위를 넓히지 않습니다. 고난도는 4·5단계, 서술형은 풀이를 쓰는 문항입니다.</p>
        <p data-trend-notice role="status" aria-live="polite"></p>
      </section>`;
  }

  async function open(file) {
    const api = root.Archive2Workspace.api;
    const { state, $, esc, showDialog } = api;
    if (!api.teacherSessionOk()) {
      showDialog("출제 경향", '<p>선생님 계정으로 로그인한 다음 다시 열어 주세요.</p><a href="../apmath/" target="_blank" rel="noopener">선생님 로그인</a>');
      return;
    }
    const anchor = api.catalogExams().find(e => e.file === file);
    const account = api.session()?.id;
    const initial = sampleFor(anchor, api.catalogExams());
    if (!initial) {
      showDialog("출제 경향", "<p>학교·학년·과목·학기·시험 또는 기출 여부가 불분명해 비교하지 않았습니다.</p>");
      return;
    }
    const opts = { limit: 5, count: Math.min(50, Number(anchor.qCount) || 20), rounds: 5, similar: true };
    showDialog("출제 경향", `<section data-school-trend>
      <div class="trend-condition"><strong>${esc(initial.title)}</strong>
        <label>${anchor.year}년까지 <select data-trend-limit>
          <option value="3">최근 3개년</option><option value="5" selected>최근 5개년</option><option value="all">전체 연도</option>
        </select></label></div><div data-trend-report role="region" aria-label="기출 분석"></div></section>`);
    const dialog = $("modal"), panel = dialog.querySelector("[data-school-trend]");
    const body = panel.querySelector("[data-trend-report]");
    const limit = panel.querySelector("[data-trend-limit]");
    let report, paired = [], busy = false, serial = 0, version;
    const visible = () => dialog.open && panel.isConnected && state.view === "find";
    const dismiss = () => { if (panel.isConnected && dialog.open) dialog.close(); };
    root.addEventListener("popstate", dismiss);
    dialog.addEventListener("close", () => {
      root.removeEventListener("popstate", dismiss);
      if (panel.isConnected && !dialog.open) panel.remove();
    }, { once: true });

    const refresh = () => {
      if (!report || !visible()) return;
      const extras = opts.similar ? paired : [];
      for (const button of panel.querySelectorAll("[data-trend-start]")) {
        const pick = plan(report, extras, { ...opts, mode: button.dataset.trendStart, count: 1, rounds: 1 });
        const n = pick?.uids.length || 0;
        button.disabled = busy || !n;
        button.querySelector("span").textContent = n ? "후보 " + n + "개" + (n < opts.count ? " · 부족" : n < opts.count * opts.rounds ? " · 회차 간 반복" : "") : "후보 없음";
      }
      for (const input of panel.querySelectorAll("input,select,[data-trend-retry]")) input.disabled = busy;
    };
    const loading = text => '<p role="status" aria-live="polite">' + esc(text) + "</p>";
    async function load() {
      const request = ++serial;
      const active = () => request === serial && visible();
      report = null;
      paired = [];
      body.innerHTML = loading("비교할 기출을 확인하고 있습니다.");
      try {
        const sample = sampleFor(anchor, api.catalogExams(), opts.limit);
        if (!sample) throw new Error();
        const linked = pairedFor(sample, api.similarPairs());
        const need = { exams: [...sample.papers, ...linked].map(e => e.file) };
        await api.ensureCatalogForButton(need);
        if (!active()) return;
        await api.ensureShards(need);
        if (!active()) return;
        const catalog = state.catalog;
        version = catalog.indexVersion;
        const current = api.catalogExams().find(e => e.file === file);
        if (identity(current) !== sample.key || Number(current.qCount) !== Number(anchor.qCount)) throw new Error();
        const originals = await readPapers(sample.papers, catalog, { active });
        if (!active()) return;
        report = analyze(sample, originals, api.metaFacetLabel, state.finderIndex);
        if (!report) throw new Error();
        body.innerHTML = reportHtml(report, api);
        const practice = body.querySelector("[data-trend-practice]");
        practice.innerHTML = loading("연습 문항의 출처와 형식을 확인하고 있습니다.");
        const validPairs = linked.filter(other => report.years.some(y => y.exam.year === other.year));
        paired = await readPapers(validPairs, catalog, { active });
        if (!active()) return;
        practice.innerHTML = practiceHtml(report, paired, opts);
        refresh();
      } catch {
        if (active()) body.innerHTML = '<p class="trend-warning" role="alert">기준 시험의 문항 정보나 연결 상태를 확인하지 못했습니다.</p><button type="button" data-trend-retry>다시 확인</button>';
      }
    }

    panel.addEventListener("input", event => {
      const input = event.target;
      if (input.matches("[data-trend-count]")) opts.count = input.valueAsNumber;
      if (input.matches("[data-trend-rounds]")) opts.rounds = input.valueAsNumber;
      if (input.matches("[data-trend-similar]")) opts.similar = input.checked;
      refresh();
    });
    limit.addEventListener("change", () => {
      opts.limit = limit.value === "all" ? Infinity : Number(limit.value);
      void load();
    });
    panel.addEventListener("click", async event => {
      const target = event.target.closest("button");
      if (!target || busy || !visible()) return;
      if (target.hasAttribute("data-trend-retry")) { void load(); return; }
      const mode = target.dataset.trendStart;
      if (!mode || !report) return;
      const status = panel.querySelector("[data-trend-notice]");
      if (api.session()?.id !== account || !api.teacherSessionOk() || state.busy || state.saveBusy || state.saveResultState === "RESULT_UNKNOWN" ||
          version !== state.catalog?.indexVersion) {
        status.textContent = "로그인과 저장 상태를 확인한 뒤 출제 경향을 다시 열어 주세요.";
        return;
      }
      const invalid = panel.querySelector("input:invalid");
      if (invalid) { invalid.reportValidity(); return; }
      const selection = plan(report, opts.similar ? paired : [], { ...opts, mode });
      if (!selection) { status.textContent = "현재 범위에서 사용할 수 있는 문항이 없습니다."; return; }
      busy = true;
      refresh();
      status.textContent = "같은 범위로 문제지를 만들고 있습니다.";
      try {
        const result = await api.startWorksheetSeries({ ...selection, isCurrent: () => visible() && api.teacherSessionOk() });
        if (result?.ok) { dismiss(); return; }
        status.textContent = result?.error || "문제지를 만들지 못했습니다. 조건을 확인해 주세요.";
      } catch {
        status.textContent = "문제지를 만들지 못했습니다. 조건을 유지했으니 다시 시도해 주세요.";
      } finally {
        busy = false;
        refresh();
      }
    });
    await load();
  }

  return { sampleFor, pairedFor, readPapers, stats, analyze, plan, open };
});
