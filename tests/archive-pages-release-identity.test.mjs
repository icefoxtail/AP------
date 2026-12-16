import { publishedInputsMatch, sameDispatchedInputs } from '../tools/ci/archive-pages-live-inputs.mjs';
import { seedSourceQualityHoldFixture } from './helpers/source-quality-hold-fixture.mjs';
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import crypto from "node:crypto";
import { createServer } from "node:http";
import { execFileSync, spawn } from "node:child_process";
import { fileURLToPath } from "node:url";
import { buildPagesSite, planPagesSite } from "../tools/build-archive-pages-site.mjs";
import { META_FILE, SHARD_DIR, questionMetadataText, splitMetadataFile } from "../archive/tools/meta-foundation/question-metadata-format.mjs";
import { computeReleaseIdentity, compareReleaseIdentity, sealReleaseReceipt, validateReleaseIdentity,
  isArchiveValidatorPath, RELEASE_RECEIPT } from "../tools/ci/archive-pages-release-identity.mjs";
import { decideDeployNeeded, latestSuccessfulDeploymentSha, probe, receiptUrl, readLiveReceipt } from "../tools/ci/archive-pages-deploy-needed.mjs";
import { REGISTRATION_LEAF_INDEX, preparePagesRegistrationProjection, prepareStudentWorkflowWorktree,
  resolvePagesRegistrationProjection } from "../tools/ci/archive-pages-registration-projection.mjs";

function fixture(t) {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "pages-identity-"));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  const git = (...args) => execFileSync("git", ["-c", "user.name=t", "-c", "user.email=t@example.test", "-c", "commit.gpgsign=false", ...args], { cwd: root, encoding: "utf8" }).trim();
  const put = (file, content) => { const target = path.join(root, file); fs.mkdirSync(path.dirname(target), { recursive: true }); fs.writeFileSync(target, content); };
  const commit = () => { git("add", "-A"); git("commit", "-qm", "fixture"); return git("rev-parse", "HEAD"); };
  git("init", "-q", "-b", "main");
  put(".gitignore", "_site/\nevidence/\n");
  put("index.html", "<title>Student site</title>");
  put("archive/runtime.js", "window.runtime = 1;\n");
  put("archive/data/meta.json", '{ "uids": ["uid-a"], "title": "original" }\n');
  put("archive/exams/a.js", 'window.exam = {uid:"uid-a",asset:"assets/solutions/a.svg"};\n');
  put("archive/assets/solutions/a.svg", '<svg xmlns="http://www.w3.org/2000/svg"/>\n');
  put("archive/assets/images/a.png", "image-before");
  put("archive/generated/approved-source.js", 'window.approved = "uid-a";\n');
  put("shared/runtime.js", "window.shared = 1;\n");
  put("apmath/index.html", "<title>AP Math</title>");
  put("apmath/worker-backup/index.js", "export const worker = 1;\n");
  put("tools/ci/apms-worker-bundle-paths.txt", "apmath/worker-backup/**\n");
  put("archive/tools/check.cjs", "module.exports = 1;\n");
  put(".github/workflows/archive-pages-release.yml", "name: release\n");
  const manifest = { schemaVersion: "ARCHIVE_PAGES_SITE_MANIFEST_V1", maxBytes: 1_000_000,
    files: ["index.html", "archive/runtime.js", "archive/data/meta.json", "shared/runtime.js", "apmath/index.html"],
    trees: [{ path: "archive/exams" }, { path: "archive/assets/solutions" }], minifyJson: ["archive/data/meta.json"] };
  put("tools/archive-pages-release-manifest.json", JSON.stringify(manifest));
  seedSourceQualityHoldFixture(root);
  const sha = commit();
  const identity = () => computeReleaseIdentity({ sourceRoot: root, registeredMainSHA: git("rev-parse", "HEAD") });
  const live = value => ({ ...value, releaseGate: "RELEASE_GATE_PASS" });
  return { root, git, put, commit, sha, identity, live, manifest };
}

test("content identity reuses a successful release after an unrelated main commit and on every event", async t => {
  const f = fixture(t), initial = await f.identity();
  f.put("docs/unrelated.md", "documentation only\n"); f.commit();
  const next = await f.identity();
  assert.notEqual(next.registeredMainSHA, initial.registeredMainSHA);
  assert.equal(next.packageDigest, initial.packageDigest);
  assert.deepEqual(compareReleaseIdentity(next, f.live(initial)), { needed: false, archiveNeeded: false,
    reason: `NO_OP: package, external dependencies and checker versions match live registered ${initial.registeredMainSHA}` });
  for (const event of ["push", "schedule", "workflow_run", "workflow_dispatch"]) {
    const result = await probe({ env: { GITHUB_EVENT_NAME: event, GITHUB_REPOSITORY: "owner/repo" },
      sourceRoot: f.root, computeIdentity: async () => next, readLive: async () => f.live(initial) });
    assert.equal(result.needed, false, event);
    assert.equal(result.archiveNeeded, false, event);
  }
});

test("package identity hashes transformed JSON bytes; meaningful metadata changes are published", async t => {
  const f = fixture(t), before = await f.identity();
  f.put("archive/data/meta.json", JSON.stringify({ uids: ["uid-a"], title: "original" }, null, 4)); f.commit();
  const whitespace = await f.identity();
  assert.equal(whitespace.packageDigest, before.packageDigest, "builder minification produces the same student bytes");
  assert.equal(compareReleaseIdentity(whitespace, f.live(before)).needed, false);
  f.put("archive/data/meta.json", JSON.stringify({ uids: ["uid-a"], title: "new searchable title" })); f.commit();
  const changed = await f.identity();
  assert.notEqual(changed.packageDigest, before.packageDigest);
  assert.equal(compareReleaseIdentity(changed, f.live(before)).archiveNeeded, true);
});

test("new exam and solution SVG bytes change the package, and missing required files fail closed", async t => {
  const f = fixture(t), before = await f.identity();
  f.put("archive/exams/b.js", 'window.examB = {uid:"uid-b"};\n');
  f.put("archive/assets/solutions/b.svg", '<svg xmlns="http://www.w3.org/2000/svg"><path d="M0 0"/></svg>\n'); f.commit();
  assert.equal(compareReleaseIdentity(await f.identity(), f.live(before)).needed, true);
  const added = await f.identity();
  f.put("archive/assets/solutions/b.svg", '<svg xmlns="http://www.w3.org/2000/svg"><path d="M1 1"/></svg>\n'); f.commit();
  assert.notEqual((await f.identity()).archiveValidationDigest, added.archiveValidationDigest);
  fs.unlinkSync(path.join(f.root, "archive/runtime.js")); f.commit();
  await assert.rejects(f.identity(), /included file does not exist/);
});

test("student SVG projection is bound to registered source and image bytes", async t => {
  const f = fixture(t);
  f.manifest.studentSvgRefresh = true;
  f.put("tools/archive-pages-release-manifest.json", JSON.stringify(f.manifest));
  f.put("archive/exams/a.js", 'window.questionBank = [{id: 1, content: "Question", answer: "1", solutionImage: "assets/images/current.svg"}];');
  f.commit();
  f.put("archive/assets/images/current.svg", '<svg xmlns="http://www.w3.org/2000/svg"/>');
  await assert.rejects(f.identity(), /student SVG projection has an input outside the registered snapshot/);
  f.commit();
  const initial = await f.identity();
  const report = await buildPagesSite({ sourceRoot: f.root, manifest: f.manifest });
  assert.ok(report.inventory.some(entry => entry.path === 'archive/data/student-svg-refresh-v1/other.json' &&
    entry.transform === 'student-svg-refresh'));
  assert.equal(report.minifiedFileCount, 1);
  f.put("archive/assets/images/current.svg", '<svg xmlns="http://www.w3.org/2000/svg"><title>Revised</title></svg>');
  f.commit();
  assert.notEqual((await f.identity()).packageDigest, initial.packageDigest);
});

