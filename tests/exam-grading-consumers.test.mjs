import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import vm from 'node:vm';
import grading from '../archive/exam-grading.js';
import counsel from '../apmath/js/archive-counsel-model.js';
import clinic from '../apmath/js/clinic-assessment.js';
import recommendations from '../apmath/js/clinic-recommendations.js';
import clinicIssue from '../shared/clinic/clinic-issue-core.js';
import overlay from '../apmath/student/current-question-content.js';
import wrongNotebook from '../apmath/student/wrong-notebook.js';
import { buildStudentClinicLineage } from '../apmath/worker-backup/worker/helpers/clinic-provenance.js';
import { loadAssignmentEvidence } from '../apmath/worker-backup/worker/helpers/clinic-repeat.js';
import { loadStudentLearningHistory } from '../apmath/worker-backup/worker/helpers/student-learning-history.js';
import { overlayCurrentQuestions } from '../apmath/worker-backup/worker/helpers/exam-pdf-current.js';
import { buildPdfIdentity } from '../apmath/worker-backup/worker/routes/exam-pdf.js';
import { handleExams } from '../apmath/worker-backup/worker/routes/exams.js';
import { applyD1Script } from './helpers/d1-fixture-sql.cjs';
import { gradingFixture, MAESAN, marksFor, mutation, studentKey, version } from './helpers/exam-grading-worker.mjs';

const assignmentId = 'consumer-paper';
const route = 'class-exam-assignments/' + assignmentId;
const file = 'exams/' + MAESAN;
const loadScript = (context, path) => vm.runInContext(readFileSync(new URL('../' + path, import.meta.url), 'utf8'), context);
function expect(result, status = 200) {
    assert.equal(result.status, status, JSON.stringify(result.body));
    return result.body;
}

test('teacher assignment summaries limit D1 reads to the page and preserve exam counts', async t => {
    const { db } = await gradingFixture(t, { size: 2 });
    await db.batch([
        db.prepare(`WITH RECURSIVE seq(n) AS (VALUES(1) UNION ALL SELECT n+1 FROM seq WHERE n<1050)
            INSERT INTO class_exam_assignments(id,class_id,exam_title,exam_date)
            SELECT printf('recent-%04d',n),'c',printf('시험 %04d',n),'2026-12-09' FROM seq`),
        db.prepare(`INSERT INTO class_exam_assignments(id,class_id,exam_title,exam_date)
            VALUES ('foreign-paper','other','다른 반 시험','2026-12-10')`),
        db.prepare(`WITH RECURSIVE seq(n) AS (VALUES(1) UNION ALL SELECT n+1 FROM seq WHERE n<2500)
            INSERT INTO exam_sessions(id,student_id,exam_date)
            SELECT 'unrelated-'||n,'s02','2026-12-09' FROM seq`),
        db.prepare(`INSERT INTO exam_sessions(id,student_id,assignment_id,grade_active,grade_staged)
            VALUES ('live','s01','recent-1050',NULL,0), ('old','s01','recent-1050',0,0),
                   ('staged','s02','recent-1050',0,1), ('owned-review','s01',NULL,NULL,0),
                   ('owned-resolved','s02',NULL,NULL,0)`),
        db.prepare(`INSERT INTO exam_grade_case(a,t,sid,disposition,owned,reason,proof)
            VALUES ('recent-1048','s01','owned-review','review',1,'fixture','{}'),
                   ('recent-1048','s02','owned-resolved','resolved',1,'fixture','{}')`),
        db.prepare(`INSERT INTO class_exam_assignment_recipients(assignment_id,student_id)
            VALUES ('recent-1050','s01'), ('recent-1050','s02')`),
        db.prepare(`INSERT INTO class_exam_assignment_exclusions(assignment_id,student_id)
            VALUES ('recent-1050','s01'), ('recent-1050','s02')`),
    ]);

    async function readPage(limit) {
        let rowsRead = 0;
        const measure = statement => ({
            bind: (...params) => measure(statement.bind(...params)),
            async all() {
                const result = await statement.all();
                rowsRead += result.meta.rows_read;
                return result;
            },
        });
        const url = new URL(`https://fixture.invalid/api/class-exam-assignments/recent-summary?limit=${limit}&from=2026-12-09`);
        const response = await handleExams(new Request(url), { DB: { prepare: sql => measure(db.prepare(sql)) } },
            { id: 'teacher', role: 'teacher' }, ['api', 'class-exam-assignments', 'recent-summary'], url);
        const body = expect({ status: response.status, body: await response.json() });
        assert.equal(body.assignments.length, limit);
        assert.ok(body.assignments.every(row => row.class_id === 'c'));
        const [first, second, third] = body.assignments;
        assert.deepEqual([first.id, first.recipient_count, first.submitted_count, first.provisional_count, first.review_only_count],
            ['recent-1050', 2, 1, 0, 1]);
        assert.deepEqual([second.id, second.submitted_count, second.review_only_count], ['recent-1049', 0, 0]);
        assert.deepEqual([third.id, third.submitted_count, third.provisional_count], ['recent-1048', 1, 0]);
        return { rowsRead, body };
    }
    const small = await readPage(60);
    const large = await readPage(1000);
    await db.batch([
        db.prepare(`INSERT INTO exam_grade_case(a,t,sid,disposition,owned,reason,proof)
            SELECT 'foreign-paper',student_id,id,'review',1,'fixture','{}'
            FROM exam_sessions WHERE id LIKE 'unrelated-%' AND substr(id,-1) IN ('0','2','4','6','8')`),
        db.prepare(`INSERT INTO exam_grade_unlinked(sid,status,reason,proof,at)
            SELECT id,'review','fixture','{}','2026-12-09'
            FROM exam_sessions WHERE id LIKE 'unrelated-%' AND substr(id,-1) IN ('1','3','5','7','9')`),
    ]);
    for (const [limit, before] of [[60, small], [1000, large]]) {
        const after = await readPage(limit);
        assert.deepEqual(after.body, before.body, 'off-page grading flags must not change the page');
        assert.ok(after.rowsRead > 0, 'the fixture must measure actual D1 reads');
        assert.ok(after.rowsRead <= before.rowsRead + 50,
            `${limit} assignments read ${after.rowsRead} D1 rows after adding off-page flags (started at ${before.rowsRead})`);
        if (limit === 60) assert.ok(after.rowsRead < 10_000, `Assignment summary read ${after.rowsRead} D1 rows`);
        t.diagnostic(`${limit} assignments: ${before.rowsRead} → ${after.rowsRead} D1 rows`);
    }
});

