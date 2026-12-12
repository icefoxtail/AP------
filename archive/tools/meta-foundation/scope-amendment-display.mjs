import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { isDeepStrictEqual } from "node:util";
import { DIRECT_JUDGMENT, FIELD_SCOPE_STANDARD_ONLY, FIELD_SCOPE_SUBUNIT_ONLY,
  subUnitAmendmentStateSha256, verifyIssuedScopeAmendmentReviews } from "./register-type-judgment.mjs";
import { textFingerprint } from "./text-binding-lib.mjs";

const RECEIPTS = "archive/data/meta-foundation/evidence/reviewed-exam-meta/v1";
const STANDARD_FIELDS = ["standardCourse", "standardUnitKey", "standardUnit", "subUnitKey", "subUnit"];
const SUBUNIT_FIELDS = ["subUnitKey", "subUnit"];
const RPM_LABELS = ["rpmL2", "rpmL3", "rpmL4"];
const HEX64 = /^[a-f0-9]{64}$/;
const UID = /^qid_v1_[a-f0-9]{64}$/;
const text = value => typeof value === "string" && value.trim() === value && Boolean(value);
const sha256 = bytes => crypto.createHash("sha256").update(bytes).digest("hex");
const pick = (row, fields) => Object.fromEntries(fields.map(field => [field, row[field]]));
const key = (...values) => JSON.stringify(values);

function readProof(receipt, name) {
  const standard = receipt.fieldScope === FIELD_SCOPE_STANDARD_ONLY;
  if (!standard && receipt.fieldScope !== FIELD_SCOPE_SUBUNIT_ONLY) return null;
  const records = standard ? receipt.standardScopeRecords : receipt.subUnitRecords;
  const proof = records?.[0];
  const sourceFields = standard ? STANDARD_FIELDS : SUBUNIT_FIELDS;
  const fields = proof?.rpmLabels && standard ? [...sourceFields, ...RPM_LABELS] : sourceFields;
  const approval = receipt.approval;
  if (receipt.schemaVersion !== "archive-reviewed-exam-meta-registration-v2" ||
      receipt.metadataRegistrationStatus !== "REGISTERED" || receipt.scope !== "PARTIAL_UIDS" ||
      !text(receipt.requestId) || name !== receipt.requestId + ".json" || !HEX64.test(receipt.requestSha256) ||
      !HEX64.test(receipt.sourceRawSha256) || !/^[a-f0-9]{40}$/.test(receipt.sourceBlobSha1) ||
      approval?.type !== DIRECT_JUDGMENT || approval.metadataReviewed !== true || approval.reviewPassCount !== 2 ||
      approval[standard ? "standardScopeAmendment" : "subUnitAmendment"] !== true || !text(approval.approvedBy) ||
      receipt.totalQuestions !== 1 || receipt.partialUidCount !== 1 || receipt.newMetadataApprovals !== 0 ||
      receipt[standard ? "standardScopeAmendments" : "subUnitAmendments"] !== 1 ||
      ![receipt.appliedRecords, receipt.runtimeRecords, receipt.appliedIdentityRecords, receipt.typeRecords]
        .every(rows => Array.isArray(rows) && rows.length === 0) ||
      !Array.isArray(records) || records.length !== 1 || !UID.test(proof?.questionUid) ||
      !Number.isSafeInteger(proof.sourceOrdinal) || proof.sourceOrdinal < 1 ||
      !Number.isSafeInteger(receipt.expectedQuestionCount) || receipt.expectedQuestionCount < proof.sourceOrdinal ||
      !HEX64.test(proof.textBindingFingerprint) || !HEX64.test(proof.priorScopeStateSha256) ||
      ![proof.before, proof.after].every(row => row && Object.keys(row).length === fields.length &&
        fields.every(field => text(row[field]))) || proof.before.subUnitKey === proof.after.subUnitKey ||
      !["2015", "2022"].includes(proof.scope?.curriculum) ||
      !text(proof.scope.standardCourse) || !text(proof.scope.standardUnitKey)) return null;
  return proof;
}

function safeProofPath(root, relative) {
  if (typeof relative !== "string" || path.isAbsolute(relative) || relative.includes("\\") ||
      relative.split("/").some(part => !part || part === "." || part === "..")) throw new Error("Invalid scope review path");
  const real = fs.realpathSync(path.join(root, relative));
  if (!real.startsWith(root + path.sep)) throw new Error("Scope review path outside checkout");
  return real;
}

