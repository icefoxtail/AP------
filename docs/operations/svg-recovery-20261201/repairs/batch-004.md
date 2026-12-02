# SVG batch 004 plan repairs

- 배치 장부: `docs/operations/svg-recovery-20261201/batch-004.md` (원문 유지).
- 기준 main SHA: `cd7c1952a32cb929fe434e184de450bfe954c8ff`.
- 이 배치 시작 시 원격 handoff 브랜치 SHA: `7a501f06ae1e344df77aacafbe77cf40fe4f0307`.
- 배치 13건 검토: plan-only 수정 8건, 이유를 다시 확인한 변경 없는 항목 5건. 원격 batch-004 수리 기록은 없었고, 수정 대상 plan은 현재 main과 같은 버전이었다.
- 최신 main 공식 linter/엔진: `archive/tools/geometry-equation/ops/claude-batch/plan-lint.cjs` (위 baseline). 최종 shallow 8/8 OK (exit 0), 최종 full 8/8 OK (exit 0).
- 시도 이력: 첫 shallow는 7 OK / 1 FAIL (`SOLID_MARK_GROUP_AMBIGUOUS:an2`)이었다. 미지각 y°에 같은 대응각 호 표식을 두지 않고 각 값을 캡션/대체 텍스트에서 구분한 뒤, 최종 shallow/full 모두 8/8 OK다.
- Chromium 렌더, 학생용 화면 확인, 시험지 JS 자산 연결: `NOT_RUN` (렌더 담당 범위). plan-lint는 최종 화면 배치를 보증하지 않는다.

## 수정한 plan

| 문항 키 | Plan 경로 | 수정 요약 | shallow | full | 남은 일 |
| --- | --- | --- | --- | --- | --- |
| `26_왕의중_2학기_중간_중2_유사-q13-solution` | `archive/tools/geometry-equation/production/plans/26_왕의중_2학기_중간_중2_유사/q13-solution.plan.json` | 대각선 교점 O와 겹친 평행사변형 전체 넓이 텍스트를 제거했다. 캡션의 26cm² 및 △AOD=13/2cm²는 유지했다. | OK | OK | 최종 SVG 배치·화면 확인은 렌더 담당. |
| `26_왕의중_2학기_중간_중2_유사-q15-solution` | `archive/tools/geometry-equation/production/plans/26_왕의중_2학기_중간_중2_유사/q15-solution.plan.json` | 작은 △ABC 안에 들어가지 않던 “27 cm²” 표기를 “27”로 줄였다. 캡션에 단위와 DEF의 넓이 75cm²를 남겼다. | OK | OK | 최종 SVG 배치·화면 확인은 렌더 담당. |
| `26_팔마중_2학기_중간_중2_유사-q4-solution` | `archive/tools/geometry-equation/production/plans/26_팔마중_2학기_중간_중2_유사/q04-solution.plan.json` | BD 대각선 위에서 겹친 solvedArea 표기를 제거했다. 해설 캡션에는 BCDO의 넓이 14를 보존했다. | OK | OK | 최종 SVG 배치·화면 확인은 렌더 담당. |
| `26_왕운중_2학기_중간_중2_유사-q3-problem` | `archive/tools/geometry-equation/production/plans/26_왕운중_2학기_중간_중2_유사/q03-problem.plan.json` | 124°인 ∠EOD의 호/라벨 ring을 3으로 키워 E 근처의 ∠OEF=24° 표식과 분리했다. | OK | OK | 최종 SVG 배치·화면 확인은 렌더 담당. |
| `26_왕의중_2학기_중간_중2_유사-q11-problem` | `archive/tools/geometry-equation/production/plans/26_왕의중_2학기_중간_중2_유사/q11-problem.plan.json` | AC 전체 길이 6x 라벨을 대각선 중점 O 대신 시작점 A 쪽에 배치했다. OB=4x−3과 AC=6x 조건은 그대로다. | OK | OK | 최종 SVG 배치·화면 확인은 렌더 담당. |
| `26_왕의중_2학기_중간_중2_유사-q16-problem` | `archive/tools/geometry-equation/production/plans/26_왕의중_2학기_중간_중2_유사/q16-problem.plan.json` | 62°와 y°에 붙은 같은 대응각 호 표식을 제거하고, 캡션/대체 텍스트에는 주어진 VAC=62°와 미지 V′A′C′=y°를 따로 적었다. y의 값은 표시하지 않는다. | OK | OK | 최종 SVG 배치·화면 확인은 렌더 담당. |
| `26_팔마중_2학기_중간_중2_유사-q22-problem` | `archive/tools/geometry-equation/production/plans/26_팔마중_2학기_중간_중2_유사/q22-problem.plan.json` | 정삼각형 결론을 직접 표시하던 AB=BC=CA 눈금과 캡션/대체 텍스트의 “정삼각형” 표현을 제거했다. 문제에서 준 외심·내심 조건 및 OA,OB,OC 선분은 남겼다. | OK | OK | 최종 SVG 배치·화면 확인은 렌더 담당. |
| `26_팔마중_2학기_중간_중2_유사-q23-problem` | `archive/tools/geometry-equation/production/plans/26_팔마중_2학기_중간_중2_유사/q23-problem.plan.json` | 결론인 OA=OC, OE=OF 등식 눈금을 제거하고, 문제에서 준 BE=DF만 표시했다. 캡션/대체 텍스트도 주어진 도형 관계만 설명한다. | OK | OK | 최종 SVG 배치·화면 확인은 렌더 담당. |

