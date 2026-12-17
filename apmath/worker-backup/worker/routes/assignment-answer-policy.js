import { sha256hex } from '../helpers/admin-db.js';
import { canAccessClass, isAdminUser, isStaffUser } from '../helpers/foundation-db.js';
import {
  ARCHIVE2_CONTRACT, checkTargetGrades, resolveSavedPaperSourceGrades, uniqueIds,
} from '../helpers/archive2-questions.js';
import {
  SAVED_PAPER_BATCH_ID, readAndVerifySavedSnapshot, resolveSavedPaperLibraryStatus,
} from '../helpers/archive-saved-papers.js';
import {
  ANSWER_POLICY_TABLE, RESTRICTED_ANSWER_SOURCE, studentAssignmentPayload, answerPolicyError, answerPolicySchemaReady,
  commitAnswerRelease, isRestrictedAnswerAssignment, projectAnswerVisibilitySnapshot, releaseScope,
} from '../helpers/assignment-answer-policy.js';
import { jsonResponse } from '../helpers/response.js';

const issuePath = 'assignment-answer-policy-v1';
const unavailableCode = 'ANSWER_VISIBILITY_UNAVAILABLE';
const unavailable = () => answerPolicyError(unavailableCode, 503,
  '정답·해설 숨김 출제를 사용할 수 없습니다. 공개 출제로 바꾸지 않았습니다.');
const notFound = () => answerPolicyError('NOT_FOUND', 404, '이 출제의 정답·해설 공개 정보를 찾을 수 없습니다.');
const forbidden = () => answerPolicyError('FORBIDDEN', 403, '담당 반의 출제만 변경할 수 있습니다.');

function answerJson(body, status = 200) {
  const response = jsonResponse(body, status);
  response.headers.set('Cache-Control', 'no-store');
  return response;
}

async function requestBody(request) {
  const limit = 48_000;
  const reader = request.body?.getReader();
  const decoder = new TextDecoder();
  let bytes = 0, text = '';
  if (!reader) throw answerPolicyError('INVALID_REQUEST', 400, '요청 내용을 확인해 주세요.');
  try {
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      bytes += value.byteLength;
      if (bytes > limit) {
        await reader.cancel();
        throw answerPolicyError('REQUEST_TOO_LARGE', 413, '요청이 너무 큽니다.');
      }
      text += decoder.decode(value, { stream: true });
    }
    let input;
    try { input = JSON.parse(text + decoder.decode()); } catch {}
    if (!input || typeof input !== 'object' || Array.isArray(input))
      throw answerPolicyError('INVALID_REQUEST', 400, '요청 내용을 확인해 주세요.');
    return input;
  } finally {
    reader.releaseLock();
  }
}

function issueEnabled(env, ready) {
  // Deployment safety: a rollback or absent migration cannot turn this into
  // a public write. Turning off new issues does not strand existing releases.
  return ready && env.ARCHIVE2_ENABLED === 'true' && env.ASSIGNMENT_ANSWER_POLICY_V1_ENABLED === 'true';
}

function issueReceipt(assignment, ids, releasedAt) {
  return answerJson({ success: true, saved: true, assignment: {
    id: assignment.id,
    class_id: assignment.class_id,
    exam_title: assignment.exam_title,
    exam_date: assignment.exam_date,
    saved_paper_id: assignment.saved_paper_id,
    source_type: RESTRICTED_ANSWER_SOURCE,
    student_hidden: false,
    hide_answers_solutions: true,
    answer_visibility: releasedAt ? 'released' : 'withheld',
    student_ids: ids,
    question_count: assignment.question_count,
    pdf_ready: false,
  } });
}

