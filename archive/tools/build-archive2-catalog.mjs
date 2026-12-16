import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import crypto from "node:crypto";
import { fileURLToPath } from "node:url";
import { pendingSearchResolver } from "./pending-search-types.mjs";
import { pendingRpmResolver, mergedM1RpmResolver } from "./pending-rpm-hints.mjs";
import core from "../archive2-core.js";
import unifiedUnits from "../archive2-unified-units.js";
import { materializePackageShards } from "./materialize-archive-package-shards.mjs";
import catalogEvidence from "./archive2-catalog-evidence.cjs";
import { isDeepStrictEqual } from "node:util";
import { loadRegisteredLeaves, prepareRegisteredLeaves, validLeafSource } from "./archive2-registration-source-leaves.mjs";
import problemBankMeta from "../problem-bank-meta.js";
import examSourceReader from "../exam-source-reader.js";
import { approvedTextRevision, classifyMetaBinding, loadRebinds, rebindHolds, textFingerprint } from "./meta-foundation/text-binding-lib.mjs";
import { typeAmendmentDisplayRequestId } from "./meta-foundation/type-amendment-display.mjs";
import { movedAnchorOwners, isShiftedJudgment } from "./meta-foundation/shifted-judgment-lib.mjs";
import { createUnitHinter } from "./unit-hint-lib.mjs";
import { isMetadataConflict } from "./metadata-conflict-field.mjs";
import { SOURCE_QUALITY_HOLD_FIELDS, loadSourceQualityHolds, applySourceQualityHold } from "./source-quality-holds.mjs";
import { applyAssignment, loadToc as loadMiddleToc, readAssignments as readMiddleParentAssignments } from "./middle-parent-assignments-lib.mjs";
import {
  addReviewedCourseOption, currentReviewedMiddleFilterScope, loadScopeAmendmentDisplay, reviewedMiddleFirstFinalScopes,
} from "./meta-foundation/scope-amendment-display.mjs";
import {
  buildMixedSourceShard,
  buildMixedUidBucket,
  mixedIndexSchemaVersion,
  readMixedEmitSchema,
} from "./mixed-verification-codec.mjs";

const root = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  "../..",
);
const processStarted = performance.now();
const normalizedText = (source) => source.replace(/^\uFEFF/, "").replace(/\r\n/g, "\n");
const read = (file) => normalizedText(fs.readFileSync(path.join(root, file), "utf8"));
const hash = (value) => crypto.createHash("sha256").update(value).digest("hex");
const packageOnly = process.argv.includes("--package-only");
const refreshingCanonicalProjection = process.argv.includes("--refresh-canonical-projection");
const sourceScopeFile = process.env.ARCHIVE_REGISTRATION_SOURCE_SCOPE;
const leafOnly = process.argv.includes("--prepare-source-leaves");
const leafRoot = process.env.ARCHIVE_REGISTRATION_ACTIVE_LEAVES;
if (leafRoot && (!path.isAbsolute(leafRoot) || sourceScopeFile || leafOnly) || leafOnly && !sourceScopeFile)
  throw new Error("CATALOG_REGISTERED_LEAF_MODE_INVALID");
const activeLeaves = leafRoot ? loadRegisteredLeaves(leafRoot) : null;
const sourceScope = activeLeaves
  ? { baselineDir: leafRoot, sources: [...activeLeaves.values()].map(leaf => ({
      sourceFile: leaf.sourceFile, afterSha256: leaf.sourceRawSha256,
    })) }
  : sourceScopeFile ? JSON.parse(fs.readFileSync(sourceScopeFile, "utf8")) : null;
const selectedSources = new Map((sourceScope?.sources || []).map(source => [source.sourceFile, source]));
if (sourceScope && (packageOnly || refreshingCanonicalProjection || !path.isAbsolute(sourceScope.baselineDir)
  || !selectedSources.size || selectedSources.size !== sourceScope.sources.length
  || [...selectedSources.keys()].some(file => !validLeafSource(file))))
  throw new Error("CATALOG_SOURCE_SCOPE_INVALID");
if (packageOnly && (refreshingCanonicalProjection || process.argv.includes("--check")))
  throw new Error("--package-only cannot be combined with --check or --refresh-canonical-projection");
if (refreshingCanonicalProjection && process.argv.includes("--check"))
  throw new Error("--refresh-canonical-projection is a write path and cannot be combined with --check");
const metadataText = read("archive/data/question_metadata.json");
const metadata = JSON.parse(metadataText);
const identityText = read("archive/data/question_identity_map.json");
const identity = JSON.parse(identityText);
const sourceQualityHolds = loadSourceQualityHolds({ root, identity });
// 문항별 중단원 지정표(정본)에서 카탈로그 필드 reviewedMiddleParentKey를 파생한다. 본문 지문(assignmentFingerprint)이
// 판정 당시와 같은 문항에만 싣고, 달라진 문항은 싣지 않는다(예전 규칙으로 떨어진다).
const middleParentAssignments = readMiddleParentAssignments(root);
const middleToc = loadMiddleToc();
const reviewedMiddleStats = { assigned: middleParentAssignments ? middleParentAssignments.byUid.size : 0, applied: 0, stale: 0 };
const basicScopeLinks = JSON.parse(read("archive/data/basic-scope-parent-links.json"));
const projectionPolicy = JSON.parse(read("archive/data/archive2-canonical-projection-policy.json"));
const foundationTaxonomy = JSON.parse(read("archive/data/meta-foundation/compiled/taxonomy_registry.json"));
const foundationConcepts = JSON.parse(read("archive/data/meta-foundation/compiled/concept_registry.json"));
const foundationConditions = JSON.parse(read("archive/data/meta-foundation/compiled/condition_registry.json"));
const foundationBindings = JSON.parse(read("archive/data/meta-foundation/compiled/curriculum_bindings.json"));
const coreMetaFilterAuthorityPath = "data/master_tables/js_archive_tag_master.json";
const coreMetaFilterAuthorityBytes = fs.readFileSync(path.join(root, "archive", coreMetaFilterAuthorityPath));
const coreMetaFilterAuthoritySha256 = hash(coreMetaFilterAuthorityBytes);
const coreMetaTagMaster = JSON.parse(coreMetaFilterAuthorityBytes.toString("utf8"));
const activeTagOptions = (keyType, keyField, labelField, extraFields = []) => {
  const byKey = new Map();
  for (const row of coreMetaTagMaster) {
    if (row.status !== "active" || row.keyType !== keyType) continue;
    const key = String(row.key || "").trim();
    const label = String(row[labelField] || row.labelKo || "").trim();
    if (!key || !label) continue;
    const option = {
      [keyField]: key,
      label,
      displayLabel: `${label} · ${key}`,
      ...Object.fromEntries(extraFields.map((field) => [field, row[field] || ""])),
    };
    const previous = byKey.get(key);
    if (previous && JSON.stringify(previous) !== JSON.stringify(option))
      throw new Error(`Archive2 active tag-master filter option conflicts: ${key}`);
    byKey.set(key, option);
  }
  return [...byKey.values()].sort((a, b) => a[keyField].localeCompare(b[keyField]));
};
const allowedGradeCourses = new Set((projectionPolicy.gradeCourseAllowlist || []).map(row =>
  [row.grade, row.curriculumKey, row.courseKey].join("\u0000"),
));
const standardUnitCourseKeys = new Map();
for (const row of basicScopeLinks.records || []) {
  if (!allowedGradeCourses.has([row.grade, row.curriculumKey, row.courseKey].join("\u0000"))) continue;
  if (!row.standardUnitKey || !row.courseKey) continue;
  if (!standardUnitCourseKeys.has(row.standardUnitKey)) standardUnitCourseKeys.set(row.standardUnitKey, new Set());
  standardUnitCourseKeys.get(row.standardUnitKey).add(row.courseKey);
}
const standardUnitFilterOptions = activeTagOptions("standardUnitKey", "standardUnitKey", "labelKo")
  .map(row => ({ ...row, standardCourses: [...(standardUnitCourseKeys.get(row.standardUnitKey) || [])].sort() }));
const standardUnitLabelByKey = new Map(standardUnitFilterOptions.map((row) => [row.standardUnitKey, row.label]));
const subUnitFilterOptions = activeTagOptions("subUnitKey", "subUnitKey", "subUnit", ["standardUnitKey"])
  .map((row) => ({
    ...row,
    standardUnit: standardUnitLabelByKey.get(row.standardUnitKey) || "",
    standardCourses: standardUnitFilterOptions.find(unit => unit.standardUnitKey === row.standardUnitKey)?.standardCourses || [],
  }));
const coreMetaFilterOptions = {
  standardUnits: standardUnitFilterOptions,
  subUnits: subUnitFilterOptions,
};
const projectReviewedScope = loadScopeAmendmentDisplay({
  root, tags: coreMetaTagMaster, bindings: foundationBindings.bindings,
  gradeCourses: projectionPolicy.gradeCourseAllowlist || [], scopeParents: basicScopeLinks.records || [],
});
const foundationProblemTypes = new Set(foundationTaxonomy.problemTypes.map((r) => r.problemTypeKey));
const foundationTemplates = new Map(foundationTaxonomy.templates.map((r) => [r.templateKey, r]));
const foundationCrossConcepts = new Set(foundationConcepts.concepts.map((r) => r.conceptKey));
const foundationConditionKeys = new Set(foundationConditions.conditions.map((r) => r.conditionKey));
const foundationBindingKeys = new Set(foundationBindings.bindings.map((r) => [r.curriculum, r.standardUnitKey, r.subUnitKey, r.problemTypeKey].join("\u0000")));
// ---- S14 usable-meta hint lane -------------------------------------------------------------
// User direction 2026-10-29: the recorded concept (L3), problem type (PT) and solution template
// (TPL) must be usable by teachers in 문제지 만들기 / 단원별 기출 without fabricating values and
// without upgrading any approval. The lane is ADDITIVE and DISPLAY/SELECTION-ONLY: it never
// touches the canonical assignment, curriculumKey/courseKey/L1/L2 or the strict approval metric.
// A value is exposed only when (a) the metadata row joins the exact source question and (b) PT/TPL
// are ACTIVE labelled keys of the compiled taxonomy registry with a consistent PT->TPL parent.
// Concept (L3) and curriculum are exposed only when (c) the row is bound to the question's stem+choices
// fingerprint. A PT/TPL is shown even when the stem or choices changed after the judgment (user decision
// 2026-11-22: corrections are minimal edits, so the type barely changes); such rows stay metaBinding "" and are
// counted in hintStats.unbound / staleTypeShown. Each facet keeps its own status code: A = approved
// field status, P = recorded but not approved (검토 대기), H = the field carries a hold tag (shown all the same: a value that exists is visible).
const hintActiveProblemTypes = new Map(foundationTaxonomy.problemTypes
  .filter((row) => row.status === "ACTIVE").map((row) => [row.problemTypeKey, row]));
const hintActiveTemplates = new Map(foundationTaxonomy.templates
  .filter((row) => row.status === "ACTIVE").map((row) => [row.templateKey, row]));
// 행 승인 상태가 approved_*가 아니어도 쓰는 한 가지: main 병합 등록(registered_merged_source)이 행을 "검토 대기"로 내렸어도 칸 단위 승인(standardUnit·subUnit 등)은
// 그대로 남는다(등록기는 값이 바뀐 칸만 registered_main_merge로 내린다). 이런 행이 지금의 발문·보기에 묶여 있으면(binding "row") 남은 칸 승인을 그대로 쓴다.
// 이유: 정식 수정한 문항이 단원·교육과정 판정을 잃고 필터에서 빠졌다(2026-11-24). 호출하는 쪽이 binding "row"를 이미 확인한 자리에서만 부른다.
const rowStatusUsable = (status) => /^approved_/.test(String(status || "")) || String(status || "") === "registered_merged_source";
const hintFieldStatus = (value) => /^approved(_|$)/i.test(String(value || ""))
  ? "A" : /hold/i.test(String(value || "")) ? "H" : "P";
