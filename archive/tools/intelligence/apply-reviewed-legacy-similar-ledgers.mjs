import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { canonicalJson, safePath } from '../pipeline-core/canonical.mjs';
import { questionMetadataText, writeMetadataText } from '../meta-foundation/question-metadata-format.mjs';

const archive = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const repo = path.resolve(archive, '..');
const ledgerDir = path.join(archive, 'data/legacy-similar-reviewed');
const identityPath = path.join(archive, 'data/question_identity_map.json');
const metadataPath = path.join(archive, 'data/question_metadata.json');
const sourceLinksPath = path.join(archive, 'data/basic-scope-source-links.json');
const sha = (s) => crypto.createHash('sha256').update(s).digest('hex');
const json = (p) => JSON.parse(fs.readFileSync(p, 'utf8'));
const pathOf = (x) => String(x || '').replace(/\\/g, '/');
const sourceHash = (q) => sha(JSON.stringify({
  content: q.content ?? null, choices: Array.isArray(q.choices) ? q.choices : null,
  answer: q.answer ?? null, solution: q.solution ?? null, image: q.image ?? null,
}));
const bodyHash = (q) => sha(JSON.stringify({
  content: q.content ?? null, choices: Array.isArray(q.choices) ? q.choices : null,
  image: q.image ?? null,
}));
const gitBlob = (content) => crypto.createHash('sha1')
  .update('blob ' + Buffer.byteLength(content) + '\0').update(content).digest('hex');
const requireAssert = (cond, reason) => { if (!cond) throw new Error('LEGACY_REVIEW_BIND_FAIL: ' + reason); };
const normalized = (v) => JSON.stringify(v);
const rebindDir = path.join(archive, 'data/legacy-similar-visual-rebind');
const visualFields = new Set(['image', 'imageSize', 'visualAsset']);
const solutionFields = new Set(['solution', 'solutionImage', 'solutionImageRef', 'solutionImageAlt',
  'solutionImageCaption', 'solutionImageSize', 'solutionImageLayout', 'solutionPlanRef', 'solutionFigureSvg']);

function loadQuestions(code, sourceFile) {
  const scope = { window: {}, console: { log() {}, warn() {}, error() {} } };
  vm.runInNewContext(code.toString('utf8'), scope, { filename: sourceFile, timeout: 3000 });
  const questions = scope.window.questionBank;
  return Array.isArray(questions) ? JSON.parse(JSON.stringify(questions)) : null;
}

function protectedQuestion(question) {
  return Object.fromEntries(Object.entries(question).filter(([key]) => !visualFields.has(key)).map(([key, value]) => {
    if (key !== 'visualSpec' || !value || typeof value !== 'object') return [key, value];
    const { assetRef, ...protectedSpec } = value;
    return [key, protectedSpec];
  }));
}

export function verifyVisualRebindQuestions(ledger, oldQuestions, questions, figureRows, readAsset) {
  requireAssert(Array.isArray(oldQuestions) && oldQuestions.length === questions.length,
    'visual rebind question count ' + ledger.sourceFile);
  const figures = new Map();
  for (const figure of figureRows) {
    requireAssert(Number.isSafeInteger(figure?.qid) && !figures.has(figure.qid),
      'visual rebind unique qid ' + ledger.sourceFile);
    requireAssert(typeof figure.assetSha256 === 'string' && /^[a-f0-9]{64}$/.test(figure.assetSha256),
      'visual rebind asset digest q' + figure.qid);
    figures.set(figure.qid, figure);
  }
  const reviewedQids = new Set(figures.keys());
  for (const [index, question] of questions.entries()) {
    const previous = oldQuestions[index];
    const reviewed = ledger.questions[index];
    const figure = figures.get(Number(reviewed.qid));
    verifyVisualRebindQuestion(ledger, previous, question, reviewed, figure, readAsset);
    if (figure) figures.delete(Number(reviewed.qid));
  }
  requireAssert(figures.size === 0, 'visual rebind unknown qid ' + ledger.sourceFile);
  return reviewedQids;
}

