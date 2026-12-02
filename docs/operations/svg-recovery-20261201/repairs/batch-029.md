# SVG 29배치 플랜 수리 기록

## 기준 및 lint

- 기준 `origin/main`: `8a8012e177006bffcaafa78167486cbd7c53d856` (2026-12-03). 이 main의 실제 `AUTHOR_GUIDE.md`, 공식 plan-lint, 현재 대상 JS와 production plan을 대조했다. 원 렌더 기준 뒤 대상 production plan에 main 선행 수정은 없었다.
- 원 렌더 기준: `652a0279256cff2a2283e2f76a7a12413f704e06`.
- 작업 중 main이 `6d9f42f5f540903a05ebb94fbabd9f822a4cd0e4`에서 `8a8012e177006bffcaafa78167486cbd7c53d856`로 이동했다. 변경은 archive snapshot 등록 두 건이고 batch29 대상 plan·JS, AUTHOR_GUIDE, plan-lint는 바뀌지 않았다. 최신 main으로 체크아웃을 옮기고 검사를 다시 실행했다.
- 수정 파일 22개: canonical production plan 19개와 현행 JS `problemPlanRef` 사본 3개.

### Shallow plan-lint

- 22/22 OK, FAIL 0, SKIP 0, 종료 코드 0 (`origin/main` `8a8012e177006bffcaafa78167486cbd7c53d856`).

### Full plan-lint

- 22/22 OK, FAIL 0, SKIP 0, 종료 코드 0 (같은 main SHA).
- 중간 full 검사에서 q20 problem의 보조 기준선을 숨기자 엔진이 자동 `y` 라벨을 만들어 y축과 중복되어 `DUPLICATE_SEMANTIC_LABEL`을 반환했다. 기준선 이름을 복구한 상태에서 최종 full 검사를 통과시켰다. 그 이름은 문제에 없는 `h(x)`로 보이는 잔여 화면 문제라 엔진 후속 항목에 기록한다.
- Chromium 렌더·PNG/학생 화면·시험지 JS 연결·main 병합: `NOT_RUN` (렌더 담당 범위). lint 통과는 화면 확인이나 게시 hold 해제를 뜻하지 않는다.
- 시험지 JS와 원 `batch-029.md`, 다른 작업자의 파일은 수정하지 않았다.

## 수정한 문항과 canonical plan

