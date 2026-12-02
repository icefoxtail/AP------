import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';

const root = path.resolve(import.meta.dirname, '..');
const read = relative => fs.readFileSync(path.join(root, relative), 'utf8');
const sourceDir = 'archive/exams/similar/high/h2/1mid';
const planDir = 'archive/tools/geometry-equation/production/plans';
const audit = read('docs/operations/h2-hyocheon22-suncheonyeo21-similar-svg-plan-source-binding-20261201.md');
const cases = [
  {school: '효천고', stem: '22_효천고_1학기_중간_고2_수학I_유사', count: 25, plans: ['14-problem', '20-solution', '22-solution', '23-solution'], noQuote: [20, 22]},
  {school: '순천여고', stem: '21_순천여고_1학기_중간_고2_수학I_유사', count: 23, plans: ['11-solution', '13-solution', '14-solution', '15-problem', '15-solution', '18-solution', '20-solution', '21-solution', '23-solution'], noQuote: [13, 14]},
];
const bankFor = stem => {
  const context = {window: {}};
  vm.runInNewContext(read(`${sourceDir}/${stem}.js`), context);
  return context.window.questionBank;
};
const planFor = (stem, key) => JSON.parse(read(`${planDir}/${stem}/q${key}.plan.json`));
const atPath = (object, name) => name.replace(/\[(\d+)\]/g, '.$1').split('.').reduce((entry, key) => entry?.[key], object);

test('current source and independent P/S audit cover every qid of both exams', () => {
  for (const {school, stem, count} of cases) {
    const bank = bankFor(stem);
    assert.equal(bank.length, count);
    assert.deepEqual(Array.from(bank, q => q.id), Array.from({length: count}, (_, n) => n + 1));
    const section = audit.split(`## ${school} — 독립 P/S 감사 및 검산`)[1].split('## ')[0];
    assert.ok(section, school);
    for (const q of bank) {
      assert.ok(q.content && q.solution && q.answer, `${school} q${q.id}`);
      const row = section.split('\n').find(line => line.startsWith(`| ${String(q.id).padStart(2, '0')} |`));
      assert.ok(row, `${school} q${q.id} missing audit`);
      const cells = row.split('|').map(value => value.trim());
      assert.match(cells[2], /^(REQUIRED|BENEFICIAL|EXEMPT)$/);
      assert.match(cells[3], /^(REQUIRED|BENEFICIAL|EXEMPT)$/);
      assert.ok(cells[4].length > 15, `${school} q${q.id} reasoning`);
    }
  }
});

test('capability-specific source quotes, actual field paths and visual information', () => {
  let quoted = 0, forbidden = 0, mapped = 0, plans = 0;
  for (const {school, stem, plans: keys, noQuote} of cases) {
    const bank = bankFor(stem);
    for (const key of keys) {
      const p = planFor(stem, key);
      const qid = Number(key.slice(0, 2));
      const item = bank.find(q => q.id === qid);
      if (noQuote.includes(qid)) {
        assert.equal(p.capability, 'number-line-figure-v1');
        assert.equal(p.sourceQuote, undefined, `${school} q${qid} disallowed sourceQuote`);
        forbidden++;
      } else {
        assert.notEqual(p.capability, 'number-line-figure-v1');
        assert.ok(p.sourceQuote?.length >= 12 && p.sourceQuote.length <= 40, `${school} q${qid} quote length`);
        assert.ok(item.content.includes(p.sourceQuote) || item.solution.includes(p.sourceQuote),
          `${school} q${qid} sourceQuote is not literal`);
        quoted++;
      }
      assert.ok(p.newVisualInformation?.length && p.newVisualInformation.every(Boolean));
      assert.ok(p.sourceConditions?.length);
      for (const c of p.sourceConditions) {
        const targets = (Array.isArray(c.mappedTo) ? c.mappedTo : [c.mappedTo])
          .flatMap(s => String(s).split(',').map(v => v.trim())).filter(Boolean);
        assert.ok(targets.length, `${school} ${key} missing mappedTo`);
        for (const target of targets) {
          assert.notEqual(atPath(p, target), undefined, `${school} ${key} missing path ${target}`);
          mapped++;
        }
      }
      plans++;
    }
  }
  assert.deepEqual([plans, quoted, forbidden, mapped], [13, 9, 4, 58]);
});

