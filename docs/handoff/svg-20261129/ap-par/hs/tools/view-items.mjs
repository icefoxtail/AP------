#!/usr/bin/env node
// 판정 작성용 요약 보기: 후보 파일(문항당 ~90KB)을 통째로 읽지 않게, 문항마다 필요한 것만 찍는다.
// 사용: node D:/AP-par/hs/tools/view-items.mjs <작업폴더> [qid,...]
// 찍는 것: 발문·보기·저장 정답·해설, 원천 값(단원·rpm·PT/TPL·난이도), 원본 같은 번호 유형, 그림 낱말, 미리 채운 판정 값,
//          원천 단원의 소단원·RPM 행·그 단원 유형(PT→TPL). 다른 단원 유형은 selection/<과목>.md 에서 grep 으로 찾는다.
import fs from 'node:fs'; import path from 'node:path';
const [W, only] = process.argv.slice(2); const sel = only ? new Set(only.split(',').map(Number)) : null;
for (const f of fs.readdirSync(path.join(W, 'candidates')).filter(f => /^q\d+\.json$/.test(f)).sort()) {
  const c = JSON.parse(fs.readFileSync(path.join(W, 'candidates', f), 'utf8'));
  if (sel && !sel.has(c.qid)) continue;
  const j = JSON.parse(fs.readFileSync(path.join(W, 'judgment', f), 'utf8'));
  const s = c.source || {}; const u = (c.units || []).find(x => x.standardUnitKey === (j.standardUnitKey || s.standardUnitKey));
  const out = [];
  out.push(`===== Q${c.qid} (${c.questionType}) =====`);
  out.push(`발문: ${c.problem?.content}`);
  if (c.problem?.choices?.length) out.push(`보기: ${c.problem.choices.map((x, i) => '①②③④⑤'[i] + ' ' + x).join('  ')}`);
  out.push(`저장 정답: ${c.reference?.answer}`);
  out.push(`해설: ${c.reference?.solution}`);
  out.push(`원천: unit=${s.standardUnitKey} sub=${s.subUnitKey} rpm=${Object.values(s.rpmPath || {}).join(' > ')} PT=${s.problemTypeKey} TPL=${s.templateKey} 난이도=${s.difficultyBucket}`);
  out.push(`원본 같은 번호: PT=${c.sourceExamHint?.problemTypeKey || ''} TPL=${c.sourceExamHint?.templateKey || ''}`);
  out.push(`그림 낱말: ${(c.figure?.cueWords || []).map(w => w.quote).join(' | ') || '없음'}`);
  out.push(`미리 채움: unit=${j.standardUnitKey} sub=${j.subUnitKey} rpm=${j.rpmRecordId} PT=${j.problemTypeKey} TPL=${j.templateKey} 난이도=${j.difficultyBucket} figure=${j.figureNeed} slots=${JSON.stringify(j.slots)}`);
  if (u) {
    out.push(`단원 ${u.standardUnitKey} ${u.label}: 소단원 ${u.subUnits.map(x => x.subUnitKey + '(' + x.label + ')').join(', ')}`);
    out.push(`  RPM: ${u.rpm.map(r => r.id + ' ' + r.path.split(' > ').slice(2).join('>')).join(' / ')}`);
    out.push(`  유형: ${(u.problemTypes || []).map(p => p.problemTypeKey + '(' + p.label + ')[' + (p.templates || []).map(t => t.templateKey).join(',') + ']').join(' ; ')}`);
  }
  out.push(`용어 후보: ${(c.termCandidates || []).map(t => t.term + '/' + t.kind + '/' + t.src).join(', ')}`);
  console.log(out.join('\n'));
}