test("student similar-link map is derived from registered catalog bytes, shipped, and changes the package identity", async t => {
  const f = fixture(t);
  f.manifest.similarLinks = true;
  f.put("tools/archive-pages-release-manifest.json", JSON.stringify(f.manifest));
  const exam = (file, extra) => ({ file, school: "S", grade: "G1", year: 2025, semester: "2", examType: "mid", subject: "math", qCount: 5, identityTitle: path.basename(file, ".js"), ...extra });
  f.put("archive/archive2-similar.js", fs.readFileSync(fileURLToPath(new URL("../archive/archive2-similar.js", import.meta.url)), "utf8"));
  f.put("archive/data/textbook-source-manifest-v1.json", JSON.stringify({ folders: {} }));
  const catalog = withSet => JSON.stringify({ exams: [exam("original/a/x.js", { contentType: "기출" }),
    ...(withSet ? [exam("similar/a/x_유사.js", { contentType: "유사" })] : [])] });
  f.put("archive/data/archive2-catalog.json", catalog(false));
  f.put("archive/exams/original/a/x.js", "x"); f.put("archive/exams/similar/a/x_유사.js", "y");
  f.commit();
  const before = await f.identity();
  f.put("archive/data/archive2-catalog.json", catalog(true)); f.commit();
  const after = await f.identity();
  assert.notEqual(after.packageDigest, before.packageDigest, "a newly linked similar set must be published");
  const report = await buildPagesSite({ sourceRoot: f.root, manifest: f.manifest });
  const built = report.inventory.find(entry => entry.path === "archive/data/similar-links-v1.json");
  assert.equal(built.transform, "similar-links");
  const written = JSON.parse(fs.readFileSync(path.join(f.root, "_site/archive/data/similar-links-v1.json"), "utf8"));
  assert.deepEqual(written.map, { "original/a/x.js": [["similar/a/x_유사.js", 5]] });
  assert.equal(fs.existsSync(path.join(f.root, "archive/data/similar-links-v1.json")), false, "the generated map is never written into the source tree");
});

test("Pages binds the separate textbook map to registered source UIDs and all three rounds", async t => {
  const f = fixture(t);
  f.manifest.similarLinks = true;
  f.put("tools/archive-pages-release-manifest.json", JSON.stringify(f.manifest));
  f.put("archive/archive2-similar.js", fs.readFileSync(new URL("../archive/archive2-similar.js", import.meta.url)));
  f.put("archive/data/textbook-source-manifest-v1.json", JSON.stringify({ folders: { book: {} } }));
  const source = "textbooks/book/source.js";
  const uid = "qid_v1_" + crypto.createHash("sha256").update(source + "#1").digest("hex");
  const exams = [{ file: source, contentType: "교과서", qCount: 1 }];
  f.put("archive/exams/" + source, "window.questionBank = [{id:1}];");
  for (const round of ["", "2", "3"]) {
    const file = "similar/high/h1/교과서/동아_공통수학1_단원_연습_고1_유사" + round + ".js";
    const question = { id: 1, sourceQid: 1, sourceQuestionUid: uid, sourceTextbookFile: source };
    f.put("archive/exams/" + file, "window.questionBank = " + JSON.stringify([question]));
    exams.push({ file, contentType: "교과서 유사", qCount: 1 });
  }
  f.put("archive/data/archive2-catalog.json", JSON.stringify({ exams: exams.slice(0, -1) }));
  f.commit();
  const incomplete = await f.identity();
  f.put("archive/data/archive2-catalog.json", JSON.stringify({ exams }));
  f.commit();
  const complete = await f.identity();
  assert.notEqual(complete.packageDigest, incomplete.packageDigest);
  const report = await buildPagesSite({ sourceRoot: f.root, manifest: f.manifest });
  const table = "archive/data/textbook-similar-links-v1.json";
  assert.equal(report.inventory.find(entry => entry.path === table)?.transform, "similar-links");
  const book = JSON.parse(fs.readFileSync(path.join(f.root, "_site", table), "utf8")).textbookMap[source];
  assert.deepEqual(book.files, exams.slice(1).map(row => [row.file]));
  assert.equal(Buffer.from(book.uids, "base64").toString("hex"), uid.slice(7));
  assert.equal(fs.existsSync(path.join(f.root, table)), false);
  const preparedPlan = planPagesSite({ sourceRoot: f.root, manifest: f.manifest });
  const generated = preparedPlan.entries.find(entry => entry.path === table);
  assert.ok(generated.similarLinkInputs.includes("archive/exams/" + source));
  for (const row of exams.slice(1)) assert.ok(generated.similarLinkInputs.includes("archive/exams/" + row.file));
  generated.similarLinkInputs = [...generated.similarLinkInputs, "archive/exams/unregistered.js"];
  await assert.rejects(computeReleaseIdentity({
    sourceRoot: f.root, registeredMainSHA: f.git("rev-parse", "HEAD"), preparedPlan,
  }), /similar-link projection has an input outside/);
});

test("teacher home exam list is derived from the registered catalog's exam rows, shipped, and changes the package identity", async t => {
  const f = fixture(t);
  f.manifest.examList = true;
  f.put("tools/archive-pages-release-manifest.json", JSON.stringify(f.manifest));
  const exam = (file, extra) => ({ file, school: "S", grade: "G1", year: 2025, semester: "2", examType: "mid", subject: "math", qCount: 5, ...extra });
  const digest = "a".repeat(64);
  const catalog = qCount => JSON.stringify({ identityDigest: digest, exams: [exam("original/a/x.js", { contentType: "기출", qCount }), exam("original/a/y.js", { contentType: "기출" })], records: [] });
  f.put("archive/data/archive2-catalog.json", catalog(5));
  f.commit();
  const before = await f.identity();
  f.put("archive/data/archive2-catalog.json", catalog(6)); f.commit();
  const after = await f.identity();
  assert.notEqual(after.packageDigest, before.packageDigest, "a changed exam row must be published");
  const report = await buildPagesSite({ sourceRoot: f.root, manifest: f.manifest });
  const built = report.inventory.find(entry => entry.path === "archive/data/exam-list-v1.json");
  assert.equal(built.transform, "exam-list");
  const written = JSON.parse(fs.readFileSync(path.join(f.root, "_site/archive/data/exam-list-v1.json"), "utf8"));
  assert.equal(written.schemaVersion, "archive2-exam-list-v1");
  assert.equal(written.catalogIdentityDigest, digest);
  assert.deepEqual(written.exams, JSON.parse(catalog(6)).exams, "the rows are the catalog's rows, in order");
  assert.equal(fs.existsSync(path.join(f.root, "archive/data/exam-list-v1.json")), false, "the generated list is never written into the source tree");
  // Without the flag nothing is shipped (a checkout that opts out keeps working on the catalog alone).
  f.manifest.examList = false;
  const without = await buildPagesSite({ sourceRoot: f.root, manifest: f.manifest });
  assert.equal(without.inventory.some(entry => entry.path === "archive/data/exam-list-v1.json"), false);
});

test("same-path R2 image replacement and Worker changes invalidate external dependency proof", async t => {
  const f = fixture(t), before = await f.identity();
  f.put("archive/assets/images/a.png", "image-after!"); f.commit();
  const image = await f.identity();
  assert.equal(image.packageDigest, before.packageDigest, "R2 image is excluded from Pages");
  assert.notEqual(image.externalDependencyDigest, before.externalDependencyDigest);
  assert.equal(compareReleaseIdentity(image, f.live(before)).needed, true);
  f.put("apmath/worker-backup/index.js", "export const worker = 2;\n"); f.commit();
  const worker = await f.identity();
  assert.equal(worker.packageDigest, image.packageDigest);
  assert.notEqual(worker.externalDependencyDigest, image.externalDependencyDigest);
});

