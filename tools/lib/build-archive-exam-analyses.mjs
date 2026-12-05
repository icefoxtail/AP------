import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import analysis from '../../apmath/js/archive-exam-analysis.js';
import diagnostic from '../../archive/assessment/diagnostic-report-data.js';
import { runJs } from '../../archive/tools/intelligence/sync-question-identity-map-v1.mjs';
import { EXAM_LIST_INPUTS } from './build-exam-list.mjs';

const rootDir = fileURLToPath(new URL('../../', import.meta.url));
const catalogPath = EXAM_LIST_INPUTS[0];
const taxonomyPath = 'archive/data/meta-foundation/compiled/taxonomy_registry.json';
const shardDir = 'archive/data/archive2-source-verification/v1/';
const metaDir = 'archive/data/question-metadata/v1/';
const prefix = 'archive/' + analysis.directory;
const sha256 = value => crypto.createHash('sha256').update(value).digest('hex');
const json = (root, name) => JSON.parse(fs.readFileSync(path.join(root, name), 'utf8'));
const identityMatches = (file, number, ordinal, record) => record?.identityStatus === 'VERIFIED' &&
    /^qid_v1_[a-f0-9]{64}$/u.test(record.questionUid) && record.sourceFile === file &&
    record.identitySourceFile === file && record.sourceOrdinal === ordinal && record.identitySourceOrdinal === ordinal &&
    analysis.questionNo({ id: record.sourceQuestionNo }) === number;
const exact = (file, no, ordinal, record, meta) => meta?.sourceArchiveFile === file &&
    meta.sourceOrdinal === ordinal && analysis.questionNo({ id: meta.sourceQuestionNo }) === no &&
    meta.questionUid === record.questionUid && Boolean(record.sourceFingerprint) && meta.sourceFingerprint === record.sourceFingerprint;
