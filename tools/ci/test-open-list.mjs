// Turn this run's failed tests into an OPEN list and compare it with the previous main list:
// "new / still open / resolved". It only reports; it never blocks (exit code is always 0).
// The single `test` verdict (aggregate-test-shards.mjs) is unchanged.
//
//   node tools/ci/test-open-list.mjs --dir <shard results> [--baseline <previous open-list.json>]
//        [--sha <commit>] [--out <open-list.json>] [--complete-only] [--markdown <open-list.md>] [--summary <file>] [--warn-new]
//
// --warn-new (PR runs): print a ::warning for each failure that the baseline (latest main list) does not have.
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { readShardResults } from './aggregate-test-shards.mjs';

export const SCHEMA = 'archive-test-open-list-v1';

function hasFullCoverage(results) {
  const [first] = results;
  if (!first || !Number.isInteger(first.of) || first.of < 1 || results.length !== first.of ||
      !Number.isInteger(first.fullTotal) || first.fullTotal < 1) return false;
  const shards = new Set();
  let covered = 0;
  for (const result of results) {
    if (result.mode !== 'full' || result.of !== first.of || result.fullTotal !== first.fullTotal ||
        !Number.isInteger(result.shard) || result.shard < 1 || result.shard > first.of || shards.has(result.shard) ||
        !Number.isInteger(result.total) || result.total < 1 || !Number.isInteger(result.passed) || result.passed < 0 ||
        !Array.isArray(result.failed) || !Array.isArray(result.knownFailed) ||
        result.passed + result.failed.length + result.knownFailed.length !== result.total) return false;
    shards.add(result.shard);
    covered += result.total;
  }
  return covered === first.fullTotal;
}

const isBaseline = baseline => baseline?.schema === SCHEMA && baseline.coverageComplete === true && Array.isArray(baseline.entries);

// Pure: shard results (+ optional baseline) -> open list. A test still open keeps the commit where it was first seen.
export function buildOpenList({ results, sha = null, baseline = null }) {
  const before = new Map((isBaseline(baseline) ? baseline.entries : []).map(entry => [entry.test, entry]));
  const entries = new Map();
  for (const result of [...results].sort((a, b) => a.shard - b.shard)) {
    for (const test of result.failed || []) {
      if (entries.has(test)) continue;
      const detail = result.failedDetail?.[test] || {};
      const text = value => (typeof value === 'string' && value.trim() ? value.trim() : null);
      entries.set(test, {
        test,
        shard: result.shard,
        // The runner streams test output to the log (stdio inherit) and does not capture it, so the first failing
        // assertion line is null until a runner records it; `exit` (exit code / signal / timeout) is always recorded.
        firstLine: text(detail.firstLine),
        exit: text(detail.exit),
        firstSeenSha: before.get(test)?.firstSeenSha || sha,
      });
    }
  }
  return { schema: SCHEMA, sha, coverageComplete: hasFullCoverage(results), entries: [...entries.values()].sort((a, b) => a.test.localeCompare(b.test)) };
}

// Pure: compare two open lists by test name. A missing baseline compares nothing (everything is just "open").
export function compareOpenLists(current, baseline) {
  if (!isBaseline(baseline)) {
    return { baselineAvailable: false, coverageComplete: current.coverageComplete, added: [], kept: current.entries, resolved: [] };
  }
  const now = new Set(current.entries.map(entry => entry.test));
  const before = new Set(baseline.entries.map(entry => entry.test));
  return {
    baselineAvailable: true,
    coverageComplete: current.coverageComplete,
    added: current.entries.filter(entry => !before.has(entry.test)),
    kept: current.entries.filter(entry => before.has(entry.test)),
    resolved: current.coverageComplete ? baseline.entries.filter(entry => !now.has(entry.test)) : [],
  };
}

const cell = value => String(value ?? '').replace(/\|/g, '\\|').replace(/\r?\n/g, ' ').slice(0, 200);
const short = sha => (sha ? String(sha).slice(0, 10) : '');
function table(title, rows, links = new Map()) {
  const out = [`#### ${title}: ${rows.length}`];
  if (!rows.length) return [...out, '', '(none)', ''];
  out.push('', '| test | first failing line | exit | first seen | shard |', '| --- | --- | --- | --- | --- |');
  for (const row of rows) out.push(`| ${cell(row.test)} | ${cell(row.firstLine)} | ${cell(row.exit)} | ${cell(short(row.firstSeenSha))} | ${links.has(row.shard) ? `[${cell(row.shard)}](${links.get(row.shard)})` : cell(row.shard)} |`);
  return [...out, ''];
}

