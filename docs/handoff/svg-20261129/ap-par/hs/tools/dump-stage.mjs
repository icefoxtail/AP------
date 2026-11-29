#!/usr/bin/env node
// 스테이징 JS를 문항마다 발문·보기·정답·해설만 짧게 찍는다(내용 수정 전 읽기용). 사용: node dump-stage.mjs <stem.js> [qid,...]
import path from 'node:path'; import { pathToFileURL } from 'node:url';
const TOOLS = process.env.HS_TOOLS_REPO || 'D:/AP-par/hs-intake-wt';
const lib = await import(pathToFileURL(path.join(TOOLS, 'archive/tools/similar-import/lib.mjs')).href);
const [js, only] = process.argv.slice(2); const sel = only ? new Set(only.split(',').map(Number)) : null;
for (const q of lib.readBank(js).bank) { if (sel && !sel.has(q.id)) continue;
  console.log(`## Q${q.id} [${q.questionType} ${q.score}] ${q.content}`);
  if (q.choices?.length) console.log('  보기: ' + q.choices.map((c, i) => '①②③④⑤'[i] + c).join(' '));
  console.log('  정답: ' + q.answer); console.log('  해설: ' + q.solution); }
