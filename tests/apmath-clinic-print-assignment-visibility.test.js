const fs = require('fs');
const path = require('path');
const assert = require('assert');

const root = path.resolve(__dirname, '..');
const clinicPrint = fs.readFileSync(path.join(root, 'apmath', 'js', 'clinic-print.js'), 'utf8');
const core = fs.readFileSync(path.join(root, 'apmath', 'js', 'core.js'), 'utf8');
// 시험 묶기·배정 읽기 계산은 shared/clinic/clinic-issue-core.js 한 벌로 옮겼다(clinic-print.js는 감싸개).
const issueCore = fs.readFileSync(path.join(root, 'shared', 'clinic', 'clinic-issue-core.js'), 'utf8');
const worker = fs.readFileSync(path.join(root, 'apmath', 'worker-backup', 'worker', 'index.js'), 'utf8');
const wrongEngine = fs.readFileSync(path.join(root, 'apmath', 'wrong_print_engine.html'), 'utf8');

assert(
  issueCore.includes('function getClassExamAssignments(ctx, classId)') &&
    issueCore.includes('db.class_exam_assignments || db.exam_assignments'),
  'clinic print should read class exam assignment rows'
);

assert(
  issueCore.includes("const ASSIGNMENT_FROM_DATE = '2026-06-01'") &&
    issueCore.includes('function isOnOrAfterFromDate'),
  'clinic print should use June 1, 2026 as the assignment visibility baseline'
);

assert(
  clinicPrint.includes('async function clinicPrintRefreshClassAssignments') &&
    clinicPrint.includes('api.get(`exam-sessions/by-class?class=${encodeURIComponent(classId)}`)') &&
    clinicPrint.includes('if (!res || res.success !== true || res.error)') &&
    clinicPrint.includes('clinicPrintReplaceClassAssignments(classId, incomingAssignments)') &&
    clinicPrint.includes("clinicPrintReplaceSessionIdentityRows('exam_sessions', sessionIds, incomingSessions)") &&
    clinicPrint.includes("clinicPrintReplaceSessionIdentityRows('wrong_answers', sessionIds, wrongAnswers)") &&
    clinicPrint.includes("if (Array.isArray(res.result_items)) clinicPrintReplaceSessionIdentityRows('assessment_result_items', sessionIds, res.result_items)") &&
    clinicPrint.includes('clinicPrintReplaceAssignmentQuestionRows(assignmentIds, res.assignment_questions)'),
  'clinic print should refresh assignments and identity rows from the by-class results response'
);

assert(
  clinicPrint.includes('async function openClinicPrintCenter') &&
    !clinicPrint.includes('출제 기록을 불러오는 중입니다'),
  'clinic print should refresh assignments without showing an internal loading message'
);

const wsShell = fs.readFileSync(path.join(root, 'apmath', 'js', 'ws-clinic-shell.js'), 'utf8');
const wsSimilar = fs.readFileSync(path.join(root, 'apmath', 'js', 'ws-clinic-similar.js'), 'utf8');

