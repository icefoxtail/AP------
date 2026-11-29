#!/usr/bin/env node
'use strict';
// 평가 팩 정답 변경(#3625) 재채점 미리 보기 도구.
// 입력: 정답 변경 TSV + 운영에서 읽기 전용 SELECT로 내보낸 결과 행 JSON.
// 출력: 바뀌는 결과 목록(JSON)과 적용용 SQL 초안(파일). DB에는 아무것도 쓰지 않는다.
// 절차: docs/operations/Assessment_Regrade_Answer_Changes_Procedure.md

const fs = require('fs');

function normalizeAnswer(value) {
  return String(value == null ? '' : value).normalize('NFC').replace(/\s+/g, '').trim();
}

function parseAnswerChangesTsv(text) {
  const lines = String(text || '').replace(/^﻿/, '').split(/\r?\n/).filter(line => line.trim());
  if (!lines.length) return [];
  const header = lines[0].split('\t');
  const col = name => header.indexOf(name);
  for (const name of ['packId', 'no', 'oldAnswer', 'newAnswer']) {
    if (col(name) < 0) throw new Error(`answer-changes TSV missing column: ${name}`);
  }
  return lines.slice(1).map(line => {
    const cells = line.split('\t');
    return {
      packId: String(cells[col('packId')] || '').trim(),
      no: Number(cells[col('no')]),
      oldAnswer: cells[col('oldAnswer')] || '',
      newAnswer: cells[col('newAnswer')] || ''
    };
  }).filter(change => change.packId && Number.isInteger(change.no) && change.no > 0);
}

function changeKey(packId, no) {
  return `${String(packId || '').trim()}#${Number(no)}`;
}

// 결과 행 하나를 새 정답으로 다시 판정한다.
// 반환 status:
//   regraded        - 학생 답(student_answer)이 있어 새 정답과 직접 비교함
//   inferred_wrong  - 학생 답은 없지만 옛 정답 기준 '정답'이었다 → 학생 답 = 옛 정답 → 새 기준 오답
//   needs_paper     - 학생 답 없음 + 옛 기준 오답: 새 정답과 같은 답을 썼는지 알 수 없음(시험지 확인 필요)
//   unanswered      - 채점되지 않았거나 답을 안 씀: 바꾸지 않음
//   same_answer     - 옛/새 정답이 정규화 후 같음: 바꾸지 않음
function regradeItem(row, change) {
  const oldCorrect = row.is_correct === 1 || row.is_correct === '1' ? 1
    : row.is_correct === 0 || row.is_correct === '0' ? 0 : null;
  const base = {
    sessionId: row.session_id,
    orderNo: Number(row.order_no),
    packId: row.pack_id,
    studentId: row.student_id || null,
    oldCorrect,
    newCorrect: oldCorrect,
    changed: false
  };
  if (normalizeAnswer(change.oldAnswer) === normalizeAnswer(change.newAnswer)) {
    return { ...base, status: 'same_answer' };
  }
  const answer = normalizeAnswer(row.student_answer);
  const status = String(row.result_status || '').trim();
  if (oldCorrect === null || status === 'unchecked' || status === 'partial') {
    return { ...base, status: 'unanswered' };
  }
  if (answer) {
    const newCorrect = answer === normalizeAnswer(change.newAnswer) ? 1 : 0;
    return { ...base, status: 'regraded', newCorrect, changed: newCorrect !== oldCorrect };
  }
  if (oldCorrect === 1) {
    return { ...base, status: 'inferred_wrong', newCorrect: 0, changed: true };
  }
  return { ...base, status: 'needs_paper' };
}

function sessionScore(questionCount, wrongCount) {
  const count = Math.max(1, Number(questionCount) || 0);
  return Math.round(((count - wrongCount) / count) * 100);
}

