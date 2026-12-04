import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { test } from 'node:test';
import { nativeLanes } from '../tools/ci/archive-registration-writer.mjs';
import { compilePatterns } from '../tools/ci/archive-registration-path-patterns.mjs';
import { environment, freezeAnswer, generateQueue, migrate, recordResults } from '../tools/uid-review.mjs';

const SOURCE = 'archive/exams/original/example.js';
const SVG = 'archive/assets/images/one.svg';
const tool = fileURLToPath(new URL('../tools/uid-review.mjs', import.meta.url));
const contract = fileURLToPath(new URL('../review/required_evidence.json', import.meta.url));
const evidence = {
  item: { item_review: 'proof:item' },
  solution: { solution_review: 'proof:solution', curriculum: 'proof:curriculum' },
  svg: { problem_visual: 'proof:svg', problem_render: 'proof:render' },
  meta: { classification: 'proof:meta' },
};

function fixture(t) {
  const parent = fs.realpathSync(os.tmpdir());
  const root = fs.mkdtempSync(path.join(parent, 'apmath-uid-review-'));
  t.after(() => {
    const target = fs.realpathSync(root);
    assert.equal(path.dirname(target), parent);
    assert.match(path.basename(target), /^apmath-uid-review-/u);
    fs.rmSync(target, { recursive: true, force: true });
  });
  const write = (file, bytes) => {
    const dest = path.join(root, file);
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    fs.writeFileSync(dest, bytes);
  };
  const read = file => JSON.parse(fs.readFileSync(path.join(root, file), 'utf8'));
  const questions = [
    { id: 1, questionUid: 'uid-one', content: 'find x', choices: ['1', '2'], answer: '2', solution: 'SET x=2',
      image: 'assets/images/one.svg', standardUnitKey: 'first' },
    { id: 2, questionUid: 'uid-two', content: 'find y', answer: '3', solution: 'SET y=3', standardUnitKey: 'second' },
  ];
  const draft = (rows, prefix = '', indent) => write(SOURCE, prefix + 'window.questionBank = ' + JSON.stringify(rows, null, indent) + ';');
  write('review/required_evidence.json', fs.readFileSync(contract));
  write(SVG, '<svg xmlns="http://www.w3.org/2000/svg"><text>x</text></svg>');
  draft(questions);
  const git = (...args) => execFileSync('git', args, { cwd: root, encoding: 'utf8' }).trim();
  git('init', '-q');
  git('add', '--', 'archive');
  const commit = note => git('-c', 'user.name=Test', '-c', 'user.email=test@example.test', 'commit', '-qm', note);
  commit('base');
  const base = git('rev-parse', 'HEAD');
  const env = environment(root);
  const rows = [['uid-one', 'item'], ['uid-one', 'solution'], ['uid-one', 'svg'], ['uid-one', 'meta'],
    ['uid-two', 'item'], ['uid-two', 'solution'], ['uid-two', 'meta']];
  const seed = ({ at = base, omit = [] } = {}) => migrate(env, {
    sources: [SOURCE],
    input: rows.filter(([, facet]) => !omit.includes(facet)).map(([uid, facet]) => ({
      uid, facet, source: SOURCE, result: 'PASS', revision: at,
      evidence: facet === 'item' ? { ...evidence.item, blind_answer: 'proof:blind' } : evidence[facet],
    })),
  });
  const queue = options => generateQueue(env, { sources: [SOURCE], ...options });
  const edit = (index, fields) => { Object.assign(questions[index], fields); draft(questions); };
  return { root, write, read, questions, draft, git, commit, base, env, seed, queue, edit };
}

const rows = queue => queue.rows.map(row => [row.uid, row.facet, row.reason]);

test('changing one stem queues only its item, solution and referenced SVG', t => {
  const f = fixture(t);
  assert.equal(f.seed().imported, 7);
  f.edit(0, { content: 'find 2x' });
  assert.deepEqual(rows(f.queue()), [
    ['uid-one', 'item', 'CHANGED'], ['uid-one', 'solution', 'DEPENDENCY'], ['uid-one', 'svg', 'DEPENDENCY'],
  ]);
  f.edit(1, { content: 'find 2y' });
  assert.deepEqual(rows(f.queue()).filter(row => row[0] === 'uid-two'), [
    ['uid-two', 'item', 'CHANGED'], ['uid-two', 'solution', 'DEPENDENCY'],
  ]);
});

