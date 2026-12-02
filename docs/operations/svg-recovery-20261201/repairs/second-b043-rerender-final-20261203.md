# 2차 배치 043 수리본 재렌더 결과

대상 51건: 렌더 성공 32·실패 19, 성공 중 main 반영 22·HOLD 10. 첫 17묶음과 구분되는 새로운 수리 revision이다.

- PR #4244: https://github.com/icefoxtail/AP------/pull/4244 · head 0e8d6fd8fe81037dc9d9f2aac92cd84d2f3d2ef2 · merge 46510f10dd1887cdb6268ae3617c3b9b65f73749
- source pin: 32a3ee68642189d11e42b550294c422f4e026be0
- repair pin: 1757f809189da118ffa186b612a1de7af190adf6
- main 반영 건은 1440·390 독립 검수, 문제 gate PASS_CONDITIONAL 및 main readback 확인. 같은 문항의 승인된 양 역할과 기존 다른 역할 보존. CI·학생 배포 NOT_RUN.

## main 반영 22건
- 24_금당중_2학기_중간_중2_유사-q8-solution
- 24_매산중_2학기_중간_중2_유사-q13-solution
- 24_신흥중_2학기_중간_중2_유사-q10-solution
- 24_연향중_2학기_중간_중2_유사-q3-solution
- 24_연향중_2학기_중간_중2_유사-q4-solution
- 24_연향중_2학기_중간_중2_유사-q9-solution
- 24_연향중_2학기_중간_중2_유사-q14-problem
- 24_연향중_2학기_중간_중2_유사-q14-solution
- 24_연향중_2학기_중간_중2_유사-q19-solution
- 24_연향중_2학기_중간_중2_유사-q20-problem
- 24_연향중_2학기_중간_중2_유사-q20-solution
- 24_연향중_2학기_중간_중2_유사-q21-problem
- 24_연향중_2학기_중간_중2_유사-q22-problem
- 24_왕운중_2학기_중간_중2_유사-q9-problem
- 24_왕운중_2학기_중간_중2_유사-q9-solution
- 24_왕운중_2학기_중간_중2_유사-q10-problem
- 24_왕운중_2학기_중간_중2_유사-q17-solution
- 24_왕운중_2학기_중간_중2_유사-q19-problem
- 24_왕운중_2학기_중간_중2_유사-q19-solution
- 24_왕운중_2학기_중간_중2_유사-q20-solution
- 24_왕운중_2학기_중간_중2_유사-q21-solution
- 24_향림중_1학기_기말_중2_유사-q7-solution

