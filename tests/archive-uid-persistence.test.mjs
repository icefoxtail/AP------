import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';
import test from 'node:test';
import { backfillQuestionUids } from '../archive/tools/intelligence/backfill-question-uids.mjs';
import { runJs, sourceFingerprint, syncQuestionIdentityMap } from '../archive/tools/intelligence/sync-question-identity-map-v1.mjs';
import slots from '../tools/4slot/build-4slot-runtime.cjs';
import slotConsumer from '../archive/item-4slot.js';

const repoRoot = fileURLToPath(new URL('../', import.meta.url));
const sourceFile = 'original/middle/m1/1final/uid-fixture.js';
const sourcePath = 'archive/exams/' + sourceFile;
const compactPath = 'archive/data/item-4slot/' + sourceFile.replace(/\.js$/, '.4slot.json');
const mapPath = 'archive/data/question_identity_map.json';
const catalogPath = 'archive/data/archive2-catalog.json';
const uid = number => 'qid_v1_' + number.toString(16).padStart(64, '0');
const sha = text => createHash('sha256').update(text).digest('hex');
const bankText = bank => 'window.examData = {questions:' + JSON.stringify(bank, null, 2) + '};\n';
const payload = ({ format, given, goal, method, condition, candidates }) => ({ format, given, goal, method, condition, candidates });

function fixture(t) {
  const temp = os.tmpdir();
  const root = fs.mkdtempSync(path.join(temp, 'apmath-uid-persistence-'));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  const read = rel => fs.readFileSync(path.join(root, rel), 'utf8');
  const write = (rel, data) => {
    const file = path.join(root, rel);
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, typeof data === 'string' ? data : JSON.stringify(data));
  };
  const git = (...args) => execFileSync('git', ['-C', root, ...args], { stdio: 'pipe' });
  git('init', '-q');
  git('-c', 'user.name=UID fixture', '-c', 'user.email=uid@example.invalid', 'commit', '--allow-empty', '-qm', 'fixture');
  const writeDb = files => write('archive/db.js', 'window.mainDB = ' + JSON.stringify({ exams: files.map(file => ({ file })) }) + ';');
  const bank = [
    { id: 6, question: 'Solve x + 1 = 4.', answer: '3', solution: 'Subtract 1.' },
    { id: 7, content: 'Solve x + 2 = 7.', answer: '5', solution: 'Subtract 2.' },
    { id: 8, content: 'Solve 3x = 6.', answer: '2', solution: 'Divide by 3.' }
  ];
  const text = bankText(bank);
  const dictionary = {
    dictionaryVersion: 'uid-fixture',
    terms: [{ id: 1, ko: '값' }, { id: 2, ko: '등식' }, { id: 3, ko: '계산' }, { id: 4, ko: '미지수' }]
  };
  const items = bank.map(({ id }) => ({
    ordinal: id, format: '단답', given: [1], goal: [2], method: [id === 7 ? 4 : 3], condition: [], candidates: []
  }));
  const compact = { schemaVersion: 'archive-meta-4slot-compact-v1', sourceArchiveFile: sourceFile,
    sourceGitBlobSha: slots.blob(text), dictionaryVersion: dictionary.dictionaryVersion, items };
  const records = bank.map((question, index) => ({
    questionUid: uid(question.id), legacyQKey: sourceFile + '_' + question.id,
    sourceArchiveFile: sourceFile, sourceOrdinal: index + 1, sourceQuestionNo: question.id, sourceFingerprint: sourceFingerprint(question)
  }));
  write(sourcePath, text);
  write(compactPath, compact);
  write('docs/architecture/4slot/term-dictionary-v1.6.json', dictionary);
  write(mapPath, { schemaVersion: 'question-identity-map-v1', records });
  writeDb([sourceFile]);
  const backfill = (write = false) => backfillQuestionUids({ root, sources: [sourceFile], write })[0];
  const sync = () => syncQuestionIdentityMap({ root, sourceFile });
  const readBank = () => JSON.parse(JSON.stringify(runJs(sourceFile, read(sourcePath))));
  return { root, read, write, git, writeDb, bank, compact, records, readBank, backfill, sync };
}

