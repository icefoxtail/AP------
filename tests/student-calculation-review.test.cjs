const { test } = require('node:test');
const assert = require('node:assert/strict');
const { createHash } = require('node:crypto');
const fs = require('node:fs');
const vm = require('node:vm');
global.CalculationSelection = require('../archive/calculation/selection.js');
const review = require('../apmath/student/calculation-review.js');

test('계산력 채점은 모든 O, 일부 X, 미표시를 구분한다', () => {
  assert.deepEqual(review.grading(3, { 1: 'o', 2: 'o', 3: 'o' }), { wrong: [], missing: [], correct: 3 });
  assert.deepEqual(review.grading(3, { 1: 'x', 2: 'o', 3: 'x' }), { wrong: [1, 3], missing: [], correct: 1 });
  assert.deepEqual(review.grading(3, { 2: 'x' }), { wrong: [2], missing: [1, 3], correct: 0 });
});

test('계산력 O/X 채점은 확인창을 거치며 실패 후 OMR 제출 문구가 돌아온다', () => {
  const html=fs.readFileSync(require.resolve('../apmath/student/index.html'),'utf8');
  const buttonMarkup=html.match(/<button id="omr-submit-btn"[^\n]+/)[0];
  assert.match(buttonMarkup,/onclick="openOmrSubmitSheet\(\)"/);
  const dialog={open:false,innerHTML:'',showModal(){this.open=true;}};
  const button={};
  const exam={question_count:2};
  const omrDraft={assignment_id:'assn',calculation_marks:{1:'o'},wrong_ids:[]};
  const notices=[];
  const context=vm.createContext({
    $:id=>({ 'omr-submit-sheet':dialog, 'omr-submit-btn':button })[id],
    StudentCalculationReview:{payload:()=>true,grading:review.grading},
    findOmrExam:()=>exam,isLoading:false,omrDraft,normalizeOmrWrongIds:ids=>ids,
    toast:message=>notices.push(message),escapeHtml:String,studentExamTitle:()=> '계산력'
  });
  const code = (name,next) => html.slice(html.indexOf('    function '+name+'('),html.indexOf(next));
  vm.runInContext(code('openOmrSubmitSheet','    function setCalculationMark(')+
    code('setOmrSubmitControls','    async function submitOmr('),context);
  context.openOmrSubmitSheet();
  assert.equal(dialog.open,false);
  assert.match(notices[0],/모든 문항/);
  omrDraft.calculation_marks[2]='x';
  omrDraft.wrong_ids=[2];
  context.openOmrSubmitSheet();
  assert(dialog.open);
  assert.match(dialog.innerHTML,/제출 후에는 O\/X 표시를 수정할 수 없습니다/);
  assert.match(dialog.innerHTML,/\.close\(\); submitOmr\(\)/);
  context.setOmrSubmitControls(omrDraft,true);
  assert(button.disabled);
  context.setOmrSubmitControls(omrDraft,false);
  assert.equal(button.disabled,false);
  assert.equal(button.textContent,'OMR 제출');
});

test('학생은 교체된 과거 회차를 복원하고 다음 회차에만 새 문항을 받는다', async () => {
  const skillId = 'sample-add';
  const hash = value => createHash('sha256').update(value).digest('hex');
  const question = n => ({
    questionUid: 'qid_v1_' + hash(String(n)), skillId, grade: 'M2', practiceLevel: 2,
    family: 'add', sourceFingerprint: hash('fp' + n), content: '$2+' + n + '$',
    answer: '$' + (2 + n) + '$', solution: '$2+' + n + '=' + (2 + n) + '$'
  });
  const original = question(1), oldRound = question(2), newRound = question(3);
  const archived = JSON.stringify({ schemaVersion: 'calculation-source-v1', skillId, questions: [original, oldRound] });
  const skill = { id: skillId, grade: 'M2', questions: [newRound], history: { file: 'history/sample-add.json', sha256: hash(archived) } };
  const saved = [{ src: 1, k: oldRound.questionUid, u: oldRound.questionUid, r: "w" }];
  const store = new Map(), urls = [];
  const options = {
    exam: { assignment_id: 'A', mixed_payload_json: JSON.stringify({ meta: { sourceKind: 'calculation-practice-v1' }, questions: [original] }) },
    studentId: 'S', wrongIds: [1], baseUrl: 'https://example.com/apmath/student/',
    storage: { getItem: key => store.get(key) || null, setItem: (key, value) => store.set(key, value) },
    remote: { enabled: () => true, get: async () => ({ ok: true, items: saved }), post: async ({ items }) => { saved.push(...items); return { ok: true }; } }
  };
  const oldFetch = global.fetch;
  let history = archived;
  global.fetch = async url => {
    urls.push(new URL(url).pathname);
    return url.includes('/history/') ? new Response(history) : new Response(JSON.stringify({ skill }));
  };
  try {
    const restored = await review.prepare(options);
    assert.equal(restored.questions[0].questionUid, oldRound.questionUid);
    assert.equal(restored.questions[0].content, oldRound.content);
    assert.deepEqual(urls, ['/archive/calculation/data/sample-add.json', '/archive/calculation/data/history/sample-add.json']);
    const next = await review.prepare({ ...options, next: true, currentItems: [{ k: oldRound.questionUid, r: 'w' }] });
    assert.equal(next.questions[0].questionUid, newRound.questionUid);
    const pendingItems = [{ k: oldRound.questionUid, u: oldRound.questionUid, src: 1, r: null }];
    const replacement = await review.prepare({ ...options,
      storage: { getItem: () => null, setItem() {} },
      remote: { enabled: () => true, get: async () => ({ ok: true, items: pendingItems }),
        post: async ({ items }) => { pendingItems.push(...items); return { ok: true }; } }
    });
    assert.deepEqual(replacement.questions.map(q => q.questionUid), [newRound.questionUid]);
    assert.equal(pendingItems[0].r, null);
    history += ' ';
    await assert.rejects(review.prepare(options), /CALC_BANK_INVALID/);
  } finally {
    global.fetch = oldFetch;
  }
});

