#!/usr/bin/env node
// Compare canonical student image bytes with the exact registered Git snapshot.
// Pages reports findings per asset and publishes independently. Its receipt carries forward
// unresolved paths so publishing a newer snapshot cannot hide an older missing image.
//
//   GITHUB_REPOSITORY=o/r node tools/ci/archive-pages-image-r2-gate.mjs \
//     [--image-prefix archive/assets/images] [--r2-base https://img.wangjiedu.com] [--fallback-base <sha>] \
//     [--timeout-minutes 14] [--interval-seconds 30] [--concurrency 16] [--all | --pending-only] [--evidence-file <path>] [--summary-file <md>]
//
// No invented version query or alternate URL is used. A stale cache entry stays pending until the
// canonical student URL actually serves the registered bytes.
import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { execFileSync } from "node:child_process";
import { readLiveReceipt, receiptUrl, validateReleaseIdentity } from "./archive-pages-live-inputs.mjs";

export const DEFAULT_IMAGE_PREFIX = "archive/assets/images";
export const DEFAULT_R2_BASE = "https://img.wangjiedu.com";
export const R2_KEY_PREFIX = "exams/images/";
const ZERO_SHA = /^0{40}$/;

// "archive/assets/images/<folder>/<file>" -> "https://img.wangjiedu.com/exams/images/<encoded folder>/<encoded file>"
// (the same mapping as resolveExamImageUrl in archive/archive-asset-base.js and the R2 copy's rclone destination).
export function r2UrlFor(file, { prefix = DEFAULT_IMAGE_PREFIX, r2Base = DEFAULT_R2_BASE } = {}) {
  const head = `${prefix.replace(/\/+$/, "")}/`;
  const normalized = String(file).replace(/\\/g, "/");
  if (!normalized.startsWith(head)) throw new Error(`not under ${head}: ${file}`);
  const key = normalized.slice(head.length);
  const parts = key.split("/");
  if (!key || parts.some(part => !part || part === "." || part === "..")) throw new Error(`unsafe image path: ${file}`);
  return `${r2Base.replace(/\/+$/, "")}/${R2_KEY_PREFIX}${parts.map(encodeURIComponent).join("/")}`;
}

function git(args, cwd) {
  return execFileSync("git", args, { cwd, encoding: "utf8", maxBuffer: 256 * 1024 * 1024, stdio: ["ignore", "pipe", "pipe"] });
}
const splitZ = out => out.split("\0").filter(Boolean);

// Images touched in base..head (ACMR). { ok:false } when the range cannot be read (unknown or unreachable base).
export function gitChangedImages({ base, head = "HEAD", prefix = DEFAULT_IMAGE_PREFIX, cwd = process.cwd() }) {
  try {
    git(["cat-file", "-e", `${base}^{commit}`], cwd);
    const out = git(["diff", "--name-only", "-z", "--diff-filter=ACMR", `${base}`, head, "--", prefix], cwd);
    return { ok: true, files: splitZ(out).sort() };
  } catch (error) {
    return { ok: false, files: [], error: String(error.stderr || error.message || error).trim().slice(0, 200) };
  }
}

// Every image file of `head` (used when the release range is unknown).
export function gitAllImages({ head = "HEAD", prefix = DEFAULT_IMAGE_PREFIX, cwd = process.cwd() }) {
  try {
    return { ok: true, files: splitZ(git(["ls-tree", "-r", "-z", "--name-only", head, "--", prefix], cwd)).sort() };
  } catch (error) {
    return { ok: false, files: [], error: String(error.stderr || error.message || error).trim().slice(0, 200) };
  }
}

