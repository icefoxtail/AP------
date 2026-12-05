import { compared, git, inspectRow, makeReader, resolveRevision, sourcePath, validUid } from './data.mjs';
import { SHARD_DIR, shardKey } from '../../archive/tools/meta-foundation/question-metadata-format.mjs';

const FIGURES = 'archive/tools/geometry-equation/production/exam-figure-ledger/';
const HISTORICAL = 'archive/data/r2e-intake/';
const RECEIPT = 'JS_ARCHIVE_REVIEW_EVIDENCE_GATE_RECEIPT_v1';
const PHYSICAL = 'JS_ARCHIVE_PHYSICAL_REVIEW_EVIDENCE_v1';
const isHash = value => typeof value === 'string' && /^[a-f0-9]{40}$/u.test(value);
const approved = value => value?.status === 'PASS' && typeof value.evidence === 'string' && value.evidence.trim();

function legacyBlob(root, oid) {
  return isHash(oid) ? git(root, ['cat-file', 'blob', oid], { optional: true }) : null;
}

function originalLedger(source) {
  return source.startsWith('archive/exams/original/')
    ? FIGURES + source.slice('archive/exams/original/'.length, -3) + '.json' : null;
}

function figureClaim(current, view) {
  const source = view.row.source;
  const file = originalLedger(source);
  const ledger = file && current.json(file);
  const item = ledger?.items?.find(item => String(item.ord) === view.row.number);
  if (item?.state !== 'PUBLISHED' || !Array.isArray(item.figures) || !view.svgRoles.length) return null;
  const confirmed = view.svgRoles.filter(role => {
    const assets = role === 'problem' ? view.problemAssets : view.solutionAssets;
    return assets.filter(asset => asset.svg && !asset.svgDependency)
      .every(asset => item.figures.some(ref => 'archive/' + ref === asset.path));
  });
  if (!confirmed.length) return null;
  const proof = file + '#q' + view.row.number;
  const evidence = Object.fromEntries(confirmed.flatMap(role => [[role + '_visual', proof], [role + '_render', proof]]));
  return { uid: view.row.uid, source, facet: 'svg', evidence, partial: confirmed.length !== view.svgRoles.length,
    approvedRevision: item.reviewedCommit ?? null, rule: 'published-figure-ledger' };
}

function metadataClaim(row) {
  const meta = row.meta;
  if (meta?.reviewStatus !== 'reviewed_pass' || typeof meta.metadataStatus !== 'string'
      || !/^(?:approved_|MOTHER_FINAL)/u.test(meta.metadataStatus) || /partial|gap|hold/u.test(meta.metadataStatus)
      || !Array.isArray(meta.approvalEvidence) || !meta.approvalEvidence.some(ref => typeof ref === 'string' && ref.trim())) return null;
  return { uid: row.uid, source: row.source, facet: 'meta',
    evidence: { classification: SHARD_DIR + '/' + shardKey(meta.sourceArchiveFile) + '#' + row.uid },
    approvedRevision: meta.reviewedCommit ?? meta.approvalCommit ?? null,
    at: meta.reviewedAt ?? null, rule: 'reviewed-archive-meta' };
}

function numberMap(rows) {
  const byNumber = new Map();
  for (const row of rows) byNumber.set(row.number, byNumber.has(row.number) ? null : row);
  return byNumber;
}