test('D1 consumers agree on partial, pending, legacy history, and the reset boundary', async t => {
    const { api, db, all, seedPaper } = await gradingFixture(t, { size: 2 });
    await db.prepare("ALTER TABLE operation_memos ADD COLUMN teacher_name TEXT DEFAULT ''").run();
    await applyD1Script(db, readFileSync(new URL(
        '../apmath/worker-backup/worker/migrations/20260918_class_progress_phases.sql', import.meta.url), 'utf8'));
    await seedPaper(assignmentId, MAESAN);
    const studentPayload = (student_id, body) => ({
        assignment_id: assignmentId, student_id, student_token: studentKey(student_id), ...body,
    });
    const send = (student, action, body) => api('POST', 'student-portal/' + action, studentPayload(student, body), null);
    const readStudent = (student, exact = true) => api('GET',
        'student-portal/exams?student_id=' + student + (exact ? '&assignment_id=' + assignmentId : ''),
        undefined, null, studentKey(student));
    const completed = expect(await send('s01', 'omr-submit', mutation({ items: marksFor(MAESAN, '4') })), 201);
    const pending = expect(await send('s02', 'omr-submit', mutation({ items: marksFor(MAESAN, null) })), 201);

    const exam = expect(await readStudent('s01')).exams[0];
    assert.deepEqual(
        [exam.score, exam.earned_x100, exam.missing_count, exam.scoring_status, exam.edits_used, exam.round_no, exam.revision,
         exam.rubric_v, exam.paper_epoch, exam.grade_mode, exam.can_edit, exam.can_withdraw],
        [94.4, 9440, 0, 'complete', 0, 1, 1, 1, 1, 'actual100', true, true]);
    assert.deepEqual(exam.wrong_ids, [1, 21]);
    assert.equal(exam.result_items.find(item => item.order_no === 21).result_status, 'partial');
    assert.equal(exam.result_items.find(item => item.order_no === 21).is_correct, null);
    const provisional = expect(await readStudent('s02')).exams[0];
    assert.deepEqual([provisional.score, provisional.earned_x100, provisional.scoring_status], [null, 9040, 'provisional']);
    assert.deepEqual(provisional.wrong_ids, [1]);
    assert.equal(provisional.result_items.find(item => item.order_no === 21).result_status, 'unchecked');
    const analysis = expect(await api('GET', 'exam-analysis?' + new URLSearchParams({ archive_file: file })));
    assert.equal(analysis.provisional_count, 1);
    const q21 = analysis.question_stats.find(row => Number(row.question_no) === 21);
    assert.deepEqual([q21.graded_count, q21.unchecked_count, q21.partial_count, q21.correct_rate, q21.earned_rate], [1, 1, 1, 0, 66.67]);
    const recent = expect(await api('GET', 'class-exam-assignments/recent-summary?class_id=c'));
    const summary = recent.assignments.find(row => row.id === assignmentId);
    assert.deepEqual([summary.submitted_count, summary.provisional_count], [2, 1]);

    const evidence = await loadAssignmentEvidence({ DB: db }, { classId: 'c', studentId: 's01', assignmentId, strict: true });
    assert.equal(evidence.status, 'COMPLETE');
    assert.equal(evidence.partialCount, 1);
    assert.equal(evidence.observedWrongCount, 2);
    const pendingEvidence = await loadAssignmentEvidence({ DB: db }, { classId: 'c', studentId: 's02', assignmentId, strict: true });
    assert.equal(pendingEvidence.status, 'PARTIAL');
    const history = async (studentId, filter) => loadStudentLearningHistory({ DB: db }, {
        studentId, filter, nowMs: Math.max(Date.now() + 2000, Date.parse('2026-12-08T10:00:00Z')),
    });
    const learned = await history('s01', 'wrong');
    assert.equal(learned.ok, true, JSON.stringify(learned));
    assert.equal(learned.summary.attempts.complete, 1);
    assert.equal(learned.summary.questions.partial, 1);
    assert.equal((await history('s01', 'unchecked')).page.returned, 0);
    assert.equal((await history('s02', 'unchecked')).summary.attempts.partial, 1);

    const details = expect(await api('GET', 'exam-sessions/by-class?class=c&assignment=' + assignmentId));
    const clinicCtx = { db: { classes: [{ id: 'c', name: '반' }],
        students: details.students.map(row => ({ ...row, status: '재원' })),
        class_students: details.students.map(row => ({ class_id: 'c', student_id: row.id })),
        exam_sessions: details.sessions, wrong_answers: details.wrong_answers, assessment_result_items: details.result_items } };
    const group = clinicIssue.getClassExamGroups(clinicCtx, 'c', 'class')[0];
    const clinicPayload = clinicIssue.buildPayload(clinicCtx, 'c', { mode: 'class', selectedExamKeys: [group.examKey] });
    const clinicRate = clinicPayload.classWrongItems.find(row => Number(row.questionNo) === 21);
    assert.deepEqual([clinicRate.gradedCount, clinicRate.wrongCount, clinicRate.correctRate, clinicRate.earnedRate], [1, 1, 0, 66.67]);
    const assignment = { id: assignmentId, classId: 'c', file: MAESAN, className: '반', date: '2026-12-08', count: exam.question_count };
    const pack = counsel.buildPack(details, assignment);
    const report = counsel.aggregate([pack]);
    assert.equal(report.averageScore, 94.4);
    assert.equal(report.provisionalCount, 1);
    assert.deepEqual(report.questions[20], { no: 21, correct: 0, wrong: 0, partial: 1 });
    const gradeReport = expect(await api('GET', 'counsel-reports/grade-analysis?assignment_id=' + assignmentId)).report;
    assert.equal(gradeReport.averageScore, 94.4);
    assert.equal(gradeReport.provisionalCount, 1);
    assert.deepEqual(gradeReport.questions[20], report.questions[20]);
    const entry = counsel.analyzeStudent(pack, pack.submitted.find(row => row.studentId === 's01'), null);
    const publicationGroup = { file: MAESAN, title: '시험', kind: '기출', year: 2026 };
    entry.session = { ...entry.session, school_exam_score: 88, school_exam_score_source: 'ledger' };
    const snapshot = counsel.publicationSnapshot(publicationGroup, entry, null, null, '메모');
    assert.equal(snapshot.schema_version, 2);
    assert.equal(snapshot.entry.session.school_exam_score, 88);
    assert.equal(snapshot.entry.session.score, 94.4);
    assert.equal(snapshot.entry.marks[20], 'partial');
    const ids = { assignment_id: assignmentId, session_id: completed.id, student_id: 's01' };
    expect(await api('POST', 'counsel-reports/draft', { ...ids, expected_version: 0, memo: '메모' }));
    const { published } = expect(await api('POST', 'counsel-reports/publish', {
        ...ids, expected_version: 1, snapshot, request_id: 'consumers-v2-test',
    }));

    const study = { kind: 'wrong', round_no: exam.round_no, session_id: exam.session_id, input_hash: exam.grading.input_hash,
        items: [{ k: 'q21', r: 'w' }] };
    expect(await send('s01', 'self-study', study));
    // A mismatched wrong's student must never see it in their teacher's initial-data.
    await db.prepare("INSERT INTO wrong_answers(session_id,question_id,student_id) VALUES (?,99,'s02')").bind(completed.id).run();
    for (const who of ['teacher', 'admin']) {
        const initial = expect(await api('GET', 'initial-data', undefined, who));
        const cohort = initial.report_exam_cohort_stats.find(row => row.session_id === pending.id);
        assert.equal(cohort.gradeExamRank, null);
        assert.equal(cohort.gradeExamAverage, 94.4);
        assert.equal(initial.wrong_answers.filter(row => row.session_id === completed.id).length, 2);
        const pendingSession = initial.exam_sessions.find(row => row.id === pending.id);
        assert.deepEqual(pendingSession.unchecked_question_nos, [21]);
        const context = vm.createContext({ window: {}, state: { db: initial } });
        loadScript(context, 'apmath/js/report-center.js');
        const ranked = context.buildReportCohortSummary(pendingSession);
        assert.deepEqual([ranked.gradeExamRank, ranked.gradeExamAverage], [null, 94.4]);
        const rates = context.reportCenterBuildCohortRates(file).rows.find(row => row.questionNo === '21');
        assert.deepEqual([rates.takers, rates.correctRate, rates.earnedRate, rates.partialCount], [1, 0, 66.67, 1]);
        initial.report_exam_cohort_stats = [];
        for (const question of [context.reportCenterBuildCohortRates(file).rows.find(row => row.questionNo === '21'),
            context.reportCenterBuildClassQuestionRates(file, 'c').get('21')]) {
            assert.deepEqual([question.correctRate, question.takers, question.wrongCount], [0, 1, 1]);
        }
        assert.equal(context.reportCenterBuildClassQuestionRates(file, 'c').get('20').takers, 2);
    }
    // An unrelated unassigned session with the exact same title/date may remain
    // visible to staff but must never reattach after a managed reset.
    await db.prepare(`INSERT INTO exam_sessions(id,student_id,class_id,exam_title,exam_date,question_count,archive_file,score)
        VALUES ('unlinked','s01','c',?,'2026-12-08',?,?,100)`).bind(assignmentId, exam.question_count, file).run();
    expect(await api('POST', route + '/students/s01/reset-input', mutation({}, version(completed.current))));
    for (const exact of [false, true]) {
        const row = expect(await readStudent('s01', exact)).exams.find(examRow => examRow.assignment_id === assignmentId);
        assert.deepEqual([row.is_submitted, row.has_live_session, row.has_historical_session, row.session_id, row.round_no, row.wrong_ids],
            [0, false, true, null, 2, []]);
    }
    const qr = expect(await api('GET', 'check-init?' + new URLSearchParams({
        class: 'c', exam: assignmentId, date: '2026-12-08', archive_file: file,
    })));
    assert.deepEqual(qr.submitted_sessions.map(row => row.id), [pending.id]);
    assert.equal(expect(await send('s01', 'self-study', study), 409).code, 'STALE_ROUND');
    assert.deepEqual(await all('SELECT kind,round_no FROM exam_grade_study_history WHERE a=?', assignmentId), [{ kind: 'wrong', round_no: 1 }]);
    const reread = expect(await api('GET', 'counsel-reports/published/' + published.id + '?' + new URLSearchParams(ids)));
    assert.deepEqual(reread.published.snapshot, snapshot);
    for (const who of ['teacher', 'admin']) {
        const initial = expect(await api('GET', 'initial-data', undefined, who));
        assert.deepEqual(initial.wrong_answers.filter(row => row.session_id === completed.id), []);
        assert.equal(initial.exam_sessions.some(row => row.id === completed.id), false);
        assert.ok(initial.exam_sessions.some(row => row.id === pending.id));
    }
    expect(await api('POST', route + '/students/s02/reset-input', mutation({}, version(pending.current))));
    for (const who of ['teacher', 'admin']) {
        assert.deepEqual(expect(await api('GET', 'initial-data', undefined, who)).wrong_answers, []);
    }
    await db.prepare('UPDATE class_exam_assignments SET cancelled_at=CURRENT_TIMESTAMP WHERE id=?').bind(assignmentId).run();
    const archived = expect(await readStudent('s01')).exams[0];
    assert.deepEqual([archived.is_review_only, archived.is_submitted, archived.session_id, archived.score, archived.wrong_ids],
        [true, 0, completed.id, 94.4, [1, 21]]);
    const notebook = expect(await api('GET', 'student-portal/exams?student_id=s01&notebook_offset=0',
        undefined, null, studentKey('s01'))).exams;
    assert.equal(notebook[0].is_submitted, 0);
    assert.deepEqual(wrongNotebook.entries(notebook, numbers => numbers).rows.map(row => row.no), [1, 21]);
});

