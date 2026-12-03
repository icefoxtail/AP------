# SVG 35배치 플랜 수리 기록

## 기준 및 검사

- 기준 main: `39122d3ea8ffa00c01fb9cfc3810e4d717d67412` (origin/main fetch 후 확인; 실제 AUTHOR_GUIDE와 공식 plan-lint도 이 SHA).
- 수리 브랜치 시작점: `ca81c4644667686977929a13c747ab7456a46f05` (작업 시작 시 확인).
- 근거: `batch-035.md`, 7개 시험지의 현재 JS 대상 문항·plan, 기준 main의 실제 `AUTHOR_GUIDE.md` capability 계약. 원래 `batch-035.md`는 수정하지 않았다.
- main 확인 28건은 건너뛰었다. 대상 32건의 plan은 기준 main에서 렌더 기준 SHA와 같았고, 수리 브랜치에 다른 수리본도 없었다. 시험지 JS 7개는 렌더 기준 뒤 이미지/plan 연결이 바뀌었지만 대상 문항의 발문·보기·정답·해설은 모두 동일했다.
- 렌더 실패 13건과 게시 보류 중 plan으로 수리 가능한 18건을 반영해 총 31개 plan을 수정했다.
- 공식 검사: 기준 main의 `archive/tools/geometry-equation/ops/claude-batch/plan-lint.cjs`.
  - 최종 shallow (`--shallow --json`): 수정 plan 31개 중 OK 31, FAIL 0, SKIP 0 (32개 합산 재검에서도 동일).
  - 최종 full (`--json`, 깊은 검사): 수정 plan 31개 중 OK 31, FAIL 0, SKIP 0 (32개 합산 재검에서도 동일).
  - 실제 렌더 사유가 `NATIVE_PREVIEW_FAILED`인 미수정 q20 problem도 main plan을 진단 lint했다: shallow/full 모두 OK. 최종 최신 main 재검은 수정 31개와 진단 1개를 합쳐 shallow/full 각 32/32 OK였다. 이 lint는 preview 실패를 재현하지 않는다.
- plan-lint는 모델·스키마·수식 라벨을 확인하지만 Chrome 픽셀 배치와 학생 화면의 실제 이미지 표시를 검사하지 않는다.
- Chromium 렌더, PNG/학생 화면 확인, 시험지 JS 연결, main 병합: `NOT_RUN` (렌더 담당 범위). 원래 13개 렌더 실패는 plan 수정 후 실제 렌더 재확인이 남아 있다.

## 수정한 plan

