import { examReadTables } from './helpers/exam-grading-schema.js';
/**
 * AP Math OS v26.1.2 [IRONCLAD - Phase 4/5 FINAL RECOVERY]
 * Cloudflare Worker 통합 API 엔진 - 절대 축약 없음, 모든 기존 API 복구 완료본
 * Phase 4/5 Add-on: class_textbooks / class_daily_records / class_daily_progress API 추가
 * Planner Add-on: student_plans / planner_feedback API 추가
 */

import { handleEnrollments } from './routes/enrollments.js';
import { classMembershipSql } from './helpers/elementary.js';
import { handleClassTimeSlots } from './routes/class-time-slots.js';
import { handleTimetableConflicts } from './routes/timetable-conflicts.js';
import { handleTimetableVersions, runScheduledTimetableActivation } from './routes/timetable-versions.js';
import { handleTimetableMonths, saveCurrentMonthTimetableArchive } from './routes/timetable-months.js';
import { handleFoundationSync } from './routes/foundation-sync.js';
import { handleBillingFoundation } from './routes/billing-foundation.js';
import { handleBillingAccountingFoundation } from './routes/billing-accounting-foundation.js';
import { handleParentFoundation } from './routes/parent-foundation.js';
import { handleFoundationLogs } from './routes/foundation-logs.js';
import { handleStudents } from './routes/students.js';
import { handleClasses } from './routes/classes.js';
import { handleTeachers } from './routes/teachers.js';
import { handleAttendanceHomework } from './routes/attendance-homework.js';
import { handleStudentRecordTrash } from './routes/student-record-trash.js';
import { readStaffPublicHolidays, refreshPublicHolidayCalendars } from './helpers/public-holidays.js';
import { handleCounselReports } from './routes/counsel-reports.js';
import { handleExams } from './routes/exams.js';
import { handleAssignmentAnswerPolicy } from './routes/assignment-answer-policy.js';
import { handleExamGrading } from './routes/exam-grading.js';
import { autoCompleteExpiredOperationMemos, handleOperations } from './routes/operations.js';
import { getClassProgressInitialData, handleClassDaily } from './routes/class-daily.js';
import { qualityConfigured } from './helpers/question-quality.js';
import { handleStudentPortal } from './routes/student-portal.js';
import { handleReportsAi } from './routes/reports-ai.js';
import { handleCheckOmr } from './routes/check-omr.js';
import { handleHomeworkPhoto } from './routes/homework-photo.js';
import { handlePlanner } from './routes/planner.js';
import { handleAuth } from './routes/auth.js';
import { handleStudyMaterialWrongs } from './routes/study-material-wrongs.js';
import { handleWrongClinics } from './routes/wrong-clinics.js';
import { handleOnboarding } from './routes/onboarding.js';
import { handleEie } from './routes/eie.js';
import { handleBackdoor } from './routes/backdoor.js';
import { handleClinicRepeat } from './routes/clinic-repeat.js';
import { APMS_WORKSPACE_HEADER, requestsOperationsWorkspace, resolveApmathWorkspaceTeacher } from './helpers/apmath-permissions.js';

const DEFAULT_ALLOWED_ORIGINS = ['https://icefoxtail.github.io'];

const headers = {
  'Content-Type': 'application/json',
  'Access-Control-Allow-Origin': DEFAULT_ALLOWED_ORIGINS[0],
  'Access-Control-Allow-Methods': 'GET, POST, PUT, PATCH, DELETE, OPTIONS',
  'Access-Control-Allow-Headers': `Content-Type, Authorization, X-Student-Token, X-Archive2-Contract, ${APMS_WORKSPACE_HEADER}`
};

// 요청 Origin이 허용 목록(env.ALLOWED_ORIGINS 콤마 구분 또는 기본값) 또는 localhost일 때만 해당 Origin을 반환한다.
function resolveAllowedOrigin(request, env) {
  const origin = request.headers.get('Origin') || '';
  const configured = String(env?.ALLOWED_ORIGINS || '').split(',').map(s => s.trim()).filter(Boolean);
  const allowList = configured.length ? configured : DEFAULT_ALLOWED_ORIGINS;
  if (allowList.includes(origin)) return origin;
  if (/^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin)) return origin;
  return allowList[0];
}

function withCorsOrigin(response, request, env) {
  const newHeaders = new Headers(response.headers);
  newHeaders.set('Access-Control-Allow-Origin', resolveAllowedOrigin(request, env));
  newHeaders.append('Vary', 'Origin');
  if (requestsOperationsWorkspace(request)) newHeaders.set('Cache-Control', 'no-store');
  return new Response(response.body, { status: response.status, statusText: response.statusText, headers: newHeaders });
}

function normalizeApStudentStatus(value) {
  const raw = String(value || '').trim();
  if (!raw) return '재원';
  if (raw === '제적' || raw === '퇴원' || raw === 'withdrawn' || raw === 'withdraw') return '퇴원';
  if (raw === '숨김' || raw === 'hidden') return '숨김';
  if (raw === '휴원' || raw === 'paused') return '휴원';
  if (raw === '재원' || raw === 'active') return '재원';
  return raw;
}

function normalizeApStudentRows(rows) {
  return (Array.isArray(rows) ? rows : []).map(row => (
    row && typeof row === 'object' ? { ...row, status: normalizeApStudentStatus(row.status) } : row
  ));
}

