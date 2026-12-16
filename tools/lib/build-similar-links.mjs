// Student portal link projection. Past-exam pairings reuse Archive2Similar; textbook
// candidates are checked against the exact textbook JS path, source ordinal and UID.
// Candidate textbook sets are local evidence until both source and similar files are
// present in the registered catalog. This keeps Pages from publishing unregistered JS.
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { staticQuestionBank } from './static-question-bank.mjs';
import { createHash } from 'node:crypto';
import { gzipSync } from 'node:zlib';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

export const SIMILAR_LINKS_PATH = 'archive/data/similar-links-v1.json';
export const TEXTBOOK_SIMILAR_LINKS_PATH = 'archive/data/textbook-similar-links-v1.json';
export const SIMILAR_LINKS_INPUTS = [
  'archive/data/archive2-catalog.json',
  'archive/archive2-similar.js',
  'archive/data/textbook-source-manifest-v1.json',
];
export const TEXTBOOK_SIMILAR_CANDIDATE_SCHEMA = 'textbook-similar-candidates-v1';

const UID_PATTERN = /^qid_v1_[a-f0-9]{64}$/;
const TEXTBOOK_ROOT = 'textbooks/';
const SIMILAR_TEXTBOOK_ROOT = path.join('archive', 'exams', 'similar');
const slash = (value) => String(value || '').replace(/\\/g, '/');

function existsFile(root, relative) {
  return fs.statSync(path.join(root, relative), { throwIfNoEntry: false })?.isFile() === true;
}

function safeArchiveFile(value) {
  const file = slash(value).replace(/^\/+/, '');
  if (!file || file.split('/').some((part) => !part || part === '.' || part === '..')) return '';
  return file;
}

function questionBank(root, archiveFile) {
  const relative = `archive/exams/${archiveFile}`;
  const absolute = path.join(root, relative);
  if (!existsFile(root, relative)) throw new Error(`similar-link JS is missing: ${relative}`);
  const source = fs.readFileSync(absolute, 'utf8');
  const rows = staticQuestionBank(source);
  if (rows) return rows;
  const sandbox = { window: Object.create(null) };
  try {
    vm.runInNewContext(source, sandbox, { filename: relative, timeout: 1000 });
  } catch (error) {
    throw new Error(`could not read questionBank from ${relative}: ${error.message}`);
  }
  if (!Array.isArray(sandbox.window.questionBank)) throw new Error(`questionBank is missing in ${relative}`);
  return sandbox.window.questionBank;
}

function sourceUid(archiveFile, ordinal) {
  const nfcPath = archiveFile.normalize('NFC');
  return `qid_v1_${createHash('sha256').update(`${nfcPath}#${ordinal}`, 'utf8').digest('hex')}`;
}

function walkJs(root, relative) {
  const absolute = path.join(root, relative);
  if (!fs.statSync(absolute, { throwIfNoEntry: false })?.isDirectory()) return [];
  const found = [];
  for (const entry of fs.readdirSync(absolute, { withFileTypes: true })) {
    const child = path.join(relative, entry.name);
    if (entry.isSymbolicLink()) continue;
    if (entry.isDirectory()) found.push(...walkJs(root, child));
    else if (entry.isFile() && entry.name.endsWith('.js')) found.push(slash(child));
  }
  return found.sort((a, b) => a.localeCompare(b, 'ko'));
}

function roundOrder(file) {
  const match = /_유사(\d*)\.js$/u.exec(path.posix.basename(file));
  return match ? Number(match[1] || 1) : Number.MAX_SAFE_INTEGER;
}

