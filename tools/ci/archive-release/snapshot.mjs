import delivery from '../../../archive/archive-data-delivery.js';
import { digest } from '../../lib/archive-public-data.mjs';
import { approvedFiles } from './transfer-proof.mjs';
import { staticQuestionBank } from '../../lib/static-question-bank.mjs';
import { sha, gitSha, hashJSON } from './ledger.mjs';
import { evaluateGate } from '../archive-pages-release-gate.mjs';
import { FORMAT, CATALOG, imageKey, imagePath } from './reader.mjs';

const keyFor = (path, id) => path.startsWith('archive/assets/images/') ?
  imageKey(path, id) : delivery.objectKey(path, id);
const order = ([a], [b]) => a < b ? -1 : a > b ? 1 : 0;
const canonical = map => Object.fromEntries([...map].sort(order));
const stamp = /"indexVersion":"(archive2-canonical-v1:[0-9a-f]{64})"/;

// Keep the exact JSON wire representation. Only strip a recognized top-level
// stamp; never edit a question string or strip a nested authority version.
function splitVersion(path, content, indexVersion) {
  if (path.startsWith(CATALOG) && path.endsWith('.json') && indexVersion) {
    const prefix = content.subarray(0, 1024).toString('utf8');
    const found = stamp.exec(prefix);
    if (found && /^\{"schemaVersion":"[^"]+",(?:"key":"[^"]+",)?$/.test(prefix.slice(0, found.index))) {
      if (found[1] !== indexVersion) throw Error('CATALOG_VERSION_MISMATCH');
      const offset = Buffer.byteLength(prefix.slice(0, found.index)) + 16;
      const body = Buffer.concat([content.subarray(0, offset), content.subarray(offset + indexVersion.length)]);
      return { body, row: [digest(body), body.length, offset] };
    }
  }
  return { body: content, row: [digest(content), content.length] };
}

function validateScope({ exams, held, retired, images, files, previous, kind }) {
  const all = new Map(), owners = new Map(), ids = new Set(), paths = new Set();
  const before = new Map((previous?.exams ?? []).map(e => [e.id, e]));
  const blocked = new Set(held.map(e => e.id)), removed = new Set(retired.map(e => e.id));
  if (blocked.size !== held.length || removed.size !== retired.length) throw Error('DUPLICATE_SCOPE');
  for (const item of [...held, ...retired]) {
    if (!item.id || !item.reason || !item.file || !delivery.isPublicDataPath(item.file) ||
        (blocked.has(item.id) && removed.has(item.id))) throw Error('INVALID_EXCEPTION');
    const prior = before.get(item.id);
    if (removed.has(item.id) && (!prior || !sha.test(item.approval) || prior.file !== item.file))
      throw Error('UNAPPROVED_RETIREMENT');
    if ((!prior || prior.file !== item.file || removed.has(item.id)) && files.has(item.file))
      throw Error('EXCLUDED_SOURCE_IN_PACKAGE');
    if (prior && blocked.has(item.id)) all.set(item.id, prior);
  }
  for (const e of exams) {
    if (!e.id || blocked.has(e.id) || removed.has(e.id) || all.has(e.id) || !sha.test(e.review) ||
        !Array.isArray(e.uids) || !e.uids.length || !Array.isArray(e.images)) throw Error('UNVERIFIED_EXAM');
    all.set(e.id, { id: e.id, file: e.file, sha256: e.sha256, review: e.review, uids: e.uids, images: e.images });
  }
  for (const [id, prior] of before) {
    if (!all.has(id) && !removed.has(id)) throw Error('UNACCOUNTED_EXAM');
    if (all.get(id)?.file !== prior.file && files.has(prior.file)) throw Error('OLD_PATH_STILL_LIVE');
  }
  for (const e of all.values()) {
    if (!e.file?.startsWith('archive/exams/') || !e.file.endsWith('.js') || paths.has(e.file) ||
        !sha.test(e.sha256) || files.get(e.file)?.[0] !== e.sha256) throw Error('SOURCE_NOT_IN_RELEASE:' + e.id);
    paths.add(e.file);
    for (const uid of e.uids) {
      if (!/^qid_v1_[a-f0-9]{64}$/.test(uid) || ids.has(uid)) throw Error('UID_CONFLICT');
      ids.add(uid);
    }
    for (const path of e.images) {
      imagePath(path);
      if (!images.has(path)) throw Error('MISSING_REQUIRED_IMAGE:' + path);
      const members = owners.get(path) ?? [];
      members.push(e.id);
      owners.set(path, members);
    }
    if (blocked.has(e.id) && e.images.some(path => images.get(path)[0] !== previous.files[path]?.[0]))
      throw Error('HELD_IMAGE_CHANGED');
  }
  for (const path of images.keys()) if (!owners.has(path)) throw Error('UNREFERENCED_IMAGE');
  const list = [...all].sort(order).map(([, e]) => e);
  if (kind === 'index' && (hashJSON(previous.exams) !== hashJSON(list) || hashJSON(previous.held) !== hashJSON(held)))
    throw Error('INDEX_CHANGED_SCOPE');
  return { exams: list, owners: canonical(owners) };
}