test('editing only an explanation queues only that UID solution', t => {
  const f = fixture(t);
  f.seed();
  f.edit(0, { solution: 'SET x=1+1' });
  assert.deepEqual(rows(f.queue()), [['uid-one', 'solution', 'CHANGED']]);
});

test('question order, display numbers, object order and JS whitespace do not invalidate review', t => {
  const f = fixture(t);
  f.seed();
  const first = Object.fromEntries(Object.entries(f.questions[0]).reverse());
  f.draft([{ ...f.questions[1], id: 8 }, { ...first, id: 9, content: '\r\nfind x\r\n' }], '  \r\n', 4);
  assert.equal(f.queue().summary.total, 0);
});

test('same inputs produce zero work after recording passes, with no old bundle retained', t => {
  const f = fixture(t);
  const queue = f.queue();
  assert.equal(queue.summary.reasons.NEW, 7);
  for (const entry of queue.rows.filter(row => row.facet === 'item')) {
    freezeAnswer(f.env, queue.run, { uid: entry.uid, answer: 2, reasoning: 'algebra',
      assets: entry.uid === 'uid-one' ? ['assets/images/one.svg'] : [] });
  }
  const results = queue.rows.map(({ uid, facet }) => ({ uid, facet, result: 'PASS', evidence: evidence[facet] }));
  assert.equal(recordResults(f.env, { run: queue.run, results }).PASS, 7);
  const again = f.queue();
  assert.equal(again.rows.length, 0);
  assert.equal(again.summary.reused, 7);
  assert.ok(!fs.existsSync(path.join(f.root, 'review/bundle', queue.run)));
});

test('rejects out-of-queue recording without mutating any pass', t => {
  const f = fixture(t);
  f.seed();
  f.edit(0, { solution: 'changed explanation' });
  const queue = f.queue();
  assert.throws(() => recordResults(f.env, { run: queue.run, results: [
    { uid: 'uid-one', facet: 'solution', result: 'PASS', evidence: evidence.solution },
    { uid: 'uid-two', facet: 'meta', result: 'PASS', evidence: evidence.meta },
  ] }), /RECORD_OUTSIDE_QUEUE/u);
  assert.equal(f.read('review/queue.json').summary.PASS, 0);
  assert.deepEqual(rows(f.queue()), [['uid-one', 'solution', 'CHANGED']]);
});

test('a changed SVG and changed classification are independent', t => {
  const f = fixture(t);
  f.seed();
  f.write(SVG, '<svg xmlns="http://www.w3.org/2000/svg"><text>y</text></svg>');
  f.edit(1, { standardUnitKey: 'third' });
  assert.deepEqual(rows(f.queue()), [['uid-one', 'svg', 'CHANGED'], ['uid-two', 'meta', 'CHANGED']]);
});

test('a changed shared diagram reaches its student recipients only', t => {
  const f = fixture(t);
  const shared = 'archive/assets/images/shared.svg';
  f.write(shared, '<svg><text>before</text></svg>');
  f.questions.forEach(q => { q.sharedContext = 'pair'; });
  f.questions.push({ id: 3, questionUid: 'uid-three', content: 'unrelated', answer: '4', solution: 'SET z=4' });
  const writeExam = () => f.draft(f.questions, 'window.sharedContext = {pair: {image: "assets/images/shared.svg"}};\n');
  writeExam();
  f.git('add', '--', 'archive');
  f.commit('shared inputs');
  f.seed({ at: f.git('rev-parse', 'HEAD') });
  f.write(shared, '<svg><text>after</text></svg>');
  const queue = f.queue();
  assert.deepEqual(queue.rows.filter(row => row.facet === 'item').map(row => [row.uid, row.reason]), [
    ['uid-one', 'CHANGED'], ['uid-two', 'CHANGED'], ['uid-three', 'NEW'],
  ]);
});

