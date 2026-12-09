/* Archive 2.0 consumes the existing engines' printHeaderOptions contract. */
(function (root, factory) {
  const api = factory(root);
  if (typeof module === "object" && module.exports) module.exports = api;
  else root.Archive2Output = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function (root) {
  const databaseName = "apmath-archive2-output-v1";
  const objectStoreName = "outputs";
  const fallbackPrefix = "APMATH_ARCHIVE2_OUTPUT_ENVELOPE_v1:";
  const storeOwnerKey = "Archive2OutputOwnerId";
  const ownerUuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
  const supportedQpp = [1, 2, 4, 6, 8];
  let memoryOwnerId = "";
  const memoryRecords = new Map();
  const memoryRequestType = "archive2-output-memory-request-v1";
  const memoryResponseType = "archive2-output-memory-response-v1";

  function retainMemoryRecord(record) {
    memoryRecords.delete(record.outputRequestId);
    memoryRecords.set(record.outputRequestId, structuredClone(record));
    let bytes = [...memoryRecords.values()].reduce((sum, row) => sum + (row.bytes || 0), 0);
    while (memoryRecords.size > 1 && (memoryRecords.size > 32 || bytes > 64 * 1024 * 1024)) {
      const [id, oldest] = memoryRecords.entries().next().value;
      memoryRecords.delete(id);
      bytes -= oldest.bytes || 0;
    }
  }
  root.addEventListener?.("message", (event) => {
    if (event.origin !== root.location?.origin || event.data?.type !== memoryRequestType) return;
    const { outputRequestId, ownerId, nonce } = event.data;
    const record = memoryRecords.get(outputRequestId);
    if (!record || record.ownerId !== ownerId || record.expiresAt <= Date.now()) return;
    try {
      event.source?.postMessage({ type: memoryResponseType, outputRequestId, ownerId, nonce, record }, event.origin);
    } catch {}
  });

  function requestMemoryRecord(outputRequestId, ownerId, cryptoApi) {
    const peers = [...new Set([root.opener, root.parent !== root ? root.parent : null].filter(Boolean))];
    if (!peers.length || !root.addEventListener || !root.location?.origin) return Promise.resolve(null);
    return new Promise((resolve) => {
      const nonce = cryptoApi.randomUUID();
      const finish = (record) => {
        root.removeEventListener("message", receive);
        clearTimeout(timer);
        resolve(record);
      };
      const receive = (event) => {
        const data = event.data;
        if (event.origin !== root.location.origin || !peers.includes(event.source) ||
            data?.type !== memoryResponseType || data.nonce !== nonce ||
            data.outputRequestId !== outputRequestId || data.ownerId !== ownerId) return;
        finish(data.record);
      };
      const timer = setTimeout(() => finish(null), 2000);
      root.addEventListener("message", receive);
      for (const peer of peers) {
        try { peer.postMessage({ type: memoryRequestType, outputRequestId, ownerId, nonce }, root.location.origin); } catch {}
      }
    });
  }

  function contractApi() {
    if (root.Archive2OutputContract) return root.Archive2OutputContract;
    if (typeof require === "function") return require("./archive2-output-contract.js");
    throw new Error("Archive Output Envelope contract is unavailable.");
  }

  function makeRequestError(request, action) {
    const error = request?.error;
    const name = error?.name || "IndexedDBError";
    const message = error?.message || "브라우저 임시 출력 저장소 작업에 실패했습니다.";
    const failure = new Error(`${action}: ${message} (${name})`);
    failure.name = name;
    return failure;
  }

  function openOutputDatabase(indexedDBApi) {
    if (!indexedDBApi?.open) {
      const error = new Error("이 브라우저에서 임시 출력 저장소를 사용할 수 없습니다. 다시 열어 주세요.");
      error.name = "OutputStorageUnavailableError";
      return Promise.reject(error);
    }
    return new Promise((resolve, reject) => {
      let request;
      try {
        request = indexedDBApi.open(databaseName, 1);
      } catch (error) {
        reject(error);
        return;
      }
      request.onupgradeneeded = () => {
        const database = request.result;
        if (!database.objectStoreNames.contains(objectStoreName))
          database.createObjectStore(objectStoreName, { keyPath: "outputRequestId" });
      };
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(makeRequestError(request, "출력 저장소 열기 실패"));
      request.onblocked = () => reject(new Error("출력 저장소 갱신이 다른 탭에서 막혔습니다. 다른 출력 탭을 닫고 다시 열어 주세요."));
    });
  }

  function transact(database, mode, run) {
    return new Promise((resolve, reject) => {
      let transaction;
      let result;
      let request;
      try {
        transaction = database.transaction([objectStoreName], mode);
        const store = transaction.objectStore(objectStoreName);
        request = run(store, (value) => { result = value; });
      } catch (error) {
        reject(error);
        return;
      }
      transaction.oncomplete = () => resolve(result);
      transaction.onerror = () => reject(makeRequestError(transaction, "출력 저장소 transaction 실패"));
      transaction.onabort = () => reject(makeRequestError(transaction, "출력 저장소 transaction 중단"));
      if (request) {
        if (!request.onsuccess) request.onsuccess = () => { result = request.result; };
        if (!request.onerror) request.onerror = () => reject(makeRequestError(request, "출력 저장소 요청 실패"));
      }
    });
  }

  async function withOutputStore(indexedDBApi, mode, run) {
    const database = await openOutputDatabase(indexedDBApi);
    try {
      return await transact(database, mode, run);
    } finally {
      database.close?.();
    }
  }

  function createOutputStore(indexedDBApi = root.indexedDB, options = {}) {
    const contract = contractApi();
    const cryptoApi = options.crypto || root.crypto;
    let fallbackStorage;
    try {
      fallbackStorage = options.localStorage || root.localStorage;
      fallbackStorage?.getItem(fallbackPrefix + "availability");
    } catch { fallbackStorage = undefined; }
    const canFallback = error => ["UnknownError", "QuotaExceededError", "SecurityError", "InvalidStateError", "OutputStorageUnavailableError"].includes(error?.name);
    const fallbackKey = id => fallbackPrefix + id;
    const fallbackRecord = id => {
      const value = fallbackStorage?.getItem(fallbackKey(id));
      return value ? JSON.parse(value) : null;
    };
    return {
      async write(envelope) {
        await contract.validateOutputEnvelope(envelope, {}, cryptoApi);
        const metrics = measureOutputEnvelope(envelope);
        const record = {
          outputRequestId: envelope.outputRequestId,
          ownerId: envelope.ownerId,
          contractVersion: envelope.contractVersion,
          expiresAt: envelope.expiresAt,
          bytes: metrics.canonicalJsonBytes,
          imageDataUrlBytes: metrics.imageDataUrlBytes,
          estimatedPinnedImageBytes: metrics.estimatedPinnedImageBytes,
          envelope,
        };
        try {
          await withOutputStore(indexedDBApi, "readwrite", (store) => store.put(record));
          memoryRecords.delete(envelope.outputRequestId);
          fallbackStorage?.removeItem(fallbackKey(envelope.outputRequestId));
        } catch (error) {
          // Some browser profiles cannot open IndexedDB (Internal error).
          // Keep the complete sealed envelope in one atomic same-origin key;
          // consumers still verify owner, mode, expiry and payload hash.
          if (canFallback(error)) {
            // Small records can survive a refresh through one atomic key.
            // Large/image-heavy records or a full/blocked Storage are handed
            // directly to a same-origin child window without serializing them
            // into a quota-limited browser key.
            let persisted = false;
            if (error.name !== "QuotaExceededError" && fallbackStorage && record.bytes <= 128 * 1024) {
              try {
                fallbackStorage.setItem(fallbackKey(envelope.outputRequestId), JSON.stringify(record));
                persisted = true;
              } catch {}
            }
            if (!persisted) retainMemoryRecord(record);
            else memoryRecords.delete(envelope.outputRequestId);
            return { outputRequestId: envelope.outputRequestId, ownerId: envelope.ownerId, ...metrics };
          }
          const name = error?.name || "";
          const detail = name === "QuotaExceededError" || name === "DataCloneError"
            ? `출력 envelope를 통째로 저장하지 못했습니다 (${name}). 저장 공간을 비우고 다시 열어 주세요.`
            : `출력 envelope를 저장하지 못했습니다. 다시 열어 주세요. ${error?.message || ""}`.trim();
          const failure = new Error(detail);
          failure.name = name || "OutputEnvelopeStorageError";
          throw failure;
        }
        return { outputRequestId: envelope.outputRequestId, ownerId: envelope.ownerId, ...metrics };
      },
      async read(outputRequestId, ownerId, mode, readOptions = {}) {
        let fromPeer = false;
        let record = fallbackRecord(outputRequestId) || memoryRecords.get(outputRequestId);
        if (!record) {
          try { record = await withOutputStore(indexedDBApi, "readonly", (store) => store.get(outputRequestId)); }
          catch (error) { if (!canFallback(error)) throw error; }
          if (!record) {
            record = await requestMemoryRecord(outputRequestId, ownerId, cryptoApi);
            fromPeer = Boolean(record);
          }
        }
        if (!record) throw new Error("출력 envelope를 찾을 수 없습니다. 원본에서 다시 열어 주세요.");
        if (record.outputRequestId !== outputRequestId || record.ownerId !== ownerId)
          throw new Error("출력 요청 identity가 일치하지 않습니다. 원본에서 다시 열어 주세요.");
        if (record.contractVersion !== contract.CONTRACT_VERSION)
          throw new Error("출력 contractVersion이 일치하지 않습니다. 원본에서 다시 열어 주세요.");
        if (record.expiresAt <= (readOptions.now ?? Date.now())) {
          await this.cleanup(ownerId, outputRequestId);
          throw new Error("출력 envelope가 만료되었습니다. 원본에서 다시 열어 주세요.");
        }
        await contract.validateOutputEnvelope(
          record.envelope,
          { outputRequestId, ownerId, mode, now: readOptions.now },
          cryptoApi,
        );
        if (fromPeer) retainMemoryRecord(record);
        return record.envelope;
      },
      async cleanup(ownerId, outputRequestId) {
        const memory = memoryRecords.get(outputRequestId);
        if (memory) {
          if (memory.ownerId !== ownerId) return false;
          memoryRecords.delete(outputRequestId);
          return true;
        }
        const fallback = fallbackRecord(outputRequestId);
        if (fallback) {
          if (fallback.ownerId !== ownerId || fallback.outputRequestId !== outputRequestId) return false;
          fallbackStorage.removeItem(fallbackKey(outputRequestId));
          return true;
        }
        try {
          return await withOutputStore(indexedDBApi, "readwrite", (store, setResult) => {
            const request = store.get(outputRequestId);
            request.onsuccess = () => {
              const record = request.result;
              if (record?.ownerId === ownerId && record.outputRequestId === outputRequestId) {
                store.delete(outputRequestId);
                setResult(true);
              } else {
                setResult(false);
              }
            };
            return request;
          });
        } catch (error) {
          if (canFallback(error)) return false;
          throw error;
        }
      },
      async sweepExpired(ownerId, now = Date.now()) {
        if (ownerId && !ownerUuid.test(String(ownerId))) throw new Error("ownerId is invalid for output cleanup.");
        let fallbackRemoved = 0;
        for (const [id, record] of memoryRecords) {
          if ((!ownerId || record.ownerId === ownerId) && record.expiresAt <= now) {
            memoryRecords.delete(id);
            fallbackRemoved++;
          }
        }
        const fallbackKeys = [];
        for (let index = 0; index < (fallbackStorage?.length || 0); index++) {
          const key = fallbackStorage.key(index);
          if (key?.startsWith(fallbackPrefix)) fallbackKeys.push(key);
        }
        for (const key of fallbackKeys) {
          let record;
          try { record = JSON.parse(fallbackStorage.getItem(key)); } catch { continue; }
          if (record && (!ownerId || record.ownerId === ownerId) && record.expiresAt <= now) {
            fallbackStorage.removeItem(key);
            fallbackRemoved++;
          }
        }
        try {
          return fallbackRemoved + await withOutputStore(indexedDBApi, "readwrite", (store, setResult) => {
            const request = store.getAll();
            request.onsuccess = () => {
              let removed = 0;
              for (const record of request.result || []) {
                if ((!ownerId || record.ownerId === ownerId) && record.expiresAt <= now) {
                  store.delete(record.outputRequestId);
                  removed += 1;
                }
              }
              setResult(removed);
            };
            return request;
          });
        } catch (error) {
          if (canFallback(error)) return fallbackRemoved;
          throw error;
        }
      },
    };
  }

  function measureOutputEnvelope(envelope) {
    return contractApi().measureOutputEnvelope(envelope);
  }

  function outputOwnerId() {
    if (memoryOwnerId) return memoryOwnerId;
    const cryptoApi = root.crypto;
    if (!cryptoApi?.randomUUID) throw new Error("secure UUID generation is unavailable");
    try {
      const storage = root.sessionStorage;
      const saved = storage?.getItem(storeOwnerKey);
      if (saved && ownerUuid.test(saved)) {
        memoryOwnerId = saved;
        return memoryOwnerId;
      }
      memoryOwnerId = cryptoApi.randomUUID();
      storage?.setItem(storeOwnerKey, memoryOwnerId);
    } catch {
      memoryOwnerId = cryptoApi.randomUUID();
    }
    return memoryOwnerId;
  }

  async function publishOutputEnvelope(input, options = {}) {
    const contract = contractApi();
    const cryptoApi = options.crypto || root.crypto;
    const envelope = await contract.createOutputEnvelope(
      { ...input, ownerId: input.ownerId || outputOwnerId() },
      cryptoApi,
    );
    const store = createOutputStore(options.indexedDB || root.indexedDB, { ...options, crypto: cryptoApi });
    await store.sweepExpired();
    await store.write(envelope);
    return envelope;
  }

  async function publishOutputEnvelopeMode(envelope, mode, options = {}) {
    if (mode === envelope?.mode) return envelope;
    if (!Array.isArray(envelope?.questions) || !envelope.questions.length)
      throw new Error("현재 출력 Envelope에 같은 source의 문항이 없습니다.");
    return publishOutputEnvelope({
      sourceKind: envelope.sourceKind,
      sourceId: envelope.sourceId,
      ...(envelope.paperId ? { paperId: envelope.paperId } : {}),
      ...(envelope.assignmentId ? { assignmentId: envelope.assignmentId } : {}),
      ownerId: envelope.ownerId,
      mode,
      questionCount: envelope.questionCount,
      questionUids: envelope.questionUids,
      meta: envelope.meta,
      questions: envelope.questions,
    }, options);
  }

  async function readOutputEnvelope(outputRequestId, ownerId, mode, options = {}) {
    const store = createOutputStore(options.indexedDB || root.indexedDB, { ...options, crypto: options.crypto || root.crypto });
    return store.read(outputRequestId, ownerId, mode, options);
  }

  async function storeOutputEnvelope(envelope, options = {}) {
    const store = createOutputStore(options.indexedDB || root.indexedDB, { ...options, crypto: options.crypto || root.crypto });
    await store.sweepExpired();
    await store.write(envelope);
    return envelope;
  }

  const text = (v, n) =>
    String(v ?? "")
      .replace(/\s+/g, " ")
      .trim()
      .slice(0, n);
  function displayTitle(exam = {}) {
    const kind = materialKind(exam);
    if (kind === "textbook") {
      return text(exam.topic || exam.subject || "교과서", 80);
    }
    const variant = /유사\s*(\d+)/.exec(exam.file || "");
    // 학원 모의고사의 회차는 파일명에만 들어 있는 경우가 많다.
    // 검색 목록·미리보기·출제 기록이 같은 제목을 사용하므로 여기서 보존한다.
    const mockRound = /(?:^|[/_])모의고사[_\s-]*(\d+)회(?=[_.]|$)/.exec(exam.file || "");
    const mockTail = mockRound ? ` · 모의고사 ${mockRound[1]}회` : "";
    // 유사 시험지 이름은 "… · 유사"(세트 하나) / "… · 유사2"(번호 있는 세트) 한 규칙이다(2026-11-23 원장님 결정).
    // archive/exam-display-title.js의 readableExamTitle이 파일 이름에서 만드는 꼬리와 같다. 이 파일은 Worker 번들이라 그 모듈을 끌어오지 않고 규칙만 맞춘다.
    const similarTail = " · 유사" + (variant ? variant[1] : "");
    if (kind === "unit") {
      return [exam.grade, exam.semester ? exam.semester + "학기" : "", exam.topic || exam.subject, "단원평가"].filter(Boolean).join(" ") + mockTail + (variant ? similarTail : "");
    }
    const year = String(exam.year || "").replace(/^(\d{2})$/, "20$1");
    const period =
      exam.examType === "mid"
        ? "중간고사"
        : exam.examType === "final"
          ? "기말고사"
          : "";
    const base =
      [year, exam.school, exam.grade, exam.semester ? exam.semester + "학기" : "", period]
        .filter(Boolean)
        .join(" ") || text(exam.topic || exam.subject || "수학 시험지", 80);
    return base + mockTail + (kind === "similar" ? similarTail : "");
  }
  // Browse labels only: source contentType and canonical metadata are unchanged.
  function materialKind(exam = {}) {
    if (exam.contentType === "교과서" || (exam.file || "").startsWith("textbooks/")) return "textbook";
    if (exam.contentType === "단원평가") return "unit";
    if ((exam.file || "").startsWith("similar/") || ["유형", "기출유사", "기출심화"].includes(exam.contentType)) return "similar";
    return exam.contentType === "기출" ? "exam" : "other";
  }
  function matchesMaterial(exam, filter) {
    if (!filter) return true;
    return filter === "nonexam" ? materialKind(exam) !== "exam" : materialKind(exam) === filter;
  }
  function normalize(raw = {}, fallback = "수학 시험지") {
    return {
      title: text(raw.title || fallback, 80),
      subtitle: text(raw.subtitle, 120),
      metaRight: text(raw.metaRight, 60),
      showNameLine: raw.showNameLine !== false,
      showScoreLine: raw.showScoreLine !== false,
      applyToSolution: raw.applyToSolution !== false,
      applyToAnswer: raw.applyToAnswer !== false,
    };
  }
  function settings(raw = {}) {
    return {
      header: normalize(raw.header),
      qpp: supportedQpp.includes(Number(raw.qpp)) ? Number(raw.qpp) : 4,
      includeQr: raw.includeQr === true,
    };
  }
  function markup(value = {}, prefix = "print", disabled = false) {
    const s = settings(value),
      esc = (v) =>
        String(v ?? "").replace(
          /[&<>"']/g,
          (c) =>
            ({
              "&": "&amp;",
              "<": "&lt;",
              ">": "&gt;",
              '"': "&quot;",
              "'": "&#39;",
            })[c],
        ),
      off = disabled ? "disabled" : "";
    return `<div class="header-fields" data-output-settings="${prefix}">${[
      ["title", "시험지 제목"],
      ["subtitle", "부제"],
      ["metaRight", "오른쪽 표시"],
    ]
      .map(
        ([key, label]) =>
          `<label>${label}<input data-output-field="${key}" value="${esc(s.header[key])}" maxlength="${key === "subtitle" ? 120 : key === "title" ? 80 : 60}" ${off}></label>`,
      )
      .join(
        "",
      )}<label>한 쪽 문항 수<select data-output-field="qpp" ${off}>${supportedQpp.map((n) => `<option value="${n}" ${s.qpp === n ? "selected" : ""}>${n}문항</option>`).join("")}</select></label>${[
      ["showNameLine", "이름란"],
      ["showScoreLine", "점수란"],
      ["includeQr", "QR 포함"],
    ]
      .map(
        ([key, label]) =>
          `<label class="check"><input type="checkbox" data-output-field="${key}" ${(key === "includeQr" ? s.includeQr : s.header[key]) ? "checked" : ""} ${off}>${label}</label>`,
      )
      .join(
        "",
      )}<p class="muted">학생은 학생 포털의 ‘내 시험지’에서 확인합니다. QR은 필요할 때만 포함하세요.</p></div>`;
  }
  function read(element, current) {
    const next = settings(current),
      key = element.dataset.outputField,
      value = element.type === "checkbox" ? element.checked : element.value;
    if (key === "qpp") next.qpp = Number(value);
    else if (key === "includeQr") next.includeQr = value === true;
    else next.header[key] = value;
    return next;
  }
  function applyUrl(url, value) {
    const s = settings(value);
    url.searchParams.set("qpp", String(s.qpp));
    url.searchParams.set("submitQr", "0");
    url.searchParams.set("solQr", s.includeQr ? "1" : "0");
    url.searchParams.set("portalQr", "1");
    url.searchParams.set("preRegistered", "1");
    url.searchParams.set("assignmentRegistered", "1");
    return url;
  }
  function engineUrl(path, base) {
    const url = new URL(path, base);
    url.searchParams.set("archive2Context", "archive2");
    url.searchParams.set("archive2OutputContract", contractApi().CONTRACT_VERSION);
    // Static hosts may retain an older inline engine at the unversioned URL.
    url.searchParams.set("v", "20261010-sol-qpp1-atomicmath-2");
    return url;
  }
  function outputEnvelopeUrl(path, base, envelope, options = {}) {
    const url = engineUrl(path, base);
    url.searchParams.set("outputRequestId", envelope.outputRequestId);
    url.searchParams.set("outputOwnerId", envelope.ownerId);
    url.searchParams.set("mode", envelope.mode);
    url.searchParams.set("q", String(envelope.questionCount));
    applyUrl(url, {
      header: envelope.meta?.printHeaderOptions,
      qpp: envelope.meta?.qpp,
      includeQr: envelope.meta?.includeQr,
    });
    const qpp = Number(envelope.meta?.qpp);
    const sourceKind = envelope.meta?.sourceKind ?? envelope.sourceKind;
    if (contractApi().supportsQpp(qpp, sourceKind)) url.searchParams.set("qpp", String(qpp));
    if (options.studio) url.searchParams.set("studio", "1");
    if (options.preview) {
      url.searchParams.set("archive2Review", "1");
      url.searchParams.set("preview", "1");
    }
    if (options.assignmentId) url.searchParams.set("assignmentId", options.assignmentId);
    return url;
  }
  return {
    displayTitle,
    materialKind,
    matchesMaterial,
    normalize,
    settings,
    markup,
    read,
    applyUrl,
    engineUrl,
    outputEnvelopeUrl,
    outputOwnerId,
    createOutputStore,
    measureOutputEnvelope,
    publishOutputEnvelope,
    publishOutputEnvelopeMode,
    readOutputEnvelope,
    storeOutputEnvelope,
  };
});