function verifyVisualRebindQuestion(ledger, previous, question, reviewed, figure, readAsset) {
  requireAssert(sourceHash(previous) === reviewed.sourceFingerprint &&
    bodyHash(previous) === reviewed.sourceBodyFingerprint, 'visual rebind old reviewed fingerprint q' + reviewed.qid);
  if (!figure) {
    requireAssert(canonicalJson(previous) === canonicalJson(question), 'unlisted visual rebind q' + reviewed.qid);
    return;
  }
  requireAssert(canonicalJson(protectedQuestion(previous)) === canonicalJson(protectedQuestion(question)),
    'visual rebind protected fields q' + reviewed.qid);
  requireAssert(typeof figure.assetSha256 === 'string' && /^[a-f0-9]{64}$/.test(figure.assetSha256),
    'visual rebind asset digest q' + reviewed.qid);
  const expectedFolder = 'assets/images/' + path.posix.basename(ledger.sourceFile, '.js') + '/';
  requireAssert(typeof question.image === 'string' && question.image.startsWith(expectedFolder) &&
    question.image.endsWith('.svg') && !question.image.slice(expectedFolder.length).includes('/') &&
    previous.image !== question.image && figure.asset === question.image &&
    (!Object.hasOwn(question, 'visualAsset') || question.visualAsset === question.image) &&
    (!Object.hasOwn(question.visualSpec ?? {}, 'assetRef') || question.visualSpec.assetRef === question.image),
    'visual rebind SVG reference q' + reviewed.qid);
  let assetBytes;
  try {
    assetBytes = readAsset(figure.asset);
  } catch (error) {
    if (error?.code !== 'ENOENT') throw error;
    requireAssert(false, 'visual rebind asset missing q' + reviewed.qid);
  }
  requireAssert(sha(assetBytes) === figure.assetSha256, 'visual rebind asset bytes q' + reviewed.qid);
}

export function verifyVisualRebindItems(ledger, oldQuestions, questions, figureRows, readAsset) {
  requireAssert(Array.isArray(oldQuestions) && oldQuestions.length === questions.length,
    'visual rebind question count ' + ledger.sourceFile);
  const figures = new Map();
  for (const figure of figureRows) {
    requireAssert(Number.isSafeInteger(figure?.qid) && !figures.has(figure.qid),
      'visual rebind unique qid ' + ledger.sourceFile);
    figures.set(figure.qid, figure);
  }
  const reviewedQids = new Set(figures.keys());
  const invalidQids = new Map();
  for (const [index, question] of questions.entries()) {
    const reviewed = ledger.questions[index];
    const qid = Number(reviewed?.qid);
    try {
      verifyVisualRebindQuestion(ledger, oldQuestions[index], question, reviewed, figures.get(qid), readAsset);
    } catch (error) {
      if (!String(error.message).startsWith('LEGACY_REVIEW_BIND_FAIL:')) throw error;
      invalidQids.set(qid, error.message);
    }
    if (figures.has(qid)) figures.delete(qid);
  }
  requireAssert(figures.size === 0, 'visual rebind unknown qid ' + ledger.sourceFile);
  return { reviewedQids, invalidQids };
}

function withoutSolution(question) {
  return Object.fromEntries(Object.entries(question).filter(([key]) => !solutionFields.has(key)));
}

export function compareApprovedSnapshotToCurrent(approvedQuestions, questions) {
  requireAssert(Array.isArray(approvedQuestions) && approvedQuestions.length === questions.length,
    'visual rebind approved snapshot question count');
  const invalidQids = new Map();
  for (const [index, question] of questions.entries()) {
    const approved = approvedQuestions[index];
    if (canonicalJson(approved) === canonicalJson(question)) continue;
    const qid = Number(approved?.id) || index + 1;
    if (canonicalJson(withoutSolution(approved)) === canonicalJson(withoutSolution(question))) continue;
    invalidQids.set(qid, `visual rebind changed reviewed question fields q${qid}`);
  }
  return invalidQids;
}

export function processReviewedLedgerRows(rows, sourceFile, validateRow, { stopOnItemFailure = false } = {}) {
  const checks = [];
  for (const row of rows) {
    try {
      validateRow(row);
      checks.push({ status: 'pass', uid: row.questionUid, asset: 'archive/exams/' + sourceFile,
        role: 'metadata', code: 'LEGACY_REVIEW_BIND_FAIL', sourceQid: Number(row.qid) });
    } catch (error) {
      if (stopOnItemFailure) throw error;
      const message = String(error?.message || error);
      if (!message.startsWith('LEGACY_REVIEW_BIND_FAIL:')) throw error;
      checks.push({ status: 'fail', uid: row.questionUid, asset: 'archive/exams/' + sourceFile,
        role: 'metadata', code: 'LEGACY_REVIEW_BIND_FAIL', sourceQid: Number(row.qid),
        location: message.slice('LEGACY_REVIEW_BIND_FAIL:'.length).trim() });
    }
  }
  return checks;
}

