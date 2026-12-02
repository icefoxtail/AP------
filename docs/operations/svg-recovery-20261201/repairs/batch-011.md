# SVG 배치 11 플랜 수리 기록

- 작업일: 2026-12-02
- 기준 main SHA: `782bace224e499ceec64d1b4107c866666e772a1`
- 시작 handoff SHA: `a32a77d16e5340a6eeb50d207edf6f936bc3a28d`
- 공식 검사: `archive/tools/geometry-equation/ops/claude-batch/plan-lint.cjs` (기준 main `782bace`)
- 최종 shallow: **20/20 OK, FAIL 0, SKIP 0, 종료 코드 0**
- 최종 full: **20/20 OK, FAIL 0, SKIP 0, 종료 코드 0**
- full 폰트: lock 고정 `NotoSansKR.ttf`, SHA-256 `194018e6b2b293a7964f037b25c0249ce1418bc9ab3c971060a03aa57861e252`
- 렌더·PNG·학생 화면·시험지 JS 연결: `NOT_RUN` (렌더 담당 범위)
- 엔진 코드 변경: `NOT_RUN` (엔진 담당 범위)

## 검사 이력

첫 full은 격리 lint 환경에 lock 폰트가 없어 의존성 오류로 실패했다. 공식 `production/setup-spikes.mjs`로 잠금 의존성을 복원한 뒤 full은 문제 그림 q18의 읽을 수 있는 값 부재를 찾아냈다. 파생 좌표 표식을 숨긴 상태를 유지하면서 허용되는 x축 기준 눈금 −1을 추가했다. 0 눈금은 공식 lint에서 허용되지 않아 사용하지 않았다. 최신 main의 공식 linter로 최종 shallow/full을 다시 실행해 모두 통과했다. 최초 환경 실패와 중간 수정 실패는 최종 PASS로 대체하지 않고 이력으로 남긴다.

## 플랜 수정 20건

