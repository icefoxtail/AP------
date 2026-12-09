const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const { test } = require("node:test");
const output = require("../archive/archive2-output.js");
const { readWorkspace } = require("./helpers/archive2-workspace-source.cjs");

// 2는 풀이 자리가 넓어 원장님이 쓰는 배치이고 8은 기존 값이다: 둘 다 같은 경로로 끝까지 가야 한다.
for (const QPP of [2, 8]) test(`original QPP ${QPP} stays identical from preview URL through assignment snapshot and PDF identity`, async () => {
  const entry = fs.readFileSync(path.join(__dirname, "../archive/archive2-entry.js"), "utf8");
  const workspace = readWorkspace();
  const projectionVersion = "archive2-canonical-v1:current-catalog-version";
  const previewStart = workspace.indexOf("async function buildOriginalSourceOutput(");
  const previewEnd = workspace.indexOf("async function originalOutputUrl(", previewStart);
  const previewProducer = workspace.slice(previewStart, previewEnd);
  assert.notEqual(previewStart, -1);
  assert.match(previewProducer, /qpp:\s*settings\.qpp/);
  assert.match(workspace, /if \(!saved\) return buildOriginalSourceOutput\(e, mode, s(?:, preview)?\)/);
  const exam = { file: "original/middle/m1/qpp8.js", subject: "수학", grade: "중1", identityTitle: "QPP 8 시험" };
  const questions = [{ questionUid: "qpp8-question-1", question: "1 + 1 = ?", answer: "2" }];
  const assignmentTarget = { qpp: 4, view: "select", classState: {}, previewOpen: false, progress: null };
  const store = new Map([["APMATH_SESSION", JSON.stringify({ id: "teacher-qpp8" })]]);
  const localStorage = {
    getItem: key => store.get(key) ?? null,
    setItem: (key, value) => store.set(key, String(value)),
  };
  const window = {
    Archive2Output: output,
    addEventListener() {},
  };
  const location = {
    search: `?archive2Issue=original%2Fmiddle%2Fm1%2Fqpp8.js&archive2Embedded=1&index_version=${encodeURIComponent(projectionVersion)}&qpp=${QPP}`,
    origin: "https://example.test",
    href: `https://example.test/archive/index.html?archive2Issue=original%2Fmiddle%2Fm1%2Fqpp8.js&archive2Embedded=1&index_version=${encodeURIComponent(projectionVersion)}&qpp=${QPP}`,
    pathname: "/archive/index.html",
  };
  const catalog = { exams: [exam], sourceHashes: [[exam.file, "source-qpp8-hash"]] };
  const sandbox = {
    window,
    parent: window,
    location,
    document: { documentElement: { classList: { add() {} } } },
    localStorage,
    URLSearchParams,
    AssignTarget: assignmentTarget,
    Archive2Core: { decodeCatalog: value => value },
    Archive2Source: { load: async () => questions },
    normalizedExams: () => [exam],
    openAssignTargetPanel: async (_item, qpp) => { assignmentTarget.qpp = qpp; },
    fetch: async () => ({ ok: true, json: async () => catalog }),
  };

  vm.runInNewContext(entry, sandbox, { filename: "archive2-entry.js" });
  assert.equal(await window.openArchive2OriginalIssue(), true);
  assert.equal(assignmentTarget.qpp, QPP, `URL QPP ${QPP} must not be reset to four`);
  window.setArchive2OriginalQpp(QPP);
  const assignmentBody = await window.prepareArchive2OriginalAssignment(
    { id: "class-qpp8" },
    exam,
    { studentIds: ["student-qpp8"] },
  );

  assert.equal(assignmentBody.pdf_qpp, QPP);
  assert.equal(assignmentBody.original_payload_json.meta.qpp, QPP);
  assert.equal(assignmentBody.index_version, projectionVersion);
  assert.equal(Object.hasOwn(assignmentBody, "session_token"), false);
  assert.equal(Object.hasOwn(assignmentBody, "teacher_id"), false);

  const { buildPdfIdentity } = await import("../apmath/worker-backup/worker/routes/exam-pdf.js");
  const pdfIdentity = await buildPdfIdentity({
    id: "assignment-qpp8",
    class_id: "class-qpp8",
    archive_file: `exams/${exam.file}`,
    archive2_write_key: "archive2-write-qpp8",
    pdf_qpp: assignmentBody.pdf_qpp,
    question_count: assignmentBody.original_payload_json.questions.length,
    mixed_payload_json: JSON.stringify(assignmentBody.original_payload_json),
  });
  assert.equal(pdfIdentity.qpp, QPP);
  assert.equal(pdfIdentity.outputEnvelope.meta.qpp, QPP);
});

