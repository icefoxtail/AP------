/* 클리닉 란(아카이브 workspace.html?view=clinic): 반 -> 학생 -> 그 학생의 클리닉 목록, 그리고 출제별 보기.
   자료는 서버의 wrong-clinics/class-status(반·기간)와 반 명단을 읽기만 한다. 삭제는 APMS 학생 상세와 같은 API다.
   계산은 archive2-clinic-model.js, 모양은 archive2-clinic.css. 화면 전환(주소·뒤로 가기)은 workspace가 부르는 render(host, ctx)가 맡는다.
   이 파일의 단추는 data-cl-*만 쓴다(workspace의 data-action·data-view 처리와 겹치지 않게). */
(function () {
  "use strict";
  const Model = window.Archive2ClinicModel;
  if (!Model) {
    console.error("[archive2] clinic model is missing; reload the page");
    return;
  }
  const esc = (value) =>
    String(value ?? "").replace(/[&<>"']/g, (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const GRADES = ["중1", "중2", "중3", "고1", "고2", "고3"];
  const LAST_CLASS_KEY = "ARCHIVE2_CLINIC_LAST_CLASS";
  const OLD_NOTICE = "출제 후 1달이 지난";

  const S = {
    classes: [], classesState: "idle", classesKind: "",
    classId: "", studentId: "", by: "student", filter: "all", showOld: false,
    expanded: new Set(), data: new Map(), pushedStep: false, busyKey: "",
    host: null, ctx: null, message: "", notice: "",
    // 출제 단계(?issue=1). 자료는 반마다 exam-sessions/by-class 한 번(issueData), 고른 값은 반을 바꾸면 비운다.
    issue: false, issuePushed: false, issueData: new Map(), prefill: null,
    // 학년 공통: 반마다 exam-sessions/by-grade 한 번(기간 창이 바뀌면 다시). { status, from, to, more, kind, ...응답 }
    gradeData: new Map(),
    pick: null, // { classId, students:Set, exams:Set, mode, showMore, title, titleEdited, previewId, previewOpen, busy, error }
  };
  const Core = () => window.ClinicIssueCore;
  const assessmentPanels = new Map();
  let assessmentScripts;

  function loadAssessment() {
    if (!assessmentScripts) assessmentScripts = (async () => {
      for (const file of ["../apmath/js/clinic-assessment.js", "archive2-clinic-assessment.js"]) {
        await new Promise((resolve, reject) => {
          const script = document.createElement("script");
          const fail = () => {
            clearTimeout(timer);
            script.remove();
            reject(new Error("보충시험 화면을 불러오지 못했습니다. 다시 시도해 주세요."));
          };
          const timer = setTimeout(fail, 20000);
          script.src = new URL(file, document.baseURI).href;
          script.onload = () => { clearTimeout(timer); resolve(); };
          script.onerror = fail;
          document.head.appendChild(script);
        });
      }
    })().catch((error) => { assessmentScripts = null; throw error; });
    return assessmentScripts;
  }

  async function assessmentPanel(classId) {
    let panel = assessmentPanels.get(classId);
    if (panel) return panel;
    await loadAssessment();
    panel = assessmentPanels.get(classId);
    if (!panel) {
      panel = window.Archive2ClinicAssessment.create({
        request: ({ path, method, body, headers }) => request(`/${path}`, method, { body, headers, timeoutMs: method === "POST" ? 120000 : 45000 }),
        archive2Core: window.Archive2Core,
        onChange: () => {
          if (S.ctx?.active?.() && S.classId === classId) draw();
        },
      });
      assessmentPanels.set(classId, panel);
    }
    return panel;
  }

  function mountAssessment(host) {
    const region = host.querySelector("[data-cl-assessment-panel]");
    if (!region) return;
    const panel = assessmentPanels.get(S.classId);
    if (!panel) return;
    region.innerHTML = panel.render(S.classId);
    panel.bind(region, S.classId);
  }

  async function showAssessmentResults() {
    const classId = S.classId;
    try {
      const panel = await assessmentPanel(classId);
      if (S.classId !== classId || !S.ctx?.active?.()) return;
      draw();
      await panel.refresh(classId);
    } catch (error) {
      if (S.classId !== classId) return;
      S.message = error.message;
      draw();
    }
  }

  const remember = (key, value) => { try { if (value) localStorage.setItem(key, value); } catch { /* 저장이 막힌 환경 */ } };
  const recall = (key) => { try { return localStorage.getItem(key) || ""; } catch { return ""; } };

  const gradeOf = (row) => {
    const explicit = String(row?.grade || row?.grade_label || row?.class_grade || "").replace(/\s/g, "");
    return GRADES.includes(explicit) ? explicit : (String(row?.name || row?.class_name || "").match(/(?:중|고)[123]/)?.[0] || "");
  };
  const request = (route, method = "GET", options = {}) => {
    if (!window.Archive2Api?.request) return Promise.reject(Object.assign(new Error("api missing"), { requestNotSent: false }));
    return window.Archive2Api.request(route, options.body ?? null, method, options);
  };

  // ---- 주소 ----
  function readUrl() {
    const p = new URLSearchParams(location.search);
    // 주소에 반이 없다는 것은 "반을 아직 안 골랐다"다(뒤로 가기로 처음 화면에 돌아온 경우 포함).
    // 주소 인자 이름은 clinic_class/clinic_student다. class는 출제 내역(workspace readUrl)이 반 필터로 읽으므로 쓰지 않는다.
    S.classId = p.get("clinic_class") || "";
    S.studentId = S.classId ? p.get("clinic_student") || "" : "";
    S.by = p.get("by") === "set" ? "set" : "student";
    S.showOld = p.get("old") === "1";
    S.issue = Boolean(S.classId) && p.get("issue") === "1";
    const sessions = p.getAll("clinic_sessions");
    const assignmentIds = p.getAll("clinic_assignments");
    const examKeys = p.getAll("clinic_exams");
    const target = Number(p.get("clinic_target"));
    const allWrong = p.get("clinic_all") === "1";
    const input = { classId: S.classId, studentId: S.studentId, sessions, examKeys, assignmentIds, target, allWrong };
    if (S.issue && (input.studentId || sessions.length || examKeys.length || assignmentIds.length || allWrong || target)) {
      const key = JSON.stringify(input);
      if (S.prefill?.key !== key) {
        S.prefill = { key, ...input, applied: false };
        S.pick = null;
      }
    } else {
      S.prefill = null;
    }
  }
  function routeParams() {
    const out = {};
    if (S.classId) out.clinic_class = S.classId;
    if (S.classId && S.studentId) out.clinic_student = S.studentId;
    if (S.by === "set") out.by = "set";
    if (S.showOld) out.old = "1";
    if (S.classId && S.issue) out.issue = "1";
    if (S.classId === S.prefill?.classId && S.issue) {
      if (S.prefill.sessions.length) out.clinic_sessions = S.prefill.sessions;
      if (S.prefill.assignmentIds?.length) out.clinic_assignments = S.prefill.assignmentIds;
      if (S.prefill.examKeys.length) out.clinic_exams = S.prefill.examKeys;
      if (S.prefill.allWrong) out.clinic_all = "1";
      if (S.prefill.target) out.clinic_target = String(S.prefill.target);
    }
    return out;
  }
  const pushUrl = () => S.ctx?.urlState?.();
  const replaceUrl = () => S.ctx?.replaceUrlState?.();

  // ---- 자료 읽기 ----
  async function loadClasses() {
    if (S.classesState === "loading") return;
    S.classesState = "loading";
    S.classesKind = "";
    draw();
    try {
      const data = await request("/qr-classes");
      const rows = Array.isArray(data?.classes) ? data.classes : Array.isArray(data?.data) ? data.data : [];
      S.classes = rows.filter((row) => String(row?.id ?? "").trim()).map((row) => ({
        id: String(row.id), name: String(row.name || row.class_name || "").trim() || "이름 없는 반", grade: gradeOf(row),
      })).sort((a, b) => {
        const rank = (grade) => (GRADES.indexOf(grade) < 0 ? 99 : GRADES.indexOf(grade));
        return rank(a.grade) - rank(b.grade) || a.name.localeCompare(b.name, "ko");
      });
      S.classesState = "ready";
      // 기억해 둔 반이 이제 없으면(반 정리 등) 고르지 않은 상태로 둔다.
      if (S.classId && !S.classes.some((cls) => cls.id === S.classId)) {
        S.classId = ""; S.studentId = "";
        if (S.ctx?.active?.()) replaceUrl();
      }
    } catch (error) {
      S.classesState = "error";
      S.classesKind = Model.errorKind(error);
    }
    if (S.ctx?.active?.()) {
      draw();
      ensureClassData();
    }
  }

  async function loadClass(classId, force = false) {
    const have = S.data.get(classId);
    if (!force && have && (have.state === "loading" || have.state === "ready")) return;
    const entry = { state: "loading", rows: [], roster: [], kind: "" };
    S.data.set(classId, entry);
    draw();
    const id = encodeURIComponent(classId);
    const [status, roster] = await Promise.allSettled([
      request(`/wrong-clinics/class-status?class_id=${id}`),
      request(`/class-exam-assignments/roster?class_id=${id}`),
    ]);
    if (S.data.get(classId) !== entry) return; // 다시 불러오는 중 새 요청이 이 자리를 차지했다
    if (status.status === "rejected") {
      entry.state = "error";
      entry.kind = Model.errorKind(status.reason);
    } else {
      entry.state = "ready";
      entry.rows = Model.flatten(status.value?.clinics);
      entry.roster = roster.status === "fulfilled" && Array.isArray(roster.value?.students) ? roster.value.students : [];
      entry.rosterFailed = roster.status === "rejected";
    }
    if (S.ctx?.active?.() && S.classId === classId) draw();
  }

  function ensureClassData() {
    if (S.classesState === "idle") { loadClasses(); return; }
    if (S.classId && S.classesState === "ready") {
      if (S.issue) loadIssueData(S.classId); else loadClass(S.classId);
    }
  }

  // ---- 그리기 ----
  const dateText = (date) => (date ? date.slice(2).replace(/-/g, ".") : "날짜 없음");
  const statusMarkup = (row) => (row.submitted
    ? `<span class="cl-pill status-done">제출 완료${row.wrongCount ? ` · 오답 ${row.wrongCount}개 체크` : ""}</span>`
    : '<span class="cl-pill status-pending">미제출</span>');

  function problemState(kind, retryAttr, what) {
    if (kind === "login") {
      return `<div class="cl-state" role="alert" data-cl-state="login"><p>선생님 계정으로 로그인하면 ${esc(what)}을 볼 수 있습니다.</p><p><a class="button-like primary" href="../apmath/" target="_blank" rel="noopener">선생님 로그인</a> <button type="button" ${retryAttr}>다시 불러오기</button></p></div>`;
    }
    if (kind === "forbidden") {
      return `<div class="cl-state" role="alert" data-cl-state="forbidden"><p>이 반의 ${esc(what)}을 볼 권한이 없습니다.</p><p><button type="button" ${retryAttr}>다시 불러오기</button></p></div>`;
    }
    return `<div class="cl-state" role="alert" data-cl-state="failed"><p>${esc(what)}을 불러오지 못했습니다. 연결을 확인하고 다시 불러와 주세요.</p><p><button type="button" ${retryAttr}>다시 불러오기</button></p></div>`;
  }

  function classChips() {
    if (S.classesState === "loading" || S.classesState === "idle") return '<p class="muted cl-note">반 목록을 불러오는 중…</p>';
    if (S.classesState === "error") return problemState(S.classesKind, 'data-cl="retry-classes"', "반 목록");
    if (!S.classes.length) return '<p class="muted cl-note">담당 반이 없습니다.</p>';
    return `<div class="cl-chips" role="group" aria-label="반 고르기">${S.classes.map((cls) =>
      `<button type="button" class="cl-chip" data-cl="class" data-id="${esc(cls.id)}" aria-pressed="${cls.id === S.classId}">${esc(cls.name)}</button>`).join("")}</div>`;
  }

  function rowActions(row, withDelete = true, withOutput = true) {
    if (!row.packetKey) return withOutput ? '<span class="muted cl-note">문제지 열기는 서버 갱신 뒤에 됩니다.</span>' : "";
    const link = (mode, label, cls = "") =>
      `<a class="button-like small ${cls}" href="${esc(Model.packetUrl(row.packetKey, mode))}" target="_blank" rel="noopener" data-cl-open="${mode}">${label}</a>`;
    const outputs = withOutput ? `${link("exam", "문제")}${link("ans", "정답")}${link("sol", "해설", "primary")}` : "";
    return `${outputs}${withDelete
      ? `<button type="button" class="small danger" data-cl="delete" data-key="${esc(row.packetKey)}" ${S.busyKey === row.packetKey ? "disabled" : ""} aria-label="${esc(row.title)} 삭제">삭제</button>` : ""}`;
  }

  function studentDetail(entry, view) {
    const student = view.students.find((s) => s.id === S.studentId);
    if (!student) return '<div class="cl-empty">왼쪽에서 학생을 고르세요.</div>';
    const all = Model.studentRows(view.visible, student.id, "all");
    const rows = Model.studentRows(view.visible, student.id, S.filter);
    const count = (name) => Model.studentRows(view.visible, student.id, name).length;
    const tabs = [["all", "모든 상태"], ["pending", "미제출"], ["submitted", "제출 완료"]].map(([key, label]) =>
      `<button type="button" class="cl-tab" data-cl="filter" data-filter="${key}" aria-pressed="${S.filter === key}">${label}<span class="cl-count">${count(key)}</span></button>`).join("");
    const list = rows.length ? rows.map((row) => `<div class="cl-row" data-cl-packet="${esc(row.packetId)}">
        <div class="cl-line">${esc(row.title)}</div>
        <div class="cl-meta"><span class="cl-pill">${esc(Model.scopeLabel(row.mode))}</span><span class="cl-pill">출제 ${esc(row.date || "날짜 없음")}</span><span class="cl-pill status-done">${row.itemCount}문항</span>${statusMarkup(row)}</div>
        <div class="cl-actions">${rowActions(row)}</div></div>`).join("")
      : `<div class="cl-empty">${all.length ? "선택한 조건에 맞는 클리닉이 없습니다." : "이 학생에게 낸 클리닉이 없습니다."}</div>`;
    return `<div class="cl-detail-head"><button type="button" class="small cl-back" data-cl="back">학생 목록</button><h2>${esc(student.name)}</h2></div>
      <div class="cl-tabs" role="group" aria-label="상태 거르기">${tabs}</div>
      <div class="cl-list">${list}</div>`;
  }

  function studentList(view) {
    if (!view.students.length) return '<div class="cl-empty">이 반에 학생이 없습니다.</div>';
    return `<ul class="cl-students" aria-label="학생 목록">${view.students.map((s) => {
      const line = s.total
        ? `${dateText(s.lastDate)} · 안 푼 것 ${s.pending} · 오답 체크 ${s.wrong}`
        : "낸 클리닉 없음";
      return `<li><button type="button" class="cl-student" data-cl="student" data-id="${esc(s.id)}" aria-pressed="${s.id === S.studentId}">
        <span class="cl-student-name">${esc(s.name)}</span><span class="cl-student-meta">${esc(line)}</span>
        ${s.pending ? `<span class="cl-badge" aria-label="안 푼 것 ${s.pending}">${s.pending}</span>` : ""}</button></li>`;
    }).join("")}</ul>`;
  }

  function setList(view) {
    const sets = Model.groupBySet(view.visible);
    if (!sets.length) return `<div class="cl-empty">${view.oldCount ? "최근 1달 안에 낸 클리닉이 없습니다." : "이 반에 낸 클리닉이 없습니다."}</div>`;
    return `<div class="cl-list">${sets.map((set) => {
      const open = S.expanded.has(set.setId);
      const commonPrint = Model.commonPrintUrl(set);
      const commonLink = (mode, label, cls = "") =>
        `<a class="button-like small ${cls}" href="${esc(Model.commonPrintUrl(set, mode))}" target="_blank" rel="noopener">${label}</a>`;
      const commonAction = commonPrint
        ? `<div class="cl-common-print">${commonLink("exam", "이름 없이 공통 인쇄", "primary")}${commonLink("ans", "공통 정답")}${commonLink("sol", "공통 해설")}</div>`
        : "";
      const body = open ? `<ul class="cl-set-students">${set.students.map((row) => `<li class="cl-set-student">
          <span class="cl-set-name">${esc(row.studentName)}</span>${statusMarkup(row)}
          <span class="cl-actions">${rowActions(row, true, !commonPrint)}</span></li>`).join("")}</ul>` : "";
      return `<div class="cl-row cl-set" data-cl-set="${esc(set.setId)}">
        <button type="button" class="cl-set-head" data-cl="expand" data-set="${esc(set.setId)}" aria-expanded="${open}">
          <span class="cl-line">${esc(set.title)}</span>
          <span class="cl-meta"><span class="cl-pill">${esc(Model.scopeLabel(set.mode))}</span><span class="cl-pill">출제 ${esc(set.date || "날짜 없음")}</span><span class="cl-pill">대상 ${set.targetCount}명</span><span class="cl-pill ${set.submittedCount === set.targetCount ? "status-done" : "status-pending"}">제출 ${set.submittedCount}명</span></span>
        </button>${commonAction}${body}</div>`;
    }).join("")}</div>`;
  }

  function periodNote(view) {
    if (!view.oldCount) return "";
    return `<p class="muted cl-note" data-cl-old>${S.showOld ? `${OLD_NOTICE} ${view.oldCount}건도 함께 보고 있습니다` : `${OLD_NOTICE} ${view.oldCount}건은 숨겼습니다`} · <button type="button" class="small cl-link" data-cl="old">${S.showOld ? "숨기기" : "보기"}</button></p>`;
  }

  function classBody() {
    const entry = S.data.get(S.classId);
    if (!entry || entry.state === "loading") return '<p class="muted cl-note" role="status">클리닉을 불러오는 중…</p>';
    if (entry.state === "error") return problemState(entry.kind, 'data-cl="reload"', "클리닉");
    const period = Model.filterByPeriod(entry.rows, { showOld: S.showOld, today: Model.todayKst() });
    const view = {
      visible: period.rows, oldCount: period.oldCount,
      students: Model.summarizeStudents(entry.roster, period.rows),
    };
    const reload = '<button type="button" class="small" data-cl="reload">새로 고침</button>';
    const switcher = `<div class="cl-tabs cl-by" role="group" aria-label="보기 방식">
        <button type="button" class="cl-tab" data-cl="by" data-by="student" aria-pressed="${S.by === "student"}">학생별</button>
        <button type="button" class="cl-tab" data-cl="by" data-by="set" aria-pressed="${S.by === "set"}">출제별</button>${reload}</div>`;
    const warn = entry.rosterFailed ? '<p class="muted cl-note">반 명단을 못 받아 클리닉이 있는 학생만 보입니다.</p>' : "";
    if (S.by === "set") return `${switcher}${periodNote(view)}${warn}${setList(view)}`;
    return `${switcher}${periodNote(view)}${warn}<div class="cl-split" data-step="${S.studentId ? "detail" : "list"}">
        <nav class="cl-pane cl-pane-students">${studentList(view)}</nav>
        <section class="cl-pane cl-pane-detail" aria-live="polite">${studentDetail(entry, view)}</section></div>`;
  }

  // ---- 출제 단계 ----
  // 반 -> 받을 학생 -> 시험 -> [학생별 | 반 공통] -> 요약 -> 미리보기 -> "n명에게 출제" 한 번.
  // 오답 모으기·payload·요청 본문은 ClinicIssueCore(APMS 출력 센터와 같은 한 벌), 요약은 Model.issuePlan이 만든다.
  function newPick(classId) {
    return {
      classId, students: new Set(), exams: new Set(), mode: "student", showMore: false,
      title: "", titleEdited: false, previewId: "", previewOpen: false, busy: false, error: "", examFiles: null, prefillWarning: "", autoRecommend: false, assessmentDate: Model.todayKst(), assessmentOff: new Set(), assessmentLoading: false,
      recommendation: { mode: "none", count: 1, target: 20, customTarget: 20, selectionBasis: "wrong_type", status: "idle", requestId: 0, itemsByStudent: {}, verifiedByKey: {}, failedIds: [], needByStudent: {}, summary: "" },
    };
  }
  function pick() {
    if (!S.pick || S.pick.classId !== S.classId) S.pick = newPick(S.classId);
    return S.pick;
  }

  function resetRecommendations(p) {
    p.assessmentOff.clear();
    const old = p.recommendation;
    p.recommendation = {
      mode: old.mode, count: old.count, target: old.target, customTarget: old.customTarget, selectionBasis: old.selectionBasis || "wrong_type",
      status: "idle", requestId: old.requestId + 1, itemsByStudent: {}, verifiedByKey: {}, failedIds: [], needByStudent: {}, summary: "",
    };
  }

  async function loadIssueData(classId, force = false) {
    const have = S.issueData.get(classId);
    if (!force && have && (have.state === "loading" || have.state === "ready")) return;
    const entry = { state: "loading", db: null, kind: "" };
    S.issueData.set(classId, entry);
    draw();
    try {
      const res = await request(`/exam-sessions/by-class?class=${encodeURIComponent(classId)}`);
      entry.db = Model.buildIssueDb({ classId, classes: S.classes, byClass: res });
      entry.state = "ready";
    } catch (error) {
      entry.state = "error";
      entry.kind = Model.errorKind(error);
    }
    if (S.issueData.get(classId) !== entry) return;
    if (S.ctx?.active?.() && S.classId === classId && S.issue) draw();
  }

  // 학년 자료(by-grade). 기간은 출제 시험 목록 창(기본 1달, 더 보기면 45일)과 같고, 창이 바뀌면 다시 받는다.
  // 주소 모양·응답 검사는 APMS clinicPrintRefreshGradeClinicData와 같다(Model.gradeRoute/buildGradeData).
  async function loadGradeData(classId, more, force = false) {
    const have = S.gradeData.get(classId);
    if (!force && have && have.more === Boolean(more) && (have.status === "loading" || have.status === "ready")) return;
    const cls = S.classes.find((item) => item.id === classId);
    const range = Model.examWindow(Model.todayKst(), Boolean(more));
    const entry = { status: "loading", more: Boolean(more), kind: "", ...range };
    S.gradeData.set(classId, entry);
    draw();
    if (!cls?.grade) {
      Object.assign(entry, { status: "error", kind: "no-grade" });
    } else {
      try {
        const res = await request(Model.gradeRoute(classId, cls.grade, range), "GET", { timeoutMs: 60000 });
        if (S.gradeData.get(classId) !== entry) return;
        S.gradeData.set(classId, { ...Model.buildGradeData(res, range), more: Boolean(more), kind: "" });
      } catch (error) {
        if (S.gradeData.get(classId) !== entry) return;
        Object.assign(entry, { status: "error", kind: error?.badResponse ? "failed" : Model.errorKind(error) });
      }
    }
    if (S.ctx?.active?.() && S.classId === classId && S.issue) draw();
  }
  function ensureGradeData() {
    const p = pick();
    if (p.mode === "grade" && S.classId) loadGradeData(S.classId, p.showMore);
  }
  const gradeEntry = () => {
    const g = S.gradeData.get(S.classId);
    return g && g.more === Boolean(pick().showMore) ? g : null;
  };

  // 학생별·반 공통은 반 자료만, 학년 공통은 학년 자료를 ctx.gradeData에 얹는다(APMS 출력 센터가 공용 모듈에 주는 모양과 같다).
  function issueCtx(entry) {
    if (pick().mode !== "grade") return { db: entry.db, now: () => new Date() };
    const g = gradeEntry() || { status: "loading" };
    return { db: Model.withGradeClasses(entry.db, g, S.classId), gradeData: new Map([[S.classId, g]]), now: () => new Date() };
  }

  let recommendationCatalogPromise = null;
  let recommendationScriptPromise = null;
  let recommendationCatalog = null;
  const recommendationTypeCache = new WeakMap();
  const recommendationKey = (studentId, questionUid) => JSON.stringify([String(studentId || ""), String(questionUid || "")]);

  function loadRecommendationScript() {
    if (window.ClinicRecommendations?.build) return Promise.resolve(window.ClinicRecommendations);
    if (!recommendationScriptPromise) recommendationScriptPromise = new Promise((resolve, reject) => {
      const script = document.createElement("script");
      const timeout = setTimeout(() => { script.remove(); reject(new Error("유사 문항 계산 파일을 불러오지 못했습니다.")); }, 20000);
      script.src = new URL("../apmath/js/clinic-recommendations.js?v=20261129-clinic-recommendations-1", document.baseURI).href;
      script.onload = () => { clearTimeout(timeout); window.ClinicRecommendations?.build ? resolve(window.ClinicRecommendations) : reject(new Error("유사 문항 계산 파일을 초기화하지 못했습니다.")); };
      script.onerror = () => { clearTimeout(timeout); script.remove(); reject(new Error("유사 문항 계산 파일을 불러오지 못했습니다.")); };
      document.head.appendChild(script);
    }).catch((error) => { recommendationScriptPromise = null; throw error; });
    return recommendationScriptPromise;
  }

  async function loadRecommendationCatalog() {
    if (recommendationCatalog) return recommendationCatalog;
    if (!recommendationCatalogPromise) recommendationCatalogPromise = (async () => {
      const canonical = window.Archive2Canonical;
      if (!canonical?.loadInputBundle || !canonical?.resolveCatalog) throw new Error("Archive 2.0 후보 목록을 불러오지 못했습니다.");
      const baseUrl = new URL("./", location.href).href;
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 95000);
      let bundle;
      try {
        bundle = await canonical.loadInputBundle(async (url) => {
          const response = await fetch(url, { cache: "no-cache", signal: controller.signal });
          if (!response.ok) throw new Error(`후보 자료를 받지 못했습니다 (${response.status}).`);
          return response;
        }, baseUrl);
      } catch (error) {
        if (controller.signal.aborted) throw new Error("Archive 2.0 후보 목록을 불러오는 시간이 초과되었습니다.");
        throw error;
      } finally {
        clearTimeout(timeout);
        controller.abort();
      }
      const catalog = canonical.resolveCatalog({ versionBundle: bundle });
      if (!Array.isArray(catalog?.records) || !catalog.records.length) throw new Error("Archive 2.0 추천 후보 목록이 비어 있습니다.");
      recommendationCatalog = { catalog, records: catalog.records, projectionVersion: bundle.projectionVersion };
      return recommendationCatalog;
    })().catch((error) => { recommendationCatalogPromise = null; throw error; });
    return recommendationCatalogPromise;
  }

  function prepareRecommendationRecords(records) {
    const fields = [...new Set([...(window.Archive2Core?.META_FIELDS || []), ...(window.Archive2Core?.OPTIONAL_METADATA_FIELDS || [])])];
    return records.map((record) => {
      const canonicalMeta = record.canonicalMeta && typeof record.canonicalMeta === "object" ? { ...record.canonicalMeta } : {};
      for (const field of fields) if (Object.prototype.hasOwnProperty.call(record, field)) canonicalMeta[field] = record[field];
      return { ...record, canonicalMeta, canonicalMetaFields: fields };
    });
  }

  function typeLadderFor(catalog, records, targetGrade, recommendations) {
    let cached = recommendationTypeCache.get(catalog.records);
    if (!cached) {
      const prepared = prepareRecommendationRecords(records);
      const unified = window.Archive2UnifiedUnits.buildIndex(prepared, { projectionPolicy: catalog.catalog.projectionPolicy });
      cached = { prepared, unified, indexes: new Map() };
      recommendationTypeCache.set(catalog.records, cached);
    }
    const key = String(targetGrade || "");
    if (!cached.indexes.has(key)) {
      const index = window.Archive2Derive.buildDeriveIndex(cached.prepared, {
        unified: cached.unified,
        projectionPolicy: catalog.catalog.projectionPolicy,
        eligible: (record) => recommendations.typeLadderEligible(record, window.Archive2Core, targetGrade),
      });
      cached.indexes.set(key, index);
    }
    const index = cached.indexes.get(key);
    return {
      baseInfo(uid) {
        const candidate = index.byUid.get(String(uid || ""));
        return candidate && candidate.ck ? { typed: Boolean(candidate.tpl || candidate.pt) } : null;
      },
      derive(baseUids, options = {}) {
        const result = window.Archive2Derive.deriveFromPaper(baseUids, {
          typeMode: "same", level: "same", sources: "all", includeBlank: true,
          seed: options.seed, exclude: options.exclude,
        }, index);
        return { picks: (result.perItem || []).filter((row) => row.pickedUid), summary: result.summary };
      },
    };
  }

  function findRecommendationRecord(candidate, catalog) {
    const file = String(candidate?.sourceArchiveFile || candidate?.sourceFile || "").replace(/\\/g, "/").replace(/^\/+/, "");
    const ordinal = Number(candidate?.sourceQuestionOrdinal);
    const rows = catalog.records.filter((record) => String(record.questionUid || "") === String(candidate?.sourceQuestionUid || "")
      && String(record.sourceFile || "").replace(/\\/g, "/").replace(/^\/+/, "") === file
      && Number(record.sourceOrdinal) === ordinal);
    if (rows.length !== 1) throw new Error("후보 UID와 원본 파일·문항 위치가 일치하지 않습니다.");
    const record = rows[0];
    if (record.identityStatus !== "VERIFIED" || record.sourceIntegrityStatus !== "VERIFIED" || record.sourceStatus !== "VERIFIED") {
      throw new Error("후보 원본 identity 또는 무결성을 확인할 수 없습니다.");
    }
    if (candidate.sourceFingerprint && String(candidate.sourceFingerprint) !== String(record.sourceFingerprint || "")) throw new Error("후보 원본 fingerprint가 현재 자료와 다릅니다.");
    return record;
  }

  async function restoreRecommendationSources(records, catalog) {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 90000);
    try {
      return await window.Archive2Source.restore(records, catalog, {
        baseUrl: new URL("./", location.href).href,
        requireSourceHash: true,
        fetcher: (url) => fetch(url, { signal: controller.signal }),
      });
    } catch (error) {
      if (controller.signal.aborted) throw new Error("추천 문항 원본 확인 시간이 초과되었습니다.");
      throw error;
    } finally {
      clearTimeout(timeout);
      controller.abort();
    }
  }

  function selectedRecommendationHistory(ctx, examKeys, assignmentIdsByExamKey) {
    const core = Core();
    const scope = { assignmentIdsByExamKey };
    const groups = examKeys.flatMap((key) => core.getSessionsForExamGroup(ctx, S.classId, key, scope));
    const sessions = [...new Map(groups.filter((row) => row?.id).map((row) => [String(row.id), row])).values()];
    const sessionIds = new Set(sessions.map((row) => String(row.id)));
    const assignmentIds = new Set(sessions.map((row) => String(row.assignment_id || "")).filter(Boolean));
    return {
      sessions,
      resultItems: (ctx.db.assessment_result_items || []).filter((row) => sessionIds.has(String(row.session_id || ""))),
      assignmentQuestions: (ctx.db.class_exam_assignment_questions || []).filter((row) => assignmentIds.has(String(row.assignment_id || ""))),
      wrongAnswers: (ctx.db.wrong_answers || []).filter((row) => sessionIds.has(String(row.session_id || ""))),
    };
  }

  async function generateRecommendations() {
    const p = pick();
    const entry = S.issueData.get(S.classId);
    if (p.recommendation.status === "loading" || p.mode !== "student" || entry?.state !== "ready") return;
    const initialView = issueView(entry);
    if (!initialView.plan.canIssue) return;
    const mode = p.recommendation.mode;
    const value = Math.floor(Number(mode === "target"
      ? (p.recommendation.target === "custom" ? p.recommendation.customTarget : p.recommendation.target)
      : p.recommendation.count));
    if (!(value > 0) || value > 400) {
      p.recommendation.status = "error";
      p.recommendation.summary = "유사 문항 수는 1~400 사이의 정수로 입력해 주세요.";
      draw();
      return;
    }
    p.assessmentOff.clear();
    const token = p.recommendation.requestId + 1;
    p.recommendation = { ...p.recommendation, indexVersion: "", status: "loading", requestId: token, itemsByStudent: {}, verifiedByKey: {}, failedIds: [], summary: "후보 목록을 준비하는 중…" };
    draw();
    const current = () => S.pick === p && p.recommendation.requestId === token && S.issue && S.classId === p.classId;
    try {
      const recommendations = await loadRecommendationScript();
      const candidateCatalog = await loadRecommendationCatalog();
      if (!current()) return;
      if (!window.Archive2Source?.restore) throw new Error("원본 확인기를 불러오지 못했습니다.");
      const view = issueView(entry);
      const plan = view.plan;
      const selectedIds = plan.recipients;
      const wrongRows = plan.payload.students.map((row) => ({ studentId: row.studentId, wrongItems: row.wrongItems || [] }));
      const targets = mode === "target"
        ? Core().planBatchTargets(value, wrongRows, selectedIds).filter((row) => row.kind === "need").map((row) => ({ studentId: row.studentId, need: row.need }))
        : wrongRows.filter((row) => selectedIds.includes(String(row.studentId))).map((row) => ({ studentId: String(row.studentId), need: Math.min(400, row.wrongItems.length * value) }));
      const activeTargets = targets.filter((row) => row.need > 0);
      p.recommendation.needByStudent = Object.fromEntries(activeTargets.map((row) => [row.studentId, row.need]));
      if (!activeTargets.length) {
        p.recommendation.status = "ready";
        p.recommendation.summary = mode === "target" ? `모든 대상이 이미 ${value}문항 이상이라 유사 문항을 추가하지 않았습니다.` : "유사 문항을 추가할 학생이 없습니다.";
        draw();
        return;
      }
      const history = selectedRecommendationHistory(issueCtx(entry), view.examKeys, p.assignmentIdsByExamKey);
      const candidateRecords = prepareRecommendationRecords(candidateCatalog.records);
      const grade = String(view.cls?.grade || "");
      const selectionBasis = p.recommendation.selectionBasis === "concept_path" ? "concept_path" : "wrong_type";
      const typeLadder = selectionBasis === "wrong_type" ? typeLadderFor(candidateCatalog, candidateRecords, grade, recommendations) : null;
      const baseInput = {
        ...history,
        studentIds: activeTargets.map((row) => row.studentId),
        candidateRecords,
        archive2Core: window.Archive2Core,
        canonicalAuthority: candidateCatalog.catalog.canonicalAuthority,
        targetGrade: grade,
        selectionBasis,
        ...(typeLadder ? { typeLadder } : {}),
        evidenceSessionIds: history.sessions.map((row) => String(row.id)),
        coverage: { scope: "class", from: "", to: "", limited: true, sessionLimit: 200 },
        asOf: new Date().toISOString(),
      };
      const groups = [];
      const failures = [];
      for (let i = 0; i < activeTargets.length; i++) {
        if (!current()) return;
        const target = activeTargets[i];
        p.recommendation.summary = `유사 문항을 고르는 중… ${i + 1}/${activeTargets.length}명`;
        draw();
        try {
          const recommendationOptions = {
            countPerStudent: target.need,
            ...(mode === "per-wrong" ? { maxPerBaseQuestion: value } : {}),
          };
          const result = recommendations.build({ ...baseInput, studentIds: [target.studentId], countPerStudent: target.need, recommendationOptions });
          if (!result || ["error", "failed", "invalid_options"].includes(result.status) || (Array.isArray(result.errors) && result.errors.length)) {
            throw new Error(result?.errors?.[0]?.message || "추천 조건을 확인하지 못했습니다.");
          }
          const group = (result.candidates || []).find((row) => String(row.studentId) === target.studentId);
          groups.push(group || { studentId: target.studentId, items: [], shortfall: target.need });
        } catch (error) {
          failures.push(target.studentId);
          groups.push({ studentId: target.studentId, items: [], shortfall: target.need, error: String(error?.message || error) });
        }
        await new Promise((resolve) => setTimeout(resolve, 0));
      }
      const verifiedByKey = {};
      const itemsByStudent = {};
      const failedIds = [...failures];
      for (let i = 0; i < groups.length; i++) {
        if (!current()) return;
        const group = groups[i];
        const studentId = String(group.studentId || "");
        const candidates = Array.isArray(group.items) ? group.items : [];
        p.recommendation.summary = `문항 원본을 확인하는 중… ${i + 1}/${groups.length}명`;
        draw();
        try {
          const records = candidates.map((candidate) => findRecommendationRecord(candidate, candidateCatalog));
          const restored = await restoreRecommendationSources(records, candidateCatalog.catalog);
          if (!Array.isArray(restored) || restored.length !== candidates.length) throw new Error("추천 문항 원본 확인이 완료되지 않았습니다.");
          candidates.forEach((candidate, index) => {
            const record = records[index];
            const key = recommendationKey(studentId, candidate.sourceQuestionUid);
            verifiedByKey[key] = { status: "VERIFIED", record, question: restored[index], projectionVersion: candidateCatalog.projectionVersion };
            if (!itemsByStudent[studentId]) itemsByStudent[studentId] = [];
            itemsByStudent[studentId].push(candidate);
          });
        } catch (error) {
          failedIds.push(studentId);
          itemsByStudent[studentId] = [];
        }
        await new Promise((resolve) => setTimeout(resolve, 0));
      }
      if (!current()) return;
      p.recommendation.indexVersion = candidateCatalog.catalog.indexVersion;
      p.recommendation.itemsByStudent = itemsByStudent;
      p.recommendation.verifiedByKey = verifiedByKey;
      p.recommendation.failedIds = [...new Set(failedIds)];
      const added = Object.values(itemsByStudent).reduce((sum, rows) => sum + rows.length, 0);
      const allStudentsFailed = activeTargets.length > 0 && p.recommendation.failedIds.length === activeTargets.length && added === 0;
      p.recommendation.status = allStudentsFailed ? "error" : "ready";
      p.recommendation.summary = allStudentsFailed
        ? "모든 학생의 유사 문항을 확인하지 못했습니다. 다시 고르거나 유사 문항을 넣지 않도록 바꿔 주세요."
        : added
        ? `유사 문항 ${added}개를 확인했습니다.${failedIds.length ? ` ${new Set(failedIds).size}명은 확인에 실패했습니다.` : ""}`
        : "확인할 유사 문항이 없었습니다. 틀린 문항만 출제할 수 있습니다.";
      draw();
    } catch (error) {
      if (!current()) return;
      p.recommendation.status = "error";
      p.recommendation.summary = `유사 문항을 확인하지 못했습니다. 틀린 문항만 출제할 수 있습니다. (${String(error?.message || error)})`;
      draw();
    }
  }

  // 고른 값 -> 화면에 필요한 것 전부(시험 목록, 학생별 오답 수, 출제 요약). 그릴 때마다 한 번 계산한다.
  function issueView(entry) {
    const core = Core(), p = pick(), ctx = issueCtx(entry);
    const cls = S.classes.find((item) => item.id === S.classId);
    const today = Model.todayKst();
    const grade = p.mode === "grade";
    const gradeReady = !grade || ctx.gradeData.get(S.classId)?.status === "ready";
    let groups = gradeReady ? core.getClassExamGroups(ctx, S.classId, grade ? "grade" : "class") : [];
    const students = (gradeReady ? (grade ? core.getGradeStudents(ctx, S.classId) : core.getClassStudents(ctx, S.classId)) : [])
      .map((s) => ({ id: String(s.id), name: String(s.name || "이름 없음"), classId: String(s.classId || S.classId), className: String(s.className || cls?.name || "") }));
    const prefill = S.prefill;
    const applyPrefill = prefill?.classId === S.classId && !prefill.applied && gradeReady;
    if (applyPrefill) {
      prefill.applied = true;
      const choices = Model.resolveIssuePrefill(groups, prefill);
      p.exams = new Set(choices.examKeys);
      p.assignmentIdsByExamKey = choices.assignmentIdsByExamKey || {};
      if (prefill.studentId) p.students.add(prefill.studentId);
      if (choices.scopeError) p.prefillWarning = "출제 정보가 일치하지 않아 시험을 선택하지 않았습니다. 결과 화면에서 다시 열어 주세요.";
      else if (choices.missing) p.prefillWarning = "일부 전달된 시험을 찾지 못했거나 문제 파일이 없습니다. 화면의 시험 선택을 확인해 주세요.";
      if (Number.isInteger(prefill.target) && prefill.target >= 1 && prefill.target <= 400) {
        p.recommendation.mode = "target";
        p.recommendation.target = [20, 30].includes(prefill.target) ? prefill.target : "custom";
        p.recommendation.customTarget = prefill.target;
        p.autoRecommend = Boolean(choices.examKeys.length);
      }
    }
    // 기준을 바꾸면 시험 열쇠 모양이 달라진다(학년은 날짜 없이 파일로 묶음). 같은 문제 파일의 시험을 이어서 고른다.
    if (gradeReady && p.examFiles) {
      p.exams = new Set(groups.filter((g) => g.archiveFile && p.examFiles.has(g.archiveFile)).map((g) => g.examKey));
      p.examFiles = null;
    }
    // 학년 자료를 받는 중에는 고른 값을 지우지 않는다(받고 나면 다시 맞춘다).
    if (gradeReady) {
      const valid = new Set(groups.map((g) => g.examKey));
      for (const key of [...p.exams]) if (!valid.has(key)) p.exams.delete(key);
      const known = new Set(students.map((s) => s.id));
      for (const id of [...p.students]) if (!known.has(id)) p.students.delete(id);
    }
    if (!grade && p.assignmentIdsByExamKey) {
      const scope = { assignmentIdsByExamKey: p.assignmentIdsByExamKey };
      groups = groups.map((group) => {
        const assignmentId = scope.assignmentIdsByExamKey[group.examKey];
        if (!assignmentId) return group;
        const sessions = core.getSessionsForExamGroup(ctx, S.classId, group.examKey, scope);
        const assignment = group.assignments.find((row) => String(row.id) === assignmentId);
        const wrongCount = sessions.reduce((sum, session) => sum + core.getWrongIdsBySession(ctx, session.id).length, 0);
        return { ...group, sessions, wrongCount, examTitle: assignment?.exam_title || sessions[0]?.exam_title || group.examTitle };
      });
    }
    const examKeys = groups.filter((g) => p.exams.has(g.examKey)).map((g) => g.examKey);
    const wrongRows = !examKeys.length ? []
      : grade ? core.buildGradeWrongSource(ctx, S.classId, examKeys).studentWrongItems
        : core.buildStudentWrongItems(ctx, S.classId, examKeys, [], { excludeEmpty: true, assignmentIdsByExamKey: p.assignmentIdsByExamKey });
    const wrongBy = new Map(wrongRows.map((row) => [String(row.studentId), row.wrongItems.length]));
    if (applyPrefill && prefill.allWrong) {
      p.students = new Set(students.filter((s) => wrongBy.get(s.id)).map((s) => s.id));
    }
    const gradeName = grade ? core.getClassGrade(ctx, S.classId) || cls?.grade || "" : "";
    if (!p.titleEdited) p.title = Model.defaultIssueTitle(grade ? `${gradeName || "학년"} 학년` : cls?.name, today);
    const plan = Model.issuePlan(core, ctx, S.classId, {
      mode: p.mode, examKeys, studentIds: students.filter((s) => p.students.has(s.id)).map((s) => s.id), title: p.title,
      assignmentIdsByExamKey: p.assignmentIdsByExamKey,
    });
    Model.appendIssueRecommendations(core, ctx, S.classId, plan, p.recommendation);
    if (!plan.recipients.includes(p.previewId)) p.previewId = plan.recipients[0] || "";
    const byClass = grade && plan.canIssue ? Model.gradeRecipientsByClass(core, ctx, S.classId, plan.recipients) : [];
    const gradeClassCount = grade && gradeReady ? core.getGradeClasses(ctx, S.classId).length : 0;
    return { cls, groups, recent: Model.recentExams(groups, { today, showMore: p.showMore }), students, wrongBy, examKeys, plan,
      grade, gradeState: grade ? ctx.gradeData.get(S.classId) : null, gradeName, gradeClassCount, byClass };
  }

  function gradeProblem(view) {
    const g = view.gradeState;
    if (!view.grade || g?.status === "ready") return "";
    if (g?.status === "error") {
      const why = g.kind === "no-grade" ? Model.issueReasonText("no-grade")
        : g.kind === "login" ? "학년 자료를 받지 못했습니다 · 로그인이 풀렸습니다. 다시 로그인한 뒤 다시 시도해 주세요."
          : g.kind === "forbidden" ? "학년 자료를 받지 못했습니다 · 이 반의 학년 자료를 볼 권한이 없습니다."
            : "학년 자료를 받지 못했습니다.";
      return `<div class="cl-state" role="alert" data-cl-grade-state="error"><p>${esc(why)}</p>${g.kind === "no-grade" ? "" : '<p><button type="button" data-cl="issue-grade-retry">다시 시도</button></p>'}</div>`;
    }
    return '<p class="muted cl-note" role="status" data-cl-grade-state="loading">학년 자료를 받는 중…</p>';
  }

  function issueStudents(view) {
    const p = pick();
    const problem = gradeProblem(view);
    if (problem) return problem;
    if (!view.students.length) return `<div class="cl-empty">${view.grade ? "이 학년에 재원 학생이 없습니다." : "이 반에 재원 학생이 없습니다."}</div>`;
    const pill = (s) => {
      const n = view.wrongBy.get(s.id) || 0;
      const on = p.students.has(s.id);
      return `<button type="button" class="cl-pick" data-cl="issue-student" data-id="${esc(s.id)}" aria-pressed="${on}">
        <span class="cl-pick-mark" aria-hidden="true">${on ? "✓" : ""}</span><span>${esc(s.name)}</span>${view.examKeys.length ? `<span class="cl-count${n ? " warn" : ""}">오답 ${n}</span>` : ""}</button>`;
    };
    let pills;
    if (view.grade) {
      // 학년 공통: 반마다 한 줄(반 이름 · 고른 수/전체). 우리 반이 맨 위.
      const classes = new Map();
      for (const s of view.students) {
        if (!classes.has(s.classId)) classes.set(s.classId, { id: s.classId, name: s.className || "반", rows: [] });
        classes.get(s.classId).rows.push(s);
      }
      const ordered = [...classes.values()].sort((a, b) => (a.id === S.classId ? -1 : b.id === S.classId ? 1 : a.name.localeCompare(b.name, "ko")));
      pills = ordered.map((c) => `<div class="cl-grade-class" data-cl-grade-class="${esc(c.id)}"><p class="cl-grade-class-head">${esc(c.name)}${c.id === S.classId ? " (이 반)" : ""} <span class="cl-count">${c.rows.filter((s) => p.students.has(s.id)).length}/${c.rows.length}</span></p>
        <div class="cl-picks" role="group" aria-label="${esc(c.name)} 학생">${c.rows.map(pill).join("")}</div></div>`).join("");
      pills = `<p class="cl-note" data-cl-grade-target>대상 학년 <b>${esc(view.gradeName || "학년")}</b> · 반 ${view.gradeClassCount}개 · 재원 ${view.students.length}명</p>${pills}`;
    } else {
      pills = `<div class="cl-picks" role="group" aria-label="받을 학생">${view.students.map(pill).join("")}</div>`;
    }
    return `<div class="cl-tabs cl-tight" role="group" aria-label="학생 한꺼번에 고르기">
        <button type="button" class="small" data-cl="issue-students-all">${view.grade ? "학년 전원" : "전원"}</button>
        ${view.grade ? '<button type="button" class="small" data-cl="issue-students-own">이 반만</button>' : ""}
        <button type="button" class="small" data-cl="issue-students-wrong" ${view.examKeys.length ? "" : "disabled"}>오답 있는 학생만</button>
        <button type="button" class="small" data-cl="issue-students-none" ${p.students.size ? "" : "disabled"}>모두 해제</button></div>
      ${pills}
      ${view.examKeys.length ? "" : '<p class="muted cl-note">시험을 고르면 학생마다 그 시험의 오답 수가 보입니다.</p>'}`;
  }

  function issueExams(view) {
    const p = pick();
    if (view.grade && view.gradeState?.status !== "ready") return gradeProblem(view);
    const { rows, moreCount } = view.recent;
    const recent = new Set(rows.map((g) => g.examKey));
    const shown = [...rows, ...view.groups.filter((g) => p.exams.has(g.examKey) && !recent.has(g.examKey))];
    const list = shown.length ? shown.map((g) => {
      const on = p.exams.has(g.examKey);
      const disabled = !g.printable;
      return `<label class="cl-exam${disabled ? " is-disabled" : ""}"><input type="checkbox" data-cl-exam value="${esc(g.examKey)}" ${on ? "checked" : ""} ${disabled ? "disabled" : ""}>
        <span class="cl-exam-body"><span class="cl-line">${esc(g.examTitle || "시험명 없음")}</span>
        <span class="cl-meta"><span class="cl-pill">${esc(dateText(g.examDate))}</span><span class="cl-pill">응시 ${Model.examTakers(g)}명</span><span class="cl-pill ${g.wrongCount ? "status-pending" : ""}">오답 ${g.wrongCount}</span>${disabled ? '<span class="cl-pill">문제 파일 없음 · 낼 수 없음</span>' : ""}</span></span></label>`;
    }).join("") : `<div class="cl-empty">${p.showMore ? "최근 1달 반 안에 본 시험이 없습니다." : "최근 1달 안에 본 시험이 없습니다."}</div>`;
    const span = p.showMore ? "최근 1달 반" : "최근 1달";
    const more = p.showMore
      ? ` · <button type="button" class="small cl-link" data-cl="issue-exams-more">1달만 보기</button>`
      : moreCount ? ` · <button type="button" class="small cl-link" data-cl="issue-exams-more">더 보기(1달 반까지 ${moreCount}개)</button>`
        // 학년 자료는 창만큼만 받으므로 몇 개가 더 있는지 미리 모른다. 누르면 45일 창으로 다시 받는다.
        : view.grade ? ' · <button type="button" class="small cl-link" data-cl="issue-exams-more">더 보기(1달 반까지)</button>' : "";
    const warning = p.prefillWarning ? `<p class="muted cl-note" role="status">${esc(p.prefillWarning)}</p>` : "";
    return `<p class="muted cl-note" data-cl-exam-span>${span} 시험${more}</p>${warning}<div class="cl-exams">${list}</div>`;
  }

  function issueRecommendations(view) {
    const p = pick();
    if (p.mode !== "student") return "";
    const r = p.recommendation;
    const quantity = r.mode === "per-wrong"
      ? `<label class="cl-rec-quantity">틀린 문항마다 <select data-cl-rec-count>${[1, 2, 3].map((n) => `<option value="${n}" ${Number(r.count) === n ? "selected" : ""}>${n}개</option>`).join("")}</select></label>`
      : r.mode === "target"
      ? `<label class="cl-rec-quantity">목표 <select data-cl-rec-target>${[20, 30, "custom"].map((n) => `<option value="${n}" ${String(r.target) === String(n) ? "selected" : ""}>${n === "custom" ? "직접 입력" : `${n}문항`}</option>`).join("")}</select></label>${r.target === "custom" ? `<label class="cl-rec-custom">직접 입력 <input type="number" min="1" max="400" step="1" data-cl-rec-custom value="${esc(r.customTarget || 20)}"></label>` : ""}`
        : "";
    const canBuild = view.plan.canIssue && r.mode !== "none" && r.status !== "loading";
    const button = r.mode === "none" ? "" : `<button type="button" class="small" data-cl="issue-recommendations" ${canBuild ? "" : "disabled"}>${r.status === "ready" ? "다시 고르기" : "유사 문항 고르기"}</button>`;
    const status = r.summary && r.status !== "ready" ? `<p class="muted cl-note" role="status" data-cl-rec-status>${esc(r.summary)}</p>`
      : r.mode !== "none" && !view.plan.canIssue ? '<p class="muted cl-note">학생과 시험을 고르면 유사 문항을 고를 수 있습니다.</p>' : "";
    const advanced = r.mode === "none" ? "" : `<details class="cl-rec-advanced"><summary>고급 기준</summary><label>유사 문항 기준 <select data-cl-rec-basis><option value="wrong_type" ${r.selectionBasis !== "concept_path" ? "selected" : ""}>틀린 유형 (기본)</option><option value="concept_path" ${r.selectionBasis === "concept_path" ? "selected" : ""}>개념 경로</option></select></label></details>`;
    return `<div class="cl-rec-box"><label class="cl-rec-mode">유사 문항 <select data-cl-rec-mode><option value="none" ${r.mode === "none" ? "selected" : ""}>넣지 않음</option><option value="per-wrong" ${r.mode === "per-wrong" ? "selected" : ""}>틀린 문항마다</option><option value="target" ${r.mode === "target" ? "selected" : ""}>목표 문항까지 채우기</option></select></label>${quantity}${button}${advanced}${status}</div>`;
  }

  function assessmentSelections(view, p) {
    return view.students.map((student) => ({
      student,
      items: p.students.has(student.id) ? (p.recommendation.itemsByStudent[student.id] || []).map((candidate) => {
        const key = recommendationKey(student.id, candidate.sourceQuestionUid);
        return { key, candidate, verification: p.recommendation.verifiedByKey[key] };
      }).filter((item) => item.verification?.status === "VERIFIED" && item.verification.question) : [],
    })).filter((row) => row.items.length);
  }

  function assessmentForm(view) {
    const p = pick();
    const assessment = assessmentPanels.get(S.classId);
    const groups = p.mode === "student" && p.recommendation.status === "ready" ? assessmentSelections(view, p) : [];
    const active = groups.reduce((sum, row) => sum + row.items.filter((item) => !p.assessmentOff.has(item.key)).length, 0);
    const state = assessment?.state;
    const canPrepare = active > 0 && Boolean(view.cls?.grade) && !p.assessmentLoading && !state?.busy &&
      (!state?.plan || state.result?.status === "ASSIGNED");
    return `<h3>보충시험 배정 · 결과 확인</h3>
      <p class="muted cl-note">고른 유사 문항을 학생의 ‘내 시험지’에 배정합니다. OMR 제출 결과는 아래에서 확인합니다.</p>
      ${groups.length ? `<details class="cl-rec-advanced" data-cl-assessment-details ${p.assessmentDetailsOpen ? "open" : ""}><summary>시험 문항 고르기 · ${active}개 선택</summary>
        ${groups.map(({ student, items }) => `<fieldset><legend>${esc(student.name)}</legend>
          ${items.map(({ key, candidate, verification }) => `<label class="cl-exam"><input type="checkbox" data-cl-assessment-item value="${esc(key)}" ${p.assessmentOff.has(key) ? "" : "checked"}>
          <span>${esc(verification.question.examTitle || candidate.examTitle || candidate.sourceExamTitle || verification.record.sourceFile)} · ${esc(verification.record.sourceQuestionNo)}번</span></label>`).join("")}</fieldset>`).join("")}</details>
        <label class="cl-title-field">보충시험 날짜 <input type="date" data-cl-assessment-date value="${esc(p.assessmentDate)}"></label>
        <button type="button" class="small" data-cl="issue-assessment-prepare" ${canPrepare ? "" : "disabled"}>선택 문항 시험 배정 준비</button>`
        : '<p class="muted cl-note">학생별 오답과 유사 문항을 고르면 보충시험을 준비할 수 있습니다.</p>'}
      ${p.assessmentError ? `<p class="callout danger" role="alert">${esc(p.assessmentError)}</p>` : ""}
      ${assessment ? "" : '<button type="button" class="small" data-cl="assessment-results">보충시험 결과 보기</button>'}
      <div data-cl-assessment-panel></div>`;
  }

  async function prepareAssessment(view, p) {
    if (!view?.cls?.grade || p.assessmentLoading || p.mode !== "student" || p.recommendation.status !== "ready") return;
    const currentRecommendation = p.recommendation;
    const excluded = new Set(p.assessmentOff);
    const selections = assessmentSelections(view, p).map(({ student, items }) => ({
      studentId: student.id,
      studentName: student.name,
      classId: p.classId,
      className: view.cls.name,
      grade: view.cls.grade,
      items: items.filter(({ key }) => !excluded.has(key)).map(({ candidate, verification }) => ({
        candidate: {
          ...candidate,
          canonicalMeta: candidate.canonicalMeta || prepareRecommendationRecords([verification.record])[0].canonicalMeta,
          sourceContentVerificationStatus: "VERIFIED",
        },
        record: verification.record,
        question: verification.question,
      })),
    })).filter((row) => row.items.length);
    if (!selections.length) return;
    p.assessmentLoading = true;
    p.assessmentError = "";
    const title = String(p.title || "").trim();
    const examDate = p.assessmentDate;
    draw();
    try {
      const panel = await assessmentPanel(p.classId);
      const changedSelection = excluded.size !== p.assessmentOff.size || [...excluded].some((key) => !p.assessmentOff.has(key));
      if (p !== S.pick || p.classId !== S.classId || !S.issue || !S.ctx?.active?.() ||
          p.recommendation !== currentRecommendation || changedSelection ||
          p.assessmentDate !== examDate || String(p.title || "").trim() !== title) return;
      await panel.prepare({
        classId: p.classId, title, examDate, indexVersion: currentRecommendation.indexVersion, selections,
        recommendationOptions: { countPerStudent: Math.max(...selections.map((row) => row.items.length)), difficultyMode: "match_wrong", selectedDifficultyBuckets: [] },
        coverage: { scope: "class", selectionBasis: currentRecommendation.selectionBasis, limited: true },
      });
    } catch (error) {
      p.assessmentError = error.message;
    } finally {
      p.assessmentLoading = false;
      if (S.pick === p && S.ctx?.active?.()) draw();
    }
  }

  function issueSummary(view) {
    const { plan } = view;
    const p = pick();
    const skipped = plan.skipped.length
      ? `<p class="cl-note cl-skip" data-cl-skipped>오답이 없어 빠지는 학생 ${plan.skipped.length}명: ${plan.skipped.map((s) => esc(s.name)).join(", ")}</p>` : "";
    const per = plan.perStudent.length && plan.mode === "student"
      ? `<ul class="cl-per">${plan.perStudent.map((s) => {
        const showSimilar = p.recommendation.status === "ready" && p.recommendation.mode !== "none";
        const missing = Math.max(0, Number(p.recommendation.needByStudent[s.id] || 0) - Number(s.similarCount || 0));
        const count = showSimilar ? `틀린 ${s.wrongCount} + 유사 ${s.similarCount || 0} = ${s.count}${missing ? ` · 유사 부족 ${missing}` : ""}` : `${s.count}문항`;
        return `<li><span>${esc(s.name)}</span><span class="cl-count">${count}</span></li>`;
      }).join("")}</ul>`
      : plan.mode === "grade" && view.byClass.length
        ? `<ul class="cl-per" data-cl-by-class>${view.byClass.map((c) => `<li><span>${esc(c.className)}</span><span class="cl-count">${c.count}명</span></li>`).join("")}</ul>` : "";
    const head = !plan.canIssue
      ? `<p class="cl-note" data-cl-sum data-reason="${esc(plan.reason)}">${esc(Model.issueReasonText(plan.reason))}</p>`
      : plan.mode === "grade"
        ? `<p class="cl-sum" data-cl-sum data-students="${plan.recipients.length}" data-classes="${plan.classCount}" data-items="${plan.itemCount}"><b>${esc(view.gradeName || "학년")} ${plan.classCount}개 반 · 학생 ${plan.recipients.length}명</b>에게 갑니다 · 학년 공통 문항 ${plan.itemCount}개(중복 뺀 수)</p>`
        : `<p class="cl-sum" data-cl-sum data-students="${plan.recipients.length}" data-items="${plan.itemCount}"><b>학생 ${plan.recipients.length}명</b> · ${plan.mode === "student" ? `문항 합계 ${plan.itemCount}개` : `공통 문항 ${plan.itemCount}개`}</p>`;
    const err = p.error ? `<p class="callout danger" role="alert" data-cl-issue-error>${esc(p.error)}</p>` : "";
    return `${head}${skipped}${per}${p.recommendation.summary && p.recommendation.status === "ready" ? `<p class="muted cl-note" data-cl-rec-status>${esc(p.recommendation.summary)}</p>` : ""}${err}`;
  }

  function issuePreviewHead(view) {
    const p = pick();
    const { plan } = view;
    if (!plan.canIssue) return '<p class="muted cl-note">학생과 시험을 고르면 미리볼 수 있습니다.</p>';
    const select = plan.mode === "student" && plan.perStudent.length > 1
      ? `<label class="cl-preview-who">학생 <select data-cl-preview-student>${plan.perStudent.map((s) =>
        `<option value="${esc(s.id)}" ${s.id === p.previewId ? "selected" : ""}>${esc(s.name)} (${s.count}문항)</option>`).join("")}</select></label>` : "";
    const button = p.previewOpen ? "" : '<button type="button" class="small" data-cl="issue-preview">미리보기 열기</button>';
    return `<div class="cl-preview-bar">${select}${button}</div>`;
  }

  function issueButton(view) {
    const p = pick();
    const recommendation = p.recommendation || { mode: "none", status: "idle" };
    const needsRecommendation = view.plan.mode === "student" && recommendation.mode !== "none";
    const recommendationReady = !needsRecommendation || recommendation.status === "ready";
    const canSubmit = view.plan.canIssue && !p.busy && recommendationReady;
    const n = view.plan.recipients.length;
    const label = p.busy ? "출제하는 중…"
      : needsRecommendation && recommendation.status === "loading" ? "유사 문항을 확인하는 중…"
        : needsRecommendation && !recommendationReady ? "유사 문항 확인 필요"
          : view.plan.canIssue ? `${n}명에게 출제` : "출제";
    return `<button type="button" class="primary cl-issue-go" data-cl="issue-submit" ${canSubmit ? "" : "disabled"} aria-busy="${p.busy || (needsRecommendation && recommendation.status === "loading")}">${label}</button>`;
  }

  function drawIssueParts(root, view) {
    const set = (name, html) => { const el = root.querySelector(`[data-cl-part="${name}"]`); if (el) el.innerHTML = html; };
    const p = pick();
    set("students", issueStudents(view));
    set("exams", issueExams(view));
    set("recommendations", issueRecommendations(view));
    set("assessment", assessmentForm(view));
    mountAssessment(root);
    set("summary", issueSummary(view));
    set("preview-head", issuePreviewHead(view));
    set("submit", issueButton(view));
    root.querySelector('[data-cl-part="count-students"]').textContent = p.students.size ? `${p.students.size}명` : "";
    root.querySelector('[data-cl-part="count-exams"]').textContent = view.examKeys.length ? `${view.examKeys.length}개` : "";
    root.querySelectorAll("[data-cl-mode]").forEach((el) => el.setAttribute("aria-pressed", String(el.dataset.clMode === p.mode)));
    const title = root.querySelector("[data-cl-title]");
    if (title && document.activeElement !== title) title.value = p.title;
    const frame = root.querySelector("[data-cl-frame]");
    const wrap = root.querySelector('[data-cl-part="preview"]');
    if (wrap) wrap.hidden = !(p.previewOpen && view.plan.canIssue);
    if (p.previewOpen && view.plan.canIssue && !frame && wrap) {
      wrap.innerHTML = '<iframe data-cl-frame title="클리닉 미리보기" src="../apmath/wrong_print_engine.html?preview=1"></iframe>';
    }
    schedulePreview(view);
  }

  // 미리보기 iframe은 다시 그릴 때 지우지 않는다(지우면 엔진을 처음부터 다시 싣는다). 고른 값이 바뀌면 payload만 다시 보낸다.
  let previewTimer = 0, lastView = null;
  function schedulePreview(view) {
    lastView = view;
    clearTimeout(previewTimer);
    previewTimer = setTimeout(pushPreview, 150);
  }
  function pushPreview() {
    const frame = S.host?.querySelector("[data-cl-frame]");
    if (!frame?.contentWindow || !lastView?.plan?.canIssue) return;
    const payload = Model.previewPayload(lastView.plan, pick().previewId);
    if (payload) frame.contentWindow.postMessage({ type: "AP_PRINT_PREVIEW", payload }, location.origin);
  }
  window.addEventListener("message", (event) => {
    if (event.origin !== location.origin || event.data?.type !== "AP_PRINT_READY") return;
    const frame = S.host?.querySelector("[data-cl-frame]");
    if (frame && event.source === frame.contentWindow) pushPreview();
  });

  function drawIssue(host, tabs) {
    const entry = S.issueData.get(S.classId);
    const cls = S.classes.find((item) => item.id === S.classId);
    const head = `<div class="intro cl-intro"><div><h1>클리닉 · 출제</h1><p class="muted">받을 학생과 시험을 고르면 학생마다 자기 오답(또는 반·학년 공통 오답)으로 클리닉을 냅니다. 학생 포털 "클리닉"에 바로 보입니다.</p></div><div class="actions"><button type="button" data-cl="issue-close">보기로 돌아가기</button></div></div>`;
    const shell = (body) => `<div class="clinic-surface" data-cl-surface>${tabs}${head}<section class="panel cl-panel" aria-label="클리닉 출제">${classChips()}<h2 class="cl-class-title">${esc(cls?.name || "반을 고르세요")}</h2>${body}</section></div>`;
    if (!Core()) { host.innerHTML = shell('<div class="cl-state" role="alert"><p>출제 계산 파일을 받지 못했습니다. 새로고침해 주세요.</p></div>'); return; }
    if (S.classesState !== "ready") { host.innerHTML = shell(""); return; }
    if (!entry || entry.state === "loading") { host.innerHTML = shell('<p class="muted cl-note" role="status">시험 기록을 불러오는 중…</p>'); return; }
    if (entry.state === "error") { host.innerHTML = shell(problemState(entry.kind, 'data-cl="issue-reload"', "시험 기록")); return; }
    const view = issueView(entry);
    let root = host.querySelector("[data-cl-issue-root]");
    if (!root || root.dataset.cls !== S.classId) {
      host.innerHTML = shell(`<div class="cl-issue" data-cl-issue-root data-cls="${esc(S.classId)}">
        <div class="cl-issue-form">
          <section class="cl-step"><h3><span class="cl-step-no">1</span>무엇을</h3>
            <div class="cl-tabs" role="group" aria-label="출제 기준">
              <button type="button" class="cl-tab" data-cl="issue-mode" data-cl-mode="student">학생별 오답</button>
              <button type="button" class="cl-tab" data-cl="issue-mode" data-cl-mode="class">반 공통 오답</button>
              <button type="button" class="cl-tab" data-cl="issue-mode" data-cl-mode="grade">학년 공통 오답</button></div>
            <p class="muted cl-note">학생별: 학생마다 자기가 틀린 문항. 반 공통: 반 전체에서 틀린 문항을 모아 고른 학생 모두 같은 문항. 학년 공통: 같은 학년 모든 반에서 틀린 문항을 모아 고른 학생 모두 같은 문항.</p></section>
          <section class="cl-step"><h3><span class="cl-step-no">2</span>받을 학생 <span class="cl-step-val" data-cl-part="count-students"></span></h3><div data-cl-part="students"></div></section>
          <section class="cl-step"><h3><span class="cl-step-no">3</span>어느 시험의 오답 <span class="cl-step-val" data-cl-part="count-exams"></span></h3><div data-cl-part="exams"></div></section>
          <section class="cl-step" data-cl-part="recommendations"></section>
          <section class="cl-step"><h3><span class="cl-step-no">4</span>제목과 요약</h3>
            <label class="cl-title-field">제목 <input type="text" data-cl-title maxlength="80" autocomplete="off"></label>
            <div data-cl-part="summary" aria-live="polite"></div></section>
          <div class="cl-submit-bar" data-cl-part="submit"></div>
          <section class="cl-step" data-cl-part="assessment"></section>
        </div>
        <section class="cl-issue-preview" aria-label="미리보기"><h3><span class="cl-step-no">5</span>미리보기</h3>
          <div data-cl-part="preview-head"></div><div class="cl-preview-frame" data-cl-part="preview" hidden></div></section>
      </div>`);
      root = host.querySelector("[data-cl-issue-root]");
    } else {
      // 반 칩·제목 줄만 새로 그린다(폼·미리보기 iframe은 그대로).
      const chips = host.querySelector(".cl-panel > .cl-chips");
      if (chips) chips.outerHTML = classChips();
    }
    drawIssueParts(root, view);
    const p = pick();
    if (p.autoRecommend && view.plan.canIssue) {
      p.autoRecommend = false;
      const token = p.recommendation.requestId;
      queueMicrotask(() => {
        if (S.pick === p && S.issue && S.ctx?.active?.() && p.recommendation.requestId === token) generateRecommendations();
      });
    }
  }

  function openIssue() {
    if (!S.classId) return;
    const p = pick();
    // 학생 상세를 보다가 들어오면 그 학생을 고른 채로
    if (S.by === "student" && S.studentId && !p.students.size) p.students.add(S.studentId);
    p.error = "";
    S.issue = true; S.issuePushed = true; S.notice = "";
    pushUrl(); draw(); loadIssueData(S.classId); ensureGradeData();
    window.scrollTo(0, 0);
  }
  function closeIssue() {
    if (S.issuePushed) { S.issuePushed = false; history.back(); return; }
    S.issue = false; replaceUrl(); draw(); ensureClassData();
  }

  async function submitIssue() {
    const p = pick();
    const entry = S.issueData.get(S.classId);
    if (p.busy || entry?.state !== "ready") return;
    if (p.mode === "student" && p.recommendation?.mode !== undefined && p.recommendation.mode !== "none" && p.recommendation.status !== "ready") { draw(); return; }
    const view = issueView(entry);
    const { plan } = view;
    if (!plan.canIssue || !plan.request) { draw(); return; }
    const total = plan.mode === "student" ? `문항 합계 ${plan.itemCount}개` : `공통 문항 ${plan.itemCount}개`;
    const skipped = plan.skipped.length ? `\n오답이 없어 빠지는 학생 ${plan.skipped.length}명` : "";
    const who = plan.mode === "grade"
      ? `${view.gradeName || "학년"} ${plan.classCount}개 반 학생 ${plan.recipients.length}명`
      : `${view.cls?.name || "이 반"} 학생 ${plan.recipients.length}명`;
    if (!window.confirm(`${who}에게 출제할까요?\n${Model.scopeLabel(plan.mode)} · ${total}${skipped}\n학생 포털에 바로 보입니다.`)) return;
    p.busy = true; p.error = "";
    draw();
    const classId = S.classId;
    try {
      // 본문은 ClinicIssueCore.buildWrongClinicRequest 결과 그대로(Model.issuePlan이 만든 plan.request).
      const result = await request("/wrong-clinics", "POST", { body: plan.request, timeoutMs: 60000 });
      p.busy = false;
      S.pick = newPick(classId);
      S.issue = false; S.issuePushed = false; S.by = "set"; S.showOld = false;
      if (result?.set_id) S.expanded.add(String(result.set_id));
      S.notice = `${Number(result?.packet_count) || plan.recipients.length}명에게 냈습니다. 학생 포털 "클리닉"에 보입니다.`;
      replaceUrl();
      await loadClass(classId, true);
      draw();
    } catch (error) {
      p.busy = false;
      p.error = Model.issueFailureText(error);
      draw();
    }
  }

  function onIssueChange(event) {
    if (!S.ctx?.active?.() || !S.issue) return;
    const p = pick();
    const t = event.target;
    if (t.matches?.("[data-cl-assessment-item]")) {
      p.assessmentDetailsOpen = Boolean(t.closest("details")?.open);
      if (t.checked) p.assessmentOff.delete(t.value); else p.assessmentOff.add(t.value);
      draw();
    } else if (t.matches?.("[data-cl-assessment-date]")) {
      p.assessmentDate = t.value;
    } else if (t.matches?.("[data-cl-exam]")) {
      if (t.checked) p.exams.add(t.value); else p.exams.delete(t.value);
      p.prefillWarning = "";
      resetRecommendations(p);
      p.error = ""; draw();
    } else if (t.matches?.("[data-cl-preview-student]")) {
      p.previewId = t.value; draw();
    } else if (t.matches?.("[data-cl-rec-mode]")) {
      p.recommendation.mode = t.value;
      resetRecommendations(p);
      draw();
    } else if (t.matches?.("[data-cl-rec-count]")) {
      p.recommendation.count = Number(t.value);
      resetRecommendations(p);
      draw();
    } else if (t.matches?.("[data-cl-rec-target]")) {
      p.recommendation.target = t.value === "custom" ? "custom" : Number(t.value);
      resetRecommendations(p);
      draw();
    } else if (t.matches?.("[data-cl-rec-custom]")) {
      p.recommendation.customTarget = t.value;
      resetRecommendations(p);
      draw();
    } else if (t.matches?.("[data-cl-rec-basis]")) {
      p.recommendation.selectionBasis = t.value === "concept_path" ? "concept_path" : "wrong_type";
      resetRecommendations(p);
      draw();
    }
  }
  function onIssueInput(event) {
    if (!S.ctx?.active?.() || !S.issue) return;
    const p = pick();
    if (event.target.matches?.("[data-cl-rec-custom]")) {
      p.recommendation.customTarget = event.target.value;
      resetRecommendations(p);
      return;
    }
    if (!event.target.matches?.("[data-cl-title]")) return;
    p.title = event.target.value;
    p.titleEdited = Boolean(p.title.trim());
    clearTimeout(onIssueInput.timer);
    onIssueInput.timer = setTimeout(draw, 300);
  }

  function rememberExamFiles(view) {
    const p = pick();
    if (p.examFiles || !view) return; // 받는 중에 또 바꾸면 처음 기억한 것을 그대로 둔다
    const files = view.groups.filter((g) => p.exams.has(g.examKey) && g.archiveFile).map((g) => g.archiveFile);
    p.examFiles = files.length ? new Set(files) : null;
  }

  function onIssueClick(act, el) {
    const p = pick();
    const entry = S.issueData.get(S.classId);
    const view = entry?.state === "ready" ? issueView(entry) : null;
    p.error = act === "issue-submit" ? p.error : "";
    if (act === "issue-open") openIssue();
    else if (act === "issue-close") closeIssue();
    else if (act === "issue-reload") loadIssueData(S.classId, true);
    else if (act === "issue-student") {
      const id = el.dataset.id;
      if (p.students.has(id)) p.students.delete(id); else p.students.add(id);
      resetRecommendations(p);
      draw();
    } else if (act === "issue-students-all" && view) { view.students.forEach((s) => p.students.add(s.id)); resetRecommendations(p); draw(); }
    else if (act === "issue-students-own" && view) { p.students = new Set(view.students.filter((s) => s.classId === S.classId).map((s) => s.id)); resetRecommendations(p); draw(); }
    else if (act === "issue-students-wrong" && view) { p.students = new Set(view.students.filter((s) => view.wrongBy.get(s.id)).map((s) => s.id)); resetRecommendations(p); draw(); }
    else if (act === "issue-students-none") { p.students.clear(); resetRecommendations(p); draw(); }
    else if (act === "issue-exams-more") { if (p.mode === "grade") rememberExamFiles(view); p.showMore = !p.showMore; draw(); ensureGradeData(); }
    else if (act === "issue-grade-retry") { loadGradeData(S.classId, p.showMore, true); }
    else if (act === "issue-mode") {
      const next = ["class", "grade"].includes(el.dataset.clMode) ? el.dataset.clMode : "student";
      if (next === p.mode) return true;
      // 학년 ↔ 반 사이는 시험 묶는 방식이 달라 열쇠가 바뀐다. 고른 시험의 문제 파일을 기억해 두고 이어서 고른다.
      if ((next === "grade") !== (p.mode === "grade")) {
        // Switching between class and grade changes the exam selector. A known
        // assignment must never become an automatically selected broad group.
        if (Object.keys(p.assignmentIdsByExamKey || {}).length) {
          p.exams.clear();
          p.examFiles = null;
        } else rememberExamFiles(view);
      }
      p.mode = next; resetRecommendations(p); draw(); ensureGradeData();
    }
    else if (act === "issue-recommendations") generateRecommendations();
    else if (act === "issue-assessment-prepare") prepareAssessment(view, p);
    else if (act === "issue-preview") { p.previewOpen = true; draw(); }
    else if (act === "issue-submit") submitIssue();
    else return false;
    return true;
  }

  function draw() {
    const host = S.host;
    if (!host || !S.ctx?.active?.()) return;
    const tabs = window.Archive2Navigation?.libraryTabs?.("clinic") || "";
    if (S.issue && S.classId) { drawIssue(host, tabs); return; }
    const cls = S.classes.find((item) => item.id === S.classId);
    const newButton = S.classId
      ? '<button type="button" class="primary" data-cl="issue-open" data-cl-new>새 클리닉 출제</button>'
      : '<span class="muted cl-note">반을 고르면 새 클리닉을 낼 수 있습니다.</span>';
    const hint = cls ? `${esc(cls.name)}` : "반을 고르세요";
    const assessmentButton = cls
      ? '<button type="button" data-cl="assessment-results">보충시험 결과 보기</button>' : "";
    host.innerHTML = `<div class="clinic-surface" data-cl-surface>${tabs}
      <div class="intro cl-intro"><div><h1>클리닉</h1><p class="muted">반의 오답 클리닉 진행과 보충시험 결과를 확인합니다.</p></div><div class="actions">${assessmentButton}${newButton}</div></div>
      ${cls && assessmentPanels.has(S.classId) ? `<section class="panel cl-panel" aria-label="보충시험 결과">
        <h2>보충시험 결과</h2><div data-cl-assessment-panel></div></section>` : ""}
      <section class="panel cl-panel" aria-label="클리닉 목록">
        ${classChips()}
        <h2 class="cl-class-title">${hint}</h2>
        ${S.classId && S.classesState === "ready" ? classBody() : (S.classesState === "ready" ? '<div class="cl-empty">위에서 반을 고르세요.</div>' : "")}
      </section>

      </div>`;
    mountAssessment(host);
    if (S.message) S.host.querySelector(".cl-class-title")?.insertAdjacentHTML("afterend", `<p class="callout danger" role="alert">${esc(S.message)}</p>`);
    else if (S.notice) S.host.querySelector(".cl-class-title")?.insertAdjacentHTML("afterend", `<p class="callout good" role="status" data-cl-notice>${esc(S.notice)}</p>`);
  }

  // ---- 동작 ----
  async function remove(key) {
    if (!key || S.busyKey) return;
    if (!window.confirm("이 오답 클리닉을 완전 삭제할까요? 삭제하면 되돌릴 수 없습니다.")) return;
    S.busyKey = key;
    S.message = "";
    draw();
    try {
      await request(`/wrong-clinics/packet/${encodeURIComponent(key)}`, "DELETE", { timeoutMs: 15000 });
      const entry = S.data.get(S.classId);
      if (entry) entry.rows = entry.rows.filter((row) => row.packetKey !== key);
    } catch (error) {
      const kind = Model.errorKind(error);
      S.message = kind === "login" ? "로그인이 풀려 삭제하지 못했습니다. 다시 로그인한 뒤 시도해 주세요."
        : kind === "forbidden" ? "이 클리닉을 삭제할 권한이 없습니다." : "삭제하지 못했습니다. 잠시 뒤 다시 시도해 주세요.";
    }
    S.busyKey = "";
    draw();
  }

  function onClick(event) {
    if (!S.ctx?.active?.()) return;
    const el = event.target.closest?.("[data-cl]");
    if (!el || !S.host.contains(el) || el.disabled) return;
    const act = el.dataset.cl;
    S.message = "";
    if (act.startsWith("issue-")) { onIssueClick(act, el); return; }
    S.notice = "";
    if (act === "class") {
      if (el.dataset.id === S.classId) return;
      S.classId = el.dataset.id; S.studentId = ""; S.filter = "all"; S.pushedStep = false; S.prefill = null;
      remember(LAST_CLASS_KEY, S.classId);
      pushUrl(); draw(); ensureClassData();
    } else if (act === "student") {
      S.studentId = el.dataset.id; S.filter = "all"; S.pushedStep = true;
      pushUrl(); draw();
      if (window.innerWidth <= 900) window.scrollTo(0, 0); // 폰: 다음 화면은 맨 위부터
    } else if (act === "back") {
      if (S.pushedStep) { S.pushedStep = false; history.back(); return; }
      S.studentId = ""; replaceUrl(); draw();
    } else if (act === "by") {
      S.by = el.dataset.by === "set" ? "set" : "student"; replaceUrl(); draw();
    } else if (act === "filter") {
      S.filter = el.dataset.filter; draw();
    } else if (act === "old") {
      S.showOld = !S.showOld; replaceUrl(); draw();
    } else if (act === "expand") {
      const id = el.dataset.set;
      if (S.expanded.has(id)) S.expanded.delete(id); else S.expanded.add(id);
      draw();
    } else if (act === "assessment-results") {
      showAssessmentResults();
    } else if (act === "reload") {
      loadClass(S.classId, true);
    } else if (act === "retry-classes") {
      S.classesState = "idle"; loadClasses();
    } else if (act === "delete") {
      remove(el.dataset.key);
    }
  }

  // 화면 전체를 그리는 진입점. workspace의 renderContent가 view === "clinic"일 때 부른다(여러 번 불려도 자료는 다시 받지 않는다).
  function render(host, ctx) {
    S.host = host; S.ctx = ctx;
    if (!host.__clinicBound) {
      host.__clinicBound = true;
      host.addEventListener("click", onClick);
      host.addEventListener("change", onIssueChange);
      host.addEventListener("input", onIssueInput);
    }
    if (!ctx.teacherOk()) {
      host.innerHTML = ctx.loginNotice("clinic");
      return;
    }
    const before = S.classId;
    readUrl();
    // 주소에 반이 없을 때(처음 들어옴) 마지막에 본 반을 이어서 연다.
    if (!S.classId && !S.autoPicked) {
      const last = recall(LAST_CLASS_KEY);
      S.autoPicked = true;
      if (last) { S.classId = last; replaceUrl(); }
    }
    if (before !== S.classId) S.filter = "all";
    draw();
    ensureClassData();
  }

  window.Archive2Clinic = { render, routeParams, state: S, submitIssue, loadGradeData };
})();
