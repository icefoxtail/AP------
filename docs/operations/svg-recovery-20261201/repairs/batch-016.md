# SVG 배치 16 플랜 수리 기록

- 작업일: 2026-12-02
- 작업 시작 기준 main SHA: c9d47186a2d46bf7f81b5fd3dd143e547216767d
- lint 기준 최신 main SHA: 5c26cd8dc5cc3e28aacb2f5ec7b4b83b216c3937
- 시작 handoff SHA: 19c0553344426c2129d35fcbb08e205806c1ecde
- 렌더 기준 SHA: 652a0279256cff2a2283e2f76a7a12413f704e06
- 공식 검사: `archive/tools/geometry-equation/ops/claude-batch/plan-lint.cjs` (최신 main 5c26cd8)
- 최신 main 기존 21개 plan: shallow 21/21 OK, full 21/21 OK, FAIL 0, SKIP 0
- 수정 plan 7개: shallow 7/7 OK, full 7/7 OK, FAIL 0, SKIP 0
- c9d4718→5c26cd8 변경은 archive 등록 writer뿐이며 SVG 엔진·AUTHOR_GUIDE·plan·이 배치 JS에는 변경이 없다.
- Chromium 렌더·PNG·학생 화면·JS 연결: NOT_RUN (렌더 담당 범위)

## 플랜 수정 7건

| 문항 키 | Plan 경로 | 수정 요약 | shallow | full | 현행 JS 연결 상태 |
| --- | --- | --- | --- | --- | --- |
| 23_순천고_1학기_중간_고1_유사-q19-problem | archive/tools/geometry-equation/production/plans/23_순천고_1학기_중간_고1_유사/q19-problem.plan.json | 원주각 정리로 얻는 ∠ACB의 직각 표식을 제거하고, 발문에 직접 주어진 수선 CD의 직각만 남김. 캡션·대체 설명에서도 파생 직각을 말하지 않음. | OK | OK | 현행 JS의 problemPlanRef는 archive/exams/..._plans/q19-problem.plan.json 복사본이다. renderer가 정본 plan 반영·연결을 확인해야 함. |
| 23_순천여고_1학기_중간_고1_유사-q23-problem | archive/tools/geometry-equation/production/plans/23_순천여고_1학기_중간_고1_유사/q23-problem.plan.json | x축의 −4, 4 눈금과 t=2 예시·0<t<4 범위 캡션을 제거. 그래프와 x축 사이의 직사각형을 설명하며 교점 좌표·범위·최댓값은 문제 그림에 쓰지 않음. | OK | OK | 현행 JS의 problemPlanRef는 archive/exams/..._plans/q23-problem.plan.json 복사본이다. renderer가 정본 plan 반영·연결을 확인해야 함. |
| 23_충무고_1학기_중간_고1_유사-q17-problem | archive/tools/geometry-equation/production/plans/23_충무고_1학기_중간_고1_유사/q17-problem.plan.json | AC와 혼동될 수 있던 AI=5 식 라벨을 제거하고, AI 선분만 오른쪽 확대 callout에 BAR 치수로 표시. 대체 설명과 source mapping도 callout에 맞춤. | OK | OK | 현행 JS의 problemPlanRef는 archive/exams/..._plans/q17-problem.plan.json 복사본이다. renderer가 정본 plan 반영·연결을 확인해야 함. |
| 23_연향중_2학기_기말_중3_기출-q18-problem | archive/tools/geometry-equation/production/plans/23_연향중_2학기_기말_중3_기출/q18-problem.plan.json | 세로축 제목 `이번달(시간)`을 `이번달`로 줄이고 caption·대체 설명에 봉사시간 의미를 유지. | OK | OK | 현행 JS는 q18.png를 쓰고 plan ref가 없다. renderer가 수정 plan 연결 후 화면 재확인. |
| 23_연향중_2학기_기말_중3_기출-q20-problem | archive/tools/geometry-equation/production/plans/23_연향중_2학기_기말_중3_기출/q20-problem.plan.json | 세로축 제목 `오른쪽 눈 시력`을 `오른쪽 시력`으로 줄임. 좌우 축 구분과 점 자료는 유지. | OK | OK | 현행 JS는 q20.png를 쓰고 problemPlanRef가 없다. renderer가 수정 plan 연결 후 화면 재확인. |
| 23_연향중_2학기_기말_중3_기출-q24-problem | archive/tools/geometry-equation/production/plans/23_연향중_2학기_기말_중3_기출/q24-problem.plan.json | 세로축 제목을 `팔굽혀펴기 횟수(회)`에서 `횟수(회)`로 줄임. 자료점·A~D 표시는 유지. | OK | OK | 현행 JS는 q24.png를 쓰고 problemPlanRef가 없다. renderer가 수정 plan 연결 후 화면 재확인. |
| 23_연향중_2학기_기말_중3_기출-q24-solution | archive/tools/geometry-equation/production/plans/23_연향중_2학기_기말_중3_기출/q24-solution.plan.json | 세로축 제목을 `팔굽혀펴기 횟수(회)`에서 `횟수(회)`로 줄임. 점 자료·A~D 강조와 해설 추세 화살표는 유지. | OK | OK | 현행 JS는 q24.png를 쓰며 solution plan ref가 없다. renderer가 수정 plan 연결 후 화면 재확인. |

