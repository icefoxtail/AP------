# Peer B 배치 008 수리본 재렌더 결과

대상 17건: 렌더 성공 12·실패 5, 성공 중 main 반영 8·HOLD/기존 그림 유지 4. 이전 원장과 별도 후속 시도다.

- PR #4207: https://github.com/icefoxtail/AP------/pull/4207 · head 0507c38c8227dc86779c927aba8000b3eb2e6e8f · merge 4a73f68a832f13f82f8e8ad57f1080a4dc39d2d8
- source pin: 69253ce5d68f30fb123f10db1a8bf11c18b0276a
- repair pin: 60d3abf448889510a71556319ef84c5acd05e45f
- 1440·390 독립 검수, 문제 gate PASS_CONDITIONAL 및 main readback 확인. 기존 legacy·반대 역할 보존. CI·학생 배포 NOT_RUN.

## main 반영 8건
- 25_순천여고_1학기_중간_고2_대수_유사-q19-solution
- 25_순천여고_1학기_중간_고2_대수_유사-q20-solution
- 25_효천고_1학기_중간_고2_대수_유사-q11-solution
- 25_강남여고_2학기_기말_고2_수학II_유사-q20-solution
- 25_매산고_2학기_기말_고2_수학II_유사-q6-solution
- 25_매산여고_2학기_기말_고2_수학II_유사-q16-solution
- 25_순천여고_1학기_중간_고2_확률과통계_유사-q2-problem
- 25_제일고_1학기_중간_고2_확률과통계_유사-q10-problem

## 렌더 실패 5건
- 25_강남여고_2학기_기말_고2_수학II_유사-q6-solution — compose / LAYOUT_INVENTORY_INCOMPLETE: {"status":"LAYOUT_INVENTORY_INCOMPLETE","detail":{"unresolved":["overlay-line-tan-equation"],"suppressed":[]}}
- 25_강남여고_2학기_기말_고2_확률과통계_유사-q24-solution — compose / STAT_LABELS_TOO_CLOSE: {"status":"COMPOSITE_PANEL_NOT_COMPOSED","detail":{"panel":0,"status":"STAT_LABELS_TOO_CLOSE","detail":{"labels":["z-tick-0-label","z-tick-1-label"]}}}
- 25_금당고_2학기_기말_고2_확률과통계_유사-q13-solution — capture / POLICY_PROVENANCE_MISMATCH: {"status":"POLICY_PROVENANCE_MISMATCH","detail":{"reason":"INTRINSIC_SVG_DIFFERS_FROM_MEASURED","measured":{"width":548,"height":794},"svg":{"width":548,"height":798}}}
- 25_금당고_2학기_기말_고2_확률과통계_유사-q15-solution — compose / STAT_NORMAL_AREA_LABEL_NO_ROOM: {"status":"COMPOSITE_PANEL_NOT_COMPOSED","detail":{"panel":0,"status":"STAT_NORMAL_AREA_LABEL_NO_ROOM","detail":{"shade":2}}}
- 25_금당고_2학기_기말_고2_확률과통계_유사-q19-solution — compose / STAT_LABELS_TOO_CLOSE: {"status":"COMPOSITE_PANEL_NOT_COMPOSED","detail":{"panel":0,"status":"STAT_LABELS_TOO_CLOSE","detail":{"labels":["z-tick-0-label","z-tick-1-label"]}}}

## HOLD/기존 그림 유지 4건
- 25_순천여고_1학기_중간_고2_대수_유사-q14-solution — 수평선 y=4가 가운데 x=0 부근에만 그려져 양쪽 곡선과의 두 교점을 통과하지 않으므로 세 교점 비교를 보여 주지 못한다.
- 25_강남여고_2학기_기말_고2_수학II_유사-q16-solution — 두 패널에서 세 극점과 y=9가 x축 근처에 겹쳐 접점 및 세 교점을 구별하기 어려워 핵심 비교를 보여 주지 못한다.
- 25_매산고_2학기_기말_고2_수학II_유사-q15-solution — 가로축을 시간 t로 표시하면서 Q의 위치 직선을 y=6x+18로 표기해 해설의 s₂(t)=18+6t와 변수 표기가 다르다.
- 25_매산고_2학기_기말_고2_수학II_유사-q16-solution — 6<t<14의 음수 구간과 극소점 N(10,-1600)이 축에 납작하게 겹쳐 보여 핵심 부호 변화를 알아볼 수 없다.
