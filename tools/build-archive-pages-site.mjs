import crypto from 'node:crypto';
import fs from 'node:fs';
import { createRequire } from 'node:module';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { isDeepStrictEqual } from 'node:util';
import { buildStudentSvgRefresh } from './lib/build-student-svg-refresh.mjs';
import { buildSimilarLinks } from './lib/build-similar-links.mjs';
import { buildSupplyEntries } from './lib/build-similar-supply.mjs';
import { buildExamList } from './lib/build-exam-list.mjs';
import { buildQuestionMetadataBrowser, QUESTION_METADATA_BROWSER_INPUTS, QUESTION_METADATA_BROWSER_PATH } from './lib/build-question-metadata-browser.mjs';
import { buildCatalogShards, buildStudentTypeShards, STUDENT_TYPE_SHARDS_PREFIX } from './lib/build-archive2-catalog-shards.mjs';
import { STUDENT_TYPE_SCHEMA } from './lib/build-archive2-student-type-part.mjs';
import { loadSourceQualityHolds } from '../archive/tools/source-quality-holds.mjs';
import { stampHtmlVersions, textDigest } from './lib/stamp-html-versions.mjs';
import { PUBLIC_DATA_DESCRIPTOR, assertPublicDataOutput, planPublicData, writePublicData } from './lib/archive-public-data.mjs';
import { PUBLIC_ASSETS } from './ci/student-portal-public-release.mjs';

const SCRIPT_DIR = path.dirname(fileURLToPath(import.meta.url));
// The compact mixed verification rows are decoded with the same function the browser and Worker loader use.
const canonicalResolver = createRequire(import.meta.url)('../archive/archive2-canonical.js');
const DEFAULT_ROOT = path.resolve(SCRIPT_DIR, '..');
const DEFAULT_MANIFEST = path.join(SCRIPT_DIR, 'archive-pages-release-manifest.json');
const SHA256_RE = /^[a-f0-9]{64}$/i;
const MIXED_VERIFICATION_CONTEXT_PATH = 'data/archive2-source-verification/mixed-v1/context.json';
const MIXED_SOURCE_SHARD_PREFIX = 'data/archive2-source-verification/mixed-v1/sources/';
const MIXED_UID_BUCKET_PREFIX = 'data/archive2-source-verification/mixed-v1/uid-buckets/';

function fail(message) {
  throw new Error(`Archive Pages package: ${message}`);
}

function normalizeRelative(value, label = 'path') {
  if (typeof value !== 'string' || !value.trim()) fail(`${label} must be a non-empty relative path`);
  const normalized = value.replace(/\\/g, '/');
  if (normalized.startsWith('/') || /^[a-z]:/i.test(normalized)) fail(`${label} must be relative: ${value}`);
  const parts = normalized.split('/');
  if (parts.some((part) => !part || part === '.' || part === '..')) fail(`${label} contains an unsafe path segment: ${value}`);
  return parts.join('/');
}

function resolveInside(root, relative, label = 'path') {
  const safeRelative = normalizeRelative(relative, label);
  const absolute = path.resolve(root, ...safeRelative.split('/'));
  const rel = path.relative(root, absolute);
  if (!rel || rel === '..' || rel.startsWith(`..${path.sep}`) || path.isAbsolute(rel)) {
    if (!rel) return absolute;
    fail(`${label} escapes its source root: ${relative}`);
  }
  return absolute;
}

function toPosixRelative(root, absolute) {
  return path.relative(root, absolute).split(path.sep).join('/');
}

function assertNoSymlinkComponents(root, absolute, label) {
  const rootReal = fs.realpathSync(root);
  let cursor = rootReal;
  const rel = path.relative(rootReal, absolute);
  if (!rel || rel === '..' || rel.startsWith(`..${path.sep}`) || path.isAbsolute(rel))
    fail(`${label} escapes the repository root`);
  for (const component of rel.split(path.sep)) {
    cursor = path.join(cursor, component);
    let stat;
    try { stat = fs.lstatSync(cursor); }
    catch { fail(`${label} does not exist: ${toPosixRelative(root, absolute)}`); }
    if (stat.isSymbolicLink()) fail(`${label} traverses a symbolic link: ${toPosixRelative(root, absolute)}`);
  }
}

function readJson(root, relative, label) {
  const absolute = resolveInside(root, relative, label);
  assertNoSymlinkComponents(root, absolute, label);
  let value;
  try { value = JSON.parse(fs.readFileSync(absolute, 'utf8')); }
  catch (error) { fail(`${label} is not valid JSON (${error.message})`); }
  return value;
}

function normalizedText(absolute) {
  return fs.readFileSync(absolute, 'utf8').replace(/\r\n/g, '\n');
}

function normalizedTextSha256(absolute) {
  return sha256Text(normalizedText(absolute));
}

function sha256Text(value) {
  return crypto.createHash('sha256').update(value, 'utf8').digest('hex');
}

function addFile(selection, root, relative, reason) {
  const safeRelative = normalizeRelative(relative);
  const absolute = resolveInside(root, safeRelative);
  assertNoSymlinkComponents(root, absolute, 'included file');
  const stat = fs.statSync(absolute);
  if (!stat.isFile()) fail(`included path is not a regular file: ${safeRelative}`);
  const existing = selection.get(safeRelative);
  if (existing) {
    if (!existing.reasons.includes(reason)) existing.reasons.push(reason);
    return;
  }
  selection.set(safeRelative, { absolute, reasons: [reason] });
}

function isExcluded(relativeToTree, excludes = []) {
  return excludes.some((item) => {
    const normalized = normalizeRelative(item, 'tree exclusion');
    return relativeToTree === normalized || relativeToTree.startsWith(`${normalized}/`);
  });
}

function addTree(selection, root, tree) {
  const treePath = normalizeRelative(tree.path, 'tree path');
  const excludedDirectorySuffixes = tree.excludeDirectorySuffixes ?? [];
  if (!Array.isArray(excludedDirectorySuffixes) ||
      excludedDirectorySuffixes.some((suffix) => typeof suffix !== 'string' || !/^_[a-z][a-z0-9_-]*$/.test(suffix)))
    fail(`tree directory exclusions must be suffixes beginning with an underscore: ${treePath}`);
  const absolute = resolveInside(root, treePath, 'tree path');
  assertNoSymlinkComponents(root, absolute, 'tree path');
  if (!fs.statSync(absolute).isDirectory()) fail(`tree path is not a directory: ${treePath}`);
  const walk = (dir) => {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name))) {
      const child = path.join(dir, entry.name);
      const relative = toPosixRelative(absolute, child);
      if (isExcluded(relative, tree.exclude || [])) continue;
      if (entry.isSymbolicLink()) fail(`tree contains a symbolic link: ${toPosixRelative(root, child)}`);
      if (entry.isDirectory()) {
        if (excludedDirectorySuffixes.some((suffix) => entry.name.endsWith(suffix))) continue;
        walk(child);
      } else if (entry.isFile()) {
        addFile(selection, root, toPosixRelative(root, child), tree.reason || `runtime tree ${treePath}`);
      } else {
        fail(`tree contains a non-regular filesystem entry: ${toPosixRelative(root, child)}`);
      }
    }
  };
  walk(absolute);
}

