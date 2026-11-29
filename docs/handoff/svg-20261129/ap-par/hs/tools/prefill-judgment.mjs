#!/usr/bin/env node
// 판정 틀(judgment/qNN.json)에 원천 마크다운 값·원본 기출 유형을 미리 넣는다. 작성자는 풀고, 확인하고, 이유를 쓴다.
// 사용: node D:/AP-par/hs/tools/prefill-judgment.mjs <작업폴더>   (build-candidates 뒤, 판정 작성 전 한 번)
// 채우는 칸: standardUnitKey subUnitKey rpmRecordId(rpm 경로 l3·l4 일치) problemTypeKey templateKey(원천 → 없으면 원본 같은 번호)
//           difficultyBucket/Confidence/BoundaryFlag, slots(원천 4칸: representation→given, structure→goal, method→method, parameter→condition; 인용이 원문에 있을 때만), figureNeed(plan EXEMPT → NONE)
// 비워 두는 칸(작성자가 직접): solveSteps solvedAnswer answerMatches unitEvidence rpmReason typeReason difficultyReason how solutionFigureNeed 등.
// 이미 solveSteps 가 채워진 틀은 건드리지 않는다.
import fs from 'node:fs'; import path from 'node:path';
const W = process.argv[2]; if (!W) { console.error('usage: prefill-judgment.mjs <workdir>'); process.exit(1); }
const ws = s => String(s || '').replace(/\s+/g, '');
let n = 0;
for (const f of fs.readdirSync(path.join(W, 'candidates')).filter(f => /^q\d+\.json$/.test(f))) {
  const c = JSON.parse(fs.readFileSync(path.join(W, 'candidates', f), 'utf8'));
  const jp = path.join(W, 'judgment', f); const j = JSON.parse(fs.readFileSync(jp, 'utf8'));
  if (j.solveSteps && j.solveSteps.length) continue;
  const s = c.source || {}; const unit = (c.units || []).find(u => u.standardUnitKey === s.standardUnitKey);
  if (unit) {
    j.standardUnitKey = unit.standardUnitKey;
    if ((unit.subUnits || []).some(x => x.subUnitKey === s.subUnitKey)) j.subUnitKey = s.subUnitKey;
    const p = s.rpmPath || {}; const want = [p.majorUnit, p.midUnit, p.l3, p.l4].filter(Boolean).join(' > ');
    const r = (unit.rpm || []).find(r => r.path === want) || (unit.rpm || []).find(r => p.l4 && r.path.endsWith('> ' + p.l4) && (!j.subUnitKey || r.subUnitKey === j.subUnitKey));
    if (r) j.rpmRecordId = r.id;
  }
  const hint = c.sourceExamHint || {};
  j.problemTypeKey = s.problemTypeKey || hint.problemTypeKey || '';
  j.templateKey = s.problemTypeKey ? (s.templateKey || '') : (hint.templateKey || '');
  if (Number.isInteger(s.difficultyBucket) && s.difficultyBucket >= 1 && s.difficultyBucket <= 5) j.difficultyBucket = s.difficultyBucket;
  j.difficultyConfidence = j.difficultyConfidence || 'medium';
  j.difficultyBoundaryFlag = s.boundary || 'NONE';
  const texts = { stem: ws(c.problem?.content), choices: ws((c.problem?.choices || []).join(' ')), solution: ws(c.reference?.solution) };
  const srcOf = q => ['stem', 'choices', 'solution'].find(k => q && ws(q).length >= 4 && texts[k].includes(ws(q)));
  const map = { representation: 'given', structure: 'goal', method: 'method', parameter: 'condition' };
  const slots = { given: [], goal: [], method: [], condition: [] };
  for (const [from, to] of Object.entries(map)) for (const e of (s.item4slot?.[from] || [])) {
    const src = srcOf(e.quote); if (!src || slots[to].some(x => x.term === e.term)) continue;
    const o = { term: e.term, src, quote: e.quote };
    if (to === 'method') { o.evidenceType = e.evidenceType === 'IMPLIED' ? 'IMPLIED' : 'NAMED'; if (o.evidenceType === 'IMPLIED') o.justification = e.justification || ''; }
    slots[to].push(o);
  }
  j.slots = slots;
  if (!(c.figure?.cueWords || []).length) j.figureNeed = 'NONE';
  fs.writeFileSync(jp, JSON.stringify(j, null, 2) + '\n'); n++;
}
console.log(`prefilled ${n}`);
