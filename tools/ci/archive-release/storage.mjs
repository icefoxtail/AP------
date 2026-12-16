import fs from 'node:fs/promises';
import path from 'node:path';
import { digest } from '../../lib/archive-public-data.mjs';

// Keep proofs and public bytes in different roots / separate bindings.
export function immutableStore(backend, { privateStore = false } = {}) {
  function address(key) {
    const match = /^(objects|lookups|manifests|proofs)\/([a-f0-9]{64})\.[a-z0-9]+$/.exec(key);
    if (!match || (match[1] === 'proofs') !== privateStore) throw Error('INVALID_RELEASE_KEY');
    return match[2];
  }
  async function read(key) {
    const expected = address(key);
    const bytes = Buffer.from(await backend.read(key));
    if (digest(bytes) !== expected) throw Error('CORRUPT_OBJECT:' + key);
    return bytes;
  }
  return {
    read,
    async put(key, bytes, type = 'application/json') {
      if (address(key) !== digest(bytes)) throw Error('WRONG_CONTENT_ADDRESS');
      await backend.create(key, bytes, type);
      await read(key);
    },
  };
}

export function directoryStore(root, options) {
  return immutableStore({
    read: key => fs.readFile(path.join(root, key)),
    async create(key, bytes) {
      await fs.mkdir(path.dirname(path.join(root, key)), { recursive: true });
      try { await fs.writeFile(path.join(root, key), bytes, { flag: 'wx' }); }
      catch (error) { if (error.code !== 'EEXIST') throw error; }
    },
  }, options);
}

export function bucketStore(bucket, options) {
  return immutableStore({
    async read(key) {
      const obj = await bucket.get(key);
      if (!obj) throw Error('MISSING_OBJECT:' + key);
      return obj.arrayBuffer();
    },
    create: (key, bytes, contentType) => bucket.put(key, bytes, {
      onlyIf: { etagDoesNotMatch: '*' },
      httpMetadata: { contentType, cacheControl: options?.privateStore ? 'private,no-store' : 'public,max-age=31536000,immutable' },
    }),
  }, options);
}