test("original assignment iframe carries the loaded catalog projection version", () => {
  const workspace = readWorkspace();
  const start = workspace.indexOf("function openOriginalIssue(exam, step = \"review\") {");
  const end = workspace.indexOf("function openSavedPaperIssue(id) {", start);
  assert.notEqual(start, -1);
  assert.notEqual(end, -1);

  const projectionVersion = "archive2-canonical-v1:current-catalog-version";
  const state = { catalog: { indexVersion: projectionVersion } };
  let dialogHtml = "";
  const modal = { classList: { add() {} } };
  const context = {
    state,
    URL,
    location: { href: "https://example.test/archive/workspace.html" },
    originalSettingsForExam: () => ({ qpp: 8, header: { title: "시험지" } }),
    O: { displayTitle: () => "시험지", markup: () => "" },
    button: () => "",
    esc: value => String(value).replace(/&/g, "&amp;"),
    showDialog(_title, html) { dialogHtml = html; },
    setOriginalStep() {},
    $: () => modal,
  };
  vm.runInNewContext(workspace.slice(start, end), context, { filename: "archive2-workspace-original-issue.js" });
  context.openOriginalIssue({ file: "original/sample.js", qCount: 1 }, "targets");

  const iframe = dialogHtml.match(/<iframe id="original-issue-frame"[^>]*src="([^"]+)"/);
  assert.ok(iframe, "the original assignment iframe is present");
  const url = new URL(iframe[1].replace(/&amp;/g, "&"));
  assert.equal(url.searchParams.get("index_version"), projectionVersion);
  assert.equal(url.searchParams.has("session_token"), false);
  assert.equal(url.searchParams.has("teacher_id"), false);
});

test("원본 기출의 쪽당 문항 선택지는 한 집합이다: 출제 패널·열기 진입·기억값이 모두 2·4·6·8이고 서버가 받는 집합 안에 있다", () => {
  const read = (...parts) => fs.readFileSync(path.join(__dirname, "..", ...parts), "utf8");
  const list = (source, re) => JSON.parse(source.match(re)[1]);
  const fromAssign = list(read("archive", "archive2-assign.js"), /const QPP_VALUES = (\[[\d, ]+\]);/);
  const fromEntry = list(read("archive", "archive2-entry.js"), /const ORIGINAL_QPP_VALUES = (\[[\d, ]+\]);/);
  const fromCore = list(read("archive", "archive2-workspace-core.js"), /const qpp = (\[[\d, ]+\])\.includes\(storedQpp\)/);
  assert.deepEqual(fromAssign, [2, 4, 6, 8]);
  assert.deepEqual(fromEntry, fromAssign);
  assert.deepEqual(fromCore, fromAssign);
  for (const n of fromAssign) assert.equal(output.settings({ qpp: n }).qpp, n, `Archive2Output이 ${n}를 그대로 받는다`);
  const contract = require("../archive/archive2-output-contract.js");
  for (const n of [1, ...fromAssign]) assert.ok(contract.supportsQpp(n, "archive2-original"));
  for (const n of [16, 32]) assert.equal(contract.supportsQpp(n, "archive2-original"), false);
  for (const file of ["exams.js", "archive2.js", "exam-pdf.js"]) {
    assert.match(read("apmath", "worker-backup", "worker", "routes", file), /outputContract\.supportsQpp\(/, `${file}가 공통 출력 설정을 검증한다`);
  }
});
