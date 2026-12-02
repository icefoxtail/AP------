import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { isDeepStrictEqual } from 'node:util';
import canonical from '../../archive/archive2-canonical.js';
import archiveCore from '../../archive/archive2-core.js';
import { runArchiveUidShadow } from './archive-uid-sync-shadow.mjs';

export const PILOT_SOURCE = 'similar/high/h1/2final/24_강남여고_2학기_기말_고1_유사.js';
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const UID = /^qid_v1_[a-f0-9]{64}$/;
const LOCATION = ['sourceOrdinal', 'sourceQuestionNo'];
const PT_TPL = ['problemTypeKey', 'templateKey'];
const CATALOG_META = [...PT_TPL, 'difficultyBucket'];
const SLOT_FIELDS = ['given', 'goal', 'method', 'condition'];

const SOURCE_PATH = 'archive/exams/' + PILOT_SOURCE;
const COMPACT_PATH = 'archive/data/item-4slot/' + PILOT_SOURCE.replace(/\.js$/, '.4slot.json');

function git(root, ...args) {
  return execFileSync('git', args, { cwd: root, maxBuffer: 128 * 1024 * 1024, stdio: ['ignore', 'pipe', 'pipe'] });
}

const fromGit = (root, sha, file) => JSON.parse(git(root, 'show', sha + ':' + file).toString('utf8'));
const sha256 = bytes => createHash('sha256').update(bytes).digest('hex');

function blob(root, sha, file) {
  const oid = git(root, '--literal-pathspecs', 'ls-tree', '-z', sha, '--', file).toString('utf8')
    .match(/^100(?:644|755) blob ([a-f0-9]{40})\t/)?.[1];
  return oid ? { oid, bytes: git(root, 'cat-file', 'blob', oid) } : null;
}

function inputEvidence(expected, recorded) {
  return {
    expected: expected ?? null,
    recorded: recorded ?? null,
    status: !expected || !recorded ? 'unavailable' : expected === recorded ? 'matches' : 'differs',
  };
}

function canonicalOutputs(root, sha) {
  const identity = fromGit(root, sha, 'archive/data/question_identity_map.json');
  const catalog = canonical.decodeCatalog(fromGit(root, sha, 'archive/data/archive2-catalog.json'));
  const fourSlot = fromGit(root, sha, 'archive/data/item-4slot-index.json');
  const source = blob(root, sha, SOURCE_PATH);
  const compact = blob(root, sha, COMPACT_PATH);
  const catalogSource = catalog.sourceHashes?.find(([file]) => canonical.normalizeFile(file) === PILOT_SOURCE)?.[1];
  const registeredSlots = fourSlot.files?.find(row => row.path === COMPACT_PATH);
  const normalizedSource = source?.bytes.toString('utf8').replace(/^\uFEFF/, '').replaceAll('\r\n', '\n');
  return {
    enrolled: identity.explicitSourceFiles?.includes(PILOT_SOURCE) ?? false,
    identity: identity.records.filter(row => canonical.normalizeFile(row.sourceArchiveFile) === PILOT_SOURCE),
    catalog: catalog.records.filter(row => canonical.normalizeFile(row.sourceFile) === PILOT_SOURCE),
    fourSlot: fourSlot.records.filter(row => canonical.normalizeFile(row.sourceArchiveFile) === PILOT_SOURCE),
    inputEvidence: {
      catalogSource: inputEvidence(source && sha256(normalizedSource), catalogSource),
      fourSlotSource: inputEvidence(source?.oid, registeredSlots?.currentSourceBlobSha),
      fourSlotCompact: inputEvidence(compact && sha256(compact.bytes), registeredSlots?.compactSha256),
    },
  };
}

function index(rows) {
  const byUid = new Map();
  const duplicateUids = new Set();
  let invalidUids = 0;
  for (const row of rows) {
    const uid = row.questionUid;
    if (!UID.test(uid ?? '')) invalidUids += 1;
    else if (byUid.has(uid)) duplicateUids.add(uid);
    else byUid.set(uid, row);
  }
  return { byUid, duplicateUids: [...duplicateUids].sort(), invalidUids };
}

