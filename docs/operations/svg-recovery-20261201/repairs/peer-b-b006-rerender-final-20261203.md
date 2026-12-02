# Peer B 배치 006 수리본 재렌더 결과

대상 15건: 렌더 성공 10·실패 5, 성공 중 main 반영 6·HOLD/기존 그림 유지 4. 이전 원장과 별도 후속 시도다.

- PR #4203: https://github.com/icefoxtail/AP------/pull/4203 · head 65139c138deb465c00b769c9aeb36d8f5208a97f · merge 20a2412f87dedce395c67539cbcd60db76fd4945
- PR #4205: https://github.com/icefoxtail/AP------/pull/4205 · head 913a73a77d022b0d242d4e11366dd8bc39c153ef · merge cd0c82a6ace1f8730ddf7748af72784af82bf439
- source pin: 69253ce5d68f30fb123f10db1a8bf11c18b0276a
- repair pin: 60d3abf448889510a71556319ef84c5acd05e45f
- 1440·390 독립 검수, 문제 gate PASS_CONDITIONAL 및 main readback 확인. 기존 legacy·반대 역할 보존. CI·학생 배포 NOT_RUN.

## main 반영 6건
- 25_효천고_1학기_기말_고1_유사1-q14-solution
- 25_매산고_1학기_중간_고1_유사-q20-solution
- 25_팔마고_1학기_중간_고1_유사-q17-solution
- 25_순천여고_2학기_기말_고1_공통수학2_유사-q17-solution
- 25_순천여고_2학기_기말_고1_공통수학2_유사-q20-solution
- 25_강남여고_1학기_기말_고1_유사1-q18-problem

## 렌더 실패 5건
- 25_연향중_2학기_중간_중1_기출-q24-problem — compose / PATH_LABEL_NO_ROOM: {"status":"PATH_LABEL_NO_ROOM","detail":{"id":"side8","unresolved":["side8-label"],"suppressed":[]}}
- 25_삼산중_2학기_중간_중2_수학-q22-solution — compose / LAYOUT_INVENTORY_INCOMPLETE: {"status":"COMPOSITE_PANEL_NOT_COMPOSED","detail":{"panel":0,"status":"LAYOUT_INVENTORY_INCOMPLETE","detail":{"unresolved":["A-name"],"suppressed":[]}}}
- 25_풍덕중_2학기_기말_중3_기출-q24-problem — compose / STAT_LABELS_TOO_CLOSE: {"status":"STAT_LABELS_TOO_CLOSE","detail":{"labels":["y-tick-0-label","origin"]}}
- 25_순천고_2학기_기말_고1_유사3-q23-solution — compose / LAYOUT_INVENTORY_INCOMPLETE: {"status":"COMPOSITE_PANEL_NOT_COMPOSED","detail":{"panel":0,"status":"LAYOUT_INVENTORY_INCOMPLETE","detail":{"unresolved":["overlay-callout-lo","overlay-callout-ro","curve-left-start-coordinates"],"suppressed":[]}}}
- 25_순천여고_2학기_기말_고1_공통수학2_유사-q13-solution — compose / LAYOUT_INVENTORY_INCOMPLETE: {"status":"LAYOUT_INVENTORY_INCOMPLETE","detail":{"unresolved":["curve-h-asymptote-x"],"suppressed":[]}}

## HOLD/기존 그림 유지 4건
- 25_효천고_2학기_기말_고1_기출-q22-problem — 문제의 함수 정의역은 x<−2인데 실제 학생 그림에는 x>−2인 오른쪽 가지도 그려져 있다.
- 25_매산고_2학기_중간_고1_기출-q10-problem — 기존 q10.png가 원과 점 A 및 두 접선을 보여 주며 교체를 요하는 명확한 결함은 확인되지 않았다. 새 그림의 A 좌표도 실제 점에서 떨어져 있다.
- 25_강남여고_1학기_기말_고1_유사1-q11-problem — 도로망 문제의 현행 해설이 절댓값 부등식 풀이로 되어 있어 문제와 해설이 서로 맞지 않는다.
- 25_효천고_1학기_중간_고1_유사-q07-problem — 주어진 공간대각선 길이 9가 대각선 위가 아니라 왼쪽 아래 꼭짓점에 붙어 치수 소속이 불명확하다.
