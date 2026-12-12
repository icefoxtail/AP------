// Direct type judgment (DIRECT_JUDGMENT, TYPE_ONLY) lane of the reviewed-exam registrar.
// The fixture is a small repository-shaped temp root; the last test is a read-only dry run against the real data.
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import os from "node:os";
import crypto from "node:crypto";
import vm from "node:vm";
import { fileURLToPath } from "node:url";
import { registerReviewedExamV2, receiptRecordMatchesRow } from "../archive/tools/meta-foundation/reviewed-exam-registration-v2.mjs";
import { checkSubUnitAmendmentConsumer, verifyChangedUidConsumerApproval } from "../archive/tools/meta-foundation/verify-changed-uid-consumer-approval.mjs";
import { DIRECT_JUDGMENT, TYPE_FIELD_STATUS, DECISION_DOCUMENT, TYPE_AMENDMENT_REVIEW_SCHEMA, STANDARD_SCOPE_AMENDMENT_REVIEW_SCHEMA, SUBUNIT_AMENDMENT_REVIEW_SCHEMA, subUnitAmendmentStateSha256, typeAmendmentStateSha256 } from "../archive/tools/meta-foundation/register-type-judgment.mjs";
import { classifyMetaBinding, textFingerprint } from "../archive/tools/meta-foundation/text-binding-lib.mjs";
import { createTypeBatch, isTypeBatchRequest } from "../archive/tools/meta-foundation/register-type-batch.mjs";
import { questionMetadataText, SHARD_DIR, shardKey, splitMetadataFile, syncMetadataShards } from "../archive/tools/meta-foundation/question-metadata-format.mjs";
import { registerRequests, loadTypeBatchRuntime } from "../tools/ci/register-reviewed-meta-requests.mjs";
import { isMetadataConflict } from "../archive/tools/metadata-conflict-field.mjs";
import {
  addReviewedCourseOption, currentReviewedMiddleFilterScope, loadScopeAmendmentDisplay, reviewedMiddleFirstFinalScopes,
} from "../archive/tools/meta-foundation/scope-amendment-display.mjs";
import canonical from "../archive/archive2-canonical.js";
import ProblemBankMeta from "../archive/problem-bank-meta.js";

const repo = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const CANON = "archive/data/meta-foundation/canonical";
const META = "archive/data/question_metadata.json";
const IDENTITY = "archive/data/question_identity_map.json";
const MASTER = "archive/data/master_tables/js_archive_tag_master.json";
const SOURCE = "fixture/exam.js";
const SECTION = "CURRENT — 유형(PT/TPL) 판정은 직접 판정 결과를 정본으로 받는다";
const COURSE = "중1 수학";
const hash = bytes => crypto.createHash("sha256").update(bytes).digest("hex");
const blob = bytes => crypto.createHash("sha1").update(`blob ${Buffer.byteLength(bytes)}\0`).update(bytes).digest("hex");
const j = v => JSON.stringify(v, null, 2) + "\n";
const fingerprints = q => ({
  sourceFingerprint: hash(JSON.stringify({ content: q.content, choices: q.choices, answer: q.answer, solution: q.solution, image: q.image })),
  contentFingerprint: hash(JSON.stringify({ content: q.content, choices: q.choices, image: q.image }))
});
const TYPE_KEYS = ["problemTypeKey", "templateKey", "typeApproval"];
const withoutType = row => {
  const copy = structuredClone(row);
  for (const key of TYPE_KEYS) delete copy[key];
  if (copy.fieldStatus) { delete copy.fieldStatus.problemType; delete copy.fieldStatus.template; }
  return copy;
};

function fixture(t, { rowMutations = {} } = {}) {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "archive-type-judgment-"));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  const put = (p, value) => { const full = path.join(root, p); fs.mkdirSync(path.dirname(full), { recursive: true }); fs.writeFileSync(full, typeof value === "string" ? value : j(value)); };
  const read = p => JSON.parse(fs.readFileSync(path.join(root, p), "utf8"));
  put(DECISION_DOCUMENT, `# 문항 메타데이터\n\n## ${SECTION} (2026-11-17, 사용자 결정)\n`);
  put("docs/approval.json", { approved: true });
  const evidenceRefs = [{ path: "docs/approval.json", sha256: hash(fs.readFileSync(path.join(root, "docs/approval.json"))) }];
  const questions = [1, 2, 3, 4, 5].map(n => ({ id: n, content: `학생용 지문 ${n}`, choices: ["1", "2"], answer: "1", solution: `학생용 해설 ${n}`, image: "" }));
  const text = `window.questions = ${JSON.stringify(questions)};\n`;
  put(`archive/exams/${SOURCE}`, text);
  const pendingStatus = () => ({ standardUnit: "manual_review_pending", subUnit: "manual_review_pending", concept: "manual_review_pending",
    problemType: "manual_review_pending", template: "manual_review_pending", difficulty: "source_unreviewed" });
  const row = (n, over = {}) => ({ questionUid: `uid${n}`, sourceArchiveFile: SOURCE, sourceOrdinal: n, sourceQuestionNo: n,
    ...fingerprints(questions[n - 1]), standardCourse: COURSE, standardUnitKey: "UNIT_UNREVIEWED", standardUnit: "미승인 단원", subUnitKey: "SUB_UNREVIEWED", subUnit: "미승인 소단원",
    conceptClusterKey: "", problemTypeKey: "", templateKey: "", crossConceptKeys: [], conditionKeys: [], integrationPattern: "NONE", difficultyBucket: 3,
    tagConfidence: "review_required", tagStatus: "review_required", reviewStatus: "review_required", metadataStatus: "registration_pending_semantic_review",
    metadataRevision: "archive-registration-sync-v1", approvalEvidence: ["archive/tools/intelligence/sync-pending-question-metadata-v1.mjs"],
    fieldStatus: pendingStatus(), ...over });
  const records = [
    row(1), // no type yet, row fingerprints exact
    row(2, { problemTypeKey: "PT_OLD_DRAFT", templateKey: "TPL_OLD_DRAFT", sourceFingerprint: "e".repeat(64) }), // draft type, only answer/solution bytes differ ("content")
    row(3, { contentFingerprint: "f".repeat(64), sourceFingerprint: "f".repeat(64) }), // stem differs: "stale"
    row(4, { problemTypeKey: "PT_A", templateKey: "TPL_A", fieldStatus: { ...pendingStatus(), problemType: "approved_review2", template: "approved_review2" } }), // type already approved
    row(5)
  ].map((r, i) => ({ ...r, ...(rowMutations[i + 1] || {}) }));
  put(META, { schemaVersion: "fixture", counts: { records: 5, explicitProblemTypeHolds: 0, explicitTemplateHolds: 0 }, records });
  put(IDENTITY, { records: records.map(r => ({ questionUid: r.questionUid, sourceArchiveFile: SOURCE, sourceOrdinal: r.sourceOrdinal, sourceFingerprint: r.sourceFingerprint })) });
  // Canonical registry: one ACTIVE pack with PT_A/TPL_A and PT_B/TPL_B (bound to the course), PT_C (no binding), an inactive PT.
  const base = `${CANON}/packs/test-pack`;
  put(`${CANON}/registry_index.json`, { activePacks: [{ id: "TEST_PACK", version: "1.0.0", status: "ACTIVE" }], activeConceptShards: [],
    conditionRegistry: { id: "CONDITION_CORE", version: "1", status: "ACTIVE" }, canonicalSources: [{ path: `${CANON}/condition_registry.json` }],
    compiledArtifacts: ["aliases", "concept_registry", "condition_registry", "curriculum_bindings", "taxonomy_registry", "meta_foundation_compiled"].map(n => ({ path: `archive/data/meta-foundation/compiled/${n}.json` })) });
  put(`${CANON}/condition_registry.json`, { schemaVersion: "meta-foundation-condition-registry-v1", owner: "CONDITION_CORE", conditions: [], conditionCount: 0 });
  put(`${base}/pack.json`, { schemaVersion: "meta-foundation-pack-v1", packId: "TEST_PACK", packVersion: "1.0.0", canonicalStatus: "ACTIVE", curricula: ["2022"], standardCourses: [COURSE] });
  const pt = (key, status = "ACTIVE") => ({ problemTypeKey: key, canonicalLabelKo: `유형 ${key}`, definition: "검수된 유형 의미", ownerPack: "TEST_PACK", status, sourceUnit: "UNIT_X", supportingQuestionUids: [], supportingItemCount: 0 });
  const tpl = (key, parent) => ({ templateKey: key, canonicalLabelKo: `풀이 ${key}`, definition: "검수된 풀이 구조", parentProblemTypeKey: parent, status: "ACTIVE", sourceUnit: "UNIT_X", supportingQuestionUids: [], supportingItemCount: 0 });
  put(`${base}/taxonomy.json`, { status: "ACTIVE", problemTypes: [pt("PT_A"), pt("PT_B"), pt("PT_C"), pt("PT_OFF", "RETIRED")], templates: [tpl("TPL_A", "PT_A"), tpl("TPL_B", "PT_B")] });
  put(`${base}/bindings.json`, { status: "ACTIVE", bindings: [{ curriculum: "2022", standardCourse: COURSE, standardUnitKey: "UNIT_X", subUnitKey: "SUB_X", problemTypeKey: "PT_A", status: "ACTIVE" },
    { curriculum: "2022", standardCourse: COURSE, standardUnitKey: "UNIT_X", subUnitKey: "SUB_X", problemTypeKey: "PT_B", status: "ACTIVE" }] });
  put(`${base}/aliases.json`, { aliases: [] });
  put(MASTER, [{ key: "UNIT_X", keyType: "standardUnitKey", labelKo: "단원", status: "active" },
    { key: "SUB_X", keyType: "subUnitKey", parentKey: "UNIT_X", standardUnitKey: "UNIT_X", labelKo: "소단원", status: "active" }]);
  fs.mkdirSync(path.join(root, "archive/data/meta-foundation/runtime"), { recursive: true });
  const item = (n, after, over = {}) => {
    const q = questions[n - 1], current = records[n - 1];
    return { questionUid: `uid${n}`, sourceOrdinal: n,
      before: { problemTypeKey: current.problemTypeKey || null, templateKey: current.templateKey || null },
      after, rationale: "해설의 결정적 단계: 도함수의 정의를 극한으로 바꾼다", judge: "dots",
      scope: { curriculum: "2022", standardCourse: COURSE }, textBindingFingerprint: textFingerprint(q), evidenceRefs, ...over };
  };
  const request = (items, over = {}) => ({ schemaVersion: "archive-reviewed-exam-meta-register-request-v2", requestId: "type-judgment-test", examUid: "exam1",
    sourceArchiveFile: SOURCE, expectedSourceBlobSha1: blob(text), expectedQuestionCount: 5, scope: "PARTIAL_UIDS", fieldScope: "TYPE_ONLY",
    approval: { type: DIRECT_JUDGMENT, metadataReviewed: true, reviewPassCount: 1, approvedBy: "fixture-reviewer", judge: "dots",
      decisionRef: { document: DECISION_DOCUMENT, section: SECTION },
      resultSource: { branch: "data/type-judgment-c-20261116", commit: "a".repeat(40), file: "docs/plans/archive-one-route-upgrade/type-results-c/fixture.jsonl" }, evidenceRefs },
    items, ...over });
  const run = (req, opts = {}) => registerReviewedExamV2({ root, request: req, ...opts });
  const bytes = () => ({ meta: fs.readFileSync(path.join(root, META)), identity: fs.readFileSync(path.join(root, IDENTITY)), source: fs.readFileSync(path.join(root, `archive/exams/${SOURCE}`)) });
  return { root, put, read, request, item, run, bytes, records, questions, text, evidenceRefs, base, rows: () => read(META).records };
}

