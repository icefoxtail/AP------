const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const help = require('../shared/help/ap-help.js');

// 실제 콘텐츠 모듈을 호스트별로 불러온다. ? 열기나 따라 하기만으로 앱의 동작을 실행하지 않는다.
function load(host, document) {
  let mounted;
  vm.runInNewContext(fs.readFileSync(path.join(__dirname, '../shared/help/content/', host + '.js'), 'utf8'), {
    window: { document, APHelp: { mount: def => { mounted = def; } } }
  });
  const result = help.validateDef(mounted);
  assert.deepEqual(result.problems, []);
  return result.def;
}

test('APMS 교사와 원장 도움말은 저장한 문제지와 수동 공개를 같은 서랍 경로로 안내한다', () => {
  for (const role of ['teacher', 'admin']) {
    const def = load('apms', {
      querySelector: () => null,
      getElementById: id => id === 'app-drawer' ? { getAttribute: () => role } : null
    });
    const screen = def.screens[def.resolveKey()];
    assert.equal(screen.autoTour, false);
    const guide = screen.cards.find(card => card.lines.join(' ').includes('정답·해설 숨기기'));
    assert.ok(guide);
    assert.match(guide.lines.join(' '), /보관함.*학생별 확인.*정답·해설 공개.*공개하기/);
    assert.ok(guide.action.targets.some(({ sel }) => sel.includes('mobile-header-menu')));
    assert.ok(guide.action.targets.some(({ sel }) => sel.includes('drw-rail-toggle')));
    assert.ok(screen.tour.some(({ sel }) => sel.includes('drw-open') && sel.includes('아카이브')));
    assert.ok(screen.tour.every(({ sel }) => !sel.includes('openDashboardArchiveWindow')));
  }
});

test('학생의 현재 화면에 공개 대기 시험지가 있을 때만 해당 시험지에 맞는 안내를 사용한다', () => {
  const body = { dataset: {} };
  let marker = '';
  const def = load('student', {
    body, querySelector: selector => marker && selector.includes(marker) && selector.includes('[data-answer-visibility="held"]') ? {} : null
  });
  for (const [view, target, other] of [['home', '.portal-recent-item', '.omr-card'], ['omr-list', '.omr-card', '.portal-recent-item']]) {
    body.dataset.studentView = view;
    marker = other;
    assert.equal(def.resolveKey(), view);
    marker = target;
    const screen = def.screens[def.resolveKey()];
    assert.notEqual(screen, def.screens[view]);
    assert.equal(screen.autoTour, false);
    assert.match(screen.cards[0].lines.join(' '), /시험지 보기.*선생님.*공개.*채점/);
    const first = screen.tour[0].sel;
    assert.ok(first.includes(target) && first.includes('[data-answer-visibility="held"]') && first.includes('.exam-open'));
    assert.ok(screen.tour.every(({ sel }) => !sel.includes('.omr-start')));
    marker = '';
    assert.equal(def.resolveKey(), view, '공개 후에는 기존 채점 안내로 복귀');
  }
  marker = '.omr-card';
  body.dataset.studentView = 'omr-input';
  assert.equal(def.resolveKey(), 'omr-input');
});
