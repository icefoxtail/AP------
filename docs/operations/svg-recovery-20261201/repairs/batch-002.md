# SVG batch 002 plan repairs

- 배치 장부: `docs/operations/svg-recovery-20261201/batch-002.md` (원문 유지).
- 기준 main SHA: `cd7c1952a32cb929fe434e184de450bfe954c8ff`.
- 이 배치 시작 시 원격 handoff 브랜치 SHA: `d2be49a57c6ef619ce4429f1780aff0fe0106d3e`.
- 배치 29건 검토: plan-only 수정 23건, plan 수정 없이 이유를 확인한 보류/기록 6건. 기존 브랜치에 없던 plan 17개는 이 기준 main에서 가져와 수정했다. 기존 브랜치에 있던 배치 2 plan은 main과 동일했고 별도 수정본은 발견되지 않았다.
- 최신 main의 공식 linter: `archive/tools/geometry-equation/ops/claude-batch/plan-lint.cjs`; 엔진도 위 main baseline을 사용했다. 최종 shallow 23/23 OK (exit 0), 최종 full 23/23 OK (exit 0).
- 시도 이력: 첫 shallow는 22 OK / 1 FAIL (`REQUIRED_SOURCE_GEOMETRY_NOT_DISPLAYED:displayCircles`); 반원 plan에서 숨기는 전체 원을 보조 작도로 분류한 후 최종 23/23 OK. 첫 full은 baseline 작업공간에 `opentype.js`가 없어 21 `LINT_INTERNAL_ERROR` / 2 OK였고, 기존 글꼴 파일은 보존한 채 main baseline의 ignored `.tmp`에 공유 런타임 `node_modules`·`python` junction을 연결해 재실행, 최종 23/23 OK. 실패·내부 오류는 최종 PASS로 덮지 않고 이 이력에 남겼다.
- Chromium 렌더, 학생용 화면/언어 확인, 시험지 JS 자산 연결: `NOT_RUN` (렌더 담당 범위). plan-lint는 최종 배치·렌더 성공을 보증하지 않는다.

## 수정한 plan

