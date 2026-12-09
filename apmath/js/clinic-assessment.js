(function (root, factory) {
    const api = factory(root);
    if (typeof module === 'object' && module.exports) module.exports = api;
    else root.ClinicAssessment = api;
}(typeof globalThis !== 'undefined' ? globalThis : this, function (root) {
    'use strict';

    const CONTRACT_VERSION = 'apms-clinic-recommendation-assessment-v1';
    const SAVED_PAPER_SCHEMA = 'archive-saved-paper-v1';
    const RECOVERY_SCHEMA = 'apms-clinic-assessment-recovery-v1';
    const RECOVERY_STORAGE_KEY = 'APMS_CLINIC_ASSESSMENT_PENDING_V1';
    const MAX_RECOVERY_RECEIPT_BYTES = 500000;
    const ARCHIVE2_CONTRACT = 'archive2-v1';
    const UUID_V4 = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
    const QUESTION_UID = /^qid_v1_[a-f0-9]{64}$/;
    const MAX_PAPER_QUESTIONS = 50;
    const MAX_PAPERS_PER_BATCH = 8;
    const MAX_QUESTIONS_PER_STUDENT = MAX_PAPER_QUESTIONS * MAX_PAPERS_PER_BATCH;
    // Versioned, additive source provenance written into the existing immutable
    // marker (meta.clinicRecommendationAssessment). It never replaces the plan
    // signature or the recovery receipt; markers without it stay readable.
    const SOURCE_PROVENANCE_SCHEMA = 'clinic-source-provenance-v1';
    const MAX_SOURCE_PROVENANCE_RECIPIENTS = 60;
    const MAX_SOURCE_PROVENANCE_SIGNATURE_BYTES = 200000;
    const SOURCE_PROVENANCE_ID = /^[A-Za-z0-9_:.\-]{1,80}$/;
    const SOURCE_RELATION_KINDS = ['same_uid', 'similar_uid', 'ordinary_transfer'];

    function plainObject(value) {
        return Boolean(value && typeof value === 'object' && !Array.isArray(value));
    }

    function text(value) {
        return String(value == null ? '' : value).trim();
    }

    function unique(values) {
        return Array.from(new Set((Array.isArray(values) ? values : [])
            .map(value => text(value)).filter(Boolean)));
    }

    function stableStringify(value) {
        if (Array.isArray(value)) return `[${value.map(stableStringify).join(',')}]`;
        if (plainObject(value)) return `{${Object.keys(value).sort()
            .map(key => `${JSON.stringify(key)}:${stableStringify(value[key])}`).join(',')}}`;
        return JSON.stringify(value);
    }

    function clone(value) {
        if (typeof structuredClone === 'function') return structuredClone(value);
        return JSON.parse(JSON.stringify(value));
    }

    function freezeDeep(value) {
        if (!value || typeof value !== 'object' || Object.isFrozen(value)) return value;
        Object.freeze(value);
        Object.keys(value).forEach(key => freezeDeep(value[key]));
        return value;
    }

    function packUidOrder(uids) {
        let binary = '';
        for (const uid of Array.isArray(uids) ? uids : []) {
            if (!QUESTION_UID.test(text(uid))) throw error('INVALID_UID_ORDER', '추천 문항 UID 순서를 저장할 수 없습니다.');
            const digest = text(uid).slice(7);
            for (let index = 0; index < digest.length; index += 2) binary += String.fromCharCode(parseInt(digest.slice(index, index + 2), 16));
        }
        if (typeof btoa === 'function') return btoa(binary);
        if (typeof Buffer !== 'undefined') return Buffer.from(binary, 'binary').toString('base64');
        throw error('RECOVERY_ENCODING_UNAVAILABLE', '작업 확인 정보를 저장할 수 없습니다.');
    }

    function unpackUidOrder(packed, count) {
        const expectedCount = Number(count);
        if (!Number.isInteger(expectedCount) || expectedCount < 1 || expectedCount > MAX_QUESTIONS_PER_STUDENT) return null;
        let binary;
        try {
            binary = typeof atob === 'function'
                ? atob(String(packed || ''))
                : (typeof Buffer !== 'undefined' ? Buffer.from(String(packed || ''), 'base64').toString('binary') : '');
        } catch { return null; }
        if (binary.length !== expectedCount * 32) return null;
        const uids = [];
        for (let offset = 0; offset < binary.length; offset += 32) {
            let digest = '';
            for (let index = 0; index < 32; index++) digest += binary.charCodeAt(offset + index).toString(16).padStart(2, '0');
            uids.push(`qid_v1_${digest}`);
        }
        return uids;
    }

    function byteLength(value) {
        return new TextEncoder().encode(String(value)).byteLength;
    }

    async function sha256Hex(value, cryptoProvider = globalThis.crypto) {
        if (!cryptoProvider?.subtle || typeof TextEncoder === 'undefined') {
            throw error('RECOVERY_SIGNATURE_UNAVAILABLE', '작업 확인용 보안 서명을 만들 수 없습니다.');
        }
        const digest = new Uint8Array(await cryptoProvider.subtle.digest('SHA-256', new TextEncoder().encode(String(value))));
        return Array.from(digest, byte => byte.toString(16).padStart(2, '0')).join('');
    }

    function safeCoverage(value) {
        const source = plainObject(value) ? value : {};
        const sessionLimit = Number(source.sessionLimit);
        return {
            scope: text(source.scope) || 'class',
            from: text(source.from),
            to: text(source.to),
            limited: source.limited === true,
            sessionLimit: Number.isInteger(sessionLimit) && sessionLimit > 0 ? sessionLimit : null,
            ...(source.includeSeenQuestionUids === true ? { includeSeenQuestionUids: true } : {}),
            // 후보 선정 방식("틀린 유형 기준")을 계보 표식(meta.clinicRecommendationAssessment.coverage)에 한 값으로 남긴다.
            // 기본(개념 경로) 방식은 이 값을 쓰지 않아 기존 표식·서명이 그대로다.
            ...(source.selectionBasis === 'wrong_type' ? { selectionBasis: 'wrong_type' } : {}),
        };
    }

    function sourceIdentityFields(entry) {
        // Frozen identity tuple shared with the worker read model. Both sides
        // hash exactly this JSON array so a stored hash can be re-checked
        // against the immutable assignment row.
        return [
            entry.sourceAssignmentId,
            entry.classId,
            entry.sourceExamTitle,
            entry.sourceExamDate,
            entry.sourceQuestionCount,
            entry.sourceArchiveFile,
            entry.sourceSavedPaperId,
        ];
    }

    function sourceProvenanceError(message) {
        return error('INVALID_SOURCE_PROVENANCE', message);
    }

    function provenanceTargetScope(value) {
        if (value == null) return null;
        if (!plainObject(value)) throw sourceProvenanceError('기준 시험의 유형 범위를 확인할 수 없습니다.');
        const pathKey = text(value.pathKey);
        let parsed = null;
        try { parsed = JSON.parse(pathKey); } catch { parsed = null; }
        const validPath = Array.isArray(parsed) && parsed.length >= 4 && parsed.length <= 6 &&
            parsed.every(part => typeof part === 'string' && part);
        const pathDepth = validPath ? (value.pathDepth == null ? parsed.length : Number(value.pathDepth)) : 0;
        if (!validPath || !Number.isInteger(pathDepth) || pathDepth !== parsed.length) {
            throw sourceProvenanceError('기준 시험의 유형 경로를 확인할 수 없습니다.');
        }
        const rawBucket = value.difficultyBucket;
        const difficultyBucket = rawBucket == null || rawBucket === '' ? null : Number(rawBucket);
        if (difficultyBucket !== null &&
            (!Number.isInteger(difficultyBucket) || difficultyBucket < 1 || difficultyBucket > 5)) {
            throw sourceProvenanceError('기준 시험의 난이도 구간을 확인할 수 없습니다.');
        }
        const targetUidCount = Number(value.targetUidCount);
        if (!Number.isInteger(targetUidCount) || targetUidCount < 0 || targetUidCount > MAX_QUESTIONS_PER_STUDENT) {
            throw sourceProvenanceError('기준 시험의 유형 문항 수를 확인할 수 없습니다.');
        }
        return { pathKey, pathDepth, difficultyBucket, targetUidCount };
    }

    async function prepareSourceProvenance(value, selections, recommendationMode, cryptoProvider) {
        // Optional input: absent provenance keeps the previous marker shape.
        if (value == null) return null;
        if (!plainObject(value) || text(value.schema) !== SOURCE_PROVENANCE_SCHEMA) {
            throw sourceProvenanceError('기준 시험 출처 정보를 확인할 수 없습니다.');
        }
        const relationKind = text(value.relationKind).toLowerCase();
        if (!SOURCE_RELATION_KINDS.includes(relationKind) ||
            relationKind !== (recommendationMode || 'ordinary_transfer')) {
            throw sourceProvenanceError('추천 방식과 기준 시험 출처 유형이 일치하지 않습니다.');
        }
        const rawRecipients = Array.isArray(value.recipients) ? value.recipients : [];
        if (!rawRecipients.length || rawRecipients.length > MAX_SOURCE_PROVENANCE_RECIPIENTS) {
            throw sourceProvenanceError('기준 시험 출처의 수신 학생 수를 확인할 수 없습니다.');
        }
        const planned = new Map();
        for (const selection of Array.isArray(selections) ? selections : []) {
            const cls = classOf(selection);
            const studentId = text(selection?.studentId || selection?.student_id);
            const items = Array.isArray(selection?.items) ? selection.items : [];
            if (cls.classId && studentId && items.length) planned.set(`${cls.classId}|${studentId}`, cls.classId);
        }
        const seen = new Set();
        const recipients = [];
        for (const raw of rawRecipients) {
            if (!plainObject(raw)) throw sourceProvenanceError('기준 시험 출처 항목을 확인할 수 없습니다.');
            const studentId = text(raw.studentId);
            const classId = text(raw.classId);
            const key = `${classId}|${studentId}`;
            if (!studentId || !classId || !planned.has(key)) {
                throw sourceProvenanceError('기준 시험 출처와 이 시험의 수신 학생이 일치하지 않습니다.');
            }
            if (seen.has(key)) throw sourceProvenanceError('같은 학생의 기준 시험 출처가 두 번 들어 있습니다.');
            seen.add(key);
            const source = plainObject(raw.source) ? raw.source : {};
            const sourceAssignmentId = text(source.assignmentId);
            if (!SOURCE_PROVENANCE_ID.test(sourceAssignmentId)) {
                throw sourceProvenanceError('기준 시험 배정 ID를 확인할 수 없습니다.');
            }
            const sourceSessionId = text(source.sessionId);
            if (sourceSessionId && !SOURCE_PROVENANCE_ID.test(sourceSessionId)) {
                throw sourceProvenanceError('기준 시험 응시 ID를 확인할 수 없습니다.');
            }
            const sourceSavedPaperId = text(source.savedPaperId);
            if (sourceSavedPaperId && !SOURCE_PROVENANCE_ID.test(sourceSavedPaperId)) {
                throw sourceProvenanceError('기준 시험 저장 시험지 ID를 확인할 수 없습니다.');
            }
            const sourceExamTitle = text(source.examTitle);
            if (!sourceExamTitle || sourceExamTitle.length > 150) {
                throw sourceProvenanceError('기준 시험 제목을 확인할 수 없습니다.');
            }
            const sourceExamDate = dateString(source.examDate);
            if (!sourceExamDate) throw sourceProvenanceError('기준 시험 날짜를 확인할 수 없습니다.');
            const sourceArchiveFile = text(source.archiveFile);
            if (sourceArchiveFile.length > 300) {
                throw sourceProvenanceError('기준 시험 원본 경로를 확인할 수 없습니다.');
            }
            const sourceQuestionCount = Number(source.questionCount);
            if (!Number.isInteger(sourceQuestionCount) || sourceQuestionCount < 1 || sourceQuestionCount > 80) {
                throw sourceProvenanceError('기준 시험 문항 수를 확인할 수 없습니다.');
            }
            const resultSignature = text(raw.resultSignature);
            if (!resultSignature || byteLength(resultSignature) > MAX_SOURCE_PROVENANCE_SIGNATURE_BYTES) {
                throw sourceProvenanceError('기준 응시 확인 서명을 확인할 수 없습니다.');
            }
            const entry = {
                studentId,
                classId,
                sourceAssignmentId,
                sourceSessionId,
                sourceSavedPaperId,
                sourceExamTitle,
                sourceExamDate,
                sourceQuestionCount,
                sourceArchiveFile,
                targetScope: provenanceTargetScope(raw.targetScope),
            };
            entry.sourceIdentityHash = await sha256Hex(JSON.stringify(sourceIdentityFields(entry)), cryptoProvider);
            // The raw signature stays teacher-side; only its digest is frozen.
            entry.resultSignatureHash = await sha256Hex(resultSignature, cryptoProvider);
            recipients.push(entry);
        }
        if (recommendationMode && [...planned.keys()].some(key => !seen.has(key))) {
            throw sourceProvenanceError('모든 수신 학생의 기준 시험 출처를 확인해야 합니다.');
        }
        recipients.sort((a, b) => `${a.classId}|${a.studentId}`.localeCompare(`${b.classId}|${b.studentId}`));
        return { schema: SOURCE_PROVENANCE_SCHEMA, relationKind, recipients };
    }

    function cohortSourceProvenance(provenance, classId, studentIds) {
        if (!provenance) return null;
        const ids = new Set((studentIds || []).map(text));
        const recipients = provenance.recipients
            .filter(entry => entry.classId === classId && ids.has(entry.studentId))
            .map(entry => ({
                studentId: entry.studentId,
                classId: entry.classId,
                sourceAssignmentId: entry.sourceAssignmentId,
                ...(entry.sourceSessionId ? { sourceSessionId: entry.sourceSessionId } : {}),
                ...(entry.sourceSavedPaperId ? { sourceSavedPaperId: entry.sourceSavedPaperId } : {}),
                sourceExamTitle: entry.sourceExamTitle,
                sourceExamDate: entry.sourceExamDate,
                sourceQuestionCount: entry.sourceQuestionCount,
                sourceArchiveFile: entry.sourceArchiveFile,
                sourceIdentityHash: entry.sourceIdentityHash,
                resultSignatureHash: entry.resultSignatureHash,
                ...(entry.targetScope ? { targetScope: clone(entry.targetScope) } : {}),
            }));
        if (!recipients.length) return null;
        return { schema: SOURCE_PROVENANCE_SCHEMA, relationKind: provenance.relationKind, recipients };
    }

    function validRecoveryOperation(operation) {
        if (!plainObject(operation) || operation.schemaVersion !== RECOVERY_SCHEMA || !UUID_V4.test(text(operation.operationId)) ||
            !/^[0-9a-f]{64}$/i.test(text(operation.signature)) || !text(operation.title) ||
            !dateString(operation.examDate) || !text(operation.indexVersion) ||
            (operation.recommendationMode != null && !['same_uid', 'similar_uid'].includes(text(operation.recommendationMode))) ||
            !Array.isArray(operation.cohorts) || !operation.cohorts.length) return false;
        const batchIds = new Set();
        const assignmentBatchIds = new Set();
        for (const cohort of operation.cohorts) {
            if (!plainObject(cohort) || !Number.isInteger(Number(cohort.cohortIndex)) || !text(cohort.classId) ||
                !/^[0-9a-f]{64}$/i.test(text(cohort.recipientSignature)) ||
                !unpackUidOrder(cohort.uidOrderPacked, cohort.uidCount) ||
                !Array.isArray(cohort.contentBatches) || !cohort.contentBatches.length) return false;
            let paperCount = 0;
            const orderedPapers = [];
            for (const batch of cohort.contentBatches) {
                if (!plainObject(batch) || !UUID_V4.test(text(batch.saveBatchId)) || batchIds.has(text(batch.saveBatchId)) ||
                    !text(batch.contentGrade) || !Array.isArray(batch.papers) ||
                    batch.papers.length < 1 || batch.papers.length > MAX_PAPERS_PER_BATCH) return false;
                batchIds.add(text(batch.saveBatchId));
                for (let partIndex = 0; partIndex < batch.papers.length; partIndex++) {
                    const paper = batch.papers[partIndex];
                    if (!plainObject(paper) || Number(paper.partIndex) !== partIndex ||
                        !Number.isInteger(Number(paper.paperIndex)) || !Number.isInteger(Number(paper.paperCount)) ||
                        !Number.isInteger(Number(paper.questionCount)) || Number(paper.questionCount) < 1 || Number(paper.questionCount) > MAX_PAPER_QUESTIONS ||
                        !Number.isInteger(Number(paper.sequenceStart)) || !Number.isInteger(Number(paper.sequenceEnd)) ||
                        Number(paper.sequenceStart) < 1 || Number(paper.sequenceEnd) < Number(paper.sequenceStart) ||
                        Number(paper.sequenceEnd) - Number(paper.sequenceStart) + 1 !== Number(paper.questionCount) ||
                        Number(paper.sequenceEnd) > Number(cohort.uidCount) ||
                        !UUID_V4.test(text(paper.assignmentBatchId)) || assignmentBatchIds.has(text(paper.assignmentBatchId)) ||
                        !text(paper.title) || !dateString(paper.examDate) || text(paper.examDate) !== text(operation.examDate)) return false;
                    assignmentBatchIds.add(text(paper.assignmentBatchId));
                    orderedPapers.push(paper);
                    paperCount++;
                }
            }
            orderedPapers.sort((a, b) => Number(a.paperIndex) - Number(b.paperIndex));
            let nextSequenceNo = 1;
            for (let index = 0; index < orderedPapers.length; index++) {
                const paper = orderedPapers[index];
                if (Number(paper.paperIndex) !== index + 1 || Number(paper.sequenceStart) !== nextSequenceNo) return false;
                nextSequenceNo = Number(paper.sequenceEnd) + 1;
            }
            if (nextSequenceNo !== Number(cohort.uidCount) + 1) return false;
            for (const batch of cohort.contentBatches) {
                for (const paper of batch.papers) if (Number(paper.paperCount) !== paperCount ||
                    Number(paper.paperIndex) < 1 || Number(paper.paperIndex) > paperCount) return false;
            }
        }
        return true;
    }

    function error(code, message, details = {}) {
        const result = new Error(message || code);
        result.code = code;
        Object.assign(result, details);
        return result;
    }

    function makeUuid(createId) {
        const value = typeof createId === 'function'
            ? String(createId())
            : (globalThis.crypto && typeof globalThis.crypto.randomUUID === 'function'
                ? globalThis.crypto.randomUUID()
                : '');
        if (!UUID_V4.test(value)) throw error('UUID_UNAVAILABLE', '안전한 작업 ID를 만들 수 없습니다.');
        return value.toLowerCase();
    }

    function dateString(value) {
        const date = text(value);
        return /^\d{4}-\d{2}-\d{2}$/.test(date) ? date : '';
    }

    function normalizedRecommendationOptions(value) {
        const source = plainObject(value) ? value : {};
        const countPerStudent = Number(source.countPerStudent);
        if (!Number.isInteger(countPerStudent) || countPerStudent < 1 || countPerStudent > MAX_QUESTIONS_PER_STUDENT) {
            throw error('INVALID_RECOMMENDATION_OPTIONS', '학생별 추천 문항 수는 1~400 사이 정수여야 합니다.');
        }
        const difficultyMode = text(source.difficultyMode || 'match_wrong');
        if (!['match_wrong', 'selected'].includes(difficultyMode)) {
            throw error('INVALID_RECOMMENDATION_OPTIONS', '난이도 선택 값이 올바르지 않습니다.');
        }
        const selectedDifficultyBuckets = unique((source.selectedDifficultyBuckets || [])
            .map(value => Number(value)).filter(value => Number.isInteger(value) && value >= 1 && value <= 5))
            .map(Number).sort((a, b) => a - b);
        if (difficultyMode === 'selected' && !selectedDifficultyBuckets.length) {
            throw error('INVALID_RECOMMENDATION_OPTIONS', '직접 난이도를 고를 때는 1~5 중 하나 이상 선택해야 합니다.');
        }
        return {
            countPerStudent,
            difficultyMode,
            selectedDifficultyBuckets: difficultyMode === 'selected' ? selectedDifficultyBuckets : []
        };
    }

    function canonicalResultStatus(row) {
        const resultStatus = text(row?.result_status || row?.resultStatus).toLowerCase();
        const rawCorrect = row?.is_correct ?? row?.isCorrect;
        const isCorrect = rawCorrect === 0 || rawCorrect === '0' ? false
            : rawCorrect === 1 || rawCorrect === '1' ? true : null;
        if ((resultStatus === 'wrong' && isCorrect === true) ||
            (resultStatus === 'correct' && isCorrect === false)) return { status: 'unresolved', isCorrect: null, reason: 'result_status_conflict' };
        if (['partial', 'unchecked'].includes(resultStatus)) {
            if (isCorrect !== null) return { status: 'unresolved', isCorrect: null, reason: 'result_status_conflict' };
            return { status: resultStatus, isCorrect: null, reason: '' };
        }
        if (resultStatus === 'correct' || isCorrect === true) return { status: 'correct', isCorrect: true, reason: '' };
        if (resultStatus === 'wrong' || isCorrect === false) return { status: 'wrong', isCorrect: false, reason: '' };
        return { status: 'unresolved', isCorrect: null, reason: 'result_status_missing' };
    }

    function parseAssignmentPayload(assignment) {
        const raw = assignment?.mixed_payload_json;
        if (plainObject(raw)) return raw;
        if (typeof raw !== 'string' || !raw.trim()) return {};
        try {
            const value = JSON.parse(raw);
            return plainObject(value) ? value : {};
        } catch {
            return {};
        }
    }

    function sourceProvenanceOf(marker) {
        const value = plainObject(marker?.sourceProvenance) ? marker.sourceProvenance : null;
        if (!value || text(value.schema) !== SOURCE_PROVENANCE_SCHEMA) return null;
        const recipients = Array.isArray(value.recipients) ? value.recipients.filter(entry => plainObject(entry)) : [];
        if (!recipients.length) return null;
        return { schema: SOURCE_PROVENANCE_SCHEMA, relationKind: text(value.relationKind), recipients };
    }

    function readAssignmentSourceProvenance(assignment) {
        const parsed = assignmentMarker(assignment);
        return parsed ? parsed.sourceProvenance : null;
    }

    function assignmentMarker(assignment) {
        const payload = parseAssignmentPayload(assignment);
        const meta = plainObject(payload.meta) ? payload.meta : {};
        const marker = plainObject(meta.clinicRecommendationAssessment) ? meta.clinicRecommendationAssessment : null;
        const markerKind = text(marker?.kind).toUpperCase();
        const markerMode = text(marker?.recommendationMode).toLowerCase();
        const recommendationMode = markerKind === 'TRANSFER' && (!markerMode || markerMode === 'similar_uid') ? 'similar_uid'
            : markerKind === 'FOLLOW_UP' && ['same_uid', 'similar_uid'].includes(markerMode) ? markerMode : '';
        if (!marker || marker.schemaVersion !== CONTRACT_VERSION || !recommendationMode ||
            !/^[0-9a-f]{64}$/i.test(text(marker.signature))) return null;
        const markerUids = Array.isArray(marker.questionUids) ? marker.questionUids.map(text) : [];
        const metaUids = Array.isArray(meta.questionUids) ? meta.questionUids.map(text)
            : (Array.isArray(payload.questions) ? payload.questions.map(question => text(question?.questionUid)) : []);
        const assignmentCount = Number(assignment.question_count);
        if (!markerUids.length || markerUids.some(uid => !QUESTION_UID.test(uid)) ||
            markerUids.length !== assignmentCount ||
            stableStringify(markerUids) !== stableStringify(metaUids)) return null;
        return {
            payload,
            meta,
            marker,
            recommendationMode,
            provenanceKind: markerKind === 'TRANSFER' ? 'legacy_transfer' : 'follow_up',
            questionUids: markerUids,
            sourceProvenance: sourceProvenanceOf(marker),
        };
    }

    function historyPathOf(target) {
        const source = plainObject(target?.path) ? target.path : {};
        const fields = ['curriculumKey', 'courseKey', 'L1', 'L2', 'L3', 'L4'];
        const path = Object.fromEntries(fields.map(field => [field, text(source[field])]).filter(([, value]) => value));
        if (fields.slice(0, 4).some(field => !path[field]) || (path.L4 && !path.L3)) return null;
        const pathDepth = path.L4 ? 6 : path.L3 ? 5 : 4;
        const pathKey = JSON.stringify(fields.slice(0, pathDepth).map(field => path[field] || ''));
        const rawBucket = target?.difficultyBucket;
        const difficultyBucket = rawBucket == null ? null : rawBucket;
        return target?.pathDepth === pathDepth && text(target?.pathKey) === pathKey &&
            (difficultyBucket === null || (Number.isInteger(difficultyBucket) && difficultyBucket >= 1 && difficultyBucket <= 5))
            ? { path, pathDepth, pathKey, difficultyBucket } : null;
    }

    function summarizeWrongGroups(student) {
        const results = Array.isArray(student?.questionResults) ? student.questionResults : [];
        const wrongRows = results.filter(row => ['wrong', 'partial'].includes(text(row?.status).toLowerCase()));
        const ordersByUid = new Map();
        for (const row of results) {
            const uid = text(row?.questionUid);
            const orderNo = row?.orderNo;
            if (!QUESTION_UID.test(uid) || !Number.isInteger(orderNo) || orderNo < 1) continue;
            if (!ordersByUid.has(uid)) ordersByUid.set(uid, new Set());
            ordersByUid.get(uid).add(orderNo);
        }
        const duplicateUids = new Set([...ordersByUid].filter(([, orders]) => orders.size > 1).map(([uid]) => uid));
        const byOrder = new Map();
        let invalidMetaRefCount = 0;
        let unclassifiedWrongCount = 0;
        for (const row of wrongRows) {
            const orderNo = row?.orderNo;
            const uid = text(row?.questionUid);
            if (!Number.isInteger(orderNo) || orderNo < 1 || !QUESTION_UID.test(uid)) {
                invalidMetaRefCount++;
                unclassifiedWrongCount++;
            } else if (duplicateUids.has(uid)) {
                invalidMetaRefCount++;
                unclassifiedWrongCount++;
            } else {
                if (!byOrder.has(orderNo)) byOrder.set(orderNo, []);
                byOrder.get(orderNo).push(uid);
            }
        }
        const context = plainObject(student?.followUpContext) ? student.followUpContext : null;
        const targets = Array.isArray(context?.confirmedWrongByMeta) ? context.confirmedWrongByMeta : [];
        const claims = new Map();
        if (!context || (context.coverage?.wrongCount || 0) !== wrongRows.length) {
            invalidMetaRefCount += Math.max(1, wrongRows.length);
        } else {
            for (const target of targets) {
                const refs = Array.isArray(target?.questionRefs) ? target.questionRefs : [];
                const canonical = historyPathOf(target);
                const targetValid = Boolean(canonical && refs.length > 0 && target.observedWrongCount === refs.length);
                const seenOrders = new Set();
                if (!targetValid) invalidMetaRefCount++;
                for (const ref of refs) {
                    const orderNo = ref?.orderNo;
                    const uid = text(ref?.sourceQuestionUid);
                    const answerRows = byOrder.get(orderNo) || [];
                    const valid = targetValid && Number.isInteger(orderNo) && orderNo > 0 && !seenOrders.has(orderNo) &&
                        QUESTION_UID.test(uid) && Boolean(text(ref?.sourceArchiveFile)) &&
                        Number.isInteger(ref?.sourceQuestionOrdinal) && ref.sourceQuestionOrdinal > 0 &&
                        answerRows.length === 1 && answerRows[0] === uid;
                    if (!valid) invalidMetaRefCount++;
                    if (Number.isInteger(orderNo) && orderNo > 0) {
                        if (!claims.has(orderNo)) claims.set(orderNo, []);
                        claims.get(orderNo).push({ valid, uid, canonical });
                    }
                    seenOrders.add(orderNo);
                }
                if (!refs.length) invalidMetaRefCount++;
            }
        }
        const groups = new Map();
        for (const [orderNo, uids] of byOrder) {
            const matches = claims.get(orderNo) || [];
            if (uids.length !== 1 || matches.length !== 1 || !matches[0].valid || matches[0].uid !== uids[0]) {
                unclassifiedWrongCount += uids.length;
                if (uids.length > 1) invalidMetaRefCount++;
                continue;
            }
            const { canonical, uid } = matches[0];
            const key = JSON.stringify([canonical.pathKey, canonical.difficultyBucket]);
            if (!groups.has(key)) groups.set(key, { ...canonical, observedWrongCount: 0, uidCounts: new Map() });
            const group = groups.get(key);
            group.observedWrongCount++;
            group.uidCounts.set(uid, (group.uidCounts.get(uid) || 0) + 1);
        }
        return { groups: [...groups.values()], unclassifiedWrongCount, invalidMetaRefCount };
    }

    function summarizeHistory(input = {}) {
        const classId = text(input.classId || input.class_id);
        const assignments = Array.isArray(input.assignments) ? input.assignments : [];
        const outcomes = Array.isArray(input.outcomes) ? input.outcomes : [];
        const coverage = {
            assignmentCount: assignments.length, processedAssignmentCount: 0, cancelledAssignmentCount: 0,
            failedOutcomeLookupCount: 0, missingOutcomeCount: 0, duplicateAssignmentCount: 0, duplicateOutcomeCount: 0,
            foreignClassCount: 0, assignmentOutcomeMismatchCount: 0, duplicateStudentCount: 0,
            sessionIdentityConflictCount: 0, queryPartialAssignmentCount: 0, completeResultCount: 0,
            partialResultCount: 0, unresolvedResultCount: 0, pendingCount: 0, excludedCount: 0,
            cancelledPendingCount: 0, unclassifiedWrongCount: 0, invalidMetaRefCount: 0,
        };
        const assignmentsById = new Map();
        const outcomesById = new Map();
        const events = [];
        const studentsById = new Map();
        let queryIssue = !classId;

        for (const assignment of assignments) {
            const id = text(assignment?.assignmentId || assignment?.id);
            if (!classId || text(assignment?.classId || assignment?.class_id) !== classId) {
                coverage.foreignClassCount++;
                queryIssue = true;
            } else if (!id) {
                coverage.assignmentOutcomeMismatchCount++;
                queryIssue = true;
            } else {
                if (!assignmentsById.has(id)) assignmentsById.set(id, []);
                assignmentsById.get(id).push(assignment);
            }
        }
        for (const rows of assignmentsById.values()) {
            if (rows.length > 1) { coverage.duplicateAssignmentCount += rows.length - 1; queryIssue = true; }
            if (rows.some(row => row.cancelled === true || Boolean(text(row.cancelledAt || row.cancelled_at)))) coverage.cancelledAssignmentCount++;
        }
        for (const outcome of outcomes) {
            const id = text(outcome?.assignmentId || outcome?.assignment_id || outcome?.result?.assignment?.assignmentId);
            if (!id) { coverage.assignmentOutcomeMismatchCount++; queryIssue = true; continue; }
            if (!outcomesById.has(id)) outcomesById.set(id, []);
            outcomesById.get(id).push(outcome);
        }
        for (const [id, rows] of outcomesById) if (!assignmentsById.has(id)) {
            coverage.assignmentOutcomeMismatchCount += rows.length;
            queryIssue = true;
        }

        for (const [assignmentId, assignmentRows] of assignmentsById) {
            if (assignmentRows.length !== 1) continue;
            const assignment = assignmentRows[0];
            const rows = outcomesById.get(assignmentId) || [];
            if (!rows.length) { coverage.missingOutcomeCount++; queryIssue = true; continue; }
            if (rows.length > 1) { coverage.duplicateOutcomeCount += rows.length - 1; queryIssue = true; continue; }
            const outcome = rows[0];
            if (outcome?.error || !plainObject(outcome?.result)) { coverage.failedOutcomeLookupCount++; queryIssue = true; continue; }
            const result = outcome.result;
            const found = plainObject(result.assignment) ? result.assignment : {};
            const expectedMode = text(assignment.recommendationMode);
            if (text(outcome.assignmentId || outcome.assignment_id || found.assignmentId) !== assignmentId ||
                text(found.assignmentId) !== assignmentId || text(found.classId) !== classId ||
                !Array.isArray(result.students) ||
                (expectedMode && text(found.recommendationMode) !== expectedMode) ||
                (assignment.operationSignature && text(found.operationSignature) !== text(assignment.operationSignature))) {
                coverage.assignmentOutcomeMismatchCount++;
                queryIssue = true;
                continue;
            }
            if (result.coverage?.exactAssignment !== true || result.coverage?.queryCoverage?.complete !== true) {
                coverage.queryPartialAssignmentCount++;
                queryIssue = true;
            }
            const mode = assignment.provenanceKind === 'legacy_transfer' ? 'legacy_transfer'
                : ['same_uid', 'similar_uid'].includes(expectedMode) ? expectedMode : '';
            if (!mode) { coverage.assignmentOutcomeMismatchCount++; queryIssue = true; continue; }
            const hasResultCancellation = typeof found.cancelled === 'boolean' ||
                Object.prototype.hasOwnProperty.call(found, 'cancelledAt');
            const resultCancelled = hasResultCancellation
                ? found.cancelled === true || Boolean(text(found.cancelledAt))
                : assignment.cancelled === true || Boolean(text(assignment.cancelledAt || assignment.cancelled_at));
            const discoveredCancelled = assignment.cancelled === true || Boolean(text(assignment.cancelledAt || assignment.cancelled_at));
            if (resultCancelled !== discoveredCancelled) coverage.cancelledAssignmentCount += resultCancelled ? 1 : -1;
            coverage.processedAssignmentCount++;
            const byStudent = new Map();
            for (const student of Array.isArray(result.students) ? result.students : []) {
                const studentId = text(student?.studentId || student?.student_id);
                if (!studentId) { coverage.duplicateStudentCount++; queryIssue = true; continue; }
                if (!byStudent.has(studentId)) byStudent.set(studentId, []);
                byStudent.get(studentId).push(student);
            }
            for (const [studentId, duplicates] of byStudent) {
                if (duplicates.length !== 1) { coverage.duplicateStudentCount += duplicates.length - 1; queryIssue = true; continue; }
                events.push({
                    assignment,
                    resultAssignment: found,
                    assignmentId,
                    mode,
                    studentId,
                    student: duplicates[0],
                    followUpQueryEligible: result.coverage?.exactAssignment === true && result.coverage?.queryCoverage?.complete === true,
                });
            }
        }

        const sessions = new Map();
        for (const event of events) {
            const id = text(event.student.sessionId || event.student.session_id);
            if (!id) continue;
            if (!sessions.has(id)) sessions.set(id, new Set());
            sessions.get(id).add(`${event.assignmentId}\u0000${event.studentId}`);
        }
        const conflicts = new Set([...sessions].filter(([, owners]) => owners.size > 1).map(([id]) => id));
        coverage.sessionIdentityConflictCount = conflicts.size;
        if (conflicts.size) queryIssue = true;

        for (const event of events) {
            const { assignment, resultAssignment, assignmentId, mode, studentId, student } = event;
            const sessionId = text(student.sessionId || student.session_id);
            if (sessionId && conflicts.has(sessionId)) continue;
            const contextStatus = text(student.followUpContext?.status).toLowerCase();
            const rawStatus = text(student.status).toLowerCase();
            const excluded = student.excluded === true || rawStatus === 'excluded' || contextStatus === 'excluded';
            const hasResultCancellation = typeof resultAssignment.cancelled === 'boolean' ||
                Object.prototype.hasOwnProperty.call(resultAssignment, 'cancelledAt');
            const cancelled = hasResultCancellation
                ? resultAssignment.cancelled === true || Boolean(text(resultAssignment.cancelledAt))
                : assignment.cancelled === true || Boolean(text(assignment.cancelledAt || assignment.cancelled_at));
            const attemptStatus = excluded ? 'excluded' : !sessionId ? cancelled ? 'cancelled_pending' : 'pending'
                : rawStatus === 'partial' || contextStatus === 'partial' ? 'partial'
                    : rawStatus === 'result' && contextStatus === 'result' ? 'complete_result' : 'unresolved';
            const statusCountKey = attemptStatus === 'complete_result' ? 'completeResult'
                : attemptStatus === 'cancelled_pending' ? 'cancelledPending' : attemptStatus;
            const coverageKey = {
                complete_result: 'completeResultCount', partial: 'partialResultCount', unresolved: 'unresolvedResultCount',
                pending: 'pendingCount', excluded: 'excludedCount', cancelled_pending: 'cancelledPendingCount',
            }[attemptStatus];
            coverage[coverageKey]++;

            const observed = excluded || !sessionId
                ? { groups: [], unclassifiedWrongCount: 0, invalidMetaRefCount: 0 }
                : summarizeWrongGroups(student);
            const followUpSourceEligible = attemptStatus === 'complete_result' && event.followUpQueryEligible === true &&
                student.followUpContext?.recommendationInput?.eligible === true &&
                student.followUpContext?.coverage?.recommendationEligible === true;
            coverage.unclassifiedWrongCount += observed.unclassifiedWrongCount;
            coverage.invalidMetaRefCount += observed.invalidMetaRefCount;
            if (!studentsById.has(studentId)) studentsById.set(studentId, {
                studentId, studentName: text(student.studentName || student.student_name),
                coverage: { statusCounts: { completeResult: 0, partial: 0, unresolved: 0, pending: 0, excluded: 0, cancelledPending: 0 }, unclassifiedWrongCount: 0 },
                observedWrongCount: 0, uidCounts: new Map(), types: new Map(), history: [],
            });
            const aggregate = studentsById.get(studentId);
            if (!aggregate.studentName) aggregate.studentName = text(student.studentName || student.student_name);
            aggregate.coverage.statusCounts[statusCountKey]++;
            aggregate.coverage.unclassifiedWrongCount += observed.unclassifiedWrongCount;

            let eventWrongCount = 0;
            for (const group of observed.groups) {
                eventWrongCount += group.observedWrongCount;
                const key = JSON.stringify([group.pathKey, group.difficultyBucket]);
                if (!aggregate.types.has(key)) aggregate.types.set(key, {
                    path: group.path, pathDepth: group.pathDepth, pathKey: group.pathKey,
                    difficultyBucket: group.difficultyBucket, observedWrongCount: 0, assignments: new Set(),
                    uidCounts: new Map(), provenance: new Map(), followUpSources: new Map(),
                });
                const type = aggregate.types.get(key);
                type.observedWrongCount += group.observedWrongCount;
                type.assignments.add(assignmentId);
                if (!type.provenance.has(mode)) type.provenance.set(mode, { uids: new Map(), assignments: new Set() });
                const provenance = type.provenance.get(mode);
                provenance.assignments.add(assignmentId);
                for (const [uid, count] of group.uidCounts) {
                    provenance.uids.set(uid, (provenance.uids.get(uid) || 0) + count);
                    type.uidCounts.set(uid, (type.uidCounts.get(uid) || 0) + count);
                    aggregate.uidCounts.set(uid, (aggregate.uidCounts.get(uid) || 0) + count);
                }
                if (followUpSourceEligible) {
                    type.followUpSources.set(`${assignmentId}\u0000${sessionId}`, {
                        assignmentId,
                        sessionId,
                        targetUidCount: group.uidCounts.size,
                    });
                }
            }
            if (!excluded) aggregate.observedWrongCount += eventWrongCount;
            const sourceMetaStatus = text(student.followUpContext?.coverage?.metaCoverageStatus).toLowerCase();
            const hasMetaGaps = observed.unclassifiedWrongCount > 0 || observed.invalidMetaRefCount > 0;
            const metaCoverageStatus = ['pending', 'cancelled_pending', 'excluded'].includes(attemptStatus) ? 'not_observed'
                : ['not_observed', 'unresolved', 'partial'].includes(sourceMetaStatus) ? sourceMetaStatus
                    : attemptStatus === 'unresolved' ? 'unresolved' : attemptStatus === 'partial' ? 'partial'
                        : hasMetaGaps ? observed.groups.length ? 'partial' : 'unresolved'
                            : sourceMetaStatus === 'complete' ? 'complete' : 'unresolved';
            aggregate.history.push({
                assignmentId, examTitle: text(assignment.examTitle || assignment.exam_title),
                examDate: text(assignment.examDate || assignment.exam_date), mode, attemptStatus, cancelled,
                observedWrongCount: eventWrongCount, unclassifiedWrongCount: observed.unclassifiedWrongCount, metaCoverageStatus,
            });
        }

        const students = [...studentsById.values()].map(student => {
            const types = [...student.types.values()].map(type => {
                const provenanceCounts = {};
                for (const mode of ['same_uid', 'similar_uid', 'legacy_transfer']) {
                    const provenance = type.provenance.get(mode) || { uids: new Map(), assignments: new Set() };
                    const counts = [...provenance.uids.values()];
                    provenanceCounts[mode] = {
                        observedWrongCount: counts.reduce((sum, count) => sum + count, 0),
                        distinctQuestionUidCount: counts.length,
                        repeatUidCount: counts.filter(count => count > 1).length,
                        repeatUidObservationCount: counts.reduce((sum, count) => sum + count - 1, 0),
                        assignmentCount: provenance.assignments.size,
                    };
                }
                return {
                    path: { ...type.path }, pathDepth: type.pathDepth, pathKey: type.pathKey,
                    difficultyBucket: type.difficultyBucket, observedWrongCount: type.observedWrongCount,
                    distinctQuestionUidCount: type.uidCounts.size,
                    repeatUidCount: [...type.uidCounts.values()].filter(count => count > 1).length,
                    repeatUidObservationCount: [...type.uidCounts.values()].reduce((sum, count) => sum + count - 1, 0),
                    assignmentCount: type.assignments.size, provenanceCounts,
                    followUpSources: [...type.followUpSources.values()].sort((a, b) =>
                        b.assignmentId.localeCompare(a.assignmentId) || b.sessionId.localeCompare(a.sessionId)),
                };
            }).sort((a, b) => b.observedWrongCount - a.observedWrongCount || a.pathKey.localeCompare(b.pathKey) ||
                Number(a.difficultyBucket || 0) - Number(b.difficultyBucket || 0));
            const history = student.history.sort((a, b) => b.examDate.localeCompare(a.examDate) || b.assignmentId.localeCompare(a.assignmentId));
            return {
                studentId: student.studentId, studentName: student.studentName, coverage: student.coverage,
                observedWrongCount: student.observedWrongCount, distinctQuestionUidCount: student.uidCounts.size,
                repeatUidCount: [...student.uidCounts.values()].filter(count => count > 1).length,
                repeatUidObservationCount: [...student.uidCounts.values()].reduce((sum, count) => sum + count - 1, 0), types, history,
            };
        }).sort((a, b) => a.studentName.localeCompare(b.studentName) || a.studentId.localeCompare(b.studentId));
        const actualCount = coverage.completeResultCount + coverage.partialResultCount + coverage.unresolvedResultCount;
        const queryStatus = queryIssue ? 'partial' : !assignments.length ? 'empty' : 'complete';
        const latestResultStatus = !actualCount ? 'not_observed' : coverage.unresolvedResultCount ? 'unresolved'
            : coverage.partialResultCount ? 'partial' : 'complete';
        const metaRows = students.flatMap(student => student.history).filter(row =>
            !['pending', 'cancelled_pending', 'excluded'].includes(row.attemptStatus));
        const frozenMetaStatus = !metaRows.length ? 'not_observed' : metaRows.some(row => row.metaCoverageStatus === 'unresolved') ? 'unresolved'
            : metaRows.some(row => row.metaCoverageStatus === 'partial') ? 'partial'
                : metaRows.every(row => row.metaCoverageStatus === 'complete') ? 'complete' : 'unresolved';
        return freezeDeep({
            status: queryIssue ? 'partial' : !assignments.length ? 'empty' : 'ready',
            coverage: { ...coverage, queryStatus, latestResultStatus, frozenMetaStatus },
            students,
        });
    }

    function buildAttemptComparisonIndex(input = {}) {
        const classId = text(input.classId || input.class_id);
        const assignments = Array.isArray(input.assignments) ? input.assignments : [];
        const outcomes = Array.isArray(input.outcomes) ? input.outcomes : [];
        const coverage = {
            assignmentCount: assignments.length, exactCompleteAssignmentCount: 0,
            unavailableAssignmentCount: 0, duplicateAssignmentCount: 0,
            duplicateOutcomeCount: 0, identityConflictCount: 0,
            incompleteQueryAssignmentCount: 0, cancelledAssignmentCount: 0,
            malformedAssignmentCount: 0, malformedAttemptCount: 0,
        };
        const assignmentsById = new Map();
        const outcomesById = new Map();
        const sessionOwners = new Map();
        const candidatesByStudent = Object.create(null);
        const unavailableByStudent = Object.create(null);
        const assignmentIds = new Set();

        const addUnavailable = (studentId, key) => {
            const id = text(studentId);
            if (!id) return;
            if (!unavailableByStudent[id]) unavailableByStudent[id] = {
                partial: 0, unresolved: 0, pending: 0, excluded: 0, cancelled: 0,
                unsubmitted: 0, submissionNotReported: 0, malformed: 0,
            };
            unavailableByStudent[id][key]++;
        };
        const outcomeIdOf = outcome => text(outcome?.assignmentId || outcome?.assignment_id ||
            outcome?.result?.assignment?.assignmentId || outcome?.result?.assignment?.id);

        for (const assignment of assignments) {
            const id = text(assignment?.assignmentId || assignment?.id);
            const rowClassId = text(assignment?.classId || assignment?.class_id);
            if (!id) {
                coverage.malformedAssignmentCount++;
                continue;
            }
            assignmentIds.add(id);
            if (!assignmentsById.has(id)) assignmentsById.set(id, []);
            assignmentsById.get(id).push(assignment);
            if (!classId || rowClassId !== classId) coverage.malformedAssignmentCount++;
        }
        for (const rows of assignmentsById.values()) {
            if (rows.length > 1) coverage.duplicateAssignmentCount += rows.length - 1;
        }
        for (const outcome of outcomes) {
            const id = outcomeIdOf(outcome);
            if (!id) {
                coverage.malformedAssignmentCount++;
                continue;
            }
            if (!outcomesById.has(id)) outcomesById.set(id, []);
            outcomesById.get(id).push(outcome);
            const students = Array.isArray(outcome?.result?.students) ? outcome.result.students : [];
            for (const student of students) {
                const studentId = text(student?.studentId || student?.student_id);
                for (const attempt of Array.isArray(student?.attempts) ? student.attempts : []) {
                    const sessionId = text(attempt?.sessionId || attempt?.session_id);
                    if (!sessionId) continue;
                    if (!sessionOwners.has(sessionId)) sessionOwners.set(sessionId, []);
                    sessionOwners.get(sessionId).push(`${id}\u0000${studentId}`);
                }
            }
        }
        for (const rows of outcomesById.values()) {
            if (rows.length > 1) coverage.duplicateOutcomeCount += rows.length - 1;
        }
        const conflictedSessions = new Set([...sessionOwners]
            .filter(([, owners]) => owners.length !== 1).map(([sessionId]) => sessionId));
        coverage.identityConflictCount = conflictedSessions.size;

        for (const [assignmentId, assignmentRows] of assignmentsById) {
            const outcomesForAssignment = outcomesById.get(assignmentId) || [];
            if (assignmentRows.length !== 1 || outcomesForAssignment.length !== 1) {
                coverage.unavailableAssignmentCount++;
                continue;
            }
            const assignment = assignmentRows[0];
            const outcome = outcomesForAssignment[0];
            if (outcome?.error) {
                coverage.unavailableAssignmentCount++;
                coverage.incompleteQueryAssignmentCount++;
                const staleStudents = Array.isArray(outcome?.result?.students) ? outcome.result.students : [];
                for (const student of staleStudents) addUnavailable(student?.studentId || student?.student_id, 'unresolved');
                continue;
            }
            const result = plainObject(outcome?.result) ? outcome.result : null;
            if (!result) {
                coverage.unavailableAssignmentCount++;
                coverage.incompleteQueryAssignmentCount++;
                continue;
            }
            const resultAssignment = plainObject(result?.assignment) ? result.assignment : null;
            const expectedUids = Array.isArray(assignment.questionUids) ? assignment.questionUids.map(text) : [];
            const resultUids = Array.isArray(resultAssignment?.questionUids) ? resultAssignment.questionUids.map(text) : [];
            const assignmentCancelled = assignment.cancelled === true || Boolean(text(assignment.cancelledAt || assignment.cancelled_at));
            const resultCancelled = resultAssignment?.cancelled === true || Boolean(text(resultAssignment?.cancelledAt || resultAssignment?.cancelled_at));
            const expectedMode = text(assignment.recommendationMode);
            const queryComplete = Boolean(result && resultAssignment && result.coverage?.exactAssignment === true &&
                result.coverage?.status === 'complete' && result.coverage?.queryCoverage?.complete === true &&
                result.coverage?.frozenQuestionBridgeVerified === true);
            const assignmentIdentityValid = Boolean(classId && result && resultAssignment &&
                text(assignment.classId || assignment.class_id) === classId &&
                text(outcome.assignmentId || outcome.assignment_id) === assignmentId &&
                text(resultAssignment.assignmentId) === assignmentId && text(resultAssignment.classId) === classId &&
                (!expectedMode || text(resultAssignment.recommendationMode) === expectedMode) &&
                (!text(assignment.operationId) || text(resultAssignment.operationId) === text(assignment.operationId)) &&
                (!assignment.operationSignature || text(resultAssignment.operationSignature) === text(assignment.operationSignature)) &&
                Number.isInteger(Number(assignment.questionCount)) && Number(assignment.questionCount) === expectedUids.length &&
                Number(resultAssignment.questionCount) === expectedUids.length &&
                expectedUids.length > 0 && expectedUids.every(uid => QUESTION_UID.test(uid)) &&
                new Set(expectedUids).size === expectedUids.length && stableStringify(expectedUids) === stableStringify(resultUids) &&
                resultUids.length === expectedUids.length &&
                Array.isArray(result.students));
            if (!assignmentIdentityValid) {
                coverage.unavailableAssignmentCount++;
                coverage.malformedAssignmentCount++;
                for (const student of Array.isArray(result?.students) ? result.students : []) {
                    addUnavailable(student?.studentId || student?.student_id, 'malformed');
                }
                continue;
            }
            if (!queryComplete) {
                coverage.unavailableAssignmentCount++;
                coverage.incompleteQueryAssignmentCount++;
                for (const student of result.students) addUnavailable(student?.studentId || student?.student_id, 'unresolved');
                continue;
            }
            if (assignmentCancelled || resultCancelled) {
                coverage.unavailableAssignmentCount++;
                coverage.cancelledAssignmentCount++;
                for (const student of result.students) addUnavailable(student?.studentId || student?.student_id, 'cancelled');
                continue;
            }
            coverage.exactCompleteAssignmentCount++;
            const studentsById = new Map();
            let malformedStudents = false;
            for (const student of result.students) {
                const studentId = text(student?.studentId || student?.student_id);
                if (!studentId || !Array.isArray(student?.attempts)) {
                    malformedStudents = true;
                    continue;
                }
                if (!studentsById.has(studentId)) studentsById.set(studentId, []);
                studentsById.get(studentId).push(student);
            }
            if (malformedStudents || [...studentsById.values()].some(rows => rows.length !== 1)) {
                coverage.malformedAssignmentCount++;
                coverage.unavailableAssignmentCount++;
                for (const studentId of studentsById.keys()) addUnavailable(studentId, 'malformed');
                continue;
            }
            const mode = assignment.provenanceKind === 'legacy_transfer' ? 'legacy'
                : ['same_uid', 'similar_uid'].includes(expectedMode) ? expectedMode : '';
            if (!mode) {
                coverage.unavailableAssignmentCount++;
                coverage.malformedAssignmentCount++;
                for (const studentId of studentsById.keys()) addUnavailable(studentId, 'malformed');
                continue;
            }
            for (const [studentId, rows] of studentsById) {
                const student = rows[0];
                if (student.excluded === true || text(student.status).toLowerCase() === 'excluded') {
                    addUnavailable(studentId, 'excluded');
                    continue;
                }
                for (const attempt of student.attempts) {
                    const submissionStatus = text(attempt?.submissionStatus).toLowerCase();
                    if (submissionStatus !== 'submitted') {
                        addUnavailable(studentId, submissionStatus === 'unsubmitted' ? 'unsubmitted' : 'submissionNotReported');
                        continue;
                    }
                    const status = text(attempt?.status).toLowerCase();
                    if (!['result', 'partial'].includes(status)) {
                        const unavailableKey = {
                            partial: 'partial', unresolved: 'unresolved', pending: 'pending',
                            excluded: 'excluded', cancelled: 'cancelled', cancelled_pending: 'cancelled',
                        }[status];
                        if (unavailableKey) addUnavailable(studentId, unavailableKey);
                        else {
                            coverage.malformedAttemptCount++;
                            addUnavailable(studentId, 'malformed');
                        }
                        continue;
                    }
                    const sessionId = text(attempt?.sessionId || attempt?.session_id);
                    const questionResults = Array.isArray(attempt.questionResults) ? attempt.questionResults : [];
                    const scoreAvailable = attempt.scoreAvailable === true;
                    const score = Number(attempt.score);
                    const statuses = { correct: true, wrong: false, partial: null, unchecked: null };
                    const known = row => text(row?.status).toLowerCase();
                    const rowsValid = sessionId && !conflictedSessions.has(sessionId) && questionResults.length === expectedUids.length &&
                        questionResults.some(row => ['correct', 'wrong', 'partial'].includes(known(row))) &&
                        questionResults.every((row, index) => Number(row?.orderNo) === index + 1 &&
                            text(row?.questionUid) === expectedUids[index] && Object.hasOwn(statuses, known(row)) &&
                            row.isCorrect === statuses[known(row)]) &&
                        (status === 'result' ? !questionResults.some(row => known(row) === 'unchecked') : !scoreAvailable) &&
                        (!scoreAvailable || attempt.score !== null && attempt.score !== undefined && text(attempt.score) !== '' && Number.isFinite(score));
                    if (!rowsValid) {
                        if (status === 'partial') { addUnavailable(studentId, 'partial'); continue; }
                        coverage.malformedAttemptCount++;
                        addUnavailable(studentId, conflictedSessions.has(sessionId) ? 'unresolved' : 'malformed');
                        continue;
                    }
                    const candidate = {
                        classId, studentId, assignmentId, sessionId,
                        examDate: text(attempt.examDate), examTitle: text(assignment.examTitle || assignment.exam_title),
                        recommendationMode: mode,
                        scoreAvailable, score: scoreAvailable ? score : null,
                        questionUids: [...expectedUids],
                        questionResults: questionResults.map(row => ({
                            orderNo: Number(row.orderNo), questionUid: text(row.questionUid),
                            status: text(row.status).toLowerCase(), isCorrect: row.isCorrect,
                            ...(row.capX100 > 0 && { earnedX100: row.earnedX100, capX100: row.capX100 }),
                        })),
                    };
                    if (!candidatesByStudent[studentId]) candidatesByStudent[studentId] = [];
                    candidatesByStudent[studentId].push(candidate);
                }
                if (!student.attempts.length) addUnavailable(studentId, assignment.cancelled || resultAssignment.cancelled ? 'cancelled' : 'pending');
            }
        }
        for (const [outcomeId, rows] of outcomesById) {
            if (!assignmentIds.has(outcomeId)) coverage.malformedAssignmentCount += rows.length;
        }
        for (const list of Object.values(candidatesByStudent)) list.forEach(freezeDeep);
        Object.values(candidatesByStudent).forEach(Object.freeze);
        Object.values(unavailableByStudent).forEach(Object.freeze);
        return freezeDeep({ classId, candidatesByStudent, unavailableByStudent, coverage });
    }

    function compareAssessmentAttempts(input = {}) {
        const index = input.index;
        const classId = text(input.classId || input.class_id);
        const studentId = text(input.studentId || input.student_id);
        const baselineKey = text(input.baselineKey);
        const comparisonKey = text(input.comparisonKey);
        const blocked = reason => ({ status: 'unavailable', reason });
        if (!index || text(index.classId) !== classId || !classId || !studentId || !baselineKey || !comparisonKey || baselineKey === comparisonKey) {
            return blocked('선택한 응시의 반·학생 또는 응시 식별을 확인할 수 없습니다.');
        }
        const candidates = Array.isArray(index.candidatesByStudent?.[studentId]) ? index.candidatesByStudent[studentId] : [];
        const findCandidate = key => candidates.filter(candidate => JSON.stringify([candidate.assignmentId, candidate.sessionId]) === key);
        const baselineRows = findCandidate(baselineKey);
        const comparisonRows = findCandidate(comparisonKey);
        if (baselineRows.length !== 1 || comparisonRows.length !== 1) return blocked('현재 조회 범위에서 선택한 완결 응시를 하나로 확인할 수 없습니다.');
        const baseline = baselineRows[0];
        const comparison = comparisonRows[0];
        if (baseline === comparison || baseline.classId !== classId || comparison.classId !== classId ||
            baseline.studentId !== studentId || comparison.studentId !== studentId ||
            baseline.assignmentId === comparison.assignmentId && baseline.sessionId === comparison.sessionId) {
            return blocked('같은 반·학생의 서로 다른 응시 두 건을 확인할 수 없습니다.');
        }
        const baselineByUid = new Map(baseline.questionResults.map(row => [row.questionUid, row]));
        const comparisonByUid = new Map(comparison.questionResults.map(row => [row.questionUid, row]));
        const overlap = baseline.questionUids.filter(uid => comparisonByUid.has(uid));
        const baselineOnly = baseline.questionUids.filter(uid => !comparisonByUid.has(uid));
        const comparisonOnly = comparison.questionUids.filter(uid => !baselineByUid.has(uid));
        const sameAssignment = baseline.assignmentId === comparison.assignmentId;
        const transitions = sameAssignment ? overlap.filter(uid => baselineByUid.get(uid).status !== 'unchecked' &&
            comparisonByUid.get(uid).status !== 'unchecked').map(uid => ({
            questionUid: uid,
            baselineStatus: baselineByUid.get(uid).status,
            comparisonStatus: comparisonByUid.get(uid).status,
        })) : [];
        const observed = attempt => {
            const graded = attempt.questionResults.filter(row => row.status !== 'unchecked');
            const correctCount = graded.filter(row => row.status === 'correct').length;
            const points = graded.filter(row => Number.isInteger(row.earnedX100) && row.capX100 > 0);
            const cap = points.reduce((sum, row) => sum + row.capX100, 0);
            return {
                questionCount: attempt.questionResults.length,
                gradedCount: graded.length,
                correctCount,
                wrongCount: graded.length - correctCount,
                partialCount: graded.filter(row => row.status === 'partial').length,
                correctRate: graded.length ? Math.round(correctCount * 10000 / graded.length) / 100 : null,
                earnedRate: cap ? Math.round(points.reduce((sum, row) => sum + row.earnedX100, 0) * 10000 / cap) / 100 : null,
                scoreAvailable: attempt.scoreAvailable,
                score: attempt.score,
            };
        };
        return freezeDeep({
            status: 'ready', sameAssignment,
            baseline: { ...baseline, observed: observed(baseline) },
            comparison: { ...comparison, observed: observed(comparison) },
            overlappingUids: overlap,
            baselineOnlyUids: baselineOnly,
            comparisonOnlyUids: comparisonOnly,
            transitions,
        });
    }

    function sortByDateNewest(rows) {
        return [...(Array.isArray(rows) ? rows : [])].sort((a, b) =>
            text(b.updated_at || b.updatedAt || b.exam_date || b.examDate || b.created_at)
                .localeCompare(text(a.updated_at || a.updatedAt || a.exam_date || a.examDate || a.created_at)) ||
            text(b.id).localeCompare(text(a.id)));
    }

    function questionResultsForSession(session, expectedUids, resultRows, bridgeVerified) {
        if (!bridgeVerified) {
            return {
                questionResults: expectedUids.map((questionUid, index) => ({
                    orderNo: index + 1, questionUid, status: 'unresolved', isCorrect: null, reason: 'assignment_question_snapshot_unverified'
                })),
                status: 'unresolved'
            };
        }
        const sessionCount = Number(session?.question_count);
        const count = Math.max(Number.isInteger(sessionCount) && sessionCount > 0 ? sessionCount : 0, expectedUids.length);
        if (!Number.isInteger(sessionCount) || sessionCount <= 0 || sessionCount !== expectedUids.length) {
            return {
                questionResults: expectedUids.map((questionUid, index) => ({
                    orderNo: index + 1, questionUid, status: 'unresolved', isCorrect: null, reason: 'session_question_count_mismatch'
                })),
                status: 'unresolved'
            };
        }
        const byOrder = new Map();
        for (const row of Array.isArray(resultRows) ? resultRows : []) {
            if (text(row?.session_id || row?.sessionId) !== text(session?.id)) continue;
            const orderNo = Number(row?.order_no ?? row?.question_no);
            if (!Number.isInteger(orderNo) || orderNo < 1 || orderNo > count) continue;
            if (!byOrder.has(orderNo)) byOrder.set(orderNo, []);
            byOrder.get(orderNo).push(row);
        }
        const results = [];
        for (let orderNo = 1; orderNo <= count; orderNo++) {
            const rows = byOrder.get(orderNo) || [];
            const row = rows.length === 1 ? rows[0] : null;
            const expectedUid = text(expectedUids[orderNo - 1]) || null;
            const storedUid = text(row?.source_question_uid || row?.sourceQuestionUid) || null;
            if (rows.length > 1) {
                results.push({ orderNo, questionUid: expectedUid, status: 'unresolved', isCorrect: null, reason: 'duplicate_result_item' });
                continue;
            }
            if (!row) {
                results.push({ orderNo, questionUid: expectedUid, status: 'unresolved', isCorrect: null, reason: 'result_item_missing' });
                continue;
            }
            if (storedUid && expectedUid && storedUid !== expectedUid) {
                results.push({ orderNo, questionUid: expectedUid, status: 'unresolved', isCorrect: null, reason: 'result_uid_mismatch' });
                continue;
            }
            const outcome = canonicalResultStatus(row);
            results.push({ orderNo, questionUid: expectedUid, status: outcome.status, isCorrect: outcome.isCorrect, reason: outcome.reason,
                ...(row.cap_x100 > 0 && { earnedX100: row.earned_x100, capX100: row.cap_x100 }) });
        }
        const hasConflict = results.some(row => ['result_status_conflict', 'result_uid_mismatch', 'duplicate_result_item'].includes(row.reason));
        const graded = row => ['correct', 'wrong', 'partial'].includes(row.status);
        const allGraded = results.length > 0 && results.every(graded);
        return {
            questionResults: results,
            status: hasConflict ? 'unresolved' : allGraded ? 'result' : results.some(row => graded(row) || row.status === 'unchecked') ? 'partial' : 'unresolved'
        };
    }

    function classOf(selection) {
        return {
            classId: text(selection?.classId || selection?.class_id),
            className: text(selection?.className || selection?.class_name),
            grade: text(selection?.grade || selection?.classGrade || selection?.class_grade)
        };
    }

    function itemFacts(entry, archive2Core, targetGradeRank) {
        const candidate = plainObject(entry?.candidate) ? entry.candidate : {};
        const verifiedRecord = plainObject(entry?.record) ? entry.record :
            (plainObject(entry?.verification?.record) ? entry.verification.record : {});
        const question = plainObject(entry?.question) ? entry.question :
            (plainObject(entry?.verification?.question) ? entry.verification.question : {});
        const uid = text(candidate.sourceQuestionUid || candidate.questionUid);
        const questionUid = text(question.questionUid || question.sourceQuestionUid);
        const sourceFile = text(candidate.sourceArchiveFile || candidate.archiveFile || verifiedRecord.sourceFile || question.sourceArchiveFile || question.sourceFile);
        const questionFile = text(question.sourceArchiveFile || question.sourceFile || question._sourceFile || sourceFile);
        const sourceOrdinal = Number(candidate.sourceQuestionOrdinal || candidate.sourceOrdinal || verifiedRecord.sourceOrdinal || question.sourceOrdinal || question._sourceQuestionOrdinal);
        const questionOrdinal = Number(question.sourceOrdinal || question._sourceQuestionOrdinal || sourceOrdinal);
        const sourceFingerprint = text(candidate.sourceFingerprint || verifiedRecord.sourceFingerprint || question.sourceFingerprint);
        const questionFingerprint = text(question.sourceFingerprint || sourceFingerprint);
        const sourceStatus = text(candidate.sourceIdentityStatus || candidate.sourceVerification?.status || verifiedRecord.identityStatus).toUpperCase();
        const integrityStatus = text(candidate.sourceIntegrityStatus || verifiedRecord.sourceIntegrityStatus).toUpperCase();
        const catalogSourceStatus = text(candidate.sourceStatus || verifiedRecord.sourceStatus).toUpperCase();
        const contentStatus = text(candidate.sourceContentVerificationStatus).toUpperCase();
        if (!QUESTION_UID.test(uid) || questionUid !== uid || sourceStatus !== 'VERIFIED' ||
            integrityStatus !== 'VERIFIED' || catalogSourceStatus !== 'VERIFIED' || contentStatus !== 'VERIFIED' ||
            !sourceFile || sourceFile !== questionFile || !Number.isInteger(sourceOrdinal) || sourceOrdinal < 1 ||
            sourceOrdinal !== questionOrdinal || !sourceFingerprint || questionFingerprint !== sourceFingerprint) {
            throw error('UNVERIFIED_RECOMMENDATION_ITEM', '추천 문항의 UID·원본 위치·fingerprint를 확인할 수 없습니다. 후보를 다시 불러오세요.');
        }
        const sourceGrade = text(entry?.sourceGrade || verifiedRecord.sourceGrade || candidate.sourceGrade || question.sourceGrade);
        const sourceGradeRank = typeof archive2Core?.gradeRank === 'function' ? archive2Core.gradeRank(sourceGrade) : null;
        if (!sourceGrade || !Number.isFinite(sourceGradeRank) || sourceGradeRank <= 0) {
            throw error('SOURCE_GRADE_UNRESOLVED', '추천 문항의 canonical 학년을 확인할 수 없어 시험으로 배정할 수 없습니다.');
        }
        if (sourceGradeRank > targetGradeRank) {
            throw error('SOURCE_GRADE_EXCEEDS_TARGET', '받는 반보다 높은 학년의 문항은 유형 보충 시험에 넣을 수 없습니다.');
        }
        const meta = plainObject(candidate.canonicalMeta) ? candidate.canonicalMeta : candidate;
        const requiredPath = ['curriculumKey', 'courseKey', 'L1', 'L2'];
        if (requiredPath.some(field => !text(meta[field]))) {
            throw error('CANONICAL_PATH_UNRESOLVED', '추천 문항의 canonical 단원 경로를 확인할 수 없습니다.');
        }
        const pathKey = typeof archive2Core?.pathKey === 'function'
            ? archive2Core.pathKey(meta, 4)
            : JSON.stringify(requiredPath.map(field => text(meta[field])));
        if (!text(pathKey)) throw error('CANONICAL_PATH_UNRESOLVED', '추천 문항의 canonical 단원 경로를 확인할 수 없습니다.');
        const normalizedFile = typeof archive2Core?.normalizeFile === 'function'
            ? archive2Core.normalizeFile(sourceFile)
            : sourceFile.normalize('NFC').replace(/\\/g, '/').replace(/^archive\//, '').replace(/^\/+/, '');
        const questionCopy = clone(question);
        return {
            uid,
            sourceFile: normalizedFile,
            sourceOrdinal,
            sourceGrade,
            pathKey,
            candidate,
            question: questionCopy,
        };
    }

    function sourceRuns(items) {
        const runs = [];
        for (const item of items) {
            const previous = runs[runs.length - 1];
            if (!previous || previous.grade !== item.sourceGrade) {
                runs.push({ grade: item.sourceGrade, items: [item] });
            } else previous.items.push(item);
        }
        return runs;
    }

    function sameSorted(left, right) {
        return stableStringify(unique(left).sort()) === stableStringify(unique(right).sort());
    }

    function summaryState(plan, state) {
        const cohorts = plan.cohorts.map((cohort, cohortIndex) => {
            const cohortState = state.cohorts[cohortIndex];
            return {
                cohortIndex,
                classId: cohort.classId,
                className: cohort.className,
                grade: cohort.grade,
                studentIds: [...cohort.studentIds],
                questionUids: [...cohort.questionUids],
                requestedCount: plan.recommendationOptions.countPerStudent,
                returnedCount: cohort.questionUids.length,
                saveBatches: cohort.contentBatches.map((batch, batchIndex) => ({
                    batchIndex,
                    contentGrade: batch.contentGrade,
                    saveBatchId: batch.saveBatchId,
                    status: cohortState.saveBatches[batchIndex].status,
                    error: cohortState.saveBatches[batchIndex].error || '',
                    papers: batch.papers.map((paper, paperIndex) => ({
                        paperIndex: paper.paperIndex,
                        paperCount: paper.paperCount,
                        sequenceStart: paper.sequenceStart,
                        sequenceEnd: paper.sequenceEnd,
                        questionUids: [...paper.questionUids],
                        savedPaperId: cohortState.saveBatches[batchIndex].paperIds[paperIndex] || null,
                        assignmentBatchId: paper.assignmentBatchId,
                        assignmentId: cohortState.saveBatches[batchIndex].assignments[paperIndex].assignmentId,
                        status: cohortState.saveBatches[batchIndex].assignments[paperIndex].status,
                        pdfFailure: cohortState.saveBatches[batchIndex].assignments[paperIndex].pdfFailure || '',
                        error: cohortState.saveBatches[batchIndex].assignments[paperIndex].error || '',
                    }))
                }))
            };
        });
        const allAssignments = cohorts.flatMap(cohort => cohort.saveBatches.flatMap(batch => batch.papers));
        const statuses = allAssignments.map(row => row.status);
        const batchStatuses = cohorts.flatMap(cohort => cohort.saveBatches.map(batch => batch.status));
        const status = statuses.length && statuses.every(value => value === 'ASSIGNED') ? 'ASSIGNED'
            : statuses.some(value => value === 'ASSIGNMENT_OUTCOME_UNKNOWN' || value === 'SAVE_OUTCOME_UNKNOWN') ||
                batchStatuses.includes('SAVE_OUTCOME_UNKNOWN') ? 'OUTCOME_UNKNOWN'
            : statuses.some(value => value === 'FAILED') || batchStatuses.includes('FAILED') ? 'FAILED'
            : 'IN_PROGRESS';
        return {
            contractVersion: CONTRACT_VERSION,
            operationId: plan.operationId,
            signature: plan.signature,
            ...(plan.recommendationMode ? { recommendationMode: plan.recommendationMode } : {}),
            status,
            cohorts,
        };
    }

    function create(options = {}) {
        if (typeof options.request !== 'function') throw new TypeError('request transport is required');
        const requestTransport = options.request;
        const archive2Core = options.archive2Core || null;
        const clinicRecommendations = options.clinicRecommendations || root?.ClinicRecommendations || null;
        const isOnline = typeof options.isOnline === 'function' ? options.isOnline : () => true;
        const createId = options.createId;
        const states = new WeakMap();

        function recoveryStorage() {
            if (Object.prototype.hasOwnProperty.call(options, 'storage')) return options.storage;
            try { return globalThis.localStorage || null; }
            catch { return null; }
        }

        function readRecoveryOperations() {
            const storage = recoveryStorage();
            if (!storage || typeof storage.getItem !== 'function' || typeof storage.setItem !== 'function') {
                throw error('RECOVERY_STORAGE_UNAVAILABLE', '미확정 배정 확인 정보를 안전하게 저장할 수 없습니다. 브라우저 저장소를 확인하세요.');
            }
            let raw;
            try { raw = storage.getItem(RECOVERY_STORAGE_KEY); }
            catch (cause) { throw error('RECOVERY_STORAGE_UNAVAILABLE', '미확정 배정 확인 정보를 읽을 수 없습니다.', { cause }); }
            if (!raw) return [];
            try {
                const parsed = JSON.parse(raw);
                if (parsed?.schemaVersion !== RECOVERY_SCHEMA || !Array.isArray(parsed.operations) ||
                    parsed.operations.some(operation => !validRecoveryOperation(operation))) throw new Error('invalid receipt schema or operation identity');
                return parsed.operations;
            } catch (cause) {
                throw error('RECOVERY_RECEIPT_INVALID', '미확정 배정 확인 정보가 손상되어 새 시험을 안전하게 시작할 수 없습니다.', { cause });
            }
        }

        function writeRecoveryOperations(operations) {
            const storage = recoveryStorage();
            if (!storage || typeof storage.setItem !== 'function') {
                throw error('RECOVERY_STORAGE_UNAVAILABLE', '미확정 배정 확인 정보를 안전하게 저장할 수 없습니다.');
            }
            try {
                if (!operations.length && typeof storage.removeItem === 'function') {
                    storage.removeItem(RECOVERY_STORAGE_KEY);
                    return;
                }
                const value = JSON.stringify({ schemaVersion: RECOVERY_SCHEMA, operations });
                if (byteLength(value) > MAX_RECOVERY_RECEIPT_BYTES) {
                    throw error('RECOVERY_RECEIPT_TOO_LARGE', '미확정 배정 확인 정보가 너무 커 새 시험을 안전하게 시작할 수 없습니다.');
                }
                storage.setItem(RECOVERY_STORAGE_KEY, value);
            } catch (cause) {
                if (cause?.code) throw cause;
                throw error('RECOVERY_STORAGE_UNAVAILABLE', '미확정 배정 확인 정보를 저장하지 못해 시험을 배정하지 않았습니다.', { cause });
            }
        }

        function recoveryReceiptFor(plan) {
            return {
                schemaVersion: RECOVERY_SCHEMA,
                operationId: plan.operationId,
                signature: plan.signature,
                ...(plan.recommendationMode ? { recommendationMode: plan.recommendationMode } : {}),
                title: plan.title,
                examDate: plan.examDate,
                indexVersion: plan.indexVersion,
                createdAt: plan.createdAt,
                cohorts: plan.cohorts.map(cohort => ({
                    cohortIndex: cohort.cohortIndex,
                    classId: cohort.classId,
                    grade: cohort.grade,
                    recipientSignature: cohort.recipientSignature,
                    uidCount: cohort.questionUids.length,
                    uidOrderPacked: packUidOrder(cohort.questionUids),
                    contentBatches: cohort.contentBatches.map(batch => ({
                        contentGrade: batch.contentGrade,
                        saveBatchId: batch.saveBatchId,
                        papers: batch.papers.map((paper, partIndex) => ({
                            partIndex,
                            paperIndex: paper.paperIndex,
                            paperCount: paper.paperCount,
                            sequenceStart: paper.sequenceStart,
                            sequenceEnd: paper.sequenceEnd,
                            assignmentBatchId: paper.assignmentBatchId,
                            title: paper.title,
                            examDate: paper.examDate,
                            questionCount: paper.questionUids.length,
                        })),
                    })),
                })),
            };
        }

        function saveOperationReceipt(plan) {
            const operations = readRecoveryOperations();
            const classIds = new Set(plan.cohorts.map(cohort => cohort.classId));
            const conflict = operations.find(operation => operation.operationId !== plan.operationId &&
                (operation.cohorts || []).some(cohort => classIds.has(text(cohort.classId))));
            if (conflict) {
                throw error('RECOVERY_REQUIRED', '이 반에 미확정 배정이 있습니다. 먼저 미확정 배정을 확인하세요.', {
                    operationId: conflict.operationId,
                    classIds: [...new Set((conflict.cohorts || []).map(cohort => text(cohort.classId)).filter(Boolean))],
                });
            }
            const receipt = recoveryReceiptFor(plan);
            const next = operations.filter(operation => operation.operationId !== plan.operationId);
            next.push(receipt);
            writeRecoveryOperations(next);
        }

        function clearOperationReceipts(operationIds) {
            const clear = new Set(operationIds);
            const operations = readRecoveryOperations().filter(operation => !clear.has(operation.operationId));
            writeRecoveryOperations(operations);
        }

        async function requestJson({ method, path, body, headers }) {
            if (!isOnline()) throw error('OFFLINE', '인터넷 연결을 확인한 뒤 같은 작업에서 다시 시도하세요.', { status: 0, offline: true });
            let response;
            try {
                response = await requestTransport({ method, path, body, headers: headers || {} });
            } catch (cause) {
                if (cause?.code || cause?.status) throw cause;
                throw error('TRANSPORT_ERROR', cause?.message || '서버 요청 결과를 확인할 수 없습니다.', { cause });
            }
            if (response && typeof response.json === 'function') {
                const status = Number(response.status || 0);
                const payload = await response.json().catch(() => ({}));
                if (!response.ok) throw error(payload?.error ? 'HTTP_ERROR' : 'HTTP_ERROR', payload?.error || `HTTP ${status}`, { status, data: payload });
                return payload;
            }
            if (plainObject(response) && Number.isInteger(Number(response.status)) && plainObject(response.data)) {
                const status = Number(response.status);
                if (status < 200 || status >= 300) throw error('HTTP_ERROR', response.data.error || `HTTP ${status}`, { status, data: response.data });
                return response.data;
            }
            if (plainObject(response) && response.success === false && response.saved !== true) {
                throw error('REQUEST_REJECTED', response.error || response.message || '서버 요청에 실패했습니다.', { status: Number(response.status || 400), data: response });
            }
            return response || {};
        }

        function operationState(plan) {
            if (!plainObject(plan) || plan.contractVersion !== CONTRACT_VERSION || !UUID_V4.test(text(plan.operationId))) {
                throw error('INVALID_PLAN', '클리닉 시험 배정 계획을 확인할 수 없습니다.');
            }
            let state = states.get(plan);
            if (state) return state;
            state = {
                cohorts: plan.cohorts.map(cohort => ({
                    saveBatches: cohort.contentBatches.map(batch => ({
                        status: 'PLANNED', paperIds: [],
                        assignments: batch.papers.map(() => ({ status: 'PLANNED', assignmentId: null, pdfFailure: '' }))
                    }))
                }))
            };
            states.set(plan, state);
            return state;
        }

        function planSelections(input, sourceProvenance = null) {
            const title = text(input.title);
            const examDate = dateString(input.examDate);
            const indexVersion = text(input.indexVersion);
            if (!title || title.length > 150) throw error('INVALID_TITLE', '시험 제목은 1~150자로 입력하세요.');
            if (!examDate) throw error('INVALID_EXAM_DATE', '시험 날짜를 확인해 주세요.');
            if (!indexVersion || indexVersion.length > 2000) throw error('INVALID_INDEX_VERSION', '현재 Archive 2.0 문항 목록 버전을 확인할 수 없습니다.');
            if (typeof archive2Core?.gradeRank !== 'function' || typeof archive2Core?.pathKey !== 'function') {
                throw error('ARCHIVE2_CORE_UNAVAILABLE', 'Archive 2.0 canonical helper를 불러오지 못했습니다.');
            }
            const recommendationMode = text(input.recommendationMode).toLowerCase();
            if (recommendationMode && !['same_uid', 'similar_uid'].includes(recommendationMode)) {
                throw error('INVALID_RECOMMENDATION_MODE', '후속 추천 방식이 올바르지 않습니다.');
            }
            const recommendationOptions = normalizedRecommendationOptions(input.recommendationOptions);
            const rawSelections = Array.isArray(input.selections) ? input.selections : [];
            const grouped = new Map();
            const studentSequenceByClass = new Map();
            const studentsSeen = new Set();
            for (const selection of rawSelections) {
                const cls = classOf(selection);
                const studentId = text(selection?.studentId || selection?.student_id);
                if (!cls.classId || !studentId) throw error('INVALID_RECIPIENT', '반과 수신 학생을 모두 확인해 주세요.');
                const targetGradeRank = archive2Core.gradeRank(cls.grade);
                if (!Number.isFinite(targetGradeRank) || targetGradeRank <= 0) {
                    throw error('TARGET_GRADE_UNRESOLVED', '받는 반의 학년을 확인할 수 없어 시험으로 배정할 수 없습니다.');
                }
                const rawItems = Array.isArray(selection.items) ? selection.items : [];
                const itemModes = rawItems.map(entry => text(entry?.candidate?.followUpMode || entry?.followUpMode).toLowerCase());
                if (recommendationMode
                    ? itemModes.length !== rawItems.length || itemModes.some(itemMode => itemMode !== recommendationMode)
                    : itemModes.some(Boolean)) {
                    throw error('FOLLOW_UP_MODE_MISMATCH', '선택한 후속 추천 방식과 문항 정보가 일치하지 않습니다.');
                }
                const items = rawItems.map(entry => itemFacts(entry, archive2Core, targetGradeRank));
                if (!items.length) continue;
                const studentKey = `${cls.classId}|${studentId}`;
                if (studentsSeen.has(studentKey)) throw error('DUPLICATE_RECIPIENT', '한 학생이 같은 배정에 두 번 포함되어 있습니다.');
                studentsSeen.add(studentKey);
                const uids = items.map(item => item.uid);
                if (new Set(uids).size !== uids.length) throw error('DUPLICATE_QUESTION_UID', '선택 문항에 같은 UID가 두 번 들어 있습니다.');
                const key = `${cls.classId}|${stableStringify(uids)}`;
                const previousSequence = studentSequenceByClass.get(studentKey);
                if (previousSequence && previousSequence !== key) {
                    throw error('RECIPIENT_SEQUENCE_CONFLICT', '같은 학생에게 서로 다른 추천 문항 순서가 들어왔습니다. 선택을 다시 확인하세요.');
                }
                studentSequenceByClass.set(studentKey, key);
                if (!grouped.has(key)) grouped.set(key, {
                    classId: cls.classId, className: cls.className, grade: cls.grade,
                    questionUids: uids, items, studentIds: new Set()
                });
                const cohort = grouped.get(key);
                if (cohort.grade !== cls.grade) throw error('RECIPIENT_GRADE_CONFLICT', '같은 반의 학년 정보가 일치하지 않습니다.');
                cohort.studentIds.add(studentId);
            }
            if (!grouped.size) throw error('NO_SELECTED_RECOMMENDATIONS', '시험으로 배정할 추천 문항을 선택하세요.');

            // A teacher-confirmed repeat round already owns an operation id; the
            // existing confirmed recommendation flow must freeze that exact id in
            // every saved paper marker so the Worker can reconcile the round.
            // Without a repeat context the id is generated exactly as before.
            const requestedOperationId = text(input.operationId);
            if (requestedOperationId && !UUID_V4.test(requestedOperationId)) {
                throw error('INVALID_OPERATION_ID', '반복 회차 작업 번호를 확인할 수 없습니다.');
            }
            const operationId = requestedOperationId || makeUuid(createId);
            const coverage = safeCoverage(input.coverage);
            const cohorts = [];
            let cohortIndex = 0;
            for (const group of grouped.values()) {
                const studentIds = [...group.studentIds].sort();
                if (group.items.length > MAX_QUESTIONS_PER_STUDENT) {
                    throw error('PAPER_LIMIT_EXCEEDED', '학생별 유형 보충 시험은 최대 400문항까지 준비할 수 있습니다.');
                }
                const gradeRuns = sourceRuns(group.items);
                const contentBatches = [];
                let globalPaperIndex = 0;
                const allPaperSpecs = [];
                let sequenceStart = 1;
                for (const run of gradeRuns) {
                    const papers = [];
                    for (let offset = 0; offset < run.items.length; offset += MAX_PAPER_QUESTIONS) {
                        const part = run.items.slice(offset, offset + MAX_PAPER_QUESTIONS);
                        papers.push({
                            items: part,
                            sequenceStart: sequenceStart + offset,
                            sequenceEnd: sequenceStart + offset + part.length - 1,
                        });
                    }
                    if (!papers.length || papers.length > MAX_PAPERS_PER_BATCH) {
                        throw error('PAPER_LIMIT_EXCEEDED', '한 학년 범위의 보충 시험은 최대 400문항까지 저장할 수 있습니다.');
                    }
                    const filters = {
                        grade: run.grade,
                        primaryPaths: unique(run.items.map(item => item.pathKey)),
                        sourceFiles: unique(run.items.map(item => item.sourceFile)),
                        scopeQuestionUids: run.items.map(item => item.uid),
                    };
                    const saveBatchId = makeUuid(createId);
                    const batchPaperSpecs = papers.map(part => {
                        globalPaperIndex++;
                        const paper = {
                            paperIndex: globalPaperIndex,
                            items: part.items,
                            questionUids: part.items.map(item => item.uid),
                            recommendationMode: recommendationMode || 'similar_uid',
                            sequenceStart: part.sequenceStart,
                            sequenceEnd: part.sequenceEnd,
                            contentGrade: run.grade,
                            filters: clone(filters),
                            assignmentBatchId: makeUuid(createId),
                        };
                        allPaperSpecs.push(paper);
                        return paper;
                    });
                    contentBatches.push({ contentGrade: run.grade, saveBatchId, papers: batchPaperSpecs });
                    sequenceStart += run.items.length;
                }
                const paperCount = allPaperSpecs.length;
                for (const batch of contentBatches) {
                    for (const paper of batch.papers) {
                        const suffix = paperCount > 1 ? ` · ${paper.paperIndex}/${paperCount}` : '';
                        paper.title = `${title.slice(0, Math.max(1, 150 - suffix.length))}${suffix}`;
                        paper.examDate = examDate;
                        paper.operationId = operationId;
                        paper.cohortIndex = cohortIndex;
                        paper.paperCount = paperCount;
                    }
                }
                const summary = {
                    schemaVersion: CONTRACT_VERSION,
                    kind: recommendationMode ? 'FOLLOW_UP' : 'TRANSFER',
                    ...(recommendationMode ? { recommendationMode } : {}),
                    operationId,
                    cohortIndex,
                    paperCount,
                    requestedCount: recommendationOptions.countPerStudent,
                    returnedCount: group.items.length,
                    recommendationOptions: clone(recommendationOptions),
                    candidateCatalogVersion: indexVersion,
                    coverage: clone(coverage),
                    questionUids: [],
                };
                const cohortProvenance = cohortSourceProvenance(sourceProvenance, group.classId, studentIds);
                if (cohortProvenance) summary.sourceProvenance = clone(cohortProvenance);
                for (const batch of contentBatches) {
                    const saveBody = {
                        schema_version: SAVED_PAPER_SCHEMA,
                        save_batch_id: batch.saveBatchId,
                        index_version: indexVersion,
                        selection_filters: batch.papers[0].filters,
                        include_extended: true,
                        papers: batch.papers.map(paper => {
                            const questionUids = paper.items.map(item => item.uid);
                            const marker = {
                                ...summary,
                                paperIndex: paper.paperIndex,
                                sequenceStart: paper.sequenceStart,
                                sequenceEnd: paper.sequenceEnd,
                                contentGrade: paper.contentGrade,
                                returnedCount: group.items.length,
                                questionUids,
                            };
                            const paperTitle = paper.title;
                            const filters = paper.filters;
                            const subject = typeof archive2Core.subjectProjectionLabel === 'function'
                                ? archive2Core.subjectProjectionLabel(filters)
                                : text(filters.courseKey || paper.items[0]?.candidate?.courseKey || '수학');
                            const meta = {
                                title: paperTitle,
                                customTitle: title,
                                identityTitle: paperTitle,
                                count: paper.items.length,
                                grade: paper.contentGrade,
                                subject,
                                questionUids,
                                printHeaderOptions: {
                                    title: paperTitle,
                                    subtitle: recommendationMode === 'same_uid' ? '같은 문항 다시 연습'
                                        : recommendationMode === 'similar_uid' ? '다른 유사 문항 보충' : '유형 보충 시험',
                                },
                                includeQr: true,
                                qpp: 4,
                                sourceType: 'mixed',
                                indexVersion,
                                clinicRecommendationAssessment: marker,
                            };
                            return {
                                part_index: paper.paperIndex - (batch.papers[0].paperIndex),
                                questions: paper.items.map(item => clone(item.question)),
                                meta,
                            };
                        }),
                    };
                    batch.saveBody = saveBody;
                }
                cohorts.push({
                    cohortIndex,
                    classId: group.classId,
                    className: group.className,
                    grade: group.grade,
                    studentIds,
                    questionUids: [...group.questionUids],
                    contentBatches,
                    ...(cohortProvenance ? { sourceProvenance: clone(cohortProvenance) } : {}),
                });
                cohortIndex++;
            }
            const plan = {
                contractVersion: CONTRACT_VERSION,
                operationId,
                title,
                examDate,
                indexVersion,
                recommendationOptions,
                ...(recommendationMode ? { recommendationMode } : {}),
                coverage,
                cohorts,
                createdAt: new Date().toISOString(),
            };
            return plan;
        }

        function verifySavedBatch(data, batch) {
            if (data?.saved !== true || !Array.isArray(data.papers) || data.papers.length !== batch.papers.length) {
                throw error('SAVED_PAPER_RECEIPT_MISMATCH', '저장된 시험지 묶음의 문항 수를 확인할 수 없습니다.');
            }
            const rows = [...data.papers].sort((a, b) => Number(a.part_index) - Number(b.part_index));
            for (let index = 0; index < rows.length; index++) {
                if (Number(rows[index].part_index) !== index || Number(rows[index].part_count) !== rows.length ||
                    Number(rows[index].question_count) !== batch.papers[index].items.length || !text(rows[index].id)) {
                    throw error('SAVED_PAPER_RECEIPT_MISMATCH', '저장된 시험지와 현재 선택 문항 순서가 일치하지 않습니다.');
                }
            }
            return rows.map(row => text(row.id));
        }

        async function readSaveBatch(batch) {
            const path = `archive-saved-papers/save-batches/${encodeURIComponent(batch.saveBatchId)}`;
            return requestJson({ method: 'GET', path });
        }

        async function resolveSavedBatch(batch, state) {
            try {
                const data = await readSaveBatch(batch);
                if (data?.saved === true) {
                    state.paperIds = verifySavedBatch(data, batch);
                    state.status = 'SAVED';
                    return 'saved';
                }
                if (data?.found === false && data?.saved !== true) return 'absent';
                return 'unknown';
            } catch {
                return 'unknown';
            }
        }

        async function saveBatch(batch, state, onProgress) {
            if (state.status === 'SAVED') return true;
            const hadUncertainOutcome = state.status === 'SAVE_OUTCOME_UNKNOWN';
            if (state.status === 'SAVE_OUTCOME_UNKNOWN') {
                const recovery = await resolveSavedBatch(batch, state);
                if (recovery === 'saved') { onProgress?.(); return true; }
                if (recovery === 'unknown') return false;
            }
            state.status = 'SAVING';
            onProgress?.();
            try {
                const data = await requestJson({ method: 'POST', path: 'archive-saved-papers', body: batch.saveBody });
                state.paperIds = verifySavedBatch(data, batch);
                state.status = 'SAVED';
                onProgress?.();
                return true;
            } catch (firstError) {
                if (firstError?.code === 'OFFLINE') {
                    state.status = hadUncertainOutcome ? 'SAVE_OUTCOME_UNKNOWN' : 'FAILED';
                    state.error = firstError.message;
                    onProgress?.();
                    return false;
                }
                if (Number(firstError?.status) >= 400 && Number(firstError?.status) < 500) {
                    state.status = 'FAILED';
                    state.error = firstError.message;
                    onProgress?.();
                    return false;
                }
                state.status = 'SAVE_OUTCOME_UNKNOWN';
                onProgress?.();
                const recovery = await resolveSavedBatch(batch, state);
                if (recovery === 'saved') { onProgress?.(); return true; }
                if (recovery === 'unknown') return false;
                // The exact same body and save_batch_id make this retry idempotent.
                try {
                    const data = await requestJson({ method: 'POST', path: 'archive-saved-papers', body: batch.saveBody });
                    state.paperIds = verifySavedBatch(data, batch);
                    state.status = 'SAVED';
                    onProgress?.();
                    return true;
                } catch (retryError) {
                    if (retryError?.code === 'OFFLINE') {
                        state.status = 'SAVE_OUTCOME_UNKNOWN';
                        state.error = retryError.message;
                        onProgress?.();
                        return false;
                    }
                    if (Number(retryError?.status) >= 400 && Number(retryError?.status) < 500) {
                        state.status = 'FAILED';
                        state.error = retryError.message;
                        onProgress?.();
                        return false;
                    }
                    state.status = 'SAVE_OUTCOME_UNKNOWN';
                    onProgress?.();
                    const finalRecovery = await resolveSavedBatch(batch, state);
                    return finalRecovery === 'saved';
                }
            }
        }

        function assignmentFile(paperId, assignmentBatchId) {
            return `MIXED:archive2-saved-${paperId}-${assignmentBatchId}`;
        }

        function assignmentPayload(assignment) {
            const parsed = parseAssignmentPayload(assignment);
            return parsed;
        }

        async function resolveAssignment(cohort, paper, paperId, state) {
            const query = new URLSearchParams({ class: cohort.classId, exam_title: paper.title });
            // The existing by-class route accepts `exam`, and leaves assignments complete.
            query.delete('exam_title');
            query.set('exam', paper.title);
            const data = await requestJson({ method: 'GET', path: `exam-sessions/by-class?${query.toString()}` });
            if (data?.success !== true || !Array.isArray(data.assignments)) return { status: 'unknown' };
            const file = assignmentFile(paperId, paper.assignmentBatchId);
            const matches = data.assignments.filter(row =>
                text(row.id) && text(row.class_id) === cohort.classId &&
                text(row.exam_date) === paper.examDate && text(row.exam_title) === paper.title &&
                text(row.archive_file) === file && text(row.saved_paper_id) === paperId &&
                Number(row.question_count) === paper.questionUids.length);
            if (matches.length > 1) return { status: 'conflict' };
            if (!matches.length) return { status: 'absent' };
            const assignment = matches[0];
            const parsed = assignmentMarker(assignment);
            if (!parsed || stableStringify(parsed.questionUids) !== stableStringify(paper.questionUids) ||
                parsed.recommendationMode !== (paper.recommendationMode || 'similar_uid') ||
                text(parsed.marker.operationId) !== paper.operationId ||
                Number(parsed.marker.cohortIndex) !== paper.cohortIndex ||
                Number(parsed.marker.paperIndex) !== paper.paperIndex ||
                Number(parsed.marker.paperCount) !== paper.paperCount ||
                text(parsed.marker.signature) !== paper.operationSignature) return { status: 'conflict' };
            const status = await requestJson({ method: 'GET', path: `class-exam-assignments/${encodeURIComponent(assignment.id)}/status` });
            if (status?.success !== true || !Array.isArray(status.students) ||
                !text(status.assignment?.id) || text(status.assignment.id) !== text(assignment.id)) return { status: 'unknown' };
            const activeIds = status.students.filter(row => Number(row.excluded || 0) === 0).map(row => text(row.student_id)).filter(Boolean);
            if (!sameSorted(activeIds, cohort.studentIds)) return { status: 'conflict' };
            state.assignmentId = text(assignment.id);
            state.pdfFailure = text(assignment.pdf_error || '');
            return { status: 'assigned', assignment, recovered: true };
        }

        function assignmentBody(cohort, paper, paperId, examDate) {
            return {
                contract_version: ARCHIVE2_CONTRACT,
                saved_paper_id: paperId,
                assignment_batch_id: paper.assignmentBatchId,
                class_id: cohort.classId,
                student_ids: [...cohort.studentIds],
                exam_date: examDate,
            };
        }

        function assignmentCommitted(data, cohort, paper, paperId, state) {
            const assignment = data?.assignment;
            const id = text(assignment?.id);
            const questionUids = Array.isArray(data?.question_uids) ? data.question_uids.map(text) : [];
            const parsed = assignmentMarker(assignment);
            if (data?.saved !== true || !id || text(assignment.class_id) !== cohort.classId ||
                text(assignment.exam_title) !== paper.title || text(assignment.exam_date) !== paper.examDate ||
                text(assignment.saved_paper_id) !== paperId ||
                text(assignment.archive_file) !== assignmentFile(paperId, paper.assignmentBatchId) ||
                Number(assignment.question_count) !== paper.questionUids.length ||
                questionUids.length !== paper.questionUids.length ||
                stableStringify(questionUids) !== stableStringify(paper.questionUids) ||
                !parsed || parsed.recommendationMode !== (paper.recommendationMode || 'similar_uid') ||
                stableStringify(parsed.questionUids) !== stableStringify(paper.questionUids) ||
                text(parsed.marker.operationId) !== paper.operationId ||
                Number(parsed.marker.cohortIndex) !== paper.cohortIndex ||
                Number(parsed.marker.paperIndex) !== paper.paperIndex ||
                Number(parsed.marker.paperCount) !== paper.paperCount ||
                text(parsed.marker.signature) !== paper.operationSignature) return false;
            state.assignmentId = id;
            state.pdfFailure = text(data.pdfFailure || assignment.pdf_error || data.error || '');
            state.status = 'ASSIGNED';
            return true;
        }

        async function postAssignment(cohort, paper, paperId, plan, state, onProgress) {
            if (state.status === 'ASSIGNED') return true;
            const hadUncertainOutcome = state.status === 'ASSIGNMENT_OUTCOME_UNKNOWN';
            if (state.status === 'ASSIGNMENT_OUTCOME_UNKNOWN') {
                let recovery;
                try { recovery = await resolveAssignment(cohort, paper, paperId, state); }
                catch { return false; }
                if (recovery.status === 'assigned') { state.status = 'ASSIGNED'; onProgress?.(); return true; }
                if (recovery.status !== 'absent') return false;
            }
            const body = assignmentBody(cohort, paper, paperId, plan.examDate);
            const send = async () => requestJson({
                method: 'POST',
                path: 'class-exam-assignments',
                headers: { 'X-Archive2-Contract': ARCHIVE2_CONTRACT },
                body,
            });
            state.status = 'ASSIGNING';
            onProgress?.();
            try {
                const data = await send();
                if (assignmentCommitted(data, cohort, paper, paperId, state)) {
                    onProgress?.();
                    return true;
                }
                throw error('ASSIGNMENT_RECEIPT_MISMATCH', data?.error || '시험 배정 결과를 확인할 수 없습니다.', { data });
            } catch (firstError) {
                const firstData = firstError?.data;
                if (firstData?.saved === true && assignmentCommitted(firstData, cohort, paper, paperId, state)) {
                    onProgress?.();
                    return true;
                }
                if (firstError?.code === 'OFFLINE') {
                    state.status = hadUncertainOutcome ? 'ASSIGNMENT_OUTCOME_UNKNOWN' : 'FAILED';
                    state.error = firstError.message;
                    onProgress?.();
                    return false;
                }
                if (Number(firstError?.status) >= 400 && Number(firstError?.status) < 500) {
                    state.status = 'FAILED';
                    state.error = firstError.message;
                    onProgress?.();
                    return false;
                }
                state.status = 'ASSIGNMENT_OUTCOME_UNKNOWN';
                onProgress?.();
                let recovery;
                try { recovery = await resolveAssignment(cohort, paper, paperId, state); }
                catch { return false; }
                if (recovery.status === 'assigned') {
                    state.status = 'ASSIGNED';
                    onProgress?.();
                    return true;
                }
                if (recovery.status !== 'absent') return false;
                try {
                    const data = await send();
                    if (assignmentCommitted(data, cohort, paper, paperId, state)) { onProgress?.(); return true; }
                    throw error('ASSIGNMENT_RECEIPT_MISMATCH', data?.error || '시험 배정 결과를 확인할 수 없습니다.', { data });
                } catch (retryError) {
                    if (retryError?.data?.saved === true && assignmentCommitted(retryError.data, cohort, paper, paperId, state)) {
                        onProgress?.();
                        return true;
                    }
                    if (retryError?.code === 'OFFLINE') {
                        state.status = 'ASSIGNMENT_OUTCOME_UNKNOWN';
                        state.error = retryError.message;
                        onProgress?.();
                        return false;
                    }
                    if (Number(retryError?.status) >= 400 && Number(retryError?.status) < 500) {
                        state.status = 'FAILED';
                        state.error = retryError.message;
                        onProgress?.();
                        return false;
                    }
                    state.status = 'ASSIGNMENT_OUTCOME_UNKNOWN';
                    onProgress?.();
                    try {
                        const finalRecovery = await resolveAssignment(cohort, paper, paperId, state);
                        if (finalRecovery.status === 'assigned') {
                            state.status = 'ASSIGNED';
                            onProgress?.();
                            return true;
                        }
                    } catch { /* preserve outcome unknown */ }
                    return false;
                }
            }
        }

        async function createPlan(input = {}) {
            const requestedClassIds = unique((Array.isArray(input.selections) ? input.selections : [])
                .map(selection => classOf(selection).classId));
            const existingReceipts = readRecoveryOperations();
            const blocked = existingReceipts.find(operation =>
                (operation.cohorts || []).some(cohort => requestedClassIds.includes(text(cohort.classId))));
            if (blocked) {
                throw error('RECOVERY_REQUIRED', '이 반에 미확정 배정이 있습니다. 먼저 미확정 배정을 확인하세요.', {
                    operationId: blocked.operationId,
                    classIds: [...new Set((blocked.cohorts || []).map(cohort => text(cohort.classId)).filter(Boolean))],
                });
            }
            const recommendationMode = text(input.recommendationMode).toLowerCase();
            const sourceProvenance = await prepareSourceProvenance(
                input.sourceProvenance,
                input.selections,
                recommendationMode,
                options.crypto || globalThis.crypto,
            );
            const rawPlan = planSelections(input, sourceProvenance);
            for (const cohort of rawPlan.cohorts) {
                cohort.recipientSignature = await sha256Hex(stableStringify([...cohort.studentIds].sort()), options.crypto || globalThis.crypto);
            }
            const signatureInput = {
                contractVersion: rawPlan.contractVersion,
                operationId: rawPlan.operationId,
                title: rawPlan.title,
                examDate: rawPlan.examDate,
                indexVersion: rawPlan.indexVersion,
                recommendationOptions: rawPlan.recommendationOptions,
                coverage: rawPlan.coverage,
                cohorts: rawPlan.cohorts.map(cohort => ({
                    cohortIndex: cohort.cohortIndex,
                    classId: cohort.classId,
                    grade: cohort.grade,
                    recipientSignature: cohort.recipientSignature,
                    questionUids: cohort.questionUids,
                    ...(cohort.sourceProvenance ? { sourceProvenance: cohort.sourceProvenance } : {}),
                    contentBatches: cohort.contentBatches.map(batch => ({
                        saveBatchId: batch.saveBatchId,
                        contentGrade: batch.contentGrade,
                        papers: batch.papers.map(paper => ({
                            assignmentBatchId: paper.assignmentBatchId,
                            paperIndex: paper.paperIndex,
                            paperCount: paper.paperCount,
                            sequenceStart: paper.sequenceStart,
                            sequenceEnd: paper.sequenceEnd,
                            title: paper.title,
                            examDate: paper.examDate,
                            selectionFilters: paper.filters,
                            items: paper.items.map(item => [
                                item.uid, item.sourceFile, item.sourceOrdinal, item.sourceGrade, item.pathKey,
                                text(item.candidate.sourceFingerprint),
                                plainObject(item.candidate.canonicalMeta) ? item.candidate.canonicalMeta : {},
                            ]),
                        })),
                    })),
                })),
            };
            if (rawPlan.recommendationMode) signatureInput.recommendationMode = rawPlan.recommendationMode;
            rawPlan.signature = await sha256Hex(stableStringify(signatureInput), options.crypto || globalThis.crypto);
            for (const cohort of rawPlan.cohorts) {
                for (const batch of cohort.contentBatches) {
                    for (const paper of batch.saveBody.papers) {
                        paper.meta.clinicRecommendationAssessment.signature = rawPlan.signature;
                    }
                    for (const paper of batch.papers) paper.operationSignature = rawPlan.signature;
                }
            }
            // Date, recipient, and assignment IDs are frozen in this object and never regenerated by issue().
            return freezeDeep(rawPlan);
        }

        async function issue(plan, issueOptions = {}) {
            const state = operationState(plan);
            // Persist only operation identity before the first write. Question bodies and recipient IDs stay in memory.
            saveOperationReceipt(plan);
            const onProgress = typeof issueOptions.onProgress === 'function'
                ? () => issueOptions.onProgress(summaryState(plan, state)) : null;
            let stop = false;
            for (let cohortIndex = 0; cohortIndex < plan.cohorts.length && !stop; cohortIndex++) {
                const cohort = plan.cohorts[cohortIndex];
                const cohortState = state.cohorts[cohortIndex];
                for (let batchIndex = 0; batchIndex < cohort.contentBatches.length && !stop; batchIndex++) {
                    const batch = cohort.contentBatches[batchIndex];
                    const batchState = cohortState.saveBatches[batchIndex];
                    const saved = await saveBatch(batch, batchState, onProgress);
                    if (!saved) { stop = true; break; }
                    for (let paperIndex = 0; paperIndex < batch.papers.length; paperIndex++) {
                        const paper = batch.papers[paperIndex];
                        const assignmentState = batchState.assignments[paperIndex];
                        if (assignmentState.status === 'ASSIGNED') continue;
                        const assigned = await postAssignment(cohort, paper, batchState.paperIds[paperIndex], plan, assignmentState, onProgress);
                        if (!assigned) { stop = true; break; }
                    }
                }
            }
            const result = summaryState(plan, state);
            if (result.status === 'ASSIGNED') {
                try {
                    clearOperationReceipts([plan.operationId]);
                    result.recoveryReceiptPending = false;
                } catch (recoveryError) {
                    result.recoveryReceiptPending = true;
                    result.recoveryError = recoveryError.message;
                }
            } else result.recoveryReceiptPending = true;
            return result;
        }

        async function reconcile(input = {}) {
            const classId = text(input.classId || input.class_id);
            if (!classId) throw error('CLASS_REQUIRED', '반을 확인할 수 없습니다.');
            const stored = readRecoveryOperations();
            const matching = stored.filter(operation =>
                (operation.cohorts || []).some(cohort => text(cohort.classId) === classId));
            if (!matching.length) return { classId, status: 'CLEAR', unlocked: true, operations: [] };

            const clearIds = [];
            const operations = [];
            for (const operation of matching) {
                let committed = 0;
                let absent = 0;
                let unknown = 0;
                let savedPaperOnlyCount = 0;
                const cohorts = [];
                for (const cohort of operation.cohorts || []) {
                    const orderedUids = unpackUidOrder(cohort.uidOrderPacked, cohort.uidCount);
                    const papers = [];
                    if (!orderedUids || !text(cohort.classId) || !/^[0-9a-f]{64}$/i.test(text(cohort.recipientSignature))) {
                        unknown++;
                        cohorts.push({ classId: text(cohort.classId), cohortIndex: cohort.cohortIndex, status: 'UNRESOLVED', papers });
                        continue;
                    }
                    for (const batch of cohort.contentBatches || []) {
                        let savedBatch;
                        try {
                            savedBatch = await requestJson({
                                method: 'GET',
                                path: `archive-saved-papers/save-batches/${encodeURIComponent(batch.saveBatchId)}`,
                            });
                        } catch {
                            unknown += (batch.papers || []).length;
                            papers.push(...(batch.papers || []).map(paper => ({
                                paperIndex: paper.paperIndex,
                                assignmentBatchId: paper.assignmentBatchId,
                                status: 'UNRESOLVED',
                                reason: 'save_batch_query_unavailable',
                            })));
                            continue;
                        }
                        if (savedBatch?.found === false && savedBatch?.saved !== true) {
                            for (const paper of batch.papers || []) {
                                absent++;
                                papers.push({ paperIndex: paper.paperIndex, assignmentBatchId: paper.assignmentBatchId, status: 'ABSENT', reason: 'save_batch_absent' });
                            }
                            continue;
                        }
                        const savedRows = [...(Array.isArray(savedBatch?.papers) ? savedBatch.papers : [])]
                            .sort((a, b) => Number(a.part_index) - Number(b.part_index));
                        const rowsValid = savedBatch?.saved === true && savedRows.length === (batch.papers || []).length &&
                            savedRows.every((row, index) => Number(row.part_index) === index &&
                                Number(row.part_count) === savedRows.length &&
                                Number(row.question_count) === Number(batch.papers[index]?.questionCount) && text(row.id));
                        if (!rowsValid) {
                            unknown += (batch.papers || []).length;
                            papers.push(...(batch.papers || []).map(paper => ({
                                paperIndex: paper.paperIndex,
                                assignmentBatchId: paper.assignmentBatchId,
                                status: 'UNRESOLVED',
                                reason: 'save_batch_receipt_mismatch',
                            })));
                            continue;
                        }
                        for (const paper of batch.papers || []) {
                            const savedPaperId = text(savedRows[Number(paper.partIndex)]?.id);
                            const start = Number(paper.sequenceStart);
                            const end = Number(paper.sequenceEnd);
                            const questionUids = Number.isInteger(start) && Number.isInteger(end) && start >= 1 && end >= start
                                ? orderedUids.slice(start - 1, end) : [];
                            const paperResult = {
                                paperIndex: Number(paper.paperIndex),
                                assignmentBatchId: text(paper.assignmentBatchId),
                                savedPaperId,
                                status: 'UNRESOLVED',
                            };
                            if (!savedPaperId || questionUids.length !== Number(paper.questionCount)) {
                                unknown++;
                                paperResult.reason = 'receipt_uid_order_mismatch';
                                papers.push(paperResult);
                                continue;
                            }
                            let matches;
                            try {
                                const query = new URLSearchParams({ class: cohort.classId, exam: paper.title });
                                const rows = await requestJson({ method: 'GET', path: `exam-sessions/by-class?${query.toString()}` });
                                if (rows?.success !== true || !Array.isArray(rows.assignments)) throw new Error('assignment rows unavailable');
                                const file = assignmentFile(savedPaperId, paper.assignmentBatchId);
                                matches = rows.assignments.filter(row => text(row.class_id) === text(cohort.classId) &&
                                    text(row.exam_title) === text(paper.title) && text(row.exam_date) === text(paper.examDate) &&
                                    text(row.archive_file) === file && text(row.saved_paper_id) === savedPaperId &&
                                    Number(row.question_count) === Number(paper.questionCount));
                            } catch {
                                unknown++;
                                paperResult.reason = 'assignment_query_unavailable';
                                papers.push(paperResult);
                                continue;
                            }
                            if (!matches.length) {
                                absent++;
                                savedPaperOnlyCount++;
                                paperResult.status = 'ABSENT';
                                paperResult.reason = 'assignment_not_found';
                                papers.push(paperResult);
                                continue;
                            }
                            if (matches.length !== 1) {
                                unknown++;
                                paperResult.reason = 'duplicate_assignment_identity';
                                papers.push(paperResult);
                                continue;
                            }
                            const assignment = matches[0];
                            const parsed = assignmentMarker(assignment);
                            if (!parsed || stableStringify(parsed.questionUids) !== stableStringify(questionUids) ||
                                parsed.recommendationMode !== (operation.recommendationMode || 'similar_uid') ||
                                text(parsed.marker.operationId) !== operation.operationId ||
                                text(parsed.marker.signature) !== operation.signature ||
                                Number(parsed.marker.cohortIndex) !== Number(cohort.cohortIndex) ||
                                Number(parsed.marker.paperIndex) !== Number(paper.paperIndex) ||
                                Number(parsed.marker.paperCount) !== Number(paper.paperCount) ||
                                Number(parsed.marker.sequenceStart) !== start || Number(parsed.marker.sequenceEnd) !== end) {
                                unknown++;
                                paperResult.assignmentId = text(assignment.id);
                                paperResult.reason = 'assignment_marker_mismatch';
                                papers.push(paperResult);
                                continue;
                            }
                            try {
                                const status = await requestJson({ method: 'GET', path: `class-exam-assignments/${encodeURIComponent(assignment.id)}/status` });
                                if (status?.success !== true || !Array.isArray(status.students) || text(status.assignment?.id) !== text(assignment.id)) {
                                    throw new Error('assignment status unavailable');
                                }
                                const activeIds = status.students.filter(row => Number(row.excluded || 0) === 0)
                                    .map(row => text(row.student_id)).filter(Boolean).sort();
                                const signature = await sha256Hex(stableStringify(activeIds), options.crypto || globalThis.crypto);
                                if (signature !== text(cohort.recipientSignature)) throw new Error('recipient snapshot mismatch');
                            } catch {
                                unknown++;
                                paperResult.assignmentId = text(assignment.id);
                                paperResult.reason = 'recipient_snapshot_unavailable_or_mismatch';
                                papers.push(paperResult);
                                continue;
                            }
                            committed++;
                            paperResult.assignmentId = text(assignment.id);
                            paperResult.status = 'COMMITTED';
                            papers.push(paperResult);
                        }
                    }
                    const cohortStatuses = papers.map(paper => paper.status);
                    const cohortStatus = cohortStatuses.length && cohortStatuses.every(status => status === 'COMMITTED') ? 'COMPLETE'
                        : cohortStatuses.length && cohortStatuses.every(status => status === 'ABSENT') ? 'UNWRITTEN'
                        : cohortStatuses.some(status => status === 'COMMITTED') && cohortStatuses.some(status => status === 'ABSENT') ? 'PARTIAL'
                        : 'UNRESOLVED';
                    cohorts.push({ classId: text(cohort.classId), cohortIndex: Number(cohort.cohortIndex), status: cohortStatus, papers });
                }
                const totalPapers = cohorts.reduce((sum, cohort) => sum + cohort.papers.length, 0);
                const operationStatus = unknown ? 'UNRESOLVED'
                    : totalPapers > 0 && committed === totalPapers ? 'COMPLETE'
                    : totalPapers > 0 && absent === totalPapers ? 'UNWRITTEN'
                    : committed && absent ? 'PARTIAL' : 'UNRESOLVED';
                if (operationStatus === 'COMPLETE' || operationStatus === 'UNWRITTEN') clearIds.push(operation.operationId);
                operations.push({
                    operationId: operation.operationId,
                    signature: operation.signature,
                    recommendationMode: operation.recommendationMode || 'similar_uid',
                    title: operation.title,
                    examDate: operation.examDate,
                    status: operationStatus,
                    savedPaperOnlyCount,
                    cohorts,
                });
            }
            if (clearIds.length) clearOperationReceipts(clearIds);
            const stillPending = readRecoveryOperations().some(operation =>
                (operation.cohorts || []).some(cohort => text(cohort.classId) === classId));
            const statuses = operations.map(operation => operation.status);
            const status = !stillPending && statuses.includes('COMPLETE') && statuses.includes('UNWRITTEN') ? 'RESOLVED'
                : !stillPending && statuses.includes('COMPLETE') ? 'COMPLETE'
                : !stillPending && statuses.includes('UNWRITTEN') ? 'UNWRITTEN'
                : statuses.includes('PARTIAL') ? 'PARTIAL' : 'UNRESOLVED';
            return { classId, status, unlocked: !stillPending, operations };
        }

        async function discover(input = {}) {
            const classId = text(input.classId || input.class_id);
            if (!classId) throw error('CLASS_REQUIRED', '반을 확인할 수 없습니다.');
            let assignments = Array.isArray(input.assignments) ? input.assignments : null;
            if (!assignments) {
                const data = await requestJson({ method: 'GET', path: `exam-sessions/by-class?class=${encodeURIComponent(classId)}` });
                if (data?.success !== true || !Array.isArray(data.assignments)) {
                    throw error('ASSIGNMENT_LOOKUP_FAILED', data?.error || '기존 시험 배정 내역을 불러오지 못했습니다.');
                }
                assignments = data.assignments;
            }
            const found = assignments.map(assignment => {
                if (text(assignment.class_id) !== classId) return null;
                const parsed = assignmentMarker(assignment);
                if (!parsed || !text(assignment.saved_paper_id)) return null;
                return {
                    assignmentId: text(assignment.id),
                    classId,
                    examTitle: text(assignment.exam_title),
                    examDate: text(assignment.exam_date),
                    savedPaperId: text(assignment.saved_paper_id),
                    archiveFile: text(assignment.archive_file),
                    questionCount: Number(assignment.question_count),
                    questionUids: [...parsed.questionUids],
                    operationId: text(parsed.marker.operationId),
                    operationSignature: text(parsed.marker.signature),
                    recommendationMode: parsed.recommendationMode,
                    provenanceKind: parsed.provenanceKind,
                    cancelled: Boolean(text(assignment.cancelled_at)),
                    cancelledAt: text(assignment.cancelled_at),
                    cohortIndex: Number(parsed.marker.cohortIndex),
                    paperIndex: Number(parsed.marker.paperIndex),
                    paperCount: Number(parsed.marker.paperCount),
                    sequenceStart: Number(parsed.marker.sequenceStart),
                    sequenceEnd: Number(parsed.marker.sequenceEnd),
                    requestedCount: Number(parsed.marker.requestedCount),
                    returnedCount: Number(parsed.marker.returnedCount),
                    recommendationOptions: clone(parsed.marker.recommendationOptions || {}),
                    candidateCatalogVersion: text(parsed.marker.candidateCatalogVersion),
                    coverage: clone(parsed.marker.coverage || {}),
                };
            }).filter(Boolean).sort((a, b) =>
                a.examDate.localeCompare(b.examDate) || a.operationId.localeCompare(b.operationId) ||
                a.cohortIndex - b.cohortIndex || a.paperIndex - b.paperIndex || a.assignmentId.localeCompare(b.assignmentId));
            return {
                classId,
                assignments: found,
                coverage: { status: 'complete', source: 'existing_assignment_rows', assignmentCount: assignments.length },
            };
        }

        async function loadResults(input = {}) {
            const classId = text(input.classId || input.class_id);
            const assignmentId = text(input.assignmentId || input.assignment_id);
            if (!classId || !assignmentId) throw error('ASSIGNMENT_REQUIRED', '반과 시험 배정 ID를 확인할 수 없습니다.');
            const path = `exam-sessions/by-class?class=${encodeURIComponent(classId)}&assignment=${encodeURIComponent(assignmentId)}`;
            const data = await requestJson({ method: 'GET', path });
            if (data?.success !== true || !Array.isArray(data.assignments) || !Array.isArray(data.sessions) ||
                !Array.isArray(data.students) || !Array.isArray(data.result_items) || !Array.isArray(data.assignment_questions)) {
                throw error('RESULT_LOOKUP_FAILED', data?.error || '시험 결과 조회 응답을 확인할 수 없습니다.');
            }
            const assignment = data.assignments.find(row => text(row.id) === assignmentId && text(row.class_id) === classId);
            if (!assignment) throw error('ASSIGNMENT_NOT_FOUND', '해당 반의 시험 배정을 찾을 수 없습니다.');
            const parsed = assignmentMarker(assignment);
            if (!parsed) throw error('ASSESSMENT_MARKER_MISSING', '이 시험은 추천 유형 보충 시험 메타데이터가 없습니다.');
            const exclusions = Array.isArray(data.exclusions) ? data.exclusions.filter(row => text(row.assignment_id) === assignmentId) : [];
            const excludedIds = new Set(exclusions.map(row => text(row.student_id)).filter(Boolean));
            const questionRows = data.assignment_questions
                .filter(row => text(row.assignment_id) === assignmentId)
                .sort((a, b) => Number(a.order_no) - Number(b.order_no));
            const expectedUids = parsed.questionUids;
            const assignmentRowsByOrder = new Map();
            for (const row of questionRows) {
                const orderNo = Number(row.order_no);
                if (!Number.isInteger(orderNo) || orderNo < 1) continue;
                if (!assignmentRowsByOrder.has(orderNo)) assignmentRowsByOrder.set(orderNo, []);
                assignmentRowsByOrder.get(orderNo).push(row);
            }
            const bridgeVerified = questionRows.length === expectedUids.length &&
                questionRows.every((row, index) => Number(row.order_no) === index + 1 &&
                    text(row.question_uid) === expectedUids[index] &&
                    text(row.resolution_status).toUpperCase() === 'VERIFIED');
            const resultItemsBySession = new Map();
            for (const row of data.result_items) {
                const sessionId = text(row.session_id || row.sessionId);
                if (!sessionId) continue;
                if (!resultItemsBySession.has(sessionId)) resultItemsBySession.set(sessionId, []);
                resultItemsBySession.get(sessionId).push(row);
            }
            const sessionsByStudent = new Map();
            for (const session of data.sessions.filter(row => text(row.assignment_id) === assignmentId && text(row.class_id) === classId)) {
                const studentId = text(session.student_id);
                if (!studentId) continue;
                if (!sessionsByStudent.has(studentId)) sessionsByStudent.set(studentId, []);
                sessionsByStudent.get(studentId).push(session);
            }
            const students = data.students.map(student => {
                const studentId = text(student.id || student.student_id);
                const excluded = excludedIds.has(studentId);
                const studentSessions = sortByDateNewest(sessionsByStudent.get(studentId) || []);
                const attempts = studentSessions.map(session => {
                    const sessionRows = resultItemsBySession.get(text(session.id)) || [];
                    const result = questionResultsForSession(session, expectedUids, sessionRows, bridgeVerified);
                    const scorePresent = session.score !== null && session.score !== undefined && text(session.score) !== '' && Number.isFinite(Number(session.score));
                    const rawSubmissionStatus = session.is_submitted ?? session.isSubmitted;
                    const normalizedSubmissionStatus = text(rawSubmissionStatus).toLowerCase();
                    const submissionStatus = ['true', '1'].includes(normalizedSubmissionStatus) ? 'submitted'
                        : ['false', '0'].includes(normalizedSubmissionStatus) ? 'unsubmitted' : 'not_reported';
                    return {
                        sessionId: text(session.id),
                        examDate: text(session.exam_date),
                        updatedAt: text(session.updated_at),
                        submissionStatus,
                        score: result.status === 'result' && scorePresent ? Number(session.score) : null,
                        scoreAvailable: result.status === 'result' && scorePresent,
                        questionResults: result.questionResults,
                        status: result.status,
                    };
                });
                const latest = attempts[0] || null;
                const latestSession = studentSessions[0] || null;
                const studentResult = {
                    studentId,
                    studentName: text(student.name),
                    excluded,
                    status: latest ? latest.status : excluded ? 'excluded' : 'pending',
                    sessionId: latest?.sessionId || null,
                    score: latest?.score ?? null,
                    scoreAvailable: latest?.scoreAvailable === true,
                    questionResults: latest?.questionResults || expectedUids.map((questionUid, index) => ({
                        orderNo: index + 1, questionUid, status: 'unresolved', isCorrect: null, reason: 'session_missing'
                    })),
                    attempts,
                };
                if (typeof clinicRecommendations?.buildFollowUpContext === 'function') {
                    studentResult.followUpContext = clinicRecommendations.buildFollowUpContext({
                        student: studentResult,
                        studentId,
                        classId,
                        assignmentId,
                        latestSession,
                        questionResults: studentResult.questionResults,
                        expectedQuestionUids: expectedUids,
                        resultRows: latestSession ? resultItemsBySession.get(text(latestSession.id)) || [] : [],
                        assignmentRowsByOrder,
                        bridgeVerified,
                    });
                } else {
                    studentResult.followUpContext = null;
                }
                return studentResult;
            });
            const resultItemSessionIds = new Set(data.result_items.map(row => text(row.session_id)).filter(Boolean));
            const sessionIds = new Set(data.sessions.map(row => text(row.id)).filter(Boolean));
            const expectedSessionCount = data.sessions.length;
            const missingResultSessionCount = [...sessionIds].filter(id => !resultItemSessionIds.has(id)).length;
            const loaderCoverage = plainObject(data.coverage) ? data.coverage : {};
            const partialAttemptCount = students.reduce((sum, student) =>
                sum + student.attempts.filter(attempt => attempt.status !== 'result').length, 0);
            return {
                assignment: {
                    assignmentId,
                    classId,
                    examTitle: text(assignment.exam_title),
                    examDate: text(assignment.exam_date),
                    savedPaperId: text(assignment.saved_paper_id),
                    questionCount: Number(assignment.question_count),
                    questionUids: [...expectedUids],
                    operationId: text(parsed.marker.operationId),
                    operationSignature: text(parsed.marker.signature),
                    recommendationMode: parsed.recommendationMode,
                    provenanceKind: parsed.provenanceKind,
                    cancelled: Boolean(text(assignment.cancelled_at)),
                    cancelledAt: text(assignment.cancelled_at),
                    cohortIndex: Number(parsed.marker.cohortIndex),
                    paperIndex: Number(parsed.marker.paperIndex),
                    paperCount: Number(parsed.marker.paperCount),
                    sequenceStart: Number(parsed.marker.sequenceStart),
                    sequenceEnd: Number(parsed.marker.sequenceEnd),
                    requestedCount: Number(parsed.marker.requestedCount),
                    returnedCount: Number(parsed.marker.returnedCount),
                    recommendationOptions: clone(parsed.marker.recommendationOptions || {}),
                },
                students,
                coverage: {
                    status: loaderCoverage.complete === true && bridgeVerified ? 'complete' : 'partial',
                    resultCoverage: bridgeVerified && missingResultSessionCount === 0 && partialAttemptCount === 0 ? 'complete' : 'partial',
                    source: 'exam-sessions/by-class?assignment',
                    exactAssignment: true,
                    sessionLimit: null,
                    sessionCount: expectedSessionCount,
                    resultItemCount: data.result_items.length,
                    missingResultSessionCount,
                    frozenQuestionCount: questionRows.length,
                    expectedQuestionCount: expectedUids.length,
                    frozenQuestionBridgeVerified: bridgeVerified,
                    partialAttemptCount,
                    queryCoverage: loaderCoverage,
                },
            };
        }

        return Object.freeze({
            contractVersion: CONTRACT_VERSION,
            createPlan,
            issue,
            reconcile,
            discover,
            loadResults,
            canonicalResultStatus,
            summarizeHistory,
            buildAttemptComparisonIndex,
            compareAssessmentAttempts,
        });
    }

    return Object.freeze({
        CONTRACT_VERSION,
        SAVED_PAPER_SCHEMA,
        SOURCE_PROVENANCE_SCHEMA,
        MAX_PAPER_QUESTIONS,
        MAX_PAPERS_PER_BATCH,
        MAX_QUESTIONS_PER_STUDENT,
        create,
        canonicalResultStatus,
        assignmentMarker,
        readAssignmentSourceProvenance,
        summarizeHistory,
        buildAttemptComparisonIndex,
        compareAssessmentAttempts,
        stableStringify,
    });
}));