function normalizeInitialDataArchiveFile(raw) {
  let path = String(raw || '').trim();
  if (!path) return '';
  path = path.replace(/^\.\//, '').replace(/^\//, '');
  if (!path.endsWith('.js')) path += '.js';
  return path;
}

function getInitialDataArchiveCandidates(rows) {
  const candidates = new Set();
  (Array.isArray(rows) ? rows : []).forEach(row => {
    const original = normalizeInitialDataArchiveFile(row?.archive_file || row?.archiveFile || '');
    if (!original) return;
    candidates.add(original);

    const withoutArchive = normalizeInitialDataArchiveFile(original.replace(/^archive\//, ''));
    if (withoutArchive) candidates.add(withoutArchive);

    const withoutExams = normalizeInitialDataArchiveFile(withoutArchive.replace(/^exams\//, ''));
    if (withoutExams) candidates.add(withoutExams);

    if (withoutArchive && !withoutArchive.startsWith('exams/') && !withoutArchive.startsWith('assets/') && !withoutArchive.startsWith('data/')) {
      candidates.add(`exams/${withoutArchive}`);
    }
  });
  return Array.from(candidates).filter(Boolean);
}

const TEACHER_SESSION_TTL_SECONDS = 7 * 24 * 60 * 60;
const TEACHER_SESSION_TOKEN_BYTES = 32;

// SHA-256 헬퍼
async function sha256hex(str) {
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(str));
  return Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, '0')).join('');
}

function makeSessionToken() {
  const bytes = new Uint8Array(TEACHER_SESSION_TOKEN_BYTES);
  crypto.getRandomValues(bytes);
  return Array.from(bytes).map(b => b.toString(16).padStart(2, '0')).join('');
}

function getSessionExpiryDate() {
  return new Date(Date.now() + (TEACHER_SESSION_TTL_SECONDS * 1000)).toISOString();
}

function makeSessionId() {
  return `ts_${Date.now()}_${crypto.randomUUID ? crypto.randomUUID() : makeSessionToken()}`;
}

async function createTeacherSession(env, teacher) {
  const sessionToken = makeSessionToken();
  const expiresAt = getSessionExpiryDate();
  await env.DB.prepare(`
    INSERT INTO teacher_sessions (id, teacher_id, login_id, session_token, expires_at, created_at, last_used_at)
    VALUES (?, ?, ?, ?, ?, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP)
  `).bind(makeSessionId(), teacher.id, teacher.login_id || null, sessionToken, expiresAt).run();
  return { session_token: sessionToken, expires_at: expiresAt };
}

async function revokeTeacherSession(env, token) {
  if (!token) return;
  await env.DB.prepare(`
    UPDATE teacher_sessions
    SET revoked_at = CURRENT_TIMESTAMP
    WHERE session_token = ? AND revoked_at IS NULL
  `).bind(token).run();
}

async function verifyTeacherSession(env, token) {
  if (!token) return null;
  const session = await env.DB.prepare(`
    SELECT ts.id AS session_id, ts.teacher_id, ts.session_token, ts.expires_at,
           t.id, t.login_id, t.name, t.role
    FROM teacher_sessions ts
    JOIN teachers t ON t.id = ts.teacher_id
    WHERE ts.session_token = ?
      AND ts.revoked_at IS NULL
      AND ts.expires_at > ?
    LIMIT 1
  `).bind(token, new Date().toISOString()).first();
  if (!session) return null;
  env.DB.prepare('UPDATE teacher_sessions SET last_used_at = CURRENT_TIMESTAMP WHERE session_token = ?')
    .bind(token)
    .run()
    .catch(() => {});
  return {
    id: session.id,
    login_id: session.login_id,
    name: session.name,
    role: session.role
  };
}

function getBearerToken(request) {
  const auth = request.headers.get('Authorization') || '';
  return auth.startsWith('Bearer ') ? auth.slice(7).trim() : '';
}

function decodeBasicAuthValue(value) {
  const raw = atob(value);
  try {
    const bytes = Uint8Array.from(raw, ch => ch.charCodeAt(0));
    return new TextDecoder().decode(bytes);
  } catch (e) {
    return raw;
  }
}

async function cleanupExpiredTeacherSessions(env) {
  await env.DB.prepare(`
    DELETE FROM teacher_sessions
    WHERE expires_at <= datetime('now', '-7 days')
       OR (revoked_at IS NOT NULL AND revoked_at <= datetime('now', '-7 days'))
  `).run();
}

// Basic Auth 파싱 및 검증
async function verifyAuth(request, env) {
  const auth = request.headers.get('Authorization') || '';

  if (auth.startsWith('Bearer ')) {
    return verifyTeacherSession(env, auth.slice(7).trim());
  }

  if (!auth.startsWith('Basic ')) return null;
  try {
    const decoded = decodeBasicAuthValue(auth.slice(6));
    const separator = decoded.indexOf(':');
    if (separator < 0) return null;
    const loginId = decoded.slice(0, separator);
    const password = decoded.slice(separator + 1);
    const hash = await sha256hex(password);
    const teacher = await env.DB.prepare(
      'SELECT id, login_id, name, role FROM teachers WHERE login_id = ? AND password_hash = ?'
    ).bind(loginId, hash).first();
    return teacher || null;
  } catch (e) { return null; }
}

class OperationsWorkspaceForbidden extends Error {}

async function verifyApmathAuth(request, env) {
  const viewer = await resolveApmathWorkspaceTeacher(request, env, await verifyAuth(request, env));
  if (viewer && requestsOperationsWorkspace(request) && !isAdminUser(viewer)) {
    throw new OperationsWorkspaceForbidden();
  }
  return viewer;
}

// 권한 검증 헬퍼: 특정 학생에 접근 가능한가?
async function canAccessStudent(teacher, studentId, env) {
  if (isAdminUser(teacher)) return true;
  const row = await env.DB.prepare(`
    SELECT 1 FROM class_students cs
    JOIN teacher_classes tc ON tc.class_id = cs.class_id
    WHERE cs.student_id = ? AND tc.teacher_id = ?
    LIMIT 1
  `).bind(studentId, teacher.id).first();
  return !!row;
}

// 권한 검증 헬퍼: 특정 반에 접근 가능한가?
async function canAccessClass(teacher, classId, env) {
  if (isAdminUser(teacher)) return true;
  const row = await env.DB.prepare(`
    SELECT 1 FROM teacher_classes
    WHERE teacher_id = ? AND class_id = ?
  `).bind(teacher.id, classId).first();
  return !!row;
}

// 역할 확인 헬퍼
function isAdminUser(teacher) { return teacher?.role === 'admin'; }
function isStaffUser(user) {
  const role = String(user?.role || '').toLowerCase();
  return role === 'admin' || role === 'teacher';
}
function todayKstDateString() {
  return new Date(new Date().getTime() + (9 * 60 * 60 * 1000)).toISOString().split('T')[0];
}

function makeId(prefix) {
  return `${prefix}_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
}

function jsonResponse(data, status = 200) {
  return new Response(JSON.stringify(data), { status, headers });
}

async function readJsonBody(request) {
  try { return await request.json(); } catch (e) { return {}; }
}


const PUBLIC_INQUIRY_STATUSES = new Set(['new', 'checked', 'done']);

function cleanPublicInquiryText(value, maxLength = 500) {
  return String(value || '').trim().replace(/\s+/g, ' ').slice(0, maxLength);
}

function normalizePublicInquiryPhone(value) {
  return String(value || '').trim().replace(/[^0-9+\-\s]/g, '').replace(/\s+/g, ' ').slice(0, 40);
}

function normalizePublicInquiryPhoneDigits(value) {
  return String(value || '').replace(/\D/g, '').slice(0, 24);
}

async function ensurePublicInquiryColumn(env, columnName, ddl) {
  const info = await env.DB.prepare(`PRAGMA table_info(public_inquiries)`).all();
  const columns = new Set((info.results || []).map((row) => row.name));
  if (!columns.has(columnName)) {
    await env.DB.prepare(ddl).run();
  }
}

async function ensurePublicInquiriesTable(env) {
  await env.DB.prepare(`
    CREATE TABLE IF NOT EXISTS public_inquiries (
      id TEXT PRIMARY KEY,
      created_at TEXT DEFAULT (datetime('now', '+9 hours')),
      updated_at TEXT DEFAULT (datetime('now', '+9 hours')),
      source TEXT DEFAULT 'wangji_public_home',
      parent_name TEXT NOT NULL,
      phone TEXT NOT NULL,
      phone_digits TEXT NOT NULL DEFAULT '',
      student_grade TEXT,
      interest TEXT,
      message TEXT,
      status TEXT DEFAULT 'new',
      handled_at TEXT,
      handled_by TEXT,
      memo TEXT,
      user_agent TEXT,
      ip_hash TEXT
    )
  `).run();
  await ensurePublicInquiryColumn(env, 'phone_digits', `ALTER TABLE public_inquiries ADD COLUMN phone_digits TEXT NOT NULL DEFAULT ''`);
  await ensurePublicInquiryColumn(env, 'updated_at', `ALTER TABLE public_inquiries ADD COLUMN updated_at TEXT`);
  await env.DB.prepare(`
    UPDATE public_inquiries
    SET phone_digits = replace(replace(replace(replace(replace(phone, '-', ''), ' ', ''), '.', ''), '(', ''), ')', '')
    WHERE phone_digits IS NULL OR phone_digits = ''
  `).run();
  await env.DB.prepare(`
    UPDATE public_inquiries
    SET updated_at = created_at
    WHERE updated_at IS NULL AND created_at IS NOT NULL
  `).run();
  await env.DB.prepare(`CREATE INDEX IF NOT EXISTS idx_public_inquiries_created_at ON public_inquiries(created_at)`).run();
  await env.DB.prepare(`CREATE INDEX IF NOT EXISTS idx_public_inquiries_status ON public_inquiries(status)`).run();
  await env.DB.prepare(`CREATE INDEX IF NOT EXISTS idx_public_inquiries_phone ON public_inquiries(phone)`).run();
  await env.DB.prepare(`CREATE INDEX IF NOT EXISTS idx_public_inquiries_phone_digits ON public_inquiries(phone_digits)`).run();
}

async function hashPublicInquiryIp(request) {
  const ip = request.headers.get('CF-Connecting-IP') || request.headers.get('X-Forwarded-For') || '';
  if (!ip) return null;
  return sha256hex(`public-inquiry:${ip}`);
}

async function handlePublicInquiries(request, env, teacher, path, url, body = {}) {
  const method = request.method;
  const id = path[2];
  await ensurePublicInquiriesTable(env);

  if (method === 'POST' && !id) {
    const honeypot = cleanPublicInquiryText(body.website || body.company || '', 100);
    if (honeypot) {
      return jsonResponse({ success: true, ignored: true });
    }

    const parentName = cleanPublicInquiryText(body.parent_name || body.name, 80);
    const phone = normalizePublicInquiryPhone(body.phone || body.tel);
    const phoneDigits = normalizePublicInquiryPhoneDigits(phone);
    const studentGrade = cleanPublicInquiryText(body.student_grade || body.grade, 80);
    const interest = cleanPublicInquiryText(body.interest, 80);
    const message = cleanPublicInquiryText(body.message, 1000);
    const source = cleanPublicInquiryText(body.source, 80) || 'wangji_public_home';

    if (!parentName || phoneDigits.length < 8) {
      return jsonResponse({ success: false, message: '이름과 연락처를 확인해주세요.' }, 400);
    }

    const recent = await env.DB.prepare(`
      SELECT id
      FROM public_inquiries
      WHERE phone_digits = ?
        AND created_at >= datetime('now', '+9 hours', '-1 minute')
      ORDER BY created_at DESC
      LIMIT 1
    `).bind(phoneDigits).first();
    if (recent?.id) {
      return jsonResponse({ success: true, duplicate: true, id: recent.id });
    }

    const inquiryId = makeId('inq');
    const userAgent = cleanPublicInquiryText(request.headers.get('User-Agent') || '', 300);
    const ipHash = await hashPublicInquiryIp(request);

    await env.DB.prepare(`
      INSERT INTO public_inquiries (
        id, source, parent_name, phone, phone_digits, student_grade, interest, message,
        status, user_agent, ip_hash, created_at, updated_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, 'new', ?, ?, datetime('now', '+9 hours'), datetime('now', '+9 hours'))
    `).bind(
      inquiryId,
      source,
      parentName,
      phone,
      phoneDigits,
      studentGrade,
      interest,
      message,
      userAgent,
      ipHash
    ).run();

    return jsonResponse({ success: true, id: inquiryId });
  }

  if (!teacher || !isAdminUser(teacher)) {
    return jsonResponse({ error: 'Forbidden' }, 403);
  }

  if (method === 'GET' && !id) {
    const status = cleanPublicInquiryText(url.searchParams.get('status') || '', 20);
    const limitRaw = Number(url.searchParams.get('limit') || 100);
    const limit = Math.max(1, Math.min(200, Number.isFinite(limitRaw) ? Math.floor(limitRaw) : 100));
    const where = PUBLIC_INQUIRY_STATUSES.has(status) ? 'WHERE status = ?' : '';
    const stmt = env.DB.prepare(`
      SELECT id, created_at, updated_at, source, parent_name, phone, student_grade,
             interest, message, status, handled_at, handled_by, memo
      FROM public_inquiries
      ${where}
      ORDER BY
        CASE status WHEN 'new' THEN 0 WHEN 'checked' THEN 1 ELSE 2 END,
        created_at DESC
      LIMIT ?
    `);
    const res = where ? await stmt.bind(status, limit).all() : await stmt.bind(limit).all();
    return jsonResponse({ success: true, inquiries: res.results || [] });
  }

  if (method === 'PATCH' && id) {
    const status = cleanPublicInquiryText(body.status, 20);
    const memo = cleanPublicInquiryText(body.memo, 1000);
    if (!PUBLIC_INQUIRY_STATUSES.has(status)) {
      return jsonResponse({ success: false, message: '상태값을 확인해주세요.' }, 400);
    }
    const handledAtSql = status === 'new' ? 'NULL' : "datetime('now', '+9 hours')";
    const result = await env.DB.prepare(`
      UPDATE public_inquiries
      SET status = ?,
          memo = ?,
          handled_by = ?,
          handled_at = ${handledAtSql},
          updated_at = datetime('now', '+9 hours')
      WHERE id = ?
    `).bind(status, memo, teacher.name || teacher.login_id || 'admin', id).run();
    if (!result?.success) {
      return jsonResponse({ success: false, message: '상담 신청 상태 저장에 실패했습니다.' }, 500);
    }
    if (result.meta && typeof result.meta.changes === 'number' && result.meta.changes === 0) {
      return jsonResponse({ success: false, message: '상담 신청을 찾을 수 없습니다.' }, 404);
    }
    return jsonResponse({ success: true });
  }

  return null;
}

async function safeAll(env, sql, params = []) {
  try {
    const res = await env.DB.prepare(sql).bind(...params).all();
    return res.results || [];
  } catch (e) {
    return [];
  }
}

async function getAllowedClassIds(env, teacher) {
  if (isAdminUser(teacher)) return null;
  const res = await env.DB.prepare('SELECT class_id FROM teacher_classes WHERE teacher_id = ?').bind(teacher.id).all();
  return (res.results || []).map(r => String(r.class_id));
}

async function loadFoundationInitialData(env, teacher) {
  const empty = {
    student_enrollments: [],
    class_time_slots: [],
    timetable_conflict_logs: [],
    timetable_conflict_overrides: [],
    parent_contacts: [],
    message_logs: [],
    student_status_history: [],
    class_transfer_history: [],
    staff_permissions: []
  };

  if (isAdminUser(teacher)) {
    const rows = await Promise.all([
      safeAll(env, 'SELECT * FROM class_time_slots ORDER BY day_of_week ASC, start_time ASC'),
      safeAll(env, 'SELECT * FROM staff_permissions ORDER BY teacher_id ASC, permission_key ASC'),
      safeAll(env, 'SELECT * FROM student_status_history ORDER BY changed_at DESC LIMIT 2000')
    ]);
    return {
      ...empty,
      class_time_slots: rows[0],
      staff_permissions: rows[1],
      student_status_history: rows[2]
    };
  }

  const [classIds, staffPermissions] = await Promise.all([
    getAllowedClassIds(env, teacher),
    safeAll(env, 'SELECT * FROM staff_permissions WHERE teacher_id = ? ORDER BY permission_key ASC', [teacher.id])
  ]);
  if (!classIds?.length) return { ...empty, staff_permissions: staffPermissions };
  const classIdsJson = JSON.stringify(classIds);

  return {
    ...empty,
    class_time_slots: await safeAll(env, `SELECT * FROM class_time_slots WHERE class_id IN (SELECT value FROM json_each(?)) ORDER BY day_of_week ASC, start_time ASC`, [classIdsJson]),
    staff_permissions: staffPermissions,
    student_status_history: await safeAll(env, `SELECT * FROM student_status_history WHERE student_id IN (SELECT student_id FROM class_students WHERE class_id IN (SELECT value FROM json_each(?))) ORDER BY changed_at DESC LIMIT 2000`, [classIdsJson])
  };
}

function normalizeReportCohortGrade(value) {
  const raw = String(value || '').trim();
  if (!raw) return '';
  const compact = raw.replace(/\s+/g, '');
  const middle = compact.match(/^(?:중|중등|중학교)?([123])(?:학년)?$/);
  if (middle) return `중${middle[1]}`;
  const high = compact.match(/^(?:고|고등|고등학교)([123])(?:학년)?$/);
  if (high) return `고${high[1]}`;
  return compact;
}

function getReportCohortStudentGrade(student, classMapByStudent, classById) {
  const studentGrade = normalizeReportCohortGrade(student?.grade);
  if (studentGrade) return studentGrade;
  const classId = classMapByStudent.get(String(student?.id || ''));
  return normalizeReportCohortGrade(classById.get(String(classId || ''))?.grade);
}

function getReportCohortExamYear(session) {
  const match = String(session?.exam_date || '').trim().match(/^(\d{4})/);
  return match ? match[1] : '';
}

function getReportCohortIdentity(session) {
  const archiveFile = String(session?.archive_file || '').trim();
  const examYear = getReportCohortExamYear(session);
  const examTitle = String(session?.exam_title || '').trim();
  const examDate = String(session?.exam_date || '').trim();
  const questionCount = Number(session?.question_count || 0);
  if (archiveFile && examYear) {
    return {
      scope: 'grade_archive_year',
      where: "TRIM(COALESCE(es.archive_file, '')) = ? AND SUBSTR(TRIM(COALESCE(es.exam_date, '')), 1, 4) = ?",
      params: [archiveFile, examYear],
      examYear
    };
  }
  if (examTitle && examDate && questionCount) {
    return {
      scope: 'grade_title_date_question_count',
      where: "TRIM(COALESCE(es.exam_title, '')) = ? AND TRIM(COALESCE(es.exam_date, '')) = ? AND COALESCE(es.question_count, 0) = ?",
      params: [examTitle, examDate, questionCount]
    };
  }
  if (examTitle && examDate) {
    return {
      scope: 'grade_title_date',
      where: "TRIM(COALESCE(es.exam_title, '')) = ? AND TRIM(COALESCE(es.exam_date, '')) = ?",
      params: [examTitle, examDate]
    };
  }
  return null;
}

export async function buildReportExamCohortStats(env, sessions = [], students = [], classes = [], classStudents = []) {
  const visibleSessions = Array.isArray(sessions) ? sessions : [];
  if (!visibleSessions.length) return [];

  const studentById = new Map((students || []).map(s => [String(s.id), s]));
  const classById = new Map((classes || []).map(c => [String(c.id), c]));
  const classMapByStudent = new Map((classStudents || []).map(m => [String(m.student_id), String(m.class_id)]));
  const byKey = new Map();
  const resultBySessionId = new Map();

  for (const session of visibleSessions) {
    const identity = getReportCohortIdentity(session);
    const grade = getReportCohortStudentGrade(studentById.get(String(session.student_id)), classMapByStudent, classById);
    if (!identity || !grade) continue;
    const key = `${identity.scope}||${identity.params.join('||')}||${grade}`;
    if (!byKey.has(key)) byKey.set(key, { identity, grade, sessions: [] });
    byKey.get(key).sessions.push(session);
  }

  if (!byKey.size) return [];
  const examTables = await examReadTables(env.DB);

  // The previous implementation executed one exam_sessions join and one
  // wrong_answers aggregation for every cohort. On a dashboard refresh that
  // turned a single request into dozens of full-table scans. Load the scored
  // and provisional sessions once, then apply the same identity/grade predicates in
  // memory before aggregating wrong answers in bounded batches.
  const cohortRes = await env.DB.prepare(`
    SELECT DISTINCT
      es.id,
      es.score,
      es.question_count,
      ${examTables.ready ? "es.scoring_status" : "'legacy'"} AS scoring_status,
      es.archive_file,
      es.exam_title,
      es.exam_date,
      s.grade AS student_grade,
      c.grade AS class_grade
    FROM ${examTables.sessions} es
    JOIN students s ON s.id = es.student_id
    LEFT JOIN class_students cs ON cs.student_id = es.student_id
    LEFT JOIN classes c ON c.id = COALESCE(es.class_id, cs.class_id)
    WHERE (TRIM(COALESCE(es.score, '')) != ''
      ${examTables.ready ? "AND es.scoring_status IN ('complete','legacy')" : ''})
      ${examTables.ready ? "OR es.scoring_status='provisional'" : ''}
  `).all();

  const rowsByCohortKey = new Map(
    Array.from(byKey.keys(), key => [key, new Map()])
  );
  for (const rawRow of (cohortRes.results || [])) {
    const rawScore = String(rawRow.score ?? '').trim();
    const score = rawScore ? Number(rawScore) : null;
    if (!Number.isFinite(score) && rawRow.scoring_status !== 'provisional') continue;

    const studentGrade = normalizeReportCohortGrade(rawRow.student_grade);
    const classGrade = normalizeReportCohortGrade(rawRow.class_grade);
    const matchedGrade = studentGrade || classGrade;
    if (!matchedGrade) continue;

    for (const [key, item] of byKey.entries()) {
      if (matchedGrade !== item.grade || !matchesReportCohortIdentity(rawRow, item.identity)) continue;
      const rowsBySessionId = rowsByCohortKey.get(key);
      const sessionId = String(rawRow.id);
      if (!rowsBySessionId.has(sessionId)) {
        rowsBySessionId.set(sessionId, {
          id: rawRow.id,
          score, scoring_status: rawRow.scoring_status || 'legacy',
          question_count: rawRow.question_count
        });
      }
    }
  }

  const maxQuestionNoByCohortKey = new Map(
    Array.from(rowsByCohortKey.entries(), ([key, rows]) => [
      key,
      Math.max(0, ...Array.from(rows.values()).map(row => Number(row.question_count || 0)))
    ])
  );
  const allCohortSessionIds = Array.from(new Set(
    Array.from(rowsByCohortKey.entries())
      .filter(([key]) => maxQuestionNoByCohortKey.get(key) > 0)
      .flatMap(([, rows]) => Array.from(rows.keys()))
  ));
  const wrongRows = [];
  const wrongAnswerBatchSize = 90;
  for (let offset = 0; offset < allCohortSessionIds.length; offset += wrongAnswerBatchSize) {
    const sessionIds = allCohortSessionIds.slice(offset, offset + wrongAnswerBatchSize);
    const markers = sessionIds.map(() => '?').join(',');
    const wrongRes = await env.DB.prepare(`
      SELECT session_id, question_id
      FROM ${examTables.wrongs}
      WHERE session_id IN (${markers})
    `).bind(...sessionIds).all();
    wrongRows.push(...(wrongRes.results || []));
  }

  const marksBySession = new Map();
  if (examTables.ready && allCohortSessionIds.length) {
    const marks = await env.DB.prepare(`SELECT i.session_id,i.order_no,i.result_status,
      COALESCE(i.earned_x100, ROUND(i.score*100)) AS earned_x100,
      COALESCE(i.cap_x100, ROUND(i.max_score*100)) AS cap_x100
      FROM json_each(?) visible JOIN ${examTables.items} i ON i.session_id=visible.value
      WHERE i.result_status IN ('correct','wrong','partial','unchecked')`).bind(JSON.stringify(allCohortSessionIds)).all();
    for (const row of marks.results) {
      if (!marksBySession.has(row.session_id)) marksBySession.set(row.session_id, new Map());
      marksBySession.get(row.session_id).set(row.order_no, row);
    }
  }
  const wrongPairs = new Set();
  for (const [key, rowsBySessionId] of rowsByCohortKey.entries()) {
    for (const row of wrongRows) {
      const sessionId = String(row.session_id ?? '');
      if (rowsBySessionId.has(sessionId)) wrongPairs.add(`${key}\u0000${sessionId}\u0000${row.question_id}`);
    }
  }

  for (const [key, item] of byKey.entries()) {
    const cohortRows = Array.from(rowsByCohortKey.get(key).values());
    if (!cohortRows.length) continue;

    const scores = cohortRows.map(row => row.score).filter(Number.isFinite);
    const scale = cohortRows.some(row => row.scoring_status === 'complete') ? 100 : 1;
    const average = scores.length ? Math.round(scale * scores.reduce((sum, score) => sum + score, 0) / scores.length) / scale : null;
    const maxQuestionNo = maxQuestionNoByCohortKey.get(key) || 0;
    const questionStats = Array.from({ length: maxQuestionNo }, (_, index) => {
      const questionNo = index + 1;
      let takers = 0, wrongCount = 0, partialCount = 0, earned = 0, cap = 0;
      for (const row of cohortRows) {
        const mark = marksBySession.get(row.id)?.get(questionNo);
        if (mark) {
          if (!['correct', 'wrong', 'partial'].includes(mark.result_status)) continue;
          takers++;
          if (mark.result_status !== 'correct') wrongCount++;
          if (mark.result_status === 'partial') partialCount++;
          if (mark.earned_x100 != null && mark.cap_x100 > 0) {
            earned += mark.earned_x100;
            cap += mark.cap_x100;
          }
        } else if (row.scoring_status === 'legacy' && questionNo <= Number(row.question_count || maxQuestionNo)) {
          takers++;
          if (wrongPairs.has(`${key}\u0000${row.id}\u0000${questionNo}`)) wrongCount++;
        }
      }
      const precision = cap ? 100 : 1;
      return { questionNo, takers, wrongCount, partialCount,
        correctRate: takers ? Math.round((takers - wrongCount) * 100 * precision / takers) / precision : null,
        earnedRate: cap ? Math.round(earned * 10000 / cap) / 100 : null };
    });

    for (const session of item.sessions) {
      const raw = String(session.score ?? "").trim();
      const score = raw && session.scoring_status !== "provisional" ? Number(raw) : null;
      const rank = Number.isFinite(score)
        ? scores.filter(v => v > score).length + 1
        : null;
      resultBySessionId.set(String(session.id), {
        session_id: session.id,
        cohortScope: item.identity.scope,
        examYear: item.identity.examYear || getReportCohortExamYear(session),
        grade: item.grade,
        gradeExamAverage: average,
        gradeExamRank: rank,
        gradeExamCount: scores.length,
        provisionalCount: cohortRows.length - scores.length,
        totalSubmitted: cohortRows.length,
        overallAverage: average,
        questionStats
      });
    }
  }

  return Array.from(resultBySessionId.values());
}

function matchesReportCohortIdentity(row, identity) {
  const archiveFile = String(row?.archive_file ?? '').trim();
  const examTitle = String(row?.exam_title ?? '').trim();
  const examDate = String(row?.exam_date ?? '').trim();
  if (identity.scope === 'grade_archive_year') {
    return archiveFile === String(identity.params[0] ?? '')
      && examDate.slice(0, 4) === String(identity.params[1] ?? '');
  }
  if (identity.scope === 'grade_title_date_question_count') {
    return examTitle === String(identity.params[0] ?? '')
      && examDate === String(identity.params[1] ?? '')
      && Number(row?.question_count ?? 0) === Number(identity.params[2] ?? 0);
  }
  if (identity.scope === 'grade_title_date') {
    return examTitle === String(identity.params[0] ?? '')
      && examDate === String(identity.params[1] ?? '');
  }
  return false;
}




function getKstDateFromUrl(url) {
  const requested = String(url.searchParams.get('date') || '').trim();
  if (/^\d{4}-\d{2}-\d{2}$/.test(requested)) return requested;
  return todayKstDateString();
}

function clampApiLimit(value, fallback = 20, max = 50) {
  const n = Number(value);
  if (!Number.isFinite(n)) return fallback;
  return Math.max(1, Math.min(Math.floor(n), max));
}

function makeMarkers(values) {
  return values.map(() => '?').join(',');
}

async function readOptionalAll(env, errors, label, sql, params = []) {
  try {
    const stmt = env.DB.prepare(sql);
    const res = params.length ? await stmt.bind(...params).all() : await stmt.all();
    return res.results || [];
  } catch (error) {
    errors.push({ label, message: String(error?.message || error) });
    return [];
  }
}

async function resolveTeacherHomeTarget(env, currentUser, requestedTeacherId) {
  if (!isAdminUser(currentUser)) return currentUser;
  const id = String(requestedTeacherId || '').trim();
  if (!id) return currentUser;
  const row = await env.DB.prepare('SELECT id, login_id, name, role FROM teachers WHERE id = ? LIMIT 1').bind(id).first();
  return row || currentUser;
}

async function buildTeacherHomeFastData(request, env, currentUser, url) {
  if (request.method !== 'GET') return jsonResponse({ error: 'Method Not Allowed' }, 405);
  if (!isStaffUser(currentUser)) return jsonResponse({ error: 'Forbidden' }, 403);

  const errors = [];
  const date = getKstDateFromUrl(url);
  const limit = clampApiLimit(url.searchParams.get('limit'), 20, 50);
  const targetTeacher = await resolveTeacherHomeTarget(env, currentUser, url.searchParams.get('teacher_id'));

  const classRows = await readOptionalAll(env, errors, 'teacher_classes', `
    SELECT
      c.id,
      c.name,
      c.grade,
      c.subject,
      c.teacher_name,
      c.schedule_days,
      c.time_label,
      c.textbook,
      c.is_active,
      COUNT(DISTINCT cs.student_id) AS student_count
    FROM teacher_classes tc
    JOIN classes c ON c.id = tc.class_id
    LEFT JOIN class_students cs ON cs.class_id = c.id
    WHERE tc.teacher_id = ?
      AND (c.is_active != 0 OR c.is_active IS NULL)
    GROUP BY c.id
    ORDER BY c.grade ASC, c.name ASC
    LIMIT ?
  `, [targetTeacher.id, limit]);

  const classIds = classRows.map(row => row.id).filter(Boolean);
  const classMarkers = makeMarkers(classIds);
  const studentRows = classIds.length
    ? await readOptionalAll(env, errors, 'teacher_students', `
        SELECT DISTINCT
          s.id,
          s.name,
          s.school_name,
          s.grade,
          s.status,
          cs.class_id
        FROM class_students cs
        JOIN students s ON s.id = cs.student_id
        WHERE cs.class_id IN (${classMarkers})
        ORDER BY s.grade ASC, s.name ASC
        LIMIT ?
      `, [...classIds, Math.max(limit, 50)])
    : [];

  const studentIds = [...new Set(studentRows.map(row => row.id).filter(Boolean))];
  const studentMarkers = makeMarkers(studentIds);
  const classDailyRecent = classIds.length
    ? await readOptionalAll(env, errors, 'recent_class_daily_records', `
        SELECT id, class_id, date, teacher_name, special_note
        FROM class_daily_records
        WHERE class_id IN (${classMarkers})
        ORDER BY date DESC, id DESC
        LIMIT ?
      `, [...classIds, limit])
    : [];

  const todayAttendance = studentIds.length && classIds.length
    ? await readOptionalAll(env, errors, 'today_attendance', `
        SELECT
          a.student_id,
          cs.class_id,
          a.status,
          s.name AS student_name,
          c.name AS class_name
        FROM attendance a
        LEFT JOIN students s ON s.id = a.student_id
        LEFT JOIN class_students cs
          ON cs.student_id = a.student_id
          AND cs.class_id IN (${classMarkers})
        LEFT JOIN classes c ON c.id = cs.class_id
        WHERE a.date = ?
          AND a.student_id IN (${studentMarkers})
        ORDER BY c.name ASC, s.name ASC
        LIMIT ?
      `, [...classIds, date, ...studentIds, Math.max(limit, 50)])
    : [];

  const todayHomework = studentIds.length && classIds.length
    ? await readOptionalAll(env, errors, 'today_homework', `
        SELECT
          h.student_id,
          cs.class_id,
          h.status,
          s.name AS student_name,
          c.name AS class_name
        FROM homework h
        LEFT JOIN students s ON s.id = h.student_id
        LEFT JOIN class_students cs
          ON cs.student_id = h.student_id
          AND cs.class_id IN (${classMarkers})
        LEFT JOIN classes c ON c.id = cs.class_id
        WHERE h.date = ?
          AND h.student_id IN (${studentMarkers})
        ORDER BY c.name ASC, s.name ASC
        LIMIT ?
      `, [...classIds, date, ...studentIds, Math.max(limit, 50)])
    : [];

  const recentAttendanceSummary = studentIds.length
    ? await readOptionalAll(env, errors, 'recent_attendance_summary', `
        SELECT COALESCE(NULLIF(TRIM(status), ''), 'unknown') AS status, COUNT(*) AS count
        FROM attendance
        WHERE date >= DATE(?, '-14 days')
          AND date <= ?
          AND student_id IN (${studentMarkers})
        GROUP BY COALESCE(NULLIF(TRIM(status), ''), 'unknown')
        ORDER BY status ASC
      `, [date, date, ...studentIds])
    : [];

  const recentHomeworkSummary = studentIds.length
    ? await readOptionalAll(env, errors, 'recent_homework_summary', `
        SELECT COALESCE(NULLIF(TRIM(status), ''), 'unknown') AS status, COUNT(*) AS count
        FROM homework
        WHERE date >= DATE(?, '-14 days')
          AND date <= ?
          AND student_id IN (${studentMarkers})
        GROUP BY COALESCE(NULLIF(TRIM(status), ''), 'unknown')
        ORDER BY status ASC
      `, [date, date, ...studentIds])
    : [];

  const schedules = await readOptionalAll(env, errors, 'teacher_schedules', `
    SELECT id, schedule_type, title, schedule_date, start_time, end_time, target_scope, student_id, teacher_name, is_closed
    FROM academy_schedules
    WHERE is_deleted = 0
      AND schedule_date = ?
      AND (target_scope = 'global' OR (target_scope = 'teacher' AND teacher_name = ?))
    ORDER BY start_time ASC, title ASC
    LIMIT ?
  `, [date, targetTeacher.name || '', limit]);

  const openMemos = await readOptionalAll(env, errors, 'teacher_operation_memos', `
    SELECT id, memo_date, content, is_pinned, is_done
    FROM operation_memos
    WHERE teacher_name = ?
      AND COALESCE(is_done, 0) = 0
    ORDER BY is_pinned DESC, memo_date ASC, id ASC
    LIMIT ?
  `, [targetTeacher.name || '', limit]);

  const attendanceMissing = todayAttendance.filter(row => String(row.status || '').includes('결') || String(row.status || '').toLowerCase().includes('absent')).length;
  const homeworkMissing = todayHomework.filter(row => String(row.status || '').includes('미') || String(row.status || '').toLowerCase().includes('missing')).length;

  return jsonResponse({
    success: true,
    mode: 'teacher-home-fast',
    date,
    teacher: {
      id: targetTeacher.id,
      login_id: targetTeacher.login_id || null,
      name: targetTeacher.name || '',
      role: targetTeacher.role || ''
    },
    counts: {
      classes: classRows.length,
      students: studentRows.length,
      today_attendance_rows: todayAttendance.length,
      today_homework_rows: todayHomework.length,
      today_attendance_missing: attendanceMissing,
      today_homework_missing: homeworkMissing,
      open_memos: openMemos.length,
      schedules: schedules.length,
      errors: errors.length
    },
    classes: classRows,
    students: studentRows,
    today: {
      attendance: todayAttendance,
      homework: todayHomework,
      schedules,
      open_memos: openMemos
    },
    recent: {
      attendance_summary: recentAttendanceSummary,
      homework_summary: recentHomeworkSummary,
      class_daily_records: classDailyRecent
    },
    errors
  });
}

export default {
  async scheduled(event, env, ctx) {
    const scheduledAt = new Date(event?.scheduledTime || Date.now());
    const cron = String(event?.cron || '');
    const tasks = [
      autoCompleteExpiredOperationMemos(env, scheduledAt)
        .then(result => console.log('[operation-memos] scheduled auto-complete', result))
    ];
    if (cron !== '5 15 * * *') {
      tasks.push(saveCurrentMonthTimetableArchive(env, scheduledAt)
        .then(result => console.log('[timetable-months] scheduled archive', result))
      );
    }
    // 매일 KST 0:05: 적용일이 된 "적용 예약(scheduled)" 개편안을 운영 시간표에 반영한다. draft는 건드리지 않는다.
    // 다른 예약 작업과는 Promise.allSettled로 분리되어 서로의 성공·실패에 영향이 없다.
    if (cron === '5 15 * * *' || !cron) {
      tasks.push(runScheduledTimetableActivation(env, scheduledAt)
        .then(result => console.log('[timetable-versions] scheduled activation', result))
      );
      tasks.push(refreshPublicHolidayCalendars(env, scheduledAt)
        .then(result => console.log('[public-holidays] scheduled refresh', result)));
    }
    const task = Promise.allSettled(tasks).then(results => {
      for (const result of results) {
        if (result.status === 'rejected') console.error('[scheduled] task failed', result.reason);
      }
    });
    if (ctx?.waitUntil) ctx.waitUntil(task);
    else await task;
  },

  async fetch(request, env) {
    const response = await handleApiRequest(request, env);
    return withCorsOrigin(response, request, env);
  }
};

async function handleApiRequest(request, env) {
    const url = new URL(request.url);
    const path = url.pathname.split('/').filter(Boolean);
    const method = request.method;

    if (method === 'OPTIONS') return new Response(null, { headers });

    try {
      if (path[0] === 'api') {
        const resource = path[1];
        const id = path[2];

        if (resource === 'public-inquiries') {
          if (method === 'POST') {
            const body = await readJsonBody(request);
            const routed = await handlePublicInquiries(request, env, null, path, url, body);
            if (routed) return routed;
          }
          const teacher = await verifyApmathAuth(request, env);
          if (!teacher) return jsonResponse({ error: 'Unauthorized' }, 401);
          const body = ['PATCH'].includes(method) ? await readJsonBody(request) : {};
          const routed = await handlePublicInquiries(request, env, teacher, path, url, body);
          if (routed) return routed;
        }

        if (['enrollments', 'class-time-slots', 'timetable-conflicts', 'timetable-conflict-overrides', 'timetable-versions', 'timetable-months', 'billing-foundation', 'billing-accounting-foundation', 'parent-foundation', 'foundation-logs', 'foundation-sync', 'onboarding'].includes(resource)) {
          const apmathOperations = ['enrollments', 'class-time-slots', 'timetable-conflicts', 'timetable-conflict-overrides', 'timetable-versions', 'timetable-months', 'foundation-sync', 'onboarding'].includes(resource)
            || (resource === 'foundation-logs' && ['status-history', 'class-transfers'].includes(id));
          const teacher = await (apmathOperations ? verifyApmathAuth : verifyAuth)(request, env);
          if (!teacher) return jsonResponse({ error: 'Unauthorized' }, 401);
          const body = ['POST', 'PATCH'].includes(method) ? await readJsonBody(request) : {};
          const foundationRoute =
            resource === 'enrollments' ? handleEnrollments :
            resource === 'onboarding' ? handleOnboarding :
            resource === 'class-time-slots' ? handleClassTimeSlots :
            (resource === 'timetable-conflicts' || resource === 'timetable-conflict-overrides') ? handleTimetableConflicts :
            resource === 'timetable-versions' ? handleTimetableVersions :
            resource === 'timetable-months' ? handleTimetableMonths :
            resource === 'foundation-sync' ? handleFoundationSync :
            resource === 'billing-foundation' ? handleBillingFoundation :
            resource === 'billing-accounting-foundation' ? handleBillingAccountingFoundation :
            resource === 'parent-foundation' ? handleParentFoundation :
            resource === 'foundation-logs' ? handleFoundationLogs :
            null;
          const routed = foundationRoute ? await foundationRoute(request, env, teacher, path, url, body) : null;
          if (routed) return routed;
        }

        if (resource === 'eie') {
          const teacher = await verifyAuth(request, env);
          if (!teacher) return jsonResponse({ error: 'Unauthorized' }, 401);
          const routed = await handleEie(request, env, teacher, path, url);
          if (routed) return routed;
        }

        if (resource === 'backdoor') {
          const authenticate = id === 'teacher-home-fast' ? verifyApmathAuth : verifyAuth;
          const teacher = await authenticate(request, env);
          if (!teacher) return jsonResponse({ error: 'Unauthorized' }, 401);
          if (path[2] === 'teacher-home-fast') {
            return buildTeacherHomeFastData(request, env, teacher, url);
          }
          const routed = await handleBackdoor(request, env, teacher, path, url);
          if (routed) return routed;
        }

        if (['students', 'classes', 'class-students', 'teachers', 'teacher-classes'].includes(resource)) {
          const teacher = await verifyApmathAuth(request, env);
          if (!teacher) return jsonResponse({ error: 'Unauthorized' }, 401);
          const body = ['POST', 'PATCH', 'DELETE'].includes(method) ? await readJsonBody(request) : {};
          const adminRoute =
            resource === 'students' ? handleStudents :
            (resource === 'classes' || resource === 'class-students') ? handleClasses :
            (resource === 'teachers' || resource === 'teacher-classes') ? handleTeachers :
            null;
          const routed = adminRoute ? await adminRoute(request, env, teacher, path, url, body) : null;
          if (routed) return routed;
        }

        if (resource === 'student-record-trash') {
          const teacher = await verifyApmathAuth(request, env);
          return handleStudentRecordTrash(request, env, teacher, path, url);
        }

        if (['attendance-history', 'attendance-month', 'attendance-batch', 'homework-batch', 'attendance', 'homework'].includes(resource)) {
          const teacher = await verifyApmathAuth(request, env);
          if (!teacher) return jsonResponse({ error: 'Unauthorized' }, 401);
          const body = ['POST', 'PATCH'].includes(method) ? await readJsonBody(request) : {};
          const routed = await handleAttendanceHomework(request, env, teacher, path, url, body);
          if (routed) return routed;
        }

        if (resource === 'auth') {
          const routed = await handleAuth(request, env, {
            headers,
            path,
            method,
            helpers: {
              sha256hex,
              verifyAuth,
              createTeacherSession,
              revokeTeacherSession,
              getBearerToken,
              cleanupExpiredTeacherSessions
            }
          });
          if (routed) return routed;
        }

        if (resource === 'logout' && method === 'POST') {
          await revokeTeacherSession(env, getBearerToken(request)).catch(() => {});
          return jsonResponse({ success: true });
        }

        if (
          resource === 'check-pin' ||
          resource === 'check-init' ||
          resource === 'qr-classes'
        ) {
          const teacher = resource === 'check-pin' ? null : await verifyAuth(request, env);
          const routed = await handleCheckOmr(request, env, teacher, path, url);
          if (routed) return routed;
        }

        // --- 4. 메인 데이터 로드 (initial-data) ---
        if (resource === 'initial-data') {
          const teacher = await verifyApmathAuth(request, env);
          if (!teacher) return new Response(JSON.stringify({ error: 'Unauthorized' }), { status: 401, headers });

          const viewer = { role: teacher.role, account_role: teacher.account_role || teacher.role };

          // Teacher-class repair remains disabled here; only idempotent memo status reconciliation is allowed.
          await autoCompleteExpiredOperationMemos(
            env,
            new Date(),
            isAdminUser(teacher) ? null : teacher.name
          );

          let stds, clss, map, att, hw, exs, wrs, cea, attHis, hwHis, cns, opm, exS, acs, ser, jou, txt, cdr, cdp, timetableClasses;
          cea = { results: [] };
          let ttAllClassStudents = { results: [] };
          let ttAllStudents = { results: [] };
          let ttAllClassTextbooks = { results: [] };
          let ttAllDailyRecords = { results: [] };
          let ttAllDailyProgress = { results: [] };
          const foundationData = await loadFoundationInitialData(env, teacher);
          const classProgressInitialData = await getClassProgressInitialData(
            env,
            teacher,
            todayKstDateString()
          );
          [ttAllDailyRecords, ttAllDailyProgress] = await Promise.all([
            env.DB.prepare(`
              SELECT id, class_id, date
              FROM (
                SELECT id, class_id, date,
                       ROW_NUMBER() OVER (PARTITION BY class_id ORDER BY date DESC, created_at DESC, id DESC) AS row_num
                FROM class_daily_records
              )
              WHERE row_num = 1
              ORDER BY class_id ASC
            `).all(),
            env.DB.prepare(`
              SELECT id, record_id, class_id, textbook_title_snapshot, progress_text
              FROM class_daily_progress
              WHERE record_id IN (
                SELECT id
                FROM (
                  SELECT id, class_id,
                         ROW_NUMBER() OVER (PARTITION BY class_id ORDER BY date DESC, created_at DESC, id DESC) AS row_num
                  FROM class_daily_records
                )
                WHERE row_num = 1
              )
              ORDER BY class_id ASC, record_id ASC, created_at ASC
            `).all()
          ]);

          const examTables = await examReadTables(env.DB);
          if (isAdminUser(teacher)) {
            [stds, clss, map, att, hw, exs, wrs, cea, attHis, hwHis, cns, opm, exS, acs, ser, jou, txt, cdr, cdp, timetableClasses] = await Promise.all([
              env.DB.prepare('SELECT * FROM students').all(),
              env.DB.prepare('SELECT * FROM classes').all(),
              env.DB.prepare(classMembershipSql).all(),
              env.DB.prepare("SELECT * FROM attendance WHERE date = DATE('now', '+9 hours')").all(),
              env.DB.prepare("SELECT * FROM homework WHERE date = DATE('now', '+9 hours')").all(),
              env.DB.prepare(`SELECT * FROM ${examTables.sessions} ORDER BY exam_date DESC, id DESC LIMIT 500`).all(),
              env.DB.prepare(`
                SELECT w.*
                FROM ${examTables.wrongs} w
                JOIN (SELECT id, student_id FROM ${examTables.sessions}
                      ORDER BY exam_date DESC, id DESC LIMIT 500) s
                  ON s.id = w.session_id AND s.student_id = w.student_id
              `).all(),
              env.DB.prepare('SELECT * FROM class_exam_assignments ORDER BY exam_date DESC, updated_at DESC LIMIT 500').all(),
              env.DB.prepare("SELECT * FROM attendance WHERE date >= DATE('now', '+9 hours', '-14 days') LIMIT 1000").all(),
              env.DB.prepare("SELECT * FROM homework WHERE date >= DATE('now', '+9 hours', '-14 days') LIMIT 1000").all(),
              env.DB.prepare('SELECT * FROM consultations ORDER BY date DESC LIMIT 500').all(),
              env.DB.prepare('SELECT * FROM operation_memos WHERE teacher_name = ? ORDER BY is_done ASC, is_pinned DESC, memo_date ASC').bind(teacher.name).all(),
              env.DB.prepare("SELECT * FROM exam_schedules WHERE exam_date >= DATE('now', '+9 hours', '-90 days') ORDER BY exam_date ASC LIMIT 500").all(),
              env.DB.prepare("SELECT * FROM academy_schedules WHERE is_deleted = 0 AND schedule_date >= DATE('now', '+9 hours', '-90 days') ORDER BY schedule_date ASC, start_time ASC LIMIT 500").all(),
              env.DB.prepare('SELECT * FROM school_exam_records WHERE is_deleted = 0 ORDER BY exam_year DESC, semester DESC LIMIT 1000').all(),
              env.DB.prepare('SELECT * FROM daily_journals ORDER BY date DESC LIMIT 300').all(),
              env.DB.prepare('SELECT * FROM class_textbooks ORDER BY class_id ASC, status ASC, sort_order ASC').all(),
              env.DB.prepare('SELECT * FROM class_daily_records ORDER BY date DESC LIMIT 1000').all(),
              env.DB.prepare(`
                SELECT *
                FROM class_daily_progress
                WHERE record_id IN (
                  SELECT id
                  FROM class_daily_records
                  ORDER BY date DESC
                  LIMIT 1000
                )
                ORDER BY record_id ASC
                LIMIT 3000
              `).all(),
              env.DB.prepare('SELECT id, name, grade, subject, teacher_name, schedule_days, time_label, textbook, is_active FROM classes WHERE is_active != 0 OR is_active IS NULL ORDER BY grade, name').all()
            ]);
          } else {
            const tcls = await env.DB.prepare('SELECT class_id FROM teacher_classes WHERE teacher_id = ?').bind(teacher.id).all();
            const classIds = tcls.results.map(r => r.class_id);
            timetableClasses = await env.DB.prepare('SELECT id, name, grade, subject, teacher_name, schedule_days, time_label, textbook, is_active FROM classes WHERE is_active != 0 OR is_active IS NULL ORDER BY grade, name').all();

            // 시간표 전용 전체 데이터 (권한 범위와 분리, D1 바인딩 한도 회피)
            [ttAllClassStudents, ttAllStudents, ttAllClassTextbooks] = await Promise.all([
              env.DB.prepare('SELECT * FROM class_students').all(),
              env.DB.prepare('SELECT id, name, status, memo, onboarding_started_at FROM students').all(),
              env.DB.prepare('SELECT * FROM class_textbooks ORDER BY class_id ASC, status ASC, sort_order ASC').all()
            ]);

            opm = await env.DB.prepare("SELECT * FROM operation_memos WHERE teacher_name = ? ORDER BY is_done ASC, is_pinned DESC, memo_date ASC").bind(teacher.name).all();
            exS = await env.DB.prepare('SELECT * FROM exam_schedules ORDER BY exam_date ASC').all();
            if (classIds.length) {
              const cMark = classIds.map(() => '?').join(',');
              acs = await env.DB.prepare(`SELECT * FROM academy_schedules WHERE is_deleted = 0 AND (target_scope = 'global' OR (target_scope = 'teacher' AND teacher_name = ?) OR (target_scope = 'student' AND student_id IN (SELECT student_id FROM class_students WHERE class_id IN (${cMark})))) ORDER BY schedule_date ASC, start_time ASC`).bind(teacher.name, ...classIds).all();
            } else {
              acs = await env.DB.prepare(`SELECT * FROM academy_schedules WHERE is_deleted = 0 AND (target_scope = 'global' OR (target_scope = 'teacher' AND teacher_name = ?)) ORDER BY schedule_date ASC, start_time ASC`).bind(teacher.name).all();
            }
            jou = await env.DB.prepare('SELECT * FROM daily_journals WHERE teacher_name = ? ORDER BY date DESC').bind(teacher.name).all();

            if (!classIds.length) {
              return new Response(JSON.stringify({
                viewer,
                students: [],
                classes: [],
                class_students: [],
                attendance: [],
                homework: [],
                exam_sessions: [],
                wrong_answers: [],
                class_exam_assignments: [],
                attendance_history: [],
                homework_history: [],
                consultations: [],
                operation_memos: opm.results,
                exam_schedules: exS.results,
                academy_schedules: acs.results,
                public_holidays: await readStaffPublicHolidays(env),
                school_exam_records: [],
                journals: jou.results,
                class_textbooks: [],
                class_daily_records: [],
                class_daily_progress: [],
                timetable_classes: timetableClasses.results,
                timetable_class_students: ttAllClassStudents.results,
                timetable_students: normalizeApStudentRows(ttAllStudents.results),
                timetable_class_textbooks: ttAllClassTextbooks.results,
                timetable_class_daily_records: ttAllDailyRecords.results,
                timetable_class_daily_progress: ttAllDailyProgress.results,
                report_exam_cohort_stats: [],
                ...(qualityConfigured(env) ? { question_reports_enabled: true } : {}),
                exam_question_reviews: [],
                exam_analysis_meta: [],
                ...classProgressInitialData,
                ...foundationData
              }), { headers });
            }
            
            const classIdsJson = JSON.stringify(classIds);
            [clss, map, cea, txt, cdr, cdp] = await Promise.all([
              env.DB.prepare(`SELECT * FROM classes WHERE id IN (SELECT value FROM json_each(?))`).bind(classIdsJson).all(),
              env.DB.prepare(classMembershipSql + ' WHERE cs.class_id IN (SELECT value FROM json_each(?))').bind(classIdsJson).all(),
              env.DB.prepare(`SELECT * FROM class_exam_assignments WHERE class_id IN (SELECT value FROM json_each(?)) ORDER BY exam_date DESC, updated_at DESC LIMIT 500`).bind(classIdsJson).all(),
              env.DB.prepare(`SELECT * FROM class_textbooks WHERE class_id IN (SELECT value FROM json_each(?)) ORDER BY class_id ASC, status ASC, sort_order ASC`).bind(classIdsJson).all(),
              env.DB.prepare(`SELECT * FROM class_daily_records WHERE class_id IN (SELECT value FROM json_each(?)) ORDER BY date DESC LIMIT 1000`).bind(classIdsJson).all(),
              env.DB.prepare(`SELECT * FROM class_daily_progress WHERE class_id IN (SELECT value FROM json_each(?)) ORDER BY record_id ASC LIMIT 3000`).bind(classIdsJson).all()
            ]);

            const studentIds = map.results.map(r => r.student_id);
            if (studentIds.length > 0) {
              const studentIdsJson = JSON.stringify([...new Set(studentIds)]);
              [stds, att, hw, exs, wrs, attHis, hwHis, cns, ser] = await Promise.all([
                env.DB.prepare(`SELECT * FROM students WHERE id IN (SELECT value FROM json_each(?))`).bind(studentIdsJson).all(),
                env.DB.prepare(`SELECT * FROM attendance WHERE date = DATE('now', '+9 hours') AND student_id IN (SELECT value FROM json_each(?))`).bind(studentIdsJson).all(),
                env.DB.prepare(`SELECT * FROM homework WHERE date = DATE('now', '+9 hours') AND student_id IN (SELECT value FROM json_each(?))`).bind(studentIdsJson).all(),
                env.DB.prepare(`SELECT * FROM ${examTables.sessions} WHERE student_id IN (SELECT value FROM json_each(?)) ORDER BY exam_date DESC, id DESC LIMIT 300`).bind(studentIdsJson).all(),
                env.DB.prepare(`SELECT w.* FROM ${examTables.wrongs} w
                  JOIN (SELECT id, student_id FROM ${examTables.sessions}
                        WHERE student_id IN (SELECT value FROM json_each(?))
                        ORDER BY exam_date DESC, id DESC LIMIT 300) s
                    ON s.id = w.session_id AND s.student_id = w.student_id`).bind(studentIdsJson).all(),
                env.DB.prepare(`SELECT * FROM attendance WHERE date >= DATE('now', '+9 hours', '-14 days') AND student_id IN (SELECT value FROM json_each(?))`).bind(studentIdsJson).all(),
                env.DB.prepare(`SELECT * FROM homework WHERE date >= DATE('now', '+9 hours', '-14 days') AND student_id IN (SELECT value FROM json_each(?))`).bind(studentIdsJson).all(),
                env.DB.prepare(`SELECT * FROM consultations WHERE student_id IN (SELECT value FROM json_each(?)) ORDER BY date DESC`).bind(studentIdsJson).all(),
                env.DB.prepare(`SELECT * FROM school_exam_records WHERE is_deleted = 0 AND student_id IN (SELECT value FROM json_each(?)) ORDER BY exam_year DESC, semester DESC LIMIT 500`).bind(studentIdsJson).all()
              ]);
            } else {
              stds = { results: [] };
              att = { results: [] };
              hw = { results: [] };
              exs = { results: [] };
              wrs = { results: [] };
              attHis = { results: [] };
              hwHis = { results: [] };
              cns = { results: [] };
              ser = { results: [] };
            }
          }

          const reportExamCohortStats = await buildReportExamCohortStats(
            env,
            exs.results,
            stds.results,
            clss.results,
            map.results
          );
          const provisionalSessions = examTables.ready
            ? exs.results.filter(row => row.scoring_status === 'provisional') : [];
          if (provisionalSessions.length) {
            const unchecked = await env.DB.prepare(`
              SELECT i.session_id, json_group_array(i.order_no) AS question_nos
              FROM json_each(?) visible
              JOIN ${examTables.items} i ON i.session_id=visible.value
              WHERE i.result_status='unchecked' GROUP BY i.session_id
            `).bind(JSON.stringify(provisionalSessions.map(row => row.id))).all();
            const bySession = new Map(unchecked.results.map(row => [row.session_id, JSON.parse(row.question_nos)]));
            for (const row of provisionalSessions) {
              const questionNos = bySession.get(row.id);
              if (questionNos?.length === row.missing_count) row.unchecked_question_nos = questionNos;
            }
          }
          const analysisArchiveFiles = getInitialDataArchiveCandidates(exs.results);
          const questionReviewRows = [];
          const analysisMetaRows = [];
          if (analysisArchiveFiles.length > 0) {
            const analysisBatchSize = 90;
            for (let offset = 0; offset < analysisArchiveFiles.length; offset += analysisBatchSize) {
              const batch = analysisArchiveFiles.slice(offset, offset + analysisBatchSize);
              const markers = batch.map(() => '?').join(',');

              const [reviewRes, metaRes] = await Promise.all([
                env.DB.prepare(`SELECT * FROM exam_question_reviews WHERE archive_file IN (${markers})`).bind(...batch).all(),
                env.DB.prepare(`SELECT * FROM exam_analysis_meta WHERE archive_file IN (${markers})`).bind(...batch).all()
              ]);

              questionReviewRows.push(...(reviewRes.results || []));
              analysisMetaRows.push(...(metaRes.results || []));
            }
          }

          return new Response(JSON.stringify({
            viewer,
            students: normalizeApStudentRows(stds.results),
            classes: clss.results,
            class_students: map.results,
            attendance: att.results,
            homework: hw.results,
            exam_sessions: exs.results,
            wrong_answers: wrs.results,
            class_exam_assignments: cea.results,
            attendance_history: attHis.results,
            homework_history: hwHis.results,
            consultations: cns.results,
            operation_memos: opm.results,
            exam_schedules: exS.results,
            academy_schedules: acs.results,
            public_holidays: await readStaffPublicHolidays(env),
            school_exam_records: ser.results,
            journals: jou.results,
            class_textbooks: txt.results,
            class_daily_records: cdr.results,
            class_daily_progress: cdp.results,
            timetable_classes: timetableClasses.results,
            timetable_class_students: ttAllClassStudents.results,
            timetable_students: normalizeApStudentRows(ttAllStudents.results),
            timetable_class_textbooks: isAdminUser(teacher) ? txt.results : ttAllClassTextbooks.results,
            timetable_class_daily_records: ttAllDailyRecords.results,
            timetable_class_daily_progress: ttAllDailyProgress.results,
            report_exam_cohort_stats: reportExamCohortStats,
            ...(qualityConfigured(env) ? { question_reports_enabled: true } : {}),
            exam_question_reviews: questionReviewRows,
            exam_analysis_meta: analysisMetaRows,
            ...classProgressInitialData,
            ...foundationData
          }), { headers });
        }

        // --- 5. 학생 관리 ---


        // --- 6. 출결 및 숙제 ---

        // --- 6B. 숙제 사진 확인 QR 시스템 ---
        if (resource === 'homework-photo') {
          const teacher = await verifyAuth(request, env);
          const routed = await handleHomeworkPhoto(request, env, teacher, path, url);
          if (routed) return routed;
        }

        if (resource === 'student-portal') {
          const teacher = await verifyAuth(request, env);
          const routed = await handleStudentPortal(request, env, teacher, path, url);
          if (routed) return routed;
        }

        if (resource === 'clinic-repeat') {
          const teacher = await verifyApmathAuth(request, env);
          if (!teacher) return jsonResponse({ error: 'Unauthorized' }, 401);
          const routed = await handleClinicRepeat(request, env, teacher, path, url);
          if (routed) return routed;
        }

        if (
          resource === 'study-materials' ||
          resource === 'material-unit-ranges' ||
          resource === 'material-question-tags' ||
          resource === 'class-material-assignments' ||
          resource === 'material-omr' ||
          resource === 'material-wrongs' ||
          resource === 'material-review'
        ) {
          const body = ['POST', 'PATCH'].includes(method) ? await readJsonBody(request) : {};
          const teacher = await verifyApmathAuth(request, env);
          const routed = await handleStudyMaterialWrongs(request, env, teacher, path, url, body);
          if (routed) return routed;
        }

        if (resource === 'wrong-clinics') {
          const isPublicWrongClinicRead = method === 'GET' && (path[2] === 'packet' || path[2] === 'set');
          const teacher = isPublicWrongClinicRead ? null : await verifyApmathAuth(request, env);
          const routed = await handleWrongClinics(request, env, teacher, path, url);
          if (routed) return routed;
        }

        if (resource === 'counsel-reports') {
          const teacher = await verifyApmathAuth(request, env);
          return await handleCounselReports(request, env, teacher, path, url);
        }

        if (resource === 'assignment-answer-policy-v1') {
          const teacher = await verifyApmathAuth(request, env);
          return await handleAssignmentAnswerPolicy(request, env, teacher, path);
        }

        if (
          resource === 'exam-blueprints' ||
          resource === 'archive-saved-papers' ||
          resource === 'class-exam-assignments' ||
          resource === 'exam-sessions' ||
          resource === 'exam-analysis' ||
          resource === 'student-reports'
        ) {
          const teacher = await verifyApmathAuth(request, env);
          const gradeRoute = await handleExamGrading(request, env, teacher, path, url);
          if (gradeRoute) return gradeRoute;
          const routed = await handleExams(request, env, teacher, path, url);
          if (routed) return routed;
        }

        if (
          resource === 'consultations' ||
          resource === 'student-report-archives' ||
          resource === 'operation-memos' ||
          resource === 'exam-schedules' ||
          resource === 'academy-schedules' ||
          resource === 'school-exam-records' ||
          resource === 'daily-journals'
        ) {
          const teacher = await verifyApmathAuth(request, env);
          const routed = await handleOperations(request, env, teacher, path, url);
          if (routed) return routed;
        }

        if (
          resource === 'class-textbooks' ||
          resource === 'class-daily-records' ||
          resource === 'class-daily-progress' ||
          resource === 'class-progress' ||
          resource === 'class-progress-phase' ||
          resource === 'class-progress-taxonomy'
        ) {
          const teacher = await verifyApmathAuth(request, env);
          const routed = await handleClassDaily(request, env, teacher, path, url);
          if (routed) return routed;
        }

        if (resource === 'ai') {
          const teacher = await verifyApmathAuth(request, env);
          const routed = await handleReportsAi(request, env, teacher, path, url);
          if (routed) return routed;
        }
        
        // --- 14. 장기 플래너 (Student Plans & Feedback) ---
        if (
          resource === 'planner' ||
          resource === 'planner-auth' ||
          resource === 'planner-auth-by-name'
        ) {
          const routed = await handlePlanner(request, env, {
            headers,
            path,
            url,
            method,
            helpers: {
              sha256hex,
              verifyAuth: resource === 'planner' ? verifyApmathAuth : verifyAuth,
              canAccessStudent,
              canAccessClass,
              todayKstDateString
            }
          });
          if (routed) return routed;
        }
      }

      return new Response(JSON.stringify({ error: 'API Endpoint Not Found' }), { status: 404, headers });
    } catch (err) {
      if (err instanceof OperationsWorkspaceForbidden) {
        return jsonResponse({ error: 'operations_workspace_forbidden' }, 403);
      }
      console.error('[worker] unhandled error:', err);
      if (String(err?.message || err).includes("exceeded D1's free tier daily row read limit")) {
        const reset = new Date();
        reset.setUTCHours(24, 0, 0, 0);
        return new Response(JSON.stringify({ error: 'database_read_limit', retryAt: reset.toISOString() }), {
          status: 503,
          headers: { ...headers, 'Retry-After': reset.toUTCString(), 'Cache-Control': 'no-store' }
        });
      }
      return new Response(JSON.stringify({ error: 'Internal server error' }), { status: 500, headers });
    }
}
export { D1BackupWorkflow } from './backup-workflow.js';