// Canonical inputs the shipped loaders (browser and Worker, archive2-canonical.js loadInputBundle) can actually fetch:
// the fixed required inputs, the runtime packs the manifest lists, and the reviewed-registration proofs those packs
// name. Every other manifest input is only a digest that binds the projection version; it is verified here, at build
// time, against the manifest but is never requested by any page.
function loaderFetchedCanonicalInputs(root, manifestFiles) {
  const listed = manifestFiles.map((entry) => String(entry.path).replace(/\\/g, '/'));
  const runtimePaths = canonicalResolver.runtimeInputPathsFromManifest(manifestFiles);
  const packs = runtimePaths.map((runtimePath) => readJson(root, `archive/${runtimePath}`, 'runtime pack'));
  const proofs = canonicalResolver.reviewedRegistrationProofPaths(packs);
  const fetched = new Set([...canonicalResolver.REQUIRED_INPUT_PATHS, ...runtimePaths, ...proofs]);
  for (const required of fetched)
    if (!listed.includes(required)) fail(`canonical input manifest does not list a loader-fetched input: ${required}`);
  return fetched;
}

function addCanonicalInputs(selection, root, config, buildOnlyOut) {
  if (!config) return;
  const manifest = readJson(root, config.manifest, 'canonical input manifest');
  if (manifest.schemaVersion !== 'archive2-canonical-input-manifest-v1' || !Array.isArray(manifest.files))
    fail('canonical input manifest has an unsupported schema');
  if (config.ship !== undefined && config.ship !== 'loader-fetch-set')
    fail(`unsupported canonicalInputs.ship: ${config.ship}`);
  const fetched = config.ship === 'loader-fetch-set' ? loaderFetchedCanonicalInputs(root, manifest.files) : null;
  const seen = new Set();
  let qualityInputs;
  const verifiedQualityInputs = () => {
    if (!qualityInputs) {
      // The typed loader verifies the exact source, assets, dictionary and review bytes.
      // Membership authorizes a digest-only dependency, never a directory or a new fetch.
      const identity = readJson(root, 'archive/data/question_identity_map.json', 'source quality hold identity');
      const hold = loadSourceQualityHolds({ root, identity });
      const listed = new Set(manifest.files.map(row => row?.path));
      for (const dependency of hold.manifestPaths)
        if (!listed.has(dependency)) fail(`canonical input manifest omits a source quality hold dependency: ${dependency}`);
      qualityInputs = new Set(hold.manifestPaths);
    }
    return qualityInputs;
  };
  for (const entry of manifest.files) {
    if (!entry || typeof entry.path !== 'string' || !SHA256_RE.test(String(entry.sha256 || '')))
      fail('canonical input manifest contains an invalid file entry');
    const raw = entry.path.replace(/\\/g, '/');
    let relative;
    let qualityDependency = false;
    if (raw.startsWith('../')) {
      if (raw.startsWith('../docs/operations/') || /^\.\.\/docs\/architecture\/4slot\/term-dictionary-v[0-9.]+\.json$/.test(raw))
        qualityDependency = verifiedQualityInputs().has(raw);
      if (!qualityDependency && raw !== '../docs/rules/01_CANONICAL/taxonomy/rpm-primary-v1.0/00_POLICY/CANONICAL_MASTER.json')
        fail(`canonical input manifest references an unapproved parent path: ${raw}`);
      relative = normalizeRelative(path.posix.normalize(`archive/${raw}`), 'canonical input path');
    } else {
      relative = normalizeRelative(`archive/${raw}`, 'canonical input path');
    }
    const allowed = config.allowedPrefixes.some((prefix) => {
      const safePrefix = prefix.endsWith('/') ? prefix.slice(0, -1) : prefix;
      return relative === safePrefix || relative.startsWith(`${safePrefix}/`);
    });
    if (!allowed && !qualityDependency && (raw.startsWith('exams/') || raw.startsWith('assets/')))
      qualityDependency = verifiedQualityInputs().has(raw);
    if (!allowed && !qualityDependency) fail(`canonical input manifest references an unapproved runtime path: ${relative}`);
    if (seen.has(relative)) fail(`canonical input manifest repeats a file: ${relative}`);
    seen.add(relative);
    const absolute = resolveInside(root, relative, 'canonical input path');
    assertNoSymlinkComponents(root, absolute, 'canonical input path');
    const actualSha = normalizedTextSha256(absolute);
    if (actualSha !== entry.sha256.toLowerCase())
      fail(`canonical input digest mismatch: ${relative}`);
    if (qualityDependency) {
      if (fetched?.has(raw)) fail(`source quality hold evidence cannot be a loader-fetched input: ${relative}`);
      const reason = raw.startsWith('../docs/operations/') ? 'source-quality-hold-evidence' : 'source-quality-hold-dependency';
      buildOnlyOut.push({ path: relative, bytes: fs.statSync(absolute).size, reason });
      continue;
    }
    if (fetched && !fetched.has(raw)) {
      buildOnlyOut.push({ path: relative, bytes: fs.statSync(absolute).size });
      continue;
    }
    addFile(selection, root, relative, `canonical input manifest (${config.manifest})`);
  }
}

function addSourceVerificationShards(selection, root, config) {
  if (!config) return;
  const index = readJson(root, config.index, 'source verification index');
  if (index.schemaVersion !== 'archive2-source-verification-index-v1' || !Array.isArray(index.files))
    fail('source verification index has an unsupported schema');
  const seen = new Set();
  for (const row of index.files) {
    // The shard path is derived from the source file; a row that still carries a path is used as is.
    const itemPath = String(row?.path ?? (typeof row?.sourceFile === 'string' && row.sourceFile
      ? `${config.pathPrefix}${sha256Text(row.sourceFile)}.json` : '')).replace(/\\/g, '/');
    const prefix = config.pathPrefix;
    const basename = itemPath.startsWith(prefix) ? itemPath.slice(prefix.length) : '';
    if (!/^[a-f0-9]{64}\.json$/i.test(basename) || !SHA256_RE.test(String(row?.sha256 || '')))
      fail(`source verification index contains an invalid shard reference: ${itemPath}`);
    if (seen.has(itemPath)) fail(`source verification index repeats a shard: ${itemPath}`);
    seen.add(itemPath);
    const relative = normalizeRelative(`archive/${itemPath}`, 'source verification shard path');
    const absolute = resolveInside(root, relative, 'source verification shard path');
    assertNoSymlinkComponents(root, absolute, 'source verification shard path');
    if (normalizedTextSha256(absolute) !== row.sha256.toLowerCase())
      fail(`source verification shard digest mismatch: ${relative}`);
    addFile(selection, root, relative, `source verification index (${config.index})`);
  }
  if (config.topIndex !== undefined) addSourceVerificationIndexBuckets(selection, root, config, index);
  if (Object.prototype.hasOwnProperty.call(index, 'mixedLookup'))
    addMixedSourceVerificationFiles(selection, root, index, config.index);
}

