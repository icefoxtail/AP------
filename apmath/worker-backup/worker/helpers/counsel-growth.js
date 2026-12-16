// Read-only projection for a single authorized counselling selection. Never
// read a class-wide session feed (capped at 200) to infer a student's absences.
const limit = 120;
const shift = (timestamp, offset) => new Date(timestamp + offset * 86400000).toISOString().slice(0, 10);
const counts = () => ({ submitted: 0, absent: 0, correct: 0, wrong: 0, partial: 0, unchecked: 0, incomplete: 0 });
const period = (from, through) => ({ from, through, exam: counts(), clinic: counts(), unknown_kind: 0 });

function summarize(row, bucket) {
  if (!row.sid) {
    // A prior result in review cannot be equated with non-submission.
    if (row.has_history) bucket.incomplete++;
    else bucket.absent++;
    return;
  }
  bucket.submitted++;
  const n = row.total;
  if (!Number.isInteger(n) || n < 1 || n > 300 || (row.recorded && row.recorded !== n) ||
      row.case_pending || row.ambiguous_start) {
    bucket.incomplete++;
    if (Number.isInteger(n) && n > 0 && n <= 300) bucket.unchecked += n;
    return;
  }
  const items = JSON.parse(row.items);
  const marks = new Map();
  for (const [no, mark] of items) {
    if (!Number.isInteger(no) || no < 1 || no > n) continue;
    marks.set(no, marks.has(no) ? 'unchecked' : mark);
  }
  // Match the legacy OMR reconciliation in ArchiveCounselModel.marksFor;
  // never infer a correct answer from a missing row in modern grading.
  if (!items.length && row.grading === 'legacy') {
    const ids = JSON.parse(row.wrongs);
    for (const id of ids) {
      const value = String(id).trim().replace(/^q0*/i, '');
      if (/^\d+$/.test(value) && Number(value) >= 1 && Number(value) <= n) marks.set(Number(value), 'wrong');
    }
    if (row.recorded === n && ids.length === marks.size && Number.isFinite(row.score) &&
        row.score === Math.round(100 * (n - marks.size) / n)) {
      for (let no = 1; no <= n; no++) if (!marks.has(no)) marks.set(no, 'correct');
    }
  }
  for (let no = 1; no <= n; no++) {
    const mark = marks.get(no);
    bucket[['correct', 'wrong', 'partial'].includes(mark) ? mark : 'unchecked']++;
  }
}

// Printed / manually distributed clinics are not scored exam submissions.
// The existing status route creates missing tables; this read must not.
async function attachPackets(db, source, current, previous) {
  try {
    const tables = await db.prepare(`SELECT COUNT(*) AS n FROM sqlite_master WHERE type='table'
      AND name IN ('wrong_clinic_sets','wrong_clinic_packets')`).first();
    if (tables?.n !== 2) return;
    const { results } = await db.prepare(`
      SELECT date(COALESCE(s.created_at,p.created_at)) AS issued, p.is_submitted, p.item_count,
        p.review_saved_at, p.review_wrong_ids_json
      FROM wrong_clinic_packets p JOIN wrong_clinic_sets s ON s.id=p.set_id
      WHERE p.recipient_class_id=? AND p.recipient_student_id=?
        AND COALESCE(p.status,'active')='active' AND COALESCE(s.status,'active')='active'
        AND date(COALESCE(s.created_at,p.created_at)) BETWEEN ? AND ?
      LIMIT ${limit + 1}
    `).bind(source.class_id,source.student_id,previous.from,current.through).all();
    if (results.length > limit) return;
    const blank = () => ({ issued: 0, submitted: 0, reviewed: 0, marked: 0, items: 0 });
    const recent = blank(), prior = blank();
    for (const row of results) {
      const stats = row.issued >= current.from ? recent : prior;
      stats.issued++;
      if (row.is_submitted !== 1) continue;
      stats.submitted++;
      if (!row.review_saved_at || !Number.isInteger(row.item_count) || row.item_count < 1 || row.item_count > 200) continue;
      let marks;
      try { marks = JSON.parse(row.review_wrong_ids_json); } catch { continue; }
      if (!Array.isArray(marks) || new Set(marks).size !== marks.length ||
          !marks.every(no => Number.isInteger(no) && no > 0 && no <= row.item_count)) continue;
      stats.reviewed++;
      stats.marked += marks.length;
      stats.items += row.item_count;
    }
    current.packets = recent;
    previous.packets = prior;
  } catch {
    // Old / partial migration: retain the other independent data sources.
  }
}

