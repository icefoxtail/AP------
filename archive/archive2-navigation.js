/* Archive 2.0 shared navigation shell (PC/tablet-landscape left menu, phone top bar + bottom menu).
   Route ownership stays with the workspace/unit runtimes. The design lives in archive/DESIGN.md. */
(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  else {
    root.Archive2Navigation = api;
    const host = document.querySelector("[data-archive-navigation]");
    if (!host) return;
    const mode = host.dataset.archiveNavigation;
    document.body.classList.add("archive2-shell");
    if (mode === "unit") document.body.classList.add("archive2-unit-surface");
    host.className = "archive-navigation";
    // Standalone pages in a sub folder (assessment/) say where the archive root is and which entry is current.
    host.innerHTML = api.markup(mode, {
      session: api.readSession(),
      view: host.dataset.archiveView || undefined,
      title: host.dataset.archiveTitle,
      base: host.dataset.archiveBase || "",
    });
    host.hidden = false;
    api.bind(host);
    api.watchLogin(host);
    api.watchTitles(host);
  }
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  // Text only: no icons (design rule). `view` is the workspace route a button opens.
  const SIDEBAR = [
    { key: "home", label: "홈", view: "home", url: "workspace.html?view=home" },
    { key: "find", label: "학교별 기출", view: "find", url: "workspace.html?view=find" },
    { key: "unit", label: "단원별 기출", view: "", url: "unit-past-exams.html?ready=1" },
    { key: "compose", label: "문제지 만들기", view: "compose", url: "workspace.html?view=compose" },
    { key: "quick", label: "빠른 평가", view: "five-minute", url: "workspace.html?view=five-minute" },
    { key: "calculation", label: "계산력", url: "calculation/teacher.html" },
    { key: "clinic", label: "클리닉", view: "clinic", url: "workspace.html?view=clinic" },
    { key: "library", label: "출제 내역 · 보관함", view: "recent", url: "workspace.html?view=recent" },
  ];
  // Phone: the same six destinations with short names (the bottom bar is six equal cells).
  const TABS = [
    { key: "home", label: "홈", view: "home", url: "workspace.html?view=home" },
    { key: "find", label: "학교별", view: "find", url: "workspace.html?view=find" },
    { key: "unit", label: "단원별", view: "", url: "unit-past-exams.html?ready=1" },
    { key: "make", label: "만들기", view: "compose", url: "workspace.html?view=compose" },
    { key: "quick", label: "빠른평가", view: "five-minute", url: "workspace.html?view=five-minute" },
    { key: "library", label: "출제내역", view: "recent", url: "workspace.html?view=recent" },
  ];
  // 5분 테스트 / 소단원 평가 / 중단원 평가 / 종합평가 share the 빠른 평가 menu entry.
  const QUICK_VIEWS = ["five-minute", "subunit-test", "unit-test", "monthly-test", "diagnostic"];
  const WORKSPACE_VIEWS = ["home", "find", "compose", "saved", "recent", "clinic", "health", ...QUICK_VIEWS];
  // Name shown in the phone top bar on every screen except 홈.
  const VIEW_TITLES = {
    find: "학교별 기출",
    compose: "문제지 만들기",
    saved: "보관함",
    recent: "출제 내역",
    clinic: "클리닉",
    health: "자료 점검",
    "five-minute": "5분 테스트",
    "subunit-test": "소단원 평가",
    "unit-test": "중단원 평가",
    "monthly-test": "종합평가",
    diagnostic: "진단평가",
  };
  const LOGIN_URL = "../apmath/";
  // The teacher rule lives in archive2-session.js (shared with 단원별 기출). Without it nobody counts as logged in.
  const Session = typeof module === "object" && module.exports && typeof require === "function"
    ? require("./archive2-session.js")
    : (typeof globalThis !== "undefined" ? globalThis.Archive2Session : undefined);

  const esc = (value) =>
    String(value ?? "").replace(/[&<>"']/g, (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

  function matches(key, view) {
    if (key === "quick") return QUICK_VIEWS.includes(view);
    if (key === "make") return view === "compose";
    if (key === "library") return view === "saved" || view === "recent";
    if (key === "unit") return view === "unit";
    return key === view;
  }

  // The phone bottom menu has six cells and no 클리닉 cell (clinic opens from the switch on 출제 내역): 출제내역 stays lit there.
  function isActive(key, view, role) {
    return matches(key, view) || (role === "mobile" && key === "library" && view === "clinic");
  }

  function titleFor(view) {
    return view === "unit" ? "단원별 기출" : VIEW_TITLES[view] || "";
  }

  function currentView(mode) {
    if (mode === "unit") return "unit";
    const search = typeof location === "undefined" ? "" : location.search || "";
    const view = new URLSearchParams(search).get("view");
    return WORKSPACE_VIEWS.includes(view) ? view : "home";
  }

  // Which sidebar key is current for a view (kept for callers that want one key).
  function currentKey(mode) {
    const view = currentView(mode);
    return (SIDEBAR.find((item) => matches(item.key, view)) || {}).key || (view === "health" ? "" : "home");
  }

  function readSession() {
    return Session?.read ? Session.read() : null;
  }

  // Login is owned by AP Math OS (../apmath/); the archive only reads the shared session.
  // loggedIn means a teacher session; another account signed in on this browser reports needsTeacher instead.
  function loginState(session, now = Date.now()) {
    return Session?.state ? Session.state(session, now) : { loggedIn: false, needsTeacher: false, name: "" };
  }

  function loginMarkup(session, role, base = "") {
    const state = loginState(session);
    const loginUrl = base + LOGIN_URL;
    const cls = `archive-login ${role}`;
    if (state.needsTeacher) {
      // The phone top bar is narrow: the short text there, the full sentence for the side menu and screen readers.
      const text = role === "archive-login-top" ? "선생님 로그인" : "선생님 계정으로 로그인해 주세요";
      return `<a class="${cls}" data-login="teacher" href="${loginUrl}" target="_blank" rel="noopener" title="선생님 계정으로 로그인해 주세요">${text}</a>`;
    }
    if (!state.loggedIn)
      return `<a class="${cls}" data-login="out" href="${loginUrl}" target="_blank" rel="noopener">선생님 로그인</a>`;
    return `<span class="${cls} is-in" data-login="in">${state.name ? `<strong>${esc(state.name)}</strong> ` : ""}로그인됨</span>`;
  }

  function itemMarkup(mode, item, view, role, base = "") {
    const active = isActive(item.key, view, role);
    const current = active ? ' aria-current="page" class="active"' : "";
    const keyAttr = ` data-nav-key="${item.key}"`;
    const body = `<span class="archive-nav-label">${item.label}</span>`;
    if (mode === "workspace" && item.view)
      return `<button type="button" data-view="${item.view}"${keyAttr}${current} data-nav-role="${role}">${body}</button>`;
    return `<a href="${base}${item.url}"${keyAttr}${current} data-nav-role="${role}">${body}</a>`;
  }

  function markup(mode, options = {}) {
    const view = options.view || currentView(mode);
    const session = options.session || null;
    const base = options.base || "";
    const home = view === "home";
    const title = options.title ?? titleFor(view);
    return `<aside class="archive-sidebar">
        <a class="archive-navigation-brand" href="${base}workspace.html?view=home">JS 아카이브</a>
        <nav class="archive-navigation-tasks" aria-label="주 메뉴">${SIDEBAR.map((item) => itemMarkup(mode, item, view, "task", base)).join("")}</nav>
        <div class="archive-sidebar-foot">${loginMarkup(session, "archive-login-side", base)}</div>
      </aside>
      <div class="archive-mobile-topbar${home ? " is-home" : ""}">
        <a class="archive-mobile-brand" href="${base}workspace.html?view=home">JS 아카이브</a>
        <span class="archive-mobile-title">${esc(title)}</span>
        ${loginMarkup(session, "archive-login-top", base)}
      </div>
      <nav class="archive-mobile-tabs" aria-label="하단 메뉴">${TABS.map((item) => itemMarkup(mode, item, view, "mobile", base)).join("")}</nav>`;
  }

  // The workspace is one page: it tells the shell which screen is showing.
  function sync(view, host) {
    const doc = typeof document === "undefined" ? null : document;
    host = host || doc?.querySelector?.("[data-archive-navigation]");
    if (!host?.querySelector) return;
    const top = host.querySelector(".archive-mobile-topbar");
    if (top) {
      top.classList.toggle("is-home", view === "home");
      const title = top.querySelector(".archive-mobile-title");
      if (title) title.textContent = titleFor(view);
    }
    host.querySelectorAll("[data-nav-key]").forEach((el) => {
      const active = isActive(el.dataset.navKey, view, el.dataset.navRole);
      el.classList.toggle("active", active);
      if (active) el.setAttribute("aria-current", "page");
      else el.removeAttribute("aria-current");
    });
  }

  // Switch shown at the top of 출제 내역 and 보관함 (they share one menu entry, which opens 출제 내역 first).
  // 시험지 보관함 is a separate page (assessment/assessment-mvp.html): a link, so the archive has a way in besides the teacher dashboard.
  function libraryTabs(active, base = "") {
    const tab = (view, label) =>
      `<button type="button" data-view="${view}" aria-pressed="${view === active}">${label}</button>`;
    const vault = `<a href="${base}assessment/assessment-mvp.html" data-library-link="exam-vault"${active === "exam-vault" ? ' aria-current="page"' : ""}>시험지 보관함</a>`;
    return `<div class="view-switch" role="group" aria-label="출제 내역, 보관함, 클리닉, 시험지 보관함">${tab("recent", "출제 내역")}${tab("saved", "보관함")}${tab("clinic", "클리닉")}${vault}</div>`;
  }

  function bind() {}

  // On a phone the top bar already names the screen. A body <h1> with exactly the same text gets the
  // class `title-in-topbar` (CSS hides it visually on narrow screens; screen readers keep it).
  function markDuplicateTitles(root) {
    const scope = root || (typeof document === "undefined" ? null : document);
    const title = scope?.querySelector?.(".archive-mobile-title")?.textContent?.trim() || "";
    scope?.querySelectorAll?.("main h1").forEach((heading) =>
      heading.classList.toggle("title-in-topbar", Boolean(title) && heading.textContent.trim() === title));
  }

  function watchTitles() {
    if (typeof document === "undefined" || typeof MutationObserver === "undefined" || !document.body) return;
    let queued = false;
    const run = () => {
      queued = false;
      markDuplicateTitles(document);
    };
    new MutationObserver(() => {
      if (queued) return;
      queued = true;
      (typeof requestAnimationFrame === "function" ? requestAnimationFrame : setTimeout)(run);
    }).observe(document.body, { childList: true, subtree: true, characterData: true });
    run();
  }

  // A login made in another tab shows up when the teacher comes back.
  function watchLogin(host) {
    if (typeof window === "undefined" || !window.addEventListener || !document?.addEventListener) return;
    const refresh = () => {
      const session = readSession();
      host.querySelectorAll?.(".archive-login").forEach((el) => {
        const role = el.classList.contains("archive-login-top") ? "archive-login-top" : "archive-login-side";
        el.outerHTML = loginMarkup(session, role, host.dataset?.archiveBase || "");
      });
    };
    window.addEventListener("storage", (event) => {
      if (!event.key || event.key === "APMATH_SESSION") refresh();
    });
    document.addEventListener("visibilitychange", () => {
      if (!document.hidden) refresh();
    });
  }

  return {
    markup, bind, currentKey, currentView, matches, sync, libraryTabs, markDuplicateTitles, watchTitles,
    readSession, loginState, loginMarkup, watchLogin, titleFor,
    ITEMS: { SIDEBAR, TABS },
  };
});