| 문항 키 | plan 경로 | 수정 요약 | shallow/full | 남은 사유 |
| --- | --- | --- | --- | --- |
| `17_경북환호여중_1학기_기말_중3_유사-q9-solution` | `archive/tools/geometry-equation/production/plans/17_경북환호여중_1학기_기말_중3_유사/q09-solution.plan.json` | 혼잡한 첫 곡선 식 라벨을 숨기고 두 함수 식과 꼭짓점 대응을 캡션에 적었다. | OK / OK | 실제 화면 렌더 재확인 대기. |
| `17_경북환호여중_1학기_기말_중3_유사-q12-solution` | `archive/tools/geometry-equation/production/plans/17_경북환호여중_1학기_기말_중3_유사/q12-solution.plan.json` | 초·미터의 서로 다른 축 단위에 `applicationAxes`와 시간·높이 축 제목을 적용했다. | OK / OK | 실제 화면 렌더 재확인 대기. |
| `17_대구동도중_1학기_기말_중3_유사-q15-solution` | `archive/tools/geometry-equation/production/plans/17_대구동도중_1학기_기말_중3_유사/q15-solution.plan.json` | 두 포물선의 혼잡한 방정식 라벨을 숨기고 이동 전후 식을 캡션에 넣었다. | OK / OK | 실제 화면 렌더 재확인 대기. |
| `17_대구동도중_1학기_기말_중3_유사-q18-solution` | `archive/tools/geometry-equation/production/plans/17_대구동도중_1학기_기말_중3_유사/q18-solution.plan.json` | 겹친 둘째 포물선 식 라벨을 숨기고 두 식과 공통 꼭짓점을 캡션에 썼다. | OK / OK | 실제 화면 렌더 재확인 대기. |
| `17_대구동도중_1학기_기말_중3_유사-q20-solution` | `archive/tools/geometry-equation/production/plans/17_대구동도중_1학기_기말_중3_유사/q20-solution.plan.json` | D 좌표 라벨의 첫 위치를 왼쪽 아래로 지정했다. | OK / OK | 실제 화면 렌더 재확인 대기. |
| `17_대구동도중_1학기_기말_중3_유사-q21-solution` | `archive/tools/geometry-equation/production/plans/17_대구동도중_1학기_기말_중3_유사/q21-solution.plan.json` | 제2사분면 영역 라벨의 첫 위치를 왼쪽 위로 지정했다. | OK / OK | 실제 화면 렌더 재확인 대기. |
| `17_대구동도중_1학기_기말_중3_유사-q23-solution` | `archive/tools/geometry-equation/production/plans/17_대구동도중_1학기_기말_중3_유사/q23-solution.plan.json` | 혼잡한 곡선 식 라벨을 숨기고 로켓의 식·최고 시각·높이를 캡션에 썼다. | OK / OK | 실제 화면 렌더 재확인 대기. |
| `17_대구오성중_1학기_기말_중3_유사-q11-solution` | `archive/tools/geometry-equation/production/plans/17_대구오성중_1학기_기말_중3_유사/q11-solution.plan.json` | x축 끝 라벨의 첫 위치를 오른쪽 아래로 지정했다. | OK / OK | 실제 화면 렌더 재확인 대기. |
| `17_대구오성중_1학기_기말_중3_유사-q14-solution` | `archive/tools/geometry-equation/production/plans/17_대구오성중_1학기_기말_중3_유사/q14-solution.plan.json` | 셋째 포물선 식 라벨을 숨기고 구하는 함수식과 교점 조건을 캡션에 썼다. | OK / OK | 실제 화면 렌더 재확인 대기. |
| `17_풍덕중_1학기_기말_중3_유사-q18-solution` | `archive/tools/geometry-equation/production/plans/17_풍덕중_1학기_기말_중3_유사/q18-solution.plan.json` | A, B와 겹치는 y=4 눈금을 제거했다. 높이는 캡션과 표시된 점으로 확인된다. | OK / OK | 실제 화면 렌더 재확인 대기. |
| `17_풍덕중_1학기_기말_중3_유사-q25-solution` | `archive/tools/geometry-equation/production/plans/17_풍덕중_1학기_기말_중3_유사/q25-solution.plan.json` | x=-2, x=4, y=8 눈금 라벨의 첫 배치 방향을 각각 지정했다. | OK / OK | 실제 화면 렌더 재확인 대기. |
| `17_신흥중_2학기_기말_중3_유사-q8-solution` | `archive/tools/geometry-equation/production/plans/17_신흥중_2학기_기말_중3_유사/q08-solution.plan.json` | AH의 20√3cm 식 라벨을 제거하고 A-H 선분에 치수선으로 연결했다. | OK / OK | 실제 화면 렌더 재확인 대기. |
| `16_가람중_1학기_기말_중3_유사-q6-problem` | `archive/tools/geometry-equation/production/plans/16_가람중_1학기_기말_중3_유사/q06-problem.plan.json` | 정확 좌표를 공개하지 않고 꼭짓점 V 이름을 표시해 학생이 읽을 수 있는 값으로 만들었다. | OK / OK | 실제 화면 렌더 재확인 대기. |
| `17_경북환호여중_1학기_기말_중3_유사-q23-problem` | `archive/tools/geometry-equation/production/plans/17_경북환호여중_1학기_기말_중3_유사/q23-problem.plan.json` | 풀이 중간식 y=a(x-2)²-1 라벨을 숨기고 발문 그래프의 꼭짓점·y절편만 설명했다. | OK / OK | 실제 화면 렌더 재확인 대기. |
| `17_대구오성중_1학기_기말_중3_유사-q9-problem` | `archive/tools/geometry-equation/production/plans/17_대구오성중_1학기_기말_중3_유사/q09-problem.plan.json` | 사다리꼴에서 y절편 B를 점 이름과 좌표로 함께 표시하도록 pointNames를 추가했다. | OK / OK | 실제 화면 렌더 재확인 대기. |
| `17_대구오성중_1학기_기말_중3_유사-q22-problem` | `archive/tools/geometry-equation/production/plans/17_대구오성중_1학기_기말_중3_유사/q22-problem.plan.json` | t=2와 내부 검수 표현을 빼고 P-Q의 수평 관계만 학생용 캡션·대체 설명에 남겼다. | OK / OK | 실제 화면 렌더 재확인 대기. |
| `17_대구오성중_1학기_기말_중3_유사-q23-problem` | `archive/tools/geometry-equation/production/plans/17_대구오성중_1학기_기말_중3_유사/q23-problem.plan.json` | 주어지지 않은 높이 2와 최대 여부 문구를 빼고 삼각형·직각·길이 조건만 설명했다. | OK / OK | 실제 화면 렌더 재확인 대기. |
| `17_연향중_1학기_기말_중3_유사-q11-problem` | `archive/tools/geometry-equation/production/plans/17_연향중_1학기_기말_중3_유사/q11-problem.plan.json` | 수직 비율을 1/2로 줄여 그래프를 넓게 배치하고 다섯 곡선을 굵은 실선으로 표시했다. | OK / OK | 실제 화면 렌더 재확인 대기. |
| `17_풍덕중_1학기_기말_중3_유사-q9-problem` | `archive/tools/geometry-equation/production/plans/17_풍덕중_1학기_기말_중3_유사/q09-problem.plan.json` | 문제용 포물선은 유지하고 자동 함수식 라벨만 숨겨 정답 계수를 문자식으로 노출하지 않았다. | OK / OK | 실제 화면 렌더 재확인 대기. |
| `17_풍덕중_1학기_기말_중3_유사-q24-problem` | `archive/tools/geometry-equation/production/plans/17_풍덕중_1학기_기말_중3_유사/q24-problem.plan.json` | 문제용 포물선과 주어진 두 점은 유지하고 답인 꼭짓점형 식 라벨을 숨겼다. | OK / OK | 실제 화면 렌더 재확인 대기. |
| `16_가람중_1학기_기말_중3_유사-q22-problem` | `archive/tools/geometry-equation/production/plans/16_가람중_1학기_기말_중3_유사/q22-problem.plan.json` | 문제용 포물선과 주어진 꼭짓점·y절편은 유지하고 답인 함수식 라벨을 숨겼다. | OK / OK | 실제 화면 렌더 재확인 대기. |
| `17_대구오성중_1학기_기말_중3_유사-q9-solution` | `archive/tools/geometry-equation/production/plans/17_대구오성중_1학기_기말_중3_유사/q09-solution.plan.json` | “평행변”을 “평행한 두 변”으로 바꾸고 사다리꼴 넓이 계산을 쉬운 문장으로 정리했다. | OK / OK | 실제 화면 렌더 재확인 대기. |
| `17_연향중_1학기_기말_중3_유사-q24-problem` | `archive/tools/geometry-equation/production/plans/17_연향중_1학기_기말_중3_유사/q24-problem.plan.json` | 색칠한 두 포물선 사이 영역을 짧고 쉬운 캡션·대체 설명으로 바꿨다. | OK / OK | 실제 화면 렌더 재확인 대기. |
| `17_경북환호여중_1학기_기말_중3_유사-q14-solution` | `archive/tools/geometry-equation/production/plans/17_경북환호여중_1학기_기말_중3_유사/q14-solution.plan.json` | 조각 다항 그래프에 m(k) 표기와 k, m 축 제목을 넣었다. | OK / OK | 실제 화면 렌더 재확인 대기. |
| `17_연향중_1학기_기말_중3_유사-q25-solution` | `archive/tools/geometry-equation/production/plans/17_연향중_1학기_기말_중3_유사/q25-solution.plan.json` | 조각 다항 그래프의 수식을 S(t)로 표시하고 세로축 표기를 넓이 S로 통일했다. | OK / OK | 실제 화면 렌더 재확인 대기. |
| `17_경북환호여중_1학기_기말_중3_유사-q22-solution` | `archive/tools/geometry-equation/production/plans/17_경북환호여중_1학기_기말_중3_유사/q22-solution.plan.json` | 꼭짓점에서 x축까지 대칭축 안내선을 추가하고 x=3 눈금을 표시했다. | OK / OK | 실제 화면 렌더 재확인 대기. |
| `17_대구동도중_1학기_기말_중3_유사-q17-solution` | `archive/tools/geometry-equation/production/plans/17_대구동도중_1학기_기말_중3_유사/q17-solution.plan.json` | 삼각형 ACE의 꼭짓점 A, C, E 이름을 추가했다. | OK / OK | 실제 화면 렌더 재확인 대기. |
| `17_대구동도중_1학기_기말_중3_유사-q24-solution` | `archive/tools/geometry-equation/production/plans/17_대구동도중_1학기_기말_중3_유사/q24-solution.plan.json` | 최대 넓이 과정값 PB=7/2cm, BQ=7cm를 해당 선분에 치수선으로 연결했다. | OK / OK | 실제 화면 렌더 재확인 대기. |
| `17_대구오성중_1학기_기말_중3_유사-q16-solution` | `archive/tools/geometry-equation/production/plans/17_대구오성중_1학기_기말_중3_유사/q16-solution.plan.json` | 접근성 설명을 실제와 맞춰 위로 열린 포물선이라고 바로잡았다. | OK / OK | 실제 화면 렌더 재확인 대기. |
| `17_대구오성중_1학기_기말_중3_유사-q18-solution` | `archive/tools/geometry-equation/production/plans/17_대구오성중_1학기_기말_중3_유사/q18-solution.plan.json` | 사각형 ABOC와 수선의 발 H에 대응하는 점 이름 A, B, O, C, H를 추가했다. | OK / OK | 실제 화면 렌더 재확인 대기. |
| `17_대구오성중_1학기_기말_중3_유사-q19-solution` | `archive/tools/geometry-equation/production/plans/17_대구오성중_1학기_기말_중3_유사/q19-solution.plan.json` | 정사각형 꼭짓점 A, B, C, D의 이름을 추가했다. | OK / OK | 실제 화면 렌더 재확인 대기. |

