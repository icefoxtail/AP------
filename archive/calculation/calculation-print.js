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
          window.katex.render(part, span, {throwOnError: true, trust: false, output: 'html'});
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
      return `${numbers.join('·')}번 ${task}`;
    }).filter(Boolean);
    if (notes.length) text.appendChild(node('div', 'heading-note', notes.join(' / ')));
    h.append(text, node('span', '', label));
    return h;
  }
  function prompt(q, number) {
    const row = node('div','prompt');
    const text = node('div');
    mathContent(text, window.CalculationFormulaPrompt.display(q));
    row.append(node('span','number',`${number}.`),text);
    return row;
  }
  function render(envelope) {
    const {questions, mode} = envelope;
    if (!Array.isArray(questions) || !questions.length || questions.some(q => !q || !q.content || !q.answer || !q.solution)) throw new Error('문항 내용이 완전하지 않습니다.');
    const title = String(envelope.meta.title || '계산력 연습');
    document.title = title;
    if (mode === 'exam') {
      const layout = window.CalculationPrintLayout.plan(questions);
      for (const [pageIndex, slice] of layout.pages.entries()) {
        const {start, questions: pageQuestions} = slice;
        const page = node('section','sheet page');
        page.appendChild(heading(title, `이름: ______________  ${pageIndex + 1}쪽`, pageQuestions, start));
        const grid = node('div', 'grid');
        pageQuestions.forEach((q, i) => {
          const item = node('article','exercise');
          item.append(prompt(q,start+i+1),node('div','writing'));
          grid.appendChild(item);
        });
        for (let i = pageQuestions.length; i < 8; i++) grid.appendChild(node('article','exercise empty'));
        page.appendChild(grid); paper.appendChild(page);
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
      render(envelope);
      await document.fonts.ready;
      if (mode === 'exam') {
        const pages = document.querySelectorAll('#print-area .page').length;
        window.__AP_RENDER_READY__ = Promise.resolve({ok:true,pages});
        await window.Archive2PdfReadiness.assertReady(identity);
        window.__AP_OUTPUT_RENDER_READY__ = {
          ...identity,
          calculationPrintRevision:'exam-pdf-calculation-v4-20261209'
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
  start();
})();
