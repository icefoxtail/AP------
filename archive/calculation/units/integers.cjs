'use strict';

// Ordered operands are intentional: students practise reading both sign orders.
const signed = n => `(${n > 0 ? '+' : ''}${n})`;
const value = n => String(Object.is(n, -0) ? 0 : n);
const line = s => `$${s}$`;
const pair = i => {
  const k = (i * 137) % 441;
  return [Math.floor(k / 21) - 10, k % 21 - 10];
};
const addReason = (a, b) => {
  if (a === 0 || b === 0) return '0을 더해도 수는 변하지 않습니다.';
  if ((a > 0) === (b > 0)) return '부호가 같으므로 절댓값을 더하고 공통인 부호를 붙입니다.';
  if (Math.abs(a) === Math.abs(b)) return '절댓값이 같고 부호가 반대이므로 합은 0입니다.';
  return '부호가 다르므로 절댓값의 차를 구하고 절댓값이 큰 수의 부호를 붙입니다.';
};
const productReason = (a, b) => {
  if (a === 0 || b === 0) return '한 수가 0이므로 곱은 0입니다.';
  return (a > 0) === (b > 0)
    ? '두 수의 부호가 같으므로 곱은 양수입니다.'
    : '두 수의 부호가 다르므로 곱은 음수입니다.';
};
const addSteps = (a, b) => {
  const expr = `${signed(a)}+${signed(b)}`, result = a + b;
  if (a === 0 || b === 0) return [addReason(a, b), line(`${expr}=${value(result)}`)];
  const same = (a > 0) === (b > 0);
  const first = same ? Math.abs(a) : Math.max(Math.abs(a), Math.abs(b));
  const second = same ? Math.abs(b) : Math.min(Math.abs(a), Math.abs(b));
  const magnitude = `${first}${same ? '+' : '-'}${second}`;
  const sign = result < 0 ? '-' : '+';
  return [addReason(a, b), line(`${expr}=${sign}(${magnitude})`), line(`${sign}(${magnitude})=${value(result)}`)];
};
const multiplySteps = (a, b) => {
  const expr = `${signed(a)}\\times${signed(b)}`;
  if (!a || !b) return [productReason(a, b), line(`${expr}=0`)];
  const sign = (a > 0) === (b > 0) ? '+' : '-';
  const magnitude = `${Math.abs(a)}\\times${Math.abs(b)}`;
  return [productReason(a, b), line(`${expr}=${sign}(${magnitude})`), line(`${sign}(${magnitude})=${value(a * b)}`)];
};

