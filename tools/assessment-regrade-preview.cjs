#!/usr/bin/env node
'use strict';
// 평가 팩 정답 변경(#3625) 재채점 미리 보기 도구.
// 입력: 정답 변경 TSV + 운영에서 읽기 전용 SELECT로 내보낸 결과 행 JSON.
// 출력: 문항별 판정과 근거가 충분한 세션의 점수 미리 보기(JSON).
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
  for (const name of ['packId', 'no', 'oldAnswer', 'newAnswer', 'stemChoicesUnchanged']) {
    if (col(name) < 0) throw new Error(`answer-changes TSV missing column: ${name}`);
  }
  const seen = new Set();
  return lines.slice(1).map((line, index) => {
    const cells = line.split('\t');
    const change = {
      packId: String(cells[col('packId')] || '').trim(),
      no: Number(cells[col('no')]),
      oldAnswer: cells[col('oldAnswer')] || '',
      newAnswer: cells[col('newAnswer')] || '',
      sameQuestionAndChoices: cells[col('stemChoicesUnchanged')]?.trim() === 'Y'
    };
    const key = changeKey(change.packId, change.no);
    if (!change.packId || !Number.isSafeInteger(change.no) || change.no < 1 ||
        !normalizeAnswer(change.oldAnswer) || !normalizeAnswer(change.newAnswer) || seen.has(key)) {
      throw new Error(`invalid or duplicate answer change at TSV row ${index + 2}`);
    }
    seen.add(key);
    return change;
  });
}

function changeKey(packId, no) {
  return `${String(packId || '').trim()}#${Number(no)}`;
}

function readCorrect(value) {
  if (value === 1 || value === '1') return 1;
  if (value === 0 || value === '0') return 0;
  return null;
}

// 결과 행 하나를 새 정답으로 다시 판정한다.
// 반환 status:
//   regraded        - 학생 답(student_answer)이 있어 새 정답과 직접 비교함
//   inferred_wrong  - 학생 답은 없지만 옛 정답 기준 '정답'이었다 → 학생 답 = 옛 정답 → 새 기준 오답
//   needs_paper     - 학생 답 없음 + 옛 기준 오답: 새 정답과 같은 답을 썼는지 알 수 없음(시험지 확인 필요)
//   unanswered      - 채점되지 않았거나 답을 안 씀: 바꾸지 않음
//   same_answer     - 옛/새 정답이 정규화 후 같음: 바꾸지 않음
//   needs_review    - 발문·보기가 동일하다는 근거가 없거나 기존 정오와 기록이 모순됨
function regradeItem(row, change) {
  const oldCorrect = readCorrect(row.is_correct);
  const base = {
    sessionId: row.session_id,
    orderNo: Number(row.order_no),
    packId: row.pack_id,
    studentId: row.student_id || null,
    oldCorrect,
    newCorrect: oldCorrect,
    changed: false
  };
  if (!change.sameQuestionAndChoices) {
    return { ...base, status: 'needs_review', reason: 'question_or_choices_not_confirmed' };
  }
  const oldAnswer = normalizeAnswer(change.oldAnswer);
  const newAnswer = normalizeAnswer(change.newAnswer);
  if (oldAnswer === newAnswer) {
    return { ...base, status: 'same_answer' };
  }
  const answer = normalizeAnswer(row.student_answer);
  const status = String(row.result_status || '').trim();
  if (oldCorrect === null || status === 'unchecked' || status === 'partial') {
    return { ...base, status: 'unanswered' };
  }
  if (status !== (oldCorrect ? 'correct' : 'wrong') || (answer && Number(answer === oldAnswer) !== oldCorrect)) {
    return { ...base, status: 'needs_review', reason: 'stored_grade_inconsistent' };
  }
  if (answer) {
    const newCorrect = Number(answer === newAnswer);
    return { ...base, status: 'regraded', newCorrect, changed: newCorrect !== oldCorrect };
  }
  if (oldCorrect === 1) {
    return { ...base, status: 'inferred_wrong', newCorrect: 0, changed: true };
  }
  return { ...base, status: 'needs_paper' };
}

function sessionScore(questionCount, wrongCount) {
  return Math.round(((questionCount - wrongCount) / questionCount) * 100);
}

function groupBySession(rows, idOf) {
  const grouped = new Map();
  for (const row of rows) {
    const id = String(idOf(row) ?? '');
    if (!id.trim()) throw new Error('missing session id in input');
    if (!grouped.has(id)) grouped.set(id, []);
    grouped.get(id).push(row);
  }
  return grouped;
}