test("non-Archive frontend changes reuse Archive proof; checker, output and unshipped source changes cannot", async t => {
  const f = fixture(t), before = await f.identity();
  f.put("apmath/index.html", "<title>Changed AP Math frontend</title>"); f.commit();
  const frontend = await f.identity();
  assert.deepEqual({ ...compareReleaseIdentity(frontend, f.live(before)), reason: "" }, { needed: true, archiveNeeded: false, reason: "" });
  f.put("archive/tools/check.cjs", "module.exports = 2;\n"); f.commit();
  const checker = await f.identity();
  assert.equal(checker.packageDigest, frontend.packageDigest);
  assert.equal(compareReleaseIdentity(checker, f.live(frontend)).archiveNeeded, true);
  f.put("archive/generated/approved-source.js", 'window.approved = "uid-b";\n'); f.commit();
  const source = await f.identity();
  assert.equal(source.packageDigest, checker.packageDigest);
  assert.equal(compareReleaseIdentity(source, f.live(checker)).archiveNeeded, true, "unshipped source/parity input still matters");
  f.put("archive/runtime.js", "window.runtime = 2;\n"); f.commit();
  assert.equal(compareReleaseIdentity(await f.identity(), f.live(source)).archiveNeeded, true);
  for (const file of ["tools/check-qid9-main-source-browser.cjs", "tools/lib/future-helper.mjs", "tools/ci/future-checker.mjs", "tests/archive-new.test.mjs"])
    assert.equal(isArchiveValidatorPath(file), true, file);
  assert.equal(isArchiveValidatorPath("docs/unrelated.md"), false);
});

test("same student content avoids redeploying for changed validators or unshipped inputs without reusing their PASS", async t => {
  const f = fixture(t), published = f.live(await f.identity());
  const originalReceipt = JSON.stringify(published);
  f.put("archive/tools/check.cjs", "module.exports = 2;\n"); f.commit();
  const checker = await f.identity();
  const compare = compareReleaseIdentity(checker, published);
  assert.equal(compare.needed, false);
  assert.equal(compare.archiveNeeded, true, "the old validator verdict is explicitly not reusable");
  assert.match(compare.reason, /no validation result is reused.*no new Pages receipt/);
  const probeResult = await probe({ sourceRoot: f.root, env: { GITHUB_REPOSITORY: "o/r" }, readLive: async () => published });
  assert.equal(probeResult.status, "NO_OP"); assert.equal(probeResult.needed, false); assert.equal(probeResult.archiveNeeded, true);
  assert.equal(JSON.stringify(published), originalReceipt, "a content no-op does not replace or advance the published proof");
  f.put("archive/generated/approved-source.js", 'window.approved = "uid-b";\n'); f.commit();
  const unshipped = compareReleaseIdentity(await f.identity(), published);
  assert.equal(unshipped.needed, false); assert.equal(unshipped.archiveNeeded, true);
  f.put("apmath/index.html", "<title>actual new student bytes</title>"); f.commit();
  const newContent = compareReleaseIdentity(await f.identity(), published);
  assert.equal(newContent.needed, true); assert.equal(newContent.archiveNeeded, true, "the later real release must run the changed validator");
});

test("all directly invoked Pages/runtime test versions and their external source inputs invalidate Archive proof", async t => {
  const f = fixture(t), before = await f.identity();
  f.put("tests/svg-language-gate.test.cjs", "// changed technical validator\n"); f.commit();
  const checker = await f.identity();
  assert.equal(checker.packageDigest, before.packageDigest);
  assert.equal(compareReleaseIdentity(checker, f.live(before)).archiveNeeded, true);
  f.put("apmath/wrong_print_engine.html", "<script src=\"print-runtime.js\"></script>\n"); f.commit();
  const printInput = await f.identity();
  assert.equal(compareReleaseIdentity(printInput, f.live(checker)).archiveNeeded, true);
  f.put("alive/fixture/reviewed-source.svg", '<svg xmlns="http://www.w3.org/2000/svg"/>\n'); f.commit();
  const source = await f.identity();
  assert.equal(source.packageDigest, printInput.packageDigest);
  assert.equal(compareReleaseIdentity(source, f.live(printInput)).archiveNeeded, true);
  const repository = fileURLToPath(new URL("..", import.meta.url));
  for (const file of ["tools/check-archive2-runtime.cjs", ".github/workflows/archive-pages-release.yml"]) {
    const content = fs.readFileSync(path.join(repository, file), "utf8");
    const dependencies = [...content.matchAll(/(?:archive\/tools\/|tests\/)[A-Za-z0-9_./-]+\.test\.[cm]?js/g)].map(match => match[0]);
    assert.ok(dependencies.length, `declared direct tests found in ${file}`);
    for (const dependency of dependencies) assert.equal(isArchiveValidatorPath(dependency), true, `${file} directly invokes ${dependency}`);
  }
  for (const workflow of ["archive-registration-writer.yml", "archive-main-auto-meta.yml", "auto-register-approved-qid9.yml"])
    assert.equal(isArchiveValidatorPath(`.github/workflows/${workflow}`), true);
});

test("untracked package members cannot be labeled as part of a registered Git snapshot", async t => {
  const f = fixture(t);
  f.put("archive/exams/untracked.js", "window.unregistered = true;\n");
  await assert.rejects(f.identity(), /packaged file is not in the registered snapshot.*untracked\.js/);
  f.commit();
  assert.equal(validateReleaseIdentity(await f.identity()), true, "the same file is allowed once actually registered in Git");
});

test("only package-only mixed shard bytes bound by the tracked verification index may remain untracked", async t => {
  const f = fixture(t);
  const prefix = "archive/data/archive2-source-verification/mixed-v1/";
  f.put(".gitignore", `_site/\nevidence/\n${prefix}\n`);
  const context = { schemaVersion: "archive2-mixed-source-verification-context-v1", resolverVersion: "fixture", baseProjectionVersion: "fixture",
    authority: { taxonomyVersion: "fixture", gradeCourses: [], canonicalParents: [], canonicalAdvancedPaths: [], projectionPolicy: {},
      problemTypeKeys: [], templatesByKey: {}, bindingKeys: [] } };
  const reference = (file, value) => {
    const text = `${JSON.stringify(value)}\n`;
    f.put(`archive/${file}`, text);
    return { path: file, byteLength: Buffer.byteLength(text), sha256: crypto.createHash("sha256").update(text).digest("hex") };
  };
  const contextRef = reference("data/archive2-source-verification/mixed-v1/context.json", context);
  const buckets = [..."0123456789abcdef"].map(prefix => ({ prefix,
    ...reference(`data/archive2-source-verification/mixed-v1/uid-buckets/${prefix}.json`, {
      schemaVersion: "archive2-mixed-source-verification-uid-bucket-v1", prefix, records: [], ...(prefix === "f" ? { context } : {})
    }), recordCount: 0, ...(prefix === "f" ? { includesContext: true } : {}) }));
  const index = { schemaVersion: "archive2-source-verification-index-v1", resolverVersion: "fixture", baseProjectionVersion: "fixture", files: [],
    mixedLookup: { schemaVersion: "archive2-mixed-source-verification-index-v1", resolverVersion: "fixture", baseProjectionVersion: "fixture",
      context: contextRef, files: [], uidBuckets: buckets } };
  f.put("archive/data/source-index.json", JSON.stringify(index));
  f.manifest.runtimeClosure = { sourceVerification: { index: "archive/data/source-index.json", pathPrefix: "data/archive2-source-verification/v1/" } };
  f.put("tools/archive-pages-release-manifest.json", JSON.stringify(f.manifest)); f.commit();
  assert.equal(f.git("ls-files", `${prefix}context.json`), "", "temporary shard is not committed");
  const identity = await f.identity();
  assert.equal(validateReleaseIdentity(identity), true);
  f.put(`${prefix}uid-buckets/0.json`, "{}\n");
  await assert.rejects(f.identity(), /mixed UID bucket (?:byteLength|digest) mismatch/, "a modified temporary shard cannot borrow the old registered receipt");
});