## 보류·렌더 담당 인계

| 문항 키 | plan 경로 | 현재 상태 | 검사·다음 조치 |
| --- | --- | --- | --- |
| `17_대구동도중_1학기_기말_중3_유사-q20-problem` | `archive/tools/geometry-equation/production/plans/17_대구동도중_1학기_기말_중3_유사/q20-problem.plan.json` | NATIVE_PREVIEW_FAILED는 렌더 기준 작업에서 발생했으나 plan 자체 오류로 특정되지 않았다. 계획을 불필요하게 바꾸지 않았다. | 기준 main의 기존 plan-lint shallow/full 모두 OK. native preview/Chromium 확인은 NOT_RUN; 렌더 담당이 preview 환경·JS 연결을 확인한다. |

## 남은 조치

- 렌더 담당이 이 기록의 31개 수정 plan을 Chromium·학생 화면에서 재확인해야 한다. 계획 lint 통과는 라벨 위치, 실제 모바일 표시, 또는 native preview 성공을 뜻하지 않는다.
- q20 problem은 `NATIVE_PREVIEW_FAILED` 원인이 plan 형식이 아닌 미리보기/렌더 경로에 있는지 렌더 담당이 확인한다.
- 문제용 포물선 4건은 답을 직접 쓰는 공식 라벨을 감추고, 발문에서 주어지는 점·꼭짓점·절편 및 포물선 형태는 유지했다.