## 수정 없이 보류하거나 재검토한 항목

| 문항 키 | Plan 경로 | 상태와 근거 | plan-lint |
| --- | --- | --- | --- |
| `26_팔마중_2학기_중간_중2_유사-q20-problem` | `archive/tools/geometry-equation/production/plans/26_팔마중_2학기_중간_중2_유사/q20-problem.plan.json` | **HOLD**: POLICY_PROVENANCE_MISMATCH / COMPOSITE_PANEL_SVG_MISMATCH는 캡처·출처 연결 문제다. 현재 plan의 원뿔 수면·TD:DB=4:2는 발문과 맞고 값·라벨 배치 오류가 아니다. | NOT_RUN |
| `26_팔마중_2학기_중간_중2_유사-q1-problem` | `archive/tools/geometry-equation/production/plans/26_팔마중_2학기_중간_중2_유사/q01-problem.plan.json` | **REVIEWED—NO PLAN CHANGE**: 현재 main JS는 AB:BC=1:2라고 하고, plan도 AB에 a, BC에 2a를 표시한다. 과거의 AM/BN 라벨 불일치는 현재 JS·plan에서 재현되지 않는다. | NOT_RUN (unchanged) |
| `26_왕의중_2학기_중간_중2_유사-q21-problem` | `archive/tools/geometry-equation/production/plans/26_왕의중_2학기_중간_중2_유사/q21-problem.plan.json` | **HOLD**: 현재 원문 수치 자체가 서로 맞지 않는다. D가 AB 위이면 ∠BDC=110°, 삼각형 BDC에서 BC=BD·sin110°/sin35°≈11.47cm이므로 발문의 BC=11cm와 모순된다. 어느 원문 값을 고칠지 선택하지 않고 plan을 유지한다. | NOT_RUN |
| `26_왕의중_2학기_중간_중2_유사-q21-solution` | `archive/tools/geometry-equation/production/plans/26_왕의중_2학기_중간_중2_유사/q21-solution.plan.json` | **HOLD**: STUDENT_LANGUAGE_FAILED만 있고 실패한 SVG 문구·요소가 제공되지 않았다. 현재 JS 해설은 한국어 수식 풀이지만, 구체적인 화면 진단 없이 바꿀 plan 필드가 확인되지 않는다. | NOT_RUN |
| `26_삼산중_1학기_기말_중3_유사-q19-solution` | `archive/tools/geometry-equation/production/plans/26_삼산중_1학기_기말_중3_유사/q19-solution.plan.json` | **HOLD**: STUDENT_LANGUAGE_FAILED만 있고 실패한 SVG 문구·요소가 제공되지 않았다. 현재 JS는 q19-problem.svg 자산을 연결하며 plan-only로 교정할 텍스트 진단이 없다. | NOT_RUN |

## 검토 범위

현재 main 시험지 JS·plan과 실제 `AUTHOR_GUIDE.md`의 angle ring, segment labelAt, planeMarks, 입체 각 표식을 대조했다. 문제 그림은 구하는 값이나 해설에서 도출하는 등식 표식을 추가하지 않았다. 출처/원문 내용 오류와 구체 진단이 없는 학생 언어 실패는 plan만으로 조정하지 않았다. 기준 main SHA는 lint 시점 값이다. 푸시 직전에 main/handoff 최신 상태를 다시 fetch하고 fast-forward만 사용한다.