function candidateRound(file, questions) {
  const filenameRound = roundOrder(file);
  const tagRounds = [...new Set(questions.flatMap((question) => (Array.isArray(question?.tags) ? question.tags : [])
    .map((tag) => /유사\s*([1-9]\d*)\s*회/u.exec(String(tag || ''))?.[1])
    .filter(Boolean).map(Number)))];
  const fieldRounds = [...new Set(questions.map((question) => Number(question?.round)).filter((round) => Number.isSafeInteger(round) && round >= 1))];
  const declared = [...new Set([...tagRounds, ...fieldRounds])];
  if (filenameRound >= 1 && filenameRound < Number.MAX_SAFE_INTEGER && declared.some((round) => round !== filenameRound)) return { round: 0, error: 'ROUND_MARKERS_CONFLICT' };
  if (declared.length > 1) return { round: 0, error: 'MIXED_ROUND_MARKERS' };
  if (filenameRound >= 1 && filenameRound < Number.MAX_SAFE_INTEGER) return { round: filenameRound, error: '' };
  if (declared.length === 1) return { round: declared[0], error: '' };
  return { round: 0, error: 'ROUND_MARKER_MISSING' };
}

function sortSimilarSets(files) {
  return [...files].sort((a, b) => roundOrder(a) - roundOrder(b) || a.localeCompare(b, 'ko'));
}

function catalogByFile(catalog) {
  const byFile = new Map();
  for (const row of catalog.exams) {
    const file = safeArchiveFile(row?.file);
    if (!file) continue;
    if (byFile.has(file)) throw new Error(`catalog has duplicate exam file: ${file}`);
    byFile.set(file, row);
  }
  return byFile;
}

/** Compact the UID-heavy public table. UIDs are source-order qid_v1 hex payloads
 * packed as base64 bytes; per-question file paths are represented by file indexes. */
export function packTextbookSimilarMap(groupsBySource) {
  const packed = Object.create(null);
  for (const [sourceFile, group] of Object.entries(groupsBySource || {})) {
    const rounds = Array.isArray(group?.rounds) ? group.rounds : [];
    if (rounds.length < 3 || rounds.some((row, i) => row.round !== i + 1)) continue;
    const firstQuestion = (rounds[0]?.sourceQuestions || {});
    const sourceQidOf = (question) => Number(Array.isArray(question) ? question[0] : question?.sourceQid);
    const orderedUids = Object.keys(firstQuestion).sort((a, b) =>
      sourceQidOf(firstQuestion[a]) - sourceQidOf(firstQuestion[b]));
    if (!orderedUids.length || orderedUids.some((uid, index) =>
      !UID_PATTERN.test(uid) || sourceQidOf(firstQuestion[uid]) !== index + 1)) continue;
    const uidBytes = Buffer.from(orderedUids.map((uid) => uid.slice('qid_v1_'.length)).join(''), 'hex');
    if (uidBytes.length !== orderedUids.length * 32) continue;

    const files = [];
    const expandedOrders = [];
    let malformed = false;
    for (const round of rounds) {
      const roundFiles = (Array.isArray(round.files) ? round.files : []).map((row) => String(row?.file || ''));
      const fileIndex = new Map(roundFiles.map((file, index) => [file, index]));
      const orders = orderedUids.map((uid) => {
        const question = round.sourceQuestions?.[uid];
        const file = Array.isArray(question) ? round.files?.[Number(question[1])]?.file : question?.file;
        const index = fileIndex.get(file);
        const questionNo = Number(Array.isArray(question) ? question[2] : question?.questionNo);
        if (!Number.isInteger(index) || !Number.isInteger(questionNo) || questionNo < 1) malformed = true;
        return [index, questionNo];
      });
      files.push(roundFiles);
      expandedOrders.push(orders);
    }
    if (malformed) continue;
    const firstOrder = JSON.stringify(expandedOrders[0]);
    packed[sourceFile] = {
      uids: uidBytes.toString('base64'),
      files,
      orders: expandedOrders.map((orders, index) => index > 0 && JSON.stringify(orders) === firstOrder ? [] : orders),
    };
  }
  return packed;
}

