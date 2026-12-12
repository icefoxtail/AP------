'use strict';

const fs = require('node:fs');
const P = require('./partial-submission.cjs');
const rebind = require('./registered-item-rebind.cjs');

const SOURCE = 'original/middle/m2/2final/18_연향중_2학기_기말_중2_수학.js';
const UID = 'qid_v1_fd38acbc6175aaf889113ee736396df076128e008d2984a3ff169bc4d2831fcf';
const ORDINAL = 13;
const E066 = Object.freeze({ source: SOURCE, uid: UID, ordinal: ORDINAL, exam: 'E066', status: 'SOURCE_CORRESPONDENCE_UNSUPPORTED' });
const E055 = Object.freeze({
  source: 'original/middle/m2/2mid/20_금당중_2학기_중간_중2_수학.js',
  uid: 'qid_v1_5ea7778dbac6e3f48afc272885bbd1807cd92b8ddb2dbd79e4f55f6dc85f02ce',
  ordinal: 2, exam: 'E055', status: 'SOURCE_HOLD',
});
const targets = [E066, E055];
const targetFor = source => targets.find(target => target.source === source);
const DIR = 'archive/data/item-4slot-receipts/m2s2-source-hold-resolution-v1';
const SCHEMA = 'archive-m2s2-source-hold-resolution-v1';
const BINDING = 'M2S2_SOURCE_HOLD_RESOLUTION';
const DECISION = 'ACCEPT_CURRENT_SOURCE_AND_FOUR_SLOT_VECTOR_AFTER_NATIVE_M2S2_SOURCE_HOLD';
const ROLES = ['problem', 'solution'];
const fail = reason => { throw Error('M2S2_SOURCE_HOLD_RESOLUTION_' + reason); };

function checkScope(context, holdErrors) {
  const { sourceArchiveFile, sourceOrdinal, question, item } = context;
  const hold = item.registrationHold;
  const target = targetFor(sourceArchiveFile);
  if (!target || sourceOrdinal !== target.ordinal || item.ordinal !== target.ordinal ||
      String(question.id ?? question.number) !== String(target.ordinal) ||
      (question.questionUid && question.questionUid !== target.uid) || question.sourceIssueHold === true ||
      hold?.questionUid !== target.uid || hold.sourceOrdinal !== target.ordinal ||
      hold.ordinal !== target.ordinal || hold.sourceQuestionNo !== String(target.ordinal) ||
      hold.reason !== 'SOURCE_EVIDENCE_UNRESOLVED' || hold.sourceContentStatus !== target.status ||
      !Array.isArray(holdErrors) || holdErrors.length) fail('NATIVE_HOLD_SCOPE');
  const refs = { evidence: 'root-acceptance.json', reviewEvidence: 'review.json',
    independentEvidence: 'independent-sample.json', fourSlotEvidence: 'four-slot.json' };
  for (const [key, file] of Object.entries(refs)) {
    const suffix = target.exam + '/' + file;
    if (hold[key]?.nativePath !== 'archive/data/meta-review/m2-s2-20261114/exams/' + suffix ||
        hold[key].path !== 'docs/operations/m2s2-four-slot-native-holds-20261115/' + suffix ||
        hold[key].commit !== 'c28641f67d91bfb27352b11faaef4552f46c45be') fail('NATIVE_HOLD_SCOPE');
  }
}

function subjectFor(context) {
  const target = targetFor(context.sourceArchiveFile);
  if (!target) fail('SOURCE_IDENTITY');
  return rebind.subjectFor(target.uid, context);
}

function receiptPath(subject) {
  const target = targetFor(subject.sourceArchiveFile);
  if (!target || subject.questionUid !== target.uid || subject.sourceOrdinal !== target.ordinal ||
      subject.sourceDisplayNumber !== target.ordinal || subject.sourceQuestionNo !== String(target.ordinal)) fail('SOURCE_IDENTITY');
  return `${DIR}/${target.uid}-${rebind.subjectDigest(subject)}.json`;
}

function collect(root) {
  const dir = P.safe(root, DIR);
  if (!fs.existsSync(dir)) return new Map();
  const entries = new Map();
  for (const file of fs.readdirSync(dir, { withFileTypes: true })) {
    const prefix = targets.map(t => t.uid + '-').find(p => file.name.startsWith(p));
    if (!file.isFile() || !prefix || !/^[a-f0-9]{64}\.json$/.test(file.name.slice(prefix.length))) fail('RECEIPT_FILENAME');
    const path = DIR + '/' + file.name;
    const raw = fs.readFileSync(P.safe(root, path));
    entries.set(path, { path, raw, sha256: P.sha(raw) });
  }
  return entries;
}

