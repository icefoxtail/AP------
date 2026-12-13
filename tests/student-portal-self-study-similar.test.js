// Student portal: "유사 문항 풀어보기" supply rules (same-number pairing from the exam's similar papers).
// Defect conditions only; no fixed operating counts.
const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const root = path.resolve(__dirname, '..');
const view = require('../apmath/student/self-study-view.js');
const similar = require('../apmath/student/self-study-similar.js');
const link = require('../apmath/student/similar-link.js');
const html = fs.readFileSync(path.join(root, 'apmath/student/index.html'), 'utf8');

const make = (count, prefix, extra = () => ({})) => Array.from({ length: count }, (_, i) => ({ id: i + 1, content: `${prefix}${i + 1}`, choices: ['1', '2', '3', '4', '5'], answer: '①', solution: '풀이', ...extra(i) }));
const original = make(4, 'O');
const map = link.normalizeMap({
  version: 1,
  map: { 'original/x/a.js': [['similar/x/a_유사2.js', 4], ['similar/x/a_유사.js', 4], ['similar/x/a_유사3.js', 4], ['similar/x/a_다른수.js', 5]] },
  textbookMap: { 'textbooks/high/h2/book.js': { rounds: [1, 2, 3].map(round => ({
    round, count: 3, files: [{ file: `similar/high/h2/book_유사${round === 1 ? '' : round}.js`, count: 3 }],
    sourceQuestions: Object.fromEntries(['a', 'b', 'c'].map((letter, index) => [`qid_v1_${letter.repeat(64)}`, [index + 1, 0, index + 1]]))
  })) } }
});
const exam = { assignment_id: 'a1', archive_file: 'exams/original/x/a.js', question_count: 4, is_submitted: 1, wrong_ids: [2, 4] };

test('same-number pairing: wrong number N gets the similar paper\'s number N, labelled with its origin', () => {
  const sim = make(4, 'S');
  const set = similar.buildSimilarSet({ title: 't', originalQuestions: original, wrongIds: [4, 2], similarSets: [{ file: 'f', questions: sim }] });
  assert.deepEqual(set.questions.map(q => q.content), ['S2', 'S4']);
  assert.deepEqual(set.questions.map(q => q.sourceLabel), ['원본 2번의 유사', '원본 4번의 유사']);
  assert.deepEqual(set.questions.map(q => q.no), [1, 2], 'cards are numbered in the order shown');
});

test('a similar paper with another question count is not used at all', () => {
  const set = similar.buildSimilarSet({ originalQuestions: original, wrongIds: [1, 2], similarSets: [{ file: 'f', questions: make(5, 'S') }] });
  assert.deepEqual(set.questions, []);
  assert.match(set.emptyText, /찾지 못/);
  assert.deepEqual(similar.usableSets(exam, map, link).map(set => set.file), ['similar/x/a_유사.js', 'similar/x/a_유사2.js'], 'the 5-question paper is dropped; past exams keep their two-round behavior');
  assert.equal(similar.canOffer({ ...exam, question_count: 9 }, map, link), false);
  assert.equal(similar.canOffer(exam, map, link), true);
  assert.equal(similar.canOffer({ ...exam, archive_file: 'MIXED:key' }, map, link), false, 'frozen/made-to-order papers are out of scope');
  assert.equal(similar.canOffer({ ...exam, archive_file: 'exams/original/x/none.js' }, map, link), false, 'no similar paper: no button');
  assert.equal(similar.canOffer(exam, null, link), false);
});

test('a similar question without an answer is never offered; a stock explanation stays (the card hides only that button)', () => {
  const sim = make(4, 'S', i => (i === 1 ? { answer: '  ' } : i === 3 ? { solution: '[JS 기준 풀이] 틀 문구' } : {}));
  const set = similar.buildSimilarSet({ originalQuestions: original, wrongIds: [2, 4], similarSets: [{ file: 'f', questions: sim }] });
  assert.deepEqual(set.questions.map(q => q.content), ['S4'], 'S2 has no answer: nothing is invented for wrong number 2');
  assert.equal(view.hasRealSolution(set.questions[0]), false);
});

