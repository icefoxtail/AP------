#!/usr/bin/env node
import { sourceQualityHoldDependencyPaths } from '../../archive/tools/source-quality-holds.mjs';
// Content identity for the registered student package. The public receipt is written only after
// the existing release gate passes; it is neither a registration writer nor a new approval record.
import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";

import { projectQuestionMetadata, QUESTION_METADATA_BROWSER_PATH } from "../lib/build-question-metadata-browser.mjs";
import { CATALOG_SHARDS_DIR } from "../lib/build-archive2-catalog-shards.mjs";
import { SIMILAR_LINKS_PATH, TEXTBOOK_SIMILAR_LINKS_PATH, SIMILAR_LINKS_INPUTS } from "../lib/build-similar-links.mjs";
import { questionMetadataBytesAt, META_FILE as METADATA_FILE, SHARD_DIR } from "../../archive/tools/meta-foundation/question-metadata-format.mjs";
import { resolvePagesRegistrationProjection } from "./archive-pages-registration-projection.mjs";

import { RELEASE_SCHEMA, RELEASE_RECEIPT, digestFields, gitTreeEntries, validateReleaseIdentity, isArchiveValidatorPath, externalDependencyDigest, validPendingR2Images } from "./archive-pages-live-inputs.mjs";
import { PUBLIC_DATA_DESCRIPTOR } from "../lib/archive-public-data.mjs";
export { RELEASE_SCHEMA, RELEASE_RECEIPT, gitTreeEntries, validateReleaseIdentity, isArchiveValidatorPath };
const SHA = /^[a-f0-9]{40}$/;
const DIGEST = /^[a-f0-9]{64}$/;
const sortPaths = (a, b) => a.path < b.path ? -1 : a.path > b.path ? 1 : 0;
const sha256 = value => crypto.createHash("sha256").update(value).digest("hex");
const digestValue = value => sha256(JSON.stringify(value));

function git(args, cwd) {
  return execFileSync("git", args, { cwd, encoding: "utf8", maxBuffer: 128 * 1024 * 1024, stdio: ["ignore", "pipe", "pipe"] });
}

export function assertRegisteredSnapshot({ sourceRoot = process.cwd(), registeredMainSHA }) {
  if (!SHA.test(String(registeredMainSHA || ""))) throw new Error("registeredMainSHA must be an exact 40-character commit SHA");
  const actual = git(["rev-parse", "HEAD"], sourceRoot).trim();
  if (actual !== registeredMainSHA) throw new Error(`registered snapshot mismatch: expected ${registeredMainSHA}, checked out ${actual}`);
  const changed = git(["diff", "--name-only", "-z", "HEAD", "--"], sourceRoot).split("\0").filter(Boolean);
  if (changed.length) throw new Error(`registered tracked files changed during packaging: ${changed.slice(0, 5).join(", ")}`);
}

function dependencyDigests({ sourceRoot, entries, packagedPaths, buildOnly }) {
  const validators = entries.filter(entry => isArchiveValidatorPath(entry.path));
  if (!validators.length) throw new Error("no registered release checker versions found");
  const buildOnlyPaths = new Set(buildOnly.map(entry => entry.path));
  // Source/parity checks also read unshipped Generated sources and canonical evidence. A matching
  // package alone cannot reuse their earlier result when one of these direct inputs has changed.
  const sourceQualityInputs = new Set(sourceQualityHoldDependencyPaths(sourceRoot));
  const archiveInputs = entries.filter(entry => sourceQualityInputs.has(entry.path) || buildOnlyPaths.has(entry.path) ||
    (entry.path.startsWith("archive/") && !packagedPaths.has(entry.path) &&
      !entry.path.startsWith("archive/assets/images/") && !entry.path.startsWith("archive/tools/")) ||
    entry.path.startsWith("docs/rules/01_CANONICAL/taxonomy/") || entry.path.startsWith("alive/") ||
    entry.path === "apmath/wrong_print_engine.html");
  return {
    externalDependencyDigest: externalDependencyDigest(entries, fs.readFileSync(path.join(sourceRoot, "tools/ci/apms-worker-bundle-paths.txt"), "utf8")),
    validatorDigest: digestValue(validators),
    archiveInputDigest: digestValue(archiveInputs),
  };
}

