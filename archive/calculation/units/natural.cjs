'use strict';

// 초등 자연수 사칙연산을 중1 학습의 선수 학습으로 제공한다.
const values = Array.from({ length: 22 }, (_, i) => i + 11).filter(n => n % 10 !== 0);
const math = s => `$${s}$`;
const solution = (note, steps) => [note, ...steps.map(math)].join('<br>');
const split = n => [Math.floor(n / 10) * 10, n % 10];
const operands = index => {
  if (!Number.isInteger(index) || index < 0 || index >= 400) throw new RangeError('index must be 0..399');
  return [Math.floor(index / 20), index % 20];
};
const item = (stem, answer, note, steps, family) => {
  let inChain = false;
  const shown = steps.map(step => {
    if (!step.startsWith(`${stem}=`)) { inChain = false; return step; }
    if (!inChain) { inChain = true; return step; }
    return step.slice(stem.length);
  });
  return {
    question: `${math(stem)}을 계산하세요.`, answer: math(String(answer)),
    solution: solution(note, shown), family, long: steps.length >= 7
  };
};

module.exports = {
  unitId: 'natural', title: '자연수', skills: [
    {
      id: 'natural-addition', title: '덧셈', grade: 'M1_PREP',
      make(index) {
        const [i, j] = operands(index), a = 21 + i, b = values[j];
        const stem = `${a}+${b}`;
        if (j < 10) {
          const [t, u] = split(b);
          return item(stem, a + b, '뒤의 수를 십의 자리와 일의 자리로 나누어 차례로 더합니다.', [
            `${stem}=${a}+${t}+${u}`,
            `${stem}=${a + t}+${u}`,
            `${stem}=${a + b}`
          ], '뒤의 수를 나누어 더하기');
        }
        const [t, u] = split(a);
        return item(stem, a + b, '앞의 수를 십의 자리와 일의 자리로 나누고 뒤의 수에 차례로 더합니다.', [
          `${stem}=${t}+${u}+${b}`,
          `${stem}=${t}+${b}+${u}`,
          `${stem}=${t + b}+${u}`,
          `${stem}=${a + b}`
        ], '앞의 수를 나누어 더하기');
      }
    },
    {
      id: 'natural-subtraction', title: '뺄셈', grade: 'M1_PREP',
      make(index) {
        const [i, j] = operands(index), a = 54 + i, b = values[j], [t, u] = split(b);
        const stem = `${a}-${b}`;
        if (j < 10) return item(stem, a - b, '빼는 수를 나누어 십의 자리부터 뺍니다.', [
          `${stem}=${a}-${t}-${u}`,
          `${stem}=${a - t}-${u}`,
          `${stem}=${a - b}`
        ], '십의 자리부터 빼기');
        return item(stem, a - b, '빼는 수를 나누어 일의 자리부터 뺍니다.', [
          `${stem}=${a}-${u}-${t}`,
          `${stem}=${a - u}-${t}`,
          `${stem}=${a - b}`
        ], '일의 자리부터 빼기');
      }
    },
    {
      id: 'natural-multiplication', title: '곱셈', grade: 'M1_PREP',
      make(index) {
        const [i, j] = operands(index), a = 12 + i, b = values[j], stem = `${a}\\times ${b}`;
        if (j < 10) {
          const [t, u] = split(b);
          return item(stem, a * b, '뒤의 수를 십의 자리와 일의 자리로 나누어 각각 곱합니다.', [
            `${stem}=${a}\\times(${t}+${u})`,
            `${stem}=${a}\\times ${t}+${a}\\times ${u}`,
            `${stem}=${a * t}+${a}\\times ${u}`,
            `${stem}=${a * t}+${a * u}`,
            `${stem}=${a * b}`
          ], '뒤의 수를 나누어 곱하기');
        }
        const [t, u] = split(a);
        return item(stem, a * b, '앞의 수를 십의 자리와 일의 자리로 나누어 각각 곱합니다.', [
          `${stem}=(${t}+${u})\\times ${b}`,
          `${stem}=${t}\\times ${b}+${u}\\times ${b}`,
          `${stem}=${t * b}+${u}\\times ${b}`,
          `${stem}=${t * b}+${u * b}`,
          `${stem}=${a * b}`
        ], '앞의 수를 나누어 곱하기');
      }
    },
    {
      id: 'natural-division', title: '나눗셈', grade: 'M1_PREP',
      make(index) {
        const [i, j] = operands(index), divisor = 3 + i, quotient = values[j];
        const total = divisor * quotient, stem = `${total}\\div ${divisor}`;
        const [tens, ones] = split(quotient), first = divisor * tens, rest = divisor * ones;
        if (j < 10) return item(stem, quotient, '나누는 수의 10배 또는 20배를 먼저 빼고, 남은 수도 나누어 두 몫을 더합니다.', [
          `${divisor}\\times ${tens}=${first}`,
          `${total}-${first}=${rest}`,
          `${rest}\\div ${divisor}=${ones}`,
          `${stem}=(${first}+${rest})\\div ${divisor}`,
          `${stem}=${first}\\div ${divisor}+${rest}\\div ${divisor}`,
          `${stem}=${tens}+${rest}\\div ${divisor}`,
          `${stem}=${tens}+${ones}`,
          `${stem}=${quotient}`
        ], '십의 자리 몫과 일의 자리 몫으로 나누기');
        // 십의 자리 몫을 10씩 여러 번 빼어 나누는 두 번째 방법이다.
        const steps = [`${divisor}\\times 10=${divisor * 10}`], portions = [], partialQuotients = [];
        let remaining = total;
        for (let k = 0; k < tens / 10; k++) {
          portions.push(divisor * 10); partialQuotients.push(10);
          steps.push(`${remaining}-${divisor * 10}=${remaining - divisor * 10}`);
          remaining -= divisor * 10;
        }
        portions.push(remaining); partialQuotients.push(ones);
        steps.push(`${remaining}\\div ${divisor}=${ones}`);
        steps.push(`${stem}=(${portions.join('+')})\\div ${divisor}`);
        let terms = portions.map(x => `${x}\\div ${divisor}`);
        steps.push(`${stem}=${terms.join('+')}`);
        for (let k = 0; k < terms.length; k++) {
          terms[k] = String(partialQuotients[k]);
          steps.push(`${stem}=${terms.join('+')}`);
        }
        let running = partialQuotients.slice();
        while (running.length > 1) {
          running.splice(0, 2, running[0] + running[1]);
          steps.push(`${stem}=${running.join('+')}`);
        }
        return item(stem, quotient, '나누는 수의 10배씩 차례로 빼고, 각 부분의 몫을 더합니다.', steps, '10배씩 나누어 몫을 더하기');
      }
    },
    {
      id: 'natural-mixed', title: '괄호와 혼합계산', grade: 'M1_PREP',
      make(index) {
        const [i, j] = operands(index), a = 11 + i, b = 2 + j;
        const c = 2 + (i % 6), d = 1 + (j % 9);
        if (j < 10) {
          const stem = `(${a}+${b})\\times ${c}-${d}`, sum = a + b, product = sum * c;
          return item(stem, product - d, '괄호 안을 먼저 계산하고, 곱셈을 한 다음 뺍니다.', [
            `${stem}=${sum}\\times ${c}-${d}`,
            `${stem}=${product}-${d}`,
            `${stem}=${product - d}`
          ], '덧셈 괄호 뒤에 곱하고 빼기');
        }
        const stem = `${a}\\times ${c}+(${b}-${d})`, diff = b - d, product = a * c;
        return item(stem, product + diff, '괄호 안을 먼저 계산하고, 곱셈을 한 다음 더합니다.', [
          `${stem}=${a}\\times ${c}+${diff}`,
          `${stem}=${product}+${diff}`,
          `${stem}=${product + diff}`
        ], '뺄셈 괄호와 곱셈을 더하기');
      }
    }
  ]
};
