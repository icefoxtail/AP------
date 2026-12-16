import { examReadTables } from '../helpers/exam-grading-schema.js';
import { readCounselGrowth } from '../helpers/counsel-growth.js';
import { canAccessClass, canAccessStudent, isStaffUser } from '../helpers/foundation-db.js';
import { jsonResponse } from '../helpers/response.js';

export const COUNSEL_DRAFT = 'archive_counsel_draft_v1';
export const COUNSEL_PUBLICATION = 'archive_counsel_publication_v1';
export const isCounselReportType = value => value === COUNSEL_DRAFT || value === COUNSEL_PUBLICATION;

const MAX_BYTES = 1_500_000;
const error = (status, code, message) => jsonResponse({ success: false, code, message }, status);
const conflict = () => error(409, 'conflict', '저장된 내용이 바뀌었습니다. 최신 내용을 다시 확인해 주세요.');
const invalid = () => error(400, 'invalid', '응시 정보 또는 상담 자료가 올바르지 않습니다.');
const object = value => value !== null && typeof value === 'object' && !Array.isArray(value);
const id = value => typeof value === 'string' && value.trim().length > 0 && value.length <= 180;
const number = value => Number.isInteger(value) && value >= 0 && value <= 300;
const memoText = value => typeof value === 'string' && value.length <= 180;
const fields = (row, keys) => object(row) && Object.keys(row).every(k => keys.includes(k));
const normalizedFile = file => String(file || '').trim().replace(/^\.?\//, '').replace(/^archive\//, '').replace(/^exams\//, '');

async function readBody(request) {
  if (Number(request.headers.get('Content-Length')) > MAX_BYTES) throw new RangeError();
  const reader = request.body?.getReader();
  if (!reader) return null;
  const decoder = new TextDecoder();
  let size = 0;
  let text = '';
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > MAX_BYTES) { await reader.cancel(); throw new RangeError(); }
      text += decoder.decode(value, { stream: true });
    }
    return JSON.parse(text + decoder.decode());
  } finally { reader.releaseLock(); }
}

// Published documents contain only data. The renderer uses numeric mark, count
// and difficulty values directly, so those fields must keep their concrete types.
function safeTree(value, depth = 0) {
  if (depth > 16) return false;
  if (Array.isArray(value)) return value.length <= 300 && value.every(item => safeTree(item, depth + 1));
  if (object(value)) return Object.entries(value).every(([key, item]) =>
    !['__proto__', 'constructor', 'prototype', 'html', 'innerHTML', 'outerHTML', 'content'].includes(key) &&
    !/[<>]/.test(key) && safeTree(item, depth + 1));
  if (typeof value === 'string') return value.length <= 8192 && !/<\/?[A-Za-z][\w:-]*(?:\s[^>]*|\/?)>/u.test(value);
  return value === null || typeof value === 'boolean' || Number.isFinite(value);
}

function validCounts(row, v2) {
  return object(row) && ['total', 'correct', 'wrong', 'unchecked'].every(key => number(row[key])) &&
    (!v2 || row.partial === undefined || number(row.partial)) &&
    row.correct + row.wrong + row.unchecked + (v2 ? row.partial ?? 0 : 0) === row.total;
}

function validScore(value, max = 100) {
  return value == null || (typeof value === 'number' && value >= 0 && value <= max);
}

function validProfile(row) {
  return row === null || (object(row) && number(row.total) && number(row.hard) &&
    Array.isArray(row.stages) && row.stages.length === 6 && row.stages.every(number) &&
    row.stages.reduce((sum, n) => sum + n, 0) === row.total && row.hard === row.stages[4] + row.stages[5]);
}

function validAppendix(rows) {
  return Array.isArray(rows) && rows.length > 0 && rows.every(row =>
    fields(row, ['no', 'difficulty', 'unit', 'type', 'correctRate']) &&
    (!Object.hasOwn(row, 'correctRate') || row.correctRate === null || (number(row.correctRate) && row.correctRate <= 100)) &&
    typeof row.no === 'string' && row.no.length > 0 &&
    typeof row.unit === 'string' && typeof row.type === 'string' &&
    (row.difficulty === null || (number(row.difficulty) && row.difficulty >= 1 && row.difficulty <= 5)));
}

