# Peer F 배치 027 수리본 재렌더 결과

대상 26건: 렌더 성공 16·실패 10, 성공 중 main 반영 7·HOLD/기존 그림 유지 9. 이전 원장과 별도 후속 시도다.

- PR #4225: https://github.com/icefoxtail/AP------/pull/4225 · head d0d35a2ca715aba4ec04632df0f4880d340a8080 · merge aa019ed8f119ebee9998b26fd83257dccbd57f71
- PR #4226: https://github.com/icefoxtail/AP------/pull/4226 · head 13268a0086c33b607cb0a00415edae4a5201e715 · merge 7d562507e883d83c16ab7a8c768d76abec8d70d1
- source pin: f9eea9817291d94ca1b94c0b359cea820380e0ad
- repair pin: d02f250777994b0264984ee398032ad914662de1
- main 반영 건은 1440·390 독립 검수, 문제 gate PASS_CONDITIONAL 및 main readback 확인. 기존 legacy·반대 역할 보존. CI·학생 배포 NOT_RUN.

## main 반영 7건
- 21_풍덕중_1학기_기말_중3_유사-q24-solution
- 21_동산중_2학기_기말_중3_유사-q2-problem
- 21_동산중_2학기_기말_중3_유사-q3-problem
- 21_동산중_2학기_기말_중3_유사-q12-problem
- 21_풍덕중_2학기_기말_중3_유사-q17-solution
- 21_금당중_2학기_중간_중3_유사-q19-problem
- 21_매산중_2학기_기말_중3_유사-q21-problem

## 렌더 실패 10건
- 21_동산중_2학기_기말_중3_유사-q24-solution — compose / LAYOUT_INVENTORY_INCOMPLETE: {"status":"LAYOUT_INVENTORY_INCOMPLETE","detail":{"unresolved":["O-name","Q-name","arcBD-label"],"suppressed":[]}}
- 21_동산중_2학기_기말_중3_유사-q2-solution — compose / LAYOUT_INVENTORY_INCOMPLETE: {"status":"LAYOUT_INVENTORY_INCOMPLETE","detail":{"unresolved":["M-name","rM-label","rN-label"],"suppressed":[]}}
- 21_동산중_2학기_기말_중3_유사-q3-solution — compose / LAYOUT_INVENTORY_INCOMPLETE: {"status":"LAYOUT_INVENTORY_INCOMPLETE","detail":{"unresolved":["rH-label"],"suppressed":[]}}
- 21_동산중_2학기_기말_중3_유사-q9-solution — compose / DIMENSION_LABEL_AMBIGUOUS_OWNER: {"status":"PLANE_MARKS_AUDIT_FAIL","detail":{"errors":["DIMENSION_LABEL_AMBIGUOUS_OWNER:AH6:AB12","DIMENSION_CROSSES_STROKE:AH6:circ","DIMENSION_CROSSES_STROKE:OH8:OA","DIMENSION_CROSSES_STROKE:OH8:inner","DIMENSION_CROSSES_STROKE:OH8:H90-arc-1"]}}
- 21_동산중_2학기_기말_중3_유사-q15-solution — compose / LAYOUT_INVENTORY_INCOMPLETE: {"status":"LAYOUT_INVENTORY_INCOMPLETE","detail":{"unresolved":["AC6-label"],"suppressed":[]}}
- 21_연향중_2학기_기말_중3_유사-q3-solution — compose / LAYOUT_INVENTORY_INCOMPLETE: {"status":"LAYOUT_INVENTORY_INCOMPLETE","detail":{"unresolved":["ETheight-label"],"suppressed":[]}}
- 21_연향중_2학기_기말_중3_유사-q7-solution — compose / LAYOUT_INVENTORY_INCOMPLETE: {"status":"COMPOSITE_PANEL_NOT_COMPOSED","detail":{"panel":0,"status":"LAYOUT_INVENTORY_INCOMPLETE","detail":{"unresolved":["CEheight-label"],"suppressed":[]}}}
- 21_연향중_2학기_기말_중3_유사-q20-solution — compose / LAYOUT_INVENTORY_INCOMPLETE: {"status":"LAYOUT_INVENTORY_INCOMPLETE","detail":{"unresolved":["COD10-label"],"suppressed":[]}}
- 21_왕운중_2학기_기말_중3_유사-q5-solution — compose / STAT_LABEL_OUT_OF_BOUNDS: {"status":"STAT_LABEL_OUT_OF_BOUNDS","detail":{"labelId":"y-title","box":{"x":44.8348,"y":11.7728,"width":62.3304,"height":38.227199999999996},"size":{"width":593,"height":377}}}
- 21_왕의중_2학기_기말_중3_유사-q2-problem — compose / LAYOUT_INVENTORY_INCOMPLETE: {"status":"LAYOUT_INVENTORY_INCOMPLETE","detail":{"unresolved":["wholeABx-label","eOT"],"suppressed":[]}}

## HOLD/기존 그림 유지 9건
- 21_동산중_2학기_기말_중3_유사-q24-problem — x, y와 80도 표기가 발문의 ∠DAB, ∠ADC, ∠AQC 각 내부 및 꼭짓점에서 떨어져 소속을 판별하기 어렵다.
- 21_동산중_2학기_기말_중3_유사-q10-problem — 주어진 호의 길이 비 4배를 문제에 없는 풀이 변수 u와 4u로 직접 도입했으며 75도 각 표기의 정점 소속도 모호하다.
- 21_동산중_2학기_기말_중3_유사-q12-solution — 지름·외부 할선 및 중심각과 교각의 관계는 맞지만 학생용 대체 텍스트에 엔진으로라는 내부 표현이 포함된다. 점과 각의 관계를 설명하도록 교체해야 한다.
- 21_신흥중_2학기_기말_중3_유사-q18-solution — 음의 상관관계의 예시 산점도는 풀이와 일치하지만 대체 텍스트에 공식 엔진이라는 내부 표현이 노출된다.
- 21_팔마중_2학기_기말_중3_유사-q6-solution — LANG_OR_ALT_FAIL
- 21_금당중_2학기_중간_중3_유사-q23-problem — (2)에서 구할 x가 두 번째 현에 표시되지 않고 (1)의 18cm 및 (2)의 7cm 라벨도 현 전체에 속하는지 불명확하다.
- 21_금당중_2학기_중간_중3_유사-q23-solution — 두 패널에서 현의 길이 18cm 및 7cm 표시가 중심에서 현으로 내린 수선 부근에 겹쳐 보여 어느 선분의 길이인지 쉽게 혼동된다. 학생 화면에서 선분 대응이 명확해야 한다.
- 21_금당중_2학기_중간_중3_유사-q7-problem — 풀이에서 필요한 O A C의 일직선 관계가 그림에 없고 C는 OA의 연장선에도 놓이지 않아 직각삼각형 OCD 관계가 성립하지 않는다.
- 21_금당중_2학기_중간_중3_유사-q10-problem — 발문은 일차함수의 전체 직선 그래프를 주는데 그림은 두 축 교점 A B를 양 끝으로 하는 선분만 표시한다.
