import { readPublicHolidayDates } from '../helpers/public-holidays.js';
import { jsonResponse } from '../helpers/response.js';
import { isAdminUser } from '../helpers/foundation-db.js';
import { trashStudentRecord } from './student-record-trash.js';

function todayKstDateString() {
  return new Date(new Date().getTime() + (9 * 60 * 60 * 1000)).toISOString().split('T')[0];
}

async function getTeacherStudentIds(env, teacher) {
  const tcls = await env.DB.prepare('SELECT class_id FROM teacher_classes WHERE teacher_id = ?').bind(teacher.id).all();
  const classIds = (tcls.results || []).map(r => r.class_id);
  if (!classIds.length) return { classIds, studentIds: [] };
  const map = await env.DB.prepare('SELECT student_id FROM class_students WHERE class_id IN (SELECT value FROM json_each(?))')
    .bind(JSON.stringify(classIds)).all();
  return {
    classIds,
    studentIds: [...new Set((map.results || []).map(r => r.student_id))]
  };
}

async function getCurrentAttendanceRoster(env, teacher) {
  const { results } = await env.DB.prepare(`
    SELECT s.id,s.name,s.school_name,s.grade,s.created_at AS student_created_at,
           c.id AS class_id,c.name AS class_name,c.grade AS class_grade,c.teacher_name,c.schedule_days
    FROM teacher_classes tc JOIN class_students cs ON cs.class_id=tc.class_id
    JOIN classes c ON c.id=cs.class_id JOIN students s ON s.id=cs.student_id
    WHERE tc.teacher_id=?
    ORDER BY c.name,s.name
  `).bind(teacher.id).all();
  return results || [];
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
    where.push('cs.class_id IN (SELECT value FROM json_each(?))');
    binds.push(JSON.stringify(safeClassIds));
  }
  if (safeStudentIds.length) {
    where.push('cs.student_id IN (SELECT value FROM json_each(?))');
    binds.push(JSON.stringify(safeStudentIds));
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

async function rolloverRosterScope(env, teacher, date) {
  const { results } = await env.DB.prepare(`
    SELECT name FROM sqlite_master WHERE type = 'table'
      AND name IN ('rollover_class_rosters', 'rollover_class_roster_teachers')
  `).bind().all();
  const tables = new Set((results || []).map(row => row.name));
  if (!tables.has('rollover_class_rosters')) return { date: null };
  const next = await env.DB.prepare(
    'SELECT MIN(effective_date) AS date FROM rollover_class_rosters WHERE effective_date > ?'
  ).bind(date).first();
  const access = ['? = 1', 'r.teacher_id = ?'];
  const binds = [Number(isAdminUser(teacher)), teacher.id];
  if (tables.has('rollover_class_roster_teachers')) {
    access.push(`EXISTS (SELECT 1 FROM rollover_class_roster_teachers t
      WHERE t.version_id = r.version_id AND t.class_id = r.class_id AND t.teacher_id = ?)`);
    binds.push(teacher.id);
  }
  return { date: next?.date ?? null, sql: `(${access.join(' OR ')})`, binds };
}

async function handleAttendanceHistory(env, teacher, url) {
  const date = url.searchParams.get('date') || todayKstDateString();

  const next = await rolloverRosterScope(env, teacher, date);
  if (next.date) {
    const [past, current] = await Promise.all([
      env.DB.prepare(`
        SELECT r.student_id AS id,s.name,s.school_name,r.class_id,r.class_name,r.grade,c.schedule_days
        FROM rollover_class_rosters r JOIN students s ON s.id=r.student_id LEFT JOIN classes c ON c.id=r.class_id
        WHERE r.effective_date=? AND ${next.sql} AND date(s.created_at)<=?
        ORDER BY r.class_name,s.name
      `).bind(next.date, ...next.binds, date).all(),
      isAdminUser(teacher) ? [] : getCurrentAttendanceRoster(env, teacher)
    ]);
    const roster = [...new Map([...current, ...(past.results || [])]
      .map(row => [JSON.stringify([row.class_id, row.id]), row])).values()];
    const students = JSON.stringify([...new Set(roster.map(row => row.id))]);
    const [attendance, homework] = await Promise.all(['attendance','homework'].map(table =>
      env.DB.prepare(`SELECT * FROM ${table} WHERE date=? AND student_id IN (SELECT value FROM json_each(?))`)
        .bind(date, students).all()
    ));
    return jsonResponse({ date, roster, attendance: attendance.results, homework: homework.results });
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
  const students = JSON.stringify(studentIds);
  const [att, hw] = await Promise.all([
    env.DB.prepare('SELECT * FROM attendance WHERE date = ? AND student_id IN (SELECT value FROM json_each(?))').bind(date, students).all(),
    env.DB.prepare('SELECT * FROM homework WHERE date = ? AND student_id IN (SELECT value FROM json_each(?))').bind(date, students).all()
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
    rolloverRosterScope(env, teacher, startDate),
    readPublicHolidayDates(env, startDate, endDate)
  ]);
  const roster = historicalDate.date ? (await env.DB.prepare(`
    SELECT r.student_id AS id,s.name,s.school_name,r.class_id,r.class_name,r.grade,c.grade AS class_grade,
      c.teacher_name,c.schedule_days,r.effective_date,s.created_at AS student_created_at
    FROM rollover_class_rosters r JOIN students s ON s.id=r.student_id JOIN classes c ON c.id=r.class_id
    WHERE r.effective_date=? AND ${historicalDate.sql}
  `).bind(historicalDate.date, ...historicalDate.binds).all()).results : [];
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

  const currentRoster = historicalDate.date ? await getCurrentAttendanceRoster(env, teacher) : [];
  const current = historicalDate.date ? {
    classIds: currentRoster.map(row => row.class_id), studentIds: currentRoster.map(row => row.id)
  } : await getTeacherStudentIds(env, teacher);
  const staffHistory = { ...history, current_roster: currentRoster };
  const classIds=[...new Set([...current.classIds,...roster.map(r=>r.class_id)])];
  const studentIds=[...new Set([...current.studentIds,...roster.map(r=>r.id)])];
  if (!classIds.length || !studentIds.length) {
    const acs = await env.DB.prepare(`SELECT * FROM academy_schedules WHERE is_deleted = 0 AND schedule_date BETWEEN ? AND ? AND (target_scope = 'global' OR (target_scope = 'teacher' AND teacher_name = ?)) ORDER BY schedule_date ASC, start_time ASC, created_at ASC`).bind(startDate, endDate, teacher.name).all();
    return jsonResponse({ success: true, month, public_holidays: publicHolidays, ...staffHistory, attendance: [], homework: [], academy_schedules: acs.results, class_student_meta: [] });
  }

  const students = JSON.stringify(studentIds);
  const [att, hw, acsForTeacher, meta] = await Promise.all([
    env.DB.prepare(`SELECT * FROM attendance WHERE date BETWEEN ? AND ? AND student_id IN (SELECT value FROM json_each(?)) ORDER BY date ASC`).bind(startDate, endDate, students).all(),
    env.DB.prepare(`SELECT * FROM homework WHERE date BETWEEN ? AND ? AND student_id IN (SELECT value FROM json_each(?)) ORDER BY date ASC`).bind(startDate, endDate, students).all(),
    env.DB.prepare(`SELECT * FROM academy_schedules WHERE is_deleted = 0 AND schedule_date BETWEEN ? AND ? AND (target_scope = 'global' OR (target_scope = 'teacher' AND teacher_name = ?) OR (target_scope = 'student' AND student_id IN (SELECT value FROM json_each(?)))) ORDER BY schedule_date ASC, start_time ASC, created_at ASC`).bind(startDate, endDate, teacher.name, students).all(),
    getAttendanceClassStudentMeta(env, classIds, studentIds)
  ]);
  const historicalIds=new Set(roster.map(r=>r.id));
  const currentIds=new Set(current.studentIds);
  const visibleInPeriod = (sid, date) =>
    (history.rollover_date && date < history.rollover_date ? historicalIds : currentIds).has(sid);
  const canManageRecord = row => currentIds.has(row.student_id) || visibleInPeriod(row.student_id, row.date);
  return jsonResponse({ success: true, month, public_holidays: publicHolidays, ...staffHistory,
    attendance: att.results.filter(canManageRecord), homework: hw.results.filter(canManageRecord),
    academy_schedules: acsForTeacher.results.filter(row => row.target_scope !== 'student' || visibleInPeriod(row.student_id, row.schedule_date)), class_student_meta: meta });
}

async function attendanceWriteError(env, teacher, entries) {
  const byDate = new Map();
  for (const entry of entries) {
    const { studentId, date } = entry || {};
    if (typeof studentId !== 'string' || !studentId.trim() || typeof date !== 'string' ||
        !/^\d{4}-\d{2}-\d{2}$/.test(date) || new Date(date).toJSON()?.slice(0, 10) !== date) {
      return jsonResponse({ success: false, message: 'studentId and a valid date are required' }, 400);
    }
    if (!byDate.has(date)) byDate.set(date, new Set());
    byDate.get(date).add(studentId);
  }
  if (!byDate.size) return null;
  const current = isAdminUser(teacher) ? null : new Set((await getTeacherStudentIds(env, teacher)).studentIds);
  if (current) for (const [date, ids] of byDate) {
    const unconfirmed = [...ids].filter(id => !current.has(id));
    if (!unconfirmed.length) continue;
    const scope = await rolloverRosterScope(env, teacher, date);
    if (scope.date) {
      const row = await env.DB.prepare(`
        SELECT COUNT(DISTINCT r.student_id) AS allowed
        FROM rollover_class_rosters r JOIN students s ON s.id=r.student_id
        WHERE r.effective_date=? AND ${scope.sql} AND date(s.created_at)<=?
          AND r.student_id IN (SELECT value FROM json_each(?))
      `).bind(scope.date, ...scope.binds, date, JSON.stringify(unconfirmed)).first();
      if (row?.allowed === unconfirmed.length) continue;
    }
    return jsonResponse({ error: 'Forbidden' }, 403);
  }
  for (const [date, ids] of byDate) {
    const early = await env.DB.prepare(`SELECT 1 FROM students s
      WHERE s.id IN (SELECT value FROM json_each(?)) AND s.grade LIKE '초%'
      AND COALESCE((SELECT MIN(CASE WHEN e.branch='apmath' AND e.status='active'
        THEN e.start_date END) FROM student_enrollments e WHERE e.student_id=s.id),NULLIF(s.onboarding_started_at,'')) > ?
      AND NOT EXISTS (SELECT 1 FROM student_enrollments past WHERE past.student_id=s.id AND past.branch='apmath'
        AND past.start_date<=? AND past.end_date>=?) LIMIT 1`).bind(JSON.stringify([...ids]),date,date,date).first();
    if (early) return jsonResponse({ success:false, message:'등원 시작일 이전에는 기록할 수 없습니다.' },409);
  }
  return null;
}

// An explicit confirmation may race another teacher's correction. Only fill
// missing states in SQL, never overwrite an absence, a late tag or a memo.
async function confirmElementaryBatch(env, teacher, body, resource) {
  const { class_id: classId, date } = body;
  const entries = Array.isArray(body.entries) ? body.entries : [];
  const status = resource === 'attendance' ? '등원' : '완료';
  if (!classId || !entries.length || entries.some(e => e.date !== date || e.status !== status) ||
      date > todayKstDateString()) return jsonResponse({success:false,message:'수업일과 명단을 확인하세요.'},400);
  const error = await attendanceWriteError(env,teacher,entries);
  if (error) return error;
  const ids = [...new Set(entries.map(e => e.studentId))];
  const row = await env.DB.prepare(`SELECT c.schedule_days, COUNT(DISTINCT cs.student_id) AS matched
    FROM classes c JOIN class_students cs ON c.id=cs.class_id JOIN students s ON cs.student_id=s.id
    WHERE c.id=? AND c.grade LIKE '초%' AND c.is_active=1 AND s.status IN ('재원','active')
      AND cs.student_id IN (SELECT value FROM json_each(?))
      AND (? OR EXISTS (SELECT 1 FROM teacher_classes tc WHERE tc.class_id=c.id AND tc.teacher_id=?))
    GROUP BY c.id`).bind(classId, JSON.stringify(ids), Number(isAdminUser(teacher)),teacher.id).first();
  if (!row || row.matched !== ids.length || !String(row.schedule_days).split(',').includes(String(new Date(date).getUTCDay()))) {
    return jsonResponse({success:false,message:'초등부 수업일과 재원 명단을 다시 확인하세요.'},409);
  }
  const attendance = resource === 'attendance';
  const results = await env.DB.batch(ids.map(id => env.DB.prepare(`INSERT INTO ${resource}(id,student_id,status,date)
    VALUES (?,?,?,?) ON CONFLICT(id) DO UPDATE SET status=excluded.status${attendance ? ',updated_at=CURRENT_TIMESTAMP' : ''}
    WHERE COALESCE(status,'') IN ('','미기록') ${attendance ? "AND COALESCE(tags,'') NOT LIKE '%지각%'" : ''}`)
    .bind(id+'_'+date,id,status,date)));
  return jsonResponse({success:true, confirmed:results.filter(r=>r.meta?.changes).length});
}

async function handleAttendanceBatch(env, teacher, body) {
  if (body.only_unrecorded === true) return confirmElementaryBatch(env,teacher,body,'attendance');
  const entries = Array.isArray(body.entries) ? body.entries : [];
  const error = await attendanceWriteError(env, teacher, entries);
  if (error) return error;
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
  if (body.only_unrecorded === true) return confirmElementaryBatch(env,teacher,body,'homework');
  const entries = Array.isArray(body.entries) ? body.entries : [];
  const error = await attendanceWriteError(env, teacher, entries);
  if (error) return error;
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
  const error = await attendanceWriteError(env, teacher, [body]);
  if (error) return error;

  const hasStatus = Object.prototype.hasOwnProperty.call(body, 'status');
  const hasTags = Object.prototype.hasOwnProperty.call(body, 'tags');
  const hasMemo = Object.prototype.hasOwnProperty.call(body, 'memo');
  if (!hasStatus && !hasTags && !hasMemo) return jsonResponse({ success: false, message: 'status, tags, or memo is required' }, 400);

  const id = `${studentId}_${date}`;
  const updates = [];
  if (hasStatus) updates.push('status = excluded.status');
  if (hasTags) updates.push('tags = excluded.tags');
  if (hasMemo) updates.push('memo = excluded.memo');
  updates.push("updated_at = DATETIME('now')");
  await env.DB.prepare(`
    INSERT INTO attendance (id, student_id, status, date, tags, memo, created_at, updated_at)
    VALUES (?, ?, ?, ?, ?, ?, DATETIME('now'), DATETIME('now'))
    ON CONFLICT(id) DO UPDATE SET ${updates.join(', ')}
  `).bind(
    id, studentId, hasStatus ? normalizeText(body.status) : '미기록', date,
    hasTags ? normalizeText(body.tags) : '', hasMemo ? normalizeText(body.memo) : ''
  ).run();
  return jsonResponse({ success: true });
}

async function handleHomeworkPatch(env, teacher, body) {
  const error = await attendanceWriteError(env, teacher, [body]);
  if (error) return error;
  await env.DB.prepare(`
    INSERT INTO homework (id, student_id, status, date, created_at)
    VALUES (?, ?, ?, ?, DATETIME('now'))
    ON CONFLICT(id) DO UPDATE SET status = excluded.status
  `).bind(`${body.studentId}_${body.date}`, body.studentId, body.status, body.date).run();
  return jsonResponse({ success: true });
}

async function deleteAttendanceOrHomework(env, teacher, resource, studentId, date) {
  const error = await attendanceWriteError(env, teacher, [{ studentId, date }]);
  if (error) return error;
  const { results } = await env.DB.prepare(`
    SELECT id FROM ${resource} WHERE student_id = ? AND date = ? LIMIT 2
  `).bind(studentId, date).all();
  if (!results.length) return jsonResponse({ error: 'Not found' }, 404);
  if (results.length > 1) return jsonResponse({
    error: 'duplicate_daily_records',
    message: '같은 날짜에 기록이 여러 개 있습니다. 학생과 날짜를 확인해 주세요.'
  }, 409);
  return trashStudentRecord(env, teacher, resource, { id: results[0].id, studentId });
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
  if ((resource === 'attendance' || resource === 'homework') && method === 'DELETE' && path[2] && path.length === 3) {
    return deleteAttendanceOrHomework(env, teacher, resource, decodeURIComponent(path[2]), url.searchParams.get('date'));
  }

  return null;
}
