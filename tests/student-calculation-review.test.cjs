const { test } = require('node:test');
const assert = require('node:assert/strict');
global.CalculationSelection = require('../archive/calculation/selection.js');
const review = require('../apmath/student/calculation-review.js');

test('계산력 채점은 모든 O, 일부 X, 미표시를 구분한다', () => {
  assert.deepEqual(review.grading(3, { 1: 'o', 2: 'o', 3: 'o' }), { wrong: [], missing: [], correct: 3 });
  assert.deepEqual(review.grading(3, { 1: 'x', 2: 'o', 3: 'x' }), { wrong: [1, 3], missing: [], correct: 1 });
  assert.deepEqual(review.grading(3, { 2: 'x' }), { wrong: [2], missing: [1, 3], correct: 0 });
});

test('계산력 오답의 변형은 회차를 보존하고 틀린 것만 새 문제로 이어진다', async () => {
  const questions = Array.from({ length: 8 }, (_, i) => ({ questionUid: `q${i}`, skillId: 's', grade:'M2', family: `f${i}`, practiceLevel: i === 7 ? 2 : 1, sourceFingerprint: `fp${i}`, content: `x+${i}`, answer: `$${i}$`, solution: `$${i}$` }));
  const oldFetch = global.fetch;
  global.fetch = async () => ({ ok: true, json: async () => ({ skill: { id: 's', grade:'M2', questions } }) });
  const values = new Map();
  const storage = { getItem: key => values.get(key) || null, setItem: (key, value) => values.set(key, value) };
  const exam = { assignment_id: 'A', mixed_payload_json: JSON.stringify({ meta: { sourceKind: 'calculation-practice-v1' }, questions: questions.slice(0, 2) }) };
  const serverItems = [];
  const remote = { enabled: () => true, get: async () => ({ ok: true, items: serverItems }), post: async ({ items }) => { serverItems.push(...items); return { ok: true }; } };
  const options = { exam, studentId: 'S', wrongIds: [2, 1, 2], storage, remote, baseUrl: 'https://example.com/apmath/student/', random: () => 0 };
  try {
    const first = await review.prepare(options);
    assert.equal(first.questions.length, 2);
    assert(first.questions.every(q => q.practiceLevel === 1));
    assert.deepEqual(first.questions.map(q => q.ssSrc), [1, 2]);
    assert(first.questions.every(q => !['q0', 'q1'].includes(q.questionUid)));
    const again = await review.prepare(options);
    assert.deepEqual(again.questions.map(q => q.questionUid), first.questions.map(q => q.questionUid));
    await assert.rejects(review.prepare({ ...options, next: true, currentItems: [] }), /CALC_ROUND_UNFINISHED/);
    const next = await review.prepare({ ...options, next: true, currentItems: [{ k: first.questions[0].ssKey, r: 'w' }, { k: first.questions[1].ssKey, r: 'c' }] });
    assert.equal(next.questions.length, 1);
    assert.equal(next.questions[0].ssSrc, 1);
    assert(!first.questions.some(q => q.questionUid === next.questions[0].questionUid));
    const otherDevice = { ...options, wrongIds: [2, 1], storage: { getItem: () => null, setItem() {} } };
    const recovered = await review.prepare(otherDevice);
    assert.equal(recovered.questions[0].questionUid, next.questions[0].questionUid);
    const third = await review.prepare({ ...otherDevice, next: true, currentItems: [{ k: next.questions[0].ssKey, r: 'w' }] });
    assert(!serverItems.slice(0, -1).some(item => item.u === third.questions[0].questionUid));
  } finally { global.fetch = oldFetch; }
});

