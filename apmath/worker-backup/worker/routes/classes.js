import { jsonResponse } from '../helpers/response.js';
import { canAccessClass, getAllowedClassIds, isAdminUser, isStaffUser, makeId } from '../helpers/foundation-db.js';
import { elementaryGrade, parseFoundationDays } from '../helpers/time.js';
import { commitClassSchedule, elementaryConflict, elementaryError, elementarySchedule, elementarySlotIssue, elementaryTeacher } from '../helpers/elementary.js';
import { findTeacherByAlias } from '../helpers/admin-db.js';

const CLASS_DELETE_BLOCKERS = [
  ['class_students', 'class_id'],
  ['student_enrollments', 'class_id'],
  ['classes', 'parent_class_id'],
  ['class_textbooks', 'class_id'],
  ['class_daily_records', 'class_id'],
  ['class_daily_progress', 'class_id'],
  ['class_progress_items', 'class_id'],
  ['class_progress_phases', 'class_id'],
  ['class_progress_snapshots', 'class_id'],
  ['class_exam_assignments', 'class_id'],
  ['assessment_analysis_snapshots', 'class_id'],
  ['assessment_report_snapshots', 'class_id'],
  ['assessment_result_items', 'class_id'],
  ['exam_sessions', 'class_id'],
  ['school_exam_records', 'class_id'],
  ['class_material_assignments', 'class_id'],
  ['student_material_wrong_answers', 'class_id'],
  ['homework_photo_assignments', 'class_id'],
  ['onboarding_tasks', 'class_id'],
  ['student_self_study_sets', 'class_id'],
  ['class_transfer_history', 'from_class_id'],
  ['class_transfer_history', 'to_class_id'],
  ['billing_templates', 'class_id'],
  ['payment_items', 'class_id'],
  ['rollover_class_rosters', 'class_id'],
  ['ap_timetable_month_snapshot_cells', 'source_class_id'],
  ['ap_timetable_month_snapshot_students', 'source_class_id'],
  ['timetable_conflict_logs', 'class_a_id'],
  ['timetable_conflict_logs', 'class_b_id'],
  ['timetable_version_classes', 'source_class_id'],
  ['timetable_version_slots', 'source_class_id'],
  ['timetable_version_slots', 'class_id'],
  ['timetable_version_student_assignments', 'source_class_id'],
  ['timetable_version_student_assignments', 'class_id'],
  ['wrong_clinic_distributions', 'target_class_id'],
  ['wrong_clinic_packets', 'recipient_class_id'],
  ['wrong_clinic_packets', 'source_class_id'],
  ['wrong_clinic_sets', 'source_class_id'],
  ['clinic_repeat_policies', 'class_id'],
  ['clinic_repeat_rounds', 'class_id']
];

async function deleteEmptyClass(env, teacher, classId) {
  const noLinkedRecords = CLASS_DELETE_BLOCKERS.map(([table, column]) =>
    `AND NOT EXISTS (SELECT 1 FROM ${table} WHERE ${column} = ?1)`
  ).join('\n');
  const [deleted] = await env.DB.batch([
    env.DB.prepare(`
      DELETE FROM classes
      WHERE id = ?1
        AND is_active = 0
        AND (?2 = 1 OR EXISTS (
          SELECT 1 FROM teacher_classes WHERE teacher_id = ?3 AND class_id = ?1
        ))
        ${noLinkedRecords}
    `).bind(classId, Number(isAdminUser(teacher)), teacher.id),
    env.DB.prepare(`
      DELETE FROM class_time_slots WHERE class_id = ?1
        AND NOT EXISTS (SELECT 1 FROM classes WHERE id = ?1)
    `).bind(classId),
    env.DB.prepare(`
      DELETE FROM teacher_classes WHERE class_id = ?1
        AND NOT EXISTS (SELECT 1 FROM classes WHERE id = ?1)
    `).bind(classId)
  ]);
  if (deleted.meta.changes !== 1) {
    return jsonResponse({
      success: false,
      error: 'class_delete_blocked',
      message: '학생이나 연결 기록이 있는 반은 삭제할 수 없습니다. 반 상태가 바뀌었다면 새로고침해 주세요.'
    }, 409);
  }
  return jsonResponse({ success: true, mode: 'deleted', id: classId });
}

function normalizeClassPayload(d = {}, current = {}, teacher = null) {
  return {
    name: String(d.name ?? current.name ?? '').trim(),
    grade: String(d.grade ?? current.grade ?? '').trim(),
    subject: String(d.subject ?? current.subject ?? '수학').trim() || '수학',
    teacherName: String(d.teacher_name ?? d.teacherName ?? current.teacher_name ?? teacher?.name ?? '박준성').trim() || '박준성',
    scheduleDays: String(d.schedule_days ?? d.scheduleDays ?? current.schedule_days ?? '').trim(),
    textbook: String(d.textbook ?? current.textbook ?? '').trim(),
    isActive: d.is_active !== undefined ? Number(d.is_active) : (current.is_active !== undefined ? Number(current.is_active) : 1),
    dayGroup: String(d.day_group ?? d.dayGroup ?? d.schedule_group ?? d.scheduleGroup ?? current.day_group ?? '').trim(),
    timeLabel: String(d.time_label ?? d.timeLabel ?? d.schedule_time ?? d.scheduleTime ?? current.time_label ?? '').trim()
  };
}

