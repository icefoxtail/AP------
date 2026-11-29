/* AP Help: 아카이브 · APMS(선생님 앱) · 학생 포털이 같이 쓰는 "?" 도움말 모듈.
 *
 * 하는 일
 *  1. 화면 구석에 "?" 단추를 달고, 누르면 지금 화면에 해당하는 도움말 카드(하고 싶은 일 단위)를 작은 패널로 보여 준다.
 *  2. 카드의 "지금 해 보기"는 그 화면의 단추를 스크롤해 짚어 준다(요소가 없으면 조용히 건너뜀).
 *  3. 처음 들어온 화면에서만 "따라 하기"(단추를 하나씩 짚는 3~5걸음)를 자동으로 보여 준다. 봤는지는 이 브라우저(localStorage)에만 기억한다.
 *
 * 쓰는 법: 화면 HTML에 ap-help.css, ap-help.js, content/<화면>.js 를 불러오기만 한다(content 파일이 mount를 부른다).
 * 호스트 화면의 전역 변수·CSS에 기대지 않는다(클래스·id는 모두 aph- 접두사). 실패(자료 없음·선택자 없음·저장소 막힘)는 모두 조용히 넘긴다.
 * 내용을 고치는 법은 content/README 대신 각 content 파일 맨 위 주석을 본다.
 * 주소에 aphelp=off 가 있으면 이 모듈은 아무것도 하지 않는다(자동 시험·화면 캡처용).
 */
