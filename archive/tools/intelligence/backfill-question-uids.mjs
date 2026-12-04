import assert from 'node:assert/strict';
import { createHash, randomBytes } from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { projectExplicitQuestionIdentities, runJs, sourceFingerprint } from './sync-question-identity-map-v1.mjs';
import examItems from '../../../tools/4slot/exam-items.cjs';
import { canonicalQuestionUid, gitBlobSha, gitCanonicalTextLookup, loadUidBackfillCatalog, proveUidBackfill } from './question-uid-backfill-evidence.mjs';

const repoRoot = fileURLToPath(new URL('../../../', import.meta.url));
const digest = (algorithm, data) => createHash(algorithm).update(data).digest('hex');
const hasUid = question => question && Object.hasOwn(question, 'questionUid');

function sourcePath(sourceFile) {
  if (!/^(original|similar)\/.+\.js$/.test(sourceFile) ||
    /[\\:\x00-\x1f]/.test(sourceFile) || sourceFile.split('/').some(part => !part || part === '.' || part === '..')) {
    throw new Error('expected an archive/exams-relative original or similar source: ' + sourceFile);
  }
  return sourceFile;
}

function insertSourceUids(sourceFile, text, bank, uids) {
  let index = 0;
  const newline = text.includes('\r\n') ? '\r\n' : '\n';
  // Edit the existing object literals in place. The re-read below rejects a
  // template, nested property, alias, or computed object we cannot edit safely.
  const property = /(^[ \t]*|(?<=[{,])[ \t]*)("id"|'id'|id|"number"|'number'|number)([ \t]*:[ \t]*)(\d+|"[^"\r\n]+"|'[^'\r\n]+')(?=\s*[,}])/gm;
  const edited = text.replace(property, (full, prefix, key, separator, value, offset) => {
    const question = bank[index];
    if (!question) return full;
    const expectedKey = question.id != null ? 'id' : 'number';
    if (key.replace(/["']/g, '') !== expectedKey || value.replace(/^["']|["']$/g, '') !== String(question[expectedKey])) return full;
    const uid = uids[index++];
    if (!uid) return full;
    const field = '"questionUid": ' + JSON.stringify(uid) + ',';
    return prefix + field + (offset === 0 || text[offset - 1] === '\n' ? newline + prefix : ' ') + key + separator + value;
  });
  if (index !== bank.length) throw new Error('source uses an unsupported question-object layout');
  const expected = JSON.parse(JSON.stringify(bank.map((question, i) => uids[i] ? { ...question, questionUid: uids[i] } : question)));
  assert.deepEqual(JSON.parse(JSON.stringify(runJs(sourceFile, edited))), expected, 'source differs beyond questionUid insertion');
  return edited;
}

function compactQuestionNumbers(bank) {
  const byNumber = new Map();
  for (const [index, question] of bank.entries()) {
    const number = examItems.sourceNumber(question);
    if (byNumber.has(number)) throw new Error('ambiguous legacy compact display number');
    byNumber.set(number, index + 1);
  }
  return byNumber;
}

function insertCompactUids({ compact, compactPath, raw, sourceFile, sourceBytes, bank, records, proof, canonicalText, readPrevious4SlotIndex }) {
  if (compact.items.some(hasUid)) {
    const sourceUids = new Set(records.map(row => row.questionUid));
    const itemUids = new Set(compact.items.map(item => item.questionUid));
    if (itemUids.size !== compact.items.length || [...itemUids].some(uid => !sourceUids.has(uid))) {
      throw new Error('compact has mixed, duplicate, or unknown explicit UIDs');
    }
    return { text: raw, items: compact.items.length };
  }
  const ordinalByNumber = compactQuestionNumbers(bank);
  const sourceBlob = gitBlobSha(sourceBytes);
  const canonicalSource = canonicalText('archive/exams/' + sourceFile, sourceBytes.toString('utf8'));
  const sourceBlobs = new Set([sourceBlob]);
  if (canonicalSource !== null) sourceBlobs.add(gitBlobSha(canonicalSource));
  const uidByNumber = new Map();
  for (const item of compact.items) {
    const ordinal = ordinalByNumber.get(item.ordinal);
    if (!ordinal || uidByNumber.has(item.ordinal)) throw new Error('unknown or duplicate compact ordinal: ' + item.ordinal);
    uidByNumber.set(item.ordinal, records[ordinal - 1].questionUid);
  }
  if (!sourceBlobs.has(compact.sourceGitBlobSha)) {
    const prior = readPrevious4SlotIndex();
    const priorFiles = (prior.files ?? []).filter(file => file.path === compactPath);
    const priorFile = priorFiles[0];
    if (priorFiles.length !== 1 || !matchesCompactSnapshot(priorFile.compactSha256, raw, compactPath, canonicalText)) {
      throw new Error('legacy compact has no matching registered snapshot');
    }
    const previous = rowsByDisplayNumber(prior.records.filter(row => row.compactPath === compactPath), 'sourceDisplayNumber');
    // The index observed both exact inputs and checked the UID join before
    // payload and assets. The current catalogue independently confirms that join.
    const observedTogether = proof?.authority === 'CURRENT_CATALOG' &&
      priorFile.sourceArchiveFile === sourceFile && sourceBlobs.has(priorFile.currentSourceBlobSha) &&
      priorFile.sourceGitBlobSha === compact.sourceGitBlobSha && priorFile.itemCount === compact.items.length;
    const previousPending = observedTogether
      ? rowsByDisplayNumber((prior.pending ?? []).filter(row => row.path === compactPath), 'ordinal') : new Map();
    for (const [number, uid] of uidByNumber) {
      const row = previous.get(number);
      const pending = previousPending.get(number);
      if (!previous.has(number) && ['STALE_STUDENT_PAYLOAD', 'STALE_ASSET_BYTES'].includes(pending?.reason)) continue;
      if (row?.questionUid !== uid || row.sourceArchiveFile !== sourceFile || row.sourceOrdinal !== ordinalByNumber.get(number)) {
        throw new Error('cannot prove legacy compact binding at display number ' + number);
      }
    }
  }
  const itemStart = /(\{\s*"ordinal"\s*:\s*(\d+)\s*,)/g;
  const text = raw.replace(itemStart, (full, start, number) => {
    const uid = uidByNumber.get(Number(number));
    return uid ? start + '"questionUid":' + JSON.stringify(uid) + ',' : full;
  });
  const expected = { ...compact, items: compact.items.map(item => ({ ...item, questionUid: uidByNumber.get(item.ordinal) })) };
  assert.deepEqual(JSON.parse(text), expected, 'compact differs beyond questionUid insertion');
  return { text, items: compact.items.length };
}

function matchesCompactSnapshot(expected, raw, compactPath, canonicalText) {
  if (expected === digest('sha256', raw)) return true;
  const tracked = canonicalText(compactPath, raw);
  return tracked !== null && expected === digest('sha256', tracked);
}

function rowsByDisplayNumber(rows, key) {
  const result = new Map();
  for (const row of rows) result.set(row[key], result.has(row[key]) ? null : row);
  return result;
}

function assignNewQuestions({ sourceFile, exam, bank, records, uidCounts, retiredUids }) {
  if (!records.length) throw Error('source has no established identities');
  const existing = new Set(records.map(row => row.questionUid));
  const seen = new Set();
  for (const question of bank) {
    if (!hasUid(question)) continue;
    const uid = question.questionUid;
    if (typeof uid !== 'string' || !canonicalQuestionUid.test(uid) || seen.has(uid) ||
      retiredUids.has(uid) || (uidCounts.has(uid) && !existing.has(uid))) throw Error('invalid or conflicting explicit UID in source');
    seen.add(uid);
  }
  if ([...existing].some(uid => !seen.has(uid))) throw Error('an established UID is missing; cannot identify new questions');
  const missing = bank.filter(question => !hasUid(question)).length;
  if (!missing) return { text: exam, issued: 0 };
  const uids = bank.map(question => {
    if (hasUid(question)) return null;
    let uid;
    do { uid = 'qid_v1_' + randomBytes(32).toString('hex'); }
    while (seen.has(uid) || uidCounts.has(uid) || retiredUids.has(uid));
    seen.add(uid);
    return uid;
  });
  return { text: insertSourceUids(sourceFile, exam, bank, uids), issued: missing };
}

function applyFiles(files) {
  const stage = [];
  const applied = [];
  try {
    for (const file of files) {
      if (file.before === file.after) continue;
      const tmp = file.path + '.' + process.pid + '.tmp';
      fs.writeFileSync(tmp, file.after, { flag: 'wx' });
      stage.push({ ...file, tmp });
    }
    for (const file of stage) {
      if (fs.readFileSync(file.path, 'utf8') !== file.before) throw new Error('file changed during backfill: ' + file.path);
    }
    for (const file of stage) {
      fs.renameSync(file.tmp, file.path);
      applied.push(file);
    }
  } catch (error) {
    for (const file of applied.reverse()) {
      if (fs.readFileSync(file.path, 'utf8') === file.after) fs.writeFileSync(file.path, file.before);
    }
    throw error;
  } finally {
    for (const file of stage) fs.rmSync(file.tmp, { force: true });
  }
}

export function backfillQuestionUids({ root = repoRoot, sources, write = false, newQuestions = false }) {
  const identity = JSON.parse(fs.readFileSync(path.join(root, 'archive/data/question_identity_map.json'), 'utf8'));
  if (identity.schemaVersion !== 'question-identity-map-v1') throw new Error('unsupported identity map schema');
  const uidCounts = new Map();
  const rowsBySource = new Map();
  for (const row of identity.records) {
    uidCounts.set(row.questionUid, (uidCounts.get(row.questionUid) ?? 0) + 1);
    if (!rowsBySource.has(row.sourceArchiveFile)) rowsBySource.set(row.sourceArchiveFile, []);
    rowsBySource.get(row.sourceArchiveFile).push(row);
  }
  const explicitSources = new Set(identity.explicitSourceFiles || []);
  const retiredUids = new Set(identity.retiredExplicitQuestionUids || []);
  const canonicalText = gitCanonicalTextLookup(root);
  let catalog;
  let previous;
  const readPrevious4SlotIndex = () => previous ??= JSON.parse(fs.readFileSync(path.join(root, 'archive/data/item-4slot-index.json'), 'utf8'));
  const result = [];
  for (const sourceFile of new Set(sources)) {
    try {
      sourcePath(sourceFile);
      const examPath = path.join(root, 'archive/exams', sourceFile);
      const sourceBytes = fs.readFileSync(examPath);
      const exam = sourceBytes.toString('utf8');
      const bank = runJs(sourceFile, exam);
      const records = (rowsBySource.get(sourceFile) || []).sort((a, b) => a.sourceOrdinal - b.sourceOrdinal);
      if (records.some(row => uidCounts.get(row.questionUid) !== 1)) throw new Error('duplicate UID in existing identity map');
      if (newQuestions) {
        if (!explicitSources.has(sourceFile)) throw Error('source must be enrolled before issuing UIDs');
        const assigned = assignNewQuestions({ sourceFile, exam, bank, records, uidCounts, retiredUids });
        if (write) applyFiles([{ path: examPath, before: exam, after: assigned.text }]);
        result.push({ sourceFile, status: assigned.issued ? (write ? 'WRITTEN' : 'READY') : 'NO_CHANGE',
          questions: bank.length, newQuestionUids: assigned.issued, changedFiles: Number(Boolean(assigned.issued)) });
        continue;
      }
      const compactPath = 'archive/data/item-4slot/' + sourceFile.replace(/\.js$/, '.4slot.json');
      const compactFullPath = path.join(root, compactPath);
      const raw = fs.existsSync(compactFullPath) ? fs.readFileSync(compactFullPath, 'utf8') : null;
      const compact = raw === null ? null : JSON.parse(raw);
      if (raw !== null && (compact?.schemaVersion !== 'archive-meta-4slot-compact-v1' ||
        compact.sourceArchiveFile !== sourceFile || !Array.isArray(compact.items) || !compact.items.length)) {
        throw new Error('unsupported compact source or schema');
      }
      let nextExam = exam;
      const explicit = bank.some(hasUid);
      const enrolled = explicitSources.has(sourceFile);
      const explicitRecords = explicit ? projectExplicitQuestionIdentities(sourceFile, bank, records) : null;
      let proof;
      if (!enrolled) {
        if (catalog === undefined) catalog = loadUidBackfillCatalog(root);
        proof = proveUidBackfill({ catalog, sourceFile, text: exam, bank, records, sourceFingerprint, explicit, canonicalText });
      }
      if (explicitRecords) {
        for (const { questionUid } of explicitRecords) {
          if (retiredUids.has(questionUid)) throw Error('retired questionUid reused: ' + questionUid);
          if (uidCounts.has(questionUid) && !records.some(row => row.questionUid === questionUid)) {
            throw new Error('explicit questionUid belongs to another source: ' + questionUid);
          }
        }
      } else {
        if (enrolled) throw Error('enrolled source has no explicit UIDs');
        nextExam = insertSourceUids(sourceFile, exam, bank, records.map(row => row.questionUid));
      }
      const files = [{ path: examPath, before: exam, after: nextExam }];
      let compactItems = 0;
      if (compact) {
        const hasLegacyItems = compact.items.some(item => !hasUid(item));
        if (enrolled && hasLegacyItems) throw Error('an enrolled source requires explicit compact UIDs');
        const compactSourceRecords = explicit && !hasLegacyItems ? explicitRecords : records;
        const baselineBytes = proof && proof.sourceText !== exam ? Buffer.from(proof.sourceText) : sourceBytes;
        const updated = insertCompactUids({ compact, compactPath, raw, sourceFile, sourceBytes: baselineBytes,
          bank, records: compactSourceRecords, proof, canonicalText, readPrevious4SlotIndex });
        compactItems = updated.items;
        files.push({ path: compactFullPath, before: raw, after: updated.text });
      }
      const changedFiles = files.filter(file => file.before !== file.after).length;
      if (write) applyFiles(files);
      result.push({ sourceFile, status: changedFiles ? (write ? 'WRITTEN' : 'READY') : 'NO_CHANGE',
        questions: bank.length, compactItems, changedFiles, ...(proof ? { identityBasis: proof.authority } : {}) });
    } catch (error) {
      result.push({ sourceFile, status: 'UNRESOLVED', reason: error.message });
    }
  }
  return result;
}

if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) {
  try {
    const args = process.argv.slice(2);
    const options = { sources: [] };
    for (let i = 0; i < args.length; i += 1) {
      if (args[i] === '--write') options.write = true;
      else if (args[i] === '--new-questions') options.newQuestions = true;
      else if (args[i] === '--root' && args[i + 1] && !args[i + 1].startsWith('--')) options.root = args[++i];
      else if (!args[i].startsWith('--')) options.sources.push(args[i]);
      else throw new Error('invalid argument: ' + args[i]);
    }
    if (!options.sources.length) throw new Error('usage: backfill-question-uids.mjs [--root <checkout>] [--write] [--new-questions] <original/...js or similar/...js> [...]');
    const result = backfillQuestionUids(options);
    console.log(JSON.stringify(result, null, 2));
    if (result.some(file => file.status === 'UNRESOLVED')) process.exitCode = 1;
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}
