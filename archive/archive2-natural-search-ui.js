// A fold in the existing Finder, not another search page. The exam list still paints without question shards.
(function () {
  "use strict";
  const N = window.Archive2NaturalSearch, W = window.Archive2Workspace;
  if (!N || !W) return;
  const api = W.api, C = window.Archive2Core, U = window.Archive2UnifiedUnits;
  const el = selector => document.querySelector(selector);
  const esc = value => api.esc(String(value ?? ""));
  const example = "중2 닮음에서 보조선을 그어야 하는 난이도 4 문제 10개";
  const labelOf = id => Object.keys(N.subjects).find(label => N.subjects[label] === id);
  const term = { mid: "중간", final: "기말" };
  const pause = () => new Promise(resolve => requestAnimationFrame(() => setTimeout(resolve, 0)));
  // A tab-local history. Never store student text, question bodies, prompts or an authority decision in Storage.
  let owner = null, ui = null, sequence = 0;
  function owned() {
    const session = api.session();
    const next = JSON.stringify([session?.id || session?.user?.id, session?.role, api.teacherSessionOk()]);
    if (owner !== next) {
      owner = next;
      ui = { open: false, text: "", recent: [], pending: "", filters: null, error: "", result: null, prior: null, snapshots: new Map() };
      sequence++;
    }
    return ui;
  }
  function scopeKey() {
    const { find, sources } = api.state;
    return JSON.stringify([Object.keys(find).sort().filter(k => find[k]).map(k => [k, String(find[k])]), sources]);
  }
  function historyItem(filters) {
    const { sources, find, page } = api.state;
    const name = sources.length ? api.finderFileLabel(sources[0]) + (sources.length > 1 ? " 외 " + (sources.length - 1) + "개" : "") :
      api.findSummaryText(find, ui.count);
    return { filters, key: scopeKey(), sources: sources.slice(), find: { ...find }, page, name };
  }
  function reuse(item, remember) {
    const s = api.state;
    if (item.key !== scopeKey()) {
      if (s.receipts.length || s.sealed) return stop("이미 출제한 문제지는 그대로 두었습니다. 새 작업에서 다시 찾아 주세요.");
      const available = new Set(api.catalogExams().map(exam => exam.file));
      if (item.sources.some(file => !available.has(file))) return stop("이전 범위의 시험을 모두 찾을 수 없어 조건을 바꾸지 않았습니다.");
      saveReturnPoint();
      s.sources = item.sources.slice();
      s.find = { ...item.find };
      s.page = item.page;
      api.urlState();
      api.render();
      if (item.key !== scopeKey()) return stop("이전 범위를 그대로 복원하지 못했습니다. 조건을 다시 확인해 주세요.");
    }
    ui.text = N.editableQuery(item.filters);
    return search(item.filters, [], remember);
  }
  function describe(f) {
    return [f.school, f.grade, labelOf(f.subject), f.year && f.year + "년", f.semester && f.semester + "학기", term[f.examType],
      N.materials[f.material], f.topic, N.methods[f.method], N.formats[f.format], f.difficulty && "난이도 " + f.difficulty, f.count + "문항"].filter(Boolean).join(" · ");
  }
  function button(op, text, attrs = "") {
    return '<button type="button" data-ns-op="' + op + '" ' + attrs + ">" + esc(text) + "</button>";
  }
  function choices(k, values, empty) {
    const list = Object.entries(values);
    return '<label>' + N.labels[k] + '<select data-ns-field="' + k + '">' +
      [["", empty], ...list].map(([value, label]) =>
        '<option value="' + esc(value) + '"' + (String(ui.filters[k]) === value ? " selected" : "") + '>' + esc(label) + "</option>"
      ).join("") + "</select></label>";
  }
  function input(k, attrs) {
    return '<label>' + N.labels[k] + '<input data-ns-field="' + k + '" ' + attrs + ' value="' + esc(ui.filters[k]) + '"></label>';
  }
  const pairs = list => Object.fromEntries(list.map(value => [value, value]));
  function editor() {
    const f = ui.filters;
    if (!f) return "";
    const controls = [
      choices("grade", pairs(N.grades), "범위 기준"),
      choices("subject", Object.fromEntries(Object.entries(N.subjects).map(([k, v]) => [v, k])), "전체"),
      input("topic", 'type="text" maxlength="100" placeholder="전체"'),
      choices("method", N.methods, "제한 없음"),
      choices("difficulty", pairs([1, 2, 3, 4, 5]), "전체"),
      input("count", 'type="number" min="1" max="' + N.MAX_COUNT + '" inputmode="numeric"'),
      choices("format", N.formats, "전체"),
      f.material && choices("material", N.materials, "전체"),
      f.school && input("school", 'type="text" maxlength="40"'),
      f.year && input("year", 'type="number" min="2000" max="2099"'),
      f.semester && choices("semester", pairs([1, 2]), "전체"),
      f.examType && choices("examType", term, "전체"),
    ].filter(Boolean).join("");
    return '<form data-ns-form="edit" class="ns-fields" aria-label="해석한 조건 수정">' + controls +
      '<button type="submit">수정 조건으로 찾기</button></form>';
  }
  function results() {
    const r = ui.result;
    if (!r) return "";
    const { filters: f, rows, checks } = r;
    const n = rows.length, missing = Math.max(0, f.count - n);
    const notes = [];
    if (f.method === "required") notes.push("보조선을 꼭 써야 하는지는 단원 정보로 알 수 없습니다. 발문에서 직접 그리도록 한 문항만 셌습니다.");
    if (f.method === "auxiliary") notes.push("해설에 보조선 작도가 명시된 문항입니다. 유일한 풀이임을 뜻하지 않습니다.");
    if (!checks && f.topic) notes.push("‘" + f.topic + "’은 지원하지 않는 표현이거나 이 범위에 일치하는 단원·개념·유형 기록이 없습니다.");
    if (checks && !n && (f.method || f.format)) notes.push("기본 조건 " + checks + "문항에서 요청한 풀이·형식 근거를 찾지 못했습니다.");
    if (missing) notes.push(missing + "문항 부족합니다. 다른 단원이나 난이도에서 채우지 않습니다.");
    if (n > 20000) notes.push("문제지로 보낼 수 있는 후보는 2만 문항까지입니다. 조건을 더 좁혀 주세요.");
    const alternatives = [
      f.method === "required" && button("auxiliary", "해설에 보조선을 쓴 문제 찾기"),
      missing && f.method && button("no-method", "풀이 조건 빼고 찾기"),
      missing && f.difficulty && button("no-level", "난이도 전체로 찾기"),
    ].filter(Boolean).join("");
    const sample = rows.slice(0, ui.limit).map(({ record: q, evidence, sourceEvidence }) => {
      const where = [q.year, q.school, q.sourceQuestionNo + "번", Number.isInteger(q.difficultyBucket) ? "난이도 " + q.difficultyBucket : "난이도 미기록"].filter(Boolean);
      return '<li data-ns-uid="' + esc(q.questionUid) + '"><strong>' + esc(where.join(" · ")) + "</strong><span>" +
        esc([evidence, sourceEvidence].filter(Boolean).join(" · ")) + "</span></li>";
    }).join("");
    const more = n > ui.limit ? button("more", "다음 문항 더 보기") : "";
    const go = n && n <= 20000 ? button("compose", Math.min(f.count, n) + "문항으로 문제지 만들기", 'class="primary"') : "";
    return '<div class="ns-result" data-ns-result="' + n + '"><div class="ns-row"><strong data-ns-summary tabindex="-1">' + esc(r.scope.grade) + " · " +
      n.toLocaleString("ko") + "문항 일치 / 요청 " + f.count + "문항</strong>" + go + "</div>" +
      (notes.length ? '<p class="ns-warning">' + notes.map(esc).join("<br>") + "</p>" : "") +
      (alternatives ? '<div class="ns-row">' + alternatives + "</div>" : "") +
      (sample ? '<ul class="ns-list">' + sample + "</ul>" + more : "") + "</div>";
  }

  function render(count) {
    const m = owned(), s = api.state;
    m.count = count;
    // A late exam list can redraw Finder while the teacher is already typing.
    const input = document.activeElement;
    if (m.focusOnOpen || (input?.id === "ns-query" && !m.pending && !m.error && !m.result)) {
      const caret = input?.id === "ns-query" ? [input.selectionStart, input.selectionEnd] : null;
      m.focusOnOpen = false;
      requestAnimationFrame(() => {
        if (m !== ui || !m.open || m.pending || s.view !== "find" || document.activeElement !== document.body) return;
        const next = el("#ns-query");
        next?.focus({ preventScroll: !!caret });
        if (caret) next?.setSelectionRange(...caret);
      });
    }
    const key = scopeKey();
    if ((m.result && m.result.key !== key) || (m.pending && m.loadingKey !== key)) {
      sequence++; m.result = null; m.pending = ""; m.error = "검색 범위가 바뀌었습니다. 조건을 확인하고 다시 찾아 주세요.";
    }
    const scope = s.sources.length ? "선택한 시험 " + s.sources.length + "개 안에서" : "현재 목록 " + count.toLocaleString("ko") + "개 안에서";
    const names = s.sources.length ? '<p class="ns-names">' + esc(s.sources.slice(0, 3).map(api.finderFileLabel).join(" · ")) +
      (s.sources.length > 3 ? " 외 " + (s.sources.length - 3) + "개" : "") + "</p>" : "";
    const recent = m.recent.map((item, i) => button("recent", item.name + " · " + describe(item.filters), 'data-ns-index="' + i + '"')).join("");
    const undo = m.prior ? button("undo", "조건 되돌리기") : "";
    return '<details class="ns-search" data-ns' + (m.open ? " open" : "") + '><summary>문장으로 문항 찾기 <span>' + esc(scope) + "</span></summary>" +
      '<div class="ns-body">' + names +
      '<form data-ns-form="parse" class="ns-query"><label class="visually-hidden" for="ns-query">찾을 문항 조건</label>' +
      '<input id="ns-query" type="search" autocomplete="off" enterkeyhint="search" maxlength="160" value="' + esc(m.text) +
      '" placeholder="중2 닮음 난이도 4 문제 10개"><button type="submit" class="primary">문항 찾기</button></form>' +
      '<div class="ns-row">' + button("example", "예시: " + example) + undo +
      (recent ? '<details class="ns-recent"><summary>최근 조건 재사용</summary><div class="ns-row">' + recent + "</div></details>" : "") + "</div>" +
      editor() + '<div role="status" aria-live="polite" tabindex="-1" data-ns-status>' +
      (m.pending ? '<p class="ns-wait">' + esc(m.pending) + " " + (m.handoff ? "" : button("stop", "중단")) + "</p>" : "") +
      (m.error ? '<p class="ns-warning">' + esc(m.error) + "</p>" : "") + "</div>" + results() + "</div></details>";
  }
  function refresh(feedback = false) {
    if (api.state.view !== "find") return;
    const host = el("[data-ns]");
    if (!host) return;
    // Replacing the panel alone leaves keyboard users on <body>. Bring the next action
    // above the mobile tab bar, without pulling focus from a different part of Finder.
    const active = document.activeElement;
    const follow = feedback && (active === document.body || host.contains(active));
    host.outerHTML = render(ui.count);
    if (!follow || !ui.open) return;
    const target = el("[data-ns-summary], [data-ns-status]:not(:empty)");
    target?.focus({ preventScroll: true });
    target?.scrollIntoView({ block: "nearest" });
  }
  function locked() {
    const s = api.state;
    return s.view !== "find" || s.saveBusy || s.busy || s.saveResultState === "RESULT_UNKNOWN" || ui.handoff;
  }
  function active(id, key) {
    owned();
    return id === sequence && api.state.view === "find" && key === scopeKey();
  }
  function stop(message) {
    sequence++;
    ui.pending = ""; ui.error = message; ui.result = null;
    refresh(true);
  }
  function currentScope(filters) {
    const s = api.state;
    return N.scopeOf(filters, s.find, s.sources, s.sources.length ? api.catalogExams() : api.findExams());
  }
  async function search(filters, errors = [], remember = true) {
    if (locked()) return;
    const m = owned(), id = ++sequence, key = scopeKey();
    if (remember && m.last && (key !== m.last.key || JSON.stringify(filters) !== JSON.stringify(m.last.filters))) m.prior = m.last;
    m.open = true;
    m.filters = { ...filters };
    m.result = null; m.error = ""; m.pending = ""; m.limit = 5; m.loadingKey = key;
    const issues = [...new Set([...errors, ...N.validate(filters)])];
    if (issues.length) return stop(issues.join(" "));
    m.pending = "검색 조건을 확인하고 있습니다.";
    refresh(true);
    try {
      await pause();
      if (!active(id, key)) return;
      const { state: s } = api;
      const initial = currentScope(filters);
      const need = { grades: s.sources.length ? [] : [initial.grade], exams: s.sources.slice() };
      m.pending = initial.grade + " 자료를 준비하고 있습니다.";
      refresh();
      await api.ensureCatalogForButton(need);
      if (!active(id, key)) return;
      await api.ensureShards(need);
      if (!active(id, key)) return;
      if (s.catalog.complete === false && api.shardMissing(need)) throw new Error("범위 안의 자료가 아직 준비되지 않았습니다. 다시 찾아 주세요.");
      if (s.light && !s.finderTable && !s.sources.length) throw new Error("시험 목록을 준비 중입니다. 잠시 뒤 다시 찾아 주세요.");
      const scope = currentScope(filters);
      if (scope.grade !== initial.grade) throw new Error("자료의 학년이 바뀌었습니다. 다시 찾아 주세요.");
      const grade = scope.grade;
      if (filters.topic && grade.startsWith("고")) await window.Archive2UnitTree.loadGroups();
      if (!active(id, key)) return;
      const index = api.unifiedIndex(grade);
      if (s.sources.length) {
        const missing = new Set(s.sources);
        for (const entry of index.views[grade]) {
          if (missing.has(entry.record.sourceFile) && api.workspaceEligibility(entry.record).ok) missing.delete(entry.record.sourceFile);
          if (!missing.size) break;
        }
        if (missing.size) throw new Error("선택한 시험 일부를 해당 학년에서 확인할 수 없습니다. 시험을 다시 확인해 주세요.");
      }
      const tree = filters.topic ? api.composeTree(index, grade) : null;
      const rawRows = U.candidates(index, { grade, semanticSubject: scope.subject, originalCurriculum: s.find.curriculumKey });
      const context = {
        eligible: r => s.byUid.get(r.questionUid) === r && api.workspaceEligibility(r).ok && C.difficultyEligible(r),
        material: r => window.Archive2Output.materialKind({ file: r.sourceFile, contentType: r.contentType }),
        child: e => tree?.tree?.childName(e.unitKey, tree.childOf.get(e.uid)) || "",
        facets: r => {
          const v = C.metaFacetsOf(r);
          return v ? [v.l3, api.metaFacetLabel("pt", v.pt), api.metaFacetLabel("tpl", v.tpl)] : [];
        },
      };
      let rows = N.matchRows(rawRows, scope, filters, context);
      const checks = rows.length;
      if (checks && (filters.method || filters.format)) {
        if (!api.teacherSessionOk()) throw new Error("발문·해설과 문항 형식은 선생님 계정으로 로그인한 뒤 확인할 수 있습니다.");
        const fileCount = new Set(rows.map(row => row.record.sourceFile)).size;
        if (fileCount > 64 || checks > 600) throw new Error("원본 확인 대상이 " + fileCount + "개 시험지, " + checks + "문항입니다. 단원·연도·학교로 더 좁혀 주세요. 일부만 검색하지 않았습니다.");
        m.pending = checks + "문항의 원본과 풀이 근거를 확인하고 있습니다.";
        refresh();
        await pause();
        if (!active(id, key)) return;
        const questions = await window.Archive2Source.restore(rows.map(item => item.record), s.catalog, { requireSourceHash: true, concurrency: 4 });
        if (!active(id, key)) return;
        rows = rows.filter((item, i) => {
          item.sourceEvidence = N.sourceMatch(questions[i], filters, window.ArchiveExamGrading.normalizeQuestionFormat);
          return !!item.sourceEvidence;
        });
      }
      rows.sort((a, b) => C.compareNewest(a.record, b.record) || a.record.sourceOrdinal - b.record.sourceOrdinal);
      m.result = { rows, key, filters: { ...filters }, scope, checks };
      m.pending = "";
      m.last = historyItem({ ...filters, grade });
      if (rows.length) {
        const used = m.last;
        m.recent = [used, ...m.recent.filter(item => item.key !== used.key || describe(item.filters) !== describe(used.filters))].slice(0, 5);
      }
    } catch (error) {
      if (!active(id, key)) return;
      m.pending = "";
      m.error = error.code ? "자료나 원본 검증을 끝내지 못했습니다. 범위를 유지했습니다. 다시 찾아 주세요." :
        (error.message || "문항을 찾지 못했습니다. 조건을 확인하고 다시 찾아 주세요.");
    } finally {
      if (sequence === id) { m.pending = ""; refresh(true); }
    }
  }
  function saveReturnPoint() {
    const m = owned();
    const id = crypto.randomUUID();
    m.snapshots.set(id, { sources: api.state.sources.slice(), text: m.text, filters: m.filters, result: m.result });
    if (m.snapshots.size > 3) m.snapshots.delete(m.snapshots.keys().next().value);
    history.replaceState({ ...(history.state || {}), archiveNaturalKey: id }, "", location.href);
  }
  function restoreFinder() {
    const m = owned();
    const snap = m.snapshots.get(history.state?.archiveNaturalKey);
    if (api.state.view !== "find" || !snap) return;
    api.state.sources = snap.sources.slice();
    m.open = true;
    m.text = snap.text;
    m.filters = snap.filters && { ...snap.filters };
    m.result = snap.result;
    m.error = ""; m.pending = ""; m.handoff = false;
  }
  async function compose() {
    const m = owned(), r = m.result;
    if (locked() || !r || !r.rows.length || m.pending) return;
    if (!api.teacherSessionOk()) { m.error = "선생님 계정으로 로그인한 뒤 문제지를 만들 수 있습니다."; refresh(); return; }
    if (typeof api.startWorksheetSeries !== "function") { m.error = "문제지 제작 기능을 준비하지 못했습니다. 새로고침해 주세요."; refresh(); return; }
    const { state: s } = api;
    if (scopeKey() !== r.key || r.rows.some(({ record }) => s.byUid.get(record.questionUid) !== record || !api.workspaceEligibility(record).ok))
      return stop("범위 또는 문항 자료가 바뀌었습니다. 같은 조건으로 다시 찾아 주세요.");
    const id = ++sequence;
    m.handoff = true; m.pending = "검색 범위를 유지한 채 문제지를 만들고 있습니다."; m.loadingKey = r.key;
    m.error = ""; refresh();
    try {
      await pause();
      if (!active(id, r.key)) return;
      saveReturnPoint();
      const outcome = await api.startWorksheetSeries(N.toSeries(r.rows, r.filters, r.scope));
      if (!outcome?.ok) m.error = outcome?.error || "문제지를 만들지 못했습니다. 조건을 유지했습니다.";
    } catch {
      m.error = "문제지를 만들지 못했습니다. 검색 결과에서 다시 시도해 주세요.";
    } finally {
      m.handoff = false; m.pending = "";
      if (m === ui) refresh();
    }
  }

  function sentence(raw) {
    const parsed = N.parse(raw, api.catalogExams().map(e => e.school));
    ui.text = raw;
    return search(parsed.filters, parsed.errors);
  }
  function readFields() {
    const f = { ...ui.filters };
    for (const field of document.querySelectorAll("[data-ns-field]")) {
      const k = field.dataset.nsField;
      f[k] = field.value.trim();
      if (["count", "difficulty", "year"].includes(k) && f[k] !== "") f[k] = Number(f[k]);
    }
    return f;
  }
  document.addEventListener("toggle", event => {
    if (event.target.matches?.("[data-ns]") && event.target.isConnected) owned().open = event.target.open;
  }, true);
  document.addEventListener("submit", event => {
    const form = event.target.dataset?.nsForm;
    if (!form) return;
    event.preventDefault();
    owned();
    if (locked()) return;
    if (form === "parse") sentence(el("#ns-query").value);
    else { const f = readFields(); ui.text = N.editableQuery(f); search(f); }
  });
  document.addEventListener("input", event => {
    const t = event.target;
    if (t.id !== "ns-query" && !t.dataset?.nsField) return;
    const m = owned();
    if (locked()) return;
    sequence++; m.result = null; m.pending = ""; m.error = "";
    if (t.id === "ns-query") {
      m.text = t.value;
      m.filters = null;
      el(".ns-fields")?.remove();
    } else m.filters = readFields();
    el(".ns-result")?.remove();
    const status = el("[data-ns-status]");
    if (status) status.textContent = "";
  });
  document.addEventListener("click", event => {
    const b = event.target.closest?.("[data-ns-op]");
    if (!b) return;
    const m = owned();
    const op = b.dataset.nsOp;
    if (op === "open" && api.state.view === "home" && !api.state.busy && !api.state.saveBusy) {
      // The existing data-view handler owns navigation, including its current Finder scope.
      // A sentence typed in the home input stays in this tab and out of the URL.
      const text = el("#archive-home-query")?.value.trim();
      if (text) {
        m.text = text;
        m.filters = m.result = null;
        m.error = "";
      }
      m.open = m.focusOnOpen = true;
      return;
    }
    if (locked()) return;
    if (op === "restore-files") {
      const s = api.state;
      if (!m.cleared || s.sources.length || (s.selected.length && !s.worksheetSeries) || s.receipts.length || s.sealed || m.cleared.find !== JSON.stringify(s.find)) return;
      s.sources = m.cleared.sources.slice();
      m.cleared = null;
      api.render();
      return;
    }
    if (op === "example") return sentence(example);
    if (op === "stop") return stop("검색을 중단했습니다. 조건을 바꿔 다시 찾아 주세요.");
    if (op === "more") { m.limit += 20; refresh(); return; }
    if (op === "compose") return compose();
    if (op === "recent" || op === "undo") {
      const prev = op === "undo" ? m.prior : m.recent[Number(b.dataset.nsIndex)];
      if (!prev) return;
      if (op === "undo") m.prior = null;
      return reuse(prev, op !== "undo");
    }
    if (op === "auxiliary" || op === "no-method" || op === "no-level") {
      const filters = { ...m.filters };
      if (op === "no-level") filters.difficulty = "";
      else filters.method = op === "auxiliary" ? "auxiliary" : "";
      m.text = N.editableQuery(filters);
      return search(filters);
    }
  });
  window.addEventListener("storage", event => {
    if (event.key === "APMATH_SESSION" || event.key === null) { owned(); refresh(); }
  });

  function beforeSourcesClear() {
    const m = owned(), s = api.state;
    m.cleared = (!s.selected.length || s.worksheetSeries) && !s.receipts.length && !s.sealed && s.sources.length ?
      { sources: s.sources.slice(), find: JSON.stringify(s.find) } : null;
  }
  function undoMarkup() {
    const m = owned(), s = api.state;
    if (s.sources.length || m.cleared?.find !== JSON.stringify(s.find)) m.cleared = null;
    return m.cleared ? '<div class="ns-row">' + button("restore-files", "선택 비우기 취소 · 시험 " + m.cleared.sources.length + "개 복원") + "</div>" : "";
  }
  function leaveFinder() {
    if (!ui || ui.handoff || !ui.pending) return;
    sequence++;
    ui.pending = ""; ui.error = "목록을 떠나 검색을 중단했습니다. 다시 찾아 주세요.";
  }
  window.Archive2NaturalFinder = { render, restoreFinder, leaveFinder, beforeSourcesClear, undoMarkup };
})();
