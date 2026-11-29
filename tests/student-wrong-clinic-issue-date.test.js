'use strict';
// 학생 상세 "오답" 탭: 줄마다 출제일이 보이고, 출제 뒤 달력 한 달(KST)이 지난 클리닉은 화면에서만 숨긴다.
// 결함 조건: 경계 날짜가 틀리게 숨겨지는지, 날짜 없는 옛 행이 사라지는지, 불러온 목록(재출제가 찾는 store)이 줄어드는지,
// 숨긴 것을 다시 볼 길이 없는지.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { test } = require('node:test');

const root = path.resolve(__dirname, '..');
const student = fs.readFileSync(path.join(root, 'apmath/js/student.js'), 'utf8');

function sliceFunction(source, header) {
  const start = source.indexOf(header);
  assert.notEqual(start, -1, `${header} exists`);
  let depth = 0;
  for (let i = source.indexOf('{', start); i < source.length; i++) {
    if (source[i] === '{') depth++;
    else if (source[i] === '}' && --depth === 0) return source.slice(start, i + 1);
  }
  throw new Error(`${header} not closed`);
}

const FUNCS = [
  'function apmsWrongClinicIssueDate(createdAt)',
  'function apmsWrongClinicMonthAgo(todayKst)',
  'function isWrongClinicPacketOld(createdAt, todayKst)',
  'function getStudentWrongClinicState(sid)',
  'function toggleStudentWrongClinicShowOld(sid)',
  'function renderStudentWrongClinicTab(sid)',
];

function harness({ packets, today = '2026-11-29' }) {
  const calls = { rerender: [] };
  const sandbox = {
    String, Number, Math, Array, Date,
    state: { db: { students: [{ id: 's1' }], timetable_students: [] }, ui: {} },
    setTimeout: () => {},
    ensureStudentWrongClinicPacketsLoaded: () => {},
    renderStudentDetailTabInPlace: (sid, tab) => calls.rerender.push([sid, tab]),
    apmsStudentDetailEsc: (v) => String(v ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'),
    apmsStudentJsString: (v) => JSON.stringify(String(v ?? '')),
  };
  vm.createContext(sandbox);
  vm.runInContext(FUNCS.map((h) => sliceFunction(student, h)).join('\n'), sandbox);
  // 오늘 날짜를 고정한다(렌더 함수는 인자 없이 KST 오늘을 쓴다).
  const realOld = sandbox.isWrongClinicPacketOld;
  sandbox.isWrongClinicPacketOld = (createdAt, t) => realOld(createdAt, t || today);
  const store = sandbox.getStudentWrongClinicState('s1');
  store.loaded = true;
  store.packets = packets;
  return { sandbox, calls, store };
}

test('정확히 한 달 전 날짜는 보이고 그 전날은 숨긴다', () => {
  const { sandbox: s } = harness({ packets: [] });
  assert.equal(s.isWrongClinicPacketOld('2026-10-29 09:00:00', '2026-11-29'), false);
  assert.equal(s.isWrongClinicPacketOld('2026-10-28 23:59:59', '2026-11-29'), true);
  assert.equal(s.isWrongClinicPacketOld('2026-11-29 08:00:00', '2026-11-29'), false);
});

test('월말 31일은 전달 말일이 기준, 1월은 전해 12월', () => {
  const { sandbox: s } = harness({ packets: [] });
  assert.equal(s.apmsWrongClinicMonthAgo('2026-03-31'), '2026-02-28');
  assert.equal(s.apmsWrongClinicMonthAgo('2028-03-31'), '2028-02-29');
  assert.equal(s.apmsWrongClinicMonthAgo('2026-12-31'), '2026-11-30');
  assert.equal(s.apmsWrongClinicMonthAgo('2026-01-15'), '2025-12-15');
  assert.equal(s.isWrongClinicPacketOld('2026-02-28 10:00:00', '2026-03-31'), false);
  assert.equal(s.isWrongClinicPacketOld('2026-02-27 10:00:00', '2026-03-31'), true);
});

test('빈 값·깨진 값은 숨기지 않는다', () => {
  const { sandbox: s } = harness({ packets: [] });
  for (const v of [null, undefined, '', 'abc', '2026-13-01 00:00:00', '2026-02-30', '20261001']) {
    assert.equal(s.isWrongClinicPacketOld(v, '2026-11-29'), false, String(v));
  }
});

const packets = [
  { packet_key: 'p-new', title: '중3A 학생별 오답 클리닉', mode: 'student', created_at: '2026-11-29 10:00:00', review_wrong_ids: [] },
  { packet_key: 'p-edge', title: '경계 클리닉', mode: 'class', created_at: '2026-10-29 10:00:00' },
  { packet_key: 'p-old', title: '지난 클리닉', mode: 'student', created_at: '2026-08-01 10:00:00' },
  { packet_key: 'p-nodate', title: '날짜 없는 옛 클리닉', mode: 'student' },
];

test('줄마다 출제일이 보이고, 날짜 없는 행은 날짜만 생략한다', () => {
  const { sandbox: s } = harness({ packets });
  const html = s.renderStudentWrongClinicTab('s1');
  assert.match(html, /중3A 학생별 오답 클리닉 <span class="muted">· 개인 오답 · 출제 2026-11-29<\/span>/);
  assert.match(html, /경계 클리닉 <span class="muted">· 반 공통 오답 · 출제 2026-10-29<\/span>/);
  assert.match(html, /날짜 없는 옛 클리닉 <span class="muted">· 개인 오답<\/span>/);
});

test('한 달 지난 행은 그리지 않고 안내 한 줄을 두며, 불러온 목록은 줄이지 않는다', () => {
  const { sandbox: s, store } = harness({ packets });
  const html = s.renderStudentWrongClinicTab('s1');
  assert.ok(!html.includes('지난 클리닉'));
  assert.ok(!html.includes("'p-old'") && !html.includes('"p-old"'));
  assert.match(html, /출제 후 1달이 지난 1건은 숨겼습니다/);
  assert.match(html, />보기<\/button>/);
  assert.equal(store.packets.length, 4);
});

test('보기를 누르면 그 학생 화면에서 지난 것도 보이고, 다시 누르면 숨긴다', () => {
  const { sandbox: s, calls } = harness({ packets });
  s.toggleStudentWrongClinicShowOld('s1');
  assert.deepEqual(calls.rerender[0], ['s1', 'wrong']);
  let html = s.renderStudentWrongClinicTab('s1');
  assert.ok(html.includes('지난 클리닉'));
  assert.match(html, />숨기기<\/button>/);
  s.toggleStudentWrongClinicShowOld('s1');
  html = s.renderStudentWrongClinicTab('s1');
  assert.ok(!html.includes('지난 클리닉'));
});

test('전부 지난 것이면 빈 상태 문구와 숨김 안내가 함께 나온다', () => {
  const { sandbox: s } = harness({ packets: [packets[2]] });
  const html = s.renderStudentWrongClinicTab('s1');
  assert.match(html, /배포된 오답 클리닉이 없습니다/);
  assert.match(html, /1건은 숨겼습니다/);
});

test('숨긴 것이 없으면 안내 줄도 없다', () => {
  const { sandbox: s } = harness({ packets: [packets[0], packets[3]] });
  assert.ok(!s.renderStudentWrongClinicTab('s1').includes('숨겼습니다'));
});

test('보기는 그 학생에게만 적용되고 다른 학생은 기본(숨김)이다', () => {
  const { sandbox: s } = harness({ packets });
  s.toggleStudentWrongClinicShowOld('s2');
  assert.ok(!s.renderStudentWrongClinicTab('s1').includes('지난 클리닉'));
});
