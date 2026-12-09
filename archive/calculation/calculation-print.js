(function () {
  'use strict';
  const paper = document.getElementById('paper');
  const status = document.getElementById('status');
  const printButton = document.getElementById('print');
  function node(tag, cls, text) {
    const el = document.createElement(tag);
    if (cls) el.className = cls;
    if (text != null) el.textContent = text;
    return el;
  }
  function typeset(tex, container) {
    window.katex.render(tex.replace(/\\t?frac\b/g, '\\dfrac'), container,
      {throwOnError: true, trust: false, output: 'html'});
  }
  function mathContent(container, raw) {
    const lines = String(raw || '').split(/<br\s*\/?>|\r?\n/i);
    for (const line of lines) {
      if (!line.trim()) continue;
      const block = node('div', 'math-line');
      const parts = line.split(/\$([^$]+)\$/g);
      parts.forEach((part, index) => {
        if (index % 2) {
          const span = node('span');
          span.setAttribute('role', 'math');
          span.setAttribute('aria-label', part);
          typeset(part, span);
          block.appendChild(span);
        } else block.appendChild(document.createTextNode(part));
      });
      container.appendChild(block);
    }
  }
  function heading(title, label, questions, start) {
    const h = node('header', 'heading');
    const text = node('div');
    text.appendChild(node('h1', '', title));
    const byTask = new Map();
    questions.forEach((question, i) => {
      const task = window.CalculationFormulaPrompt.taskLabels[question.skillId];
      if (!task) return;
      if (!byTask.has(task)) byTask.set(task, []);
      byTask.get(task).push(start + i + 1);
    });
    const notes = [...byTask].map(([task, numbers]) => {
      if (numbers.length === questions.length) return title.includes(task.replace('으로 바꾸기', '')) ? '' : task;
      const first = numbers[0], last = numbers.at(-1);
      const range = numbers.length > 1 && last - first + 1 === numbers.length ? `${first}~${last}` : numbers.join('·');
      return `${range}번 ${task}`;
    }).filter(Boolean);
    if (notes.length) text.appendChild(node('div', 'heading-note', notes.join(' / ')));
    h.append(text, node('span', '', label));
    return h;
  }
  function prompt(q, number, narrow = false) {
    const row = node('div','prompt');
    const text = node('div');
    let formula = window.CalculationFormulaPrompt.display(q);
    if (narrow && ['m2-linear-functions-evaluate', 'm3-quadratic-functions-value'].includes(q.skillId)) {
      formula = formula.replace(/,\\quad\s*/g, () => '$<br>$');
    }
    mathContent(text, formula);
    if (number !== undefined) row.appendChild(node('span','number',`${number}.`));
    row.appendChild(text);
    return row;
  }

  function drawExam(layout, title) {
    paper.replaceChildren();
    for (const [pageIndex, slice] of layout.pages.entries()) {
      const page = node('section','sheet page');
      page.appendChild(heading(title, '이름: ______________', slice.questions, slice.start));
      const grid = node('div', 'grid');
      grid.classList.toggle('compact', layout.grid.rows === 8);
      grid.style.setProperty('--exercise-rows', layout.grid.rows);
      grid.style.setProperty('--exercise-columns', layout.grid.columns);
      const narrow = layout.grid.columns === 4;
      for (const {row, column, span, item, covered} of slice.cells) {
        if (covered) continue;
        const card = node('article', 'exercise');
        if (item) card.dataset.questionUid = item.question.questionUid;
        card.dataset.column = String(column);
        if (column < layout.grid.columns - 1) card.classList.add('column-divider');
        card.style.gridColumnStart = column + 1;
        card.style.gridRow = `${row + 1} / span ${span}`;
        if (item?.worked) {
          const task = window.CalculationFormulaPrompt.taskLabels[item.question.skillId];
          card.classList.add('worked-example');
          card.dataset.exampleUid = item.question.questionUid;
          card.append(node('strong','example-label',task ? `예제 풀이 · ${task}` : '예제 풀이'), prompt(item.question, undefined, narrow));
          const solution = node('div','example-solution');
          const steps = item.question.solution.split('<br>');
          if (steps.length > 1 && steps[0].trim() === window.CalculationFormulaPrompt.display(item.question).trim())
            steps.shift();
          mathContent(solution, steps.join('<br>'));
          card.appendChild(solution);
        } else if (item) {
          card.append(prompt(item.question, item.number, narrow), node('div','writing'));
        } else card.classList.add('empty');
        grid.appendChild(card);
      }
      page.append(grid, node('footer','page-number',String(pageIndex + 1)));
      paper.appendChild(page);
    }
  }

  function fitExamFormulas() {
    const widestPart = math => Math.max(...Array.from(math.querySelectorAll('.katex .base'), base => base.offsetWidth));
    for (const line of paper.querySelectorAll('.exercise .math-line')) {
      const math = line.firstElementChild;
      if (!math || math !== line.lastElementChild || line.textContent !== math.textContent) continue;
      const available = line.clientWidth - 1;
      if (available <= 0) continue;
      let width = widestPart(math);
      // Auto-sized delimiter pairs are indivisible in KaTeX. Fixed sizes keep
      // the grouping visible while allowing a break at an inner operator.
      const tex = math.getAttribute('aria-label');
      if (width * .74 > available && /\\left[([\\]/.test(tex)) {
        const size = /\\(?:d|t)?frac\b/.test(tex) ? 'Big' : 'big';
        typeset(tex.replace(/\\left(?=[([\\])/g, `\\${size}l`).replace(/\\right(?=[)\]\\])/g, `\\${size}r`), math);
        width = widestPart(math);
      }
      if (width > available) {
        math.style.fontSize = `${Math.max(0.74, available / width)}em`;
      }
    }
  }

  function excess(card) {
    return card.scrollWidth > card.clientWidth + 1 || card.scrollHeight > card.clientHeight + 1;
  }

  async function drawReview(questions, mode, title) {
    const label = mode === 'ans' ? '정답' : '해설';
    let pageNumber = 0, list, page;
    function nextPage() {
      page = node('section', 'sheet review-sheet page');
      list = node('div', 'review-list');
      page.append(heading(title, label, [], 0), list, node('footer', 'page-number', String(++pageNumber)));
      paper.appendChild(page);
    }
    nextPage();
    const cards = [];
    for (const [i, q] of questions.entries()) {
      const card = node('article', 'answer-card');
      card.appendChild(prompt(q, i + 1));
      const detail = node('div', 'detail');
      mathContent(detail, mode === 'sol' ? `정답 · ${q.answer}<br>${q.solution}` : q.answer);
      card.appendChild(detail);
      list.appendChild(card);
      cards.push(card);
    }
    await document.fonts.ready;
    list.replaceChildren();
    for (const [i, card] of cards.entries()) {
      list.appendChild(card);
      if (excess(list) && list.children.length > 1) {
        nextPage();
        list.appendChild(card);
      }
      if (excess(list)) throw Error(`${i + 1}번 ${label}을 담을 자리가 부족합니다.`);
    }
  }

  async function render(envelope) {
    const {questions, mode} = envelope;
    if (!Array.isArray(questions) || !questions.length || questions.some(q => !q || !q.content || !q.answer || !q.solution)) throw new Error('문항 내용이 완전하지 않습니다.');
    const title = String(envelope.meta.title || '계산력 연습');
    document.title = title;
    if (mode === 'exam') {
      const {plan, requiredSpan} = window.CalculationPrintLayout;
      const qpp = envelope.meta.qpp ?? 8;
      const examples = envelope.meta.workedExamples ?? [];
      if (!Array.isArray(examples) || examples.some(q => !q?.content || !q.solution))
        throw new Error('예제 풀이를 불러오지 못했습니다.');
      const initial = plan(questions, qpp, examples);
      drawExam(initial, title);
      await document.fonts.ready;
      fitExamFormulas();
      await document.fonts.ready;
      const spans = new Map();
      for (const card of paper.querySelectorAll('.exercise:not(.empty)')) {
        if (card.clientWidth <= 0 || card.clientHeight <= 0)
          throw new Error('문제 칸 크기를 확인할 수 없습니다. 미리보기를 다시 열어 주세요.');
        if (card.scrollHeight <= card.clientHeight) continue;
        spans.set(card.dataset.questionUid, requiredSpan(card.scrollHeight + 1, card.offsetHeight, initial.grid.rows));
      }
      const byUid = new Map(questions.map(question => [question.questionUid, question]));
      for (const card of paper.querySelectorAll('.exercise:not(.empty):not(.worked-example)')) {
        const question = byUid.get(card.dataset.questionUid);
        const writing = card.querySelector('.writing');
        if (!question || !writing) continue;
        const workedLines = String(question.solution || '').split(/<br\s*\/?\s*>/i).filter(Boolean).length;
        const targetWriting = Math.max(15, Math.min(64, workedLines * 7)) * 96 / 25.4;
        if (writing.clientHeight >= targetWriting) continue;
        const currentSpan = Number(card.style.gridRow.match(/span\s+(\d+)/)?.[1] || 1);
        const slotHeight = card.offsetHeight / currentSpan;
        const targetHeight = card.offsetHeight + targetWriting - writing.clientHeight;
        spans.set(card.dataset.questionUid, Math.max(
          spans.get(card.dataset.questionUid) || 1,
          requiredSpan(targetHeight, slotHeight, initial.grid.rows)
        ));
      }
      if (spans.size) {
        drawExam(plan(questions, qpp, examples, spans), title);
        fitExamFormulas();
        await document.fonts.ready;
      }
      const clipped = [...paper.querySelectorAll('.exercise:not(.empty)')].find(excess);
      if (clipped) {
        const number = clipped.querySelector('.number')?.textContent.replace('.', '번');
        throw new Error(`${number || '예제 풀이'} 수식을 담을 자리가 부족합니다. 쪽당 문항 수를 줄여 주세요.`);
      }
    } else {
      await drawReview(questions, mode, title);
    }
  }
  async function start() {
    try {
      const params = new URLSearchParams(location.search);
      const preview = params.get('preview') === '1';
      if (preview) document.body.classList.add('preview');
      const studentReview = params.get('studentReview') === '1';
      if (studentReview && params.has('studentReturnTo')) {
        try {
          const target = new URL(params.get('studentReturnTo'), location.href);
          if (target.origin === location.origin && ['http:', 'https:'].includes(target.protocol) && !target.username && !target.password) {
            const back = node('a', 'student-return', '학생 포털로 돌아가기');
            back.href = target.href;
            status.before(back);
          }
        } catch { /* Invalid optional return URL. */ }
      }
      const mode = params.get('mode');
      if (!['exam','ans','sol'].includes(mode)) throw new Error('출력 종류를 확인해 주세요.');
      const requestId = params.get('outputRequestId'), owner = params.get('outputOwnerId');
      if (!requestId || !owner) throw new Error('출력할 문제지를 찾을 수 없습니다. 원래 화면에서 다시 열어 주세요.');
      if (!window.katex || !window.Archive2Output) throw new Error('출력 도구를 불러오지 못했습니다. 다시 열어 주세요.');
      const injected = window.__AP_OUTPUT_ENVELOPE__;
      const envelope = injected || await window.Archive2Output.readOutputEnvelope(requestId,owner,mode);
      if (injected) await window.Archive2OutputContract.validateOutputEnvelope(envelope, {outputRequestId:requestId, ownerId:owner, mode});
      if (params.has('q') && Number(params.get('q')) !== envelope.questionCount) throw new Error('요청 문항 수가 일치하지 않습니다.');
      const identity = {contractVersion:envelope.contractVersion, outputRequestId:envelope.outputRequestId, payloadHash:envelope.payloadHash};
      window.__AP_OUTPUT_ENVELOPE_READY__ = identity;
      await render(envelope);
      await document.fonts.ready;
      if (mode === 'exam') {
        const pages = document.querySelectorAll('#print-area .page').length;
        window.__AP_RENDER_READY__ = Promise.resolve({ok:true,pages});
        await window.Archive2PdfReadiness.assertReady(identity);
        window.__AP_OUTPUT_RENDER_READY__ = {
          ...identity,
          calculationPrintRevision:'exam-pdf-calculation-v10-20261209'
        };
      }
      if (preview || params.get('fit') === 'screen') {
        const width = paper.offsetWidth;
        const fit = () => paper.style.setProperty('--preview-scale', String(Math.max(.1, Math.min(1, (document.documentElement.clientWidth - 16) / width))));
        window.addEventListener('resize', fit);
        document.body.classList.add('fit-screen');
        if (studentReview && mode !== 'exam') document.body.classList.add('student-review-flow');
        fit();
      }
      status.textContent = '인쇄할 준비가 되었습니다.';
      printButton.disabled = false;
    } catch (error) {
      paper.replaceChildren();
      window.__AP_OUTPUT_RENDER_ERROR__ = String(error.message || error);
      status.textContent = `문제지를 열지 못했습니다: ${error.message}`;
      document.body.classList.add('preview-error');
    }
  }
  printButton.addEventListener('click', () => window.print());
  window.__AP_CALCULATION_PRINT_READY__ = start();
})();