// 메타 힌트를 보여 줄 근거는 하나: 행(또는 유형 판정)이 지금과 같은 발문+보기에 대한 것인가(text-binding-lib.mjs classifyMetaBinding).
// 해설·정답·그림이 바뀐 것은 이유가 되지 않는다. git 이력은 보지 않는다(동결된 재결속 기록 파일만 읽는다).
const textRebinds = loadRebinds(root);
const hintStats = { joined: 0, row: 0, type: 0, unbound: 0, staleTypeShown: 0,
  pt: 0, tpl: 0, l3: 0, curriculum: 0, ptUnregistered: 0, tplUnregistered: 0, tplParentMismatch: 0,
  unit: 0, unitByRule: {}, unitNotHinted: {}, shifted: 0, shiftedList: [] };
// 단원 힌트(metaHintUnit): 승인된 유형(PT)이 있는 행에, 그 PT의 ACTIVE 연결(curriculum_bindings)이 같은 학년에서 통합 단원 하나만 가리키면 그 단원을
// 표시 전용으로 싣는다(여러 단원에 걸치면 옛 대단원으로 좁히고, 이미 단원이 정해진 같은 PT 문항이 가장 많은 단원, 없으면 프로필 순서상 마지막 단원. 과목이 여럿인 학년은 문항 과목 안에서만. 사용자 결정 2026-11-22, 규칙은 unit-hint-lib.mjs). 승인·정본 값은 만들지 않고 단원 선택·묶기만 읽는다(archive2-unified-units.js unitFor:
// 원본의 단원 값으로 단원을 못 정한 문항에만 쓰고, 원본으로 정해지는 문항의 결과는 바꾸지 않는다). 규칙·학년별 켬/끔은 unit-hint-lib.mjs 한 곳이며,
// 켜는 기준은 "이미 단원이 정해진 문항에 같은 규칙을 적용해 기존 단원과 70% 이상 일치"(학년·과목별, 측정은 docs/agents/metadata.md).
const unitHinter = createUnitHinter({
  bindings: foundationBindings.bindings,
  unitLabelByKey: standardUnitLabelByKey,
  // activeTagOptions는 이름을 label에 담는다(subUnit 필드는 없다). 여기서 row.subUnit을 읽으면 소단원 이름이 비어 중등 연결이 통합 단원으로 옮겨지지 않는다.
  subUnitLabelByKey: new Map(subUnitFilterOptions.map((row) => [row.subUnitKey, row.label])),
});
// Only the disposable student projection receives inferred search facets.
const pendingHints = new Map();
const crosswalkDir = "archive/data/meta-foundation/crosswalks/rpm-primary-v1.0";
const mergedM1Rpm = mergedM1RpmResolver(() => JSON.parse(read(crosswalkDir + "/middle1.json")));
const pendingHint = process.env.ARCHIVE_STUDENT_RPM_HINTS === "1" ? pendingRpmResolver({
  crosswalks: fs.readdirSync(path.join(root, crosswalkDir)).filter(f => f.endsWith(".json"))
    .map(f => JSON.parse(read(crosswalkDir + "/" + f))),
  bindings: foundationBindings.bindings,
  problemTypes: hintActiveProblemTypes, templates: hintActiveTemplates,
}) : null;
const pendingSearch = pendingHint && pendingSearchResolver(
  JSON.parse(read("archive/tools/pending-search-types.json")), hintActiveProblemTypes, hintActiveTemplates,
);
let pendingSearchCount = 0;
function buildMetaHint(meta, binding) {
  if (!meta || !binding) return {};
  const status = meta.fieldStatus || {};
  // 값이 있으면 보인다(2026-11-20 사용자 결정): 행 전체의 HOLD(foundationTaxonomyStatus)나 유형 칸의 hold 꼬리표는 PT/TPL을 숨기는 이유가 아니다.
  // hold 사유(L4_HOLD·난이도 보류·자료 문제)는 그 칸들의 일이고, 판정된 유형은 발문·보기가 바뀌었어도 그대로 보인다(2026-11-22). 유형을 숨기는 이유는 키가 등록부에 없는 것뿐이다.
  const l3Value = String(meta.L3 || meta.nativeL3 || "").trim();
  const l3State = hintFieldStatus(status.concept);
  const l3Held = l3State === "H" || ["HOLD", "ROUTE_OUT"].includes(meta.l3Disposition);
  const ptKey = String(meta.problemTypeKey || "").trim();
  const tplKey = String(meta.templateKey || "").trim();
  const ptState = hintFieldStatus(status.problemType), tplState = hintFieldStatus(status.template);
  let pt = "", tpl = "";
  if (ptKey) {
    if (!hintActiveProblemTypes.has(ptKey)) hintStats.ptUnregistered++;
    else pt = ptKey;
  }
  if (tplKey) {
    const row = hintActiveTemplates.get(tplKey);
    if (!row) hintStats.tplUnregistered++;
    else if (!pt || row.parentProblemTypeKey !== pt) hintStats.tplParentMismatch++;
    else tpl = tplKey;
  }
  // 발문·보기 지문이 판정 당시와 달라진 행(binding "stale")도 유형(PT/TPL)은 싣는다(2026-11-22 사용자 결정). L3·교육과정은 "row"일 때만 싣는다.
  const l3 = l3Value && !l3Held && binding === "row" ? l3Value : "";
  const approvedStandard = rowStatusUsable(meta.metadataStatus) &&
    /^approved(_|$)/i.test(String(status.standardUnit || ""));
  const recordedCurriculum = String(meta.curriculumKey || meta.curriculum || "").trim();
  const curriculum = approvedStandard && binding === "row" && ["2015", "2022"].includes(recordedCurriculum) ? recordedCurriculum : "";
  const out = {};
  if (l3 || pt || tpl) {
    out.metaHintStatus = (l3 ? l3State : "-") + (pt ? ptState : "-") + (tpl ? tplState : "-");
    if (l3) { out.metaHintL3 = l3; hintStats.l3++; }
    if (pt) { out.metaHintPT = pt; hintStats.pt++; if (binding === "stale") hintStats.staleTypeShown++; }
    if (tpl) { out.metaHintTPL = tpl; hintStats.tpl++; }
  }
  if (curriculum) { out.metaHintCurriculum = curriculum; hintStats.curriculum++; }
  return out;
}
const foundationProjectionFields = new Set(["problemTypeKey", "templateKey", "crossConceptKeys", "conditionKeys", "integrationPattern", "foundationTaxonomyStatus", "rpmPathStatus", "metaFoundationHoldReason", "metaFoundationPackVersion", "l3Disposition", "l4Disposition", "semanticDisposition"]);
const metaV2SidecarRevision = value => {
  const revision = String(value || "");
  return revision.startsWith("meta-foundation:MIDDLE_RECERT_2026-09-30_META_V2:meta-review2-v1") ||
    /:exam-meta_pipeline_audit-v2:/.test(revision);
};
const masterFile =
  "docs/rules/01_CANONICAL/taxonomy/rpm-primary-v1.0/00_POLICY/CANONICAL_MASTER.json";
const masterText = read(masterFile);
const canonicalMasterSha = hash(masterText);
const taxonomy = core.taxonomyPaths(JSON.parse(masterText));
const existingLinkParents = [
  ...(basicScopeLinks.records || []),
  ...(basicScopeLinks.sourceParents || []),
];
const legacyParentLinksRemainValid = existingLinkParents.every(link => taxonomy.some(parent =>
  parent.curriculumKey === link.curriculumKey &&
  core.normalizeCourseIdentity(parent.courseKey) === core.normalizeCourseIdentity(link.courseKey) &&
  parent.L1 === link.L1 && parent.L2 === link.L2));
const parentLinksPath = "archive/data/basic-scope-parent-links.json";
const parentLinksAuthorityStale = basicScopeLinks.authority?.sha256 !== canonicalMasterSha;
if ((parentLinksAuthorityStale &&
      !(refreshingCanonicalProjection && legacyParentLinksRemainValid)) ||
    (refreshingCanonicalProjection && !legacyParentLinksRemainValid) ||
    projectionPolicy.canonicalMasterSha256 !== canonicalMasterSha)
  throw new Error("Archive2 canonical source-pack drift: master version does not match parent-link/projection policy");
if (refreshingCanonicalProjection && parentLinksAuthorityStale) {
  const parentSemanticsBefore = hash(JSON.stringify({
    records: basicScopeLinks.records || [],
    sourceParents: basicScopeLinks.sourceParents || [],
  }));
  basicScopeLinks.authority = {
    ...basicScopeLinks.authority,
    sha256: canonicalMasterSha,
  };
  const parentSemanticsAfter = hash(JSON.stringify({
    records: basicScopeLinks.records || [],
    sourceParents: basicScopeLinks.sourceParents || [],
  }));
  if (parentSemanticsAfter !== parentSemanticsBefore)
    throw new Error("Canonical projection refresh changed parent-link semantics");
  const reboundParentLinksText = JSON.stringify(basicScopeLinks, null, 2) + "\n";
  fs.writeFileSync(path.join(root, parentLinksPath), reboundParentLinksText, "utf8");
  if (read(parentLinksPath) !== reboundParentLinksText)
    throw new Error("Canonical projection refresh did not persist the guarded parent-link binding");
}
const paths = new Map(taxonomy.map((record) => [core.pathKey(record), record]));
const parentPaths = new Map(taxonomy.map((record) => [core.pathKey(record, 4), record]));
const uniqueCanonicalParents = [...new Map(taxonomy.map((record) => [core.pathKey(record, 4), record])).values()];
const sourceParentsByUid = new Map();
for (const link of basicScopeLinks.sourceParents || []) {
  if (!sourceParentsByUid.has(link.questionUid)) sourceParentsByUid.set(link.questionUid, []);
  sourceParentsByUid.get(link.questionUid).push(link);
}
const reviewedScopeLinksBySource = new Map();
for (const link of basicScopeLinks.records || []) {
  if (!link.sourceFile || !Number.isInteger(Number(link.sourceOrdinal)) || !link.sourceBodyFingerprint) continue;
  const key = core.normalizeFile(link.sourceFile) + "#" + Number(link.sourceOrdinal);
  if (!reviewedScopeLinksBySource.has(key)) reviewedScopeLinksBySource.set(key, []);
  reviewedScopeLinksBySource.get(key).push(link);
}
const metaByUid = new Map(metadata.records.map((r) => [r.questionUid, r]));
const identityBySource = new Map(
  identity.records.map((r) => [
    core.normalizeFile(r.sourceArchiveFile) + "#" + r.sourceOrdinal,
    r,
  ]),
);
const enrolledUidSources = new Set(identity.explicitSourceFiles || []);
const pathRenameTargets = new Set(
  (identity.verifiedPathRenameHistory || identity.incrementalSync?.renamedFiles || [])
    .map((row) => core.normalizeFile(row.to))
    .filter(Boolean),
);
if (
  metaByUid.size !== metadata.records.length ||
  identityBySource.size !== identity.records.length ||
  (enrolledUidSources.size && new Set(identity.records.map((row) => row.questionUid)).size !== identity.records.length)
)
  throw new Error("duplicate canonical identity");