// 반 선택은 아카이브 클리닉으로 이동한다. 반·학생·출제 회차가 같은 화면으로 전달되는지 실제 진입 함수를 실행한다.
{
  const vm = require('node:vm');
  const opened = [];
  const ctx = vm.createContext({
    URLSearchParams, appendArchiveSessionToUrl: url => url + '&session=fixture',
    window: { location: { assign: url => opened.push(url) } }
  });
  const entry = name => clinicPrint.match(new RegExp('function ' + name + '\\([^]*?\\n\\}'))[0];
  vm.runInContext([entry('openClinicCenter'), entry('openClinicClassPicker')].join('\n'), ctx);
  assert.strictEqual(ctx.openClinicClassPicker(), true);
  assert.strictEqual(ctx.openClinicCenter('반 & 1', { studentId: 's+2', assignmentId: 'A', sessionIds: ['r1','r2'], issue: true }), true);
  assert.strictEqual(opened.length, 2);
  const [picker, selected] = opened.map(url => new URL(url, 'https://example.org/apmath/'));
  for (const target of [picker, selected]) {
    assert.strictEqual(target.pathname, '/archive/workspace.html');
    assert.strictEqual(target.searchParams.get('view'), 'clinic');
    assert.strictEqual(target.searchParams.get('session'), 'fixture');
  }
  assert.strictEqual(picker.searchParams.has('clinic_class'), false);
  assert.strictEqual(selected.searchParams.get('clinic_class'), '반 & 1');
  assert.strictEqual(selected.searchParams.get('clinic_student'), 's+2');
  assert.strictEqual(selected.searchParams.get('clinic_assignment'), 'A');
  assert.strictEqual(selected.searchParams.get('clinic_sessions'), 'r1,r2');
  assert.strictEqual(selected.searchParams.get('issue'), '1');
}
assert(
  clinicPrint.includes('function openClinicClassPicker') &&
    clinicPrint.includes('function openClinicCenter') &&
    clinicPrint.includes("return openClinicCenter('')") &&
    !clinicPrint.includes('clinic-print-menu-btn') &&
    !clinicPrint.includes('clinic-print-class-btn') &&
    wsShell.includes('function wsClinicGetClassTabs') &&
    wsShell.includes('wsClinicSwitchClass') &&
    wsShell.includes("['print', '오답 출력'], ['similar', '유사문항']"),
  'clinic entry should use the workspace, preserving the print and similar tabs without legacy picker modals'
);

assert(
  clinicPrint.includes('function clinicPrintOpenSimilarMenu') &&
    clinicPrint.includes("typeof openClinicSimilarForClass === 'function'") &&
    core.includes('async function openClinicSimilarForClass') &&
    core.includes('return wsClinicOpenSimilar(classId)') &&
    wsSimilar.includes('computeClassWeakUnits(classId)') &&
    wsSimilar.includes('ensureBlueprintsForSessions'),
  'clinic similar-question entry should build class weak-unit recommendations inside the clinic workspace'
);

assert(
  issueCore.includes('getGradeExamAssignments(ctx, classId) : getClassExamAssignments(ctx, classId)).forEach') &&
    issueCore.includes('.filter(group => group.printable || group.sessions.length > 0)') &&
    issueCore.includes('db.class_exam_assignments || db.exam_assignments'),
  'clinic print should preserve legacy assignment reads and show printable assignments before any student session exists'
);

assert(
  issueCore.includes('countsCompatible') &&
    issueCore.includes('!group.questionCount || !sessionQuestionCount || sessionQuestionCount === group.questionCount'),
  'clinic print should match assignment-created groups with later submitted sessions even when assignment question_count was missing'
);

assert(
  core.includes('class_exam_assignments: Array.isArray(data.class_exam_assignments) ? data.class_exam_assignments') &&
    worker.includes('class_exam_assignments: cea.results') &&
    worker.includes('SELECT * FROM class_exam_assignments'),
  'initial-data should include class_exam_assignments for the AP Math frontend'
);

assert(
  // 2026-11-29: 오답 엔진의 문제 배치는 아카이브와 같은 실행기 한 벌로 간다. HTML 안에 옛 측정·배치 사본이 다시 생기면 길이 둘로 갈린다.
  wrongEngine.includes('async function renderMeasuredExamPages') &&
    wrongEngine.includes('APExamRenderExecutor.renderComposed({ area, items, deps: wrongExamDeps(pageMeta) })') &&
    !wrongEngine.includes('profile.proxyHeight_raw = item.box.scrollHeight') &&
    !wrongEngine.includes('const usablePageHeight = tempPage.body.clientHeight'),
  'clinic wrong print engine should place exam pages through the shared exam executor, with no in-HTML copy of the old layout'
);

assert(
  wrongEngine.includes('await renderSol(area, state.payload)') &&
    wrongEngine.includes('await renderClassPages(area, state.payload)') &&
    wrongEngine.includes('await renderStudentPages(area, state.payload)'),
  'clinic wrong print engine should wait for async measured rendering before final MathJax pass'
);