export function loadScopeAmendmentDisplay({ root, tags, bindings, gradeCourses, scopeParents }) {
  const indexed = new Map();
  const dir = path.join(root, RECEIPTS);
  for (const entry of fs.existsSync(dir) ? fs.readdirSync(dir, { withFileTypes: true }) : []) {
    if (!entry.isFile() || !entry.name.endsWith(".json")) continue;
    const file = RECEIPTS + "/" + entry.name;
    const bytes = fs.readFileSync(path.join(root, file));
    // Scope is explicit in the official receipt, which may be pretty-printed or compact.
    if (!bytes.includes(FIELD_SCOPE_STANDARD_ONLY) && !bytes.includes(FIELD_SCOPE_SUBUNIT_ONLY)) continue;
    const receipt = JSON.parse(bytes.toString("utf8"));
    const proof = readProof(receipt, entry.name);
    if (!proof) continue;
    if (!indexed.has(proof.questionUid)) indexed.set(proof.questionUid, []);
    indexed.get(proof.questionUid).push({ file, receipt, proof, sha256: sha256(bytes) });
  }
  const tagByKey = new Map(tags.filter(row => String(row.status).toUpperCase() === "ACTIVE").map(row => [row.key, row]));
  const activeBindings = new Set(bindings.filter(row => row.status === "ACTIVE").map(row =>
    key(row.curriculum, row.standardCourse, row.standardUnitKey, row.subUnitKey, row.problemTypeKey)));
  const allowed = new Set(gradeCourses.map(row => key(row.grade, row.curriculumKey, row.courseKey)));
  const checkout = fs.realpathSync(root);

  return function projectReviewedScope({ record, question, meta, questionCount }) {
    const candidates = indexed.get(record.questionUid);
    if (!candidates || record.sourceGradeStatus !== "VALID" || record.identityStatus !== "VERIFIED" ||
        record.sourceIntegrityStatus !== "VERIFIED" || record.sourceIssueHold === true ||
        meta.questionUid !== record.questionUid || meta.sourceArchiveFile !== record.sourceFile ||
        meta.sourceOrdinal !== record.sourceOrdinal) return null;
    const currentTextFingerprint = textFingerprint(question);
    if (!currentTextFingerprint) return null;
    const verified = candidates.filter(({ receipt, proof }) =>
      receipt.sourceArchiveFile === record.sourceFile && receipt.expectedQuestionCount === questionCount &&
      proof.sourceOrdinal === record.sourceOrdinal && proof.textBindingFingerprint === currentTextFingerprint &&
      Object.entries(proof.after).every(([field, value]) => value === meta[field]) &&
      subUnitAmendmentStateSha256({ ...meta, ...proof.before }) === proof.priorScopeStateSha256);
    if (verified.length !== 1) return null;
    const { file, receipt, proof, sha256: receiptSha256 } = verified[0];
    const { curriculum, standardCourse, standardUnitKey } = proof.scope;
    const scope = pick(meta, STANDARD_FIELDS);
    if (scope.standardCourse !== standardCourse || scope.standardUnitKey !== standardUnitKey ||
        !STANDARD_FIELDS.every(field => text(scope[field]) && scope[field] === question[field]) ||
        !activeBindings.has(key(curriculum, standardCourse, standardUnitKey, scope.subUnitKey, meta.problemTypeKey))) return null;
    const unit = tagByKey.get(standardUnitKey), subUnit = tagByKey.get(scope.subUnitKey);
    if (unit?.keyType !== "standardUnitKey" || unit.labelKo !== scope.standardUnit ||
        subUnit?.keyType !== "subUnitKey" || subUnit.standardUnitKey !== standardUnitKey ||
        subUnit.labelKo !== scope.subUnit) return null;

    // The middle-school grade label is a display label. Resolve its semester
    // through the canonical sub-unit link or the unit's unambiguous course.
    const { sourceGrade } = record;
    let courseKey = standardCourse;
    if (standardCourse === sourceGrade + " 수학" && /^중[123]$/.test(sourceGrade)) {
      const unitLinks = scopeParents.filter(link => link.grade === sourceGrade &&
        link.curriculumKey === curriculum && link.standardUnitKey === standardUnitKey &&
        allowed.has(key(sourceGrade, curriculum, link.courseKey)));
      const exact = unitLinks.filter(link => link.subUnitKey === scope.subUnitKey);
      const links = exact.length ? exact : unitLinks.filter(link => !link.subUnitKey);
      const courses = new Set(links.map(link => link.courseKey));
      if (courses.size !== 1) return null;
      [courseKey] = courses;
    }
    if (!allowed.has(key(sourceGrade, curriculum, courseKey)) ||
        !verifyIssuedScopeAmendmentReviews({ root: checkout, receipt, proof, safePath: safeProofPath })) return null;

    const previous = record.metaProjection;
    const matchingProjection = previous?.curriculumKey === curriculum && previous.courseKey === courseKey &&
      STANDARD_FIELDS.every(field => previous[field] === scope[field]) ? previous : null;
    const rpm = proof.rpmLabels ? pick(proof.after, RPM_LABELS) : {};
    return {
      ...matchingProjection,
      projectionStatus: "DISPLAY_ONLY_SOURCE_BOUND",
      displayOnly: true,
      curriculumKey: curriculum,
      courseKey,
      ...scope,
      ...rpm,
      scopeAmendmentProof: { requestId: receipt.requestId, textBindingFingerprint: currentTextFingerprint, receiptSha256 },
      evidenceByField: {
        ...matchingProjection?.evidenceByField,
        ...Object.fromEntries([...STANDARD_FIELDS, ...Object.keys(rpm)].map(field => [field, { status: "CONFIRMED" }])),
      },
      sourceBinding: {
        ...matchingProjection?.sourceBinding,
        questionUid: record.questionUid,
        sourceFile: record.sourceFile,
        sourceOrdinal: record.sourceOrdinal,
        sourceFingerprint: record.sourceFingerprint,
        assignmentFingerprint: record.assignmentFingerprint,
        bindingMode: "REVIEWED_SCOPE_AMENDMENT",
        evidenceRefs: [file],
      },
    };
  };
}