// Selects changed and previously unverified images for the R2 check.
//   bases: candidate base SHAs in priority order (latest deployed SHA, push `before`); null/empty/zero entries are ignored.
//   changedSince(base) -> { ok, files };  all() -> { ok, files }
export function planImageCheck({ bases = [], changedSince, all, forceAll = false, pending = [], pendingOnly = false }) {
  if (pendingOnly && !forceAll && !pending.length)
    return { files: [], uncertain: false, reason: "no pending exam images in the live receipt" };
  if (forceAll) {
    const whole = all();
    return whole.ok
      ? { files: whole.files, uncertain: false, reason: `--all: verifying every image in HEAD (${whole.files.length})` }
      : { files: [], failed: true, uncertain: true, reason: `image list unreadable (${whole.error || "unknown"}); refusing to assume R2 is complete` };
  }
  if (pending.length) {
    const whole = all();
    if (!whole.ok) return { files: [], failed: true, uncertain: true, reason: `image list unreadable (${whole.error || "unknown"})` };
    const currentFiles = new Set(whole.files);
    pending = pending.filter(file => currentFiles.has(file));
    if (pendingOnly) return { files: pending, uncertain: false, reason: `live receipt has ${pending.length} pending exam image(s)` };
  }
  for (const base of bases) {
    if (!base || ZERO_SHA.test(base)) continue;
    const result = changedSince(base);
    if (result.ok) {
      return {
        files: [...new Set([...result.files, ...pending])], uncertain: false, base,
        reason: `release range ${base.slice(0, 12)}..HEAD has ${result.files.length} changed and ${pending.length} previously unverified exam image(s)`
      };
    }
  }
  const whole = all();
  if (!whole.ok) return { files: [], failed: true, uncertain: true, reason: `release range unknown and the image list is unreadable (${whole.error || "unknown"}); refusing to assume R2 is complete` };
  return { files: whole.files, uncertain: true, reason: `release range unknown (no usable deployed SHA); verifying every exam image in HEAD (${whole.files.length})` };
}

export function gitImageIdentity({ file, head = "HEAD", cwd = process.cwd() }) {
  if (typeof file !== "string" || file.startsWith("/") || file.includes("\\") || file.split("/").some(part => !part || part === "." || part === ".."))
    throw new Error(`unsafe image path: ${file}`);
  const bytes = execFileSync("git", ["cat-file", "blob", `${head}:${file}`], {
    cwd, maxBuffer: 256 * 1024 * 1024, stdio: ["ignore", "pipe", "pipe"]
  });
  return { expectedSha256: crypto.createHash("sha256").update(bytes).digest("hex"), expectedBytes: bytes.length };
}

// HTTP success alone cannot distinguish an old image from a same-path replacement.
export async function contentCheck(url, { expectedSha256, expectedBytes, fetchImpl = fetch, timeoutMs = 20000 } = {}) {
  if (!/^[a-f0-9]{64}$/.test(String(expectedSha256 || "")) || !Number.isSafeInteger(expectedBytes) || expectedBytes < 0)
    return { present: false, detail: "expected registered image digest is missing or invalid" };
  try {
    const response = await fetchImpl(url, { method: "GET", redirect: "manual", cache: "no-store",
      headers: { "Cache-Control": "no-cache" }, signal: AbortSignal.timeout(Math.max(1, Math.ceil(timeoutMs))) });
    if (response.status !== 200) return { present: false, detail: `HTTP ${response.status}` };
    const hash = crypto.createHash("sha256");
    let bytes = 0;
    if (!response.body) return { present: false, detail: "image response has no body" };
    for await (const chunk of response.body) {
      bytes += chunk.length;
      if (bytes > expectedBytes) return { present: false, detail: `byte length mismatch: more than ${expectedBytes}` };
      hash.update(chunk);
    }
    if (bytes !== expectedBytes) return { present: false, detail: `byte length mismatch: expected ${expectedBytes}, received ${bytes}` };
    const actual = hash.digest("hex");
    return actual === expectedSha256 ? { present: true, sha256: actual }
      : { present: false, detail: `SHA-256 mismatch: expected ${expectedSha256}, received ${actual}` };
  } catch (error) {
    return { present: false, detail: `request failed: ${String(error?.cause?.code || error?.message || error).slice(0, 80)}` };
  }
}

async function mapPool(items, concurrency, worker) {
  const results = new Array(items.length);
  let next = 0;
  const lanes = Array.from({ length: Math.max(1, Math.min(concurrency, items.length)) }, async () => {
    for (;;) {
      const index = next++;
      if (index >= items.length) return;
      results[index] = await worker(items[index], index);
    }
  });
  await Promise.all(lanes);
  return results;
}

