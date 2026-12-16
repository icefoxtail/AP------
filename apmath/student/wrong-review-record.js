/* Append-only wrong-note journal. A submitted OMR never changes when a student practises.
   The server is authoritative; the outbox contains unsent events, never a token or question text.
   A page may show questions even when saving is unavailable, but must not claim success. */
(function (root, make) {
  const api = make(root, root.StudentSelfStudyRecord || (typeof require === 'function' && require('./self-study-record.js')));
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.StudentWrongReviewRecord = api;
})(globalThis, function (root, Rec) {
  'use strict';
  const day = 86400000;
  const outcome = { c: 'correct', w: 'wrong', u: 'unknown' };
  const answer = { correct: 'c', wrong: 'w', unknown: 'u' };
  const text = value => String(value ?? '').trim();
  const id = () => root.crypto?.randomUUID?.() || Date.now().toString(36) + '-' + Math.random().toString(36).slice(2);
  const attempt = e => Object.hasOwn(answer, e.outcome);
  const keyFor = (assignment, number) => JSON.stringify([text(assignment), Number(number)]);
  const sortEvents = (a, b) => Date.parse(a.attempted_at) - Date.parse(b.attempted_at);
  const sessionId = exam => text(exam?.grading?.sid || exam?.session_id);
  const writable = exam => [1, '1', true].includes(exam?.is_submitted) && !exam.is_review_only && !exam.is_cancelled &&
    !exam.is_replaced && !exam.is_excluded && !exam.student_hidden && Boolean(exam.assignment_id) &&
    (exam.answer_visibility || exam.source_type === 'd09_restricted_v1'
      ? exam.answer_visibility === 'released' && Boolean(exam.session_id) : Boolean(exam.archive_file));

  // Review the original first, then one new problem per due original. One success is not mastery.
  // An occasional repeat is practice; it must not count as solving an unseen variant on first try.
  function firstAttempts(events) {
    const firstIds = new Set(), seen = new Set();
    for (const event of events) {
      if (!attempt(event) || seen.has(event.question_uid)) continue;
      seen.add(event.question_uid);
      firstIds.add(event.event_id);
    }
    return firstIds;
  }

  function plan(events, now = Date.now(), firstIds) {
    const seen = new Set();
    let originalSolved = false, firstTry = 0, streak = 0, misses = 0, latest = null, nextAt = 0;
    for (const event of events) {
      if (event.outcome === 'viewed') continue;
      latest = event;
      if (event.outcome === 'started') { nextAt = 0; continue; }
      if (event.outcome === 'completed') {
        nextAt = Math.min(now, Date.parse(event.attempted_at)) + day;
        continue;
      }
      if (!attempt(event)) continue;
      const original = event.kind === 'original';
      const correct = event.outcome === 'correct';
      if (original) originalSolved = correct;
      const fresh = !original && !seen.has(event.question_uid) && (!firstIds || firstIds.has(event.event_id));
      if (fresh && correct) firstTry++;
      seen.add(event.question_uid);
      misses = correct ? 0 : misses + 1;
      if (!correct) streak = 0;
      nextAt = 0;
      if (correct && !original && originalSolved) {
        const days = fresh ? [1, 3, 7][Math.min(streak, 2)] : 1;
        if (fresh) streak++;
        nextAt = Math.min(now, Date.parse(event.attempted_at)) + days * day;
      }
    }
    const due = !nextAt || now >= nextAt;
    const resume = due && !nextAt && Boolean(latest);
    return {
      originalSolved, firstTry, misses, nextAt, due, resume, latest,
      // A due original can be unfinished even though the student solved it last week.
      // Keep that earlier success in the totals, but don't skip the new attempt.
      resumeOriginal: resume && latest.kind === 'original' && latest.outcome === 'started',
      // An unfinished variant has to pass today's visibility/source checks again before showing it.
      resumeUid: resume && latest.kind !== 'original' && latest.outcome !== 'correct' ? latest.question_uid : ''
    };
  }

  function createJournal({ studentId, storage, remote, current = () => true, now = Date.now, makeId = id }) {
    const prefix = 'APMATH_WRONG_REVIEW_V1:' + encodeURIComponent(studentId) + ':';
    const pending = new Map();
    const rows = new Map();
    const listeners = new Set();
    let online = false, error = false, inFlight = null, refreshing = null, closed = false, lastTime = 0, sequence = 0;
    const unstored = new Set();
    const active = () => !closed && current();
    const status = () => ({ online, error, pending: pending.size, unsafe: unstored.size > 0 });
    const notify = () => { if (active()) for (const fn of listeners) fn(status()); };
    const remember = event => {
      const key = keyFor(event.assignment_id, event.original_no);
      if (!rows.has(key)) rows.set(key, new Map());
      rows.get(key).set(event.event_id, event);
    };
    // Use a separate key per event: an ACK from one tab cannot erase another tab's newer work.
    try {
      for (let i = 0; i < (storage?.length || 0); i++) {
        const key = storage.key(i);
        if (!key?.startsWith(prefix)) continue;
        try {
          const event = JSON.parse(storage.getItem(key));
          if (event?.event_id && key === prefix + event.event_id) {
            pending.set(event.event_id, event);
            remember(event);
          }
        } catch (_) { /* another tab may already have received the ACK */ }
      }
    } catch (_) { /* storage unavailable: preserve in memory, report on the first write */ }

    function history(exam, no, uid) {
      const list = rows.get(keyFor(exam.assignment_id, no));
      if (!list) return [];
      return [...list.values()].filter(e =>
        text(e.session_id) === sessionId(exam) &&
        (!uid || uid === 'w:' + no || (e.source_uid || e.original_uid) === uid || (!e.source_uid && e.original_uid === 'w:' + no)) &&
        (!exam.grading?.input_hash || (e.grade_scope?.input_hash === exam.grading.input_hash &&
          e.grade_scope?.round_no === exam.grading.round_no))
      ).sort(sortEvents);
    }

    // Never mint another id when retrying. An old submission must never be rebound to a new session.
    function flush() {
      if (inFlight) return inFlight;
      if (!online || !active() || !pending.size) return Promise.resolve(!pending.size);
      inFlight = (async () => {
        const failed = new Set();
        while (active()) {
          const entry = [...pending.values()].find(e => !failed.has(e.event_id));
          if (!entry) break;
          const { assignment_id, session_id, grade_scope } = entry;
          const batch = [...pending.values()].filter(e => !failed.has(e.event_id) &&
            e.assignment_id === assignment_id && e.session_id === session_id &&
            e.grade_scope?.input_hash === grade_scope?.input_hash).slice(0, 30);
          try {
            const result = await remote.post({
              assignment_id, session_id, ...(grade_scope ? { grade_scope } : {}),
              events: batch.map(({ assignment_id, session_id, grade_scope, ...event }) => event)
            });
            const confirmed = new Set(Array.isArray(result?.event_ids) ? result.event_ids : []);
            if (!result?.ok || !batch.every(e => confirmed.has(e.event_id))) throw new Error('SAVE_NOT_CONFIRMED');
            for (const e of batch) {
              pending.delete(e.event_id);
              unstored.delete(e.event_id);
              try { storage?.removeItem(prefix + e.event_id); } catch (_) { /* same ID is safe to replay */ }
            }
          } catch (_) {
            batch.forEach(e => failed.add(e.event_id));
          }
        }
        error = failed.size > 0;
        return !pending.size;
      })().finally(() => { inFlight = null; notify(); });
      return inFlight;
    }

    function refresh() {
      if (refreshing) return refreshing;
      if (!active()) return Promise.resolve(false);
      refreshing = (async () => {
        const loaded = [];
        const firstLocal = [...pending.values()];
        const start = sequence;
        const cursors = new Set();
        let cursor = null;
        try {
          do {
            const page = await remote.get(cursor);
            if (!active()) return false;
            if (!page?.ok || !Array.isArray(page.events)) throw new Error('HISTORY_UNAVAILABLE');
            loaded.push(...page.events);
            cursor = page.next_cursor ?? null;
            if (cursor !== null && (!Number.isSafeInteger(cursor) || cursors.has(cursor))) throw new Error('INVALID_CURSOR');
            cursors.add(cursor);
          } while (cursor !== null);
          // A write that landed during this GET can be absent from its last page.
          const added = [];
          for (const list of rows.values()) for (const event of list.values()) {
            if (event.__local > start) added.push(event);
          }
          rows.clear();
          [...firstLocal, ...added, ...pending.values()].forEach(remember);
          loaded.forEach(remember); // keep any canonical source_uid supplied by the server
          online = true;
          error = false;
          notify();
          await flush();
          return true;
        } catch (_) {
          online = false;
          error = true;
          notify();
          return false;
        }
      })().finally(() => { refreshing = null; });
      return refreshing;
    }

    function add(meta, patch) {
      if (!active() || !writable(meta.exam) || !sessionId(meta.exam)) return null;
      const { exam, original, entry, mode, roundId, grading } = meta;
      if ((exam.grade_mode === 'actual100' || exam.grading_mode === 'actual100') &&
          (!grading || grading.session_id !== sessionId(exam) || !grading.input_hash ||
          grading.input_hash !== exam.grading?.input_hash || grading.round_no !== exam.grading?.round_no)) return null;
      if (!original || !entry || !original.ssSrc || original.missing || entry.missing) return null;
      const originalUid = original.ssUid || Rec.wrongKey(original.ssSrc, original);
      const questionUid = entry.ssKind && entry.ssKind !== 'original' ? entry.ssUid || entry.ssKey : originalUid;
      if (!questionUid) return null;
      lastTime = Math.max(now(), lastTime + 1);
      const event = {
        assignment_id: text(exam.assignment_id), session_id: sessionId(exam), grade_scope: grading || null,
        event_id: makeId(), original_uid: originalUid, original_no: original.ssSrc, question_uid: questionUid,
        kind: entry.ssKind || 'original', attempted_at: new Date(lastTime).toISOString(), mode, round_id: roundId,
        ...(entry.ssPt ? { pt: entry.ssPt } : {}), ...(entry.ssTpl ? { tpl: entry.ssTpl } : {}),
        outcome: patch.outcome, reason: patch.reason ?? null, picked: patch.picked ?? null,
        explanation_viewed: patch.explanation_viewed === true
      };
      // Non-enumerable, so neither network payload nor persistent storage carries client bookkeeping.
      Object.defineProperty(event, '__local', { value: ++sequence });
      remember(event);
      pending.set(event.event_id, event);
      try {
        if (!storage) throw new Error('NO_STORAGE');
        storage.setItem(prefix + event.event_id, JSON.stringify(event));
      } catch (_) { unstored.add(event.event_id); }
      notify();
      flush();
      return event;
    }
    function dispose() {
      flush();
      closed = true;
      listeners.clear();
      root.removeEventListener?.('online', refresh);
      root.removeEventListener?.('pagehide', flush);
    }
    root.addEventListener?.('online', refresh);
    root.addEventListener?.('pagehide', flush);
    return {
      add, history, all: () => [...rows.values()].flatMap(list => [...list.values()]).sort(sortEvents),
      status, flush, refresh, dispose, id: makeId,
      onChange(fn) { listeners.add(fn); return () => listeners.delete(fn); }
    };
  }

  // Shared adapter for a mixed scroll of cards, a single card, and the existing per-exam self-study recorder.
  // Keep the old aggregate for compatibility, but never derive attempts from a summary or a redraw.
  function createRecorder({ journal, pairs, fallback, onChange }) {
    const byKey = new Map(pairs.map(meta => [meta.entry.ssKey, meta]));
    const base = fallback || Rec.createRecorder({
      entries: pairs.map(({ entry }) => ({ key: entry.ssKey, uid: entry.ssUid || null, src: entry.ssSrc }))
    });
    const local = new Map();
    for (const [key, meta] of byKey) {
      const { exam, original, entry } = meta;
      if (!original || original.missing) continue;
      const uid = original.ssUid || Rec.wrongKey(original.ssSrc, original);
      const qid = entry.ssKind && entry.ssKind !== 'original' ? entry.ssUid || entry.ssKey : uid;
      const events = journal.history(exam, original.ssSrc, uid).filter(e =>
        entry.ssKind && entry.ssKind !== 'original' ? e.question_uid === qid : e.kind === 'original');
      let item = null, count = 0;
      for (const event of events) {
        if (event.outcome === 'viewed') { if (item && !event.explanation_viewed) item.why = event.reason ?? null; continue; }
        if (event.outcome === 'completed') continue;
        if (attempt(event)) count++;
        item = { k: key, u: entry.ssUid || null, src: original.ssSrc, n: count + Number(event.outcome === 'started'),
          r: answer[event.outcome] || null, t: event.attempted_at, p: event.picked || null, why: event.reason || null };
      }
      if (item) local.set(key, item);
    }
    const get = key => local.get(key) || base.get(key);
    const items = () => [...byKey.keys()].map(get).filter(Boolean);
    return {
      ...base, get, items, summary: () => Rec.summarize(items(), byKey.size),
      record(key, patch) {
        const meta = byKey.get(key);
        if (!meta) return base.record(key, patch);
        const previous = get(key);
        const update = patch.r === undefined && previous
          ? { ...patch, r: previous.r, n: previous.n, p: previous.p } : patch;
        const item = { ...previous, ...base.record(key, update), ...update };
        local.set(key, item);
        const result = patch.r === null ? 'started' : outcome[patch.r] || 'viewed';
        journal.add(meta, { outcome: result, reason: item.why || null, picked: item.p || null,
          explanation_viewed: !!outcome[patch.r] && !!meta.hasSolution });
        onChange?.(item, meta);
        return item;
      },
      viewed(key) {
        const meta = byKey.get(key);
        if (meta?.hasSolution) journal.add(meta, { outcome: 'viewed', explanation_viewed: true });
      }
    };
  }
  return { createJournal, createRecorder, writable, sessionId, firstAttempts, plan, id };
});
