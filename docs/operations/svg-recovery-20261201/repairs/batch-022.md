# SVG batch 22 plan repairs

## 기준·범위

- 배치 원문: `docs/operations/svg-recovery-20261201/batch-022.md` — 렌더 기준 SHA `652a0279256cff2a2283e2f76a7a12413f704e06`, 보고된 main 반영 18건, 게시 보류 9건.
- 수리 기준 main: `f2ff1b83ae8f4eae69e0f986987c3666d7466c7c` (`origin/main`). 이전 lint 기준 `a6ec884bbc122cb8b08c510d9918c1c4215566d5` 이후 배치 22 plan·JS 파일과 실제 `AUTHOR_GUIDE.md`에는 변경이 없음을 확인했다. 실제 가이드에서 사용한 계약은 `CURVE/AUTO` 치수, `pathLabels.anchor/side`, overlay point의 `labelDirection`, 좌표축 canvas 및 `textLabels.at`이다.
- 작업 시작 시 handoff head: `a72afee939a01f4683e2eff40a74573b70f8c369`.
- 수리 중 원격 handoff가 `b7a1d58ede61250a4a0a8f6d249e1913981ad56c`까지 진행되어 fast-forward로 반영했다. 배치 37의 작업과 새로 올라온 배치 41·42 문서는 보존했다.
- plan 수정 34건. plan 파일을 handoff 브랜치에 누적하기 위해 main 파일에 있던 29개 plan은 전체 plan과 수리본을 추가했고, 브랜치에 있던 5개 plan은 갱신했다. 원본 batch 문서는 수정하지 않았다.
- 최신 main 공식 `archive/tools/geometry-equation/ops/claude-batch/plan-lint.cjs` (engine root도 위 main SHA) 실행: 수정 plan 34개 shallow `OK 34/34`, `FAIL 0`, `SKIP 0`, exit 0; full `OK 34/34`, `FAIL 0`, `SKIP 0`, exit 0. `git diff --check` exit 0.
- 재현이 안 된 `22_복성고_1학기_중간_고1_유사-q10-solution`의 main plan도 shallow/full 각각 `OK 1/1`, `FAIL 0`, `SKIP 0`, exit 0이다. 원래 기록된 `REALIZATION_RECIPE_REQUIRED`는 저장된 현행 plan에서 재현되지 않아 plan 수정 없이 renderer 재실행 대상으로 남긴다.

## 수정 plan

모든 경로는 `archive/tools/geometry-equation/production/plans/` 기준이다. shallow/full은 아래 34건 모두 `OK`다. 학생 화면 연결과 Chromium 재렌더는 렌더 담당 범위라 `NOT_RUN`이다.

