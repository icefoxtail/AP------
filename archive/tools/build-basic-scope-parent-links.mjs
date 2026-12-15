import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';
import core from '../archive2-core.js';
import { approvedTextRevision, loadRebinds, textFingerprint } from './meta-foundation/text-binding-lib.mjs';
import sourceBank from '../archive2-source.js';
import catalogEvidence from './archive2-catalog-evidence.cjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const read = rel => fs.readFileSync(path.join(root, rel), 'utf8').replace(/^\uFEFF/, '').replace(/\r\n/g, '\n');
const sha = text => crypto.createHash('sha256').update(text).digest('hex');
const inputManifest = JSON.parse(read('archive/data/archive2-canonical-input-manifest.json'));
const authorityInputFiles = (inputManifest.files || [])
  .filter(row => ![
    'data/archive2-catalog.json',
    'data/basic-scope-parent-links.json',
    'data/archive2-source-verification-index.json',
    // The sharded file list commits to the base version these parent links feed, so it cannot be an input here.
    core.Canonical.SOURCE_VERIFICATION_TOP_INDEX_PATH,
  ].includes(row.path))
  .map(({ path: inputPath }) => ({
    path: inputPath,
    sha256: sha(inputPath.startsWith('../') ? read(inputPath.slice(3)) : read(`archive/${inputPath}`)),
  }))
  .sort((a, b) => a.path < b.path ? -1 : a.path > b.path ? 1 : 0);
const authorityInputsSha256 = sha(JSON.stringify({
  resolverVersion: inputManifest.resolverVersion || '',
  files: authorityInputFiles,
}));
const masterPath = 'docs/rules/01_CANONICAL/taxonomy/rpm-primary-v1.0/00_POLICY/CANONICAL_MASTER.json';
const masterText = read(masterPath);
const parents = core.taxonomyPaths(JSON.parse(masterText));
const canonicalParentPathKeys = new Set(parents.map(parent => core.pathKey(parent, 4)));
const projectionPolicy = JSON.parse(read('archive/data/archive2-canonical-projection-policy.json'));
const gradeCourseAllowlist = new Set((projectionPolicy.gradeCourseAllowlist || []).map(row =>
  [row.grade, row.curriculumKey, row.courseKey].join('\u0000'),
));
const dir = 'archive/data/meta-foundation/crosswalks/rpm-primary-v1.0';
const records = [], refs = [], seen = new Set();
const course = scope => ({ 수학_상: '수학(상)', 수학_하: '수학(하)' })[scope] || scope;
for (const file of fs.readdirSync(path.join(root, dir)).filter(f => f.endsWith('.json')).sort()) {
  const source = `${dir}/${file}`, text = read(source), crosswalk = JSON.parse(text);
  if (crosswalk.status !== 'ACTIVE_REFERENCE') throw new Error(`Inactive basic scope reference: ${source}`);
  refs.push({ source, sha256: sha(text) });
  const grade = file.startsWith('middle') ? `중${file.match(/middle([123])/)[1]}` : file === 'high1.json' ? '고1' : '고2';
  for (const row of crosswalk.records) {
    if (!row.standardUnitKey) continue;
    const canonical = parents.find(p => p.curriculumKey === row.curriculum &&
      core.normalizeCourseIdentity(p.courseKey) === core.normalizeCourseIdentity(course(row.scope)) &&
      p.L1 === row.rpmPath.majorUnit && p.L2 === row.rpmPath.midUnit);
    if (!canonical) throw new Error(`Unregistered RPM parent: ${source} ${row.id}`);
    const record = { grade, curriculumKey: row.curriculum, courseKey: canonical.courseKey,
      standardUnitKey: row.standardUnitKey, subUnitKey: row.subUnitKey || '',
      problemTypeKey: row.problemTypeKey || '', templateKey: row.templateKey || '',
      L1: canonical.L1, L2: canonical.L2 };
    const key = JSON.stringify(record);
    if (!seen.has(key)) { seen.add(key); records.push(record); }
  }
}
const overridesPath = 'archive/data/basic-scope-source-links.json';
const overridesText = read(overridesPath), overrides = JSON.parse(overridesText);
if (overrides.status !== 'REVIEWED_SCOPE_LINKS' || !Array.isArray(overrides.records)) throw new Error('Invalid reviewed source links');
refs.push({ source: overridesPath, sha256: sha(overridesText) });
const scopedPath = "archive/data/meta-foundation/exam-scoped/25_금당고_2학기_중간_고2_확률과통계.parent-links.json";
const scopedText = read(scopedPath), scoped = JSON.parse(scopedText);
if (scoped.schemaVersion !== 'archive2-reviewed-basic-source-links-exam-scoped-v1' ||
    scoped.status !== 'REVIEWED_SCOPE_LINKS' || scoped.recordCount !== 12 ||
    !Array.isArray(scoped.records) || scoped.records.length !== scoped.recordCount ||
    scoped.sourceArchiveFile !== "original/high/h2/2mid/25_금당고_2학기_중간_고2_확률과통계.js" ||
    scoped.records.some(record => record.sourceFile !== scoped.sourceArchiveFile))
  throw new Error('Invalid Geumdang exam-scoped reviewed parent links');
