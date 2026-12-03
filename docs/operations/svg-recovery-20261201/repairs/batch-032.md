# SVG 32배치 플랜 수리 기록

## 기준 및 검사

- 기준 main: 59d0f51099ad53ce749cae4ef905ecd7003c5884 (batch-032 대조 전과 기록 전 origin/main fetch에서 동일 확인)
- 수리 브랜치 시작점: 25c7ac5ca40016f70b8420b285c5fc532738cc7d
- 근거: batch-032.md, 각 현행 시험지 JS와 plan, 현 main의 archive/tools/geometry-equation/production/AUTHOR_GUIDE.md, docs/agents/visual-svg.md.
- 수정: 렌더 실패 중 plan 수리 6건, 게시 보류 중 plan 수리 9건, 총 15개 plan.
- 최신 main에서 이미 해결된 41건은 건너뛰었다. batch-032.md는 수정하지 않았다.
- 공식 검사: main 59d0f51099ad53ce749cae4ef905ecd7003c5884의 archive/tools/geometry-equation/ops/claude-batch/plan-lint.cjs.
  - 최종 shallow: 15개 중 OK 15, FAIL 0, SKIP 0.
  - 최종 full(기본 실행): 15개 중 OK 15, FAIL 0, SKIP 0.
  - Wangwoon q15는 점 A/B를 requiredPoints로 옮기는 중 polygon 참조 실패가 나서 원래 overlay 점 연결을 복원하고 coordinatePlacement=PANEL로 좌표 라벨만 띠로 옮긴 뒤 최종 15개를 다시 검사했다.
- Chromium 렌더, PNG 확인, 시험지 JS 연결 및 main 병합: NOT_RUN (렌더 담당 범위).

## 수정한 plan

