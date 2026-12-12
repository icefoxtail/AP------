// Direct type judgment (PT/TPL only) registration lane of the reviewed-exam registrar.
//
// Request: archive-reviewed-exam-meta-register-request-v2 with approval.type DIRECT_JUDGMENT, scope PARTIAL_UIDS and
// fieldScope TYPE_ONLY. The decision (docs/agents/metadata.md, "유형(PT/TPL) 판정은 직접 판정 결과를 정본으로 받는다"):
// one direct judgment (a one-sentence decisive solution step per question) is the official value of the type fields.
//
// What this lane writes, per question: problemTypeKey, templateKey (absent = PT only), fieldStatus.problemType /
// fieldStatus.template = "approved_direct_judgment", and one typeApproval record. Nothing else on the row changes: the
// unit, sub-unit, difficulty, CrossConcept, Condition, integration pattern, RPM path, row-level metadataStatus,
// reviewStatus, tags, fingerprints and the identity map are neither read for approval nor written. No runtime row is
// created. The receipt keeps the registrar's v2 receipt schema (registry lineage reads it) with fieldScope TYPE_ONLY.
//
// Course names: the row's course and the binding's course may differ in spelling or be the same subject of the other curriculum when
// archive/data/meta-foundation/course-aliases.v1.json says so (never across grades or subjects); the judgment records the relation.
//
// A request may also widen a pack's declared scope (append curricula/standardCourses values only) next to its new bindings.
//
// TPL append (item.templateOnly: true, 2026-11-24): the row's PT is already approved and only the template is empty. The item then writes the
// template alone: templateKey, fieldStatus.template (approved_direct_judgment, or draft_single_model when item.templateGrade says one model judged it)
// and a new templateApproval record. problemTypeKey, fieldStatus.problemType and the existing typeApproval are never touched. Allowed only when the
// judged PT equals the row's approved PT, the row's templateKey is empty (never overwritten) and the stem+choices text still equals the judged text.
//
// Ordinary requests keep approved types intact. An explicit amendment requires two
// distinct reviews of the current text, exact prior approval state, and an active
// replacement in the same course, unit and sub-unit. An amendment retains every
// existing field status and does not rewrite source, identity, runtime, or registry.
// The single-UID sub-unit amendment corrects the two scope values of a legacy
// partial approval to the exact scope already stated in the current source.
// It uses the same writer and keeps all prior field statuses and type authority.
import fs from "node:fs";
import crypto from "node:crypto";
import { execFileSync } from "node:child_process";
import { questionMetadataText, assertMetadataAssembledCurrent, hasShards, SHARD_DIR, shardKey, splitDocument, syncMetadataShards } from "./question-metadata-format.mjs";
import path from "node:path";
import { refreshRuntime } from "./reviewed-runtime-summary.mjs";
import { loadCourseAliases } from "./course-aliases.mjs";
import { textFingerprint } from "./text-binding-lib.mjs";
import { validateCanonicalProjectionKeys } from "./rpm-active-resolver.mjs";

export const DIRECT_JUDGMENT = "DIRECT_JUDGMENT";
export const FIELD_SCOPE_TYPE_ONLY = "TYPE_ONLY";
export const FIELD_SCOPE_SUBUNIT_ONLY = "SUBUNIT_ONLY";
export const FIELD_SCOPE_STANDARD_ONLY = "STANDARD_SCOPE_ONLY";
export const STANDARD_SCOPE_AMENDMENT_REVIEW_SCHEMA = "archive-standard-scope-amendment-review-v1";
export const SUBUNIT_AMENDMENT_REVIEW_SCHEMA = "archive-subunit-amendment-review-v1";
export const TYPE_FIELD_STATUS = "approved_direct_judgment";
export const TYPE_APPROVAL_SCHEMA = "archive-type-direct-judgment-approval-v1";
export const TYPE_AMENDMENT_REVIEW_SCHEMA = "archive-type-amendment-review-v1";
export const TEMPLATE_APPROVAL_SCHEMA = "archive-template-append-approval-v1";
// 단일 모델 초안 등급 표시(docs/agents/metadata.md "단일 모델 초안 등급"; register-difficulty5.mjs DRAFT_FIELD_STATUS와 같은 값).
export const TEMPLATE_DRAFT_STATUS = "draft_single_model";
export const DECISION_DOCUMENT = "docs/agents/metadata.md";
const META_FILE = "archive/data/question_metadata.json";
// Statuses of an unapproved type field. Anything else (approved_*, hold, adjudicated, debt) is never overwritten.
const OVERWRITABLE_STATUS = new Set(["", "manual_review_pending", "projection_unmaterialized"]);
const REQUEST_KEYS = new Set(["schemaVersion", "requestId", "examUid", "sourceArchiveFile", "expectedSourceBlobSha1", "expectedQuestionCount",
  "scope", "fieldScope", "approval", "registryChanges", "items"]);
const APPROVAL_KEYS = new Set(["type", "metadataReviewed", "reviewPassCount", "approvedBy", "judge", "decisionRef", "resultSource", "evidenceRefs", "typeAmendment", "subUnitAmendment", "standardScopeAmendment"]);
const ITEM_KEYS = new Set(["questionUid", "sourceOrdinal", "before", "after", "rationale", "judge", "scope", "judgedFingerprints", "textBindingFingerprint", "evidenceRefs", "reason", "templateOnly", "templateGrade", "typeAmendment", "subUnitAmendment", "standardScopeAmendment"]);
const TYPE_FIELDS = ["problemTypeKey", "templateKey"];
const SUBUNIT_FIELDS = ["subUnitKey", "subUnit"];
const STANDARD_SCOPE_FIELDS = ["standardCourse", "standardUnitKey", "standardUnit", ...SUBUNIT_FIELDS];
const RPM_DISPLAY_FIELDS = ["rpmL2", "rpmL3", "rpmL4"];
const PLACEHOLDER = /^(?:-|none|null|n\/a|tbd|todo|\?+)$/i;
const compact = value => String(value ?? "").normalize("NFC").replace(/\s/g, "");
const empty = value => value === null || value === undefined || value === "";
const textOf = value => typeof value === "string" ? value.trim() : "";
const approvedType = value => /^approved/i.test(String(value ?? ""));
const sha256 = value => crypto.createHash("sha256").update(value).digest("hex");
const digestValue = value => sha256(JSON.stringify(value, (_, entry) =>
  entry && typeof entry === "object" && !Array.isArray(entry)
    ? Object.fromEntries(Object.keys(entry).sort().map(key => [key, entry[key]])) : entry));
export const subUnitAmendmentStateSha256 = row => digestValue(row);
const amendmentBefore = row => Object.fromEntries(
  ["problemTypeKey", "templateKey", "typeApproval", "templateApproval"].filter(key => Object.hasOwn(row, key)).map(key => [key, row[key]]));
const withoutAmendmentValues = row => {
  const remaining = { ...row };
  for (const key of ["problemTypeKey", "templateKey", "typeApproval"]) delete remaining[key];
  return remaining;
};
export const typeAmendmentStateSha256 = row => digestValue({
  questionUid: row.questionUid, sourceArchiveFile: row.sourceArchiveFile, sourceOrdinal: row.sourceOrdinal,
  values: amendmentBefore(row), fieldStatus: { problemType: row.fieldStatus?.problemType, template: row.fieldStatus?.template },
  approvalEvidence: row.approvalEvidence, metadataApprovalType: row.metadataApprovalType, metadataRevision: row.metadataRevision,
});
const ADDABLE_REGISTRY = [
  [/^archive\/data\/meta-foundation\/canonical\/packs\/[a-z0-9-]+\/taxonomy\.json$/, new Set(["problemTypes", "templates"])],
  [/^archive\/data\/meta-foundation\/canonical\/packs\/[a-z0-9-]+\/bindings\.json$/, new Set(["bindings"])],
];

// 유형 칸에 든 값이 등록부의 ACTIVE 키일 때만 "지킬 값"이다(2026-11-20, 값이 있으면 보인다). 등록부에 없는 옛 키로 채워진 칸은 값이 없는 칸과 같아
// approved 상태여도 채울 수 있고, 옛 키와 옛 상태는 typeApproval.priorType에 그대로 남는다. 등록부의 ACTIVE 키가 든 approved 값은 그대로 보호한다.
// registry는 { pt: Map, tpl: Map } (변환기의 ctx.registry, 등록기의 tables 모두 같은 모양). 변환기와 등록기가 이 함수 하나를 쓴다.
export const typeFieldHoldsRegisteredValue = (registry, field, key) =>
  !empty(key) && (field === "problemType" ? registry.pt : registry.tpl).get(key)?.status === "ACTIVE";