async function fileDigest(file) {
  const hash = crypto.createHash("sha256");
  for await (const chunk of fs.createReadStream(file)) hash.update(chunk);
  return hash.digest("hex");
}

function normalizedInventory(inventory) {
  if (!Array.isArray(inventory) || !inventory.length) throw new Error("student package inventory is empty or unreadable");
  const seen = new Set();
  return inventory.map(entry => {
    if (typeof entry.path !== "string" || entry.path.startsWith("/") || entry.path.includes("\\") ||
        entry.path.split("/").some(part => !part || part === "." || part === "..") || entry.path === RELEASE_RECEIPT ||
        seen.has(entry.path) || !Number.isSafeInteger(entry.bytes) || entry.bytes < 0 || !DIGEST.test(String(entry.sha256 || "")))
      throw new Error(`invalid or duplicate package inventory entry: ${entry?.path}`);
    seen.add(entry.path);
    return { path: entry.path, bytes: entry.bytes, sha256: entry.sha256 };
  }).sort(sortPaths);
}

export function packageInventoryDigest(inventory) {
  return digestValue(normalizedInventory(inventory));
}

// Only the existing package-only mixed shards may be untracked. planPagesSite validates their
// schema and full coverage; here every allowed byte is also bound to the tracked index receipt.
function temporaryShardReferences({ sourceRoot, manifest, registeredPaths }) {
  const indexPath = manifest.runtimeClosure?.sourceVerification?.index;
  const references = new Map();
  if (!indexPath || !registeredPaths.has(indexPath)) return references;
  const index = JSON.parse(fs.readFileSync(path.join(sourceRoot, indexPath), "utf8"));
  const lookup = index.mixedLookup;
  if (!lookup) return references;
  const add = (relative, reference) => {
    if (/^archive\/data\/archive2-source-verification\/mixed-v1\/(?:context\.json|sources\/[a-f0-9]{64}\.json|uid-buckets\/[a-f0-9]\.json)$/.test(relative))
      references.set(relative, { sha256: reference.sha256, bytes: Number(reference.byteLength), reason: `mixed source verification index (${indexPath})` });
  };
  add(`archive/${lookup.context.path}`, lookup.context);
  for (const row of lookup.files) {
    const source = index.files[row.sourceIndex]?.sourceFile;
    add(`archive/data/archive2-source-verification/mixed-v1/sources/${sha256(String(source))}.json`, row);
  }
  for (const row of lookup.uidBuckets) add(`archive/${row.path}`, row);
  return references;
}