| 문항 키 | plan 경로 | 수정 요약 |
|---|---|---|
| 19_신흥중_1학기_기말_중3_유사-q18-problem | archive/tools/geometry-equation/production/plans/19_신흥중_1학기_기말_중3_유사/q18-problem.plan.json | 핵심 눈금 -1, -1/2, 1/2, 1은 유지하며 필요한 범위에 그래프 창을 맞춰 x=-0.5 라벨 겹침을 해소했다. 문제용 caption/alt에서 근 구간 정보를 직접 밝히지 않도록 바꿨다. |
| 19_연향중_1학기_기말_중3_유사-q9-solution | archive/tools/geometry-equation/production/plans/19_연향중_1학기_기말_중3_유사/q09-solution.plan.json | 긴 곡선 식 라벨을 h(t)로 줄이고 축 이름을 t(초), h(m)으로 표시했다. 기준 높이와 시간 구간을 설명하는 학생용 문장을 정리했다. |
| 19_동산여중_2학기_기말_중3_유사-q23-solution | archive/tools/geometry-equation/production/plans/19_동산여중_2학기_기말_중3_유사/q23-solution.plan.json | 좌표 캔버스를 키우고 기본 눈금 라벨을 비웠다. 주어진 ∠TOA=42°와 같은 광선을 쓰는 중복 결론각 ∠BOA=42° 표식을 제거해 A 이름과 h₂ 길이 라벨의 공간을 확보했다. |
| 19_연향중_2학기_기말_중3_유사-q5-problem | archive/tools/geometry-equation/production/plans/19_연향중_2학기_기말_중3_유사/q05-problem.plan.json | 정확한 사분원·삼각형 관계를 유지하며 캔버스를 넓혀 A 이름 라벨의 여백을 확보했다. |
| 19_연향중_2학기_기말_중3_유사-q3-solution | archive/tools/geometry-equation/production/plans/19_연향중_2학기_기말_중3_유사/q03-solution.plan.json | 공간대각선 AG=7 치수 라벨을 도형 위쪽으로 옮겼다. |
| 19_연향중_2학기_기말_중3_유사-q5-solution | archive/tools/geometry-equation/production/plans/19_연향중_2학기_기말_중3_유사/q05-solution.plan.json | A 이름 라벨과 변 길이 표시가 들어갈 캔버스 여백을 넓혔다. |
| 19_서울가산중_1학기_기말_중3_유사-q20-problem | archive/tools/geometry-equation/production/plans/19_서울가산중_1학기_기말_중3_유사/q20-problem.plan.json | title/description에 꼭짓점·y절편의 답 유도 표현을 없애고 주어진 그래프를 중립적으로 설명했다. |
| 19_서울가산중_1학기_기말_중3_유사-q20-solution | archive/tools/geometry-equation/production/plans/19_서울가산중_1학기_기말_중3_유사/q20-solution.plan.json | 포물선의 수평 이동, 일정한 가로 폭 5와 세로 범위 9를 이용해 넓이를 구하는 학생용 설명으로 고쳤다. |
| 19_신흥중_1학기_기말_중3_유사-q17-solution | archive/tools/geometry-equation/production/plans/19_신흥중_1학기_기말_중3_유사/q17-solution.plan.json | 꼭짓점·y절편으로 계수를 구하고 x=1의 함숫값이 a+b+c임을 설명하도록 caption/alt를 정리했다. |
| 19_신흥중_1학기_기말_중3_유사-q20-solution | archive/tools/geometry-equation/production/plans/19_신흥중_1학기_기말_중3_유사/q20-solution.plan.json | 두 바닥점의 중점이 대칭축이고 그 위치의 높이가 80cm임을 단계가 드러나는 문장으로 바꿨다. |
| 19_신흥중_1학기_기말_중3_유사-q24-problem | archive/tools/geometry-equation/production/plans/19_신흥중_1학기_기말_중3_유사/q24-problem.plan.json | 숫자 답은 추가하지 않고 A=꼭짓점, B=y절편, C=양의 x절편이라는 학생용 alt 설명을 보강했다. |
| 19_연향중_1학기_기말_중3_유사-q12-problem | archive/tools/geometry-equation/production/plans/19_연향중_1학기_기말_중3_유사/q12-problem.plan.json | 문제의 두 시각 조건인 꼭짓점 x좌표 -2와 y절편 12를 alt에 보강했다. a, p, a+p의 값은 쓰지 않았다. |
| 19_연향중_1학기_기말_중3_유사-q23-problem | archive/tools/geometry-equation/production/plans/19_연향중_1학기_기말_중3_유사/q23-problem.plan.json | 풀이에서 얻는 x절편 2의 숫자 눈금만 제거하고 직선·주어진 y절편 6·임의 점 P와 직사각형은 유지했다. |
| 19_이수중_1학기_기말_중3_유사-q17-solution | archive/tools/geometry-equation/production/plans/19_이수중_1학기_기말_중3_유사/q17-solution.plan.json | 그래프 축을 x/y 대신 시간 t(초)와 높이 h(m)로 표시했다. |
| 19_왕운중_1학기_기말_중3_유사-q15-solution | archive/tools/geometry-equation/production/plans/19_왕운중_1학기_기말_중3_유사/q15-solution.plan.json | overlay 점 A/B와 삼각형 참조를 유지한 채 좌표 라벨을 그래프 위 PANEL로 옮겨 A(-2,4)와 y절편 P(0,6)의 오독을 줄였다. |

## 남은 조치

### 렌더/계획 밖 원인

| 문항 키 | plan 경로 | 관측 오류 | 다음 조치 |
|---|---|---|---|
| 19_연향중_2학기_기말_중3_유사-q3-problem | archive/tools/geometry-equation/production/plans/19_연향중_2학기_기말_중3_유사/q03-problem.plan.json | POLICY_PROVENANCE_MISMATCH: COMPOSITE_PANEL_SVG_MISMATCH | capture/provenance에 결속된 composite SVG가 실제 SVG와 맞도록 렌더 담당이 증거와 지문을 재확인한다. |

### 게시 보류 중 JS 조판 후속

