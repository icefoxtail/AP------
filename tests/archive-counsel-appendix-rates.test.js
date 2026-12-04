const test = require('node:test');
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const vm = require('node:vm');
const Model = require('../apmath/js/archive-counsel-model.js');
const Store = require('../apmath/js/archive-counsel-store.js');

const tick = () => new Promise(resolve => setImmediate(resolve));
const deferred = () => {
    let resolve, reject;
    const promise = new Promise((yes, no) => { resolve = yes; reject = no; });
    return { promise, resolve, reject };
};

function fixture(options = {}) {
    const file = 'original/middle/m1/2final/26_왕운중_2학기_기말_중1_기출.js';
    const assignment = { id: 'assignment', class_id: 'class', archive_file: options.manual ? '' : 'exams/' + file,
        exam_title: '왕운중 기말', class_name: '수학반', question_count: 2, exam_date: '2026-12-03' };
    const session = { id: 'session', assignment_id: assignment.id, class_id: 'class', student_id: 'student',
        question_count: 2, exam_date: '2026-12-03', score: 0 };
    const students = [{ id: 'student', name: '가학생' }];
    const payload = { success: true, assignments: [assignment], sessions: [session], students,
        result_items: [{ session_id: session.id, assignment_id: assignment.id, order_no: 1, result_status: 'wrong' }],
        wrong_answers: [], exclusions: [], coverage: { scope: 'assignment', assignment_id: assignment.id } };
    const bank = options.bank || [1, 2].map(id => ({ id, standardUnit: '평면도형의 성질', subUnit: '다각형', difficultyBucket: id }));
    const group = Model.examGroups([assignment], [], [], options.manual ? assignment.id : '')[0];
    const pack = Model.buildPack(payload, group.assignments[0]);
    const entry = Model.analyzeStudent(pack, pack.submitted[0], bank);
    const saved = { id: 'saved', created_at: '2026-12-03T08:00:00Z', snapshot:
        Model.publicationSnapshot(group, entry, bank, null, '보관한 의견',
            Model.appendixRows(Model.sourceQuestions(bank), new Map([[1, 13]]))) };
    const events = new Map(), nodes = new Map(), rateRequests = [], publications = [], outputs = [], taxonomyRequests = [];
    let printedPage, toolbar, modalTitle;
    const node = key => {
        if (!nodes.has(key)) nodes.set(key, {
            innerHTML: '', textContent: '', value: '', dataset: {}, isConnected: true,
            classList: { add() {}, remove() {} },
            setAttribute() {}, focus() {}, remove() {}, contains: () => false,
            querySelector: selector => node(selector), querySelectorAll: () => [],
            replaceChildren() { this.innerHTML = ''; },
            insertAdjacentHTML(_position, html) { this.innerHTML += html; },
            addEventListener(type, callback) { events.set(type, callback); }
        });
        return nodes.get(key);
    };
    const host = node('host');
    const context = vm.createContext({
        URL, URLSearchParams, console,
        location: { search: '?' + new URLSearchParams(options.studentLink ||
            { examAnalysis: file }) },
        ArchiveCounselModel: Model,
        ArchiveCounselStore: { ...Store, create: (request, changed) => Store.create(request, changed, () => 'issued') },
        state: { db: { class_exam_assignments: [assignment], students, classes: [] } },
        document: {
            baseURI: 'https://test.invalid/apmath/', activeElement: null,
            getElementById: id => id === 'archive-counsel-center' ? host : id === 'ac-print-root' ? printedPage : null,
            createElement: () => ({ ...node('print-prototype') }),
            body: { classList: { add() {}, remove() {} }, append(page) { printedPage = page; } }
        },
        addEventListener() {}, removeEventListener() {}, requestAnimationFrame: callback => callback(),
        print: () => outputs.push(printedPage.innerHTML),
        reportCenterExitSchoolExamPrintMode() {}, reportCenterShowWideModal(title) { modalTitle = title; },
        reportCenterFetchArchiveBankByFile: async () => ({ ok: true, list: bank }),
        ...(options.loadLabels ? { reportCenterLoadQuestionTypeLabels: options.loadLabels } : {}),
        fetch: async url => {
            if (String(url).includes('taxonomy_registry')) {
                taxonomyRequests.push(String(url));
                return { ok: true, json: async () => options.taxonomy || { problemTypes: [], templates: [] } };
            }
            return { ok: true, json: async () => ({ schemaVersion: 'archive2-exam-list-v1', exams: [{ file }] }) };
        },
        api: {
            get: async path => {
                if (path.startsWith('counsel-reports/academy-rates?')) {
                    const request = deferred(); rateRequests.push(request); return request.promise;
                }
                if (path.startsWith('counsel-reports/published/')) return { success: true, published: saved };
                if (path.startsWith('counsel-reports?')) return { success: true,
                    draft: { memo: '', version: 1, updated_at: '' }, published: [saved] };
                if (path.startsWith('exam-sessions/by-class?')) return payload;
                if (path.startsWith('class-exam-assignments/')) return { success: true, assignments: [assignment] };
                throw new Error('Unexpected GET: ' + path);
            },
            post: async (path, body) => {
                assert.equal(path, 'counsel-reports/publish');
                publications.push(body);
                return { success: true, published: { id: body.request_id,
                    created_at: '2026-12-03T09:00:00Z', snapshot: body.snapshot } };
            }
        }
    });
    vm.runInContext(readFileSync(require.resolve('../apmath/js/archive-counsel-view.js'), 'utf8'), context);
    const renderToolbar = context.ArchiveCounselView.counselToolbar;
    context.ArchiveCounselView.counselToolbar = options => {
        toolbar = renderToolbar(options);
        return toolbar;
    };
    vm.runInContext(readFileSync(require.resolve('../apmath/js/archive-counsel-center.js'), 'utf8'), context);
    if (options.fromArchive || options.studentLink) context.ArchiveCounselCenter.openFromArchive();
    else context.ArchiveCounselCenter.open();
    return {
        file, rateRequests, publications, outputs, taxonomyRequests,
        panel: () => node('#ac-panel').innerHTML,
        modalTitle: () => modalTitle,
        finderMarkup: () => host.innerHTML,
        status: () => node('.ac-live').textContent,
        toolbar: () => toolbar,
        click(action, value = '') {
            const target = { dataset: { acAction: action, value },
                closest: selector => selector === '[data-ac-action]' ? target : null };
            events.get('click')({ target });
        },
        appendix(checked) {
            events.get('change')({ target: { checked, matches: selector => selector === '[data-ac-appendix]' } });
        }
    };
}

