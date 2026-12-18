import { elementaryGrade, parseFoundationDays } from '../helpers/time.js';
import { commitClassSchedule, elementaryError, elementaryConflict } from '../helpers/elementary.js';
import { jsonResponse } from '../helpers/response.js';
import { canAccessClass, foundationInsert, foundationPatch, foundationSelect, getAllowedClassIds, isAdminUser, makeId } from '../helpers/foundation-db.js';

async function checkTimeChange(env, classId, slots) {
  const cls = await env.DB.prepare('SELECT id, grade, teacher_name FROM classes WHERE id=?').bind(classId).first();
  if (!cls) return elementaryError('반을 확인하세요.',404);
  if (elementaryGrade(cls.grade)) return elementaryError('초등반 시간은 반 관리에서 월·수·금을 함께 저장하세요.');
  const conflict = await elementaryConflict(env, {classId, grade:cls.grade, teacher:cls.teacher_name,
    slots:slots.map(s=>({...s,day_of_week:parseFoundationDays(s.day_of_week).join(',')}))});
  return conflict ? elementaryError(conflict) : null;
}

export async function handleClassTimeSlots(request, env, teacher, path, url, body = {}) {
  const method = request.method;
  const id = path[2];
  if (method === 'GET') {
    const where = [];
    const params = [];
    if (url.searchParams.get('class_id')) { where.push('class_id = ?'); params.push(url.searchParams.get('class_id')); }
    if (!isAdminUser(teacher)) {
      const classIds = await getAllowedClassIds(env, teacher);
      if (!classIds?.length) return jsonResponse({ success: true, class_time_slots: [] });
      where.push(`class_id IN (${classIds.map(() => '?').join(',')})`);
      params.push(...classIds);
    }
    return jsonResponse({ success: true, class_time_slots: await foundationSelect(env, 'class_time_slots', where, params, 'day_of_week ASC, start_time ASC') });
  }
  if (method === 'POST' && id === 'replace-class-slots') {
    if (!isAdminUser(teacher)) return jsonResponse({ error: 'Forbidden' }, 403);
    const classId = String(body.class_id || '').trim();
    const slots = Array.isArray(body.slots) ? body.slots : [];
    if (!classId) return jsonResponse({ success: false, error: 'class_id required' }, 400);
    const cls = await env.DB.prepare('SELECT id FROM classes WHERE id = ?').bind(classId).first();
    if (!cls) return jsonResponse({ success: false, error: 'class not found' }, 404);

    const rows = slots.map(slot => ({
      id: makeId('cts'),
      class_id: classId,
      day_of_week: String(slot.day_of_week || '').trim(),
      start_time: String(slot.start_time || '').trim(),
      end_time: String(slot.end_time || '').trim(),
      room_name: slot.room_name || null,
      memo: slot.memo || null
    }));
    if (!rows.length) return jsonResponse({ success: false, error: 'slots required' }, 400);
    if (rows.some(row => !row.day_of_week || !row.start_time || !row.end_time)) {
      return jsonResponse({ success: false, error: 'day_of_week, start_time, end_time required' }, 400);
    }

    const invalid = await checkTimeChange(env,classId,rows);
    if (invalid) return invalid;
    const committed = await commitClassSchedule(env,[
      env.DB.prepare('DELETE FROM class_time_slots WHERE class_id = ?').bind(classId),
      ...rows.map(row => env.DB.prepare(`
        INSERT INTO class_time_slots (id, class_id, day_of_week, start_time, end_time, room_name, memo)
        VALUES (?, ?, ?, ?, ?, ?, ?)
      `).bind(row.id, row.class_id, row.day_of_week, row.start_time, row.end_time, row.room_name, row.memo))
    ],classId);
    if (!committed) return elementaryError('수업 시간이 겹칩니다. 새로 불러와 확인하세요.');
    return jsonResponse({ success: true, class_id: classId, class_time_slots: rows });
  }
  if (method === 'POST') {
    if (!(await canAccessClass(teacher, body.class_id, env))) return jsonResponse({ error: 'Forbidden' }, 403);
    const row = {
      id: makeId('cts'),
      class_id: String(body.class_id || '').trim(),
      day_of_week: String(body.day_of_week || '').trim(),
      start_time: String(body.start_time || '').trim(),
      end_time: String(body.end_time || '').trim(),
      room_name: body.room_name || null,
      memo: body.memo || null
    };
    if (!row.class_id || !row.day_of_week || !row.start_time || !row.end_time) return jsonResponse({ success: false, error: 'class_id, day_of_week, start_time, end_time required' }, 400);
    const invalid = await checkTimeChange(env,row.class_id,[row]);
    if (invalid) return invalid;
    return jsonResponse({ success: true, class_time_slot: await foundationInsert(env, 'class_time_slots', row) });
  }
  if (method === 'PATCH' && id) {
    const existing = await env.DB.prepare('SELECT * FROM class_time_slots WHERE id = ?').bind(id).first();
    if (!existing) return jsonResponse({ error: 'Not found' }, 404);
    if (!(await canAccessClass(teacher, existing.class_id, env))) return jsonResponse({ error: 'Forbidden' }, 403);
    if (body.class_id && !(await canAccessClass(teacher, body.class_id, env))) return jsonResponse({ error: 'Forbidden' }, 403);
    if (body.class_id && body.class_id !== existing.class_id) {
      const source = await checkTimeChange(env,existing.class_id,[]);
      if (source) return source;
    }
    const invalid = await checkTimeChange(env,body.class_id || existing.class_id,[{...existing,...body}]);
    if (invalid) return invalid;
    return jsonResponse({ success: true, class_time_slot: await foundationPatch(env, 'class_time_slots', id, body, ['class_id', 'day_of_week', 'start_time', 'end_time', 'room_name', 'memo']) });
  }
  if (method === 'DELETE' && id) {
    const existing = await env.DB.prepare('SELECT * FROM class_time_slots WHERE id = ?').bind(id).first();
    if (!existing) return jsonResponse({ error: 'Not found' }, 404);
    if (!(await canAccessClass(teacher, existing.class_id, env))) return jsonResponse({ error: 'Forbidden' }, 403);
    const invalid = await checkTimeChange(env,existing.class_id,[]);
    if (invalid) return invalid;
    await env.DB.prepare('DELETE FROM class_time_slots WHERE id = ?').bind(id).run();
    return jsonResponse({ success: true });
  }
  return null;
}
