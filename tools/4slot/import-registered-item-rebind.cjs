'use strict';

const fs = require('node:fs');
const path = require('node:path');
const { execFileSync } = require('node:child_process');
const P = require('./partial-submission.cjs');
const receipt = require('./registered-item-rebind.cjs');
const runtime = require('./build-4slot-runtime.cjs');
const originalSourceError = require('./original-source-error-hold.cjs');
const { DICT_FILES } = require('./validate-4slot.cjs');
const { sourceNumber, sourceIdentityNumber } = require('./exam-items.cjs');

const INPUT_SCHEMA = 'archive-4slot-registered-item-rebind-input-v1';
const AUTHOR_SCHEMA = 'archive-4slot-registered-item-rebind-author-v1';
const REVIEW_SCHEMA = 'archive-4slot-registered-item-rebind-independent-review-v1';
const IDENTITY = 'archive/data/question_identity_map.json';
const STALE_REASONS = ['STALE_STUDENT_PAYLOAD', 'STALE_ASSET_BYTES'];
const PRIMARY_BINDINGS = ['EXACT_BLOB', 'UNCHANGED_STUDENT_PAYLOAD', receipt.BINDING];
const fail = reason => { throw Error('REGISTERED_ITEM_REBIND_IMPORT_' + reason); };

function git(root, args) {
  return execFileSync('git', ['-C', root, ...args], {
    maxBuffer: 128 * 1024 * 1024, timeout: 15000, stdio: ['ignore', 'pipe', 'pipe'],
  });
}

function regularBytes(file) {
  if (!fs.lstatSync(file).isFile()) fail('REGULAR_FILE_REQUIRED');
  return fs.readFileSync(file);
}

function json(raw) {
  try { return JSON.parse(raw); }
  catch { fail('INVALID_JSON'); }
}

function privateFile(root, relativeTo, location, sha256) {
  if (typeof location !== 'string' || !location.trim()) fail('PRIVATE_FILE_PATH');
  const file = fs.realpathSync(path.resolve(relativeTo, location));
  const relative = path.relative(root, file);
  if (relative === '' || (!path.isAbsolute(relative) && !relative.startsWith('..' + path.sep))) {
    fail('PRIVATE_INPUT_MUST_BE_OUTSIDE_REPOSITORY');
  }
  const raw = regularBytes(file);
  const digest = P.sha(raw);
  if (sha256 !== undefined && (!P.SHA.test(sha256) || digest !== sha256)) fail('PRIVATE_REFERENCE_SHA');
  return { file, digest, data: json(raw) };
}

function readPrivate(root, inputPath) {
  const envelope = privateFile(root, process.cwd(), inputPath);
  P.keys(envelope.data, ['schemaVersion', 'author', 'independentReview'], 'REGISTERED_ITEM_REBIND_INPUT_FIELDS');
  if (envelope.data.schemaVersion !== INPUT_SCHEMA) fail('INPUT_SCHEMA');
  const directory = path.dirname(envelope.file);
  function readRef(ref) {
    P.keys(ref, ['path', 'sha256'], 'REGISTERED_ITEM_REBIND_PRIVATE_REFERENCE');
    if (typeof ref.sha256 !== 'string' || !P.SHA.test(ref.sha256)) fail('PRIVATE_REFERENCE_SHA');
    return privateFile(root, directory, ref.path, ref.sha256);
  }
  const author = readRef(envelope.data.author);
  const review = readRef(envelope.data.independentReview);
  if (author.file === review.file || author.digest === review.digest) fail('PRIVATE_ACCEPTANCES_NOT_DISTINCT');
  return { envelope, author, review };
}