test('an enrolled source keeps saved UIDs, current positions and authored 4slot values after reordering and editing', t => {
  const f = fixture(t);
  const originalSource = f.read(sourcePath), originalCompact = f.read(compactPath);
  assert.equal(f.backfill().status, 'READY');
  assert.equal(f.read(sourcePath), originalSource);
  assert.equal(f.read(compactPath), originalCompact);
  assert.equal(f.backfill(true).status, 'WRITTEN');
  const persistedCompact = f.read(compactPath);
  assert.deepEqual(JSON.parse(persistedCompact).items.map(({ questionUid, ...item }) => item), f.compact.items);
  assert.equal(f.sync().explicitChanges, 1);
  const savedStudentUid = uid(7);
  const noLegacyHistory = { readBlob: () => assert.fail('enrolled UID path loaded an old source blob') };
  const previous = slots.build(f.root, noLegacyHistory).index;
  assert.equal(previous.counts.registered, 3);
  assert.equal(previous.counts.pending, 0);

  const current = f.readBank();
  [current[1], current[2]] = [current[2], current[1]];
  current[2].solution = 'Subtract 2 from both sides to get 5.';
  current[2].id = 9;
  f.write(sourcePath, bankText(current));
  assert.equal(syncQuestionIdentityMap({ root: f.root }).explicitChanges, 1);
  const identity = JSON.parse(f.read(mapPath));
  assert.deepEqual(identity.records.map(row => row.questionUid).sort(), f.records.map(row => row.questionUid).sort());
  assert.equal(identity.lookup.bySourceFileAndOrdinal[sourceFile][3], savedStudentUid);
  assert.deepEqual(identity.lookup.byQuestionUid[savedStudentUid], { sourceArchiveFile: sourceFile, sourceOrdinal: 3, sourceQuestionNo: 9 });

  execFileSync(process.execPath, [path.join(repoRoot, 'archive/tools/intelligence/build-question-identity-runtime.mjs'), '--root', f.root]);
  const context = { window: {} };
  vm.runInNewContext(f.read('archive/question-identity.js'), context);
  const live = context.window.resolveQuestionIdentityReference({ questionUid: savedStudentUid });
  assert.equal(live.sourceOrdinal, 3);
  assert.equal(f.readBank()[live.sourceOrdinal - 1].solution, current[2].solution);
  assert.equal(f.readBank()[live.sourceOrdinal - 1].questionUid, savedStudentUid);
  const { index } = slots.build(f.root, { previous, ...noLegacyHistory });
  const active = slotConsumer.createIndex(index);
  assert.equal(active.get(savedStudentUid).sourceOrdinal, 3);
  assert.equal(active.get(savedStudentUid).sourceDisplayNumber, 9);
  assert.equal(active.get(savedStudentUid).sourceBinding, 'EXPLICIT_QUESTION_UID');
  for (const row of previous.records) assert.deepEqual(payload(active.get(row.questionUid)), payload(row));
  assert.equal(f.read(compactPath), persistedCompact);
  assert.equal(slots.verify(index).status, 'PASS');
  const mapBytes = f.read(mapPath);
  assert.equal(f.sync().status, 'NO_CHANGE');
  assert.equal(f.read(mapPath), mapBytes);
});

test('ambiguity, an unenrolled UID alias, and v0 slots stay out of explicit migration', t => {
  const f = fixture(t);
  const mapBytes = f.read(mapPath);
  const legacy = [{ ...f.bank[0], questionUid: uid(99) }, ...f.bank.slice(1)];
  f.write(sourcePath, bankText(legacy));
  assert.equal(syncQuestionIdentityMap({ root: f.root }).status, 'NO_CHANGE');
  assert.throws(f.sync, /missing explicit questionUid/);
  assert.equal(f.backfill(true).status, 'UNRESOLVED');
  assert.equal(f.read(mapPath), mapBytes);
  const reorderedLegacy = [f.bank[1], f.bank[0], f.bank[2]];
  f.write(sourcePath, bankText(reorderedLegacy));
  assert.match(f.backfill(true).reason, /cannot prove legacy identity/);
  assert.equal(f.read(sourcePath), bankText(reorderedLegacy));

  f.write(sourcePath, bankText(f.bank));
  const oldCompact = { ...f.compact, schemaVersion: 'archive-meta-4slot-v0',
    items: f.compact.items.map(({ ordinal, given, goal, method, condition }) => ({
      sourceOrdinal: ordinal, slots: { given, goal, method, condition }
    })) };
  f.write(compactPath, oldCompact);
  assert.match(f.backfill(true).reason, /unsupported compact source or schema/);
  assert.equal(f.read(sourcePath), bankText(f.bank));
  assert.equal(f.read(compactPath), JSON.stringify(oldCompact));
});