test('계산력 오답의 변형은 회차를 보존하고 틀린 것만 새 문제로 이어진다', async () => {
  const questions = Array.from({ length: 8 }, (_, i) => ({ questionUid: `q${i}`, skillId: 's', grade:'M2', family: `f${i}`, practiceLevel: i === 7 ? 2 : 1, sourceFingerprint: `fp${i}`, content: `x+${i}`, answer: `$${i}$`, solution: `$${i}$` }));
  const oldFetch = global.fetch;
  global.fetch = async () => ({ ok: true, json: async () => ({ skill: { id: 's', grade:'M2', questions } }) });
  const values = new Map();
  const storage = { getItem: key => values.get(key) || null, setItem: (key, value) => values.set(key, value) };
  const exam = { assignment_id: 'A', mixed_payload_json: JSON.stringify({ meta: { sourceKind: 'calculation-practice-v1' }, questions: questions.slice(0, 2) }) };
  const serverItems = [];
  const remote = { enabled: () => true, get: async () => ({ ok: true, items: serverItems }), post: async ({ items }) => { serverItems.push(...items); return { ok: true }; } };
  const options = { exam, studentId: 'S', wrongIds: [2, 1, 2], storage, remote, baseUrl: 'https://example.com/apmath/student/', random: () => 0 };
  try {
    const first = await review.prepare(options);
    assert.equal(first.questions.length, 2);
    assert(first.questions.every(q => q.practiceLevel === 1));
    assert.deepEqual(first.questions.map(q => q.ssSrc), [1, 2]);
    assert(first.questions.every(q => !['q0', 'q1'].includes(q.questionUid)));
    const again = await review.prepare(options);
    assert.deepEqual(again.questions.map(q => q.questionUid), first.questions.map(q => q.questionUid));
    await assert.rejects(review.prepare({ ...options, next: true, currentItems: [] }), /CALC_ROUND_UNFINISHED/);
    const next = await review.prepare({ ...options, next: true, currentItems: [{ k: first.questions[0].ssKey, r: 'w' }, { k: first.questions[1].ssKey, r: 'c' }] });
    assert.equal(next.questions.length, 1);
    assert.equal(next.questions[0].ssSrc, 1);
    assert(!first.questions.some(q => q.questionUid === next.questions[0].questionUid));
    const otherDevice = { ...options, wrongIds: [2, 1], storage: { getItem: () => null, setItem() {} } };
    const recovered = await review.prepare(otherDevice);
    assert.equal(recovered.questions[0].questionUid, next.questions[0].questionUid);
    const third = await review.prepare({ ...otherDevice, next: true, currentItems: [{ k: next.questions[0].ssKey, r: 'w' }] });
    assert(!serverItems.slice(0, -1).some(item => item.u === third.questions[0].questionUid));
  } finally { global.fetch = oldFetch; }
});

