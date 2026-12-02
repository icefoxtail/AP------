# SVG 배치 13 플랜 점검 기록

- 작업일: 2026-12-02
- 기준 main SHA: `b20775f9797e32be4e0d4b9fe2cc7cf93228ebe5`
- 시작 handoff SHA: `6038069215f145747d6ae888e7ece33b24063695`
- 렌더 기준 SHA: `652a0279256cff2a2283e2f76a7a12413f704e06`
- 공식 검사: `archive/tools/geometry-equation/ops/claude-batch/plan-lint.cjs` (기준 main `b20775f`)
- 플랜 수정: 0건 (계획 경로 60개 모두 current main과 렌더 기준 blob 동일)
- shallow: **60/60 OK, FAIL 0, SKIP 0, 종료 코드 0**
- full: `NOT_RUN` (수정 플랜 없음; 렌더 환경 보류 항목은 전체 검사 대상에서 보류)
- 엔진 렌더·PNG·학생 화면·시험지 JS 연결: `NOT_RUN` (렌더 담당 범위)

## 판정

배치 원장의 60개 실패 사유는 전부 렌더 환경으로 분류된다: `RENDER_ENV_KOREAN_FONT_MISSING` 32건, `FONT_HASH_LOCK_REQUIRED` 28건. current main의 공식 plan-lint shallow를 60개 plan 전체에 실행해 모두 통과했다. 따라서 plan만으로 고칠 수 있는 실패는 확인되지 않아 plan을 수정하지 않았다. full은 수정 플랜에 대해 요구되는 실행이므로 이 배치에서는 `NOT_RUN`으로 기록한다.

렌더 기준 이후 파일 차이가 난 JS는 연향중 시험지 파일 하나다. main의 diff는 q15, q17, q20, q23에 해설 그림 필드를 더한 변경이고 q19 문항 자체는 그대로다. 현재 q19 발문은 △OAB의 넓이가 8이고 B=(4,0)인 포물선 문제이며 저장된 풀이에서 꼭짓점 A=(2,−4)를 구한다. 기존 q19 solution plan은 그 좌표와 해설 관계를 표현하고 shallow 통과했다. 다만 현행 q19 JS에는 problem image와 `problemPlanRef`만 있고 `solutionImage`/`solutionPlanRef`는 없다. 렌더 성공 후 해설 자산 연결은 렌더 담당이 확인해야 한다.

`FONT_HASH_LOCK_REQUIRED`는 current main의 `production/typography.mjs`에서 폰트 SHA가 없거나 lock과 다르면 발생한다. 두 오류 모두 계획의 수학·배치 필드가 아니라 렌더 실행환경 및 폰트 해시 설정을 준비해야 하는 보류다.

## 환경 보류 60건

아래 계획은 바꾸지 않았다. shallow는 모두 `OK`; full은 수정이 없어 실행하지 않았다. 원장 오류와 plan 경로를 그대로 연결한다.