const gradeCourseAllowlist = new Set(
  (projectionPolicy.gradeCourseAllowlist || []).map((row) =>
    [row.grade, row.curriculumKey, row.courseKey].join("\u0000"),
  ),
);
const taxonomyVersion = canonicalMasterSha;
const approvedFieldStatus = (value) => /^approved(?:_|$)/i.test(String(value || ""));
const reviewedMetadataStatuses = new Set(["MOTHER_FINAL"]);
function verifiedBasicAssignment({ id, meta, sourceFile, sourceOrdinal, sourceGrade, assignmentFp, rowBound = false, sourceRevision = null }) {
  const fail = (reason) => ({ assignment: null, reason });
  if (!id || !meta || id.questionUid !== meta.questionUid) return fail("assignment_identity_unverified");
  if (
    core.normalizeFile(id.sourceArchiveFile) !== sourceFile ||
    core.normalizeFile(meta.sourceArchiveFile) !== sourceFile ||
    Number(id.sourceOrdinal) !== sourceOrdinal ||
    Number(meta.sourceOrdinal) !== sourceOrdinal
  ) return fail("assignment_identity_mismatch");
  // 행의 발문·보기 결속(rowBound: classifyMetaBinding "row")이 확인된 행만 통과한다. 해설·정답·그림이 바뀐 것은 이유가 되지 않는다.
  if (!sourceGrade || !assignmentFp || !rowBound)
    return fail("assignment_fingerprint_mismatch");
  const metadataStatus = String(meta.metadataStatus || "");
  const candidates = (sourceParentsByUid.get(id.questionUid) || []).filter((link) =>
    link.grade === sourceGrade &&
    (!link.assignmentFingerprint || link.assignmentFingerprint === assignmentFp ||
      (sourceRevision?.fp === link.assignmentFingerprint && link.assignmentFingerprint === meta.contentFingerprint)) &&
    Boolean(link.curriculumKey && link.courseKey && link.L1 && link.L2) &&
    gradeCourseAllowlist.has([sourceGrade, link.curriculumKey, link.courseKey].join("\u0000")) &&
    parentPaths.has(JSON.stringify([link.curriculumKey, link.courseKey, link.L1, link.L2])),
  );
  const hasReviewedSourceLink = candidates.some((parentLink) => {
    const sourceFile = core.normalizeFile(parentLink.sourceFile);
    const sourceOrdinal = Number(parentLink.sourceOrdinal);
    if (!sourceFile || !Number.isInteger(sourceOrdinal)) return false;
    const exactSourceLinks = reviewedScopeLinksBySource.get(`${sourceFile}#${sourceOrdinal}`) || [];
    return exactSourceLinks.some((sourceLink) =>
      sourceLink.grade === sourceGrade &&
      sourceLink.curriculumKey === parentLink.curriculumKey &&
      sourceLink.courseKey === parentLink.courseKey &&
      sourceLink.L1 === parentLink.L1 &&
      sourceLink.L2 === parentLink.L2 &&
      sourceLink.sourceBodyFingerprint === assignmentFp &&
      sourceLink.assignmentFingerprint === assignmentFp &&
      core.normalizeFile(sourceLink.sourceFile) === sourceFile &&
      Number(sourceLink.sourceOrdinal) === sourceOrdinal &&
      Boolean(String(sourceLink.reason || "").trim()),
    );
  });
  const subUnitReviewed = approvedFieldStatus(meta.fieldStatus?.subUnit) ||
    (metadataStatus === "approved_r2e_final" &&
      meta.fieldStatus?.subUnit === "r2e_curriculum_binding" && hasReviewedSourceLink);
  if (!meta.standardUnitKey || !meta.subUnitKey ||
      !approvedFieldStatus(meta.fieldStatus?.standardUnit) || !subUnitReviewed)
    return fail("assignment_fields_unreviewed");
  if (!Array.isArray(meta.approvalEvidence) || !meta.approvalEvidence.some((ref) => typeof ref === "string" && ref.trim()) ||
      !String(metadata.approvalStatus || "").startsWith("APPROVED") ||
      !/^[a-f0-9]{64}$/i.test(String(metadata.sourceDigests?.completeClassification || "")))
    return fail("assignment_review_evidence_missing");
  // rowBound(발문·보기 결속)는 위에서 확인했고 칸 단위 승인·근거도 위에서 확인했다: main 병합 등록이 행 상태만 내린 행은 남은 칸 승인으로 통과한다.
  if (!rowStatusUsable(metadataStatus) && !reviewedMetadataStatuses.has(metadataStatus))
    return fail("assignment_not_approved");

  const targets = new Map(candidates.map((link) => [
    [link.grade, link.curriculumKey, link.courseKey, link.L1, link.L2].join("\u0000"),
    link,
  ]));
  if (targets.size > 1) return fail("assignment_conflict");
  if (!targets.size) return fail("canonical_parent_missing");
  const link = [...targets.values()][0];
  return {
    reason: "",
    assignment: {
      store: "question_metadata+basic_scope_parent_links",
      questionUid: id.questionUid,
      sourceFile,
      sourceOrdinal,
      grade: sourceGrade,
      curriculumKey: link.curriculumKey,
      courseKey: link.courseKey,
      L1: link.L1,
      L2: link.L2,
      standardCourse: meta.standardCourse || "",
      standardUnitKey: meta.standardUnitKey || "",
      standardUnit: meta.standardUnit || "",
      subUnitKey: meta.subUnitKey || "",
      subUnit: meta.subUnit || "",
      sourceFingerprint: assignmentFp,
      assignmentFingerprint: assignmentFp,
      approvalStatus: "APPROVED",
      taxonomyVersion,
      reviewEvidence: {
        status: "PASS",
        reference: meta.approvalEvidence.find((ref) => typeof ref === "string" && ref.trim()),
        sha256: metadata.sourceDigests.completeClassification,
        sourceRevision: meta.metadataRevision || "",
        reviewedSourceFingerprint: meta.sourceFingerprint || "",
        ...(sourceRevision && link.assignmentFingerprint !== assignmentFp && sourceRevision.fp === link.assignmentFingerprint
          ? { reboundFromAssignmentFingerprint: sourceRevision.fp } : {}),
      },
    },
  };
}
const ctx = { window: {}, console };
vm.createContext(ctx);
vm.runInContext(read("archive/db.js"), ctx);
const exams = ctx.window.mainDB.exams;
const records = [],
  sourceHashes = [],
  sourceRawHashes = [],
  health = {};
const catalogIndexVersion = ({ sourceHashes, sourceRawHashes, identityDigest, taxonomy, exams, records,
  coreMetaFilterAuthoritySha256, coreMetaFilterOptions }) => hash(JSON.stringify([
  core.VERSION, sourceHashes, sourceRawHashes, hash(metadataText), identityDigest, taxonomy, exams, records,
  coreMetaFilterAuthoritySha256, coreMetaFilterOptions,
]));
const canonicalCatalogRecord = row => Object.fromEntries(
  Object.keys(row).sort().filter(key => row[key] != null).map(key => [key, row[key]]),
);
const catalogRecordDigest = row => hash(JSON.stringify(canonicalCatalogRecord(row)));

