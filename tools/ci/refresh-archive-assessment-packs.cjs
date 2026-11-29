'use strict';

const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { buildAllPacks, renderFile } = require('../../archive/tools/assessment-mock/build-m1-2final-mock.cjs');
const { normalizeSourceFile, syncPacks, render } = require('../sync-diagnostic-content.js');

const ROOT = path.resolve(__dirname, '../..');
const PACKS = [
  ['archive/assessment/assessment-packs-1sem.generated.js', 'APMATH_ASSESSMENT_PACKS_1SEM'],
  ['archive/assessment/assessment-packs-2sem-final-mock.generated.js', 'APMATH_ASSESSMENT_PACKS_MOCK_2SEM_FINAL']
];

function readWindow(file, raw) {
  const window = {};
  window.window = window;
  vm.runInNewContext(raw, { window }, { filename: file, timeout: 2000, contextCodeGeneration: { strings: false, wasm: false } });
  return window;
}

function readPacks(root) {
  return PACKS.map(([file, name]) => {
    const raw = fs.readFileSync(path.join(root, file), 'utf8');
    const data = readWindow(file, raw)[name];
    if (!Array.isArray(data?.packs) || !data.packs.length) throw new Error(`ASSESSMENT_PACKS_REQUIRED:${file}`);
    return { file, raw, data };
  });
}

function sourceFile(question) {
  const file = normalizeSourceFile(question._sourceFile);
  if (!/^(original|similar|types)\//.test(file) || path.posix.normalize(file) !== file || /[\\\0]/u.test(file) || !file.endsWith('.js')) {
    throw new Error(`ASSESSMENT_INVALID_SOURCE_PATH:${file}`);
  }
  return file;
}

function assessmentPackInputs(root) {
  const sources = readPacks(root).flatMap(({ data }) =>
    data.packs.flatMap(pack => pack.questions.map(question => `archive/exams/${sourceFile(question)}`)));
  return [
    'tools/ci/refresh-archive-assessment-packs.cjs',
    'tools/sync-diagnostic-content.js',
    'archive/tools/assessment-mock/build-m1-2final-mock.cjs',
    'archive/tools/assessment-mock/build-scoped-mock.cjs',
    'archive/tools/assessment-mock/clean-stem.cjs',
    'archive/tools/assessment-mock/load-pool.cjs',
    'archive/tools/assessment-mock/scoped-units.cjs',
    'archive/tools/assessment-mock/selection-m1-2final-mock.json',
    'archive/tools/assessment-mock/scoped-mock-scopes.json',
    ...new Set(sources.sort())
  ];
}

function readPackSources(root, packs) {
  const sources = new Map();
  for (const pack of packs) for (const question of pack.questions) {
    const file = sourceFile(question);
    if (!sources.has(file)) {
      const raw = fs.readFileSync(path.join(root, 'archive/exams', file), 'utf8');
      const window = readWindow(file, raw);
      const bank = new Map();
      for (const current of window.questionBank || window.examQuestions || []) {
        if (!current || current.id == null) continue;
        const id = String(current.id);
        if (bank.has(id)) throw new Error(`ASSESSMENT_DUPLICATE_SOURCE_QUESTION:${file}#${id}`);
        bank.set(id, current);
      }
      sources.set(file, bank);
    }
    if (!sources.get(file).has(String(question._sourceQuestionNo))) {
      throw new Error(`ASSESSMENT_SOURCE_QUESTION_REQUIRED:${pack.id}:${file}#${question._sourceQuestionNo}`);
    }
  }
  return sources;
}

function composition(packs) {
  return JSON.stringify(packs.map(pack => [pack.id, pack.questions.map(question => [sourceFile(question), String(question._sourceQuestionNo)])]));
}

function changedAnswers(previous, current) {
  return previous.flatMap((pack, packIndex) => pack.questions.flatMap((question, index) => {
    const updated = current[packIndex].questions[index];
    if (JSON.stringify(question.answer) === JSON.stringify(updated.answer)) return [];
    return [{ packId: pack.id, ordinal: index + 1, sourceFile: sourceFile(updated), sourceQuestionNo: updated._sourceQuestionNo,
      previousAnswer: question.answer ?? null, newAnswer: updated.answer ?? null,
      sameProblemAndChoices: (question.content ?? question.question) === (updated.content ?? updated.question) &&
        JSON.stringify(question.choices) === JSON.stringify(updated.choices) }];
  }));
}

function refreshAssessmentPacks(root, { check, rebuildSecond } = {}) {
  if (!rebuildSecond && path.resolve(root) !== ROOT) throw new Error('ASSESSMENT_SECOND_SEMESTER_BUILDER_REQUIRED_FOR_OTHER_ROOT');
  const [first, second] = readPacks(root);
  const firstBefore = structuredClone(first.data.packs);
  const sources = readPackSources(root, firstBefore.concat(second.data.packs));
  syncPacks(first.data, file => sources.get(file));
  const rebuilt = (rebuildSecond ?? buildAllPacks)({ refresh: true, existingOnly: true });
  const candidates = [
    { ...first, before: firstBefore, after: first.data.packs, output: render(first.raw, first.data) },
    { ...second, before: second.data.packs, after: rebuilt.packs, output: renderFile(rebuilt.packs, rebuilt.summary) }
  ];
  for (const candidate of candidates) {
    if (composition(candidate.before) !== composition(candidate.after)) throw new Error(`ASSESSMENT_PACK_COMPOSITION_CHANGED:${candidate.file}`);
  }
  const changed = candidates.filter(candidate => candidate.raw !== candidate.output);
  if (!check) for (const candidate of changed) fs.writeFileSync(path.join(root, candidate.file), candidate.output, 'utf8');
  return {
    changedPaths: changed.map(candidate => candidate.file),
    answerChanges: changed.flatMap(candidate => changedAnswers(candidate.before, candidate.after))
  };
}

if (require.main === module) {
  const check = process.argv.includes('--check');
  const report = refreshAssessmentPacks(ROOT, { check });
  console.log(JSON.stringify(report));
  if (check && report.changedPaths.length) process.exitCode = 1;
}

module.exports = { ASSESSMENT_PACK_OUTPUTS: PACKS.map(([file]) => file), assessmentPackInputs, refreshAssessmentPacks };
