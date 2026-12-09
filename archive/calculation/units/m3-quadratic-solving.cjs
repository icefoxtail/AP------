'use strict';

const gcd = (a, b) => b ? gcd(b, a % b) : Math.abs(a);
const rational = (n, d = 1) => {
  if (d < 0) { n = -n; d = -d; }
  const g = gcd(n, d); n /= g; d /= g;
  if (d === 1) return String(n);
  return `${n < 0 ? '-' : ''}\\frac{${Math.abs(n)}}{${d}}`;
};
const term = (n, variable = '') => n === 0 ? '' : `${n < 0 ? '-' : '+'}${Math.abs(n) === 1 && variable ? '' : Math.abs(n)}${variable}`;
const polynomial = (a, b, c) => `${a === 1 ? '' : a}x^{2}${term(b, 'x')}${term(c)}`;
const linearFactor = (a, rootNumerator) => `${a === 1 ? '' : a}x${term(-rootNumerator)}`;
const factor = r => r === 0 ? 'x' : `(${linearFactor(1, r)})`;
const rootText = (n, d = 1) => rational(n, d);
const rootAnswer = roots => roots.length === 1 ? `x=${roots[0]}\\text{ (중근)}` : `x=${roots[0]},\\ ${roots[1]}`;
const wrap = (q, answer, lines, family, practiceLevel) => {
  const uniqueLines = lines.filter((line, i) => i === 0 || line.replace(/\s/g, '') !== lines[i - 1].replace(/\s/g, ''));
  return { question: `다음 방정식을 푸시오.<br>$${q}$`, answer: `$${answer}$`,
    solution: uniqueLines.map(line => `$${line}$`).join('<br>'), family, long: uniqueLines.length >= 7, practiceLevel };
};
const coreKey = (a, b, c) => {
  const g = gcd(gcd(a, b), c) || 1;
  return `${a / g},${b / g},${c / g}`;
};
const factorCores = new Set();
const squareCores = new Set();
const addCore = (set, a, b, c) => set.add(coreKey(a, b, c));
const withinRoots = (a, b, d) => d >= 0 && (Math.abs(-b - Math.sqrt(d)) / (2 * a) <= 6) && (Math.abs(-b + Math.sqrt(d)) / (2 * a) <= 6);
const squareRoot = n => {
  let outside = 1;
  for (let k = 2; k * k <= n; k++) if (n % (k * k) === 0) outside = k;
  return [outside, n / (outside * outside)];
};
const isSquare = n => Number.isInteger(Math.sqrt(n));

