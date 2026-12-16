/* Student portal: "유사 문항 풀어보기" supply (step 2 of the self-study screens).
   For every wrong question of a past exam it offers the SAME-NUMBER question of the exam's similar papers, and
   shows the result through StudentSelfStudyView.show() - this file only decides WHICH questions.

   Rules (decided by the academy director):
   - Source: the past exam's or textbook source's similar paper(s) from the small build-time map (similar-link.js). Only the selected exam
     JS files are downloaded, never a catalog.
   - A similar paper is used only when its question count equals the past exam's; otherwise it is not used at all.
   - Number N of the past exam <-> number N of the similar paper. A similar question that names its source
     (sourceQuestionNo = the past exam's number, sourceQid = the past exam's question id) is matched by that name instead,
     so a past exam whose ids skip a number (…20, 22, 23) still pairs correctly.
   - A similar question without an answer is never offered. Nothing is invented: a wrong question without a match
     simply has no similar card. The legacy card page shows two; self-study-recommend.js can continue through all registered rounds.
   - A frozen MIXED paper is only eligible for question-level textbook matches whose frozen source file and UID
     are both present and whose generated question names that exact source UID. No full MIXED paper is exposed. */
(function (root, factory) {
  const api = factory(root);
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.StudentSelfStudySimilar = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function (root) {
  'use strict';

  const Rec = root.StudentSelfStudyRecord || (typeof require === 'function' ? require('./self-study-record.js') : null);
  const MAX_PER_QUESTION = 3;
  const PAST_MAX_PER_QUESTION = 2;
  const digitsOf = value => {
    const match = /\d+/.exec(String(value ?? ''));
    return match ? Number(match[0]) : NaN;
  };
  const hasAnswer = question => question?.answer !== undefined && question?.answer !== null && String(question.answer).trim() !== '';
  const sameText = (a, b) => String(a ?? '').replace(/\s+/g, ' ').trim() === String(b ?? '').replace(/\s+/g, ' ').trim();
  const questionText = question => question?.content ?? question?.question ?? question?.questionText ?? question?.prompt ?? null;

  const uidText = value => String(value ?? '').trim();
  const sourceUidOf = question => uidText(question?.sourceQuestionUid || question?._sourceQuestionUid || question?.source_question_uid);
  const questionUidOf = question => uidText(question?.questionUid || question?._sourceQuestionUid || question?._questionUid || question?.source_question_uid);

  /** What a similar question says about its source. UID is authoritative; number marks are legacy support. */
  function sourceMark(question) {
    const uid = sourceUidOf(question);
    if (uid) return { kind: 'uid', value: uid };
    if (question?.sourceQid !== undefined && question.sourceQid !== null) {
      const raw = String(question.sourceQid).trim();
      return { kind: 'qid', raw, n: digitsOf(raw) };
    }
    if (question?.sourceQuestionNo !== undefined && question.sourceQuestionNo !== null) return { kind: 'no', raw: String(question.sourceQuestionNo).trim(), n: digitsOf(question.sourceQuestionNo) };
    return null;
  }

  /** The similar question for past-exam number n (1-based position), or null. Counts must already be equal. */
  function matchQuestion(originalQuestions, similarQuestions, n) {
    const original = originalQuestions[n - 1];
    if (!original) return null;
    const originalId = digitsOf(original.id);
    const originalUid = questionUidOf(original);
    const uidMatches = similarQuestions.filter(question => {
      const uid = sourceUidOf(question);
      return uid && originalUid && uid === originalUid;
    });
    if (uidMatches.length === 1) return uidMatches[0];
    if (uidMatches.length > 1) return null;
    // Legacy paper sets use *either* numeric source IDs or ordinal numbers,
    // sometimes for two rounds of the same exam. Resolve the convention from
    // the complete bijection, not by guessing when an original ID is skipped.
    const numeric = similarQuestions.map(sourceMark);
    const printed = q => String(q?.sourceQuestionNo ?? q?.id ?? '').trim();
    const allNos = numeric.every(mark => mark?.kind === 'no');
    if (allNos) {
      // "서술형 1" is a label, not another alias for the multiple-choice 1.
      const labels = new Set(numeric.map(mark => mark.raw));
      if (labels.size !== originalQuestions.length) return null;
      const actual = originalQuestions.map(printed);
      if (new Set(actual).size === actual.length && actual.every(label => labels.has(label))) {
        return similarQuestions[numeric.findIndex(mark => mark.raw === printed(original))] || null;
      }
    }
    if (numeric.length && numeric.every(mark => mark?.kind === (allNos ? 'no' : 'qid') && /^\d+$/.test(mark.raw))) {
      const ids = originalQuestions.map(q => digitsOf(q.id));
      const values = new Set(numeric.map(mark => mark.n));
      if (values.size !== originalQuestions.length) return null;
      const byPosition = ids.every((_, i) => values.has(i + 1));
      const byId = new Set(ids).size === ids.length && ids.every(id => values.has(id));
      if ((!byPosition && !byId) || (byPosition && byId && originalId !== n)) return null;
      const sought = byPosition ? n : originalId;
      return similarQuestions[numeric.findIndex(mark => mark.n === sought)] || null;
    }
    const named = similarQuestions.filter(question => {
      const mark = sourceMark(question);
      if (!mark || mark.kind === 'uid') return false;
      if (mark.kind === 'no') return mark.raw === printed(original);
      if (/^\d+$/.test(mark.raw || '')) return mark.n === n && (Number.isNaN(originalId) || originalId === n);
      return mark.n === (Number.isNaN(originalId) ? n : originalId); // legacy q05-style source ids
    });
    if (named.length) return named.length === 1 ? named[0] : null;
    const positional = similarQuestions[n - 1];
    return positional && !sourceMark(positional) ? positional : null;
  }

  function textbookSource(question, link) {
    const rawFile = question?._sourceFile || question?.sourceTextbookFile || question?.sourceArchiveFile || question?._sourceArchiveFile || '';
    const file = link?.originalFileOf ? link.originalFileOf(rawFile) : String(rawFile).trim().replace(/^\.?\/?(?:archive\/)?(?:exams\/)?/, '');
    const uid = questionUidOf(question);
    if (!file.startsWith('textbooks/') || !file.endsWith('.js') || !/^qid_v1_[a-f0-9]{64}$/i.test(uid)) return null;
    return { file, uid, sourceNo: question?._sourceQuestionNo ?? question?.sourceQuestionNo ?? question?.sourceOrdinal ?? question?.id ?? null };
  }

  function frozenQuestions(exam) {
    let frozen;
    try { frozen = JSON.parse(String(exam?.mixed_payload_json || 'null')); } catch (_) { return null; }
    const questions = Array.isArray(frozen?.questions) ? frozen.questions : null;
    const expected = Number(exam?.question_count) || 0;
    return questions && questions.length && (!expected || questions.length === expected) ? questions : null;
  }

  function mixedSources(exam, map, link, wrongIds) {
    if (!String(exam?.archive_file || '').startsWith('MIXED:')) return [];
    const questions = frozenQuestions(exam);
    if (!questions) return [];
    const supplied = Array.isArray(wrongIds) ? wrongIds : exam?.wrong_ids || [];
    const selected = supplied.length ? supplied.map(Number) : questions.map((_, index) => index + 1);
    const wanted = Array.from(new Set(selected
      .filter(n => Number.isInteger(n) && n > 0 && n <= questions.length))).sort((a, b) => a - b);
    const rows = wanted.map(no => ({ no, question: questions[no - 1], source: textbookSource(questions[no - 1], link) }))
      .filter(row => row.source && link?.setsForSource?.(map, row.source.file)?.length);
    // A frozen MIXED paper may repeat the same textbook source UID. It is not safe to
    // present that source twice as if it were two distinct source questions.
    const sourceUids = rows.map(row => row.source.uid);
    return new Set(sourceUids).size === sourceUids.length ? rows : [];
  }

  /** Cheap check on the card (no download): the map lists a similar paper with the exam's question count. */
  function canOffer(exam, map, link) {
    const count = Number(exam?.question_count) || 0;
    if (!map || !link?.setsFor) return false;
    if (String(exam?.archive_file || '').startsWith('MIXED:')) return false;
    if (!count) return false;
    const key = link.originalFileOf?.(exam?.archive_file) || '';
    if (key.startsWith('textbooks/')) return (link.roundsForSource?.(map, key) || []).some(group =>
      Number(group.count) === count && Object.keys(group.sourceQuestions || {}).length === count);
    return link.setsFor(map, exam).some(set => Number(set.count) === count);
  }

  function canOfferMixed(exam, map, link, wrongIds) {
    return mixedSources(exam, map, link, wrongIds).length > 0;
  }

  /** Every registered full paper, in source order. The page size is not an eligibility rule. */
  function registeredSets(exam, map, link) {
    const count = Number(exam?.question_count) || 0;
    return (link?.setsFor?.(map, exam) || [])
      .filter(set => Number(set.count) === count)
      .sort((a, b) => similarRound(a.file) - similarRound(b.file) || String(a.file).localeCompare(String(b.file), 'ko', { numeric: true }));
  }

  function usableSets(exam, map, link) {
    return registeredSets(exam, map, link).slice(0, PAST_MAX_PER_QUESTION);
  }

  function similarRound(file) {
    const name = String(file || '').split('/').pop() || '';
    const match = /_유사(\d*)\.js$/u.exec(name);
    if (!match) return Number.MAX_SAFE_INTEGER;
    return match[1] ? Number(match[1]) : 1;
  }

  /**
   * Card-screen input for "유사 문항".
   * originalQuestions: the past exam's own file; issuedQuestions: what the student actually got (frozen snapshot) or null;
   * similarSets: [{ file, questions }] already downloaded. Numbered 1..K in the order shown; sourceLabel names the origin.
   */
  function buildSimilarSet({ title = '', sourceName = '원본', isTextbook = false, originalQuestions = [], issuedQuestions = null, wrongIds = [], similarSets = [], emptyText = '' } = {}) {
    const maximum = isTextbook ? MAX_PER_QUESTION : PAST_MAX_PER_QUESTION;
    const sets = similarSets.filter(set => Array.isArray(set?.questions) && set.questions.length === originalQuestions.length).slice(0, maximum);
    if (Array.isArray(issuedQuestions) && issuedQuestions.length !== originalQuestions.length) {
      return { title: String(title || ''), questions: [], emptyText: emptyText || '배부한 문항과 원본의 문항 수가 달라 유사 문항을 열지 않았어요.' };
    }
    const numbers = Array.from(new Set((Array.isArray(wrongIds) ? wrongIds : []).map(value => parseInt(value, 10)).filter(value => value > 0))).sort((a, b) => a - b);
    const questions = [];
    for (const n of numbers) {
      const original = originalQuestions[n - 1];
      // The snapshot the student was graded on must be the same question as the file's, or the pairing is not trusted.
      const issued = Array.isArray(issuedQuestions) ? issuedQuestions[n - 1] : null;
      const issuedText = questionText(issued);
      const originalText = questionText(original);
      if (!original || (Array.isArray(issuedQuestions) && (!issued || !issuedText || !originalText || !sameText(issuedText, originalText)))) continue;
      const originalUid = questionUidOf(original);
      const issuedUid = questionUidOf(issued);
      if (isTextbook && originalUid && issuedUid && originalUid !== issuedUid) continue;
      const found = sets.map(set => ({
        question: isTextbook && originalUid
          ? (() => { const exact = set.questions.filter(question => sourceUidOf(question) === originalUid); return exact.length === 1 ? exact[0] : null; })()
          : isTextbook ? null : matchQuestion(originalQuestions, set.questions, n),
        file: set.file
      })).filter(row => row.question && hasAnswer(row.question));
      found.slice(0, MAX_PER_QUESTION).forEach((row, index, list) => questions.push({
        ...row.question,
        no: questions.length + 1,
        sourceLabel: `${sourceName} ${n}번의 유사${list.length > 1 ? ` ${index + 1}` : ''}`,
        // Record key: the question's UID when it has one, else "s:<source number>:<similar file>:<question id>".
        ssKey: Rec.similarKey(n, row.file, row.question),
        ssUid: Rec.uidOf(row.question),
        ssSrc: n
      }));
    }
    const keys = Rec.uniqueKeys(questions.map(question => question.ssKey));
    questions.forEach((question, index) => { question.ssKey = keys[index]; });
    return { title: String(title || ''), questions, emptyText: emptyText || '이 시험의 유사 문항을 찾지 못했어요.' };
  }

  /** Downloads a plain source file and its (at most 3) similar papers; mismatched counts are dropped. */
  async function loadSimilarSets(exam, map, { view, link, fetchImpl, baseUrl, roundNo } = {}) {
    const study = view || root.StudentSelfStudyView;
    const sourceLink = link || root.StudentSimilarLink;
    const sourceKey = sourceLink?.originalFileOf?.(exam?.archive_file) || '';
    if (sourceKey.startsWith('textbooks/')) return loadTextbookSimilarSets(exam, map, { view: study, link: sourceLink, fetchImpl, baseUrl, roundNo });
    const sets = usableSets(exam, map, sourceLink);
    if (!sets.length) return { originalQuestions: [], issuedQuestions: null, similarSets: [] };
    const options = { fetchImpl, baseUrl };
    const originalQuestions = await study.loadExamFile(exam, options);
    let issuedQuestions = null;
    try {
      const frozen = JSON.parse(String(exam?.mixed_payload_json || 'null'));
      if (Array.isArray(frozen?.questions) && frozen.questions.length) issuedQuestions = frozen.questions;
    } catch (error) { issuedQuestions = null; }
    let transientError = null;
    const loaded = await Promise.all(sets.map(set => study.fetchQuestionList(`exams/${set.file}`, options)
      .then(questions => ({ file: set.file, questions }), error => { if (error?.transient === true) transientError = error; return null; })));
    // Every similar paper failed because of the connection (not because a file is missing): a broken download must not read as "no similar questions".
    if (transientError && !loaded.some(Boolean)) throw transientError;
    return { originalQuestions, issuedQuestions, similarSets: loaded.filter(set => set && set.questions.length === originalQuestions.length), isTextbook: false };
  }

  async function loadTextbookSimilarSets(exam, map, { view, link, fetchImpl, baseUrl, roundNo } = {}) {
    const study = view || root.StudentSelfStudyView;
    const availableRounds = link.roundsForSource?.(map, exam?.archive_file) || [];
    const rounds = Number.isInteger(Number(roundNo))
      ? availableRounds.filter(group => Number(group.round) === Number(roundNo))
      : availableRounds.slice(0, MAX_PER_QUESTION);
    const usable = rounds.filter(group => Number(group.count) === Number(exam?.question_count) &&
      Object.keys(group.sourceQuestions || {}).length === Number(exam?.question_count));
    if (!usable.length) return { originalQuestions: [], issuedQuestions: null, similarSets: [] };
    let originalQuestions = await study.loadExamFile(exam, { fetchImpl, baseUrl });
    if (originalQuestions.length !== Number(exam?.question_count)) return { originalQuestions, issuedQuestions: null, similarSets: [] };
    const verifiedUidByOrdinal = new Map();
    for (const [uid, ref] of Object.entries(usable[0].sourceQuestions || {})) {
      const ordinal = Number(ref.sourceQid);
      if (Number.isInteger(ordinal) && ordinal > 0 && ordinal <= originalQuestions.length) verifiedUidByOrdinal.set(ordinal, uid);
    }
    originalQuestions = originalQuestions.map((question, index) => {
      const verifiedUid = verifiedUidByOrdinal.get(index + 1);
      if (!verifiedUid || (questionUidOf(question) && questionUidOf(question) !== verifiedUid)) return null;
      return { ...question, questionUid: verifiedUid };
    });
    if (originalQuestions.some(question => !question)) return { originalQuestions: [], issuedQuestions: null, similarSets: [] };
    const filenames = [...new Set(usable.flatMap(group => Object.values(group.sourceQuestions || {}).map(row => row.file).filter(Boolean)))];
    let transientError = null;
    const loaded = await Promise.all(filenames.map(file => study.fetchQuestionList(`exams/${file}`, { fetchImpl, baseUrl })
      .then(questions => ({ file, questions }), error => { if (error?.transient === true) transientError = error; return null; })));
    if (transientError && !loaded.some(Boolean)) throw transientError;
    const byFile = new Map(loaded.filter(Boolean).map(row => [row.file, row.questions]));
    const similarSets = [];
    for (const group of usable) {
      const merged = Array(group.count).fill(null);
      let valid = true;
      for (const [uid, ref] of Object.entries(group.sourceQuestions || {})) {
        const ordinal = Number(ref.sourceQid);
        const questionNo = Number(ref.questionNo);
        const rows = byFile.get(ref.file);
        if (!Number.isInteger(ordinal) || ordinal < 1 || ordinal > merged.length || !Number.isInteger(questionNo) || !rows?.[questionNo - 1]) { valid = false; break; }
        const q = rows[questionNo - 1];
        if (sourceUidOf(q) !== uid) { valid = false; break; }
        merged[ordinal - 1] = q;
      }
      if (valid && merged.every(Boolean)) similarSets.push({ file: group.files[0]?.file || '', questions: merged, round: group.round });
    }
    let issuedQuestions = null;
    try {
      const frozen = JSON.parse(String(exam?.mixed_payload_json || 'null'));
      if (Array.isArray(frozen?.questions) && frozen.questions.length) issuedQuestions = frozen.questions;
    } catch (_) { issuedQuestions = null; }
    return { originalQuestions, issuedQuestions, similarSets, isTextbook: true };
  }

  /**
   * MIXED papers keep only frozen, wrong textbook-source rows. The complete MIXED source is never fetched or shown;
   * only the mapped similar files for those source UIDs are downloaded.
   */
  async function loadMixedSimilarSets(exam, map, wrongIds, { view, link, fetchImpl, baseUrl, roundNo } = {}) {
    const study = view || root.StudentSelfStudyView;
    const sourceLink = link || root.StudentSimilarLink;
    const sources = mixedSources(exam, map, sourceLink, wrongIds);
    if (!sources.length) return { issuedQuestions: frozenQuestions(exam) || [], similarSets: [] };
    const files = new Map();
    for (const row of sources) {
      const availableRounds = sourceLink.roundsForSource?.(map, row.source.file) || [];
      const rounds = Number.isInteger(Number(roundNo))
        ? availableRounds.filter(group => Number(group.round) === Number(roundNo))
        : availableRounds.slice(0, MAX_PER_QUESTION);
      for (const group of rounds) {
        const sourceQuestion = group.sourceQuestions?.[row.source.uid];
        if (sourceQuestion?.file && !files.has(sourceQuestion.file)) {
          const fileMeta = (group.files || []).find(file => file.file === sourceQuestion.file) || {};
          files.set(sourceQuestion.file, { ...fileMeta, file: sourceQuestion.file, round: group.round });
        }
      }
    }
    const options = { fetchImpl, baseUrl };
    let transientError = null;
    const loaded = await Promise.all([...files.keys()].map(file => study.fetchQuestionList(`exams/${file}`, options)
      .then(questions => ({ file, questions }), error => { if (error?.transient === true) transientError = error; return null; })));
    if (transientError && !loaded.some(Boolean)) throw transientError;
    const byFile = new Map(loaded.filter(Boolean).map(set => [set.file, set.questions]));
    const similarSets = [];
    for (const row of sources) {
      const availableRounds = sourceLink.roundsForSource?.(map, row.source.file) || [];
      const rounds = Number.isInteger(Number(roundNo))
        ? availableRounds.filter(group => Number(group.round) === Number(roundNo))
        : availableRounds.slice(0, MAX_PER_QUESTION);
      for (const group of rounds) {
        const sourceQuestion = group.sourceQuestions?.[row.source.uid];
        if (!sourceQuestion) continue;
        const file = sourceQuestion.file;
        const questions = byFile.get(file);
        if (questions) similarSets.push({ sourceFile: row.source.file, sourceUid: row.source.uid, sourceNo: row.source.sourceNo,
          sourceQid: sourceQuestion.sourceQid, questionNo: sourceQuestion.questionNo, round: group.round, file, questions });
      }
    }
    return { issuedQuestions: frozenQuestions(exam) || [], similarSets };
  }

  function buildMixedSimilarSet({ title = '', issuedQuestions = [], wrongIds = [], similarSets = [], requiredSourceUids = null, emptyText = '' } = {}) {
    const questions = [];
    const supplied = Array.isArray(wrongIds) ? wrongIds : [];
    const numbers = Array.from(new Set((supplied.length ? supplied : issuedQuestions.map((_, index) => index + 1))
      .map(value => parseInt(value, 10)).filter(n => Number.isInteger(n) && n > 0 && n <= issuedQuestions.length)))
      .sort((a, b) => a - b);
    const seenSourceUids = new Set();
    for (const no of numbers) {
      const issued = issuedQuestions[no - 1];
      if (!issued) continue;
      const sourceFile = String(issued._sourceFile || issued.sourceTextbookFile || issued.sourceArchiveFile || issued._sourceArchiveFile || '')
        .trim().replace(/^\.?\/?(?:archive\/)?(?:exams\/)?/, '');
      const sourceUid = questionUidOf(issued);
      if (!sourceFile.startsWith('textbooks/') || !/^qid_v1_[a-f0-9]{64}$/i.test(sourceUid)) continue;
      if (seenSourceUids.has(sourceUid)) continue;
      seenSourceUids.add(sourceUid);
      const matches = similarSets.filter(set => set.sourceFile === sourceFile && set.sourceUid === sourceUid)
        .sort((a, b) => (a.round || similarRound(a.file)) - (b.round || similarRound(b.file)) || String(a.file).localeCompare(String(b.file), 'ko', { numeric: true }))
        .slice(0, MAX_PER_QUESTION);
      const candidates = matches.map(set => {
        const exact = set.questions.filter(question => sourceUidOf(question) === sourceUid);
        return exact.length === 1 && hasAnswer(exact[0]) ? { file: set.file, question: exact[0] } : null;
      }).filter(Boolean);
      candidates.forEach((row, index) => {
        const question = row.question;
        const sourceNo = issued._sourceQuestionNo ?? issued.sourceQuestionNo ?? issued.sourceOrdinal ?? issued.sourceQid ?? no;
        const round = matches.find(set => set.file === row.file)?.round || similarRound(row.file);
        const clone = { ...question, no: questions.length + 1,
          sourceLabel: `교과서 ${sourceNo}번의 유사 ${Number.isFinite(round) ? round : index + 1}`,
          ssKey: Rec.similarKey(no, row.file, question), ssUid: Rec.uidOf(question), ssSrc: no };
        // Keep the frozen provenance attached for review/debug views; it is not used to broaden the match.
        clone.sourceTextbookFile = sourceFile;
        clone.sourceQuestionUid = sourceUid;
        questions.push(clone);
      });
    }
    const keys = Rec.uniqueKeys(questions.map(question => question.ssKey));
    questions.forEach((question, index) => { question.ssKey = keys[index]; });
    if (Array.isArray(requiredSourceUids)) {
      const required = requiredSourceUids.map(uidText);
      const actual = questions.map(sourceUidOf);
      if (new Set(required).size !== required.length || actual.length !== required.length ||
          new Set(actual).size !== actual.length || required.some(uid => !actual.includes(uid))) {
        return { title: String(title || ''), questions: [], emptyText: emptyText || '선택한 원문 유사 회차를 모두 불러오지 못했어요. 일부 문항만으로 시험을 만들지 않았습니다.' };
      }
    }
    return { title: String(title || ''), questions, emptyText: emptyText || '이 MIXED 시험의 틀린 교과서 원문에 연결된 유사 문항을 찾지 못했어요.' };
  }

  return { digitsOf, sourceUidOf, sourceMark, matchQuestion, textbookSource, frozenQuestions, mixedSources,
    canOffer, canOfferMixed, registeredSets, usableSets, similarRound, buildSimilarSet, loadSimilarSets,
    loadTextbookSimilarSets, loadMixedSimilarSets, buildMixedSimilarSet, MAX_PER_QUESTION };
});