// rows: assessment_result_items 행 배열, sessions: exam_sessions 행 배열(id, question_count, score)
function buildRegradePlan(changes, rows, sessions = []) {
  const changeByKey = new Map(changes.map(change => [changeKey(change.packId, change.no), change]));
  const sessionById = new Map((sessions || []).map(session => [String(session.id), session]));
  const wrongCountBySession = new Map();
  for (const row of rows || []) {
    const id = String(row.session_id);
    const isWrong = row.is_correct === 0 || row.is_correct === '0';
    wrongCountBySession.set(id, (wrongCountBySession.get(id) || 0) + (isWrong ? 1 : 0));
  }
  const items = [];
  const counts = { regraded: 0, inferred_wrong: 0, needs_paper: 0, unanswered: 0, same_answer: 0 };
  for (const row of rows || []) {
    const change = changeByKey.get(changeKey(row.pack_id, row.order_no));
    if (!change) continue;
    const result = regradeItem(row, change);
    counts[result.status] += 1;
    items.push(result);
  }
  const deltaBySession = new Map();
  for (const item of items) {
    if (!item.changed) continue;
    const delta = item.newCorrect === 0 ? 1 : -1; // 오답 수 변화
    deltaBySession.set(String(item.sessionId), (deltaBySession.get(String(item.sessionId)) || 0) + delta);
  }
  const sessionChanges = [];
  for (const [sessionId, wrongDelta] of deltaBySession) {
    const session = sessionById.get(sessionId) || {};
    const questionCount = Number(session.question_count) || rows.filter(row => String(row.session_id) === sessionId).length;
    const oldWrong = wrongCountBySession.get(sessionId) || 0;
    const newWrong = oldWrong + wrongDelta;
    sessionChanges.push({
      sessionId,
      questionCount,
      oldWrong,
      newWrong,
      oldScore: session.score ?? sessionScore(questionCount, oldWrong),
      newScore: sessionScore(questionCount, newWrong)
    });
  }
  sessionChanges.sort((a, b) => a.sessionId.localeCompare(b.sessionId));
  return { counts, items, changedItems: items.filter(item => item.changed), sessionChanges };
}

function sqlText(value) {
  return `'${String(value).replace(/'/g, "''")}'`;
}

// 적용용 SQL 초안. 각 UPDATE는 옛 값 조건을 걸어 두 번 돌려도 같은 결과가 되게 한다.
function buildApplySql(plan) {
  const lines = ['-- 재채점 SQL 초안: 원장 확인과 백업 뒤에만 적용한다.', 'BEGIN TRANSACTION;'];
  for (const item of plan.changedItems) {
    const status = item.newCorrect ? 'correct' : 'wrong';
    lines.push(`UPDATE assessment_result_items SET is_correct = ${item.newCorrect}, result_status = '${status}', updated_at = CURRENT_TIMESTAMP WHERE session_id = ${sqlText(item.sessionId)} AND order_no = ${item.orderNo} AND is_correct = ${item.oldCorrect};`);
    if (item.newCorrect === 0) {
      lines.push(`INSERT INTO wrong_answers (session_id, question_id, student_id) SELECT ${sqlText(item.sessionId)}, ${sqlText(String(item.orderNo))}, ${item.studentId ? sqlText(item.studentId) : 'NULL'} WHERE NOT EXISTS (SELECT 1 FROM wrong_answers WHERE session_id = ${sqlText(item.sessionId)} AND question_id = ${sqlText(String(item.orderNo))});`);
    } else {
      lines.push(`DELETE FROM wrong_answers WHERE session_id = ${sqlText(item.sessionId)} AND question_id = ${sqlText(String(item.orderNo))};`);
    }
  }
  for (const session of plan.sessionChanges) {
    lines.push(`UPDATE exam_sessions SET score = ${session.newScore}, updated_at = DATETIME('now') WHERE id = ${sqlText(session.sessionId)};`);
  }
  lines.push('COMMIT;');
  return lines.join('\n') + '\n';
}

function readJsonRows(file) {
  const parsed = JSON.parse(fs.readFileSync(file, 'utf8').replace(/^﻿/, ''));
  // wrangler d1 execute --json 출력([{results:[...]}])과 평범한 배열을 모두 받는다.
  if (Array.isArray(parsed) && parsed.length && Array.isArray(parsed[0]?.results)) {
    return parsed.flatMap(part => part.results);
  }
  return Array.isArray(parsed) ? parsed : (parsed.results || []);
}

function main(argv) {
  const args = {};
  for (let i = 0; i < argv.length; i++) {
    if (argv[i].startsWith('--')) args[argv[i].slice(2)] = argv[i + 1], i++;
  }
  if (!args.changes || !args.items || !args.out) {
    console.error('usage: node tools/assessment-regrade-preview.cjs --changes answer-changes.tsv --items result-items.json [--sessions sessions.json] --out preview.json [--sql apply.sql]');
    process.exit(2);
  }
  const changes = parseAnswerChangesTsv(fs.readFileSync(args.changes, 'utf8'));
  const rows = readJsonRows(args.items);
  const sessions = args.sessions ? readJsonRows(args.sessions) : [];
  const plan = buildRegradePlan(changes, rows, sessions);
  fs.writeFileSync(args.out, JSON.stringify(plan, null, 2) + '\n');
  if (args.sql) fs.writeFileSync(args.sql, buildApplySql(plan));
  console.log(JSON.stringify({ counts: plan.counts, changedItems: plan.changedItems.length, sessionsChanged: plan.sessionChanges.length }));
}

module.exports = { normalizeAnswer, parseAnswerChangesTsv, regradeItem, buildRegradePlan, buildApplySql, sessionScore };

if (require.main === module) main(process.argv.slice(2));