// The sharded file list the Worker reads for original-source verification (archive2-canonical.js
// loadSourceVerificationShard): the top index lists hash-prefix buckets, each bucket lists { sourceFile, sha256, qCount }.
// Every bucket is verified against the top index and the rows against the flat index (same exams, same shard digests,
// each row in the bucket named by its source file hash), then shipped. The top index itself ships as archive data.
function addSourceVerificationIndexBuckets(selection, root, config, flatIndex) {
  if (typeof config.bucketPrefix !== 'string' || !config.bucketPrefix.endsWith('/'))
    fail('source verification index buckets need a bucketPrefix');
  const top = readJson(root, config.topIndex, 'source verification top index');
  if (top.schemaVersion !== canonicalResolver.SOURCE_VERIFICATION_TOP_INDEX_SCHEMA || !Array.isArray(top.buckets) ||
      top.buckets.length !== canonicalResolver.SOURCE_VERIFICATION_INDEX_BUCKET_COUNT)
    fail('source verification top index has an unsupported schema');
  const flatByFile = new Map(flatIndex.files.map((row) => [row.sourceFile, row]));
  const seenPrefixes = new Set();
  const seenFiles = new Set();
  for (const row of top.buckets) {
    if (!/^[0-9a-f]$/.test(String(row?.prefix)) || seenPrefixes.has(row.prefix) || !SHA256_RE.test(String(row?.sha256 || '')))
      fail(`source verification top index contains an invalid bucket reference: ${row?.prefix}`);
    seenPrefixes.add(row.prefix);
    const relative = normalizeRelative(`archive/${config.bucketPrefix}${row.prefix}.json`, 'source verification index bucket path');
    const absolute = resolveInside(root, relative, 'source verification index bucket path');
    assertNoSymlinkComponents(root, absolute, 'source verification index bucket path');
    const text = normalizedText(absolute);
    if (sha256Text(text) !== row.sha256.toLowerCase())
      fail(`source verification index bucket digest mismatch: ${relative}`);
    if (Buffer.byteLength(text, 'utf8') !== Number(row.byteLength))
      fail(`source verification index bucket byteLength mismatch: ${relative}`);
    let bucket;
    try { bucket = JSON.parse(text); }
    catch (error) { fail('source verification index bucket is not valid JSON (' + error.message + ')'); }
    if (bucket.schemaVersion !== canonicalResolver.SOURCE_VERIFICATION_INDEX_BUCKET_SCHEMA || bucket.prefix !== row.prefix ||
        !Array.isArray(bucket.files) || bucket.files.length !== Number(row.fileCount))
      fail(`source verification index bucket does not match the top index: ${relative}`);
    for (const file of bucket.files) {
      const flat = flatByFile.get(file?.sourceFile);
      if (!flat || seenFiles.has(file.sourceFile) || flat.sha256 !== file.sha256 || Number(flat.qCount) !== Number(file.qCount) ||
          sha256Text(file.sourceFile).slice(0, 1) !== row.prefix)
        fail(`source verification index bucket row does not match the flat index: ${file?.sourceFile}`);
      seenFiles.add(file.sourceFile);
    }
    addFile(selection, root, relative, `source verification top index (${config.topIndex})`);
  }
  if (seenFiles.size !== flatByFile.size || Number(top.fileCount) !== flatByFile.size)
    fail('source verification index buckets do not cover every flat index row');
}

function readMixedReference(root, pathValue, expectedPrefix, reference, label) {
  const itemPath = String(pathValue || '').replace(/\\/g, '/');
  if (!itemPath.startsWith(expectedPrefix)) fail(`${label} has an unapproved path prefix: ${itemPath}`);
  const relative = normalizeRelative(`archive/${itemPath}`, `${label} path`);
  const absolute = resolveInside(root, relative, `${label} path`);
  assertNoSymlinkComponents(root, absolute, `${label} path`);
  const stat = fs.statSync(absolute);
  if (!stat.isFile()) fail(`${label} is not a regular file: ${relative}`);
  const text = normalizedText(absolute);
  const byteLength = Buffer.byteLength(text, 'utf8');
  if (byteLength !== Number(reference?.byteLength)) fail(`${label} byteLength mismatch: ${relative}`);
  if (sha256Text(text) !== String(reference?.sha256 || '').toLowerCase())
    fail(`${label} digest mismatch: ${relative}`);
  let value;
  try { value = JSON.parse(text); }
  catch { fail(`${label} is not valid JSON: ${relative}`); }
  return { relative, absolute, byteLength, value };
}

// The builder emits schema v1 by default and v2 when archive/tools/archive2-mixed-verification-policy.json enables it;
// the package accepts either and checks the rows of both layouts the same way (v2 through the shared decoder).
const MIXED_LAYOUTS = new Map([['v1', 'records'], ['v2', 'rows']]);

function decodeMixedRowsOrFail(resource, options, label) {
  try { return canonicalResolver.decodeMixedRows(resource, options); }
  catch (error) { fail(`mixed compact rows are invalid in ${label} (${error.message})`); }
}

