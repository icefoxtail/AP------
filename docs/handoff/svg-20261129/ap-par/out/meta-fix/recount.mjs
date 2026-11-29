// meta-fix recount: node recount.mjs <state.json> <requestsDir-list-file(json array of request objects)>
import fs from 'node:fs';
const [,, statePath, reqPath, outPath] = process.argv;
const s = JSON.parse(fs.readFileSync(statePath, 'utf8'));
const reqs = JSON.parse(fs.readFileSync(reqPath, 'utf8'));
const pend = s.pending || {};
const entries = Object.entries(pend);
const kinds = new Map(), atoms = new Map();
let never = 0, refused = 0, sig = 0;
const byTop = new Map();
for (const [k, e] of entries) {
  const top = k.split('/').slice(0, 2).join('/');
  byTop.set(top, (byTop.get(top) || 0) + 1);
  if (e.attemptSignature) sig++;
  if (Array.isArray(e.lastReasons) && e.lastReasons.length) {
    refused++;
    for (const r of e.lastReasons) { const a = String(r).slice(0, 100), kd = a.split(':')[0]; atoms.set(a, (atoms.get(a) || 0) + 1); kinds.set(kd, (kinds.get(kd) || 0) + 1); }
  } else if (!e.attemptSignature) never++;
}
const top = (m, n = 30) => [...m.entries()].sort((a, b) => b[1] - a[1]).slice(0, n);
const reqRows = reqs.map(r => {
  const key = `${r.sourceArchiveFile}#${r.sourceOrdinal}`;
  const p = pend[key];
  const rec = s.latestReceipts?.[r.questionUid];
  return { id: r.requestId, uid: r.questionUid, key, pending: !!p, reasons: p?.lastReasons || null, hasReceipt: !!rec };
});
const out = {
  head: process.env.HEAD_SHA, lastProcessedCommit: s.lastProcessedCommit,
  pendingTotal: entries.length, attemptedRefused: refused, withSignatureNoReason: sig - refused >= 0 ? entries.filter(([, e]) => e.attemptSignature && !(e.lastReasons || []).length).length : 0, neverTried: never,
  reasonKinds: top(kinds), reasonAtoms: top(atoms, 40), pendingByTop: top(byTop),
  requests: { total: reqs.length, sources: new Set(reqs.map(r => r.sourceArchiveFile)).size, stillPending: reqRows.filter(r => r.pending).length, withReceipt: reqRows.filter(r => r.hasReceipt).length },
  requestPendingReasons: top(reqRows.filter(r => r.pending).reduce((m, r) => { for (const x of (r.reasons || ['(no reason)'])) m.set(String(x).slice(0, 100), (m.get(String(x).slice(0, 100)) || 0) + 1); return m; }, new Map())),
  requestRows: reqRows,
};
fs.writeFileSync(outPath, JSON.stringify(out, null, 1));
const { requestRows, ...brief } = out;
console.log(JSON.stringify(brief, null, 1));