// The problem-bank course filter uses the human-readable course name, while the
// canonical option table uses the semester key. Admit an alias from a current,
// fully reviewed first-semester final item with both originated artifacts intact.
export function reviewedMiddleFirstFinalScopes({ activePack, activeVersion, metadataByUid, readReceipt }) {
  const scopes = new Map();
  if (activePack?.status !== "ACTIVE" || activePack.packId !== "MIDDLE2" ||
      !activeVersion || activePack.packVersion !== activeVersion) return scopes;
  const firstFinal = "original/middle/m2/1final/";
  for (const row of activePack.records || []) {
    if (row.metadataApprovalType !== "REVIEW2" || row.metadataStatus !== "approved_semantic_review" ||
        row.reviewStatus !== "reviewed_pass" || row.curriculumKey !== "2015" || row.courseKey !== "M2-1" ||
        row.standardCourse !== "중2 수학" || !row.sourceArchiveFile?.startsWith(firstFinal)) continue;
    const meta = metadataByUid.get(row.questionUid);
    if (!meta || !["standardUnit", "subUnit"].every(field => meta.fieldStatus?.[field] === "approved_review2")) continue;
    const receipts = (meta.approvalEvidence || []).filter(ref =>
      /^archive\/data\/meta-foundation\/evidence\/reviewed-exam-meta\/v1\/[A-Za-z0-9_-]+\.json$/.test(ref));
    const verified = receipts.map(ref => readReceipt(ref.slice("archive/".length))).filter(receipt =>
      receipt?.schemaVersion === "archive-reviewed-exam-meta-registration-v2" &&
      receipt.metadataRegistrationStatus === "REGISTERED" && receipt.approval?.type === "REVIEW2" &&
      receipt.approval.metadataReviewed === true && receipt.approval.reviewPassCount === 2 &&
      receipt.sourceArchiveFile === row.sourceArchiveFile &&
      receipt.appliedRecords?.some(applied => isDeepStrictEqual(applied, meta)) &&
      receipt.runtimeRecords?.some(issued => isDeepStrictEqual(issued, row)));
    if (verified.length === 1) scopes.set(row.questionUid, meta);
  }
  return scopes;
}

export function currentReviewedMiddleFilterScope(record, reviewedScopes) {
  const meta = reviewedScopes.get(record.questionUid);
  if (!meta || record.sourceGrade !== "중2" || record.sourceGradeStatus !== "VALID" ||
      record.sourceStatus !== "VERIFIED" || record.identityStatus !== "VERIFIED" ||
      record.sourceIntegrityStatus !== "VERIFIED" || record.sourceIssueHold === true ||
      record.sourceFile !== meta.sourceArchiveFile || record.sourceOrdinal !== meta.sourceOrdinal ||
      record.sourceFingerprint !== meta.sourceFingerprint || record.assignmentFingerprint !== meta.contentFingerprint ||
      !STANDARD_FIELDS.every(field => text(meta[field]) && record[field] === meta[field])) return null;
  return meta;
}

export function addReviewedCourseOption(option, scope, requiredSemester = false) {
  if (!option || option.standardCourses.includes(scope.standardCourse) ||
      requiredSemester && !option.standardCourses.includes(scope.courseKey)) return;
  option.standardCourses = [...option.standardCourses, scope.standardCourse].sort();
}