test("PT and TPL are registered; unit, difficulty and every other field and status stay byte-identical", t => {
  const f = fixture(t), before = f.bytes(), rowsBefore = f.rows();
  const req = f.request([f.item(1, { problemTypeKey: "PT_A", templateKey: "TPL_A" }), f.item(2, { problemTypeKey: "PT_A", templateKey: "TPL_A" })]);
  const result = f.run(req, { write: true });
  assert.equal(result.status, "PASS");
  assert.equal(result.typeApprovals, 2);
  assert.equal(result.fieldScope, "TYPE_ONLY");
  assert.equal(result.runtimeMaterialized, 0);
  const rowsAfter = f.rows();
  for (const n of [1, 2]) {
    const row = rowsAfter[n - 1];
    assert.equal(row.problemTypeKey, "PT_A");
    assert.equal(row.templateKey, "TPL_A");
    assert.equal(row.fieldStatus.problemType, TYPE_FIELD_STATUS);
    assert.equal(row.fieldStatus.template, TYPE_FIELD_STATUS);
    assert.equal(row.typeApproval.approvalType, DIRECT_JUDGMENT);
    assert.equal(row.typeApproval.reviewPassCount, 1);
    assert.equal(row.typeApproval.judge, "dots");
    assert.match(row.typeApproval.rationale, /결정적 단계/);
    assert.equal(row.typeApproval.receipt, `archive/data/meta-foundation/evidence/reviewed-exam-meta/v1/${req.requestId}.json`);
  }
  for (let i = 0; i < 5; i++) assert.deepEqual(withoutType(rowsAfter[i]), withoutType(rowsBefore[i]), `row ${i + 1} other fields`);
  for (const n of [3, 4, 5]) assert.deepEqual(rowsAfter[n - 1], rowsBefore[n - 1], `untouched row ${n}`);
  assert.equal(rowsAfter[0].metadataStatus, "registration_pending_semantic_review");
  assert.equal(rowsAfter[0].fieldStatus.standardUnit, "manual_review_pending");
  assert.equal(rowsAfter[0].fieldStatus.difficulty, "source_unreviewed");
  assert.equal(rowsAfter[0].difficultyBucket, 3);
  assert.deepEqual(fs.readFileSync(path.join(f.root, IDENTITY)), before.identity, "identity map untouched");
  assert.deepEqual(fs.readFileSync(path.join(f.root, `archive/exams/${SOURCE}`)), before.source, "exam source untouched");
  assert.deepEqual(fs.readdirSync(path.join(f.root, "archive/data/meta-foundation/runtime")), [], "no runtime row is created");
  const receipt = f.read(`archive/data/meta-foundation/evidence/reviewed-exam-meta/v1/${req.requestId}.json`);
  assert.equal(receipt.schemaVersion, "archive-reviewed-exam-meta-registration-v2");
  assert.equal(receipt.fieldScope, "TYPE_ONLY");
  assert.equal(receipt.typeRecords.length, 2);
  assert.equal(receipt.approval.type, DIRECT_JUDGMENT);
  assert.deepEqual(receipt.rowBindingCounts, { exact: 1, content: 1, stale: 0 });
});

test("PT only is accepted: a draft template is cleared and the template status stays pending", t => {
  const f = fixture(t);
  f.run(f.request([f.item(1, { problemTypeKey: "PT_B", templateKey: null }), f.item(2, { problemTypeKey: "PT_A" })]), { write: true });
  const [r1, r2] = f.rows();
  assert.equal(r1.problemTypeKey, "PT_B");
  assert.equal(r1.templateKey, "");
  assert.equal(r1.fieldStatus.problemType, TYPE_FIELD_STATUS);
  assert.equal(r1.fieldStatus.template, "manual_review_pending");
  assert.equal(r2.templateKey, "", "the draft TPL_OLD_DRAFT is replaced, not kept under another PT");
  assert.equal(r2.fieldStatus.template, "manual_review_pending");
  assert.equal(r2.typeApproval.priorType.templateKey, "TPL_OLD_DRAFT");
});

test("a selected REVIEW2 retains the same issued type and the full prior TYPE_ONLY replay", t => {
  const f = fixture(t);
  const selectedType = { problemTypeKey: "PT_A", templateKey: "TPL_A" };
  const priorRequest = f.request([1, 2].map(ordinal => f.item(ordinal, selectedType)));
  assert.equal(f.run(priorRequest, { write: true }).typeApprovals, 2);
  const priorReceiptPath = "archive/data/meta-foundation/evidence/reviewed-exam-meta/v1/" + priorRequest.requestId + ".json";
  const ref = { path: priorReceiptPath, sha256: hash(fs.readFileSync(path.join(f.root, priorReceiptPath))) };
  const evidenceRefs = [...f.evidenceRefs, ref];
  const oldRows = f.rows(), prior = oldRows[0];
  const standard = { curriculum: "2022", curriculumKey: "2022", standardUnitKey: "UNIT_X", standardUnit: "단원",
    subUnitKey: "SUB_X", subUnit: "소단원" };
  const item = { questionUid: prior.questionUid, sourceOrdinal: 1, retainDirectTypeJudgment: ref, evidenceRefs,
    before: Object.fromEntries(Object.keys(standard).map(key => [key, prior[key] ?? null])),
    after: standard, reason: "같은 유형으로 승인한 현행 발문 정본 범위 검수" };
  const req = f.request([item], { requestId: "review2-retains-prior-type", approval: {
    type: "REVIEW2", metadataReviewed: true, reviewPassCount: 2, approvedBy: "fixture-reviewers", evidenceRefs } });
  delete req.fieldScope;
  const wrong = structuredClone(req);
  Object.assign(wrong.items[0].after, { problemTypeKey: "PT_B", templateKey: "TPL_B" });
  Object.assign(wrong.items[0].before, selectedType);
  assert.throws(() => f.run(wrong, { write: true }), /retained direct type scope, keys, or current text mismatch/);
  assert.equal(f.run(req, { write: true }).status, "PASS");
  const updated = f.rows();
  assert.equal(updated[0].metadataApprovalType, "REVIEW2");
  assert.equal(updated[0].fieldStatus.standardUnit, "approved_review2");
  assert.equal(updated[0].fieldStatus.problemType, prior.fieldStatus.problemType);
  assert.equal(updated[0].fieldStatus.template, prior.fieldStatus.template);
  assert.deepEqual(updated[0].typeApproval, prior.typeApproval);
  assert.deepEqual(updated.slice(1), oldRows.slice(1));
  const receipt = f.read("archive/data/meta-foundation/evidence/reviewed-exam-meta/v1/" + req.requestId + ".json");
  assert.deepEqual(receipt.retainedDirectTypeJudgments, [{ questionUid: "uid1", sourceOrdinal: 1, priorReceiptRef: ref }]);
  assert.equal(f.run(req).replay, true);
  const oldReplay = f.run(priorRequest, { verifyProjection: true });
  assert.equal(oldReplay.replay, true);
  assert.equal(oldReplay.typeApprovals, 2);
});

test("a two-review type amendment changes only approved type values and preserves the reviewed hold", t => {
  const f = fixture(t, { rowMutations: { 4: { curriculum: "2022", standardUnitKey: "UNIT_X", subUnitKey: "SUB_X",
    reviewStatus: "reviewed_hold", metadataStatus: "approved_full_with_selectability_hold", defaultSelectable: false,
    contentFingerprint: "f".repeat(64) } } });
  f.put(META, questionMetadataText(f.read(META)));
  splitMetadataFile(f.root);
  const headBefore = f.read(`${SHARD_DIR}/_head.json`);
  const rowsBefore = f.rows(), bytesBefore = f.bytes(), row = rowsBefore[3];
  const after = { problemTypeKey: "PT_B", templateKey: "TPL_B" };
  const scope = { curriculum: "2022", standardCourse: COURSE, standardUnitKey: "UNIT_X", subUnitKey: "SUB_X" };
  const item = f.item(4, after, { scope });
  const witnessRow = Object.fromEntries(["questionUid", "sourceOrdinal", "textBindingFingerprint", "before", "after", "scope", "rationale"]
    .map(key => [key, item[key]]));
  const witness = (role, reviewer, record = witnessRow) => {
    const ref = `docs/review-${role}.json`;
    const doc = { schemaVersion: TYPE_AMENDMENT_REVIEW_SCHEMA, role, reviewer, sourceArchiveFile: SOURCE, records: [record] };
    f.put(ref, doc);
    return { path: ref, sha256: hash(j(doc)) };
  };
  const authorReviewRef = witness("AUTHOR", "test-author");
  const independentReviewRef = witness("INDEPENDENT", "test-independent");
  item.typeAmendment = { priorTypeStateSha256: typeAmendmentStateSha256(row), authorReviewRef, independentReviewRef };
  item.evidenceRefs = [authorReviewRef, independentReviewRef];
  const req = f.request([item]);
  req.approval = { ...req.approval, typeAmendment: true, reviewPassCount: 2, evidenceRefs: item.evidenceRefs };
  const wrongPrior = structuredClone(req);
  wrongPrior.items[0].typeAmendment.priorTypeStateSha256 = "f".repeat(64);
  assert.throws(() => f.run(wrongPrior, { write: true }), /prior approved type state changed/);
  assert.throws(() => f.run(req), /ADVANCED_META_TEMPLATE_CANONICAL_OWNER_MISMATCH/);
  const taxonomy = f.read(`${f.base}/taxonomy.json`);
  taxonomy.templates.find(tpl => tpl.templateKey === "TPL_B").ownerPack = "TEST_PACK";
  f.put(`${f.base}/taxonomy.json`, taxonomy);
  const wrongReview = structuredClone(req);
  const wrongRef = witness("INDEPENDENT", "test-author");
  wrongReview.approval.evidenceRefs[1] = wrongRef;
  wrongReview.items[0].typeAmendment.independentReviewRef = wrongRef;
  assert.throws(() => f.run(wrongReview), /reviewers must be distinct/);
  witness("INDEPENDENT", "test-independent");
  const wrongText = structuredClone(req);
  wrongText.items[0].textBindingFingerprint = "f".repeat(64);
  assert.throws(() => f.run(wrongText), /stem or choices differ/);
  assert.throws(() => f.run(f.request([f.item(4, after, { scope })])), /type already approved/);
  assert.deepEqual(f.bytes(), bytesBefore);
  assert.equal(isTypeBatchRequest(req), false);
  assert.equal(f.run(req, { write: true }).newMetadataApprovals, 0);
  const updated = f.rows()[3];
  const { problemTypeKey, templateKey, typeApproval, ...rest } = updated;
  assert.deepEqual({ problemTypeKey, templateKey }, after);
  const { problemTypeKey: oldPt, templateKey: oldTpl, ...oldRest } = row;
  assert.deepEqual(rest, oldRest);
  assert.deepEqual(typeApproval.amendment.priorValues, { problemTypeKey: oldPt, templateKey: oldTpl });
  assert.equal(typeApproval.reviewPassCount, 2);
  assert.equal(classifyMetaBinding({ meta: updated, question: f.questions[3], assignmentFingerprint: fingerprints(f.questions[3]).contentFingerprint }), "type");
  assert.deepEqual(f.rows().filter(r => r.questionUid !== row.questionUid), rowsBefore.filter(r => r.questionUid !== row.questionUid));
  assert.deepEqual(f.bytes().identity, bytesBefore.identity);
  assert.deepEqual(f.bytes().source, bytesBefore.source);
  assert.deepEqual(f.read(`${SHARD_DIR}/_head.json`), headBefore);
  assert.deepEqual(f.read(`${SHARD_DIR}/${shardKey(SOURCE)}`), f.rows());
  assert.equal(f.run(req, { verifyProjection: true }).replay, true);
  assert.equal(receiptRecordMatchesRow(updated, row), false, "historical type change needs the writer's receipt");
  assert.equal(receiptRecordMatchesRow(updated, row, f.read), true);
  const changedHold = f.read(META);
  changedHold.records[3].reviewStatus = "reviewed_pass";
  f.put(META, questionMetadataText(changedHold));
  syncMetadataShards(f.root);
  assert.throws(() => f.run(req, { verifyProjection: true }), /protected row drift/);
  assert.equal(receiptRecordMatchesRow(f.rows()[3], row, f.read), false);
});