export function addMixedSourceVerificationFiles(selection, root, sourceIndex, indexPath) {
  const lookup = sourceIndex?.mixedLookup;
  const layout = /^archive2-mixed-source-verification-index-(v[12])$/.exec(String(lookup?.schemaVersion || ''))?.[1] || '';
  const rowsKey = MIXED_LAYOUTS.get(layout);
  if (!lookup || !rowsKey ||
      lookup.resolverVersion !== sourceIndex.resolverVersion ||
      lookup.baseProjectionVersion !== sourceIndex.baseProjectionVersion ||
      !Array.isArray(sourceIndex.files) || !Array.isArray(lookup.files) ||
      !Array.isArray(lookup.uidBuckets) || lookup.files.length !== sourceIndex.files.length ||
      lookup.uidBuckets.length !== 16 || !lookup.context ||
      lookup.context.path !== MIXED_VERIFICATION_CONTEXT_PATH ||
      !SHA256_RE.test(String(lookup.context.sha256 || '')) ||
      !Number.isInteger(Number(lookup.context.byteLength)) || Number(lookup.context.byteLength) < 1)
    fail('mixed source verification index has an unsupported schema or coverage');

  const contextFile = readMixedReference(
    root,
    lookup.context.path,
    MIXED_VERIFICATION_CONTEXT_PATH,
    lookup.context,
    'mixed verification context',
  );
  const context = contextFile.value;
  if (context?.schemaVersion !== 'archive2-mixed-source-verification-context-v1' ||
      context.resolverVersion !== lookup.resolverVersion ||
      context.baseProjectionVersion !== lookup.baseProjectionVersion ||
      !context.authority || typeof context.authority !== 'object' || Array.isArray(context.authority) ||
      !String(context.authority.taxonomyVersion || '').trim() ||
      !Array.isArray(context.authority.gradeCourses) ||
      !Array.isArray(context.authority.canonicalParents) ||
      !Array.isArray(context.authority.canonicalAdvancedPaths) ||
      !context.authority.projectionPolicy || typeof context.authority.projectionPolicy !== 'object' ||
      Array.isArray(context.authority.projectionPolicy) ||
      !Array.isArray(context.authority.problemTypeKeys) ||
      !context.authority.templatesByKey || typeof context.authority.templatesByKey !== 'object' ||
      Array.isArray(context.authority.templatesByKey) ||
      !Array.isArray(context.authority.bindingKeys))
    fail('mixed verification context has an unsupported schema');
  const canonicalContextText = `${JSON.stringify(context)}\n`;
  if (canonicalContextText !== fs.readFileSync(contextFile.absolute, 'utf8').replace(/\r\n/g, '\n') ||
      Buffer.byteLength(canonicalContextText, 'utf8') !== Number(lookup.context.byteLength) ||
      sha256Text(canonicalContextText) !== String(lookup.context.sha256).toLowerCase())
    fail('mixed verification context canonical bytes do not match its index reference');

  const indexedSourceFiles = new Set();
  const mixedPaths = new Set([contextFile.relative]);
  let sourceRecordCount = 0;
  let bucketRecordCount = 0;
  const sourceUids = new Set();
  const bucketUids = new Set();
  for (let i = 0; i < lookup.files.length; i += 1) {
    const row = lookup.files[i];
    const baseRow = sourceIndex.files[i];
    const sourceFile = String(baseRow?.sourceFile || '').replace(/\\/g, '/');
    const normalizedSourceFile = normalizeRelative(sourceFile, 'mixed source file');
    const mixedFileKeys = row && typeof row === 'object' && !Array.isArray(row)
      ? Object.keys(row).sort().join(',')
      : '';
    if (mixedFileKeys !== 'byteLength,recordCount,sha256,sourceIndex' ||
        row.sourceIndex !== i || normalizedSourceFile !== sourceFile ||
        sourceFile !== String(baseRow?.sourceFile || '') || indexedSourceFiles.has(sourceFile))
      fail(`mixed source index has an invalid or duplicate source: ${sourceFile}`);
    indexedSourceFiles.add(sourceFile);
    const expectedPath = `${MIXED_SOURCE_SHARD_PREFIX}${sha256Text(sourceFile)}.json`;
    if (!SHA256_RE.test(String(row.sha256 || '')) ||
        !Number.isInteger(Number(row.byteLength)) || Number(row.byteLength) < 1 ||
        !Number.isInteger(Number(row.recordCount)) || Number(row.recordCount) < 0 ||
        Number(row.recordCount) > Number(baseRow.qCount))
      fail(`mixed source index has an invalid shard reference: ${expectedPath}`);
    const file = readMixedReference(root, expectedPath, MIXED_SOURCE_SHARD_PREFIX, row, 'mixed source shard');
    if (mixedPaths.has(file.relative)) fail(`mixed source index repeats a file: ${file.relative}`);
    mixedPaths.add(file.relative);
    const shard = file.value;
    if (shard?.schemaVersion !== `archive2-mixed-source-verification-${layout}` ||
        shard.sourceFile !== sourceFile || !Array.isArray(shard[rowsKey]) ||
        shard[rowsKey].length !== Number(row.recordCount))
      fail(`mixed source shard does not match its index: ${file.relative}`);
    const shardRecords = layout === 'v2'
      ? decodeMixedRowsOrFail(shard, { kind: 'source', sourceFile }, file.relative)
      : shard.records;
    for (const record of shardRecords) {
      const uid = String(record?.questionUid || '');
      if (!/^qid_v1_[a-f0-9]{64}$/.test(uid) || sourceUids.has(uid) ||
          record.sourceFile !== sourceFile || !Number.isInteger(Number(record.sourceOrdinal)) || Number(record.sourceOrdinal) < 1)
        fail(`mixed source shard contains an invalid or duplicate identity: ${file.relative}`);
      sourceUids.add(uid);
    }
    sourceRecordCount += shardRecords.length;
    addFile(selection, root, file.relative, `mixed source verification index (${indexPath})`);
  }
  if (indexedSourceFiles.size !== sourceIndex.files.length)
    fail('mixed source index coverage does not match the original source index');

  const prefixes = new Set();
  for (const row of lookup.uidBuckets) {
    const prefix = String(row?.prefix || '');
    const expectedPath = `${MIXED_UID_BUCKET_PREFIX}${prefix}.json`;
    const inlineContextExpected = prefix === 'f';
    const hasContextMarker = Object.prototype.hasOwnProperty.call(row || {}, 'includesContext');
    if (!/^[0-9a-f]$/.test(prefix) || prefixes.has(prefix) || row.path !== expectedPath ||
        !SHA256_RE.test(String(row.sha256 || '')) ||
        !Number.isInteger(Number(row.byteLength)) || Number(row.byteLength) < 1 ||
        !Number.isInteger(Number(row.recordCount)) || Number(row.recordCount) < 0 ||
        (inlineContextExpected ? row.includesContext !== true : hasContextMarker))
      fail(`mixed UID bucket index has an invalid reference: ${String(row?.path || '')}`);
    prefixes.add(prefix);
    const file = readMixedReference(root, row.path, MIXED_UID_BUCKET_PREFIX, row, 'mixed UID bucket');
    if (mixedPaths.has(file.relative)) fail(`mixed lookup index repeats a file: ${file.relative}`);
    mixedPaths.add(file.relative);
    const bucket = file.value;
    if (bucket?.schemaVersion !== `archive2-mixed-source-verification-uid-bucket-${layout}` ||
        bucket.prefix !== prefix || !Array.isArray(bucket[rowsKey]) ||
        bucket[rowsKey].length !== Number(row.recordCount))
      fail(`mixed UID bucket does not match its index: ${file.relative}`);
    const bucketRecords = layout === 'v2'
      ? decodeMixedRowsOrFail(
        bucket,
        { kind: 'bucket', files: sourceIndex.files.map((baseRow) => String(baseRow?.sourceFile || '')) },
        file.relative,
      )
      : bucket.records;
    const embedsContext = Object.prototype.hasOwnProperty.call(bucket, 'context');
    if (embedsContext !== inlineContextExpected)
      fail(`mixed UID bucket context marker mismatch: ${file.relative}`);
    if (inlineContextExpected && JSON.stringify(bucket.context) !== JSON.stringify(context))
      fail(`mixed UID bucket inline context differs from the shared context: ${file.relative}`);
    for (const record of bucketRecords) {
      const uid = String(record?.questionUid || '');
      if (!/^qid_v1_[a-f0-9]{64}$/.test(uid) || uid.slice('qid_v1_'.length, 'qid_v1_'.length + 1) !== prefix ||
          bucketUids.has(uid) || !indexedSourceFiles.has(String(record?.sourceFile || '')) ||
          !Number.isInteger(Number(record?.sourceOrdinal)) || Number(record.sourceOrdinal) < 1)
        fail(`mixed UID bucket contains an invalid or duplicate identity: ${file.relative}`);
      bucketUids.add(uid);
    }
    bucketRecordCount += bucketRecords.length;
    addFile(selection, root, file.relative, `mixed source verification index (${indexPath})`);
  }
  if (prefixes.size !== 16 || sourceRecordCount !== bucketRecordCount || sourceUids.size !== bucketUids.size ||
      [...sourceUids].some((uid) => !bucketUids.has(uid)))
    fail('mixed UID bucket coverage does not match mixed source shards');
  addFile(selection, root, contextFile.relative, `mixed source verification index (${indexPath})`);
}

