(function (root, factory) {
    const node = typeof module === 'object' && module.exports;
    const diagnostic = node ? require('../../archive/assessment/diagnostic-report-data.js') : root.DiagnosticReportData;
    const analysis = factory(diagnostic);
    if (node) module.exports = analysis;
    else root.ArchiveExamAnalysis = analysis;
})(globalThis, function (Diagnostic) {
    'use strict';

    const schema = 'archive-exam-analysis-v1';
    const directory = 'data/exam-analysis-v1/';
    const text = value => String(value ?? '').trim();
    const level = value => /^[1-5]$/.test(text(value)) ? Number(value) : null;
    const missingLabel = {
        missing: '미등록', review: '검토 보류', conflict: '확인 필요', unavailable: '연결 실패'
    };
    const scoreNumber = '\\d{1,3}(?:\\.\\d{1,3})?';
    const scoreValue = new RegExp('^(' + scoreNumber + ')\\s*(?:점)?$', 'u');
    const marker = new RegExp(
        '[\\[(（［]\\s*(?:부분\\s*점수\\s*(?:있음|부여)\\s*[,，:]?\\s*)?(' + scoreNumber +
        ')\\s*점(?:\\s*[,，:]?\\s*부분\\s*점수\\s*(?:있음|없음|부여)\\.?|[,，][^\\[\\]()\\n]{1,48}점수\\s*부여)?\\s*[\\])）］]', 'gu'
    );
    const explicitTotal = new RegExp('(?:문항\\s*총점|총점|총|문항\\s*배점)\\s*[:：]?\\s*(' + scoreNumber +
        ')\\s*점(?=\\s*(?:$|[)\\]）］,，]|\\n))', 'gu');
    const partHeading = /(?:^|\n)\s*(?:(?:\d{1,2}-)?\((\d{1,2})\)[.]?|\d{1,2}-(\d{1,2})[.)]?|(\d{1,2})\))(?=\s|[$가-힣])/gu;
    const sharedScore = /(?:\d+\s*번?\s*(?:~|～|∼|–|부터)\s*\d+\s*번|\d+\s*번\s*(?:과|및|,)\s*\d+\s*번).{0,26}(?:총점|총\s*\d+\s*점|합계|배점)/su;

    function positiveScore(value) {
        const match = scoreValue.exec(text(value));
        return match && Number(match[1]) > 0 ? Number(match[1]) : null;
    }

    function score(question = {}) {
        const explicit = ['points', 'point', 'score', 'allocation'].map(key => question[key])
            .filter(value => typeof value === 'number' || typeof value === 'string' && text(value));
        const fields = explicit.map(positiveScore);
        const stem = text(question.content || question.question)
            .replace(/<br\s*\/?>|<\/?(?:p|div|li|tr)\b[^>]*>/giu, '\n')
            .replace(/<\/?[a-z][\w:-]*(?:\s[^<>]*?)?\s*\/?>/giu, '')
            .replace(/&nbsp;|&#160;/gi, ' ').replace(/\\n(?![A-Za-z])/gu, '\n');
        const tagged = [...stem.matchAll(marker)];
        const totals = [...stem.matchAll(explicitTotal)].map(match => Number(match[1]));
        const headings = [...stem.matchAll(partHeading)];
        const topMarkers = tagged.filter(match => match.index < (headings[0]?.index ?? Infinity));
        const partTotals = headings.map((heading, index) => {
            const scores = tagged.filter(match => match.index >= heading.index &&
                match.index < (headings[index + 1]?.index ?? Infinity));
            return scores.length === 1 ? Number(scores[0][1]) : null;
        });
        const result = (points, status, source = '') => ({ points, status, source });
        const agree = values => new Set(values).size <= 1;
        const sum = values => Math.round(values.reduce((total, value) => total + value, 0) * 1000) / 1000;
        const form = text(question.questionType);
        const written = ['서술형', '서답형', '주관식', '논술형', '단답형'].includes(form) ||
            /(?:서술형|서답형|주관식|풀이\s*과정.{0,12}서술)/su.test(stem);
        const top = topMarkers.map(match => Number(match[1]));
        const ending = topMarkers.at(-1);
        // Some written questions enclose the component scores in parentheses and print
        // a bracketed whole-question total after all the conditions.
        const bracketedTotal = written && top.length >= 3 && ending[0].startsWith('[') &&
            !stem.slice(ending.index + ending[0].length).trim() &&
            topMarkers.slice(0, -1).every(match => match[0].startsWith('(')) && sum(top.slice(0, -1)) === top.at(-1);
        const whole = bracketedTotal ? [top.at(-1)] : top;
        const fieldPoints = fields.filter(Number.isFinite);
        if (!agree(fieldPoints) || !agree(totals) || !agree(whole)) return result(null, 'conflict');
        if (sharedScore.test(stem) && !fieldPoints.length) return result(null, 'review');
        const componentsComplete = partTotals.length >= 2 && partTotals.every(value => value > 0) &&
            headings.every((heading, index) => Number(heading[1] ?? heading[2] ?? heading[3]) === index + 1);
        if (written && whole.length > 1 && !totals.length && !fieldPoints.length && !componentsComplete) {
            return result(null, 'review');
        }
        const total = fieldPoints[0] ?? totals[0] ?? whole[0];
        if (total != null) {
            const conflict = total <= 0 || [...totals, ...whole].some(value => value !== total)
                || (componentsComplete && sum(partTotals) !== total);
            return conflict ? result(null, 'conflict')
                : result(total, 'verified', fieldPoints.length ? 'source-field' : 'source-stem');
        }
        if (written && componentsComplete) return result(sum(partTotals), 'verified', 'source-subparts');
        return result(null, tagged.length || fields.length ? 'review' : 'missing');
    }

    function questionNo(question, fallback) {
        const id = text(question?.questionNo ?? question?.question_no ?? question?.no ??
            question?.number ?? question?.id ?? question?.qid);
        const simple = /^(?:Q)?(\d+)(?:번)?$/i.exec(id);
        return simple ? String(Number(simple[1])) : id || String(fallback ?? '');
    }

    function typeLabel(question, unit, labelFor) {
        const type = text(Diagnostic.getQuestionTypeLabel(question, labelFor));
        return type === unit || /^(?:유형\s*미분류|미분류|미등록|미확인|객관식|선택형|단답형|서답형|서술형|논술형|주관식|[-—])$/u.test(type)
            ? '' : type;
    }

    function inlineRow(question, index, labelFor, unavailable = false) {
        const row = question || {};
        const points = score(row);
        const unit = text(row.standardUnit || row.standard_unit || row.unit);
        const type = typeLabel(row, unit, labelFor);
        const method = text(row.primaryMethod || row.primary_method || row.method);
        const decisive = text(row.decisiveStep || row.decisive_step);
        const difficulty = level(row.difficultyBucket);
        const whenEmpty = unavailable ? 'unavailable' : 'missing';
        return {
            no: questionNo(row, index + 1), difficulty, points: points.points,
            form: text(row.questionType), unit, type, method, decisive,
            status: {
                difficulty: difficulty ? 'verified' : whenEmpty, points: points.status,
                unit: unit ? 'verified' : whenEmpty, type: type ? 'verified' : whenEmpty,
                basis: method || decisive ? 'verified' : whenEmpty
            },
            provenance: { points: points.source, ...(difficulty ? { difficulty: 'source-field' } : {}) }
        };
    }

    function boundRows(document, file, sha256, bank) {
        if (!sha256 || document?.schemaVersion !== schema || document.sourceFile !== file ||
            document.sourceSha256 !== sha256 || !Array.isArray(document.questions) || document.questions.length !== bank.length) return null;
        const statuses = new Set(['verified', ...Object.keys(missingLabel)]);
        const valid = (row, index) => row?.no === questionNo(bank[index], index + 1) &&
            (row.difficulty === null || level(row.difficulty) === row.difficulty) &&
            (row.points === null || Number.isFinite(row.points) && row.points > 0) &&
            ['form', 'unit', 'type', 'method', 'decisive'].every(field => typeof row[field] === 'string') &&
            ['difficulty', 'points', 'unit', 'type', 'basis'].every(field => statuses.has(row.status?.[field]));
        return document.questions.every(valid) ? document.questions : null;
    }

    function pointsSummary(rows, declared) {
        const verified = rows.filter(row => Number.isFinite(row.points));
        const count = verified.length;
        const total = Math.round(verified.reduce((sum, row) => sum + row.points, 0) * 1000) / 1000;
        const expected = positiveScore(declared);
        const complete = count > 0 && count === rows.length;
        const mismatch = expected !== null && (total > expected || complete && total !== expected);
        const conflict = mismatch || rows.some(row => row.status?.points === 'conflict');
        return { count, total, expected, complete, conflict, mismatch };
    }

    function normalizeSource(text) {
        return text.replace(/^\uFEFF/u, '').replace(/\r\n/g, '\n');
    }

    async function digest(text) {
        const hash = await globalThis.crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
        return Array.from(new Uint8Array(hash), byte => byte.toString(16).padStart(2, '0')).join('');
    }

    return { schema, directory, level, missingLabel, score, questionNo, typeLabel, inlineRow, boundRows,
        pointsSummary, normalizeSource, digest };
});