## 인계 상태

- 문제 그림에서 주어진 정보만 남기고 답을 직접 표시하는 함수식 라벨을 숨겼다. 해설 그림에는 필요한 과정값과 이름을 보완했다.
- 학생용 화면에서 아직 확인하지 않은 라벨 위치·캡션 노출·preview 상태를 `PASS`로 쓰지 않았다.
- 시험지 JS·렌더 코드·자산 수정, Chromium/PNG 검수, main 병합: `NOT_RUN`.



## Latest rerender follow-up (2026-12-03, origin/main def20c5957a003b1f41329a88895b20924a281e7)

The latest peer-j-b035 rerender report still has 11 render failures and 6 visual holds. I updated 16 plans: all 11 failures and 5 holds whose plan changes are supported by the current contract and source. The official main plan-lint at archive/tools/geometry-equation/ops/claude-batch/plan-lint.cjs passed shallow 16/16 and full 16/16 on the final revisions. Rerender and student screen review are NOT_RUN.

| 문항·역할 | 원래 최신 실패·보류 사유 | 수정 내용 | shallow / full | 판정 | 수정 plan 경로 · SHA-256 |
| --- | --- | --- | --- | --- | --- |
| 17_경북환호여중 q09 해설 | LAYOUT_INVENTORY_INCOMPLETE: curve-f-equation | 긴 식 라벨 대신 중립 f(x)로 표시; 두 정확한 함수식과 꼭짓점 이동은 캡션에 유지 | PASS / PASS | 재렌더 대기 | archive/tools/geometry-equation/production/plans/17_경북환호여중_1학기_기말_중3_유사/q09-solution.plan.json · 93365b4056aa833ace903fedbb90d0fc36a286cbdba3ed4b9cbdb8c39548ca48 |
| 17_대구동도중 q15 해설 | LAYOUT_INVENTORY_INCOMPLETE: curve-f-equation, curve-g-equation | 두 긴 식 라벨을 f(x), g(x)로 축약; 평행이동 벡터와 두 정확한 식은 캡션에 유지 | PASS / PASS | 재렌더 대기 | archive/tools/geometry-equation/production/plans/17_대구동도중_1학기_기말_중3_유사/q15-solution.plan.json · 8f773032ed4e4489de9b95be00d685eec0b8f8fe129996a21f3c96dc370895dd |
| 17_대구동도중 q18 해설 | LAYOUT_INVENTORY_INCOMPLETE: curve-g-equation | 겹치던 둘째 곡선 라벨을 g(x)로 축약; 공통 꼭짓점과 식은 캡션에 유지 | PASS / PASS | 재렌더 대기 | archive/tools/geometry-equation/production/plans/17_대구동도중_1학기_기말_중3_유사/q18-solution.plan.json · 588f0b0b69ec3fdac3b2c498928a2070f3000f5e3265fb32cc00993101d74419 |
| 17_대구동도중 q20 해설 | LAYOUT_INVENTORY_INCOMPLETE: D-coordinates | 혼잡한 D 좌표를 빼고 점 이름 D로 표시; 모든 선분과 좌표 계산 근거는 도형·캡션에 유지 | PASS / PASS | 재렌더 대기 | archive/tools/geometry-equation/production/plans/17_대구동도중_1학기_기말_중3_유사/q20-solution.plan.json · f27916287cab107e4b31cb8e91b3996a98c1c6b62fe12bdd025d39969abbb00b |
| 17_대구동도중 q21 해설 | LAYOUT_INVENTORY_INCOMPLETE: overlay-quadrant-q2-label | 제2사분면 라벨이 들어갈 왼쪽 폭을 3에서 6으로 넓힘 | PASS / PASS | 재렌더 대기 | archive/tools/geometry-equation/production/plans/17_대구동도중_1학기_기말_중3_유사/q21-solution.plan.json · ad0f4b48db7c46c999b3f0c35bfe1533327dd8e751443a38f11bef9522bb1f28 |
| 17_대구동도중 q23 해설 | LAYOUT_INVENTORY_INCOMPLETE: curve-f-equation | 긴 함수식 대신 중립 f(x) 라벨 사용; 로켓 식·시간·최고 높이는 캡션·축 설명에 보존 | PASS / PASS | 재렌더 대기 | archive/tools/geometry-equation/production/plans/17_대구동도중_1학기_기말_중3_유사/q23-solution.plan.json · 03be445d24102910e71dccfcd8dc169ebcc1d9c53cecc3f47d449d6ce96c2d47 |
| 17_대구오성중 q11 해설 | LAYOUT_INVENTORY_INCOMPLETE: axis-x | x축 끝에 여백을 확보하도록 가로 창을 좌우로 넓힘; 두 곡선과 점 좌표 유지 | PASS / PASS | 재렌더 대기 | archive/tools/geometry-equation/production/plans/17_대구오성중_1학기_기말_중3_유사/q11-solution.plan.json · 35a263b28855096086c79afa27bb48c9202646c9d3ed0af77982a2a48c1e6f0e |
| 17_대구오성중 q14 해설 | LAYOUT_INVENTORY_INCOMPLETE: curve-h-equation | 셋째 곡선 라벨을 h(x)로 축약; 세 함수식·공통 꼭짓점·교점 조건은 캡션에 유지 | PASS / PASS | 재렌더 대기 | archive/tools/geometry-equation/production/plans/17_대구오성중_1학기_기말_중3_유사/q14-solution.plan.json · 238fa92d70b8ed1fe727d5445b03940c148010508497628053e39fa45104b5fe |
| 17_풍덕중 q25 해설 | LAYOUT_INVENTORY_INCOMPLETE: tick-x--2-label, tick-x-4-label, tick-y-8-label | 충돌한 눈금 글자는 지우고 A,B,C,V 이름과 좌표 라벨로 모든 꼭짓점 값을 보존 | PASS / PASS | 재렌더 대기 | archive/tools/geometry-equation/production/plans/17_풍덕중_1학기_기말_중3_유사/q25-solution.plan.json · 569ac5a7e9eeb94af7dfcf78e9931f53a41a946ffec513152e7c6d479dfbfdd1 |
| 17_신흥중 q08 해설 | LAYOUT_INVENTORY_INCOMPLETE: dAH-label, H-name | A,B,C,H 점 이름을 명시하고 AH 치수선을 바깥쪽으로 띄우며 캔버스를 넓힘; 20√3 길이 유지 | PASS / PASS | 재렌더 대기 | archive/tools/geometry-equation/production/plans/17_신흥중_2학기_기말_중3_유사/q08-solution.plan.json · 01f9cbaa97f61cb0fd3d762221a6476d685705a7daeec22084450175eebdc544 |
| 17_대구동도중 q24 해설 | DIMENSION_CROSSES_STROKE, DIMENSION_LABEL_AMBIGUOUS_OWNER | AB·PB 치수선을 서로 다른 좌우에 두고 BE·BQ를 위아래로 분리해 겹침 제거; 직사각형·속도·길이 유지 | PASS / PASS | 재렌더 대기 | archive/tools/geometry-equation/production/plans/17_대구동도중_1학기_기말_중3_유사/q24-solution.plan.json · 3368b6e49dadba65fe4a68d7e422c08b2941db144578ae303db173c4aee67088 |
| 17_경북환호여중 q23 문제 | 실물 HOLD: 문제 그림에 답과 동치인 꼭짓점형 식 y=a(x−2)²−1 노출 | 답 식 라벨을 숨김 사유 ANSWER와 중립 이름 f로 바꾸고 주어진 꼭짓점·y절편만 유지 | PASS / PASS | 재렌더 대기 | archive/tools/geometry-equation/production/plans/17_경북환호여중_1학기_기말_중3_유사/q23-problem.plan.json · 413c265af972433172e77087af4b8b696a9f2ca7178a33fac20ab5f0b5fe6092 |
| 17_연향중 q11 문제 | 실물 HOLD: 다섯 포물선 및 a–e 라벨이 모바일에서 작고 겹침 | 세로 표시 범위를 −8…6에서 −4…7로 좁혀 원점 주위의 폭 차와 라벨 간격을 키움; 곡선 계수·색·이름 유지 | PASS / PASS | 재렌더 대기 | archive/tools/geometry-equation/production/plans/17_연향중_1학기_기말_중3_유사/q11-problem.plan.json · b882213975ca1b207e932143920acd2065f99c63e512a7cdf50eaa2d969d463f |
| 17_대구오성중 q09 해설 | 실물 HOLD: 풀이의 P,B,O,A와 실제 그림을 이름 없이 좌표만으로 연결함 | 점 P,A,B,O에 이름을 붙여 현재 정확한 좌표와 사다리꼴 변을 함께 식별 | PASS / PASS | 재렌더 대기 | archive/tools/geometry-equation/production/plans/17_대구오성중_1학기_기말_중3_유사/q09-solution.plan.json · 6cdca8e1d25b8d2a4fa999cbfbc77739f47569b0006281561b0411a50de2c26b |
| 17_연향중 q24 문제 | 실물 HOLD: A,B 곡선 이름과 y축 수치가 빠져 색칠 띠의 넓이를 정할 정보 부족 | 곡선에 A,B를 표시하고 y=−4,0 눈금을 추가; x=−1,3과 두 곡선 사이 음영 유지, 식·정답 넓이는 표시하지 않음 | PASS / PASS | 재렌더 대기 | archive/tools/geometry-equation/production/plans/17_연향중_1학기_기말_중3_유사/q24-problem.plan.json · 136678d37bc91af4d65c5f86baafe68ed174af094879f0c3d2018a0ed27a7d9e |
| 17_연향중 q25 해설 | 실물 HOLD: t=0,5에서 S=0이어도 양 끝이 그래프 축에 닿지 않음 | sourceDomain을 0<t<5의 열린 구간으로 지정하고 5/2,5 및 S=25 눈금을 표시; 원점은 O로 남겨 t=0,S=0과 끝점 표시를 보존 | PASS / PASS | 재렌더 대기 | archive/tools/geometry-equation/production/plans/17_연향중_1학기_기말_중3_유사/q25-solution.plan.json · ea9b31caccdde620e9e1283fdc234a177aab43a5ebcc8156b9635a8ca2f4d076 |