export const isDirectJudgmentRequest = req => req?.approval?.type === DIRECT_JUDGMENT;
export const isTypeAmendmentRequest = req => isDirectJudgmentRequest(req) && req.approval.typeAmendment === true;
export const isSubUnitAmendmentRequest = req => isDirectJudgmentRequest(req) && req.approval.subUnitAmendment === true;
export const isStandardScopeAmendmentRequest = req => isDirectJudgmentRequest(req) && req.approval.standardScopeAmendment === true;
export const isScopeAmendmentRequest = req => isSubUnitAmendmentRequest(req) || isStandardScopeAmendmentRequest(req);
export const isScopedAmendmentRequest = req => isTypeAmendmentRequest(req) || isScopeAmendmentRequest(req);
// The judgment is bound to the stem and choices of each question (text-v1 fingerprint `textBindingFingerprint`), nothing else: the
// exam file's blob, figures, solution and answer may change after the judge looked. The lane is atomic per request, so one question
// whose stem or choices differ refuses the whole request (the converter leaves such questions out beforehand).
// `judgedFingerprints` is still accepted in old requests but no longer compared.

function assertRequestShape(req, h) {
  const { fail, requireText } = h;
  for (const key of Object.keys(req)) if (!REQUEST_KEYS.has(key)) fail(`direct judgment request key not allowed: ${key}`);
  if (req.scope !== "PARTIAL_UIDS") fail("direct judgment requires scope PARTIAL_UIDS");
  const subUnit = isSubUnitAmendmentRequest(req);
  const standardScope = isStandardScopeAmendmentRequest(req);
  const scopeType = subUnit || standardScope;
  const fieldScope = subUnit ? FIELD_SCOPE_SUBUNIT_ONLY : standardScope ? FIELD_SCOPE_STANDARD_ONLY : FIELD_SCOPE_TYPE_ONLY;
  if (req.fieldScope !== fieldScope) fail("direct judgment requires fieldScope " + fieldScope);
  if (req.registrationMode !== undefined) fail("direct judgment cannot use a registrationMode");
  const approval = req.approval;
  for (const key of Object.keys(approval)) if (!APPROVAL_KEYS.has(key)) fail(`direct judgment approval key not allowed: ${key}`);
  if (approval.metadataReviewed !== true) fail("direct judgment requires metadataReviewed true");
  const type = isTypeAmendmentRequest(req);
  const amendment = type || scopeType;
  if (Number(type) + Number(subUnit) + Number(standardScope) > 1) fail("amendment opt-ins are exclusive");
  if (approval.typeAmendment !== undefined && !type) fail("typeAmendment must be true when present");
  if (approval.standardScopeAmendment !== undefined && !standardScope) fail("standardScopeAmendment must be true when present");
  if (approval.subUnitAmendment !== undefined && !subUnit) fail("subUnitAmendment must be true when present");
  if (approval.reviewPassCount !== (amendment ? 2 : 1)) fail(amendment
    ? "scoped amendment reviewPassCount must be 2" : "direct judgment reviewPassCount must be 1");
  if (req.registryChanges?.length && scopeType && !(standardScope && req.items?.[0]?.standardScopeAmendment?.rpmLabels))
    fail("scope amendment requires existing registry keys and bindings");
  requireText(approval.approvedBy, "approvedBy");
  requireText(approval.judge, "approval.judge");
  const ref = approval.decisionRef;
  if (!ref || ref.document !== DECISION_DOCUMENT || !textOf(ref.section)) fail(`decisionRef must name ${DECISION_DOCUMENT} and a section heading`);
  const result = approval.resultSource;
  if (!result || !textOf(result.branch) || !/^[a-f0-9]{40}$/.test(result.commit || "") || !textOf(result.file)) fail("resultSource needs branch, 40-hex commit and file");
  if (!Array.isArray(req.items) || !req.items.length) fail("direct judgment items required");
  if (scopeType && req.items.length !== 1) fail("scope amendment requires one exact UID");
  for (const item of req.items) {
    for (const key of Object.keys(item)) if (!ITEM_KEYS.has(key)) fail(`direct judgment item key not allowed (type fields only): ${item.questionUid}.${key}`);
    if (item.templateOnly !== undefined && item.templateOnly !== true) fail(`templateOnly must be true when present: ${item.questionUid}`);
    if (item.templateGrade !== undefined && (item.templateOnly !== true || item.templateGrade !== TEMPLATE_DRAFT_STATUS))
      fail(`templateGrade is only "${TEMPLATE_DRAFT_STATUS}" and only with templateOnly: ${item.questionUid}`);
    if ((!type && item.typeAmendment !== undefined) || (!subUnit && item.subUnitAmendment !== undefined) ||
        (!standardScope && item.standardScopeAmendment !== undefined))
      fail("amendment item requires the explicit approval opt-in");
    if (amendment) {
      const spec = type ? item.typeAmendment : item.standardScopeAmendment ?? item.subUnitAmendment;
      const priorHash = type ? spec?.priorTypeStateSha256 : spec?.priorScopeStateSha256;
      const bindingRepair = type && spec?.bindingRepair === true;
      const expectedKeys = bindingRepair ? 5 : standardScope && spec?.rpmLabels ? 4 : 3;
      if (!spec || Object.keys(spec).length !== expectedKeys || !/^[a-f0-9]{64}$/.test(priorHash || "") ||
          !spec.authorReviewRef || !spec.independentReviewRef ||
          (bindingRepair && (!spec.priorApprovalRef || req.items.length !== 1 || req.registryChanges?.length !== 1)) ||
          item.templateOnly !== undefined || item.templateGrade !== undefined)
        fail("amendment requires prior state and two reviews: " + item.questionUid);
    }
  }
}

function checkDecisionDocument(root, ref, h) {
  const full = h.safePath(root, ref.document);
  if (!fs.existsSync(full)) h.fail(`decision document missing: ${ref.document}`);
  if (!fs.readFileSync(full, "utf8").includes(ref.section)) h.fail(`decision section not found in ${ref.document}`);
}

// A pack document may only GROW its declared scope: values are appended to curricula / standardCourses, nothing is removed,
// reordered or changed, and no other field differs. (The pack version is bumped by the registry planner as for any pack change.)
const PACK_FILE = /^archive\/data\/meta-foundation\/canonical\/packs\/[a-z0-9-]+\/pack\.json$/;
const PACK_SCOPE_FIELDS = ["curricula", "standardCourses"];
export function isPackScopeAddition(change) {
  if (!PACK_FILE.test(change?.path || "") || change.collection) return false;
  const { before, after } = change;
  const plain = v => v && typeof v === "object" && !Array.isArray(v);
  if (!plain(before) || !plain(after)) return false;
  const keys = new Set([...Object.keys(before), ...Object.keys(after)]);
  let added = 0;
  for (const key of keys) {
    if (!PACK_SCOPE_FIELDS.includes(key)) { if (JSON.stringify(before[key] ?? null) !== JSON.stringify(after[key] ?? null)) return false; continue; }
    const a = before[key], b = after[key];
    if (!Array.isArray(a) || !Array.isArray(b) || b.length < a.length) return false;
    if (!a.every((value, i) => b[i] === value)) return false;
    const appended = b.slice(a.length);
    if (appended.some(v => typeof v !== "string" || !v.trim()) || new Set(b).size !== b.length) return false;
    added += appended.length;
  }
  return added > 0;
}

function checkRegistryChanges(changes, h) {
  for (const change of changes) {
    if (PACK_FILE.test(change.path || "")) {
      if (!isPackScopeAddition(change)) h.fail(`direct judgment may only add values to a pack's curricula/standardCourses: ${change.path}`);
      continue;
    }
    const allowed = ADDABLE_REGISTRY.find(([pattern]) => pattern.test(change.path || ""));
    if (!allowed || !allowed[1].has(change.collection) || !change.match || change.before !== null || !change.after || change.after.status !== "ACTIVE")
      h.fail(`direct judgment registryChanges may only add ACTIVE problemTypes/templates/bindings: ${change.path}`);
  }
}