test("missing, invalid, failed or unavailable live receipts never claim a reusable PASS", async t => {
  const f = fixture(t), candidate = await f.identity();
  for (const live of [null, {}, { ...f.live(candidate), schemaVersion: "unknown" }, candidate,
    { ...f.live(candidate), packageDigest: "bad" }, { ...f.live(candidate), releaseGate: "RELEASE_GATE_FAIL" },
    { ...f.live(candidate), fileCount: candidate.fileCount + 1 }, { ...f.live(candidate), totalBytes: candidate.totalBytes + 1 }]) {
    assert.equal(compareReleaseIdentity(candidate, live).needed, true);
    assert.equal(compareReleaseIdentity(candidate, live).archiveNeeded, true);
  }
  const failed = await decideDeployNeeded({ candidate, readLive: async () => { throw new Error("timeout"); } });
  assert.equal(failed.needed, true); assert.equal(failed.archiveNeeded, true);
  assert.equal(failed.blocked, true, "unknown fetched-main identity cannot authorize replacement of an unknown live version");
  for (const input of [{ ...candidate, registeredMainSHA: "HEAD" }, { ...candidate, fileCount: -1 }])
    assert.equal(validateReleaseIdentity(input), false);
});

test("registered SHA mismatch and staged source mutation are refused", async t => {
  const f = fixture(t);
  await assert.rejects(computeReleaseIdentity({ sourceRoot: f.root, registeredMainSHA: "f".repeat(40) }), /registered snapshot mismatch/);
  f.put("archive/runtime.js", "unexpected mutation\n");
  await assert.rejects(f.identity(), /registered tracked files changed/);
  f.git("add", "archive/runtime.js");
  await assert.rejects(f.identity(), /registered tracked files changed/, "staged mutations are also rejected");
});

test("sealing requires this snapshot's successful gate and the actual built package bytes", async t => {
  const f = fixture(t), identity = await f.identity();
  const identityFile = path.join(f.root, "evidence/identity.json"), packageReport = path.join(f.root, "evidence/package.json"), gateEvidence = path.join(f.root, "evidence/context.txt");
  f.put("evidence/identity.json", JSON.stringify({ ...identity, localScratchNote: "not public receipt metadata" }));
  await buildPagesSite({ sourceRoot: f.root, manifest: f.manifest, reportPath: packageReport });
  const opts = { sourceRoot: f.root, registeredMainSHA: f.sha, identityFile, packageReport, gateEvidence };
  f.put("evidence/context.txt", `source_sha=${f.sha}\nrelease_gate=RELEASE_GATE_FAIL\n`);
  await assert.rejects(sealReleaseReceipt(opts), /no successful release gate evidence/);
  assert.equal(fs.existsSync(path.join(f.root, "_site", RELEASE_RECEIPT)), false);
  f.put("evidence/context.txt", `source_sha=${"f".repeat(40)}\nrelease_gate=RELEASE_GATE_PASS\n`);
  await assert.rejects(sealReleaseReceipt(opts), /no successful release gate evidence/);
  f.put("evidence/context.txt", `source_sha=${f.sha}\nrelease_gate=RELEASE_GATE_PASS\n`);
  f.put("_site/archive/runtime.js", "tampered staged bytes");
  await assert.rejects(sealReleaseReceipt(opts), /staged package bytes changed/);
  await buildPagesSite({ sourceRoot: f.root, manifest: f.manifest, reportPath: packageReport });
  const sealed = await sealReleaseReceipt(opts);
  assert.equal(sealed.registeredMainSHA, f.sha);
  assert.equal(Object.hasOwn(sealed, "localScratchNote"), false, "only the explicit receipt metadata is published");
  assert.equal(validateReleaseIdentity(sealed, { requireGate: true }), true);
  assert.deepEqual(JSON.parse(fs.readFileSync(path.join(f.root, "_site", RELEASE_RECEIPT), "utf8")), sealed);
  await sealReleaseReceipt(opts);
  assert.deepEqual(JSON.parse(fs.readFileSync(path.join(f.root, "_site", RELEASE_RECEIPT), "utf8")), sealed, "repeat seal writes identical bytes");
});


test("the built inventory seals without a live comparison and carries only this snapshot's pending R2 checks", async t => {
  const f = fixture(t);
  const output = file => path.join(f.root, "evidence", file);
  const packageReport = output("package.json"), gateEvidence = output("gate.txt"), r2AuditPath = output("r2.json");
  const expected = await f.identity();
  const builder = fileURLToPath(new URL("../tools/build-archive-pages-site.mjs", import.meta.url));
  execFileSync(process.execPath, [builder, "--root", f.root, "--registered-root", f.root,
    "--registered-main-sha", f.sha, "--manifest", path.join(f.root, "tools/archive-pages-release-manifest.json"),
    "--report", packageReport], { cwd: f.root, encoding: "utf8", timeout: 30000 });
  assert.deepEqual(JSON.parse(fs.readFileSync(packageReport, "utf8")).releaseIdentity, expected);

  const comparison = await probe({ sourceRoot: f.root, env: { GITHUB_REPOSITORY: "o/r" },
    args: ["--package-report", packageReport], fetchedMainSha: () => f.sha,
    readLive: async () => { throw new Error("comparison timed out"); },
    computeIdentity: () => assert.fail("would rebuild the package"),
  });
  assert.equal(comparison.status, "VALIDATE");
  assert.equal(comparison.blocked, false);
  f.put("evidence/gate.txt", "source_sha=" + f.sha + "\nrelease_gate=RELEASE_GATE_PASS\n");
  const pending = ["archive/assets/images/a.png"];
  f.put("evidence/r2.json", JSON.stringify({ schemaVersion: 1, sha: f.sha, pending, incomplete: false }));

  const options = { sourceRoot: f.root, registeredMainSHA: f.sha, packageReport, gateEvidence, r2AuditPath };
  const sealed = await sealReleaseReceipt(options);
  assert.deepEqual(sealed.r2Pending, pending);
  assert.equal(validateReleaseIdentity(sealed, { requireGate: true }), true);
  for (const wrong of [
    { schemaVersion: 1, sha: "f".repeat(40), pending, incomplete: false },
    { schemaVersion: 1, sha: f.sha, pending: ["archive/assets/images/../data/a.json"], incomplete: false },
  ]) {
    f.put("evidence/r2.json", JSON.stringify(wrong));
    const fallback = await sealReleaseReceipt(options);
    assert.equal(fallback.r2Pending, undefined);
    assert.equal(fallback.r2AuditIncomplete, true);
  }
  f.put("_site/archive/runtime.js", "tampered stage");
  await assert.rejects(sealReleaseReceipt(options), /staged package bytes changed/);
});