### Holds carried forward

| 문항·역할 | 최신 HOLD 및 필요한 후속 | shallow / full | plan 경로 |
| --- | --- | --- | --- |
| 17_경북환호여중 q12 해설 | LANG_OR_ALT_FAIL만 기록되고 실패한 대체 텍스트/화면 구간이 없다. 현행 plan의 x(초), y(m), 0~2초, 최고점 표시는 최신 main 본문과 맞는다. 판독 근거를 렌더/접근성 담당에서 받아야 수정 여부를 정할 수 있다. | NOT_RUN / NOT_RUN | archive/tools/geometry-equation/production/plans/17_경북환호여중_1학기_기말_중3_유사/q12-solution.plan.json |
| 17_대구동도중 q20 문제 | 이전 장부의 NATIVE_PREVIEW_FAILED가 새 판정으로 해결됐다는 기록이 없다. 현행 main plan에 대한 preview 환경 및 시험지 JS/자산 연결 확인이 필요하고 plan-lint는 preview 실패를 진단하지 않는다. | NOT_RUN / NOT_RUN | archive/tools/geometry-equation/production/plans/17_대구동도중_1학기_기말_중3_유사/q20-problem.plan.json |

- 배치35 후속 플랜 16개는 lint만 완료해 모두 재렌더 대기다. plan 수정만으로 게시/학생 화면 PASS를 주장하지 않는다.
- 원래 렌더 보고서의 6 HOLD 중 q12는 위 보류에 남겼고, q23 problem·q11 problem·q9 solution·q24 problem·q25 solution은 plan 수정 후 재렌더 대기다.

