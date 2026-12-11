import { assertSqlIdentifiers, isAdminUser } from '../helpers/foundation-db.js';
import { jsonResponse } from '../helpers/response.js';

const RESTORE_PERMISSION = 'apms.student_records.restore';

const recordTypes = {
  attendance: { table: 'attendance', date: 'date', detail: 'status', sameDay: true },
  homework: { table: 'homework', date: 'date', detail: 'status', sameDay: true },
  consultation: { table: 'consultations', date: 'date', detail: 'type' },
  school_exam: { table: 'school_exam_records', date: 'exam_year', detail: 'subject', softDelete: true },
  student_report: { table: 'student_report_archives', date: 'range_end', detail: 'title' }
};

export async function hasStudentRecordRestoreGrant(env, teacherId) {
  return !!await env.DB.prepare(`
    SELECT 1 FROM staff_permissions
    WHERE teacher_id = ? AND branch = 'apmath' AND permission_key = ? AND allowed = 1
    LIMIT 1
  `).bind(teacherId, RESTORE_PERMISSION).first();
}

function trashConflict() {
  return jsonResponse({
    success: false,
    error: 'student_record_restore_conflict',
    message: '같은 항목에 현재 기록이 있습니다. 현재 기록을 확인한 뒤 복구해 주세요.'
  }, 409);
}

async function recordColumns(db, table) {
  const { results } = await db.prepare(`PRAGMA table_info(${table})`).all();
  const columns = results.map(row => row.name);
  assertSqlIdentifiers(columns);
  if (!columns.includes('id') || !columns.includes('student_id')) throw new Error('Invalid student record table');
  return columns;
}

export async function prepareStudentRecordTrash(env, teacher, kind, records, reservedReportTypes = null) {
  if (!records.length) return [];
  if (!Object.hasOwn(recordTypes, kind)) throw new Error('Unsupported student record type');
  const spec = recordTypes[kind];
  const db = env.DB;
  const where = ['id = ?', 'student_id = ?'];
  if (spec.softDelete) where.push('is_deleted = 0');
  if (kind === 'student_report') {
    if (!reservedReportTypes) throw new Error('Missing report deletion restrictions');
    where.push("system_type = 'apmath'", 'report_type NOT IN (?, ?)');
  }
  const filter = where.join(' AND ');
  const columns = await recordColumns(db, spec.table);
  const snapshot = columns.map(column => `'${column}', "${column}"`).join(', ');
  const mutation = spec.softDelete
    ? `UPDATE ${spec.table} SET is_deleted = 1, updated_at = CURRENT_TIMESTAMP`
    : `DELETE FROM ${spec.table}`;

  return records.flatMap(({ id, studentId }) => {
    const trashId = crypto.randomUUID();
    const params = [id, studentId, ...(reservedReportTypes || [])];
    return [
      db.prepare(`
        INSERT INTO student_record_trash (id, kind, student_id, record_id, snapshot_json, deleted_by)
        SELECT ?, ?, student_id, id, json_object(${snapshot}), ?
        FROM ${spec.table} WHERE ${filter}
      `).bind(trashId, kind, teacher.id, ...params),
      db.prepare(`
        ${mutation} WHERE ${filter}
        AND EXISTS (SELECT 1 FROM student_record_trash WHERE id = ?)
      `).bind(...params, trashId)
    ];
  });
}

export async function trashStudentRecord(env, teacher, kind, record, reservedReportTypes = null) {
  if (!record.id || !record.studentId) return jsonResponse({ error: 'Not found' }, 404);
  const statements = await prepareStudentRecordTrash(env, teacher, kind, [record], reservedReportTypes);
  const [saved, removed] = await env.DB.batch(statements);
  if (!saved.meta.changes && !removed.meta.changes) return jsonResponse({ error: 'Not found' }, 404);
  if (saved.meta.changes !== 1 || removed.meta.changes !== 1) throw new Error('Student record deletion did not match the archived row');
  return jsonResponse({ success: true });
}