| 문항 키 | plan 경로 | 수정 요약 | 남은 사유 |
| --- | --- | --- | --- |
| `22_강남여고_2학기_기말_고1_유사-q11-solution` | `archive/tools/geometry-equation/production/plans/22_강남여고_2학기_기말_고1_유사/q11-solution.plan.json` | 미지원 선분 `length` 표식을 제거하고 두 점 좌표·캡션에 둔 거리 정보를 유지했다. | 렌더 후 표시 확인 `NOT_RUN` |
| `22_강남여고_2학기_기말_고1_유사-q15-solution` | `archive/tools/geometry-equation/production/plans/22_강남여고_2학기_기말_고1_유사/q15-solution.plan.json` | 점근선 x=1과 겹치는 x=1 눈금 라벨을 제거했다. | 렌더 확인 `NOT_RUN` |
| `22_강남여고_2학기_기말_고1_유사-q18-problem` | `archive/tools/geometry-equation/production/plans/22_강남여고_2학기_기말_고1_유사/q18-problem.plan.json` | 수직선 x=1과 중복인 눈금 라벨을 제거했다. | P1/P2/Q1 점 이름 배치는 plan 기능 부족으로 renderer 이관 |
| `22_강남여고_2학기_기말_고1_유사-q18-solution` | `archive/tools/geometry-equation/production/plans/22_강남여고_2학기_기말_고1_유사/q18-solution.plan.json` | 좌측 여백을 늘리고 점근선과 중복인 x=1 눈금 라벨을 제거했다. | P1/P2/Q1 점 이름 및 g 시작 좌표 라벨 배치는 renderer 이관 |
| `22_금당고_1학기_기말_고2_수학I_유사-q19-solution` | `archive/tools/geometry-equation/production/plans/22_금당고_1학기_기말_고2_수학I_유사/q19-solution.plan.json` | y=2/3 기준선과 겹치는 눈금 라벨을 제거했다. 최신 main의 출처 인용 변경을 보존했다. | 렌더 확인 `NOT_RUN` |
| `22_금당고_2학기_기말_고1_유사-q13-solution` | `archive/tools/geometry-equation/production/plans/22_금당고_2학기_기말_고1_유사/q13-solution.plan.json` | x=2·y=−1 중복 눈금을 제거하고 긴 m₂ 식 라벨은 `m2`로 줄여 캡션에서 식을 설명했다. | 렌더 확인 `NOT_RUN` |
| `22_금당고_2학기_기말_고1_유사-q16-problem` | `archive/tools/geometry-equation/production/plans/22_금당고_2학기_기말_고1_유사/q16-problem.plan.json` | 좌석 그룹 사이 불필요한 공백만 줄이고 A/B/C 그룹의 연결 관계를 유지했다. | 렌더 확인 `NOT_RUN` |
| `22_금당고_2학기_기말_고1_유사-q21-solution` | `archive/tools/geometry-equation/production/plans/22_금당고_2학기_기말_고1_유사/q21-solution.plan.json` | x=1·y=3 중복 눈금을 제거하고 점근선 교차점의 보조 O 표식을 제거했다. | 렌더 확인 `NOT_RUN` |
| `22_동산중_1학기_기말_중3_유사-q18-problem` | `archive/tools/geometry-equation/production/plans/22_동산중_1학기_기말_중3_유사/q18-problem.plan.json` | 24m 라벨을 한 변 중앙에서 세 변 울타리 전체를 가리키는 경로 라벨 위치로 옮겼다. | 렌더 확인 `NOT_RUN` |
| `22_매산고_2학기_기말_고1_유사-q07-solution` | `archive/tools/geometry-equation/production/plans/22_매산고_2학기_기말_고1_유사/q07-solution.plan.json` | 점 L=(0,1)과 겹치는 y=1 눈금 라벨을 제거했다. | 렌더 확인 `NOT_RUN` |
| `22_매산고_2학기_기말_고1_유사-q09-problem` | `archive/tools/geometry-equation/production/plans/22_매산고_2학기_기말_고1_유사/q09-problem.plan.json` | 대체 설명을 실제 대진표 표기 T1–T6, left/right/final에 맞췄다. | 렌더 확인 `NOT_RUN` |
| `22_매산고_2학기_기말_고1_유사-q12-solution` | `archive/tools/geometry-equation/production/plans/22_매산고_2학기_기말_고1_유사/q12-solution.plan.json` | 점·선분과 겹치는 y=3 눈금 라벨을 제거했다. | 렌더 확인 `NOT_RUN` |
| `22_복성고_2학기_기말_고1_유사-q12-solution` | `archive/tools/geometry-equation/production/plans/22_복성고_2학기_기말_고1_유사/q12-solution.plan.json` | 점 B=(−1,1)과 중복인 축 라벨을 제거하고 보조점 이름을 숨겼다. | 렌더 확인 `NOT_RUN` |
| `22_복성고_2학기_기말_고1_유사-q13-solution` | `archive/tools/geometry-equation/production/plans/22_복성고_2학기_기말_고1_유사/q13-solution.plan.json` | 표시점과 중복인 x=−2·y=−1/2 눈금 라벨을 제거했다. | 렌더 확인 `NOT_RUN` |
| `22_복성고_2학기_기말_고1_유사-q20-solution` | `archive/tools/geometry-equation/production/plans/22_복성고_2학기_기말_고1_유사/q20-solution.plan.json` | 교점 x=3 눈금과 보조 교점 A/B/T 이름을 제거하고 좌표 설명은 캡션에 남겼다. | 렌더 확인 `NOT_RUN` |
| `22_복성고_2학기_기말_고1_유사-q21-solution` | `archive/tools/geometry-equation/production/plans/22_복성고_2학기_기말_고1_유사/q21-solution.plan.json` | 접점의 좌표와 겹치는 y=−2 눈금 라벨을 제거했다. | 렌더 확인 `NOT_RUN` |
| `22_신흥중_1학기_기말_중3_유사-q23-solution` | `archive/tools/geometry-equation/production/plans/22_신흥중_1학기_기말_중3_유사/q23-solution.plan.json` | 점 A 좌표 라벨 방향을 NW로 지정했다. | 렌더 확인 `NOT_RUN` |
| `22_연향중_1학기_기말_중3_유사-q19-solution` | `archive/tools/geometry-equation/production/plans/22_연향중_1학기_기말_중3_유사/q19-solution.plan.json` | CD·PB 치수 라벨 잘림을 줄이도록 좌표 캔버스를 720×520으로 넓혔다. | 렌더 확인 `NOT_RUN` |
| `22_연향중_2학기_중간_중3_수학-q05-problem` | `archive/tools/geometry-equation/production/plans/22_연향중_2학기_중간_중3_수학/q05-problem.plan.json` | C 이름 주변 공간을 늘리도록 좌표 캔버스를 720×520으로 넓혔다. | C-name 배치 오류는 plan 기능 부족으로 renderer 이관 |
| `22_이수중_1학기_기말_중3_유사-q20-solution` | `archive/tools/geometry-equation/production/plans/22_이수중_1학기_기말_중3_유사/q20-solution.plan.json` | 오버레이 점 H의 좌표 라벨 방향을 NW로 지정했다. | 렌더 확인 `NOT_RUN` |
| `22_이수중_2학기_중간_중3_수학-q05-problem` | `archive/tools/geometry-equation/production/plans/22_이수중_2학기_중간_중3_수학/q05-problem.plan.json` | tOT=0.6428을 곡선 치수 라벨로 바꾸고 캔버스를 720×520으로 넓혔다. | P-name 배치 오류는 plan 기능 부족으로 renderer 이관 |
| `22_팔마고_1학기_기말_고2_수학I_유사-q16-solution` | `archive/tools/geometry-equation/production/plans/22_팔마고_1학기_기말_고2_수학I_유사/q16-solution.plan.json` | BC=3, PQ=1을 곡선 치수로 이동하고 AP=√7 표기는 유지했다. | 렌더 확인 `NOT_RUN` |
| `22_팔마고_1학기_중간_고1_유사-q17-problem` | `archive/tools/geometry-equation/production/plans/22_팔마고_1학기_중간_고1_유사/q17-problem.plan.json` | 추론할 대칭축 x=2를 문제 그림·설명에서 제거하고 보기 ㄱ의 입력값만 표시하도록 수정했다. | 정답 정보 비노출은 반영; 렌더 확인 `NOT_RUN` |
| `22_팔마중_1학기_기말_중3_유사-q10-problem` | `archive/tools/geometry-equation/production/plans/22_팔마중_1학기_기말_중3_유사/q10-problem.plan.json` | `roadArea` 라벨을 그림 아래 혼잡한 줄에서 도형 오른쪽으로 옮기고 캔버스를 넓혔다. | 렌더 확인 `NOT_RUN` |
| `22_팔마중_1학기_기말_중3_유사-q10-solution` | `archive/tools/geometry-equation/production/plans/22_팔마중_1학기_기말_중3_유사/q10-solution.plan.json` | 풀이 그림의 `roadArea` 라벨도 오른쪽으로 옮기고 캔버스를 넓혔다. | 렌더 확인 `NOT_RUN` |
| `22_팔마중_1학기_기말_중3_유사-q15-solution` | `archive/tools/geometry-equation/production/plans/22_팔마중_1학기_기말_중3_유사/q15-solution.plan.json` | 두 포물선의 긴 식 라벨을 f(x)/g(x)로 줄이고 캡션에 각 식 대응을 적었다. | 렌더 확인 `NOT_RUN` |
| `22_팔마중_1학기_기말_중3_유사-q25-problem` | `archive/tools/geometry-equation/production/plans/22_팔마중_1학기_기말_중3_유사/q25-problem.plan.json` | 주어진 y절편 좌표를 숨겨 둔 점 D에 붙는 TEXT 라벨로 지정했다. | 렌더 확인 `NOT_RUN` |
| `22_팔마중_2학기_중간_중3_수학-q14-problem` | `archive/tools/geometry-equation/production/plans/22_팔마중_2학기_중간_중3_수학/q14-problem.plan.json` | tAM=3cm를 미지원 자유 수식 라벨 대신 곡선 치수로 지정했다. | 렌더 확인 `NOT_RUN` |
| `22_풍덕중_2학기_중간_중3_수학-q23-solution` | `archive/tools/geometry-equation/production/plans/22_풍덕중_2학기_중간_중3_수학/q23-solution.plan.json` | A 좌표 라벨 공간을 위해 좌표 캔버스를 720×520으로 넓혔다. | A-name 배치 오류는 plan 기능 부족으로 renderer 이관 |
| `22_향림중_1학기_기말_중3_유사-q20-solution` | `archive/tools/geometry-equation/production/plans/22_향림중_1학기_기말_중3_유사/q20-solution.plan.json` | 삼각형 변과 겹치던 넓이 21㎠ 라벨을 내부 빈 공간으로 옮겼다. | 렌더 확인 `NOT_RUN` |
| `22_향림중_1학기_기말_중3_유사-q24-solution` | `archive/tools/geometry-equation/production/plans/22_향림중_1학기_기말_중3_유사/q24-solution.plan.json` | 두 치수의 위치를 도형 위·아래로 분리하고 좌표 캔버스를 늘렸다. | 렌더 확인 `NOT_RUN` |
| `22_효천고_1학기_기말_고2_수학I_유사-q17-solution` | `archive/tools/geometry-equation/production/plans/22_효천고_1학기_기말_고2_수학I_유사/q17-solution.plan.json` | 주기 그래프의 x축 눈금 수를 줄여 4π, 8π만 남겼다. | 렌더 확인 `NOT_RUN` |
| `22_효천고_1학기_기말_고2_수학I_유사-q18-solution` | `archive/tools/geometry-equation/production/plans/22_효천고_1학기_기말_고2_수학I_유사/q18-solution.plan.json` | 극솟값 점과 중복이던 3π/2 눈금 라벨을 제거했다. | 렌더 확인 `NOT_RUN` |
| `22_효천고_1학기_기말_고2_수학I_유사-q25-solution` | `archive/tools/geometry-equation/production/plans/22_효천고_1학기_기말_고2_수학I_유사/q25-solution.plan.json` | 각 라벨을 leader 방식으로 옮기고 BC=3, CD=2를 곡선 치수로 지정했다. | 렌더 확인 `NOT_RUN` |