async function syncTeacherClassMapping(env, classId, teacherName) {
  if (!classId) return false;
  const matched = await findTeacherByAlias(env, teacherName);
  if (!matched) return false;
  await env.DB.batch([
    env.DB.prepare('DELETE FROM teacher_classes WHERE class_id = ?').bind(classId),
    env.DB.prepare('INSERT OR IGNORE INTO teacher_classes (teacher_id, class_id) VALUES (?, ?)').bind(matched.id, classId)
  ]);
  return true;
}

// Keep the roster's teacher, the three meetings and the legacy summary atomic.
async function saveElementaryClass(env, teacher, d, current, requestedSlots) {
  if (!isAdminUser(teacher)) return jsonResponse({ error: 'Forbidden' },403);
  const grade = elementaryGrade(d.grade);
  if (!grade || !d.name) return elementaryError('초등 학년과 반 이름을 확인하세요.',400);
  const cid = current?.id || makeId('cls');
  if (current && !d.isActive) {
    await env.DB.prepare('UPDATE classes SET is_active=0 WHERE id=?').bind(cid).run();
    return jsonResponse({success:true,id:cid,class:{...current,is_active:0}});
  }
  if (current && current.grade !== grade) return elementaryError('기존 반의 학년 전환은 새학기 개편안에서 진행하세요.');
  const mapped = await elementaryTeacher(env,d.teacherName);
  if (!mapped) return elementaryError('초등반의 담당 교사 계정을 확인하세요.');
  const previous = current && requestedSlots === undefined
    ? (await env.DB.prepare('SELECT * FROM class_time_slots WHERE class_id=?').bind(cid).all()).results : [];
  const slots = (Array.isArray(requestedSlots) ? requestedSlots : previous).map(row => ({
    id:makeId('cts'), class_id:cid, day_of_week:parseFoundationDays(row.day_of_week).join(','),
    start_time:String(row.start_time || '').trim(), end_time:String(row.end_time || '').trim(),
    room_name:String(row.room_name || '').trim(), memo:row.memo || null
  }));
  const issue = elementarySlotIssue(slots) || await elementaryConflict(env, {
    classId:cid, grade, teacher:d.teacherName, slots
  });
  if (issue) return elementaryError(issue);
  const summary = elementarySchedule(slots);
  const values = [d.name, grade, d.subject || '수학', d.teacherName, summary.schedule_days, d.textbook, summary.time_label, cid];
  const write = current
    ? env.DB.prepare(`UPDATE classes SET name=?, grade=?, subject=?, teacher_name=?, schedule_days=?, textbook=?,
        time_label=?, day_group=NULL,is_active=1,updated_at=CURRENT_TIMESTAMP WHERE id=?`)
    : env.DB.prepare(`INSERT INTO classes(name,grade,subject,teacher_name,schedule_days,textbook,time_label,id,is_active)
        VALUES(?,?,?,?,?,?,?,?,1)`);
  const committed = await commitClassSchedule(env,[
    write.bind(...values),
    env.DB.prepare('DELETE FROM teacher_classes WHERE class_id=?').bind(cid),
    env.DB.prepare('INSERT INTO teacher_classes(teacher_id,class_id) VALUES(?,?)').bind(mapped.id,cid),
    env.DB.prepare('DELETE FROM class_time_slots WHERE class_id=?').bind(cid),
    ...slots.map(s => env.DB.prepare(`INSERT INTO class_time_slots
      (id,class_id,day_of_week,start_time,end_time,room_name,memo) VALUES(?,?,?,?,?,?,?)`)
      .bind(s.id,cid,s.day_of_week,s.start_time,s.end_time,s.room_name,s.memo))
  ],cid);
  if (!committed) return elementaryError('수업 시간이 겹칩니다. 새로 불러와 확인하세요.');
  return jsonResponse({ success:true, id:cid, class:{...current,id:cid,name:d.name,grade,subject:d.subject || '수학',
    teacher_name:d.teacherName,is_active:1,textbook:d.textbook,day_group:null,...summary},mappingUpdated:true,class_time_slots:slots });
}

