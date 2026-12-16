// The issued / verified bridge, not a browser claim, owns UID, source and version.
// Keep the independent figure-zoom inbox and canonical correction flow unchanged.
import { sha256hex } from './admin-db.js';
import { jsonResponse } from './response.js';
import { figureReportDay, figureReportMinute } from './figure-reports.js';

const categories = ['answer', 'explanation', 'figure', 'notation', 'condition', 'similar_link', 'type'];
const moves = { open: ['review'], review: ['correction', 'dismissed'], correction: ['review', 'verified'],
  verified: ['review'], dismissed: ['review'] };
const encoder = new TextEncoder();
const digest = /^[0-9a-f]{64}$/;
const positive = value => Number.isSafeInteger(value) && value > 0;
const exact = (obj, keys) => obj && typeof obj === 'object' && !Array.isArray(obj) &&
  Object.keys(obj).length === keys.length && keys.every(key => Object.hasOwn(obj, key));
function reply(payload, status = 200) {
  const response = jsonResponse({ success: status === 200, ...payload }, status);
  response.headers.set('Cache-Control', 'private, no-store');
  return response;
}
const invalid = () => reply({ message: '문항 번호와 신고 항목을 확인해 주세요.' }, 400);
const denied = () => reply({ message: '이 작업을 할 권한이 없습니다.' }, 403);
const unavailable = () => reply({ code: 'FEATURE_UNAVAILABLE', message: '현재 문항 신고를 이용할 수 없습니다.' }, 503);
const missing = () => reply({ code: 'NO_VERIFIED_ISSUE', message: '신고할 수 있는 출제 문항인지 확인되지 않았습니다.' }, 409);
export const qualityConfigured = env => typeof env.QUESTION_REPORT_SECRET === 'string' && env.QUESTION_REPORT_SECRET.length >= 32;

