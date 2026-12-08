#!/usr/bin/env node
// Git-object proof for Pages and the lightweight registrar classifier. No package or worktree writes.
import path from 'node:path';
import crypto from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

export const RELEASE_SCHEMA = "ARCHIVE_PAGES_RELEASE_V1";
export const RELEASE_RECEIPT = "_archive-release.json";
const SHA = /^[a-f0-9]{40}$/;
const DIGEST = /^[a-f0-9]{64}$/;
export const digestFields = ["packageDigest", "externalDependencyDigest", "validatorDigest", "archiveValidationDigest"];
const sortPaths = (a, b) => a.path < b.path ? -1 : a.path > b.path ? 1 : 0;
const sha256 = value => crypto.createHash("sha256").update(value).digest("hex");
const digestValue = value => sha256(JSON.stringify(value));

function git(args, cwd) {
  return execFileSync("git", args, { cwd, encoding: "utf8", maxBuffer: 128 * 1024 * 1024, stdio: ["ignore", "pipe", "pipe"] });
}

export function gitTreeEntries({ sourceRoot = process.cwd(), head = "HEAD" } = {}) {
  return git(["ls-tree", "-r", "-z", head], sourceRoot).split("\0").filter(Boolean).map(row => {
    const match = /^(\d+) (\S+) ([a-f0-9]+)\t([\s\S]+)$/.exec(row);
    if (!match || match[2] !== "blob") throw new Error(`unsupported Git tree entry: ${row.slice(0, 100)}`);
    return { path: match[4], mode: match[1], blob: match[3] };
  }).sort(sortPaths);
}

function globRegex(glob) {
  if (!glob || glob.startsWith("/") || glob.split("/").some(part => part === "..") || /[\[\]{}!\\]/.test(glob))
    throw new Error(`unsupported Worker dependency path: ${glob}`);
  let pattern = "";
  for (let i = 0; i < glob.length; i += 1) {
    const char = glob[i];
    if (char === "*" && glob[i + 1] === "*") {
      i += 1;
      if (glob[i + 1] === "/") { pattern += "(?:.*/)?"; i += 1; }
      else pattern += ".*";
    } else if (char === "*") pattern += "[^/]*";
    else if (char === "?") pattern += "[^/]";
    else pattern += char.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }
  return new RegExp(`^${pattern}$`);
}

function workerDependencyMatchers(workerSource) {
  const lines = workerSource.split(/\r?\n/).map(line => line.trim()).filter(line => line && !line.startsWith("#"));
  if (!lines.length) throw new Error("Worker dependency paths are empty");
  return lines.map(globRegex);
}

export function externalDependencyDigest(entries, workerSource) {
  if (!entries.some(entry => entry.path === "tools/ci/apms-worker-bundle-paths.txt"))
    throw new Error("Worker dependency paths are not in the registered snapshot");
  const workerMatchers = workerDependencyMatchers(workerSource);
  const worker = entries.filter(entry => workerMatchers.some(regex => regex.test(entry.path)));
  if (!worker.length) throw new Error("Worker dependency paths match no registered files");
  const images = entries.filter(entry => entry.path.startsWith("archive/assets/images/"));
  return digestValue({ images, worker });
}