// Bounded wait: checks `files` (repo paths) until all are present on R2 or the deadline passes.
// check(url, file, remainingMs) -> { present, detail }. Returns pass only for exact registered bytes.
export async function waitForImages({ files, urlFor, check, sleep, now, timeoutMs, intervalMs, concurrency = 16, log = () => {} }) {
  const deadline = now() + timeoutMs;
  let pending = files.map(file => ({ file, url: urlFor(file), detail: "not checked" }));
  let rounds = 0;
  for (;;) {
    rounds += 1;
    const results = await mapPool(pending, concurrency, async item => ({ item, result: now() >= deadline
      ? { present: false, detail: item.detail }
      : await check(item.url, item.file, deadline - now()) }));
    pending = results.filter(r => !r.result.present).map(r => ({ ...r.item, detail: r.result.detail || "missing" }));
    log(`round ${rounds}: ${files.length - pending.length}/${files.length} present on R2${pending.length ? `, ${pending.length} missing (e.g. ${pending[0].file}: ${pending[0].detail})` : ""}`);
    if (!pending.length) return { verdict: "pass", checked: files.length, missing: [], rounds };
    if (now() + intervalMs > deadline) return { verdict: "timeout", checked: files.length, missing: pending, rounds };
    await sleep(intervalMs);
  }
}

function parseArgs(argv) {
  const opt = {
    imagePrefix: DEFAULT_IMAGE_PREFIX, r2Base: DEFAULT_R2_BASE, fallbackBase: "", timeoutMinutes: 14, intervalSeconds: 30,
    concurrency: 16, all: false, pendingOnly: false, receiptURL: "", evidenceFile: "", summaryFile: ""
  };
  const names = {
    "--image-prefix": "imagePrefix", "--r2-base": "r2Base", "--fallback-base": "fallbackBase", "--timeout-minutes": "timeoutMinutes",
    "--interval-seconds": "intervalSeconds", "--concurrency": "concurrency", "--receipt-url": "receiptURL",
    "--evidence-file": "evidenceFile", "--summary-file": "summaryFile"
  };
  for (let i = 0; i < argv.length; i += 1) {
    if (argv[i] === "--all") { opt.all = true; continue; }
    if (argv[i] === "--pending-only") { opt.pendingOnly = true; continue; }
    const key = names[argv[i]];
    if (!key || argv[i + 1] === undefined) throw new Error(`unknown or valueless argument: ${argv[i]}`);
    opt[key] = ["timeoutMinutes", "intervalSeconds", "concurrency"].includes(key) ? Number(argv[i + 1]) : argv[i + 1];
    i += 1;
  }
  if (!(opt.timeoutMinutes > 0) || !(opt.intervalSeconds > 0) || !(opt.concurrency >= 1)) throw new Error("timeout, interval and concurrency must be positive numbers");
  return opt;
}