function addReviewOverrides(selection, root, config) {
  if (!config) return;
  const index = readJson(root, config.index, 'review override index');
  if (!Array.isArray(index.records)) fail('review override index has no records array');
  const seen = new Set();
  for (const row of index.records) {
    const reference = String(row?.evidenceReference || '').replace(/\\/g, '/');
    if (!reference) continue;
    const basename = reference.startsWith(config.pathPrefix) ? reference.slice(config.pathPrefix.length) : '';
    if (!/^qid_v1_[a-f0-9]{64}\.json$/i.test(basename) || !SHA256_RE.test(String(row?.evidenceSha256 || '')))
      fail(`review override index contains an invalid evidence reference: ${reference}`);
    const relative = normalizeRelative(`archive/${reference}`, 'review override evidence path');
    if (seen.has(relative)) continue;
    seen.add(relative);
    const absolute = resolveInside(root, relative, 'review override evidence path');
    assertNoSymlinkComponents(root, absolute, 'review override evidence path');
    if (normalizedTextSha256(absolute) !== row.evidenceSha256.toLowerCase())
      fail(`review override evidence digest mismatch: ${relative}`);
    addFile(selection, root, relative, `runtime review evidence referenced by ${config.index}`);
  }
}

// verifyOnly: the metadata only names this evidence by path and digest (problem-bank-meta.js checks the strings; no page
// fetches the file), so the file must exist and have an approved path but is not copied. A file the canonical loader
// fetches (registration proofs) is still shipped through addCanonicalInputs.
function addReviewedExamMeta(selection, root, config, buildOnlyOut, projections) {
  if (!config) return;
  const index = readJson(root, config.index, 'question metadata');
  if (!Array.isArray(index.records)) fail('question metadata has no records array');
  const paths = new Set();
  const existing = new Set(buildOnlyOut.map(item => item.path));
  for (const row of index.records) {
    const reference = String(row?.reviewedOriginalMetaEvidence?.manifestPath || '').replace(/\\/g, '/');
    if (!reference) continue;
    if (!reference.startsWith(config.pathPrefix) || !reference.endsWith('.json'))
      fail(`question metadata references an unapproved reviewed-meta path: ${reference}`);
    const relative = normalizeRelative(reference, 'reviewed exam metadata path');
    paths.add(relative);
  }
  for (const relative of [...paths].sort()) {
    if (config.verifyOnly === true) {
      const absolute = resolveInside(root, relative, 'reviewed exam metadata path');
      assertNoSymlinkComponents(root, absolute, 'reviewed exam metadata path');
      if (!fs.statSync(absolute).isFile()) fail(`reviewed exam metadata is not a regular file: ${relative}`);
      if (!selection.has(relative) && !existing.has(relative))
        buildOnlyOut.push({ path: relative, bytes: fs.statSync(absolute).size });
      continue;
    }
    addFile(selection, root, relative, `reviewed exam metadata referenced by ${config.index}`);
  }
  if (projections && config.index === QUESTION_METADATA_BROWSER_INPUTS[0]) {
    projections.browser = buildQuestionMetadataBrowser(root, index);
  }
}

function collectSelection(root, manifest, buildOnlyOut = [], projections) {
  if (manifest.schemaVersion !== 'ARCHIVE_PAGES_SITE_MANIFEST_V1')
    fail('site manifest has an unsupported schema');
  const selection = new Map();
  for (const file of manifest.files || []) addFile(selection, root, file, 'explicit site file');
  for (const tree of manifest.trees || []) addTree(selection, root, tree);
  for (const relative of manifest.archiveRootFiles || [])
    addFile(selection, root, `archive/${relative}`, 'explicit archive runtime module');
  for (const relative of manifest.archiveDataFiles || [])
    addFile(selection, root, `archive/data/${relative}`, 'explicit archive runtime data');
  const closure = manifest.runtimeClosure || {};
  addCanonicalInputs(selection, root, closure.canonicalInputs, buildOnlyOut);
  addSourceVerificationShards(selection, root, closure.sourceVerification);
  addReviewOverrides(selection, root, closure.reviewOverrides);
  addReviewedExamMeta(selection, root, closure.reviewedExamMeta, buildOnlyOut, projections);
  for (const relative of closure.extraFiles || []) addFile(selection, root, relative, 'explicit runtime data dependency');
  for (const item of buildOnlyOut)
    if (item.reason === 'source-quality-hold-evidence' && selection.has(item.path))
      fail(`source quality hold evidence must remain build-only: ${item.path}`);
  return [...selection.entries()]
    .map(([relative, value]) => ({ path: relative, ...value }))
    .sort((a, b) => a.path.localeCompare(b.path));
}

// Whitespace-only compaction of runtime JSON that is only fetched and parsed (never byte-digest-bound). The manifest
// lists exact files or "dir/" trees; anything that a digest in the canonical/source-verification/mixed closure binds
// to its bytes is refused, and the compacted text must parse to exactly the same value as the source text.
const DIGEST_BOUND_REASONS = ['canonical input manifest', 'source verification index', 'mixed source verification index'];

function minifyTargets(manifest) {
  const targets = manifest.minifyJson;
  if (targets === undefined) return [];
  if (!Array.isArray(targets) || targets.some((item) => typeof item !== 'string'))
    fail('minifyJson must be an array of relative paths');
  return targets.map((item) => {
    const tree = item.endsWith('/');
    return { path: normalizeRelative(tree ? item.slice(0, -1) : item, 'minifyJson path'), tree, used: false };
  });
}

function materializeEntry(entry, targets) {
  const target = targets.find((item) => item.tree
    ? entry.path.startsWith(`${item.path}/`)
    : entry.path === item.path);
  if (!target || !entry.path.endsWith('.json')) return { ...entry, content: null, sourceBytes: entry.bytes };
  target.used = true;
  const bound = entry.reasons.find((reason) => DIGEST_BOUND_REASONS.some((prefix) => reason.startsWith(prefix)));
  if (bound) fail(`minifyJson refuses a digest-bound file: ${entry.path} (${bound})`);
  const sourceText = fs.readFileSync(entry.absolute, 'utf8');
  let parsed;
  try { parsed = JSON.parse(sourceText); }
  catch (error) { fail(`minifyJson target is not valid JSON: ${entry.path} (${error.message})`); }
  const content = Buffer.from(`${JSON.stringify(parsed)}\n`, 'utf8');
  if (!isDeepStrictEqual(JSON.parse(content.toString('utf8')), parsed))
    fail(`minified JSON does not equal its source value: ${entry.path}`);
  return { ...entry, content, bytes: content.length, sourceBytes: entry.bytes };
}

// Cache-version stamping (manifest "versionStamp": true). Build output only: the source HTML keeps whatever ?v= a
// person wrote. Pages whose published bytes are compared with the repository bytes by the public student verification
// (tools/ci/student-portal-public-release.mjs PUBLIC_ASSETS: the student portal, planner, homework, playground
// hubs, the wrong-note print page and both render engines) are never rewritten.
export function versionStampExclusions() {
  return new Set(PUBLIC_ASSETS.filter((item) => item.sourcePath.endsWith('.html')).map((item) => item.sourcePath));
}

