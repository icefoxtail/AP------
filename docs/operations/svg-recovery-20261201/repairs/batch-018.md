# SVG 배치 18 플랜 수리 기록

- 작업일: 2026-12-02
- 기준 main SHA: b5ada617b054e20db56538fd7bbf63183af2df7c
- 시작 handoff SHA: a189f71cf80b7342c1a3ef84910d40192ca8b58d
- 렌더 기준 SHA: 652a0279256cff2a2283e2f76a7a12413f704e06
- 공식 검사: `archive/tools/geometry-equation/ops/claude-batch/plan-lint.cjs` (main b5ada617)
- 최신 main 기존 21개 plan: shallow 21/21 OK, full 21/21 OK, FAIL 0, SKIP 0
- 수정 plan 2개: shallow 2/2 OK, full 2/2 OK, FAIL 0, SKIP 0
- main의 q04/q09/q12/q22 sourceQuote 보강과 q19 exp-log-pair 재작성은 보존. 대상 JS·엔진·AUTHOR_GUIDE의 추가 변경은 없음.
- Chromium 렌더·PNG·학생 화면·JS 연결: NOT_RUN (렌더 담당 범위)

## 플랜 수정 2건

| 문항 키 | Plan 경로 | 수정 요약 | shallow | full | 현행 JS 연결 상태 |
| --- | --- | --- | --- | --- | --- |
| 23_순여중_2학기_기말_중3_유사-q10-problem | archive/tools/geometry-equation/production/plans/23_순여중_2학기_기말_중3_유사/q10-problem.plan.json | 첫째 패널의 주어진 ∠ABC=115° 라벨에 `labelPlacement:"LEADER"`를 지정해 각 바깥으로 옮기고 호에서 지시선을 연결. | OK | OK | handoff에 이 정본 plan이 없어 최신 main에서 추가했다. JS의 problemPlanRef는 archive/exams/..._plans/q10-problem.plan.json의 caption-only stub을 가리킴. renderer가 정본으로 연결하고 화면에서 라벨 공간을 확인해야 함. |
| 23_순천고_1학기_중간_고2_수학I_유사-q21-problem | archive/tools/geometry-equation/production/plans/23_순천고_1학기_중간_고2_수학I_유사/q21-problem.plan.json | 학생용 caption·대체 설명에서 정규화 예시·답 미표시 같은 풀이 메타 문구를 제거하고 도형의 위치만 설명. | OK | OK | handoff에 이 정본 plan이 없어 최신 main에서 추가했다. 현행 JS에는 problemPlanRef가 없고 q21-solution.svg만 있어 renderer가 문제·해설 이미지 caption의 슬롯을 확인해야 함. |

## 이전 렌더 실패 18건의 현재 상태

최신 main plan-lint는 21개 모두 통과했다. 아래 오류는 render 기준 SHA 652a027 기록이며 학생 화면 렌더는 재실행하지 않았다.

