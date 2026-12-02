# SVG 배치 12 플랜 수리 기록

- 작업일: 2026-12-02
- 기준 main SHA: `b20775f9797e32be4e0d4b9fe2cc7cf93228ebe5`
- 시작 handoff SHA: `fba7f139809f72e9439d3dd894e7139fc5bb4141`
- 공식 검사: `archive/tools/geometry-equation/ops/claude-batch/plan-lint.cjs` (기준 main `b20775f`)
- 최종 shallow: **9/9 OK, FAIL 0, SKIP 0, 종료 코드 0**
- 최종 full: **9/9 OK, FAIL 0, SKIP 0, 종료 코드 0**
- 렌더·PNG·학생 화면·시험지 JS 연결: `NOT_RUN` (렌더 담당 범위)
- 엔진 코드 변경: `NOT_RUN` (엔진 담당 범위)

## 검사 이력

main의 원본 q16 plan은 선택 각 표시의 `GRAPH_ANGLE_UNEQUAL_UNITS`를 보고했다. 문제 해설은 ∠BAC를 설명하지만 해당 표식 없이도 삼각형·캡션·대체 설명이 각을 식별하므로 plan의 선택 각 표식을 제거했다. 이후 공식 main `b20775f`의 `plan-lint.cjs`로 수정본 9개를 다시 검사해 shallow/full 모두 통과했다. 렌더 담당이 실행할 실제 엔진 렌더와 PNG 확인은 이 기록에서 수행하지 않았다.

## 플랜 수정 9건

| 문항 키 | Plan 경로 | 수정 요약 | shallow | full |
| --- | --- | --- | --- | --- |
| `24_팔마고_1학기_기말_고2_수학I_유사-q9-solution` | `archive/tools/geometry-equation/production/plans/24_팔마고_1학기_기말_고2_수학I_유사/q09-solution.plan.json` | 불필요한 x=2/9 눈금을 제거해 겹침을 줄임. 풀이에 필요한 x=1/9, 1/3 표시는 유지. | OK | OK |
| `24_팔마고_1학기_기말_고2_수학I_유사-q11-solution` | `archive/tools/geometry-equation/production/plans/24_팔마고_1학기_기말_고2_수학I_유사/q11-solution.plan.json` | 교점과 혼잡한 x=2/3, 4/3 눈금을 제거하고 y=±1 기준값은 유지. | OK | OK |
| `24_팔마고_1학기_기말_고2_수학I_유사-q16-solution` | `archive/tools/geometry-equation/production/plans/24_팔마고_1학기_기말_고2_수학I_유사/q16-solution.plan.json` | 꼭짓점 라벨과 겹치는 x=−5/2, y=−1 눈금을 제거. 서로 다른 축 배율에서 그릴 수 없는 선택 각 표식도 빼고, ∠BAC는 캡션·대체 설명으로 식별. | OK | OK |
| `24_강남여고_1학기_중간_고2_수학I_유사-q15-solution` | `archive/tools/geometry-equation/production/plans/24_강남여고_1학기_중간_고2_수학I_유사/q15-solution.plan.json` | 구간 끝 라벨과 부딪히는 x=12 눈금을 제거하고 x=4, 8 및 y=6은 유지. | OK | OK |
| `24_강남여고_1학기_중간_고2_수학I_유사-q17-solution` | `archive/tools/geometry-equation/production/plans/24_강남여고_1학기_중간_고2_수학I_유사/q17-solution.plan.json` | 점 이름과 겹치는 x=12, 20 눈금을 제거하고 x=16, y=15는 유지. | OK | OK |
| `24_강남여고_1학기_중간_고2_확률과통계_유사-q11-problem` | `archive/tools/geometry-equation/production/plans/24_강남여고_1학기_중간_고2_확률과통계_유사/q11-problem.plan.json` | 오각형 좌석 이름 pent1, pent2, pent4, pent5를 변 바깥쪽으로 옮김. 좌석 배치·조건은 유지했고 정답 정보는 추가하지 않음. | OK | OK |
| `24_금당고_1학기_중간_고2_유사-q15-solution` | `archive/tools/geometry-equation/production/plans/24_금당고_1학기_중간_고2_유사/q15-solution.plan.json` | 곡선·기준선과 겹치는 x=±2/3, ±4/3 및 y=1/3 눈금을 제거. 풀이의 정확한 경계는 캡션·대체 설명에 유지. y=−1/2는 유지. | OK | OK |
| `24_금당고_1학기_중간_고2_유사-q18-solution` | `archive/tools/geometry-equation/production/plans/24_금당고_1학기_중간_고2_유사/q18-solution.plan.json` | A, B, C와 겹치는 x=1 눈금을 제거하고 x=2, 8은 유지. | OK | OK |
| `24_금당고_1학기_중간_고2_유사-q21-solution` | `archive/tools/geometry-equation/production/plans/24_금당고_1학기_중간_고2_유사/q21-solution.plan.json` | 점 C와 세로 점근선에 겹치는 x=3 눈금을 제거하고 x=5, y=2는 유지. | OK | OK |

