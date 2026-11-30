'use strict';
/**
 * sync-diagnostic-content.js
 * 1학기 평가 팩(진단평가·단원·소단원·학기 팩 모두)의 문항 구성(어떤 문제를 몇 번에 쓸지)과 난이도 표시(level)·tags는 그대로 두고,
 * 원본 시험지에서 발문/보기/정답/해설/그림 칸만 다시 읽어 맞춘다. 원본을 고친 뒤 이 도구를 돌리면 팩도 따라온다.
 *   node tools/sync-diagnostic-content.js            -> 자료 파일 쓰기(못 찾은 원본 문항은 경고만, 커밋을 막지 않도록 종료 코드 0)
 *   node tools/sync-diagnostic-content.js --check    -> 쓰지 않고, 원본과 다른 문항이 있으면 실패(종료 코드 1)
 * 출처 경로 정리: 옛 팩 일부의 _sourceFile·_qKey가 "original/original/..."로 접두가 두 번 붙어 있었다(그런 폴더 없음).
 * 이 때문에 예전에는 진단평가(DIAG_) 팩만 동기화했다. 지금은 접두를 하나로 고치고, 개명된 시험지는 RENAMED_SOURCES로 새 이름을 쓴다.
 * 로컬 파일만 읽고 쓴다(외부 전송 없음).
 */
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const EXAMS_BASE = path.join(ROOT, 'archive', 'exams');
const PACKS_FILE = path.join(ROOT, 'archive', 'assessment', 'assessment-packs-1sem.generated.js');

// 원본에 있으면 덮어쓰는 칸(원본에 없으면 팩 값을 둔다: 옛 별칭 칸).
const CONTENT_FIELDS = ['content', 'question', 'choices', 'answer', 'solution', 'explanation', 'sol', 'hasImage', 'wide'];
// 그림 칸: 원본과 똑같이 맞춘다(원본에서 지운 그림은 팩에서도 지운다).
const IMAGE_FIELDS = ['image', 'imageAlt', 'imageSize', 'imageScale', 'solutionImage', 'solutionImageAlt', 'solutionImageCaption', 'solutionImageSize'];
// level·tags는 팩을 고를 때 쓴 선택 정보다(난이도 구성 difficultyMix·배열 순서가 level에 묶여 있다). 바꾸지 않는다.

// 개명된 원본 시험지(옛 경로 -> 새 경로). 문항 번호·발문이 같은 것을 확인한 것만 둔다.
const RENAMED_SOURCES = {
  // 2022 교육과정 과목명 반영(수학I -> 대수). 6문항 발문·정답 대조 확인 2026-11-29.
  'original/high/h2/1final/25_제일고_1학기_기말_고2_수학Ic.js': 'original/high/h2/1final/25_제일고_1학기_기말_고2_대수c.js',
};

function normalizeSourceFile(file) {
  const once = String(file || '').replace(/^(?:original\/){2,}/, 'original/');
  return RENAMED_SOURCES[once] || once;
}

const fileCache = new Map();
function loadSourceFile(relPath) {
  if (fileCache.has(relPath)) return fileCache.get(relPath);
  const fullPath = path.join(EXAMS_BASE, relPath);
  let byId = null;
  if (fs.existsSync(fullPath)) {
    const w = {};
    new Function('window', fs.readFileSync(fullPath, 'utf8'))(w);
    const bank = (w.questionBank || w.examQuestions || []).filter((q) => q && typeof q === 'object');
    byId = new Map(bank.map((q) => [String(q.id), q]));
  }
  fileCache.set(relPath, byId);
  return byId;
}

