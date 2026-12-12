// 메타 결속 지문(텍스트 판 text-v1)의 node 쪽 공용 도구: 지문 계산과 "재결속 기록" 읽기·대조.
// 결정: docs/agents/metadata.md "메타 결속 지문 범위: 발문과 보기만 본다". 지문 계산 규칙은 archive/question-binding.js 한 곳이다.
// 여기서는 그 모듈이 만든 직렬화를 node crypto로 해시할 뿐이다(bindingFingerprint와 같은 값이어야 하며 테스트가 대조한다).
// 재결속 기록(archive/data/meta-foundation/text-binding-rebinds.v1.json)은 "등록 당시의 5필드/내용 지문 X가 가리키던 문항의
// 발문·보기가 지금과 같다"는 사실(entries, 동결)과, 승인된 교정을 거쳐 지금 text가 되었다는 사실(revisions, 추가 전용)을 남긴 것이다. 소비자(카탈로그 빌더·등록기)는 기존 지문이 일치하면 이전과 똑같이
// 동작하고, 일치하지 않을 때만 이 기록을 본다. 기록은 발문·보기가 지금과 같을 때만 효력이 있다(현재 text-v1과 대조).
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import vm from "node:vm";
import { execFileSync } from "node:child_process";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const QuestionBinding = require("../../question-binding.js");

export const TEXT_BINDING_VERSION = QuestionBinding.VERSION; // "text-v1"
export const REBINDS_SCHEMA = "meta-text-binding-rebinds-v1";
export const REBINDS_PATH = "archive/data/meta-foundation/text-binding-rebinds.v1.json";

const sha256 = (value) => crypto.createHash("sha256").update(value).digest("hex");

// 기존 지문 두 가지(등록기·카탈로그의 sourceFingerprint/contentFingerprint와 같은 식. 테스트가 등록기 수출과 대조한다).
export const sourceFingerprint = (q) => sha256(JSON.stringify({
  content: q.content ?? null, choices: Array.isArray(q.choices) ? q.choices : null,
  answer: q.answer ?? null, solution: q.solution ?? null, image: q.image ?? null }));
export const contentFingerprint = (q) => sha256(JSON.stringify({
  content: q.content ?? null, choices: Array.isArray(q.choices) ? q.choices : null, image: q.image ?? null }));

// text-v1 지문(hex). 발문이 비었거나 choices 형식이 잘못된 문항은 지문을 만들 수 없으므로 null(결속 불가)을 돌려준다.
export function textFingerprint(question) {
  try { return sha256(QuestionBinding.bindingSerialize(question)); } catch { return null; }
}

// 시험지 파일 전체 blob 대신 발문+보기로 묶는 검토 요청(REVIEW2·FINAL_QA)의 "원본 같음" 판정 한 곳.
// 요청이 고정한 blob(expectedBlobSha1)이 현재 파일과 달라도, 요청이 다루는 문항(ordinals, 비면 전부)의 text-v1 지문이
// 같으면 같은 문제로 본다(해설·정답·해설 그림·alt·caption만 바뀐 경우). 발문·보기(그림이 곧 발문·보기인 문항은 그림 경로 포함)가
// 바뀌었거나 문항 수가 다르거나 옛 blob을 git에서 못 읽으면 같다고 하지 않는다(기존처럼 blob drift로 거절).
// 이유: 해설 그림만 게시해도 파일 blob이 바뀌어 대기 중인 요청을 손으로 다시 고정해야 했다(결정: docs/agents/metadata.md).
export const TEXT_BOUND_REVIEW_TYPES = Object.freeze(["REVIEW2", "FINAL_QA"]);

function evaluateBank(bytes) {
  const ctx = { window: {}, console: { log() {}, warn() {}, error() {} } };
  vm.runInNewContext(Buffer.isBuffer(bytes) ? bytes.toString("utf8") : String(bytes), ctx, { timeout: 5000 });
  return ctx.window.questionBank || ctx.window.questions || ctx.questions || ctx.questionBank || ctx.window.examData?.questions;
}

export function reviewedSourceTextUnchanged({ root, expectedBlobSha1, currentBytes, ordinals = [] }) {
  if (!/^[a-f0-9]{40}$/.test(expectedBlobSha1 || "")) return { ok: false, reason: "expectedSourceBlobSha1 missing" };
  let reviewed, current;
  try {
    const old = execFileSync("git", ["cat-file", "blob", expectedBlobSha1], { cwd: root, maxBuffer: 16 * 1024 * 1024, stdio: ["ignore", "pipe", "pipe"] });
    reviewed = evaluateBank(old);
    current = evaluateBank(currentBytes);
  } catch { return { ok: false, reason: "reviewed source blob unavailable or invalid" }; }
  if (!Array.isArray(reviewed) || !Array.isArray(current) || reviewed.length !== current.length) return { ok: false, reason: "question count differs" };
  const picked = ordinals.length ? ordinals : current.map((_, i) => i + 1);
  for (const n of picked) {
    if (!Number.isInteger(n) || n < 1 || n > current.length) return { ok: false, reason: `ordinal out of range: ${n}` };
    const a = textFingerprint(reviewed[n - 1]), b = textFingerprint(current[n - 1]);
    if (a === null || a !== b) return { ok: false, reason: `stem/choices changed at question ${n}` };
  }
  return { ok: true };
}

const HEX64 = /^[a-f0-9]{64}$/;

