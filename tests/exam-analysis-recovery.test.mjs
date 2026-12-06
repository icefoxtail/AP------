import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import vm from 'node:vm';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import model from '../apmath/js/archive-counsel-model.js';
import analysis from '../apmath/js/archive-exam-analysis.js';
import { buildArchiveExamAnalyses, buildAnalysisAudit } from '../tools/lib/build-archive-exam-analyses.mjs';
import { runJs } from '../archive/tools/intelligence/sync-question-identity-map-v1.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const suncheon = 'original/high/h2/2final/25_순천고_2학기_기말_고2_수학II.js';
const shinheung = 'original/middle/m2/2final/26_신흥중_2학기_기말_중2_기출.js';
const files = [suncheon, shinheung];
const reports = new Map(buildArchiveExamAnalyses(root, { files }).map(entry => {
    const report = JSON.parse(entry.content);
    return [report.sourceFile, report];
}));
const read = file => fs.readFileSync(path.join(root, 'archive/exams', file), 'utf8');
const viewContext = vm.createContext({ ArchiveCounselModel: model });
vm.runInContext(fs.readFileSync(path.join(root, 'apmath/js/archive-counsel-view.js'), 'utf8'), viewContext);
const view = viewContext.ArchiveCounselView;

test('순천고 24문항의 확인 난도, 배점, 승인 유형과 풀이 근거가 현재 원본과 결속된다', async () => {
    const report = reports.get(suncheon);
    const raw = analysis.normalizeSource(read(suncheon));
    const bank = runJs(suncheon, raw);
    const rows = analysis.boundRows(report, suncheon, await analysis.digest(raw), bank);
    assert.ok(rows);
    assert.equal(rows.length, 24);
    assert.deepEqual(model.profile(rows).stages, [0, 4, 11, 4, 3, 2]);
    assert.deepEqual(rows.map(row => row.points),
        [3.2, 3.2, 3.3, 3.5, 3.5, 3.6, 3.7, 3.7, 3.9, 4, 4.2, 4.2, 4.2, 4.3, 4.4, 4.4, 4.5, 4.7, 4.7, 4.8, 4, 6, 4, 6]);
    assert.deepEqual(analysis.pointsSummary(rows, 100), { count: 24, total: 100, expected: 100, complete: true, conflict: false, mismatch: false });
    for (const field of ['type', 'basis']) {
        assert.deepEqual(rows.filter(row => row.status[field] === 'verified').map(row => Number(row.no)),
            [2, 3, 9, 10, 12, 13, 18]);
        assert.equal(rows.filter(row => row.status[field] === 'review').length, 17);
    }
    assert.equal(analysis.boundRows(report, shinheung, report.sourceSha256, bank), null);
    assert.equal(analysis.boundRows(report, suncheon, await analysis.digest(raw + ' '), bank), null);
    assert.equal(analysis.boundRows(report, suncheon, report.sourceSha256, [...bank].reverse()), null);
    const malformed = { ...report, questions: [{ ...rows[0], difficulty: 'invalid' }, ...rows.slice(1)] };
    assert.equal(analysis.boundRows(malformed, suncheon, report.sourceSha256, bank), null);

    const group = { file: suncheon, title: '순천고 수학Ⅱ', kind: '학교 기출', year: 2025 };
    const teacher = view.sourcePaper(group, bank, null, null, { current: rows, declaredPoints: 100 });
    const appendix = view.analysisAppendix(group, model.appendixRows(rows, null, true));
    assert.match(teacher, /총 배점<\/span><b>100/);
    assert.match(teacher, /검토 보류/);
    assert.match(appendix, /검토 보류/);
    assert.ok(teacher.includes(rows[1].type) && appendix.includes(rows[1].type));
    assert.ok(!appendix.includes(rows[1].decisive));
});

test('신흥중 23번의 총점 12점과 안쪽 2·5·5점을 구별한다', () => {
    const rows = reports.get(shinheung).questions;
    assert.equal(rows.length, 23);
    assert.equal(rows.at(-1).points, 12);
    assert.equal(analysis.pointsSummary(rows.slice(0, -1)).total, 88);
    assert.equal(analysis.pointsSummary(rows).total, 100);
    assert.equal(analysis.score({ content: '총 13점<br>(1) 내용 [2점]<br>(2) 내용 [5점]<br>(3) 내용 [5점]' }).status,
        'conflict');
    assert.equal(analysis.score({ content: '(1) 내용 [2점]<br>(2) 내용 [5점]' }).status, 'review');
});

test('현재 원본의 문항 총점으로만 합계와 충돌 여부를 계산한다', () => {
    assert.equal(analysis.score({ points: '3.5점', content: '조건 (4.7점)' }).status, 'conflict');
    assert.equal(analysis.score({ content: '21번부터 23번까지의 총점 18점' }).status, 'review');
    assert.equal(analysis.score({ content: '다음 표에서 구하시오. (4.7점)<br>&lt;조건&gt;' }).points, 4.7);
    assert.equal(analysis.score({ content: '부분 배점이 있습니다.' }).status, 'missing');
    const rows = model.sourceQuestions([{ difficultyBucket: 5, points: 8 }, { points: 12 }]);
    assert.equal(analysis.pointsSummary(rows).total, 20);
    assert.equal(analysis.pointsSummary(rows, 20).conflict, false);
    assert.equal(analysis.pointsSummary(rows, 19).conflict, true);
    const html = view.sourcePaper({ title: '부분 확인 시험' }, null, null, null, { current: rows });
    assert.match(html, /확인된 4·5단계 1문항/);
    assert.match(html, /난도 확인<\/span><b>1 \/ 2/);
});

test('새 등록과 원본 수정은 같은 파일 키로 분석을 다시 만들고 누락은 중복 없이 남긴다', t => {
    const scratch = fs.mkdtempSync(path.join(os.tmpdir(), 'archive-exam-analysis-'));
    t.after(() => fs.rmSync(scratch, { recursive: true, force: true }));
    const write = (name, content) => {
        const dest = path.join(scratch, name);
        fs.mkdirSync(path.dirname(dest), { recursive: true });
        fs.writeFileSync(dest, content);
    };
    const file = 'original/middle/m1/2final/new-school-exam.js';
    write('archive/data/archive2-catalog.json', JSON.stringify({ exams: [{ file, school: '테스트중', qCount: 1 }] }));
    write('archive/data/meta-foundation/compiled/taxonomy_registry.json', '{}');
    const source = 'archive/exams/' + file;
    write(source, 'window.questionBank = [{ id: 1, points: 8, difficultyBucket: 2 }];');
    const [first] = buildArchiveExamAnalyses(scratch);
    const firstReport = JSON.parse(first.content);
    assert.equal(firstReport.questions[0].points, 8);
    assert.equal(firstReport.questions[0].status.type, 'unavailable');
    const audit = buildAnalysisAudit(scratch);
    assert.deepEqual(buildAnalysisAudit(scratch), audit);
    assert.equal(new Set(audit.unresolved.map(row => row.key)).size, audit.unresolved.length);

    write(source, 'window.questionBank = [{ id: 1, points: 12 }];');
    const [next] = buildArchiveExamAnalyses(scratch);
    const report = JSON.parse(next.content);
    assert.equal(next.path, first.path);
    assert.notEqual(report.sourceSha256, firstReport.sourceSha256);
    assert.equal(report.questions[0].points, 12);
    assert.equal(analysis.boundRows(firstReport, file, report.sourceSha256, [{ id: 1 }]), null);
});
