/* Guided practice is a lens on the existing notebook, not another exam/clinic.
   The journal, card view and recommendation selector are shared with the ordinary exam route. */
(function (root, make) {
  const api = make(root.StudentWrongReviewRecord || (typeof require === 'function' && require('./wrong-review-record.js')));
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.StudentWrongReview = api;
})(globalThis, function (Record) {
  'use strict';

  // The visible exam list can be truncated. Unknown provenance on ANY notebook page
  // prevents serving a new problem, but must not make the original mistakes disappear.
  async function readPages(fetchExams, current = () => true) {
    const exams = new Map(), protectedExams = new Map();
    let offset = 0, complete = true;
    do {
      const page = await fetchExams({ notebook_offset: offset });
      if (!current()) throw new Error('NOTEBOOK_CHANGED');
      if (!Array.isArray(page.exams)) throw new Error('NOTEBOOK_LIST_UNAVAILABLE');
      for (const exam of page.exams) exams.set(String(exam.assignment_id), exam);
      if (page.review_protected_complete !== true || !Array.isArray(page.review_protected)) complete = false;
      for (const exam of Array.isArray(page.review_protected) ? page.review_protected : []) {
        if (!exam?.archive_file || !exam.assignment_id) { complete = false; continue; }
        protectedExams.set(String(exam.assignment_id), exam);
      }
      const next = page.notebook_next_offset;
      if (next != null && (!Number.isSafeInteger(next) || next <= offset)) throw new Error('NOTEBOOK_INVALID_OFFSET');
      offset = next ?? null;
    } while (offset !== null);
    return { exams, protectedExams: [...protectedExams.values()], complete };
  }

  function today(matches, journal, now = Date.now()) {
    const first = Record.firstAttempts(journal.all());
    const plans = matches.filter(row => Record.writable(row.exam) && Record.sessionId(row.exam)).map(row => ({
      row, ...Record.plan(journal.history(row.exam, row.no), now, first)
    }));
    const due = plans.filter(p => p.due).sort((a, b) => Number(b.resume) - Number(a.resume) ||
      (a.resume ? Date.parse(b.latest.attempted_at) - Date.parse(a.latest.attempted_at) : b.misses - a.misses));
    return { plans, due };
  }

  function syncText(state) {
    if (state.unsafe) return '이 기기에 임시 저장할 수 없어요. 저장될 때까지 화면을 닫지 마세요.';
    if (state.error || !state.online) return state.pending
      ? '이 기기에만 저장됐어요. 연결되면 다시 보낼게요.' : '다른 기기의 복습 기록을 확인하지 못했어요.';
    if (state.pending) return '복습 기록 저장 중…';
    return '다른 기기에서도 이어서 풀 수 있어요.';
  }

  function mount({ host, matches, journal, study, active, loadOriginal, recommend, onStart, onStop, title }) {
    const doc = host.ownerDocument;
    host.replaceChildren();
    if (!journal || !today(matches, journal).plans.length) return null;
    let guided = false, call = 0, roundId = '', mode = 'batch', queue = [], index = 0, focus = null;
    const seen = new Set();
    const el = (tag, text, style) => {
      const node = doc.createElement(tag);
      if (text) node.textContent = text;
      if (style) node.className = style;
      return node;
    };
    const button = (label, key, run, primary = false) => {
      const node = el('button', label, primary ? 'btn btn-primary' : 'btn');
      node.type = 'button';
      node.setAttribute('data-review-' + key, '');
      node.onclick = () => { if (active()) run(); };
      return node;
    };
    const panel = el('div', '', 'review-flow');
    const content = el('div', '', 'review-content');
    const sync = el('p', '', 'review-sync');
    sync.setAttribute('data-review-sync', '');
    sync.setAttribute('role', 'status');
    const retrySync = button('저장 상태 다시 확인', 'sync-retry', async () => {
      retrySync.disabled = true;
      await journal.refresh();
      retrySync.disabled = false;
    });
    const stop = button('오답 목록으로', 'stop', onStop);
    stop.hidden = true;
    const footer = el('div', '', 'review-actions');
    footer.append(stop, sync, retrySync);
    panel.append(content, footer);
    host.append(panel);
    const desc = el('p', '', 'card-desc');
    const modeSelect = el('select', '', 'input');
    modeSelect.setAttribute('aria-label', '복습 방식');
    modeSelect.setAttribute('data-review-mode', '');
    for (const [value, label] of [['batch', '여러 오답 함께'], ['single', '한 문제 집중']]) {
      const option = el('option', label);
      option.value = value;
      modeSelect.append(option);
    }
    const start = button('공부 시작하기', 'start', () => begin(null, modeSelect.value), true);
    const controls = el('div', '', 'review-actions');
    controls.append(modeSelect, start);
    content.append(desc, controls);

    function update(state) {
      if (!active()) return;
      sync.textContent = syncText(state);
      retrySync.hidden = !state.error && state.online;
      if (guided) return;
      const { plans, due } = today(matches, journal);
      const completed = state.online && !due.length;
      const solved = plans.filter(p => p.originalSolved).length;
      const fresh = plans.reduce((sum, p) => sum + p.firstTry, 0);
      desc.textContent = !state.online ? '원본부터 풀어 볼 수 있어요. 시험 성적은 바뀌지 않아요.' :
        (completed ? '오늘 복습을 마쳤어요.' : '오늘 복습할 오답 ' + due.length + '개') +
        ' · 원본 재해결 ' + solved + '개 · 새 문제 첫 시도 정답 ' + fresh + '개';
      start.textContent = completed ? '추가 연습' : due.some(p => p.resume) ? '이어서 공부하기' : '공부 시작하기';
      start.toggleAttribute('data-review-extra', completed);
    }
    const unsubscribe = journal.onChange(update);
    update(journal.status());

    function begin(row, selected) {
      const { plans, due } = today(matches, journal);
      const upcoming = (due.length ? due : plans).map(p => p.row);
      mode = row ? 'single' : selected;
      queue = row ? [row] : mode === 'single' ? upcoming.slice(0, 1) : upcoming;
      if (!queue.length) return;
      index = 0;
      guided = true;
      roundId = journal.id();
      stop.hidden = false;
      onStart();
      open();
    }

    const current = token => active() && token === call;
    function showMessage(text, alert = false) {
      const node = el('p', text, 'review-heading');
      node.setAttribute('role', alert ? 'alert' : 'status');
      node.tabIndex = -1;
      content.replaceChildren(node);
      node.focus({ preventScroll: true });
      panel.scrollIntoView?.({ block: 'start' });
    }
    const history = () => journal.history(focus.exam, focus.original.ssSrc, focus.original.ssUid);
    const plan = () => Record.plan(history());
    const meta = entry => ({
      ...focus, entry, mode, roundId, hasSolution: study.hasRealSolution(entry)
    });
    function failure(message, run) {
      showMessage(message, true);
      const actions = el('div', '', 'review-actions');
      actions.append(button('다시 불러오기', 'reload', run, true));
      if (focus) actions.append(button('원본 다시 풀기', 'original', () => open('original')));
      if (index + 1 < queue.length) actions.append(button('다른 오답 먼저', 'skip', advance));
      content.append(actions);
    }
    function advance() {
      if (++index < queue.length) return open();
      finish();
    }
    function finish() {
      ++call;
      const { plans, due } = today(matches, journal);
      const complete = !due.length && journal.status().online;
      showMessage(complete ? '오늘 복습을 마쳤어요.' : '이번 복습을 마쳤어요.');
      const solved = plans.filter(p => p.originalSolved).length;
      const fresh = plans.reduce((sum, p) => sum + p.firstTry, 0);
      content.append(el('p', '원본 재해결 ' + solved + '개 · 새 문제 첫 시도 정답 ' + fresh + '개', 'card-desc'));
      if (complete) {
        const date = new Date(Math.min(...plans.map(p => p.nextAt)));
        content.append(el('p', '다음 복습은 ' + date.toLocaleDateString('ko-KR', { month: 'long', day: 'numeric' }) + '부터예요.', 'card-desc'));
      }
      const actions = el('div', '', 'review-actions');
      actions.append(button('여기서 마치기', 'finish', onStop, true));
      if (due.length) actions.append(button('남은 오답 풀기', 'continue', () => begin(null, 'batch')));
      actions.append(button('추가 연습', 'extra', () => {
        queue = mode === 'single' ? [queue[queue.length - 1]] : queue;
        index = 0;
        roundId = journal.id();
        open('extra');
      }));
      content.append(actions);
    }

    async function open(intent = 'auto', retry = false) {
      const token = ++call;
      const row = queue[index];
      showMessage('문항을 준비하고 있어요.');
      focus = null;
      try {
        const source = await loadOriginal(row);
        if (!current(token)) return;
        if (!source?.original || source.original.missing || !Record.writable(source.exam) ||
            !Record.sessionId(source.exam) || Record.sessionId(source.exam) !== Record.sessionId(row.exam)) {
          throw new Error('ORIGINAL_UNAVAILABLE');
        }
        focus = source;
      } catch (_) {
        if (current(token)) failure('현재 제출한 시험의 오답을 확인하지 못했어요. 목록을 새로 열거나 다시 시도해 주세요.', () => open(intent, true));
        return;
      }
      const state = plan();
      const variant = intent === 'variant' || intent === 'support' ||
        (intent !== 'original' && !(intent === 'auto' && state.resumeOriginal) &&
          (state.resumeUid || state.originalSolved && (!state.nextAt || !state.due || intent === 'extra')));
      let entry = focus.original;
      if (variant) {
        try {
          if (!journal.status().online && !await journal.refresh()) throw new Error('HISTORY_UNAVAILABLE');
          if (!current(token)) return;
          const result = await recommend({
            exam: focus.exam, wrongNumbers: [row.no], history: journal.all(), retry,
            extraShown: [...seen].filter(uid => uid !== state.resumeUid), resumeUid: intent === 'support' ? '' : state.resumeUid
          });
          if (!current(token)) return;
          entry = result.questions?.[0];
          if (!entry) {
            if (result.failed || !result.exhausted) throw new Error('RECOMMENDATION_UNAVAILABLE');
            if (state.originalSolved && !state.nextAt && !state.resumeUid) journal.add(meta(focus.original), { outcome: 'completed' });
            showMessage('지금 풀 수 있는 새 유사 문항이 없어요.');
            const actions = el('div', '', 'review-actions');
            actions.append(button('원본 다시 풀기', 'original', () => open('original')));
            actions.append(button(index + 1 < queue.length ? '다음 오답' : '복습 마치기', 'next', advance, true));
            content.append(actions);
            return;
          }
          if (Number(entry.ssSrc) !== row.no || !entry.ssKey || !['direct', 'tpl', 'pt'].includes(entry.ssKind)) {
            throw new Error('UNVERIFIED_RECOMMENDATION');
          }
          seen.add(entry.ssUid || entry.ssKey);
        } catch (_) {
          if (current(token)) failure('유사 문항과 제출 전 시험 범위를 확인하지 못했어요. 잠시 뒤 다시 시도해 주세요.', () => open(intent, true));
          return;
        }
      }
      const currentMeta = meta(entry);
      // On a deliberate revisit the student must see the problem before their previous answer.
      if (!journal.add(currentMeta, { outcome: 'started' })) {
        failure('현재 제출 기록을 확인하지 못했어요.', () => open(intent, true));
        return;
      }
      const label = variant ? (entry.ssKind === 'direct' ? '연결 유사 문항' :
        entry.ssHintOnly ? '비슷한 풀이 연습' : '같은 유형 연습') : '원본 다시 풀기';
      const heading = el('h3', (index + 1) + ' / ' + queue.length + ' · ' + label, 'section-title');
      heading.tabIndex = -1;
      const origin = el('p', title(row.exam) + ' · 원래 ' + row.no + '번', 'card-desc');
      const holder = el('div');
      const next = el('div', '', 'review-actions');
      content.replaceChildren(heading, origin, holder, next);
      heading.focus({ preventScroll: true });
      const recorder = Record.createRecorder({
        journal, pairs: [currentMeta],
        onChange(item) {
          if (!current(token)) return;
          next.replaceChildren();
          if (!item.r) return;
          const progress = plan();
          if (item.r === 'c') {
            if (!variant) next.append(button('다음 문제', 'next', () => open('variant'), true));
            else if (!progress.originalSolved) next.append(button('원본 다시 풀기', 'next', () => open('original'), true));
            else next.append(button(index + 1 < queue.length ? '다음 문제' : '복습 마치기', 'next', advance, true));
            return;
          }
          if (progress.misses >= 2) {
            next.append(el('p', currentMeta.hasSolution
              ? '해설의 첫 단계부터 확인하고, 보강 문제로 이어가 보세요.' : '풀이가 막히면 보강 문제부터 풀어 보세요.', 'card-desc'));
            next.append(button('보강 문제 풀기', 'support', () => open('support')));
          }
          if (index + 1 < queue.length) next.append(button('다른 오답 먼저', 'skip', advance));
        }
      });
      try {
        await study.show({ questions: [entry] }, { container: holder, embedded: true, recorder });
        if (current(token) && !holder.querySelector('.ss-card[data-key]')) throw new Error('CARD_UNAVAILABLE');
      } catch (_) {
        if (current(token)) failure('문항을 표시하지 못했어요.', () => open(intent, true));
      }
    }

    function attachOne(card, row) {
      if (!card || !Record.writable(row.exam) || !Record.sessionId(row.exam)) return;
      const action = button('이 문제 집중 복습', 'one', () => begin(row, 'single'));
      action.setAttribute('aria-label', row.no + '번 집중 복습');
      card.append(action);
    }
    return { attachOne, dispose() { ++call; unsubscribe(); } };
  }

  return { readPages, today, syncText, mount };
});
