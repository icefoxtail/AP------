import { sha256hex } from '../helpers/admin-db.js';
import { canAccessClass, isStaffUser } from '../helpers/foundation-db.js';
import { headers } from '../helpers/response.js';

const HOMEWORK_PHOTO_RETENTION_HOURS = 24 * 7;

function makeHomeworkPhotoId(prefix) {
  return `${prefix}_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
}

function responseJson(data, status = 200) {
  return new Response(JSON.stringify(data), { status, headers });
}

function getHomeworkPhotoBaseUrl(url, path) {
  const origin = url.origin;
  const apiIdx = path.indexOf('api');
  const baseParts = apiIdx > 0 ? path.slice(0, apiIdx) : [];
  const basePath = baseParts.length ? `/${baseParts.join('/')}/` : '/';
  return `${origin}${basePath}homework/`;
}

function buildHomeworkPhotoLink(url, path, assignmentId, studentId) {
  return `${getHomeworkPhotoBaseUrl(url, path)}?assignment_id=${encodeURIComponent(assignmentId)}&student_id=${encodeURIComponent(studentId)}`;
}

function normalizeHomeworkPhotoDate(value) {
  const str = String(value || '').trim();
  return /^\d{4}-\d{2}-\d{2}$/.test(str) ? str : '';
}

function normalizeHomeworkPhotoTime(value) {
  const str = String(value || '').trim();
  return /^\d{2}:\d{2}$/.test(str) ? str : '';
}

function buildHomeworkPhotoStatusStatements(env, studentId, date, status, guard = null) {
  const sid = String(studentId || '').trim();
  const safeDate = normalizeHomeworkPhotoDate(date);
  const safeStatus = String(status || '').trim();
  if (!sid || !safeDate || !safeStatus) return [];
  const guardSql = guard ? guard.sql : '1';
  const binds = guard?.binds || [];

  return [
    env.DB.prepare(`
      DELETE FROM homework
      WHERE student_id = ? AND date = ? AND ${guardSql}
    `).bind(sid, safeDate, ...binds),
    env.DB.prepare(`
      INSERT INTO homework (id, student_id, status, date, created_at)
      SELECT ?, ?, ?, ?, DATETIME('now') WHERE ${guardSql}
    `).bind(`${sid}_${safeDate}`, sid, safeStatus, safeDate, ...binds)
  ];
}

function getHomeworkPhotoAssignment(env, assignmentId) {
  return env.DB.prepare(`
    SELECT hpa.*, c.name AS class_name
    FROM homework_photo_assignments hpa
    LEFT JOIN classes c ON c.id = hpa.class_id
    WHERE hpa.id = ? AND COALESCE(hpa.status, 'active') != 'deleted'
  `).bind(assignmentId).first();
}

function getHomeworkPhotoDeleteAssignmentId(method, id, path) {
  if (method !== 'DELETE') return '';
  if (id === 'assignments' && path[3] && !path[4]) return String(path[3]).trim();
  if (id && !['assignments', 'overview', 'student-links', 'assignment', 'auth', 'submit', 'cancel', 'submissions'].includes(id)) {
    return String(id).trim();
  }
  return '';
}

function getHomeworkPhotoBucket(env) {
  if (env?.HOMEWORK_PHOTO_BUCKET) return env.HOMEWORK_PHOTO_BUCKET;
  if (env?.apmath_homework_photo) return env.apmath_homework_photo;
  if (env?.HOMEWORK_PHOTOS_BUCKET) return env.HOMEWORK_PHOTOS_BUCKET;
  return null;
}

function getHomeworkPhotoFileUrl(fileId) {
  const safeId = String(fileId || '').trim();
  return safeId ? `/api/homework-photo/file?file_id=${encodeURIComponent(safeId)}` : '';
}

function detectHomeworkPhotoFileKind(file = {}) {
  const fileType = String(file.file_type || '').trim().toLowerCase();
  const fileName = String(file.file_name || '').trim().toLowerCase();
  if (fileType.startsWith('image/')) return 'image';
  if (/\.(png|jpe?g|gif|webp|bmp|svg|heic|heif)$/i.test(fileName)) return 'image';
  return 'file';
}

function readHomeworkPhotoStudent(env, assignmentId, studentId) {
  return env.DB.prepare(`
    SELECT
      hpa.id AS assignment_id,
      hpa.class_id,
      hpa.title,
      hpa.description,
      hpa.due_date,
      hpa.due_time,
      hpa.status AS assignment_status,
      c.name AS class_name,
      hps.id AS submission_id,
      hps.is_submitted,
      hps.submitted_at,
      s.name AS student_name,
      s.student_pin,
      s.status AS student_status
    FROM homework_photo_assignments hpa
    JOIN homework_photo_submissions hps ON hps.assignment_id = hpa.id
    JOIN students s ON s.id = hps.student_id
    LEFT JOIN classes c ON c.id = hpa.class_id
    WHERE hpa.id = ? AND hps.student_id = ? AND COALESCE(hpa.status, 'active') != 'deleted'
  `).bind(assignmentId, studentId).first();
}

async function matchesHomeworkPhotoToken(studentId, pin, token) {
  return Boolean(pin && token && token === await sha256hex(`${studentId}:${pin}:student-portal:v1`));
}

async function checkHomeworkPhotoStudent(env, assignmentId, studentId, pin = '', token = '') {
  const row = await readHomeworkPhotoStudent(env, assignmentId, studentId);
  if (!row) return { authorized: false, status: 404, error: 'Not found' };
  if (row.student_status !== '재원') return { authorized: false, status: 403, error: 'Not active student' };
  const savedPin = String(row.student_pin || '').trim();
  const valid = savedPin && (token
    ? await matchesHomeworkPhotoToken(studentId, row.student_pin, token)
    : savedPin === String(pin).trim());
  if (!valid) {
    await new Promise(resolve => setTimeout(resolve, 1000));
    return { authorized: false, status: 401, error: 'PIN mismatch' };
  }
  return { authorized: true, row };
}

async function checkHomeworkPhotoStudentToken(env, studentId, token = '') {
  const sid = String(studentId || '').trim();
  const safeToken = String(token || '').trim();
  if (!sid || !safeToken) return false;
  const student = await env.DB.prepare(`
    SELECT id, student_pin, status
    FROM students
    WHERE id = ?
  `).bind(sid).first();
  if (!student || student.status !== '재원' || !String(student.student_pin || '').trim()) return false;
  return matchesHomeworkPhotoToken(student.id, student.student_pin, safeToken);
}

async function canReadHomeworkPhoto(env, teacher, classId, studentId, studentToken) {
  if (isStaffUser(teacher) && await canAccessClass(teacher, classId, env)) return true;
  return checkHomeworkPhotoStudentToken(env, studentId, studentToken);
}

function homeworkPhotoAssignmentResponse(row, studentId) {
  const response = responseJson({
    success: true,
    assignment: {
      id: row.assignment_id,
      class_id: row.class_id,
      class_name: row.class_name,
      title: row.title,
      description: row.description,
      due_date: row.due_date,
      due_time: row.due_time,
      status: row.assignment_status
    },
    student: { id: studentId, name: row.student_name },
    submission: { id: row.submission_id, is_submitted: row.is_submitted, submitted_at: row.submitted_at }
  });
  response.headers.set('Cache-Control', 'private, no-store');
  return response;
}

function sanitizeHomeworkPhotoFileName(fileName = '', fallbackExt = 'jpg') {
  const raw = String(fileName || '').trim();
  const safe = raw.replace(/[^a-zA-Z0-9._-]/g, '_').replace(/_+/g, '_').replace(/^_+|_+$/g, '');
  if (safe) return safe;
  return `file.${fallbackExt}`;
}

function getHomeworkPhotoFileExt(fileName = '', fileType = '') {
  const byName = String(fileName || '').trim().toLowerCase().match(/\.([a-z0-9]+)$/);
  if (byName?.[1]) return byName[1];
  const mime = String(fileType || '').trim().toLowerCase();
  if (mime === 'image/jpeg') return 'jpg';
  if (mime === 'image/png') return 'png';
  if (mime === 'image/webp') return 'webp';
  if (mime === 'image/gif') return 'gif';
  if (mime === 'image/heic') return 'heic';
  if (mime === 'image/heif') return 'heif';
  return 'jpg';
}

function buildHomeworkPhotoObjectKey(assignmentId, submissionId, fileId, fileName, fileType) {
  const ext = getHomeworkPhotoFileExt(fileName, fileType);
  const safeName = sanitizeHomeworkPhotoFileName(fileName, ext);
  return `homework-photo/${assignmentId}/${submissionId}/${fileId}-${safeName}`;
}

function isAllowedHomeworkPhotoMime(fileType = '') {
  const safe = String(fileType || '').trim().toLowerCase();
  return ['image/jpeg', 'image/png', 'image/webp', 'image/gif', 'image/heic', 'image/heif'].includes(safe);
}

function getHomeworkPhotoNowIso() {
  return new Date().toISOString();
}

function getHomeworkPhotoExpiresAt(hours = HOMEWORK_PHOTO_RETENTION_HOURS) {
  return new Date(Date.now() + hours * 60 * 60 * 1000).toISOString();
}

function isHomeworkPhotoExpired(file = {}) {
  if (!file?.expires_at) return false;
  const expiresAt = new Date(file.expires_at).getTime();
  return Number.isFinite(expiresAt) && expiresAt <= Date.now();
}

async function getHomeworkPhotoSubmissionWithAssignment(env, submissionId) {
  const safeSubmissionId = String(submissionId || '').trim();
  if (!safeSubmissionId) return null;
  return env.DB.prepare(`
    SELECT
      hps.id AS submission_id,
      hps.assignment_id,
      hps.student_id,
      hps.is_submitted,
      hps.submitted_at,
      hps.synced_homework_date,
      hps.synced_homework_status,
      hpa.class_id,
      hpa.title,
      hpa.due_date,
      hpa.due_time,
      hpa.status AS assignment_status,
      s.name AS student_name
    FROM homework_photo_submissions hps
    JOIN homework_photo_assignments hpa ON hpa.id = hps.assignment_id
    JOIN students s ON s.id = hps.student_id
    WHERE hps.id = ? AND COALESCE(hpa.status, 'active') != 'deleted'
  `).bind(safeSubmissionId).first();
}

export async function handleHomeworkPhoto(request, env, teacher, path, url) {
  const method = request.method;
  const resource = path[1];
  const id = path[2];

  if (resource !== 'homework-photo') return null;

  if (method === 'POST' && id === 'assignments') {
    const currentTeacher = teacher;
    if (!currentTeacher) return responseJson({ error: 'Unauthorized' }, 401);

    const d = await request.json();
    const classId = String(d.class_id || d.classId || '').trim();
    const title = String(d.title || '').trim();
    const description = String(d.description || '').trim();
    const dueDate = normalizeHomeworkPhotoDate(d.due_date || d.dueDate);
    const dueTime = normalizeHomeworkPhotoTime(d.due_time || d.dueTime);

    if (!classId || !title || !dueDate) {
      return responseJson({ success: false, error: 'class_id, title, due_date required' }, 400);
    }
    if (!(await canAccessClass(currentTeacher, classId, env))) {
      return responseJson({ error: 'Forbidden' }, 403);
    }

    const students = await env.DB.prepare(`
      SELECT id, name
      FROM students
      WHERE status = '재원'
        AND id IN (SELECT student_id FROM class_students WHERE class_id = ?)
      ORDER BY name ASC
    `).bind(classId).all();
    const studentList = students.results || [];
    const assignmentId = makeHomeworkPhotoId('hpa');
    const stmts = [
      env.DB.prepare(`
        INSERT INTO homework_photo_assignments (
          id, class_id, teacher_id, title, description, due_date, due_time, status, created_at, updated_at
        ) VALUES (?, ?, ?, ?, ?, ?, ?, 'active', DATETIME('now'), DATETIME('now'))
      `).bind(assignmentId, classId, currentTeacher.id, title, description, dueDate, dueTime)
    ];

    for (const s of studentList) {
      stmts.push(env.DB.prepare(`
        INSERT OR IGNORE INTO homework_photo_submissions (
          id, assignment_id, student_id, is_submitted, created_at, updated_at
        ) VALUES (?, ?, ?, 0, DATETIME('now'), DATETIME('now'))
      `).bind(makeHomeworkPhotoId('hps'), assignmentId, s.id));
    }
    await env.DB.batch(stmts);

    const links = studentList.map(s => ({
      student_id: s.id,
      name: s.name,
      url: buildHomeworkPhotoLink(url, path, assignmentId, s.id)
    }));

    return responseJson({ success: true, assignment_id: assignmentId, links });
  }

  const deleteAssignmentId = getHomeworkPhotoDeleteAssignmentId(method, id, path);
  if (deleteAssignmentId) {
    const currentTeacher = teacher;
    if (!currentTeacher) return responseJson({ error: 'Unauthorized' }, 401);

    const assignmentId = deleteAssignmentId;
    const assignment = await getHomeworkPhotoAssignment(env, assignmentId);
    if (!assignment) return responseJson({ success: false, error: 'Not found' }, 404);
    if (!(await canAccessClass(currentTeacher, assignment.class_id, env))) {
      return responseJson({ error: 'Forbidden' }, 403);
    }

    await env.DB.batch([
      env.DB.prepare(`
        UPDATE homework_photo_files
        SET deleted_at = COALESCE(deleted_at, DATETIME('now'))
        WHERE submission_id IN (
          SELECT id
          FROM homework_photo_submissions
          WHERE assignment_id = ?
        ) AND deleted_at IS NULL
      `).bind(assignmentId),
      env.DB.prepare(`
        UPDATE homework_photo_assignments
        SET status = 'deleted',
            updated_at = DATETIME('now')
        WHERE id = ?
      `).bind(assignmentId)
    ]);

    return responseJson({ success: true, deleted_id: assignmentId });
  }

  if (method === 'PATCH' && id === 'submissions' && path[3] && path[4] === 'reopen') {
    const currentTeacher = teacher;
    if (!currentTeacher) return responseJson({ error: 'Unauthorized' }, 401);

    const submission = await env.DB.prepare(`
      SELECT
        hps.id AS submission_id,
        hps.assignment_id,
        hps.student_id,
        hps.is_submitted,
        hps.submitted_at,
        hps.synced_homework_date,
        hps.synced_homework_status,
        hpa.class_id,
        hpa.title,
        hpa.due_date,
        hpa.due_time,
        hpa.status AS assignment_status,
        s.name AS student_name
      FROM homework_photo_submissions hps
      JOIN homework_photo_assignments hpa ON hpa.id = hps.assignment_id
      JOIN students s ON s.id = hps.student_id
      WHERE hps.id = ?
    `).bind(path[3]).first();
    if (!submission) return responseJson({ success: false, error: 'Not found' }, 404);
    if (!(await canAccessClass(currentTeacher, submission.class_id, env))) {
      return responseJson({ success: false, error: 'forbidden' }, 403);
    }
    if (String(submission.assignment_status || '').trim() === 'closed') {
      return responseJson({
        success: false,
        error: 'assignment_closed',
        message: '마감된 숙제는 다시 제출 요청을 할 수 없습니다.'
      }, 409);
    }
    if (String(submission.assignment_status || '').trim() === 'deleted') {
      return responseJson({
        success: false,
        error: 'assignment_deleted',
        message: '삭제된 숙제에는 다시 제출 요청을 할 수 없습니다.'
      }, 410);
    }

    await env.DB.batch([
      env.DB.prepare(`
        UPDATE homework_photo_files
        SET deleted_at = COALESCE(deleted_at, DATETIME('now'))
        WHERE submission_id = ? AND deleted_at IS NULL
      `).bind(submission.submission_id),
      env.DB.prepare(`
        UPDATE homework_photo_submissions
        SET is_submitted = 0,
            submitted_at = NULL,
            synced_homework_status = NULL,
            updated_at = DATETIME('now')
        WHERE id = ?
      `).bind(submission.submission_id)
    ]);

    return responseJson({ success: true, reopened: true, submission_id: submission.submission_id });
  }

  if (method === 'PATCH' && id && id !== 'assignments' && id !== 'overview' && id !== 'student-links' && id !== 'assignment' && id !== 'auth' && id !== 'submit' && id !== 'cancel' && id !== 'submissions' && path[3] !== 'close') {
    const currentTeacher = teacher;
    if (!currentTeacher) return responseJson({ error: 'Unauthorized' }, 401);

    const assignmentId = String(id || '').trim();
    const assignment = await getHomeworkPhotoAssignment(env, assignmentId);
    if (!assignment) return responseJson({ success: false, error: 'Not found' }, 404);
    if (!(await canAccessClass(currentTeacher, assignment.class_id, env))) {
      return responseJson({ error: 'Forbidden' }, 403);
    }

    const d = await request.json();
    const title = String(d.title || '').trim();
    const description = String(d.description || '').trim();
    const dueDate = normalizeHomeworkPhotoDate(d.due_date || d.dueDate);
    const dueTime = normalizeHomeworkPhotoTime(d.due_time || d.dueTime);

    if (!title || !dueDate) {
      return responseJson({ success: false, error: 'title, due_date required' }, 400);
    }

    await env.DB.prepare(`
      UPDATE homework_photo_assignments
      SET title = ?,
          description = ?,
          due_date = ?,
          due_time = ?,
          updated_at = DATETIME('now')
      WHERE id = ?
    `).bind(title, description, dueDate, dueTime, assignmentId).run();

    const updated = await getHomeworkPhotoAssignment(env, assignmentId);
    return responseJson({ success: true, assignment: updated });
  }

  if (method === 'GET' && id === 'assignments') {
    const currentTeacher = teacher;
    if (!currentTeacher) return responseJson({ error: 'Unauthorized' }, 401);

    const classId = String(url.searchParams.get('class_id') || '').trim();
    if (!classId) return responseJson({ success: false, error: 'class_id required' }, 400);
    if (!(await canAccessClass(currentTeacher, classId, env))) return responseJson({ error: 'Forbidden' }, 403);

    const res = await env.DB.prepare(`
      SELECT hpa.*,
             COUNT(hps.id) AS total,
             SUM(CASE WHEN hps.is_submitted = 1 THEN 1 ELSE 0 END) AS submitted
      FROM homework_photo_assignments hpa
      LEFT JOIN homework_photo_submissions hps ON hps.assignment_id = hpa.id
      WHERE hpa.class_id = ? AND COALESCE(hpa.status, 'active') != 'deleted'
      GROUP BY hpa.id
      ORDER BY hpa.due_date DESC, hpa.created_at DESC
      LIMIT 30
    `).bind(classId).all();

    return responseJson({ success: true, assignments: res.results || [] });
  }

  if (method === 'GET' && id === 'overview') {
    const currentTeacher = teacher;
    if (!currentTeacher) return responseJson({ error: 'Unauthorized' }, 401);

    const assignmentId = String(url.searchParams.get('assignment_id') || '').trim();
    if (!assignmentId) return responseJson({ success: false, error: 'assignment_id required' }, 400);

    const assignment = await getHomeworkPhotoAssignment(env, assignmentId);
    if (!assignment) return responseJson({ success: false, error: 'Not found' }, 404);
    if (!(await canAccessClass(currentTeacher, assignment.class_id, env))) return responseJson({ error: 'Forbidden' }, 403);

    const rows = await env.DB.prepare(`
      SELECT
        hps.id AS submission_id,
        hps.student_id,
        hps.is_submitted,
        hps.submitted_at,
        hps.synced_homework_status,
        s.name,
        s.parent_phone,
        s.guardian_name,
        COUNT(hpf.id) AS file_count,
        SUM(CASE WHEN hpf.expires_at IS NOT NULL AND hpf.expires_at <= DATETIME('now') THEN 1 ELSE 0 END) AS expired_file_count
      FROM homework_photo_submissions hps
      JOIN students s ON s.id = hps.student_id
      LEFT JOIN homework_photo_files hpf
        ON hpf.submission_id = hps.id AND hpf.deleted_at IS NULL
      WHERE hps.assignment_id = ?
      GROUP BY hps.id
      ORDER BY s.name ASC
    `).bind(assignmentId).all();

    const students = (rows.results || []).map(r => ({
      ...r,
      url: buildHomeworkPhotoLink(url, path, assignmentId, r.student_id)
    }));
    return responseJson({ success: true, assignment, students });
  }

  if (method === 'GET' && id === 'files') {
    const currentTeacher = teacher;
    if (!currentTeacher) return responseJson({ error: 'Unauthorized' }, 401);

    const submissionId = String(url.searchParams.get('submission_id') || '').trim();
    const assignmentId = String(url.searchParams.get('assignment_id') || '').trim();
    const studentId = String(url.searchParams.get('student_id') || '').trim();

    let submission = null;
    if (submissionId) {
      submission = await getHomeworkPhotoSubmissionWithAssignment(env, submissionId);
    } else if (assignmentId && studentId) {
      submission = await env.DB.prepare(`
        SELECT
          hps.id AS submission_id,
          hps.assignment_id,
          hps.student_id,
          hps.is_submitted,
          hps.submitted_at,
          hpa.class_id,
          hpa.title,
          hpa.due_date,
          hpa.due_time,
          s.name AS student_name
        FROM homework_photo_submissions hps
        JOIN homework_photo_assignments hpa ON hpa.id = hps.assignment_id
        JOIN students s ON s.id = hps.student_id
        WHERE hps.assignment_id = ? AND hps.student_id = ? AND COALESCE(hpa.status, 'active') != 'deleted'
      `).bind(assignmentId, studentId).first();
    } else {
      return responseJson({ success: false, error: 'submission_id or assignment_id, student_id required' }, 400);
    }

    if (!submission) return responseJson({ success: false, error: 'Not found' }, 404);
    if (!(await canAccessClass(currentTeacher, submission.class_id, env))) return responseJson({ error: 'Forbidden' }, 403);

    const rows = await env.DB.prepare(`
      SELECT id, submission_id, file_key, file_name, file_type, file_size, expires_at, created_at
      FROM homework_photo_files
      WHERE submission_id = ?
        AND deleted_at IS NULL
      ORDER BY created_at ASC, id ASC
    `).bind(submission.submission_id).all();

    const files = (rows.results || []).map(file => ({
      ...file,
      expired: isHomeworkPhotoExpired(file),
      kind: detectHomeworkPhotoFileKind(file),
      url: getHomeworkPhotoFileUrl(file.id)
    }));

    return responseJson({
      success: true,
      submission: {
        id: submission.submission_id,
        assignment_id: submission.assignment_id,
        student_id: submission.student_id,
        student_name: submission.student_name,
        is_submitted: submission.is_submitted,
        submitted_at: submission.submitted_at,
        title: submission.title,
        due_date: submission.due_date,
        due_time: submission.due_time
      },
      files
    });
  }

  if (method === 'GET' && id === 'file') {
    const fileId = String(url.searchParams.get('file_id') || '').trim();
    if (!fileId) return responseJson({ success: false, error: 'file_id required' }, 400);
    const studentToken = request.headers.get('X-Student-Token');
    if (!isStaffUser(teacher) && !studentToken) return responseJson({ error: 'Unauthorized' }, 401);

    const file = await env.DB.prepare(`
      SELECT f.id, f.file_key, f.file_name, f.file_type, f.expires_at, s.student_id, a.class_id
      FROM homework_photo_files f
      JOIN homework_photo_submissions s ON s.id = f.submission_id
      JOIN homework_photo_assignments a ON a.id = s.assignment_id
      WHERE f.id = ? AND f.deleted_at IS NULL AND COALESCE(a.status, 'active') != 'deleted'
    `).bind(fileId).first();
    if (!file || !(await canReadHomeworkPhoto(env, teacher, file.class_id, file.student_id, studentToken))) {
      return responseJson({ error: 'Not found' }, 404);
    }
    if (file.expires_at && new Date(file.expires_at).getTime() <= Date.now()) {
      return responseJson({ error: 'Expired' }, 410);
    }

    const bucket = getHomeworkPhotoBucket(env);
    if (!bucket) return responseJson({ success: false, error: 'r2_not_configured' }, 500);
    const object = await bucket.get(String(file.file_key || '').trim());
    if (!object) return responseJson({ error: 'Not found' }, 404);

    const type = String(file.file_type || object.httpMetadata?.contentType || '').trim().toLowerCase();
    const isPhoto = isAllowedHomeworkPhotoMime(type);
    const fileHeaders = new Headers(headers);
    fileHeaders.set('Content-Type', isPhoto ? type : 'application/octet-stream');
    fileHeaders.set('Cache-Control', 'private, no-store');
    fileHeaders.set('X-Content-Type-Options', 'nosniff');
    fileHeaders.set('Content-Disposition',
      `${isPhoto ? 'inline' : 'attachment'}; filename="${sanitizeHomeworkPhotoFileName(file.file_name)}"`);
    return new Response(object.body, { status: 200, headers: fileHeaders });
  }

  if (method === 'GET' && id === 'student-links') {
    const currentTeacher = teacher;
    if (!currentTeacher) return responseJson({ error: 'Unauthorized' }, 401);

    const assignmentId = String(url.searchParams.get('assignment_id') || '').trim();
    const assignment = await getHomeworkPhotoAssignment(env, assignmentId);
    if (!assignment) return responseJson({ success: false, error: 'Not found' }, 404);
    if (!(await canAccessClass(currentTeacher, assignment.class_id, env))) return responseJson({ error: 'Forbidden' }, 403);

    const rows = await env.DB.prepare(`
      SELECT hps.student_id, s.name
      FROM homework_photo_submissions hps
      JOIN students s ON s.id = hps.student_id
      WHERE hps.assignment_id = ?
      ORDER BY s.name ASC
    `).bind(assignmentId).all();
    const links = (rows.results || []).map(s => ({
      student_id: s.student_id,
      name: s.name,
      url: buildHomeworkPhotoLink(url, path, assignmentId, s.student_id)
    }));
    return responseJson({ success: true, assignment, links });
  }

  if (method === 'GET' && id === 'assignment') {
    const assignmentId = String(url.searchParams.get('assignment_id') || '').trim();
    const studentId = String(url.searchParams.get('student_id') || '').trim();
    if (!assignmentId || !studentId) {
      return responseJson({ success: false, error: 'assignment_id, student_id required' }, 400);
    }

    const studentToken = request.headers.get('X-Student-Token');
    if (!isStaffUser(teacher) && !studentToken) return responseJson({ error: 'Unauthorized' }, 401);
    const row = await readHomeworkPhotoStudent(env, assignmentId, studentId);
    if (!row || !(await canReadHomeworkPhoto(env, teacher, row.class_id, studentId, studentToken))) {
      return responseJson({ success: false, error: 'Not found' }, 404);
    }
    return homeworkPhotoAssignmentResponse(row, studentId);
  }

  if (method === 'POST' && id === 'auth') {
    const d = await request.json();
    const assignmentId = String(d.assignment_id || '').trim();
    const studentId = String(d.student_id || '').trim();
    const pin = String(d.pin || '').trim();
    const token = String(request.headers.get('X-Student-Token') || '').trim();
    const auth = await checkHomeworkPhotoStudent(env, assignmentId, studentId, pin, token);
    if (!auth.authorized) {
      return responseJson({ success: false, error: auth.error }, auth.status || 403);
    }
    return homeworkPhotoAssignmentResponse(auth.row, studentId);
  }

  if (method === 'POST' && id === 'submit') {
    const d = await request.json();
    const assignmentId = String(d.assignment_id || '').trim();
    const studentId = String(d.student_id || '').trim();
    const pin = String(d.pin || '').trim();
    const auth = await checkHomeworkPhotoStudent(env, assignmentId, studentId, pin);
    if (!auth.authorized) {
      return responseJson({ success: false, error: auth.error }, auth.status || 403);
    }

    const row = auth.row;
    if (row.assignment_status === 'closed') {
      return responseJson({ success: false, error: 'assignment_closed', message: '마감된 숙제입니다.' }, 409);
    }
    await env.DB.batch([
      env.DB.prepare(`
        UPDATE homework_photo_submissions
        SET is_submitted = 1,
            submitted_at = COALESCE(submitted_at, DATETIME('now')),
            synced_homework_date = ?,
            synced_homework_status = '완료',
            updated_at = DATETIME('now')
        WHERE id = ?
      `).bind(row.due_date, row.submission_id),
      ...buildHomeworkPhotoStatusStatements(env, studentId, row.due_date, '완료'),
    ]);

    return responseJson({ success: true });
  }

  if (method === 'POST' && id === 'upload') {
    const form = await request.formData();
    const assignmentId = String(form.get('assignment_id') || '').trim();
    const studentId = String(form.get('student_id') || '').trim();
    const pin = String(form.get('pin') || '').trim();
    const token = String(request.headers.get('X-Student-Token') || '').trim();
    const auth = await checkHomeworkPhotoStudent(env, assignmentId, studentId, pin, token);
    if (!auth.authorized) {
      return responseJson({ success: false, error: auth.error }, auth.status || 403);
    }

    const row = auth.row;
    if (row.assignment_status === 'deleted') {
      return responseJson({ success: false, error: 'assignment_deleted', message: '삭제된 숙제입니다.' }, 410);
    }
    if (Number(row.is_submitted || 0) === 1) {
      if (!String(row.submitted_at || '').trim()) {
        return responseJson({ success: false, error: 'submission_receipt_unavailable', message: '저장 시각을 확인할 수 없습니다. 선생님께 문의해 주세요.' }, 409);
      }
      return responseJson({ success: true, submitted: true, already_submitted: true, submitted_at: row.submitted_at });
    }
    if (row.assignment_status === 'closed') {
      return responseJson({ success: false, error: 'assignment_closed', message: '마감된 숙제입니다.' }, 409);
    }

    const entries = [];
    for (const value of form.getAll('files')) entries.push(value);
    for (const value of form.getAll('file')) entries.push(value);
    const files = entries.filter(file => file && typeof file.arrayBuffer === 'function');
    if (!files.length) {
      return responseJson({ success: false, error: 'files_required', message: '사진 파일을 선택해 주세요.' }, 400);
    }
    if (files.length > 3) {
      return responseJson({ success: false, error: 'too_many_files', message: '사진은 최대 3장까지 업로드할 수 있습니다.' }, 400);
    }

    let totalSize = 0;
    for (const file of files) {
      const size = Number(file.size || 0);
      totalSize += size;
      if (!isAllowedHomeworkPhotoMime(file.type)) {
        return responseJson({ success: false, error: 'invalid_file_type', message: '이미지 파일만 업로드할 수 있습니다.' }, 400);
      }
      if (size <= 0) {
        return responseJson({ success: false, error: 'invalid_file_size', message: '비어 있는 파일은 업로드할 수 없습니다.' }, 400);
      }
      if (size > 6 * 1024 * 1024) {
        return responseJson({ success: false, error: 'file_too_large', message: '파일당 최대 6MB까지 업로드할 수 있습니다.' }, 400);
      }
    }
    if (totalSize > 18 * 1024 * 1024) {
      return responseJson({ success: false, error: 'total_size_exceeded', message: '전체 파일 용량은 최대 18MB까지 업로드할 수 있습니다.' }, 400);
    }

    const bucket = getHomeworkPhotoBucket(env);
    if (!bucket) {
      return responseJson({ success: false, error: 'r2_not_configured', message: '사진 저장 준비가 아직 완료되지 않았습니다. 선생님께 말씀해주세요.' }, 500);
    }

    const uploadedKeys = [];
    const fileRows = [];
    let batchStarted = false;
    const removeUploads = () => Promise.allSettled(uploadedKeys.map(async key => bucket.delete(key)));
    try {
      for (const file of files) {
        const fileId = makeHomeworkPhotoId('hpf');
        const objectKey = buildHomeworkPhotoObjectKey(assignmentId, row.submission_id, fileId, file.name, file.type);
        const body = await file.arrayBuffer();
        uploadedKeys.push(objectKey);
        await bucket.put(objectKey, body, {
          httpMetadata: {
            contentType: String(file.type || 'application/octet-stream')
          }
        });
        fileRows.push({
          id: fileId,
          submission_id: row.submission_id,
          file_key: objectKey,
          file_name: String(file.name || ''),
          file_type: String(file.type || ''),
          file_size: Number(file.size || 0),
          expires_at: getHomeworkPhotoExpiresAt()
        });
      }

      const submittedAt = getHomeworkPhotoNowIso();
      const ownsUpload = { sql: 'EXISTS (SELECT 1 FROM homework_photo_files WHERE id = ?)', binds: [fileRows[0].id] };
      const statements = [
        env.DB.prepare(`
          INSERT INTO homework_photo_files (
            id, submission_id, file_key, file_name, file_type, file_size, expires_at, created_at
          )
          SELECT json_extract(f.value, '$.id'), hs.id, json_extract(f.value, '$.file_key'),
                 json_extract(f.value, '$.file_name'), json_extract(f.value, '$.file_type'),
                 json_extract(f.value, '$.file_size'), json_extract(f.value, '$.expires_at'), DATETIME('now')
          FROM homework_photo_submissions hs
          JOIN homework_photo_assignments ha ON ha.id = hs.assignment_id
          JOIN students s ON s.id = hs.student_id
          CROSS JOIN json_each(?) f
          WHERE hs.id = ? AND COALESCE(hs.is_submitted, 0) = 0
            AND COALESCE(ha.status, 'active') NOT IN ('closed', 'deleted')
            AND ha.due_date IS ? AND s.status = '재원' AND s.student_pin = ?
        `).bind(JSON.stringify(fileRows), row.submission_id, row.due_date, row.student_pin),
        env.DB.prepare(`
          UPDATE homework_photo_submissions
          SET is_submitted = 1, submitted_at = ?, synced_homework_date = ?,
              synced_homework_status = '완료', updated_at = DATETIME('now')
          WHERE id = ? AND ${ownsUpload.sql}
        `).bind(submittedAt, row.due_date, row.submission_id, ...ownsUpload.binds),
        ...buildHomeworkPhotoStatusStatements(env, studentId, row.due_date, '완료', ownsUpload),
      ];
      batchStarted = true;
      const [inserted] = await env.DB.batch(statements);
      if (inserted.meta.changes === 0) {
        await removeUploads();
        return responseJson({
          success: false, error: 'submission_changed', message: '숙제 상태가 바뀌었습니다. 화면을 다시 열어 확인해 주세요.'
        }, 409);
      }

      return responseJson({
        success: true,
        submitted: true,
        file_count: fileRows.length,
        submitted_at: submittedAt
      });
    } catch (e) {
      // The response to a committed D1 batch can fail. Only remove objects
      // when the database could not have linked them, or reported zero rows.
      if (!batchStarted) await removeUploads();
      console.error('[homework-photo/upload] failed:', e);
      return responseJson({ success: false, error: 'upload_failed', message: '사진 업로드 중 오류가 발생했습니다.' }, 500);
    }
  }

  if (method === 'POST' && id === 'cancel') {
    const d = await request.json();
    const assignmentId = String(d.assignment_id || d.assignmentId || '').trim();
    const studentId = String(d.student_id || d.studentId || '').trim();
    const pin = String(d.pin || '').trim();
    const studentToken = String(d.student_token || d.studentToken || d.token || request.headers.get('X-Student-Token') || '').trim();

    if (!assignmentId || !studentId) {
      return responseJson({ success: false, error: 'assignment_id, student_id required' }, 400);
    }

    const assignment = await getHomeworkPhotoAssignment(env, assignmentId);
    if (!assignment) return responseJson({ success: false, error: 'Not found' }, 404);

    let authorized = false;
    const currentTeacher = teacher;
    if (currentTeacher) {
      authorized = await canAccessClass(currentTeacher, assignment.class_id, env);
    }

    if (!authorized && studentToken) {
      authorized = await checkHomeworkPhotoStudentToken(env, studentId, studentToken);
    }

    if (!authorized) {
      const auth = await checkHomeworkPhotoStudent(env, assignmentId, studentId, pin);
      authorized = !!auth.authorized;
    }

    if (!authorized) {
      await new Promise(resolve => setTimeout(resolve, 800));
      return responseJson({ success: false, error: 'Unauthorized' }, 401);
    }

    const submission = await env.DB.prepare(`
      SELECT id
      FROM homework_photo_submissions
      WHERE assignment_id = ? AND student_id = ?
    `).bind(assignmentId, studentId).first();

    if (!submission) {
      return responseJson({ success: false, error: 'Submission not found' }, 404);
    }

    await env.DB.batch([
      env.DB.prepare(`
        UPDATE homework_photo_submissions
        SET is_submitted = 0,
            submitted_at = NULL,
            synced_homework_date = ?,
            synced_homework_status = '미완료',
            updated_at = DATETIME('now')
        WHERE id = ?
      `).bind(assignment.due_date, submission.id),
      ...buildHomeworkPhotoStatusStatements(env, studentId, assignment.due_date, '미완료'),
    ]);

    return responseJson({ success: true, is_submitted: 0, status: '미제출' });
  }

  if (method === 'PATCH' && path[3] === 'close') {
    const currentTeacher = teacher;
    if (!currentTeacher) return responseJson({ error: 'Unauthorized' }, 401);
    const assignmentId = String(id || '').trim();
    const assignment = await getHomeworkPhotoAssignment(env, assignmentId);
    if (!assignment) return responseJson({ success: false, error: 'Not found' }, 404);
    if (!(await canAccessClass(currentTeacher, assignment.class_id, env))) return responseJson({ error: 'Forbidden' }, 403);

    const pending = await env.DB.prepare(`
      SELECT id, student_id
      FROM homework_photo_submissions
      WHERE assignment_id = ? AND is_submitted = 0
    `).bind(assignmentId).all();
    const stmts = [
      env.DB.prepare("UPDATE homework_photo_assignments SET status = 'closed', updated_at = DATETIME('now') WHERE id = ?").bind(assignmentId)
    ];
    for (const s of (pending.results || [])) {
      stmts.push(env.DB.prepare(`
        UPDATE homework_photo_submissions
        SET synced_homework_date = ?,
            synced_homework_status = '미완료',
            updated_at = DATETIME('now')
        WHERE id = ? AND is_submitted = 0
      `).bind(assignment.due_date, s.id));
      const pendingSubmission = {
        sql: 'EXISTS (SELECT 1 FROM homework_photo_submissions WHERE id = ? AND is_submitted = 0)', binds: [s.id]
      };
      stmts.push(...buildHomeworkPhotoStatusStatements(env, s.student_id, assignment.due_date, '미완료', pendingSubmission));
    }
    await env.DB.batch(stmts);
    return responseJson({ success: true, closed_count: (pending.results || []).length });
  }

  return null;
}
