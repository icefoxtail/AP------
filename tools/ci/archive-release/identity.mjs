import { digest } from '../../lib/archive-public-data.mjs';
import { buildLookups } from '../../../archive/tools/intelligence/sync-question-identity-map-v1.mjs';

// Only the shadow migration uses the full compatibility file. Per-source shards
// include no global timestamp, commit or offset from another source.
export function splitIdentity(bytes) {
  const current = JSON.parse(bytes);
  if (current.schemaVersion !== 'question-identity-map-v1' || !Array.isArray(current.records) ||
      !current.lookup) throw Error('UNSUPPORTED_IDENTITY_MAP');
  const bySource = new Map(), active = new Set(current.retiredExplicitQuestionUids ?? []);
  const order = [];
  for (const row of current.records) {
    const file = row.sourceArchiveFile;
    if (!file || !/^qid_v1_[a-f0-9]{64}$/.test(row.questionUid) || active.has(row.questionUid))
      throw Error('UID_REUSED_OR_RETIRED');
    active.add(row.questionUid);
    if (!bySource.has(file)) bySource.set(file, []);
    const rows = bySource.get(file);
    if (row.sourceOrdinal !== rows.length + 1) throw Error('UID_ORDINAL_GAP');
    rows.push(row);
    if (order.at(-1) !== file) order.push(file);
  }
  if (order.length !== bySource.size) throw Error('NONCONTIGUOUS_SOURCE');
  const parts = new Map();
  const index = order.map(file => {
    const content = Buffer.from(JSON.stringify(bySource.get(file)));
    const hash = digest(content);
    parts.set(hash, content);
    return [file, hash];
  });
  const header = { ...current, records: null, lookup: null };
  return { header, index, parts, expected: digest(bytes) };
}

export function joinIdentity({ header, index, parts, expected }) {
  const records = [];
  for (const [file, hash] of index) {
    const bytes = parts.get(hash);
    if (!bytes || digest(bytes) !== hash) throw Error('UID_SHARD_CORRUPT');
    const rows = JSON.parse(bytes);
    if (!rows.length || rows.some(row => row.sourceArchiveFile !== file)) throw Error('UID_SHARD_MISPLACED');
    records.push(...rows);
  }
  const output = Buffer.from(JSON.stringify({ ...header, records, lookup: buildLookups(records) }) + '\n');
  if (digest(output) !== expected) throw Error('UID_COMPATIBILITY_MISMATCH');
  return output;
}