test('예제와 같은 문항을 제외하고 남은 오답 문항만 저장해 여러 기기에서 이어간다', async () => {
  const question = (uid, skillId, family) => ({
    questionUid: uid, skillId, grade: 'M2', practiceLevel: 2, family,
    sourceFingerprint: 'fp-' + uid, content: '$' + uid + '$', answer: '$1$', solution: '$1=1$'
  });
  const originals = [question('original-1', 'first-skill', 'first'), question('original-2', 'second-skill', 'second')];
  const example = question('example-alias', 'first-skill', 'example');
  const workedExampleQuestion = question('worked-example', 'first-skill', 'example');
  const otherExample = question('other-worked-example', 'second-skill', 'other-example');
  const otherExampleAlias = question('other-example-alias', 'second-skill', 'other-example');
  const remaining = question('remaining-question', 'second-skill', 'remaining');
  const skills = new Map([
    ['first-skill', { id: 'first-skill', grade: 'M2', questions: [originals[0], workedExampleQuestion], equivalentUids: { [example.questionUid]: workedExampleQuestion.questionUid } }],
    ['second-skill', { id: 'second-skill', grade: 'M2', questions: [originals[1], otherExample, remaining], equivalentUids: { [otherExampleAlias.questionUid]: otherExample.questionUid } }]
  ]);
  const exam = {
    assignment_id: 'partial-A',
    mixed_payload_json: JSON.stringify({
      meta: { sourceKind: 'calculation-practice-v1', workedExamples: [example] },
      questions: originals
    })
  };
  const serverItems = [], stored = new Map(), posted = [];
  const oldFetch = global.fetch;
  global.fetch = async url => ({ ok: true, json: async () => ({ skill: skills.get(new URL(url).pathname.split('/').at(-1).replace('.json', '')) }) });
  const makeOptions = storage => ({
    exam, exams: [{
      assignment_id: 'other-A',
      mixed_payload_json: JSON.stringify({
        meta: { sourceKind: 'calculation-practice-v1', workedExamples: [otherExampleAlias] },
        questions: []
      })
    }], studentId: 'S', wrongIds: [1, 2], storage, baseUrl: 'https://example.com/apmath/student/',
    random: () => 0,
    remote: {
      enabled: () => true,
      get: async () => ({ ok: true, items: serverItems }),
      post: async ({ items }) => { posted.push(...items); serverItems.push(...items); return { ok: true }; }
    }
  });
  try {
    const first = await review.prepare(makeOptions({
      getItem: key => stored.get(key) || null,
      setItem: (key, value) => stored.set(key, value)
    }));
    assert.deepEqual(first.questions.map(q => q.questionUid), [remaining.questionUid]);
    assert.deepEqual(first.questions.map(q => q.ssSrc), [2]);
    assert.deepEqual(posted.map(item => item.src), [2]);
    assert(!posted.some(item => [example.questionUid, workedExampleQuestion.questionUid, otherExample.questionUid, otherExampleAlias.questionUid].includes(item.u)));
    assert.deepEqual(JSON.parse([...stored.values()][0]).rounds, [[{ uid: remaining.questionUid, src: 2 }]]);

    const resumed = await review.prepare(makeOptions({ getItem: () => null, setItem() {} }));
    assert.deepEqual(resumed.questions.map(q => q.questionUid), [remaining.questionUid]);
    assert.deepEqual(resumed.questions.map(q => q.ssSrc), [2]);
    serverItems[0].src = 1;
    await assert.rejects(review.prepare(makeOptions({getItem:()=>null,setItem(){}})), /CALC_HISTORY_INCOMPLETE/);
  } finally {
    global.fetch = oldFetch;
  }
});

test('계산력 오답의 인쇄 링크는 모바일 맞춤과 포털 복귀 정보를 담는다', () => {
  const html = fs.readFileSync(require.resolve('../apmath/student/index.html'), 'utf8');
  const start = html.indexOf("const calculationPrint = globalThis.StudentCalculationReview?.payload(exam)");
  const end = html.indexOf('// 이 화면의 기록:', start);
  const printFlow = html.slice(start, end);
  assert.match(printFlow, /url\.searchParams\.set\('studentReview', '1'\)/);
  assert.match(printFlow, /url\.searchParams\.set\('fit', 'screen'\)/);
  assert.match(printFlow, /studentReturnTarget\?\.\(window\.location\.href\)/);
  assert.match(printFlow, /url\.searchParams\.set\('studentReturnTo', returnTarget\)/);
  assert.match(html, /오답 .+round\.questions\.length/);
  assert.match(html, /data-calculation-original/);
  assert.match(html, /openSelfStudy\('wrong', exam\.assignment_id, from\)/);
});

