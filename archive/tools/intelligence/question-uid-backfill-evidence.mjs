import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import catalogCore from '../../archive2-core.js';

export const canonicalQuestionUid = /^qid_v1_[a-f0-9]{64}$/;
export const UID_ENROLLMENT_CONFIG = '.archive-meta-register/auto/config.json';

export function configuredUidEnrollmentSources(config) {
  const sources = config?.explicitQuestionUidEnrollments ?? [];
  if (!Array.isArray(sources) || sources.some(file =>
    typeof file !== 'string' || file !== file.normalize('NFC').trim() || !/^(?:original|similar)\/.+\.js$/.test(file) ||
    /[\\:\x00-\x1f]/.test(file) || file.split('/').some(part => !part || part === '.' || part === '..')) ||
    new Set(sources).size !== sources.length) throw Error('invalid explicitQuestionUidEnrollments');
  return new Set(sources);
}
const sha256 = value => createHash('sha256').update(value).digest('hex');
const normalizedSource = text => text.replace(/^\uFEFF/, '').replace(/\r\n/g, '\n');
export function gitBlobSha(value) {
  const bytes = Buffer.isBuffer(value) ? value : Buffer.from(value);
  return createHash('sha1').update('blob ' + bytes.length + '\0').update(bytes).digest('hex');
}

// Git may create CRLF checkout bytes from a tracked LF blob. Check the Git
// index at the same path before accepting the LF candidate as another view.
export function gitCanonicalTextLookup(root) {
  let tracked;
  return (file, text) => {
    if (!text.includes('\r\n')) return null;
    if (!tracked) {
      tracked = new Map();
      try {
        const info = execFileSync('git', ['-C', root, 'ls-files', '--stage', '-z', '--', 'archive/exams', 'archive/data/item-4slot'], {
          encoding: 'utf8', maxBuffer: 16 * 1024 * 1024, stdio: ['ignore', 'pipe', 'ignore']
        });
        for (const entry of info.split('\0')) {
          const match = /^100(?:644|755) ([a-f0-9]{40}) ([0-3])\t([\s\S]+)$/.exec(entry);
          if (!match) continue;
          const [, blob, stage, trackedPath] = match;
          tracked.set(trackedPath, tracked.has(trackedPath) || stage !== '0' ? null : blob);
        }
      } catch {
        return null;
      }
    }
    const normalized = text.replace(/\r\n/g, '\n');
    return tracked.get(file) === gitBlobSha(normalized) ? normalized : null;
  };
}

