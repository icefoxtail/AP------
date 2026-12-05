import fs from 'node:fs';
import path from 'node:path';
import { randomUUID } from 'node:crypto';
import { isDeepStrictEqual } from 'node:util';
import { fileURLToPath } from 'node:url';
import { inside } from '../archive/tools/archive-codex-artifact-io.mjs';
import { FACETS, compared, git, inspectRow, ledgerName, makeReader, resolveRevision, scanCurrent, sourcePath, validUid } from './uid-review/data.mjs';
import { legacyPasses } from './uid-review/migration.mjs';

const STAGES = { R1: ['item', 'meta'], R2: ['solution'], R3: ['svg'], all: FACETS };
const REASONS = ['NEW', 'CHANGED', 'DEPENDENCY', 'MISSING_EVIDENCE', 'MANUAL'];
const CONTRACT = 'review/required_evidence.json';
const text = value => typeof value === 'string' && value.trim().length > 0;
const key = (uid, facet) => uid + '/' + facet;
const parse = file => JSON.parse(fs.readFileSync(file, 'utf8').replace(/^\uFEFF/, ''));
function read(file) {
  try { return parse(file); }
  catch (error) { if (error.code !== 'ENOENT') throw error; }
  return null;
}

function put(file, value) {
  const temporary = file + '.' + randomUUID() + '.tmp';
  fs.mkdirSync(path.dirname(file), { recursive: true });
  try {
    fs.writeFileSync(temporary, JSON.stringify(value, null, 2) + '\n', { flag: 'wx' });
    fs.renameSync(temporary, file);
  } finally {
    if (fs.existsSync(temporary)) fs.unlinkSync(temporary);
  }
}

function locked(folder, action) {
  fs.mkdirSync(folder, { recursive: true });
  const lock = path.join(folder, '.writer');
  try { fs.mkdirSync(lock); }
  catch (error) { if (error.code === 'EEXIST') throw new Error('REVIEW_WRITER_BUSY: ' + folder); throw error; }
  try { return action(); }
  finally { fs.rmdirSync(lock); }
}

export function environment(root, ledgerDir) {
  root = fs.realpathSync(root);
  const dir = inside(root, 'review');
  const configured = ledgerDir || git(root, ['config', '--local', '--get', 'apmath.uidReviewLedger'], { optional: true })?.toString('utf8').trim();
  const common = configured ? null : git(root, ['rev-parse', '--path-format=absolute', '--git-common-dir'],
    { optional: true })?.toString('utf8').trim();
  const localShared = common && path.join(common, 'apmath', 'uid-review', 'review', 'ledger');
  const ledger = configured ? path.resolve(root, configured)
    : localShared && fs.existsSync(localShared) ? localShared : inside(root, 'review/ledger');
  const contract = parse(inside(root, CONTRACT));
  const names = FACETS.flatMap(facet => contract.facets?.[facet] ?? []);
  if (!text(contract.rule) || FACETS.some(facet => !Array.isArray(contract.facets?.[facet])
      || !contract.facets[facet].length || new Set(contract.facets[facet]).size !== contract.facets[facet].length)
      || names.some(kind => !text(kind))) throw new Error('INVALID_REQUIRED_EVIDENCE');
  return { root, dir, ledger, contract, state: inside(root, 'review/.state'), queue: inside(root, 'review/queue.json') };
}

function readLedger(env, uid) {
  const value = read(path.join(env.ledger, ledgerName(uid)));
  if (!value) return { uid, facets: {} };
  if (value.uid !== uid || !value.facets || typeof value.facets !== 'object') throw new Error('INVALID_LEDGER_UID: ' + uid);
  return value;
}

