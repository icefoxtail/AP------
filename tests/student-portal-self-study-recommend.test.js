// Synthetic assigned work only. Exercise the same fetch, map, shard and consumer restore
// code as the portal; no live student, published catalog or fixed counts are required.
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { createHash } = require('node:crypto');
const Type = require('../apmath/student/self-study-type.js');
const Supply = require('../apmath/student/self-study-similar.js');
const Link = require('../apmath/student/similar-link.js');
const { loadRound } = require('../apmath/student/self-study-recommend.js');
const sha = value => createHash('sha256').update(value).digest('hex');
const key = (file, no = 1) => sha(file + '#' + no);
const uid = (file, no = 1) => Type.fullUid(key(file, no));
const origin = 'original/high/h1/검수고_기출.js';
const similar = n => 'similar/high/h1/검수고_유사' + n + '.js';
const tpl = 'textbooks/high/h1/분배법칙.js';
const pt = 'types/high/h1/다항식.js';
const schemaVersion = 'archive2-student-type-v1';
const question = (file, no = 1) => ({
  id: no, questionUid: uid(file, no), content: '다음 식을 계산하세요. ' + no + '+1',
  answer: '2', solution: '1을 더합니다.'
});
function fixture(rounds = 3) {
  const files = [origin, tpl, pt];
  const doc = {
    schemaVersion, ck: '고1|공통수학1', indexVersion: 'v1', files, keys: ['TPL_A', 'PT_A', 'TPL_B', 'L4_A', 'L4_B'],
    items: files.map((file, i) => [i, 1, '1', i === 2 ? 2 : 0, 1, 7, 3, key(file), 3])
  };
  const raw = { version: 1, map: { [origin]: [] } };
  const banks = new Map(files.map(file => [file, [question(file)]]));
  const urls = [];
  const add = n => {
    const file = similar(n);
    raw.map[origin].push([file, 1]);
    banks.set(file, [{ ...question(file), sourceQuestionUid: uid(origin) }]);
  };
  for (let n = 1; n <= rounds; n++) add(n);
  const errors = new Set();
  const assets = new Map();
  const fetchImpl = async url => {
    const path = decodeURIComponent(new URL(url).pathname.split('/archive/')[1]);
    urls.push(path);
    if (errors.has(path)) throw new Error('offline');
    const index = { schemaVersion, shards: [{ ck: doc.ck, path: 'test.json' }], indexVersion: 'v1',
      files: Object.fromEntries(doc.files.map(file => [file, 0])) };
    const file = path.replace(/^exams\//, '');
    if (path.endsWith('similar-links-v1.json')) return { ok: true, json: async () => raw };
    if (path.endsWith('/index.json')) return { ok: true, json: async () => index };
    if (path.endsWith('/test.json')) return { ok: true, json: async () => doc };
    if (banks.has(file)) return { ok: true, text: async () => 'window.questionBank = ' + JSON.stringify(banks.get(file)) + ';' };
    if (assets.has(path)) return { ok: true, text: async () => assets.get(path) };
    return { ok: false, status: 404 };
  };
  const exam = { assignment_id: 'a', archive_file: 'exams/' + origin, question_count: 1, is_submitted: true, wrong_ids: [1] };
  const ctx = { exam, wrongNumbers: [1], exams: [], studentId: 's', remember: false,
    history: [], baseUrl: 'https://practice.invalid/apmath/student/', fetchImpl, limit: 1 };
  return { raw, ctx, exam, doc, banks, urls, add, errors, assets };
}
const marks = (file, outcome = 'correct') => ({ assignment_id: 'a', original_no: 1, question_uid: uid(file), outcome });
const first = async ctx => (await loadRound(ctx)).questions[0];

test('three existing sets, a fourth registered after completion, then exact TPL before PT', async () => {
  const { ctx, exam, raw, add } = fixture();
  const map = Link.normalizeMap(raw);
  assert.equal(Supply.usableSets(exam, map, Link).length, 2, 'legacy page size reproduced');
  assert.equal(Supply.registeredSets(exam, map, Link).length, 3);
  for (let n = 1; n <= 4; n++) {
    if (n === 4) add(n);
    const q = await first(ctx);
    assert.equal(q.ssKind, 'direct');
    assert.equal(q.ssUid, uid(similar(n)));
    ctx.history.push(marks(similar(n)));
    ctx.mode = 'next';
  }
  assert.equal((await first(ctx)).ssKind, 'tpl');
  ctx.history.push(marks(tpl));
  assert.equal((await first(ctx)).ssKind, 'pt');
  ctx.history.push(marks(pt));
  assert.deepEqual(await loadRound(ctx), { questions: [], exhausted: true, failed: false, withLinked: false });
  assert.equal((await first({ ...ctx, history: [], studentId: 'another' })).ssUid, uid(similar(1)));
  assert.equal((await first({ ...ctx, resumeUid: uid(similar(2)) })).ssUid, uid(similar(2)));
  assert.equal(ctx.history.length, 6, 'a new registration or a resume must not rewrite progress');
});

test('multi-card viewer continues the current page, then remaining direct sets and same-type candidates', async () => {
  const { ctx } = fixture();
  const data = new Map();
  ctx.storage = { getItem: k => data.get(k), setItem: (k, v) => data.set(k, v) };
  ctx.remember = true;
  ctx.limit = 2;
  const one = await loadRound(ctx);
  assert.deepEqual(one.questions.map(q => q.ssUid), [uid(similar(1)), uid(similar(2))]);
  assert.deepEqual((await loadRound(ctx)).questions, one.questions);
  const two = await loadRound({ ...ctx, mode: 'next' });
  assert.deepEqual(two.questions.map(q => q.ssUid), [uid(similar(3)), uid(tpl)]);
  assert.ok(!JSON.stringify([...data.values()]).includes('answer'));
  ctx.exams = [{ archive_file: 'MIXED:hidden', mixed_payload_json: JSON.stringify({ questions: [{ questionUid: uid(tpl) }] }) }];
  assert.deepEqual((await loadRound(ctx)).questions.map(q => q.ssUid), [uid(similar(3))], 'recheck a remembered page');
});

test('repeated misses select an easier matching method within the requested rung; reject unsupported hints', async () => {
  const { ctx, doc, banks } = fixture(0);
  const easier = 'original/easier.js';
  const unrelated = 'original/unrelated.js';
  for (const [file, method] of [[easier, 3], [unrelated, 4]]) {
    doc.items.push([doc.files.length, 1, '1', 0, 1, 7, 2, key(file), method]);
    doc.files.push(file);
    banks.set(file, [question(file)]);
  }
  assert.equal((await first(ctx)).ssUid, uid(tpl));
  ctx.history.push(marks(origin, 'wrong'), marks(origin, 'unknown'));
  assert.equal((await first(ctx)).ssUid, uid(easier));
  doc.items[0][5] = 0;
  for (const row of doc.items.slice(1)) row[5] = 4;
  const hint = await first(ctx);
  assert.equal(hint.ssHintOnly, true);
  assert.match(hint.sourceLabel, /비슷한 풀이 연습/);
  assert.equal(hint.ssTpl + hint.ssPt, '', 'hints are not approved ledger values');
  for (const row of doc.items.slice(1)) { row[4] = -1; row[8] = -1; }
  assert.equal((await loadRound(ctx)).exhausted, true, 'hint-to-hint alone is insufficient');
});

test('same UID/position cannot appear twice in a batch; existing extraShown wins over candidate availability', async () => {
  const { ctx, doc, exam, banks } = fixture(0);
  exam.question_count = 2;
  ctx.wrongNumbers = [1, 2];
  banks.get(origin).push(question(origin, 2));
  doc.items.push([0, 2, '2', 0, 1, 7, 3, key(origin, 2), 3]);
  ctx.limit = 5;
  ctx.perWrong = 1;
  const all = await loadRound(ctx);
  assert.deepEqual(all.questions.map(q => q.ssUid), [uid(tpl), uid(pt)]);
  assert.deepEqual(all.questions.map(q => q.ssSrc), [1, 2]);
  assert.deepEqual((await loadRound({ ...ctx, extraShown: [key(tpl), uid(pt)] })).questions, []);
});

test('missing solution, answer, mismatched source UID, wrong count and changed issued text are not silently paired', async () => {
  const { ctx, exam, banks } = fixture(4);
  banks.get(similar(1))[0].solution = '[JS 기준 풀이] 답만 있음';
  banks.get(similar(2))[0].answer = '';
  banks.get(similar(3))[0].sourceQuestionUid = uid(pt);
  banks.get(similar(4)).push(question(similar(4), 2));
  assert.equal((await first(ctx)).ssUid, uid(tpl));
  for (const patch of [{ content: '다른 원문' }, { questionUid: uid(pt) }, { sourceArchiveFile: tpl }]) {
    exam.mixed_payload_json = JSON.stringify({ questions: [{ ...question(origin), ...patch }] });
    assert.deepEqual((await loadRound(ctx)).questions, []);
  }
});

test('protected plain original or similar family blocks both directions, including nontrivial mapped aliases', async () => {
  const { ctx, urls, raw, banks } = fixture();
  assert.equal(Type.stemOf(origin), Type.stemOf(similar(2)));
  const alias = 'similar/다른파일명.js';
  raw.map[origin].push([alias, 1]);
  banks.set(alias, [question(alias)]);
  for (const file of [origin, similar(2), alias]) {
    ctx.exams = [{ assignment_id: 'not-handed-in', archive_file: 'exams/' + file, mixed_payload_json: JSON.stringify({ questions: [question(file)] }) }];
    assert.deepEqual((await loadRound(ctx)).questions, []);
  }
  assert.ok(!urls.some(url => url.startsWith('exams/')), 'do not even load an open paper');
  ctx.exams[0].is_submitted = 1;
  assert.equal((await first(ctx)).ssKind, 'direct');
  ctx.exam.is_submitted = false;
  assert.equal((await loadRound(ctx)).failed, true);
});

test('protected MIXED question-only assignment handles full UID, bare UID and ordinal, including UID-less JS', async () => {
  const { ctx, banks } = fixture();
  delete banks.get(similar(2))[0].questionUid;
  ctx.exams = [{ archive_file: 'MIXED:open', mixed_payload_json: JSON.stringify({ questions: [
    { questionUid: uid(similar(1)) }, { questionUid: key(similar(2)) }, { sourceArchiveFile: similar(3), sourceOrdinal: 1 },
    { questionUid: uid(tpl) }
  ] }) }];
  assert.equal((await first(ctx)).ssUid, uid(pt));
  ctx.exams[0].mixed_payload_json = JSON.stringify({ questions: [{ sourceExamPath: pt, sourceQid: 1 }] });
  assert.equal((await loadRound(ctx)).failed, true);
  assert.equal((await loadRound({ ...ctx, exams: [], review_protected_complete: false })).failed, true);
});

test('stale shard, changed paper, 404 index and download failures differ from a genuinely empty pool and can retry', async () => {
  const { ctx, doc, errors, banks } = fixture(0);
  ctx.extraShown = [uid(pt)];
  const failed = async () => {
    const result = await loadRound(ctx);
    assert.equal(result.failed, true);
    assert.equal(result.exhausted, false);
    assert.equal(result.questions.length, 0);
  };
  errors.add('exams/' + tpl);
  await failed();
  errors.clear();
  doc.indexVersion = 'stale';
  await failed();
  doc.indexVersion = 'v1';
  doc.digests = [sha(JSON.stringify(banks.get(origin))), sha('stale')];
  await failed();
  doc.digests[1] = sha(JSON.stringify(banks.get(tpl)));
  assert.equal((await first(ctx)).ssKind, 'tpl');
  const fetcher = ctx.fetchImpl;
  ctx.fetchImpl = async url => url.endsWith('/index.json') ? { ok: false, status: 404 } : fetcher(url);
  await failed();
  ctx.fetchImpl = fetcher;
  ctx.extraShown.push(uid(tpl));
  assert.equal((await loadRound(ctx)).exhausted, true);
});

test('new textbook round four survives packing, including MIXED UID exact match without loading the source exam', async () => {
  const { packTextbookSimilarMap } = await import('../tools/lib/build-similar-links.mjs');
  const { ctx, banks, urls } = fixture(0);
  const rounds = [1, 2, 3, 4].map(round => {
    const file = 'similar/교재_유사' + round + '.js';
    banks.set(file, [{ ...question(file), sourceQuestionUid: uid(tpl) }]);
    return { round, files: [{ file, count: 1 }], count: 1, sourceQuestions: { [uid(tpl)]: [1, 0, 1] } };
  });
  ctx.map = Link.normalizeMap({ version: 1, map: {}, textbookMap: packTextbookSimilarMap({ [tpl]: { rounds } }) });
  ctx.exam.archive_file = 'MIXED:study';
  ctx.exam.mixed_payload_json = JSON.stringify({ questions: [{ ...question(tpl), _sourceFile: tpl, sourceOrdinal: 1 }] });
  ctx.directOnly = true;
  ctx.roundNo = 4;
  const q = await first(ctx);
  assert.equal(q.ssUid, uid(rounds[3].files[0].file));
  assert.ok(!urls.includes('exams/' + tpl));
  banks.get(rounds[3].files[0].file)[0].sourceQuestionUid = uid(pt);
  assert.equal((await loadRound(ctx)).exhausted, true);
});

test('a newly protected saved pick resumes with a safe fresh question; a partial download remains retryable', async () => {
  const { ctx, errors } = fixture();
  ctx.resumeUid = uid(similar(1));
  ctx.history = [marks(similar(1), 'started')];
  errors.add('exams/' + similar(1));
  assert.equal((await loadRound(ctx)).failed, true);
  errors.clear();
  ctx.exams = [{ archive_file: 'MIXED:open', mixed_payload_json: JSON.stringify({ questions: [{ questionUid: ctx.resumeUid }] }) }];
  assert.equal((await first(ctx)).ssUid, uid(similar(2)));
});

test('guarded legacy menu has no unguarded answer/solution link and directOnly selects the displayed round', async () => {
  const { exam, ctx, raw } = fixture();
  exam.assignment_id = "n'otes";
  raw.map[origin].reverse();
  const html = Link.renderEntry(exam, Link.normalizeMap(raw), { guarded: true, baseUrl: ctx.baseUrl });
  assert.doesNotMatch(html, /<a |href=|n'otes/);
  assert.equal((html.match(/openGuardedSimilarRound\('n%27otes'/g) || []).length, 9);
  assert.equal((await first({ ...ctx, roundNo: 1, directOnly: true })).ssUid, uid(similar(3)));
  assert.equal((await first({ ...ctx, roundNo: 3, directOnly: true })).ssUid, uid(similar(1)));
  assert.equal(await first({ ...ctx, roundNo: 5, directOnly: true }), undefined);
});

test('generated projection needs eligible verified parent; student restore checks original and exact release-compacted bytes', async () => {
  const { generatedRows } = await import('../tools/lib/build-archive2-student-type-part.mjs');
  const ProblemBank = require('../archive/problem-bank-meta.js');
  const { ctx, doc, assets } = fixture(0);
  const id = 'ALIVE-SYNTHETIC-Q01-A';
  const shard = 'data/generated-lite-consumer/v1/shards/unit/fixture.json';
  const sourceExamPath = 'archive/exams/' + origin;
  const data = { schemaVersion: 'ALIVE_GENERATED_CONSUMER_SHARD_V1', records: [{
    generatedUid: id, localOrdinal: 1, sourceKind: 'generated', sourceExamPath, sourceQid: 1,
    question: { uid: id, content: '다항식을 전개하세요.', choices: ['1', '2'], answer: '①', solution: '분배법칙을 적용합니다.' }
  }] };
  const original = JSON.stringify(data, null, 2) + '\n';
  const release = JSON.stringify(data) + '\n';
  const row = {
    uid: id, localOrdinal: 1, sourceExamPath, sourceQid: 1, shard, sourceKind: 'generated', grade: '고1',
    consumerShardSha256: sha(original), technicalStatus: 'READY', consumerSelectable: true, meta: { sourceUid: uid(origin) }
  };
  const parents = new Map([[origin, new Map([[1, { ck: doc.ck, record: { questionUid: uid(origin), sourceGrade: '고1', sourceOrdinal: 1 } }]])]]);
  const index = { schemaVersion: 'ALIVE_GENERATED_CONSUMER_INDEX_V1', records: [row] };
  const rows = (patch = {}) => generatedRows({ ...index, ...patch }, parents, ProblemBank).get(doc.ck) || [];
  for (const patch of [{ userDisabledUids: [id] }, { excludedHoldUids: [id] }, { records: [row, row] },
    { records: [{ ...row, consumerSelectable: false }] }, { records: [{ ...row, meta: { sourceUid: uid(tpl) } }] }]) {
    assert.equal(rows(patch).length, 0);
  }
  doc.generated = rows();
  assert.equal(doc.generated.length, 1);
  assert.notEqual(sha(original), sha(release));
  for (const raw of [original, release]) {
    assets.set(shard, raw);
    const q = await first(ctx);
    assert.equal(q.ssUid, id);
    assert.equal(q.ssKind, 'direct');
    assert.equal(q.sourceKind, 'generated');
    assert.equal(q.answer, '①');
  }
  ctx.resumeUid = id;
  for (const raw of [release.replace('①', '②'), release + '\n', release.replace('"records":', '"records":[],"records":')]) {
    assets.set(shard, raw);
    const result = await loadRound(ctx);
    assert.equal(result.failed, true);
    assert.deepEqual(result.questions, []);
  }
  assets.set(shard, release);
  ctx.exams = [{ archive_file: 'MIXED:pending', mixed_payload_json: JSON.stringify({ questions: [{ generatedUid: id }] }) }];
  assert.equal((await first(ctx)).ssUid, uid(tpl), 'a newly protected generated UID is never restored');
});

test('real projection treats source-bound non-canonical hints as lookup-only and rejects stale or held source rows', async () => {
  const { sourceMatches, studentTypeRows } = await import('../tools/lib/build-archive2-student-type-part.mjs');
  const Source = require('../archive/archive2-source.js');
  const q = question(origin);
  const row = { questionUid: uid(origin), sourceFile: origin, sourceOrdinal: 1, sourceQuestionNo: 1,
    sourceGrade: '고1', identityStatus: 'VERIFIED', sourceIntegrityStatus: 'VERIFIED', sourceStatus: 'VERIFIED',
    sourceFingerprint: await Source.fingerprint(q), difficultyBucket: 3, metaBinding: 'text', metaHintStatus: '-PP',
    metaHintTPL: 'TPL_X', metaHintPT: 'PT_X' };
  const deps = { core: require('../archive/archive2-core.js'), derive: require('../archive/archive2-derive.js'),
    recs: require('../apmath/js/clinic-recommendations.js'), verifySource: sourceMatches, blockedPositions: new Set(),
    unified: { buildIndex: () => ({ byUid: new Map([[row.questionUid, { grade: '고1', subject: 'X' }]]) }) } };
  const read = (record, current = q) => studentTypeRows([record], {}, deps, () => [current]).get('고1|X') || [];
  assert.equal(read(row)[0].flags, 0, 'no formal keys and not offerable');
  assert.equal(read(row)[0].tpl, 'TPL_X');
  assert.equal(read(row, { ...q, answer: '3' }).length, 0);
  assert.equal(deps.blockedPositions.has(origin + '#1'), true);
  deps.blockedPositions.clear();
  assert.equal(read({ ...row, sourceIssueHold: true }).length, 0);
  assert.equal(deps.blockedPositions.has(origin + '#1'), true);
  assert.equal(read({ ...row, metaBinding: 'stale' }).length, 0);
  assert.equal(read({ ...row, metaHintStatus: '---' }).length, 0);
});

test('unavailable family map with a pending plain exam fails closed before any paper is read', async () => {
  const { ctx, errors, urls } = fixture();
  ctx.exams = [{ archive_file: 'exams/original/unknown.js' }];
  errors.add('data/similar-links-v1.json');
  const result = await loadRound(ctx);
  assert.deepEqual(result, { questions: [], exhausted: false, failed: true, withLinked: false });
  assert.ok(!urls.some(path => path.startsWith('exams/')));
});

test('numeric sourceQid uses each registered set’s own ID or ordinal convention, never a guess at skipped numbers', () => {
  const original = [1, 2, 4, 5, 6].map(id => ({ id }));
  const named = numbers => numbers.map((sourceQid, i) => ({ sourceQid, id: i + 1 }));
  for (const values of [[1, 2, 4, 5, 6], [1, 2, 3, 4, 5]]) {
    const sim = named(values);
    for (let n = 1; n <= original.length; n++) assert.equal(Supply.matchQuestion(original, sim, n), sim[n - 1]);
  }
  assert.equal(Supply.matchQuestion(original, named([1, 2, 3, 4, 4]), 4), null);
  assert.equal(Supply.matchQuestion([{ id: 2 }, { id: 1 }], named([1, 2]), 1), null);
});

test('a printed written-response label is never parsed as the same-number multiple-choice item', () => {
  const original = [1, 2, 3, 4].map(id => ({ id, sourceQuestionNo: id <= 2 ? String(id) : '서술형 ' + (id - 2) }));
  const byLabel = ['서술형 2', '2', '서술형 1', '1'].map(sourceQuestionNo => ({ sourceQuestionNo }));
  const byId = ['3', '1', '2', '4'].map(sourceQuestionNo => ({ sourceQuestionNo }));
  assert.equal(Supply.matchQuestion(original, byLabel, 1), byLabel[3]);
  assert.equal(Supply.matchQuestion(original, byLabel, 3), byLabel[2]);
  assert.equal(Supply.matchQuestion(original, byId, 1), byId[1]);
  assert.equal(Supply.matchQuestion(original, byId, 3), byId[0]);
});

test('held or fingerprint-mismatched positions cannot re-enter through direct matches, resume or a broken index', async () => {
  const { ctx, errors } = fixture();
  const { projectStudentType } = await import('../tools/lib/build-archive2-student-type-part.mjs');
  const blockedPositions = [similar(1) + '#1', similar(2) + '#1'];
  const projection = projectStudentType({ byCk: new Map(), blockedPositions }, 'v1');
  const summary = JSON.parse(projection.files.get('student-type/index.json'));
  ctx.index = Type.parseIndex(summary);
  assert.equal((await first(ctx)).ssUid, uid(similar(3)));
  assert.equal((await first({ ...ctx, resumeUid: uid(similar(1)) })).ssUid, uid(similar(3)));
  ctx.index.blockedPositions.add(origin + '#1');
  assert.deepEqual((await loadRound(ctx)).questions, []);
  delete ctx.index;
  errors.add('data/archive2-catalog-shards-v1/student-type/index.json');
  assert.equal((await loadRound({ ...ctx, directOnly: true })).failed, true);
});

test('guarded attempt aliases are global across assignments but cannot bypass ordinary protection on resume or saved page', async () => {
  const { ctx } = fixture();
  const review = id => 'review:' + sha('student-review-alias-v1|' + id);
  const guarded = { ...marks(similar(1)), assignment_id: 'other-assignment', kind: 'direct',
    question_uid: 'guarded:' + '1'.repeat(64), review_alias: review(uid(similar(1))) };
  assert.equal((await first(ctx)).ssUid, uid(similar(1)));
  const data = new Map();
  ctx.storage = { getItem: k => data.get(k), setItem: (k, v) => data.set(k, v) };
  ctx.remember = true;
  await loadRound(ctx); // Re-open an earlier page once the hold is lifted.
  assert.equal((await first({ ...ctx, history: [guarded] })).ssUid, uid(similar(2)));
  assert.equal((await first({ ...ctx, history: [guarded], resumeUid: guarded.review_alias })).ssUid, uid(similar(1)));
  ctx.exams = [{ archive_file: 'MIXED:open', mixed_payload_json: JSON.stringify({ questions: [{ questionUid: uid(similar(1)) }] }) }];
  assert.equal((await first({ ...ctx, history: [guarded], resumeUid: guarded.review_alias })).ssUid, uid(similar(3)));
  const stranger = { ...guarded, student_id: 'another' };
  assert.equal((await first({ ...fixture().ctx, history: [stranger] })).ssUid, uid(similar(1)));
});