test('아카이브 분석표 링크는 시험을 자동 선택하고 시험지 찾기를 접어 둔다', async () => {
    const linked = fixture({ fromArchive: true });
    assert.equal(linked.modalTitle(), '시험지 분석표');
    assert.match(linked.finderMarkup(), /<details class="find-more" data-ac-linked-finder><summary>다른 시험지 찾기<\/summary>/);
    assert.match(linked.status(), /시험지 분석표를 불러오는 중/);
    await tick();
    assert.match(linked.panel(), /시험지별 분석/);
    assert.match(linked.panel(), /왕운중/);

    const normal = fixture();
    assert.equal(normal.modalTitle(), '출제 결과 상담');
    assert.doesNotMatch(normal.finderMarkup(), /data-ac-linked-finder/);
    await tick();
    assert.doesNotMatch(normal.panel(), /시험지별 분석/);
});

test('OMR 상담지는 연결된 출제 회차와 학생의 정확한 응시를 연다', async () => {
    const target = { counselClass: 'class', counselAssignment: 'assignment', counselStudent: 'student', counselSession: 'session' };
    const matching = fixture({ studentLink: target });
    assert.match(matching.status(), /학생 상담지를 불러오는 중/);
    await tick();
    assert.match(matching.panel(), /가학생/);
    assert.match(matching.panel(), /오답 문항의 풀이 핵심/);

    const manual = fixture({ studentLink: target, manual: true });
    await tick();
    assert.match(manual.panel(), /가학생/);
    assert.match(manual.panel(), /오답 문항의 풀이 핵심/);

    const differentAttempt = fixture({ studentLink: { ...target, counselSession: 'other-session' } });
    await tick();
    assert.match(differentAttempt.status(), /연결된 학생 상담지를 확인하지 못했습니다/);
    assert.doesNotMatch(differentAttempt.panel(), /오답 문항의 풀이 핵심/);
});