function buildFactorItems() {
  const levels = Array.from({ length: 5 }, () => []), seen = new Set();
  const add = (level, q, answer, lines, family, a, b, c) => {
    if (seen.has(q) || squareCores.has(coreKey(a, b, c))) return;
    seen.add(q); addCore(factorCores, a, b, c);
    levels[level - 1].push(wrap(q, answer, lines, family, level));
  };
  for (let r = -6; r <= 6; r++) for (let s = r; s <= 6; s++) {
    const b = -(r + s), c = r * s, q = `${r === s ? (r === 0 ? 'x' : factor(r)) + '^{2}' : factor(r) + factor(s)}=0`;
    const split = r === s ? [`x${term(-r)}=0`] : [`x${term(-r)}=0\\quad\\text{또는}\\quad x${term(-s)}=0`];
    const roots = r === s ? [rootText(r)] : [rootText(r), rootText(s)];
    add(1, q, rootAnswer(roots), [q, ...split, rootAnswer(roots)], '곱이 0인 꼴에서 바로 풀기', 1, b, c);
    const expanded = `${polynomial(1, b, c)}=0`;
    if (!(b === 0 && c < 0 && isSquare(-c)))
      add(2, expanded, rootAnswer(roots), [expanded, `${q}`, ...split, rootAnswer(roots)], '이차방정식을 인수분해하여 풀기', 1, b, c);
    const moved = `${polynomial(1, b + 1, c)}=x`;
    add(4, moved, rootAnswer(roots), [moved, `${polynomial(1, b + 1, c)}-x=x-x`, `${polynomial(1, b, c)}=0`, q, ...split, rootAnswer(roots)], 'x항을 이항한 뒤 인수분해하기', 1, b, c);
  }
  // Non-monic quadratics with small linear factors exercise genuine non-monic factorization.
  for (const p of [-9, -7, -5, -3, -1, 1, 3, 5, 7, 9]) for (let qRoot = -4; qRoot <= 4; qRoot++) {
    const a = 2, b = -p - 2 * qRoot, c = p * qRoot;
    const q = `${polynomial(a, b, c)}=0`, factored = `(${linearFactor(2, p)})${factor(qRoot)}=0`;
    const roots = [rootText(p, 2), rootText(qRoot)];
    const split = [`${linearFactor(2, p)}=0\\quad\\text{또는}\\quad x${term(-qRoot)}=0`];
    add(3, q, rootAnswer(roots), [q, factored, ...split, rootAnswer(roots)], '계수가 1이 아닌 이차식 인수분해하기', a, b, c);
  }
  // A small pair of non-monic factors gives exact half- and third-integer roots.
  for (const p of [-5, -3, -1, 1, 3, 5]) for (const qRoot of [-5, -4, -2, -1, 1, 2, 4, 5]) {
    const a = 6, b = -(3 * p + 2 * qRoot), c = p * qRoot;
    const q = `${polynomial(a, b, c)}=0`, factored = `(${linearFactor(2, p)})(${linearFactor(3, qRoot)})=0`;
    const roots = [rootText(p, 2), rootText(qRoot, 3)];
    const split = [`${linearFactor(2, p)}=0\\quad\\text{또는}\\quad ${linearFactor(3, qRoot)}=0`];
    add(5, q, rootAnswer(roots), [q, factored, ...split, rootAnswer(roots)], '계수가 다른 두 일차식으로 인수분해하기', a, b, c);
  }
  return levels.flat();
}