test('technical conflicts preserve previous projections and retired UIDs cannot be reused', t => {
  const f = fixture(t);
  f.backfill(true);
  f.sync();
  const bank = f.readBank();
  const before = f.read(mapPath);
  const previous = slots.build(f.root).index;
  for (const faulty of [
    bankText([bank[0], { ...bank[1], questionUid: uid(6) }, bank[2]]),
    bankText([bank[0], { ...bank[1], questionUid: '' }, bank[2]]),
    'window.examData={invalid'
  ]) {
    f.write(sourcePath, faulty);
    assert.throws(f.sync);
    assert.equal(f.read(mapPath), before);
    assert.deepEqual(slots.build(f.root, { previous }).index.records, previous.records);
  }

  const next = [bank[0], { ...bank[1], id: 10, questionUid: uid(10) }, bank[2]];
  f.write(sourcePath, bankText(next));
  f.sync();
  const activeMap = JSON.parse(f.read(mapPath));
  assert.equal(activeMap.lookup.byQuestionUid[uid(7)], undefined);
  assert.deepEqual(activeMap.retiredExplicitQuestionUids, [uid(7)]);
  assert.equal(activeMap.lookup.byQuestionUid[uid(10)].sourceOrdinal, 2);
  const active = slots.build(f.root, { previous }).index;
  assert.equal(active.records.some(row => row.questionUid === uid(7)), false);
  assert.equal(active.pending[0].reason, 'SOURCE_EXPLICIT_UID_RETIRED');
  const after = f.read(mapPath);
  f.write(sourcePath, bankText(bank));
  assert.throws(f.sync, /retired questionUid reused/);
  assert.equal(f.read(mapPath), after);
});

test('a file removed from the database is reported without retiring its UIDs or minting replacement UIDs', t => {
  const f = fixture(t);
  f.backfill(true);
  f.sync();
  const before = f.read(mapPath);
  f.writeDb([]);
  assert.deepEqual(syncQuestionIdentityMap({ root: f.root }).explicitFilesMissingFromDb, [sourceFile]);
  assert.equal(f.read(mapPath), before);

  const destination = sourceFile.replace(/fixture\.js$/, 'renamed.js');
  const sourceBytes = f.read(sourcePath);
  fs.unlinkSync(path.join(f.root, sourcePath));
  f.writeDb([destination]);
  f.write('archive/exams/' + destination, sourceBytes);
  assert.throws(() => syncQuestionIdentityMap({ root: f.root }), /enrolled or retired questionUid occurs in an unenrolled source/);
  assert.equal(f.read(mapPath), before);

  const oldBuilder = 'archive/tools/intelligence/build-question-identity-map.mjs';
  f.write(oldBuilder, fs.readFileSync(path.join(repoRoot, oldBuilder), 'utf8'));
  assert.throws(() => execFileSync(process.execPath, [path.join(f.root, oldBuilder)], { stdio: 'pipe' }), /cannot rebuild an identity map with enrolled UID sources/);
  assert.equal(f.read(mapPath), before);
});

function publishedCatalog(f) {
  const source = f.read(sourcePath);
  return { schemaVersion: 'archive2-v1',
    sourceHashes: [[sourceFile, sha(source.replace(/^\uFEFF/, '').replace(/\r\n/g, '\n'))]],
    sourceRawHashes: [[sourceFile, sha(source)]],
    records: f.records.map(({ questionUid, sourceOrdinal, sourceQuestionNo }) => ({
      sourceFile, questionUid, sourceOrdinal, sourceQuestionNo, identityStatus: 'VERIFIED'
    })) };
}