function readPriorVisualFingerprints(commit, receiptPath, name, ledger, oldQuestions) {
  const fingerprints = new Map();
  if (commit === undefined) return fingerprints;
  requireAssert(/^[a-f0-9]{40}$/.test(commit), 'prior visual rebind commit ' + name);
  execFileSync('git', ['merge-base', '--is-ancestor', commit, 'HEAD'], { cwd: repo, stdio: 'ignore' });
  const readAtCommit = file => execFileSync('git', ['show', commit + ':' + file], { cwd: repo, maxBuffer: 8 * 1024 * 1024 });
  const prior = JSON.parse(readAtCommit(path.relative(repo, receiptPath).replaceAll('\\', '/')).toString('utf8'));
  const priorCode = readAtCommit('archive/exams/' + ledger.sourceFile);
  requireAssert(prior.schemaVersion === 'JS_ARCHIVE_LEGACY_SIMILAR_VISUAL_REBIND_V1' &&
    prior.sourceFile === ledger.sourceFile && prior.reviewLedger === name &&
    prior.previousGitBlobSha === ledger.sourceGitBlobSha && prior.currentGitBlobSha === gitBlob(priorCode) &&
    Array.isArray(prior.figures) && prior.figures.length > 0, 'prior visual rebind receipt ' + name);
  const priorQuestions = loadQuestions(priorCode, ledger.sourceFile);
  const qids = verifyVisualRebindQuestions(ledger, oldQuestions, priorQuestions, prior.figures,
    asset => readAtCommit('archive/' + asset));
  for (const qid of qids) {
    const q = priorQuestions[qid - 1];
    fingerprints.set(qid, { source: sourceHash(q), body: bodyHash(q) });
  }
  return fingerprints;
}

export function verifyAnswerCorrectionQuestions(before, after, qid) {
  requireAssert(Array.isArray(before) && Array.isArray(after) && before.length === after.length &&
    Number.isSafeInteger(qid) && qid > 0 && qid <= before.length &&
    Number(before[qid - 1].id) === qid &&
    typeof before[qid - 1].answer === 'string' && typeof after[qid - 1].answer === 'string' &&
    before[qid - 1].answer !== after[qid - 1].answer, 'reviewed answer correction q' + qid);
  for (const [index, previous] of before.entries()) {
    const expected = index === qid - 1 ? { ...previous, answer: after[index].answer } : previous;
    requireAssert(canonicalJson(expected) === canonicalJson(after[index]),
      'answer correction changed another field q' + (index + 1));
  }
}

// A reviewed ledger may have caught up with the approved correction. It can
// name either side of that exact transition, never a third answer. The caller
// also verifies the historical blobs, unchanged question fields and UID.
export function matchesReviewedAnswer(current, reviewed, correction) {
  if (!correction) return current === reviewed;
  return typeof correction.correctedAnswer === 'string' &&
    current === correction.correctedAnswer &&
    (reviewed === current || reviewed === correction.previousAnswer);
}

function readAnswerCorrection(correction, ledger, code, questions) {
  const { commit, qid } = correction || {};
  requireAssert(typeof commit === 'string' && /^[a-f0-9]{40}$/.test(commit), 'reviewed answer correction commit');
  execFileSync('git', ['merge-base', '--is-ancestor', commit, 'HEAD'], { cwd: repo, stdio: 'ignore' });
  const readSourceAt = ref => execFileSync('git', ['show', ref + ':archive/exams/' + ledger.sourceFile],
    { cwd: repo, maxBuffer: 8 * 1024 * 1024 });
  requireAssert(readSourceAt(commit).equals(code), 'reviewed answer correction source bytes');
  const beforeCode = readSourceAt(commit + '^');
  const before = loadQuestions(beforeCode, ledger.sourceFile);
  verifyAnswerCorrectionQuestions(before, questions, qid);
  return { qid, before, beforeBlob: gitBlob(beforeCode), previousAnswer: before[qid - 1].answer };
}

