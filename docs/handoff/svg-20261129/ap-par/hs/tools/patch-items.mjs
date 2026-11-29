#!/usr/bin/env node
// 스테이징 시험지 JS의 문항 내용을 고친다(보기 재구성·정답 번호·판서형 해설). build-candidates 전에 쓴다.
// 사용: node D:/AP-par/hs/tools/patch-items.mjs <stage/stem.js> <patch.json>
// patch.json: { "5": { "choices": ["$-22$","$-21$",...], "answer": "②", "solution": "①...\n..." }, "7": { "solution": "..." } }
// 바꿀 수 있는 칸: content choices answer solution. 고친 뒤 choice-order-check judge 를 다시 돌린다.
import fs from 'node:fs'; import path from 'node:path'; import { pathToFileURL } from 'node:url';
const TOOLS = process.env.HS_TOOLS_REPO || 'D:/AP-par/hs-intake-wt';
const lib = await import(pathToFileURL(path.join(TOOLS, 'archive/tools/similar-import/lib.mjs')).href);
const [js, pf] = process.argv.slice(2);
const { bank, examTitle, examDisplayTitle } = lib.readBank(js);
const patch = JSON.parse(fs.readFileSync(pf, 'utf8')); const allowed = ['content', 'choices', 'answer', 'solution'];
let n = 0;
for (const [qid, ch] of Object.entries(patch)) {
  const it = bank.find(q => String(q.id) === String(qid)); if (!it) throw new Error('no qid ' + qid);
  for (const [k, v] of Object.entries(ch)) { if (!allowed.includes(k)) throw new Error('field not allowed ' + k); it[k] = v; }
  n++;
}
fs.writeFileSync(js, lib.serializeBank(examTitle, examDisplayTitle, bank), 'utf8');
console.log(`patched ${n} items -> ${js}`);