| 문항 키 | 당시 오류 | 최신 main plan 변경 | 현행 JS 연결·남은 조치 |
| --- | --- | --- | --- |
| 23_매산고_1학기_중간_고2_수학I_유사-q4-solution | NON_CANONICAL_NUMBER | main은 sourceQuote만 추가. full lint OK. | JS에 solution image/solutionPlanRef가 없다. renderer가 해설 plan 연결 시 재검. |
| 23_매산고_1학기_중간_고2_수학I_유사-q9-solution | LAYOUT_INVENTORY_INCOMPLETE (tick-y-2.333333333) | main은 sourceQuote만 추가. full lint OK. | JS에 solution image/solutionPlanRef가 없다. renderer 재연결 후 재검. |
| 23_매산고_1학기_중간_고2_수학I_유사-q12-solution | LAYOUT_INVENTORY_INCOMPLETE (tick-y-3) | main은 sourceQuote만 추가. full lint OK. | JS에 solution image/solutionPlanRef가 없다. renderer 재연결 후 재검. |
| 23_매산여고_1학기_중간_고2_수학I_유사-q22-solution | AXIS_VALUE_LABEL_NO_PLACE | main은 sourceQuote만 추가. full lint OK. | JS에 solution image/solutionPlanRef가 없다. renderer 재연결 후 재검. |
| 23_복성고_1학기_중간_고2_수학I_유사-q13-problem | LAYOUT_INVENTORY_INCOMPLETE (tick-y-1, tick-y-9) | plan 변화 없음. full lint OK. | JS에 problem image/planRef가 없다. renderer의 이미지 매핑·연결 확인. |
| 23_복성고_1학기_중간_고2_수학I_유사-q21-problem | LAYOUT_INVENTORY_INCOMPLETE (tick-x--3, tick-x-3) | plan 변화 없음. full lint OK. | JS는 solution SVG/plan만 연결하고 problem plan은 연결하지 않는다. renderer 재연결 후 확인. |
| 23_복성고_1학기_중간_고2_수학I_유사-q13-solution | LAYOUT_INVENTORY_INCOMPLETE (tick-y-1, tick-y-9) | plan 변화 없음. full lint OK. | JS에 solution image/solutionPlanRef가 없다. renderer 재연결 후 재검. |
| 23_부영여고_1학기_중간_고2_수학I_유사-q13-solution | AXIS_VALUE_LABEL_NO_PLACE (interval-start-label) | plan 변화 없음. full lint OK. | JS에 solution image/solutionPlanRef가 없다. renderer 재연결 후 재검. |
| 23_순천고_1학기_중간_고2_수학I_유사-q12-problem | LAYOUT_INVENTORY_INCOMPLETE (tick-y-2) | plan 변화 없음. full lint OK. | JS에 image/planRef가 없다. renderer 연결 후 재검. |
| 23_순천고_1학기_중간_고2_수학I_유사-q3-solution | LAYOUT_INVENTORY_INCOMPLETE (B-name, E-coordinates) | plan 변화 없음. full lint OK. | JS는 q3-problem.svg만 표시한다. solution plan ref는 없다. renderer 재연결 후 재검. |
| 23_순천고_1학기_중간_고2_수학I_유사-q18-solution | LAYOUT_INVENTORY_INCOMPLETE (reference-value) | plan 변화 없음. full lint OK. | JS에 solution image/solutionPlanRef가 없다. renderer 재연결 후 재검. |
| 23_순천고_1학기_중간_고2_수학I_유사-q19-solution | DIMENSION_CROSSES_STROKE | plan 변화 없음. full lint OK. | JS는 q19-problem.svg만 표시한다. solution plan ref는 없다. renderer 재연결 후 재검. |
| 23_순천고_1학기_중간_고2_수학I_유사-q22-solution | LAYOUT_INVENTORY_INCOMPLETE (X-name) | plan 변화 없음. full lint OK. | JS는 q22-problem.svg만 표시한다. solution plan ref는 없다. renderer 재연결 후 재검. |
| 23_강남여고_2학기_중간_고2_수학II_유사-q19-solution | LAYOUT_INVENTORY_INCOMPLETE (curve asymptote/equation) | main plan을 logarithmic-only에서 exp-log-pair로 재작성, full lint OK. | JS에 solution image/solutionPlanRef가 없다. main 재작성은 유지하고 renderer 연결 후 경계·식 라벨 확인. |
| 23_매산중_1학기_기말_중3_유사-q21-solution | LAYOUT_INVENTORY_INCOMPLETE (area) | plan 변화 없음. full lint OK. | JS는 q21-problem.svg와 problemPlanRef만 사용한다. solution plan 미연결. |
| 23_매산중_1학기_기말_중3_유사-q27-solution | LAYOUT_INVENTORY_INCOMPLETE (curve-first-equation) | plan 변화 없음. full lint OK. | JS는 q27 problemPlanRef만 사용한다. solution plan 미연결. |
| 23_순여중_2학기_기말_중3_유사-q10-problem | COMPOSITE_PANEL_NOT_COMPOSED (aB-label) | 수정 plan shallow/full OK. | JS는 legacy caption-only plan ref를 가리킴. renderer가 정본 plan으로 연결하고 학생 화면에서 라벨 자리를 재확인. |
| 23_순여중_2학기_기말_중3_유사-q6-solution | LAYOUT_INVENTORY_INCOMPLETE (xmark-label) | plan 변화 없음. full lint OK. | JS는 q06-problem.svg와 problemPlanRef만 사용한다. solution plan 미연결. |

## 게시 보류 3건

| 문항 키 | 원장 사유 | 처리 |
| --- | --- | --- |
| 23_순천고_1학기_중간_고2_수학I_유사-q21-problem | CLEAR_SOLUTION_CLUE | 현행 JS에는 problemPlanRef가 없고 q21-solution.svg/solutionPlanRef만 연결되어 있다. plan title·대체 설명에서 정규화 예시·답 미표시 메타는 제거했지만, 실제 problem link와 final:imageCaption이 어느 슬롯에 표시되는지는 renderer가 대조해야 한다. |
| 23_금당중_2학기_기말_중2_유사-q18-solution | STUDENT_LANGUAGE_FAILED | 현행 JS에는 image/solutionPlanRef가 없다. 해설 plan의 실제 학생 언어 연결·검수는 renderer에 남김. |
| 23_연향중_2학기_기말_중2_유사-q19-solution | STUDENT_LANGUAGE_FAILED | 현행 JS는 q19-problem.svg만 사용하고 solutionPlanRef가 없다. 해설 plan은 renderer 연결 후 실제 언어를 확인. |