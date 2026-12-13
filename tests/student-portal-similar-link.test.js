// Student portal: past-exam card -> "유사문제 풀어보기" (self-study, nothing recorded).
// Defect conditions only: no fixed operating counts (how many past exams have similar sets changes weekly).
const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const crypto = require('node:crypto');
const { gzipSync } = require('node:zlib');
const { pathToFileURL } = require('node:url');

const root = path.resolve(__dirname, '..');
const link = require('../apmath/student/similar-link.js');
const html = fs.readFileSync(path.join(root, 'apmath/student/index.html'), 'utf8');
const BASE = 'https://school.test/AP------/apmath/student/index.html?omr=1';
const esc = (v) => String(v).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const options = { baseUrl: BASE, returnTarget: '/AP------/apmath/student/?omr=1', escapeHtml: esc };
const hrefs = (markup) => [...markup.matchAll(/href="([^"]+)"/g)].map((m) => new URL(m[1].replace(/&amp;/g, '&')));

const map = link.normalizeMap({
  version: 1,
  map: {
    'original/high/h1/2mid/25_가고_2학기_중간_고1_기출.js': [['similar/high/h1/2mid/25_가고_2학기_중간_고1_기출_유사.js', 20]],
    'original/high/h1/2mid/25_나고_2학기_중간_고1_기출.js': [
      ['similar/high/h1/2mid/25_나고_2학기_중간_고1_기출_유사.js', 22],
      ['similar/high/h1/2mid/25_나고_2학기_중간_고1_기출_유사2.js', 22],
    ],
  },
  textbookMap: {
    'textbooks/high/h2/book.js': { rounds: [1, 2, 3].map(round => ({ round, count: 3,
      files: [{ file: `similar/high/h2/book_유사${round === 1 ? '' : round}.js`, count: 3 }], sourceQuestions: {} })) },
  },
});
const withSimilar = { assignment_id: 'a1', archive_file: 'exams/original/high/h1/2mid/25_가고_2학기_중간_고1_기출.js' };
const withoutSimilar = { assignment_id: 'a2', archive_file: 'exams/original/high/h1/2mid/25_다고_2학기_중간_고1_기출.js' };

