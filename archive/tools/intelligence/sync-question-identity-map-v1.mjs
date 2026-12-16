import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { execFileSync } from 'node:child_process';
import { fileURLToPath, pathToFileURL } from 'node:url';
import examSourceReader from '../../exam-source-reader.js';
import examItems from '../../../tools/4slot/exam-items.cjs';
import { configuredUidEnrollmentSources, gitCanonicalTextLookup, loadUidBackfillCatalog, proveUidBackfill, UID_ENROLLMENT_CONFIG } from './question-uid-backfill-evidence.mjs';

const scriptDir = path.dirname(fileURLToPath(import.meta.url));
const archiveDir = path.resolve(scriptDir, '../..');
const repoRoot = path.resolve(archiveDir, '..');
const sha256 = value => crypto.createHash('sha256').update(value).digest('hex');
const normalizeFile = value => String(value || '').normalize('NFC').replace(/\\/g, '/').replace(/^exams\//, '').replace(/^\/+/, '').trim();
export const sourceFingerprint = q => sha256(JSON.stringify({
  content: q?.content ?? null,
  choices: Array.isArray(q?.choices) ? q.choices : null,
  answer: q?.answer ?? null,
  solution: q?.solution ?? null,
  image: q?.image ?? null
}));
const ordinalUid = (file, ordinal) => 'qid_v1_' + sha256(normalizeFile(file) + '#' + Number(ordinal));
const canonicalUid = /^qid_v1_[a-f0-9]{64}$/;

export function runJs(file, code) {
  const ctx = { window: {}, console: { log() {}, warn() {}, error() {} } };
  ctx.globalThis = ctx;
  vm.createContext(ctx, { codeGeneration: { strings: false, wasm: false } });
  vm.runInContext(code, ctx, { filename: file, timeout: 3000 });
  const bank = examSourceReader.readQuestionArray(ctx.window, ctx);
  if (!Array.isArray(bank)) throw new Error('questions array not found: ' + file);
  return bank;
}

function readDbFiles(root) {
  const dbPath = path.join(root, 'archive/db.js');
  const ctx = { window: {}, console: { log() {}, warn() {}, error() {} } };
  ctx.globalThis = ctx;
  vm.createContext(ctx);
  vm.runInContext(fs.readFileSync(dbPath, 'utf8'), ctx, { filename: dbPath, timeout: 3000 });
  const exams = ctx.window.mainDB?.exams;
  if (!Array.isArray(exams)) throw new Error('window.mainDB.exams missing');
  return [...new Set(exams.map(x => normalizeFile(x?.file)).filter(Boolean))].sort((a, b) => a.localeCompare(b, 'en'));
}


const PATH_RENAME_EXCLUDED_FIELDS = new Set([
  'image',
  'solutionImage',
  'solutionImageAlt',
  'solutionImageCaption',
  'solutionImageSize'
]);

function pathRenameQuestionFingerprint(question) {
  const stable = {};
  for (const [key, value] of Object.entries(question || {})) {
    if (!PATH_RENAME_EXCLUDED_FIELDS.has(key)) stable[key] = value;
  }
  return sha256(JSON.stringify(stable));
}
function pathRenameBankFingerprint(bank) {
  return sha256(JSON.stringify((bank || []).map(pathRenameQuestionFingerprint)));
}
function sourceRenameFamily(sourceFile) {
  const file = normalizeFile(sourceFile);
  const dir = path.posix.dirname(file);
  const stem = path.posix.basename(file, '.js');
  const parts = stem.split('_');
  const identityStem = parts.length >= 5 ? parts.slice(0, 5).join('_') : stem;
  return dir + '|' + identityStem;
}
function readWorkingBank(root, sourceFile) {
  const file = normalizeFile(sourceFile);
  const full = path.join(root, 'archive/exams', file);
  return runJs(full, fs.readFileSync(full, 'utf8'));
}
function readHistoricalBank(root, ref, sourceFile) {
  const file = normalizeFile(sourceFile);
  const target = `archive/exams/${file}`;
  const candidates = [];

  try {
    const history = execFileSync(
      'git',
      ['-C', root, 'log', '-n', '12', '--format=%H', '--all', '--', target],
      { maxBuffer: 2 * 1024 * 1024 }
    ).toString('utf8').trim().split(/\r?\n/).filter(Boolean);
    for (const commit of history) {
      candidates.push(commit, commit + '^');
    }
  } catch {}

  if (ref) candidates.push(ref);

  const seen = new Set();
  for (const candidate of candidates) {
    if (!candidate || seen.has(candidate)) continue;
    seen.add(candidate);
    try {
      const code = execFileSync('git', ['-C', root, 'show', `${candidate}:${target}`], {
        maxBuffer: 32 * 1024 * 1024
      }).toString('utf8');
      return runJs(`${candidate}:${target}`, code);
    } catch {}
  }
  throw new Error('historical source not found for rename verification: ' + file);
}
function detectSourcePathRenames(root, records, dbFiles, identitySourceCommit, explicitFiles) {
  const dbSet = new Set(dbFiles);
  const identityFiles = new Set(records.map(r => normalizeFile(r.sourceArchiveFile)));
  const staleFiles = [...identityFiles].filter(file => !dbSet.has(file) && !explicitFiles.has(file)).sort((a, b) => a.localeCompare(b, 'en'));
  const freshFiles = dbFiles.filter(file => !identityFiles.has(file));
  const renameMap = new Map();
  const renamedFiles = [];
  const currentBanks = new Map();
  if (!staleFiles.length || !freshFiles.length || !identitySourceCommit) {
    return { renameMap, renamedFiles, currentBanks };
  }
  const historicalBanks = new Map();
  for (const staleFile of staleFiles) {
    try {
      historicalBanks.set(staleFile, readHistoricalBank(root, identitySourceCommit, staleFile));
    } catch {
      historicalBanks.set(staleFile, null);
    }
  }
  const usedStaleFiles = new Set();
  for (const freshFile of freshFiles) {
    const currentBank = readWorkingBank(root, freshFile);
    currentBanks.set(freshFile, currentBank);
    const family = sourceRenameFamily(freshFile);
    const currentFingerprint = pathRenameBankFingerprint(currentBank);
    const matches = staleFiles.filter(staleFile => {
      if (usedStaleFiles.has(staleFile) || sourceRenameFamily(staleFile) !== family) return false;
      const historicalBank = historicalBanks.get(staleFile);
      return Array.isArray(historicalBank)
        && historicalBank.length === currentBank.length
        && pathRenameBankFingerprint(historicalBank) === currentFingerprint;
    });
    if (matches.length > 1) {
      throw new Error('ambiguous source path rename: ' + freshFile + ' <- ' + matches.join(', '));
    }
    if (matches.length === 1) {
      const from = matches[0];
      usedStaleFiles.add(from);
      renameMap.set(from, freshFile);
      renamedFiles.push({ from, to: freshFile, questionCount: currentBank.length });
      continue;
    }

    const sameFamilyStale = staleFiles.filter(staleFile =>
      !usedStaleFiles.has(staleFile) && sourceRenameFamily(staleFile) === family
    );
    if (sameFamilyStale.length) {
      throw new Error(
        'source path rename candidate could not be verified: ' +
        freshFile + ' <- ' + sameFamilyStale.join(', ')
      );
    }
  }
  return { renameMap, renamedFiles, currentBanks };
}

function addArray(obj, key, value) {
  if (!obj[key]) obj[key] = [];
  obj[key].push(value);
}
function sortObject(obj) {
  return Object.fromEntries(Object.entries(obj).sort(([a], [b]) => a.localeCompare(b, 'en')));
}
export function buildLookups(records) {
  const byQuestionUid = {}, byLegacyQKey = {}, bySourceFileAndOrdinal = {}, bySourceFileAndQuestionNo = {};
  for (const r of records) {
    byQuestionUid[r.questionUid] = {
      sourceArchiveFile: r.sourceArchiveFile,
      sourceOrdinal: r.sourceOrdinal,
      sourceQuestionNo: r.sourceQuestionNo
    };
    if (!bySourceFileAndOrdinal[r.sourceArchiveFile]) bySourceFileAndOrdinal[r.sourceArchiveFile] = {};
    bySourceFileAndOrdinal[r.sourceArchiveFile][String(r.sourceOrdinal)] = r.questionUid;
    const sourceQuestionNo = String(r.sourceQuestionNo ?? '');
    if (sourceQuestionNo.trim()) {
      addArray(byLegacyQKey, r.legacyQKey, r.questionUid);
      if (!bySourceFileAndQuestionNo[r.sourceArchiveFile]) bySourceFileAndQuestionNo[r.sourceArchiveFile] = {};
      addArray(bySourceFileAndQuestionNo[r.sourceArchiveFile], sourceQuestionNo, r.questionUid);
    }
  }
  return {
    byQuestionUid: sortObject(byQuestionUid),
    byLegacyQKey: sortObject(byLegacyQKey),
    bySourceFileAndOrdinal: sortObject(bySourceFileAndOrdinal),
    bySourceFileAndQuestionNo: sortObject(bySourceFileAndQuestionNo)
  };
}

/**
 * The UID on the question owns its identity. Prior rows supply audit fields only.
 * Callers check conflicts with other source files before persisting these rows.
 */
export function projectExplicitQuestionIdentities(sourceFile, questions, priorRecords) {
  const previousByUid = new Map(priorRecords.map(record => [record.questionUid, record]));
  const seen = new Set();
  return Array.from(questions, (question, index) => {
    const ordinal = index + 1;
    const uid = question && Object.hasOwn(question, 'questionUid') ? question.questionUid : null;
    if (typeof uid !== 'string' || !canonicalUid.test(uid)) {
      throw new Error('invalid or missing explicit questionUid: ' + sourceFile + '#' + ordinal);
    }
    if (seen.has(uid)) throw new Error('duplicate explicit questionUid: ' + sourceFile + '#' + ordinal);
    seen.add(uid);
    const sourceQuestionNo = question.id ?? question.number ?? '';
    return {
      ...previousByUid.get(uid),
      questionUid: uid,
      legacyQKey: sourceFile + '_' + String(sourceQuestionNo),
      sourceArchiveFile: sourceFile,
      sourceOrdinal: ordinal,
      sourceQuestionNo,
      sourceFingerprint: sourceFingerprint(question)
    };
  });
}

function verifyCompactEnrollment(root, sourceFile, questions) {
  const compactPath = path.join(root, 'archive/data/item-4slot', sourceFile.replace(/\.js$/, '.4slot.json'));
  if (!fs.existsSync(compactPath)) return;
  const compact = JSON.parse(fs.readFileSync(compactPath, 'utf8'));
  const byNumber = new Map();
  for (const question of questions) {
    const number = examItems.sourceNumber(question);
    if (byNumber.has(number)) throw new Error('ambiguous display number at UID enrollment: ' + sourceFile);
    byNumber.set(number, question.questionUid);
  }
  const itemUids = new Set();
  if (compact.schemaVersion !== 'archive-meta-4slot-compact-v1' || compact.sourceArchiveFile !== sourceFile ||
    !Array.isArray(compact.items) || !compact.items.length ||
    compact.items.some(item => {
      if (!item?.questionUid || byNumber.get(item.ordinal) !== item.questionUid || itemUids.has(item.questionUid)) return true;
      itemUids.add(item.questionUid);
      return false;
    })) throw new Error('cannot enroll source without its compact UID backfill: ' + sourceFile);
}

export function syncQuestionIdentityMap({ root = repoRoot, sourceFile: selectedSource, sourceFiles: selectedSources } = {}) {
  const identityPath = path.join(root, 'archive/data/question_identity_map.json');
  if (!fs.existsSync(identityPath)) throw new Error('identity map missing: ' + identityPath);
  const current = JSON.parse(fs.readFileSync(identityPath, 'utf8'));
  let records = (current.records || []).map(x => ({ ...x, sourceArchiveFile: normalizeFile(x.sourceArchiveFile) }));
  const dbFiles = readDbFiles(root);
  const dbSet = new Set(dbFiles);
  const explicitFiles = new Set(current.explicitSourceFiles || []);
  const retiredUids = new Set(current.retiredExplicitQuestionUids || []);
  const explicitUids = new Set(records.filter(row => explicitFiles.has(row.sourceArchiveFile)).map(row => row.questionUid));
  const explicitFilesMissingFromDb = [...explicitFiles].filter(file => !dbSet.has(file));
  if (selectedSources !== undefined && (!Array.isArray(selectedSources) || !selectedSources.length)) {
    throw new Error('sourceFiles requires a nonempty array of source paths');
  }
  const selection = [...new Set([...(selectedSources || []), ...(selectedSource ? [selectedSource] : [])])];
  const targeted = selection.length > 0;
  const sourceFiles = targeted ? selection : dbFiles;
  for (const source of selection) {
    if (typeof source !== 'string' || source !== normalizeFile(source) || !dbSet.has(source)) {
      throw new Error('selected source must be a canonical source in archive/db.js: ' + source);
    }
  }
  const enrollmentConfig = path.join(root, UID_ENROLLMENT_CONFIG);
  const configuredEnrollments = !targeted && fs.existsSync(enrollmentConfig)
    ? configuredUidEnrollmentSources(JSON.parse(fs.readFileSync(enrollmentConfig, 'utf8'))) : new Set();
  for (const source of configuredEnrollments) {
    if (!explicitFiles.has(source) && !dbSet.has(source)) throw Error('UID enrollment source is missing from archive/db.js: ' + source);
  }
  const rename = targeted
    ? { renameMap: new Map(), renamedFiles: [], currentBanks: new Map() }
    : detectSourcePathRenames(root, records, dbFiles, current.sourceCommit, explicitFiles);
  let renamedRecords = 0;
  const renamedSourceFiles = new Set();
  for (const record of records) {
    const from = normalizeFile(record.sourceArchiveFile);
    const to = rename.renameMap.get(from);
    if (!to) continue;
    const bank = rename.currentBanks.get(to) || readWorkingBank(root, to);
    const question = bank[Number(record.sourceOrdinal) - 1];
    if (!question) throw new Error('renamed source ordinal missing: ' + to + '#' + record.sourceOrdinal);
    record.sourceArchiveFile = to;
    record.sourceQuestionNo = question?.id ?? record.sourceQuestionNo ?? '';
    record.legacyQKey = to + '_' + String(record.sourceQuestionNo ?? '');
    record.sourceFingerprint = sourceFingerprint(question);
    renamedRecords += 1;
    renamedSourceFiles.add(to);
  }
  const bySource = new Map();
  const previousByUid = new Map();
  for (const record of records) {
    if (!bySource.has(record.sourceArchiveFile)) bySource.set(record.sourceArchiveFile, []);
    bySource.get(record.sourceArchiveFile).push(record);
    previousByUid.set(record.questionUid, record);
  }
  const usedUids = new Set([...records.map(r => r.questionUid), ...retiredUids]);
  const newSourceFiles = [];
  const explicitUpdates = new Map();
  const canonicalText = gitCanonicalTextLookup(root);
  let catalog;
  let explicitChanges = 0;
  let newRecords = 0;
  for (const sourceFile of sourceFiles) {
    const questions = rename.currentBanks.get(sourceFile) || readWorkingBank(root, sourceFile);
    const prior = bySource.get(sourceFile) || [];
    if (explicitFiles.has(sourceFile) || targeted || configuredEnrollments.has(sourceFile)) {
      const questionHistory = questions.map(question => previousByUid.get(question?.questionUid)).filter(Boolean);
      const rows = projectExplicitQuestionIdentities(sourceFile, questions, questionHistory);
      if (!explicitFiles.has(sourceFile)) {
        // One-time identity transfer from the catalogue already used by the
        // student site. Normal sync only uses the stored UID.
        if (catalog === undefined) catalog = loadUidBackfillCatalog(root);
        const text = fs.readFileSync(path.join(root, 'archive/exams', sourceFile), 'utf8');
        proveUidBackfill({ catalog, sourceFile, text, bank: questions,
          records: [...prior].sort((a, b) => a.sourceOrdinal - b.sourceOrdinal), sourceFingerprint, explicit: true, canonicalText });
        verifyCompactEnrollment(root, sourceFile, questions);
      }
      if (rows.some(row => retiredUids.has(row.questionUid))) throw new Error('retired questionUid reused: ' + sourceFile);
      if (!explicitFiles.has(sourceFile) || JSON.stringify(prior) !== JSON.stringify(rows)) {
        explicitUpdates.set(sourceFile, rows);
        explicitChanges += 1;
      }
      explicitFiles.add(sourceFile);
      continue;
    }
    if (questions.some(question => explicitUids.has(question?.questionUid) || retiredUids.has(question?.questionUid))) {
      throw new Error('an enrolled or retired questionUid occurs in an unenrolled source: ' + sourceFile);
    }
    if (prior.length && prior.length !== questions.length) {
      throw new Error('existing source cardinality changed; identity migration required: ' +
        sourceFile + ' ' + prior.length + ' -> ' + questions.length);
    }
    if (!prior.length) newSourceFiles.push(sourceFile);
    const priorOrdinals = new Set(prior.map(record => Number(record.sourceOrdinal)));
    for (let i = 0; i < questions.length; i += 1) {
      const ordinal = i + 1;
      const q = questions[i];
      const key = sourceFile + '#' + ordinal;
      if (priorOrdinals.has(ordinal)) continue;
      if (prior.length) throw new Error('identity ordinal gap in existing source: ' + key);
      const uid = ordinalUid(sourceFile, ordinal);
      if (usedUids.has(uid)) throw new Error('questionUid collision: ' + uid);
      usedUids.add(uid);
      const qno = q?.id ?? '';
      const row = {
        questionUid: uid,
        legacyQKey: sourceFile + '_' + String(qno),
        sourceArchiveFile: sourceFile,
        sourceOrdinal: ordinal,
        sourceQuestionNo: qno,
        sourceFingerprint: sourceFingerprint(q)
      };
      records.push(row);
      newRecords += 1;
    }
  }
  if (!newRecords && !renamedRecords && !explicitChanges) {
    return { status: 'NO_CHANGE', records: records.length, newFiles: 0, newRecords: 0, renamedFiles: 0, renamedRecords: 0, explicitChanges: 0, explicitFilesMissingFromDb };
  }
  records = records.filter(record => !explicitUpdates.has(record.sourceArchiveFile)).concat(...explicitUpdates.values());
  records.sort((a, b) =>
    a.sourceArchiveFile.localeCompare(b.sourceArchiveFile, 'en') ||
    Number(a.sourceOrdinal) - Number(b.sourceOrdinal)
  );
  const uniqueUidCount = new Set(records.map(r => r.questionUid)).size;
  if (uniqueUidCount !== records.length) throw new Error('duplicate questionUid after incremental sync');
  const activeUids = new Set(records.map(record => record.questionUid));
  const missingUids = [];
  for (const sourceFile of explicitUpdates.keys()) {
    for (const old of bySource.get(sourceFile) || []) {
      if (!activeUids.has(old.questionUid)) missingUids.push({ questionUid: old.questionUid, sourceArchiveFile: sourceFile });
    }
  }
  const checked = new Set(sourceFiles);
  const unchecked = [...explicitFiles].filter(file => !checked.has(file)).sort((a, b) => a.localeCompare(b, 'en'));
  if (missingUids.length && unchecked.length) {
    const error = new Error('cannot retire missing UIDs while enrolled sources remain unchecked; sync both files for a move or all enrolled sources to confirm deletion');
    error.details = { missingUids, uncheckedExplicitSources: unchecked };
    throw error;
  }
  for (const { questionUid } of missingUids) retiredUids.add(questionUid);
  const sourceCommit = execFileSync('git', ['-C', root, 'rev-parse', 'HEAD']).toString('utf8').trim();
  const renameHistory = new Map();
  for (const row of [
    ...(current.verifiedPathRenameHistory || []),
    ...(current.incrementalSync?.renamedFiles || []),
    ...rename.renamedFiles,
  ]) {
    const from = normalizeFile(row.from), to = normalizeFile(row.to);
    if (from && to) renameHistory.set(`${from}\u0000${to}`, { ...row, from, to });
  }
  const next = {
    ...current,
    sourceCommit,
    ...(explicitFiles.size ? { explicitSourceFiles: [...explicitFiles].sort((a, b) => a.localeCompare(b, 'en')) } : {}),
    ...(retiredUids.size ? { retiredExplicitQuestionUids: [...retiredUids].sort() } : {}),
    ...(explicitFiles.size ? { identityAlgorithm: {
      ...current.identityAlgorithm,
      version: 'qid_v1',
      explicitSourceIdentity: 'Stored questionUid is authoritative for enrolled files; sourceOrdinal tracks current array position.'
    } } : {}),
    records,
    lookup: buildLookups(records),
    verifiedPathRenameHistory: [...renameHistory.values()].sort((a, b) => a.from.localeCompare(b.from, 'en') || a.to.localeCompare(b.to, 'en')),
    stats: {
      ...(current.stats || {}),
      examFileCount: new Set(records.map(r => r.sourceArchiveFile)).size,
      sourceQuestionCount: records.length,
      uniqueQuestionUidCount: uniqueUidCount,
      duplicateQuestionUidCount: 0,
      failures: 0
    },
    incrementalSync: {
      schemaVersion: 'question-identity-incremental-sync-v2',
      sourceCommit,
      newFiles: newSourceFiles.length,
      newRecords,
      newSourceFiles,
      renamedFiles: rename.renamedFiles,
      renamedRecords,
      renamedSourceFiles: [...renamedSourceFiles].sort((a, b) => a.localeCompare(b, 'en')),
      ...(explicitChanges ? { explicitChanges } : {})
    },
    generatedAt: new Date().toISOString()
  };
  delete next.identityDigest;
  const stable = { ...next };
  delete stable.generatedAt;
  next.identityDigest = sha256(JSON.stringify(stable));
  const temporaryPath = identityPath + '.' + process.pid + '.tmp';
  try {
    fs.writeFileSync(temporaryPath, JSON.stringify(next) + '\n', 'utf8');
    fs.renameSync(temporaryPath, identityPath);
  } finally {
    fs.rmSync(temporaryPath, { force: true });
  }
  return {
    status: 'UPDATED',
    records: records.length,
    newFiles: newSourceFiles.length,
    newRecords,
    newSourceFiles,
    renamedFiles: rename.renamedFiles,
    renamedRecords,
    explicitChanges,
    explicitFilesMissingFromDb,
    identityDigest: next.identityDigest
  };
}

if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) {
  try {
    const args = process.argv.slice(2);
    const options = {};
    for (let i = 0; i < args.length; i += 2) {
      const value = args[i + 1];
      if (!value || value.startsWith('--')) throw new Error('invalid argument: ' + args[i]);
      if (args[i] === '--root') options.root = value;
      else if (args[i] === '--source') (options.sourceFiles ??= []).push(value);
      else if (args[i] === '--sources-file') {
        const sources = JSON.parse(fs.readFileSync(value, 'utf8'));
        if (!Array.isArray(sources) || !sources.length) throw new Error('--sources-file requires a nonempty JSON array of source paths');
        (options.sourceFiles ??= []).push(...sources);
      } else throw new Error('invalid argument: ' + args[i]);
    }
    console.log(JSON.stringify(syncQuestionIdentityMap(options), null, 2));
  } catch (error) {
    console.error(error.message);
    if (error.details) console.error(JSON.stringify(error.details, null, 2));
    process.exitCode = 1;
  }
}