| 문항 키 | Plan 경로 | 수정 요약 | shallow | full | 남은 일 |
| --- | --- | --- | --- | --- | --- |
| `26_팔마고_1학기_기말_고1_유사-q12-solution-a8` | `archive/tools/geometry-equation/production/plans/26_팔마고_1학기_기말_고1_유사/q12-solution-a8.plan.json` | RESULT의 integerPoints 생성을 제거해 8·9 정수 라벨 충돌을 없앴다. 공통 구간 [8,9]와 해설 캡션의 정수 8, 9는 유지했다. | OK | OK | 최종 SVG 배치·렌더 확인은 렌더 담당. |
| `26_팔마고_1학기_기말_고1_유사-q14-solution-k5` | `archive/tools/geometry-equation/production/plans/26_팔마고_1학기_기말_고1_유사/q14-solution-k5.plan.json` | 끝점 라벨이 붙는 RESULT 행을 빼고 두 SET 구간은 유지했다. numberLineCaption에 공통 정수 x=2를 남겼다. | OK | OK | 최종 SVG 배치·렌더 확인은 렌더 담당. |
| `26_강남여고_1학기_중간_고1_유사2-q7-solution` | `archive/tools/geometry-equation/production/plans/26_강남여고_1학기_중간_고1_유사2/q07-solution.plan.json` | x절편 X의 중복 좌표 라벨을 제거했다. 점 표식과 캡션의 x절편 −3/4는 유지했다. | OK | OK | 최종 SVG 배치·렌더 확인은 렌더 담당. |
| `26_금당고_1학기_중간_고1_유사2-q14-problem` | `archive/tools/geometry-equation/production/plans/26_금당고_1학기_중간_고1_유사2/q14-problem.plan.json` | 꼭짓점 V(0,9)와 중복되는 y=9 눈금을 제거했다. 문제 예시 직사각형과 최적값 비공개를 유지했다. | OK | OK | 최종 SVG 배치·렌더 확인은 렌더 담당. |
| `26_매산고_1학기_중간_고1_유사2-q18-problem` | `archive/tools/geometry-equation/production/plans/26_매산고_1학기_중간_고1_유사2/q18-problem.plan.json` | 겹친 y=2,4 눈금 라벨을 제거했다. 두 포물선과 답을 드러내지 않는 y=4 예시선은 유지했다. | OK | OK | 최종 SVG 배치·렌더 확인은 렌더 담당. |
| `26_매산고_1학기_중간_고1_유사2-q11-solution` | `archive/tools/geometry-equation/production/plans/26_매산고_1학기_중간_고1_유사2/q11-solution.plan.json` | T0(2,6) 좌표와 중복되는 y=6 눈금만 제거했다. 두 접점 좌표와 y=−2 눈금은 유지했다. | OK | OK | 최종 SVG 배치·렌더 확인은 렌더 담당. |
| `26_매산여고_1학기_중간_고1_유사-q13-solution` | `archive/tools/geometry-equation/production/plans/26_매산여고_1학기_중간_고1_유사/q13-solution.plan.json` | 교점·곡선 라벨과 부딪힌 직선 식 라벨을 직선 끝(END)으로 옮겼다. 직선 식은 유지했다. | OK | OK | 최종 SVG 배치·렌더 확인은 렌더 담당. |
| `26_매산여고_1학기_중간_고1_유사2-q13-solution` | `archive/tools/geometry-equation/production/plans/26_매산여고_1학기_중간_고1_유사2/q13-solution.plan.json` | 겹친 y=5,10 눈금 라벨을 제거했다. 두 곡선의 식 라벨과 만나지 않는 대표 상황은 유지했다. | OK | OK | 최종 SVG 배치·렌더 확인은 렌더 담당. |
| `26_매산여고_1학기_중간_고1_유사2-q19-solution` | `archive/tools/geometry-equation/production/plans/26_매산여고_1학기_중간_고1_유사2/q19-solution.plan.json` | A와 중복된 y=3 눈금을 제거하고 B 좌표 라벨은 NE 방향을 우선하게 했다. g 곡선 라벨을 짧은 g로 줄이고 전체 식은 캡션에 보존했다. | OK | OK | 최종 SVG 배치·렌더 확인은 렌더 담당. |
| `26_팔마고_1학기_중간_고1_유사2-q5-solution` | `archive/tools/geometry-equation/production/plans/26_팔마고_1학기_중간_고1_유사2/q05-solution.plan.json` | P,T 좌표와 겹친 y=1 눈금을 제거했다. 점 좌표 및 y=5 눈금은 유지했다. | OK | OK | 최종 SVG 배치·렌더 확인은 렌더 담당. |
| `26_효천고_1학기_중간_고1_유사2-q9-solution` | `archive/tools/geometry-equation/production/plans/26_효천고_1학기_중간_고1_유사2/q09-solution.plan.json` | 꼭짓점 V의 충돌 좌표 글자를 제거하고 점 이름과 캡션의 V(3,−2)를 유지했다. | OK | OK | 최종 SVG 배치·렌더 확인은 렌더 담당. |
| `26_효천고_1학기_중간_고1_유사2-q17-solution` | `archive/tools/geometry-equation/production/plans/26_효천고_1학기_중간_고1_유사2/q17-solution.plan.json` | 곡선의 긴 식 라벨을 f로 줄였다. f(x)=(x−1)²+1과 끝점 함수값은 캡션에 보존했다. | OK | OK | 최종 SVG 배치·렌더 확인은 렌더 담당. |
| `26_순천고_1학기_기말_고2_대수_유사-q17-solution` | `archive/tools/geometry-equation/production/plans/26_순천고_1학기_기말_고2_대수_유사/q17-solution.plan.json` | 자동 π 눈금 솎기를 활용하도록 명시한 2π,3π 눈금을 제거했다. y=3\|sin2x\|, n=4, 교점 정보는 유지했다. | OK | OK | 최종 SVG 배치·렌더 확인은 렌더 담당. |
| `26_순천고_1학기_기말_고2_대수_유사-q22-solution` | `archive/tools/geometry-equation/production/plans/26_순천고_1학기_기말_고2_대수_유사/q22-solution.plan.json` | 끝에 가까워 충돌한 17π/6 눈금을 빼고 정확한 해 구간을 캡션에 썼다. 수평선 y=1/2와 중복되는 y 눈금도 제거했다. | OK | OK | 최종 SVG 배치·렌더 확인은 렌더 담당. |
| `26_순천고_1학기_중간_고2_대수_유사2-q22-solution` | `archive/tools/geometry-equation/production/plans/26_순천고_1학기_중간_고2_대수_유사2/q22-solution.plan.json` | 점 L(−1,16)과 겹친 y=16 눈금만 제거했다. 진수 최솟값 16은 캡션과 점 정보에 남겼다. | OK | OK | 최종 SVG 배치·렌더 확인은 렌더 담당. |
| `26_제일고_1학기_중간_고2_대수_유사-q18-solution` | `archive/tools/geometry-equation/production/plans/26_제일고_1학기_중간_고2_대수_유사/q18-solution.plan.json` | 수직점근선 x=2와 충돌한 x=2 눈금을 제거했다. 점근선과 캡션의 x=2 표기는 유지했다. | OK | OK | 최종 SVG 배치·렌더 확인은 렌더 담당. |
| `26_효천고_1학기_중간_고2_대수_유사-q15-solution` | `archive/tools/geometry-equation/production/plans/26_효천고_1학기_중간_고2_대수_유사/q15-solution.plan.json` | 충돌한 x=−4 눈금을 제거하고 중점 M의 좌표를 보이되 라벨은 NW 방향을 우선하게 했다. | OK | OK | 최종 SVG 배치·렌더 확인은 렌더 담당. |
| `26_효천고_1학기_중간_고2_대수_유사-q16-solution` | `archive/tools/geometry-equation/production/plans/26_효천고_1학기_중간_고2_대수_유사/q16-solution.plan.json` | 곡선 경계·수평선과 겹친 y=8,16 눈금을 제거했다. 경계점과 수평선 식 및 교점 수 설명은 유지했다. | OK | OK | 최종 SVG 배치·렌더 확인은 렌더 담당. |
| `26_효천고_1학기_중간_고2_대수_유사2-q15-solution` | `archive/tools/geometry-equation/production/plans/26_효천고_1학기_중간_고2_대수_유사2/q15-solution.plan.json` | 충돌한 x=−9 눈금을 제거하고 중점 M의 좌표를 보이되 라벨은 NW 방향을 우선하게 했다. | OK | OK | 최종 SVG 배치·렌더 확인은 렌더 담당. |
| `26_효천고_1학기_중간_고2_대수_유사2-q16-solution` | `archive/tools/geometry-equation/production/plans/26_효천고_1학기_중간_고2_대수_유사2/q16-solution.plan.json` | 수평선 y=12,20과 중복된 y축 눈금 라벨을 제거했다. 수평선과 교점 수 설명은 유지했다. | OK | OK | 최종 SVG 배치·렌더 확인은 렌더 담당. |
| `26_효천고_1학기_중간_고2_대수_유사2-q23-solution` | `archive/tools/geometry-equation/production/plans/26_효천고_1학기_중간_고2_대수_유사2/q23-solution.plan.json` | C,D 좌표 라벨을 각각 SW,NE 쪽에서 먼저 배치하게 했다. D가 AC 위의 수선의 발이라는 설명과 직각 표식을 유지했다. | OK | OK | 최종 SVG 배치·렌더 확인은 렌더 담당. |
| `26_순천고_1학기_기말_고1_유사-q18-problem` | `archive/tools/geometry-equation/production/plans/26_순천고_1학기_기말_고1_유사/q18-problem.plan.json` | 대각선 AC의 치수선 방향을 ABOVE에서 BELOW로 옮겨 130이 직사각형 윗변 길이로 읽히지 않게 했다. | OK | OK | 최종 SVG 배치·렌더 확인은 렌더 담당. |
| `26_제일고_1학기_기말_고2_대수_유사2-q16-problem` | `archive/tools/geometry-equation/production/plans/26_제일고_1학기_기말_고2_대수_유사2/q16-problem.plan.json` | 전체 원의 표시를 제거하고 원 노드를 호 작도용 DERIVED_INTERMEDIATE로 분류했다. 그림에는 발문과 일치하는 위쪽 반원호만 남겼다. | OK | OK | 최종 SVG 배치·렌더 확인은 렌더 담당. |