// Current-attempt metadata only: reject incomplete, ambiguous or foreign job links.
export function shardJobLinks(payload, { server, repository, runId } = {}) {
  if (!payload || !Array.isArray(payload.jobs) || payload.total_count !== payload.jobs.length ||
      !/^\d+$/.test(String(runId || '')) || !/^[\w.-]+\/[\w.-]+$/.test(repository || '')) return new Map();
  let origin;
  try { const u = new URL(server); if (u.protocol !== 'https:' || u.pathname !== '/' || u.search || u.hash || u.username || u.password) return new Map(); origin = u.origin; }
  catch { return new Map(); }
  const candidates = new Map();
  for (const job of payload.jobs) {
    if (!job || typeof job !== 'object' || Array.isArray(job)) continue;
    const m = /^test \(shard ([1-5])\/5\)$/.exec(job.name || '');
    if (!m) continue;
    const n = Number(m[1]);
    const jobs = candidates.get(n) || []; jobs.push(job); candidates.set(n, jobs);
  }
  const result = new Map();
  for (const [n, jobs] of candidates) {
    if (jobs.length !== 1) continue;
    const job = jobs[0];
    if (String(job.run_id) !== String(runId) || !/^\d+$/.test(String(job.id || '')) || job.status !== 'completed') continue;
    const expected = `${origin}/${repository}/actions/runs/${runId}/job/${job.id}`;
    if (job.html_url === expected) result.set(n, expected);
  }
  return result;
}

// Pure: markdown summary with the three tables (or one table when there is no baseline).
export function renderMarkdown(comparison, { sha = null, baselineSha = null, jobLinks = new Map() } = {}) {
  const lines = [`### test OPEN list${sha ? ` @ ${short(sha)}` : ''} (report only, never blocks)`, ''];
  if (!comparison.coverageComplete) lines.push('Coverage is partial. Resolution was not assessed.', '');
  if (!comparison.baselineAvailable) {
    lines.push('No previous main open list was available; this run\'s failures are listed without comparison.', '');
    lines.push(...table('Open', comparison.kept, jobLinks));
  } else {
    lines.push(`Compared with the latest main list${baselineSha ? ` @ ${short(baselineSha)}` : ''}.`, '');
    lines.push(...table('New', comparison.added, jobLinks), ...table('Still open', comparison.kept, jobLinks));
    if (comparison.coverageComplete) lines.push(...table('Resolved', comparison.resolved));
  }
  return lines.join('\n') + '\n';
}

function readJson(file) {
  try { return file && fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, 'utf8')) : null; } catch { return null; }
}

function main(args) {
  const option = name => { const at = args.indexOf(name); return at >= 0 ? args[at + 1] : undefined; };
  const dir = option('--dir');
  const sha = option('--sha') || process.env.GITHUB_SHA || null;
  const baseline = readJson(option('--baseline'));
  const current = buildOpenList({ results: dir ? readShardResults(dir) : [], sha, baseline });
  const comparison = compareOpenLists(current, baseline);
  const jobLinks = shardJobLinks(readJson(option('--jobs')), { server: process.env.GITHUB_SERVER_URL, repository: process.env.GITHUB_REPOSITORY, runId: process.env.GITHUB_RUN_ID });
  const markdown = renderMarkdown(comparison, { sha, baselineSha: baseline?.sha, jobLinks });
  const out = option('--out');
  if (out && (!args.includes('--complete-only') || current.coverageComplete)) {
    fs.mkdirSync(path.dirname(path.resolve(out)), { recursive: true });
    fs.writeFileSync(out, JSON.stringify(current, null, 1) + '\n');
  }
  const md = option('--markdown');
  if (md) { fs.mkdirSync(path.dirname(path.resolve(md)), { recursive: true }); fs.writeFileSync(md, markdown); }
  const summary = option('--summary') || process.env.GITHUB_STEP_SUMMARY;
  if (summary) fs.appendFileSync(summary, markdown);
  process.stdout.write(markdown);
  if (args.includes('--warn-new') && comparison.baselineAvailable) {
    for (const entry of comparison.added) console.log(`::warning title=New test failure (not on main)::${entry.test}${entry.firstLine || entry.exit ? ' - ' + (entry.firstLine || entry.exit) : ''}`);
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) {
  try { main(process.argv.slice(2)); } catch (error) { console.log(`::warning title=test open list::could not build the open list: ${error.message}`); }
  process.exitCode = 0;
}
