(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.CalculationPrintLayout = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';
  function lineCount(value) {
    return String(value || '').split(/<br\s*\/?\s*>|\r?\n/i).filter(line => line.trim()).length;
  }
  function promptLength(q) {
    const raw = String(q.content || q.question || '').replace(/<br\s*\/?\s*>/gi, ' ');
    const plain = raw.replace(/\$[^$]*\$/g, ' ').replace(/<[^>]*>/g, ' ').replace(/\\[a-zA-Z]+/g, ' ')
      .replace(/[{}_^]/g, ' ').replace(/\s+/g, ' ').trim();
    return plain;
  }
  function promptIsVerbose(q) {
    const plain = promptLength(q);
    return plain.length >= 105 || plain.split(/[.!?。]/).filter(part => part.trim()).length >= 3;
  }
  function isLong(q) {
    const lines = lineCount(q.solution), prompt = promptLength(q);
    return q.long === true || lines >= 6 || promptIsVerbose(q) || (lines >= 5 && prompt.length >= 65);
  }
  function plan(questions) {
    const pages = [];
    let page = null;
    for (let index = 0; index < questions.length; index++) {
      const q = questions[index], long = isLong(q);
      const capacity = page && (page.hasLong || long) ? 4 : 8;
      if (page && (page.questions.length >= capacity || (long && page.questions.length >= 4))) {
        pages.push(page); page = null;
      }
      if (!page) page = {start:index, end:index, capacity:long ? 4 : 8, hasLong:long, questions:[]};
      if (long) { page.hasLong = true; page.capacity = 4; }
      page.questions.push(q); page.end = index + 1;
      if (page.questions.length >= page.capacity) { pages.push(page); page = null; }
    }
    if (page) pages.push(page);
    return {pages, legacyQpp:pages.some(p => p.capacity === 4) ? 4 : 8};
  }
  function summary(questions) {
    const layout = plan(questions);
    if (!layout.pages.length) return '문항 없음';
    const counts = layout.pages.map(p => p.questions.length);
    if (counts.every(n => n === counts[0])) return `한 쪽 ${counts[0]}문항 · ${counts.length}쪽`;
    return `쪽별 ${counts.join('·')}문항 · ${counts.length}쪽`;
  }
  return Object.freeze({isLong, plan, summary});
});
