import assert from "node:assert/strict";
import crypto from "node:crypto";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { test } from "node:test";
import { validateReviewedSourceReassessment } from "../archive/tools/meta-foundation/reviewed-source-reassessment.mjs";
import { reviewedSourceBindingItems } from "../archive/tools/meta-foundation/reviewed-source-binding.mjs";
import { contentFingerprint, sourceFingerprint, textFingerprint } from "../archive/tools/meta-foundation/text-binding-lib.mjs";
import { SHARD_DIR, shardKey } from "../archive/tools/meta-foundation/question-metadata-format.mjs";
import { typeSlice } from "../archive/tools/meta-foundation/register-type-judgment.mjs";

const digest = bytes => crypto.createHash("sha256").update(bytes).digest("hex");
const rowDigest = value => digest(JSON.stringify(value, (_, v) => v && !Array.isArray(v) && typeof v === "object"
  ? Object.fromEntries(Object.keys(v).sort().map(key => [key, v[key]])) : v));
const sourceArchiveFile = "original/high/h2/1mid/example.js";
const sourcePath = "archive/exams/" + sourceArchiveFile;
const priorPath = "authority/prior-receipt.json";
const uid = "qid_v1_" + "a".repeat(64);
const fingerprint = question => ({
  sourceFingerprint: sourceFingerprint(question), contentFingerprint: contentFingerprint(question)
});

