import { examReadTables } from '../helpers/exam-grading-schema.js';
import { canAccessClass, getAllowedClassIds, isStaffUser } from '../helpers/foundation-db.js';
import { jsonResponse } from '../helpers/response.js';

const columnCacheByEnv = new WeakMap();

function todayKstDateString() {
  return new Date(Date.now() + 9 * 60 * 60 * 1000).toISOString().slice(0, 10);
}

function normalizeAssignmentArchiveFile(value) {
  const raw = String(value || '').trim();
  if (!raw) return '';
  if (raw.startsWith('MIXED:')) return raw;
  if (/^https?:\/\//i.test(raw)) return raw;
  let path = raw
    .replace(/^archive\//, '')
    .replace(/^\.\//, '')
    .replace(/^\/+/, '');
  if (!path) return '';
  if (/^(exams|assets|data)\//.test(path)) return path;
  if (!path.endsWith('.js')) path += '.js';
  return `exams/${path}`;
}

function getAssignmentArchiveCandidates(value) {
  const raw = String(value || '').trim();
  const normalized = normalizeAssignmentArchiveFile(raw);
  return [...new Set([raw, normalized].filter(Boolean))];
}

async function getTableColumnSet(env, tableName) {
  let cache = columnCacheByEnv.get(env);
  if (!cache) {
    cache = {};
    columnCacheByEnv.set(env, cache);
  }
  if (cache[tableName]) return cache[tableName];
  if (!/^[a-zA-Z0-9_]+$/.test(tableName)) return new Set();
  try {
    const res = await env.DB.prepare(`PRAGMA table_info(${tableName})`).all();
    const set = new Set((res.results || []).map(row => row.name).filter(Boolean));
    cache[tableName] = set;
    return set;
  } catch (e) {
    console.warn('[check-omr] column check failed:', tableName, e);
    return new Set();
  }
}

async function hasClassExamAssignmentExclusions(env) {
  const columns = await getTableColumnSet(env, 'class_exam_assignment_exclusions');
  return columns.has('assignment_id') && columns.has('student_id');
}

async function resolveCheckOmrAssignment(env, classId, examTitle, examDate, archiveFile) {
  try {
    const archiveCandidates = getAssignmentArchiveCandidates(archiveFile);
    if (archiveCandidates.length) {
      const markers = archiveCandidates.map(() => '?').join(',');
      const row = await env.DB.prepare(`
        SELECT id
        FROM class_exam_assignments
        WHERE class_id = ?
          AND exam_date = ?
          AND archive_file IN (${markers})
        ORDER BY updated_at DESC
        LIMIT 1
      `).bind(classId, examDate, ...archiveCandidates).first();
      if (row?.id) return row;
    }
    if (examTitle) {
      return await env.DB.prepare(`
        SELECT id
        FROM class_exam_assignments
        WHERE class_id = ?
          AND exam_date = ?
          AND exam_title = ?
        ORDER BY updated_at DESC
        LIMIT 1
      `).bind(classId, examDate, examTitle).first();
    }
  } catch (e) {
    console.warn('[check-omr] assignment lookup failed:', e);
  }
  return null;
}

async function handleQrClasses(request, env, teacher, url) {
  const currentTeacher = teacher;
  if (!currentTeacher) return jsonResponse({ error: 'Unauthorized' }, 401);

  const allowedClassIds = await getAllowedClassIds(env, currentTeacher);
  if (Array.isArray(allowedClassIds) && !allowedClassIds.length) {
    return jsonResponse({ success: true, classes: [] });
  }

  const where = ['(is_active != 0 OR is_active IS NULL)'];
  const classColumns = await getTableColumnSet(env, 'classes');
  const binds = [];
  if (Array.isArray(allowedClassIds)) {
    where.push(`id IN (${allowedClassIds.map(() => '?').join(',')})`);
    binds.push(...allowedClassIds);
  }

  const res = await env.DB.prepare(`
    SELECT id, name, grade, teacher_name${classColumns.has('grade_label') ? ', grade_label' : ''}
    FROM classes
    WHERE ${where.join(' AND ')}
    ORDER BY grade, name
  `).bind(...binds).all();
  return jsonResponse({ success: true, classes: res.results });
}

export async function handleCheckOmr(request, env, teacher, path, url) {
  const method = request.method;
  const resource = path[1];

  if (resource === 'check-pin' && method === 'POST') {
    return jsonResponse({ success: false, message: '학생 포털에서 로그인해 주세요.' }, 410);
  }

  if (resource === 'check-init' && method === 'GET') {
    if (!teacher) return jsonResponse({ error: 'Unauthorized' }, 401);
    if (!isStaffUser(teacher)) return jsonResponse({ error: 'Forbidden' }, 403);

    const classId = url.searchParams.get('class');
    if (!classId) return jsonResponse({ error: 'class required', students: [], submitted_sessions: [] }, 400);
    if (!(await canAccessClass(teacher, classId, env))) return jsonResponse({ error: 'Forbidden' }, 403);

    const examTitle = url.searchParams.get('exam') || '';
    const examDate = url.searchParams.get('date') || '';
    const qCount = parseInt(url.searchParams.get('q')) || 0;

    const archiveFile =
      url.searchParams.get('archiveFile') ||
      url.searchParams.get('archive_file') ||
      url.searchParams.get('archive') ||
      '';

    const todayKST = todayKstDateString();
    const targetDate = examDate || todayKST;
    const assignment = await resolveCheckOmrAssignment(env, classId, examTitle, targetDate, archiveFile);
    const canFilterExclusions = !!(assignment?.id && await hasClassExamAssignmentExclusions(env));

    const examTables = await examReadTables(env.DB);
    const managed = examTables.ready && assignment?.id && await env.DB.prepare(
      "SELECT 1 FROM exam_grade_paper WHERE a=? AND mode IN ('actual100','resyncing')",
    ).bind(assignment.id).first();
    const legacyColumns = examTables.ready ? null : await getTableColumnSet(env, 'exam_sessions');
    const hasClass = examTables.ready || legacyColumns.has('class_id');
    const hasAssignment = examTables.ready || legacyColumns.has(examTables.assignment);
    const linked = assignment?.id && hasAssignment;
    const linkedScope = linked
      ? `(${examTables.assignment} = ?${hasClass ? " AND (class_id = ? OR NULLIF(class_id, '') IS NULL)" : ''})`
      : '0';
    const classScope = hasClass
      ? `(exam_title = ? AND exam_date = ? AND class_id = ?${linked ? ` AND NULLIF(${examTables.assignment}, '') IS NULL` : ''})`
      : '0';
    const sessionScope = managed
      ? `${examTables.assignment} = ? AND class_id = ?`
      : `(${linkedScope} OR ${classScope})`;
    const sessionBinds = managed
      ? [assignment.id, classId]
      : [
          ...(linked ? [assignment.id, ...(hasClass ? [classId] : [])] : []),
          ...(hasClass ? [examTitle, targetDate, classId] : []),
        ];
    const [clsInfo, stds, sessions] = await Promise.all([
      env.DB.prepare('SELECT name FROM classes WHERE id = ?').bind(classId).first(),
      env.DB.prepare("SELECT id, name, school_name, grade FROM students WHERE id IN (SELECT student_id FROM class_students WHERE class_id = ?) AND status = '재원'").bind(classId).all(),
      env.DB.prepare(`
        SELECT id, student_id, exam_title, exam_date, score${examTables.ready ? ', scoring_status' : ''}
        FROM ${examTables.sessions} WHERE ${sessionScope}
          AND student_id IN (SELECT student_id FROM class_students WHERE class_id = ?)
      `).bind(...sessionBinds, classId).all()
    ]);

    if (assignment?.id && canFilterExclusions && Array.isArray(stds.results) && stds.results.length) {
      try {
        const studentIds = stds.results.map(row => row.id).filter(Boolean);
        if (studentIds.length) {
          const markers = studentIds.map(() => '?').join(',');
          const excluded = await env.DB.prepare(`
            SELECT student_id
            FROM class_exam_assignment_exclusions
            WHERE assignment_id = ?
              AND student_id IN (${markers})
          `).bind(assignment.id, ...studentIds).all();
          const excludedIds = new Set((excluded.results || []).map(row => String(row.student_id || '')));
          stds.results = stds.results.filter(row => !excludedIds.has(String(row.id || '')));
        }
      } catch (e) {
        console.warn('[check-omr] exclusion filter failed:', e);
      }
    }

    return jsonResponse({
      success: true,
      class_id: classId,
      class_name: clsInfo?.name || '알 수 없는 반',
      exam_title: examTitle,
      exam_date: targetDate,
      question_count: qCount,
      archive_file: archiveFile,
      students: stds.results,
      submitted_sessions: sessions.results
    });
  }

  if (resource === 'qr-classes' && method === 'GET') {
    return handleQrClasses(request, env, teacher, url);
  }

  return null;
}
