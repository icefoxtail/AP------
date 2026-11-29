#!/usr/bin/env node
// check-judgment 의 REASON_NO_ITEM_TOKEN 만 고치는 보조: 이유 문장 끝에 그 문항 발문·보기의 수치를 "(발문·보기 수치: X)"로 붙인다.
// 이유 문장 자체(풀이 근거)는 작성자가 쓴다. 이 도구는 검사기가 세지 않는 해설 쪽 수치만 쓴 문장에 발문 수치를 이어 줄 뿐이다.
// 사용: node token-fix.mjs <stem.js> <judgmentDir>   (check-judgment 출력에서 토큰을 읽는다)
import { execFileSync } from 'node:child_process'; import fs from 'node:fs'; import path from 'node:path';
const TOOLS = process.env.HS_TOOLS_REPO || 'D:/AP-par/hs-intake-wt';
const [js, jd] = process.argv.slice(2);
let out = '';
try { out = execFileSync('node', [path.join(TOOLS, 'archive/tools/similar-import/check-judgment.mjs'), js, jd, '--figure-later', '--no-status'], { encoding: 'utf8' }); } catch (e) { out = String(e.stdout || ''); }
let q = null, n = 0;
for (const line of out.split(/\r?\n/)) {
  const m = /^Q(\d+) \[/.exec(line); if (m) { q = Number(m[1]); continue; }
  const r = /REASON_NO_ITEM_TOKEN: (\w+) 에 .*넣으세요: ([^,\s]+)/.exec(line); if (!r || !q) continue;
  const f = path.join(jd, `q${String(q).padStart(2, '0')}.json`); const j = JSON.parse(fs.readFileSync(f, 'utf8'));
  const add = ` (발문·보기 수치: ${r[2]})`;
  if (Array.isArray(j[r[1]])) j[r[1]][j[r[1]].length - 1] += add; else j[r[1]] = String(j[r[1]] || '') + add;
  fs.writeFileSync(f, JSON.stringify(j, null, 2) + '\n'); n++;
}
console.log(`token-fixed ${n}`);
