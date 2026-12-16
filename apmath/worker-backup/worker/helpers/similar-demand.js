// Read-only, class-wide production planning. Not a student's review/recommendation API.
// Keep row-level identifiers inside SQL. Neither student records nor assignment titles,
// free text, exams, answers or student-level exposure history belong on this surface.
import { canAccessClass, isStaffUser } from './foundation-db.js';
import { hasExamGradingSchema } from './exam-grading-schema.js';
import { jsonResponse } from './response.js';

const uid = /^qid_v1_[a-f0-9]{64}$/;
const limit = 120;
const maxQuestions = 4800;
function reply(data, status = 200) {
  const response = jsonResponse(data, status);
  response.headers.set('Cache-Control', 'private, no-store');
  return response;
}

// The general live view aggregates historical case flags across the school. Start
// with the class/date index instead; mirror its submitted head + active rubric
// conditions and deliberately omit provisional, ambiguous and held history.
const issued = `issued AS MATERIALIZED (
  SELECT a.id,a.class_id,a.exam_date,a.question_count
  FROM class_exam_assignments a INDEXED BY idx_class_exam_assignments_source_identity
  WHERE a.class_id=?1 AND a.exam_date BETWEEN ?2 AND ?3 AND a.student_hidden=0 AND a.cancelled_at IS NULL
    AND NOT EXISTS (SELECT 1 FROM class_exam_assignment_lifecycle_events cancelled
                    WHERE cancelled.assignment_id=a.id AND cancelled.operation='CANCEL')
    AND NOT EXISTS (SELECT 1 FROM class_exam_assignment_lifecycle_events replacement
                    WHERE replacement.related_assignment_id=a.id AND replacement.operation='REPLACEMENT_ASSIGNMENT')
  ORDER BY a.exam_date DESC LIMIT ${limit + 1}
)`;
export const coverageSql = `WITH ${issued}
  SELECT COUNT(*) papers, COALESCE(SUM(question_count),0) questions FROM issued`;
// Unit worksheets often have UNRESOLVED position rows. Their frozen question
// references identify issued inventory, not verified marks or actual attempts.
// Resolve each position once, preferring a verified bridge over the snapshot.
export const exposureSql = `WITH ${issued}, positions AS (
  SELECT q.question_uid uid FROM issued a
  CROSS JOIN class_exam_assignment_questions q
  WHERE q.assignment_id=a.id AND q.order_no BETWEEN 1 AND a.question_count AND q.resolution_status='VERIFIED'
  UNION ALL
  SELECT CASE WHEN item.type='object' THEN COALESCE(
    json_extract(item.value,'$.questionUid'), json_extract(item.value,'$.generatedUid'),
    json_extract(item.value,'$.source_question_uid'), json_extract(item.value,'$._sourceQuestionUid')) END
  FROM issued a
  CROSS JOIN class_exam_assignments paper ON paper.id=a.id
  CROSS JOIN json_each(CASE WHEN json_valid(paper.mixed_payload_json) THEN
    CASE WHEN json_array_length(paper.mixed_payload_json,'$.questions')=a.question_count
         THEN paper.mixed_payload_json END END, '$.questions') item
  WHERE (paper.archive_file LIKE 'MIXED:%' OR paper.source_type='mixed')
    AND item.key BETWEEN 0 AND a.question_count-1
    AND NOT EXISTS (SELECT 1 FROM class_exam_assignment_questions known
                    WHERE known.assignment_id=a.id AND known.order_no=item.key+1 AND known.resolution_status='VERIFIED')
)
SELECT uid,COUNT(*) occurrences FROM positions
WHERE typeof(uid)='text' AND length(uid) BETWEEN 7 AND 160
  AND (uid GLOB 'qid_v1_*' OR uid GLOB 'ALITE-*' OR uid GLOB 'ALIVE-*')
GROUP BY uid LIMIT ${maxQuestions + 1}`;
export const demandSql = `WITH ${issued}, current AS MATERIALIZED (
  SELECT s.id,s.student_id,a.id aid,a.class_id,a.question_count,s.grade_active,
         COUNT(*) OVER (PARTITION BY a.id,s.student_id) AS matches
    FROM issued a
    CROSS JOIN exam_sessions s INDEXED BY eg_hist_owner
    JOIN class_students cs ON cs.class_id=a.class_id AND cs.student_id=s.student_id
    JOIN students t ON t.id=cs.student_id AND t.status='재원'
    LEFT JOIN exam_grade_paper g ON g.a=a.id
    LEFT JOIN exam_grade_head h ON h.a=a.id AND h.t=s.student_id
    LEFT JOIN exam_grade_projection p ON p.sid=s.id AND p.a=a.id AND p.t=s.student_id
    WHERE a.exam_date <= ?4 AND s.assignment_id=a.id AND s.class_id=a.class_id
      AND s.grade_staged=0 AND s.question_count=a.question_count
      AND NOT EXISTS (SELECT 1 FROM class_exam_assignment_exclusions x
                      WHERE x.assignment_id=a.id AND x.student_id=s.student_id)
      AND (NOT EXISTS (SELECT 1 FROM class_exam_assignment_recipients r WHERE r.assignment_id=a.id)
        OR EXISTS (SELECT 1 FROM class_exam_assignment_recipients r
                   WHERE r.assignment_id=a.id AND r.student_id=s.student_id))
      AND ((s.grade_active=1 AND g.mode IN ('actual100','resyncing') AND p.v=g.active_v
            AND p.missing=0 AND h.state='submitted' AND h.sid=s.id AND p.round_no=h.round_no)
        OR (s.grade_active IS NULL AND g.a IS NULL AND h.a IS NULL
            AND NOT EXISTS (SELECT 1 FROM exam_grade_case c WHERE c.sid=s.id AND c.disposition IN ('review','unrestorable'))
            AND NOT EXISTS (SELECT 1 FROM exam_grade_unlinked u WHERE u.sid=s.id AND u.status!='resolved')))
), marks AS (
  SELECT DISTINCT s.aid,s.student_id,w.question_id,
    CASE WHEN q.resolution_status='VERIFIED' AND (i.source_question_uid IS NULL OR i.source_question_uid=q.question_uid)
         THEN q.question_uid
         WHEN q.assignment_id IS NULL AND i.source_identity_status='VERIFIED' THEN i.source_question_uid END AS uid
  FROM current s
  CROSS JOIN wrong_answers w INDEXED BY eg_wrong_lookup
  LEFT JOIN assessment_result_items i ON i.session_id=s.id AND i.order_no=CAST(w.question_id AS INTEGER)
  LEFT JOIN class_exam_assignment_questions q ON q.assignment_id=s.aid AND q.order_no=CAST(w.question_id AS INTEGER)
  WHERE s.matches=1 AND w.session_id=s.id AND w.student_id=s.student_id
    AND CAST(w.question_id AS INTEGER) BETWEEN 1 AND s.question_count
    AND w.question_id=CAST(CAST(w.question_id AS INTEGER) AS TEXT)
    AND ((i.id IS NULL AND s.grade_active IS NULL) OR (
       i.result_status='wrong' AND (i.is_correct IS NULL OR i.is_correct=0)
       AND (i.student_id=s.student_id OR (i.student_id IS NULL AND s.grade_active IS NULL))
       AND (i.assignment_id IS NULL OR i.assignment_id=s.aid) AND (i.class_id IS NULL OR i.class_id=s.class_id)))
)
SELECT uid,COUNT(*) attempts,COUNT(DISTINCT student_id) learners FROM marks
GROUP BY uid LIMIT ${maxQuestions + 1}`;