test('past exam self-study keeps two similar questions per wrong answer, first paper first', () => {
  const sets = ['a', 'b', 'c'].map(name => ({ file: name, questions: make(4, `S${name}`) }));
  const set = similar.buildSimilarSet({ originalQuestions: original, wrongIds: [3], similarSets: sets });
  assert.deepEqual(set.questions.map(q => q.content), ['Sa3', 'Sb3']);
  assert.deepEqual(set.questions.map(q => q.sourceLabel), ['원본 3번의 유사 1', '원본 3번의 유사 2']);
});

test('a similar question that names its source is matched by that name (past exam ids may skip a number)', () => {
  const skipping = [1, 2, 3, 5].map(id => ({ id, content: `O${id}`, answer: '1' }));
  const sim = [1, 2, 3, 5].map((id, i) => ({ id: i + 1, content: `S${id}`, answer: '1', sourceQid: `q${String(id).padStart(2, '0')}` }));
  const set = similar.buildSimilarSet({ originalQuestions: skipping, wrongIds: [4], similarSets: [{ file: 'f', questions: sim }] });
  assert.deepEqual(set.questions.map(q => q.content), ['S5'], 'position 4 = past id 5 = similar sourceQid q05');
  const byNo = make(4, 'S', i => ({ sourceQuestionNo: 4 - i }));
  assert.equal(similar.buildSimilarSet({ originalQuestions: original, wrongIds: [1], similarSets: [{ file: 'f', questions: byNo }] }).questions[0].content, 'S4', 'sourceQuestionNo wins over position');
  const unmatched = similar.buildSimilarSet({ originalQuestions: original, wrongIds: [1], similarSets: [{ file: 'f', questions: make(4, 'S', () => ({ sourceQuestionNo: 99 })) }] });
  assert.deepEqual(unmatched.questions, [], 'named for another number: not used for this one');
});

test('builder sourceQid follows source-array ordinal even when the textbook display ids skip or repeat', () => {
  const sourceRows = [17, 17, 22].map((id, index) => ({ id, questionUid: `qid_v1_${String(index + 1).padStart(64, 'a')}`, sourceQuestionNo: index + 1, content: `B${index + 1}`, answer: '1' }));
  const simRows = [1, 2, 3].map((sourceQid, index) => ({ sourceQid, sourceQuestionNo: sourceRows[index].sourceQuestionNo,
    sourceQuestionUid: `qid_v1_${String(index + 1).padStart(64, 'a')}`, content: `S${index + 1}`, answer: '1' }));
  const set = similar.buildSimilarSet({ originalQuestions: sourceRows, wrongIds: [2], similarSets: [{ file: 'textbook-similar.js', questions: simRows }] });
  assert.deepEqual(set.questions.map(q => q.content), ['S2'], 'source ordinal 2 is not confused with repeated display id 17');
});

test('textbook pairing prefers the exact sourceQuestionUid and presents up to three labelled rounds', () => {
  const uids = ['qid_v1_' + 'a'.repeat(64), 'qid_v1_' + 'b'.repeat(64), 'qid_v1_' + 'c'.repeat(64)];
  const bookQuestions = uids.map((questionUid, index) => ({ id: index + 1, questionUid, content: `원문${index + 1}`, answer: '원답' }));
  const rounds = ['유사', '유사2', '유사3'].map((round, roundNo) => ({
    file: `similar/high/h2/book_${round}.js`,
    questions: [
      { id: 1, sourceQuestionUid: uids[2], content: `R${roundNo + 1}-3`, answer: 'A', solution: '풀이' },
      { id: 2, sourceQuestionUid: uids[0], content: `R${roundNo + 1}-1`, answer: 'A', solution: '풀이' },
      { id: 3, sourceQuestionUid: uids[1], content: `R${roundNo + 1}-2`, answer: 'A', solution: '풀이' }
    ]
  }));
  const set = similar.buildSimilarSet({
    title: '교과서', originalQuestions: bookQuestions, wrongIds: [2, 1], similarSets: rounds, sourceName: '교과서', isTextbook: true
  });
  assert.deepEqual(set.questions.map(q => q.content), ['R1-1', 'R2-1', 'R3-1', 'R1-2', 'R2-2', 'R3-2']);
  assert.deepEqual(set.questions.map(q => q.sourceLabel), [
    '교과서 1번의 유사 1', '교과서 1번의 유사 2', '교과서 1번의 유사 3',
    '교과서 2번의 유사 1', '교과서 2번의 유사 2', '교과서 2번의 유사 3'
  ]);
  assert.ok(set.questions.every(q => q.answer && q.solution), 'answer and explanation stay with each card');
});