### 후속 수리 후보 (2026-12-03)

- `17_대구동도중_1학기_기말_중3_유사-q20-solution`: D가 제3사분면이던 오류를 모든 꼭짓점의 좌우 반사로 고쳐 JS 풀이의 제4사분면 D에 맞춤. plan SHA-256 `2aacf924eb6eaac627f8e02217ac32c988cbb302f6377a785e9e6de9bda602b7`.
- `17_대구동도중_1학기_기말_중3_유사-q21-solution`: 제2사분면 라벨 공간을 위해 viewport 확대와 강제 힌트 제거. plan SHA-256 `68df5f20f906a78dedec28baeb7290d716e3a0e28c579e22a4c7248ae35a742a`.
- `17_대구동도중_1학기_기말_중3_유사-q24-solution`: PB=7/2를 A-P-B 별도 선분 치수로 보존. plan SHA-256 `9a8560c5d1bd0b87ae52059baa28ddf4f1b06c7c24c066ac2d24d0c6422ba4d7`.
- `17_대구오성중_1학기_기말_중3_유사-q11-solution`: 하단 경계를 확장하고 축 이름 강제 힌트 제거. plan SHA-256 `e1022566aea8f0944087d216ef4fa6efdd9a53353a0b89d325613617df6d3006`.
- 5b9d259f 공식 shallow/full 각 7/7 OK. 재렌더·두 크기 학생 화면 및 점 이름 소유 확인 NOT_RUN.
- 17 경북환호여 q9 해설: g 식 글자 잘림에 x 표시 창을 확장하고 두 곡선·꼭짓점·식을 보존. SHA-256 `2f207db5298973651628a13266907412122e9e369f2563589bd7449c61e0a942`.
- 위 두 건은 5b9d259f 공식 shallow/full 각 2/2 OK. 재렌더·문제 슬롯 및 학생 화면 확인 NOT_RUN.

