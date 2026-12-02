# SVG batch 20 plan repairs

## 기준과 범위

- lint 기준 `origin/main`: `3bd8641eddb07faec5ec7f278679faf6762418c1`.
- 작업 시작 시 handoff head: `f953e01b17a985d1c34b26de1dae91e6bd5ec93f`.
- batch 문서, 현행 JS, plan을 대조하고 입체·평면도형 capability의 실제 계약을 최신 `AUTHOR_GUIDE.md`에서 확인했다.
- plan 수정 8건: 당시 렌더 실패 2건과 게시 보류 6건. JS 연결과 SVG 렌더·실물 검수는 renderer 후속이며 `NOT_RUN`이다.

## 수정 및 공식 plan-lint

기준 main의 `archive/tools/geometry-equation/ops/claude-batch/plan-lint.cjs`를 사용했다. 아래 8개 plan은 최종 shallow와 full에서 각각 `OK 8/8`, `FAIL 0`, `SKIP 0`, 종료 코드 0이다.

| 문항 키 | plan 경로 | 수정 요약 | shallow | full |
| --- | --- | --- | --- | --- |
| `23_연향중_2학기_중간_중3_유사-q14-solution` | `archive/tools/geometry-equation/production/plans/23_연향중_2학기_중간_중3_유사/q14-solution.plan.json` | OH 치수선에 `line: 2`, `side: RIGHT`를 줘 좁은 합성 패널에서 라벨을 옮겼다. 대체 설명에 AH=3√2 cm와 OH=3√6 cm를 명시했다. | OK | OK |
| `23_연향중_2학기_중간_중3_유사-q21-solution` | `archive/tools/geometry-equation/production/plans/23_연향중_2학기_중간_중3_유사/q21-solution.plan.json` | 눈높이 GH 라벨을 `1.5 m`에서 `1.5`로 줄여 공간을 확보했다. 캡션·대체 설명에 m 단위를 남겼다. | OK | OK |
| `23_동산중_2학기_중간_중3_유사-q5-problem` | `archive/tools/geometry-equation/production/plans/23_동산중_2학기_중간_중3_유사/q05-problem.plan.json` | 대체 설명에 위로 열린 포물선과 주어진 x절편 (1,0), (3,0), y절편 (0,6)을 정확히 적었다. 묻는 합은 쓰지 않았다. | OK | OK |
| `23_동산중_2학기_중간_중3_유사-q13-problem` | `archive/tools/geometry-equation/production/plans/23_동산중_2학기_중간_중3_유사/q13-problem.plan.json` | `3` 라벨을 전체 선분 AP 양끝에 걸리는 CURVE 치수로 옮겨 BP 길이로 오인되는 것을 막았다. 대체 설명은 AP=3, 각 x, DP⊥AP를 설명하고 x의 값을 추가하지 않는다. | OK | OK |
| `23_연향중_2학기_중간_중3_유사-q10-problem` | `archive/tools/geometry-equation/production/plans/23_연향중_2학기_중간_중3_유사/q10-problem.plan.json` | 캡션과 대체 설명에서 풀이로 얻는 y절편 4√3을 제거하고, 발문의 60°와 x절편 −4만 남겼다. | OK | OK |
| `23_연향중_2학기_중간_중3_유사-q9-problem` | `archive/tools/geometry-equation/production/plans/23_연향중_2학기_중간_중3_유사/q09-problem.plan.json` | 단편식 캡션·대체 설명을 AB=8, BC=10, ∠B=60°, A에서 BC에 내린 수선의 발 D를 설명하는 완전한 문장으로 고쳤다. | OK | OK |
| `23_연향중_2학기_중간_중3_유사-q9-solution` | `archive/tools/geometry-equation/production/plans/23_연향중_2학기_중간_중3_유사/q09-solution.plan.json` | 캡션·대체 설명을 완전한 문장으로 고쳐 AD=4√3과 AC=2√21이 풀이 그림의 표기임을 명확히 했다. | OK | OK |
| `23_동산중_2학기_중간_중3_유사-q21-solution` | `archive/tools/geometry-equation/production/plans/23_동산중_2학기_중간_중3_유사/q21-solution.plan.json` | 기존 건물 전체 구간을 눈높이에서 나눈 `sGH`·`sHT`로 표시하고 `15tan(50°)` 라벨의 owner를 사선 ET에서 수직 HT로 옮겼다. 대체 설명에서는 숨긴 보조점 이름을 쓰지 않는다. | OK | OK |

첫 검사에서는 동산중 q21 해설의 캡션·대체 설명이 plan에서 숨긴 점 H를 이름으로 불러 `HIDDEN_POINT_NAMED_IN_TEXT:H`로 shallow/full 모두 실패했다(각 7/8 OK, 1 FAIL, 0 SKIP). 학생용 문구에서 숨긴 점 이름을 제거한 뒤 8개 전체를 두 모드로 다시 실행했고 모두 통과했다. 첫 실패는 PASS로 기록하지 않는다.

## 남은 renderer 확인

- 해설 plan `23_연향중_2학기_중간_중3_유사-q14/q21-solution`, `23_연향중_2학기_중간_중3_유사-q9-solution`, `23_동산중_2학기_중간_중3_유사-q21-solution`은 현행 JS에 해당 solutionPlanRef가 없다. 계획과 lint는 정리했지만 학생 화면 링크와 재렌더는 `NOT_RUN`이다.
- q9의 문제·해설 언어 보류는 plan 문구를 고쳤으나 게시 언어 재검은 `NOT_RUN`이다. q13 치수, q14 입체 치수 배치, 양 q21 선분·라벨 귀속도 실제 렌더 확인은 `NOT_RUN`이다.
- 이 plan 수정만으로 기존 공식 렌더 실패·게시 보류를 해제하거나 학생 노출이 완료된 것으로 간주하지 않는다.
