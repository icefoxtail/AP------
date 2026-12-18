import {resolveTuitionForEnrollment, resolveExtraItemsForEnrollment} from '../helpers/billing-calculation.js';
import { jsonResponse } from '../helpers/response.js';
import { getBillingCapabilities } from '../helpers/billing-permissions.js';
import { isAdminUser, isStaffUser, makeId } from '../helpers/foundation-db.js';
import { findTeacherByAlias, generateUniqueStudentPin, normalizeHighSubjects, normalizeTargetScore, normalizeTeacherAlias } from '../helpers/admin-db.js';
import { commitClassSchedule, elementaryConflict, elementaryError, elementarySchedule, elementarySlotIssue, elementaryTeacher, sameRoom } from '../helpers/elementary.js';
import { elementaryGrade, isTimeOverlap, overlapRange, parseFoundationDays, uniqSortedPair } from '../helpers/time.js';

const WEEKDAYS = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'];
const WEEKDAY_LABELS = ['일', '월', '화', '수', '목', '금', '토'];

const EDITABLE_STATUSES = new Set(['draft', 'scheduled']);
const PATCHABLE_STATUSES = new Set(['draft', 'scheduled', 'cancelled']);
// 초안에서 반이 없는 학생(미배정)을 저장하는 표식. 스키마를 바꾸지 않고 기존 행·컬럼만 쓴다.
const UNASSIGNED_CLASS_ID = '__unassigned__';
const UNASSIGNED_REASON = 'unassigned';
// 반 상태: removed = 개편안에서 삭제한 반(운영 반에서 온 것). excluded 계열은 졸업 반 처리.
const NON_RENDERABLE_CLASS_STATUSES = ['excluded', 'graduating_excluded', 'removed'];
const NON_RENDERABLE_SQL_LIST = NON_RENDERABLE_CLASS_STATUSES.map(v => `'${v}'`).join(', ');
// 원장이 손대지 않은 학생 배치의 memo.note 값. 운영 반 이동을 따라갈지 판정하는 데 쓴다.
const COPY_NOTE = 'copied from active class_students';
const SYNC_NOTE = 'roster sync';
const UNTOUCHED_NOTES = new Set([COPY_NOTE, SYNC_NOTE]);
const WITHDRAWN_STUDENT_STATUSES = ['퇴원', '제적', 'inactive', 'archived', 'withdrawn', 'left'];

export function isWithdrawnStudentStatus(value) {
  return WITHDRAWN_STUDENT_STATUSES.includes(String(value || '').trim().toLowerCase());
}

function forbidden() {
  return jsonResponse({ success: false, error: 'Forbidden' }, 403);
}

function currentSchoolYear() {
  return new Date().getFullYear();
}

function normalizeSchoolYear(value, fallback = currentSchoolYear()) {
  const n = Number(value);
  if (!Number.isFinite(n) || n < 2000 || n > 2100) return fallback;
  return Math.floor(n);
}

function rowFromBody(body, allowedKeys) {
  const row = {};
  for (const key of allowedKeys) {
    if (Object.prototype.hasOwnProperty.call(body, key) && body[key] !== undefined) {
      row[key] = body[key] === '' ? null : body[key];
    }
  }
  return row;
}

function normalizeSlotDay(value) {
  const days = parseFoundationDays(value);
  return days.length === 1 ? days[0] : '';
}

function normalizeSlotTime(value) {
  const text = String(value || '').trim().padStart(5, '0');
  return /^(?:[01]\d|2[0-3]):[0-5]\d$/.test(text) ? text : '';
}

function normalizeSlotRows(versionId, classId, slots) {
  return slots.map(slot => ({
    id: makeId('tvs'),
    version_id: versionId,
    class_id: classId,
    day_of_week: normalizeSlotDay(slot?.day_of_week),
    start_time: normalizeSlotTime(slot?.start_time),
    end_time: normalizeSlotTime(slot?.end_time),
    room_name: slot?.room_name || null,
    memo: slot?.memo || null
  }));
}

function isValidDraftSlot(slot) {
  return Boolean(slot.day_of_week && slot.start_time && slot.end_time && slot.start_time < slot.end_time);
}

function invalidDraftSlot() {
  return jsonResponse({ success: false, error: '요일과 시작·종료 시각을 확인하세요.' }, 400);
}

async function getVersion(env, id) {
  return env.DB.prepare('SELECT * FROM timetable_versions WHERE id = ?').bind(id).first();
}

async function listVersionClasses(env, versionId, options = {}) {
  const where = ['version_id = ?'];
  const params = [versionId];
  if (options.classId) {
    where.push('(id = ? OR source_class_id = ?)');
    params.push(String(options.classId), String(options.classId));
  }
  if (options.renderableOnly) {
    where.push(`COALESCE(status, 'draft') NOT IN (${NON_RENDERABLE_SQL_LIST})`);
  }
  const res = await env.DB.prepare(`
    SELECT *
    FROM timetable_version_classes
    WHERE ${where.join(' AND ')}
    ORDER BY sort_order ASC, name_snapshot ASC, id ASC
  `).bind(...params).all();
  return res.results || [];
}

async function listSlots(env, versionId, classId = null, options = {}) {
  const where = ['tvs.version_id = ?'];
  const params = [versionId];
  if (classId) {
    where.push('(tvs.class_id = ? OR tvs.version_class_id = ? OR tvs.source_class_id = ?)');
    params.push(String(classId), String(classId), String(classId));
  }
  if (options.renderableOnly) {
    where.push(`(tvc.id IS NULL OR COALESCE(tvc.status, 'draft') NOT IN (${NON_RENDERABLE_SQL_LIST}))`);
  }
  const res = await env.DB.prepare(`
    SELECT tvs.*
    FROM timetable_version_slots tvs
    LEFT JOIN timetable_version_classes tvc ON tvc.id = tvs.version_class_id
    WHERE ${where.join(' AND ')}
    ORDER BY tvs.day_of_week ASC, tvs.start_time ASC, COALESCE(tvs.version_class_id, tvs.class_id) ASC
  `).bind(...params).all();
  return res.results || [];
}

async function listStudentAssignments(env, versionId, classId = null, options = {}) {
  const where = ['a.version_id = ?'];
  const params = [versionId];
  if (classId) {
    if (options.includeSourceClassId) {
      where.push('(a.class_id = ? OR a.version_class_id = ? OR a.source_class_id = ?)');
      params.push(String(classId), String(classId), String(classId));
    } else {
      where.push('(a.class_id = ? OR a.version_class_id = ?)');
      params.push(String(classId), String(classId));
    }
  }
  if (options.renderableOnly) {
    where.push(`(tvc.id IS NULL OR COALESCE(tvc.status, 'draft') NOT IN (${NON_RENDERABLE_SQL_LIST}))`);
    where.push("COALESCE(a.excluded_reason, '') = ''");
  }
  const res = await env.DB.prepare(`
    SELECT a.*
    FROM timetable_version_student_assignments a
    LEFT JOIN timetable_version_classes tvc ON tvc.id = a.version_class_id
    WHERE ${where.join(' AND ')}
    ORDER BY COALESCE(a.version_class_id, a.class_id) ASC, a.student_name_snapshot ASC, a.student_id ASC
  `).bind(...params).all();
  return res.results || [];
}

function serializeDraftStudentAssignments(rows, teacher) {
  if (isAdminUser(teacher)) return rows;
  return rows.map(({ student_snapshot, memo, ...assignment }) => {
    const snapshot = safeParseMemoJson(student_snapshot, 'draft student snapshot');
    const placement = safeParseMemoJson(memo, 'draft student placement');
    return {
      ...assignment,
      student_name_snapshot: assignment.student_name_snapshot || snapshot.name || placement.student_name_snapshot || '',
      source_grade: assignment.source_grade || placement.source_grade || null,
      next_grade: assignment.next_grade || placement.next_grade || null
    };
  });
}

function normalizeGradeLabel(value) {
  if (elementaryGrade(value)) return elementaryGrade(value);
  const text = String(value || '').trim();
  if (/중\s*1|중1|예비\s*중\s*1/.test(text)) return '중1';
  if (/중\s*2|중2|예비\s*중\s*2/.test(text)) return '중2';
  if (/중\s*3|중3|예비\s*중\s*3/.test(text)) return '중3';
  if (/고\s*1|고1|예비\s*고\s*1/.test(text)) return '고1';
  if (/고\s*2|고2|예비\s*고\s*2/.test(text)) return '고2';
  if (/고\s*3|고3|예비\s*고\s*3/.test(text)) return '고3';
  return text;
}

function getNextSemesterGrade(sourceGrade) {
  const grade = normalizeGradeLabel(sourceGrade);
  const map = {
    '초1': '초2', '초2': '초3', '초3': '초4', '초4': '초5', '초5': '초6', '초6': '중1',
    '중1': '중2',
    '중2': '중3',
    '중3': '고1',
    '고1': '고2',
    '고2': '고3'
  };
  return map[grade] || grade;
}

function isGraduatingSeniorGrade(sourceGrade) {
  return normalizeGradeLabel(sourceGrade) === '고3';
}