const skills = [
  {
    id: 'integers-addition', title: '부호가 있는 덧셈', grade: 'M1',
    make(index) {
      const [a, b] = pair(index), expr = `${signed(a)}+${signed(b)}`;
      return { question: line(expr), answer: line(value(a + b)),
        solution: addSteps(a, b).join('<br>'),
        family: `덧셈 ${Math.sign(a)},${Math.sign(b)}`, long: false };
    }
  },
  {
    id: 'integers-subtraction', title: '부호가 있는 뺄셈', grade: 'M1',
    make(index) {
      const [a, b] = pair(index), expr = `${signed(a)}-${signed(b)}`;
      return { question: line(expr), answer: line(value(a - b)),
        solution: ['빼는 수의 부호를 바꾸어 더합니다.', line(`${expr}=${signed(a)}+${signed(-b)}`), ...addSteps(a, -b)].join('<br>'),
        family: `뺄셈 ${Math.sign(a)},${Math.sign(b)}`, long: false };
    }
  },
  {
    id: 'integers-multiplication', title: '부호가 있는 곱셈', grade: 'M1',
    make(index) {
      const [a, b] = pair(index), expr = `${signed(a)}\\times${signed(b)}`;
      return { question: line(expr), answer: line(value(a * b)),
        solution: multiplySteps(a, b).join('<br>'),
        family: `곱셈 ${Math.sign(a)},${Math.sign(b)}`, long: false };
    }
  },
  {
    id: 'integers-division', title: '정수 나눗셈', grade: 'M1',
    make(index) {
      const k = (index * 137) % 420;
      const quotient = Math.floor(k / 20) - 10;
      const divisorIndex = k % 20;
      const divisor = divisorIndex < 10 ? divisorIndex - 10 : divisorIndex - 9;
      const dividend = quotient * divisor;
      const expr = `${signed(dividend)}\\div${signed(divisor)}`;
      const reason = dividend === 0 ? '0을 0이 아닌 수로 나누면 0입니다.'
        : (dividend > 0) === (divisor > 0) ? '두 수의 부호가 같으므로 몫은 양수입니다.'
          : '두 수의 부호가 다르므로 몫은 음수입니다.';
      const sign = (dividend > 0) === (divisor > 0) ? '+' : '-';
      const magnitude = `${Math.abs(dividend)}\\div${Math.abs(divisor)}`;
      const steps = dividend === 0 ? [reason, line(`${expr}=0`)] : [reason, line(`${expr}=${sign}(${magnitude})`), line(`${sign}(${magnitude})=${value(quotient)}`)];
      return { question: line(expr), answer: line(value(quotient)),
        solution: steps.join('<br>'),
        family: `나눗셈 ${Math.sign(dividend)},${Math.sign(divisor)}`, long: false };
    }
  },
  {
    id: 'integers-mixed', title: '정수의 혼합계산', grade: 'M1',
    make(index) {
      const a = Math.floor(index / 20) - 10, b = index % 20 - 10;
      const c = ((index * 7) % 9) + 2;
      const factor = index % 2 ? -c : c;
      const kind = index % 4;
      let expr, answer, steps;
      if (kind === 0) {
        expr = `${signed(a)}+${signed(b)}\\times${signed(factor)}`;
        const p = b * factor; answer = a + p;
        steps = ['곱셈을 먼저 계산합니다.', ...multiplySteps(b, factor), line(`${expr}=${signed(a)}+${signed(p)}`), ...addSteps(a, p)];
      } else if (kind === 1) {
        expr = `${signed(a)}-${signed(b)}\\times${signed(factor)}`;
        const p = b * factor; answer = a - p;
        steps = ['곱셈을 먼저 계산합니다.', ...multiplySteps(b, factor), line(`${expr}=${signed(a)}-${signed(p)}`), '빼는 수의 부호를 바꾸어 더합니다.', line(`${signed(a)}-${signed(p)}=${signed(a)}+${signed(-p)}`), ...addSteps(a, -p)];
      } else {
        const subtract = kind === 3, inner = subtract ? a - b : a + b;
        expr = `\\left[${signed(a)}${subtract ? '-' : '+'}${signed(b)}\\right]\\times${signed(factor)}`;
        answer = inner * factor;
        steps = ['괄호 안을 먼저 계산합니다.'];
        if (subtract) steps.push('빼는 수의 부호를 바꾸어 더합니다.', line(`${expr}=\\left[${signed(a)}+${signed(-b)}\\right]\\times${signed(factor)}`), ...addSteps(a, -b), line(`\\left[${signed(a)}+${signed(-b)}\\right]\\times${signed(factor)}=${signed(inner)}\\times${signed(factor)}`));
        else steps.push(...addSteps(a, b), line(`${expr}=${signed(inner)}\\times${signed(factor)}`));
        steps.push(...multiplySteps(inner, factor));
      }
      return { question: line(expr), answer: line(value(answer)), solution: steps.join('<br>'),
        family: ['곱셈 우선 덧셈', '곱셈 우선 뺄셈', '괄호 안 덧셈 우선', '괄호 안 뺄셈 우선'][kind], long: steps.filter(s => s.startsWith('$')).length >= 7 };
    }
  }
];

module.exports = { unitId: 'integers', title: '정수', skills };