function previousReader(env) {
  const readers = new Map(), views = new Map();
  return function previous(uid, facet, basis) {
    if (!basis) return null;
    if (Object.hasOwn(basis, 'snapshot')) return basis.snapshot;
    if (!text(basis.revision) || !text(basis.source)) return null;
    const source = sourcePath(basis.source);
    const cacheKey = basis.revision + '/' + source + '/' + uid;
    if (!views.has(cacheKey)) {
      try {
        if (!readers.has(basis.revision)) readers.set(basis.revision, makeReader(env.root, basis.revision));
        const reader = readers.get(basis.revision);
        const rows = reader.exam(source).rows.filter(row => row.uid === uid);
        const old = rows.length === 1 ? inspectRow(reader, rows[0]) : null;
        views.set(cacheKey, old && old.issues.length === 0 ? old : null);
      } catch {
        views.set(cacheKey, null);
      }
    }
    const view = views.get(cacheKey);
    return view ? compared(view, facet) : null;
  };
}

function makeBasis(env, view, facet, revision, previous) {
  const current = compared(view, facet);
  const basis = { revision, source: view.row.source };
  return revision && isDeepStrictEqual(previous(view.row.uid, facet, basis), current) ? basis : { snapshot: current };
}

function requiredEvidence(env, facet, roles) {
  const all = env.contract.facets[facet];
  if (facet !== 'svg') return all;
  return roles.length ? all.filter(kind => roles.some(role => kind.startsWith(role + '_'))) : ['visual_exempt'];
}

function svgScope(before, current, reason, allRoles) {
  if (reason !== 'CHANGED' || !isDeepStrictEqual(before.item, current.item)) return allRoles;
  return allRoles.filter(role => !isDeepStrictEqual(before.own[role], current.own[role])
    || role === 'solution' && !isDeepStrictEqual(before.own.solutionPictures, current.own.solutionPictures));
}

function reportFor(rows, reused, outside) {
  const reasons = Object.fromEntries(REASONS.map(reason => [reason, 0]));
  for (const row of rows) reasons[row.reason]++;
  return { total: rows.length, reasons, PASS: 0, FAIL: 0, reused, outside };
}

function entryName(uid, facet) {
  return ledgerName(uid).slice(0, -5) + '-' + facet + '.json';
}

function publicEntry(run, uid, facet) {
  return 'bundle/' + run + '/' + entryName(uid, facet);
}

function copyAssets(env, run, files) {
  return files.map(asset => {
    const relative = 'bundle/' + run + '/media/' + asset.path.slice('archive/'.length);
    const file = inside(env.root, 'review/' + relative);
    fs.mkdirSync(path.dirname(file), { recursive: true });
    if (!fs.existsSync(file)) fs.writeFileSync(file, asset.bytes, { flag: 'wx' });
    return { ref: asset.path.slice('archive/'.length), file: relative };
  });
}

function emitBundle(env, run, entry, view, waitForFreeze) {
  const { uid, facet, reason, missing } = entry;
  const base = { uid, facet, reason, missingEvidence: missing, source: view.row.source, number: view.row.number };
  const { item, solution, meta } = view.facets;
  const assets = list => copyAssets(env, run, list);
  let contents;
  if (reason === 'MISSING_EVIDENCE') {
    contents = { ...base, previousEvidence: entry.previousEvidence ?? {},
      ...(facet === 'svg' && { roles: entry.roles,
        assets: assets([...view.problemAssets, ...(entry.roles.includes('solution') ? view.solutionAssets : [])]) }) };
  } else if (facet === 'item') {
    contents = { ...base, student: item.student, shared: item.shared, assets: assets(view.problemAssets) };
  } else if (facet === 'solution') {
    const { media, ...explanation } = solution;
    contents = { ...base, student: item.student, shared: item.shared, answer: item.answer,
      explanation, pictureSettings: view.facets.svg.solutionPictures, assets: assets([...view.problemAssets, ...view.solutionAssets]) };
  } else if (facet === 'svg') {
    const solutionRole = entry.roles.includes('solution');
    contents = { ...base, roles: entry.roles, student: item.student, shared: item.shared, answer: item.answer,
      ...(solutionRole && { explanation: Object.fromEntries(Object.entries(solution).filter(([field]) => field !== 'media')),
        pictureSettings: view.facets.svg.solutionPictures }),
      assets: assets([...view.problemAssets, ...(solutionRole ? view.solutionAssets : [])]) };
  } else if (facet === 'meta' && !waitForFreeze) {
    const { media, ...explanation } = solution;
    contents = { ...base, student: item.student, shared: item.shared, answer: item.answer,
      explanation, meta, assets: assets([...view.problemAssets, ...view.solutionAssets]) };
  }
  if (contents) put(inside(env.root, 'review/' + entry.file), contents);
}