const reviewed = value => /^(?:reviewed_pass|pass|approved(?:_semantic_review|_review2)?)$/i.test(String(value ?? ''));
const validPath = file => /^original\/(?:middle|high)\/[^\\%?#\x00-\x1f]+\.js$/u.test(file) &&
    file.split('/').every(segment => segment && segment !== '.' && segment !== '..');

export function mergeVerifiedRow(file, raw, ordinal, inline, record, meta, labelOf) {
    if (!raw || !identityMatches(file, inline.no, ordinal, record) || record.rawQuestionHash !== sha256(JSON.stringify(raw))) {
        for (const field of ['difficulty', 'unit', 'type', 'basis']) {
            if (inline.status[field] === 'missing') inline.status[field] = 'unavailable';
        }
        return inline;
    }
    const approved = exact(file, inline.no, ordinal, record, meta);
    const proof = inline.provenance;
    const status = inline.status;
    const difficulty = analysis.level(record.difficultyBucket);
    if (difficulty != null) {
        if (inline.difficulty == null) {
            inline.difficulty = difficulty;
            status.difficulty = 'verified';
            proof.difficulty = 'verified-source';
        } else if (inline.difficulty !== difficulty) {
            // The difficulty already attached to the exact source remains visible.
            // Record the competing registration value for review without relabeling the question.
            inline.registeredDifficulty = difficulty;
        }
    }
    const unit = String(record.standardUnit || (approved && (reviewed(meta.reviewStatus) ||
        reviewed(meta.fieldStatus?.standardUnit)) ? meta.standardUnit || '' : '')).trim();
    if (unit && !inline.unit) {
        inline.unit = unit;
        status.unit = 'verified';
        proof.unit = 'verified-source';
    }
    if (inline.type && inline.type === inline.unit) {
        inline.type = '';
        status.type = 'missing';
    }
    const type = analysis.typeLabel({ problemTypeKey: record.problemTypeKey, templateKey: record.templateKey }, inline.unit, labelOf);
    if (type) {
        inline.type = type;
        status.type = 'verified';
        proof.type = 'verified-source';
    } else if (!inline.type && (meta?.problemTypeKey || meta?.templateKey)) {
        status.type = 'review';
    }
    const basis = approved && (reviewed(meta.reviewStatus) || reviewed(meta.metadataStatus) ||
        reviewed(meta.fieldStatus?.primaryMethod)) &&
        (!meta.problemTypeKey || (meta.problemTypeKey === record.problemTypeKey &&
            (!meta.templateKey || meta.templateKey === record.templateKey)));
    const method = basis ? String(meta.primaryMethod ?? '').trim() : '';
    const decisive = basis ? String(meta.decisiveStep ?? '').trim() : '';
    if (method || decisive) {
        inline.method = method || inline.method;
        inline.decisive = decisive || inline.decisive;
        status.basis = 'verified';
        proof.basis = 'approved-metadata';
    } else if (!inline.method && !inline.decisive && meta &&
        (meta.primaryMethod || meta.decisiveStep || status.type === 'review')) {
        status.basis = 'review';
    }
    return inline;
}

export function schoolExamRows(root) {
    const catalog = json(root, catalogPath);
    const rows = catalog.exams.filter(exam => validPath(exam.file) && exam.school);
    if (!rows.length || new Set(rows.map(exam => exam.file)).size !== rows.length) {
        throw new Error('School exam list is empty or has duplicate paths.');
    }
    return rows;
}

export function buildArchiveExamAnalyses(root, { onExam, files } = {}) {
    const labelOf = diagnostic.createTypeLabelOf(json(root, taxonomyPath));
    const entries = [];
    const requested = files && new Set(files);
    for (const exam of schoolExamRows(root)) {
        const file = exam.file;
        if (requested && !requested.has(file)) continue;
        const source = 'archive/exams/' + file;
        const key = sha256(file);
        const shardPath = shardDir + key + '.json';
        const metaPath = metaDir + key + '.json';
        const located = [catalogPath, taxonomyPath, source];
        let raw, bank;
        try {
            raw = analysis.normalizeSource(fs.readFileSync(path.join(root, source), 'utf8'));
            bank = runJs(file, raw);
        } catch (error) {
            onExam?.({ exam, error: error.code === 'ENOENT' ? 'source_missing' : 'source_unreadable' });
            continue;
        }
        const sourceSha256 = sha256(raw);
        let shard, meta;
        try {
            shard = json(root, shardPath);
            located.push(shardPath);
        } catch {
            // A newly registered or unreadable shard leaves source-based fields available.
        }
        try {
            const rows = json(root, metaPath);
            if (Array.isArray(rows)) {
                meta = new Map();
                for (const row of rows) {
                    if (!Number.isInteger(row?.sourceOrdinal)) continue;
                    meta.set(row.sourceOrdinal, meta.has(row.sourceOrdinal) ? null : row);
                }
                located.push(metaPath);
            }
        } catch {
            // Metadata is optional and is only used after the identity checks below.
        }
        const current = shard?.schemaVersion === 'archive2-source-verification-v1' &&
            shard.sourceFile === file && shard.sourceSha256 === sourceSha256 &&
            Array.isArray(shard.records) && shard.records.length === bank.length;
        const questions = Array.from(bank, (question, index) => {
            const row = analysis.inlineRow(question, index, labelOf);
            return mergeVerifiedRow(file, question, index + 1, row, current ? shard.records[index] : null,
                meta?.get(index + 1), labelOf);
        });
        const declaredPoints = exam.totalPoints ?? exam.totalScore ?? null;
        const data = { schemaVersion: analysis.schema, sourceFile: file, sourceSha256, declaredPoints, questions };
        const content = Buffer.from(JSON.stringify(data) + '\n', 'utf8');
        const result = {
            path: prefix + key + '.json', content, bytes: content.byteLength, sourceBytes: 0,
            reasons: ['School exam analysis derived from current source and registered metadata.'],
            examAnalysisInputs: located
        };
        entries.push(result);
        onExam?.({ exam, bank, data, labelOf, current });
    }
    return entries;
}

export const isExamAnalysisOutput = pathname =>
    pathname.startsWith(prefix) && /^[a-f0-9]{64}\.json$/.test(pathname.slice(prefix.length));

const fields = ['difficulty', 'points', 'unit', 'type', 'basis'];
export function buildAnalysisAudit(root) {
    const results = [];
    const unresolved = new Map();
    const add = (sourceFile, number, field, reason) => {
        const key = JSON.stringify([sourceFile, number, field]);
        unresolved.set(key, { key, sourceFile, number, field, reason });
    };
    buildArchiveExamAnalyses(root, {
        onExam({ exam, bank, data, labelOf, current, error }) {
            const { file, qCount } = exam;
            const row = { sourceFile: file, registered: qCount, questions: bank?.length || qCount, before: {}, after: {} };
            results.push(row);
            if (!data) {
                add(file, '', 'source', error);
                return;
            }
            if (!current) add(file, '', 'binding', 'source_revision_unverified');
            if (qCount !== bank.length) add(file, '', 'source', 'question_count_mismatch');
            const points = analysis.pointsSummary(data.questions, data.declaredPoints);
            if (points.mismatch) add(file, '', 'total', 'declared_total_mismatch');
            for (const [index, question] of data.questions.entries()) {
                const raw = bank[index];
                const unit = String(raw.standardUnit || raw.standard_unit || raw.unit || '').trim();
                const stem = String(raw.content || raw.question || '').trim();
                const previous = {
                    difficulty: analysis.level(raw.difficultyBucket),
                    points: Number(raw.points ?? raw.point ?? raw.score ?? raw.allocation ??
                        stem.match(/(?:\(|\[)\s*(\d+(?:\.\d+)?)\s*점\s*(?:\)|\])\s*$/u)?.[1]) > 0,
                    unit, type: analysis.typeLabel(raw, unit, labelOf),
                    basis: Boolean(String(raw.primaryMethod || raw.method || raw.decisiveStep || '').trim())
                };
                const shown = fields.filter(field => question.status[field] === 'verified');
                if (question.registeredDifficulty) add(file, question.no, 'difficulty', 'differs_from_current_source');
                for (const field of fields) {
                    if (previous[field]) row.before[field] = (row.before[field] || 0) + 1;
                    if (shown.includes(field)) row.after[field] = (row.after[field] || 0) + 1;
                    else add(file, question.no, field, question.status[field]);
                }
                if (fields.every(field => previous[field])) row.before.all = (row.before.all || 0) + 1;
                if (shown.length === fields.length) row.after.all = (row.after.all || 0) + 1;
            }
        }
    });
    const totals = side => Object.fromEntries([...fields, 'all'].map(field => {
        const count = { questions: 0, full: 0, partial: 0, none: 0 };
        for (const row of results) {
            const shown = row[side][field] || 0;
            count.questions += shown;
            count[shown === 0 ? 'none' : shown === row.questions ? 'full' : 'partial']++;
        }
        return [field, count];
    }));
    const summary = { exams: results.length, questions: results.reduce((sum, row) => sum + row.questions, 0),
        before: totals('before'), after: totals('after'), unresolved: unresolved.size };
    return { summary, exams: results, unresolved: [...unresolved.values()] };
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
    const [command, output, checkout = rootDir] = process.argv.slice(2);
    if (command !== '--audit' || !output) throw new Error('Usage: build-archive-exam-analyses.mjs --audit <output.json> [checkout]');
    const result = buildAnalysisAudit(path.resolve(checkout));
    fs.mkdirSync(path.dirname(path.resolve(output)), { recursive: true });
    fs.writeFileSync(output, JSON.stringify(result) + '\n');
    console.log(JSON.stringify(result.summary));
}