test('textbook source UID is required; sourceQid or position alone cannot substitute for it', () => {
  const source = [{ id: 17, content: '원문', answer: 'A' }];
  const generated = [{ id: 1, sourceQid: 1, sourceQuestionNo: 17, content: '유사', answer: 'A' }];
  const set = similar.buildSimilarSet({ originalQuestions: source, wrongIds: [1], similarSets: [{ file: 'similar/book_유사.js', questions: generated }], isTextbook: true });
  assert.deepEqual(set.questions, []);
});

test('textbook self-study rejects an issued snapshot whose UID or source row does not match the loaded textbook', () => {
  const uidA = 'qid_v1_' + 'a'.repeat(64), uidB = 'qid_v1_' + 'b'.repeat(64);
  const source = [
    { id: 1, questionUid: uidA, content: '원문 A', answer: 'A' },
    { id: 2, questionUid: uidB, content: '원문 B', answer: 'B' },
  ];
  const similarRows = [
    { sourceQuestionUid: uidA, content: '유사 A', answer: 'A' },
    { sourceQuestionUid: uidB, content: '유사 B', answer: 'B' },
  ];
  const mismatchedUid = source.map(q => ({ ...q }));
  mismatchedUid[0].questionUid = uidB;
  const byUid = similar.buildSimilarSet({ originalQuestions: source, issuedQuestions: mismatchedUid,
    wrongIds: [1], similarSets: [{ file: 'book_유사.js', questions: similarRows }], isTextbook: true });
  assert.deepEqual(byUid.questions, [], 'same text with a different issued UID is not treated as the same source row');

  const missingIssuedRow = [source[0]];
  const byPosition = similar.buildSimilarSet({ originalQuestions: source, issuedQuestions: missingIssuedRow,
    wrongIds: [2], similarSets: [{ file: 'book_유사.js', questions: similarRows }], isTextbook: true });
  assert.deepEqual(byPosition.questions, [], 'a missing issued row is not silently replaced by the current file row');
});

