# Peer C 배치 010 수리본 재렌더 결과

대상 15건: 렌더 성공 11·실패 4, 성공 중 main 반영 5·HOLD 6. 이전 원장과 별도 후속 시도다.

- PR #4210: https://github.com/icefoxtail/AP------/pull/4210 · head 3db69cbe4b0dcde5476351349dbe500f8d72183d · merge 8be9b4689e7f12e1e483c2e981a0a46347d98888
- source pin: 69253ce5d68f30fb123f10db1a8bf11c18b0276a
- repair pin: 60d3abf448889510a71556319ef84c5acd05e45f
- 1440·390 독립 검수, 문제 gate PASS_CONDITIONAL 및 main readback 확인. 기존 legacy·반대 역할 보존. CI·학생 배포 NOT_RUN.

## main 반영 5건
- 25_연향중_2학기_기말_중3_유사-q11-problem
- 25_연향중_2학기_기말_중3_유사-q21-problem
- 25_신흥중_2학기_중간_중3_유사-q17-problem
- 25_연향중_2학기_중간_중3_유사-q12-problem
- 25_연향중_2학기_중간_중3_유사-q19-solution

## 렌더 실패 4건
- 25_연향중_2학기_기말_중3_유사-q7-problem — compose / HIDDEN_POINT_MARKER_AT_POINT: {"status":"STATIC_PRIMITIVE_AUDIT_FAIL","detail":{"errors":["HIDDEN_POINT_MARKER_AT_POINT:X"]}}
- 25_연향중_2학기_기말_중3_유사-q7-solution — compose / HIDDEN_POINT_MARKER_AT_POINT: {"status":"STATIC_PRIMITIVE_AUDIT_FAIL","detail":{"errors":["HIDDEN_POINT_MARKER_AT_POINT:X"]}}
- 25_연향중_2학기_기말_중3_유사-q9-solution — compose / LAYOUT_INVENTORY_INCOMPLETE: {"status":"LAYOUT_INVENTORY_INCOMPLETE","detail":{"unresolved":["angle_ADC-label","derived_ABC-label"],"suppressed":[]}}
- 25_금당중_2학기_중간_중3_유사-q9-solution — compose / SEGMENT_LABEL_AMBIGUOUS_OWNER: {"status":"PLANE_MARKS_AUDIT_FAIL","detail":{"errors":["SEGMENT_LABEL_AMBIGUOUS_OWNER:lenAH"]}}

## HOLD 6건
- 25_연향중_2학기_기말_중3_유사-q6-problem — ∠BCA=35도와 ∠ACD=60도가 정점 C의 해당 각 내부가 아닌 B 근처 및 원 내부에 떨어져 각 소속이 불명확하다.
- 25_연향중_2학기_기말_중3_유사-q9-problem — ∠BCO=30도의 라벨이 C가 아닌 O 가까이에 놓여 주어진 각의 정점과 소속이 불명확하다.
- 25_신흥중_2학기_중간_중3_유사-q4-problem — 반지름 1은 전체 AD 길이인데 숫자 1이 부분선분 BD 아래쪽에 놓여 BD=1로 오인될 수 있다.
- 25_신흥중_2학기_중간_중3_유사-q6-problem — 12cm는 전체 AB의 길이인데 라벨이 B와 D 사이 부분만 가리키듯 배치되어 소속이 모호하다.
- 25_신흥중_2학기_중간_중3_유사-q15-problem — CM=4cm 라벨이 선분 CM 옆이 아닌 점 C 아래 원 바깥에 놓여 길이의 소속이 불명확하다.
- 25_연향중_2학기_중간_중3_유사-q22-problem — 좌표 A,B,C는 주어진 값과 같지만 alt가 좌표평면이라고 설명하는 그림에 x축과 y축이 없어 좌표의 시각적 기준이 없다.