test('verified legacy ownership survives reset in the portal, roster summary, clinic, and counseling', async t => {
    const { api, db, all, seedPaper } = await gradingFixture(t, { size: 1 });
    await seedPaper(assignmentId, MAESAN);
    await seedPaper('other-paper', MAESAN);
    const { question_count: count } = await db.prepare('SELECT question_count FROM class_exam_assignments WHERE id=?').bind(assignmentId).first();
    await db.batch([
        db.prepare(`INSERT INTO exam_sessions(id,student_id,class_id,exam_title,exam_date,question_count,archive_file,score)
            VALUES ('owned-legacy','s01','c',?,'2026-12-08',?,?,90),
                   ('ambiguous-legacy','s01','c',?,'2026-12-08',?,?,81)`).bind(assignmentId, count, file, assignmentId, count, file),
        db.prepare(`INSERT INTO exam_grade_case(a,t,sid,disposition,owned,reason,proof)
            VALUES (?,'s01','owned-legacy','review',1,'verified roster','{}'),
                   (?,'s01','ambiguous-legacy','review',0,'ambiguous owner','{}')`).bind(assignmentId, assignmentId),
        db.prepare(`INSERT INTO exam_grade_head(a,t,round_no,revision,state,edits_used)
            VALUES (?,'s01',1,0,'legacy_hold',0)`).bind(assignmentId),
        db.prepare("INSERT INTO wrong_answers(session_id,question_id,student_id) VALUES ('owned-legacy',1,'s01')"),
    ]);
    const ids = { assignment_id: assignmentId, session_id: 'owned-legacy', student_id: 's01' };
    const readStudent = () => api('GET', 'student-portal/exams?student_id=s01&assignment_id=' + assignmentId,
        undefined, null, studentKey('s01'));
    const readCounsel = (action = '', identity = ids) => api('GET', 'counsel-reports' + action + '?' + new URLSearchParams(identity));
    assert.equal(expect(await readStudent()).exams[0].session_id, 'owned-legacy');
    expect(await api('POST', 'counsel-reports/draft', { ...ids, expected_version: 0, memo: '이전 상담' }));
    const assignment = { id: assignmentId, classId: 'c', file: MAESAN, className: '반', date: '2026-12-08', count };
    const session = { id: ids.session_id, studentId: 's01', name: '학생', date: assignment.date, archived: false,
        count, recordedCount: count, items: [], wrongs: [] };
    const pack = { assignment, questionRows: [] };
    const entry = counsel.analyzeStudent(pack, session, [], () => '');
    const snapshot = { ...counsel.publicationSnapshot({ file: MAESAN, title: '시험' }, entry, null, null, '이전 상담'), schema_version: 1 };
    delete snapshot.entry.session.school_exam_score;
    delete snapshot.entry.session.school_exam_score_source;
    const { published } = expect(await api('POST', 'counsel-reports/publish', {
        ...ids, expected_version: 1, snapshot, request_id: 'owned-history-counsel',
    }));

    expect(await api('POST', route + '/students/s01/grade-history', mutation({ action: 'teacher_reset' })));
    assert.deepEqual(await all(`SELECT s.assignment_id, s.grade_active, c.disposition
        FROM exam_sessions s JOIN exam_grade_case c ON c.sid=s.id WHERE s.id='owned-legacy'`),
        [{ assignment_id: null, grade_active: 0, disposition: 'resolved' }]);
    const reset = expect(await readStudent()).exams[0];
    assert.deepEqual([reset.is_submitted, reset.has_historical_session, reset.session_id], [0, true, null]);
    await db.prepare('UPDATE class_exam_assignments SET cancelled_at=CURRENT_TIMESTAMP WHERE id=?').bind(assignmentId).run();
    const archived = expect(await readStudent()).exams[0];
    assert.deepEqual([archived.is_review_only, archived.is_submitted, archived.session_id, archived.score, archived.wrong_ids],
        [true, 0, 'owned-legacy', 90, [1]]);
    const recent = expect(await api('GET', 'class-exam-assignments/recent-summary?class_id=c'));
    const summary = recent.assignments.find(row => row.id === assignmentId);
    assert.deepEqual([summary.submitted_count, summary.review_only_count], [0, 1]);

    const child = (id, source, sid) => ({ id, mixed_payload_json: JSON.stringify({ meta: { clinicRecommendationAssessment: {
        sourceProvenance: { schema: 'clinic-source-provenance-v1', relationKind: 'same_uid', recipients: [{
            studentId: 's01', classId: 'c', sourceAssignmentId: source, sourceSessionId: sid, sourceExamTitle: source,
            sourceExamDate: '2026-12-08', sourceQuestionCount: count, sourceArchiveFile: file,
        }] },
    } } }) });
    const lineage = await buildStudentClinicLineage({ DB: db }, { studentId: 's01', assignments: [
        child('exact', assignmentId, 'owned-legacy'), child('latest', assignmentId, ''),
        child('mismatched', 'other-paper', 'owned-legacy'), child('unowned', assignmentId, 'ambiguous-legacy'),
    ] });
    assert.equal(lineage.byAssignmentId.get('exact').sourceAttempt.sessionId, 'owned-legacy');
    assert.equal(lineage.byAssignmentId.get('latest').sourceAttempt, null);
    assert.equal(lineage.byAssignmentId.get('mismatched').reason, 'SOURCE_SESSION_MISMATCH');
    assert.equal(lineage.byAssignmentId.get('unowned').reason, 'SOURCE_SESSION_MISMATCH');
    assert.equal(expect(await readCounsel()).draft, null);
    assert.deepEqual(expect(await readCounsel('/published/' + published.id)).published.snapshot, snapshot);
    expect(await readCounsel('/academy-rates'), 404);
    expect(await readCounsel('', { ...ids, assignment_id: 'other-paper' }), 404);
    expect(await readCounsel('', { ...ids, session_id: 'ambiguous-legacy' }), 404);
});