function readTextbookManifest(root) {
  const input = SIMILAR_LINKS_INPUTS[2];
  if (!existsFile(root, input)) throw new Error(`similar-link input is missing: ${input}`);
  const textbookManifest = JSON.parse(fs.readFileSync(path.join(root, input), 'utf8'));
  if (!textbookManifest.folders || typeof textbookManifest.folders !== 'object')
    throw new Error('textbook source manifest has no folders');
  return textbookManifest;
}

function readBuildInputs(root) {
  for (const input of SIMILAR_LINKS_INPUTS) {
    if (!existsFile(root, input)) throw new Error(`similar-link input is missing: ${input}`);
  }
  const catalog = JSON.parse(fs.readFileSync(path.join(root, SIMILAR_LINKS_INPUTS[0]), 'utf8'));
  if (!Array.isArray(catalog.exams)) throw new Error('catalog has no exams array');
  const textbookManifest = readTextbookManifest(root);
  return { catalog, textbookManifest, catalogRows: catalogByFile(catalog) };
}

/**
 * Reads all source and candidate textbook JS files and independently checks every
 * candidate question's source file, source number, source ordinal and canonical UID.
 * Invalid files are reported and excluded; they are never emitted as usable links.
 */
export function buildTextbookSimilarCandidates(root, suppliedManifest = null) {
  const textbookManifest = suppliedManifest || readTextbookManifest(root);
  const textbookFiles = walkJs(root, path.join('archive', 'exams', 'textbooks'))
    .map((file) => slash(path.relative(path.join(root, 'archive', 'exams'), path.join(root, file))))
    .map(safeArchiveFile)
    .filter((file) => file.startsWith(TEXTBOOK_ROOT));
  const duplicateFolders = textbookManifest.unregisteredDuplicateFolders || {};
  const sourceFiles = new Set(textbookFiles.filter((file) => !Object.hasOwn(duplicateFolders, file.slice(TEXTBOOK_ROOT.length).split('/')[0])));
  const questionsBySource = new Map();
  const inputs = new Set(SIMILAR_LINKS_INPUTS);
  const issues = [];

  for (const sourceFile of textbookFiles) {
    const folder = sourceFile.slice(TEXTBOOK_ROOT.length).split('/')[0];
    if (Object.hasOwn(duplicateFolders, folder)) continue;
    try {
      questionsBySource.set(sourceFile, questionBank(root, sourceFile));
      inputs.add(`archive/exams/${sourceFile}`);
      if (!Object.hasOwn(textbookManifest.folders, folder)) {
        const duplicate = textbookManifest.unregisteredDuplicateFolders?.[folder];
        issues.push({ sourceFile, code: duplicate ? 'TEXTBOOK_DUPLICATE_SOURCE_NOT_REGISTERED' : 'TEXTBOOK_FOLDER_NOT_REGISTERED' });
      }
    } catch (error) {
      issues.push({ sourceFile, code: 'TEXTBOOK_SOURCE_UNREADABLE', message: error.message });
    }
  }

  const candidateFiles = walkJs(root, SIMILAR_TEXTBOOK_ROOT)
    .filter((file) => file.split('/').includes('교과서'))
    .map((file) => slash(path.relative(path.join(root, 'archive', 'exams'), path.join(root, file))))
    .map(safeArchiveFile);
  const validRecords = [];
  const candidateRecords = [];

  for (const candidateFile of candidateFiles) {
    inputs.add(`archive/exams/${candidateFile}`);
    let questions;
    try {
      questions = questionBank(root, candidateFile);
    } catch (error) {
      issues.push({ similarFile: candidateFile, code: 'SIMILAR_SET_UNREADABLE', message: error.message });
      candidateRecords.push({ file: candidateFile, valid: false, questionCount: 0 });
      continue;
    }

    const declaredSources = [...new Set(questions.map((question) => safeArchiveFile(question?.sourceTextbookFile)).filter(Boolean))];
    const sourceFile = declaredSources.length === 1 ? declaredSources[0] : '';
    const sourceQuestions = sourceFile ? questionsBySource.get(sourceFile) : null;
    const setIssues = [];
    const { round, error: roundError } = candidateRound(candidateFile, questions);
    if (roundError) setIssues.push(roundError);
    if (!sourceFile || declaredSources.length !== 1 || questions.some((question) => !safeArchiveFile(question?.sourceTextbookFile)))
      setIssues.push('SOURCE_TEXTBOOK_FILE_MISSING_OR_MIXED');
    if (sourceFile && !sourceFiles.has(sourceFile)) setIssues.push('SOURCE_TEXTBOOK_FILE_NOT_FOUND');
    if (sourceFile && !questionsBySource.has(sourceFile)) setIssues.push('SOURCE_TEXTBOOK_QUESTIONBANK_UNAVAILABLE');
    if (!questions.length) setIssues.push('EMPTY_SIMILAR_SET');

    const seenSourceUids = new Set();
    const linkedSourceQuestions = [];
    for (let index = 0; index < questions.length; index++) {
      const question = questions[index];
      const sourceQid = Number(question?.sourceQid);
      const expectedOrdinal = Number.isSafeInteger(sourceQid) && sourceQid > 0 ? sourceQid : 0;
      const sourceUidValue = String(question?.sourceQuestionUid || '');
      if (!expectedOrdinal || !Number.isSafeInteger(sourceQid) || sourceQid !== expectedOrdinal)
        setIssues.push(`SOURCE_ORDINAL_MISMATCH_Q${index + 1}`);
      if (!UID_PATTERN.test(sourceUidValue) || !sourceFile || sourceUidValue !== sourceUid(sourceFile, expectedOrdinal))
        setIssues.push(`SOURCE_UID_MISMATCH_Q${index + 1}`);
      if (seenSourceUids.has(sourceUidValue)) setIssues.push(`DUPLICATE_SOURCE_UID_Q${index + 1}`);
      seenSourceUids.add(sourceUidValue);
      const original = sourceQuestions?.[expectedOrdinal - 1];
      if (!original)
        setIssues.push(`SOURCE_QUESTION_NOT_FOUND_Q${index + 1}`);
      if (sourceUidValue && expectedOrdinal)
        linkedSourceQuestions.push({
          sourceUid: sourceUidValue,
          sourceQid: expectedOrdinal,
          file: candidateFile,
          questionNo: Number(question?.displayNo ?? question?.id ?? index + 1),
        });
    }

    const valid = setIssues.length === 0;
    const record = {
      file: candidateFile,
      sourceFile,
      round,
      valid,
      questionCount: questions.length,
      sourceQuestions: linkedSourceQuestions,
      issues: [...new Set(setIssues)],
    };
    if (valid) validRecords.push(record);
    else for (const code of new Set(setIssues)) issues.push({ similarFile: candidateFile, sourceFile, code });
    candidateRecords.push(record);
  }

  const map = Object.create(null);
  const validSources = new Set(validRecords.map((record) => record.sourceFile));
  for (const sourceFile of validSources) {
    const originalQuestions = questionsBySource.get(sourceFile) || [];
    const expectedUids = originalQuestions.map((_, index) => sourceUid(sourceFile, index + 1));
    const rounds = [];
    // Three complete textbook rounds remain mandatory. Never guess a gap or publish a partial round.
    const available = new Set(validRecords.filter(record => record.sourceFile === sourceFile).map(record => record.round));
    for (let round = 1; round <= 3 || available.has(round); round++) {
      const sets = validRecords.filter((record) => record.sourceFile === sourceFile && record.round === round);
      const links = Object.create(null);
      const roundIssues = [];
      for (const set of sets) {
        for (const item of set.sourceQuestions) {
          if (Object.hasOwn(links, item.sourceUid)) roundIssues.push({ code: 'DUPLICATE_SOURCE_UID_IN_ROUND', sourceUid: item.sourceUid, file: set.file });
          else links[item.sourceUid] = { sourceQid: item.sourceQid, file: item.file, questionNo: item.questionNo };
        }
      }
      const expected = new Set(expectedUids);
      for (const uid of expectedUids) if (!Object.hasOwn(links, uid)) roundIssues.push({ code: 'SOURCE_UID_MISSING_IN_ROUND', sourceUid: uid });
      for (const uid of Object.keys(links)) if (!expected.has(uid)) roundIssues.push({ code: 'SOURCE_UID_EXTRA_IN_ROUND', sourceUid: uid });
      if (!sets.length) roundIssues.push({ code: 'ROUND_MISSING', round });
      if (roundIssues.length) {
        for (const issue of roundIssues) issues.push({ sourceFile, round, ...issue });
        continue;
      }
      const orderedFiles = sortSimilarSets(sets.map((record) => record.file));
      const files = orderedFiles.map((file) => ({ file, count: sets.find((record) => record.file === file).questionCount }));
      const fileIndex = new Map(orderedFiles.map((file, index) => [file, index]));
      const packedLinks = Object.create(null);
      for (const [uid, link] of Object.entries(links)) packedLinks[uid] = [link.sourceQid, fileIndex.get(link.file), link.questionNo];
      rounds.push({
        round,
        files,
        count: expectedUids.length,
        sourceQuestions: packedLinks,
      });
    }
    if (rounds.length >= 3 && rounds.every((row, i) => row.round === i + 1)) map[sourceFile] = { rounds };
  }

  const candidateMapBuffer = Buffer.from(JSON.stringify(map), 'utf8');

  return {
    schemaVersion: TEXTBOOK_SIMILAR_CANDIDATE_SCHEMA,
    sourceFileCount: sourceFiles.size,
    sourceQuestionCount: [...questionsBySource.values()].reduce((sum, questions) => sum + questions.length, 0),
    candidateFileCount: candidateFiles.length,
    validFileCount: validRecords.length,
    invalidFileCount: candidateRecords.filter((row) => !row.valid).length,
    linkedSourceFileCount: Object.keys(map).length,
    linkedSourceQuestionCount: Object.values(map).reduce((sum, group) => sum + (group.rounds[0]?.count || 0), 0),
    validatedRoundQuestionCount: Object.values(map).reduce((sum, group) => sum + group.rounds.reduce((roundSum, round) => roundSum + round.count, 0), 0),
    mapBytes: candidateMapBuffer.length,
    mapGzipBytes: gzipSync(candidateMapBuffer).length,
    map,
    candidates: candidateRecords,
    issues,
    inputs: [...inputs].sort((a, b) => a.localeCompare(b, 'ko')),
  };
}

