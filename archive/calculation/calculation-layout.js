(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.CalculationPrintLayout = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';
  function plan(questions) {
    const pages = [];
    for (let start = 0; start < questions.length; start += 8)
      pages.push({start, end:Math.min(start + 8, questions.length), capacity:8, questions:questions.slice(start, start + 8)});
    return {pages, legacyQpp:8};
  }
  function summary(questions) {
    const layout = plan(questions);
    if (!layout.pages.length) return '문항 없음';
    const finalCount = layout.pages[layout.pages.length - 1].questions.length;
    return `한 쪽 8문항 · ${layout.pages.length}쪽${finalCount < 8 ? ` · 마지막 ${finalCount}문항` : ''}`;
  }
  return Object.freeze({plan, summary});
});