function buildSquareRootItems() {
  const levels = Array.from({ length: 5 }, () => []), seen = new Set();
  const add = (level, q, answer, lines, family, a, b, c) => {
    if (seen.has(q)) return;
    seen.add(q); addCore(squareCores, a, b, c);
    levels[level - 1].push(wrap(q, answer, lines, family, level));
  };
  for (let t = 0; t <= 6; t++) {
    const q = `x^{2}=${t * t}`, ans = t === 0 ? rootAnswer(['0']) : `x=\\pm ${t}`;
    add(1, q, ans, t === 0 ? [q, ans] : [q, `x=\\pm\\sqrt{${t * t}}`, ans], '제곱근을 바로 이용하기', 1, 0, -(t * t));
  }
  for (const n of [2,3,5,6,7,10,11,13]) {
    const q = `x^{2}=${n}`, answer = `x=\\pm\\sqrt{${n}}`;
    add(1, q, answer, [q, answer], '제곱근을 바로 이용하기', 1, 0, -n);
  }
  for (const numerator of [1, 3, 5, 7]) {
    const rhs = rational(numerator * numerator, 4), q = `x^{2}=${rhs}`;
    const ans = `x=\\pm ${rational(numerator, 2)}`;
    add(1, q, ans, [q, `x=\\pm\\sqrt{${rhs}}`, ans], '분수의 제곱근을 바로 이용하기', 4, 0, -(numerator * numerator));
  }
  for (const numerator of [1, 2, 4, 5, 7]) {
    const rhs = rational(numerator * numerator, 9), q = `x^{2}=${rhs}`;
    const ans = `x=\\pm ${rational(numerator, 3)}`;
    add(1, q, ans, [q, `x=\\pm\\sqrt{${rhs}}`, ans], '분수의 제곱근을 바로 이용하기', 9, 0, -(numerator * numerator));
  }
  for (const c of [-3, -2, -1, 1, 2, 3]) for (let t = 0; t <= 6; t++) {
    const rhs = t * t + c, q = `x^{2}${term(c)}=${rhs}`, ans = t === 0 ? rootAnswer(['0']) : `x=\\pm ${t}`;
    add(2, q, ans, [q, `x^{2}${term(c)}${term(-c)}=${rhs}${term(-c)}`, `x^{2}=${t * t}`, ...(t === 0 ? [] : [`x=\\pm\\sqrt{${t * t}}`]), ans], '상수항을 이항한 뒤 제곱근 이용하기', 1, 0, -(t * t));
  }
  for (let h = -3; h <= 3; h++) if (h !== 0) for (let t = 0; t <= 6; t++) {
    const roots = [h - t, h + t].filter((value, index, list) => index === list.indexOf(value));
    if (roots.some(value => Math.abs(value) > 6)) continue;
    const q = `(x${term(-h)})^{2}=${t * t}`, ans = rootAnswer(roots.map(String));
    add(4, q, ans, [q, t === 0 ? `x${term(-h)}=0` : `x${term(-h)}=\\pm ${t}`, ans], '옮긴 완전제곱식의 제곱근 구하기', 1, -2 * h, h * h - t * t);
  }
  for (const a of [2, 3, 4, 5, 6]) for (let t = 1; t <= 5; t++) {
    const rhs = a * t * t, q = `${a}x^{2}=${rhs}`;
    const ans = `x=\\pm ${t}`;
    add(3, q, ans, [q, `x^{2}=${t * t}`, `x=\\pm\\sqrt{${t * t}}`, ans], '계수로 나눈 뒤 제곱근 이용하기', a, 0, -rhs);
  }
  for (const a of [2,3]) for (const h of [-3,-2,-1,1,2,3]) for (const t of [1,2,3]) {
    const inside = `x${term(-h)}`;
    const square = `(${inside})^{2}`;
    const q = `${a}${square}=${a*t*t}`;
    const ans = rootAnswer([String(h-t),String(h+t)]);
    add(4,q,ans,[q,`${square}=${t*t}`,`${inside}=\\pm ${t}`,ans],
      '계수로 나눈 뒤 옮긴 완전제곱식 풀기',a,-2*a*h,a*(h*h-t*t));
  }
  for (let h = -5; h <= 5; h++) if (h !== 0) for (let t = 1; t <= 6; t++) {
    const roots = [-h - t, -h + t];
    if (roots.some(value => Math.abs(value) > 6)) continue;
    const rhs = t * t - h * h, q = `x^{2}${term(2 * h, 'x')}=${rhs}`, ans = rootAnswer(roots.map(String));
    add(5, q, ans, [q, `x^{2}${term(2 * h, 'x')}+${h * h}=${rhs}+${h * h}`, `(x${term(h)})^{2}=${t * t}`, `x${term(h)}=\\pm ${t}`, ans], '완전제곱식을 만든 뒤 제곱근 이용하기', 1, 2 * h, h * h - t * t);
  }
  return levels.flat();
}