export async function computeReleaseIdentity({ sourceRoot = process.cwd(), registeredMainSHA,
  manifestPath = path.join(sourceRoot, "tools/archive-pages-release-manifest.json"), manifest = null, projectionRoot, proofPath,
  preparedPlan = null, builtInventory = null } = {}) {
  assertRegisteredSnapshot({ sourceRoot, registeredMainSHA });
  const projection = resolvePagesRegistrationProjection({ sourceRoot, registeredMainSHA, projectionRoot, proofPath });
  const tree = gitTreeEntries({ sourceRoot });
  const registeredPaths = new Set(tree.map(entry => entry.path));
  if (!manifest && !registeredPaths.has(path.relative(sourceRoot, path.resolve(manifestPath)).split(path.sep).join("/")))
    throw new Error("Pages package manifest is not in the registered snapshot");
  const packageManifest = manifest || JSON.parse(fs.readFileSync(manifestPath, "utf8"));
  let plan = preparedPlan;
  if (!plan) {
    const { planPagesSiteWithShards } = await import("../build-archive-pages-site.mjs");
    plan = await planPagesSiteWithShards({ sourceRoot: projection.root, manifestPath, manifest: packageManifest });
  }
  if (plan.root !== projection.root) throw new Error("package plan is not for this registered projection");
  const built = builtInventory && new Map(normalizedInventory(builtInventory).map(item => [item.path, item]));
  if (built && built.size !== plan.entries.length) throw new Error("built package inventory does not cover the planned files");
  if (plan.totalBytes >= plan.maxBytes) throw new Error(`student package exceeds the existing ${plan.maxBytes}-byte limit`);
  const knownPaths = new Set([...registeredPaths, ...projection.generated]);
  const temporary = temporaryShardReferences({ sourceRoot: projection.root, manifest: packageManifest, registeredPaths: knownPaths });
  for (const entry of plan.buildOnly) if (!knownPaths.has(entry.path))
    throw new Error(`build-only input is not in the registered snapshot: ${entry.path}`);
  const inventory = [];
  const externalPaths = new Set((plan.publicData?.data || []).map(entry => entry.path));
  const archiveInventory = [];
  for (const entry of [...plan.entries, ...(plan.publicData?.data || [])]) {
    const external = externalPaths.has(entry.path);
    const item = built && !external ? built.get(entry.path)
      : { path: entry.path, bytes: entry.bytes, sha256: entry.sha256 || (entry.content ? sha256(entry.content) : await fileDigest(entry.absolute)) };
    if (!item || item.bytes !== entry.bytes) throw new Error(`built package inventory differs from the plan: ${entry.path}`);
    if (/^archive\/data\/student-svg-refresh-v1\/[a-z0-9-]+\.json$/.test(entry.path) && packageManifest.studentSvgRefresh === true) {
      if (!entry.studentSvgInputs?.every(input => registeredPaths.has(input)))
        throw new Error("student SVG projection has an input outside the registered snapshot");
    } else if (packageManifest.similarLinks === true &&
        (entry.path === SIMILAR_LINKS_PATH || entry.path === TEXTBOOK_SIMILAR_LINKS_PATH)) {
      // Both derived tables depend on the registered catalog, pairing code, manifest and scanned JS.
      const inputs = entry.similarLinkInputs;
      if (!Array.isArray(inputs) || !SIMILAR_LINKS_INPUTS.every(input => inputs.includes(input)) ||
          !inputs.every(input => registeredPaths.has(input)))
        throw new Error("similar-link projection has an input outside the registered snapshot");
    } else if (entry.path === "archive/data/exam-list-v1.json" && packageManifest.examList === true) {
      // Derived from one registered input (the catalog's exam rows); its bytes are in packageDigest, so a changed exam row changes the identity.
      if (!entry.examListInputs?.every(input => registeredPaths.has(input)))
        throw new Error("exam-list projection has an input outside the registered snapshot");
    } else if (entry.path === QUESTION_METADATA_BROWSER_PATH && packageManifest.questionMetadataBrowser === true) {
      // Derived from the question metadata assembly: it must equal the projection of the registered snapshot's own shards (built from git objects, not the working tree).
      const expected = projectQuestionMetadata(questionMetadataBytesAt(sourceRoot, registeredMainSHA).toString("utf8"));
      if (item.bytes !== expected.length || item.sha256 !== sha256(expected))
        throw new Error("question-metadata browser copy does not equal the projection of the registered snapshot's metadata shards");
    } else if (entry.path.startsWith(`${CATALOG_SHARDS_DIR}/`) && packageManifest.catalogShards === true) {
      // Resolved from the registered catalog + canonical input manifest + course aliases (every other input is bound by sha256 in that manifest); its bytes are in packageDigest.
      if (!entry.catalogShardInputs?.length || !entry.catalogShardInputs.every(input => registeredPaths.has(input)))
        throw new Error("catalog shard has an input outside the registered snapshot");
    } else if (entry.path === METADATA_FILE && tree.some(row => row.path.startsWith(`${SHARD_DIR}/`))) {
      // Git holds the question metadata as per-exam shards; the packaged one file is their assembly. It is accepted only
      // when its bytes equal the assembly of the registered commit's own shards (built from git objects, not the working tree).
      // The shards are archive inputs of archiveValidationDigest and this file's hash is in packageDigest, so a changed shard changes the identity.
      const assembled = questionMetadataBytesAt(sourceRoot, registeredMainSHA);
      if (item.bytes !== assembled.length || item.sha256 !== sha256(assembled))
        throw new Error(`packaged question metadata does not equal the assembly of the registered snapshot's shards: ${entry.path}`);
    } else if (entry.path === PUBLIC_DATA_DESCRIPTOR && plan.publicData) {
      if (JSON.parse(entry.content).manifest !== plan.publicData.manifest || item.sha256 !== sha256(entry.content))
        throw new Error("archive data descriptor does not bind the package's staged data");
    } else if (!knownPaths.has(entry.path)) {
      const reference = temporary.get(entry.path);
      if (!reference || reference.bytes !== item.bytes || reference.sha256 !== item.sha256 || !entry.reasons.includes(reference.reason))
        throw new Error(`packaged file is not in the registered snapshot or a verified temporary shard: ${entry.path}`);
    }
    if (!external) inventory.push(item);
    if (/^(?:archive|shared)\//.test(entry.path)) archiveInventory.push(item);
  }
  const normalized = normalizedInventory(inventory);
  const dependencies = dependencyDigests({ sourceRoot, entries: tree,
    packagedPaths: new Set([...normalized.map(entry => entry.path), ...externalPaths]), buildOnly: plan.buildOnly });
  const identity = {
    schemaVersion: RELEASE_SCHEMA,
    registeredMainSHA,
    packageDigest: digestValue(normalized),
    externalDependencyDigest: dependencies.externalDependencyDigest,
    validatorDigest: dependencies.validatorDigest,
    archiveValidationDigest: digestValue({ package: normalizedInventory(archiveInventory), ...dependencies }),
    fileCount: normalized.length,
    totalBytes: plan.totalBytes,
    ...(plan.publicData ? { publicDataManifest: plan.publicData.manifest } : {}),
  };
  assertRegisteredSnapshot({ sourceRoot, registeredMainSHA });
  return identity;
}

export function compareReleaseIdentity(candidate, live) {
  if (!validateReleaseIdentity(candidate)) throw new Error("candidate release identity is invalid");
  if (!validateReleaseIdentity(live, { requireGate: true }))
    return { needed: true, archiveNeeded: true, reason: "no valid successful live release receipt" };
  if (candidate.packageDigest === live.packageDigest && (candidate.fileCount !== live.fileCount || candidate.totalBytes !== live.totalBytes))
    return { needed: true, archiveNeeded: true, reason: "live release receipt has inconsistent package size or file count" };
  const archiveNeeded = ["archiveValidationDigest", "validatorDigest", "externalDependencyDigest"]
    .some(field => candidate[field] !== live[field]);
  const sameContent = candidate.packageDigest === live.packageDigest && candidate.externalDependencyDigest === live.externalDependencyDigest;
  // A validator-only revision does not change the student release. It is checked
  // by its PR CI; do not deploy unchanged bytes just to publish a new receipt.
  // Keeping archiveNeeded=true records that the old validator PASS is not reused.
  return { needed: !sameContent, archiveNeeded,
    reason: sameContent
      ? archiveNeeded
        ? `NO_OP: student package and external dependencies match live registered ${live.registeredMainSHA}; validation inputs changed, no validation result is reused and no new Pages receipt is issued`
        : `NO_OP: package, external dependencies and checker versions match live registered ${live.registeredMainSHA}`
      : `release inputs changed: ${digestFields.filter(field => candidate[field] !== live[field]).join(", ")}` };
}

async function stagedInventory(root) {
  if (fs.lstatSync(root).isSymbolicLink()) throw new Error("staged site is a symbolic link");
  const inventory = [];
  async function walk(directory) {
    for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
      const absolute = path.join(directory, entry.name);
      const relative = path.relative(root, absolute).split(path.sep).join("/");
      if (entry.isSymbolicLink()) throw new Error(`staged site contains a symbolic link: ${relative}`);
      if (entry.isDirectory()) await walk(absolute);
      else if (entry.isFile()) {
        if (relative !== RELEASE_RECEIPT) inventory.push({ path: relative, bytes: fs.statSync(absolute).size, sha256: await fileDigest(absolute) });
      } else throw new Error(`staged site contains a non-file: ${relative}`);
    }
  }
  await walk(root);
  return normalizedInventory(inventory);
}

