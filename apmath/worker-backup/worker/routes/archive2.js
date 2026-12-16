import { canAccessClass, isStaffUser } from "../helpers/foundation-db.js";
import { sha256hex } from "../helpers/admin-db.js";
import { jsonResponse } from "../helpers/response.js";
import { ensureAssignmentPdf } from "./exam-pdf.js";
import { isRestrictedAnswerAssignment } from "../helpers/assignment-answer-policy.js";
import {
  ARCHIVE2_CONTRACT,
  buildQuestionSnapshot,
  fail,
  hasQuestionBridge,
  loadQuestionHistory,
  questionInsertStatements,
  requireStudentAccess,
  uniqueIds,
  validateApprovedMixedQuestions,
  validateNormalBlueprint,
  checkTargetClassGrade,
  checkTargetGrade,
  checkTargetGrades,
  resolveSavedPaperSourceGrades,
  blueprintInsertStatements,
  validateOriginalSnapshot,
} from "../helpers/archive2-questions.js";
import {
  SAVED_PAPER_BATCH_ID,
  readAndVerifySavedSnapshot,
  resolveSavedPaperLibraryStatus,
} from "../helpers/archive-saved-papers.js";
import {
  assignmentLifecycleEventStatement,
  assignmentOperationIdentity,
  existingAssignmentLifecycleEvent,
  hasAssignmentLifecycleEvents,
} from "../helpers/archive2-assignment-lifecycle.js";
import output from "../../../../archive/archive2-output.js";
import outputContract from "../../../../archive/archive2-output-contract.js";
import { issueFromHistory } from "../helpers/archive2-history-issue.js";
import { hasExamGradingSchema } from "../helpers/exam-grading-schema.js";
import { gradingPaper } from "../helpers/exam-grading-store.js";
import { isActualGradeSource, issueGradePaperStatements, prepareGradeRubric, savedPaperGradeSource } from "../helpers/exam-grading-rubric.js";
import { validateCalculationForIssue } from "../helpers/calculation-sources.js";

async function readPayload(request) {
  if (!request.body) fail("JSON body required");
  const reader = request.body.getReader(),
    decoder = new TextDecoder();
  let bytes = 0,
    text = "";
  try {
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      bytes += value.byteLength;
      if (bytes > 3600000) {
        await reader.cancel();
        fail("payload exceeds limit", 413);
      }
      text += decoder.decode(value, { stream: true });
      if (text.length > 900000) {
        await reader.cancel();
        fail("payload exceeds 900KB", 413);
      }
    }
    return text + decoder.decode();
  } finally {
    reader.releaseLock();
  }
}

async function hasAssignmentContextSnapshots(env) {
  return Boolean(await env.DB.prepare(
    "SELECT name FROM sqlite_master WHERE type='table' AND name='archive2_assignment_context_snapshots'",
  ).first().catch(() => null));
}

// student_hidden hides the entire assignment. Never silently issue a public
// copy when a caller asks to withhold just the answers and worked solutions.
// Both issuance paths stay closed until student delivery supports that policy.
export function rejectUnsupportedAnswerVisibility(input) {
  if (!Object.hasOwn(input, "hide_answers_solutions") || input.hide_answers_solutions === false)
    return null;
  if (typeof input.hide_answers_solutions !== "boolean")
    return jsonResponse({ success: false, saved: false, code: "INVALID_ANSWER_VISIBILITY",
      error: "정답·해설 공개 설정을 확인해 주세요." }, 400);
  return jsonResponse({ success: false, saved: false, code: "ANSWER_VISIBILITY_UNAVAILABLE",
    error: "정답·해설 숨기기를 지원하지 않아 출제하지 않았습니다." }, 409);
}