function receiptClaims({ root, current, scope, unresolved }) {
  const listing = git(root, ['ls-files', '-z', '--', HISTORICAL], { optional: true })?.toString('utf8') ?? '';
  const receipts = listing.split('\0').filter(file => /\.review[12]\.validator\.json$/u.test(file));
  const result = [];
  for (const file of receipts) {
    const receipt = current.json(file);
    if (receipt?.schemaVersion !== RECEIPT || receipt.result?.ok !== true) continue;
    const oldEvidence = legacyBlob(root, receipt.physicalEvidenceGitBlob);
    const finalBytes = legacyBlob(root, receipt.finalArtifactSha);
    if (!oldEvidence) { unresolved.push({ file, code: 'LEGACY_RECEIPT_BLOB_UNAVAILABLE' }); continue; }
    const evidence = JSON.parse(oldEvidence.toString('utf8').replace(/^\uFEFF/, ''));
    if (evidence.schemaVersion !== PHYSICAL || evidence.stage !== receipt.stage
        || evidence.finalArtifactGitBlob !== receipt.finalArtifactSha || typeof evidence.examPath !== 'string'
        || (receipt.stage === 'R1' ? evidence.independence?.createReceiptUsedAsAuthority !== false
          : evidence.independence?.blindDecisionFrozenBeforeR1Compare !== true)) {
      unresolved.push({ file, code: 'LEGACY_RECEIPT_BINDING_UNRESOLVED' }); continue;
    }
    const source = sourcePath(evidence.examPath);
    if (!scope.has(source)) continue;
    if (!current.read(source)) { unresolved.push({ file, source, code: 'LEGACY_SOURCE_MISSING' }); continue; }
    const oldRef = receipt.validationSurfaceCommit ?? receipt.workflowHeadSha;
    let revision = oldRef && resolveRevision(root, oldRef, true);
    if (finalBytes && !revision) {
      // A validation run's commit may have been pruned. Locate the identical published source if it is in main history.
      const commit = git(root, ['log', '-1', '--format=%H', '--find-object=' + receipt.finalArtifactSha,
        'refs/remotes/origin/main', '--', source], { optional: true })?.toString('utf8').trim();
      if (commit && git(root, ['cat-file', 'blob', commit + ':' + source], { optional: true })?.equals(finalBytes)) revision = commit;
    }
    const currentRows = current.exam(source).rows;
    const located = !finalBytes && revision && git(root, ['rev-parse', '--verify', revision + ':' + source],
      { optional: true })?.toString('utf8').trim() === receipt.finalArtifactSha;
    // Some candidates survive as Git blobs after their validation commits were pruned.
    // Keep their actual reviewed text. If no asset revision survives, the available
    // assets are the migration baseline and the entry is marked accordingly.
    const old = finalBytes || located
      ? makeReader(root, revision || null, finalBytes ? new Map([[source, finalBytes]]) : new Map(), current.identityMap()) : null;
    const historicalRows = old && (finalBytes || old.read(source)) ? old.exam(source).rows : null;
    if (!historicalRows && Number(evidence.questionCount) !== currentRows.length) {
      unresolved.push({ file, source, code: 'LEGACY_BASELINE_DENOMINATOR_CHANGED' });
      continue;
    }
    const currentByNumber = numberMap(currentRows);
    const historicalByNumber = numberMap(historicalRows ?? currentRows);
    for (const q of evidence.questionRows ?? []) {
      const now = currentByNumber.get(String(q.qid));
      const was = historicalByNumber.get(String(q.qid));
      if (!validUid(now?.uid) || now.identityConflict || was?.identityConflict || was?.uid !== now.uid) {
        unresolved.push({ file, source, qid: q.qid, code: 'LEGACY_UID_UNRESOLVED' }); continue;
      }
      const facet = receipt.stage === 'R1' ? 'item' : 'solution';
      if (facet === 'item' && (!approved(q.answerMath) || !approved(q.sourceExact) || !approved(q.runtimeString))) continue;
      if (facet === 'solution' && (!approved(q.solutionMath) || !approved(q.smallBoard) || !approved(q.curriculum))) continue;
      const view = historicalRows ? inspectRow(old, was) : null;
      if (view?.issues.some(issue => facet === 'solution' || issue.role === 'problem')) {
        unresolved.push({ uid: now.uid, facet, file, code: 'LEGACY_ASSET_UNAVAILABLE' }); continue;
      }
      const ref = 'git:' + receipt.physicalEvidenceGitBlob + '#q' + q.qid;
      result.push({ uid: now.uid, facet, source, ...(view && {
        approvedBasis: { snapshot: compared(view, facet) }, currentAssetBaseline: !revision,
      }),
        evidence: facet === 'item' ? { blind_answer: ref, item_review: ref }
          : { solution_review: ref, curriculum: ref }, rule: 'r2e-physical-review' });
    }
  }
  return result;
}

export function legacyPasses({ root, current, sources = [], input, existing }) {
  if (!Array.isArray(input)) throw new Error('LEGACY_PASS_ARRAY_REQUIRED');
  const explicit = input.map(claim => {
    if (claim?.result !== 'PASS' || !validUid(claim.uid)) throw new Error('LEGACY_PASS_REQUIRED');
    return { ...claim, source: sourcePath(claim.source), approvedRevision: claim.revision ?? null, approvedBasis: null, partial: false };
  });
  const scope = new Set(sources.map(sourcePath));
  for (const claim of explicit) scope.add(claim.source);
  if (existing) {
    for (const row of current.identity()) scope.add(sourcePath(row.sourceArchiveFile));
  }
  if (!scope.size) throw new Error('LEGACY_SOURCE_OR_EXISTING_REQUIRED');
  const unresolved = [];
  const rows = [...explicit, ...receiptClaims({ root, current, scope, unresolved })];
  for (const source of scope) {
    if (!current.read(source)) {
      unresolved.push({ source, code: 'SOURCE_MISSING' });
      continue;
    }
    let exam;
    try { exam = current.exam(source); }
    catch (error) { unresolved.push({ source, code: 'JS_LOAD', detail: error.message }); continue; }
    const ledger = originalLedger(source);
    const published = new Set((ledger && current.json(ledger)?.items || [])
      .filter(item => item.state === 'PUBLISHED' && item.figures?.length).map(item => String(item.ord)));
    for (const row of exam.rows) {
      if (!validUid(row.uid) || row.identityConflict) {
        if (metadataClaim(row) || published.has(row.number)) unresolved.push({ source, number: row.number, code: 'LEGACY_UID_UNRESOLVED' });
        continue;
      }
      const meta = metadataClaim(row);
      if (meta) rows.push(meta);
      if (published.has(row.number)) {
        const view = inspectRow(current, row);
        const figure = figureClaim(current, view);
        if (figure) rows.push(figure);
        else if (view.svgRoles.length) unresolved.push({ uid: row.uid, facet: 'svg', code: 'PUBLISHED_ROLES_UNCONFIRMED' });
      }
    }
  }
  return { rows, unresolved };
}