| 문항 키 | plan 경로 | 남은 사유 / 다음 조치 |
|---|---|---|
| 19_동산중_1학기_기말_중3_유사-q23-solution | archive/tools/geometry-equation/production/plans/19_동산중_1학기_기말_중3_유사/q23-solution.plan.json | 모바일 해설에서 aligned 계산식 줄바꿈이 겹친다. 입력 JS의 행 구분과 학생 화면 조판을 렌더 담당이 수리·확인한다. |
| 19_왕운중_1학기_기말_중3_유사-q15-solution | archive/tools/geometry-equation/production/plans/19_왕운중_1학기_기말_중3_유사/q15-solution.plan.json | 좌표 라벨 plan 배치는 수리했지만 모바일 넓이 식과 뒤 문장의 겹침은 남는다. JS 해설 조판을 수리한 뒤 렌더 확인한다. |
| 19_이수중_1학기_기말_중3_유사-q14-solution | archive/tools/geometry-equation/production/plans/19_이수중_1학기_기말_중3_유사/q14-solution.plan.json | 표준형 변형 aligned 식과 뒤 문장이 모바일에서 겹친다. 입력 JS 조판을 수리·확인한다. |
| 19_이수중_1학기_기말_중3_유사-q22-solution | archive/tools/geometry-equation/production/plans/19_이수중_1학기_기말_중3_유사/q22-solution.plan.json | aligned 계산식 줄바꿈이 모바일에서 겹친다. 입력 JS 조판을 수리·확인한다. |

## 2026-12-03 최신 재렌더 판정 후속 수리 (origin/main 26d6fdc5)

- 기준: `origin/main` `26d6fdc5855e74212d04c413b7ab8d8c82a7bbe2`의 실제 문항 발문·보기·정답·해설과 같은 revision의 plan을 확인했다. peer H 재렌더 결과 4실패·6HOLD 중 plan으로 고칠 수 있는 7건을 최신 main plan 위에서 수정했다.
- 공식 검사: 최신 main의 `archive/tools/geometry-equation/ops/claude-batch/plan-lint.cjs`로 shallow 7/7 OK, FAIL 0, SKIP 0; full 7/7 OK, FAIL 0, SKIP 0.
- 표의 7건은 전부 `재렌더 대기`. Chromium/PNG 확인, JS 이미지 연결, 게시 및 main 병합은 NOT_RUN이다.

