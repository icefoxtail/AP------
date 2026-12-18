import { elementaryGrade, isTimeOverlap, parseFoundationDays } from './time.js';
import { normalizeTeacherAlias, teacherAliasCandidates } from './admin-db.js';
import { jsonResponse } from './response.js';

export const elementaryDays = ['mon', 'wed', 'fri'];
const dayLabels = ['월', '수', '금'];

// Existing initial-data scope is preserved. Only elementary memberships need
// the first lesson date. Drive the correlated query by the indexed student_id,
// not by status (which could read all active enrollments for every pupil).
export const classMembershipSql = `SELECT cs.*,
    CASE WHEN c.grade LIKE '초%' THEN (
      SELECT MAX(CASE WHEN se.class_id=cs.class_id AND se.status='active' AND se.branch='apmath'
        THEN se.start_date END)
      FROM student_enrollments se WHERE se.student_id=cs.student_id
    ) END AS start_date
  FROM class_students cs LEFT JOIN classes c ON c.id=cs.class_id`;

export function elementaryError(message, status = 409) {
  return jsonResponse({ success: false, error: message, message }, status);
}

export async function elementaryTeacher(env, name) {
  const names = teacherAliasCandidates(name);
  if (!names.length) return null;
  const { results: matches } = await env.DB.prepare(`SELECT id, name FROM teachers
    WHERE role='teacher' AND replace(trim(name),' ','') COLLATE NOCASE IN (SELECT value FROM json_each(?))
    LIMIT 2`).bind(JSON.stringify(names)).all();
  return matches.length === 1 ? matches[0] : null;
}

export function elementarySlotIssue(slots, complete = true) {
  const days = new Set();
  for (const s of slots) {
    const day = parseFoundationDays(s.day_of_week);
    if (day.length !== 1 || !elementaryDays.includes(day[0])) return '초등부 정규 수업은 월·수·금에 배치하세요.';
    if (days.has(day[0])) return '초등부 같은 반의 수업이 같은 요일에 중복됩니다.';
    days.add(day[0]);
    if (!/^(?:[01]\d|2[0-3]):[0-5]\d$/.test(s.start_time) ||
        !/^(?:[01]\d|2[0-3]):[0-5]\d$/.test(s.end_time) || s.start_time >= s.end_time) {
      return '시작·종료 시간을 확인하세요.';
    }
    if (!String(s.room_name || '').trim()) return '초등부 수업의 강의실을 입력하세요.';
  }
  return complete && days.size !== elementaryDays.length ? '초등부 월·수·금 수업을 모두 배치하세요.' : '';
}

export function elementarySchedule(slots) {
  const ordered = elementaryDays.map(d => slots.find(s => s.day_of_week === d));
  const labels = ordered.map(s => s.start_time + '~' + s.end_time);
  return {
    schedule_days: '1,3,5',
    time_label: new Set(labels).size === 1 ? labels[0] : labels.map((value, i) => dayLabels[i] + ' ' + value).join(', ')
  };
}

export function sameRoom(a, b) {
  const key = value => String(value || '').trim().replace(/\s+/g, '').toLowerCase();
  return Boolean(key(a) && key(a) === key(b));
}

// Compare only the edited class against active classes in the same timetable.
// Other pairs retain the existing secondary-school exception policy.
export async function elementaryConflict(env, { versionId, classId, grade, teacher, slots }) {
  if (!slots.length) return '';
  const elementary = Boolean(elementaryGrade(grade));
  // Keep legacy non-padded time values for the exact overlap check below.
  const range = slots.every(s => /^\d{2}:\d{2}$/.test(s.start_time) && /^\d{2}:\d{2}$/.test(s.end_time));
  const timeFilter = range
    ? 'AND ((s.start_time < ? AND s.end_time > ?) OR length(s.start_time) <> 5 OR length(s.end_time) <> 5)' : '';
  const times = range ? [slots.map(s=>s.end_time).sort().at(-1), slots.map(s=>s.start_time).sort()[0]] : [];
  const peers = versionId
    ? await env.DB.prepare(`SELECT s.version_class_id,s.day_of_week,s.start_time,s.end_time,s.room_name,c.teacher_name_snapshot AS teacher_name
        FROM timetable_version_slots s JOIN timetable_version_classes c ON c.id=s.version_class_id AND c.version_id=s.version_id
        WHERE s.version_id=? AND s.version_class_id<>? AND COALESCE(c.status,'draft') NOT IN ('excluded','removed','graduating_excluded')
        AND (? OR COALESCE(c.next_grade,c.grade_snapshot,'') LIKE '초%') ${timeFilter}`).bind(versionId, classId, +elementary, ...times).all()
    : await env.DB.prepare(`SELECT s.class_id,s.day_of_week,s.start_time,s.end_time,s.room_name,c.teacher_name FROM class_time_slots s JOIN classes c ON s.class_id=c.id
        WHERE COALESCE(c.is_active,1)=1 AND c.id<>? AND (? OR c.grade LIKE '초%') ${timeFilter}`).bind(classId, +elementary, ...times).all();
  const actor = normalizeTeacherAlias(teacher);
  const overlapping = new Set();
  for (const s of slots) {
    const days = parseFoundationDays(s.day_of_week);
    for (const other of peers.results) {
      if (!parseFoundationDays(other.day_of_week).some(d => days.includes(d)) ||
          !isTimeOverlap(s.start_time, s.end_time, other.start_time, other.end_time)) continue;
      if (actor && actor === normalizeTeacherAlias(other.teacher_name)) return '같은 시간에 담당 선생님의 다른 수업이 있습니다.';
      if (sameRoom(s.room_name, other.room_name)) return '같은 시간에 강의실이 이미 사용 중입니다.';
      overlapping.add(versionId ? other.version_class_id : other.class_id);
    }
  }
  if (!overlapping.size) return '';
  const ids = JSON.stringify([...overlapping]);
  const student = versionId
    ? await env.DB.prepare(`SELECT 1 FROM timetable_version_student_assignments a
        JOIN timetable_version_student_assignments b ON a.student_id=b.student_id AND a.version_id=b.version_id
        WHERE a.version_id=? AND a.version_class_id=? AND b.version_class_id IN (SELECT value FROM json_each(?))
          AND COALESCE(a.excluded_reason,'')='' AND COALESCE(b.excluded_reason,'')='' LIMIT 1`)
      .bind(versionId, classId, ids).first()
    : await env.DB.prepare(`SELECT 1 FROM class_students a JOIN class_students b ON a.student_id=b.student_id
        WHERE a.class_id=? AND b.class_id IN (SELECT value FROM json_each(?)) LIMIT 1`).bind(classId, ids).first();
  return student ? '같은 학생에게 수업 시간이 겹칩니다.' : '';
}