function loadSourceScopeBaseline() {
  if (!sourceScope) return null;
  const previous = catalogEvidence.readCatalog({ root: sourceScope.baselineDir });
  const previousBySource = new Map();
  const untouchedDigests = new Map();
  for (const record of previous.records) {
    if (!previousBySource.has(record.sourceFile)) previousBySource.set(record.sourceFile, []);
    previousBySource.get(record.sourceFile).push(record);
    if (!selectedSources.has(record.sourceFile))
      untouchedDigests.set(record.sourceFile + "#" + record.sourceOrdinal, catalogRecordDigest(record));
  }
  const previousExams = new Map(previous.exams.map(exam => [core.normalizeFile(exam.file), exam]));
  const normalizedHashes = new Map(previous.sourceHashes);
  const rawHashes = new Map(previous.sourceRawHashes);
  if (previousExams.size !== exams.length || [...selectedSources].some(([file, scope]) => !previousExams.has(file)
    || (!activeLeaves && (rawHashes.get(file) || normalizedHashes.get(file)) !== scope.beforeSha256)))
    throw new Error("CATALOG_SCOPED_BASELINE_SOURCE_MISMATCH");
  return { previousBySource, previousExams, normalizedHashes, rawHashes, untouchedDigests };
}
const sourceBaseline = leafOnly ? null : loadSourceScopeBaseline();
const leafProjections = new Map();
const projectionStarted = performance.now();
const count = (name) => {
  health[name] = (health[name] || 0) + 1;
};
const families = {
  "수학(상)": "COMMON_1",
  공통수학1: "COMMON_1",
  "수학(하)": "COMMON_2",
  공통수학2: "COMMON_2",
  수학Ⅰ: "ALGEBRA",
  수학I: "ALGEBRA",
  대수: "ALGEBRA",
  수학Ⅱ: "CALCULUS",
  수학II: "CALCULUS",
  미적분Ⅰ: "CALCULUS",
  미적분I: "CALCULUS",
  미적분: "CALCULUS_ADVANCED",
  미적분II: "CALCULUS_ADVANCED",
  미적분Ⅱ: "CALCULUS_ADVANCED",
  "확률과 통계": "PROB_STATS",
  확률과통계: "PROB_STATS",
  기하: "GEOMETRY",
};
for (const exam of exams) {
  const file = core.normalizeFile(exam.file);
  const selectedSource = selectedSources.get(file);
  if (leafOnly && !selectedSource) continue;
  if (sourceBaseline && !selectedSource) {
    const cachedExam = sourceBaseline.previousExams.get(file);
    const cachedRows = sourceBaseline.previousBySource.get(file);
    const sourceSha = sourceBaseline.normalizedHashes.get(file);
    if (!cachedExam || cachedRows?.length !== Number(exam.qCount) || !sourceSha)
      throw new Error("CATALOG_SCOPED_BASELINE_SOURCE_MISSING: " + file);
    Object.assign(exam, cachedExam);
    sourceHashes.push([file, sourceSha]);
    if (sourceBaseline.rawHashes.has(file)) sourceRawHashes.push([file, sourceBaseline.rawHashes.get(file)]);
    for (const record of cachedRows) {
      delete record.metaHintUnit;
      delete record.automatic;
      records.push(record);
    }
    continue;
  }
  const sourceBytes = fs.readFileSync(path.join(root, "archive/exams/", file));
  const source = normalizedText(sourceBytes.toString("utf8"));
  const normalizedHash = hash(source), rawHash = hash(sourceBytes);
  if (selectedSource && rawHash !== selectedSource.afterSha256) throw new Error("CATALOG_SCOPED_SOURCE_CHANGED");
  sourceHashes.push([file, normalizedHash]);
  // Browser restoration keeps its existing normalized-text contract. Native
  // receipts bind exact bytes; record only hashes that differ from that text.
  if (rawHash !== normalizedHash) sourceRawHashes.push([file, rawHash]);
  if (activeLeaves) {
    const leaf = activeLeaves.get(file);
    if (!leaf || leaf.sourceSha256 !== normalizedHash || leaf.records.length !== Number(exam.qCount))
      throw new Error("CATALOG_REGISTERED_LEAF_SOURCE_MISMATCH: " + file);
    Object.assign(exam, leaf.exam);
    for (const row of leaf.records) records.push(row);
    continue;
  }
  const scope = { window: {}, console: { log() {}, warn() {}, error() {} } };
  vm.createContext(scope);
  vm.runInContext(source, scope, { filename: file, timeout: 3000 });
  const bank = examSourceReader.readQuestionArray(scope.window);
  exam.identityTitle = scope.window.examTitle || file.split('/').pop().replace(/\.js$/,'');
  if (!Array.isArray(bank)) throw new Error("source bank unavailable: " + file);
  if (bank.length !== Number(exam.qCount))
    throw new Error("catalog/source cardinality mismatch: " + file);
  const enrolledUidSource = enrolledUidSources.has(file);
  const examRecords = [];
  // 번호 밀림(중간 문항 삭제 뒤 재번호) 감지의 재료: 같은 시험지에서 "행이 판정 당시에 본 지문(contentFingerprint)이 더는 자기 문항의 지금 지문이 아닌" 행의 UID와, 시험지 문항마다의 지금 지문.
  // UID가 자리 번호라 이런 행의 옛 지문이 다른 자리의 지금 지문과 같으면, 그 자리의 판정은 다른 문제에 대한 것이다(아래 shifted).
  const examCurrentFp = bank.map((q) => hash(JSON.stringify({
    content: q.content ?? null, choices: Array.isArray(q.choices) ? q.choices : null, image: q.image ?? null })));
  const movedOwners = movedAnchorOwners(examCurrentFp.map((currentFp, i) => {
    const row = identityBySource.get(file + "#" + (i + 1));
    const m = row && metaByUid.get(row.questionUid);
    return { uid: m?.questionUid, anchorFp: m?.contentFingerprint, currentFp };
  }));
  for (const [index, question] of bank.entries()) {
    const ordinal = index + 1;
    const id = identityBySource.get(file + "#" + ordinal);
    const storedUidMatches = Boolean(id && Object.hasOwn(question, "questionUid") &&
      typeof question.questionUid === "string" && /^qid_v1_[a-f0-9]{64}$/.test(question.questionUid) &&
      question.questionUid === id.questionUid);
    const meta = id && metaByUid.get(id.questionUid);
    const fingerprint = hash(
      JSON.stringify({
        content: question.content ?? null,
        choices: Array.isArray(question.choices) ? question.choices : null,
        answer: question.answer ?? null,
        solution: question.solution ?? null,
        image: question.image ?? null,
      }),
    );
    const assignmentFingerprint = hash(JSON.stringify({
      content: question.content ?? null,
      choices: Array.isArray(question.choices) ? question.choices : null,
      image: question.image ?? null,
    }));
    const validJoin =
      id &&
      meta &&
      core.normalizeFile(meta.sourceArchiveFile) === file &&
      (enrolledUidSource ? storedUidMatches : meta.sourceOrdinal === ordinal);
    const directNode = validJoin && paths.get(core.pathKey(meta));
    const foundationScoped = meta?.metadataRevision?.startsWith("meta-foundation:");
    const reviewedLegacySimilar = validJoin && meta?.sourceType === "LEGACY_SIMILAR" &&
      meta?.rpmProjectionRevision === "archive-registration-target-source-rpm-projection-v1" &&
      (meta?.approvalEvidence || []).some((ref) => ref.startsWith("archive/data/legacy-similar-reviewed/"));
    const metaV2Sidecar = metaV2SidecarRevision(meta?.metadataRevision);
    const foundationPresent = foundationScoped && Boolean(meta?.problemTypeKey || meta?.templateKey);
    const template = meta?.templateKey ? foundationTemplates.get(meta.templateKey) : null;
    const explicitNoTemplateDisposition = ["NO_SEPARATE_L4", "HOLD"].includes(meta?.l4Disposition);
    const foundationValid = !foundationPresent ? null : Boolean(
      foundationProblemTypes.has(meta.problemTypeKey) &&
      (template
        ? template.parentProblemTypeKey === meta.problemTypeKey
        : explicitNoTemplateDisposition) &&
      (meta.crossConceptKeys || []).every((key) => foundationCrossConcepts.has(key)) &&
      (meta.conditionKeys || []).every((key) => foundationConditionKeys.has(key)) &&
      foundationBindingKeys.has([meta.curriculum, meta.standardUnitKey, meta.subUnitKey, meta.problemTypeKey].join("\u0000"))
    );
    const parentOnlyFoundation = foundationValid === true &&
      meta.rpmPathStatus === "HOLD_NO_EQUIVALENT_PATH" &&
      meta.reviewStatus === "reviewed_pass" && !meta.L3 && !meta.L4;
    const node = directNode || (parentOnlyFoundation && parentPaths.get(core.pathKey(meta, 4)));
    const metadataConflicts = [];
    const semantic = {};
    for (const field of core.META_FIELDS) {
      if (core.PATH_FIELDS.includes(field)) continue;
      if (!foundationScoped && !reviewedLegacySimilar && foundationProjectionFields.has(field)) continue;
      const sourceValue = question[field],
        value = validJoin ? meta[field] : undefined;
      // 유형(PT/TPL)은 시험지 JS에 적힌 값과 달라도 충돌이 아니다(metadata-conflict-field.mjs). 다른 필드의 충돌 판정은 그대로다.
      if (isMetadataConflict(field, sourceValue, value, { metaV2Sidecar }))
        metadataConflicts.push(field);
      if (value !== undefined) semantic[field] = value;
    }
    if (foundationScoped && meta?.foundationTaxonomyStatus === "CONFIRMED" && foundationValid !== true)
      metadataConflicts.push("foundationTaxonomy");
    // A normal source keeps the deterministic path+ordinal UID. A verified file rename
    // preserves the pre-rename UID and is authoritative only when the identity+metadata
    // join already points at the new source path and the identity sync recorded the rename.
    const legacyUidMatches = !enrolledUidSource && id?.questionUid === "qid_v1_" + hash(file + "#" + ordinal);
    const verifiedPathRename =
      Boolean(!enrolledUidSource && id && validJoin && pathRenameTargets.has(file));
    const identityStatus =
      (enrolledUidSource ? storedUidMatches : legacyUidMatches || verifiedPathRename)
        ? "VERIFIED"
        : "UNRESOLVED";
    const sourceGradeEvidence = core.Canonical.resolveSourceGrade({
      registeredGrade: exam.grade,
      sourceFile: file,
      identitySourceFile: id?.sourceArchiveFile,
    });
    const registrationPending = meta?.registrationUpdateState?.schemaVersion === "JS_ARCHIVE_EXISTING_TARGET_META_DELTA_POLICY_V1" &&
      ["PHYSICAL_META_UPDATED_REVIEW_RESET_PENDING", "R1_RPM_DEBT_EVIDENCE_BOUND_REVIEW_PENDING"].includes(meta.registrationUpdateState.disposition);
    // Binding of the metadata row to this question (S14). "exact": the row was approved against
    // exactly these bytes. "content": only the answer/solution bytes changed after approval; the
    // stem, choices and image the classification describes are byte-identical (assignment
    // fingerprint), so the recorded values still describe this question. Anything else is not
    // provably safe and stays out of meta-based filtering (the question itself stays usable).
    // metaBinding: 이 행의 메타가 지금과 같은 발문+보기에 대한 것인가(있으면 "text", 없으면 비움). 판정은 text-binding-lib.mjs 한 곳.
    // 유형 판정만 묶인 행("type")은 행의 나머지 값(L3·교육과정)을 힌트에서 뺀다(buildMetaHint).
    let bindingKind = "";
    if (validJoin) {
      hintStats.joined++;
      bindingKind = classifyMetaBinding({ meta, question, assignmentFingerprint, rebinds: textRebinds });
      if (bindingKind) hintStats[bindingKind]++;
      else hintStats.unbound++;
    }
    const metaBinding = bindingKind ? "text" : "";
    const sourceRevision = bindingKind === "row" && meta.contentFingerprint !== assignmentFingerprint
      ? approvedTextRevision(textRebinds, { uid: id.questionUid, anchorFp: meta.contentFingerprint,
          currentTextFp: textFingerprint(question), sourceFile: file, sourceOrdinal: ordinal }) : null;
    // 결속(지문)이 어긋난 행("stale")도 등록된 유형은 화면에 쓴다. metaBinding은 그대로 비워 두고 unbound로 센다(나중에 볼 수 있게).
    // 번호 밀림 감지(한 겹): 이 문항의 판정이 지금 발문·보기에 묶이지 않았는데(bindingKind 없음), 지금 지문이 같은 시험지의 다른 UID 행이 판정 당시에 본 지문과 같다면
    // 문항이 지워지거나 순서가 바뀌어 이 자리에 다른 문제가 들어온 것이다. 이 UID에 붙은 옛 판정은 다른 문제에 대한 것이므로 힌트를 싣지 않는다(목록은 빌더 출력 metaHint.shiftedList).
    const shifted = validJoin && !bindingKind && isShiftedJudgment(movedOwners, assignmentFingerprint, id.questionUid);
    if (shifted) { hintStats.shifted++; hintStats.shiftedList.push(id.questionUid + " " + file + "#" + ordinal); }
    const metaHint = shifted ? {} : buildMetaHint(meta, bindingKind || (validJoin ? "stale" : ""));
    const typeAmendment = bindingKind ? typeAmendmentDisplayRequestId(meta, question, metaHint,
      foundationBindings.bindings, relativePath => fs.existsSync(path.join(root, relativePath))
        ? JSON.parse(read(relativePath)) : null) : "";
    const assignmentResult = identityStatus === "VERIFIED" && sourceGradeEvidence.status === "VALID"
      ? verifiedBasicAssignment({
          id,
          meta: validJoin ? meta : null,
          sourceFile: file,
          sourceOrdinal: ordinal,
          sourceGrade: sourceGradeEvidence.grade,
          assignmentFp: assignmentFingerprint,
          rowBound: bindingKind === "row",
          sourceRevision,
        })
      : { assignment: null, reason: sourceGradeEvidence.status };
    const record = {
      sourceFile: file,
      sourceOrdinal: ordinal,
      sourceQuestionNo: String(question.id ?? (enrolledUidSource ? question.number : "") ?? ""),
      questionUid: enrolledUidSource && !storedUidMatches ? "" : id?.questionUid || "",
      sourceGrade: sourceGradeEvidence.grade,
      sourceGradeStatus: sourceGradeEvidence.status,
      sourceGradeReason: sourceGradeEvidence.reason,
      effectiveBrowseGrade: sourceGradeEvidence.grade,
      school: exam.school,
      year: exam.year,
      subject: exam.subject,
      topic: exam.topic,
      examAxis:
        exam.semester && exam.examType
          ? exam.semester + "-" + exam.examType
          : "other",
      contentType: exam.contentType,
      ...(reviewedLegacySimilar ? { sourceKind: "LEGACY_SIMILAR" } : {}),
      ...semantic,
      difficultyBucket: Number.isInteger(semantic.difficultyBucket)
        ? semantic.difficultyBucket
        : "UNKNOWN",
      legacyLevel: question.level || "",
      ...(question.reviewStatus && /^meta-foundation:[^:]+:exam-(?:final_qa|review2)-v2:/.test(meta?.metadataRevision || "")
        ? { sourceReviewStatus: question.reviewStatus } : {}),
      legacyStandardUnitKey: question.standardUnitKey || "",
      legacyStandardUnit: question.standardUnit || "",
      legacySubUnitKey: question.subUnitKey || "",
      identityStatus,
      sourceIntegrityStatus: identityStatus === "VERIFIED" ? "VERIFIED" : "UNRESOLVED",
      sourceFingerprint: fingerprint,
      assignmentFingerprint,
      ...(() => {
        const applied = middleParentAssignments
          ? (() => {
              // 지정표의 지문(발문+보기+그림)이 판정 당시와 달라도, 재결속 기록이 "그 지문이 가리키던 발문·보기가 지금과 같다"고 하면 지정을 쓴다(그림만 바뀐 정식 수정 포함).
              const assigned = middleParentAssignments.byUid.get(id?.questionUid || "");
              const textBound = Boolean(assigned && assigned.assignmentFingerprint !== assignmentFingerprint &&
                rebindHolds(textRebinds, id?.questionUid, assigned.assignmentFingerprint, textFingerprint(question)));
              return applyAssignment(assigned, { effectiveBrowseGrade: sourceGradeEvidence.grade, assignmentFingerprint }, middleToc, { textBound });
            })()
          : null;
        if (applied?.stale) reviewedMiddleStats.stale += 1;
        if (!applied?.key) return {};
        reviewedMiddleStats.applied += 1;
        return { reviewedMiddleParentKey: applied.key };
      })(),
      rawQuestionHash: hash(JSON.stringify(question)),
      approvedSourceFingerprint: registrationPending ? "" : (meta?.sourceFingerprint || ""),
      metadataAssignmentEvidence: meta ? {
        questionUid: meta.questionUid,
        sourceFile: core.normalizeFile(meta.sourceArchiveFile),
        sourceOrdinal: Number(meta.sourceOrdinal),
        sourceFingerprint: meta.sourceFingerprint || "",
        assignmentFingerprint: meta.contentFingerprint || "",
        metadataStatus: meta.metadataStatus || "",
        fieldStatus: meta.fieldStatus || {},
        evidenceRefs: meta.approvalEvidence || [],
        evidenceDigest: metadata.sourceDigests?.completeClassification || "",
        metadataRevision: meta.metadataRevision || "",
        ...( ["archive-registration-target-source-rpm-projection-v1", "archive-registration-target-r1-rpm-debt-v1"].includes(meta.rpmProjectionRevision)
          ? { rpmMetadata: Object.fromEntries(["rpmL1", "rpmL2", "rpmL3", "rpmL4", "rpmCurriculum", "rpmSemanticStatus", "rpmSemanticReason", "rpmEvidenceDebtFields", "rpmProjectionRevision"]
            .filter(field => Object.prototype.hasOwnProperty.call(meta, field)).map(field => [field, meta[field]])) } : {}),
        ...(registrationPending ? { registrationUpdateReviewProof: {
          r1EvidenceRef: meta.registrationUpdateState.r1EvidenceRef,
          r1EvidenceSha256: meta.registrationUpdateState.r1EvidenceSha256,
          r1MetaPass: meta.registrationUpdateState.r1MetaPass,
          changedFields: meta.registrationUpdateState.changedFields,
          currentPhysicalMeta: meta.registrationUpdateState.currentPhysicalMeta,
          currentPhysicalMetaSha256: meta.registrationUpdateState.currentPhysicalMetaSha256,
          disposition: meta.registrationUpdateState.disposition === "R1_RPM_DEBT_EVIDENCE_BOUND_REVIEW_PENDING"
            ? "R1_RPM_DEBT_EVIDENCE_BOUND_REVIEW_PENDING" : "PHYSICAL_META_VALUES_BOUND_REVIEW_RESET_PENDING",
        } } : {}),
      } : null,
      // 전체 지문이 같거나, 행의 발문·보기 결속이 확인되면 VERIFIED. 유형 판정만 묶인 행("type")은 행 자체의 발문·보기 일치가 확인되지 않아 HOLD 그대로.
      sourceStatus:
        validJoin && (meta.sourceFingerprint === fingerprint || bindingKind === "row")
          ? "VERIFIED"
          : "HOLD",
      // RPM Primary semantic confirmation is independent of PT/TPL projection materialization.
      taxonomyStatus: registrationPending ? "UNKNOWN" : (node ? "CONFIRMED" : "UNKNOWN"),
      ...(metaBinding ? { metaBinding } : {}),
      ...metaHint,
      ...(typeAmendment ? { metaHintTypeAmendment: typeAmendment } : {}),
      ...(foundationScoped ? { foundationTaxonomyStatus: meta?.foundationTaxonomyStatus === "HOLD" ? "HOLD" : (foundationValid === true ? "CONFIRMED" : (meta?.foundationTaxonomyStatus || "HOLD")) } : {}),
      metadataConflicts,
      gradeConflict: sourceGradeEvidence.status !== "VALID",
      unverifiedTaxonomy: {
        curriculumKey: meta?.curriculumKey || question.curriculumKey || "",
        courseKey: meta?.courseKey || meta?.standardCourse || question.standardCourse || "",
        L1: meta?.L1 || question.standardUnit || question.category || "",
        L2: meta?.L2 || question.subUnit || "",
        L3: meta?.L3 || "",
        L4: meta?.L4 || "",
      },
      assignmentEvidence: assignmentResult.assignment,
      canonicalAssignmentReasons: registrationPending ? ["registration_update_meta_pending"] : (assignmentResult.reason ? [assignmentResult.reason] : []),
      courseFamilies: [
        ...new Set(
          (exam.courseRanges || [])
            .map((r) => families[r.standardCourse])
            .filter(Boolean),
        ),
      ],
      ...(registrationPending ? { semanticDisposition: "HOLD", defaultSelectable: false } : {}),
    };
    if (validJoin && meta && (meta.standardCourse || meta.standardUnitKey || meta.subUnitKey)) {
      const displayResult = problemBankMeta.createSourceBoundDisplayProjection({
        meta,
        identity: id,
        sourceFile: file,
        sourceOrdinal: ordinal,
        sourceGrade: sourceGradeEvidence.grade,
        sourceFingerprint: fingerprint,
        assignmentFingerprint,
        gradeCourseAllowlist: projectionPolicy.gradeCourseAllowlist || [],
        scopeParents: basicScopeLinks.records || [],
        canonicalParents: uniqueCanonicalParents,
        allowContentBoundRevision: true,
        textBound: bindingKind === "row",
      });
      record.metaProjectionStatus = displayResult.projection
        ? "DISPLAY_ONLY_SOURCE_BOUND"
        : "DISPLAY_PROJECTION_UNAVAILABLE";
      record.metaProjectionFailureReason = displayResult.reason || "";
      record.metaProjection = displayResult.projection;
    }
    if (
      node &&
      (node.curriculumApplicability !== record.curriculumApplicability ||
        node.defaultSelectable !== record.defaultSelectable)
    )
      record.metadataConflicts.push("applicability");
    if (assignmentResult.assignment) {
      for (const field of ["curriculumKey", "courseKey", "L1", "L2"])
        record[field] = assignmentResult.assignment[field];
      for (const field of ["standardCourse", "standardUnitKey", "standardUnit", "subUnitKey", "subUnit"])
        record[field] = assignmentResult.assignment[field] || "";
    } else {
      for (const field of core.PATH_FIELDS) record[field] = "";
      record.standardCourse = meta?.standardCourse || question.standardCourse || "";
      record.standardUnitKey = meta?.standardUnitKey || question.standardUnitKey || "";
      record.standardUnit = meta?.standardUnit || question.standardUnit || "";
      record.subUnitKey = meta?.subUnitKey || question.subUnitKey || "";
      record.subUnit = meta?.subUnit || question.subUnit || "";
    }
    if (
      !record.courseFamilies.length &&
      /^中|^중|^M[123]-/.test(record.courseKey || exam.subject)
    )
      record.courseFamilies = ["MIDDLE"];
    for (const field of ["reviewStatus", "sourceQualityDisposition", "sourceIssueHold",
      "sourceDefectCandidate", "basicSemanticDisposition", "semanticDisposition"])
      if (record[field] === undefined && question[field] !== undefined) record[field] = question[field];
    applySourceQualityHold(record, sourceQualityHolds);
    if (validJoin) {
      const reviewedScope = projectReviewedScope({ record, question, meta, questionCount: bank.length });
      if (reviewedScope) {
        record.metaProjection = reviewedScope;
        record.metaProjectionStatus = reviewedScope.projectionStatus;
        record.metaProjectionFailureReason = "";
      }
      if (sourceRevision && record.metaProjection?.sourceBinding) {
        record.metaProjection.sourceBinding.reviewedTextRevision = sourceRevision.text;
      }
    }
    if (pendingHint && validJoin && !shifted && !registrationPending) {
      let hint = bindingKind === "row" && pendingHint(record, meta, question);
      if (!hint) {
        hint = pendingSearch(record, meta, question);
        if (hint) pendingSearchCount++;
      }
      if (hint) pendingHints.set(record, hint);
    }
    if (validJoin && bindingKind === "row" && !registrationPending && !shifted) {
      const rpm = mergedM1Rpm(record, meta, question);
      if (rpm) record.metadataAssignmentEvidence.rpmMetadata = rpm;
    }
    examRecords.push(record);
    records.push(record);
  }
  exam.sourceGrade = exam.grade;
  exam.effectiveBrowseGrade = exam.grade;
  exam.automaticCount = 0;
  exam.curriculums = [
    ...new Set(examRecords.map((r) => r.curriculumKey).filter(Boolean)),
  ];
  exam.courseFamilies = [
    ...new Set(examRecords.flatMap((r) => r.courseFamilies)),
  ];
  exam.gradeConflict = examRecords.some((r) => r.gradeConflict);
  if (leafOnly) leafProjections.set(file, {
    sourceFile: file, sourceSha256: normalizedHash, sourceRawSha256: rawHash, exam,
    records: examRecords.map(canonicalCatalogRecord),
  });
}
if (leafOnly) {
  const projectionMs = Math.round(performance.now() - projectionStarted);
  const result = prepareRegisteredLeaves({ root, sources: sourceScope.sources, projections: leafProjections,
    baseQuestionIndexReportBlob: sourceScope.baseQuestionIndexReportBlob });
  console.log(JSON.stringify({ status: "SCOPED_SOURCE_LEAVES_PREPARED", projectionMs,
    inputPreparationMs: Math.round(projectionStarted - processStarted),
    metadataInputBytes: Buffer.byteLength(metadataText), identityInputBytes: Buffer.byteLength(identityText),
    catalogAssemblies: 0, ...result }));
  process.exit(0);
}
const registryIndex = JSON.parse(read("archive/data/meta-foundation/canonical/registry_index.json"));
const runtimeInputPaths = core.Canonical.runtimeInputPathsFromManifest((registryIndex.activePacks || []).filter(p => p.status === "ACTIVE").map(p => ({
  path: `data/meta-foundation/runtime/${p.id.toLowerCase().replaceAll("_", "-")}-v1.json`,
}))).filter(runtimePath => fs.existsSync(path.join(root, "archive", runtimePath)));
const runtimePacks = runtimeInputPaths.map((runtimePath) => JSON.parse(read("archive/" + runtimePath)));
const middlePack = runtimePacks.find(pack => pack.packId === "MIDDLE2");
const middleProofPaths = new Set(core.Canonical.reviewedRegistrationProofPaths([middlePack]));
const middleReviewedReceipts = new Map();
const reviewedMiddleScopes = reviewedMiddleFirstFinalScopes({
  activePack: middlePack,
  activeVersion: foundationTaxonomy.sourcePacks?.find(pack => pack.packId === "MIDDLE2")?.version,
  metadataByUid: metaByUid,
  readReceipt: receiptPath => {
    if (!middleProofPaths.has(receiptPath)) return null;
    if (!middleReviewedReceipts.has(receiptPath))
      middleReviewedReceipts.set(receiptPath, JSON.parse(read("archive/" + receiptPath)));
    return middleReviewedReceipts.get(receiptPath);
  },
});
// Direct search filters use the displayed course name. Add only course labels
// backed by verified scope or by an exact reviewed first-final assignment.
const standardUnitOptionByKey = new Map(standardUnitFilterOptions.map(option => [option.standardUnitKey, option]));
const subUnitOptionByKey = new Map(subUnitFilterOptions.map(option => [option.subUnitKey, option]));
// 단원 힌트(metaHintUnit)는 문항이 다 만들어진 뒤 싣는다: 여러 단원에 걸친 PT는 "같은 학년에서 같은 PT를 가진, 이미 단원이 정해진 문항"이 가장 많은 단원을
// 따르므로(unit-hint-lib.mjs) 먼저 그 문항 수를 세고, 그다음 힌트를 정한다. 센 값은 이 자리에서만 쓰고 저장하지 않는다(힌트 없이 통합 단원 층이 정한 단원만 센다).
for (const record of records) {
  const scope = record.metaProjection;
  if (scope?.scopeAmendmentProof) {
    addReviewedCourseOption(standardUnitOptionByKey.get(scope.standardUnitKey), scope);
    addReviewedCourseOption(subUnitOptionByKey.get(scope.subUnitKey), scope);
  } else {
    const reviewed = currentReviewedMiddleFilterScope(record, reviewedMiddleScopes);
    if (reviewed) {
      addReviewedCourseOption(standardUnitOptionByKey.get(reviewed.standardUnitKey), reviewed, true);
      addReviewedCourseOption(subUnitOptionByKey.get(reviewed.subUnitKey), reviewed, true);
    }
  }
  const grade = record.effectiveBrowseGrade || record.sourceGrade;
  if (!record.metaHintPT || !unitHinter.hasRule(grade)) continue;
  const entry = unifiedUnits.classify({ ...record, metaHintUnit: "" }).entry;
  if (entry && !entry.unclassified) unitHinter.addPlaced(record.metaHintPT, grade, entry.unitKey);
}
for (const record of records) {
  const grade = record.effectiveBrowseGrade || record.sourceGrade;
  if (!record.metaHintPT || !unitHinter.hasRule(grade)) continue;
  // 교재 단원(chapter) 번호 키는 통합 단원 키와 다른 번호 체계라 옛 대단원으로 쓰지 않는다(unitFor와 같은 이유).
  const chapterKeyed = core.Canonical?.textbookSource?.(record.sourceFile)?.unitKeys === "chapter";
  const decision = unitHinter.decide(record.metaHintPT, grade, record.subject, { key: chapterKeyed ? "" : record.legacyStandardUnitKey });
  // 교재 문항의 과목은 교재 폴더로 정해져 있다. 유형 연결 단원이 하나뿐이라도 그 단원이 다른 과목이면(예: 미적분I 교재 속 이차함수 최대·최소 유형 → 대수 단원)
  // 문항을 다른 과목으로 옮기지 않고 힌트를 싣지 않는다(교재 과목은 단원을 몰라도 유지).
  if (decision.value && record.sourceFile.startsWith("textbooks/")) {
    const before = unifiedUnits.classify({ ...record, metaHintUnit: "" }).entry;
    const after = unifiedUnits.classify({ ...record, metaHintUnit: decision.value }).entry;
    if (before?.subject && after?.subject !== before.subject) decision.value = "", decision.reason = "textbookSubjectMismatch";
  }
  const bucket = decision.value ? hintStats.unitByRule : hintStats.unitNotHinted;
  const bucketKey = decision.reason + (decision.moved ? "+movedUnit" : "");
  bucket[bucketKey] = (bucket[bucketKey] || 0) + 1;
  if (decision.value) { record.metaHintUnit = decision.value; hintStats.unit++; }
}
// Run after placement so pending suggestions never vote on any question’s unit.
for (const [record, hint] of pendingHints) Object.assign(record, hint);
if (pendingHint) {
  hintStats.pendingRpm = pendingHints.size - pendingSearchCount;
  hintStats.pendingSearch = pendingSearchCount;
}
const gradeCourseRows = projectionPolicy.gradeCourseAllowlist || [];
const canonicalBasicParents = [];
const canonicalAdvancedPaths = [];
for (const row of taxonomy) {
  for (const allowed of gradeCourseRows) {
    if (allowed.curriculumKey !== row.curriculumKey || allowed.courseKey !== row.courseKey) continue;
    const withGrade = { ...row, grade: allowed.grade };
    canonicalBasicParents.push(withGrade);
    if (row.L3 && row.L4) canonicalAdvancedPaths.push(withGrade);
  }
}
const uniqueBy = (rows, fields) => [...new Map(rows.map((row) => [
  JSON.stringify(fields.map((field) => String(row[field] ?? ""))), row,
])).values()];
const canonicalAuthority = {
  taxonomyVersion,
  examGradeByFile: Object.fromEntries(exams.map((exam) => [core.normalizeFile(exam.file), exam.grade])),
  identityByUid: Object.fromEntries(records.filter((row) => row.questionUid).map((row) => [row.questionUid, {
    questionUid: row.questionUid,
    sourceArchiveFile: row.sourceFile,
    sourceOrdinal: row.sourceOrdinal,
    status: row.identityStatus,
  }])),
  gradeCourses: gradeCourseRows,
  canonicalParents: uniqueBy(canonicalBasicParents, ["grade", "curriculumKey", "courseKey", "L1", "L2"]),
  canonicalAdvancedPaths: uniqueBy(canonicalAdvancedPaths, ["grade", "curriculumKey", "courseKey", "L1", "L2", "L3", "L4"]),
  assignmentsByUid: Object.fromEntries(records.filter((row) => row.assignmentEvidence)
    .map((row) => [row.questionUid, [row.assignmentEvidence]])),
  advancedAssignmentsByUid: {},
};
for (const record of records) {
  const result = core.eligibility(record, { canonicalAuthority });
  record.automatic = result.ok;
  result.reasons.forEach(count);
  if (record.automatic) count("automatic");
}
// Count the already evaluated rows once. Re-normalizing each exam path for
// every record makes this display summary quadratic in the inventory size.
const automaticCountBySource = new Map();
for (const record of records) {
  if (record.automatic)
    automaticCountBySource.set(record.sourceFile, (automaticCountBySource.get(record.sourceFile) || 0) + 1);
}
for (const exam of exams)
  exam.automaticCount = automaticCountBySource.get(core.normalizeFile(exam.file)) || 0;