export function readVisualRebind(name, ledger, code, questions) {
  const receiptPath = path.join(rebindDir, name.replace(/\.review\.json$/, '.json'));
  if (!fs.existsSync(receiptPath)) return null;
  let receipt;
  try {
    receipt = json(receiptPath);
  } catch (error) {
    if (!(error instanceof SyntaxError)) throw error;
    requireAssert(false, 'malformed visual rebind receipt ' + name);
  }
  requireAssert(receipt?.schemaVersion === 'JS_ARCHIVE_LEGACY_SIMILAR_VISUAL_REBIND_V1' &&
    receipt.sourceFile === ledger.sourceFile && receipt.reviewLedger === name &&
    receipt.previousGitBlobSha === ledger.sourceGitBlobSha &&
    Array.isArray(receipt.figures) &&
    receipt.figures.length > 0, 'visual rebind receipt ' + name);
  requireAssert(/^[a-f0-9]{40}$/.test(ledger.sourceGitBlobSha), 'reviewed Git blob ' + name);
  const oldCode = execFileSync('git', ['cat-file', 'blob', ledger.sourceGitBlobSha], { cwd: repo, maxBuffer: 8 * 1024 * 1024 });
  requireAssert(gitBlob(oldCode) === ledger.sourceGitBlobSha, 'reviewed source bytes ' + name);
  const oldQuestions = loadQuestions(oldCode, ledger.sourceFile);
  requireAssert(/^[a-f0-9]{40}$/.test(receipt.currentGitBlobSha), 'visual rebind snapshot blob ' + name);
  const approvedCode = execFileSync('git', ['cat-file', 'blob', receipt.currentGitBlobSha], { cwd: repo, maxBuffer: 8 * 1024 * 1024 });
  requireAssert(gitBlob(approvedCode) === receipt.currentGitBlobSha, 'visual rebind snapshot bytes ' + name);
  const visualSnapshotQuestions = loadQuestions(approvedCode, ledger.sourceFile);
  // The visual receipt binds the pre-correction snapshot. A separate answer-correction receipt binds the
  // correction commit, so later solution-only edits can be compared to that approved per-question state.
  if (receipt.answerCorrection !== undefined) {
    requireAssert(typeof receipt.answerCorrection?.commit === 'string' &&
      /^[a-f0-9]{40}$/.test(receipt.answerCorrection.commit), 'reviewed answer correction commit');
  }
  const correctionCode = receipt.answerCorrection === undefined ? null :
    execFileSync('git', ['show', receipt.answerCorrection.commit + ':archive/exams/' + ledger.sourceFile],
      { cwd: repo, maxBuffer: 8 * 1024 * 1024 });
  const correctionQuestions = correctionCode && loadQuestions(correctionCode, ledger.sourceFile);
  const correction = receipt.answerCorrection === undefined ? null :
    readAnswerCorrection(receipt.answerCorrection, ledger, correctionCode, correctionQuestions);
  requireAssert(!correction || correction.beforeBlob === receipt.currentGitBlobSha,
    'visual rebind answer correction snapshot ' + name);
  const approvedQuestions = correctionQuestions ?? visualSnapshotQuestions;
  const verified = verifyVisualRebindItems(ledger, oldQuestions, visualSnapshotQuestions, receipt.figures,
    asset => fs.readFileSync(safePath(archive, asset)));
  const reviewedQids = verified.reviewedQids;
  requireAssert(!correction || !reviewedQids.has(correction.qid), 'answer correction overlaps figure rebind ' + name);
  const priorFingerprints = readPriorVisualFingerprints(receipt.priorVisualRebindCommit, receiptPath, name, ledger, oldQuestions);
  const answerCorrection = correction && {
    qid: correction.qid, previousAnswer: correction.previousAnswer,
    correctedAnswer: approvedQuestions[correction.qid - 1].answer,
  };
  const invalidQids = new Map([...verified.invalidQids, ...compareApprovedSnapshotToCurrent(approvedQuestions, questions)]);
  const approvedFingerprints = new Map([...reviewedQids, ...(correction ? [correction.qid] : [])].map(qid => {
    const q = approvedQuestions[qid - 1];
    return [qid, { source: sourceHash(q), body: bodyHash(q) }];
  }));
  return { reviewedQids, priorFingerprints, approvedFingerprints, answerCorrection, invalidQids,
    evidenceRef: path.relative(repo, receiptPath).replaceAll('\\', '/') };
}
function verifyMaster(row, master, taxonomy, bindings, conditions) {
  const scope = master.records.find((r) => r.curriculum === row.rpmCurriculum &&
    r.scope === row.rpmCourse && r.majorUnit === row.rpmL1 && r.midUnit === row.rpmL2);
  requireAssert(scope, 'RPM_L1_L2 q' + row.qid);
  const L3 = scope.concepts.find((r) => r.concept === row.rpmL3);
  requireAssert(L3, 'RPM_L3 q' + row.qid);
  const L4 = row.rpmL4 ? L3.problemTypes.find((r) => r.problemType === row.rpmL4) : null;
  if (row.rpmL4) requireAssert(L4, 'RPM_L4 q' + row.qid);
  else requireAssert(row.metaDebt.includes('NO_EQUIVALENT_RPM_L4'), 'RPM_L4 HOLD evidence q' + row.qid);
  if (row.problemTypeKey) {
    requireAssert(taxonomy.problemTypes.some((r) => r.problemTypeKey === row.problemTypeKey), 'PT master q' + row.qid);
    requireAssert(bindings.bindings.some((r) => r.curriculum === row.rpmCurriculum &&
      r.standardUnitKey === row.standardUnitKey && r.subUnitKey === row.subUnitKey &&
      r.problemTypeKey === row.problemTypeKey), 'PT curriculum binding q' + row.qid);
    requireAssert(taxonomy.templates.some((r) => r.templateKey === row.templateKey &&
      r.parentProblemTypeKey === row.problemTypeKey), 'TPL parent q' + row.qid);
  } else requireAssert(!row.templateKey && row.metaDebt.includes('NO_VERIFIED_PT_TPL_BINDING'), 'PT HOLD q' + row.qid);
  for (const key of row.conditionKeys || []) requireAssert(conditions.conditions.some((r) => r.conditionKey === key), 'condition q' + row.qid);
  requireAssert(Array.isArray(row.crossConceptKeys), 'cross concept array q' + row.qid);
  requireAssert(Number.isInteger(row.independentDifficulty1to5) &&
    row.independentDifficulty1to5 >= 1 && row.independentDifficulty1to5 <= 5, 'difficulty q' + row.qid);
  // Only a fully reviewed canonical RPM L4 may supply its scope/selectability.
  // Do not infer a selectable L4 for an explicit NO_EQUIVALENT_RPM_L4 debt.
  return L4 ? {
    curriculumApplicability: L4.curriculumApplicability || L3.curriculumApplicability || scope.curriculumApplicability,
    defaultSelectable: L4.defaultSelectable ?? L3.defaultSelectable ?? scope.defaultSelectable,
  } : {};
}
// The 2026-12-09 solution repair was registered between the frozen review
// and the removal of student-facing editorial labels. Verify that intermediate
// version from its immutable Git object, without rewriting the sealed review.
function verifyPriorSolution({ row, sourceFile, q, id, meta, contentFingerprint }) {
  const previousBlob = '55b97b6ff5e6d09714e39d43e8943f36ad29c2e8';
  if (sourceFile !== 'similar/high/h1/2final/25_팔마고_2학기_기말_고1_유사.js' ||
      row.sourceOrdinal !== 20 || Number(row.qid) !== 20 ||
      row.questionUid !== 'qid_v1_ba5e09e788a76847098655adabb4d03f01961023bb25f0ae04aa22ba8e8b3a5f' ||
      meta.sourceFingerprint !== id.sourceFingerprint ||
      meta.contentFingerprint !== contentFingerprint ||
      row.sourceBodyFingerprint !== contentFingerprint) return false;
  const bytes = execFileSync('git', ['cat-file', 'blob', previousBlob], { cwd: repo, maxBuffer: 8 * 1024 * 1024 });
  requireAssert(gitBlob(bytes) === previousBlob, 'solution predecessor bytes q20');
  const prior = loadQuestions(bytes, sourceFile)?.[row.sourceOrdinal - 1];
  return Boolean(prior && prior.answer === row.independentAnswer &&
    bodyHash(prior) === contentFingerprint && sourceHash(prior) === id.sourceFingerprint &&
    normalized({ ...prior, solution: q.solution }) === normalized(q) &&
    prior.solution.replace(/^\[키포인트\] /, '').replace(/\n정석 풀이:\r?\n/, '\n') === q.solution);
}