function compare(left, right, fields, applicable = () => true) {
  const a = index(left);
  const b = index(right);
  const leftOnly = [...a.byUid.keys()].filter(uid => !b.byUid.has(uid)).sort();
  const rightOnly = [...b.byUid.keys()].filter(uid => !a.byUid.has(uid)).sort();
  const differences = [];
  let compared = 0;
  for (const [uid, row] of a.byUid) {
    if (!b.byUid.has(uid) || a.duplicateUids.includes(uid) || b.duplicateUids.includes(uid)) continue;
    compared += 1;
    const other = b.byUid.get(uid);
    const changed = fields.filter(field => {
      if (!applicable(row, field)) return false;
      if (field === 'sourceQuestionNo') return String(row[field] ?? '') !== String(other[field] ?? '');
      return !isDeepStrictEqual(row[field] ?? null, other[field] ?? null);
    });
    if (changed.length) differences.push({ questionUid: uid, fields: changed });
  }
  return {
    leftRows: left.length, rightRows: right.length, compared, leftOnly, rightOnly, differences,
    leftDuplicateUids: a.duplicateUids, rightDuplicateUids: b.duplicateUids,
    leftInvalidUids: a.invalidUids, rightInvalidUids: b.invalidUids,
  };
}

export function comparePilotRows(entry, outputs) {
  const rows = entry?.rows ?? [];
  const withMeta = rows.map(row => ({ ...row.metadata, ...row }));
  const compactRows = rows.filter(row => row.compact).map(row => ({ ...row.compact, questionUid: row.questionUid }));
  const shadowSearch = rows.map(row => ({
    questionUid: row.questionUid, metadata: row.metadata,
    ...Object.fromEntries(PT_TPL.map(field => [field, String(row.metadata?.[field] ?? '').trim()])),
  }));
  const catalogSearch = outputs.catalog.map(row => {
    const { pt = '', tpl = '' } = archiveCore.metaFacetsOf(row) ?? {};
    return { questionUid: row.questionUid, problemTypeKey: pt, templateKey: tpl };
  });
  return {
    identity: compare(rows, outputs.identity, LOCATION),
    catalog: compare(withMeta, outputs.catalog, [...LOCATION, ...CATALOG_META],
      (row, field) => LOCATION.includes(field) || Object.hasOwn(row.metadata ?? {}, field)),
    effectiveSearch: compare(shadowSearch, catalogSearch, PT_TPL, (row, field) => Object.hasOwn(row.metadata ?? {}, field)),
    fourSlot: entry?.enrolled ? compare(compactRows, outputs.fourSlot, SLOT_FIELDS) : {
      leftRows: compactRows.length, rightRows: outputs.fourSlot.length,
      compared: 0, unavailable: 'shadow compact UID binding is not enrolled',
    },
  };
}

const safeCode = message => /^(?:[A-Z][A-Z0-9_]{3,})(?=:|$)/.exec(message ?? '')?.[0];

function publicInputFindings(input) {
  const { pending, observed, ...findings } = input;
  return {
    ...findings,
    ...(observed && { observed: {
      questions: observed.questions, explicitUidCount: observed.explicitUids.length,
      shardUidCount: observed.shardUids.length, compactItems: observed.compactItems,
    } }),
    ...(pending && { pending: typeof pending === 'string' ? safeCode(pending) ?? 'SOURCE_PROJECTION_ERROR' : pending }),
  };
}

export function summarizePilot(root, before, after) {
  const projection = runArchiveUidShadow({ root, from: before, to: after, sources: [PILOT_SOURCE] });
  const committedBefore = canonicalOutputs(root, projection.from);
  const committedAfter = projection.from === projection.to ? committedBefore : canonicalOutputs(root, projection.to);
  const entry = new Map(projection.state.files).get(PILOT_SOURCE);
  return {
    from: projection.from, to: projection.to, source: PILOT_SOURCE, enrolled: entry?.enrolled ?? false,
    counts: projection.counts, inputs: publicInputFindings(projection.files[0]),
    committedEnrollment: { before: committedBefore.enrolled, after: committedAfter.enrolled },
    committedInputEvidence: { before: committedBefore.inputEvidence, after: committedAfter.inputEvidence },
    uidChanges: projection.uidChanges.filter(row => row.kind !== 'preserved'),
    retirementCandidates: projection.retirements,
    canonicalDelta: {
      identity: compare(committedBefore.identity, committedAfter.identity, LOCATION),
      catalog: compare(committedBefore.catalog, committedAfter.catalog, [...LOCATION, ...CATALOG_META]),
      fourSlot: compare(committedBefore.fourSlot, committedAfter.fourSlot, [...LOCATION, ...SLOT_FIELDS]),
    },
    focusedComparison: comparePilotRows(entry, committedAfter),
  };
}

