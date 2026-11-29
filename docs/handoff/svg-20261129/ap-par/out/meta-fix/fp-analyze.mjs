// node fp-analyze.mjs <root> <state.json> <out.json> [--files list.txt]
// For pending IDENTITY_SOURCE_FINGERPRINT_MISMATCH keys: find the version whose contentFingerprint equals the meta row's, compare text-v1.
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { execFileSync } from 'node:child_process';
const [,, root, statePath, outPath, ...rest] = process.argv;
const mod = await import('file:///' + path.join(root, 'archive/tools/meta-foundation/build-text-binding-rebinds.mjs').replace(/\\/g, '/'));
const lib = await import('file:///' + path.join(root, 'archive/tools/meta-foundation/text-binding-lib.mjs').replace(/\\/g, '/'));
const require = createRequire(import.meta.url);
const QB = require(path.join(root, 'archive/question-binding.js'));
const { fileVersions } = mod; const { textFingerprint, contentFingerprint, loadRebinds, classifyMetaBinding } = lib;
const st = JSON.parse(fs.readFileSync(statePath, 'utf8'));
const onlyFiles = rest[0] === '--files' ? new Set(fs.readFileSync(rest[1], 'utf8').split(/\r?\n/).filter(Boolean)) : null;
const meta = JSON.parse(fs.readFileSync(path.join(root, 'archive/data/question_metadata.json'), 'utf8'));
const ident = JSON.parse(fs.readFileSync(path.join(root, 'archive/data/question_identity_map.json'), 'utf8'));
const rowByUid = new Map(meta.records.map(r => [r.questionUid, r]));
const idByJoin = new Map(ident.records.map(r => [r.sourceArchiveFile + '#' + r.sourceOrdinal, r]));
const rebinds = loadRebinds(root);
const byFile = new Map();
for (const [k, e] of Object.entries(st.pending)) {
  if (!(e.lastReasons || []).includes('IDENTITY_SOURCE_FINGERPRINT_MISMATCH')) continue;
  if (onlyFiles && !onlyFiles.has(e.sourceArchiveFile)) continue;
  if (!byFile.has(e.sourceArchiveFile)) byFile.set(e.sourceArchiveFile, []);
  byFile.get(e.sourceArchiveFile).push(e);
}
const ser = q => { try { return QB.bindingSerialize(q); } catch { return null; } };
const norm = s => String(s || '').replace(/\\\(|\\\)|\$/g, '').replace(/\\left|\\right/g, '').replace(/[\s{}]/g, '').replace(/\\[,;:! ]/g, '');
const out = [];
let n = 0;
for (const [rel, list] of [...byFile].sort((a, b) => a[0] < b[0] ? -1 : 1)) {
  let versions = fileVersions(root, rel, { follow: false });
  let followed = false;
  for (const e of list.sort((a, b) => a.sourceOrdinal - b.sourceOrdinal)) {
    const id = idByJoin.get(rel + '#' + e.sourceOrdinal);
    const row = id && rowByUid.get(id.questionUid);
    const q = versions[0]?.bank?.[e.sourceOrdinal - 1];
    const rec = { file: rel, ord: e.sourceOrdinal, uid: id?.questionUid || null };
    if (!id) { out.push({ ...rec, status: 'NO_IDENTITY' }); continue; }
    if (!row) { out.push({ ...rec, status: 'NO_ROW' }); continue; }
    const cur = fs.existsSync(path.join(root, 'archive/exams', rel)) ? q : null;
    const curText = textFingerprint(q);
    const fp = row.contentFingerprint;
    const bound = classifyMetaBinding({ meta: row, question: q, assignmentFingerprint: contentFingerprint(q), rebinds });
    if (bound === 'row') { out.push({ ...rec, status: 'NOW_BOUND' }); continue; }
    let idx = versions.map((v, i) => [v, i]).filter(([v]) => v.bank?.[e.sourceOrdinal - 1] && contentFingerprint(v.bank[e.sourceOrdinal - 1]) === fp).map(([, i]) => i);
    if (!idx.length && !followed) { followed = true; versions = fileVersions(root, rel, { follow: true }); idx = versions.map((v, i) => [v, i]).filter(([v]) => v.bank?.[e.sourceOrdinal - 1] && contentFingerprint(v.bank[e.sourceOrdinal - 1]) === fp).map(([, i]) => i); }
    if (!idx.length) { out.push({ ...rec, status: 'NO_HISTORY', fp }); continue; }
    const newestMatch = idx[0]; // versions newest first
    const old = versions[newestMatch].bank[e.sourceOrdinal - 1];
    const oldTexts = new Set(idx.map(i => textFingerprint(versions[i].bank[e.sourceOrdinal - 1])));
    // commits after the newest matching version that changed this question's content fingerprint
    const changeCommits = [];
    for (let i = newestMatch - 1; i >= 0; i--) {
      const a = versions[i + 1].bank?.[e.sourceOrdinal - 1], b = versions[i].bank?.[e.sourceOrdinal - 1];
      if (!a || !b || contentFingerprint(a) !== contentFingerprint(b)) changeCommits.push(versions[i].commit);
    }
    const oldS = ser(old), curS = ser(q);
    let status;
    if (oldTexts.size > 1 && oldTexts.has(curText)) status = 'AMBIGUOUS';
    else if (oldTexts.has(curText)) status = 'TEXT_SAME';
    else status = norm(oldS) === norm(curS) ? 'TEXT_FORMAT' : 'TEXT_CONTENT';
    out.push({ ...rec, status, fp, anchorCommit: versions[newestMatch].commit, changeCommits: [...new Set(changeCommits)], old: status.startsWith('TEXT_') && status !== 'TEXT_SAME' ? oldS : undefined, cur: status.startsWith('TEXT_') && status !== 'TEXT_SAME' ? curS : undefined });
  }
  if (++n % 20 === 0) console.error('files', n, '/', byFile.size);
}
const tally = out.reduce((m, r) => (m[r.status] = (m[r.status] || 0) + 1, m), {});
fs.writeFileSync(outPath, JSON.stringify({ tally, rows: out }, null, 1));
console.log(JSON.stringify({ files: byFile.size, qids: out.length, tally }));