function priorRegisteredItem(row, subject, item, readPublic, readSourceBlob) {
  const matches = value => ['format', ...P.SLOTS, 'candidates'].every(key => P.eq(row[key], value[key]));
  if (matches(item)) return true;
  const ref = row.registeredItemRebindRef;
  if (row.sourceBinding !== receipt.BINDING || typeof ref?.path !== 'string' || !P.SHA.test(ref.sha256 || '') ||
      !ref.path.startsWith(`${receipt.DIR}/${subject.questionUid}-`)) return false;
  const previous = readPublic(ref.path);
  if (previous.ref.sha256 !== ref.sha256) return false;
  const proof = json(previous.raw);
  const priorSubject = { ...subject, source: proof.source, assets: proof.assets };
  if (proof.schemaVersion !== receipt.SCHEMA || proof.acceptance?.decision !== receipt.REVISED_DECISION ||
      ref.path !== receipt.receiptPath(priorSubject) || Object.keys(priorSubject).some(key => !P.eq(proof[key], priorSubject[key]))) return false;
  let priorQuestion;
  if (proof.replacementItem?.format !== item.format) {
    const previousSource = readSourceBlob(proof.source);
    if (!previousSource) return false;
    priorQuestion = P.loadBank(previousSource)[subject.sourceOrdinal - 1];
    if (!priorQuestion || sourceIdentityNumber(priorQuestion) !== subject.sourceQuestionNo ||
        runtime.payloadHash(priorQuestion) !== proof.source.payloadSha256) return false;
  }
  return matches(receipt.effectiveItem(item, proof.replacementItem, proof.acceptance.decision, priorQuestion));
}

function requirePriorRegistration(index, subject, item, readPublic, readSourceBlob) {
  const { questionUid, sourceArchiveFile, sourceOrdinal, sourceQuestionNo, sourceDisplayNumber, priorCompact, dictionary } = subject;
  if (index.schemaVersion !== runtime.SCHEMA || index.authority !== 'MAIN_MERGED_REVIEWED_COMPACT') fail('PRIOR_INDEX_AUTHORITY');
  const files = index.files.filter(row => row.path === priorCompact.path);
  const file = files[0];
  if (files.length !== 1 || file.sourceArchiveFile !== sourceArchiveFile || file.compactSha256 !== priorCompact.sha256) {
    fail('PRIOR_INDEX_COMPACT_MISMATCH');
  }
  const registered = index.records.filter(row => row.questionUid === questionUid ||
    (row.compactPath === priorCompact.path && row.sourceDisplayNumber === sourceDisplayNumber));
  const pending = index.pending.filter(row => row.path === priorCompact.path &&
    (row.ordinal === sourceDisplayNumber || row.ordinal == null));
  if (registered.length === 0 && pending.length === 1 && STALE_REASONS.includes(pending[0].reason) &&
      P.SHA.test(file.baselinePayloadHashes?.[sourceDisplayNumber] || '')) return;
  const row = registered[0];
  if (registered.length !== 1 || pending.length || row.registrationStatus !== 'REGISTERED' ||
      row.sourceUidBinding !== 'CANONICAL_SOURCE_TUPLE' || !PRIMARY_BINDINGS.includes(row.sourceBinding) ||
      row.questionUid !== questionUid || row.sourceArchiveFile !== sourceArchiveFile || row.compactPath !== priorCompact.path ||
      row.sourceOrdinal !== sourceOrdinal || row.sourceQuestionNo !== sourceQuestionNo ||
      row.sourceDisplayNumber !== sourceDisplayNumber || row.dictionaryVersion !== dictionary.version ||
      !priorRegisteredItem(row, subject, item, readPublic, readSourceBlob)) fail('PRIOR_REGISTERED_VECTOR_MISMATCH');
}

