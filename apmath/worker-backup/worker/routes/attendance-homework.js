import { readPublicHolidayDates } from '../helpers/public-holidays.js';
import { jsonResponse } from '../helpers/response.js';
import { canAccessStudent, isAdminUser } from '../helpers/foundation-db.js';

function todayKstDateString() {
  return new Date(new Date().getTime() + (9 * 60 * 60 * 1000)).toISOString().split('T')[0];
}

async function getTeacherStudentIds(env, teacher) {
  const tcls = await env.DB.prepare('SELECT class_id FROM teacher_classes WHERE teacher_id = ?').bind(teacher.id).all();
  const classIds = (tcls.results || []).map(r => r.class_id);
  if (!classIds.length) return { classIds, studentIds: [] };
  const cMarkers = classIds.map(() => '?').join(',');
  const map = await env.DB.prepare(`SELECT student_id FROM class_students WHERE class_id IN (${cMarkers})`).bind(...classIds).all();
  return {
    classIds,
    studentIds: [...new Set((map.results || []).map(r => r.student_id))]
  };
}

function normalizeText(value) {
  if (Array.isArray(value)) {
    return value.map(v => String(v || '').trim()).filter(Boolean).join(',');
  }
  return String(value ?? '').trim();
}


async function getAttendanceClassStudentMeta(env, classIds = [], studentIds = []) {
  const safeClassIds = [...new Set((classIds || []).map(v => String(v || '').trim()).filter(Boolean))];
  const safeStudentIds = [...new Set((studentIds || []).map(v => String(v || '').trim()).filter(Boolean))];
  const where = [];
  const binds = [];
  if (safeClassIds.length) {
    where.push(`cs.class_id IN (${safeClassIds.map(() => '?').join(',')})`);
    binds.push(...safeClassIds);
  }
  if (safeStudentIds.length) {
    where.push(`cs.student_id IN (${safeStudentIds.map(() => '?').join(',')})`);
    binds.push(...safeStudentIds);
  }
  const whereSql = where.length ? `WHERE ${where.join(' AND ')}` : '';
  const result = await env.DB.prepare(`
    SELECT
      cs.class_id,
      cs.student_id,
      (
        SELECT se.start_date
        FROM student_enrollments se
        WHERE se.student_id = cs.student_id
          AND se.class_id = cs.class_id
          AND COALESCE(se.status, 'active') = 'active'
        ORDER BY COALESCE(se.start_date, se.created_at) DESC
        LIMIT 1
      ) AS enrollment_start_date,
      (
        SELECT se.created_at
        FROM student_enrollments se
        WHERE se.student_id = cs.student_id
          AND se.class_id = cs.class_id
          AND COALESCE(se.status, 'active') = 'active'
        ORDER BY COALESCE(se.start_date, se.created_at) DESC
        LIMIT 1
      ) AS enrollment_created_at,
      s.created_at AS student_created_at
    FROM class_students cs
    LEFT JOIN students s ON s.id = cs.student_id
    ${whereSql}
  `).bind(...binds).all();
  return result.results || [];
}

async function handleAttendanceHistory(env, teacher, url) {
  const date = url.searchParams.get('date') || todayKstDateString();

  const next = await env.DB.prepare('SELECT MIN(effective_date) AS date FROM rollover_class_rosters WHERE effective_date>?').bind(date).first();
  if (next?.date) {
    const roster = await env.DB.prepare(`
      SELECT r.student_id AS id,s.name,s.school_name,r.class_id,r.class_name,r.grade
      FROM rollover_class_rosters r JOIN students s ON s.id=r.student_id
      WHERE r.effective_date=? AND (?=1 OR r.teacher_id=?) AND date(s.created_at)<=?
      ORDER BY r.class_name,s.name
    `).bind(next.date,Number(isAdminUser(teacher)),teacher.id,date).all();
    const records = async table => (await env.DB.prepare(`
      SELECT a.* FROM ${table} a WHERE a.date=? AND EXISTS
        (SELECT 1 FROM rollover_class_rosters r WHERE r.student_id=a.student_id AND r.effective_date=? AND (?=1 OR r.teacher_id=?))
    `).bind(date,next.date,Number(isAdminUser(teacher)),teacher.id).all()).results;
    return jsonResponse({roster:roster.results,attendance:await records('attendance'),homework:await records('homework')});
  }
  if (isAdminUser(teacher)) {
    const [att, hw] = await Promise.all([
      env.DB.prepare('SELECT * FROM attendance WHERE date = ?').bind(date).all(),
      env.DB.prepare('SELECT * FROM homework WHERE date = ?').bind(date).all()
    ]);
    return jsonResponse({ attendance: att.results, homework: hw.results, date });
  }

  const { studentIds } = await getTeacherStudentIds(env, teacher);
  if (!studentIds.length) return jsonResponse({ attendance: [], homework: [], date });
  const sMarkers = studentIds.map(() => '?').join(',');
  const [att, hw] = await Promise.all([
    env.DB.prepare(`SELECT * FROM attendance WHERE date = ? AND student_id IN (${sMarkers})`).bind(date, ...studentIds).all(),
    env.DB.prepare(`SELECT * FROM homework WHERE date = ? AND student_id IN (${sMarkers})`).bind(date, ...studentIds).all()
  ]);
  return jsonResponse({ attendance: att.results, homework: hw.results, date });
}