/**
 * Returns the public past-exam and textbook indexes. Textbook links require both the
 * original and generated similar JS to be present in the registered Archive2 catalog.
 */
export function buildSimilarLinks(root) {
  const { catalog, textbookManifest, catalogRows } = readBuildInputs(root);
  const similar = createRequire(import.meta.url)(path.join(root, 'archive/archive2-similar.js'));
  const pairs = similar.pairSimilarSets(catalog.exams);
  const shipped = (file) => existsFile(root, `archive/exams/${file}`);
  const map = Object.create(null);
  for (const original of [...pairs.similarByOriginal.keys()].sort()) {
    if (!shipped(original)) continue;
    const sets = pairs.setsFor(original).filter((set) => shipped(set.file));
    if (sets.length) map[original] = sets.map((set) => [set.file, Number(set.qCount) || 0]);
  }

  const candidates = buildTextbookSimilarCandidates(root, textbookManifest);
  const textbookGroups = Object.create(null);
  for (const [sourceFile, candidateGroup] of Object.entries(candidates.map).sort(([a], [b]) => a.localeCompare(b, 'ko'))) {
    const sourceRow = catalogRows.get(sourceFile);
    if (sourceRow?.contentType !== '교과서' || !shipped(sourceFile)) continue;
    const rounds = [];
    for (const round of candidateGroup.rounds) {
      if (!round.files.length || !round.files.every(({ file }) => catalogRows.has(file) && shipped(file))) break;
      rounds.push(round);
    }
    if (rounds.length >= 3) textbookGroups[sourceFile] = { rounds };
  }
  const textbookMap = packTextbookSimilarMap(textbookGroups);

  const similarLinkInputs = [...new Set([...SIMILAR_LINKS_INPUTS, ...candidates.inputs])]
    .sort((a, b) => a.localeCompare(b, 'ko'));
  const hasTextbooks = Object.keys(textbookMap).length > 0;
  const content = Buffer.from(`${JSON.stringify({ version: 1, map, textbookMap: {}, hasTextbooks })}\n`, 'utf8');
  const publicTextbookMapBuffer = Buffer.from(JSON.stringify({ version: 1, textbookMap }), 'utf8');
  return {
    path: SIMILAR_LINKS_PATH,
    textbookEntry: hasTextbooks ? {
      path: TEXTBOOK_SIMILAR_LINKS_PATH,
      similarLinkInputs,
      content: publicTextbookMapBuffer,
      bytes: publicTextbookMapBuffer.length,
      sourceBytes: 0,
      reasons: ['registered textbook similar sets grouped by source UID'],
    } : null,
    content,
    bytes: content.length,
    sourceBytes: 0,
    reasons: [
      'past exam to similar-problem files, computed with Archive2Similar.pairSimilarSets over the registered catalog',
      'textbook to similar-problem files, limited to source-UID-verified candidates registered in the catalog',
    ],
    similarLinkInputs,
    textbookCandidateValidation: {
      sourceFileCount: candidates.sourceFileCount,
      sourceQuestionCount: candidates.sourceQuestionCount,
      candidateFileCount: candidates.candidateFileCount,
      validFileCount: candidates.validFileCount,
      invalidFileCount: candidates.invalidFileCount,
      linkedSourceFileCount: candidates.linkedSourceFileCount,
      linkedSourceQuestionCount: candidates.linkedSourceQuestionCount,
      validatedRoundQuestionCount: candidates.validatedRoundQuestionCount,
      publicRegisteredFileCount: Object.values(textbookMap).reduce((sum, group) => sum + group.files.reduce((roundSum, files) => roundSum + files.length, 0), 0),
      publicMapBytes: publicTextbookMapBuffer.length,
      publicMapGzipBytes: gzipSync(publicTextbookMapBuffer).length,
      candidatePublicMapBytes: candidates.mapBytes,
      candidatePublicMapGzipBytes: candidates.mapGzipBytes,
      issueCount: candidates.issues.length,
    },
  };
}