| 문항 키 | plan 경로 | 수정 요약 |
| --- | --- | --- |
| `20_풍덕중_2학기_중간_중2_수학-q16-solution` | `archive/tools/geometry-equation/production/plans/20_풍덕중_2학기_중간_중2_수학/q16-solution.plan.json` | 겹치던 세로 치수 두 개를 CURVE로 바꾸고 반대쪽에 배치했다. |
| `20_금당고_1학기_중간_고1_유사-q19-solution` | `archive/tools/geometry-equation/production/plans/20_금당고_1학기_중간_고1_유사/q19-solution.plan.json` | 포물선 꼭짓점 가까이 있던 y=30000 눈금을 제거하고 등간격 y축 눈금 10000·20000만 남겼다. |
| `20_매산여고_1학기_중간_고1_유사-q15-solution` | `archive/tools/geometry-equation/production/plans/20_매산여고_1학기_중간_고1_유사/q15-solution.plan.json` | 29/8 끝점 수식 라벨이 수직선 행 높이를 넘겨, 해설 캡션의 상한은 보존하고 가능한 자연수 1·2·3을 점으로 표시하도록 수직선 구조를 단순화했다. |
| `20_매산여고_1학기_중간_고2_수학I_유사-q20-solution` | `archive/tools/geometry-equation/production/plans/20_매산여고_1학기_중간_고2_수학I_유사/q20-solution.plan.json` | A, B 좌표 라벨과 겹치던 x=4·8, y=4 눈금을 비웠다. |
| `20_제일고_1학기_중간_고2_수학I_유사-q16-solution` | `archive/tools/geometry-equation/production/plans/20_제일고_1학기_중간_고2_수학I_유사/q16-solution.plan.json` | 설명에 필요하지 않고 점선과 겹친 자동 축 눈금을 비웠다. |
| `20_신흥중_2학기_기말_중2_유사-q6-solution` | `archive/tools/geometry-equation/production/plans/20_신흥중_2학기_기말_중2_유사/q06-solution.plan.json` | 좌표를 패널로 고정하는 설정을 제거해 교점 P의 좌표 라벨을 점 가까이 배치할 수 있게 했다. |
| `20_연향중_2학기_기말_중2_유사-q16-solution` | `archive/tools/geometry-equation/production/plans/20_연향중_2학기_기말_중2_유사/q16-solution.plan.json` | 중선 AD의 끝점 이름을 숨기고 G, G′ 이름을 남겨 가까운 수직선 라벨이 겹치지 않게 했다. 행 이름은 중선 AD로 보존했다. |
| `20_왕의중_2학기_중간_중2_유사-q11-solution` | `archive/tools/geometry-equation/production/plans/20_왕의중_2학기_중간_중2_유사/q11-solution.plan.json` | 외심 O와 중심각 라벨 공간을 늘리도록 캔버스를 720×600으로 확장했다. |
| `20_연향중_1학기_기말_중3_유사-q13-solution` | `archive/tools/geometry-equation/production/plans/20_연향중_1학기_기말_중3_유사/q13-solution.plan.json` | 겹치던 긴 포물선 식 라벨을 f(x), g(x)로 줄였다. |
| `20_연향중_2학기_기말_중3_유사-q1-problem` | `archive/tools/geometry-equation/production/plans/20_연향중_2학기_기말_중3_유사/q01-problem.plan.json` | 각 패널 높이를 늘리고 미지 각을 x₁, x₂로 조판해 바깥 지시선으로 배치했다. 문제 그림의 두 구하는 각을 결론으로 표시했다. |
| `20_연향중_2학기_기말_중3_유사-q1-solution` | `archive/tools/geometry-equation/production/plans/20_연향중_2학기_기말_중3_유사/q01-solution.plan.json` | 각 패널 높이를 늘리고 x₁=34° 라벨을 지시선으로 옮겼다. |
| `20_연향중_2학기_기말_중3_유사-q5-solution` | `archive/tools/geometry-equation/production/plans/20_연향중_2학기_기말_중3_유사/q05-solution.plan.json` | 원 안쪽 공간을 먼저 찾도록 ∠Q=20° 라벨을 강제 LEADER에서 AUTO로 바꿨다. |
| `20_이수중_2학기_기말_중3_유사-q12-solution` | `archive/tools/geometry-equation/production/plans/20_이수중_2학기_기말_중3_유사/q12-solution.plan.json` | 캔버스를 키우고 O의 인접한 중심각 120°·100°·140° 라벨을 각 바깥 지시선으로 분리했다. |
| `20_이수중_2학기_기말_중3_유사-q14-solution` | `archive/tools/geometry-equation/production/plans/20_이수중_2학기_기말_중3_유사/q14-solution.plan.json` | 캔버스를 키우고 혼잡한 105°·30° 라벨을 지시선으로 배치했다. |
| `20_신흥중_2학기_중간_중3_유사-q23-solution` | `archive/tools/geometry-equation/production/plans/20_신흥중_2학기_중간_중3_유사/q23-solution.plan.json` | 폭을 넘긴 포물선 식 라벨을 f(x), g(x)로 줄였다. |
| `20_연향중_1학기_기말_중3_유사-q20-problem` | `archive/tools/geometry-equation/production/plans/20_연향중_1학기_기말_중3_유사/q20-problem.plan.json` | 꼭짓점 좌표가 보이지 않도록 내부 필수점을 marker NONE으로 바꾸고, 발문에서 이름 붙인 P·Q만 좌표 없이 표시했다. 문제에 없는 기준선 이름 h(x)는 현재 엔진의 자동 reference-curve 라벨이라 남아 있다. |
| `20_순천고_1학기_중간_고1_유사-q2-problem` | `archive/tools/geometry-equation/production/plans/20_순천고_1학기_중간_고1_유사/q02-problem.plan.json` | 모형의 축척과 숨긴 변 길이를 설명하던 기술 문장을 학생용 도형 설명으로 바꿨다. |
| `20_왕의중_2학기_중간_중2_유사-q4-solution` | `archive/tools/geometry-equation/production/plans/20_왕의중_2학기_중간_중2_유사/q04-solution.plan.json` | 부호 조건과 기울기 관계의 문장을 간결하게 고쳤다. |
| `20_신흥중_2학기_중간_중3_유사-q2-solution` | `archive/tools/geometry-equation/production/plans/20_신흥중_2학기_중간_중3_유사/q02-solution.plan.json` | 두 경계 포물선 사이에 놓이는 y=ax²의 계수 범위를 학생이 읽기 쉬운 문장으로 설명했다. |

## 현행 JS 참조 plan 사본 동기화

아래 활성 `problemPlanRef` 사본 3개를 해당 canonical 수정본과 동일하게 맞췄다. JS 파일과 solutionPlanRef는 변경하지 않았다.