## 미해결·렌더 담당 후속

- `22_연향중_2학기_중간_중3_수학-q05-problem`의 `C-name`, `22_이수중_2학기_중간_중3_수학-q05-problem`의 `P-name`, `22_풍덕중_2학기_중간_중3_수학-q23-solution`의 `A-name`, `22_강남여고_2학기_기말_고1_유사-q18-problem/q18-solution`의 `P1/P2/Q1-name`과 solution의 `curve-g-start-coordinates`는 canvas 여백 또는 기존 축·중복 라벨만 정리했다. 현행 가이드에 일반 점 이름의 개별 anchor/direction/leader가 없어 plan으로 해결되지 않는다. 엔진에 점 이름 배치 기능과 multi-curve 시작 좌표 배치 기능이 필요하다. 렌더 오류는 `LAYOUT_INVENTORY_INCOMPLETE`로 기록돼 있다.
- `22_복성고_1학기_중간_고1_유사-q10-solution`: 저장된 현재 plan은 lint 통과하며 기존 `REALIZATION_RECIPE_REQUIRED`가 재현되지 않았다. plan 수정 없이 renderer가 다시 실행해 원인을 확인한다.
- `22_향림중_2학기_기말_중3_기출-q22-problem`: 원래 오류가 `MATH_TYPESET_INCOMPLETE`로 plan 평가 전에 났다. 해당 건 lint는 `NOT_RUN`; 조판/렌더 재시도 대상이다.
- `22_효천고_1학기_기말_고2_수학I_유사-q25-problem`: 작은 화면에서 그림이 너무 작다는 hold. 기존 plan canvas 조정만으로 실물 레이아웃 문제를 해결할 수 없어 renderer의 뷰 크기/배치 조정 대상이다.
- 기존 시각물·다중 이미지 연결을 요구한 보류는 그대로 유지한다: `22_동산중_1학기_기말_중3_유사-q22-problem`, `22_신흥중_2학기_중간_중3_수학-q04/q06/q20-problem`, `22_팔마중_2학기_중간_중3_수학-q10-problem`. 이들에 대한 plan 변경이나 렌더 판정은 `NOT_RUN`이다.
- batch-022는 main 확인 완료 18건을 건수로만 적고 문항 키 목록은 싣지 않았다. 원문에 명시된 18건은 건너뛰었으며, 개별 키 수준의 대조 근거는 `EVIDENCE_DEBT`로 기록한다. 배치 원문의 기존 실패 33건과 게시 보류 9건 중 plan으로 해결 가능한 항목만 위와 같이 다뤘다.
- SVG 재렌더, 현행 시험지 JS 연결, 390/1440 실물 화면 확인은 이 작업 범위 밖이며 모두 `NOT_RUN`이다. plan-lint 통과만으로 기존 렌더·게시 hold가 해제되는 것은 아니다.