export async function similarDemand(env, teacher, url) {
  if (!isStaffUser(teacher)) return reply({ success: false }, 403);
  const params = url.searchParams;
  const classId = (params.get('class_id') || '').trim();
  const days = Number(params.get('days') ?? 30);
  if (!classId || classId.length > 150 || ![7, 30, 45].includes(days) ||
      params.getAll('class_id').length !== 1 || params.getAll('days').length > 1 ||
      [...params.keys()].some(key => !['class_id', 'days'].includes(key)))
    return reply({ success: false, error: 'INVALID_SCOPE' }, 400);
  const unavailable = () => reply({ success: false, error: 'DEMAND_UNAVAILABLE' }, 503);
  const tooMany = () => reply({ success: false, error: 'NARROW_PERIOD' }, 422);
  try {
    if (!(await canAccessClass(teacher, classId, env)) ||
        !(await env.DB.prepare('SELECT 1 FROM classes WHERE id=? AND is_active=1').bind(classId).first()))
      return reply({ success: false }, 403);
    if (!(await hasExamGradingSchema(env.DB))) return unavailable();
    const kst = Date.now() + 9 * 3600000;
    const day = offset => new Date(kst + 24 * offset * 3600000).toISOString().slice(0, 10);
    const from = day(1 - days), to = day(0), through = day(45);
    const scope = [classId, from, through];
    const size = await env.DB.prepare(coverageSql).bind(...scope).first();
    if (size.papers > limit || size.questions > maxQuestions) return tooMany();
    // Read together so a replacement during the request cannot pair demand with
    // the previous assignment inventory. Check the bounded window again here.
    const [coverage, exposure, demand] = await env.DB.batch([
      env.DB.prepare(coverageSql).bind(...scope),
      env.DB.prepare(exposureSql).bind(...scope),
      env.DB.prepare(demandSql).bind(...scope, to)
    ]);
    const { papers, questions } = coverage.results[0];
    if (papers > limit || questions > maxQuestions || demand.results.length > maxQuestions) return tooMany();
    let unlinked = 0, mapped = 0;
    const assigned = [], rows = [];
    for (const row of exposure.results) {
      if (uid.test(row.uid) || /^ALI(?:VE|TE)-[A-Za-z0-9_-]+$/.test(row.uid)) {
        assigned.push(row.uid); mapped += row.occurrences;
      }
    }
    for (const row of demand.results) {
      if (uid.test(row.uid)) rows.push({ uid: row.uid, learners: row.learners, attempts: row.attempts });
      else unlinked += row.attempts;
    }
    return reply({ success: true, days, from, to, through, rows, unlinked, assigned,
      unknownAssigned: Math.max(0, questions - mapped) });
  } catch {
    return unavailable(); // An older deployment is not evidence of zero demand.
  }
}