function writeCandidateExport(root, output) {
  const target = path.resolve(output);
  const relative = path.relative(root, target);
  if (!relative.startsWith('..') && !path.isAbsolute(relative))
    throw new Error('candidate export must be outside the repository');
  const result = buildTextbookSimilarCandidates(root);
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.writeFileSync(target, `${JSON.stringify(result, null, 2)}\n`, 'utf8');
  return result;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const root = path.resolve(process.cwd());
  const candidateIndex = process.argv.indexOf('--candidate-out');
  if (candidateIndex >= 0) {
    const output = process.argv[candidateIndex + 1];
    if (!output) throw new Error('--candidate-out requires a path outside the repository');
    const result = writeCandidateExport(root, output);
    console.log(JSON.stringify({
      output: path.resolve(output),
      sourceFileCount: result.sourceFileCount,
      sourceQuestionCount: result.sourceQuestionCount,
      candidateFileCount: result.candidateFileCount,
      validFileCount: result.validFileCount,
      invalidFileCount: result.invalidFileCount,
      linkedSourceFileCount: result.linkedSourceFileCount,
      linkedSourceQuestionCount: result.linkedSourceQuestionCount,
      validatedRoundQuestionCount: result.validatedRoundQuestionCount,
      mapBytes: result.mapBytes,
      mapGzipBytes: result.mapGzipBytes,
      issueCount: result.issues.length,
    }));
  }
}
