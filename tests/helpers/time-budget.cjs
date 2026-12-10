'use strict';
// 절대 시간 문턱(ms)을 CI에서도 깨지지 않게 하는 도우미.
// 이유: 공용 러너는 부하에 따라 같은 코드가 2~3배 흔들려(예: 500ms 문턱이 640~1300ms) 병합마다 빨강이 났다.
// 로컬(CI 아님)에서는 원래 문턱을 그대로 쓰고, CI에서는 10배로 넓혀 수 초 단위의 실제 회귀(복잡도 폭증·동기 대기)만 잡는다.
const slack = process.env.CI || process.env.GITHUB_ACTIONS ? 10 : 1;
const assert = require('node:assert/strict');
function timeBudget(ms) { return ms * slack; }

timeBudget.check = function check(elapsed, budget, message) {
  const limit = timeBudget(budget);
  assert.ok(Number.isFinite(elapsed) && elapsed >= 0, 'response-time measurement must be a finite duration');
  if (elapsed < limit) return;
  if (process.env.ARCHIVE2_PAGES_TIMING_ADVISORY !== '1') {
    assert.fail(message);
  }
  const warning = `OPEN archive2_runtime timing: ${message} (limit ${limit}ms)`;
  console.warn(warning);
  const summary = process.env.GITHUB_STEP_SUMMARY;
  if (summary) require('node:fs').appendFileSync(summary, `- ${warning}\n`);
};
module.exports = timeBudget;