test("a binding repair reconfirms one unchanged type on revised text and replays the old receipt", t => {
  const f = fixture(t, { rowMutations: { 1: { standardUnitKey: "UNIT_X", subUnitKey: "SUB_NEW" } } });
  const after = { problemTypeKey: "PT_A", templateKey: "TPL_A" };
  const prior = f.request([f.item(1, after)]);
  const taxonomy = f.read(`${f.base}/taxonomy.json`);
  taxonomy.templates.find(template => template.templateKey === "TPL_A").ownerPack = "TEST_PACK";
  f.put(`${f.base}/taxonomy.json`, taxonomy);
  const master = f.read(MASTER);
  master.push({ key: "SUB_NEW", keyType: "subUnitKey", parentKey: "UNIT_X", standardUnitKey: "UNIT_X", labelKo: "새 소단원", status: "active" });
  f.put(MASTER, master);
  f.run(prior, { write: true });
  const priorApprovalPath = `archive/data/meta-foundation/evidence/reviewed-exam-meta/v1/${prior.requestId}.json`;
  const priorBytes = fs.readFileSync(path.join(f.root, priorApprovalPath));
  const priorApprovalRef = { path: priorApprovalPath, sha256: hash(priorBytes) };
  const scope = { curriculum: "2022", standardCourse: COURSE, standardUnitKey: "UNIT_X", subUnitKey: "SUB_NEW" };
  const updatedQuestions = structuredClone(f.questions);
  Object.assign(updatedQuestions[0], scope, { content: "같은 풀이, 표본 모형을 명시한 학생용 지문" });
  const updatedText = `window.questions = ${JSON.stringify(updatedQuestions)};\n`;
  f.put(`archive/exams/${SOURCE}`, updatedText);
  const item = f.item(1, after, { before: after, scope, textBindingFingerprint: textFingerprint(updatedQuestions[0]) });
  const witness = (role, reviewer) => {
    const file = `docs/binding-repair-${role}.json`;
    const record = Object.fromEntries(["questionUid", "sourceOrdinal", "textBindingFingerprint", "before", "after", "scope", "rationale"]
      .map(key => [key, item[key]]));
    const document = { schemaVersion: TYPE_AMENDMENT_REVIEW_SCHEMA, role, reviewer, sourceArchiveFile: SOURCE, records: [record] };
    f.put(file, document);
    return { path: file, sha256: hash(j(document)) };
  };
  const authorReviewRef = witness("AUTHOR", "fixture author");
  const independentReviewRef = witness("INDEPENDENT", "fixture current review");
  const before = f.rows()[0];
  item.typeAmendment = { bindingRepair: true, priorTypeStateSha256: typeAmendmentStateSha256(before), authorReviewRef, independentReviewRef, priorApprovalRef };
  item.evidenceRefs = [authorReviewRef, independentReviewRef, priorApprovalRef];
  const match = { ...scope, problemTypeKey: after.problemTypeKey };
  const registryChanges = [{ path: `${f.base}/bindings.json`, collection: "bindings", match, before: null,
    after: { ...match, subUnitLabelKo: "새 소단원", ownerPack: "TEST_PACK", status: "ACTIVE", supportingItemCount: 1, supportingQuestionUids: ["uid1"] },
    evidenceRefs: item.evidenceRefs }];
  const request = f.request([item], { requestId: "type-binding-repair", expectedSourceBlobSha1: blob(updatedText), registryChanges });
  request.approval = { ...request.approval, typeAmendment: true, reviewPassCount: 2, evidenceRefs: item.evidenceRefs };
  const withoutBinding = structuredClone(request);
  delete withoutBinding.registryChanges;
  assert.throws(() => f.run(withoutBinding, { write: true }), /amendment requires prior state/);
  const withoutRepair = structuredClone(request);
  delete withoutRepair.items[0].typeAmendment.bindingRepair;
  delete withoutRepair.items[0].typeAmendment.priorApprovalRef;
  assert.throws(() => f.run(withoutRepair, { write: true }), /requires an exact, nonempty change/);
  f.put(`archive/exams/${SOURCE}`, updatedText.replace("SUB_NEW", "SUB_X"));
  assert.throws(() => f.run(request, { write: true }), /requires changed text, exact source scope/);
  f.put(`archive/exams/${SOURCE}`, updatedText);
  assert.equal(f.run(request, { write: true }).registryChangeCount, 1);
  const current = f.rows()[0];
  assert.deepEqual({ ...current, typeApproval: before.typeApproval }, before);
  assert.equal(current.typeApproval.textBindingFingerprint, item.textBindingFingerprint);
  assert.deepEqual(current.typeApproval.amendment.bindingRepair, priorApprovalRef);
  assert.deepEqual(fs.readFileSync(path.join(f.root, priorApprovalPath)), priorBytes);
  assert.equal(f.run(prior).replay, true);
  assert.equal(f.run(request, { verifyProjection: true }).replay, true);
});

test("a reviewed sub-unit amendment only corrects the two legacy scope values", t => {
  const before = { subUnitKey: "SUB_OLD", subUnit: "옛 소단원" };
  const after = { subUnitKey: "SUB_X", subUnit: "소단원" };
  const scope = { curriculum: "2022", standardCourse: COURSE, standardUnitKey: "UNIT_X" };
  const f = fixture(t, { rowMutations: { 4: { ...before, ...scope, standardUnit: "단원", L2: after.subUnit,
    metadataStatus: "approved_partial_with_explicit_holds", reviewStatus: "reviewed_hold", defaultSelectable: false,
    fieldStatus: { standardUnit: "approved_source", subUnit: "approved_source", problemType: "approved_review2", template: "approved_review2" } } } });
  Object.assign(f.questions[3], after, { standardCourse: COURSE, standardUnitKey: "UNIT_X", standardUnit: "단원" });
  const text = "window.questions = " + JSON.stringify(f.questions) + ";\n";
  f.put("archive/exams/" + SOURCE, text);
  const taxonomy = f.read(f.base + "/taxonomy.json");
  taxonomy.templates.find(tpl => tpl.templateKey === "TPL_A").ownerPack = "TEST_PACK";
  f.put(f.base + "/taxonomy.json", taxonomy);
  f.put(META, questionMetadataText(f.read(META)));
  splitMetadataFile(f.root);
  const oldRows = f.rows(), oldBytes = f.bytes();
  const item = f.item(4, after, { before, scope });
  const witnessRow = Object.fromEntries(["questionUid", "sourceOrdinal", "textBindingFingerprint", "before", "after", "scope", "rationale"]
    .map(key => [key, item[key]]));
  const witnesses = ["AUTHOR", "INDEPENDENT"].map(role => {
    const name = "docs/scope-" + role + ".json";
    const doc = { schemaVersion: SUBUNIT_AMENDMENT_REVIEW_SCHEMA, sourceArchiveFile: SOURCE,
      role, reviewer: "fixture-" + role, records: [witnessRow] };
    f.put(name, doc);
    return { path: name, sha256: hash(j(doc)) };
  });
  item.evidenceRefs = witnesses;
  item.subUnitAmendment = { priorScopeStateSha256: subUnitAmendmentStateSha256(oldRows[3]),
    authorReviewRef: witnesses[0], independentReviewRef: witnesses[1] };
  const req = f.request([item], { expectedSourceBlobSha1: blob(text), fieldScope: "SUBUNIT_ONLY" });
  Object.assign(req.approval, { subUnitAmendment: true, reviewPassCount: 2, evidenceRefs: witnesses });
  assert.equal(isTypeBatchRequest(req), false);
  const extra = structuredClone(req);
  extra.items[0].after.problemTypeKey = "PT_B";
  assert.throws(() => f.run(extra, { write: true }), /exact replacement/);
  assert.throws(() => f.run({ ...req, expectedSourceBlobSha1: "f".repeat(40) }, { write: true }), /current source/);
  const changedPrior = structuredClone(req);
  changedPrior.items[0].subUnitAmendment.priorScopeStateSha256 = "0".repeat(64);
  assert.throws(() => f.run(changedPrior, { write: true }), /protected values changed/);
  assert.deepEqual(f.bytes(), oldBytes);
  const dry = f.run(req);
  assert.equal(dry.subUnitAmendments, 1);
  assert.equal(dry.typeApprovals, 0);
  assert.equal(dry.newMetadataApprovals, 0);
  assert.equal(f.run(req, { write: true }).status, "PASS");
  const expected = oldRows.map(row => row.questionUid === item.questionUid ? { ...row, ...after } : row);
  assert.deepEqual(f.rows(), expected);
  assert.deepEqual(f.read(SHARD_DIR + "/" + shardKey(SOURCE)), expected);
  assert.deepEqual(f.bytes().identity, oldBytes.identity);
  assert.deepEqual(f.bytes().source, oldBytes.source);
  assert.equal(f.run(req, { verifyProjection: true }).replay, true);
  const altered = f.read(META);
  altered.records[3].defaultSelectable = true;
  f.put(META, questionMetadataText(altered));
  syncMetadataShards(f.root);
  assert.throws(() => f.run(req), /protected values changed/);
});

test("a standard scope amendment keeps prior approvals and sets only the exact source display scope", t => {
  const uid = "qid_v1_" + hash(SOURCE + "#4");
  const before = { standardCourse: COURSE, standardUnitKey: "OLD", standardUnit: "옛 단원",
    subUnitKey: "OLD_SUB", subUnit: "옛 소단원" };
  const after = { standardCourse: COURSE, standardUnitKey: "UNIT_X", standardUnit: "단원",
    subUnitKey: "SUB_X", subUnit: "소단원" };
  const f = fixture(t, { rowMutations: { 4: { ...before, questionUid: uid, metadataStatus: "registration_pending_semantic_review",
    reviewStatus: "review_required", fieldStatus: { standardUnit: "approved_source", subUnit: "approved_source",
      problemType: TYPE_FIELD_STATUS, template: TYPE_FIELD_STATUS } } } });
  Object.assign(f.questions[3], after);
  const metadata = f.read(META);
  metadata.records[3].typeApproval = { approvalType: DIRECT_JUDGMENT, textBindingFingerprint: textFingerprint(f.questions[3]) };
  f.put(META, metadata);
  const text = "window.questions = " + JSON.stringify(f.questions) + ";\n";
  f.put("archive/exams/" + SOURCE, text);
  const tax = f.read(f.base + "/taxonomy.json");
  tax.templates.find(tpl => tpl.templateKey === "TPL_A").ownerPack = "TEST_PACK";
  f.put(f.base + "/taxonomy.json", tax);
  const initial = f.rows();
  const item = f.item(4, after, { questionUid: uid, before, scope: { curriculum: "2022", standardCourse: COURSE, standardUnitKey: "UNIT_X" } });
  const evidenceRefs = ["AUTHOR", "INDEPENDENT"].map(role => {
    const name = "docs/standard-" + role + ".json";
    const doc = { schemaVersion: STANDARD_SCOPE_AMENDMENT_REVIEW_SCHEMA, role, reviewer: "fixture-" + role,
      sourceArchiveFile: SOURCE, records: [item] };
    f.put(name, doc);
    return { path: name, sha256: hash(j(doc)) };
  });
  item.evidenceRefs = evidenceRefs;
  item.standardScopeAmendment = { priorScopeStateSha256: subUnitAmendmentStateSha256(initial[3]),
    authorReviewRef: evidenceRefs[0], independentReviewRef: evidenceRefs[1] };
  const req = f.request([item], { expectedSourceBlobSha1: blob(text), fieldScope: "STANDARD_SCOPE_ONLY" });
  Object.assign(req.approval, { standardScopeAmendment: true, reviewPassCount: 2, evidenceRefs });
  const extra = structuredClone(req);
  extra.items[0].after.L2 = "별도 권한";
  assert.throws(() => f.run(extra, { write: true }), /source-embedded scope/);
  metadata.records[3].typeApproval.textBindingFingerprint = "f".repeat(64);
  f.put(META, metadata);
  assert.throws(() => f.run(req), /requires existing source field approval/);
  metadata.records[3].typeApproval.textBindingFingerprint = item.textBindingFingerprint;
  f.put(META, metadata);
  assert.equal(isTypeBatchRequest(req), false);
  const result = f.run(req, { write: true });
  assert.equal(result.standardScopeAmendments, 1);
  assert.equal(result.newMetadataApprovals, 0);
  assert.deepEqual(f.rows(), initial.map(row => row.questionUid === item.questionUid ? { ...row, ...after } : row));
  assert.equal(f.run(req, { verifyProjection: true }).replay, true);

  const course = { grade: "중1", curriculumKey: "2022", courseKey: "M1-1" };
  const project = loadScopeAmendmentDisplay({ root: f.root, tags: f.read(MASTER),
    bindings: f.read(f.base + "/bindings.json").bindings, gradeCourses: [course],
    scopeParents: [{ ...course, standardUnitKey: "UNIT_X" }],
  });
  const question = f.questions[3];
  const record = { questionUid: uid, sourceFile: SOURCE, sourceOrdinal: 4,
    sourceGrade: "중1", sourceGradeStatus: "VALID", identityStatus: "VERIFIED", sourceIntegrityStatus: "VERIFIED",
    sourceStatus: "HOLD", canonicalAssignmentReasons: ["assignment_missing"],
    ...fingerprints(question), assignmentFingerprint: fingerprints(question).contentFingerprint };
  const inputs = { record, question, meta: f.rows()[3], questionCount: f.questions.length };
  const projection = project(inputs);
  assert.equal(projection.courseKey, "M1-1");
  assert.equal(projection.subUnitKey, "SUB_X");
  assert.equal(project({ ...inputs, question: { ...question, solution: "수정한 해설" } }).subUnitKey, "SUB_X");
  assert.equal(project({ ...inputs, question: { ...question, content: "다른 발문" } }), null);
  assert.equal(project({ ...inputs, question: { ...question, subUnitKey: "OLD_SUB" } }), null);
  assert.equal(project({ ...inputs, meta: { ...inputs.meta, difficultyBucket: 5 } }), null);
  assert.equal(project({ ...inputs, record: { ...record, sourceIssueHold: true } }), null);

  const issued = "archive/data/meta-foundation/evidence/reviewed-exam-meta/v1/" + req.requestId + ".json";
  const receiptSha256 = hash(fs.readFileSync(path.join(f.root, issued)));
  const unit = { sourceFile: SOURCE, request: req };
  const target = { uid, ordinal: 4, expect: { ...after, previousSubUnitKey: before.subUnitKey } };
  const consumerFor = row => {
    const inventory = ProblemBankMeta.buildIndex([row], []);
    return { ProblemBankMeta, inventory, pageByUid: new Map(inventory.map(page => [page.uid, page])),
      resolvedBySource: new Map([[SOURCE + "#4", row]]) };
  };
  const resolved = { ...record, metaProjection: projection };
  const consumer = consumerFor(resolved);
  assert.deepEqual(checkSubUnitAmendmentConsumer(consumer, unit, target, receiptSha256), { uid });
  assert.equal(checkSubUnitAmendmentConsumer(consumer, unit, target, "0".repeat(64)).reason, "VALUE_MISMATCH");
  assert.equal(checkSubUnitAmendmentConsumer(consumerFor({ ...record, ...after }), unit, target, receiptSha256).reason, "VALUE_MISMATCH");
  assert.equal(checkSubUnitAmendmentConsumer(consumerFor({ ...resolved, assignmentEvidence: {
    reviewEvidence: { reference: issued },
  } }), unit, target, receiptSha256).reason, "VALUE_MISMATCH");
  assert.equal(ProblemBankMeta.query(consumer.inventory, { standardCourse: COURSE, subUnitKey: "SUB_X" }, { profile: "VERIFIED" }).length, 0);

  f.put(evidenceRefs[1].path, { changed: true });
  assert.equal(project(inputs), null);
});