test('browser score consumers keep zero, omit missing totals, and identify the score source', () => {
    const context = vm.createContext({ window: {}, ArchiveExamGrading: grading, state: { db: { school_exam_records: [] } } });
    for (const path of ['apmath/js/ws-exam-data.js', 'apmath/js/report-center.js', 'apmath/js/report-text.js', 'apmath/js/student.js']) {
        loadScript(context, path);
    }
    const pending = { score: null, scoring_status: 'provisional', earned_x100: 9040 };
    const complete = { score: 94.4, scoring_status: 'complete' };
    const legacy = { score: 0 };
    const rows = [pending, complete, legacy, { score: null }, { score: ' ' }];
    assert.deepEqual({ ...context.wsExamScoreSummary(rows) }, { avg: 47.2, completeCount: 2, provisionalCount: 1 });
    assert.equal(context.calculateReportAverage(rows), 47.2);
    assert.equal(context.calculateReportRank(pending, rows), null);
    const { db } = context.state;
    db.exam_sessions = [{ ...pending, id: 'pending', class_id: 'c', archive_file: file, question_count: 1 }];
    db.report_exam_cohort_stats = [{ session_id: 'pending', gradeExamAverage: null, gradeExamRank: null, gradeExamCount: 0 }];
    assert.equal(context.buildReportCohortSummary(db.exam_sessions[0]).gradeExamAverage, null);
    const question = context.reportCenterBuildClassQuestionRates(file, 'c').get('1');
    assert.deepEqual([question.takers, question.correctRate], [0, null]);
    assert.equal(context.reportCenterResolveExamScore({}, pending, '').source, 'provisional');
    assert.equal(context.reportCenterResolveExamScore({}, complete, '').source, 'archive');
    assert.match(context.studentExamScoreText(pending), /90\.4점.*채점 대기/);
    assert.equal(context.studentExamScoreText(legacy), '0점');
    const essay = { questionType: '서술형', content: '(1) 첫째 [3점]\n(2) 둘째 [3점]' };
    assert.equal(context.reportCenterExtractQuestionPoints({ score: 9 }, essay), '6점');
    assert.equal(counsel.sourceQuestions([{ ...essay, score: 9 }])[0].points, 6);
    assert.equal(clinic.canonicalResultStatus({ result_status: 'partial', is_correct: null }).status, 'partial');
    assert.equal(clinic.canonicalResultStatus({ result_status: 'unchecked', is_correct: null }).status, 'unchecked');
});