for (const mode of ["full", "promisor", "sparse", "verified-copy", "copy-fallback"]) test(`student source projection accepts stale leaves from an isolated ${mode} checkout`, async t => {
  const f = fixture(t);
  f.git("config", "core.autocrlf", "false");
  const catalog = "archive/data/archive2-catalog.json";
  const fourSlotIndex = "archive/data/item-4slot-index.json";
  const staleFourSlot = '{"records":[{"registrationStatus":"REGISTERED","goal":[1]}]}\n';
  const currentFourSlot = '{"records":[{"registrationStatus":"REGISTERED","goal":[2]}]}\n';
  f.manifest.files.push(catalog, fourSlotIndex);
  f.put("tools/archive-pages-release-manifest.json", JSON.stringify(f.manifest));
  f.put(catalog, '{"version":"registered-base"}\n');
  f.put(fourSlotIndex, staleFourSlot);
  if (mode !== "full")
    f.put(REGISTRATION_LEAF_INDEX, '{"schemaVersion":"stale-registration-leaf-index","sources":[]}\n');
  const effective = '{"version":"effective-leaf"}\n';
  f.put("archive/tools/build-archive2-ready-catalog.mjs", [
    'import fs from "node:fs";',
    'if (process.env.ARCHIVE_REGISTRATION_ACTIVE_LEAVES !== "" || process.env.ARCHIVE_REGISTRATION_SOURCE_SCOPE !== "")' +
      ' throw Error("Pages projection must use exact student source inputs");',
    'fs.writeFileSync(' + JSON.stringify(catalog) + ', ' + JSON.stringify(effective) + ');',
  ].join('\n'));
  const registeredMainSHA = f.commit();
  if (mode === "full") await assert.doesNotReject(f.identity(), "a source snapshot without leaves needs no leaf proof");
  else await assert.rejects(f.identity(), /require a verified Pages projection/);
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "pages-registration-leaves-"));
  const proofPath = path.join(dir, "proof.json"), output = path.join(dir, "output.txt");
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
  const env = { ...process.env, RUNNER_TEMP: dir, GITHUB_ENV: path.join(dir, "env.txt"), GITHUB_OUTPUT: output };
  const generated = [
    "archive/db.js", "archive/data/question_identity_map.json", "archive/question-identity.js",
    "archive/question-index.js", "archive/question-index-report.md", "archive/question-index-audit.md",
    catalog, "archive/data/archive2-catalog-evidence.json", "archive/data/archive2-item-review-overrides.json",
    "archive/data/archive2-canonical-input-manifest.json", "archive/data/archive2-canonical-input-manifest.compact.json",
    "archive/data/archive2-source-verification-index.json", "archive/data/archive2-source-verification-index-v2.json",
    "archive/data/archive2-source-verification/v1/" + "a".repeat(64) + ".json",
    "archive/data/archive2-source-verification/index-v2/a.json",
    "archive/data/archive2-source-verification/mixed-v1/context.json",
    "archive/data/archive2-source-verification/mixed-v1/sources/" + "b".repeat(64) + ".json",
    "archive/data/archive2-source-verification/mixed-v1/uid-buckets/a.json",
    "archive/data/basic-scope-parent-links.json",
    fourSlotIndex,
    "archive/data/meta-foundation/runtime/derivative-v1.json",
    "archive/data/meta-foundation/runtime/integral-calculus-v1.json",
    "archive/data/meta-foundation/runtime/middle-geometry-v1.json",
    "archive/data/meta-foundation/runtime/runtime-bridge-receipt.json",
  ].sort();
  if (mode === "promisor") f.git("config", "remote.origin.promisor", "true");
  if (mode === "sparse") f.git("sparse-checkout", "set", "--no-cone", "/*");
  env.ARCHIVE_PAGES_CHECKOUT = mode.startsWith("copy-") ? "verified-copy" : mode;
  if (mode === "copy-fallback") {
    const original = fs.copyFileSync;
    t.mock.method(fs, "copyFileSync", (input, output, flags) => {
      if (input === path.join(f.root, catalog)) throw new Error("simulated copy failure");
      return original(input, output, flags);
    });
  }
  const result = prepareStudentWorkflowWorktree({ sourceRoot: f.root, runnerTemp: dir, registeredMainSHA, evidenceProofPath: proofPath, env,
    runProjection(root, projectionEnv) {
      assert.equal(projectionEnv.ARCHIVE_REGISTRATION_ACTIVE_LEAVES, "");
      assert.equal(projectionEnv.ARCHIVE_REGISTRATION_SOURCE_SCOPE, "");
      for (const file of generated) {
        const target = path.join(root, file);
        fs.mkdirSync(path.dirname(target), { recursive: true });
        const content = file === catalog ? effective : file === fourSlotIndex ? currentFourSlot : "student projection\n";
        fs.writeFileSync(target, content);
      }
    },
  });
  assert.equal(result.proof.schemaVersion, "ARCHIVE_PAGES_STUDENT_SOURCE_PROJECTION_V1");
  assert.equal(result.proof.registeredMainSHA, registeredMainSHA);
  assert.equal(result.checkoutMode, ["full", "copy-fallback"].includes(mode) ? "git-worktree" : "registered-files");
  const projectionRoot = fs.readFileSync(output, "utf8").trim().slice("root=".length);
  assert.equal(fs.readFileSync(path.join(f.root, catalog), "utf8"), '{"version":"registered-base"}\n');
  const inputs = { sourceRoot: f.root, projectionRoot, proofPath, registeredMainSHA };
  const proof = JSON.parse(fs.readFileSync(proofPath, "utf8"));
  assert.deepEqual(proof.files.map(row => row.file), generated);
  const identity = await computeReleaseIdentity(inputs);
  const identityFile = path.join(dir, "identity.json"), packageReport = path.join(dir, "package.json"),
    gateEvidence = path.join(dir, "gate.txt");
  fs.writeFileSync(identityFile, JSON.stringify(identity));
  fs.writeFileSync(gateEvidence, 'source_sha=' + registeredMainSHA + '\nrelease_gate=RELEASE_GATE_PASS\n');
  await buildPagesSite({ sourceRoot: projectionRoot, manifest: f.manifest, reportPath: packageReport });
  await sealReleaseReceipt({ ...inputs, identityFile, packageReport, gateEvidence });
  assert.equal(fs.readFileSync(path.join(projectionRoot, "_site", catalog), "utf8"), effective);
  assert.equal(fs.readFileSync(path.join(projectionRoot, "_site", fourSlotIndex), "utf8"), currentFourSlot);
  assert.equal(fs.readFileSync(path.join(f.root, catalog), "utf8"), '{"version":"registered-base"}\n');
  assert.equal(fs.readFileSync(path.join(f.root, fourSlotIndex), "utf8"), staleFourSlot);
  assert.equal(f.git("status", "--porcelain"), "");

  fs.writeFileSync(path.join(projectionRoot, fourSlotIndex), staleFourSlot);
  await assert.rejects(computeReleaseIdentity(inputs), /proof no longer matches/);
  fs.writeFileSync(path.join(projectionRoot, fourSlotIndex), currentFourSlot);
  fs.writeFileSync(path.join(projectionRoot, catalog), '{"version":"poisoned"}\n');
  await assert.rejects(computeReleaseIdentity(inputs), /proof no longer matches/);
  await assert.rejects(sealReleaseReceipt({ ...inputs, identityFile, packageReport, gateEvidence }), /proof no longer matches/);
  fs.writeFileSync(path.join(projectionRoot, catalog), effective);
  fs.writeFileSync(path.join(projectionRoot, "archive/exams/a.js"), "// unauthorized source edit\n");
  await assert.rejects(computeReleaseIdentity(inputs), /outside the ready-catalog outputs/);
  const cli = fileURLToPath(new URL("../tools/ci/archive-pages-registration-projection.mjs", import.meta.url));
  execFileSync(process.execPath, [cli, "remove-worktree"], { cwd: f.root, env: { ...env, ARCHIVE_PAGES_PROJECTION_ROOT: projectionRoot } });
  assert.equal(fs.existsSync(projectionRoot), false);
  assert.equal(fs.existsSync(proofPath), true, "cleanup preserves the evidence uploaded by Pages");
});

