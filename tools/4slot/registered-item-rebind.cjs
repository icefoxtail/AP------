'use strict';

// A receipt binds one reviewed vector to exact current source bytes. A scoped
// correction is projected into the index while preserving the reviewed compact.
const fs = require('node:fs');
const P = require('./partial-submission.cjs');
const { sourceIdentityNumber } = require('./exam-items.cjs');

const SCHEMA = 'archive-4slot-registered-item-rebind-v1';
const DIR = 'archive/data/item-4slot-receipts/rebind-v1';
const DECISION = 'ACCEPT_CURRENT_SOURCE_FOUR_SLOT_VECTOR';
const REVISED_DECISION = 'ACCEPT_CURRENT_SOURCE_REVISED_FOUR_SLOT_VECTOR';
const BINDING = 'REGISTERED_ITEM_REBIND';
const fail = reason => { throw Error('REGISTERED_ITEM_REBIND_' + reason); };
const FILENAME = /^(qid_v1_[a-f0-9]{64})-([a-f0-9]{64})\.json$/;
const UTC = /^\d{4}-\d{2}-\d{2}T.*(?:Z|\+00:00)$/;
const nonBlank = value => typeof value === 'string' && value.trim().length > 0;
const subjectDigest = subject => P.sha(P.stable(subject));

function receiptPath(subject) {
  if (!P.UID.test(subject.questionUid)) fail('RECEIPT_UID');
  return `${DIR}/${subject.questionUid}-${subjectDigest(subject)}.json`;
}

function subjectFor(questionUid, { sourceArchiveFile, sourceOrdinal, question, item, source, priorCompact, dictionary, assets }) {
  return {
    questionUid, sourceArchiveFile, sourceOrdinal, sourceQuestionNo: sourceIdentityNumber(question),
    sourceDisplayNumber: item.ordinal, source, priorCompact, dictionary, itemSha256: P.sha(P.stable(item)), assets,
  };
}

function collect(root) {
  const dir = P.safe(root, DIR);
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir, { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name)).map(file => {
    const match = FILENAME.exec(file.name);
    if (!file.isFile() || !match) fail('RECEIPT_FILENAME');
    const [, uid, subjectSha256] = match;
    const path = `${DIR}/${file.name}`;
    const raw = fs.readFileSync(P.safe(root, path));
    return { uid, subjectSha256, path, raw, sha256: P.sha(raw) };
  });
}

function effectiveItem(priorItem, replacementItem, decision, question) {
  if (decision === DECISION && replacementItem === undefined) return priorItem;
  if (decision !== REVISED_DECISION || replacementItem === undefined) fail('REPLACEMENT_DECISION');
  const protectedFields = ['ordinal', 'format', 'candidates'];
  P.keys(replacementItem, [...protectedFields, ...P.SLOTS], 'REGISTERED_ITEM_REBIND_REPLACEMENT_FIELDS');
  const writtenFormatCorrection = priorItem.format === '단일 정답' && replacementItem.format === '서술' &&
    question?.questionType === '서술형' && Array.isArray(question.choices) && question.choices.length === 0;
  if (protectedFields.some(key => !P.eq(replacementItem[key], priorItem[key]) &&
      (key !== 'format' || !writtenFormatCorrection))) fail('REPLACEMENT_PROTECTED_FIELD');
  if (P.SLOTS.some(slot => !Array.isArray(replacementItem[slot])) ||
      P.SLOTS.every(slot => P.eq(replacementItem[slot], priorItem[slot]))) fail('REPLACEMENT_SLOT_SCOPE');
  return replacementItem;
}

function verify(entry, context) {
  const subject = subjectFor(entry.uid, context);
  const { sourceArchiveFile, sourceOrdinal, sourceQuestionNo, sourceDisplayNumber, source, priorCompact, dictionary, assets, itemSha256 } = subject;
  if (entry.path !== receiptPath(subject) || P.sha(entry.raw) !== entry.sha256) fail('RECEIPT_REF');
  let proof;
  try { proof = JSON.parse(entry.raw); } catch { fail('INVALID_JSON'); }
  P.keys(proof, ['schemaVersion', 'questionUid', 'sourceArchiveFile', 'sourceOrdinal', 'sourceQuestionNo',
    'sourceDisplayNumber', 'source', 'priorCompact', 'dictionary', 'itemSha256', 'assets', 'quoteBindings', 'acceptance',
    ...(Object.hasOwn(proof ?? {}, 'replacementItem') ? ['replacementItem'] : [])],
  'REGISTERED_ITEM_REBIND_FIELDS');
  if (proof.schemaVersion !== SCHEMA || proof.questionUid !== entry.uid || proof.sourceArchiveFile !== sourceArchiveFile ||
      proof.sourceOrdinal !== sourceOrdinal || proof.sourceQuestionNo !== sourceQuestionNo ||
      proof.sourceDisplayNumber !== sourceDisplayNumber) fail('SOURCE_IDENTITY');
  if (!P.eq(proof.priorCompact, priorCompact) || proof.itemSha256 !== itemSha256) fail('PRIOR_COMPACT');
  if (!P.eq(proof.source, source)) fail('CURRENT_SOURCE');
  if (!P.eq(proof.dictionary, dictionary)) fail('DICTIONARY');
  if (Object.values(assets).some(digest => !P.SHA.test(digest || '')) || !P.eq(proof.assets, assets)) fail('ASSETS');
  const acceptance = proof.acceptance;
  P.keys(acceptance, ['decision', 'author', 'reviewer', 'reviewedAtUtc', 'authorSha256', 'independentReviewSha256'],
    'REGISTERED_ITEM_REBIND_ACCEPTANCE_FIELDS');
  if (!nonBlank(acceptance.author) || !nonBlank(acceptance.reviewer) ||
      acceptance.author.trim().normalize('NFC').toLowerCase() === acceptance.reviewer.trim().normalize('NFC').toLowerCase() ||
      !UTC.test(acceptance.reviewedAtUtc || '') || !Number.isFinite(Date.parse(acceptance.reviewedAtUtc)) ||
      !P.SHA.test(acceptance.authorSha256 || '') || !P.SHA.test(acceptance.independentReviewSha256 || '') ||
      acceptance.authorSha256 === acceptance.independentReviewSha256) fail('INDEPENDENT_ACCEPTANCE');
  const item = effectiveItem(context.item, proof.replacementItem, acceptance.decision, context.question);
  P.verifyBindings(proof.quoteBindings, item, context.question);
  return { ref: { path: entry.path, sha256: entry.sha256 }, item };
}

module.exports = { SCHEMA, DIR, DECISION, REVISED_DECISION, BINDING, receiptPath, subjectDigest, subjectFor, collect, effectiveItem, verify };