function comparisonLines(layers) {
  return Object.entries(layers).map(([name, layer]) => {
    const fields = [...new Set(layer.differences?.flatMap(row => row.fields))].sort().join(', ');
    const differences = layer.unavailable ?? (
      `left-only ${layer.leftOnly.length}, right-only ${layer.rightOnly.length}, different rows ${layer.differences.length}, ` +
      `duplicate UIDs ${layer.leftDuplicateUids.length + layer.rightDuplicateUids.length}, ` +
      `invalid UIDs ${layer.leftInvalidUids + layer.rightInvalidUids}` +
      (fields ? `, differing fields ${fields}` : '')
    );
    return `| ${name} | ${layer.leftRows} | ${layer.rightRows} | ${layer.compared} | ${differences} |`;
  });
}

export function renderPilotSummary(report) {
  const columns = '| Output | Left rows | Right rows | Matched UIDs | Findings |';
  const separator = '| --- | ---: | ---: | ---: | --- |';
  const json = JSON.stringify(report, null, 2).replaceAll('`', '\\u0060');
  const targetEvidence = report.committedInputEvidence?.after ?? {};
  const evidenceLine = Object.entries(targetEvidence).map(([key, value]) => `${key} ${value.status}`).join(', ');
  const { effectiveSearch, ...canonicalComparison } = report.focusedComparison;
  return [
    '## Archive UID Shadow',
    '',
    `- Source \`${report.source}\``,
    `- Before \`${report.from}\``,
    `- After \`${report.to}\``,
    ...(report.committedEnrollment ? [
      `- Explicit enrollment in committed identity map ${report.committedEnrollment.before} → ${report.committedEnrollment.after}`,
    ] : []),
    `- Shadow enrollment \`${report.enrolled ? 'enrolled' : 'not enrolled'}\``,
    `- Shadow UID changes ${Object.entries(report.counts).map(([key, count]) => `${key} ${count}`).join(', ')}`,
    `- Source projection \`${report.inputs.status}\` · retire candidates ${report.retirementCandidates.length}`,
    ...(evidenceLine ? [`- Target writer input evidence ${evidenceLine}`] : []),
    ...(Object.values(targetEvidence).some(value => value.status === 'differs') ? [
      '- At least one committed writer output records a different source or compact version. The target commit may precede writer output.',
    ] : []),
    ...(report.inputs.changed?.some(change => change.kind === 'shard') ? [
      '- The target changed the metadata shard. Source and compact evidence does not establish catalog metadata freshness.',
    ] : []),
    '',
    '### Committed outputs before and after',
    columns, separator, ...comparisonLines(report.canonicalDelta),
    '',
    '### Target shadow and committed outputs',
    columns, separator, ...comparisonLines(canonicalComparison),
    '',
    '### General search PT/TPL',
    'The left side uses declared shadow metadata. The right side uses the catalog’s general-search values, with validated assignments taking precedence over recorded hints. The approved-only filter uses each field’s approval status.',
    '',
    columns, separator, ...comparisonLines({ 'PT/TPL': effectiveSearch }),
    '',
    '<details><summary>Input paths, UIDs and differing fields</summary>',
    '',
    '```json', json, '```',
    '',
    '</details>',
    '',
  ].join('\n');
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try {
    const [before, after] = process.argv.slice(2);
    console.log(renderPilotSummary(summarizePilot(ROOT, before, after)));
  } catch (error) {
    console.log('## Archive UID Shadow\n\nComparison could not be completed.');
    console.error(safeCode(error.message) ?? 'COMPARISON_INPUT_READ_FAILED');
    process.exitCode = 1;
  }
}