// Canonicalize the transport fields before hashing and packing. Reading the
// same prepared rows from the packed catalog must not make their column order
// or its representation of an absent field observable in the generation.
for (let index = 0; index < records.length; index++) {
  const row = canonicalCatalogRecord(records[index]);
  if (sourceBaseline && !selectedSources.has(row.sourceFile)
    && hash(JSON.stringify(row)) !== sourceBaseline.untouchedDigests.get(row.sourceFile + "#" + row.sourceOrdinal))
    throw new Error("CATALOG_NON_TARGET_RECORD_CHANGED: " + row.sourceFile + "#" + row.sourceOrdinal);
  records[index] = row;
}
sourceBaseline?.previousBySource.clear();
sourceBaseline?.untouchedDigests.clear();
const indexVersion = catalogIndexVersion({
  sourceHashes, sourceRawHashes, identityDigest: identity.identityDigest, taxonomy, exams, records,
  coreMetaFilterAuthoritySha256, coreMetaFilterOptions,
});
const catalog = {
  schemaVersion: core.VERSION,
  taxonomyVersion: core.TAXONOMY_VERSION,
  canonicalMasterSha256: canonicalMasterSha,
  indexVersion,
  metadataRevision: metadata.metadataRevision,
  identityDigest: identity.identityDigest,
  sourceHashes,
  sourceRawHashes,
  taxonomy,
  exams,
  records,
  coreMetaFilterAuthority: {
    path: coreMetaFilterAuthorityPath,
    sha256: coreMetaFilterAuthoritySha256,
    status: "ACTIVE_COMPILED_STANDARD_KEY_MASTER",
  },
  coreMetaFilterOptions,
  health: {
    ...health,
    exams: exams.length,
    questions: records.length,
    metadataRecords: metadata.records.length,
  },
};
const target = path.join(root, "archive/data/archive2-catalog.json");
// Repeated labels and source paths dominate a full JSON projection. Column packing
// changes transport only; decodeCatalog restores the exact field names and values.
const packRecords = (catalogHeader, packRows) => {
  const columns = [...new Set(packRows.flatMap((record) => Object.keys(record)))];
  const strings = [],
    stringIds = new Map();
  const encode = (value) => {
    if (typeof value !== "string") return value ?? null;
    if (!stringIds.has(value)) {
      stringIds.set(value, strings.length);
      strings.push(value);
    }
    return [stringIds.get(value)];
  };
  return {
    ...catalogHeader,
    encoding: "column-dictionary-v1",
    columns,
    strings,
    records: packRows.map((record) =>
      columns.map((column) => encode(record[column])),
    ),
  };
};
const evidenceTarget = path.join(root, "archive", catalogEvidence.EVIDENCE_PATH);
const overrideEvidenceDir = path.join(root, "archive/data/meta-foundation/evidence/review-overrides/v1");
const overrideRecords = fs.existsSync(overrideEvidenceDir)
  ? fs.readdirSync(overrideEvidenceDir)
      .filter((name) => name.endsWith(".json"))
      .sort()
      .map((name) => {
        const bytes = fs.readFileSync(path.join(overrideEvidenceDir, name));
        return {
          ...JSON.parse(bytes.toString("utf8")),
          evidenceReference: "data/meta-foundation/evidence/review-overrides/v1/" + name,
          evidenceSha256: hash(bytes),
        };
      })
  : [];