const countMatches = (source, pattern) => (source.match(pattern) || []).length;

assert(
  wrongEngine.includes('<title>AP Math 오답 클리닉</title>') &&
    wrongEngine.indexOf('</title>') > -1 &&
    wrongEngine.indexOf('<script>') > wrongEngine.indexOf('</title>') &&
    wrongEngine.includes('<span id="ctrl-title">AP Math 오답 클리닉</span>') &&
    wrongEngine.includes('data-mode="exam">시험지</button>') &&
    wrongEngine.includes('data-mode="sol">해설지</button>') &&
    wrongEngine.includes('data-mode="ans">정답표</button>') &&
    wrongEngine.includes('인쇄 / PDF 저장</button>'),
  'clinic wrong print engine should have valid Korean top-level HTML controls'
);

assert(
  wrongEngine.includes('오답 문항을 불러오는 중입니다.') &&
    wrongEngine.includes('출력할 오답 문항이 없습니다.') &&
    wrongEngine.includes('오답지 데이터를 찾을 수 없습니다. AP Math OS에서 다시 열어주세요.'),
  'clinic wrong print engine should have valid Korean notice messages'
);

['�', '臾몄젣', '?댁꽕', '?뺣떟', '?몄뇙', '???', '?ㅻ떟', '?대━'].forEach(pattern => {
  assert(
    !wrongEngine.includes(pattern),
    `clinic wrong print engine should not include mojibake pattern: ${pattern}`
  );
});

assert(
  !wrongEngine.includes("function wrapLatex(text) {\n    return String(text || '');\n}") &&
    !wrongEngine.includes("function wrapLatex(text) { return String(text || ''); }"),
  'clinic wrong print engine should not use the stub wrapLatex implementation'
);

assert(
  wrongEngine.includes("packages: {'[+]': ['ams', 'boldsymbol']}"),
  'clinic wrong print engine should use the archive engine MathJax packages'
);

assert(
  !wrongEngine.includes('legacyRemovedPageSlice') &&
    !wrongEngine.includes('legacyRemovedExamGrid') &&
    !wrongEngine.includes('legacyRenderStudentPages') &&
    !wrongEngine.includes('legacyRenderClassPages') &&
    !wrongEngine.includes('legacyRenderSol'),
  'clinic wrong print engine should not keep legacy dead-code rendering references'
);

{
  const scriptBlocks = [...wrongEngine.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/g)].map(match => match[1]);
  assert.doesNotThrow(
    () => new Function(scriptBlocks[scriptBlocks.length - 1]),
    'clinic wrong print engine script should parse'
  );
}

assert.strictEqual(
  countMatches(wrongEngine, /\b(?:async\s+)?function\s+renderSol\s*\(/g),
  1,
  'clinic wrong print engine should have exactly one live renderSol declaration'
);

assert.strictEqual(
  countMatches(wrongEngine, /\b(?:async\s+)?function\s+renderStudentPages\s*\(/g),
  1,
  'clinic wrong print engine should have exactly one live renderStudentPages declaration'
);

assert.strictEqual(
  countMatches(wrongEngine, /\b(?:async\s+)?function\s+renderClassPages\s*\(/g),
  1,
  'clinic wrong print engine should have exactly one live renderClassPages declaration'
);

assert(
  !/\bpaginateItems\s*\(/.test(wrongEngine) &&
    !/\brenderExamBlocks\s*\(/.test(wrongEngine),
  'clinic wrong print engine should not call legacy fixed-slice pagination/rendering'
);

assert(
  /async\s+function\s+renderSol\s*\([\s\S]*?placeSolutionItems/.test(wrongEngine) &&
    wrongEngine.includes('await renderSol(area, state.payload)'),
  'clinic wrong print engine should use async renderSol with placeSolutionItems and await it from render()'
);

console.log('apmath clinic print assignment visibility guard passed');