// The links are bound to each question's body (sourceBodyFingerprint: stem + choices + figure, checked per record below and
// stricter than the text-v1 stem+choices fingerprint), not to the whole-file Git blob. `expectedSourceBlobSha1` in the file is
// informational: publishing a solution figure to another question must not require a hand repin (docs/agents/metadata.md).
if (!/^[a-f0-9]{40}$/.test(scoped.expectedSourceBlobSha1 || ''))
  throw new Error('Geumdang reviewed source link blob reference malformed');
refs.push({ source: scopedPath, sha256: sha(scopedText) });
const reviewedSourceRecords = [...overrides.records, ...scoped.records];
const sourceBanks = new Map(), changedSourceLinks = [];
for (const record of reviewedSourceRecords) {
  if (!parents.some(p => p.curriculumKey === record.curriculumKey &&
    core.normalizeCourseIdentity(p.courseKey) === core.normalizeCourseIdentity(record.courseKey) && p.L1 === record.L1 && p.L2 === record.L2))
    throw new Error(`Unregistered source parent: ${record.sourceFile}#${record.sourceOrdinal}`);
  if (!/^[a-f0-9]{64}$/.test(record.sourceFingerprint)) throw new Error('Source link requires a SHA-256 fingerprint');
  if (!sourceBanks.has(record.sourceFile)) sourceBanks.set(record.sourceFile, sourceBank.evaluate(read(`archive/exams/${record.sourceFile}`), record.sourceFile));
  const question = sourceBanks.get(record.sourceFile)[record.sourceOrdinal - 1];
  const bodyFingerprint = sha(JSON.stringify({ content: question.content ?? null, choices: Array.isArray(question.choices) ? question.choices : null, image: question.image ?? null }));
  // Solver-only revisions do not invalidate a reviewed L1/L2 topic. A changed
  // statement, choice set or visual reference requires a new parent review.
  if (bodyFingerprint !== record.sourceBodyFingerprint) {
    if (scoped.records.includes(record)) throw new Error('Geumdang reviewed source fingerprint drift q' + record.sourceOrdinal);
    changedSourceLinks.push({ record, question, bodyFingerprint });
    continue;
  }
  records.push({
    ...record,
    assignmentFingerprint: bodyFingerprint,
    sourceFingerprint: await sourceBank.fingerprint(question),
  });
}
const groupsPath = 'archive/data/basic-scope-parent-groups.json', groupsText = read(groupsPath), groupData = JSON.parse(groupsText);
if (groupData.status !== 'REVIEWED_DISPLAY_GROUPS' || !Array.isArray(groupData.groups)) throw new Error('Invalid basic parent display groups');
refs.push({ source: groupsPath, sha256: sha(groupsText) });
for (const group of groupData.groups) for (const member of group.members) {
  if (!parents.some(p => p.curriculumKey === member.curriculumKey && p.courseKey === member.courseKey && p.L1 === member.L1 && p.L2 === member.L2))
    throw new Error(`Unregistered grouped parent: ${JSON.stringify(member)}`);
}
// Compile existing reviewed assignments into parent-only source links once.
// The published UI links never require L3, L4, template or difficulty fields.
const semanticLinks = records.slice();
const existingParentLinks = JSON.parse(read('archive/data/basic-scope-parent-links.json'));
const canonical = {
  ...core.Canonical,
  async loadInputBundle(fetcher, baseUrl, expectedVersion) {
    // This projection is the first generator in the canonical refresh chain.
    // Rebind the existing manifest in memory to current source bytes so a
    // master/policy advance can be projected before the catalog builder writes
    // the final manifest. The catalog builder remains the manifest authority.
    const files = inputManifest.files
      .filter(row => row.path !== 'data/archive2-source-verification-index.json' &&
        row.path !== core.Canonical.SOURCE_VERIFICATION_TOP_INDEX_PATH)
      .map(row => {
      const inputPath = row.path;
      const sourcePath = inputPath.startsWith('../')
        ? inputPath.slice(3)
        : `archive/${inputPath}`;
      const sourceText = read(sourcePath);
      return { path: inputPath, sha256: sha(sourceText) };
    });
    const manifest = {
      ...inputManifest,
      files,
      projectionVersion: await core.Canonical.computeProjectionVersion(files, inputManifest.resolverVersion),
    };
    const refreshFetcher = async url => {
      if (new URL(url).pathname.endsWith('/data/archive2-canonical-input-manifest.json'))
        return { ok: true, text: async () => JSON.stringify(manifest) };
      return fetcher(url);
    };
    const bundle = await core.Canonical.loadInputBundle(refreshFetcher, baseUrl, '');
    return {
      ...bundle,
      resources: {
        ...bundle.resources,
        'data/basic-scope-parent-links.json': {
          ...bundle.resources['data/basic-scope-parent-links.json'],
          authority: {
            ...bundle.resources['data/basic-scope-parent-links.json']?.authority,
            sha256: sha(masterText),
          },
          records: semanticLinks,
        },
      },
    };
  },
};
const window = { Archive2Core: core, Archive2Canonical: canonical };
vm.runInNewContext(read('archive/meta-foundation-runtime.js'), {
  window, document: { baseURI: 'https://basic-scope.test/archive/' }, URL, console,
  fetch: async url => {
    const relative = decodeURIComponent(new URL(url).pathname).replace(/^\/+/, '');
    const absolute = path.resolve(root, relative);
    const fromRoot = path.relative(root, absolute);
    if (fromRoot.startsWith('..') || path.isAbsolute(fromRoot) || !fs.existsSync(absolute))
      return { ok: false, status: 404, text: async () => '', json: async () => ({}) };
    const body = fs.readFileSync(absolute, 'utf8').replace(/^\uFEFF/, '').replace(/\r\n/g, '\n');
    return { ok: true, text: async () => body, json: async () => JSON.parse(body) };
  },
});
// The audit-parent rules below read metadataAssignmentEvidence (evidenceRefs, fieldStatus, ...), which the downloaded catalog no longer
// carries for most rows; readCatalog() merges the evidence file back in.
const catalog = await window.applyArchiveMetaFoundationCatalog(catalogEvidence.readCatalog({ root }));
const uniqueParent = candidates => {
  const mapped = new Map(candidates.map(link => [[link.courseKey, link.L1, link.L2].join('|'), link]));
  return mapped.size === 1 ? [...mapped.values()][0] : null;
};
// All records in a scope share the same ordered candidate list. Keep the
// grade-wide middle-school rule and ambiguity checks, even for empty courses.
const scopes = new Map();
function scopeFor(item, course) {
  const grade = item.effectiveBrowseGrade;
  const key = JSON.stringify([grade, item.curriculumKey || '', course]);
  if (!scopes.has(key)) {
    const middle = /^중[123]수학$/.test(course);
    const links = semanticLinks.filter(link =>
      link.grade === grade && (!item.curriculumKey || link.curriculumKey === item.curriculumKey) &&
      (middle || core.normalizeCourseIdentity(link.courseKey) === course));
    const methods = new Map();
    for (const link of links) {
      if (!methods.has(link.problemTypeKey)) methods.set(link.problemTypeKey, []);
      methods.get(link.problemTypeKey).push(link);
    }
    scopes.set(key, { links, methods });
  }
  return scopes.get(key);
}
const sourceParents = [];
for (const item of catalog.records) {
  let parent = core.basicScopeParent(item, semanticLinks);
  const courseKey = core.normalizeCourseIdentity(item.courseKey);
  const confirmed = item.foundationTaxonomyStatus === 'CONFIRMED' || item.metaFoundationL3Status === 'FINAL' || item.tagStatus === 'approved_semantic_review';
  if (confirmed && item.problemTypeKey) {
    const scope = scopeFor(item, courseKey);
    const methods = scope.methods.get(item.problemTypeKey);
    if (methods && !scope.links.some(link => link.L1 === item.L1 && link.L2 === item.L2) &&
        !scope.links.some(link => link.sourceFile === item.sourceFile && link.sourceOrdinal === item.sourceOrdinal)) {
      const templates = item.templateKey ? methods.filter(link => link.templateKey === item.templateKey) : [];
      parent = uniqueParent(templates.length ? templates : methods) || parent;
    }
  }
  if (parent && item.questionUid && (parent.L1 !== item.L1 || parent.L2 !== item.L2 ||
    (parent.courseKey && core.normalizeCourseIdentity(parent.courseKey) !== courseKey))) {
    sourceParents.push({ grade: item.effectiveBrowseGrade, curriculumKey: item.curriculumKey || '',
      courseKey: parent.courseKey || item.courseKey, questionUid: item.questionUid,
        sourceFingerprint: item.sourceFingerprint, assignmentFingerprint: item.assignmentFingerprint,
        metadataParent: [item.courseKey || '', item.L1 || '', item.L2 || ''],
      L1: parent.L1, L2: parent.L2 });
  }
}
const currentByUid = new Map(catalog.records.filter(item => item.questionUid).map(item => [item.questionUid, item]));
const sourceGradeByFile = catalog.canonicalAuthority?.examGradeByFile || {};
const identityByUid = catalog.canonicalAuthority?.identityByUid || {};
const gradeCourses = catalog.canonicalAuthority?.gradeCourses || [];
const sourceParentByUid = new Map(sourceParents.map(link => [link.questionUid, link]));
// A courier-registered META_PIPELINE_AUDIT may supply an exact L1/L2 from an
// evidence-bound canonical target-parent reference even when the shared
// parent table has no per-UID source link. Preserve the production source and
// materialize only a UID-bound parent row whose metadata, source identity,
// source/body fingerprints, grade/course allowlist, active canonical path,
// and audit evidence all agree.
for (const item of catalog.records) {
  const metaEvidence = item.metadataAssignmentEvidence || {};
  const fields = metaEvidence.fieldStatus || {};
  const refs = metaEvidence.evidenceRefs || [];
  const candidate = item.unverifiedTaxonomy || {};
  const curriculumKey = candidate.curriculumKey || "";
  const courseKey = candidate.courseKey || "";
  const L1 = candidate.L1 || "";
  const L2 = candidate.L2 || "";
  const registeredAudit = String(metaEvidence.metadataRevision || "").includes(":exam-meta_pipeline_audit-v2:") &&
    String(metaEvidence.metadataStatus || "").startsWith("approved_") &&
    /^approved(?:_|$)/i.test(String(fields.standardUnit || "")) &&
    /^approved(?:_|$)/i.test(String(fields.subUnit || "")) &&
    refs.some(ref => String(ref || "").includes("META_AUDIT_ATOMIC_PACKAGE_")) &&
    refs.some(ref => String(ref || "").endsWith(".source-parity.json"));
  if (!registeredAudit || item.foundationTaxonomyStatus !== "CONFIRMED" || item.identityStatus !== "VERIFIED" ||
      item.sourceStatus !== "VERIFIED" || item.sourceGradeStatus !== "VALID" || !item.questionUid ||
      !item.sourceFile || !Number.isInteger(Number(item.sourceOrdinal)) || !item.assignmentFingerprint ||
      item.assignmentFingerprint !== metaEvidence.assignmentFingerprint || !curriculumKey || !courseKey || !L1 || !L2 ||
      !gradeCourseAllowlist.has([item.sourceGrade, curriculumKey, courseKey].join("\u0000")) ||
      !canonicalParentPathKeys.has(core.pathKey({ curriculumKey, courseKey, L1, L2 }, 4))) continue;
  const link = {
    grade: item.sourceGrade,
    curriculumKey,
    courseKey,
    questionUid: item.questionUid,
    sourceFile: core.normalizeFile(item.sourceFile),
    sourceOrdinal: Number(item.sourceOrdinal),
    sourceFingerprint: metaEvidence.sourceFingerprint || item.sourceFingerprint,
    assignmentFingerprint: item.assignmentFingerprint,
    metadataParent: [courseKey, L1, L2],
    L1,
    L2,
    reason: "META_PIPELINE_AUDIT exact approved metadata + source parity + canonical parent"
  };
  const prior = sourceParentByUid.get(item.questionUid);
  if (prior && (prior.grade !== link.grade || prior.curriculumKey !== link.curriculumKey ||
      core.normalizeCourseIdentity(prior.courseKey) !== core.normalizeCourseIdentity(link.courseKey) ||
      prior.L1 !== link.L1 || prior.L2 !== link.L2))
    throw new Error(`Conflicting META_PIPELINE_AUDIT source parent: ${item.questionUid}`);
  sourceParentByUid.set(item.questionUid, { ...prior, ...link });
}
// An explicit parent correction supersedes the old UID assignment for this
// source and ordinal. The reviewed-link loop below still checks every join.
const correctedSourceLinks = new Map(records.filter(row => {
  const requestId = /^BASIC_PARENT_CORRECTION ([A-Za-z0-9][A-Za-z0-9_-]{0,100}): /.exec(row.reason || '')?.[1];
  if (!requestId) return false;
  const receipt = JSON.parse(read(`archive/data/meta-foundation/evidence/reviewed-exam-meta/v1/${requestId}.json`));
  const { assignmentFingerprint, ...overridden } = row;
  return receipt.requestId === requestId && receipt.metadataRegistrationStatus === 'BASIC_PARENT_CORRECTED' &&
    receipt.sourceArchiveFile === row.sourceFile && receipt.applied.some(entry =>
      JSON.stringify(entry.nextLink) === JSON.stringify(overridden));
}).map(row => [`${core.normalizeFile(row.sourceFile)}#${Number(row.sourceOrdinal)}`, row]));
function supersedesAssignment(reviewed, prior) {
  return reviewed && prior && (reviewed.curriculumKey !== prior.curriculumKey ||
    core.normalizeCourseIdentity(reviewed.courseKey) !== core.normalizeCourseIdentity(prior.courseKey) ||
    reviewed.L1 !== prior.L1 || reviewed.L2 !== prior.L2);
}