test("explicit hold counters are recomputed, row-level counters are not touched", t => {
  const f = fixture(t, { rowMutations: {} });
  const meta = f.read(META);
  meta.counts.explicitProblemTypeHolds = f.rows().filter(r => r.fieldStatus.problemType === "manual_review_pending").length;
  meta.counts.explicitTemplateHolds = f.rows().filter(r => r.fieldStatus.template === "manual_review_pending").length;
  f.put(META, meta);
  f.run(f.request([f.item(1, { problemTypeKey: "PT_A", templateKey: "TPL_A" })]), { write: true });
  const after = f.read(META);
  assert.equal(after.counts.explicitProblemTypeHolds, after.records.filter(r => r.fieldStatus.problemType === "manual_review_pending").length);
  assert.equal(after.counts.explicitTemplateHolds, after.records.filter(r => r.fieldStatus.template === "manual_review_pending").length);
  assert.equal(after.counts.records, 5);
});

test("the reviewed first-semester source adds its display course to exact filter options", () => {
  const metadata = {
    questionUid: "qid_v1_" + "a".repeat(64), sourceArchiveFile: "original/middle/m2/1final/fixture.js",
    sourceOrdinal: 2, sourceFingerprint: "b".repeat(64), contentFingerprint: "c".repeat(64),
    curriculumKey: "2015", courseKey: "M2-1", standardCourse: "중2 수학",
    standardUnitKey: "M2-03", standardUnit: "연립일차방정식",
    subUnitKey: "M2-03-SIMULTANEOUS_LINEAR_EQUATION", subUnit: "연립일차방정식",
    metadataApprovalType: "REVIEW2", metadataStatus: "approved_semantic_review", reviewStatus: "reviewed_pass",
    fieldStatus: { standardUnit: "approved_review2", subUnit: "approved_review2" },
    approvalEvidence: ["archive/data/meta-foundation/evidence/reviewed-exam-meta/v1/fixture.json"],
  };
  const runtime = { ...metadata, runtimeSelectable: true };
  const receipt = { schemaVersion: "archive-reviewed-exam-meta-registration-v2",
    metadataRegistrationStatus: "REGISTERED", sourceArchiveFile: metadata.sourceArchiveFile,
    approval: { type: "REVIEW2", metadataReviewed: true, reviewPassCount: 2 },
    appliedRecords: [metadata], runtimeRecords: [runtime] };
  const config = { activePack: { status: "ACTIVE", packId: "MIDDLE2", packVersion: "1.0.0", records: [runtime] },
    activeVersion: "1.0.0", metadataByUid: new Map([[metadata.questionUid, metadata]]), readReceipt: () => receipt };
  const matches = reviewedMiddleFirstFinalScopes(config);
  const row = { ...metadata, sourceFile: metadata.sourceArchiveFile, assignmentFingerprint: metadata.contentFingerprint,
    sourceGrade: "중2", sourceGradeStatus: "VALID", sourceStatus: "VERIFIED", identityStatus: "VERIFIED", sourceIntegrityStatus: "VERIFIED" };
  const reviewed = currentReviewedMiddleFilterScope(row, matches);
  assert.equal(reviewed, metadata);
  assert.equal(currentReviewedMiddleFilterScope({ ...row, sourceFingerprint: "d".repeat(64) }, matches), null);
  assert.equal(currentReviewedMiddleFilterScope({ ...row, sourceIssueHold: true }, matches), null);
  assert.equal(reviewedMiddleFirstFinalScopes({ ...config, readReceipt: () => null }).size, 0);
  assert.equal(reviewedMiddleFirstFinalScopes({ ...config, activeVersion: "1.0.1" }).size, 0);
  const withSemester = { standardCourses: ["M2-1", "M2-2"] }, otherSemester = { standardCourses: ["M2-2"] };
  addReviewedCourseOption(withSemester, reviewed, true);
  addReviewedCourseOption(withSemester, reviewed, true);
  addReviewedCourseOption(otherSemester, reviewed, true);
  assert.deepEqual(withSemester.standardCourses, ["M2-1", "M2-2", "중2 수학"]);
  assert.deepEqual(otherSemester.standardCourses, ["M2-2"]);
});

test("a type judgment without a template key replays and verifies (absent key is not drift)", t => {
  const f = fixture(t);
  const req = f.request([f.item(1, { problemTypeKey: "PT_A" })]);
  const meta = f.read(META);
  delete meta.records[0].templateKey; // real rows without a template have no such key
  f.put(META, meta);
  f.run(req, { write: true });
  assert.equal(f.run(req, { verifyProjection: true }).consumerSearchStatus, "TYPE_FIELDS_VERIFIED");
});

test("a re-run is an idempotent replay and verifies; later drift of a registered type is detected", t => {
  const f = fixture(t);
  const req = f.request([f.item(1, { problemTypeKey: "PT_A", templateKey: "TPL_A" })]);
  f.run(req, { write: true });
  const written = f.bytes();
  const again = f.run(req, { write: true });
  assert.equal(again.replay, true);
  assert.deepEqual(again.plannedPaths, []);
  assert.deepEqual(f.bytes(), written, "replay writes nothing");
  const verified = f.run(req, { verifyProjection: true });
  assert.equal(verified.consumerSearchStatus, "TYPE_FIELDS_VERIFIED");
  assert.equal(verified.consumerLanes.directTypeJudgment, 1);
  const meta = f.read(META);
  meta.records[0].problemTypeKey = "PT_B";
  f.put(META, meta);
  assert.throws(() => f.run(req, { verifyProjection: true }), /registered type metadata drift/);
  const taxonomyPath = `${f.base}/taxonomy.json`, taxonomy = f.read(taxonomyPath);
  meta.records[0].problemTypeKey = "PT_A";
  f.put(META, meta);
  taxonomy.problemTypes.find(p => p.problemTypeKey === "PT_A").status = "RETIRED";
  f.put(taxonomyPath, taxonomy);
  assert.throws(() => f.run(req, { verifyProjection: true }), /TPL parent missing: TPL_A/);
  assert.throws(() => f.run({ ...req, items: [{ ...req.items[0], rationale: "다른 근거 문장입니다" }] }), /requestId reused with different content/);
});

test("an already approved type is never overwritten, and no file is written", t => {
  const f = fixture(t), before = f.bytes();
  assert.throws(() => f.run(f.request([f.item(4, { problemTypeKey: "PT_B", templateKey: "TPL_B" })]), { write: true }), /type already approved: uid4\.problemType=approved_review2/);
  assert.deepEqual(f.bytes(), before);
  assert.equal(fs.existsSync(path.join(f.root, "archive/data/meta-foundation/evidence")), false);
});

test("statuses other than an unapproved type are not overwritten while the field holds a value (hold, adjudicated)", t => {
  for (const status of ["meta_semantic_hold", "r2e_adjudicated", "EVIDENCE_DEBT"]) {
    const f = fixture(t, { rowMutations: { 1: { problemTypeKey: "PT_B", fieldStatus: { problemType: status, template: "manual_review_pending" } } } });
    assert.throws(() => f.run(f.request([f.item(1, { problemTypeKey: "PT_A", templateKey: "TPL_A" })]), { write: true }), /type field status is not overwritable/);
  }
});

// A status is a tag on a value: a field with no value has nothing to protect (decision: value present -> use it; only real defects block).
for (const [label, blank] of [["empty string", ""], ["null", null]]) {
  test(`an approved_semantic_review row whose type and template values are blank (${label}) is filled, and only then`, t => {
    const sem = { problemType: "approved_semantic_review", template: "approved_semantic_review" };
    const f = fixture(t, { rowMutations: { 1: { problemTypeKey: blank, templateKey: blank, fieldStatus: { ...sem } } } });
    const others = f.rows()[0];
    f.run(f.request([f.item(1, { problemTypeKey: "PT_A", templateKey: "TPL_A" })]), { write: true });
    const row = f.rows()[0];
    assert.equal(row.problemTypeKey, "PT_A");
    assert.equal(row.templateKey, "TPL_A");
    assert.equal(row.fieldStatus.problemType, TYPE_FIELD_STATUS);
    assert.equal(row.fieldStatus.template, TYPE_FIELD_STATUS);
    assert.equal(row.typeApproval.priorType.problemTypeStatus, "approved_semantic_review", "the old tag is kept in the approval record");
    assert.equal(row.standardUnitKey, others.standardUnitKey);
    // PT-only: the template stays blank and keeps its old tag
    const g = fixture(t, { rowMutations: { 1: { problemTypeKey: blank, templateKey: blank, fieldStatus: { ...sem } } } });
    g.run(g.request([g.item(1, { problemTypeKey: "PT_A" })]), { write: true });
    assert.equal(g.rows()[0].fieldStatus.problemType, TYPE_FIELD_STATUS);
    assert.equal(g.rows()[0].fieldStatus.template, "approved_semantic_review");
  });
}

test("an approved row that holds a value is still never overwritten; a blank field does not open the field that holds one", t => {
  const sem = "approved_semantic_review";
  // type value present, approved
  const a = fixture(t, { rowMutations: { 1: { problemTypeKey: "PT_B", fieldStatus: { problemType: sem, template: sem } } } }), aBefore = a.bytes();
  assert.throws(() => a.run(a.request([a.item(1, { problemTypeKey: "PT_A" })]), { write: true }), /type already approved: uid1\.problemType=approved_semantic_review/);
  assert.deepEqual(a.bytes(), aBefore);
  // type blank, template value present and approved: the template field stays final, so the request is refused as a whole
  const b = fixture(t, { rowMutations: { 1: { problemTypeKey: "", templateKey: "TPL_B", fieldStatus: { problemType: sem, template: sem } } } }), bBefore = b.bytes();
  assert.throws(() => b.run(b.request([b.item(1, { problemTypeKey: "PT_B", templateKey: "TPL_B" })]), { write: true }), /type already approved: uid1\.template=approved_semantic_review/);
  assert.deepEqual(b.bytes(), bBefore);
  // a request that claims "blank" for a field that actually holds a value
  const c = fixture(t, { rowMutations: { 1: { problemTypeKey: "PT_B", fieldStatus: { problemType: sem, template: sem } } } });
  assert.throws(() => c.run(c.request([c.item(1, { problemTypeKey: "PT_A" }, { before: { problemTypeKey: "", templateKey: "" } })])), /before mismatch: uid1\.problemTypeKey/);
});

test("a type field that holds a key the registry does not have is not protected: an approved old key is replaced and kept in priorType; an ACTIVE registered key stays protected", t => {
  const sem = "approved_semantic_review";
  const a = fixture(t, { rowMutations: { 1: { problemTypeKey: "OLD_KEY", templateKey: "OLD_TPL", fieldStatus: { problemType: sem, template: sem } } } });
  a.run(a.request([a.item(1, { problemTypeKey: "PT_A", templateKey: "TPL_A" }, { before: { problemTypeKey: "OLD_KEY", templateKey: "OLD_TPL" } })]), { write: true });
  const row = a.read("archive/data/question_metadata.json").records.find(r => r.questionUid === "uid1");
  assert.equal(row.problemTypeKey, "PT_A");
  assert.equal(row.fieldStatus.problemType, "approved_direct_judgment");
  assert.deepEqual(row.typeApproval.priorType, { problemTypeKey: "OLD_KEY", templateKey: "OLD_TPL", problemTypeStatus: sem, templateStatus: sem });
  // the old value must still be named in `before`
  const b = fixture(t, { rowMutations: { 1: { problemTypeKey: "OLD_KEY", fieldStatus: { problemType: sem, template: sem } } } });
  assert.throws(() => b.run(b.request([b.item(1, { problemTypeKey: "PT_A" }, { before: { problemTypeKey: "", templateKey: "" } })]), { write: true }), /before mismatch: uid1\.problemTypeKey/);
  // an ACTIVE registered key with an approved status is final (PT_B is ACTIVE in the fixture registry)
  const c = fixture(t, { rowMutations: { 1: { problemTypeKey: "PT_B", fieldStatus: { problemType: sem, template: sem } } } });
  assert.throws(() => c.run(c.request([c.item(1, { problemTypeKey: "PT_A" })]), { write: true }), /type already approved: uid1\.problemType=approved_semantic_review/);
});

