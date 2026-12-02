# SVG 배치 17 플랜 수리 기록

- 작업일: 2026-12-02
- 작업 시작 기준 main SHA: 5c26cd8dc5cc3e28aacb2f5ec7b4b83b216c3937
- lint 기준 최신 main SHA: b5ada617b054e20db56538fd7bbf63183af2df7c
- 시작 handoff SHA: 01fa7d2a209d4d7a84aedf4e4cd1e6652b155799
- 렌더 기준 SHA: 652a0279256cff2a2283e2f76a7a12413f704e06
- 공식 검사: `archive/tools/geometry-equation/ops/claude-batch/plan-lint.cjs` (최신 main b5ada617)
- 최신 main 기존 21개 plan: shallow 21/21 OK, full 21/21 OK, FAIL 0, SKIP 0
- 수정 plan 2개: shallow 2/2 OK, full 2/2 OK, FAIL 0, SKIP 0
- main 5c26cd8→b5ada617의 Palma M2 2final 병합에는 이 배치의 plan·JS·엔진·AUTHOR_GUIDE 변경이 없다.
- Chromium 렌더·PNG·학생 화면·JS 연결: NOT_RUN (렌더 담당 범위)

## 플랜 수정 2건

| 문항 키 | Plan 경로 | 수정 요약 | shallow | full | 현행 JS 연결 상태 |
| --- | --- | --- | --- | --- | --- |
| 23_금당고_2학기_기말_고1_유사-q18-problem | archive/tools/geometry-equation/production/plans/23_금당고_2학기_기말_고1_유사/q18-problem.plan.json | 풀이 방향을 드러내던 y=2 보조선 언급을 캡션에서 제거. 실제 그림 설명을 검정 실선 f와 검정 점선 g로 고치고, 색 필드를 없애 line style을 각각 SOLID/DASHED로 지정. 계획에 y=2 보조선이나 교점은 추가하지 않음. | OK | OK | 이 plan 경로는 handoff에 없어 최신 main의 정본을 추가·수정했다. 현행 JS problemPlanRef는 legacy `_plans/q18-problem.plan.json`의 UNSUPPORTED placeholder를 가리켜, renderer가 정본 plan으로 연결해야 함. |
| 23_팔마고_1학기_기말_고2_수학I_유사-q20-solution | archive/tools/geometry-equation/production/plans/23_팔마고_1학기_기말_고2_수학I_유사/q20-solution.plan.json | 최신 main의 factRole 변경을 보존하고, BC 전체 8은 위쪽 BAR 치수선, 부분 BD=6과 DC=2는 아래쪽의 별도 BAR 치수선으로 분리. 각 치수선을 끝점에 연결해 전체 길이와 부분 길이의 소속을 구분. | OK | OK | 이 plan 경로는 handoff에 없어 최신 main의 정본을 추가·수정했다. 현행 JS는 q20-problem.svg만 연결하며 solutionPlanRef가 없어, renderer가 해설 plan 연결 후 실제 표시를 확인해야 함. |

## 이전 렌더 실패 17건의 현재 상태

최신 main plan-lint는 21개 모두 통과했다. 아래 실패들은 render 기준 SHA 652a027의 결과다. 현재 JS에서 해당 해설 plan을 가리키는 solutionPlanRef가 없는 경우에는 plan-only로 화면 합격을 주장하지 않고 renderer 재연결·재렌더 보류로 기록했다.