// Independent releases start from the last verified private snapshot. Only
// admission of a legacy baseline uses the old Pages receipt and v1 buckets.
const checks = ['context','package_shards','pages_build','release_order','public_data',
  'staged_site_chrome','worker_order','snapshot_guard'];

export function deltaBinding({ receipt, delta, exams, images = [], held = [], retired = [] }, parent, app) {
  return hashJSON({ parent, app, receipt, delta, exams, images, held, retired });
}

function applyChanges(input, previous, parent, app) {
  const { receipt, delta, gate } = input;
  if (!previous || !Array.isArray(delta) || !sha.test(parent?.digest) || !sha.test(app) ||
      !gitSha.test(receipt.registeredMainSHA) || !sha.test(receipt.validatorDigest) ||
      !sha.test(receipt.externalDependencyDigest) || !sha.test(receipt.archiveValidationDigest) ||
      gate?.binding !== deltaBinding(input, parent, app) ||
      !evaluateGate({steps:gate.steps, required:checks}).pass) throw Error('UNVERIFIED_DELTA');
  const files = new Map(Object.entries(previous.files).filter(([p]) => !p.startsWith('archive/assets/images/')));
  const seen = new Set();
  for (const { path, before, after } of delta) {
    if (!delivery.isPublicDataPath(path) || seen.has(path) || (files.get(path)?.[0] ?? null) !== before)
      throw Error('STALE_OR_DUPLICATE_CHANGE');
    seen.add(path);
    if (after === null && files.has(path)) files.delete(path);
    else if (Array.isArray(after) && after.length === 2 && sha.test(after[0]) &&
        Number.isSafeInteger(after[1]) && after[1] >= 0) files.set(path, after);
    else throw Error('INVALID_CHANGE');
  }
  return files;
}

