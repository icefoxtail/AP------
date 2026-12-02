# Peer I 배치 033 수리본 재렌더 결과

대상 22건: 렌더 성공 13·실패 9, 성공 중 main 반영 4·HOLD/기존 그림 유지 9. 이전 원장과 별도 후속 시도다.

- PR #4232: https://github.com/icefoxtail/AP------/pull/4232 · head dea60e53fd192a19419b3b948bac62952dd29f70 · merge 2f5948c89bd69fd86c82a62778b4ff2454fbd94f
- source pin: f9eea9817291d94ca1b94c0b359cea820380e0ad
- repair pin: d02f250777994b0264984ee398032ad914662de1
- main 반영 건은 1440·390 독립 검수, 문제 gate PASS_CONDITIONAL 및 main readback 확인. 기존 legacy·반대 역할 보존. CI·학생 배포 NOT_RUN.

## main 반영 4건
- 19_신흥중_2학기_중간_중3_유사-q17-solution
- 19_이수중_2학기_기말_중3_유사-q10-problem
- 19_신흥중_2학기_중간_중3_유사-q15-problem
- 19_이수중_2학기_기말_중3_유사-q6-solution

## 렌더 실패 9건
- 19_연향중_2학기_기말_중3_유사-q23-solution — compose / LAYOUT_INVENTORY_INCOMPLETE: {"status":"LAYOUT_INVENTORY_INCOMPLETE","detail":{"unresolved":["sol_APB-label"],"suppressed":[]}}
- 19_이수중_2학기_기말_중3_유사-q15-problem — compose / LAYOUT_INVENTORY_INCOMPLETE: {"status":"COMPOSITE_PANEL_NOT_COMPOSED","detail":{"panel":0,"status":"LAYOUT_INVENTORY_INCOMPLETE","detail":{"unresolved":["given55-label"],"suppressed":[]}}}
- 19_이수중_2학기_기말_중3_유사-q15-solution — compose / LAYOUT_INVENTORY_INCOMPLETE: {"status":"COMPOSITE_PANEL_NOT_COMPOSED","detail":{"panel":0,"status":"LAYOUT_INVENTORY_INCOMPLETE","detail":{"unresolved":["given55-label"],"suppressed":[]}}}
- 18_연향중_2학기_기말_중2_수학-q19-problem — compose / LAYOUT_INVENTORY_INCOMPLETE: {"status":"LAYOUT_INVENTORY_INCOMPLETE","detail":{"unresolved":["D-name"],"suppressed":[]}}
- 18_연향중_2학기_기말_중2_수학-q20-problem — compose / LAYOUT_INVENTORY_INCOMPLETE: {"status":"LAYOUT_INVENTORY_INCOMPLETE","detail":{"unresolved":["A-name"],"suppressed":[]}}
- 19_왕운중_2학기_기말_중3_유사-q16-problem — compose / LAYOUT_INVENTORY_INCOMPLETE: {"status":"LAYOUT_INVENTORY_INCOMPLETE","detail":{"unresolved":["E-name","cd7","pc6","pd9"],"suppressed":[]}}
- 19_연향중_2학기_기말_중3_유사-q12-solution — compose / LAYOUT_INVENTORY_INCOMPLETE: {"status":"LAYOUT_INVENTORY_INCOMPLETE","detail":{"unresolved":["tangentEP"],"suppressed":[]}}
- 19_왕운중_2학기_기말_중3_유사-q16-solution — compose / LAYOUT_INVENTORY_INCOMPLETE: {"status":"LAYOUT_INVENTORY_INCOMPLETE","detail":{"unresolved":["E-name","ce5","ed2","pc6","pd9"],"suppressed":[]}}
- 19_이수중_2학기_기말_중3_유사-q11-solution — compose / DIMENSION_CROSSES_STROKE: {"status":"PLANE_MARKS_AUDIT_FAIL","detail":{"errors":["DIMENSION_CROSSES_STROKE:equalChord1-full:sCD","DIMENSION_CROSSES_STROKE:equalChord1-full:sOC","DIMENSION_CROSSES_STROKE:equalChord1-full:equalChord2-full-curve","DIMENSION_CROSSES_STROKE:equalChord2-full:sAB","DIMENSION_CROSSES_STROKE:equalChord2-full:equalChord1-full-curve"]}}

## HOLD/기존 그림 유지 9건
- 19_이수중_2학기_중간_중3_유사-q18-solution — 공간대각선 길이 6√6cm가 선분 AG를 따라 표시되지 않고 A점 왼쪽에 놓여 어느 선분의 길이인지 불분명하다.
- 18_연향중_2학기_기말_중2_수학-q21-problem — 현행 문제 HTML이 기존 asset_q21.png를 삽입하나 이 런타임에서 원본 자산을 열 수 없어 교체 필요성과 정보 동등성을 확인하지 못했다.
- 19_신흥중_2학기_중간_중3_유사-q16-problem — AB=AC 전체 길이 5가 부분선분 DB·EC 옆에, BC 전체 길이 2√5가 BP 아래에 놓여 치수 소속이 틀리다.
- 19_연향중_2학기_중간_중3_유사-q14-problem — LANG_OR_ALT_FAIL
- 18_연향중_2학기_기말_중2_수학-q12-problem — 현행 원본 question HTML의 asset_q12.png가 이 런타임에 없어 교체 필요성과 기존 정보 보존을 확인하지 못했다.
- 18_연향중_2학기_기말_중2_수학-q17-problem — 현행 원본 question HTML의 asset_q17.png가 이 런타임에 없어 교체 필요성과 기존 정보 보존을 확인하지 못했다.
- 19_왕운중_2학기_기말_중3_유사-q18-solution — 풀이의 핵심 보조점 H와 선분 CH·DH가 도형에 없어 직각삼각형 DHC와 13·5·12 계산을 연결하기 어렵다.
- 19_왕운중_2학기_기말_중3_유사-q21-solution — 한 모서리 AB=6인데 그림의 6cm가 A–M 부분에 붙어 중점 M까지의 길이로 오인된다.
- 19_이수중_2학기_기말_중3_유사-q10-solution — 대체 텍스트가 원·현 AB·수선 OM과 길이 13·5·12·24의 관계를 설명하지 않는 일반 문구여서 그림을 접근성 있게 전달하지 못한다.