test("filling a blank approved row still needs every other check: course, registry and the judged text", t => {
  const blankRow = { problemTypeKey: "", templateKey: "", fieldStatus: { problemType: "approved_semantic_review", template: "approved_semantic_review" } };
  const f = fixture(t, { rowMutations: { 1: blankRow } });
  assert.throws(() => f.run(f.request([f.item(1, { problemTypeKey: "PT_A" }, { scope: { curriculum: "2022", standardCourse: "중2 수학" } })])), /course mismatch/);
  assert.throws(() => f.run(f.request([f.item(1, { problemTypeKey: "PT_C" })])), /ACTIVE curriculum binding missing/);
  const req = f.request([f.item(1, { problemTypeKey: "PT_A" })]);
  editSource(f, 1, { content: "다른 발문" });
  assert.throws(() => f.run(req, { write: true }), /stem or choices differ from the judged text.*uid1/);
});

test("a row with a receipt on its other fields takes a type while its type is still empty; a taxonomy HOLD row is refused", t => {
  const withReceipt = fixture(t, { rowMutations: { 1: { metadataApprovalType: "REVIEW2" } } });
  withReceipt.run(withReceipt.request([withReceipt.item(1, { problemTypeKey: "PT_A" })]), { write: true });
  assert.equal(withReceipt.rows()[0].problemTypeKey, "PT_A");
  assert.equal(withReceipt.rows()[0].metadataApprovalType, "REVIEW2", "the other fields' approval type is untouched");
  // the same row with an already approved type is still final
  const approved = fixture(t, { rowMutations: { 1: { metadataApprovalType: "REVIEW2", problemTypeKey: "PT_B", templateKey: "TPL_B", fieldStatus: { problemType: "approved_review2", template: "approved_review2" } } } });
  assert.throws(() => approved.run(approved.request([approved.item(1, { problemTypeKey: "PT_A" })])), /type already approved/);
  // a row-level taxonomy HOLD is no reason to refuse a judged type (the hold stays on the row's other fields)
  const held = fixture(t, { rowMutations: { 1: { foundationTaxonomyStatus: "HOLD" } } });
  held.run(held.request([held.item(1, { problemTypeKey: "PT_A" })]), { write: true });
  assert.equal(held.rows()[0].problemTypeKey, "PT_A");
  assert.equal(held.rows()[0].foundationTaxonomyStatus, "HOLD", "the hold on the row is untouched");
});

test("receipt replay ignores the type fields a DIRECT_JUDGMENT added to a row whose receipt recorded no type, and nothing else", () => {
  const recorded = { questionUid: "u", problemTypeKey: "", templateKey: "", standardUnitKey: "U1", metadataApprovalType: "REVIEW2",
    fieldStatus: { standardUnit: "approved_review2", problemType: "manual_review_pending", template: "manual_review_pending" } };
  const typed = { ...structuredClone(recorded), problemTypeKey: "PT_A", templateKey: "TPL_A",
    fieldStatus: { ...recorded.fieldStatus, problemType: "approved_direct_judgment", template: "approved_direct_judgment" }, typeApproval: { approvalType: "DIRECT_JUDGMENT" } };
  assert.equal(receiptRecordMatchesRow(recorded, recorded), true);
  assert.equal(receiptRecordMatchesRow(typed, recorded), true);
  assert.equal(receiptRecordMatchesRow({ ...typed, standardUnitKey: "U2" }, recorded), false, "any other drift still fails");
  assert.equal(receiptRecordMatchesRow({ ...typed, fieldStatus: { ...typed.fieldStatus, standardUnit: "manual_review_pending" } }, recorded), false);
  assert.equal(receiptRecordMatchesRow({ ...typed, typeApproval: { approvalType: "OTHER" } }, recorded), false, "only a DIRECT_JUDGMENT type is excused");
  assert.equal(receiptRecordMatchesRow({ ...recorded, problemTypeKey: "PT_A" }, recorded), false, "a type without a DIRECT_JUDGMENT is drift");
  const withOwnType = { ...recorded, problemTypeKey: "PT_B", fieldStatus: { ...recorded.fieldStatus, problemType: "approved_review2" } };
  assert.equal(receiptRecordMatchesRow({ ...withOwnType, problemTypeKey: "PT_A", typeApproval: { approvalType: "DIRECT_JUDGMENT" } }, withOwnType), false, "a receipt's own type is never replaced");
  assert.equal(receiptRecordMatchesRow(undefined, recorded), false);
});

test("registry checks stay strict: unknown or inactive PT, TPL of another PT, missing binding, wrong curriculum or course", t => {
  const f = fixture(t);
  const refused = (after, pattern, over = {}) => assert.throws(() => f.run(f.request([f.item(1, after, over)])), pattern);
  refused({ problemTypeKey: "PT_NOPE" }, /inactive\/missing PT: PT_NOPE/);
  refused({ problemTypeKey: "PT_OFF" }, /inactive\/missing PT: PT_OFF/);
  refused({ problemTypeKey: "PT_A", templateKey: "TPL_B" }, /TPL parent mismatch: TPL_B/);
  refused({ problemTypeKey: "PT_A", templateKey: "TPL_NOPE" }, /inactive\/missing TPL: TPL_NOPE/);
  refused({ problemTypeKey: "PT_C" }, /ACTIVE curriculum binding missing: 2022\/중1 수학\/PT_C/);
  refused({ problemTypeKey: "PT_A" }, /curriculum mismatch|ACTIVE curriculum binding missing/, { scope: { curriculum: "2015", standardCourse: COURSE } });
  refused({ problemTypeKey: "PT_A" }, /course mismatch/, { scope: { curriculum: "2022", standardCourse: "중2 수학" } });
  refused({ problemTypeKey: "PT_A" }, /scope\.curriculum/, { scope: { curriculum: "", standardCourse: COURSE } });
});

test("before must equal the current type values (empty forms are equivalent)", t => {
  const f = fixture(t);
  assert.throws(() => f.run(f.request([f.item(2, { problemTypeKey: "PT_A" }, { before: { problemTypeKey: "PT_A", templateKey: null } })])), /before mismatch: uid2\.problemTypeKey/);
  assert.throws(() => f.run(f.request([f.item(1, { problemTypeKey: "PT_A" }, { before: { problemTypeKey: "PT_A", templateKey: null } })])), /before mismatch: uid1\.problemTypeKey/);
  assert.throws(() => f.run(f.request([f.item(1, { problemTypeKey: "PT_A" }, { before: { problemTypeKey: null } })])), /before required: uid1\.templateKey/);
  assert.equal(f.run(f.request([f.item(1, { problemTypeKey: "PT_A" }, { before: { problemTypeKey: "", templateKey: "" } })])).totalQuestions, 1);
});

test("the judgment is bound to each question's stem and choices, not to the file blob", t => {
  const f = fixture(t);
  const ok = f.item(1, { problemTypeKey: "PT_A" });
  // a wrong or absent file blob is not a reason to refuse; a wrong or absent text fingerprint is
  assert.equal(f.run({ ...f.request([ok]), expectedSourceBlobSha1: "0".repeat(40) }).totalQuestions, 1);
  assert.throws(() => f.run(f.request([{ ...ok, textBindingFingerprint: "1".repeat(64) }])), /stem or choices differ from the judged text/);
  assert.throws(() => f.run(f.request([{ ...ok, textBindingFingerprint: undefined }])), /stem or choices differ from the judged text/);
});

test("stale and content-bound rows are tagged with their binding; their own fingerprints are never rewritten", t => {
  const f = fixture(t), rowsBefore = f.rows();
  const result = f.run(f.request([f.item(1, { problemTypeKey: "PT_A" }), f.item(2, { problemTypeKey: "PT_A" }), f.item(3, { problemTypeKey: "PT_A" })]), { write: true });
  assert.deepEqual(result.rowBindingCounts, { exact: 1, content: 1, stale: 1 });
  const rows = f.rows();
  assert.deepEqual(rows.slice(0, 3).map(r => r.typeApproval.rowBinding), ["exact", "content", "stale"]);
  for (let i = 0; i < 3; i++) {
    assert.equal(rows[i].sourceFingerprint, rowsBefore[i].sourceFingerprint);
    assert.equal(rows[i].contentFingerprint, rowsBefore[i].contentFingerprint);
    assert.equal(rows[i].typeApproval.judgedContentFingerprint, fingerprints(f.questions[i]).contentFingerprint);
    assert.equal(rows[i].typeApproval.textBindingFingerprint, textFingerprint(f.questions[i]));
  }
});

test("a request carrying any other field is refused", t => {
  const f = fixture(t);
  const ok = f.item(1, { problemTypeKey: "PT_A" });
  const refused = (items, pattern, over) => assert.throws(() => f.run({ ...f.request(items), ...over }), pattern);
  refused([f.item(1, { problemTypeKey: "PT_A", difficultyBucket: 4 }, { before: { problemTypeKey: null, templateKey: null, difficultyBucket: 3 } })], /writes type fields only: uid1\.(?:before|after)\.difficultyBucket/);
  refused([f.item(1, { problemTypeKey: "PT_A", crossConceptKeys: [] })], /writes type fields only: uid1\.after\.crossConceptKeys/);
  refused([{ ...ok, typeHold: true }], /item key not allowed .*typeHold/);
  refused([{ ...ok, sourceReview: {} }], /item key not allowed .*sourceReview|source reassessment requires/);
  refused([{ ...ok, targetParentRef: {} }], /item key not allowed .*targetParentRef/);
  refused([ok], /identity-only repair requires|unsupported registration mode/, { registrationMode: "IDENTITY_FINGERPRINT_ONLY" });
  refused([ok], /approval key not allowed: sourceRebind/, { approval: { ...f.request([ok]).approval, sourceRebind: {} } });
  refused([ok], /requires fieldScope TYPE_ONLY/, { fieldScope: "ALL" });
  refused([ok], /requires scope PARTIAL_UIDS|UID denominator mismatch/, { scope: undefined });
});

test("a missing or placeholder rationale (decisive step) is refused", t => {
  const f = fixture(t);
  for (const rationale of [undefined, "", "   ", "-", "TBD", "짧음"])
    assert.throws(() => f.run(f.request([f.item(1, { problemTypeKey: "PT_A" }, { rationale })])), /rationale \(decisive solution step\) required: uid1/);
});

test("approval evidence is required: decision reference, result source, one review pass", t => {
  const f = fixture(t);
  const ok = f.item(1, { problemTypeKey: "PT_A" });
  const approval = f.request([ok]).approval;
  const refused = (patch, pattern) => assert.throws(() => f.run({ ...f.request([ok]), approval: { ...approval, ...patch } }), pattern);
  refused({ reviewPassCount: 2 }, /DIRECT_JUDGMENT count must be 1/);
  refused({ reviewPassCount: undefined }, /DIRECT_JUDGMENT count must be 1/);
  refused({ decisionRef: { document: DECISION_DOCUMENT, section: "존재하지 않는 절" } }, /decision section not found/);
  refused({ decisionRef: { document: "docs/agents/common.md", section: SECTION } }, /decisionRef must name/);
  refused({ resultSource: { branch: "b", commit: "xyz", file: "f" } }, /resultSource needs branch/);
  refused({ judge: "" }, /approval\.judge required/);
  refused({ evidenceRefs: [] }, /evidenceRefs required/);
});

test("new keys are added by the same request (add-only registryChanges) and bump the pack version and its runtime file", t => {
  const f = fixture(t);
  f.put("archive/data/meta-foundation/runtime/test-pack-v1.json", { packId: "TEST_PACK", packVersion: "1.0.0", runtimeVersion: "TEST_PACK@1.0.0/reviewed-exam-v2", counts: { records: 0 }, records: [] });
  const evidenceRefs = f.evidenceRefs;
  const change = (file, collection, match, after) => ({ path: file, collection, match, before: null, after, evidenceRefs });
  const registryChanges = [
    change(`${f.base}/taxonomy.json`, "problemTypes", { problemTypeKey: "PT_NEW" }, { problemTypeKey: "PT_NEW", canonicalLabelKo: "새 유형", definition: "새로 만든 유형", ownerPack: "TEST_PACK", status: "ACTIVE", sourceUnit: "UNIT_X", supportingQuestionUids: ["uid1"], supportingItemCount: 1 }),
    change(`${f.base}/taxonomy.json`, "templates", { templateKey: "TPL_NEW" }, { templateKey: "TPL_NEW", canonicalLabelKo: "새 풀이", definition: "새로 만든 풀이", parentProblemTypeKey: "PT_NEW", status: "ACTIVE", sourceUnit: "UNIT_X", supportingQuestionUids: ["uid1"], supportingItemCount: 1 }),
    change(`${f.base}/bindings.json`, "bindings", { curriculum: "2022", standardCourse: COURSE, standardUnitKey: "UNIT_X", subUnitKey: "SUB_X", problemTypeKey: "PT_NEW" },
      { curriculum: "2022", standardCourse: COURSE, standardUnitKey: "UNIT_X", subUnitKey: "SUB_X", problemTypeKey: "PT_NEW", status: "ACTIVE" })
  ];
  const req = f.request([f.item(1, { problemTypeKey: "PT_NEW", templateKey: "TPL_NEW" })], { registryChanges });
  const dry = f.run(req);
  assert.equal(dry.registryChangeCount, 3);
  assert.equal(f.read(`${f.base}/pack.json`).packVersion, "1.0.0", "a dry run writes nothing");
  f.run(req, { write: true });
  assert.equal(f.rows()[0].problemTypeKey, "PT_NEW");
  assert.equal(f.rows()[0].fieldStatus.problemType, TYPE_FIELD_STATUS);
  assert.ok(f.read(`${f.base}/taxonomy.json`).problemTypes.some(p => p.problemTypeKey === "PT_NEW"));
  assert.equal(f.read(`${f.base}/pack.json`).packVersion, "1.0.1");
  assert.equal(f.read("archive/data/meta-foundation/runtime/test-pack-v1.json").packVersion, "1.0.1");
  const receipt = f.read(`archive/data/meta-foundation/evidence/reviewed-exam-meta/v1/${req.requestId}.json`);
  assert.equal(receipt.registryChanges.length, 3);
  assert.ok(receipt.outputDigests.some(d => d.path === `${f.base}/taxonomy.json`));
  assert.equal(f.run(req, { verifyProjection: true }).consumerSearchStatus, "TYPE_FIELDS_VERIFIED");
});

