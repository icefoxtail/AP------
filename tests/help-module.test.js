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

// 내용 자료의 선택자가 실제 화면 코드에 있는 이름인지(추측한 선택자 방지). 이름 조각이 화면 소스에 한 번도 없으면 결함.
const SOURCES = {
  archive: () => [...listFiles('archive', '.js').filter((f) => /archive2-(workspace|navigation)/.test(f)), 'archive/workspace.html'],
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