export function stampPackageEntries(entries, manifest) {
  if (manifest.versionStamp === undefined) return { pages: 0, references: 0, skippedBound: 0 };
  if (manifest.versionStamp !== true) fail('versionStamp must be true when present');
  const bound = versionStampExclusions();
  const byPath = new Map(entries.map((entry) => [entry.path, entry]));
  const digests = new Map();
  const hashOf = (target, htmlPath, reference) => {
    if (digests.has(target)) return digests.get(target);
    const entry = byPath.get(target);
    if (!entry) fail(`${htmlPath} references ${reference}, but ${target} is not in the Pages package`);
    const digest = entry.content ? textDigest(entry.content.toString('utf8')) : textDigest(fs.readFileSync(entry.absolute, 'utf8'));
    digests.set(target, digest);
    return digest;
  };
  let pages = 0; let references = 0; let skippedBound = 0;
  for (const entry of entries) {
    if (!entry.path.endsWith('.html')) continue;
    if (bound.has(entry.path)) { skippedBound += 1; continue; }
    const text = entry.content ? entry.content.toString('utf8') : fs.readFileSync(entry.absolute, 'utf8');
    const { text: stamped, refs } = stampHtmlVersions({ htmlPath: entry.path, text, hashOf });
    if (!refs.length) continue;
    const content = Buffer.from(stamped, 'utf8');
    entry.sourceBytes = entry.bytes;
    entry.content = content;
    entry.bytes = content.length;
    entry.transform = 'stamp-html-version';
    entry.stampedReferences = refs.length;
    pages += 1; references += refs.length;
  }
  return { pages, references, skippedBound };
}

async function sha256File(absolute) {
  const hash = crypto.createHash('sha256');
  await new Promise((resolve, reject) => {
    const stream = fs.createReadStream(absolute);
    stream.on('data', (chunk) => hash.update(chunk));
    stream.on('error', reject);
    stream.on('end', resolve);
  });
  return hash.digest('hex');
}

export const HEADROOM_WARNING_BYTES = 50 * 1_000_000;

// Size accounting only: groups the selected files by their leading directories so the build log (and the failure
// message when the Pages limit is exceeded) names what actually fills the site. It never changes the selection.
export function summarizePackageSize(entries, maxBytes, { groupDepth = 3, topGroups = 12, topFiles = 8 } = {}) {
  const totalBytes = entries.reduce((sum, entry) => sum + entry.bytes, 0);
  const groups = new Map();
  for (const entry of entries) {
    const parts = entry.path.split('/');
    const key = parts.length <= groupDepth ? parts.slice(0, -1).join('/') || '(root)' : parts.slice(0, groupDepth).join('/');
    const group = groups.get(key) || { path: key, bytes: 0, files: 0 };
    group.bytes += entry.bytes;
    group.files += 1;
    groups.set(key, group);
  }
  const bySize = (a, b) => b.bytes - a.bytes || a.path.localeCompare(b.path);
  return {
    totalBytes,
    maxBytes,
    headroomBytes: maxBytes - totalBytes,
    topGroups: [...groups.values()].sort(bySize).slice(0, topGroups),
    topFiles: entries.map(({ path: relative, bytes }) => ({ path: relative, bytes })).sort(bySize).slice(0, topFiles),
  };
}

export function formatPackageSummary(summary) {
  const mb = (bytes) => `${(bytes / 1_000_000).toFixed(1)} MB`;
  const lines = [
    `Pages package size: ${mb(summary.totalBytes)} of ${mb(summary.maxBytes)} (headroom ${mb(summary.headroomBytes)}).`,
    'Largest directories:',
    ...summary.topGroups.map((group) => `  ${mb(group.bytes).padStart(10)}  ${String(group.files).padStart(6)} files  ${group.path}`),
    'Largest files:',
    ...summary.topFiles.map((file) => `  ${mb(file.bytes).padStart(10)}  ${file.path}`),
  ];
  return lines.join('\n');
}

function isInside(parent, child) {
  const rel = path.relative(parent, child);
  return rel === '' || (!rel.startsWith(`..${path.sep}`) && rel !== '..' && !path.isAbsolute(rel));
}

// Selection only (no output written): which files ship, which verified inputs stay build-only, and the size accounting.
export function planPagesSite({
  sourceRoot = DEFAULT_ROOT,
  manifestPath = DEFAULT_MANIFEST,
  manifest: suppliedManifest = null,
} = {}) {
  const root = fs.realpathSync(path.resolve(sourceRoot));
  const manifest = suppliedManifest || JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
  const buildOnly = [];
  const projections = manifest.questionMetadataBrowser === true ? {} : null;
  const selected = collectSelection(root, manifest, buildOnly, projections);
  const selectedPaths = new Set(selected.map((item) => item.path));
  const targets = minifyTargets(manifest);
  const entries = selected.map(({ path: relative, absolute, reasons }) => {
    const stat = fs.statSync(absolute);
    return materializeEntry({ path: relative, absolute, bytes: stat.size, reasons }, targets);
  });
  if (manifest.studentSvgRefresh === true) {
    for (const projection of buildStudentSvgRefresh(root, entries)) {
      if (selectedPaths.has(projection.path)) fail('student SVG projection conflicts with a packaged file');
      for (const input of projection.studentSvgInputs) {
        assertNoSymlinkComponents(root, resolveInside(root, input), 'student SVG projection input');
      }
      entries.push(projection);
    }
  }
  if (manifest.similarLinks === true) {
    const projection = buildSimilarLinks(root);
    if (selectedPaths.has(projection.path)) fail('similar-link projection conflicts with a packaged file');
    if (projection.textbookEntry) {
      if (selectedPaths.has(projection.textbookEntry.path)) fail('textbook similar-link projection conflicts with a packaged file');
      entries.push(projection.textbookEntry);
    }
    for (const input of projection.similarLinkInputs) {
      assertNoSymlinkComponents(root, resolveInside(root, input), 'similar-link projection input');
    }
    entries.push(projection);
  }
  if (manifest.examList === true) {
    const projection = buildExamList(root);
    if (selectedPaths.has(projection.path)) fail('exam-list projection conflicts with a packaged file');
    for (const input of projection.examListInputs) {
      assertNoSymlinkComponents(root, resolveInside(root, input), 'exam-list projection input');
    }
    entries.push(projection);
  }
  if (manifest.questionMetadataBrowser === true) {
    const projection = projections.browser ?? buildQuestionMetadataBrowser(root);
    if (selectedPaths.has(projection.path)) fail('question-metadata browser projection conflicts with a packaged file');
    for (const input of projection.questionMetadataBrowserInputs) {
      assertNoSymlinkComponents(root, resolveInside(root, input), 'question-metadata browser projection input');
    }
    entries.push(projection);
  }
  const stamp = stampPackageEntries(entries, manifest);
  const unusedTarget = targets.find((item) => !item.used);
  if (unusedTarget) fail(`minifyJson entry matches no packaged JSON file: ${unusedTarget.path}${unusedTarget.tree ? '/' : ''}`);
  const totalBytes = entries.reduce((sum, entry) => sum + entry.bytes, 0);
  const maxBytes = Number(manifest.maxBytes);
  if (!Number.isSafeInteger(maxBytes) || maxBytes <= 0) fail('manifest maxBytes must be a positive integer');
  if (maxBytes > 1_000_000_000) fail('manifest maxBytes cannot exceed the fixed 1000000000-byte Pages limit');
  return {
    root,
    entries,
    totalBytes,
    maxBytes,
    buildOnly: buildOnly.filter((item) => !selectedPaths.has(item.path)).sort((a, b) => a.path.localeCompare(b.path)),
    sizeSummary: summarizePackageSize(entries, maxBytes),
    versionStamp: stamp,
  };
}

