/* Canonical engine.html adapter. This file contains orchestration, not a renderer. */
function setArchiveBuildEvidence(name, value, ctx) {
    if (ctx) ctx.diagnostics[name] = value;
    else document.documentElement.dataset[name] = value;
}

function installArchiveReviewPreviewBridgeReceiver(runtimeProvider) {
    if (typeof window.APReviewPreviewBridge?.installReviewPreviewReceiver !== 'function') return null;
    return window.APReviewPreviewBridge.installReviewPreviewReceiver({
        windowRef: window,
        runtimeProvider: runtimeProvider || (() => archiveScreenRuntime),
    });
}

function setArchiveQpp(qpp) {
    if (archiveScreenRuntime) return archiveScreenRuntime.request({ type: 'QPP_CHANGE', payload: { qpp: Number(qpp) }, foreground: true });
    AppState.qpp = Number(qpp);
    return render();
}

// The narrow reader reflows already-rendered A4 pages on screen only. Measure
// both print gates against those same pages without the reader stylesheet.
// Stay synchronous: no frame or asynchronous preparation may see this layout.
function assertArchiveRuntimePrintLayout(mode) {
    const verify = () => {
        bindArchiveRuntimePrintReadiness();
        window.APEqualSlotEngine?.assertReady(document.getElementById('print-area'));
    };
    if (mode !== 'vector') return verify();
    const media = window.matchMedia('screen and (max-width: 640px)');
    const sheet = media.matches && document.querySelector('link[rel="stylesheet"][href^="archive2-preview-mobile.css"]')?.sheet;
    if (!sheet || sheet.disabled) return verify();

    const snapshot = archiveScreenRuntime.activeSnapshot;
    const { scrollX, scrollY } = window;
    const restorePosition = () => {
        if (media.matches && archiveScreenRuntime?.activeSnapshot === snapshot &&
            (window.scrollX !== scrollX || window.scrollY !== scrollY))
            window.scrollTo({ left: scrollX, top: scrollY, behavior: 'instant' });
    };
    sheet.disabled = true;
    try {
        verify();
    } finally {
        sheet.disabled = false;
        restorePosition();
    }
    // Chrome also clamps the scroll position to the shorter print layout while
    // the system dialog is open. Let screen media settle before restoring it.
    return () => window.requestAnimationFrame(restorePosition);
}

function bindArchiveRuntimePrintReadiness() {
    const runtime = archiveScreenRuntime;
    const snapshot = runtime.activeSnapshot;
    const candidate = runtime.committedCandidate;
    if (snapshot?.commonHardGateEvidence) {
        const preflight = window.APArchiveSnapshotContract.preflight(snapshot, candidate);
        document.documentElement.dataset.apSnapshotPrintPreflight = JSON.stringify(preflight);
        if (!preflight.pass) throw new Error('PRINT_SNAPSHOT_PREFLIGHT_GATE:' + Object.keys(preflight.gates).filter(k => !preflight.gates[k]).join(','));
    }
    if (!snapshot || snapshot.status !== 'ACTIVE' || snapshot.rootNode !== document.getElementById('print-area') ||
        snapshot.sessionId !== candidate?.source.targetSessionId || snapshot.key !== window.APRenderStateNormalizer.computeSnapshotKey(candidate)) throw new Error('PRINT_ACTIVE_BINDING_FAILED');
    if (window.APRenderLoop.unrenderedMathCount(snapshot.rootNode)) throw new Error('MATH_TYPESET_INCOMPLETE');
    const tracker = window.APPrintRuntime.createReadinessTracker('ArchiveAdapter');
    tracker.begin({ snapshotId: snapshot.snapshotId, sessionId: snapshot.sessionId });
    for (const event of snapshot.readinessEvidence.events) tracker.mark(event.state, { ...event.evidence, snapshotId: snapshot.snapshotId });
    archiveReadinessTracker = tracker;
}