| 문항 키 | 당시 렌더 오류 | 현재 main plan 상태 | 현행 JS의 실패 plan 연결 | 남은 조치 |
| --- | --- | --- | --- | --- |
| 23_강남여고_2학기_기말_고1_유사-q19-solution | LAYOUT_INVENTORY_INCOMPLETE (tick-y-4-label) | full lint OK | JS는 q19 problemPlanRef만 있고 solution plan ref는 없음. | 해설 plan 미연결. renderer가 해설 SVG 연결 후 확인. |
| 23_강남여고_2학기_기말_고1_유사-q24-solution | LAYOUT_INVENTORY_INCOMPLETE (tick-y-1-label) | full lint OK | JS는 q24 problemPlanRef만 있고 solution plan ref는 없음. | 해설 plan 미연결. renderer 확인. |
| 23_금당고_2학기_기말_고1_유사-q8-solution | LAYOUT_INVENTORY_INCOMPLETE (overlay-segment-PQ-length) | full lint OK | JS는 q08 problemPlanRef만 있고 solution plan ref는 없음. | 해설 plan 미연결. renderer 확인. |
| 23_금당고_2학기_기말_고1_유사-q11-solution | LAYOUT_INVENTORY_INCOMPLETE (tick-x-2-label) | full lint OK | JS는 q11 problemPlanRef만 있고 solution plan ref는 없음. | 해설 plan 미연결. renderer 확인. |
| 23_금당고_2학기_기말_고1_유사-q13-solution | LAYOUT_INVENTORY_INCOMPLETE (tick-y-2-label) | full lint OK | JS는 q13 problemPlanRef만 있고 solution plan ref는 없음. | 해설 plan 미연결. renderer 확인. |
| 23_금당고_2학기_기말_고1_유사-q20-solution | LAYOUT_INVENTORY_INCOMPLETE (B-name, tick-x--3, tick-x--4, tick-y-2, curve-root-start-coordinates) | full lint OK | JS는 q20 problemPlanRef만 있고 solution plan ref는 없음. | 해설 plan 미연결. renderer 확인. |
| 23_매산여고_2학기_기말_고1_유사-q6-solution | WORKER_TIMEOUT | full lint OK | JS는 q06 problemPlanRef만 있고 solution plan ref는 없음. | 과거 worker timeout을 최신 렌더로 재확인. |
| 23_매산여고_2학기_기말_고1_유사-q18-solution | LAYOUT_INVENTORY_INCOMPLETE (tick-y--3, tick-y-3) | full lint OK | JS는 q18 problemPlanRef만 있고 solution plan ref는 없음. | 해설 plan 미연결. renderer 확인. |
| 23_매산여고_2학기_기말_고1_유사-q22-solution | LAYOUT_INVENTORY_INCOMPLETE (tick-y-0.5) | full lint OK | JS는 q22 problemPlanRef만 있고 solution plan ref는 없음. | 해설 plan 미연결. renderer 확인. |
| 23_복성고_1학기_기말_고2_수학I_유사-q18-solution | LAYOUT_INVENTORY_INCOMPLETE (tick-y-0.25) | main에서 sourceQuote만 추가, full lint OK | JS에 image·solutionPlanRef가 없음. | 현행 화면 미연결. renderer 필요 시 연결 후 확인. |
| 23_제일고_1학기_기말_고2_수학I_유사-q9-solution | NON_CANONICAL_NUMBER | main에서 source mapping·sourceQuote 보강, full lint OK | JS에 image·solutionPlanRef가 없음. | 현행 화면 미연결. renderer 필요 시 연결 후 확인. |
| 23_강남여고_1학기_중간_고2_수학I_유사-q10-solution | NUMBER_LINE_LABEL_TOO_LARGE | full lint OK | JS에 image·solutionPlanRef가 없음. | 현행 화면 미연결. renderer 필요 시 연결 후 확인. |
| 23_금당고_1학기_중간_고2_수학I_유사-q6-solution | LAYOUT_INVENTORY_INCOMPLETE (tick-x--1) | main에서 sourceQuote 추가, full lint OK | JS에 image·solutionPlanRef가 없음. | 현행 화면 미연결. renderer 필요 시 연결 후 확인. |
| 23_금당고_1학기_중간_고2_수학I_유사-q13-solution | LAYOUT_INVENTORY_INCOMPLETE (tick-x-3) | main에서 sourceQuote 추가, full lint OK | JS는 q13-problem.svg만 표시하고 solution plan ref는 없음. | 해설 plan 미연결. renderer 확인. |
| 23_금당고_1학기_중간_고2_수학I_유사-q14-solution | TICK_LABEL_OWNER_LEADER_END_MISMATCH | main에서 sourceQuote 추가, full lint OK | JS에 image·solutionPlanRef가 없음. | 현행 화면 미연결. renderer 필요 시 연결 후 확인. |
| 23_금당고_1학기_중간_고2_수학I_유사-q17-solution | LAYOUT_INVENTORY_INCOMPLETE (tick-y-5, tick-y-6) | main에서 sourceQuote 추가, full lint OK | JS에 image·solutionPlanRef가 없음. | 현행 화면 미연결. renderer 필요 시 연결 후 확인. |
| 23_금당고_1학기_중간_고2_수학I_유사-q19-solution | LAYOUT_INVENTORY_INCOMPLETE (log-domain-boundary-label, reference-value) | main에서 logarithmic-only에서 exp-log-pair로 재작성, full lint OK | JS에 image·solutionPlanRef가 없음. | main의 정본 재작성은 유지. renderer 연결 후 재렌더해 경계·기준값 라벨을 확인. |

## 게시 보류 4건

| 문항 키 | 원장 사유 | 처리 |
| --- | --- | --- |
| 23_금당고_2학기_기말_고1_유사-q18-problem | 색상 설명과 SVG 불일치, 캡션이 풀이용 y=2 보조선을 언급 | 검정 실선·점선으로 plan style과 대체 설명을 맞추고 y=2 언급을 제거. JS의 legacy placeholder를 새 정본으로 바꾸는 연결은 renderer 범위. |
| 23_강남여고_1학기_기말_고2_수학I_유사-q6-problem | sin(A+C)를 sin A + sin C로 읽히는 대체 설명 | main의 plan이 예각·둔각 두 경우를 그리는 composite로 이미 교체되고, 문구도 `sin(A+C)=1/5`로 명확하다. 추가 plan 수정은 하지 않음. 현행 JS 연결은 renderer 확인. |
| 23_금당고_1학기_기말_고2_수학I_유사-q3-problem | STUDENT_LANGUAGE_FAILED | 현재 JS는 q03-solution.svg만 쓰고 problemPlanRef가 없다. 문제 plan의 현행 학생 화면 연결·언어 검수는 renderer에 남김. |
| 23_팔마고_1학기_기말_고2_수학I_유사-q20-solution | BC=8 전체 길이와 BD=6 부분 길이의 귀속 혼동 | 전체와 두 부분의 BAR 치수선을 서로 다른 쪽에 분리. JS는 q20-problem.svg를 사용하고 해설 plan ref가 없어 renderer의 연결·화면 확인이 필요. |