function projectSession(sessionId, sessionRows, rows, items) {
  const session = sessionRows.length === 1 ? sessionRows[0] : null;
  const questionCount = Number(session?.question_count);
  const oldScore = session?.score == null || String(session.score).trim() === '' ? null : Number(session.score);
  const review = reason => ({ sessionId, status: 'needs_review', reason, oldScore, newScore: null });
  if (!session) return review('missing_or_duplicate_session');
  if (!Number.isSafeInteger(questionCount) || questionCount < 1 || rows.length !== questionCount) {
    return review('incomplete_result_snapshot');
  }
  const orderNos = new Set();
  let oldWrong = 0;
  for (const row of rows) {
    const order = Number(row.order_no);
    const correct = readCorrect(row.is_correct);
    if (!Number.isSafeInteger(order) || order < 1 || order > questionCount || orderNos.has(order) ||
        correct === null || row.result_status !== (correct ? 'correct' : 'wrong')) {
      return review('incomplete_result_snapshot');
    }
    orderNos.add(order);
    oldWrong += Number(correct === 0);
  }
  if (oldScore !== sessionScore(questionCount, oldWrong)) return review('stored_score_mismatch');
  if (items.some(item => ['needs_review', 'needs_paper', 'unanswered'].includes(item.status))) {
    return review('item_review_required');
  }
  const wrongDelta = items.reduce((delta, item) => delta + (item.changed ? item.oldCorrect - item.newCorrect : 0), 0);
  const newWrong = oldWrong + wrongDelta;
  return { sessionId, status: 'projected', questionCount, oldWrong, newWrong, oldScore, newScore: sessionScore(questionCount, newWrong) };
}

// rows: assessment_result_items 행 배열, sessions: exam_sessions 행 배열(id, question_count, score)
function buildRegradePlan(changes, rows, sessions = []) {
  const changeByKey = new Map(changes.map(change => [changeKey(change.packId, change.no), change]));
  const sessionsById = groupBySession(sessions, session => session.id);
  const rowsBySession = groupBySession(rows, row => row.session_id);
  const items = [];
  const counts = { regraded: 0, inferred_wrong: 0, needs_paper: 0, unanswered: 0, same_answer: 0, needs_review: 0 };
  for (const row of rows) {
    const change = changeByKey.get(changeKey(row.pack_id, row.order_no));
    if (!change) continue;
    const result = regradeItem(row, change);
    counts[result.status] += 1;
    items.push(result);
  }
  const affectedItems = items.filter(item => item.changed || ['needs_review', 'needs_paper', 'unanswered'].includes(item.status));
  const sessionChanges = [];
  for (const [sessionId, sessionItems] of groupBySession(affectedItems, item => item.sessionId)) {
    sessionChanges.push(projectSession(sessionId, sessionsById.get(sessionId) || [], rowsBySession.get(sessionId), sessionItems));
  }
  sessionChanges.sort((a, b) => a.sessionId.localeCompare(b.sessionId));
  return { counts, items, changedItems: items.filter(item => item.changed), sessionChanges };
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
  for (let i = 0; i < argv.length; i += 2) {
    const option = argv[i].slice(2);
    if (!['--changes', '--items', '--sessions', '--out'].includes(argv[i]) || !argv[i + 1] || argv[i + 1].startsWith('--')) {
      console.error(`invalid preview option: ${argv[i]}`);
      process.exit(2);
    }
    args[option] = argv[i + 1];
  }
  if (!args.changes || !args.items || !args.out) {
    console.error('usage: node tools/assessment-regrade-preview.cjs --changes answer-changes.tsv --items result-items.json [--sessions sessions.json] --out preview.json');
    process.exit(2);
  }
  const changes = parseAnswerChangesTsv(fs.readFileSync(args.changes, 'utf8'));
  const rows = readJsonRows(args.items);
  const sessions = args.sessions ? readJsonRows(args.sessions) : [];
  const plan = buildRegradePlan(changes, rows, sessions);
  fs.writeFileSync(args.out, JSON.stringify(plan, null, 2) + '\n');
  console.log(JSON.stringify({ counts: plan.counts, changedItems: plan.changedItems.length,
    sessionsProjected: plan.sessionChanges.filter(session => session.status === 'projected').length,
    sessionsNeedingReview: plan.sessionChanges.filter(session => session.status === 'needs_review').length }));
}

module.exports = { normalizeAnswer, parseAnswerChangesTsv, regradeItem, buildRegradePlan, sessionScore };

if (require.main === module) main(process.argv.slice(2));