// Catalog shards (manifest "catalogShards": true): the resolved question catalog cut into per-grade / per-subject pieces
// (tools/lib/build-archive2-catalog-shards.mjs). They need the async canonical loader, so they are added to a finished plan
// here, not inside the synchronous planPagesSite; the release identity calls this same function, so the identity and the
// staged site always agree on the package.
//
// Only the small student lookup uses its own files without a legacy catalog fallback.
export async function addCatalogShards(plan, {
  manifest, log = (line) => console.warn(line), buildAll = buildCatalogShards, buildStudent = buildStudentTypeShards,
} = {}) {
  const taken = new Set(plan.entries.map((entry) => entry.path));
  const studentRequired = taken.has('apmath/student/self-study-type.js');
  const publicDataOffsite = manifest?.runtimeData === 'r2';
  if (manifest?.catalogShards !== true) {
    if (studentRequired) fail('student-type shards must be enabled when packaging the student lookup');
    return { ...plan, catalogShards: { status: 'OFF' } };
  }
  const extend = (added, catalogShards) => {
    const entries = [...plan.entries, ...added];
    const totalBytes = plan.totalBytes + added.reduce((sum, entry) => sum + entry.bytes, 0);
    return { ...plan, entries, totalBytes, sizeSummary: summarizePackageSize(entries, plan.maxBytes), catalogShards };
  };
  const studentEntries = (entries) => entries.filter((entry) => entry.path.startsWith(STUDENT_TYPE_SHARDS_PREFIX));
  const validateStudent = (entries, indexVersion) => {
    const byPath = new Map(entries.map((entry) => [entry.path, entry]));
    const indexEntry = byPath.get(`${STUDENT_TYPE_SHARDS_PREFIX}index.json`);
    if (!indexEntry) fail('required student-type index is missing');
    const index = JSON.parse(indexEntry.content);
    if (!/^archive2-canonical-v1:[a-f0-9]{64}$/.test(indexVersion) || index.schemaVersion !== STUDENT_TYPE_SCHEMA || index.indexVersion !== indexVersion ||
      !Array.isArray(index.shards) || !index.shards.length || !Object.keys(index.files ?? {}).length) {
      fail('required student-type index is invalid for this catalog');
    }
    for (const { path: shard, ck, items } of index.shards) {
      const entry = shard !== 'index.json' && /^[a-z0-9][a-z0-9_-]*\.json$/.test(shard) && byPath.get(`${STUDENT_TYPE_SHARDS_PREFIX}${shard}`);
      if (!entry) fail(`required student-type shard is missing: ${shard}`);
      const data = JSON.parse(entry.content);
      if (data.schemaVersion !== STUDENT_TYPE_SCHEMA || data.indexVersion !== indexVersion || data.ck !== ck ||
        !Array.isArray(data.items) || !items || data.items.length !== items) fail(`required student-type shard is invalid for this catalog: ${shard}`);
    }
    const conflict = entries.find((entry) => taken.has(entry.path));
    if (conflict) fail(`required student-type shard conflicts with a packaged file: ${conflict.path}`);
    return index.shards.length;
  };
  const retainStudent = async (reason, complete) => {
    const detail = String(reason).replace(/\s+/g, ' ').slice(0, 300);
    log(`::warning title=Optional catalog shards skipped::${detail}`);
    if (!studentRequired) return { ...plan, catalogShards: { status: 'SKIPPED', reason: detail } };
    const student = complete ?? await buildStudent(plan.root);
    const shardCount = validateStudent(student.entries, student.indexVersion);
    const partial = extend(student.entries, { status: 'STUDENT_ONLY', reason: detail, indexVersion: student.indexVersion, studentTypeShardCount: shardCount });
    if (!publicDataOffsite && partial.totalBytes >= plan.maxBytes) fail(`required student-type shards would take the site to ${partial.totalBytes} bytes (limit ${plan.maxBytes})`);
    return partial;
  };
  let built;
  try { built = await buildAll(plan.root); }
  catch (error) { return retainStudent(error?.message || error); }
  if (taken.has('apmath/js/similar-supply.js') && publicDataOffsite) {
    const supply = await buildSupplyEntries(plan.root, built, plan.entries);
    built = { ...built, entries: [...built.entries, ...supply] };
  }
  const student = { entries: studentEntries(built.entries), indexVersion: built.index.indexVersion };
  const conflict = built.entries.find((entry) => taken.has(entry.path));
  if (conflict) return retainStudent(`catalog shard path conflicts with a packaged file: ${conflict.path}`, student);
  const bytes = built.entries.reduce((sum, entry) => sum + entry.bytes, 0);
  const totalBytes = plan.totalBytes + bytes;
  if (!publicDataOffsite && totalBytes >= plan.maxBytes) return retainStudent(`catalog shards would take the site to ${totalBytes} bytes (limit ${plan.maxBytes})`, student);
  const studentTypeShardCount = studentRequired ? validateStudent(student.entries, student.indexVersion) : undefined;
  return extend(built.entries, { status: 'BUILT', indexVersion: built.index.indexVersion,
    shardCount: built.index.shards.length, recordCount: built.index.recordCount, bytes, studentTypeShardCount });
}

export async function planPagesSiteWithShards({ manifest: suppliedManifest = null, manifestPath = DEFAULT_MANIFEST, ...options } = {}) {
  const manifest = suppliedManifest || JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
  const base = planPagesSite({ ...options, manifestPath, manifest });
  // Only reuse the projection produced by this invocation, never a file left
  // by another build. The release identity still checks the Git source.
  const browser = base.entries.find(entry => entry.path === QUESTION_METADATA_BROWSER_PATH && entry.questionMetadataBrowserInputs);
  const plan = await addCatalogShards(base, {
    manifest, buildAll: root => buildCatalogShards(root, { browserMetadata: browser?.content }),
  });
  if (manifest.runtimeData === undefined) return plan;
  if (manifest.runtimeData !== 'r2') fail('runtimeData must be r2 when present');
  if (manifest.questionMetadataBrowser !== true) fail('R2 delivery requires the compact browser metadata projection');
  const entries = plan.entries.filter(entry =>
    entry.path !== PUBLIC_DATA_DESCRIPTOR && entry.path !== 'archive/data/question_metadata.json');
  const publicData = await planPublicData(entries);
  const sizeSummary = summarizePackageSize(publicData.pages, plan.maxBytes);
  return { ...plan, entries: publicData.pages, totalBytes: sizeSummary.totalBytes, sizeSummary, publicData };
}