| 문항·역할 | 최신 판정의 원래 실패·보류 사유 | 수정 내용 | shallow / full | 수정 plan 경로 · SHA-256 | 상태 |
|---|---|---|---|---|---|
| 19_연향중_2학기_기말_중3_유사 q5 problem | LAYOUT_INVENTORY_INCOMPLETE: `A-name` | 캔버스를 720×560으로 넓히고 A 이름을 위쪽-왼쪽으로 우선 배치하도록 힌트를 추가. 대체 텍스트에 사분원, 두 수선, 주어진 각 a·b를 정확히 설명 | OK / OK | `archive/tools/geometry-equation/production/plans/19_연향중_2학기_기말_중3_유사/q05-problem.plan.json` · `823793dd18494f7005eb025e6620c06093b5ebda151b576926b077dbf557ae63` | 재렌더 대기 |
| 19_연향중_2학기_기말_중3_유사 q5 solution | LAYOUT_INVENTORY_INCOMPLETE: `A-name` | 문제 플랜과 같은 캔버스·A 이름 힌트를 적용. 대체 텍스트를 두 직각삼각형의 해설 길이 AB=1/2, CD=√3/3에 맞게 정리 | OK / OK | `archive/tools/geometry-equation/production/plans/19_연향중_2학기_기말_중3_유사/q05-solution.plan.json` · `2b20a46a6c181970efa702aa4a94abadfdedf36317d00ef8f0781d3a10a06b98` | 재렌더 대기 |
| 19_신흥중_1학기_기말_중3_유사 q18 problem | HOLD: 대체 텍스트가 꼭짓점이 x축 위라고 잘못 설명해 두 x절편 정보와 모순 | 최신 main의 곡선·눈금은 유지하고 캡션·대체 텍스트를 좌표축과 아래로 열린 포물선 개형만 설명하도록 바꿈. 근 구간, 계수, 정답은 대체 텍스트에 넣지 않음 | OK / OK | `archive/tools/geometry-equation/production/plans/19_신흥중_1학기_기말_중3_유사/q18-problem.plan.json` · `7064d2c83ccdf2c2d8d869445b27c43545aacbf9e5c4fa563efc28938edee4cf` | 재렌더 대기 |
| 19_동산여중_2학기_기말_중3_유사 q23 solution | HOLD: 점 A 이름이 호 위 실제 점에서 떨어져 x=1 직선 부근에 놓임; 캡션·대체 텍스트가 내부 문구 | `A-name`을 점 가까운 위쪽-왼쪽으로 우선 배치하고, 설명을 중심각·호 위 A·좌표·x=1의 교점 높이가 sin·cos·tan 값에 대응하는 학생용 문장으로 교체 | OK / OK | `archive/tools/geometry-equation/production/plans/19_동산여중_2학기_기말_중3_유사/q23-solution.plan.json` · `3ba24137db1e4eae5cebfba72b01703a2515ef6b4f835613eb76976a4e5569a2` | 재렌더 대기 |
| 19_신흥중_1학기_기말_중3_유사 q17 solution | HOLD: x=1의 검은 점에 함숫값 −4/3이 표시되지 않음 | required point T의 exactCoordinates를 (1,−4/3)로 지정하고 좌표 띠에 세 핵심점을 표시. 해설 캡션·대체 텍스트에서 T의 높이와 f(1)=a+b+c 관계를 명확히 함 | OK / OK | `archive/tools/geometry-equation/production/plans/19_신흥중_1학기_기말_중3_유사/q17-solution.plan.json` · `f3133e4eae61adf2488baf90b58d45db7d0cf452d1f0b1d369a83e84a894120a` | 재렌더 대기 |
| 19_연향중_1학기_기말_중3_유사 q23 problem | HOLD: 직선 domain [0,2]가 x절편 사이에서 끝나 원문의 직선 y=−3x+6 전체를 보이지 않음 | 곡선 domain을 표시창 범위 [-1,3]으로 연장하고, 계산으로 얻는 x절편 2의 숫자 눈금은 제거했다. 주어진 y절편 6과 임의점 P·직사각형은 유지하고 P 좌표·최댓값은 설명에 넣지 않음 | OK / OK | `archive/tools/geometry-equation/production/plans/19_연향중_1학기_기말_중3_유사/q23-problem.plan.json` · `ef8520c4239715aa9ebc87bf2de0ee983dfe739b5e7fb8009aae8c6fa2228876` | 재렌더 대기 |
| 19_왕운중_1학기_기말_중3_유사 q15 solution | HOLD: alt가 OP=6을 공통 높이라 잘못 설명하고 A(−2,4) 좌표 라벨이 점에서 떨어짐 | OP=6을 △AOP·△BOP의 공통 밑변으로 정정하고 수직 높이 2·3을 설명. PANEL 좌표 띠를 제거하고 `A-coordinate`를 점 가까이 배치하도록 힌트 추가 | OK / OK | `archive/tools/geometry-equation/production/plans/19_왕운중_1학기_기말_중3_유사/q15-solution.plan.json` · `0661baa63ac5790faf84fd59af0a3a2389f507644fbf2006c294132608075178` | 재렌더 대기 |

### 남은 보류 및 최신 main에서 supersede된 항목