function syncPacks(data, sourceLoader = loadSourceFile) {
  const stats = { packs: 0, questions: 0, updated: 0, pathFixed: 0, missing: [], answerChanges: [] };
  for (const pack of data.packs) {
    if (!Array.isArray(pack.questions) || pack.questions.length === 0) continue;
    stats.packs += 1;
    pack.questions.forEach((q, index) => {
      stats.questions += 1;
      const oldFile = q._sourceFile;
      const sourceNo = String(q._sourceQuestionNo ?? '');
      if (!oldFile || !sourceNo) return;
      const sourceFile = normalizeSourceFile(oldFile);
      let changed = false;
      if (sourceFile !== oldFile) {
        q._sourceFile = sourceFile;
        if (q._qKey === `${oldFile}_${sourceNo}`) q._qKey = `${sourceFile}_${sourceNo}`;
        stats.pathFixed += 1;
        changed = true;
      }
      const byId = sourceLoader(sourceFile);
      const src = byId && byId.get(sourceNo);
      if (!src) {
        stats.missing.push(`${pack.id} ${index + 1}번 ${sourceFile} #${sourceNo}`);
        return;
      }
      const oldAnswer = q.answer;
      for (const field of CONTENT_FIELDS) {
        if (!(field in src)) continue;
        if (JSON.stringify(q[field]) !== JSON.stringify(src[field])) { q[field] = JSON.parse(JSON.stringify(src[field])); changed = true; }
      }
      for (const field of IMAGE_FIELDS) {
        if (field in src) {
          if (JSON.stringify(q[field]) !== JSON.stringify(src[field])) { q[field] = JSON.parse(JSON.stringify(src[field])); changed = true; }
        } else if (field in q) {
          delete q[field];
          changed = true;
        }
      }
      if (String(oldAnswer) !== String(q.answer)) stats.answerChanges.push({ packId: pack.id, no: index + 1, file: sourceFile, sourceNo, oldAnswer, newAnswer: q.answer });
      if (changed) stats.updated += 1;
    });
  }
  return stats;
}

function render(raw, data) {
  const commentLine = raw.split('\n')[0];
  return commentLine + '\n(function(){\n  window.APMATH_ASSESSMENT_PACKS_1SEM = ' + JSON.stringify(data, null, 2) + '\n})();\n';
}

function main() {
  // 기본(쓰기) 모드는 커밋 훅에서도 돌므로 커밋을 막지 않는다: 원본에서 못 찾은 문항은 그대로 두고 경고만 하며,
  // 팩 파일이나 원본 폴더가 없는 부분 체크아웃에서는 아무것도 쓰지 않고 끝낸다(종료 코드 0). 차이·누락을 실패로 알리는 것은 --check뿐이다.
  // 팩 파일이 있는데 형식이 깨져 읽지 못하면 실제 결함이므로 실패한다.
  const args = process.argv.slice(2);
  const check = args.includes('--check');
  if (!fs.existsSync(PACKS_FILE)) {
    if (check) { console.error(`평가 팩 파일이 없습니다: ${PACKS_FILE}`); process.exit(1); }
    console.log(`평가 팩 파일이 없어 동기화를 건너뜁니다: ${path.relative(ROOT, PACKS_FILE)}`);
    return;
  }
  const raw = fs.readFileSync(PACKS_FILE, 'utf8');
  const w = {};
  new Function('window', raw)(w);
  const data = w.APMATH_ASSESSMENT_PACKS_1SEM;
  if (!data || !Array.isArray(data.packs)) {
    console.error('ERROR: assessment-packs-1sem.generated.js 읽기 실패');
    process.exit(1);
  }
  const stats = syncPacks(data);
  const text = render(raw, data);
  const sourcesRead = [...fileCache.values()].filter(Boolean).length;
  const missingNote = stats.missing.length ? `원본에서 찾지 못한 문항 ${stats.missing.length}개(팩 값 그대로 둠):\n  ${stats.missing.join('\n  ')}` : '';
  if (check) {
    if (missingNote) console.error(missingNote);
    if (text !== raw) console.error(`평가 팩 문항 ${stats.updated}개가 원본과 다릅니다. node tools/sync-diagnostic-content.js 로 맞추세요.`);
    if (missingNote || text !== raw) process.exit(1);
    console.log('평가 팩 문항이 원본과 같습니다.');
    return;
  }
  if (missingNote) console.warn(`경고: ${missingNote}`);
  if (sourcesRead === 0) {
    console.log('원본 시험지를 하나도 읽지 못해(부분 체크아웃) 팩 파일을 쓰지 않습니다.');
    return;
  }
  if (text === raw) {
    console.log('평가 팩 문항이 이미 원본과 같습니다(쓰지 않음).');
    return;
  }
  fs.writeFileSync(PACKS_FILE, text, 'utf8');
  console.log(`동기화 완료: 팩 ${stats.packs}개, 문항 ${stats.questions}개 중 ${stats.updated}개 갱신(경로 정리 ${stats.pathFixed}개, 정답 바뀜 ${stats.answerChanges.length}개)`);
}

if (require.main === module) main();
module.exports = { syncPacks, normalizeSourceFile, render, CONTENT_FIELDS, IMAGE_FIELDS, RENAMED_SOURCES, PACKS_FILE };
