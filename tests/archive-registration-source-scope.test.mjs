import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import { planMetadataRegistration, planSourceRegistration } from '../tools/ci/archive-registration-source-scope.mjs';
import { refreshScopedQuestionIndex } from '../archive/tools/scoped-question-index.mjs';
import { refreshScopedMetadata } from '../tools/ci/archive-registration-refresh-metadata.mjs';
import { fingerprint, indexRows, nativeLanes, compilePatterns, STATE } from '../tools/ci/archive-registration-writer.mjs';
import { assembleMetadataFile, shardKey, SHARD_DIR } from '../archive/tools/meta-foundation/question-metadata-format.mjs';
import extensionKeyExtractor from '../archive/tools/archive2-extension-key-extract.cjs';

const SOURCE_A = 'archive/exams/original/샘플-A.js';
const SOURCE_B = 'archive/exams/original/샘플-B.js';
const SIMILAR = 'archive/exams/similar/middle/m1/샘플-유사.js';
const DB = 'archive/db.js';
const IDENTITY = 'archive/data/question_identity_map.json';
const questions = [
  { id: 1, content: '첫 문항', choices: ['1', '2'], solution: '첫 해설', solutionImage: 'assets/old.svg' },
  { id: 2, content: '둘째 문항', choices: ['3', '4'], solution: '둘째 해설' },
];
const sourceFile = file => file.slice('archive/exams/'.length);
const META = SHARD_DIR + '/' + shardKey(sourceFile(SOURCE_A));
const sha256 = value => crypto.createHash('sha256').update(value).digest('hex');
const fromBank = rows => 'window.questionBank = ' + JSON.stringify(rows) + ';\n';
const fromExamData = (rows, title = '시험지') => 'window.examData = ' + JSON.stringify({ title, questions: rows }) + ';\n';