- `19_연향중_1학기_기말_중3_유사 q9 solution` — 원래 `EQUAL_UNIT_SCALE_MISMATCH`. 최신 main JS는 높이(m)와 시간(초)의 그래프이고 현재 plan은 multi-curve 자동 축척이다. 오류는 완성 SVG의 실제 눈금 비를 읽은 렌더 관측 오류다. 이 capability에는 서로 다른 물리 단위의 `axisScale` 저자 설정 계약이 없으므로, 렌더 SVG를 확인할 수 있는 담당이 출력·관측기/엔진 경로를 확인해야 한다. plan만 임의로 찌그러뜨리지 않고 보류.
- `19_연향중_1학기_기말_중3_유사 q3 problem` — 이전 장부의 `POLICY_PROVENANCE_MISMATCH: COMPOSITE_PANEL_SVG_MISMATCH`. plan 수리 근거가 아니라 합성 SVG와 capture provenance가 불일치한 렌더 증거 문제다. 같은 입력을 렌더하고 SVG·provenance 결속을 확인해야 하므로 보류.
- `19_서울가산중_1학기_기말_중3_유사 q20 problem` — 390px 화면에서 3, −4, 5 눈금을 읽기 어렵다는 HOLD. 최신 main 문항에는 `problemPlanRef`만 있고 `image`가 없다. 학생용 image 연결과 모바일 표시 크기 설정(예: 적절한 imageSizeOverride)을 한 뒤 390px 화면 확인이 필요하므로 본문 수정 보류.
- `19_이수중_1학기_기말_중3_유사 q14 solution`, `q22 solution` — 기존 장부의 aligned 수식과 뒤 문장이 모바일 화면에서 겹치는 HOLD. plan이 아닌 문항 JS의 해설 줄바꿈/수식 조판 수정과 모바일 확인이 필요하므로 본문 수정 보류.
- 위 7개 수정 plan의 JS asset 연결도 후속 본문 작업이다. 최신 main에서 q5 problem·q18 problem·Yeonhyang q23 problem은 `problemPlanRef`만 있고 `image`가 없으며, q5 solution·Dongsan q23 solution·Shinheung q17 solution·Wangun q15 solution은 `solutionImage`가 없다. 플랜 lint는 통과했고 모두 `재렌더 대기`로 기록했으며, 이미지 필드 연결은 이 작업 범위에서 하지 않았다.
- `19_연향중_2학기_기말_중3_유사 q3 solution` — 이전 실패 `SOLID_LABELS_NO_ROOM:dim-4-label`은 최신 main plan에서 AG 치수의 강제 `side:TOP`이 제거된 판본으로 바뀌었다. 그 실패 입력 판본이 supersede되어 추가 수리하지 않았으며, 최신 plan 렌더 확인만 대기.

- 재렌더·PNG 확인·JS/본문 수정·engine 변경·게시·main 병합: NOT_RUN.

## 후속 재렌더 보정 후보 (2026-12-03)

- 19 동산여중 q23 해설: A 이름·각 라벨·h2 미배치에 캔버스 확대와 이름 힌트 제거. OT와 OB가 같은 반직선이므로 중복된 42° 표기 하나만 정리하고 나머지 동일 각·좌표·높이를 보존했다. SHA-256 `7d40368e039931a9e511f1e66ca3e899e0d2fdf527720efd6041e18613da5f0e`.
- 위 건과 batch31 q7은 5b9d259f 공식 lint shallow/full 각 2/2 OK. 실제 재렌더·학생 화면 확인 NOT_RUN.
- 19 신흥중 1기말 q18 문제: x=-1/2 눈금 미배치에 다른 눈금과 부호 조건을 보존하며 y 창을 조정. 대표 개형으로 현재 해설의 부호 조건은 일치하나 이전 원 그림과의 동일성은 EVIDENCE_DEBT. SHA-256 `8821fa9f48827f07d6e6f4269c5ec64e77426991af7cac6e0f9afcf1d249fa90`.
- 19 연향중 2기말 q5 문제·해설: A 이름 미배치에 캔버스 확대, 이름 힌트 제거. 해설에만 임의로 그린 a=30° 예시임을 명시하고 일반적 관계와 혼동하지 않도록 설명. 문제 SHA-256 `3652528947a973e5db3dd8671e219bdb7433a94392e741d93f816e0a6cb9eae2`, 해설 `9a1c083c55b826e933f99556cac9bbbd39f815c5432493d1ec975823a43424a6`.
- 19 왕운중 1기말 q15 해설: 미등록 A-coordinate 힌트를 제거하고 A·B·P 좌표는 보존. SHA-256 `9457ec0cebf307fda17d38921be4c05b9056d6518a6e1d276f21aba68358a6f9`.
- 위 4건은 현행 5b9d259f shallow/full 각 4/4 OK. 재렌더·문제 슬롯·학생 화면 확인 NOT_RUN.