// Separate a per-day rate key from a per-case idempotency key. Never use the
// low-entropy student PIN / session token or a backup API token for these keys.
async function pseudonym(env, ...parts) {
  const key = await crypto.subtle.importKey('raw', encoder.encode(env.QUESTION_REPORT_SECRET),
    { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  const bytes = await crypto.subtle.sign('HMAC', key, encoder.encode(JSON.stringify(parts)));
  return Array.from(new Uint8Array(bytes), n => n.toString(16).padStart(2, '0')).join('');
}

async function bodyOf(request) {
  if (Number(request.headers.get('content-length')) > 4096) return null;
  const input = await request.text();
  if (encoder.encode(input).byteLength > 4096) return null;
  try { return JSON.parse(input); } catch { return null; }
}

// Repeat the eligibility predicate inside INSERT so a cancellation, withdrawal,
// exclusion or class reassignment between the read and the write cannot slip in.
// Require the deployed lifecycle, visibility, recipient and live-session tables;
// no title matching, historical grades or inferred legacy links.
function eligible(actor) {
  const scope = actor.role === 'student' ? `
    AND a.student_hidden=0
    AND EXISTS (SELECT 1 FROM class_exam_assignment_recipients r
      WHERE r.assignment_id=a.id AND r.student_id=?)
    AND NOT EXISTS (SELECT 1 FROM class_exam_assignment_exclusions x
      WHERE x.assignment_id=a.id AND x.student_id=?)
    AND EXISTS (SELECT 1 FROM exam_sessions_live s
      WHERE s.grade_assignment_id=a.id AND s.student_id=? AND s.class_id=a.class_id)
    AND EXISTS (SELECT 1 FROM students st WHERE st.id=? AND st.status IN ('재원','active'))`
    : actor.role === 'teacher' ? `
    AND EXISTS (SELECT 1 FROM teacher_classes tc WHERE tc.class_id=a.class_id AND tc.teacher_id=?)` : '';
  return {
    sql: `FROM class_exam_assignments a JOIN class_exam_assignment_questions q ON q.assignment_id=a.id
      WHERE a.id=? AND q.order_no=? AND q.order_no<=a.question_count AND q.resolution_status='VERIFIED'
      AND a.cancelled_at IS NULL AND NOT EXISTS (SELECT 1 FROM class_exam_assignment_lifecycle_events e
        WHERE e.related_assignment_id=a.id AND e.operation='REPLACEMENT_ASSIGNMENT') ${scope}`,
    binds: Array(actor.role === 'student' ? 4 : actor.role === 'teacher' ? 1 : 0).fill(actor.id)
  };
}

async function submit(request, env, teacher, verifyStudent) {
  const body = await bodyOf(request);
  const fields = ['assignment_id', 'order_no', 'category'];
  let actor;
  if (request.headers.has('Authorization')) {
    if (!teacher?.id || !['admin', 'teacher'].includes(teacher.role) || request.headers.has('X-Student-Token')) return denied();
    if (!exact(body, fields)) return invalid();
    actor = teacher;
  } else {
    if (!exact(body, [...fields, 'student_id']) || typeof body.student_id !== 'string') return invalid();
    const verified = await verifyStudent(env, body.student_id, request.headers.get('X-Student-Token'));
    if (verified.error) return verified.error;
    actor = { role: 'student', id: verified.student.id };
  }
  const { assignment_id: id, order_no: order, category } = body;
  if (typeof id !== 'string' || !id || id.length > 160 || !positive(order) || order > 80 || !categories.includes(category)) return invalid();
  const { sql, binds } = eligible(actor);
  const row = await env.DB.prepare(`SELECT q.question_uid, q.source_archive_file, q.source_question_ordinal,
    q.source_fingerprint, COALESCE(q.metadata_hash,'') AS metadata_hash ${sql}`).bind(id, order, ...binds).first();
  if (!row || !/^qid_v1_[a-f0-9]{64}$/.test(row.question_uid) || !positive(row.source_question_ordinal) ||
      !digest.test(row.source_fingerprint) || (row.metadata_hash && !digest.test(row.metadata_hash)) ||
      !/^[^:\\?#\x00-\x1f]{1,360}\.js$/u.test(row.source_archive_file) ||
      row.source_archive_file.startsWith('/') || row.source_archive_file.includes('..')) return missing();

  const identity = [row.question_uid, row.source_archive_file, row.source_question_ordinal, row.source_fingerprint, row.metadata_hash];
  const key = await sha256hex(JSON.stringify([...identity, category]));
  const now = new Date(), day = figureReportDay(now);
  const namespace = actor.role === 'student' ? 'student' : 'staff';
  const reporter = await pseudonym(env, 'report', key, namespace, actor.id);
  const limit = await pseudonym(env, 'limit', day, namespace, actor.id);
  const write = await env.DB.prepare(`
    INSERT INTO question_quality_reports
      (case_key, reporter_key, limit_key, reported_day, reported_at, question_uid, source_archive_file,
       source_question_ordinal, source_fingerprint, metadata_hash, category)
    SELECT ?,?,?,?,?,q.question_uid,q.source_archive_file,q.source_question_ordinal,q.source_fingerprint,COALESCE(q.metadata_hash,''),?
    ${sql} AND q.question_uid=? AND q.source_archive_file=? AND q.source_question_ordinal=?
      AND q.source_fingerprint=? AND COALESCE(q.metadata_hash,'')=?
      AND (SELECT COUNT(*) FROM question_quality_reports WHERE limit_key=?)<20
      AND (SELECT COUNT(*) FROM question_quality_reports WHERE reported_day=?)<2000
    ON CONFLICT(case_key,reporter_key) DO NOTHING`)
    .bind(key, reporter, limit, day, figureReportMinute(now), category, id, order, ...binds, ...identity, limit, day).run();
  if (write.meta.changes > 0) return reply({ duplicate: false });
  const state = await env.DB.prepare(`SELECT
    EXISTS(SELECT 1 FROM question_quality_reports WHERE case_key=? AND reporter_key=?) AS duplicate,
    (SELECT COUNT(*) FROM question_quality_reports WHERE limit_key=?)>=20 OR
    (SELECT COUNT(*) FROM question_quality_reports WHERE reported_day=?)>=2000 AS capped`)
    .bind(key, reporter, limit, day).first();
  if (state.duplicate) return reply({ duplicate: true });
  return state.capped ? reply({ message: '오늘은 더 보낼 수 없어요.' }, 429) : missing();
}

async function list(env, url) {
  const filter = url.searchParams.get('state') || 'open';
  const before = Number(url.searchParams.get('before') || Number.MAX_SAFE_INTEGER);
  if (!Object.hasOwn(moves, filter) || !positive(before)) return invalid();
  const { results } = await env.DB.prepare(`SELECT c.id, c.state, c.revision, c.reports, c.last_report_at,
      r.question_uid, r.source_archive_file, r.source_question_ordinal, r.source_fingerprint, r.metadata_hash, r.category,
      e.review_commit, e.occurred_at AS reviewed_at
    FROM question_quality_cases c JOIN question_quality_reports r ON r.id=c.id
    LEFT JOIN question_quality_events e ON e.case_id=c.id AND e.revision=c.revision
    WHERE c.state=? AND c.id<? ORDER BY c.id DESC LIMIT 31`).bind(filter, before).all();
  return reply({ rows: results.slice(0, 30), before: results.length > 30 ? results[29].id : null });
}

async function transition(request, env, teacher) {
  const obj = await bodyOf(request);
  if (!exact(obj, ['case_id', 'revision', 'previous', 'next', 'review_commit']) ||
      !positive(obj.case_id) || !Number.isSafeInteger(obj.revision) || obj.revision < 0 ||
      typeof obj.previous !== 'string' || !Object.hasOwn(moves, obj.previous) || !moves[obj.previous].includes(obj.next) ||
      typeof obj.review_commit !== 'string' ||
      (obj.next === 'verified' ? !/^[a-f0-9]{40}$/.test(obj.review_commit) : Boolean(obj.review_commit))) {
    return reply({ message: '처리 단계나 검수 커밋을 확인해 주세요.' }, 400);
  }
  const reviewer = await pseudonym(env, 'reviewer', obj.case_id, teacher.id);
  const result = await env.DB.prepare(`INSERT INTO question_quality_events
    (case_id, revision, previous, next, reviewer_key, review_commit, occurred_at)
    SELECT id,revision+1,state,?,?,?,? FROM question_quality_cases
    WHERE id=? AND state=? AND revision=?`)
    .bind(obj.next, reviewer, obj.review_commit, new Date().toISOString(), obj.case_id, obj.previous, obj.revision).run();
  if (!result.meta.changes) return reply({ message: '처리 상태가 바뀌었습니다. 목록을 새로 불러오세요.' }, 409);
  return reply({ state: obj.next, revision: obj.revision + 1 });
}

export async function handleQuestionQuality(request, env, teacher, path, url, verifyStudent) {
  if (!qualityConfigured(env)) return unavailable();
  try {
    // A table-only or interrupted rollout must not record an orphan report or
    // leave a transition unaudited. This check never runs on normal portal reads.
    const ready = await env.DB.prepare(`SELECT COUNT(*) n FROM sqlite_master
      WHERE (type='table' AND name IN ('question_quality_reports','question_quality_cases','question_quality_events'))
         OR (type='trigger' AND name IN ('qq_count','qq_transition','qq_event_update','qq_event_delete'))`).first();
    if (ready?.n !== 7) return unavailable();
    if (request.method === 'POST' && path.length === 3) return await submit(request, env, teacher, verifyStudent);
    // verifyAuth here is the real account, not the operations workspace projection.
    if (!teacher?.id || teacher.role !== 'admin' || (teacher.account_role && teacher.account_role !== 'admin') ||
        request.headers.has('X-Student-Token')) return denied();
    if (request.method === 'GET' && path.length === 3) return await list(env, url);
    if (request.method === 'POST' && path.length === 4 && path[3] === 'status') return await transition(request, env, teacher);
    return invalid();
  } catch {
    // Missing tables and transient reads fail closed; never run DDL or leak SQL.
    return unavailable();
  }
}
