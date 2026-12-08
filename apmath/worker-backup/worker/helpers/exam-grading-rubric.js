import grading from '../../../../archive/exam-grading.js';
import { gradeHash } from './exam-grading-store.js';

export const GRADE_RULE = 'printed-actual100-v1';

export function isActualGradeSource(exam) {
  const file = String(exam?.file || '').replace(/^exams\//, '');
  // Older canonical shards omit contentType. Their registered original/
  // namespace carries the same classification used by the source inventory.
  const type = exam?.contentType ?? (file.startsWith('original/') ? '기출' : '');
  return type === '기출' && file && !file.startsWith('similar/');
}

export async function prepareGradeRubric(questions, { count, file, sourceHash, lineage = {} }) {
  const rubric = grading.validateRubric(questions, { expectedCount: count, requireSourceIdentity: true });
  if (questions.some((question, index) => question.sourceArchiveFile !== file || question.sourceOrdinal !== index + 1)) {
    rubric.reasons.push({ code: 'INVALID_SOURCE_LINEAGE' });
    rubric.mode = 'blocked';
  }
  rubric.source_hash = sourceHash || await gradeHash(questions);
  rubric.lineage = { ...lineage, file };
  rubric.hash = await gradeHash([GRADE_RULE, rubric.source_hash, rubric.lines]);
  return rubric;
}

export function gradeRubricStatements(db, a, v, rubric) {
  const source = 'SELECT 1 FROM class_exam_assignments WHERE id=?';
  return [
    db.prepare(`INSERT INTO exam_grade_rubric(a,v,n,rule,source_hash,lineage_json)
      SELECT ?,?,?,?,?,? WHERE EXISTS(${source})`).bind(a, v, rubric.lines.length, GRADE_RULE,
      rubric.source_hash, JSON.stringify(rubric.lineage), a),
    db.prepare(`INSERT INTO exam_grade_line(a,v,n,uid,file,ordinal,fmt,cap,proof)
      SELECT ?,?,json_extract(value,'$.order_no'),json_extract(value,'$.uid'),json_extract(value,'$.file'),
        json_extract(value,'$.ordinal'),json_extract(value,'$.fmt'),json_extract(value,'$.cap_x100'),
        json_extract(value,'$.proof') FROM json_each(?) WHERE EXISTS(${source})`)
      .bind(a, v, JSON.stringify(rubric.lines), a),
    db.prepare(`INSERT INTO exam_grade_seal(a,v,hash) SELECT ?,?,? WHERE EXISTS(${source})`).bind(a, v, rubric.hash, a),
  ];
}

export function issueGradePaperStatements(db, a, rubric) {
  const active = rubric.mode === 'actual100';
  return [
    ...(active ? gradeRubricStatements(db, a, 1, rubric) : []),
    db.prepare(`INSERT INTO exam_grade_paper(a,mode,active_v,reason) SELECT id,?,?,?
      FROM class_exam_assignments WHERE id=?`)
      .bind(rubric.mode, active ? 1 : null, active ? null : JSON.stringify(rubric.reasons), a),
  ];
}

export async function copyGradePaperStatements(db, source, a, sourcePaper) {
  if (sourcePaper.mode === 'blocked')
    return issueGradePaperStatements(db, a, { mode: 'blocked', reasons: JSON.parse(sourcePaper.reason) });
  const v = 1; // The history delivery copies the original printed snapshot.
  const seal = await db.prepare('SELECT 1 FROM exam_grade_seal WHERE a=? AND v=?').bind(source.id, v).first();
  if (!seal) throw new Error('Missing original grade seal for history delivery');
  return [
    db.prepare(`INSERT INTO exam_grade_rubric(a,v,n,rule,source_hash,lineage_json)
      SELECT ?,1,n,rule,source_hash,json_set(lineage_json,'$.source_assignment_id',a)
      FROM exam_grade_rubric WHERE a=? AND v=? AND EXISTS(SELECT 1 FROM class_exam_assignments WHERE id=?)`)
      .bind(a, source.id, v, a),
    db.prepare(`INSERT INTO exam_grade_line(a,v,n,uid,file,ordinal,fmt,cap,proof)
      SELECT ?,1,n,uid,file,ordinal,fmt,cap,proof FROM exam_grade_line
      WHERE a=? AND v=? AND EXISTS(SELECT 1 FROM class_exam_assignments WHERE id=?)`).bind(a, source.id, v, a),
    db.prepare(`INSERT INTO exam_grade_seal(a,v,hash)
      SELECT ?,1,hash FROM exam_grade_seal WHERE a=? AND v=? AND EXISTS(SELECT 1 FROM class_exam_assignments WHERE id=?)`)
      .bind(a, source.id, v, a),
    db.prepare("INSERT INTO exam_grade_paper(a,mode,active_v) SELECT id,'actual100',1 FROM class_exam_assignments WHERE id=?").bind(a),
  ];
}