for (const link of existingParentLinks.sourceParents || []) {
  const reviewed = correctedSourceLinks.get(`${core.normalizeFile(link.sourceFile)}#${Number(link.sourceOrdinal)}`);
  if (reviewed?.assignmentFingerprint === link.assignmentFingerprint && supersedesAssignment(reviewed, link)) continue;
  const item = currentByUid.get(link.questionUid);
  const identity = identityByUid[link.questionUid];
  if (!item || !identity || identity.status !== 'VERIFIED') continue;
  const sourceFile = core.normalizeFile(item.sourceFile);
  const gradeEvidence = core.Canonical.resolveSourceGrade({
    registeredGrade: sourceGradeByFile[sourceFile],
    sourceFile,
    identitySourceFile: identity.sourceArchiveFile,
  });
  const currentMeta = item.metadataAssignmentEvidence || {};
  const currentMetaFields = currentMeta.fieldStatus || {};
  const currentMetaRefs = currentMeta.evidenceRefs || [];
  const currentMetaParent = item.unverifiedTaxonomy || {};
  const currentAuditParentIsAuthoritative = String(currentMeta.metadataRevision || '').includes(':exam-meta_pipeline_audit-v2:') &&
    String(currentMeta.metadataStatus || '').startsWith('approved_') &&
    /^approved(?:_|$)/i.test(String(currentMetaFields.standardUnit || '')) &&
    /^approved(?:_|$)/i.test(String(currentMetaFields.subUnit || '')) &&
    currentMetaRefs.some(ref => String(ref || '').includes('META_AUDIT_ATOMIC_PACKAGE_')) &&
    currentMetaRefs.some(ref => String(ref || '').endsWith('.source-parity.json')) &&
    canonicalParentPathKeys.has(core.pathKey({ curriculumKey: currentMetaParent.curriculumKey,
      courseKey: currentMetaParent.courseKey, L1: currentMetaParent.L1, L2: currentMetaParent.L2 }, 4));
  const canonicalParent = parents.some(parent => parent.curriculumKey === link.curriculumKey &&
    core.normalizeCourseIdentity(parent.courseKey) === core.normalizeCourseIdentity(link.courseKey) &&
    parent.L1 === link.L1 && parent.L2 === link.L2);
  const currentGradeCourse = gradeCourses.some(row => row.grade === gradeEvidence.grade &&
    row.curriculumKey === item.curriculumKey &&
    core.normalizeCourseIdentity(row.courseKey) === core.normalizeCourseIdentity(item.courseKey));
  const assignment = core.Canonical.validateBasicAssignment(item, catalog.canonicalAuthority);
  const assignmentEvidence = (catalog.canonicalAuthority.assignmentsByUid?.[link.questionUid] || [])[0];
  const approvedRebind = assignmentEvidence?.store === 'question_metadata+basic_scope_parent_links' &&
    assignmentEvidence.reviewEvidence?.reboundFromAssignmentFingerprint === link.assignmentFingerprint;
  const stillValid = gradeEvidence.status === 'VALID' &&
    gradeEvidence.grade === item.sourceGrade &&
    link.grade === item.sourceGrade &&
    (!link.assignmentFingerprint || link.assignmentFingerprint === item.assignmentFingerprint || approvedRebind) &&
    link.curriculumKey === item.curriculumKey &&
    core.normalizeCourseIdentity(link.courseKey) === core.normalizeCourseIdentity(item.courseKey) &&
    link.L1 === item.L1 && link.L2 === item.L2 &&
    (!currentAuditParentIsAuthoritative || link.L1 === currentMetaParent.L1 && link.L2 === currentMetaParent.L2) &&
    Number(identity.sourceOrdinal) === Number(item.sourceOrdinal) &&
    core.normalizeFile(identity.sourceArchiveFile) === sourceFile &&
    canonicalParent && currentGradeCourse &&
    assignment.ok;
  if (!stillValid) continue;
  const refreshedLink = {
    ...link,
    sourceFingerprint: assignmentEvidence?.reviewEvidence?.reviewedSourceFingerprint || link.sourceFingerprint,
    assignmentFingerprint: item.assignmentFingerprint,
  };
  const existing = sourceParentByUid.get(link.questionUid);
  if (existing && JSON.stringify(existing) !== JSON.stringify(refreshedLink))
    throw new Error(`Conflicting canonical source parents: ${link.questionUid}`);
  sourceParentByUid.set(link.questionUid, refreshedLink);
}
// Reviewed source links are recorded by source path and ordinal. Materialize a
// UID-level assignment only when that exact source identity, assignment-body
// fingerprint, approved metadata evidence, namespace and canonical parent all
// join. The full answer/solution fingerprint remains a separate release gate.
const itemsBySource = new Map(catalog.records.map(item =>
  [`${core.normalizeFile(item.sourceFile)}#${Number(item.sourceOrdinal)}`, item]));