async function initArchiveScreenRuntime() {
    installArchivePreviewWitness();
    const params = new URLSearchParams(window.location.search);
    const originalKey=params.get('originalSnapshot');
    const strictOutput = params.get('archive2Context') === 'archive2' || params.has('archive2OutputContract') || params.has('outputRequestId');
    if (strictOutput) {
        try {
            const contract = window.Archive2OutputContract;
            const outputRequestId = params.get('outputRequestId') || '';
            const ownerId = params.get('outputOwnerId') || '';
            if (!contract || params.get('archive2OutputContract') !== contract.CONTRACT_VERSION)
                throw new Error('출력 계약 버전이 맞지 않습니다. 원본에서 다시 열어 주세요.');
            if (!outputRequestId || !ownerId)
                throw new Error('출력 요청 ID가 없습니다. 원본에서 다시 열어 주세요.');
            const expectedMode = params.get('mode') || '';
            const loadedEnvelope = window.__AP_OUTPUT_ENVELOPE__ || await window.Archive2Output.readOutputEnvelope(
                outputRequestId,
                ownerId,
                expectedMode,
            );
            if (window.__AP_OUTPUT_ENVELOPE__) {
                await contract.validateOutputEnvelope(loadedEnvelope, {
                    outputRequestId,
                    ownerId,
                    mode: expectedMode || undefined,
                });
            }
            const envelope = window.APRenderStateNormalizer.copy(loadedEnvelope);
            if (!Array.isArray(envelope.questions) || envelope.questions.length !== envelope.questionCount)
                throw new Error('출력 문항 snapshot이 불완전합니다. 원본에서 다시 열어 주세요.');
            if (params.has('q') && Number(params.get('q')) !== envelope.questionCount)
                throw new Error('요청 문항 수가 snapshot과 다릅니다. 원본에서 다시 열어 주세요.');
            if (params.has('qpp') && Number(params.get('qpp')) !== Number(envelope.meta.qpp))
                throw new Error('쪽당 문항 수가 snapshot과 다릅니다. 원본에서 다시 열어 주세요.');
            const meta = envelope.meta;
            const sourceArchiveFile = String(meta.sourceArchiveFile || envelope.sourceId || '').trim();
            if (!sourceArchiveFile || /(?:^|[\\/])\.\.(?:[\\/]|$)/.test(sourceArchiveFile))
                throw new Error('원본 출처를 확인할 수 없습니다. 원본에서 다시 열어 주세요.');
            const outcome = await archiveScreenRuntime.request({
                type: 'SOURCE_CHANGE',
                foreground: true,
                payload: {
                    sourceKind: 'review-snapshot',
                    frozenSource: envelope.sourceKind === 'assignment' || Boolean(envelope.assignmentId),
                    questionUids: envelope.questionUids,
                    sourceArchiveFile,
                    questionBank: params.get('studentReview') === '1' && window.ArchiveStudentSvgRefresh
                        ? await window.ArchiveStudentSvgRefresh.refresh(envelope.questions, envelope)
                        : envelope.questions,
                    examTitle: meta.identityTitle || meta.title || sourceArchiveFile.split('/').pop().replace(/\.js$/, ''),
                    examDisplayTitle: meta.printHeaderOptions?.title,
                    printHeaderOptions: meta.printHeaderOptions,
                    mode: envelope.mode,
                    qpp: Number(meta.qpp || 4),
                    sourceRequestId: envelope.outputRequestId,
                    outputEnvelope: envelope,
                },
            });
            if (!outcome.ok) throw new Error(outcome.code);
            const renderOutcome = window.__AP_RENDER_READY__ ? await window.__AP_RENDER_READY__ : outcome;
            if (renderOutcome?.ok === false) throw new Error(renderOutcome.message || renderOutcome.code || '출력 렌더링이 완료되지 않았습니다.');
            const pageCount = document.querySelectorAll('#print-area .page').length;
            if (!pageCount) throw new Error('렌더링된 시험지 페이지가 없습니다.');
            window.__AP_OUTPUT_ENVELOPE_READY__ = {
                contractVersion: envelope.contractVersion,
                outputRequestId: envelope.outputRequestId,
                payloadHash: envelope.payloadHash,
            };
            const readiness = await window.Archive2PdfReadiness.assertReady({
                contractVersion: envelope.contractVersion,
                outputRequestId: envelope.outputRequestId,
                payloadHash: envelope.payloadHash,
            });
            window.__AP_OUTPUT_RENDER_READY__ = {
                contractVersion: envelope.contractVersion,
                outputRequestId: envelope.outputRequestId,
                payloadHash: envelope.payloadHash,
                pageCount: readiness.pageCount,
            };
            window.Archive2ReaderControls?.setReady(true, envelope.mode);
        } catch (error) {
            showArchiveDataLoadError(error?.message || '출력 envelope를 확인할 수 없습니다. 원본에서 다시 열어 주세요.');
            window.__AP_OUTPUT_RENDER_ERROR__ = String(error?.message || error || 'envelope error');
        }
        return;
    }
    if(originalKey){
        showArchiveDataLoadError('이전 출력 데이터는 더 이상 사용할 수 없습니다. 최근 출제 또는 저장한 시험지에서 다시 열어 주세요.');
        return;
    }
    const launch = params.get('data') ? null : readRecentArchiveEngineLaunch();
    const data = params.get('data') || launch?.data;
    if (!data) {
        // A review iframe receives its first source from the parent bridge.
        // It must not attempt the normal URL/file source loader before READY.
        if (params.get('reviewBridge') === '1') return;
        showArchiveDataLoadError('시험지 데이터가 전달되지 않았습니다. 아카이브에서 시험지를 다시 선택해 주세요.');
        return;
    }
    if (!normalizeArchiveExamScriptPath(data)) { showArchiveDataLoadError(); return; }
    const outcome = await archiveScreenRuntime.request({
        type: 'SOURCE_CHANGE', foreground: true,
        payload: { safeDataUrl: data, mode: params.get('mode') || launch?.mode || 'exam', qpp: Number(params.get('qpp') || launch?.qpp || 4), title: params.get('title') || launch?.title || '' }
    });
    if (!outcome.ok && !archiveScreenRuntime.currentSession) {
        document.documentElement.dataset.apRenderError = outcome.code;
        showArchiveDataLoadError(String(outcome.code).startsWith('SOURCE_LOAD_FAILED')
            ? '시험지 데이터를 불러올 수 없습니다. 아카이브에서 다시 출력해 주세요.'
            : '시험지 렌더링 중 오류가 발생했습니다. 개발자 도구의 apRenderError 값을 확인해 주세요.');
    }
    if (outcome.ok) window.Archive2ReaderControls?.setReady(true, AppState.mode);
}