function currentSubject(root, requested) {
  if (!requested || typeof requested.sourceArchiveFile !== 'string' || !requested.sourceArchiveFile.endsWith('.js') ||
      !P.UID.test(requested.questionUid || '') || !Number.isSafeInteger(requested.sourceOrdinal) || requested.sourceOrdinal < 1) {
    fail('REQUESTED_SOURCE_IDENTITY');
  }
  const { sourceArchiveFile, questionUid, sourceOrdinal } = requested;
  const head = git(root, ['rev-parse', '--verify', 'HEAD']).toString().trim();
  const observed = new Map();
  function readPublic(relative) {
    const raw = regularBytes(P.safe(root, relative));
    const ref = { gitBlobSha: P.blob(raw), sha256: P.sha(raw) };
    if (git(root, ['rev-parse', '--verify', `${head}:${relative}`]).toString().trim() !== ref.gitBlobSha) {
      fail('PUBLIC_INPUT_NOT_CURRENT_HEAD');
    }
    observed.set(relative, ref.sha256);
    return { raw, ref };
  }

  const sourceFile = readPublic('archive/exams/' + sourceArchiveFile);
  const bank = P.loadBank(sourceFile.raw);
  const question = bank[sourceOrdinal - 1];
  if (!question) fail('REQUESTED_ORDINAL_OUT_OF_RANGE');
  if (question.questionUid && question.questionUid !== questionUid) fail('SOURCE_UID_CONFLICT');
  const sourceDisplayNumber = sourceNumber(question);
  const sourceQuestionNo = sourceIdentityNumber(question);
  const compactPath = 'archive/data/item-4slot/' + sourceArchiveFile.replace(/\.js$/, '.4slot.json');
  const compactFile = readPublic(compactPath);
  const compact = json(compactFile.raw);
  const dictionaryPath = DICT_FILES[compact.dictionaryVersion];
  if (typeof dictionaryPath !== 'string') fail('UNKNOWN_DICTIONARY');
  const dictionaryFile = readPublic(dictionaryPath);
  const dictionaryData = json(dictionaryFile.raw);
  if (dictionaryData.dictionaryVersion !== compact.dictionaryVersion) fail('DICTIONARY_VERSION_MISMATCH');
  const terms = new Map(dictionaryData.terms.map(term => [term.id, term]));
  const dict = { terms };
  if (terms.size !== dictionaryData.terms.length || runtime.validateCompact(compact, compactPath, dict).length ||
      P.hasScope(compact) || compact.sourceArchiveFile !== sourceArchiveFile) fail('REVIEWED_FULL_COMPACT_REQUIRED');
  const displayNumbers = new Set(bank.map(sourceNumber));
  const compactNumbers = new Set(compact.items.map(item => item.ordinal));
  if (displayNumbers.size !== bank.length || compact.items.length !== bank.length ||
      compactNumbers.size !== bank.length || [...compactNumbers].some(n => !displayNumbers.has(n))) fail('FULL_COMPACT_DENOMINATOR');
  const item = compact.items.find(row => row.ordinal === sourceDisplayNumber);
  P.keys(item, ['ordinal', 'format', ...P.SLOTS, 'candidates'], 'REGISTERED_ITEM_REBIND_COMPACT_ITEM_FIELDS');
  if (runtime.validateItem(item, dict).length || question.sourceIssueHold === true ||
      originalSourceError.isSubject({ questionUid, source: sourceArchiveFile, ordinal: sourceOrdinal })) fail('SELECTED_ITEM_NOT_ELIGIBLE');

  const identity = json(readPublic(IDENTITY).raw);
  const identities = identity.records.filter(row => row.questionUid === questionUid ||
    (row.sourceArchiveFile === sourceArchiveFile && row.sourceOrdinal === sourceOrdinal));
  const canonical = identities[0];
  if (identities.length !== 1 || canonical.questionUid !== questionUid || canonical.sourceArchiveFile !== sourceArchiveFile ||
      canonical.sourceOrdinal !== sourceOrdinal || (canonical.status != null && canonical.status !== 'VERIFIED') ||
      (String(canonical.sourceQuestionNo ?? '').trim() && String(canonical.sourceQuestionNo) !== sourceQuestionNo)) fail('CANONICAL_IDENTITY_MISMATCH');

  const subject = {
    sourceArchiveFile, questionUid, sourceOrdinal, sourceQuestionNo, sourceDisplayNumber,
    source: { ...sourceFile.ref, payloadSha256: runtime.payloadHash(question) },
    priorCompact: { path: compactPath, ...compactFile.ref },
    dictionary: { version: compact.dictionaryVersion, ...dictionaryFile.ref },
    itemSha256: P.sha(P.stable(item)),
    assets: Object.fromEntries(runtime.assetRefs(question).map(relative => [relative, readPublic(relative).ref.sha256])),
  };
  const index = json(git(root, ['show', `${head}:${runtime.OUTPUT}`]));
  requirePriorRegistration(index, subject, item, readPublic, ref => {
    if (!/^[a-f0-9]{40}$/.test(ref?.gitBlobSha || '') || !P.SHA.test(ref.sha256 || '')) return null;
    const raw = git(root, ['cat-file', 'blob', ref.gitBlobSha]);
    return P.blob(raw) === ref.gitBlobSha && P.sha(raw) === ref.sha256 ? raw : null;
  });
  function assertCurrent() {
    if (git(root, ['rev-parse', '--verify', 'HEAD']).toString().trim() !== head ||
        [...observed].some(([relative, digest]) => P.sha(regularBytes(P.safe(root, relative))) !== digest)) fail('INPUT_CHANGED_DURING_IMPORT');
  }
  return { subject, item, question, dict, assertCurrent };
}