const overrideIndex = {
  schemaVersion: "archive2-item-review-override-index-v1",
  status: "DERIVED_READ_ONLY",
  records: overrideRecords,
};
const overrideIndexText = JSON.stringify(overrideIndex) + "\n";
const overrideIndexTarget = path.join(root, "archive/data/archive2-item-review-overrides.json");
// The catalog the screens and the Worker download keeps only what they read; the review/evidence values it drops go to
// archive2-catalog-evidence.json (see archive2-catalog-evidence.cjs). resolveCatalog reads metadataAssignmentEvidence
// in full only for a question a registration receipt or a review override names, so those keep the whole value.
const fullEvidenceUids = new Set(overrideRecords.map((row) => row.questionUid).filter(Boolean));
for (const receiptPath of core.Canonical.reviewedRegistrationProofPaths(runtimePacks)) {
  const receipt = middleReviewedReceipts.get(receiptPath) || JSON.parse(read("archive/" + receiptPath));
  for (const row of receipt.appliedRecords || []) if (row?.questionUid) fullEvidenceUids.add(row.questionUid);
}
const slimmed = catalogEvidence.slimRecords(records, { fullEvidenceUids });
const evidenceText = catalogEvidence.evidenceTextOf(slimmed.evidence, indexVersion);
const catalogHeader = { ...catalog };
delete catalogHeader.records;
const packed = packRecords({ ...catalogHeader, catalogEvidence: catalogEvidence.markerOf(evidenceText) }, slimmed.records);
const packedText = JSON.stringify(packed) + "\n";
const allInputPaths = [...new Set([
  ...core.Canonical.manifestInputPathsFromRuntimePacks(
    runtimePacks,
    (inputPath) => {
      const absolutePath = path.resolve(root, "archive", inputPath);
      return fs.existsSync(absolutePath) && fs.statSync(absolutePath).isFile();
    },
    runtimeInputPaths,
  ),
  coreMetaFilterAuthorityPath,
  ...sourceQualityHolds.manifestPaths,
])].filter((inputPath) => inputPath !== core.Canonical.COMPACT_INPUT_MANIFEST_PATH).sort();
const manifestFiles = allInputPaths.map((inputPath) => {
  const bytes = inputPath === "data/archive2-catalog.json"
    ? Buffer.from(packedText, "utf8")
    : inputPath === "data/archive2-item-review-overrides.json"
      ? Buffer.from(overrideIndexText, "utf8")
      : Buffer.from(read("archive/" + inputPath), "utf8");
  return { path: inputPath, sha256: hash(bytes) };
});
const baseProjectionVersion = await core.Canonical.computeProjectionVersion(
  manifestFiles,
  core.Canonical.RESOLVER_VERSION,
);
const baseManifest = {
  schemaVersion: "archive2-canonical-input-manifest-v1",
  resolverVersion: core.Canonical.RESOLVER_VERSION,
  generatedFromCatalogIndexVersion: indexVersion,
  projectionVersion: baseProjectionVersion,
  files: manifestFiles,
};
const builderFetcher = async (requestUrl) => {
  const pathname = decodeURIComponent(new URL(requestUrl).pathname);
  const isArchivePath = pathname.startsWith("/archive/");
  const relativePath = isArchivePath
    ? pathname.slice("/archive/".length)
    : pathname.replace(/^\//, "");
  let body;
  if (relativePath === "data/archive2-canonical-input-manifest.json") {
    body = JSON.stringify(baseManifest) + "\n";
  } else if (relativePath === "data/archive2-catalog.json") {
    body = packedText;
  } else if (relativePath === "data/archive2-item-review-overrides.json") {
    body = overrideIndexText;
  } else {
    const inputPath = isArchivePath
      ? path.resolve(root, "archive", relativePath)
      : path.resolve(root, relativePath);
    if (inputPath !== root && !inputPath.startsWith(root + path.sep))
      throw new Error("Canonical source shard builder path escaped the repository root");
    body = fs.readFileSync(inputPath, "utf8");
  }
  return { ok: true, text: async () => body };
};
const versionBundle = await core.Canonical.loadInputBundle(
  builderFetcher,
  "https://archive2-builder.invalid/archive/",
  baseProjectionVersion,
);
const resolvedCatalog = core.Canonical.resolveCatalog({ versionBundle });
if (resolvedCatalog.indexVersion !== baseProjectionVersion)
  throw new Error("Canonical source shard resolver did not use the base projection version");
// Moving evidence out of the catalog must not change what resolveCatalog returns: resolve the same inputs with the
// complete catalog and compare. Every field except the trimmed columns must be identical, and the trimmed columns must
// equal the same trimming applied to the complete result.
{
  const fullCatalogPacked = JSON.parse(JSON.stringify(packRecords({ ...catalogHeader }, records)));
  const fullResolved = core.Canonical.resolveCatalog({
    versionBundle: { ...versionBundle, resources: { ...versionBundle.resources, "data/archive2-catalog.json": fullCatalogPacked } },
  });
  const { records: fullRows, columns: fullColumns, strings: fullStrings, ...fullRest } = fullResolved;
  const { records: slimRows, columns: slimColumns, strings: slimStrings, catalogEvidence: slimMarker, ...slimRest } = resolvedCatalog;
  if (!slimMarker || slimMarker.sha256 !== catalogEvidence.markerOf(evidenceText).sha256)
    throw new Error("Catalog evidence marker is missing from the resolved catalog");
  const changedKeys = [...new Set([...Object.keys(fullRest), ...Object.keys(slimRest)])]
    .filter((key) => !isDeepStrictEqual(fullRest[key], slimRest[key]));
  if (changedKeys.length)
    throw new Error("Catalog evidence split changed a resolveCatalog field outside the records: " + changedKeys.join(", "));
  if (fullRows.length !== slimRows.length)
    throw new Error("Catalog evidence split changed the resolved record count");
  const trimmedColumns = new Set([...catalogEvidence.WHOLE_COLUMNS, ...catalogEvidence.TRIMMED_COLUMNS]);
  for (let index = 0; index < fullRows.length; index++) {
    const fullRow = fullRows[index], slimRow = slimRows[index];
    const expectedTrimmed = catalogEvidence.trimResolvedRecord(fullRow, { fullEvidenceUids });
    let bad = Object.keys({ ...fullRow, ...slimRow }).find((key) => !trimmedColumns.has(key) && !isDeepStrictEqual(fullRow[key], slimRow[key]));
    // A trimmed column is either the trimmed catalog value, or (when resolveCatalog itself builds the value) exactly
    // what the complete catalog produces.
    bad ??= [...trimmedColumns].find((key) => !isDeepStrictEqual(slimRow[key], expectedTrimmed[key]) && !isDeepStrictEqual(slimRow[key], fullRow[key]));
    if (bad)
      throw new Error("Catalog evidence split changed " + bad + " of the resolved record " + (fullRow.questionUid || index) +
        "; resolveCatalog now reads a value that was moved to the evidence file (extend fullEvidenceUids or the kept values)");
  }
}

const sourceShardPrefix = "data/archive2-source-verification/v1/";
const mixedSourceShardPrefix = "data/archive2-source-verification/mixed-v1/sources/";
const mixedUidBucketPrefix = "data/archive2-source-verification/mixed-v1/uid-buckets/";
const mixedContextPath = "data/archive2-source-verification/mixed-v1/context.json";
const sourceIndexPath = core.Canonical.SOURCE_VERIFICATION_INDEX_PATH ||
  "data/archive2-source-verification-index.json";
const sourceShardDir = path.join(root, "archive", sourceShardPrefix);
const mixedSourceShardDir = path.join(root, "archive", mixedSourceShardPrefix);
const mixedUidBucketDir = path.join(root, "archive", mixedUidBucketPrefix);
const sourceIndexTarget = path.join(root, "archive", sourceIndexPath);
const topIndexPath = core.Canonical.SOURCE_VERIFICATION_TOP_INDEX_PATH;
const indexBucketPrefix = core.Canonical.SOURCE_VERIFICATION_INDEX_BUCKET_PREFIX;
const indexBucketDir = path.join(root, "archive", indexBucketPrefix);
const topIndexTarget = path.join(root, "archive", topIndexPath);
const recordsBySource = new Map();
const resolvedExamBySource = new Map(resolvedCatalog.exams.map(exam => [core.normalizeFile(exam.file), exam]));
for (const record of resolvedCatalog.records) {
  const sourceFile = core.normalizeFile(record.sourceFile);
  if (!sourceFile) throw new Error("Canonical source shard row has no source file");
  if (!recordsBySource.has(sourceFile)) recordsBySource.set(sourceFile, []);
  recordsBySource.get(sourceFile).push(record);
}
const sourceShaByFile = new Map((resolvedCatalog.sourceHashes || []).map(([file, sha]) =>
  [core.normalizeFile(file), String(sha || "").toLowerCase()],
));
const shardTexts = new Map();
const mixedSourceShardTexts = new Map();
const mixedUidBucketTexts = new Map();
const sourceIndexRows = [];
const mixedSourceIndexRows = [];
const sourceRecords = [...recordsBySource.entries()].sort(([a], [b]) =>
  a < b ? -1 : a > b ? 1 : 0,
);
let sourceShardQuestionCount = 0;
const mixedRecordFields = [...new Set([
  "sourceFile", "sourceOrdinal", "questionUid", "identityStatus", "sourceGrade",
  "school", "year", "subject", "topic", "examAxis", "courseFamilies",
  "sourceIntegrityStatus", "sourceFingerprint", "assignmentFingerprint",
  "sourceStatus", "metadataConflicts", "unverifiedTaxonomy",
  ...core.META_FIELDS,
  ...SOURCE_QUALITY_HOLD_FIELDS,
])];
const mixedAssignmentFields = [
  "store", "questionUid", "sourceFile", "sourceOrdinal", "grade", "curriculumKey",
  "courseKey", "L1", "L2", "problemTypeKey", "templateKey", "standardUnitKey",
  "subUnitKey", "sourceFingerprint", "assignmentFingerprint", "approvalStatus",
  "taxonomyVersion", "l4Disposition",
];
const mixedReviewEvidenceFields = ["status", "reference", "sha256", "runtimeEvidenceReference", "runtimeEvidenceSha"];
const compactMixedAssignments = (rows) => (Array.isArray(rows) ? rows : []).map((assignment) => {
  const row = Object.fromEntries(mixedAssignmentFields
    .filter((field) => Object.prototype.hasOwnProperty.call(assignment || {}, field))
    .map((field) => [field, assignment[field]]));
  if (assignment?.reviewEvidence && typeof assignment.reviewEvidence === "object")
    row.reviewEvidence = Object.fromEntries(mixedReviewEvidenceFields
      .filter((field) => Object.prototype.hasOwnProperty.call(assignment.reviewEvidence, field))
      .map((field) => [field, assignment.reviewEvidence[field]]));
  return row;
});
// Layout of the mixed verification data: archive/tools/archive2-mixed-verification-policy.json (default v1, see
// mixed-verification-codec.mjs for why v2 is opt-in).
const mixedEmitSchema = readMixedEmitSchema(root);
const mixedRecordsByUid = new Map();
for (const [sourceFile, sourceRows] of sourceRecords) {
  const exam = resolvedExamBySource.get(sourceFile);
  if (!exam || Number(exam.qCount) !== sourceRows.length)
    throw new Error(`Canonical source shard count does not match exam: ${sourceFile}`);
  const orderedRows = sourceRows.sort((a, b) => Number(a.sourceOrdinal) - Number(b.sourceOrdinal));
  if (orderedRows.some((row, index) => Number(row.sourceOrdinal) !== index + 1))
    throw new Error(`Canonical source shard ordinal sequence is invalid: ${sourceFile}`);
  const records = orderedRows.map((row) => {
    const identity = resolvedCatalog.canonicalAuthority.identityByUid[row.questionUid] || null;
    const sourceRecord = {
      sourceOrdinal: Number(row.sourceOrdinal),
      sourceQuestionNo: row.sourceQuestionNo,
      questionUid: row.questionUid || "",
      identityStatus: row.identityStatus || "UNRESOLVED",
      sourceFile,
      identitySourceFile: identity?.sourceArchiveFile || "",
      identitySourceOrdinal: Number(identity?.sourceOrdinal || 0),
      sourceGrade: row.sourceGrade || "",
      sourceFingerprint: row.sourceFingerprint || "",
      rawQuestionHash: row.rawQuestionHash || "",
    };
    for (const field of [...core.META_FIELDS, ...SOURCE_QUALITY_HOLD_FIELDS])
      if (Object.prototype.hasOwnProperty.call(row, field)) sourceRecord[field] = row[field];
    return sourceRecord;
  });
  const mixedRecords = orderedRows.flatMap((row) => {
    const uid = String(row.questionUid || "");
    if (!/^qid_v1_[a-f0-9]{64}$/.test(uid)) return [];
    const identity = resolvedCatalog.canonicalAuthority.identityByUid[uid] || null;
    const record = Object.fromEntries(mixedRecordFields
      .filter((field) => Object.prototype.hasOwnProperty.call(row, field))
      .map((field) => [field, row[field]]));
    // The browser and the save validator replay the same source-bound general scope.
    if (row.metaProjection?.scopeAmendmentProof || row.metaProjection?.sourceBinding?.reviewedTextRevision) {
      record.metaProjection = row.metaProjection;
      record.sourceGradeStatus = row.sourceGradeStatus;
    }
    const mixedRow = {
      questionUid: uid,
      sourceFile,
      sourceOrdinal: Number(row.sourceOrdinal),
      registeredGrade: String(resolvedCatalog.canonicalAuthority.examGradeByFile[sourceFile] || ""),
      identity: identity ? {
        questionUid: identity.questionUid,
        sourceArchiveFile: identity.sourceArchiveFile,
        sourceOrdinal: Number(identity.sourceOrdinal),
        status: identity.status,
      } : null,
      assignments: compactMixedAssignments(resolvedCatalog.canonicalAuthority.assignmentsByUid[uid]),
      advancedAssignments: compactMixedAssignments(resolvedCatalog.canonicalAuthority.advancedAssignmentsByUid[uid]),
      record,
    };
    if (mixedRecordsByUid.has(uid))
      throw new Error(`Canonical mixed lookup UID is duplicated: ${uid}`);
    mixedRecordsByUid.set(uid, mixedRow);
    return [mixedRow];
  });
  const shard = {
    schemaVersion: "archive2-source-verification-v1",
    sourceFile,
    sourceSha256: sourceShaByFile.get(sourceFile) || "",
    exam: {
      file: sourceFile,
      qCount: Number(exam.qCount),
      grade: exam.grade || exam.sourceGrade || "",
      identityTitle: exam.identityTitle || "",
      contentType: exam.contentType,
    },
    records,
  };
  const shardText = JSON.stringify(shard) + "\n";
  const shardPath = sourceShardPrefix + hash(sourceFile) + ".json";
  shardTexts.set(shardPath, shardText);
  // The shard path is derived (sourceShardPrefix + hash(sourceFile) + ".json"), so the index row
  // omits it; the consumers recompute it. This keeps the index small as the bank grows.
  sourceIndexRows.push({
    sourceFile,
    sha256: hash(shardText),
    qCount: Number(exam.qCount),
  });
  const mixedShard = buildMixedSourceShard({
    schema: mixedEmitSchema,
    sourceFile,
    sourceSha256: sourceShaByFile.get(sourceFile) || "",
    qCount: Number(exam.qCount),
    rows: mixedRecords,
  });
  const mixedShardText = JSON.stringify(mixedShard) + "\n";
  const mixedShardPath = mixedSourceShardPrefix + hash(sourceFile) + ".json";
  mixedSourceShardTexts.set(mixedShardPath, mixedShardText);
  mixedSourceIndexRows.push({
    sourceIndex: sourceIndexRows.length - 1,
    sha256: hash(mixedShardText),
    byteLength: Buffer.byteLength(mixedShardText),
    recordCount: mixedRecords.length,
  });
  sourceShardQuestionCount += records.length;
}
if (sourceShardQuestionCount !== resolvedCatalog.records.length ||
    sourceIndexRows.length !== resolvedCatalog.exams.length)
  throw new Error("Canonical source shard coverage is incomplete");

// Sharded file list used by original-source verification (Worker/browser: archive2-canonical.js
// loadSourceVerificationShard): a small top index plus SOURCE_VERIFICATION_INDEX_BUCKET_COUNT buckets keyed by the
// first hex digit of sha256(sourceFile). One original check reads the manifest, the top index, ONE bucket and ONE
// source shard, so the bytes it needs do not grow with the number of registered exams. The top index commits to the
// bucket bytes; the manifest commits to the top index.
const indexBucketCount = core.Canonical.SOURCE_VERIFICATION_INDEX_BUCKET_COUNT;
const indexBucketFiles = new Map(Array.from({ length: indexBucketCount }, (_, i) => [i.toString(16), []]));
for (const row of sourceIndexRows) indexBucketFiles.get(hash(row.sourceFile).slice(0, 1)).push(row);
const indexBucketTexts = new Map();
const topIndexBucketRows = [];
for (const [prefix, files] of indexBucketFiles) {
  const bucketText = JSON.stringify({
    schemaVersion: core.Canonical.SOURCE_VERIFICATION_INDEX_BUCKET_SCHEMA,
    prefix,
    files,
  }) + "\n";
  indexBucketTexts.set(indexBucketPrefix + prefix + ".json", bucketText);
  topIndexBucketRows.push({
    prefix,
    sha256: hash(bucketText),
    byteLength: Buffer.byteLength(bucketText),
    fileCount: files.length,
  });
}
const topIndex = {
  schemaVersion: core.Canonical.SOURCE_VERIFICATION_TOP_INDEX_SCHEMA,
  resolverVersion: core.Canonical.RESOLVER_VERSION,
  generatedFromCatalogIndexVersion: indexVersion,
  // The version of the manifest WITHOUT the flat index and without this file (neither can be committed to by it).
  baseProjectionVersion,
  fileCount: sourceIndexRows.length,
  buckets: topIndexBucketRows,
};
const topIndexText = JSON.stringify(topIndex) + "\n";
// COMPAT: the flat index, the mixed lookup and the mixed context/UID buckets are read by Workers deployed before the
// sharded file list existed. Those Workers compute their base version as "the manifest without the flat index", which
// now also contains the top index, so everything they read must carry that version. Remove this (and the flat index,
// once the mixed lookup has moved to the sharded layout) after the Worker redeploy is confirmed.
const flatIndexBaseProjectionVersion = await core.Canonical.computeProjectionVersion(
  [...manifestFiles, { path: topIndexPath, sha256: hash(topIndexText) }],
  core.Canonical.RESOLVER_VERSION,
);

const resolvedAuthorityContext = resolvedCatalog.canonicalAuthority;
const mixedContext = {
  schemaVersion: "archive2-mixed-source-verification-context-v1",
  resolverVersion: core.Canonical.RESOLVER_VERSION,
  baseProjectionVersion: flatIndexBaseProjectionVersion,
  authority: {
    taxonomyVersion: resolvedAuthorityContext.taxonomyVersion,
    gradeCourses: resolvedAuthorityContext.gradeCourses || [],
    canonicalParents: resolvedAuthorityContext.canonicalParents || [],
    canonicalAdvancedPaths: resolvedAuthorityContext.canonicalAdvancedPaths || [],
    projectionPolicy: resolvedAuthorityContext.projectionPolicy || {},
    problemTypeKeys: [...(resolvedAuthorityContext.problemTypeKeys || [])].sort(),
    templatesByKey: Object.fromEntries(Object.entries(resolvedAuthorityContext.templatesByKey || {})
      .map(([key, row]) => [key, {
        status: row?.status || "",
        parentProblemTypeKey: row?.parentProblemTypeKey || "",
      }])
      .sort(([a], [b]) => a.localeCompare(b))),
    bindingKeys: [...(resolvedAuthorityContext.bindingKeys || [])].sort(),
  },
};
const mixedContextText = JSON.stringify(mixedContext) + "\n";
const mixedContextTarget = path.join(root, "archive", mixedContextPath);
const mixedBucketRecords = new Map(Array.from({ length: 16 }, (_, i) => [i.toString(16), []]));
for (const [uid, record] of [...mixedRecordsByUid.entries()].sort(([a], [b]) => a.localeCompare(b)))
  mixedBucketRecords.get(uid.slice("qid_v1_".length, "qid_v1_".length + 1)).push(record);
const mixedUidBucketRows = [];
for (const [prefix, records] of mixedBucketRecords) {
  const bucketPath = mixedUidBucketPrefix + prefix + ".json";
  const bucket = buildMixedUidBucket({
    schema: mixedEmitSchema,
    prefix,
    context: mixedContext,
    rows: records,
    sourceFiles: sourceIndexRows.map((row) => row.sourceFile),
  });
  const bucketText = JSON.stringify(bucket) + "\n";
  mixedUidBucketTexts.set(bucketPath, bucketText);
  mixedUidBucketRows.push({
    prefix,
    path: bucketPath,
    sha256: hash(bucketText),
    byteLength: Buffer.byteLength(bucketText),
    recordCount: records.length,
    ...(prefix === "f" ? { includesContext: true } : {}),
  });
}
const sourceIndex = {
  schemaVersion: "archive2-source-verification-index-v1",
  resolverVersion: core.Canonical.RESOLVER_VERSION,
  generatedFromCatalogIndexVersion: indexVersion,
  baseProjectionVersion: flatIndexBaseProjectionVersion,
  mixedLookup: {
    schemaVersion: mixedIndexSchemaVersion(mixedEmitSchema),
    resolverVersion: core.Canonical.RESOLVER_VERSION,
    baseProjectionVersion: flatIndexBaseProjectionVersion,
    context: {
      path: mixedContextPath,
      sha256: hash(mixedContextText),
      byteLength: Buffer.byteLength(mixedContextText),
    },
    files: mixedSourceIndexRows,
    uidBuckets: mixedUidBucketRows,
  },
  files: sourceIndexRows,
};
const sourceIndexText = JSON.stringify(sourceIndex) + "\n";
const manifestFilesWithSourceIndex = [...manifestFiles, {
  path: sourceIndexPath,
  sha256: hash(sourceIndexText),
}, {
  path: topIndexPath,
  sha256: hash(topIndexText),
}].sort((a, b) => a.path.localeCompare(b.path));
const manifest = {
  schemaVersion: "archive2-canonical-input-manifest-v1",
  resolverVersion: core.Canonical.RESOLVER_VERSION,
  generatedFromCatalogIndexVersion: indexVersion,
  projectionVersion: await core.Canonical.computeProjectionVersion(manifestFilesWithSourceIndex, core.Canonical.RESOLVER_VERSION),
  files: manifestFilesWithSourceIndex,
};
const manifestTarget = path.join(root, "archive/data/archive2-canonical-input-manifest.json");
const compactManifest = core.Canonical.encodeCompactInputManifest(manifest);
if (JSON.stringify(core.Canonical.decodeCompactInputManifest(compactManifest)) !== JSON.stringify(manifest))
  throw new Error("Canonical compact input manifest did not preserve the original manifest exactly");
const compactManifestText = JSON.stringify(compactManifest) + "\n";
const compactManifestTarget = path.join(root, "archive", core.Canonical.COMPACT_INPUT_MANIFEST_PATH);
if (packageOnly) {
  const relative = file => path.relative(root, file).split(path.sep).join('/');
  materializePackageShards({
    root,
    registeredFiles: [
      [relative(target), packedText],
      [relative(evidenceTarget), evidenceText],
      [relative(overrideIndexTarget), overrideIndexText],
      [relative(sourceIndexTarget), sourceIndexText],
      [relative(topIndexTarget), topIndexText],
      [relative(manifestTarget), JSON.stringify(manifest) + "\n"],
      [relative(compactManifestTarget), compactManifestText],
      ...[...shardTexts, ...indexBucketTexts].map(([file, text]) => ['archive/' + file, text]),
    ],
    packageFiles: [
      [relative(mixedContextTarget), mixedContextText],
      ...[...mixedSourceShardTexts, ...mixedUidBucketTexts].map(([file, text]) => ['archive/' + file, text]),
    ],
  });
} else if (process.argv.includes("--check")) {
  const actual = fs.existsSync(target)
    ? fs.readFileSync(target, "utf8").replace(/\r\n/g, "\n")
    : null;
  const expected = packedText;
  if (
    actual === null ||
    actual !== expected
  )
    throw new Error("Archive 2.0 catalog projection is stale");
  const actualEvidence = fs.existsSync(evidenceTarget)
    ? fs.readFileSync(evidenceTarget, "utf8").replace(/\r\n/g, "\n")
    : null;
  if (actualEvidence !== evidenceText)
    throw new Error("Archive 2.0 catalog evidence file is stale");
  const actualOverrideIndex = fs.existsSync(overrideIndexTarget)
    ? fs.readFileSync(overrideIndexTarget, "utf8").replace(/\r\n/g, "\n")
    : null;
  if (actualOverrideIndex !== overrideIndexText)
    throw new Error("Archive 2.0 reviewed item override index is stale");
  const actualSourceIndex = fs.existsSync(sourceIndexTarget)
    ? fs.readFileSync(sourceIndexTarget, "utf8").replace(/\r\n/g, "\n")
    : null;
  if (actualSourceIndex !== sourceIndexText)
    throw new Error("Archive 2.0 canonical source verification index is stale");
  const actualTopIndex = fs.existsSync(topIndexTarget)
    ? fs.readFileSync(topIndexTarget, "utf8").replace(/\r\n/g, "\n")
    : null;
  if (actualTopIndex !== topIndexText)
    throw new Error("Archive 2.0 canonical source verification top index is stale");
  for (const [bucketPath, expected] of indexBucketTexts) {
    const targetPath = path.join(root, "archive", bucketPath);
    const actualBucket = fs.existsSync(targetPath)
      ? fs.readFileSync(targetPath, "utf8").replace(/\r\n/g, "\n")
      : null;
    if (actualBucket !== expected)
      throw new Error(`Archive 2.0 canonical source verification index bucket is stale: ${bucketPath}`);
  }
  const actualMixedContext = fs.existsSync(mixedContextTarget)
    ? fs.readFileSync(mixedContextTarget, "utf8").replace(/\r\n/g, "\n")
    : null;
  if (actualMixedContext !== mixedContextText)
    throw new Error("Archive 2.0 canonical mixed verification context is stale");
  for (const [shardPath, expected] of shardTexts) {
    const targetPath = path.join(root, "archive", shardPath);
    const actualShard = fs.existsSync(targetPath)
      ? fs.readFileSync(targetPath, "utf8").replace(/\r\n/g, "\n")
      : null;
    if (actualShard !== expected)
      throw new Error(`Archive 2.0 canonical source verification shard is stale: ${shardPath}`);
  }
  for (const [shardPath, expected] of mixedSourceShardTexts) {
    const targetPath = path.join(root, "archive", shardPath);
    const actualShard = fs.existsSync(targetPath)
      ? fs.readFileSync(targetPath, "utf8").replace(/\r\n/g, "\n")
      : null;
    if (actualShard !== expected)
      throw new Error(`Archive 2.0 mixed source verification shard is stale: ${shardPath}`);
  }
  for (const [bucketPath, expected] of mixedUidBucketTexts) {
    const targetPath = path.join(root, "archive", bucketPath);
    const actualBucket = fs.existsSync(targetPath)
      ? fs.readFileSync(targetPath, "utf8").replace(/\r\n/g, "\n")
      : null;
    if (actualBucket !== expected)
      throw new Error(`Archive 2.0 mixed UID verification bucket is stale: ${bucketPath}`);
  }
  const actualManifest = fs.existsSync(manifestTarget)
    ? fs.readFileSync(manifestTarget, "utf8").replace(/\r\n/g, "\n")
    : null;
  if (actualManifest !== JSON.stringify(manifest) + "\n")
    throw new Error("Archive 2.0 canonical input manifest is stale");
  const actualCompactManifest = fs.existsSync(compactManifestTarget)
    ? fs.readFileSync(compactManifestTarget, "utf8").replace(/\r\n/g, "\n")
    : null;
  if (actualCompactManifest !== compactManifestText)
    throw new Error("Archive 2.0 canonical compact input manifest is stale");
} else {
  const writeOutput = (file, content) => {
    if (!sourceScope || !fs.existsSync(file) || fs.readFileSync(file, "utf8") !== content)
      fs.writeFileSync(file, content);
  };
  writeOutput(target, packedText);
  writeOutput(evidenceTarget, evidenceText);
  writeOutput(overrideIndexTarget, overrideIndexText);
  fs.mkdirSync(sourceShardDir, { recursive: true });
  fs.mkdirSync(mixedSourceShardDir, { recursive: true });
  fs.mkdirSync(mixedUidBucketDir, { recursive: true });
  fs.mkdirSync(indexBucketDir, { recursive: true });
  for (const [bucketPath, bucketText] of indexBucketTexts)
    writeOutput(path.join(root, "archive", bucketPath), bucketText);
  writeOutput(topIndexTarget, topIndexText);
  for (const [shardPath, shardText] of shardTexts)
    writeOutput(path.join(root, "archive", shardPath), shardText);
  for (const [shardPath, shardText] of mixedSourceShardTexts)
    writeOutput(path.join(root, "archive", shardPath), shardText);
  for (const [bucketPath, bucketText] of mixedUidBucketTexts)
    writeOutput(path.join(root, "archive", bucketPath), bucketText);
  writeOutput(mixedContextTarget, mixedContextText);
  writeOutput(sourceIndexTarget, sourceIndexText);
  writeOutput(manifestTarget, JSON.stringify(manifest) + "\n");
  writeOutput(compactManifestTarget, compactManifestText);
}
console.log(JSON.stringify({
  indexVersion,
  projectionVersion: manifest.projectionVersion,
  sourceShardCount: sourceIndexRows.length,
  sourceShardQuestionCount,
  mixedSourceShardCount: mixedSourceIndexRows.length,
  mixedUidBucketCount: mixedUidBucketRows.length,
  mixedLookupRecordCount: mixedRecordsByUid.size,
  mixedLookupContextBytes: Buffer.byteLength(mixedContextText),
  ...(sourceScope
    ? { sourceScope: [...selectedSources.keys()], reusedSources: exams.length - selectedSources.size }
    : { metaHint: hintStats, reviewedMiddleParent: reviewedMiddleStats }),
  ...catalog.health,
}, null, 2));