test('matching current catalogue allows transfer from a stale map and recovers only proven 4slot joins', t => {
  const f = fixture(t);
  const source = bankText(f.bank).replace(/\n/g, '\r\n');
  f.write(sourcePath, source);
  const pc = publishedCatalog(f);
  f.write(catalogPath, pc);
  const staleRows = f.records.map(row => ({ ...row, sourceFingerprint: '0'.repeat(64) }));
  f.write(mapPath, { schemaVersion: 'question-identity-map-v1', records: staleRows });
  const legacyCompact = { ...f.compact, sourceGitBlobSha: '1'.repeat(40) };
  f.write(compactPath, legacyCompact);
  const compactBytes = f.read(compactPath);
  const prior4Slots = {
    schemaVersion: slots.SCHEMA,
    files: [{ path: compactPath, compactSha256: sha(compactBytes), sourceArchiveFile: sourceFile,
      sourceGitBlobSha: legacyCompact.sourceGitBlobSha, currentSourceBlobSha: slots.blob(source), itemCount: 3 }],
    records: f.records.slice(0, 2).map(row => ({ ...row, compactPath, sourceDisplayNumber: row.sourceQuestionNo })),
    pending: [{ path: compactPath, ordinal: 8, reason: 'IDENTITY_NUMBER_MISMATCH' }]
  };
  const mapBytes = f.read(mapPath);
  f.write(slots.OUTPUT, prior4Slots);
  assert.match(f.backfill(true).reason, /cannot prove legacy compact binding at display number 8/);
  assert.equal(f.read(sourcePath), source);
  assert.equal(f.read(compactPath), compactBytes);
  assert.equal(f.read(mapPath), mapBytes);
  prior4Slots.pending[0].reason = 'STALE_STUDENT_PAYLOAD';
  f.write(slots.OUTPUT, prior4Slots);
  assert.equal(f.backfill(true).identityBasis, 'CURRENT_CATALOG');
  const backfilled = f.read(sourcePath);
  f.write(sourcePath, backfilled.replace('Subtract 1.', 'A different solution.'));
  assert.throws(f.sync, /current source does not match the registered catalogue snapshot/);
  assert.equal(f.read(mapPath), mapBytes);
  f.write(sourcePath, backfilled);
  f.sync();
  fs.unlinkSync(path.join(f.root, catalogPath));
  const reordered = f.readBank().reverse();
  reordered[1].solution = 'Rearranged and improved after the transfer.';
  f.write(sourcePath, bankText(reordered));
  assert.equal(f.sync().explicitChanges, 1);
  const active = slots.build(f.root, { previous: null, readBlob: () => assert.fail('registered path read history') });
  assert.equal(slots.verify(active.index).verified, 3);
  for (const [i, question] of reordered.entries()) assert.equal(slotConsumer.createIndex(active.index).get(question.questionUid).sourceOrdinal, i + 1);
});

test('stale or conflicting catalogue snapshots do not switch to the old fingerprint', t => {
  const f = fixture(t);
  const catalog = publishedCatalog(f);
  const state = f.read(sourcePath);
  catalog.sourceRawHashes[0][1] = '0'.repeat(64);
  f.write(catalogPath, catalog);
  assert.match(f.backfill(true).reason, /current source does not match/);
  catalog.sourceRawHashes = [];
  catalog.records[1].questionUid = catalog.records[0].questionUid;
  f.write(catalogPath, catalog);
  assert.match(f.backfill(true).reason, /conflicting catalogue UID/);
  assert.equal(f.read(sourcePath), state);
});

test('CRLF imports can use the exact tracked LF snapshot of both source and compact', t => {
  const f = fixture(t);
  const originalSource = f.read(sourcePath);
  f.write(catalogPath, publishedCatalog(f));
  const compact = { ...f.compact, sourceGitBlobSha: '1'.repeat(40) };
  const originalCompact = JSON.stringify(compact, null, 2) + '\n';
  const sourceCrlf = originalSource.replace(/\n/g, '\r\n');
  const compactCrlf = originalCompact.replace(/\n/g, '\r\n');
  f.write(sourcePath, sourceCrlf);
  f.write(compactPath, compactCrlf);
  f.write(slots.OUTPUT, {
    schemaVersion: slots.SCHEMA,
    files: [{ path: compactPath, compactSha256: sha(originalCompact), sourceArchiveFile: sourceFile,
      sourceGitBlobSha: compact.sourceGitBlobSha, currentSourceBlobSha: slots.blob(originalSource), itemCount: 3 }],
    records: f.records.slice(0, 2).map(row => ({ ...row, compactPath, sourceDisplayNumber: row.sourceQuestionNo })),
    pending: [{ path: compactPath, ordinal: 8, reason: 'STALE_STUDENT_PAYLOAD' }]
  });
  assert.match(f.backfill(true).reason, /current source does not match/);
  f.write('.gitattributes', '*.js text eol=lf\n*.json text eol=lf\n');
  f.git('add', '.gitattributes', sourcePath, compactPath);
  assert.equal(String(f.git('rev-parse', ':' + sourcePath)).trim(), slots.blob(originalSource));
  assert.equal(String(f.git('rev-parse', ':' + compactPath)).trim(), slots.blob(originalCompact));

  f.write(sourcePath, sourceCrlf.replace('Subtract 1.', 'Actually edited.'));
  assert.match(f.backfill(true).reason, /current source does not match/);
  f.write(sourcePath, sourceCrlf);
  f.write(compactPath, compactCrlf.replace('단답', '서술'));
  assert.match(f.backfill(true).reason, /no matching registered snapshot/);
  assert.equal(f.read(sourcePath), sourceCrlf);
  f.write(compactPath, compactCrlf);
  assert.equal(f.backfill(true).identityBasis, 'CURRENT_CATALOG');
  assert.deepEqual(JSON.parse(f.read(compactPath)).items.map(({ questionUid, ...item }) => item), compact.items);
  assert.equal(f.sync().explicitChanges, 1);
  assert.equal(slots.verify(slots.build(f.root).index).verified, 3);
});