export async function sealReleaseReceipt({ sourceRoot = process.cwd(), registeredMainSHA, identityFile, packageReport, gateEvidence,
  projectionRoot, proofPath, r2AuditPath }) {
  assertRegisteredSnapshot({ sourceRoot, registeredMainSHA });
  const report = JSON.parse(fs.readFileSync(packageReport, "utf8"));
  const identity = identityFile ? JSON.parse(fs.readFileSync(identityFile, "utf8")) : report.releaseIdentity;
  if (!validateReleaseIdentity(identity) || identity.registeredMainSHA !== registeredMainSHA)
    throw new Error("candidate identity does not belong to this exact registered SHA");
  const evidence = fs.readFileSync(gateEvidence, "utf8");
  const lastValue = key => [...evidence.matchAll(new RegExp(`^${key}=(.*)$`, "gm"))].at(-1)?.[1];
  if (lastValue("source_sha") !== registeredMainSHA || lastValue("release_gate") !== "RELEASE_GATE_PASS")
    throw new Error("current registered snapshot has no successful release gate evidence");
  const projection = resolvePagesRegistrationProjection({ sourceRoot, registeredMainSHA, projectionRoot, proofPath });
  const output = path.join(projection.root, "_site");
  if (report.schemaVersion !== "ARCHIVE_PAGES_SITE_PACKAGE_REPORT_V1" || path.resolve(report.outputDir) !== path.resolve(output) ||
      !Number.isSafeInteger(report.maxBytes) || report.maxBytes < 1 || report.maxBytes > 1_000_000_000)
    throw new Error("package report is not for this staged student site");
  const reportInventory = normalizedInventory(report.inventory);
  if (packageInventoryDigest(reportInventory) !== identity.packageDigest || report.fileCount !== identity.fileCount ||
      report.totalBytes !== identity.totalBytes || reportInventory.reduce((total, row) => total + row.bytes, 0) !== identity.totalBytes)
    throw new Error("built package does not match the registered identity");
  if (packageInventoryDigest(await stagedInventory(output)) !== identity.packageDigest)
    throw new Error("staged package bytes changed after the package report");
  const receipt = Object.fromEntries(["schemaVersion", "registeredMainSHA", ...digestFields, "fileCount", "totalBytes"]
    .map(key => [key, identity[key]]));
  if (identity.publicDataManifest) {
    if (identity.publicDataManifest !== report.publicData?.manifest ||
        lastValue("public_data_manifest") !== identity.publicDataManifest)
      throw new Error("archive public data is not verified for the staged manifest");
    receipt.publicDataManifest = identity.publicDataManifest;
  }
  receipt.releaseGate = "RELEASE_GATE_PASS";
  if (r2AuditPath) {
    try {
      const audit = JSON.parse(fs.readFileSync(r2AuditPath, "utf8"));
      if (audit.schemaVersion !== 1 || audit.sha !== registeredMainSHA || !validPendingR2Images(audit.pending) ||
          typeof audit.incomplete !== "boolean") throw new Error("R2 check is missing or belongs to another snapshot");
      if (audit.pending.length) receipt.r2Pending = audit.pending;
      if (audit.incomplete) receipt.r2AuditIncomplete = true;
    } catch (error) {
      receipt.r2AuditIncomplete = true;
      console.warn(`::warning title=R2 image audit incomplete::${error.message}`);
    }
  }
  const bytes = Buffer.from(`${JSON.stringify(receipt)}\n`);
  if (identity.totalBytes + bytes.length >= report.maxBytes) throw new Error("release receipt would exceed the existing package size limit");
  assertRegisteredSnapshot({ sourceRoot, registeredMainSHA });
  fs.writeFileSync(path.join(output, RELEASE_RECEIPT), bytes);
  return receipt;
}

function parseArgs(argv) {
  const names = { "--registered-main-sha": "registeredMainSHA", "--identity-file": "identityFile",
    "--package-report": "packageReport", "--gate-evidence": "gateEvidence", "--root": "sourceRoot", "--r2-audit": "r2AuditPath" };
  const opt = {};
  for (let i = 0; i < argv.length; i += 2) {
    const key = names[argv[i]];
    if (!key || !argv[i + 1]) throw new Error(`unknown or valueless argument: ${argv[i]}`);
    opt[key] = argv[i + 1];
  }
  for (const key of ["registeredMainSHA", "packageReport", "gateEvidence"])
    if (!opt[key]) throw new Error(`missing required option: ${key}`);
  return opt;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try {
    const result = await sealReleaseReceipt(parseArgs(process.argv.slice(2)));
    console.log(`release_receipt=${RELEASE_RECEIPT} registered_main_sha=${result.registeredMainSHA} package_digest=${result.packageDigest}`);
  } catch (error) { console.error(`::error title=Pages release identity::${error.message}`); process.exitCode = 1; }
}