function visualPlans(root, context) {
  const { question, assets } = context;
  const target = targetFor(context.sourceArchiveFile);
  if (!target || context.sourceOrdinal !== target.ordinal) fail('SOURCE_IDENTITY');
  const stem = target.source.split('/').at(-1).slice(0, -3);
  const refs = [target === E055 ? question.images?.[0] : question.problemImageRef, question.solutionImage];
  if (target === E055 && (!Array.isArray(question.images) || question.images.length !== 1 ||
      ![question.content, question.question].every(html => typeof html === 'string' &&
        html.includes('<img src="' + refs[0] + '"')))) fail('VISUAL_SOURCE_REFS');
  return Object.fromEntries(ROLES.map((role, index) => {
    const src = refs[index];
    const prefix = 'assets/images/' + stem + '/';
    if (typeof src !== 'string' || !src.startsWith(prefix) || !P.SHA.test(assets['archive/' + src] || '') ||
        (index === 0 && !(question.question ?? question.content)?.includes('src="' + src + '"'))) fail('VISUAL_SOURCE_REFS');
    const file = src.slice(prefix.length);
    if (target === E055 ? file !== (index === 0 ? 'q02-problem.svg' : 'q2-solution.svg') :
        !(new RegExp('^q13-' + role + '(?:-v[1-9][0-9]*)?\\.svg$')).test(file)) fail('VISUAL_SOURCE_REFS');
    const planFile = target === E055 ? 'q02-' + role + '.plan.json' : file.replace(/\.svg$/, '.plan.json');
    const planPath = 'archive/tools/geometry-equation/production/plans/' + stem + '/' + planFile;
    const raw = fs.readFileSync(P.safe(root, planPath));
    const plan = JSON.parse(raw);
    if (plan.capability !== 'construction-spike-v1' || plan.mathPlan?.realization?.recipeId !== 'PLANE_FIGURE_v1') fail('VISUAL_PLAN');
    return [role, { asset: 'archive/' + src, plan: planPath, planSha256: P.sha(raw) }];
  }));
}

function checkVisualEvidence(visual) {
  if (!Array.isArray(visual) || visual.length !== ROLES.length || ROLES.some((role, i) => visual[i]?.role !== role)) fail('VISUAL_EVIDENCE_ROLES');
  for (const evidence of visual) {
    P.keys(evidence, ['role', 'pngSha256', 'renderEvidenceSha256', 'opened'], 'M2S2_SOURCE_HOLD_RESOLUTION_VISUAL_EVIDENCE_FIELDS');
    if (evidence.opened !== true || !P.SHA.test(evidence.pngSha256 || '') ||
        !P.SHA.test(evidence.renderEvidenceSha256 || '')) fail('VISUAL_EVIDENCE');
  }
}

function verify(root, entry, context, holdErrors) {
  checkScope(context, holdErrors);
  const subject = subjectFor(context);
  if (entry.path !== receiptPath(subject) || P.sha(entry.raw) !== entry.sha256) fail('RECEIPT_REF');
  const proof = JSON.parse(entry.raw);
  P.keys(proof, ['schemaVersion', 'subject', 'priorHoldSha256', 'plans', 'visualEvidence', 'screenEvidenceSha256', 'quoteBindings', 'acceptance'],
    'M2S2_SOURCE_HOLD_RESOLUTION_RECEIPT_FIELDS');
  if (proof.schemaVersion !== SCHEMA || !P.eq(proof.subject, subject) ||
      proof.priorHoldSha256 !== P.sha(P.stable(context.item.registrationHold))) fail('SUBJECT_OR_PRIOR_HOLD');
  const plans = visualPlans(root, context);
  if (!P.eq(proof.plans, plans) || !P.SHA.test(proof.screenEvidenceSha256 || '')) fail('VISUAL_PLAN_BINDING');
  checkVisualEvidence(proof.visualEvidence);
  const a = proof.acceptance;
  P.keys(a, ['decision', 'author', 'reviewer', 'reviewedAtUtc', 'authorSha256', 'independentReviewSha256'],
    'M2S2_SOURCE_HOLD_RESOLUTION_ACCEPTANCE_FIELDS');
  const normalized = value => String(value || '').trim().normalize('NFC').toLowerCase();
  if (a.decision !== DECISION || typeof a.author !== 'string' || typeof a.reviewer !== 'string' ||
      !normalized(a.author) || !normalized(a.reviewer) || normalized(a.author) === normalized(a.reviewer) ||
      !/^\d{4}-\d{2}-\d{2}T.*Z$/.test(a.reviewedAtUtc || '') || !Number.isFinite(Date.parse(a.reviewedAtUtc)) ||
      !P.SHA.test(a.authorSha256 || '') || !P.SHA.test(a.independentReviewSha256 || '') || a.authorSha256 === a.independentReviewSha256) fail('INDEPENDENT_ACCEPTANCE');
  P.verifyBindings(proof.quoteBindings, context.item, context.question);
  return { ref: { path: entry.path, sha256: entry.sha256 }, observed: Object.values(plans).map(p => [p.plan, p.planSha256]) };
}

module.exports = { targetFor, SOURCE, UID, ORDINAL, BINDING, DECISION, SCHEMA, ROLES, checkScope, subjectFor, receiptPath, collect, visualPlans, checkVisualEvidence, verify };