## 이전 렌더 실패 15건의 현재 상태

| 문항 키 | 당시 렌더 오류 | 최신 main plan-lint | 현행 JS·plan-only 판단 | 남은 조치 |
| --- | --- | --- | --- | --- |
| 23_왕운중_2학기_중간_중2_수학-q16-solution | LAYOUT_INVENTORY_INCOMPLETE (result10-label) | OK | JS는 q16.png를 표시하고 solutionPlanRef가 없음. | 현재 링크로는 SVG가 노출되지 않음. renderer가 재연결 여부를 확인. |
| 23_순여중_2학기_기말_중3_기출-q20-problem | STAT_LABELS_TOO_CLOSE (x-tick-9/10) | OK | 90·100 눈금 충돌. 원본 10점 간격·동일 단위 축은 보존해야 하고 SCATTER 계약에 눈금 라벨의 줄바꿈·선택 숨김 필드가 없음. JS는 q20.png를 사용. | plan-only 안전 수정 없음. tick-label 배치/선택 표시 기능 또는 새 화면 재확인이 필요. |
| 23_연향중_2학기_기말_중3_기출-q18-problem | STAT_LABEL_OUT_OF_BOUNDS (y-title) | OK | 수정 plan의 짧은 세로축 제목은 수정 7개 lint 통과. JS는 q18.png를 사용. | renderer가 수정 plan으로 재렌더. |
| 23_연향중_2학기_기말_중3_기출-q20-problem | STAT_LABEL_OUT_OF_BOUNDS (y-title) | OK | 수정 plan의 짧은 세로축 제목은 수정 7개 lint 통과. JS는 q20.png를 사용. | renderer가 수정 plan으로 재렌더. |
| 23_연향중_2학기_기말_중3_기출-q24-problem | STAT_LABEL_OUT_OF_BOUNDS (y-title) | OK | 수정 plan의 짧은 세로축 제목은 수정 7개 lint 통과. JS는 q24.png를 사용. | renderer가 수정 plan으로 재렌더. |
| 23_연향중_2학기_기말_중3_기출-q24-solution | STAT_LABEL_OUT_OF_BOUNDS (y-title) | OK | 수정 plan의 짧은 세로축 제목은 수정 7개 lint 통과. JS는 q24.png를 사용하며 solutionPlanRef가 없음. | renderer가 수정 plan으로 재렌더·연결. |
| 23_풍덕중_2학기_기말_중3_기출-q7-problem | COMPOSITE_PANEL_NOT_COMPOSED / LAYOUT_INVENTORY_INCOMPLETE (ab) | OK | JS는 q7.png를 사용하고 problemPlanRef가 없음. | 실제 SVG 재구성 후 패널 라벨 위치를 renderer가 확인. |
| 23_풍덕중_2학기_기말_중3_기출-q17-problem | LAYOUT_INVENTORY_INCOMPLETE (E/I/O/P 이름, bc) | OK | JS는 q17.png를 사용하고 problemPlanRef가 없음. | 실제 SVG 재구성 후 점 이름·선분 라벨 공간을 renderer가 확인. |
| 23_매산고_1학기_중간_고1_유사-q16-solution | LAYOUT_INVENTORY_INCOMPLETE (F-name, curve-f-equation) | OK | 현행 JS 문항에 image·solutionPlanRef가 없음. | 현재 연결되지 않은 과거 렌더 실패로 보류. 필요 시 renderer가 연결 후 재검. |
| 23_매산고_1학기_중간_고1_유사-q20-solution-second | LAYOUT_INVENTORY_INCOMPLETE (A-name) | OK | 현행 JS의 solutionPlanRef는 q20-solution-first를 가리켜 이 second plan을 쓰지 않음. | 현재 ref와 다른 과거 plan의 실패이므로 보류. |
| 23_여수여고_1학기_중간_고1_유사-q17-solution | LAYOUT_INVENTORY_INCOMPLETE (tick-y-9-label) | OK | 현행 JS는 q17-problem.svg와 problemPlanRef만 사용하고 solutionPlanRef가 없음. | solution plan은 현재 연결되지 않음. renderer 확인. |
| 23_여천고_1학기_중간_고1_유사-q18-solution | LAYOUT_INVENTORY_INCOMPLETE (sample-note) | OK | 현행 JS는 q18-problem plan ref만 있고 solution plan ref가 없음. | solution plan은 현재 연결되지 않음. renderer 확인. |
| 23_제일고_1학기_중간_고1_유사-q21-solution | COORDINATE_PANEL_TOO_TALL | OK | 현행 JS 문항에 image·solutionPlanRef가 없음. | 현재 연결되지 않은 과거 렌더 실패로 보류. 필요 시 renderer가 연결 후 재검. |
| 23_제일고_1학기_중간_고1_유사-q22-solution | COORDINATE_PANEL_TOO_TALL | OK | 현행 JS 문항에 image·solutionPlanRef가 없음. | 현재 연결되지 않은 과거 렌더 실패로 보류. 필요 시 renderer가 연결 후 재검. |
| 23_충무고_1학기_중간_고1_유사-q17-solution | LAYOUT_INVENTORY_INCOMPLETE (B/D/F 이름, AI, radius) | OK | 현행 JS에는 q17-problemPlanRef만 있고 solution plan ref가 없음. | solution plan은 현재 연결되지 않음. renderer 확인. |

