import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';

const root = path.resolve(import.meta.dirname, '..');
const read = relative => fs.readFileSync(path.join(root, relative), 'utf8');
const cases = [
  { school: '팔마고', stem: '22_팔마고_1학기_중간_고2_수학I_유사', count: 22, quoted: [11, 16, 20], numberLine: [18] },
  { school: '제일고', stem: '22_제일고_1학기_중간_고2_수학I_유사', count: 21, quoted: [10, 13, 16, 17], numberLine: [19] },
];
const bankFor = stem => {
  const context = { window: {} };
  vm.runInNewContext(read(`archive/exams/similar/high/h2/1mid/${stem}.js`), context);
  return context.window.questionBank;
};
const planPath = (stem, qid) => `archive/tools/geometry-equation/production/plans/${stem}/q${String(qid).padStart(2, '0')}-solution.plan.json`;
const atPath = (obj, target) => target.replace(/\[(\d+)\]/g, '.$1').split('.').reduce((o, k) => o?.[k], obj);
const audit = read('docs/operations/h2-1mid-jeil22-palma22-svg-plan-20261201.md');

test('current source has independent problem/solution audit verdicts for all 86 axes', () => {
  for (const { school, stem, count } of cases) {
    const bank = bankFor(stem);
    assert.equal(bank.length, count);
    assert.deepEqual(Array.from(bank, q => q.id), Array.from({ length: count }, (_, i) => i + 1));
    const section = audit.split(`## ${school} —`)[1].split('## ')[0];
    for (const q of bank) {
      assert.ok(q.content && q.solution && q.answer, `${school} q${q.id} source`);
      const row = section.split('\n').find(line => line.startsWith(`| ${String(q.id).padStart(2, '0')} |`));
      assert.ok(row, `${school} q${q.id} has no audit row`);
      const cells = row.split('|').map(x => x.trim());
      assert.match(cells[2], /^(EXEMPT|BENEFICIAL|REQUIRED)$/);
      assert.match(cells[3], /^(EXEMPT|BENEFICIAL|REQUIRED)$/);
      assert.ok(cells[4].length >= 15, `${school} q${q.id} has no math/feature reasoning`);
    }
  }
});

test('all official graph plans bind literal source quotes and all mappings resolve', () => {
  let paths = 0, quoted = 0, noQuote = 0;
  for (const { school, stem, quoted: required, numberLine } of cases) {
    const bank = bankFor(stem);
    for (const qid of [...required, ...numberLine]) {
      const p = JSON.parse(read(planPath(stem, qid)));
      const q = bank.find(item => item.id === qid);
      if (required.includes(qid)) {
        assert.notEqual(p.capability, 'number-line-figure-v1');
        assert.ok(p.sourceQuote && p.sourceQuote.length >= 12 && p.sourceQuote.length <= 40);
        assert.ok(q.content.includes(p.sourceQuote) || q.solution.includes(p.sourceQuote), `${school} q${qid} quote not literal`);
        quoted++;
      } else {
        assert.equal(p.capability, 'number-line-figure-v1');
        assert.equal(p.sourceQuote, undefined, `${school} q${qid} forbidden top-level field`);
        noQuote++;
      }
      assert.ok(p.newVisualInformation?.length && p.newVisualInformation.every(Boolean));
      assert.ok(p.sourceConditions?.length);
      for (const condition of p.sourceConditions) {
        const mappings = (Array.isArray(condition.mappedTo) ? condition.mappedTo : [condition.mappedTo])
          .flatMap(v => String(v).split(',').map(x => x.trim())).filter(Boolean);
        assert.ok(mappings.length, `${school} q${qid} missing mappedTo`);
        for (const target of mappings) {
          assert.notEqual(atPath(p, target), undefined, `${school} q${qid} unmapped ${target}`);
          paths++;
        }
      }
    }
  }
  assert.equal(quoted, 7);
  assert.equal(noQuote, 2);
  assert.equal(paths, 37);
});

test('source math anchors remain consistent with non-rendered plan values', () => {
  const close = (a, b) => assert.ok(Math.abs(a - b) < 1e-10, `${a} != ${b}`);
  const palma = cases[0].stem, jeil = cases[1].stem;
  const p16 = JSON.parse(read(planPath(palma, 16)));
  const p20 = JSON.parse(read(planPath(palma, 20)));
  const j13 = JSON.parse(read(planPath(jeil, 13)));
  const j16 = JSON.parse(read(planPath(jeil, 16)));
  const j17 = JSON.parse(read(planPath(jeil, 17)));
  assert.deepEqual([3, 4, 5], Array.from({ length: 9 }, (_, i) => i + 1).filter(a => 9 < a * a + 1 && a * a + 1 < 27));
  assert.deepEqual(p16.graphPlan.coefficients, ['1', '10', '-1']);
  assert.deepEqual(p20.graphPlan.coefficients, ['0', '10', '-1']);
  assert.deepEqual(j13.graphPlan.coefficients, ['0', '12', '-1']);
  close(10 * 5 - 5 ** 2, 25);
  close(12 * 6 - 6 ** 2, 36);
  close(1 + 1/2 + 1/4 + 1/8, 15/8);
  close(Math.sin(Math.PI * 10 / 4), 1);
  assert.equal(j16.graphPlan.ratePi, '1/4');
  assert.deepEqual(j17.graphPlan.coefficients, ['4', '1/2', '0']);
  close(4 * Math.sin((7 * Math.PI / 6) / 2 - Math.PI / 12), 4);
  close(4 * Math.sin((19 * Math.PI / 6) / 2 - Math.PI / 12), -4);
  assert.equal((8 - 3) ** 2 + (3 - 8) ** 2, 50);
  assert.equal(Array.from({ length: 5 }, (_, i) => i + 6).reduce((a, b) => a + b), 40);
  assert.ok(0.63 ** 5 <= 0.1 && 0.64 ** 5 > 0.1);
});

test('existing linked SVGs are present and statically have a title and description', () => {
  for (const { stem } of cases) {
    for (const q of bankFor(stem)) {
      if (!q.solutionImage) continue;
      const relative = q.solutionImage.replace(/^assets\//, 'archive/assets/');
      const xml = read(relative);
      assert.match(xml, /<svg\b/);
      assert.match(xml, /<title\b/);
      assert.match(xml, /<desc\b/);
    }
  }
});