test('포털이 발행 단계만 고르고, 내용이 검증된 옛 발행본은 UID로 복원한다', async () => {
  const questions = Array.from({ length: 5 }, (_, i) => ({ questionUid: `p${i}`, skillId: 's', grade:'M2', family: `f${i}`, practiceLevel: i === 2 ? 2 : 1, sourceFingerprint: `fp${i}`, content: `x+${i}`, answer: `$${i}$`, solution: `$${i}$` }));
  const oldFetch = global.fetch;
  global.fetch = async () => ({ ok: true, json: async () => ({ skill: { id: 's', grade:'M2', questions } }) });
  const makeOptions = question => ({ exam: { assignment_id: 'A', mixed_payload_json: JSON.stringify({ meta: { sourceKind: 'calculation-practice-v1' }, questions: [question] }) }, studentId: 'S', wrongIds: [1], storage: { getItem: () => null, setItem() {} }, remote: { enabled: () => true, get: async () => ({ ok: true, items: [] }), post: async () => ({ ok: true }) }, baseUrl: 'https://example.com/apmath/student/', random: () => 0 });
  try {
    const current = await review.prepare(makeOptions(questions[0]));
    assert.equal(current.questions[0].practiceLevel, 1);
    const { practiceLevel, ...legacy } = questions[0];
    const restored = await review.prepare(makeOptions(legacy));
    assert.equal(restored.questions[0].practiceLevel, 1);
    await assert.rejects(review.prepare(makeOptions({ ...questions[0], practiceLevel: 2 })), /ORIGINAL_LEVEL_UNRESOLVED/);
    await assert.rejects(review.prepare(makeOptions({ ...questions[0], grade: 'M3' })), /ORIGINAL_LEVEL_UNRESOLVED/);
    await assert.rejects(review.prepare(makeOptions({ ...legacy, content: 'changed' })), /ORIGINAL_LEVEL_UNRESOLVED/);
  } finally { global.fetch = oldFetch; }
});

test('교사 저장 학년과 단계에 맞는 발행본 및 예전 중1 발행본을 소비한다', async () => {
  const bank = (grade, id) => Array.from({ length: 6 }, (_, i) => ({ questionUid: `${id}-${i}`, skillId: id, grade, family: `family-${i}`, practiceLevel: i === 5 ? 2 : 3, sourceFingerprint: `fingerprint-${id}-${i}`, content: `$x+${i}$`, answer: `$${i}$`, solution: `$${i}$` }));
  const m2 = bank('M2', 'm2-skill'), m1 = bank('M1', 'm1-skill');
  const oldFetch = global.fetch;
  global.fetch = async url => {
    const questions = String(url).includes('m2-skill') ? m2 : m1;
    return { ok: true, json: async () => ({ skill: { id: questions[0].skillId, grade: questions[0].grade, questions } }) };
  };
  const options = (q, grade) => ({ exam: { assignment_id: 'A', mixed_payload_json: JSON.stringify({ meta: { sourceKind: 'calculation-practice-v1', grade }, selection_filters: { grade, practiceLevel: 3, primaryPaths: [], sourceFiles: [`calculation/${q.skillId}.js`] }, questions: [q] }) }, studentId: 'S', wrongIds: [1], storage: { getItem: () => null, setItem() {} }, remote: { enabled: () => true, get: async () => ({ ok: true, items: [] }), post: async () => ({ ok: true }) }, baseUrl: 'https://example.com/apmath/student/', random: () => 0 });
  try {
    const issued = await review.prepare(options(m2[0], '중2'));
    assert.equal(issued.questions[0].grade, 'M2');
    assert.equal(issued.questions[0].practiceLevel, 3);
    await assert.rejects(review.prepare(options({ ...m2[0], grade: 'M3' }, '중2')), /ORIGINAL_LEVEL_UNRESOLVED/);
    await assert.rejects(review.prepare(options({ ...m2[0], practiceLevel: 2 }, '중2')), /ORIGINAL_LEVEL_UNRESOLVED/);
    const { practiceLevel, ...legacy } = m1[0];
    const restored = await review.prepare(options(legacy, '중1'));
    assert.equal(restored.questions[0].grade, 'M1');
    assert.equal(restored.questions[0].practiceLevel, 3);
    const invalidGrade = { ...m2[1], grade: 'M3' };
    const originalFetch = global.fetch;
    global.fetch = async () => ({ ok: true, json: async () => ({ skill: { id: 'm2-skill', grade: 'M2', questions: [m2[0], invalidGrade, m2[2]] } }) });
    const guarded = await review.prepare({ ...options(m2[0], '중2'), random: () => 0.999 });
    assert.equal(guarded.questions[0].grade, 'M2');
    global.fetch = originalFetch;
  } finally { global.fetch = oldFetch; }
});

