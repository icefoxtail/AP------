import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { spawnSync } from 'node:child_process';
import examSource from '../../archive/exam-source-reader.js';
import { inside } from '../../archive/tools/archive-codex-artifact-io.mjs';
import { STUDENT_FIELDS } from '../../archive/tools/archive-student-bundle.mjs';
import { isUnambiguousLegacySourceUidAlias } from '../../archive/tools/intelligence/question-identity-contract.mjs';
import { META_FILE, SHARD_DIR, shardKey } from '../../archive/tools/meta-foundation/question-metadata-format.mjs';

export const FACETS = ['item', 'solution', 'svg', 'meta'];
export const IDENTITY = 'archive/data/question_identity_map.json';
const SHARED = ['sharedContext', 'sharedMaterial', 'commonData', 'commonPassage', 'commonImage', 'sharedImage', 'passage'];
const PROBLEM = [...new Set([...STUDENT_FIELDS, ...SHARED, 'stem', 'conditions', 'condition', 'given',
  'questionType', 'choicesEmbeddedInImage', 'tableData', 'visualAsset', 'imageRef', 'imageAlt', 'imageCaption',
  'imageSizeOverride', 'imageScale', 'imageLayout'])].filter(key => !['id', 'sourceQuestionNo', 'displayNo'].includes(key));
const SOLUTION = ['solution', 'explanation', 'sol', 'solutionSteps', 'detailedSolution'];
const SOLUTION_PICTURES = ['solutionImage', 'solutionImageRef', 'solutionImageAlt', 'solutionImageCaption',
  'solutionImageSize', 'solutionImageSizeOverride', 'solutionImageScale', 'solutionImageLayout'];
const ANSWER = ['answer', 'correctAnswer', 'acceptedAnswers', 'answerIndex', 'correctOption'];
const META = [
  'meta', 'category', 'curriculum', 'standardCourse', 'standardUnit', 'standardUnitKey', 'subUnit', 'subUnitKey',
  'conceptClusterKey', 'problemType', 'problemTypeKey', 'template', 'templateKey', 'problemTemplateKey', 'difficulty',
  'difficultyBucket', 'difficultyConfidence', 'difficultyBoundaryFlag', 'level', 'crossConceptKeys', 'conditionKeys',
  'integrationPatternKey', 'integrationPatternKeys', 'variationType', 'rpmPrimaryPath', 'rpmPrimaryRecordId',
  'rpmL1', 'rpmL2', 'rpmL3', 'rpmL4', 'rpmGeneratedL4Key', 'fourSlot', 'fourSlots',
];

export function normalize(value) {
  if (typeof value === 'string') return value.replace(/\r\n?/g, '\n').trim();
  if (Array.isArray(value)) return Array.from(value, entry => normalize(entry));
  if (value && typeof value === 'object') {
    return Object.fromEntries(Object.keys(value).sort()
      .filter(key => value[key] !== undefined).map(key => [key, normalize(value[key])]));
  }
  return value ?? null;
}

function select(object, keys) {
  return Object.fromEntries(keys.filter(key => Object.hasOwn(object ?? {}, key)).map(key => [key, object[key]]));
}

export function sourcePath(value) {
  if (typeof value !== 'string') throw new Error('SOURCE_PATH_REQUIRED');
  const relative = value.replaceAll('\\', '/');
  const full = relative.startsWith('archive/exams/') ? relative : 'archive/exams/' + relative;
  if (!full.endsWith('.js') || !/^archive\/exams\/[^:\x00-\x1f]+$/u.test(full)
      || full.split('/').some(segment => !segment || segment === '.' || segment === '..')) {
    throw new Error('INVALID_SOURCE_PATH: ' + value);
  }
  return full;
}

export function git(root, args, { optional = false } = {}) {
  const result = spawnSync('git', ['-C', root, ...args], { maxBuffer: 256 * 1024 * 1024, windowsHide: true });
  if (result.error) throw result.error;
  if (result.status !== 0) {
    if (optional) return null;
    throw new Error('GIT_READ_FAILED: ' + result.stderr.toString('utf8').trim());
  }
  return result.stdout;
}