async function listTrash(env, url) {
  const conditions = ['restored_at IS NULL'];
  const params = [];
  const studentId = url.searchParams.get('student_id')?.trim();
  if (studentId) {
    conditions.push('student_id = ?');
    params.push(studentId);
  }
  const before = url.searchParams.get('before');
  if (before) {
    const [date, id, extra] = before.split('/');
    if (extra !== undefined || !/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}$/.test(date)
        || !/^[a-f0-9-]{36}$/.test(id || '')) return jsonResponse({ error: 'Invalid cursor' }, 400);
    conditions.push('(deleted_at, id) < (?, ?)');
    params.push(date, id);
  }
  const pageSize = 40;
  const snapshotCase = key => Object.entries(recordTypes).map(([kind, spec]) =>
    `WHEN '${kind}' THEN json_extract(p.snapshot_json, '$.${spec[key]}')`
  ).join(' ');
  const { results } = await env.DB.prepare(`
    WITH page AS (
      SELECT id, kind, student_id, snapshot_json, deleted_by, deleted_at
      FROM student_record_trash WHERE ${conditions.join(' AND ')}
      ORDER BY deleted_at DESC, id DESC LIMIT ?
    )
    SELECT p.id, p.kind, p.student_id, p.deleted_at,
           s.name AS student_name, actor.name AS deleted_by_name,
           CASE p.kind ${snapshotCase('date')} END AS record_date,
           SUBSTR(CASE p.kind ${snapshotCase('detail')} END, 1, 160) AS record_detail
    FROM page p
    LEFT JOIN students s ON s.id = p.student_id
    LEFT JOIN teachers actor ON actor.id = p.deleted_by
    ORDER BY p.deleted_at DESC, p.id DESC
  `).bind(...params, pageSize + 1).all();
  const records = results.slice(0, pageSize);
  const last = records.at(-1);
  const next = results.length > pageSize ? `${last.deleted_at}/${last.id}` : null;
  return jsonResponse({ success: true, records, next });
}

async function restoreRecord(env, teacher, id) {
  const db = env.DB;
  const record = await db.prepare(`
    SELECT id, kind, student_id, record_id, snapshot_json, restored_at
    FROM student_record_trash WHERE id = ?
  `).bind(id).first();
  if (!record) return jsonResponse({ error: 'Not found' }, 404);
  if (record.restored_at) return jsonResponse({ success: true, already_restored: true });
  const snapshot = JSON.parse(record.snapshot_json);
  const spec = recordTypes[record.kind];
  const pending = `EXISTS (
    SELECT 1 FROM student_record_trash t JOIN students s ON s.id = t.student_id
    WHERE t.id = ? AND t.restored_at IS NULL
  )`;
  let restore;
  if (spec.softDelete) {
    restore = db.prepare(`
      UPDATE school_exam_records AS deleted
      SET is_deleted = 0, updated_at = CURRENT_TIMESTAMP
      WHERE id = ? AND student_id = ? AND is_deleted = 1 AND ${pending}
      AND NOT EXISTS (
        SELECT 1 FROM school_exam_records AS current
        WHERE current.student_id = deleted.student_id AND current.is_deleted = 0
          AND current.exam_year IS deleted.exam_year AND current.semester IS deleted.semester
          AND current.exam_type IS deleted.exam_type AND current.subject IS deleted.subject
      )
    `).bind(record.record_id, record.student_id, id);
  } else {
    const columns = (await recordColumns(db, spec.table)).filter(column => Object.hasOwn(snapshot, column));
    const names = columns.map(column => `"${column}"`).join(', ');
    const values = columns.map(column => snapshot[column]);
    const recordConflict = spec.sameDay ? 'id = ? OR (student_id = ? AND date = ?)' : 'id = ?';
    const conflictParams = spec.sameDay ? [record.record_id, record.student_id, snapshot.date] : [record.record_id];
    restore = db.prepare(`
      INSERT INTO ${spec.table} (${names})
      SELECT ${columns.map(() => '?').join(', ')}
      WHERE ${pending} AND NOT EXISTS (SELECT 1 FROM ${spec.table} WHERE ${recordConflict})
    `).bind(...values, id, ...conflictParams);
  }
  const [restored, marked] = await db.batch([
    restore,
    db.prepare(`
      UPDATE student_record_trash SET restored_at = CURRENT_TIMESTAMP, restored_by = ?
      WHERE id = ? AND restored_at IS NULL AND changes() = 1
    `).bind(teacher.id, id)
  ]);
  if (restored.meta.changes !== 1) return trashConflict();
  if (marked.meta.changes !== 1) throw new Error('Student record restoration did not mark the archived row');
  const restoredRecord = spec.softDelete ? { ...snapshot, is_deleted: 0 } : snapshot;
  return jsonResponse({ success: true, kind: record.kind, record: record.kind === 'student_report' ? undefined : restoredRecord });
}

export async function handleStudentRecordTrash(request, env, teacher, path, url) {
  if (!teacher) return jsonResponse({ error: 'Unauthorized' }, 401);
  if (!isAdminUser(teacher) || !(await hasStudentRecordRestoreGrant(env, teacher.id))) {
    return jsonResponse({ error: 'Forbidden' }, 403);
  }
  if (request.method === 'GET' && path.length === 2) return listTrash(env, url);
  if (request.method === 'POST' && path.length === 4 && path[3] === 'restore') {
    return restoreRecord(env, teacher, path[2]);
  }
  return jsonResponse({ error: 'Not found' }, 404);
}
