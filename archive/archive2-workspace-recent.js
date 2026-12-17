// Archive2 workspace, recent part: 출제 내역 screen and its assignment status.
(function () {
  "use strict";
  // ---- shared namespace: window.Archive2Workspace is created by archive2-workspace-core.js ----
  const WS = window.Archive2Workspace;
  const V = WS.v;
  const C = window.Archive2Core;
  const History = window.Archive2History;
  const O = window.Archive2Output;
  // names defined in other parts; WS.link() fills them in before the first call
  let
    $, HANGUL, api, assignRequest, button, drafts, errorDetailMarkup, esc, gradeClass, isAuthError, loginNoticeMarkup,
    options, rememberCurrentHistoryEntry, rememberErrorInfo, replaceUrlState, routeUrl, showDialog,
    showLoginNotice, state, status, teacherErrorMessage, teacherSessionOk;
  WS.links.push(() => {
    ({
      $, HANGUL, api, assignRequest, button, drafts, errorDetailMarkup, esc, gradeClass, isAuthError, loginNoticeMarkup,
      options, rememberCurrentHistoryEntry, rememberErrorInfo, replaceUrlState, routeUrl, showDialog,
      showLoginNotice, state, status, teacherErrorMessage, teacherSessionOk
    } = WS.api);
  });
  let recentSubjectOptionUniverse = new Map();
  let recentPdfMutationVersions = new Map();
  V.recentPdfRetryIds = new Set();
  let recentRefetchTimer = null;
  // 줄 제목에 보이는 글자만 정리한다("기출c" -> "기출", 기존 exam-display-title.js 함수). 저장값·서버 요청·검색 원문은 그대로.
  const shownTitle = (title) => {
    const text = String(title ?? "");
    const readable = globalThis.ExamDisplayTitle?.displayTitleOf?.(text, { fallback: text }) || text;
    return globalThis.ExamDisplayTitle?.withoutContentMark?.(readable) || readable;
  };
  function recentClassOptions() {
    const grade = state.recentFilters.grade;
    return V.classRows
      .filter((cls) => !grade || History.classGrade(cls) === grade)
      .map((cls) => {
        const id = String(cls.id || "");
        return id ? { value: id, label: cls.name || id } : null;
      })
      .filter(Boolean);
  }
  function renderRecent() {
    if (!teacherSessionOk()) return loginNoticeMarkup("recent");
    const list = drafts(), f = state.recentFilters;
    return `<div class="history-surface">${window.Archive2Navigation?.libraryTabs?.("recent") || ""}<div class="intro history-intro"><div><h1>출제 내역</h1><p class="muted">출제한 시험의 대상과 제출 상태를 확인하거나 만들던 문제지를 이어서 작업하세요.</p></div><div class="actions">${button("new-draft", "새 문제지", 'class="primary"')}${button("import", "작업 파일 불러오기")}</div></div>
      <section class="panel history-panel" aria-labelledby="history-heading"><div class="history-heading"><h2 id="history-heading">최근 출제</h2></div>
      <div class="history-filters">
        <label class="history-period-filter">기간<span class="history-period"><input type="date" data-recent-filter="from" aria-label="시작일" value="${esc(f.from)}"><span aria-hidden="true">~</span><input type="date" data-recent-filter="to" aria-label="끝일" value="${esc(f.to)}"></span></label>
        <label>학년<select data-recent-filter="grade">${options(History.grades, f.grade, "전체 학년")}</select></label>
        <label>반<select id="recent-class">${options(recentClassOptions(), state.recentClassId, "전체 반")}</select></label>
        <label class="history-subject-filter">과목<select data-recent-filter="subject">${options(recentSubjectOptions(), f.subject, "전체 과목")}</select></label>
        <label class="history-title-filter">제목 검색<input type="search" data-recent-filter="query" value="${esc(f.query)}"></label>
      </div><div id="recent-assignments" aria-live="polite" aria-busy="${state.recentLoading}">${recentAssignmentMarkup()}</div></section>
      <aside class="history-drafts" aria-labelledby="history-drafts-heading"><h2 id="history-drafts-heading">만들던 문제지</h2>${list.length ? list.map((d, i) => `<div class="history-draft"><div><h3>${esc(d.header?.title || d.title)}</h3><p class="muted">${esc(new Date(d.updatedAt).toLocaleString("ko-KR"))} · ${d.selected?.length || 0}문항 · ${d.round || 1}차</p></div><div class="actions history-draft-actions">${button("restore", "이어하기", `data-draft="${i}"`)}${button("delete-draft", "삭제", `data-draft-id="${esc(d.draftId)}" class="danger" aria-label="${esc(d.header?.title || d.title || "문제지")} 삭제"`)}</div></div>`).join("") : '<div class="empty">저장된 작업이 없습니다.</div>'}</aside></div>`;
  }
  function recentAssignmentMarkup() {
    if (state.recentLoading) return '<p class="muted history-result-state">출제 내역을 불러오는 중…</p>';
    if (state.recentError) return `<p class="error history-result-state" role="alert">${esc(teacherErrorMessage(state.recentError))} ${button("recent-retry", "다시 시도", 'class="small"')}</p>${errorDetailMarkup(state.recentError)}`;
    // 과목은 합쳐진 줄의 모든 값으로 거른다(History.filterAssignments는 값 하나만 받으므로 과목만 여기서 따로 거른다).
    const subjectGroup = recentSubjectGroupKeys(state.recentFilters.subject);
    const listFilters = {
      ...state.recentFilters, classId: state.recentClassId, subject: subjectGroup.length > 1 ? "" : state.recentFilters.subject,
    };
    // 제목 검색은 저장된 원문과 화면에 보이는 이름(기출c -> 기출) 둘 다에 걸린다.
    const byShown = state.recentFilters.query
      ? new Set(History.filterAssignments(state.recentRows.map((row) => ({ ...row, title: shownTitle(row.title), source: row })), listFilters).map((row) => row.source))
      : null;
    const byRaw = History.filterAssignments(state.recentRows, listFilters);
    const rows = (byShown ? state.recentRows.filter((row) => byShown.has(row) || byRaw.includes(row)) : byRaw).filter((row) => subjectGroup.length < 2 || row.subjectKeys.some((key) => subjectGroup.includes(key)));
    // One row per assignment, newest date first. The raw list keeps saved_paper_id / archive_file, which the
    // normalized rows drop (archive2-history.js stays untouched so the Worker is not redeployed).
    const rawById = new Map((state.recentAssignments || []).map((raw) => [String(raw?.id ?? "").trim(), raw]));
    // 취소한 출제는 학생에게 보이지 않는 건이라 목록에서 기본으로 뺀다. 잘못 낸 건을 취소하면 눈앞에서 사라지고,
    // 필요하면 아래 버튼으로 다시 본다(기록 자체는 서버에 남는다).
    const all = History.groupByDate(rows).flatMap((group) => group.rows);
    const cancelledCount = all.filter((a) => a.isCancelled).length;
    const ordered = state.recentShowCancelled ? all : all.filter((a) => !a.isCancelled);
    const cancelledToggle = !cancelledCount ? "" : `<p class="history-cancelled-toggle">${button("recent-toggle-cancelled",
      state.recentShowCancelled ? "취소한 출제 숨기기" : `취소한 출제 ${cancelledCount}건 보기`,
      `class="small" aria-pressed="${state.recentShowCancelled}"`)}</p>`;
    if (!ordered.length) return `<p class="muted history-result-state">현재 조건에 맞는 출제 내역이 없습니다.</p>${cancelledToggle}`;
    return `<div class="exam-rows history-rows">${ordered.map((a) => {
        const raw = rawById.get(a.id);
        const source = recentSourceOf(raw);
        const visibility = !a.isCancelled && a.recipientCount > 0
          ? globalThis.AssignmentStudentVisibility?.markup(raw, {
              buttonClass: "small", name: [shownTitle(a.title), a.className].filter(Boolean).join(" · "),
            }) || ""
          : "";
        const progress = a.submittedCount !== null && a.recipientCount !== null
          ? [`제출 ${a.submittedCount}/${a.recipientCount}`]
          : [a.recipientCount === null ? "" : `대상 ${a.recipientCount}명`,
            a.submittedCount === null ? "" : `제출 ${a.submittedCount}명`];
        // The spine and the class name already say the students' grade; the paper's grade is named only when it differs.
        const otherGrade = a.contentGrade && a.targetGrade && a.contentGrade !== a.targetGrade
          ? `시험지는 ${a.contentGrade}` : "";
        const metadata = [a.className, ...progress,
          a.questionCount === null ? "" : `${a.questionCount}문항`,
          globalThis.ExamDisplayTitle?.displaySubjectOf?.(a.subjectLabel) ?? a.subjectLabel, otherGrade].filter(Boolean);
      const lifecycle = [
        a.isCancelled ? '<span class="history-state-chip cancelled">취소됨</span>' : "",
        a.replacementAssignmentId ? `<span class="history-state-chip">대체됨</span>` : "",
        a.replacesAssignmentId ? `<span class="history-state-chip">다른 출제를 대체한 출제</span>` : "",
        a.isReviewOnly ? `<span class="history-state-chip review-only">열람 전용${a.reviewOnlyCount === null ? "" : ` · ${a.reviewOnlyCount}명`}</span>` : "",
      ].filter(Boolean).join("");
      const pdfLabel = a.pdfReady ? "" : a.pdfStatus === "failed"
        ? "PDF 준비 실패" : a.pdfStatus === "generating" ? "PDF 준비 중" : "PDF 준비 필요";
      const pdfRetryPending = V.recentPdfRetryIds.has(String(a.id));
      const pdfRetry = !a.pdfReady && a.pdfStatus !== "generating"
        ? button("assignment-pdf", "PDF 다시 준비", `data-assignment="${esc(a.id)}" class="small"${pdfRetryPending ? " disabled aria-busy=\"true\"" : ""}`)
        : "";
      const sourceLine = !source ? "" : source.kind === "saved"
        ? `<button type="button" class="history-source is-link" data-action="recent-open-saved" data-paper-id="${esc(source.paperId)}" aria-label="보관함에서 이 문제지 열기">${esc(source.label)}</button>`
        : `<span class="history-source">${esc(source.label)}</span>`;
      const issueButton = button("assignment-issue", "같은 시험지 출제",
        `data-assignment="${esc(a.id)}" class="small primary" aria-label="${esc(shownTitle(a.title))} ${esc(a.className || "")} 같은 시험지 출제"`);
      const day = /^\d{4}-(\d{2})-(\d{2})$/.exec(a.date);
      const spineDate = day ? [`${Number(day[1])}월`, String(Number(day[2]))] : ["", "–"];
      return `<article class="history-card exam-row no-sim ${gradeClass(a.targetGrade || a.contentGrade)}" data-assignment-id="${esc(a.id)}" title="출제 번호 ${esc(a.id)}"><div class="exam-row-spine"${a.date ? ` title="${esc(a.date)}"` : ""}><span class="exam-row-grade">${esc(spineDate[0])}</span><span class="exam-row-year">${esc(spineDate[1])}</span><span class="exam-row-unit">${esc(a.targetGrade || a.contentGrade || "")}</span></div><div class="exam-row-main"><h3 class="history-title">${esc(shownTitle(a.title))}</h3>${visibility}${sourceLine}<div class="history-card-meta exam-row-meta">${metadata.map((value, index) => `${index ? '<span aria-hidden="true">·</span>' : ""}<span${index === 0 && value === a.className ? ' class="history-class"' : ""}>${esc(value)}</span>`).join("")}</div>${lifecycle ? `<div class="history-card-states" aria-label="출제 상태">${lifecycle}</div>` : ""}${pdfLabel ? `<div class="history-pdf-actions"><span class="history-pdf">${pdfLabel}</span>${a.pdfError ? `<span class="history-pdf-error">${esc(pdfErrorText(a.pdfError))}</span>` : ""}${pdfRetry}</div>` : ""}</div><div class="exam-row-actions" role="group" aria-label="출제 ${esc(a.id)} 시험지·해설·정답·학생별 확인·출제">${[["exam", "시험지"], ["sol", "해설"], ["ans", "정답"]].map(([mode, label]) => button("assignment-output-direct", label, `data-assignment="${esc(a.id)}" data-mode="${mode}" class="small"`)).join("")}${button("assignment-status", "학생별 확인", `data-assignment="${esc(a.id)}" class="small"`)}${issueButton}${button("assignment-derive", "다시 만들기", `data-assignment="${esc(a.id)}" class="small" title="이 시험지로 다시 만들기" aria-label="${esc(shownTitle(a.title))} ${esc(a.className || "")} 이 시험지로 다시 만들기"`)}${a.isCancelled ? "" : button("assignment-cancel", "출제 취소", `data-assignment="${esc(a.id)}" class="small danger" aria-label="${esc(shownTitle(a.title))} ${esc(a.className || "")} 출제 취소"`)}</div></article>`;
      }).join("")}</div>${cancelledToggle}`;
  }
  // 서버가 남긴 PDF 오류는 영어 원문일 수 있다. 교사에게는 무엇을 하면 되는지만 알린다.
  function pdfErrorText(raw) {
    const text = String(raw || "");
    if (/429|rate limit/i.test(text)) return "PDF를 만드는 서버가 잠시 바쁩니다. 조금 뒤 'PDF 다시 준비'를 눌러 주세요.";
    return HANGUL.test(text) ? text : "PDF를 준비하지 못했습니다. 'PDF 다시 준비'를 눌러 주세요.";
  }
  // 출제 취소: 서버가 그 출제에 취소 시각을 남긴다. 아직 풀지 않은 학생에게는 더 이상 보이지 않고, 이미 제출한 학생의
  // 기록은 지워지지 않는다(열람 전용). 되돌리는 길이 없으므로 한 번 확인받는다.
  function askCancelAssignment(assignmentId) {
    const row = state.recentRows.find((a) => String(a.id) === String(assignmentId));
    if (!row || row.isCancelled) return;
    const submitted = Number(row.submittedCount) > 0
      ? `<p>이미 제출한 학생 ${Number(row.submittedCount)}명의 기록은 지워지지 않습니다.</p>` : "";
    showDialog("출제 취소", `<p><strong>${esc(shownTitle(row.title))}</strong>${row.className ? ` · ${esc(row.className)}` : ""}${row.date ? ` · ${esc(row.date)}` : ""}</p>
      <p>취소하면 아직 풀지 않은 학생에게 더 이상 보이지 않고, 출제 내역에서도 숨겨집니다. 되돌릴 수 없습니다.</p>${submitted}
      <p id="assignment-cancel-error" class="error" role="alert" hidden></p>
      <div class="actions">${button("assignment-cancel-confirm", "출제 취소", `data-assignment="${esc(row.id)}" class="primary"`)}</div>`);
  }
  let assignmentCancelBusy = false;
  async function cancelRecentAssignment(assignmentId) {
    const id = String(assignmentId || "");
    if (!id || assignmentCancelBusy) return false;
    assignmentCancelBusy = true;
    try {
      // 같은 출제를 다시 취소해도 서버는 같은 결과를 돌려준다(이미 취소된 건이면 그대로 성공).
      await api("/class-exam-assignments/" + encodeURIComponent(id) + "/cancel", { operation_identity: crypto.randomUUID() });
      const row = state.recentRows.find((a) => String(a.id) === id);
      if (row) row.isCancelled = true;
      const raw = (state.recentAssignments || []).find((a) => String(a?.id ?? "").trim() === id);
      if (raw && !raw.cancelled_at) raw.cancelled_at = new Date().toISOString();
      if ($("modal")?.open) $("modal").close();
      updateRecentResults();
      status("출제를 취소했습니다. 학생에게 더 이상 보이지 않습니다.");
      return true;
    } catch (error) {
      const message = Number(error?.status) === 409 && /Saved Paper Assignments only/i.test(String(error?.message || ""))
        ? "이 출제는 아직 여기서 취소할 수 없습니다. 잠시 뒤 다시 시도해 주세요."
        : teacherErrorMessage(error, "출제를 취소하지 못했습니다. 잠시 뒤 다시 시도해 주세요.");
      const slot = $("assignment-cancel-error");
      if (slot && $("modal")?.open) { slot.textContent = message; slot.hidden = false; }
      else status(message, true, error);
      return false;
    } finally {
      assignmentCancelBusy = false;
    }
  }
  // Where an assignment came from: a saved paper (link back to 보관함), a school exam, or 단원별 기출.
  function recentSourceOf(raw) {
    if (!raw) return null;
    const paperId = String(raw.saved_paper_id ?? "").trim();
    if (paperId) return { kind: "saved", label: "보관함 문제지", paperId };
    const file = String(raw.archive_file ?? "").trim();
    if (/^MIXED:archive2-history-/i.test(file)) return { kind: "history", label: "출제 내역에서 추가 출제" };
    if (/^MIXED:/i.test(file)) return { kind: "unit", label: "단원별 기출" };
    if (file) return { kind: "school", label: "학교 기출" };
    return null;
  }
  function updateRecentResults() {
    updateRecentFilterOptions();
    const host = $("recent-assignments");
    if (host) {
      host.innerHTML = recentAssignmentMarkup();
      host.setAttribute("aria-busy", String(state.recentLoading));
    }
  }
  function recentSubjectTerms(subjectKey) {
    const key = String(subjectKey || "").trim();
    if (!key) return [];
    if (key.startsWith("raw:")) return [key.slice(4)];
    const high1 = C.subjectProjectionOptions("고1").find((row) => row.value === key);
    if (high1) return [high1.label];
    const shared = C.HIGH_SEMANTIC_SUBJECTS.find((row) => row.value === key);
    if (shared) return [...new Set([shared.label, ...(shared.courseKeys || [])])];
    return [key];
  }
  // 보이는 이름이 같은 과목 칸(예: raw:기출c와 raw:기출)은 한 줄로 합친다. 저장된 값·주소 값은 그대로 두고,
  // 합쳐진 줄을 고르면 두 값의 내역이 모두 걸린다(요청에는 두 값의 과목어를 함께 싣는다).
  function recentSubjectGroupKeys(subjectKey) {
    const key = String(subjectKey || "").trim();
    if (!key) return [];
    const all = recentSubjectRawOptions();
    const mine = all.find((option) => option.value === key);
    const keys = [key];
    if (mine) for (const option of all) if (option.label === mine.label && !keys.includes(option.value)) keys.push(option.value);
    // 아직 불러온 내역에 없는 짝도 보이는 이름으로 알 수 있다: raw:기출c를 고르면 raw:기출도 같은 줄이다.
    if (key.startsWith("raw:")) {
      const plain = "raw:" + (globalThis.ExamDisplayTitle?.displaySubjectOf?.(key.slice(4)) ?? key.slice(4));
      if (!keys.includes(plain)) keys.push(plain);
    }
    return keys;
  }
  function recentSubjectGroupTerms(subjectKey) {
    return [...new Set(recentSubjectGroupKeys(subjectKey).flatMap(recentSubjectTerms))];
  }
  function recentSubjectOptions(opts) {
    const selected = state.recentFilters.subject;
    const merged = new Map();
    for (const option of recentSubjectRawOptions(opts)) {
      const group = merged.get(option.label);
      if (!group) merged.set(option.label, { ...option, keys: [option.value] });
      else {
        group.keys.push(option.value);
        // 이미 고른 값(주소·저장소의 raw:기출c 포함)이 이 묶음에 있으면 그 값으로 선택된 줄이 보인다.
        if (option.value === selected) group.value = selected;
      }
    }
    return [...merged.values()];
  }
  function recentSubjectRawOptions({ preserveSelected = true } = {}) {
    const grade = state.recentFilters.grade;
    const values = new Map();
    for (const option of C.subjectProjectionOptions(grade) || [])
      values.set(option.value, option);
    for (const [optionGrade, optionsByKey] of recentSubjectOptionUniverse) {
      if (grade && optionGrade !== grade) continue;
      for (const option of optionsByKey.values())
        if (!values.has(option.value)) values.set(option.value, option);
    }
    for (const option of History.subjectOptions(state.recentRows, grade, C))
      if (!values.has(option.value)) values.set(option.value, option);
    const selected = state.recentFilters.subject;
    if (preserveSelected && selected && !values.has(selected)) {
      const [label] = recentSubjectTerms(selected);
      values.set(selected, { value: selected, label: label || selected });
    }
    // 보이는 이름만 정리한다(value는 그대로): 파일 이름에서 온 "기출c" 같은 값은 "기출"로 보인다.
    return [...values.values()].map((option) => ({ ...option, label: globalThis.ExamDisplayTitle?.displaySubjectOf?.(option.label) ?? option.label }));
  }
  function rememberRecentSubjectOptions(rows) {
    for (const row of rows || []) {
      const grade = String(row.targetGrade || "");
      if (!recentSubjectOptionUniverse.has(grade)) recentSubjectOptionUniverse.set(grade, new Map());
      const optionsByKey = recentSubjectOptionUniverse.get(grade);
      for (const option of History.subjectOptions([row], grade, C))
        if (!optionsByKey.has(option.value)) optionsByKey.set(option.value, option);
    }
  }
  function updateRecentFilterOptions() {
    const classField = $("recent-class");
    const classMarkup = options(recentClassOptions(), state.recentClassId, "전체 반");
    if (classField && classField.innerHTML !== classMarkup) classField.innerHTML = classMarkup;
    const subjectField = document.querySelector('[data-recent-filter="subject"]');
    const subjectMarkup = options(recentSubjectOptions(), state.recentFilters.subject, "전체 과목");
    if (subjectField && subjectField.innerHTML !== subjectMarkup) subjectField.innerHTML = subjectMarkup;
  }
  function changeRecentFilter(el) {
    if (state.view !== "recent") return;
    const key = el.dataset.recentFilter;
    if (!Object.hasOwn(state.recentFilters, key)) return;
    state.recentFilters[key] = el.value;
    if (key === "grade") {
      const subjects = recentSubjectOptions({ preserveSelected: false });
      if (!subjects.some((item) => item.value === state.recentFilters.subject || item.keys?.includes(state.recentFilters.subject)))
        state.recentFilters.subject = "";
      const classes = recentClassOptions();
      if (state.recentClassId && !classes.some((item) => item.value === state.recentClassId))
        state.recentClassId = "";
    }
    // Update only the result host: date/search inputs retain focus and IME state.
    updateRecentResults();
    replaceUrlState();
    scheduleRecentRefetch();
  }
  function invalidateRecentRequests() {
    state.recentLoadVersion++;
    if (recentRefetchTimer !== null) {
      clearTimeout(recentRefetchTimer);
      recentRefetchTimer = null;
    }
    state.recentLoading = false;
  }
  // 학생별 확인 opens from 출제 내역 and from the issue history inside each 보관함 row.
  const isStatusView = (view) => view === "recent" || view === "saved";
  function recentRequestIsCurrent(version, requestedView, expectedSelection) {
    return version === state.recentLoadVersion &&
      requestedView === "recent" && state.view === requestedView &&
      String(state.recentSelectedAssignmentId || "") === expectedSelection;
  }
  function recentAuthorityError(error, authority) {
    if (error && typeof error === "object") {
      try { error.archive2Authority = { kind: "recent", ...authority }; } catch {}
    }
    return error;
  }
  function assignmentStatusAuthorityError(error, authority) {
    if (error && typeof error === "object") {
      try { error.archive2Authority = { kind: "assignment-status", ...authority }; } catch {}
    }
    return error;
  }
  function recentPdfMutationVersion(assignmentId) {
    return recentPdfMutationVersions.get(assignmentId) || 0;
  }
  function advanceRecentPdfMutationVersion(assignmentId) {
    const next = recentPdfMutationVersion(assignmentId) + 1;
    recentPdfMutationVersions.set(assignmentId, next);
    return next;
  }
  function isCurrentAuthorityError(error) {
    // A failure the list already shows (or the login notice) is never announced a second time.
    if (error?.archive2ShownInline) return false;
    const authority = error?.archive2Authority;
    if (authority?.kind === "recent")
      return recentRequestIsCurrent(authority.version, authority.view, authority.selection);
    if (authority?.kind === "assignment-status")
      return authority.version === state.assignmentStatusLoadVersion &&
        isStatusView(authority.view) && state.view === authority.view &&
        String(state.recentSelectedAssignmentId || "") === authority.selection &&
        (!authority.selection || authority.selection === authority.assignmentId) &&
        authority.pdfMutationVersion === recentPdfMutationVersion(authority.assignmentId);
    return true;
  }
  function scheduleRecentRefetch() {
    invalidateRecentRequests();
    if (state.view !== "recent") return;
    updateRecentResults();
    const scheduledVersion = state.recentLoadVersion;
    recentRefetchTimer = setTimeout(() => {
      recentRefetchTimer = null;
      if (state.view !== "recent" || scheduledVersion !== state.recentLoadVersion) return false;
      return loadRecent().catch((error) => {
        if (isCurrentAuthorityError(error))
          status(error.message || "출제 내역을 불러오지 못했습니다.", true, error);
        return false;
      });
    }, 300);
  }
  async function loadRecent() {
    if (state.view !== "recent") return false;
    if (!teacherSessionOk()) {
      state.recentLoading = false;
      state.recentError = "";
      state.recentAuth = true;
      showLoginNotice("recent");
      return false;
    }
    state.recentAuth = false;
    if (recentRefetchTimer !== null) {
      clearTimeout(recentRefetchTimer);
      recentRefetchTimer = null;
    }
    const version = ++state.recentLoadVersion;
    const requestedView = state.view;
    const expectedSelection = String(state.recentSelectedAssignmentId || "");
    const isCurrentRequest = () => recentRequestIsCurrent(version, requestedView, expectedSelection);
    state.recentLoading = true;
    state.recentError = "";
    state.recentAssignments = [];
    state.recentRows = [];
    updateRecentResults();
    try {
      if (!V.classRows.length) {
        const data = await api("/qr-classes");
        if (!isCurrentRequest()) return false;
        V.classRows = Array.isArray(data.classes) ? data.classes : [];
      }
      if (state.recentClassId) {
        const selectedClass = V.classRows.find((row) => String(row.id || "") === state.recentClassId);
        if (!selectedClass || (state.recentFilters.grade && History.classGrade(selectedClass) !== state.recentFilters.grade)) {
          state.recentClassId = "";
          replaceUrlState();
        }
      }
      const params = new URLSearchParams({ limit: "1000" });
      for (const key of ["from", "to", "grade", "query"])
        if (state.recentFilters[key]) params.set(key, state.recentFilters[key]);
      if (state.recentClassId) params.set("class", state.recentClassId);
      if (state.recentFilters.subject) {
        params.set("subject", state.recentFilters.subject);
        for (const term of recentSubjectGroupTerms(state.recentFilters.subject))
          params.append("subject_term", term);
      }
      const data = await api("/class-exam-assignments/recent-summary?" + params.toString());
      if (!isCurrentRequest()) return false;
      state.recentAssignments = Array.isArray(data.assignments) ? data.assignments : [];
      // The exam lookup is the catalog's exams, or the exam list (the same rows, a small file) while there is no catalog; with neither it is
      // empty (grade/subject fall back to the saved fields) and refreshRecentRowsFromCatalog() normalizes again when one arrives.
      state.recentRows = History.normalizeAssignments(
        state.recentAssignments, V.classRows, (state.catalog && state.catalog.complete !== false ? state.catalog.exams : state.light?.exams || state.catalog?.exams) || [], C,
      );
      rememberRecentSubjectOptions(state.recentRows);
      return true;
    } catch (error) {
      if (!isCurrentRequest()) return false;
      state.recentError = error.message || "출제 내역을 불러오지 못했습니다.";
      rememberErrorInfo(state.recentError, error);
      state.recentAuth = isAuthError(error);
      if (state.recentAuth) showLoginNotice("recent");
      // The list shows this failure (or the login notice); callers must not raise a second alert for it.
      try { error.archive2ShownInline = true; } catch {}
      throw recentAuthorityError(error, {
        version,
        view: requestedView,
        selection: expectedSelection,
      });
    } finally {
      if (isCurrentRequest()) {
        state.recentLoading = false;
        updateRecentResults();
      }
    }
  }
  function hasAnswerReleasePolicy(a) {
    return (a.answer_visibility === "withheld" || a.answer_visibility === "released") &&
      !a.cancelled_at && ![true, 1, "1"].includes(a.student_hidden);
  }
  function bindAnswerRelease(data, assignmentId) {
    const a = data.assignment;
    const panel = $("modal-body")?.querySelector("[data-answer-release]");
    if (!panel) return;
    const version = state.assignmentStatusLoadVersion;
    const view = state.view;
    const selection = String(state.recentSelectedAssignmentId || "");
    const route = "/assignment-answer-policy-v1/" + encodeURIComponent(assignmentId) + "/release";
    const current = () => panel.isConnected && $("modal")?.open && state.openAssignment === data &&
      state.assignmentStatusLoadVersion === version && state.view === view &&
      String(state.recentSelectedAssignmentId || "") === selection && hasAnswerReleasePolicy(a);
    const line = panel.querySelector("[role=status]");
    const audience = panel.querySelector("strong");
    const actions = panel.querySelector(".answer-release-actions");
    let receipt = null, phase = "loading";
    const action = (name, label, primary = true) =>
      `<button type="button" data-answer-action="${name}"${primary ? ' class="primary"' : ""}>${label}</button>`;
    function paint(next, message, controls = "", focus = false) {
      phase = next;
      panel.dataset.answerState = phase;
      line.textContent = message;
      actions.innerHTML = controls;
      if (focus) (actions.querySelector("button") || line).focus({ preventScroll: true });
    }
    const ask = () => paint("withheld", "학생에게는 문제만 보입니다.", action("confirm", "정답·해설 공개"), phase !== "loading");
    const uncertain = (message, focus = true) => {
      receipt = null;
      paint("unknown", message, action("check", "공개 상태 확인"), focus);
    };
    function accept(result, focus) {
      if (result?.success !== true || result.assignment_id !== assignmentId || result.class_id !== a.class_id ||
          !["withheld", "released"].includes(result.answer_visibility) ||
          !Number.isInteger(result.recipient_count) || result.recipient_count < 0 ||
          (result.can_release === true && (!result.recipient_count || typeof result.recipient_fingerprint !== "string" ||
            !result.recipient_fingerprint))) throw new Error("Invalid answer release receipt");
      receipt = result;
      audience.textContent = [a.class_name, `학생 ${result.recipient_count}명`].filter(Boolean).join(" · ");
      if (result.answer_visibility === "released") {
        a.answer_visibility = "released";
        paint("released", "정답·해설 공개 완료", "", focus);
      } else if (result.can_release === true && a.answer_visibility !== "released") {
        paint("withheld", "학생에게는 문제만 보입니다.", action("confirm", "정답·해설 공개"), focus);
      } else if (a.answer_visibility === "released") {
        uncertain("공개 상태를 다시 확인해 주세요.", focus);
      } else {
        paint("readonly", "아직 정답·해설이 공개되지 않았습니다.", "", focus);
      }
    }
    async function check(focus = false) {
      if (!current()) return;
      receipt = null;
      audience.textContent = "";
      paint("loading", "공개 상태를 확인하고 있어요.", "", focus);
      try {
        const result = await api(route, undefined, "GET", { timeoutMs: 12000 });
        if (current()) accept(result, focus);
      } catch {
        if (current()) uncertain("공개 상태를 확인하지 못했습니다.", focus);
      }
    }
    panel.addEventListener("click", async event => {
      const name = event.target.closest("[data-answer-action]")?.dataset.answerAction;
      if (!name || !current()) return;
      if (name === "check" && phase === "unknown") return void check(true);
      if (name === "confirm" && phase === "withheld" && receipt?.can_release === true) {
        paint("confirm", "이 시험지를 받은 학생에게 정답·해설을 지금 공개할까요?",
          action("cancel", "취소", false) + action("publish", "공개하기"), true);
        return;
      }
      if (name === "cancel" && phase === "confirm") return ask();
      if (name !== "publish" || phase !== "confirm" || receipt?.can_release !== true) return;
      const fingerprint = receipt.recipient_fingerprint;
      paint("sending", "공개 상태를 확인하고 있어요.", "", true);
      try {
        const result = await api(route, { recipient_fingerprint: fingerprint }, "POST", { timeoutMs: 12000 });
        if (!current()) return;
        if (result?.answer_visibility !== "released") throw new Error("Answer release unconfirmed");
        accept(result, true);
      } catch (error) {
        if (!current()) return;
        uncertain(error?.status === 409
          ? "출제 대상이나 상태가 바뀌었습니다. 다시 확인해 주세요."
          : error?.status === 403 || error?.status === 401
            ? "정답·해설을 공개할 권한을 확인해 주세요."
            : "공개 결과를 확인하지 못했습니다. 상태를 다시 확인해 주세요.");
      }
    });
    void check();
  }
  function renderAssignmentStatus(data, assignmentId) {
    const a = data.assignment,
      active = data.students.filter((s) => !s.excluded),
      excluded = data.students.filter((s) => s.excluded);
    const summary = state.recentRows.find((row) => row.id === assignmentId);
    const lifecycle = [
      a.cancelled_at ? '<span class="history-state-chip cancelled">취소됨</span>' : "",
      summary?.replacementAssignmentId ? `<span class="history-state-chip">대체됨</span>` : "",
      summary?.replacesAssignmentId ? `<span class="history-state-chip">다른 출제를 대체한 출제</span>` : "",
      (summary?.reviewOnlyCount || 0) > 0 ? `<span class="history-state-chip review-only">열람 전용 · ${summary.reviewOnlyCount}명</span>` : "",
    ].filter(Boolean).join("");
    const studentStatus = (student) => {
      const current = student.grading;
      const notes = [];
      if (current?.state === "reset") notes.push("초기화됨·다시 제출");
      else if (current?.state === "withdrawn") notes.push("제출 철회됨");
      else if (current?.state === "legacy_hold") notes.push("확인 필요");
      else if (current?.missing_count > 0) notes.push(`${window.ArchiveExamGrading.formatPoints(current.earned_x100)}점 (잠정) · 서술형 ${current.missing_count}문항 미입력`);
      else if (current?.score != null) notes.push(`${current.score}점`);
      else notes.push(student.session_id ? "제출 완료" : "제출 전");
      if (current?.confirmed_at) notes.push("선생님 확인 완료");
      else if (current?.locked_at) notes.push("교사 채점 반영");
      if (student.excluded) notes.push("출제 대상 제외");
      if (a.cancelled_at || student.excluded) notes.push("열람 전용");
      return esc(notes.join(" · "));
    };
    const gradingUrl = (studentId) => {
      const url = new URL("../apmath/index.html", location.href);
      url.searchParams.set("gradingClass", a.class_id);
      url.searchParams.set("gradingAssignment", a.id || assignmentId);
      if (studentId) url.searchParams.set("gradingStudent", studentId);
      return url.href;
    };
    const gradeLink = data.grading?.mode === "actual100"
      ? `<p><span class="history-state-chip">100점 실제 배점 확인됨</span>${data.points_updated ? ' <span class="history-state-chip">배점 변경 이력 있음</span>' : ''}
        <a href="${esc(gradingUrl())}" target="_blank" rel="noopener">${a.cancelled_at ? "성적 기록 보기" : "성적 관리 · 배점 변경 확인"}</a></p>`
      : data.grading?.mode === "blocked" ? '<p class="history-state-chip">문항 배점 확인 필요</p>' : "";
    const studentPreviewUrl = (studentId) => {
      const url = new URL("../apmath/student/index.html", location.href);
      url.searchParams.set("teacher_preview", "1");
      url.searchParams.set("student_id", String(studentId || ""));
      url.searchParams.set("assignment_id", String(a.id || assignmentId));
      url.searchParams.set("omr", "1");
      return url.href;
    };
    const studentRow = (student) => `<div class="recent-row"><span>${esc(student.name)}</span><span>${studentStatus(student)}</span><span>
        <a href="${esc(studentPreviewUrl(student.student_id))}" target="_blank" rel="noopener">이 출제 확인</a>
        ${student.grading ? ` · <a href="${esc(gradingUrl(student.student_id))}" target="_blank" rel="noopener">변경 이력</a>` : ""}
      </span></div>`;
    const pdfRetryPending = V.recentPdfRetryIds.has(assignmentId);
    const hasAnswerPolicy = hasAnswerReleasePolicy(a);
    const releasePanel = hasAnswerPolicy
      ? '<section class="answer-release" data-answer-release aria-label="정답·해설 공개"><strong></strong><div role="status" tabindex="-1"></div><div class="answer-release-actions"></div></section>'
      : "";
    const pdfNotice = a.pdf_status === "ready" ? "PDF 준비 완료" : a.pdf_status === "generating"
      ? "PDF 준비 중" : a.pdf_status === "failed" ? "PDF 준비 실패 · 다시 준비할 수 있습니다."
      : hasAnswerPolicy ? "PDF 준비 필요" : "PDF 준비 필요 · 온라인 문제·정답·해설은 사용할 수 있습니다.";
    showDialog(
      shownTitle(a.exam_title),
      gradeLink +
      `<p>${esc(a.exam_date)} · ${a.question_count}문항${hasAnswerPolicy && !excluded.length ? "" : ` · 출제 대상 ${active.length}명 · 제외 ${excluded.length}명`}</p>${lifecycle ? `<div class="history-card-states" aria-label="출제 상태">${lifecycle}</div>` : ""}${releasePanel}${!hasAnswerPolicy || a.pdf_status !== "ready" ? `<div class="callout">학생 포털의 ‘내 시험지’에 표시됩니다. ${pdfNotice}</div>` : ""}<div class="actions" role="group" aria-label="출제 ${esc(a.id)} 시험지·해설·정답">${[["exam", "시험지"], ["sol", "해설"], ["ans", "정답"]].map(([mode, label]) => button("assignment-output", label, `data-mode="${mode}"`)).join("")}${a.pdf_status !== "ready" && a.pdf_status !== "generating" ? button("assignment-pdf", "PDF 다시 준비", `data-assignment="${esc(a.id)}"${pdfRetryPending ? " disabled aria-busy=\"true\"" : ""}`) : ""}</div><h3>학생별 확인${hasAnswerPolicy ? "" : " · " + esc(a.id)}</h3><div class="assignment-students">${active.map(studentRow).join("")}</div>${excluded.length ? `<details><summary>제외한 학생 ${excluded.length}명</summary><div class="assignment-students">${excluded.map(studentRow).join("")}</div></details>` : ""}`,
    );
    if (hasAnswerPolicy) bindAnswerRelease(data, assignmentId);
  }
  function pdfRetryAuthority(assignmentId) {
    return {
      assignmentId,
      view: state.view,
      selection: String(state.recentSelectedAssignmentId || ""),
      modalWasOpen: Boolean($("modal")?.open),
      modalAssignmentId: String(state.openAssignment?.assignment?.id || ""),
    };
  }
  function isCurrentPdfRetryAuthority(authority) {
    return Boolean(authority &&
      isStatusView(authority.view) && state.view === authority.view &&
      String(state.recentSelectedAssignmentId || "") === authority.selection &&
      (!authority.selection || authority.selection === authority.assignmentId) &&
      (!authority.modalWasOpen || (
        $("modal")?.open && authority.modalAssignmentId === authority.assignmentId &&
        state.openAssignment?.assignment?.id === authority.assignmentId
      )));
  }
  function applyRecentPdfMutationResult(assignmentId, result, authority) {
    if (!isCurrentPdfRetryAuthority(authority)) return false;
    const assignment = result?.assignment || {};
    const pdfStatus = assignment.pdf_status || "pending";
    const pdfError = assignment.pdf_error || "";
    const row = state.recentRows.find((item) => item.id === assignmentId);
    if (row) {
      row.pdfStatus = pdfStatus;
      row.pdfError = pdfError;
      row.pdfReady = pdfStatus === "ready";
    }
    const openAssignment = state.openAssignment;
    if (authority.modalWasOpen && openAssignment?.assignment?.id === assignmentId) {
      state.openAssignment = {
        ...openAssignment,
        assignment: { ...openAssignment.assignment, ...assignment, pdf_status: pdfStatus, pdf_error: pdfError },
      };
      if ($("modal")?.open) renderAssignmentStatus(state.openAssignment, assignmentId);
    }
    if (state.view === "recent") updateRecentResults();
    return true;
  }
  async function assignmentStatus(id) {
    const assignmentId = String(id || "").trim();
    if (!assignmentId) return null;
    const version = ++state.assignmentStatusLoadVersion;
    const requestedView = state.view;
    const expectedSelection = String(state.recentSelectedAssignmentId || "");
    const pdfMutationVersion = recentPdfMutationVersion(assignmentId);
    const isCurrentRequest = () =>
      version === state.assignmentStatusLoadVersion &&
      isStatusView(requestedView) && state.view === requestedView &&
      String(state.recentSelectedAssignmentId || "") === expectedSelection &&
      (!expectedSelection || expectedSelection === assignmentId) &&
      pdfMutationVersion === recentPdfMutationVersion(assignmentId);
    if (!isCurrentRequest()) return null;
    let data;
    try {
      data = await api(
        "/class-exam-assignments/" + encodeURIComponent(assignmentId) + "/status",
      );
    } catch (error) {
      if (!isCurrentRequest()) return null;
      throw assignmentStatusAuthorityError(error, {
        version,
        view: requestedView,
        selection: expectedSelection,
        assignmentId,
        pdfMutationVersion,
      });
    }
    if (!isCurrentRequest()) return null;
    state.openAssignment = data;
    const recentRow = state.recentRows.find((row) => row.id === assignmentId);
    if (recentRow && Object.hasOwn(data.assignment || {}, "pdf_status")) {
      recentRow.pdfStatus = data.assignment.pdf_status || "pending";
      recentRow.pdfError = data.assignment.pdf_error || "";
      recentRow.pdfReady = recentRow.pdfStatus === "ready";
      updateRecentResults();
    }
    renderAssignmentStatus(data, assignmentId);
    return data;
  }
  async function openAssignmentOutput(assignmentId, mode) {
    const popup = window.open("about:blank", "_blank");
    if (!popup) throw new Error("팝업을 허용한 뒤 다시 출력하세요.");
    try {
      const data = await api(`/class-exam-assignments/${encodeURIComponent(assignmentId)}/output?mode=${encodeURIComponent(mode)}`);
      const envelope = data.envelope;
      if (!envelope) throw new Error("출제 당시 내용을 불러오지 못했습니다. 새로고침한 뒤 다시 시도하고, 계속되면 관리자에게 알려 주세요.");
      await O.storeOutputEnvelope(envelope);
      const enginePath = envelope.meta?.sourceKind === "calculation-practice-v1" ? "calculation/calculation-print.html" : "mixed_engine.html";
      const url = O.outputEnvelopeUrl(enginePath, location.href, envelope, {
        studio: true,
        assignmentId,
      });
      popup.location.href = url.href;
    } catch (error) {
      popup.close();
      throw error;
    }
  }
  function openRecentAssignmentIssue(id, opener) {
    const row = state.recentRows.find((item) => item.id === id);
    if (!row) throw new Error("출제 내역을 새로고침한 뒤 시험지를 다시 선택해 주세요.");
    const panel = window.Archive2Assign;
    if (!panel?.open) throw new Error("출제 화면을 불러오지 못했습니다. 페이지를 새로고침해 주세요.");
    if (panel.isOpen()) return;
    panel.open({
      items: [{
        kind: "history", id: row.id, title: shownTitle(row.title),
        grade: row.contentGrade || row.targetGrade, subject: row.subjectLabel, count: row.questionCount,
      }],
      history: { byPaper: new Map([[row.id, [{
        id: row.id, classId: row.classId, className: row.className, date: row.date, cancelled: row.isCancelled,
      }]]]) },
      request: assignRequest,
      opener,
      onDone: () => {
        scheduleRecentRefetch();
        window.Archive2Library?.refreshHistory?.();
      },
    });
  }
  async function openRecentAssignmentStatus(id) {
    const assignmentId = String(id || "").trim();
    if (!assignmentId) return;
    if (state.view === "recent") {
      invalidateRecentRequests();
      updateRecentResults();
      rememberCurrentHistoryEntry();
      state.recentSelectedAssignmentId = assignmentId;
      history.pushState(
        { archive2ScrollY: Math.max(0, Number(window.scrollY) || 0), archive2RecentSelection: true },
        "",
        routeUrl(),
      );
    } else if (state.view === "saved") {
      // Opened from an issue-history row in 보관함: a leftover 출제 내역 selection must not block it.
      state.recentSelectedAssignmentId = "";
    }
    await assignmentStatus(assignmentId);
  }
  globalThis.document?.addEventListener?.("click", event => {
    const control = globalThis.AssignmentStudentVisibility;
    const button = control && event.target?.closest?.(control.selector);
    if (!button || !button.closest(".history-card")) return;
    void control.activate(button, (id, hidden) =>
      api(`/class-exam-assignments/${encodeURIComponent(id)}/student-visibility`, { student_hidden: hidden }, "PATCH"));
  });
  globalThis.document?.addEventListener?.("assignment-student-visibility", ({ detail: saved }) => {
    const cached = (state.recentAssignments || []).find(row => String(row.id) === saved.id);
    if (cached) cached.student_hidden = saved.student_hidden;
    if (state.openAssignment?.assignment?.id === saved.id)
      state.openAssignment.assignment.student_hidden = saved.student_hidden;
  });

  window.Archive2WorkspaceOpenAssignmentStatus = openRecentAssignmentStatus;
  Object.assign(WS.api, {
    recentClassOptions,
    renderRecent,
    recentAssignmentMarkup,
    pdfErrorText,
    askCancelAssignment,
    cancelRecentAssignment,
    recentSourceOf,
    updateRecentResults,
    recentSubjectTerms,
    recentSubjectOptions,
    recentSubjectGroupKeys,
    rememberRecentSubjectOptions,
    updateRecentFilterOptions,
    changeRecentFilter,
    invalidateRecentRequests,
    isStatusView,
    recentRequestIsCurrent,
    recentAuthorityError,
    assignmentStatusAuthorityError,
    recentPdfMutationVersion,
    advanceRecentPdfMutationVersion,
    isCurrentAuthorityError,
    scheduleRecentRefetch,
    loadRecent,
    renderAssignmentStatus,
    pdfRetryAuthority,
    isCurrentPdfRetryAuthority,
    applyRecentPdfMutationResult,
    assignmentStatus,
    openAssignmentOutput,
    openRecentAssignmentStatus,
    openRecentAssignmentIssue,
  });
})();