## 환경 보류 37건

batch-012 원장에 기록된 아래 렌더 오류는 모두 `RENDER_ENV_KOREAN_FONT_MISSING` (Korean font 파일 `ENOENT`)이다. 이 환경 오류는 plan 문제로 확인되지 않아 plan은 수정하지 않았고, 이 37개 plan의 lint는 `NOT_RUN`이다. 렌더 환경 담당이 폰트 환경을 복구한 뒤 재시도해야 한다.

| 문항 키 | Plan 경로 | 남은 사유 |
| --- | --- | --- |
| 24_매산여고_1학기_중간_고2_수학I_유사-q6-solution | archive/tools/geometry-equation/production/plans/24_매산여고_1학기_중간_고2_수학I_유사/q06-solution.plan.json | RENDER_ENV_KOREAN_FONT_MISSING |
| 24_매산여고_1학기_중간_고2_수학I_유사-q15-solution | archive/tools/geometry-equation/production/plans/24_매산여고_1학기_중간_고2_수학I_유사/q15-solution.plan.json | RENDER_ENV_KOREAN_FONT_MISSING |
| 24_매산여고_1학기_중간_고2_수학I_유사-q16-solution | archive/tools/geometry-equation/production/plans/24_매산여고_1학기_중간_고2_수학I_유사/q16-solution.plan.json | RENDER_ENV_KOREAN_FONT_MISSING |
| 24_매산여고_1학기_중간_고2_수학I_유사-q24-solution | archive/tools/geometry-equation/production/plans/24_매산여고_1학기_중간_고2_수학I_유사/q24-solution.plan.json | RENDER_ENV_KOREAN_FONT_MISSING |
| 24_매산여고_1학기_중간_고2_확률과통계_유사-q17-solution | archive/tools/geometry-equation/production/plans/24_매산여고_1학기_중간_고2_확률과통계_유사/q17-solution.plan.json | RENDER_ENV_KOREAN_FONT_MISSING |
| 24_순천고_1학기_중간_고2_수학I_유사-q18-problem | archive/tools/geometry-equation/production/plans/24_순천고_1학기_중간_고2_수학I_유사/q18-problem.plan.json | RENDER_ENV_KOREAN_FONT_MISSING |
| 24_순천고_1학기_중간_고2_수학I_유사-q11-solution | archive/tools/geometry-equation/production/plans/24_순천고_1학기_중간_고2_수학I_유사/q11-solution.plan.json | RENDER_ENV_KOREAN_FONT_MISSING |
| 24_순천고_1학기_중간_고2_수학I_유사-q18-solution | archive/tools/geometry-equation/production/plans/24_순천고_1학기_중간_고2_수학I_유사/q18-solution.plan.json | RENDER_ENV_KOREAN_FONT_MISSING |
| 24_순천고_1학기_중간_고2_수학I_유사-q19-solution | archive/tools/geometry-equation/production/plans/24_순천고_1학기_중간_고2_수학I_유사/q19-solution.plan.json | RENDER_ENV_KOREAN_FONT_MISSING |
| 24_순천고_1학기_중간_고2_수학I_유사-q24-solution | archive/tools/geometry-equation/production/plans/24_순천고_1학기_중간_고2_수학I_유사/q24-solution.plan.json | RENDER_ENV_KOREAN_FONT_MISSING |
| 24_순천여고_1학기_중간_고2_수학I_유사-q7-solution | archive/tools/geometry-equation/production/plans/24_순천여고_1학기_중간_고2_수학I_유사/q07-solution.plan.json | RENDER_ENV_KOREAN_FONT_MISSING |
| 24_순천여고_1학기_중간_고2_수학I_유사-q15-solution | archive/tools/geometry-equation/production/plans/24_순천여고_1학기_중간_고2_수학I_유사/q15-solution.plan.json | RENDER_ENV_KOREAN_FONT_MISSING |
| 24_순천여고_1학기_중간_고2_수학I_유사-q18-solution | archive/tools/geometry-equation/production/plans/24_순천여고_1학기_중간_고2_수학I_유사/q18-solution.plan.json | RENDER_ENV_KOREAN_FONT_MISSING |
| 24_순천여고_1학기_중간_고2_수학I_유사-q20-solution | archive/tools/geometry-equation/production/plans/24_순천여고_1학기_중간_고2_수학I_유사/q20-solution.plan.json | RENDER_ENV_KOREAN_FONT_MISSING |
| 24_팔마고_1학기_중간_고2_수학I_유사-q2-solution | archive/tools/geometry-equation/production/plans/24_팔마고_1학기_중간_고2_수학I_유사/q02-solution.plan.json | RENDER_ENV_KOREAN_FONT_MISSING |
| 24_팔마고_1학기_중간_고2_수학I_유사-q13-solution | archive/tools/geometry-equation/production/plans/24_팔마고_1학기_중간_고2_수학I_유사/q13-solution.plan.json | RENDER_ENV_KOREAN_FONT_MISSING |
| 24_팔마고_1학기_중간_고2_수학I_유사-q16-solution | archive/tools/geometry-equation/production/plans/24_팔마고_1학기_중간_고2_수학I_유사/q16-solution.plan.json | RENDER_ENV_KOREAN_FONT_MISSING |
| 24_팔마고_1학기_중간_고2_수학I_유사-q20-solution | archive/tools/geometry-equation/production/plans/24_팔마고_1학기_중간_고2_수학I_유사/q20-solution.plan.json | RENDER_ENV_KOREAN_FONT_MISSING |
| 24_팔마고_1학기_중간_고2_수학I_유사-q21-solution | archive/tools/geometry-equation/production/plans/24_팔마고_1학기_중간_고2_수학I_유사/q21-solution.plan.json | RENDER_ENV_KOREAN_FONT_MISSING |
| 24_신흥중_1학기_기말_중3_유사-q16-problem | archive/tools/geometry-equation/production/plans/24_신흥중_1학기_기말_중3_유사/q16-problem.plan.json | RENDER_ENV_KOREAN_FONT_MISSING |
| 24_신흥중_1학기_기말_중3_유사-q13-solution | archive/tools/geometry-equation/production/plans/24_신흥중_1학기_기말_중3_유사/q13-solution.plan.json | RENDER_ENV_KOREAN_FONT_MISSING |
| 24_신흥중_1학기_기말_중3_유사-q14-solution | archive/tools/geometry-equation/production/plans/24_신흥중_1학기_기말_중3_유사/q14-solution.plan.json | RENDER_ENV_KOREAN_FONT_MISSING |
| 24_신흥중_1학기_기말_중3_유사-q15-solution | archive/tools/geometry-equation/production/plans/24_신흥중_1학기_기말_중3_유사/q15-solution.plan.json | RENDER_ENV_KOREAN_FONT_MISSING |
| 24_신흥중_1학기_기말_중3_유사-q16-solution | archive/tools/geometry-equation/production/plans/24_신흥중_1학기_기말_중3_유사/q16-solution.plan.json | RENDER_ENV_KOREAN_FONT_MISSING |
| 24_신흥중_1학기_기말_중3_유사-q17-solution | archive/tools/geometry-equation/production/plans/24_신흥중_1학기_기말_중3_유사/q17-solution.plan.json | RENDER_ENV_KOREAN_FONT_MISSING |
| 24_신흥중_1학기_기말_중3_유사-q18-solution | archive/tools/geometry-equation/production/plans/24_신흥중_1학기_기말_중3_유사/q18-solution.plan.json | RENDER_ENV_KOREAN_FONT_MISSING |
| 24_신흥중_1학기_기말_중3_유사-q19-solution | archive/tools/geometry-equation/production/plans/24_신흥중_1학기_기말_중3_유사/q19-solution.plan.json | RENDER_ENV_KOREAN_FONT_MISSING |
| 24_신흥중_1학기_기말_중3_유사-q20-solution | archive/tools/geometry-equation/production/plans/24_신흥중_1학기_기말_중3_유사/q20-solution.plan.json | RENDER_ENV_KOREAN_FONT_MISSING |
| 24_신흥중_1학기_기말_중3_유사-q24-solution | archive/tools/geometry-equation/production/plans/24_신흥중_1학기_기말_중3_유사/q24-solution.plan.json | RENDER_ENV_KOREAN_FONT_MISSING |
| 24_연향중_1학기_기말_중3_유사-q8-solution | archive/tools/geometry-equation/production/plans/24_연향중_1학기_기말_중3_유사/q08-solution.plan.json | RENDER_ENV_KOREAN_FONT_MISSING |
| 24_연향중_1학기_기말_중3_유사-q9-solution | archive/tools/geometry-equation/production/plans/24_연향중_1학기_기말_중3_유사/q09-solution.plan.json | RENDER_ENV_KOREAN_FONT_MISSING |
| 24_연향중_1학기_기말_중3_유사-q10-solution | archive/tools/geometry-equation/production/plans/24_연향중_1학기_기말_중3_유사/q10-solution.plan.json | RENDER_ENV_KOREAN_FONT_MISSING |
| 24_연향중_1학기_기말_중3_유사-q12-solution | archive/tools/geometry-equation/production/plans/24_연향중_1학기_기말_중3_유사/q12-solution.plan.json | RENDER_ENV_KOREAN_FONT_MISSING |
| 24_연향중_1학기_기말_중3_유사-q13-solution | archive/tools/geometry-equation/production/plans/24_연향중_1학기_기말_중3_유사/q13-solution.plan.json | RENDER_ENV_KOREAN_FONT_MISSING |
| 24_연향중_1학기_기말_중3_유사-q14-solution | archive/tools/geometry-equation/production/plans/24_연향중_1학기_기말_중3_유사/q14-solution.plan.json | RENDER_ENV_KOREAN_FONT_MISSING |
| 24_연향중_1학기_기말_중3_유사-q16-solution | archive/tools/geometry-equation/production/plans/24_연향중_1학기_기말_중3_유사/q16-solution.plan.json | RENDER_ENV_KOREAN_FONT_MISSING |
| 24_연향중_1학기_기말_중3_유사-q18-solution | archive/tools/geometry-equation/production/plans/24_연향중_1학기_기말_중3_유사/q18-solution.plan.json | RENDER_ENV_KOREAN_FONT_MISSING |

## 렌더·게시 상태

- 위 9개는 플랜 수정 완료 및 공식 shallow/full 통과. 엔진 렌더·PNG 가독성·시험지 JS 연결은 `NOT_RUN`, 렌더 담당 후속 확인이 남음.
- 환경 보류 37개는 플랜 수리 완료로 집계하지 않았다. 렌더 환경이 준비되면 원래 오류를 재현하고 plan 오류와 분리해 처리할 것.
