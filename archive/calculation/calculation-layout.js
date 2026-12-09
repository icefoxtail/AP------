(function (root, factory) {
  const commonJs = typeof module === 'object' && module.exports;
  const api = factory(
    commonJs ? require('../layout-planner.js') : root.APLayoutPlanner,
    commonJs ? require('../archive2-output-contract.js') : root.Archive2OutputContract
  );
  if (commonJs) module.exports = api;
  else root.CalculationPrintLayout = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function (planner, contract) {
  'use strict';

  const qppValues = contract.CALCULATION_QPP_VALUES;
  const pageSize = value => qppValues.includes(Number(value)) ? Number(value) : 8;

  function plan(questions, qpp = 8, workedExamples = [], exampleSpans = new Map()) {
    const capacity = pageSize(qpp);
    const grid = capacity === 32 ? { columns: 4, rows: 8 } : planner.gridFor(capacity);
    const examples = new Map(workedExamples.map(q => [q.skillId, q]));
    const items = questions.flatMap((question, i) => {
      const example = examples.get(question.skillId);
      const practice = {question, number:i + 1};
      if (!example) return [practice];
      examples.delete(question.skillId);
      return [{question:example, worked:true}, practice];
    });
    let end = 0;
    const pages = planner.plan(items, {
      ...grid, spanOf:item => exampleSpans.get(item.question.questionUid) ?? 1
    }).map(cells => {
      const start = end;
      const questions = cells.filter(cell => cell.item && !cell.item.worked).map(cell => cell.item.question);
      end += questions.length;
      return {start, end, capacity, questions, cells};
    });
    return {pages, legacyQpp:capacity, grid};
  }
  function summary(questions, qpp = 8, workedExamples = []) {
    const capacity = pageSize(qpp);
    if (workedExamples.length) return `쪽당 ${capacity}칸 · 연습 ${questions.length}문항 · 예제 ${workedExamples.length}개`;
    const layout = plan(questions, capacity);
    if (!layout.pages.length) return '문항 없음';
    const finalCount = layout.pages[layout.pages.length - 1].questions.length;
    return `한 쪽 ${capacity}문항 · ${layout.pages.length}쪽${finalCount < capacity ? ` · 마지막 ${finalCount}문항` : ''}`;
  }
  function requiredSpan(height, slotHeight, rows) {
    return Math.min(rows, Math.max(1, Math.ceil(height / slotHeight)));
  }
  return Object.freeze({plan, summary, qppValues, pageSize, requiredSpan});
});