// Keep the reviewed source link immutable. Only the latest approved format revision
// may bridge its exact metadata anchor to a newly computed display fingerprint.
const formatRevisions = new Map();
if (changedSourceLinks.length) {
  const rebinds = loadRebinds(root);
  for (const { record, question, bodyFingerprint } of changedSourceLinks) {
    const { sourceFile, sourceOrdinal, sourceBodyFingerprint: anchorFp } = record;
    const item = itemsBySource.get(core.normalizeFile(sourceFile) + '#' + sourceOrdinal);
    const evidence = item?.metadataAssignmentEvidence;
    if (item?.identityStatus !== 'VERIFIED' || !item.questionUid || item.assignmentFingerprint !== bodyFingerprint ||
        evidence?.questionUid !== item.questionUid || evidence.assignmentFingerprint !== anchorFp ||
        evidence.sourceFingerprint !== record.sourceFingerprint || evidence.sourceFile !== sourceFile ||
        evidence.sourceOrdinal !== sourceOrdinal) continue;
    const revision = approvedTextRevision(rebinds, { uid: item.questionUid, anchorFp,
      currentTextFp: textFingerprint(question), sourceFile, sourceOrdinal });
    if (revision?.edit !== 'format' || revision.family !== 'B' || revision.from === revision.text) continue;
    const link = { ...record, sourceBodyFingerprint: bodyFingerprint, assignmentFingerprint: bodyFingerprint,
      sourceFingerprint: await sourceBank.fingerprint(question), reboundFromAssignmentFingerprint: anchorFp };
    formatRevisions.set(link, revision);
    records.push(link);
  }
}
const reviewedLinksBySource = new Map();
for (const link of records.filter(row => row.sourceFile && row.sourceOrdinal && row.sourceBodyFingerprint)) {
  const key = `${core.normalizeFile(link.sourceFile)}#${Number(link.sourceOrdinal)}`;
  const prior = reviewedLinksBySource.get(key);
  if (prior && (prior.L1 !== link.L1 || prior.L2 !== link.L2 ||
      prior.curriculumKey !== link.curriculumKey || prior.courseKey !== link.courseKey))
    throw new Error(`Conflicting reviewed source links: ${key}`);
  reviewedLinksBySource.set(key, link);
}
for (const [sourceKey, link] of reviewedLinksBySource) {
  const item = itemsBySource.get(sourceKey);
  if (!item?.questionUid || item.identityStatus !== 'VERIFIED') continue;
  const identity = identityByUid[item.questionUid];
  const sourceFile = core.normalizeFile(item.sourceFile);
  const sourceOrdinal = Number(item.sourceOrdinal);
  const gradeEvidence = core.Canonical.resolveSourceGrade({
    registeredGrade: sourceGradeByFile[sourceFile],
    sourceFile,
    identitySourceFile: identity?.sourceArchiveFile,
  });
  const assignmentEvidence = item.metadataAssignmentEvidence || {};
  const existingAssignments = catalog.canonicalAuthority?.assignmentsByUid?.[item.questionUid] || [];
  const assignmentFingerprint = item.assignmentFingerprint;
  const bodyFingerprintMatches = Boolean(assignmentFingerprint) &&
    assignmentFingerprint === link.sourceBodyFingerprint &&
    assignmentFingerprint === link.assignmentFingerprint &&
    (assignmentFingerprint === assignmentEvidence.assignmentFingerprint ||
      (formatRevisions.get(link)?.uid === item.questionUid &&
       formatRevisions.get(link).fp === assignmentEvidence.assignmentFingerprint));
  const identityMatches = identity?.status === 'VERIFIED' &&
    core.normalizeFile(identity.sourceArchiveFile) === sourceFile &&
    Number(identity.sourceOrdinal) === sourceOrdinal &&
    assignmentEvidence.questionUid === item.questionUid &&
    core.normalizeFile(assignmentEvidence.sourceFile) === sourceFile &&
    Number(assignmentEvidence.sourceOrdinal) === sourceOrdinal;
  const metadataStatus = String(assignmentEvidence.metadataStatus || '');
  const metadataReviewed = (metadataStatus.startsWith('approved_') || metadataStatus === 'MOTHER_FINAL') &&
    /^approved(?:_|$)/i.test(String(assignmentEvidence.fieldStatus?.standardUnit || '')) &&
    ( /^approved(?:_|$)/i.test(String(assignmentEvidence.fieldStatus?.subUnit || '')) ||
      (metadataStatus === 'approved_r2e_final' && assignmentEvidence.fieldStatus?.subUnit === 'r2e_curriculum_binding') ) &&
    Array.isArray(assignmentEvidence.evidenceRefs) && assignmentEvidence.evidenceRefs.some(ref => String(ref || '').trim()) &&
    /^[a-f0-9]{64}$/i.test(String(assignmentEvidence.evidenceDigest || ''));
  const namespaceMatches = gradeEvidence.status === 'VALID' &&
    gradeEvidence.grade === link.grade && gradeEvidence.grade === item.sourceGrade &&
    gradeCourses.some(row => row.grade === gradeEvidence.grade &&
      row.curriculumKey === link.curriculumKey && row.courseKey === link.courseKey);
  const canonicalParent = parents.some(parent => parent.curriculumKey === link.curriculumKey &&
    core.normalizeCourseIdentity(parent.courseKey) === core.normalizeCourseIdentity(link.courseKey) &&
    parent.L1 === link.L1 && parent.L2 === link.L2);
  if (!bodyFingerprintMatches || !identityMatches || !metadataReviewed || !namespaceMatches ||
      !canonicalParent || !String(link.reason || '').trim()) continue;
  const replacesExisting = correctedSourceLinks.get(sourceKey) === link && existingAssignments.length === 1 &&
    existingAssignments[0].assignmentFingerprint === assignmentFingerprint &&
    supersedesAssignment(link, existingAssignments[0]);
  if (existingAssignments.length && !replacesExisting) continue;

  const metadataTaxonomy = item.unverifiedTaxonomy || {};
  const joinedLink = {
    grade: gradeEvidence.grade,
    curriculumKey: link.curriculumKey,
    courseKey: link.courseKey,
    questionUid: item.questionUid,
    sourceFile,
    sourceOrdinal,
    sourceFingerprint: assignmentEvidence.sourceFingerprint || link.sourceFingerprint,
    assignmentFingerprint,
    metadataParent: [metadataTaxonomy.courseKey || '', metadataTaxonomy.L1 || '', metadataTaxonomy.L2 || ''],
    L1: link.L1,
    L2: link.L2,
  };
  const existing = sourceParentByUid.get(item.questionUid);
  if (existing && JSON.stringify(existing) !== JSON.stringify(joinedLink) &&
      !(correctedSourceLinks.get(sourceKey) === link && existing.assignmentFingerprint === assignmentFingerprint &&
        (replacesExisting || !supersedesAssignment(link, existing))))
    throw new Error(`Conflicting canonical source parents: ${item.questionUid}`);
  sourceParentByUid.set(item.questionUid, joinedLink);
}
sourceParents.splice(0, sourceParents.length, ...sourceParentByUid.values());
const approvedScopedOrdinals = new Set(sourceParents.filter(link => link.sourceFile === scoped.sourceArchiveFile).map(link => Number(link.sourceOrdinal)));
const missingScopedOrdinals = scoped.records.map(link => Number(link.sourceOrdinal)).filter(ordinal => !approvedScopedOrdinals.has(ordinal));
if (missingScopedOrdinals.length) throw new Error('Geumdang scoped parent linkage incomplete: ' + missingScopedOrdinals.join(','));

const published = [], publishedKeys = new Set();
for (const row of records) {
  const { problemTypeKey, templateKey, ...parent } = row;
  const key = JSON.stringify(parent);
  if (!publishedKeys.has(key)) { publishedKeys.add(key); published.push(parent); }
}
const data = { schemaVersion: 'archive2-basic-scope-parent-links-v1', status: 'DERIVED_READ_ONLY',
  authority: { source: masterPath, sha256: sha(masterText) }, references: refs,
  policy: 'Basic display and selection use only L1/L2 parent links, source identity and fingerprint. L3/L4 and difficulty are optional capabilities and cannot gate basic linkage.',
  generatedAgainst: { authorityInputsSha256 }, records: published, sourceParents, groups: groupData.groups };
const output = JSON.stringify(data, null, 2) + '\n';
const target = 'archive/data/basic-scope-parent-links.json';
if (process.argv.includes('--check')) {
  if (read(target) !== output) throw new Error('Basic scope parent links are stale; rebuild them from the current crosswalks.');
} else fs.writeFileSync(path.join(root, target), output, 'utf8');
console.log(`${published.length} parent references and ${sourceParents.length} source parent links from ${refs.length} references`);