function buildFormulaItems() {
  const levels = Array.from({ length: 5 }, () => []), seen = new Set();
  const seenCores = new Set();
  const earlierCores = new Set([...factorCores, ...squareCores]);
  const radicalCandidates = [2, 3, 5, 6, 7, 10, 11, 13, 14, 15, 17, 19, 21];
  const add = (level, a, b, c, moveX = false) => {
    const d = b * b - 4 * a * c;
    const normalizedCore = coreKey(a, b, c);
    if (b === 0 || c === 0 || gcd(gcd(a, b), c) !== 1 || !withinRoots(a, b, d) || earlierCores.has(normalizedCore) || seenCores.has(normalizedCore)) return;
    if (level === 1 && (a !== 1 || !radicalCandidates.includes(d) || squareRoot(d)[0] !== 1)) return;
    if (level === 2 && (a !== 1 || d < 12 || d > 50 || squareRoot(d)[0] === 1 || squareRoot(d)[1] > 13)) return;
    if (level === 3 && (a !== 3 || d <= 0 || isSquare(d) || squareRoot(d)[1] > 25)) return;
    if (level === 4 && (a !== 2 || d < 1 || d > 48 || isSquare(d) || squareRoot(d)[1] > 13)) return;
    if (level === 5 && (!moveX || isSquare(d) || d > 120 || squareRoot(d)[1] > 30)) return;
    const standard = `${polynomial(a, b, c)}=0`;
    const q = moveX ? `${polynomial(a, b + 1, c)}=x` : standard;
    if (seen.has(q)) return;
    seen.add(q);
    seenCores.add(normalizedCore);
    const k = Math.sqrt(d) % 1 === 0 ? Math.sqrt(d) : squareRoot(d)[0];
    const v = Math.sqrt(d) % 1 === 0 ? 1 : squareRoot(d)[1];
    const roots = isSquare(d)
      ? [rootText(-b - Math.sqrt(d), 2 * a), rootText(-b + Math.sqrt(d), 2 * a)].filter((value, index, list) => index === 0 || value !== list[0])
      : [];
    const radical = v === 1 ? String(k) : `${k === 1 ? '' : k}\\sqrt{${v}}`;
    const formulaLine = `x=\\dfrac{${-b}\\pm\\sqrt{${d}}}{${2 * a}}`;
    const formulaGcd = gcd(gcd(Math.abs(b), k), 2 * a) || 1;
    const reducedRadical = v === 1 ? String(k / formulaGcd) : `${k / formulaGcd === 1 ? '' : k / formulaGcd}\\sqrt{${v}}`;
    const simplifiedNumerator = `${-b / formulaGcd}\\pm${reducedRadical}`;
    const simplifiedDenominator = 2 * a / formulaGcd;
    const simplifiedFormula = `x=${simplifiedDenominator === 1 ? simplifiedNumerator : `\\dfrac{${simplifiedNumerator}}{${simplifiedDenominator}}`}`;
    const answer = isSquare(d) ? rootAnswer(roots) : simplifiedFormula;
    const lines = [q];
    if (moveX) lines.push(`${polynomial(a, b + 1, c)}-x=x-x`, standard);
    const bSq = b < 0 ? `(${b})^{2}` : `${b}^{2}`;
    const cVal = c < 0 ? `(${c})` : String(c);
    lines.push(`a=${a},\\quad b=${b},\\quad c=${c}`,
      `b^{2}-4ac=${bSq}-4\\times${a}\\times${cVal}=${d}`, formulaLine);
    if (k > 1 && v > 1) lines.push(`\\sqrt{${d}}=${radical}`, simplifiedFormula);
    else if (formulaLine !== simplifiedFormula) lines.push(simplifiedFormula);
    if (isSquare(d)) lines.push(answer);
    levels[level - 1].push(wrap(q, answer, lines, [
      '근의 공식으로 작은 판별식 계산하기', '근호를 간단히 하여 근의 공식 적용하기',
      '무리수인 근을 근의 공식으로 구하기', '계수가 1이 아닌 식에 근의 공식 적용하기',
      'x항을 이항한 뒤 근의 공식 적용하기'
    ][level - 1], level));
  };

  for (let b = -6; b <= 6; b++) for (let c = -8; c <= 8; c++) add(1, 1, b, c);
  for (let b = -8; b <= 8; b++) for (let c = -12; c <= 12; c++) add(2, 1, b, c);
  for (let b = -9; b <= 9; b++) for (let c = -10; c <= 10; c++) add(3, 3, b, c);
  for (let b = -8; b <= 8; b++) for (let c = -10; c <= 10; c++) add(4, 2, b, c);
  for (const a of [2, 3, 4, 5]) for (let b = -10; b <= 10; b++) for (let c = -10; c <= 10; c++) add(5, a, b, c, true);
  return levels.flat();
}

function skill(slug, title, items) {
  return { id: `m3-quadratic-solving-${slug}`, title, grade: 'M3', count: items.length,
    make(index) {
      if (!Number.isInteger(index) || index < 0 || index >= items.length) throw new RangeError(`index must be 0..${items.length - 1}`);
      return items[index];
    } };
}

const squareRootItems = buildSquareRootItems();
const factorItems = buildFactorItems();
const formulaItems = buildFormulaItems();
module.exports = { unitId: 'm3-quadratic-solving', title: '이차방정식', skills: [
  skill('factor', '인수분해', factorItems),
  skill('square-root', '제곱근 이용', squareRootItems),
  skill('formula', '근의 공식', formulaItems)
] };
