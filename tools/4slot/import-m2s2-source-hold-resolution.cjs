'use strict';

const fs = require('node:fs');
const path = require('node:path');
const { execFileSync } = require('node:child_process');
const P = require('./partial-submission.cjs');
const H = require('./m2s2-source-hold-resolution.cjs');
const runtime = require('./build-4slot-runtime.cjs');
const { sourceNumber } = require('./exam-items.cjs');
const { DICT_FILES } = require('./validate-4slot.cjs');
const { literalBindings, publishReceipt } = require('./import-registered-item-rebind.cjs');
const fail = reason => { throw Error('M2S2_SOURCE_HOLD_RESOLUTION_IMPORT_' + reason); };

function importM2S2SourceHoldResolution({ root, inputPath, reviewer, write = false }) {
  root = fs.realpathSync(root);
  const git = (...args) => execFileSync('git', ['-C', root, ...args], { maxBuffer: 32 * 1024 * 1024, timeout: 15000 });
  const head = git('rev-parse', 'HEAD').toString().trim();
  const observed = new Map();
  function read(file) {
    if (!fs.statSync(file).isFile()) fail('REGULAR_FILE_REQUIRED');
    const bytes = fs.readFileSync(file);
    observed.set(file, P.sha(bytes));
    return bytes;
  }
  const inputFile = fs.realpathSync(inputPath);
  function outside(file) {
    const real = fs.realpathSync(file);
    const relative = path.relative(root, real);
    if (!path.isAbsolute(relative) && !relative.startsWith('..' + path.sep)) fail('PRIVATE_PATH_REQUIRED');
    return real;
  }
  function evidence(ref) {
    P.keys(ref, ['path', 'sha256'], 'M2S2_SOURCE_HOLD_RESOLUTION_PRIVATE_REFERENCE');
    const bytes = read(outside(path.resolve(path.dirname(inputFile), ref.path)));
    if (P.sha(bytes) !== ref.sha256) fail('PRIVATE_REFERENCE_SHA');
    return bytes;
  }
  function committed(file) {
    const bytes = read(P.safe(root, file));
    if (git('rev-parse', head + ':' + file).toString().trim() !== P.blob(bytes)) fail('PUBLIC_INPUT_NOT_CURRENT_HEAD');
    return bytes;
  }
  const input = JSON.parse(read(outside(inputFile)));
  P.keys(input, ['schemaVersion', 'author', 'independentReview', 'visualEvidence', 'screenReadback'], 'M2S2_SOURCE_HOLD_RESOLUTION_INPUT_FIELDS');
  if (input.schemaVersion !== 'archive-m2s2-source-hold-resolution-input-v1') fail('INPUT_SCHEMA');
  const author = JSON.parse(evidence(input.author));
  const review = JSON.parse(evidence(input.independentReview));
  if (author.schemaVersion !== 'archive-held-item-current-source-author-evidence-v1' ||
      review.schemaVersion !== 'archive-m2s2-source-hold-resolution-independent-review-v1' ||
      review.decision !== H.DECISION || !reviewer || review.reviewer !== reviewer || review.authorSha256 !== input.author.sha256) fail('PRIVATE_REVIEW');
  for (const key of ['sourceArchiveFile', 'questionUid', 'sourceOrdinal', 'sourceQuestionNo', 'source', 'compact', 'oldHold', 'assets', 'vector']) {
    if (!P.eq(author[key], review[key])) fail('PRIVATE_REVIEW_SUBJECT');
  }
  const target = H.targetFor(author.sourceArchiveFile);
  if (!target || author.questionUid !== target.uid || author.sourceOrdinal !== target.ordinal ||
      String(author.sourceQuestionNo) !== String(target.ordinal) ||
      [author, review].some(doc => Object.hasOwn(doc, 'sourceDisplayNumber') && doc.sourceDisplayNumber !== target.ordinal)) fail('REQUESTED_SUBJECT');

  const sourceRaw = committed('archive/exams/' + target.source);
  const bank = runtime.loadBank(sourceRaw);
  const question = bank[target.ordinal - 1];
  const compactPath = 'archive/data/item-4slot/' + target.source.replace(/\.js$/, '.4slot.json');
  const compactRaw = committed(compactPath);
  const d = JSON.parse(compactRaw);
  const dictionaryRaw = committed(DICT_FILES[d.dictionaryVersion]);
  const terms = new Map(JSON.parse(dictionaryRaw).terms.map(term => [term.id, term]));
  const dict = { terms };
  if (runtime.validateCompact(d, compactPath, dict).length || P.hasScope(d) || d.sourceArchiveFile !== target.source ||
      d.items.length !== bank.length || new Set(d.items.map(row => row.ordinal)).size !== bank.length ||
      new Set(bank.map(sourceNumber)).size !== bank.length || bank.some(q => !d.items.some(row => row.ordinal === sourceNumber(q)))) fail('REVIEWED_FULL_COMPACT');
  const item = d.items.find(row => row.ordinal === target.ordinal);
  if (runtime.validateItem(item, dict).length) fail('COMPACT_ITEM');
  const id = JSON.parse(committed('archive/data/question_identity_map.json')).records.filter(row => row.questionUid === target.uid ||
    (row.sourceArchiveFile === target.source && row.sourceOrdinal === target.ordinal));
  if (id.length !== 1 || id[0].questionUid !== target.uid || id[0].sourceArchiveFile !== target.source ||
      id[0].sourceOrdinal !== target.ordinal || (id[0].status != null && id[0].status !== 'VERIFIED') ||
      String(id[0].sourceQuestionNo || target.ordinal) !== String(target.ordinal)) fail('CANONICAL_IDENTITY');
  const priorQuestion = runtime.loadBank(git('cat-file', 'blob', d.sourceGitBlobSha))[target.ordinal - 1];
  if (runtime.payloadHash(priorQuestion) === runtime.payloadHash(question)) fail('SOURCE_PAYLOAD_UNCHANGED');
  const priorCompact = { path: compactPath, gitBlobSha: P.blob(compactRaw), sha256: P.sha(compactRaw) };
  const context = {
    sourceArchiveFile: target.source, sourceOrdinal: target.ordinal, question, item,
    source: { gitBlobSha: P.blob(sourceRaw), sha256: P.sha(sourceRaw), payloadSha256: runtime.payloadHash(question) },
    priorCompact, dictionary: { version: d.dictionaryVersion, gitBlobSha: P.blob(dictionaryRaw), sha256: P.sha(dictionaryRaw) },
    assets: Object.fromEntries(runtime.assetRefs(question).map(asset => [asset, P.sha(committed(asset))])),
  };
  const holdErrors = runtime.validateRegistrationHold(root, d, item, id[0], { ordinal: target.ordinal, q: question });
  H.checkScope(context, holdErrors);
  for (const field of ['evidence', 'reviewEvidence', 'independentEvidence', 'fourSlotEvidence']) committed(item.registrationHold[field].path);
  const subject = H.subjectFor(context);
  const { registrationHold, ...vector } = item;
  if (!P.eq(author.source, context.source) || !P.eq(author.compact, { ...priorCompact, dictionaryVersion: d.dictionaryVersion }) ||
      !P.eq(author.oldHold, registrationHold) || !P.eq(author.assets, context.assets) || !P.eq(author.vector, vector)) fail('CURRENT_SUBJECT_MISMATCH');

  const quotes = P.SLOTS.flatMap(slot => (author.selected?.slots?.[slot] || []).map(({ term, ...quote }, entryIndex) =>
    ({ slot, entryIndex, termId: vector[slot][entryIndex], ...quote })));
  const quoteBindings = literalBindings(quotes, item, question);
  if (!P.eq(quoteBindings, review.quoteBindings)) fail('INDEPENDENT_QUOTE_BINDINGS');

  const plans = H.visualPlans(root, context);
  for (const plan of Object.values(plans)) if (P.sha(committed(plan.plan)) !== plan.planSha256) fail('VISUAL_PLAN_CHANGED');
  P.keys(input.visualEvidence, H.ROLES, 'M2S2_SOURCE_HOLD_RESOLUTION_VISUAL_INPUT_ROLES');
  H.checkVisualEvidence(review.visualEvidence);
  for (const [i, role] of H.ROLES.entries()) {
    const refs = input.visualEvidence[role];
    P.keys(refs, ['png', 'svg', 'render'], 'M2S2_SOURCE_HOLD_RESOLUTION_VISUAL_INPUT_FIELDS');
    const png = evidence(refs.png), svg = evidence(refs.svg), render = evidence(refs.render);
    const cert = JSON.parse(render);
    const expected = role === 'problem' ? ['COMPOSED', 'PROBLEM_VISUAL', 'body'] : ['ARCHIVE_BOUND', 'SOLUTION_VISUAL', 'decisive-relation'];
    const engineUid = target.source.split('/').at(-1).replace(/\.js$/, '') + '|' + target.ordinal;
    if (cert.status !== expected[0] || cert.identity?.surface !== expected[1] || cert.identity?.visualRole !== expected[2] ||
        cert.identity?.questionUid !== engineUid || P.sha(svg) !== context.assets[plans[role].asset] ||
        png.subarray(0, 8).toString('hex') !== '89504e470d0a1a0a' ||
        review.visualEvidence[i].pngSha256 !== P.sha(png) || review.visualEvidence[i].renderEvidenceSha256 !== P.sha(render)) fail('RENDER_EVIDENCE_MISMATCH');
  }
  const screen = JSON.parse(evidence(input.screenReadback));
  const expectedScreens = [['exam', 390], ['exam', 1100], ['sol', 390], ['sol', 1100]];
  if (screen.status !== 'PASS' || screen.uid !== target.uid || screen.sourceJsSha256 !== context.source.sha256 ||
      !Array.isArray(screen.rows) || screen.rows.length !== expectedScreens.length || expectedScreens.some(([mode, width]) =>
        !screen.rows.some(row => row.mode === mode && row.viewportWidth === width && row.width > 0 && row.height > 0 &&
          row.sha256 === context.assets[plans[mode === 'exam' ? 'problem' : 'solution'].asset]))) fail('SCREEN_EVIDENCE_MISMATCH');

  const publicReceipt = { schemaVersion: H.SCHEMA, subject, priorHoldSha256: P.sha(P.stable(registrationHold)), plans,
    visualEvidence: review.visualEvidence, screenEvidenceSha256: input.screenReadback.sha256, quoteBindings,
    acceptance: { decision: H.DECISION, author: author.author, reviewer, reviewedAtUtc: review.reviewedAtUtc,
      authorSha256: input.author.sha256, independentReviewSha256: input.independentReview.sha256 } };
  const receipt = H.receiptPath(subject), raw = Buffer.from(JSON.stringify(publicReceipt, null, 2) + '\n');
  const digest = P.sha(raw);
  H.verify(root, { path: receipt, raw, sha256: digest }, context, holdErrors);
  const assertCurrent = () => {
    if (git('rev-parse', 'HEAD').toString().trim() !== head ||
        [...observed].some(([file, digest]) => P.sha(fs.readFileSync(file)) !== digest)) fail('INPUT_CHANGED_DURING_IMPORT');
  };
  const dest = P.safe(root, receipt);
  const previous = fs.existsSync(dest) ? fs.readFileSync(dest) : null;
  if (previous && !previous.equals(raw)) fail('EXISTING_RECEIPT_CONFLICT');
  assertCurrent();
  const replay = write && !previous ? publishReceipt(root, receipt, raw, assertCurrent) : Boolean(previous);
  return { status: 'PASS_M2S2_SOURCE_HOLD_RESOLUTION', write, replay, questionUid: target.uid, sourceOrdinal: target.ordinal,
    quoteCount: quoteBindings.length, receipt: { path: receipt, sha256: digest } };
}

module.exports = { importM2S2SourceHoldResolution };
