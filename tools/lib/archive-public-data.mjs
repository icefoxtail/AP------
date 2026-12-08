import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';

const delivery = createRequire(import.meta.url)('../../archive/archive-data-delivery.js');

export const PUBLIC_DATA_NAMESPACE = 'archive-public/v1';
export const PUBLIC_DATA_DESCRIPTOR = delivery.DESCRIPTOR;
export const isPublicDataPath = delivery.isPublicDataPath;

export const digest = (bytes) => crypto.createHash('sha256').update(bytes).digest('hex');
const jsonBytes = (value) => Buffer.from(JSON.stringify(value) + '\n');
const order = (a, b) => a.path < b.path ? -1 : a.path > b.path ? 1 : 0;

async function fileDigest(absolute) {
  const hash = crypto.createHash('sha256');
  for await (const chunk of fs.createReadStream(absolute)) hash.update(chunk);
  return hash.digest('hex');
}

export async function planPublicData(entries) {
  const lookups = Array.from({ length: 256 }, () => ({}));
  const pages = [], selectedData = [], data = [];
  const objects = new Map();
  for (const entry of entries.toSorted(order)) {
    (isPublicDataPath(entry.path) ? selectedData : pages).push(entry);
  }
  const batchSize = 16;
  for (let start = 0; start < selectedData.length; start += batchSize) {
    const batch = selectedData.slice(start, start + batchSize);
    const digests = await Promise.all(batch.map(entry =>
      entry.content ? digest(entry.content) : fileDigest(entry.absolute)));
    for (const [index, entry] of batch.entries()) {
      const sha256 = digests[index];
      const key = delivery.objectKey(entry.path, sha256);
      const type = delivery.contentType(entry.path);
      const partition = parseInt(digest(entry.path).slice(0, 2), 16);
      if (Object.hasOwn(lookups[partition], entry.path)) throw new Error('Duplicate published archive path: ' + entry.path);
      lookups[partition][entry.path] = [sha256, entry.bytes];
      data.push({ ...entry, sha256 });
      objects.set(key, { key, sha256, type, bytes: entry.bytes, source: entry });
    }
  }

  function appendIndex(key, content, sha256) {
    objects.set(key, { key, sha256, type: delivery.contentType(key), bytes: content.length, source: { content } });
  }

  const lookupDigests = lookups.map(files => {
    if (!Object.keys(files).length) return null;
    const content = jsonBytes({ schemaVersion: delivery.SCHEMA, files });
    const sha256 = digest(content);
    appendIndex(delivery.bucketKey(sha256), content, sha256);
    return sha256;
  });
  const root = jsonBytes({ schemaVersion: delivery.SCHEMA, lookups: lookupDigests });
  const manifest = digest(root);
  appendIndex(delivery.manifestKey(manifest), root, manifest);
  const content = jsonBytes({ schemaVersion: delivery.SCHEMA, manifest });
  if (pages.some(entry => entry.path === delivery.DESCRIPTOR)) throw new Error('Archive data descriptor conflicts with a selected file');
  pages.push({ path: delivery.DESCRIPTOR, content, bytes: content.length, reasons: ['public archive data descriptor'] });
  return { pages, data, manifest, objects };
}

export function assertPublicDataOutput(dir, site) {
  if (!dir) throw new Error('Pass a separate --public-data-output directory for the R2 data plan');
  // Use a new output directory so no existing staged objects can affect the transfer.
  const resolved = path.resolve(dir);
  const relativeToSite = path.relative(site, resolved);
  if (!relativeToSite || (!relativeToSite.startsWith('..' + path.sep) && relativeToSite !== '..' && !path.isAbsolute(relativeToSite)))
    throw new Error('Archive public data output cannot be inside the Pages package');
  if (fs.existsSync(resolved) && fs.readdirSync(resolved).length)
    throw new Error('Archive public data output directory is not empty');
  return resolved;
}

export function writePublicData(plan, outputDir) {
  fs.mkdirSync(outputDir, { recursive: true });
  const objects = [];
  let totalBytes = 0;
  for (const { source, ...entry } of plan.objects.values()) {
    const dest = path.join(outputDir, entry.key);
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    if (source.content) fs.writeFileSync(dest, source.content);
    else fs.copyFileSync(source.absolute, dest);
    objects.push(entry);
    totalBytes += entry.bytes;
  }
  return {
    manifest: plan.manifest,
    pathCount: plan.data.length,
    objectCount: objects.length,
    totalBytes,
    objects,
  };
}
