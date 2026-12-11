import { canAccessClass, canAccessStudent, isAdminUser, isStaffUser } from '../helpers/foundation-db.js';
import { COUNSEL_DRAFT, COUNSEL_PUBLICATION, isCounselReportType } from './counsel-reports.js';
import { prepareStudentRecordTrash, trashStudentRecord } from './student-record-trash.js';
import { jsonResponse } from '../helpers/response.js';

async function requireTeacher(request, env, teacher) {
  return teacher;
}

function todaySeoul(now = new Date()) {
  return now.toLocaleDateString('sv-SE', { timeZone: 'Asia/Seoul' });
}

export async function autoCompleteExpiredOperationMemos(env, now = new Date(), teacherName = null) {
  const today = todaySeoul(now);
  const teacherFilter = teacherName === null
    ? ''
    : " AND (teacher_name = ? OR teacher_name = '' OR teacher_name IS NULL)";
  const statement = env.DB.prepare(`
    UPDATE operation_memos
    SET is_done = 1
    WHERE COALESCE(is_done, 0) = 0
      AND DATE(memo_date) < DATE(?)
      ${teacherFilter}
  `);
  const result = teacherName === null
    ? await statement.bind(today).run()
    : await statement.bind(today, teacherName).run();
  return {
    date: today,
    completed: Number(result?.meta?.changes || result?.changes || 0)
  };
}

function pickText(value, fallback = '') {
  if (value === undefined || value === null) return fallback;
  return String(value).trim();
}

function parseJsonObject(value, fallback = {}) {
  if (!value) return fallback;
  if (typeof value === 'object') return value;
  try {
    const parsed = JSON.parse(String(value));
    return parsed && typeof parsed === 'object' ? parsed : fallback;
  } catch (e) {
    return fallback;
  }
}

function stringifyJsonObject(value) {
  if (!value || typeof value !== 'object') return '{}';
  try {
    return JSON.stringify(value);
  } catch (e) {
    return '{}';
  }
}

function normalizeReportArchiveRow(row = {}) {
  return {
    ...row,
    payload_json: parseJsonObject(row.payload_json, {}),
    consultation_saved: row.consultation_id || row.consultation_saved_at ? 1 : 0
  };
}

function isMissingClientRequestColumn(error) {
  const message = String(error?.message || error || '');
  return /client_request_id/i.test(message) && /no such column|D1_ERROR|SQLITE_ERROR/i.test(message);
}

async function findConsultationDuplicate(env, clientReqId) {
  if (!clientReqId) return null;
  try {
    return await env.DB.prepare('SELECT id FROM consultations WHERE client_request_id = ?').bind(clientReqId).first();
  } catch (error) {
    if (isMissingClientRequestColumn(error)) return null;
    throw error;
  }
}

async function insertConsultation(env, row) {
  try {
    await env.DB.prepare('INSERT INTO consultations (id, student_id, date, type, content, next_action, client_request_id) VALUES (?, ?, ?, ?, ?, ?, ?)')
      .bind(row.id, row.studentId, row.date, row.type, row.content, row.nextAction, row.clientReqId || null)
      .run();
  } catch (error) {
    if (!isMissingClientRequestColumn(error)) throw error;
    await env.DB.prepare('INSERT INTO consultations (id, student_id, date, type, content, next_action) VALUES (?, ?, ?, ?, ?, ?)')
      .bind(row.id, row.studentId, row.date, row.type, row.content, row.nextAction)
      .run();
  }
}

