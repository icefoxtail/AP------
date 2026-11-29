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
    host: null, ctx: null, message: "",
  };

  const remember = (key, value) => { try { if (value) localStorage.setItem(key, value); } catch { /* 저장이 막힌 환경 */ } };
  const recall = (key) => { try { return localStorage.getItem(key) || ""; } catch { return ""; } };

  const gradeOf = (row) => {
    const explicit = String(row?.grade || row?.grade_label || row?.class_grade || "").replace(/\s/g, "");
    return GRADES.includes(explicit) ? explicit : (String(row?.name || row?.class_name || "").match(/(?:중|고)[123]/)?.[0] || "");
  };
  const request = (route, method = "GET", options = {}) => {
    if (!window.Archive2Api?.request) return Promise.reject(Object.assign(new Error("api missing"), { requestNotSent: false }));
    return window.Archive2Api.request(route, null, method, options);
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
  }
  function routeParams() {
    const out = {};
    if (S.classId) out.clinic_class = S.classId;
    if (S.classId && S.studentId) out.clinic_student = S.studentId;
    if (S.by === "set") out.by = "set";
    if (S.showOld) out.old = "1";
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
    if (S.classId && S.classesState === "ready") loadClass(S.classId);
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

  function rowActions(row, withDelete = true) {
    if (!row.packetKey) return '<span class="muted cl-note">문제지 열기는 서버 갱신 뒤에 됩니다.</span>';
    const link = (mode, label, cls = "") =>
      `<a class="button-like small ${cls}" href="${esc(Model.packetUrl(row.packetKey, mode))}" target="_blank" rel="noopener" data-cl-open="${mode}">${label}</a>`;
    return `${link("exam", "문제")}${link("ans", "정답")}${link("sol", "해설", "primary")}${withDelete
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
      const body = open ? `<ul class="cl-set-students">${set.students.map((row) => `<li class="cl-set-student">
          <span class="cl-set-name">${esc(row.studentName)}</span>${statusMarkup(row)}
          <span class="cl-actions">${rowActions(row)}</span></li>`).join("")}</ul>` : "";
      return `<div class="cl-row cl-set" data-cl-set="${esc(set.setId)}">
        <button type="button" class="cl-set-head" data-cl="expand" data-set="${esc(set.setId)}" aria-expanded="${open}">
          <span class="cl-line">${esc(set.title)}</span>
          <span class="cl-meta"><span class="cl-pill">${esc(Model.scopeLabel(set.mode))}</span><span class="cl-pill">출제 ${esc(set.date || "날짜 없음")}</span><span class="cl-pill">대상 ${set.targetCount}명</span><span class="cl-pill ${set.submittedCount === set.targetCount ? "status-done" : "status-pending"}">제출 ${set.submittedCount}명</span></span>
        </button>${body}</div>`;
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

  function draw() {
    const host = S.host;
    if (!host || !S.ctx?.active?.()) return;
    const tabs = window.Archive2Navigation?.libraryTabs?.("clinic") || "";
    const cls = S.classes.find((item) => item.id === S.classId);
    const newUrl = Model.newClinicUrl(S.classId, S.by === "student" ? S.studentId : "");
    const newButton = S.classId
      ? `<a class="button-like primary" data-cl-new href="${esc(newUrl)}" target="_blank" rel="noopener">새 클리닉 출제</a>`
      : '<span class="muted cl-note">반을 고르면 새 클리닉을 낼 수 있습니다.</span>';
    const hint = cls ? `${esc(cls.name)}` : "반을 고르세요";
    host.innerHTML = `<div class="clinic-surface" data-cl-surface>${tabs}
      <div class="intro cl-intro"><div><h1>클리닉</h1><p class="muted">반을 고르면 학생별로, 또는 출제별로 낸 오답 클리닉과 푼 상태를 봅니다.</p></div><div class="actions">${newButton}</div></div>
      <section class="panel cl-panel" aria-label="클리닉 목록">
        ${classChips()}
        <h2 class="cl-class-title">${hint}</h2>
        ${S.classId && S.classesState === "ready" ? classBody() : (S.classesState === "ready" ? '<div class="cl-empty">위에서 반을 고르세요.</div>' : "")}
      </section></div>`;
    if (S.message) S.host.querySelector(".cl-class-title")?.insertAdjacentHTML("afterend", `<p class="callout danger" role="alert">${esc(S.message)}</p>`);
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
    if (act === "class") {
      if (el.dataset.id === S.classId) return;
      S.classId = el.dataset.id; S.studentId = ""; S.filter = "all"; S.pushedStep = false;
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

  window.Archive2Clinic = { render, routeParams, state: S };
})();