function fixture(t, { explicit = false, secondSource = SOURCE_B, ledger = false } = {}) {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'archive-registration-source-scope-'));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  const git = (...args) => execFileSync('git', args, { cwd: root, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim();
  git('init', '-q', '--initial-branch=main');
  git('config', 'user.name', 'Fixture');
  git('config', 'user.email', 'fixture@example.invalid');
  git('config', 'core.autocrlf', 'false');
  const write = (file, bytes) => {
    const full = path.join(root, file);
    fs.mkdirSync(path.dirname(full), { recursive: true });
    fs.writeFileSync(full, bytes);
  };
  const commit = message => { git('add', '-A'); git('commit', '-qm', message); return git('rev-parse', 'HEAD'); };
  const uidFor = (file, q) => 'qid_v1_' + sha256(file + '#' + q.id);
  const sourceA = explicit ? questions.map(q => ({ ...q, questionUid: uidFor(SOURCE_A, q) })) : questions;
  write(SOURCE_A, fromBank(sourceA));
  write(secondSource, fromExamData(questions));
  if (ledger) write('archive/data/legacy-similar-reviewed/example.review.json', JSON.stringify({ sourceFile: sourceFile(secondSource) }));
  write(DB, 'window.mainDB = ' + JSON.stringify({
    exams: [SOURCE_A, secondSource].map(file => ({ file: sourceFile(file), qCount: questions.length, primaryStandardCourse: '중1', grade: '중1', subject: '수학', school: '중학교', year: '25', semester: 1, examType: '중간' })),
  }) + ';\n');
  const records = [SOURCE_A, secondSource].flatMap(file => questions.map(q => ({
      sourceArchiveFile: sourceFile(file), sourceOrdinal: q.id, sourceQuestionNo: q.id,
      questionUid: uidFor(file, q),
  })));
  write(IDENTITY, JSON.stringify({
    explicitSourceFiles: explicit ? [sourceFile(SOURCE_A)] : [],
    records,
  }));
  const metadata = records.filter(row => row.sourceArchiveFile === sourceFile(SOURCE_A))
    .map(row => ({ questionUid: row.questionUid, sourceArchiveFile: row.sourceArchiveFile, sourceOrdinal: row.sourceOrdinal, difficulty: 2 }));
  write('.gitignore', '/archive/data/question_metadata.json\n');
  write(META, JSON.stringify(metadata));
  write(SHARD_DIR + '/_head.json', '{"recordsPosition":0}\n');
  write('archive/assets/old.svg', '<svg/>\n');
  commit('registered inputs and projections');
  const sharedLane = { inputs: ['archive/exams/', SHARD_DIR + '/', DB, IDENTITY], outputs: [DB, IDENTITY, SHARD_DIR + '/*.json'] };
  const inputFingerprint = (rows, lane) => fingerprint(rows, lane.inputs, lane.excludeInputs);
  const registered = indexRows(root);
  const cachedShared = {
    enabled: true, inputDigest: inputFingerprint(registered, sharedLane), outputDigest: fingerprint(registered, sharedLane.outputs),
  };
  write(STATE, JSON.stringify({ lanes: { shared: cachedShared } }));
  const baseCommit = commit('verify the shared lane');
  const planOptions = (proof = cachedShared) => ({
    root, currentRows: indexRows(root), cachedShared: proof, sharedLane, inputFingerprint, outputFingerprint: fingerprint,
  });
  const plan = proof => planSourceRegistration(planOptions(proof));
  const planMetadata = () => planMetadataRegistration(planOptions());
  return { root, git, write, commit, baseCommit, cachedShared, plan, planMetadata, sourceA, metadata };
}

test('combines source edits from the committed proof across intervening merges', t => {
  const f = fixture(t);
  const editedA = fromBank([{ ...questions[0], solution: '고친 해설', solutionImage: 'assets/new.svg' }, questions[1]]);
  f.write(SOURCE_A, editedA);
  f.commit('first source edit');
  f.write('archive/assets/old.svg', '<svg id="changed"/>\n');
  f.write('archive/data/item-4slot/fixture.json', '{}\n');
  f.commit('independent asset and compact edits');
  const editedB = fromExamData([questions[0], { ...questions[1], choices: ['7', '8'] }]);
  f.write(SOURCE_B, editedB);
  f.commit('second source edit');

  const plan = f.plan();
  assert.equal(plan.baseCommit, f.baseCommit);
  assert.deepEqual(plan.sources.map(source => ({
    file: source.sourceFile, fields: source.changedFields, ordinals: source.changedOrdinals, reused: source.indexInputsUnchanged,
  })), [
    { file: sourceFile(SOURCE_A), fields: ['solution', 'solutionImage'], ordinals: [1], reused: true },
    { file: sourceFile(SOURCE_B), fields: ['choices'], ordinals: [2], reused: false },
  ]);
  assert.equal(plan.sources[0].beforeBlob, f.git('rev-parse', f.baseCommit + ':' + SOURCE_A));
  assert.equal(plan.sources[0].afterBlob, f.git('rev-parse', 'HEAD:' + SOURCE_A));
  assert.equal(plan.sources[0].beforeSha256, sha256(fromBank(questions)));
  assert.equal(plan.sources[0].afterSha256, sha256(editedA));
  assert.equal(plan.sources[0].byteDelta, Buffer.byteLength(editedA) - Buffer.byteLength(fromBank(questions)));
});

test('detects a change to the index presence flag when a solution image is introduced', t => {
  const f = fixture(t);
  f.write(SOURCE_A, fromBank([questions[0], { ...questions[1], solutionImage: 'assets/new.svg' }]));
  f.commit('add a solution image');
  assert.equal(f.plan().sources[0].indexInputsUnchanged, false);
});

test('an enrolled UID keeps its position but its changed identity fingerprint requires an identity update', t => {
  const f = fixture(t, { explicit: true });
  f.write(SOURCE_A, fromBank([{ ...f.sourceA[0], solution: '해설 수정' }, f.sourceA[1]]));
  f.commit('change an enrolled question');
  const source = f.plan().sources[0];
  assert.deepEqual(source.changedUids, [f.sourceA[0].questionUid]);
  assert.equal(source.identityInputsUnchanged, false);
  assert.equal(source.indexInputsUnchanged, true);
});

test('the SVG accessibility and generated extension-key indexes independently select their inputs', () => {
  const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
  const lanes = nativeLanes(root);
  const input = id => compilePatterns(lanes.find(lane => lane.id === id).inputs);
  const svg = input('studentIndexes'), ext = input('extensionKeys');
  for (const source of extensionKeyExtractor.SOURCE_ROOTS) {
    const definitions = source.dirs
      ? source.dirs.flatMap(dir => [source.root + '/' + dir + '/near.json', source.root + '/2022/m1/' + dir + '/deep/deep.json'])
      : [source.root + '/child/definitions.json'];
    for (const file of definitions) assert.equal(ext(file), true, file);
  }
  for (const file of ['archive/assets/images/figure.svg', 'archive/exams/original/exam.js', 'archive/generated/lite/v1/shards/quiz.js']) {
    assert.equal(svg(file), true, file);
    assert.equal(ext(file), false, file);
  }
  assert.equal(svg('archive/data/meta-foundation/extensions/definitions.json'), false);
  const selects = file => lanes.filter(lane => compilePatterns(lane.inputs)(file) && !compilePatterns(lane.excludeInputs ?? [])(file))
    .map(lane => lane.id);
  assert.deepEqual(selects('docs/ordinary-notes.md'), []);
  assert.deepEqual(selects('archive/assets/images/ordinary-picture.svg'), ['studentIndexes', 'fourSlot']);
  assert.deepEqual(selects('archive/data/item-4slot/example.json'), ['fourSlot']);
});

test('refuses source scope for stale proofs, dirty source bytes, and shared metadata mixed with the source edit', t => {
  const f = fixture(t);
  const edited = fromBank([{ ...questions[0], solution: '고친 해설' }, questions[1]]);
  f.write(SOURCE_A, edited);
  f.commit('change a solution');
  assert.ok(f.plan());
  assert.equal(f.plan({ ...f.cachedShared, inputDigest: 'wrong proof' }), null);
  f.write(SOURCE_A, edited + '// unstaged bytes\n');
  assert.equal(f.plan(), null);
  f.write(SOURCE_A, edited);
  f.write(META, '{"changed":true}\n');
  f.commit('change a shared metadata input');
  assert.equal(f.plan(), null);
});

test('metadata-only registration proves the same UID joins and executes the metadata and catalog closure', t => {
  const f = fixture(t);
  const edited = JSON.stringify([{ ...f.metadata[0], difficulty: 4 }, f.metadata[1]]);
  f.write(META, edited);
  f.commit('edit review metadata');
  const plan = f.planMetadata();
  assert.equal(f.plan(), null);
  assert.equal(plan.baseCommit, f.baseCommit);
  assert.deepEqual(plan.metadataChanges, [{
    path: META, beforeBlob: f.git('rev-parse', f.baseCommit + ':' + META),
    afterBlob: f.git('rev-parse', 'HEAD:' + META), afterSha256: sha256(edited),
  }]);
  assembleMetadataFile(f.root);
  const commands = [];
  const run = (program, args) => { commands.push(args); return { status: 0 }; };
  assert.deepEqual(refreshScopedMetadata({ root: f.root, scope: plan, run }), {
    status: 'SCOPED_METADATA_REGISTRATION_VERIFIED', metadataPaths: [META],
  });
  assert.deepEqual(commands, [
    ['archive/tools/meta-foundation/compile-meta-foundation.mjs', '--write'],
    ['archive/tools/meta-foundation/materialize-meta-v2-payloads.mjs', '--write'],
    ['archive/build_db.py', '--metadata-only'],
  ]);
  f.write(META, edited + '\n');
  assert.throws(() => refreshScopedMetadata({ root: f.root, scope: plan, run }), /REGISTRATION_METADATA_SCOPE_BYTES_CHANGED/);
  assert.equal(commands.length, 3);
});

test('a reassigned metadata ordinal or mixed source edit requires the complete route', t => {
  const f = fixture(t);
  f.write(META, JSON.stringify([{ ...f.metadata[0], sourceOrdinal: 2 }, f.metadata[1]]));
  f.commit('reassign metadata');
  assert.equal(f.planMetadata(), null);
  f.write(META, JSON.stringify([{ ...f.metadata[0], difficulty: 4 }, f.metadata[1]]));
  f.write(SOURCE_A, fromBank([{ ...questions[0], solution: '달라진 해설' }, questions[1]]));
  f.commit('edit metadata and a source');
  assert.equal(f.planMetadata(), null);
  assert.equal(f.plan(), null);
});

for (const [name, mutate] of [
  ['add a source', f => f.write('archive/exams/original/new.js', fromBank(questions))],
  ['delete a source', f => fs.unlinkSync(path.join(f.root, SOURCE_B))],
  ['change a UID', f => f.write(SOURCE_A, fromBank([{ ...questions[0], questionUid: 'changed' }, questions[1]]))],
  ['change question count', f => f.write(SOURCE_A, fromBank(questions.slice(0, 1)))],
  ['move content between unchanged question IDs', f => f.write(SOURCE_A,
    fromBank([{ ...questions[1], id: 1 }, { ...questions[0], id: 2 }]))],
  ['change a header', f => f.write(SOURCE_B, fromExamData(questions, '새 제목'))],
  ['change the shared output', f => f.write(DB, 'window.mainDB = { exams: [] };\n')],
  ['change checkout attributes', f => f.write('.gitattributes', '*.js text eol=crlf\n')],
  ['introduce invalid JS', f => f.write(SOURCE_A, 'window.questionBank = [\n')],
  ['introduce inherited question fields', f => f.write(SOURCE_A, "Object.prototype.standardUnit = 'different';\n" + fromBank(questions))],
]) {
  test('requires complete registration when changes ' + name, t => {
    const f = fixture(t);
    f.write(SOURCE_A, fromBank([{ ...questions[0], solution: '고친 해설' }, questions[1]]));
    mutate(f);
    f.commit(name);
    assert.equal(f.plan(), null);
  });
}

test('similar figure and explanation deltas reproduce all three full legacy index outputs byte-for-byte', t => {
  const f = fixture(t, { secondSource: SIMILAR });
  const archive = path.join(f.root, 'archive');
  const generator = fileURLToPath(new URL('../archive/tools/build-question-index.mjs', import.meta.url));
  const generate = () => execFileSync(process.execPath, [generator], { cwd: f.root,
    env: { ...process.env, GEOMETRY_ARCHIVE_ROOT: archive, GEOMETRY_REPO_ROOT: f.root } });
  const snapshots = () => ['question-index.js', 'question-index-report.md', 'question-index-audit.md']
    .map(name => fs.readFileSync(path.join(archive, name), 'utf8'));
  generate();
  const changed = [{ ...questions[0], image: 'assets/new.svg' },
    { ...questions[1], solution: '새 해설', solutionImage: 'assets/new-solution.svg', solutionPlanRef: 'archive/tools/geometry-equation/production/plans/sample.json' }];
  f.write(SIMILAR, fromExamData(changed));
  f.commit('publish two reviewed similar figures');
  const { sources } = f.plan();
  assert.deepEqual(sources[0].changedOrdinals, [1, 2]);
  assert.deepEqual(sources[0].visualIndexChanges.map(edit => edit.ordinal), [1, 2]);
  refreshScopedQuestionIndex(archive, sources, sources[0].byteDelta);
  const scoped = snapshots();
  generate();
  assert.deepEqual(scoped, snapshots());
});

test('a changed similar classification or reviewed legacy binding uses complete registration', t => {
  for (const ledger of [false, true]) {
    const f = fixture(t, { secondSource: SIMILAR, ledger });
    const edit = ledger ? { solutionImage: 'assets/other.svg' } : { standardUnitKey: 'M1-01' };
    f.write(SIMILAR, fromExamData([{ ...questions[0], ...edit }, questions[1]]));
    f.commit('change linked input');
    assert.equal(f.plan(), null);
  }
});
