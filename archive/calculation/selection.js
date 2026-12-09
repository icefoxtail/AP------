(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.CalculationSelection = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';
  const uid = q => q && q.questionUid;
  const radicalExtractionSkill = 'm3-radicals-simplify';
  const isRadicalExtractionSkill = id => id === radicalExtractionSkill || id === 'm3-drill-radical-operations-extract';
  function excludeEquivalentQuestions(skill, used) {
    // Revised explanations can have new identities for the same visible exercise.
    for (const [older, current] of Object.entries(skill.equivalentUids || {})) {
      if (used.has(older)) used.add(current);
    }
    for (const [older, current] of Object.entries(skill.crossSkillEquivalentUids || {})) {
      if (used.has(older)) for (const alias of current) used.add(alias);
    }
  }
  function shuffle(items, random) {
    const result = items.slice();
    for (let i = result.length - 1; i > 0; i--) {
      const n = random();
      if (!(n >= 0 && n < 1)) throw Error('INVALID_RANDOM');
      const j = Math.floor(n * (i + 1));
      [result[i], result[j]] = [result[j], result[i]];
    }
    return result;
  }
  function validateQuotas(skills, quotas) {
    if (!Array.isArray(skills) || !Array.isArray(quotas)) throw Error('INVALID_INPUT');
    const requested = quotas.reduce((sum, row) => {
      if (!row || typeof row.skillId !== 'string' || !Number.isInteger(row.count) || row.count < 0) throw Error('INVALID_QUOTA');
      return sum + row.count;
    }, 0);
    if (requested < 1 || requested > 80 || new Set(quotas.map(q => q.skillId)).size !== quotas.length) throw Error('INVALID_PAPER_SIZE');
  }
  function validateLevels(levels) {
    if (!Array.isArray(levels) || !levels.length || levels.some(n => !Number.isInteger(n) || n < 1 || n > 5) || new Set(levels).size !== levels.length) throw Error('INVALID_GRADE_OR_LEVEL');
    return levels.slice().sort((a, b) => a - b);
  }
  function compareScores(left, right) {
    for (let index = 0; index < left.length; index++) {
      if (left[index] !== right[index]) return left[index] - right[index];
    }
    return 0;
  }
  function pickQuestions(pool, count, familyUse, answerUse, random, variety = null) {
    const available = shuffle(pool, random).map(question => {
      let input = '', formula = '';
      if (variety) {
        const prompt = question.question || question.content || '';
        const formulas = [...prompt.matchAll(/\$([^$]+)\$/g)].map(match => match[1].trim());
        formula = formulas.slice(0, -1).join('\n');
        const inputPattern = /f\(([^()]*)\)/g;
        let match;
        while ((match = inputPattern.exec(prompt)) !== null) input = match[1].trim();
      }
      return {
        question,
        family: typeof question.family === 'string' ? question.family.trim() : '',
        answer: typeof question.answer === 'string' ? question.answer.trim() : '',
        input,
        formula,
        fractional: variety ? /\\(?:d|t)?frac\s*\{|\//.test(input) : false
      };
    });
    const selected = [];
    while (selected.length < count) {
      let bestIndex = 0;
      let bestScore = null;
      for (let i = 0; i < available.length; i++) {
        const { family, answer, input, formula, fractional } = available[i];
        const familyCount = familyUse.get(family) || 0;
        const answerCount = answerUse.get(answer) || 0;
        const score = variety
          ? [
              variety.requireFraction && !variety.fractionUsed && !fractional ? 1 : 0,
              variety.zeroCap !== undefined && input === '0' && variety.zeroUse >= variety.zeroCap ? 1 : 0,
              formula && variety.formulas.has(formula) ? 1 : 0,
              input ? (variety.inputUse.get(input) || 0) : 0,
              answerCount,
              familyCount
            ]
          : [familyCount, answerCount];
        if (bestScore === null || compareScores(score, bestScore) < 0) {
          bestIndex = i;
          bestScore = score;
        }
      }
      const [{ question, family, answer, input, formula, fractional }] = available.splice(bestIndex, 1);
      selected.push(question);
      if (family) familyUse.set(family, (familyUse.get(family) || 0) + 1);
      if (answer) answerUse.set(answer, (answerUse.get(answer) || 0) + 1);
      if (variety && input) {
        if (formula) variety.formulas.add(formula);
        variety.inputUse.set(input, (variety.inputUse.get(input) || 0) + 1);
        if (input === '0') variety.zeroUse = (variety.zeroUse || 0) + 1;
        if (fractional) variety.fractionUsed = true;
      }
    }
    return selected;
  }
  // Each allocation is a unit of flow from a skill to a level. Residual paths
  // permit a flexible skill to yield a scarce level through other skills.
  function allocate(rows, levels) {
    const totals = Object.fromEntries(levels.map(level => [level, 0]));
    const allocations = rows.map(row => Object.fromEntries(levels.map(level => [level, 0])));
    const shortages = [];
    rows.forEach((row, index) => {
      const available = levels.reduce((n, level) => n + row.stock[level], 0);
      const size = Math.min(row.count, available);
      if (size < row.count) shortages.push({skillId:row.skillId, requested:row.count, available:size});
      for (let n = 0; n < size; n++) {
        const candidates = levels.filter(level => allocations[index][level] < row.stock[level]);
        candidates.sort((a,b) => allocations[index][a] - allocations[index][b] || totals[a] - totals[b] || a - b);
        const level = candidates[0]; allocations[index][level]++; totals[level]++;
      }
    });
    // Find a level-to-level residual path. Intermediate moves cancel in the
    // global totals; every successful path strictly decreases their squared sum.
    function path(from, to) {
      const queue = [from], seen = new Set(queue), prev = new Map();
      for (let head = 0; head < queue.length && !seen.has(to); head++) {
        const current = queue[head];
        for (const next of levels) {
          if (seen.has(next)) continue;
          const skill = rows.findIndex((row, i) => allocations[i][current] > 0 && allocations[i][next] < row.stock[next]);
          if (skill < 0) continue;
          seen.add(next); prev.set(next, {current, skill}); queue.push(next);
        }
      }
      if (!seen.has(to)) return null;
      const moves = [];
      for (let at = to; at !== from;) { const edge = prev.get(at); moves.push({from:edge.current, to:at, skill:edge.skill}); at = edge.current; }
      return moves.reverse();
    }
    let changed;
    do {
      changed = false;
      const highs = levels.slice().sort((a,b) => totals[b]-totals[a] || a-b);
      const lows = levels.slice().sort((a,b) => totals[a]-totals[b] || a-b);
      outer: for (const high of highs) for (const low of lows) {
        if (totals[high] - totals[low] < 2) continue;
        const moves = path(high, low);
        if (!moves) continue;
        for (const move of moves) { allocations[move.skill][move.from]--; allocations[move.skill][move.to]++; }
        totals[high]--; totals[low]++; changed = true; break outer;
      }
    } while (changed);
    return {allocations, levelCounts:totals, shortages};
  }
  function planLevels(skills, quotas, practiceLevels) {
    validateQuotas(skills, quotas);
    const levels = validateLevels(practiceLevels), bySkill = new Map(skills.map(s => [s.id, s]));
    const rows = quotas.map(row => {
      const skill = bySkill.get(row.skillId);
      if (!skill || !skill.levels || typeof skill.levels !== 'object') throw Error('UNKNOWN_SKILL:' + row.skillId);
      const stock = Object.fromEntries(levels.map(level => {
        const count = skill.levels[level];
        if (!Number.isSafeInteger(count) || count < 0) throw Error('INVALID_LEVEL_STOCK:' + row.skillId);
        return [level, count];
      }));
      return {...row, stock};
    });
    const {levelCounts, shortages} = allocate(rows, levels);
    return {levelCounts, shortages};
  }
  function pickGroupedRadicals(pools, allocation, random) {
    const remaining = {...allocation};
    const families = new Map();
    for (const level of Object.keys(allocation)) {
      for (const question of shuffle(pools[level], random)) {
        const match = String(question.answer ?? '').match(/^\$(-?[1-9]\d*)\\sqrt\{([1-9]\d*)\}\$$/);
        if (!match) throw Error('근호 밖으로 꺼내기 문항의 답을 확인해 주세요.');
        const radicand = Number(match[2]);
        if (!families.has(radicand)) families.set(radicand, {radicand, pool:[], selected:[]});
        families.get(radicand).pool.push({question, level, coefficient:Number(match[1])});
      }
    }
    const groups = shuffle([...families.values()], random);
    const total = Object.values(allocation).reduce((sum, n) => sum+n, 0);
    const stock = groups.reduce((sum, group) => sum+group.pool.length, 0);
    for (let picked = 0; picked < total;) {
      let best = null;
      for (const group of groups) {
        const eligible = group.pool.filter(item => remaining[item.level] > 0);
        if (!eligible.length) continue;
        const first = eligible[0];
        const second = eligible.slice(1).find(item => item.level !== first.level || remaining[first.level] > 1);
        const items = second ? [first, second] : [first];
        // Prefer pairs, then give the next pair to the least represented radical.
        if (!best || items.length > best.items.length ||
            (items.length === best.items.length && group.selected.length < best.group.selected.length))
          best = {group, items};
      }
      if (!best) throw Error('근호 묶기 단계별 재고를 확인해 주세요.');
      for (const item of best.items) {
        remaining[item.level]--;
        best.group.pool.splice(best.group.pool.indexOf(item),1);
        best.group.selected.push(item);
        picked++;
      }
    }
    // When the entire stock is used, family order can still vary by student.
    if (total !== stock) groups.sort((a,b) => a.radicand-b.radicand);
    return groups.flatMap(group => group.selected.sort((a,b) => a.coefficient-b.coefficient).map(item => item.question));
  }
  function assemble(skills, quotas, excluded, random = Math.random, options = {}) {
    validateQuotas(skills, quotas);
    if (!['M1','M2','M3'].includes(options.grade)) throw Error('INVALID_GRADE_OR_LEVEL');
    const single = Object.prototype.hasOwnProperty.call(options, 'practiceLevel');
    const multiple = Object.prototype.hasOwnProperty.call(options, 'practiceLevels');
    if (single === multiple) throw Error('INVALID_GRADE_OR_LEVEL');
    const levels = validateLevels(single ? [options.practiceLevel] : options.practiceLevels);
    const bySkill = new Map(skills.map(skill => [skill.id, skill]));
    const used = new Set(excluded || []), rows = [];
    for (const row of quotas) {
      const skill = bySkill.get(row.skillId);
      if (!skill || !Array.isArray(skill.questions)) throw Error('UNKNOWN_SKILL:' + row.skillId);
      if (!(skill.grade === options.grade || (options.grade === 'M1' && skill.grade === 'M1_PREP'))) throw Error('SKILL_GRADE_MISMATCH:' + row.skillId);
      excludeEquivalentQuestions(skill, used);
      const pools = Object.fromEntries(levels.map(level => [level, []]));
      for (const q of skill.questions) {
        if (!uid(q) || used.has(uid(q)) || q.skillId !== skill.id || q.grade !== skill.grade || !Number.isInteger(q.practiceLevel) || !Object.hasOwn(pools, q.practiceLevel)) continue;
        used.add(uid(q)); pools[q.practiceLevel].push(q);
      }
      const stock = Object.fromEntries(levels.map(level => [level, pools[level].length]));
      rows.push({...row, stock, pools});
    }
    const {allocations, shortages, levelCounts} = allocate(rows, levels);
    const questions = [];
    rows.forEach((row, i) => {
      if (isRadicalExtractionSkill(row.skillId) && options.groupRadicals === true) {
        questions.push(...pickGroupedRadicals(row.pools, allocations[i], random));
        return;
      }
      const familyUse = new Map(), answerUse = new Map();
      const isM2Evaluation = options.grade === 'M2' && row.skillId === 'm2-linear-functions-evaluate';
      const variety = isM2Evaluation ? {inputUse:new Map(), formulas:new Set(), zeroCap:levels.includes(1) ? 2 : undefined, requireFraction:levels.some(level => level === 4 || level === 5), zeroUse:0, fractionUsed:false} : null;
      levels.forEach(level => {
        if (allocations[i][level] > 0) questions.push(...pickQuestions(row.pools[level], allocations[i][level], familyUse, answerUse, random, variety));
      });
    });
    return {questions, shortages, levelCounts};
  }
  // Leave one unseen exercise per advanced skill/level for the first review round.
  function worksheetStock(level, count) {
    return Math.max(0, count - (level >= 4 ? 1 : 0));
  }
  function worksheetSkills(skills, practiceLevels, excluded = [], random = Math.random) {
    const used = new Set(excluded);
    return skills.map(skill => {
      excludeEquivalentQuestions(skill, used);
      const questions = skill.questions.filter(q => !used.has(uid(q)));
      const reserve = new Set();
      for (const level of practiceLevels.filter(n => n >= 4)) {
        const available = questions.filter(q => q.practiceLevel === level);
        if (available.length) reserve.add(available[Math.floor(random() * available.length)]);
      }
      return {...skill, questions:questions.filter(q => !reserve.has(q))};
    });
  }
  function variants(skills, originals, excluded, random = Math.random) {
    if (!Array.isArray(originals)) throw Error('INVALID_ORIGINALS');
    const bySkill = new Map(skills.map(skill => [skill.id, skill]));
    const used = new Set(excluded || []);
    originals.forEach(q => used.add(uid(q)));
    for (const skill of skills) excludeEquivalentQuestions(skill, used);
    const questions = [], shortages = [];
    for (const original of originals) {
      const skill = bySkill.get(original.skillId);
      if (!skill || !Array.isArray(skill.questions)) throw Error('UNKNOWN_SKILL:' + original.skillId);
      const active = skill.questions.find(q => uid(q) === uid(original));
      const canonical = active ?? skill.retiredQuestions?.find(q => uid(q) === uid(original));
      if (!canonical || canonical.skillId !== skill.id || canonical.grade !== skill.grade || original.grade !== canonical.grade || !Number.isInteger(canonical.practiceLevel) || canonical.practiceLevel < 1 || canonical.practiceLevel > 5 || (original.practiceLevel !== undefined && original.practiceLevel !== canonical.practiceLevel) || !original.sourceFingerprint || original.sourceFingerprint !== canonical.sourceFingerprint || ['content','answer','solution'].some(key => original[key] !== canonical[key])) throw Error('ORIGINAL_LEVEL_UNRESOLVED:' + uid(original));
      const available = skill.questions.filter(q => uid(q) && q.skillId === skill.id && q.grade === skill.grade && !used.has(uid(q)));
      let level = canonical.practiceLevel;
      if (!active && available.length) {
        const replacement = skill.questions.find(q => uid(q) === skill.equivalentUids?.[uid(canonical)]);
        const target = replacement?.practiceLevel ?? level;
        const family = available.filter(q => q.family === canonical.family);
        const compatible = replacement && available.some(q => q.practiceLevel === target) ? available :
          family.length ? family : available;
        level = compatible.reduce((closest,q) => {
          const gap=Math.abs(q.practiceLevel-target), bestGap=Math.abs(closest-target);
          return gap<bestGap || (gap===bestGap && q.practiceLevel<closest) ? q.practiceLevel : closest;
        },compatible[0].practiceLevel);
      }
      const pool = shuffle(available.filter(q => q.practiceLevel === level), random);
      const chosen = pool.find(q => active ? q.family !== canonical.family : q.family === canonical.family) || pool[0];
      if (!chosen) { shortages.push({ questionUid: uid(original), skillId: original.skillId }); continue; }
      used.add(uid(chosen)); questions.push({ originalUid: uid(original), question: chosen });
    }
    return { questions, shortages };
  }
  return Object.freeze({ assemble, variants, planLevels, worksheetSkills, worksheetStock, radicalExtractionSkill, isRadicalExtractionSkill });
});
