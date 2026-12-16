/* Wrong-note practice and the existing "more" button share this path. A round is a
   page, not a fixed set of eligible sources. Never persist papers, answers or approvals. */
(function (root, factory) {
  const api = factory(root);
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.StudentSelfStudyRecommend = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function (root) {
  'use strict';

  const Type = root.StudentSelfStudyType || require('./self-study-type.js');
  const Rec = root.StudentSelfStudyRecord || require('./self-study-record.js');
  const Net = root.StudentFetch || require('./student-fetch.js');
  const reviewRecord = () => root.StudentWrongReviewRecord || require('./wrong-review-record.js');
  const text = value => String(value ?? '').trim();
  const norm = Type.normalizeFile;
  const key = Type.uidKey;
  const pos = Type.posKey;
  const isUid = value => /^[a-f0-9]{64}$/.test(key(value));
  const isGenerated = value => /^ALI(?:VE|TE)-[A-Za-z0-9_-]+$/.test(text(value));
  const content = q => text(q?.content ?? q?.question ?? q?.questionText ?? q?.prompt).replace(/\s+/g, ' ');
  const byUid = q => text(q?.questionUid || q?._questionUid);
  const memory = new Map();
  const digest = async value => {
    const bytes = await root.crypto.subtle.digest('SHA-256', new TextEncoder().encode(value));
    return Array.from(new Uint8Array(bytes), b => b.toString(16).padStart(2, '0')).join('');
  };

  // Server attempts remain the authority in wrong-note mode (remember:false). The old
  // multi-card viewer needs a compact, per-student last screen and seen list as well.
  function pageState(ctx) {
    const id = text(ctx.exam.assignment_id);
    if (ctx.remember === false || !id || !ctx.studentId) return { seen: [], last: [] };
    const name = 'ap_student_recommend_v1_' + JSON.stringify([ctx.studentId, id, ctx.exam.round_no, ctx.exam.session_id, ctx.exam.input_hash]);
    let state;
    try { state = JSON.parse(ctx.storage?.getItem(name) || 'null'); } catch { /* private window */ }
    if (!state) state = memory.get(name);
    const seen = Array.isArray(state?.seen) ? state.seen : [];
    const last = Array.isArray(state?.last) ? state.last : [];
    return { seen, last, save(questions) {
      const next = questions.map(q => ({ n: q.ssSrc, uid: q.ssUid }));
      const value = { seen: [...new Set([...seen, ...next.map(p => p.uid)])], last: next };
      try {
        ctx.storage.setItem(name, JSON.stringify(value));
        memory.delete(name);
      } catch { memory.set(name, value); }
    } };
  }

  // The server returns only provenance for open assignments. A question-only MIXED
  // assignment blocks that UID/position. A plain assignment also blocks its siblings
  // in both directions, including aliases explicitly present in the registered map.
  function protection(ctx, refs, map, link, index) {
    const excluded = Type.collectExclusions(ctx.exams, ctx.exam, refs);
    const held = (file, ordinal) => index.blockedPositions?.has(pos(file, ordinal));
    const open = new Set();
    const guardedUids = new Set();
    const guardedPositions = new Set();
    for (const exam of ctx.exams || []) {
      if (exam === ctx.exam || (exam.assignment_id != null && String(exam.assignment_id) === String(ctx.exam.assignment_id)) || !Type.isOpenExam(exam)) continue;
      const plain = link.originalFileOf(exam.archive_file);
      if (plain) open.add(plain);
      else {
        const issued = JSON.parse(exam.mixed_payload_json || 'null')?.questions;
        if (!Array.isArray(issued) || !issued.length) throw new Error('PROTECTION_INCOMPLETE');
        for (const q of issued) {
          const ref = Type.refOfQuestion(q);
          if (!ref.uid && !isGenerated(q.generatedUid || q.questionUid) && !(ref.file && ref.ordinal)) throw new Error('PROTECTION_INCOMPLETE');
          if (ref.uid) guardedUids.add(ref.uid);
          if (ref.file && ref.ordinal) guardedPositions.add(pos(ref.file, ref.ordinal));
        }
      }
    }
    if (open.size) {
      // Without the registered family table an open plain exam may have siblings
      // whose filenames cannot safely be inferred from the stem alone.
      const failure = link.loadFailure?.(map);
      if (failure === 'map' || (failure === 'textbooks' && [...open].some(file =>
        file.startsWith('textbooks/') || file.includes('/교과서/')))) throw new Error('PROTECTION_INCOMPLETE');
      for (const source of [...Object.keys(map), ...Object.keys(map.textbookMap || {})]) {
        const family = [source, ...link.setsForSource(map, source).map(row => norm(row.file))];
        if (family.some(file => open.has(file))) for (const file of family) open.add(file);
      }
    }
    const protectedFile = file => open.has(norm(file)) || excluded.stems.has(Type.stemOf(file));
    return {
      protectedFile,
      guardedUids,
      held,
      blocked(uid, file, ordinal) {
        return held(file, ordinal) || excluded.uids.has(key(uid)) || excluded.files.has(norm(file)) ||
          excluded.positions.has(pos(file, ordinal)) || protectedFile(file);
      },
      generatedBlocked(row) {
        const file = norm(row.sourceExamPath);
        return held(file, row.parentOrdinal) || excluded.uids.has(row.uid) || protectedFile(file) || guardedUids.has(key(row.parentUid)) ||
          guardedPositions.has(pos(file, row.parentOrdinal));
      }
    };
  }

  // The generated source reader is unnecessary for ordinary student logins and paper practice.
  let pendingReader;
  async function generatedReader(baseUrl) {
    if (typeof module === 'object' && module.exports) return require('../../archive/archive2-source.js');
    const script = name => new Promise((resolve, reject) => {
      const node = root.document.createElement('script');
      const timer = setTimeout(() => { node.remove(); reject(new Error('READER_TIMEOUT')); }, 15000);
      node.onload = () => { clearTimeout(timer); resolve(); };
      node.onerror = () => { clearTimeout(timer); reject(new Error('READER_FAILED')); };
      node.src = new URL('../../archive/' + name + '.js', baseUrl).href;
      root.document.head.appendChild(node);
    });
    if (!pendingReader) pendingReader = (async () => {
      if (!root.ProblemBankMeta) await script('problem-bank-meta');
      if (!root.Archive2Source) await script('archive2-source');
      if (!root.Archive2Source?.restoreGenerated) throw new Error('READER_MISSING');
      return root.Archive2Source;
    })().catch(error => { pendingReader = null; throw error; });
    return pendingReader;
  }

  // Hydration is intentionally late: an index hit is not permission to show an answer.
  function readers(options, view, shards, fail) {
    const papers = new Map(), generated = new Map();
    const paper = file => {
      if (!papers.has(file)) papers.set(file, (async () => {
        const list = await view.fetchQuestionList('exams/' + file, options);
        const expected = shards.map(s => s.digests.get(file)).filter(Boolean);
        if (expected.length) {
          const actual = await digest(JSON.stringify(list));
          if (expected.some(hash => hash !== actual)) throw new Error('PAPER_CHANGED');
        }
        return list;
      })().catch(() => { fail(); return null; }));
      return papers.get(file);
    };
    const variant = async row => {
      if (!/^data\/generated-lite-consumer\/v1\/shards\/[A-Za-z0-9_/-]+\.json$/.test(row.shard) ||
          !/^[a-f0-9]{64}$/.test(row.consumerShardSha256) || row.technicalStatus !== 'READY' ||
          row.consumerSelectable !== true || row.userDisabled || row.sourceIssueHold || !isGenerated(row.uid)) return null;
      const cacheKey = row.shard + '#' + row.consumerShardSha256;
      if (!generated.has(cacheKey)) generated.set(cacheKey, (async () => {
        const url = new URL('../../archive/' + row.shard, options.baseUrl).href;
        const raw = await Net.request(options.fetchImpl, url, { read: 'text', timeoutMs: options.timeoutMs });
        const parsed = JSON.parse(raw);
        // The release builder compacts JSON to one line plus LF. Only that exact
        // shape may be restored to the original, digest-bound two-space document.
        if (await digest(raw) !== row.consumerShardSha256 &&
            (raw !== JSON.stringify(parsed) + '\n' ||
             await digest(JSON.stringify(parsed, null, 2) + '\n') !== row.consumerShardSha256)) {
          throw new Error('VARIANT_CHANGED');
        }
        return parsed;
      })());
      try {
        const [source, doc] = await Promise.all([generatedReader(options.baseUrl), generated.get(cacheKey)]);
        return await source.restoreGenerated(row, doc, []);
      } catch { fail(); return null; }
    };
    return { paper, variant };
  }

  function score(base, candidate, struggles, seed) {
    const target = base?.bucket ? Math.max(1, base.bucket - (struggles ? 1 : 0)) : 0;
    const gap = target && candidate.bucket ? Math.abs(candidate.bucket - target) : 9;
    const method = base?.method && candidate.method === base.method ? 0 : 1;
    return [candidate.hint ? 1 : 0, method, gap, Number(candidate.round) || 0, Type.hash32(seed + '|' + candidate.uid)];
  }
  function compare(a, b) {
    for (let i = 0; i < a.rank.length; i++) if (a.rank[i] !== b.rank[i]) return a.rank[i] - b.rank[i];
    return 0;
  }
  function matchType(base, row) {
    if (!base || !row.offer || base.uid === row.uid) return null;
    const samePt = Boolean(base.pt && base.pt === row.pt);
    const sameTpl = Boolean(base.tpl && base.tpl === row.tpl);
    const sameMethod = Boolean(base.method && base.method === row.method);
    if (sameTpl && !(base.pt && row.pt && !samePt)) {
      const hint = !base.tplFormal || !row.tplFormal;
      if (!hint || samePt || sameMethod || base.tplFormal || row.tplFormal) return { kind: 'tpl', hint };
    }
    if (samePt) {
      const hint = !base.ptFormal || !row.ptFormal;
      if (!hint || sameMethod || base.ptFormal || row.ptFormal) return { kind: 'pt', hint };
    }
    return null;
  }

  function typePool(ref, base, shard, guard) {
    const pool = [];
    if (base) {
      const rows = new Set([...(shard.byTpl.get(base.tpl) || []), ...(shard.byPt.get(base.pt) || [])]);
      for (const row of rows) {
        if (guard.blocked(row.uid, row.file, row.ordinal)) continue;
        const match = matchType(base, row);
        if (match) pool.push({ ...row, ...match, uid: Type.fullUid(row.uid) });
      }
    }
    for (const row of shard.generated) {
      if (guard.generatedBlocked(row) || !isUid(row.parentUid)) continue;
      const file = norm(row.sourceExamPath);
      const direct = file === ref.file && ref.ordinal === row.parentOrdinal &&
        key(row.parentUid) === (base?.uid || ref.uid);
      // Do not infer a generated item's type from its parent's type alone.
      const match = direct ? { kind: 'direct', hint: false, round: Number.MAX_SAFE_INTEGER } :
        matchType(base, { ...row, offer: true });
      if (match) pool.push({ ...row, ...match, file, ordinal: row.parentOrdinal, generated: true });
    }
    return pool;
  }

  // Check the actual marked source and the current source-bound index. A mixed exam
  // never authorizes reading its original paper: it uses the frozen question only.
  async function origin(ref, env) {
    const { exam, issued, mixed, read, shards, link, map } = env;
    if (env.guard.protectedFile(ref.file) || env.guard.held(ref.file, ref.ordinal)) return null;
    const snapshot = issued?.[ref.n - 1];
    if (issued && !snapshot) return null;
    const linked = link.roundsForSource(map, ref.file);
    const book = ref.file.startsWith('textbooks/');
    const info = Type.findBase(ref, shards);
    const at = pos(ref.file, ref.ordinal);
    if (!info && ref.uid && shards.some(s => s.byUid.has(ref.uid) || s.byPos.has(at))) return null;
    let uid = info?.row.uid || ref.uid;
    let originals;
    if (!mixed) {
      if (ref.file !== link.originalFileOf(exam.archive_file) || ref.n !== ref.ordinal) return null;
      originals = await read.paper(ref.file);
      const current = originals?.[ref.n - 1];
      if (!current || (exam.question_count && originals.length !== Number(exam.question_count))) return null;
      if (snapshot && (!content(snapshot) || content(snapshot) !== content(current))) return null;
      const own = key(byUid(current));
      if (own && uid && own !== uid) return null;
      if (own) uid = own;
    }
    if (book) {
      const first = linked[0]?.sourceQuestions || {};
      const matches = Object.keys(first).filter(id => Number(first[id].sourceQid) === ref.ordinal);
      if (matches.length === 1 && !uid) uid = key(matches[0]);
    }
    if (!uid && !mixed) uid = await digest(at.normalize('NFC'));
    if (mixed && !uid && !info) return null;
    return { uid, originals, book, info };
  }

  async function directPool(ref, source, env) {
    const { exam, map, link, supply, read, guard, shards, mixed, bookSources } = env;
    const { book, uid, originals } = source;
    if (guard.protectedFile(ref.file)) return [];
    const pool = [];
    const rows = [];
    if (book) {
      if (mixed && !bookSources.has(ref.n)) return [];
      for (const group of link.roundsForSource(map, ref.file)) {
        if (env.ctx.roundNo && group.round !== Number(env.ctx.roundNo)) continue;
        if (!mixed && (group.count !== originals.length || Object.keys(group.sourceQuestions).length !== group.count)) continue;
        const match = group.sourceQuestions[Type.fullUid(uid)];
        if (!match || (ref.ordinal && Number(match.sourceQid) !== ref.ordinal)) continue;
        rows.push({ ...match, count: group.files.find(f => f.file === match.file)?.count, round: group.round });
      }
    } else if (!mixed) {
      // The old full-paper menu numbers rows by the displayed map order.
      const selected = env.ctx.roundNo ? link.setsFor(map, exam)[Number(env.ctx.roundNo) - 1]?.file : '';
      for (const set of supply.registeredSets(exam, map, link)) {
        if (!env.ctx.roundNo || set.file === selected) rows.push({ ...set, round: supply.similarRound(set.file) });
      }
    }
    // Deduplicate fetched files across the whole batch. Small waves avoid flooding a
    // phone when new sets are registered. Never fetch a known protected paper.
    for (let i = 0; i < rows.length; i += 4) {
      await Promise.all(rows.slice(i, i + 4).map(async row => {
        const file = norm(row.file);
        if (guard.protectedFile(file)) return;
        const list = await read.paper(file);
        if (!list || list.length !== Number(row.count)) return;
        let question;
        if (book) {
          const matches = list.filter(q => key(supply.sourceUidOf(q)) === uid);
          if (matches.length !== 1 || list[Number(row.questionNo) - 1] !== matches[0]) return;
          question = matches[0];
        } else {
          const src = originals.slice();
          if (isUid(uid)) src[ref.n - 1] = { ...src[ref.n - 1], questionUid: Type.fullUid(uid) };
          question = supply.matchQuestion(src, list, ref.n);
        }
        if (!question) return;
        const ordinal = list.indexOf(question) + 1;
        const typed = shards.map(s => s.byPos.get(pos(file, ordinal))).find(Boolean);
        const own = key(byUid(question));
        if (typed && own && typed.uid !== own) return;
        const id = own || typed?.uid;
        const locator = pos(file, ordinal).normalize('NFC');
        if (guard.blocked(id, file, ordinal) || (id && id === uid)) return;
        // Some older JS banks carry no explicit UID. Match their real v1 source
        // position against UID-only protected rows before using the legacy card key.
        if (!id && guard.guardedUids.size && guard.guardedUids.has(await digest(locator))) return;
        const stable = id ? (isUid(id) ? Type.fullUid(id) : id) :
          Rec.similarKey(ref.n, file, { id: question.id ?? ordinal });
        pool.push({ ...typed, file, question, ordinal, uid: stable, round: row.round, kind: 'direct' });
      }));
    }
    return pool;
  }

  async function hydrate(row, n, env) {
    const { view, read } = env;
    const q = row.question || (row.generated ? await read.variant(row) : (await read.paper(row.file))?.[row.ordinal - 1]);
    if (!q || !Type.usable(q, { ...row, uid: key(row.uid) }, view)) return null;
    if (!content(q) && !q.image && !q.figure && !q.questionImage) return null;
    const direct = row.kind === 'direct';
    return {
      ...q, ...(isUid(row.uid) || row.generated ? { questionUid: row.uid } : {}),
      sourceArchiveFile: row.file, sourceOrdinal: row.ordinal,
      sourceLabel: n + (direct ? '번의 유사 문항' : row.hint ? '번과 비슷한 풀이 연습' : row.kind === 'tpl' ? '번과 같은 세부 유형' : '번과 같은 유형'),
      ssKey: row.uid, ssUid: row.uid, ssSrc: n, ssKind: row.kind,
      ssPt: row.ptFormal && !row.hint ? row.pt : '', ssTpl: row.tplFormal && !row.hint ? row.tpl : '', ssHintOnly: Boolean(row.hint)
    };
  }

  // Never infer completion from the count of old registrations. History is keyed by
  // the actual UID, not a round counter. A deliberate resume still rechecks all gates.
  async function pick(ref, env) {
    const { ctx, page, history, taken, seen, seenAliases, takenAliases, usedPositions, limit, questions, guard, shards } = env;
    const source = await origin(ref, env);
    if (!source) return;
    const base = source.info?.row;
    const candidates = await directPool(ref, source, env);
    for (const shard of ctx.directOnly ? [] : shards) {
      if (source.info && shard !== source.info.shard) continue;
      candidates.push(...typePool({ ...ref, uid: source.uid }, base, shard, guard));
    }
    const attempts = history.filter(e => String(e.assignment_id) === String(ctx.exam.assignment_id) &&
      Number(e.original_no) === ref.n && ['correct', 'wrong', 'unknown'].includes(e.outcome))
      .sort((a, b) => text(b.attempted_at).localeCompare(text(a.attempted_at))).slice(0, 2);
    const struggles = attempts.length === 2 && attempts.every(e => e.outcome !== 'correct');
    const seed = [ctx.studentId, ctx.exam.assignment_id, ref.n].join('|');
    const resume = key(ctx.resumeUid);
    const resumeAlias = seenAliases && reviewRecord().isReviewAlias(resume);
    const previous = ctx.mode === 'next' || resume ? [] : page.last.filter(p => p.n === ref.n).map(p => key(p.uid));
    const order = { direct: 0, tpl: 1, pt: 2 };
    const list = [];
    for (const row of candidates) {
      const uid = key(row.uid);
      if (resume && !resumeAlias && uid !== resume) continue;
      const prior = previous.indexOf(uid);
      if (previous.length && prior < 0) continue;
      if (seen.has(uid) && !resume && prior < 0) continue;
      row.rank = [prior, order[row.kind], ...score(base, row, struggles, seed)];
      list.push(row);
    }
    const max = Math.max(1, Number(ctx.perWrong) || Type.PER_WRONG);
    let count = 0;
    for (const row of list.sort(compare)) {
      if (count >= max || questions.length >= limit) break;
      const uid = key(row.uid);
      const position = row.generated ? uid : pos(row.file, row.ordinal);
      if (taken.has(uid) || usedPositions.has(position)) continue;
      // Compare only already authorized candidate rows; no extra catalogue
      // read or UID lookup is needed to bridge a previously guarded exercise.
      const alias = seenAliases ? await reviewRecord().reviewAlias(row.uid) : '';
      if ((seenAliases?.size && row.uid.startsWith('s:')) || (resumeAlias && alias !== resume) ||
          (alias && !resume && (seenAliases.has(alias) || takenAliases.has(alias)))) continue;
      const question = await hydrate(row, ref.n, env);
      if (!question) continue;
      questions.push({ ...question, no: questions.length + 1 });
      taken.add(uid);
      if (alias) takenAliases.add(alias);
      usedPositions.add(position);
      count++;
    }
  }

  async function loadRound(ctx) {
    const result = { questions: [], exhausted: false, failed: false, withLinked: false };
    try {
      const { exam } = ctx;
      const supply = ctx.supply || root.StudentSelfStudySimilar || require('./self-study-similar.js');
      const link = ctx.link || root.StudentSimilarLink || require('./similar-link.js');
      const view = ctx.view || root.StudentSelfStudyView || require('./self-study-view.js');
      const baseUrl = ctx.baseUrl || root.location.href;
      const fetchImpl = ctx.fetchImpl || root.APArchiveData?.fetch || root.fetch?.bind(root);
      const options = { fetchImpl, baseUrl, timeoutMs: ctx.timeoutMs };
      const mixed = text(exam.archive_file).startsWith('MIXED:');
      const issued = supply.frozenQuestions(exam);
      if (![true, 1, '1'].includes(exam.is_submitted) ||
          exam.is_cancelled || exam.is_excluded || exam.is_replaced ||
          ctx.review_protected_complete === false || ctx.protectedComplete === false || !Array.isArray(ctx.exams) ||
          ((mixed || text(exam.mixed_payload_json)) && !issued)) throw new Error('EXAM_UNAVAILABLE');
      const refs = Type.wrongRefs(exam, ctx.wrongNumbers || exam.wrong_ids || []);
      const supplied = ctx.map || ctx.similarLinksMap;
      const [map, index] = await Promise.all([
        supplied && !link.loadFailure?.(supplied) ? supplied : link.load(fetchImpl, baseUrl),
        ctx.index || Type.loadIndex(fetchImpl, baseUrl)
      ]);
      const failure = link.loadFailure?.(map);
      // The source-hold list lives on the small index even for untyped direct
      // candidates. An unavailable index is a retry, never a permission bypass.
      if (!index) return { ...result, failed: true };
      const guard = protection(ctx, refs, map, link, index);
      let failed = failure === 'map' || (failure === 'textbooks' && refs.some(ref => ref.file.startsWith('textbooks/')));
      let shards = [];
      try { shards = [...(await Type.loadShards({ ...ctx, ...options, index }, refs)).values()]; }
      catch { failed = true; }
      const bookSources = new Set(supply.mixedSources(exam, map, link, ctx.wrongNumbers).map(row => row.no));
      const read = readers(options, view, shards, () => { failed = true; });
      const page = pageState(ctx);
      const history = (ctx.history || []).filter(e => e && (!e.student_id || String(e.student_id) === String(ctx.studentId)));
      const seen = new Set([...page.seen, ...history.map(e => e.question_uid)].map(key));
      const taken = new Set(Array.from(ctx.extraShown || [], key));
      // Respect the old selector exactly when there is no guarded history.
      const bridge = history.some(e => /^review:[a-f0-9]{64}$/.test(e.review_alias || '')) ||
        /^review:[a-f0-9]{64}$/.test(ctx.resumeUid || '') || [...taken].some(value => /^review:[a-f0-9]{64}$/.test(value));
      const seenAliases = bridge ? new Set(history.map(reviewRecord().eventAlias).filter(Boolean)) : null;
      const takenAliases = bridge ? new Set([...taken].filter(reviewRecord().isReviewAlias)) : null;
      const limit = Math.max(1, Number(ctx.limit) || Infinity);
      const questions = [];
      const env = { ctx, exam, issued, map, link, supply, mixed, bookSources, shards, guard, read, view,
        page, history, seen, seenAliases, taken, takenAliases, usedPositions: new Set(), limit, questions };
      for (const ref of refs) {
        if (questions.length >= limit) break;
        const before = questions.length;
        await pick(ref, env);
        // A saved pick can have become ineligible since the last session. In that
        // case search the remaining fresh candidates, never replay a blocked UID.
        if (!failed && questions.length === before && (ctx.resumeUid || (ctx.mode !== 'next' && page.last.length))) {
          await pick(ref, { ...env, ctx: { ...ctx, resumeUid: '', mode: 'next' } });
        }
      }
      if (!questions.length) return { ...result, failed, exhausted: !failed };
      const refresher = ctx.refresher === undefined ? root.ArchiveStudentSvgRefresh : ctx.refresher;
      if (refresher?.refresh) {
        try {
          const refreshed = await refresher.refresh(questions, { sourceKind: 'assignment', assignmentId: String(exam.assignment_id), sourceId: '', meta: {} },
            { baseUrl: new URL('../../archive/', baseUrl).href });
          if (Array.isArray(refreshed) && refreshed.length === questions.length) {
            refreshed.forEach((q, i) => { if (q?.ssUid === questions[i].ssUid) questions[i] = q; });
          }
        } catch { /* keep original verified figures */ }
      }
      if (!ctx.resumeUid) page.save?.(questions);
      return { ...result, questions, withLinked: questions.some(q => q.ssKind === 'direct') };
    } catch { return { ...result, failed: true }; }
  }

  return { loadRound };
});
