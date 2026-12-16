// Compare actual selections to purpose goals using the real selector and teacher summary.
"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const { readFileSync } = require("node:fs");
const { runInNewContext } = require("node:vm");
const S = require("../archive/archive2-series.js");

function fixture(counts, purpose = "top") {
  const records = [];
  counts.forEach((n, i) => {
    for (let j = 0; j < n; j++) {
      const no = records.length + 1;
      records.push({
        questionUid: "qid_v1_" + no.toString(16).padStart(64, "0"), sourceGrade: "중1", sourceOrdinal: no,
        sourceIntegrityStatus: "VERIFIED", identityStatus: "VERIFIED", sourceFingerprint: "test" + no,
        sourceFile: "original/middle/m1/2final/test.js", difficultyBucket: i + 1,
      });
    }
  });
  const byUid = new Map(records.map(q => [q.questionUid, q]));
  const s = {
    version: S.VERSION, purpose, grade: "중1", source: "compose", fresh: false, subject: "수학", note: "",
    active: 0, plans: [{ id: "a", label: "평면도형", count: 20, difficultyBuckets: [], members: null }],
    scope: [...byUid.keys()], weights: records.map(() => 0), rounds: [], writtenRatio: .2,
    written: [], bucketWeights: S.PROFILES[purpose][1],
  };
  const state = { worksheetSeries: s, byUid, selected: [], pins: [] };
  const window = { Archive2Series: S, Archive2Workspace: { api: { state, esc: String } } };
  runInNewContext(readFileSync(require.resolve("../archive/archive2-series-editor.js"), "utf8"), { window });
  function make(opts = {}) {
    const round = S.select(s, { request: { useMode: "general", seed: "actual" }, byUid, ...opts });
    state.selected = S.recordsFor(round, byUid);
    state.pins = round.pins;
    s.rounds = [round];
    assert(S.valid(s));
    assert.equal(round.uids.length, new Set(round.uids).size);
    return counts.map((_, i) => state.selected.filter(q => q.difficultyBucket === i + 1).length);
  }
  return { s, state, make, balance: window.Archive2SeriesEditor.balanceMarkup };
}

test("최상위권: 5단계 부족분은 단계가 가까운 4단계부터 보충하고 실제 수준과 후보 수를 알린다", () => {
  const { make, balance } = fixture([68, 212, 136, 54, 2]);
  assert.deepEqual(make(), [0, 0, 2, 16, 2]);
  const text = balance();
  assert.match(text, /목표<.*<td>7<\/td><td>11<\/td>/);
  assert.match(text, /실제<.*<td>16<\/td><td>2<\/td>/);
  assert.match(text, /5단계 후보 2개/);
  assert.match(text, /문항 수나 범위/);
});

test("선택한 단계와 고정 문항을 우선하고 실시간 교체 결과에 따라 차이를 다시 계산한다", () => {
  const { s, state, make, balance } = fixture([2, 5, 5, 20, 2]);
  s.plans[0].difficultyBuckets = [1, 4];
  const pin = { questionUid: s.scope[0], rowId: "a" };
  assert.deepEqual(make({ pins: [pin] }), [1, 0, 0, 19, 0]);
  assert.deepEqual(state.pins, [pin.questionUid]);
  assert.equal(state.selected[0].questionUid, pin.questionUid);
  assert.match(balance(), /지정한 난이도/);
  assert.match(balance(), /고정 문항/);
  assert.doesNotMatch(balance(), /후보 \d+개/);
  assert.deepEqual(make(), [0, 0, 0, 20, 0]);
  assert.match(balance(), /목표와 일치/);
  state.selected[0] = { ...state.byUid.get(pin.questionUid), rowId: "a" };
  assert.match(balance(), /목표와 다릅니다/);
});

test("배분은 단원별로 반올림하고 실전 서술형 부족은 난이도 일치와 별도로 알린다", () => {
  const { s, make, balance } = fixture([4, 4, 4, 4, 4], "mock");
  s.plans[0].count = 1;
  s.plans.push({ ...s.plans[0], id: "b" });
  assert.deepEqual(make(), [0, 0, 2, 0, 0]);
  assert.match(balance(), /목표와 일치/);
  s.writtenRatio = 0.5;
  assert.match(balance(), /서술형 후보 0개/);
  assert.match(balance(), /서술형 목표 1문항 · 실제 0문항/);
});

test("난이도 보충은 새 회차·학생 이력·서술형 제한보다 앞서지 않는다", () => {
  const { s, make } = fixture([20, 0, 0, 20, 0]);
  const hard = s.scope.slice(20);
  assert.deepEqual(make({ previous: [{ uids: hard }] }), [20, 0, 0, 0, 0]);
  assert.deepEqual(make({ history: { uids: new Set(hard) } }), [20, 0, 0, 0, 0]);
  s.purpose = "mock";
  s.writtenRatio = .2;
  s.written = s.scope.slice(0, 4);
  assert.deepEqual(make(), [4, 0, 0, 16, 0]);
});
