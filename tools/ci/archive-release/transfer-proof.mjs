// The live release is the trust anchor. A bucket contributes no keys until
// every path, partition, length and content address in it has been checked.
import data from '../../../archive/archive-data-delivery.js';
import { digest } from '../../lib/archive-public-data.mjs';
import { validateReleaseIdentity } from '../archive-pages-live-inputs.mjs';

const sha = /^[a-f0-9]{64}$/;
function parse(bytes, hash) {
  if (digest(bytes) !== hash) throw Error('R2_DIGEST');
  const doc = JSON.parse(bytes);
  if (doc?.schemaVersion !== data.SCHEMA) throw Error('R2_SCHEMA');
  return doc;
}
function rootIndex(bytes, hash) {
  const { lookups } = parse(bytes, hash);
  if (!Array.isArray(lookups) || lookups.length !== 256 ||
      lookups.some(h => h !== null && (typeof h !== 'string' || !sha.test(h)))) throw Error('R2_ROOT_INVALID');
  return lookups;
}
function decodeBucket(bytes, hash, slot, inventory) {
  const { files } = parse(bytes, hash);
  if (!files || typeof files !== 'object' || Array.isArray(files)) throw Error('R2_BUCKET_INVALID');
  const rows = [[data.bucketKey(hash), bytes.length]];
  for (const [path, row] of Object.entries(files)) {
    if (parseInt(digest(path).slice(0, 2), 16) !== slot || !Array.isArray(row) || row.length !== 2 ||
        typeof row[0] !== 'string' || !Number.isSafeInteger(row[1]) || row[1] < 0) throw Error('R2_ROW_INVALID');
    rows.push([data.objectKey(path, row[0]), row[1]]);
    inventory?.set(path, row);
  }
  if (rows.length < 2) throw Error('R2_EMPTY_BUCKET');
  return rows;
}

export async function collectProof({ readReceipt, getBytes, partial = false }) {
  let stage = 'receipt';
  const failures = [];
  const note = (stage, error, slot = null) => failures.push({ stage, slot,
    reason: error.name === 'TimeoutError' ? 'TIMEOUT' : String(error.message).slice(0, 140) });
  try {
    const receipt = await readReceipt();
    if (!validateReleaseIdentity(receipt, { requireGate: true }) || !receipt.publicDataManifest)
      throw Error('R2_UNPROVEN_RECEIPT');
    stage = 'manifest';
    const hash = receipt.publicDataManifest;
    const root = Buffer.from(await getBytes(data.manifestKey(hash)));
    const lookups = rootIndex(root, hash);
    const buckets = {};
    let next = 0;
    await Promise.all(Array.from({ length: 24 }, async () => {
      while (next < lookups.length) {
        const slot = next++, id = lookups[slot];
        if (!id) continue;
        try {
          const bytes = Buffer.from(await getBytes(data.bucketKey(id)));
          decodeBucket(bytes, id, slot);
          buckets[slot] = bytes.toString('base64');
        } catch (error) { note('lookup', error, slot); }
      }
    }));
    if (failures.length && !partial) return { proof: null, failures };
    return { proof: { manifest: hash, root: root.toString('base64'), buckets }, failures };
  } catch (error) {
    note(stage, error);
    return { proof: null, failures };
  }
}

function knownObjects(proof) {
  const known = new Map();
  if (!proof) return known;
  const root = Buffer.from(proof.root, 'base64');
  const lookups = rootIndex(root, proof.manifest);
  known.set(data.manifestKey(proof.manifest), root.length);
  for (const [slot, encoded] of Object.entries(proof.buckets)) {
    const bytes = Buffer.from(encoded, 'base64');
    for (const [key, length] of decodeBucket(bytes, lookups[slot], Number(slot))) {
      if (known.has(key) && known.get(key) !== length) throw Error('R2_KEY_LENGTH_CONFLICT');
      known.set(key, length);
    }
  }
  return known;
}

// Shadow import requires the complete, approved v1 path inventory. A partial
// transfer proof is sufficient for reuse but cannot authorize a new inventory.
export function approvedFiles(proof, receipt) {
  if (!validateReleaseIdentity(receipt, { requireGate: true }) || !proof ||
      proof.manifest !== receipt.publicDataManifest) throw Error('UNVERIFIED_PUBLICATION');
  const hashes = rootIndex(Buffer.from(proof.root, 'base64'), proof.manifest);
  const files = new Map();
  hashes.forEach((hash, slot) => {
    if (!hash) return;
    if (!proof.buckets[slot]) throw Error('INCOMPLETE_INVENTORY');
    decodeBucket(Buffer.from(proof.buckets[slot], 'base64'), hash, slot, files);
  });
  return files;
}

export function planKeys(publication, proof) {
  const known = knownObjects(proof);
  return [...publication.objects.values()].filter(entry => known.get(entry.key) !== entry.bytes).map(e => e.key);
}

// Recompute the complement from the proof, independently of the copy list.
// The root is always fetched, including a completely unchanged release.
export function verificationKeys(publication, plan, trustedManifest) {
  if (plan.manifest !== publication.manifest || !Array.isArray(plan.keys) ||
      (plan.proof && (!trustedManifest || plan.proof.manifest !== trustedManifest)))
    throw Error('R2_UNBOUND_PLAN');
  const required = new Set(planKeys(publication, plan.proof));
  if (required.size !== plan.keys.length || !plan.keys.every(k => required.delete(k)) || required.size)
    throw Error('R2_INCOMPLETE_COVERAGE');
  return [...new Set([...plan.keys, data.manifestKey(publication.manifest)])];
}
