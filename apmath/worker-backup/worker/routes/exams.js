import { teacherReview } from '../helpers/student-wrong-review.js';
import { sha256hex } from '../helpers/admin-db.js';
import { gradeSourceFile } from '../helpers/exam-grading-rubric.js';
import { archiveDataFetcher } from '../helpers/archive-data-fetch.js';
import { canAccessClass, canAccessStudent, canAccessStudentsBatch, getAllowedClassIds, isAdminUser, isStaffUser } from '../helpers/foundation-db.js';
import { isRestrictedAnswerAssignment, RESTRICTED_ANSWER_SOURCE, releaseScope } from '../helpers/assignment-answer-policy.js';
import { jsonResponse, readJsonBody } from '../helpers/response.js';
import { loadSelfStudyForAssignment, loadSelfStudyStudentCountsForClass } from '../helpers/student-self-study.js';
import { extractArchiveQuestionsFromText, resolveArchiveQuestionNo } from '../helpers/archive-question-bank.js';
import { createAssignmentPdfDownloadResponse, ensureAssignmentPdf, refreshAssignmentPdfIfStale } from './exam-pdf.js';
import { handleArchive2, rejectUnsupportedAnswerVisibility } from './archive2.js';
import {
  targetClassGradeSql,
  buildBlueprintMetadataSnapshot,
  loadBlueprintCanonicalMetadata,
  loadBlueprintSourceVerification,
  requireStudentAccess,
} from '../helpers/archive2-questions.js';
import { loadGivenQuestionUids } from '../helpers/given-question-uids.js';
import { handleArchiveSavedPapers } from './archive-saved-papers.js';
import { examReadTables } from '../helpers/exam-grading-schema.js';
import {
  gradeCurrent, gradeError, gradingPaper, gradingResponse, loadGradingCurrents, loadGradingLines,
  protectedGradeAssignments, protectedGradeSessions, writeGrades,
} from '../helpers/exam-grading-store.js';
import {
  assignmentLifecycleError,
  assignmentLifecycleEventStatement,
  assignmentOperationIdentity,
  existingAssignmentLifecycleEvent,
  hasAssignmentLifecycleEvents,
} from '../helpers/archive2-assignment-lifecycle.js';
import outputContract from '../../../../archive/archive2-output-contract.js';
import {
  loadAssignmentQuestionSnapshots,
  loadAssessmentResultItemSnapshots,
  saveAssessmentResultItems,
} from '../helpers/assessment-result-items.js';

async function requireTeacher(request, env, teacher) {
  return teacher;
}

const ASSIGNMENT_META_COLUMNS = ['pack_id', 'grade_label', 'pack_hash', 'assignment_batch_id', 'target_scope', 'subject', 'pdf_qpp'];
const ASSIGNMENT_MIXED_PAYLOAD_COLUMN = 'mixed_payload_json';
const EXAM_SESSION_META_COLUMNS = ['assignment_id', 'pack_id', 'result_hash', 'analysis_status'];
const BLUEPRINT_META_COLUMNS = ['assessment_pack_id', 'type_key', 'difficulty'];
const BLUEPRINT_ARCHIVE_METADATA_COLUMNS = ['sub_unit_key', 'template_key', 'metadata_revision', 'metadata_hash'];
const BLUEPRINT_IDENTITY_COLUMNS = ['source_question_uid', 'source_question_ordinal'];
const ARCHIVE_METADATA_REVISION = 'archive-metadata-v1';
const QUESTION_REVIEW_META_COLUMNS = ['concept', 'error_tag', 'difficulty', 'question_type'];
const TARGET_SCOPE_VALUES = new Set(['class', 'grade', 'teacher_grade']);
const ANALYSIS_STATUS_VALUES = new Set(['none', 'basic_ready', 'premium_ready', 'stale']);
const columnCacheByEnv = new WeakMap();

function normalizeOptionalText(value) {
  const text = String(value ?? '').trim();
  return text || null;
}

function normalizeOptionalPositiveInteger(value) {
  const number = Number(value);
  return Number.isInteger(number) && number > 0 ? number : null;
}

function normalizeAssignmentPdfQpp(value) {
  const parsed = Number.parseInt(value, 10);
  return [1, 2, 4, 6, 8].includes(parsed) ? parsed : 4;
}

async function canReadAssignmentSnapshot(teacher, classId, env, allowedClassIds) {
  const normalizedClassId = String(classId || '').trim();
  if (!teacher?.id || !normalizedClassId) return false;
  if (isAdminUser(teacher)) return true;
  if (allowedClassIds !== undefined)
    return Array.isArray(allowedClassIds) && allowedClassIds.includes(normalizedClassId);
  return await canAccessClass(teacher, normalizedClassId, env);
}

function normalizeMixedAssignmentPayload(value, archiveFile) {
  if (!String(archiveFile || '').startsWith('MIXED:')) return null;
  if (typeof value !== 'string' || !value.trim() || value.length > 900000) return null;
  try {
    const parsed = JSON.parse(value);
    if (!parsed || !Array.isArray(parsed.questions) || !parsed.questions.length) return null;
    return JSON.stringify({
      questions: parsed.questions,
      meta: parsed.meta && typeof parsed.meta === 'object' ? parsed.meta : {}
    });
  } catch (e) {
    return null;
  }
}

function extractQuestionReviewMeta(reviewText) {
  const raw = String(reviewText || '').trim();
  if (!raw || !raw.startsWith('{')) {
    return { concept: null, error_tag: null, difficulty: null, question_type: null };
  }
  try {
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') throw new Error('review_text JSON is not an object');
    return {
      concept: normalizeOptionalText(parsed.concept),
      error_tag: normalizeOptionalText(parsed.tag || parsed.error_tag || parsed.errorTag),
      difficulty: normalizeOptionalText(parsed.level || parsed.difficulty),
      question_type: normalizeOptionalText(parsed.type || parsed.question_type || parsed.questionType)
    };
  } catch (e) {
    return { concept: null, error_tag: null, difficulty: null, question_type: null };
  }
}