test("registryChanges that are not add-only taxonomy/binding rows are refused", t => {
  const f = fixture(t);
  const evidenceRefs = f.evidenceRefs;
  const ok = f.item(1, { problemTypeKey: "PT_A" });
  const taxonomy = `${f.base}/taxonomy.json`;
  const attempts = [
    { path: taxonomy, collection: "problemTypes", match: { problemTypeKey: "PT_A" }, before: f.read(taxonomy).problemTypes[0], after: { ...f.read(taxonomy).problemTypes[0], canonicalLabelKo: "바꾼 이름" }, evidenceRefs },
    { path: taxonomy, collection: "problemTypes", match: { problemTypeKey: "PT_X" }, before: null, after: { problemTypeKey: "PT_X", status: "DRAFT" }, evidenceRefs },
    { path: `${CANON}/registry_index.json`, collection: "activePacks", match: { id: "P2" }, before: null, after: { id: "P2", version: "1.0.0", status: "ACTIVE" }, evidenceRefs },
    { path: MASTER, collection: "$", match: { key: "UNIT_Y" }, before: null, after: { key: "UNIT_Y", keyType: "standardUnitKey", labelKo: "새 단원", status: "active" }, evidenceRefs }
  ];
  for (const attempt of attempts) assert.throws(() => f.run(f.request([ok], { registryChanges: [attempt] })), /may only add ACTIVE problemTypes\/templates\/bindings/);
});

test("other request lanes keep their contract: a v2 request without DIRECT_JUDGMENT is not routed here", t => {
  const f = fixture(t);
  const req = f.request([f.item(1, { problemTypeKey: "PT_A" })]);
  assert.throws(() => f.run({ ...req, approval: { ...req.approval, type: "REVIEW2", reviewPassCount: 2 } }), error => !/direct judgment/.test(error.message));
  assert.throws(() => f.run({ ...req, approval: { ...req.approval, type: "NOT_A_TYPE" } }), /metadata approval required/);
});

// Read-only dry run on the real data: the lane must accept a real unit-unapproved row of the real main data, plan only the
// metadata file and its receipt, and leave everything else alone. It picks its inputs from the data (no fixed counts).
test("dry run on the real repository data plans only the metadata file and the receipt", { timeout: 600000 }, t => {
  const meta = JSON.parse(fs.readFileSync(path.join(repo, META), "utf8"));
  const registry = JSON.parse(fs.readFileSync(path.join(repo, `${CANON}/registry_index.json`), "utf8"));
  const bindings = new Map();
  for (const pack of registry.activePacks) {
    const dir = `${CANON}/packs/${pack.id.toLowerCase().replaceAll("_", "-")}`;
    const bound = JSON.parse(fs.readFileSync(path.join(repo, `${dir}/bindings.json`), "utf8")).bindings.filter(b => b.status === "ACTIVE");
    for (const b of bound) if (!bindings.has(`${b.curriculum}|${b.standardCourse}`)) bindings.set(`${b.curriculum}|${b.standardCourse}`, b);
  }
  const boundTypeless = r => !r.problemTypeKey && !r.metadataApprovalType && (r.curriculum || r.curriculumKey) &&
    bindings.has(`${r.curriculum || r.curriculumKey}|${r.standardCourse}`) && !String(r.foundationTaxonomyStatus || "").startsWith("HOLD");
  // Prefer the original sample (pending semantic review, both type fields pending). The registrations of the type data batches
  // consume such rows, so fall back to any other typeless, receipt-less row of a bound course (the lane fills an empty type field
  // whatever its status tag says). With no such row left there is nothing to dry-run on the real data: skip, never relax the assertions below.
  const wanted = meta.records.find(r => boundTypeless(r) && r.metadataStatus === "registration_pending_semantic_review" &&
    r.fieldStatus?.problemType === "manual_review_pending" && r.fieldStatus?.template === "manual_review_pending") ||
    meta.records.find(boundTypeless);
  if (!wanted) { t.skip("the real data has no typeless, receipt-less row of a bound course left (the type data batches filled them); the lane is covered by the fixture tests above"); return; }
  const binding = bindings.get(`${wanted.curriculum || wanted.curriculumKey}|${wanted.standardCourse}`);
  const bytes = fs.readFileSync(path.join(repo, "archive/exams", wanted.sourceArchiveFile));
  const ctx = { window: {}, console: { log() {}, warn() {}, error() {} } };
  vm.createContext(ctx);
  vm.runInContext(bytes.toString("utf8"), ctx, { timeout: 5000 });
  const bank = ctx.window.questionBank || ctx.window.questions || ctx.questions || ctx.questionBank || ctx.window.examData?.questions;
  const q = bank[wanted.sourceOrdinal - 1];
  const gitBlob = blob(bytes);
  const approvalRef = path.join(repo, "docs/agents/metadata.md");
  const request = { schemaVersion: "archive-reviewed-exam-meta-register-request-v2", requestId: "type-judgment-real-dry-run", examUid: wanted.sourceArchiveFile,
    sourceArchiveFile: wanted.sourceArchiveFile, expectedSourceBlobSha1: gitBlob, expectedQuestionCount: bank.length, scope: "PARTIAL_UIDS", fieldScope: "TYPE_ONLY",
    approval: { type: DIRECT_JUDGMENT, metadataReviewed: true, reviewPassCount: 1, approvedBy: "dry-run", judge: "dry-run",
      decisionRef: { document: DECISION_DOCUMENT, section: SECTION }, resultSource: { branch: "b", commit: "b".repeat(40), file: "f" },
      evidenceRefs: [{ path: "docs/agents/metadata.md", sha256: hash(fs.readFileSync(approvalRef)) }] },
    items: [{ questionUid: wanted.questionUid, sourceOrdinal: wanted.sourceOrdinal, before: { problemTypeKey: wanted.problemTypeKey ?? null, templateKey: wanted.templateKey ?? null },
      after: { problemTypeKey: binding.problemTypeKey }, rationale: "실제 데이터 모의 실행용 근거 문장",
      scope: { curriculum: wanted.curriculum || wanted.curriculumKey, standardCourse: wanted.standardCourse }, textBindingFingerprint: textFingerprint(q),
      evidenceRefs: [{ path: "docs/agents/metadata.md", sha256: hash(fs.readFileSync(approvalRef)) }] }] };
  const metaBefore = fs.readFileSync(path.join(repo, META));
  const result = registerReviewedExamV2({ root: repo, request });
  assert.equal(result.status, "PASS");
  assert.equal(result.write, false);
  assert.deepEqual(result.plannedPaths.sort(), [META, `archive/data/meta-foundation/evidence/reviewed-exam-meta/v1/type-judgment-real-dry-run.json`].sort());
  assert.deepEqual(fs.readFileSync(path.join(repo, META)), metaBefore, "a dry run changes nothing");
  t.diagnostic(`dry run row: ${wanted.sourceArchiveFile}#${wanted.sourceOrdinal} -> ${binding.problemTypeKey} (${result.rowBindingCounts && JSON.stringify(result.rowBindingCounts)})`);
});

// ---- course aliases (archive/data/meta-foundation/course-aliases.v1.json) --------------------------------------------------------
const ALIASES = "archive/data/meta-foundation/course-aliases.v1.json";
const aliasDoc = {
  schemaVersion: "course-aliases-v1",
  spellingGroups: [{ id: "A", grade: "중1", members: [COURSE, "중1"], evidence: ["fixture"] }, { id: "B", grade: "고1", members: ["수학(상)"], evidence: ["fixture"] },
    { id: "C", grade: "중2", members: ["중2 수학"], evidence: ["fixture"] }],
  successorGroups: [{ id: "S", curricula: { "2015": ["수학(상)"], "2022": [COURSE] }, evidence: ["fixture"] }]
};
const typeRequest = f => f.request([f.item(1, { problemTypeKey: "PT_A", templateKey: "TPL_A" })]);

test("a row whose course is another spelling of the binding course registers, and the relation is recorded", t => {
  const f = fixture(t, { rowMutations: { 1: { standardCourse: "중1" } } });
  f.put(ALIASES, aliasDoc);
  f.run(typeRequest(f), { write: true });
  const row = f.rows()[0];
  assert.equal(row.problemTypeKey, "PT_A");
  assert.deepEqual(row.typeApproval.scope, { curriculum: "2022", standardCourse: COURSE, curriculumSource: "request", rowCourse: "중1", courseRelation: "alias" });
  assert.equal(f.run(typeRequest(f), { verifyProjection: true }).consumerSearchStatus, "TYPE_FIELDS_VERIFIED");
});

test("without the alias data the same spelling difference is refused (unchanged strict behaviour)", t => {
  const f = fixture(t, { rowMutations: { 1: { standardCourse: "중1" } } });
  assert.throws(() => f.run(typeRequest(f)), /course mismatch: uid1 row=중1 judged=중1 수학/);
});

test("a key of a higher grade than the row's course is refused even with the alias data", t => {
  const f = fixture(t, { rowMutations: { 1: { standardCourse: "중1" } } });
  f.put(ALIASES, aliasDoc);
  const higher = f.request([f.item(1, { problemTypeKey: "PT_A", templateKey: "TPL_A" }, { scope: { curriculum: "2022", standardCourse: "중2 수학" } })]);
  assert.throws(() => f.run(higher), /course mismatch: uid1 row=중1 judged=중2 수학/);
});

test("a key of a lower grade than the row's course registers as reach, the relation is recorded, and the row curriculum is not compared", t => {
  const f = fixture(t, { rowMutations: { 1: { standardCourse: "중2 수학", curriculum: "2015" } } });
  assert.throws(() => f.run(typeRequest(f)), /course mismatch: uid1 row=중2 수학 judged=중1 수학/, "without the alias data a grade cannot be told");
  f.put(ALIASES, aliasDoc);
  f.run(typeRequest(f), { write: true });
  const row = f.rows()[0];
  assert.equal(row.problemTypeKey, "PT_A");
  assert.deepEqual(row.typeApproval.scope, { curriculum: "2022", standardCourse: COURSE, curriculumSource: "row", rowCourse: "중2 수학", courseRelation: "reach" });
  assert.equal(f.run(typeRequest(f), { verifyProjection: true }).consumerSearchStatus, "TYPE_FIELDS_VERIFIED", "the receipt replays");
  // a wrongly filed higher row course lifts the ceiling, it does not refuse the key
  const g = fixture(t, { rowMutations: { 1: { standardCourse: "수학(상)" } } });
  g.put(ALIASES, { ...aliasDoc, successorGroups: [] });
  g.run(typeRequest(g), { write: true });
  assert.equal(g.rows()[0].typeApproval.scope.courseRelation, "reach");
});

test("the same subject of the other curriculum is accepted only through a successor group, and the row curriculum may differ then", t => {
  const f = fixture(t, { rowMutations: { 1: { standardCourse: "수학(상)", curriculum: "2015", curriculumKey: "2015" } } });
  assert.throws(() => f.run(typeRequest(f)), /course mismatch: uid1 row=수학\(상\)/);
  f.put(ALIASES, aliasDoc);
  f.run(typeRequest(f), { write: true });
  assert.equal(f.rows()[0].typeApproval.scope.courseRelation, "successor");
  // an alias relation still compares the curriculum of the row
  const g = fixture(t, { rowMutations: { 1: { standardCourse: "중1", curriculum: "2015" } } });
  g.put(ALIASES, aliasDoc);
  assert.throws(() => g.run(typeRequest(g)), /curriculum mismatch: uid1 row=2015 judged=2022/);
});

// ---- pack scope: values may be added, nothing else about a pack -----------------------------------------------------------------
function packScopeFixture(t) {
  // The row is a 2015 question; the only binding of PT_A is 2015 too, but the owner pack declares only 2022: the binding is out of scope.
  const f = fixture(t, { rowMutations: { 1: { curriculum: "2015", curriculumKey: "2015" } } });
  f.put("archive/data/meta-foundation/runtime/test-pack-v1.json", { packId: "TEST_PACK", packVersion: "1.0.0", runtimeVersion: "TEST_PACK@1.0.0/reviewed-exam-v2", counts: { records: 0 }, records: [] });
  const bindings = f.read(`${f.base}/bindings.json`);
  bindings.bindings.push({ curriculum: "2015", standardCourse: COURSE, standardUnitKey: "UNIT_X", subUnitKey: "SUB_X", problemTypeKey: "PT_A", status: "ACTIVE" });
  f.put(`${f.base}/bindings.json`, bindings);
  const pack = f.read(`${f.base}/pack.json`);
  const packChange = after => ({ path: `${f.base}/pack.json`, before: pack, after, evidenceRefs: f.evidenceRefs });
  const item = f.item(1, { problemTypeKey: "PT_A", templateKey: "TPL_A" }, { scope: { curriculum: "2015", standardCourse: COURSE } });
  return { f, pack, packChange, item };
}