async function main() {
  const opt = parseArgs(process.argv.slice(2));
  const repo = process.env.GITHUB_REPOSITORY || "";
  const cwd = process.cwd();

  let live;
  if (!opt.all && (repo || opt.receiptURL)) {
    try {
      const url = receiptUrl({ repo, configured: opt.receiptURL || process.env.ARCHIVE_PAGES_RELEASE_RECEIPT_URL });
      const receipt = await readLiveReceipt(url, { timeoutMs: 5000 });
      if (!validateReleaseIdentity(receipt, { requireGate: true })) throw new Error("no verified student release receipt");
      live = receipt;
    } catch (error) {
      console.warn(`R2_LIVE_RECEIPT_UNAVAILABLE: ${error.message}`);
    }
  }
  const plan = planImageCheck({
    // A push's `before` can itself be undeployed. When a repository release has no confirmed live
    // base, check all images rather than silently omit images from an earlier failed release.
    // The explicit fallback remains useful for isolated/manual fixtures without repository context.
    bases: [live?.registeredMainSHA, ...(!repo && !opt.receiptURL ? [opt.fallbackBase] : [])],
    forceAll: opt.all || live?.r2AuditIncomplete === true,
    pending: live?.r2Pending, pendingOnly: opt.pendingOnly,
    changedSince: base => gitChangedImages({ base, prefix: opt.imagePrefix, cwd }),
    all: () => gitAllImages({ prefix: opt.imagePrefix, cwd })
  });
  console.log(`image_order plan: images=${plan.files.length} uncertain=${Boolean(plan.uncertain)} (${plan.reason})`);

  const urlFor = file => r2UrlFor(file, { prefix: opt.imagePrefix, r2Base: opt.r2Base });
  let verdict = "IMAGE_ORDER_NOT_NEEDED", detail = plan.reason, failed = false;
  const expected = new Map();
  let missing = [];
  if (plan.failed) { verdict = "IMAGE_ORDER_FAIL"; failed = true; }
  else if (plan.files.length) {
    const result = await waitForImages({
      files: plan.files, urlFor,
      check: (url, file, remainingMs) => {
        if (!expected.has(file)) expected.set(file, gitImageIdentity({ file, cwd }));
        return contentCheck(url, { ...expected.get(file), timeoutMs: Math.min(20000, remainingMs) });
      },
      sleep: ms => new Promise(r => setTimeout(r, ms)), now: Date.now,
      timeoutMs: opt.timeoutMinutes * 60000, intervalMs: opt.intervalSeconds * 1000, concurrency: opt.concurrency,
      log: m => console.log(`image_order ${m}`)
    });
    failed = result.verdict !== "pass";
    missing = result.missing;
    verdict = failed ? "IMAGE_ORDER_FAIL" : "IMAGE_ORDER_PASS";
    detail = failed
      ? `${plan.reason}. ${result.missing.length} of ${result.checked} still missing on ${opt.r2Base} after ${opt.timeoutMinutes} min: ${result.missing.slice(0, 5).map(m => `${m.file} (${m.detail})`).join("; ")}${result.missing.length > 5 ? "; ..." : ""}`
      : `${plan.reason}. All ${result.checked} canonical URLs serve the exact registered SHA-256 bytes on ${opt.r2Base}`;
  }
  const pending = new Set(missing.map(item => item.file));
  const verified = [...expected].filter(([file]) => !pending.has(file));
  if (process.env.ARCHIVE_VERIFIED_R2_SVGS || process.env.ARCHIVE_R2_IMAGE_REPORT) {
    const sha = git(["rev-parse", "HEAD"], cwd).trim();
    if (process.env.ARCHIVE_VERIFIED_R2_SVGS) writeReport(process.env.ARCHIVE_VERIFIED_R2_SVGS, {
      schemaVersion: 1, sha, files: verified.filter(([file]) => file.toLowerCase().endsWith(".svg")),
      pending: [...pending].sort(), incomplete: Boolean(plan.failed),
    });
    const failures = missing.filter(({ detail: reason }) =>
      /^(?:HTTP (?:403|404|410)$|byte length mismatch:|SHA-256 mismatch:|image response has no body$)/.test(reason));
    if (process.env.ARCHIVE_R2_IMAGE_REPORT && (verified.length || failures.length)) {
      const check = (asset, status, location) => ({ asset, status, location, code: "R2_IMAGE_NOT_CURRENT" });
      writeReport(process.env.ARCHIVE_R2_IMAGE_REPORT, { schemaVersion: 1, sha, checks: [
        ...verified.map(([file]) => check(file, "pass", "R2 canonical URL")),
        ...failures.map(({ file, detail: reason }) => check(file, "fail", reason)),
      ] });
    }
  }
  console.log(`${verdict}: ${detail}`);
  if (failed) console.warn(`::warning title=R2 image checks remain open::${detail}`);
  if (opt.evidenceFile) fs.appendFileSync(opt.evidenceFile, `image_order=${verdict}\n# ${detail}\n`);
  if (opt.summaryFile) fs.appendFileSync(opt.summaryFile, `### R2 exam image check: ${verdict}\n\n${detail}\n\n`);
  process.exit(failed ? 1 : 0);
}

function writeReport(output, report) {
  fs.mkdirSync(path.dirname(output), { recursive: true });
  fs.writeFileSync(output + ".tmp", JSON.stringify(report));
  fs.renameSync(output + ".tmp", output);
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main().catch(error => {
    console.warn(`::warning title=R2 image audit incomplete::${String(error?.message || error).slice(0, 200)}`);
    process.exit(1);
  });
}
