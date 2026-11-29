/* AP Help: 아카이브 · APMS(선생님 앱) · 학생 포털이 같이 쓰는 "?" 도움말 모듈.
 *
 * 하는 일
 *  1. 화면 구석에 "?" 단추를 달고, 누르면 지금 화면에 해당하는 도움말 카드(하고 싶은 일 단위)를 작은 패널로 보여 준다.
 *     "?" 단추는 화면의 다른 단추·링크·입력칸(아래 고정 막대 포함)과 겹치지 않는 자리를 재서 앉는다(pickFabSpot).
 *     패널은 닫기 단추·Esc·"?" 다시 누르기·패널 바깥 누르기로 닫힌다.
 *  2. 카드의 "지금 해 보기"는 그 화면의 단추를 스크롤해 짚어 준다(요소가 없으면 조용히 건너뜀).
 *  3. 처음 들어온 화면에서만 "따라 하기"(단추를 하나씩 짚는 3~5걸음)를 자동으로 보여 준다(화면 자료에 autoTour:false 면 자동으로 띄우지 않음).
 *     봤는지는 이 브라우저(localStorage)에만 기억한다.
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
      clean.screens[key] = { title: s.title.trim(), cards: cards, tour: tour.slice(0, MAX_TOUR_STEPS), autoTour: s.autoTour !== false };
    });
    return { def: clean, problems: problems };
  }

  // 처음 들어온 화면에서 따라 하기를 저절로 띄울지. autoTour:false 인 화면(학생이 시험지를 푸는 화면 등)은 "?" 패널에서만 연다.
  function shouldAutoTour(screen, alreadySeen, isAutomated) {
    return !!(screen && screen.autoTour !== false && screen.tour && screen.tour.length >= 2 && !alreadySeen && !isAutomated);
  }

  function rectsOverlap(a, b, gap) {
    var g = gap || 0;
    return a.left < b.right + g && a.right > b.left - g && a.top < b.bottom + g && a.bottom > b.top - g;
  }

  // "?" 단추 자리 고르기. 기본 자리(오른쪽 아래)에서 위로 한 칸씩 올려 보고, 오른쪽 줄에 빈 곳이 없으면 왼쪽 줄, 그다음 사이 줄을 본다.
  // obstacles: 화면에 보이는 다른 단추·링크·입력칸의 사각형(뷰포트 좌표). 어느 것과도 겹치지 않는 첫 자리를 돌려준다.
  // 화면 아래 고정 막대(제출 띠·출제 막대·하단 메뉴)의 단추도 obstacles 에 들어 있으므로 그 위로 저절로 올라간다.
  // 빈 자리가 없으면 겹치는 단추가 가장 적은 자리를 돌려준다(free:false).
  function pickFabSpot(vp, obstacles, opts) {
    var o = opts || {};
    var size = o.size || 44;
    var margin = o.margin == null ? 12 : o.margin;
    var gap = o.gap == null ? 6 : o.gap;
    var step = o.step || 8;
    var startTop = o.startTop == null ? vp.height - size - 16 : o.startTop;
    var topLimit = o.topLimit == null ? 8 : o.topLimit;
    var list = Array.isArray(obstacles) ? obstacles : [];
    var right = vp.width - margin - size;
    // 오른쪽 줄 → 왼쪽 줄 → (둘 다 단추로 차 있으면, 예: 단원 목록 줄마다 양 끝에 단추) 그 사이 줄을 오른쪽부터.
    var xs = [right, margin];
    for (var x = right - step; x > margin; x -= step) xs.push(x);
    var best = null;
    for (var xi = 0; xi < xs.length; xi++) {
      for (var top = startTop; top >= topLimit; top -= step) {
        var cand = { left: xs[xi], top: top, right: xs[xi] + size, bottom: top + size };
        var hits = 0;
        for (var i = 0; i < list.length; i++) if (rectsOverlap(cand, list[i], gap)) hits++;
        if (!hits) return { left: cand.left, top: cand.top, free: true };
        if (!best || hits < best.hits) best = { left: cand.left, top: cand.top, hits: hits };
      }
    }
    return best ? { left: best.left, top: best.top, free: false } : { left: xs[0], top: startTop, free: false };
  }

  // 패널 바깥을 눌렀는지. 패널 안·"?" 단추·다른 도움말 층([data-aph], 바깥 막 제외)은 바깥이 아니다.
  function isOutsidePanel(target, panel, fab) {
    if (!target || !panel) return false;
    if (panel.contains && panel.contains(target)) return false;
    if (fab && fab.contains && fab.contains(target)) return false;
    var layer = target.closest ? target.closest("[data-aph]") : null;
    if (layer && layer.getAttribute("data-aph") !== "backdrop") return false;
    return true;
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
      // 바깥 막: 좁은 화면(CSS)에서만 보인다. 누르면 패널만 닫히고 그 아래 단추(예: OMR 제출)는 눌리지 않는다.
      var backdrop = el("div", "aph-backdrop");
      backdrop.setAttribute("data-aph", "backdrop");
      backdrop.setAttribute("aria-hidden", "true");
      backdrop.addEventListener("click", function (e) { e.preventDefault(); e.stopPropagation(); closePanel(true); });
      document.body.appendChild(backdrop);
      document.body.appendChild(panel);
      state.panel = panel;
      state.backdrop = backdrop;
      // 넓은 화면: 패널 바깥을 누르면 패널을 닫고, 누른 것은 그대로 동작한다.
      document.addEventListener("pointerdown", outsideDown, true);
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
    function outsideDown(e) {
      if (!state.panel) return;
      if (e.target === state.backdrop) return; // 바깥 막은 click 에서 닫는다
      if (isOutsidePanel(e.target, state.panel, fab)) closePanel(false);
    }
    function closePanel(restoreFocus) {
      if (!state.panel) return;
      document.removeEventListener("pointerdown", outsideDown, true);
      if (state.backdrop) { state.backdrop.remove(); state.backdrop = null; }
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
      try { return !!document.querySelector("dialog[open]"); } catch (e) { return false; }
    }
    function scheduleAuto() {
      root.clearTimeout(state.autoTimer);
      state.autoToken += 1;
      var token = state.autoToken;
      var key = state.key;
      var screen = currentScreen();
      if (!shouldAutoTour(screen, seen.has(key), automated())) return;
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
      if (screen) {
        placeFab();
        // 고정 막대가 미끄러져 나오는 화면(한꺼번에 출제 등)은 움직임이 끝난 뒤 한 번 더 잰다.
        root.clearTimeout(state.placeTimer);
        state.placeTimer = root.setTimeout(placeFab, 400);
      }
      if (changed && screen) scheduleAuto();
    }
    // --- "?" 단추 자리: 화면의 다른 단추와 겹치지 않는 곳 ---
    var OBSTACLE_SEL = 'button, a, [role="button"], input:not([type="hidden"]), select, textarea, summary';
    function obstacleRects(vw, vh) {
      var out = [];
      var list;
      seenBars = typeof root.Map === "function" ? new root.Map() : null;
      try { list = document.querySelectorAll(OBSTACLE_SEL); } catch (e) { return out; }
      for (var i = 0; i < list.length; i++) {
        var n = list[i];
        if (n === fab || (n.closest && n.closest("[data-aph]"))) continue;
        var r = n.getBoundingClientRect();
        if (r.width < 1 || r.height < 1 || r.bottom <= 0 || r.top >= vh || r.right <= 0 || r.left >= vw) continue;
        var cs = root.getComputedStyle ? root.getComputedStyle(n) : null;
        if (cs && cs.visibility === "hidden") continue;
        out.push({ left: r.left, top: r.top, right: r.right, bottom: r.bottom });
        // 화면 끝 줄 근처의 단추가 고정·sticky 막대 안에 있으면 막대 전체(안내 글 포함)를 피한다.
        // 화면 높이 40%가 넘는 큰 틀은 막대로 보지 않는다.
        if (r.right >= vw - 90 || r.left <= 90) {
          var bar = fixedBarOf(n, vh, seenBars);
          if (bar) out.push(bar);
        }
      }
      return out;
    }
    var seenBars = null;
    function fixedBarOf(node, vh, cache) {
      if (!root.getComputedStyle || !cache) return null;
      for (var p = node.parentElement; p && p !== document.body && p !== document.documentElement; p = p.parentElement) {
        if (cache.has(p)) return null;
        cache.set(p, true);
        var pos = root.getComputedStyle(p).position;
        if (pos === "fixed" || pos === "sticky") {
          var r = p.getBoundingClientRect();
          return r.height > 0 && r.height < vh * 0.4 ? { left: r.left, top: r.top, right: r.right, bottom: r.bottom } : null;
        }
      }
      return null;
    }
    function placeFab() {
      if (fab.hidden || !fab.isConnected) return;
      try {
        fab.style.left = ""; fab.style.top = ""; fab.style.right = ""; fab.style.bottom = "";
        // 비켜 두기(scale) 중에도 실제 크기로 재도록 변형이 없는 배치 값(offset*)을 쓴다.
        var w = fab.offsetWidth, h = fab.offsetHeight;
        var base = { left: fab.offsetLeft, top: fab.offsetTop, width: w, right: fab.offsetLeft + w, bottom: fab.offsetTop + h };
        var vw = document.documentElement.clientWidth || root.innerWidth;
        var vh = document.documentElement.clientHeight || root.innerHeight;
        if (!base.width || !vw || !vh) return;
        var spot = pickFabSpot({ width: vw, height: vh }, obstacleRects(vw, vh), {
          size: base.width, margin: Math.max(0, vw - base.right), startTop: base.top, topLimit: 8
        });
        if (Math.abs(spot.left - base.left) < 1 && Math.abs(spot.top - base.top) < 1) return;
        fab.style.left = Math.round(spot.left) + "px";
        fab.style.top = Math.round(spot.top) + "px";
        fab.style.right = "auto";
        fab.style.bottom = "auto";
      } catch (e) { /* 자리를 못 재면 CSS 기본 자리에 둔다 */ }
    }
    function scheduleRefresh() {
      if (state.refreshTimer) return;
      state.refreshTimer = root.setTimeout(function () { state.refreshTimer = 0; refresh(); }, 200);
    }
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && state.panel && !state.tour) { e.preventDefault(); closePanel(true); }
    });
    // 스크롤하는 동안은 "?" 단추를 잠깐 비켜 둔다(오른쪽 끝 단추를 가리지 않게). 멈추면 빈 자리를 다시 재고 돌아온다.
    var awayTimer = 0;
    document.addEventListener("scroll", function () {
      if (state.panel) return;
      fab.classList.add("aph-fab-away");
      root.clearTimeout(awayTimer);
      awayTimer = root.setTimeout(function () { placeFab(); fab.classList.remove("aph-fab-away"); }, 700);
    }, { capture: true, passive: true });
    var resizeTimer = 0;
    root.addEventListener("resize", function () {
      root.clearTimeout(resizeTimer);
      resizeTimer = root.setTimeout(placeFab, 200);
    });

    function attach() {
      document.body.appendChild(fab);
      refresh();
      try {
        // 화면 내용이 바뀌거나(새 목록·막대) 호스트가 class·hidden 으로 막대를 띄우면 다시 읽는다. 도움말 자신의 변화는 무시한다.
        var mo = new root.MutationObserver(function (records) {
          for (var i = 0; i < records.length; i++) {
            var t = records[i].target;
            var node = t && t.nodeType === 1 ? t : t && t.parentElement;
            if (records[i].type === "childList" && t === document.body) {
              var added = records[i].addedNodes, removed = records[i].removedNodes, ours = true;
              for (var a = 0; a < added.length; a++) if (!(added[a].getAttribute && added[a].getAttribute("data-aph"))) ours = false;
              for (var r = 0; r < removed.length; r++) if (!(removed[r].getAttribute && removed[r].getAttribute("data-aph"))) ours = false;
              if (ours) continue;
            }
            if (node && node.closest && node.closest("[data-aph]")) continue;
            scheduleRefresh();
            return;
          }
        });
        mo.observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ["class", "hidden"] });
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
    shouldAutoTour: shouldAutoTour,
    pickFabSpot: pickFabSpot,
    isOutsidePanel: isOutsidePanel,
    limits: { maxLines: MAX_LINES, maxTourSteps: MAX_TOUR_STEPS }
  };
});
