import grading from '../../../../archive/exam-grading.js';
import { loadBlueprintSourceVerification, loadCanonicalCatalog } from './archive2-questions.js';
import core from '../../../../archive/archive2-core.js';
import { gradeHash, loadGradingLines } from './exam-grading-store.js';

export const GRADE_RULE = 'printed-actual100-v1';

export async function gradeSourceFile(db, assignment, paper) {
  if (paper.active_v != null) {
    const row = await db.prepare("SELECT json_extract(lineage_json,'$.file') AS file FROM exam_grade_rubric WHERE a=? AND v=?")
      .bind(assignment.id, paper.active_v).first();
    return row?.file || '';
  }
  const meta = JSON.parse(assignment.mixed_payload_json || 'null')?.meta;
  return core.normalizeFile(meta?.sourceArchiveFile || assignment.archive_file);
}

export async function loadGradingOutput(db, assignmentId, version) {
  if (!version) return null;
  const [seal, lines] = await Promise.all([
    db.prepare(`SELECT s.hash, r.lineage_json FROM exam_grade_seal s
      JOIN exam_grade_rubric r USING(a,v) WHERE s.a=? AND s.v=?`).bind(assignmentId, version).first(),
    loadGradingLines(db, assignmentId, version),
  ]);
  if (!seal || !lines.length) return null;
  return {
    rubric_hash: seal.hash,
    questions: JSON.parse(seal.lineage_json).output_questions ?? null,
    rubric: lines.map(row => ({ order_no: row.n, fmt: row.fmt, cap_x100: row.cap, proof: JSON.parse(row.proof) })),
  };
}

export function isActualGradeSource(exam) {
  const file = String(exam?.file || '').replace(/^exams\//, '');
  // Older canonical shards omit contentType. Their registered original/
  // namespace carries the same classification used by the source inventory.
  const type = exam?.contentType ?? (file.startsWith('original/') ? '기출' : '');
  return type === '기출' && file && !file.startsWith('similar/');
}

export async function savedPaperGradeSource(env, snapshot) {
  const rows = snapshot.bridgeRows;
  const file = core.normalizeFile(rows[0]?.source_archive_file);
  if (!file || !isActualGradeSource({ file }) || rows.some((row, i) =>
    row.resolution_status !== 'VERIFIED' || core.normalizeFile(row.source_archive_file) !== file ||
    Number(row.source_question_ordinal) !== i + 1 || row.question_uid !== snapshot.questions[i].questionUid)) return null;

  const bundle = await loadBlueprintSourceVerification(env, file);
  const catalog = bundle.legacyManifest ? await loadCanonicalCatalog(env, bundle.projectionVersion) : null;
  const exam = catalog ? catalog.exams.find(row => row.file === file) : bundle.shard.exam;
  if (!isActualGradeSource(exam) || exam.qCount !== rows.length) return null;
  const records = (catalog ? catalog.records.filter(row => row.sourceFile === file) : bundle.shard.records)
    .slice().sort((a, b) => a.sourceOrdinal - b.sourceOrdinal);
  if (records.length !== rows.length || records.some((record, i) =>
    record.identityStatus !== 'VERIFIED' || record.sourceOrdinal !== i + 1 || record.questionUid !== rows[i].question_uid)) return null;
  // The saved paper keeps its printed caps. Only attach the current source hash if its content still matches.
  const currentContent = records.every((record, i) => record.sourceFingerprint === snapshot.questions[i].sourceFingerprint);
  const sourceHash = currentContent ? (catalog ? new Map(catalog.sourceHashes).get(file) : bundle.shard.sourceSha256) : null;
  return { count: rows.length, file, sourceHash, lineage: { projection_version: bundle.projectionVersion } };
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
