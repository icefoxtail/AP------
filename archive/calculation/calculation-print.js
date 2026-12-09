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
  function mathContent(container, raw) {
    const lines = String(raw || '').split(/<br\s*\/?>|\r?\n/i);
    lines.forEach((line, lineIndex) => {
      if (lineIndex) container.appendChild(document.createElement('br'));
      const parts = line.split(/\$([^$]+)\$/g);
      parts.forEach((part, index) => {
        if (index % 2) {
          const span = node('span');
          span.setAttribute('role', 'math');
          span.setAttribute('aria-label', part);
          const printMath = part.replace(/\\t?frac\b/g, '\\dfrac');
          window.katex.render(printMath, span, {throwOnError: true, trust: false, output: 'html'});
          container.appendChild(span);
        } else container.appendChild(document.createTextNode(part));
      });
    });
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
  function prompt(q, number) {
    const row = node('div','prompt');
    const text = node('div');
    mathContent(text, window.CalculationFormulaPrompt.display(q));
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
      for (const {row, column, span, item, covered} of slice.cells) {
        if (covered) continue;
        const card = node('article', 'exercise');
        card.dataset.column = String(column);
        if (column < layout.grid.columns - 1) card.classList.add('column-divider');
        card.style.gridColumnStart = column + 1;
        card.style.gridRow = `${row + 1} / span ${span}`;
        if (item?.worked) {
          const task = window.CalculationFormulaPrompt.taskLabels[item.question.skillId];
          card.classList.add('worked-example');
          card.dataset.exampleUid = item.question.questionUid;
          card.append(node('strong','example-label',task ? `예제 풀이 · ${task}` : '예제 풀이'), prompt(item.question));
          const solution = node('div','example-solution');
          const steps = item.question.solution.split('<br>');
          if (steps.length > 1 && steps[0].trim() === window.CalculationFormulaPrompt.display(item.question).trim())
            steps.shift();
          mathContent(solution, steps.join('<br>'));
          card.appendChild(solution);
        } else if (item) {
          card.append(prompt(item.question, item.number), node('div','writing'));
        } else card.classList.add('empty');
        grid.appendChild(card);
      }
      page.append(grid, node('footer','page-number',String(pageIndex + 1)));
      paper.appendChild(page);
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
      if (examples.length) {
        const spans = new Map();
        for (const card of paper.querySelectorAll('.worked-example')) {
          if (card.scrollHeight <= card.clientHeight + 1) continue;
          const width = card.clientWidth;
          const span = requiredSpan({
            candidates:[{width,height:card.scrollHeight}], width, unit:card.clientHeight,
            rows:initial.grid.rows, minScale:1
          });
          spans.set(card.dataset.exampleUid, span);
        }
        if (spans.size) drawExam(plan(questions, qpp, examples, spans), title);
        if ([...paper.querySelectorAll('.worked-example')].some(card => card.scrollHeight > card.clientHeight + 1))
          throw new Error('예제 풀이에 여백이 더 필요합니다. 쪽당 문항 수를 줄여 주세요.');
      }
      const clipped = [...paper.querySelectorAll('.exercise:not(.empty)')].find(card =>
        card.scrollWidth > card.clientWidth + 2 || card.scrollHeight > card.clientHeight + 2
      );
      if (clipped) {
        const number = clipped.querySelector('.number')?.textContent.replace('.', '번');
        throw new Error(`${number || '예제 풀이'} 수식을 담을 자리가 부족합니다. 쪽당 문항 수를 줄여 주세요.`);
      }
    } else {
      const flow = node('section','flow');
      flow.appendChild(node('h1','',`${title} · ${mode === 'ans' ? '정답' : '해설'}`));
      questions.forEach((q, i) => {
        const card = node('article','answer-card');
        card.appendChild(prompt(q,i+1));
        const detail = node('div','detail');
        if (mode === 'sol') {
          const a = node('div'); a.appendChild(document.createTextNode('정답: ')); mathContent(a,q.answer); detail.appendChild(a);
          const solution = node('div'); mathContent(solution,q.solution); detail.appendChild(solution);
        } else mathContent(detail,q.answer);
        card.appendChild(detail); flow.appendChild(card);
      });
      paper.appendChild(flow);
    }
  }
  async function start() {
    try {
      const params = new URLSearchParams(location.search);
      if (params.get('preview') === '1') {
        document.body.classList.add('preview');
        const fit = () => {
          const width = paper.offsetWidth;
          if (width) paper.style.setProperty('--preview-scale', String(Math.min(1, Math.max(0.1, (document.documentElement.clientWidth - 16) / width))));
        };
        window.addEventListener('resize', fit);
        if (typeof ResizeObserver === 'function') new ResizeObserver(fit).observe(document.documentElement);
        fit();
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
          calculationPrintRevision:'exam-pdf-calculation-v8-20261209'
        };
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
