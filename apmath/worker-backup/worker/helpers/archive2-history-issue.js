import { sha256hex } from "./admin-db.js";
import { canAccessClass } from "./foundation-db.js";
import { isRestrictedAnswerAssignment } from "./assignment-answer-policy.js";
import { checkTargetClassGrade, checkTargetGrades, fail, requireStudentAccess } from "./archive2-questions.js";
import { SAVED_PAPER_BATCH_ID } from "./archive-saved-papers.js";
import { gradingPaper } from "./exam-grading-store.js";
import { validateCalculationForIssue } from "./calculation-sources.js";
import { hasExamGradingSchema } from "./exam-grading-schema.js";
import { copyGradePaperStatements, isActualGradeSource, issueGradePaperStatements, prepareGradeRubric } from "./exam-grading-rubric.js";

import canonical from "../../../../archive/archive2-canonical.js";
import outputContract from "../../../../archive/archive2-output-contract.js";

const activeRoster = `SELECT DISTINCT cs.student_id FROM class_students cs
  JOIN students s ON s.id = cs.student_id
  WHERE cs.class_id = ? AND s.status IN ('재원','active')`;

// These two tables have a composite primary key (owner, question number). Copy the
// deployed columns, including optional metadata evidence from older/newer migrations.
async function copyQuestionRecords(db, table, key, from, to, assignmentId) {
  const columns = (await db.prepare(`PRAGMA table_info(${table})`).all()).results
    .map(row => row.name).filter(name => name !== key)
    .map(name => '"' + name.replaceAll('"', '""') + '"').join(",");
  return db.prepare(`INSERT INTO ${table} (${key},${columns})
    SELECT ?,${columns} FROM ${table} WHERE ${key}=?
    AND EXISTS (SELECT 1 FROM class_exam_assignments WHERE id=?)`).bind(to, from, assignmentId);
}

async function freezeHistoricOriginal(db, source, snapshot, id) {
  const file = snapshot.meta.sourceArchiveFile;
  if (!source.archive2_write_key || snapshot.meta.sourceKind !== "archive2-original" ||
      !isActualGradeSource({ file }) || !(await hasExamGradingSchema(db))) return [];
  const { results } = await db.prepare(`SELECT order_no,question_uid,source_archive_file,source_question_ordinal,source_fingerprint
    FROM class_exam_assignment_questions WHERE assignment_id=? AND resolution_status='VERIFIED' ORDER BY order_no`)
    .bind(source.id).all();
  const byOrder = new Map(results.map(row => [row.order_no, row]));
  const questions = snapshot.questions.map((question, i) => {
    const row = byOrder.get(i + 1);
    return { ...question, questionUid: row?.question_uid, sourceArchiveFile: row?.source_archive_file,
      sourceOrdinal: row?.source_question_ordinal, sourceFingerprint: row?.source_fingerprint };
  });
  const rubric = await prepareGradeRubric(questions, { count: Number(source.question_count), file,
    lineage: { source_assignment_id: source.id, snapshot_hash: source.archive2_snapshot_hash } });
  return issueGradePaperStatements(db, id, rubric);
}

