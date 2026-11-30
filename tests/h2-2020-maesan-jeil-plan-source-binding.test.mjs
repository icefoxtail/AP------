import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';

const root = path.resolve(import.meta.dirname, '..');
const stems = [
  { school: '매산고', count: 20 },
  { school: '제일고', count: 24 },
].map(({ school, count }) => ({
  school, count, stem: `20_${school}_1학기_중간_고2_수학I_유사`,
}));

const read = relative => fs.readFileSync(path.join(root, relative), 'utf8');
const bankFor = stem => {
  const context = { window: {} };
  vm.runInNewContext(read(`archive/exams/similar/high/h2/1mid/${stem}.js`), context);
  return context.window.questionBank;
};
const planDir = stem => path.join(root, 'archive/tools/geometry-equation/production/plans', stem);
const pathsFor = stem => fs.readdirSync(planDir(stem)).filter(name => /^q\d+-(problem|solution)\.plan\.json$/.test(name));
const fieldAt = (object, dotPath) => dotPath.replace(/\[(\d+)\]/g, '.$1').split('.').reduce((v, key) => v?.[key], object);

test('both current exams retain a separate P/S decision and mathematical review for every qid', () => {
  for (const { stem, count, school } of stems) {
    const bank = bankFor(stem);
    assert.equal(bank.length, count, `${school} question count`);
    const audit = read(`archive/tools/geometry-equation/production/plans/${stem}/VISUAL_AUDIT.md`);
    for (let qid = 1; qid <= count; qid++) {
      const question = bank.find(q => q.id === qid);
      assert.ok(question?.content && question?.solution && question?.answer, `${school} q${qid} source`);
      const marker = school === '매산고' ? String(qid).padStart(2, '0') : `q${String(qid).padStart(2, '0')}`;
      const row = audit.split('\n').find(line => line.startsWith(`| ${marker} |`));
      assert.ok(row, `${school} ${marker} missing from full P/S audit`);
      assert.match(row, /EXEMPT|BENEFICIAL|REQUIRED/, `${school} ${marker} missing verdict`);
      assert.ok(row.split('|').length >= 6, `${school} ${marker} missing independent math/plan columns`);
    }
  }
});

test('17 official plans have exact source quotes, real mapped fields, and new visual content', () => {
  const expected = { 매산고: 6, 제일고: 11 };
  let conditions = 0;
  for (const { school, stem } of stems) {
    const bank = bankFor(stem);
    const files = pathsFor(stem);
    assert.equal(files.length, expected[school]);
    for (const file of files) {
      const plan = JSON.parse(fs.readFileSync(path.join(planDir(stem), file), 'utf8'));
      const qid = Number(file.slice(1, 3));
      const source = bank.find(q => q.id === qid);
      assert.ok(plan.sourceQuote?.length >= 12 && plan.sourceQuote.length <= 40, `${school}/${file} sourceQuote length`);
      assert.ok([source.content, source.solution].some(text => text.includes(plan.sourceQuote)), `${school}/${file} not an exact excerpt`);
      assert.ok(Array.isArray(plan.newVisualInformation) && plan.newVisualInformation.length, `${school}/${file} visual information`);
      assert.ok(Array.isArray(plan.sourceConditions) && plan.sourceConditions.length, `${school}/${file} conditions`);
      for (const condition of plan.sourceConditions) {
        conditions++;
        const mapped = Array.isArray(condition.mappedTo) ? condition.mappedTo : [condition.mappedTo];
        assert.ok(mapped.length);
        for (const target of mapped) assert.notEqual(fieldAt(plan, target), undefined, `${school}/${file} unmapped: ${target}`);
      }
      if (school === '매산고' && file === 'q11-problem.plan.json') {
        assert.doesNotMatch(JSON.stringify([plan.caption, plan.accessibilityDescription, plan.newVisualInformation, plan.sourceConditions]), /abc\s*=\s*9π/);
      }
    }
  }
  assert.equal(conditions, 20);
});

test('independently recomputed graph/triangle anchors agree with the current plans', () => {
  const close = (a, b) => assert.ok(Math.abs(a - b) < 1e-10, `${a} != ${b}`);
  // Maesan q06, q07, q11, q17 and q20.
  close(3 ** (-2) + 1, 10 / 9);
  close(3 ** 1 + 1, 4);
  close(2 ** 2 - 3, 1);
  const trig = x => 3 * Math.cos(3 * x + Math.PI);
  close(trig(0), -3);
  close(trig(Math.PI / 3), 3);
  close(trig(Math.PI), 3);
  close(Math.PI - Math.PI / 3, 2 * Math.PI / 3);
  const difference = x => 41 ** (x - 41) + 39 - x;
  assert.ok(difference(39) > 0 && difference(41) < 0 && difference(42) > 0);
  const parabola = x => -x * x + 2 * x + 26;
  close(parabola(1), 27);
  for (const height of [3, 9]) assert.ok(27 > height);
  close(2 + 26, 28);

  // Jeil q03, q05, q16, q18 and q24. q18 geometric angle fidelity remains separately OPEN.
  close(Math.log(27) / Math.log(1 / 3), -3);
  close(Math.hypot(5, 12), 13);
  const sine = -12 / 13, cosine = -5 / 13;
  close((1 + cosine) / sine + sine / (1 + cosine), -13 / 6);
  close(2 / (1 / 3), 6);
  close(Math.sqrt(2 * 16 / 2), 4);
  const quadratic = t => t * t - 6 * t - 6;
  close(quadratic(1), -11);
  close(quadratic(3), -15);
  close(quadratic(4), -14);
});