test('clinic assessment result loading counts partial credit as graded and carries it into review', async () => {
    const uid = 'qid_v1_' + '2'.repeat(64);
    const assignment = { id: 'clinic-paper', class_id: 'c', question_count: 1,
        mixed_payload_json: JSON.stringify({ meta: { questionUids: [uid], clinicRecommendationAssessment: {
            kind: 'TRANSFER', schemaVersion: clinic.CONTRACT_VERSION, signature: 'a'.repeat(64), questionUids: [uid],
        } } }) };
    const session = { id: 'answer', assignment_id: assignment.id, class_id: 'c', student_id: 's01', question_count: 1, score: 30 };
    const item = { session_id: session.id, order_no: 1, source_question_uid: uid, result_status: 'partial', is_correct: null };
    const client = clinic.create({ request: async () => ({
        success: true, assignments: [assignment], sessions: [session], students: [{ id: 's01' }],
        result_items: [item], assignment_questions: [{ assignment_id: assignment.id, order_no: 1, question_uid: uid, resolution_status: 'VERIFIED' }],
        coverage: { complete: true },
    }) });
    const data = await client.loadResults({ classId: 'c', assignmentId: assignment.id });
    assert.equal(data.coverage.resultCoverage, 'complete');
    assert.equal(data.students[0].status, 'result');
    assert.equal(data.students[0].score, 30);
    assert.equal(data.students[0].questionResults[0].status, 'partial');
    item.result_status = 'unchecked';
    session.score = null;
    const pending = await client.loadResults({ classId: 'c', assignmentId: assignment.id });
    assert.equal(pending.coverage.resultCoverage, 'partial');
    assert.equal(pending.students[0].score, null);
});

