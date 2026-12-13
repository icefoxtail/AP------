'use strict';
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const { test } = require('node:test');
const { runInNewContext } = require('node:vm');

const read = file => readFileSync(join(__dirname, '..', file), 'utf8');
const uid = 'ALITE-JEIL25-2FINAL-Q18-A1';

function value(text) {
  const plain = text.replace(/\$/g, '').replace(/\\d?frac\{(\d+)\}\{(\d+)\}/g, '$1/$2');
  assert.match(plain, /^\d+(?:\/[1-9]\d*)?$/);
  const [n, d = 1] = plain.split('/').map(Number);
  return n / d;
}

test('제일고 Q18 A1 원천·생성본·학생 보기에서 합성함수의 세 부분 넓이 합이 유일한 정답이다', () => {
  const draft = JSON.parse(read('alive/06_EXECUTION/H1_SCHOOL_EXPANSION/2025/25_제일고_2학기_기말_고1/GPT_QID9_Q18_CREATE_DRAFT.json'));
  const window = {};
  runInNewContext(read('archive/generated/lite/v1/2022/H1/H22-C2-07-FUNCTION_COMPOSITION/shards/qid9-987233466e02-q18.js'), { window });
  const consumer = JSON.parse(read('archive/data/generated-lite-consumer/v1/shards/H22-C2-07-FUNCTION_COMPOSITION/qid9-987233466e02-q18.json'));

  // f의 분기점과 f(x)=1인 점에서 나누고, 검토 기록의 합계와 별도로 사다리꼴 넓이를 계산한다.
  const f = x => x < 1 ? 1 - x : 2 * x - 2;
  const g = y => y < 1 ? y + 2 : 6 - 3 * y;
  const xs = [0, 1, 1.5, 2];
  const parts = xs.slice(1).map((x, i) => (x - xs[i]) * (g(f(x)) + g(f(xs[i]))) / 2);
  const total = parts.reduce((sum, part) => sum + part, 0);
  assert.equal(total, 9 / 2);
  const source = draft.questions.find(q => q.uid === uid);
  const proof = source.review.mathSelfCheckEvidence;
  assert.deepEqual(proof.independentAreaParts.map(value), parts);
  assert.equal(value(proof.independentAreaTotal), total);
  assert.equal(value(proof.expectedAnswer), total);

  for (const q of [source, window.questionBank.find(q => q.uid === uid),
    consumer.records.find(row => row.generatedUid === uid).question]) {
    const choices = Array.from(q.choices, value);
    assert.equal(choices.filter(n => n === total).length, 1);
    assert.equal(choices['①②③④⑤'.indexOf(q.answer)], total);
    assert.equal(q.answer, proof.correctChoice);
    assert.match(q.solution, /=\\d?frac\{?9\}?\{?2\}?\$/);
  }
});