export async function handleClasses(request, env, teacher, path, url, body = {}) {
  const method = request.method;
  const resource = path[1];
  const id = path[2];

  if (resource !== 'classes') return null;
  if (!isStaffUser(teacher)) return jsonResponse({ error: 'Forbidden' }, 403);

  if (method === 'GET' && !id) {
    if (isAdminUser(teacher)) {
      const res = await env.DB.prepare('SELECT * FROM classes WHERE is_active != 0 OR is_active IS NULL ORDER BY grade, name').all();
      return jsonResponse({ success: true, classes: res.results || [] });
    }
    const classIds = await getAllowedClassIds(env, teacher);
    if (!classIds?.length) return jsonResponse({ success: true, classes: [] });
    const markers = classIds.map(() => '?').join(',');
    const res = await env.DB.prepare(`
      SELECT *
      FROM classes
      WHERE id IN (${markers})
        AND (is_active != 0 OR is_active IS NULL)
      ORDER BY grade, name
    `).bind(...classIds).all();
    return jsonResponse({ success: true, classes: res.results || [] });
  }

  if (method === 'POST' && id && path[3] === 'purge') {
    const current = await env.DB.prepare('SELECT id, is_active FROM classes WHERE id = ?').bind(id).first();
    if (!current) return jsonResponse({ error: 'Not found' }, 404);
    if (!(await canAccessClass(teacher, id, env))) return jsonResponse({ error: 'Forbidden' }, 403);
    if (String(current.is_active) !== '0') {
      return jsonResponse({
        success: false,
        error: 'class_must_be_hidden',
        message: '반을 먼저 숨긴 뒤 삭제할 수 있습니다.'
      }, 409);
    }
    return deleteEmptyClass(env, teacher, id);
  }

  if (method === 'POST') {
    if (body.timetable_cell_create && !isAdminUser(teacher)) return jsonResponse({ error: 'Forbidden' }, 403);
    const d = normalizeClassPayload(body, {}, teacher);
    if (!d.name) return jsonResponse({ error: 'name required' }, 400);
    if (elementaryGrade(d.grade)) return saveElementaryClass(env, teacher, d, null, body.slots);
    const cid = `cls_${Date.now()}`;
    await env.DB.prepare('INSERT INTO classes (id, name, grade, subject, teacher_name, schedule_days, textbook, is_active, day_group, time_label) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)').bind(cid, d.name, d.grade, d.subject, d.teacherName, d.scheduleDays, d.textbook, d.isActive, d.dayGroup, d.timeLabel).run();
    const mappingUpdated = await syncTeacherClassMapping(env, cid, d.teacherName);
    return jsonResponse({
      success: true,
      id: cid,
      class: {
        id: cid,
        name: d.name,
        grade: d.grade,
        subject: d.subject,
        teacher_name: d.teacherName,
        schedule_days: d.scheduleDays,
        textbook: d.textbook,
        is_active: d.isActive,
        day_group: d.dayGroup,
        time_label: d.timeLabel
      },
      mappingUpdated
    });
  }

  if (method === 'PATCH' && id) {
    const current = await env.DB.prepare('SELECT * FROM classes WHERE id = ?').bind(id).first();
    if (!current) return jsonResponse({ error: 'Not found' }, 404);
    if (!(await canAccessClass(teacher, id, env))) return jsonResponse({ error: 'Forbidden' }, 403);
    const d = normalizeClassPayload(body, current, teacher);
    if (!d.name) return jsonResponse({ error: 'name required' }, 400);
    if (elementaryGrade(d.grade) || elementaryGrade(current.grade)) return saveElementaryClass(env,teacher,d,current,body.slots);
    await env.DB.prepare('UPDATE classes SET name = ?, grade = ?, subject = ?, teacher_name = ?, schedule_days = ?, textbook = ?, is_active = ?, day_group = ?, time_label = ? WHERE id = ?').bind(d.name, d.grade, d.subject, d.teacherName, d.scheduleDays, d.textbook, d.isActive, d.dayGroup, d.timeLabel, id).run();
    const mappingUpdated = await syncTeacherClassMapping(env, id, d.teacherName);
    return jsonResponse({ success: true, mappingUpdated });
  }

  if (method === 'DELETE' && id) {
    if (path[3] && path[3] !== 'purge') return null;
    const classId = String(id || '').trim();
    if (!classId) return jsonResponse({ error: 'class id required' }, 400);
    const current = await env.DB.prepare('SELECT id, is_active FROM classes WHERE id = ?').bind(classId).first();
    if (!current) return jsonResponse({ error: 'Not found' }, 404);
    if (!(await canAccessClass(teacher, classId, env))) return jsonResponse({ error: 'Forbidden' }, 403);
    if (path[3] === 'purge') return deleteEmptyClass(env, teacher, classId);

    const countRows = async (table) => {
      const row = await env.DB.prepare(`SELECT COUNT(*) AS count FROM ${table} WHERE class_id = ?`).bind(classId).first();
      return Number(row?.count || 0);
    };
    const preserved = {
      class_students: await countRows('class_students'),
      teacher_classes: await countRows('teacher_classes'),
      class_textbooks: await countRows('class_textbooks'),
      class_daily_records: await countRows('class_daily_records'),
      class_daily_progress: await countRows('class_daily_progress'),
      class_exam_assignments: await countRows('class_exam_assignments'),
      exam_sessions: await countRows('exam_sessions'),
      school_exam_records: await countRows('school_exam_records'),
      classes: 1
    };

    await env.DB.prepare(`
      UPDATE classes
      SET is_active = 0, updated_at = CURRENT_TIMESTAMP
      WHERE id = ?
    `).bind(classId).run();

    return jsonResponse({
      success: true,
      mode: 'archived',
      archived: { id: classId, previous_is_active: current.is_active },
      preserved
    });
  }

  return null;
}