// PT/TPL/binding checks that depend only on the registry and the question's curriculum/course (never on its unit).
function checkTypeKeys(tables, { problemTypeKey, templateKey, scope }, h, aliases) {
  const pt = tables.pt.get(problemTypeKey);
  if (!pt || pt.status !== "ACTIVE") h.fail(`inactive/missing PT: ${problemTypeKey}`);
  if (templateKey) {
    const tpl = tables.tpl.get(templateKey);
    if (!tpl || tpl.status !== "ACTIVE") h.fail(`inactive/missing TPL: ${templateKey}`);
    if (tpl.parentProblemTypeKey !== problemTypeKey) h.fail(`TPL parent mismatch: ${templateKey}`);
  }
  // A binding course that is another spelling of the judged scope course is the same course (successors are a row-vs-scope matter only).
  const sameCourse = (a, b) => ["same", "alias"].includes(aliases.relation(a, b));
  const bindings = [...tables.bindings.values()].filter(b => b.curriculum === scope.curriculum &&
    sameCourse(b.standardCourse, scope.standardCourse) && b.problemTypeKey === problemTypeKey);
  const inScope = bindings.some(b => {
    const pack = tables.packs.get(b.ownerPack || pt.ownerPack);
    return pack && pack.meta.curricula.includes(scope.curriculum) && pack.meta.standardCourses.includes(b.standardCourse);
  });
  if (!bindings.length) h.fail(`ACTIVE curriculum binding missing: ${scope.curriculum}/${scope.standardCourse}/${problemTypeKey}`);
  if (!inScope) h.fail(`binding ownerPack scope missing: ${scope.curriculum}/${scope.standardCourse}/${problemTypeKey}`);
}

function checkTypeCourse(row, scope, problemTypeKey, h, aliases) {
  const uid = row.questionUid;
  if (!scope || !["2015", "2022"].includes(scope.curriculum) || !textOf(scope.standardCourse))
    h.fail(`scope.curriculum (2015|2022) and scope.standardCourse required: ${uid}`);
  const rowCurriculum = textOf(row.curriculum) || textOf(row.curriculumKey);
  const rowCourse = textOf(row.standardCourse) || textOf(row.courseKey);
  // Reach is limited to content at or below the exam's grade.
  const courseRelation = rowCourse ? aliases.relation(rowCourse, scope.standardCourse) ||
    aliases.reach(rowCourse, scope.standardCourse, { sourceArchiveFile: row.sourceArchiveFile, problemTypeKey }) : "";
  if (rowCourse && !courseRelation) h.fail(`course mismatch: ${uid} row=${rowCourse} judged=${scope.standardCourse}`);
  if (rowCurriculum && rowCurriculum !== scope.curriculum && !["successor", "reach"].includes(courseRelation))
    h.fail(`curriculum mismatch: ${uid} row=${rowCurriculum} judged=${scope.curriculum}`);
  return { rowCurriculum, rowCourse, courseRelation };
}

function checkTemplateAppendReplay({ req, previous, patch, record, current, question, id, h, aliases }) {
  const approval = record.templateApproval;
  const fingerprint = textFingerprint(question);
  const grade = patch.templateGrade || TYPE_FIELD_STATUS;
  const receiptMatches = previous.requestId === req.requestId && previous.examUid === req.examUid &&
    previous.typeApprovals === previous.typeRecords.length && h.eq(previous.approval, req.approval);
  const sourceMatches = record.sourceArchiveFile === req.sourceArchiveFile && record.sourceOrdinal === patch.sourceOrdinal &&
    id?.sourceArchiveFile === req.sourceArchiveFile && id.sourceOrdinal === patch.sourceOrdinal &&
    h.sourceUidMatches(question, current, id, patch.sourceOrdinal) &&
    fingerprint && fingerprint === patch.textBindingFingerprint && fingerprint === approval?.textBindingFingerprint;
  const valuesMatch = approvedType(record.fieldStatus?.problemType) && textOf(record.templateKey) &&
    record.problemTypeKey === textOf(patch.after?.problemTypeKey) && record.templateKey === textOf(patch.after?.templateKey) &&
    record.problemTypeKey === patch.before?.problemTypeKey && Object.hasOwn(patch.before, "templateKey") && empty(patch.before.templateKey) &&
    approval?.priorTemplate && empty(approval.priorTemplate.templateKey);
  const approvalMatches = approval?.schemaVersion === TEMPLATE_APPROVAL_SCHEMA && approval.approvalType === DIRECT_JUDGMENT &&
    approval.reviewPassCount === 1 && approval.requestId === req.requestId &&
    approval.receipt === `archive/data/meta-foundation/evidence/reviewed-exam-meta/v1/${req.requestId}.json` &&
    approval.grade === grade && record.fieldStatus?.template === grade &&
    approval.scope?.curriculum === patch.scope?.curriculum && approval.scope?.standardCourse === patch.scope?.standardCourse &&
    h.eq(approval.decisionRef, req.approval.decisionRef) && h.eq(approval.resultSource, req.approval.resultSource);
  if (!(receiptMatches && sourceMatches && valuesMatch && approvalMatches))
    h.fail(`registered template append proof drift: ${patch.questionUid}`);
  checkTypeCourse(current, patch.scope, record.problemTypeKey, h, aliases);
}

function checkAmendment({ root, req, patch, question, row, tables, h, replay = false }) {
  const uid = patch.questionUid;
  const fail = message => h.fail(`type amendment ${message}: ${uid}`);
  const spec = patch.typeAmendment;
  const typeApproval = row.typeApproval;
  const before = replay ? typeApproval?.amendment?.priorValues : amendmentBefore(row);
  const bindingRepair = spec.bindingRepair === true;
  if (!before || !TYPE_FIELDS.every(key => before[key] === patch.before?.[key]) ||
      !TYPE_FIELDS.every(key => textOf(patch.after?.[key]) && textOf(patch.after[key]) === patch.after[key]) ||
      TYPE_FIELDS.every(key => before[key] === patch.after[key]) !== bindingRepair)
    fail("requires an exact, nonempty change or an unchanged pair with a binding repair");
  // An existing template-only receipt asserts its attached PT/TPL together. Its separate
  // templateApproval cannot be superseded without a matching amendment contract.
  if (before.templateApproval !== undefined) fail("existing template-append approval needs a separate correction");
  const prior = replay ? { ...row, ...before } : row;
  if (replay && before.typeApproval === undefined) delete prior.typeApproval;
  if (typeAmendmentStateSha256(prior) !== spec.priorTypeStateSha256 ||
      !TYPE_FIELDS.every(key => typeFieldHoldsRegisteredValue(tables, key === "problemTypeKey" ? "problemType" : "template", before[key]) &&
        approvedType(row.fieldStatus?.[key === "problemTypeKey" ? "problemType" : "template"]))) fail("prior approved type state changed");
  if (tables.tpl.get(before.templateKey)?.parentProblemTypeKey !== before.problemTypeKey) fail("prior template parent mismatch");
  const canonical = validateCanonicalProjectionKeys(patch.after, {
    status: "ACTIVE", problemTypes: tables.pt, templates: tables.tpl, activePacks: tables.packs,
  });
  if (canonical.status !== "PASS") fail(canonical.errors.join(", "));
  const scope = { curriculum: textOf(row.curriculum) || textOf(row.curriculumKey) ||
      (bindingRepair ? textOf(before.typeApproval?.scope?.curriculum) : ""),
    standardCourse: textOf(row.standardCourse) || textOf(row.courseKey),
    standardUnitKey: row.standardUnitKey, subUnitKey: row.subUnitKey };
  if (!Object.values(scope).every(textOf) || !h.eq(scope, patch.scope)) fail("must keep the exact course/unit/sub-unit");
  for (const problemTypeKey of new Set([before.problemTypeKey, patch.after.problemTypeKey])) {
    if (!tables.bindings.has(JSON.stringify([scope.curriculum, scope.standardCourse, scope.standardUnitKey, scope.subUnitKey, problemTypeKey])))
      fail("requires an ACTIVE binding in the same exact scope");
  }
  const fp = textFingerprint(question);
  if (!fp || fp !== patch.textBindingFingerprint) fail("current text binding does not match");
  if (bindingRepair) {
    const approval = before.typeApproval, ref = spec.priorApprovalRef;
    const bound = refs => refs.some(entry => h.eq(entry, ref));
    if (!approval || !/^[a-f0-9]{64}$/.test(approval.textBindingFingerprint || "") || approval.textBindingFingerprint === fp ||
        approval.scope?.curriculum !== scope.curriculum || approval.scope?.standardCourse !== scope.standardCourse ||
        ["standardCourse", "standardUnitKey", "subUnitKey"].some(key => question[key] !== scope[key]) ||
        (question.curriculum && question.curriculum !== scope.curriculum) ||
        !/^archive\/data\/meta-foundation\/evidence\/reviewed-exam-meta\/v1\/[\w-]+\.json$/.test(ref.path || "") ||
        ref.path !== approval.receipt || !bound(req.approval.evidenceRefs) || !bound(patch.evidenceRefs))
      fail("binding repair requires changed text, exact source scope and the issued prior approval");
    const bytes = fs.readFileSync(h.safePath(root, ref.path));
    if (sha256(bytes) !== ref.sha256) fail("binding repair prior approval SHA mismatch");
    const receipt = JSON.parse(bytes.toString("utf8"));
    const matches = (receipt.typeRecords || []).filter(record => record.questionUid === uid);
    if (receipt.schemaVersion !== "archive-reviewed-exam-meta-registration-v2" || receipt.requestId !== approval.requestId ||
        receipt.sourceArchiveFile !== req.sourceArchiveFile || receipt.metadataRegistrationStatus !== "REGISTERED" ||
        receipt.fieldScope !== FIELD_SCOPE_TYPE_ONLY || receipt.approval?.type !== DIRECT_JUDGMENT ||
        matches.length !== 1 || digestValue(matches[0]) !== digestValue(typeSlice(prior)))
      fail("binding repair prior receipt does not cover the exact approved type");
  }
  const reviewers = checkAmendmentReviews({ root, req, patch, spec, scope, fp, reviewSchema: TYPE_AMENDMENT_REVIEW_SCHEMA, h, fail });
  const proof = { priorTypeStateSha256: spec.priorTypeStateSha256, priorValues: before,
    unchangedRowSha256: digestValue(withoutAmendmentValues(row)), reviewers,
    ...(bindingRepair ? { bindingRepair: spec.priorApprovalRef } : {}) };
  if (replay && (!h.eq(proof, typeApproval.amendment) ||
      !TYPE_FIELDS.every(key => patch.after[key] === row[key]))) fail("registered proof or protected row drift");
  return proof;
}

