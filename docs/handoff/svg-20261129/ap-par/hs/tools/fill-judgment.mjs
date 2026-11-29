#!/usr/bin/env node
// 작성자가 문항마다 쓴 판정 값을 judgment/qNN.json 에 합친다(미리 채운 값 위에 덮어쓴다).
// 사용: node D:/AP-par/hs/tools/fill-judgment.mjs <작업폴더> <fill.mjs | fill.json>
//   fill.mjs 는 `export default { 1: {...}, 2: {...} }` (LaTeX 는 String.raw 로 쓰면 역슬래시 걱정이 없다).
//   칸 이름은 judgment 와 같다: solveSteps solvedAnswer answerMatches answerIssue figureNeed figureEvidence
//   solutionFigureNeed solutionFigureEvidence standardUnitKey subUnitKey unitEvidence rpmRecordId rpmReason
//   problemTypeKey templateKey typeReason newKeyProposal difficultyBucket difficultyConfidence difficultyBoundaryFlag
//   difficultyReason format slots slotReasons how
// 기본값: solutionFigureNeed 가 비었으면 NONE, answerMatches 가 비었으면 true.
// 끝나면 check-judgment 를 돌려 코드가 0이 될 때까지 fill 파일을 고쳐 다시 돌린다.
import fs from 'node:fs'; import path from 'node:path'; import { pathToFileURL } from 'node:url';
const [W, F] = process.argv.slice(2);
if (!W || !F) { console.error('usage: fill-judgment.mjs <workdir> <fill.mjs|fill.json>'); process.exit(1); }
const fill = F.endsWith('.json') ? JSON.parse(fs.readFileSync(F, 'utf8')) : (await import(pathToFileURL(path.resolve(F)).href)).default;
let n = 0;
for (const [qid, v] of Object.entries(fill)) {
  const jp = path.join(W, 'judgment', `q${String(qid).padStart(2, '0')}.json`);
  const j = JSON.parse(fs.readFileSync(jp, 'utf8'));
  for (const [k, val] of Object.entries(v)) {
    if (k === 'review' || k === 'itemFingerprint' || k === 'qid') continue;
    if (k === 'slots') j.slots = { given: [], goal: [], method: [], condition: [], ...val };
    else j[k] = val;
  }
  if (!j.solutionFigureNeed) j.solutionFigureNeed = 'NONE';
  if (j.answerMatches === null || j.answerMatches === undefined) j.answerMatches = true;
  fs.writeFileSync(jp, JSON.stringify(j, null, 2) + '\n'); n++;
}
console.log(`filled ${n}`);