export async function studentSlotConflict(env, studentId, targetId, sourceId = '') {
  // Other enrollments may still use numeric or grouped weekdays.
  const { results } = await env.DB.prepare(`SELECT a.day_of_week AS existing_day, b.day_of_week AS target_day,
      a.start_time, a.end_time, b.start_time AS target_start, b.end_time AS target_end
    FROM class_students cs
    JOIN classes c ON c.id=cs.class_id AND COALESCE(c.is_active,1)=1
    JOIN class_time_slots a ON a.class_id=cs.class_id
    JOIN class_time_slots b ON b.class_id=?
    WHERE cs.student_id=? AND cs.class_id<>? AND cs.class_id<>?`)
    .bind(targetId, studentId, sourceId, targetId).all();
  return results.some(s => isTimeOverlap(s.start_time, s.end_time, s.target_start, s.target_end) &&
    parseFoundationDays(s.existing_day).some(d => parseFoundationDays(s.target_day).includes(d)));
}

// D1 batches serialize, but two readers can both pass the UI/preflight check.
// As in commitTimetableActivation, a violated NOT NULL constraint rolls back
// the whole batch. Never publish a partial class, mapping or slot list.
export async function commitClassSchedule(env, statements, classId, versionId = '') {
  const draft = Boolean(versionId);
  const slots = draft ? 'timetable_version_slots' : 'class_time_slots';
  const classes = draft ? 'timetable_version_classes' : 'classes';
  const key = draft ? 'version_class_id' : 'class_id';
  const grade = alias => draft ? `COALESCE(${alias}.next_grade,${alias}.grade_snapshot,'')` : `${alias}.grade`;
  const teacher = draft ? 'teacher_name_snapshot' : 'teacher_name';
  const meeting = draft ? `a.version_id=b.version_id AND b.version_id=?2
    AND cb.status NOT IN ('excluded','graduating_excluded','removed')` : 'COALESCE(cb.is_active,1)=1';
  const gate = env.DB.prepare(`
    UPDATE ${slots} SET day_of_week=NULL
    WHERE ${key}=?1 AND EXISTS (
      SELECT 1 FROM ${slots} a JOIN ${classes} ca ON ca.id=a.${key}
      JOIN ${slots} b ON b.day_of_week=a.day_of_week AND b.id<>a.id
      JOIN ${classes} cb ON cb.id=b.${key}
      WHERE a.${key}=?1 AND ${meeting} AND
        (${grade('ca')} LIKE '초%' OR ${grade('cb')} LIKE '초%') AND (
          ca.id=cb.id OR (
            a.start_time<b.end_time AND b.start_time<a.end_time AND (
              (trim(ca.${teacher})<>'' AND trim(ca.${teacher})=trim(cb.${teacher})) OR
              (trim(a.room_name)<>'' AND lower(replace(a.room_name,' ',''))=lower(replace(b.room_name,' ','')))
            )
          )
        )
    )`).bind(...(draft ? [classId,versionId] : [classId]));
  try {
    const result = await env.DB.batch([...statements,gate]);
    return result.slice(0,-1);
  } catch (error) {
    if (String(error?.message || '').includes('NOT NULL constraint failed: '+slots+'.day_of_week')) return null;
    throw error;
  }
}