function checkAmendmentReviews({ root, req, patch, spec, scope, fp, reviewSchema, h, fail }) {
  const uid = patch.questionUid;
  const refs = [spec.authorReviewRef, spec.independentReviewRef];
  if (refs[0].path === refs[1].path || refs[0].sha256 === refs[1].sha256 || refs.some(ref =>
    !patch.evidenceRefs.some(entry => h.eq(entry, ref)) || !req.approval.evidenceRefs.some(entry => h.eq(entry, ref))))
    fail("reviews must have distinct SHA-bound evidence in the request and item");
  const reviewers = refs.map((ref, i) => {
    const bytes = fs.readFileSync(h.safePath(root, ref.path));
    if (sha256(bytes) !== ref.sha256) fail("review evidence changed");
    const doc = JSON.parse(bytes.toString("utf8"));
    const role = i === 0 ? "AUTHOR" : "INDEPENDENT";
    if (doc.schemaVersion !== reviewSchema || doc.role !== role ||
        doc.sourceArchiveFile !== req.sourceArchiveFile || !textOf(doc.reviewer) || !Array.isArray(doc.records))
      fail("review identity/scope mismatch");
    const rows = doc.records.filter(review => review.questionUid === uid || review.sourceOrdinal === patch.sourceOrdinal);
    const judgment = rows[0];
    if (rows.length !== 1 || judgment.questionUid !== uid || judgment.sourceOrdinal !== patch.sourceOrdinal ||
        judgment.textBindingFingerprint !== fp || !h.eq(judgment.before, patch.before) || !h.eq(judgment.after, patch.after) ||
        !h.eq(judgment.scope, scope) || textOf(judgment.rationale).length < 6 || PLACEHOLDER.test(textOf(judgment.rationale)))
      fail("reviews must agree on the current exact UID, source and field change");
    return { role, reviewer: doc.reviewer.trim(), ref };
  });
  if (compact(reviewers[0].reviewer).toLowerCase() === compact(reviewers[1].reviewer).toLowerCase())
    fail("reviewers must be distinct");
  return reviewers;
}

// An issued scope receipt contains the same exact inputs as the original
// witness check. Reuse that check when deriving a current display projection.
export function verifyIssuedScopeAmendmentReviews({ root, receipt, proof, safePath }) {
  if (!Array.isArray(proof.reviewers) || proof.reviewers.length !== 2 ||
      !Array.isArray(receipt.approval?.evidenceRefs) ||
      proof.reviewers.some(witness => !witness?.ref?.path || !/^[a-f0-9]{64}$/.test(witness.ref.sha256 || ""))) return false;
  const [authorReviewRef, independentReviewRef] = proof.reviewers.map(witness => witness.ref);
  const reviewSchema = receipt.fieldScope === FIELD_SCOPE_STANDARD_ONLY
    ? STANDARD_SCOPE_AMENDMENT_REVIEW_SCHEMA : SUBUNIT_AMENDMENT_REVIEW_SCHEMA;
  const eq = (a, b) => digestValue(a) === digestValue(b);
  const fail = message => { throw new Error(message); };
  try {
    const actual = checkAmendmentReviews({ root, req: receipt,
      patch: { ...proof, evidenceRefs: [authorReviewRef, independentReviewRef] },
      spec: { authorReviewRef, independentReviewRef }, scope: proof.scope,
      fp: proof.textBindingFingerprint, reviewSchema, h: { eq, safePath }, fail });
    return eq(actual, proof.reviewers);
  } catch {
    return false;
  }
}

function checkScopeAmendment({ root, req, patch, question, row, tables, blob, h, issued, aliases }) {
  const uid = patch.questionUid;
  const standardScope = isStandardScopeAmendmentRequest(req);
  const label = standardScope ? "standard scope amendment" : "sub-unit amendment";
  const fail = message => h.fail(label + " " + message + ": " + uid);
  const spec = patch.standardScopeAmendment ?? patch.subUnitAmendment;
  const sourceKeys = standardScope ? STANDARD_SCOPE_FIELDS : SUBUNIT_FIELDS;
  const keys = spec.rpmLabels ? [...sourceKeys, ...RPM_DISPLAY_FIELDS] : sourceKeys;
  const scope = {
    curriculum: standardScope ? patch.scope?.curriculum : textOf(row.curriculum) || textOf(row.curriculumKey),
    standardCourse: standardScope ? patch.after?.standardCourse : textOf(row.standardCourse) || textOf(row.courseKey),
    standardUnitKey: standardScope ? patch.after?.standardUnitKey : row.standardUnitKey,
  };
  if (blob !== req.expectedSourceBlobSha1 || !["2015", "2022"].includes(scope.curriculum) ||
      !Object.values(scope).every(textOf) || !h.eq(scope, patch.scope) ||
      question.standardCourse !== scope.standardCourse || question.standardUnitKey !== scope.standardUnitKey ||
      (!standardScope && question.standardUnit !== row.standardUnit)) fail("requires the current source and exact reviewed course/unit");
  if (!["before", "after"].every(side => patch[side] && Object.keys(patch[side]).length === keys.length &&
      keys.every(key => textOf(patch[side][key]) && textOf(patch[side][key]) === patch[side][key])) ||
      patch.before.subUnitKey === patch.after.subUnitKey ||
      !keys.every(key => row[key] === patch[issued ? "after" : "before"][key]) ||
      !sourceKeys.every(key => question[key] === patch.after[key]))
    fail("requires an exact replacement with the source-embedded scope");
  if (standardScope) {
    const before = patch.before, after = patch.after;
    const unit = tables.master.get(after.standardUnitKey);
    const courseRelation = aliases.relation(before.standardCourse, after.standardCourse);
    // A legacy row with explicit canonical curriculum/parent still needs the
    // reviewed parent registrar. This correction changes only the display tuple.
    if (row.curriculum || row.curriculumKey || row.courseKey || row.L1 || row.L2 ||
        !["same", "successor"].includes(courseRelation) ||
        unit?.keyType !== "standardUnitKey" || String(unit.status).toUpperCase() !== "ACTIVE" ||
        unit.labelKo !== after.standardUnit)
      fail("standard scope requires an unassigned canonical parent and an exact same-subject master unit");
  }
  const fp = textFingerprint(question);
  const pendingScope = standardScope && row.metadataStatus === "registration_pending_semantic_review" &&
    row.reviewStatus === "review_required" && !row.registrationUpdateState &&
    ["standardUnit", "subUnit"].every(field => row.fieldStatus?.[field] === "approved_source") &&
    row.typeApproval?.approvalType === DIRECT_JUDGMENT && row.typeApproval.textBindingFingerprint === fp;
  if ((!pendingScope && row.metadataStatus !== "approved_partial_with_explicit_holds") ||
      row.metadataApprovalType || row.typeApproval?.amendment || !TYPE_FIELDS.every(key => textOf(row[key])) ||
      !["standardUnit", "subUnit", "problemType", "template"].every(field => approvedType(row.fieldStatus?.[field])))
    fail("requires existing source field approval and an approved type pair");
  const prior = issued ? { ...row, ...patch.before } : row;
  if (subUnitAmendmentStateSha256(prior) !== spec.priorScopeStateSha256)
    fail("prior row or protected values changed");
  const subUnit = tables.master.get(patch.after.subUnitKey);
  if (subUnit?.keyType !== "subUnitKey" || String(subUnit.status).toUpperCase() !== "ACTIVE" ||
      subUnit.standardUnitKey !== scope.standardUnitKey || subUnit.labelKo !== patch.after.subUnit || (!standardScope && row.L2 !== patch.after.subUnit))
    fail("requires the active canonical sub-unit under the approved unit and matching L2");
  const canonical = validateCanonicalProjectionKeys({ problemTypeKey: row.problemTypeKey, templateKey: row.templateKey },
    { status: "ACTIVE", problemTypes: tables.pt, templates: tables.tpl, activePacks: tables.packs });
  if (canonical.status !== "PASS") fail(canonical.errors.join(", "));
  if (!tables.bindings.has(JSON.stringify([scope.curriculum, scope.standardCourse, scope.standardUnitKey,
    patch.after.subUnitKey, row.problemTypeKey]))) fail("requires an ACTIVE type binding in the exact replacement scope");
  if (spec.rpmLabels) checkRpmDisplayLabels({ root, spec, patch, row, scope, aliases, h, fail });
  if (!fp || fp !== patch.textBindingFingerprint) fail("current text binding does not match");
  const reviewSchema = standardScope ? STANDARD_SCOPE_AMENDMENT_REVIEW_SCHEMA : SUBUNIT_AMENDMENT_REVIEW_SCHEMA;
  const reviewers = checkAmendmentReviews({ root, req, patch, spec, scope, fp, reviewSchema, h, fail });
  const proof = { questionUid: uid, sourceOrdinal: patch.sourceOrdinal, before: patch.before, after: patch.after,
    scope, textBindingFingerprint: fp, priorScopeStateSha256: spec.priorScopeStateSha256,
    ...(spec.rpmLabels ? { rpmLabels: spec.rpmLabels } : {}), reviewers };
  if (issued && !h.eq(proof, issued)) fail("registered proof drift");
  return proof;
}

