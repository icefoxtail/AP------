// Node build step, after planPublicData(). The caller supplies the same release's
// reviewed canonical, staticQuestionBank, student type (T) and similar (S) modules.
// Sink MUST be private (not Pages, not archive-public). No upload or live IO here.
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
const hash = b => createHash('sha256').update(b).digest('hex');
const SHA = /^[a-f0-9]{64}$/;
const UID = /^qid_v1_[a-f0-9]{64}$/;
const valid = (ok, reason) => { if (!ok) throw new Error('RECOMMENDATION_BUILD_' + reason); };
const PUBLIC = 'apmath-archive-public-data-v1';
const TYPE = 'archive2-student-type-v1';
const DIR = 'archive/data/archive2-catalog-shards-v1/student-type/';
const bytes = doc => Buffer.from(JSON.stringify(doc) + '\n');
const fileOK = f => typeof f === 'string' && f.length <= 380 && f === f.normalize('NFC') &&
  /^(?:original|similar|types|textbooks)\/[가-힣A-Za-z0-9./_-]+\.js$/u.test(f) &&
  f.split('/').every(p => p && p !== '.' && p !== '..');
const fingerprint = q => hash(JSON.stringify({ content: q.content ?? null, choices: Array.isArray(q.choices) ? q.choices : null,
  answer: q.answer ?? null, solution: q.solution ?? null, image: q.image ?? null }));
const literal = s => typeof s === 'string' && s.length <= 12000 && s.trim() &&
  !/<[a-z/!]|(?:https?|javascript|data|blob|file):|www\.|[a-f0-9]{64}|qid_v1_|\.js\b|\.json\b|(?:original|similar|types|textbooks|archive)\/|\\(?:href|require|html|url|includegraphics|class|style|cssId|def|newcommand)\w*\b/i.test(s);
