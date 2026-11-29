#!/usr/bin/env node
// 학생 포털 버전(YYYY.MM.DD.N)을 한 번에 올린다. 손으로 맞추던 다섯 곳:
//   apmath/student/index.html  STUDENT_APP_VERSION, 정적 리소스 ?v=<포털 버전>(YYYY.MM.DD.N 꼴만)
//   apmath/student/sw.js       STUDENT_SW_VERSION (CACHE_NAME은 이 값을 따른다)
//   apmath/student/manifest.json        "version"
//   apmath/student/student-version.json "version", "updatedAt"(새 버전의 날짜), --message 를 주면 "message"
// 날짜형 ?v=(예: archive 파일의 ?v=20261124-zoom-3)는 별개 체계라 건드리지 않는다.
// 이유: 한 달에 25번 손으로 올리며 한 곳을 빠뜨리면 서비스 워커 캐시가 비워지지 않는다.
//
// 쓰는 법:
//   node tools/bump-student-portal-version.mjs                 # 오늘 날짜 기준 다음 번호, 바꿀 내용만 보여 줌(dry-run)
//   node tools/bump-student-portal-version.mjs 2026.11.29.2    # 버전 지정
//   node tools/bump-student-portal-version.mjs --write [--message "학생에게 보일 업데이트 안내"]
//   --root <저장소 경로>  다른 사본에서 실행(테스트용)
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const VERSION = /^(\d{4})\.(\d{2})\.(\d{2})\.(\d+)$/;
const FILES = {
  html: 'apmath/student/index.html',
  sw: 'apmath/student/sw.js',
  manifest: 'apmath/student/manifest.json',
  endpoint: 'apmath/student/student-version.json',
};

function parseArgs(argv) {
  const options = { write: false, version: '', message: null, root: path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..') };
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === '--write') options.write = true;
    else if (arg === '--dry-run') options.write = false;
    else if (arg === '--root') options.root = path.resolve(argv[++i] || '');
    else if (arg === '--message') options.message = String(argv[++i] ?? '');
    else if (arg === '-h' || arg === '--help') options.help = true;
    else if (!arg.startsWith('-') && !options.version) options.version = arg;
    else throw new Error(`알 수 없는 인자: ${arg}`);
  }
  return options;
}

const parts = version => version.match(VERSION)?.slice(1).map(Number) || null;
const compare = (a, b) => parts(a).reduce((d, n, i) => d || n - parts(b)[i], 0);

export function todayStamp(now = new Date()) {
  const pad = n => String(n).padStart(2, '0');
  return `${now.getFullYear()}.${pad(now.getMonth() + 1)}.${pad(now.getDate())}`;
}

/** Next version after `current` for the day `today` (YYYY.MM.DD): same day → N+1, otherwise today.1. */
export function nextVersion(current, today = todayStamp()) {
  const p = parts(current);
  return p && current.startsWith(`${today}.`) ? `${today}.${p[3] + 1}` : `${today}.1`;
}

function replaceCounted(text, pattern, replacer) {
  let count = 0;
  const out = text.replace(pattern, (...match) => { count += 1; return replacer(...match); });
  return { text: out, count };
}

/** Plans (and with write: true applies) the bump. Returns { from, to, changes: [{ file, count }] }; throws on anything unexpected. */
export function bumpStudentPortalVersion({ root, version = '', write = false, message = null, now = new Date() }) {
  const read = rel => fs.readFileSync(path.join(root, rel), 'utf8');
  const html = read(FILES.html);
  const from = html.match(/const STUDENT_APP_VERSION = '([^']+)'/)?.[1];
  if (!from || !parts(from)) throw new Error(`${FILES.html}에서 STUDENT_APP_VERSION(YYYY.MM.DD.N)을 찾지 못했습니다.`);
  const to = version || nextVersion(from, todayStamp(now));
  if (!parts(to)) throw new Error(`새 버전은 YYYY.MM.DD.N 꼴이어야 합니다: ${to}`);
  if (compare(to, from) <= 0) throw new Error(`새 버전 ${to}이(가) 지금 버전 ${from}보다 커야 합니다(서비스 워커 캐시가 바뀌려면 올려야 함).`);

  const results = [];
  const plan = (file, text, steps) => {
    let next = text;
    const counts = steps.map(([label, pattern, replacer]) => {
      const step = replaceCounted(next, pattern, replacer);
      if (step.count === 0) throw new Error(`${file}: ${label}을(를) 찾지 못했습니다.`);
      next = step.text;
      return step.count;
    });
    results.push({ file, text: next, count: counts.reduce((a, b) => a + b, 0) });
  };

  plan(FILES.html, html, [
    ['STUDENT_APP_VERSION', /(const STUDENT_APP_VERSION = ')[^']+(')/g, (_, a, b) => `${a}${to}${b}`],
    ['?v=<포털 버전>', /\?v=\d{4}\.\d{2}\.\d{2}\.\d+(?![\w.-])/g, () => `?v=${to}`],
  ]);
  plan(FILES.sw, read(FILES.sw), [
    ['STUDENT_SW_VERSION', /(const STUDENT_SW_VERSION = ')[^']+(')/g, (_, a, b) => `${a}${to}${b}`],
  ]);
  plan(FILES.manifest, read(FILES.manifest), [
    ['"version"', /("version"\s*:\s*")[^"]*(")/, (_, a, b) => `${a}${to}${b}`],
  ]);
  const [y, m, d] = parts(to);
  const updatedAt = `${y}-${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
  const endpointSteps = [
    ['"version"', /("version"\s*:\s*")[^"]*(")/, (_, a, b) => `${a}${to}${b}`],
    ['"updatedAt"', /("updatedAt"\s*:\s*")[^"]*(")/, (_, a, b) => `${a}${updatedAt}${b}`],
  ];
  if (message !== null) endpointSteps.push(['"message"', /("message"\s*:\s*)"(?:[^"\\]|\\.)*"/, (_, a) => `${a}${JSON.stringify(message)}`]);
  plan(FILES.endpoint, read(FILES.endpoint), endpointSteps);

  // 쓰기 전에 결과가 서로 맞는지 확인한다(JSON이 깨지지 않았는지 포함).
  for (const result of results) {
    if (result.file.endsWith('.json')) JSON.parse(result.text);
  }
  if (write) for (const result of results) fs.writeFileSync(path.join(root, result.file), result.text);
  return { from, to, changes: results.map(({ file, count }) => ({ file, count })) };
}

const isMain = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isMain) {
  try {
    const options = parseArgs(process.argv.slice(2));
    if (options.help) {
      console.log('node tools/bump-student-portal-version.mjs [YYYY.MM.DD.N] [--write] [--message "안내"] [--root <dir>]');
      process.exit(0);
    }
    const result = bumpStudentPortalVersion(options);
    console.log(`학생 포털 버전 ${result.from} → ${result.to}${options.write ? '' : '  (dry-run: --write 로 실제 변경)'}`);
    for (const change of result.changes) console.log(`  ${change.file}: ${change.count}곳`);
  } catch (error) {
    console.error(`실패: ${error.message}`);
    process.exit(1);
  }
}