test('new-question issuance writes once and requires every established UID to be present', t => {
  const f = fixture(t);
  f.backfill(true);
  f.sync();
  const old = f.readBank();
  const added = { id: 9, content: 'Solve 2x = 8.', answer: '4', solution: 'Divide by 2.' };
  const authoring = [old[1], added, old[0], old[2]];
  f.write(sourcePath, bankText(authoring));
  const assign = write => backfillQuestionUids({ root: f.root, sources: [sourceFile], newQuestions: true, write })[0];
  assert.equal(assign(false).status, 'READY');
  assert.equal(f.readBank()[1].questionUid, undefined);
  assert.equal(assign(true).newQuestionUids, 1);
  const written = f.read(sourcePath);
  const bank = f.readBank();
  assert.match(bank[1].questionUid, /^qid_v1_[a-f0-9]{64}$/);
  assert.ok(old.every(question => bank.filter(item => item.questionUid === question.questionUid).length === 1));
  assert.equal(assign(true).status, 'NO_CHANGE');
  assert.equal(f.read(sourcePath), written);
  f.sync();
  delete bank[0].questionUid;
  f.write(sourcePath, bankText(bank));
  assert.match(assign(true).reason, /an established UID is missing/);
  assert.equal(f.readBank()[0].questionUid, undefined);
});

test('targeted sync enrols a selected source list with one successful map write', t => {
  const f = fixture(t);
  assert.equal(f.backfill(true).status, 'WRITTEN');
  const before = f.read(mapPath);
  const selection = ['original/middle/m1/1final/absent.js', sourceFile];
  f.writeDb(selection);
  assert.throws(() => syncQuestionIdentityMap({ root: f.root, sourceFiles: selection }), /ENOENT/);
  assert.equal(f.read(mapPath), before);
  f.write('sources.json', [sourceFile, sourceFile]);
  const output = execFileSync(process.execPath, [
    path.join(repoRoot, 'archive/tools/intelligence/sync-question-identity-map-v1.mjs'),
    '--root', f.root, '--sources-file', path.join(f.root, 'sources.json')
  ], { encoding: 'utf8' });
  assert.equal(JSON.parse(output).explicitChanges, 1);
  assert.deepEqual(JSON.parse(f.read(mapPath)).explicitSourceFiles, [sourceFile]);
});

test('default writer enrols only the configured source and reuses the enrolled map', t => {
  const f = fixture(t);
  assert.equal(f.backfill(true).status, 'WRITTEN');
  const before = f.read(mapPath);
  assert.equal(syncQuestionIdentityMap({ root: f.root }).status, 'NO_CHANGE');
  assert.equal(f.read(mapPath), before);
  f.write('.archive-meta-register/auto/config.json', { explicitQuestionUidEnrollments: [sourceFile] });
  assert.equal(syncQuestionIdentityMap({ root: f.root }).explicitChanges, 1);
  assert.deepEqual(JSON.parse(f.read(mapPath)).explicitSourceFiles, [sourceFile]);
  const registered = f.read(mapPath);
  f.write(catalogPath, 'a malformed catalogue no longer needed for migration');
  assert.equal(syncQuestionIdentityMap({ root: f.root }).status, 'NO_CHANGE');
  assert.equal(f.read(mapPath), registered);
});