test('exam with a linked similar set shows the entry; the URLs follow engine.html?data=exams/<file>&mode=exam|ans|sol', () => {
  const markup = link.renderEntry(withSimilar, map, options);
  assert.match(markup, /유사문제 풀어보기/);
  assert.match(markup, /자습용 · 기록 안 됨/);
  const urls = hrefs(markup);
  assert.deepEqual(urls.map((u) => u.searchParams.get('mode')), ['exam', 'ans', 'sol']);
  for (const url of urls) {
    assert.equal(url.origin + url.pathname, 'https://school.test/AP------/archive/engine.html');
    assert.equal(url.searchParams.get('data'), 'exams/similar/high/h1/2mid/25_가고_2학기_중간_고1_기출_유사.js');
    assert.equal(url.searchParams.get('studentReview'), '1');
    assert.equal(url.searchParams.get('submitQr'), '0');
    assert.equal(url.searchParams.get('studentReturnTo'), '/AP------/apmath/student/?omr=1');
  }
  // Plain links only: nothing is submitted or recorded by this entry.
  assert.doesNotMatch(markup, /onclick|<form|apiPost|fetch\(/);
  assert.equal(markup.match(/target="_blank" rel="noopener"/g).length, 3);
  // One set: label and chips share one compact row, and every chip names what it opens.
  assert.match(markup, /similar-entry is-single/);
  assert.deepEqual([...markup.matchAll(/aria-label="([^"]+)"/g)].map((m) => m[1]).slice(1), ['유사문제 풀어보기', '유사문제 정답 보기', '유사문제 해설 보기']);
  assert.doesNotMatch(markup, /class="btn/);
});

test('several similar sets are all listed as 유사 1, 유사 2 ...', () => {
  const markup = link.renderEntry({ archive_file: 'exams/original/high/h1/2mid/25_나고_2학기_중간_고1_기출.js' }, map, options);
  assert.match(markup, /aria-label="유사 1 풀어보기"/);
  assert.match(markup, /aria-label="유사 2 정답 보기"/);
  assert.match(markup, /<span class="similar-set-name">유사 2<\/span>/);
  assert.deepEqual(
    hrefs(markup).filter((u) => u.searchParams.get('mode') === 'exam').map((u) => u.searchParams.get('data')),
    [
      'exams/similar/high/h1/2mid/25_나고_2학기_중간_고1_기출_유사.js',
      'exams/similar/high/h1/2mid/25_나고_2학기_중간_고1_기출_유사2.js',
    ],
  );
  assert.equal((markup.match(/자습용 · 기록 안 됨/g) || []).length, 1);
});

test('textbook source rows use the separately verified textbook map and keep 유사1-3 order', () => {
  const textbookExam = { archive_file: 'exams/textbooks/high/h2/book.js' };
  assert.deepEqual(link.setsFor(map, textbookExam).map(row => row.file), [
    'similar/high/h2/book_유사.js', 'similar/high/h2/book_유사2.js', 'similar/high/h2/book_유사3.js'
  ]);
  const markup = link.renderEntry(textbookExam, map, options);
  assert.match(markup, /유사 3 풀어보기/);
  assert.equal(hrefs(markup).filter(url => url.searchParams.get('mode') === 'exam').length, 3, 'each single-file round uses the archive engine route');
  assert.equal(link.setsFor(map, { archive_file: 'MIXED:book' }).length, 0, 'a MIXED assignment does not expose a whole textbook similar paper');
});

test('MIXED card renders three modes only for selected textbook source UID rounds', () => {
  const uid = 'qid_v1_' + 'a'.repeat(64);
  const grouped = link.normalizeMap({ version: 1, map: {}, textbookMap: { 'textbooks/high/h2/book.js': { rounds: [1, 2, 3].map(round => ({
    round, count: 3, files: [{ file: `similar/high/h2/book_유사${round === 1 ? '' : round}.js`, count: 3 }], sourceQuestions: { [uid]: [1, 0, 1] }
  })) } } });
  const mixed = { assignment_id: 'mixed-a', archive_file: 'MIXED:opaque', mixed_payload_json: JSON.stringify({ questions: [
    { _sourceFile: 'textbooks/high/h2/book.js', questionUid: uid },
    { _sourceFile: 'original/high/h2/past.js', questionUid: 'hidden-source' }
  ] }) };
  const markup = link.renderEntry(mixed, grouped, options);
  assert.equal((markup.match(/openMixedSimilarRound/g) || []).length, 9, 'three modes for each of three rounds');
  assert.doesNotMatch(markup, /hidden-source|qid_v1_|MIXED:opaque/);
});

test('MIXED card suppresses duplicate textbook source UIDs instead of offering a repeated source question', () => {
  const uid = 'qid_v1_' + 'b'.repeat(64);
  const grouped = link.normalizeMap({ version: 1, map: {}, textbookMap: { 'textbooks/high/h2/book.js': { rounds: [1, 2, 3].map(round => ({
    round, count: 1, files: [{ file: `similar/high/h2/book_유사${round === 1 ? '' : round}.js`, count: 1 }], sourceQuestions: { [uid]: [1, 0, 1] }
  })) } } });
  const mixed = { assignment_id: 'mixed-duplicate', archive_file: 'MIXED:duplicate', mixed_payload_json: JSON.stringify({ questions: [
    { _sourceFile: 'textbooks/high/h2/book.js', questionUid: uid },
    { _sourceFile: 'textbooks/high/h2/book.js', questionUid: uid },
  ] }) };
  assert.equal(link.renderEntry(mixed, grouped, options), '', 'a repeated source UID cannot be published as two selected questions');
});

test('split textbook rounds render three review-output actions each instead of exposing one split file', () => {
  const split = link.normalizeMap({ version: 1, map: {}, textbookMap: { 'textbooks/high/h2/split.js': { rounds: [1, 2, 3].map(round => ({
    round, count: 2, files: [
      { file: `similar/high/h2/split_유사${round}_a.js`, count: 1 },
      { file: `similar/high/h2/split_유사${round}_b.js`, count: 1 }
    ], sourceQuestions: {}
  })) } } });
  const markup = link.renderEntry({ archive_file: 'exams/textbooks/high/h2/split.js' }, split, options);
  assert.equal((markup.match(/openTextbookSimilarRound/g) || []).length, 9);
  assert.equal(hrefs(markup).length, 0, 'a split round goes through the merged review output');
  assert.match(html, /publishOutputEnvelope\(/);
  assert.match(html, /studentReview/);
});

test('no similar set, MIXED papers, empty or missing map: nothing is drawn (card unchanged)', () => {
  assert.equal(link.renderEntry(withoutSimilar, map, options), '');
  assert.equal(link.renderEntry({ archive_file: 'MIXED:abc' }, map, options), '');
  assert.equal(link.renderEntry({ archive_file: '' }, map, options), '');
  assert.equal(link.renderEntry({}, map, options), '');
  assert.equal(link.renderEntry(withSimilar, {}, options), '');
  assert.equal(link.renderEntry(withSimilar, null, options), '');
});

test('archive_file spellings reach the same map key; malformed map rows are dropped', () => {
  const key = 'original/high/h1/2mid/25_가고_2학기_중간_고1_기출.js';
  for (const spelling of [`exams/${key}`, `archive/exams/${key}`, `./exams/${key}`, key])
    assert.equal(link.originalFileOf(spelling), key);
  const dirty = link.normalizeMap({
    version: 1,
    map: { a: [['similar/x.js', 5], ['../evil.js', 1], ['original/y.js', 1], 'bad', null], b: 'nope' },
  });
  assert.deepEqual(Object.keys(dirty), ['a']);
  assert.deepEqual(dirty.a, [{ file: 'similar/x.js', count: 5 }]);
  assert.deepEqual(Object.keys(dirty), ['a'], 'textbookMap remains a separate, non-enumerable index');
  assert.deepEqual(Object.keys(link.normalizeMap({ version: 2, map: { a: [['similar/x.js', 1]] } })), []);
});

test('load never throws: network error, HTTP error and bad JSON all mean "no entries"', async () => {
  const empty = (value) => assert.deepEqual(Object.keys(value), []);
  empty(await link.load(async () => { throw new Error('offline'); }, BASE));
  empty(await link.load(async () => ({ ok: false, status: 404 }), BASE));
  empty(await link.load(async () => ({ ok: true, json: async () => { throw new Error('bad json'); } }), BASE));
  let requested = '';
  const loaded = await link.load(async (url) => {
    requested = url;
    return { ok: true, json: async () => ({ version: 1, map: { k: [['similar/z.js', 3]] }, textbookMap: { 'textbooks/k.js': [['similar/t.js', 2]] } }) };
  }, BASE);
  assert.equal(requested, 'https://school.test/AP------/archive/data/similar-links-v1.json');
  assert.deepEqual(loaded.k, [{ file: 'similar/z.js', count: 3 }]);
  assert.deepEqual(link.setsFor(loaded, { archive_file: 'exams/textbooks/k.js' }), [{ file: 'similar/t.js', count: 2, round: 1 }]);
});

test('portal wiring: entry only where the card already offers review, loaded with the list, no catalog download', () => {
  assert.match(html, /<script src="\.\/similar-link\.js\?v=[^"]+"><\/script>/);
  assert.match(html, /showReview \? renderSimilarEntry\(exam\) : ''/);
  assert.match(html, /await Promise\.all\(\[loadOmrExams\(true\), loadSimilarLinks\(\)\]\)/);
  assert.doesNotMatch(html, /archive2-catalog/);
  // The entry code must not reach any server write path.
  const fn = html.slice(html.indexOf('async function loadSimilarLinks'), html.indexOf('function getOmrExams'));
  assert.ok(fn.length > 50);
  assert.doesNotMatch(fn, /apiPost|apiPut|method:\s*['"]POST/);
});

test('build step: map comes from Archive2Similar.pairSimilarSets and only lists shipped exam files', async () => {
  const { buildSimilarLinks, SIMILAR_LINKS_PATH } = await import(pathToFileURL(path.join(root, 'tools/lib/build-similar-links.mjs')).href);
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'similar-links-'));
  try {
    const put = (file, content) => {
      const target = path.join(tmp, file);
      fs.mkdirSync(path.dirname(target), { recursive: true });
      fs.writeFileSync(target, content);
    };
    fs.mkdirSync(path.join(tmp, 'archive/data'), { recursive: true });
    put('archive/data/textbook-source-manifest-v1.json', JSON.stringify({ folders: { '테스트_대수': {} }, unregisteredDuplicateFolders: {} }));
    fs.copyFileSync(path.join(root, 'archive/archive2-similar.js'), path.join(tmp, 'archive/archive2-similar.js'));
    const exam = (file, extra) => ({ file, school: '가고', grade: '고1', year: 2025, semester: '2', examType: 'mid', subject: '수학', qCount: 20, identityTitle: path.basename(file, '.js'), ...extra });
    const textbookFile = 'textbooks/테스트_대수/원문.js';
    const similarFile = 'similar/high/h2/교과서/원문_유사.js';
    const similarSupplementFile = 'similar/high/h2/교과서/원문_보충_유사.js';
    const similarRound2File = 'similar/high/h2/교과서/원문_유사2.js';
    const similarRound3File = 'similar/high/h2/교과서/원문_유사3.js';
    const similarWrongUidFile = 'similar/high/h2/교과서/원문_잘못된UID_유사3.js';
    const qid = (ordinal) => `qid_v1_${crypto.createHash('sha256').update(`${textbookFile}#${ordinal}`, 'utf8').digest('hex')}`;
    const writeQuestionBank = (file, questions) => put(`archive/exams/${file}`, `window.examTitle='test'; window.questionBank=${JSON.stringify(questions)};`);
    writeQuestionBank(textbookFile, [{ id: 1, sourceQuestionNo: 1 }, { id: 2, sourceQuestionNo: 2 }]);
    const similarQuestions = (ordinals, round) => ordinals.map((ordinal) => ({
      id: ordinal, sourceQid: ordinal, sourceQuestionUid: qid(ordinal), sourceTextbookFile: textbookFile,
      tags: [`유사 ${round}회`],
    }));
    writeQuestionBank(similarFile, similarQuestions([1], 1));
    writeQuestionBank(similarSupplementFile, similarQuestions([2], 1));
    writeQuestionBank(similarRound2File, similarQuestions([1, 2], 2));
    writeQuestionBank(similarRound3File, similarQuestions([1, 2], 3));
    writeQuestionBank(similarWrongUidFile, [{ ...similarQuestions([1], 3)[0], sourceQuestionUid: qid(2) }]);
    const textbookExam = (file) => ({ file, school: '테스트', grade: '고2', subject: '대수', examType: 'textbook', contentType: '교과서 유사', qCount: 2 });
    put('archive/data/archive2-catalog.json', JSON.stringify({
      exams: [
        exam('original/a/25_가고_기출.js', { contentType: '기출' }),
        exam('similar/a/25_가고_기출_유사.js', { contentType: '유사', qCount: 18 }),
        exam('similar/a/25_가고_기출_유사2.js', { contentType: '유사' }), // file not shipped -> dropped
        exam('original/a/25_나고_기출.js', { contentType: '기출', school: '나고' }), // no similar -> absent
        { ...textbookExam(textbookFile), contentType: '교과서' },
        textbookExam(similarFile),
        textbookExam(similarSupplementFile),
        textbookExam(similarRound2File),
        textbookExam(similarRound3File),
        textbookExam(similarWrongUidFile), // registered but wrong source UID -> excluded
      ],
    }));
    put('archive/exams/original/a/25_가고_기출.js', 'x');
    put('archive/exams/similar/a/25_가고_기출_유사.js', 'x');
    put('archive/exams/original/a/25_나고_기출.js', 'x');
    const entry = buildSimilarLinks(tmp);
    assert.equal(entry.path, SIMILAR_LINKS_PATH);
    const built = JSON.parse(entry.content.toString('utf8'));
    assert.equal(built.version, 1);
    assert.deepEqual(built.map, { 'original/a/25_가고_기출.js': [['similar/a/25_가고_기출_유사.js', 18]] });
    assert.equal(built.hasTextbooks, true);
    const loaded = await link.load(async url => ({ ok: true, json: async () =>
      url.endsWith(entry.textbookEntry.path) ? JSON.parse(entry.textbookEntry.content) : built }), BASE);
    const textbookRounds = loaded.textbookMap[textbookFile].rounds;
    const offline = await link.load(async url => {
      if (url.endsWith(entry.textbookEntry.path)) throw new Error('offline');
      return { ok: true, json: async () => built };
    }, BASE);
    assert.deepEqual(Object.keys(offline), Object.keys(built.map));
    assert.deepEqual(Object.keys(offline.textbookMap), []);
    assert.deepEqual(textbookRounds.map((round) => round.round), [1, 2, 3]);
    assert.deepEqual(textbookRounds.map((round) => round.files.map((row) => row.file).sort()), [[similarFile, similarSupplementFile].sort(), [similarRound2File], [similarRound3File]]);
    assert.deepEqual(Object.keys(textbookRounds[0].sourceQuestions).sort(), [qid(1), qid(2)].sort());
    assert.equal(entry.bytes, entry.content.length);
    // the portal accepts exactly what the builder writes
    assert.deepEqual(
      link.setsFor(link.normalizeMap(built), { archive_file: 'exams/original/a/25_가고_기출.js' }),
      [{ file: 'similar/a/25_가고_기출_유사.js', count: 18 }],
    );
    const catalogWithoutSupplement = JSON.parse(fs.readFileSync(path.join(tmp, 'archive/data/archive2-catalog.json'), 'utf8'));
    catalogWithoutSupplement.exams = catalogWithoutSupplement.exams.filter((row) => row.file !== similarSupplementFile);
    put('archive/data/archive2-catalog.json', JSON.stringify(catalogWithoutSupplement));
    assert.equal(buildSimilarLinks(tmp).textbookEntry, null, 'an incomplete approved round group is not published');
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
});

test('all local textbook candidates validate their exact source file, ordinal and UID; public links stay catalog-gated', async () => {
  const { buildTextbookSimilarCandidates, buildSimilarLinks } = await import(pathToFileURL(path.join(root, 'tools/lib/build-similar-links.mjs')).href);
  const candidates = buildTextbookSimilarCandidates(root);
  assert.ok(candidates.candidateFileCount > 0);
  assert.deepEqual(candidates.issues, []);
  assert.equal(candidates.invalidFileCount, 0, JSON.stringify(candidates.issues.slice(0, 5)));
  assert.equal(candidates.validFileCount, candidates.candidateFileCount);
  assert.ok(candidates.linkedSourceFileCount > 0);
  assert.ok(Object.values(candidates.map).some((group) => group.rounds.some((round) => round.files.length > 1)), 'split textbook sets are grouped within a round');
  assert.equal(candidates.validatedRoundQuestionCount, candidates.linkedSourceQuestionCount * 3);
  assert.ok(candidates.mapGzipBytes < 150 * 1024, `candidate textbook map gzip is ${candidates.mapGzipBytes} bytes`);
  for (const group of Object.values(candidates.map)) {
    assert.deepEqual(group.rounds.map((round) => round.round), [1, 2, 3]);
    const roundKeys = group.rounds.map((round) => Object.keys(round.sourceQuestions).sort());
    assert.deepEqual(roundKeys[1], roundKeys[0]);
    assert.deepEqual(roundKeys[2], roundKeys[0]);
    for (const round of group.rounds) {
      assert.equal(Object.keys(round.sourceQuestions).length, round.count);
      for (const [sourceUid, [sourceQid, fileIndex, questionNo]] of Object.entries(round.sourceQuestions)) {
        assert.match(sourceUid, /^qid_v1_[a-f0-9]{64}$/);
        assert.ok(Number.isInteger(sourceQid) && sourceQid > 0);
        assert.ok(Number.isInteger(fileIndex) && round.files[fileIndex]);
        assert.ok(Number.isInteger(questionNo) && questionNo > 0);
      }
    }
  }
  const catalog = JSON.parse(fs.readFileSync(path.join(root, 'archive/data/archive2-catalog.json'), 'utf8'));
  const registeredFiles = new Set(catalog.exams.map((row) => row.file));
  const entry = buildSimilarLinks(root);
  const textbookMap = entry.textbookEntry ? JSON.parse(entry.textbookEntry.content).textbookMap : {};
  assert.equal(JSON.parse(entry.content).hasTextbooks, !!entry.textbookEntry);
  const { packTextbookSimilarMap } = await import(pathToFileURL(path.join(root, 'tools/lib/build-similar-links.mjs')).href);
  const packed = packTextbookSimilarMap(candidates.map);
  const bytes = Buffer.from(JSON.stringify({ version: 1, textbookMap: packed }));
  assert.ok(bytes.length < 200 * 1024);
  assert.ok(gzipSync(bytes).length < 150 * 1024);
  const expectedBooks = link.normalizeTextbookTable(candidates.map);
  const allBooks = link.normalizeMap({ version: 1, map: {}, textbookMap: packed }).textbookMap;
  assert.deepEqual(Object.keys(allBooks).sort(), Object.keys(candidates.map).sort());
  for (const [source, group] of Object.entries(allBooks)) assert.deepEqual(group.rounds, expectedBooks[source].rounds);
  const normalizedTextbookMap = link.normalizeMap({ version: 1, map: {}, textbookMap }).textbookMap;
  for (const [sourceFile, group] of Object.entries(normalizedTextbookMap)) {
    assert.ok(registeredFiles.has(sourceFile), `unregistered source: ${sourceFile}`);
    assert.ok(candidates.map[sourceFile], `unverified source: ${sourceFile}`);
    assert.deepEqual(group.rounds, expectedBooks[sourceFile].rounds);
    for (const round of group.rounds) for (const { file } of round.files)
      assert.ok(registeredFiles.has(file), `unregistered similar file: ${file}`);
  }
  assert.ok(entry.similarLinkInputs.some((input) => input.endsWith('textbook-source-manifest-v1.json')));
  assert.ok(entry.similarLinkInputs.some((input) => input.startsWith('archive/exams/textbooks/')));
  assert.ok(entry.similarLinkInputs.some((input) => input.startsWith('archive/exams/similar/') && input.includes('/교과서/')));
});

test('real catalog: the shipped map equals the school-screen pairing, every link points at a shipped file and is small', async () => {
  const catalogPath = path.join(root, 'archive/data/archive2-catalog.json');
  if (!fs.existsSync(catalogPath)) return;
  const { buildSimilarLinks } = await import(pathToFileURL(path.join(root, 'tools/lib/build-similar-links.mjs')).href);
  const similar = require('../archive/archive2-similar.js');
  const catalog = JSON.parse(fs.readFileSync(catalogPath, 'utf8'));
  const pairs = similar.pairSimilarSets(catalog.exams);
  const entry = buildSimilarLinks(root);
  const built = JSON.parse(entry.content.toString('utf8')).map;
  const problems = [];
  for (const [original, sets] of Object.entries(built)) {
    const expected = pairs.setsFor(original).map((set) => set.file);
    if (JSON.stringify(sets.map((row) => row[0])) !== JSON.stringify(expected)) problems.push(`pair differs: ${original}`);
    for (const file of [original, ...sets.map((row) => row[0])])
      if (!fs.existsSync(path.join(root, 'archive/exams', file))) problems.push(`not shipped: ${file}`);
  }
  for (const original of pairs.similarByOriginal.keys())
    if (!built[original] && fs.existsSync(path.join(root, 'archive/exams', original))) problems.push(`dropped: ${original}`);
  assert.deepEqual(problems, []);
  assert.ok(entry.bytes < 200 * 1024, `uncompressed link map is ${entry.bytes} bytes`);
  assert.ok(gzipSync(entry.content).length < 150 * 1024, `compressed link map is ${gzipSync(entry.content).length} bytes`);
});