async function loadRestrictedPaper(env, teacher, paperId) {
  const db = env.DB;
  const saved = await db.prepare('SELECT * FROM archive_saved_papers WHERE id=? AND owner_teacher_id=?')
    .bind(paperId, teacher.id).first();
  const library = await db.prepare('SELECT status FROM archive_saved_paper_library_metadata WHERE saved_paper_id=? AND owner_teacher_id=?')
    .bind(paperId, teacher.id).first();
  if (!saved || resolveSavedPaperLibraryStatus(saved, library) === 'TRASHED')
    throw answerPolicyError('SAVED_PAPER_NOT_FOUND', 404, '보관함의 문제지를 찾을 수 없습니다.');
  const snapshot = await readAndVerifySavedSnapshot(saved);
  const sourceGrades = await resolveSavedPaperSourceGrades(env, snapshot.questions);
  // A whole original in natural order can be actual100. Do not silently
  // change its grading mode or let a source-based rubric rehydrate answers.
  const bridge = snapshot.bridgeRows;
  const firstFile = String(bridge[0]?.source_archive_file || '').replace(/^exams\//, '');
  if (firstFile.startsWith('original/') && bridge.every((row, i) =>
    String(row.source_archive_file || '').replace(/^exams\//, '') === firstFile &&
    Number(row.source_question_ordinal) === i + 1))
    throw answerPolicyError('UNSUPPORTED_RESTRICTED_SOURCE', 409,
      '정답·해설 숨기기는 배점형 원본 문제지를 아직 지원하지 않습니다. 출제하지 않았습니다.');
  const { examOnly, afterRelease } = projectAnswerVisibilitySnapshot(snapshot, saved.title);
  const expectedProjection = { source_type: RESTRICTED_ANSWER_SOURCE, question_count: saved.question_count };
  if (!studentAssignmentPayload(expectedProjection, examOnly, false) || !studentAssignmentPayload(expectedProjection, afterRelease, true))
    throw answerPolicyError('UNSUPPORTED_RESTRICTED_SOURCE', 409,
      '학생이 열 수 있는 문제지 형식이 아닙니다. 출제하지 않았습니다.');
  return { saved, snapshot, bridge, examOnly, afterRelease, sourceGrades };
}

async function checkSavedPaperEligibility(env, teacher, request) {
  const paperId = new URL(request.url).searchParams.get('saved_paper_id');
  if (typeof paperId !== 'string' || !SAVED_PAPER_BATCH_ID.test(paperId))
    throw answerPolicyError('INVALID_REQUEST', 400, '보관함 문제지 번호를 확인해 주세요.');
  try {
    await loadRestrictedPaper(env, teacher, paperId);
  } catch (error) {
    if (['UNSUPPORTED_RESTRICTED_SOURCE','UNSUPPORTED_RESTRICTED_QUESTION'].includes(error.code)) {
      return answerJson({ success: true, saved_paper_id: paperId, eligible: false,
        code: error.code, error: error.message, ...(error.question_no ? { question_no: error.question_no } : {}) });
    }
    throw error;
  }
  return answerJson({ success: true, saved_paper_id: paperId, eligible: true });
}

async function issueRestrictedPaper(env, teacher, input) {
  if (input.hide_answers_solutions !== true || input.student_hidden !== false ||
      input.contract_version !== ARCHIVE2_CONTRACT)
    throw answerPolicyError('INVALID_ANSWER_VISIBILITY', 400, '정답·해설 숨김 출제 설정을 확인해 주세요.');
  if (typeof input.saved_paper_id !== 'string' || !SAVED_PAPER_BATCH_ID.test(input.saved_paper_id) ||
      input.source_assignment_id !== undefined || input.assignment_operation || input.related_assignment_id ||
      input.original_payload_json !== undefined || input.mixed_payload_json !== undefined)
    throw answerPolicyError('UNSUPPORTED_RESTRICTED_SOURCE', 409,
      '정답·해설 숨기기는 현재 보관함의 지원되는 문제지에서만 가능합니다. 출제하지 않았습니다.');
  const { class_id: classId, exam_date: date, saved_paper_id: paperId, assignment_batch_id: batch } = input;
  const dateMs = typeof date === 'string' && /^\d{4}-\d\d-\d\d$/.test(date) ? Date.parse(date) : NaN;
  if (typeof classId !== 'string' || !classId || classId.length > 150 ||
      !Number.isFinite(dateMs) || new Date(dateMs).toISOString().slice(0, 10) !== date ||
      typeof batch !== 'string' || !SAVED_PAPER_BATCH_ID.test(batch))
    throw answerPolicyError('INVALID_REQUEST', 400, '출제일·반·요청 번호를 확인해 주세요.');
  if (!(await canAccessClass(teacher, classId, env))) throw forbidden();
  const targetIds = uniqueIds(input.student_ids).sort();
  if (!targetIds.length) throw answerPolicyError('NO_RECIPIENTS', 400, '출제 대상 학생을 선택하세요.');
  const db = env.DB;
  const file = `MIXED:archive2-saved-${paperId}-${batch}`;
  // The same Saved Paper identity as existing issuance; one batch cannot be
  // quietly converted to public or made to address a different fixed roster.
  const writeKey = await sha256hex(JSON.stringify([classId, date, file]));
  const requestHash = await sha256hex(JSON.stringify([teacher.id, classId, date, paperId, batch, targetIds]));
  const readPrior = () => db.prepare(`
    SELECT a.*,p.request_hash,p.released_at FROM class_exam_assignments a
    LEFT JOIN ${ANSWER_POLICY_TABLE} p ON p.assignment_id=a.id
    WHERE a.archive2_write_key=? OR (a.class_id=? AND a.exam_date=? AND a.archive_file=?)
    LIMIT 1`).bind(writeKey, classId, date, file).first();
  function existingReceipt(prior) {
    if (!isRestrictedAnswerAssignment(prior) || prior.cancelled_at || prior.student_hidden ||
        prior.request_hash !== requestHash)
      throw answerPolicyError('ASSIGNMENT_IDENTITY_CONFLICT', 409,
        '같은 요청으로 출제된 상태나 대상이 다릅니다. 출제 내역을 확인해 주세요.');
    return issueReceipt(prior, targetIds, prior.released_at);
  }
  const before = await readPrior();
  if (before) return existingReceipt(before);

  const classRow = await db.prepare('SELECT * FROM classes WHERE id=?').bind(classId).first();
  if (!classRow) throw answerPolicyError('CLASS_NOT_FOUND', 404, '반 정보를 찾을 수 없습니다.');
  const { saved, snapshot, bridge, examOnly, afterRelease, sourceGrades } = await loadRestrictedPaper(env, teacher, paperId);
  checkTargetGrades(classRow, sourceGrades);
  const id = crypto.randomUUID();
  const qpp = Number(snapshot.meta.qpp);
  const selected = JSON.stringify(targetIds);
  const snapshotHash = await sha256hex(JSON.stringify([saved.snapshot_hash, requestHash, examOnly]));
  const output = { contractVersion: 'archive2-output-envelope-v1', defaultMode: 'exam',
    availableModes: ['exam'], qpp, includeQr: false };
  const assignment = { classId, examDate: date, targetStudentIds: targetIds,
    operation: 'INITIAL_DISTRIBUTION', relatedAssignmentId: null,
    qrTarget: { identityKind: 'ASSIGNMENT_ID' }, assignmentWriteKey: writeKey };
  const context = JSON.stringify({ schemaVersion: 'archive2-assignment-context-v1',
    content: { sourceKind: 'saved-paper', savedPaperId: paperId, snapshotHash: saved.snapshot_hash },
    output, assignment });
  // In the same D1 batch: role/class and active roster checks, immutable
  // problem-only assignment and its exact recipients, release record and UID
  // bridge. No grading rows, public blueprints, or PDF assets are produced.
  const statements = [
    db.prepare(`INSERT INTO class_exam_assignments
      (id,class_id,exam_title,exam_date,question_count,archive_file,source_type,mixed_payload_json,subject,
        pdf_qpp,archive2_write_key,archive2_snapshot_hash,saved_paper_id,student_hidden)
      SELECT ?1,?2,p.title,?3,p.question_count,?4,?5,?6,p.subject,?7,?8,?9,p.id,0
      FROM archive_saved_papers p
      JOIN classes c ON c.id=?2
      WHERE p.id=?10 AND p.owner_teacher_id=?11 AND p.snapshot_hash=?12 AND p.deleted_at IS NULL
        AND COALESCE(c.grade,'')=?13 AND COALESCE(c.name,'')=?14
        AND NOT EXISTS (SELECT 1 FROM archive_saved_paper_library_metadata l
          WHERE l.saved_paper_id=p.id AND l.owner_teacher_id=p.owner_teacher_id AND l.status='TRASHED')
        AND (?15=1 OR EXISTS (SELECT 1 FROM teacher_classes tc WHERE tc.teacher_id=?11 AND tc.class_id=c.id))
        AND NOT EXISTS (SELECT value FROM json_each(?16) EXCEPT
          SELECT cs.student_id FROM class_students cs JOIN students s ON s.id=cs.student_id
          WHERE cs.class_id=c.id AND s.status IN ('재원','active'))
      ON CONFLICT DO NOTHING`).bind(id, classId, date, file, RESTRICTED_ANSWER_SOURCE, examOnly, qpp,
      writeKey, snapshotHash, paperId, teacher.id, saved.snapshot_hash, classRow.grade || '', classRow.name || '',
      Number(isAdminUser(teacher)), selected),
    db.prepare(`INSERT INTO ${ANSWER_POLICY_TABLE}(assignment_id,request_hash,release_payload_json)
      SELECT id,?,? FROM class_exam_assignments WHERE id=?`).bind(requestHash, afterRelease, id),
    db.prepare(`INSERT INTO class_exam_assignment_recipients(assignment_id,student_id)
      SELECT ?,value FROM json_each(?) WHERE EXISTS (SELECT 1 FROM class_exam_assignments WHERE id=?)`)
      .bind(id, selected, id),
    db.prepare(`INSERT INTO archive2_assignment_context_snapshots
      (assignment_id,saved_paper_id,saved_paper_snapshot_hash,output_context_hash,assignment_context_hash,context_json)
      SELECT id,?,?,?,?,? FROM class_exam_assignments WHERE id=?`).bind(paperId, saved.snapshot_hash,
      await sha256hex(JSON.stringify(output)), await sha256hex(JSON.stringify(assignment)), context, id),
  ];
  // A competing issuance may win and leave our ID absent. D1 FK checks are
  // transactional, so the conditional per-row insert must then be a no-op.
  const canonical = ['order_no','question_uid','source_archive_file','source_question_no','source_question_ordinal',
    'source_fingerprint','standard_unit_key','difficulty_at_assignment','metadata_revision','metadata_hash','metadata_json','resolution_status'];
  for (const row of bridge) {
    if (!Number.isInteger(row.order_no) || row.order_no < 1 || !row.question_uid)
      throw answerPolicyError('INVALID_SAVED_SNAPSHOT', 409, '저장한 문제지 문항 번호를 확인할 수 없습니다.');
  }
  for (let offset = 0; offset < bridge.length; offset += 6) {
    const chunk = bridge.slice(offset, offset + 6);
    statements.push(db.prepare(`INSERT INTO class_exam_assignment_questions(assignment_id,${canonical.join(',')})
      SELECT a.id,${canonical.map((_, i) => `json_extract(q.value,'$[${i}]')`).join(',')}
      FROM class_exam_assignments a,json_each(?) q WHERE a.id=?`).bind(
        JSON.stringify(chunk.map(row => canonical.map(key => row[key] ?? null))), id));
  }
  await db.batch(statements);
  const after = await readPrior();
  if (!after) throw answerPolicyError('ASSIGNMENT_SCOPE_CHANGED', 409,
    '학생의 소속·재원 상태, 반 또는 저장본이 변경되었습니다. 출제하지 않았습니다.');
  return existingReceipt(after);
}

function releaseReceipt(scope) {
  const available = !scope.cancelled_at && !scope.student_hidden && Number(scope.not_replaced) === 1 && scope.targets.length > 0;
  return answerJson({ success: true, assignment_id: scope.id, class_id: scope.class_id, exam_title: scope.exam_title,
    recipient_count: scope.released_at ? JSON.parse(scope.released_recipient_ids_json).length : scope.targets.length,
    recipient_fingerprint: scope.released_recipient_fingerprint || scope.fingerprint,
    answer_visibility: scope.released_at ? 'released' : 'withheld',
    released_at: scope.released_at || null, can_release: !scope.released_at && available });
}

async function releaseAssignment(env, teacher, assignmentId, request) {
  const scope = await releaseScope(env, assignmentId);
  if (!scope) throw notFound();
  if (!(await canAccessClass(teacher, scope.class_id, env))) throw forbidden();
  if (request.method === 'GET') return releaseReceipt(scope);
  const input = await requestBody(request);
  if (typeof input.recipient_fingerprint !== 'string' || !/^[a-f0-9]{64}$/.test(input.recipient_fingerprint) ||
      Object.keys(input).length !== 1)
    throw answerPolicyError('INVALID_RELEASE_CONFIRMATION', 400, '정답·해설 공개 대상을 먼저 확인해 주세요.');
  // A response may be lost after a successful commit. Retry that exact
  // confirmation without widening distribution or writing another audit event.
  if (scope.released_at && scope.released_recipient_fingerprint === input.recipient_fingerprint)
    return releaseReceipt(scope);
  if (scope.released_at || scope.cancelled_at || scope.student_hidden ||
      !Number(scope.not_replaced) || !scope.targets.length)
    throw answerPolicyError('RELEASE_NOT_ALLOWED', 409, '이 출제의 정답·해설을 지금 공개할 수 없습니다.');
  if (scope.fingerprint !== input.recipient_fingerprint)
    throw answerPolicyError('RELEASE_SCOPE_CHANGED', 409, '공개 대상이 바뀌었습니다. 다시 확인해 주세요.');
  await commitAnswerRelease(env, scope, teacher.id, isAdminUser(teacher));
  const after = await releaseScope(env, assignmentId);
  if (!after || !(await canAccessClass(teacher, after.class_id, env))) throw forbidden();
  if (after.released_at && after.released_recipient_fingerprint === input.recipient_fingerprint)
    return releaseReceipt(after);
  throw answerPolicyError('RELEASE_SCOPE_CHANGED', 409, '공개 대상 또는 출제 상태가 바뀌었습니다. 다시 확인해 주세요.');
}

export async function handleAssignmentAnswerPolicy(request, env, teacher, path) {
  const issue = path[1] === issuePath && path[2] === 'issue' && path.length === 3;
  try {
    if (!teacher) throw answerPolicyError('UNAUTHORIZED', 401, '교사 로그인이 필요합니다.');
    if (!isStaffUser(teacher) || request.headers.has('X-Student-Token')) throw forbidden();
    const isEligibility = path[1] === issuePath && path[2] === 'eligibility' && path.length === 3;
    const isCapability = path[1] === issuePath && path[2] === 'capabilities' && path.length === 3;
    const isRelease = path[1] === issuePath && SAVED_PAPER_BATCH_ID.test(String(path[2] || '')) &&
      path[3] === 'release' && path.length === 4;
    if (!issue && !isCapability && !isRelease && !isEligibility) throw notFound();
    if (((isCapability || isEligibility) && request.method !== 'GET') || (issue && request.method !== 'POST') ||
        (isRelease && !['GET','POST'].includes(request.method)))
      throw answerPolicyError('METHOD_NOT_ALLOWED', 405, '지원하지 않는 요청 방식입니다.');
    const ready = await answerPolicySchemaReady(env).catch(() => false);
    if (isCapability) return answerJson({ success: true, enabled: issueEnabled(env, ready),
      issue_kinds: issueEnabled(env, ready) ? ['saved_paper'] : [], release: ready });
    if (!ready || ((issue || isEligibility) && !issueEnabled(env, ready))) throw unavailable();
    if (isEligibility) return await checkSavedPaperEligibility(env, teacher, request);
    if (issue) return await issueRestrictedPaper(env, teacher, await requestBody(request));
    return await releaseAssignment(env, teacher, path[2], request);
  } catch (error) {
    const code = typeof error.code === 'string' && error.status ? error.code : 'ANSWER_POLICY_ERROR';
    const message = error.status && error.status < 500 ? error.message
      : code === unavailableCode ? error.message : '정답·해설 설정 처리 결과를 확인해 주세요.';
    // Never claim nothing was saved after an ambiguous I/O failure; the
    // same exact request can be reconciled by a retry.
    return answerJson({ success: false, ...(issue && error.status && (error.status < 500 || code === unavailableCode) ? { saved: false } : {}),
      code, error: message, ...(error.question_no ? { question_no: error.question_no } : {}) }, error.status || 500);
  }
}