function checkRpmDisplayLabels({ root, spec, patch, row, scope, aliases, h, fail }) {
  const { crosswalkFile, sourceRecordId, targetRecordId } = spec.rpmLabels;
  if (Object.keys(spec.rpmLabels).length !== 3 ||
      !/^archive\/data\/meta-foundation\/crosswalks\/rpm-primary-v1\.0\/[a-z0-9-]+\.json$/.test(crosswalkFile || "") ||
      !sourceRecordId || !targetRecordId || sourceRecordId === targetRecordId ||
      row.rpmProjectionRevision !== "archive-registration-target-source-rpm-projection-v1" ||
      row.rpmSemanticStatus !== "FINAL" || row.rpmPrimaryPath)
    fail("RPM label correction requires an existing final display projection and two canonical record IDs");
  const records = JSON.parse(fs.readFileSync(h.safePath(root, crosswalkFile), "utf8")).records;
  const activeRecord = id => {
    const found = records.filter(record => record.id === id && record.mappingStatus === "DIRECT_ACTIVE" && record.bindingStatus === "ACTIVE");
    if (found.length !== 1) fail("RPM label correction requires two unambiguous active canonical records");
    return found[0];
  };
  const source = activeRecord(sourceRecordId), target = activeRecord(targetRecordId);
  const rpmPath = target.rpmPath;
  if (target.curriculum !== scope.curriculum || target.scope !== scope.standardCourse ||
      target.standardUnitKey !== scope.standardUnitKey || target.subUnitKey !== patch.after.subUnitKey ||
      source.problemTypeKey !== row.problemTypeKey || source.templateKey !== row.templateKey ||
      aliases.relation(source.scope, target.scope) !== "successor" || !h.eq(source.rpmPath, rpmPath) ||
      rpmPath.majorUnit !== row.rpmL1 || rpmPath.midUnit !== patch.after.rpmL2 ||
      rpmPath.l3 !== patch.after.rpmL3 || rpmPath.l4 !== patch.after.rpmL4)
    fail("RPM label correction must use the same exact active label path for the retained type and corrected course");
}

export const typeSlice = row => ({ questionUid: row.questionUid, sourceArchiveFile: row.sourceArchiveFile, sourceOrdinal: row.sourceOrdinal,
  problemTypeKey: row.problemTypeKey, templateKey: row.templateKey,
  fieldStatus: { problemType: row.fieldStatus?.problemType, template: row.fieldStatus?.template }, typeApproval: row.typeApproval,
  ...(row.templateApproval !== undefined ? { templateApproval: row.templateApproval } : {}) });

// Historical receipt comparison may follow an issued amendment back to its
// prior values. The current row alone cannot authorize that exception.
export function readPriorAmendedType(row, loadReceipt) {
  const approval = row?.typeApproval;
  const proof = approval?.amendment;
  if (approval?.approvalType !== DIRECT_JUDGMENT || approval.reviewPassCount !== 2 || !proof || !loadReceipt ||
      !/^[A-Za-z0-9][A-Za-z0-9_-]{0,100}$/.test(approval.requestId || "") ||
      approval.receipt !== `archive/data/meta-foundation/evidence/reviewed-exam-meta/v1/${approval.requestId}.json` ||
      proof.unchangedRowSha256 !== digestValue(withoutAmendmentValues(row))) return null;
  const receipt = loadReceipt(approval.receipt);
  if (receipt?.schemaVersion !== "archive-reviewed-exam-meta-registration-v2" ||
      receipt.requestId !== approval.requestId || receipt.sourceArchiveFile !== row.sourceArchiveFile ||
      receipt.metadataRegistrationStatus !== "REGISTERED" || receipt.fieldScope !== FIELD_SCOPE_TYPE_ONLY ||
      receipt.newMetadataApprovals !== 0 || !isTypeAmendmentRequest(receipt) || receipt.approval.reviewPassCount !== 2) return null;
  const matches = (receipt.typeRecords || []).filter(record => record.questionUid === row.questionUid);
  if (matches.length !== 1 || digestValue(matches[0]) !== digestValue(typeSlice(row))) return null;
  const prior = { ...withoutAmendmentValues(row), ...proof.priorValues };
  return typeAmendmentStateSha256(prior) === proof.priorTypeStateSha256 ? prior : null;
}

// A later FINAL_QA can keep the issued type amendment while replacing the
// row and its field approval status. Verify both issued versions and replay
// the old request against its original row, including all protected fields.
function readAmendmentBeforeFinalQa(root, row, recorded, loadReceipt) {
  const amendment = recorded.typeApproval;
  const currentId = /:exam-final_qa-v2:([\w-]+)$/.exec(row?.metadataRevision || "")?.[1];
  if (!currentId || !amendment?.amendment || row.metadataApprovalType !== "FINAL_QA" ||
      digestValue(row.typeApproval) !== digestValue(amendment) ||
      row.problemTypeKey !== recorded.problemTypeKey || row.templateKey !== recorded.templateKey) return null;
  const receipt = loadReceipt(`archive/data/meta-foundation/evidence/reviewed-exam-meta/v1/${currentId}.json`);
  const accepted = receipt?.appliedRecords?.filter(item => item.questionUid === row.questionUid) || [];
  if (receipt?.schemaVersion !== "archive-reviewed-exam-meta-registration-v2" ||
      receipt.metadataRegistrationStatus !== "REGISTERED" || receipt.requestId !== currentId ||
      receipt.sourceArchiveFile !== row.sourceArchiveFile || receipt.approval?.type !== "FINAL_QA" ||
      receipt.approval.metadataReviewed !== true || !receipt.approval.targetedSourceCorrection ||
      accepted.length !== 1 || digestValue(accepted[0]) !== digestValue(row)) return null;
  const amendmentPath = amendment.receipt;
  if (!/^archive\/data\/meta-foundation\/evidence\/reviewed-exam-meta\/v1\/[\w-]+\.json$/.test(amendmentPath)) return null;
  const git = args => execFileSync("git", args, { cwd: root, encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] });
  try {
    const commit = git(["log", "-1", "--diff-filter=A", "--format=%H", "--", amendmentPath]).trim();
    if (!/^[a-f0-9]{40}$/.test(commit) ||
        digestValue(JSON.parse(git(["show", `${commit}:${amendmentPath}`]))) !== digestValue(loadReceipt(amendmentPath))) return null;
    const history = JSON.parse(git(["show", `${commit}:${SHARD_DIR}/${shardKey(row.sourceArchiveFile)}`]));
    const matches = history.filter(item => item.questionUid === row.questionUid);
    if (matches.length !== 1 || digestValue(typeSlice(matches[0])) !== digestValue(recorded) ||
        digestValue(withoutAmendmentValues(matches[0])) !== amendment.amendment.unchangedRowSha256) return null;
    return matches[0];
  } catch {
    return null;
  }
}

