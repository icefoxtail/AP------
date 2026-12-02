# Peer B 배치 007 수리본 재렌더 결과

대상 16건: 렌더 성공 12·실패 4, 성공 중 main 반영 7·HOLD/기존 그림 유지 5. 이전 원장과 별도 후속 시도다.

- PR #4206: https://github.com/icefoxtail/AP------/pull/4206 · head dba39043e3ca9a12aa5786dff05c0ff6bd212019 · merge f1853d8ed9225b730fdbd6f7b87359d65d8043e8
- source pin: 69253ce5d68f30fb123f10db1a8bf11c18b0276a
- repair pin: 60d3abf448889510a71556319ef84c5acd05e45f
- 1440·390 독립 검수, 문제 gate PASS_CONDITIONAL 및 main readback 확인. 기존 legacy·반대 역할 보존. CI·학생 배포 NOT_RUN.

## main 반영 7건
- 25_순천여고_2학기_중간_고1_공통수학2_강화유사문제-q7-solution
- 25_효천고_2학기_중간_고1_유사문제-q4-solution
- 25_효천고_2학기_중간_고1_유사문제-q20-solution
- 25_매산고_1학기_중간_고2_대수_유사-q11-solution
- 25_순천고_1학기_중간_고2_대수_유사-q9-solution
- 25_금당고_2학기_중간_고1_유사-q16-problem
- 25_금당고_2학기_중간_고1_유사2-q16-problem

## 렌더 실패 4건
- 25_순천여고_2학기_중간_고1_공통수학2_강화유사문제-q14-solution — compose / LAYOUT_INVENTORY_INCOMPLETE: {"status":"LAYOUT_INVENTORY_INCOMPLETE","detail":{"unresolved":["tick-x-1-label"],"suppressed":[]}}
- 25_순천여고_2학기_중간_고1_공통수학2_강화유사문제-q15-solution — compose / LAYOUT_INVENTORY_INCOMPLETE: {"status":"LAYOUT_INVENTORY_INCOMPLETE","detail":{"unresolved":["tick-x--1-label","D-name","distance-value"],"suppressed":[]}}
- 25_순천여고_2학기_중간_고1_공통수학2_강화유사문제-q21-solution — compose / LAYOUT_INVENTORY_INCOMPLETE: {"status":"LAYOUT_INVENTORY_INCOMPLETE","detail":{"unresolved":["pq-value"],"suppressed":[]}}
- 25_효천고_2학기_중간_고1_유사문제-q15-solution — compose / SET_COUNT_LABEL_NO_ROOM: SET_COUNT_LABEL_NO_ROOM

## HOLD/기존 그림 유지 5건
- 25_금당고_2학기_중간_고1_유사2-q21-problem — C(1,−2) 좌표가 중심 C와 떨어져 B 아래쪽에 떠 있어 잘못된 점의 좌표로 오인될 수 있다. 사전 게이트 자동 차단도 유지한다.; 자동 문제 gate CLEAR_SOLUTION_CLUE: svg desc·alt
- 25_효천고_2학기_기말_고1_유사3-q22-problem — 정의역 x>2인데 실제 학생 그림에 x<2인 왼쪽 가지도 그려져 있다.
- 25_금당고_2학기_중간_고1_유사-q12-problem — A(4,2), B(5,−5) 좌표가 각각의 접점과 멀리 떨어진 그림 상단에 배치되어 어느 점에 속하는지 불명확하다.
- 25_금당고_2학기_중간_고1_유사-q21-problem — 중심 C(1,−2)의 좌표 라벨이 실제 C에서 떨어진 그림 최상단에 표시되어 점과의 대응이 불명확하다.
- 25_금당고_2학기_중간_고1_유사2-q7-problem — 두 주어진 점을 잇는 선과 문제의 직선이 동시에 그려져 있으나 어느 직선이 2x−y−6=0인지 이름이 없어 구분이 어렵다.
