const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

// 공용 "?" 도움말(shared/help): 순수 부분(자료 검증·걸음 진행·봤음 기억·말풍선 자리)과
// 세 화면의 내용 자료·연결을 검사한다. 문구 자체는 고정하지 않고 결함 조건(빈 값·깨진 연결·없는 선택자)만 본다.
const repo = path.join(__dirname, '..');
const Help = require(path.join(repo, 'shared/help/ap-help.js'));
const CONTENT = {
  archive: require(path.join(repo, 'shared/help/content/archive.js')),
  apms: require(path.join(repo, 'shared/help/content/apms.js')),
  student: require(path.join(repo, 'shared/help/content/student.js'))
};
const read = (rel) => fs.readFileSync(path.join(repo, rel), 'utf8');
const listFiles = (dir, ext) => fs.readdirSync(path.join(repo, dir)).filter((f) => f.endsWith(ext)).map((f) => `${dir}/${f}`);

test('자료 검증: 세 화면의 내용 자료에 결함이 없다', () => {
  for (const [name, def] of Object.entries(CONTENT)) {
    const { problems, def: clean } = Help.validateDef(def);
    assert.deepEqual(problems, [], `${name}: ${problems.join(' / ')}`);
    assert.ok(Object.keys(clean.screens).length >= 1, `${name}: 화면 항목이 있어야 함`);
    for (const [key, screen] of Object.entries(clean.screens)) {
      assert.ok(screen.title, `${name}.${key} 제목`);
      for (const card of screen.cards) {
        assert.ok(card.title && card.lines.length >= 1 && card.lines.length <= Help.limits.maxLines, `${name}.${key} 카드 ${card.title}`);
      }
      if (screen.tour.length) assert.ok(screen.tour.length >= 3 && screen.tour.length <= Help.limits.maxTourSteps, `${name}.${key} 따라 하기는 3~5걸음`);
    }
  }
});

test('자료 검증: 깨진 자료는 던지지 않고 문제 목록으로 돌려준다', () => {
  assert.ok(Help.validateDef(null).problems.length);
  const broken = Help.validateDef({
    host: 'x', resolveKey() { return 'a'; },
    screens: { a: { title: 'T', cards: [{ title: '', lines: ['x'] }, { title: 'ok', lines: [] }, { title: 'fine', lines: ['한 줄'], action: { targets: [{ sel: '' }] } }], tour: [{ sel: '', text: 't' }] } }
  });
  assert.ok(broken.problems.length >= 4);
  assert.equal(broken.def.screens.a.cards.length, 1);
  assert.equal(broken.def.screens.a.cards[0].action, undefined);
  assert.equal(broken.def.screens.a.tour.length, 0);
});

test('따라 하기 진행: 없는 요소는 건너뛰고 처음·끝을 안다', () => {
  const present = new Set(['a', 'c', 'd']);
  const steps = ['a', 'b', 'c', 'd'].map((sel) => ({ sel, text: sel }));
  const tour = Help.createTour(steps, (s) => present.has(s.sel));
  assert.equal(tour.total(), 3);
  assert.equal(tour.start().sel, 'a');
  assert.deepEqual(tour.position(), { n: 1, total: 3 });
  assert.equal(tour.hasPrev(), false);
  assert.equal(tour.next().sel, 'c');
  assert.equal(tour.isLast(), false);
  assert.equal(tour.next().sel, 'd');
  assert.equal(tour.isLast(), true);
  assert.equal(tour.next(), null);
  assert.equal(tour.prev().sel, 'c');
  present.delete('d'); // 걸음 사이에 화면이 바뀌어 요소가 사라져도 끝으로 인식한다
  assert.equal(tour.isLast(), true);
  assert.equal(Help.createTour(steps, () => false).start(), null);
});

test('봤음 기억: 저장소가 막혀 있어도 던지지 않고 이번 화면 동안은 기억한다', () => {
  const data = new Map();
  const ok = { getItem: (k) => data.get(k) ?? null, setItem: (k, v) => data.set(k, v), removeItem: (k) => data.delete(k) };
  const a = Help.createSeenStore(ok, 'student');
  assert.equal(a.has('omr-list'), false);
  a.mark('omr-list');
  assert.equal(a.has('omr-list'), true);
  assert.equal(Help.createSeenStore(ok, 'student').has('omr-list'), true, '새 저장소 객체에서도 기억');
  assert.equal(Help.createSeenStore(ok, 'archive').has('omr-list'), false, '호스트가 다르면 따로 기억');
  a.clear('omr-list');
  assert.equal(a.has('omr-list'), false);
  const bad = { getItem() { throw new Error('blocked'); }, setItem() { throw new Error('blocked'); }, removeItem() { throw new Error('blocked'); } };
  const b = Help.createSeenStore(bad, 'x');
  assert.doesNotThrow(() => b.mark('k'));
  assert.equal(b.has('k'), true);
  assert.equal(Help.createSeenStore(null, 'x').has('k'), false);
});

