// Shared, opt-in browser/Worker reader. The host supplies trusted key, app digest
// and transport; no network destinations, key material or fallback come from a manifest.
export const FORMAT = 'archive-independent-v1';
export const CATALOG = 'archive/data/archive2-catalog-shards-v1/';
const hex = /^[a-f0-9]{64}$/;
const ver = /^archive2-canonical-v1:[a-f0-9]{64}$/;
const encode = s => new TextEncoder().encode(s);
const decode = bytes => new TextDecoder('utf-8', { fatal: true }).decode(bytes);
const sha = async bytes => Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256', bytes)),
  b => b.toString(16).padStart(2, '0')).join('');

export function imagePath(path) {
  if (typeof path !== 'string' || !/^archive\/assets\/images\/.+\.(?:svg|png|webp|gif|avif|jpe?g)$/i.test(path) ||
      /[\\?#:\x00-\x1f]/.test(path) || path.split('/').some(p => !p || p === '.' || p === '..'))
    throw Error('INVALID_IMAGE_PATH');
  return path;
}
export function imageKey(path, hash) {
  imagePath(path);
  if (!hex.test(hash)) throw Error('INVALID_IMAGE_HASH');
  return 'objects/' + hash + '.' + path.split('.').at(-1).toLowerCase();
}

export async function verifyDescriptor(envelope, { publicKey, app, generation, expectedDigest }) {
  const { payload: p, signature } = envelope ?? {};
  if (p?.schema !== FORMAT || !hex.test(app) || p.app !== app || !Number.isSafeInteger(p.generation) ||
      p.generation < 1 || (generation !== undefined && generation !== p.generation) ||
      !(p.generation === 1 ? p.parent === '' : hex.test(p.parent)) ||
      !hex.test(p.manifest) || !hex.test(p.binding) || (p.indexVersion !== null && !ver.test(p.indexVersion)) ||
      typeof signature !== 'string') throw Error('RELEASE_INCOMPATIBLE');
  const key = await crypto.subtle.importKey('jwk', publicKey, { name: 'ECDSA', namedCurve: 'P-256' }, false, ['verify']);
  const sig = Uint8Array.from(atob(signature), c => c.charCodeAt(0));
  if (!await crypto.subtle.verify({ name: 'ECDSA', hash: 'SHA-256' }, key, sig, encode(JSON.stringify(p))))
    throw Error('BAD_RELEASE_SIGNATURE');
  const digest = await sha(encode(JSON.stringify(envelope)));
  if (expectedDigest && digest !== expectedDigest) throw Error('RELEASE_CHANGED');
  return Object.freeze({ ...p, digest });
}

// One invocation pins one view, including subsequent image and catalog reads.
export async function openReader({ descriptor, readObject, delivery, ...trust }) {
  const response = await descriptor();
  if (response.status !== 200) throw Error('NO_CURRENT_RELEASE');
  const release = await verifyDescriptor(await response.json(), trust);
  const cache = new Map();
  async function read(key, hash, size, signal) {
    const bytes = new Uint8Array(await readObject(key, signal));
    if ((size !== undefined && bytes.length !== size) || await sha(bytes) !== hash) throw Error('OBJECT_MISMATCH:' + key);
    return bytes;
  }
  const root = JSON.parse(decode(await read('manifests/' + release.manifest + '.json', release.manifest)));
  if (root.schema !== FORMAT || !Array.isArray(root.lookups) || root.lookups.length !== 256 ||
      root.lookups.some(h => h !== null && !hex.test(h))) throw Error('INVALID_RELEASE_INDEX');
  async function lookup(path) {
    const image = path.startsWith('archive/assets/images/');
    if (image) imagePath(path);
    else if (!delivery.isPublicDataPath(path)) throw Error('OUTSIDE_RELEASE');
    const hash = root.lookups[parseInt((await sha(encode(path))).slice(0, 2), 16)];
    if (!hash) throw Error('UNPUBLISHED_PATH:' + path);
    if (!cache.has(hash)) cache.set(hash, read('lookups/' + hash + '.json', hash).then(bytes => {
      const bucket = JSON.parse(decode(bytes));
      if (bucket.schema !== FORMAT || !bucket.files) throw Error('INVALID_RELEASE_LOOKUP');
      return bucket.files;
    }).catch(error => { cache.delete(hash); throw error; }));
    const files = await cache.get(hash);
    const row = Object.hasOwn(files, path) && files[path];
    if (!Array.isArray(row) || ![2,3].includes(row.length) || !hex.test(row[0]) ||
        !Number.isSafeInteger(row[1]) || row[1] < 0) throw Error('UNPUBLISHED_PATH:' + path);
    const key = image ? imageKey(path, row[0]) : delivery.objectKey(path, row[0]);
    return { key, row };
  }
  async function bytes(path, signal) {
    const { key, row: [hash, size, offset] } = await lookup(path);
    const body = await read(key, hash, size, signal);
    if (offset === undefined) return body;
    if (!path.startsWith(CATALOG) || !release.indexVersion || !Number.isSafeInteger(offset) ||
        offset < 0 || offset > size || decode(body.slice(Math.max(0, offset - 16), offset)) !== '"indexVersion":"' ||
        body[offset] !== 34) throw Error('INVALID_CATALOG_BINDING');
    const version = encode(release.indexVersion);
    const out = new Uint8Array(size + version.length);
    out.set(body.subarray(0, offset)); out.set(version, offset); out.set(body.subarray(offset), offset + version.length);
    return out;
  }
  return Object.freeze({ release, bytes, async fetch(path, init = {}) {
    if ((init.method || 'GET') !== 'GET') throw Error('READ_ONLY');
    return new Response(await bytes(path, init.signal), { headers: { 'Content-Type': delivery.contentType(path) } });
  } });
}

// Install only on an explicitly configured compatible host. The Pages descriptor,
// any Worker asset binding and service-worker fallback are never mixed into this read.
export function webTransport({ descriptorURL, objectBase, fetcher = fetch }) {
  const endpoint = new URL(descriptorURL), base = new URL(objectBase);
  for (const url of [endpoint, base]) {
    if (url.protocol !== 'https:' || url.username || url.password || url.search || url.hash) throw Error('UNTRUSTED_URL');
  }
  if (!base.pathname.endsWith('/')) throw Error('INVALID_OBJECT_BASE');
  const init = { credentials: 'omit', redirect: 'error' };
  return {
    descriptor: () => fetcher(endpoint.href, { ...init, cache: 'no-store', signal: AbortSignal.timeout(15000) }),
    async readObject(key, signal) {
      if (!/^(?:objects|lookups|manifests)\/[a-f0-9]{64}\.[a-z0-9]+$/.test(key)) throw Error('INVALID_OBJECT_KEY');
      const response = await fetcher(base.href + key, { ...init, signal: signal ?? AbortSignal.timeout(30000) });
      if (response.status !== 200) throw Error('OBJECT_HTTP_' + response.status);
      return response.arrayBuffer();
    },
  };
}
