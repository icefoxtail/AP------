import { jsonResponse } from './response.js';

const TABLE = 'student_exam_practice_rounds';
const KEY = 'student_id = ? AND assignment_id = ?';
const MAX_BODY = 64 * 1024;
const result = body => jsonResponse({ success: true, ...body });
const reject = (message, status, code) => jsonResponse({ success: false, message, code }, status);

export async function readExamPracticeBody(request) {
  if (!request.body || Number(request.headers.get('content-length')) > MAX_BODY) return null;
  const reader = request.body.getReader();
  const decoder = new TextDecoder();
  let bytes = 0;
  let text = '';
  try {
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      bytes += value.byteLength;
      if (bytes > MAX_BODY) { await reader.cancel(); return null; }
      text += decoder.decode(value, { stream: true });
    }
    const body = JSON.parse(text + decoder.decode());
    return body && typeof body === 'object' && !Array.isArray(body) ? body : null;
  } catch {
    return null;
  } finally {
    reader.releaseLock();
  }
}

function normalizeItems(items, count) {
  if (!Array.isArray(items) || items.length > count) return null;
  const seen = new Set();
  const normalized = [];
  for (const item of items) {
    const { no, r, p } = item || {};
    if (!Number.isInteger(no) || no < 1 || no > count || seen.has(no) ||
        !['c', 'w', 'u'].includes(r) || (p != null && (typeof p !== 'string' || p.length > 24))) return null;
    seen.add(no);
    normalized.push({ no, r, p: p ?? null });
  }
  return normalized.sort((a, b) => a.no - b.no);
}

function roundDetails(row) {
  if (!row) return null;
  return {
    number: row.round_no,
    count: row.question_count,
    version: row.version,
    completedAt: row.completed_at,
    items: JSON.parse(row.items_json)
  };
}

export async function respondExamPractice(env, { studentId, assignmentId, count, body, before }) {
  const table = await env.DB.prepare("SELECT name FROM sqlite_master WHERE type = 'table' AND name = ?").bind(TABLE).first();
  if (!table) return reject('전체 복습 기록을 아직 저장할 수 없습니다.', 503, 'FEATURE_UNAVAILABLE');
  const db = env.DB;
  const key = [studentId, assignmentId];
  const loadRound = number => db.prepare(`SELECT * FROM ${TABLE} WHERE ${KEY} AND round_no = ?`).bind(...key, number).first();
  if (!body) {
    const cursor = before == null ? null : Number(before);
    if (cursor !== null && (!Number.isSafeInteger(cursor) || cursor < 1)) return reject('연습 회차를 확인해 주세요.', 400);
    const [active, history] = await db.batch([
      db.prepare(`SELECT * FROM ${TABLE} WHERE ${KEY} AND completed_at IS NULL`).bind(...key),
      db.prepare(`SELECT round_no AS number, question_count AS count, correct_count AS correct, completed_at AS completedAt
        FROM ${TABLE} WHERE ${KEY} AND completed_at IS NOT NULL ${cursor === null ? '' : 'AND round_no < ?'}
        ORDER BY round_no DESC LIMIT 21`).bind(...key, ...(cursor === null ? [] : [cursor])),
    ]);
    const rows = history.results || [];
    return result({ active: roundDetails(active.results?.[0]), history: rows.slice(0, 20), nextBefore: rows.length > 20 ? rows[19].number : null });
  }

  const { action, round, version } = body;
  if (!Number.isSafeInteger(round) || round < 1) return reject('연습 회차를 확인해 주세요.', 400);
  if (action === 'start') {
    await db.prepare(`INSERT INTO ${TABLE} (student_id, assignment_id, round_no, question_count)
      SELECT ?, ?, ?, ? WHERE ? = COALESCE((SELECT MAX(round_no) + 1 FROM ${TABLE} WHERE ${KEY}), 1)
      ON CONFLICT DO NOTHING`).bind(...key, round, count, round, ...key).run();
    const row = await loadRound(round);
    if (!row) return reject('진행 중인 연습을 다시 확인해 주세요.', 409, 'ROUND_CONFLICT');
    return result({ round: roundDetails(row) });
  }
  if (!['save', 'finish'].includes(action) || !Number.isSafeInteger(version) || version < 0)
    return reject('연습 저장 요청을 확인해 주세요.', 400);
  const row = await loadRound(round);
  if (!row) return reject('연습 회차를 찾을 수 없습니다.', 404);
  if (row.question_count !== count) return reject('시험지 구성이 바뀌었습니다. 문의해 주세요.', 409);
  const items = normalizeItems(body.items, row.question_count);
  const finished = action === 'finish';
  if (!items || (finished && items.length !== row.question_count)) return reject('모든 문항의 답을 확인해 주세요.', 400);
  const json = JSON.stringify(items);
  const matchesFinished = current => Boolean(finished && current?.completed_at && current.items_json === json);
  const conflict = () => reject('다른 기기에서 연습 내용이 바뀌었습니다. 최신 기록을 확인해 주세요.', 409, 'ROUND_CONFLICT');
  if (row.completed_at) return matchesFinished(row) ? result({ round: roundDetails(row) }) : conflict();
  if (!finished && json === row.items_json) return result({ round: roundDetails(row) });
  const saved = await db.prepare(`UPDATE ${TABLE} SET items_json = ?, version = version + 1,
      correct_count = ?, completed_at = CASE WHEN ? THEN CURRENT_TIMESTAMP ELSE NULL END, updated_at = CURRENT_TIMESTAMP
      WHERE ${KEY} AND round_no = ? AND version = ? AND completed_at IS NULL
      RETURNING *`).bind(json, finished ? items.filter(item => item.r === 'c').length : null, finished ? 1 : 0,
    ...key, round, version).first();
  if (saved) return result({ round: roundDetails(saved) });
  const latest = finished ? await loadRound(round) : null;
  return matchesFinished(latest) ? result({ round: roundDetails(latest) }) : conflict();
}