// An appended template has a separate approval. Only its issued receipt can
// explain a missing template in an older direct-judgment receipt.
function readPriorTemplateAppend(row, recorded, loadReceipt) {
  const approval = row.templateApproval;
  const prior = approval?.priorTemplate;
  if (recorded.templateApproval !== undefined || approval?.schemaVersion !== TEMPLATE_APPROVAL_SCHEMA ||
      approval.approvalType !== DIRECT_JUDGMENT || approval.reviewPassCount !== 1 || !prior ||
      !/^[A-Za-z0-9][A-Za-z0-9_-]{0,100}$/.test(approval.requestId || "") ||
      approval.receipt !== "archive/data/meta-foundation/evidence/reviewed-exam-meta/v1/" + approval.requestId + ".json" ||
      ![TYPE_FIELD_STATUS, TEMPLATE_DRAFT_STATUS].includes(approval.grade) ||
      approval.grade !== row.fieldStatus?.template || !textOf(row.templateKey) ||
      !empty(prior.templateKey) || (recorded.templateKey ?? null) !== prior.templateKey ||
      (recorded.fieldStatus?.template ?? null) !== prior.templateStatus) return null;
  const receipt = loadReceipt(approval.receipt);
  if (receipt?.schemaVersion !== "archive-reviewed-exam-meta-registration-v2" ||
      receipt.requestId !== approval.requestId || receipt.sourceArchiveFile !== row.sourceArchiveFile ||
      receipt.metadataRegistrationStatus !== "REGISTERED" || receipt.fieldScope !== FIELD_SCOPE_TYPE_ONLY ||
      receipt.newMetadataApprovals !== 0 || !isDirectJudgmentRequest(receipt) || isScopedAmendmentRequest(receipt) ||
      receipt.approval.metadataReviewed !== true || receipt.approval.reviewPassCount !== 1 ||
      !Array.isArray(receipt.typeRecords)) return null;
  const matches = receipt.typeRecords.filter(record => record.questionUid === row.questionUid);
  if (matches.length !== 1 || digestValue(matches[0]) !== digestValue(typeSlice(row))) return null;
  const { templateApproval, ...rest } = row;
  return { ...rest, templateKey: recorded.templateKey,
    fieldStatus: { ...row.fieldStatus, template: recorded.fieldStatus?.template } };
}