test("a binding outside the owner pack's declared scope is refused until the same request widens the pack (values appended only)", t => {
  const { f, pack, packChange, item } = packScopeFixture(t);
  assert.throws(() => f.run(f.request([item])), /binding ownerPack scope missing: 2015\/중1 수학\/PT_A/);
  const req = f.request([item], { registryChanges: [packChange({ ...pack, curricula: [...pack.curricula, "2015"] })] });
  f.run(req, { write: true });
  assert.deepEqual(f.read(`${f.base}/pack.json`).curricula, ["2022", "2015"]);
  assert.equal(f.read(`${f.base}/pack.json`).packVersion, "1.0.1", "the planner bumps the pack version");
  assert.equal(f.read("archive/data/meta-foundation/runtime/test-pack-v1.json").packVersion, "1.0.1");
  assert.equal(f.rows()[0].problemTypeKey, "PT_A");
  assert.equal(f.run(req, { verifyProjection: true }).consumerSearchStatus, "TYPE_FIELDS_VERIFIED");
});

test("pack changes that remove, replace, reorder or touch another field are refused", t => {
  const { f, pack, packChange, item } = packScopeFixture(t);
  const attempts = [
    { ...pack, curricula: [] },
    { ...pack, curricula: ["2015"] },
    { ...pack, curricula: ["2015", "2022"] },
    { ...pack, curricula: ["2022", "2022"] },
    { ...pack, standardCourses: [COURSE, ""] },
    { ...pack, curricula: [...pack.curricula, "2015"], canonicalStatus: "RETIRED" },
    { ...pack, curricula: [...pack.curricula, "2015"], packVersion: "9.9.9" },
    { ...pack, curricula: [...pack.curricula, "2015"], ownedStandardUnitDomains: ["X"] },
    { ...pack }
  ];
  for (const after of attempts) assert.throws(() => f.run(f.request([item], { registryChanges: [packChange(after)] })), /may only add values to a pack's curricula\/standardCourses/);
  const before = f.read(`${f.base}/pack.json`);
  assert.deepEqual(before, pack, "a refused request leaves the pack untouched");
});

// ---- the lane binds to stem + choices (textBindingFingerprint), not to the exam file blob ----
function editSource(f, n, change) {
  const bank = f.questions.map(q => ({ ...q }));
  Object.assign(bank[n - 1], change);
  f.put(`archive/exams/${SOURCE}`, `window.questions = ${JSON.stringify(bank)};
`);
}
const withText = (f, items) => items.map(item => ({ ...item, textBindingFingerprint: textFingerprint(f.questions[item.sourceOrdinal - 1]) }));

test("a request still registers after the exam file changed elsewhere (figure, solution, answer); the receipt records the actual file", t => {
  const f = fixture(t);
  const req = f.request(withText(f, [f.item(1, { problemTypeKey: "PT_A", templateKey: "TPL_A" }), f.item(2, { problemTypeKey: "PT_A" })]));
  editSource(f, 1, { solution: "다듬은 해설", image: "recut.png", answer: "2" }); // blob drift, same stem and choices
  const result = f.run(req, { write: true });
  assert.equal(result.status, "PASS");
  assert.equal(f.rows()[0].problemTypeKey, "PT_A");
  assert.equal(f.rows()[0].typeApproval.textBindingFingerprint, textFingerprint(f.questions[0]));
  const receipt = f.read(`archive/data/meta-foundation/evidence/reviewed-exam-meta/v1/${req.requestId}.json`);
  assert.notEqual(receipt.sourceBlobSha1, req.expectedSourceBlobSha1, "the receipt records the file as it was registered");
  editSource(f, 2, { solution: "또 고친 해설" }); // replay of a registered request is history: later file edits do not break it
  assert.equal(f.run(req).replay, true);
});

test("a request is refused when a stem or the choices changed, or when an item has no text fingerprint; nothing is written", t => {
  for (const change of [{ content: "다른 발문" }, { choices: ["가", "나"] }]) {
    const f = fixture(t), before = f.bytes();
    const req = f.request(withText(f, [f.item(1, { problemTypeKey: "PT_A" }), f.item(2, { problemTypeKey: "PT_A" })]));
    editSource(f, 2, change);
    assert.throws(() => f.run(req, { write: true }), /stem or choices differ from the judged text.*uid2/);
    assert.deepEqual(f.bytes().meta, before.meta, "nothing written");
  }
  const f = fixture(t);
  assert.throws(() => f.run(f.request([{ ...f.item(1, { problemTypeKey: "PT_A" }), textBindingFingerprint: undefined }]), { write: true }), /stem or choices differ from the judged text.*uid1/);
});

// ---- one process, many requests (register-type-batch.mjs): same files, same refusals, the metadata written once ----
const treeOf = root => {
  const out = new Map();
  const walk = dir => { for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full); else out.set(path.relative(root, full).split(path.sep).join("/"), hash(fs.readFileSync(full)));
  } };
  walk(root);
  return out;
};
// R2 changes row 3 and then refuses on row 4 (type already approved): a request that edited rows before it was refused.
// R3 needs row 3 clean again. R4 repeats a row R1 registered (refused).
const batchRequests = f => [
  f.request([f.item(1, { problemTypeKey: "PT_A", templateKey: "TPL_A" }), f.item(2, { problemTypeKey: "PT_B" })], { requestId: "batch-r1" }),
  f.request([f.item(3, { problemTypeKey: "PT_A" }), f.item(4, { problemTypeKey: "PT_B", templateKey: "TPL_B" })], { requestId: "batch-r2" }),
  f.request([f.item(3, { problemTypeKey: "PT_B", templateKey: "TPL_B" }), f.item(5, { problemTypeKey: "PT_A", templateKey: "TPL_A" })], { requestId: "batch-r3" }),
  f.request([f.item(1, { problemTypeKey: "PT_B" })], { requestId: "batch-r4" })
];
const attempt = run => { try { run(); return "PASS"; } catch (error) { return `${error.name}: ${error.message}`; } };

test("a batch writes the same bytes and gives the same answers as one registrar run per request (refused requests included)", t => {
  const alone = fixture(t), batched = fixture(t);
  const aloneAnswers = batchRequests(alone).map(req => attempt(() => alone.run(req, { write: true })));
  const batch = createTypeBatch(batched.root);
  const batchedAnswers = batchRequests(batched).map(req => attempt(() => batched.run(req, { write: true, typeBatch: batch })));
  batch.flush();
  assert.deepEqual(aloneAnswers.map(answer => answer.slice(0, 5)), ["PASS", "Error", "PASS", "Error"], aloneAnswers.join(" | "));
  assert.deepEqual(batchedAnswers, aloneAnswers);
  assert.deepEqual(treeOf(batched.root), treeOf(alone.root), "every file of the tree is byte-identical");
  assert.equal(alone.read(META).records[2].problemTypeKey, "PT_B", "row 3 carries R3's value, not the refused R2's");
});

test("the batch writes question_metadata.json once, at flush; receipts are written per request", t => {
  const f = fixture(t), before = f.bytes(), batch = createTypeBatch(f.root);
  const [r1, , r3] = batchRequests(f);
  f.run(r1, { write: true, typeBatch: batch });
  assert.equal(fs.existsSync(path.join(f.root, `archive/data/meta-foundation/evidence/reviewed-exam-meta/v1/${r1.requestId}.json`)), true);
  assert.deepEqual(f.bytes().meta, before.meta, "metadata is still the old file");
  f.run(r3, { write: true, typeBatch: batch });
  assert.equal(batch.dirty, true);
  assert.equal(batch.flush(), true);
  assert.equal(batch.dirty, false);
  assert.notDeepEqual(f.bytes().meta, before.meta);
  assert.equal(batch.flush(), false, "nothing left to write");
  assert.equal(f.rows()[0].typeApproval.requestId, "batch-r1");
  assert.equal(f.rows()[4].typeApproval.requestId, "batch-r3");
});

test("dry runs and verification leave the batch alone; only plain type judgments qualify for it", t => {
  const f = fixture(t), before = f.bytes(), batch = createTypeBatch(f.root);
  const req = f.request([f.item(1, { problemTypeKey: "PT_A", templateKey: "TPL_A" })]);
  f.run(req, { typeBatch: batch }); // dry run
  assert.deepEqual(f.bytes(), before);
  assert.equal(batch.dirty, false);
  f.run(req, { write: true });
  assert.equal(f.run(req, { verifyProjection: true, typeBatch: batch }).consumerSearchStatus, "TYPE_FIELDS_VERIFIED");
  assert.equal(batch.dirty, false);
  assert.equal(isTypeBatchRequest(req), true);
  assert.equal(isTypeBatchRequest({ ...req, registryChanges: [{ path: "x" }] }), false);
  assert.equal(isTypeBatchRequest({ ...req, approval: { ...req.approval, type: "REVIEW2" } }), false);
  assert.equal(isTypeBatchRequest({ ...req, registrationMode: "IDENTITY_FINGERPRINT_ONLY" }), false);
  assert.equal(isTypeBatchRequest(null), false);
  batch.markMetadataChanged();
  assert.throws(() => batch.drop(), /flush\(\) first/, "cached inputs are never dropped while the metadata is unwritten");
});

test("the isolator runs plain type judgments in one process: same applied/rejected answers and the same metadata as one run per request", async t => {
  const inbox = ".archive-meta-register/inbox";
  const batched = fixture(t), alone = fixture(t);
  const names = batchRequests(batched).map((req, i) => { const rel = `${inbox}/0${i + 1}-${req.requestId}.json`; batched.put(rel, req); return rel; });
  const options = { root: batched.root, registrar: "archive/tools/meta-foundation/register-reviewed-exam-meta-source.mjs", rejectedDir: ".archive-meta-register/rejected",
    guardPathsFile: "tools/ci/missing.paths", stage: "registrar", requests: names, typeBatchRuntime: await loadTypeBatchRuntime() };
  const result = registerRequests(options, { log() {} });
  assert.deepEqual(result.applied.map(a => a.name), ["01-batch-r1.json", "03-batch-r3.json"]);
  assert.deepEqual(result.rejected.map(r => r.name), ["02-batch-r2.json", "04-batch-r4.json"]);
  assert.match(result.rejected[0].error, /^Error: type already approved: uid4\.problemType=approved_review2/);
  assert.equal(result.dirtied, null);
  for (const req of batchRequests(alone)) attempt(() => alone.run(req, { write: true }));
  assert.deepEqual(batched.bytes().meta, alone.bytes().meta, "the metadata is on disk when the isolator returns");
  for (const name of ["02-batch-r2", "04-batch-r4"]) {
    assert.equal(fs.existsSync(path.join(batched.root, `.archive-meta-register/rejected/${name}.rejection.json`)), true);
    assert.equal(fs.existsSync(path.join(batched.root, inbox, `${name}.json`)), false, "a refused request leaves the inbox");
  }
});

test("an exception in the isolator loop still writes the metadata of the requests already applied (no receipt without its metadata), and nothing of the refused one", async t => {
  const inbox = ".archive-meta-register/inbox";
  const crashed = fixture(t), alone = fixture(t);
  const [r1, r2] = batchRequests(crashed);
  const names = [r1, r2].map((req, i) => { const rel = `${inbox}/0${i + 1}-${req.requestId}.json`; crashed.put(rel, req); return rel; });
  // R2 is refused after it edited row 3; recording the refusal then throws (the rejected dir's parent is a file), i.e. the loop dies mid-run.
  crashed.put("blocker", "not a directory");
  const options = { root: crashed.root, registrar: "archive/tools/meta-foundation/register-reviewed-exam-meta-source.mjs", rejectedDir: "blocker/rejected",
    guardPathsFile: "tools/ci/missing.paths", stage: "registrar", requests: names, typeBatchRuntime: await loadTypeBatchRuntime() };
  assert.throws(() => registerRequests(options, { log() {} }));
  alone.run(batchRequests(alone)[0], { write: true });
  assert.deepEqual(crashed.bytes().meta, alone.bytes().meta, "R1's rows are on disk, R2's edit of row 3 is not");
  assert.equal(fs.existsSync(path.join(crashed.root, `archive/data/meta-foundation/evidence/reviewed-exam-meta/v1/${r1.requestId}.json`)), true);
});