test('굵은 글씨 나누기와 말풍선 자리', () => {
  assert.deepEqual(Help.splitEmphasis('가 **나** 다'), [{ text: '가 ', bold: false }, { text: '나', bold: true }, { text: ' 다', bold: false }]);
  assert.deepEqual(Help.splitEmphasis(''), []);
  const vp = { width: 1366, height: 800 };
  const size = { width: 340, height: 120 };
  const below = Help.computeBubblePosition({ left: 100, top: 100, width: 200, height: 40 }, size, vp);
  assert.ok(below.top >= 140 && below.left >= 8 && below.left + below.width <= vp.width - 8);
  const above = Help.computeBubblePosition({ left: 100, top: 700, width: 200, height: 40 }, size, vp);
  assert.ok(above.top + size.height <= 700, '아래에 자리가 없으면 위에 둔다');
  const edge = Help.computeBubblePosition({ left: 1300, top: 100, width: 60, height: 40 }, size, vp);
  assert.ok(edge.left + edge.width <= vp.width - 8, '오른쪽 끝에서도 화면 안');
  const phoneTop = Help.computeBubblePosition({ left: 20, top: 600, width: 100, height: 40 }, size, { width: 390, height: 800 });
  const phoneBottom = Help.computeBubblePosition({ left: 20, top: 100, width: 100, height: 40 }, size, { width: 390, height: 800 });
  assert.equal(phoneTop.dock, 'top');
  assert.equal(phoneBottom.dock, 'bottom');
});

test('따라 하기 자동 시작: 학생 OMR 입력과 보관함·출제 내역은 직접 열고, 기존 아카이브 화면은 유지', () => {
  const screens = Help.validateDef(CONTENT.student).def.screens;
  assert.equal(screens['omr-input'].autoTour, false, 'OMR 입력은 autoTour:false');
  assert.ok(screens['omr-input'].tour.length >= 3, 'OMR 입력의 따라 하기는 "처음 안내 다시 보기"로 볼 수 있게 남아 있다');
  assert.equal(Help.shouldAutoTour(screens['omr-input'], false, false), false);
  assert.equal(Help.shouldAutoTour(screens['omr-list'], false, false), true);
  assert.equal(Help.shouldAutoTour(screens['omr-list'], true, false), false, '이미 봤으면 다시 띄우지 않음');
  assert.equal(Help.shouldAutoTour(screens['omr-list'], false, true), false, '자동 시험 브라우저에서는 띄우지 않음');
  const archive = Help.validateDef(CONTENT.archive).def.screens;
  assert.equal(archive.recent.autoTour, false, '출제 내역에서는 도움말을 직접 연다');
  assert.equal(Help.shouldAutoTour(archive.recent, false, false), false);
  assert.equal(archive.saved.autoTour, false, '보관함에서도 도움말을 직접 연다');
  assert.equal(Help.shouldAutoTour(archive.saved, false, false), false);
  for (const [key, screen] of Object.entries(archive)) {
    if (key !== 'recent' && key !== 'saved') assert.equal(screen.autoTour, true);
  }
});

