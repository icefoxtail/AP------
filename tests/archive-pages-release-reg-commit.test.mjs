import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { execFileSync, spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

// Keep the existing CI entry, now guarding the retirement of Pages' Git writer. The shared writer's
// retry/race behavior belongs to its own helper tests; Pages only accepts its exact verified snapshot.
const repo = fileURLToPath(new URL("..", import.meta.url));
const workflow = fs.readFileSync(path.join(repo, ".github/workflows/archive-pages-release.yml"), "utf8");
const buildJob = workflow.slice(workflow.indexOf("\n  build:\n"), workflow.indexOf("\n  deploy:\n"));
const step = id => buildJob.split(/\n(?=      - )/).find(text => new RegExp(`^\\s*(?:- )?id: ${id}$`, "m").test(text));
function blockScript(text) {
  const lines = text.split("\n"), start = lines.indexOf("        run: |");
  assert.ok(start >= 0, "workflow uses an inspectable shell block");
  const body = [];
  for (const line of lines.slice(start + 1)) {
    if (line.trim() && !line.startsWith("          ")) break;
    body.push(line.slice(10));
  }
  return body.join("\n");
}

function sandbox(t) {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "pages-registered-"));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  const git = (...args) => execFileSync("git", ["-c", "user.name=t", "-c", "user.email=t@example.invalid", "-c", "commit.gpgsign=false", ...args], { cwd: root, encoding: "utf8" }).trim();
  git("init", "-q", "-b", "main");
  const put = (relative, contents, mode) => {
    const file = path.join(root, relative);
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, contents, { mode });
  };
  put("source.js", "window.example = 1;\n");
  put(".gitignore", "evidence/\n");
  put(".github/workflows/archive-pages-release.yml", workflow);
  put("tools/ci/archive-registration-writer.mjs", 'throw new Error("Pages must not call the metadata registrar");\n');
  put(".archive-meta-register/auto/writer-state.json", '{"blockedLanes":["shared"]}\n');
  git("add", "-A"); git("commit", "-qm", "registered snapshot");
  const sha = git("rev-parse", "HEAD");
  git("update-ref", "refs/remotes/origin/main", sha);
  const evidence = path.join(root, "evidence"); fs.mkdirSync(evidence);
  const pathKey = Object.keys(process.env).find(key => key.toUpperCase() === "PATH") || "PATH";
  const fixturePath = [path.join(root, "bin"), process.env[pathKey]].filter(Boolean).join(path.delimiter);
  const run = (id, extra = {}) => spawnSync("bash", ["-e", "-o", "pipefail", "-c", blockScript(step(id))], {
    cwd: root, encoding: "utf8", env: { ...process.env, [pathKey]: fixturePath, REGISTERED_MAIN_SHA: sha,
      GITHUB_EVENT_NAME: "workflow_dispatch", GITHUB_RUN_ID: "fixture", GITHUB_RUN_ATTEMPT: "1", GITHUB_WORKFLOW_SHA: sha,
      GITHUB_WORKFLOW_REF: "o/r/.github/workflows/archive-pages-release.yml@refs/heads/main", GITHUB_SERVER_URL: "https://github.com", GITHUB_REPOSITORY: "o/r",
      RELEASE_EVIDENCE_DIR: evidence, GITHUB_STEP_SUMMARY: path.join(evidence, "summary.md"),
      GITHUB_OUTPUT: path.join(evidence, "outputs.txt"), ...extra }
  });
  return { root, git, sha, evidence, run, put };
}

test("Pages uses a read-only exact main source snapshot and never waits for metadata registration", () => {
  assert.match(workflow, /\npermissions:\n  contents: read/);
  assert.match(buildJob, /persist-credentials: false/);
  assert.doesNotMatch(buildJob, /id: reg_commit|git (?:add|commit|push|fetch)|git-push-derived-with-retry|archive-pages-registration-derive\.sh/);
  assert.doesNotMatch(buildJob, /archive-registration-writer\.mjs|outputs\.publishable|DEFERRED_REGISTRATION/);
  assert.match(workflow, /^  push:\n    branches: \[main\]/m);
  assert.match(step("package_shards"), /timeout-minutes: 25/);
  assert.match(step("package_shards"), /prepare-student-worktree/);
  assert.match(step("archive2_runtime"), /check-archive2-runtime\.cjs --registered/);
  assert.doesNotMatch(buildJob, /(?:compile-qid9-main-source|auto-register-approved-qid9|rebuild-main-source-consumer)\.mjs --write/);
  assert.match(buildJob, /ref: \$\{\{ inputs\.registered_main_sha \|\| github\.sha \}\}/);
});

test("Pages student projection runs regardless of registration status", t => {
  const f = sandbox(t);
  f.put('bin/node', '#!/usr/bin/env bash\nprintf "%s\\n" "$@" > "$COMMAND_TRACE"\nprintf "root=%s\\n" "$GITHUB_WORKSPACE" >> "$GITHUB_OUTPUT"\n', 0o755);
  const result = f.run("package_shards", { GITHUB_WORKSPACE: f.root,
    RELEASE_EVIDENCE_DIR: f.evidence,
    COMMAND_TRACE: path.join(f.root, 'command-trace') });
  assert.equal(result.status, 0, result.stdout + result.stderr);
  assert.match(fs.readFileSync(path.join(f.root, 'command-trace'), 'utf8'), /prepare-student-worktree/);
  assert.doesNotMatch(fs.readFileSync(path.join(f.root, 'command-trace'), 'utf8'), /archive-registration-writer/);
  assert.equal(f.git("rev-parse", "HEAD"), f.sha, "Pages never commits a student projection");
  assert.equal(f.git("diff", "--name-only", "HEAD"), "");
});

test("snapshot guard rejects staged source mutation", t => {
  const f = sandbox(t);
  assert.equal(f.run("snapshot_guard").status, 0);
  fs.writeFileSync(path.join(f.root, "source.js"), "unexpected source mutation\n");
  f.git("add", "source.js");
  const mutation = f.run("snapshot_guard");
  assert.notEqual(mutation.status, 0, "staged and unstaged source edits cannot reach upload");
  assert.equal(f.git("rev-parse", "HEAD"), f.sha, "Pages makes no Git commit");
});

test("context binds an exact main ancestor while unrelated newer main does not invalidate the fixed snapshot", t => {
  const f = sandbox(t);
  fs.writeFileSync(path.join(f.root, "unrelated.txt"), "another maintainer's merge\n");
  f.git("add", "unrelated.txt"); f.git("commit", "-qm", "later main");
  const newer = f.git("rev-parse", "HEAD");
  f.git("update-ref", "refs/remotes/origin/main", newer);
  assert.notEqual(f.run("context").status, 0, "wrong checked-out commit is rejected");
  f.git("checkout", "-q", "--detach", f.sha);
  const fixed = f.run("context", { GITHUB_WORKFLOW_SHA: newer });
  assert.equal(fixed.status, 0, `exact main ancestor remains valid despite unrelated main movement: ${fixed.stderr}`);
  assert.equal(f.run("snapshot_guard").status, 0);
  const evidence = fs.readFileSync(path.join(f.evidence, "context.txt"), "utf8");
  assert.match(evidence, new RegExp(`source_sha=${f.sha}`));
  assert.match(evidence, new RegExp(`workflow_sha=${newer}`));
  assert.doesNotMatch(evidence, new RegExp(`source_sha=${newer}`));
  assert.notEqual(f.run("context", { REGISTERED_MAIN_SHA: "main" }).status, 0, "moving refs are not valid release identities");
});
