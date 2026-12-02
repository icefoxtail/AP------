# SVG batch 19 plan repairs

## 기준과 범위

- 최종 lint 기준 `origin/main`: `3bd8641eddb07faec5ec7f278679faf6762418c1`. 첫 업로드는 `56c929eb7919937abb48efe5917ec069db703b12` 기준이었다.
- 작업 시작 시 handoff 원격 head: `8757135fb8986f1b1dbd675a4f5127cd2158494f`.
- batch 19의 현행 JS와 plan 경로를 `b5ada617b054e20db56538fd7bbf63183af2df7c`부터 최종 기준 main까지 다시 대조했다. 대상 JS·plan·geometry plan-lint·`AUTHOR_GUIDE.md`의 관련 변경은 없었다.
- plan 수정 12건: 당시 렌더 실패 10건과 게시 보류 2건을 모두 플랜 수준에서 보정했다. 여섯 해설 plan은 현행 JS에 해설 plan 참조가 없어 renderer의 링크·재렌더가 필요하다.

## 수정 및 공식 plan-lint

검사는 기준 main의 `archive/tools/geometry-equation/ops/claude-batch/plan-lint.cjs`를 사용했다. shallow는 `--shallow`, full은 기본 모드로 실행했다. 두 모드 모두 아래 수정 plan 12개에서 `OK 12/12`, `FAIL 0`, `SKIP 0`, 종료 코드 0이다.

| 문항 키 | plan 경로 | 수정 요약 | shallow | full |
| --- | --- | --- | --- | --- |
| `23_순여중_2학기_기말_중3_유사-q10-solution` | `archive/tools/geometry-equation/production/plans/23_순여중_2학기_기말_중3_유사/q10-solution.plan.json` | 첫 복합 패널의 접선·현각 `aB` 라벨을 `LEADER`로 바깥에 배치하도록 했다. | OK | OK |
| `23_연향중_2학기_기말_중3_유사-q17-problem` | `archive/tools/geometry-equation/production/plans/23_연향중_2학기_기말_중3_유사/q17-problem.plan.json` | y축 제목을 `체지방률`로 줄이고 대체 설명에 세로축 단위 `%`와 가로축 단위 `시간`을 유지했다. | OK | OK |
| `23_연향중_2학기_기말_중3_유사-q17-solution` | `archive/tools/geometry-equation/production/plans/23_연향중_2학기_기말_중3_유사/q17-solution.plan.json` | y축 제목을 `체지방률`로 줄이고 대체 설명에 축 단위와 강조된 학생 A를 적었다. | OK | OK |
| `23_연향중_2학기_기말_중3_유사-q18-solution` | `archive/tools/geometry-equation/production/plans/23_연향중_2학기_기말_중3_유사/q18-solution.plan.json` | y축 제목을 `기말`로 줄이고 대체 설명에서 기말고사 수학 점수임을 풀어 썼다. | OK | OK |
| `23_연향중_2학기_기말_중3_유사-q20-problem` | `archive/tools/geometry-equation/production/plans/23_연향중_2학기_기말_중3_유사/q20-problem.plan.json` | y축 제목을 `오른손 악력`으로 줄이고 대체 설명에 양쪽 악력 단위 `kg`를 유지했다. | OK | OK |
| `23_연향중_2학기_기말_중3_유사-q20-solution` | `archive/tools/geometry-equation/production/plans/23_연향중_2학기_기말_중3_유사/q20-solution.plan.json` | y축 제목을 `오른손 악력`으로 줄이고 대체 설명에 양쪽 악력 단위와 같은 악력인 네 점의 강조를 적었다. | OK | OK |
| `23_연향중_2학기_기말_중3_유사-q24-problem` | `archive/tools/geometry-equation/production/plans/23_연향중_2학기_기말_중3_유사/q24-problem.plan.json` | y축 제목을 `수면 시간`으로 줄이고 대체 설명에 두 축의 단위 `(시간)`을 유지했다. | OK | OK |
| `23_연향중_2학기_기말_중3_유사-q24-solution` | `archive/tools/geometry-equation/production/plans/23_연향중_2학기_기말_중3_유사/q24-solution.plan.json` | y축 제목을 `수면 시간`으로 줄이고 대체 설명에 두 축의 단위와 강조된 관계를 적었다. | OK | OK |
| `23_풍덕중_2학기_기말_중3_유사-q7-problem` | `archive/tools/geometry-equation/production/plans/23_풍덕중_2학기_기말_중3_유사/q07-problem.plan.json` | 현 AB의 길이 `6√3`을 `CURVE`, `side: AUTO` 길이 표식으로 바꿔 현 아래의 원 내부 표기를 바깥쪽 빈 공간에 배치하도록 했다. | OK | OK |
| `23_풍덕중_2학기_기말_중3_유사-q7-solution` | `archive/tools/geometry-equation/production/plans/23_풍덕중_2학기_기말_중3_유사/q07-solution.plan.json` | 현 AB의 주어진 길이 표식을 `CURVE`, `side: AUTO`로 바꿔 문제 그림과 같은 치수 귀속을 사용했다. | OK | OK |
| `23_풍덕중_2학기_기말_중3_유사-q22-problem` | `archive/tools/geometry-equation/production/plans/23_풍덕중_2학기_기말_중3_유사/q22-problem.plan.json` | 각 `a`, `b`, `x`의 호를 각각 ring 1·2·3으로 나누고 `LEADER` 배치를 지정했다. 문제 그림에 풀이 관계나 정답 수치는 추가하지 않았다. | OK | OK |
| `23_향림중_2학기_기말_중3_유사-q12-problem` | `archive/tools/geometry-equation/production/plans/23_향림중_2학기_기말_중3_유사/q12-problem.plan.json` | `QP`의 주어진 6 cm 표기를 선분 라벨에서 `ABOVE` BAR 치수로 옮기고, 대체 설명도 QP의 거리로 명시했다. 반지름 6 cm 표기는 유지했다. | OK | OK |