export function resolveRevision(root, ref, optional = false) {
  return git(root, ['rev-parse', '--verify', '--end-of-options', ref + '^{commit}'], { optional })?.toString('utf8').trim() ?? null;
}

const json = bytes => bytes == null ? null : JSON.parse(bytes.toString('utf8').replace(/^\uFEFF/, ''));

export function makeReader(root, revision = null, overrides = new Map(), identityOverride = null) {
  const files = new Map();
  const exams = new Map();
  function read(relative) {
    if (overrides.has(relative)) return overrides.get(relative);
    if (!files.has(relative)) {
      const file = inside(root, relative);
      let bytes;
      if (revision) bytes = git(root, ['cat-file', 'blob', revision + ':' + relative], { optional: true });
      else {
        try { bytes = fs.readFileSync(file); }
        catch (error) { if (!['ENOENT', 'ENOTDIR'].includes(error.code)) throw error; }
      }
      files.set(relative, bytes ?? null);
    }
    return files.get(relative);
  }
  let registry = identityOverride;
  const identityMap = () => registry ??= json(read(IDENTITY)) ?? {};
  const identity = () => identityMap().records ?? [];

  let unsharded;
  function exam(source) {
    if (exams.has(source)) return exams.get(source);
    const bytes = read(source);
    if (!bytes) throw new Error('JS_LOAD: source missing');
    const scope = vm.createContext({ window: {} }, { codeGeneration: { strings: false, wasm: false }, microtaskMode: 'afterEvaluate' });
    vm.runInContext(bytes.toString('utf8'), scope, { timeout: 3000, filename: source });
    const bank = examSource.readQuestionArray(scope.window, scope);
    if (!bank?.length || bank.some(question => !question || typeof question !== 'object' || Array.isArray(question))) {
      throw new Error('JS_LOAD: question bank missing or invalid');
    }
    const file = source.slice('archive/exams/'.length);
    const registered = new Map();
    for (const row of identity()) {
      if (row.sourceArchiveFile !== file) continue;
      const number = String(row.sourceQuestionNo ?? row.sourceOrdinal);
      registered.set(number, registered.has(number) ? null : row);
    }
    const shard = json(read(SHARD_DIR + '/' + shardKey(file)));
    if (shard === null && !read(SHARD_DIR + '/_head.json')) unsharded ??= json(read(META_FILE))?.records ?? [];
    const meta = new Map((shard ?? unsharded ?? []).filter(row => row.sourceArchiveFile === file)
      .map(row => [row.questionUid, row]));
    const banks = [scope, scope.window, scope.window.examData, scope.window.questionBank];
    const header = normalize(Object.assign({}, ...banks.map(data => select(data, SHARED))));
    const commonKeys = new Set(Object.entries(header).filter(([field, material]) =>
      material && typeof material === 'object' && !Array.isArray(material) && bank.some(question => {
        const id = sharedKey(question, field);
        return (typeof id === 'string' || typeof id === 'number') && Object.hasOwn(material, id);
      })).map(([field]) => field));
    const known = new Set([...registered.values()].filter(Boolean).map(entry => entry.questionUid));
    const rows = bank.map((question, index) => {
      const number = String(question.id ?? question.qid ?? question.number ?? question.sourceQuestionNo ?? '');
      const enrolled = registered.get(number);
      const declared = question.questionUid;
      const legacyAlias = declared && enrolled && declared !== enrolled.questionUid && !known.has(declared)
        && isUnambiguousLegacySourceUidAlias({ question, bank, sourceArchiveFile: file, sourceOrdinal: index + 1,
          identityRecord: enrolled, identityMap: identityMap() });
      const uid = legacyAlias ? enrolled.questionUid : declared ?? enrolled?.questionUid ?? question.uid ?? null;
      const identityConflict = Boolean(enrolled && declared && declared !== enrolled.questionUid && !known.has(declared) && !legacyAlias);
      return { source, number, uid, question, header, commonKeys, identityConflict, meta: meta.get(uid) ?? null };
    });
    const value = { rows, expectedCount: scope.window.examData?.questionCount ?? scope.window.questionBank?.questionCount
      ?? scope.window.questionCount ?? (registered.size || null) };
    exams.set(source, value);
    return value;
  }
  return { root, revision, read, json: relative => json(read(relative)), exam, identity, identityMap };
}