### 재시도 후 추가 보정 후보 (2026-12-03)

- `19_동산여중_2학기_기말_중3_유사-q23-solution`: A 이름을 호 위 A 방향으로 유도, x=1 교점과 구별 재검 필수. plan SHA-256 `8f003a5dc30a01421567c4142a9da9493c3d1033478be83a514410435debf366`.
- `19_신흥중_1학기_기말_중3_유사-q18-problem`: 부호를 유지하면서 x·y 표시 창 축소, 원 그림과 동일성 EVIDENCE_DEBT. plan SHA-256 `04306f01f20f71ff73c9dac2d0009652d2cb2c718cc6c106d49a69cf481c16a5`.
- `19_연향중_2학기_기말_중3_유사-q5-problem`: 사분원과 직각삼각형 전체를 강체 90° 회전. plan SHA-256 `0633e851d800dcdfdba2aefe9abe98b4173bae3b848b84c07ae13abe4f16c2cd`.
- `19_연향중_2학기_기말_중3_유사-q5-solution`: 문제와 같은 강체 회전 및 a=30° 예시 표기 유지. plan SHA-256 `c50767f27e755347ac3bab6711ddc00b8cc3d1b08ddc4dd0434bb88947e129c0`.
- 현행 5b9d259f 공식 lint shallow/full 각 18/18 OK. 위 후보의 실제 재렌더·학생 화면·문제 슬롯 또는 기존 시각 HOLD 해소 확인은 NOT_RUN.

### 후속 수리 후보 (2026-12-03)

- `19_왕운중_1학기_기말_중3_유사-q15-solution`: 실물 검수에서 P가 A 근처로 오독되는 문제에 실제 P(0,6)에서 출발하는 좌표 지시선 적용. plan SHA-256 `f17f13f3d4dc1f6c58a59a3ece5398bb060a036a29171a600e4e62b6f938981c`.
- 5b9d259f 공식 shallow/full 각 7/7 OK. 재렌더·두 크기 학생 화면 및 점 이름 소유 확인 NOT_RUN.
- 왕운 q15 해설의 A/P 점 이름 오소유 HOLD에 대해 최신 좌표 띠 지시를 적용했다. 다항 graph의 named requiredPoints A(−2,4), B(3,9)를 `coordinatePlacement:PANEL`로 보존하고 P(0,6)는 실제 점에 닿는 지시선으로 표시한다. 기존 삼각형 영역은 같은 좌표의 이름 없는 보조점을 참조한다. plan SHA-256 `619d54117de0c65a2665e0b373fd4f11e1b195999b40405c9b0fbfb3c3253564`; 5b9d259f 공식 shallow/full 각 1/1 OK. 좌표 띠·중복 점·점 이름 소유 및 두 크기 화면 재렌더 확인 NOT_RUN.

## 운영 병합 #4308

독립 화면 검수 APPROVE, merge `d246e02bd857f2414cdf4be541fb043e2faaf118`. 배포 결과 별도 확인.

- `19_왕운중_1학기_기말_중3_유사-q15-solution`: plan SHA-256 `619d54117de0c65a2665e0b373fd4f11e1b195999b40405c9b0fbfb3c3253564`; SVG SHA-256 `6ffcd2137133e67fc52a620f73655f50f018b8592f408456d525555948766caa`.