export async function stageSnapshot(input) {
  const { receipt, proof, exams, held = [], retired = [], images = [],
    readInput, store, previous, kind = 'source', changedPaths, verifyObject, parent, app } = input;
  if (!['source','index'].includes(kind) || (kind === 'index' && !previous)) throw Error('INVALID_SNAPSHOT_KIND');
  const files = input.delta === undefined ? approvedFiles(proof, receipt) : applyChanges(input, previous, parent, app);
  const assets = new Map();
  for (const { path, sha256, bytes } of images) {
    imagePath(path);
    if (!sha.test(sha256) || !Number.isSafeInteger(bytes) || bytes <= 0 || assets.has(path) ||
        receipt.r2AuditIncomplete || receipt.r2Pending?.includes(path)) throw Error('UNVERIFIED_IMAGE:' + path);
    assets.set(path, [sha256, bytes]);
  }
  const scope = validateScope({ exams, held, retired, images: assets, files, previous, kind });
  if (input.delta) {
    const tracked = new Set([...scope.exams,...previous.exams].map(e => e.file));
    for (const edit of input.delta) {
      if (edit.path.startsWith('archive/exams/') && !tracked.has(edit.path))
        throw Error('UNREVIEWED_EXAM_CHANGE');
    }
  }
  for (const [path, row] of assets) files.set(path, row);
  const changed = [...new Set([...Object.keys(previous?.files ?? {}), ...files.keys()])].filter(path =>
    JSON.stringify(previous?.files[path]) !== JSON.stringify(files.get(path)));
  if (changedPaths && changed.some(path => !changedPaths.has(path))) throw Error('UNRELATED_CHANGE');
  if (kind === 'index' && changed.some(path => !path.startsWith(CATALOG) &&
      !/^archive\/data\/(?:item-4slot-index|exam-list-v1|question-metadata-browser[^/]*)\.json$/.test(path)))
    throw Error('INDEX_CHANGED_SOURCE');
  const reusable = previous && previous.receipt.validatorDigest === receipt.validatorDigest &&
    previous.receipt.externalDependencyDigest === receipt.externalDependencyDigest;
  const rows = new Map(), buckets = Array.from({ length: 256 }, () => new Map());
  const writes = new Set();
  async function put(key, bytes, type = 'application/json') {
    if (writes.has(key)) return;
    await store.put(key, bytes, type);
    // Cloud readers must additionally check the student origin, MIME, CORS and bytes.
    if (verifyObject) await verifyObject({ key, sha256: digest(bytes), bytes: bytes.length, type });
    writes.add(key);
  }
  async function readSource(path) {
    const [hash, size] = files.get(path);
    const content = Buffer.from(await readInput(path, keyFor(path, hash)));
    if (content.length !== size || digest(content) !== hash) throw Error('INPUT_MISMATCH:' + path);
    return content;
  }
  const indexPath = CATALOG + 'index.json';
  const indexVersion = files.has(indexPath) ? (previous && files.get(indexPath)[0] === previous.files[indexPath]?.[0]
    ? previous.indexVersion : JSON.parse(await readSource(indexPath)).indexVersion) : null;
  if (files.has(indexPath) && !/^archive2-canonical-v1:[a-f0-9]{64}$/.test(indexVersion)) throw Error('INVALID_CATALOG');
  let reused = 0;
  const examsByPath = new Map(scope.exams.map(e => [e.file,e]));
  const questionHashes = {};
  for (const [path, [hash]] of files) {
    let row = reusable && previous.files[path]?.[0] === hash ? previous.rows[path] : null;
    if (row?.length === 3 && indexVersion !== previous.indexVersion) row = null;
    const exam = examsByPath.get(path);
    if (exam && row && previous.questionHashes[path]) questionHashes[path] = previous.questionHashes[path];
    if (!row) {
      const content = await readSource(path);
      if (exam) {
        // No execution of a downloaded script. The native planner remains
        // authoritative for a non-static bank; use the entire exam in that case.
        const bank = staticQuestionBank(content.toString('utf8'));
        if (bank) {
          if (bank.length !== exam.uids.length || bank.some((q,i) =>
              !q || (String(q.questionUid ?? '').startsWith('qid_v1_') && q.questionUid !== exam.uids[i])))
            throw Error('SOURCE_UID_ORDER_MISMATCH');
          questionHashes[path] = bank.map(hashJSON);
        }
      }
      const { body, row: next } = splitVersion(path, content, indexVersion);
      row = next;
      if (!reusable || previous.rows[path]?.[0] !== row[0]) {
        await put(keyFor(path, row[0]), body, delivery.contentType(path));
      } else reused++;
    } else reused++;
    rows.set(path, row);
    buckets[parseInt(digest(path).slice(0, 2), 16)].set(path, row);
  }
  const lookups = [];
  for (const [i, bucket] of buckets.entries()) {
    if (!bucket.size) { lookups.push(null); continue; }
    const bytes = Buffer.from(JSON.stringify({ schema: FORMAT, files: canonical(bucket) }));
    const hash = digest(bytes);
    if (!reusable || previous.lookups[i] !== hash) await put(delivery.bucketKey(hash), bytes);
    lookups.push(hash);
  }
  const root = Buffer.from(JSON.stringify({ schema: FORMAT, lookups }));
  const manifest = digest(root);
  await put(delivery.manifestKey(manifest), root);
  const affected = new Set(), changedSet = new Set(changed);
  for (const p of changed) for (const id of [...(previous?.owners[p] ?? []), ...(scope.owners[p] ?? [])]) affected.add(id);
  for (const e of [...(previous?.exams ?? []), ...scope.exams]) if (changedSet.has(e.file)) affected.add(e.id);
  const prior = new Map((previous?.exams ?? []).map(e => [e.id, e]));
  const priorHeld = new Set((previous?.held ?? []).map(e => e.id));
  for (const e of scope.exams) {
    if (!prior.has(e.id) || priorHeld.has(e.id) || hashJSON(e) !== hashJSON(prior.get(e.id))) affected.add(e.id);
  }
  // When the dependencies of a shared input are not proven, check the full
  // enrolled scope. A changed image always includes every old and new owner.
  if (!reusable || changed.some(p => !p.startsWith('archive/assets/images/') &&
      !p.startsWith('archive/exams/') && !p.startsWith(CATALOG))) {
    for (const e of scope.exams) affected.add(e.id);
  }
  return {
    snapshot: { receipt, ...scope, held, retired, questionHashes, files: canonical(files), rows: canonical(rows), lookups, indexVersion, manifest },
    metrics: { changed, affected: [...affected].sort(), reused, written: writes.size, objects: rows.size },
  };
}