async function handleAttendanceMonth(env, teacher, url) {
  const month = String(url.searchParams.get('month') || '').trim();
  if (!/^\d{4}-\d{2}$/.test(month)) {
    return jsonResponse({ success: false, message: 'month must be YYYY-MM' }, 400);
  }

  const [year, monthNo] = month.split('-').map(Number);
  const endDay = new Date(year, monthNo, 0).getDate();
  const startDate = `${month}-01`;
  const endDate = `${month}-${String(endDay).padStart(2, '0')}`;

  const [historicalDate, publicHolidays] = await Promise.all([
    env.DB.prepare('SELECT MIN(effective_date) AS date FROM rollover_class_rosters WHERE effective_date>?').bind(startDate).first(),
    readPublicHolidayDates(env, startDate, endDate)
  ]);
  const roster = historicalDate?.date ? (await env.DB.prepare(`
    SELECT r.student_id AS id,s.name,s.school_name,r.class_id,r.class_name,r.grade,c.grade AS class_grade,
      c.teacher_name,c.schedule_days,r.effective_date,s.created_at AS student_created_at
    FROM rollover_class_rosters r JOIN students s ON s.id=r.student_id JOIN classes c ON c.id=r.class_id
    WHERE r.effective_date=? AND (?=1 OR r.teacher_id=?)
  `).bind(historicalDate.date,Number(isAdminUser(teacher)),teacher.id).all()).results : [];
  const history={rollover_date:historicalDate?.date || null,rollover_roster:roster};
  if (isAdminUser(teacher)) {
    const [att, hw, acs, meta] = await Promise.all([
      env.DB.prepare('SELECT * FROM attendance WHERE date BETWEEN ? AND ? ORDER BY date ASC').bind(startDate, endDate).all(),
      env.DB.prepare('SELECT * FROM homework WHERE date BETWEEN ? AND ? ORDER BY date ASC').bind(startDate, endDate).all(),
      env.DB.prepare('SELECT * FROM academy_schedules WHERE is_deleted = 0 AND schedule_date BETWEEN ? AND ? ORDER BY schedule_date ASC, start_time ASC, created_at ASC').bind(startDate, endDate).all(),
      getAttendanceClassStudentMeta(env)
    ]);
    return jsonResponse({ success: true, month, public_holidays: publicHolidays, ...history, attendance: att.results, homework: hw.results, academy_schedules: acs.results, class_student_meta: meta });
  }

  const current=await getTeacherStudentIds(env,teacher);
  const classIds=[...new Set([...current.classIds,...roster.map(r=>r.class_id)])];
  const studentIds=[...new Set([...current.studentIds,...roster.map(r=>r.id)])];
  if (!classIds.length || !studentIds.length) {
    const acs = await env.DB.prepare(`SELECT * FROM academy_schedules WHERE is_deleted = 0 AND schedule_date BETWEEN ? AND ? AND (target_scope = 'global' OR (target_scope = 'teacher' AND teacher_name = ?)) ORDER BY schedule_date ASC, start_time ASC, created_at ASC`).bind(startDate, endDate, teacher.name).all();
    return jsonResponse({ success: true, month, public_holidays: publicHolidays, ...history, attendance: [], homework: [], academy_schedules: acs.results, class_student_meta: [] });
  }

  const sMarkers = studentIds.map(() => '?').join(',');
  const [att, hw, acsForTeacher, meta] = await Promise.all([
    env.DB.prepare(`SELECT * FROM attendance WHERE date BETWEEN ? AND ? AND student_id IN (${sMarkers}) ORDER BY date ASC`).bind(startDate, endDate, ...studentIds).all(),
    env.DB.prepare(`SELECT * FROM homework WHERE date BETWEEN ? AND ? AND student_id IN (${sMarkers}) ORDER BY date ASC`).bind(startDate, endDate, ...studentIds).all(),
    env.DB.prepare(`SELECT * FROM academy_schedules WHERE is_deleted = 0 AND schedule_date BETWEEN ? AND ? AND (target_scope = 'global' OR (target_scope = 'teacher' AND teacher_name = ?) OR (target_scope = 'student' AND student_id IN (${sMarkers}))) ORDER BY schedule_date ASC, start_time ASC, created_at ASC`).bind(startDate, endDate, teacher.name, ...studentIds).all(),
    getAttendanceClassStudentMeta(env, classIds, studentIds)
  ]);
  const historicalIds=new Set(roster.map(r=>r.id));
  const currentIds=new Set(current.studentIds);
  const visible=(sid,date)=>(history.rollover_date && date<history.rollover_date ? historicalIds : currentIds).has(sid);
  return jsonResponse({ success: true, month, public_holidays: publicHolidays, ...history,
    attendance:att.results.filter(r=>visible(r.student_id,r.date)),homework:hw.results.filter(r=>visible(r.student_id,r.date)),
    academy_schedules:acsForTeacher.results.filter(r=>r.target_scope!=='student' || visible(r.student_id,r.schedule_date)), class_student_meta: meta });
}