export async function handleOperations(request, env, teacher, path, url) {
  const method = request.method;
  const resource = path[1];
  const id = path[2];

  if (resource === 'consultations') {
    const currentTeacher = await requireTeacher(request, env, teacher);
    if (!currentTeacher) return jsonResponse({ error: 'Unauthorized' }, 401);
    if (method === 'POST') {
      const d = await request.json();
      const studentId = pickText(d.studentId || d.student_id);
      const date = pickText(d.date, todaySeoul());
      const type = pickText(d.type, '기타');
      const content = pickText(d.content);
      const nextAction = pickText(d.nextAction ?? d.next_action);
      const clientReqId = pickText(d.clientRequestId ?? d.client_request_id);
      if (!studentId || !content) return jsonResponse({ success: false, message: 'Required fields missing' }, 400);
      if (!(await canAccessStudent(currentTeacher, studentId, env))) return jsonResponse({ error: 'Forbidden' }, 403);
      const dup = await findConsultationDuplicate(env, clientReqId);
      if (dup) return jsonResponse({ success: true, id: dup.id });
      const cid = `cns_${Date.now()}`;
      await insertConsultation(env, { id: cid, studentId, date, type, content, nextAction, clientReqId });
      return jsonResponse({ success: true, id: cid });
    }
    if (method === 'GET') {
      const sid = pickText(url.searchParams.get('studentId') || url.searchParams.get('student_id'));
      if (sid) {
        if (!(await canAccessStudent(currentTeacher, sid, env))) return jsonResponse({ error: 'Forbidden' }, 403);
        const res = await env.DB.prepare('SELECT * FROM consultations WHERE student_id = ? ORDER BY date DESC, created_at DESC, id DESC').bind(sid).all();
        return jsonResponse({ success: true, data: res.results, consultations: res.results });
      }
      const limit = Math.min(Number(url.searchParams.get('limit') || 200) || 200, 500);
      if (isAdminUser(currentTeacher)) {
        const res = await env.DB.prepare('SELECT * FROM consultations ORDER BY date DESC, created_at DESC, id DESC LIMIT ?').bind(limit).all();
        return jsonResponse({ success: true, data: res.results, consultations: res.results });
      }
      const tcls = await env.DB.prepare('SELECT class_id FROM teacher_classes WHERE teacher_id = ?').bind(currentTeacher.id).all();
      const classIds = (tcls.results || []).map(r => r.class_id).filter(Boolean);
      if (!classIds.length) return jsonResponse({ success: true, data: [], consultations: [] });
      const markers = classIds.map(() => '?').join(',');
      const res = await env.DB.prepare(`
        SELECT *
        FROM consultations
        WHERE student_id IN (SELECT student_id FROM class_students WHERE class_id IN (${markers}))
        ORDER BY date DESC, created_at DESC, id DESC
        LIMIT ?
      `).bind(...classIds, limit).all();
      return jsonResponse({ success: true, data: res.results, consultations: res.results });
    }
    if (method === 'PATCH' && id) {
      const existing = await env.DB.prepare('SELECT student_id FROM consultations WHERE id = ?').bind(id).first();
      if (!existing) return jsonResponse({ error: 'Not found' }, 404);
      if (!(await canAccessStudent(currentTeacher, existing.student_id, env))) return jsonResponse({ error: 'Forbidden' }, 403);
      const d = await request.json();
      const date = pickText(d.date, todaySeoul());
      const type = pickText(d.type, '기타');
      const content = pickText(d.content);
      const nextAction = pickText(d.nextAction ?? d.next_action);
      if (!content) return jsonResponse({ success: false, message: 'Content required' }, 400);
      await env.DB.prepare('UPDATE consultations SET date = ?, type = ?, content = ?, next_action = ? WHERE id = ?').bind(date, type, content, nextAction, id).run();
      return jsonResponse({ success: true });
    }
    if (method === 'DELETE' && id) {
      const existing = await env.DB.prepare('SELECT student_id FROM consultations WHERE id = ?').bind(id).first();
      if (!existing) return jsonResponse({ error: 'Not found' }, 404);
      if (!(await canAccessStudent(currentTeacher, existing.student_id, env))) return jsonResponse({ error: 'Forbidden' }, 403);
      return trashStudentRecord(env, currentTeacher, 'consultation', { id, studentId: existing.student_id });
    }
  }

  if (resource === 'student-report-archives') {
    const currentTeacher = await requireTeacher(request, env, teacher);
    if (!currentTeacher) return jsonResponse({ error: 'Unauthorized' }, 401);

    if (method === 'GET') {
      const sid = pickText(url.searchParams.get('studentId') || url.searchParams.get('student_id'));
      if (!sid) return jsonResponse({ success: false, message: 'student_id required' }, 400);
      if (!(await canAccessStudent(currentTeacher, sid, env))) return jsonResponse({ error: 'Forbidden' }, 403);
      const res = await env.DB.prepare(`
        SELECT *
        FROM student_report_archives
        WHERE system_type = 'apmath' AND student_id = ? AND report_type NOT IN (?, ?)
        ORDER BY updated_at DESC, created_at DESC, id DESC
      `).bind(sid, COUNSEL_DRAFT, COUNSEL_PUBLICATION).all();
      const rows = (res.results || []).map(normalizeReportArchiveRow);
      return jsonResponse({ success: true, data: rows, report_archives: rows });
    }

    if (method === 'POST') {
      const d = await request.json();
      if (isCounselReportType(pickText(d.report_type || d.reportType))) return jsonResponse({ error: 'Reserved report type' }, 403);
      const studentId = pickText(d.studentId || d.student_id);
      if (!studentId) return jsonResponse({ success: false, message: 'student_id required' }, 400);
      if (!(await canAccessStudent(currentTeacher, studentId, env))) return jsonResponse({ error: 'Forbidden' }, 403);
      const title = pickText(d.title, 'AP MATH report');
      const payloadJson = stringifyJsonObject(d.payload_json || d.payloadJson || d.payload || {});
      const finalMessage = pickText(d.final_message ?? d.finalMessage);
      if (!finalMessage) return jsonResponse({ success: false, message: 'final_message required' }, 400);
      const idValue = `sra_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
      await env.DB.prepare(`
        INSERT INTO student_report_archives
          (id, system_type, student_id, report_type, title, range_start, range_end, period_label, payload_json, final_message, created_by, created_at, updated_at)
        VALUES
          (?, 'apmath', ?, ?, ?, ?, ?, ?, ?, ?, ?, DATETIME('now'), DATETIME('now'))
      `).bind(
        idValue,
        studentId,
        pickText(d.report_type || d.reportType, 'parent_report'),
        title,
        pickText(d.range_start || d.rangeStart),
        pickText(d.range_end || d.rangeEnd),
        pickText(d.period_label || d.periodLabel),
        payloadJson,
        finalMessage,
        pickText(currentTeacher.name || currentTeacher.id)
      ).run();
      const row = await env.DB.prepare('SELECT * FROM student_report_archives WHERE id = ?').bind(idValue).first();
      return jsonResponse({ success: true, id: idValue, data: normalizeReportArchiveRow(row) });
    }

    if (method === 'PATCH' && id) {
      const existing = await env.DB.prepare('SELECT * FROM student_report_archives WHERE id = ?').bind(id).first();
      if (isCounselReportType(existing?.report_type)) return jsonResponse({ error: 'Reserved report type' }, 403);
      if (!existing) return jsonResponse({ error: 'Not found' }, 404);
      if (!(await canAccessStudent(currentTeacher, existing.student_id, env))) return jsonResponse({ error: 'Forbidden' }, 403);
      const d = await request.json();
      if (isCounselReportType(pickText(d.report_type || d.reportType))) return jsonResponse({ error: 'Reserved report type' }, 403);
      const payloadJson = d.payload_json !== undefined || d.payloadJson !== undefined || d.payload !== undefined
        ? stringifyJsonObject(d.payload_json || d.payloadJson || d.payload || {})
        : existing.payload_json;
      const finalMessage = d.final_message !== undefined || d.finalMessage !== undefined
        ? pickText(d.final_message ?? d.finalMessage)
        : existing.final_message;
      if (!finalMessage) return jsonResponse({ success: false, message: 'final_message required' }, 400);
      await env.DB.prepare(`
        UPDATE student_report_archives
        SET report_type = ?,
            title = ?,
            range_start = ?,
            range_end = ?,
            period_label = ?,
            payload_json = ?,
            final_message = ?,
            consultation_id = COALESCE(?, consultation_id),
            consultation_saved_at = COALESCE(?, consultation_saved_at),
            updated_at = DATETIME('now')
        WHERE id = ?
      `).bind(
        pickText(d.report_type || d.reportType, existing.report_type || 'parent_report'),
        pickText(d.title, existing.title || 'AP MATH report'),
        pickText(d.range_start || d.rangeStart, existing.range_start || ''),
        pickText(d.range_end || d.rangeEnd, existing.range_end || ''),
        pickText(d.period_label || d.periodLabel, existing.period_label || ''),
        payloadJson,
        finalMessage,
        pickText(d.consultation_id || d.consultationId) || null,
        pickText(d.consultation_saved_at || d.consultationSavedAt) || null,
        id
      ).run();
      const row = await env.DB.prepare('SELECT * FROM student_report_archives WHERE id = ?').bind(id).first();
      return jsonResponse({ success: true, id, data: normalizeReportArchiveRow(row) });
    }

    if (method === 'DELETE' && id) {
      const existing = await env.DB.prepare(`
        SELECT student_id, report_type FROM student_report_archives WHERE id = ? AND system_type = 'apmath'
      `).bind(id).first();
      if (!existing) return jsonResponse({ error: 'Not found' }, 404);
      if (isCounselReportType(existing.report_type) || !(await canAccessStudent(currentTeacher, existing.student_id, env))) {
        return jsonResponse({ error: 'Forbidden' }, 403);
      }
      return trashStudentRecord(env, currentTeacher, 'student_report', {
        id, studentId: existing.student_id
      }, [COUNSEL_DRAFT, COUNSEL_PUBLICATION]);
    }
  }

  if (resource === 'operation-memos') {
    const currentTeacher = await requireTeacher(request, env, teacher);
    if (!currentTeacher) return jsonResponse({ error: 'Unauthorized' }, 401);

    if (method === 'GET') {
      await autoCompleteExpiredOperationMemos(
        env,
        new Date(),
        isAdminUser(currentTeacher) ? null : currentTeacher.name
      );
      const res = isAdminUser(currentTeacher)
        ? await env.DB.prepare('SELECT * FROM operation_memos ORDER BY is_done ASC, is_pinned DESC, memo_date ASC').all()
        : await env.DB.prepare("SELECT * FROM operation_memos WHERE teacher_name = ? OR teacher_name = '' OR teacher_name IS NULL ORDER BY is_done ASC, is_pinned DESC, memo_date ASC").bind(currentTeacher.name).all();
      return jsonResponse({ success: true, data: res.results });
    }
    if (method === 'POST') {
      const d = await request.json();
      const mid = `m_${Date.now()}`;
      await env.DB.prepare('INSERT INTO operation_memos (id, memo_date, content, is_pinned, is_done, teacher_name) VALUES (?, ?, ?, ?, 0, ?)').bind(mid, d.memoDate, d.content, d.isPinned ? 1 : 0, currentTeacher.name).run();
      return jsonResponse({ success: true, id: mid });
    }
    if (method === 'PATCH' && id) {
      const existing = await env.DB.prepare('SELECT teacher_name FROM operation_memos WHERE id = ?').bind(id).first();
      if (!existing) return jsonResponse({ error: 'Not found' }, 404);
      if (!isAdminUser(currentTeacher) && existing.teacher_name && existing.teacher_name !== currentTeacher.name) return jsonResponse({ error: 'Forbidden' }, 403);
      const d = await request.json();
      await env.DB.prepare('UPDATE operation_memos SET memo_date=?, content=?, is_pinned=?, is_done=? WHERE id=?').bind(d.memoDate, d.content, d.isPinned ? 1 : 0, d.isDone ? 1 : 0, id).run();
      return jsonResponse({ success: true });
    }
    if (method === 'DELETE' && id) {
      const existing = await env.DB.prepare('SELECT teacher_name FROM operation_memos WHERE id = ?').bind(id).first();
      if (!existing) return jsonResponse({ error: 'Not found' }, 404);
      if (!isAdminUser(currentTeacher) && existing.teacher_name && existing.teacher_name !== currentTeacher.name) return jsonResponse({ error: 'Forbidden' }, 403);
      await env.DB.prepare('DELETE FROM operation_memos WHERE id=?').bind(id).run();
      return jsonResponse({ success: true });
    }
  }

  if (resource === 'exam-schedules') {
    const currentTeacher = await requireTeacher(request, env, teacher);
    if (!currentTeacher) return jsonResponse({ error: 'Unauthorized' }, 401);
    if (method === 'GET') { const res = await env.DB.prepare('SELECT * FROM exam_schedules ORDER BY exam_date ASC').all(); return jsonResponse({ success: true, data: res.results }); }
    if (!isStaffUser(currentTeacher)) return jsonResponse({ error: 'Forbidden' }, 403);
    const normalizeExamOccurrenceIds = (ids) => Array.isArray(ids)
      ? ids.map(value => String(value || '').trim()).filter(Boolean)
      : [];
    const getExamDateRange = (startDate, endDate) => {
      const startText = String(startDate || '').trim();
      const endText = String(endDate || startText).trim();
      const start = new Date(`${startText}T00:00:00`);
      const end = new Date(`${endText}T00:00:00`);
      if (!startText || !endText || Number.isNaN(start.getTime()) || Number.isNaN(end.getTime()) || start > end) return null;
      const dates = [];
      const cursor = new Date(start.getFullYear(), start.getMonth(), start.getDate());
      const endLocal = new Date(end.getFullYear(), end.getMonth(), end.getDate());
      while (cursor <= endLocal) {
        dates.push(cursor.toLocaleDateString('sv-SE'));
        cursor.setDate(cursor.getDate() + 1);
      }
      return dates;
    };
    const fetchExamRowsByIds = async (occurrenceIds) => {
      const markers = occurrenceIds.map(() => '?').join(',');
      const result = await env.DB.prepare(`SELECT * FROM exam_schedules WHERE id IN (${markers})`).bind(...occurrenceIds).all();
      return result.results || [];
    };
    const validateExamGroupRows = (rows, expectedCount) => {
      if (!Array.isArray(rows) || rows.length !== expectedCount) return 'Some occurrenceIds were not found';
      if (rows.length < 2) return 'Group requires at least 2 occurrenceIds';
      const first = rows[0] || {};
      const sameGroup = rows.every(row =>
        String(row.school_name || '') === String(first.school_name || '') &&
        String(row.grade || '') === String(first.grade || '') &&
        String(row.exam_name || '') === String(first.exam_name || '') &&
        String(row.memo || '') === String(first.memo || '')
      );
      if (!sameGroup) return '기간 시험 그룹이 일치하지 않습니다.';

      const dates = [...new Set(rows.map(row => String(row.exam_date || '').trim()).filter(Boolean))].sort();
      if (dates.length !== rows.length) return '기간 시험 그룹이 일치하지 않습니다.';
      for (let index = 1; index < dates.length; index += 1) {
        const prev = new Date(`${dates[index - 1]}T00:00:00`);
        const current = new Date(`${dates[index]}T00:00:00`);
        if (Number.isNaN(prev.getTime()) || Number.isNaN(current.getTime())) return '기간 시험 그룹이 일치하지 않습니다.';
        prev.setDate(prev.getDate() + 1);
        if (prev.toLocaleDateString('sv-SE') !== dates[index]) return '기간 시험 그룹이 일치하지 않습니다.';
      }
      return '';
    };
    const insertExamGroupStatements = (d, dates) => {
      const now = Date.now();
      return dates.map((date, index) => env.DB.prepare(
        'INSERT INTO exam_schedules (id, school_name, grade, exam_name, exam_date, memo) VALUES (?, ?, ?, ?, ?, ?)'
      ).bind(`exs_${now}_${index}`, d.schoolName, d.grade, d.examName, date, d.memo || ''));
    };
    if (method === 'POST' && id === 'group') {
      const d = await request.json();
      const examName = String(d.examName || '').trim();
      const dates = getExamDateRange(d.startDate, d.endDate || d.startDate);
      if (!examName || !dates || dates.length < 1) return jsonResponse({ success: false, message: 'Required fields missing' }, 400);
      const statements = insertExamGroupStatements({
        schoolName: String(d.schoolName || '').trim(),
        grade: String(d.grade || '').trim(),
        examName,
        memo: String(d.memo || '')
      }, dates);
      await env.DB.batch(statements);
      return jsonResponse({ success: true, count: dates.length });
    }
    if (method === 'POST' && id === 'group-delete') {
      const d = await request.json();
      const occurrenceIds = normalizeExamOccurrenceIds(d.occurrenceIds || d.occurrence_ids);
      if (occurrenceIds.length < 2) return jsonResponse({ success: false, message: 'Group delete requires at least 2 occurrenceIds' }, 400);
      const rows = await fetchExamRowsByIds(occurrenceIds);
      if (rows.length !== occurrenceIds.length) return jsonResponse({ success: false, message: 'Some occurrenceIds were not found' }, 404);
      const groupError = validateExamGroupRows(rows, occurrenceIds.length);
      if (groupError) return jsonResponse({ success: false, message: groupError }, 400);

      const markers = occurrenceIds.map(() => '?').join(',');
      const removed = await env.DB.prepare(`DELETE FROM exam_schedules WHERE id IN (${markers})`).bind(...occurrenceIds).run();
      const deletedCount = removed?.meta?.changes ?? occurrenceIds.length;
      if (deletedCount !== occurrenceIds.length) return jsonResponse({ success: false, message: 'Deleted count did not match request count' }, 409);
      return jsonResponse({ success: true, deletedCount });
    }
    if (method === 'PATCH' && id === 'group') {
      const d = await request.json();
      const occurrenceIds = normalizeExamOccurrenceIds(d.occurrenceIds || d.occurrence_ids);
      if (occurrenceIds.length < 2) return jsonResponse({ success: false, message: 'Group update requires at least 2 occurrenceIds' }, 400);
      const rows = await fetchExamRowsByIds(occurrenceIds);
      if (rows.length !== occurrenceIds.length) return jsonResponse({ success: false, message: 'Some occurrenceIds were not found' }, 404);
      const groupError = validateExamGroupRows(rows, occurrenceIds.length);
      if (groupError) return jsonResponse({ success: false, message: groupError }, 400);

      const schoolName = String(d.schoolName || '').trim();
      const grade = String(d.grade || '').trim();
      const examName = String(d.examName || '').trim();
      const memo = String(d.memo || '');
      const dates = getExamDateRange(d.startDate, d.endDate || d.startDate);
      if (!examName || !dates || dates.length < 1) return jsonResponse({ success: false, message: 'Required fields missing' }, 400);

      const markers = occurrenceIds.map(() => '?').join(',');
      const statements = [
        env.DB.prepare(`DELETE FROM exam_schedules WHERE id IN (${markers})`).bind(...occurrenceIds),
        ...insertExamGroupStatements({ schoolName, grade, examName, memo }, dates)
      ];
      await env.DB.batch(statements);
      return jsonResponse({ success: true, count: dates.length });
    }
    if (method === 'POST') {
      const d = await request.json();
      const eid = `exs_${Date.now()}`;
      await env.DB.prepare('INSERT INTO exam_schedules (id, school_name, grade, exam_name, exam_date, memo) VALUES (?, ?, ?, ?, ?, ?)').bind(eid, d.schoolName, d.grade, d.examName, d.examDate, d.memo || '').run();
      return jsonResponse({ success: true, id: eid });
    }
    if (method === 'PATCH' && id) {
      const d = await request.json();
      await env.DB.prepare('UPDATE exam_schedules SET school_name=?, grade=?, exam_name=?, exam_date=?, memo=? WHERE id=?').bind(d.schoolName, d.grade, d.examName, d.examDate, d.memo || '', id).run();
      return jsonResponse({ success: true });
    }
    if (method === 'DELETE' && id) { await env.DB.prepare('DELETE FROM exam_schedules WHERE id=?').bind(id).run(); return jsonResponse({ success: true }); }
  }

  if (resource === 'academy-schedules') {
    const currentTeacher = await requireTeacher(request, env, teacher);
    if (!currentTeacher) return jsonResponse({ error: 'Unauthorized' }, 401);

    const normalizeAcademySchedulePayload = (d, seriesDefaults = {}) => {
      const scheduleType = String(d.scheduleType || '').trim();
      const title = String(d.title || '').trim();
      const scheduleDate = String(d.scheduleDate || '').trim();
      const rawTargetScope = String(d.targetScope || 'global').trim();
      const targetScope = ['global', 'teacher', 'student'].includes(rawTargetScope) ? rawTargetScope : 'global';
      const studentId = targetScope === 'student' ? String(d.studentId || '').trim() : null;
      const isClosed = scheduleType === 'closed' ? 1 : (d.isClosed ? 1 : 0);
      const rawSeriesKind = String(seriesDefaults.seriesKind || d.seriesKind || 'single').trim();
      const seriesKind = ['single', 'range', 'weekly'].includes(rawSeriesKind) ? rawSeriesKind : 'single';
      const seriesId = String(seriesDefaults.seriesId || d.seriesId || '').trim();
      const seriesUntil = String(seriesDefaults.seriesUntil || d.seriesUntil || scheduleDate || '').trim();

      if (!scheduleType || !title || !scheduleDate) return { error: 'Required fields missing' };
      if (targetScope === 'student' && !studentId) return { error: 'Student ID required' };
      if ((scheduleType === 'makeup' || scheduleType === 'consultation') && targetScope !== 'student') return { error: 'Student target required' };

      return {
        scheduleType,
        title,
        scheduleDate,
        startTime: d.startTime || '',
        endTime: d.endTime || '',
        targetScope,
        studentId,
        teacherName: d.teacherName || currentTeacher.name || '',
        memo: d.memo || '',
        isClosed,
        seriesId,
        seriesKind,
        seriesUntil
      };
    };

    const canMutateAcademySchedule = async (row) => {
      if (!row) return false;
      if (row.target_scope === 'global') return isStaffUser(currentTeacher);
      if (row.target_scope === 'teacher') return isAdminUser(currentTeacher) || row.teacher_name === currentTeacher.name;
      if (row.target_scope === 'student') return canAccessStudent(currentTeacher, row.student_id, env);
      return false;
    };

    const canMutateAcademyScheduleSeries = async (seriesId) => {
      const result = await env.DB.prepare(
        'SELECT target_scope, student_id, teacher_name FROM academy_schedules WHERE series_id = ? AND is_deleted = 0'
      ).bind(seriesId).all();
      const rows = result.results || [];
      if (!rows.length) return { exists: false, allowed: false };
      for (const row of rows) {
        if (!(await canMutateAcademySchedule(row))) return { exists: true, allowed: false };
      }
      return { exists: true, allowed: true };
    };

    const insertAcademyScheduleStatement = (d, idValue) => env.DB.prepare(`INSERT INTO academy_schedules
      (id, schedule_type, title, schedule_date, start_time, end_time, target_scope, student_id, teacher_name, memo, series_id, series_kind, series_until, is_closed, is_deleted, created_at, updated_at)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 0, DATETIME('now'), DATETIME('now'))`)
      .bind(
        idValue,
        d.scheduleType,
        d.title,
        d.scheduleDate,
        d.startTime,
        d.endTime,
        d.targetScope,
        d.studentId,
        d.teacherName,
        d.memo,
        d.seriesId || idValue,
        d.seriesKind,
        d.seriesUntil,
        d.isClosed
      );

    if (method === 'GET') {
      const from = url.searchParams.get('from') || '';
      const to = url.searchParams.get('to') || '';
      const dateParams = [];
      let dateClause = '';
      if (from) { dateClause += ' AND schedule_date >= ?'; dateParams.push(from); }
      if (to) { dateClause += ' AND schedule_date <= ?'; dateParams.push(to); }

      if (isAdminUser(currentTeacher)) {
        const query = `SELECT * FROM academy_schedules WHERE is_deleted = 0${dateClause} ORDER BY schedule_date ASC, start_time ASC, created_at ASC`;
        const res = dateParams.length ? await env.DB.prepare(query).bind(...dateParams).all() : await env.DB.prepare(query).all();
        return jsonResponse({ success: true, data: res.results });
      }

      const tcls = await env.DB.prepare('SELECT class_id FROM teacher_classes WHERE teacher_id = ?').bind(currentTeacher.id).all();
      const classIds = (tcls.results || []).map(r => r.class_id);
      let query, params;
      if (!classIds.length) {
        query = `SELECT * FROM academy_schedules WHERE is_deleted = 0${dateClause} AND (target_scope = 'global' OR (target_scope = 'teacher' AND teacher_name = ?)) ORDER BY schedule_date ASC, start_time ASC, created_at ASC`;
        params = [...dateParams, currentTeacher.name];
      } else {
        const cMarkers = classIds.map(() => '?').join(',');
        query = `SELECT * FROM academy_schedules WHERE is_deleted = 0${dateClause} AND (target_scope = 'global' OR (target_scope = 'teacher' AND teacher_name = ?) OR (target_scope = 'student' AND student_id IN (SELECT student_id FROM class_students WHERE class_id IN (${cMarkers})))) ORDER BY schedule_date ASC, start_time ASC, created_at ASC`;
        params = [...dateParams, currentTeacher.name, ...classIds];
      }
      const res = params.length ? await env.DB.prepare(query).bind(...params).all() : await env.DB.prepare(query).all();
      return jsonResponse({ success: true, data: res.results });
    }

    if (method === 'POST' && id === 'batch') {
      const body = await request.json();
      const items = Array.isArray(body.items) ? body.items : [];
      if (!items.length || items.length > 400) return jsonResponse({ success: false, message: 'Items must contain 1-400 schedules' }, 400);

      const seriesId = pickText(body.seriesId) || `srs_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
      const seriesKind = pickText(body.seriesKind, 'range');
      const seriesUntil = pickText(body.seriesUntil);
      const normalized = items.map(item => normalizeAcademySchedulePayload(item, { seriesId, seriesKind, seriesUntil }));
      const invalid = normalized.find(item => item.error);
      if (invalid) return jsonResponse({ success: false, message: invalid.error }, 400);
      const firstScope = normalized[0];
      const mixedScope = normalized.some(item =>
        item.targetScope !== firstScope.targetScope ||
        item.studentId !== firstScope.studentId ||
        item.teacherName !== firstScope.teacherName
      );
      if (mixedScope) return jsonResponse({ success: false, message: 'All series items must share the same target scope' }, 400);

      for (const item of normalized) {
        if (item.targetScope === 'global' && !isStaffUser(currentTeacher)) return jsonResponse({ error: 'Forbidden' }, 403);
        if (item.targetScope === 'student' && !(await canAccessStudent(currentTeacher, item.studentId, env))) return jsonResponse({ error: 'Forbidden' }, 403);
      }

      const ids = normalized.map((item, index) => `acs_${Date.now()}_${index}_${Math.random().toString(36).slice(2, 7)}`);
      await env.DB.batch(normalized.map((item, index) => insertAcademyScheduleStatement(item, ids[index])));
      return jsonResponse({ success: true, ids, seriesId });
    }

    if (method === 'POST') {
      const d = normalizeAcademySchedulePayload(await request.json());
      if (d.error) return jsonResponse({ success: false, message: d.error }, 400);
      if (d.targetScope === 'global' && !isStaffUser(currentTeacher)) return jsonResponse({ error: 'Forbidden' }, 403);
      if (d.targetScope === 'student' && !(await canAccessStudent(currentTeacher, d.studentId, env))) return jsonResponse({ error: 'Forbidden' }, 403);
      const sid = `acs_${Date.now()}`;
      await insertAcademyScheduleStatement(d, sid).run();
      return jsonResponse({ success: true, id: sid, seriesId: d.seriesId || sid });
    }

    if (method === 'PATCH' && id === 'series' && path[3]) {
      const seriesId = decodeURIComponent(path[3]);
      const access = await canMutateAcademyScheduleSeries(seriesId);
      if (!access.exists) return jsonResponse({ error: 'Not found' }, 404);
      if (!access.allowed) return jsonResponse({ error: 'Forbidden' }, 403);

      const body = await request.json();
      const scheduleType = pickText(body.scheduleType);
      const title = pickText(body.title);
      const rawSeriesKind = pickText(body.seriesKind, 'single');
      const seriesKind = ['single', 'range', 'weekly'].includes(rawSeriesKind) ? rawSeriesKind : 'single';
      if (!scheduleType || !title) return jsonResponse({ success: false, message: 'Required fields missing' }, 400);
      const isClosed = scheduleType === 'closed' ? 1 : (body.isClosed ? 1 : 0);

      await env.DB.prepare(`UPDATE academy_schedules
        SET schedule_type=?, title=?, start_time=?, end_time=?, memo=?, is_closed=?, series_kind=?, series_until=?, updated_at=DATETIME('now')
        WHERE series_id=? AND is_deleted=0`)
        .bind(
          scheduleType,
          title,
          pickText(body.startTime),
          pickText(body.endTime),
          pickText(body.memo),
          isClosed,
          seriesKind,
          pickText(body.seriesUntil),
          seriesId
        ).run();
      return jsonResponse({ success: true, seriesId });
    }

    if (method === 'PATCH' && id) {
      const existingAcs = await env.DB.prepare(
        'SELECT target_scope, student_id, teacher_name FROM academy_schedules WHERE id = ? AND is_deleted = 0'
      ).bind(id).first();
      if (!existingAcs) return jsonResponse({ error: 'Not found' }, 404);
      if (!(await canMutateAcademySchedule(existingAcs))) return jsonResponse({ error: 'Forbidden' }, 403);
      const d = normalizeAcademySchedulePayload(await request.json());
      if (d.error) return jsonResponse({ success: false, message: d.error }, 400);
      if (d.targetScope === 'global' && !isStaffUser(currentTeacher)) return jsonResponse({ error: 'Forbidden' }, 403);
      if (d.targetScope === 'student' && !(await canAccessStudent(currentTeacher, d.studentId, env))) return jsonResponse({ error: 'Forbidden' }, 403);
      await env.DB.prepare(`UPDATE academy_schedules
        SET schedule_type=?, title=?, schedule_date=?, start_time=?, end_time=?, target_scope=?, student_id=?, teacher_name=?, memo=?, series_id=?, series_kind=?, series_until=?, is_closed=?, updated_at=DATETIME('now')
        WHERE id=? AND is_deleted = 0`)
        .bind(d.scheduleType, d.title, d.scheduleDate, d.startTime, d.endTime, d.targetScope, d.studentId, d.teacherName, d.memo, d.seriesId || id, d.seriesKind, d.seriesUntil, d.isClosed, id).run();
      return jsonResponse({ success: true });
    }

    if (method === 'DELETE' && id === 'series' && path[3]) {
      const seriesId = decodeURIComponent(path[3]);
      const access = await canMutateAcademyScheduleSeries(seriesId);
      if (!access.exists) return jsonResponse({ error: 'Not found' }, 404);
      if (!access.allowed) return jsonResponse({ error: 'Forbidden' }, 403);
      await env.DB.prepare(
        "UPDATE academy_schedules SET is_deleted = 1, updated_at = DATETIME('now') WHERE series_id = ? AND is_deleted = 0"
      ).bind(seriesId).run();
      return jsonResponse({ success: true, seriesId });
    }

    if (method === 'DELETE' && id) {
      const existingAcs = await env.DB.prepare('SELECT target_scope, student_id, teacher_name FROM academy_schedules WHERE id = ? AND is_deleted = 0').bind(id).first();
      if (existingAcs && !(await canMutateAcademySchedule(existingAcs))) return jsonResponse({ error: 'Forbidden' }, 403);
      await env.DB.prepare("UPDATE academy_schedules SET is_deleted = 1, updated_at = DATETIME('now') WHERE id = ?").bind(id).run();
      return jsonResponse({ success: true });
    }
  }

  if (resource === 'school-exam-records') {
    const currentTeacher = await requireTeacher(request, env, teacher);
    if (!currentTeacher) return jsonResponse({ error: 'Unauthorized' }, 401);

    const normalizeSchoolExamRecordPayload = async (d) => {
      const studentId = String(d.studentId || d.student_id || '').trim();
      const examYear = Number(d.examYear || d.exam_year || 0);
      const examType = String(d.examType || d.exam_type || '').trim();
      const subject = String(d.subject || '').trim();
      if (!studentId || !examYear || !examType || !subject) return { error: 'Required fields missing' };

      let targetScoreSnapshot = d.targetScoreSnapshot ?? d.target_score_snapshot ?? null;
      if (targetScoreSnapshot === '' || targetScoreSnapshot === undefined) targetScoreSnapshot = null;
      if (targetScoreSnapshot === null) {
        const student = await env.DB.prepare('SELECT target_score FROM students WHERE id = ?').bind(studentId).first();
        targetScoreSnapshot = student?.target_score ?? null;
      }

      const rawScore = d.score;
      const score = rawScore === '' || rawScore === undefined || rawScore === null ? null : Number(rawScore);
      const targetScore = targetScoreSnapshot === '' || targetScoreSnapshot === undefined || targetScoreSnapshot === null ? null : Number(targetScoreSnapshot);

      return {
        studentId,
        classId: String(d.classId || d.class_id || '').trim() || null,
        schoolName: String(d.schoolName || d.school_name || '').trim(),
        grade: String(d.grade || '').trim(),
        examYear,
        semester: String(d.semester || '').trim(),
        examType,
        subject,
        score: Number.isFinite(score) ? score : null,
        targetScoreSnapshot: Number.isFinite(targetScore) ? targetScore : null,
        memo: String(d.memo || '').trim()
      };
    };

    if (method === 'GET') {
      const params = [];
      const clauses = ['is_deleted = 0'];
      const studentId = url.searchParams.get('studentId') || '';
      const classId = url.searchParams.get('classId') || '';
      const grade = url.searchParams.get('grade') || '';
      const year = url.searchParams.get('year') || '';

      if (studentId) { clauses.push('student_id = ?'); params.push(studentId); }
      if (classId) { clauses.push('class_id = ?'); params.push(classId); }
      if (grade) { clauses.push('grade = ?'); params.push(grade); }
      if (year) { clauses.push('exam_year = ?'); params.push(Number(year)); }

      if (!isAdminUser(currentTeacher)) {
        const tcls = await env.DB.prepare('SELECT class_id FROM teacher_classes WHERE teacher_id = ?').bind(currentTeacher.id).all();
        const classIds = (tcls.results || []).map(r => r.class_id);
        if (!classIds.length) return jsonResponse({ success: true, data: [] });
        const markers = classIds.map(() => '?').join(',');
        clauses.push(`student_id IN (SELECT student_id FROM class_students WHERE class_id IN (${markers}))`);
        params.push(...classIds);
      }

      const limit = Math.min(Number(url.searchParams.get('limit') || 1000) || 1000, 2000);
      const query = `SELECT * FROM school_exam_records WHERE ${clauses.join(' AND ')} ORDER BY exam_year DESC, semester DESC, created_at DESC LIMIT ?`;
      const res = await env.DB.prepare(query).bind(...params, limit).all();
      return jsonResponse({ success: true, data: res.results });
    }

    if (method === 'POST' && id === 'batch') {
      const d = await request.json();
      const { classId: bClassId, examYear: bYear, semester: bSem, examType: bType, subject: bSubj, records: bRecs } = d;
      if (!bYear || !bType || !bSubj) return jsonResponse({ success: false, message: 'examYear, examType, subject required' }, 400);
      if (bClassId && !(await canAccessClass(currentTeacher, bClassId, env))) return jsonResponse({ error: 'Forbidden' }, 403);

      if (bRecs != null && (!Array.isArray(bRecs) || bRecs.some(row => !row || !Object.hasOwn(row, 'score')))) {
        return jsonResponse({ success: false, message: '변경할 학생과 점수를 확인해 주세요.' }, 400);
      }
      const bStudentIds = (bRecs || []).map(r => String(r.studentId || '')).filter(Boolean);
      if (new Set(bStudentIds).size !== bStudentIds.length) {
        return jsonResponse({ success: false, message: '같은 학생의 점수가 여러 번 입력되었습니다.' }, 400);
      }
      if (bRecs?.some(({ score }) => score !== '' && score != null &&
          ((typeof score !== 'number' && typeof score !== 'string') || !Number.isFinite(Number(score)) || Number(score) < 0 || Number(score) > 100))) {
        return jsonResponse({ success: false, message: '점수는 0에서 100 사이여야 합니다.' }, 400);
      }
      if (!bStudentIds.length) return jsonResponse({ success: true });

      if (!isAdminUser(currentTeacher)) {
        let allowedIds;
        if (bClassId) {
          const csRes = await env.DB.prepare('SELECT student_id FROM class_students WHERE class_id = ?').bind(bClassId).all();
          allowedIds = new Set((csRes.results || []).map(r => String(r.student_id)));
        } else {
          const tcls = await env.DB.prepare('SELECT class_id FROM teacher_classes WHERE teacher_id = ?').bind(currentTeacher.id).all();
          const tcIds = (tcls.results || []).map(r => r.class_id);
          if (!tcIds.length) return jsonResponse({ error: 'Forbidden' }, 403);
          const m2 = tcIds.map(() => '?').join(',');
          const csRes2 = await env.DB.prepare(`SELECT student_id FROM class_students WHERE class_id IN (${m2})`).bind(...tcIds).all();
          allowedIds = new Set((csRes2.results || []).map(r => String(r.student_id)));
        }
        for (const sid of bStudentIds) {
          if (!allowedIds.has(sid)) return jsonResponse({ error: 'Forbidden', message: '담당하지 않은 학생이 포함되어 있습니다.' }, 403);
        }
      }

      const idsJson = JSON.stringify(bStudentIds);
      const recordWhere = `student_id IN (SELECT value FROM json_each(?))
        AND exam_year = ? AND semester = ? AND exam_type = ? AND subject = ? AND is_deleted = 0`;
      const recordParams = [idsJson, Number(bYear), String(bSem || ''), String(bType), String(bSubj)];
      const existRes = await env.DB.prepare(
        `SELECT id, student_id, score FROM school_exam_records WHERE ${recordWhere}`
      ).bind(...recordParams).all();
      const existMap = new Map((existRes.results || []).map(r => [String(r.student_id), r]));

      const stuRes = await env.DB.prepare(`
        SELECT id, school_name, grade, target_score FROM students WHERE id IN (SELECT value FROM json_each(?))
      `).bind(idsJson).all();
      const stuMap = new Map((stuRes.results || []).map(s => [String(s.id), s]));

      const stmts = [];
      const deletedRecords = [];
      const baseTs = Date.now();
      for (let i = 0; i < bRecs.length; i++) {
        const { studentId: bSid, score: bScore } = bRecs[i];
        const sid = String(bSid || '');
        if (!sid) continue;
        const rawScore = bScore === '' || bScore === null || bScore === undefined ? null : Number(bScore);
        const finalScore = Number.isFinite(rawScore) ? rawScore : null;
        const existing = existMap.get(sid);
        if (existing && finalScore === null) {
          if (existing.score != null) deletedRecords.push({ id: existing.id, studentId: sid });
        } else if (existing) {
          stmts.push(env.DB.prepare("UPDATE school_exam_records SET score = ?, class_id = COALESCE(?, class_id), updated_at = DATETIME('now') WHERE id = ? AND student_id = ? AND is_deleted = 0").bind(finalScore, bClassId || null, existing.id, sid));
        } else if (finalScore !== null) {
          const stu = stuMap.get(sid);
          const rid = `ser_${baseTs}_${i}_${sid.slice(-4)}`;
          stmts.push(env.DB.prepare(
            "INSERT INTO school_exam_records (id,student_id,class_id,school_name,grade,exam_year,semester,exam_type,subject,score,target_score_snapshot,memo,is_deleted,created_at,updated_at) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,0,DATETIME('now'),DATETIME('now'))"
          ).bind(rid, sid, bClassId || null, stu?.school_name || '', stu?.grade || '', Number(bYear), String(bSem || ''), String(bType), String(bSubj), finalScore, stu?.target_score ?? null, ''));
        }
      }
      stmts.push(...await prepareStudentRecordTrash(env, currentTeacher, 'school_exam', deletedRecords));
      if (stmts.length) await env.DB.batch(stmts);
      const active = await env.DB.prepare(`SELECT * FROM school_exam_records WHERE ${recordWhere}`).bind(...recordParams).all();
      return jsonResponse({ success: true, records: active.results, deleted_ids: deletedRecords.map(row => row.id) });
    }

    if (method === 'POST') {
      const d = await normalizeSchoolExamRecordPayload(await request.json());
      if (d.error) return jsonResponse({ success: false, message: d.error }, 400);
      if (!(await canAccessStudent(currentTeacher, d.studentId, env))) return jsonResponse({ error: 'Forbidden' }, 403);
      const rid = `ser_${Date.now()}`;
      await env.DB.prepare(`INSERT INTO school_exam_records
        (id, student_id, class_id, school_name, grade, exam_year, semester, exam_type, subject, score, target_score_snapshot, memo, is_deleted, created_at, updated_at)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 0, DATETIME('now'), DATETIME('now'))`)
        .bind(rid, d.studentId, d.classId, d.schoolName, d.grade, d.examYear, d.semester, d.examType, d.subject, d.score, d.targetScoreSnapshot, d.memo).run();
      return jsonResponse({ success: true, id: rid });
    }

    if (method === 'PATCH' && id) {
      const existing = await env.DB.prepare('SELECT student_id FROM school_exam_records WHERE id = ? AND is_deleted = 0').bind(id).first();
      if (!existing) return jsonResponse({ error: 'Not found' }, 404);
      if (!(await canAccessStudent(currentTeacher, existing.student_id, env))) return jsonResponse({ error: 'Forbidden' }, 403);
      const d = await normalizeSchoolExamRecordPayload(await request.json());
      if (d.error) return jsonResponse({ success: false, message: d.error }, 400);
      if (!(await canAccessStudent(currentTeacher, d.studentId, env))) return jsonResponse({ error: 'Forbidden' }, 403);
      await env.DB.prepare(`UPDATE school_exam_records
        SET student_id=?, class_id=?, school_name=?, grade=?, exam_year=?, semester=?, exam_type=?, subject=?, score=?, target_score_snapshot=?, memo=?, updated_at=DATETIME('now')
        WHERE id=? AND is_deleted = 0`)
        .bind(d.studentId, d.classId, d.schoolName, d.grade, d.examYear, d.semester, d.examType, d.subject, d.score, d.targetScoreSnapshot, d.memo, id).run();
      return jsonResponse({ success: true });
    }

    if (method === 'DELETE' && id) {
      const existing = await env.DB.prepare('SELECT student_id FROM school_exam_records WHERE id = ? AND is_deleted = 0').bind(id).first();
      if (!existing) return jsonResponse({ error: 'Not found' }, 404);
      if (!(await canAccessStudent(currentTeacher, existing.student_id, env))) return jsonResponse({ error: 'Forbidden' }, 403);
      return trashStudentRecord(env, currentTeacher, 'school_exam', { id, studentId: existing.student_id });
    }
  }

  if (resource === 'daily-journals') {
    const currentTeacher = await requireTeacher(request, env, teacher);
    if (!currentTeacher) return jsonResponse({ error: 'Unauthorized' }, 401);

    if (method === 'POST') {
      const d = await request.json();
      const jid = `jou_${Date.now()}`;
      await env.DB.prepare("INSERT INTO daily_journals (id, date, teacher_name, content, status, created_at, updated_at) VALUES (?, ?, ?, ?, ?, DATETIME('now'), DATETIME('now'))").bind(jid, d.date, currentTeacher.name, d.content, d.status || '작성중').run();
      return jsonResponse({ success: true, id: jid });
    }

    if (method === 'PATCH' && id) {
      const d = await request.json();

      const existing = await env.DB.prepare('SELECT * FROM daily_journals WHERE id = ?')
        .bind(id)
        .first();

      if (!existing) {
        return jsonResponse({ success: false, error: 'journal not found' }, 404);
      }

      if (!isAdminUser(currentTeacher) && existing.teacher_name !== currentTeacher.name) {
        return jsonResponse({ error: 'Forbidden' }, 403);
      }

      if (isAdminUser(currentTeacher) && d.feedback !== undefined) {
        await env.DB.prepare("UPDATE daily_journals SET feedback = ?, status = '결재완료', updated_at = DATETIME('now') WHERE id = ?")
          .bind(d.feedback, id)
          .run();
      } else {
        await env.DB.prepare("UPDATE daily_journals SET content = ?, status = ?, updated_at = DATETIME('now') WHERE id = ?")
          .bind(d.content, d.status, id)
          .run();
      }

      return jsonResponse({ success: true });
    }
  }

  return null;
}