- `archive/exams/similar/middle/m3/2final/20_연향중_2학기_기말_중3_유사_plans/q01-problem.plan.json`
- `archive/exams/similar/middle/m3/1final/20_연향중_1학기_기말_중3_유사_plans/q20-problem.plan.json`
- `archive/exams/similar/high/h1/1mid/20_순천고_1학기_중간_고1_유사_plans/q02-problem.plan.json`

## 남은 사유와 후속 담당

### 원격에 다른 수리본이 있어 건너뛴 6건

| 문항 키 | plan 경로 | 처리 |
| --- | --- | --- |
| `20_제일고_1학기_중간_고2_수학I_유사-q18-problem` | `archive/tools/geometry-equation/production/plans/20_제일고_1학기_중간_고2_수학I_유사/q18-problem.plan.json` | 원격 수리 브랜치의 commit `44d2f9e4aa` source-binding 수정이 이미 있다. 사용자 지시에 따라 건너뛰고 그대로 보존했다. lint 미실행. |
| `20_제일고_1학기_중간_고2_수학I_유사-q5-solution` | `archive/tools/geometry-equation/production/plans/20_제일고_1학기_중간_고2_수학I_유사/q05-solution.plan.json` | 같은 source-binding 수리본이 원격에 있어 건너뛰었다. lint 미실행. |
| `20_제일고_1학기_중간_고2_수학I_유사-q9-solution` | `archive/tools/geometry-equation/production/plans/20_제일고_1학기_중간_고2_수학I_유사/q09-solution.plan.json` | 같은 source-binding 수리본이 원격에 있어 건너뛰었다. lint 미실행. |
| `20_제일고_1학기_중간_고2_수학I_유사-q12-solution` | `archive/tools/geometry-equation/production/plans/20_제일고_1학기_중간_고2_수학I_유사/q12-solution.plan.json` | 같은 source-binding 수리본이 원격에 있어 건너뛰었다. lint 미실행. |
| `20_제일고_1학기_중간_고2_수학I_유사-q18-solution` | `archive/tools/geometry-equation/production/plans/20_제일고_1학기_중간_고2_수학I_유사/q18-solution.plan.json` | 같은 source-binding 수리본이 원격에 있어 건너뛰었다. lint 미실행. |
| `20_제일고_1학기_중간_고2_수학I_유사-q22-solution` | `archive/tools/geometry-equation/production/plans/20_제일고_1학기_중간_고2_수학I_유사/q22-solution.plan.json` | 같은 source-binding 수리본이 원격에 있어 건너뛰었다. lint 미실행. |

### 엔진·렌더 담당 확인이 남은 2건

| 문항 키 | plan 경로 | 남은 이유 / 필요한 후속 |
| --- | --- | --- |
| `20_연향중_1학기_기말_중3_유사-q20-problem` | `archive/tools/geometry-equation/production/plans/20_연향중_1학기_기말_중3_유사/q20-problem.plan.json` | 좌표 공개는 marker NONE과 이름 P·Q overlay로 고쳤다. 다만 shaded region의 하단 기준 referenceCurve는 식 라벨이 자동 생성된다. 이름 h를 빼면 엔진이 y 라벨을 만들고 plan-lint가 y축과 중복으로 거절한다. AUTHOR_GUIDE 3-6에는 helper reference curve의 식 라벨을 숨기는 필드가 없다. 엔진 담당에 referenceCurve 식 라벨을 숨겨도 영역 경계를 유지하는 기능(예: 검증되는 `hideLabel`)을 요청한다. 수정 plan lint PASS, 실제 화면은 렌더 미실행이다. |
| `20_연향중_2학기_기말_중3_유사-q3-solution` | `archive/tools/geometry-equation/production/plans/20_연향중_2학기_기말_중3_유사/q03-solution.plan.json` | `TARGET_HORIZONTAL_OVERFLOW`는 페이지 target 오류다. 기록상 390px 화면 안 `imageRect`는 x=42.28, 폭=305.42, `outsideScreenPx=0`인데 page target 검사가 실패했다. plan은 수정하지 않았고 lint `NOT_RUN`; 렌더 담당이 JS/page target을 확인해야 한다. |

### 수정본 렌더 확인

수정한 19개 canonical plan과 활성 사본 3개는 plan-lint를 통과했다. 실제 재렌더와 학생 화면 확인은 수행하지 않았으므로 라벨 자리·P/Q 표시·배치 hold 해제 여부는 렌더 담당이 확인한다.