function literalBindings(quoteRows, item, question) {
  if (!Array.isArray(quoteRows)) fail('PRIVATE_QUOTES_REQUIRED');
  const bindings = quoteRows.map(row => {
    if (!row || typeof row !== 'object') fail('PRIVATE_QUOTE_FIELDS');
    const choice = row.src === 'choices';
    const method = row.slot === 'method';
    const implied = method && row.evidenceType === 'IMPLIED';
    const explicitOffset = Object.hasOwn(row, 'offsetCodepoints');
    P.keys(row, ['slot', 'entryIndex', 'termId', 'src', 'quote', ...(choice ? ['choiceIndex'] : []),
      ...(method ? ['evidenceType'] : []), ...(implied ? ['justification'] : []),
      ...(explicitOffset ? ['offsetCodepoints'] : [])], 'REGISTERED_ITEM_REBIND_PRIVATE_QUOTE_FIELDS');
    if (typeof row.quote !== 'string' || !row.quote.trim() || (implied &&
        (typeof row.justification !== 'string' || !row.justification.trim()))) fail('PRIVATE_QUOTE_OR_JUSTIFICATION_REQUIRED');
    const sourceText = P.textFor(question, row);
    const first = sourceText.indexOf(row.quote);
    if (first < 0) fail('PRIVATE_QUOTE_NOT_CURRENT');
    return {
      slot: row.slot, entryIndex: row.entryIndex, termId: row.termId, src: row.src,
      ...(choice ? { choiceIndex: row.choiceIndex } : {}),
      offsetCodepoints: explicitOffset ? row.offsetCodepoints : [...sourceText.slice(0, first)].length,
      lengthCodepoints: [...row.quote].length, quoteSha256: P.sha(row.quote),
      ...(method ? { evidenceType: row.evidenceType } : {}),
      ...(implied ? { justificationSha256: P.sha(row.justification) } : {}),
    };
  }).sort((a, b) => P.SLOTS.indexOf(a.slot) - P.SLOTS.indexOf(b.slot) || a.entryIndex - b.entryIndex);
  P.verifyBindings(bindings, item, question);
  return bindings;
}

function readReceipt(destination) {
  try { return regularBytes(destination); }
  catch (error) { if (error.code === 'ENOENT') return null; throw error; }
}

function publishReceipt(root, relative, raw, assertCurrent) {
  const destination = P.safe(root, relative);
  const parent = path.dirname(destination);
  fs.mkdirSync(parent, { recursive: true });
  // Stage in the parent of the receipt directory so the builder never sees a partial entry.
  const staging = fs.mkdtempSync(path.join(path.dirname(parent), '.rebind-'));
  const temporary = path.join(staging, 'receipt.json');
  try {
    fs.writeFileSync(temporary, raw, { flag: 'wx' });
    assertCurrent();
    try { fs.linkSync(temporary, P.safe(root, relative)); }
    catch (error) {
      if (error.code !== 'EEXIST') throw error;
      if (!readReceipt(destination)?.equals(raw)) fail('EXISTING_RECEIPT_CONFLICT');
      return true;
    }
    return false;
  } finally {
    if (fs.existsSync(temporary)) fs.unlinkSync(temporary);
    fs.rmdirSync(staging);
  }
}