function fixture(t, mutate, { initialIntake = false, initialDirect = false, legacyWithoutText = null, incorrectText = false,
  initialR2e = false, legacyRuntimeOverride = {} } = {}) {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "archive-targeted-source-"));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  const git = (...args) => execFileSync("git", args, { cwd: root, encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] }).trim();
  const write = (relative, value) => {
    const full = path.join(root, relative);
    fs.mkdirSync(path.dirname(full), { recursive: true });
    fs.writeFileSync(full, value);
    return { path: relative, sha256: digest(value) };
  };
  const commit = message => {
    git("add", ".");
    git("commit", "-m", message);
    return git("rev-parse", "HEAD");
  };

  git("init");
  git("config", "user.name", "Archive Test");
  git("config", "user.email", "archive@example.test");
  git("config", "core.autocrlf", "false");
  const beforeQuestion = { id: 1, content: "Solve x−2=0.", choices: [], answer: "2", solution: "x=2." };
  const question = { ...beforeQuestion, content: "Solve x−3=0.", answer: "3", solution: "x=3." };
  const sibling = { id: 2, content: "Find 1+1.", answer: "2" };
  const sourceText = q => "window.questionBank = " + JSON.stringify([q, sibling]) + ";\n";
  const before = fingerprint(beforeQuestion);
  const pendingRow = { ...before, questionUid: uid, sourceArchiveFile, sourceOrdinal: 1,
    metadataStatus: "registration_pending_semantic_review" };
  const pendingIdentity = { questionUid: uid, sourceArchiveFile, sourceOrdinal: 1, sourceFingerprint: before.sourceFingerprint };
  const typeRequestId = "old-direct";
  const typeReceiptPath = `archive/data/meta-foundation/evidence/reviewed-exam-meta/v1/${typeRequestId}.json`;
  if (initialDirect) {
    Object.assign(pendingRow, { metadataStatus: "approved_partial_with_explicit_holds", problemTypeKey: "OLD_PT", templateKey: "OLD_TPL",
      fieldStatus: { problemType: "approved_direct_judgment", template: "approved_direct_judgment" },
      typeApproval: { requestId: typeRequestId, approvalType: "DIRECT_JUDGMENT", receipt: typeReceiptPath,
        judgedSourceFingerprint: before.sourceFingerprint, judgedContentFingerprint: before.contentFingerprint,
        ...(legacyWithoutText ? { rowBinding: legacyWithoutText } : {
          textBindingFingerprint: incorrectText ? "0".repeat(64) : textFingerprint(beforeQuestion),
        }) } });
  }
  let legacyR2eRuntimeRef;
  if (initialR2e) {
    Object.assign(pendingRow, {
      metadataStatus: "approved_r2e_final", metadataRevision: "archive-metadata-v1-phase1b", reviewStatus: "reviewed_pass",
      metaFoundationStatus: "ACTIVE", metaFoundationPackId: "MIDDLE1", metaFoundationPackVersion: "1.0.1",
      curriculumKey: "2015", courseKey: "M1-1", standardCourse: "중1 수학",
      standardUnitKey: "UNIT", subUnitKey: "SUB", sourceQuestionNo: "1",
      problemTypeKey: "OLD_PT", templateKey: "OLD_TPL", difficultyBucket: 1,
      fieldStatus: { standardUnit: "approved_source", canonical: "r2e_adjudicated",
        problemType: "r2e_adjudicated", template: "r2e_adjudicated" },
      approvalEvidence: ["archive/data/r2e-input/middle1/evidence/B21/META_LEDGER.json",
        "R2E_STATE_BRANCH:old-review/B21/R2E_META_RECEIPT.json"],
    });
    const runtime = { ...pendingRow, approvedSourceFingerprint: before.sourceFingerprint, catalogIdentityRepairVerified: true,
      resolverEvidenceSha: "sha256:"+"1".repeat(64), difficultyEvidenceSha: "sha256:"+"2".repeat(64),
      ...legacyRuntimeOverride };
    delete runtime.fieldStatus;
    delete runtime.approvalEvidence;
    delete runtime.contentFingerprint;
    const runtimePath = "archive/data/meta-foundation/runtime/middle1-v1.json";
    write(runtimePath, JSON.stringify({
      schemaVersion: "meta-foundation-runtime-overlay-v1", status: "ACTIVE", packId: "MIDDLE1", records: [runtime],
    }));
    legacyR2eRuntimeRef = { path: runtimePath, rowSha256: rowDigest(runtime) };
  }
  write(sourcePath, sourceText(beforeQuestion));
  if (initialIntake) {
    write(`${SHARD_DIR}/${shardKey(sourceArchiveFile)}`, JSON.stringify([pendingRow, { questionUid: "sibling", sourceOrdinal: 2 }]));
    write("archive/data/question_identity_map.json", JSON.stringify({ records: [pendingIdentity] }));
  }
  const priorCommit = commit("Prior source");
  const priorSourceBlobSha1 = git("rev-parse", "HEAD:" + sourcePath);
  const directTypeReceiptRef = initialDirect ? write(typeReceiptPath, JSON.stringify({
    schemaVersion: "archive-reviewed-exam-meta-registration-v2", metadataRegistrationStatus: "REGISTERED",
    requestId: typeRequestId, approval: { type: "DIRECT_JUDGMENT" }, fieldScope: "TYPE_ONLY", sourceArchiveFile,
    sourceBlobSha1: priorSourceBlobSha1, sourceRawSha256: digest(sourceText(beforeQuestion)), typeApprovals: 1,
    typeRecords: [typeSlice(pendingRow)],
  })) : null;
  const after = { ...fingerprint(question), standardCourse: "수학II", standardUnitKey: "UNIT",
    subUnitKey: "SUB", problemTypeKey: "PT", templateKey: "TPL", difficultyBucket: 2,
    crossConceptKeys: [], conditionKeys: [], integrationPattern: "NONE",
    primaryMethod: "Isolate x.", decisiveStep: "Add 3 to both sides." };
  const registration = {
    schemaVersion: "archive-reviewed-exam-meta-registration-v2",
    metadataRegistrationStatus: "REGISTERED", sourceArchiveFile, sourceBlobSha1: priorSourceBlobSha1,
    appliedRecords: [{ questionUid: uid, sourceOrdinal: 1, metadataStatus: "approved_semantic_review", ...before }]
  };
  const priorApprovalRef = write(priorPath, JSON.stringify(registration));
  const source = write(sourcePath, sourceText(question));
  const sourceAfterBlob = git("hash-object", sourcePath);
  const provenance = { scope: "PARTIAL_UIDS", sourceArchiveFile, sourceAfterBlob, sourceAfterSha256: source.sha256,
    questionCount: 2, reviewedQuestionCount: 1 };
  const proof = { questionUid: uid, sourceOrdinal: 1, after, priorSourceBlobSha1,
    ...(initialIntake ? { priorIntake: { commit: priorCommit, sourceCommit: priorCommit,
      metadataRowSha256: rowDigest(pendingRow), identityRowSha256: rowDigest(pendingIdentity),
      ...(directTypeReceiptRef ? { directTypeReceiptRef } : {}), ...(legacyR2eRuntimeRef ? { legacyR2eRuntimeRef } : {}) } } : {}),
    priorSourceEvidence: { ...before, textFingerprint: textFingerprint(beforeQuestion) },
    sourceEvidence: { sourceGitBlobSha: sourceAfterBlob, fingerprints: [
      { scope: "QFULL", algo: "sha256-canonical-json-v1", value: sourceFingerprint(question) },
      { scope: "QBODY", algo: "sha256-canonical-json-v1", value: contentFingerprint(question) },
    ] },
    fieldReview: { classification: "A linear equation with one unknown.", difficulty: "One inverse operation." } };
  const review = { ...provenance, schemaVersion: "archive-targeted-source-meta-correction-review-v1",
    author: "First editor", rootIntegrator: "Second reviewer",
    items: [{ ...structuredClone(proof), ...(initialIntake ? {} : { priorApprovalRef }), decisiveStep: after.decisiveStep, rpmDecision: "CORRECT" }] };
  const independent = { ...provenance, schemaVersion: "archive-targeted-source-meta-correction-independent-review-v1",
    reviewer: "Second reviewer", items: [structuredClone(proof)] };
  mutate?.({ review, independent });
  const reviewCommit = commit("Current source");
  const evidenceRefs = [priorApprovalRef, ...(directTypeReceiptRef ? [directTypeReceiptRef] : [])];
  const patch = { questionUid: uid, sourceOrdinal: 1, before, after, identityBefore: { sourceFingerprint: before.sourceFingerprint },
    evidenceRefs, sourceReview: { schemaVersion: "archive-reviewed-source-reassessment-v1",
      reviewCommit, targetedCorrection: true } };
  const request = { requestId: "targeted-correction", scope: provenance.scope, sourceArchiveFile,
    expectedSourceBlobSha1: sourceAfterBlob, expectedQuestionCount: 2, items: [patch],
    approval: { type: "FINAL_QA", evidenceRefs, targetedSourceCorrection: { review, independent } } };
  return { root, request, patch, metadata: initialIntake ? pendingRow : before, question, final: after };
}

