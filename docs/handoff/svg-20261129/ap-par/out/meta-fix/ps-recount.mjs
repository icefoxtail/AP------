// node ps-recount.mjs <repoRoot> <ref> <state.json> <out.json>
import fs from 'node:fs';
import { execFileSync } from 'node:child_process';
const [,, root, ref, statePath, outPath] = process.argv;
const git = (...a) => execFileSync('git', a, { cwd: root, encoding: 'utf8', maxBuffer: 1e9 });
const s = JSON.parse(fs.readFileSync(statePath, 'utf8'));
const pend = s.pending || {};
const names = git('ls-tree', '--name-only', ref, '.archive-meta-register/pending-supplement/').trim().split('\n').filter(n => n.endsWith('.json') && !n.endsWith('.receipt.json'));
const byFile = new Map();
for (const [k, e] of Object.entries(pend)) { const f = e.sourceArchiveFile; if (!byFile.has(f)) byFile.set(f, []); byFile.get(f).push({ ord: e.sourceOrdinal, reasons: e.lastReasons || [], tried: !!e.attemptSignature }); }
const rows = [];
for (const n of names) {
  const r = JSON.parse(git('show', `${ref}:${n}`));
  const f = r.sourceArchiveFile;
  let exists = true; try { git('cat-file', '-e', `${ref}:archive/exams/${f}`); } catch { exists = false; }
  const p = (byFile.get(f) || []).sort((a, b) => a.ord - b.ord);
  const reasons = {};
  for (const x of p) for (const rr of (x.reasons.length ? x.reasons : [x.tried ? '(tried,no reason)' : '(never tried)'])) { const k = String(rr).split(':')[0]; reasons[k] = (reasons[k] || 0) + 1; }
  rows.push({ requestId: r.requestId, file: f, exists, expected: r.expectedQuestionCount, pending: p.length, pendingOrds: p.map(x => x.ord), reasons });
}
const sum = { requests: rows.length, sources: new Set(rows.map(r => r.file)).size, missingFiles: rows.filter(r => !r.exists).length,
  fullyClear: rows.filter(r => r.exists && r.pending === 0).length, withPending: rows.filter(r => r.pending > 0).length,
  pendingQids: rows.reduce((n, r) => n + r.pending, 0) };
const agg = {}; for (const r of rows) for (const [k, v] of Object.entries(r.reasons)) agg[k] = (agg[k] || 0) + v;
sum.reasonTotals = Object.fromEntries(Object.entries(agg).sort((a, b) => b[1] - a[1]));
// primary bucket per request
const bucket = r => !r.exists ? 'FILE_MISSING' : r.pending === 0 ? 'CLEAR' : r.reasons.IDENTITY_SOURCE_FINGERPRINT_MISMATCH ? 'FINGERPRINT' : r.reasons.SOURCE_SEMANTIC_RATIONALE_MISSING ? 'RATIONALE_MISSING' : 'OTHER';
const b = {}; for (const r of rows) { r.bucket = bucket(r); b[r.bucket] = (b[r.bucket] || 0) + 1; }
sum.buckets = b;
fs.writeFileSync(outPath, JSON.stringify({ ref: git('rev-parse', ref).trim(), summary: sum, rows }, null, 1));
console.log(JSON.stringify(sum, null, 1));
