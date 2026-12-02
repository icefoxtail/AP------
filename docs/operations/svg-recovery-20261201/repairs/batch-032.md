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
