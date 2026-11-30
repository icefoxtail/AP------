// 옛 출제 되돌림 스위치(?assign=legacy)는 2026-11-29 폐지했다: 주소에 있어도 무시하고 출제는 새 패널로 간다.
// 실제 workspace 스크립트를 불러와 주소 재작성(replaceState/pushState)을 실제처럼 location에 반영하며 확인한다.
const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");
const crypto = require("node:crypto");
const Assign = require("../archive/archive2-assign.js");
const core = require("../archive/archive2-core.js");
const { loadWorkspace } = require("./helpers/archive2-workspace-source.cjs");

const FILE = "2025/왕운중-중1-1학기-중간.js";
const EXAM = { file: FILE, school: "왕운중", grade: "중1", year: "2025", semester: 1, examType: "mid", contentType: "기출", subject: "중1 수학", qCount: 3, identityTitle: "t" };

function load(search) {
  const events = new Map(), nodes = new Map(), storage = new Map();
  const node = (id) => {
    if (!nodes.has(id)) nodes.set(id, {
      id, innerHTML: "", textContent: "", dataset: {}, hidden: false, open: false,
      setAttribute() {}, addEventListener() {}, querySelectorAll: () => [],
      classList: { toggle() {}, add() {}, remove() {} }, close() {}, showModal() { this.open = true; },
    });
    return nodes.get(id);
  };
  const opened = [], legacy = [], pushes = [], replaces = [];
  const context = {
    console, crypto, URL, URLSearchParams, structuredClone, Date,
    location: new URL("https://archive.test/archive/workspace.html" + search),
    scrollY: 0, scrollTo() {},
    setTimeout: () => 0, clearTimeout() {}, matchMedia: () => ({ matches: false }),
    atob: (v) => Buffer.from(v, "base64").toString("binary"),
    btoa: (v) => Buffer.from(v, "binary").toString("base64"),
    localStorage: { getItem: (k) => storage.get(k) ?? null, setItem: (k, v) => storage.set(k, v) },
    open: () => ({}),
    document: {
      baseURI: "https://archive.test/archive/workspace.html", activeElement: { id: "opener" },
      getElementById: node, querySelector: () => null, querySelectorAll: () => [], body: { dataset: {} },
      addEventListener: (name, callback) => { if (!events.has(name)) events.set(name, []); events.get(name).push(callback); },
    },
    addEventListener: (name, callback) => { if (!events.has(name)) events.set(name, []); events.get(name).push(callback); },
    fetch: async () => { throw new Error("unexpected network"); },
    Archive2Core: core, Archive2Canonical: core.Canonical,
    ProblemBankMeta: require("../archive/problem-bank-meta.js"),
    Archive2Output: require("../archive/archive2-output.js"),
    Archive2Papers: require("../archive/archive2-papers.js"),
    Archive2History: require("../archive/archive2-history.js"),
    Archive2Source: require("../archive/archive2-source.js"),
    Archive2Similar: require("../archive/archive2-similar.js"),
    Archive2Assign: { open: (o) => opened.push(o), isOpen: () => false },
  };
  // 실제 브라우저처럼 주소 변경이 location에 반영된다.
  context.history = {
    state: null,
    pushState(s, t, url) { pushes.push(String(url)); context.location = new URL(String(url), context.location); },
    replaceState(s, t, url) { replaces.push(String(url)); context.location = new URL(String(url), context.location); },
  };
  context.window = context;
  const ctx = vm.createContext(context);
  loadWorkspace(Object.assign(ctx, { __legacy: legacy }), `
    render = () => {};
    openOriginalIssue = (exam, step) => { globalThis.__legacy.push(["original", exam.file, step]); };
    openSavedPaperIssue = (id) => { globalThis.__legacy.push(["saved", id]); };
    globalThis.workspaceTest = { state, routeUrl, replaceUrlState, replaceFinderUrlState, openOriginalAssign, openSavedPaperAssign,
      showSavedLibrary, openRouteInPage };
  `);
  const w = ctx.workspaceTest;
  w.state.catalog = { indexVersion: "iv", sourceHashes: [[FILE, "hash"]], exams: [EXAM] };
  w.state.view = "find";
  return { w, ctx, opened, legacy, pushes, replaces, loc: () => ctx.location };
}

test("되돌림 스위치는 없다: assign=legacy를 줘도 상태에 남지 않고 다시 쓴 주소에도 붙지 않는다", async () => {
  const h = load("?view=find&assign=legacy&material=exam");
  assert.equal("assignLegacy" in h.w.state, false, "옛 출제 스위치 상태가 없다");
  assert.equal(typeof Assign.useLegacy, "undefined", "패널에 되돌림 판정 함수가 없다");
  h.w.replaceUrlState();
  assert.equal(h.loc().searchParams.has("assign"), false, "다시 쓴 주소에 assign이 붙지 않는다");
  assert.equal(h.loc().searchParams.get("view"), "find");
  h.w.state.view = "saved";
  h.w.showSavedLibrary();
  assert.ok(h.pushes.every((url) => !/assign=/.test(url)));
  assert.equal(h.w.openRouteInPage("workspace.html?view=compose"), true);
  assert.equal(h.loc().searchParams.has("assign"), false);
});

test("assign=legacy 주소에서도 원본·저장본 출제는 새 출제 패널로 간다(옛 iframe 없음)", async () => {
  const h = load("?view=find&assign=legacy&material=exam");
  h.w.openOriginalAssign(EXAM);
  await h.w.openSavedPaperAssign("00000000-0000-4000-8000-000000000001", { papers: [{ id: "00000000-0000-4000-8000-000000000001", title: "t", question_count: 3 }] });
  assert.equal(h.legacy.length, 0, "옛 iframe 길로 가지 않는다");
  assert.equal(h.opened.length, 2, "두 출제 모두 새 패널이 열린다");
});

test("스위치가 없는 주소도 그대로 새 패널이 열린다", async () => {
  const h = load("?view=find&material=exam");
  h.w.replaceUrlState();
  assert.equal(h.loc().searchParams.has("assign"), false);
  h.w.openOriginalAssign(EXAM);
  assert.equal(h.opened.length, 1);
  assert.equal(h.legacy.length, 0);
});