export async function handleArchive2(
  request,
  env,
  teacher,
  action,
  metadataAuthority,
) {
  try {
    if (!isStaffUser(teacher)) fail("Forbidden", 403);
    if (env.ARCHIVE2_ENABLED !== "true")
      fail("Archive 2.0 server 기능이 아직 활성화되지 않았습니다.", 503);
    if (request.method !== "POST") fail("Method not allowed", 405);
    const raw = await readPayload(request);
    if (raw.length > 900000) fail("payload exceeds 900KB", 413);
    let input;
    try {
      input = JSON.parse(raw);
    } catch {
      fail("invalid JSON");
    }
    if (!input || typeof input !== "object" || Array.isArray(input))
      fail("JSON object required");
    if (action === "question-history")
      return jsonResponse(await loadQuestionHistory(env, teacher, input));
    const hasVisibilityChoice = Object.hasOwn(input, "student_hidden");
    if (hasVisibilityChoice && typeof input.student_hidden !== "boolean")
      fail("학생 공개 상태를 확인해 주세요.");
    if (hasVisibilityChoice) {
      const { results } = await env.DB.prepare("PRAGMA table_info(class_exam_assignments)").all();
      if (!results?.some(column => column.name === "student_hidden"))
        fail("학생 공개 설정을 준비 중입니다.", 503);
    }
    const savedPaperMode = action === "original" && input.saved_paper_id !== undefined;
    const assignmentOperation = String(input.assignment_operation || "");
    const addRecipientsMode = assignmentOperation === "ADD_RECIPIENTS";
    const replacementMode = assignmentOperation === "REPLACEMENT_ASSIGNMENT";
    if (assignmentOperation && !["ADD_RECIPIENTS", "REPLACEMENT_ASSIGNMENT"].includes(assignmentOperation))
      fail("invalid assignment_operation", 400);
    if (assignmentOperation && !savedPaperMode)
      fail("lifecycle operations require a Saved Paper snapshot", 409);
    if (!assignmentOperation && input.related_assignment_id)
      fail("related_assignment_id requires an explicit Assignment operation", 400);
    if (!["studio", "original"].includes(action)) fail("Not found", 404);
    const original = action === "original" && !savedPaperMode;
    if (!(await hasQuestionBridge(env)))
      fail("Archive 2.0 migration required", 503);
    if (input.contract_version !== ARCHIVE2_CONTRACT)
      fail("contract_version mismatch");
    if (
      typeof input.class_id !== "string" ||
      !(await canAccessClass(teacher, input.class_id, env))
    )
      fail("Forbidden", 403);
    const classRow = await env.DB.prepare("SELECT * FROM classes WHERE id = ?")
      .bind(input.class_id)
      .first();
    if (!classRow) fail("class not found", 404);
    const visibilityError = rejectUnsupportedAnswerVisibility(input);
    if (visibilityError) return visibilityError;
    const targetIds = uniqueIds(input.student_ids);
    if (!targetIds.length) fail("출제 대상 학생을 선택하세요.");
    if (input.source_assignment_id !== undefined) {
      if (action !== "original" || savedPaperMode || assignmentOperation)
        fail("원래 출제 번호와 다른 출제 방식을 함께 사용할 수 없습니다.");
      const saved = await issueFromHistory(env, teacher, input, targetIds, classRow);
      let assignment;
      try {
        assignment = await ensureAssignmentPdf(env, saved);
      } catch {
        // Even an early PDF failure must return the committed delivery for PDF-only retry.
        assignment = { ...saved, pdf_status: "failed", pdf_error: "PDF 준비가 완료되지 않았습니다." };
      }
      const gradePaper = await gradingPaper(env, assignment);
      if (gradePaper) assignment.grading = gradePaper;
      const ready = assignment.pdf_status === "ready";
      return jsonResponse({ success: ready, saved: true, assignment,
        error: ready ? undefined : assignment.pdf_error || "PDF 준비가 완료되지 않았습니다." }, ready ? 200 : 502);
    }
    const roster =
      (
        await env.DB.prepare(
          "SELECT cs.student_id FROM class_students cs JOIN students s ON s.id = cs.student_id WHERE cs.class_id = ? AND s.status IN ('재원','active')",
        )
          .bind(input.class_id)
          .all()
      ).results || [];
    const rosterIds = [...new Set(roster.map((r) => r.student_id))];
    const date = String(input.exam_date || "");
    let savedPaper = null;
    let savedSnapshot = null;
    let relatedAssignment = null;
    let assignmentBatchId = "";
    let title = String(input.exam_title || "").trim();
    let file = String(input.archive_file || "").trim();
    if (savedPaperMode) {
      if (input.contract_version !== ARCHIVE2_CONTRACT)
        fail("contract_version mismatch");
      const paperId = String(input.saved_paper_id || "");
      assignmentBatchId = String(input.assignment_batch_id || "");
      if (!SAVED_PAPER_BATCH_ID.test(paperId) || !SAVED_PAPER_BATCH_ID.test(assignmentBatchId))
        fail("저장본 출제 ID가 올바르지 않습니다.", 400);
      const assignmentColumns = await env.DB.prepare("PRAGMA table_info(class_exam_assignments)").all();
      if (!(assignmentColumns.results || []).some((column) => column.name === "saved_paper_id"))
        fail("저장본 출제 migration이 적용되지 않았습니다.", 503);
      const libraryTable = await env.DB.prepare(
        "SELECT name FROM sqlite_master WHERE type='table' AND name='archive_saved_paper_library_metadata'",
      ).first();
      if (!libraryTable) fail("Paper Lifecycle library metadata migration is required", 503);
      if (!(await hasAssignmentContextSnapshots(env)))
        fail("Paper Lifecycle Assignment context migration is required", 503);
      savedPaper = await env.DB.prepare(
        "SELECT * FROM archive_saved_papers WHERE id=? AND owner_teacher_id=? LIMIT 1",
      ).bind(paperId, teacher.id).first();
      if (!savedPaper) fail("저장한 시험지를 찾을 수 없습니다.", 404);
      const libraryMetadata = await env.DB.prepare(
        "SELECT * FROM archive_saved_paper_library_metadata WHERE saved_paper_id=? AND owner_teacher_id=? LIMIT 1",
      ).bind(paperId, teacher.id).first();
      if (resolveSavedPaperLibraryStatus(savedPaper, libraryMetadata) === "TRASHED")
        fail("저장한 시험지를 찾을 수 없습니다.", 404);
      savedSnapshot = await readAndVerifySavedSnapshot(savedPaper);
      if (savedSnapshot.questions.length !== Number(savedPaper.question_count))
        fail("저장한 시험지 문항 수가 일치하지 않습니다.", 409);
      const savedSourceGrades = await resolveSavedPaperSourceGrades(env, savedSnapshot.questions);
      const targetGrade = checkTargetClassGrade(classRow);
      if (savedSnapshot.meta?.sourceKind === "calculation-practice-v1" &&
          (savedSourceGrades.length !== 1 || savedSourceGrades[0] !== targetGrade))
        fail("계산력 문제지와 반의 학년이 일치하지 않습니다.", 409);
      title = savedPaper.title;
      file = `MIXED:archive2-saved-${paperId}-${assignmentBatchId}`;
      if (assignmentOperation) {
        if (!(await hasAssignmentLifecycleEvents(env)))
          fail("Assignment lifecycle migration is required", 503);
        const relatedId = String(input.related_assignment_id || "");
        if (!SAVED_PAPER_BATCH_ID.test(relatedId))
          fail("related_assignment_id must be an Assignment UUID", 400);
        relatedAssignment = await env.DB.prepare(
          "SELECT * FROM class_exam_assignments WHERE id=? LIMIT 1",
        ).bind(relatedId).first();
        if (!relatedAssignment) fail("원본 Assignment를 찾을 수 없습니다.", 404);
        if (!(await canAccessClass(teacher, relatedAssignment.class_id, env)))
          fail("Forbidden", 403);
        if (isRestrictedAnswerAssignment(relatedAssignment))
          fail("정답·해설 숨김 출제는 학생 추가나 대체 출제로 바꿀 수 없습니다. 보관함에서 새로 출제하세요.", 409);
        if (addRecipientsMode) {
          if (String(relatedAssignment.saved_paper_id || "") !== paperId)
            fail("ADD_RECIPIENTS must reuse the original Saved Paper identity", 409);
          file = `MIXED:archive2-add-recipients-${relatedId}-${assignmentBatchId}`;
        } else {
          if (!relatedAssignment.saved_paper_id || String(relatedAssignment.saved_paper_id) === paperId)
            fail("REPLACEMENT_ASSIGNMENT requires a new Saved Paper", 409);
          const parentPaper = await env.DB.prepare(
            "SELECT snapshot_hash FROM archive_saved_papers WHERE id=? AND owner_teacher_id=? LIMIT 1",
          ).bind(relatedAssignment.saved_paper_id, teacher.id).first();
          const lineage = await env.DB.prepare(
            "SELECT * FROM archive_saved_paper_lineage WHERE child_saved_paper_id=? LIMIT 1",
          ).bind(paperId).first();
          if (!parentPaper || lineage?.parent_kind !== "SAVED_PAPER" ||
              lineage.parent_id !== relatedAssignment.saved_paper_id ||
              String(lineage.parent_snapshot_hash || "").toLowerCase() !== String(parentPaper.snapshot_hash || "").toLowerCase() ||
              !["REVISION", "FORK"].includes(lineage.derivation_type))
            fail("대체 배포 시험지는 원본 Saved Paper의 새 revision이어야 합니다.", 409);
          file = `MIXED:archive2-replacement-${relatedId}-${paperId}-${assignmentBatchId}`;
        }
      }
    }
    if (
      !title ||
      title.length > 150 ||
      !/^\d{4}-\d{2}-\d{2}$/.test(date) ||
      !file ||
      file.length > 500
    )
      fail("invalid assignment fields");
    const existingRows =
      (
        await env.DB.prepare(
          "SELECT * FROM class_exam_assignments WHERE class_id = ? AND exam_date = ? AND archive_file = ?",
        )
          .bind(input.class_id, date, file)
          .all()
      ).results || [];
    if (existingRows.length > 1)
      fail(
        "기존 배부 identity가 중복되어 있습니다. reconciliation이 필요합니다.",
        409,
      );
    const existing = existingRows[0];
    if (isRestrictedAnswerAssignment(existing))
      fail("이 요청은 정답·해설 숨김 상태로 이미 출제되었습니다. 공개 출제로 다시 저장하지 않습니다.", 409);
    if (!existing && savedPaperMode) await validateCalculationForIssue(env, savedSnapshot);
    if (addRecipientsMode && relatedAssignment.cancelled_at && !existing)
      fail("취소된 Assignment에 학생을 추가할 수 없습니다.", 409);
    const savedRows = existing
      ? (
          await env.DB.prepare(
            "SELECT order_no,question_uid,source_archive_file,source_question_no,source_question_ordinal,source_fingerprint,standard_unit_key,difficulty_at_assignment,metadata_revision,metadata_hash,metadata_json,resolution_status FROM class_exam_assignment_questions WHERE assignment_id=? ORDER BY order_no",
          )
            .bind(existing.id)
            .all()
        ).results || []
      : [];
    let savedPayload = null;
    if (existing?.mixed_payload_json) {
      try {
        savedPayload = JSON.parse(existing.mixed_payload_json);
      } catch {
        fail("저장된 시험지 정보를 확인할 수 없습니다.", 409);
      }
    }
    if (existing?.cancelled_at)
      fail("취소된 Assignment는 RETRY로 다시 배포할 수 없습니다.", 409);
    const recipients = existing
      ? (
          await env.DB.prepare(
            "SELECT r.student_id, x.student_id AS excluded_student_id, x.reason AS exclusion_reason FROM class_exam_assignment_recipients r LEFT JOIN class_exam_assignment_exclusions x ON x.assignment_id=r.assignment_id AND x.student_id=r.student_id WHERE r.assignment_id=?",
          )
            .bind(existing.id)
            .all()
        ).results || []
      : [];
    const initialTargetIds = recipients
      .filter(row => row.exclusion_reason !== "archive2_target")
      .map(row => row.student_id);
    if (existing && (
      initialTargetIds.length !== targetIds.length ||
      targetIds.some(id => !initialTargetIds.includes(id))
    )) fail("기존 Assignment의 고정 roster는 변경할 수 없습니다. 학생 추가는 ADD_RECIPIENTS로 요청하세요.", 409);
    const newTargetIds = existing ? [] : targetIds;
    if (newTargetIds.some((id) => !rosterIds.includes(id)))
      fail("대상 학생의 반 소속 또는 재원 상태가 변경되었습니다.", 409);
    if (newTargetIds.length)
      await requireStudentAccess(teacher, newTargetIds, env);
    if (addRecipientsMode) {
      const parentRecipients = (await env.DB.prepare(
        "SELECT r.student_id,x.student_id AS excluded_student_id,x.reason AS exclusion_reason FROM class_exam_assignment_recipients r LEFT JOIN class_exam_assignment_exclusions x ON x.assignment_id=r.assignment_id AND x.student_id=r.student_id WHERE r.assignment_id=?",
      ).bind(relatedAssignment.id).all()).results || [];
      const previouslyAssignedOrManuallyExcluded = new Set(parentRecipients
        .filter(row => row.exclusion_reason !== "archive2_target")
        .map(row => row.student_id));
      if (targetIds.some(id => previouslyAssignedOrManuallyExcluded.has(id)))
        fail("기존 또는 수동 제외 학생은 ADD_RECIPIENTS로 우회할 수 없습니다. 필요하면 RESTORE를 사용하세요.", 409);
    }
    let payload = null,
      questions,
      meta,
      canonicalAuthority = null,
      canonicalProjectionVersion = null,
      gradeSource = null;
    if (savedPaperMode) {
      payload = { questions: savedSnapshot.questions, meta: savedSnapshot.meta };
      questions = savedSnapshot.questions;
      meta = savedSnapshot.meta;
      if (!existing) {
        gradeSource = await savedPaperGradeSource(env, savedSnapshot);
        if (gradeSource) {
          if (!(await hasExamGradingSchema(env.DB))) fail("GRADE_SCHEMA_REQUIRED", 503);
          payload.meta = { ...meta, actual100: true, sourceArchiveFile: gradeSource.file };
        }
      } else if (savedPayload?.meta?.actual100 === true) {
        payload.meta = { ...meta, actual100: true, sourceArchiveFile: savedPayload.meta.sourceArchiveFile };
      }
    } else if (original) {
      if (!file.startsWith("exams/") || file.includes(".."))
        fail("원본 경로가 올바르지 않습니다.");
      payload = input.original_payload_json;
      if (!payload || !Array.isArray(payload.questions))
        fail("원본 문항이 필요합니다.");
      payload = {
        questions: payload.questions,
        meta: {
          sourceKind: "archive2-original",
          sourceArchiveFile: file.replace(/^exams\//, ""),
          identityTitle: String(payload.meta?.identityTitle || ""),
          printHeaderOptions: output.normalize(
            payload.meta?.printHeaderOptions,
            title,
          ),
          includeQr: payload.meta?.includeQr === true,
          qpp: Number(input.pdf_qpp || 4),
        },
      };
      if (!existing) {
        const verified = await validateOriginalSnapshot(env, payload, input);
        questions = verified.questions;
        canonicalAuthority = verified.canonicalAuthority;
        canonicalProjectionVersion = verified.projectionVersion || null;
        payload.meta.identityTitle = verified.exam.identityTitle;
        if (isActualGradeSource(verified.exam)) {
          if (!(await hasExamGradingSchema(env.DB)))
            fail("GRADE_SCHEMA_REQUIRED", 503);
          payload.meta.actual100 = true;
          gradeSource = {
            count: Number(input.question_count), file: verified.exam.file, sourceHash: verified.sourceHash,
            lineage: { projection_version: canonicalProjectionVersion },
          };
        }
      } else {
        payload.meta.identityTitle = savedPayload?.meta?.identityTitle || "";
        if (savedPayload?.meta?.actual100 === true) payload.meta.actual100 = true;
      }
      meta = {};
    } else if (file.startsWith("MIXED:")) {
      if (!file.startsWith("MIXED:archive2-"))
        fail("Archive 2.0 snapshot key required");
      try {
        payload =
          typeof input.mixed_payload_json === "string"
            ? JSON.parse(input.mixed_payload_json)
            : input.mixed_payload_json;
      } catch {
        fail("invalid mixed payload");
      }
      questions = payload?.questions;
      meta = payload?.meta || {};
      if (JSON.stringify(payload || {}).length > 900000)
        fail("mixed payload exceeds 900KB", 413);
      if (!existing) {
        const verified = await validateApprovedMixedQuestions(env, questions, input);
        canonicalAuthority = verified.canonicalAuthority;
        canonicalProjectionVersion = verified.indexVersion || null;
        checkTargetGrades(classRow, verified.sourceGrades);
      }
    } else {
      if (!file.startsWith("exams/") || file.includes(".."))
        fail("normalized archive_file required");
      const result = await env.DB.prepare(
        "SELECT * FROM exam_blueprints WHERE archive_file = ? ORDER BY source_question_ordinal",
      )
        .bind(file)
        .all();
      questions = (result.results || []).map((q) => ({
        ...q,
        sourceArchiveFile: file,
        sourceQuestionNo: q.question_no,
      }));
      meta = { questionUids: input.question_uids };
      const verified = await validateNormalBlueprint(env, questions, input);
      canonicalAuthority = verified.canonicalAuthority;
      canonicalProjectionVersion = verified.projectionVersion || null;
      if (!existing) checkTargetGrade(classRow, verified.grade);
    }
    const rows = existing
      ? savedRows
      : savedPaperMode
        ? savedSnapshot.bridgeRows
        : await buildQuestionSnapshot(input, questions, meta, {
            legacy: original,
            canonicalAuthority,
            projectionVersion: canonicalProjectionVersion,
            metadataAuthority,
          });
    const expectedQuestionCount = Number(savedPaperMode ? savedPaper.question_count : input.question_count);
    if (!rows?.length || rows.length !== expectedQuestionCount)
      fail("저장된 원본 문항 정보를 확인할 수 없습니다.", 409);
    if (original) payload.meta.questionUids = rows.map((r) => r.question_uid);
    if (rows.length > 80)
      fail("학생 출제는 문제지당 최대 80문항입니다. 나누어 출제하세요.");
    const qpp = Number(savedPaperMode ? savedSnapshot.meta.qpp : input.pdf_qpp || 4);
    if (!outputContract.supportsQpp(qpp, savedSnapshot?.meta?.sourceKind)) fail("invalid pdf_qpp");
    const writeKey = await sha256hex(
      JSON.stringify([input.class_id, date, file]),
    );
    const contentSnapshot = JSON.stringify([title, file, qpp, payload, rows]);
    // Older hashes included student IDs and are protected by the immutable
    // snapshot trigger. Compare persisted content and retain those hashes so
    // already issued exams need no migration or recreation.
    const snapshotHash =
      existing?.archive2_snapshot_hash || (await sha256hex(contentSnapshot));
    if (
      existing &&
      (existing.archive2_write_key !== writeKey ||
        !existing.archive2_snapshot_hash ||
        JSON.stringify([
          existing.exam_title,
          existing.archive_file,
          Number(existing.pdf_qpp || 4),
          savedPayload,
          savedRows,
        ]) !== contentSnapshot)
    )
      fail("이미 배부된 시험입니다. 수정본은 새 문제지로 출제하세요.", 409);
    if (newTargetIds.length) {
      const history = original || savedPaperMode
        ? { union_question_uids: [], coverage: {} }
        : await loadQuestionHistory(env, teacher, {
            student_ids: newTargetIds,
            candidate_question_uids: rows.map((r) => r.question_uid),
            history_mode: input.history_mode || "all",
            recent_days: input.recent_days,
          });
      if (history.union_question_uids.length)
        fail(
          "선택 학생의 출제 이력이 변경되었습니다. 중복 문항을 교체하세요.",
          409,
        );
      if (
        (history.coverage.legacy_inferred || history.coverage.unresolved) &&
        input.acknowledge_incomplete_history !== true
      )
        fail("추정·미복원 이력 안내를 확인하세요.", 409);
    }
    const assignmentId = existing?.id || crypto.randomUUID();
    const selectId = "SELECT id FROM class_exam_assignments WHERE archive2_write_key = ?";
    let assignmentContext = null;
    let assignmentContextStatement = null;
    if (savedPaperMode) {
      const outputContext = {
        contractVersion: "archive2-output-envelope-v1",
        defaultMode: "exam",
        availableModes: ["exam", "sol", "ans"],
        qpp,
        includeQr: savedSnapshot.meta.includeQr === true,
        printHeaderOptions: savedSnapshot.meta.printHeaderOptions || {},
      };
      const deliveryContext = {
        classId: input.class_id,
        examDate: date,
        targetStudentIds: [...targetIds].sort(),
        operation: assignmentOperation || "INITIAL_DISTRIBUTION",
        relatedAssignmentId: relatedAssignment?.id || null,
        qrTarget: { identityKind: "ASSIGNMENT_ID" },
        assignmentWriteKey: writeKey,
      };
      const contextJson = JSON.stringify({
        schemaVersion: "archive2-assignment-context-v1",
        content: {
          sourceKind: "saved-paper",
          savedPaperId: savedPaper.id,
          snapshotHash: savedPaper.snapshot_hash,
        },
        output: outputContext,
        assignment: deliveryContext,
      });
      assignmentContext = {
        savedPaperId: savedPaper.id,
        savedPaperSnapshotHash: savedPaper.snapshot_hash,
        outputContextHash: await sha256hex(JSON.stringify(outputContext)),
        assignmentContextHash: await sha256hex(JSON.stringify(deliveryContext)),
        contextJson,
      };
      assignmentContextStatement = env.DB.prepare(`
        INSERT OR IGNORE INTO archive2_assignment_context_snapshots
          (assignment_id,saved_paper_id,saved_paper_snapshot_hash,output_context_hash,assignment_context_hash,context_json)
        SELECT a.id,?,?,?,?,?
        FROM class_exam_assignments a
        WHERE a.archive2_write_key=? AND a.saved_paper_id=?
      `).bind(
        assignmentContext.savedPaperId,
        assignmentContext.savedPaperSnapshotHash,
        assignmentContext.outputContextHash,
        assignmentContext.assignmentContextHash,
        assignmentContext.contextJson,
        writeKey,
        savedPaper.id,
      );
    }
    const assignmentContextGate = savedPaperMode
      ? `AND EXISTS (SELECT 1 FROM archive2_assignment_context_snapshots cx WHERE cx.assignment_id=(${selectId}) AND cx.assignment_context_hash=?)`
      : "";
    const assignmentContextGateParams = savedPaperMode
      ? [writeKey, assignmentContext.assignmentContextHash]
      : [];
    let lifecycleEventStatement = null;
    if (assignmentOperation) {
      const event = {
        assignment_id: assignmentId,
        related_assignment_id: relatedAssignment.id,
        saved_paper_id: savedPaper.id,
        student_id: null,
        actor_teacher_id: teacher.id,
        operation: assignmentOperation,
        operation_identity: assignmentOperationIdentity(
          assignmentOperation,
          relatedAssignment.id,
          assignmentBatchId,
        ),
        metadata: {
          assignment_batch_id: assignmentBatchId,
          parent_saved_paper_id: relatedAssignment.saved_paper_id,
          student_ids: [...targetIds].sort(),
        },
      };
      const priorEvent = await existingAssignmentLifecycleEvent(env, event);
      if (priorEvent && priorEvent.assignment_id !== assignmentId)
        fail("operation_identity is already attached to another Assignment", 409);
      if (!priorEvent) lifecycleEventStatement = assignmentLifecycleEventStatement(env, event);
    }
    const assignmentValues = [
      assignmentId,
      input.class_id,
      title,
      date,
      rows.length,
      file,
      file.startsWith("MIXED:") ? "mixed" : "archive",
      payload ? JSON.stringify(payload) : "",
      String(savedPaperMode ? savedPaper.subject || "" : input.subject || ""),
      qpp,
      writeKey,
      snapshotHash,
    ];
    const visibilityColumn = hasVisibilityChoice ? ",student_hidden" : "";
    const visibilityParam = hasVisibilityChoice ? ",?" : "";
    const visibilityValue = hasVisibilityChoice ? [Number(input.student_hidden)] : [];
    const insert = savedPaperMode
      ? env.DB.prepare(`
          INSERT INTO class_exam_assignments
          (id,class_id,exam_title,exam_date,question_count,archive_file,source_type,mixed_payload_json,subject,pdf_qpp,archive2_write_key,archive2_snapshot_hash,saved_paper_id${visibilityColumn})
          SELECT ?,?,?,?,?,?,?,?,?,?,?,?,?${visibilityParam}
          WHERE EXISTS (
            SELECT 1 FROM archive_saved_papers
            WHERE id=? AND owner_teacher_id=? AND deleted_at IS NULL AND snapshot_hash=?
          )
          AND NOT EXISTS (
            SELECT 1 FROM archive_saved_paper_library_metadata
            WHERE saved_paper_id=? AND owner_teacher_id=? AND status='TRASHED'
          )
          ON CONFLICT(archive2_write_key) WHERE archive2_write_key IS NOT NULL
          DO UPDATE SET archive2_snapshot_hash = excluded.archive2_snapshot_hash
        `).bind(...assignmentValues, savedPaper.id, ...visibilityValue, savedPaper.id, teacher.id, savedPaper.snapshot_hash, savedPaper.id, teacher.id)
      : env.DB.prepare(`
          INSERT INTO class_exam_assignments
          (id,class_id,exam_title,exam_date,question_count,archive_file,source_type,mixed_payload_json,subject,pdf_qpp,archive2_write_key,archive2_snapshot_hash${visibilityColumn})
          VALUES (?,?,?,?,?,?,?,?,?,?,?,?${visibilityParam})
          ON CONFLICT(archive2_write_key) WHERE archive2_write_key IS NOT NULL
          DO UPDATE SET archive2_snapshot_hash = excluded.archive2_snapshot_hash
        `).bind(...assignmentValues, ...visibilityValue);
    const statements = [insert];
    if (gradeSource) {
      const verifiedMarks = questions.map((question, i) => ({
        ...question, questionUid: rows[i].resolution_status === "VERIFIED" ? rows[i].question_uid : null,
      }));
      const rubric = await prepareGradeRubric(verifiedMarks, gradeSource);
      statements.push(...issueGradePaperStatements(env.DB, assignmentId, rubric));
    }
    if (assignmentContextStatement) statements.push(assignmentContextStatement);
    if (lifecycleEventStatement) statements.push(lifecycleEventStatement);
    if (payload && !original)
      statements.push(
        env.DB.prepare(
          `INSERT INTO class_exam_assignment_questions (assignment_id,order_no,resolution_status)
      SELECT (${selectId}),0,'UNRESOLVED' WHERE EXISTS (SELECT 1 FROM class_exam_assignments WHERE archive_file=? AND archive2_write_key IS NOT ? AND mixed_payload_json IS NOT ?)`,
        ).bind(writeKey, file, writeKey, JSON.stringify(payload)),
      );
    const effectiveHistoryMode = savedPaperMode ? "off" : input.history_mode || "all";
    if (newTargetIds.length && !original && effectiveHistoryMode !== "off") {
      // Recheck inside the same D1 transaction: another assignment may have
      // committed after the preflight history response.
      statements.push(
        env.DB.prepare(
          `INSERT INTO class_exam_assignment_questions (assignment_id, order_no, resolution_status)
        SELECT (${selectId}), 0, 'UNRESOLVED' WHERE EXISTS (
          SELECT 1 FROM class_exam_assignment_recipients r
          JOIN class_exam_assignments a ON a.id = r.assignment_id
          JOIN class_exam_assignment_questions q ON q.assignment_id = a.id
          LEFT JOIN class_exam_assignment_exclusions x ON x.assignment_id = a.id AND x.student_id = r.student_id
          WHERE r.student_id IN (SELECT value FROM json_each(?)) AND x.student_id IS NULL
            AND q.question_uid IN (SELECT value FROM json_each(?)) AND a.archive2_write_key IS NOT ?
            ${effectiveHistoryMode === "recent" ? "AND a.exam_date >= date('now', '+9 hours', ?)" : ""}
        )`,
        ).bind(
          writeKey,
          JSON.stringify(newTargetIds),
          JSON.stringify(rows.map((r) => r.question_uid)),
          writeKey,
          ...(effectiveHistoryMode === "recent"
            ? ["-" + Number(input.recent_days) + " days"]
            : []),
        ),
      );
    }
    // Freeze the initial roster only. Retry never adds newly enrolled students.
    if (!existing)
      statements.push(
        env.DB.prepare(
          `INSERT OR IGNORE INTO class_exam_assignment_recipients
      (assignment_id,student_id) SELECT (${selectId}), value FROM json_each(?) WHERE (${selectId}) = ?
       AND EXISTS (SELECT 1 FROM students s WHERE s.id = value AND s.status IN ('재원','active'))
       ${assignmentContextGate}`,
        ).bind(writeKey, JSON.stringify(rosterIds), writeKey, assignmentId, ...assignmentContextGateParams),
      );
    if (!existing)
      statements.push(
        env.DB.prepare(
          `INSERT OR IGNORE INTO class_exam_assignment_exclusions
      (assignment_id,student_id,reason) SELECT (${selectId}), value, 'archive2_target' FROM json_each(?) WHERE (${selectId}) = ?
       AND EXISTS (SELECT 1 FROM students s WHERE s.id = value AND s.status IN ('재원','active'))
       ${assignmentContextGate}`,
        ).bind(
          writeKey,
          JSON.stringify(rosterIds.filter((id) => !targetIds.includes(id))),
          writeKey,
          assignmentId,
        ...assignmentContextGateParams,
        ),
      );
    // Apply the explicit selection after the initial exclusions. This also
    // handles concurrent first writes selecting different students of one exam.
    statements.push(
      env.DB.prepare(
        `DELETE FROM class_exam_assignment_exclusions WHERE assignment_id=(${selectId})
         AND student_id IN (SELECT value FROM json_each(?)) ${assignmentContextGate}`,
      ).bind(writeKey, JSON.stringify(newTargetIds), ...assignmentContextGateParams),
    );
    statements.push(
      ...questionInsertStatements(env, selectId, [writeKey], rows),
    );
    if (payload && questions)
      statements.push(
        ...(await blueprintInsertStatements(
          env,
          file,
          questions,
          metadataAuthority,
          {
            original,
            canonicalAuthority,
            projectionVersion: canonicalProjectionVersion,
            ...(savedPaperMode ? { assignmentGuard: { writeKey } } : {}),
          },
        )),
      );
    await env.DB.batch(statements);
    let assignment = await env.DB.prepare(selectId).bind(writeKey).first();
    if (!assignment && savedPaperMode)
      fail("저장본이 삭제되었거나 출제 저장을 완료하지 못했습니다.", 404);
    if (!assignment)
      fail("저장본이 삭제되었거나 출제 저장을 완료하지 못했습니다.", savedPaperMode ? 404 : 500);
    assignment = await env.DB.prepare(
      "SELECT * FROM class_exam_assignments WHERE id = ?",
    )
      .bind(assignment.id)
      .first();
    if (savedPaperMode) {
      const storedContext = await env.DB.prepare(
        "SELECT * FROM archive2_assignment_context_snapshots WHERE assignment_id=? LIMIT 1",
      ).bind(assignment.id).first();
      if (!storedContext)
        fail("Saved Paper Assignment context snapshot was not committed", 500);
      if (storedContext.saved_paper_id !== assignmentContext.savedPaperId ||
          storedContext.saved_paper_snapshot_hash !== assignmentContext.savedPaperSnapshotHash ||
          storedContext.output_context_hash !== assignmentContext.outputContextHash ||
          storedContext.assignment_context_hash !== assignmentContext.assignmentContextHash ||
          storedContext.context_json !== assignmentContext.contextJson)
        fail("Assignment context identity conflict", 409);
    }
    const actualRows =
      (
        await env.DB.prepare(
          "SELECT question_uid FROM class_exam_assignment_questions WHERE assignment_id = ? ORDER BY order_no",
        )
          .bind(assignment.id)
          .all()
      ).results || [];
    if (
      JSON.stringify(actualRows.map((r) => r.question_uid)) !==
      JSON.stringify(rows.map((r) => r.question_uid))
    )
      fail("persisted question parity failure", 500);
    // Existing PDF/R2 pipeline remains the artifact authority. A failed artifact
    // does not conceal the committed assignment or prevent idempotent retry.
    try {
      assignment = await ensureAssignmentPdf(env, assignment);
    } catch {
      assignment = { ...assignment, pdf_status: "failed", pdf_error: "PDF 준비가 완료되지 않았습니다." };
    }
    const gradePaper = (original || (savedPaperMode && payload.meta.actual100 === true))
      ? await gradingPaper(env, assignment) : null;
    if (gradePaper) assignment.grading = gradePaper;
    return jsonResponse(
      {
        success: assignment.pdf_status === "ready",
        saved: true,
        assignment,
        question_uids: actualRows.map((r) => r.question_uid),
        error:
          assignment.pdf_status === "ready"
            ? undefined
            : assignment.pdf_error || "PDF 준비가 완료되지 않았습니다.",
      },
      assignment.pdf_status === "ready" ? 200 : 502,
    );
  } catch (error) {
    return jsonResponse(
      {
        success: false,
        ...(error.message === "GRADE_SCHEMA_REQUIRED" ? { code: error.message } : {}),
        error: /CHECK constraint/.test(error.message)
          ? "동시에 등록된 출제 이력과 충돌합니다. 다시 검증하세요."
          : error.message,
      },
      error.status ||
        (/SNAPSHOT_CONFLICT|UNIQUE constraint|CHECK constraint/.test(
          error.message,
        )
          ? 409
          : 500),
    );
  }
}