test("registered leaf projection remains available for the registration audit callers", async t => {
  const f = fixture(t);
  f.git("config", "core.autocrlf", "false");
  const catalog = "archive/data/archive2-catalog.json";
  f.put(catalog, '{"version":"registered-base"}\n');
  f.put(REGISTRATION_LEAF_INDEX, '{"schemaVersion":"archive2-registration-leaves-v1","sources":[]}\n');
  f.put("archive/tools/build-archive2-ready-catalog.mjs", "// registered projection fixture\n");
  const registeredMainSHA = f.commit();
  const temp = fs.mkdtempSync(path.join(os.tmpdir(), "pages-registered-proof-"));
  const projectionRoot = path.join(temp, "checkout");
  t.after(() => fs.rmSync(temp, { recursive: true, force: true }));
  f.git("worktree", "add", "--detach", projectionRoot, registeredMainSHA);
  const proofPath = path.join(temp, "proof.json");
  const proof = preparePagesRegistrationProjection({ sourceRoot: f.root, projectionRoot, proofPath, registeredMainSHA,
    runCatalog(root, env) {
      assert.equal(env.ARCHIVE_REGISTRATION_ACTIVE_LEAVES, fs.realpathSync(f.root));
      assert.equal(env.ARCHIVE_REGISTRATION_SOURCE_SCOPE, "");
      fs.writeFileSync(path.join(root, catalog), '{"version":"registered-leaf"}\n');
    },
  });
  assert.equal(proof.schemaVersion, "ARCHIVE_PAGES_REGISTRATION_PROJECTION_V1");
  assert.equal(typeof proof.leafIndexSha256, "string");
  assert.equal(resolvePagesRegistrationProjection({ sourceRoot: f.root, projectionRoot, proofPath, registeredMainSHA }).root, projectionRoot);
  f.git("worktree", "remove", "--force", projectionRoot);
});

test("live receipt URL is configurable, bounded and failure-aware", async () => {
  assert.equal(receiptUrl({ repo: "Owner/repo" }), "https://owner.github.io/repo/_archive-release.json");
  assert.equal(receiptUrl({ repo: "Owner/Owner.github.io" }), "https://owner.github.io/_archive-release.json");
  assert.equal(receiptUrl({ configured: "https://school.example/_archive-release.json" }), "https://school.example/_archive-release.json");
  assert.throws(() => receiptUrl({ configured: "https://secret@example/_archive-release.json" }), /without credentials/);
  await assert.rejects(readLiveReceipt("https://site/receipt", { fetchImpl: async () => new Response("missing", { status: 404 }) }), error => error.status === 404);
  await assert.rejects(readLiveReceipt("https://site/receipt", { fetchImpl: async () => new Response("x".repeat(16 * 1024 * 1024 + 1)) }), /unexpectedly large/);
  const received = await readLiveReceipt("https://site/receipt", { fetchImpl: async (url, init) => {
    assert.equal(init.cache, "no-store"); return new Response('{"ok":true}');
  } });
  assert.deepEqual(received, { ok: true });
});

test("ordering base prefers exact live registered SHA; only confirmed legacy 404 permits deployment-API fallback", async t => {
  const f = fixture(t), identity = await f.identity();
  let apiCalls = 0;
  const triggerSHA = "d".repeat(40);
  const get = async route => { apiCalls += 1; return route.includes("/statuses") ? [{ state: "success" }] : [{ id: 1, sha: triggerSHA }]; };
  assert.equal(await latestSuccessfulDeploymentSha(get, "o/r", { readLive: async () => f.live(identity) }), identity.registeredMainSHA);
  assert.equal(apiCalls, 0, "dispatch trigger SHA cannot replace a published registered SHA");
  for (const readLive of [async () => ({}), async () => { throw new Error("timeout"); }, async () => { throw new SyntaxError("invalid JSON"); }])
    assert.equal(await latestSuccessfulDeploymentSha(get, "o/r", { readLive }), null);
  assert.equal(apiCalls, 0, "unknown receipt does not call the legacy API");
  const legacy404 = async () => { const error = new Error("not found"); error.status = 404; throw error; };
  assert.equal(await latestSuccessfulDeploymentSha(get, "o/r", { readLive: legacy404, allowLegacy: false }), null);
  assert.equal(apiCalls, 0, "a legacy image-presence gate is not reusable exact-byte evidence for R2");
  assert.equal(await latestSuccessfulDeploymentSha(get, "o/r", { readLive: legacy404 }), triggerSHA);
  assert.equal(apiCalls, 2);
});

test("unknown or invalid live receipts permit only the exact fixed fetched main, including initial 404 migration", async t => {
  const f = fixture(t), older = await f.identity();
  f.put("apmath/index.html", "<title>newer published candidate</title>"); f.commit();
  const current = await f.identity();
  f.git("update-ref", "refs/remotes/origin/main", current.registeredMainSHA);
  const reads = [
    async () => { throw new Error("timeout"); },
    async () => { const error = new Error("HTTP 404"); error.status = 404; throw error; },
    async () => { const error = new Error("HTTP 503"); error.status = 503; throw error; },
    async () => { throw new SyntaxError("malformed JSON"); },
    async () => null,
    async () => ({ ...f.live(current), schemaVersion: "unknown" }),
    async () => ({ ...f.live(current), releaseGate: "RELEASE_GATE_FAIL" }),
  ];
  const options = { sourceRoot: f.root, env: { GITHUB_REPOSITORY: "o/r" } };
  for (const readLive of reads) {
    const allowed = await probe({ ...options, readLive });
    assert.equal(allowed.status, "VALIDATE"); assert.equal(allowed.blocked, false);
    assert.equal(allowed.needed, true); assert.equal(allowed.archiveNeeded, true);
    assert.match(allowed.reason, /equals fixed fetched main.*no validation result is reused/);
  }
  f.git("checkout", "-q", "--detach", older.registeredMainSHA);
  for (const readLive of reads) {
    const blocked = await probe({ ...options, readLive });
    assert.equal(blocked.status, "BLOCKED"); assert.equal(blocked.blocked, true);
    assert.equal(blocked.needed, true); assert.equal(blocked.archiveNeeded, true);
  }
  let fetchedReads = 0;
  const fixed = await probe({ ...options, fetchedMainSha: () => { fetchedReads++; return current.registeredMainSHA; },
    readLive: async () => { f.git("update-ref", "refs/remotes/origin/main", older.registeredMainSHA); throw Error("timeout after unrelated ref change"); } });
  assert.equal(fixed.blocked, true); assert.equal(fetchedReads, 1, "never reread or fetch moving main to change the release snapshot");
  f.git("update-ref", "-d", "refs/remotes/origin/main");
  assert.equal((await probe({ ...options, readLive: reads[0] })).blocked, true, "missing fetched main is not approval for an old candidate");

  const server = createServer((request, response) => { response.statusCode = 404; response.end("no receipt yet"); });
  await new Promise(resolve => server.listen(0, "127.0.0.1", resolve));
  t.after(() => server.close());
  const script = fileURLToPath(new URL("../tools/ci/archive-pages-deploy-needed.mjs", import.meta.url));
  f.git("update-ref", "refs/remotes/origin/main", current.registeredMainSHA);
  for (const [candidate, expectedExit, expectedStatus] of [[older, 1, "BLOCKED"], [current, 0, "VALIDATE"]]) {
    f.git("checkout", "-q", "--detach", candidate.registeredMainSHA);
    const output = path.join(f.root, `evidence/unknown-${expectedStatus}.txt`);
    fs.mkdirSync(path.dirname(output), { recursive: true });
    const exit = await new Promise(resolve => {
      const proc = spawn(process.execPath, [script, "--registered-main-sha", candidate.registeredMainSHA,
        "--receipt-url", `http://127.0.0.1:${server.address().port}/_archive-release.json`],
      { cwd: f.root, env: { PATH: process.env.PATH, GITHUB_OUTPUT: output }, stdio: "ignore" });
      proc.on("close", resolve);
    });
    assert.equal(exit, expectedExit, "an older candidate fails the real identity step even for confirmed legacy 404");
    assert.match(fs.readFileSync(output, "utf8"), new RegExp(`status=${expectedStatus}\\n`));
  }
});