test('"?" 자리: 화면 아래 고정 막대의 단추와 겹치지 않게 올라가고, 오른쪽이 차면 왼쪽·사이로 간다', () => {
  const vp = { width: 390, height: 800 };
  const overlaps = (s, r) => s.left < r.right && s.left + 44 > r.left && s.top < r.bottom && s.top + 44 > r.top;
  // 아무것도 없으면 기본 자리 그대로
  assert.deepEqual(Help.pickFabSpot(vp, [], { startTop: 740 }), { left: 334, top: 740, free: true });
  // OMR 제출 띠처럼 폭 전체를 차지하는 아래 단추 → 그 위로
  const submit = { left: 16, top: 700, right: 374, bottom: 760 };
  const s1 = Help.pickFabSpot(vp, [submit], { startTop: 740 });
  assert.ok(s1.free && !overlaps(s1, submit) && s1.top + 44 <= submit.top, JSON.stringify(s1));
  assert.equal(s1.left, 334, '오른쪽 줄을 먼저 쓴다');
  // 오른쪽 줄 전체가 단추로 차 있으면 왼쪽 줄
  const rightColumn = { left: 300, top: 0, right: 390, bottom: 800 };
  const s2 = Help.pickFabSpot(vp, [rightColumn], { startTop: 740 });
  assert.ok(s2.free && s2.left === 12, JSON.stringify(s2));
  // 양 끝이 다 차 있으면 사이 줄
  const leftColumn = { left: 0, top: 0, right: 90, bottom: 800 };
  const s3 = Help.pickFabSpot(vp, [rightColumn, leftColumn], { startTop: 740 });
  assert.ok(s3.free && !overlaps(s3, rightColumn) && !overlaps(s3, leftColumn), JSON.stringify(s3));
  // 빈 곳이 전혀 없으면 겹침이 가장 적은 자리(던지지 않음)
  const s4 = Help.pickFabSpot(vp, [{ left: 0, top: 0, right: 390, bottom: 800 }], { startTop: 740 });
  assert.equal(s4.free, false);
});

test('패널 바깥 누르기: 패널 안·"?" 단추·다른 도움말 층은 바깥이 아니고, 바깥 막과 화면 요소는 바깥이다', () => {
  const node = (aph, parent) => ({
    aph, parent,
    closest(sel) { for (let n = this; n; n = n.parent) if (sel === '[data-aph]' && n.aph) return n; return null; },
    getAttribute(name) { return name === 'data-aph' ? this.aph || null : null; }
  });
  const panel = node('panel'); const inPanel = node(null, panel);
  panel.contains = (t) => { for (let n = t; n; n = n.parent) if (n === panel) return true; return false; };
  const fab = node('fab'); fab.contains = (t) => t === fab;
  const backdrop = node('backdrop'); const bubble = node('bubble'); const page = node(null, node(null));
  assert.equal(Help.isOutsidePanel(inPanel, panel, fab), false);
  assert.equal(Help.isOutsidePanel(panel, panel, fab), false);
  assert.equal(Help.isOutsidePanel(fab, panel, fab), false);
  assert.equal(Help.isOutsidePanel(bubble, panel, fab), false);
  assert.equal(Help.isOutsidePanel(backdrop, panel, fab), true);
  assert.equal(Help.isOutsidePanel(page, panel, fab), true);
  assert.equal(Help.isOutsidePanel(page, null, fab), false, '패널이 없으면 닫을 것도 없음');
  // 화면에서 바깥 누르기를 실제로 받는 장치(바깥 막·pointerdown)가 연결돼 있다
  const src = read('shared/help/ap-help.js');
  assert.ok(src.includes('addEventListener("pointerdown", outsideDown, true)') && src.includes('removeEventListener("pointerdown", outsideDown, true)'));
  assert.ok(/\.aph-backdrop\s*\{[^}]*position:\s*fixed/.test(read('shared/help/ap-help.css')), '좁은 화면 바깥 막');
});

test('보관함 안내는 출제 단추가 있고 다른 창이 없을 때만 해당 단추와 출제 내역을 짚는다', () => {
  const vm = require('node:vm');
  const visible = new Set();
  let def;
  vm.runInNewContext(read('shared/help/content/archive.js'), {
    URLSearchParams,
    window: { location: { search: '?view=saved' }, APHelp: { mount: value => { def = value; } },
      document: { querySelector: sel => visible.has(sel) ? {} : null } }
  });
  const issue = '[data-library-action="distribute"]';
  assert.equal(def.resolveKey(), '');
  visible.add(issue);
  assert.equal(def.resolveKey(), 'saved');
  const screen = def.screens.saved;
  assert.ok(screen.tour.some(step => step.sel === issue));
  assert.ok(screen.tour.some(step => step.sel === '.view-switch [data-view="recent"]'));
  assert.match(screen.cards.flatMap(card => card.lines).join(' '), /정답·해설 숨기기.*학생별 확인.*정답·해설 공개.*공개하기/);
  visible.add('dialog[open]');
  assert.equal(def.resolveKey(), '');
  visible.delete('dialog[open]');
  assert.equal(def.resolveKey(), 'saved');
});

