const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const vm = require('node:vm');
const root = path.resolve(__dirname, '..');
const indexHtml = fs.readFileSync(path.join(root, 'apmath/index.html'), 'utf8');
const classroom = fs.readFileSync(path.join(root, 'apmath/js/classroom.js'), 'utf8');
const ui = fs.readFileSync(path.join(root, 'apmath/js/ui.js'), 'utf8');
const planner = fs.readFileSync(path.join(root, 'apmath/js/classroom-planner.js'), 'utf8');
const qr = fs.readFileSync(path.join(root, 'apmath/js/qr-omr.js'), 'utf8');

function setup() {
    const ctx = {
        console, window: {}, toast() {},
        document: { getElementById() { return null; }, querySelector() { return null; } },
        state: { ui: { currentClassId: 'b', userName: 'teacher' },
            db: { classes: [{ id: 'a', name: 'A' }, { id: 'b', name: 'B' }] } },
        canCurrentUserAccessClass(id) { return id !== 'a'; }
    };
    vm.createContext(ctx);
    vm.runInContext(classroom, ctx);
    return ctx;
}

test('visible classroom tools use a single class-scoped entry', () => {
    for (const name of ['progress', 'homework', 'exam', 'clinic', 'planner', 'exam-visibility'])
        assert.match(classroom, new RegExp("openClassroomFeature\\('\\$\\{cid\\}', '"+name+"'\\)"));
    assert.doesNotMatch(classroom, /openClassroomFeature\('\$\{cid\}', 'qr'\)/);
});

test('classroom feature return context follows the selected class and rejects another class', () => {
    const ctx = setup(), calls = [], returns = [];
    ctx.setManagementReturnView = value => returns.push(['management', value.classId]);
    ctx.setModalReturnView = value => returns.push(['modal', value.classId]);
    const handlers = {
        progress: 'openClassRecordModal', homework: 'openHomeworkPhotoAssignmentModal',
        qr: 'openQrGenerator', exam: 'openExamGradeView', clinic: 'openClinicCenter',
        planner: 'renderPlannerControl', 'exam-visibility': 'toggleClassroomExamVisibility'
    };
    const features = Object.keys(handlers);
    for (const [feature, fn] of Object.entries(handlers)) ctx[fn] = id => calls.push([feature, id]);
    for (const feature of features) assert.equal(ctx.openClassroomFeature('b', feature), true);
    assert.deepEqual(calls, features.map(f => [f, 'b']));
    assert.deepEqual(returns, Array.from({ length: features.length }, () => [['management', 'b'], ['modal', 'b']]).flat());
    assert.equal(ctx.openClassroomFeature('a', 'qr'), false);
    assert.equal(ctx.openClassroomFeature('a', 'exam-visibility'), false);
    assert.equal(ctx.openClassroomFeature('b', 'missing'), false);
    assert.equal(calls.length, features.length);
});

test('feature and direct class entry reject an inactive or unassigned classroom', () => {
    const ctx = setup();
    const calls = [];
    ctx.state.ui.currentClassId = 'b';
    ctx.state.db.classes.find(row => row.id === 'b').is_active = 0;
    ctx.openQrGenerator = id => calls.push(id);
    assert.equal(ctx.openClassroomFeature('b', 'qr'), false);
    assert.equal(ctx.renderClass('b'), false);
    assert.deepEqual(calls, []);

    const classB = ctx.state.db.classes.find(row => row.id === 'b');
    classB.is_active = 1;
    classB.teacher_name = '박';
    ctx.state.ui.currentClassId = 'b';
    assert.equal(ctx.openClassroomFeature('b', 'qr'), false);
    assert.deepEqual(calls, []);
});

test('consultation keeps the original class as the student-detail return anchor', () => {
    const ctx=setup();
    let opened = '', original = null;
    ctx.setManagementReturnView = value => { original = value; };
    ctx.openAddConsultationModal = sid => { opened = sid; };
    ctx.requestAnimationFrame = callback => callback();
    ctx.openClassroomConsultation('s2', 'b', '2026-10-23');
    assert.equal(opened, 's2');
    assert.equal(original.classId, 'b');
    assert.equal(ctx.state.ui.currentStudentDetailReturnTo.classId, 'b');
});

test('app back honors class return context but leaves unrelated modal behavior unchanged', () => {
    // 앱 ← 와 기기 뒤로 가기가 공유하는 모달 닫기(closeModalForAppBack, N2에서 appHistoryBack에서 뽑음)를 검사한다.
    const start=ui.indexOf('function closeModalForAppBack()');
    const end=ui.indexOf('function appHistoryWrapGlobal(',start);
    assert.ok(start>=0 && end>start);
    const calls=[];
    const ctx={
        modalStepStack:[], isModalOpen:()=>true,
        state:{ui:{modalReturnView:{type:'classDetail',classId:'b'}}},
        closeModal:s=>calls.push(s), updateAppBackButtons(){},
        window:{setTimeout(){}}
    };
    vm.runInNewContext(ui.slice(start,end)+'\nthis.go = closeModalForAppBack;',ctx);
    ctx.go();
    assert.deepEqual(calls,[false]);
    ctx.state.ui.modalReturnView={type:'dashboard'};
    ctx.go();
    assert.deepEqual(calls,[false,true]);
    ctx.state.ui.modalReturnView={type:'studentDetail',studentId:'s1'};
    ctx.state.ui.currentStudentDetailReturnTo={type:'classDetail',classId:'b'};
    ctx.go();
    assert.deepEqual(calls,[false,true,false]);
});

test('app back remains clickable above modal overlay and modal-open styling is cleared on close', () => {
    assert.match(ui,/document\.body\?\.classList\?\.add\('ap-modal-open'\)/);
    assert.match(ui,/document\.body\?\.classList\?\.remove\('ap-modal-open'\)/);
    // N2: 앱 맨 위 헤더(`body > header`)만 잡는다. 모달 안의 <header>까지 잡아 누를 수 없게 되던 문제를 막는다.
    assert.match(indexHtml,/body\.ap-modal-open > header,[\s\S]*?z-index:\s*1001/);
    assert.match(indexHtml,/body\.ap-modal-open \.app-back-btn\s*\{[^}]*pointer-events:\s*auto/s);
});

test('planner and QR attach explicit class return routes without changing their save APIs', () => {
    assert.match(planner,/setModalReturnView\(\{ type: 'classDetail', classId: String\(classId\) \}\)/);
    assert.match(planner,/returnToPreviousManagementView\('dashboard', \{ type: 'classDetail', classId:/);
    assert.match(qr,/function openQrGenerator\(cid\) \{[\s\S]*?setModalReturnView\(\{ type: 'classDetail', classId: String\(cid\) \}\)/);
});