export function registerTypeJudgment(ctx) {
  const { root, req, write, verifyProjection, metadata, expectedMetadataSha, rows, ids, bank, bytes, blob,
    receiptPath, requestSha256, previous, scopeFields, h } = ctx;
  // batch (register-type-batch.mjs) only for a request without registryChanges: it shares the registry tables between requests and
  // leaves question_metadata.json for the batch to write once (the text is the same one writer, questionMetadataText).
  const batch = ctx.batch || null;
  const { fail: failWith, eq, safePath, json, digest } = h;
  const aliases = loadCourseAliases(root);
  assertRequestShape(req, h);
  const scopeAmendment = isScopeAmendmentRequest(req);
  const standardScope = isStandardScopeAmendmentRequest(req);
  const amendment = isScopedAmendmentRequest(req);
  const registryChanges = req.registryChanges || [];
  checkRegistryChanges(registryChanges, h);
  const source = req.sourceArchiveFile;
  const patches = new Map(req.items.map(item => [item.questionUid, item]));
  const scopeCountField = standardScope ? "standardScopeAmendments" : "subUnitAmendments";
  const scopeRecordsField = standardScope ? "standardScopeRecords" : "subUnitRecords";
  const amendmentCounts = scopeAmendment ? { [scopeCountField]: 1 } : {};
  const consumerFields = { ...(scopeAmendment ? amendmentCounts : { directTypeJudgment: req.items.length }), newMetadataApprovals: 0 };

  if (previous) {
    if (previous.schemaVersion !== "archive-reviewed-exam-meta-registration-v2" || previous.fieldScope !== req.fieldScope ||
        previous.approval?.type !== DIRECT_JUDGMENT || previous.approval.typeAmendment !== req.approval.typeAmendment ||
        previous.approval.subUnitAmendment !== req.approval.subUnitAmendment ||
        previous.approval.standardScopeAmendment !== req.approval.standardScopeAmendment || previous.metadataRegistrationStatus !== "REGISTERED" ||
        previous.sourceArchiveFile !== source ||
        previous.scope !== req.scope || previous.expectedQuestionCount !== req.expectedQuestionCount ||
        previous.partialUidCount !== patches.size || previous.totalQuestions !== patches.size ||
        !Array.isArray(previous.typeRecords) || previous.typeRecords.length !== (scopeAmendment ? 0 : patches.size) ||
        previous.appliedRecords?.length || previous.runtimeRecords?.length || previous.appliedIdentityRecords?.length)
      failWith("direct judgment receipt scope/binding drift");
    const tables = h.lookup(h.registryPlan(root, [], h.evidenceRefs));
    if (scopeAmendment) {
      const patch = req.items[0], current = rows[patch.sourceOrdinal - 1], question = bank[patch.sourceOrdinal - 1];
      const id = ids.get(patch.questionUid);
      if (previous[scopeRecordsField]?.length !== 1 || !previous[scopeRecordsField][0] || previous[scopeCountField] !== 1 ||
          previous.newMetadataApprovals !== 0 || previous.sourceBlobSha1 !== blob || current?.questionUid !== patch.questionUid ||
          current.sourceOrdinal !== patch.sourceOrdinal || id?.sourceArchiveFile !== source || id.sourceOrdinal !== patch.sourceOrdinal ||
          !h.sourceUidMatches(question, current, id, patch.sourceOrdinal)) failWith("sub-unit amendment receipt scope/binding drift");
      checkScopeAmendment({ root, req, patch, question, row: current, tables, blob, h, aliases, issued: previous[scopeRecordsField][0] });
    }
    const loadReceipt = ref => {
      const full = safePath(root, ref);
      return fs.existsSync(full) ? JSON.parse(fs.readFileSync(full, "utf8")) : null;
    };
    const templateAppendSuccessors = [];
    for (const record of previous.typeRecords) {
      const patch = patches.get(record.questionUid);
      const current = rows.find(row => row.questionUid === record.questionUid);
      let effective = current;
      if (amendment && current && digestValue(typeSlice(current)) !== digestValue(record)) {
        effective = readAmendmentBeforeFinalQa(root, current, record, loadReceipt) || current;
      }
      if (current?.templateApproval && record.templateApproval === undefined) {
        effective = readPriorTemplateAppend(current, record, loadReceipt);
        if (effective && verifyProjection) templateAppendSuccessors.push({ questionUid: record.questionUid, requestId: current.templateApproval.requestId });
      }
      const visited = new Set();
      while (effective && digestValue(typeSlice(effective)) !== digestValue(record) && !visited.has(effective.typeApproval?.requestId)) {
        visited.add(effective.typeApproval?.requestId);
        effective = readPriorAmendedType(effective, loadReceipt);
      }
      if (!patch || !effective || digestValue(typeSlice(effective)) !== digestValue(record)) failWith(`registered type metadata drift: ${record.questionUid}`);
      if (patch.templateOnly) checkTemplateAppendReplay({
        req, previous, patch, record, current, question: bank[patch.sourceOrdinal - 1], id: ids.get(patch.questionUid), h, aliases,
      });
      checkTypeKeys(tables, { problemTypeKey: record.problemTypeKey, templateKey: textOf(record.templateKey), scope: (record.templateApproval || record.typeApproval).scope }, h, aliases);
      if (amendment) checkAmendment({ root, req, patch, question: bank[patch.sourceOrdinal - 1], row: effective, tables, h, replay: true });
    }
    return { status: "PASS", requestId: req.requestId, totalQuestions: patches.size, ...scopeFields, fieldScope: req.fieldScope, replay: true,
      plannedPaths: [], typeApprovals: previous.typeRecords.length, ...amendmentCounts, newMetadataApprovals: 0,
      consumerSearchStatus: verifyProjection ? (scopeAmendment ? (standardScope ? "STANDARD_SCOPE_RECEIPT_VERIFIED" : "SUBUNIT_RECEIPT_VERIFIED") : "TYPE_FIELDS_VERIFIED") : "NOT_RUN", browserStatus: "NOT_RUN",
      ...(templateAppendSuccessors.length ? { templateAppendSuccessors } : {}),
      ...(verifyProjection ? { consumerLanes: consumerFields } : {}) };
  }
  if (verifyProjection) failWith("registration receipt required before --verify-projection");
  // Checked at first registration only: a later edit of the decision document must not invalidate an issued receipt's replay.
  checkDecisionDocument(root, req.approval.decisionRef, h);

  if (batch && registryChanges.length) failWith("a batched direct judgment cannot carry registryChanges");
  const currentPlan = !batch && (amendment || !registryChanges.length) ? h.registryPlan(root, [], h.evidenceRefs) : null;
  if (amendment && registryChanges.length) {
    const change = registryChanges[0], match = change.match;
    const item = req.items[0], after = change.after;
    const current = h.lookup(currentPlan);
    const key = standardScope ? rows[item.sourceOrdinal - 1]?.problemTypeKey : item.after?.problemTypeKey;
    const pt = current.pt.get(key);
    const owner = current.packs.get(pt?.ownerPack);
    const expected = { ...item.scope, ...(standardScope ? { subUnitKey: item.after?.subUnitKey } : {}), problemTypeKey: pt?.problemTypeKey };
    if (registryChanges.length !== 1 || req.items.length !== 1 || !owner ||
        change.path !== owner.base + "/bindings.json" || change.collection !== "bindings" ||
        !eq(match, expected) || !Object.entries(expected).every(([key, value]) => after?.[key] === value) ||
        after.ownerPack !== pt.ownerPack ||
        !eq(after.supportingQuestionUids, [item.questionUid]) || after.supportingItemCount !== 1 ||
        Object.keys(after || {}).length !== Object.keys(expected).length + 5 ||
        !after.subUnitKey || current.master.get(after.subUnitKey)?.labelKo !== after.subUnitLabelKo)
      failWith("amendment permits one reviewed ACTIVE binding for its exact existing type");
  }
  const plan = registryChanges.length ? h.registryPlan(root, registryChanges, h.evidenceRefs) : null;
  const tables = batch ? batch.tables(() => h.lookup(h.registryPlan(root, [], h.evidenceRefs))) : h.lookup(plan || currentPlan);
  const typeRecords = [], scopeRecords = [], bindingCounts = { exact: 0, content: 0, stale: 0 };
  for (const patch of req.items.slice().sort((a, b) => a.sourceOrdinal - b.sourceOrdinal)) {
    const uid = patch.questionUid, i = patch.sourceOrdinal - 1;
    const current = rows[i], id = ids.get(uid), q = JSON.parse(JSON.stringify(bank[i]));
    if (current?.questionUid !== uid || current.sourceOrdinal !== patch.sourceOrdinal || id?.sourceArchiveFile !== source || id.sourceOrdinal !== patch.sourceOrdinal)
      failWith(`UID/source ordinal mismatch #${patch.sourceOrdinal}`);
    if (!h.sourceUidMatches(q, current, id, i + 1)) failWith(`source UID mismatch #${patch.sourceOrdinal}`);
    h.evidenceRefs(patch.evidenceRefs);
    // The decisive-step sentence is the evidence the decision requires: no sentence, no registration.
    const rationale = textOf(patch.rationale);
    if (rationale.length < 6 || PLACEHOLDER.test(rationale)) failWith(`rationale (decisive solution step) required: ${uid}`);
    if (scopeAmendment) {
      scopeRecords.push(checkScopeAmendment({ root, req, patch, question: q, row: current, tables, blob, h, aliases }));
      Object.assign(current, patch.after);
      continue;
    }
    const judge = textOf(patch.judge) || req.approval.judge;
    if (!patch.before || !patch.after || Array.isArray(patch.before) || Array.isArray(patch.after)) failWith(`before/after required: ${uid}`);
    for (const side of ["before", "after"]) for (const key of Object.keys(patch[side])) if (!TYPE_FIELDS.includes(key))
      failWith(`direct judgment writes type fields only: ${uid}.${side}.${key}`);
    for (const key of TYPE_FIELDS) if (!Object.hasOwn(patch.before, key)) failWith(`before required: ${uid}.${key}`);
    const problemTypeKey = textOf(patch.after.problemTypeKey), templateKey = textOf(patch.after.templateKey);
    if (!problemTypeKey) failWith(`after.problemTypeKey required: ${uid}`);
    for (const key of TYPE_FIELDS) {
      const was = empty(current[key]) ? "" : current[key], claimed = empty(patch.before[key]) ? "" : patch.before[key];
      if (was !== claimed) failWith(`before mismatch: ${uid}.${key}`);
    }
    const templateOnly = patch.templateOnly === true;
    if (templateOnly) {
      // TPL append: only a row whose PT is already approved, equals the judged PT and whose template is empty. Nothing else is read or written.
      if (!typeFieldHoldsRegisteredValue(tables, "problemType", current.problemTypeKey) || !/^approved/i.test(String(current.fieldStatus?.problemType ?? "")))
        failWith(`template append needs an approved PT: ${uid}`);
      if (problemTypeKey !== current.problemTypeKey) failWith(`template append PT differs from the approved PT: ${uid}`);
      if (!empty(current.templateKey)) failWith(`template already present (never overwritten): ${uid}=${current.templateKey}`);
      if (!templateKey) failWith(`template append needs after.templateKey: ${uid}`);
    }
    // A type that is already approved is final for this lane; an unapproved (draft/pending) value is replaced.
    // A field with no value has nothing to protect: its status is only a tag, so an empty field is filled whatever the tag says.
    if (!templateOnly && !amendment) for (const field of ["problemType", "template"]) {
      if (!typeFieldHoldsRegisteredValue(tables, field, current[`${field}Key`])) continue;
      const status = String(current.fieldStatus?.[field] ?? "");
      if (/^approved/i.test(status)) failWith(`type already approved: ${uid}.${field}=${status}`);
      if (!OVERWRITABLE_STATUS.has(status)) failWith(`type field status is not overwritable: ${uid}.${field}=${status}`);
    }
    // A row-level taxonomy HOLD is not a reason to refuse (2026-11-20, "값이 있으면 보인다"): the catalog shows a judged type on a held row too;
    // the hold stays on the row's other fields (L4, difficulty, source issue) and this lane never touches them.
    // A receipt on the row's OTHER fields stays replayable: receiptRecordMatchesRow (reviewed-exam-registration-v2.mjs) leaves the type fields
    // out of that comparison when the receipt recorded no type. A row whose type is already approved was refused above.
    const scope = patch.scope;
    const { rowCurriculum, rowCourse, courseRelation } = checkTypeCourse(current, scope, problemTypeKey, h, aliases);
    checkTypeKeys(tables, { problemTypeKey, templateKey, scope }, h, aliases);
    // Source binding: the judgment was made on the current question text; the row's own fingerprints are tagged, not rewritten.
    const fp = h.sourceFingerprints(q), judgedText = textFingerprint(q);
    if (!judgedText || patch.textBindingFingerprint !== judgedText) failWith(`stem or choices differ from the judged text (textBindingFingerprint): ${uid}`);
    const rowBinding = current.contentFingerprint !== fp.contentFingerprint ? "stale" : current.sourceFingerprint === fp.sourceFingerprint ? "exact" : "content";
    bindingCounts[rowBinding]++;
    const embedded = { problemTypeKey: q.problemTypeKey ?? null, templateKey: q.templateKey ?? null };
    const hasEmbedded = !empty(q.problemTypeKey) || !empty(q.templateKey);
    // 시험지 JS에 적힌 유형이 판정과 다른 것은 거절 사유가 아니다(2026-11-20): 등록된 판정이 우선이고 적힌 값은 아래 typeApproval.examEmbeddedType에 기록으로 남는다.
    // 카탈로그도 유형 필드의 불일치를 충돌로 세지 않는다(build-archive2-catalog.mjs).
    const typeApproval = { schemaVersion: TYPE_APPROVAL_SCHEMA, approvalType: DIRECT_JUDGMENT, reviewPassCount: req.approval.reviewPassCount, requestId: req.requestId, judge, rationale,
      // curriculumSource: "row" = the row itself names the curriculum (cross-checked); "request" = only the judgment names it.
      scope: { curriculum: scope.curriculum, standardCourse: scope.standardCourse, curriculumSource: rowCurriculum ? "row" : "request",
        ...(["alias", "successor", "reach"].includes(courseRelation) ? { rowCourse, courseRelation } : {}) },
      judgedSourceFingerprint: fp.sourceFingerprint, judgedContentFingerprint: fp.contentFingerprint, rowBinding,
      // 판정이 본 발문·보기의 지문(text-v1). 이후 해설·정답·그림이 바뀌어도 발문·보기가 같으면 이 판정이 유효하다는 근거다
      // (docs/agents/metadata.md "메타 결속 지문 범위"). 발문이 비어 지문을 만들 수 없는 문항은 필드를 쓰지 않는다.
      textBindingFingerprint: judgedText,
      resultSource: req.approval.resultSource, decisionRef: req.approval.decisionRef, receipt: receiptPath,
      ...(hasEmbedded ? { examEmbeddedType: { ...embedded, matchesRegistered: embedded.problemTypeKey === problemTypeKey && (empty(embedded.templateKey) || embedded.templateKey === templateKey) } } : {}),
      priorType: { problemTypeKey: current.problemTypeKey ?? null, templateKey: current.templateKey ?? null,
        problemTypeStatus: current.fieldStatus?.problemType ?? null, templateStatus: current.fieldStatus?.template ?? null } };
    if (amendment) {
      typeApproval.amendment = checkAmendment({ root, req, patch, question: q, row: current, tables, h });
      Object.assign(current, { problemTypeKey, templateKey, typeApproval });
      typeRecords.push(typeSlice(current));
      continue;
    }
    if (templateOnly) {
      const grade = patch.templateGrade || TYPE_FIELD_STATUS;
      const templateApproval = { schemaVersion: TEMPLATE_APPROVAL_SCHEMA, approvalType: DIRECT_JUDGMENT, reviewPassCount: 1, requestId: req.requestId, judge, rationale,
        grade, scope: { curriculum: scope.curriculum, standardCourse: scope.standardCourse, curriculumSource: rowCurriculum ? "row" : "request",
          ...(["alias", "successor", "reach"].includes(courseRelation) ? { rowCourse, courseRelation } : {}) },
        judgedSourceFingerprint: fp.sourceFingerprint, judgedContentFingerprint: fp.contentFingerprint, rowBinding, textBindingFingerprint: judgedText,
        resultSource: req.approval.resultSource, decisionRef: req.approval.decisionRef, receipt: receiptPath,
        priorTemplate: { templateKey: current.templateKey ?? null, templateStatus: current.fieldStatus?.template ?? null } };
      Object.assign(current, { templateKey, fieldStatus: { ...(current.fieldStatus || {}), template: grade }, templateApproval });
      typeRecords.push(typeSlice(current));
      continue;
    }
    const final = { ...current, problemTypeKey, templateKey: templateKey || (empty(current.templateKey) ? current.templateKey : ""),
      fieldStatus: { ...(current.fieldStatus || {}), problemType: TYPE_FIELD_STATUS, ...(templateKey ? { template: TYPE_FIELD_STATUS } : {}) },
      typeApproval };
    Object.assign(current, final);
    typeRecords.push(typeSlice(current));
  }

  if (!amendment) {
    metadata.counts = { ...(metadata.counts || {}) };
    if (Object.hasOwn(metadata.counts, "explicitProblemTypeHolds")) metadata.counts.explicitProblemTypeHolds = metadata.records.filter(r => r.fieldStatus?.problemType === "manual_review_pending").length;
    if (Object.hasOwn(metadata.counts, "explicitTemplateHolds")) metadata.counts.explicitTemplateHolds = metadata.records.filter(r => r.fieldStatus?.template === "manual_review_pending").length;
  }
  const output = new Map(plan ? plan.output : []);
  if (plan) {
    // A pack whose canonical version moved must keep its runtime file on the same version (consumers compare them).
    const runtimeRoot = "archive/data/meta-foundation/runtime";
    for (const pack of plan.canonical.packs) {
      const before = plan.original.get(`${pack.base}/pack.json`);
      if (!before || before.packVersion === pack.meta.packVersion) continue;
      for (const name of fs.readdirSync(safePath(root, runtimeRoot)).filter(n => n.endsWith(".json") && n !== "runtime-bridge-receipt.json")) {
        const data = JSON.parse(fs.readFileSync(safePath(root, `${runtimeRoot}/${name}`), "utf8"));
        if (data.packId !== pack.meta.packId) continue;
        data.packVersion = pack.meta.packVersion;
        data.runtimeVersion = `${pack.meta.packId}@${pack.meta.packVersion}/reviewed-exam-v2`;
        refreshRuntime(data);
        output.set(`${runtimeRoot}/${name}`, json(data));
      }
    }
  }
  // A first registration always edits rows (typeApproval carries this requestId), so the metadata file always changes; a batch builds
  // and writes its text once at the end instead of once per request.
  if (!batch) output.set(META_FILE, questionMetadataText(metadata));
  if (amendment && hasShards(root)) {
    // The amendment changes rows of one exam and leaves the file header intact.
    // Put its canonical shard in the same backup/rollback set as the receipt.
    const name = shardKey(source);
    output.set(`${SHARD_DIR}/${name}`, splitDocument({ records: rows }).shards.get(name));
  }
  const outputDigests = [...output].filter(([file, text]) => file !== META_FILE &&
    (!fs.existsSync(safePath(root, file)) || fs.readFileSync(safePath(root, file), "utf8").replaceAll("\r\n", "\n") !== text))
    .map(([file, text]) => ({ path: file, sha256: digest(text) }));
  const totalQuestions = typeRecords.length + scopeRecords.length;
  const receipt = { schemaVersion: "archive-reviewed-exam-meta-registration-v2", requestId: req.requestId, requestSha256, examUid: req.examUid,
    sourceArchiveFile: source, sourceBlobSha1: blob, sourceRawSha256: digest(bytes), approval: req.approval, fieldScope: req.fieldScope,
    metadataRegistrationStatus: "REGISTERED", examFinalQaStatus: "NOT_EVALUATED_BY_REGISTRAR", consumerSearchStatus: "NOT_RUN",
    totalQuestions, registryChanges, typeApprovals: typeRecords.length, ...amendmentCounts, newMetadataApprovals: 0, rowBindingCounts: bindingCounts,
    ...(scopeAmendment ? { [scopeRecordsField]: scopeRecords } : {}),
    appliedRecords: [], appliedIdentityRecords: [], fingerprintRepairs: [], runtimeRecords: [], typeRecords, outputDigests, ...scopeFields };
  output.set(receiptPath, json(receipt));
  const changed = [...output].filter(([file, text]) => !fs.existsSync(safePath(root, file)) || fs.readFileSync(safePath(root, file), "utf8").replaceAll("\r\n", "\n") !== text);
  if (changed.some(([file]) => file.startsWith("archive/exams/"))) failWith("registration must not write exam source bytes");
  if (!eq(fs.readFileSync(safePath(root, `archive/exams/${source}`)), bytes)) failWith("exam source bytes changed during registration");
  if (write) {
    // A batch leaves question_metadata.json and its shards to flush(), which checks and writes both once.
    if (!batch) assertMetadataAssembledCurrent(root);
    if (amendment && sha256(fs.readFileSync(safePath(root, META_FILE))) !== expectedMetadataSha)
      failWith("scoped amendment metadata changed during registration");
    const backup = new Map();
    try {
      for (const [file, text] of changed) {
        const full = safePath(root, file);
        backup.set(full, fs.existsSync(full) ? fs.readFileSync(full) : null);
        fs.mkdirSync(path.dirname(full), { recursive: true }); fs.writeFileSync(full, text, "utf8");
      }
      if (!batch && !amendment) syncMetadataShards(root);
    } catch (error) {
      for (const [full, original] of backup) { if (original === null) fs.rmSync(full, { force: true }); else fs.writeFileSync(full, original); }
      throw error;
    }
    if (batch) batch.markMetadataChanged();
  }
  return { status: "PASS", write, requestId: req.requestId, approvalType: DIRECT_JUDGMENT, totalQuestions, ...scopeFields,
    fieldScope: req.fieldScope, registryChangeCount: registryChanges.length, typeApprovals: typeRecords.length, ...amendmentCounts, newMetadataApprovals: 0,
    rowBindingCounts: bindingCounts, runtimeMaterialized: 0, fingerprintRepairCount: 0, consumerSearchStatus: "NOT_RUN", replay: false,
    plannedPaths: [...(batch ? [META_FILE] : []), ...changed.map(([file]) => file)] };
}