function discardRun(env, run) {
  if (typeof run !== 'string' || !/^[a-f0-9-]{36}$/u.test(run)) return;
  for (const parent of ['review/bundle', 'review/.state']) {
    const dir = inside(env.root, parent + '/' + run);
    if (!fs.existsSync(dir)) continue;
    const safe = inside(env.root, parent);
    const resolved = fs.realpathSync(dir);
    if (path.dirname(resolved) !== fs.realpathSync(safe) || path.basename(resolved) !== run) {
      throw new Error('INVALID_REVIEW_RUN_DIRECTORY');
    }
    fs.rmSync(resolved, { recursive: true, force: true });
  }
}

function technicalReport(scan, reports = []) {
  const issues = [...scan.errors];
  let checked = 0;
  for (const report of reports) {
    if (report?.schemaVersion !== 'JS_ARCHIVE_CODEX_MACHINE_CAPTURE_V1' || !Array.isArray(report.cases)) {
      throw new Error('OFFICIAL_MACHINE_CAPTURE_REQUIRED');
    }
    const source = report.loadedJs?.path && sourcePath(report.loadedJs.path);
    if (source && !scan.rows.some(view => view.row.source === source)) throw new Error('RENDER_SOURCE_OUTSIDE_SCOPE: ' + source);
    const failed = report.cases.filter(entry => entry.mechanicalStatus !== 'PASS');
    if (source && report.status === 'CAPTURED_REVIEW_REQUIRED' && !failed.length && report.cases.length) {
      checked++;
      continue;
    }
    const cause = report.blocker?.reason;
    const badAsset = /^ASSET_DECODE_FAILED:(.+)$/u.exec(cause ?? '')?.[1];
    const issuesAt = scan.rows.filter(view => view.row.source === source && badAsset &&
      [...view.problemAssets, ...view.solutionAssets].some(asset => '/' + asset.path === decodeURI(badAsset)));
    if (issuesAt.length) {
      for (const { row } of issuesAt) issues.push({ source, uid: row.uid, number: row.number, code: 'RENDER', detail: cause });
    } else {
      // A page/global error carries no UID unless the renderer gave one. Never turn it into a content queue.
      issues.push({ source: source ?? null, code: 'RENDER_UNLOCATED',
        detail: cause ?? (failed.map(entry => entry.id).join(', ') || report.status || 'unknown') });
    }
  }
  const render = issues.some(issue => issue.code.startsWith('RENDER')) ? 'FAIL'
    : checked ? 'PASS_FOR_CAPTURED_SOURCES' : 'NOT_RUN';
  return { issues, render };
}