function createArchiveScreenRuntime() {
    const N = window.APRenderStateNormalizer;
    const effects = window.APSideEffectLedger.create();
    let sourceRequestSerial = 0;
    let runtime;
    let idleHandle = null;
    let idleHandleIsIdleCallback = false;
    let lastUserActivityAt = performance.now();
    let prewarmGeneration = 0;
    let activePrewarmMode = '';
    const PREWARM_QUIET_MS = 1000;
    const BACKGROUND_SOLUTION_STAGING_BATCH_SIZE = 1;
    const BACKGROUND_SOLUTION_CHUNK_BATCH_SIZE = 8;
    const prewarmAudit = [];
    const recordPrewarm = (event, details = {}) => {
        const entry = { event, at: Math.round(performance.now()), ...details };
        prewarmAudit.push(entry);
        if (prewarmAudit.length > 40) prewarmAudit.shift();
        window.__AP_PREWARM_AUDIT__ = prewarmAudit;
    };
    function cancelIdlePrewarm() {
        if (idleHandle === null) return;
        if (idleHandleIsIdleCallback && window.cancelIdleCallback) cancelIdleCallback(idleHandle);
        else clearTimeout(idleHandle);
        idleHandle = null;
        idleHandleIsIdleCallback = false;
    }
    function prewarmEligible(candidate) {
        if (!candidate || candidate.source?.sourceKind === 'review-snapshot' || candidate.qrState?.renderSubmit || candidate.qrState?.renderSubmitQr || candidate.qrState?.renderSolution) return false;
        const params = new URL(candidate.environment.url).searchParams;
        return params.get('prewarm') !== '0'
            && params.get('snapshotCache') !== '0'
            && params.get('qr') !== '1'
            && params.get('reviewBridge') !== '1'
            && params.get('preview') !== '1'
            && params.get('submitQr') !== '1'
            && params.get('showSubmitQr') !== '1'
            && params.get('solQr') !== '1'
            && params.get('renderAuthorityDualRun') !== '1'
            && params.get('layoutPlanner') !== 'observed'
            && params.get('measurement') !== 'legacy';
    }
    function modeSnapshotMatches(candidate, mode) {
        const session = runtime.currentSession;
        const snapshot = session?.modeSnapshots?.[mode];
        if (!snapshot || snapshot.status !== 'READY' || snapshot.sessionId !== session.sessionId) return false;
        const targetUrl = new URL(candidate.environment.url);
        targetUrl.searchParams.set('mode', mode);
        targetUrl.searchParams.set('qpp', String(candidate.qpp));
        const target = N.createCandidate({ ...candidate, mode, environment: { ...candidate.environment, url: targetUrl.href } });
        return snapshot.key === N.computeSnapshotKey(target);
    }
    function cancelPrewarm(reason) {
        cancelIdlePrewarm();
        prewarmGeneration += 1;
        if (activePrewarmMode) {
            recordPrewarm('cancel-requested', { mode: activePrewarmMode, reason });
            activePrewarmMode = '';
            runtime?.cancelBackground?.();
        }
    }
    function scheduleIdleWork(work, generation, minimumDelay = PREWARM_QUIET_MS) {
        cancelIdlePrewarm();
        const trySchedule = () => {
            if (generation !== prewarmGeneration) return;
            const quietFor = performance.now() - lastUserActivityAt;
            const quietRemaining = Math.max(0, PREWARM_QUIET_MS - quietFor);
            if (document.visibilityState === 'hidden' || quietRemaining > 0) {
                idleHandleIsIdleCallback = false;
                idleHandle = setTimeout(() => { idleHandle = null; trySchedule(); }, Math.max(quietRemaining, 250));
                return;
            }
            if (!window.requestIdleCallback) {
                idleHandleIsIdleCallback = false;
                idleHandle = setTimeout(() => { idleHandle = null; work(); }, Math.max(0, minimumDelay));
                return;
            }
            idleHandleIsIdleCallback = true;
            idleHandle = requestIdleCallback(deadline => {
                idleHandle = null;
                idleHandleIsIdleCallback = false;
                if (generation !== prewarmGeneration) return;
                if (document.visibilityState === 'hidden' || deadline.timeRemaining() < 20) {
                    scheduleIdleWork(work, generation, 250);
                    return;
                }
                work();
            }, { timeout: Math.max(3000, minimumDelay + 2000) });
        };
        if (minimumDelay > 0) {
            idleHandleIsIdleCallback = false;
            idleHandle = setTimeout(() => { idleHandle = null; trySchedule(); }, minimumDelay);
        } else trySchedule();
    }
    function schedulePrewarm(ctx) {
        const candidate = ctx?.candidate;
        if (ctx?.background || !prewarmEligible(candidate)) return;
        cancelIdlePrewarm();
        const generation = ++prewarmGeneration;
        const preferred = candidate.mode === 'exam' ? ['sol', 'ans']
            : candidate.mode === 'sol' ? ['ans', 'exam'] : ['sol', 'exam'];
        recordPrewarm('scheduled', { generation, activeMode: candidate.mode, modeOrder: preferred });
        const next = () => {
            if (generation !== prewarmGeneration || runtime.committedCandidate !== candidate || !prewarmEligible(candidate)) return;
            if (typeof printPending !== 'undefined' && printPending) return;
            const mode = preferred.find(item => item !== candidate.mode && !modeSnapshotMatches(candidate, item));
            if (!mode) { recordPrewarm('queue-ready', { generation, activeMode: candidate.mode }); return; }
            scheduleIdleWork(() => {
                if (generation !== prewarmGeneration || runtime.committedCandidate !== candidate || !prewarmEligible(candidate)) return;
                if ((typeof printPending !== 'undefined' && printPending) || runtime.busy || document.visibilityState === 'hidden') {
                    scheduleIdleWork(next, generation, 250);
                    return;
                }
                activePrewarmMode = mode;
                recordPrewarm('started', { generation, mode });
                runtime.prewarm(mode).then(outcome => {
                    if (activePrewarmMode === mode) activePrewarmMode = '';
                    recordPrewarm(outcome.ok ? 'ready' : (outcome.code === 'DISCARDED_STALE' ? 'discarded' : 'not-ready'), {
                        generation, mode, code: outcome.code || '', visibleReadyMs: outcome.visibleReadyMs || null
                    });
                    if (generation === prewarmGeneration && runtime.committedCandidate === candidate && outcome.ok) next();
                }).catch(error => {
                    if (activePrewarmMode === mode) activePrewarmMode = '';
                    recordPrewarm('failed', { generation, mode, error: String(error?.message || error) });
                });
            }, generation);
        };
        next();
    }
    function recordUserActivity(event) {
        if (event?.isTrusted === false) return;
        lastUserActivityAt = performance.now();
        if (idleHandle === null && !activePrewarmMode) return;
        const candidate = runtime?.committedCandidate;
        cancelPrewarm(event?.type || 'user-input');
        if (candidate && prewarmEligible(candidate)) schedulePrewarm({ candidate });
    }
    const initialFingerprints = Object.freeze({ engine: 'archive-output-reminder-fit-20261106.1', renderAuthority: 'ap-render-authority-v2.2-phase1a', layoutAuthority: 'measured-production-v1-20260914.1', executor: 'solution-reminder-fit-20261106.1', pageLayout: 'engine-fullwidth-aware-20261010.2', font: 'Nanum-Myeongjo:400,700,800/mathjax-tex', asset: ARCHIVE_ASSET_CACHE_VERSION, qrPolicy: 'archive-qr-v2' });

    async function waitForArchiveFonts() {
        if (!document.fonts?.ready) return;
        // 글꼴 대기에 시간 예산(초과는 알림으로 남기고 계속, 이후 S07 게이트가 판정). APRenderLoop가 없으면 예전처럼 기다린다.
        if (window.APRenderLoop?.fontsReady) await window.APRenderLoop.fontsReady(document);
        else await document.fonts.ready;
        await raf();
    }

    function captureInput(intent, desired, committed) {
        if (typeof printPending !== 'undefined' && printPending && intent.type !== 'PRINT_STALE_REBUILD') throw new Error('PRINT_TRANSACTION_BUSY');
        const base = desired || committed?.input || {
            mode: 'exam', qpp: 4, header: {}, sourceKind: 'archive-source', safeDataUrl: '', sourceRequestId: '', title: '',
            url: window.location.href, fingerprints: initialFingerprints, profile: {}, layoutOptions: {}
        };
        const next = { ...base };
        const payload = intent.payload || {};
        let url = new URL(base.url);
        if (intent.type === 'SOURCE_CHANGE') {
            if (payload.sourceKind === 'review-snapshot') {
                if (!Array.isArray(payload.questionBank)) throw new Error('INVALID_REVIEW_SNAPSHOT');
                const sourceArchiveFile = String(payload.sourceArchiveFile || '').trim();
                if (!sourceArchiveFile || /(?:^|[\\/])\.\.(?:[\\/]|$)/.test(sourceArchiveFile)) throw new Error('INVALID_REVIEW_SOURCE_IDENTITY');
                next.sourceKind = 'review-snapshot';
                next.safeDataUrl = sourceArchiveFile;
                next.sourceRequestId = String(payload.sourceRequestId || `review-source-${sourceArchiveFile}`);
                next.reviewSnapshot = {
                    questionBank: payload.questionBank,
                    examTitle: payload.examTitle || payload.title || '',
                    examDisplayTitle: payload.examDisplayTitle || payload.displayTitle || '',
                    sourceArchiveFile,
                    frozenSource: payload.frozenSource === true,
                    questionUids: payload.questionUids,
                };
                next.sourceArchiveFile = sourceArchiveFile;
                next.bridgeEpoch = payload.bridgeEpoch;
                next.sourceEpoch = payload.sourceEpoch;
                next.revision = payload.revision;
                next.title = payload.examTitle || payload.title || '';
                next.header = payload.printHeaderOptions || {};
                next.mode = payload.mode || next.mode;
                next.qpp = payload.qpp ?? next.qpp;
                next.assetRevision = payload.assetRevision || '';
                url.searchParams.delete('data');
            } else {
                const safe = normalizeArchiveExamScriptPath(payload.safeDataUrl || payload.dataUrl || '');
                if (!safe) throw new Error('INVALID_SOURCE_PATH');
                next.sourceKind = 'archive-source';
                next.safeDataUrl = safe;
                next.sourceRequestId = `source-${++sourceRequestSerial}`;
                next.title = payload.title || '';
                next.header = payload.printHeaderOptions || {};
                next.mode = payload.mode || next.mode;
                next.qpp = payload.qpp ?? next.qpp;
                url.searchParams.set('data', safe);
            }
        }
        if (intent.type === 'MODE_CHANGE') {
            next.mode = intent.requestedMode;
            if (payload.printHeaderOptions) next.header = payload.printHeaderOptions;
        }
        if (url.searchParams.get('qr') === '1') next.mode = 'sol';
        if (intent.type === 'QPP_CHANGE') next.qpp = payload.qpp;
        if (intent.type === 'HEADER_CHANGE') next.header = { ...base.header, ...payload.printHeaderOptions };
        if (intent.type === 'QR_CHANGE') {
            for (const [key, value] of Object.entries(payload.qrState || {})) {
                if (!['submit', 'sol'].includes(key)) throw new Error('INVALID_QR_STATE');
                // 2026-11-01: 제출 QR 표시는 showSubmitQr(선생님 선택). submitQr는 반 출제 등록 신호라 건드리지 않는다.
                url.searchParams.set(key === 'submit' ? 'showSubmitQr' : 'solQr', value ? '1' : '0');
            }
        }
        if (intent.type === 'PROFILE_CHANGE') next.profile = { ...base.profile, ...payload.profile };
        const invalidation = { FONT_INVALIDATION: 'font', ASSET_INVALIDATION: 'asset', PAGE_LAYOUT_INVALIDATION: 'pageLayout', ENGINE_INVALIDATION: 'engine' }[intent.type];
        if (invalidation) next.fingerprints = { ...base.fingerprints, [invalidation]: String(payload.fingerprint || `${base.fingerprints[invalidation]}:${Date.now()}`) };
        if (!Object.hasOwn(N.MODE_MAP, next.mode)) throw new Error('INVALID_RENDER_MODE');
        if (!Number.isInteger(next.qpp) || next.qpp < 1 || next.qpp > 40) throw new Error('INVALID_QPP');
        url.searchParams.set('mode', next.mode);
        url.searchParams.set('qpp', String(next.qpp));
        const outputEnvelope = ['MODE_CHANGE', 'SOURCE_CHANGE'].includes(intent.type) ? payload.outputEnvelope : null;
        if (outputEnvelope) {
            const outputUrl = new URL(payload.outputUrl || base.url, base.url);
            if (outputUrl.origin !== new URL(base.url).origin || outputUrl.pathname !== new URL(base.url).pathname ||
                outputEnvelope.mode !== next.mode || outputUrl.searchParams.get('mode') !== next.mode ||
                outputUrl.searchParams.get('archive2Context') !== 'archive2' ||
                outputUrl.searchParams.get('archive2OutputContract') !== outputEnvelope.contractVersion ||
                outputUrl.searchParams.get('outputRequestId') !== outputEnvelope.outputRequestId ||
                outputUrl.searchParams.get('outputOwnerId') !== outputEnvelope.ownerId ||
                outputUrl.searchParams.get('q') !== String(outputEnvelope.questionCount) ||
                outputUrl.searchParams.get('qpp') !== String(outputEnvelope.meta?.qpp || next.qpp) ||
                (intent.type === 'MODE_CHANGE' && N.semanticDigest(outputEnvelope.meta?.printHeaderOptions || {}) !== N.semanticDigest(next.header || {})))
                throw new Error('OUTPUT_MODE_TRANSACTION_MISMATCH');
            url = outputUrl;
        }
        next.url = url.href;
        return N.copy(next);
    }

    async function loadSource(input, ctx) {
        if (input.sourceKind === 'review-snapshot') {
            const snapshot = input.reviewSnapshot;
            if (!snapshot || !Array.isArray(snapshot.questionBank)) throw new Error('INVALID_REVIEW_SNAPSHOT');
            const sourceArchiveFile = String(snapshot.sourceArchiveFile || input.sourceArchiveFile || input.safeDataUrl || '').trim();
            if (!sourceArchiveFile || /(?:^|[\\/])\.\.(?:[\\/]|$)/.test(sourceArchiveFile)) throw new Error('INVALID_REVIEW_SOURCE_IDENTITY');
            // 그림 이름(색인 중 이 시험지 몫)은 그리기 전에 붙는다: svg-accessibility-lazy.js
            if (window.APSvgAccessibilityLazy) await window.APSvgAccessibilityLazy.prepare(snapshot.questionBank, [sourceArchiveFile]);
            const data = snapshot.questionBank.map((question, index) => snapshot.frozenSource ? {...question,questionUid:snapshot.questionUids?.[index]||question.questionUid,sourceArchiveFile,sourceOrdinal:index+1} : window.mergeArchiveQuestionMetadata
                ? window.mergeArchiveQuestionMetadata(question, { sourceArchiveFile, sourceOrdinal: index + 1 })
                : question);
            const canonical = window.APRenderAuthority.normalizeArchiveQuestions(data, { sourceArchiveFile });
            const canonicalRenderData = N.canonicalRenderData(canonical, data);
            return N.copy({
                sourceKind: 'review-snapshot', sourceRequestId: input.sourceRequestId,
                safeDataUrl: sourceArchiveFile, sourceArchiveFile,
                bridgeEpoch: input.bridgeEpoch, sourceEpoch: input.sourceEpoch, revision: input.revision,
                canonicalRenderData, canonicalDataFingerprint: N.semanticDigest(canonicalRenderData),
                title: snapshot.examTitle || input.title || '수학 시험지',
                identityTitle: snapshot.examTitle || input.title || '수학 시험지',
                displayTitle: snapshot.examDisplayTitle || window.ExamDisplayTitle?.displayTitleOf?.(snapshot.examTitle || input.title || '', { fallback: '수학 시험지' }) || snapshot.examTitle || input.title || '수학 시험지',
                businessData: data.map(q => N.project(q, ['id', 'standardUnitKey', 'standardUnit', 'standardCourse']))
            });
        }
        const timeout = new AbortController();
        const timer = setTimeout(() => timeout.abort(), 15000);
        const abort = () => timeout.abort();
        ctx.abortSignal.addEventListener('abort', abort, { once: true });
        let sourceCode;
        try {
            const response = await (window.APArchiveData?.fetch || fetch)(input.safeDataUrl, { signal: timeout.signal, cache: 'no-cache' });
            if (!response.ok) throw new Error(`SOURCE_LOAD_FAILED:${response.status}`);
            sourceCode = await response.text();
        } finally { clearTimeout(timer); ctx.abortSignal.removeEventListener('abort', abort); }
        if (ctx.abortSignal.aborted) throw new Error('DISCARDED_STALE');
        // Source scripts are canonical archive data scripts. Fetch first so a
        // timed-out script can never execute later and overwrite source globals.
        const names = ['questionBank', 'examData', 'examTitle', 'examDisplayTitle'];
        const originals = names.map(name => [name, Object.getOwnPropertyDescriptor(window, name)]);
        let raw, title, displayTitle;
        const script = document.createElement('script');
        let scriptError = null;
        const onError = event => { scriptError = event.error || new Error(event.message); };
        try {
            names.forEach(name => { delete window[name]; });
            window.addEventListener('error', onError);
            // Several real banks declare top-level const helpers (U, q,
            // _solutionMap). Their scope belongs to this source load, so loading
            // another bank cannot collide with an earlier lexical declaration.
            script.textContent = `(function () {\n${sourceCode}\n}).call(window);`;
            document.body.appendChild(script);
            if (scriptError) throw scriptError;
            // questionBank가 있으면 그대로 쓴다. 없을 때만 window.examData(별칭 줄이 없는 원본 시험지 형식)로 읽는다.
            const bank = window.questionBank || window.examData;
            raw = Array.isArray(bank) ? bank : bank?.questions || bank?.problems;
            if (!Array.isArray(raw) || !raw.length) throw new Error('EMPTY_SOURCE_DATA');
            title = window.examTitle || (!window.questionBank && (window.examData?.title || window.examData?.examTitle)) || input.title || '수학 시험지';
            // 머리글에 찍는 제목만 읽기 쉬운 이름으로(식별 제목 title/identityTitle은 그대로). 해석할 수 없으면 원문.
            displayTitle = window.examDisplayTitle || window.ExamDisplayTitle?.displayTitleOf?.(title, { hint: input.title }) || title;
        } finally {
            window.removeEventListener('error', onError);
            script.remove();
            originals.forEach(([name, descriptor]) => { if (descriptor) Object.defineProperty(window, name, descriptor); else delete window[name]; });
        }
        if (window.__ARCHIVE_METADATA_READY__) await window.__ARCHIVE_METADATA_READY__;
        const sourceArchiveFile = String(input.safeDataUrl).replace(/^[^#?]*\/exams\//i, '').replace(/[?#].*$/, '').replace(/^\.?\//, '');
        if (window.APSvgAccessibilityLazy) await window.APSvgAccessibilityLazy.prepare(raw, [sourceArchiveFile]);
        const data = raw.map((question, index) => window.mergeArchiveQuestionMetadata ? window.mergeArchiveQuestionMetadata(question, { sourceArchiveFile, sourceOrdinal: index + 1 }) : question);
        const canonical = window.APRenderAuthority.normalizeArchiveQuestions(data, { sourceArchiveFile });
        const canonicalRenderData = N.canonicalRenderData(canonical, data);
        return N.copy({
            sourceKind: 'archive-source', sourceRequestId: input.sourceRequestId, safeDataUrl: input.safeDataUrl, sourceArchiveFile,
            bridgeEpoch: input.bridgeEpoch, sourceEpoch: input.sourceEpoch, revision: input.revision,
            canonicalRenderData, canonicalDataFingerprint: N.semanticDigest(canonicalRenderData),
            title, identityTitle: title, displayTitle,
            businessData: data.map(q => N.project(q, ['id', 'standardUnitKey', 'standardUnit', 'standardCourse']))
        });
    }

    function qrState(input, source) {
        const url = new URL(input.url), p = url.searchParams;
        const preview = p.get('preview') === '1';
        const submit = p.get('submitQr') === '1' || (p.get('submitQr') !== '0' && p.get('osqr') === '1');
        const showSubmitQr = p.get('showSubmitQr') === '1';
        const sol = p.get('solQr') === '1';
        const solution = p.get('portalQr')==='1'?new URL('../apmath/student/index.html',url):new URL(url);
        if(p.get('portalQr')==='1'){solution.searchParams.set('omr','1');if(p.get('assignmentId'))solution.searchParams.set('assignment_id',p.get('assignmentId'));}
        else{solution.searchParams.set('mode', 'sol'); solution.searchParams.set('qr', '1');}
        const hasClass = !!p.get('class');
        // 2026-11-01 사용자 결정: 제출 QR은 항상 학생 포털(OMR 목록)로 간다. 옛 ../check/ 는 쓰지 않는다.
        const target = new URL('../apmath/student/', url);
        target.searchParams.set('omr', '1');
        const today = new Date();
        const date = p.get('date') || `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;
        target.searchParams.set('exam', source.identityTitle || '시험지');
        target.searchParams.set('date', date);
        target.searchParams.set('q', p.get('q') || source.canonicalRenderData.length);
        if (p.get('data')) target.searchParams.set('archiveFile', p.get('data'));
        return N.copy({ submit, showSubmitQr, sol, preview, hasClass, renderSubmit: submit && !preview && input.mode === 'exam', renderSubmitQr: showSubmitQr && !preview && input.mode === 'exam', renderSolution: sol && !preview && input.mode === 'exam', solutionUrl: solution.href, submitUrl: target.href, assignmentDate: p.get('date') || getKstTodayString() });
    }

    async function prepare(input, ctx, committed) {
        const sameReviewSnapshot = input.sourceKind === 'review-snapshot'
            && committed?.source.sourceKind === 'review-snapshot'
            && committed.source.sourceRequestId === input.sourceRequestId
            && committed.source.sourceEpoch === input.sourceEpoch
            && committed.source.revision === input.revision;
        const source = sameReviewSnapshot || (input.sourceKind !== 'review-snapshot' && committed?.source.sourceRequestId === input.sourceRequestId)
            ? committed.source
            : await loadSource(input, ctx);
        const state = { title: source.title, identityTitle: source.identityTitle, displayTitle: source.displayTitle };
        const header = normalizePrintHeaderOptions(input.header, state);
        const qr = qrState(input, source);
        const params = new URL(input.url).searchParams;
        return N.createCandidate({
            input, mode: input.mode, qpp: input.qpp,
            source: { ...source, targetSessionId: ctx.requestedTargetSessionId },
            printHeaderOptions: header, qrState: qr,
            rendererMode: params.get('renderer') === 'legacy' ? 'legacy' : 'batch',
            profile: input.profile, layoutOptions: input.layoutOptions,
            environment: { url: input.url, solutionAuthority: params.get('solutionAuthority') || 'shared', answerAuthority: params.get('answerAuthority') || 'shared' },
            fingerprints: { ...input.fingerprints, qrPayload: N.semanticDigest(qr), printHeader: N.semanticDigest(header), profile: N.semanticDigest(input.profile) }
        });
    }

    async function build(ctx) {
        const candidate = ctx.candidate;
        ctx.buildState = {
            mode: candidate.mode, qpp: candidate.qpp, title: candidate.source.title, identityTitle: candidate.source.identityTitle,
            displayTitle: candidate.source.displayTitle, url: candidate.environment.url,
            assetRevision: candidate.input.assetRevision || candidate.fingerprints.asset || '',
            printHeaderOptions: candidate.printHeaderOptions, sourceArchiveFile: candidate.source.sourceArchiveFile,
            data: candidate.source.canonicalRenderData.map(q => q.renderInput), canonicalData: candidate.source.canonicalRenderData,
            layoutMeasurementLedger: null, solutionDecisionLedger: null, solutionObservedPlacementLedger: null
        };
        ctx.targetArea = document.createElement('div');
        ctx.targetArea.setAttribute('data-archive-build-root', ctx.transactionId);
        ctx.targetArea.style.cssText = 'position:absolute;left:-20000px;top:0;visibility:hidden;pointer-events:none;';
        ctx.targetArea.setAttribute('aria-hidden', 'true');
        ctx.buildHost = ctx.targetArea;
        ctx.stagingHost = document.createElement('div');
        ctx.stagingHost.setAttribute('data-archive-staging', ctx.transactionId);
        ctx.stagingHost.style.cssText = 'position:absolute;top:-9999px;left:0;visibility:hidden;width:83mm;';
        document.body.append(ctx.targetArea, ctx.stagingHost);
        ctx.metrics = window.APRenderLoop.start({ mode: candidate.mode, questions: ctx.buildState.data.length, transactionId: ctx.transactionId, requestGeneration: ctx.requestGeneration, sessionId: ctx.requestedTargetSessionId, foreground: ctx.foreground, publish: false });
        ctx.diagnostics = {};
        ctx.readinessTracker = window.APPrintRuntime.createReadinessTracker('ArchiveAdapter');
        ctx.readinessTracker.begin({ source: candidate.source.sourceArchiveFile, transactionId: ctx.transactionId });
        ctx.readinessTracker.mark('DATA_READY', { questions: ctx.buildState.data.length, sourceArchiveFile: candidate.source.sourceArchiveFile });
        const yieldBackgroundTypesetting = () => new Promise(resolve => setTimeout(resolve, 0));
        const typesetBackgroundBatches = async (label, targets, batchSize) => {
            let result = true;
            for (let offset = 0; offset < targets.length; offset += batchSize) {
                if (ctx.abortSignal.aborted) throw new Error('DISCARDED_STALE');
                result = await window.APRenderLoop.typeset(label, targets.slice(offset, offset + batchSize), ctx.metrics);
                if (ctx.abortSignal.aborted) throw new Error('DISCARDED_STALE');
                if (offset + batchSize < targets.length) {
                    await yieldBackgroundTypesetting();
                    if (ctx.abortSignal.aborted) throw new Error('DISCARDED_STALE');
                }
            }
            return result;
        };
        ctx.deps = {
            ...archiveExamDeps, ...archiveSolutionDeps, ...archiveAnswerDeps,
            appState: ctx.buildState, stagingHost: ctx.stagingHost, abortSignal: ctx.abortSignal,
            renderQuestionImageHTML: question => renderQuestionImageHTML(question, ctx.buildState),
            renderSolutionImageHTML: question => renderSolutionImageHTML(question, ctx.buildState),
            normalizeQuestionImageSources: root => normalizeQuestionImageSources(root, ctx.buildState),
            makePage: (area, type, pageNo) => makePage(area, type, pageNo, ctx.buildState),
            getArchiveQuestionSourceRef: (question, index) => getArchiveQuestionSourceRef(question, index, ctx.buildState),
            rendererMode: () => candidate.rendererMode,
            measurementMode: () => new URL(candidate.environment.url).searchParams.get('measurement') === 'legacy' ? 'legacy' : 'batch',
            layoutPlannerMode: () => new URL(candidate.environment.url).searchParams.get('layoutPlanner') === 'observed' ? 'observed' : 'authority',
            renderAuthorityDualRun: () => new URL(candidate.environment.url).searchParams.get('renderAuthorityDualRun') === '1',
            renderSolutionPlan: input => window.APArchiveLayoutMaterializer.solution({ ...input, deps: ctx.deps }),
            onLayoutPlan: evidence => {
                ctx.buildState.layoutAuthorityEvidence = evidence;
                ctx.diagnostics.apLayoutAuthorityProduction = JSON.stringify({ mode: evidence.mode, planner: evidence.planner, pages: evidence.pages, measuredBeforePlacement: evidence.measuredBeforePlacement, canonicalCloneCount: evidence.canonicalCloneCount });
            },
            clearMath: elements => window.MathJax?.typesetClear?.(elements),
            onSolutionProgress: progress => ctx.feedback?.progress(progress),
            typesetMath: async (label, elements) => {
                if (ctx.abortSignal.aborted) throw new Error('DISCARDED_STALE');
                if (ctx.background && label === 'solution-staging') {
                    const boxes = elements.flatMap(element => element.matches?.('.sol-box') ? [element] : [...(element.querySelectorAll?.('.sol-box') || [])]);
                    return typesetBackgroundBatches(label, boxes, BACKGROUND_SOLUTION_STAGING_BATCH_SIZE);
                }
                if (ctx.background && label === 'solution-planner-chunks') {
                    const chunks = elements.flatMap(element => element.matches?.('.sol-chunk') ? [element] : [...(element.querySelectorAll?.('.sol-chunk') || [])]);
                    return typesetBackgroundBatches(label, chunks, BACKGROUND_SOLUTION_CHUNK_BATCH_SIZE);
                }
                const result = await window.APRenderLoop.typeset(label, elements, ctx.metrics);
                if (ctx.abortSignal.aborted) throw new Error('DISCARDED_STALE');
                return result;
            },
            raf: async () => {
                if (ctx.abortSignal.aborted) throw new Error('DISCARDED_STALE');
                ctx.metrics.rafCount += 1; ctx.metrics.layoutBarrierCount += 1; await raf();
                if (ctx.abortSignal.aborted) throw new Error('DISCARDED_STALE');
            }
        };
        const fontStart = performance.now();
        await waitForArchiveFonts();
        ctx.metrics.fontWaitMs = performance.now() - fontStart;
        await ctx.deps.raf();
        await renderBody(ctx);
        if (!ctx.buildState.data.length && !ctx.targetArea.querySelector('.page')) {
            const emptyPage = ctx.deps.makePage(ctx.targetArea, candidate.mode, 1);
            const notice = document.createElement('div');
            notice.textContent = '현재 검수본에 문항이 없습니다.';
            notice.style.cssText = 'padding:24px;text-align:center;color:#64748b;font-size:12pt;';
            emptyPage.body.appendChild(notice);
        }
        await waitForArchiveFonts();
        ctx.readinessTracker.mark('RENDER_READY', { mode: candidate.mode, pages: ctx.targetArea.querySelectorAll('.page').length });
        window.APRenderLoop.finish(ctx.targetArea, ctx.metrics, false);
        return { rootNode: ctx.targetArea, sessionId: ctx.requestedTargetSessionId, pageCount: ctx.targetArea.querySelectorAll('.page').length, evidence: ctx.readinessTracker.snapshot() };
    }

    function validate(ctx) {
        if (ctx.result.rootNode !== ctx.targetArea || ctx.result.sessionId !== ctx.requestedTargetSessionId) throw new Error('ROOT_OWNERSHIP_MISMATCH');
        if (!ctx.result.pageCount || !ctx.targetArea.isConnected || getComputedStyle(ctx.targetArea).display === 'none') throw new Error('INVALID_RENDER_ROOT');
        if (!window.MathJax?.typesetPromise || window.APRenderLoop.unrenderedMathCount(ctx.targetArea)) throw new Error('MATH_TYPESET_INCOMPLETE');
        if (ctx.targetArea.querySelector('mjx-merror')) throw new Error('MATH_TYPESET_ERROR');
        const imageReadiness = ctx.deps.validateQuestionImageReadiness?.(ctx.targetArea);
        if (imageReadiness && !imageReadiness.ok) {
            const error = new Error(imageReadiness.code || 'QUESTION_IMAGE_READINESS_INCOMPLETE');
            error.code = imageReadiness.code || 'QUESTION_IMAGE_READINESS_INCOMPLETE';
            error.details = imageReadiness;
            throw error;
        }
        if ((ctx.candidate.qrState.renderSubmitQr || ctx.candidate.qrState.renderSolution) && typeof QRious !== 'function') throw new Error('QR_RUNTIME_UNAVAILABLE');
    }

    function capture(ctx) {
        const area = document.getElementById('print-area');
        const controls = [...document.querySelectorAll('#mode-ctrl input,#mode-ctrl button,#ctrl-title,#qpp-display')].map(node => ({ node, className: node.className, style: node.style.cssText, value: node.value, checked: node.checked, text: node.tagName === 'INPUT' ? null : node.textContent }));
        const outputEnvelopeGlobals = ['__AP_OUTPUT_ENVELOPE__', '__AP_OUTPUT_ENVELOPE_READY__', '__AP_OUTPUT_RENDER_READY__', '__AP_OUTPUT_RENDER_ERROR__']
            .map(key => [key, Object.getOwnPropertyDescriptor(window, key)]);
        return { area, parent: area.parentNode, nextSibling: area.nextSibling, appState: { ...AppState }, controls, outputEnvelopeGlobals,
            url: location.href, historyState: history.state, readiness: archiveReadinessTracker, metrics: window.__AP_RENDER_METRICS__,
            dataset: { ...document.documentElement.dataset }, scale: document.documentElement.style.getPropertyValue('--screen-page-scale'),
            snapshotOutputClass: document.documentElement.classList.contains('archive2-snapshot-output') };
    }
    function attach(ctx, journal) {
        journal.area.removeAttribute('id');
        ctx.targetArea.id = 'print-area';
        ctx.targetArea.removeAttribute('data-archive-build-root');
        ctx.targetArea.removeAttribute('aria-hidden');
        ctx.targetArea.removeAttribute('style');
        journal.parent.replaceChild(ctx.targetArea, journal.area);
    }
    function commit(ctx) {
        Object.assign(AppState, ctx.buildState);
        const outputEnvelope = ctx.intent?.payload?.outputEnvelope;
        if (outputEnvelope) {
            AppState.outputEnvelope = outputEnvelope;
            window.__AP_OUTPUT_ENVELOPE__ = outputEnvelope;
            window.__AP_OUTPUT_ENVELOPE_READY__ = {
                contractVersion: outputEnvelope.contractVersion,
                outputRequestId: outputEnvelope.outputRequestId,
                payloadHash: outputEnvelope.payloadHash,
            };
            window.__AP_OUTPUT_RENDER_READY__ = null;
            window.__AP_OUTPUT_RENDER_ERROR__ = null;
            document.documentElement.classList.add('archive2-snapshot-output');
        } else if (ctx.intentType === 'SOURCE_CHANGE') {
            delete AppState.outputEnvelope;
            delete window.__AP_OUTPUT_ENVELOPE__;
            delete window.__AP_OUTPUT_ENVELOPE_READY__;
            delete window.__AP_OUTPUT_RENDER_READY__;
            delete window.__AP_OUTPUT_RENDER_ERROR__;
            document.documentElement.classList.remove('archive2-snapshot-output');
        }
        archiveReadinessTracker = ctx.readinessTracker;
        window.__AP_RENDER_METRICS__ = ctx.metrics;
        document.querySelectorAll('.mode-tab').forEach(tab => tab.classList.toggle('active', tab.id === `btn-${ctx.candidate.mode}`));
        document.getElementById('ctrl-title').innerText = getDisplayTitle(AppState);
        document.getElementById('ctrl-title').title = getDisplayTitle(AppState);
        if (ctx.candidate.source?.displayTitle) document.title = window.ExamDisplayTitle?.titleWithMode?.(getDisplayTitle(AppState), ctx.candidate.mode) || `${getDisplayTitle(AppState)} · JS 아카이브`; // 탭·PDF 기본 파일 이름: 한글 제목 (+ 해설/정답)
        document.getElementById('qpp-display').innerText = `쪽당 ${AppState.qpp}문항`;
        renderPrintHeaderControls();
        // QR controls use the candidate until history becomes visible at the end.
        const qr = ctx.candidate.qrState;
        document.getElementById('chk-submit-qr').checked = qr.showSubmitQr;
        document.getElementById('chk-sol-qr').checked = qr.sol;
        const count = Number(qr.showSubmitQr) + Number(qr.sol);
        document.getElementById('btn-qr-output').textContent = count ? `QR 출력: ${count}개` : 'QR 출력: 없음';
        applyQrSolutionLockUI();
        Object.assign(document.documentElement.dataset, ctx.diagnostics);
        document.documentElement.dataset.apPrintReadiness = JSON.stringify(ctx.readinessTracker.snapshot());
        document.documentElement.dataset.apRenderMetrics = JSON.stringify(ctx.metrics);
        // 문항 하나의 수식 오류는 표식으로 남아 있다: 진단 배열·알림 띠를 ready 전에 확정한다(예외 없음, 문서 안 DOM은 건드리지 않는다).
        window.APRenderDiagnostics?.publish(ctx.targetArea);
        document.documentElement.dataset.apRenderReady = 'true';
        // No operation that may throw follows history. pushState is atomic on failure.
        const method = ctx.intentType === 'MODE_CHANGE' ? 'pushState' : 'replaceState';
        history[method](null, '', ctx.intent?.payload?.outputUrl || ctx.candidate.environment.url);
    }
    function rollback(ctx, journal) {
        ctx.targetArea?.removeAttribute('id');
        if (ctx.targetArea?.parentNode === journal.parent) journal.parent.replaceChild(journal.area, ctx.targetArea);
        else if (!journal.area.isConnected) journal.parent.insertBefore(journal.area, journal.nextSibling);
        journal.area.id = 'print-area';
        for (const key of Object.keys(AppState)) delete AppState[key];
        Object.assign(AppState, journal.appState);
        for (const [key, descriptor] of journal.outputEnvelopeGlobals || []) {
            if (descriptor) Object.defineProperty(window, key, descriptor);
            else delete window[key];
        }
        archiveReadinessTracker = journal.readiness;
        window.__AP_RENDER_METRICS__ = journal.metrics;
        for (const item of journal.controls) {
            item.node.className = item.className; item.node.style.cssText = item.style;
            if (item.text !== null) item.node.textContent = item.text;
            if (item.value !== undefined) item.node.value = item.value;
            if (item.checked !== undefined) item.node.checked = item.checked;
        }
        for (const key of Object.keys(document.documentElement.dataset)) delete document.documentElement.dataset[key];
        Object.assign(document.documentElement.dataset, journal.dataset);
        document.documentElement.classList.toggle('archive2-snapshot-output', journal.snapshotOutputClass);
        document.documentElement.style.setProperty('--screen-page-scale', journal.scale);
        window.APRenderDiagnostics?.publish(journal.area);
        if (location.href !== journal.url) history.replaceState(journal.historyState, '', journal.url);
    }
    function afterCommit(ctx) {
        ctx.sideEffectsAllowed = true;
        const c = ctx.candidate, p = new URL(c.environment.url).searchParams;
        if (!c.qrState.renderSubmit) return;
        const file = p.get('data') || '';
        const blueprintKey = file + '|' + c.source.businessData.map(q => q.id).join(',');
        effects.execute({ effectId: 'blueprint', key: blueprintKey, triggerEventId: ctx.transactionId, foreground: true, run: () => registerBlueprintToOS(c) });
        if (p.get('class')) {
            const key = [p.get('class'), c.qrState.assignmentDate, file, parseInt(p.get('q'), 10) || c.source.canonicalRenderData.length, 'archive'].join('|');
            effects.execute({ effectId: 'assignment', key, triggerEventId: ctx.transactionId, foreground: true, run: () => registerClassExamAssignmentToOS(c) });
        }
    }
    runtime = window.APScreenRuntime.create({
        captureInput, prepare, build, validate, capture, attach, commit, rollback, afterCommit,
        cacheModes: new URLSearchParams(location.search).get('snapshotCache') === '0' ? [] : ['ans', 'sol', 'exam'],
        enablePrewarm: new URLSearchParams(location.search).get('snapshotCache') !== '0',
        storeSnapshot(snapshot) { snapshot.rootNode.remove(); },
        freezeSnapshot(snapshot, ctx) {
            window.APArchiveSnapshotContract.freeze(snapshot, ctx);
        },
        canReuse: (snapshot, ctx) => window.APArchiveSnapshotContract.canReuse(snapshot, ctx),
        reuse(ctx, snapshot) {
            ctx.targetArea = snapshot.rootNode;
            ctx.buildState = { ...snapshot.buildState };
            ctx.diagnostics = { ...snapshot.diagnostics };
            ctx.metrics = window.APRenderLoop.start({ mode: snapshot.mode, transactionId: ctx.transactionId, requestGeneration: ctx.requestGeneration, sessionId: ctx.requestedTargetSessionId, foreground: ctx.foreground, publish: false });
            ctx.metrics.cacheStatus = 'HIT';
            ctx.readinessTracker = window.APPrintRuntime.createReadinessTracker('ArchiveAdapter');
            ctx.readinessTracker.begin({ snapshotId: snapshot.snapshotId });
            for (const event of snapshot.readinessEvidence.events) ctx.readinessTracker.mark(event.state, event.evidence);
            return { rootNode: snapshot.rootNode, sessionId: snapshot.sessionId, pageCount: snapshot.pageCount, evidence: ctx.readinessTracker.snapshot() };
        },
        cleanup(root) { if (!root) return; window.MathJax?.typesetClear?.([root]); root.remove(); },
        release(ctx) { if (ctx.stagingHost) { window.MathJax?.typesetClear?.([ctx.stagingHost]); ctx.stagingHost.remove(); } },
        visible: async () => { updateScreenFitScale(); await raf(); },
        onRequest(promise, ctx) {
            cancelPrewarm('foreground-request');
            window.__AP_RENDER_READY__ = promise;
            const mode = ctx.input.mode;
            const headerOptions = ctx.intent.payload?.printHeaderOptions;
            const retryModeChange = Boolean(runtime.currentSession && ctx.intentType === 'MODE_CHANGE');
            ctx.feedback = window.APArchiveRenderFeedback?.track(promise, {
                mode,
                questionCount: AppState.data?.length,
                retry: retryModeChange
                    ? () => headerOptions ? switchOutputEnvelopeMode(mode, headerOptions) : switchMode(mode)
                    : () => window.location.reload()
            });
        },
        observe(event, ctx) {
            if (ctx.background) {
                window.__AP_PREWARM_METRICS__ = ctx.metrics;
                recordPrewarm('background-' + event.toLowerCase(), { mode: ctx.candidate?.mode || '', requestGeneration: ctx.requestGeneration, visibleReadyMs: ctx.visibleReadyMs || null });
                return;
            }
            document.documentElement.dataset.apScreenRuntime = JSON.stringify({ event, transactionId: ctx.transactionId, requestGeneration: ctx.requestGeneration, state: ctx.state, error: ctx.error || null, committed: ctx.committed, visibleReadyMs: ctx.visibleReadyMs || null });
            if (event === 'VISIBLE_READY') {
                ctx.metrics.visibleReadyMs = ctx.visibleReadyMs;
                window.__AP_LAST_VISIBLE_AT__ = performance.now();
                schedulePrewarm(ctx);
            }
        }
    });
    document.addEventListener('pointerdown', recordUserActivity, { capture: true, passive: true });
    document.addEventListener('wheel', recordUserActivity, { capture: true, passive: true });
    document.addEventListener('keydown', recordUserActivity, true);
    document.addEventListener('input', recordUserActivity, { capture: true, passive: true });
    document.addEventListener('beforeprint', () => cancelPrewarm('beforeprint'), true);
    window.addEventListener('pagehide', () => cancelPrewarm('pagehide'));
    document.addEventListener('visibilitychange', () => {
        if (document.visibilityState === 'hidden') cancelPrewarm('document-hidden');
        else if (runtime.committedCandidate) schedulePrewarm({ candidate: runtime.committedCandidate });
    });
    window.addEventListener('afterprint', () => {
        if (runtime.committedCandidate) schedulePrewarm({ candidate: runtime.committedCandidate });
    });
    let fontReadyObserved = false;
    document.fonts?.ready.then(() => { fontReadyObserved = true; });
    document.fonts?.addEventListener('loadingdone', async () => {
        // Fonts loaded by this serialized build belong to its readiness barrier;
        // they must not supersede the user intent that caused the load.
        if (!fontReadyObserved || !runtime.currentSession || runtime.busy) return;
        const ready = window.__AP_RENDER_READY__;
        let outcome;
        try { outcome = await ready; } catch (_) { return; }
        if (outcome?.ok === true && window.__AP_RENDER_READY__ === ready &&
            runtime.currentSession && !runtime.busy)
            runtime.request({ type: 'FONT_INVALIDATION', reason: 'font-loadingdone', foreground: true });
    });
    window.__AP_SIDE_EFFECT_LEDGER__ = effects;
    return runtime;
}
