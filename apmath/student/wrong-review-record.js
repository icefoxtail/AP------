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
  const guardedKey = value => typeof value === 'string' && /^guarded:[a-f0-9]{64}$/.test(value);
  const isReviewAlias = value => typeof value === 'string' && /^review:[a-f0-9]{64}$/.test(value);
  const isReviewReceipt = value => typeof value === 'string' && /^r1\.[A-Za-z0-9_-]{91}$/.test(value);
  const eventAlias = event => event?.kind !== 'original' && guardedKey(event?.question_uid) &&
    isReviewAlias(event?.review_alias) ? event.review_alias : '';
  const canonical = value => typeof value === 'string' && /^(qid_v1_)?[a-f0-9]{64}$/.test(value) ?
    'qid_v1_' + value.slice(-64) : '';
  const aliases = new Map();

  // Only bridge an already known canonical UID to an opaque practice key. This
  // is local equality, never eligibility, and never asks the server about UIDs.
  function reviewAlias(value) {
    if (isReviewAlias(value)) return Promise.resolve(value);
    const uid = canonical(value);
    if (!uid) return Promise.resolve('');
    if (aliases.has(uid)) return aliases.get(uid).pending;
    const target = { value: '' };
    target.pending = (async () => {
      const buffer = await root.crypto.subtle.digest('SHA-256', new TextEncoder().encode('student-review-alias-v1|' + uid));
      target.value = 'review:' + Array.from(new Uint8Array(buffer), b => b.toString(16).padStart(2, '0')).join('');
      return target.value;
    })().catch(error => { aliases.delete(uid); throw error; });
    aliases.set(uid, target);
    return target.pending;
  }
  const readyAlias = uid => aliases.get(canonical(uid))?.value || '';
  // Limit simultaneous Web Crypto jobs on low-memory phones with long histories.
  async function prepareAliases(keys) {
    const result = new Set();
    const known = [...new Set(keys)].filter(key => isReviewAlias(key) || canonical(key));
    for (let i = 0; i < known.length; i += 128) {
      for (const alias of await Promise.all(known.slice(i, i + 128).map(reviewAlias))) result.add(alias);
    }
    return result;
  }
  const comparisonKey = event => eventAlias(event) || readyAlias(event.question_uid) || event.question_uid;
  const writable = exam => [1, '1', true].includes(exam?.is_submitted) && !exam.is_review_only && !exam.is_cancelled &&
    !exam.is_replaced && !exam.is_excluded && !exam.student_hidden && Boolean(exam.assignment_id) &&
    (exam.answer_visibility || exam.source_type === 'd09_restricted_v1'
      ? exam.answer_visibility === 'released' && Boolean(exam.session_id) : Boolean(exam.archive_file));

  // Review the original first, then one new problem per due original. One success is not mastery.
  // An occasional repeat is practice; it must not count as solving an unseen variant on first try.
  function firstAttempts(events) {
    const firstIds = new Set(), seen = new Set();
    const bridge = events.some(eventAlias);
    for (const event of events) {
      const key = bridge ? comparisonKey(event) : event.question_uid;
      if (!attempt(event) || seen.has(key)) continue;
      seen.add(key);
      firstIds.add(event.event_id);
    }
    return firstIds;
  }

  function plan(events, now = Date.now(), firstIds) {
    const seen = new Set(), bridge = events.some(eventAlias);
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
      const key = bridge ? comparisonKey(event) : event.question_uid;
      const fresh = !original && !seen.has(key) && (!firstIds || firstIds.has(event.event_id));
      if (fresh && correct) firstTry++;
      seen.add(key);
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
      resumeUid: resume && latest.kind !== 'original' && latest.outcome !== 'correct' ? eventAlias(latest) || latest.question_uid : ''
    };
  }

  function createJournal({ studentId, storage, remote, current = () => true, now = Date.now, makeId = id }) {
    const prefix = 'APMATH_WRONG_REVIEW_V1:' + encodeURIComponent(studentId) + ':';
    const pending = new Map();
    const receipts = new Map(); // Never part of a returned history, even while pending.
    const unconfirmed = new Set();
    const rows = new Map();
    const listeners = new Set();
    let online = false, error = false, inFlight = null, refreshing = null, closed = false, lastTime = 0, sequence = 0;
    const unstored = new Set();
    const active = () => !closed && current();
    const status = () => ({ online, error, pending: pending.size, unsafe: unstored.size > 0,
      ...(unconfirmed.size ? { unconfirmed: unconfirmed.size } : {}) });
    const notify = () => { if (active()) for (const fn of listeners) fn(status()); };
    const remember = event => {
      const key = keyFor(event.assignment_id, event.original_no);
      if (!rows.has(key)) rows.set(key, new Map());
      rows.get(key).set(event.event_id, event);
    };
    const removeStored = eventId => {
      try { storage?.removeItem(prefix + eventId); } catch (_) { /* same ID is safe to replay */ }
    };
    // An authoritative terminal rejection cannot be turned into an unscoped
    // retry. Keep only an unconfirmed marker, not the ciphertext or an attempt.
    function markUnconfirmed(event) {
      const id = event.event_id;
      receipts.delete(id);
      pending.delete(id);
      unstored.delete(id);
      rows.get(keyFor(event.assignment_id, event.original_no))?.delete(id);
      unconfirmed.add(id);
      try { storage?.setItem(prefix + id, JSON.stringify({ event_id: id, unconfirmed: true })); }
      catch (_) { removeStored(id); }
    }
    // Use a separate key per event: an ACK from one tab cannot erase another tab's newer work.
    try {
      for (let i = 0; i < (storage?.length || 0); i++) {
        const key = storage.key(i);
        if (!key?.startsWith(prefix)) continue;
        try {
          const stored = JSON.parse(storage.getItem(key));
          if (stored?.event_id && key === prefix + stored.event_id) {
            if (stored.unconfirmed === true) { unconfirmed.add(stored.event_id); continue; }
            const { review_receipt: receipt, ...event } = stored;
            if (guardedKey(event.question_uid)) {
              if (!eventAlias(event) || !isReviewReceipt(receipt)) {
                markUnconfirmed(event);
                continue;
              }
              receipts.set(event.event_id, receipt);
            }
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
          // Do not make a stale proof reject unrelated writes in the same batch.
          const receipt = receipts.get(entry.event_id);
          const batch = receipt ? [entry] : [...pending.values()].filter(e =>
            !receipts.has(e.event_id) && !failed.has(e.event_id) &&
            e.assignment_id === assignment_id && e.session_id === session_id &&
            e.grade_scope?.input_hash === grade_scope?.input_hash).slice(0, 30);
          try {
            const result = await remote.post({
              assignment_id, session_id, ...(grade_scope ? { grade_scope } : {}),
              events: batch.map(({ assignment_id, session_id, grade_scope, ...event }) =>
                receipt ? { ...event, review_receipt: receipt } : event)
            });
            const confirmed = new Set(Array.isArray(result?.event_ids) ? result.event_ids : []);
            if (!result?.ok || !batch.every(e => confirmed.has(e.event_id))) throw new Error('SAVE_NOT_CONFIRMED');
            for (const e of batch) {
              pending.delete(e.event_id);
              receipts.delete(e.event_id);
              unstored.delete(e.event_id);
              removeStored(e.event_id);
            }
          } catch (error) {
            if (receipt && ['REVIEW_PROOF_INVALID', 'REVIEW_PROOF_EXPIRED', 'STALE_ROUND', 'STALE_REVISION',
              'INVALID_REVIEW_REQUEST', 'INVALID_REVIEW_SOURCE', 'REVIEW_CONFLICT', 'ASSIGNMENT_NOT_FOUND',
              'REVIEW_NOT_ACTIVE', 'ANSWER_RELEASE_REQUIRED'].includes(error?.code)) markUnconfirmed(entry);
            else batch.forEach(e => failed.add(e.event_id));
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
            // The proof is a write-only value; never retain it from a response.
            loaded.push(...page.events.map(({ review_receipt, ...event }) => event));
            cursor = page.next_cursor ?? null;
            if (cursor !== null && (!Number.isSafeInteger(cursor) || cursors.has(cursor))) throw new Error('INVALID_CURSOR');
            cursors.add(cursor);
          } while (cursor !== null);
          // A write can land during the read or the alias preparation. Preserve
          // newer local events, except a proof the server refused permanently.
          const merge = () => {
            const added = [];
            for (const list of rows.values()) for (const event of list.values()) {
              if (event.__local > start) added.push(event);
            }
            return [...firstLocal, ...added, ...pending.values()].filter(e => !unconfirmed.has(e.event_id));
          };
          let local = merge();
          while ([...local, ...loaded].some(eventAlias)) {
            const before = sequence;
            await prepareAliases([...local, ...loaded].map(event => event.question_uid));
            if (!active()) return false;
            local = merge();
            if (before === sequence) break;
          }
          rows.clear();
          local.forEach(remember);
          for (const event of loaded) {
            if (unconfirmed.delete(event.event_id)) removeStored(event.event_id);
            remember(event); // keep any canonical source_uid supplied by the server
          }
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
      const isGuarded = guardedKey(questionUid);
      const receipt = isGuarded ? entry.ssReviewReceipt : '';
      if (isGuarded && (!isReviewAlias(entry.ssReviewAlias) || !isReviewReceipt(receipt))) return null;
      lastTime = Math.max(now(), lastTime + 1);
      const event = {
        assignment_id: text(exam.assignment_id), session_id: sessionId(exam), grade_scope: grading || null,
        event_id: makeId(), original_uid: originalUid, original_no: original.ssSrc, question_uid: questionUid,
        kind: entry.ssKind || 'original', attempted_at: new Date(lastTime).toISOString(), mode, round_id: roundId,
        ...(isGuarded ? { review_alias: entry.ssReviewAlias } : {}),
        ...(entry.ssPt ? { pt: entry.ssPt } : {}), ...(entry.ssTpl ? { tpl: entry.ssTpl } : {}),
        outcome: patch.outcome, reason: patch.reason ?? null, picked: patch.picked ?? null,
        explanation_viewed: patch.explanation_viewed === true
      };
      // Non-enumerable, so neither network payload nor persistent storage carries client bookkeeping.
      Object.defineProperty(event, '__local', { value: ++sequence });
      // The bounded encrypted proof exists only in the guarded write/outbox
      // until ACK. Other readers and ordinary records never see it.
      if (receipt) {
        if (receipts.size >= 600) { markUnconfirmed(event); notify(); return null; }
        receipts.set(event.event_id, receipt);
      }
      remember(event);
      pending.set(event.event_id, event);
      try {
        if (!storage) throw new Error('NO_STORAGE');
        storage.setItem(prefix + event.event_id, JSON.stringify(receipt ? { ...event, review_receipt: receipt } : event));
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
      const alias = entry.ssReviewAlias || readyAlias(qid);
      const events = journal.history(exam, original.ssSrc, uid).filter(e =>
        entry.ssKind && entry.ssKind !== 'original' ? e.kind !== 'original' && (e.question_uid === qid ||
          Boolean(alias && (eventAlias(e) || readyAlias(e.question_uid)) === alias)) : e.kind === 'original');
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
  return { createJournal, createRecorder, writable, sessionId, firstAttempts, plan, id,
    guardedKey, isReviewAlias, isReviewReceipt, eventAlias, reviewAlias, prepareAliases };
});