| 문항 키 | Plan 경로 | 수정 요약 | shallow | full |
| --- | --- | --- | --- | --- |
| `25_풍덕중_2학기_중간_중3_유사-q17-solution` | `archive/tools/geometry-equation/production/plans/25_풍덕중_2학기_중간_중3_유사/q17-solution.plan.json` | 같은 각에 중복으로 얹던 62° 표식을 제거하고 B각 라벨을 `x`에서 풀이 결론 62°로 바꿈. | OK | OK |
| `24_연향중_2학기_기말_중3_기출-q5-problem` | `archive/tools/geometry-equation/production/plans/24_연향중_2학기_기말_중3_기출/q05-problem.plan.json` | 짧은 CD의 1cm 라벨을 `labelAt: END`에 배치해 중점 D의 라벨 혼잡을 피하도록 조정. | OK | OK |
| `24_왕운중_2학기_기말_중3_수학-q1-problem` | `archive/tools/geometry-equation/production/plans/24_왕운중_2학기_기말_중3_수학/q01-problem.plan.json` | 주어진 cos35° 값 라벨의 우선 방향을 SE로 옮김. 이전 렌더 보고의 자동 점 이름 `A-name`은 작성자 방향 필드가 AUTHOR_GUIDE에 없어 재렌더 전 미해결 가능 항목으로 남김. | OK | OK |
| `24_금당고_1학기_중간_고1_유사-q19-solution` | `archive/tools/geometry-equation/production/plans/24_금당고_1학기_중간_고1_유사/q19-solution.plan.json` | 교점 Q의 불필요하게 긴 좌표 라벨을 제거하고 점·가이드와 풀이에 필요한 x좌표 설명을 유지. | OK | OK |
| `24_순천고_1학기_중간_고1_유사-q23-solution` | `archive/tools/geometry-equation/production/plans/24_순천고_1학기_중간_고1_유사/q23-solution.plan.json` | 수직선 점 M의 초과 높이 라벨을 숨기고 정확한 최대 높이와 넓이는 caption·대체 설명에 보존. | OK | OK |
| `24_순천여고_1학기_중간_고1_유사-q3-solution` | `archive/tools/geometry-equation/production/plans/24_순천여고_1학기_중간_고1_유사/q03-solution.plan.json` | 저장된 풀이에서 사용하지 않는 포물선 꼭짓점 V와 그 좌표 패널을 제거하고 접점 T만 남김. | OK | OK |
| `24_여수고_1학기_중간_고1_유사-q20-problem` | `archive/tools/geometry-equation/production/plans/24_여수고_1학기_중간_고1_유사/q20-problem.plan.json` | 겹치던 두 기울기 이름의 우선 방향을 AC=W, BC=E로 나눠 배치. 기울기 값은 모두 보존. | OK | OK |
| `24_강남여고_2학기_기말_고1_유사-q16-problem` | `archive/tools/geometry-equation/production/plans/24_강남여고_2학기_기말_고1_유사/q16-problem.plan.json` | 수평선 자체에 이미 `y=4` 라벨이 있어 중복되던 y축 눈금 4 제거. | OK | OK |
| `24_강남여고_2학기_기말_고1_유사-q16-solution` | `archive/tools/geometry-equation/production/plans/24_강남여고_2학기_기말_고1_유사/q16-solution.plan.json` | 중복 y=4 눈금 제거, sourceConditions는 수평선과 풀이 설명을 가리키도록 정리. | OK | OK |
| `24_금당고_2학기_기말_고1_유사-q18-solution` | `archive/tools/geometry-equation/production/plans/24_금당고_2학기_기말_고1_유사/q18-solution.plan.json` | 제곱근 곡선의 자동 시작 좌표 라벨만 숨기고 교점 A와 정확한 좌표 설명을 유지. | OK | OK |
| `24_매산여고_2학기_기말_고1_유사-q7-solution` | `archive/tools/geometry-equation/production/plans/24_매산여고_2학기_기말_고1_유사/q07-solution.plan.json` | 곡선과 y=3 선에서 읽히는 중복 y축 눈금 1·3을 제거하고 y=5 및 교점 개수 설명을 유지. | OK | OK |
| `24_매산여고_2학기_기말_고1_유사-q16-solution` | `archive/tools/geometry-equation/production/plans/24_매산여고_2학기_기말_고1_유사/q16-solution.plan.json` | 제곱근 정의역 경계 5/2 눈금만 제거. x=2,4와 caption의 정확한 구간 경계는 유지. | OK | OK |
| `24_매산여고_2학기_기말_고1_유사-q18-solution` | `archive/tools/geometry-equation/production/plans/24_매산여고_2학기_기말_고1_유사/q18-solution.plan.json` | 시작점·접점과 중복되는 x=−5,5/4 눈금을 제거하고 점, x=1·y=1/2 및 caption의 경계 좌표를 유지. | OK | OK |
| `24_효천고_2학기_기말_고1_수학_유사-q7-solution` | `archive/tools/geometry-equation/production/plans/24_효천고_2학기_기말_고1_수학_유사/q07-solution.plan.json` | y절편 점 (0,3)과 중복되는 y=3 눈금 제거. 끝점 높이 2 눈금은 유지. | OK | OK |
| `24_효천고_2학기_기말_고1_수학_유사-q14-solution` | `archive/tools/geometry-equation/production/plans/24_효천고_2학기_기말_고1_수학_유사/q14-solution.plan.json` | 비교선에 이미 쓰인 y=2,3 식 라벨과 중복되는 축 눈금을 제거. | OK | OK |
| `25_풍덕중_2학기_중간_중3_유사-q10-problem` | `archive/tools/geometry-equation/production/plans/25_풍덕중_2학기_중간_중3_유사/q10-problem.plan.json` | 대체 설명에 직각이 B, 빗변 AC=100, BC=42.26, 구하는 x가 A의 각임을 명시. x의 답은 넣지 않음. | OK | OK |
| `25_풍덕중_2학기_중간_중3_유사-q11-problem` | `archive/tools/geometry-equation/production/plans/25_풍덕중_2학기_중간_중3_유사/q11-problem.plan.json` | 대체 설명에 좌표축, 양의 x축 기준 60° 방향, y절편 위치 (0,−3)을 넣고 직선 방정식은 숨김. | OK | OK |
| `25_풍덕중_2학기_중간_중3_유사-q23-problem` | `archive/tools/geometry-equation/production/plans/25_풍덕중_2학기_중간_중3_유사/q23-problem.plan.json` | 대체 설명에 ABCD·대각선 AC·직각 B·주어진 두 길이와 두 각을 표시하고 넓이 답은 넣지 않음. | OK | OK |
| `24_순천여고_1학기_중간_고1_유사-q18-problem` | `archive/tools/geometry-equation/production/plans/24_순천여고_1학기_중간_고1_유사/q18-problem.plan.json` | L,V,R을 `marker: NONE`으로 바꿔 문제 그림에서 근·꼭짓점 좌표를 제거하고 대체 설명도 좌표를 말하지 않도록 수정. 읽을 수 있는 비결론 기준값으로 x축 −1 눈금을 추가. | OK | OK |
| `24_효천고_2학기_기말_고1_수학_유사-q22-problem` | `archive/tools/geometry-equation/production/plans/24_효천고_2학기_기말_고1_수학_유사/q22-problem.plan.json` | 중심·둘레 오각형을 서로 비슷한 배율 구조에서 비대칭 중첩 오각형으로 바꿔 A–E의 다섯 볼록 사변형이 각기 다른 모양이 되게 함. F–A~E 및 둘레 고리의 15개 변을 보존하고 내부 작도점 이름은 숨김. 좌표에서 다섯 셀의 볼록성과 서로 다른 변 길이 조합을 확인. | OK | OK |

## 남은 사유와 담당 구분

- `24_왕운중_2학기_기말_중3_수학-q1-problem`: 이전 렌더 오류 `A-name`은 자동 `displayPoints` 점 이름의 배치 문제다. 문서화된 `textLabels.anchor`는 자유 텍스트용이며 자동 점 이름 위치를 지정하는 plan 필드는 확인하지 못했다. cos35 라벨 위치는 plan에서 조정했지만 렌더는 `NOT_RUN`이므로 `A-name`을 해결했다고 기록하지 않는다. 재렌더에서 반복되면 `pointNames`의 배치 방향을 작성자가 지정하는 엔진 기능이 필요하다.
- `24_금당고_1학기_기말_고1_기출-q14-problem`: JS가 문제 `q14.png`와 해설 `q14-solution-v2.svg`를 각각 연결한다. 기존 시각/다중 이미지 매핑 문제는 plan만 바꿔도 학생 화면에 반영되지 않으므로 이 배치에서 plan을 복사·수정하지 않고 렌더 담당의 자산 연결 확인으로 넘긴다.
- 20개 plan의 렌더 결과·PNG·학생 화면 가독성 및 JS 연결은 모두 `NOT_RUN`; 다음 렌더 단계에서 확인할 것.