test('부록 조회 실패는 기록 없음으로 출력·발행되지 않고 재조회와 보관본 출력은 유지된다', async () => {
    const h = fixture();
    await tick();
    h.click('exam', h.file); await tick();
    h.click('tab', 'student'); await tick();
    h.click('student', 'session'); await tick();
    assert.equal(h.rateRequests.length, 1);

    // Directly dispatch events too: disabling the visible button alone is not enough.
    h.appendix(true);
    const blocked = async () => {
        assert.match(h.toolbar(), /data-ac-action="print"[^>]* disabled/);
        assert.match(h.toolbar(), /data-ac-action="publish"[^>]* disabled/);
        const before = [h.outputs.length, h.publications.length];
        h.click('print'); h.click('publish'); await tick();
        assert.deepEqual([h.outputs.length, h.publications.length], before);
    };
    await blocked();
    h.rateRequests[0].reject(new Error('offline')); await tick();
    assert.match(h.panel(), /정답률을 불러오지 못했습니다/);
    await blocked();
    h.appendix(false);
    assert.doesNotMatch(h.toolbar(), /data-ac-action="print"[^>]* disabled/);
    h.appendix(true);
    await blocked();

    h.click('reload-rates');
    assert.equal(h.rateRequests.length, 2);
    await blocked();
    h.rateRequests[1].resolve({ success: true, rates: [] }); await tick();
    assert.doesNotMatch(h.toolbar(), /data-ac-action="(?:print|publish)"[^>]* disabled/);
    h.click('print'); h.click('publish'); await tick();
    assert.equal(h.outputs.length, 1);
    assert.equal(h.publications.length, 1);
    assert.equal((h.outputs[0].match(/ac-appendix-rate">—<\/td>/g) || []).length, 2);
    assert.ok(h.publications[0].snapshot.appendix.every(row => row.correctRate === null));

    // A malformed response must not silently become an empty successful result.
    h.click('reload-rates');
    h.rateRequests[2].resolve({ success: true, rates: [{ ordinal: 1, correct_rate: '13' }] }); await tick();
    await blocked();
    h.click('open-publication', 'saved'); await tick();
    h.click('print');
    assert.equal(h.outputs.length, 2);
    assert.match(h.outputs[1], /ac-appendix-rate">13%<\/td>/);
    assert.match(h.outputs[1], /보관한 의견/);
    assert.equal(h.rateRequests.length, 3, '보관본은 현재 정답률을 다시 조회하지 않는다');
    h.click('current');
    await blocked();
});

test('세부 유형 사전이 늦게 와도 현재 표와 새 발행본은 같고 이전 발행본은 그대로다', async () => {
    const dictionary = deferred();
    const bank = [1, 2].map(id => ({ id, standardUnit: '평면도형의 성질', subUnit: '다각형', difficultyBucket: id,
        problemTypeKey: 'PT_POLYGON', templateKey: 'TPL_POLYGON_INTERIOR' }));
    const h = fixture({ bank, taxonomy: dictionary.promise });
    await tick();
    h.click('exam', h.file); await tick();
    h.click('tab', 'student'); await tick();
    h.click('student', 'session'); await tick();
    h.appendix(true);
    h.rateRequests[0].resolve({ success: true, rates: [{ ordinal: 1, correct_rate: 13 }] }); await tick();
    h.click('print');
    assert.doesNotMatch(h.outputs[0], /다각형의 내각과 외각/);
    dictionary.resolve({
        problemTypes: [{ problemTypeKey: 'PT_POLYGON', canonicalLabelKo: '다각형의 성질' }],
        templates: [{ templateKey: 'TPL_POLYGON_INTERIOR', parentProblemTypeKey: 'PT_POLYGON', canonicalLabelKo: '다각형의 내각과 외각' }]
    });
    await tick();
    h.click('print'); h.click('publish'); await tick();
    assert.match(h.outputs[1], /다각형의 내각과 외각/);
    assert.ok(h.publications[0].snapshot.appendix.every(row => row.type === '다각형의 내각과 외각'));
    assert.ok(h.publications[0].snapshot.entry.questions.every(row => row.type === '다각형의 내각과 외각'));
    h.click('tab', 'class');
    assert.match(h.panel(), /다각형의 내각과 외각/);
    h.click('tab', 'student');
    h.click('open-publication', 'saved'); await tick();
    h.click('print');
    assert.doesNotMatch(h.outputs[2], /다각형의 내각과 외각/);
    assert.match(h.outputs[2], /보관한 의견/);
    assert.equal(h.taxonomyRequests.length, 1);
});

test('리포트 센터 공통 유형 사전이 있으면 상담 화면이 중복 조회하지 않는다', async () => {
    let labelRequests = 0;
    const labelOf = Model.createTypeLabelOf({
        problemTypes: [{ problemTypeKey: 'PT_POLYGON', canonicalLabelKo: '다각형의 성질' }],
        templates: [{ templateKey: 'TPL_POLYGON_INTERIOR', parentProblemTypeKey: 'PT_POLYGON', canonicalLabelKo: '다각형의 내각과 외각' }]
    });
    const h = fixture({
        bank: [1, 2].map(id => ({ id, standardUnit: '평면도형의 성질', problemTypeKey: 'PT_POLYGON', templateKey: 'TPL_POLYGON_INTERIOR' })),
        loadLabels: async () => { labelRequests++; return labelOf; }
    });
    await tick();
    h.click('exam', h.file); await tick();
    assert.match(h.panel(), /다각형의 내각과 외각/);
    assert.equal(labelRequests, 1);
    assert.equal(h.taxonomyRequests.length, 0);
});