## 수정 없이 보류하거나 상태를 다시 확인한 항목

| 문항 키 | Plan 경로 | 상태와 근거 | plan-lint |
| --- | --- | --- | --- |
| `26_복성고_1학기_기말_고1_유사-q23-solution` | `archive/tools/geometry-equation/production/plans/26_복성고_1학기_기말_고1_유사/q23-solution.plan.json` | **HOLD**: ACTUAL_ARCHIVE_DISPLAY_ENVELOPE_PREFLIGHT_FAIL / SNAPSHOT_COMMON_HARD_GATE:S07. 숫자·라벨·배치 오류가 아니라 아카이브 표시 사전검사 문제다. plan-only 수리 없음. | NOT_RUN |
| `26_팔마고_1학기_기말_고1_유사-q15-solution-middle` | `archive/tools/geometry-equation/production/plans/26_팔마고_1학기_기말_고1_유사/q15-solution-middle.plan.json` | **HOLD**: EXISTING_VISUAL_OR_MULTIIMAGE_MAPPING. 현재 시험지의 문제 PNG·해설 SVG 연결 관계를 plan만으로 고칠 수 없어 렌더 담당 확인이 필요하다. | NOT_RUN |
| `26_팔마고_1학기_기말_고1_유사-q12-solution-a0` | `archive/tools/geometry-equation/production/plans/26_팔마고_1학기_기말_고1_유사/q12-solution-a0.plan.json` | **REVIEWED—NO PLAN CHANGE**: 현재 JS는 a=0에서 공통 정수 {1,2}와 가능한 a=0,8을 명시한다. plan의 [0,2] 교집합과 두 정수 표시는 일치하여 과거 CURRENT_PLAN_FIELD_DRIFT가 재현되지 않았다. | NOT_RUN (unchanged) |
| `26_팔마고_1학기_기말_고1_유사-q14-solution-k2` | `archive/tools/geometry-equation/production/plans/26_팔마고_1학기_기말_고1_유사/q14-solution-k2.plan.json` | **REVIEWED—NO PLAN CHANGE**: 현재 JS의 k=2 공통 정수는 −1,0,1,2이고 합은 2다. plan의 대표값·구간은 현재 풀이와 일치하여 과거 CURRENT_PLAN_FIELD_DRIFT가 재현되지 않았다. | NOT_RUN (unchanged) |
| `26_팔마고_1학기_기말_고1_유사-q15-solution-end` | `archive/tools/geometry-equation/production/plans/26_팔마고_1학기_기말_고1_유사/q15-solution-end.plan.json` | **REVIEWED—NO PLAN CHANGE**: 현재 JS의 AB 끝쪽 배치에서 남은 인접 좌석쌍은 4개다. plan의 2×4 배치와 4쌍 표시는 풀이와 일치하여 과거 CURRENT_PLAN_FIELD_DRIFT가 재현되지 않았다. | NOT_RUN (unchanged) |
| `26_팔마고_1학기_기말_고1_유사-q13-problem` | `archive/tools/geometry-equation/production/plans/26_팔마고_1학기_기말_고1_유사/q13-problem-triangle.plan.json` | **REVIEWED—NO PLAN CHANGE**: 현재 JS의 a=2 예시에서 f(x)=x²−10x+16, 절편 2·8·16이며 1≤a≤3 조건과 일치한다. 최적 넓이/정답을 그림에 넣지 않아 과거 CURRENT_PLAN_FIELD_DRIFT가 재현되지 않았다. | NOT_RUN (unchanged) |

## 범위

현재 시험지 JS와 plan 값을 대조하고 실제 `AUTHOR_GUIDE.md`의 number-line, 좌표/라벨, multi-curve, 치수선, construction arc 계약을 적용했다. 문제 그림은 최적 직사각형의 답을 추가하지 않았으며, 위쪽 반원 문제에는 원 전체가 보이지 않도록 했다. 기준 main SHA는 lint 시점 값이다. 원격 push 직전 main/handoff 최신 상태를 다시 fetch하고 fast-forward만 사용한다.