export function generateQueue(env, { sources, stage = 'all', manual = [], renderReports = [] }) {
  if (!Array.isArray(STAGES[stage])) throw new Error('INVALID_REVIEW_STAGE');
  const scope = [...new Set(sources.map(sourcePath))].sort();
  if (!scope.length) throw new Error('ASSIGNED_SOURCE_REQUIRED');
  if (!Array.isArray(manual) || manual.some(entry => !validUid(entry?.uid) || !FACETS.includes(entry.facet))) throw new Error('INVALID_MANUAL_SCOPE');
  const manualKeys = new Set(manual.map(entry => key(entry.uid, entry.facet)));
  return locked(env.ledger, () => {
    const reader = makeReader(env.root);
    const scan = scanCurrent(reader, scope);
    const structure = technicalReport(scan, renderReports);
    const errors = structure.issues;
    const bad = new Set(errors.map(issue => issue.uid).filter(Boolean));
    const previous = previousReader(env);
    const run = randomUUID();
    const rows = [], snapshots = {}, debt = [];
    const byUid = new Map(scan.rows.map(view => [view.row.uid, view]));
    const outside = manual.filter(entry => !byUid.has(entry.uid) || bad.has(entry.uid) || !STAGES[stage].includes(entry.facet))
      .map(entry => ({ ...entry, code: 'MANUAL_TARGET_UNAVAILABLE' }));
    let reused = 0;
    for (const view of scan.rows) {
      const { uid, source, number } = view.row;
      if (bad.has(uid)) continue;
      const document = readLedger(env, uid);
      for (const facet of STAGES[stage]) {
        const prior = document.facets[facet];
        const explicit = manualKeys.has(key(uid, facet));
        if (facet === 'svg' && !explicit && !view.svgRoles.length && !prior) continue;
        const before = prior?.result === 'PASS' ? previous(uid, facet, prior.basis) : null;
        const current = compared(view, facet);
        const allRoles = facet === 'svg' ? ['problem', 'solution'].filter(role =>
          view.svgRoles.includes(role) || before?.own?.[role] && Object.keys(before.own[role]).length > 0) : [];
        if (facet === 'svg' && !explicit && !allRoles.length && before) { reused++; continue; }
        const currentRequirements = requiredEvidence(env, facet, allRoles);
        const originalRequirements = prior?.required ?? currentRequirements;
        const missing = currentRequirements.filter(kind => originalRequirements.includes(kind) && !text(prior?.evidence?.[kind]));
        let reason;
        if (explicit) reason = 'MANUAL';
        else if (prior?.result !== 'PASS') reason = 'NEW';
        else if (!before) {
          debt.push({ uid, facet, code: 'BASELINE_UNAVAILABLE' });
          continue;
        } else if (!isDeepStrictEqual(before.own, current.own)) reason = 'CHANGED';
        else if (!isDeepStrictEqual(before.item, current.item)) reason = 'DEPENDENCY';
        else if (missing.length && (!prior.baseline || prior.partial)) reason = 'MISSING_EVIDENCE';
        else { reused++; continue; }
        const file = publicEntry(run, uid, facet);
        const roles = facet !== 'svg' ? [] : reason === 'MISSING_EVIDENCE'
          ? allRoles.filter(role => missing.some(kind => kind.startsWith(role + '_')))
          : svgScope(before, current, reason, allRoles);
        const entry = { uid, facet, reason, source, number, file, ...(facet === 'svg' && { roles }),
          missing: reason === 'MISSING_EVIDENCE' ? missing : [], ...(reason === 'MISSING_EVIDENCE' && { previousEvidence: prior.evidence }) };
        rows.push(entry);
        snapshots[key(uid, facet)] = { input: current, prior: prior ?? null };
      }
    }
    const itemBlind = new Set(rows.filter(row => row.facet === 'item' && row.reason !== 'MISSING_EVIDENCE').map(row => row.uid));
    const oldQueue = read(env.queue);
    try {
      for (const entry of rows) {
        const waitForFreeze = stage === 'R1' && entry.facet === 'meta' && itemBlind.has(entry.uid) && entry.reason !== 'MISSING_EVIDENCE';
        if (waitForFreeze) entry.requiresFreeze = true;
        emitBundle(env, run, entry, byUid.get(entry.uid), waitForFreeze);
      }
      if (rows.length) put(path.join(env.state, run, 'input.json'), snapshots);
      const result = { run, stage, rule: env.contract.rule, sources: scope, rows,
        structure,
        evidenceDebt: debt, summary: reportFor(rows, reused, outside) };
      put(env.queue, result);
      if (oldQueue?.run !== run) discardRun(env, oldQueue?.run);
      return result;
    } catch (error) {
      if (read(env.queue)?.run !== run) discardRun(env, run);
      throw error;
    }
  });
}

function active(env, run) {
  const queue = read(env.queue);
  if (!run || !queue || queue.run !== run || !queue.rows?.length) throw new Error('ACTIVE_QUEUE_REQUIRED');
  if (queue.rule !== env.contract.rule) throw new Error('RERUN_QUEUE_FOR_CURRENT_EVIDENCE_CONTRACT');
  return { queue, inputs: parse(path.join(env.state, run, 'input.json')) };
}

