# SVG batch 19 plan repairs

## 기준과 범위

- 기준 `origin/main`: `56c929eb7919937abb48efe5917ec069db703b12`.
- 작업 시작 시 handoff 원격 head: `8757135fb8986f1b1dbd675a4f5127cd2158494f`.
- 최신 main을 확인했다. `b5ada617b054e20db56538fd7bbf63183af2df7c` 이후 이 배치 대상 JS·plan·geometry plan-lint·`AUTHOR_GUIDE.md` 변경은 없었다.
- plan 수정 6건: 당시 렌더 실패 4건과 게시 보류 2건. JS 연결, 엔진, 렌더·실물 검수는 이 작업 범위가 아니며 모두 `NOT_RUN`이다.

## 수정 및 공식 plan-lint

검사는 기준 main의 `archive/tools/geometry-equation/ops/claude-batch/plan-lint.cjs`를 사용했다. shallow는 `--shallow`, full은 기본 모드로 실행했다. 두 모드 모두 아래 수정 plan 6개에서 `OK 6/6`, `FAIL 0`, `SKIP 0`, 종료 코드 0이다.

| 문항 키 | plan 경로 | 수정 요약 | shallow | full |
| --- | --- | --- | --- | --- |
| `23_연향중_2학기_기말_중3_유사-q17-problem` | `archive/tools/geometry-equation/production/plans/23_연향중_2학기_기말_중3_유사/q17-problem.plan.json` | y축 제목을 `체지방률`로 줄이고 대체 설명에 세로축 단위 `%`와 가로축 단위 `시간`을 유지했다. | OK | OK |
| `23_연향중_2학기_기말_중3_유사-q20-problem` | `archive/tools/geometry-equation/production/plans/23_연향중_2학기_기말_중3_유사/q20-problem.plan.json` | y축 제목을 `오른손 악력`으로 줄이고 대체 설명에 양쪽 악력 단위 `kg`를 유지했다. | OK | OK |
| `23_연향중_2학기_기말_중3_유사-q24-problem` | `archive/tools/geometry-equation/production/plans/23_연향중_2학기_기말_중3_유사/q24-problem.plan.json` | y축 제목을 `수면 시간`으로 줄이고 대체 설명에 두 축의 단위 `(시간)`을 유지했다. | OK | OK |
| `23_풍덕중_2학기_기말_중3_유사-q7-problem` | `archive/tools/geometry-equation/production/plans/23_풍덕중_2학기_기말_중3_유사/q07-problem.plan.json` | 현 AB의 길이 `6√3`을 `CURVE`, `side: AUTO` 길이 표식으로 바꿔 현 아래의 원 내부 표기를 바깥쪽 빈 공간에 배치하도록 했다. | OK | OK |
| `23_풍덕중_2학기_기말_중3_유사-q22-problem` | `archive/tools/geometry-equation/production/plans/23_풍덕중_2학기_기말_중3_유사/q22-problem.plan.json` | 각 `a`, `b`, `x`의 호를 각각 ring 1·2·3으로 나누고 `LEADER` 배치를 지정했다. 문제 그림에 풀이 관계나 정답 수치는 추가하지 않았다. | OK | OK |
| `23_향림중_2학기_기말_중3_유사-q12-problem` | `archive/tools/geometry-equation/production/plans/23_향림중_2학기_기말_중3_유사/q12-problem.plan.json` | `QP`의 주어진 6 cm 표기를 선분 라벨에서 `ABOVE` BAR 치수로 옮기고, 대체 설명도 QP의 거리로 명시했다. 반지름 6 cm 표기는 유지했다. | OK | OK |

최초 lint 호출 시 잘못 입력된 경로는 경로 확인 단계에서 거절되어 plan 평가가 시작되지 않았다. JS의 현행 `problemPlanRef`에서 정확한 파일을 다시 찾아 공식 shallow/full 검사를 실행했으며, 위 결과는 그 최종 실행만을 기록한다.

## 남은 보류

- `23_풍덕중_2학기_기말_중3_유사-q21-problem`: 발문은 원의 AE·BC·CE 접촉만 말하지만 현재 그림은 AB에도 접하는 원을 그린다. 이 추가 접촉 조건 없이는 수평 위치가 정해지지 않는다. plan만 고쳐 조건을 보충할 수 없어 source/figure 대조 보류로 남겼다.
- 해설 렌더 실패 `23_순여중_2학기_기말_중3_유사-q10-solution`, `23_연향중_2학기_기말_중3_유사-q17/q18/q20/q24-solution`, `23_풍덕중_2학기_기말_중3_유사-q7-solution`: 현행 JS에서 해당 해설 plan 연결을 확인하지 못했다. 링크 복구와 최신 엔진 재렌더는 렌더 담당 후속이다. 이 미연결 해설 plan은 수정하지 않았고 이 작업에서의 lint는 `NOT_RUN`이다.
- 게시 보류 `23_연향중_2학기_기말_중3_유사-q8-solution`, `23_풍덕중_2학기_기말_중3_유사-q3/q9-solution`: `STUDENT_LANGUAGE_FAILED`. 현행 JS에서 해당 해설 plan 연결을 확인하지 못해 plan만으로 해결 가능한 수정은 하지 않았다. 이 작업에서의 lint는 `NOT_RUN`이다.
- 수정한 6건 모두 공식 SVG 렌더, 화면 연결, 독립 실물 검수는 `NOT_RUN`이며 렌더 성공·게시 승인으로 간주하지 않는다.
