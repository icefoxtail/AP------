(function () {
  const params = new URLSearchParams(location.search);
  const requested = params.get("archive2Issue");
  const requestedSavedPaper = params.get("savedPaper");
  const embedded =
    (requested || params.get("unitPastAssign") || requestedSavedPaper) &&
    params.get("archive2Embedded") === "1" && parent !== window;
  const O = window.Archive2Output;
  const ORIGINAL_QPP_VALUES = [2, 4, 6, 8];
  let originalSettings = null,
    originalQuestions = null,
    originalIdentityTitle = "";
  const registeredBodies = new Map();
  const preferenceKey = () =>
    "APMATH_ARCHIVE2_ORIGINAL_CLASSES:" +
    String(
      JSON.parse(localStorage.getItem("APMATH_SESSION") || "{}").id || "local",
    );
  window.isArchive2OriginalBusy = () =>
    Boolean(
      AssignTarget?.progress &&
      Object.values(AssignTarget.progress).some((p) => p.status === "pending"),
    );
  window.setArchive2OriginalSettings = function (value) {
    if (window.isArchive2OriginalBusy() || registeredBodies.size) return;
    originalSettings = O.settings(value);
    if (AssignTarget) AssignTarget.qpp = originalSettings.qpp;
  };
  // Called by the workspace page that embeds this one (same origin; it verifies the ready
  // message's origin and source frame before calling). Ignored when not embedded.
  let parentSource = null;
  window.setArchive2OriginalSource = function (value) {
    if (!embedded || !value) return;
    const { file, sourceHash, identityTitle } = value;
    if (
      typeof file === "string" && file &&
      typeof sourceHash === "string" && sourceHash &&
      typeof identityTitle === "string" && identityTitle
    )
      parentSource = { file, sourceHash, identityTitle };
  };
  window.prepareArchive2OriginalAssignment = async function (
    classRow,
    item,
    options,
  ) {
    if (registeredBodies.has(classRow.id))
      return registeredBodies.get(classRow.id);
    const s =
      originalSettings ||
      O.settings({
        header: { title: O.displayTitle(item), subtitle: globalThis.ExamDisplayTitle?.displaySubjectOfExam?.(item) ?? item.subject },
      });
    if (!originalQuestions) {
      const provided = parentSource && parentSource.file === item.file ? parentSource : null;
      if (provided) {
        // The workspace already holds this exam's hash and title; do not download and parse the
        // whole catalog again. The hash is still verified by Archive2Source.load.
        originalQuestions = await Archive2Source.load(item.file, provided.sourceHash);
        originalIdentityTitle = provided.identityTitle;
      } else {
        const response = await (globalThis.APArchiveData?.fetch || fetch)("data/archive2-catalog.json");
        if (!response.ok)
          throw new Error("원본 문항 목록을 불러오지 못했습니다.");
        const catalog = Archive2Core.decodeCatalog(await response.json());
        originalQuestions = await Archive2Source.load(
          item.file,
          new Map(catalog.sourceHashes).get(item.file),
        );
        originalIdentityTitle =
          catalog.exams.find((e) => e.file === item.file)?.identityTitle ||
          item.file.split("/").pop().replace(/\.js$/, "");
      }
    }
    const body = {
      contract_version: "archive2-v1",
      index_version: params.get("index_version") || "",
      student_ids: options.studentIds,
      exam_title: s.header.title,
      pdf_qpp: s.qpp,
      original_payload_json: {
        questions: originalQuestions,
        meta: {
          identityTitle: originalIdentityTitle,
          printHeaderOptions: s.header,
          qpp: s.qpp,
          includeQr: s.includeQr,
        },
      },
    };
    registeredBodies.set(classRow.id, body);
    return body;
  };
  window.archive2OriginalReceipt = function (data, classContext = {}) {
    if (data?.saved && data.assignment) {
      if (embedded)
        parent.postMessage(
          {
            type: "archive2-original-saved",
            assignment: data.assignment,
            classId: String(classContext.id || data.assignment.class_id || ""),
            className: String(classContext.name || "선택한 반"),
            pdfFailure: String(data.pdfFailure || ""),
          },
          location.origin,
        );
    }
  };
  if (embedded) {
    document.documentElement.classList.add("archive2-original-host");
    const css = document.createElement("link");
    css.rel = "stylesheet";
    css.href = "archive2-original.css";
    document.head.appendChild(css);
    const previousClose = window.closeModal;
    window.closeModal = function () {
      if (window.isArchive2OriginalBusy()) return;
      previousClose();
      parent.postMessage({ type: "archive2-original-close" }, location.origin);
    };
    if (requested || requestedSavedPaper) {
      let completionSent = false;
      window.assignTargetMaybeFinish = function () {
        if (!AssignTarget) return;
        const progress = Object.values(AssignTarget.progress || {});
        if (!progress.length || progress.some((entry) => entry.status !== "success")) {
          renderAssignTargetProgressView();
          return;
        }
        if (completionSent) return;
        completionSent = true;
        renderAssignTargetProgressView();
        parent.postMessage(
          { type: "archive2-original-complete", receiptCount: progress.length },
          location.origin,
        );
      };
    }
  }
  window.setArchive2OriginalQpp = function (value) {
    const qpp = Number(value);
    if (
      !ORIGINAL_QPP_VALUES.includes(qpp) ||
      !AssignTarget ||
      AssignTarget.view === "progress"
    )
      return;
    AssignTarget.qpp = qpp;
    _pendingQpp = qpp;
    localStorage.setItem("APMATH_ARCHIVE2_ORIGINAL_QPP", String(qpp));
    if (AssignTarget.previewOpen) {
      resetAssignTargetPreviewPane();
      AssignTarget.previewOpen = true;
      syncAssignTargetPreviewPane();
    }
  };
  window.openArchive2OriginalIssue = async function () {
    if (!requested) return false;
    const file = String(requested)
      .normalize("NFC")
      .replace(/\\/g, "/")
      .replace(/^(?:archive\/)?exams\//, "");
    const item = normalizedExams().find(
      (ex) => ex.file.normalize("NFC") === file,
    );
    if (!item) {
      document.body.textContent =
        "선택한 기출을 찾을 수 없습니다. 목록을 새로고침해 주세요.";
      return true;
    }
    _pendingFile = item.file;
    _pendingAction = "exam";
    _pendingQpp = ORIGINAL_QPP_VALUES.includes(Number(params.get("qpp")))
      ? Number(params.get("qpp"))
      : 4;
    originalSettings = O.settings({
      header: { title: O.displayTitle(item), subtitle: globalThis.ExamDisplayTitle?.displaySubjectOfExam?.(item) ?? item.subject },
      qpp: _pendingQpp,
    });
    await openAssignTargetPanel(item, _pendingQpp);
    try {
      const saved = JSON.parse(localStorage.getItem(preferenceKey()) || "null");
      if (saved?.grade === AssignTarget?.grade) {
        const ids = (saved.classIds || []).filter(
          (id) => AssignTarget.classState[id],
        );
        ids.forEach((id) => {
          AssignTarget.classState[id].checked = true;
        });
        await Promise.all(ids.map(ensureAssignClassRoster));
        if (ids.length) renderAssignTargetSelectView();
      }
    } catch {
      /* Preferences never replace the actual current roster. */
    }
    if (embedded)
      parent.postMessage({ type: "archive2-original-ready" }, location.origin);
    return true;
  };
  window.openArchive2SavedPaperIssue = async function () {
    const id = requestedSavedPaper;
    if (!id) return false;
    const authHeader = getIndexAssignmentAuthHeader();
    if (!authHeader) {
      await openAssignTargetPanel({
        savedPaperId: id,
        title: "저장한 시험지",
        grade: "",
      }, Number(params.get("qpp")) || 4);
      return true;
    }
    try {
      const response = await fetch(`${ARCHIVE_AP_API_BASE}/archive-saved-papers/${encodeURIComponent(id)}`, { headers: authHeader });
      const data = await response.json().catch(() => ({}));
      if (!response.ok || !data.success || !data.paper?.snapshot)
        throw new Error(data.error || "저장한 시험지를 열 수 없습니다.");
      const paper = data.paper;
      const snapshot = paper.snapshot;
      if (!Array.isArray(snapshot.questions) || !snapshot.questions.length || !snapshot.meta)
        throw new Error("저장한 시험지의 문항을 확인할 수 없습니다.");
      const assignmentBatchId = crypto.randomUUID();
      const questionUids = snapshot.meta.questionUids || snapshot.questions.map((question) =>
        question.questionUid || question.source_question_uid || question._sourceQuestionUid || null,
      );
      const envelope = await O.publishOutputEnvelope({
        sourceKind: "saved-paper",
        sourceId: paper.id,
        paperId: paper.id,
        mode: "exam",
        questionCount: snapshot.questions.length,
        questionUids,
        meta: snapshot.meta,
        questions: snapshot.questions,
      });
      const item = {
        savedPaperId: paper.id,
        savedPaperAssignmentBatchId: assignmentBatchId,
        unitPastSnapshotKey: `archive2-saved-${paper.id}-${assignmentBatchId}`,
        outputRequestId: envelope.outputRequestId,
        outputOwnerId: envelope.ownerId,
        outputSnapshot: snapshot,
        title: paper.title,
        identityTitle: paper.title,
        topic: paper.title,
        subject: paper.subject || "",
        grade: paper.grade || "",
        question_count: Number(paper.question_count),
        qCount: Number(paper.question_count),
        count: Number(paper.question_count),
        contentType: "기출",
      };
      originalSettings = O.settings({
        header: snapshot.meta.printHeaderOptions,
        qpp: snapshot.meta.qpp,
        includeQr: snapshot.meta.includeQr,
      });
      await openAssignTargetPanel(item, snapshot.meta.qpp);
    } catch (error) {
      const message = String(error.message || "요청에 실패했습니다.").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
      if (embedded) {
        document.getElementById("assignTargetModalOverlay")?.classList.add("open");
        const body = document.getElementById("assignTargetBody");
        if (body) body.innerHTML = `<div style="padding:36px;text-align:center"><p role="alert">${message}</p><button class="modal-btn-cancel" type="button" onclick="closeModal()">닫기</button></div>`;
      } else {
        document.body.innerHTML = `<main style="max-width:640px;margin:40px auto;padding:24px"><h1>저장한 시험지를 열지 못했습니다</h1><p role="alert">${message}</p><a href="workspace.html?view=saved">저장한 시험지로 돌아가기</a></main>`;
      }
    }
    return true;
  };
  window.rememberArchive2OriginalTargets = function () {
    if (!requested || !AssignTarget) return;
    try {
      localStorage.setItem(
        preferenceKey(),
        JSON.stringify({
          grade: AssignTarget.grade,
          classIds: Object.keys(AssignTarget.classState).filter(
            (id) => AssignTarget.classState[id].checked,
          ),
        }),
      );
    } catch {}
  };
  // Explicit pilot entry. Flag OFF leaves the existing Archive route unchanged.
  if (embedded || (!requestedSavedPaper && params.get("legacy") !== "1" && params.get("archive2") !== "1")) return;
  const link = document.createElement("a");
  link.href = "workspace.html";
  link.textContent = "Archive 2.0으로 돌아가기";
  link.style.cssText =
    "display:block;padding:12px 20px;background:#203551;color:white;text-align:center;font-weight:700;text-decoration:none";
  document.body.prepend(link);
})();