function movementFixture(t) {
  const f = fixture(t);
  const destination = 'original/middle/m1/1final/uid-destination.js';
  const destinationPath = 'archive/exams/' + destination;
  const local = { id: 1, content: 'Calculate 2 + 4.', answer: '6', solution: 'Add.' };
  f.write(destinationPath, bankText([local]));
  f.writeDb([sourceFile, destination]);
  syncQuestionIdentityMap({ root: f.root });
  const list = [sourceFile, destination];
  const migrated = backfillQuestionUids({ root: f.root, sources: list, write: true });
  assert.deepEqual(migrated.map(row => row.status), ['WRITTEN', 'WRITTEN']);
  syncQuestionIdentityMap({ root: f.root, sourceFiles: list });
  const [first, moving, last] = f.readBank();
  const destinationBank = JSON.parse(JSON.stringify(runJs(destination, f.read(destinationPath))));
  const move = () => {
    f.write(sourcePath, bankText([first, last]));
    f.write(destinationPath, bankText([...destinationBank, { ...moving, id: 2 }]));
  };
  return { ...f, destination, destinationPath, destinationBank, list, move, moving };
}

test('a UID missing from a targeted source remains active until the destination is checked', t => {
  const f = movementFixture(t);
  const before = f.read(mapPath);
  f.move();
  assert.throws(f.sync, error => {
    assert.match(error.message, /cannot retire missing UIDs/);
    assert.deepEqual(error.details, {
      missingUids: [{ questionUid: f.moving.questionUid, sourceArchiveFile: sourceFile }],
      uncheckedExplicitSources: [f.destination]
    });
    return true;
  });
  assert.equal(f.read(mapPath), before);
  assert.throws(() => syncQuestionIdentityMap({ root: f.root, sourceFile: f.destination }), /duplicate questionUid/);
  assert.equal(f.read(mapPath), before);
  f.writeDb([sourceFile]);
  assert.throws(() => syncQuestionIdentityMap({ root: f.root }), /cannot retire missing UIDs/);
  assert.equal(f.read(mapPath), before);
  f.writeDb(f.list);
  assert.equal(syncQuestionIdentityMap({ root: f.root, sourceFiles: f.list }).explicitChanges, 2);
  const moved = JSON.parse(f.read(mapPath));
  assert.deepEqual(moved.retiredExplicitQuestionUids ?? [], []);
  assert.deepEqual(moved.lookup.byQuestionUid[f.moving.questionUid], {
    sourceArchiveFile: f.destination, sourceOrdinal: 2, sourceQuestionNo: 2
  });
  assert.equal(syncQuestionIdentityMap({ root: f.root }).status, 'NO_CHANGE');
});

test('compact rows follow UIDs between enrolled sources and preserve the last row if the destination cannot be verified', t => {
  const f = movementFixture(t);
  const prior = slots.build(f.root).index;
  const compactBytes = f.read(compactPath);
  f.move();
  syncQuestionIdentityMap({ root: f.root });
  const relocated = slots.build(f.root, { previous: prior }).index;
  const movingUid = f.moving.questionUid;
  const row = slotConsumer.createIndex(relocated).get(movingUid);
  assert.equal(row.sourceArchiveFile, f.destination);
  assert.equal(row.sourceOrdinal, 2);
  assert.equal(row.sourceDisplayNumber, 2);
  assert.equal(row.compactPath, compactPath);
  assert.deepEqual(payload(row), payload(slotConsumer.createIndex(prior).get(movingUid)));
  assert.equal(relocated.pending.length, 0);
  assert.equal(f.read(compactPath), compactBytes);
  assert.equal(slots.build(f.root, { previous: relocated }).stats.reusedFiles, 1);

  const destinationBytes = f.read(f.destinationPath);
  f.write(f.destinationPath, bankText(f.destinationBank));
  const unverified = slots.build(f.root, { previous: relocated }).index;
  assert.deepEqual(slotConsumer.createIndex(unverified).get(movingUid), row);
  assert.equal(unverified.records.length, 3);
  assert.deepEqual(unverified.pending, [{ path: compactPath, ordinal: 7, reason: 'SOURCE_EXPLICIT_UID_UNVERIFIED',
    questionUid: movingUid, sourceArchiveFile: f.destination }]);

  const changedCompact = JSON.parse(compactBytes);
  changedCompact.items[0].method = [4];
  f.write(compactPath, changedCompact);
  const continued = slots.build(f.root, { previous: unverified }).index;
  assert.deepEqual(slotConsumer.createIndex(continued).get(uid(6)).method, [4]);
  assert.deepEqual(slotConsumer.createIndex(continued).get(movingUid), row);
  f.write(f.destinationPath, destinationBytes);
  const recovered = slots.build(f.root, { previous: continued }).index;
  assert.equal(recovered.pending.length, 0);
  assert.equal(slots.verify(recovered).verified, 3);
});