### #4296 운영 반영 확인 (2026-12-03)

- PR #4296 merge `71f9589cabb2e5918a8aed9f33841f115ea63fae`; 출고 영수증의 승인 plan·SVG SHA-256을 기록한다. CI·배포는 별도 확인.
- `17_대구동도중_1학기_기말_중3_유사-q15-solution`: plan `8f773032ed4e4489de9b95be00d685eec0b8f8fe129996a21f3c96dc370895dd`; SVG `b1046c9c2a5bec36a5bf2a36d3cc112d617b564dcd57c069d7d628a54d48efda`.
- `17_대구동도중_1학기_기말_중3_유사-q18-solution`: plan `588f0b0b69ec3fdac3b2c498928a2070f3000f5e3265fb32cc00993101d74419`; SVG `b9a08130a50eae3a27845b621f4e2f582256996a4b9e001e3e1b7ac8699ba9b6`.
- `17_대구오성중_1학기_기말_중3_유사-q14-solution`: plan `238fa92d70b8ed1fe727d5445b03940c148010508497628053e39fa45104b5fe`; SVG `625e568a59d578d0e74311554757cd46e48bfd1d653167d9a9539b7f6fccb6ae`.

## 추가 재수리와 독립 화면 지적 (2026-12-03)

공식 5b9d259f shallow/full lint PASS. 렌더·학생 화면은 대기 중이며 실제 결과로 갱신한다. plan commit `fc1f310ec0`.