test('full textbook assignment merges split files by verified source ordinal for all three rounds', async () => {
  const uids = ['qid_v1_' + 'a'.repeat(64), 'qid_v1_' + 'b'.repeat(64), 'qid_v1_' + 'c'.repeat(64)];
  const book = { archive_file: 'exams/textbooks/high/h2/book.js', question_count: 3 };
  const roundGroups = [1, 2, 3].map(round => ({ round, count: 3,
    files: [
      { file: `similar/high/h2/book_${round}_a.js`, count: 2 },
      { file: `similar/high/h2/book_${round}_b.js`, count: 1 }
    ],
    sourceQuestions: Object.fromEntries(uids.map((uid, index) => [uid, { sourceQid: index + 1,
      file: `similar/high/h2/book_${round}_${index < 2 ? 'a' : 'b'}.js`, questionNo: index < 2 ? index + 1 : 1 }]))
  }));
  const table = link.normalizeMap({ version: 1, map: {}, textbookMap: { 'textbooks/high/h2/book.js': { rounds: roundGroups } } });
  assert.equal(similar.canOffer(book, table, link), true);
  const originalRows = make(3, 'B', i => ({ id: [17, 17, 22][i] }));
  const bank = rows => `window.questionBank = ${JSON.stringify(rows)};`;
  const files = { 'exams/textbooks/high/h2/book.js': bank(originalRows) };
  for (const group of roundGroups) {
    files[`exams/${group.files[0].file}`] = bank([
      { sourceQid: 1, sourceQuestionUid: uids[0], content: `R${group.round}-1`, answer: 'A', solution: '풀이' },
      { sourceQid: 2, sourceQuestionUid: uids[1], content: `R${group.round}-2`, answer: 'B', solution: '풀이' }
    ]);
    files[`exams/${group.files[1].file}`] = bank([
      { sourceQid: 3, sourceQuestionUid: uids[2], content: `R${group.round}-3`, answer: 'C', solution: '풀이' }
    ]);
  }
  const fetchImpl = async url => {
    const key = decodeURIComponent(new URL(url).pathname.replace(/^.*\/archive\//, ''));
    return files[key] ? { ok: true, text: async () => files[key] } : { ok: false };
  };
  const loaded = await similar.loadSimilarSets(book, table, { view, link, fetchImpl, baseUrl: 'https://school.test/AP------/apmath/student/index.html' });
  const set = similar.buildSimilarSet({ ...loaded, wrongIds: [2, 3], sourceName: '교과서' });
  assert.deepEqual(set.questions.map(q => q.content), ['R1-2', 'R2-2', 'R3-2', 'R1-3', 'R2-3', 'R3-3']);
  assert.ok(set.questions.every(q => q.answer && q.solution));
});

test('opening one textbook round fetches its source and only that round\'s mapped files', async () => {
  const uids = ['qid_v1_' + 'a'.repeat(64), 'qid_v1_' + 'b'.repeat(64)];
  const book = { archive_file: 'exams/textbooks/high/h2/rounded.js', question_count: 2 };
  const groups = [1, 2, 3].map(round => ({ round, count: 2,
    files: [{ file: `similar/high/h2/rounded_${round}.js`, count: 2 }],
    sourceQuestions: Object.fromEntries(uids.map((uid, index) => [uid, { sourceQid: index + 1,
      file: `similar/high/h2/rounded_${round}.js`, questionNo: index + 1 }]))
  }));
  const table = link.normalizeMap({ version: 1, map: {}, textbookMap: { 'textbooks/high/h2/rounded.js': { rounds: groups } } });
  const requested = [];
  const files = {
    'exams/textbooks/high/h2/rounded.js': `window.questionBank = ${JSON.stringify(uids.map((questionUid, index) => ({ id: index + 1, questionUid, content: `원문${index + 1}` })))}`,
    'exams/similar/high/h2/rounded_2.js': `window.questionBank = ${JSON.stringify(uids.map((sourceQuestionUid, index) => ({ id: index + 1, sourceQuestionUid, content: `R2-${index + 1}`, answer: 'A' })))}`,
  };
  const fetchImpl = async url => {
    const key = decodeURIComponent(new URL(url).pathname.replace(/^.*\/archive\//, ''));
    requested.push(key);
    return files[key] ? { ok: true, text: async () => files[key] } : { ok: false };
  };
  const loaded = await similar.loadSimilarSets(book, table, { view, link, fetchImpl,
    baseUrl: 'https://school.test/AP------/apmath/student/index.html', roundNo: 2 });
  assert.deepEqual(requested.sort(), ['exams/textbooks/high/h2/rounded.js', 'exams/similar/high/h2/rounded_2.js'].sort());
  assert.deepEqual(loaded.similarSets.map(row => row.round), [2]);
});

test('MIXED self-study only loads and shows selected wrong textbook source UIDs', async () => {
  const uidA = 'qid_v1_' + 'a'.repeat(64), uidB = 'qid_v1_' + 'b'.repeat(64), uidOther = 'qid_v1_' + 'c'.repeat(64);
  const mixed = {
    assignment_id: 'mixed-1', archive_file: 'MIXED:snapshot-1', question_count: 3, wrong_ids: [2],
    mixed_payload_json: JSON.stringify({ questions: [
      { id: 1, questionUid: 'mix-1', _sourceFile: 'textbooks/high/h2/book.js', questionUid: uidA },
      { id: 2, questionUid: 'mix-2', _sourceFile: 'textbooks/high/h2/book.js', questionUid: uidB },
      { id: 3, questionUid: 'mix-3', _sourceFile: 'original/high/h2/past.js', questionUid: uidOther }
    ] })
  };
  assert.equal(similar.canOffer(mixed, map, link), false, 'MIXED never gets a whole-file similar entry');
  assert.equal(similar.canOfferMixed(mixed, map, link, [2]), true, 'only the wrong selected textbook UID is considered');
  assert.equal(similar.canOfferMixed(mixed, map, link, [3]), false, 'a non-textbook source is excluded');
  const bank = (questions) => `window.questionBank = ${JSON.stringify(questions)};`;
  const files = Object.fromEntries(['유사', '유사2', '유사3'].map((suffix, i) => [
    `exams/similar/high/h2/book_${suffix}.js`,
    bank([
      { id: 1, sourceQuestionUid: uidA, content: `wrong-A-${i}`, answer: 'A', solution: 'A 풀이' },
      { id: 2, sourceQuestionUid: uidB, content: `wrong-B-${i}`, answer: 'B', solution: 'B 풀이' },
      { id: 3, sourceQuestionUid: uidOther, content: `unselected-${i}`, answer: 'C', solution: '누출 금지' }
    ])
  ]));
  const requested = [];
  const fetchImpl = async url => {
    const key = decodeURIComponent(new URL(url).pathname.replace(/^.*\/archive\//, ''));
    requested.push(key);
    return files[key] ? { ok: true, text: async () => files[key] } : { ok: false };
  };
  const loaded = await similar.loadMixedSimilarSets(mixed, map, [2], { view, link, fetchImpl, baseUrl: 'https://school.test/AP------/apmath/student/index.html' });
  assert.deepEqual(requested.sort(), [
    'exams/similar/high/h2/book_유사.js', 'exams/similar/high/h2/book_유사2.js', 'exams/similar/high/h2/book_유사3.js'
  ].sort(), 'only the mapped textbook similar files are fetched; no MIXED or source full-paper file is fetched');
  const set = similar.buildMixedSimilarSet({ ...loaded, wrongIds: [2] });
  assert.deepEqual(set.questions.map(q => q.content), ['wrong-B-0', 'wrong-B-1', 'wrong-B-2']);
  assert.ok(set.questions.every(q => q.sourceQuestionUid === uidB && q.sourceTextbookFile === 'textbooks/high/h2/book.js'));
  assert.ok(set.questions.every(q => q.answer && q.solution));
  assert.doesNotMatch(JSON.stringify(set.questions), /unselected|wrong-A|누출 금지/);
});

test('MIXED with no wrong answers can offer the selected textbook source questions only', () => {
  const uidA = 'qid_v1_' + 'a'.repeat(64), uidB = 'qid_v1_' + 'b'.repeat(64);
  const mixed = { archive_file: 'MIXED:snapshot', question_count: 2, wrong_ids: [], mixed_payload_json: JSON.stringify({ questions: [
    { _sourceFile: 'textbooks/high/h2/book.js', questionUid: uidA },
    { _sourceFile: 'textbooks/high/h2/book.js', questionUid: uidB }
  ] }) };
  assert.equal(similar.canOfferMixed(mixed, map, link, []), true);
  assert.deepEqual(similar.mixedSources(mixed, map, link, []).map(row => row.source.uid), [uidA, uidB]);
});

test('MIXED without the exact textbook source UID never falls back to a question number', () => {
  const mixed = { archive_file: 'MIXED:opaque', question_count: 1, mixed_payload_json: JSON.stringify({ questions: [{ id: 1, sourceArchiveFile: 'textbooks/high/h2/book.js', sourceQuestionNo: 1 }] }) };
  assert.equal(similar.canOfferMixed(mixed, map, link, [1]), false);
  assert.deepEqual(similar.buildMixedSimilarSet({ issuedQuestions: JSON.parse(mixed.mixed_payload_json).questions, wrongIds: [1], similarSets: [
    { sourceFile: 'textbooks/high/h2/book.js', sourceUid: 'qid_v1_' + 'a'.repeat(64), file: 'similar/high/h2/book_유사.js', questions: make(3, 'S', () => ({ sourceQuestionNo: 1 })) }
  ] }).questions, [], 'no UID match, no positional/source-number substitution');
});

test('MIXED round loading fetches only selected-round files and rejects incomplete or duplicate-UID output', async () => {
  const uidA = 'qid_v1_' + 'a'.repeat(64), uidB = 'qid_v1_' + 'b'.repeat(64);
  const sourceA = 'textbooks/high/h2/a.js', sourceB = 'textbooks/high/h2/b.js';
  const groupsFor = (uid, fileBase) => [1, 2, 3].map(round => ({ round, count: 1,
    files: [{ file: `similar/high/h2/${fileBase}_${round}.js`, count: 1 }],
    sourceQuestions: { [uid]: { sourceQid: 1, file: `similar/high/h2/${fileBase}_${round}.js`, questionNo: 1 } }
  }));
  const table = link.normalizeMap({ version: 1, map: {}, textbookMap: {
    [sourceA]: { rounds: groupsFor(uidA, 'a') }, [sourceB]: { rounds: groupsFor(uidB, 'b') },
  } });
  const mixed = { assignment_id: 'mixed-partial-round', archive_file: 'MIXED:partial', question_count: 2,
    mixed_payload_json: JSON.stringify({ questions: [
      { id: 1, _sourceFile: sourceA, questionUid: uidA },
      { id: 2, _sourceFile: sourceB, questionUid: uidB },
    ] }) };
  const requested = [];
  const files = {
    'exams/similar/high/h2/a_2.js': `window.questionBank = ${JSON.stringify([{ sourceQuestionUid: uidA, content: 'A2', answer: 'A' }])}`,
    // b_2 intentionally fails to load.
  };
  const fetchImpl = async url => {
    const key = decodeURIComponent(new URL(url).pathname.replace(/^.*\/archive\//, ''));
    requested.push(key);
    return files[key] ? { ok: true, text: async () => files[key] } : { ok: false };
  };
  const loaded = await similar.loadMixedSimilarSets(mixed, table, [], { view, link, fetchImpl,
    baseUrl: 'https://school.test/AP------/apmath/student/index.html', roundNo: 2 });
  assert.deepEqual(requested.sort(), ['exams/similar/high/h2/a_2.js', 'exams/similar/high/h2/b_2.js'].sort(),
    'the loader requests only source-mapped files for the selected round');
  const partial = similar.buildMixedSimilarSet({ ...loaded, wrongIds: [], requiredSourceUids: [uidA, uidB] });
  assert.deepEqual(partial.questions, [], 'a failed source file cannot silently produce a shorter mixed round');

  const duplicate = { ...mixed, mixed_payload_json: JSON.stringify({ questions: [
    { id: 1, _sourceFile: sourceA, questionUid: uidA },
    { id: 2, _sourceFile: sourceA, questionUid: uidA },
  ] }) };
  assert.deepEqual(similar.mixedSources(duplicate, table, link, []), [], 'duplicate frozen source UIDs are not offered');
  assert.deepEqual(similar.buildMixedSimilarSet({ issuedQuestions: JSON.parse(duplicate.mixed_payload_json).questions,
    wrongIds: [], similarSets: [{ sourceFile: sourceA, sourceUid: uidA, file: 'similar/high/h2/a_2.js', round: 2,
      questions: [{ sourceQuestionUid: uidA, content: 'A2', answer: 'A' }] }], requiredSourceUids: [uidA, uidA] }).questions, []);
});

test('the snapshot the student was graded on must be the same question as the file\'s', () => {
  const issued = original.map((q, i) => (i === 1 ? { ...q, content: 'different' } : q));
  const set = similar.buildSimilarSet({ originalQuestions: original, issuedQuestions: issued, wrongIds: [1, 2], similarSets: [{ file: 'f', questions: make(4, 'S') }] });
  assert.deepEqual(set.questions.map(q => q.content), ['S1']);
});

test('only the past exam file and its 1-2 similar papers are downloaded', async () => {
  const requested = [];
  const bank = questions => `window.questionBank = ${JSON.stringify(questions)};`;
  const files = { 'exams/original/x/a.js': bank(original), 'exams/similar/x/a_유사.js': bank(make(4, 'S')), 'exams/similar/x/a_유사2.js': bank(make(4, 'T')), 'exams/similar/x/a_유사3.js': 'oops(' };
  const fetchImpl = async url => {
    requested.push(decodeURIComponent(new URL(url).pathname.replace(/^.*\/archive\//, '')));
    const key = requested[requested.length - 1];
    return files[key] ? { ok: true, text: async () => files[key] } : { ok: false };
  };
  const loaded = await similar.loadSimilarSets(exam, map, { view, link, fetchImpl, baseUrl: 'https://school.test/AP------/apmath/student/index.html' });
  assert.equal(requested.length, 3, 'one past exam file + two similar papers');
  assert.ok(requested.every(item => /^exams\//.test(item)));
  assert.ok(!requested.some(item => /catalog|data\//.test(item)));
  const set = similar.buildSimilarSet({ ...loaded, wrongIds: [2] });
  assert.deepEqual(set.questions.map(q => q.content), ['S2', 'T2']);
  const none = await similar.loadSimilarSets({ ...exam, archive_file: 'exams/original/x/none.js' }, map, { view, link, fetchImpl });
  assert.deepEqual(none.similarSets, []);
});

test('the portal offers the similar button only with wrong numbers and a count-matching similar paper, next to the wrong-answer button', () => {
  const grab = name => html.match(new RegExp(`    function ${name}\\([^)]*\\) \\{[\\s\\S]*?\\n    \\}`))[0];
  const context = vm.createContext({
    globalThis: { StudentSelfStudyView: view, StudentSelfStudySimilar: similar, StudentSimilarLink: link },
    similarLinksMap: map,
    escapeHtml: value => String(value),
    isOmrReviewAvailable: item => Boolean(item.archive_file)
  });
  vm.runInContext(['normalizeOmrWrongIds', 'getStudentPortalRecordedSubmission', 'getSelfStudyWrongCount', 'canOfferSelfStudySimilar', 'selfStudyProgressText', 'renderSelfStudyWrongButton', 'renderSelfStudySimilarButton', 'renderSelfStudyActions'].map(grab).join('\n'), context);
  const both = context.renderSelfStudyActions(exam, 'list');
  assert.match(both, /has-two/);
  assert.match(both, /openSelfStudyWrong\('a1', 'list'\)/);
  assert.match(both, /openSelfStudySimilar\('a1', 'list'\)/);
  assert.doesNotMatch(context.renderSelfStudyActions({ ...exam, archive_file: 'exams/original/x/none.js' }, 'list'), /openSelfStudySimilar/, 'no similar paper: no similar button');
  assert.match(context.renderSelfStudyActions({ ...exam, archive_file: 'exams/original/x/none.js' }, 'list'), /openSelfStudyWrong/, 'the wrong-answer button stays');
  assert.doesNotMatch(context.renderSelfStudyActions({ ...exam, question_count: 9 }, 'list'), /openSelfStudySimilar/, 'count differs: not offered');
  assert.equal(context.renderSelfStudyActions({ ...exam, wrong_ids: [] }, 'result'), '', 'no wrong number: neither button');
  assert.equal(context.renderSelfStudyActions({ ...exam, archive_file: 'MIXED:k', mixed_payload_json: '{"questions":[{}]}' }, 'result').includes('openSelfStudySimilar'), false);

  const textbookMixed = { ...exam, assignment_id: 'mixed-book', archive_file: 'MIXED:book', wrong_ids: [1], question_count: 1,
    mixed_payload_json: JSON.stringify({ questions: [{ id: 1, _sourceFile: 'textbooks/high/h2/book.js', questionUid: 'qid_v1_' + 'a'.repeat(64) }] }) };
  assert.match(context.renderSelfStudyActions(textbookMixed, 'result'), /openSelfStudySimilar/,
    'a wrong selected textbook UID may offer only its verified similar self-study');
  const mixedNoWrong = { ...textbookMixed, wrong_ids: [] };
  assert.match(context.renderSelfStudyActions(mixedNoWrong, 'result'), /openSelfStudySimilar/,
    'a selected textbook source can still practice verified similar questions when there are no wrong answers');
});

test('wiring: script loaded, bottom jump between the two screens, state remembers which one', () => {
  assert.match(html, /<script src="\.\/self-study-similar\.js\?v=[^"]+"><\/script>/);
  assert.match(html, /label: '유사 문항 풀어보기', onClick: \(\) => openSelfStudy\('similar'/);
  assert.match(html, /label: '오답 다시 풀기', onClick: \(\) => openSelfStudy\('wrong'/);
  assert.match(html, /state\.kind = selfStudyKind/);
  assert.match(html, /loadSimilarSets\(exam, similarLinksMap, \{ link: globalThis\.StudentSimilarLink, roundNo \}\)/,
    'opening a single textbook round does not fetch the other rounds');
  assert.match(html, /loadMixedSimilarSets\(exam, similarLinksMap, \[\], \{ link, roundNo \}\)/,
    'opening a mixed round passes the selected round through to the loader');
  const source = fs.readFileSync(path.join(root, 'apmath/student/self-study-similar.js'), 'utf8');
  assert.doesNotMatch(source, /method:\s*['"](?:POST|PUT|PATCH|DELETE)|apiPost|localStorage\.setItem|archive2-catalog/, 'no writes, no catalog');
  assert.doesNotMatch(html, /self-study-similar\.js[^>]*async/);
});