function currentView(reader, entry, inputs) {
  const candidates = reader.exam(entry.source).rows.filter(row => row.uid === entry.uid);
  if (candidates.length !== 1) throw new Error('REVIEW_UID_NO_LONGER_UNIQUE: ' + entry.uid);
  const view = inspectRow(reader, candidates[0]);
  if (view.issues.length || !isDeepStrictEqual(compared(view, entry.facet), inputs[key(entry.uid, entry.facet)].input)) {
    throw new Error('REVIEW_INPUT_CHANGED: ' + entry.uid + ' ' + entry.facet);
  }
  return view;
}

function entriesFor(queue, uid, facet) {
  const row = queue.rows.find(row => row.uid === uid && row.facet === facet);
  if (!row || row.result) throw new Error('RECORD_OUTSIDE_QUEUE: ' + uid + ' ' + facet);
  return row;
}

const freezePath = (env, run, uid) => path.join(env.ledger, '.proofs', run, ledgerName(uid));

export function freezeAnswer(env, run, { uid, answer, reasoning, assets = [] }) {
  return locked(env.ledger, () => {
    if (!validUid(uid) || !text(reasoning) || answer == null || (typeof answer === 'string' && !text(answer))
        || !Array.isArray(assets)) throw new Error('INDEPENDENT_ANSWER_AND_ASSET_READ_REQUIRED');
    const { queue, inputs } = active(env, run);
    const item = entriesFor(queue, uid, 'item');
    if (item.reason === 'MISSING_EVIDENCE') throw new Error('MISSING_EVIDENCE_ONLY');
    const reader = makeReader(env.root);
    const view = currentView(reader, item, inputs);
    const missing = view.problemAssets.filter(asset => !assets.includes(asset.path.slice('archive/'.length)));
    if (missing.length) throw new Error('UNREAD_STUDENT_ASSET: ' + missing[0].path);
    const given = freezePath(env, run, uid);
    const existing = read(given);
    if (existing && !isDeepStrictEqual({ answer: existing.answer, reasoning: existing.reasoning, assets: existing.assets },
      { answer, reasoning, assets })) throw new Error('BLIND_ANSWER_ALREADY_FROZEN');
    if (!existing) put(given, { uid, answer, reasoning, assets, at: new Date().toISOString() });
    const file = publicEntry(run, uid, 'answer');
    put(inside(env.root, 'review/' + file), { uid, answer: view.facets.item.answer });
    const meta = queue.rows.find(row => row.uid === uid && row.facet === 'meta' && row.requiresFreeze);
    if (meta) emitBundle(env, run, meta, currentView(reader, meta, inputs), false);
    return { uid, file, evidence: { blind_answer: given } };
  });
}