export function recommendationCard(q, projectAnswerVisibilitySnapshot) {
  // Check the *whole* question with the issuance contract BEFORE projection.
  // Stripping figures/parts first could turn an incomplete question into a pass.
  try { projectAnswerVisibilitySnapshot({ questions: [q], meta: { qpp: 4 } }, '연습'); }
  catch { return null; }
  if (!literal(q.content) || !literal(q.answer) || !literal(q.solution) || /^\s*\[JS 기준 풀이\]/.test(q.solution) ||
      q.image != null ||
      (q.choices != null && (!Array.isArray(q.choices) || q.choices.length > 10 || !q.choices.every(literal)))) return null;
  const out = { content: q.content, choices: q.choices ?? null, answer: q.answer, solution: q.solution };
  return bytes(out).length <= 32000 ? out : null;
}
function releaseReader(plan) {
  const { manifest, objects, pages } = plan;
  valid(SHA.test(manifest), 'MANIFEST');
  const descriptor = JSON.parse(pages.find(p => p.path === 'archive/data-release-v1.json').content);
  valid(descriptor.schemaVersion === PUBLIC && descriptor.manifest === manifest, 'DESCRIPTOR');
  const read = (key, digest, max, length) => {
    const item = objects.get(key);
    valid(item?.sha256 === digest && item.bytes > 0 && item.bytes <= max && (!length || item.bytes === length), 'SIZE');
    const data = item.source.content ?? readFileSync(item.source.absolute);
    valid(data.length === item.bytes && hash(data) === digest, 'OBJECT');
    return new TextDecoder('utf-8', { fatal: true }).decode(data);
  };
  const index = JSON.parse(read('manifests/' + manifest + '.json', manifest, 24576));
  valid(index.schemaVersion === PUBLIC && Array.isArray(index.lookups) && index.lookups.length === 256, 'INDEX');
  const buckets = new Map();
  function entry(path) {
    const key = index.lookups[parseInt(hash(path).slice(0, 2), 16)];
    if (key === null) return null;
    valid(SHA.test(key), 'LOOKUP');
    if (!buckets.has(key)) {
      const doc = JSON.parse(read('lookups/' + key + '.json', key, 1024 * 1024));
      valid(doc.schemaVersion === PUBLIC && doc.files && !Array.isArray(doc.files), 'LOOKUP_SCHEMA');
      buckets.set(key, doc.files);
    }
    const files = buckets.get(key);
    if (!Object.hasOwn(files, path)) return null;
    const row = files[path];
    valid(Array.isArray(row) && row.length === 2 && SHA.test(row[0]) && Number.isSafeInteger(row[1]) && row[1] > 0, 'ENTRY');
    return row;
  }
  function text(path, max = 4 * 1024 * 1024) {
    const pair = entry(path);
    valid(pair, 'MISSING_INPUT');
    return read('objects/' + pair[0] + (path.endsWith('.js') ? '.js' : '.json'), pair[0], max, pair[1]);
  }
  const fetcher = async url => {
    const target = new URL(url);
    valid(target.origin === 'https://build.invalid' && !target.search && !target.hash &&
      /^\/archive\/data\/archive2-(?:canonical-input-manifest(?:\.compact)?|source-verification-index-v2|source-verification\/(?:index-v2\/[a-f0-9]|v1\/[a-f0-9]{64}))\.json$/.test(target.pathname), 'PATH');
    const path = target.pathname.slice(1);
    if (!entry(path)) return { ok: false, status: 404 };
    return { ok: true, status: 200, text: async () => text(path) };
  };
  return { text, entry, fetcher };
}
const typeOf = ({ tpl, pt, method, tplFormal, ptFormal, bucket }) => ({ tpl, pt, method, tplFormal, ptFormal, bucket });
const topic = (ck, axis, value) => JSON.stringify([ck, axis, value]);
const axes = ['tpl', 'pt'];
export async function buildRecommendationAssets({ plan, version, deps, emit, scope }) {
  valid(/^archive2-canonical-v1:[a-f0-9]{64}$/.test(version), 'VERSION');
  const { S, T, staticQuestionBank, canonical, projectAnswerVisibilitySnapshot } = deps;
  valid(typeof projectAnswerVisibilitySnapshot === 'function', 'PROJECTOR');
  const { text, entry, fetcher } = releaseReader(plan);
  const index = JSON.parse(text(DIR + 'index.json'));
  valid(index.schemaVersion === TYPE && index.indexVersion === version && Array.isArray(index.blockedPositions) &&
    Array.isArray(index.shards) && index.files && !Array.isArray(index.files), 'TYPE_INDEX');
  const denied = new Set(index.blockedPositions), links = JSON.parse(text('archive/data/similar-links-v1.json'));
  valid(links.version === 1 && links.map && !Array.isArray(links.map), 'LINKS');
  const inputs = new Set(scope || Object.keys(index.files));
  valid(inputs.size && [...inputs].every(f => Object.hasOwn(index.files, f)), 'SCOPE');
  const reverse = new Map();
  for (const [file, children] of Object.entries(links.map)) {
    valid(Array.isArray(children), 'LINK_ARRAY');
    for (const [name] of children) reverse.set(name, reverse.has(name) ? null : file);
  }
  const byPos = new Map(), byUid = new Set(), digests = new Map();
  for (const [i, part] of index.shards.entries()) {
    valid(/^[a-z0-9][a-z0-9_-]*\.json$/.test(part.path) && part.path !== 'index.json', 'SHARD_PATH');
    if (scope && ![...inputs].some(f => [index.files[f]].flat().includes(i))) continue;
    const doc = JSON.parse(text(DIR + part.path));
    valid(doc.schemaVersion === TYPE && doc.indexVersion === version && doc.ck === part.ck &&
      doc.items.length === part.items && doc.files.length === doc.digests.length &&
      doc.digests.every(s => SHA.test(s)) && new Set(doc.files).size === doc.files.length, 'SHARD');
    const typed = T.decodeShard(doc);
    valid(typed.rows.length === part.items && typed.byUid.size === part.items && typed.byPos.size === part.items, 'AMBIGUOUS');
    for (const row of typed.rows) {
      if (!inputs.has(row.file)) continue;
      valid([index.files[row.file]].flat().includes(i) && !byUid.has(row.uid) && !byPos.has(T.posKey(row.file, row.ordinal)), 'TYPE_POSITION');
      byUid.add(row.uid);
      byPos.set(T.posKey(row.file, row.ordinal), { ...row, ck: part.ck });
      const digest = typed.digests.get(row.file);
      valid(digest && (!digests.has(row.file) || digests.get(row.file) === digest), 'BANK_CONFLICT');
      digests.set(row.file, digest);
    }
  }
  const stats = { sources: inputs.size, parsed: 0, unsupported: 0, identities: 0, origins: 0, direct: 0,
    typed: 0, objects: 0, bytes: 0, max: 0 };
  const blobs = new Set();
  async function put(doc, limit = 384 * 1024) {
    const buf = bytes(doc), digest = hash(buf);
    valid(buf.length <= limit, 'PRIVATE_SIZE');
    if (!blobs.has(digest)) {
      await emit('recommendations/v1/' + digest + '.json', buf);
      stats.objects++; stats.bytes += buf.length; stats.max = Math.max(stats.max, buf.length);
      blobs.add(digest);
    }
    return [digest, buf.length];
  }
  const papers = new Map(), claimed = new Set();
  for (const f of [...inputs].sort()) {
    if (!fileOK(f) || !/^(?:original|similar)\//.test(f)) { stats.unsupported++; continue; }
    const path = 'archive/exams/' + f;
    valid(entry(path), 'EXAM_MISSING');
    const raw = text(path).replace(/\r\n/g, '\n');
    const { shard, projectionVersion } = await canonical.loadSourceVerificationShard(fetcher, 'https://build.invalid/archive/workspace.html', version, f);
    valid(projectionVersion === version && shard?.sourceFile === f && hash(raw) === shard.sourceSha256 &&
      shard.records.length >= 1 && shard.records.length <= 1000, 'AUTHORITY');
    const bank = staticQuestionBank(raw);
    if (!bank) { stats.unsupported++; continue; } // no eval or positional fallback
    valid(bank.length === shard.records.length && digests.get(f) === hash(JSON.stringify(bank)), 'BANK');
    const rows = bank.map((q, i) => {
      const r = shard.records[i], n = i + 1, typed = byPos.get(T.posKey(f, n));
      if (!r || r.identityStatus !== 'VERIFIED' || r.sourceIssueHold || r.sourceDefectCandidate ||
          !UID.test(r.questionUid) || r.sourceFile !== f || r.sourceOrdinal !== n ||
          !fileOK(r.identitySourceFile) || !Number.isSafeInteger(r.identitySourceOrdinal) || r.identitySourceOrdinal < 1 ||
          r.identitySourceOrdinal > 1000 || !q || q.generatedUid || q.parentUid || q.sourceTextbookFile ||
          (q.questionUid && q.questionUid !== r.questionUid) || fingerprint(q) !== r.sourceFingerprint) return null;
      valid(!claimed.has(r.questionUid), 'ALIAS_COLLISION');
      claimed.add(r.questionUid);
      if (typed) valid(r.questionUid === 'qid_v1_' + typed.uid && String(r.sourceQuestionNo) === String(typed.no), 'JOIN');
      const ref = { file: f, ordinal: n, uid: r.questionUid, fingerprint: r.sourceFingerprint,
        identity: { file: r.identitySourceFile, ordinal: r.identitySourceOrdinal }, parents: [] };
      if (f.startsWith('original/') && ((S.sourceUidOf(q) && S.sourceUidOf(q) !== r.questionUid) ||
          (q.sourceArchiveFile && T.normalizeFile(q.sourceArchiveFile) !== f))) return null;
      const allowed = typed && !denied.has(T.posKey(f, n)) && !denied.has(T.posKey(r.identitySourceFile, r.identitySourceOrdinal));
      return { ref, type: allowed ? typed : null, q: allowed && typed.offer ? recommendationCard(q, projectAnswerVisibilitySnapshot) : null, direct: [] };
    });
    const labels = bank.map((q, n) => ({ id: q.id, sourceQid: q.sourceQid, sourceQuestionNo: q.sourceQuestionNo,
      sourceQuestionUid: S.sourceUidOf(q), sourceArchiveFile: q.sourceArchiveFile, questionUid: rows[n]?.ref.uid }));
    papers.set(f, { rows, labels });
    stats.parsed++;
  }
  // A held similar question also protects its original parent. Build the inverse
  // link from the official matcher, only for explicit, one-to-one relationships.
  for (const [f, child] of papers) {
    if (!f.startsWith('similar/')) continue;
    const parentFile = reverse.get(f), parent = papers.get(parentFile);
    const confirmed = new Set();
    if (parent && parent.rows.length === child.rows.length && links.map[parentFile].some(([file, n]) => file === f && n === child.rows.length)) {
      const matched = parent.labels.map((_, i) => S.matchQuestion(parent.labels, child.labels, i + 1));
      for (const [n, marker] of matched.entries()) {
        const p = parent.rows[n], i = child.labels.indexOf(marker), item = child.rows[i];
        if (!p || !item || !S.sourceMark(marker) || matched.indexOf(marker) !== matched.lastIndexOf(marker) ||
            (S.sourceUidOf(marker) && S.sourceUidOf(marker) !== p.ref.uid) ||
            (marker.sourceArchiveFile && ![f, parentFile].includes(T.normalizeFile(marker.sourceArchiveFile)))) continue;
        item.ref.parents = [p.ref];
        confirmed.add(i);
        if (item.q && p.type && item.type.ck === p.type.ck) {
          p.direct.push({ ref: item.ref, q: item.q });
          stats.direct++;
        }
      }
    }
    child.rows = child.rows.map((row, i) => confirmed.has(i) ? row : null);
  }
  const pools = new Map(), pointers = new Map();
  for (const [file, paper] of papers) {
    if (!file.startsWith('original/')) continue;
    for (const r of paper.rows) {
      if (!r?.q) continue;
      const x = { ref: r.ref, q: r.q, ...typeOf(r.type) };
      for (const axis of axes) {
        if (!r.type[axis]) continue;
        const key = topic(r.type.ck, axis, r.type[axis]);
        if (!pools.has(key)) pools.set(key, []);
        pools.get(key).push(x);
      }
      stats.typed++;
    }
  }
  for (const [key, list] of pools) {
    const [ck, axis, value] = JSON.parse(key), parts = [];
    let group = [], size = 0;
    async function flush() {
      parts.push(await put({ ck, axis, value, rows: group }));
      size = 0; group = [];
    }
    for (const row of list) {
      const length = bytes(row).length;
      if (group.length && size + length > 360 * 1024) await flush();
      group.push(row); size += length;
    }
    if (group.length) await flush();
    pointers.set(key, parts);
  }
  const partitions = new Map();
  for (const [file, paper] of papers) {
    // Keep the original family's denial rule without copying any unprojected
    // paths into the output. An unknown out-of-family alias cannot be proven
    // disjoint. Fail closed when this is an open assignment, never guess.
    const linked = (links.map[file] || []).map(([f]) => f);
    const family = linked.filter(f => papers.has(f));
    const familyIncomplete = linked.some(f => !fileOK(f) || (!papers.has(f) && T.stemOf(f) !== T.stemOf(file)));
    valid(family.length <= 32, 'LINK_LIMIT');
    const rows = paper.rows.map(r => {
      if (!r) return null;
      stats.identities++;
      if (!r.type || !file.startsWith('original/')) return { ref: r.ref };
      const groups = axes.flatMap(axis => pointers.get(topic(r.type.ck, axis, r.type[axis])) || []);
      valid(groups.length <= 32, 'TOO_MANY_GROUPS');
      stats.origins++;
      const direct = r.direct.sort((a, b) => S.similarRound(a.ref.file) - S.similarRound(b.ref.file) ||
        a.ref.file.localeCompare(b.ref.file, 'ko', { numeric: true }));
      return { ref: r.ref, query: { ck: r.type.ck, ...typeOf(r.type), groups, direct } };
    });
    const prefix = hash(file).slice(0, 2);
    if (!partitions.has(prefix)) partitions.set(prefix, Object.create(null));
    partitions.get(prefix)[file] = await put({ file, family, familyIncomplete, rows });
  }
  const groups = Array(256).fill(null);
  for (const [prefix, files] of partitions) groups[parseInt(prefix, 16)] = await put({ prefix, files });
  const [root] = await put({ schemaVersion: 'apmath-student-recommendations-v1', manifest: plan.manifest, version, groups }, 32768);
  return { pin: { manifest: plan.manifest, version, root }, stats, scoped: scope != null };
}