test("older duplicate dispatch is SUPERSEDED; missing or diverged published ancestry blocks publication", async t => {
  const f = fixture(t), initial = await f.identity();
  f.put("apmath/index.html", "<title>newer live site</title>"); f.commit();
  const newer = await f.identity();
  f.git("checkout", "-q", "--detach", initial.registeredMainSHA);
  const options = { sourceRoot: f.root, env: { GITHUB_REPOSITORY: "o/r" }, readLive: async () => f.live(newer) };
  const superseded = await probe(options);
  assert.equal(superseded.status, "SUPERSEDED"); assert.equal(superseded.needed, false);
  assert.equal(superseded.archiveNeeded, true, "superseded is not a reused verification PASS");
  f.git("checkout", "-qb", "diverged");
  f.put("docs/branch.md", "different history\n"); f.commit();
  const diverged = await probe(options);
  assert.equal(diverged.blocked, true); assert.equal(diverged.needed, true);
  assert.match(diverged.reason, /diverged/);
  const unknown = await probe({ ...options, readLive: async () => ({ ...f.live(newer), registeredMainSHA: "f".repeat(40) }) });
  assert.equal(unknown.blocked, true); assert.equal(unknown.archiveNeeded, true);

  const server = createServer((request, response) => { response.setHeader("Content-Type", "application/json"); response.end(JSON.stringify(f.live(newer))); });
  await new Promise(resolve => server.listen(0, "127.0.0.1", resolve));
  t.after(() => server.close());
  const script = fileURLToPath(new URL("../tools/ci/archive-pages-deploy-needed.mjs", import.meta.url));
  const output = path.join(f.root, "evidence/output.txt"); fs.mkdirSync(path.dirname(output), { recursive: true });
  const exit = await new Promise(resolve => {
    const proc = spawn(process.execPath, [script, "--registered-main-sha", f.git("rev-parse", "HEAD"), "--receipt-url", `http://127.0.0.1:${server.address().port}/_archive-release.json`],
      { cwd: f.root, env: { PATH: process.env.PATH, GITHUB_OUTPUT: output }, stdio: "ignore" });
    proc.on("close", resolve);
  });
  assert.equal(exit, 1, "an ancestry block is a real failed identity step for the final gate");
  assert.match(fs.readFileSync(output, "utf8"), /blocked=true\nstatus=BLOCKED\n/);
});