// The caller has checked the Archive2 contract, staff role and access to the target class.
export async function issueFromHistory(env, teacher, input, targetIds, classRow) {
  const db = env.DB;
  const sourceId = input.source_assignment_id;
  const batch = input.assignment_batch_id;
  const date = input.exam_date;
  if (typeof sourceId !== "string" || !sourceId.trim() || sourceId.length > 200 ||
      !SAVED_PAPER_BATCH_ID.test(String(batch || "")) || !/^\d{4}-\d{2}-\d{2}$/.test(date))
    fail("원래 출제 번호나 새 출제일을 확인해 주세요.");
  const source = await db.prepare("SELECT * FROM class_exam_assignments WHERE id=?").bind(sourceId).first();
  if (!source) fail("원래 출제 내역을 찾을 수 없습니다.", 404);
  if (!(await canAccessClass(teacher, source.class_id, env))) fail("Forbidden", 403);
  if (isRestrictedAnswerAssignment(source))
    fail("정답·해설 숨김 출제는 이력에서 공개로 재출제하지 않습니다. 보관함에서 새로 출제하세요.", 409);
  let paper;
  try { paper = JSON.parse(source.mixed_payload_json || "null"); } catch {}
  if (!Array.isArray(paper?.questions) || !paper.questions.length ||
      paper.questions.length !== Number(source.question_count) || !paper.meta || typeof paper.meta !== "object")
    fail("이 출제에는 당시 시험지 사본이 없어 같은 시험지를 출제할 수 없습니다.", 409);
  if (paper.questions.length > 80) fail("학생 출제는 문제지당 최대 80문항입니다. 나누어 출제하세요.");
  if (source.saved_paper_id) checkTargetClassGrade(classRow);
  // Studio distributions enforce source grades. Originals and legacy unit papers
  // permit cross-grade delivery. Saved papers require an identified target grade.
  const sourceFile = String(source.archive_file || "");
  const studio = !source.saved_paper_id && source.archive2_write_key &&
    (sourceFile.startsWith("MIXED:archive2-history-studio-") ||
      (sourceFile.startsWith("MIXED:archive2-") && !sourceFile.startsWith("MIXED:archive2-history-")));
  if (studio) {
    const grades = paper.questions.map(q => {
      const file = q?.sourceArchiveFile || q?._sourceFile || q?.source_file || q?.source_archive_file;
      return canonical.resolveSnapshotSourceGrade({ preservedGrade: q?.sourceGrade || "", sourceFile: file, identitySourceFile: file }).grade;
    });
    checkTargetGrades(classRow, grades);
  }
  const qpp = Number(paper.meta.qpp || source.pdf_qpp || 4);
  if (!outputContract.supportsQpp(qpp, paper.meta.sourceKind)) fail("원래 시험지의 쪽당 문항 수를 확인할 수 없습니다.", 409);

  const classId = input.class_id;
  const writeKey = await sha256hex(JSON.stringify(["history-issue-v1", sourceId, classId, date, batch]));
  const archiveFile = "MIXED:archive2-history-" + (studio ? "studio-" : "") + writeKey;
  const selected = JSON.stringify([...targetIds].sort());
  const snapshotHash = await sha256hex(JSON.stringify([source.exam_title, source.mixed_payload_json, qpp, selected]));
  const byKey = db.prepare("SELECT * FROM class_exam_assignments WHERE archive2_write_key=?").bind(writeKey);
  function checkRetry(saved) {
    if (saved.cancelled_at) fail("이 출제는 이미 취소되었습니다.", 409);
    if (saved.archive2_snapshot_hash !== snapshotHash)
      fail("이미 저장된 출제의 대상 학생이나 시험지 구성이 다릅니다.", 409);
    return saved;
  }
  const existing = await byKey.first();
  if (existing) return checkRetry(existing);
  await validateCalculationForIssue(env, paper);
  await requireStudentAccess(teacher, targetIds, env);
  const sourceGradePaper = await gradingPaper(env, source);
  if (sourceGradePaper?.schemaRequired) fail("GRADE_SCHEMA_REQUIRED", 503);
  const id = crypto.randomUUID();
  // The INSERT checks membership in the same D1 batch that freezes the roster. A
  // concurrent retry can win the unique key, but only its own ID can write children.
  // Reports use pack_id. The legacy upsert keys on pack_id + pack_hash, so the
  // new delivery must not inherit that pair or become a target for later overwrites.
  const packColumn = Object.hasOwn(source, "pack_id") ? ",pack_id" : "";
  const visibilityChoice = Object.hasOwn(input, "student_hidden");
  const visibilityColumn = visibilityChoice ? ",student_hidden" : "";
  const visibilityParam = visibilityChoice ? ",?" : "";
  const visibilityValue = visibilityChoice ? [Number(input.student_hidden)] : [];
  const statements = [
    db.prepare(`INSERT INTO class_exam_assignments
      (id,class_id,exam_title,exam_date,question_count,archive_file,source_type,mixed_payload_json,subject,
       pdf_qpp,archive2_write_key,archive2_snapshot_hash,saved_paper_id${packColumn}${visibilityColumn})
      SELECT ?,?,exam_title,?,question_count,?,'mixed',mixed_payload_json,subject,?,?,?,saved_paper_id${packColumn}${visibilityParam}
      FROM class_exam_assignments WHERE id=? AND mixed_payload_json=?
      AND NOT EXISTS (SELECT value FROM json_each(?) EXCEPT ${activeRoster})
      ON CONFLICT(archive2_write_key) WHERE archive2_write_key IS NOT NULL DO NOTHING`)
      .bind(id, classId, date, archiveFile, qpp, writeKey, snapshotHash, ...visibilityValue, sourceId, source.mixed_payload_json, selected, classId),
    db.prepare(`INSERT INTO class_exam_assignment_recipients (assignment_id,student_id)
      SELECT ?,value FROM json_each(?) WHERE EXISTS (SELECT 1 FROM class_exam_assignments WHERE id=?)`).bind(id, selected, id),
    await copyQuestionRecords(db, "class_exam_assignment_questions", "assignment_id", sourceId, id, id),
    await copyQuestionRecords(db, "exam_blueprints", "archive_file", source.archive_file, archiveFile, id),
    // Some older snapshots predate the question bridge. Retain that uncertainty in
    // history while still delivering their complete, ordered questions and answers.
    db.prepare(`INSERT INTO class_exam_assignment_questions (assignment_id,order_no,resolution_status)
      SELECT ?,j.key+1,'UNRESOLVED' FROM class_exam_assignments a,json_each(a.mixed_payload_json,'$.questions') j
      WHERE a.id=? AND NOT EXISTS (SELECT 1 FROM class_exam_assignment_questions q
        WHERE q.assignment_id=a.id AND q.order_no=j.key+1)`).bind(id, id),
  ];
  statements.push(...(sourceGradePaper
    ? await copyGradePaperStatements(db, source, id, sourceGradePaper)
    : await freezeHistoricOriginal(db, source, paper, id)));
  if (source.saved_paper_id) {
    const context = await db.prepare("SELECT * FROM archive2_assignment_context_snapshots WHERE assignment_id=?").bind(sourceId).first();
    if (context) {
      const content = JSON.parse(context.context_json);
      content.assignment = { classId, examDate: date, targetStudentIds: [...targetIds].sort(),
        operation: "HISTORY_DISTRIBUTION", relatedAssignmentId: sourceId,
        qrTarget: { identityKind: "ASSIGNMENT_ID" }, assignmentWriteKey: writeKey };
      statements.push(db.prepare(`INSERT INTO archive2_assignment_context_snapshots
        (assignment_id,saved_paper_id,saved_paper_snapshot_hash,output_context_hash,assignment_context_hash,context_json)
        SELECT ?,?,?,?,?,? WHERE EXISTS (SELECT 1 FROM class_exam_assignments WHERE id=?)`)
        .bind(id, source.saved_paper_id, context.saved_paper_snapshot_hash, context.output_context_hash,
          await sha256hex(JSON.stringify(content.assignment)), JSON.stringify(content), id));
    }
  }
  await db.batch(statements);
  const saved = await byKey.first();
  if (!saved) fail("학생의 반 소속 또는 원래 시험지가 변경되었습니다. 다시 확인해 주세요.", 409);
  return checkRetry(saved);
}