// 기록 파일을 읽어 uid → [{fp, text}] 색인으로 만든다. 파일이 없으면 빈 색인(소비자는 기존 동작 그대로).
// 형식이 틀린 기록은 조용히 쓰지 않고 오류를 낸다(잘못된 기록으로 결속을 풀면 안 된다).
export function loadRebinds(root, rel = REBINDS_PATH) {
  const file = path.join(root, rel);
  const byUid = new Map();
  if (!fs.existsSync(file)) return { present: false, entries: 0, byUid };
  const doc = JSON.parse(fs.readFileSync(file, "utf8"));
  if (doc.schemaVersion !== REBINDS_SCHEMA || doc.textFingerprintVersion !== TEXT_BINDING_VERSION || !Array.isArray(doc.entries))
    throw new Error("text-binding-rebinds: unsupported schema or text fingerprint version");
  for (const entry of doc.entries) {
    if (!entry || typeof entry.uid !== "string" || !HEX64.test(entry.fp) || !HEX64.test(entry.text))
      throw new Error("text-binding-rebinds: malformed entry " + JSON.stringify(entry));
    if (!byUid.has(entry.uid)) byUid.set(entry.uid, []);
    byUid.get(entry.uid).push(entry);
  }
  // 승인된 교정 재결속(revisions): 같은 읽기 방식(옛 지문 fp -> 지금의 text)이고, 승인 근거(edit·commits)와 옛 text(from)를 더 갖는다.
  // entries와 섞이지 않게 따로 세고, 대조는 rebindHolds가 똑같이 한다.
  const revisions = Array.isArray(doc.revisions) ? doc.revisions : [];
  for (const entry of revisions) {
    if (!entry || typeof entry.uid !== "string" || !HEX64.test(entry.fp) || !HEX64.test(entry.text) || !HEX64.test(entry.from) ||
        !["format", "content", "figure"].includes(entry.edit) || !Array.isArray(entry.commits) || !entry.commits.length)
      throw new Error("text-binding-rebinds: malformed revision " + JSON.stringify(entry));
    if (!byUid.has(entry.uid)) byUid.set(entry.uid, []);
    byUid.get(entry.uid).push(entry);
  }
  return { present: true, entries: doc.entries.length, revisions: revisions.length, byUid };
}

// 지문 anchorFp(등록 당시 값)가 가리키던 문항의 발문·보기가 지금 문항과 같다고 기록돼 있는가.
// currentTextFp: textFingerprint(현재 문항). 같은 문항 번호의 발문·보기가 이후 바뀌었다면 기록의 text가 달라져 거짓이 된다.
// 같은 (uid, fp)가 여러 번 기록되어 있으면 **마지막** 항목만 효력이 있다(2026-11-19): byUid의 순서는 entries(동결) 다음 revisions(기록 순서)이므로
// "나중에 추가된 항목이 이긴다". 정식 수정으로 같은 지문 키의 text가 다시 바뀐 경우를 추가 전용으로 남기기 위한 규칙이고, 읽는 곳은 이 함수 하나다.
function currentRebind(rebinds, uid, anchorFp, currentTextFp) {
  if (!rebinds?.byUid || !uid || !anchorFp || !currentTextFp) return null;
  let latest = null;
  for (const entry of rebinds.byUid.get(uid) || []) if (entry.fp === anchorFp) latest = entry;
  return latest?.text === currentTextFp ? latest : null;
}

export function rebindHolds(rebinds, uid, anchorFp, currentTextFp) {
  return Boolean(currentRebind(rebinds, uid, anchorFp, currentTextFp));
}

export function approvedTextRevision(rebinds, { uid, anchorFp, currentTextFp, sourceFile, sourceOrdinal }) {
  const entry = currentRebind(rebinds, uid, anchorFp, currentTextFp);
  return entry?.edit && entry.file === sourceFile && entry.ordinal === sourceOrdinal ? entry : null;
}

// 카탈로그가 메타 힌트를 보여 줄 근거: 이 행(또는 유형 판정)이 지금과 같은 발문+보기에 대한 것인가. 결과는 둘뿐이다.
//   "row"  행 전체가 같은 발문+보기에 묶임   "type" 유형 판정(PT/TPL)만 묶임 — 행의 나머지 값은 옛 본문 기준이라 힌트에서 뺀다
//   ""     근거 없음(발문·보기가 바뀌었거나 확인 불가) — 힌트를 내보내지 않는다.
// 근거 하나라도 있으면 된다: ① 행의 내용 지문(발문+보기+그림)이 현재와 같음(그림이 같으면 발문·보기도 같다) ② 재결속 기록(동결된 1회 계산 결과)이 등록 당시 지문이 가리키던 발문·보기가 지금과 같다고 말함.
// 유형 판정은 같은 방식으로 자기 지문(typeApproval)을 본다. 값이 그 판정의 결과인지(fieldStatus)도 확인한다.
export function classifyMetaBinding({ meta, question, assignmentFingerprint, rebinds }) {
  if (meta.contentFingerprint === assignmentFingerprint) return "row";
  const textFp = textFingerprint(question);
  if (!textFp) return "";
  if (rebindHolds(rebinds, meta.questionUid, meta.contentFingerprint, textFp)) return "row";
  const approval = meta.typeApproval;
  const amended = approval?.reviewPassCount === 2 && approval.amendment &&
    /^approved/i.test(meta.fieldStatus?.problemType ?? "") && /^approved/i.test(meta.fieldStatus?.template ?? "");
  if (approval?.approvalType === "DIRECT_JUDGMENT" && (meta.fieldStatus?.problemType === "approved_direct_judgment" || amended) &&
      (approval.textBindingFingerprint === textFp || approval.judgedContentFingerprint === assignmentFingerprint ||
       rebindHolds(rebinds, meta.questionUid, approval.judgedContentFingerprint, textFp))) return "type";
  return "";
}