// Git holds the question metadata as per-exam shards; the packaged one file (archive/data/question_metadata.json) is their ignored assembly.
test("the assembled question metadata is accepted only as the assembly of the registered shards and its identity follows them", async t => {
  const f = fixture(t);
  f.put(".gitignore", "_site/\nevidence/\narchive/data/question_metadata.json\n");
  f.manifest.files.push("archive/data/question_metadata.json");
  f.put("tools/archive-pages-release-manifest.json", JSON.stringify(f.manifest));
  const doc = rows => ({ schemaVersion: "archive-question-metadata-v1", records: rows });
  const row = (uid, file) => ({ questionUid: uid, sourceArchiveFile: file, difficultyBucket: 2 });
  const writeShards = rows => {
    fs.writeFileSync(path.join(f.root, META_FILE), questionMetadataText(doc(rows)));
    splitMetadataFile(f.root);
  };
  writeShards([row("qid_a", "original/x/a.js"), row("qid_b", "original/x/b.js")]);
  f.commit();
  const before = await f.identity();
  assert.equal(validateReleaseIdentity(before), true);

  // an unrelated commit keeps the identity (NO_OP)
  f.put("docs/unrelated.md", "documentation only\n"); f.commit();
  const unrelated = await f.identity();
  assert.equal(unrelated.packageDigest, before.packageDigest);
  assert.equal(unrelated.archiveValidationDigest, before.archiveValidationDigest);
  assert.equal(compareReleaseIdentity(unrelated, f.live(before)).needed, false);

  // a changed shard changes the identity (package bytes and the archive inputs)
  writeShards([row("qid_a", "original/x/a.js"), { ...row("qid_b", "original/x/b.js"), difficultyBucket: 4 }]);
  f.commit();
  const changed = await f.identity();
  assert.notEqual(changed.packageDigest, before.packageDigest);
  assert.notEqual(changed.archiveValidationDigest, before.archiveValidationDigest);
  assert.equal(compareReleaseIdentity(changed, f.live(before)).needed, true);

  // a stale or hand-edited assembled file is not an input: refused
  const good = fs.readFileSync(path.join(f.root, META_FILE), "utf8");
  fs.writeFileSync(path.join(f.root, META_FILE), good.replace('"difficultyBucket":4', '"difficultyBucket":5'));
  await assert.rejects(f.identity(), /does not equal the assembly of the registered snapshot's shards/);
  fs.writeFileSync(path.join(f.root, META_FILE), good);
  assert.equal((await f.identity()).packageDigest, changed.packageDigest);

  // the general rule is not widened: without shards in the tree, an untracked packaged file is still refused
  fs.rmSync(path.join(f.root, SHARD_DIR), { recursive: true, force: true });
  f.commit();
  await assert.rejects(f.identity(), /packaged file is not in the registered snapshot.*question_metadata\.json/);
});

// The browser copy of the question metadata (no review evidence) is derived from the assembled sidecar: shipped with the release,
// bound to the registered shards by the identity check, and changed by any shard change.
test("question metadata browser copy: shipped, equals the projection of the registered shards, and follows them", async t => {
  const f = fixture(t);
  f.put(".gitignore", "_site/\nevidence/\narchive/data/question_metadata.json\n");
  f.manifest.files.push("archive/data/question_metadata.json");
  f.manifest.questionMetadataBrowser = true;
  f.put("tools/archive-pages-release-manifest.json", JSON.stringify(f.manifest));
  const doc = rows => ({ schemaVersion: "archive-question-metadata-v1", digest: "d".repeat(64), records: rows });
  const row = (uid, file, extra = {}) => ({ questionUid: uid, sourceArchiveFile: file, sourceOrdinal: 1, difficultyBucket: 2,
    typeApproval: { big: "x".repeat(50) }, fieldStatus: { a: "approved" }, approvalEvidence: ["p.json"], ...extra });
  const writeShards = rows => {
    fs.writeFileSync(path.join(f.root, META_FILE), questionMetadataText(doc(rows)));
    splitMetadataFile(f.root);
  };
  const copyOf = () => fs.readFileSync(path.join(f.root, "_site/archive/data/question-metadata-browser-v1.json"), "utf8");
  const rebuild = async () => { fs.rmSync(path.join(f.root, "_site"), { recursive: true, force: true }); return buildPagesSite({ sourceRoot: f.root, manifest: f.manifest }); };
  writeShards([row("qid_a", "original/x/a.js"), row("qid_b", "original/x/b.js")]);
  f.commit();
  const before = await f.identity();
  assert.equal(validateReleaseIdentity(before), true);

  const report = await rebuild();
  const built = report.inventory.find(entry => entry.path === "archive/data/question-metadata-browser-v1.json");
  assert.equal(built.transform, "question-metadata-browser");
  const written = JSON.parse(copyOf());
  assert.equal(written.browserProjection, "archive2-question-metadata-browser-v1");
  assert.equal(written.digest, "d".repeat(64), "the full sidecar's own top-level values are kept");
  assert.deepEqual(written.records.map(r => r.questionUid), ["qid_a", "qid_b"], "record order is kept");
  for (const record of written.records) {
    assert.equal(record.difficultyBucket, 2);
    assert.equal(record.sourceOrdinal, 1);
    for (const dropped of ["typeApproval", "fieldStatus", "approvalEvidence"]) assert.equal(dropped in record, false, `${dropped} is review evidence, not shipped to the screens`);
  }
  assert.equal(fs.existsSync(path.join(f.root, "archive/data/question-metadata-browser-v1.json")), false, "never written into the source tree");

  // a changed shard value changes the package (the browser copy is part of the packaged bytes)
  writeShards([row("qid_a", "original/x/a.js"), row("qid_b", "original/x/b.js", { difficultyBucket: 4 })]);
  f.commit();
  const changed = await f.identity();
  assert.notEqual(changed.packageDigest, before.packageDigest);

  // an evidence-only change moves the full sidecar but not the browser copy
  await rebuild();
  const copyBefore = copyOf();
  writeShards([row("qid_a", "original/x/a.js"), row("qid_b", "original/x/b.js", { difficultyBucket: 4, fieldStatus: { a: "other" } })]);
  f.commit();
  await rebuild();
  assert.equal(copyOf(), copyBefore, "evidence fields are not in the browser copy");

  // without the flag nothing is shipped (a checkout that opts out keeps reading the full sidecar)
  f.manifest.questionMetadataBrowser = false;
  const without = await rebuild();
  assert.equal(without.inventory.some(entry => entry.path === "archive/data/question-metadata-browser-v1.json"), false);
});

// Catalog shards are stage 1 (no screen reads them yet): a shard build that cannot run must never stop a student-site release.
// The identity probe and the site build run the same function, so both skip the shards the same way and the package digest agrees.
test("catalog shards: when they cannot be built the package, its identity and the build are unchanged and the release goes on", async t => {
  const f = fixture(t), before = await f.identity();
  f.manifest.catalogShards = true;
  f.put("tools/archive-pages-release-manifest.json", JSON.stringify(f.manifest));
  f.commit();
  const warnings = [];
  const original = console.warn;
  console.warn = line => { warnings.push(String(line)); };
  let identity, report;
  try {
    identity = await f.identity();
    report = await buildPagesSite({ sourceRoot: f.root, manifest: f.manifest });
  } finally { console.warn = original; }
  assert.equal(validateReleaseIdentity(identity), true);
  assert.equal(identity.packageDigest, before.packageDigest, "no shards, same package");
  assert.equal(report.catalogShards.status, "SKIPPED");
  assert.equal(report.inventory.some(entry => entry.path.startsWith("archive/data/archive2-catalog-shards-v1/")), false);
  assert.equal(warnings.length, 2, "one warning from the identity probe, one from the build");
  assert.match(warnings[0], /^::warning title=Optional catalog shards skipped::/);
});

test("the Git preflight matches a real sealed-format receipt before package assembly", async t => {
  const f = fixture(t);
  f.git("add", "-f", "archive/data/meta-foundation/evidence");
  f.commit();
  const receipt = f.live(await f.identity());
  const run = (live = receipt) => {
    const registeredMainSHA = f.git("rev-parse", "HEAD");
    f.git("update-ref", "refs/remotes/origin/main", registeredMainSHA);
    return publishedInputsMatch({ sourceRoot: f.root, registeredMainSHA, env: { GITHUB_REPOSITORY: "o/r" }, readLive: async () => live });
  };
  assert.equal((await run()).unchanged, true);
  assert.equal((await run()).r2Pending, false);
  assert.equal((await run({ ...receipt, r2Pending: ["archive/assets/images/a.png"] })).r2Pending, true);
  f.put("docs/operations/notes.md", "registered documentation"); f.commit();
  assert.equal((await run()).unchanged, true);
  for (const file of [".archive-meta-register/auto/state.json", ".archive-meta-register/auto/writer-state.json"]) {
    f.put(file, JSON.stringify({ cursor: "advanced" })); f.commit();
    assert.equal((await run()).unchanged, true, file);
  }
  assert.equal(compareReleaseIdentity(await f.identity(), receipt).needed, false, "registered cursors do not change the student package");
  assert.equal((await run({ ...receipt, externalDependencyDigest: "0".repeat(64) })).unchanged, false);
  assert.equal((await run({ ...receipt, validatorDigest: "0".repeat(64) })).unchanged, false);
  assert.equal((await run({ ...receipt, releaseGate: "FAILED" })).unchanged, false);
  assert.equal((await run({ ...receipt, registeredMainSHA: "0".repeat(40) })).unchanged, false);
  f.put("archive/exams/unregistered.js", "unregistered student file");
  assert.equal((await run()).unchanged, false, "untracked package input");
  fs.unlinkSync(path.join(f.root, "archive/exams/unregistered.js"));
  f.put("archive/exams/a.js", "new student question");
  assert.equal((await run()).unchanged, false, "dirty checkout");
  f.commit();
  assert.equal((await run()).unchanged, false, "changed student question");
  assert.equal(compareReleaseIdentity(await f.identity(), receipt).needed, true);
});

test("Git preflight falls back on Worker, R2, runtime or package-manifest inputs, including shipped markdown", async t => {
  const f = fixture(t);
  f.git("add", "-f", "archive/data/meta-foundation/evidence");
  f.commit();
  f.manifest.trees.push({ path: "docs/operations/student" });
  const shippedCursor = ".archive-meta-register/auto/writer-state.json";
  f.manifest.files.push(shippedCursor);
  f.put(shippedCursor, "{}");
  f.put("docs/operations/student/help.md", "before");
  f.put("tools/archive-pages-release-manifest.json", JSON.stringify(f.manifest)); f.commit();
  const receipt = f.live(await f.identity());
  for (const file of [shippedCursor, ".archive-meta-register/auto/config.json", ".archive-meta-register/auto/receipts/new.json", "archive/assets/images/a.png", "apmath/worker-backup/index.js", "archive/runtime.js", "docs/operations/student/help.md", "tools/ci/new-validator.mjs"]) {
    f.git("reset", "--hard", receipt.registeredMainSHA);
    f.put(file, "changed"); const registeredMainSHA = f.commit();
    f.git("update-ref", "refs/remotes/origin/main", registeredMainSHA);
    const result = await publishedInputsMatch({ sourceRoot: f.root, registeredMainSHA, env: { GITHUB_REPOSITORY: "o/r" }, readLive: async () => receipt });
    assert.equal(result.unchanged, false, file);
    assert.equal(sameDispatchedInputs({ previous: receipt.registeredMainSHA, candidate: registeredMainSHA, sourceRoot: f.root }), false, file);
  }
});

test("production full checkouts stay on Git while copy equivalence is unproven",()=>{
  const wf=fs.readFileSync(new URL('../.github/workflows/archive-pages-release.yml',import.meta.url),'utf8');
  assert.match(wf,/ARCHIVE_PAGES_CHECKOUT: git\s+run: \|/);
  assert.doesNotMatch(wf,/verified-copy|ARCHIVE_PAGES_COPY_RUNNER/);
  assert.match(wf,/PAGES_PACKAGE_SECONDS=/);
});
