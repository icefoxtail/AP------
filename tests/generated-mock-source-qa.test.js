'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const http = require('node:http');
const { validatePool, sourceCoverageMatches, popupPageIds, waitForPopup } = require('../tools/check-generated-mock-qa.cjs');

const sourcePath = 'archive/exams/original/high/h1/2mid/25_팔마고_2학기_중간_고1_기출.js';
const sha = 'a'.repeat(40);
const sourceQids = [1, 2, 3, 4];
const variants = ['A1', 'A2', 'A3', 'B1', 'B2', 'B3', 'C1', 'C2', 'C3'];
const records = sourceQids.flatMap(qid => variants.map(variant => ({
  uid: `ALITE-PALMA25-2MID-Q${String(qid).padStart(2, '0')}-${variant}`,
  school: '팔마고', year: 2025, grade: '고1', subject: '공통수학2', sourceQid: qid,
  sourceExamPath: sourcePath, sourceExamBlobSha: sha, sourceKind: 'generated',
  approval: 'REVIEW_APPROVED', reviewStatus: 'REVIEW_PASS', consumerSelectable: true, difficultyBucket: 3,
})));
const index = input => ({ schemaVersion: 'ALIVE_GENERATED_CONSUMER_INDEX_V1', records: input });
const readSource = blob => { assert.equal(blob, sha); return sourceQids; };

test('mock QA gets the count from the registered midterm and ignores another exam from the same school', () => {
  const finalRecord = { ...records[0], sourceExamPath: sourcePath.replace('2mid/', '2final/'), sourceExamBlobSha: 'b'.repeat(40) };
  const fixture = validatePool(index([finalRecord, ...records]), readSource);
  assert.equal(fixture.sourceSha, sha);
  assert.deepEqual(fixture.sourceQids, sourceQids);
  assert.deepEqual(fixture.pool, records);
  assert.equal(sourceCoverageMatches('기준 시험지 4문항 · 목적별 유사문항 준비 4/4개 원본 문항', 4, fixture.sourceQids.length), true);
  assert.equal(sourceCoverageMatches('기준 시험지 3문항 · 목적별 유사문항 준비 3/3개 원본 문항', 4, fixture.sourceQids.length), false);
});

test('mock QA rejects a missing source question, invalid variant grouping, and mixed source revisions', () => {
  const [first, ...rest] = records;
  assert.throws(() => validatePool(index(records.filter(row => row.sourceQid < sourceQids.at(-1))), readSource), /unique approved variants/);
  assert.throws(() => validatePool(index([{ ...first, sourcePurposeGroup: 'B' }, ...rest]), readSource), /purpose\/difficulty metadata/);
  assert.throws(() => validatePool(index([{ ...first, sourceExamBlobSha: 'b'.repeat(40) }, ...rest]), readSource), /one registered source blob/);
  assert.throws(() => validatePool({ ...index(records), excludedHoldUids: [first.uid] }, readSource), /unique approved variants/);
});

test('popup excludes old tabs, wrong modes and mismatched known openers', async t => {
  let targets = [{type:'page',id:'parent',url:'http://local/builder'},
    {type:'page',id:'old-answer',url:'http://local/archive/mixed_engine.html?mode=ans'},
    {type:'page',id:'old-solution',url:'http://local/archive/mixed_engine.html?mode=sol'}];
  const server = http.createServer((req, res) => { res.setHeader('Content-Type','application/json'); res.end(JSON.stringify(targets)); });
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  t.after(() => new Promise(resolve => { server.closeAllConnections(); server.close(resolve); }));
  const port = server.address().port;
  const existing = await popupPageIds(port);
  targets = [...targets,
    {type:'page',id:'wrong-mode',url:'http://local/archive/mixed_engine.html?mode=ans',openerId:'parent'},
    {type:'page',id:'wrong-opener',url:'http://local/archive/mixed_engine.html?mode=sol',openerId:'other'},
    {type:'page',id:'new-solution',url:'http://local/archive/mixed_engine.html?mode=sol'}];
  const result = await waitForPopup(port, 'parent', '/archive/mixed_engine.html', 'sol', existing, 1000);
  assert.equal(result.id, 'new-solution');
});

test('stale and wrong-mode tabs time out instead of passing', async t => {
  const targets = [{type:'page',id:'old-answer',url:'http://local/archive/mixed_engine.html?mode=ans'},
    {type:'page',id:'wrong-mode',url:'http://local/archive/mixed_engine.html?mode=exam'}];
  const server = http.createServer((req, res) => { res.setHeader('Content-Type','application/json'); res.end(JSON.stringify(targets)); });
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  t.after(() => new Promise(resolve => { server.closeAllConnections(); server.close(resolve); }));
  await assert.rejects(waitForPopup(server.address().port, 'parent', '/archive/mixed_engine.html', 'sol', new Set(['old-answer']), 250),
    /Timed out waiting for a new .* in sol mode/);
});
