import test from 'node:test';
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import { matchesReviewedAnswer, compareApprovedSnapshotToCurrent, processReviewedLedgerRows,
  verifyAnswerCorrectionQuestions, verifyVisualRebindItems, verifyVisualRebindQuestions } from '../archive/tools/intelligence/apply-reviewed-legacy-similar-ledgers.mjs';

const digest = value => crypto.createHash('sha256').update(value).digest('hex');
const sourceFile = 'similar/high/h1/2final/example.js';
const oldAsset = 'assets/images/example/q01.svg';
const newAsset = 'assets/images/example/q01-problem-v2.svg';
const svg = Buffer.from('<svg xmlns="http://www.w3.org/2000/svg"/>');
const oldQuestion = { id: 1, content: 'given', choices: ['1', '2'], answer: '①', solution: 'reason',
  image: oldAsset, visualAsset: oldAsset, visualSpec: { assetRef: oldAsset, facts: ['given'] } };
const other = { ...oldQuestion, id: 2, content: 'second' };
const current = { ...oldQuestion, image: newAsset, imageSize: 'tall', visualAsset: newAsset,
  visualSpec: { ...oldQuestion.visualSpec, assetRef: newAsset } };
const review = { sourceFile, questions: [oldQuestion, other].map(question => {
  const { content, choices, answer, solution, image, id } = question;
  return { qid: id, sourceFingerprint: digest(JSON.stringify({ content, choices, answer, solution, image })),
    sourceBodyFingerprint: digest(JSON.stringify({ content, choices, image })) };
}) };
const figure = { qid: 1, asset: newAsset, assetSha256: digest(svg) };
const verify = (questions, figures = [figure], bytes = svg) =>
  verifyVisualRebindQuestions(review, [oldQuestion, other], questions, figures, () => bytes);

test('legacy visual rebind preserves every nonvisual field and rechecks the new SVG bytes', () => {
  assert.deepEqual([...verify([current, other])], [1]);
  assert.throws(() => verify([{ ...current, answer: '②' }, other]), /protected fields q1/);
  assert.throws(() => verify([{ ...current, visualSpec: { ...current.visualSpec, facts: ['changed'] } }, other]), /protected fields q1/);
  assert.throws(() => verify([current, { ...other, solution: 'changed' }]), /unlisted visual rebind q2/);
  assert.throws(() => verify([current, other], [figure], Buffer.from('<svg/>')), /asset bytes q1/);
  assert.throws(() => verify([{ ...current, visualAsset: oldAsset }, other]), /SVG reference q1/);
  assert.throws(() => verify([current, other], [figure, figure]), /unique qid/);
  assert.throws(() => verify([current, other], [figure, { ...figure, qid: 3 }]), /unknown qid/);
});

test('an answer correction does not authorize changes to a figure, solution, or another answer', () => {
  const before = [current, other];
  const corrected = { ...other, answer: '②' };
  verifyAnswerCorrectionQuestions(before, [current, corrected], 2);
  assert.throws(() => verifyAnswerCorrectionQuestions(before, [{ ...current, image: oldAsset }, corrected], 2), /another field q1/);
  assert.throws(() => verifyAnswerCorrectionQuestions(before, [current, { ...corrected, solution: 'changed' }], 2), /another field q2/);
  assert.throws(() => verifyAnswerCorrectionQuestions(before, [{ ...current, answer: '③' }, corrected], 2), /another field q1/);
  assert.throws(() => verifyAnswerCorrectionQuestions(before, [current, corrected], 1), /reviewed answer correction q1/);
});

test('a solution-only change stays bound while a stem change opens only the affected qid', () => {
  const approved = [{ id: 1, content: 'stem 1', choices: ['1'], solution: 'old 1' },
    { id: 2, content: 'stem 2', choices: ['2'], solution: 'old 2' }];
  const solutionEdited = [approved[0], { ...approved[1], solution: 'edited explanation',
    solutionImage: 'assets/images/example/q02-solution.svg', solutionImageAlt: '해설 그림', solutionImageLayout: 'wide' }];
  assert.equal(compareApprovedSnapshotToCurrent(approved, solutionEdited).size, 0);
  const stemEdited = [solutionEdited[0], { ...solutionEdited[1], content: 'new mathematical condition' }];
  assert.deepEqual([...compareApprovedSnapshotToCurrent(approved, stemEdited).keys()], [2]);
  const problemFigureEdited = [{ ...approved[0], image: newAsset }, solutionEdited[1]];
  assert.deepEqual([...compareApprovedSnapshotToCurrent(approved, problemFigureEdited).keys()], [1]);
});

test('an OPEN question result does not stop valid reviewed siblings from registering', () => {
  const attempted = [];
  const rows = [1, 2, 3].map(qid => ({ qid, questionUid: 'uid-' + qid }));
  const checks = processReviewedLedgerRows(rows, sourceFile, row => {
    attempted.push(row.qid);
    if (row.qid === 2) throw new Error('LEGACY_REVIEW_BIND_FAIL: reviewed binding mismatch q2');
  });
  assert.deepEqual(attempted, [1, 2, 3]);
  assert.deepEqual(checks.map(row => [row.status, row.uid, row.asset, row.role, row.code]), [
    ['pass', 'uid-1', 'archive/exams/' + sourceFile, 'metadata', 'LEGACY_REVIEW_BIND_FAIL'],
    ['fail', 'uid-2', 'archive/exams/' + sourceFile, 'metadata', 'LEGACY_REVIEW_BIND_FAIL'],
    ['pass', 'uid-3', 'archive/exams/' + sourceFile, 'metadata', 'LEGACY_REVIEW_BIND_FAIL'],
  ]);
  assert.match(checks[1].location, /reviewed binding mismatch/);
});

test('a missing or unreadable figure opens its qid and leaves valid sibling receipts available', () => {
  const result = verifyVisualRebindItems(review, [oldQuestion, other], [current, other], [figure], asset => {
    if (asset === newAsset) throw Object.assign(new Error('asset missing'), { code: 'ENOENT' });
    return svg;
  });
  assert.deepEqual([...result.reviewedQids], [1]);
  assert.deepEqual([...result.invalidQids.keys()], [1]);
  assert.match(result.invalidQids.get(1), /asset missing/);
});

test('an approved answer correction survives ledger catch-up but cannot bless a later edit', () => {
  const correction = { previousAnswer: '9', correctedAnswer: 'negation and 9' };
  assert.equal(matchesReviewedAnswer('negation and 9', '9', correction), true);
  assert.equal(matchesReviewedAnswer('negation and 9', 'negation and 9', correction), true);
  assert.equal(matchesReviewedAnswer('9', '9', correction), false);
  assert.equal(matchesReviewedAnswer('10', '10', correction), false);
  assert.equal(matchesReviewedAnswer('negation and 9', '10', correction), false);
  assert.equal(matchesReviewedAnswer('negation and 9', '9', null), false);
  assert.equal(matchesReviewedAnswer('9', '9', null), true);
});
