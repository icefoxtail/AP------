import test from 'node:test';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
import { pythonWorker } from '../production/worker.mjs';

// EXT-20261129 (eng-unsupported): multi-curve EXPRESSION rows draw any explicit y=f(x) of the bounded grammar
// (transcendental products, quotients, sums, compositions) that no coefficient kind carries.
const observerScript = fileURLToPath(new URL('../production/graph-observer-worker.py', import.meta.url));

const productPlan = {
  family: 'multi-curve',
  viewport: [-1, 3, -2, 16],
  axisTickValues: { x: ['1', '2'], y: ['5', '10'] },
  curves: [
    { id: 'f', kind: 'EXPRESSION', expression: 'x*exp(x)', domain: ['-1', '2'], label: 'y=x*e^x' },
    { id: 'g', kind: 'EXPRESSION', expression: 'exp(x)+exp(-x)', domain: ['-1', '2'], color: 'BLUE', hideLabel: true },
  ],
  regions: [{ id: 'band', between: ['g', 'f'], from: '0', to: '1' }],
};

const trigPlan = {
  family: 'multi-curve',
  viewport: [0, 4, -7, 3],
  axisTickValues: { x: ['1', '2', '3'], y: ['-5', '1'] },
  curves: [
    { id: 'p', kind: 'EXPRESSION', expression: '2*x*sin(x)', domain: ['0', 'pi'], hideLabel: true },
    { id: 'q', kind: 'EXPRESSION', expression: 'ln(x)/x', domain: ['1/2', '4'], color: 'WARM', hideLabel: true },
  ],
};

async function checked(packet, options) {
  const result = await pythonWorker(packet, options);
  assert.equal(result.status, 'OK', JSON.stringify(result.result));
  return result.result;
}

function curvePoints(svg, transform, id) {
  const tag = svg.match(new RegExp(`<polyline\\b[^>]*data-branch="CURVE_${id}"[^>]*/>`))?.[0];
  assert.ok(tag, `missing CURVE_${id}`);
  return tag.match(/points="([^"]+)"/)[1].split(/\s+/).map((pair) => pair.split(',').map(Number))
    .map(([px, py]) => [(px - transform.originX) / transform.sx, (transform.originY - py) / transform.sy]);
}

for (const [name, plan, ids, fns] of [
  ['product, sum and a region between', productPlan, ['f', 'g'], [(x) => x * Math.exp(x), (x) => Math.exp(x) + Math.exp(-x)]],
  ['trig product with a pi end and ln(x)/x', trigPlan, ['p', 'q'], [(x) => 2 * x * Math.sin(x), (x) => Math.log(x) / x]],
]) {
  test(`EXPRESSION multi-curve: ${name} renders and passes the independent observer`, async () => {
    const { graphPlan } = await checked({ action: 'frame_graph', graphPlan: plan });
    const { svg, transform } = await checked({ action: 'graph', graphPlan });
    const { result: obs } = await pythonWorker({ graphPlan, svg, transform }, { script: observerScript });
    assert.equal(obs.status, 'PASS', JSON.stringify(obs.errors));
    ids.forEach((id, index) => {
      const points = curvePoints(svg, transform, id);
      assert.ok(points.length > 20, `${id} sampled`);
      for (const [x, y] of points) assert.ok(Math.abs(y - fns[index](x)) < 1e-2 * Math.max(1, Math.abs(y)), `${id} off its curve at x=${x}`);
    });
  });
}

test('EXPRESSION refuses unknown names, implicit products, decimals, a pole inside the domain, abs and inverseOf', async () => {
  const one = (curve, extra = []) => ({ ...productPlan, regions: undefined, curves: [curve, ...extra] });
  const base = { id: 'a', kind: 'EXPRESSION', domain: ['0', '2'] };
  for (const [plan, code] of [
    [one({ ...base, expression: 'x*foo(x)' }), 'MULTI_CURVE_EXPRESSION_INVALID:a'],
    [one({ ...base, expression: '2x+1' }), 'MULTI_CURVE_EXPRESSION_INVALID:a'],
    [one({ ...base, expression: '0.5*x' }), 'MULTI_CURVE_EXPRESSION_INVALID:a'],
    [one({ ...base, expression: '1/(x-1)' }), 'MULTI_CURVE_EXPRESSION_UNDEFINED:a'],
    [one({ ...base, expression: 'ln(x-1)' }), 'MULTI_CURVE_EXPRESSION_UNDEFINED:a'],
    [one({ ...base, expression: 'x', abs: true }), 'MULTI_CURVE_CURVE_INVALID:a'],
    [one({ ...base, expression: 'x' }, [{ id: 'inv', inverseOf: 'a', domain: ['0', '2'] }]), 'MULTI_CURVE_INVERSE_UNSUPPORTED:inv'],
  ]) {
    delete plan.regions;
    const res = await pythonWorker({ action: 'frame_graph', graphPlan: plan });
    assert.equal(res.status, 'ERROR', JSON.stringify(plan.curves));
    assert.ok(String(res.result?.code || res.result?.message || res.result).includes(code), `${JSON.stringify(res)} expected ${code}`);
  }
});

test('EXPRESSION preserves hidden source-domain holes in both framing and observation', async () => {
  const bad = 'x*exp(x)*(sin(x)-sin(1/1000))^2/(sin(x)-sin(1/1000))^2';
  const secondHole = 'x*exp(x)*(sin(x)-sin(3))^2/(sin(x)-sin(3))^2';
  // sin(3) is attained on [-1, 2] at pi-3, so use a strictly positive denominator instead.
  const safe = 'x*exp(x)*(sin(x)-sin(-2))^2/(sin(x)-sin(-2))^2';
  const make = (expression) => ({ family: 'multi-curve', viewport: productPlan.viewport, axisTickValues: productPlan.axisTickValues, curves: [
    { id: 'f', kind: 'EXPRESSION', expression, domain: ['-1', '2'], hideLabel: true }, productPlan.curves[1],
  ] });
  for (const expression of [bad, secondHole, '0*ln((x-1/1000)^2)', '1/(x-1/1000)^2']) {
    const res = await pythonWorker({ action: 'frame_graph', graphPlan: make(expression) });
    assert.equal(res.status, 'ERROR', expression);
    assert.match(JSON.stringify(res.result), /MULTI_CURVE_EXPRESSION_UNDEFINED:f/);
  }
  const { graphPlan } = await checked({ action: 'frame_graph', graphPlan: make(safe) });
  const { svg, transform } = await checked({ action: 'graph', graphPlan });
  const { result: pass } = await pythonWorker({ graphPlan, svg, transform }, { script: observerScript });
  assert.equal(pass.status, 'PASS', JSON.stringify(pass.errors));
  const tampered = structuredClone(graphPlan);
  tampered.curves[0].expression = bad;
  const { result: failure } = await pythonWorker({ graphPlan: tampered, svg, transform }, { script: observerScript });
  assert.notEqual(failure.status, 'PASS');
  assert.match(JSON.stringify(failure.errors), /MULTI_CURVE_EXPRESSION_UNDEFINED:f/);
});
