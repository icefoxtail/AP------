# Peer A 배치 001 수리본 재렌더 결과

대상 11건: 렌더 성공 7·실패 4, 성공 중 main 반영 4·HOLD/기존 그림 유지 3. 이전 원장 결과와 구분한다.

- PR #4201: https://github.com/icefoxtail/AP------/pull/4201 · head 47c7ae191cd4a925dbe9290087468dba8c1827fe · merge a2bf5fe5c186ed8ad95ecb4dacbd9ca81a11fc4a
- source pin: 69253ce5d68f30fb123f10db1a8bf11c18b0276a
- repair pin: 60d3abf448889510a71556319ef84c5acd05e45f
- 실제 1440·390 독립 검수, 문제 gate PASS_CONDITIONAL 및 main readback 확인. 기존 legacy·반대 역할 보존. CI·학생 배포 NOT_RUN.

## main 반영 4건
- 26_신흥중_2학기_중간_중1_유사-q20-solution
- 26_매산고_1학기_기말_고1_유사-q9-solution
- 26_매산고_1학기_기말_고1_유사-q14-solution
- 26_매산고_1학기_기말_고1_유사-q18-solution-lower

## 렌더 실패 4건
- 26_복성고_1학기_중간_고1_유사-q1-solution — compose / COMPOSITE_CAPTION_TOO_LARGE: {"status":"COMPOSITE_CAPTION_TOO_LARGE","detail":{"panel":0,"width":485.696}}
- 26_순천고_1학기_기말_고2_대수_유사-q18-solution — compose / LAYOUT_INVENTORY_INCOMPLETE: {"status":"LAYOUT_INVENTORY_INCOMPLETE","detail":{"unresolved":["Q-name"],"suppressed":[]}}
- 26_팔마고_1학기_중간_고3_미적분2_유사-q17-solution — compose / LAYOUT_INVENTORY_INCOMPLETE: {"status":"LAYOUT_INVENTORY_INCOMPLETE","detail":{"unresolved":["gx"],"suppressed":[]}}
- 26_광양제철고_1학기_기말_고1_유사-q8-solution — compose / NUMBER_LINE_LABEL_TOO_LARGE: {"status":"COMPOSITE_PANEL_NOT_COMPOSED","detail":{"panel":0,"status":"NUMBER_LINE_LABEL_TOO_LARGE","detail":{"labelId":"r1-end-1-lo-label","height":52.702200000000005,"rowHeight":48}}}

## HOLD/기존 그림 유지 3건
- 26_광양제철고_1학기_기말_고1_유사2-q12-solution — 두 그래프는 b>0인 사례일 뿐인데 caption이 두 사례로 일반적인 충분성을 보여 준다고 서술한다. 본문의 일반 증명과 달리 사례만으로는 일반 명제를 증명할 수 없다.
- 26_신흥중_2학기_중간_중1_유사-q2-solution — 두 화면의 65도와 55도 각 쌍은 평행선 안쪽에서 횡단선 양쪽에 위치한 엇각인데 현행 해설·alt·caption은 동위각이라고 잘못 설명한다.
- 26_팔마고_1학기_기말_고1_기출-q15-problem — 현행 문제 슬롯에 기존 q15.png가 있으며 실제 케이블카와 좌석 삽화를 담고 있다. 기존 그림을 새 좌석도식으로 대체해야 할 결함은 확인하지 못했다.