test("catalog conflict rule: the two type fields never count as a conflict, every other field keeps the old rule", () => {
  // 유형 두 필드: 시험지 JS에 적힌 값과 행 값이 달라도 충돌이 아니다(등록 판정 유무와 무관, 값은 행 그대로 보인다).
  assert.equal(isMetadataConflict("problemTypeKey", "PT_A", "PT_B"), false);
  assert.equal(isMetadataConflict("templateKey", "TPL_A", "TPL_B"), false);
  // 다른 필드: 둘 다 값이 있고 다르면 충돌.
  assert.equal(isMetadataConflict("difficultyBucket", "하", "상"), true);
  assert.equal(isMetadataConflict("reviewStatus", "reviewed_pass", "review_required"), true);
  // 같거나, 시험지 쪽이 비었거나, 행 쪽 값이 없거나, 사이드카 행이면 충돌이 아니다.
  assert.equal(isMetadataConflict("difficultyBucket", "상", "상"), false);
  assert.equal(isMetadataConflict("difficultyBucket", "", "상"), false);
  assert.equal(isMetadataConflict("difficultyBucket", null, "상"), false);
  assert.equal(isMetadataConflict("difficultyBucket", "하", undefined), false);
  assert.equal(isMetadataConflict("difficultyBucket", "하", "상", { metaV2Sidecar: true }), false);
});

// TPL append (item.templateOnly): the PT is already approved; only an empty template is filled, nothing else is written.
const approvedPt = { problemTypeKey: "PT_A", templateKey: "", fieldStatus: { problemType: "approved_direct_judgment", template: "manual_review_pending", standardUnit: "manual_review_pending", subUnit: "manual_review_pending", concept: "manual_review_pending", difficulty: "source_unreviewed" },
  typeApproval: { schemaVersion: "archive-type-direct-judgment-approval-v1", approvalType: DIRECT_JUDGMENT, requestId: "older-request", rationale: "이전 판정의 근거 문장" } };
const append = (f, n, after, over = {}) => f.item(n, after, { templateOnly: true, ...over });

test("TPL append: an approved PT with an empty template gets the template alone; PT, PT status, typeApproval and every other field stay byte-identical; replay verifies", t => {
  const f = fixture(t, { rowMutations: { 1: approvedPt, 2: approvedPt } }), rowsBefore = f.rows();
  const req = f.request([append(f, 1, { problemTypeKey: "PT_A", templateKey: "TPL_A" }), append(f, 2, { problemTypeKey: "PT_A", templateKey: "TPL_A" }, { templateGrade: "draft_single_model" })]);
  const result = f.run(req, { write: true });
  assert.equal(result.status, "PASS");
  assert.equal(result.typeApprovals, 2);
  const rowsAfter = f.rows();
  for (const n of [1, 2]) {
    const row = rowsAfter[n - 1], was = rowsBefore[n - 1];
    assert.equal(row.templateKey, "TPL_A");
    assert.equal(row.problemTypeKey, "PT_A");
    assert.equal(row.fieldStatus.problemType, "approved_direct_judgment");
    assert.deepEqual(row.typeApproval, was.typeApproval, "the existing typeApproval record is not touched");
    assert.equal(row.templateApproval.schemaVersion, "archive-template-append-approval-v1");
    assert.equal(row.templateApproval.requestId, req.requestId);
    assert.deepEqual(row.templateApproval.priorTemplate, { templateKey: "", templateStatus: "manual_review_pending" });
    const strip = r => { const c = structuredClone(r); delete c.templateKey; delete c.templateApproval; delete c.fieldStatus.template; return c; };
    assert.deepEqual(strip(row), strip(was), `row ${n}: every other field is unchanged`);
  }
  assert.equal(rowsAfter[0].fieldStatus.template, TYPE_FIELD_STATUS);
  assert.equal(rowsAfter[1].fieldStatus.template, "draft_single_model", "a one-model judgment carries the draft grade on the template field");
  assert.equal(rowsAfter[0].templateApproval.grade, TYPE_FIELD_STATUS);
  assert.equal(rowsAfter[1].templateApproval.grade, "draft_single_model");
  assert.equal(f.run(req, { write: true }).replay, true);
  assert.equal(f.run(req, { verifyProjection: true }).consumerSearchStatus, "TYPE_FIELDS_VERIFIED");
  // a receipt of another request that recorded this row without a type stays replayable once the template was appended
  const recorded = { ...rowsBefore[0], problemTypeKey: "", templateKey: "", typeApproval: undefined, fieldStatus: { ...rowsBefore[0].fieldStatus, problemType: "manual_review_pending" } };
  assert.equal(receiptRecordMatchesRow(rowsAfter[0], recorded), true);
});

test("TPL append replays its exact prior PT receipt and rejects an unregistered append", t => {
  const f = fixture(t);
  const prior = f.request([f.item(1, { problemTypeKey: "PT_A" }), f.item(5, { problemTypeKey: "PT_B" })]);
  assert.equal(f.run(prior, { write: true }).typeApprovals, 2);
  const pastApproval = f.rows()[0].typeApproval;
  const added = f.request([append(f, 1, { problemTypeKey: "PT_A", templateKey: "TPL_A" }, {
    before: { problemTypeKey: "PT_A", templateKey: "" },
  })], { requestId: "add-template-to-existing-pt" });
  assert.equal(f.run(added, { write: true }).typeApprovals, 1);
  assert.deepEqual(f.rows()[0].typeApproval, pastApproval);
  assert.equal(f.run(prior, { verifyProjection: true }).consumerSearchStatus, "TYPE_FIELDS_VERIFIED");
  assert.equal(f.run(added, { verifyProjection: true }).consumerSearchStatus, "TYPE_FIELDS_VERIFIED");

  const receiptPath = f.rows()[0].templateApproval.receipt;
  const receipt = f.read(receiptPath);
  receipt.typeRecords[0].sourceOrdinal = 5;
  f.put(receiptPath, receipt);
  assert.throws(() => f.run(prior, { verifyProjection: true }), /registered type metadata drift: uid1/);
});

test("TPL append Consumer counts both receipts and requires the exact successor before using its live facets", t => {
  const f = fixture(t);
  const prior = f.request([f.item(1, { problemTypeKey: "PT_A" })]);
  f.run(prior, { write: true });
  const next = f.request([append(f, 1, { problemTypeKey: "PT_A", templateKey: "TPL_A" }, {
    before: { problemTypeKey: "PT_A", templateKey: "" },
  })], { requestId: "append-after-pt-only" });
  f.put("prior.json", prior);
  f.put("next.json", next);
  const resources = JSON.parse(fs.readFileSync(path.join(repo, "tests/fixtures/archive-gangnam-v2-consumer.json"), "utf8")).resources;
  const catalog = resources["data/archive2-catalog.json"];
  const consumerRow = { questionUid: "uid1", sourceFile: SOURCE, sourceOrdinal: 1, sourceQuestionNo: 1,
    sourceGrade: "중1", metaBinding: "row", metaHintPT: "PT_A", metaHintStatus: "-A-" };
  catalog.records = [consumerRow];
  catalog.exams = [{ file: SOURCE, grade: "중1", qCount: 5 }];
  catalog.sourceHashes = [[SOURCE, hash(f.text)]];
  f.put("archive/data/generated-lite-consumer/v1/index.json", { records: [] });
  const refresh = () => {
    const files = Object.entries(resources).map(([relative, value]) => {
      const bytes = JSON.stringify(value);
      f.put(`archive/${relative}`, bytes);
      return { path: relative, sha256: hash(bytes) };
    });
    f.put("archive/data/archive2-canonical-input-manifest.json", {
      schemaVersion: "archive2-canonical-input-manifest-v1", resolverVersion: canonical.RESOLVER_VERSION, files,
      projectionVersion: "archive2-canonical-v1:" + hash(canonical.projectionManifestPayload(files, canonical.RESOLVER_VERSION)),
    });
  };
  const check = (...requestPaths) => verifyChangedUidConsumerApproval({ root: f.root, requestPaths });
  refresh();
  const before = check("prior.json");
  assert.deepEqual(before.failures, []);
  assert.deepEqual(before.counts, { changed: 1, checked: 1, passed: 1, skippedUnchanged: 0 });

  f.run(next, { write: true });
  Object.assign(consumerRow, { metaHintTPL: "TPL_A", metaHintStatus: "-AA" });
  refresh();
  for (const files of [["prior.json", "next.json"], ["next.json", "prior.json"]]) {
    const out = check(...files);
    assert.deepEqual(out.failures, []);
    assert.deepEqual(out.counts, { changed: 2, checked: 2, passed: 2, skippedUnchanged: 0 });
  }
  assert.match(check("prior.json").failures[0].detail, /exact issued template append request is required/);

  const receiptPath = f.rows()[0].templateApproval.receipt;
  const receipt = f.read(receiptPath);
  for (const [field, badValue] of Object.entries({ requestSha256: "0".repeat(64), sourceArchiveFile: "fixture/another.js",
    expectedQuestionCount: 1, typeRecords: [{ ...receipt.typeRecords[0], questionUid: "uid2" }] })) {
    f.put(receiptPath, { ...receipt, [field]: badValue });
    const out = check("prior.json", "next.json");
    assert.equal(out.status, "FAIL", field);
    assert.deepEqual(out.counts, { changed: 2, checked: 2, passed: 0, skippedUnchanged: 0 }, field);
  }
  fs.unlinkSync(path.join(f.root, receiptPath));
  assert.equal(check("prior.json", "next.json").counts.passed, 0, "a missing receipt authorizes neither row");
  f.put(receiptPath, receipt);

  const metadata = f.read(META);
  const draft = entry => ({ ...entry, fieldStatus: { ...entry.fieldStatus, template: "draft_single_model" },
    templateApproval: { ...entry.templateApproval, grade: "draft_single_model" } });
  f.put(META, { ...metadata, records: [draft(metadata.records[0]), ...metadata.records.slice(1)] });
  f.put(receiptPath, { ...receipt, typeRecords: [draft(receipt.typeRecords[0])] });
  assert.equal(check("prior.json", "next.json").counts.passed, 0, "metadata and its receipt cannot change the authored grade");
  f.put(META, metadata);
  f.put(receiptPath, receipt);

  editSource(f, 1, { solution: "해설만 수정" });
  assert.equal(check("prior.json", "next.json").counts.passed, 2);
  editSource(f, 1, { content: "발문 변경" });
  assert.equal(check("prior.json", "next.json").counts.passed, 0, "the live stem must match both requests");
  f.put(`archive/exams/${SOURCE}`, f.text);

  for (const wrong of [{ metaHintTPL: "TPL_B" }, { metaHintStatus: "-AP" }, { metaHintPT: "PT_B" }]) {
    Object.assign(consumerRow, { metaHintPT: "PT_A", metaHintTPL: "TPL_A", metaHintStatus: "-AA" }, wrong);
    refresh();
    const out = check("prior.json", "next.json");
    assert.equal(out.counts.passed, 0, JSON.stringify(wrong));
    assert.ok(out.failures.every(row => row.reason === "VALUE_MISMATCH"), JSON.stringify(out.failures));
  }
});

test("TPL append refuses: judged PT differs from the approved PT, template already present, key missing or another PT's template, stem changed, PT not approved", t => {
  const refuse = (rowOver, after, itemOver, pattern, label) => {
    const f = fixture(t, { rowMutations: { 1: { ...approvedPt, ...rowOver } } }), before = f.bytes();
    assert.throws(() => f.run(f.request([append(f, 1, after, itemOver)]), { write: true }), pattern, label);
    assert.deepEqual(f.bytes(), before, `${label}: nothing is written`);
  };
  refuse({}, { problemTypeKey: "PT_B", templateKey: "TPL_B" }, {}, /template append PT differs from the approved PT/, "other PT");
  refuse({ templateKey: "TPL_A", fieldStatus: { ...approvedPt.fieldStatus, template: "approved_direct_judgment" } }, { problemTypeKey: "PT_A", templateKey: "TPL_A" }, {}, /template already present \(never overwritten\)/, "template present");
  refuse({}, { problemTypeKey: "PT_A", templateKey: "TPL_NOPE" }, {}, /inactive\/missing TPL: TPL_NOPE/, "key not in the registry");
  refuse({}, { problemTypeKey: "PT_A", templateKey: "TPL_B" }, {}, /TPL parent mismatch: TPL_B/, "another PT's template");
  refuse({}, { problemTypeKey: "PT_A", templateKey: "TPL_A" }, { textBindingFingerprint: "0".repeat(64) }, /stem or choices differ from the judged text/, "stem changed");
  refuse({ fieldStatus: { ...approvedPt.fieldStatus, problemType: "manual_review_pending" } }, { problemTypeKey: "PT_A", templateKey: "TPL_A" }, {}, /template append needs an approved PT/, "PT only pending");
  // the flag is strict: a grade without templateOnly, or another grade value, is not accepted
  const f = fixture(t, { rowMutations: { 1: approvedPt } });
  assert.throws(() => f.run(f.request([f.item(1, { problemTypeKey: "PT_A", templateKey: "TPL_A" }, { templateGrade: "draft_single_model" })]), { write: true }), /templateGrade is only/);
  assert.throws(() => f.run(f.request([append(f, 1, { problemTypeKey: "PT_A", templateKey: "TPL_A" }, { templateGrade: "approved_x" })]), { write: true }), /templateGrade is only/);
});
