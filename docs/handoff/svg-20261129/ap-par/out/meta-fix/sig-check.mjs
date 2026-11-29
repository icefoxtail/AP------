// node sig-check.mjs <root> <state.json> <fp-analysis.json?> -> how many pending entries the registrar would skip as unchanged
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
const [,, root, statePath, fpPath] = process.argv;
const { loadActiveMetaRegistry } = await import('file:///' + path.join(root, 'archive/tools/meta-foundation/active-registry.mjs').replace(/\\/g, '/'));
const sha256 = v => crypto.createHash('sha256').update(v).digest('hex');
const stable = v => JSON.stringify(v, (_, x) => x && typeof x === 'object' && !Array.isArray(x) ? Object.fromEntries(Object.keys(x).sort().map(k => [k, x[k]])) : x);
const hash = v => sha256(stable(v));
const reg = loadActiveMetaRegistry(root);
const st = JSON.parse(fs.readFileSync(statePath, 'utf8'));
const meta = JSON.parse(fs.readFileSync(path.join(root, 'archive/data/question_metadata.json'), 'utf8'));
const ident = JSON.parse(fs.readFileSync(path.join(root, 'archive/data/question_identity_map.json'), 'utf8'));
const rowByUid = new Map(meta.records.map(r => [r.questionUid, r]));
const idByJoin = new Map(ident.records.map(r => [r.sourceArchiveFile + '#' + r.sourceOrdinal, r]));
const srcHash = new Map();
const sh = rel => { if (!srcHash.has(rel)) { try { srcHash.set(rel, sha256(fs.readFileSync(path.join(root, 'archive/exams', rel)))); } catch { srcHash.set(rel, null); } } return srcHash.get(rel); };
const res = new Map();
let same = 0, diff = 0, none = 0;
for (const [k, e] of Object.entries(st.pending)) {
  if (!e.attemptSignature) { none++; continue; }
  const id = idByJoin.get(k), cur = rowByUid.get(id?.questionUid);
  const sig = hash({ source: sh(e.sourceArchiveFile), metadata: cur, registry: reg.registrySha });
  const s = sig === e.attemptSignature;
  res.set(k, s); s ? same++ : diff++;
}
console.log(JSON.stringify({ registrySha: reg.registrySha, attempted: same + diff, stuckUnchanged: same, willRetry: diff, neverTried: none }));
if (fpPath) {
  const fp = JSON.parse(fs.readFileSync(fpPath, 'utf8'));
  const t = {};
  for (const r of fp.rows) { const k = `${r.file}#${r.ord}`; const b = r.status + (res.get(k) ? ':stuck' : ':retry'); t[b] = (t[b] || 0) + 1; }
  console.log(JSON.stringify(t));
}