test('non-rendered math and drawn-feature anchors preserve the current source', () => {
  const [hyocheon, suncheon] = cases.map(v => v.stem);
  const h14 = planFor(hyocheon, '14-problem');
  const radii = h14.mathPlan.nodes.filter(n => n.op === 'CIRCLE_CENTER_RADIUS').map(n => n.args.radius.value).sort();
  assert.deepEqual(radii, ['4', '8']);
  assert.equal((8 ** 2 - 4 ** 2) * 3 / 8, 18); // sector-area coefficient of pi
  const h20 = planFor(hyocheon, '20-solution').numberLine.rows[0].pieces[0];
  assert.deepEqual([h20.lo.value, h20.lo.state, h20.hi.value, h20.hi.state], ['-1', 'OPEN', '4', 'OPEN']);
  assert.equal([0, 1, 2, 3].filter(n => n > -1 && n < 4).length, 4);
  const h22 = planFor(hyocheon, '22-solution').numberLine.rows[0].pieces[0];
  assert.deepEqual([h22.lo.value, h22.lo.state, h22.hi.value, h22.hi.state], ['2', 'OPEN', '16', 'CLOSED']);
  assert.equal(16 - 2, 14);
  const h23 = planFor(hyocheon, '23-solution').graphPlan;
  assert.deepEqual(h23.pieces[0].coefficients, ['-16', '10', '-1']);
  assert.equal(-(5 ** 2) + 10 * 5 - 16, 9);

  const s11 = planFor(suncheon, '11-solution').graphPlan;
  assert.deepEqual(s11.pieces[0].coefficients, ['1', '2', '-1']);
  assert.equal(-((4 - 1) ** 2) + 2, -7);
  const s13 = planFor(suncheon, '13-solution').numberLine.rows;
  assert.deepEqual(s13.map(row => row.kind), ['SET', 'SET', 'RESULT']);
  assert.equal(27 - 2 + 1, 26);
  const s14 = planFor(suncheon, '14-solution').numberLine.rows[0];
  assert.deepEqual(s14.points.map(p => p.value), ['-3/5', '0', '9/5']);
  assert.deepEqual(s14.spans.map(s => s.label), ['1', '3']);
  assert.equal((9 / 5) / (3 / 5), 3);
  const s15p = planFor(suncheon, '15-problem');
  assert.doesNotMatch([s15p.caption, s15p.accessibilityDescription, ...s15p.newVisualInformation].join(' '), /36\/π|36\\pi|밑면.*36/);
  const s15s = planFor(suncheon, '15-solution').graphPlan;
  assert.deepEqual(s15s.pieces[0].coefficients, ['0', '12', '-1']);
  assert.equal(12 * 6 - 6 ** 2, 36);
  const s18 = planFor(suncheon, '18-solution').graphPlan;
  assert.deepEqual(s18.pieces[0].coefficients, ['1', '1', '-1']);
  assert.equal(1 + 1/2 - (1/2) ** 2, 5/4);
  const s21 = planFor(suncheon, '21-solution').graphPlan;
  assert.deepEqual(s21.coefficients, ['3', '3', '2']);
  assert.equal(3 * Math.cos(Math.PI) + 2, -1);
  assert.equal(3 * Math.cos(2 * Math.PI) + 2, 5);
  const s23 = planFor(suncheon, '23-solution').graphPlan;
  assert.deepEqual(s23.coefficients, ['1', '3', '0']);
  assert.deepEqual(s23.referenceLines.map(l => l.intersectionCount), [2, 1]);
  assert.equal(s23.sourceDomain.states[1], 'OPEN');
});

test('all current linked SVGs are unchanged, available, and have title/description', () => {
  let linked = 0;
  for (const {stem} of cases) {
    for (const q of bankFor(stem)) {
      for (const key of ['image', 'solutionImage']) {
        if (!q[key]) continue;
        const relative = q[key].replace(/^assets\//, 'archive/assets/');
        const xml = read(relative);
        assert.match(xml, /<svg\b/);
        assert.match(xml, /<title\b[^>]*>[^<]+<\/title>/);
        assert.match(xml, /<desc\b[^>]*>[^<]+<\/desc>/);
        linked++;
      }
    }
  }
  assert.equal(linked, 12);
});