test('blind R1 gives neither the stored answer, the solution nor meta until freeze', t => {
  const f = fixture(t);
  const queue = f.queue({ stage: 'R1' });
  const item = queue.rows.find(row => row.uid === 'uid-one' && row.facet === 'item');
  const meta = queue.rows.find(row => row.uid === 'uid-one' && row.facet === 'meta');
  const bundle = f.read('review/' + item.file);
  assert.equal(bundle.student.content, 'find x');
  assert.equal(bundle.answer, undefined);
  assert.equal(bundle.meta, undefined);
  assert.equal(bundle.explanation, undefined);
  assert.ok(!fs.existsSync(path.join(f.root, 'review', meta.file)));
  assert.throws(() => freezeAnswer(f.env, queue.run, { uid: 'uid-one', answer: '2', reasoning: 'solved' }), /UNREAD_STUDENT_ASSET/u);
  assert.throws(() => recordResults(f.env, { run: queue.run, results: [
    { uid: 'uid-one', facet: 'item', result: 'PASS', evidence: evidence.item },
  ] }), /BLIND_ANSWER_FREEZE_REQUIRED/u);
  const disclosed = freezeAnswer(f.env, queue.run, { uid: 'uid-one', answer: '2', reasoning: 'solved',
    assets: ['assets/images/one.svg'] });
  assert.equal(f.read('review/' + disclosed.file).answer.answer, '2');
  assert.ok(f.read('review/' + meta.file).meta);
  assert.throws(() => freezeAnswer(f.env, queue.run, { uid: 'uid-one', answer: '3', reasoning: 'changed',
    assets: ['assets/images/one.svg'] }), /BLIND_ANSWER_ALREADY_FROZEN/u);
});

test('known historical PASS uses that content; unknown historical PASS starts at current baseline', t => {
  const f = fixture(t);
  f.edit(0, { solution: 'now' });
  const counts = migrate(f.env, { input: [
    { uid: 'uid-one', facet: 'solution', source: SOURCE, result: 'PASS', revision: f.base, evidence: evidence.solution },
    { uid: 'uid-one', facet: 'item', source: SOURCE, result: 'PASS', evidence: { item_review: 'proof:old-pass' } },
  ] });
  assert.equal(counts.imported, 2);
  assert.equal(counts.baseline, 1);
  assert.equal(f.read('review/ledger/uid-one.json').facets.item.baseline, true);
  assert.deepEqual(rows(f.queue()).filter(row => row[0] === 'uid-one'), [
    ['uid-one', 'solution', 'CHANGED'], ['uid-one', 'svg', 'NEW'], ['uid-one', 'meta', 'NEW'],
  ]);
  f.edit(0, { content: 'updated question' });
  assert.equal(rows(f.queue())[0][2], 'CHANGED');
});

test('a missing proof queues only that proof, and rule changes alone do not enqueue passes', t => {
  const f = fixture(t);
  f.seed({ omit: ['solution'] });
  migrate(f.env, { input: [
    { uid: 'uid-one', facet: 'solution', source: SOURCE, result: 'PASS', revision: f.base,
      evidence: { solution_review: 'proof:historic' } },
    { uid: 'uid-two', facet: 'solution', source: SOURCE, result: 'PASS', revision: f.base, evidence: evidence.solution },
  ] });
  const queue = f.queue();
  assert.deepEqual(rows(queue), [['uid-one', 'solution', 'MISSING_EVIDENCE']]);
  const packet = f.read('review/' + queue.rows[0].file);
  assert.deepEqual(packet.missingEvidence, ['curriculum']);
  assert.equal(packet.student, undefined);
  assert.throws(() => recordResults(f.env, { run: queue.run, results: [
    { uid: 'uid-one', facet: 'solution', result: 'PASS', evidence: evidence.solution },
  ] }), /ONLY_MISSING_EVIDENCE_ALLOWED/u);
  recordResults(f.env, { run: queue.run, results: [
    { uid: 'uid-one', facet: 'solution', result: 'PASS', evidence: { curriculum: 'proof:old-curriculum' } },
  ] });
  f.env.contract.rule = 'v2';
  f.env.contract.facets.solution.push('new_proof');
  assert.equal(f.queue().summary.total, 0);
});

test('explicit manual scope, missing references and stale results stay local to the affected UID', t => {
  const f = fixture(t);
  f.seed();
  const queue = f.queue({ manual: [{ uid: 'uid-two', facet: 'meta' }] });
  assert.deepEqual(rows(queue), [['uid-two', 'meta', 'MANUAL']]);
  f.edit(1, { standardUnitKey: 'changed-after-queue' });
  assert.throws(() => recordResults(f.env, { run: queue.run, results: [
    { uid: 'uid-two', facet: 'meta', result: 'PASS', evidence: evidence.meta },
  ] }), /REVIEW_INPUT_CHANGED/u);
  f.edit(0, { image: 'assets/images/missing.svg' });
  const next = f.queue();
  assert.deepEqual(rows(next), [['uid-two', 'meta', 'CHANGED']]);
  assert.deepEqual(next.structure.issues.map(({ uid, code }) => [uid, code]), [['uid-one', 'ASSET_MISSING']]);
});