## 게시 보류 6건

| 문항 키 | 원장 사유 | 처리 |
| --- | --- | --- |
| 23_순천고_1학기_중간_고1_유사-q19-problem | 문제 그림이 원주각의 직각을 선노출 | plan에서 파생 직각 표식과 직접 설명을 제거. JS의 legacy planRef와 정본 동기화는 renderer 확인. |
| 23_순천여고_1학기_중간_고1_유사-q23-problem | 근의 좌표·구간·t=2 예시 노출 및 직사각형 위치 설명 오류 | plan의 눈금·caption을 고쳐 좌표와 범위를 감추고, 그래프와 x축 사이 관계로 설명. JS의 legacy planRef와 정본 동기화는 renderer 확인. |
| 23_제일고_1학기_중간_고1_유사-q21-problem | 대체 설명의 직각 표식과 실제 그림이 다름 | 현재 plan은 이미 rightAngles `[A,C,B]`를 선언하고 full lint OK. 현행 JS는 image/plan ref가 없어 화면에 연결되지 않음. renderer가 생성 SVG의 직각 표식과 설명을 확인해야 함. |
| 23_충무고_1학기_중간_고1_유사-q17-problem | AI=5의 치수 지시가 AC와 혼동됨 | plan에서 AI 선분만 확대 callout으로 분리하고 치수 BAR 적용. JS의 legacy planRef와 정본 동기화 및 화면 재확인은 renderer 범위. |
| 23_풍덕중_2학기_기말_중3_기출-q13-problem | EXISTING_VISUAL_OR_MULTIIMAGE_MAPPING | 현행 JS는 q13.png를 사용하고 problemPlanRef가 없음. 기존 이미지 매핑을 바꾸지 않고 renderer에 남김. |
| 23_순천여고_1학기_중간_고1_유사-q22-solution | STUDENT_LANGUAGE_FAILED | 현행 JS는 q22-problem.svg와 problemPlanRef만 연결하고 solution plan ref가 없음. 실제 해설 SVG 언어 확인·연결은 renderer에 남김. |