test('student and PDF overlays share printed-score and subpart checks; PDF cache carries the rubric seal', async () => {
    const frozen = { id: 1, questionType: '서술형', questionUid: 'qid_v1_' + '1'.repeat(64),
        sourceArchiveFile: MAESAN, sourceOrdinal: 1, content: '(1) 기존 발문 [3점]\n(2) 둘째 [3점]' };
    const rubric = grading.validateRubric([frozen]).lines;
    const edited = { ...frozen, content: frozen.content.replace('기존', '교정된') };
    const changed = { ...edited, content: '(1) 교정된 발문 [4점]\n(2) 둘째 [2점]' };
    const actual = { ...edited, content: '(1) 교정된 발문 [4점]\n(2) 둘째 [3점]' };
    const src = JSON.stringify({ questions: [frozen], meta: { actual100: true } });
    const assignment = { id: 'pdf-a', class_id: 'c', archive_file: 'MIXED:a', mixed_payload_json: src };
    const fetchImpl = content => async () => new Response(content);
    const pdf = (rubric_hash, output) => buildPdfIdentity(assignment, {
        gradingOutput: { rubric_hash, rubric }, fetchImpl: fetchImpl(JSON.stringify(output)),
    });
    assert.equal((await pdf('a', changed)).hash, (await pdf('a', changed)).hash);
    assert.notEqual((await pdf('a', changed)).hash, (await pdf('b', changed)).hash);
    assert.notEqual((await pdf('a', changed)).hash, (await pdf('a', edited)).hash);
    for (const [current, replaces, flags] of [[edited, 1, 0], [changed, 0, 1], [actual, 0, 1]]) {
        const student = await overlay.overlay([frozen], { rubric, fetchQuestionList: async () => [current] });
        const pdfResult = await overlayCurrentQuestions([frozen], new Map([[file, 'source']]), async () => ({ [file]: [current] }), { rubric });
        assert.equal(student.replaced, replaces);
        assert.equal(student.pointChanges?.length || 0, flags);
        assert.deepEqual(student.questions, pdfResult.questions);
        assert.deepEqual(student.pointChanges, pdfResult.pointChanges);
        assert.equal(student.questions[0].content, replaces ? current.content : frozen.content);
        assert.equal(Boolean(student.questions[0]._grading_points_changed), Boolean(flags));
    }
});