function validSnapshot(s, source) {
  const v2 = s?.schema_version === 2;
  const outcomes = ['correct', 'wrong', 'unchecked', ...(v2 ? ['partial'] : [])];
  const gradingFields = ['score', 'scoring_status', 'earned_x100', 'missing_count', 'school_exam_score', 'school_exam_score_source'];
  const counts = row => validCounts(row, v2);
  if (!safeTree(s) || !fields(s, ['schema_version', 'group', 'entry', 'profiles', 'memo', 'appendix']) ||

      (!v2 && (s.schema_version !== 1 || source.scoring_status && source.scoring_status !== 'legacy')) || !memoText(s.memo) || !fields(s.group, ['file', 'title', 'year', 'kind', 'previousFile']) ||
      typeof s.group.title !== 'string' || s.group.file !== normalizedFile(source.archive_file) ||
      !fields(s.entry, ['session', 'pack', 'questions', 'marks', 'report', 'types', 'summary', 'next', 'parentCopyVersion']) ||
      (Object.hasOwn(s.entry, 'parentCopyVersion') && s.entry.parentCopyVersion !== 1)) return false;
  if (Object.hasOwn(s, 'appendix') &&
      (!/^(original|similar|types|textbooks)\//.test(s.group.file) || !validAppendix(s.appendix))) return false;
  const { session, pack, questions, marks, report, types, summary, next } = s.entry;
  if (!fields(session, ['id', 'studentId', 'name', 'date', 'archived', ...(v2 ? gradingFields : [])]) ||
      session.id !== source.session_id || session.studentId !== source.student_id || typeof session.name !== 'string' ||
      !fields(pack, ['assignment']) || !fields(pack.assignment, ['id', 'classId', 'file', 'className', 'date', 'count']) ||
      pack.assignment.id !== source.assignment_id || pack.assignment.classId !== source.class_id ||
      pack.assignment.file !== s.group.file || !number(pack.assignment.count) ||
      !Array.isArray(questions) || !Array.isArray(marks) || marks.length !== questions.length ||
      !marks.every(mark => outcomes.includes(mark)) ||
      !questions.every((q, i) => fields(q, ['no', 'questionUid', 'unit', 'difficulty', 'essay', 'problemTypeKey', 'type', 'method', 'sourceMatched']) &&
        q.no === i + 1 && (q.difficulty === null || (Number.isInteger(q.difficulty) && q.difficulty >= 1 && q.difficulty <= 5)))) return false;
  if (source.question_count && Number(source.question_count) !== questions.length) return false;
  if (v2 && (!validScore(session.score) || !validScore(session.school_exam_score, 1000) ||
      ![null, undefined, 'manual', 'ledger'].includes(session.school_exam_score_source) ||
      ![null, undefined, 'legacy', 'complete', 'provisional'].includes(session.scoring_status) ||
      (session.earned_x100 != null && (!Number.isInteger(session.earned_x100) || !validScore(session.earned_x100, 10000))) ||
      (session.missing_count != null && !number(session.missing_count)))) return false;
  if (v2 && ['complete', 'provisional'].includes(source.scoring_status) &&
      (session.scoring_status !== source.scoring_status || session.score !== source.score ||
       session.earned_x100 !== source.earned_x100 || session.missing_count !== source.missing_count ||
       session.missing_count !== marks.filter(mark => mark === 'unchecked').length)) return false;
  return typeof summary === 'string' && typeof next === 'string' &&
    Array.isArray(types) && types.every(t => object(t) && typeof t.label === 'string' && Array.isArray(t.nos) &&
      t.nos.every(n => Number.isInteger(n) && n > 0 && n <= questions.length)) &&
    counts(report?.totals) && report.totals.total === questions.length &&
    outcomes.every(mark => (report.totals[mark] ?? 0) === marks.filter(value => value === mark).length) &&
    Array.isArray(report.byLevel) && report.byLevel.length === 5 && report.byLevel.every((g, i) => counts(g) && g.key === i + 1) &&
    Array.isArray(report.byUnit?.groups) && report.byUnit.groups.every(counts) &&
    Array.isArray(report.levelByUnit?.rows) && report.levelByUnit.rows.every(r =>
      object(r) && [1, 2, 3, 4, 5].every(level => counts(r.cells?.[level]))) &&
    fields(s.profiles, ['current', 'previous']) && validProfile(s.profiles.current) && validProfile(s.profiles.previous);
}

const draftOf = row => row && { memo: row.final_message, version: JSON.parse(row.payload_json).version, updated_at: row.updated_at };
const publishedOf = row => ({ id: row.id, created_at: row.created_at, snapshot: JSON.parse(row.payload_json).snapshot });
const success = data => jsonResponse({ success: true, ...data });

function examPaths(file) {
  return [file, 'exams/' + file, 'archive/exams/' + file, './exams/' + file, './archive/exams/' + file, './' + file];
}

async function readAcademyRates(db, source, tables) {
  const file = normalizedFile(source.archive_file);
  if (!/^(original|similar|types|textbooks)\//.test(file) || !number(source.question_count) || !source.question_count) return [];
  const paths = examPaths(file);
  const marks = paths.map(() => '?').join(',');
  // Keep the latest explicit mark per student and problem. Return the rates only.
  const result = await db.prepare(`
    WITH ranked AS (
      SELECT i.order_no, i.result_status,
        ROW_NUMBER() OVER (
          PARTITION BY s.student_id, i.order_no ORDER BY s.exam_date DESC, s.created_at DESC, s.id DESC
        ) AS rank
      FROM ${tables.sessions} s
      JOIN class_exam_assignments a ON a.id=s.${tables.assignment} AND a.class_id=s.class_id
      JOIN ${tables.items} i ON i.session_id=s.id
      WHERE s.archive_file IN (${marks}) AND a.archive_file IN (${marks})
        AND a.question_count=? AND COALESCE(NULLIF(s.question_count,0),a.question_count)=a.question_count
        AND a.cancelled_at IS NULL AND i.order_no BETWEEN 1 AND a.question_count
        AND (i.source_archive_file IS NULL OR i.source_archive_file='' OR i.source_archive_file IN (${marks}))
        AND i.result_status IN ('correct','wrong','partial','unchecked')
        AND NOT EXISTS (SELECT 1 FROM class_exam_assignment_exclusions x WHERE x.assignment_id=a.id AND x.student_id=s.student_id)
        AND NOT EXISTS (SELECT 1 FROM class_exam_assignment_lifecycle_events e WHERE e.related_assignment_id=a.id AND e.operation='REPLACEMENT_ASSIGNMENT')
    )
    SELECT order_no AS ordinal, ROUND(100.0 * SUM(result_status='correct') / COUNT(*)) AS correct_rate
    FROM ranked WHERE rank=1 AND result_status <> 'unchecked' GROUP BY order_no ORDER BY order_no
  `).bind(...paths, ...paths, source.question_count, ...paths).all();
  return result.results || [];
}

async function readGradeAnalysis(db, assignmentId, teacher, env) {
  if (!id(assignmentId)) return invalid();
  const tables = await examReadTables(db);
  const schoolGrade = column => `REPLACE(REPLACE(REPLACE(TRIM(${column}), '학교',''), '학년',''), ' ','')`;
  const source = await db.prepare(`
    SELECT a.class_id, a.archive_file, a.question_count, ${schoolGrade('c.grade')} AS grade
    FROM class_exam_assignments a JOIN classes c ON c.id=a.class_id
    WHERE a.id=? AND a.cancelled_at IS NULL
  `).bind(assignmentId).first();
  if (!source) return error(404, 'not_found', '출제 회차를 찾을 수 없습니다.');
  if (!await canAccessClass(teacher, source.class_id, env)) return error(403, 'forbidden', '이 반의 출제 결과를 열 수 없습니다.');
  const file = normalizedFile(source.archive_file);
  const count = source.question_count;
  if (!/^[중고][123]$/u.test(source.grade) || !file || !number(count) || !count) return invalid();
  const mixed = file.startsWith('MIXED:');
  const paths = mixed ? [file] : examPaths(file);
  const placeholders = paths.map(() => '?').join(',');
  const result = await db.prepare(`
    WITH attempts AS (
      SELECT s.id, s.student_id, s.class_id, s.score, s.question_count,
        ${tables.ready ? 's.scoring_status' : "'legacy'"} AS scoring_status,
        ROW_NUMBER() OVER (
          PARTITION BY s.student_id ORDER BY s.exam_date DESC, s.created_at DESC, s.id DESC
        ) AS attempt_rank
      FROM class_exam_assignments a
      JOIN classes c ON c.id=a.class_id
      JOIN ${tables.sessions} s ON s.${tables.assignment}=a.id AND s.class_id=a.class_id
      LEFT JOIN students pupil ON pupil.id=s.student_id
      WHERE a.archive_file IN (${placeholders}) AND a.question_count=?
        AND CASE WHEN ${schoolGrade('pupil.grade')} GLOB '[중고][123]' THEN ${schoolGrade('pupil.grade')}
                 ELSE ${schoolGrade('c.grade')} END=?
        AND a.cancelled_at IS NULL AND COALESCE(NULLIF(s.question_count,0),a.question_count)=a.question_count
        AND NOT EXISTS (SELECT 1 FROM class_exam_assignment_exclusions x WHERE x.assignment_id=a.id AND x.student_id=s.student_id)
        AND NOT EXISTS (SELECT 1 FROM class_exam_assignment_lifecycle_events e WHERE e.related_assignment_id=a.id AND e.operation='REPLACEMENT_ASSIGNMENT')
    )
    SELECT s.class_id, s.score, s.question_count, s.scoring_status,
      (SELECT json_group_array(json_array(i.order_no,
        CASE WHEN ${mixed ? '1' : `COALESCE(i.source_archive_file,'')='' OR i.source_archive_file IN (${placeholders})`}
          THEN i.result_status ELSE 'unchecked' END))
       FROM ${tables.items} i WHERE i.session_id=s.id) AS items,
      (SELECT json_group_array(w.question_id) FROM ${tables.wrongs} w WHERE w.session_id=s.id${tables.ready ? " AND w.student_id=s.student_id" : ""}) AS wrongs
    FROM attempts s WHERE s.attempt_rank=1
  `).bind(...paths, count, source.grade, ...(mixed ? [] : paths)).all();
  const questions = Array.from({ length: count }, (_, index) => ({ no: index + 1, correct: 0, wrong: 0 }));
  const classes = new Set();
  let completeCount = 0;
  let correctSum = 0;
  let provisionalCount = 0;
  const officialScores = [];
  const rows = result.results || [];
  for (const row of rows) {
    classes.add(row.class_id);
    if (row.scoring_status === 'provisional') provisionalCount++;
    else if (row.score != null && String(row.score).trim() && Number.isFinite(Number(row.score))) officialScores.push(Number(row.score));
    const marks = new Map();
    const items = JSON.parse(row.items);
    for (const [ordinal, mark] of items) {
      const no = Number(ordinal);
      if (Number.isInteger(no) && no >= 1 && no <= count) marks.set(no, marks.has(no) ? 'unchecked' : mark);
    }
    if (!items.length) {
      const wrongs = JSON.parse(row.wrongs).map(value => String(value).trim().replace(/^q0*/i, ''));
      const wrong = new Set(wrongs.filter(value => /^\d+$/.test(value)).map(Number).filter(no => no >= 1 && no <= count));
      const complete = Number(row.question_count) === count && wrong.size === wrongs.length &&
        row.score != null && String(row.score).trim() !== '' && Number(row.score) === Math.round(100 * (count - wrong.size) / count);
      for (const { no } of questions) if (wrong.has(no) || complete) marks.set(no, wrong.has(no) ? 'wrong' : 'correct');
    }
    let correct = 0;
    let checked = 0;
    for (const { no } of questions) {
      const mark = marks.get(no);
      if (!['correct', 'wrong', 'partial'].includes(mark)) continue;
      const question = questions[no - 1];
      question[mark] = (question[mark] || 0) + 1;
      checked++;
      if (mark === 'correct') correct++;
    }
    if (checked === count) { completeCount++; correctSum += correct; }
  }
  return success({ grade: source.grade, classCount: classes.size, report: {
    students: rows.length, duplicateCount: 0, completeCount,
    ...(tables.ready ? { provisionalCount,
      averageScore: officialScores.length ? Math.round(100 * officialScores.reduce((total, score) => total + score, 0) / officialScores.length) / 100 : null
    } : {}),
    average: completeCount ? 100 * correctSum / (completeCount * count) : null, questions
  } });
}

export async function handleCounselReports(request, env, teacher, path, url) {
  if (!teacher) return error(401, 'unauthorized', '로그인이 필요합니다.');
  if (!isStaffUser(teacher)) return error(403, 'forbidden', '교사 권한이 필요합니다.');
  const action = path[2];
  const get = request.method === 'GET';
  if (get && action === 'grade-analysis' && !path[3]) {
    return readGradeAnalysis(env.DB, url.searchParams.get('assignment_id'), teacher, env);
  }
  if (!(get && (((!action || action === 'academy-rates' || action === 'growth') && !path[3]) || (action === 'published' && path[3] && !path[4]))) &&
      !(request.method === 'POST' && ['draft', 'publish'].includes(action) && !path[3])) {
    return error(405, 'method', '지원하지 않는 요청입니다.');
  }
  let body;
  try { body = get ? Object.fromEntries(url.searchParams) : await readBody(request); }
  catch (e) { return e instanceof RangeError ? error(413, 'too_large', '상담 자료의 크기를 줄여 주세요.') : invalid(); }
  if (!object(body) || ![body.session_id, body.assignment_id, body.student_id].every(id)) return invalid();
  const db = env.DB;
  const tables = await examReadTables(db);
  const source = await db.prepare(`
    SELECT ${action === 'growth' ? 'a.exam_date,' : ''} s.id AS session_id, s.student_id, a.id AS assignment_id, s.class_id, a.archive_file, a.question_count, a.cancelled_at,
      ${tables.ready ? 'live.id AS live_id, live.scoring_status, live.score, live.earned_x100, live.missing_count, live.result_hash,' : 's.id AS live_id,'}
      EXISTS (SELECT 1 FROM class_exam_assignment_exclusions x WHERE x.assignment_id=a.id AND x.student_id=s.student_id)
      OR EXISTS (SELECT 1 FROM class_exam_assignment_lifecycle_events e WHERE e.related_assignment_id=a.id
                 AND e.operation='REPLACEMENT_ASSIGNMENT') AS review_only
    FROM ${tables.history} s JOIN class_exam_assignments a ON a.id=${tables.historyAssignment('s')} AND a.class_id=s.class_id
    ${tables.ready ? `LEFT JOIN ${tables.sessions} live ON live.id=s.id AND live.student_id=s.student_id AND live.${tables.assignment}=a.id` : ''}
    WHERE s.id=? AND a.id=? AND s.student_id=?
  `).bind(body.session_id, body.assignment_id, body.student_id).first();
  if (!source) return error(404, 'not_found', '응시를 찾을 수 없습니다.');
  if (!await canAccessClass(teacher, source.class_id, env)) return error(403, 'forbidden', '이 반의 상담 기록을 열 수 없습니다.');
  if (get && action === 'growth') {
    if (!source.live_id || source.cancelled_at || source.review_only ||
        !await canAccessStudent(teacher, source.student_id, env)) {
      return error(403, 'forbidden', '현재 담당 학생의 유효한 응시만 비교할 수 있습니다.');
    }
    const growth = await readCounselGrowth(db, source, tables);
    if (!growth) return error(409, 'growth_unavailable', '출제일 또는 현재 응시를 확인하지 못했습니다.');
    const response = success({ growth });
    response.headers.set('Cache-Control', 'private, no-store');
    return response;
  }
  if (get && action === 'academy-rates') {
    if (!source.live_id) return error(404, 'not_found', '현재 응시를 찾을 수 없습니다.');
    return success({ rates: await readAcademyRates(db, source, tables) });
  }
  const identity = [source.session_id, source.assignment_id, source.student_id, source.class_id];
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(JSON.stringify(identity)));
  const prefix = 'counsel_' + Array.from(new Uint8Array(digest), n => n.toString(16).padStart(2, '0')).join('') + '_';
  const draftId = prefix + 'draft';
  const readRecord = (key, type) => db.prepare(`SELECT * FROM student_report_archives
    WHERE id=? AND student_id=? AND system_type='apmath' AND report_type=?`).bind(key, source.student_id, type).first();
  if (get && action === 'published') {
    if (!path[3].startsWith(prefix + 'pub_')) return error(404, 'not_found', '발행본을 찾을 수 없습니다.');
    const row = await readRecord(path[3], COUNSEL_PUBLICATION);
    return row ? success({ published: publishedOf(row) }) : error(404, 'not_found', '발행본을 찾을 수 없습니다.');
  }
  if (get) {
    const draft = source.live_id ? await readRecord(draftId, COUNSEL_DRAFT) : null;
    const list = await db.prepare(`SELECT id,created_at FROM student_report_archives
      WHERE system_type='apmath' AND student_id=? AND report_type=? AND substr(id,1,?)=?
      ORDER BY created_at DESC,id DESC`).bind(source.student_id, COUNSEL_PUBLICATION, prefix.length, prefix).all();
    return success({ draft: draftOf(draft), published: list.results || [] });
  }
  const readOnly = !source.live_id || source.cancelled_at || source.review_only;
  const reviewOnlyError = () => error(403, 'review_only', '열람용 응시는 수정할 수 없습니다.');
  const liveGuard = `EXISTS (SELECT 1 FROM ${tables.sessions} current
    WHERE current.id=? AND current.student_id=? AND current.${tables.assignment}=?)`;
  const liveBinds = [source.session_id, source.student_id, source.assignment_id];
  const version = body.expected_version;
  if (!Number.isSafeInteger(version) || version < 0) return invalid();
  const timestamp = new Date().toISOString();
  if (action === 'draft') {
    if (readOnly) return reviewOnlyError();
    if (!memoText(body.memo)) return invalid();
    const payload = JSON.stringify({ version: version + 1 });
    let row;
    if (version === 0) {
      row = await db.prepare(`INSERT INTO student_report_archives
        (id,system_type,student_id,report_type,title,payload_json,final_message,created_by,created_at,updated_at)
        SELECT ?,'apmath',?,?,'상담 초안',?,?,?,?,? WHERE ${liveGuard} ON CONFLICT(id) DO NOTHING RETURNING *
      `).bind(draftId, source.student_id, COUNSEL_DRAFT, payload, body.memo, teacher.id, timestamp, timestamp, ...liveBinds).first();
    } else {
      row = await db.prepare(`UPDATE student_report_archives SET payload_json=?,final_message=?,updated_at=?
        WHERE id=? AND system_type='apmath' AND student_id=? AND report_type=? AND json_extract(payload_json,'$.version')=?
        AND final_message<>? AND ${liveGuard} RETURNING *
      `).bind(payload, body.memo, timestamp, draftId, source.student_id, COUNSEL_DRAFT, version, body.memo, ...liveBinds).first();
    }
    row ||= await readRecord(draftId, COUNSEL_DRAFT);
    const draft = draftOf(row);
    return draft && draft.memo === body.memo && [version, version + 1].includes(draft.version) ? success({ draft }) : conflict();
  }
  if (!version || !/^[A-Za-z0-9_-]{12,80}$/.test(typeof body.request_id === 'string' ? body.request_id : '')) return invalid();
  const pubId = prefix + 'pub_' + body.request_id;
  const payload = JSON.stringify({ version, snapshot: body.snapshot });
  // Replaying a committed publication is a read of its immutable snapshot.
  // Class authorization above still applies after the source changes.
  const existing = await readRecord(pubId, COUNSEL_PUBLICATION);
  if (existing) return existing.payload_json === payload ? success({ published: publishedOf(existing) }) : conflict();
  if (readOnly) return reviewOnlyError();
  if (!validSnapshot(body.snapshot, source)) return invalid();
  const managed = source.scoring_status === 'complete' || source.scoring_status === 'provisional';
  if (managed) {
    const recorded = await db.prepare(`SELECT order_no, result_status FROM ${tables.items}
      WHERE session_id=? AND student_id=? ORDER BY order_no`).bind(source.session_id, source.student_id).all();
    const marks = body.snapshot.entry.marks;
    if (recorded.results.length !== marks.length ||
        recorded.results.some((row, index) => row.order_no !== index + 1 || row.result_status !== marks[index])) return conflict();
  }
  // The draft check and insertion share a single SQLite statement, even when
  // another teacher saves between the request's initial read and publication.
  const inserted = await db.prepare(`INSERT INTO student_report_archives
    (id,system_type,student_id,report_type,title,payload_json,final_message,created_by,created_at,updated_at)
    SELECT ?,'apmath',?,?,?, ?,?,?,?,? FROM student_report_archives
    WHERE id=? AND system_type='apmath' AND student_id=? AND report_type=? AND json_extract(payload_json,'$.version')=?
    AND final_message=? AND ${liveGuard}
    ${managed ? `AND EXISTS (SELECT 1 FROM ${tables.sessions} scored WHERE scored.id=? AND scored.result_hash IS ?)` : ''}
    ON CONFLICT(id) DO NOTHING RETURNING *
  `).bind(pubId, source.student_id, COUNSEL_PUBLICATION, body.snapshot.group.title, payload, body.snapshot.entry.summary,
    teacher.id, timestamp, timestamp, draftId, source.student_id, COUNSEL_DRAFT, version, body.snapshot.memo, ...liveBinds, ...(managed ? [source.session_id, source.result_hash] : [])).first();
  const row = inserted || await readRecord(pubId, COUNSEL_PUBLICATION);
  return row?.payload_json === payload ? success({ published: publishedOf(row) }) : conflict();
}