test("fresh targeted correction binds exactly the selected UID in a larger exam", t => {
  const f = fixture(t);
  const result = validateReviewedSourceReassessment(f);
  assert.equal(result.questionUid, uid);
  assert.equal(result.newMathematicalQa, true);
  assert.match(result.targetedCorrection.independentReviewSha256, /^[a-f0-9]{64}$/);
  assert.deepEqual(reviewedSourceBindingItems(f.request), [f.patch]);
});

test("first approval requires a verified Git pending intake and the same live row", t => {
  const f = fixture(t, undefined, { initialIntake: true });
  const result = validateReviewedSourceReassessment(f);
  assert.ok(result.targetedCorrection.priorIntake);
  assert.equal(result.targetedCorrection.priorApprovalRef, undefined);
  assert.equal(result.newMathematicalQa, true);
  const changed = { ...f, metadata: { ...f.metadata, metadataStatus: "approved_semantic_review" } };
  assert.throws(() => validateReviewedSourceReassessment(changed), /prior intake no longer matches/);
  assert.deepEqual(validateReviewedSourceReassessment({ ...changed, issuedSourceReview: result }), result);
  for (const doc of Object.values(f.request.approval.targetedSourceCorrection))
    doc.items[0].priorIntake.identityRowSha256 = "0".repeat(64);
  assert.throws(() => validateReviewedSourceReassessment(f), /prior intake identity does not match/);
});

test("fresh full approval preserves the evidence of an issued partial type judgment", t => {
  const f = fixture(t, undefined, { initialIntake: true, initialDirect: true });
  const result = validateReviewedSourceReassessment(f);
  const ref = result.targetedCorrection.priorIntake.directTypeReceiptRef;
  assert.equal(ref.path.endsWith("/old-direct.json"), true);
  assert.equal(digest(fs.readFileSync(path.join(f.root, ref.path))), ref.sha256);
  for (const doc of Object.values(f.request.approval.targetedSourceCorrection))
    delete doc.items[0].priorIntake.directTypeReceiptRef;
  assert.throws(() => validateReviewedSourceReassessment(f), /exact recorded pending or partially approved row/);
});