export async function buildPagesSite({
  sourceRoot = DEFAULT_ROOT,
  outputDir = path.join(sourceRoot, '_site'),
  reportPath = null,
  publicDataOutput = null,
  manifestPath = DEFAULT_MANIFEST,
  manifest: suppliedManifest = null,
  registeredMainSHA = null,
  registeredRoot = sourceRoot,
  onStage,
} = {}) {
  const root = fs.realpathSync(path.resolve(sourceRoot));
  const output = path.resolve(outputDir);
  const expectedOutput = path.join(root, '_site');
  const pathKey = (value) => process.platform === 'win32' ? value.toLowerCase() : value;
  if (pathKey(output) !== pathKey(expectedOutput)) fail('output directory must be exactly <sourceRoot>/_site');
  try {
    const outputStat = fs.lstatSync(output);
    if (outputStat.isSymbolicLink()) fail('output directory cannot be a symbolic link or junction');
    const outputReal = fs.realpathSync(output);
    if (pathKey(outputReal) !== pathKey(expectedOutput)) fail('output directory resolves outside <sourceRoot>/_site');
  } catch (error) {
    if (error.code !== 'ENOENT') throw error;
  }
  if (reportPath && isInside(output, path.resolve(reportPath))) fail('package report must be outside _site');
  onStage?.('plan');
  const plan = await planPagesSiteWithShards({ sourceRoot: root, manifestPath, manifest: suppliedManifest });
  const { entries, totalBytes, maxBytes, buildOnly, sizeSummary, versionStamp, catalogShards, publicData } = plan;
  if (totalBytes >= maxBytes) {
    const error = new Error(`Archive Pages package: selected site is ${totalBytes} bytes; must be below the ${maxBytes}-byte Pages limit`);
    error.sizeSummary = sizeSummary;
    throw error;
  }

  onStage?.('stage-files');
  const dataDir = publicData ? assertPublicDataOutput(publicDataOutput, output) : null;
  fs.rmSync(output, { recursive: true, force: true });
  fs.mkdirSync(output, { recursive: true });
  const inventory = [];
  for (const entry of entries) {
    const destination = path.join(output, ...entry.path.split('/'));
    fs.mkdirSync(path.dirname(destination), { recursive: true });
    if (entry.content) fs.writeFileSync(destination, entry.content);
    else fs.copyFileSync(entry.absolute, destination);
    inventory.push({
      path: entry.path,
      bytes: entry.bytes,
      sha256: entry.content ? crypto.createHash('sha256').update(entry.content).digest('hex') : await sha256File(entry.absolute),
      reasons: entry.reasons,
      ...(entry.studentSvgInputs ? { transform: 'student-svg-refresh' }
        : entry.transform === 'stamp-html-version' ? { transform: 'stamp-html-version', sourceBytes: entry.sourceBytes, stampedReferences: entry.stampedReferences }
        : entry.similarLinkInputs ? { transform: 'similar-links' }
        : entry.examListInputs ? { transform: 'exam-list' }
        : entry.questionMetadataBrowserInputs ? { transform: 'question-metadata-browser' }
        : entry.catalogShardInputs ? { transform: 'catalog-shards' }
        : entry.path === PUBLIC_DATA_DESCRIPTOR ? { transform: 'public-data-descriptor' }
        : entry.content ? { transform: 'minify-json', sourceBytes: entry.sourceBytes } : {}),
    });
  }
  onStage?.('public-data');
  const report = {
    schemaVersion: 'ARCHIVE_PAGES_SITE_PACKAGE_REPORT_V1',
    sourceRoot: root,
    outputDir: output,
    fileCount: inventory.length,
    totalBytes,
    totalMiB: Number((totalBytes / (1024 * 1024)).toFixed(2)),
    maxBytes,
    buildOnlyInputs: buildOnly,
    versionStamp,
    catalogShards,
    minifiedFileCount: inventory.filter((item) => item.transform === 'minify-json').length,
    minifiedSavedBytes: inventory.reduce((sum, item) => sum + (item.transform === 'minify-json' ? item.sourceBytes - item.bytes : 0), 0),
    headroomBytes: sizeSummary.headroomBytes,
    topGroups: sizeSummary.topGroups,
    topFiles: sizeSummary.topFiles,
    inventory,
    ...(publicData ? { publicData: writePublicData(publicData, dataDir) } : {}),
  };
  if (registeredMainSHA) {
    onStage?.('verify-identity');
    const { computeReleaseIdentity } = await import('./ci/archive-pages-release-identity.mjs');
    report.releaseIdentity = await computeReleaseIdentity({
      sourceRoot: fs.realpathSync(path.resolve(registeredRoot)), registeredMainSHA,
      manifestPath, manifest: suppliedManifest, preparedPlan: plan, builtInventory: inventory,
    });
  }
  if (reportPath) {
    fs.mkdirSync(path.dirname(path.resolve(reportPath)), { recursive: true });
    fs.writeFileSync(reportPath, `${JSON.stringify(report, null, 2)}\n`);
  }
  return report;
}

function parseArgs(args) {
  const options = {};
  for (let i = 0; i < args.length; i += 1) {
    const arg = args[i];
    if (arg === '--root') options.sourceRoot = path.resolve(args[++i] || '');
    else if (arg === '--output') options.outputDir = path.resolve(args[++i] || '');
    else if (arg === '--manifest') options.manifestPath = path.resolve(args[++i] || '');
    else if (arg === '--report') options.reportPath = path.resolve(args[++i] || '');
    else if (arg === '--public-data-output') options.publicDataOutput = path.resolve(args[++i] || '');
    else if (arg === '--registered-main-sha' && args[i + 1]) options.registeredMainSHA = args[++i];
    else if (arg === '--registered-root' && args[i + 1]) options.registeredRoot = path.resolve(args[++i]);
    else fail(`unknown or valueless option: ${arg}`);
  }
  return options;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try {
    const started = performance.now();
    const onStage = stage => {
      const { rss, heapUsed, external } = process.memoryUsage();
      console.log(JSON.stringify({ stage, elapsedMs: Math.round(performance.now() - started),
        rss, heapUsed, external, maxRssKiB: process.resourceUsage().maxRSS }));
    };
    const result = await buildPagesSite({ ...parseArgs(process.argv.slice(2)), onStage });
    onStage('complete');
    console.log(`Archive Pages site staged: ${result.fileCount} files, ${result.totalBytes} bytes (${result.totalMiB} MiB).`);
    console.log(formatPackageSummary(result));
    if (result.publicData) {
      const { manifest, pathCount, objectCount, totalBytes } = result.publicData;
      console.log(`Archive public data: ${pathCount} paths, ${objectCount} unique objects, ${totalBytes} bytes, manifest ${manifest}.`);
    }
    if (result.buildOnlyInputs.length)
      console.log(`Digest-verified but not shipped (no page fetches them): ${result.buildOnlyInputs.length} files, ${(result.buildOnlyInputs.reduce((sum, item) => sum + item.bytes, 0) / 1_000_000).toFixed(1)} MB.`);
    if (result.catalogShards?.status === 'BUILT')
      console.log(`Catalog shards: ${result.catalogShards.shardCount} shards, ${result.catalogShards.recordCount} records, ${(result.catalogShards.bytes / 1_000_000).toFixed(1)} MB (no screen reads them yet).`);
    if (result.versionStamp?.pages)
      console.log(`Cache versions stamped: ${result.versionStamp.references} local script/style references in ${result.versionStamp.pages} pages (${result.versionStamp.skippedBound} byte-bound pages left as written).`);
    if (result.minifiedFileCount)
      console.log(`Compacted ${result.minifiedFileCount} runtime JSON files (whitespace only), saving ${(result.minifiedSavedBytes / 1_000_000).toFixed(1)} MB.`);
    // Early warning only (never a failure): the release is still valid, but the next large addition may not fit.
    if (result.headroomBytes < HEADROOM_WARNING_BYTES)
      console.log(`::warning title=Pages size headroom::Pages package has only ${(result.headroomBytes / 1_000_000).toFixed(1)} MB below the ${result.maxBytes}-byte limit (warning threshold ${HEADROOM_WARNING_BYTES / 1_000_000} MB). Reduce or externalize bulk data before the next large content batch.`);
  } catch (error) {
    console.error(error.message);
    if (error.sizeSummary) console.error(formatPackageSummary(error.sizeSummary));
    process.exitCode = 1;
  }
}