// 내용 자료의 선택자가 실제 화면 코드에 있는 이름인지(추측한 선택자 방지). 이름 조각이 화면 소스에 한 번도 없으면 결함.
const SOURCES = {
  archive: () => [...listFiles('archive', '.js').filter((f) => /archive2-(workspace|navigation|clinic|library)/.test(f)), 'archive/workspace.html'],
  apms: () => [...listFiles('apmath/js', '.js'), 'apmath/index.html'],
  student: () => ['apmath/student/index.html', ...listFiles('apmath/student', '.js')]
};
function tokensOf(selector) {
  const tokens = [];
  for (const m of selector.matchAll(/\[([\w-]+)(?:[~|^$*]?=(?:"([^"]*)"|'([^']*)'|([^\]]*)))?\]/g)) {
    const value = m[2] ?? m[3] ?? m[4];
    tokens.push(value || m[1]);
  }
  const rest = selector.replace(/\[[^\]]*\]/g, ' ').replace(/:[\w-]+(\([^)]*\))?/g, ' ');
  for (const m of rest.matchAll(/[.#]([A-Za-z_][\w-]*)/g)) tokens.push(m[1]);
  return tokens;
}
test('내용 자료의 선택자는 실제 화면 코드에 있는 이름이다', () => {
  for (const [name, def] of Object.entries(CONTENT)) {
    const source = SOURCES[name]().map(read).join('\n');
    const selectors = [];
    for (const screen of Object.values(def.screens)) {
      for (const card of screen.cards || []) for (const t of (card.action && card.action.targets) || []) selectors.push(t.sel);
      for (const step of screen.tour || []) selectors.push(step.sel);
    }
    assert.ok(selectors.length > 0, `${name}: 선택자가 있어야 함`);
    for (const sel of selectors) {
      assert.ok(sel && sel.trim(), `${name}: 빈 선택자`);
      for (const token of tokensOf(sel)) assert.ok(source.includes(token), `${name}: 화면 코드에서 "${token}" 를 찾지 못함 (선택자 ${sel})`);
    }
  }
});

test('각 화면 HTML이 같은 공용 파일을 상대 경로로 불러오고 파일이 실제로 있다', () => {
  const hosts = [
    { html: 'archive/workspace.html', prefix: '../shared/help/', content: 'archive.js' },
    { html: 'apmath/index.html', prefix: '../shared/help/', content: 'apms.js' },
    { html: 'apmath/student/index.html', prefix: '../../shared/help/', content: 'student.js' }
  ];
  for (const host of hosts) {
    const text = read(host.html);
    const dir = path.dirname(host.html);
    for (const ref of ['ap-help.css', 'ap-help.js', `content/${host.content}`]) {
      assert.ok(text.includes(`${host.prefix}${ref}`), `${host.html}: ${ref} 연결`);
      assert.ok(fs.existsSync(path.join(repo, 'shared/help', ref)), `${ref} 파일`);
      assert.ok(fs.existsSync(path.join(repo, dir, host.prefix, ref)), `${host.html}에서 닿는 경로`);
    }
    // 공용 모듈은 content보다 먼저 불러와야 한다(content가 mount를 부른다).
    assert.ok(text.indexOf(`${host.prefix}ap-help.js`) < text.indexOf(`${host.prefix}content/${host.content}`), `${host.html}: 불러오는 순서`);
  }
});

test('배포 꾸러미: shared 폴더 전체가 사이트에 실린다(아카이브 화면이 ../shared 로 닿는다)', () => {
  const manifest = JSON.parse(read('tools/archive-pages-release-manifest.json'));
  assert.ok(manifest.trees.some((t) => t.path === 'shared'), 'manifest trees 에 shared');
});

test('학생 포털: 서비스 워커·manifest·버전 파일·index 의 버전이 같다', () => {
  const index = read('apmath/student/index.html');
  const version = /const STUDENT_APP_VERSION = '([^']+)'/.exec(index)[1];
  assert.equal(JSON.parse(read('apmath/student/manifest.json')).version, version);
  assert.equal(JSON.parse(read('apmath/student/student-version.json')).version, version);
  assert.ok(read('apmath/student/sw.js').includes(`const STUDENT_SW_VERSION = '${version}'`));
  assert.ok(index.includes(`shared/help/ap-help.js?v=${version}`));
});