export function applyReviewedLegacySimilarLedgers({ prepareSourceLinksFor } = {}) {
  if (!fs.existsSync(ledgerDir)) return { status: 'NO_LEDGER' };
  const files = fs.readdirSync(ledgerDir).filter((x) => x.endsWith('.review.json')).sort();
  if (!files.length) return { status: 'NO_LEDGER' };
  if (prepareSourceLinksFor !== undefined) requireAssert(files.includes(prepareSourceLinksFor), 'unknown source link preparation target');
  const originalIdentityText = fs.readFileSync(identityPath, 'utf8');
  const originalMetadataText = fs.readFileSync(metadataPath, 'utf8');
  const identity = JSON.parse(originalIdentityText), metadata = JSON.parse(originalMetadataText);
  const sourceLinks = json(sourceLinksPath);
  requireAssert(sourceLinks.status === 'REVIEWED_SCOPE_LINKS' && Array.isArray(sourceLinks.records), 'reviewed basic source links');
  const sourceLinksByItem = new Map();
  for (const link of sourceLinks.records) {
    const key = pathOf(link.sourceFile) + '#' + Number(link.sourceOrdinal);
    const matches = sourceLinksByItem.get(key) ?? [];
    matches.push(link);
    sourceLinksByItem.set(key, matches);
  }
  let sourceLinksUpdated = false;
  const identityByUid = new Map(identity.records.map((r) => [r.questionUid, r]));
  const metadataByUid = new Map(metadata.records.map((r) => [r.questionUid, r]));
  const master = json(path.join(repo, 'docs/rules/01_CANONICAL/taxonomy/rpm-primary-v1.0/00_POLICY/CANONICAL_MASTER.json'));
  const taxonomy = json(path.join(archive, 'data/meta-foundation/compiled/taxonomy_registry.json'));
  const bindings = json(path.join(archive, 'data/meta-foundation/compiled/curriculum_bindings.json'));
  const conditions = json(path.join(archive, 'data/meta-foundation/compiled/condition_registry.json'));
  const touched = new Set();
  let updated = 0;
  const checks = [];
  for (const name of files) {
    if (prepareSourceLinksFor !== undefined && name !== prepareSourceLinksFor) continue;
    const ledger = json(path.join(ledgerDir, name));
    requireAssert(ledger.schemaVersion === 'JS_ARCHIVE_LEGACY_SIMILAR_TARGET_REVIEW_V1' &&
      ledger.preserveUid === true && ledger.regenerateQid9 === false &&
      Array.isArray(ledger.questions) && ledger.questions.length === (Number.isInteger(ledger.expectedQuestionCount) ? ledger.expectedQuestionCount : 22), 'ledger contract ' + name);
    const sourceFile = pathOf(ledger.sourceFile);
    requireAssert(sourceFile.startsWith('similar/') && !sourceFile.includes('..'), 'source path ' + name);
    const code = fs.readFileSync(path.join(archive, 'exams', sourceFile));
    const questions = loadQuestions(code, sourceFile);
    requireAssert(Array.isArray(questions) && questions.length === ledger.questions.length, 'question count ' + name);
    requireAssert(ledger.questions.every((row, i) => Number(row.qid) === i + 1 &&
      Number(row.sourceOrdinal) === i + 1), 'ordinal exact order ' + name);
    let rebind, receiptFailure;
    try {
      rebind = readVisualRebind(name, ledger, code, questions);
    } catch (error) {
      const prefix = 'LEGACY_REVIEW_BIND_FAIL: ';
      const bindingFailure = String(error?.message).startsWith(prefix);
      const historyUnavailable = error instanceof SyntaxError || Number.isInteger(error?.status) && error.status > 0;
      if (prepareSourceLinksFor !== undefined || !(bindingFailure || historyUnavailable)) throw error;
      // Rows that still match the original review do not depend on the later visual receipt.
      receiptFailure = bindingFailure ? error.message.slice(prefix.length) : 'visual rebind historical evidence unavailable ' + name;
    }
    for (const row of ledger.questions) {
      requireAssert(!touched.has(row.questionUid), 'duplicate UID ' + row.questionUid);
      touched.add(row.questionUid);
    }
    const ledgerChecks = processReviewedLedgerRows(ledger.questions, sourceFile, (row) => {
      const qid = Number(row.qid);
      const visualFailure = rebind?.invalidQids.get(qid);
      requireAssert(!visualFailure, visualFailure || 'reviewed visual snapshot changed q' + qid);
      const visualRebind = rebind?.reviewedQids.has(Number(row.qid)) ? rebind.evidenceRef : null;
      const answerCorrection = rebind?.answerCorrection?.qid === Number(row.qid) ? rebind.answerCorrection : null;
      const approvalRebind = answerCorrection ? rebind.evidenceRef : visualRebind;
      const q = questions[row.sourceOrdinal - 1];
      const id = identityByUid.get(row.questionUid), meta = metadataByUid.get(row.questionUid);
      requireAssert(id && meta && q && Number(q.id) === Number(row.qid) &&
        pathOf(id.sourceArchiveFile) === sourceFile && pathOf(meta.sourceArchiveFile) === sourceFile &&
        Number(id.sourceOrdinal) === row.sourceOrdinal &&
        Number(meta.sourceOrdinal) === row.sourceOrdinal, 'existing UID/sourceQid/provenance q' + row.qid);
      requireAssert(matchesReviewedAnswer(q.answer, row.independentAnswer, answerCorrection), 'reviewed answer changed q' + row.qid);
      const sourceFingerprint = sourceHash(q);
      const contentFingerprint = bodyHash(q);
      const priorVisual = visualRebind ? rebind.priorFingerprints.get(Number(row.qid)) : null;
      const approvedSnapshot = approvalRebind ? rebind.approvedFingerprints.get(qid) : null;
      const reviewedFingerprints = [priorVisual, approvedSnapshot].filter(Boolean);
      const sourceBindings = [row.sourceFingerprint, sourceFingerprint];
      const bodyBindings = [row.sourceBodyFingerprint, contentFingerprint];
      for (const approved of reviewedFingerprints) {
        sourceBindings.push(approved.source);
        bodyBindings.push(approved.body);
      }
      const solutionOnlyChange = sourceFingerprint !== row.sourceFingerprint &&
        row.sourceBodyFingerprint === contentFingerprint && q.answer === row.independentAnswer;
      requireAssert(solutionOnlyChange || visualRebind || answerCorrection ||
        row.sourceFingerprint === sourceFingerprint && row.sourceBodyFingerprint === contentFingerprint,
        (receiptFailure || 'reviewed per-item content digest') + ' q' + row.qid);
      requireAssert(q.standardUnitKey === row.standardUnitKey && q.subUnitKey === row.subUnitKey &&
        q.standardUnit === row.standardUnit && q.subUnit === row.subUnit, 'physical canonical unit mismatch q' + row.qid);
      if (solutionOnlyChange && !sourceBindings.includes(id.sourceFingerprint) &&
          id.sourceFingerprint !== row.oldSourceFingerprint &&
          verifyPriorSolution({ row, sourceFile, q, id, meta, contentFingerprint })) {
        sourceBindings.push(id.sourceFingerprint);
      }
      requireAssert([meta.sourceFingerprint, row.sourceFingerprint].includes(row.oldSourceFingerprint) ||
        sourceBindings.includes(meta.sourceFingerprint), 'unrecognized prior fingerprint q' + row.qid);
      requireAssert([meta.contentFingerprint, row.sourceBodyFingerprint].includes(row.oldSourceBodyFingerprint) ||
        bodyBindings.includes(meta.contentFingerprint), 'unrecognized prior body fingerprint q' + row.qid);
      const canonicalSelection = verifyMaster(row, master, taxonomy, bindings, conditions);
      requireAssert(id.sourceFingerprint === row.oldSourceFingerprint || sourceBindings.includes(id.sourceFingerprint),
        'identity old fingerprint q' + row.qid);
      const pendingSourceLinks = [];
      if (approvalRebind) {
        const candidates = sourceLinksByItem.get(sourceFile + '#' + row.sourceOrdinal) ?? [];
        for (const link of candidates) {
          requireAssert(([row.sourceFingerprint, sourceFingerprint].includes(link.sourceFingerprint) &&
            [row.sourceBodyFingerprint, contentFingerprint].includes(link.sourceBodyFingerprint)) ||
            reviewedFingerprints.some(approved => approved.source === link.sourceFingerprint && approved.body === link.sourceBodyFingerprint),
            'visual rebind existing basic parent fingerprint q' + row.qid);
          if (link.sourceBodyFingerprint === contentFingerprint &&
              (link.sourceFingerprint === sourceFingerprint || (!prepareSourceLinksFor && link.sourceFingerprint === approvedSnapshot?.source))) continue;
          requireAssert(prepareSourceLinksFor === name, 'visual rebind reviewed source link must be prepared q' + row.qid);
          pendingSourceLinks.push(link);
        }
      }
      // A frozen review that left the type EMPTY (explicit NO_VERIFIED_PT_TPL_BINDING debt) must not undo a type registered later by the
      // direct-judgment lane (fieldStatus approved_direct_judgment + typeApproval): the review is the record of what was reviewed then, the
      // registration is newer. A review that names a type still wins, as before. (2026-11-23, 25_제일고 유사 #12.)
      const keepRegisteredType = !row.problemTypeKey && meta.problemTypeKey && meta.fieldStatus?.problemType === 'approved_direct_judgment' && meta.typeApproval;
      const patch = {
        ...canonicalSelection,
        sourceFingerprint,
        contentFingerprint,
        standardCourse: q.standardCourse, standardUnitKey: row.standardUnitKey, standardUnit: row.standardUnit,
        subUnitKey: row.subUnitKey, subUnit: row.subUnit,
        curriculumKey: row.rpmCurriculum, courseKey: row.rpmCourse,
        L1: row.rpmL1, L2: row.rpmL2, L3: row.rpmL4 ? row.rpmL3 : '', L4: row.rpmL4 || '',
        rpmL1: row.rpmL1, rpmL2: row.rpmL2, rpmL3: row.rpmL3, rpmL4: row.rpmL4,
        rpmCurriculum: row.rpmCurriculum,
        rpmPathStatus: row.rpmL4 ? 'CONFIRMED' : 'HOLD_NO_EQUIVALENT_PATH',
        rpmSemanticStatus: row.rpmL4 ? 'CONFIRMED' : 'HOLD',
        rpmSemanticReason: row.rpmL4 ? '' : 'Reviewed source has no equivalent canonical RPM L4',
        rpmEvidenceDebtFields: row.metaDebt,
        rpmProjectionRevision: 'archive-registration-target-source-rpm-projection-v1',
        problemTypeKey: keepRegisteredType ? meta.problemTypeKey : row.problemTypeKey || '',
        templateKey: keepRegisteredType ? meta.templateKey ?? '' : row.templateKey || '',
        crossConceptKeys: row.crossConceptKeys || [],
        conditionKeys: row.conditionKeys || [],
        integrationPattern: row.integrationPattern || '',
        difficultyBucket: row.independentDifficulty1to5,
        difficultyConfidence: 'medium',
        difficultyBoundaryFlag: row.qid === 7 ? 'B34' : 'NONE',
        legacyLevelCompatibility: row.qid === 7 ? 'BORDERLINE_ACCEPTABLE' : 'NORMAL',
        sourceType: 'LEGACY_SIMILAR',
        reviewStatus: 'reviewed_pass',
        metadataStatus: row.metaDebt.length ? 'approved_partial_with_explicit_holds' : 'approved_semantic_review',
        fieldStatus: {
          ...meta.fieldStatus,
          standardUnit: 'approved_reviewed',
          subUnit: 'approved_reviewed',
          problemType: keepRegisteredType ? meta.fieldStatus.problemType : row.problemTypeKey ? 'approved_reviewed' : 'manual_review_pending',
          template: keepRegisteredType && meta.fieldStatus?.template === 'approved_direct_judgment' ? meta.fieldStatus.template : row.templateKey ? 'approved_reviewed' : 'manual_review_pending',
          difficulty: 'approved_reviewed',
        },
        approvalEvidence: [...new Set([...(meta.approvalEvidence || []), 'archive/data/legacy-similar-reviewed/' + name, ...(approvalRebind ? [approvalRebind] : [])])],
      };
      if (normalized(Object.fromEntries(Object.keys(patch).map((k) => [k, meta[k]]))) !== normalized(patch)) {
        Object.assign(meta, patch);
        updated++;
      }
      if (id.sourceFingerprint !== sourceFingerprint) {
        id.sourceFingerprint = sourceFingerprint;
        updated++;
      }
      for (const link of pendingSourceLinks) {
        link.sourceFingerprint = sourceFingerprint;
        link.sourceBodyFingerprint = contentFingerprint;
        sourceLinksUpdated = true;
      }
    }, { stopOnItemFailure: prepareSourceLinksFor !== undefined });
    checks.push(...ledgerChecks);
  }
  if (prepareSourceLinksFor !== undefined) {
    if (sourceLinksUpdated) fs.writeFileSync(sourceLinksPath, JSON.stringify(sourceLinks, null, 2) + '\n');
    return { status: sourceLinksUpdated ? 'REVIEWED_SOURCE_LINKS_PREPARED' : 'ALREADY_PREPARED', target: prepareSourceLinksFor };
  }
  if (!updated) return { status: checks.some(check => check.status === 'fail') ? 'OPEN_ITEMS' : 'ALREADY_BOUND',
    uidCount: checks.filter(check => check.status === 'pass').length, checks };
  const stableIdentity = { ...identity };
  delete stableIdentity.identityDigest;
  delete stableIdentity.generatedAt;
  identity.identityDigest = sha(JSON.stringify(stableIdentity));
  const identityOut = JSON.stringify(identity) + '\n';
  fs.writeFileSync(identityPath, identityOut);
  metadata.sourceDigests = { ...metadata.sourceDigests, identityMap: sha(identityOut) };
  metadata.registrationSync = {
    ...(metadata.registrationSync || {}),
    legacySimilarReviewedLedger: files,
    legacySimilarUidCount: checks.filter(check => check.status === 'pass').length,
    preservation: 'existing UID/sourceQuestionNo/provenance; no QID9',
  };
  delete metadata.digest;
  metadata.digest = sha(JSON.stringify(metadata));
  writeMetadataText(path.resolve(archive, '..'), questionMetadataText(metadata));
  return { status: 'BOUND_REVIEWED_EXISTING_UIDS', uidCount: checks.filter(check => check.status === 'pass').length, updated, checks };
}