function sharedKey(question, field) {
  return question[field] ?? question.sharedId ?? question.sharedContextId ?? question.commonId ?? question.groupId;
}

function sharedFor(row) {
  const common = {};
  for (const [field, material] of Object.entries(row.header)) {
    if (!row.commonKeys.has(field)) common[field] = material;
    else {
      const id = sharedKey(row.question, field);
      if ((typeof id === 'string' || typeof id === 'number') && Object.hasOwn(material, id)) common[field] = material[id];
    }
  }
  return { ...select(row.question, SHARED), ...common };
}

const MEDIA_FIELDS = new Set(['image', 'imageRef', 'visualAsset', 'solutionImage', 'solutionImageRef',
  'commonImage', 'sharedImage', 'src', 'href', 'svg', 'asset', 'path']);
const IMAGE_TAG = /<(?:img|image|use)\b[^>]*?\b(?:src|href|xlink:href)\s*=\s*["']([^"']+)["']/gi;

function assetRefs(value, refs = new Set(), key) {
  if (typeof value === 'string') {
    if (MEDIA_FIELDS.has(key) && value.trim()) refs.add(value.trim());
    for (const match of value.matchAll(IMAGE_TAG)) refs.add(match[1]);
  } else if (value && typeof value === 'object') {
    for (const [field, child] of Object.entries(value)) assetRefs(child, refs, Array.isArray(value) ? key : field);
  }
  return refs;
}

