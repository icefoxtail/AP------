# SVG batch 003 plan repairs

- 배치 장부: `docs/operations/svg-recovery-20261201/batch-003.md` (원문 유지).
- 기준 main SHA: `cd7c1952a32cb929fe434e184de450bfe954c8ff`.
- 이 배치 시작 시 원격 handoff 브랜치 SHA: `09a64cb219ba0a79ba83215089beca83baeccefd`.
- 배치 16건 검토: plan-only 수정 11건, plan 수정 없이 사유를 확인한 보류 5건. 원격에 기존 batch-003 수리 기록은 없었다. 현재 main과 다른 plan 6개는 sourceQuote/sourceConditions만 달라 시각 수정은 없었고, 그 최신 main 버전을 기준으로 고쳤다.
- 최신 main 공식 linter/엔진: `archive/tools/geometry-equation/ops/claude-batch/plan-lint.cjs` (위 baseline). 최종 shallow 11/11 OK (exit 0), 최종 full 11/11 OK (exit 0). q13 unchanged plan도 shallow/full OK.
- 시도 이력: 첫 full에서 q20 `UNRESOLVED_EXPRESSION` 1건이 발생했다. 합쳐 쓴 Q/길이 라벨을 지원되는 `OQ=√2` callout으로 바꾸고 Q는 캡션의 좌표와 지시선으로 식별했으며, 최종 full은 11/11 OK다.
- Chromium 렌더, 학생용 화면/언어 확인, 시험지 JS 자산 연결: `NOT_RUN` (렌더 담당 범위). plan-lint는 최종 배치·렌더를 보증하지 않는다.

## 수정한 plan

| 문항 키 | Plan 경로 | 수정 요약 | shallow | full | 남은 일 |
| --- | --- | --- | --- | --- | --- |
| `26_매산고_2학기_중간_고2_미적분I_유사-q2-solution` | `archive/tools/geometry-equation/production/plans/26_매산고_2학기_중간_고2_미적분I_유사/q02-solution.plan.json` | f(2)=−5, f(3)=1을 표시하는 점 A,B와 캡션을 유지하고 충돌한 y=−5,1 눈금만 제거했다. | OK | OK | 최종 SVG 배치·화면 확인은 렌더 담당. |
| `26_매산고_2학기_중간_고2_미적분I_유사-q9-solution` | `archive/tools/geometry-equation/production/plans/26_매산고_2학기_중간_고2_미적분I_유사/q09-solution.plan.json` | 접점 A(0,1), B(2,7), P(3,12)와 두 접선 식을 캡션에 명시하고 충돌한 y=−3,1 눈금을 제거했다. y=7 눈금은 남겼다. | OK | OK | 최종 SVG 배치·화면 확인은 렌더 담당. |
| `26_매산고_2학기_중간_고2_미적분I_유사-q15-solution` | `archive/tools/geometry-equation/production/plans/26_매산고_2학기_중간_고2_미적분I_유사/q15-solution.plan.json` | PB 길이 callout의 우선 방향을 NE에서 SW로 옮겨 포물선·선분과 겹치는 배치를 피하게 했다. t=5/2 예시값은 현재 JS 풀이와 일치한다. | OK | OK | 최종 SVG 배치·화면 확인은 렌더 담당. |
| `26_제일고_2학기_중간_고2_미적분I_유사-q3-solution` | `archive/tools/geometry-equation/production/plans/26_제일고_2학기_중간_고2_미적분I_유사/q03-solution.plan.json` | 자동으로 생성된 x=1 눈금 충돌을 막도록 축 숫자 라벨을 비웠다. 함수식과 A(1,4), B(4,−11)은 캡션에 썼다. | OK | OK | 최종 SVG 배치·화면 확인은 렌더 담당. |
| `26_팔마고_2학기_중간_고2_미적분I_유사-q7-solution` | `archive/tools/geometry-equation/production/plans/26_팔마고_2학기_중간_고2_미적분I_유사/q07-solution.plan.json` | 3차 개형에서 지원되지 않는 좌표 띠를 제거하고 공식 overviewPolicy와 coordinateBand.hide를 사용해 C 좌표만 띠에서 숨겼다. 점 C와 C(2,−6)는 캡션에 남겼다. | OK | OK | 최종 SVG 배치·화면 확인은 렌더 담당. |
| `26_팔마고_2학기_중간_고2_미적분I_유사-q15-solution` | `archive/tools/geometry-equation/production/plans/26_팔마고_2학기_중간_고2_미적분I_유사/q15-solution.plan.json` | 충돌한 x=−1 눈금 라벨을 제거하고 x=−2,…,6의 아홉 정수점 함수값을 캡션에 모두 보존했다. | OK | OK | 최종 SVG 배치·화면 확인은 렌더 담당. |
| `26_팔마고_2학기_중간_고2_미적분I_유사-q20-solution` | `archive/tools/geometry-equation/production/plans/26_팔마고_2학기_중간_고2_미적분I_유사/q20-solution.plan.json` | 주어진 원의 식과 중복되는 원 방정식 callout을 빼고, 겹치던 Q 이름은 숨긴 뒤 OQ=√2 지시선으로 합쳤다. 캡션에서 Q(1,1)을 식별한다. | OK | OK | 최종 SVG 배치·화면 확인은 렌더 담당. |
| `26_효천고_2학기_중간_고2_미적분I_유사-q6-solution` | `archive/tools/geometry-equation/production/plans/26_효천고_2학기_중간_고2_미적분I_유사/q06-solution.plan.json` | 3차 개형의 M,N 좌표 띠는 공식 overviewPolicy/coordinateBand.hide로 숨겼다. 두 점의 정확한 근호 좌표와 실제 위치는 plan에 보존되어 있다. | OK | OK | 최종 SVG 배치·화면 확인은 렌더 담당. |
| `26_효천고_2학기_중간_고2_미적분I_유사-q21-solution` | `archive/tools/geometry-equation/production/plans/26_효천고_2학기_중간_고2_미적분I_유사/q21-solution.plan.json` | 충돌한 y=−1/2,−1/4 눈금 두 개를 제거하고 경계 A,B와 가운데 M의 정확한 좌표를 캡션에 썼다. | OK | OK | 최종 SVG 배치·화면 확인은 렌더 담당. |
| `26_동산중_1학기_기말_중2_유사-q21-solution` | `archive/tools/geometry-equation/production/plans/26_동산중_1학기_기말_중2_유사/q21-solution.plan.json` | 겹친 둘째 직선의 긴 매개변수 라벨을 현재 값에 대입한 y=−2x+2/3으로 줄이고 세 직선의 일치·평행 관계를 캡션에 명시했다. | OK | OK | 최종 SVG 배치·화면 확인은 렌더 담당. |
| `26_왕운중_1학기_기말_중2_유사-q18-problem` | `archive/tools/geometry-equation/production/plans/26_왕운중_1학기_기말_중2_유사/q18-problem.plan.json` | 문제 그림에서 풀이로 계산된 둘째 직선 기울기·A 좌표를 보이지 않도록 비축척 대표 개형으로 바꿨다. 캡션/대체 텍스트가 세 직선, A의 높이, B의 y축 소속, C의 정의를 설명한다. | OK | OK | 최종 SVG 배치·화면 확인은 렌더 담당. |