- `17_대구동도중_1학기_기말_중3_유사-q20-solution`: blob `05b8d0e8416937fc4755d049288258288d24ec39`, SHA-256 `3a87cf8ac2827e1ef8a33cb30df6ee39305bbd4b48017f05204c6c009a576246`. 재렌더 대기.
- `17_대구동도중_1학기_기말_중3_유사-q21-solution`: blob `13eaaa2411db32796c3ade3aebd9efcd062bfdc6`, SHA-256 `5d46ac2a5f9a37a2792861501cb0436c45fe8f2968867f713617209da68a0b56`. 재렌더 대기.
- `17_대구동도중_1학기_기말_중3_유사-q24-solution`: blob `48ddfb456b5b4c8964c0e9f8ee6f6fa573a3f4fe`, SHA-256 `6bb6c39eefb72cf85bf81d58e0582d44db62ef56d9c0659536a35adce9117021`. 재렌더 대기.

## 운영 병합 #4301

독립 화면 검수 APPROVE, merge `927d8b0f558bebac2319dc4e1f94c49fea8d56b6`. 배포 결과 별도 확인.

- `17_대구오성중_1학기_기말_중3_유사-q9-solution`: plan SHA-256 `6cdca8e1d25b8d2a4fa999cbfbc77739f47569b0006281561b0411a50de2c26b`; SVG SHA-256 `4db9a92041618a9b6533356c63fc221869db37282951b267434a344bf0306fd2`.
- `17_연향중_1학기_기말_중3_유사-q25-solution`: plan SHA-256 `ea9b31caccdde620e9e1283fdc234a177aab43a5ebcc8156b9635a8ca2f4d076`; SVG SHA-256 `2295163360cd961467275b69cb45a9e533ff84f1563a4f6851d7bb75d92438a2`.

## 운영 병합 #4309

독립 화면 검수 APPROVE, merge `f5ce180af0e62007b4be4023564cc125d8fcab7c`. 배포 결과 별도 확인.

- `17_대구동도중_1학기_기말_중3_유사-q21-solution`: plan SHA-256 `5d46ac2a5f9a37a2792861501cb0436c45fe8f2968867f713617209da68a0b56`; SVG SHA-256 `95ba3c3b7367b9f05fc4edb7613a61e219194fd8b574a0e0b5ee883654edd7d4`.

## 운영 병합 #4310

독립 화면 검수 APPROVE, merge `ac12306105bc72a69a354666daa00d0d7f277b5a`. 배포 결과 별도 확인.

- `17_대구동도중_1학기_기말_중3_유사-q24-solution`: plan SHA-256 `6bb6c39eefb72cf85bf81d58e0582d44db62ef56d9c0659536a35adce9117021`; SVG SHA-256 `779fc3fd423f71bb530d0601f9fb73d9dc20f4ba6e511de15056cca712532125`.

## 정식 300bc 추가 재수리 (2026-12-04)

300bc 공식 shallow/full 각 PASS, 렌더·독립 학생 화면 미확인.

- `17_경북환호여중_1학기_기말_중3_유사-q9-solution`: plan SHA-256 `c499b1e45c2fc0d5db3ee0c1ff4291e6bafee0490bc5e678b687ff8531a29324`.
- `17_대구동도중_1학기_기말_중3_유사-q20-solution`: plan SHA-256 `6dd78b2b19bdcd2162339229982198c4415bdab45f26921da6eba1c3392e38b0`.

## 2026-12-04 운영 반영 #4315

- 대상: `archive/exams/similar/middle/m3/1final/17_경북환호여중_1학기_기말_중3_유사.js`, q23 `problem`
- plan SHA-256: `413c265af972433172e77087af4b8b696a9f2ca7178a33fac20ab5f0b5fe6092`; SVG SHA-256: `50c23667236cb666e9fdee43e4b30325f19c00fe52d334f0fdeaf7bbd5309852`
- PR #4315 merge: `02dd8aae8fe7255f22c0cea4ac2166c4fcc59ea4`; 문제 역할 화면 검수 및 연결 완료. CI·학생 배포 결과는 별도 확인 대상.

## 2026-12-04 운영 반영 #4317

- `archive/exams/similar/middle/m3/1final/17_경북환호여중_1학기_기말_중3_유사.js`, q9 `solution`: plan SHA-256 `c499b1e45c2fc0d5db3ee0c1ff4291e6bafee0490bc5e678b687ff8531a29324`; SVG SHA-256 `4ce442f278a9d94f215cbb3452884bc1b6eb68e63e3b9378f04342ccd504d79a`.
- PR #4317 merge `6890878426b37a3e35dc03c7c59fbb62637583f0`. CI·학생 배포 결과는 별도 확인 대상.