export function recordResults(env, { run, results }) {
  if (!Array.isArray(results) || !results.length) throw new Error('RESULTS_REQUIRED');
  return locked(env.ledger, () => {
    const { queue, inputs } = active(env, run);
    const reader = makeReader(env.root);
    const revision = resolveRevision(env.root, 'HEAD', true);
    const previous = previousReader(env), pending = new Map(), seen = new Set(), changes = [];
    for (const result of results) {
      const { uid, facet, result: verdict, evidence: given = {}, note } = result ?? {};
      const row = entriesFor(queue, uid, facet);
      const id = key(uid, facet);
      if (seen.has(id) || !['PASS', 'FAIL'].includes(verdict)) throw new Error('INVALID_RESULT: ' + id);
      if (!given || typeof given !== 'object' || Array.isArray(given)
          || Object.entries(given).some(([kind, ref]) => !env.contract.facets[facet].includes(kind) || !text(ref))) {
        throw new Error('UNKNOWN_OR_EMPTY_EVIDENCE: ' + id);
      }
      if (verdict === 'FAIL' && !text(note)) throw new Error('FAIL_REASON_REQUIRED: ' + id);
      const view = currentView(reader, row, inputs);
      const ledger = pending.get(uid) ?? readLedger(env, uid);
      const prior = ledger.facets[facet];
      if (!isDeepStrictEqual(prior ?? null, inputs[id].prior)) throw new Error('REVIEW_LEDGER_CHANGED: ' + id);
      if (row.reason === 'MISSING_EVIDENCE' && (prior?.result !== 'PASS'
          || !isDeepStrictEqual(previous(uid, facet, prior.basis), compared(view, facet)))) {
        throw new Error('REVIEW_LEDGER_CHANGED: ' + id);
      }
      if (row.reason === 'MISSING_EVIDENCE' && Object.keys(given).some(kind => !row.missing.includes(kind))) {
        throw new Error('ONLY_MISSING_EVIDENCE_ALLOWED: ' + id);
      }
      const needs = row.reason === 'MISSING_EVIDENCE' ? row.missing : requiredEvidence(env, facet, row.roles);
      if (Object.keys(given).some(kind => !needs.includes(kind))) throw new Error('EVIDENCE_OUTSIDE_ASSIGNMENT: ' + id);
      const keep = facet === 'svg' || row.reason === 'MISSING_EVIDENCE' ? prior?.evidence ?? {} : {};
      const evidence = { ...keep, ...given };
      if (verdict === 'PASS' && facet === 'item' && row.reason !== 'MISSING_EVIDENCE') {
        const proof = freezePath(env, run, uid);
        if (!read(proof)) throw new Error('BLIND_ANSWER_FREEZE_REQUIRED: ' + uid);
        evidence.blind_answer ??= proof;
      }
      if (verdict === 'PASS' && row.requiresFreeze && !read(freezePath(env, run, uid))) throw new Error('BLIND_ANSWER_FREEZE_REQUIRED: ' + uid);
      const required = verdict === 'PASS' && needs.every(kind => text(row.reason === 'MISSING_EVIDENCE' || kind === 'blind_answer' ? evidence[kind] : given[kind]));
      if (verdict === 'PASS' && !required) throw new Error('REQUIRED_EVIDENCE_MISSING: ' + id);
      const requiredKinds = [...new Set([...(prior?.required ?? Object.keys(keep)), ...needs])];
      ledger.facets[facet] = { result: verdict, evidence, note: note ?? null, required: requiredKinds,
        basis: makeBasis(env, view, facet, revision, previous), rule: env.contract.rule, at: new Date().toISOString() };
      pending.set(uid, ledger);
      changes.push({ row, verdict });
      seen.add(id);
    }
    for (const [uid, doc] of pending) put(path.join(env.ledger, ledgerName(uid)), doc);
    for (const { row, verdict } of changes) {
      row.result = verdict;
      queue.summary[verdict]++;
    }
    put(env.queue, queue);
    return queue.summary;
  });
}

