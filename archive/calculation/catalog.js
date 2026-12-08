(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.CalculationCatalog = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';
  // Index is fetched from the application's configured same-origin static source, never from user input.
  function create(base, fetcher = fetch, cryptoApi = crypto) {
    const root = new URL(base, globalThis.location?.href || 'http://localhost/');
    const cache = new Map();
    let indexPromise;
    async function index() {
      if (!indexPromise) indexPromise = (async () => {
        const response = await fetcher(new URL('index.json', root), { cache: 'no-cache' });
        if (!response.ok) throw Error('계산력 목록을 불러오지 못했습니다.');
        const bytes = await response.arrayBuffer();
        const indexVersion = Array.from(new Uint8Array(await cryptoApi.subtle.digest('SHA-256', bytes)), byte => byte.toString(16).padStart(2, '0')).join('');
        const value = JSON.parse(new TextDecoder().decode(bytes));
        if (value?.schemaVersion !== 'calculation-source-v1' || !Array.isArray(value.skills) || !value.skills.length) throw Error('계산력 목록 형식이 올바르지 않습니다.');
        const ids = new Set();
        for (const row of value.skills) {
          if (!/^[a-z0-9-]+$/.test(row.id) || ids.has(row.id) || row.file !== row.id + '.json' || !/^[a-f0-9]{64}$/.test(row.sha256) || !Number.isInteger(row.count) || row.count < 1 || !['M1', 'M1_PREP', 'M2', 'M3'].includes(row.grade) || !row.levels || [1,2,3,4,5].some(n => !Number.isInteger(row.levels[n]) || row.levels[n] < 0) || [1,2,3,4,5].reduce((sum,n) => sum + row.levels[n], 0) !== row.count) throw Error('계산력 목록 항목이 올바르지 않습니다.');
          ids.add(row.id);
        }
        return { ...value, indexVersion };
      })().catch(error => { indexPromise = null; throw error; });
      return indexPromise;
    }
    async function skill(id) {
      if (cache.has(id)) return cache.get(id);
      const row = (await index()).skills.find(item => item.id === id);
      if (!row) throw Error('계산 기능을 찾을 수 없습니다.');
      const request = (async () => {
        const response = await fetcher(new URL(row.file, root), { cache: 'no-cache' });
        if (!response.ok) throw Error('계산 문항을 불러오지 못했습니다.');
        const bytes = await response.arrayBuffer();
        const digest = Array.from(new Uint8Array(await cryptoApi.subtle.digest('SHA-256', bytes)), byte => byte.toString(16).padStart(2, '0')).join('');
        if (digest !== row.sha256) throw Error('계산 문항의 내용이 목록과 다릅니다. 새로고침해 주세요.');
        const payload = JSON.parse(new TextDecoder().decode(bytes));
        if (payload?.schemaVersion !== 'calculation-source-v1' || payload.skill?.id !== id || payload.skill.grade !== row.grade || payload.skill.unitId !== row.unitId || payload.skill.questions?.length !== row.count || payload.skill.questions.some(q => q.skillId !== id || q.grade !== row.grade || !Number.isInteger(q.practiceLevel) || q.practiceLevel < 1 || q.practiceLevel > 5) || [1,2,3,4,5].some(n => payload.skill.questions.filter(q => q.practiceLevel === n).length !== row.levels[n])) throw Error('계산 문항의 형식이 올바르지 않습니다.');
        return payload.skill;
      })().catch(error => { cache.delete(id); throw error; });
      cache.set(id, request);
      return request;
    }
    return Object.freeze({ index, skill });
  }
  return Object.freeze({ create });
});