function importRegisteredItemRebind({ root, inputPath, reviewer, write = false }) {
  root = fs.realpathSync(root);
  const { envelope, author, review } = readPrivate(root, inputPath);
  const proposal = author.data;
  const acceptance = review.data;
  const revised = acceptance?.decision === receipt.REVISED_DECISION;
  const replacementField = revised ? ['replacementItem'] : [];
  P.keys(proposal, ['schemaVersion', 'author', 'authoredAtUtc', 'subject', 'quotes',
    ...replacementField, ...(Object.hasOwn(proposal || {}, 'reason') ? ['reason'] : [])], 'REGISTERED_ITEM_REBIND_AUTHOR_FIELDS');
  P.keys(acceptance, ['schemaVersion', 'decision', 'reviewer', 'reviewedAtUtc', 'authorSha256', 'subject', 'quoteBindings',
    ...replacementField, ...(Object.hasOwn(acceptance || {}, 'reason') ? ['reason'] : [])], 'REGISTERED_ITEM_REBIND_REVIEW_FIELDS');
  const authoredAt = Date.parse(proposal.authoredAtUtc);
  if (proposal.schemaVersion !== AUTHOR_SCHEMA || acceptance.schemaVersion !== REVIEW_SCHEMA ||
      typeof reviewer !== 'string' || !reviewer.trim() || acceptance.reviewer !== reviewer ||
      acceptance.authorSha256 !== author.digest || !Number.isFinite(authoredAt) ||
      !/^\d{4}-\d{2}-\d{2}T.*(?:Z|\+00:00)$/.test(proposal.authoredAtUtc || '') ||
      Date.parse(acceptance.reviewedAtUtc) < authoredAt) fail('PRIVATE_INDEPENDENT_ACCEPTANCE_MISMATCH');
  const current = currentSubject(root, proposal.subject);
  if (!P.eq(proposal.subject, current.subject) || !P.eq(acceptance.subject, current.subject)) fail('SUBJECT_MISMATCH');
  if (!P.eq(proposal.replacementItem, acceptance.replacementItem)) fail('INDEPENDENT_REPLACEMENT_MISMATCH');
  const effectiveItem = receipt.effectiveItem(current.item, proposal.replacementItem, acceptance.decision, current.question);
  if (revised && runtime.validateItem(effectiveItem, current.dict).length) fail('REPLACEMENT_DICTIONARY_OR_ITEM');
  const quoteBindings = literalBindings(proposal.quotes, effectiveItem, current.question);
  P.verifyBindings(acceptance.quoteBindings, effectiveItem, current.question);
  const reviewBindings = [...acceptance.quoteBindings].sort((a, b) => P.SLOTS.indexOf(a.slot) - P.SLOTS.indexOf(b.slot) || a.entryIndex - b.entryIndex);
  if (!P.eq(reviewBindings, quoteBindings)) fail('INDEPENDENT_QUOTE_BINDING_MISMATCH');

  const publicReceipt = {
    schemaVersion: receipt.SCHEMA, ...current.subject, ...(revised ? { replacementItem: effectiveItem } : {}), quoteBindings,
    acceptance: {
      decision: acceptance.decision, author: proposal.author, reviewer, reviewedAtUtc: acceptance.reviewedAtUtc,
      authorSha256: author.digest, independentReviewSha256: review.digest,
    },
  };
  const { questionUid, sourceArchiveFile, sourceOrdinal, sourceDisplayNumber, priorCompact } = current.subject;
  const relative = receipt.receiptPath(current.subject);
  const raw = Buffer.from(JSON.stringify(publicReceipt, null, 2) + '\n');
  const sha256 = P.sha(raw);
  receipt.verify({ path: relative, uid: questionUid, raw, sha256 }, {
    ...current.subject, item: current.item, question: current.question,
  });
  const previous = readReceipt(P.safe(root, relative));
  if (previous && !previous.equals(raw)) fail('EXISTING_RECEIPT_CONFLICT');
  function assertCurrent() {
    current.assertCurrent();
    if ([envelope, author, review].some(document => P.sha(regularBytes(document.file)) !== document.digest)) {
      fail('PRIVATE_INPUT_CHANGED_DURING_IMPORT');
    }
  }
  let replay = Boolean(previous);
  if (write && !previous) replay = publishReceipt(root, relative, raw, assertCurrent);
  else assertCurrent();
  return {
    status: 'PASS_REGISTERED_ITEM_REBIND', write, replay, questionUid, sourceArchiveFile, sourceOrdinal, sourceDisplayNumber,
    priorCompact, receipt: { path: relative, sha256, bytes: raw.length }, quoteCount: quoteBindings.length, publicReceipt,
  };
}

module.exports = { importRegisteredItemRebind, currentSubject, literalBindings, publishReceipt };