export function migrate(env, { sources, input = [], existing = false, dryRun = false }) {
  return locked(env.ledger, () => {
    const current = makeReader(env.root);
    const previous = previousReader(env);
    const revision = resolveRevision(env.root, 'HEAD', true);
    const trackedInputs = ['archive/exams', 'archive/assets', 'archive/data/question-metadata/v1', 'archive/data/question_identity_map.json'];
    const committed = revision && git(env.root, ['status', '--porcelain', '-z', '--untracked-files=all', '--', ...trackedInputs]).length === 0;
    const candidates = legacyPasses({ root: env.root, current, sources, input, existing });
    const counts = { imported: 0, baseline: 0, partial: 0, preserved: 0, unresolved: candidates.unresolved };
    const pending = new Map();
    const historical = new Map(), resolvedRevisions = new Map();
    for (const claim of candidates.rows) {
      const { uid, facet, evidence, source, approvedRevision } = claim;
      if (!validUid(uid) || !FACETS.includes(facet) || !evidence || !Object.values(evidence).some(text)) {
        throw new Error('INVALID_LEGACY_PASS: ' + uid + ' ' + facet + ' ' + source);
      }
      const ledger = pending.get(uid) ?? readLedger(env, uid);
      if (ledger.facets[facet]) { counts.preserved++; continue; }
      let basis, baseline = false;
      if (claim.approvedBasis) {
        basis = claim.approvedBasis;
        baseline = claim.currentAssetBaseline === true;
      } else if (approvedRevision) {
        if (!resolvedRevisions.has(approvedRevision)) resolvedRevisions.set(approvedRevision, resolveRevision(env.root, approvedRevision, true));
        const ref = resolvedRevisions.get(approvedRevision);
        if (!ref) { counts.unresolved.push({ uid, facet, code: 'KNOWN_REVISION_UNAVAILABLE' }); continue; }
        basis = { revision: ref, source };
        if (!previous(uid, facet, basis)) { counts.unresolved.push({ uid, facet, code: 'KNOWN_REVISION_UID_UNAVAILABLE' }); continue; }
      } else {
        if (!historical.has(source)) historical.set(source, new Map(current.exam(source).rows.map(row => [row.uid, row])));
        const row = historical.get(source).get(uid);
        const view = row && inspectRow(current, row);
        if (!view || view.issues.length) { counts.unresolved.push({ uid, facet, code: 'BASELINE_INPUT_UNAVAILABLE' }); continue; }
        basis = committed ? { revision, source } : makeBasis(env, view, facet, revision, previous);
        baseline = true;
      }
      ledger.facets[facet] = { result: 'PASS', evidence, basis, required: [...env.contract.facets[facet]],
        ...(baseline && { baseline: true }), ...(claim.partial && { partial: true }),
        rule: claim.rule ?? 'legacy', at: claim.at ?? null };
      pending.set(uid, ledger);
      counts.imported++;
      if (baseline) counts.baseline++;
      if (claim.partial) counts.partial++;
    }
    if (!dryRun) for (const [uid, doc] of pending) put(path.join(env.ledger, ledgerName(uid)), doc);
    return counts;
  });
}

function main(argv) {
  const [command, ...flags] = argv;
  const options = { sources: [], renderReports: [] }, booleans = new Set(['--existing', '--dry-run']);
  const args = new Set(['--root', '--ledger', '--source', '--stage', '--manual', '--render-report', '--run', '--input']);
  while (flags.length) {
    const flag = flags.shift();
    if (booleans.has(flag)) options[flag.slice(2)] = true;
    else {
      if (!args.has(flag) || !flags.length || flags[0].startsWith('--')) throw new Error('INVALID_ARGUMENT: ' + flag);
      const value = flags.shift();
      if (flag === '--source') options.sources.push(value);
      else if (flag === '--render-report') options.renderReports.push(parse(value));
      else options[flag.slice(2)] = value;
    }
  }
  const env = environment(options.root ?? process.cwd(), options.ledger ?? process.env.APMATH_UID_REVIEW_LEDGER);
  if (command === 'queue' || command === 'check') {
    if (command === 'check') {
      if (!options.sources.length) throw new Error('ASSIGNED_SOURCE_REQUIRED');
      const report = technicalReport(scanCurrent(makeReader(env.root), options.sources.map(sourcePath)), options.renderReports);
      console.log(JSON.stringify(report));
      if (report.issues.length) process.exitCode = 1;
    } else {
      const queue = generateQueue(env, { sources: options.sources, stage: options.stage, renderReports: options.renderReports,
        manual: options.manual ? parse(options.manual) : [] });
      if (!queue.rows.length) console.log('검수 대상 0건');
      console.log(JSON.stringify({ run: queue.run, queue: 'review/queue.json', ...queue.summary,
        issues: queue.structure.issues.length, evidenceDebt: queue.evidenceDebt.length }));
    }
  } else if (command === 'record') {
    console.log(JSON.stringify(recordResults(env, parse(options.input))));
  } else if (command === 'freeze') {
    console.log(JSON.stringify(freezeAnswer(env, options.run, parse(options.input))));
  } else if (command === 'migrate') {
    console.log(JSON.stringify(migrate(env, { sources: options.sources, existing: options.existing,
      input: options.input ? parse(options.input) : [], dryRun: options['dry-run'] }), null, 2));
  } else throw new Error('usage: node tools/uid-review.mjs queue|check|freeze|record|migrate [--source archive/exams/…js]');
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try { main(process.argv.slice(2)); }
  catch (error) { console.error(error.message); process.exitCode = 1; }
}