test('은퇴한 도형 유형은 새 오답변형에서 제외하고 기존 전체 회차는 복원한다', async () => {
  const hash = value => createHash('sha256').update(value).digest('hex');
  const question = (skillId, n, family) => ({
    questionUid: 'qid_v1_' + hash(`${skillId}:${n}`), skillId, grade: 'M2', practiceLevel: 2,
    family, sourceFingerprint: hash(`fp:${skillId}:${n}`), content: `$x+${n}$`, answer: `$${n}$`, solution: `$x+${n}=${n}$`
  });
  const geoOriginal = question('m2-similarity', 0, '닮음');
  const geoSaved = question('m2-similarity', 1, '닮음');
  const calcOriginal = question('m2-add', 0, '덧셈0');
  const calcSaved = question('m2-add', 1, '덧셈1');
  const calcNext = question('m2-add', 2, '덧셈2');
  const history = JSON.stringify({ schemaVersion: 'calculation-source-v1', skillId: 'm2-similarity', questions: [geoOriginal, geoSaved] });
  const retiredSkill = { id: 'm2-similarity', grade: 'M2', retired: true, questions: [], history: { file: 'history/m2-similarity.json', sha256: hash(history) } };
  const activeSkill = { id: 'm2-add', grade: 'M2', questions: [calcOriginal, calcSaved, calcNext] };
  const oldFetch = global.fetch;
  global.fetch = async url => String(url).includes('/history/') ? new Response(history) :
    new Response(JSON.stringify({ skill: String(url).includes('m2-similarity') ? retiredSkill : activeSkill }));
  const makeOptions = (examQuestions, savedItems, store = new Map()) => {
    const posted = [];
    const exam = { assignment_id: 'retired-A', mixed_payload_json: JSON.stringify({ meta: { sourceKind: 'calculation-practice-v1' }, questions: examQuestions }) };
    const options = {
      exam, studentId: 'S', wrongIds: examQuestions.map((_, i) => i + 1), baseUrl: 'https://example.com/apmath/student/',
      storage: { getItem: key => store.get(key) || null, setItem: (key, value) => store.set(key, value) },
      remote: { enabled: () => true, get: async () => ({ ok: true, items: savedItems }), post: async ({ items }) => { posted.push(...items); savedItems.push(...items); return { ok: true }; } },
      random: () => 0
    };
    return { options, posted };
  };
  try {
    const emptySaved = [];
    const fresh = makeOptions([geoOriginal, calcOriginal], emptySaved);
    const first = await review.prepare(fresh.options);
    assert.deepEqual(first.questions.map(q => q.ssSrc), [2]);
    assert.equal(first.questions.length, 1);
    assert.deepEqual(fresh.posted.map(item => item.src), [2]);

    const existingItems = [geoSaved, calcSaved].map((q, index) => ({ k: q.questionUid, u: q.questionUid, src: index + 1, r: index === 0 ? 'w' : null }));
    const unfinished = makeOptions([geoOriginal, calcOriginal], [{ ...existingItems[0], r: null }, existingItems[1]]);
    assert.deepEqual((await review.prepare(unfinished.options)).questions.map(q => q.questionUid), [calcSaved.questionUid]);
    const restoredCase = makeOptions([geoOriginal, calcOriginal], existingItems.slice());
    const restored = await review.prepare(restoredCase.options);
    assert.deepEqual(restored.questions.map(q => q.questionUid), [geoSaved.questionUid, calcSaved.questionUid]);
    const next = await review.prepare({ ...restoredCase.options, next: true, currentItems: restored.questions.map(q => ({ k: q.ssKey, r: 'w' })) });
    assert.deepEqual(next.questions.map(q => q.ssSrc), [2]);
    assert.deepEqual(restoredCase.posted.map(item => item.src), [2]);

    const allRetired = makeOptions([geoOriginal], []);
    const complete = await review.prepare(allRetired.options);
    assert.deepEqual(complete, { complete: true, retired: true, hasPreviousRound: false });
    assert.deepEqual(allRetired.posted, []);
  } finally { global.fetch = oldFetch; }
});

test('은퇴 사유는 원본 오답 및 기존 저장 회차를 여는 안내로 처리한다', () => {
  const source = require('node:fs').readFileSync(require('node:path').join(__dirname, '../apmath/student/index.html'), 'utf8');
  assert.match(source, /if \(round\.retired\)[\s\S]*data-retired-original/);
  assert.match(source, /data-retired-previous/);
  assert.match(source, /원본 오답 보기/);
});
