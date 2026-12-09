'use strict';

const variantCount = 24;
const math = expression => '$' + expression + '$';
const mathLines = expressions => expressions.map(math).join('<br>');
function par(expression) {
  const text = String(expression);
  if (text.includes('\\left\\{')) return `\\left[${text}\\right]`;
  if (text.includes('\\left(')) return `\\left\\{${text}\\right\\}`;
  return `\\left(${text}\\right)`;
}
const signed = n => Number(n) < 0 ? par(n) : String(n);
const sign = n => n >= 0 ? '+' + n : String(n);
const gcd = (a, b) => b ? gcd(b, a % b) : Math.abs(a);
const fraction = (n, d) => {
  if (d < 0) return fraction(-n, -d);
  return `${n < 0 ? '-' : ''}\\dfrac{${Math.abs(n)}}{${d}}`;
};
const reduced = (n, d) => {
  if (d < 0) return reduced(-n, -d);
  const divisor = gcd(n, d);
  return d === divisor ? String(n / divisor) : fraction(n / divisor, d / divisor);
};
const square = expression => `${typeof expression === 'number' ? signed(expression) : par(expression)}^{2}`;
const power = (base, exponent) => exponent === 0 ? '1' : exponent === 1 ? base : `${base}^{${exponent}}`;
const root = radicand => `\\sqrt{${radicand}}`;
const coefficient = (amount, variable) => amount === 1 ? variable : amount === -1 ? '-' + variable : `${amount}${variable}`;
const polynomial = (...terms) => terms.filter(([n]) => n !== 0).map(([n, v], i) =>
  (i === 0 ? n < 0 ? '-' : '' : n < 0 ? '-' : '+') + (v ? coefficient(Math.abs(n), v) : Math.abs(n))
).join('') || '0';
const line = (a, b, c) => polynomial([a, 'x'], [b, 'y'], [c, '']);
const linear = (a, b, variable = 'x') => polynomial([a, variable], [b, '']);
const quadratic = (a, b, c) => polynomial([a, 'x^{2}'], [b, 'x'], [c, '']);
const pair = (x, y) => par(`${x},\\,${y}`);
function cases(...lines) {
  const hasFraction = line => /\\(?:d|t)?frac\b/.test(line);
  let body = lines[0];
  for (let i = 1; i < lines.length; i++) {
    // Display fractions on adjacent rows need additional space between their digits.
    body += hasFraction(lines[i - 1]) && hasFraction(lines[i]) ? '\\\\[0.6em]' : '\\\\';
    body += lines[i];
  }
  return `\\begin{cases}${body}\\end{cases}`;
}
const work = (prompt, answer, steps, family) => ({prompt: Array.isArray(prompt) ? prompt : [prompt], answer, steps, family});
function stage(id, title, practiceLevel, variant, reuse, count = variantCount) {
  return { id, title, reuse, make() {
    return Array.from({length: count}, (_, i) => {
      const { prompt, answer, steps, family } = variant(i);
      const lesson = steps.filter((step, index) => step !== steps[index-1])
        .map(step => typeof step === 'string' ? math(step) : step.note);
      return {
        question: `${title}\n${mathLines(prompt)}`,
        answer: math(answer), solution: lesson.join('<br>'),
        family: family || id, long: lesson.length >= 6, practiceLevel
      };
    });
  } };
}
function note(note) { return { note }; }

module.exports = { stage, work, note, math, mathLines, gcd, fraction, reduced, square, power, root, signed, sign,
  par, coefficient, polynomial, line, linear, quadratic, pair, cases };
