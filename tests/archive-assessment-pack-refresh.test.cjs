'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const test = require('node:test');
const { ASSESSMENT_PACK_OUTPUTS, assessmentPackInputs, refreshAssessmentPacks } = require('../tools/ci/refresh-archive-assessment-packs.cjs');
const { renderFile } = require('../archive/tools/assessment-mock/build-m1-2final-mock.cjs');

function fixture(t) {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'archive-assessment-refresh-'));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  const write = (relative, text) => {
    const file = path.join(root, relative);
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, text);
  };
  const read = relative => fs.readFileSync(path.join(root, relative), 'utf8');
  const firstSource = 'types/middle/m1/fixture.js';
  const secondSource = 'original/middle/m2/2final/fixture.js';
  const first = { id: 1, _sourceFile: firstSource, _sourceQuestionNo: 1, answer: '2', image: 'retired.svg', level: '중', tags: ['기존 분류'] };
  const second = { id: 2, _sourceFile: secondSource, _sourceQuestionNo: 2, answer: '3' };
  const pack = { id: 'second', questions: [second] };
  const summary = { questionCount: 1 };
  const [firstOutput, secondOutput] = ASSESSMENT_PACK_OUTPUTS;
  write(firstOutput, `// fixture\n(function(){\n  window.APMATH_ASSESSMENT_PACKS_1SEM = ${JSON.stringify({ packs: [{ id: 'first', questions: [first] }] }, null, 2)}\n})();\n`);
  write(secondOutput, renderFile([pack], summary));
  write(`archive/exams/${firstSource}`, "window.questionBank = [{id:1, answer:'4', image:'restored.png'}];\n");
  write(`archive/exams/${secondSource}`, "window.questionBank = [{id:2, answer:'3'}];\n");
  const rebuildSecond = options => {
    assert.deepEqual(options, { refresh: true, existingOnly: true });
    return { packs: [pack], summary };
  };
  return { root, write, read, firstSource, secondSource, firstOutput, secondOutput, rebuildSecond };
}

test('only bound source files affect the assessment lane and refresh preserves composition, reports changed answers and is idempotent', t => {
  const f = fixture(t);
  const inputs = assessmentPackInputs(f.root);
  assert(inputs.includes(`archive/exams/${f.firstSource}`));
  assert(inputs.includes(`archive/exams/${f.secondSource}`));
  assert(!inputs.includes('archive/exams/'));
  const before = f.read(f.firstOutput);
  const check = refreshAssessmentPacks(f.root, { check: true, rebuildSecond: f.rebuildSecond });
  assert.deepEqual(check, { changedPaths: [f.firstOutput], answerChanges: [{ packId: 'first', ordinal: 1, sourceFile: f.firstSource, sourceQuestionNo: 1,
    previousAnswer: '2', newAnswer: '4', sameProblemAndChoices: true }] });
  assert.equal(f.read(f.firstOutput), before);
  assert.deepEqual(refreshAssessmentPacks(f.root, { rebuildSecond: f.rebuildSecond }), check);
  assert.match(f.read(f.firstOutput), /restored\.png/);
  assert.match(f.read(f.firstOutput), /"level": "중"/);
  assert.match(f.read(f.firstOutput), /기존 분류/);
  assert.deepEqual(refreshAssessmentPacks(f.root, { rebuildSecond: f.rebuildSecond }), { changedPaths: [], answerChanges: [] });
});

test('a missing or ambiguous bound question leaves both packs untouched', t => {
  const f = fixture(t);
  const before = ASSESSMENT_PACK_OUTPUTS.map(f.read);
  const source = `archive/exams/${f.secondSource}`;
  f.write(source, 'window.questionBank = [{id:20}];');
  assert.throws(() => refreshAssessmentPacks(f.root, { rebuildSecond: f.rebuildSecond }), /ASSESSMENT_SOURCE_QUESTION_REQUIRED/);
  f.write(source, 'window.questionBank = [{id:2},{id:"2"}];');
  assert.throws(() => refreshAssessmentPacks(f.root, { rebuildSecond: f.rebuildSecond }), /ASSESSMENT_DUPLICATE_SOURCE_QUESTION/);
  assert.deepEqual(ASSESSMENT_PACK_OUTPUTS.map(f.read), before);
});

test('a generated pack addition leaves both packs untouched', t => {
  const f = fixture(t);
  const before = ASSESSMENT_PACK_OUTPUTS.map(f.read);
  const rebuildSecond = options => {
    const existing = f.rebuildSecond(options);
    existing.packs.push({ ...existing.packs[0], id: 'new' });
    return existing;
  };
  assert.throws(() => refreshAssessmentPacks(f.root, { rebuildSecond }), /ASSESSMENT_PACK_COMPOSITION_CHANGED/);
  assert.deepEqual(ASSESSMENT_PACK_OUTPUTS.map(f.read), before);
});

test('refresh cannot read a second-semester pack from a different checkout', t => {
  const f = fixture(t);
  assert.throws(() => refreshAssessmentPacks(f.root, { check: true }), /ASSESSMENT_SECOND_SEMESTER_BUILDER_REQUIRED_FOR_OTHER_ROOT/);
});