async function handleAttendanceBatch(env, teacher, body) {
  const entries = Array.isArray(body.entries) ? body.entries : [];
  for (const { studentId } of entries) {
    if (!(await canAccessStudent(teacher, studentId, env))) return jsonResponse({ error: 'Forbidden' }, 403);
  }
  const stmts = entries.map(({ studentId, status, date }) =>
    env.DB.prepare(`
      INSERT INTO attendance (id, student_id, status, date, created_at, updated_at)
      VALUES (?, ?, ?, ?, DATETIME('now'), DATETIME('now'))
      ON CONFLICT(id) DO UPDATE SET
        status = excluded.status,
        updated_at = DATETIME('now')
    `).bind(`${studentId}_${date}`, studentId, status, date)
  );
  if (stmts.length) await env.DB.batch(stmts);
  return jsonResponse({ success: true });
}

async function handleHomeworkBatch(env, teacher, body) {
  const entries = Array.isArray(body.entries) ? body.entries : [];
  for (const { studentId } of entries) {
    if (!(await canAccessStudent(teacher, studentId, env))) return jsonResponse({ error: 'Forbidden' }, 403);
  }
  const stmts = entries.map(({ studentId, status, date }) =>
    env.DB.prepare("INSERT INTO homework (id, student_id, status, date, created_at) VALUES (?, ?, ?, ?, DATETIME('now')) ON CONFLICT(id) DO UPDATE SET status=excluded.status")
      .bind(`${studentId}_${date}`, studentId, status, date)
  );
  if (stmts.length) await env.DB.batch(stmts);
  return jsonResponse({ success: true });
}

async function handleAttendancePatch(env, teacher, body) {
  const studentId = body.studentId;
  const date = body.date;
  if (!studentId || !date) return jsonResponse({ success: false, message: 'studentId and date are required' }, 400);
  if (!(await canAccessStudent(teacher, studentId, env))) return jsonResponse({ error: 'Forbidden' }, 403);

  const hasStatus = Object.prototype.hasOwnProperty.call(body, 'status');
  const hasTags = Object.prototype.hasOwnProperty.call(body, 'tags');
  const hasMemo = Object.prototype.hasOwnProperty.call(body, 'memo');
  if (!hasStatus && !hasTags && !hasMemo) return jsonResponse({ success: false, message: 'status, tags, or memo is required' }, 400);

  const id = `${studentId}_${date}`;
  const existing = await env.DB.prepare('SELECT id FROM attendance WHERE id = ?').bind(id).first();
  if (!existing) {
    await env.DB.prepare(`
      INSERT INTO attendance (id, student_id, status, date, tags, memo, created_at, updated_at)
      VALUES (?, ?, ?, ?, ?, ?, DATETIME('now'), DATETIME('now'))
    `).bind(
      id,
      studentId,
      hasStatus ? normalizeText(body.status) : '\uBBF8\uAE30\uB85D',
      date,
      hasTags ? normalizeText(body.tags) : '',
      hasMemo ? normalizeText(body.memo) : ''
    ).run();
    return jsonResponse({ success: true });
  }

  const sets = [];
  const binds = [];
  if (hasStatus) { sets.push('status = ?'); binds.push(normalizeText(body.status)); }
  if (hasTags) { sets.push('tags = ?'); binds.push(normalizeText(body.tags)); }
  if (hasMemo) { sets.push('memo = ?'); binds.push(normalizeText(body.memo)); }
  sets.push("updated_at = DATETIME('now')");
  binds.push(id);
  await env.DB.prepare(`UPDATE attendance SET ${sets.join(', ')} WHERE id = ?`).bind(...binds).run();
  return jsonResponse({ success: true });
}

async function handleHomeworkPatch(env, teacher, body) {
  if (!(await canAccessStudent(teacher, body.studentId, env))) return jsonResponse({ error: 'Forbidden' }, 403);
  await env.DB.prepare(`
    INSERT INTO homework (id, student_id, status, date, created_at)
    VALUES (?, ?, ?, ?, DATETIME('now'))
    ON CONFLICT(id) DO UPDATE SET status = excluded.status
  `).bind(`${body.studentId}_${body.date}`, body.studentId, body.status, body.date).run();
  return jsonResponse({ success: true });
}

export async function handleAttendanceHomework(request, env, teacher, path, url, body = {}) {
  const method = request.method;
  const resource = path[1];

  if (resource === 'attendance-history' && method === 'GET') return handleAttendanceHistory(env, teacher, url);
  if (resource === 'attendance-month' && method === 'GET') return handleAttendanceMonth(env, teacher, url);
  if (resource === 'attendance-batch' && method === 'POST') return handleAttendanceBatch(env, teacher, body);
  if (resource === 'homework-batch' && method === 'POST') return handleHomeworkBatch(env, teacher, body);
  if (resource === 'attendance' && method === 'PATCH') return handleAttendancePatch(env, teacher, body);
  if (resource === 'homework' && method === 'PATCH') return handleHomeworkPatch(env, teacher, body);

  return null;
}