test("fresh full approval verifies historic content-bound or stale type receipts without a separate text fingerprint", t => {
  for (const legacyWithoutText of ["content", "stale"]) {
    const legacy = fixture(t, undefined, { initialIntake: true, initialDirect: true, legacyWithoutText });
    assert.equal(validateReviewedSourceReassessment(legacy).newMathematicalQa, true);
  }
  for (const input of [{ incorrectText: true }, { legacyWithoutText: "exact" }]) {
    const forged = fixture(t, undefined, { initialIntake: true, initialDirect: true, ...input });
    assert.throws(() => validateReviewedSourceReassessment(forged), /direct judgment does not reproduce/);
  }
});

test("fresh full approval proves a distinct legacy R2E authority from its immutable runtime", t => {
  const f = fixture(t, undefined, { initialIntake: true, initialR2e: true });
  const result = validateReviewedSourceReassessment(f);
  assert.equal(result.newMathematicalQa, true);
  assert.equal(result.targetedCorrection.priorApprovalRef, undefined);
  assert.match(result.targetedCorrection.priorIntake.legacyR2eRuntimeRef.rowSha256, /^[a-f0-9]{64}$/);
  f.metadata = { ...f.metadata, metadataStatus: "approved_semantic_review" };
  assert.throws(() => validateReviewedSourceReassessment(f), /prior intake no longer matches/);
  assert.deepEqual(validateReviewedSourceReassessment({ ...f, issuedSourceReview: result }), result);
});

test("legacy R2E proof rejects scope, authority and runtime drift", t => {
  for (const legacyRuntimeOverride of [{ difficultyBucket: 2 }, { metaFoundationStatus: "HOLD" }]) {
    const mismatched = fixture(t, undefined, { initialIntake: true, initialR2e: true, legacyRuntimeOverride });
    assert.throws(() => validateReviewedSourceReassessment(mismatched), /does not match the recorded legacy runtime/);
  }
  const wrongPath = fixture(t, ({ review, independent }) => {
    for (const doc of [review, independent])
      doc.items[0].priorIntake.legacyR2eRuntimeRef.path = "archive/data/meta-foundation/runtime/middle2-v1.json";
  }, { initialIntake: true, initialR2e: true });
  assert.throws(() => validateReviewedSourceReassessment(wrongPath), /does not match the recorded legacy runtime/);
  const unproved = fixture(t, ({ review, independent }) => {
    for (const doc of [review, independent]) delete doc.items[0].priorIntake.legacyR2eRuntimeRef;
  }, { initialIntake: true, initialR2e: true });
  assert.throws(() => validateReviewedSourceReassessment(unproved), /exact recorded pending or partially approved row/);
});

test("targeted correction rejects different reviewers' values, mismatched inventory or altered evidence", t => {
  const changed = fixture(t, ({ independent }) => { independent.items[0].after.difficultyBucket = 3; });
  assert.throws(() => validateReviewedSourceReassessment(changed), /independent decision or prior source differs/);
  const extra = fixture(t, ({ review }) => { review.items.push({ questionUid: "extra", sourceOrdinal: 2 }); });
  assert.throws(() => validateReviewedSourceReassessment(extra), /selected UID inventory differs/);
  const sameReviewer = fixture(t, ({ review }) => { review.author = review.rootIntegrator; });
  assert.throws(() => validateReviewedSourceReassessment(sameReviewer), /distinct author and independent reviewer/);
  const stale = fixture(t);
  stale.question.answer = "4";
  assert.throws(() => validateReviewedSourceReassessment(stale), /current student payload differs/);
  stale.patch.identityBefore.sourceFingerprint = "0".repeat(64);
  assert.throws(() => validateReviewedSourceReassessment(stale), /prior source fingerprints do not reproduce/);
  stale.patch.identityBefore.sourceFingerprint = stale.patch.before.sourceFingerprint;
  fs.appendFileSync(path.join(stale.root, priorPath), " ");
  assert.throws(() => validateReviewedSourceReassessment(stale), /targeted correction evidence must bind/);
});