## 렌더 실패 19건
- 24_금당중_2학기_중간_중2_유사-q23-solution — compose / DIMENSION_CROSSES_STROKE: {"status":"PLANE_MARKS_AUDIT_FAIL","detail":{"errors":["DIMENSION_CROSSES_STROKE:eq12:sBP","DIMENSION_LABEL_AMBIGUOUS_OWNER:pq9:eq12"]}}
- 24_매산중_2학기_중간_중2_유사-q8-solution — compose / ANGLE_LABEL_TOO_FAR: {"status":"PLANE_MARKS_AUDIT_FAIL","detail":{"errors":["ANGLE_LABEL_TOO_FAR:aIBO"]}}
- 24_매산중_2학기_중간_중2_유사-q14-solution — capture / TARGET_HORIZONTAL_OVERFLOW: {"status":"ARCHIVE_PHONE_DISPLAY_FAIL:TARGET_HORIZONTAL_OVERFLOW","detail":{"status":"FAIL","viewport":{"width":390,"height":844},"imageRect":{"x":42.28125,"y":3624.15625,"width":305.421875,"height":244.34375},"displayScale":0.5090364583333333,"outsideScreenPx":0,"reasons":["TARGET_HORIZONTAL_OVERFLOW"],"errors":["TARGET_HORIZONTAL_OVERFLOW:va-10e4f9abb5abe04c65759e4171c63c1a8b6e5bae64e3be281c2eb499595912b5"]}}
- 24_매산중_2학기_중간_중2_유사-q20-solution — compose / LAYOUT_INVENTORY_INCOMPLETE: {"status":"LAYOUT_INVENTORY_INCOMPLETE","detail":{"unresolved":["D-name","E-name"],"suppressed":[]}}
- 24_매산중_2학기_중간_중2_유사-q22-problem — compose / LAYOUT_INVENTORY_INCOMPLETE: {"status":"COMPOSITE_PANEL_NOT_COMPOSED","detail":{"panel":1,"status":"LAYOUT_INVENTORY_INCOMPLETE","detail":{"unresolved":["aBAO-label"],"suppressed":[]}}}
- 24_매산중_2학기_중간_중2_유사-q22-solution — compose / LAYOUT_INVENTORY_INCOMPLETE: {"status":"COMPOSITE_PANEL_NOT_COMPOSED","detail":{"panel":1,"status":"LAYOUT_INVENTORY_INCOMPLETE","detail":{"unresolved":["aAOB-label","aBOC-label","segAC-label"],"suppressed":[]}}}
- 24_매산중_2학기_중간_중2_유사-q23-problem — compose / DIMENSION_CROSSES_STROKE: {"status":"COMPOSITE_PANEL_NOT_COMPOSED","detail":{"panel":0,"status":"PLANE_MARKS_AUDIT_FAIL","detail":{"errors":["DIMENSION_CROSSES_STROKE:dAO:sDA"]}}}
- 24_매산중_2학기_중간_중2_유사-q23-solution — compose / DIMENSION_CROSSES_STROKE: {"status":"COMPOSITE_PANEL_NOT_COMPOSED","detail":{"panel":0,"status":"PLANE_MARKS_AUDIT_FAIL","detail":{"errors":["DIMENSION_CROSSES_STROKE:dAO:sDA"]}}}
- 24_신흥중_2학기_중간_중2_유사-q11-solution — compose / ANGLE_LABEL_TOO_FAR: {"status":"PLANE_MARKS_AUDIT_FAIL","detail":{"errors":["ANGLE_LABEL_TOO_FAR:aOBC"]}}
- 24_신흥중_2학기_중간_중2_유사-q15-solution — compose / DIMENSION_LABEL_AMBIGUOUS_OWNER: {"status":"PLANE_MARKS_AUDIT_FAIL","detail":{"errors":["DIMENSION_LABEL_AMBIGUOUS_OWNER:dBF:dEC","DIMENSION_CROSSES_STROKE:dBF:dEC-curve","DIMENSION_CROSSES_STROKE:dEC:dBF-curve"]}}
- 24_연향중_2학기_중간_중2_유사-q12-solution — compose / LAYOUT_INVENTORY_INCOMPLETE: {"status":"LAYOUT_INVENTORY_INCOMPLETE","detail":{"unresolved":["rAPC-label"],"suppressed":[]}}
- 24_연향중_2학기_중간_중2_유사-q13-problem — compose / TEXT_LABEL_TOO_FAR: {"status":"PLANE_MARKS_AUDIT_FAIL","detail":{"errors":["TEXT_LABEL_TOO_FAR:tDBC"]}}
- 24_연향중_2학기_중간_중2_유사-q13-solution — compose / TEXT_LABEL_TOO_FAR: {"status":"PLANE_MARKS_AUDIT_FAIL","detail":{"errors":["TEXT_LABEL_TOO_FAR:tDBC"]}}
- 24_연향중_2학기_중간_중2_유사-q16-solution — compose / LAYOUT_INVENTORY_INCOMPLETE: {"status":"LAYOUT_INVENTORY_INCOMPLETE","detail":{"unresolved":["dAP-label","O-name"],"suppressed":[]}}
- 24_연향중_2학기_중간_중2_유사-q21-solution — compose / LAYOUT_INVENTORY_INCOMPLETE: {"status":"LAYOUT_INVENTORY_INCOMPLETE","detail":{"unresolved":["tSum"],"suppressed":[]}}
- 24_연향중_2학기_중간_중2_유사-q22-solution — compose / LAYOUT_INVENTORY_INCOMPLETE: {"status":"LAYOUT_INVENTORY_INCOMPLETE","detail":{"unresolved":["rOPCQ-label"],"suppressed":[]}}
- 24_왕운중_2학기_중간_중2_유사-q15-problem — compose / LAYOUT_INVENTORY_INCOMPLETE: {"status":"LAYOUT_INVENTORY_INCOMPLETE","detail":{"unresolved":["tNa"],"suppressed":[]}}
- 24_왕운중_2학기_중간_중2_유사-q18-solution — compose / LAYOUT_INVENTORY_INCOMPLETE: {"status":"LAYOUT_INVENTORY_INCOMPLETE","detail":{"unresolved":["aOCI-label"],"suppressed":[]}}
- 24_향림중_2학기_중간_중2_유사-q14-solution — compose / LAYOUT_INVENTORY_INCOMPLETE: {"status":"LAYOUT_INVENTORY_INCOMPLETE","detail":{"unresolved":["aAOB-label","O-name"],"suppressed":[]}}

## HOLD 10건
- 24_금당중_2학기_중간_중2_유사-q5-problem — LANG_OR_ALT_FAIL
- 24_금당중_2학기_중간_중2_유사-q7-solution — 세 중선의 교점이 보이지만 풀이와 보기에서 반복해 사용하는 무게중심 G 이름이 그림에 없어 직접 연결하기 어렵다.
- 24_금당중_2학기_중간_중2_유사-q9-solution — 넓이 비교의 핵심인 높이비 6:2 중 6만 표시되고 나머지 높이 2는 그림에 표시되지 않는다.
- 24_금당중_2학기_중간_중2_유사-q22-solution — 풀이의 닮음 기준인 BD와 EF의 교점 O 이름이 그림에서 빠져 △DOE의 각과 대응변을 연결하기 어렵다.
- 24_매산중_2학기_중간_중2_유사-q18-solution — 풀이의 닮은 삼각형 AFE와 CFB의 공통 교점 F 이름이 그림에 없어 대응 관계를 확인하기 어렵다.
- 24_매산중_2학기_중간_중2_유사-q19-solution — AB=18, BC=21인 직사각형에서 21cm가 AB와 같은 길이인 DC 쪽에 놓이고 18cm가 AD 부근에 놓여 각 변의 길이를 잘못 읽게 한다. E 이름도 빠졌다.
- 24_연향중_2학기_중간_중2_유사-q3-problem — ∠BAO에 대응하는 x가 삼각형 밖 AB 아래에 놓여 있고 안쪽 각을 가리키는 표시가 없어 제시한 각의 위치가 모호하다.
- 24_왕운중_1학기_기말_중2_유사-q20-solution — 두 너비 모두 Alternate text differs로 캡처가 실패하여 실제 학생 화면을 검수할 수 없다.
- 24_왕운중_2학기_중간_중2_유사-q17-problem — ∠PDB=21°라고 주어졌는데 두 화면에서 21° 라벨이 DP와 DB 사이가 아닌 DB와 DC 사이에 놓여 다른 각을 가리킨다.
- 24_왕운중_2학기_중간_중2_유사-q24-solution — 대체 텍스트가 DE=AC=6이라고 잘못 단정한다. 해설의 합동으로 AE=AC=6이고 DE=DC=3이다. 잘못된 대체 설명을 정정해야 한다.