function normalizeAssignmentArchiveFile(value) {
  const raw = String(value || '').trim();
  if (!raw) return '';
  if (raw.startsWith('MIXED:')) return raw;
  if (/^https?:\/\//i.test(raw)) return raw;

  let path = raw
    .replace(/^archive\//, '')
    .replace(/^\.\//, '')
    .replace(/^\/+/, '');

  if (!path) return '';
  if (/^(exams|assets|data)\//.test(path)) return path;
  if (!path.endsWith('.js')) path += '.js';
  return `exams/${path}`;
}

function normalizeSourceFileForQuestionUid(value) {
  return normalizeAssignmentArchiveFile(value)
    .replace(/^exams\//, '')
    .normalize('NFC')
    .replace(/\\/g, '/')
    .replace(/^\.\//, '')
    .trim();
}

async function makeCanonicalQuestionUid(sourceArchiveFile, sourceOrdinal) {
  const ordinal = normalizeOptionalPositiveInteger(sourceOrdinal);
  const sourceFile = normalizeSourceFileForQuestionUid(sourceArchiveFile);
  if (!sourceFile || !ordinal) return null;
  return `qid_v1_${await sha256hex(`${sourceFile}#${ordinal}`)}`;
}

function firstArchiveMetadataValue(question, names) {
  for (const name of names) {
    const value = question?.[name];
    if (value !== undefined && value !== null && String(value).trim() !== '') return value;
  }
  return null;
}

function normalizeArchiveMetadataTags(value) {
  if (!Array.isArray(value)) return [];
  return value.map(item => String(item || '').trim()).filter(Boolean);
}

function buildArchiveQuestionMetadata(question) {
  return {
    standardUnitKey: firstArchiveMetadataValue(question, ['standardUnitKey', 'standard_unit_key']),
    standardUnit: firstArchiveMetadataValue(question, ['standardUnit', 'standard_unit']),
    standardCourse: firstArchiveMetadataValue(question, ['standardCourse', 'standard_course']),
    subUnitKey: firstArchiveMetadataValue(question, ['subUnitKey', 'sub_unit_key']),
    conceptClusterKey: firstArchiveMetadataValue(question, ['conceptClusterKey', 'concept_cluster_key', 'conceptCluster', 'conceptKey', 'concept_key']),
    typeKey: firstArchiveMetadataValue(question, ['problemTypeKey', 'problem_type_key', 'typeKey', 'type_key']),
    templateKey: firstArchiveMetadataValue(question, ['templateKey', 'template_key']),
    difficulty: firstArchiveMetadataValue(question, ['difficultyBucket', 'difficulty_bucket', 'difficulty', 'level']),
    tags: normalizeArchiveMetadataTags(question?.tags),
    metadataRevision: String(firstArchiveMetadataValue(question, ['metadataRevision', 'metadata_revision']) || ARCHIVE_METADATA_REVISION).trim()
  };
}

async function buildArchiveMetadataHash(metadata) {
  const payload = JSON.stringify({
    standardUnitKey: metadata.standardUnitKey || null,
    standardUnit: metadata.standardUnit || null,
    standardCourse: metadata.standardCourse || null,
    subUnitKey: metadata.subUnitKey || null,
    conceptClusterKey: metadata.conceptClusterKey || null,
    typeKey: metadata.typeKey || null,
    templateKey: metadata.templateKey || null,
    difficulty: metadata.difficulty || null,
    tags: metadata.tags || [],
    metadataRevision: metadata.metadataRevision || ARCHIVE_METADATA_REVISION
  });
  return sha256hex(payload);
}

function normalizeAssignmentSubject(raw) {
  let text = String(raw || '').trim();
  if (!text) return null;
  text = text.replace(/\s+/g, '');
  text = text.replace(/^기출/i, '');
  text = text.replace(/^[Cc]/, '').replace(/[Cc]$/, '');
  text = text.trim();
  if (!text) return null;

  const directMap = new Map([
    ['대수', '대수'],
    ['미적분Ⅱ', '미적분Ⅱ'],
    ['미적분II', '미적분Ⅱ'],
    ['미적분2', '미적분Ⅱ'],
    ['확률과통계', '확률과통계'],
    ['확통', '확률과통계'],
    ['미적분Ⅰ', '미적분Ⅰ'],
    ['미적분I', '미적분Ⅰ'],
    ['미적분1', '미적분Ⅰ'],
    ['기하', '기하'],
    ['기하와벡터', '기하'],
    ['기하벡터', '기하'],
    ['기벡', '기하']
  ]);

  if (directMap.has(text)) return directMap.get(text);
  if (/^공통수학[12]$/.test(text)) return null;
  if (/^수학[12IⅡII]*$/.test(text)) return null;
  return null;
}

function getAssignmentArchiveCandidates(value) {
  const raw = String(value || '').trim();
  const normalized = normalizeAssignmentArchiveFile(raw);
  return [...new Set([raw, normalized].filter(Boolean))];
}

// 아카이브 원본 문항(standardUnitKey 등, 카멜케이스)을 exam_blueprints(스네이크케이스)로 옮겨 담는 동기화.
// 아카이브는 GitHub Pages 정적 URL이라 워커에서 바로 fetch 가능하다.
const EXAM_ARCHIVE_BASE_URL = 'https://icefoxtail.github.io/AP------/archive/';

// Archive metadata revision/hash가 같을 때만 기존 blueprint 동기화를 건너뛴다.
// Phase 2A migration 전 원격 DB도 계속 읽을 수 있도록 신규 컬럼은 동적으로 감지한다.
export async function syncExamBlueprintsFromArchive(env, archiveFile) {
  const file = normalizeAssignmentArchiveFile(archiveFile);
  if (!file || file.startsWith('MIXED:') || /^https?:\/\//i.test(file)) return;
  try {
    const url = EXAM_ARCHIVE_BASE_URL + file.split('/').map(encodeURIComponent).join('/');
    const res = await archiveDataFetcher(env)(url);
    if (!res.ok) return;
    const jsText = await res.text();
    const { questions: bank, format: bankFormat } = extractArchiveQuestionsFromText(jsText);
    if (!bank.length) return;

    const blueprintColumns = await getTableColumnSet(env, 'exam_blueprints');
    const blueprintIdentityColumns = pickExistingColumns(blueprintColumns, BLUEPRINT_IDENTITY_COLUMNS);
    const blueprintMetaColumns = pickExistingColumns(blueprintColumns, BLUEPRINT_META_COLUMNS);
    const blueprintArchiveMetadataColumns = pickExistingColumns(blueprintColumns, BLUEPRINT_ARCHIVE_METADATA_COLUMNS);
    const blueprintHasMetadataJson = blueprintColumns.has('metadata_json');
    const canCompareMetadata = blueprintColumns.has('metadata_revision') && blueprintColumns.has('metadata_hash');
    const existingSelect = ['question_no'];
    if (blueprintIdentityColumns.includes('source_question_ordinal')) existingSelect.push('source_question_ordinal');
    if (canCompareMetadata) existingSelect.push('metadata_revision', 'metadata_hash');
    if (blueprintHasMetadataJson) existingSelect.push('metadata_json', 'source_question_uid', 'source_archive_file', 'source_question_no');
    const existingResult = await env.DB.prepare(
      `SELECT ${existingSelect.join(', ')} FROM exam_blueprints WHERE archive_file = ?`
    ).bind(file).all();
    const existingRows = existingResult.results || [];

    const metadataRows = await Promise.all(bank.map(async (q, index) => {
      const metadata = buildArchiveQuestionMetadata(q);
      return {
        sourceOrdinal: index + 1,
        questionNo: resolveArchiveQuestionNo(q, index, bankFormat),
        metadata,
        metadataHash: await buildArchiveMetadataHash(metadata)
      };
    }));

    const existingByOrdinal = new Map(
      existingRows
        .filter(row => Number(row.source_question_ordinal) > 0)
        .map(row => [Number(row.source_question_ordinal), row])
    );
    const existingByQuestionNo = new Map(existingRows.map(row => [Number(row.question_no), row]));

    if (canCompareMetadata && existingRows.length === metadataRows.length) {
      const unchanged = metadataRows.every(row => {
        const existing = existingByOrdinal.get(row.sourceOrdinal) || existingByQuestionNo.get(row.questionNo);
        return existing && (
          String(existing.metadata_revision || '') === String(row.metadata.metadataRevision || '') &&
          String(existing.metadata_hash || '') === String(row.metadataHash || ''));
      });
      if (unchanged) return;
    } else if (!canCompareMetadata && existingRows.length > 0) {
      // Before Phase 2A is applied remotely, preserve the legacy one-time sync behavior.
      return;
    }

    let sourceRecordsByOrdinal = new Map();
    let sourceProjectionVersion = null;
    if (blueprintHasMetadataJson) {
      try {
        const sourceBundle = await loadBlueprintSourceVerification(env, file);
        if (!sourceBundle.legacyManifest) {
          const actualSourceHash = await sha256hex(jsText.replace(/\r\n/g, '\n'));
          if (actualSourceHash === String(sourceBundle.shard.sourceSha256 || '').toLowerCase()) {
            sourceProjectionVersion = sourceBundle.projectionVersion || null;
            sourceRecordsByOrdinal = new Map((sourceBundle.shard.records || [])
              .map(row => [Number(row.sourceOrdinal), row]));
          } else {
            console.warn('[exams] archive blueprint Meta source bytes differ from current projection:', file);
          }
        }
      } catch (error) {
        console.warn('[exams] archive blueprint canonical Meta capture unavailable:', file, error?.message || error);
      }
    }

    const stmts = (await Promise.all(bank.map(async (q, index) => {
      const questionNo = resolveArchiveQuestionNo(q, index, bankFormat);
      if (!questionNo) return null;
      const sourceOrdinal = index + 1;
      const priorBlueprint = existingByOrdinal.get(sourceOrdinal) || existingByQuestionNo.get(questionNo);
      if (canCompareMetadata && priorBlueprint &&
          String(priorBlueprint.metadata_revision || '') === String(metadataRows[index].metadata.metadataRevision || '') &&
          String(priorBlueprint.metadata_hash || '') === String(metadataRows[index].metadataHash || ''))
        return null;
      const sourceQuestionUid = blueprintIdentityColumns.includes('source_question_uid')
        ? await makeCanonicalQuestionUid(file, sourceOrdinal)
        : null;
      const metadataRow = metadataRows[index];
      const metadata = metadataRow.metadata;
      const canonicalRecord = sourceRecordsByOrdinal.get(sourceOrdinal) || null;
      const canonicalIdentityVerified = Boolean(
        canonicalRecord?.identityStatus === 'VERIFIED' &&
        String(canonicalRecord.questionUid || '') === String(sourceQuestionUid || '') &&
        Number(canonicalRecord.sourceOrdinal) === sourceOrdinal &&
        normalizeSourceFileForQuestionUid(canonicalRecord.sourceFile) === normalizeSourceFileForQuestionUid(file),
      );
      let priorSnapshot = null;
      if (priorBlueprint?.metadata_json) {
        try { priorSnapshot = JSON.parse(String(priorBlueprint.metadata_json)); }
        catch {}
      }
      const priorIdentity = priorSnapshot?.sourceIdentity;
      const preservePriorMeta = Boolean(
        !canonicalRecord && priorSnapshot && sourceQuestionUid &&
        ['VERIFIED', 'LEGACY_INFERRED'].includes(String(priorIdentity?.status || '').toUpperCase()) &&
        normalizeSourceFileForQuestionUid(priorIdentity.sourceArchiveFile || priorIdentity.normalizedSourceFile) ===
          normalizeSourceFileForQuestionUid(file) &&
        String(priorIdentity.sourceQuestionUid || '') === String(sourceQuestionUid) &&
        Number(priorIdentity.sourceQuestionOrdinal) === sourceOrdinal &&
        (priorIdentity.sourceQuestionNo == null || q?.id == null ||
          String(priorIdentity.sourceQuestionNo) === String(q.id))
      );
      const metadataJson = blueprintHasMetadataJson
        ? await buildBlueprintMetadataSnapshot(q, {
            buildArchiveQuestionMetadata,
            buildArchiveMetadataHash,
          }, {
            priorSnapshot: preservePriorMeta ? priorSnapshot : null,
            preservePriorMeta,
            archiveMetadata: metadata,
            canonicalRecord,
            sourceIdentityStatus: canonicalIdentityVerified ? 'VERIFIED' : 'UNRESOLVED',
            sourceArchiveFile: file,
            sourceQuestionUid,
            sourceQuestionOrdinal: sourceOrdinal,
            sourceQuestionNo: q?.id ?? (bankFormat === 'examData' ? q?.number ?? null : null),
            sourceFingerprint: canonicalRecord?.sourceFingerprint || null,
            projectionVersion: preservePriorMeta
              ? priorSnapshot?.sourceProjectionVersion || null
              : sourceProjectionVersion,
            captureSource: preservePriorMeta
              ? 'PRIOR_META_RETAINED_NO_CURRENT_SOURCE_AUTHORITY'
              : canonicalRecord ? 'CANONICAL_SOURCE_AT_BLUEPRINT_SYNC' : 'BLUEPRINT_FIELDS_AT_SYNC',
            archiveMetadataSource: 'ARCHIVE_SOURCE_JS',
            authoredFidelity: preservePriorMeta ? 'PRIOR_CAPTURE' : 'SOURCE_SYNC_AT_WRITE',
            captureStatus: canonicalRecord ? 'CAPTURED' : 'PARTIAL',
          })
        : null;
      const columns = [
        'archive_file', 'question_no', 'source_archive_file', 'source_question_no',
        'standard_unit_key', 'standard_unit', 'standard_course', 'concept_cluster_key',
        ...blueprintIdentityColumns,
        ...blueprintMetaColumns,
        ...blueprintArchiveMetadataColumns,
        ...(blueprintHasMetadataJson ? ['metadata_json'] : []),
        'updated_at'
      ];
      const values = [
        file, questionNo, file, questionNo,
        metadata.standardUnitKey || null, metadata.standardUnit || null, metadata.standardCourse || null, metadata.conceptClusterKey || null
      ];
      for (const column of blueprintIdentityColumns) {
        values.push(column === 'source_question_uid' ? sourceQuestionUid : sourceOrdinal);
      }
      for (const column of blueprintMetaColumns) {
        if (column === 'assessment_pack_id') values.push(null);
        else if (column === 'type_key') values.push(metadata.typeKey || null);
        else if (column === 'difficulty') values.push(metadata.difficulty || null);
      }
      for (const column of blueprintArchiveMetadataColumns) {
        if (column === 'sub_unit_key') values.push(metadata.subUnitKey || null);
        else if (column === 'template_key') values.push(metadata.templateKey || null);
        else if (column === 'metadata_revision') values.push(metadata.metadataRevision || ARCHIVE_METADATA_REVISION);
        else if (column === 'metadata_hash') values.push(metadataRow.metadataHash || null);
      }
      if (blueprintHasMetadataJson) values.push(metadataJson);
      const updateSets = [
        'source_archive_file = excluded.source_archive_file',
        'source_question_no = excluded.source_question_no',
        'standard_unit_key = excluded.standard_unit_key',
        'standard_unit = excluded.standard_unit',
        'standard_course = excluded.standard_course',
        'concept_cluster_key = excluded.concept_cluster_key',
        ...blueprintIdentityColumns.map(column => `${column} = excluded.${column}`),
        ...blueprintMetaColumns.map(column => `${column} = excluded.${column}`),
        ...blueprintArchiveMetadataColumns.map(column => `${column} = excluded.${column}`),
        ...(blueprintHasMetadataJson ? ['metadata_json = excluded.metadata_json'] : []),
        "updated_at = DATETIME('now')"
      ];
      return env.DB.prepare(`
        INSERT INTO exam_blueprints (
          ${columns.join(', ')}
        ) VALUES (${values.map(() => '?').join(', ')}, DATETIME('now'))
        ON CONFLICT(archive_file, question_no) DO UPDATE SET
          ${updateSets.join(',\n          ')}
      `).bind(...values);
    }))).filter(Boolean);

    if (stmts.length) await env.DB.batch(stmts);
  } catch (e) {
    console.warn('[exams] archive blueprint sync failed:', archiveFile, e);
  }
}

async function snapshotLegacyAssignmentQuestions(env, assignment) {
  const assignmentId = normalizeOptionalText(assignment?.id);
  const archiveFile = normalizeAssignmentArchiveFile(assignment?.archive_file || '');
  const questionCount = Math.max(0, Math.min(400, Number.parseInt(assignment?.question_count, 10) || 0));
  if (!assignmentId || !archiveFile || !questionCount) return { skipped: true, reason: 'assignment_identity_unavailable' };

  const bridgeColumns = await getTableColumnSet(env, 'class_exam_assignment_questions');
  if (!['assignment_id', 'order_no', 'question_uid', 'resolution_status'].every(column => bridgeColumns.has(column)))
    return { skipped: true, reason: 'assignment_question_bridge_unavailable' };
  const prior = await env.DB.prepare(
    'SELECT COUNT(*) AS row_count FROM class_exam_assignment_questions WHERE assignment_id = ?'
  ).bind(assignmentId).first();
  if (Number(prior?.row_count || 0) > 0) return { skipped: true, reason: 'assignment_snapshot_already_exists' };

  const blueprintColumns = await getTableColumnSet(env, 'exam_blueprints');
  if (!blueprintColumns.has('archive_file') || !blueprintColumns.has('question_no'))
    return { skipped: true, reason: 'exam_blueprints_unavailable' };
  let blueprintRows = [];
  try {
    const result = await env.DB.prepare(
      'SELECT * FROM exam_blueprints WHERE archive_file = ? ORDER BY CAST(question_no AS INTEGER), question_no'
    ).bind(archiveFile).all();
    blueprintRows = result.results || [];
  } catch (error) {
    console.warn('[assignment-question-snapshot] blueprint lookup failed:', archiveFile, error);
  }
  const isMixedArchive = archiveFile.startsWith('MIXED:');
  const sourceOrdinalAvailable = !isMixedArchive && blueprintRows.some(row => Number(row.source_question_ordinal) > 0);
  const sequentialBlueprintQuestionNos = !isMixedArchive && blueprintRows.length === questionCount &&
    blueprintRows.every((row, index) => Number(row.question_no) === index + 1);
  const blueprintByOrder = new Map();
  const ambiguousOrders = new Set();
  for (const row of blueprintRows) {
    const orderNo = isMixedArchive
      ? Number(row.question_no)
      : sourceOrdinalAvailable
        ? Number(row.source_question_ordinal)
        : sequentialBlueprintQuestionNos
          ? Number(row.question_no)
          : 0;
    if (!(orderNo > 0) || orderNo > questionCount) continue;
    if (blueprintByOrder.has(orderNo)) ambiguousOrders.add(orderNo);
    else blueprintByOrder.set(orderNo, row);
  }
  let sourceFallbackByOrdinal = new Map();
  let sourceFallbackProjectionVersion = null;
  if (!isMixedArchive && blueprintByOrder.size < questionCount) {
    try {
      const sourceBundle = await loadBlueprintSourceVerification(env, archiveFile);
      if (!sourceBundle.legacyManifest &&
          Number(sourceBundle.shard?.exam?.qCount) === questionCount &&
          Array.isArray(sourceBundle.shard?.records) &&
          sourceBundle.shard.records.length === questionCount) {
        sourceFallbackProjectionVersion = sourceBundle.projectionVersion || null;
        sourceFallbackByOrdinal = new Map(sourceBundle.shard.records
          .map(record => [Number(record.sourceOrdinal), record]));
      }
    } catch (error) {
      console.warn('[assignment-question-snapshot] direct source Meta capture unavailable:', error?.message || error);
    }
  }
  const metadataRefs = [];
  for (let orderNo = 1; orderNo <= questionCount; orderNo++) {
    const blueprint = ambiguousOrders.has(orderNo)
      ? null
      : blueprintByOrder.get(orderNo) || (sourceFallbackByOrdinal.has(orderNo)
        ? {
            source_archive_file: archiveFile,
            source_question_no: sourceFallbackByOrdinal.get(orderNo).sourceQuestionNo,
            source_question_uid: sourceFallbackByOrdinal.get(orderNo).identityStatus === 'VERIFIED'
              ? sourceFallbackByOrdinal.get(orderNo).questionUid
              : null,
            source_question_ordinal: sourceFallbackByOrdinal.get(orderNo).sourceOrdinal,
          }
        : null);
    if (!blueprint || normalizeOptionalText(blueprint.metadata_json)) continue;
    if (sourceFallbackByOrdinal.has(orderNo)) continue;
    metadataRefs.push({
      index: orderNo,
      sourceFile: blueprint.source_archive_file || archiveFile,
      sourceQuestionUid: blueprint.source_question_uid,
      sourceOrdinal: blueprint.source_question_ordinal,
      sourceQuestionNo: blueprint.source_question_no || null,
    });
  }
  let metadataCaptureByOrder = new Map([...sourceFallbackByOrdinal.entries()].map(([orderNo, record]) => [
    orderNo,
    { record, projectionVersion: sourceFallbackProjectionVersion, identityStatus: record.identityStatus || 'UNRESOLVED' },
  ]));
  if (metadataRefs.length) {
    try {
      const loaded = await loadBlueprintCanonicalMetadata(env, metadataRefs);
      for (const [orderNo, capture] of loaded) metadataCaptureByOrder.set(orderNo, capture);
    } catch (error) {
      console.warn('[assignment-question-snapshot] current source Meta capture unavailable:', error?.message || error);
    }
  }
  const bridgeOptionalColumns = [
    'source_archive_file', 'source_question_no', 'source_question_ordinal', 'source_fingerprint',
    'standard_unit_key', 'difficulty_at_assignment', 'metadata_revision', 'metadata_hash', 'metadata_json'
  ].filter(column => bridgeColumns.has(column));
  const statements = [];

  for (let orderNo = 1; orderNo <= questionCount; orderNo++) {
    const sourceFallback = sourceFallbackByOrdinal.get(orderNo) || null;
    const blueprint = ambiguousOrders.has(orderNo)
      ? {}
      : (blueprintByOrder.get(orderNo) || (sourceFallback ? {
          source_archive_file: archiveFile,
          source_question_no: sourceFallback.sourceQuestionNo,
          source_question_uid: sourceFallback.identityStatus === 'VERIFIED' ? sourceFallback.questionUid : null,
          source_question_ordinal: sourceFallback.sourceOrdinal,
          source_fingerprint: sourceFallback.sourceFingerprint || null,
        } : {}));
    const sourceArchiveFile = normalizeSourceFileForQuestionUid(blueprint.source_archive_file || '');
    const sourceOrdinal = normalizeOptionalPositiveInteger(blueprint.source_question_ordinal);
    const storedUid = normalizeOptionalText(blueprint.source_question_uid);
    const expectedUid = sourceArchiveFile && sourceOrdinal
      ? await makeCanonicalQuestionUid(sourceArchiveFile, sourceOrdinal)
      : null;
    const questionUid = storedUid && expectedUid && storedUid === expectedUid ? storedUid : null;
    const metadataCapture = metadataCaptureByOrder.get(orderNo) || null;
    const canonicalRecord = metadataCapture?.record || null;
    const metadataRevision = normalizeOptionalText(blueprint.metadata_revision) ||
      (sourceFallback ? normalizeOptionalText(canonicalRecord?.metadataRevision) : null);
    const metadataHash = normalizeOptionalText(blueprint.metadata_hash);
    const blueprintArchiveMetadata = {
      standardUnitKey: blueprint.standard_unit_key ?? null,
      standardUnit: blueprint.standard_unit ?? null,
      standardCourse: blueprint.standard_course ?? null,
      subUnitKey: blueprint.sub_unit_key ?? null,
      conceptClusterKey: blueprint.concept_cluster_key ?? null,
      typeKey: blueprint.type_key ?? null,
      templateKey: blueprint.template_key ?? null,
      difficulty: blueprint.difficulty ?? null,
      metadataRevision,
    };
    const canonicalIdentityVerified = Boolean(
      canonicalRecord?.identityStatus === 'VERIFIED' && questionUid &&
      String(canonicalRecord.questionUid || '') === questionUid &&
      normalizeSourceFileForQuestionUid(canonicalRecord.sourceFile) === sourceArchiveFile &&
      Number(canonicalRecord.sourceOrdinal) === sourceOrdinal,
    );
    const resolutionStatus = canonicalIdentityVerified
      ? 'VERIFIED'
      : questionUid ? 'LEGACY_INFERRED' : 'UNRESOLVED';
    const blueprintMetadataJson = normalizeOptionalText(blueprint.metadata_json) ||
      (Object.keys(blueprint).length || canonicalRecord
        ? await buildBlueprintMetadataSnapshot({
            standardUnitKey: blueprint.standard_unit_key,
            standardUnit: blueprint.standard_unit,
            standardCourse: blueprint.standard_course,
            subUnitKey: blueprint.sub_unit_key,
            conceptClusterKey: blueprint.concept_cluster_key,
            typeKey: blueprint.type_key,
            templateKey: blueprint.template_key,
            difficulty: blueprint.difficulty,
            metadataRevision,
            sourceArchiveFile: blueprint.source_archive_file || archiveFile,
            sourceQuestionUid: questionUid,
            sourceQuestionOrdinal: sourceOrdinal || canonicalRecord?.sourceOrdinal,
            sourceQuestionNo: blueprint.source_question_no ?? canonicalRecord?.sourceQuestionNo,
            sourceFingerprint: canonicalRecord?.sourceFingerprint || null,
          }, {
            buildArchiveQuestionMetadata,
            buildArchiveMetadataHash,
          }, {
            canonicalRecord,
            archiveMetadata: blueprintArchiveMetadata,
            sourceIdentityStatus: canonicalRecord?.identityStatus === 'VERIFIED' &&
              questionUid && String(canonicalRecord.questionUid || '') === questionUid &&
              normalizeSourceFileForQuestionUid(canonicalRecord.sourceFile) === sourceArchiveFile &&
              Number(canonicalRecord.sourceOrdinal) === sourceOrdinal
              ? 'VERIFIED'
              : resolutionStatus,
            sourceArchiveFile: blueprint.source_archive_file || archiveFile,
            sourceQuestionUid: questionUid,
            sourceQuestionOrdinal: sourceOrdinal || canonicalRecord?.sourceOrdinal,
            sourceQuestionNo: blueprint.source_question_no ?? canonicalRecord?.sourceQuestionNo ?? null,
            sourceFingerprint: canonicalRecord?.sourceFingerprint || null,
            projectionVersion: metadataCapture?.projectionVersion || null,
            captureSource: canonicalRecord ? 'CURRENT_SOURCE_AT_NEW_ASSIGNMENT' : 'BLUEPRINT_FIELDS_AT_NEW_ASSIGNMENT',
            archiveMetadataSource: 'EXISTING_BLUEPRINT_ROW',
            authoredFidelity: canonicalRecord && sourceFallback ? 'SOURCE_AT_NEW_ASSIGNMENT' : 'UNKNOWN',
            captureStatus: canonicalRecord && sourceFallback ? 'CAPTURED' : 'PARTIAL',
          })
        : null);
    const row = {
      assignment_id: assignmentId,
      order_no: orderNo,
      question_uid: questionUid,
      source_archive_file: sourceArchiveFile || null,
      source_question_no: blueprint.source_question_no || null,
      source_question_ordinal: sourceOrdinal,
      source_fingerprint: null,
      standard_unit_key: blueprint.standard_unit_key || null,
      difficulty_at_assignment: blueprint.difficulty || null,
      metadata_revision: metadataRevision,
      metadata_hash: metadataHash,
      metadata_json: blueprintMetadataJson,
      resolution_status: resolutionStatus
    };
    const columns = ['assignment_id', 'order_no', 'question_uid', ...bridgeOptionalColumns, 'resolution_status'];
    statements.push(env.DB.prepare(`
      INSERT OR IGNORE INTO class_exam_assignment_questions (${columns.join(', ')})
      VALUES (${columns.map(() => '?').join(', ')})
    `).bind(...columns.map(column => row[column] ?? null)));
  }

  if (statements.length) await env.DB.batch(statements);
  return { saved: statements.length };
}

function normalizeExamTitleKey(value) {
  return String(value || '').trim().replace(/\s+/g, ' ');
}

function buildAssignmentIdentityKey(row = {}) {
  const assignmentId = String(row.id || '').trim();
  if (assignmentId) return `ASSIGNMENT||${assignmentId}`;
  const classId = String(row.class_id || '').trim();
  const examDate = String(row.exam_date || '').trim();
  const packId = String(row.pack_id || '').trim();
  const packHash = String(row.pack_hash || '').trim();
  if (classId && examDate && packId && packHash) return `${classId}||${examDate}||PACK||${packId}||${packHash}`;
  const archiveFile = normalizeAssignmentArchiveFile(row.archive_file || '');
  if (classId && examDate && archiveFile) return `${classId}||${examDate}||${archiveFile}`;
  return `${classId}||${normalizeExamTitleKey(row.exam_title)}||${examDate}`;
}

function dedupeClassExamAssignments(rows = []) {
  const seen = new Set();
  const deduped = [];
  for (const row of rows || []) {
    const key = buildAssignmentIdentityKey(row);
    if (key && seen.has(key)) continue;
    if (key) seen.add(key);
    deduped.push(row);
  }
  return deduped;
}

function normalizeBoardGrade(value) {
  return String(value || '').replace(/\s+/g, '').trim();
}

function normalizeBoardDate(value) {
  const text = String(value || '').trim();
  return /^\d{4}-\d{2}-\d{2}$/.test(text) ? text : '';
}

function getBoardDateOffset(dateText, delta) {
  const base = normalizeBoardDate(dateText) || new Date(Date.now() + 9 * 60 * 60 * 1000).toISOString().slice(0, 10);
  const date = new Date(`${base}T00:00:00Z`);
  date.setUTCDate(date.getUTCDate() + delta);
  return date.toISOString().slice(0, 10);
}

function getPreviousMonthDate(dateText) {
  const date = new Date(`${dateText}T00:00:00Z`);
  const day = date.getUTCDate();
  date.setUTCDate(1);
  date.setUTCMonth(date.getUTCMonth() - 1);
  const lastDay = new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth() + 1, 0)).getUTCDate();
  date.setUTCDate(Math.min(day, lastDay));
  return date.toISOString().slice(0, 10);
}

function normalizeTargetScope(value) {
  const text = String(value || '').trim();
  return TARGET_SCOPE_VALUES.has(text) ? text : null;
}

function normalizeAnalysisStatus(value) {
  const text = String(value || '').trim();
  return ANALYSIS_STATUS_VALUES.has(text) ? text : 'none';
}

function normalizeWrongIds(values, questionCount) {
  const source = Array.isArray(values)
    ? values
    : (typeof values === 'string' ? values.split(/[\s,]+/) : []);
  return Array.from(new Set(source
    .map(v => String(v).trim())
    .filter(v => /^\d+$/.test(v))
    .map(v => parseInt(v, 10))
    .filter(v => v >= 1 && v <= questionCount)
    .sort((a, b) => a - b)
    .map(v => String(v))));
}

function stableJson(value) {
  if (Array.isArray(value)) return `[${value.map(stableJson).join(',')}]`;
  if (value && typeof value === 'object') {
    return `{${Object.keys(value).sort().map(key => `${JSON.stringify(key)}:${stableJson(value[key])}`).join(',')}}`;
  }
  return JSON.stringify(value ?? null);
}

function deterministicHash(input) {
  const text = stableJson(input);
  let hash = 2166136261;
  for (let i = 0; i < text.length; i++) {
    hash ^= text.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return `fnv1a_${(hash >>> 0).toString(16).padStart(8, '0')}`;
}

function buildResultHash(input) {
  return deterministicHash({
    student_id: input.student_id || null,
    class_id: input.class_id || null,
    exam_title: input.exam_title || '',
    exam_date: input.exam_date || '',
    archive_file: input.archive_file || '',
    question_count: Number(input.question_count || 0),
    score: Number(input.score || 0),
    wrong_ids: Array.isArray(input.wrong_ids) ? [...input.wrong_ids].sort((a, b) => Number(a) - Number(b)) : [],
    pack_id: input.pack_id || null,
    assignment_id: input.assignment_id || null
  });
}

function resolveNextAnalysisStatus(existingSession, nextResultHash) {
  const current = normalizeAnalysisStatus(existingSession?.analysis_status);
  const oldResultHash = normalizeOptionalText(existingSession?.result_hash);
  if (current === 'stale') return 'stale';
  if ((current === 'basic_ready' || current === 'premium_ready') && oldResultHash && nextResultHash && oldResultHash !== nextResultHash) {
    return 'stale';
  }
  return current || 'none';
}

async function getTableColumnSet(env, tableName) {
  let cache = columnCacheByEnv.get(env);
  if (!cache) {
    cache = {};
    columnCacheByEnv.set(env, cache);
  }
  if (cache[tableName]) return cache[tableName];
  if (!/^[a-zA-Z0-9_]+$/.test(tableName)) return new Set();
  try {
    const res = await env.DB.prepare(`PRAGMA table_info(${tableName})`).all();
    const set = new Set((res.results || []).map(row => row.name).filter(Boolean));
    cache[tableName] = set;
    return set;
  } catch (e) {
    console.warn('[assessment-meta] column check failed:', tableName, e);
    return new Set();
  }
}

async function hasClassExamAssignmentExclusions(env) {
  const columns = await getTableColumnSet(env, 'class_exam_assignment_exclusions');
  return columns.has('assignment_id') && columns.has('student_id');
}

async function hasClassExamAssignmentRecipients(env) {
  const columns = await getTableColumnSet(env, 'class_exam_assignment_recipients');
  return columns.has('assignment_id') && columns.has('student_id');
}

async function snapshotClassExamAssignmentRecipients(env, assignment) {
  if (!assignment?.id || !assignment?.class_id) return;
  if (!(await hasClassExamAssignmentRecipients(env))) {
    throw new Error('class exam assignment recipients table is unavailable');
  }
  await env.DB.prepare(`
    INSERT OR IGNORE INTO class_exam_assignment_recipients (assignment_id, student_id)
    SELECT ?, cs.student_id
    FROM class_students cs
    WHERE cs.class_id = ?
      AND NOT EXISTS (SELECT 1 FROM class_exam_assignment_recipients WHERE assignment_id = ?)
  `).bind(assignment.id, assignment.class_id, assignment.id).run();
}

async function isStudentExcludedFromAssignment(env, assignmentId, studentId) {
  if (!assignmentId || !studentId) return false;
  if (!(await hasClassExamAssignmentExclusions(env))) return false;
  try {
    const row = await env.DB.prepare(`
      SELECT 1
      FROM class_exam_assignment_exclusions
      WHERE assignment_id = ? AND student_id = ?
      LIMIT 1
    `).bind(assignmentId, studentId).first();
    return !!row;
  } catch (e) {
    console.warn('[assignment-exclusions] lookup failed:', e);
    return false;
  }
}

async function loadClassExamAssignmentById(env, assignmentId) {
  const id = normalizeOptionalText(assignmentId);
  if (!id) return null;
  try {
    return await env.DB.prepare('SELECT * FROM class_exam_assignments WHERE id = ? LIMIT 1').bind(id).first();
  } catch (e) {
    console.warn('[assignment-exclusions] assignment lookup failed:', e);
    return null;
  }
}

async function ensureClassExamAssignmentForExclusion(env, input) {
  const direct = await loadClassExamAssignmentById(env, input.assignment_id);
  if (direct?.id) return direct;

  const meta = await resolveExamAssignmentMeta(env, input);
  const resolved = await loadClassExamAssignmentById(env, meta.assignment_id);
  if (resolved?.id) return resolved;

  const classId = normalizeOptionalText(input.class_id);
  const examTitle = normalizeOptionalText(input.exam_title);
  const examDate = normalizeOptionalText(input.exam_date);
  if (!classId || !examTitle || !examDate) return null;

  const archiveFile = normalizeAssignmentArchiveFile(input.archive_file || '');
  const assignmentColumns = await getTableColumnSet(env, 'class_exam_assignments');
  const assignmentMetaColumns = pickExistingColumns(assignmentColumns, ASSIGNMENT_META_COLUMNS);
  const assignmentMeta = {
    pack_id: normalizeOptionalText(input.pack_id),
    grade_label: normalizeOptionalText(input.grade_label),
    pack_hash: normalizeOptionalText(input.pack_hash),
    assignment_batch_id: normalizeOptionalText(input.assignment_batch_id),
    target_scope: normalizeTargetScope(input.target_scope),
    subject: normalizeOptionalText(input.subject),
    pdf_qpp: normalizeAssignmentPdfQpp(input.pdf_qpp ?? input.qpp)
  };
  const assignmentId = crypto.randomUUID();
  const insertColumns = [
    'id', 'class_id', 'exam_title', 'exam_date', 'question_count', 'archive_file', 'source_type',
    ...assignmentMetaColumns,
    'created_at', 'updated_at'
  ];
  const insertValues = [assignmentId, classId, examTitle, examDate, input.question_count || 0, archiveFile, input.source_type || 'archive'];
  for (const col of assignmentMetaColumns) insertValues.push(assignmentMeta[col]);

  await env.DB.prepare(`
    INSERT INTO class_exam_assignments (${insertColumns.join(', ')})
    VALUES (${insertValues.map(() => '?').join(', ')}, DATETIME('now'), DATETIME('now'))
    ON CONFLICT(class_id, exam_title, exam_date, archive_file) DO UPDATE SET
      question_count = COALESCE(excluded.question_count, class_exam_assignments.question_count),
      source_type = COALESCE(excluded.source_type, class_exam_assignments.source_type),
      ${assignmentMetaColumns.map(col => `${col} = COALESCE(excluded.${col}, class_exam_assignments.${col})`).join(',\n      ')}${assignmentMetaColumns.length ? ',' : ''}
      updated_at = DATETIME('now')
  `).bind(...insertValues).run();

  const assignment = (await loadClassExamAssignmentById(env, assignmentId)) || (await resolveAssignmentRow(env, {
    class_id: classId,
    exam_title: examTitle,
    exam_date: examDate,
    archive_file: archiveFile
  }));
  await snapshotClassExamAssignmentRecipients(env, assignment);
  return assignment;
}

async function resolveAssignmentRow(env, input) {
  const meta = await resolveExamAssignmentMeta(env, input);
  return await loadClassExamAssignmentById(env, meta.assignment_id);
}

async function loadClassAssignmentExclusions(env, assignmentIds) {
  const ids = Array.from(new Set((assignmentIds || []).map(id => String(id || '').trim()).filter(Boolean)));
  if (!ids.length || !(await hasClassExamAssignmentExclusions(env))) return [];
  try {
    const rows = [];
    for (let offset = 0; offset < ids.length; offset += 100) {
      const batch = ids.slice(offset, offset + 100);
      const markers = batch.map(() => '?').join(',');
      const res = await env.DB.prepare(`
        SELECT assignment_id, student_id, reason
        FROM class_exam_assignment_exclusions
        WHERE assignment_id IN (${markers})
      `).bind(...batch).all();
      rows.push(...(res.results || []));
    }
    return rows;
  } catch (e) {
    console.warn('[assignment-exclusions] list failed:', e);
    return [];
  }
}

async function cleanupAssignmentIfNoTargets(env, assignment) {
  if (!assignment?.id || !assignment?.class_id) return false;
  if (assignment.archive2_write_key) return false;
  if (!(await hasClassExamAssignmentExclusions(env))) return false;

  try {
    if (await protectedGradeAssignments(env, [assignment.id])) return false;
    const recipientSnapshotExists = await hasClassExamAssignmentRecipients(env);
    const remainingTargets = await env.DB.prepare(`
      SELECT COUNT(*) AS count
      FROM ${recipientSnapshotExists ? 'class_exam_assignment_recipients ar' : 'class_students cs'}
      WHERE ${recipientSnapshotExists ? 'ar.assignment_id = ?' : 'cs.class_id = ?'}
        AND NOT EXISTS (
          SELECT 1
          FROM class_exam_assignment_exclusions ex
          WHERE ex.assignment_id = ? AND ex.student_id = ${recipientSnapshotExists ? 'ar.student_id' : 'cs.student_id'}
        )
    `).bind(recipientSnapshotExists ? assignment.id : assignment.class_id, assignment.id).first();
    if (Number(remainingTargets?.count || 0) > 0) return false;

    const sessionColumns = await getTableColumnSet(env, 'exam_sessions');
    let remainingSessions = null;
    if (sessionColumns.has('assignment_id')) {
      remainingSessions = await env.DB.prepare(`
        SELECT COUNT(*) AS count
        FROM exam_sessions
        WHERE assignment_id = ?
          AND student_id IN (
            SELECT student_id
            FROM ${recipientSnapshotExists ? 'class_exam_assignment_recipients' : 'class_students'}
            WHERE ${recipientSnapshotExists ? 'assignment_id = ?' : 'class_id = ?'}
          )
      `).bind(assignment.id, recipientSnapshotExists ? assignment.id : assignment.class_id).first();
    }

    if (!remainingSessions) {
      const archiveCandidates = getAssignmentArchiveCandidates(assignment.archive_file || '');
      remainingSessions = archiveCandidates.length
        ? await env.DB.prepare(`
          SELECT COUNT(*) AS count
          FROM exam_sessions
          WHERE exam_date = ?
            AND student_id IN (SELECT student_id FROM class_students WHERE class_id = ?)
            AND archive_file IN (${archiveCandidates.map(() => '?').join(',')})
        `).bind(assignment.exam_date, assignment.class_id, ...archiveCandidates).first()
        : await env.DB.prepare(`
          SELECT COUNT(*) AS count
          FROM exam_sessions
          WHERE exam_title = ?
            AND exam_date = ?
            AND student_id IN (SELECT student_id FROM class_students WHERE class_id = ?)
        `).bind(assignment.exam_title, assignment.exam_date, assignment.class_id).first();
    }
    if (Number(remainingSessions?.count || 0) > 0) return false;

    await env.DB.batch([
      env.DB.prepare('DELETE FROM class_exam_assignment_exclusions WHERE assignment_id = ?').bind(assignment.id),
      ...(recipientSnapshotExists ? [env.DB.prepare('DELETE FROM class_exam_assignment_recipients WHERE assignment_id = ?').bind(assignment.id)] : []),
      env.DB.prepare('DELETE FROM class_exam_assignments WHERE id = ?').bind(assignment.id)
    ]);
    return true;
  } catch (e) {
    console.warn('[assignment-exclusions] empty assignment cleanup failed:', e);
    return false;
  }
}

function pickExistingColumns(columnSet, candidates) {
  return candidates.filter(name => columnSet.has(name));
}

async function resolveExamAssignmentMeta(env, input) {
  const assignmentId = normalizeOptionalText(input.assignment_id);
  const payloadPackId = normalizeOptionalText(input.pack_id);

  try {
    if (assignmentId) {
      const row = await env.DB.prepare('SELECT * FROM class_exam_assignments WHERE id = ? LIMIT 1').bind(assignmentId).first();
      return { assignment_id: assignmentId, pack_id: payloadPackId || normalizeOptionalText(row?.pack_id) };
    }

    const classId = normalizeOptionalText(input.class_id);
    const examTitle = normalizeOptionalText(input.exam_title);
    const examDate = normalizeOptionalText(input.exam_date);
    const archiveFile = normalizeAssignmentArchiveFile(input.archive_file || '');
    if (!classId || !examDate || (!examTitle && !archiveFile)) {
      return { assignment_id: null, pack_id: payloadPackId };
    }

    let row = null;
    const archiveCandidates = getAssignmentArchiveCandidates(input.archive_file || archiveFile);
    if (archiveCandidates.length) {
      const markers = archiveCandidates.map(() => '?').join(',');
      row = await env.DB.prepare(`
        SELECT *
        FROM class_exam_assignments
        WHERE class_id = ?
          AND exam_date = ?
          AND archive_file IN (${markers})
        ORDER BY updated_at DESC
        LIMIT 1
      `).bind(classId, examDate, ...archiveCandidates).first();
    }

    if (!row && examTitle) {
      row = await env.DB.prepare(`
        SELECT *
        FROM class_exam_assignments
        WHERE class_id = ?
          AND exam_title = ?
          AND exam_date = ?
          AND archive_file = ?
        ORDER BY updated_at DESC
        LIMIT 1
      `).bind(classId, examTitle, examDate, archiveFile).first();
    }

    return {
      assignment_id: normalizeOptionalText(row?.id),
      pack_id: payloadPackId || normalizeOptionalText(row?.pack_id)
    };
  } catch (e) {
    console.warn('[assessment-meta] assignment lookup failed:', e);
    return { assignment_id: assignmentId, pack_id: payloadPackId };
  }
}

function buildExamSessionUpsert(env, sessionColumns, row) {
  const metaColumns = pickExistingColumns(sessionColumns, EXAM_SESSION_META_COLUMNS);
  const columns = [
    'id', 'student_id', 'exam_title', 'score', 'exam_date', 'question_count', 'class_id', 'archive_file',
    ...metaColumns,
    'updated_at'
  ];
  const values = [
    row.sessionId,
    row.studentId,
    row.examTitle,
    row.score,
    row.examDate,
    row.questionCount || 0,
    row.classId || null,
    row.archiveFile || null
  ];
  for (const col of metaColumns) {
    if (col === 'assignment_id') values.push(row.assignmentId || null);
    else if (col === 'pack_id') values.push(row.packId || null);
    else if (col === 'result_hash') values.push(row.resultHash || null);
    else if (col === 'analysis_status') values.push(normalizeAnalysisStatus(row.analysisStatus));
  }
  const updateSets = [
    'exam_title=excluded.exam_title',
    'score=excluded.score',
    'exam_date=excluded.exam_date',
    'question_count=excluded.question_count',
    'class_id=excluded.class_id',
    'archive_file=COALESCE(excluded.archive_file, exam_sessions.archive_file)'
  ];
  if (metaColumns.includes('assignment_id')) updateSets.push('assignment_id=COALESCE(excluded.assignment_id, exam_sessions.assignment_id)');
  if (metaColumns.includes('pack_id')) updateSets.push('pack_id=COALESCE(excluded.pack_id, exam_sessions.pack_id)');
  if (metaColumns.includes('result_hash')) updateSets.push('result_hash=excluded.result_hash');
  if (metaColumns.includes('analysis_status')) updateSets.push("analysis_status=COALESCE(excluded.analysis_status, exam_sessions.analysis_status, 'none')");
  updateSets.push('updated_at=excluded.updated_at');

  return env.DB.prepare(`
    INSERT INTO exam_sessions (${columns.join(', ')})
    VALUES (${values.map(() => '?').join(', ')}, DATETIME('now'))
    ON CONFLICT(id) DO UPDATE SET
      ${updateSets.join(',\n      ')}
  `).bind(...values);
}

async function loadExistingExamSession(env, sessionColumns, sessionId) {
  if (!sessionId || (!sessionColumns.has('result_hash') && !sessionColumns.has('analysis_status'))) return null;
  const columns = ['id'];
  if (sessionColumns.has('result_hash')) columns.push('result_hash');
  if (sessionColumns.has('analysis_status')) columns.push('analysis_status');
  try {
    return await env.DB.prepare(`SELECT ${columns.join(', ')} FROM exam_sessions WHERE id = ? LIMIT 1`).bind(sessionId).first();
  } catch (e) {
    console.warn('[assessment-meta] existing session lookup failed:', e);
    return null;
  }
}

function prepareExamSessionIdentityLookup(env, columns, input) {
  const studentId = normalizeOptionalText(input.student_id);
  const examTitle = normalizeOptionalText(input.exam_title);
  const examDate = normalizeOptionalText(input.exam_date);
  const archiveFile = normalizeAssignmentArchiveFile(input.archive_file || '');
  if (!studentId || !examDate) return null;

  const classId = normalizeOptionalText(input.class_id);
  const assignmentId = normalizeOptionalText(input.assignment_id);
  const archiveCandidates = getAssignmentArchiveCandidates(input.archive_file || archiveFile);
  const where = ['student_id = ?', 'exam_date = ?'];
  const values = [studentId, examDate];
  if (examTitle) {
    where.push("LOWER(TRIM(COALESCE(exam_title, ''))) = LOWER(TRIM(?))");
    values.push(examTitle);
  }
  if (archiveCandidates.length) {
    where.push(`archive_file IN (${archiveCandidates.map(() => '?').join(',')})`);
    values.push(...archiveCandidates);
  } else {
    where.push("TRIM(COALESCE(archive_file, '')) = ''");
  }
  if (classId) {
    where.push('(class_id = ? OR class_id IS NULL)');
    values.push(classId);
  }
  if (assignmentId && columns.has('assignment_id')) {
    where.push('assignment_id = ?');
    values.push(assignmentId);
  }

  return env.DB.prepare(`
    SELECT *
    FROM exam_sessions
    WHERE ${where.join(' AND ')}
    ORDER BY updated_at DESC, created_at DESC
    LIMIT 50
  `).bind(...values);
}

function selectExamSessionByIdentity(rows, count) {
  const questionCount = Math.max(0, Math.min(100, parseInt(count, 10) || 0));
  if (!rows.length) return null;

  const sameQuestionCount = questionCount
    ? rows.filter(row => Number(row.question_count || 0) === questionCount)
    : [];
  if (sameQuestionCount.length === 1) return sameQuestionCount[0];
  if (sameQuestionCount.length > 1) return { ambiguous: true };
  if (rows.length === 1) return rows[0];
  return { ambiguous: true };
}

async function findExistingExamSessionByIdentity(env, input = {}) {
  try {
    const columns = await getTableColumnSet(env, 'exam_sessions');
    const statement = prepareExamSessionIdentityLookup(env, columns, input);
    if (!statement) return null;
    const result = await statement.all();
    return selectExamSessionByIdentity(result.results || [], input.question_count);
  } catch (e) {
    console.warn('[exam-session-identity] existing session lookup failed:', e);
    return null;
  }
}

function sameAssignmentArchiveFile(left, right) {
  const leftCandidates = getAssignmentArchiveCandidates(left || '');
  const rightCandidates = getAssignmentArchiveCandidates(right || '');
  if (!leftCandidates.length || !rightCandidates.length) return leftCandidates.length === rightCandidates.length;
  return leftCandidates.some(value => rightCandidates.includes(value));
}

function examContextMatchesAssignment(input, assignment, existingSession = null) {
  const classId = normalizeOptionalText(input.class_id || existingSession?.class_id);
  const examTitle = normalizeExamTitleKey(input.exam_title);
  const examDate = normalizeOptionalText(input.exam_date);
  const questionCount = normalizeOptionalPositiveInteger(input.question_count);
  const archiveFile = input.archive_file || '';
  if (!assignment?.id || !classId || String(assignment.class_id || '') !== classId) return false;
  if (!examTitle || normalizeExamTitleKey(assignment.exam_title) !== examTitle) return false;
  if (!examDate || String(assignment.exam_date || '') !== examDate) return false;
  if (Number(assignment.question_count || 0) > 0 && Number(assignment.question_count) !== questionCount) return false;
  if (!sameAssignmentArchiveFile(archiveFile, assignment.archive_file || '')) return false;

  if (existingSession) {
    if (existingSession.class_id && String(existingSession.class_id) !== String(assignment.class_id)) return false;
    if (existingSession.exam_title && normalizeExamTitleKey(existingSession.exam_title) !== normalizeExamTitleKey(assignment.exam_title)) return false;
    if (existingSession.exam_date && String(existingSession.exam_date) !== String(assignment.exam_date)) return false;
    if (Number(existingSession.question_count || 0) > 0 && Number(assignment.question_count || 0) > 0 &&
      Number(existingSession.question_count) !== Number(assignment.question_count)) return false;
    if (!sameAssignmentArchiveFile(existingSession.archive_file || '', assignment.archive_file || '')) return false;
  }
  return true;
}

async function loadTeacherOmrSessionSelection(env, input, sessionId) {
  const id = normalizeOptionalText(sessionId);
  if (!id) return { session: null };
  const session = await env.DB.prepare('SELECT * FROM exam_sessions WHERE id = ? LIMIT 1').bind(id).first();
  return validateTeacherOmrSessionSelection(env, input, session);
}

async function validateTeacherOmrSessionSelection(env, input, session, bulkContext) {
  if (!session?.id) return { error: 'OMR_SESSION_NOT_FOUND', status: 404 };
  if (String(session.student_id || '') !== String(input.student_id || ''))
    return { error: 'OMR_SESSION_NOT_FOUND', status: 404 };

  const inputClassId = normalizeOptionalText(input.class_id);
  if (session.class_id && inputClassId && String(session.class_id) !== inputClassId)
    return { error: 'OMR_SESSION_CONTEXT_MISMATCH', status: 409 };

  const storedAssignmentId = normalizeOptionalText(session.assignment_id);
  const requestedAssignmentId = normalizeOptionalText(input.assignment_id);
  if (requestedAssignmentId && requestedAssignmentId !== storedAssignmentId)
    return { error: 'OMR_ASSIGNMENT_CONTEXT_MISMATCH', status: 409 };

  let assignment = null;
  if (storedAssignmentId) {
    const validation = await validateTeacherOmrAssignment(env, input, storedAssignmentId, session, bulkContext);
    if (validation.error) return validation;
    assignment = validation.assignment;
  }

  return { session, assignment };
}

async function validateTeacherOmrAssignment(env, input, assignmentId, existingSession = null, bulkContext) {
  const id = normalizeOptionalText(assignmentId);
  if (!id) return { assignment: null };
  const assignment = await (bulkContext ? bulkContext.loadAssignment(id) : loadClassExamAssignmentById(env, id));
  if (!examContextMatchesAssignment(input, assignment, existingSession))
    return { error: 'OMR_ASSIGNMENT_CONTEXT_MISMATCH', status: 409 };
  if (bulkContext) {
    const eligible = await bulkContext.loadEligibility(assignment);
    if (eligible.excluded.has(input.student_id))
      return { error: 'assignment excluded for student', status: 403 };
    const emptyLegacySnapshot = eligible.hasSnapshot && existingSession?.id && !eligible.recipients.size;
    if (!eligible.recipients.has(input.student_id) && !emptyLegacySnapshot)
      return { error: 'OMR_ASSIGNMENT_CONTEXT_MISMATCH', status: 409 };
    return { assignment };
  }
  if (await isStudentExcludedFromAssignment(env, id, input.student_id))
    return { error: 'assignment excluded for student', status: 403 };
  const hasRecipientSnapshot = await hasClassExamAssignmentRecipients(env);
  const recipient = hasRecipientSnapshot
    ? await env.DB.prepare(`
      SELECT 1 FROM class_exam_assignment_recipients
      WHERE assignment_id = ? AND student_id = ? LIMIT 1
    `).bind(id, input.student_id).first()
    : await env.DB.prepare(`
      SELECT 1 FROM class_students
      WHERE class_id = ? AND student_id = ? LIMIT 1
    `).bind(assignment.class_id, input.student_id).first();
  if (!recipient) {
    let emptyLegacySnapshot = false;
    if (hasRecipientSnapshot && existingSession?.id) {
      const count = await env.DB.prepare(`
        SELECT COUNT(*) AS count
        FROM class_exam_assignment_recipients
        WHERE assignment_id = ?
      `).bind(id).first();
      emptyLegacySnapshot = Number(count?.count || 0) === 0;
    }
    if (!emptyLegacySnapshot) return { error: 'OMR_ASSIGNMENT_CONTEXT_MISMATCH', status: 409 };
  }
  return { assignment };
}

function createBulkOmrAssignmentContext(env) {
  const assignments = new Map();
  const eligibility = new Map();
  const exclusions = new Map();
  const inferred = new Map();

  function loadExclusions(id) {
    if (!exclusions.has(id)) {
      exclusions.set(id, (async () => {
        if (!(await hasClassExamAssignmentExclusions(env))) return new Set();
        const { results } = await env.DB.prepare(
          'SELECT student_id FROM class_exam_assignment_exclusions WHERE assignment_id = ?'
        ).bind(id).all();
        return new Set(results.map(row => String(row.student_id)));
      })());
    }
    return exclusions.get(id);
  }

  return {
    loadExclusions,
    loadAssignment(id) {
      if (!assignments.has(id)) assignments.set(id, loadClassExamAssignmentById(env, id));
      return assignments.get(id);
    },
    loadEligibility(assignment) {
      if (!eligibility.has(assignment.id)) {
        eligibility.set(assignment.id, (async () => {
          const hasSnapshot = await hasClassExamAssignmentRecipients(env);
          const statement = hasSnapshot
            ? env.DB.prepare('SELECT student_id FROM class_exam_assignment_recipients WHERE assignment_id = ?').bind(assignment.id)
            : env.DB.prepare('SELECT student_id FROM class_students WHERE class_id = ?').bind(assignment.class_id);
          const [{ results }, excluded] = await Promise.all([statement.all(), loadExclusions(assignment.id)]);
          return { hasSnapshot, excluded, recipients: new Set(results.map(row => String(row.student_id))) };
        })());
      }
      return eligibility.get(assignment.id);
    },
    inferAssignment(classId, exam) {
      if (!inferred.has(classId)) inferred.set(classId, resolveExamAssignmentMeta(env, { ...exam, class_id: classId }));
      return inferred.get(classId);
    }
  };
}

const ASSIGNMENT_OPERATION_UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

async function loadClinicQuestionIdentityData(env, sessions = [], assignmentIdsOverride = null) {
  const rows = Array.isArray(sessions) ? sessions : [];
  const sessionIds = rows.map(row => row.id).filter(Boolean);
  const assignmentIds = Array.isArray(assignmentIdsOverride)
    ? Array.from(new Set(assignmentIdsOverride.map(value => String(value || '').trim()).filter(Boolean)))
    : Array.from(new Set(rows.map(row => row.grade_assignment_id || row.assignment_id).filter(Boolean)));
  const [loadedResultItems, assignmentQuestions] = await Promise.all([
    loadAssessmentResultItemSnapshots(env, sessionIds),
    loadAssignmentQuestionSnapshots(env, assignmentIds)
  ]);
  const activeQuestionCounts = new Map(rows.map(row => [String(row.id), Math.max(0, Number.parseInt(row.question_count, 10) || 0)]));
  const resultItems = loadedResultItems.filter(row =>
    Number(row.order_no) <= (activeQuestionCounts.get(String(row.session_id)) || 0));
  return { result_items: resultItems, assignment_questions: assignmentQuestions };
}

function normalizeAssignmentOperationRequestId(value) {
  const id = String(value || "").trim();
  if (!ASSIGNMENT_OPERATION_UUID.test(id))
    throw assignmentLifecycleError("operation_identity must be a UUID", 400);
  return id.toLowerCase();
}

async function performExcludeStudent(env, currentTeacher, { classId, studentId, examTitle, examDate, archiveFile, rawInput, operationIdentity }) {
  if (!classId || !studentId || !examTitle || !examDate) {
    return { success: false, student_id: studentId, error: 'class_id, student_id, exam_title, exam_date required', status: 400 };
  }
  if (!(await canAccessClass(currentTeacher, classId, env))) {
    return { success: false, student_id: studentId, error: 'Forbidden', status: 403 };
  }
  if (!(await canAccessStudent(currentTeacher, studentId, env))) {
    return { success: false, student_id: studentId, error: 'Forbidden', status: 403 };
  }
  if (!(await hasClassExamAssignmentExclusions(env))) {
    return { success: false, student_id: studentId, error: 'assignment exclusions table not available', status: 503 };
  }
  if (!(await hasAssignmentLifecycleEvents(env))) {
    return { success: false, student_id: studentId, error: 'Assignment lifecycle migration is required', status: 503 };
  }
  let requestId;
  try {
    requestId = normalizeAssignmentOperationRequestId(operationIdentity || rawInput?.operation_identity || crypto.randomUUID());
  } catch (error) {
    return { success: false, student_id: studentId, error: error.message, status: error.status || 400 };
  }

  const assignment = await ensureClassExamAssignmentForExclusion(env, {
    ...rawInput,
    class_id: classId,
    student_id: studentId,
    exam_title: examTitle,
    exam_date: examDate,
    archive_file: archiveFile
  });
  if (!assignment?.id) {
    return { success: false, student_id: studentId, error: 'assignment not found', status: 404 };
  }
  if (assignment.cancelled_at)
    return { success: false, student_id: studentId, assignment_id: assignment.id,
      error: 'cancelled Assignment cannot change recipients', status: 409 };
  if (String(assignment.class_id || '') !== classId) {
    return { success: false, student_id: studentId, error: 'assignment class mismatch', status: 400 };
  }

  const recipientSnapshotExists = await hasClassExamAssignmentRecipients(env);
  const member = await env.DB.prepare(recipientSnapshotExists ? `
    SELECT r.student_id,x.reason AS exclusion_reason
    FROM class_exam_assignment_recipients r
    LEFT JOIN class_exam_assignment_exclusions x ON x.assignment_id=r.assignment_id AND x.student_id=r.student_id
    WHERE r.assignment_id = ? AND r.student_id = ?
    LIMIT 1
  ` : `
    SELECT student_id,NULL AS exclusion_reason
    FROM class_students
    WHERE class_id = ? AND student_id = ?
    LIMIT 1
  `).bind(recipientSnapshotExists ? assignment.id : classId, studentId).first();
  if (!member || member.exclusion_reason === 'archive2_target') {
    return { success: false, student_id: studentId, error: 'student is not in class', status: 400 };
  }
  const event = {
    assignment_id: assignment.id,
    related_assignment_id: null,
    saved_paper_id: assignment.saved_paper_id || null,
    student_id: studentId,
    actor_teacher_id: currentTeacher.id,
    operation: 'EXCLUDE',
    operation_identity: assignmentOperationIdentity('EXCLUDE', assignment.id, requestId, studentId),
    metadata: { reason: 'manual' },
  };
  try {
    const prior = await existingAssignmentLifecycleEvent(env, event);
    if (prior) return {
      success: true,
      idempotent: true,
      student_id: studentId,
      assignment_id: assignment.id,
      historical_records_preserved: true,
    };
    await env.DB.batch([
      env.DB.prepare(`
        INSERT INTO class_exam_assignment_exclusions (assignment_id, student_id, reason)
        VALUES (?, ?, 'manual')
        ON CONFLICT(assignment_id, student_id) DO UPDATE SET reason = 'manual'
      `).bind(assignment.id, studentId),
      assignmentLifecycleEventStatement(env, event),
    ]);
  } catch (error) {
    return { success: false, student_id: studentId, assignment_id: assignment.id,
      error: error.message || 'Assignment exclusion failed', status: error.status || 500 };
  }
  return {
    success: true,
    idempotent: false,
    student_id: studentId,
    assignment_id: assignment.id,
    deleted_session: false,
    assignment_deleted: false,
    historical_records_preserved: true,
  };
}

const RECENT_SUBJECT_WHITESPACE_SQL = [
  "' '", "char(9)", "char(10)", "char(11)", "char(12)", "char(13)",
  "char(160)", "char(5760)", "char(8192)", "char(8193)", "char(8194)",
  "char(8195)", "char(8196)", "char(8197)", "char(8198)", "char(8199)",
  "char(8200)", "char(8201)", "char(8202)", "char(8232)", "char(8233)",
  "char(8239)", "char(8287)", "char(12288)", "char(65279)",
];

function normalizeRecentSubjectTerm(value) {
  return String(value || '')
    .normalize('NFC')
    .replace(/Ⅰ/g, 'I')
    .replace(/Ⅱ/g, 'II')
    .replace(/\s+/g, '')
    .toLowerCase();
}

function recentSubjectTermVariants(value) {
  const normalized = normalizeRecentSubjectTerm(value);
  return [...new Set([normalized, normalized.normalize('NFD')])];
}

function normalizeRecentSubjectSql(expression) {
  let normalized = `COALESCE(${expression}, '')`;
  for (const whitespace of RECENT_SUBJECT_WHITESPACE_SQL)
    normalized = `REPLACE(${normalized}, ${whitespace}, '')`;
  return `LOWER(REPLACE(REPLACE(${normalized}, 'Ⅰ', 'I'), 'Ⅱ', 'II'))`;
}

export async function handleExams(request, env, teacher, path, url) {
  const method = request.method;
  const resource = path[1];
  const id = path[2];

  if (resource === 'archive-saved-papers') {
    const currentTeacher = await requireTeacher(request, env, teacher);
    return handleArchiveSavedPapers(request, env, currentTeacher, path, url, {
      buildArchiveQuestionMetadata,
      buildArchiveMetadataHash,
    });
  }

  if (resource === 'exam-blueprints') {
    const currentTeacher = await requireTeacher(request, env, teacher);
    if (!currentTeacher) return jsonResponse({ error: 'Unauthorized' }, 401);

    if (method === 'POST') {
      const d = await request.json();
      if (!d.archive_file) return jsonResponse({ error: 'archive_file required' }, 400);
      if (!Array.isArray(d.items)) return jsonResponse({ error: 'items must be an array' }, 400);
      if (String(d.archive_file).startsWith('MIXED:archive2-')) {
        const frozen = await env.DB.prepare('SELECT * FROM class_exam_assignments WHERE archive_file = ? LIMIT 1').bind(d.archive_file).first();
        if (frozen?.archive2_write_key) return jsonResponse({ error: 'Archive 2.0 확정 문항 blueprint는 배부 snapshot과 함께 동결됩니다.' }, 409);
      }

      const blueprintColumns = await getTableColumnSet(env, 'exam_blueprints');
      const blueprintMetaColumns = pickExistingColumns(blueprintColumns, BLUEPRINT_META_COLUMNS);
      const blueprintArchiveMetadataColumns = pickExistingColumns(blueprintColumns, BLUEPRINT_ARCHIVE_METADATA_COLUMNS);
      const blueprintIdentityColumns = pickExistingColumns(blueprintColumns, BLUEPRINT_IDENTITY_COLUMNS);
      const blueprintHasMetadataJson = blueprintColumns.has('metadata_json');
      let canonicalBlueprintByItem = new Map();
      const priorBlueprintByQuestion = new Map();
      if (blueprintHasMetadataJson) {
        try {
          canonicalBlueprintByItem = await loadBlueprintCanonicalMetadata(env, d.items.map((item, index) => ({
            index,
            sourceFile: item.source_archive_file || d.archive_file,
            sourceQuestionUid: item.source_question_uid || item.sourceQuestionUid,
            sourceOrdinal: item.source_question_ordinal || item.sourceQuestionOrdinal,
            sourceQuestionNo: item.source_question_no ?? item.sourceQuestionNo ?? item.question_no,
          })));
        } catch (error) {
          console.warn('[exam-blueprints] current source Meta capture unavailable:', error?.message || error);
        }
        try {
          const prior = await env.DB.prepare(
            'SELECT * FROM exam_blueprints WHERE archive_file = ?',
          ).bind(d.archive_file).all();
          for (const row of prior.results || [])
            priorBlueprintByQuestion.set(String(row.question_no), row);
        } catch (error) {
          console.warn('[exam-blueprints] prior Meta snapshot lookup unavailable:', error?.message || error);
        }
      }
      const stmts = [];
      for (const [itemIndex, item] of d.items.entries()) {
        if (!item.question_no) continue;

        const src_archive_file = item.source_archive_file || d.archive_file;
        const src_question_no = item.source_question_no || item.question_no;
        const src_question_uid = normalizeOptionalText(item.source_question_uid || item.sourceQuestionUid);
        const src_question_ordinal = normalizeOptionalPositiveInteger(item.source_question_ordinal || item.sourceQuestionOrdinal);
        const archiveMetadata = {
          standardUnitKey: item.standard_unit_key || item.standardUnitKey,
          standardUnit: item.standard_unit || item.standardUnit,
          standardCourse: item.standard_course || item.standardCourse,
          subUnitKey: item.sub_unit_key || item.subUnitKey,
          conceptClusterKey: item.concept_cluster_key || item.conceptClusterKey || item.concept_key || item.conceptKey,
          typeKey: item.type_key || item.problem_type_key || item.typeKey || item.problemTypeKey,
          templateKey: item.template_key || item.templateKey,
          difficulty: item.difficulty || item.difficulty_bucket || item.difficultyBucket || item.level,
          tags: normalizeArchiveMetadataTags(item.tags),
          metadataRevision: item.metadata_revision || item.metadataRevision || ARCHIVE_METADATA_REVISION
        };
        const canonicalCapture = canonicalBlueprintByItem.get(itemIndex) || null;
        const suppliedUid = normalizeOptionalText(item.source_question_uid || item.sourceQuestionUid);
        const suppliedOrdinal = normalizeOptionalPositiveInteger(item.source_question_ordinal || item.sourceQuestionOrdinal);
        const canonicalRecord = canonicalCapture?.record || null;
        const canonicalIdentityVerified = Boolean(
          canonicalRecord && canonicalCapture.identityStatus === 'VERIFIED' && suppliedUid &&
          suppliedUid === String(canonicalRecord.questionUid || '') && suppliedOrdinal &&
          suppliedOrdinal === Number(canonicalRecord.sourceOrdinal),
        );
        const priorBlueprint = priorBlueprintByQuestion.get(String(item.question_no)) || null;
        let priorSnapshot = null;
        if (priorBlueprint?.metadata_json) {
          try { priorSnapshot = JSON.parse(String(priorBlueprint.metadata_json)); }
          catch {}
        }
        const priorIdentity = priorSnapshot?.sourceIdentity;
        const exactPriorIdentity = Boolean(
          priorSnapshot && !canonicalRecord && suppliedUid && suppliedOrdinal &&
          ['VERIFIED', 'LEGACY_INFERRED'].includes(String(priorIdentity?.status || '').toUpperCase()) &&
          normalizeSourceFileForQuestionUid(priorIdentity.sourceArchiveFile || priorIdentity.normalizedSourceFile) ===
            normalizeSourceFileForQuestionUid(src_archive_file) &&
          String(priorIdentity.sourceQuestionUid || '') === suppliedUid &&
          Number(priorIdentity.sourceQuestionOrdinal) === suppliedOrdinal &&
          (priorIdentity.sourceQuestionNo == null || src_question_no == null ||
            String(priorIdentity.sourceQuestionNo) === String(src_question_no))
        );
        const archiveMetadataHash = blueprintArchiveMetadataColumns.includes('metadata_hash')
          ? normalizeOptionalText(item.metadata_hash || item.metadataHash) || await buildArchiveMetadataHash(archiveMetadata)
          : null;
        const preservePriorMeta = exactPriorIdentity &&
          String(priorBlueprint.metadata_hash || '') === String(archiveMetadataHash || '') &&
          String(priorBlueprint.metadata_revision || '') === String(archiveMetadata.metadataRevision || '');
        const blueprintMetadataJson = blueprintHasMetadataJson
          ? await buildBlueprintMetadataSnapshot(item, {
              buildArchiveQuestionMetadata,
              buildArchiveMetadataHash,
            }, {
              priorSnapshot: preservePriorMeta ? priorSnapshot : null,
              preservePriorMeta,
              archiveMetadata,
              canonicalRecord,
              sourceIdentityStatus: preservePriorMeta
                ? priorSnapshot?.sourceIdentity?.status || 'UNRESOLVED'
                : canonicalIdentityVerified ? 'VERIFIED' : 'UNRESOLVED',
              sourceArchiveFile: src_archive_file,
              sourceQuestionUid: suppliedUid,
              sourceQuestionOrdinal: suppliedOrdinal,
              sourceQuestionNo: src_question_no,
              sourceFingerprint: canonicalRecord?.sourceFingerprint || null,
              projectionVersion: preservePriorMeta
                ? priorSnapshot?.sourceProjectionVersion || null
                : canonicalCapture?.projectionVersion || null,
              captureSource: preservePriorMeta
                ? 'PRIOR_META_RETAINED_WITHOUT_CURRENT_SOURCE_AUTHORITY'
                : canonicalRecord ? 'CANONICAL_SOURCE_AT_BLUEPRINT_WRITE' : 'BLUEPRINT_FIELDS_AT_WRITE',
              archiveMetadataSource: 'BLUEPRINT_POST_INPUT',
              authoredFidelity: preservePriorMeta ? 'PRIOR_CAPTURE' : 'AT_BLUEPRINT_WRITE',
              captureStatus: canonicalRecord ? 'CAPTURED' : 'PARTIAL',
            })
          : null;
        const columns = [
          'archive_file', 'question_no', 'source_archive_file', 'source_question_no',
          'standard_unit_key', 'standard_unit', 'standard_course', 'concept_cluster_key',
          ...blueprintIdentityColumns,
          ...blueprintMetaColumns,
          ...blueprintArchiveMetadataColumns,
          ...(blueprintHasMetadataJson ? ['metadata_json'] : []),
          'created_at', 'updated_at'
        ];
        const values = [
          d.archive_file, item.question_no, src_archive_file, src_question_no,
          item.standard_unit_key || null, item.standard_unit || null, item.standard_course || null, item.concept_cluster_key || null
        ];
        for (const col of blueprintIdentityColumns) {
          values.push(col === 'source_question_uid' ? src_question_uid : src_question_ordinal);
        }
        for (const col of blueprintMetaColumns) {
          if (col === 'assessment_pack_id') values.push(normalizeOptionalText(item.assessment_pack_id || d.assessment_pack_id));
          else if (col === 'type_key') values.push(normalizeOptionalText(archiveMetadata.typeKey));
          else if (col === 'difficulty') values.push(normalizeOptionalText(archiveMetadata.difficulty));
          else values.push(normalizeOptionalText(item[col]));
        }
        for (const col of blueprintArchiveMetadataColumns) {
          if (col === 'sub_unit_key') values.push(normalizeOptionalText(archiveMetadata.subUnitKey));
          else if (col === 'template_key') values.push(normalizeOptionalText(archiveMetadata.templateKey));
          else if (col === 'metadata_revision') values.push(normalizeOptionalText(archiveMetadata.metadataRevision));
          else if (col === 'metadata_hash') values.push(archiveMetadataHash);
        }
        if (blueprintHasMetadataJson) values.push(blueprintMetadataJson);
        const updateSets = [
          'source_archive_file=excluded.source_archive_file',
          'source_question_no=excluded.source_question_no',
          'standard_unit_key=excluded.standard_unit_key',
          'standard_unit=excluded.standard_unit',
          'standard_course=excluded.standard_course',
          'concept_cluster_key=excluded.concept_cluster_key',
          ...blueprintIdentityColumns.map(col => `${col}=excluded.${col}`),
          ...blueprintMetaColumns.map(col => `${col}=excluded.${col}`),
          ...blueprintArchiveMetadataColumns.map(col => `${col}=excluded.${col}`),
          ...(blueprintHasMetadataJson ? ['metadata_json=excluded.metadata_json'] : []),
          "updated_at=DATETIME('now')"
        ];

        stmts.push(env.DB.prepare(`
          INSERT INTO exam_blueprints (
            ${columns.join(', ')}
          ) VALUES (${values.map(() => '?').join(', ')}, DATETIME('now'), DATETIME('now'))
          ON CONFLICT(archive_file, question_no) DO UPDATE SET
            ${updateSets.join(',\n            ')}
        `).bind(...values));
      }

      if (stmts.length > 0) {
        await env.DB.batch(stmts);
      }
      return jsonResponse({ success: true, count: stmts.length });
    }

    if (method === 'GET') {
      const file = url.searchParams.get('file');
      if (!file) return jsonResponse({ error: 'file parameter required' }, 400);

      const res = await env.DB.prepare('SELECT * FROM exam_blueprints WHERE archive_file = ? ORDER BY question_no ASC').bind(file).all();
      return jsonResponse({ success: true, archive_file: file, items: res.results });
    }
  }

  if (resource === 'student-reports') {
    const currentTeacher = await requireTeacher(request, env, teacher);
    if (!currentTeacher) return jsonResponse({ error: 'Unauthorized' }, 401);

    if (method === 'GET') {
      const archiveFile = normalizeAssignmentArchiveFile(url.searchParams.get('archive_file') || url.searchParams.get('file') || '');
      if (!archiveFile) return jsonResponse({ error: 'archive_file required' }, 400);
      const rows = await env.DB.prepare(`
        SELECT *
        FROM exam_student_reports
        WHERE archive_file = ?
        ORDER BY student_id, report_type
      `).bind(archiveFile).all();
      return jsonResponse({ success: true, archive_file: archiveFile, rows: rows.results || [] });
    }

    if (method === 'POST') {
      const d = await request.json();
      const archiveFile = normalizeAssignmentArchiveFile(d.archive_file || d.file || '');
      const studentId = normalizeOptionalText(d.student_id || d.studentId);
      const reportType = normalizeOptionalText(d.report_type || d.reportType) || 'counsel';
      if (!archiveFile) return jsonResponse({ error: 'archive_file required' }, 400);
      if (!studentId) return jsonResponse({ error: 'student_id required' }, 400);
      const updatedBy = currentTeacher.id || currentTeacher.name || 'teacher';
      const hasFields = Object.prototype.hasOwnProperty.call(d, 'fields_json') || Object.prototype.hasOwnProperty.call(d, 'fieldsJson');
      const hasAi = Object.prototype.hasOwnProperty.call(d, 'ai_json') || Object.prototype.hasOwnProperty.call(d, 'aiJson');
      const fieldsJson = hasFields ? normalizeOptionalText(d.fields_json ?? d.fieldsJson) : null;
      const aiJson = hasAi ? normalizeOptionalText(d.ai_json ?? d.aiJson) : null;
      await env.DB.prepare(`
        INSERT INTO exam_student_reports (
          archive_file, student_id, session_id, report_type, fields_json, ai_json, updated_at, updated_by
        ) VALUES (?, ?, ?, ?, ?, ?, datetime('now'), ?)
        ON CONFLICT(archive_file, student_id, report_type) DO UPDATE SET
          session_id=COALESCE(excluded.session_id, exam_student_reports.session_id),
          fields_json=COALESCE(excluded.fields_json, exam_student_reports.fields_json),
          ai_json=COALESCE(excluded.ai_json, exam_student_reports.ai_json),
          updated_at=datetime('now'),
          updated_by=excluded.updated_by
      `).bind(
        archiveFile,
        studentId,
        normalizeOptionalText(d.session_id || d.sessionId),
        reportType,
        fieldsJson,
        aiJson,
        updatedBy
      ).run();
      return jsonResponse({ success: true, archive_file: archiveFile, student_id: studentId, report_type: reportType });
    }
  }

  if (resource === 'exam-analysis') {
    const currentTeacher = await requireTeacher(request, env, teacher);
    if (!currentTeacher) return jsonResponse({ error: 'Unauthorized' }, 401);

    if (method === 'GET') {
      const archiveFile = normalizeAssignmentArchiveFile(url.searchParams.get('archive_file') || url.searchParams.get('file') || '');
      if (!archiveFile) return jsonResponse({ error: 'archive_file required' }, 400);
      const reviews = await env.DB.prepare(`
        SELECT *
        FROM exam_question_reviews
        WHERE archive_file = ?
        ORDER BY CAST(question_no AS INTEGER), question_no
      `).bind(archiveFile).all();
      const meta = await env.DB.prepare('SELECT * FROM exam_analysis_meta WHERE archive_file = ?').bind(archiveFile).first();

      // 실시간 정답률: 저장된 정적 분석과 분리해, 응시 데이터(wrong_answers)에서 매 요청 집계한다.
      // 정답률(문항) = (응시자 수 - 그 문항 오답 수) / 응시자 수.
      const archiveCandidates = getAssignmentArchiveCandidates(archiveFile);
      const markers = archiveCandidates.map(() => '?').join(',');
      const examTables = await examReadTables(env.DB);
      const takersRow = await env.DB.prepare(
        `SELECT COUNT(*) AS takers${examTables.ready ? ", COUNT(CASE WHEN scoring_status='provisional' THEN 1 END) AS provisional_count" : ''} FROM ${examTables.sessions} WHERE archive_file IN (${markers})`
      ).bind(...archiveCandidates).first();
      const takers = Number(takersRow?.takers || 0);
      const wrongAgg = await env.DB.prepare(`
        SELECT wa.question_id AS question_no, COUNT(*) AS wrong
        FROM ${examTables.wrongs} wa
        JOIN ${examTables.sessions} es ON es.id = wa.session_id AND es.student_id = wa.student_id
        WHERE es.archive_file IN (${markers})
        GROUP BY wa.question_id
      `).bind(...archiveCandidates).all();
      const itemStats = new Map();
      if (examTables.ready) {
        const items = await env.DB.prepare(`
          SELECT i.order_no, SUM(i.result_status='unchecked') AS unchecked,
            SUM(i.result_status='partial') AS partial,
            SUM(i.earned_x100) AS earned_x100,
            SUM(CASE WHEN i.earned_x100 IS NOT NULL THEN i.cap_x100 END) AS graded_max_x100
          FROM ${examTables.items} i JOIN ${examTables.sessions} es ON es.id=i.session_id
          WHERE es.archive_file IN (${markers}) AND es.scoring_status IN ('complete','provisional')
          GROUP BY i.order_no
        `).bind(...archiveCandidates).all();
        for (const row of items.results || []) itemStats.set(String(row.order_no), row);
      }
      const wrongMap = {};
      (wrongAgg.results || []).forEach(r => { wrongMap[String(r.question_no)] = Number(r.wrong || 0); });

      // 문항 모집단: 블루프린트 ∪ 리뷰 ∪ 오답맵 (오답 0인 문항도 100%로 포함되게)
      const bp = await env.DB.prepare(
        `SELECT DISTINCT question_no FROM exam_blueprints WHERE archive_file IN (${markers})`
      ).bind(...archiveCandidates).all();
      const qnos = new Set();
      (bp.results || []).forEach(r => qnos.add(String(r.question_no)));
      (reviews.results || []).forEach(r => qnos.add(String(r.question_no)));
      Object.keys(wrongMap).forEach(q => qnos.add(String(q)));
      for (const q of itemStats.keys()) qnos.add(q);
      const questionStats = [...qnos]
        .sort((a, b) => (parseInt(a, 10) || 0) - (parseInt(b, 10) || 0))
        .map(q => {
          const stats = itemStats.get(q);
          const wrong = wrongMap[q] || 0;
          const graded = takers - (stats?.unchecked || 0);
          return {
            question_no: q, wrong_count: wrong,
            correct_rate: graded > 0 ? Math.round(100 * (graded - wrong) / graded) : null,
            ...(stats ? {
              graded_count: graded, unchecked_count: stats.unchecked, partial_count: stats.partial,
              earned_rate: stats.graded_max_x100 ? Math.round(10000 * stats.earned_x100 / stats.graded_max_x100) / 100 : null,
            } : {}),
          };
        });
      const statsMap = {};
      questionStats.forEach(s => { statsMap[s.question_no] = s; });
      const reviewsWithStats = (reviews.results || []).map(r => {
        const s = statsMap[String(r.question_no)] || {};
        return { ...r, wrong_count: s.wrong_count ?? null, correct_rate: s.correct_rate ?? null };
      });

      return jsonResponse({
        success: true,
        archive_file: archiveFile,
        takers,
        provisional_count: Number(takersRow?.provisional_count || 0),
        reviews: reviewsWithStats,
        question_stats: questionStats,
        meta: meta || null
      });
    }

    if (method === 'POST') {
      const d = await request.json();
      const archiveFile = normalizeAssignmentArchiveFile(d.archive_file || d.file || '');
      if (!archiveFile) return jsonResponse({ error: 'archive_file required' }, 400);
      const updatedBy = currentTeacher.id || currentTeacher.name || 'teacher';
      const stmts = [];

      const metaPatch = d.meta && typeof d.meta === 'object' ? d.meta : d;
      if (Object.prototype.hasOwnProperty.call(metaPatch, 'overview_text')) {
        stmts.push(env.DB.prepare(`
          INSERT INTO exam_analysis_meta (archive_file, overview_text, updated_at, updated_by)
          VALUES (?, ?, datetime('now'), ?)
          ON CONFLICT(archive_file) DO UPDATE SET
            overview_text=excluded.overview_text,
            updated_at=datetime('now'),
            updated_by=excluded.updated_by
        `).bind(archiveFile, normalizeOptionalText(metaPatch.overview_text), updatedBy));
      }

      const reviewColumns = await getTableColumnSet(env, 'exam_question_reviews');
      const reviewMetaColumns = pickExistingColumns(reviewColumns, QUESTION_REVIEW_META_COLUMNS);
      const reviewInsertColumns = ['archive_file', 'question_no', 'review_text', 'answer', ...reviewMetaColumns, 'updated_at', 'updated_by'];
      const reviewUpdateSets = [
        'review_text=excluded.review_text',
        'answer=excluded.answer',
        ...reviewMetaColumns.map(col => `${col}=excluded.${col}`),
        "updated_at=datetime('now')",
        'updated_by=excluded.updated_by'
      ];
      const reviewItems = Array.isArray(d.reviews) ? d.reviews : (d.question_no || d.questionNo ? [d] : []);
      for (const item of reviewItems) {
        const questionNo = String(item.question_no ?? item.questionNo ?? '').trim();
        if (!questionNo) continue;
        const reviewText = normalizeOptionalText(item.review_text ?? item.reviewText);
        const reviewMeta = extractQuestionReviewMeta(reviewText);
        const values = [
          archiveFile,
          questionNo,
          reviewText,
          normalizeOptionalText(item.answer),
          ...reviewMetaColumns.map(col => reviewMeta[col] ?? null),
          updatedBy
        ];
        stmts.push(env.DB.prepare(`
          INSERT INTO exam_question_reviews (${reviewInsertColumns.join(', ')})
          VALUES (?, ?, ?, ?, ${reviewMetaColumns.map(() => '?').join(', ')}${reviewMetaColumns.length ? ', ' : ''}datetime('now'), ?)
          ON CONFLICT(archive_file, question_no) DO UPDATE SET
            ${reviewUpdateSets.join(',\n            ')}
        `).bind(...values));
      }

      if (stmts.length) await env.DB.batch(stmts);
      return jsonResponse({ success: true, archive_file: archiveFile, count: stmts.length });
    }
  }

  if (resource === 'class-exam-assignments') {
    if (method === 'PATCH' && id && path[3] === 'student-visibility' && path.length === 4) {
      if (!isStaffUser(teacher)) return jsonResponse({ success: false, error: 'Forbidden' }, 403);
      const input = await readJsonBody(request);
      if (typeof input?.student_hidden !== 'boolean')
        return jsonResponse({ success: false, error: '학생 공개 상태를 확인해 주세요.' }, 400);
      const assignment = await env.DB.prepare(
        'SELECT class_id FROM class_exam_assignments WHERE id = ?',
      ).bind(id).first();
      if (!assignment) return jsonResponse({ success: false, error: '출제 내역을 찾을 수 없습니다.' }, 404);
      if (!(await canAccessClass(teacher, assignment.class_id, env)))
        return jsonResponse({ success: false, error: 'Forbidden' }, 403);
      const columns = await getTableColumnSet(env, 'class_exam_assignments');
      if (!columns.has('student_hidden') || !columns.has('cancelled_at') ||
          !(await hasClassExamAssignmentRecipients(env))) {
        return jsonResponse({ success: false, error: '학생 공개 설정을 준비 중입니다.' }, 503);
      }

      const updated = await env.DB.prepare(`
        UPDATE class_exam_assignments
        SET student_hidden = ?
        WHERE id = ? AND class_id = ? AND cancelled_at IS NULL
          AND EXISTS (SELECT 1 FROM class_exam_assignment_recipients WHERE assignment_id = ?)
          ${isAdminUser(teacher) ? '' : 'AND EXISTS (SELECT 1 FROM teacher_classes WHERE class_id = ? AND teacher_id = ?)'}
        RETURNING id, class_id, student_hidden
      `).bind(Number(input.student_hidden), id, assignment.class_id, id,
        ...(isAdminUser(teacher) ? [] : [assignment.class_id, teacher.id])).first();
      if (!updated)
        return jsonResponse({ success: false, error: '취소됐거나 출제 대상이 확인되지 않은 시험입니다.' }, 409);
      return jsonResponse({ success: true, assignment: updated });
    }

    if (method === 'GET' && id === 'student-visibility' && path.length === 3) {
      if (!isStaffUser(teacher)) return jsonResponse({ success: false, error: 'Forbidden' }, 403);
      const classId = normalizeOptionalText(url.searchParams.get('class'));
      if (!classId) return jsonResponse({ success: false, error: 'class required' }, 400);
      if (!(await canAccessClass(teacher, classId, env))) return jsonResponse({ success: false, error: 'Forbidden' }, 403);
      const columns = await getTableColumnSet(env, 'class_exam_assignments');
      if (!columns.has('student_hidden') || !columns.has('cancelled_at') || !(await hasClassExamAssignmentRecipients(env)))
        return jsonResponse({ success: true, assignments: [] });

      // Read the head of each indexed list instead of sorting the class's entire history.
      const { results } = await env.DB.prepare(`
        WITH hidden AS (
          SELECT a.id, a.class_id, a.exam_title, a.created_at, a.student_hidden
          FROM class_exam_assignments a
          WHERE a.class_id = ?1 AND a.cancelled_at IS NULL AND a.student_hidden = 1
            AND EXISTS (SELECT 1 FROM class_exam_assignment_recipients r WHERE r.assignment_id = a.id)
          ORDER BY a.created_at DESC LIMIT 3
        ), published_today AS (
          SELECT a.id, a.class_id, a.exam_title, a.created_at, a.student_hidden
          FROM class_exam_assignments a
          WHERE a.class_id = ?1 AND a.cancelled_at IS NULL AND a.student_hidden = 0
            AND a.created_at >= datetime('now','+9 hours','start of day','-9 hours')
            AND datetime(a.created_at) >= datetime('now','+9 hours','start of day','-9 hours')
            AND EXISTS (SELECT 1 FROM class_exam_assignment_recipients r WHERE r.assignment_id = a.id)
          ORDER BY a.created_at DESC LIMIT 3
        )
        SELECT id, class_id, exam_title, created_at, student_hidden
        FROM (SELECT * FROM hidden UNION ALL SELECT * FROM published_today)
        ORDER BY datetime(created_at) DESC, id DESC LIMIT 3
      `).bind(classId).all();
      return jsonResponse({ success: true, assignments: results || [] });
    }

    if(method==='POST'&&!id){
      if(request.headers.get('X-Archive2-Contract')==='archive2-v1'){
        const currentTeacher=await requireTeacher(request,env,teacher);
        if(!currentTeacher)return jsonResponse({error:'Unauthorized'},401);
        return handleArchive2(request,env,currentTeacher,'original',{buildArchiveQuestionMetadata,buildArchiveMetadataHash});
      }
    }
    if (id === 'studio' || id === 'question-history') {
      const currentTeacher = await requireTeacher(request, env, teacher);
      if (!currentTeacher) return jsonResponse({ error: 'Unauthorized' }, 401);
      return handleArchive2(request, env, currentTeacher, id, { buildArchiveQuestionMetadata, buildArchiveMetadataHash });
    }
    if (method === 'GET' && id && path[3] === 'output') {
      const currentTeacher = await requireTeacher(request, env, teacher);
      if (!currentTeacher) return jsonResponse({ error: 'Unauthorized' }, 401);
      const assignment = await loadClassExamAssignmentById(env, id);
      if (!assignment) return jsonResponse({ error: '출제 내역을 찾을 수 없습니다.' }, 404);
      if (!(await canReadAssignmentSnapshot(currentTeacher, assignment.class_id, env)))
        return jsonResponse({ error: 'Forbidden' }, 403);
      const mode = String(url.searchParams.get('mode') || 'exam');
      if (!['exam', 'sol', 'ans'].includes(mode))
        return jsonResponse({ error: 'invalid output mode' }, 400);
      if (isRestrictedAnswerAssignment(assignment))
        return jsonResponse({ success: false, code: 'RESTRICTED_OUTPUT_UNAVAILABLE',
          error: '숨김 출제의 학생용 자료는 전용 학생 화면에서 볼 수 있습니다.' }, 409);
      let snapshot;
      try {
        snapshot = JSON.parse(String(assignment.mixed_payload_json || 'null'));
      } catch {
        return jsonResponse({ error: '출제 snapshot을 읽을 수 없습니다.' }, 409);
      }
      if (!Array.isArray(snapshot?.questions) || !snapshot.questions.length || !snapshot.meta)
        return jsonResponse({ error: '이 출제에는 다시 열 수 있는 immutable snapshot이 없습니다.' }, 409);
      if (Number(assignment.question_count) !== snapshot.questions.length)
        return jsonResponse({ error: '출제 snapshot 문항 수가 일치하지 않습니다.' }, 409);
      const qpp = Number(snapshot.meta.qpp || assignment.pdf_qpp || 4);
      if (!outputContract.supportsQpp(qpp, snapshot.meta.sourceKind))
        return jsonResponse({ error: '출력 snapshot 쪽당 문항 수가 올바르지 않습니다.' }, 409);
      const createdAt = Date.now();
      let envelope;
      try {
        envelope = await outputContract.createOutputEnvelope({
          sourceKind: 'assignment',
          sourceId: String(assignment.archive_file || assignment.id),
          assignmentId: String(assignment.id),
          ...(assignment.saved_paper_id ? { paperId: String(assignment.saved_paper_id) } : {}),
          mode,
          questionCount: snapshot.questions.length,
          questionUids: snapshot.meta.questionUids || snapshot.questions.map(question =>
            question?.questionUid || question?.source_question_uid || question?._sourceQuestionUid || null
          ),
          meta: { ...snapshot.meta, qpp },
          questions: snapshot.questions,
          createdAt,
          expiresAt: createdAt + outputContract.DEFAULT_TTL_MS,
        }, crypto);
        await outputContract.validateOutputEnvelope(envelope, {
          outputRequestId: envelope.outputRequestId,
          ownerId: envelope.ownerId,
          mode,
          now: createdAt,
        }, crypto);
      } catch (error) {
        return jsonResponse({ error: error?.message || '출력 envelope 검증에 실패했습니다.' }, 409);
      }
      return jsonResponse({ success: true, envelope });
    }
    if(method==='GET'&&id&&path[3]==='status'){
      const currentTeacher=await requireTeacher(request,env,teacher);
      if(!currentTeacher)return jsonResponse({error:'Unauthorized'},401);
      const assignment=await loadClassExamAssignmentById(env,id);
      if(!assignment)return jsonResponse({error:'출제 내역을 찾을 수 없습니다.'},404);
      if(!(await canAccessClass(currentTeacher,assignment.class_id,env)))return jsonResponse({error:'Forbidden'},403);
      if (isRestrictedAnswerAssignment(assignment)) {
        const release = await releaseScope(env, assignment.id).catch(() => null);
        assignment.answer_visibility = release?.released_at ? 'released' : 'withheld';
      }
      const paper = await gradingPaper(env, assignment);
      const examTables = await examReadTables(env.DB);
      const students=(await env.DB.prepare(`SELECT r.student_id,s.name,x.reason AS exclusion_reason,CASE WHEN x.student_id IS NULL THEN 0 ELSE 1 END excluded,
        (SELECT e.id FROM ${examTables.sessions} e
          WHERE e.student_id=r.student_id AND e.${examTables.assignment}=r.assignment_id ORDER BY e.updated_at DESC, e.id DESC LIMIT 1) session_id
        FROM class_exam_assignment_recipients r JOIN students s ON s.id=r.student_id
        LEFT JOIN class_exam_assignment_exclusions x ON x.assignment_id=r.assignment_id AND x.student_id=r.student_id
        WHERE r.assignment_id=? ORDER BY s.name`).bind(id).all()).results;
      if (paper && !paper.schemaRequired) {
        const allowed = [];
        for (let i = 0; i < students.length; i += 80) {
          const chunk = await canAccessStudentsBatch(currentTeacher, students.slice(i, i + 80).map(row => row.student_id), env);
          allowed.push(...chunk);
        }
        const currents = new Map((await loadGradingCurrents(env.DB, id, allowed)).map(row => [row.student_id, gradeCurrent(row)]));
        const resync = await env.DB.prepare(`SELECT COUNT(*)>0 AS points_updated,
          MAX(CASE WHEN from_v IS NOT NULL AND to_v=? AND json_extract(manifest,'$.after_epoch')=? THEN id END) AS rollback_job_id
          FROM exam_grade_job WHERE a=? AND kind='resync' AND state='applied'`).bind(paper.active_v, paper.epoch, id).first();
        return jsonResponse({ success: true, assignment, grading: { ...paper, file: await gradeSourceFile(env.DB, assignment, paper) },
          rollback_job_id: !assignment.cancelled_at && students.length === allowed.length ? resync.rollback_job_id : null,
          points_updated: Boolean(resync.points_updated),
          rubric: await loadGradingLines(env.DB, id, paper.active_v), students: students.map(row => {
            const current = currents.get(row.student_id);
            return current ? { ...row, grading: current }
              : { ...row, session_id: null };
          }),
        });
      }

      const response = jsonResponse({success:true,assignment,students});
      if (isRestrictedAnswerAssignment(assignment)) response.headers.set('Cache-Control','no-store');
      return response;
    }
    if ((method === 'GET' || method === 'POST') && id && path[3] === 'pdf') {
      const currentTeacher = await requireTeacher(request, env, teacher);
      if (!currentTeacher) return jsonResponse({ error: 'Unauthorized' }, 401);
      const assignment = await loadClassExamAssignmentById(env, id);
      if (!assignment) return jsonResponse({ success: false, error: 'assignment not found' }, 404);
      if (!(await canAccessClass(currentTeacher, assignment.class_id, env))) {
        return jsonResponse({ error: 'Forbidden' }, 403);
      }
      if (isRestrictedAnswerAssignment(assignment))
        return jsonResponse({ success: false, code: 'RESTRICTED_PDF_UNAVAILABLE',
          error: '숨김 출제는 학생 화면에서 문제지를 열 수 있습니다. 기존 PDF는 사용하지 않습니다.' }, 409);
      if (method === 'POST') {
        const refreshed = await ensureAssignmentPdf(env, assignment, { force: true });
        return jsonResponse({ success: true, assignment: refreshed });
      }
      // 출제 뒤 시험지 문항이 고쳐졌으면 고쳐진 내용으로 새로 만들어 준다(못 만들면 저장된 PDF 그대로).
      return createAssignmentPdfDownloadResponse(env, await refreshAssignmentPdfIfStale(env, assignment));
    }

    if (method === 'POST' && id === 'exclude-student') {
      const currentTeacher = await requireTeacher(request, env, teacher);
      if (!currentTeacher) return jsonResponse({ error: 'Unauthorized' }, 401);

      const d = await request.json();
      const result = await performExcludeStudent(env, currentTeacher, {
        classId: normalizeOptionalText(d.class_id),
        studentId: normalizeOptionalText(d.student_id),
        examTitle: normalizeOptionalText(d.exam_title),
        examDate: normalizeOptionalText(d.exam_date),
        archiveFile: normalizeAssignmentArchiveFile(d.archive_file || ''),
        rawInput: d
      });
      const { status, ...body } = result;
      return jsonResponse(body, result.success ? 200 : (status || 400));
    }

    if (method === 'POST' && id === 'restore-student') {
      const currentTeacher = await requireTeacher(request, env, teacher);
      if (!currentTeacher) return jsonResponse({ error: 'Unauthorized' }, 401);
      const d = await request.json();
      const assignmentId = normalizeOptionalText(d.assignment_id);
      const studentId = normalizeOptionalText(d.student_id);
      let requestId;
      try {
        requestId = normalizeAssignmentOperationRequestId(d.operation_identity);
      } catch (error) {
        return jsonResponse({ success: false, error: error.message }, error.status || 400);
      }
      if (!assignmentId || !studentId)
        return jsonResponse({ success: false, error: 'assignment_id and student_id required' }, 400);
      const assignment = await loadClassExamAssignmentById(env, assignmentId);
      if (!assignment) return jsonResponse({ success: false, error: 'assignment not found' }, 404);
      if (!(await canAccessClass(currentTeacher, assignment.class_id, env)) ||
          !(await canAccessStudent(currentTeacher, studentId, env)))
        return jsonResponse({ error: 'Forbidden' }, 403);
      if (assignment.cancelled_at)
        return jsonResponse({ success: false, restored: false, cancelled: true,
          error: 'cancelled Assignment cannot restore student visibility' }, 409);
      if (!(await hasClassExamAssignmentExclusions(env)) || !(await hasAssignmentLifecycleEvents(env)))
        return jsonResponse({ success: false, error: 'Assignment lifecycle migration is required' }, 503);
      const recipientSnapshotExists = await hasClassExamAssignmentRecipients(env);
      const member = await env.DB.prepare(recipientSnapshotExists ? `
        SELECT r.student_id,x.reason AS exclusion_reason
        FROM class_exam_assignment_recipients r
        LEFT JOIN class_exam_assignment_exclusions x ON x.assignment_id=r.assignment_id AND x.student_id=r.student_id
        WHERE r.assignment_id=? AND r.student_id=? LIMIT 1
      ` : `
        SELECT student_id,NULL AS exclusion_reason FROM class_students
        WHERE class_id=? AND student_id=? LIMIT 1
      `).bind(recipientSnapshotExists ? assignment.id : assignment.class_id, studentId).first();
      if (!member || member.exclusion_reason === 'archive2_target')
        return jsonResponse({ success: false, error: 'student is not an Assignment recipient' }, 409);
      const event = {
        assignment_id: assignment.id,
        related_assignment_id: null,
        saved_paper_id: assignment.saved_paper_id || null,
        student_id: studentId,
        actor_teacher_id: currentTeacher.id,
        operation: 'RESTORE',
        operation_identity: assignmentOperationIdentity('RESTORE', assignment.id, requestId, studentId),
        metadata: {},
      };
      try {
        const prior = await existingAssignmentLifecycleEvent(env, event);
        if (prior) return jsonResponse({ success: true, restored: true, idempotent: true, assignment_id: assignment.id });
        const excluded = await env.DB.prepare(
          "SELECT 1 FROM class_exam_assignment_exclusions WHERE assignment_id=? AND student_id=? AND reason='manual' LIMIT 1",
        ).bind(assignment.id, studentId).first();
        if (!excluded) return jsonResponse({ success: true, restored: false, already_active: true, assignment_id: assignment.id });
        await env.DB.batch([
          env.DB.prepare(
            "DELETE FROM class_exam_assignment_exclusions WHERE assignment_id=? AND student_id=? AND reason='manual'",
          ).bind(assignment.id, studentId),
          assignmentLifecycleEventStatement(env, event),
        ]);
        return jsonResponse({ success: true, restored: true, idempotent: false, assignment_id: assignment.id,
          historical_records_preserved: true });
      } catch (error) {
        return jsonResponse({ success: false, error: error.message || 'Assignment restore failed' }, error.status || 500);
      }
    }

    if (method === 'POST' && id && path[3] === 'cancel') {
      const currentTeacher = await requireTeacher(request, env, teacher);
      if (!currentTeacher) return jsonResponse({ error: 'Unauthorized' }, 401);
      const d = await request.json();
      try {
        normalizeAssignmentOperationRequestId(d.operation_identity);
      } catch (error) {
        return jsonResponse({ success: false, error: error.message }, error.status || 400);
      }
      const assignment = await loadClassExamAssignmentById(env, id);
      if (!assignment) return jsonResponse({ success: false, error: 'assignment not found' }, 404);
      if (!(await canAccessClass(currentTeacher, assignment.class_id, env)))
        return jsonResponse({ error: 'Forbidden' }, 403);
      // 2026-11-11: 취소는 보관함 저장본 출제뿐 아니라 모든 출제(학교 기출 원본, 단원별·즉석 문제지)에 쓴다.
      // Archive 2.0 확정 배부는 삭제할 수 없어(아래 by-exam DELETE가 409) 잘못 낸 건을 멈출 길이 취소뿐이기 때문이다.
      // 취소는 행을 지우지 않고 cancelled_at만 남긴다: 제출 기록과 snapshot은 그대로다.
      if (!(await getTableColumnSet(env, 'class_exam_assignments')).has('cancelled_at') ||
          !(await hasAssignmentLifecycleEvents(env)))
        return jsonResponse({ success: false, error: 'Assignment lifecycle migration is required' }, 503);
      if (assignment.cancelled_at)
        return jsonResponse({ success: true, cancelled: true, idempotent: true, assignment });
      const event = {
        assignment_id: assignment.id,
        related_assignment_id: null,
        saved_paper_id: assignment.saved_paper_id || null,
        student_id: null,
        actor_teacher_id: currentTeacher.id,
        operation: 'CANCEL',
        operation_identity: assignmentOperationIdentity('CANCEL', assignment.id),
        metadata: {},
      };
      try {
        const prior = await existingAssignmentLifecycleEvent(env, event);
        if (!prior) await env.DB.batch([
          env.DB.prepare(
            "UPDATE class_exam_assignments SET cancelled_at=? WHERE id=? AND cancelled_at IS NULL",
          ).bind(new Date().toISOString(), assignment.id),
          assignmentLifecycleEventStatement(env, event),
        ]);
        const updated = await loadClassExamAssignmentById(env, assignment.id);
        return jsonResponse({ success: true, cancelled: Boolean(updated?.cancelled_at),
          idempotent: Boolean(prior), assignment: updated, historical_records_preserved: true });
      } catch (error) {
        return jsonResponse({ success: false, error: error.message || 'Assignment cancel failed' }, error.status || 500);
      }
    }

    if (method === 'POST' && id === 'exclude-students') {
      const currentTeacher = await requireTeacher(request, env, teacher);
      if (!currentTeacher) return jsonResponse({ error: 'Unauthorized' }, 401);

      const d = await request.json();
      const classId = normalizeOptionalText(d.class_id);
      const examTitle = normalizeOptionalText(d.exam_title);
      const examDate = normalizeOptionalText(d.exam_date);
      const archiveFile = normalizeAssignmentArchiveFile(d.archive_file || '');
      const studentIds = Array.from(new Set(
        (Array.isArray(d.student_ids) ? d.student_ids : [])
          .map(v => normalizeOptionalText(v))
          .filter(Boolean)
      ));

      if (!classId || !examTitle || !examDate || !studentIds.length) {
        return jsonResponse({ success: false, error: 'class_id, student_ids, exam_title, exam_date required' }, 400);
      }
      if (studentIds.length > 200) {
        return jsonResponse({ success: false, error: 'too many students in one request (max 200)' }, 400);
      }
      const operationIdentity = normalizeOptionalText(d.operation_identity) || crypto.randomUUID();

      const results = [];
      for (const studentId of studentIds) {
        results.push(await performExcludeStudent(env, currentTeacher, {
          classId, studentId, examTitle, examDate, archiveFile, rawInput: d, operationIdentity
        }));
      }

      return jsonResponse({
        success: results.every(r => r.success),
        results: results.map(({ status, ...rest }) => rest)
      });
    }

    if (method === 'GET' && id === 'roster') {
      const currentTeacher = await requireTeacher(request, env, teacher);
      if (!currentTeacher) return jsonResponse({ error: 'Unauthorized' }, 401);

      const classId = normalizeOptionalText(url.searchParams.get('class_id'));
      if (!classId) return jsonResponse({ success: false, error: 'class_id required' }, 400);
      if (!(await canAccessClass(currentTeacher, classId, env))) {
        return jsonResponse({ error: 'Forbidden' }, 403);
      }

      const examTitle = normalizeOptionalText(url.searchParams.get('exam_title')) || '';
      const examDate = normalizeOptionalText(url.searchParams.get('exam_date')) || '';
      const anchorDate = examDate || getBoardDateOffset('', 0);
      const absentFrom = getBoardDateOffset(anchorDate, -7);
      const examTables = await examReadTables(env.DB);

      const res = await env.DB.prepare(`
        SELECT s.id, s.name, s.school_name,
          EXISTS(
            SELECT 1 FROM attendance a
            WHERE a.student_id = s.id AND a.status = '결석' AND a.date BETWEEN ? AND ?
          ) AS recently_absent,
          EXISTS(
            SELECT 1 FROM ${examTables.sessions} es
            WHERE es.student_id = s.id AND es.exam_title = ? AND es.exam_date = ?
              ${examTables.ready ? 'AND (es.class_id IS NULL OR es.class_id = ?)' : ''}
          ) AS already_submitted
        FROM students s
        WHERE s.id IN (SELECT student_id FROM class_students WHERE class_id = ?)
          AND s.status = '재원'
        ORDER BY s.name COLLATE NOCASE
      `).bind(absentFrom, anchorDate, examTitle, examDate, ...(examTables.ready ? [classId] : []), classId).all();

      const students = (res.results || []).map(r => ({
        id: r.id,
        name: r.name,
        school_name: r.school_name,
        recently_absent: !!r.recently_absent,
        already_submitted: !!r.already_submitted
      }));

      return jsonResponse({ success: true, class_id: classId, students });
    }

    // 이 학생(들) 또는 이 반에 이미 준 문항 UID 목록(읽기 전용). 단원별 기출이 "이미 준 문항 빼고 뽑기"에 쓴다.
    // 쿼리: student_ids=a,b,c (최대 200) 또는 class_id=…, 선택 from=YYYY-MM-DD(그 출제일부터).
    if (method === 'GET' && id === 'given-questions') {
      const currentTeacher = await requireTeacher(request, env, teacher);
      if (!currentTeacher) return jsonResponse({ error: 'Unauthorized' }, 401);

      const classId = normalizeOptionalText(url.searchParams.get('class_id'));
      const studentIds = [...new Set(String(url.searchParams.get('student_ids') || '')
        .split(',').map(value => value.trim()).filter(Boolean))];
      if (!classId === !studentIds.length) {
        return jsonResponse({ success: false, error: 'class_id or student_ids required (one of them)' }, 400);
      }
      if (studentIds.length > 200) {
        return jsonResponse({ success: false, error: 'too many students (max 200)' }, 400);
      }
      try {
        if (classId) {
          if (!(await canAccessClass(currentTeacher, classId, env))) return jsonResponse({ error: 'Forbidden' }, 403);
        } else {
          await requireStudentAccess(currentTeacher, studentIds, env);
        }
        const from = normalizeBoardDate(url.searchParams.get('from')) || '';
        return jsonResponse({
          success: true,
          ...(await loadGivenQuestionUids(env, { studentIds, classId: classId || '', from,
            withAttempts: url.searchParams.get('attempts') === '1',
            teacherId: isAdminUser(currentTeacher) ? null : currentTeacher.id })),
        });
      } catch (error) {
        return jsonResponse({ success: false, error: error.message || 'given questions lookup failed' }, error.status || 500);
      }
    }

    if (method === 'GET' && id === 'board') {
      const currentTeacher = await requireTeacher(request, env, teacher);
      if (!currentTeacher) return jsonResponse({ error: 'Unauthorized' }, 401);

      const grade = normalizeBoardGrade(url.searchParams.get('grade') || '');
      if (!grade) return jsonResponse({ success: false, error: 'grade required' }, 400);

      const to = normalizeBoardDate(url.searchParams.get('to')) || getBoardDateOffset('', 0);
      const from = normalizeBoardDate(url.searchParams.get('from')) || getBoardDateOffset(to, -30);
      const mineKey = normalizeBoardGrade(currentTeacher.name || '');
      const assignmentColumns = await getTableColumnSet(env, 'class_exam_assignments');
      const classColumns = await getTableColumnSet(env, 'classes');
      const activeClassFilter = classColumns.has('is_active')
        ? '(c.is_active != 0 OR c.is_active IS NULL)'
        : '1 = 1';
      const assignmentProjection = [
        'a.id', 'a.class_id', 'a.exam_title', 'a.exam_date', 'a.question_count',
        'a.archive_file',
        assignmentColumns.has('source_type') ? 'a.source_type' : "'archive' AS source_type",
        assignmentColumns.has('teacher_name') ? 'a.teacher_name' : 'NULL AS teacher_name',
        assignmentColumns.has('pdf_status') ? 'a.pdf_status' : 'NULL AS pdf_status',
        assignmentColumns.has('pdf_qpp') ? 'a.pdf_qpp' : 'NULL AS pdf_qpp',
        assignmentColumns.has('saved_paper_id') ? 'a.saved_paper_id' : 'NULL AS saved_paper_id',
        assignmentColumns.has('archive2_snapshot_hash') ? 'a.archive2_snapshot_hash' : 'NULL AS archive2_snapshot_hash',
        assignmentColumns.has('archive2_write_key') ? 'a.archive2_write_key' : 'NULL AS archive2_write_key',
        assignmentColumns.has('mixed_payload_json')
          ? "CASE WHEN COALESCE(a.mixed_payload_json, '') != '' THEN 1 ELSE 0 END AS has_mixed_payload"
          : '0 AS has_mixed_payload',
      ];

      const res = await env.DB.prepare(`
        SELECT
          ${assignmentProjection.join(',\n          ')},
          c.name AS class_name,
          c.grade AS class_grade,
          c.teacher_name AS class_teacher_name
        FROM class_exam_assignments a
        JOIN classes c ON c.id = a.class_id
        WHERE ${activeClassFilter}
          AND REPLACE(COALESCE(c.grade, ''), ' ', '') = ?
          AND SUBSTR(COALESCE(a.exam_date, ''), 1, 10) BETWEEN ? AND ?
        ORDER BY a.exam_date DESC, c.teacher_name ASC, c.name ASC, a.updated_at DESC
        LIMIT 1000
      `).bind(grade, from, to).all();

      const allowedSnapshotClassIds = await getAllowedClassIds(env, currentTeacher);
      const rows = await Promise.all(dedupeClassExamAssignments(res.results || []).map(async row => {
        const ownerName = String(row.class_teacher_name || row.teacher_name || '').trim();
        const ownerKey = normalizeBoardGrade(ownerName);
        const hasOutputSnapshot = Number(row.has_mixed_payload) === 1;
        return {
          ...row,
          has_output_snapshot: hasOutputSnapshot,
          can_read_snapshot: hasOutputSnapshot && await canReadAssignmentSnapshot(
            currentTeacher,
            row.class_id,
            env,
            allowedSnapshotClassIds,
          ),
          teacher_name: ownerName,
          owner_name: ownerName,
          is_mine: !!(mineKey && ownerKey && mineKey === ownerKey),
          can_manage: isAdminUser(currentTeacher) || !!(mineKey && ownerKey && mineKey === ownerKey)
        };
      }));

      return jsonResponse({ success: true, from, to, grade, assignments: rows });
    }

    if (method === 'POST') {
      const currentTeacher = await requireTeacher(request, env, teacher);
      if (!currentTeacher) return jsonResponse({ error: 'Unauthorized' }, 401);
      const d = await request.json();
      if (!d.class_id || !d.exam_title || !d.exam_date) {
        return jsonResponse({ success: false, error: 'class_id, exam_title, exam_date required' }, 400);
      }

      const targeted = Object.hasOwn(d, 'student_hidden');
      const selected = targeted && Array.isArray(d.student_ids)
        ? [...new Set(d.student_ids.filter(id => typeof id === 'string').map(id => id.trim()).filter(Boolean))]
        : [];
      if (targeted && (typeof d.student_hidden !== 'boolean' || !selected.length ||
          selected.length !== d.student_ids.length))
        return jsonResponse({ success: false, error: '출제 대상과 학생 공개 상태를 확인해 주세요.' }, 400);

      const cls = await env.DB.prepare('SELECT id FROM classes WHERE id = ? LIMIT 1').bind(d.class_id).first();
      if (!cls) {
        return jsonResponse({ success: false, error: 'class not found' }, 404);
      }
      if (!(await canAccessClass(currentTeacher, d.class_id, env))) {
        return jsonResponse({ success: false, error: 'Forbidden' }, 403);
      }

      const visibilityError = rejectUnsupportedAnswerVisibility(d);
      if (visibilityError) return visibilityError;
      const archive_file = normalizeAssignmentArchiveFile(d.archive_file || '');
      const source_type = d.source_type || 'archive';
      if (source_type === RESTRICTED_ANSWER_SOURCE)
        return jsonResponse({ success: false, code: 'ANSWER_VISIBILITY_UNAVAILABLE',
          error: '정답·해설 숨김 출제 전용 경로가 필요합니다.' }, 409);
      const aid = crypto.randomUUID();
      const assignmentColumns = await getTableColumnSet(env, 'class_exam_assignments');
      if (targeted && (!assignmentColumns.has('student_hidden') || !assignmentColumns.has('cancelled_at') ||
          !(await hasClassExamAssignmentRecipients(env)) || !(await hasClassExamAssignmentExclusions(env)))) {
        return jsonResponse({ success: false, error: '학생 공개 설정을 준비 중입니다.' }, 503);
      }
      const assignmentMetaColumns = pickExistingColumns(assignmentColumns, ASSIGNMENT_META_COLUMNS);
      const hasMixedPayloadColumn = assignmentColumns.has(ASSIGNMENT_MIXED_PAYLOAD_COLUMN);
      const mixedPayload = normalizeMixedAssignmentPayload(d.mixed_payload_json, archive_file);
      if (archive_file.startsWith('MIXED:') && (!hasMixedPayloadColumn || !mixedPayload)) {
        return jsonResponse({
          success: false,
          error: 'mixed_payload_json with questions is required for a MIXED assignment'
        }, 400);
      }
      const assignmentMeta = {
        pack_id: normalizeOptionalText(d.pack_id),
        grade_label: normalizeOptionalText(d.grade_label),
        pack_hash: normalizeOptionalText(d.pack_hash),
        assignment_batch_id: normalizeOptionalText(d.assignment_batch_id),
        target_scope: normalizeTargetScope(d.target_scope),
        subject: normalizeOptionalText(d.subject),
        pdf_qpp: normalizeAssignmentPdfQpp(d.pdf_qpp ?? d.qpp)
      };
      const updateSets = [
        'exam_title = ?',
        'question_count = ?',
        'archive_file = ?',
        'source_type = ?',
        ...(hasMixedPayloadColumn ? ['mixed_payload_json = COALESCE(?, mixed_payload_json)'] : []),
        ...assignmentMetaColumns.map(col => `${col} = COALESCE(?, ${col})`),
        "updated_at = DATETIME('now')"
      ];

      let existing = null;
      const archiveCandidates = getAssignmentArchiveCandidates(d.archive_file || archive_file);
      if (archiveCandidates.length) {
        const markers = archiveCandidates.map(() => '?').join(',');
        existing = await env.DB.prepare(`
          SELECT *
          FROM class_exam_assignments
          WHERE class_id = ?
            AND exam_date = ?
            AND archive_file IN (${markers})
          ORDER BY updated_at DESC
          LIMIT 1
        `).bind(d.class_id, d.exam_date, ...archiveCandidates).first();
      }

      if (
        !existing &&
        assignmentColumns.has('pack_id') &&
        assignmentColumns.has('pack_hash') &&
        assignmentMeta.pack_id &&
        assignmentMeta.pack_hash
      ) {
        existing = await env.DB.prepare(`
          SELECT *
          FROM class_exam_assignments
          WHERE class_id = ?
            AND exam_date = ?
            AND pack_id = ?
            AND pack_hash = ?
          ORDER BY updated_at DESC
          LIMIT 1
        `).bind(d.class_id, d.exam_date, assignmentMeta.pack_id, assignmentMeta.pack_hash).first();
      }

      if (!existing && !archive_file) {
        existing = await env.DB.prepare(`
          SELECT *
          FROM class_exam_assignments
          WHERE class_id = ?
            AND exam_title = ?
            AND exam_date = ?
            AND TRIM(COALESCE(archive_file, '')) = ''
          ORDER BY updated_at DESC
          LIMIT 1
        `).bind(d.class_id, d.exam_title, d.exam_date).first();
      }

      async function finishTargeted(assignment) {
        if (isRestrictedAnswerAssignment(assignment))
          return jsonResponse({ success: false, code: 'ASSIGNMENT_IDENTITY_CONFLICT',
            error: '이미 정답·해설 숨김 상태로 출제되어 있습니다.' }, 409);
        if (!assignment) return jsonResponse({ success: false, error: '대상 학생의 반 소속 또는 재원 상태가 변경되었습니다.' }, 409);
        if (assignment.cancelled_at)
          return jsonResponse({ success: false, assignment, error: '이미 취소된 출제입니다.' }, 409);
        const rosterMatches = await env.DB.prepare(`
          WITH target AS (SELECT value AS student_id FROM json_each(?)), roster AS (
            SELECT r.student_id FROM class_exam_assignment_recipients r
            WHERE r.assignment_id=? AND NOT EXISTS (
              SELECT 1 FROM class_exam_assignment_exclusions x
              WHERE x.assignment_id=r.assignment_id AND x.student_id=r.student_id AND x.reason='archive2_target'
            )
          )
          SELECT (SELECT COUNT(*) FROM roster) = (SELECT COUNT(*) FROM target)
            AND NOT EXISTS (SELECT student_id FROM target EXCEPT SELECT student_id FROM roster) AS matches
        `).bind(JSON.stringify(selected), assignment.id).first('matches');
        if (!rosterMatches)
          return jsonResponse({ success: false, error: '이미 출제된 시험의 대상과 다릅니다. 출제 내역을 확인해 주세요.' }, 409);

        try {
          if (archive_file) {
            await syncExamBlueprintsFromArchive(env, archive_file);
            if (assignment.id === aid) await snapshotLegacyAssignmentQuestions(env, assignment);
            assignment = await ensureAssignmentPdf(env, assignment);
          }
        } catch {
          assignment = { ...assignment, pdf_status: 'failed', pdf_error: 'PDF 준비가 완료되지 않았습니다.' };
        }
        const ready = !archive_file || assignment.pdf_status === 'ready';
        return jsonResponse({ success: ready, saved: true, assignment,
          ...(ready ? {} : { error: assignment.pdf_error || '시험지 PDF 생성 실패' })
        }, ready ? 200 : 502);
      }

      if (existing?.id) {
        if (isRestrictedAnswerAssignment(existing))
          return jsonResponse({ success: false, code: 'ASSIGNMENT_IDENTITY_CONFLICT',
            error: '이미 정답·해설 숨김 상태로 출제되어 있습니다.' }, 409);
        if (targeted) return finishTargeted(existing);
        if (existing.archive2_write_key) {
          return jsonResponse({ success: false, error: 'Archive 2.0의 확정 배부는 원본을 변경할 수 없습니다. 새 문제지로 출제하세요.', assignment_id: existing.id }, 409);
        }
        await env.DB.prepare(`
          UPDATE class_exam_assignments
          SET ${updateSets.join(',\n              ')}
          WHERE id = ?
        `).bind(
          d.exam_title,
          d.question_count || 0,
          archive_file,
          source_type,
          ...(hasMixedPayloadColumn ? [mixedPayload] : []),
          ...assignmentMetaColumns.map(col => assignmentMeta[col]),
          existing.id
        ).run();

        let assignment = await env.DB.prepare('SELECT * FROM class_exam_assignments WHERE id = ? LIMIT 1')
          .bind(existing.id).first();
        await snapshotClassExamAssignmentRecipients(env, assignment);
        if (archive_file) await syncExamBlueprintsFromArchive(env, archive_file);
        if (archive_file) assignment = await ensureAssignmentPdf(env, assignment);
        if (archive_file && assignment?.pdf_status !== 'ready') {
          return jsonResponse({ success: false, error: assignment?.pdf_error || '시험지 PDF 생성 실패', assignment }, 502);
        }
        return jsonResponse({ success: true, assignment });
      }

      const insertColumns = [
        'id', 'class_id', 'exam_title', 'exam_date', 'question_count', 'archive_file', 'source_type',
        ...(hasMixedPayloadColumn ? [ASSIGNMENT_MIXED_PAYLOAD_COLUMN] : []),
        ...assignmentMetaColumns,
        ...(targeted ? ['student_hidden'] : []),
        'created_at', 'updated_at'
      ];
      const insertValues = [aid, d.class_id, d.exam_title, d.exam_date, d.question_count || 0, archive_file, source_type];
      if (hasMixedPayloadColumn) insertValues.push(mixedPayload);
      for (const col of assignmentMetaColumns) insertValues.push(assignmentMeta[col]);
      if (targeted) insertValues.push(Number(d.student_hidden));
      const conflictUpdateSets = [
        'question_count = excluded.question_count',
        'source_type = excluded.source_type',
        ...(hasMixedPayloadColumn ? ['mixed_payload_json = COALESCE(excluded.mixed_payload_json, class_exam_assignments.mixed_payload_json)'] : []),
        ...assignmentMetaColumns.map(col => `${col} = COALESCE(excluded.${col}, class_exam_assignments.${col})`),
        "updated_at = DATETIME('now')"
      ];

      const values = `${insertValues.map(() => '?').join(', ')}, DATETIME('now'), DATETIME('now')`;
      if (targeted) {
        // Freeze the selected roster in the same transaction as the assignment and its visibility.
        const roster = JSON.stringify(selected);
        await env.DB.batch([
          env.DB.prepare(`
            INSERT INTO class_exam_assignments (${insertColumns.join(', ')})
            SELECT ${values} WHERE NOT EXISTS (
              SELECT value FROM json_each(?) EXCEPT
              SELECT cs.student_id FROM class_students cs JOIN students s ON s.id=cs.student_id
              WHERE cs.class_id=? AND s.status IN ('재원','active')
            )
            ON CONFLICT(class_id, exam_title, exam_date, archive_file) DO NOTHING
          `).bind(...insertValues, roster, d.class_id),
          env.DB.prepare(`
            INSERT INTO class_exam_assignment_recipients(assignment_id,student_id)
            SELECT ?, value FROM json_each(?) WHERE EXISTS (SELECT 1 FROM class_exam_assignments WHERE id=?)
          `).bind(aid, roster, aid),
        ]);
      } else {
        await env.DB.prepare(`
          INSERT INTO class_exam_assignments (${insertColumns.join(', ')})
          VALUES (${values})
          ON CONFLICT(class_id, exam_title, exam_date, archive_file) DO UPDATE SET
            ${conflictUpdateSets.join(',\n          ')}
        `).bind(...insertValues).run();
      }

      let assignment = await env.DB.prepare('SELECT * FROM class_exam_assignments WHERE id = ? LIMIT 1')
        .bind(aid).first();

      if (!assignment && archive_file) {
        assignment = await env.DB.prepare(`
          SELECT *
          FROM class_exam_assignments
          WHERE class_id = ?
            AND exam_date = ?
            AND archive_file = ?
          ORDER BY updated_at DESC
          LIMIT 1
        `).bind(d.class_id, d.exam_date, archive_file).first();
      }

      if (
        !assignment &&
        assignmentColumns.has('pack_id') &&
        assignmentColumns.has('pack_hash') &&
        assignmentMeta.pack_id &&
        assignmentMeta.pack_hash
      ) {
        assignment = await env.DB.prepare(`
          SELECT *
          FROM class_exam_assignments
          WHERE class_id = ?
            AND exam_date = ?
            AND pack_id = ?
            AND pack_hash = ?
          ORDER BY updated_at DESC
          LIMIT 1
        `).bind(d.class_id, d.exam_date, assignmentMeta.pack_id, assignmentMeta.pack_hash).first();
      }

      if (!assignment) {
        assignment = await env.DB.prepare(`
          SELECT *
          FROM class_exam_assignments
          WHERE class_id = ?
            AND exam_title = ?
            AND exam_date = ?
            AND TRIM(COALESCE(archive_file, '')) = ?
          ORDER BY updated_at DESC
          LIMIT 1
        `).bind(d.class_id, d.exam_title, d.exam_date, archive_file).first();
      }

      if (targeted) return finishTargeted(assignment);
      await snapshotClassExamAssignmentRecipients(env, assignment);
      if (archive_file) await syncExamBlueprintsFromArchive(env, archive_file);
      if (assignment?.id === aid) await snapshotLegacyAssignmentQuestions(env, assignment);
      if (archive_file) assignment = await ensureAssignmentPdf(env, assignment);
      if (archive_file && assignment?.pdf_status !== 'ready') {
        return jsonResponse({ success: false, error: assignment?.pdf_error || '시험지 PDF 생성 실패', assignment }, 502);
      }
      return jsonResponse({ success: true, assignment });
    }

    if (method === 'GET') {
      const currentTeacher = await requireTeacher(request, env, teacher);
      if (!currentTeacher) return jsonResponse({ error: 'Unauthorized' }, 401);

      const classId = normalizeOptionalText(url.searchParams.get('class'));
      if (id === 'recent-summary') {
        if (classId && !(await canAccessClass(currentTeacher, classId, env)))
          return jsonResponse({ error: 'Forbidden' }, 403);
        const allowedClassIds = classId ? [classId] : await getAllowedClassIds(env, currentTeacher);
        if (Array.isArray(allowedClassIds) && !allowedClassIds.length)
          return jsonResponse({ success: true, assignments: [], limit: 0 });

        const assignmentColumns = await getTableColumnSet(env, 'class_exam_assignments');
        const savedPaperColumns = assignmentColumns.has('saved_paper_id')
          ? await getTableColumnSet(env, 'archive_saved_papers')
          : new Set();
        const includeSavedPaperGrade = assignmentColumns.has('saved_paper_id') &&
          savedPaperColumns.has('id') && savedPaperColumns.has('grade');
        const classColumns = await getTableColumnSet(env, 'classes');
        const recipientColumns = await getTableColumnSet(env, 'class_exam_assignment_recipients');
        const sessionColumns = await getTableColumnSet(env, 'exam_sessions');
        const exclusionColumns = await getTableColumnSet(env, 'class_exam_assignment_exclusions');
        const lifecycleColumns = await getTableColumnSet(env, 'class_exam_assignment_lifecycle_events');
        const limitInput = Number.parseInt(url.searchParams.get('limit') || '1000', 10);
        const limit = Number.isInteger(limitInput) && limitInput > 0 ? Math.min(1000, limitInput) : 1000;
        const conditions = [];
        const params = [];
        if (classId) {
          conditions.push('a.class_id = ?');
          params.push(classId);
        } else if (Array.isArray(allowedClassIds)) {
          conditions.push(`a.class_id IN (${allowedClassIds.map(() => '?').join(',')})`);
          params.push(...allowedClassIds);
        }
        const grade = normalizeBoardGrade(url.searchParams.get('grade') || '');
        const from = normalizeBoardDate(url.searchParams.get('from'));
        const to = normalizeBoardDate(url.searchParams.get('to'));
        if (grade) {
          conditions.push(`${targetClassGradeSql(classColumns)} = ?`);
          params.push(grade);
        }
        if (from) {
          conditions.push("SUBSTR(COALESCE(a.exam_date, ''), 1, 10) >= ?");
          params.push(from);
        }
        if (to) {
          conditions.push("SUBSTR(COALESCE(a.exam_date, ''), 1, 10) <= ?");
          params.push(to);
        }
        const subjectKey = normalizeOptionalText(url.searchParams.get('subject'));
        const subjectTerms = [...new Set([
          subjectKey,
          ...url.searchParams.getAll('subject_term').slice(0, 16),
        ].flatMap(recentSubjectTermVariants)
          .filter(value => value && value.length <= 100))];
        if (subjectKey && subjectTerms.length) {
          const subjectExpressions = [];
          if (assignmentColumns.has('subject')) subjectExpressions.push(normalizeRecentSubjectSql('a.subject'));
          if (assignmentColumns.has('mixed_payload_json')) {
            const metaSubject = `CASE WHEN json_valid(COALESCE(a.mixed_payload_json, '')) THEN json_extract(a.mixed_payload_json, '$.meta.subject') ELSE '' END`;
            subjectExpressions.push(normalizeRecentSubjectSql(metaSubject));
          }
          if (subjectExpressions.length) {
            conditions.push(`(${subjectExpressions.map(expression => `${expression} IN (${subjectTerms.map(() => '?').join(',')})`).join(' OR ')})`);
            for (const expression of subjectExpressions) params.push(...subjectTerms);
          }
        }
        const query = String(normalizeOptionalText(url.searchParams.get('query')) || '')
          .normalize('NFC').toLocaleLowerCase().replace(/\s+/g, '').slice(0, 100);
        if (query) {
          const escapedQuery = query.replace(/[\\%_]/g, value => `\\${value}`);
          const titleExpression = `LOWER(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(COALESCE(a.exam_title, ''), ' ', ''), char(9), ''), char(10), ''), char(13), ''), char(160), ''))`;
          conditions.push(`${titleExpression} LIKE ? ESCAPE '\\'`);
          params.push(`%${escapedQuery}%`);
        }

        const recipientCount = recipientColumns.has('assignment_id')
          ? '(SELECT COUNT(*) FROM class_exam_assignment_recipients r WHERE r.assignment_id = a.id)'
          : 'NULL';
        const examTables = await examReadTables(env.DB);
        const hasSessionOwners = sessionColumns.has('assignment_id') && sessionColumns.has('student_id');
        const hasExclusions = exclusionColumns.has('assignment_id') && exclusionColumns.has('student_id');
        const reviewOnlyPredicate = [
          assignmentColumns.has('cancelled_at') ? 'a.cancelled_at IS NOT NULL' : '',
          hasExclusions ? 'ex.student_id IS NOT NULL' : '',
        ].filter(Boolean).join(' OR ');
        const hasReviewCounts = hasSessionOwners && recipientColumns.has('assignment_id') &&
          recipientColumns.has('student_id') && Boolean(reviewOnlyPredicate);
        // Keep the live-session rules scoped to the assignments selected for this page.
        // The shared exam_sessions_live view groups case flags for every session.
        const gradingHistoryColumns = examTables.ready ? ', s.grade_active, s.assignment_id AS stored_assignment_id' : '';
        const pageHistory = hasSessionOwners ? `,
          page_history AS MATERIALIZED (
            SELECT s.id, s.student_id, s.assignment_id${gradingHistoryColumns}
            FROM ${examTables.history} s
            WHERE s.assignment_id IN (SELECT id FROM assignment_page)
              ${examTables.ready ? "AND s.assignment_id <> ''" : ''}
            ${examTables.ready ? `
              UNION ALL
              SELECT s.id, s.student_id, owner.a AS assignment_id${gradingHistoryColumns}
              FROM exam_grade_case owner
              JOIN ${examTables.history} s ON s.id = owner.sid AND s.student_id = owner.t
              WHERE owner.a IN (SELECT id FROM assignment_page) AND owner.owned = 1
                AND NULLIF(s.assignment_id, '') IS NULL` : ''}
          )` : '';
        const liveCounts = examTables.ready ? `,
          page_legacy_cases AS (
            SELECT sid, MAX(verified_a) AS verified_a
            FROM (
              SELECT c.sid, CASE WHEN c.owned = 1 THEN c.a END AS verified_a
              FROM exam_grade_case c
              WHERE c.sid IN (SELECT id FROM page_history WHERE grade_active IS NULL)
                AND (c.disposition IN ('review', 'unrestorable') OR (c.disposition = 'restored' AND c.owned = 1))
              UNION ALL
              SELECT u.sid, NULL AS verified_a
              FROM exam_grade_unlinked u
              WHERE u.sid IN (SELECT id FROM page_history WHERE grade_active IS NULL)
                AND u.status IN ('review', 'unrestorable')
            )
            GROUP BY sid
          ),
          live_counts AS (
            SELECT s.assignment_id, COUNT(DISTINCT s.student_id) AS submitted_count,
              COUNT(DISTINCT s.student_id) FILTER (WHERE s.grade_active = 1 AND p.missing > 0) AS provisional_count
            FROM page_history s
            LEFT JOIN page_legacy_cases f ON s.grade_active IS NULL AND f.sid = s.id
            LEFT JOIN exam_grade_projection p ON s.grade_active = 1 AND p.sid = s.id
            LEFT JOIN exam_grade_paper g ON g.a = s.assignment_id
            WHERE s.assignment_id = COALESCE(NULLIF(s.stored_assignment_id, ''), f.verified_a)
              AND (
                (s.grade_active = 1 AND g.mode IN ('actual100', 'resyncing') AND g.active_v = p.v
                  AND EXISTS (
                    SELECT 1 FROM exam_grade_head h
                    WHERE h.a = s.assignment_id AND h.t = s.student_id AND h.state = 'submitted' AND h.sid = s.id
                  ))
                OR (s.grade_active IS NULL AND (g.a IS NULL OR g.mode = 'blocked' OR f.sid IS NOT NULL))
              )
            GROUP BY s.assignment_id
          )` : `,
          live_counts AS (
            SELECT assignment_id, COUNT(DISTINCT student_id) AS submitted_count
            FROM page_history
            GROUP BY assignment_id
          )`;
        const reviewCounts = hasReviewCounts ? `,
          review_counts AS (
            SELECT h.assignment_id, COUNT(DISTINCT h.student_id) AS review_only_count
            FROM page_history h
            JOIN assignment_page a ON a.id = h.assignment_id
            JOIN class_exam_assignment_recipients r ON r.assignment_id = h.assignment_id AND r.student_id = h.student_id
            ${hasExclusions
              ? 'LEFT JOIN class_exam_assignment_exclusions ex ON ex.assignment_id = r.assignment_id AND ex.student_id = r.student_id'
              : ''}
            WHERE ${reviewOnlyPredicate}
            GROUP BY h.assignment_id
          )` : '';
        const replacementId = lifecycleColumns.has('assignment_id') && lifecycleColumns.has('related_assignment_id') && lifecycleColumns.has('operation') && lifecycleColumns.has('occurred_at') && lifecycleColumns.has('event_id')
          ? `(SELECT le.assignment_id FROM class_exam_assignment_lifecycle_events le
              WHERE le.related_assignment_id = a.id AND le.operation = 'REPLACEMENT_ASSIGNMENT'
              ORDER BY le.occurred_at DESC, le.event_id DESC LIMIT 1)`
          : 'NULL';
        const replacesId = lifecycleColumns.has('assignment_id') && lifecycleColumns.has('related_assignment_id') && lifecycleColumns.has('operation') && lifecycleColumns.has('occurred_at') && lifecycleColumns.has('event_id')
          ? `(SELECT le.related_assignment_id FROM class_exam_assignment_lifecycle_events le
              WHERE le.assignment_id = a.id AND le.operation = 'REPLACEMENT_ASSIGNMENT'
              ORDER BY le.occurred_at DESC, le.event_id DESC LIMIT 1)`
          : 'NULL';
        const projection = [
          'a.id', 'a.class_id', 'a.exam_title', 'a.exam_date', 'a.question_count', 'a.archive_file',
          assignmentColumns.has('source_type') ? 'a.source_type' : "'archive' AS source_type",
          assignmentColumns.has('subject') ? 'a.subject' : "'' AS subject",
          assignmentColumns.has('pdf_status') ? 'a.pdf_status' : "'pending' AS pdf_status",
          assignmentColumns.has('pdf_error') ? 'a.pdf_error' : "'' AS pdf_error",
          assignmentColumns.has('saved_paper_id') ? 'a.saved_paper_id' : 'NULL AS saved_paper_id',
          includeSavedPaperGrade ? 'sp.grade AS content_grade' : 'NULL AS content_grade',
          assignmentColumns.has('cancelled_at') ? 'a.cancelled_at' : 'NULL AS cancelled_at',
          assignmentColumns.has('student_hidden') ? 'a.student_hidden' : 'NULL AS student_hidden',
          `${recipientCount} AS recipient_count`, `${replacementId} AS replacement_assignment_id`,
          `${replacesId} AS replaces_assignment_id`,
          'c.name AS class_name', classColumns.has('grade') ? 'c.grade AS class_grade' : "'' AS class_grade",
          classColumns.has('grade_label') ? 'c.grade_label AS class_grade_label' : 'NULL AS class_grade_label',
        ];
        const result = await env.DB.prepare(`
          WITH assignment_page AS MATERIALIZED (
            SELECT ${projection.join(',\n              ')}, a.updated_at AS sort_updated_at
            FROM class_exam_assignments a
            LEFT JOIN classes c ON c.id = a.class_id
            ${includeSavedPaperGrade ? 'LEFT JOIN archive_saved_papers sp ON sp.id = a.saved_paper_id' : ''}
            ${conditions.length ? `WHERE ${conditions.join(' AND ')}` : ''}
            ORDER BY a.exam_date DESC, a.updated_at DESC, a.id DESC
            LIMIT ?
          )${pageHistory}${hasSessionOwners ? liveCounts : ''}${reviewCounts}
          SELECT a.*, ${hasSessionOwners ? 'COALESCE(live.submitted_count, 0)' : 'NULL'} AS submitted_count,
            ${hasSessionOwners && examTables.ready ? 'COALESCE(live.provisional_count, 0)' : '0'} AS provisional_count,
            ${hasReviewCounts ? 'COALESCE(review.review_only_count, 0)' : 'NULL'} AS review_only_count
          FROM assignment_page a
          ${hasSessionOwners ? 'LEFT JOIN live_counts live ON live.assignment_id = a.id' : ''}
          ${hasReviewCounts ? 'LEFT JOIN review_counts review ON review.assignment_id = a.id' : ''}
          ORDER BY a.exam_date DESC, a.sort_updated_at DESC, a.id DESC
        `).bind(...params, limit).all();
        const assignments = (result.results || []).map(({ sort_updated_at, ...assignment }) => assignment);
        return jsonResponse({ success: true, limit, assignments: dedupeClassExamAssignments(assignments) });
      }
      const historyList = url.searchParams.get('history') === '1';
      if (historyList) {
        if (classId && !(await canAccessClass(currentTeacher, classId, env)))
          return jsonResponse({ error: 'Forbidden' }, 403);

        const conditions = [];
        const params = [];
        if (classId) {
          conditions.push('a.class_id = ?');
          params.push(classId);
        } else {
          const allowedClassIds = await getAllowedClassIds(env, currentTeacher);
          if (Array.isArray(allowedClassIds)) {
            if (!allowedClassIds.length) return jsonResponse({ success: true, assignments: [] });
            conditions.push(`a.class_id IN (${allowedClassIds.map(() => '?').join(',')})`);
            params.push(...allowedClassIds);
          }
        }

        const grade = normalizeBoardGrade(url.searchParams.get('grade') || '');
        const from = normalizeBoardDate(url.searchParams.get('from'));
        const to = normalizeBoardDate(url.searchParams.get('to'));
        if (grade) {
          conditions.push("REPLACE(COALESCE(c.grade, ''), ' ', '') = ?");
          params.push(grade);
        }
        if (from) {
          conditions.push("SUBSTR(COALESCE(a.exam_date, ''), 1, 10) >= ?");
          params.push(from);
        }
        if (to) {
          conditions.push("SUBSTR(COALESCE(a.exam_date, ''), 1, 10) <= ?");
          params.push(to);
        }

        const res = await env.DB.prepare(`
          SELECT a.*, c.name AS class_name, c.grade AS class_grade
          FROM class_exam_assignments a
          LEFT JOIN classes c ON c.id = a.class_id
          ${conditions.length ? `WHERE ${conditions.join(' AND ')}` : ''}
          ORDER BY a.exam_date DESC, a.updated_at DESC
        `).bind(...params).all();
        return jsonResponse({ success: true, assignments: dedupeClassExamAssignments(res.results || []) });
      }

      if (!classId) return jsonResponse({ success: false, error: 'classId required' }, 400);
      if (!(await canAccessClass(currentTeacher, classId, env))) return jsonResponse({ error: 'Forbidden' }, 403);

      const res = await env.DB.prepare(`
        SELECT * FROM class_exam_assignments
        WHERE class_id = ?
        ORDER BY exam_date DESC, updated_at DESC
      `).bind(classId).all();

      const assignments = dedupeClassExamAssignments(res.results || []);
      const exclusions = await loadClassAssignmentExclusions(env, assignments.map(a => a.id));
      // 이 시험이 배정된 시점에 blueprint 동기화가 안 됐던 옛 데이터를 소급 채운다.
      // 이후 요청은 archive metadata revision/hash가 같을 때만 빠르게 스킵된다.
      const archiveFilesToSync = [...new Set(assignments.filter(a=>!a.archive2_write_key).map(a => a.archive_file).filter(Boolean))];
      await Promise.all(archiveFilesToSync.map(file => syncExamBlueprintsFromArchive(env, file)));
      return jsonResponse({ success: true, assignments, exclusions });
    }
  }

  if (resource === 'exam-sessions') {
    if (method === 'DELETE' && id === 'by-exam') {
      const currentTeacher = await requireTeacher(request, env, teacher);
      if (!currentTeacher) return jsonResponse({ error: 'Unauthorized' }, 401);

      const classId = url.searchParams.get('class') || '';
      const examTitle = url.searchParams.get('exam') || '';
      const examDate = url.searchParams.get('date') || '';
      const archiveFile = normalizeAssignmentArchiveFile(url.searchParams.get('archive') || '');
      const assignmentId = normalizeOptionalText(url.searchParams.get('assignment'));

      if (!classId || !examTitle || !examDate) {
        return jsonResponse({ success: false, error: 'class, exam, date required' }, 400);
      }
      if (!(await canAccessClass(currentTeacher, classId, env))) {
        return jsonResponse({ error: 'Forbidden' }, 403);
      }

      const sessionColumns = await getTableColumnSet(env, 'exam_sessions');
      const archiveCandidates = getAssignmentArchiveCandidates(url.searchParams.get('archive') || archiveFile);
      let targets = { results: [] };
      if (assignmentId && sessionColumns.has('assignment_id')) {
        targets = await env.DB.prepare(`
          SELECT id
          FROM exam_sessions
          WHERE assignment_id = ?
            AND student_id IN (SELECT student_id FROM class_students WHERE class_id = ?)
        `).bind(assignmentId, classId).all();
      }
      if (!(targets.results || []).length) {
        targets = archiveCandidates.length
          ? await env.DB.prepare(`
            SELECT id
            FROM exam_sessions
            WHERE exam_date = ?
              AND student_id IN (SELECT student_id FROM class_students WHERE class_id = ?)
              AND (archive_file IN (${archiveCandidates.map(() => '?').join(',')}) OR (COALESCE(archive_file, '') = '' AND exam_title = ?))
          `).bind(examDate, classId, ...archiveCandidates, examTitle).all()
          : await env.DB.prepare(`
            SELECT id
            FROM exam_sessions
            WHERE exam_title = ?
              AND exam_date = ?
              AND student_id IN (SELECT student_id FROM class_students WHERE class_id = ?)
          `).bind(examTitle, examDate, classId).all();
      }

      const sessionIds = (targets.results || []).map(r => r.id).filter(Boolean);
      if (await protectedGradeSessions(env, sessionIds))
        return jsonResponse({ success: false, code: 'USE_INPUT_RESET', error: 'USE_INPUT_RESET' }, 409);
      const stmts = [];

      for (const sessionId of sessionIds) {
        stmts.push(env.DB.prepare('DELETE FROM wrong_answers WHERE session_id = ?').bind(sessionId));
        stmts.push(env.DB.prepare('DELETE FROM exam_sessions WHERE id = ?').bind(sessionId));
      }

      let assignmentTargets = { results: [] };
      if (assignmentId) {
        assignmentTargets = await env.DB.prepare(`
          SELECT id
          FROM class_exam_assignments
          WHERE id = ? AND class_id = ?
        `).bind(assignmentId, classId).all();
      }
      if (!(assignmentTargets.results || []).length) {
        assignmentTargets = archiveCandidates.length
          ? await env.DB.prepare(`
            SELECT id
            FROM class_exam_assignments
            WHERE class_id = ? AND exam_date = ? AND archive_file IN (${archiveCandidates.map(() => '?').join(',')})
          `).bind(classId, examDate, ...archiveCandidates).all()
          : await env.DB.prepare(`
            SELECT id
            FROM class_exam_assignments
            WHERE class_id = ? AND exam_title = ? AND exam_date = ?
          `).bind(classId, examTitle, examDate).all();
      }
      const assignmentIds = (assignmentTargets.results || []).map(r => r.id).filter(Boolean);
      if (await protectedGradeAssignments(env, assignmentIds))
        return jsonResponse({ success: false, code: 'USE_INPUT_RESET', error: 'USE_INPUT_RESET' }, 409);
      const assignmentColumns = await getTableColumnSet(env, 'class_exam_assignments');
      if (assignmentIds.length && assignmentColumns.has('archive2_write_key')) {
        const markers = assignmentIds.map(() => '?').join(',');
        const archive2Rows = await env.DB.prepare(`
          SELECT id FROM class_exam_assignments
          WHERE id IN (${markers}) AND archive2_write_key IS NOT NULL
        `).bind(...assignmentIds).all();
        if ((archive2Rows.results || []).length)
          return jsonResponse({ success: false, error: 'Archive 2.0 Assignment history is immutable; use the cancel operation to stop future student visibility.' }, 409);
      }
      if (assignmentIds.length && await hasClassExamAssignmentExclusions(env)) {
        const assignmentMarkers = assignmentIds.map(() => '?').join(',');
        stmts.push(env.DB.prepare(`
          DELETE FROM class_exam_assignment_exclusions
          WHERE assignment_id IN (${assignmentMarkers})
        `).bind(...assignmentIds));
      }

      if (assignmentIds.length && await hasClassExamAssignmentRecipients(env)) {
        const assignmentMarkers = assignmentIds.map(() => '?').join(',');
        stmts.push(env.DB.prepare(`
          DELETE FROM class_exam_assignment_recipients
          WHERE assignment_id IN (${assignmentMarkers})
        `).bind(...assignmentIds));
      }

      if (assignmentIds.length) {
        const assignmentMarkers = assignmentIds.map(() => '?').join(',');
        stmts.push(env.DB.prepare(`DELETE FROM class_exam_assignments WHERE id IN (${assignmentMarkers})`).bind(...assignmentIds));
      }

      if (stmts.length > 0) {
        await env.DB.batch(stmts);
      }

      return jsonResponse({ success: true, deleted: sessionIds.length });
    }

    if (method === 'GET' && id === 'by-class') {
      const currentTeacher = await requireTeacher(request, env, teacher);
      if (!currentTeacher) return jsonResponse({ error: 'Unauthorized' }, 401);
      const classId = url.searchParams.get('class');
      const examTitle = url.searchParams.get('exam') || null;
      if (!classId) return jsonResponse({ error: 'class required', students: [], sessions: [], wrong_answers: [], blueprints: [], assignments: [], exclusions: [], result_items: [], assignment_questions: [] }, 400);
      if (!(await canAccessClass(currentTeacher, classId, env))) return jsonResponse({ error: 'Forbidden' }, 403);

      const exactAssignmentId = normalizeOptionalText(url.searchParams.get('assignment'));
      if (exactAssignmentId) {
        const assignment = await env.DB.prepare(
          'SELECT * FROM class_exam_assignments WHERE id = ? AND class_id = ? LIMIT 1',
        ).bind(exactAssignmentId, classId).first();
        if (!assignment) return jsonResponse({
          success: false,
          error: 'assignment not found',
          students: [], sessions: [], wrong_answers: [], blueprints: [], assignments: [], exclusions: [],
          result_items: [], assignment_questions: [],
          coverage: { complete: true, scope: 'assignment', assignment_id: exactAssignmentId, session_limit: null },
        }, 404);

        const sessionColumns = await getTableColumnSet(env, 'exam_sessions');
        const paper = await gradingPaper(env, assignment);
        const examTables = await examReadTables(env.DB);
        const currentSessions = examTables.sessions;
        const canQueryAssignmentSessions = sessionColumns.has('assignment_id') && sessionColumns.has('class_id');
        const sessions = canQueryAssignmentSessions
          ? await env.DB.prepare(`
              SELECT * FROM ${currentSessions}
              WHERE ${examTables.assignment} = ? AND class_id = ?
              ORDER BY exam_date DESC, updated_at DESC, id DESC
            `).bind(assignment.id, classId).all()
          : { results: [] };
        const sessionIds = (sessions.results || []).map(row => String(row.id || '')).filter(Boolean);
        const wrongAnswers = canQueryAssignmentSessions
          ? await env.DB.prepare(`
              SELECT wa.*
              FROM ${examTables.wrongs} wa
              JOIN ${currentSessions} es ON es.id = wa.session_id AND es.student_id = wa.student_id
              WHERE es.${examTables.assignment} = ? AND es.class_id = ?
              ORDER BY wa.session_id, wa.question_id
            `).bind(assignment.id, classId).all()
          : { results: [] };
        const recipientSnapshotExists = await hasClassExamAssignmentRecipients(env);
        const exclusionSnapshotExists = await hasClassExamAssignmentExclusions(env);
        const recipientCoverage = recipientSnapshotExists && exclusionSnapshotExists;
        const students = recipientCoverage
          ? await env.DB.prepare(`
              SELECT s.id, s.name, s.school_name, s.grade, s.status
              FROM class_exam_assignment_recipients r
              JOIN students s ON s.id = r.student_id
              LEFT JOIN class_exam_assignment_exclusions x
                ON x.assignment_id = r.assignment_id AND x.student_id = r.student_id
              WHERE r.assignment_id = ?
                AND (x.student_id IS NULL OR x.reason != 'archive2_target')
              ORDER BY s.name, s.id
            `).bind(assignment.id).all()
          : canQueryAssignmentSessions
            ? await env.DB.prepare(`
              SELECT s.id, s.name, s.school_name, s.grade, s.status
              FROM ${currentSessions} es JOIN students s ON s.id = es.student_id
              WHERE es.class_id = ? AND es.${examTables.assignment} = ?
              GROUP BY s.id, s.name, s.school_name, s.grade, s.status
              ORDER BY s.name, s.id
            `).bind(classId, assignment.id).all()
            : { results: [] };
        const identityData = await loadClinicQuestionIdentityData(env, sessions.results || [], [assignment.id]);
        const exclusions = await loadClassAssignmentExclusions(env, [assignment.id]);
        const [selfStudy, review] = await Promise.all([
          loadSelfStudyForAssignment(env, assignment.id, classId),
          teacherReview(env, currentTeacher, { classId, assignmentId: assignment.id }),
        ]);
        return jsonResponse({
          success: true,
          students: students.results || [],
          sessions: sessions.results || [],
          wrong_answers: wrongAnswers.results || [],
          blueprints: [],
          ...identityData,
          assignments: [paper ? { ...assignment, grading_mode: paper.mode || 'schema_required' } : assignment],
          exclusions,
          self_study: selfStudy.rows,
          self_study_available: selfStudy.available,
          review: review.rows,
          review_available: review.available,
          coverage: {
            complete: canQueryAssignmentSessions && recipientCoverage,
            scope: 'assignment',
            assignment_id: assignment.id,
            session_limit: null,
            session_count: sessionIds.length,
            result_item_count: (identityData.result_items || []).length,
            assignment_question_count: (identityData.assignment_questions || []).length,
            recipient_scope: 'assignment_snapshot',
            recipient_coverage_complete: recipientCoverage,
          },
        });
      }

      const studentIds = await env.DB.prepare('SELECT student_id FROM class_students WHERE class_id = ?').bind(classId).all();
      const sIds = studentIds.results.map(r => r.student_id);
      if (!sIds.length) return jsonResponse({ success: true, students: [], sessions: [], wrong_answers: [], blueprints: [], assignments: [], exclusions: [], result_items: [], assignment_questions: [] });

      const examTables = await examReadTables(env.DB);
      const currentSessions = examTables.sessions;
      const [students, sessions, assignments] = await Promise.all([
        env.DB.prepare(`SELECT id, name, school_name, grade FROM students WHERE id IN (SELECT value FROM json_each(?)) AND status='재원'`).bind(JSON.stringify(sIds)).all(),
        examTitle ? env.DB.prepare(`SELECT * FROM ${currentSessions} WHERE class_id = ? AND exam_title = ? ORDER BY exam_date DESC`).bind(classId, examTitle).all() : env.DB.prepare(`SELECT * FROM ${currentSessions} WHERE class_id = ? ORDER BY exam_date DESC LIMIT 200`).bind(classId).all(),
        env.DB.prepare(`SELECT a.* ${examTables.ready ? ',g.mode AS grading_mode' : ''}
          FROM class_exam_assignments a ${examTables.ready ? 'LEFT JOIN exam_grade_paper g ON g.a=a.id' : ''}
          WHERE a.class_id = ? ORDER BY a.exam_date DESC, a.updated_at DESC`).bind(classId).all()
      ]);

      const wrongs = await env.DB.prepare(`
        SELECT wa.* FROM ${examTables.wrongs} wa
        JOIN json_each(?) selected ON selected.value = wa.session_id
        JOIN ${currentSessions} es ON es.id=wa.session_id AND es.student_id=wa.student_id
        WHERE es.class_id = ?
      `).bind(JSON.stringify((sessions.results || []).map(row => row.id)), classId).all();
      const archiveFiles = [...new Set(
        (sessions.results || [])
          .map(s => s.archive_file)
          .filter(v => v && String(v).trim())
      )];

      let blueprints = { results: [] };
      if (archiveFiles.length > 0) {
        blueprints = await env.DB.prepare(`
          SELECT *
          FROM exam_blueprints
          WHERE archive_file IN (SELECT value FROM json_each(?))
          ORDER BY archive_file ASC, question_no ASC
        `).bind(JSON.stringify(archiveFiles)).all();
      }

      const dedupedAssignments = dedupeClassExamAssignments(assignments.results || []);
      const exclusions = await loadClassAssignmentExclusions(env, dedupedAssignments.map(a => a.id));
      const identityData = await loadClinicQuestionIdentityData(env, sessions.results || []);
      // 시험 목록의 "자습 N명" 표시용. 반 하나를 한 번에 센다(시험마다 조회하지 않는다). 테이블이 없으면 필드를 싣지 않는다.
      const [selfStudyCounts, review] = await Promise.all([
        loadSelfStudyStudentCountsForClass(env, classId),
        teacherReview(env, currentTeacher, { classId, counts: true }),
      ]);
      const reviewCounts = new Map(review.rows.map(row => [row.assignment_id, row.students]));
      const listedAssignments = dedupedAssignments.map(a => ({
        ...a,
        ...(selfStudyCounts.available ? { self_study_students: selfStudyCounts.counts[String(a.id)] || 0 } : {}),
        ...(review.available ? { review_students: reviewCounts.get(a.id) || 0 } : {}),
      }));

      return jsonResponse({
        success: true,
        students: students.results,
        sessions: sessions.results,
        wrong_answers: wrongs.results,
        blueprints: blueprints.results,
        ...identityData,
        assignments: listedAssignments,
        exclusions
      });
    }

    if (method === 'GET' && id === 'by-grade') {
      const currentTeacher = await requireTeacher(request, env, teacher);
      if (!currentTeacher) return jsonResponse({ error: 'Unauthorized' }, 401);
      if (!isStaffUser(currentTeacher)) return jsonResponse({ error: 'Forbidden' }, 403);

      const baseClassId = normalizeOptionalText(url.searchParams.get('class') || url.searchParams.get('class_id'));
      const to = normalizeBoardDate(url.searchParams.get('to')) || getBoardDateOffset('', 0);
      const from = normalizeBoardDate(url.searchParams.get('from')) || getPreviousMonthDate(to);
      if (from > to) return jsonResponse({ success: false, error: 'invalid date range' }, 400);
      if (!baseClassId) {
        return jsonResponse({ error: 'class required', classes: [], class_students: [], students: [], sessions: [], wrong_answers: [], blueprints: [], assignments: [], exclusions: [], result_items: [], assignment_questions: [] }, 400);
      }
      if (!(await canAccessClass(currentTeacher, baseClassId, env))) {
        return jsonResponse({ error: 'Forbidden' }, 403);
      }

      const baseClass = await env.DB.prepare('SELECT id, grade FROM classes WHERE id = ? LIMIT 1').bind(baseClassId).first();
      if (!baseClass) {
        return jsonResponse({ error: 'class not found', classes: [], class_students: [], students: [], sessions: [], wrong_answers: [], blueprints: [], assignments: [], exclusions: [], result_items: [], assignment_questions: [] }, 404);
      }
      const grade = normalizeBoardGrade(baseClass.grade || '');
      if (!grade) {
        return jsonResponse({ error: 'grade required', classes: [], class_students: [], students: [], sessions: [], wrong_answers: [], blueprints: [], assignments: [], exclusions: [], result_items: [], assignment_questions: [] }, 400);
      }

      const classRes = await env.DB.prepare(`
        SELECT *
        FROM classes
        WHERE (is_active != 0 OR is_active IS NULL)
          AND REPLACE(COALESCE(grade, ''), ' ', '') = ?
        ORDER BY teacher_name ASC, name ASC
      `).bind(grade).all();
      const classes = classRes.results || [];
      const classIds = classes.map(row => String(row.id || '').trim()).filter(Boolean);
      if (!classIds.length) {
        return jsonResponse({ success: true, grade, from, to, classes: [], class_students: [], students: [], sessions: [], wrong_answers: [], blueprints: [], assignments: [], exclusions: [], result_items: [], assignment_questions: [] });
      }

      // JOIN으로 범위를 정한다. 학년 전체의 학생/응시 ID를 IN()에 나열하면
      // 101개부터 D1의 쿼리당 바인딩 100개 제한을 넘는다.
      const gradeClassWhere = `(c.is_active != 0 OR c.is_active IS NULL)
        AND REPLACE(COALESCE(c.grade, ''), ' ', '') = ?`;
      const examTables = await examReadTables(env.DB);
      const currentSessions = examTables.sessions;
      const [classStudentsRes, assignmentsRes, sessionsRes] = await Promise.all([
        env.DB.prepare(`
          SELECT cs.*
          FROM class_students cs JOIN classes c ON c.id = cs.class_id
          WHERE ${gradeClassWhere}
        `).bind(grade).all(),
        env.DB.prepare(`
          SELECT a.* ${examTables.ready ? ',g.mode AS grading_mode' : ''}
          FROM class_exam_assignments a JOIN classes c ON c.id = a.class_id
          ${examTables.ready ? 'LEFT JOIN exam_grade_paper g ON g.a=a.id' : ''}
          WHERE ${gradeClassWhere}
            AND SUBSTR(COALESCE(NULLIF(a.exam_date, ''), a.created_at, a.updated_at, ''), 1, 10) BETWEEN ? AND ?
          ORDER BY a.exam_date DESC, a.updated_at DESC
        `).bind(grade, from, to).all(),
        env.DB.prepare(`
          SELECT es.*
          FROM ${currentSessions} es JOIN classes c ON c.id = es.class_id
          WHERE ${gradeClassWhere}
            AND SUBSTR(COALESCE(NULLIF(es.exam_date, ''), es.created_at, es.updated_at, ''), 1, 10) BETWEEN ? AND ?
          ORDER BY es.exam_date DESC, es.id DESC
        `).bind(grade, from, to).all()
      ]);

      const classStudents = classStudentsRes.results || [];
      const [students, wrongs] = await Promise.all([
        env.DB.prepare(`
          SELECT DISTINCT s.id, s.name, s.school_name, s.grade, s.status
          FROM students s
          JOIN class_students cs ON cs.student_id = s.id
          JOIN classes c ON c.id = cs.class_id
          WHERE ${gradeClassWhere}
            AND COALESCE(s.status, '재원') IN ('재원', 'active')
        `).bind(grade).all(),
        env.DB.prepare(`
          SELECT wa.*
          FROM ${examTables.wrongs} wa
          JOIN ${currentSessions} es ON es.id = wa.session_id AND es.student_id=wa.student_id
          JOIN classes c ON c.id = es.class_id
          WHERE ${gradeClassWhere}
            AND SUBSTR(COALESCE(NULLIF(es.exam_date, ''), es.created_at, es.updated_at, ''), 1, 10) BETWEEN ? AND ?
        `).bind(grade, from, to).all()
      ]);

      const archiveFiles = [...new Set([
        ...(sessionsRes.results || []).map(row => row.archive_file),
        ...(assignmentsRes.results || []).map(row => row.archive_file)
      ].map(value => normalizeAssignmentArchiveFile(value || '')).filter(Boolean))];

      // 옛 데이터 소급 동기화(archive metadata revision/hash가 같을 때만 스킵됨).
      for (let offset = 0; offset < archiveFiles.length; offset += 4) {
        await Promise.all(archiveFiles.slice(offset, offset + 4).map(file => syncExamBlueprintsFromArchive(env, file)));
      }

      const blueprints = [];
      for (let offset = 0; offset < archiveFiles.length; offset += 100) {
        const files = archiveFiles.slice(offset, offset + 100);
        const bpMarkers = files.map(() => '?').join(',');
        const res = await env.DB.prepare(`
          SELECT *
          FROM exam_blueprints
          WHERE archive_file IN (${bpMarkers})
          ORDER BY archive_file ASC, question_no ASC
        `).bind(...files).all();
        blueprints.push(...(res.results || []));
      }

      const dedupedAssignments = dedupeClassExamAssignments(assignmentsRes.results || []);
      const exclusions = await loadClassAssignmentExclusions(env, dedupedAssignments.map(a => a.id));
      const identityData = await loadClinicQuestionIdentityData(env, sessionsRes.results || []);

      return jsonResponse({
        success: true,
        grade,
        from,
        to,
        classes,
        class_students: classStudents,
        students: students.results || [],
        sessions: sessionsRes.results || [],
        wrong_answers: wrongs.results || [],
        blueprints,
        ...identityData,
        assignments: dedupedAssignments,
        exclusions
      });
    }

    if (method === 'POST' && id === 'bulk-omr') {
      const currentTeacher = await requireTeacher(request, env, teacher);
      if (!currentTeacher) return jsonResponse({ error: 'Unauthorized' }, 401);

      const d = await request.json();
      const requestedAssignment = await loadClassExamAssignmentById(env, d.assignment_id);
      const requestedPaper = await gradingPaper(env, requestedAssignment);
      if (requestedPaper) {
        return gradingResponse(async () => {
          if (Array.isArray(d.rows) && d.rows.some(row => row?.assignment_id && row.assignment_id !== requestedAssignment.id))
            gradeError('OMR_ASSIGNMENT_CONTEXT_MISMATCH', 422);
          const rows = Array.isArray(d.rows)
            ? d.rows.filter(row => row?.intent === 'confirm' || Object.hasOwn(row || {}, 'items') ||
                Object.hasOwn(row || {}, 'changes'))
            : d.rows;
          return writeGrades(env, { assignment: requestedAssignment, paper: requestedPaper,
            teacher: currentTeacher, operation: 'teacher_bulk', input: { ...d, rows } });
        });
      }
      const examTitle = String(d.exam_title || '').trim();
      const examDate = String(d.exam_date || '').trim();
      const questionCount = Math.max(1, Math.min(80, parseInt(d.question_count, 10) || 0));
      const archiveFile = normalizeAssignmentArchiveFile(d.archive_file || '');
      const rows = Array.isArray(d.rows) ? d.rows : [];
      const sessionColumns = await getTableColumnSet(env, 'exam_sessions');

      if (!examTitle || !examDate || !questionCount) {
        return jsonResponse({ success: false, error: 'exam_title, exam_date, question_count required' }, 400);
      }
      if (!rows.length) {
        return jsonResponse({ success: false, error: 'rows required' }, 400);
      }

      const exam = {
        exam_title: examTitle,
        exam_date: examDate,
        question_count: questionCount,
        archive_file: d.archive_file || archiveFile
      };
      const inputs = rows.flatMap((row, index) => {
        const studentId = normalizeOptionalText(row?.student_id);
        if (!studentId) return [];
        return [{
          row, index,
          requestedSessionId: normalizeOptionalText(row.session_id),
          selectionInput: {
            ...exam,
            student_id: studentId,
            class_id: normalizeOptionalText(row.class_id),
            assignment_id: row.assignment_id || d.assignment_id
          }
        }];
      });
      if (!inputs.length) {
        return jsonResponse({ success: false, error: 'valid rows required' }, 400);
      }

      const studentIds = [...new Set(inputs.map(({ selectionInput }) => selectionInput.student_id))];
      const allowedClassIds = await getAllowedClassIds(env, currentTeacher);
      const canWriteClass = classId => !classId || allowedClassIds === null || allowedClassIds.includes(classId);
      for (let offset = 0; offset < studentIds.length; offset += 99) {
        const chunk = studentIds.slice(offset, offset + 99);
        const allowed = await canAccessStudentsBatch(currentTeacher, chunk, env);
        const denied = chunk.find(id => !allowed.has(id));
        if (denied) return jsonResponse({ error: 'Forbidden', student_id: denied }, 403);
      }
      for (const { selectionInput } of inputs) {
        if (!canWriteClass(selectionInput.class_id)) {
          return jsonResponse({ error: 'Forbidden', class_id: selectionInput.class_id }, 403);
        }
      }

      // Read existing and inferred sessions in one D1 call before validating the rows.
      const candidates = await env.DB.batch(inputs.map(({ requestedSessionId, selectionInput }) => requestedSessionId
        ? env.DB.prepare('SELECT * FROM exam_sessions WHERE id = ? LIMIT 1').bind(requestedSessionId)
        : prepareExamSessionIdentityLookup(env, sessionColumns, selectionInput)));
      const bulkContext = createBulkOmrAssignmentContext(env);
      const gradingPapers = new Map();
      const sessionRows = [];
      for (const [position, { row, index, requestedSessionId, selectionInput }] of inputs.entries()) {
        const studentId = selectionInput.student_id;
        const wrongIds = normalizeWrongIds(row.wrong_ids, questionCount);
        const found = candidates[position].results || [];
        const existing = requestedSessionId ? found[0] : selectExamSessionByIdentity(found, questionCount);
        if (existing?.ambiguous) return jsonResponse({ success: false, error: 'OMR_SESSION_ID_REQUIRED' }, 409);

        let selectedSession = null;
        let selectedAssignment = null;
        if (existing || requestedSessionId) {
          const selection = await validateTeacherOmrSessionSelection(env, selectionInput, existing, bulkContext);
          if (selection.error) return jsonResponse({ success: false, error: selection.error }, selection.status);
          selectedSession = selection.session;
          selectedAssignment = selection.assignment;
        } else if (normalizeOptionalText(selectionInput.assignment_id)) {
          const validation = await validateTeacherOmrAssignment(env, selectionInput, selectionInput.assignment_id, null, bulkContext);
          if (validation.error) return jsonResponse({ success: false, error: validation.error }, validation.status);
          selectedAssignment = validation.assignment;
        }

        const classId = selectedSession?.class_id ? String(selectedSession.class_id) : selectionInput.class_id;
        if (!canWriteClass(classId)) {
          return jsonResponse({ error: 'Forbidden', class_id: classId }, 403);
        }

        const sessionId = selectedSession?.id || `ex_${Date.now()}_${index}_${Math.random().toString(36).slice(2, 8)}`;
        const score = Math.round(((questionCount - wrongIds.length) / questionCount) * 100);
        const inferredMeta = !selectedSession && !selectedAssignment
          ? await bulkContext.inferAssignment(classId, { ...exam, archive_file: archiveFile }) : null;
        const assignmentMeta = {
          assignment_id: normalizeOptionalText(selectedAssignment?.id || inferredMeta?.assignment_id),
          pack_id: normalizeOptionalText(row.pack_id || d.pack_id || selectedSession?.pack_id) ||
            normalizeOptionalText(selectedAssignment?.pack_id || inferredMeta?.pack_id)
        };
        const candidateAssignmentId = assignmentMeta.assignment_id || selectedSession?.assignment_id;
        if (candidateAssignmentId) {
          if (!gradingPapers.has(candidateAssignmentId)) {
            const assignment = selectedAssignment || await bulkContext.loadAssignment(candidateAssignmentId);
            gradingPapers.set(candidateAssignmentId, await gradingPaper(env, assignment));
          }
          const paper = gradingPapers.get(candidateAssignmentId);
          if (paper) return jsonResponse({ success: false,
            code: paper.schemaRequired ? 'GRADE_SCHEMA_REQUIRED' : 'GRADE_CLIENT_UPGRADE_REQUIRED' }, paper.schemaRequired ? 503 : 428);
        }
        if (selectedSession?.id && await protectedGradeSessions(env, [selectedSession.id]))
          return jsonResponse({ success: false, code: 'LEGACY_HOLD_REVIEW_REQUIRED', error: 'LEGACY_HOLD_REVIEW_REQUIRED' }, 409);
        if (inferredMeta?.assignment_id && (await bulkContext.loadExclusions(inferredMeta.assignment_id)).has(studentId)) {
          return jsonResponse({ success: false, error: 'assignment excluded for student' }, 403);
        }
        const resultHash = row.result_hash || d.result_hash || buildResultHash({
          student_id: studentId,
          class_id: classId,
          exam_title: examTitle,
          exam_date: examDate,
          archive_file: archiveFile,
          question_count: questionCount,
          score,
          wrong_ids: wrongIds,
          pack_id: assignmentMeta.pack_id,
          assignment_id: assignmentMeta.assignment_id
        });
        sessionRows.push({
          sessionId,
          studentId,
          classId,
          wrongIds,
          score,
          assignmentId: assignmentMeta.assignment_id,
          packId: assignmentMeta.pack_id,
          allowBlueprintSnapshot: !selectedSession?.id && !assignmentMeta.assignment_id,
          resultHash,
          analysisStatus: resolveNextAnalysisStatus(selectedSession, resultHash)
        });
      }

      const stmts = [];
      for (const row of sessionRows) {
        stmts.push(buildExamSessionUpsert(env, sessionColumns, {
          ...row,
          examTitle,
          examDate,
          questionCount,
          archiveFile
        }));
        stmts.push(env.DB.prepare('DELETE FROM wrong_answers WHERE session_id = ?').bind(row.sessionId));
        for (const qId of row.wrongIds) {
          stmts.push(env.DB.prepare('INSERT INTO wrong_answers (session_id, question_id, student_id) VALUES (?, ?, ?)').bind(row.sessionId, qId, row.studentId));
        }
      }

      const resultOptions = {
        batchStatements: stmts,
        blueprintSnapshotCache: new Map(),
        assignmentSnapshotCache: new Map()
      };
      for (const row of sessionRows) {
        await saveAssessmentResultItems(env, {
          session_id: row.sessionId,
          assignment_id: row.assignmentId,
          allowBlueprintSnapshot: row.allowBlueprintSnapshot,
          pack_id: row.packId,
          student_id: row.studentId,
          class_id: row.classId,
          exam_title: examTitle,
          exam_date: examDate,
          archive_file: archiveFile,
          question_count: questionCount,
          score: row.score,
          wrong_ids: row.wrongIds,
          result_hash: row.resultHash
        }, resultOptions);
      }
      await env.DB.batch(stmts);
      return jsonResponse({ success: true, saved: sessionRows.length });
    }

    if (method === 'PATCH') {
      const currentTeacher = await requireTeacher(request, env, teacher);
      if (!currentTeacher) return jsonResponse({ error: 'Unauthorized' }, 401);
      const d = await request.json();
      if (!(await canAccessStudent(currentTeacher, d.student_id, env))) return jsonResponse({ error: 'Forbidden' }, 403);
      const sessionColumns = await getTableColumnSet(env, 'exam_sessions');
      const questionCount = d.question_count || 0;
      const wrongIds = normalizeWrongIds(d.wrong_ids, Math.max(1, Math.min(80, parseInt(questionCount, 10) || 80)));
      const archiveFile = normalizeAssignmentArchiveFile(d.archive_file || '');
      const selectionInput = {
        student_id: d.student_id,
        class_id: d.class_id || null,
        assignment_id: d.assignment_id || null,
        exam_title: d.exam_title,
        exam_date: d.exam_date,
        question_count: questionCount,
        archive_file: d.archive_file || archiveFile
      };
      const bodySessionId = normalizeOptionalText(d.session_id);
      if (id !== 'new' && bodySessionId && bodySessionId !== id)
        return jsonResponse({ success: false, error: 'OMR_SESSION_CONTEXT_MISMATCH' }, 409);
      const explicitSessionId = id !== 'new' ? id : bodySessionId;
      const explicitSession = explicitSessionId
        ? await env.DB.prepare('SELECT * FROM exam_sessions WHERE id=?').bind(explicitSessionId).first() : null;
      const gradingAssignment = await loadClassExamAssignmentById(env, explicitSession?.assignment_id || d.assignment_id);
      const paper = await gradingPaper(env, gradingAssignment);
      if (paper) {
        if ((d.assignment_id && d.assignment_id !== gradingAssignment.id) ||
            (explicitSession && explicitSession.student_id !== d.student_id))
          return jsonResponse({ success: false, code: 'OMR_SESSION_CONTEXT_MISMATCH' }, 403);
        return gradingResponse(() => writeGrades(env, {
          assignment: gradingAssignment, paper, teacher: currentTeacher, studentId: d.student_id,
          operation: 'teacher_grade', input: { ...d, ...(explicitSessionId && { session_id: explicitSessionId }) },
        }));
      }
      let selectedSession = null;
      let selectedAssignment = null;
      if (explicitSessionId) {
        const selection = await loadTeacherOmrSessionSelection(env, selectionInput, explicitSessionId);
        if (selection.error) return jsonResponse({ success: false, error: selection.error }, selection.status);
        selectedSession = selection.session;
      } else {
        const existing = await findExistingExamSessionByIdentity(env, selectionInput);
        if (existing?.ambiguous) return jsonResponse({ success: false, error: 'OMR_SESSION_ID_REQUIRED' }, 409);
        if (existing?.id) {
          const selection = await loadTeacherOmrSessionSelection(env, selectionInput, existing.id);
          if (selection.error) return jsonResponse({ success: false, error: selection.error }, selection.status);
          selectedSession = selection.session;
        }
      }

      const classId = normalizeOptionalText(selectedSession?.class_id || d.class_id);
      if (classId && !(await canAccessClass(currentTeacher, classId, env)))
        return jsonResponse({ error: 'Forbidden', class_id: classId }, 403);
      if (selectedSession?.assignment_id) {
        selectedAssignment = await loadClassExamAssignmentById(env, selectedSession.assignment_id);
      } else if (!selectedSession && d.assignment_id) {
        const validation = await validateTeacherOmrAssignment(env, { ...selectionInput, class_id: classId }, d.assignment_id);
        if (validation.error) return jsonResponse({ success: false, error: validation.error }, validation.status);
        selectedAssignment = validation.assignment;
      }

      const sid = selectedSession?.id || `ex_${Date.now()}`;
      const existingSession = selectedSession?.id
        ? await loadExistingExamSession(env, sessionColumns, selectedSession.id)
        : null;
      const assignmentMeta = selectedSession
        ? (selectedSession.assignment_id
          ? await resolveExamAssignmentMeta(env, {
            assignment_id: selectedSession.assignment_id,
            pack_id: d.pack_id || selectedSession.pack_id
          })
          : { assignment_id: null, pack_id: normalizeOptionalText(d.pack_id || selectedSession.pack_id) })
        : selectedAssignment
          ? { assignment_id: selectedAssignment.id, pack_id: normalizeOptionalText(d.pack_id || selectedAssignment.pack_id) }
          : await resolveExamAssignmentMeta(env, {
            assignment_id: d.assignment_id,
            pack_id: d.pack_id,
            class_id: classId,
            exam_title: d.exam_title,
            exam_date: d.exam_date,
            archive_file: archiveFile
          });
      if (assignmentMeta.assignment_id && await isStudentExcludedFromAssignment(env, assignmentMeta.assignment_id, d.student_id)) {
        return jsonResponse({ success: false, error: 'assignment excluded for student' }, 403);
      }
      const inferredGradeAssignment = selectedAssignment || await loadClassExamAssignmentById(env, assignmentMeta.assignment_id);
      const inferredGradePaper = await gradingPaper(env, inferredGradeAssignment);
      if (inferredGradePaper)
        return gradingResponse(() => writeGrades(env, {
          assignment: inferredGradeAssignment, paper: inferredGradePaper, teacher: currentTeacher, studentId: d.student_id,
          operation: 'teacher_grade', input: { ...d, ...(selectedSession?.id && { session_id: selectedSession.id }) },
        }));
      if (selectedSession?.id && await protectedGradeSessions(env, [selectedSession.id]))
        return jsonResponse({ success: false, code: 'LEGACY_HOLD_REVIEW_REQUIRED', error: 'LEGACY_HOLD_REVIEW_REQUIRED' }, 409);
      const resultHash = d.result_hash || buildResultHash({
        student_id: d.student_id,
        class_id: classId,
        exam_title: d.exam_title,
        exam_date: d.exam_date,
        archive_file: archiveFile,
        question_count: questionCount,
        score: d.score,
        wrong_ids: wrongIds,
        pack_id: assignmentMeta.pack_id,
        assignment_id: assignmentMeta.assignment_id
      });
      const analysisStatus = resolveNextAnalysisStatus(existingSession, resultHash);
      const stmts = [
        buildExamSessionUpsert(env, sessionColumns, {
          sessionId: sid,
          studentId: d.student_id,
          examTitle: d.exam_title,
          score: d.score,
          examDate: d.exam_date,
          questionCount,
          classId,
          archiveFile,
          assignmentId: assignmentMeta.assignment_id,
          packId: assignmentMeta.pack_id,
          resultHash,
          analysisStatus
        }),
        env.DB.prepare('DELETE FROM wrong_answers WHERE session_id = ?').bind(sid)
      ];
      for (const qId of wrongIds) stmts.push(env.DB.prepare('INSERT INTO wrong_answers (session_id, question_id, student_id) VALUES (?, ?, ?)').bind(sid, qId, d.student_id));
      await env.DB.batch(stmts);
      await saveAssessmentResultItems(env, {
        session_id: sid,
        assignment_id: assignmentMeta.assignment_id,
        allowBlueprintSnapshot: !selectedSession?.id && !assignmentMeta.assignment_id,
        pack_id: assignmentMeta.pack_id,
        student_id: d.student_id,
        class_id: classId,
        exam_title: d.exam_title,
        exam_date: d.exam_date,
        archive_file: archiveFile,
        question_count: questionCount,
        score: d.score,
        wrong_ids: wrongIds,
        result_hash: resultHash
      });
      return jsonResponse({ success: true, id: sid });
    }

    if (method === 'DELETE' && path[3] === 'wrongs') {
      const currentTeacher = await requireTeacher(request, env, teacher);
      if (!currentTeacher) return jsonResponse({ error: 'Unauthorized' }, 401);

      const session = await env.DB.prepare('SELECT student_id FROM exam_sessions WHERE id = ?').bind(id).first();
      if (!session) return jsonResponse({ success: false, error: 'session not found' }, 404);
      if (!(await canAccessStudent(currentTeacher, session.student_id, env))) {
        return jsonResponse({ error: 'Forbidden' }, 403);
      }
      return jsonResponse({ success: false, code: 'USE_INPUT_RESET', error: 'USE_INPUT_RESET',
        message: '원내평가에서 점수와 오답을 함께 수정하거나 입력을 초기화하세요.' }, 409);
    }

    if (method === 'DELETE') {
      const currentTeacher = await requireTeacher(request, env, teacher);
      if (!currentTeacher) return jsonResponse({ error: 'Unauthorized' }, 401);

      const session = await env.DB.prepare('SELECT student_id FROM exam_sessions WHERE id = ?').bind(id).first();
      if (!session) return jsonResponse({ success: false, error: 'session not found' }, 404);
      if (!(await canAccessStudent(currentTeacher, session.student_id, env))) {
        return jsonResponse({ error: 'Forbidden' }, 403);
      }
      if (await protectedGradeSessions(env, [id]))
        return jsonResponse({ success: false, code: 'USE_INPUT_RESET', error: 'USE_INPUT_RESET' }, 409);

      await env.DB.batch([
        env.DB.prepare('DELETE FROM wrong_answers WHERE session_id = ?').bind(id),
        env.DB.prepare('DELETE FROM exam_sessions WHERE id = ?').bind(id)
      ]);
      return jsonResponse({ success: true });
    }
  }

  return null;
}