test('포털이 발행 단계만 고르고, 내용이 검증된 옛 발행본은 UID로 복원한다', async () => {
  const questions = Array.from({ length: 5 }, (_, i) => ({ questionUid: `p${i}`, skillId: 's', grade:'M2', family: `f${i}`, practiceLevel: i === 2 ? 2 : 1, sourceFingerprint: `fp${i}`, content: `x+${i}`, answer: `$${i}$`, solution: `$${i}$` }));
  const oldFetch = global.fetch;
  global.fetch = async () => ({ ok: true, json: async () => ({ skill: { id: 's', grade:'M2', questions } }) });
  const makeOptions = question => ({ exam: { assignment_id: 'A', mixed_payload_json: JSON.stringify({ meta: { sourceKind: 'calculation-practice-v1' }, questions: [question] }) }, studentId: 'S', wrongIds: [1], storage: { getItem: () => null, setItem() {} }, remote: { enabled: () => true, get: async () => ({ ok: true, items: [] }), post: async () => ({ ok: true }) }, baseUrl: 'https://example.com/apmath/student/', random: () => 0 });
  try {
    const current = await review.prepare(makeOptions(questions[0]));
    assert.equal(current.questions[0].practiceLevel, 1);
    const { practiceLevel, ...legacy } = questions[0];
    const restored = await review.prepare(makeOptions(legacy));
    assert.equal(restored.questions[0].practiceLevel, 1);
    await assert.rejects(review.prepare(makeOptions({ ...questions[0], practiceLevel: 2 })), /ORIGINAL_LEVEL_UNRESOLVED/);
    await assert.rejects(review.prepare(makeOptions({ ...questions[0], grade: 'M3' })), /ORIGINAL_LEVEL_UNRESOLVED/);
    await assert.rejects(review.prepare(makeOptions({ ...legacy, content: 'changed' })), /ORIGINAL_LEVEL_UNRESOLVED/);
  } finally { global.fetch = oldFetch; }
});

test('교사 저장 학년과 단계에 맞는 발행본 및 예전 중1 발행본을 소비한다', async () => {
  const bank = (grade, id) => Array.from({ length: 6 }, (_, i) => ({ questionUid: `${id}-${i}`, skillId: id, grade, family: `family-${i}`, practiceLevel: i === 5 ? 2 : 3, sourceFingerprint: `fingerprint-${id}-${i}`, content: `$x+${i}$`, answer: `$${i}$`, solution: `$${i}$` }));
  const m2 = bank('M2', 'm2-skill'), m1 = bank('M1', 'm1-skill');
  const oldFetch = global.fetch;
  global.fetch = async url => {
    const questions = String(url).includes('m2-skill') ? m2 : m1;
    return { ok: true, json: async () => ({ skill: { id: questions[0].skillId, grade: questions[0].grade, questions } }) };
  };
  const options = (q, grade) => ({ exam: { assignment_id: 'A', mixed_payload_json: JSON.stringify({ meta: { sourceKind: 'calculation-practice-v1', grade }, selection_filters: { grade, practiceLevel: 3, primaryPaths: [], sourceFiles: [`calculation/${q.skillId}.js`] }, questions: [q] }) }, studentId: 'S', wrongIds: [1], storage: { getItem: () => null, setItem() {} }, remote: { enabled: () => true, get: async () => ({ ok: true, items: [] }), post: async () => ({ ok: true }) }, baseUrl: 'https://example.com/apmath/student/', random: () => 0 });
  try {
    const issued = await review.prepare(options(m2[0], '중2'));
    assert.equal(issued.questions[0].grade, 'M2');
    assert.equal(issued.questions[0].practiceLevel, 3);
    await assert.rejects(review.prepare(options({ ...m2[0], grade: 'M3' }, '중2')), /ORIGINAL_LEVEL_UNRESOLVED/);
    await assert.rejects(review.prepare(options({ ...m2[0], practiceLevel: 2 }, '중2')), /ORIGINAL_LEVEL_UNRESOLVED/);
    const { practiceLevel, ...legacy } = m1[0];
    const restored = await review.prepare(options(legacy, '중1'));
    assert.equal(restored.questions[0].grade, 'M1');
    assert.equal(restored.questions[0].practiceLevel, 3);
    const invalidGrade = { ...m2[1], grade: 'M3' };
    const originalFetch = global.fetch;
    global.fetch = async () => ({ ok: true, json: async () => ({ skill: { id: 'm2-skill', grade: 'M2', questions: [m2[0], invalidGrade, m2[2]] } }) });
    const guarded = await review.prepare({ ...options(m2[0], '중2'), random: () => 0.999 });
    assert.equal(guarded.questions[0].grade, 'M2');
    global.fetch = originalFetch;
  } finally { global.fetch = oldFetch; }
});
