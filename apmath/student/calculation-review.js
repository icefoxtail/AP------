/* Calculation practice: keep each selected round stable while the existing recorder stores answers. */
(function (root, factory) {
  const api = factory(root);
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.StudentCalculationReview = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function (root) {
  'use strict';
  function payload(exam) {
    try { const p = JSON.parse(exam?.mixed_payload_json || 'null'); return p?.meta?.sourceKind === 'calculation-practice-v1' && Array.isArray(p.questions) ? p : null; }
    catch (_) { return null; }
  }
  const key = (student, assignment) => `APMATH_CALC_ROUNDS_${encodeURIComponent(student)}_${encodeURIComponent(assignment)}`;
  function grading(count, marks) {
    if (!Number.isInteger(count) || count < 1) throw Error('CALC_COUNT_INVALID');
    const wrong = [], missing = [];
    for (let n = 1; n <= count; n++) {
      if (marks?.[n] === 'x') wrong.push(n);
      else if (marks?.[n] !== 'o') missing.push(n);
    }
    return { wrong, missing, correct: count - wrong.length - missing.length };
  }
  async function retiredQuestions(skill, baseUrl) {
    if (!skill.history) return [];
    const { file, sha256 } = skill.history;
    if (file !== `history/${skill.id}.json` || !/^[a-f0-9]{64}$/.test(sha256)) throw Error('CALC_BANK_INVALID');
    const url = new URL(`../../archive/calculation/data/${file}`, baseUrl);
    const response = await root.fetch(url.href, { cache: 'no-cache' });
    if (!response.ok) throw Error('CALC_BANK_UNAVAILABLE');
    const bytes = await response.arrayBuffer();
    const digest = await root.crypto.subtle.digest('SHA-256', bytes);
    const hex = Array.from(new Uint8Array(digest), byte => byte.toString(16).padStart(2, '0')).join('');
    if (hex !== sha256) throw Error('CALC_BANK_INVALID');
    const data = JSON.parse(new TextDecoder().decode(bytes));
    if (data?.schemaVersion !== 'calculation-source-v1' || data.skillId !== skill.id ||
        !Array.isArray(data.questions) || data.questions.some(q => q?.skillId !== skill.id || q.grade !== skill.grade ||
          !/^qid_v1_[a-f0-9]{64}$/.test(q.questionUid))) throw Error('CALC_BANK_INVALID');
    return data.questions;
  }
  async function prepare({ exam, exams = [], studentId, wrongIds, storage, remote, next, currentItems, random = Math.random, baseUrl = root.location?.href }) {
    const frozen = payload(exam);
    if (!frozen || !studentId || !storage) throw Error('CALC_SNAPSHOT_UNAVAILABLE');
    if (!Array.isArray(wrongIds)) throw Error('CALC_SNAPSHOT_INVALID');
    wrongIds = [...new Set(wrongIds.map(Number))].sort((a, b) => a - b);
    if (!wrongIds.length || wrongIds.some(n => !Number.isInteger(n) || n < 1 || n > frozen.questions.length)) throw Error('CALC_SNAPSHOT_INVALID');
    const originals = wrongIds.map(n => frozen.questions[n - 1]).filter(Boolean);
    if (originals.length !== wrongIds.length || originals.some(q => !q.questionUid || !q.skillId || !q.family)) throw Error('CALC_SNAPSHOT_INVALID');
    const workedExamples = Array.isArray(frozen.meta.workedExamples) ? frozen.meta.workedExamples : [];
    const ids = [...new Set(originals.map(q => q.skillId))];
    if (ids.some(id => !/^[a-z0-9-]+$/.test(id))) throw Error('CALC_SKILL_INVALID');
    const skills = await Promise.all(ids.map(async id => {
      const url = new URL(`../../archive/calculation/data/${encodeURIComponent(id)}.json`, baseUrl);
      const response = await root.fetch(url.href, { cache: 'no-cache' });
      if (!response.ok) throw Error('CALC_BANK_UNAVAILABLE');
      const data = await response.json();
      if (data?.skill?.id !== id || !Array.isArray(data.skill.questions) ||
          (data.skill.retired === true && data.skill.questions.length)) throw Error('CALC_BANK_INVALID');
      return data.skill;
    }));
    const skillById = new Map(skills.map(skill => [skill.id, skill]));
    const all = new Map(skills.flatMap(s => s.questions.map(q => [q.questionUid, q])));
    const active = new Set(all.keys());
    const results = new Map();
    const graded = row => ['c', 'w', 'u'].includes(results.get(row.uid)?.r);
    const visible = row => active.has(row.uid) || graded(row);
    const storageKey = key(studentId, exam.assignment_id);
    let state;
    try { state = JSON.parse(storage.getItem(storageKey) || 'null'); } catch (_) { throw Error('CALC_HISTORY_INVALID'); }
    {
      // Restore the server's active set rather than selecting new questions on another device.
      if (!remote?.enabled()) throw Error('CALC_HISTORY_UNAVAILABLE');
      const saved = await remote.get(exam.assignment_id, 'similar');
      if (!saved?.ok) throw Error('CALC_HISTORY_UNAVAILABLE');
      const items = saved.items || [];
      for (const item of items) results.set(item.k, item);
      if (items.some(item => !item.u || item.k !== item.u || !wrongIds.includes(item.src))) throw Error('CALC_HISTORY_INCOMPLETE');
      const needHistory = new Set(originals.filter(q => !all.has(q.questionUid)).map(q => q.skillId));
      for (const item of items) {
        if (!all.has(item.u)) needHistory.add(frozen.questions[item.src - 1].skillId);
      }
      await Promise.all(skills.filter(skill => needHistory.has(skill.id)).map(async skill => {
        skill.retiredQuestions = await retiredQuestions(skill, baseUrl);
        for (const q of skill.retiredQuestions) {
          if (all.has(q.questionUid)) throw Error('CALC_BANK_INVALID');
          all.set(q.questionUid, q);
        }
      }));
      if (items.some(item => {
        const source = frozen.questions[item.src - 1], variant = all.get(item.u);
        return !variant || variant.skillId !== source.skillId || variant.grade !== source.grade;
      })) throw Error('CALC_HISTORY_INCOMPLETE');
      const rounds = [];
      for (const item of items) {
        let round = rounds[rounds.length - 1];
        if (!round || item.src <= round[round.length - 1].src) { round = []; rounds.push(round); }
        round.push({ uid: item.u, src: item.src });
      }
      // A partial round may omit exhausted sources, but cannot invent or repeat one.
      let previousSources = new Set(wrongIds);
      for (const round of rounds) {
        const sources = new Set(round.map(row => row.src));
        if (sources.size !== round.length || round.some(row => !previousSources.has(row.src)))
          throw Error('CALC_HISTORY_INCOMPLETE');
        previousSources = sources;
      }
      if (state && (state.v !== 1 || !Array.isArray(state.rounds) || state.rounds.length > rounds.length || state.rounds.some((round, i) => JSON.stringify(round) !== JSON.stringify(rounds[i])))) throw Error('CALC_HISTORY_INCOMPLETE');
      state = { v: 1, rounds };
    }
    if (state.v !== 1 || !Array.isArray(state.rounds) || state.rounds.some(r => !Array.isArray(r))) throw Error('CALC_HISTORY_INVALID');
    for (const item of currentItems || []) results.set(item.k, item);
    const prior = state.rounds[state.rounds.length - 1] || [];
    const replaceUnfinished = prior.length > 0 && !prior.some(visible);
    if (next || !prior.length || replaceUnfinished) {
      if (next && prior.some(row => active.has(row.uid) && !graded(row))) throw Error('CALC_ROUND_UNFINISHED');
      const candidates = prior.length
        ? prior.filter(row => !visible(row) || ['w', 'u'].includes(results.get(row.uid)?.r))
          .map(row => ({ ...all.get(row.uid), src: row.src }))
        : originals.map((q, index) => ({ ...q, src: wrongIds[index] }));
      if (!candidates.length) return { complete: true };
      const sources = candidates.filter(q => skillById.get(q.skillId)?.retired !== true);
      if (!sources.length) return { complete: true, retired: true, hasPreviousRound: prior.some(visible) };
      const otherExams = exams.filter(other => String(other?.assignment_id || '') !== String(exam.assignment_id) && payload(other));
      const otherHistory = await Promise.all(otherExams.map(other => remote.get(other.assignment_id, 'similar')));
      if (otherHistory.some(result => !result?.ok)) throw Error('CALC_HISTORY_UNAVAILABLE');
      const exampleUids = [
        ...workedExamples.map(example => example?.questionUid),
        ...otherExams.flatMap(other => (payload(other).meta.workedExamples || []).map(example => example?.questionUid))
      ];
      const excluded = [...frozen.questions.map(q => q.questionUid), ...exampleUids, ...state.rounds.flat().map(row => row.uid),
        ...otherExams.flatMap(other => payload(other).questions.map(q => q.questionUid)),
        ...otherHistory.flatMap(result => result.items.map(item => item.u))].filter(Boolean);
      const result = root.CalculationSelection.variants(skills, sources, excluded, random);
      if (!result.questions.length) throw Error('CALC_EXHAUSTED');
      const sourceMap = new Map(sources.map(q => [q.questionUid, q.src]));
      const round = result.questions.map(row => ({ uid: row.question.questionUid, src: sourceMap.get(row.originalUid) }));
      if (!remote?.enabled()) throw Error('CALC_HISTORY_UNAVAILABLE');
      const committed = await remote.post({ assignment_id: exam.assignment_id, kind: 'similar', items: round.map(row => ({ k: row.uid, u: row.uid, src: row.src, r: null, why: null, n: 0, t: '1970-01-01T00:00:00.000Z' })) });
      if (!committed?.ok) throw Error('CALC_HISTORY_UNAVAILABLE');
      for (const row of round) active.add(row.uid);
      state.rounds.push(round);
      try { storage.setItem(storageKey, JSON.stringify(state)); } catch (_) { throw Error('CALC_HISTORY_UNAVAILABLE'); }
    }
    const rows = state.rounds[state.rounds.length - 1].filter(visible);
    const questions = rows.map((row, index) => {
      const q = all.get(row.uid);
      if (!q || !Number.isInteger(row.src) || !wrongIds.includes(row.src)) throw Error('CALC_HISTORY_INVALID');
      return { ...q, no: index + 1, ssKey: q.questionUid, ssUid: q.questionUid, ssSrc: row.src };
    });
    return { questions };
  }
  return { payload, prepare, grading };
});