최초 lint 호출 시 잘못 입력된 경로는 경로 확인 단계에서 거절되어 plan 평가가 시작되지 않았다. 이후 배치 표의 canonical plan 경로와 현행 JS 연결 상태를 대조해 수정 대상 12개를 정하고 기준 main에서 공식 shallow/full 검사를 실행했다. 위 결과는 최종 실행만 기록한다.

## 남은 보류

- `23_풍덕중_2학기_기말_중3_유사-q21-problem`: 발문은 원의 AE·BC·CE 접촉만 말하지만 현재 그림은 AB에도 접하는 원을 그린다. 이 추가 접촉 조건 없이는 수평 위치가 정해지지 않는다. plan만 고쳐 조건을 보충할 수 없어 source/figure 대조 보류로 남겼다.
- 해설 plan `23_순여중_2학기_기말_중3_유사-q10-solution`, `23_연향중_2학기_기말_중3_유사-q17/q18/q20/q24-solution`, `23_풍덕중_2학기_기말_중3_유사-q7-solution`: 플랜 수정과 lint는 완료했다. 현행 JS에서 해설 plan 참조를 확인하지 못해 학생 화면 적용과 재렌더는 `NOT_RUN`; 링크 복구와 최신 렌더는 renderer 후속이다.
- 게시 보류 `23_연향중_2학기_기말_중3_유사-q8-solution`, `23_풍덕중_2학기_기말_중3_유사-q3/q9-solution`: `STUDENT_LANGUAGE_FAILED`. 현행 JS에서 해당 해설 plan 연결을 확인하지 못해 plan만으로 해결 가능한 수정은 하지 않았다. 이 작업에서의 lint는 `NOT_RUN`이다.
- 수정한 6건 모두 공식 SVG 렌더, 화면 연결, 독립 실물 검수는 `NOT_RUN`이며 렌더 성공·게시 승인으로 간주하지 않는다.