test('CLI prints the zero-work termination message', t => {
  const f = fixture(t);
  f.seed();
  const output = execFileSync(process.execPath, [tool, 'queue', '--source', SOURCE], { cwd: f.root, encoding: 'utf8' });
  assert.match(output, /검수 대상 0건/u);
});


test('a reused solution figure does not repeat when just the problem figure changes', t => {
  const f = fixture(t);
  f.questions[0].solutionImage = 'assets/images/solution.svg';
  f.write('archive/assets/images/solution.svg', '<svg><text>solution</text></svg>');
  f.draft(f.questions);
  f.git('add', '--', 'archive');
  f.commit('paired figures');
  migrate(f.env, { input: [
    { uid: 'uid-one', source: SOURCE, facet: 'svg', result: 'PASS', revision: f.git('rev-parse', 'HEAD'),
      evidence: { ...evidence.svg, solution_visual: 'proof:existing', solution_render: 'proof:existing-render' } },
  ] });
  f.write(SVG, '<svg><text>new problem diagram</text></svg>');
  const queue = f.queue({ stage: 'R3' });
  assert.deepEqual(rows(queue), [['uid-one', 'svg', 'CHANGED']]);
  assert.deepEqual(queue.rows[0].roles, ['problem']);
  const bundle = f.read('review/' + queue.rows[0].file);
  assert.ok(!bundle.assets.some(asset => asset.ref.endsWith('/solution.svg')));
  recordResults(f.env, { run: queue.run, results: [
    { uid: 'uid-one', facet: 'svg', result: 'PASS', evidence: evidence.svg },
  ] });
  assert.equal(f.queue({ stage: 'R3' }).summary.total, 0);
});

test('legacy publication proof is reused for its role without claiming the other role', t => {
  const f = fixture(t);
  f.questions[0].solutionImage = 'assets/images/solution.svg';
  f.write('archive/assets/images/solution.svg', '<svg><text>solution</text></svg>');
  f.draft(f.questions);
  f.write('archive/tools/geometry-equation/production/exam-figure-ledger/example.json', JSON.stringify({
    items: [{ ord: 1, state: 'PUBLISHED', figures: ['assets/images/solution.svg'] }],
  }));
  f.git('add', '--', 'archive');
  f.commit('published solution');
  const migrated = migrate(f.env, { sources: [SOURCE] });
  assert.equal(migrated.partial, 1);
  const queue = f.queue({ stage: 'R3' });
  const [work] = queue.rows;
  assert.deepEqual(rows(queue), [['uid-one', 'svg', 'MISSING_EVIDENCE']]);
  assert.deepEqual(work.roles, ['problem']);
  assert.deepEqual(work.missing, ['problem_visual', 'problem_render']);
});

test('an official render asset error reports only the referencing UID', t => {
  const f = fixture(t);
  f.seed();
  const queue = f.queue({ renderReports: [{
    schemaVersion: 'JS_ARCHIVE_CODEX_MACHINE_CAPTURE_V1', loadedJs: { path: SOURCE },
    status: 'CAPTURE_BLOCKED', cases: [], blocker: { reason: 'ASSET_DECODE_FAILED:/' + SVG },
  }] });
  assert.equal(queue.structure.render, 'FAIL');
  assert.equal(queue.rows.length, 0);
  assert.deepEqual(queue.structure.issues.map(({ uid, code }) => [uid, code]), [['uid-one', 'RENDER']]);
});

test('review tools and working state are outside native registration lane inputs', () => {
  const root = fileURLToPath(new URL('../', import.meta.url));
  for (const lane of nativeLanes(root)) {
    for (const file of ['tools/uid-review.mjs', 'tools/uid-review/data.mjs', 'tools/uid-review/migration.mjs',
      'review/queue.json', 'review/bundle/item.json', 'review/ledger/uid-one.json', 'review/required_evidence.json']) {
      assert.ok(!compilePatterns(lane.inputs)(file), lane.id + ': ' + file);
    }
  }
});