## 수정 없이 보류한 항목

| 문항 키 | Plan 경로 | 상태와 근거 | plan-lint |
| --- | --- | --- | --- |
| `26_매산고_2학기_중간_고2_미적분I_유사-q13-solution` | `archive/tools/geometry-equation/production/plans/26_매산고_2학기_중간_고2_미적분I_유사/q13-solution.plan.json` | **HOLD**: 당시 렌더가 prepare 단계에서 WORKER_TIMEOUT이었다. 현재 plan은 main과 같고 공식 plan-lint shallow/full은 모두 OK다. 재현 가능한 plan 값·배치 오류가 없어 렌더 재시도가 필요하다. | shallow OK; full OK (unchanged) |
| `26_동산중_1학기_기말_중2_유사-q6-solution` | `archive/tools/geometry-equation/production/plans/26_동산중_1학기_기말_중2_유사/q06-solution.plan.json` | **HOLD**: STUDENT_LANGUAGE_FAILED만 기록되어 있고 SVG에서 실패한 문구·요소가 없다. 현재 plan caption과 대체 텍스트는 한국어 설명이며, 특정 plan 문구를 바꿀 근거가 부족하다. | NOT_RUN (unchanged) |
| `26_동산중_1학기_기말_중2_유사-q7-solution` | `archive/tools/geometry-equation/production/plans/26_동산중_1학기_기말_중2_유사/q07-solution.plan.json` | **HOLD**: STUDENT_LANGUAGE_FAILED만 기록되어 있고 SVG에서 실패한 문구·요소가 없다. 현재 plan caption과 대체 텍스트는 한국어 설명이며, 특정 plan 문구를 바꿀 근거가 부족하다. | NOT_RUN (unchanged) |
| `26_왕운중_1학기_기말_중2_유사-q16-solution` | `archive/tools/geometry-equation/production/plans/26_왕운중_1학기_기말_중2_유사/q16-solution.plan.json` | **HOLD**: STUDENT_LANGUAGE_FAILED 진단에 실패한 SVG 문구·요소가 없다. 현재 plan caption과 대체 텍스트로는 문제 표현을 찾을 수 없어 plan-only 수정 근거가 부족하다. | NOT_RUN (unchanged) |
| `26_순천고_2학기_중간_고2_확률과통계_유사2-q15-solution` | `archive/tools/geometry-equation/production/plans/26_순천고_2학기_중간_고2_확률과통계_유사2/q15-solution.plan.json` | **HOLD**: SOURCE_SVG_FIELDS_PRESENT이며 현재 JS가 q15-problem.svg 자산을 연결한다. 기존 SVG/다중 자료 연결 확인은 렌더 담당 범위다. | NOT_RUN (unchanged) |

## 검토 범위

배치 3의 현재 시험지 JS·plan 값과 실제 `AUTHOR_GUIDE.md`의 polynomial coordinateBand, 좌표 눈금, overlay callout, multi-curve label 계약을 대조했다. 문제 그림에는 원문이 묻는 답을 직접 제시하지 않도록 대표 비축척 개형만 남겼다. 기준 main SHA는 lint 시점 값이다. 원격 push 직전에 main/handoff 최신 상태를 다시 fetch하고 fast-forward만 사용한다.
