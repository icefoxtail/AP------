/* Student review transports the authorized, issued snapshot to the shared engine. */
(function (root, factory) {
  const commonJs = typeof module === 'object' && module.exports;
  const api = factory(root, commonJs ? require('../../archive/archive2-output-contract.js') : root.Archive2OutputContract);
  if (commonJs) module.exports = api;
  else root.StudentArchiveReviewOutput = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function (root, contract) {
  function studentReturnTarget(baseUrl) {
    try {
      const source = new URL(baseUrl);
      if (!/^\/(?:[^/]+\/)*apmath\/student\/(?:index\.html)?$/.test(source.pathname)) return '';
      const params = new URLSearchParams();
      for (const key of ['teacher_preview', 'student_id', 'view', 'omr', 'assignment_id', 'wrong_clinic']) {
        const value = source.searchParams.get(key);
        if (value) params.set(key, value);
      }
      return source.pathname + (params.size ? `?${params.toString()}` : '') + source.hash;
    } catch {
      return '';
    }
  }
  async function prepare(exam, mode, output, baseUrl) {
    if (exam?.answer_visibility || exam?.source_type === 'd09_restricted_v1') throw new Error('STUDENT_VIEW_ONLY');
    if (!['exam', 'sol', 'ans'].includes(mode)) throw new Error('지원하지 않는 보기 방식입니다.');
    const raw = String(exam?.mixed_payload_json || '').trim();
    // Originals issued before snapshots existed retain their existing source route.
    if (!raw || raw === 'null') {
      if (String(exam?.archive_file || '').startsWith('MIXED:'))
        throw new Error('저장된 출제 문항을 확인할 수 없습니다.');
      return null;
    }
    const payload = JSON.parse(raw);
    if (['assignment-exam-only-v1','assignment-answers-released-v1'].includes(payload?.meta?.sourceKind)) throw new Error('STUDENT_VIEW_ONLY');
    const assignmentId = String(exam?.assignment_id || '').trim();
    if (!assignmentId || !Array.isArray(payload?.questions) || !payload.questions.length ||
        !payload.meta || typeof payload.meta !== 'object' || Array.isArray(payload.meta))
      throw new Error('저장된 출제 문항을 확인할 수 없습니다.');
    if (exam.question_count != null && Number(exam.question_count) !== payload.questions.length)
      throw new Error('저장된 출제 문항 수가 일치하지 않습니다.');
    const mixed = String(exam.archive_file || '').startsWith('MIXED:');
    const meta = { ...payload.meta, qpp: Number(payload.meta.qpp || exam.pdf_qpp || (mixed ? 2 : 4)) };
    if (!contract.supportsQpp(meta.qpp, meta.sourceKind)) throw new Error('저장된 출력 설정을 확인할 수 없습니다.');
    // 2026-11-24 원장 결정: 학생이 보는 화면도 문항이 고쳐지면 고쳐진 내용으로. 사본의 각 문항을 지금 원본으로 덮어 그리고(구성·순서·번호는 사본 그대로),
    // 못 읽으면 사본 그대로 연다. 시간 예산을 넘겨도 열기를 막지 않는다(current-question-content.js).
    let questions = payload.questions;
    const current = root.StudentCurrentContent;
    if (meta.sourceKind !== 'calculation-practice-v1' && current && typeof current.overlay === 'function') {
      try {
        const rubric = exam.grading?.rubric;
        const protectedPaper = Boolean(exam.rubric_v || exam.grading_mode === 'actual100' || payload.meta.actual100);
        const updated = await current.overlay(payload.questions, { baseUrl, ...(protectedPaper ? { rubric: rubric || [] } : {}) });
        if (updated.pointChanges?.length) meta.grading_points_changed = updated.pointChanges;
        if (Array.isArray(updated?.questions) && updated.questions.length === payload.questions.length) questions = updated.questions;
      } catch (error) { /* 사본 그대로 */ }
    }
    const envelope = await output.publishOutputEnvelope({
      sourceKind: 'assignment', sourceId: String(exam.archive_file), assignmentId,
      ...(exam.saved_paper_id ? { paperId: String(exam.saved_paper_id) } : {}),
      mode, questionCount: payload.questions.length,
      questionUids: meta.questionUids || payload.questions.map(question =>
        question.questionUid || question.source_question_uid || question._sourceQuestionUid || null),
      meta, questions,
    });
    const url = output.outputEnvelopeUrl(
      meta.sourceKind === 'calculation-practice-v1' ? '../../archive/calculation/calculation-print.html' :
        mixed ? '../../archive/mixed_engine.html' : '../../archive/engine.html',
      baseUrl, envelope, { studio: true, assignmentId },
    );
    url.searchParams.set('studentReview', '1');
    url.searchParams.set('fit', 'screen');
    url.searchParams.set('submitQr', '0');
    url.searchParams.set('solQr', '0');
    const returnTarget = studentReturnTarget(baseUrl);
    if (returnTarget) url.searchParams.set('studentReturnTo', returnTarget);
    return url.href;
  }
  return { prepare, studentReturnTarget };
});
