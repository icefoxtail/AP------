# Peer A 배치 002 수리본 재렌더 결과

대상 23건: 렌더 성공 18·실패 5, 성공 중 main 반영 16·HOLD/기존 그림 유지 2. 이전 원장 결과와 구분한다.

- PR #4197: https://github.com/icefoxtail/AP------/pull/4197 · head 19d3a77a13d646ef54250ac0a5a5342012976883 · merge f3e9aefab6bc504526d915ff5d0b010854397736
- PR #4199: https://github.com/icefoxtail/AP------/pull/4199 · head 6ad40a77abb359032014e40e1cd06e3321cb0989 · merge 8647ddce0e8ba4726ece34c8e2027639cde51de7
- PR #4202: https://github.com/icefoxtail/AP------/pull/4202 · head 373cda98f7c576b6e25e9fe447b630ff9cf8a38f · merge 6e90c0c3674060b236ac30f62cb8f463f449f61e
- source pin: 69253ce5d68f30fb123f10db1a8bf11c18b0276a
- repair pin: 60d3abf448889510a71556319ef84c5acd05e45f
- 실제 1440·390 독립 검수, 문제 gate PASS_CONDITIONAL 및 main readback 확인. 기존 legacy·반대 역할 보존. CI·학생 배포 NOT_RUN.

## main 반영 16건
- 26_팔마고_1학기_기말_고1_유사-q12-solution-a8
- 26_팔마고_1학기_기말_고1_유사-q14-solution-k5
- 26_강남여고_1학기_중간_고1_유사2-q7-solution
- 26_매산고_1학기_중간_고1_유사2-q18-problem
- 26_매산고_1학기_중간_고1_유사2-q11-solution
- 26_매산여고_1학기_중간_고1_유사-q13-solution
- 26_매산여고_1학기_중간_고1_유사2-q13-solution
- 26_팔마고_1학기_중간_고1_유사2-q5-solution
- 26_효천고_1학기_중간_고1_유사2-q9-solution
- 26_효천고_1학기_중간_고1_유사2-q17-solution
- 26_순천고_1학기_기말_고2_대수_유사-q22-solution
- 26_순천고_1학기_중간_고2_대수_유사2-q22-solution
- 26_제일고_1학기_중간_고2_대수_유사-q18-solution
- 26_효천고_1학기_중간_고2_대수_유사-q16-solution
- 26_효천고_1학기_중간_고2_대수_유사2-q16-solution
- 26_제일고_1학기_기말_고2_대수_유사2-q16-problem

## 렌더 실패 5건
- 26_매산여고_1학기_중간_고1_유사2-q19-solution — compose / LAYOUT_INVENTORY_INCOMPLETE: {"status":"LAYOUT_INVENTORY_INCOMPLETE","detail":{"unresolved":["B-coordinates"],"suppressed":[]}}
- 26_순천고_1학기_기말_고2_대수_유사-q17-solution — compose / LAYOUT_INVENTORY_INCOMPLETE: {"status":"LAYOUT_INVENTORY_INCOMPLETE","detail":{"unresolved":["tick-x-6.283185307-label","tick-x-9.424777961-label"],"suppressed":[]}}
- 26_효천고_1학기_중간_고2_대수_유사-q15-solution — compose / LAYOUT_INVENTORY_INCOMPLETE: {"status":"LAYOUT_INVENTORY_INCOMPLETE","detail":{"unresolved":["M-coordinates"],"suppressed":[]}}
- 26_효천고_1학기_중간_고2_대수_유사2-q15-solution — compose / LAYOUT_INVENTORY_INCOMPLETE: {"status":"LAYOUT_INVENTORY_INCOMPLETE","detail":{"unresolved":["M-coordinates"],"suppressed":[]}}
- 26_효천고_1학기_중간_고2_대수_유사2-q23-solution — compose / LAYOUT_INVENTORY_INCOMPLETE: {"status":"LAYOUT_INVENTORY_INCOMPLETE","detail":{"unresolved":["D-coordinates"],"suppressed":[]}}

## HOLD/기존 그림 유지 2건
- 26_금당고_1학기_중간_고1_유사2-q14-problem — 두 x절편 (−3,0), (3,0) 라벨이 포물선 교점보다 안쪽 직사각형의 밑꼭짓점 근처에 붙어 해당 점의 좌표로 오인된다.
- 26_순천고_1학기_기말_고1_유사-q18-problem — 가로와 세로의 비 12:5가 주어졌을 뿐인데 그림과 alt에 해설 단계의 변수 12k와 5k가 직접 표시된다.