function safeParseMemoJson(value, context = 'assignment memo') {
  if (!value) return {};
  if (typeof value === 'object') return value;
  if (typeof value !== 'string') return {};
  try {
    const parsed = JSON.parse(value);
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch (error) {
    console.warn(`[${context}] invalid JSON ignored`);
    return {};
  }
}

function buildDraftStudentAssignmentMemo(sourceGrade, nextGrade, extra = '', snapshotName = '') {
  return JSON.stringify({
    source_grade: sourceGrade || null,
    next_grade: nextGrade || null,
    student_name_snapshot: snapshotName || null,
    excluded_reason: null,
    note: extra || 'copied from active class_students'
  });
}

// [New semester staging foundation]
// Step 1 helper/stub layer only. Existing API response shapes are not changed in this step.
function normalizeTimetableGrade(value) {
  return normalizeGradeLabel(value);
}

function isGraduationSourceGrade(value) {
  return isGraduatingSeniorGrade(value);
}

function getClassSnapshotGrade(cls = {}) {
  return normalizeTimetableGrade(cls.grade || cls.name || cls.source_grade || '');
}

function buildVersionClassSnapshotFromClass(cls = {}, options = {}) {
  const sourceGrade = getClassSnapshotGrade(cls);
  const incoming=/예비\s*[중고]\s*[123]/.test([cls.grade,cls.name].join(' '));
  const nextGrade = incoming ? sourceGrade : getNextSemesterGrade(sourceGrade);
  const isGraduationTarget = !incoming && isGraduationSourceGrade(sourceGrade);
  const isNew = Number(options.is_new || options.isNew || 0) === 1;
  const status = isGraduationTarget ? 'excluded' : (isNew ? 'new' : 'draft');

  return {
    id: options.id || makeId('tvc'),
    academy_id: options.academy_id || options.academyId || 'apmath',
    version_id: options.version_id || options.versionId || null,
    source_class_id: cls.id || options.source_class_id || options.sourceClassId || null,
    name_snapshot: options.name_snapshot || cls.name || null,
    source_name: cls.name || options.source_name || null,
    grade_snapshot: options.grade_snapshot || cls.grade || null,
    source_grade: sourceGrade || null,
    next_grade: isGraduationTarget ? null : (nextGrade || null),
    teacher_name_snapshot: options.teacher_name_snapshot || cls.teacher_name || null,
    subject_snapshot: options.subject_snapshot || cls.subject || null,
    schedule_days_snapshot: options.schedule_days_snapshot || cls.schedule_days || null,
    time_label_snapshot: options.time_label_snapshot || cls.time_label || null,
    status,
    excluded_reason: isGraduationTarget ? 'high_school_graduation' : null,
    is_new: isNew ? 1 : 0,
    sort_order: Number.isFinite(Number(options.sort_order)) ? Number(options.sort_order) : 0,
    memo: options.memo || null
  };
}

function buildVersionClassRows(classes = [], versionId, options = {}) {
  if (!Array.isArray(classes)) return [];
  return classes.map((cls, index) => buildVersionClassSnapshotFromClass(cls, {
    ...options,
    version_id: versionId,
    sort_order: index
  }));
}

function mapSourceClassToVersionClass(versionClasses = []) {
  const map = new Map();
  for (const row of Array.isArray(versionClasses) ? versionClasses : []) {
    const sourceClassId = String(row?.source_class_id || '').trim();
    if (sourceClassId && !map.has(sourceClassId)) map.set(sourceClassId, row);
  }
  return map;
}

function buildApplyLogPayload(versionId, status, options = {}) {
  return {
    id: options.id || makeId('tval'),
    academy_id: options.academy_id || options.academyId || 'apmath',
    version_id: versionId,
    status: String(status || 'started'),
    started_at: options.started_at || options.startedAt || new Date().toISOString(),
    finished_at: options.finished_at || options.finishedAt || null,
    error_message: options.error_message || options.errorMessage || null,
    summary_json: options.summary_json || options.summaryJson || null
  };
}

function safeVersionClassIdPart(value) {
  return String(value || '').replace(/[^a-zA-Z0-9_-]+/g, '_') || 'none';
}

// 64비트 FNV-1a 두 개를 이어 붙인 16자리 16진수. 같은 입력이면 항상 같은 값(결정적).
function hashIdParts(text) {
  let h1 = 0x811c9dc5;
  let h2 = 0x01000193 ^ 0x9e3779b9;
  const input = String(text || '');
  for (let i = 0; i < input.length; i += 1) {
    const code = input.charCodeAt(i);
    h1 = Math.imul(h1 ^ code, 0x01000193) >>> 0;
    h2 = Math.imul(h2 ^ code, 0x85ebca6b) >>> 0;
    h2 = (h2 ^ (h2 >>> 13)) >>> 0;
  }
  return h1.toString(16).padStart(8, '0') + h2.toString(16).padStart(8, '0');
}

// 적용할 때마다 운영 반 id가 이전 id를 품고 길어지면, 세대가 이어질 때 앞부분만 같은 서로 다른 반이 같은 id가 된다.
// 그래서 입력이 길면 전체 입력의 해시로 고정 길이 id를 만든다. 짧은 입력(이미 저장된 기존 초안)은 예전과 같은 값이다.
const VERSION_CLASS_ID_PART_MAX = 80;
const APPLIED_CLASS_ID_MAX = 120;

function makeSourceVersionClassId(versionId, sourceClassId) {
  const ver = safeVersionClassIdPart(versionId);
  const src = safeVersionClassIdPart(sourceClassId);
  if (ver.length <= VERSION_CLASS_ID_PART_MAX && src.length <= VERSION_CLASS_ID_PART_MAX) return `tvc_${ver}_${src}`;
  return `tvc_${hashIdParts(`${ver}|${src}`)}`;
}

function buildPromotedClassName(sourceName, sourceGrade, nextGrade) {
  const name = String(sourceName || '').trim();
  const src = normalizeTimetableGrade(sourceGrade);
  const next = normalizeTimetableGrade(nextGrade);
  if (!name || !src || !next || src === next) return name;
  const compactSrc = src.replace(/\s+/g, '');
  const compactNext = next.replace(/\s+/g, '');
  if (name.includes(src)) return name.replace(src, next);
  if (name.includes(compactSrc)) return name.replace(compactSrc, compactNext);
  return name;
}

function versionClassCompatClassRow(row = {}) {
  const sourceId = String(row.source_class_id || '').trim();
  const versionClassId = String(row.id || '').trim();
  return {
    id: sourceId || versionClassId,
    version_class_id: versionClassId,
    source_class_id: sourceId || null,
    name: row.name_snapshot || row.source_name || '',
    grade: row.next_grade || row.grade_snapshot || row.source_grade || '',
    subject: row.subject_snapshot || '',
    teacher_name: row.teacher_name_snapshot || '',
    schedule_days: row.schedule_days_snapshot || '',
    time_label: row.time_label_snapshot || '',
    is_active: String(row.status || '') === 'excluded' ? 0 : 1,
    timetable_version_status: row.status || 'draft',
    timetable_version_excluded_reason: row.excluded_reason || null,
    __timetable_version_class: 1
  };
}

function getVersionClassCompatClassId(versionClass = {}) {
  return String(versionClass.source_class_id || versionClass.id || '').trim();
}

function isRenderableVersionClass(row = {}) {
  const status = String(row.status || 'draft').trim().toLowerCase();
  return !NON_RENDERABLE_CLASS_STATUSES.includes(status);
}

async function getVersionClassByAnyId(env, versionId, classId) {
  const cid = String(classId || '').trim();
  if (!cid) return null;
  return env.DB.prepare(`
    SELECT *
    FROM timetable_version_classes
    WHERE version_id = ? AND (id = ? OR source_class_id = ?)
    LIMIT 1
  `).bind(versionId, cid, cid).first();
}

// 운영 반 -> 개편안 반 행. 처음 초안을 만들 때와 운영에서 새로 연 반을 가져올 때 같은 규칙을 쓴다
// (학년 승급 이름, 고3 졸업 대상은 excluded).
function buildSeedVersionClassRows(versionId, sourceClasses, academyId = 'apmath', sortBase = 0) {
  return buildVersionClassRows(sourceClasses, versionId, { academy_id: academyId })
    .map((row, index) => {
      const sourceClassId = String(row.source_class_id || '').trim();
      const promotedName = buildPromotedClassName(row.name_snapshot, row.source_grade, row.next_grade);
      return {
        ...row,
        id: sourceClassId ? makeSourceVersionClassId(versionId, sourceClassId) : row.id,
        name_snapshot: promotedName || row.name_snapshot,
        ...(row.source_grade === '초6' && row.next_grade === '중1' ? { schedule_days_snapshot: null, time_label_snapshot: null } : {}),
        sort_order: sortBase + index
      };
    });
}

function buildVersionClassInsertStatements(env, rows) {
  return rows.map(row => env.DB.prepare(`
    INSERT OR IGNORE INTO timetable_version_classes
      (id, academy_id, version_id, source_class_id, name_snapshot, source_name, grade_snapshot, source_grade, next_grade,
       teacher_name_snapshot, subject_snapshot, schedule_days_snapshot, time_label_snapshot, status, excluded_reason, is_new, sort_order, memo)
    SELECT ?, ?, id, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?
    FROM timetable_versions WHERE id = ?
  `).bind(
    row.id,
    row.academy_id || 'apmath',
    row.source_class_id,
    row.name_snapshot,
    row.source_name,
    row.grade_snapshot,
    row.source_grade,
    row.next_grade,
    row.teacher_name_snapshot,
    row.subject_snapshot,
    row.schedule_days_snapshot,
    row.time_label_snapshot,
    row.status,
    row.excluded_reason,
    row.is_new,
    row.sort_order,
    row.memo,
    row.version_id
  ));
}

async function loadSeedVersionClassRows(env, versionId, academyId) {
  const activeClassRes = await env.DB.prepare(`
    SELECT *
    FROM classes
    WHERE COALESCE(is_active, 1) != 0
    ORDER BY grade ASC, name ASC, id ASC
  `).all();
  return buildSeedVersionClassRows(versionId, activeClassRes.results || [], academyId);
}

async function ensureVersionClassesSeeded(env, version, options = {}) {
  if (!version?.id) return [];
  const existing = await listVersionClasses(env, version.id);
  if (existing.length) return existing;
  const rows = await loadSeedVersionClassRows(env, version.id, options.academy_id);
  if (!rows.length) return [];
  await env.DB.batch(buildVersionClassInsertStatements(env, rows));
  return listVersionClasses(env, version.id);
}

async function ensureVersionSlotsMapped(env, version) {
  if (!version?.id) return 0;
  const versionClasses = await ensureVersionClassesSeeded(env, version);
  const map = mapSourceClassToVersionClass(versionClasses);
  const slotRows = await env.DB.prepare(`
    SELECT *
    FROM timetable_version_slots
    WHERE version_id = ? AND (version_class_id IS NULL OR version_class_id = '')
  `).bind(version.id).all();
  let updated = 0;
  for (const slot of (slotRows.results || [])) {
    const sourceClassId = String(slot.source_class_id || slot.class_id || '').trim();
    const versionClass = map.get(sourceClassId);
    if (!versionClass) continue;
    const result = await env.DB.prepare(`
      UPDATE timetable_version_slots
      SET version_class_id = ?, source_class_id = COALESCE(source_class_id, ?), updated_at = CURRENT_TIMESTAMP
      WHERE id = ?
    `).bind(versionClass.id, sourceClassId, slot.id).run();
    updated += Number(result.meta?.changes || 0);
  }
  return updated;
}

async function ensureVersionAssignmentsMapped(env, version) {
  if (!version?.id) return 0;
  const versionClasses = await ensureVersionClassesSeeded(env, version);
  const map = mapSourceClassToVersionClass(versionClasses);
  const assignmentRows = await env.DB.prepare(`
    SELECT *
    FROM timetable_version_student_assignments
    WHERE version_id = ? AND (version_class_id IS NULL OR version_class_id = '')
  `).bind(version.id).all();
  let updated = 0;
  for (const row of (assignmentRows.results || [])) {
    const sourceClassId = String(row.source_class_id || row.class_id || '').trim();
    const versionClass = map.get(sourceClassId);
    if (!versionClass) continue;
    if (String(versionClass.status || '').trim().toLowerCase() === 'removed') {
      const moved = await env.DB.prepare(`
        UPDATE timetable_version_student_assignments
        SET class_id = ?, version_class_id = ?, excluded_reason = ?, updated_at = CURRENT_TIMESTAMP
        WHERE id = ?
      `).bind(UNASSIGNED_CLASS_ID, UNASSIGNED_CLASS_ID, UNASSIGNED_REASON, row.id).run();
      updated += Number(moved.meta?.changes || 0);
      continue;
    }
    const memoInfo = safeParseMemoJson(row.memo, 'ensureVersionAssignmentsMapped memo');
    const sourceGrade = row.source_grade || memoInfo.source_grade || versionClass.source_grade || null;
    const nextGrade = row.next_grade || memoInfo.next_grade || versionClass.next_grade || null;
    const excludedReason = !isRenderableVersionClass(versionClass) ? (versionClass.excluded_reason || 'excluded_class') : (row.excluded_reason || null);
    const result = await env.DB.prepare(`
      UPDATE timetable_version_student_assignments
      SET version_class_id = ?,
          source_class_id = COALESCE(source_class_id, ?),
          source_grade = COALESCE(source_grade, ?),
          next_grade = COALESCE(next_grade, ?),
          excluded_reason = COALESCE(excluded_reason, ?),
          updated_at = CURRENT_TIMESTAMP
      WHERE id = ?
    `).bind(versionClass.id, sourceClassId, sourceGrade, nextGrade, excludedReason, row.id).run();
    updated += Number(result.meta?.changes || 0);
  }
  return updated;
}

function entryCohortClass(studentYear,schoolYear,source,classes) {
  if (!studentYear || Number(studentYear)!==Number(schoolYear) || !source || getAppliedClassGrade(source)==='중1') return source;
  const candidates=classes.filter(c=>isRenderableVersionClass(c) && getAppliedClassGrade(c)==='중1' && c.teacher_name_snapshot===source.teacher_name_snapshot);
  return candidates.length===1 ? candidates[0] : null;
}

async function buildOperationalStudentStatements(env, version, versionClasses) {
  const map = mapSourceClassToVersionClass(versionClasses);
  const res = await env.DB.prepare(`
    SELECT
      cs.class_id,
      cs.student_id,
      s.name AS student_name,
      s.status AS student_status,
      s.grade AS student_grade, ec.middle_entry_year,
      c.grade AS class_grade,
      c.name AS class_name
    FROM class_students cs
    JOIN students s ON s.id = cs.student_id
    LEFT JOIN student_entry_cohorts ec ON ec.student_id=s.id
    LEFT JOIN classes c ON c.id = cs.class_id
    ORDER BY cs.class_id ASC, cs.student_id ASC
  `).all();
  const statements = [];
  for (const row of (res.results || [])) {
    // 퇴원·제적 학생은 새 개편안에 복사하지 않는다.
    if (isWithdrawnStudentStatus(row.student_status)) continue;
    const sourceClassId = String(row.class_id || '').trim();
    const versionClass = map.get(sourceClassId);
    if (!versionClass || !isRenderableVersionClass(versionClass)) continue;
    const target=entryCohortClass(row.middle_entry_year,version.school_year,versionClass,versionClasses);
    const sourceGrade = normalizeGradeLabel(versionClass.source_grade || row.class_grade || row.student_grade || row.class_name || '');
    const nextGrade = target ? getAppliedClassGrade(target) : '중1';
    statements.push(env.DB.prepare(`
      INSERT OR IGNORE INTO timetable_version_student_assignments
        (id, version_id, class_id, version_class_id, student_id, student_name_snapshot, source_class_id, source_grade, next_grade, excluded_reason, memo)
      SELECT ?, id, ?, ?, ?, ?, ?, ?, ?, ?, ?
      FROM timetable_versions WHERE id = ?
    `).bind(
      makeId('tvsa'),
      target ? getVersionClassCompatClassId(target) : UNASSIGNED_CLASS_ID,
      target?.id || UNASSIGNED_CLASS_ID,
      row.student_id,
      row.student_name || null,
      sourceClassId,
      sourceGrade,
      nextGrade,
      target ? null : UNASSIGNED_REASON,
      buildDraftStudentAssignmentMemo(sourceGrade, nextGrade, target===versionClass ? COPY_NOTE : '신입 학년도 배정', row.student_name || ''),
      version.id
    ));
  }
  return statements;
}

async function ensureDraftStudentAssignmentsSeeded(env, version) {
  if (!version || !EDITABLE_STATUSES.has(String(version.status || ''))) return 0;
  try {
    const versionClasses = await ensureVersionClassesSeeded(env, version);
    await ensureVersionSlotsMapped(env, version);
    await ensureVersionAssignmentsMapped(env, version);
    const countRow = await env.DB.prepare('SELECT COUNT(*) AS count FROM timetable_version_student_assignments WHERE version_id = ?').bind(version.id).first();
    if (Number(countRow?.count || 0) > 0) return 0;
    const statements = await buildOperationalStudentStatements(env, version, versionClasses);
    if (!statements.length) return 0;
    const results = await env.DB.batch(statements);
    return results.reduce((count, result) => count + Number(result.meta?.changes || 0), 0);
  } catch (error) {
    console.error('[ensureDraftStudentAssignmentsSeeded] seed skipped:', error);
    return 0;
  }
}

function normalizeDraftClassPayload(body = {}) {
  return {
    name: String(body.name || '').trim(),
    grade: String(body.grade || '중1').trim() || '중1',
    subject: String(body.subject || '수학').trim() || '수학',
    teacher_name: String(body.teacher_name || body.teacherName || '').trim(),
    schedule_days: String(body.schedule_days || body.scheduleDays || '').trim(),
    textbook: String(body.textbook || '').trim(),
    day_group: String(body.day_group || body.dayGroup || '').trim(),
    time_label: String(body.time_label || body.timeLabel || '').trim()
  };
}

function normalizeDraftStudentPayload(body = {}) {
  return {
    name: String(body.name || '').trim(),
    school_name: String(body.school_name || body.schoolName || '').trim(),
    grade: String(body.grade || '중1').trim() || '중1',
    target_score: normalizeTargetScore(body.target_score ?? body.targetScore ?? null),
    memo: String(body.memo || '').trim(),
    guardian_relation: String(body.guardian_relation || body.guardianRelation || '').trim(),
    student_phone: String(body.student_phone || body.studentPhone || '').trim(),
    parent_phone: String(body.parent_phone || body.parentPhone || '').trim(),
    student_pin: String(body.student_pin || body.studentPin || '').trim(),
    high_subjects: normalizeHighSubjects(body.high_subjects ?? body.highSubjects ?? '[]')
  };
}

async function assertEditableVersion(env, versionId) {
  return assertEditableVersionRow(await getVersion(env, versionId));
}

function assertEditableVersionRow(version) {
  if (!version) return { error: jsonResponse({ success: false, error: 'Not found' }, 404) };
  if (!EDITABLE_STATUSES.has(String(version.status || ''))) {
    return { error: jsonResponse({ success: false, error: 'version is not editable' }, 400) };
  }
  return { version };
}

async function createDraftClass(env, versionId, teacher, body) {
  const checked = await assertEditableVersion(env, versionId);
  if (checked.error) return checked.error;

  const row = normalizeDraftClassPayload(body);
  const slots = Array.isArray(body.slots) ? body.slots : [];
  if (!row.name) return jsonResponse({ success: false, error: 'name required' }, 400);


  if (elementaryGrade(row.grade)) {
    if (!(await elementaryTeacher(env, row.teacher_name))) return elementaryError('초등반 담당 교사 계정을 확인하세요.');
    const normalized = normalizeSlotRows(versionId, '', slots);
    const error = elementarySlotIssue(normalized);
    if (error) return elementaryError(error, 400);
    Object.assign(row, elementarySchedule(normalized));
  }
  const versionClass = buildVersionClassSnapshotFromClass({
    id: null,
    name: row.name,
    grade: row.grade,
    subject: row.subject,
    teacher_name: row.teacher_name,
    schedule_days: row.schedule_days,
    time_label: row.time_label
  }, {
    academy_id: 'apmath',
    version_id: versionId,
    is_new: 1,
    source_class_id: null,
    sourceClassId: null,
    name_snapshot: row.name,
    grade_snapshot: row.grade,
    sort_order: Date.now(),
    memo: row.textbook ? JSON.stringify({ textbook: row.textbook, day_group: row.day_group }) : null
  });
  versionClass.source_class_id = null;
  versionClass.status = 'new';
  versionClass.is_new = 1;
  versionClass.next_grade = normalizeTimetableGrade(row.grade);

  const normalizedSlots = normalizeSlotRows(versionId, versionClass.id, slots);
  if (!normalizedSlots.every(isValidDraftSlot)) return invalidDraftSlot();
  const conflict = await elementaryConflict(env, { versionId, classId: versionClass.id,
    grade: versionClass.next_grade, teacher: row.teacher_name, slots: normalizedSlots });
  if (conflict) return elementaryError(conflict);

  const committed = await commitClassSchedule(env,[
    env.DB.prepare(`
      INSERT INTO timetable_version_classes
        (id, academy_id, version_id, source_class_id, name_snapshot, source_name, grade_snapshot, source_grade, next_grade,
         teacher_name_snapshot, subject_snapshot, schedule_days_snapshot, time_label_snapshot, status, excluded_reason, is_new, sort_order, memo)
      VALUES (?, ?, ?, NULL, ?, NULL, ?, NULL, ?, ?, ?, ?, ?, 'new', NULL, 1, ?, ?)
    `).bind(
      versionClass.id,
      versionClass.academy_id || 'apmath',
      versionId,
      versionClass.name_snapshot,
      versionClass.grade_snapshot,
      versionClass.next_grade,
      versionClass.teacher_name_snapshot,
      versionClass.subject_snapshot,
      versionClass.schedule_days_snapshot,
      versionClass.time_label_snapshot,
      versionClass.sort_order,
      versionClass.memo
    ),
    ...normalizedSlots.map(slot => env.DB.prepare(`
      INSERT INTO timetable_version_slots
        (id, version_id, class_id, version_class_id, source_class_id, day_of_week, start_time, end_time, room_name, memo)
      VALUES (?, ?, ?, ?, NULL, ?, ?, ?, ?, ?)
    `).bind(slot.id, slot.version_id, versionClass.id, versionClass.id, slot.day_of_week, slot.start_time, slot.end_time, slot.room_name, slot.memo || 'draft class placement'))
  ],versionClass.id,versionId);
  if (!committed) return draftSlotChanged();

  const savedVersionClass = await env.DB.prepare('SELECT * FROM timetable_version_classes WHERE id = ?').bind(versionClass.id).first();
  return jsonResponse({
    success: true,
    timetable_version: checked.version,
    timetable_version_class: savedVersionClass,
    class: versionClassCompatClassRow(savedVersionClass),
    timetable_version_slots: await listSlots(env, versionId, versionClass.id),
    timetable_version_student_assignments: serializeDraftStudentAssignments(await listStudentAssignments(env, versionId, versionClass.id), teacher)
  });
}

async function assignDraftStudent(env, versionId, teacher, body) {
  const checked = await assertEditableVersion(env, versionId);
  if (checked.error) return checked.error;

  await ensureVersionClassesSeeded(env, checked.version);
  const studentId = String(body.student_id || body.studentId || body.temp_student_id || body.tempStudentId || '').trim();
  const targetClassId = String(body.target_class_id || body.targetClassId || body.class_id || body.classId || body.version_class_id || body.versionClassId || '').trim();
  const sourceClassId = String(body.source_class_id || body.sourceClassId || '').trim();
  if (!studentId || !targetClassId) return jsonResponse({ success: false, error: 'student_id and target_class_id required' }, 400);

  const versionClass = await getVersionClassByAnyId(env, versionId, targetClassId);
  if (!versionClass || !isRenderableVersionClass(versionClass)) return jsonResponse({ success: false, error: 'draft class not found' }, 404);

  const existingAssignment = await env.DB.prepare(`
    SELECT id, memo, source_class_id, source_grade, next_grade, student_name_snapshot, student_snapshot, temp_student_id
    FROM timetable_version_student_assignments
    WHERE version_id = ? AND (student_id = ? OR temp_student_id = ?)
      AND (?='' OR version_class_id=? OR class_id=?)
    ORDER BY updated_at DESC, created_at DESC LIMIT 1
  `).bind(versionId,studentId,studentId,sourceClassId,sourceClassId,sourceClassId).first();

  const student = await env.DB.prepare('SELECT id, name, grade FROM students WHERE id = ?').bind(studentId).first();
  const snapshot = safeParseMemoJson(existingAssignment?.student_snapshot, 'assignDraftStudent student_snapshot');
  const studentName = String(student?.name || snapshot.name || existingAssignment?.student_name_snapshot || '').trim();
  if (!student && !studentName) return jsonResponse({ success: false, error: 'student not found' }, 404);

  const isTempStudent = !!(existingAssignment?.temp_student_id || (!student && studentName));
  const sourceGrade = normalizeGradeLabel(existingAssignment?.source_grade || versionClass.source_grade || student?.grade || snapshot.grade || '');
  const nextGrade = normalizeGradeLabel(existingAssignment?.next_grade || versionClass.next_grade || getNextSemesterGrade(sourceGrade));
  if (elementaryGrade(getAppliedClassGrade(versionClass)) &&
      (isTempStudent || getAppliedClassGrade(versionClass) !== getNextSemesterGrade(student?.grade))) {
    return elementaryError('초등반의 적용 학년과 학생 학년을 확인하세요.');
  }
  const memoInfo = safeParseMemoJson(existingAssignment?.memo, 'assignDraftStudent memo');
  const memo = buildDraftStudentAssignmentMemo(
    memoInfo.source_grade || sourceGrade,
    memoInfo.next_grade || nextGrade,
    body.memo || 'draft student reassigned',
    memoInfo.student_name_snapshot || studentName || ''
  );
  const id = makeId('tvsa');
  const compatClassId = getVersionClassCompatClassId(versionClass);
  await env.DB.batch([
    env.DB.prepare('DELETE FROM timetable_version_student_assignments WHERE version_id=? AND id=?').bind(versionId, existingAssignment?.id || ''),
    env.DB.prepare(`
      INSERT INTO timetable_version_student_assignments
        (id, version_id, class_id, version_class_id, student_id, student_name_snapshot, source_class_id, source_grade, next_grade, excluded_reason, temp_student_id, student_snapshot, memo, created_at, updated_at)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, NULL, ?, ?, ?, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP)
    `).bind(
      id,
      versionId,
      compatClassId,
      versionClass.id,
      studentId,
      studentName || null,
      existingAssignment?.source_class_id || sourceClassId || versionClass.source_class_id || null,
      sourceGrade || null,
      nextGrade || null,
      isTempStudent ? studentId : null,
      existingAssignment?.student_snapshot || null,
      memo
    )
  ]);

  return jsonResponse({
    success: true,
    version_id: versionId,
    student_id: studentId,
    source_class_id: sourceClassId || null,
    target_class_id: compatClassId,
    version_class_id: versionClass.id,
    ...(await buildDraftListsPayload(env, versionId, teacher))
  });
}

async function createDraftStudent(env, versionId, teacher, body) {
  const checked = await assertEditableVersion(env, versionId);
  if (checked.error) return checked.error;

  await ensureVersionClassesSeeded(env, checked.version);
  const classId = String(body.class_id || body.classId || body.version_class_id || body.versionClassId || '').trim();
  if (!classId) return jsonResponse({ success: false, error: 'class_id required' }, 400);
  const versionClass = await getVersionClassByAnyId(env, versionId, classId);
  if (!versionClass || !isRenderableVersionClass(versionClass)) return jsonResponse({ success: false, error: 'draft class not found' }, 404);

  if (elementaryGrade(getAppliedClassGrade(versionClass)) || elementaryGrade(body.grade)) {
    return elementaryError('초등 신입은 개편 적용 후 운영 반에서 등록하세요.');
  }
  const d = normalizeDraftStudentPayload(body);
  if (!d.name) return jsonResponse({ success: false, error: 'name required' }, 400);

  const tempStudentId = makeId('tmp_s');
  const newStudentId = makeId('tvns');
  const assignmentId = makeId('tvsa');
  const nextGrade = normalizeGradeLabel(d.grade || versionClass.next_grade || '중1');
  const studentSnapshot = JSON.stringify({
    name: d.name,
    school_name: d.school_name || null,
    grade: d.grade || null,
    target_score: d.target_score || null,
    memo: d.memo || null,
    guardian_relation: d.guardian_relation || null,
    student_phone: d.student_phone || null,
    parent_phone: d.parent_phone || null,
    student_pin: d.student_pin || null,
    high_subjects: d.high_subjects || '[]'
  });
  const assignmentMemo = buildDraftStudentAssignmentMemo(null, nextGrade, 'draft new student', d.name);
  const compatClassId = getVersionClassCompatClassId(versionClass);

  await env.DB.batch([
    env.DB.prepare(`
      INSERT INTO timetable_version_new_students
        (id, academy_id, version_id, version_class_id, temp_student_id, name_snapshot, school_name_snapshot, grade_snapshot, next_grade, phone_snapshot, memo, status)
      VALUES (?, 'apmath', ?, ?, ?, ?, ?, ?, ?, ?, ?, 'draft')
    `).bind(newStudentId, versionId, versionClass.id, tempStudentId, d.name, d.school_name || null, d.grade || null, nextGrade, d.student_phone || d.parent_phone || null, studentSnapshot),
    env.DB.prepare(`
      INSERT INTO timetable_version_student_assignments
        (id, version_id, class_id, version_class_id, student_id, student_name_snapshot, source_class_id, source_grade, next_grade, excluded_reason, temp_student_id, student_snapshot, memo, created_at, updated_at)
      VALUES (?, ?, ?, ?, ?, ?, NULL, NULL, ?, NULL, ?, ?, ?, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP)
    `).bind(assignmentId, versionId, compatClassId, versionClass.id, tempStudentId, d.name, nextGrade, tempStudentId, studentSnapshot, assignmentMemo)
  ]);

  const student = {
    id: tempStudentId,
    name: d.name,
    school_name: d.school_name,
    grade: d.grade || nextGrade,
    status: '입학예정',
    student_pin: d.student_pin || '',
    __timetable_version_new_student: 1
  };
  return jsonResponse({
    success: true,
    version_id: versionId,
    student,
    timetable_version_new_student: await env.DB.prepare('SELECT * FROM timetable_version_new_students WHERE id = ?').bind(newStudentId).first(),
    timetable_version_student_assignments: serializeDraftStudentAssignments(await listStudentAssignments(env, versionId, classId), teacher)
  });
}

function uniqueValues(rows, key) {
  return [...new Set((rows || []).map(row => String(row?.[key] || '').trim()).filter(Boolean))];
}


function makeAppliedClassId(versionId, versionClassId) {
  const ver = safeVersionClassIdPart(versionId);
  const vc = safeVersionClassIdPart(versionClassId);
  const full = `cls_${ver}_${vc}`;
  if (full.length <= APPLIED_CLASS_ID_MAX) return full;
  return `cls_${hashIdParts(`${ver}|${vc}`)}`;
}

function getVersionClassTextbookInfo(versionClass = {}) {
  const memo = safeParseMemoJson(versionClass.memo, 'version class memo');
  return {
    textbook: memo.textbook || '',
    day_group: memo.day_group || null
  };
}

function getAppliedClassName(versionClass = {}) {
  return String(versionClass.name_snapshot || versionClass.source_name || '').trim();
}

function getAppliedClassGrade(versionClass = {}) {
  return normalizeGradeLabel(versionClass.next_grade || versionClass.grade_snapshot || versionClass.source_grade || '');
}

async function loadVersionNewStudentRows(env, versionId) {
  const res = await env.DB.prepare('SELECT * FROM timetable_version_new_students WHERE version_id = ?').bind(versionId).all();
  const map = new Map();
  for (const row of (res.results || [])) {
    const tempId = String(row.temp_student_id || '').trim();
    if (tempId && !map.has(tempId)) map.set(tempId, row);
  }
  return map;
}

function normalizeAssignmentStudentKey(row = {}) {
  return String(row.student_id || row.temp_student_id || '').trim();
}

async function previewRollover(env, version, includeFees = false) {
  const rows = await env.DB.prepare(
    `
    SELECT s.id,s.name,s.grade,s.status,c.middle_entry_year,d.target_grade
    FROM students s LEFT JOIN student_entry_cohorts c ON c.student_id=s.id
    LEFT JOIN timetable_grade_decisions d ON d.student_id=s.id AND d.version_id=?
    WHERE COALESCE(NULLIF(s.status,''),'재원') IN ('재원','active','입학예정','휴원')
    AND NOT EXISTS (SELECT 1 FROM student_rollover_history h WHERE h.student_id=s.id AND h.school_year=?)
  `
  )
    .bind(version.id, version.school_year)
    .all();
  const students = rows.results.map((row) => {
    const grade = normalizeGradeLabel(row.grade);
    const target =
      row.target_grade || (row.middle_entry_year === version.school_year || /^예비/.test(row.grade) ? grade : getNextSemesterGrade(grade));
    return { ...row, next_grade: target, graduate: grade === '고3' && !/^예비/.test(row.grade) && !row.target_grade };
  });
  const issues = students
    .filter((row) => !/^(?:초[1-6]|[중고][123])$/.test(row.next_grade))
    .map((row) => row.name + ' 적용 학년 확인 필요');
  if (
    await env.DB.prepare('SELECT 1 FROM timetable_year_applications WHERE school_year=?')
      .bind(version.school_year)
      .first()
  )
    issues.push('이 학년도에는 이미 승급이 적용되었습니다.');
  const [classes, assignments, slots, billing, counter] = await Promise.all([
    listVersionClasses(env, version.id, { renderableOnly: true }),
    listStudentAssignments(env, version.id, null, { renderableOnly: true }),
    listSlots(env, version.id),
    includeFees ? Promise.all([
      env.DB.prepare(
        "SELECT * FROM student_enrollments WHERE branch='apmath' AND status='active' ORDER BY created_at DESC,rowid DESC"
      ).all(),
      env.DB.prepare('SELECT * FROM billing_templates WHERE is_active=1').all(),
      env.DB.prepare('SELECT * FROM billing_policy_rules WHERE is_active=1').all()
    ]) : null,
    env.DB.prepare('SELECT last_pin FROM student_pin_counters WHERE prefix=?')
      .bind(String(version.school_year % 10))
      .first()
  ]);
  const byId = new Map(classes.map((c) => [c.id, c]));
  const pendingClasses = classes.filter(
    (c) => !slots.some((s) => s.version_class_id === c.id) && !String(c.time_label_snapshot || '').trim()
  );
  const elementaryIds = new Set();
  for (const cls of classes) {
    const grade = getAppliedClassGrade(cls);
    const rows = slots.filter(s => s.version_class_id === cls.id);
    if (elementaryGrade(grade)) {
      elementaryIds.add(cls.id);
      const issue = elementarySlotIssue(rows);
      if (issue) issues.push(cls.name_snapshot + ' · ' + issue);
      if (!(await elementaryTeacher(env, cls.teacher_name_snapshot))) issues.push(cls.name_snapshot + ' · 초등 담당 계정 확인 필요');
    } else if (cls.source_grade === '초6' && grade === '중1' && !rows.length) {
      issues.push(cls.name_snapshot + ' · 중1 수업 시간을 배치하세요.');
    }
  }
  const scheduleNotes = pendingClasses.map((c) => c.name_snapshot + ' · 시간 입력 예정');
  const remaining =
    (version.school_year % 10) * 1000 + 999 - (counter?.last_pin ?? (version.school_year % 10) * 1000);
  const manualPins = new Set();
  let autoFirstYear = 0;
  for (const row of assignments.filter((a) => a.temp_student_id)) {
    if (elementaryIds.has(row.version_class_id) || elementaryGrade(row.next_grade)) {
      issues.push('초등 임시 신입은 개편 적용 후 등록하세요.');
    }
    const snapshot = safeParseMemoJson(row.student_snapshot);
    const pin = String(snapshot.student_pin || '').trim();
    if (!pin) {
      if (normalizeGradeLabel(row.next_grade) === '중1') autoFirstYear++;
      continue;
    }
    if (
      !/^\d{4}$/.test(pin) ||
      manualPins.has(pin) ||
      (await env.DB.prepare('SELECT 1 FROM students WHERE student_pin=?').bind(pin).first())
    )
      issues.push(row.student_name_snapshot + ' · PIN 중복 또는 형식 확인');
    manualPins.add(pin);
  }
  if (autoFirstYear > remaining) issues.push('신규 중1 PIN 잔여 수량 부족');
  const before = new Map();
  const after = new Map();
  if (billing) {
    const [enrollments, templates, rules] = billing;
    const amount = (enr) =>
      (resolveTuitionForEnrollment(enr, templates.results, rules.results)?.amount || 0) +
      resolveExtraItemsForEnrollment(enr, templates.results).reduce((sum, item) => sum + item.amount, 0);
    const totals = (map, sid, n) => map.set(sid, (map.get(sid) || 0) + n);
    const sourceIds = new Set(
      (await listVersionClasses(env, version.id)).map((c) => c.source_class_id).filter(Boolean)
    );
    for (const e of enrollments.results) {
      if (sourceIds.has(e.class_id)) totals(before, e.student_id, amount(e));
    }
    for (const a of assignments) {
      const id = normalizeAssignmentStudentKey(a);
      const vc = byId.get(a.version_class_id);
      if (!vc) continue;
      const previous = enrollments.results.find((e) => e.student_id === id && e.class_id === a.source_class_id);
      totals(after, id, amount({
        branch: 'apmath', class_id: vc.source_class_id || vc.id, tuition_amount: previous?.tuition_amount
      }));
    }
  }
  const assignedByStudent = new Map();
  for (const a of assignments) {
    const id = normalizeAssignmentStudentKey(a);
    const vc = byId.get(a.version_class_id);
    if (!vc) continue;
    if (!assignedByStudent.has(id)) assignedByStudent.set(id, []);
    assignedByStudent.get(id).push(vc);
  }
  for (const row of students) {
    const targets = assignedByStudent.get(row.id) || [];
    if (targets.some(cls => (elementaryGrade(row.next_grade) || elementaryIds.has(cls.id))
        && getAppliedClassGrade(cls) !== row.next_grade)) issues.push(row.name + ' · 초등 배정 학년 불일치');
    row.classes = targets.map((c) => c.name_snapshot);
    if (billing) {
      row.fee_before = before.get(row.id) || 0;
      row.fee_after = row.graduate ? 0 : after.get(row.id) || 0;
    }
    if (
      row.middle_entry_year === version.school_year &&
      targets.length &&
      !targets.some((c) => getAppliedClassGrade(c) === '중1')
    )
      scheduleNotes.push(row.name + ' · 선등록 예비중1 반 배정 확인');
    if (row.grade === '고3' && row.target_grade && !targets.length)
      scheduleNotes.push(row.name + ' · 계속 수강할 반 배정 필요');
  }
  const conflict = await scanPreview(env, version.id, { readOnly: true });
  if (conflict.conflicts.some(c => elementaryIds.has(c.class_a_id) || elementaryIds.has(c.class_b_id))) {
    issues.push('초등부의 담당·강의실·학생 시간 충돌을 해소하세요.');
  }
  if (conflict.adjacent) scheduleNotes.push('초등부 수업 사이 이동 시간 없음 ' + conflict.adjacent + '건');
  if (conflict.counts.total) scheduleNotes.push('시간 충돌 ' + conflict.counts.total + '건');
  const summary =
    '배정 ' +
    assignments.length +
    '건 · 임시 신입 ' +
    assignments.filter((a) => a.temp_student_id).length +
    '명 · 졸업 ' +
    students.filter((s) => s.graduate).length +
    '명 · 중1 PIN 잔여 ' +
    remaining +
    '개';
  return {
    students,
    fees_included: includeFees,
    issues,
    summary,
    remaining,
    scheduleNotes,
    classes: classes.map((c) => ({ id: c.id, name: c.name_snapshot, teacher: c.teacher_name_snapshot })),
    conflicts: conflict.conflicts
  };
}

async function activateVersionClassBased(env, versionId, teacher, version, reservation) {
  const startedLogId = makeId('tval');
  await env.DB.prepare(`
    INSERT INTO timetable_version_apply_logs
      (id, academy_id, version_id, status, started_at, summary_json, created_at)
    VALUES (?, 'apmath', ?, 'started', CURRENT_TIMESTAMP, ?, CURRENT_TIMESTAMP)
  `).bind(startedLogId, versionId, JSON.stringify({ step: 'activateVersionClassBased' })).run();

  try {
    await ensureVersionClassesSeeded(env, version);
    await ensureVersionSlotsMapped(env, version);
    await ensureVersionAssignmentsMapped(env, version);

    const versionClasses = await listVersionClasses(env, versionId, { renderableOnly: true });
    if (!versionClasses.length) return jsonResponse({ success: false, error: 'version has no classes' }, 400);

    const slots = await listSlots(env, versionId, null, { renderableOnly: true });
    const rawAssignments = await listStudentAssignments(env, versionId, null, { renderableOnly: true });
    const rollover = await previewRollover(env, version);
    if (rollover.issues.length) return jsonResponse({success:false,error:rollover.issues.join(' / ')},409);
    const newStudentMap = await loadVersionNewStudentRows(env, versionId);
    const activeVersion = await env.DB.prepare("SELECT * FROM timetable_versions WHERE status = 'active' ORDER BY created_at DESC LIMIT 1").first();
    const oldClassRows = await env.DB.prepare('SELECT class_id, student_id FROM class_students').all();
    const allocatedPins = new Set();
    const preferredPins = new Set(rawAssignments.filter(a=>a.temp_student_id)
      .map(a=>String(safeParseMemoJson(a.student_snapshot).student_pin || '').trim()).filter(Boolean));
    async function allocateStudentPin(grade, preferredPin) {
      const preferred = String(preferredPin || '').trim();
      if (preferred) {
        if (!/^\d{4}$/.test(preferred) || allocatedPins.has(preferred) ||
            await env.DB.prepare('SELECT 1 FROM students WHERE student_pin = ?').bind(preferred).first()) {
          throw new Error('신규 학생 PIN 형식 또는 중복을 확인하세요.');
        }
        allocatedPins.add(preferred);
        return preferred;
      }
      let pin;
      do {
        pin = await generateUniqueStudentPin(grade, env, { schoolYear: version.school_year, reservedPins: new Set([...allocatedPins,...preferredPins]), maxAttempts: allocatedPins.size + preferredPins.size + 5 });
      } while (allocatedPins.has(pin) || preferredPins.has(pin));
      allocatedPins.add(pin);
      return pin;
    }

    const versionClassById = new Map(versionClasses.map(row => [String(row.id), row]));
    const appliedClassByVersionClassId = new Map();
    const statements = [env.DB.prepare('INSERT INTO timetable_year_applications(school_year,version_id) VALUES(?,?)').bind(version.school_year,versionId)];
    const teacherClassRows = [];

    const staffByAlias = new Map();
    for (const vc of versionClasses) {
      const versionClassId = String(vc.id || '').trim();
      if (!versionClassId) continue;
      const appliedClassId = makeAppliedClassId(versionId, versionClassId);
      appliedClassByVersionClassId.set(versionClassId, appliedClassId);
      const textbookInfo = getVersionClassTextbookInfo(vc);
      const classSlots = slots.filter(slot => slot.version_class_id === vc.id);
      const days = [...new Set(classSlots.map(slot => WEEKDAYS.indexOf(normalizeSlotDay(slot.day_of_week))).filter(day => day >= 0))].sort();
      const timeLabel = vc.time_label_snapshot || classSlots.map(slot => slot.day_of_week+' '+slot.start_time+'–'+slot.end_time).join(', ');
      statements.push(env.DB.prepare(`
        INSERT INTO classes
          (id, name, grade, subject, teacher_name, schedule_days, textbook, is_active, day_group, time_label, parent_class_id, promotion_version_id)
        VALUES (?, ?, ?, ?, ?, ?, ?, 1, ?, ?, ?, ?)
      `).bind(
        appliedClassId,
        getAppliedClassName(vc),
        getAppliedClassGrade(vc) || null,
        vc.subject_snapshot || null,
        vc.teacher_name_snapshot || null,
        days.join(',') || vc.schedule_days_snapshot || null,
        textbookInfo.textbook || '',
        timeLabel ? textbookInfo.day_group || null : null,
        timeLabel || null,
        vc.source_class_id || null,
        versionId
      ));
      const alias = normalizeTeacherAlias(vc.teacher_name_snapshot);
      if (!staffByAlias.has(alias)) staffByAlias.set(alias, await findTeacherByAlias(env, vc.teacher_name_snapshot));
      const matchedTeacher = staffByAlias.get(alias);
      if (matchedTeacher?.id) teacherClassRows.push({ teacher_id: matchedTeacher.id, class_id: appliedClassId });
    }

    // 개편안에서 삭제한(removed) 반의 원래 운영 반도 함께 닫는다. 안 그러면 삭제한 반이 운영에 그대로 남는다.
    const removedClasses = await listRemovedClasses(env, versionId);
    const removedSourceClassIds = removedClasses.map(row => String(row.source_class_id || '').trim()).filter(Boolean);
    // 졸업 대상(고3 → excluded) 반은 개편안에 반이 없으므로, 적용하면 원래 운영 반도 함께 닫는다(사용자 결정 2026-11-19).
    // 안 닫으면 새학기 시간표에 지난 학년 중3 반이 학생과 함께 그대로 남는다. 학생 자체(재원 상태)는 건드리지 않는다.
    const graduatedClasses = (await listVersionClasses(env, versionId)).filter(row =>
      String(row.status || '').trim().toLowerCase() === 'excluded' && String(row.excluded_reason || '') === 'high_school_graduation');
    const graduatedSourceClassIds = graduatedClasses.map(row => String(row.source_class_id || '').trim()).filter(Boolean);
    const unassignedCountRow = await env.DB.prepare(`
      SELECT COUNT(*) AS count FROM timetable_version_student_assignments
      WHERE version_id = ? AND COALESCE(excluded_reason, '') = ?
    `).bind(versionId, UNASSIGNED_REASON).first();
    const unassignedStudentCount = Number(unassignedCountRow?.count || 0);

    const sourceClassIds = Array.from(new Set(versionClasses.map(row => String(row.source_class_id || '').trim()).concat(removedSourceClassIds, graduatedSourceClassIds).filter(Boolean)));
    for (let offset=0; offset<sourceClassIds.length; offset+=80) {
      const batchIds=sourceClassIds.slice(offset,offset+80);
      const sourceClassMarkers = batchIds.map(() => '?').join(',');
      statements.push(env.DB.prepare(`
        INSERT INTO rollover_class_rosters(version_id,effective_date,class_id,class_name,teacher_id,student_id,grade)
        SELECT ?,DATE('now','+9 hours'),c.id,c.name,
          (SELECT tc.teacher_id FROM teacher_classes tc WHERE tc.class_id=c.id ORDER BY tc.teacher_id LIMIT 1),cs.student_id,s.grade
        FROM classes c JOIN class_students cs ON cs.class_id=c.id JOIN students s ON s.id=cs.student_id
        WHERE c.id IN (${sourceClassMarkers})
      `).bind(versionId,...batchIds));
      statements.push(env.DB.prepare(`
        INSERT INTO rollover_class_roster_teachers(version_id,class_id,teacher_id)
        SELECT DISTINCT ?, class_id, teacher_id
        FROM teacher_classes WHERE class_id IN (${sourceClassMarkers})
      `).bind(versionId,...batchIds));
      statements.push(env.DB.prepare(`UPDATE classes SET is_active = 0 WHERE id IN (${sourceClassMarkers})`).bind(...batchIds));
      statements.push(env.DB.prepare(`DELETE FROM class_students WHERE class_id IN (${sourceClassMarkers})`).bind(...batchIds));
    }

    const teacherMappingClassIds = Array.from(new Set([...sourceClassIds, ...appliedClassByVersionClassId.values()].map(id => String(id || '').trim()).filter(Boolean)));
    for (let offset=0;offset<teacherMappingClassIds.length;offset+=80) {
      const batchIds=teacherMappingClassIds.slice(offset,offset+80);
      const teacherMappingMarkers = batchIds.map(() => '?').join(',');
      statements.push(env.DB.prepare(`DELETE FROM teacher_classes WHERE class_id IN (${teacherMappingMarkers})`).bind(...batchIds));
    }

    for (const row of teacherClassRows) {
      statements.push(env.DB.prepare('INSERT OR IGNORE INTO teacher_classes (teacher_id, class_id) VALUES (?, ?)').bind(row.teacher_id, row.class_id));
    }

    for (const slot of slots) {
      const versionClassId = String(slot.version_class_id || '').trim();
      const appliedClassId = appliedClassByVersionClassId.get(versionClassId);
      if (!appliedClassId) continue;
      statements.push(env.DB.prepare(`
        INSERT INTO class_time_slots
          (id, class_id, day_of_week, start_time, end_time, room_name, memo, created_at, updated_at)
        VALUES (?, ?, ?, ?, ?, ?, ?, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP)
      `).bind(makeId('cts'), appliedClassId, slot.day_of_week, slot.start_time, slot.end_time, slot.room_name || null, slot.memo || '새학기 시간표 적용'));
    }

    const graduating = new Set(rollover.students.filter(s=>s.graduate).map(s=>s.id));
    const finalAssignments = new Map();
    for (const row of rawAssignments) {
      const key = normalizeAssignmentStudentKey(row);
      const versionClassId = String(row.version_class_id || '').trim();
      if (graduating.has(key)) continue;
      if (!key || !versionClassId || !appliedClassByVersionClassId.has(versionClassId)) continue;
      finalAssignments.set(JSON.stringify([key,versionClassId]), row);
    }

    const tempToRealStudentId = new Map();
    for (const row of finalAssignments.values()) {
      const tempId = String(row.temp_student_id || '').trim();
      if (!tempId || tempToRealStudentId.has(tempId)) continue;
      const newRow = newStudentMap.get(tempId) || {};
      const snapshot = safeParseMemoJson(row.student_snapshot || newRow.memo, 'activate new student snapshot');
      const grade = normalizeGradeLabel(newRow.next_grade || snapshot.grade || row.next_grade || '중1');
      const realStudentId = makeId('stu');
      tempToRealStudentId.set(tempId, realStudentId);
      const pin = await allocateStudentPin(grade, snapshot.student_pin);
      statements.push(env.DB.prepare(`
        INSERT INTO students
          (id, name, school_name, grade, target_score, status, memo, guardian_relation, student_phone, parent_phone, student_pin, created_at, updated_at)
        VALUES (?, ?, ?, ?, ?, '재원', ?, ?, ?, ?, ?, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP)
      `).bind(
        realStudentId,
        newRow.name_snapshot || snapshot.name || row.student_name_snapshot || '이름 없음',
        newRow.school_name_snapshot || snapshot.school_name || null,
        grade || null,
        normalizeTargetScore(snapshot.target_score ?? null),
        snapshot.memo || '새학기 시간표 적용으로 등록',
        snapshot.guardian_relation || null,
        snapshot.student_phone || null,
        snapshot.parent_phone || newRow.phone_snapshot || null,
        pin
      ));
      if (grade==='중1') statements.push(env.DB.prepare('INSERT INTO student_entry_cohorts VALUES(?,?)').bind(realStudentId,version.school_year));
      statements.push(env.DB.prepare("UPDATE timetable_version_new_students SET status = 'applied', updated_at = CURRENT_TIMESTAMP WHERE temp_student_id = ? AND version_id = ?").bind(tempId, versionId));
    }

    const existingStudentIds = [];
    const appliedAssignments = [];
    for (const row of finalAssignments.values()) {
      const tempId = String(row.temp_student_id || '').trim();
      const realStudentId = tempId ? tempToRealStudentId.get(tempId) : String(row.student_id || '').trim();
      const appliedClassId = appliedClassByVersionClassId.get(String(row.version_class_id || '').trim());
      if (!realStudentId || !appliedClassId) continue;
      appliedAssignments.push({ student_id: realStudentId, class_id: appliedClassId, source_student_id: String(row.student_id || '').trim(), source_class_id: row.source_class_id || null });
      if (!tempId) existingStudentIds.push(realStudentId);
    }

    for (const cid of sourceClassIds) {
      statements.push(env.DB.prepare(`
        UPDATE student_enrollments SET status='ended', end_date=COALESCE(end_date,DATE('now','+9 hours')), updated_at=CURRENT_TIMESTAMP
        WHERE branch='apmath' AND class_id=? AND status='active'
      `).bind(cid));
    }
    for (let offset=0;offset<existingStudentIds.length;offset+=80) {
      const batchIds=existingStudentIds.slice(offset,offset+80);
      const markers = batchIds.map(() => '?').join(',');
      statements.push(env.DB.prepare(`UPDATE students SET status = '재원', updated_at = CURRENT_TIMESTAMP WHERE id IN (${markers}) AND status = '입학예정'`).bind(...batchIds));
    }

    for (const row of appliedAssignments) {
      const enrollmentId=makeId('enr');
      statements.push(env.DB.prepare('INSERT OR IGNORE INTO class_students (class_id, student_id) VALUES (?, ?)').bind(row.class_id, row.student_id));
      statements.push(env.DB.prepare(`
        INSERT INTO student_enrollments
          (id, student_id, branch, class_id, status, start_date, end_date, tuition_amount, memo)
        VALUES (?, ?, 'apmath', ?, 'active', DATE('now', '+9 hours'), NULL,
          (SELECT tuition_amount FROM student_enrollments WHERE branch='apmath' AND class_id=? AND student_id=? ORDER BY created_at DESC, rowid DESC LIMIT 1), ?)
      `).bind(enrollmentId, row.student_id, row.class_id, row.source_class_id, row.student_id, '새학기 시간표 적용'));
      statements.push(env.DB.prepare(`
        INSERT INTO rollover_enrollment_origins(enrollment_id,original_enrollment_id,billing_anchor_date)
        SELECT ?,COALESCE(origin.original_enrollment_id,se.id),COALESCE(origin.billing_anchor_date,se.start_date)
        FROM student_enrollments se LEFT JOIN rollover_enrollment_origins origin ON origin.enrollment_id=se.id
        WHERE se.branch='apmath' AND se.student_id=? AND se.class_id=? AND se.end_date=DATE('now','+9 hours')
        ORDER BY se.created_at DESC,se.rowid DESC LIMIT 1
      `).bind(enrollmentId,row.student_id,row.source_class_id));
    }

    for (const [vcId, newClass] of appliedClassByVersionClassId) {
      const oldClass = versionClassById.get(vcId)?.source_class_id;
      if (oldClass) statements.push(env.DB.prepare(`
        INSERT INTO billing_templates (id,branch,class_id,name,default_amount,item_type,is_active,memo)
        SELECT 'bt_'||?||'_'||id,branch,?,name,default_amount,item_type,is_active,memo
        FROM billing_templates WHERE class_id=? AND branch='apmath' AND is_active=1
      `).bind(newClass,newClass,oldClass));
      if (!oldClass) continue;
      statements.push(env.DB.prepare(`
        INSERT INTO class_textbooks(id,class_id,title,status,start_date,end_date,sort_order,progress_curriculum_key,progress_level_key,progress_course_key)
        SELECT 'txt_'||?||'_'||id,?,title,status,start_date,end_date,sort_order,progress_curriculum_key,progress_level_key,progress_course_key
        FROM class_textbooks WHERE class_id=? AND status='active'
      `).bind(newClass,newClass,oldClass));
      statements.push(env.DB.prepare(`
        UPDATE homework_photo_assignments SET class_id=? WHERE class_id=? AND status='active'
          AND (due_date>=DATE('now','+9 hours') OR EXISTS (SELECT 1 FROM homework_photo_submissions s WHERE s.assignment_id=homework_photo_assignments.id AND s.is_submitted=0))
      `).bind(newClass,oldClass));
      statements.push(env.DB.prepare(`
        UPDATE class_exam_assignments SET class_id=? WHERE class_id=? AND exam_date>=DATE('now','+9 hours')
      `).bind(newClass,oldClass));
      const progressId=makeId('snap');
      statements.push(env.DB.prepare(`
        INSERT INTO class_progress_snapshots(id,class_id,effective_date,updated_by_teacher_id,updated_by_teacher_name)
        SELECT ?,?,DATE('now','+9 hours'),updated_by_teacher_id,updated_by_teacher_name FROM class_progress_snapshots
        WHERE class_id=? AND effective_date<=DATE('now','+9 hours') ORDER BY effective_date DESC LIMIT 1
      `).bind(progressId,newClass,oldClass));
      statements.push(env.DB.prepare(`
        INSERT INTO class_progress_items(id,snapshot_id,class_id,curriculum_key,level_key,course_key,canonical_path_key,l1_snapshot,l2_snapshot,sort_order)
        SELECT 'pi_'||?||'_'||id,?,?,curriculum_key,level_key,course_key,canonical_path_key,l1_snapshot,l2_snapshot,sort_order
        FROM class_progress_items WHERE snapshot_id=(SELECT id FROM class_progress_snapshots WHERE class_id=?
          AND effective_date<=DATE('now','+9 hours') ORDER BY effective_date DESC LIMIT 1)
      `).bind(progressId,progressId,newClass,oldClass));
    }
    for (const row of rollover.students) {
      if (row.graduate) {
        statements.push(env.DB.prepare("UPDATE student_enrollments SET status='ended',end_date=COALESCE(end_date,DATE('now','+9 hours')) WHERE branch='apmath' AND student_id=? AND status='active'").bind(row.id));
        statements.push(env.DB.prepare('DELETE FROM class_students WHERE student_id=?').bind(row.id));
        statements.push(env.DB.prepare(`INSERT INTO student_status_history(id,student_id,old_status,new_status,reason,changed_by)
          VALUES(?,?,?,'퇴원','고3 졸업',?)`).bind(makeId('ssh'),row.id,row.status,teacher?.id || 'system'));
        statements.push(env.DB.prepare("UPDATE students SET status='퇴원', updated_at=CURRENT_TIMESTAMP WHERE id=?").bind(row.id));
      } else {
        if (normalizeGradeLabel(row.grade) === '초6' && row.next_grade === '중1') {
          statements.push(env.DB.prepare('INSERT OR REPLACE INTO student_entry_cohorts(student_id, middle_entry_year) VALUES(?,?)').bind(row.id,version.school_year));
        }
        statements.push(env.DB.prepare('UPDATE students SET grade=?, student_identity_key=NULL, updated_at=CURRENT_TIMESTAMP WHERE id=?').bind(row.next_grade,row.id));
      }
      statements.push(env.DB.prepare('INSERT INTO student_rollover_history(student_id,school_year,old_grade,new_grade,graduated) VALUES(?,?,?,?,?)')
        .bind(row.id,version.school_year,row.grade,row.next_grade,Number(row.graduate)));
    }

    const oldByStudent = new Map();
    for (const row of (oldClassRows.results || [])) {
      if (!oldByStudent.has(String(row.student_id))) oldByStudent.set(String(row.student_id), String(row.class_id));
    }
    for (const row of appliedAssignments) {
      const oldClassId = row.source_class_id || oldByStudent.get(String(row.source_student_id || row.student_id)) || null;
      if (oldClassId && oldClassId !== String(row.class_id)) {
        statements.push(env.DB.prepare(`
          INSERT INTO class_transfer_history
            (id, student_id, from_class_id, to_class_id, reason, changed_by)
          VALUES (?, ?, ?, ?, ?, ?)
        `).bind(makeId('ctr'), row.student_id, oldClassId, row.class_id, '새학기 시간표 적용', teacher?.id || teacher?.login_id || teacher?.name || null));
      }
    }

    if (activeVersion?.id && activeVersion.id !== versionId) {
      statements.push(env.DB.prepare(`UPDATE timetable_versions SET status = 'archived', effective_to = COALESCE(effective_to, DATE('now', '+9 hours')), updated_at = CURRENT_TIMESTAMP WHERE id = ?`).bind(activeVersion.id));
    }
    statements.push(env.DB.prepare(`
      UPDATE timetable_versions
      SET status = 'active', activated_at = CURRENT_TIMESTAMP, updated_at = CURRENT_TIMESTAMP, memo = COALESCE(memo, '')
      WHERE id = ?
    `).bind(versionId));
    statements.push(env.DB.prepare(`
      INSERT INTO timetable_version_apply_logs
        (id, academy_id, version_id, status, started_at, finished_at, summary_json, created_at)
      VALUES (?, 'apmath', ?, 'success', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP, ?, CURRENT_TIMESTAMP)
    `).bind(makeId('tval'), versionId, JSON.stringify({ class_count: appliedClassByVersionClassId.size, assignment_count: appliedAssignments.length, slot_count: slots.length, removed_class_count: removedClasses.length, graduated_class_count: graduatedClasses.length, unassigned_student_count: unassignedStudentCount })));

    if (!statements.length) return jsonResponse({ success: false, error: 'no statements to apply' }, 400);
    if (!(await commitTimetableActivation(env, versionId, statements, reservation))) return changedSchedule();

    return jsonResponse({
      success: true,
      timetable_version: await getVersion(env, versionId),
      activated_class_count: appliedClassByVersionClassId.size,
      activated_student_assignment_count: appliedAssignments.length,
      copied_slot_count: slots.length,
      removed_class_count: removedClasses.length,
      graduated_class_count: graduatedClasses.length,
      unassigned_student_count: unassignedStudentCount
    });
  } catch (error) {
    console.error('[activateVersionClassBased] failed:', error);
    await env.DB.prepare(`
      INSERT INTO timetable_version_apply_logs
        (id, academy_id, version_id, status, started_at, finished_at, error_message, created_at)
      VALUES (?, 'apmath', ?, 'failed', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP, ?, CURRENT_TIMESTAMP)
    `).bind(makeId('tval'), versionId, String(error?.message || error).slice(0, 1000)).run();
    return jsonResponse({ success: false, error: 'timetable version activation failed' }, 500);
  }
}

async function buildTeacherClassMappingStmts(env, classIds) {
  if (!classIds.length) return [];
  const markers = classIds.map(() => '?').join(',');
  const classes = await env.DB.prepare(`SELECT id, teacher_name FROM classes WHERE id IN (${markers})`).bind(...classIds).all();
  const stmts = [
    env.DB.prepare(`DELETE FROM teacher_classes WHERE class_id IN (${markers})`).bind(...classIds)
  ];
  for (const cls of (classes.results || [])) {
    const matched = await findTeacherByAlias(env, cls.teacher_name);
    if (!matched) continue;
    stmts.push(env.DB.prepare('INSERT OR IGNORE INTO teacher_classes (teacher_id, class_id) VALUES (?, ?)').bind(matched.id, cls.id));
  }
  return stmts;
}

async function activateVersion(env, versionId, teacher, reservation) {
  const version = await getVersion(env, versionId);
  if (reservation && (version?.status !== 'scheduled' || version.effective_from !== reservation.effectiveFrom)) return changedSchedule();
  const checked = assertEditableVersionRow(version);
  if (checked.error) return checked.error;
  const versionClassCount = await env.DB.prepare('SELECT COUNT(*) AS count FROM timetable_version_classes WHERE version_id = ?').bind(versionId).first();
  if (Number(versionClassCount?.count || 0) > 0) {
    // 안전장치: 초안이 현재 운영 명단과 다르면 적용하지 않는다.
    // (신입이 어느 반에도 못 들어가거나 퇴원생이 되살아나는 일을 막는다. 미배정 학생은 막지 않는다.)
    const diff = await loadRosterDiff(env, version);
    if (!diff.in_sync) {
      return jsonResponse({
        success: false,
        error: 'roster_mismatch',
        message: '개편안의 명단이 현재 운영 명단과 다릅니다. 먼저 현재 명단과 맞춰 주세요.',
        roster_diff: diff
      }, 409);
    }
    return activateVersionClassBased(env, versionId, teacher, version, reservation);
  }
  if (version.school_year>=2027) return jsonResponse({success:false,error:'반이 없는 개편안입니다. 새학기 반을 확인하세요.'},409);
  const [slotRows, assignmentRows, activeVersion, oldClassRows] = await Promise.all([
    listSlots(env, versionId),
    listStudentAssignments(env, versionId),
    env.DB.prepare("SELECT * FROM timetable_versions WHERE status = 'active' ORDER BY created_at DESC LIMIT 1").first(),
    env.DB.prepare('SELECT class_id, student_id FROM class_students').all()
  ]);

  const assignmentClassIds = new Set(uniqueValues(assignmentRows, 'class_id'));
  const slotClassIds = uniqueValues(slotRows, 'class_id');
  const slotClassMarkers = slotClassIds.map(() => '?').join(',');
  let classById = new Map();
  if (slotClassIds.length) {
    const classRows = await env.DB.prepare(`SELECT id, name, grade, is_active FROM classes WHERE id IN (${slotClassMarkers})`).bind(...slotClassIds).all();
    classById = new Map((classRows.results || []).map(row => [String(row.id), row]));
  }
  const activeSlotRows = slotRows.filter(slot => {
    const classId = String(slot.class_id || '');
    if (assignmentClassIds.has(classId)) return true;
    const cls = classById.get(classId) || {};
    if (Number(cls.is_active) === 0) return true;
    return !isGraduatingSeniorGrade(normalizeGradeLabel(cls.grade || cls.name || ''));
  });
  const classIds = [...new Set([...uniqueValues(activeSlotRows, 'class_id'), ...uniqueValues(assignmentRows, 'class_id')])];
  const studentIds = uniqueValues(assignmentRows, 'student_id');
  if (!classIds.length) return jsonResponse({ success: false, error: 'version has no classes' }, 400);

  // class_time_slots 전체 삭제 후 재삽입하는 구조이므로, 중간 실패 시 시간표가
  // 유실되지 않도록 모든 쓰기를 단일 batch(원자적 트랜잭션)로 모아 한 번에 실행한다.
  const teacherClassStmts = await buildTeacherClassMappingStmts(env, classIds);
  const classMarkers = classIds.map(() => '?').join(',');
  const stmts = [];

  stmts.push(env.DB.prepare('DELETE FROM class_time_slots'));
  for (const slot of activeSlotRows) {
    stmts.push(env.DB.prepare(`
      INSERT INTO class_time_slots
        (id, class_id, day_of_week, start_time, end_time, room_name, memo, created_at, updated_at)
      VALUES (?, ?, ?, ?, ?, ?, ?, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP)
    `).bind(makeId('cts'), slot.class_id, slot.day_of_week, slot.start_time, slot.end_time, slot.room_name || null, slot.memo || 'activated from timetable version'));
  }

  stmts.push(env.DB.prepare(`UPDATE classes SET is_active = 1, updated_at = CURRENT_TIMESTAMP WHERE id IN (${classMarkers})`).bind(...classIds));
  stmts.push(...teacherClassStmts);

  if (assignmentRows.length) {
    stmts.push(env.DB.prepare(`DELETE FROM class_students WHERE class_id IN (${classMarkers})`).bind(...classIds));
    for (const row of assignmentRows) {
      stmts.push(env.DB.prepare('INSERT OR IGNORE INTO class_students (class_id, student_id) VALUES (?, ?)').bind(row.class_id, row.student_id));
    }
  }

  if (studentIds.length) {
    const studentMarkers = studentIds.map(() => '?').join(',');
    stmts.push(env.DB.prepare(`UPDATE students SET status = '재원', updated_at = CURRENT_TIMESTAMP WHERE id IN (${studentMarkers}) AND status = '입학예정'`).bind(...studentIds));
    stmts.push(env.DB.prepare(`
      UPDATE student_enrollments
      SET status = 'ended', end_date = COALESCE(end_date, DATE('now', '+9 hours')), updated_at = CURRENT_TIMESTAMP
      WHERE status = 'active' AND branch = 'apmath' AND student_id IN (${studentMarkers})
    `).bind(...studentIds));

    for (const row of assignmentRows) {
      stmts.push(env.DB.prepare(`
        INSERT INTO student_enrollments
          (id, student_id, branch, class_id, status, start_date, end_date, tuition_amount, memo)
        VALUES (?, ?, 'apmath', ?, 'active', DATE('now', '+9 hours'), NULL, NULL, ?)
      `).bind(makeId('enr'), row.student_id, row.class_id, '새학기 시간표 적용'));
    }
  }

  const oldByStudent = new Map();
  for (const row of (oldClassRows.results || [])) {
    if (!oldByStudent.has(String(row.student_id))) oldByStudent.set(String(row.student_id), String(row.class_id));
  }
  for (const row of assignmentRows) {
    const oldClassId = oldByStudent.get(String(row.student_id)) || null;
    if (oldClassId && oldClassId !== String(row.class_id)) {
      stmts.push(env.DB.prepare(`
        INSERT INTO class_transfer_history
          (id, student_id, from_class_id, to_class_id, reason, changed_by)
        VALUES (?, ?, ?, ?, ?, ?)
      `).bind(makeId('ctr'), row.student_id, oldClassId, row.class_id, '새학기 시간표 적용', teacher?.id || teacher?.login_id || teacher?.name || null));
    }
  }

  if (activeVersion?.id && activeVersion.id !== versionId) {
    stmts.push(env.DB.prepare(`UPDATE timetable_versions SET status = 'archived', effective_to = COALESCE(effective_to, DATE('now', '+9 hours')), updated_at = CURRENT_TIMESTAMP WHERE id = ?`).bind(activeVersion.id));
  }
  stmts.push(env.DB.prepare(`
    UPDATE timetable_versions
    SET status = 'active', activated_at = CURRENT_TIMESTAMP, updated_at = CURRENT_TIMESTAMP, memo = COALESCE(memo, '')
    WHERE id = ?
  `).bind(versionId));

  if (!(await commitTimetableActivation(env, versionId, stmts, reservation))) return changedSchedule();

  return jsonResponse({
    success: true,
    timetable_version: await getVersion(env, versionId),
    activated_class_count: classIds.length,
    activated_student_assignment_count: assignmentRows.length,
    copied_slot_count: activeSlotRows.length
  });
}

async function copyClassTimeSlotsToVersion(env, versionId) {
  const countRow = await env.DB.prepare('SELECT COUNT(*) AS count FROM class_time_slots').first();
  await env.DB.prepare(`
    INSERT INTO timetable_version_slots
      (id, version_id, class_id, day_of_week, start_time, end_time, room_name, memo)
    SELECT
      'tvs_' || unixepoch('now') || '_' || lower(hex(randomblob(4))),
      ?,
      class_id,
      day_of_week,
      start_time,
      end_time,
      room_name,
      memo
    FROM class_time_slots
  `).bind(versionId).run();
  return Number(countRow?.count || 0);
}

async function ensureActiveVersion(env, teacher, body = {}) {
  const existing = await env.DB.prepare("SELECT * FROM timetable_versions WHERE status = 'active' ORDER BY created_at DESC LIMIT 1").first();
  if (existing) return { created: false, timetable_version: existing, copied_slots: 0 };

  const schoolYear = normalizeSchoolYear(body.school_year);
  const version = {
    id: makeId('ttv'),
    school_year: schoolYear,
    title: String(body.title || `${schoolYear} 운영 시간표`).trim(),
    status: 'active',
    source_version_id: null,
    effective_from: body.effective_from || `${schoolYear}-01-01`,
    effective_to: body.effective_to || null,
    created_by: teacher?.id || null,
    memo: body.memo || null
  };

  await env.DB.prepare(`
    INSERT INTO timetable_versions
      (id, school_year, title, status, source_version_id, effective_from, effective_to, created_by, memo, activated_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, CURRENT_TIMESTAMP)
  `).bind(
    version.id,
    version.school_year,
    version.title,
    version.status,
    version.source_version_id,
    version.effective_from,
    version.effective_to,
    version.created_by,
    version.memo
  ).run();
  const copiedSlots = await copyClassTimeSlotsToVersion(env, version.id);
  return { created: true, timetable_version: await getVersion(env, version.id), copied_slots: copiedSlots };
}

function pushPreviewConflict(conflicts, type, targetId, classA, classB, dayOfWeek, start, end) {
  const [classAId, classBId] = uniqSortedPair(classA, classB);
  conflicts.push({
    conflict_type: type,
    target_id: targetId || '',
    class_a_id: classAId,
    class_b_id: classBId,
    day_of_week: dayOfWeek,
    overlap_start: start,
    overlap_end: end,
    severity: 'warning',
    status: 'preview'
  });
}

async function scanPreview(env, versionId, options = {}) {
  const version = await getVersion(env, versionId);
  if (version && !options.readOnly) {
    await ensureVersionClassesSeeded(env, version);
    await ensureVersionSlotsMapped(env, version);
    await ensureVersionAssignmentsMapped(env, version);
  }
  const [slotsRes, assignmentsRes, versionClassesRes] = await Promise.all([
    env.DB.prepare(`
      SELECT tvs.*
      FROM timetable_version_slots tvs
      LEFT JOIN timetable_version_classes tvc ON tvc.id = tvs.version_class_id
      WHERE tvs.version_id = ?
        AND (tvc.id IS NULL OR COALESCE(tvc.status, 'draft') NOT IN ('excluded', 'graduating_excluded', 'removed'))
      ORDER BY tvs.day_of_week, tvs.start_time
    `).bind(versionId).all(),
    env.DB.prepare(`
      SELECT a.*
      FROM timetable_version_student_assignments a
      LEFT JOIN timetable_version_classes tvc ON tvc.id = a.version_class_id
      WHERE a.version_id = ?
        AND (tvc.id IS NULL OR COALESCE(tvc.status, 'draft') NOT IN ('excluded', 'graduating_excluded', 'removed'))
        AND COALESCE(a.excluded_reason, '') = ''
    `).bind(versionId).all(),
    env.DB.prepare('SELECT id, source_class_id, teacher_name_snapshot, next_grade, grade_snapshot, source_grade FROM timetable_version_classes WHERE version_id = ?').bind(versionId).all()
  ]);
  const slots = slotsRes.results || [];
  const assignments = assignmentsRes.results || [];
  const versionClasses = versionClassesRes.results || [];
  const classMap = new Map();
  for (const cls of versionClasses) {
    if (cls.id) classMap.set(String(cls.id), cls);
    if (cls.source_class_id) classMap.set(String(cls.source_class_id), cls);
  }
  const slotsByClass = new Map();
  const assignmentsByStudent = new Map();
  const conflicts = [];
  let adjacent = 0;

  const getSlotClassKey = (slot) => String(slot.version_class_id || slot.class_id || '');
  const getAssignmentClassKey = (assignment) => String(assignment.version_class_id || assignment.class_id || '');

  const isHighClass = key => /^고[123]$/.test(getAppliedClassGrade(classMap.get(key)));
  const comparablyScheduled = (a, b) => {
    const day = normalizeSlotDay(a.day_of_week);
    return day && day === normalizeSlotDay(b.day_of_week) &&
      (elementaryGrade(getAppliedClassGrade(classMap.get(getSlotClassKey(a)))) ||
       elementaryGrade(getAppliedClassGrade(classMap.get(getSlotClassKey(b)))) ||
       isHighClass(getSlotClassKey(a)) === isHighClass(getSlotClassKey(b))) &&
      isTimeOverlap(a.start_time, a.end_time, b.start_time, b.end_time);
  };

  for (const slot of slots) {
    const classKey = getSlotClassKey(slot);
    if (!classKey) continue;
    const list = slotsByClass.get(classKey) || [];
    list.push(slot);
    slotsByClass.set(classKey, list);
  }

  for (const assignment of assignments) {
    const studentKey = String(assignment.student_id || assignment.temp_student_id || '');
    if (!studentKey) continue;
    const list = assignmentsByStudent.get(studentKey) || [];
    list.push(assignment);
    assignmentsByStudent.set(studentKey, list);
  }

  for (const [studentId, list] of assignmentsByStudent.entries()) {
    for (let i = 0; i < list.length; i++) {
      for (let j = i + 1; j < list.length; j++) {
        for (const a of (slotsByClass.get(getAssignmentClassKey(list[i])) || [])) {
          for (const b of (slotsByClass.get(getAssignmentClassKey(list[j])) || [])) {
            if (!comparablyScheduled(a, b)) continue;
            const range = overlapRange(a, b);
            pushPreviewConflict(conflicts, 'student', studentId, getSlotClassKey(a), getSlotClassKey(b), a.day_of_week, range.start, range.end);
          }
        }
      }
    }
  }

  for (let i = 0; i < slots.length; i++) {
    for (let j = i + 1; j < slots.length; j++) {
      const a = slots[i];
      const b = slots[j];
      const classAKey = getSlotClassKey(a);
      const classBKey = getSlotClassKey(b);
      if (!classAKey || !classBKey || classAKey === classBKey) continue;
      if (!comparablyScheduled(a,b)) {
        if ((a.end_time === b.start_time || b.end_time === a.start_time) &&
            normalizeSlotDay(a.day_of_week) === normalizeSlotDay(b.day_of_week) &&
            (elementaryGrade(getAppliedClassGrade(classMap.get(classAKey))) ||
             elementaryGrade(getAppliedClassGrade(classMap.get(classBKey))))) {
          const teacher = normalizeTeacherAlias(classMap.get(classAKey)?.teacher_name_snapshot);
          if (sameRoom(a.room_name,b.room_name) ||
              (teacher && teacher === normalizeTeacherAlias(classMap.get(classBKey)?.teacher_name_snapshot))) adjacent++;
        }
        continue;
      }
      const range = overlapRange(a, b);
      const teacherA = String(classMap.get(classAKey)?.teacher_name_snapshot || '').trim();
      const teacherB = String(classMap.get(classBKey)?.teacher_name_snapshot || '').trim();
      if (teacherA && normalizeTeacherAlias(teacherA) === normalizeTeacherAlias(teacherB)) {
        pushPreviewConflict(conflicts, 'teacher', teacherA, classAKey, classBKey, a.day_of_week, range.start, range.end);
      }
      if (sameRoom(a.room_name, b.room_name)) {
        pushPreviewConflict(conflicts, 'room', a.room_name, classAKey, classBKey, a.day_of_week, range.start, range.end);
      }
    }
  }

  const counts = { student: 0, teacher: 0, room: 0, total: conflicts.length };
  for (const conflict of conflicts) {
    if (Object.prototype.hasOwnProperty.call(counts, conflict.conflict_type)) counts[conflict.conflict_type] += 1;
  }
  return { conflicts, counts, adjacent };
}

// ───────────────────────── 현재 명단과 맞추기 (roster) ─────────────────────────
// 초안은 만든 시점의 운영 명단을 복사해 두므로 시간이 지나면 낡는다.
// computeRosterDiff는 DB 호출 없이 "초안"과 "현재 운영"을 비교하는 순수 함수이고,
// roster-diff(조회)·roster-sync(반영)·activate(적용 전 차단)가 모두 이 결과 하나를 쓴다.
function rosterKey(value) {
  return String(value ?? '').trim();
}

function rosterClassLabel(vc) {
  return rosterKey(vc?.name_snapshot || vc?.source_name || vc?.id);
}

function compareRosterNames(a, b) {
  return String(a.student_name || '').localeCompare(String(b.student_name || ''), 'ko') || String(a.student_id).localeCompare(String(b.student_id));
}

function isGraduationExcludedStatus(vc) {
  const status = rosterKey(vc?.status || 'draft').toLowerCase();
  return status === 'excluded' || status === 'graduating_excluded';
}

export function isUntouchedDraftAssignment(row = {}, vcBySource = new Map()) {
  if (rosterKey(row.temp_student_id)) return false;
  if (rosterKey(row.excluded_reason)) return false;
  const note = safeParseMemoJson(row.memo, 'roster untouched memo').note;
  if (!UNTOUCHED_NOTES.has(String(note || ''))) return false;
  const sourceVc = vcBySource.get(rosterKey(row.source_class_id));
  // 원장이 다른 반으로 옮겼다면 version_class_id가 원래 소속 반과 달라진다.
  return !!sourceVc && rosterKey(sourceVc.id) === rosterKey(row.version_class_id);
}

export function computeRosterDiff({ versionClasses = [], assignments = [], memberships = [], students = [], opsClasses = null } = {}) {
  const vcById = new Map();
  const vcBySource = new Map();
  for (const vc of versionClasses) {
    vcById.set(rosterKey(vc.id), vc);
    const src = rosterKey(vc.source_class_id);
    if (src && !vcBySource.has(src)) vcBySource.set(src, vc);
  }
  const studentMap = new Map(students.map(st => [rosterKey(st.id), st]));
  const assignmentsByStudent = new Map();
  for (const row of assignments) {
    if (rosterKey(row.temp_student_id)) continue;
    const sid = rosterKey(row.student_id);
    if (!sid) continue;
    if (!assignmentsByStudent.has(sid)) assignmentsByStudent.set(sid, []);
    assignmentsByStudent.get(sid).push(row);
  }

  // (2) 초안에 있는데 지금은 퇴원·제적(또는 학생 기록 자체가 없는) 학생
  const withdrawn = [];
  for (const [sid, [row]] of assignmentsByStudent) {
    const st = studentMap.get(sid);
    const gone = !st;
    if (!gone && !isWithdrawnStudentStatus(st.status)) continue;
    const vc = vcById.get(rosterKey(row.version_class_id));
    withdrawn.push({
      student_id: sid,
      student_name: rosterKey(st?.name || row.student_name_snapshot) || sid,
      status: gone ? 'missing' : rosterKey(st.status),
      class_name: vc ? rosterClassLabel(vc) : '미배정',
      version_class_id: rosterKey(row.version_class_id) || null
    });
  }

  const membershipsByStudent = new Map();
  for (const m of memberships) {
    const sid = rosterKey(m.student_id);
    if (!sid) continue;
    if (!membershipsByStudent.has(sid)) membershipsByStudent.set(sid, []);
    membershipsByStudent.get(sid).push(m);
  }

  const newcomers = [];
  const moves = [];
  const multiClass = [];
  const endedAssignments = [];
  const activeClassIds = Array.isArray(opsClasses) ? new Set(opsClasses.map(c => rosterKey(c.id))) : null;
  for (const sid of new Set([...membershipsByStudent.keys(), ...assignmentsByStudent.keys()])) {
    const list = membershipsByStudent.get(sid) || [];
    const st = studentMap.get(sid);
    if (!st || isWithdrawnStudentStatus(st.status)) continue;
    const seen = new Set();
    const mapped = [];
    for (const m of list) {
      const cid = rosterKey(m.class_id);
      if (!cid || seen.has(cid)) continue;
      seen.add(cid);
      mapped.push({ cid, name: rosterKey(m.class_name), vc: vcBySource.get(cid) || null });
    }
    // 졸업(고3) 반만 듣는 학생은 개편안에 일부러 없는 것이므로 누락으로 보지 않는다.
    const candidates = mapped.filter(x => !(x.vc && isGraduationExcludedStatus(x.vc)));
    const renderable = candidates.filter(item => item.vc && isRenderableVersionClass(item.vc));
    const countable = candidates.filter(item => !item.vc || isRenderableVersionClass(item.vc));
    const studentName = rosterKey(st.name) || sid;
    if (countable.length > 1) {
      multiClass.push({ student_id: sid, student_name: studentName, class_names: countable.map(item => item.name) });
    }

    const staged = assignmentsByStudent.get(sid) || [];
    const manual = staged.some(row => !isUntouchedDraftAssignment(row, vcBySource));
    const missing = renderable.filter(item => !staged.some(row =>
      rosterKey(row.source_class_id) === item.cid || rosterKey(row.version_class_id) === rosterKey(item.vc.id)));
    const stale = staged.filter(row =>
      isUntouchedDraftAssignment(row, vcBySource) && !seen.has(rosterKey(row.source_class_id)));
    const describe = row => ({
      student_id: sid, student_name: studentName, from_source_class_id: rosterKey(row.source_class_id),
      from_version_class_id: rosterKey(row.version_class_id), from_class_name: rosterClassLabel(vcById.get(rosterKey(row.version_class_id))),
    });

    // Retarget a single known pair. With more than one possible pairing, remove
    // the ended inherited rows and add the current pairs without guessing a move.
    if (stale.length === 1 && missing.length === 1 && (!manual || countable.length > 1)) {
      const target = missing.shift();
      moves.push({
        ...describe(stale.shift()), to_version_class_id: rosterKey(target.vc.id),
        to_class_name: rosterClassLabel(target.vc), ops_class_id: target.cid,
      });
    }
    for (const row of stale) {
      if (!activeClassIds || activeClassIds.has(rosterKey(row.source_class_id))) {
        endedAssignments.push(describe(row));
      }
    }
    // Keep the one-class manual placement (including the unassigned row).
    if (manual && countable.length <= 1) continue;
    for (const target of missing) {
      newcomers.push({
        student_id: sid, student_name: studentName, grade: rosterKey(st.grade), ops_class_id: target.cid,
        target_version_class_id: rosterKey(target.vc.id), target_class_name: rosterClassLabel(target.vc),
        ops_class_names: [target.name],
      });
    }
    if (!staged.length && candidates.length && !renderable.length) {
      newcomers.push({
        student_id: sid, student_name: studentName, grade: rosterKey(st.grade), ops_class_id: candidates[0].cid,
        target_version_class_id: null, target_class_name: null, ops_class_names: candidates.map(item => item.name),
      });
    }
  }
  // (4) 개편안을 만든 뒤 운영에서 새로 연 활성 반: 어떤 개편안 반과도 source_class_id가 맞지 않는 반.
  // 개편안에서 삭제한(removed) 반이나 졸업(excluded) 반은 source 행이 남아 있어 여기에 걸리지 않는다.
  const newClasses = (Array.isArray(opsClasses) ? opsClasses : [])
    .filter(c => rosterKey(c.id) && !vcBySource.has(rosterKey(c.id)))
    .map(c => ({ ops_class_id: rosterKey(c.id), name: rosterKey(c.name) }))
    .sort((a, b) => a.name.localeCompare(b.name, 'ko') || a.ops_class_id.localeCompare(b.ops_class_id));
  // (5) 개편안을 만든 뒤 운영에서 닫힌(is_active=0) 반이 개편안에 남아 있으면 적용 때 활성 반으로 되살아난다.
  // 원장이 되살린 반(memo.restored_by_director)은 다시 지우지 않는다. opsClasses를 안 넘긴 호출에서는 판정하지 않는다.
  let closedClasses = [];
  if (Array.isArray(opsClasses)) {
    const activeIds = new Set(opsClasses.map(c => rosterKey(c.id)));
    closedClasses = versionClasses
      .filter(vc => rosterKey(vc.source_class_id) && isRenderableVersionClass(vc) && !activeIds.has(rosterKey(vc.source_class_id)))
      .filter(vc => !safeParseMemoJson(vc.memo, 'roster closed memo').restored_by_director)
      .map(vc => ({ version_class_id: rosterKey(vc.id), ops_class_id: rosterKey(vc.source_class_id), name: rosterClassLabel(vc) }))
      .sort((a, b) => a.name.localeCompare(b.name, 'ko') || a.version_class_id.localeCompare(b.version_class_id));
  }
  newcomers.sort(compareRosterNames);
  withdrawn.sort(compareRosterNames);
  moves.sort(compareRosterNames);
  multiClass.sort(compareRosterNames);
  return {
    newcomers,
    withdrawn,
    moves,
    ended_assignments: endedAssignments,
    multi_class: multiClass,
    new_classes: newClasses,
    closed_classes: closedClasses,
    in_sync: !newcomers.length && !withdrawn.length && !moves.length && !endedAssignments.length && !newClasses.length && !closedClasses.length
  };
}

async function loadRosterInputs(env, version) {
  await ensureVersionClassesSeeded(env, version);
  await ensureVersionAssignmentsMapped(env, version);
  const [versionClasses, assignRes, memberRes, studentRes, opsClassRes] = await Promise.all([
    listVersionClasses(env, version.id),
    env.DB.prepare('SELECT * FROM timetable_version_student_assignments WHERE version_id = ?').bind(version.id).all(),
    env.DB.prepare(`
      SELECT cs.class_id, cs.student_id, c.name AS class_name
      FROM class_students cs
      JOIN classes c ON c.id = cs.class_id
      WHERE COALESCE(c.is_active, 1) != 0
      ORDER BY cs.class_id ASC, cs.student_id ASC
    `).all(),
    env.DB.prepare('SELECT s.id,s.name,s.status,s.grade,e.middle_entry_year FROM students s LEFT JOIN student_entry_cohorts e ON e.student_id=s.id').all(),
    env.DB.prepare('SELECT * FROM classes WHERE COALESCE(is_active, 1) != 0 ORDER BY grade ASC, name ASC, id ASC').all()
  ]);
  return {
    versionClasses,
    assignments: assignRes.results || [],
    memberships: memberRes.results || [],
    students: studentRes.results || [],
    opsClasses: opsClassRes.results || []
  };
}

function summarizeRosterSync(diff, importedClasses = []) {
  const added = diff.newcomers.map(n => ({
    student_id: n.student_id,
    student_name: n.student_name,
    class_name: n.target_class_name,
    unassigned: !n.target_version_class_id,
    ops_class_names: n.ops_class_names
  }));
  const removed = diff.withdrawn.map(w => ({ student_id: w.student_id, student_name: w.student_name, status: w.status, class_name: w.class_name }));
  const moved = diff.moves.map(m => ({ student_id: m.student_id, student_name: m.student_name, from_class_name: m.from_class_name, to_class_name: m.to_class_name }));
  const ended = diff.ended_assignments.map(row => ({ student_id: row.student_id, student_name: row.student_name, class_name: row.from_class_name }));
  const addedClasses = importedClasses.map(c => ({ class_id: c.id, name: c.name_snapshot || c.source_name || '' }));
  const closedClasses = (diff.closed_classes || []).map(c => ({ class_id: c.version_class_id, name: c.name }));
  return {
    added,
    removed,
    moved,
    ended_enrollments: ended,
    added_classes: addedClasses,
    closed_classes: closedClasses,
    changed: added.length + removed.length + moved.length + ended.length + addedClasses.length + closedClasses.length
  };
}

function buildRosterSyncStatements(env, versionId, diff, inputs, schoolYear) {
  const vcById = new Map(inputs.versionClasses.map(vc => [rosterKey(vc.id), vc]));
  const studentMap = new Map(inputs.students.map(st => [rosterKey(st.id), st]));
  const statements = [];

  for (const w of diff.withdrawn) {
    statements.push(env.DB.prepare(`
      DELETE FROM timetable_version_student_assignments
      WHERE version_id = ? AND student_id = ? AND (temp_student_id IS NULL OR temp_student_id = '')
    `).bind(versionId, w.student_id));
  }

  for (const n of diff.newcomers) {
    const st = studentMap.get(n.student_id) || {};
    const source=n.target_version_class_id ? vcById.get(n.target_version_class_id) : null;
    const vc=entryCohortClass(st.middle_entry_year,schoolYear,source,inputs.versionClasses);
    const sourceGrade = normalizeGradeLabel((vc && vc.source_grade) || st.grade || '');
    const nextGrade = normalizeGradeLabel((vc && vc.next_grade) || getNextSemesterGrade(sourceGrade));
    const classId = vc ? getVersionClassCompatClassId(vc) : UNASSIGNED_CLASS_ID;
    statements.push(env.DB.prepare(`
      INSERT OR IGNORE INTO timetable_version_student_assignments
        (id, version_id, class_id, version_class_id, student_id, student_name_snapshot, source_class_id, source_grade, next_grade, excluded_reason, memo, created_at, updated_at)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP)
    `).bind(
      makeId('tvsa'),
      versionId,
      classId,
      vc ? vc.id : UNASSIGNED_CLASS_ID,
      n.student_id,
      n.student_name || null,
      n.ops_class_id || null,
      sourceGrade || null,
      nextGrade || null,
      vc ? null : UNASSIGNED_REASON,
      buildDraftStudentAssignmentMemo(sourceGrade, nextGrade, SYNC_NOTE, n.student_name || '')
    ));
  }

  const inheritedPair = `
    version_id = ? AND student_id = ? AND version_class_id = ? AND source_class_id = ?
    AND COALESCE(temp_student_id, '') = '' AND COALESCE(excluded_reason, '') = ''
    AND CASE WHEN json_valid(memo) THEN json_extract(memo, '$.note') END IN (?, ?)
  `;
  const pairBindings = row => [versionId, row.student_id, row.from_version_class_id, row.from_source_class_id, COPY_NOTE, SYNC_NOTE];
  for (const row of diff.ended_assignments) {
    statements.push(env.DB.prepare(`DELETE FROM timetable_version_student_assignments WHERE ${inheritedPair}`)
      .bind(...pairBindings(row)));
  }

  for (const m of diff.moves) {
    const vc = vcById.get(m.to_version_class_id);
    if (!vc) continue;
    statements.push(env.DB.prepare(`
      UPDATE timetable_version_student_assignments
      SET class_id = ?, version_class_id = ?, source_class_id = ?, updated_at = CURRENT_TIMESTAMP
      WHERE ${inheritedPair}
    `).bind(getVersionClassCompatClassId(vc), vc.id, m.ops_class_id, ...pairBindings(m)));
  }

  // 운영에서 닫힌 반은 removed로 바꾸고 남은 학생은 미배정으로 보낸다(위 이동이 먼저 실행되므로 옮겨 간 학생은 영향 없음).
  for (const c of (diff.closed_classes || [])) {
    statements.push(env.DB.prepare(`
      UPDATE timetable_version_student_assignments
      SET class_id = ?, version_class_id = ?, excluded_reason = ?, updated_at = CURRENT_TIMESTAMP
      WHERE version_id = ? AND version_class_id = ?
    `).bind(UNASSIGNED_CLASS_ID, UNASSIGNED_CLASS_ID, UNASSIGNED_REASON, versionId, c.version_class_id));
    statements.push(env.DB.prepare("UPDATE timetable_version_classes SET status = 'removed', updated_at = CURRENT_TIMESTAMP WHERE id = ? AND version_id = ?").bind(c.version_class_id, versionId));
  }
  return statements;
}

async function loadRosterDiff(env, version) {
  return computeRosterDiff(await loadRosterInputs(env, version));
}

// 여러 번 실행해도 결과가 같다(멱등): 두 번째부터는 바꿀 것이 없다.
async function importNewOperationalClasses(env, version, inputs, newClasses) {
  const wanted = new Set(newClasses.map(c => c.ops_class_id));
  const sources = inputs.opsClasses.filter(c => wanted.has(rosterKey(c.id)));
  if (!sources.length) return [];
  const sortBase = inputs.versionClasses.reduce((max, vc) => Math.max(max, Number(vc.sort_order) || 0), 0) + 1;
  const rows = buildSeedVersionClassRows(version.id, sources, 'apmath', sortBase);
  const slotStatements = await buildOperationalSlotStatements(env, version.id, rows, wanted);
  // 반과 슬롯은 한 번에 넣는다. 중간에 끊겨도 다음 갱신이 이어서 가져온다.
  await env.DB.batch(buildVersionClassInsertStatements(env, rows).concat(slotStatements));
  return rows;
}

// 여러 번 실행해도 결과가 같다(멱등): 두 번째부터는 바꿀 것이 없다.
async function syncDraftRoster(env, version) {
  let inputs = await loadRosterInputs(env, version);
  let diff = computeRosterDiff(inputs);
  let importedClasses = [];
  if (diff.new_classes.length) {
    importedClasses = await importNewOperationalClasses(env, version, inputs, diff.new_classes);
    // 새 반이 들어왔으니 학생 비교를 다시 한다(그 반 학생은 미배정이 아니라 그 반으로 들어간다).
    inputs = await loadRosterInputs(env, version);
    diff = computeRosterDiff(inputs);
  }
  const statements = buildRosterSyncStatements(env, version.id, diff, inputs, version.school_year);
  if (statements.length) await env.DB.batch(statements);
  return { roster_sync: summarizeRosterSync(diff, importedClasses), roster_multi_class: diff.multi_class };
}

// ───────────────────────── 미배정 · 반 삭제/복원 · 반 수정 ─────────────────────────
async function listUnassignedStudents(env, versionId) {
  const res = await env.DB.prepare(`
    SELECT *
    FROM timetable_version_student_assignments
    WHERE version_id = ? AND COALESCE(excluded_reason, '') = ? AND version_class_id = ?
    ORDER BY student_name_snapshot ASC, student_id ASC
  `).bind(versionId, UNASSIGNED_REASON, UNASSIGNED_CLASS_ID).all();
  return res.results || [];
}

async function listRemovedClasses(env, versionId) {
  const rows = await listVersionClasses(env, versionId);
  return rows.filter(row => String(row.status || '').trim().toLowerCase() === 'removed');
}

async function buildDraftListsPayload(env, versionId, teacher) {
  const assignments = await listStudentAssignments(env, versionId, null, { renderableOnly: true });
  const unassigned = await listUnassignedStudents(env, versionId);
  return {
    timetable_version_student_assignments: serializeDraftStudentAssignments(assignments, teacher),
    timetable_version_unassigned_students: serializeDraftStudentAssignments(unassigned, teacher),
    timetable_version_removed_classes: await listRemovedClasses(env, versionId)
  };
}

async function unassignDraftStudent(env, versionId, teacher, body) {
  const checked = await assertEditableVersion(env, versionId);
  if (checked.error) return checked.error;
  const studentId = String(body.student_id || body.studentId || body.temp_student_id || body.tempStudentId || '').trim();
  if (!studentId) return jsonResponse({ success: false, error: 'student_id required' }, 400);
  const row = await env.DB.prepare(`
    SELECT * FROM timetable_version_student_assignments
    WHERE version_id = ? AND (student_id = ? OR temp_student_id = ?)
      AND (?='' OR version_class_id=? OR class_id=?)
    LIMIT 1
  `).bind(versionId,studentId,studentId,body.source_class_id || '',body.source_class_id || '',body.source_class_id || '').first();
  if (!row) return jsonResponse({ success: false, error: 'student not in draft' }, 404);
  const memo = JSON.stringify({ ...safeParseMemoJson(row.memo, 'unassignDraftStudent memo'), note: 'draft student unassigned' });
  await env.DB.prepare(`
    UPDATE timetable_version_student_assignments
    SET class_id = ?, version_class_id = ?, excluded_reason = ?, memo = ?, updated_at = CURRENT_TIMESTAMP
    WHERE id = ?
  `).bind(UNASSIGNED_CLASS_ID, UNASSIGNED_CLASS_ID, UNASSIGNED_REASON, memo, row.id).run();
  return jsonResponse({ success: true, version_id: versionId, student_id: studentId, ...(await buildDraftListsPayload(env, versionId, teacher)) });
}

async function removeDraftClass(env, versionId, teacher, body) {
  const checked = await assertEditableVersion(env, versionId);
  if (checked.error) return checked.error;
  await ensureVersionClassesSeeded(env, checked.version);
  const classId = String(body.class_id || body.classId || body.version_class_id || body.versionClassId || '').trim();
  if (!classId) return jsonResponse({ success: false, error: 'class_id required' }, 400);
  const versionClass = await getVersionClassByAnyId(env, versionId, classId);
  if (!versionClass || !isRenderableVersionClass(versionClass)) return jsonResponse({ success: false, error: 'draft class not found' }, 404);

  const countRow = await env.DB.prepare(`
    SELECT COUNT(*) AS count FROM timetable_version_student_assignments WHERE version_id = ? AND version_class_id = ?
  `).bind(versionId, versionClass.id).first();
  const statements = [
    env.DB.prepare(`
      UPDATE timetable_version_student_assignments
      SET class_id = ?, version_class_id = ?, excluded_reason = ?, updated_at = CURRENT_TIMESTAMP
      WHERE version_id = ? AND version_class_id = ?
    `).bind(UNASSIGNED_CLASS_ID, UNASSIGNED_CLASS_ID, UNASSIGNED_REASON, versionId, versionClass.id)
  ];
  const brandNew = !String(versionClass.source_class_id || '').trim();
  if (brandNew) {
    // 초안에서 새로 만든 반은 운영에 원본이 없으므로 행과 슬롯을 지운다.
    statements.push(env.DB.prepare('DELETE FROM timetable_version_slots WHERE version_id = ? AND (version_class_id = ? OR class_id = ?)').bind(versionId, versionClass.id, versionClass.id));
    statements.push(env.DB.prepare('DELETE FROM timetable_version_classes WHERE id = ? AND version_id = ?').bind(versionClass.id, versionId));
  } else {
    // 운영 반에서 온 반은 removed로 두어야 적용 때 원래 운영 반을 닫을 수 있다.
    statements.push(env.DB.prepare("UPDATE timetable_version_classes SET status = 'removed', updated_at = CURRENT_TIMESTAMP WHERE id = ? AND version_id = ?").bind(versionClass.id, versionId));
  }
  await env.DB.batch(statements);
  return jsonResponse({
    success: true,
    version_id: versionId,
    class_id: getVersionClassCompatClassId(versionClass),
    version_class_id: versionClass.id,
    deleted: brandNew,
    unassigned_count: Number(countRow?.count || 0),
    ...(await buildDraftListsPayload(env, versionId, teacher))
  });
}

async function restoreDraftClass(env, versionId, teacher, body) {
  const checked = await assertEditableVersion(env, versionId);
  if (checked.error) return checked.error;
  const classId = String(body.class_id || body.classId || body.version_class_id || body.versionClassId || '').trim();
  if (!classId) return jsonResponse({ success: false, error: 'class_id required' }, 400);
  const versionClass = await getVersionClassByAnyId(env, versionId, classId);
  if (!versionClass || String(versionClass.status || '').trim().toLowerCase() !== 'removed') {
    return jsonResponse({ success: false, error: 'removed class not found' }, 404);
  }
  const restoredStatus = Number(versionClass.is_new || 0) === 1 ? 'new' : 'draft';
  // 개편안에서 직접 되살린 반은 표시를 남겨, 운영에서 닫힌 반이라도 다음 명단 갱신이 다시 지우지 않게 한다.
  const restoredMemo = JSON.stringify({ ...safeParseMemoJson(versionClass.memo, 'restoreDraftClass memo'), restored_by_director: true });
  await env.DB.prepare('UPDATE timetable_version_classes SET status = ?, memo = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?').bind(restoredStatus, restoredMemo, versionClass.id).run();
  const restored = await env.DB.prepare('SELECT * FROM timetable_version_classes WHERE id = ?').bind(versionClass.id).first();
  return jsonResponse({
    success: true,
    version_id: versionId,
    timetable_version_class: restored,
    class: versionClassCompatClassRow(restored),
    timetable_version_slots: await listSlots(env, versionId, restored.id),
    ...(await buildDraftListsPayload(env, versionId, teacher))
  });
}

async function updateDraftClass(env, versionId, body) {
  const checked = await assertEditableVersion(env, versionId);
  if (checked.error) return checked.error;
  const classId = String(body.class_id || body.classId || body.version_class_id || body.versionClassId || '').trim();
  if (!classId) return jsonResponse({ success: false, error: 'class_id required' }, 400);
  const versionClass = await getVersionClassByAnyId(env, versionId, classId);
  if (!versionClass || !isRenderableVersionClass(versionClass)) return jsonResponse({ success: false, error: 'draft class not found' }, 404);

  const has = key => Object.prototype.hasOwnProperty.call(body, key) && body[key] !== undefined;
  const sets = [];
  const params = [];
  if (has('name')) {
    const name = String(body.name || '').trim();
    if (!name) return jsonResponse({ success: false, error: 'name required' }, 400);
    sets.push('name_snapshot = ?');
    params.push(name);
  }
  if (has('grade')) {
    const grade = normalizeTimetableGrade(body.grade);
    // 화면과 적용은 next_grade를 먼저 쓴다. 초안에서 새로 만든 반은 원본 학년이 없으므로 같이 맞춘다.
    sets.push('next_grade = ?');
    params.push(grade || null);
    if (!String(versionClass.source_class_id || '').trim()) {
      sets.push('grade_snapshot = ?');
      params.push(grade || null);
    }
  }
  if (has('teacher_name') || has('teacherName')) {
    sets.push('teacher_name_snapshot = ?');
    params.push(String(body.teacher_name ?? body.teacherName ?? '').trim() || null);
  }
  if (has('subject')) {
    sets.push('subject_snapshot = ?');
    params.push(String(body.subject || '').trim() || null);
  }
  if (has('textbook')) {
    const memo = safeParseMemoJson(versionClass.memo, 'updateDraftClass memo');
    const textbook = String(body.textbook || '').trim();
    if (textbook) memo.textbook = textbook; else delete memo.textbook;
    sets.push('memo = ?');
    params.push(Object.keys(memo).length ? JSON.stringify(memo) : null);
  }
  if (!sets.length) return jsonResponse({ success: false, error: 'nothing to update' }, 400);
  const grade = has('grade') ? normalizeGradeLabel(body.grade) : getAppliedClassGrade(versionClass);
  const teacherName = String(body.teacher_name ?? body.teacherName ?? versionClass.teacher_name_snapshot ?? '').trim();
  if (elementaryGrade(grade) && !(await elementaryTeacher(env, teacherName))) return elementaryError('초등반 담당 교사를 확인하세요.');
  const slots = await listSlots(env,versionId,versionClass.id);
  const conflict = await elementaryConflict(env, { versionId, classId: versionClass.id, grade, teacher: teacherName, slots });
  if (conflict) return elementaryError(conflict);
  sets.push('updated_at = CURRENT_TIMESTAMP');
  await env.DB.prepare(`UPDATE timetable_version_classes SET ${sets.join(', ')} WHERE id = ?`).bind(...params, versionClass.id).run();
  const saved = await env.DB.prepare('SELECT * FROM timetable_version_classes WHERE id = ?').bind(versionClass.id).first();
  return jsonResponse({
    success: true,
    version_id: versionId,
    timetable_version_class: saved,
    class: versionClassCompatClassRow(saved)
  });
}

// ───────────────────────── 새 초안 만들기 (운영 기준) ─────────────────────────
// 반의 요일·시간은 직전 버전 슬롯이 아니라 "현재 운영 class_time_slots"에서 복사한다.
// 운영에서 직접 고친 시간이 초안에 반영되려면 이쪽이 맞다.
async function buildOperationalSlotStatements(env, versionId, versionClasses, onlySourceClassIds = null) {
  const map = mapSourceClassToVersionClass(versionClasses);
  const res = await env.DB.prepare('SELECT * FROM class_time_slots ORDER BY day_of_week ASC, start_time ASC, class_id ASC').all();
  const statements = [];
  for (const slot of (res.results || [])) {
    const sourceClassId = String(slot.class_id || '').trim();
    if (onlySourceClassIds && !onlySourceClassIds.has(sourceClassId)) continue;
    if (map.get(sourceClassId)?.source_grade === '초6' && map.get(sourceClassId)?.next_grade === '중1') continue;
    const versionClass = map.get(sourceClassId);
    if (!versionClass || !isRenderableVersionClass(versionClass)) continue;
    statements.push(env.DB.prepare(`
      INSERT INTO timetable_version_slots
        (id, version_id, class_id, version_class_id, source_class_id, day_of_week, start_time, end_time, room_name, memo)
      SELECT ?, id, ?, ?, ?, ?, ?, ?, ?, ?
      FROM timetable_versions WHERE id = ?
    `).bind(
      makeId('tvs'),
      getVersionClassCompatClassId(versionClass),
      versionClass.id,
      sourceClassId,
      slot.day_of_week,
      slot.start_time,
      slot.end_time,
      slot.room_name || null,
      slot.memo || null,
      versionId
    ));
  }
  return statements;
}

async function storeDraftFromOperations(env, version, previousVersionId = null) {
  const versionClasses = await loadSeedVersionClassRows(env, version.id);
  const classStatements = buildVersionClassInsertStatements(env, versionClasses);
  const slotStatements = await buildOperationalSlotStatements(env, version.id, versionClasses);
  const studentStatements = await buildOperationalStudentStatements(env, version, versionClasses);
  const statements = [];
  if (previousVersionId) {
    const nowIso = new Date().toISOString();
    statements.push(env.DB.prepare(`
      UPDATE timetable_versions SET status = 'cancelled', cancelled_at = ?, updated_at = ?
      WHERE id = ? AND status IN ('draft', 'scheduled')
    `).bind(nowIso, nowIso, previousVersionId));
  }
  // 재시작은 직전 UPDATE가 기존 초안을 취소한 경우에만 새 버전을 만든다.
  // 아래 초기 복사문은 새 버전이 있는 경우만 기록하므로 경쟁에서 밀린 요청은 아무것도 바꾸지 않는다.
  const canInsert = previousVersionId ? 'changes() = 1' : `NOT EXISTS (
    SELECT 1 FROM timetable_versions WHERE school_year = ? AND status IN ('draft', 'scheduled')
  )`;
  const insert = env.DB.prepare(`
    INSERT INTO timetable_versions
      (id, school_year, title, status, source_version_id, effective_from, effective_to, created_by, memo)
    SELECT ?, ?, ?, 'draft', ?, ?, ?, ?, ? WHERE ${canInsert}
  `).bind(
    version.id, version.school_year, version.title, version.source_version_id,
    version.effective_from, version.effective_to, version.created_by, version.memo,
    ...(previousVersionId ? [] : [version.school_year])
  );
  const insertIndex = statements.length;
  statements.push(insert, ...classStatements, ...slotStatements, ...studentStatements);
  const results = await env.DB.batch(statements);
  if (!results[insertIndex]?.meta?.changes) return null;

  const studentOffset = insertIndex + 1 + classStatements.length + slotStatements.length;
  return {
    success: true,
    created: true,
    timetable_version: await getVersion(env, version.id),
    timetable_version_classes: await listVersionClasses(env, version.id),
    timetable_classes: versionClasses.filter(isRenderableVersionClass).map(versionClassCompatClassRow),
    copied_version_classes: versionClasses.length,
    copied_slots: slotStatements.length,
    copied_student_assignments: results.slice(studentOffset).reduce((count, result) => count + Number(result.meta?.changes || 0), 0)
  };
}

async function findEditableDraftForYear(env, schoolYear) {
  return env.DB.prepare(`
    SELECT * FROM timetable_versions
    WHERE school_year = ? AND status IN ('draft', 'scheduled')
    ORDER BY created_at ASC, id ASC LIMIT 1
  `).bind(schoolYear).first();
}

async function findLineageSourceVersion(env, teacher) {
  let sourceVersion = await env.DB.prepare("SELECT * FROM timetable_versions WHERE status = 'active' ORDER BY created_at DESC LIMIT 1").first();
  if (!sourceVersion) {
    const ensured = await ensureActiveVersion(env, teacher, { school_year: currentSchoolYear() });
    sourceVersion = ensured.timetable_version;
  }
  return sourceVersion;
}

async function createNextDraftVersion(env, teacher, body) {
  const schoolYear = normalizeSchoolYear(body.school_year, currentSchoolYear() + 1);
  let existing = await findEditableDraftForYear(env, schoolYear);
  if (!existing) {
    const sourceVersion = body.source_version_id
      ? await getVersion(env, String(body.source_version_id))
      : await findLineageSourceVersion(env, teacher);
    if (!sourceVersion) return jsonResponse({ success: false, error: 'source version not found' }, 404);

    const created = await storeDraftFromOperations(env, {
      id: makeId('ttv'),
      school_year: schoolYear,
      title: String(body.title || `${schoolYear}년 1월 개편 초안`).trim(),
      source_version_id: sourceVersion.id,
      effective_from: body.effective_from || `${schoolYear}-01-01`,
      effective_to: body.effective_to || null,
      created_by: teacher?.id || null,
      memo: body.memo || null
    });
    if (created) return jsonResponse(created);
    existing = await findEditableDraftForYear(env, schoolYear);
    if (!existing) return jsonResponse({ success: false, error: 'draft changed during creation' }, 409);
  }
  return jsonResponse({ success: true, created: false, timetable_version: await withAutoApplyArmed(env, existing) });
}

async function restartDraftVersion(env, teacher, id) {
  const old = await getVersion(env, id);
  if (!old) return jsonResponse({ success: false, error: 'Not found' }, 404);
  if (!EDITABLE_STATUSES.has(String(old.status || ''))) {
    return jsonResponse({ success: false, error: 'only draft or scheduled version can be restarted' }, 400);
  }
  const sourceVersion = (old.source_version_id && await getVersion(env, old.source_version_id)) || await findLineageSourceVersion(env, teacher);
  const seeded = await storeDraftFromOperations(env, {
    id: makeId('ttv'),
    school_year: old.school_year,
    title: old.title,
    source_version_id: sourceVersion?.id || old.source_version_id || null,
    effective_from: old.effective_from || null,
    effective_to: old.effective_to || null,
    created_by: teacher?.id || null,
    memo: old.memo || null
  }, id);
  if (!seeded) return jsonResponse({ success: false, error: 'version changed before restart' }, 409);
  return jsonResponse({ ...seeded, restarted_from_version_id: id });
}

// ───────────────────────── 적용 예약 · 적용일 자동 반영 ─────────────────────────
// 한국 시간(KST, UTC+9) 기준 날짜 YYYY-MM-DD. cron은 UTC 15:05(= KST 0:05)에 돌므로 UTC 날짜로 보면 하루 어긋난다.
export function kstDateString(value = new Date()) {
  const date = value instanceof Date ? value : new Date(value);
  return new Date(date.getTime() + 9 * 60 * 60 * 1000).toISOString().slice(0, 10);
}

const AUTO_APPLY_ACTOR = { id: 'system-scheduler', login_id: 'system-scheduler', name: '자동 적용', role: 'admin' };
const AUTO_APPLY_LOG_STATUSES = ['auto_success', 'auto_failed'];

async function writeAutoApplyLog(env, version, status, summary) {
  const id = makeId('tval');
  await env.DB.prepare(`
    INSERT INTO timetable_version_apply_logs
      (id, academy_id, version_id, status, started_at, finished_at, error_message, summary_json, created_at)
    VALUES (?, 'apmath', ?, ?, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP, ?, ?, CURRENT_TIMESTAMP)
  `).bind(id, version.id, status, summary.error ? String(summary.error).slice(0, 1000) : null, JSON.stringify(summary)).run();
  return id;
}

function summarizeRosterSyncForLog(result) {
  const sync = result?.roster_sync || {};
  return {
    changed: Number(sync.changed || 0),
    added: (sync.added || []).map(r => ({ name: r.student_name, class_name: r.class_name || null, unassigned: !!r.unassigned })),
    removed: (sync.removed || []).map(r => r.student_name),
    moved: (sync.moved || []).map(r => r.student_name),
    added_classes: (sync.added_classes || []).map(r => r.name),
    closed_classes: (sync.closed_classes || []).map(r => r.name)
  };
}

// 자동 적용 대상은 "새 [적용 예약] 흐름으로 예약된" 개편안뿐이다. 예전에 API로 scheduled가 된 채 남은 옛 개편안이
// 배포 후 첫 cron에 원장 모르게 운영에 적용되는 것을 막기 위해, 예약 PATCH가 성공할 때 표식 로그를 남기고 cron은 표식을 확인한다.
const SCHEDULE_MARKER_STATUSES = ['schedule_requested', 'schedule_cancelled'];

const LATEST_SCHEDULE_MARKER = `
  SELECT id, status, summary_json FROM timetable_version_apply_logs
  WHERE version_id = ? AND status IN (${SCHEDULE_MARKER_STATUSES.map(value => `'${value}'`).join(', ')})
  ORDER BY rowid DESC LIMIT 1
`;

function scheduleMarkerStatement(env, versionId, status, summary) {
  // changes() is the version UPDATE immediately before this INSERT in the same D1 batch.
  return env.DB.prepare(`
    INSERT INTO timetable_version_apply_logs
      (id, academy_id, version_id, status, started_at, finished_at, summary_json, created_at)
    SELECT ?, 'apmath', ?, ?, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP, ?, CURRENT_TIMESTAMP
    WHERE changes() = 1
  `).bind(makeId('tval'), versionId, status, JSON.stringify(summary));
}

async function getArmedScheduleMarker(env, version) {
  if (version?.status !== 'scheduled') return null;
  const marker = await env.DB.prepare(LATEST_SCHEDULE_MARKER).bind(version.id).first();
  const date = safeParseMemoJson(marker?.summary_json, 'schedule marker').effective_from;
  return marker?.status === 'schedule_requested' && date && date === version.effective_from ? marker : null;
}

function changedSchedule() {
  return jsonResponse({ success: false, code: 'SCHEDULE_CHANGED', error: '적용 예약이 변경되었습니다.' }, 409);
}

async function commitTimetableActivation(env, versionId, statements, reservation) {
  if (reservation) {
    // The log status is NOT NULL. A stale reservation aborts this batch before
    // any operational writes, including when the same date was booked again.
    const gate = env.DB.prepare(`
      WITH marker AS (${LATEST_SCHEDULE_MARKER})
      INSERT INTO timetable_version_apply_logs
        (id, academy_id, version_id, status, started_at, finished_at, summary_json, created_at)
      SELECT ?, 'apmath', ?, CASE WHEN EXISTS (
        SELECT 1 FROM timetable_versions v, marker m
        WHERE v.id = ? AND v.status = 'scheduled' AND v.effective_from = ?
          AND v.effective_from <= ? AND m.id = ? AND m.status = 'schedule_requested'
      ) THEN 'schedule_confirmed' END,
      CURRENT_TIMESTAMP, CURRENT_TIMESTAMP, ?, CURRENT_TIMESTAMP
    `).bind(versionId, makeId('tval'), versionId, versionId, reservation.effectiveFrom,
      reservation.today, reservation.markerId, JSON.stringify({ marker_id: reservation.markerId }));
    statements.unshift(gate);
  }
  try {
    await env.DB.batch(statements);
    return true;
  } catch (error) {
    if (reservation && String(error?.message).includes('NOT NULL constraint failed: timetable_version_apply_logs.status')) return false;
    throw error;
  }
}

// 화면이 "자동 적용 예약됨"과 "예전에 scheduled로만 남은 개편안"을 구분하도록 scheduled 행에 표시를 붙인다.
async function withAutoApplyArmed(env, version) {
  if (!version || version.status !== 'scheduled') return version;
  return { ...version, auto_apply_armed: (await getArmedScheduleMarker(env, version)) ? 1 : 0 };
}

async function autoApplyScheduledVersion(env, versionId, today) {
  // 다시 읽어서 아직 예약 상태일 때만 진행한다(그 사이 원장이 직접 적용·취소했으면 건너뜀 → 중복 적용 없음).
  const version = await getVersion(env, versionId);
  if (!version || version.status !== 'scheduled') return { version_id: versionId, skipped: true };
  if (!version.effective_from || version.effective_from > today) {
    return { version_id: versionId, skipped: true, reason: 'schedule_changed' };
  }
  const marker = await getArmedScheduleMarker(env, version);
  if (!marker) return { version_id: versionId, skipped: true, reason: 'not_scheduled_by_director' };
  const reservation = { markerId: marker.id, effectiveFrom: version.effective_from, today };
  const summary = { source: 'scheduled', applied_on: today, title: version.title, effective_from: version.effective_from };
  try {
    // 짜는 동안 바뀐 명단을 먼저 맞춘다. 맞추지 못하면 낡은 명단으로 적용하지 않는다.
    const syncResult = await syncDraftRoster(env, version);
    summary.roster_sync = summarizeRosterSyncForLog(syncResult);
    const unassigned = await listUnassignedStudents(env, versionId);
    summary.unassigned_students = unassigned.map(row => String(row.student_name_snapshot || row.student_id || '').trim()).filter(Boolean);
    const response = await activateVersion(env, versionId, AUTO_APPLY_ACTOR, reservation);
    const body = await response.json().catch(() => ({}));
    if (body.code === 'SCHEDULE_CHANGED') return { version_id: versionId, skipped: true, reason: 'schedule_changed' };
    if (response.status !== 200 || body.success === false) {
      summary.error = String(body.error || `activate status ${response.status}`);
      await writeAutoApplyLog(env, version, 'auto_failed', summary);
      return { version_id: versionId, success: false, error: summary.error };
    }
    summary.class_count = Number(body.activated_class_count || 0);
    summary.student_count = Number(body.activated_student_assignment_count || 0);
    summary.removed_class_count = Number(body.removed_class_count || 0);
    summary.graduated_class_count = Number(body.graduated_class_count || 0);
    summary.unassigned_student_count = Number(body.unassigned_student_count || 0);
    await writeAutoApplyLog(env, version, 'auto_success', summary);
    return { version_id: versionId, success: true, ...summary };
  } catch (error) {
    console.error('[timetable auto apply] failed:', error);
    summary.error = String(error?.message || error);
    try { await writeAutoApplyLog(env, version, 'auto_failed', summary); } catch (logError) { console.error('[timetable auto apply] log failed:', logError); }
    return { version_id: versionId, success: false, error: summary.error };
  }
}

// 매일 KST 0:05 cron에서 호출한다. status가 scheduled이고 적용일이 오늘 이전(포함)인 개편안만 적용한다.
// draft는 날짜가 지나도 적용하지 않는다(기본 적용일이 다음 해 1월 1일이라, 짜다 만 개편안이 올라가는 사고를 막기 위해).
// 실패하면 status가 scheduled로 남아(적용은 한 번의 batch라 중간 상태 없음) 다음 날 cron이 다시 시도한다.
export async function runScheduledTimetableActivation(env, scheduledAt = new Date()) {
  const today = kstDateString(scheduledAt);
  const due = await env.DB.prepare(`
    SELECT id FROM timetable_versions
    WHERE status = 'scheduled' AND effective_from IS NOT NULL AND effective_from != '' AND effective_from <= ?
    ORDER BY effective_from ASC, created_at ASC
  `).bind(today).all();
  const results = [];
  for (const row of (due.results || [])) {
    results.push(await autoApplyScheduledVersion(env, row.id, today));
  }
  return { today, due_count: results.filter(r => !r.skipped).length, skipped_count: results.filter(r => r.skipped).length, results };
}

async function getLatestAutoApplyResult(env) {
  const row = await env.DB.prepare(`
    SELECT l.id, l.version_id, l.status, l.created_at, l.error_message, l.summary_json
    FROM timetable_version_apply_logs l
    WHERE l.status IN (${AUTO_APPLY_LOG_STATUSES.map(v => `'${v}'`).join(', ')})
    ORDER BY l.created_at DESC, l.id DESC
    LIMIT 1
  `).first();
  if (!row) return null;
  return { ...row, summary: safeParseMemoJson(row.summary_json, 'auto apply summary') };
}

// 쓰기 직전에 버전 상태와 반 상태를 확인한다. 적용·삭제와 겹친 저장은 개편안을 되살리지 않는다.
const EDITABLE_VERSION_CLASS = `
  EXISTS (SELECT 1 FROM timetable_version_classes c JOIN timetable_versions v ON v.id = c.version_id
    WHERE c.id = ? AND v.id = ? AND coalesce(c.teacher_name_snapshot, '') = ?
      AND v.status IN ('draft', 'scheduled')
      AND c.status NOT IN (${NON_RENDERABLE_SQL_LIST}))
`;

function updateDraftSlotSummary(env, versionClass) {
  const dayIndex = WEEKDAYS.map((day, index) =>
    `WHEN lower(trim(day_of_week)) IN ('${day}','${WEEKDAY_LABELS[index]}','${index}') THEN ${index}`
  ).join(' ');
  const dayLabel = WEEKDAY_LABELS.map((label, index) => `WHEN ${index} THEN '${label}'`).join(' ');
  return env.DB.prepare(`
    WITH slots AS (
      SELECT CASE ${dayIndex} WHEN lower(trim(day_of_week)) = '7' THEN 0 END AS day_index, day_of_week, start_time, end_time
      FROM timetable_version_slots WHERE version_id = ? AND version_class_id = ?
      ORDER BY day_index, start_time
    )
    UPDATE timetable_version_classes
    SET schedule_days_snapshot = coalesce((SELECT group_concat(DISTINCT day_index) FROM slots), ''),
        time_label_snapshot = coalesce((SELECT group_concat(
          coalesce(CASE day_index ${dayLabel} END, day_of_week) || ' ' || start_time || '–' || end_time, ', ')
          FROM slots), '')
    WHERE id = ? AND ${EDITABLE_VERSION_CLASS}
  `).bind(versionClass.version_id, versionClass.id, versionClass.id, versionClass.id, versionClass.version_id, versionClass.teacher_name_snapshot || '');
}

function insertDraftSlot(env, versionClass, row) {
  return env.DB.prepare(`
    INSERT INTO timetable_version_slots
      (id, version_id, class_id, version_class_id, source_class_id, day_of_week, start_time, end_time, room_name, memo)
    SELECT ?, ?, ?, ?, ?, ?, ?, ?, ?, ? WHERE ${EDITABLE_VERSION_CLASS}
    ON CONFLICT(id) DO NOTHING
  `).bind(
    row.id, row.version_id, row.class_id, versionClass.id, versionClass.source_class_id || null,
    row.day_of_week, row.start_time, row.end_time, row.room_name, row.memo,
    versionClass.id, versionClass.version_id, versionClass.teacher_name_snapshot || ''
  );
}

async function draftSlotSaveResponse(env, versionClass) {
  const savedClass = await getVersionClassByAnyId(env, versionClass.version_id, versionClass.id);
  return jsonResponse({
    success: true,
    version_id: versionClass.version_id,
    class_id: getVersionClassCompatClassId(versionClass),
    version_class_id: versionClass.id,
    timetable_version_class: savedClass,
    timetable_version_slots: await listSlots(env, versionClass.version_id, versionClass.id)
  });
}

function draftSlotChanged() {
  return jsonResponse({ success: false, error: '개편안 또는 수업 시간이 바뀌었습니다. 시간표를 다시 열어 확인하세요.' }, 409);
}

async function replaceDraftSlots(env, versionClass, slots) {
  const classId = getVersionClassCompatClassId(versionClass);
  const rows = normalizeSlotRows(versionClass.version_id, classId, slots);
  if (!rows.every(isValidDraftSlot)) return invalidDraftSlot();
  const grade = getAppliedClassGrade(versionClass);
  const issue = (elementaryGrade(grade) && elementarySlotIssue(rows)) ||
    await elementaryConflict(env, { versionId: versionClass.version_id, classId: versionClass.id,
      grade, teacher: versionClass.teacher_name_snapshot, slots: rows });
  if (issue) return elementaryError(issue);
  const results = await commitClassSchedule(env,[
    env.DB.prepare(`
      DELETE FROM timetable_version_slots
      WHERE version_id = ? AND (class_id = ? OR version_class_id = ? OR source_class_id = ?)
        AND ${EDITABLE_VERSION_CLASS}
    `).bind(versionClass.version_id, classId, versionClass.id, classId, versionClass.id, versionClass.version_id, versionClass.teacher_name_snapshot || ''),
    ...rows.map(row => insertDraftSlot(env, versionClass, row)),
    updateDraftSlotSummary(env, versionClass)
  ],versionClass.id,versionClass.version_id);
  return results?.at(-1)?.meta?.changes ? draftSlotSaveResponse(env, versionClass) : draftSlotChanged();
}

async function saveSingleDraftSlot(env, versionClass, body) {
  const versionId = versionClass.version_id;
  const slotId = String(body.slot_id || '').trim();
  const remove = body.remove === true;
  if (remove && !slotId) return invalidDraftSlot();
  const row = remove ? null : normalizeSlotRows(versionId, getVersionClassCompatClassId(versionClass), [body])[0];
  if (row && !isValidDraftSlot(row)) return invalidDraftSlot();

  const grade = getAppliedClassGrade(versionClass);
  const primary = elementaryGrade(grade);
  if (row) {
    const current = primary ? await listSlots(env, versionId, versionClass.id) : [];
    const replayId = !slotId && /^[a-zA-Z0-9-]{16,80}$/.test(body.slot_request_id || '') ? 'tvs_' + body.slot_request_id : '';
    if (replayId && current.some(s => s.id === replayId)) return draftSlotSaveResponse(env, versionClass);
    const issue = (primary && elementarySlotIssue([...current.filter(s => s.id !== slotId), row], false)) ||
      await elementaryConflict(env, { versionId, classId: versionClass.id, grade,
        teacher: versionClass.teacher_name_snapshot, slots: [row] });
    if (issue) return elementaryError(issue);
  }
  const where = `id = ? AND version_id = ? AND version_class_id = ? AND ${EDITABLE_VERSION_CLASS}`;
  const keys = [slotId, versionId, versionClass.id, versionClass.id, versionId, versionClass.teacher_name_snapshot || ''];
  let statement;
  if (remove) {
    statement = env.DB.prepare(`DELETE FROM timetable_version_slots WHERE ${where}`).bind(...keys);
  } else if (slotId) {
    statement = env.DB.prepare(`
      UPDATE timetable_version_slots SET day_of_week = ?, start_time = ?, end_time = ?, room_name = ?
      WHERE ${where}
    `).bind(row.day_of_week, row.start_time, row.end_time, row.room_name, ...keys);
  } else {
    // 동일 요청이 응답 유실 뒤 재시도돼도 새 수업을 한 번만 만든다.
    const requestId = String(body.slot_request_id || '');
    if (/^[a-zA-Z0-9-]{16,80}$/.test(requestId)) row.id = 'tvs_' + requestId;
    statement = insertDraftSlot(env, versionClass, row);
  }
  const result = await commitClassSchedule(env, [statement, updateDraftSlotSummary(env, versionClass)], versionClass.id, versionId);
  if (!result) return draftSlotChanged();
  const [write, summary] = result;
  if (!summary?.meta?.changes) return draftSlotChanged();
  if (!write?.meta?.changes) {
    const replay = !slotId && await env.DB.prepare(
      'SELECT id FROM timetable_version_slots WHERE id = ? AND version_id = ? AND version_class_id = ?'
    ).bind(row.id, versionId, versionClass.id).first();
    if (!replay) return draftSlotChanged();
  }
  return draftSlotSaveResponse(env, versionClass);
}

export async function handleTimetableVersions(request, env, teacher, path, url, body = {}) {
  if (!isStaffUser(teacher)) return forbidden();
  const method = request.method;
  const id = path[2], action = path[3], subAction = path[4];
  const draftSlotWrite = method === 'POST' && id && action === 'slots' &&
    ['replace-class-slots', 'save-class-slot'].includes(subAction);

  if (action==='rollover-preview' && method==='GET') {
    const version=await getVersion(env,id);
    if (!version) return jsonResponse({error:'개편안이 없습니다.'},404);
    const capabilities = await getBillingCapabilities(env, teacher);
    return jsonResponse(await previewRollover(env, version, capabilities.has('billing.read')));
  }
  if (action==='grade-decision' && method==='POST') {
    const checked=await assertEditableVersion(env,id);
    if (checked.error) return checked.error;
    if (body.grade==='') {
      await env.DB.prepare('DELETE FROM timetable_grade_decisions WHERE version_id=? AND student_id=?').bind(id,body.student_id).run();
      return jsonResponse({success:true});
    }
    if (!/^(?:초[1-6]|[중고][123])$/.test(body.grade)) return jsonResponse({error:'학년 확인 필요'},400);
    await env.DB.prepare('INSERT OR REPLACE INTO timetable_grade_decisions VALUES (?,?,?)').bind(id,body.student_id,body.grade).run();
    return jsonResponse({success:true});
  }

  if (method === 'GET' && !id) {
    const where = [];
    const params = [];
    const status = url.searchParams.get('status');
    const schoolYear = url.searchParams.get('school_year');
    if (status) {
      where.push('status = ?');
      params.push(status);
    }
    if (schoolYear) {
      where.push('school_year = ?');
      params.push(normalizeSchoolYear(schoolYear));
    }
    const res = await env.DB.prepare(`
      SELECT *
      FROM timetable_versions
      ${where.length ? `WHERE ${where.join(' AND ')}` : ''}
      ORDER BY school_year DESC, created_at DESC
    `).bind(...params).all();
    const versions = [];
    for (const version of (res.results || [])) versions.push(await withAutoApplyArmed(env, version));
    return jsonResponse({ success: true, timetable_versions: versions, can_manage_timetable_drafts: true });
  }

  if (method === 'POST' && id === 'ensure-active') {
    if (!isAdminUser(teacher)) return forbidden();
    const result = await ensureActiveVersion(env, teacher, body);
    return jsonResponse({ success: true, ...result });
  }

  if (method === 'POST' && id === 'create-next-draft') {
    return createNextDraftVersion(env, teacher, body);
  }

  if (method === 'GET' && id === 'auto-apply-latest') {
    return jsonResponse({ success: true, auto_apply: await getLatestAutoApplyResult(env) });
  }

  if (method === 'GET' && id && !action) {
    const version = await getVersion(env, id);
    if (!version) return jsonResponse({ success: false, error: 'Not found' }, 404);
    await ensureVersionClassesSeeded(env, version);
    const repairedSlots = await ensureVersionSlotsMapped(env, version);
    const repairedAssignments = await ensureVersionAssignmentsMapped(env, version);
    const repairedStudentAssignments = await ensureDraftStudentAssignmentsSeeded(env, version);
    // 개편안은 며칠에 걸쳐 짜므로 열 때마다 현재 운영 명단으로 자동 갱신한다(멱등). 실패해도 화면은 열린다.
    let rosterResult = { roster_sync: { added: [], removed: [], moved: [], changed: 0 }, roster_multi_class: [] };
    if (EDITABLE_STATUSES.has(String(version.status || ''))) {
      try {
        rosterResult = await syncDraftRoster(env, version);
      } catch (error) {
        console.error('[timetable-versions GET] roster sync skipped:', error);
        rosterResult.roster_sync.error = true;
      }
    }
    const versionClasses = await listVersionClasses(env, id);
    const renderableVersionClasses = versionClasses.filter(isRenderableVersionClass);
    return jsonResponse({
      success: true,
      timetable_version: await withAutoApplyArmed(env, version),
      // 자동 갱신이 반을 추가(운영에서 새로 연 반)하거나 삭제 처리(운영에서 닫힌 반)할 수 있으므로 갱신 뒤에 다시 읽는다.
      // 갱신 전에 읽은 목록을 내려 주면 "새 반 추가" 알림은 뜨는데 표에는 그 반이 다시 열 때까지 안 보인다.
      can_manage_timetable_drafts: true,
      editable_timetable_class_ids: renderableVersionClasses.map(row => row.id),
      timetable_version_classes: versionClasses,
      timetable_classes: renderableVersionClasses.map(versionClassCompatClassRow),
      timetable_version_slots: await listSlots(env, id, null, { renderableOnly: true }),
      ...(await buildDraftListsPayload(env, id, teacher)),
      ...rosterResult,
      repaired_version_slots: repairedSlots,
      repaired_version_assignments: repairedAssignments,
      repaired_student_assignments: repairedStudentAssignments
    });
  }

  if (method === 'PATCH' && id && !action) {
    const version = await getVersion(env, id);
    if (!version) return jsonResponse({ success: false, error: 'Not found' }, 404);
    if (!isAdminUser(teacher) && !EDITABLE_STATUSES.has(version.status)) return forbidden();
    if (body.status && !PATCHABLE_STATUSES.has(String(body.status))) {
      return jsonResponse({ success: false, error: 'active/archived status transition is not implemented' }, 400);
    }
    if (version.status === 'active' && body.status && body.status !== 'active') {
      return jsonResponse({ success: false, error: 'active version status cannot be changed here' }, 400);
    }
    const row = rowFromBody(body, ['title', 'status', 'effective_from', 'effective_to', 'memo']);
    // 적용 예약(scheduled)은 적용일이 오늘보다 뒤여야 한다. 오늘 0:05 cron은 이미 지났으므로 오늘 이전·당일은 즉시 적용을 쓴다.
    const nextStatus = String(row.status || version.status || '');
    if (nextStatus === 'scheduled' && ('status' in row || 'effective_from' in row)) {
      const nextEffective = String(('effective_from' in row ? row.effective_from : version.effective_from) || '').trim();
      if (!/^\d{4}-\d{2}-\d{2}$/.test(nextEffective)) {
        return jsonResponse({ success: false, error: 'effective_from required for scheduled version' }, 400);
      }
      if (nextEffective <= kstDateString(new Date())) {
        return jsonResponse({ success: false, error: 'effective_from must be after today for scheduled version' }, 400);
      }
    }
    if (row.status==='scheduled' || (nextStatus==='scheduled' && row.effective_from)) {
      const preview=await previewRollover(env,version);
      if (preview.issues.length) return jsonResponse({success:false,error:preview.issues.join(' / ')},409);
    }
    if (row.status === 'cancelled') row.cancelled_at = new Date().toISOString();
    row.updated_at = new Date().toISOString();
    const keys = Object.keys(row);
    const update = env.DB.prepare(`
      UPDATE timetable_versions SET ${keys.map(key => `${key} = ?`).join(', ')}
      WHERE id = ? AND status = ? AND updated_at IS ? AND effective_from IS ?
        AND (? NOT IN ('draft', 'scheduled') OR NOT EXISTS (
        SELECT 1 FROM timetable_versions AS other
        WHERE other.school_year = timetable_versions.school_year AND other.id <> timetable_versions.id
          AND other.status IN ('draft', 'scheduled')
      ))
    `).bind(...keys.map(key => row[key]), id, version.status, version.updated_at, version.effective_from, nextStatus);
    // The updated reservation and its latest marker take effect together.
    const requester = String(teacher?.login_id || teacher?.id || teacher?.name || '');
    let marker;
    if (nextStatus === 'scheduled' && (row.status === 'scheduled' ||
        ('effective_from' in row && await getArmedScheduleMarker(env, version)))) {
      marker = scheduleMarkerStatement(env, id, 'schedule_requested', {
        effective_from: row.effective_from ?? version.effective_from, requested_by: requester
      });
    } else if (version.status === 'scheduled' && nextStatus !== 'scheduled') {
      marker = scheduleMarkerStatement(env, id, 'schedule_cancelled', {
        effective_from: version.effective_from, cancelled_by: requester
      });
    }
    const result = marker ? (await env.DB.batch([update, marker]))[0] : await update.run();
    if (!result.meta?.changes) {
      return jsonResponse({ success: false, error: 'version changed or draft already exists for this school year' }, 409);
    }
    return jsonResponse({ success: true, timetable_version: await withAutoApplyArmed(env, await getVersion(env, id)) });
  }

  if (method === 'GET' && id && action === 'slots') {
    const version = await getVersion(env, id);
    if (!version) return jsonResponse({ success: false, error: 'Not found' }, 404);
    await ensureVersionClassesSeeded(env, version);
    await ensureVersionSlotsMapped(env, version);
    return jsonResponse({ success: true, timetable_version_slots: await listSlots(env, id, url.searchParams.get('class_id'), { renderableOnly: true }) });
  }

  if (draftSlotWrite) {
    const version = await getVersion(env, id);
    if (!version) return jsonResponse({ success: false, error: 'Not found' }, 404);
    if (!EDITABLE_STATUSES.has(version.status)) return jsonResponse({ success: false, error: 'version is not editable' }, 400);
    await ensureVersionClassesSeeded(env, version);
    const classId = String(body.class_id || body.version_class_id || body.versionClassId || '').trim();
    const slots = Array.isArray(body.slots) ? body.slots : [];
    if (!classId) return jsonResponse({ success: false, error: 'class_id required' }, 400);
    const versionClass = await getVersionClassByAnyId(env, id, classId);
    if (!versionClass || !isRenderableVersionClass(versionClass)) return jsonResponse({ success: false, error: 'draft class not found' }, 404);
    if (subAction === 'save-class-slot') {
      await ensureVersionSlotsMapped(env, version);
      return saveSingleDraftSlot(env, versionClass, body);
    }
    return replaceDraftSlots(env, versionClass, slots);
  }

  if (method === 'POST' && id && action === 'classes' && subAction === 'draft-create') {
    return createDraftClass(env, id, teacher, body);
  }

  if (method === 'POST' && id && action === 'students' && subAction === 'assign') {
    return assignDraftStudent(env, id, teacher, body);
  }

  if (method === 'POST' && id && action === 'students' && subAction === 'draft-create') {
    return createDraftStudent(env, id, teacher, body);
  }

  if (method === 'POST' && id && action === 'students' && subAction === 'unassign') {
    return unassignDraftStudent(env, id, teacher, body);
  }

  if (method === 'POST' && id && action === 'classes' && subAction === 'remove') {
    return removeDraftClass(env, id, teacher, body);
  }

  if (method === 'POST' && id && action === 'classes' && subAction === 'restore') {
    return restoreDraftClass(env, id, teacher, body);
  }

  if (method === 'POST' && id && action === 'classes' && subAction === 'update') {
    return updateDraftClass(env, id, body);
  }

  if (method === 'POST' && id && action === 'restart') {
    return restartDraftVersion(env, teacher, id);
  }

  if (method === 'GET' && id && action === 'roster-diff') {
    const version = await getVersion(env, id);
    if (!version) return jsonResponse({ success: false, error: 'Not found' }, 404);
    return jsonResponse({ success: true, version_id: id, roster_diff: await loadRosterDiff(env, version) });
  }

  if (method === 'POST' && id && action === 'roster-sync') {
    const checked = await assertEditableVersion(env, id);
    if (checked.error) return checked.error;
    return jsonResponse({ success: true, version_id: id, ...(await syncDraftRoster(env, checked.version)) });
  }

  if (method === 'POST' && id && action === 'activate') {
    return activateVersion(env, id, teacher);
  }

  if (method === 'POST' && id && action === 'scan-preview') {
    const version = await getVersion(env, id);
    if (!version) return jsonResponse({ success: false, error: 'Not found' }, 404);
    const result = await scanPreview(env, id);
    return jsonResponse({ success: true, version_id: id, conflicts: result.conflicts, counts: result.counts, adjacent: result.adjacent });
  }

  return null;
}