export function validPendingR2Images(files) {
  return Array.isArray(files) && new Set(files).size === files.length && files.every(file =>
    typeof file === "string" && file.length <= 1024 && file.startsWith("archive/assets/images/") &&
    !/[\\\x00-\x1f\x7f`<>]/.test(file) && file.split("/").every(part => part && part !== "." && part !== ".."));
}

export function validateReleaseIdentity(value, { requireGate = false } = {}) {
  return Boolean(value && value.schemaVersion === RELEASE_SCHEMA && SHA.test(String(value.registeredMainSHA || "")) &&
    digestFields.every(field => DIGEST.test(String(value[field] || ""))) &&
    Number.isSafeInteger(value.fileCount) && value.fileCount > 0 &&
    Number.isSafeInteger(value.totalBytes) && value.totalBytes >= 0 && value.totalBytes < 1_000_000_000 &&
    (value.publicDataManifest === undefined || DIGEST.test(value.publicDataManifest)) &&
    (value.r2Pending === undefined || validPendingR2Images(value.r2Pending)) &&
    (value.r2AuditIncomplete === undefined || value.r2AuditIncomplete === true) &&
    (!requireGate || value.releaseGate === "RELEASE_GATE_PASS"));
}

export function receiptUrl({ repo, configured = "" }) {
  if (configured) {
    const parsed = new URL(configured);
    if (!["https:", "http:"].includes(parsed.protocol) || parsed.username || parsed.password)
      throw new Error("release receipt URL must be an HTTP(S) URL without credentials");
    return parsed.href;
  }
  const [owner, name, extra] = String(repo || "").split("/");
  if (!owner || !name || extra || !/^[a-z0-9_.-]+$/i.test(owner) || !/^[a-z0-9_.-]+$/i.test(name))
    throw new Error("GITHUB_REPOSITORY is missing or invalid");
  const sitePath = name.toLowerCase() === `${owner.toLowerCase()}.github.io` ? "" : `${encodeURIComponent(name)}/`;
  return `https://${owner.toLowerCase()}.github.io/${sitePath}${RELEASE_RECEIPT}`;
}

export async function readLiveReceipt(url, { fetchImpl = fetch, timeoutMs = 20000 } = {}) {
  const response = await fetchImpl(url, { cache: "no-store", headers: { "Cache-Control": "no-cache" }, signal: AbortSignal.timeout(timeoutMs) });
  if (response.status !== 200) {
    const error = new Error(`live release receipt HTTP ${response.status}`);
    error.status = response.status;
    throw error;
  }
  const chunks = [];
  let bytes = 0;
  if (!response.body) throw new Error("live release receipt has no body");
  for await (const chunk of response.body) {
    bytes += chunk.length;
    if (bytes > 16 * 1024 * 1024) throw new Error("live release receipt is unexpectedly large");
    chunks.push(Buffer.from(chunk));
  }
  return JSON.parse(Buffer.concat(chunks).toString("utf8"));
}

export function releaseAncestry({ candidateSHA, liveSHA, sourceRoot = process.cwd() }) {
  if (candidateSHA === liveSHA) return "equal";
  for (const sha of [candidateSHA, liveSHA]) execFileSync("git", ["cat-file", "-e", `${sha}^{commit}`], { cwd: sourceRoot, stdio: ["ignore", "pipe", "pipe"] });
  const ancestor = (before, after) => {
    try { execFileSync("git", ["merge-base", "--is-ancestor", before, after], { cwd: sourceRoot, stdio: ["ignore", "pipe", "pipe"] }); return true; }
    catch (error) { if (error.status === 1) return false; throw error; }
  };
  if (ancestor(candidateSHA, liveSHA)) return "superseded";
  if (ancestor(liveSHA, candidateSHA)) return "forward";
  return "diverged";
}

// Keep unknown Archive/CI/checker changes conservative. Application pages outside these paths do
// not invalidate Archive validation. Package bytes themselves cover the browser runtime modules.
export function isArchiveValidatorPath(file) {
  return /^archive\/tools\//.test(file) ||
    /^tools\/(?:ci\/|lib\/|harness\/|4slot\/|archive(?:\/|-)|check-|build-archive)/.test(file) ||
    /^tests\/(?:archive|generated|problem-bank|meta-foundation|question|exam-|mixer|print-|render-|svg-|item-4slot|helpers\/|fixtures\/)/.test(file) ||
    /^(?:package(?:-lock)?\.json|\.github\/workflows\/(?:archive[^/]*|auto-register-approved-qid9|apms-worker-deploy|r2-archive-assets-copy)\.yml)$/.test(file);
}


// Registration checks these two cursors before calling the package proof.
const registrationStateFiles = new Set([
  '.archive-meta-register/auto/state.json',
  '.archive-meta-register/auto/writer-state.json',
]);

function changesOutsidePackage(changes, readFile) {
  const documentation = /^(?:docs\/(?:(?:agents|architecture|operations|reports)\/.+|[^/]+)|AGENTS|README)\.md$/;
  if (!changes.every(file => registrationStateFiles.has(file) || documentation.test(file))) return false;
  const manifest = JSON.parse(readFile('tools/archive-pages-release-manifest.json'));
  if (manifest.schemaVersion !== 'ARCHIVE_PAGES_SITE_MANIFEST_V1') return false;
  const explicit = new Set([...(manifest.files || []), ...(manifest.runtimeClosure?.extraFiles || [])]);
  for (const file of changes) {
    if (explicit.has(file) || (manifest.trees || []).some(tree => file.startsWith(tree.path + '/'))) return false;
  }
  const canonical = manifest.runtimeClosure?.canonicalInputs?.manifest;
  if (canonical) {
    const inventory = JSON.parse(readFile(canonical));
    if (!Array.isArray(inventory.files)) return false;
    for (const item of inventory.files) {
      if (typeof item.path !== 'string') return false;
      if (changes.includes(path.posix.normalize('archive/' + item.path))) return false;
    }
  }
  return true;
}

// Both snapshots already passed the writer's registration check in this run.
export function sameDispatchedInputs({ previous, candidate, sourceRoot = process.cwd() }) {
  if (!SHA.test(previous || "") || !SHA.test(candidate || "")) return false;
  if (previous === candidate) return true;
  try {
    if (releaseAncestry({ candidateSHA: candidate, liveSHA: previous, sourceRoot }) !== "forward") return false;
    const changes = git(["diff", "--name-only", "--no-renames", "-z", previous, candidate, "--"], sourceRoot)
      .split("\0").filter(Boolean);
    if (!changes.length) return true;
    const readFile = file => git(["show", candidate + ":" + file], sourceRoot);
    if (!changes.every(file => registrationStateFiles.has(file)) || !changesOutsidePackage(changes, readFile)) return false;
    const workerPaths = workerDependencyMatchers(readFile("tools/ci/apms-worker-bundle-paths.txt"));
    return !changes.some(file => workerPaths.some(pattern => pattern.test(file)));
  } catch {
    return false;
  }
}

// The receipt must have been obtained from the actual live site. A successful Actions
// deployment can identify a dispatch tip different from the package that was published.
export async function publishedInputsMatch({ registeredMainSHA, sourceRoot = process.cwd(),
  env = process.env, readLive = readLiveReceipt } = {}) {
  const full = reason => ({ unchanged: false, reason });
  try {
    if (!SHA.test(registeredMainSHA) || git(['rev-parse', 'HEAD'], sourceRoot).trim() !== registeredMainSHA)
      return full('candidate is not the exact checked-out commit');
    git(['merge-base', '--is-ancestor', registeredMainSHA, 'refs/remotes/origin/main'], sourceRoot);
    if (git(['diff', '--name-only', '--no-renames', '-z', 'HEAD', '--'], sourceRoot) ||
        git(['ls-files', '--others', '--directory', '--no-empty-directory', '-z'], sourceRoot))
      return full('working tree differs from the registered checkout');
    const live = await readLive(receiptUrl({ repo: env.GITHUB_REPOSITORY, configured: env.ARCHIVE_PAGES_RELEASE_RECEIPT_URL || '' }));
    if (!validateReleaseIdentity(live, { requireGate: true })) return full('no valid live release receipt');
    const relation = releaseAncestry({ candidateSHA: registeredMainSHA, liveSHA: live.registeredMainSHA, sourceRoot });
    // The full probe implements superseded and diverged handling. The classifier may skip only
    // a candidate that it can prove has the same published inputs; it cannot waive ancestry.
    if (relation !== 'equal' && relation !== 'forward') return full('live ancestry is ' + relation);
    const readFile = file => git(['show', registeredMainSHA + ':' + file], sourceRoot);
    const changes = git(['diff', '--name-only', '--no-renames', '-z', live.registeredMainSHA, registeredMainSHA, '--'], sourceRoot)
      .split('\0').filter(Boolean);
    if (changes.length && !changesOutsidePackage(changes, readFile))
      return full('registered package, projection, validation or other possible inputs differ');
    const entries = gitTreeEntries({ sourceRoot, head: registeredMainSHA });
    if (externalDependencyDigest(entries, readFile('tools/ci/apms-worker-bundle-paths.txt')) !== live.externalDependencyDigest)
      return full('external image or Worker versions do not match the live receipt');
    if (digestValue(entries.filter(entry => isArchiveValidatorPath(entry.path))) !== live.validatorDigest)
      return full('validator versions do not match the live receipt');
    return { unchanged: true, liveSHA: live.registeredMainSHA,
      r2Pending: Boolean(live.r2Pending?.length || live.r2AuditIncomplete),
      reason: 'NO_OP: registered package inputs, R2 images, Worker and validator versions match live ' + live.registeredMainSHA };
  } catch (error) {
    return full('proof unavailable: ' + String(error.message || error).split('\n')[0].slice(0, 150));
  }
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  if (process.argv[2] === "--same-dispatched") {
    process.exitCode = sameDispatchedInputs({ previous: process.argv[3], candidate: process.argv[4] }) ? 0 : 1;
  } else {
    const result = await publishedInputsMatch({ registeredMainSHA: process.argv[2] });
    process.stdout.write(JSON.stringify(result) + '\n');
  }
}
