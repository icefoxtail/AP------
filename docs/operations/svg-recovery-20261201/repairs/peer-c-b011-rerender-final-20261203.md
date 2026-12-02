# Peer C 배치 011 수리본 재렌더 결과

대상 20건: 렌더 성공 15·실패 5, 성공 중 main 반영 11·HOLD 4. 이전 원장과 별도 후속 시도다.

- PR #4214: https://github.com/icefoxtail/AP------/pull/4214 · head 9f60babb6b17529310ef7d928ecc1d986c268d33 · merge 3b48fc2a06ec342a4fad75900769250e66fe1106
- source pin: 69253ce5d68f30fb123f10db1a8bf11c18b0276a
- repair pin: 60d3abf448889510a71556319ef84c5acd05e45f
- 1440·390 독립 검수, 문제 gate PASS_CONDITIONAL 및 main readback 확인. 기존 legacy·반대 역할 보존. CI·학생 배포 NOT_RUN.

## main 반영 11건
- 25_풍덕중_2학기_중간_중3_유사-q17-solution
- 24_강남여고_2학기_기말_고1_유사-q16-problem
- 24_강남여고_2학기_기말_고1_유사-q16-solution
- 24_금당고_2학기_기말_고1_유사-q18-solution
- 24_매산여고_2학기_기말_고1_유사-q7-solution
- 24_매산여고_2학기_기말_고1_유사-q16-solution
- 24_매산여고_2학기_기말_고1_유사-q18-solution
- 24_효천고_2학기_기말_고1_수학_유사-q14-solution
- 25_풍덕중_2학기_중간_중3_유사-q11-problem
- 24_순천여고_1학기_중간_고1_유사-q18-problem
- 24_효천고_2학기_기말_고1_수학_유사-q22-problem

## 렌더 실패 5건
- 24_왕운중_2학기_기말_중3_수학-q1-problem — compose / LAYOUT_INVENTORY_INCOMPLETE: {"status":"LAYOUT_INVENTORY_INCOMPLETE","detail":{"unresolved":["A-name","unit1"],"suppressed":[]}}
- 24_금당고_1학기_중간_고1_유사-q19-solution — compose / LAYOUT_INVENTORY_INCOMPLETE: {"status":"LAYOUT_INVENTORY_INCOMPLETE","detail":{"unresolved":["Q-name"],"suppressed":[]}}
- 24_순천고_1학기_중간_고1_유사-q23-solution — compose / TEXT_CLIPPED: {"status":"COMPOSITE_PANEL_NOT_COMPOSED","detail":{"panel":0,"status":"NUMBER_LINE_RENDERED_LAYOUT_FAIL","detail":{"errors":["TEXT_CLIPPED:r2-row-label"]}}}
- 24_순천여고_1학기_중간_고1_유사-q3-solution — compose / LAYOUT_INVENTORY_INCOMPLETE: {"status":"LAYOUT_INVENTORY_INCOMPLETE","detail":{"unresolved":["required-point-1-coordinate-panel"],"suppressed":[]}}
- 24_여수고_1학기_중간_고1_유사-q20-problem — compose / LAYOUT_INVENTORY_INCOMPLETE: {"status":"LAYOUT_INVENTORY_INCOMPLETE","detail":{"unresolved":["overlay-name-sBC"],"suppressed":[]}}

## HOLD 4건
- 24_연향중_2학기_기말_중3_기출-q5-problem — 현행 문제 이미지 q5.png에 호 AB, 현 중점, 5cm와 1cm 및 직각이 보인다. 양호한 기존 기출 래스터 교체는 보류한다.
- 24_효천고_2학기_기말_고1_수학_유사-q7-solution — 그림이 주는 점근선과 y절편 부호만으로 b=1은 정해지지 않는데 캡션은 값을 확정한다. 후보는 예시라 명시하고 정정해야 하며 기존 해설의 그림의 식이라는 문장도 같은 근거 부족을 가진다.
- 25_풍덕중_2학기_중간_중3_유사-q10-problem — 문제 그림에서 x 위치는 맞지만 SVG desc와 alt가 풀이 단서 문구로 자동 차단되어 게이트를 유지한다.; 문제 gate CLEAR_SOLUTION_CLUE 자동 차단
- 25_풍덕중_2학기_중간_중3_유사-q23-problem — SVG desc와 alt가 풀이 단서 문구로 자동 차단됐고, 30도 라벨이 각 CAB의 안쪽이 아니라 변 AB의 바깥쪽에 놓여 각의 귀속이 모호하다.; 문제 gate CLEAR_SOLUTION_CLUE 자동 차단