function assetLocation(ref, parent = '') {
  const clean = ref.split(/[?#]/u, 1)[0].replaceAll('\\', '/');
  if (/^(?:https?:|data:|#|blob:)/iu.test(ref)) return null;
  const asset = clean.startsWith('/') ? clean.slice(1) : clean;
  const inArchive = asset.startsWith('assets/') ? 'archive/' + asset : asset;
  if (inArchive.startsWith('archive/assets/') && inArchive.split('/').every(part => part && part !== '.' && part !== '..')) return inArchive;
  if (parent && !path.posix.isAbsolute(clean) && !clean.includes(':')) {
    const resolved = path.posix.normalize(path.posix.join(path.posix.dirname(parent), clean));
    if (resolved.startsWith('archive/assets/')) return resolved;
  }
  throw new Error('ASSET_PATH: ' + ref);
}

function media(reader, value, issues, role) {
  const result = new Map();
  function walk(ref, parent, svgAncestor) {
    let relative;
    try { relative = assetLocation(ref, parent); }
    catch (error) { issues.push({ code: 'ASSET_PATH', role, detail: error.message }); return; }
    if (!relative || result.has(relative)) return;
    const svg = /\.svg$/iu.test(relative);
    let bytes;
    try { bytes = reader.read(relative); }
    catch (error) { issues.push({ code: 'ASSET_PATH', role, detail: error.message }); return; }
    if (!bytes) {
      issues.push({ code: 'ASSET_MISSING', role, detail: relative });
      return;
    }
    result.set(relative, { path: relative, svg, svgDependency: svgAncestor, bytes });
    if (svg) {
      const text = bytes.toString('utf8');
      if (!/<svg(?:\s|>)/iu.test(text) || !/<\/svg\s*>|<svg[^>]*\/>/iu.test(text)) {
        issues.push({ code: 'SVG_INVALID', role, detail: relative });
      }
      for (const token of text.matchAll(IMAGE_TAG)) walk(token[1], relative, true);
    }
  }
  for (const ref of assetRefs(value)) walk(ref, '', false);
  return [...result.values()].sort((a, b) => a.path.localeCompare(b.path, 'en'));
}

export function inspectRow(reader, row) {
  const issues = [];
  const student = select(row.question, PROBLEM);
  // A labelled choice's display fields are public. The keyed answer lives separately.
  if (Array.isArray(student.choices)) student.choices = student.choices
    .map(choice => choice && typeof choice === 'object' && !Array.isArray(choice)
      ? select(choice, ['label', 'text', 'content', 'value', 'answer', 'image', 'imageRef', 'alt']) : choice);
  const shared = sharedFor(row);
  const solution = select(row.question, SOLUTION);
  const solutionPictures = select(row.question, SOLUTION_PICTURES);
  const answer = select(row.question, ANSWER);
  const sharedAssets = media(reader, shared, issues, 'problem');
  const problemAssets = media(reader, { ...student, shared }, issues, 'problem');
  const solutionAssets = media(reader, { ...solution, ...solutionPictures }, issues, 'solution');
  const assetData = list => normalize(Object.fromEntries(list.map(asset => [asset.path,
    asset.svg ? asset.bytes.toString('utf8') : asset.bytes.toString('base64')])));
  const isSvg = asset => asset.svg || asset.svgDependency;
  const split = assets => assets.filter(isSvg);
  const problemSvg = split(problemAssets);
  const explanationSvg = split(solutionAssets);
  return {
    row, issues, problemAssets, solutionAssets, svgRoles: [problemSvg.length && 'problem', explanationSvg.length && 'solution'].filter(Boolean),
    facets: {
      item: normalize({ student, shared, answer, media: assetData([...problemAssets.filter(asset => !isSvg(asset)), ...sharedAssets]) }),
      solution: normalize({ ...solution, media: assetData(solutionAssets.filter(asset => !isSvg(asset))),
        pictures: explanationSvg.length ? {} : solutionPictures }),
      svg: normalize({ problem: assetData(problemSvg), solution: assetData(explanationSvg),
        ...(explanationSvg.length && { solutionPictures }) }),
      meta: normalize({ declared: select(row.question, META), registered: select(row.meta, META) }),
    },
  };
}

export function scanCurrent(reader, sources) {
  const errors = [], rows = [], byUid = new Map();
  for (const source of sources) {
    try {
      const exam = reader.exam(source);
      if (exam.expectedCount != null && Number(exam.expectedCount) !== exam.rows.length) {
        errors.push({ source, code: 'QUESTION_COUNT', expected: Number(exam.expectedCount), actual: exam.rows.length });
      }
      const numberCounts = new Map();
      for (const row of exam.rows) numberCounts.set(row.number, (numberCounts.get(row.number) ?? 0) + 1);
      for (const row of exam.rows) {
        const loc = { source, uid: row.uid, number: row.number };
        if (!row.number || numberCounts.get(row.number) !== 1) errors.push({ ...loc, code: 'QUESTION_NUMBER' });
        if (!validUid(row.uid) || row.identityConflict) {
          errors.push({ ...loc, code: row.identityConflict ? 'UID_JOIN_MISMATCH' : 'UID_MISSING_OR_INVALID' });
          continue;
        }
        // The stored UID travels with the question. A reorder alone is not a replacement.
        if (byUid.has(row.uid)) {
          errors.push({ ...loc, code: 'DUPLICATE_UID' }, { ...byUid.get(row.uid), code: 'DUPLICATE_UID' });
          continue;
        }
        byUid.set(row.uid, loc);
        const inspected = inspectRow(reader, row);
        rows.push(inspected);
        errors.push(...inspected.issues.map(issue => ({ ...loc, ...issue })));
      }
    } catch (error) { errors.push({ source, code: 'JS_LOAD', detail: error.message }); }
  }
  return { rows, errors };
}

export function validUid(uid) {
  return typeof uid === 'string' && /^[\p{L}\p{N}][\p{L}\p{N}_.|:-]{0,199}$/u.test(uid);
}

export function ledgerName(uid) {
  if (!validUid(uid)) throw new Error('UID_INVALID');
  const reserved = /^(?:con|prn|aux|nul|com[1-9]|lpt[1-9])(?:\.|$)/iu;
  return (reserved.test(uid) ? '%' + uid.charCodeAt(0).toString(16) + encodeURIComponent(uid.slice(1)) : encodeURIComponent(uid)) + '.json';
}

export function compared(view, facet) {
  return facet === 'svg' || facet === 'solution'
    ? { own: view.facets[facet], item: view.facets.item }
    : { own: view.facets[facet] };
}