export async function readCounselGrowth(db, source, tables) {
  const end = source.exam_date;
  const time = Date.parse(end + 'T00:00:00Z');
  if (!Number.isFinite(time) || shift(time, 0) !== end) return null;
  const current = period(shift(time, -27), end);
  const previous = period(shift(time, -55), shift(time, -28));
  // Limit before reading any item details. A truncated window is *not* a
  // trend: refuse the comparison rather than extrapolating from a sample.
  const result = await db.prepare(`
    WITH eligible AS MATERIALIZED (
      SELECT a.id, a.exam_date, a.question_count AS total,
        CASE WHEN COALESCE(a.mixed_payload_json,'')='' THEN 'exam'
             WHEN NOT json_valid(a.mixed_payload_json) THEN 'unknown'
             WHEN json_type(a.mixed_payload_json,'$.meta.clinicRecommendationAssessment') IS NULL THEN 'exam'
             WHEN json_extract(a.mixed_payload_json,'$.meta.clinicRecommendationAssessment.schemaVersion')
                   ='apms-clinic-recommendation-assessment-v1'
              AND json_extract(a.mixed_payload_json,'$.meta.clinicRecommendationAssessment.kind') IN ('FOLLOW_UP','TRANSFER')
               THEN 'clinic' ELSE 'unknown' END AS kind
      FROM class_exam_assignments a
      WHERE a.class_id=?1 AND a.exam_date BETWEEN ?2 AND ?3 AND a.cancelled_at IS NULL
        AND date(a.exam_date,'+0 days')=a.exam_date
        AND NOT EXISTS (SELECT 1 FROM class_exam_assignment_lifecycle_events cancelled
          WHERE cancelled.assignment_id=a.id AND cancelled.operation='CANCEL')
        AND NOT EXISTS (SELECT 1 FROM class_exam_assignment_exclusions x WHERE x.assignment_id=a.id AND x.student_id=?4)
        AND NOT EXISTS (SELECT 1 FROM class_exam_assignment_lifecycle_events e
          WHERE e.related_assignment_id=a.id AND e.operation='REPLACEMENT_ASSIGNMENT')
        AND (EXISTS (SELECT 1 FROM class_exam_assignment_recipients r WHERE r.assignment_id=a.id AND r.student_id=?4)
          OR EXISTS (SELECT 1 FROM ${tables.sessions} s
            WHERE s.${tables.assignment}=a.id AND s.student_id=?4 AND s.class_id=?1))
      ORDER BY a.exam_date DESC,a.id LIMIT ${limit + 1}
    ), attempts AS (
      SELECT s.id AS sid, s.${tables.assignment} AS aid, s.score, s.question_count AS recorded,
        ${tables.ready ? "s.scoring_status AS grading,s.case_disposition IN ('review','unrestorable') AS case_pending" :
          "'legacy' AS grading,0 AS case_pending"},
        ROW_NUMBER() OVER (PARTITION BY s.${tables.assignment} ORDER BY s.created_at,s.id) AS rn,
        (COUNT(*) OVER (PARTITION BY s.${tables.assignment},s.created_at)>1 OR
          (COUNT(*) OVER (PARTITION BY s.${tables.assignment})>1 AND NULLIF(s.created_at,'') IS NULL)) AS ambiguous_start
      FROM ${tables.sessions} s JOIN eligible a ON a.id=s.${tables.assignment}
      WHERE s.student_id=?4 AND s.class_id=?1
    )
    SELECT a.*,s.*,
      s.sid IS NULL AND EXISTS (SELECT 1 FROM ${tables.history} h
        WHERE h.student_id=?4 AND h.class_id=?1 AND ${tables.historyAssignment('h')}=a.id) AS has_history,
      (SELECT json_group_array(json_array(i.order_no,i.result_status)) FROM ${tables.items} i
        WHERE i.session_id=s.sid AND (i.student_id IS NULL OR i.student_id=?4)
          AND (NULLIF(i.assignment_id,'') IS NULL OR i.assignment_id=a.id)
          AND (NULLIF(i.class_id,'') IS NULL OR i.class_id=?1)) AS items,
      (SELECT json_group_array(w.question_id) FROM ${tables.wrongs} w
        WHERE w.session_id=s.sid AND w.student_id=?4) AS wrongs
    FROM eligible a LEFT JOIN attempts s ON s.aid=a.id AND s.rn=1
  `).bind(source.class_id, previous.from, end, source.student_id).all();
  const rows = result.results;
  const identity = { session_id: source.session_id, assignment_id: source.assignment_id, student_id: source.student_id };
  if (rows.length > limit) return { ...identity, status: 'limit', limit };
  if (!rows.some(row => row.id === source.assignment_id && row.sid && !row.case_pending)) return null;
  for (const row of rows) {
    const target = row.exam_date >= current.from ? current : previous;
    if (row.kind === 'unknown') target.unknown_kind++;
    else summarize(row, target[row.kind]);
  }
  await attachPackets(db, source, current, previous);
  return { ...identity, status: 'ready', current, previous };
}