(function (root, factory) {
  "use strict";
  var api = factory(root);
  if (typeof module === "object" && module.exports) module.exports = api;
  else root.APHelp = api;
})(typeof window !== "undefined" ? window : globalThis, function (root) {
  "use strict";

  var MAX_LINES = 4;
  var MAX_TOUR_STEPS = 5;
  var PREFIX = "aphelp.v1.";

  function warn(msg) {
    try { if (root.console && root.console.warn) root.console.warn("[APHelp] " + msg); } catch (e) { /* ignore */ }
  }

  // ---------- 순수 부분 (Node 테스트 대상) ----------

  function isText(v) { return typeof v === "string" && v.trim().length > 0; }

  // "**굵게**" 만 지원하는 아주 작은 글자 나누기. HTML을 만들지 않는다(textContent로만 쓴다).
  function splitEmphasis(text) {
    var out = [];
    String(text == null ? "" : text).split("**").forEach(function (part, i) {
      if (part !== "") out.push({ text: part, bold: i % 2 === 1 });
    });
    return out;
  }

  function cleanTargets(list) {
    var out = [];
    (Array.isArray(list) ? list : []).forEach(function (t) {
      if (t && isText(t.sel)) out.push({ sel: t.sel.trim(), hint: isText(t.hint) ? t.hint.trim() : "" });
    });
    return out;
  }

  // 자료 하나를 검사하고, 쓸 수 있는 것만 남긴 사본과 문제 목록을 돌려준다. 자료가 깨져 있어도 던지지 않는다.
  function validateDef(def) {
    var problems = [];
    var clean = { host: "", screens: {}, resolveKey: null, footer: null };
    if (!def || typeof def !== "object") { problems.push("자료가 객체가 아님"); return { def: clean, problems: problems }; }
    if (!isText(def.host)) problems.push("host 가 비어 있음"); else clean.host = def.host.trim();
    if (typeof def.resolveKey === "function") clean.resolveKey = def.resolveKey; else problems.push("resolveKey 함수가 없음");
    if (def.footer && isText(def.footer.label) && isText(def.footer.href)) clean.footer = { label: def.footer.label, href: def.footer.href };
    var screens = def.screens && typeof def.screens === "object" ? def.screens : null;
    if (!screens) { problems.push("screens 가 없음"); return { def: clean, problems: problems }; }
    Object.keys(screens).forEach(function (key) {
      var s = screens[key];
      var where = "screens." + key;
      if (!s || typeof s !== "object") { problems.push(where + " 가 객체가 아님"); return; }
      if (!isText(s.title)) { problems.push(where + ".title 이 비어 있음"); return; }
      var cards = [];
      (Array.isArray(s.cards) ? s.cards : []).forEach(function (c, i) {
        var cw = where + ".cards[" + i + "]";
        if (!c || !isText(c.title)) { problems.push(cw + ".title 이 비어 있음"); return; }
        var lines = (Array.isArray(c.lines) ? c.lines : []).filter(isText);
        if (!lines.length) { problems.push(cw + ".lines 가 비어 있음"); return; }
        if (lines.length > MAX_LINES) problems.push(cw + ".lines 가 " + MAX_LINES + "줄을 넘음");
        var card = { id: isText(c.id) ? c.id : key + "-" + i, title: c.title.trim(), lines: lines.slice(0, MAX_LINES) };
        if (c.image && isText(c.image.src)) card.image = { src: c.image.src, alt: isText(c.image.alt) ? c.image.alt : "" };
        if (c.action) {
          var targets = cleanTargets(c.action.targets);
          if (targets.length) card.action = { label: isText(c.action.label) ? c.action.label.trim() : "지금 해 보기", targets: targets };
          else problems.push(cw + ".action.targets 에 선택자가 없음");
        }
        cards.push(card);
      });
      var tour = [];
      (Array.isArray(s.tour) ? s.tour : []).forEach(function (st, i) {
        if (!st || !isText(st.sel)) { problems.push(where + ".tour[" + i + "].sel 이 비어 있음"); return; }
        if (!isText(st.text)) { problems.push(where + ".tour[" + i + "].text 가 비어 있음"); return; }
        tour.push({ sel: st.sel.trim(), text: st.text.trim() });
      });
      if (tour.length > MAX_TOUR_STEPS) problems.push(where + ".tour 가 " + MAX_TOUR_STEPS + "걸음을 넘음");
      if (!cards.length && !tour.length) { problems.push(where + " 에 카드도 걸음도 없음"); return; }
      clean.screens[key] = { title: s.title.trim(), cards: cards, tour: tour.slice(0, MAX_TOUR_STEPS), fabBottom: typeof s.fabBottom === "number" ? s.fabBottom : null };
    });
    return { def: clean, problems: problems };
  }

  // 따라 하기 진행 상태. isAvailable(step)이 거짓인 걸음(화면에 그 요소가 없음)은 건너뛴다.
  function createTour(steps, isAvailable) {
    var list = Array.isArray(steps) ? steps : [];
    var ok = typeof isAvailable === "function" ? isAvailable : function () { return true; };
    var index = -1;
    function find(from, dir) {
      for (var i = from; i >= 0 && i < list.length; i += dir) { if (ok(list[i], i)) return i; }
      return -1;
    }
    function availableIndexes() {
      var out = [];
      for (var i = 0; i < list.length; i++) if (ok(list[i], i)) out.push(i);
      return out;
    }
    var tour = {
      total: function () { return availableIndexes().length; },
      position: function () { var a = availableIndexes(); return { n: Math.max(0, a.indexOf(index)) + 1, total: a.length }; },
      current: function () { return index >= 0 ? list[index] : null; },
      index: function () { return index; },
      start: function () { index = find(0, 1); return tour.current(); },
      next: function () { var i = find(index + 1, 1); if (i < 0) return null; index = i; return list[index]; },
      prev: function () { var i = find(index - 1, -1); if (i < 0) return null; index = i; return list[index]; },
      hasPrev: function () { return find(index - 1, -1) >= 0; },
      isLast: function () { return find(index + 1, 1) < 0; }
    };
    return tour;
  }

  // 봤음 기억. storage 가 없거나 막혀 있으면(사생활 보호 모드 등) 이 페이지가 열려 있는 동안만 기억한다.
  function createSeenStore(storage, host) {
    var memory = {};
    function k(key) { return PREFIX + host + "." + key; }
    return {
      has: function (key) {
        if (memory[k(key)]) return true;
        try { return !!(storage && storage.getItem(k(key))); } catch (e) { return false; }
      },
      mark: function (key) {
        memory[k(key)] = true;
        try { if (storage) storage.setItem(k(key), "1"); } catch (e) { /* ignore */ }
      },
      clear: function (key) {
        delete memory[k(key)];
        try { if (storage) storage.removeItem(k(key)); } catch (e) { /* ignore */ }
      }
    };
  }

  // 말풍선 자리. rect: 짚을 요소(뷰포트 좌표), size: 풍선 크기, vp: 뷰포트. 좁은 화면(<=600)은 위나 아래에 붙인다.
  function computeBubblePosition(rect, size, vp, gap) {
    var g = gap == null ? 12 : gap;
    var margin = 8;
    if (vp.width <= 600) {
      var centerY = rect.top + rect.height / 2;
      return { dock: centerY > vp.height / 2 ? "top" : "bottom", left: margin, top: null, width: vp.width - margin * 2 };
    }
    var width = Math.min(size.width, vp.width - margin * 2);
    var left = Math.max(margin, Math.min(rect.left + rect.width / 2 - width / 2, vp.width - width - margin));
    var below = rect.top + rect.height + g;
    if (below + size.height <= vp.height - margin) return { dock: "", left: left, top: below, width: width };
    var above = rect.top - g - size.height;
    if (above >= margin) return { dock: "", left: left, top: above, width: width };
    var top = Math.max(margin, Math.min(rect.top + rect.height / 2 - size.height / 2, vp.height - size.height - margin));
    var side = rect.left + rect.width + g;
    var sideLeft = side + width <= vp.width - margin ? side : Math.max(margin, rect.left - g - width);
    return { dock: "", left: sideLeft, top: top, width: width };
  }

  // ---------- 화면 부분 (브라우저에서만) ----------

  function mount(rawDef) {
    if (typeof document === "undefined") return null;
    try { if (/[?&]aphelp=off\b/.test(root.location.search)) return null; } catch (e) { /* ignore */ }
    var checked = validateDef(rawDef);
    checked.problems.forEach(function (p) { warn(p); });
    var def = checked.def;
    if (!def.host || !def.resolveKey || !Object.keys(def.screens).length) { warn("자료를 쓸 수 없어 도움말을 달지 않습니다."); return null; }
    if (root.__apHelpMounted) { warn("이미 달려 있어 한 번 더 달지 않습니다."); return null; }
    root.__apHelpMounted = true;

    var storage = null;
    try { storage = root.localStorage; } catch (e) { storage = null; }
    var seen = createSeenStore(storage, def.host);
    var state = { key: "", panel: null, tour: null, ring: null, bubble: null, hint: null, lastFocus: null, raf: 0, autoTimer: 0, autoToken: 0, refreshTimer: 0 };
    var reduceMotion = false;
    try { reduceMotion = !!(root.matchMedia && root.matchMedia("(prefers-reduced-motion: reduce)").matches); } catch (e) { /* ignore */ }

    function el(tag, cls, text) {
      var n = document.createElement(tag);
      if (cls) n.className = cls;
      if (text != null) n.textContent = text;
      return n;
    }
    function fill(node, text) {
      splitEmphasis(text).forEach(function (part) {
        if (part.bold) node.appendChild(el("strong", "", part.text)); else node.appendChild(document.createTextNode(part.text));
      });
    }
    function isVisible(node) {
      if (!node || !node.getBoundingClientRect) return false;
      var r = node.getBoundingClientRect();
      if (r.width < 1 || r.height < 1) return false;
      var cs = root.getComputedStyle ? root.getComputedStyle(node) : null;
      return !cs || (cs.visibility !== "hidden" && cs.display !== "none");
    }
    function findVisible(sel) {
      try {
        var list = document.querySelectorAll(sel);
        for (var i = 0; i < list.length; i++) if (isVisible(list[i]) && !list[i].closest("[data-aph]")) return list[i];
      } catch (e) { warn("선택자를 읽지 못함: " + sel); }
      return null;
    }
    function currentScreen() { return state.key ? def.screens[state.key] : null; }
    function readKey() {
      var k = "";
      try { k = def.resolveKey() || ""; } catch (e) { k = ""; }
      return typeof k === "string" && def.screens[k] ? k : "";
    }

    // --- "?" 단추 ---
    var fab = el("button", "aph-fab", "?");
    fab.type = "button";
    fab.setAttribute("data-aph", "fab");
    fab.setAttribute("aria-label", "이 화면 도움말 열기");
    fab.setAttribute("aria-haspopup", "dialog");
    fab.setAttribute("aria-expanded", "false");
    fab.hidden = true;
    fab.addEventListener("click", function () { if (state.panel) closePanel(true); else openPanel(); });

    // --- 패널 ---
    function openPanel() {
      var screen = currentScreen();
      if (!screen) return;
      closeTour(false);
      clearHint();
      closePanel(false);
      state.lastFocus = document.activeElement && document.activeElement !== document.body ? document.activeElement : fab;
      var panel = el("section", "aph-panel");
      panel.setAttribute("data-aph", "panel");
      panel.setAttribute("role", "dialog");
      panel.setAttribute("aria-modal", "false");
      panel.setAttribute("aria-labelledby", "aph-panel-title");
      panel.tabIndex = -1;
      var head = el("div", "aph-panel-head");
      var title = el("h2", "aph-panel-title", screen.title);
      title.id = "aph-panel-title";
      var close = el("button", "aph-close", "닫기");
      close.type = "button";
      close.addEventListener("click", function () { closePanel(true); });
      head.appendChild(title);
      head.appendChild(close);
      panel.appendChild(head);
      var body = el("div", "aph-panel-body");
      if (screen.tour.length) {
        var again = el("button", "aph-tour-again", "처음 안내 다시 보기");
        again.type = "button";
        again.addEventListener("click", function () { closePanel(false); startTour(false); });
        body.appendChild(again);
      }
      screen.cards.forEach(function (card) { body.appendChild(renderCard(card)); });
      if (def.footer) {
        var foot = el("a", "aph-footer-link", def.footer.label);
        foot.href = def.footer.href;
        foot.target = "_blank";
        foot.rel = "noopener";
        body.appendChild(foot);
      }
      panel.appendChild(body);
      document.body.appendChild(panel);
      state.panel = panel;
      fab.setAttribute("aria-expanded", "true");
      try { title.tabIndex = -1; title.focus({ preventScroll: true }); } catch (e) { /* ignore */ }
    }
    function renderCard(card) {
      var art = el("article", "aph-card");
      art.appendChild(el("h3", "aph-card-title", card.title));
      if (card.image) {
        var fig = el("figure", "aph-card-figure");
        var img = el("img");
        img.src = card.image.src;
        img.alt = card.image.alt;
        img.loading = "lazy";
        img.addEventListener("error", function () { fig.remove(); });
        fig.appendChild(img);
        art.appendChild(fig);
      }
      var ul = el("ul", "aph-lines");
      card.lines.forEach(function (line) { var li = el("li"); fill(li, line); ul.appendChild(li); });
      art.appendChild(ul);
      if (card.action) {
        var btn = el("button", "aph-do", card.action.label);
        btn.type = "button";
        btn.addEventListener("click", function () { runAction(card.action); });
        art.appendChild(btn);
      }
      return art;
    }
    function closePanel(restoreFocus) {
      if (!state.panel) return;
      state.panel.remove();
      state.panel = null;
      fab.setAttribute("aria-expanded", "false");
      if (restoreFocus) { try { (state.lastFocus && state.lastFocus.isConnected ? state.lastFocus : fab).focus({ preventScroll: true }); } catch (e) { /* ignore */ } }
    }

    // --- 지금 해 보기: 요소를 스크롤해 짚고 한 줄 안내 ---
    function runAction(action) {
      var found = null, hint = "";
      for (var i = 0; i < action.targets.length && !found; i++) {
        found = findVisible(action.targets[i].sel);
        if (found) hint = action.targets[i].hint;
      }
      if (!found) { warn("지금 해 보기: 이 화면에 해당 요소가 없음"); return; }
      closePanel(false);
      scrollTo(found);
      showRing(found);
      clearBubbleOnly();
      if (hint) {
        state.hint = makeBubble({ text: hint, hintOnly: true });
        placeBubble(found);
      }
      state.hintTimer = root.setTimeout(clearHint, 6000);
      document.addEventListener("pointerdown", clearHintOnce, true);
      document.addEventListener("keydown", clearHintOnce, true);
    }
    function clearHintOnce(e) {
      if (e.type === "keydown" && e.key === "Tab") return;
      clearHint();
    }
    function clearHint() {
      root.clearTimeout(state.hintTimer);
      document.removeEventListener("pointerdown", clearHintOnce, true);
      document.removeEventListener("keydown", clearHintOnce, true);
      if (state.hint) { state.hint.remove(); state.hint = null; }
      if (!state.tour) hideRing();
    }
    function scrollTo(node) {
      try { node.scrollIntoView({ block: "center", inline: "nearest", behavior: reduceMotion ? "auto" : "smooth" }); } catch (e) { try { node.scrollIntoView(); } catch (e2) { /* ignore */ } }
    }

    // --- 짚는 테두리 + 말풍선 ---
    var target = null;
    function showRing(node) {
      target = node;
      if (!state.ring) {
        state.ring = el("div", "aph-ring");
        state.ring.setAttribute("data-aph", "ring");
        state.ring.setAttribute("aria-hidden", "true");
        document.body.appendChild(state.ring);
        root.addEventListener("resize", scheduleReposition);
        document.addEventListener("scroll", scheduleReposition, true);
      }
      repositionNow();
    }
    function hideRing() {
      target = null;
      if (state.ring) { state.ring.remove(); state.ring = null; }
      root.removeEventListener("resize", scheduleReposition);
      document.removeEventListener("scroll", scheduleReposition, true);
    }
    function scheduleReposition() {
      if (state.raf) return;
      state.raf = root.requestAnimationFrame(function () { state.raf = 0; repositionNow(); });
    }
    function repositionNow() {
      if (!target) return;
      if (!target.isConnected) { if (state.tour) advance(1, true); else clearHint(); return; }
      var r = target.getBoundingClientRect();
      var ring = state.ring;
      if (ring) {
        ring.style.left = Math.round(r.left - 4) + "px";
        ring.style.top = Math.round(r.top - 4) + "px";
        ring.style.width = Math.round(r.width + 8) + "px";
        ring.style.height = Math.round(r.height + 8) + "px";
      }
      placeBubble(target);
    }
    function makeBubble(opts) {
      var b = el("div", "aph-bubble");
      b.setAttribute("data-aph", "bubble");
      var text = el("p", "aph-bubble-text");
      text.id = "aph-bubble-text";
      fill(text, opts.text);
      b.appendChild(text);
      if (opts.hintOnly) { b.setAttribute("role", "status"); }
      document.body.appendChild(b);
      return b;
    }
    function currentBubble() { return state.bubble || state.hint; }
    function placeBubble(node) {
      var b = currentBubble();
      if (!b || !node) return;
      var r = node.getBoundingClientRect();
      var vp = { width: root.innerWidth || document.documentElement.clientWidth, height: root.innerHeight || document.documentElement.clientHeight };
      b.style.width = "";
      b.style.left = "0px"; b.style.top = "0px"; b.style.right = ""; b.style.bottom = "";
      var size = { width: Math.min(340, vp.width - 16), height: b.offsetHeight };
      b.style.width = size.width + "px";
      size.height = b.offsetHeight;
      var pos = computeBubblePosition({ left: r.left, top: r.top, width: r.width, height: r.height }, size, vp, 12);
      b.classList.toggle("aph-dock", !!pos.dock);
      if (pos.dock) {
        b.style.left = pos.left + "px"; b.style.width = pos.width + "px";
        if (pos.dock === "top") { b.style.top = "8px"; b.style.bottom = "auto"; } else { b.style.top = "auto"; b.style.bottom = "calc(8px + env(safe-area-inset-bottom, 0px))"; }
      } else {
        b.style.left = Math.round(pos.left) + "px"; b.style.top = Math.round(pos.top) + "px"; b.style.width = Math.round(pos.width) + "px"; b.style.bottom = "auto";
      }
    }
    function clearBubbleOnly() { if (state.hint) { state.hint.remove(); state.hint = null; } }

    // --- 따라 하기 ---
    function stepAvailable(step) { return !!findVisible(step.sel); }
    function startTour(auto) {
      var screen = currentScreen();
      if (!screen || !screen.tour.length) return false;
      closePanel(false);
      clearHint();
      closeTour(false);
      var tour = createTour(screen.tour, stepAvailable);
      if (!tour.start()) { warn("따라 하기: 이 화면에 짚을 요소가 없음"); return false; }
      state.tour = tour;
      state.tourKey = state.key;
      state.tourAuto = !!auto;
      state.lastFocus = document.activeElement && document.activeElement !== document.body ? document.activeElement : null;
      document.addEventListener("keydown", tourKeydown, true);
      showStep();
      return true;
    }
    function showStep() {
      var tour = state.tour;
      if (!tour) return;
      var step = tour.current();
      var node = step && findVisible(step.sel);
      if (!node) { advance(1, true); return; }
      scrollTo(node);
      showRing(node);
      if (state.bubble) { state.bubble.remove(); state.bubble = null; }
      var pos = tour.position();
      var b = el("div", "aph-bubble aph-tour-bubble");
      b.setAttribute("data-aph", "bubble");
      b.setAttribute("role", "dialog");
      b.setAttribute("aria-modal", "false");
      b.setAttribute("aria-label", "따라 하기 " + pos.n + " / " + pos.total);
      b.setAttribute("aria-describedby", "aph-bubble-text");
      var count = el("p", "aph-bubble-count", pos.n + " / " + pos.total);
      var text = el("p", "aph-bubble-text");
      text.id = "aph-bubble-text";
      fill(text, step.text);
      var row = el("div", "aph-bubble-actions");
      var skip = el("button", "aph-skip", tour.isLast() ? "닫기" : "건너뛰기");
      skip.type = "button";
      skip.addEventListener("click", function () { closeTour(true); });
      row.appendChild(skip);
      if (tour.hasPrev()) {
        var prev = el("button", "aph-prev", "이전");
        prev.type = "button";
        prev.addEventListener("click", function () { advance(-1, false); });
        row.appendChild(prev);
      }
      var next = el("button", "aph-next", tour.isLast() ? "끝" : "다음");
      next.type = "button";
      next.addEventListener("click", function () { if (tour.isLast()) closeTour(true); else advance(1, false); });
      row.appendChild(next);
      b.appendChild(count);
      b.appendChild(text);
      b.appendChild(row);
      document.body.appendChild(b);
      state.bubble = b;
      placeBubble(node);
      // 스크롤이 끝난 뒤(부드러운 이동)에도 자리를 다시 잡는다.
      root.setTimeout(scheduleReposition, 320);
      try { next.focus({ preventScroll: true }); } catch (e) { /* ignore */ }
    }
    function advance(dir, silent) {
      var tour = state.tour;
      if (!tour) return;
      var step = dir > 0 ? tour.next() : tour.prev();
      if (!step) { closeTour(true); return; }
      showStep();
    }
    function tourKeydown(e) {
      if (!state.tour) return;
      if (e.key === "Escape") { e.preventDefault(); e.stopPropagation(); closeTour(true); return; }
      if (e.key === "Tab" && state.bubble) {
        var items = state.bubble.querySelectorAll("button");
        if (!items.length) return;
        var first = items[0], last = items[items.length - 1];
        var active = document.activeElement;
        if (!state.bubble.contains(active)) { e.preventDefault(); (e.shiftKey ? last : first).focus(); }
        else if (e.shiftKey && active === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && active === last) { e.preventDefault(); first.focus(); }
      }
    }
    function closeTour(restoreFocus) {
      if (!state.tour) return;
      var key = state.tourKey;
      state.tour = null;
      document.removeEventListener("keydown", tourKeydown, true);
      if (state.bubble) { state.bubble.remove(); state.bubble = null; }
      hideRing();
      if (key) seen.mark(key);
      if (restoreFocus && state.lastFocus && state.lastFocus.isConnected) { try { state.lastFocus.focus({ preventScroll: true }); } catch (e) { /* ignore */ } }
    }

    // --- 화면이 바뀌는 것을 따라가기 ---
    function automated() { try { return !!(root.navigator && root.navigator.webdriver); } catch (e) { return false; } }
    function anotherLayerOpen() {
      try { return !!document.querySelector("dialog[open], [role='dialog'][aria-modal='true']:not([data-aph])"); } catch (e) { return false; }
    }
    function scheduleAuto() {
      root.clearTimeout(state.autoTimer);
      state.autoToken += 1;
      var token = state.autoToken;
      var key = state.key;
      var screen = currentScreen();
      if (!screen || screen.tour.length < 2 || seen.has(key) || automated()) return;
      var tries = 0;
      (function poll() {
        state.autoTimer = root.setTimeout(function () {
          if (token !== state.autoToken || state.key !== key || state.tour || state.panel) return;
          if (anotherLayerOpen()) { if (++tries < 16) poll(); return; }
          var tour = createTour(screen.tour, stepAvailable);
          if (tour.total() >= 2) { startTour(true); return; }
          if (++tries < 16) poll();
        }, tries === 0 ? 900 : 500);
      })();
    }
    function refresh() {
      var key = readKey();
      var changed = key !== state.key;
      if (changed) {
        closePanel(false);
        closeTour(false);
        clearHint();
        state.key = key;
      }
      var screen = currentScreen();
      fab.hidden = !screen;
      var offset = screen && screen.fabBottom != null ? screen.fabBottom : null;
      // 좁은 화면에서만 쓰는 아래 여백(호스트의 하단 메뉴·고정 단추 위로 올린다). 넓은 화면은 CSS 기본값.
      if (offset != null) fab.style.setProperty("--aph-fab-bottom-m", offset + "px"); else fab.style.removeProperty("--aph-fab-bottom-m");
      if (changed && screen) scheduleAuto();
    }
    function scheduleRefresh() {
      if (state.refreshTimer) return;
      state.refreshTimer = root.setTimeout(function () { state.refreshTimer = 0; refresh(); }, 200);
    }
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && state.panel && !state.tour) { e.preventDefault(); closePanel(true); }
    });
    // 스크롤하는 동안은 "?" 단추를 잠깐 비켜 둔다(오른쪽 끝 단추를 가리지 않게). 멈추면 돌아온다.
    var awayTimer = 0;
    document.addEventListener("scroll", function () {
      if (state.panel) return;
      fab.classList.add("aph-fab-away");
      root.clearTimeout(awayTimer);
      awayTimer = root.setTimeout(function () { fab.classList.remove("aph-fab-away"); }, 700);
    }, { capture: true, passive: true });

    function attach() {
      document.body.appendChild(fab);
      refresh();
      try {
        var mo = new root.MutationObserver(scheduleRefresh);
        mo.observe(document.body, { childList: true, subtree: true });
      } catch (e) { /* 관찰이 안 되면 주소 변화와 클릭 뒤에만 다시 읽는다 */ }
      root.addEventListener("popstate", scheduleRefresh);
      root.addEventListener("hashchange", scheduleRefresh);
      document.addEventListener("click", scheduleRefresh, true);
    }
    if (document.body) attach(); else document.addEventListener("DOMContentLoaded", attach, { once: true });

    return {
      open: openPanel,
      close: function () { closePanel(true); },
      startTour: function () { return startTour(false); },
      refresh: refresh,
      seen: seen,
      currentKey: function () { return state.key; }
    };
  }

  return {
    mount: mount,
    validateDef: validateDef,
    createTour: createTour,
    createSeenStore: createSeenStore,
    splitEmphasis: splitEmphasis,
    computeBubblePosition: computeBubblePosition,
    limits: { maxLines: MAX_LINES, maxTourSteps: MAX_TOUR_STEPS }
  };
});