// Reverse only the two byte layouts emitted by backfill-question-uids.mjs.
// The result is useful only if it exactly identifies the current catalogue's source.
export function removeInsertedQuestionUids(text, questionCount) {
  let count = 0;
  const standalone = /^([ \t]*)"questionUid": "qid_v1_[a-f0-9]{64}",\r?\n(?=\1(?:"id"|'id'|id|"number"|'number'|number)[ \t]*:)/gm;
  const inline = /(?<=[{,])([ \t]*)"questionUid": "qid_v1_[a-f0-9]{64}", (?=(?:"id"|'id'|id|"number"|'number'|number)[ \t]*:)/g;
  const baseline = text.replace(standalone, () => {
    count += 1;
    return '';
  }).replace(inline, (_match, indent) => {
    count += 1;
    return indent;
  });
  return count === questionCount ? baseline : null;
}

function uniqueEntries(rows) {
  const values = new Map();
  for (const [file, value] of rows) {
    if (values.has(file) || !/^[a-f0-9]{64}$/.test(value)) {
      values.set(file, null);
      continue;
    }
    values.set(file, value);
  }
  return values;
}

// Read the existing student catalogue, once and only for migration. Keep only
// the location fields in the returned indexes.
export function loadUidBackfillCatalog(root) {
  const file = path.join(root, 'archive/data/archive2-catalog.json');
  if (!fs.existsSync(file)) return null;
  const catalog = catalogCore.decodeCatalog(JSON.parse(fs.readFileSync(file, 'utf8')));
  if (catalog.schemaVersion !== 'archive2-v1' || !Array.isArray(catalog.records) || !Array.isArray(catalog.sourceHashes)) {
    throw Error('unsupported catalogue schema for UID backfill');
  }
  const rowsBySource = new Map();
  const uidCounts = new Map();
  for (const { sourceFile, sourceOrdinal, sourceQuestionNo, questionUid, identityStatus } of catalog.records) {
    if (!rowsBySource.has(sourceFile)) rowsBySource.set(sourceFile, []);
    rowsBySource.get(sourceFile).push({ sourceOrdinal, sourceQuestionNo, questionUid, identityStatus });
    uidCounts.set(questionUid, (uidCounts.get(questionUid) ?? 0) + 1);
  }
  return {
    rowsBySource,
    uidCounts,
    sourceHashes: uniqueEntries(catalog.sourceHashes),
    sourceRawHashes: uniqueEntries(catalog.sourceRawHashes ?? [])
  };
}

function matchCatalogSource(catalog, sourceFile, text, canonicalText) {
  const hash = catalog.sourceHashes.get(sourceFile);
  if (!hash || sha256(normalizedSource(text)) !== hash) return false;
  if (!catalog.sourceRawHashes.has(sourceFile)) return true;
  const rawHash = catalog.sourceRawHashes.get(sourceFile);
  if (!rawHash) return false;
  if (rawHash === sha256(text)) return true;
  const tracked = canonicalText?.('archive/exams/' + sourceFile, text);
  return tracked != null && rawHash === sha256(tracked);
}

export function proveUidBackfill({ catalog, sourceFile, text, bank, records, sourceFingerprint, explicit, canonicalText }) {
  if (records.length !== bank.length || !records.length) throw Error('identity row count does not match the source');
  const existingUids = new Set();
  for (const [index, question] of bank.entries()) {
    const row = records[index];
    if (row.sourceOrdinal !== index + 1 || typeof row.questionUid !== 'string' || !canonicalQuestionUid.test(row.questionUid) ||
      String(row.sourceQuestionNo ?? '') !== String(question.id ?? question.number ?? '') ||
      existingUids.has(row.questionUid) || (explicit && row.questionUid !== question.questionUid)) {
      throw Error('cannot prove legacy identity at ordinal ' + (index + 1));
    }
    existingUids.add(row.questionUid);
  }
  const stripped = explicit ? removeInsertedQuestionUids(text, bank.length) : null;
  if (catalog) {
    const preInsertion = stripped !== null && matchCatalogSource(catalog, sourceFile, stripped, canonicalText);
    if (!preInsertion && !matchCatalogSource(catalog, sourceFile, text, canonicalText)) {
      throw Error('current source does not match the registered catalogue snapshot');
    }
    const catalogRows = catalog.rowsBySource.get(sourceFile);
    if (catalogRows?.length !== bank.length) throw Error('catalogue identity row count does not match the source');
    const byOrdinal = new Map(catalogRows.map(row => [row.sourceOrdinal, row]));
    const seenNumbers = new Set();
    for (const row of records) {
      const item = byOrdinal.get(row.sourceOrdinal);
      const number = String(item?.sourceQuestionNo ?? '');
      if (!item || item.identityStatus !== 'VERIFIED' || item.questionUid !== row.questionUid ||
        catalog.uidCounts.get(item.questionUid) !== 1 ||
        !number.trim() || number !== String(row.sourceQuestionNo ?? '') || seenNumbers.has(number)) {
        throw Error('conflicting catalogue UID, location, or number at ordinal ' + row.sourceOrdinal);
      }
      seenNumbers.add(number);
    }
    return { authority: 'CURRENT_CATALOG', sourceText: preInsertion ? stripped : text };
  }

  // A checkout without the catalogue can still prove exact legacy rows.
  const fingerprints = new Set();
  for (const [index, question] of bank.entries()) {
    const fingerprint = sourceFingerprint(question);
    if (records[index].sourceFingerprint !== fingerprint || fingerprints.has(fingerprint)) {
      throw Error('cannot prove legacy identity at ordinal ' + (index + 1));
    }
    fingerprints.add(fingerprint);
  }
  return { authority: 'EXACT_LEGACY_IDENTITY', sourceText: stripped ?? text };
}
