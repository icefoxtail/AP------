# 2차 배치 041 수리본 재렌더 결과

대상 28건: 렌더 성공 19·실패 9, 성공 중 main 반영 16·HOLD 3. 첫 17묶음과 구분되는 새로운 수리 revision이다.

- PR #4237: https://github.com/icefoxtail/AP------/pull/4237 · head 715be80c2de787d878eb6109f625d3380a53a7b0 · merge 231bf5165acbbdf8ea092da40c035b660016b172
- source pin: 04e0e45ba32d927f50f23114456357dc18b61903
- repair pin: d85b6d22efb01a99360a3cbf0b3ac4faffef14ea
- main 반영 건은 1440·390 독립 검수, 문제 gate PASS_CONDITIONAL 및 main readback 확인. 기존 다른 역할 보존. CI·학생 배포 NOT_RUN.

## main 반영 16건
- 26_신흥중_1학기_기말_중2_유사-q4-solution
- 26_동산중_2학기_기말_중1_기출-q13-solution
- 26_동산중_2학기_기말_중1_기출-q22-solution
- 26_효천고_1학기_중간_고1_유사-q22-solution
- 26_신흥중_1학기_기말_중2_유사-q8-solution
- 26_신흥중_1학기_기말_중2_유사-q12-solution
- 26_신흥중_1학기_기말_중2_유사-q13-solution
- 26_왕의중_1학기_기말_중2_유사-q9-solution
- 26_왕의중_1학기_기말_중2_유사-q12-solution
- 26_왕의중_1학기_기말_중2_유사-q16-solution
- 25_왕의중_1학기_기말_중2_유사-q13-solution
- 25_삼산중_2학기_중간_중2_유사-q1-solution
- 25_왕의중_1학기_기말_중2_유사-q24-solution
- 25_삼산중_2학기_중간_중2_유사-q2-solution
- 26_신흥중_1학기_기말_중2_유사-q19-solution
- 26_신흥중_1학기_기말_중2_유사-q22-solution

## 렌더 실패 9건
- 26_왕의중_1학기_기말_중2_유사-q17-problem — compose / LAYOUT_INVENTORY_INCOMPLETE: {"status":"LAYOUT_INVENTORY_INCOMPLETE","detail":{"unresolved":["tick-y-2-label","tick-y-8-label"],"suppressed":[]}}
- 26_왕의중_1학기_기말_중2_유사-q17-solution — compose / LAYOUT_INVENTORY_INCOMPLETE: {"status":"LAYOUT_INVENTORY_INCOMPLETE","detail":{"unresolved":["tick-y-2-label","tick-y-8-label"],"suppressed":[]}}
- 26_동산중_2학기_기말_중1_기출-q4-solution — compose / LAYOUT_INVENTORY_INCOMPLETE: {"status":"LAYOUT_INVENTORY_INCOMPLETE","detail":{"unresolved":["side4-label"],"suppressed":[]}}
- 26_효천고_1학기_중간_고1_유사-q9-solution — compose / LAYOUT_INVENTORY_INCOMPLETE: {"status":"LAYOUT_INVENTORY_INCOMPLETE","detail":{"unresolved":["line-below-equation","line-edge-equation","overlay-callout-t1","required-point-2-name"],"suppressed":[]}}
- 26_효천고_1학기_중간_고1_유사-q26-solution — compose / LAYOUT_INVENTORY_INCOMPLETE: {"status":"COMPOSITE_PANEL_NOT_COMPOSED","detail":{"panel":1,"status":"LAYOUT_INVENTORY_INCOMPLETE","detail":{"unresolved":["line-k-equation"],"suppressed":[]}}}
- 26_왕의중_1학기_기말_중2_유사-q11-solution — compose / LAYOUT_INVENTORY_INCOMPLETE: {"status":"LAYOUT_INVENTORY_INCOMPLETE","detail":{"unresolved":["tick-y--5-label","tick-y-4-label"],"suppressed":[]}}
- 26_왕의중_1학기_기말_중2_유사-q22-solution — compose / LAYOUT_INVENTORY_INCOMPLETE: {"status":"LAYOUT_INVENTORY_INCOMPLETE","detail":{"unresolved":["H1-coordinates"],"suppressed":[]}}
- 25_삼산중_2학기_중간_중2_유사-q13-solution — compose / LAYOUT_INVENTORY_INCOMPLETE: {"status":"LAYOUT_INVENTORY_INCOMPLETE","detail":{"unresolved":["aODP-label"],"suppressed":[]}}
- 25_효천고_2학기_중간_고1_유사문제-q8-solution — compose / TEXT_LABEL_TOO_FAR: {"status":"PLANE_MARKS_AUDIT_FAIL","detail":{"errors":["TEXT_LABEL_TOO_FAR:ex"]}}

## HOLD 3건
- 26_효천고_1학기_중간_고1_유사-q15-solution — 두 폭에서 원래 근 2와 5의 숫자가 점 이름 R2, R5와 붙어 표시되어 좌표값 표기가 모호하다. 해설의 평행이동 전후 근을 구별하기 어렵다.
- 25_삼산중_2학기_중간_중2_유사-q10-solution — 핵심 대각선 AC=16cm가 그림에 표시되지 않고 BD=15cm도 A–O 부근에 놓여 선분의 길이로 오인할 수 있다.
- 25_삼산중_2학기_중간_중2_유사-q4-solution — RHA 합동에 필요한 ∠ABD=∠CAE를 캡션에서 설명하지만 두 패널에 대응 예각 표식이 없어 그림에서 확인하기 어렵다.
