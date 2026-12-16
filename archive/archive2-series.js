// One UID contract for teacher-defined ranges, school projections and search results.
// No network, DOM, student names, or answer text in a series plan.
(function (root, factory) {
  const api = factory(typeof module === "object" && module.exports ? require("./archive2-core.js") : root.Archive2Core);
  if (typeof module === "object" && module.exports) module.exports = api;
  else root.Archive2Series = api;
})(typeof globalThis === "undefined" ? this : globalThis, function (C) {
  "use strict";
  const VERSION = "worksheet-series-v1";
  const PROFILES = Object.freeze({
    concept: ["개념 확인", [55, 35, 10, 0, 0], "1·2단계 중심으로 개념을 넓게 확인합니다."],
    basic: ["기본 연습", [15, 50, 30, 5, 0], "2·3단계에서 기본기를 반복합니다."],
    growth: ["실력 향상", [0, 15, 40, 35, 10], "3단계에서 시작해 4·5단계로 확장합니다."],
    school: ["내신 대비", [5, 20, 40, 25, 10], "중간 난이도 중심으로 구성합니다. 학교별 빈출 유형은 ‘출제 경향’에서 고르세요."],
    top: ["최상위권", [0, 0, 10, 35, 55], "4·5단계를 우선하되 지정한 난이도만 씁니다."],
    written: ["서술형", [5, 15, 35, 30, 15], "원본에서 서술형으로 확인된 문제만 씁니다. 단답형은 제외합니다."],
    mock: ["실전 모의고사", [10, 20, 35, 25, 10], "학교 분석 비율을 우선합니다. 직접 구성은 서술형 약 20%가 목표입니다."],
    weak: ["취약 유형 보강", [15, 35, 35, 15, 0], "선생님이 고른 취약 유형에서 기본부터 다시 연습합니다."],
  });
  const digit = d => Number.isInteger(d) && d >= 1 && d <= 5;
  const uid = u => typeof u === "string" && C.UID.test(u);
  const uidList = (a, max) => Array.isArray(a) && a.length <= max && a.every(uid) && new Set(a).size === a.length;
  const validMix = a => Array.isArray(a) && a.length === 5 && a.every(v => Number.isFinite(v) && v >= 0 && v <= 1e6) && a.some(Boolean);
  const validText = (v, max) => typeof v === "string" && v.length <= max;
  function valid(s) {
    if (!s || s.version !== VERSION || !Object.hasOwn(PROFILES, s.purpose) || !/^[중고][123]$/.test(s.grade) ||
        !["compose", "school", "search"].includes(s.source) || !validText(s.note, 1000) || !validText(s.subject, 100) ||
        !uidList(s.scope, 20000) || !s.scope.length || typeof s.fresh !== "boolean" ||
        !validMix(s.bucketWeights) || !(s.writtenRatio >= 0 && s.writtenRatio <= 1 && Number.isFinite(s.writtenRatio)) ||
        !Array.isArray(s.plans) || !s.plans.length || s.plans.length > 50 || !Array.isArray(s.rounds) ||
        !s.rounds.length || s.rounds.length > 8 || !Number.isInteger(s.active) || !s.rounds[s.active]) return false;
    if (s.title != null && !validText(s.title, 150)) return false;
    if (s.parents != null && (!Array.isArray(s.parents) || s.parents.length !== s.rounds.length ||
        s.parents.some(p => !p || !validText(p.id, 200) || !p.id || !validText(p.hash, 200) || !p.hash))) return false;
    const scope = new Set(s.scope);
    const ids = new Set();
    let total = 0;
    for (const p of s.plans) {
      if (!p || !validText(p.id, 2000) || !p.id || ids.has(p.id) || !validText(p.label, 500) ||
          !Number.isInteger(p.count) || p.count < 1 || !Array.isArray(p.difficultyBuckets) ||
          p.difficultyBuckets.length > 5 || !p.difficultyBuckets.every(digit) ||
          !(p.members === null || (Array.isArray(p.members) && p.members.length <= scope.size &&
            p.members.every(i => Number.isInteger(i) && i >= 0 && i < scope.size)))) return false;
      ids.add(p.id); total += p.count;
    }
    if (total > 50 || !uidList(s.written, scope.size) || !s.written.every(u => scope.has(u)) ||
        !Array.isArray(s.weights) || s.weights.length !== s.scope.length ||
        !s.weights.every(w => Number.isFinite(w) && w >= 0 && w <= 1e6)) return false;
    const seen = new Set();
    for (const r of s.rounds) {
      if (!r || !uidList(r.uids, total) || !r.uids.length || !r.uids.every(u => scope.has(u)) ||
          !Array.isArray(r.rowIds) || r.rowIds.length !== r.uids.length || !r.rowIds.every(id => ids.has(id)) ||
          !uidList(r.pins, total) || !r.pins.every(u => r.uids.includes(u))) return false;
      for (const u of r.uids) {
        if (s.fresh && seen.has(u)) return false;
        seen.add(u);
      }
    }
    return true;
  }
  // Largest remainders; renormalize when the teacher has explicitly chosen a subset.
  function quota(weights, count, allowed = []) {
    const enabled = i => !allowed.length || allowed.includes(i + 1);
    let values = weights.map((w, i) => enabled(i) ? w : 0);
    if (!values.some(Boolean)) values = values.map((_, i) => +enabled(i));
    const total = values.reduce((a, b) => a + b, 0);
    const fractions = values.map(v => count * v / total);
    const result = fractions.map(Math.floor);
    const remaining = count - result.reduce((a, b) => a + b, 0);
    const order = fractions.map((v, i) => [i, v - result[i]]).sort((a, b) => b[1] - a[1] || a[0] - b[0]);
    for (let i = 0; i < remaining; i++) result[order[i][0]]++;
    return result;
  }
  function rowsFor(s, byUid, round = null) {
    return s.plans.map(p => {
      const scopeQuestionUids = p.members === null ? s.scope : p.members.map(i => s.scope[i]);
      const paths = [...new Set(scopeQuestionUids.map(u => byUid.get(u)).filter(Boolean).map(r => C.generalPathKey(r, 4)))];
      const count = round ? round.rowIds.filter(id => id === p.id).length : p.count;
      return { id: p.id, label: p.label, difficultyBuckets: p.difficultyBuckets, count, depth: 4, paths, scopeQuestionUids };
    }).filter(row => row.count);
  }
  function recordsFor(round, byUid) {
    return round.uids.map((u, i) => {
      const record = byUid.get(u);
      if (!record) throw new Error("일부 문항을 현재 목록에서 찾지 못했습니다. 원래 문제지를 유지했습니다.");
      return { ...record, rowId: round.rowIds[i] };
    });
  }
  function pack(records, pins = []) {
    return { uids: records.map(r => r.questionUid), rowIds: records.map(r => r.rowId), pins: [...pins] };
  }
  function counts(rounds) {
    const used = new Map();
    for (const r of rounds) for (const u of r.uids) used.set(u, (used.get(u) || 0) + 1);
    return used;
  }
  // Called only on the existing selector's eligible, in-scope pool. Recompute deficits as
  // it accepts a question. A prior assignment is advisory; it is never an answer record.
  function prioritize(s, previous, history = {}) {
    const used = counts(previous);
    const weights = new Map(s.scope.map((u, i) => [u, s.weights[i]]));
    const written = new Set(s.written);
    const target = s.plans.reduce((n, p) => n + p.count, 0);
    const essayGoal = Math.round(s.writtenRatio * target);
    return (row, picked) => {
      const buckets = quota(s.bucketWeights, row.count, row.difficultyBuckets);
      let essays = 0;
      for (const record of picked) {
        if (record.rowId === row.id) buckets[record.difficultyBucket - 1]--;
        if (written.has(record.questionUid)) essays++;
      }
      // When the remaining target cannot be filled, prefer the nearest allowed level.
      // A missing level 5 should not be replaced by level 1 while level 4 is available.
      // Keep prior rounds, history, mock format and the selector's hard filters ahead of this.
      const needed = buckets.flatMap((n, i) => n > 0 ? [i] : []);
      const distance = buckets.map((_, i) => needed.length ? Math.min(...needed.map(j => Math.abs(i - j))) : 0);
      const preferEssay = essays < essayGoal;
      return (record, typeCount, paired) => {
        const u = record.questionUid;
        const deficit = buckets[record.difficultyBucket - 1];
        const exposure = history?.attempted?.has(u) ? 2 : history?.uids?.has(u) ? 1 : 0;
        const score = Math.min(1, (weights.get(u) || 0) / 100);
        return (used.get(u) || 0) * 1e9 + exposure * 1e7 +
          (s.purpose === "mock" && written.has(u) !== preferEssay ? 1e6 : 0) +
          (deficit > 0 ? 0 : 100000 + distance[record.difficultyBucket - 1] * 20000) + (paired ? 10000 : 0) +
          Math.min(typeCount, 50) * 100 - Math.max(-50, deficit) - score * 50;
      };
    };
  }
  function select(s, { byUid, request, familyRecords, history, previous = [], blocked = [], pins = [] }) {
    const rows = rowsFor(s, byUid);
    const records = s.scope.map(u => byUid.get(u)).filter(Boolean);
    const conditions = { ...request, rows, pins, filters: { ...request.filters, grade: s.grade, scopeQuestionUids: s.scope } };
    const excluded = s.fresh ? [...counts(previous).keys()] : [];
    const result = C.selectBlueprint(records, conditions, { current: blocked, series: excluded }, {
      familyRecords, seriesRank: prioritize(s, previous, history),
    });
    if (result.errors.length) throw new Error(result.errors.join(" "));
    const written = new Set(s.written);
    if (s.purpose === "mock") result.selected.sort((a, b) =>
      Number(written.has(a.questionUid)) - Number(written.has(b.questionUid)));
    if (s.purpose === "growth" || s.purpose === "weak") result.selected.sort((a, b) => a.difficultyBucket - b.difficultyBucket);
    return pack(result.selected, pins.map(p => p.questionUid));
  }
  return { VERSION, PROFILES, digit, uidList, validMix, valid, quota, rowsFor, recordsFor, pack, counts, prioritize, select };
});