test('student target progress selects recent official sessions and counts official zero', () => {
    const context = vm.createContext({ window: { addEventListener() {} }, localStorage: { getItem: () => null }, console });
    loadScript(context, 'apmath/js/core.js');
    loadScript(context, 'apmath/js/report-text.js');
    loadScript(context, 'apmath/js/report-center.js');
    const db = vm.runInContext('state.db', context);
    db.students = [{ id: 's01', target_score: 100 }];
    db.exam_sessions = [
        { id: 'new', student_id: 's01', exam_date: '2026-12-09', score: null, scoring_status: 'provisional' },
        { id: 'confirmed', student_id: 's01', exam_date: '2026-12-08', score: 90 },
    ];
    const progress = context.computeStudentTargetProgress('s01', 2);
    assert.deepEqual({ ...progress }, { targetScore: 100, currentAverage: 90, remainScore: 10, achievementRate: 90 });
    assert.match(context.buildTargetProgressText(progress), /최근 평균은 90점.*90%/);
    db.exam_sessions = [...db.exam_sessions, { id: 'zero', student_id: 's01', exam_date: '2026-12-07', score: 0 }];
    assert.equal(context.computeStudentTargetProgress('s01', 1).currentAverage, 90);
    assert.equal(context.getRecentAverage('s01', 1), 90);
    const trend = context.reportCenterGetExamTrendData('s01', { limit: 1 });
    assert.deepEqual([trend.trend.averageScore, trend.provisionalCount], [90, 1]);
    assert.equal(context.computeStudentTargetProgress('s01', 2).currentAverage, 45);
});