| 문항 키 | Plan 경로 | 원장 오류 | shallow | full |
| --- | --- | --- | --- | --- |
| 24_연향중_1학기_기말_중3_유사-q19-solution | archive/tools/geometry-equation/production/plans/24_연향중_1학기_기말_중3_유사/q19-solution.plan.json | RENDER_ENV_KOREAN_FONT_MISSING | OK | NOT_RUN |
| 24_신흥중_2학기_기말_중3_유사-q22-problem | archive/tools/geometry-equation/production/plans/24_신흥중_2학기_기말_중3_유사/q22-problem.plan.json | RENDER_ENV_KOREAN_FONT_MISSING | OK | NOT_RUN |
| 24_신흥중_2학기_기말_중3_유사-q1-solution | archive/tools/geometry-equation/production/plans/24_신흥중_2학기_기말_중3_유사/q01-solution.plan.json | RENDER_ENV_KOREAN_FONT_MISSING | OK | NOT_RUN |
| 24_신흥중_2학기_기말_중3_유사-q3-solution | archive/tools/geometry-equation/production/plans/24_신흥중_2학기_기말_중3_유사/q03-solution.plan.json | RENDER_ENV_KOREAN_FONT_MISSING | OK | NOT_RUN |
| 24_신흥중_2학기_기말_중3_유사-q4-solution | archive/tools/geometry-equation/production/plans/24_신흥중_2학기_기말_중3_유사/q04-solution.plan.json | RENDER_ENV_KOREAN_FONT_MISSING | OK | NOT_RUN |
| 24_신흥중_2학기_기말_중3_유사-q5-solution | archive/tools/geometry-equation/production/plans/24_신흥중_2학기_기말_중3_유사/q05-solution.plan.json | RENDER_ENV_KOREAN_FONT_MISSING | OK | NOT_RUN |
| 24_신흥중_2학기_기말_중3_유사-q6-solution | archive/tools/geometry-equation/production/plans/24_신흥중_2학기_기말_중3_유사/q06-solution.plan.json | RENDER_ENV_KOREAN_FONT_MISSING | OK | NOT_RUN |
| 24_신흥중_2학기_기말_중3_유사-q7-solution | archive/tools/geometry-equation/production/plans/24_신흥중_2학기_기말_중3_유사/q07-solution.plan.json | RENDER_ENV_KOREAN_FONT_MISSING | OK | NOT_RUN |
| 24_신흥중_2학기_기말_중3_유사-q8-solution | archive/tools/geometry-equation/production/plans/24_신흥중_2학기_기말_중3_유사/q08-solution.plan.json | RENDER_ENV_KOREAN_FONT_MISSING | OK | NOT_RUN |
| 24_신흥중_2학기_기말_중3_유사-q9-solution | archive/tools/geometry-equation/production/plans/24_신흥중_2학기_기말_중3_유사/q09-solution.plan.json | RENDER_ENV_KOREAN_FONT_MISSING | OK | NOT_RUN |
| 24_신흥중_2학기_기말_중3_유사-q17-solution | archive/tools/geometry-equation/production/plans/24_신흥중_2학기_기말_중3_유사/q17-solution.plan.json | RENDER_ENV_KOREAN_FONT_MISSING | OK | NOT_RUN |
| 24_신흥중_2학기_기말_중3_유사-q21-solution | archive/tools/geometry-equation/production/plans/24_신흥중_2학기_기말_중3_유사/q21-solution.plan.json | RENDER_ENV_KOREAN_FONT_MISSING | OK | NOT_RUN |
| 24_신흥중_2학기_기말_중3_유사-q22-solution | archive/tools/geometry-equation/production/plans/24_신흥중_2학기_기말_중3_유사/q22-solution.plan.json | RENDER_ENV_KOREAN_FONT_MISSING | OK | NOT_RUN |
| 24_신흥중_2학기_기말_중3_유사-q23-solution | archive/tools/geometry-equation/production/plans/24_신흥중_2학기_기말_중3_유사/q23-solution.plan.json | RENDER_ENV_KOREAN_FONT_MISSING | OK | NOT_RUN |
| 24_연향중_2학기_기말_중3_유사-q10-problem | archive/tools/geometry-equation/production/plans/24_연향중_2학기_기말_중3_유사/q10-problem.plan.json | RENDER_ENV_KOREAN_FONT_MISSING | OK | NOT_RUN |
| 24_연향중_2학기_기말_중3_유사-q18-problem | archive/tools/geometry-equation/production/plans/24_연향중_2학기_기말_중3_유사/q18-problem.plan.json | RENDER_ENV_KOREAN_FONT_MISSING | OK | NOT_RUN |
| 24_연향중_2학기_기말_중3_유사-q22-problem | archive/tools/geometry-equation/production/plans/24_연향중_2학기_기말_중3_유사/q22-problem.plan.json | RENDER_ENV_KOREAN_FONT_MISSING | OK | NOT_RUN |
| 24_연향중_2학기_기말_중3_유사-q1-solution | archive/tools/geometry-equation/production/plans/24_연향중_2학기_기말_중3_유사/q01-solution.plan.json | RENDER_ENV_KOREAN_FONT_MISSING | OK | NOT_RUN |
| 24_연향중_2학기_기말_중3_유사-q2-solution | archive/tools/geometry-equation/production/plans/24_연향중_2학기_기말_중3_유사/q02-solution.plan.json | RENDER_ENV_KOREAN_FONT_MISSING | OK | NOT_RUN |
| 24_연향중_2학기_기말_중3_유사-q3-solution | archive/tools/geometry-equation/production/plans/24_연향중_2학기_기말_중3_유사/q03-solution.plan.json | RENDER_ENV_KOREAN_FONT_MISSING | OK | NOT_RUN |
| 24_연향중_2학기_기말_중3_유사-q4-solution | archive/tools/geometry-equation/production/plans/24_연향중_2학기_기말_중3_유사/q04-solution.plan.json | RENDER_ENV_KOREAN_FONT_MISSING | OK | NOT_RUN |
| 24_연향중_2학기_기말_중3_유사-q5-solution | archive/tools/geometry-equation/production/plans/24_연향중_2학기_기말_중3_유사/q05-solution.plan.json | RENDER_ENV_KOREAN_FONT_MISSING | OK | NOT_RUN |
| 24_연향중_2학기_기말_중3_유사-q6-solution | archive/tools/geometry-equation/production/plans/24_연향중_2학기_기말_중3_유사/q06-solution.plan.json | RENDER_ENV_KOREAN_FONT_MISSING | OK | NOT_RUN |
| 24_연향중_2학기_기말_중3_유사-q7-solution | archive/tools/geometry-equation/production/plans/24_연향중_2학기_기말_중3_유사/q07-solution.plan.json | RENDER_ENV_KOREAN_FONT_MISSING | OK | NOT_RUN |
| 24_연향중_2학기_기말_중3_유사-q8-solution | archive/tools/geometry-equation/production/plans/24_연향중_2학기_기말_중3_유사/q08-solution.plan.json | RENDER_ENV_KOREAN_FONT_MISSING | OK | NOT_RUN |
| 24_연향중_2학기_기말_중3_유사-q9-solution | archive/tools/geometry-equation/production/plans/24_연향중_2학기_기말_중3_유사/q09-solution.plan.json | RENDER_ENV_KOREAN_FONT_MISSING | OK | NOT_RUN |
| 24_연향중_2학기_기말_중3_유사-q10-solution | archive/tools/geometry-equation/production/plans/24_연향중_2학기_기말_중3_유사/q10-solution.plan.json | RENDER_ENV_KOREAN_FONT_MISSING | OK | NOT_RUN |
| 24_연향중_2학기_기말_중3_유사-q16-solution | archive/tools/geometry-equation/production/plans/24_연향중_2학기_기말_중3_유사/q16-solution.plan.json | RENDER_ENV_KOREAN_FONT_MISSING | OK | NOT_RUN |
| 24_연향중_2학기_기말_중3_유사-q17-solution | archive/tools/geometry-equation/production/plans/24_연향중_2학기_기말_중3_유사/q17-solution.plan.json | RENDER_ENV_KOREAN_FONT_MISSING | OK | NOT_RUN |
| 24_연향중_2학기_기말_중3_유사-q19-solution | archive/tools/geometry-equation/production/plans/24_연향중_2학기_기말_중3_유사/q19-solution.plan.json | RENDER_ENV_KOREAN_FONT_MISSING | OK | NOT_RUN |
| 24_연향중_2학기_기말_중3_유사-q20-solution | archive/tools/geometry-equation/production/plans/24_연향중_2학기_기말_중3_유사/q20-solution.plan.json | RENDER_ENV_KOREAN_FONT_MISSING | OK | NOT_RUN |
| 24_연향중_2학기_기말_중3_유사-q22-solution | archive/tools/geometry-equation/production/plans/24_연향중_2학기_기말_중3_유사/q22-solution.plan.json | RENDER_ENV_KOREAN_FONT_MISSING | OK | NOT_RUN |
| 24_왕운중_2학기_기말_중3_유사-q6-problem | archive/tools/geometry-equation/production/plans/24_왕운중_2학기_기말_중3_유사/q06-problem.plan.json | FONT_HASH_LOCK_REQUIRED | OK | NOT_RUN |
| 24_왕운중_2학기_기말_중3_유사-q12-problem | archive/tools/geometry-equation/production/plans/24_왕운중_2학기_기말_중3_유사/q12-problem.plan.json | FONT_HASH_LOCK_REQUIRED | OK | NOT_RUN |
| 24_왕운중_2학기_기말_중3_유사-q6-solution | archive/tools/geometry-equation/production/plans/24_왕운중_2학기_기말_중3_유사/q06-solution.plan.json | FONT_HASH_LOCK_REQUIRED | OK | NOT_RUN |
| 24_왕운중_2학기_기말_중3_유사-q7-solution | archive/tools/geometry-equation/production/plans/24_왕운중_2학기_기말_중3_유사/q07-solution.plan.json | FONT_HASH_LOCK_REQUIRED | OK | NOT_RUN |
| 24_왕운중_2학기_기말_중3_유사-q8-solution | archive/tools/geometry-equation/production/plans/24_왕운중_2학기_기말_중3_유사/q08-solution.plan.json | FONT_HASH_LOCK_REQUIRED | OK | NOT_RUN |
| 24_왕운중_2학기_기말_중3_유사-q9-solution | archive/tools/geometry-equation/production/plans/24_왕운중_2학기_기말_중3_유사/q09-solution.plan.json | FONT_HASH_LOCK_REQUIRED | OK | NOT_RUN |
| 24_왕운중_2학기_기말_중3_유사-q10-solution | archive/tools/geometry-equation/production/plans/24_왕운중_2학기_기말_중3_유사/q10-solution.plan.json | FONT_HASH_LOCK_REQUIRED | OK | NOT_RUN |
| 24_왕운중_2학기_기말_중3_유사-q11-solution | archive/tools/geometry-equation/production/plans/24_왕운중_2학기_기말_중3_유사/q11-solution.plan.json | FONT_HASH_LOCK_REQUIRED | OK | NOT_RUN |
| 24_왕운중_2학기_기말_중3_유사-q12-solution | archive/tools/geometry-equation/production/plans/24_왕운중_2학기_기말_중3_유사/q12-solution.plan.json | FONT_HASH_LOCK_REQUIRED | OK | NOT_RUN |
| 24_왕운중_2학기_기말_중3_유사-q13-solution | archive/tools/geometry-equation/production/plans/24_왕운중_2학기_기말_중3_유사/q13-solution.plan.json | FONT_HASH_LOCK_REQUIRED | OK | NOT_RUN |
| 24_왕운중_2학기_기말_중3_유사-q14-solution | archive/tools/geometry-equation/production/plans/24_왕운중_2학기_기말_중3_유사/q14-solution.plan.json | FONT_HASH_LOCK_REQUIRED | OK | NOT_RUN |
| 24_왕운중_2학기_기말_중3_유사-q16-solution | archive/tools/geometry-equation/production/plans/24_왕운중_2학기_기말_중3_유사/q16-solution.plan.json | FONT_HASH_LOCK_REQUIRED | OK | NOT_RUN |
| 24_왕운중_2학기_기말_중3_유사-q21-solution | archive/tools/geometry-equation/production/plans/24_왕운중_2학기_기말_중3_유사/q21-solution.plan.json | FONT_HASH_LOCK_REQUIRED | OK | NOT_RUN |
| 24_왕운중_2학기_기말_중3_유사-q22-solution | archive/tools/geometry-equation/production/plans/24_왕운중_2학기_기말_중3_유사/q22-solution.plan.json | FONT_HASH_LOCK_REQUIRED | OK | NOT_RUN |
| 24_풍덕중_2학기_기말_중3_유사-q2-problem | archive/tools/geometry-equation/production/plans/24_풍덕중_2학기_기말_중3_유사/q02-problem.plan.json | FONT_HASH_LOCK_REQUIRED | OK | NOT_RUN |
| 24_풍덕중_2학기_기말_중3_유사-q16-problem | archive/tools/geometry-equation/production/plans/24_풍덕중_2학기_기말_중3_유사/q16-problem.plan.json | FONT_HASH_LOCK_REQUIRED | OK | NOT_RUN |
| 24_풍덕중_2학기_기말_중3_유사-q2-solution | archive/tools/geometry-equation/production/plans/24_풍덕중_2학기_기말_중3_유사/q02-solution.plan.json | FONT_HASH_LOCK_REQUIRED | OK | NOT_RUN |
| 24_풍덕중_2학기_기말_중3_유사-q3-solution | archive/tools/geometry-equation/production/plans/24_풍덕중_2학기_기말_중3_유사/q03-solution.plan.json | FONT_HASH_LOCK_REQUIRED | OK | NOT_RUN |
| 24_풍덕중_2학기_기말_중3_유사-q4-solution | archive/tools/geometry-equation/production/plans/24_풍덕중_2학기_기말_중3_유사/q04-solution.plan.json | FONT_HASH_LOCK_REQUIRED | OK | NOT_RUN |
| 24_풍덕중_2학기_기말_중3_유사-q5-solution | archive/tools/geometry-equation/production/plans/24_풍덕중_2학기_기말_중3_유사/q05-solution.plan.json | FONT_HASH_LOCK_REQUIRED | OK | NOT_RUN |
| 24_풍덕중_2학기_기말_중3_유사-q6-solution | archive/tools/geometry-equation/production/plans/24_풍덕중_2학기_기말_중3_유사/q06-solution.plan.json | FONT_HASH_LOCK_REQUIRED | OK | NOT_RUN |
| 24_풍덕중_2학기_기말_중3_유사-q7-solution | archive/tools/geometry-equation/production/plans/24_풍덕중_2학기_기말_중3_유사/q07-solution.plan.json | FONT_HASH_LOCK_REQUIRED | OK | NOT_RUN |
| 24_풍덕중_2학기_기말_중3_유사-q8-solution | archive/tools/geometry-equation/production/plans/24_풍덕중_2학기_기말_중3_유사/q08-solution.plan.json | FONT_HASH_LOCK_REQUIRED | OK | NOT_RUN |
| 24_풍덕중_2학기_기말_중3_유사-q9-solution | archive/tools/geometry-equation/production/plans/24_풍덕중_2학기_기말_중3_유사/q09-solution.plan.json | FONT_HASH_LOCK_REQUIRED | OK | NOT_RUN |
| 24_풍덕중_2학기_기말_중3_유사-q10-solution | archive/tools/geometry-equation/production/plans/24_풍덕중_2학기_기말_중3_유사/q10-solution.plan.json | FONT_HASH_LOCK_REQUIRED | OK | NOT_RUN |
| 24_풍덕중_2학기_기말_중3_유사-q11-solution | archive/tools/geometry-equation/production/plans/24_풍덕중_2학기_기말_중3_유사/q11-solution.plan.json | FONT_HASH_LOCK_REQUIRED | OK | NOT_RUN |
| 24_풍덕중_2학기_기말_중3_유사-q12-solution | archive/tools/geometry-equation/production/plans/24_풍덕중_2학기_기말_중3_유사/q12-solution.plan.json | FONT_HASH_LOCK_REQUIRED | OK | NOT_RUN |
| 24_풍덕중_2학기_기말_중3_유사-q13-solution | archive/tools/geometry-equation/production/plans/24_풍덕중_2학기_기말_중3_유사/q13-solution.plan.json | FONT_HASH_LOCK_REQUIRED | OK | NOT_RUN |

## 렌더 담당 후속 조치

- 32건 RENDER_ENV_KOREAN_FONT_MISSING: 한글 폰트가 있는 렌더 환경에서 재시도.
- 28건 FONT_HASH_LOCK_REQUIRED: current lock과 일치하는 font SHA를 렌더 설정에 제공한 뒤 재시도.
- q19 해설 그림의 JS 연결과 실제 렌더·PNG 확인은 렌더 담당이 수행.