test('assessment comparison and recommendation statistics distinguish partial credit from unchecked', () => {
    const classId = 'c', studentId = 's01', assignmentId = 'a';
    const questionUids = ['1', '2'].map(digit => 'qid_v1_' + digit.repeat(64));
    const rows = (statuses, points) => statuses.map((status, i) => ({
        orderNo: i + 1, questionUid: questionUids[i], status, isCorrect: ({ correct: true, wrong: false })[status] ?? null,
        earnedX100: points[i], capX100: 600,
    }));
    const baseline = { sessionId: 'before', submissionStatus: 'submitted', status: 'partial', scoreAvailable: false,
        questionResults: rows(['partial', 'unchecked'], [400, null]) };
    const next = { sessionId: 'after', submissionStatus: 'submitted', status: 'result', scoreAvailable: true, score: 50,
        questionResults: rows(['correct', 'wrong'], [600, 0]) };
    const assignment = { assignmentId, classId, questionCount: 2, questionUids, recommendationMode: 'same_uid' };
    const index = clinic.buildAttemptComparisonIndex({ classId, assignments: [assignment], outcomes: [{ assignmentId, result: {
        assignment, students: [{ studentId, attempts: [baseline, next] }],
        coverage: { exactAssignment: true, status: 'complete', queryCoverage: { complete: true }, frozenQuestionBridgeVerified: true },
    } }] });
    const comparison = clinic.compareAssessmentAttempts({ index, classId, studentId,
        baselineKey: JSON.stringify([assignmentId, 'before']), comparisonKey: JSON.stringify([assignmentId, 'after']) });
    assert.equal(comparison.status, 'ready');
    const { gradedCount, wrongCount, correctRate, earnedRate } = comparison.baseline.observed;
    assert.deepEqual([gradedCount, wrongCount, correctRate, earnedRate], [1, 1, 0, 66.67]);
    assert.deepEqual(comparison.transitions.map(row => row.questionUid), [questionUids[0]]);
    const context = vm.createContext({ window: { ClinicAssessment: clinic, addEventListener() {} } });
    loadScript(context, 'apmath/js/clinic-print.js');
    const html = context.clinicPrintAssessmentComparisonResultHtml({
        classId, refreshRequestId: 1, attemptComparisonIndexRefreshRequestId: 1, attemptComparisonIndex: index,
        attemptComparisonSelections: new Map([[studentId, { classId, refreshRequestId: 1,
            baselineKey: JSON.stringify([assignmentId, 'before']), comparisonKey: JSON.stringify([assignmentId, 'after']) }]]),
    }, studentId);
    assert.match(html, /오답 0 · 부분득점 1 · 미입력 1 · 득점률 66.67%/);
    assert.ok(html.includes(`${questionUids[0]}</td><td>부분 채점</td><td>정답</td><td>부분 채점 → 정답</td>`));
    assert.ok(html.includes(`${questionUids[1]}</td><td>미채점</td><td>오답</td><td>—</td>`));
    const rec = recommendations.buildFollowUpContext({ classId, studentId, assignmentId, expectedQuestionUids: questionUids,
        latestSession: { id: 'before', class_id: classId, student_id: studentId, assignment_id: assignmentId },
        student: { status: 'partial' }, bridgeVerified: true, questionResults: baseline.questionResults });
    assert.deepEqual([rec.coverage.gradedCount, rec.coverage.wrongCount, rec.coverage.correctRate, rec.coverage.earnedRate], [1, 1, 0, 66.67]);
});
